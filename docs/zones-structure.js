'use strict'
// The shore laboratories. Each apparatus computes its own observables.
// The student can change the knobs in any order and pin a comparison.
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
    rep,
    p,
    l,
    o,
    g,
    f,
    crisp,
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
  } = islandInk
  const tex = String.raw
  const choice = (prompt, pairs, hints, why) => ({
    prompt,
    options: pairs.map((pair) => pair[0]),
    feedback: pairs.map((pair) => pair[1]),
    hints,
    why,
  })
  const lesson = (title, lead, figure, steps) => ({ title, lead, figure, steps })
  const device = (title, lead, parameters) => ({ title, lead, mount: harborWorkshop(parameters) })
  function card(title, body, h = 180) {
    // role="img" can hide child text. Carry the displayed readings into
    // the accessible description, in the same row-major order.
    const words = Array.from(body.matchAll(/<text\b[^>]*>([^<]*)<\/text>/g), (m) => m[1])
    const desc = words.length ? '<desc>' + words.join('，') + '</desc>' : ''
    return fieldPlate(title, desc + body, h, '#f5f8ef')
  }
  const label = (x, y, text, color = ink, size = 15) => t(x, y, text, color, size, 'middle', 630)

  // Single vector sheet, so labels, scales and evidence stay together when
  // enlarged, annotated or printed. Column widths are in logical pixels.
  function readings(y, rows, widths, highlight = () => false, height = 32) {
    const w = widths.reduce((a, b) => a + b, 0)
    const left = (360 - w) / 2
    return rows
      .map((row, i) => {
        let x = left
        return row
          .map((value, j) => {
            const z = widths[j]
            const emph = highlight(i, j)
            const bg = emph ? '#ffeac0' : !i ? '#d9ece4' : i % 2 ? ivory : '#edf4ed'
            const cell =
              r(x, y + i * height, z, height, bg) +
              r(x, y + (i + 1) * height - 1, z, 1, '#c4d9cb') +
              label(x + z / 2, y + (i + 0.5) * height + 5, value, emph ? '#883917' : !i ? pine : ink, 15)
            x += z
            return cell
          })
          .join('')
      })
      .join('')
  }
  function dial(x, y, size, fraction, color = brick) {
    const at = (fraction, length) => {
      const theta = Math.PI * (0.75 + 1.5 * fraction)
      return [x + length * Math.cos(theta), y + length * Math.sin(theta)]
    }
    return (
      crisp(
        o(x, y, size, '#526f76', ink, 2) +
          o(x - 1, y - 1, size - 2, '#a3c7bf', ink, 1) +
          o(x, y, size - 4, '#d89450', ink, 1) +
          o(x, y, size - 6, '#fff8dd', ink, 1)
      ) +
      rep(11, (i) => l(...at(i / 10, size - (i % 2 ? 11 : 14)), ...at(i / 10, size - 8), edge, 1.2)) +
      arrow(x, y, ...at(fraction, size - 9), color, 2.4, 6) +
      o(x, y, 2.7, sun, ink, 1.4)
    )
  }
  const glassLabel = (x, y, w, text) =>
    crisp(chip(x - w / 2, y - 15, w, 23, '#122f38', 2) + r(x - w / 2 + 2, y - 14, w - 4, 1, '#5d8681')) +
    label(x, y + 2, text, '#fff5d7', 14)

  // Cropped view through the laboratory windows. Colours belong to the
  // horizon and the metalwork only. Sample colours come from the model.
  const windows = new Map()
  function seaview(width, height, sky = 0) {
    const key = width + '-' + height + '-' + sky
    if (windows.has(key)) return windows.get(key)
    const [a, b, c, d, m1, m2, water, glint] = [
      ['#70b4cb', '#9dd4da', '#ffe1ad', '#fff5d1', '#789c9c', '#42677a', '#57aab0', '#a1dbd4'],
      ['#726c99', '#bc91aa', '#ffc087', '#fff1b4', '#98738b', '#544e73', '#796f94', '#ffcd94'],
      ['#233858', '#345777', '#498896', '#e6f4df', '#36506c', '#1f4253', '#266479', '#74c4b8'],
    ][sky]
    const level = Math.floor(0.68 * height)
    const sx = Math.floor(width * (sky === 2 ? 0.27 : 0.74)),
      sy = Math.floor(0.3 * height)
    const backdrop =
      crisp(
        r(0, 0, width, level, a) +
          r(0, Math.floor(level * 0.3), width, level * 0.7 + 1, b) +
          r(0, Math.floor(level * 0.7), width, level * 0.3 + 1, c) +
          r(0, level, width, height - level, water)
      ) +
      pixels((put) => {
        if (sky === 2)
          for (let i = 0; i < 36; i++)
            put(d, (i * 47 + 7) % (width - 4), 3 + ((i * 97) % (level - 10)), i % 5 ? 1 : 2)
        for (let j = -13; j <= 13; j++) {
          const radius = Math.floor(Math.sqrt(180 - j * j))
          put(d, sx - radius, sy + j, 2 * radius + 1)
        }
        for (let i = 0; i < 13; i++) {
          const y = 10 + ((i * 23) % (level - 11)),
            x = (i * 63 + 17) % (width - 46)
          put(sky === 2 ? '#446f88' : '#fff7df', x, y, 12 + (i % 6) * 5, (i % 2) + 1)
        }
      }) +
      pixels((put) => {
        for (let x = 0; x < width; x += 2) {
          const far = Math.round(11 + 8 * Math.cos(0.056 * x) + Math.sin(x * 0.144) * 4)
          const h = Math.round(
            Math.max(0, 34 - Math.min(x, width - x) * 0.38 + 5 * Math.cos(x * 0.1) + 2 * Math.sin(x * 0.57))
          )
          put(m1, x, level - far, 2, far)
          put(m2, x, level - h, 2, h + Math.floor(h / 6))
        }
        for (let j = 0; j < height - level - 7; j += 3) {
          put(glint, (j * 71 + 39) % (width - 38), level + 2 + j, 8 + (j % 17), 1)
          put(d, sx - 7 - (j % 5) * 2, level + 1 + j, 8 + (j % 13), 1)
        }
      }) +
      crisp(
        r(0, 0, width, 4, ink) +
          r(0, 4, width, 2, '#578482') +
          r(0, 0, 4, height, ink) +
          r(width - 4, 0, 4, height, ink) +
          r(0, height - 5, width, 5, ink) +
          r(0, height - 4, width, 2, '#729990')
      )
    windows.set(key, backdrop)
    return backdrop
  }

  // C10-1. A fixed-path optical probe reads a blue reactant at t = 0⁺.
  // The empirical law generates the sensor reading, not the balanced equation.
  {
    function mix([i, j, k]) {
      const a = 2 * (i + 1),
        b = 2 * (j + 1),
        water = 2 * k
      const volume = a + b + water
      const ca = (100 * a) / volume,
        cb = (100 * b) / volume
      return { a, b, water, volume, ca, cb, rate: 25e-6 * ca * cb * cb }
    }
    function feed(x, v, dye) {
      const h = v * 11,
        shade = dye ? '#2b8ccb' : '#d6efef'
      return crisp(
        panel(x - 11, 103, 22, 19, 'slate') +
          panel(x - 6, 114, 12, 20, 'ochre') +
          r(x - 16, 30, 32, 78, ink) +
          r(x - 14, 31, 28, 75, '#f3fcf6') +
          r(x - 14, 106 - h, 28, h, shade) +
          (h ? r(x - 14, 106 - h, 28, 2, '#3c8da0') : '') +
          r(x - 13, 32, 3, 73, '#fcfff1b0') +
          r(x - 8, 33, 2, 55, '#fffdeb6e') +
          r(x + 10, 33, 4, 73, '#42677b55') +
          rep(7, (i) => r(x + (i % 2 ? 6 : 3), 104 - 11 * i, i % 2 ? 7 : 10, 1, ink)) +
          panel(x - 19, 26, 38, 9, 'jade') +
          panel(x - 17, 105, 34, 8, 'jade') +
          panel(x - 14, 116, 28, 9, 'ochre') +
          r(x - 6, 118, 12, 3, ink)
      )
    }
    function colorimeter(v, done) {
      const { a, b, water, ca, volume } = mix(v)
      const inputs = [a, b, water]
      const intensity = 1 - Math.exp(-ca / 40)
      const dye =
        'rgb(' + [225 - 190 * intensity, 249 - 113 * intensity, 248 - 52 * intensity].map(Math.round) + ')'
      const head =
        '乙槽配液。A 原液 ' +
        a +
        ' 毫升，B 原液 ' +
        b +
        ' 毫升，水 ' +
        water +
        ' 毫升。横向光束透过混匀瞬间的蓝色液体。'
      return card(
        head,
        seaview(360, 158) +
          crisp(
            panel(12, 7, 171, 26, 'slate') + panel(21, 129, 241, 13, 'slate') + r(24, 133, 236, 3, '#da9456')
          ) +
          rep(3, (k) => {
            const x = 44 + 54 * k
            return label(x, 24, ['A', 'B', '水'][k], ivory) + feed(x, inputs[k], !k)
          }) +
          panel(208, 7, 141, 144, 'jade') +
          glassLabel(278, 25, 120, '乙槽 · 光度计') +
          inkLab.beaker(240, 45, 76, 83, volume / 20, dye) +
          crisp(
            panel(216, 102, 22, 22, 'ochre') +
              panel(318, 102, 24, 22, 'slate') +
              r(231, 109, 6, 8, ink) +
              r(319, 109, 6, 8, ink) +
              r(234, 112, 89, 2, '#ffe399') +
              r(319, 111, 6, 4, done ? '#b8ffab' : '#ffcf78') +
              panel(230, 128, 96, 14, 'slate') +
              rep(7, (i) => r(244 + i * 9, 133, 5, 3, i < 7 * (1 - intensity) ? mint : ink))
          ) +
          shelf(0, 148, 360, 10) +
          readings(
            162,
            [
              ['mL', 'A 原液', 'B 原液', '水', '合计'],
              ['甲', 2, 4, 4, 10],
              ['乙', a, b, water, volume],
            ],
            [48, 78, 78, 56, 78],
            (i, j) => i === 2 && j === 4,
            25
          ),
        241
      )
    }
    const beforeMix = (_, done) =>
      card(
        '两组实验从同样的原液取用不同体积。水和两种原液按体积相加。',
        label(180, 22, '混合前 · 取液体积 / mL') +
          readings(
            34,
            [
              ['组别', 'A 原液', 'B 原液', '水', '合计'],
              ['甲', 2, 4, 4, done ? 10 : '？'],
              ['乙', 4, 4, 4, done ? 12 : '？'],
            ],
            [54, 76, 76, 56, 76],
            (i, j) => done && i > 0 && j === 4,
            28
          ) +
          rep(2, (i) => {
            const x = 18 + 170 * i
            return (
              crisp(
                r(x, 136, 148, 22, '#deeae7') +
                  r(x, 136, (i + 1) * 22, 22, '#529ac6') +
                  r(x + (i + 1) * 22, 136, 44, 22, '#ddae58') +
                  r(x + (i + 3) * 22, 136, 44, 22, '#91d1ca')
              ) + label(x + 70, 180, i ? '乙' : '甲')
            )
          }) +
          label(180, 204, '蓝、黄、绿依次标记 A、B 原液和水', edge, 14),
        216
      )

    function decay(i, done) {
      const x = (t) => 42 + 17 * t,
        y = (n) => 154 - 137.5 * n
      return card(
        '探头记录 D 的物质的量。5 秒时为 0.60 毫摩尔，15 秒时为 0.40 毫摩尔。',
        label(76, 18, 'D 的量 / mmol') +
          rep(
            5,
            (k) =>
              l(42, y(k / 5), 298, y(k / 5), line, 1) +
              t(35, y(k / 5) + 5, k ? (k / 5).toFixed(2) : '0', edge, 14, 'end')
          ) +
          arrow(42, 154, 42, 26, ink, 1.6, 7) +
          arrow(42, 154, 317, 154, ink, 1.6, 7) +
          rep(3, (k) => label(x(5 * k + 5), 175, 5 * k + 5, edge, 14)) +
          label(331, 175, 't / s', ink, 14) +
          curve((time) => [x(time), y(0.8 / (1 + time / 15))], 0, 15, teal, 2.5) +
          [5, 15]
            .map((time, k) => {
              const value = 0.6 - 0.2 * k
              return (
                l(x(time), y(value), x(time), 154, edge, 1.3, '3 4') +
                o(x(time), y(value), 4, sun, brick, 1.5)
              )
            })
            .join('') +
          (i > 0 || done ? l(x(5), y(0.6), x(15), y(0.4), brick, 1.6, '4 4') : '') +
          label(
            180,
            204,
            !i && !done
              ? '液体体积恒为 20.0 mL'
              : i === 0
                ? '5～15 s 内，D 的浓度降低 10 mmol/L'
                : i === 1 && !done
                  ? '虚线连接两个测量点'
                  : i < 2 || !done
                    ? 'D 的平均消耗速率为 1.00 mmol/(L·s)'
                    : '每消耗 2 份 D，生成 1 份 F',
            pine,
            14
          ),
        216
      )
    }
    const gauges = (i, done) =>
      card(
        '同一量程的压力表先后显示初压和初压的 1.25 倍。氩气不参加反应。',
        rep(2, (i) => {
          const x = 84 + i * 192
          return (
            panel(x - 53, 101, 106, 17, 'slate') +
            dial(x, 60, 48, i ? 0.8 : 0.64, i ? teal : brick) +
            label(x, 142, i ? '15 s　1.25p₀' : '0 s　p₀')
          )
        }) +
          arrow(145, 64, 215, 64, pine, 2) +
          (i === 0
            ? readings(
                154,
                [
                  ['量 / mol', 'NH₃', 'Ar', '气体总量'],
                  ['起始', '0.360', '0.120', done ? '0.480' : '？'],
                ],
                [84, 75, 72, 110],
                (i, j) => done && j === 3 && i === 1,
                29
              )
            : readings(
                154,
                [
                  ['量 / mol', '总量增加', '生成 H₂'],
                  ['15 s 内', '0.120', done ? '0.180' : '？'],
                ],
                [98, 116, 112],
                (i, j) => done && i === 1 && j === 2,
                29
              )),
        218
      )
    islandMissions['C10-1'] = {
      title: '双槽测光台',
      crew: 'tower',
      brief: '重配乙槽，让两次测速只改变一种浓度',
      intro: '雨水冲花了测光台的配液单。两槽蓝色褪去的快慢不同，得先查清是哪一个条件变了。',
      observe: lesson(
        '取的一样多，浓度就相等吗',
        '甲、乙使用同一瓶 A 原液和同一瓶 B 原液。混合时体积可加，先忽略刚混匀时的反应消耗。',
        beforeMix,
        [
          choice(
            '两槽各取了同体积的 B 原液。刚混匀时，B 的浓度怎样比较？',
            [
              ['乙较低', '乙取用的 B 与甲等量，但它分布在更多的液体里。'],
              ['两槽一样', '取液体积相同只说明 B 的物质的量相同。还要看最后的总体积。'],
              ['乙较高', '乙多取的是 A 原液，没有多加 B。'],
            ],
            [
              '先把每一行的三份体积相加。',
              '比较 B 的浓度时，分子用 B 的物质的量，分母用混合液的体积。',
              tex`比较同一个 $n(\ce{B})$ 除以 $10$ 和除以 $12$ 的结果。`,
            ],
            tex`设 B 原液浓度为 $c_0$。甲、乙混合后的浓度分别为 $4c_0/10$、$4c_0/12$。若只想研究 A 的影响，还需把 B 的浓度调回相同。`
          ),
        ]
      ),
      operate: device(
        '修复两槽的对照条件',
        tex`蓝色 A 与无色 B 在恒温下反应。两种原液浓度均为 $0.100\ \mathrm{mol/L}$。读数取自刚混匀时，初速率按 A 的消耗计。`,
        {
          goal: '保持甲槽的总体积和 B 浓度，只让乙槽中 A 的初始浓度变为甲的两倍。',
          controls: [
            { name: '取 A 原液', labels: ['2 mL', '4 mL', '6 mL'] },
            { name: '取 B 原液', labels: ['2 mL', '4 mL', '6 mL'] },
            { name: '补水', labels: ['0 mL', '2 mL', '4 mL', '6 mL'], start: 2 },
          ],
          picture: colorimeter,
          meters: (v) => {
            const { ca, cb, rate } = mix(v)
            return [
              ['乙槽 A 浓度', ca.toFixed(1) + ' mmol/L'],
              ['乙槽 B 浓度', cb.toFixed(1) + ' mmol/L'],
              ['乙槽初速率', rate.toFixed(2) + ' mmol/(L·s)'],
              ['甲槽初速率', '0.80 mmol/(L·s)'],
            ]
          },
          check: (v) => {
            const { volume, ca, cb } = mix(v)
            if (volume !== 10) return '两槽的液面应一样高。先核对原液和水的体积之和。'
            if (cb !== 40) return '总体积相同了。改动 B 原液的用量，还能单独研究 A 的影响吗？'
            return ca === 40 || '总体积和 B 都合适了。要增大 A 的浓度，可以用 A 原液替换一部分水。'
          },
          hints: [
            '先固定一份读数，试试只改变补水量。两种浓度都会变化。',
            '让 B 的用量和总体积都与甲相同。此时 A 的浓度与所取 A 原液的体积成正比。',
            '把甲所用的 A 原液体积加倍，再从总体积中扣掉两种原液的体积。',
          ],
          pass: '两槽总体积均为 10 mL，B 浓度相同。A 由 20 增至 40 mmol/L，初速率也变为原来的两倍。',
          submit: '核对配液单',
        }
      ),
      discover: lesson(
        '浓度的指数从哪里来',
        tex`反应 $\ce{2A + B -> P}$ 的初速率满足 $v=kc^m(\ce{A})c^n(\ce{B})$。表中各组同温，速率均按 A 的消耗计。`,
        (_, done) =>
          card(
            '同温初速率实验。甲乙只改变 A 的浓度，乙丙只改变 B 的浓度。',
            label(180, 22, '浓度单位为 mmol/L') +
              readings(
                36,
                [
                  ['组别', 'c(A)', 'c(B)', '初速率'],
                  ['甲', 20, 40, '0.80'],
                  ['乙', 40, 40, '1.60'],
                  ['丙', 40, 20, '0.40'],
                ],
                [62, 80, 80, 108],
                (i, j) => done && ((j === 1 && i === 1) || (j === 2 && i === 3)),
                30
              ) +
              label(180, 180, '初速率单位为 mmol/(L·s)', edge, 14),
            193
          ),
        [
          choice(
            tex`哪一组指数与三次读数都相符？`,
            [
              [tex`$m=1,\ n=2$`, '甲到乙只把 A 加倍，初速率加倍。丙到乙只把 B 加倍，初速率变为四倍。'],
              [tex`$m=2,\ n=1$`, '这恰好是反应式的计量数。若 A 的指数为 2，甲到乙的初速率应变成四倍。'],
              [tex`$m=1,\ n=1$`, '从丙到乙，B 浓度加倍。读数从 0.40 到 1.60，增幅超过一倍。'],
            ],
            [
              '先选两次 B 浓度相同的记录。',
              '比较甲、乙求出 A 的指数，再比较丙、乙求出 B 的指数。',
              tex`列出 $2^m=1.60/0.80$，$2^n=1.60/0.40$。`,
            ],
            '计量数决定同一反应中各物质消耗、生成的量之比。初速率随浓度怎样变，通常要由实验确定。'
          ),
        ]
      ),
      derive: lesson(
        '从物质的量曲线读出速率',
        tex`另一槽中只发生 $\ce{2D + E -> F}$，溶液体积恒为 $20.0\ \mathrm{mL}$。探头记录的是整槽中 D 的物质的量。`,
        decay,
        [
          {
            prompt: tex`从 $5$ 到 $15\ \mathrm s$，D 的浓度降低了多少？`,
            answer: 10,
            unit: 'mmol/L',
            decimals: 1,
            feedback: '先读两个时刻的纵坐标之差。求每升的量时，要把毫升换成升。',
            hints: [
              '第一个时刻是 5 s，取两个标记点的读数。',
              tex`$20.0\ \mathrm{mL}=0.0200\ \mathrm L$。`,
              tex`浓度降幅为 $(0.60-0.40)/0.0200$，单位为 $\mathrm{mmol/L}$。`,
            ],
            why: tex`D 减少 $0.20\ \mathrm{mmol}$，除以恒定的 $0.0200\ \mathrm L$，得到浓度的降幅 $10\ \mathrm{mmol/L}$。`,
          },
          {
            prompt: tex`这段时间用 D 表示的平均反应速率是多少？`,
            answer: 1,
            unit: 'mmol/(L·s)',
            decimals: 2,
            feedback: '时间间隔要从后一个时刻减去前一个时刻。用浓度变化的绝对值来算。',
            hints: [
              '平均速率描述每单位时间内浓度平均改变多少。',
              tex`$v(\ce{D})=\dfrac{|\Delta c(\ce{D})|}{15-5}$，分母单位为秒。`,
            ],
            why: tex`浓度降幅为 $10\ \mathrm{mmol/L}$，时间间隔为 $10\ \mathrm s$。平均消耗速率为 $1.00\ \mathrm{mmol/(L\cdot s)}$。求初速率则要看起点处的切线。`,
          },
          choice(
            '同一时间段内，用 F 表示的平均速率与用 D 表示的相比怎样？',
            [
              ['是它的一半', '每消耗两份 D，恰好生成一份 F。'],
              ['是它的两倍', 'D 的计量数更大。同一段时间里，D 的变化量绝对值更大。'],
              ['与它相等', '使用了相同的体积与时间，分子中的物质的量变化却不同。'],
            ],
            [
              '只看反应式中 D 和 F 前的系数。',
              tex`用同一段时间和同一体积相除，$v(\ce{F}):v(\ce{D})$ 等于两者变化量绝对值之比。`,
            ],
            tex`恒容且只发生这一个反应，$v(\ce{F})=v(\ce{D})/2=0.50\ \mathrm{mmol/(L\cdot s)}$。`
          ),
        ]
      ),
      guide: lesson(
        '只用压力表能否测速',
        tex`恒温下，$2.00\ \mathrm L$ 恒容气室中起始有 $0.360\ \mathrm{mol}$ 氨和 $0.120\ \mathrm{mol}$ 氩。只发生 $\ce{2NH3(g) <=> N2(g) + 3H2(g)}$，按理想气体处理。`,
        gauges,
        [
          {
            prompt: tex`总压在 $15\ \mathrm s$ 内升至原来的 $1.25$ 倍。气体总物质的量增加了多少？`,
            answer: 0.12,
            unit: 'mol',
            decimals: 3,
            feedback: '氩气不参加反应，却贡献了一部分初压。要把它计入起始总量。',
            hints: [
              '总压来自所有气体。',
              '理想气体在恒温恒容下，总压与总物质的量成正比。',
              tex`总量增幅为 $(0.360+0.120)\times(1.25-1)$，单位为摩尔。`,
            ],
            why: tex`由 $pV=nRT$，总量与总压一同增大 $25\%$。增量为 $0.480\times25\%=0.120$，单位为摩尔。`,
          },
          {
            prompt: tex`求这段时间内用 $\ce{H2}$ 表示的平均生成速率。`,
            answer: 0.006,
            unit: 'mol/(L·s)',
            decimals: 4,
            feedback: '气体总量的增量与氢气生成量不同。先合并所有气体的计量数变化，再换成氢气的量。',
            hints: [
              '每消耗两份氨，就有四份产物。气体总量净增加几份？',
              tex`总量增加 $0.120\ \mathrm{mol}$，氢气的生成量用 $0.120\times 3/(4-2)$ 计算，单位为摩尔。`,
              tex`把氢气生成量除以 $2.00\ \mathrm L$ 和 $15\ \mathrm s$。`,
            ],
            why: tex`氢气生成 $0.180\ \mathrm{mol}$，所以平均生成速率为 $0.180/(2.00\times15)=0.0060$，单位为 $\mathrm{mol/(L\cdot s)}$。只凭这两个压力读数还无法求初速率。`,
          },
        ]
      ),
    }
  }

  // C10-3. After an inert-gas addition, the pressure regulator either holds
  // V or holds p. All readings precede any subsequent reaction.
  {
    const methanol = tex`$\ce{CH3OH(g) <=> CO(g) + 2H2(g)}$`
    const charges = [0, 1, 2, 3, 4, 6]
    const paints = ['clay', 'jade', 'azure', 'iris']
    const names = ['CH₃OH', 'CO', 'H₂', 'Ne']
    const palette = ['#d97147', '#338d80', '#418abd', '#966bb0']
    function tank([regulated, index]) {
      const added = charges[index],
        total = 4 + added
      const volume = regulated ? total / 4 : 1
      const partial = [1, 1, 2, added].map((n) => (2 * n) / volume)
      return { added, volume, partial, p: (2 * total) / volume, ratio: 1 / (volume * volume) }
    }
    function symbolKey(y) {
      return rep(4, (i) => {
        const x = 20 + i * 87
        return ball(x, y - 5, 7, paints[i]) + t(x + 12, y, names[i], ink, 15, 'start')
      })
    }
    function parcels(x, base, width, height, added) {
      const count = 4 + added,
        perRow = Math.ceil(count / 2)
      return rep(count, (i) => {
        const type = [2, 0, 2, 1][i] ?? 3
        const cx = x + (((i % perRow) + 0.5) * width) / perRow
        const cy = base - ((i < perRow ? 0.71 : 0.29) + (i % 2 ? 0.03 : -0.03)) * height
        return ball(cx, cy, 6.5, paints[type])
      })
    }
    function regulator(v, done) {
      const { added, volume, partial, p } = tank(v)
      const y = 154 - volume * 42
      const lock = v[0] === 0
      const title =
        (lock ? '活塞锁定' : '活塞可随气体膨胀而升高') +
        '。充入氖气 ' +
        added +
        ' 摩尔，体积为原来的 ' +
        volume +
        ' 倍。总压 ' +
        p +
        ' 巴。横条中各段长度表示分压。'
      let start = 30
      return card(
        title,
        seaview(360, 178, 1) +
          crisp(
            panel(15, 11, 157, 151, 'slate') +
              r(25, 21, 136, 135, ink) +
              r(27, 23, 132, 131, '#e4e6d8') +
              r(27, y, 132, 154 - y, '#c6e8ec') +
              r(27, y, 132, 2, '#96c3b6') +
              r(27, y, 6, 154 - y, '#7aafbd55') +
              r(27, 149, 132, 5, '#67a2c34d') +
              panel(85, 10, 16, y - 14, 'ochre') +
              panel(64, 6, 58, 14, 'slate') +
              panel(27, y - 9, 132, 9, 'ochre') +
              rep(7, (i) => r(i % 2 ? 152 : 147, 152 - 14 * i, i % 2 ? 7 : 12, 1, edge)) +
              (lock
                ? panel(13, y - 12, 28, 14, 'clay') + panel(145, y - 12, 28, 14, 'clay')
                : panel(55, y - 16, 76, 8, 'slate')) +
              r(31, 27, 2, 120, '#ffffff99') +
              r(35, 40, 2, 90, '#ffffff66')
          ) +
          parcels(34, 154, 114, 42 * volume, added) +
          (!lock && added ? arrow(47, y - 16, 47, y - 29, teal, 2, 6) : '') +
          panel(188, 12, 155, 149, 'jade') +
          glassLabel(265, 32, 126, lock ? '定容 · 已锁止' : '定压 · 可升降') +
          dial(265, 85, 39, p / 20) +
          glassLabel(265, 143, 125, '总压 ' + p.toFixed(1) + ' bar') +
          shelf(0, 162, 360, 14) +
          crisp(
            r(29, 186, 302, 15, ink) +
              r(30, 187, 300, 13, '#e0ebdf') +
              partial
                .map((pi, i) => {
                  const seg = r(start, 187, 15 * pi, 13, palette[i]) + r(start, 188, 15 * pi, 2, '#ffffff70')
                  start += 15 * pi
                  return seg
                })
                .join('') +
              rep(11, (i) => r(30 + 30 * i, 201, 1, 4, edge))
          ) +
          symbolKey(225) +
          label(
            180,
            248,
            done ? '三种反应气体的分压均降为原来的一半' : '每球代表 1 mol，横条各段长度表示分压',
            pine,
            14
          ),
        259
      )
    }
    function locked(_, done) {
      return card(
        '同一气室，体积不变，充氖气后总压由 8 bar 上升到 12 bar。原有甲醇、一氧化碳、氢气各 1、1、2 mol。',
        rep(2, (i) => {
          const x = 16 + 193 * i
          return (
            panel(x, 12, 135, 81, 'slate') +
            crisp(r(x + 6, 18, 123, 67, '#d7ede9')) +
            parcels(x + 6, 85, 123, 67, 2 * i) +
            label(x + 68, 117, i ? '加入后 12 bar' : '原平衡 8 bar') +
            (done ? label(x + 68, 141, '氢气 4 bar', pine) : '')
          )
        }) +
          arrow(155, 55, 205, 55, pine, 2) +
          symbolKey(171) +
          label(180, 198, '每球代表 1 mol，恒温、恒容', edge, 14),
        211
      )
    }
    const contrast = (_, done) =>
      card(
        '充入等物质的量的惰性气体后，四种气体的分压均减半。',
        label(91, 22, '分压 / bar') +
          r(186, 11, 14, 10, teal) +
          label(226, 21, '原先', edge, 14) +
          r(256, 11, 14, 10, brick) +
          label(305, 21, '充气后', edge, 14) +
          rep(
            5,
            (i) => l(30, 142 - i * 24, 338, 142 - i * 24, line, 1) + t(21, 147 - i * 24, i, gray, 14, 'end')
          ) +
          rep(4, (i) => {
            const x = 68 + 77 * i,
              h = [1, 2, 1, 4][i] * 24
            return (
              r(x - 19, 142 - h, 17, h, teal) +
              r(x + 2, 142 - h / 2, 17, h / 2, brick) +
              label(x, 165, ['CO', 'H₂O', 'CO₂', 'H₂'][i])
            )
          }) +
          l(30, 142, 338, 142, ink, 1.5) +
          l(30, 142, 30, 36, ink, 1.5) +
          label(
            180,
            192,
            done ? '反应商的分子、分母同时变为原来的 1/4' : '忽略充气过程中化学反应的影响',
            pine,
            14
          ),
        205
      )
    function composition(i, done) {
      const base =
        label(180, 21, '原平衡 · 总压为 8 bar') +
        readings(
          36,
          [
            ['物质', 'CH₃OH', 'CO', 'H₂'],
            ['量 / mol', 1, 1, 2],
            ['分压 / bar', ...(i || done ? [2, 2, 4] : ['？', '？', '？'])],
          ],
          [99, 89, 72, 72],
          (row, col) => row === 2 && col === 3 && i === 0 && done
        )
      if (i < 2)
        return card(
          '三种气体共 4 mol。甲醇和一氧化碳各 1 mol，氢气 2 mol。',
          base +
            rep(4, (j) => r(30 + j * 75, 153, 74, 17, palette[[0, 1, 2, 2][j]])) +
            label(
              180,
              194,
              i && done ? '代入分压，分子中的氢气分压需平方' : '条带长度表示物质的量所占比例',
              edge,
              14
            ),
          207
        )
      return card(
        '恒温，体积扩大至 1.5 倍，三种气体各自的物质的量暂未变化。',
        base +
          arrow(180, 141, 180, 166, pine, 2, 7) +
          label(180, 188, '体积变为 1.5 倍，反应尚未来得及进行') +
          label(180, 213, done ? '每种分压都乘 2/3，浓度也按此比例变化' : '瞬间分压各自乘什么数？', pine, 14),
        226
      )
    }
    function conversion(i, done) {
      const values = i || done
      if (i === 2)
        return card(
          '温度不变。将原平衡的体积压缩到一半，同时补入 1 mol X，暂未发生反应。',
          label(180, 21, '压缩与补料在同一瞬间完成') +
            readings(
              33,
              [
                ['状态', '体积', 'X / mol', 'Y / mol', 'Z / mol'],
                ['原平衡', 'V', 1, '0.5', 1],
                ['操作后', 'V/2', 2, '0.5', 1],
              ],
              [80, 56, 68, 68, 68],
              (row, col) => row === 2 && (col === 1 || col === 2)
            ) +
            label(180, 157, '分压相对原平衡的倍数') +
            readings(
              170,
              [
                ['气体', 'X', 'Y', 'Z'],
                ['倍数', ...(done ? [4, 2, 2] : ['？', '？', '？'])],
              ],
              [85, 85, 85, 85],
              (row, col) => done && i === 1 && col === 1,
              28
            ),
          238
        )
      return card(
        '计量表。仅投入 2 mol X，平衡时它转化了一半。已知总压为 10 bar。',
        label(180, 23, '2X(g)  ⇌  Y(g) + 2Z(g)') +
          readings(
            38,
            [
              ['量 / mol', 'X', 'Y', 'Z', '合计'],
              ['起始', 2, 0, 0, 2],
              ['变化', '−1', ...(values ? ['+0.5', '+1', '+0.5'] : ['？', '？', '？'])],
              ['平衡', 1, ...(values ? ['0.5', 1, '2.5'] : ['？', '？', '？'])],
            ],
            [93, 57, 57, 57, 72],
            (row, col) => row === 3 && col === 4 && values,
            31
          ) +
          label(180, 187, i === 1 && done ? '平衡分压依次为 4、2、4 bar' : '平衡总压为 10 bar', pine),
        202
      )
    }

    islandMissions['C10-3'] = {
      title: '浮阀调压舱',
      crew: 'belt',
      brief: '给调压舱补氖气，在总压不变时调低反应商',
      intro: '高处的总压表已经复位，分压表却亮起警灯。检查浮阀和锁销，找出哪一种充气方式会让平衡移动。',
      observe: lesson(
        '总压升高，氢气分压也升高吗',
        tex`舱内为理想气体。反应 ${methanol} 已达平衡。保持温度，锁住活塞后充入惰性气体氖，忽略充入过程中的反应。`,
        locked,
        [
          choice(
            '比较充入前与刚充入的瞬间，氢气分压怎样变？',
            [
              ['不变', '氢气仍占据原来的体积，物质的量和温度也未变。'],
              ['增大', '总压升高的部分来自新充入的氖气。各组分的分压未必一起升高。'],
              ['减小', '氢气占总量的比例下降，但同时总压升高了。'],
            ],
            [
              '只数氢气对应的球，比较气室的体积。',
              tex`把氢气单独看成充满全舱的气体。它的分压为 $p(\ce{H2})=n(\ce{H2})RT/V$。`,
            ],
            tex`也可用摩尔分数算。充入前为 $8\times 2/4=4$，充入后为 $12\times 2/6=4$，单位都是 $\mathrm{bar}$。`
          ),
        ]
      ),
      operate: device(
        '让压力表保持原读数',
        tex`原平衡 ${methanol} 的总压为 $8\ \mathrm{bar}$。理想气体保持恒温，每次从原平衡出发，只读充入氖气后尚未来得及反应的瞬间。`,
        {
          goal: tex`总压保持原值，让 $Q_p$ 降至 $K_p$ 的四分之一。用 $Q_p=\dfrac{p(\ce{CO})p^2(\ce{H2})}{p(\ce{CH3OH})}$。`,
          controls: [
            { name: '浮阀状态', labels: ['锁住活塞', '维持原总压'] },
            { name: '补入氖气', labels: charges.map((n) => n + ' mol') },
          ],
          picture: regulator,
          meters: (v) => {
            const { volume, partial } = tank(v)
            return [
              ['体积比 V/V₀', volume.toFixed(2)],
              ...partial.slice(0, 3).map((q, i) => [names[i] + ' 分压', q.toFixed(2) + ' bar']),
            ]
          },
          check: (v) => {
            const { p, added, ratio } = tank(v)
            if (!added) return '先给气室充一点氖气，观察压力表和活塞。'
            if (p !== 8) return '总压超过原值。锁住活塞时，哪些气体的分压真的改变了？'
            if (ratio !== 0.25)
              return ratio > 0.25
                ? '总压合适。反应商还偏大，试着继续扩大体积。'
                : '总压合适。反应商降得过多，检查氢气分压的平方。'
            return true
          },
          hints: [
            '补入气体后，总压要保持原值，活塞需要能移动。',
            '甲醇与一氧化碳的物质的量相同，两者分压始终相等。反应商就只剩下氢气分压的平方。',
            tex`原平衡氢气分压为 $4\ \mathrm{bar}$。若平方降至原来的四分之一，分压本身应变为多少？`,
          ],
          pass: '补入 4 mol 氖气并维持原总压，体积加倍。反应商变为原来的四分之一，小于平衡常数，甲醇随后净分解。',
          submit: '接通浮阀',
        }
      ),
      discover: lesson(
        '同样是稀释，平衡一定移动吗',
        tex`改为 $\ce{CO(g) + H2O(g) <=> CO2(g) + H2(g)}$。达到平衡后，恒温恒压充入氖气，充入量与原气体总物质的量相等，各反应气体的分压均减半。`,
        contrast,
        [
          choice(
            '按理想气体处理，此后平衡如何变化？',
            [
              ['不移动', '四种分压都减半，反应商仍等于平衡常数。'],
              ['正向移动', '只看产物的分压减小还不够。反应物的分压也减小了。'],
              ['逆向移动', '体积增大有利于气体计量数总和较大的一侧。这里两边相同。'],
            ],
            [
              '数一数气体的计量数之和，左右各是多少？',
              tex`比较 $Q_p=\dfrac{p(\ce{CO2})p(\ce{H2})}{p(\ce{CO})p(\ce{H2O})}$ 在充气前后的大小。`,
              '分子和分母各有两个一次方因子。把每个因子都乘以二分之一。',
            ],
            tex`温度不变，$K_p$ 不变。分压同倍数变化时，若方程式两边气体计量数之和相同，$Q_p$ 也不变。只因反应物相对变稀就判逆移，会漏掉分子的变化。`
          ),
        ]
      ),
      derive: lesson(
        '从物质的量算到反应商',
        tex`恒温，理想气体反应 ${methanol} 达到平衡。下列计算均用 $\mathrm{bar}$ 代入分压。`,
        composition,
        [
          {
            prompt: '平衡时氢气分压是多少？',
            answer: 4,
            unit: 'bar',
            decimals: 2,
            feedback: '把氢气的物质的量除以三种气体的总量，再乘总压。',
            hints: [
              '同温同体积，每摩尔理想气体对总压的贡献相同。',
              tex`$p_i/p_{\text{总}}=n_i/n_{\text{总}}$。氢气占 $2/(1+1+2)$。`,
            ],
            why: tex`将 $p_i=n_iRT/V$ 与 $p_{\text{总}}=n_{\text{总}}RT/V$ 相除，得到 $p_i=x_i p_{\text{总}}$。氢气占一半，分压为 $4\ \mathrm{bar}$。`,
          },
          {
            prompt: tex`这条反应在该温度下的 $K_p$ 数值是多少？`,
            answer: 16,
            unit: '',
            decimals: 2,
            feedback: '平衡常数中用每种气体的分压。氢气计量数是 2，分压要平方。',
            hints: [
              '生成物的分压放在分子，反应物的分压放在分母。',
              tex`$K_p=\dfrac{p(\ce{CO})p^2(\ce{H2})}{p(\ce{CH3OH})}$，取平衡分压。`,
            ],
            why: tex`分压按 $\mathrm{bar}$ 代入，$K_p$ 数值为 $2\times4^2/2=16$。任意时刻的分压按同一形式代入，得到 $Q_p$。`,
          },
          choice(
            tex`不补气，只把气室体积迅速扩大到原来的 $1.5$ 倍。扩容瞬间 $Q_p/K_p$ 等于多少？`,
            [
              [tex`$\dfrac49$`, '每种分压都乘以三分之二，最终多出两个这样的因子。'],
              [tex`$\dfrac23$`, '氢气的分压确实变为原来的三分之二。它在反应商中是二次方。'],
              [tex`$\dfrac94$`, '扩容瞬间，各反应气体的量不变，分压与体积成反比。'],
            ],
            [
              '扩容瞬间，哪种反应气体的物质的量变了？',
              tex`由 $p_i=n_iRT/V$，每种分压乘以 $2/3$。`,
              tex`分子乘以 $(2/3)^3$，分母乘以 $2/3$。`,
            ],
            tex`瞬间 $Q_p/K_p=(2/3)^2=4/9$。同温下 $Q_p<K_p$，接着净反应正向进行。所有气体分压同倍变化时，才能这样合并指数。`
          ),
        ]
      ),
      guide: lesson(
        '压缩的同时又补料',
        tex`恒温，理想气体反应 $\ce{2X(g) <=> Y(g) + 2Z(g)}$ 起始只有 $2\ \mathrm{mol}$ 的 X。平衡时 X 的转化率为 $50\%$，总压为 $10\ \mathrm{bar}$。`,
        conversion,
        [
          {
            prompt: '原平衡时气体总物质的量是多少？',
            answer: 2.5,
            unit: 'mol',
            decimals: 2,
            feedback: '消耗一摩尔 X，按计量数同时生成半摩尔 Y 和一摩尔 Z。别忘了剩余的 X。',
            hints: [
              '两份 X 转化后，产生几份气体？',
              tex`总量等于起始量加上净增量。每消耗 $2\ \mathrm{mol}$ 的 X，总量增加 $1\ \mathrm{mol}$。`,
            ],
            why: tex`X 消耗 $1\ \mathrm{mol}$，气体总量增加 $0.5\ \mathrm{mol}$，平衡时共有 $2.5\ \mathrm{mol}$。`,
          },
          {
            prompt: tex`分压按 $\mathrm{bar}$ 代入，求这条反应的 $K_p$ 数值。`,
            answer: 2,
            unit: '',
            decimals: 2,
            feedback: '用平衡时的气体总量求摩尔分数。分母中的 X 与分子中的 Z 都要平方。',
            hints: [
              '三种平衡量都除以气体总量，再分别乘总压。',
              tex`$K_p=\dfrac{p(\ce{Y})p^2(\ce{Z})}{p^2(\ce{X})}$。`,
            ],
            why: tex`平衡分压依次为 $4$、$2$、$4\ \mathrm{bar}$，$K_p$ 数值为 $2\times4^2/4^2=2$。`,
          },
          choice(
            tex`在原平衡基础上，将体积减半，同时补入 $1\ \mathrm{mol}$ 的 X。忽略操作过程中的反应，随后净反应向哪边进行？`,
            [
              ['正向', '补入 X 后，单位体积里 X 的量增加得尤其多。'],
              ['逆向', '只压缩时会逆移。这里还补入了 X，它的分压增加得更多。'],
              ['仍然平衡', '两种影响方向相反，不代表恰好抵消。注意 X 在分母中的指数。'],
            ],
            [
              '先把体积变化和补料的影响分开。',
              tex`由 $p_i=n_iRT/V$，Y、Z 的分压都加倍。X 的量也加倍，它的分压乘以几？`,
              tex`设 X 分压变为原来的 $a$ 倍，算 $Q_p/K_p=2\times2^2/a^2$。`,
            ],
            tex`X 的分压变成原来的 $4$ 倍。于是 $Q_p/K_p=8/16=1/2<1$，平衡正向移动。补料破坏了所有分压同倍变化的前提。`
          ),
        ]
      ),
    }
  }

  // C10-4. Ideal A ⇌ B, equal standard-state pressures, H and S held fixed.
  // k₊ and k₋ scale together with the catalyst. The forward activation
  // energy is 50 kJ/mol and detailed balance gives the reverse coefficient.
  {
    const temperatures = [320, 340, 360, 380, 400]
    const filters = ['无催化剂', '催化剂甲', '催化剂乙']
    const percent = (n) => n.toFixed(1) + '%'
    function thermal([i, j]) {
      const temperature = temperatures[i],
        R = 8.314
      const K = Math.exp((24000 - 60 * temperature) / (R * temperature))
      const forward = 0.03 * (j + 1) * Math.exp((50000 / R) * (1 / 360 - 1 / temperature))
      const reverse = forward / K
      const limit = (100 * K) / (1 + K)
      const at = (min) => limit * (1 - Math.exp(-(forward + reverse) * min))
      return { temperature, at, limit }
    }
    function traces(left, right, baseline, sets, showLimit = true) {
      const x = (v) => left + (v * (right - left)) / 20
      const y = (n) => baseline - 1.16 * n
      return (
        rep(5, (i) => {
          const z = y(25 * i)
          return l(left, z, right, z, line, 1) + t(left - 7, z + 5, 25 * i, edge, 14, 'end')
        }) +
        [5, 10, 15, 20]
          .map(
            (k) => l(x(k), baseline, x(k), baseline + 4, ink, 1.2) + label(x(k), baseline + 21, k, edge, 14)
          )
          .join('') +
        arrow(left, baseline, right + 19, baseline, ink, 1.4, 6) +
        arrow(left, baseline, left, y(100) - 11, ink, 1.4, 6) +
        sets
          .map(({ data, color }, i) => {
            const end = data.at(20)
            return (
              (showLimit && (!i || data.limit !== sets[0].data.limit)
                ? l(
                    left,
                    y(data.limit),
                    right,
                    y(data.limit),
                    sets.length === 1 || sets[0].data.limit === sets[1].data.limit ? plum : color,
                    1.7,
                    '5 4'
                  )
                : '') +
              curve((t) => [x(t), y(data.at(t))], 0, 20, color, 2.35, 110) +
              o(x(20), y(end), 3, color, ivory, 1.1)
            )
          })
          .join('')
      )
    }
    function chamber(v, done) {
      const [i, j] = v,
        data = thermal(v)
      const stem = 120 - 16 * i
      return card(
        '恒温箱设在 ' +
          data.temperature +
          ' K，' +
          filters[j] +
          '。实线是 20 分钟内的转化率，虚线为同温平衡转化率。',
        seaview(110, 198, 2) +
          panel(7, 12, 96, 171, 'slate') +
          glassLabel(55, 33, 81, data.temperature + ' K') +
          crisp(
            r(21, 47, 20, 88, ink) +
              r(23, 49, 16, 84, '#d9efe5') +
              r(24, stem, 14, 133 - stem, '#be5033') +
              r(27, stem, 3, 132 - stem, '#ffa662') +
              rep(5, (k) => r(34, 120 - 16 * k, 8, 1, ink)) +
              panel(48, 49, 44, 85, 'ochre') +
              r(53, 53, 34, 75, '#173639') +
              rep(
                5,
                (k) =>
                  r(58, 114 - 14 * k, 24, 8, k <= i ? '#f7904f' : '#547371') +
                  r(60, 115 - 14 * k, 20, 2, k <= i ? '#ffdc83' : '#8aada4')
              ) +
              panel(14, 140, 82, 32, j === 0 ? 'slate' : j === 1 ? 'jade' : 'iris')
          ) +
          glassLabel(55, 156, 72, j === 0 ? '空槽' : j === 1 ? '甲芯' : '乙芯') +
          shelf(0, 181, 110, 15) +
          label(234, 23, 'A 的转化率 / %') +
          traces(152, 332, 168, [{ data, color: teal }]) +
          label(240, 210, '时间 / min', edge, 14) +
          l(33, 232, 55, 232, teal, 2.5) +
          label(103, 237, '转化曲线', ink, 14) +
          l(175, 232, 197, 232, plum, 2, '4 3') +
          label(263, 237, done ? '同温平衡上限' : '平衡转化率', ink, 14),
        249
      )
    }
    function compare(stage, done) {
      const isRate = stage === 'catalyst'
      const first = thermal(isRate ? [2, 0] : [1, 0]),
        second = thermal(isRate ? [2, 2] : [3, 0])
      const labels = isRate ? ['无催化剂', '催化剂乙'] : ['340 K', '380 K']
      const footer = done
        ? isRate
          ? '两条曲线都趋近 ' + percent(first.limit)
          : '平衡转化率分别为 ' + percent(first.limit) + '、' + percent(second.limit)
        : isRate
          ? '温度均为 360 K，紫色虚线为平衡读数'
          : '从投料到第 20 分钟，起始只有 A'
      return card(
        '转化率随时间变化。20 分钟时，' +
          labels[0] +
          ' 为 ' +
          percent(first.at(20)) +
          '，' +
          labels[1] +
          ' 为 ' +
          percent(second.at(20)) +
          '。' +
          footer,
        label(56, 20, '转化率 / %', ink, 14) +
          rep(
            2,
            (k) =>
              l(122 + k * 110, 15, 141 + k * 110, 15, k ? brick : teal, 2.5) +
              label(182 + k * 110, 20, labels[k], k ? brick : teal, 14)
          ) +
          traces(
            44,
            324,
            165,
            [
              { data: first, color: teal },
              { data: second, color: brick },
            ],
            done || isRate
          ) +
          label(180, 207, '时间 / min', edge, 14) +
          label(180, 230, footer, pine, 14),
        242
      )
    }
    function ledger(i, done) {
      const result = i > 0 || done
      return card(
        '给定组成下，焓变负 24.0 千焦每摩尔，熵变负 60.0 焦每摩尔每开尔文。两者随温度的变化忽略。',
        label(180, 22, '给定组成 · 恒温恒压') +
          readings(
            36,
            [
              ['量', '给定值', '单位'],
              ['ΔH', '−24.0', 'kJ/mol'],
              ['ΔS', '−60.0', 'J/(mol·K)'],
            ],
            [67, 111, 151],
            (row, col) => i === 0 && row === 2 && col === 2,
            30
          ) +
          (i < 2
            ? label(180, 152, '温度 T ＝ 360 K') +
              readings(
                164,
                [
                  ['kJ/mol', 'ΔH', 'TΔS', 'ΔG'],
                  ['数值', '−24.0', result ? '−21.6' : '？', i === 1 && done ? '−2.4' : '？'],
                ],
                [87, 80, 80, 82],
                (row, col) => done && row === 1 && col === 2 + i,
                28
              )
            : label(180, 157, 'ΔG ＝ ΔH − TΔS') +
              arrow(37, 185, 328, 185, ink, 1.6, 7) +
              label(64, 208, '低温', edge, 14) +
              label(302, 208, '高温', edge, 14) +
              (done
                ? l(175, 177, 175, 193, brick, 2) + label(175, 210, '400 K', brick, 14)
                : label(175, 210, '临界温度？', pine, 14))),
        229
      )
    }
    function production(i, done) {
      const mark = (row, col) =>
        done &&
        ((i === 0 && row === 2 && col === 2) ||
          (i === 1 && row > 0 && col === 2) ||
          (i === 2 && row === 3 && col === 2))
      return card(
        '纯 C 进料，分别记录三个温度下第 8 分钟与平衡时的转化率，百分数保留一位小数。',
        label(180, 22, 'C 的转化率 / %') +
          readings(
            35,
            [
              ['温度 / K', '第 8 分钟', '平衡时'],
              [300, '9.0', '33.3'],
              [350, '32.0', '60.0'],
              [420, '71.0', '81.8'],
            ],
            [106, 118, 108],
            mark
          ) +
          label(
            180,
            191,
            i === 0 && done
              ? '350 K 时，C 与 D 的量之比为 2∶3'
              : i === 2 && done
                ? '目标线为 75%，只有最高温的上限超过它'
                : '各组起始量相同，只投入 C',
            pine,
            14
          ),
        205
      )
    }

    const exchange = tex`$\ce{A(g) <=> B(g)}$`
    islandMissions['C10-4'] = {
      title: '地热恒温井',
      crew: 'tower',
      brief: '给恒温井选温度和催化剂，赶上供料时刻',
      intro: '地热井的供料车二十分钟后到站。旧记录只写了“高温反应快”，要靠转化率曲线选出合适的工况。',
      observe: lesson(
        '转化更快，平衡转化率也高吗',
        tex`井口的两个密闭恒温箱中只发生 ${exchange}。等量的纯 A 同时投料。暂时只能看到最初 $20\ \mathrm{min}$ 的记录。`,
        (_, done) => compare('time', done),
        [
          choice(
            '在同一时刻，高温组已转化得更多。仅由眼前两段曲线，怎样判断平衡转化率的高低？',
            [
              ['还不能判断', '还缺少足够长时间的记录或平衡常数。'],
              ['高温组一定更高', '红线在第 20 分钟高，只能说明截至此时它已转化得更多。'],
              ['低温组一定更高', '目前还没有给出焓变。低温是否有利于平衡，取决于反应的吸放热方向。'],
            ],
            [
              '找出横轴的终点。它表示采样结束还是达到平衡？',
              '温度影响反应快慢，也改变平衡组成。想一想两条线在 20 分钟后还有没有可能相交。',
            ],
            tex`延长观测后发现，$340\ \mathrm K$ 下平衡转化率约为 $78.1\%$，高于 $380\ \mathrm K$ 时的 $59.4\%$。早期走势和平衡限度可以给出不同的排序。`
          ),
        ]
      ),
      operate: device(
        '在供料车到站前完成转化',
        tex`只投入等量的 A，比较 ${exchange} 在不同恒温条件下的转化率。虚线对应充分平衡时的读数，读数取一位小数。`,
        {
          goal: tex`选择温度和催化剂，让第 $20$ 分钟的转化率至少达到 $62\%$。`,
          controls: [
            { name: '恒温箱设定', labels: temperatures.map((n) => n + ' K') },
            { name: '催化槽', labels: filters },
          ],
          picture: chamber,
          meters: (v) => {
            const s = thermal(v)
            return [
              ['第 20 分钟', percent(s.at(20))],
              ['平衡时', percent(s.limit)],
            ]
          },
          check: (v) => {
            const s = thermal(v)
            if (s.limit < 62) return '该温度的平衡上限已低于目标。换催化剂无法抬高虚线，先换温度。'
            if (s.at(20) >= 62) return true
            return v[1] === 2
              ? '这一档催化时仍来不及。提高温度再试，同时留意平衡上限。'
              : '平衡转化率足够高，但曲线右端还没达标。保持温度，试着换一块催化芯。'
          },
          hints: [
            '先按平衡读数排除无论等多久都达不到目标的温度。',
            '固定温度，比较换催化剂前后同一时刻的读数。留意哪一项读数没变。',
            '在平衡上限够高的几档中，找出第 20 分钟转化率最高的组合。',
          ],
          pass: (v) => {
            const s = thermal(v)
            return (
              '360 K 配催化剂乙，20 分钟时约转化 ' +
              percent(s.at(20)) +
              '，平衡时约为 ' +
              percent(s.limit) +
              '。温度太高，纵然反应很快，平衡上限仍可能过低。'
            )
          },
          submit: '按时交料',
        }
      ),
      discover: lesson(
        '同一温度，为什么曲线不同',
        tex`密闭恒温箱内只发生 ${exchange}，两组均从相同的纯 A 开始，除催化剂外条件相同。`,
        (_, done) => compare('catalyst', done),
        [
          choice(
            '换用催化剂乙，哪一种判断有依据？',
            [
              ['前 20 分钟转化更多，平衡常数相同', '两组温度相同，虚线重合，红线更快接近虚线。'],
              ['平衡常数更大，转化才会更快', '曲线上方的虚线给出平衡转化率。差别出现在尚未平衡的时候。'],
              ['只加快正反应，不影响逆反应', '催化剂提供另一条反应路径。正、逆反应都可沿这条路径进行。'],
            ],
            [
              '在第 20 分钟和充分平衡时各比较一次。',
              '温度不变。催化剂能降低反应经过的能垒，反应物和生成物本身的能量有没有改变？',
            ],
            '催化剂能使正逆反应加快，缩短接近平衡所需的时间。同一反应在给定温度下的平衡常数不变，进料和约束相同，平衡组成也相同。'
          ),
        ]
      ),
      derive: lesson(
        '温度如何影响自发方向',
        tex`在给定组成、恒温恒压下，用 $\Delta G=\Delta H-T\Delta S$ 判断净反应的自发方向。给定的焓变、熵变随温度的变化忽略。`,
        ledger,
        [
          {
            prompt: tex`设 $T=360\ \mathrm K$，求 $T\Delta S$。注意给出的熵变以焦耳计。`,
            answer: -21.6,
            unit: 'kJ/mol',
            decimals: 1,
            feedback: '保留熵变的负号。把焦耳换成千焦，数值要除以一千。',
            hints: [
              '温度用开尔文。熵变乘温度后，单位中的 K 会约掉。',
              tex`先把 $-60.0\ \mathrm{J/(mol\cdot K)}$ 换成 $-0.0600\ \mathrm{kJ/(mol\cdot K)}$。`,
            ],
            why: tex`$T\Delta S=360\times(-0.0600)=-21.6$，单位为 $\mathrm{kJ/mol}$。与焓变的单位统一后才能相减。`,
          },
          {
            prompt: tex`给定组成下，$360\ \mathrm K$ 时的 $\Delta G$ 为多少？`,
            answer: -2.4,
            unit: 'kJ/mol',
            decimals: 1,
            feedback: '熵变为负值，公式中要减去一个负数。',
            hints: [
              '把焓变和温度乘熵变的值分别写好，先别去掉负号。',
              tex`代入 $\Delta G=\Delta H-T\Delta S$，计算 $-24.0-(-21.6)$。`,
            ],
            why: tex`$\Delta G=-2.4\ \mathrm{kJ/mol}<0$，从给定状态出发，正向有自发趋势。这一判断并不给出转化所需的时间。`,
          },
          choice(
            '同样的初始组成下，在哪个温度范围，正向有自发趋势？',
            [
              [tex`$T<400\ \mathrm K$`, '熵变为负，升温使熵变项对正向反应更不利。'],
              [tex`$T>400\ \mathrm K$`, '升高温度会使这里的自由能变增大，重新核对不等号方向。'],
              ['任何温度都可以', '放热有利于正向，但熵变为负，温度越高，后一项的影响越大。'],
            ],
            [
              '在给定状态下，正向有自发趋势的条件是自由能变小于零。',
              tex`用千焦作能量单位，令 $-24.0+0.0600T<0$。`,
            ],
            tex`临界温度为 $400\ \mathrm K$，此时该给定组成满足平衡条件。低于它，$\Delta G<0$。改变组成后，判断所用的自由能变也可能改变。`
          ),
        ]
      ),
      guide: lesson(
        '新料线的温度窗口',
        tex`另一种理想气体反应 $\ce{C(g) <=> D(g)}$，每次只加入相同量的纯 C。表内给出各恒温条件下的转化率，无副反应。`,
        production,
        [
          {
            prompt: tex`$350\ \mathrm K$ 下的浓度平衡常数是多少？`,
            answer: 1.5,
            unit: '',
            decimals: 2,
            feedback: '第 8 分钟时还没达到平衡。平衡转化率给出已消耗的份额，分母要用剩余的份额。',
            hints: [
              '设起始有一摩尔 C。按平衡转化率分别写出 C 与 D 的平衡量。',
              tex`$K_c=c(\ce{D})/c(\ce{C})$。两者共用一个体积，计算 $0.60/(1-0.60)$。`,
            ],
            why: tex`平衡时 C 和 D 的量分别为起始量的 $40\%$ 和 $60\%$。同一体积可约去，$K_c=1.50$。`,
          },
          choice(
            '由哪条证据可以判断该温度范围内正反应的热效应？',
            [
              ['升温使平衡转化率增大，正反应吸热', '相同的进料下，升温使平衡偏向 D。'],
              ['升温使平衡转化率增大，正反应放热', '升温有利于吸热方向。若正反应放热，升温会使平衡偏向 C。'],
              [
                '升温后第 8 分钟转化更多，正反应吸热',
                '未平衡时的读数还受反应速率影响，仅靠这一列无法判断热效应。',
              ],
            ],
            ['先遮住第 8 分钟的读数。', '升温有利于哪一个方向？再用升温有利于吸热方向的规律。'],
            tex`若平衡转化率为 $\alpha$，则 $K_c=\alpha/(1-\alpha)$。平衡转化率随温度升高而增大，$K_c$ 也增大，正反应吸热。`
          ),
          choice(
            tex`只考虑更换活性更高的催化剂，要让第 $8$ 分钟的转化率达到 $75\%$，哪一判断最稳妥？`,
            [
              [
                tex`只有 $420\ \mathrm K$ 有可能，还应复测`,
                '该温度的平衡上限够高，但催化剂的实际加速效果仍未知。',
              ],
              [tex`$420\ \mathrm K$ 一定能达标`, '上限足够不能保证在规定时间内达到目标。'],
              ['三个温度都可通过换催化剂达标', '有两档的平衡上限已经低于目标。'],
            ],
            [
              '把三档平衡转化率与目标逐项比较。',
              '催化剂不改变平衡常数。对尚未排除的温度，能否仅凭“活性更高”确定加快了多少？',
            ],
            tex`只有 $420\ \mathrm K$ 时的平衡转化率 $81.8\%$ 超过目标。原有记录为 $71.0\%$，仍需实测换催化剂后 $8$ 分钟的转化率。`
          ),
        ]
      ),
    }
  }

  // Acid–base stations use concentrations in mol/L in their equilibrium
  // equations. Balance charge in logarithmic space, retaining both H⁺ and OH⁻
  // unless the lesson explicitly neglects the ionisation of water.
  function neutralRoot(netPositive) {
    let low = 0,
      high = 14
    for (let i = 0; i < 58; i++) {
      const mid = (low + high) / 2
      if (netPositive(10 ** -mid) > 0) low = mid
      else high = mid
    }
    return (low + high) / 2
  }
  const acidPH = (total, sodium, ka, kw = 1e-14) =>
    neutralRoot((h) => h + sodium - (total * ka) / (h + ka) - kw / h)
  const superscript = (n) =>
    String(n)
      .split('')
      .map((c) => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]))
      .join('')
  function scientific(n, digits = 1) {
    if (!n) return '0'
    const [factor, power] = n.toExponential(digits).split('e')
    return factor + '×10' + superscript(+power)
  }
  // The glass edges carry the blue tint, not the chemical indicator.
  function cylinder(x, top, width, h, fraction, divisions = 5, tint = '#e4f5f4') {
    const depth = h * fraction,
      y = top + h - depth
    return crisp(
      panel(x - 5, top + h, 2 * 5 + width, 9, 'slate') +
        r(x - 2, top, width + 4, h + 2, ink) +
        r(x, top, width, h, '#faf7eb') +
        r(x, y, width, depth, tint) +
        r(x, y, width, 1.5, '#3489a3') +
        r(x + 1, top, 3, h, '#bee1e9') +
        r(x + 5, top + 4, 1, h - 7, white) +
        r(x + width - 7, top, 5, h, '#447da52e') +
        r(x + width - 7, y, 2, depth, '#90c6db') +
        rep(divisions, (k) =>
          r(x + width - (k % 2 ? 8 : 13), top + (k * h) / divisions, k % 2 ? 8 : 13, 1, edge)
        ) +
        r(x - 4, top - 3, width + 8, 3, ink) +
        r(x - 3, top - 2, width + 5, 1, ivory)
    )
  }

  // C11-1. Undissociated molecules and free ions count acid units once.
  {
    const stocks = [5, 10, 15, 20],
      volumes = [25, 50, 75, 100, 150, 200]
    function diluted([i, j]) {
      const stock = stocks[i],
        volume = volumes[j]
      const total = (0.022 * stock) / volume,
        ka = 2e-5
      const h = (2 * total * ka) / (ka + Math.sqrt(ka * ka + 4 * ka * total))
      return { stock, volume, h, alpha: h / total, ions: 1000 * h * volume, units: 22 * stock }
    }
    function dose(v, done) {
      const { stock, volume, h, ions } = diluted(v)
      const width = 7.2 * ions
      return card(
        '取弱酸原液 ' +
          stock +
          ' mL，稀释至 ' +
          volume +
          ' mL。下方刻度表示 A⁻ 的物质的量，红线标记 20 μmol。',
        seaview(360, 167, 2) +
          panel(6, 11, 102, 144, 'slate') +
          panel(117, 11, 114, 144, 'jade') +
          glassLabel(57, 33, 88, '取样量') +
          glassLabel(174, 33, 98, '稀释至') +
          cylinder(43, 49, 28, 73, stock / 25, 5) +
          cylinder(141, 49, 66, 73, volume / 225, 9) +
          glassLabel(57, 144, 78, stock + ' mL') +
          glassLabel(174, 144, 86, volume + ' mL') +
          arrow(81, 72, 132, 72, '#914125', 3, 9) +
          panel(241, 24, 112, 126, 'ochre') +
          glassLabel(297, 45, 92, 'pH 探头') +
          crisp(
            panel(250, 59, 94, 45, 'slate') +
              r(255, 64, 84, 33, '#143c45') +
              r(250, 114, 92, 23, '#3c3733') +
              rep(9, (k) => r(256 + k * 9, 120, 6, 10, k < (volume - stock) / 23 ? '#a9dced' : '#616a65'))
          ) +
          label(297, 88, (-Math.log10(h)).toFixed(2), '#ccffe1', 19) +
          shelf(0, 158, 360, 10) +
          label(180, 190, 'A⁻ 的物质的量 / μmol') +
          r(36, 203, 288, 15, '#dce8e0') +
          r(36, 203, width, 15, done ? pine : teal) +
          r(36, 204, width, 2, mint) +
          l(180, 197, 180, 223, brick, 2.3) +
          rep(
            5,
            (k) =>
              l(36 + k * 72, 218, 36 + k * 72, 223, ink, 1.2) +
              label(36 + k * 72, 240, k * 10, k === 2 ? brick : ink, 14)
          ),
        252
      )
    }
    const species = (x, y, dissociated) => {
      const dx = dissociated ? 17 : 8
      return (
        (dissociated ? '' : l(x - dx, y, x + dx, y, ink, 4)) +
        ball(x - dx, y, 7, 'ochre') +
        ball(x + dx, y, 10, 'azure') +
        (dissociated ? label(x - dx, y - 10, '+', brick, 14) + label(x + dx, y - 10, '−', blue, 14) : '')
      )
    }
    const count = (_, done) =>
      card(
        '图中有 8 个 HA 分子、2 个 H⁺ 和 2 个 A⁻。水分子未画出。',
        panel(13, 14, 334, 104, 'slate') +
          r(20, 21, 320, 91, '#e6f5f4') +
          rep(10, (i) => species(52 + 64 * (i % 5), 49 + 42 * Math.floor(i / 5), i === 1 || i === 8)) +
          species(53, 153, false) +
          label(101, 158, 'HA') +
          species(193, 153, true) +
          label(275, 158, 'H⁺ 与 A⁻') +
          label(180, 195, done ? '两对离子来自两个 HA 分子' : '只画溶质微粒，球的大小为示意', pine, 14),
        208
      )
    const change = (_, done) => {
      const a = diluted([1, 1]),
        b = diluted([1, 3])
      const values = [a.h * 1000, a.h * 500, b.h * 1000]
      return card(
        '相同的酸样由 50 mL 稀释至 100 mL。氢离子浓度先减半，随后上升到 0.200 mmol/L。',
        rep(3, (i) => {
          const x = 63 + i * 117
          return (
            cylinder(x - 29, 22, 58, 65, i ? 0.8 : 0.4, 5) +
            label(x, 119, ['原平衡', '加水瞬间', '新平衡'][i], ink, 14)
          )
        }) +
          readings(
            131,
            [
              ['mL', 50, 100, 100],
              ['c / (mmol/L)', ...values.map((c) => c.toFixed(3))],
              [
                'n / μmol',
                ...(done ? [a.ions, a.ions, b.ions].map((n) => n.toFixed(2)) : ['？', '？', '？']),
              ],
            ],
            [115, 75, 75, 75],
            (i, j) => done && i === 2 && j > 0,
            26
          ) +
          label(180, 232, 'c 和 n 均指 H⁺，读数已取近似值', edge, 14),
        244
      )
    }
    function acidBoard(i, done) {
      return card(
        '取原液 10.0 mL，含酸总计 220 μmol，加水稀释至 100 mL。氢离子浓度为 0.200 mmol/L。',
        label(180, 21, '原液 10.0 mL　含酸 220 μmol') +
          arrow(180, 32, 180, 53, pine, 2, 7) +
          label(180, 73, '稀释至 100 mL，达到电离平衡') +
          readings(
            85,
            [
              ['浓度', '总酸', 'A⁻', 'HA'],
              [
                'mmol/L',
                i > 0 || done ? '2.20' : '？',
                i > 1 || (i === 1 && done) ? '0.200' : '？',
                i > 1 || (i === 1 && done) ? '2.00' : '？',
              ],
            ],
            [99, 81, 73, 82],
            (row, col) => row === 1 && done && (i === 0 ? col === 1 : col >= 2)
          ) +
          label(180, 177, '测得 c(H⁺) ＝ 0.200 mmol/L') +
          label(
            180,
            204,
            i === 2 && done ? '代入电离常数前，把 mmol/L 换成 mol/L' : '总酸浓度 ＝ c(HA) ＋ c(A⁻)',
            pine,
            14
          ),
        217
      )
    }
    function buffer(i, done) {
      const values = i === 2 || (i === 1 && done)
      return card(
        'HA 与 NaA 混合后，pH 为 4.00，所有含 A 粒子的浓度之和为 36.0 mmol/L。',
        label(180, 23, 'HA 与 NaA 混合，平衡 pH ＝ 4.00') +
          readings(
            38,
            [
              ['形式', 'HA', 'A⁻', '合计'],
              ['mmol/L', values ? '30.0' : '？', values ? '6.00' : '？', '36.0'],
            ],
            [90, 79, 79, 88],
            (row, col) => row === 1 && col === 2 && values
          ) +
          (i < 2
            ? label(180, 133, i || done ? '平衡浓度比　A⁻∶HA ＝ 1∶5' : '平衡浓度比　A⁻∶HA ＝ ？', pine) +
              label(180, 164, '只把含 A 的两种微粒计入合计栏', edge, 14)
            : readings(
                122,
                [
                  ['带正电', '带负电'],
                  [done ? 'H⁺、Na⁺' : '？', done ? 'A⁻' : '？'],
                ],
                [142, 142],
                () => done,
                27
              ) + label(180, 200, '本题忽略水的电离', edge, 14)),
        i < 2 ? 181 : 214
      )
    }

    const dissociation = tex`$\ce{HA <=> H+ + A-}$`
    islandMissions['C11-1'] = {
      title: '雨水稀释站',
      crew: 'tower',
      brief: '取弱酸样液，同时校准离子总量与浓度',
      intro: '雨后两支探头报出相反的变化。一支数整槽里的离子，一支测每升的浓度。用一份校准液检查两支探头。',
      observe: lesson(
        '一份酸电离成几份离子',
        tex`一元弱酸 HA 在水中部分电离，${dissociation}。只考虑溶质，忽略水的电离。`,
        count,
        [
          choice(
            '电离度是已电离的酸占原来酸总量的比例。图中这一比例是多少？',
            [
              [tex`$20\%$`, '两对离子来自两份酸，另外八份仍以分子存在。'],
              [tex`$40\%$`, '一对离子来自同一份酸。把正负离子相加，会把已电离的酸重复计数。'],
              [tex`$25\%$`, '计算电离度的分母是原有酸的总量，里面也包括已经电离的部分。'],
            ],
            ['从蓝色的球入手，每个蓝球代表一个 A。', '先数蓝球总数，再数不与黄色球连在一起的蓝球。'],
            tex`每个 $\ce{HA}$ 和每个 $\ce{A-}$ 都只含一个 A。原有酸的总份数为 $8+2$，电离度为 $2/(8+2)=20\%$。`
          ),
        ]
      ),
      operate: device(
        '配出两支探头的校准液',
        tex`恒温下，向 $22.0\ \mathrm{mmol/L}$ 的一元弱酸 HA 溶液中加水。只发生 ${dissociation}，忽略水的电离。每次重新取样，读取新平衡。`,
        {
          goal: tex`使整槽 $\ce{A-}$ 为 $20.0\ \mathrm{\mu mol}$，且 $c(\ce{H+})=0.200\ \mathrm{mmol/L}$。`,
          controls: [
            { name: '取原液', labels: stocks.map((x) => x + ' mL') },
            { name: '加水后总体积', labels: volumes.map((x) => x + ' mL') },
          ],
          picture: dose,
          meters: (v) => {
            const s = diluted(v)
            return [
              ['总酸量', s.units + ' μmol'],
              ['电离度', (100 * s.alpha).toFixed(2) + '%'],
              ['H⁺ 浓度', (1000 * s.h).toFixed(3) + ' mmol/L'],
              ['A⁻ 的量', s.ions.toFixed(2) + ' μmol'],
            ]
          },
          check: (v) => {
            const s = diluted(v)
            if (Math.abs(s.h - 0.0002) > 1e-9)
              return s.h > 0.0002
                ? '每升的氢离子还太多。可以减少取样量，或保持取样量、增加总体积。'
                : '每升的氢离子偏少。保持总体积，试着多取些原液。'
            if (Math.abs(s.ions - 20) > 1e-6)
              return '浓度已经合适，但整槽的离子总量不对。等比例改变原液体积和总体积，看看哪一项读数不变。'
            return true
          },
          hints: [
            '试试固定原液用量，只改变总体积。离子的量和浓度朝同一个方向变吗？',
            tex`只加水时，一份 HA 产生一份 $\ce{H+}$ 和一份 $\ce{A-}$。目标总量等于目标浓度乘总体积。`,
            tex`$0.200\ \mathrm{mmol/L}=0.200\ \mathrm{\mu mol/mL}$。先算出总体积，再调整取样量。`,
          ],
          pass: '取 10 mL 原液，稀释至 100 mL。总酸量为 220 μmol，其中 20 μmol 已电离。两支探头的读数同时达标。',
          submit: '核对两支探头',
        }
      ),
      discover: lesson(
        '稀释后离子变多了吗',
        tex`同一份 HA 溶液由 $50$ 稀释至 $100\ \mathrm{mL}$。假想加水瞬间溶质的物质的量还未改变。恒温，忽略水的电离。`,
        change,
        [
          choice(
            tex`比较新平衡与原平衡，$\ce{H+}$ 的物质的量与浓度各怎样变？`,
            [
              ['量增多，浓度减小', '新平衡每升的离子较少，但总体积已经加倍。'],
              ['量和浓度都增大', '从加水瞬间到新平衡，浓度确实回升。还要和原平衡的读数比较。'],
              ['量和浓度都减小', '用浓度乘总体积才能比较量。加水后还有一部分 HA 继续电离。'],
            ],
            [
              '比较第一、第三栏，别把加水瞬间当成原平衡。',
              tex`用 $n=cV$，数值上 $\mathrm{mmol/L}$ 乘 $\mathrm{mL}$ 得 $\mathrm{\mu mol}$。`,
              tex`比较 $0.287\times50$ 与 $0.200\times100$。`,
            ],
            tex`瞬间各浓度减半，电离反应商变为原来的一半，小于 $K_{\mathrm a}$，HA 继续电离。$\ce{H+}$ 的量增加了，但增加的比例小于体积的增幅，所以浓度仍比原来低。`
          ),
        ]
      ),
      derive: lesson(
        '从仪器读数求电离常数',
        tex`一元弱酸满足 ${dissociation}，没有额外加盐，忽略水的电离。总酸量包括已电离与未电离两部分。`,
        acidBoard,
        [
          {
            prompt: '稀释后总酸浓度是多少？',
            answer: 2.2,
            unit: 'mmol/L',
            decimals: 2,
            feedback: '加水不改变酸的总量，分母改用稀释后的总体积。',
            hints: [
              tex`$220\ \mathrm{\mu mol}=0.220\ \mathrm{mmol}$。`,
              tex`用总酸量除以 $0.100\ \mathrm{L}$。`,
            ],
            why: tex`总酸浓度为 $0.220/0.100=2.20$，单位为 $\mathrm{mmol/L}$。它表示每升中所有含 A 微粒的物质的量。`,
          },
          {
            prompt: tex`达到平衡后，未电离的 $\ce{HA}$ 浓度是多少？`,
            answer: 2,
            unit: 'mmol/L',
            decimals: 2,
            feedback: '电离出去的部分仍算在总酸里。用总酸浓度减去酸根浓度。',
            hints: [
              tex`没有额外加盐，$\ce{A-}$ 和 $\ce{H+}$ 只由 HA 电离产生。`,
              tex`总酸浓度为 $2.20\ \mathrm{mmol/L}$，其中 $c(\ce{A-})=c(\ce{H+})$。`,
            ],
            why: tex`每升中已电离 $0.200\ \mathrm{mmol}$，故未电离的 HA 为 $2.20-0.200=2.00$，单位为 $\mathrm{mmol/L}$。`,
          },
          {
            prompt: tex`浓度用 $\mathrm{mol/L}$ 代入。若 $K_{\mathrm a}=a\times10^{-5}$，求 $a$。`,
            answer: 2,
            unit: '',
            decimals: 2,
            feedback: '分母用未电离分子的平衡浓度。注意表中的毫摩尔，以及题目要求填写的系数。',
            hints: [
              tex`$K_{\mathrm a}=c(\ce{H+})c(\ce{A-})/c(\ce{HA})$。`,
              tex`用 $\mathrm{mol/L}$ 代入，分子为 $(2.00\times10^{-4})^2$，分母为 $2.00\times10^{-3}$。`,
            ],
            why: tex`算得 $K_{\mathrm a}=2.00\times10^{-5}$。同温加水改变了电离度，电离常数仍取同一个值。`,
          },
        ]
      ),
      guide: lesson(
        '样品中还含有钠盐',
        tex`HA 与 NaA 混合后的总酸浓度为 $36.0\ \mathrm{mmol/L}$，$\mathrm{pH}=4.00$，$K_{\mathrm a}=2.00\times10^{-5}$。这里总酸指所有含 A 的微粒。忽略水的电离。`,
        buffer,
        [
          choice(
            tex`平衡时 $c(\ce{A-})/c(\ce{HA})$ 等于多少？`,
            [
              [tex`$0.200$`, '分离浓度比时，用电离常数除以氢离子浓度。'],
              [tex`$5.00$`, '检查分子的顺序。这个值对应未电离分子与阴离子浓度之比。'],
              [tex`$1.00$`, '混合液中两种含 A 的形式可以同时存在，浓度不一定相等。'],
            ],
            [
              tex`$\mathrm{pH}=4.00$ 对应 $c(\ce{H+})=10^{-4}\ \mathrm{mol/L}$。`,
              tex`把电离常数写成 $K_{\mathrm a}=c(\ce{H+})\cdot c(\ce{A-})/c(\ce{HA})$。`,
            ],
            tex`平衡浓度之比为 $2.00\times10^{-5}/10^{-4}=0.200$。在这份样品中，盐也提供了 $\ce{A-}$，不能再用氢离子浓度直接代替酸根浓度。`
          ),
          {
            prompt: tex`求平衡时 $c(\ce{A-})$。`,
            answer: 6,
            unit: 'mmol/L',
            decimals: 2,
            feedback: '比值给出 A⁻ 与 HA 两种形式的相对份数，分母应取这两种份数之和。',
            hints: ['把两种含 A 的微粒按浓度比写出份数。', '若酸根占一份，未电离的 HA 占五份。总共六份。'],
            why: tex`$c(\ce{A-})=36.0/(1+5)=6.00$，单位为 $\mathrm{mmol/L}$。`,
          },
          {
            prompt: tex`不考虑其他离子，求同一份混合液中的 $c(\ce{Na+})$。`,
            answer: 5.9,
            unit: 'mmol/L',
            decimals: 2,
            feedback: '酸根的负电荷由两种阳离子共同抵消。先统一单位，再用电荷守恒。',
            hints: [
              tex`阳离子有 $\ce{Na+}$ 和 $\ce{H+}$，两者都带一份正电荷。`,
              tex`$c(\ce{Na+})=c(\ce{A-})-c(\ce{H+})$，其中 $10^{-4}\ \mathrm{mol/L}=0.100\ \mathrm{mmol/L}$。`,
            ],
            why: tex`由电荷守恒，$c(\ce{Na+})$ 为 $6.00-0.100=5.90$，单位为 $\mathrm{mmol/L}$。酸根浓度略高于钠离子浓度，多出的负电荷恰由氢离子补足。`,
          },
        ]
      ),
    }
  }

  // C11-2. The neutral mark follows the water bath. For NH₄Cl the chloride
  // spectator cancels the formal cation concentration in the charge balance.
  {
    const salts = ['NaCl', 'NaA', 'NaB', 'NH₄Cl']
    const water = [1e-14, 1e-13]
    function bath([hot, n]) {
      const kw = water[hot],
        neutral = -Math.log10(kw) / 2
      const ph =
        n === 0
          ? neutral
          : n === 3
            ? acidPH(0.01, 0, kw / 1.8e-5, kw)
            : acidPH(0.01, 0.01, n === 1 ? 1e-5 : 1e-7, kw)
      const h = 10 ** -ph,
        oh = kw / h
      return { neutral, kw, ph, h, oh, ratio: oh / h }
    }
    const scaleX = (ph) => 30 + 50 * (ph - 4)
    function display(v, done) {
      const [hot, n] = v
      const { ph, neutral, kw } = bath(v)
      const title =
        '两杯在相同温度下。纯水 pH 为 ' +
        neutral.toFixed(2) +
        '，' +
        salts[n] +
        ' 溶液 pH 为 ' +
        ph.toFixed(2) +
        '。'
      return card(
        title,
        seaview(360, 147, hot ? 1 : 0) +
          panel(7, 19, 102, 114, 'slate') +
          glassLabel(58, 40, 86, hot ? '60 ℃' : '25 ℃') +
          crisp(
            r(20, 57, 76, 27, '#142f3a') +
              rep(
                5,
                (i) =>
                  r(24 + i * 14, 61, 10, 19, i < (hot ? 5 : 2) ? '#ffb66b' : '#305459') +
                  r(25 + i * 14, 63, 8, 3, i < (hot ? 5 : 2) ? '#ffe3a4' : '#67828c')
              )
          ) +
          label(58, 101, '水的离子积', ivory, 14) +
          label(58, 125, '10' + superscript(Math.log10(kw)), ivory, 16) +
          panel(116, 73, 234, 62, 'jade') +
          r(122, 78, 222, 45, hot ? '#f2bc9a' : '#a0d8db') +
          rep(2, (i) => {
            const x = 179 + 110 * i
            return (
              inkLab.beaker(x - 34, 43, 68, 76, 0.78, '#ecfbf9') +
              crisp(
                panel(x + 4, 28, 13, 71, 'slate') +
                  r(x + 7, 96, 7, 11, ink) +
                  r(x + 8, 97, 2, 7, mint) +
                  panel(x - 3, 29, 27, 10, 'ochre')
              ) +
              glassLabel(x, 22, 79, i ? salts[n] : '纯水')
            )
          }) +
          shelf(0, 134, 360, 13) +
          label(48, 168, 'pH', ink, 14) +
          rep(7, (i) => {
            const x = scaleX(i + 4)
            return label(x, 218, i + 4, ink, 14) + l(x, 179, x, 185, edge, 1.5)
          }) +
          r(30, 176, 300, 4, edge) +
          arrow(scaleX(neutral), 153, scaleX(neutral), 177, blue, 2.7, 8) +
          arrow(scaleX(ph), 199, scaleX(ph), 184, done ? teal : brick, 2.7, 8) +
          r(27, 228, 11, 11, blue) +
          label(86, 239, '纯水读数', edge, 14) +
          r(190, 228, 11, 11, done ? teal : brick) +
          label(248, 239, '盐样读数', edge, 14),
        249
      )
    }
    const hotSample = (_, done) =>
      card(
        '取一杯热水样，氢离子浓度为 2.50×10⁻⁷ mol/L，水的离子积为 6.25×10⁻¹⁴。',
        inkLab.beaker(31, 43, 87, 88, 0.72, '#e4f5f3') +
          panel(23, 131, 101, 19, 'ochre') +
          panel(83, 20, 14, 95, 'slate') +
          r(88, 113, 4, 8, ink) +
          l(94, 27, 142, 27, edge, 3) +
          panel(138, 10, 206, 60, 'slate') +
          glassLabel(241, 42, 170, 'pH ≈ 6.60') +
          label(233, 99, 'c(H⁺) ＝ 2.50×10⁻⁷') +
          label(233, 129, done ? 'c(OH⁻) ＝ 2.50×10⁻⁷' : 'c(OH⁻) ＝ ？', done ? pine : edge) +
          label(180, 180, '两种离子浓度的单位均为 mol/L', edge, 14),
        195
      )
    function hydrolysis(_, done) {
      const acid = [1, 2].map((i) => bath([1, i]).ph.toFixed(2))
      return card(
        '两种等浓度钠盐，NaA 的 pH 为 ' + acid[0] + '，NaB 的 pH 为 ' + acid[1] + '。母酸 HB 比 HA 弱。',
        label(180, 23, '同温，物质的量浓度相同') +
          readings(
            38,
            [
              ['样品', '母酸电离常数', 'pH'],
              ['NaA', '1×10⁻⁵', acid[0]],
              ['NaB', '1×10⁻⁷', acid[1]],
            ],
            [89, 150, 87],
            (i, j) => done && i === 2 && j > 0
          ) +
          label(180, 162, done ? 'B⁻ 结合水提供的 H⁺，生成 HB 和 OH⁻' : '同温纯水的 pH 为 6.50', pine, 14),
        177
      )
    }
    function hydrolysisSteps(i, done) {
      const top =
        label(180, 23, 'HA 电离　　HA  ⇌  H⁺ + A⁻') + label(180, 54, 'A⁻ 水解　　A⁻ + H₂O  ⇌  HA + OH⁻')
      return card(
        'HA 电离和 A⁻ 水解。水的离子积为 10⁻¹³，HA 的电离常数为 10⁻⁵。',
        top +
          readings(
            73,
            [
              ['过程', '常数数值'],
              ['水的电离', '1×10⁻¹³'],
              ['HA 电离', '1×10⁻⁵'],
              ['A⁻ 水解', i === 2 || (i === 1 && done) ? '1×10⁻⁸' : '？'],
            ],
            [164, 164],
            (row) => row === 3 && done,
            28
          ) +
          label(
            180,
            211,
            i === 0 && !done
              ? '只写入稀溶液中溶质的浓度'
              : i < 2
                ? '两反应叠加，相同形式可以约去'
                : done
                  ? 'c(OH⁻) ＝ 1×10⁻⁵ mol/L'
                  : '平衡时 c(HA) / c(A⁻) ＝ 1×10⁻³',
            pine,
            14
          ),
        224
      )
    }
    function dual(i, done) {
      const show = i || done
      return card(
        '二元弱酸的酸式根能给出质子，也能接受质子。',
        label(180, 25, 'HY⁻ 两种可能的变化') +
          panel(141, 56, 78, 43, 'slate') +
          glassLabel(180, 78, 61, 'HY⁻') +
          arrow(139, 78, 86, 78, teal, 2.1) +
          arrow(221, 78, 274, 78, brick, 2.1) +
          label(112, 56, '接收 H⁺', teal, 14) +
          label(248, 56, '给出 H⁺', brick, 14) +
          label(48, 83, show ? 'H₂Y' : '？') +
          label(312, 83, show ? 'Y²⁻' : '？') +
          readings(
            121,
            [
              ['水解常数', '第二步电离常数'],
              [i === 2 || (i === 1 && done) ? '2×10⁻¹¹' : '？', '2×10⁻¹¹'],
            ],
            [156, 170],
            (row) => done && row === 1
          ) +
          label(180, 213, i === 2 && done ? '得失质子的作用恰好相抵' : '两条路径从同一种离子出发', edge, 14),
        227
      )
    }

    islandMissions['C11-2'] = {
      title: '温泉监测台',
      crew: 'tower',
      brief: '用同温纯水作参照，选中符合要求的盐样',
      intro: '温泉支路一升温，酸碱警铃就响。先查中性标线有没有跟着水温变化，再找一份合适的盐样复核。',
      observe: lesson(
        '低于七，警铃就该响吗',
        tex`热水样所在温度下，$K_{\mathrm w}=6.25\times10^{-14}$。仪器已校准，样品中氢离子浓度见图。`,
        hotSample,
        [
          choice(
            '这杯样品呈什么性？',
            [
              ['中性', '两种离子的浓度恰好相等。'],
              ['酸性', '用 pH 与 7 比较之前，先确认这个温度下的纯水 pH 是否为 7。'],
              ['碱性', '水的离子积增大，不能据此认定氢氧根离子比氢离子多。'],
            ],
            [
              tex`中性要求 $c(\ce{H+})$ 与 $c(\ce{OH-})$ 相等。`,
              tex`由 $K_{\mathrm w}=c(\ce{H+})c(\ce{OH-})$，用已知的离子积除以氢离子浓度。`,
            ],
            tex`计算得到 $c(\ce{OH-})=2.50\times10^{-7}\ \mathrm{mol/L}$，两者相等。中性溶液中 $c(\ce{H+})=\sqrt{K_{\mathrm w}}$。`
          ),
        ]
      ),
      operate: device(
        '比对纯水和盐水的读数',
        tex`左杯为纯水，右杯为 $0.0100\ \mathrm{mol/L}$ 单一盐溶液。NaA、NaB 是两种一元弱酸的钠盐。两杯同温，水的离子积取面板上的近似值。`,
        {
          goal: tex`让盐样 $\mathrm{pH}<8.30$，且 $c(\ce{OH-})$ 为 $c(\ce{H+})$ 的 $980$ 至 $1020$ 倍。`,
          controls: [
            { name: '恒温水浴', labels: ['25 ℃', '60 ℃'] },
            { name: '右杯盐样', labels: salts },
          ],
          picture: display,
          meters: (v) => {
            const { ph, h, oh, neutral } = bath(v)
            return [
              ['纯水 pH', neutral.toFixed(2)],
              ['盐水 pH', ph.toFixed(2)],
              ['c(H⁺) / (mol/L)', scientific(h, 2)],
              ['c(OH⁻) / (mol/L)', scientific(oh, 2)],
            ]
          },
          check: (v) => {
            const s = bath(v)
            if (s.ratio <= 1.01) return '目标要求氢氧根明显更多。试找能从水分子中接受质子的酸根。'
            if (s.ratio > 1020) return '盐样的碱性比要求强得多。换一种母酸较强的盐，看看能否减少水解。'
            if (s.ph >= 8.3) return '两种离子的浓度比已接近要求。保留这份盐样，比较两个温度下的 pH。'
            return s.ratio >= 980 || '氢氧根的相对含量还不够。'
          },
          hints: [
            '先与同温纯水比较。需要找 pH 高于纯水的盐样。',
            '在同一温度下比较两种钠盐，哪一种水解较弱？',
            tex`浓度用 $\mathrm{mol/L}$ 表示。由 $K_{\mathrm w}$，所求倍数为 $K_{\mathrm w}/c^2(\ce{H+})$。最后再看 pH 是否低于规定值。`,
          ],
          pass: '60 ℃ 的 NaA 样品 pH 约为 8.00，比同温中性值高 1.50，氢氧根浓度约为氢离子的 1000 倍。',
          submit: '复核警报',
        }
      ),
      discover: lesson(
        '相同的钠离子，不同的碱性',
        tex`NaA、NaB 均为一元弱酸形成的正盐。只考虑表中酸根的水解和水的电离，两杯的钠离子浓度相同。`,
        hydrolysis,
        [
          choice(
            tex`NaB 溶液中哪条反应使 $c(\ce{OH-})$ 超过 $c(\ce{H+})$？`,
            [
              [tex`$\ce{B- + H2O <=> HB + OH-}$`, '酸根接受水提供的质子，留下氢氧根。'],
              [tex`$\ce{HB <=> H+ + B-}$`, '这条式子表示 HB 的电离。按正向看，它会增多氢离子。'],
              [
                tex`$\ce{H2O <=> H+ + OH-}$`,
                '水自身电离时，两种离子等量生成。仍需解释其中哪一种被其他微粒结合。',
              ],
            ],
            ['找能接受质子的负离子。', '让一个水分子交出一个氢离子，画出它和接受者分别变成的微粒。'],
            tex`$\ce{B-}$ 水解生成 $\ce{HB}$ 和 $\ce{OH-}$。同温下 HB 对应的电离常数更小，$\ce{B-}$ 更容易结合质子，因此等浓度的 NaB 溶液碱性更强。`
          ),
        ]
      ),
      derive: lesson(
        '用两个平衡拼出水的电离',
        tex`同一温度下 $K_{\mathrm w}=1.00\times10^{-13}$，一元弱酸 HA 的 $K_{\mathrm a}=1.00\times10^{-5}$。水解常数记为 $K_{\mathrm h}$。`,
        hydrolysisSteps,
        [
          choice(
            tex`稀溶液中，$\ce{A-}$ 的水解常数怎样写？`,
            [
              [tex`$\dfrac{c(\ce{HA})c(\ce{OH-})}{c(\ce{A-})}$`, '按水解方向，分子中的两项对应生成物。'],
              [
                tex`$\dfrac{c(\ce{A-})c(\ce{H+})}{c(\ce{HA})}$`,
                '这是 HA 的电离常数。题目问的是酸根与水的反应。',
              ],
              [tex`$\dfrac{c(\ce{A-})}{c(\ce{HA})c(\ce{OH-})}$`, '检查反应方向，这一项是水解常数的倒数。'],
            ],
            ['先找出水解产生的两种溶质。', '水在稀溶液中是溶剂，写常数时不列水的浓度。'],
            tex`把 $K_{\mathrm h}$ 与 $K_{\mathrm a}$ 相乘，含 A 的两项分别约去，留下 $c(\ce{H+})c(\ce{OH-})=K_{\mathrm w}$。`
          ),
          {
            prompt: tex`若 $K_{\mathrm h}=a\times10^{-8}$，求 $a$。`,
            answer: 1,
            unit: '',
            decimals: 2,
            feedback: '两条反应相加，同种物质抵消。对应平衡常数要相乘。',
            hints: [
              '把酸的电离和酸根的水解写在同一张纸上。两式相加还剩哪一条反应？',
              tex`$K_{\mathrm a}K_{\mathrm h}=K_{\mathrm w}$，因此 $K_{\mathrm h}=K_{\mathrm w}/K_{\mathrm a}$。`,
            ],
            why: tex`$K_{\mathrm h}=10^{-13}/10^{-5}=1.00\times10^{-8}$。同温下，母酸电离常数越小，相应酸根的水解常数越大。`,
          },
          {
            prompt: tex`同温 NaA 溶液达到平衡时，$c(\ce{HA})/c(\ce{A-})=10^{-3}$。求 pH。`,
            answer: 8,
            unit: '',
            decimals: 2,
            feedback: '水解常数可以先给出氢氧根浓度。再用当前温度的水的离子积求氢离子浓度。',
            hints: [
              tex`$K_{\mathrm h}=10^{-3}c(\ce{OH-})$，浓度均按 $\mathrm{mol/L}$ 代入。`,
              tex`用 $10^{-13}$ 除以氢氧根浓度的数值，得到氢离子浓度的数值。`,
            ],
            why: tex`$c(\ce{OH-})=10^{-5}\ \mathrm{mol/L}$，故 $c(\ce{H+})=10^{-8}\ \mathrm{mol/L}$，$\mathrm{pH}=8$。此温度的 pH 与 pOH 之和为 $13$。`,
          },
        ]
      ),
      guide: lesson(
        '酸式盐的两种质子转移',
        tex`二元弱酸 $\ce{H2Y}$ 的 $K_{\mathrm{a1}}=5.0\times10^{-4}$、$K_{\mathrm{a2}}=2.0\times10^{-11}$。只用 NaHY 配制溶液，取 $K_{\mathrm w}=1.0\times10^{-14}$。`,
        dual,
        [
          choice(
            tex`$\ce{HY-}$ 接受一个质子和给出一个质子，依次得到什么？`,
            [
              [tex`$\ce{H2Y}$ 和 $\ce{Y^2-}$`, '接收质子使总电荷增加一个单位，给出质子使它减少一个单位。'],
              [tex`$\ce{Y^2-}$ 和 $\ce{H2Y}$`, '两种去向都找对了，交换次序再试。'],
              [tex`$\ce{H2Y}$ 和 $\ce{Y-}$`, '给出带正电的质子后，原来的负一价要变成负二价。'],
            ],
            [
              '先数粒子里的氢原子，再核对电荷。',
              tex`从 $\ce{HY-}$ 出发，一次加上 $\ce{H+}$，一次减去 $\ce{H+}$。`,
            ],
            tex`水解为 $\ce{HY- + H2O <=> H2Y + OH-}$，电离为 $\ce{HY- <=> H+ + Y^2-}$。两条路径对酸碱性的影响相反。`
          ),
          {
            prompt: tex`若 $\ce{HY-}$ 的水解常数为 $a\times10^{-11}$，求 $a$。`,
            answer: 2,
            unit: '',
            decimals: 2,
            feedback: '找出与水解互补的那一步电离。水解生成的是原酸分子。',
            hints: [
              tex`哪一步电离从 $\ce{H2Y}$ 出发，恰好生成 $\ce{HY-}$？`,
              tex`$K_{\mathrm h}(\ce{HY-})=K_{\mathrm w}/K_{\mathrm{a1}}$。`,
            ],
            why: tex`水解常数为 $10^{-14}/(5.0\times10^{-4})=2.0\times10^{-11}$。与它竞争的是第二步电离。`,
          },
          choice(
            '忽略其他反应。在本题给定数据下，NaHY 的水溶液呈什么性？',
            [
              ['中性', '同一种离子的给出质子和接受质子两种作用恰好抵消。'],
              ['酸性', '酸式盐的名称说明还保留着可电离的氢。它也可以从水中获得质子。'],
              ['碱性', '只考虑水解会遗漏同一种离子的第二步电离。'],
            ],
            [
              '比较水解常数与第二步电离常数。',
              tex`若 $c(\ce{H+})=c(\ce{OH-})$，由两条平衡式能否得到 $c(\ce{H2Y})=c(\ce{Y^2-})$？`,
            ],
            tex`两个常数相等。若取中性条件，则 $\ce{HY-}$ 给出与接受质子形成的 $\ce{Y^2-}$ 和 $\ce{H2Y}$ 恰好等浓度，质子得失相抵，满足平衡与守恒。这取决于所给常数。`
          ),
        ]
      ),
    }
  }

  // C11-3. A pair of mechanical comparators represents two independent
  // constraints on the SAME solution. The knobs change a proposed record,
  // not the chemistry of the sample.
  {
    const first = [1, 2, 3, 4, 5],
      last = [4, 5, 6, 7, 8, 9]
    const blocks = ([i, j]) => {
      const acid = first[i],
        ion = last[j]
      // One division represents 0.20 mmol/L. The measured OH⁻ excess is 1.
      return { acid, ion, total: acid + 10 + ion, sodium: 10 + 2 * ion + 1 }
    }
    const comparator = (cx, title, target, value) => {
      const tip = Math.atan((value - target) / 22)
      const endpoints = [-1, 1].map((k) => [cx + k * 45 * Math.cos(tip), 66 + k * 45 * Math.sin(tip)])
      return (
        panel(cx - 84, 10, 168, 154, 'slate') +
        r(cx - 79, 16, 158, 141, '#f9edd0') +
        glassLabel(cx, 34, 136, title) +
        panel(cx - 7, 60, 14, 77, 'ochre') +
        panel(cx - 34, 127, 68, 12, 'jade') +
        arrow(cx, 63, cx + 55 * Math.sin(tip), 44, brick, 2.3, 6) +
        l(...endpoints[0], ...endpoints[1], ink, 6) +
        l(...endpoints[0], ...endpoints[1], honey, 2.8) +
        ball(cx, 66, 6, 'ochre') +
        endpoints
          .map(([x, y], i) => {
            const count = i ? value : target
            return (
              l(x, y, x - 27, y + 40, edge, 1.4) +
              l(x, y, x + 27, y + 40, edge, 1.4) +
              panel(x - 30, y + 39, 60, 7, 'slate') +
              rep(count, (k) =>
                crisp(
                  r(x - 17 + (k % 6) * 6, y + 34 - 5 * Math.floor(k / 6), 5, 5, ink) +
                    r(x - 16 + (k % 6) * 6, y + 34 - 5 * Math.floor(k / 6), 4, 4, i ? orange : teal) +
                    r(x - 16 + (k % 6) * 6, y + 34 - 5 * Math.floor(k / 6), 4, 1, i ? '#ffcc76' : mint)
                )
              ) +
              label(x, 153, i ? '拟合' : '实测', i ? brick : teal, 14)
            )
          })
          .join('')
      )
    }
    function rebuild(v, done) {
      const { acid, ion, total, sodium } = blocks(v)
      const describe = (a, b) => (a === b ? '平衡' : a > b ? '拟合值偏大' : '拟合值偏小')
      return card(
        '物料表' +
          describe(total, 20) +
          '，电荷表' +
          describe(sodium, 25) +
          '。两个数值比较器左侧为实测，右侧为当前拟合。',
        seaview(360, 169, 2) +
          comparator(91, '含 A 总量', 20, total) +
          comparator(269, '反推钠离子', 25, sodium) +
          shelf(0, 161, 360, 10) +
          readings(
            177,
            [
              ['mmol/L', 'H₂A', 'HA⁻', 'A²⁻'],
              ['拟合', (acid / 5).toFixed(2), '2.00', (ion / 5).toFixed(2)],
            ],
            [101, 77, 77, 77],
            (i, j) => done && i === 1 && j !== 2,
            25
          ) +
          label(180, 248, '每个方块代表 0.20 mmol/L，衡量数值差', pine, 14),
        260
      )
    }
    function motifs(_, done) {
      return card(
        '每种粒子都有一个蓝色的 A。H₂A 有两个 H，HA⁻ 只有一个 H，A²⁻ 没有 H。',
        rep(3, (i) => {
          const x = 65 + 115 * i
          return (
            rep(2 - i, (k) => {
              const dx = k ? 21 : -21
              return l(x, 57, x + dx, 39, edge, 5) + ball(x + dx, 39, 9, 'ochre')
            }) +
            ball(x, 57, 18, 'azure') +
            label(x + 32, 34, ['', '−', '2−'][i], brick, 17) +
            label(x, 99, ['H₂A', 'HA⁻', 'A²⁻'][i], ink, 16)
          )
        }) +
          label(180, 126, '蓝球表示 A，黄球表示 H', edge, 14) +
          readings(
            140,
            [
              ['每个粒子', 'H₂A', 'HA⁻', 'A²⁻'],
              ['含 A 份数', 1, 1, 1],
              ['负电荷份数', ...(done ? [0, 1, 2] : ['？', '？', '？'])],
            ],
            [111, 74, 74, 74],
            (i, j) => done && i === 2 && j === 3,
            25
          ),
        225
      )
    }
    const spectrogram = (_, done) =>
      card(
        '另一份 NaHX 溶液中，Na⁺、HX⁻、X²⁻ 浓度依次为 4.00、2.60、0.80 mmol/L。',
        label(180, 22, '另一份 NaHX 样液 · 浓度 / (mmol/L)') +
          rep(3, (i) => {
            const x = 76 + i * 104,
              value = [4, 2.6, 0.8][i],
              h = value * 25
            return (
              r(x - 21, 152 - h, 42, h, [teal, blue, plum][i]) +
              label(x, 144 - h, value.toFixed(2)) +
              label(x, 174, ['Na⁺', 'HX⁻', 'X²⁻'][i])
            )
          }) +
          l(30, 152, 330, 152, edge, 1.5) +
          label(
            180,
            201,
            done ? '酸根贡献 2.60 ＋ 2 × 0.80 份负电荷' : '柱高表示粒子浓度，未乘电荷数',
            pine,
            14
          ),
        216
      )
    function accounts(i, done) {
      const counts = i === 0 ? ['H₂A', 'HA⁻', 'A²⁻', 'Na⁺'] : ['Na⁺', 'H⁺', 'HA⁻', 'A²⁻', 'OH⁻']
      const terms = i === 0 ? [1, 1, 1, '—'] : [1, 1, 1, 2, 1]
      const rows = [
        ['粒子', ...counts],
        [
          i ? '电荷符号' : '含 A 份数',
          ...(i ? ['+', '+', '−', '−', '−'] : counts.map((_, j) => (done ? terms[j] : '？'))),
        ],
      ]
      if (i) rows.push(['电荷数', ...counts.map((_, j) => (i > 1 || done ? terms[j] : '？'))])
      const widths = i ? [86, 50, 44, 53, 53, 53] : [100, 57, 57, 57, 57]
      return card(
        '只用 NaHA 与水配制。HA⁻ 可水解也可电离，总量关系和电中性同时成立。',
        label(180, 23, '每份 NaHA 提供一份 Na 和一份 A') +
          readings(38, rows, widths, (row, col) => done && row === rows.length - 1 && col > 0) +
          (i === 0
            ? label(180, 135, done ? '追踪 A 时，三种形态各计一次' : '钠离子不含 A，来自同一份盐', pine, 14)
            : label(
                180,
                164,
                i === 1 ? '左右两侧分别汇总正、负电荷' : '代入钠离子浓度，约去相同的项',
                pine,
                14
              ) +
              (i === 2
                ? label(180, 193, done ? '剩下 H⁺、OH⁻、H₂A 和 A²⁻ 四项' : 'HA⁻ 在两式中的系数相同', edge, 14)
                : '')),
        i === 0 ? 151 : i === 1 ? 180 : 207
      )
    }
    function chrom(i, done) {
      return card(
        'NaHZ 与 Na₂Z 的浓度分别为 0.120 和 0.060 mol/L，各取 15 mL 混合。',
        label(180, 22, '两份溶液混合，体积可加') +
          readings(
            33,
            [
              ['原溶液', '体积 / mL', '浓度 / (mol/L)'],
              ['NaHZ', 15, '0.120'],
              ['Na₂Z', 15, '0.060'],
            ],
            [94, 100, 145],
            (row, col) => row === 2 && col === 0 && done,
            26
          ) +
          label(180, 138, '混合后 · 平衡浓度 / (mol/L)') +
          readings(
            150,
            [
              ['Na⁺', 'H₂Z', 'HZ⁻', 'Z²⁻'],
              [i || done ? '0.120' : '？', i > 1 || (i === 1 && done) ? '0.006' : '？', '0.050', '0.034'],
            ],
            [82, 82, 82, 82],
            (row, col) => done && row === 1 && col === i,
            25
          ) +
          label(
            180,
            225,
            i === 2 && done ? '酸根的负电荷浓度合计为 0.118 mol/L' : '含 Z 的粒子仅有表中三种',
            edge,
            14
          ),
        238
      )
    }

    islandMissions['C11-3'] = {
      title: '离子谱修复室',
      crew: 'tower',
      brief: '补齐丢失的两列浓度，同时通过物料和电荷核验',
      intro: '水样还在，离子谱上却少了两列数据。物料表和电荷表分别保留了一条线索，试着把同一份记录补全。',
      observe: lesson(
        '同一个离子，要数几次',
        tex`把二元弱酸 $\ce{H2A}$ 中的 A 看作一个整体。图中比较每个粒子含几个 A，以及它带几个单位负电荷。`,
        motifs,
        [
          choice(
            tex`若 $\ce{HA-}$ 与 $\ce{A^2-}$ 的浓度相同，后者在物料、电荷两项中分别贡献前者的多少倍？`,
            [
              ['1 倍、2 倍', '两者各含一个 A，但每个二价阴离子带两个单位负电荷。'],
              ['2 倍、2 倍', '右上角的 2 表示电荷数。数一数蓝球，两个粒子各含几个 A？'],
              ['1 倍、1 倍', '浓度相等代表单位体积内的粒子数相同。单个粒子所带电荷仍需区分。'],
            ],
            ['把粒子右上角的符号暂时遮住，先追踪 A。', '再看右上角。负一价和负二价对总负电荷的贡献不同。'],
            '物料式按每个粒子含有的目标成分计数，电荷式按所带电荷数的绝对值计数。中性分子也要进物料式。'
          ),
        ]
      ),
      operate: device(
        '给离子谱补两列数据',
        tex`仪器读数均以 $\mathrm{mmol/L}$ 计。测得 $c(\ce{HA-})=2.00$，且 $c(\ce{OH-})-c(\ce{H+})=0.20$。除表中三种含 A 微粒外，只有 $\ce{Na+}$、$\ce{H+}$ 和 $\ce{OH-}$。`,
        {
          goal: tex`拟合两列缺失浓度，让含 A 微粒的总浓度为 $4.00$，按电荷守恒反推的钠离子浓度为 $5.00$。`,
          controls: [
            { name: tex`拟合 $c(\ce{H2A})$`, labels: first.map((i) => (i / 5).toFixed(2)) },
            { name: tex`拟合 $c(\ce{A^2-})$`, labels: last.map((i) => (i / 5).toFixed(2)) },
          ],
          picture: rebuild,
          meters: (v) => {
            const s = blocks(v)
            return [
              ['拟合含 A 总浓度', (s.total / 5).toFixed(2) + ' mmol/L'],
              ['反推钠离子浓度', (s.sodium / 5).toFixed(2) + ' mmol/L'],
            ]
          },
          check: (v) => {
            const { total, sodium } = blocks(v)
            if (sodium !== 25)
              return total === 20
                ? '含 A 总量对了，但电荷不合。把一份中性分子换成一份二价阴离子，哪块表会变化？'
                : '先看电荷表。二价阴离子要算两份电荷，中性分子不影响这一项。'
            return total === 20 || '电荷表已对准。只调整不带电的那一列，补足或扣除多出的 A。'
          },
          hints: [
            '两块表都要平衡。先改中性分子的浓度，观察哪块表不动。',
            tex`电荷守恒要求 $c(\ce{Na+})+c(\ce{H+})=c(\ce{HA-})+2c(\ce{A^2-})+c(\ce{OH-})$。`,
            tex`依次解 $5.00=2.00+2c(\ce{A^2-})+0.20$ 和 $4.00=c(\ce{H2A})+2.00+c(\ce{A^2-})$。`,
          ],
          pass: '二价阴离子为 1.40 mmol/L，中性分子为 0.60 mmol/L。两种核验共用同一组浓度，只有电荷式要把二价离子乘 2。',
          submit: '写回离子谱',
        }
      ),
      discover: lesson(
        '缺少 pH 读数，能判酸碱性吗',
        tex`另一份样品只用酸式盐 $\ce{NaHX}$ 与水配制。图中列出三种离子的浓度，其他离子只有 $\ce{H+}$ 与 $\ce{OH-}$。`,
        spectrogram,
        [
          choice(
            '凭图中数据，能判断这杯溶液的酸碱性吗？',
            [
              ['能，呈酸性', '酸根带来的负电荷多于钠离子带来的正电荷，需要更多氢离子补足。'],
              ['能，呈碱性', '酸根的粒子数虽少，计算负电荷时每个二价离子要计两份。'],
              ['不能，还缺电离常数', '已有平衡浓度。只要能比较氢离子与氢氧根离子的浓度，就能判断酸碱性。'],
            ],
            [
              '先算图中已知离子分别带来多少正、负电荷。',
              tex`用 $c(\ce{HX-})+2c(\ce{X^2-})$ 与 $c(\ce{Na+})$ 比较。差额由哪两种离子补齐？`,
            ],
            tex`由电荷守恒，$c(\ce{H+})-c(\ce{OH-})$ 的数值为 $2.60+2\times0.80-4.00=0.20$，单位为 $\mathrm{mmol/L}$。差值为正，溶液呈酸性。`
          ),
        ]
      ),
      derive: lesson(
        '消去钠离子，比较两条路径',
        tex`只用酸式盐 NaHA 与水配制溶液，无气体逸出或沉淀生成。$\ce{HA-}$ 既可电离，又可水解。`,
        accounts,
        [
          choice(
            tex`由物料守恒，$c(\ce{Na+})$ 等于哪一项？`,
            [
              [tex`$c(\ce{H2A})+c(\ce{HA-})+c(\ce{A^2-})$`, '每种含 A 粒子都是一份。'],
              [tex`$c(\ce{HA-})+2c(\ce{A^2-})$`, '这里追踪盐提供的 A，不能照搬酸根贡献的负电荷数。'],
              [tex`$c(\ce{HA-})+c(\ce{A^2-})$`, '酸根水解后，中性分子里的 A 还在这杯溶液中。'],
            ],
            ['每份 NaHA 含一个 Na 和几个 A？', '把 A 的所有去向都写下，包括电离和水解后的产物。'],
            '盐是 Na 和 A 的唯一来源，二者总量相等。溶液中钠只以钠离子存在，而 A 分布在三种微粒中。'
          ),
          choice(
            tex`把电荷守恒式写成 $c(\ce{Na+})+c(\ce{H+})=c(\ce{OH-})+R$。其中 $R$ 是哪一项？`,
            [
              [tex`$c(\ce{HA-})+2c(\ce{A^2-})$`, '余下两种负离子分别带一个和两个单位负电荷。'],
              [tex`$c(\ce{HA-})+c(\ce{A^2-})$`, '还要按每种离子所带电荷的绝对值加权。'],
              [tex`$2c(\ce{H2A})+c(\ce{HA-})$`, '中性分子不带电，二价阴离子却不能漏掉。'],
            ],
            ['先排除未电离的中性分子。', '把每一种阴离子的浓度乘以电荷数的绝对值，氢氧根已单列。'],
            tex`在这杯溶液中，一份 $\ce{A^2-}$ 对 A 的物料总量只计一次，对负电荷总量计两次。`
          ),
          choice(
            tex`用前两条守恒式消去 $c(\ce{Na+})$，则 $c(\ce{H+})-c(\ce{OH-})$ 等于哪一项？`,
            [
              [
                tex`$c(\ce{A^2-})-c(\ce{H2A})$`,
                '电离生成的二价阴离子对应放出的质子，水解生成的中性分子对应接受的质子。',
              ],
              [tex`$c(\ce{H2A})-c(\ce{A^2-})$`, '若酸根只电离，氢离子会增多。用这个方向核对符号。'],
              [tex`$2c(\ce{A^2-})-c(\ce{H2A})$`, '二价离子在物料式里也有一份，两式相减后只剩一份。'],
            ],
            [
              '把物料式中三项之和放到电荷式的钠离子位置。',
              '两边各自消去一份酸式根和一份二价阴离子，再把氢氧根移到左边。',
            ],
            tex`两式相减，得到 $c(\ce{H+})-c(\ce{OH-})=c(\ce{A^2-})-c(\ce{H2A})$。这个等式用到了起始只加入 NaHA 的条件。`
          ),
        ]
      ),
      guide: lesson(
        '两种钠盐混合后重新记账',
        tex`将 $\ce{NaHZ}$ 与 $\ce{Na2Z}$ 两份溶液等体积混合。$\ce{H2Z}$ 为二元弱酸，混合后的体积按两者相加计算。除钠离子和含 Z 的微粒外，只考虑氢离子和氢氧根离子。`,
        chrom,
        [
          {
            prompt: '求混合后钠离子的浓度。',
            answer: 0.12,
            unit: 'mol/L',
            decimals: 3,
            feedback: '第二份盐每个化学式单元含两个钠。把两份钠的量相加，除以混合后的总体积。',
            hints: [
              '先把两份盐的浓度分别换成对应的钠离子浓度。',
              tex`两份溶液体积相同，计算 $(0.120+2\times0.060)/2$。`,
            ],
            why: tex`两杯中钠离子浓度原本都是 $0.120\ \mathrm{mol/L}$，混合后仍为这个值。两种盐带来的 Z 总量则要另算。`,
          },
          {
            prompt: tex`依据图中两种酸根的平衡浓度，求 $c(\ce{H2Z})$。`,
            answer: 0.006,
            unit: 'mol/L',
            decimals: 3,
            feedback: '两种盐每份都只带一个 Z。混合后所有含 Z 微粒的浓度之和与钠离子浓度不同。',
            hints: [
              '求两种盐的平均浓度，得到混合液中 Z 的总浓度。',
              tex`$c(\ce{H2Z})$ 的数值为 $(0.120+0.060)/2-0.050-0.034$。`,
            ],
            why: tex`Z 的总浓度为 $0.090\ \mathrm{mol/L}$。扣掉两种酸根，余量为 $0.006\ \mathrm{mol/L}$。`,
          },
          choice(
            '这份混合液呈什么性？',
            [
              ['碱性', '图中钠离子带来的正电荷还需氢氧根补足。'],
              ['酸性', '不能照搬只加入酸式盐时的关系。这里第二种盐带来了额外的钠离子。'],
              ['中性', '溶液整体电中性，并不要求氢离子与氢氧根离子本身等浓度。'],
            ],
            [
              '按实际配料重列电荷守恒式。',
              tex`比较 $0.120$ 与 $0.050+2\times0.034$。缺少的电荷要由什么离子提供？`,
            ],
            tex`$c(\ce{OH-})-c(\ce{H+})=(0.120-0.118)\ \mathrm{mol/L}>0$，溶液显碱性。先列完整守恒式，保留这个微小差值。`
          ),
        ]
      ),
    }
  }

  // C11-4. Model the whole titration, including the narrow interval around
  // equivalence, with a single charge balance. No discontinuous region switch.
  {
    const stops = [0, 2, 6, 10, 11.95, 12, 12.05, 14]
    const indicators = [
      { name: '甲基橙', low: 3.1, high: 4.4, from: [208, 63, 40], to: [253, 181, 39] },
      { name: '甲基红', low: 4.4, high: 6.2, from: [203, 58, 61], to: [249, 218, 82] },
      { name: '酚酞', low: 8.2, high: 10, from: [236, 247, 248], to: [225, 58, 141] },
    ]
    const titrationPH = (volume) => acidPH(1.2 / (15 + volume), (0.1 * volume) / (15 + volume), 1e-5)
    function reading([i, j]) {
      const indicator = indicators[i],
        volume = stops[j]
      const ph = titrationPH(volume)
      const { name, low, high, from, to } = indicator
      const fraction = Math.max(0, Math.min(1, (ph - low) / (high - low)))
      const rgb = from.map((a, k) => Math.round(a + fraction * (to[k] - a)))
      return { volume, ph, name, low, high, color: 'rgb(' + rgb + ')' }
    }
    // Level from the volume of a truncated cone. Colour is an illustration
    // of the indicator interval. The endpoint test uses pH, not the tint.
    function flask(x, y, volume, color) {
      const radius = Math.cbrt(32 ** 3 - ((32 ** 3 - 9 ** 3) * volume) / 30)
      const h = 2 * (32 - radius)
      const body = 'M-9 -70V-46L-32 0H32L9 -46V-70'
      return g(
        x,
        y,
        p(body, edge, 1.9, '#f3fbf8') +
          f(`M${-radius} ${-h}H${radius}L32 0H-32Z`, color) +
          p(body, edge, 1.9) +
          l(-radius, -h, radius, -h, '#476274', 1) +
          l(6, -67, 6, -46, '#92bcc1', 1.7) +
          l(6, -46, 26, -5, '#c0dcda', 2.5) +
          l(-4, -67, -4, -49, white, 3) +
          l(-10, -39, -25, -9, white, 3) +
          crisp(panel(-13, -73, 26, 6, 'slate'))
      )
    }
    let profile
    function graph(left, top, width, height, spot, indicator) {
      if (!profile) {
        // Extra sample points near the inflection. Every sample and the
        // movable cursor use exactly the same concentration calculation.
        const volumes = [
          ...Array.from({ length: 297 }, (_, i) => 0.04 * i),
          ...Array.from({ length: 121 }, (_, i) => 11.88 + i * 0.002),
          ...Array.from({ length: 47 }, (_, i) => 12.16 + 0.04 * i),
        ]
        profile = volumes.map((v) => [v, titrationPH(v)])
      }
      const x = (v) => left + (width * v) / 14,
        y = (ph) => top + (height * (14 - ph)) / 14
      const path = 'M' + profile.map(([v, ph]) => x(v).toFixed(2) + ' ' + y(ph).toFixed(2)).join(' ')
      return (
        label(left, top - 19, 'pH') +
        (indicator
          ? r(left, y(indicator.high), width, y(indicator.low) - y(indicator.high), '#ffdc97')
          : '') +
        [0, 4, 7, 10, 14]
          .map((z) => l(left, y(z), left + width, y(z), line, 1) + t(left - 8, y(z) + 5, z, edge, 14, 'end'))
          .join('') +
        rep(
          5,
          (k) => l(x(3 * k), y(0), x(3 * k), y(0) + 4, ink, 1.3) + label(x(3 * k), y(0) + 21, 3 * k, edge, 14)
        ) +
        arrow(left, y(0), left, y(14) - 10, ink, 1.4, 7) +
        arrow(left, y(0), left + width + 8, y(0), ink, 1.4, 7) +
        p(path, teal, 2.3) +
        (spot == null
          ? ''
          : l(x(spot), y(0), x(spot), y(titrationPH(spot)), brick, 1.4, '3 4') +
            o(x(spot), y(titrationPH(spot)), 4.3, orange, ink, 1.5)) +
        label(left + width / 2, y(0) + 42, '加入碱液的体积 / mL', edge, 14)
      )
    }
    function titre(v, done) {
      const s = reading(v)
      return card(
        '虚拟滴定仪。碱液流出 ' +
          s.volume.toFixed(2) +
          ' 毫升，样品 pH 为 ' +
          s.ph.toFixed(2) +
          '。黄色横带表示' +
          s.name +
          '的变色范围。',
        seaview(108, 220) +
          crisp(
            panel(8, 10, 10, 183, 'slate') +
              panel(5, 189, 95, 12, 'slate') +
              panel(12, 37, 60, 10, 'ochre') +
              r(23, 185, 75, 4, ivory)
          ) +
          inkLab.burette(59, 10, 87, s.volume / 25, false, 'water', true) +
          flask(59, 184, 15 + s.volume, s.color) +
          shelf(0, 201, 108, 10) +
          glassLabel(54, 217, 86, s.name) +
          graph(148, 44, 193, 135, s.volume, s) +
          label(244, 23, '黄色带为变色范围', edge, 14) +
          label(180, 246, done ? '所选刻度位于酚酞变色范围之内' : '颜色仅作示意，按 pH 和体积判断', pine, 14),
        259
      )
    }
    const crossing = (_, done) =>
      card(
        '滴入 11.90 mL 碱液时，pH 已到 7.08。虚线定位此时刻。初始酸为 1.20 mmol。',
        graph(38, 40, 294, 115, 11.9) +
          label(207, 21, '11.90 mL 时 pH 约为 7.08') +
          label(180, 226, done ? '已加碱 1.19 mmol，酸共有 1.20 mmol' : '碱液浓度为 0.100 mol/L', pine, 14),
        238
      )
    function endpoint(_, done) {
      return card(
        '计量点在 12.00 毫升。变色的实测终点为 12.02 毫升，中间间隔为 0.02 毫升。',
        label(180, 22, '突跃区局部放大 · 加入体积 / mL') +
          l(35, 121, 325, 121, ink, 1.5) +
          rep(11, (k) => l(35 + 29 * k, 121, 35 + 29 * k, k === 5 ? 134 : 128, edge, 1.6)) +
          rep(3, (k) => label(35 + 145 * k, 151, ['11.95', '12.00', '12.05'][k], ink, 14)) +
          l(180, 59, 180, 121, teal, 2) +
          l(238, 86, 238, 121, brick, 2) +
          t(167, 63, '计量点', teal, 15, 'end') +
          t(248, 90, '目测终点', brick, 15, 'start') +
          dim(180, 103, 238, 103, edge) +
          label(180, 188, done ? '终点多耗了 0.02 mL 碱液' : '每一小格表示 0.01 mL', pine, 14),
        201
      )
    }
    function amounts(i, done) {
      const eq = i || done
      return card(
        '一元弱酸 24.0 mL，浓度 0.0500 mol/L。氢氧化钠标准液浓度 0.0800 mol/L。',
        label(180, 22, 'HA ＋ OH⁻　→　A⁻ ＋ H₂O') +
          readings(
            36,
            [
              ['溶液', '浓度 / (mol/L)', '体积 / mL'],
              ['HA', '0.0500', '24.0'],
              ['NaOH', '0.0800', eq ? '15.0' : '？'],
            ],
            [87, 137, 109],
            (row, col) => row === 2 && col === 2,
            30
          ) +
          label(180, 151, '表中碱液体积指达到计量点所需的体积', edge, 14) +
          (i
            ? label(
                180,
                181,
                i === 2 && done
                  ? '半计量点的 pH 约为 5.0'
                  : i === 1 && !done
                    ? '加入 7.50 mL 碱液，比较 HA 与 A⁻ 的量'
                    : '半计量点　c(HA) ≈ c(A⁻)',
                pine,
                14
              )
            : ''),
        i ? 196 : 168
      )
    }
    function buretteReadings(i, done) {
      const scale = (x, n, k) => {
        const at = (j) => 35 + 15 * j
        return (
          crisp(
            r(x - 34, 29, 68, 132, ink) +
              r(x - 32, 29, 64, 132, '#f8fbf8') +
              r(x - 31, 29, 4, 132, '#abced0') +
              r(x + 29, 29, 2, 132, '#bfd4d1')
          ) +
          f(`M${x - 31} 94Q${x} 111 ${x + 31} 94V160H${x - 31}Z`, '#cde9ef') +
          p(`M${x - 31} 94Q${x} 111 ${x + 31} 94`, edge, 1.6) +
          rep(9, (j) => {
            const c = n + j
            return (
              l(x + (c % 5 ? 17 : 12), at(j), x + 32, at(j), ink, 1.4) +
              (c % 2 ? '' : t(x + 41, at(j) + 5, (c / 10).toFixed(1), ink, 14, 'start'))
            )
          }) +
          l(x - 43, 102.5, x + 28, 102.5, brick, 1.2, '3 3') +
          label(x, 181, k ? '终读数' : '初读数') +
          (i || done ? label(x, 206, k ? '19.65 mL' : '1.25 mL', pine, 14) : '')
        )
      }
      return card(
        '向下增大的碱式滴定管刻度，每小格 0.10 mL。红色辅助线与两次凹液面最低处相切。',
        label(180, 20, '碱式滴定管局部 · 刻度单位 mL') +
          scale(77, 8, 0) +
          scale(245, 192, 1) +
          label(
            180,
            231,
            i === 2 && done
              ? '管内有残水，标准液实际浓度偏低'
              : i === 1 && done
                ? '消耗 18.40 mL，即 1.840 mmol 的碱'
                : '读凹液面最低处，每次估读一位',
            edge,
            14
          ),
        244
      )
    }

    const source = tex`用 $0.100\ \mathrm{mol/L}$ 的 NaOH 滴定 $15.00\ \mathrm{mL}$、$0.0800\ \mathrm{mol/L}$ 的一元弱酸 HA。`
    islandMissions['C11-4'] = {
      title: '堤岸滴定室',
      crew: 'tower',
      brief: '给自动滴定仪选指示剂，设定合适的停滴体积',
      intro: '堤岸的滴定仪一见 pH 到七就关阀。换了弱酸样品后，报告一直偏低。去检查它的停滴条件。',
      observe: lesson(
        '过了中性点，就该关阀吗',
        tex`${source} 酸、碱恰好按反应式的比例反应时称为计量点。`,
        crossing,
        [
          choice(
            '在图中标记的位置，碱液已加入 11.90 mL。是否已到计量点？',
            [
              ['尚未到达', '原有酸为 1.20 mmol，碱只加入了 1.19 mmol。'],
              ['正好到达', '水溶液接近中性与酸碱用量恰好相当是两个不同的条件。'],
              ['已过计量点', 'pH 略高于 7 并不意味着强碱已经过量，生成的弱酸根也会水解。'],
            ],
            [
              '先看反应式，一份一元酸与几份氢氧化钠反应？',
              tex`直接比较 $0.0800\times15.00$ 与 $0.100\times11.90$，两者单位均为 $\mathrm{mmol}$。`,
            ],
            '还需加入 0.10 mL 碱液才恰好达到计量点。弱酸与强碱恰好反应时，生成的盐水解，溶液一般偏碱。'
          ),
        ]
      ),
      operate: device(
        '让变色信号落进突跃区',
        tex`$25\ ^\circ\mathrm C$，${source} $K_{\mathrm a}=10^{-5}$，$K_{\mathrm w}=10^{-14}$。假定体积可加，忽略微量指示剂对 pH 的影响。`,
        {
          goal: '让指示剂的整个变色范围落在 11.95 到 12.05 mL 之间的 pH 突跃内。再选一个落入变色范围的停滴刻度。',
          controls: [
            { name: '指示剂', labels: indicators.map((x) => x.name) },
            { name: '碱液累计加入量 / mL', labels: stops.map((x) => x.toFixed(2)) },
          ],
          picture: titre,
          meters: (v) => {
            const s = reading(v)
            return [
              ['当前 pH', s.ph.toFixed(2)],
              ['变色范围', s.low.toFixed(1) + '～' + s.high.toFixed(1)],
              ['11.95 mL 时的 pH', titrationPH(11.95).toFixed(2)],
              ['12.05 mL 时的 pH', titrationPH(12.05).toFixed(2)],
            ]
          },
          check: (v) => {
            const s = reading(v)
            if (s.low < titrationPH(11.95) || s.high > titrationPH(12.05))
              return '若在这段黄色区域内停滴，读数会离计量点太远。对照突跃两端的 pH，先换指示剂。'
            if (s.ph < s.low) return '指示剂选择合适，但还没开始变色。沿曲线继续增加碱液用量。'
            return s.ph <= s.high || '已超过变色范围的上限。回到稍早的刻度，避免多加碱。'
          },
          hints: [
            '越靠近陡直的那段，pH 改变几格对应的体积差越小。',
            '把突跃两端的 pH 与三个指示剂的变色范围逐一比较。要求下限和上限都在突跃内。',
            '在选定指示剂后，观察相邻的三次取样。找出当前 pH 进入黄色带的那一档。',
          ],
          pass: '酚酞变色范围 8.2～10.0 落在突跃内。所列刻度中，加入 12.00 mL 时 pH 约为 8.82，适合在这一档停滴。',
          submit: '试运行停滴阀',
        }
      ),
      discover: lesson(
        '目测终点和计量点',
        '一次实际测定中，按物质的量算出的计量点为 12.00 mL。操作者首次看清稳定的浅红色时，读数表明已加入 12.02 mL 碱液。',
        endpoint,
        [
          choice(
            '直接把目测终点对应的耗碱体积当作计量体积，测得的酸浓度怎样偏离真值？',
            [
              ['偏高', '记录体积中包括了多滴入的碱。'],
              ['偏低', '标准液浓度和取样量不变，多算消耗的碱，就会多算原有的酸。'],
              ['无偏差', '两次体积虽接近，代入浓度计算时仍有确定的差别。'],
            ],
            [
              '比较两条竖线的位置，滴定管读数向下增大。',
              tex`一元酸浓度按 $c_{\text{酸}}=c_{\text{碱}}V_{\text{碱}}/V_{\text{酸}}$ 计算，哪一项记录偏大？`,
            ],
            '计量点由反应的计量关系决定，终点由颜色等信号确定。选对指示剂能减小两者的偏差，不能保证它们完全重合。'
          ),
        ]
      ),
      derive: lesson(
        '先算用量，再算半计量点',
        tex`另一瓶一元弱酸 HA 在 $25\ ^\circ\mathrm C$ 时 $K_{\mathrm a}=1.0\times10^{-5}$。用 NaOH 滴定。估算半计量点时，忽略电离和水解对中和后两种含 A 微粒浓度的微小影响。`,
        amounts,
        [
          {
            prompt: '计量点需要多少毫升 NaOH 溶液？',
            answer: 15,
            unit: 'mL',
            decimals: 2,
            feedback: '酸和碱的物质的量应相等。两者浓度不同，消耗的体积也不同。',
            hints: [
              '浓度用摩尔每升，体积用毫升，相乘得到毫摩尔数。',
              tex`设需碱液 $V\ \mathrm{mL}$，列出 $0.0800V=0.0500\times24.0$。`,
            ],
            why: tex`酸原有 $1.20\ \mathrm{mmol}$，计量点消耗等量碱。所需体积为 $1.20/0.0800=15.0$，单位为毫升。`,
          },
          choice(
            tex`滴入 $7.50\ \mathrm{mL}$ 碱液，按给定近似，HA 与 $\ce{A-}$ 的浓度之比为多少？`,
            [
              ['1∶1', '消耗一半原酸，留下的一半与生成的酸根等量。'],
              ['2∶1', '比较的是剩余的原酸与新生成的酸根，原酸已被中和了一部分。'],
              ['1∶2', '生成的酸根只占原有总量的一半。比较的两种微粒体积相同。'],
            ],
            ['把已经滴入的碱液体积和计量点体积比较。', '算出已消耗的 HA 和剩余的 HA 分别占多少。'],
            tex`剩余 HA 和生成的 $\ce{A-}$ 各为 $0.600\ \mathrm{mmol}$，它们处于同一混合体积中，浓度近似相等。`
          ),
          {
            prompt: '由电离常数估算这段滴定曲线在半计量点的 pH。',
            answer: 5,
            unit: '',
            decimals: 1,
            feedback: '半计量点还同时有弱酸和它的盐。用电离常数把两者的浓度比换成氢离子浓度。',
            hints: [
              tex`$c(\ce{H+})=K_{\mathrm a}c(\ce{HA})/c(\ce{A-})$，浓度用 $\mathrm{mol/L}$ 表示。`,
              '按给定近似，右侧两项浓度约去。再取负对数。',
            ],
            why: tex`此时氢离子浓度约为 $1.0\times10^{-5}\ \mathrm{mol/L}$，$\mathrm{pH}\approx5.0$。这用到了弱酸与其酸根近似等浓度的条件。`,
          },
        ]
      ),
      guide: lesson(
        '从滴定管读数还原浓度',
        tex`取 $20.00\ \mathrm{mL}$ 一元酸，以 $0.1000\ \mathrm{mol/L}$ 的 NaOH 标准液滴定。图中为同一次测定的初、终读数，忽略终点与计量点的差异。`,
        buretteReadings,
        [
          {
            prompt: '这次测定耗用多少毫升碱液？',
            answer: 18.4,
            unit: 'mL',
            decimals: 2,
            feedback: '刻度向下增大。看凹液面的最低处，终读数要扣掉初读数。',
            hints: [
              '每一小格为 0.10 mL，要估读到 0.01 mL。',
              '两处最低点都在相邻两刻线的中间。用终读数减初读数。',
            ],
            why: tex`初读数为 $1.25\ \mathrm{mL}$，终读数为 $19.65\ \mathrm{mL}$，耗用 $18.40\ \mathrm{mL}$。`,
          },
          {
            prompt: '求酸的物质的量浓度，保留四位小数。',
            answer: 0.092,
            unit: 'mol/L',
            decimals: 4,
            feedback: '分母用最初量取的酸液体积，不能用中和后的总体积。',
            hints: [
              '先求已用碱液中 NaOH 的量。这与最初取的酸等物质的量。',
              tex`计算 $0.1000\times 18.40/20.00$。`,
            ],
            why: tex`由一元酸与 NaOH 的计量比 $1:1$，得原酸浓度 $0.0920\ \mathrm{mol/L}$。`,
          },
          choice(
            '另一次实验，洗净的碱式滴定管内有少量蒸馏水，没有用标准液润洗，仍按原浓度计算。结果怎样？',
            [
              ['测得的酸浓度偏高', '残水使碱液稀释，需要流出更多体积才能中和原来的酸。'],
              ['测得的酸浓度偏低', '实际碱液变稀，但带入计算的标准液浓度仍用原来的数值。还要追踪体积变化。'],
              ['没有影响', '若水留在锥形瓶内，通常不改变酸的物质的量。留在滴定管内会改变标准液的实际浓度。'],
            ],
            [
              '水留在哪里？哪一种溶液先被稀释？',
              '同一份酸需要的碱的物质的量不变。实际碱液更稀，达到终点时所用体积如何变化？',
            ],
            '未润洗使滴定管中的标准液实际浓度偏低，耗用体积偏大。计算时用原标示浓度乘偏大的体积，测得的酸浓度偏高。'
          ),
        ]
      ),
    }
  }

  // C11-5. The bath fixes pH, including after precipitation. A metal
  // concentration is capped by saturation. At equality no finite quantity
  // has been removed. Exponents are kept exact at this important boundary.
  {
    const acidity = [3, 4, 5, 6, 7]
    const diagram = ['旁路直送', '收集滤液', '收集滤渣']
    function split([i, port]) {
      const ph = acidity[i]
      const expX = -32 + 3 * (14 - ph),
        expY = -19 + 2 * (14 - ph)
      const x = 10 ** Math.min(-2, expX),
        y = 10 ** Math.min(-3, expY)
      return { ph, port, x, y, oh: 10 ** (ph - 14), hasX: expX < -2, hasY: expY < -3, atY: expY === -3 }
    }
    const solids = (s, x, y, width) =>
      s.hasX ? inkLab.sediment(x, y, width, s.hasY ? 15 : 12, '#acb1aa', '#657270') : ''
    function separator(v, done) {
      const s = split(v)
      const bypass = s.port === 0,
        clear = s.port === 1
      const matter = s.hasY ? '两种沉淀' : s.hasX ? 'X 的沉淀' : '无沉淀'
      const position = 51 + v[0] * 64
      return card(
        '控制平衡液 pH 为 ' +
          s.ph +
          '。平衡后' +
          matter +
          '，出料方式为' +
          diagram[s.port] +
          '。沉淀用统一符号表示，厚度不表示产量。',
        seaview(360, 147, 1) +
          glassLabel(59, 27, 86, '平衡槽') +
          glassLabel(180, 27, 90, bypass ? '未过滤' : '过滤器') +
          glassLabel(301, 27, 87, '收集端') +
          inkLab.beaker(20, 48, 78, 87, 0.83, '#e3eff2', solids(s, 6, 82, 66)) +
          panel(128, 45, 104, 90, 'slate') +
          crisp(r(135, 51, 90, 77, '#feecc8') + r(157, 116, 46, 6, edge) + r(158, 117, 42, 2, mint)) +
          (bypass
            ? crisp(panel(134, 70, 92, 21, 'ochre') + r(136, 77, 86, 7, ink) + r(136, 78, 86, 3, '#8bcbcb')) +
              arrow(101, 80, 128, 80, ink, 2.5, 7) +
              arrow(232, 80, 259, 80, ink, 2.5, 7)
            : p('M142 58H218L186 91V111H174V91Z', edge, 2, '#e3f4f2') +
              p('M151 60L180 88L209 60', edge, 2.2) +
              (s.hasX ? p('M167 69H193L180 82Z', gray, 1.4, '#acb1aa') : '') +
              arrow(101, 65, 143, 65, ink, 2.4, 7) +
              (clear ? arrow(188, 105, 258, 105, ink, 2.5, 7) : arrow(208, 66, 258, 66, ink, 2.5, 7)) +
              (clear ? inkLab.droplet(180, 120, 'water', 0.6) : '')) +
          inkLab.beaker(
            262,
            48,
            78,
            87,
            s.port === 2 ? 0 : 0.83,
            '#e3eff2',
            clear ? '' : solids(s, 6, 82, 66)
          ) +
          shelf(0, 135, 360, 12) +
          label(23, 174, 'pH', ink, 14) +
          l(51, 169, 307, 169, edge, 2) +
          rep(5, (i) => o(51 + 64 * i, 169, 3, gray) + label(51 + 64 * i, 193, i + 3)) +
          o(position, 169, 7, done ? teal : orange, ink, 1.5) +
          readings(
            206,
            [
              ['金属离子', '初始浓度', '氢氧化物溶度积'],
              ['X³⁺', '1×10⁻²', '1×10⁻³²'],
              ['Y²⁺', '1×10⁻³', '1×10⁻¹⁹'],
            ],
            [82, 103, 155],
            (i, j) => done && i === 2 && j === 2,
            24
          ),
        283
      )
    }
    function saturated(_, done) {
      return card(
        '刚混合时浓度已折算。X³⁺ 为 0.010 mol/L，OH⁻ 为 10 的负十次方 mol/L。',
        inkLab.beaker(32, 32, 95, 105, 0.77, '#e4f4f8') +
          shelf(15, 137, 143, 10) +
          label(240, 44, 'X³⁺　1×10⁻²') +
          label(240, 78, 'OH⁻　1×10⁻¹⁰') +
          label(240, 116, '浓度单位 mol/L', edge, 14) +
          label(180, 177, done ? '离子积与溶度积相等，恰好饱和' : '刚混合，尚无固体', pine, 14),
        191
      )
    }
    function cube(_, done) {
      return card(
        '只有 X 的氢氧化物，调节 pH 前后都有固体剩余。温度保持不变。',
        rep(2, (i) => {
          const x = 47 + 181 * i
          return (
            inkLab.beaker(x, 21, 84, 87, 0.82, '#e2f4f6', inkLab.sediment(6, 82, 72, 13)) +
            label(x + 42, 130, 'pH ＝ ' + (5 + i)) +
            label(x + 42, 155, 'c(OH⁻) ＝ 10' + superscript(i - 9), edge, 14)
          )
        }) +
          arrow(147, 61, 212, 61, pine, 2.4) +
          label(
            180,
            184,
            done ? '氢氧根浓度的三次方增至原来的 1000 倍' : '浓度用 mol/L，固层厚度不代表沉淀量',
            pine,
            14
          ),
        198
      )
    }
    function windowPlot(i, done) {
      const narrow = i === 2 && done,
        lower = i > 0 || done,
        upper = i > 1 || (i === 1 && done)
      const start = 135,
        end = narrow ? 135 : 220
      return card(
        '横轴为 pH。两条带分别表示去除 X 的要求和保留 Y 的要求，空心端点不包含在内。',
        readings(
          10,
          [
            ['金属', '离子浓度条件', '溶度积'],
            ['X³⁺', '残留 ≤ 1×10⁻⁵', '1×10⁻³²'],
            ['Y²⁺', narrow ? '初始为 1×10⁻¹' : '初始为 1×10⁻³', '1×10⁻¹⁹'],
          ],
          [65, 167, 105],
          (row) => i === row - 1,
          28
        ) +
          label(180, 119, narrow ? 'Y²⁺ 初始浓度增至原来的 100 倍' : '原料液 · 浓度按 mol/L 计', edge, 14) +
          l(50, 204, 305, 204, ink, 1.5) +
          rep(
            4,
            (i) => l(50 + i * 85, 200, 50 + i * 85, 208, ink, 1.5) + label(50 + i * 85, 225, i + 4, ink, 14)
          ) +
          label(335, 209, 'pH', ink, 14) +
          label(25, 151, 'X³⁺', brick, 14) +
          label(25, 182, 'Y²⁺', teal, 14) +
          (lower
            ? arrow(start, 146, 305, 146, brick, 3, 8) + o(start, 146, 4.8, brick)
            : label(180, 151, '除杂的下限？', brick, 14)) +
          (upper
            ? arrow(end, 177, 50, 177, teal, 3, 8) + o(end, 177, 4.8, white, teal, 2)
            : label(180, 182, '保留的上限？', teal, 14)) +
          label(180, 251, '实心端点可取，空心端点不可取', edge, 14),
        264
      )
    }
    function priority(i, done) {
      const solved = i > 0 || done
      const order = i > 1 || (i === 1 && done)
      return card(
        '将等体积的两份盐溶液混合。M⁺ 与 R²⁺ 都可和 D²⁻ 形成沉淀，计量数不同。',
        label(180, 22, '等体积混合 · 浓度按 mol/L 计') +
          readings(
            36,
            [
              ['离子', '混合前', '混合后', '沉淀', '溶度积'],
              ['M⁺', '0.200', solved ? '0.100' : '？', 'M₂D', '1×10⁻¹⁰'],
              ['R²⁺', '0.002', solved ? '0.001' : '？', 'RD', '4×10⁻¹¹'],
            ],
            [47, 67, 67, 61, 100],
            (row, col) => row > 0 && i === 0 && done && col === 2,
            29
          ) +
          label(180, 148, '开始沉淀时，游离 D²⁻ 的浓度') +
          readings(
            161,
            [['M₂D', 'RD'], order ? ['1×10⁻⁸', '4×10⁻⁸'] : ['？', '？']],
            [152, 152],
            (row, col) => row === 1 && order && col === 0,
            26
          ) +
          label(
            180,
            238,
            i === 3 && done
              ? 'RD 严格未饱和时，M⁺ 超过 0.050 mol/L'
              : i > 2 || (i === 2 && done)
                ? 'RD 恰好饱和时，M⁺ 剩 0.050 mol/L'
                : '不考虑体积变化和其他反应',
            pine,
            14
          ),
        251
      )
    }

    islandMissions['C11-5'] = {
      title: '矿泉分离池',
      crew: 'tower',
      brief: '调节酸碱度并分流，除去杂质而保留目标离子',
      intro: '分离池的两道阀门都被泥沙卡住。水样澄清还不够，得把杂质降到限值，同时避免带走要回收的离子。',
      observe: lesson(
        '达到饱和，能滤出多少',
        tex`矿泉中杂质 X 的氢氧化物为 $\ce{X(OH)3}$。给定 $K_{\mathrm{sp}}=1.0\times10^{-32}$，忽略其他反应。图中是已折算到混合后的浓度。`,
        saturated,
        [
          choice(
            '只依据图中读数，此时能通过过滤除去一部分 X 吗？',
            [
              ['不能，溶液恰好饱和，尚无固体', '离子积刚好等于溶度积，无净析出。'],
              [
                '能，达到溶度积就会全部沉淀',
                '饱和只表示处于溶解平衡的边界，即使已有固体，液相也还含金属离子。',
              ],
              ['不能，溶液仍未饱和', '取氢氧根浓度的三次方，再与金属离子浓度相乘。'],
            ],
            [
              '先写氢氧化物的溶解反应，每一份固体对应几个氢氧根？',
              tex`离子积 $Q=c(\ce{X^3+})c^3(\ce{OH-})$，数值为 $10^{-2}\times(10^{-10})^3$。`,
            ],
            tex`$Q=K_{\mathrm{sp}}$，恰好饱和。无固体的溶液要先出现 $Q>K_{\mathrm{sp}}$ 的过饱和状态，才有净析出的趋势。`
          ),
        ]
      ),
      operate: device(
        '选择分离池的出口',
        tex`$25\ ^\circ\mathrm C$，$K_{\mathrm w}=10^{-14}$。调好 pH 后保持不变，待平衡后分流。只考虑两种氢氧化物沉淀，忽略体积变化，浓度单位为 $\mathrm{mol/L}$。`,
        {
          goal: tex`收集不夹带固体的液体。要求 $c(\ce{X^3+})\le10^{-5}$，同时 $\ce{Y(OH)2}$ 严格未饱和。`,
          controls: [
            { name: '分离池 pH', labels: acidity.map(String) },
            { name: '送检支路', labels: diagram },
          ],
          picture: separator,
          meters: (v) => {
            const s = split(v)
            return [
              ['液相 c(X³⁺)', scientific(s.x)],
              ['液相 c(Y²⁺)', scientific(s.y)],
              ['c(OH⁻)', scientific(s.oh)],
              ['槽内固体', s.hasY ? '两种沉淀' : s.hasX ? '仅 X(OH)₃' : '无'],
            ]
          },
          check: (v) => {
            const s = split(v)
            if (s.x > 1e-5) return '液相 X 仍超过限值。提高氢氧根浓度，观察液相 X 的读数。'
            if (s.hasY) return '第二种金属也有一部分进了沉淀。试着调低 pH。'
            if (s.atY) return '虽然没有 Y 的沉淀，液体对它却已经饱和。题目要求严格未饱和。'
            if (s.port === 2) return '这一路收集的是固体，其中就有要除去的 X。'
            return s.port === 1 || '液相的读数合格，但沉淀也进入了收集槽。让固体留在过滤器里。'
          },
          hints: [
            '从低 pH 开始，每次提高一档，先找出 X 合格的最低 pH。',
            tex`按未损失的 Y 浓度核算，须使 $c(\ce{Y^2+})c^2(\ce{OH-})<10^{-19}$。不能只看有无固体。`,
            tex`当 $\mathrm{pH}=6$ 时，$c(\ce{OH-})=10^{-8}\ \mathrm{mol/L}$。此时 Y 已刚好饱和，要选更低的读数。记得把沉淀和液体分开。`,
          ],
          pass: 'pH 调到 5，X 残留浓度为 10⁻⁵ mol/L，Y 的离子积为 10⁻²¹，小于其溶度积。滤液合格，沉淀截留在过滤器中。',
          submit: '检查出水',
        }
      ),
      discover: lesson(
        '再提高一档，残留量怎样变',
        tex`恒温，调节前后都有固体 $\ce{X(OH)3}$ 与溶液共存。只考虑它的溶解平衡，取 $K_{\mathrm w}=10^{-14}$。`,
        cube,
        [
          choice(
            tex`pH 由 $5$ 调至 $6$。重新达到平衡后，$c(\ce{X^3+})$ 变为原来的多少？`,
            [
              [tex`$\dfrac{1}{1000}$`, '氢氧根浓度提高十倍，它在溶度积式中的指数是 3。'],
              [tex`$\dfrac{1}{10}$`, '若氢氧根的计量数是 1 才有这个倍数。'],
              [tex`$1000$ 倍`, '氢氧根增多时，溶度积不变，金属离子的平衡浓度应下降。'],
            ],
            [
              'pH 提高 1，氢离子浓度变为原来的十分之一，氢氧根浓度怎样变？',
              tex`有固体共存，$c(\ce{X^3+})=K_{\mathrm{sp}}/c^3(\ce{OH-})$。`,
            ],
            '温度不变，溶度积不变。分母扩大为原来的 1000 倍，残留浓度就缩小到原来的千分之一。若原先没有达到饱和，不能把未饱和时的离子积当作溶度积。'
          ),
        ]
      ),
      derive: lesson(
        '两条限制能否同时满足',
        tex`$25\ ^\circ\mathrm C$，取 $K_{\mathrm w}=10^{-14}$。原有 $0.010\ \mathrm{mol/L}$ 的 $\ce{X^3+}$ 要用沉淀法除去，$\ce{Y(OH)2}$ 则须严格未饱和。不考虑其他反应和体积变化。`,
        windowPlot,
        [
          {
            prompt: tex`用图中的限值计算，使 $\ce{X^3+}$ 残留合格的最低 pH。`,
            answer: 5,
            unit: '',
            decimals: 1,
            feedback: '按允许的最大残留浓度求最低氢氧根浓度。别误用 X 的初始浓度。',
            hints: [
              tex`氢氧化物的溶度积式为 $K_{\mathrm{sp}}=c(\ce{X^3+})c^3(\ce{OH-})$。`,
              tex`取 $c(\ce{X^3+})=10^{-5}\ \mathrm{mol/L}$，求 $c^3(\ce{OH-})$ 的数值。`,
              tex`当 $c(\ce{OH-})=10^{-9}\ \mathrm{mol/L}$，用水的离子积求 pH。`,
            ],
            why: tex`计算得 $c(\ce{OH-})\ge10^{-9}\ \mathrm{mol/L}$。因此 $\mathrm{pH}\ge5$。残留要求允许等号。`,
          },
          choice(
            tex`原料中 $c(\ce{Y^2+})=10^{-3}\ \mathrm{mol/L}$，要让它严格未饱和，须满足什么条件？`,
            [
              [tex`$\mathrm{pH}<6$`, '在 pH 恰为 6 时，离子积已等于溶度积，必须排除这个端点。'],
              [tex`$\mathrm{pH}\le6$`, '边界数字正确，还要检查题目中的“严格未饱和”。'],
              [tex`$\mathrm{pH}>6$`, 'pH 越高，氢氧根浓度越大，Y 越容易沉淀。'],
            ],
            [
              'Y 要完全留在水中，计算时用它的初始浓度。',
              tex`按 $\mathrm{mol/L}$ 代入，要有 $10^{-3}c^2(\ce{OH-})<10^{-19}$。`,
            ],
            tex`只有 $c(\ce{OH-})<10^{-8}\ \mathrm{mol/L}$，即 $\mathrm{pH}<6$，才能严格未饱和。两项合并得 $5\le\mathrm{pH}<6$。`
          ),
          choice(
            '若只把 Y 的初始浓度调成原来的 100 倍，还能单靠调 pH 同时达到两项要求吗？',
            [
              ['不能，两项条件没有交集', 'Y 浓度提高，上限移到了原来的下限，且该端点不能取。'],
              ['可以，仅能取 pH 等于 5', '取 5 时，X 恰好合格，但 Y 的离子积也恰好等于溶度积。'],
              ['可以，仍取原区间', '溶度积没变，但 Y 的初始浓度变了。新的离子积要重新计算。'],
            ],
            [
              'X 的除杂下限不变，只更新 Y 的上限。',
              'Y 浓度增至原来的 100 倍，要使离子积不变，氢氧根浓度应变成原来的几分之一？',
            ],
            tex`Y 的新条件是 $0.10c^2(\ce{OH-})<10^{-19}$，即 $\mathrm{pH}<5$。与 $\mathrm{pH}\ge5$ 不相容，须换分离条件。`
          ),
        ]
      ),
      guide: lesson(
        '换沉淀剂，哪一种先析出',
        tex`两份可溶性盐溶液等体积混合，离子用 M、R、D 表示。逐渐增大游离 $\ce{D^2-}$ 的浓度，只形成 $\ce{M2D}$ 和 $\ce{RD}$。加沉淀剂时忽略体积变化。`,
        priority,
        [
          {
            prompt: tex`刚把两份盐溶液混合时，$c(\ce{R^2+})$ 是多少？注意填写单位。`,
            answer: 1,
            unit: 'mmol/L',
            decimals: 2,
            feedback: '混合后体积加倍。浓度先减半，最后再把摩尔换成毫摩尔。',
            hints: [
              '另一杯不含 R，混合前后 R 的物质的量相同。',
              tex`用 $0.002/2$，得到 $\mathrm{mol/L}$ 表示的浓度。`,
            ],
            why: tex`混合后两种金属离子浓度分别为 $0.100$、$0.001\ \mathrm{mol/L}$，其中后者为 $1.00\ \mathrm{mmol/L}$。`,
          },
          choice(
            '逐渐加入沉淀剂，哪一种沉淀先出现？',
            [
              [tex`$\ce{M2D}$`, '它达到饱和所需的游离沉淀剂浓度较低。'],
              [tex`$\ce{RD}$`, '两个溶度积式中的浓度指数不相同。只比较溶度积的数值会误判。'],
              ['两者同时出现', '分别用混合后的浓度求开始沉淀时的门槛，再比较。'],
            ],
            [
              '比较刚好饱和需要多大的游离沉淀剂浓度。',
              tex`求 $\ce{M2D}$ 的门槛用 $10^{-10}/0.100^2$，求 $\ce{RD}$ 的门槛用 $4\times10^{-11}/0.001$。`,
            ],
            tex`两个门槛依次为 $1\times10^{-8}$、$4\times10^{-8}\ \mathrm{mol/L}$。先达到的是 $\ce{M2D}$ 的饱和条件。`
          ),
          {
            prompt: tex`在 RD 刚好饱和时，求残留的 $c(\ce{M+})$。`,
            answer: 0.05,
            unit: 'mol/L',
            decimals: 3,
            feedback: '此时已有 M₂D 固体。代入 RD 刚好饱和时的游离沉淀剂浓度，注意开平方。',
            hints: [
              tex`取 $c(\ce{D^2-})=4.0\times10^{-8}\ \mathrm{mol/L}$。`,
              tex`$c^2(\ce{M+})$ 的数值为 $10^{-10}/(4.0\times10^{-8})$。`,
            ],
            why: tex`在 $\ce{M2D}$ 的溶度积式中，金属离子浓度需要平方。开平方得 $c(\ce{M+})=0.050\ \mathrm{mol/L}$。`,
          },
          choice(
            tex`若 RD 必须严格未饱和，能否将 $c(\ce{M+})$ 降到 $0.050\ \mathrm{mol/L}$ 或更低？`,
            [
              ['不能', '若不取 RD 恰好饱和的边界，M 的残留浓度会严格高于这个值。'],
              ['能，刚好能降到限值', '限值对应 RD 恰好饱和，题目排除了这个状态。'],
              ['能，继续增加沉淀剂即可', '继续增加沉淀剂会使 RD 也发生沉淀。'],
            ],
            [
              '从 RD 恰好饱和的状态出发，若要严格未饱和，游离沉淀剂浓度应向哪边变？',
              '沉淀剂浓度再低一点，已有 M₂D 固体共存时，金属离子的平衡浓度怎样变？',
            ],
            tex`必须使 $c(\ce{D^2-})<4\times10^{-8}\ \mathrm{mol/L}$。此时若已析出 $\ce{M2D}$，则 $c(\ce{M+})>0.050\ \mathrm{mol/L}$。若尚未析出，M 更是全部留在液相。`
          ),
        ]
      ),
    }
  }

  // Each string records the two possible spin directions in one orbital.
  // Box order within a subshell is arbitrary; these are not energy ladders.
  function ground(total, width) {
    return Array.from({ length: width }, (_, i) => (i >= total ? '' : i + width < total ? '+-' : '+'))
  }
  function orbitalBoxes(cx, y, boxes, w = 38, h = 42, color = teal) {
    const span = w + 5
    return boxes
      .map((box, i) => {
        const x = cx + (i - (boxes.length - 1) / 2) * span
        return (
          crisp(
            r(x - w / 2, y, w, h, ink) +
              r(x - w / 2 + 2, y + 2, w - 4, h - 4, ivory) +
              r(x - w / 2 + 2, y + 2, w - 4, 2, '#c4ddd9')
          ) +
          [...box]
            .map((spin, k) => {
              const at = x + (k - (box.length - 1) / 2) * w * 0.34
              const [a, b] = spin === '+' ? [y + h - 7, y + 7] : [y + 7, y + h - 7]
              return arrow(at, a, at, b, spin === '+' ? color : brick, 2.1, 7.7)
            })
            .join('')
        )
      })
      .join('')
  }

  // A porcelain socket, warm filament and glass envelope. Each element
  // serves as an ordinary panel lamp, never a simulated emission spectrum.
  function lamp(x, y, lit, hot = false) {
    const bright = lit ? (hot ? '#eaffb7' : '#fff4b5') : '#6e9b97'
    const wall = hot ? '#29a87d' : '#df7936'
    return g(
      x,
      y,
      crisp(
        chip(-20, -58, 40, 46, '#182e42', 6) +
          chip(-18, -56, 36, 41, '#75acb4', 5) +
          chip(-16, -54, 32, 38, '#346681', 4) +
          chip(-13, -53, 28, 37, '#1e3b55', 3) +
          r(-10, -53, 20, 2, '#a7dde2') +
          r(-16, -46, 2, 17, '#e0fbf3') +
          r(-16, -27, 2, 6, '#94bfc4') +
          r(14, -45, 2, 25, '#6f9fb2') +
          r(-9, -49, 18, 2, '#5d8e9d') +
          r(-8, -28, 3, 12, '#c88032') +
          r(5, -28, 3, 12, '#c88032') +
          r(-8, -25, 2, 8, '#f9c078') +
          r(5, -25, 2, 8, '#f9c078') +
          r(-12, -40, 24, 2, '#6c9386') +
          r(-12, -32, 24, 2, '#6c9386') +
          rep(
            5,
            (i) =>
              r(-7, -46 + 5 * i, 14, 2, lit ? wall : '#395561') +
              r(-5, -46 + 5 * i, 10, 1, bright) +
              r(i % 2 ? -7 : 6, -45 + 5 * i, 2, i === 4 ? 2 : 5, lit ? wall : '#82a197')
          ) +
          r(-21, -17, 42, 4, ink) +
          r(-18, -16, 36, 2, '#cae8df') +
          r(-16, -13, 32, 9, '#d7cfad') +
          r(-14, -13, 4, 8, '#fff8da') +
          r(8, -13, 8, 8, '#988a73') +
          r(-16, -11, 32, 1, '#7d7970') +
          r(-16, -8, 32, 1, '#7d7970') +
          chip(-22, -6, 44, 6, ink) +
          r(-19, -5, 38, 2, '#b48357') +
          r(-17, -5, 9, 2, '#fecc85')
      )
    )
  }

  // C13-1. Free gaseous ions only. A deliberate violation can be placed in
  // the proposal so the diagnostic can pinpoint the rule that is missing.
  {
    const policies = ['先填满一格再换', '先分占，单电子自旋交替', '先分占，单电子自旋平行', '同一格放两个 ↑']
    function proposal([i, j, k]) {
      const d = i + 5,
        s = j
      let boxes = ground(d, 5)
      if (k === 0) boxes = boxes.map((_, i) => (d > 2 * i + 1 ? '+-' : d === 2 * i + 1 ? '+' : ''))
      if (k === 1) boxes = boxes.map((x, i) => (x === '+' && i % 2 ? '-' : x))
      if (k === 3) boxes = ['++', ...ground(d - 2, 4)]
      const last = ground(s, 1)
      const count = d + s + 18
      const singles = [...boxes, ...last].filter((x) => x.length === 1).length
      return { boxes, last, d, s, count, singles }
    }
    function archive(v, done) {
      const { boxes, last, d, s, count } = proposal(v)
      const lit = count - 18
      return card(
        '钴的候选轨道图。3d 内有 ' +
          d +
          ' 个电子，4s 内有 ' +
          s +
          ' 个，采用“' +
          policies[v[2]] +
          '”。每个方格表示一个轨道。',
        seaview(360, 94, 2) +
          lamp(53, 85, true, done) +
          panel(103, 9, 244, 76, 'slate') +
          glassLabel(172, 30, 103, 'Co²⁺ 档案') +
          glassLabel(280, 30, 104, '核电荷数 27') +
          panel(114, 41, 221, 38, 'jade') +
          crisp(
            r(122, 47, 204, 26, ink) +
              rep(10, (k) => {
                const color = k < lit ? (done ? '#86f5ad' : '#f6ad54') : '#39535a'
                return (
                  r(131 + 19 * k, 51, 15, 18, color) +
                  r(134 + 19 * k, 53, 3, 14, k < lit ? '#ffe8a0' : '#576f72')
                )
              })
          ) +
          shelf(0, 85, 360, 9, 'slate') +
          label(180, 118, '内层 [Ar] 有 18 个电子，灯格记录其余电子', edge, 14) +
          panel(10, 132, 265, 79, 'slate') +
          panel(282, 132, 68, 79, 'ochre') +
          orbitalBoxes(142, 139, boxes, 44, 42) +
          orbitalBoxes(316, 139, last, 44, 42) +
          glassLabel(142, 199, 98, '3d' + superscript(d)) +
          glassLabel(316, 199, 52, s ? '4s' + superscript(s) : '4s 空') +
          label(180, 235, '排布草图 · 箭头表示电子的自旋方向', pine, 14),
        249
      )
    }
    function compare(_, done) {
      return card(
        '两份 3p⁴ 排布。甲的前三格分别有两个、两个、零个电子。乙分别有两个、一个、一个电子，单电子同向。',
        label(180, 24, '基态 S 原子的 3p 能级') +
          rep(
            2,
            (i) =>
              label(67, 71 + i * 61, i ? '乙' : '甲') +
              orbitalBoxes(196, 44 + 61 * i, i ? ground(4, 3) : ['+-', '+-', ''], 50, 45)
          ) +
          label(
            180,
            181,
            done ? '等能轨道先分占，未成对电子的自旋平行' : '三格等能，每格代表一个轨道',
            pine,
            14
          ),
        194
      )
    }
    function permute(_, done) {
      return card(
        '甲图前两个轨道成对，后三个单电子向上。乙图第二和第四轨道成对，其他三个单电子都向下。',
        label(180, 23, '孤立基态 Co²⁺ 的 3d⁷') +
          label(39, 71, '甲') +
          orbitalBoxes(199, 44, ground(7, 5), 43, 44) +
          label(39, 132, '乙') +
          orbitalBoxes(199, 105, ['-', '+-', '-', '+-', '-'], 43, 44) +
          label(
            180,
            179,
            done ? '各有两个轨道成对，余下三个单电子平行' : '同一能级，无外场，格子从左到右排列',
            edge,
            14
          ),
        193
      )
    }
    function shellStrip(counts, y) {
      return rep(4, (i) => {
        const x = 16 + 84 * i
        return (
          panel(x, y, 75, 65, 'slate') +
          glassLabel(x + 37.5, y + 21, 63, ['K', 'L', 'M', 'N'][i] + ' 层') +
          label(x + 37.5, y + 53, counts[i], ivory, 17)
        )
      })
    }
    function chromium(i, done) {
      if (i === 0)
        return card(
          '铬原子序数 24，氩核外的电子层排布为 2、8、8。',
          label(180, 24, '基态 Cr　核电荷数 24') +
            shellStrip([2, 8, '？', '？'], 42) +
            label(180, 138, '[Ar] 部分已有 2 ＋ 8 ＋ 8 个电子') +
            label(180, 169, done ? '还需安排 6 个电子' : '剩余电子占据 3d 和 4s', pine, 14),
          184
        )
      const show = i === 2 || done
      return card(
        'Cr 有六个未成对电子，图中有五个 3d 方框和一个 4s 方框。' +
          (i === 2 ? '下行待填 Cr³⁺ 的 3d 电子。' : ''),
        label(180, 22, '原子实测 · 6 个未成对电子') +
          label(126, 53, '3d', edge) +
          label(304, 53, '4s', edge) +
          orbitalBoxes(126, 65, ground(show ? 5 : 0, 5)) +
          orbitalBoxes(304, 65, ground(show ? 1 : 0, 1)) +
          (i === 2
            ? label(180, 140, '形成 Cr³⁺，先失去 4s 电子') +
              orbitalBoxes(126, 158, ground(done ? 3 : 0, 5)) +
              orbitalBoxes(304, 158, [''])
            : '') +
          label(
            180,
            i === 2 ? 229 : 141,
            i === 2
              ? done
                ? '剩下 3 个单电子'
                : '还要从 3d 移去几个电子？'
              : done
                ? '基态排布为 [Ar] 3d⁵ 4s¹'
                : '在六个轨道里安排六个单电子',
            pine,
            14
          ),
        i === 2 ? 243 : 155
      )
    }
    function copper(i, done) {
      const neutral = i === 2 || (i === 1 && done)
      return card(
        '基态孤立 X⁺ 的电子排布是 [Ar] 3d¹⁰。每个 3d 轨道都填入一对电子。',
        label(180, 24, 'X⁺　[Ar] 3d¹⁰') +
          orbitalBoxes(180, 40, ground(10, 5), 42, 39) +
          (i === 0
            ? label(180, 114, done ? 'X⁺ 有 28 个电子，X 比它多 1 个' : '[Ar] 记作 18 个电子', edge, 14)
            : label(180, 107, neutral ? 'Cu　[Ar] 3d¹⁰ 4s¹' : 'Cu　[Ar] 3d ？ 4s ？') +
              (i === 1
                ? label(180, 138, '已知基态原子最外层只有一个电子', edge, 14)
                : label(180, 145, 'Cu²⁺ 的 3d 排布', edge, 14) +
                  orbitalBoxes(180, 160, ground(done ? 9 : 0, 5), 42, 39))),
        [134, 155, 216][i]
      )
    }

    islandMissions['C13-1'] = {
      title: '钴蓝光谱室',
      crew: 'tower',
      brief: '复原钴离子的基态轨道图，核对电子数和自旋',
      intro: '光谱室的档案只留下原子序数和离子电荷。修好排布显示屏，才能把含钴矿样和旧记录逐一对上。',
      observe: lesson(
        '先配对，还是先分开',
        tex`一根箭头代表一个电子，方向表示自旋。每个轨道至多有两个自旋相反的电子。基态时，等能轨道先各占一个，单电子的自旋平行。`,
        compare,
        [
          choice(
            tex`硫原子的 $3p$ 能级有四个电子。哪份图能表示基态？`,
            [
              ['只有乙', '前三个电子分占三个轨道，第四个电子才配对。'],
              ['只有甲', '甲还空着一个等能轨道，却先放了两对电子。再数数单电子。'],
              ['甲、乙都可以', '两份图都符合每格最多放两个且自旋相反的限制。还要核对基态时的分占顺序。'],
            ],
            ['比较每张图里有几个空格。', '先在三个格子里各画一支同向箭头，再放第四个电子。'],
            tex`一格中的一对电子必须自旋相反，这是泡利原理的要求。乙还满足洪特规则，$3p^4$ 有两个未成对电子。甲虽未违反泡利原理，却不表示基态。`
          ),
        ]
      ),
      operate: device(
        '把空白的轨道档案补齐',
        tex`钴的原子序数为 $27$，基态原子为 $[\mathrm{Ar}]\,3d^7 4s^2$。形成孤立阳离子时先失去 $4s$ 电子。试填一份轨道图，仪表会如实统计草图，包括不合理的画法。`,
        {
          goal: tex`画出孤立基态 $\ce{Co^2+}$ 的轨道图，核对总电子数、能级占据和自旋。`,
          controls: [
            { name: '3d 电子数', labels: ['5', '6', '7', '8'], start: 1 },
            { name: '4s 电子数', labels: ['0', '1', '2'], start: 1 },
            { name: '3d 排布方式', labels: policies },
          ],
          picture: archive,
          meters: (v) => {
            const { count, singles, boxes } = proposal(v)
            return [
              ['核外电子数', count + ' 个'],
              ['电荷数', (count < 27 ? '+' : '') + (27 - count)],
              ['3d 已占轨道', boxes.filter((x) => x).length + ' 个'],
              ['未成对电子', singles + ' 个'],
            ]
          },
          check: (v) => {
            const { count, s } = proposal(v)
            if (v[2] === 3)
              return '同一格里的两支箭头同向了。这两个电子占据同一轨道，按照泡利原理，自旋方向必须相反。'
            if (count !== 25)
              return count > 25
                ? '离子中的电子过多。钴原子带有 27 个电子，每失去一个电子就多带一份正电荷。'
                : '离子中的电子太少。比较草图的电荷数与目标电荷数。'
            if (s) return '总电子数符合，但 4s 还留着电子。由钴原子形成这个阳离子时，应先从哪一层移去电子？'
            if (!v[2]) return '3d 中还空着轨道，其他几格却已有多对电子。先让等能轨道各有一个电子，再配对。'
            if (v[2] === 1) return '数目和分占都合适了。比较仍独占一格的几支箭头，基态的这些电子自旋要平行。'
            return true
          },
          hints: [
            '先把电荷数调到 +2，记得把氩内层的 18 个电子也算进去。',
            '钴失电子时先从 4s 移去。失去两个以后，再决定 3d 的数目。',
            '五个 3d 轨道各自先放一支同向箭头。其余电子逐个和它们反向配对。',
          ],
          pass: '档案恢复了。Co²⁺ 有 25 个电子，排布为 [Ar] 3d⁷。两个 3d 轨道各有一对电子，另外三个轨道各有一个单电子。',
          submit: '核对轨道档案',
        }
      ),
      discover: lesson(
        '配对的格子换了位置',
        tex`两张草图都省去了 $[\mathrm{Ar}]$ 部分。孤立离子处于无外场的环境，五个 $3d$ 轨道等能。`,
        permute,
        [
          choice(
            '在高中轨道表示法中，怎样处理这两份记录？',
            [
              ['都保留，两图均符合基态排布规则', '两图的单电子数相同，各图中的单电子也都自旋平行。'],
              ['只保留甲，电子必须从左边开始配对', '五格等能，纸面位置没有给轨道排出高低。'],
              ['只保留甲，单电子必须向上', '箭头向上或向下是约定。没有外场时，基态规则要求的是彼此平行。'],
            ],
            ['先数一数各图中有几对电子。', '比较每一张图内部的单电子，检查它们的箭头是否同向。'],
            '两图都没有绕过空格提前配对，也没有让同格电子自旋相同。换一对电子所在的格子，或整体翻转自旋方向，都不改变这里要判别的基态排布。'
          ),
        ]
      ),
      derive: lesson(
        '六个单电子从哪里来',
        tex`已知基态铬原子有六个未成对电子。用这一条件检验按普通顺序写出的排布，再推到孤立的 $\ce{Cr^3+}$。`,
        chromium,
        [
          {
            prompt: tex`中性铬原子扣除 $[\mathrm{Ar}]$ 部分后，还要安排几个电子？`,
            answer: 6,
            unit: '个',
            decimals: 0,
            feedback: '先在原子序数和电子总数间建立联系。这里只扣去氩所代表的整个部分。',
            hints: ['中性原子的核外电子数等于核电荷数。', '把 [Ar] 的三层电子数相加，再从 24 里减去。'],
            why: tex`中性铬原子有 24 个电子。$[\mathrm{Ar}]$ 包含 $1s^22s^22p^63s^23p^6$，余下 $24-18=6$ 个电子。`,
          },
          choice(
            tex`只有 $3d$ 和 $4s$ 需要安排。哪种排布符合单电子数？`,
            [
              [tex`$3d^5 4s^1$`, '五个 d 轨道和一个 s 轨道各有一个电子。'],
              [tex`$3d^4 4s^2$`, '4s 只有一个轨道，两个电子在其中必须成对。这样只有四个单电子。'],
              [tex`$3d^6 4s^0$`, '3d 只有五个轨道，第六个电子会与已有电子配对。'],
            ],
            ['一个未成对电子要独占一个轨道。', '六个单电子需要六个不同的轨道，五格 d 和一格 s 恰好够用。'],
            tex`基态铬原子实为 $[\mathrm{Ar}]\,3d^54s^1$，其中 $3d$ 半充满。不能只凭常见填入次序把 $4s$ 写成两电子。`
          ),
          {
            prompt: tex`基态铬原子先失去 $4s$ 电子。求基态孤立 $\ce{Cr^3+}$ 的未成对电子数。`,
            answer: 3,
            unit: '个',
            decimals: 0,
            feedback: '先把价电子总数减少三个。留下的电子分占等能的 3d 轨道。',
            hints: [
              '4s 只有一个电子。失去它后，离子的电荷数才达到 +1。',
              '再从 3d 移去两个电子，余下的电子是否需要配对？',
            ],
            why: tex`从 $3d^54s^1$ 先失去一个 $4s$ 电子，再失去两个 $3d$ 电子。得到 $[\mathrm{Ar}]\,3d^3$，三个电子各占一个轨道。`,
          },
        ]
      ),
      guide: lesson(
        '由一价离子反推样品',
        tex`第四周期元素 X 的基态孤立 $\ce{X+}$ 为 $[\mathrm{Ar}]\,3d^{10}$。另知基态中性原子最外层有一个电子。`,
        copper,
        [
          {
            prompt: 'X 的原子序数是多少？',
            answer: 29,
            unit: '',
            decimals: 0,
            feedback: '一价阳离子的电子数比中性原子少一个。反推原子时，要把失去的电子补回去。',
            hints: [
              '把氩所代表的电子数加上十个 3d 电子。',
              '由一价阳离子回到原子，电子数增加一，核内质子数不变。',
            ],
            why: tex`$\ce{X+}$ 共含 $18+10=28$ 个电子。X 有 $28+1=29$ 个质子，该元素为铜。`,
          },
          choice(
            '基态中性原子在 [Ar] 之外采用哪一组排布？',
            [
              [tex`$3d^{10}4s^1$`, '共有十一个电子，最外层有一个电子，3d 全充满。'],
              [tex`$3d^94s^2$`, '电子总数合适，但最外层是第四层。这组排布的最外层电子数和条件冲突。'],
              [tex`$3d^{11}$`, '五个 d 轨道合计至多放十个电子。'],
            ],
            ['第四周期原子的最外层是第四层。', '在 [Ar] 之外还要安排十一个电子，其中一个进入 4s。'],
            tex`铜的基态排布为 $[\mathrm{Ar}]\,3d^{10}4s^1$。这里的十个 $3d$ 电子属于第三层，最外层只有一个 $4s$ 电子。`
          ),
          {
            prompt: tex`基态孤立 $\ce{Cu^2+}$ 有几个未成对电子？`,
            answer: 1,
            unit: '个',
            decimals: 0,
            feedback: 'Cu⁺ 已经失去了 4s 电子。再失去一个电子时，哪个原来成对的轨道会空出一个位置？',
            hints: [
              '可直接从题给的一价阳离子再移去一个电子。',
              '在五个 3d 轨道里放九个电子，数只有一支箭头的格子。',
            ],
            why: tex`$\ce{Cu^2+}$ 的基态排布为 $[\mathrm{Ar}]\,3d^9$。五个轨道中四个成对，一个单占，故有一个未成对电子。`,
          },
        ]
      ),
    }
  }

  // C13-2. Successive ionisation energies (RSC Periodic Table, rounded to
  // kJ/mol before adding). The four specimens are Si, Na, Al and Mg.
  {
    const series = [
      [787, 1577, 3232, 4356, 16091],
      [496, 4562, 6910, 9543, 13354],
      [578, 1817, 2745, 11577, 14842],
      [738, 1451, 7733, 10543, 13630],
    ]
    const sub = '₁₂₃₄₅'
    const specimen = ['甲', '乙', '丙', '丁']
    const load = ([index, end]) => series[index].slice(0, end + 1).reduce((a, b) => a + b, 0)
    const adapter = ([index, end], done) => {
      const steps = series[index]
      const colors = ['azure', 'rose', 'jade', 'iris']
      return card(
        '样品' +
          specimen[index] +
          '，前五级电离能依次为 ' +
          steps.join('、') +
          ' kJ/mol。已失去 ' +
          (end + 1) +
          ' 个电子。',
        seaview(360, 90, 1) +
          panel(8, 15, 107, 64, colors[index]) +
          glassLabel(61, 37, 86, '气态样品 ' + specimen[index]) +
          glassLabel(61, 64, 86, '已失 ' + (end + 1) + ' e⁻') +
          rep(4, (i) => lamp(148 + 54 * i, 77, i <= end, done)) +
          shelf(0, 77, 360, 13, 'slate') +
          label(180, 112, '深色条为已用各级电离能，单位 kJ/mol', edge, 14) +
          rep(5, (i) => {
            const y = 124 + 24 * i
            const width = (201 * steps[i]) / 17000
            const color = i <= end ? (done ? teal : blue) : '#8ebec5'
            return (
              (i === end ? r(10, y - 1, 340, 23, '#f9eac7') : '') +
              label(33, y + 16, 'I' + sub[i], i <= end ? ink : edge, 16) +
              r(58, y + 4, 201, 13, '#e2e7e3') +
              r(58, y + 4, width, 13, color) +
              label(305, y + 16, steps[i], ink, 15)
            )
          }) +
          l(58, 124, 58, 241, ink, 1.5),
        251
      )
    }
    function potassium(_, done) {
      return card(
        '气态 K 失去第一个和第二个电子所需的能量分别为 419 和 3052 kJ/mol。',
        label(180, 25, '气态基态粒子　每步脱去一个电子') +
          rep(3, (i) => {
            const x = 51 + 129 * i
            return (
              panel(x - 30, 79, 60, 51, 'slate') +
              glassLabel(x, 108, 49, ['K', 'K⁺', 'K²⁺'][i]) +
              (i === 2
                ? ''
                : arrow(x + 32, 104, x + 96, 104, pine, 2.5, 9) +
                  label(x + 64, 69, ['419', '3052'][i], brick))
            )
          }) +
          label(180, 159, '每步最低能量的单位为 kJ/mol', edge, 14) +
          label(180, 189, done ? '累计 419 ＋ 3052 ＝ 3471' : '从中性原子算起，累计 ？', pine),
        202
      )
    }
    function magnesium(_, done) {
      return card(
        'Mg 为 3s²，Al 为 3s²3p¹。第一电离能分别为 738、578 kJ/mol。',
        label(180, 22, '第三周期　第一电离能 / (kJ/mol)') +
          label(114, 54, '3s') +
          label(249, 54, '3p') +
          rep(2, (i) => {
            const y = 70 + 64 * i
            return (
              label(45, y + 12, i ? 'Al' : 'Mg') +
              label(45, y + 38, i ? '578' : '738', pine) +
              orbitalBoxes(114, y, ground(2, 1), 40, 42) +
              orbitalBoxes(249, y, ground(i, 3), 40, 42) +
              (done ? r(i ? 185 : 94, y + 44, 40, 3, brick) : '')
            )
          }) +
          label(180, 207, done ? '短线标出首先失去电子的轨道' : '图中只画基态原子的最外层', edge, 14),
        219
      )
    }
    function calcium(i, done) {
      const know = i > 0 || done
      const symbol = i === 2 || (i === 1 && done)
      return card(
        '第四周期主族样品的四级电离能依次为 590、1145、4912、6491 kJ/mol。',
        label(180, 23, (symbol ? 'Ca' : '第四周期主族元素 X') + '　电离能 / (kJ/mol)') +
          readings(
            38,
            [
              ['I₁', 'I₂', 'I₃', 'I₄'],
              [590, 1145, 4912, 6491],
            ],
            [81, 81, 81, 81],
            (row, col) => know && row === 1 && col === 2
          ) +
          (know
            ? label(180, 129, '移去第 3 个电子时能量陡增', pine)
            : label(180, 129, '找出移去第几个电子时能量陡增', edge)) +
          (i < 2
            ? label(
                180,
                161,
                symbol ? '原子为 [Ar] 4s²' : know ? '原子为 [Ar] 4s ？' : '最外层有几个电子？',
                ink
              )
            : label(180, 161, '中性原子失去两个电子') +
              label(180, 192, done ? '每摩尔最低能量 1735 kJ' : '每摩尔最低能量 ？', brick)),
        i < 2 ? 178 : 207
      )
    }
    function sulfur(i, done) {
      return card(
        '磷和硫的基态原子，最外层分别为 3s²3p³ 与 3s²3p⁴。',
        label(180, 23, 'P 和 S 的基态原子　只画 3p') +
          rep(2, (j) => {
            const y = 39 + 55 * j
            return (
              label(49, y + 26, j ? 'S' : 'P') +
              orbitalBoxes(180, y, ground(j + 3, 3), 43, 41) +
              label(302, y + 26, '3p' + superscript(3 + j), pine)
            )
          }) +
          (i < 2
            ? label(
                180,
                165,
                i || done ? '移去成对电子中的一个，会得到半充满的 3p' : '比较两行中的成对电子',
                edge,
                14
              ) + label(180, 195, i === 1 && done ? 'I₁　P 1012　S 1000　单位 kJ/mol' : '', pine, 14)
            : readings(
                144,
                [
                  ['元素', 'I₁ /(kJ/mol)', '电负性'],
                  ['P', 1012, done ? '2.19' : '？'],
                  ['S', 1000, done ? '2.58' : '？'],
                ],
                [74, 140, 100],
                (row, col) => done && row > 0 && col === 2,
                28
              )),
        i < 2 ? (i === 1 && done ? 210 : 183) : 241
      )
    }

    islandMissions['C13-2'] = {
      title: '离子束供能台',
      crew: 'cell',
      brief: '读逐级电离能，在供能范围内恰好移尽价电子',
      intro:
        '离子束诊断台缺少一组校准数据。电源只能在指定能量范围内工作，测试时还要保留样品原子的全部内层电子。',
      observe: lesson(
        '两次失电子各算哪一步',
        tex`气态基态原子失去第一个电子形成气态基态正一价离子，所需最低能量记作 $I_1$。由它继续失去一个电子所需的最低能量是 $I_2$。各级都按每摩尔计，采用图中近似值。`,
        potassium,
        [
          {
            prompt: tex`$1\ \mathrm{mol}$ 气态基态钾原子全部变为气态基态 $\ce{K^2+}$，至少需多少能量？`,
            answer: 3471,
            unit: 'kJ',
            decimals: 0,
            feedback: '第二级的起点已经是 K⁺。从中性原子开始还要支付第一级所需的能量。',
            hints: [
              '把出发点和终点标在图上，数经过几支箭头。',
              '每支箭头上方的数字只对应本步。求总能量要把沿途各步的数相加。',
            ],
            why: tex`每个钾原子连续失去两个电子。$1\ \mathrm{mol}$ 原子完成两步所需最低能量为 $419+3052=3471\ \mathrm{kJ}$。第二步已经要移去内层电子。`,
          },
        ]
      ),
      operate: device(
        '在供能范围内保住内层',
        tex`四份样品分别来自第三周期的四种主族元素。每轮都从气态基态原子开始，逐级移去电子，按图中近似数据累计最低电离能。刚好失尽最外层电子后，下一级电离能会突跃。`,
        {
          goal: '选一份样品，恰好移去全部最外层电子。累计最低电离能在 5000～5300 kJ/mol 之间。',
          controls: [
            { name: '选择样品', labels: specimen },
            { name: '每个原子移去的电子数', labels: ['1', '2', '3', '4'] },
          ],
          picture: adapter,
          meters: (v) => {
            const [index, end] = v
            return [
              ['离子电荷数', '+' + (end + 1)],
              ['本级电离能', series[index][end] + ' kJ/mol'],
              ['累计最低能量', load(v) + ' kJ/mol'],
              ['下一级电离能', series[index][end + 1] + ' kJ/mol'],
            ]
          },
          check: (v) => {
            const [index, end] = v
            const total = load(v)
            const outer = [4, 1, 3, 2][index]
            if (end + 1 > outer)
              return '已经跨过电离能突跃。高出一大截的那一级对应内层电子，应该在它之前停下。'
            if (end + 1 < outer) return '下一级还没有出现最显著的跃升。往后多看一级，比较相邻两条的长度。'
            if (total < 5000) return '移去的电子数恰好，但累计能量偏低。继续移去电子会动到内层，试换样品。'
            if (total > 5300) return '恰好移尽价电子时，累计能量已经超过上限。换一份样品，重新找突跃。'
            return true
          },
          hints: [
            '固定样品，比较相邻两级的条长。哪一次增长最明显？',
            '把突跃前的各级相加。第一次需要动用内层电子的那一级不计入。',
            '两份样品都可以调到供能范围内。若第二级已比第一级大约 9 倍，这时第二个电子来自哪一层？',
          ],
          pass: '丙的第 4 级电离能跃升，移去前 3 个电子恰好。累计最低能量为 578 ＋ 1817 ＋ 2745 ＝ 5140 kJ/mol。丙是铝。',
          submit: '核对供能记录',
        }
      ),
      discover: lesson(
        '第一电离能为何出现回落',
        '比较相邻的镁和铝。从左到右，主族元素第一电离能总体增大，这里却由 738 降到 578。',
        magnesium,
        [
          choice(
            '哪条证据能解释这次回落？',
            [
              ['铝先失去能量较高的 3p 电子', '镁的 3s 已全充满，铝多出的电子进入 3p，较易移去。'],
              ['铝核内的质子数比镁少', '铝的原子序数反而大一。只看核电荷会错过能级的变化。'],
              ['铝开始在同一 3p 轨道里配对', '铝的 3p 总共只有一个电子，尚未发生同轨道配对。'],
            ],
            [
              '把两行 3s 和 3p 的占据情况逐一对照。',
              '同一原子内，3p 的能量高于 3s。注意铝首先失去的电子在哪个能级。',
            ],
            tex`镁的最外层为 $3s^2$，铝为 $3s^23p^1$。铝的首个电子要从较高能量、受内层与 $3s$ 电子屏蔽的 $3p$ 轨道移走，因而 $I_1(\ce{Al})<I_1(\ce{Mg})$。`
          ),
        ]
      ),
      derive: lesson(
        '大幅跃升前已失去几个电子',
        '另一份样品取自第四周期主族元素 X。表中每个读数只对应移走一个电子，均按图中近似值计算。',
        calcium,
        [
          {
            prompt: '据突跃位置，推断 X 原子的最外层有几个电子？',
            answer: 2,
            unit: '个',
            decimals: 0,
            feedback: '能量陡增的那一步已经开始移去内层电子。数一数这一步之前有几级。',
            hints: [
              '先比较各级电离能与前一级的差。',
              '最大的跃升发生在 1145 与 4912 之间。外层的最后一步对应较小的那个值。',
            ],
            why: tex`$I_3$ 比 $I_2$ 大得多。失去前两个电子后，内层成为新的最外层，因此原子原来有两个最外层电子。`,
          },
          choice(
            'X 最可能是哪种元素？',
            [
              [tex`$\ce{Ca}$`, '它在第四周期第ⅡA 族，基态原子的最外层为 4s²。'],
              [tex`$\ce{K}$`, '钾的最外层只有一个电子，应在第二级就出现显著的跃升。'],
              [tex`$\ce{Mg}$`, '最外层电子数相符，周期不符。镁属于第三周期。'],
            ],
            ['主族元素可把最外层电子数和主族序数联系起来。', '找出第四周期、第ⅡA 族的元素。'],
            tex`由最外层有两个电子定位到第ⅡA 族，再据第四周期确定元素为钙，基态电子排布为 $[\mathrm{Ar}]\,4s^2$。`
          ),
          {
            prompt: tex`按表中数据，让 $1\ \mathrm{mol}$ 气态基态原子全部形成气态基态 $\ce{X^2+}$ 至少要多少能量？`,
            answer: 1735,
            unit: 'kJ',
            decimals: 0,
            feedback: '所求终点是正二价离子，既要包括形成一价离子的过程，又不涉及第三级。',
            hints: ['画出 X 到 X⁺ 再到 X²⁺ 的路径。', '两支箭头分别对应 590 和 1145。'],
            why: tex`原子连续失去两个电子，用前两级电离能之和乘物质的量。最低能量为 $590+1145=1735\ \mathrm{kJ}$。`,
          },
        ]
      ),
      guide: lesson(
        '同一个能级也会有例外',
        tex`磷和硫是第三周期相邻的两种元素。图中省去了两者均有的 $[\mathrm{Ne}]\,3s^2$ 部分。`,
        sulfur,
        [
          {
            prompt: tex`硫原子的 $3p$ 能级中，有几个轨道被两个电子共同占据？`,
            answer: 1,
            unit: '个',
            decimals: 0,
            feedback: '数的是放有两支箭头的格子数。只有一支箭头的格子不计。',
            hints: ['逐格比较两组 3p 轨道。', '三个 3p 轨道各放入一个电子后，硫还要再放进一个电子。'],
            why: tex`$3p^4$ 的三个轨道分别有 2、1、1 个电子。一个轨道内有一对电子。`,
          },
          choice(
            '硫比磷更容易失去第一个电子，哪个解释合适？',
            [
              [
                '硫同一 3p 轨道内的两个电子相互排斥，移去一个后达到半充满',
                '磷原有的 3p 已半充满，移去一个反而破坏了这种排布。',
              ],
              ['硫比磷多占一个电子层', '两者都在第三周期，最外层都是第三层。'],
              ['硫的 3p 原本已经全充满', '一个 p 能级全充满需要六个电子，硫这里只有四个。'],
            ],
            ['找出多出来的那支箭头所在的位置。', '从成对的两个电子中移去一个，剩下三个电子怎样分占轨道？'],
            tex`磷为 $3p^3$，半充满排布较稳定。硫的 $3p^4$ 有一对同轨道电子，移走其中一个相对容易，所以 $I_1(\ce{P})>I_1(\ce{S})$。`
          ),
          choice(
            '在 P 与 S 形成的共价键中，哪一端更能吸引共用电子？',
            [
              ['S 端，比较的是电负性', '同周期从左到右电负性总体增大，硫的电负性高于磷。'],
              [
                'P 端，因为磷的第一电离能更大',
                '从气态原子移走一个电子，与在化学键中吸引共用电子，考查的过程不同。',
              ],
              [
                '两端一样，因为它们在同一周期',
                '同周期意味着基态原子的电子层数相同，不能据此断定吸引共用电子的能力相同。',
              ],
            ],
            ['先分清失去一个电子和吸引共用电子。', '对照磷、硫在第三周期的位置，使用电负性的变化趋势。'],
            '电负性描述成键原子吸引共用电子的能力。按鲍林标度，磷约为 2.19，硫约为 2.58，故共用电子偏向硫。这里的电负性和第一电离能顺序恰好不同。'
          ),
        ]
      ),
    }
  }

  // Model directions in three dimensions first. A projection may shorten
  // a bond or change its apparent angle. Domain count and lone pairs are
  // encoded before projection, never inferred from the outline on screen.
  const atomPalette = {
    H: 'slate',
    B: 'ochre',
    C: 'slate',
    N: 'azure',
    O: 'clay',
    F: 'jade',
    S: 'ochre',
    Cl: 'jade',
  }
  const atom = (x, y, symbol, size = 15) =>
    ball(x, y, size, atomPalette[symbol] || 'iris') +
    islandInk.label(x, y + 4.8, symbol, ink, symbol === 'Cl' ? 13.5 : 15)
  const electricPair = (x, y, rotation = 0) =>
    g(
      x,
      y,
      islandInk.ellipse(0, 0, 15, 9, lilac, plum) +
        o(-5.5, 0, 3.3, plum, 'none', 0) +
        o(5.5, 0, 3.3, plum, 'none', 0),
      rotation
    )
  function domainDirections(n, lp) {
    const total = n + lp
    if (total === 2)
      return [
        [-1, 0, 0],
        [1, 0, 0],
      ]
    if (total === 3)
      return [
        [-Math.sqrt(3) / 2, 0.5, 0],
        [Math.sqrt(3) / 2, 0.5, 0],
        [0, -1, 0],
      ]
    if (total !== 4) return []
    const a = 1 / Math.sqrt(3),
      b = Math.sqrt(2 / 3)
    const yaw = ((lp === 2 ? 24 : 14) * Math.PI) / 180,
      c = Math.cos(yaw),
      s = Math.sin(yaw)
    const r = Math.sqrt(8) / 3
    const points =
      lp === 2
        ? [
            [-b, a, 0],
            [b, a, 0],
            [0, -a, b],
            [0, -a, -b],
          ]
        : [
            [-b, 1 / 3, -r / 2],
            [b, 1 / 3, -r / 2],
            [0, 1 / 3, r],
            [0, -1, 0],
          ]
    const pitch = ((lp === 2 ? 0 : 8) * Math.PI) / 180,
      u = Math.cos(pitch),
      v = Math.sin(pitch)
    return points
      .map(([x, y, z]) => [x * c + z * s, y, z * c - x * s])
      .map(([x, y, z]) => [x, u * y + v * z, u * z - v * y])
  }
  function projection(cx, cy, radius, center, terminal, n, lp, detail = true, dark = false) {
    const vectors = domainDirections(n, lp)
    const pts = vectors.map(([u, v, z], i) => {
      const length = radius * (i < n ? 1 : 0.84)
      return { x: cx + u * length, y: cy + v * length, z, u, v, i }
    })
    const links = pts
      .map(({ x, y, z, i }) => {
        if (i >= n) return detail ? l(cx, cy, x, y, dark ? '#caabf3' : plum, 1.6, '3 4') : ''
        return (
          l(cx, cy, x, y, dark ? ink : '#7a9ca1', z > 0.5 ? 7 : 5) +
          l(cx, cy, x, y, dark ? (z < 0 ? '#98bac2' : '#ffe8a4') : '#254b55', z > 0.5 ? 4.1 : 2.5)
        )
      })
      .join('')
    const base =
      detail && n === 3 && lp === 1
        ? islandInk.tint(
            0.3,
            f(
              'M' +
                pts
                  .slice(0, 3)
                  .map((q) => q.x + ' ' + q.y)
                  .join('L') +
                'Z',
              dark ? '#75bcd7' : '#97cfb5'
            )
          ) +
          rep(3, (j) =>
            l(
              pts[j].x,
              pts[j].y,
              pts[(j + 1) % 3].x,
              pts[(j + 1) % 3].y,
              dark ? '#9fc0cc' : '#84a6ad',
              1.3,
              '3 4'
            )
          )
        : ''
    const flags = pts
      .map(({ x, y, i, z, u, v }) =>
        islandInk.group(
          i >= n
            ? detail
              ? electricPair(x, y, (Math.atan2(v, u) * 180) / Math.PI + 90)
              : ''
            : atom(x, y, Array.isArray(terminal) ? terminal[i] : terminal, Math.round(13 + z * 2)),
          'data-unit-vector="' + [u, v, z].join(' ') + '" data-domain="' + (i < n ? 'bond' : 'lone') + '"'
        )
      )
      .join('')
    return base + links + flags + atom(cx, cy, center, 16)
  }

  function overhead(x, y, w, text) {
    return panel(x - w / 2, y - 16, w, 32, 'slate') + glassLabel(x, y + 3, w - 12, text)
  }
  function scope(x, y, w, h) {
    return (
      panel(x, y, w, h, 'slate', 4) +
      crisp(
        chip(x + 6, y + 6, w - 12, h - 12, '#132f44', 2) +
          chip(x + 9, y + 9, w - 18, h - 18, '#183f51', 2) +
          r(x + 10, y + 10, w - 20, 1, '#638f97') +
          r(x + 10, y + 11, 2, h - 24, '#426374') +
          rep(4, (k) => {
            const cx = x + (k % 2 ? w - 13 : 13),
              cy = y + (k < 2 ? 13 : h - 13)
            return (
              r(cx - 2, cy - 2, 5, 5, ink) + r(cx - 1, cy - 1, 3, 3, honey) + r(cx - 1, cy, 3, 1, '#8a543b')
            )
          })
      )
    )
  }

  {
    const centers = ['B', 'C', 'N', 'O']
    function layout([atomIndex, count, lp]) {
      const center = centers[atomIndex],
        nf = count + 2,
        valence = 3 + atomIndex
      return {
        center,
        nf,
        valence,
        lp,
        domains: nf + lp,
        around: 2 * (nf + lp),
        available: valence + 7 * nf,
        used: 8 * nf + 2 * lp,
      }
    }
    function overload(cx, cy, m) {
      // Display the unassigned pairs instead of drawing a fictitious
      // hypervalent molecule with a second-period centre.
      return (
        islandInk.label(cx, cy - 43, '中心 ' + m.center + ' 超过八电子', ink, 15) +
        rep(m.domains, (k) => {
          const x = cx - 48 + 48 * (k % 3),
            y = cy - 13 + 35 * Math.floor(k / 3)
          return k < m.nf ? atom(x, y, 'F', 13) : electricPair(x, y)
        }) +
        label(cx, cy + 62, '无法生成空间模型', '#ffd897', 14)
      )
    }
    function render(v, done) {
      const m = layout(v)
      const overflow = m.around > 8
      const title =
        '候选模型，中心原子 ' + m.center + '，连接 ' + m.nf + ' 个 F，中心有 ' + m.lp + ' 对孤电子。'
      const view = overflow
        ? overload(111, 100, m)
        : projection(111, 104, 68, m.center, 'F', m.nf, m.lp, true, true)
      return card(
        title +
          (overflow
            ? '中心超过八电子，不绘制空间结构。'
            : '显示理想电子域方向的投影，双点表示中心孤电子对。'),
        seaview(360, 200, 2) +
          scope(7, 8, 209, 181) +
          (overflow
            ? ''
            : crisp(o(111, 100, 78, '#1b4658', '#285364', 2) + o(111, 100, 68, '#205063', '#22495c', 1)) +
              rep(4, (i) => {
                const x = i % 2 ? 183 : 27,
                  y = i < 2 ? 32 : 157
                return crisp(rep(3, (j) => r(x + j * 5, y, 3, i < 2 ? 6 : 8, '#598389')))
              })) +
          view +
          panel(225, 9, 126, 179, done ? 'jade' : 'sand', 4) +
          glassLabel(288, 35, 105, '中心 ' + m.center) +
          glassLabel(288, 65, 105, '价电子 ' + m.valence + ' 个') +
          panel(234, 82, 108, 94, 'slate') +
          glassLabel(288, 104, 97, '成键 ' + m.nf + ' 对') +
          glassLabel(288, 132, 97, '孤对 ' + m.lp + ' 对') +
          crisp(
            r(240, 144, 96, 24, ink) +
              rep(6, (k) => {
                const c = k >= m.domains ? '#385660' : k >= 4 ? '#fd8b61' : k < m.nf ? '#8ce4ac' : '#d9a7ef'
                return (
                  r(244 + 15 * k, 148, 12, 16, c) +
                  r(246 + 15 * k, 149, 2, 13, k < m.domains ? ivory : '#628186')
                )
              })
          ) +
          shelf(0, 190, 360, 10, 'slate') +
          label(
            180,
            224,
            done ? 'NF₃ · 三角锥形，三个 F 在同一底面' : '排布草图 · 双点表示中心原子的孤电子对',
            pine,
            14
          ) +
          label(
            180,
            247,
            overflow
              ? '两行符号仅列出拟放置的键和孤电子对'
              : m.nf === 3 && m.lp === 1
                ? '虚线标出三个 F 所在的平面，仅作投影'
                : '理想方向的投影，不按图量取实际键角',
            edge,
            14
          ),
        260
      )
    }
    function linear(_, done) {
      return card(
        'H 与 C 形成单键，C 与 N 形成三键。中心碳没有孤电子对。',
        label(180, 23, '看中心碳　H—C≡N') +
          l(64, 89, 177, 89, edge, 3) +
          inkBonds.bond(177, 89, 296, 89, 3, edge, 7, 2.5) +
          rep(3, (j) => atom([64, 177, 296][j], 89, ['H', 'C', 'N'][j], 18)) +
          (done
            ? arrow(155, 54, 81, 54, teal, 2.4, 8) +
              arrow(199, 54, 279, 54, teal, 2.4, 8) +
              label(180, 155, '多重键的几条键线连向同一个原子', pine, 15)
            : label(180, 155, '单键用一条线，三键用三条线', edge, 15)),
        174
      )
    }
    function oxygen(_, done) {
      return card(
        'OF₂ 中氧原子有两个 O—F 键和两对孤电子。第一幅显示四组电子的理想方位。' +
          (done ? '第二幅略去孤电子对，只看原子。' : '第二幅待判断。'),
        label(180, 23, 'OF₂　看中心 O 周围的电子域') +
          projection(91, 101, 73, 'O', 'F', 2, 2, true) +
          arrow(165, 101, 195, 101, teal, 2, 8) +
          (done ? projection(270, 101, 73, 'O', 'F', 2, 2, false) : label(270, 111, '？', edge, 26)) +
          label(91, 187, '双点占一个方向', edge, 14) +
          label(270, 187, done ? 'V 形' : '只看原子', pine, 15) +
          label(180, 215, '方向为四面体投影，键角仅作示意', edge, 14),
        229
      )
    }
    function nitrite(i, done) {
      const count = i > 0 || done,
        pair = i > 1 || (i === 1 && done)
      if (i === 2 && done)
        return card(
          '亚硝酸根的中心氮连接两个氧，另有一对孤电子。三个区域按平面三角形排布，原子的位置呈 V 形。',
          label(180, 22, 'NO₂⁻　理想电子域排布') +
            projection(94, 107, 62, 'N', 'O', 2, 1, true) +
            projection(266, 107, 62, 'N', 'O', 2, 1, false) +
            label(94, 182, '平面三角形', edge) +
            label(266, 182, '原子呈 V 形', pine) +
            label(180, 211, '线只指示成键方向，未标键级', edge, 14),
          225
        )
      return card(
        'NO₂⁻ 的中心为 N，两个 O 都只连接 N。N 有 5 个价电子，O 有 6 个价电子。',
        label(180, 23, 'NO₂⁻　氧原子之间没有化学键') +
          readings(
            39,
            [
              ['来源', 'N', '2 个 O', '电荷修正'],
              ['价电子数', '5', '2 × 6', count ? '＋1' : '？'],
            ],
            [100, 53, 83, 100],
            (row, col) => count && row === 1 && col === 3,
            29
          ) +
          label(180, 130, count ? '总价电子数 ＝ 18' : '总价电子数 ＝ ？') +
          (i === 0
            ? label(180, 168, '负电荷表示多带了电子', edge, 14)
            : label(180, 164, '两个 O 各计 8 个电子，已含共用电子对', edge, 14) +
              label(180, 198, pair ? 'N 上还剩 2 个电子，组成 1 对孤电子' : '剩余的电子放在 N 上', pine, 15)),
        i === 0 ? 184 : 213
      )
    }
    function hydronium(i, done) {
      if (i === 2 && done)
        return card(
          '三个氢原子形成底面，氧原子位于底面之外。氧原子还有一对孤电子。',
          label(180, 23, 'H₃O⁺　中心 O 的 4 个电子域') +
            projection(92, 114, 67, 'O', 'H', 3, 1, true) +
            projection(268, 114, 67, 'O', 'H', 3, 1, false) +
            label(92, 201, '理想四面体排布', edge, 14) +
            label(268, 201, '三角锥形', pine) +
            label(180, 229, '底面的虚线只用于显示三个 H 的位置', edge, 14),
          243
        )
      return card(
        'H₃O⁺。三个 H 分别与 O 形成一根单键，O 有 6 个价电子，H 各有 1 个。',
        label(180, 25, 'H₃O⁺　中央是氧，外围为三个氢') +
          readings(
            42,
            [
              ['来源', 'O', '3 个 H', '电荷修正'],
              ['价电子数', '6', '3 × 1', i || done ? '−1' : '？'],
            ],
            [100, 53, 83, 100],
            (row, col) => (i || done) && row === 1 && col === 3,
            29
          ) +
          label(180, 130, i || done ? '总计 8 个价电子' : '离子带一份正电荷', edge) +
          (i
            ? label(180, 164, '三个 O—H 键共占 6 个电子') +
              label(180, 197, i === 2 || done ? 'O 上有 3 个成键方向和 1 对孤电子' : '还剩 ？ 对孤电子', pine)
            : ''),
        i ? 212 : 148
      )
    }

    islandMissions['C14-1'] = {
      title: '晶窗投影台',
      crew: 'tower',
      brief: '分配 26 个价电子，复原氟化物的空间模型',
      intro:
        '风暴抹去了投影台的分子档案，只剩一个中心原子和若干氟原子的记录。先把每个电子分配好，再还原原子的位置。',
      observe: lesson(
        '三条键线指向几个方向',
        '中心原子周围的电子会互相排斥。把沿同一方向的成键电子视作一个电子域，每一对孤电子也各算一个电子域。',
        linear,
        [
          choice(
            '图中中心碳原子没有孤电子对。它周围有几个电子域？',
            [
              ['2 个', '中心碳只连向 H 和 N 两个原子，碳氮三键合计给出一个成键方向。'],
              ['4 个', '你数的是共用电子对数。连向同一氮原子的三条键线指向同一个方向。'],
              ['3 个', '三键并没有分成三个方向。沿着碳氮核间轴看，它只连向一个氮原子。'],
            ],
            [
              '先只看碳，数与它直接相连的原子。',
              '把三条平行键线都看作从碳指向氮的一组，再加上指向氢的一组。',
            ],
            tex`$\ce{C-H}$ 和 $\ce{C#N}$ 各占一个成键电子域，共两个。两个方向相背，分子呈直线形。判断电子域时，双键或三键也各只算一个方向。`
          ),
        ]
      ),
      operate: device(
        '给投影台分配电子',
        tex`中性分子只有一个第二周期中心原子 X，其余都是 F。每个 F 用单键连到 X，另有三对孤电子。每个 F 连同这根单键共占 8 个电子，不要把同一根键再计一次。投影只表示候选排布。`,
        {
          goal: '分子的总价电子数要等于 26，并全部用完。调整各项，让中心原子周围恰有 8 个电子。',
          controls: [
            { name: '中心原子 X', labels: ['B', 'C', 'N', 'O'] },
            { name: '连接的 F 原子数', labels: ['2', '3', '4'], start: 1 },
            { name: '中心孤电子对数', labels: ['0', '1', '2'] },
          ],
          picture: render,
          meters: (v) => {
            const m = layout(v)
            return [
              ['总价电子数', m.available + ' 个'],
              ['草图已用', m.used + ' 个'],
              ['中心周围', m.around + ' 个电子'],
              ['中心电子域', m.domains + ' 个'],
            ]
          },
          check: (v) => {
            const m = layout(v)
            if (m.around > 8)
              return '中心周围已经超过 8 个电子。第二周期的中心原子不能这样排布。少放一对孤电子或减少一个成键方向。'
            if (m.available !== 26)
              return m.available < 26
                ? '原子提供的价电子偏少。换一个中心原子，或再接一个 F。每增加一个 F，原子提供的价电子就增加 7 个。'
                : '原子提供的价电子超过 26 个。先比较各中心原子的价电子数，再检查 F 的个数。'
            if (m.used < m.available)
              return '选对了原子组合，还有电子没放进草图。每两个剩余电子可在中心组成一对孤电子。'
            if (m.used > m.available)
              return '草图所用的电子多于总价电子数。单键中的两个电子在统计 F 时已经计过。'
            return m.around === 8 || '这个组合的原子中心还不足 8 个电子。'
          },
          hints: [
            'X 的价电子数在 3 到 6 之间，每个 F 贡献 7 个。先把总价电子数调到 26。',
            '每个 F 周围各有一组完整的 8 个电子。用 26 减去这些电子，剩余的才是中心孤电子。',
            '中心每连一个 F，中心周围就有两个共用电子。再加上属于中心的孤电子，看总数是否达到 8。',
          ],
          pass: '氮和三个氟共提供 26 个价电子。三个氟周围共计 24 个，剩余一对在氮上。四个电子域按四面体方式排布，NF₃ 呈三角锥形。',
          submit: '校准投影',
        }
      ),
      discover: lesson(
        '隐去孤电子对，原子还在原处',
        tex`$\ce{OF2}$ 有两个 $\ce{O-F}$ 键，氧上还有两对孤电子。四个电子域倾向按四面体方式分布。`,
        oxygen,
        [
          choice(
            '只看三个原子的位置，OF₂ 的空间结构怎样描述？',
            [
              ['V 形', '只剩两根指向 F 的键，它们在四面体中并不相背。'],
              ['直线形', '两个成键方向之外，还有两对孤电子占据空间。移去画面中的标记不会改变原子位置。'],
              ['正四面体形', '四面体描述的是四组电子的方位。分子构型只取原子的位置。'],
            ],
            [
              '先数几组电子，再数组成分子的原子。',
              '保留氧和两个氟，遮住紫色双点。两个氟是否处在氧的正对两侧？',
            ],
            tex`一对孤电子占一个方向。四个电子域中有两组是孤电子对，因此只看原子，$\ce{F-O-F}$ 呈 V 形。孤电子对会影响实际键角。`
          ),
        ]
      ),

      derive: lesson(
        '阴离子的两个氧如何计数',
        tex`亚硝酸根 $\ce{NO2-}$ 中，两个 O 都只连向 N，均满足八电子。把每个 O 周围的电子数清后，可以找出中心 N 的孤电子对。`,
        nitrite,
        [
          {
            prompt: '整个离子共有几个价电子？',
            answer: 18,
            unit: '个',
            decimals: 0,
            feedback: '先加中性原子的价电子，再按离子电荷修正。负一价表示多了一个电子。',
            hints: [
              '氮贡献 5 个，两个氧合计贡献 12 个。',
              '负一价离子的电子总数比相应的中性原子总和多一个。',
            ],
            why: tex`总价电子数为 $5+2\times6+1=18$。离子带负电时加上额外的电子。`,
          },
          {
            prompt: '中心 N 上有几对孤电子？',
            answer: 1,
            unit: '对',
            decimals: 0,
            feedback: '两个氧各需八个电子，已把氮氧键中的共用电子算在内。剩余的电子还要两两成对。',
            hints: [
              '两个氧之间没有化学键，它们的八电子不会彼此重复。',
              '从总价电子数中扣去 16 个，再用余数除以 2。',
            ],
            why: tex`两个外围 O 共计 $2\times8=16$ 个电子，已含所有成键电子。剩下 $18-16=2$ 个电子在中心 N 上，组成一对孤电子。`,
          },
          choice(
            '按高中常用模型，中心 N 的杂化方式与离子的空间结构是哪一组？',
            [
              [
                tex`$\mathrm{sp}^2$，V 形`,
                '两个成键方向和一对孤电子构成三个电子域，原子只占其中两个外围方向。',
              ],
              [tex`$\mathrm{sp}$，直线形`, '漏掉了 N 上的一对孤电子，这一对也占一个电子域。'],
              [
                tex`$\mathrm{sp}^2$，平面三角形`,
                '三个电子域的排布可以用平面三角形描述。分子构型不把孤电子对当作外围原子。',
              ],
            ],
            [
              tex`常见的 2、3、4 个电子域分别对应 $\mathrm{sp}$、$\mathrm{sp}^2$、$\mathrm{sp}^3$。`,
              '每个氧只提供一个成键方向。在三个电子域中，遮住代表孤电子对的一组。',
            ],
            tex`N 周围有 $2+1=3$ 个电子域，按 $\mathrm{sp}^2$ 杂化处理。三个电子域倾向于平面三角形排布，两个氧与氮组成 V 形。`
          ),
        ]
      ),
      guide: lesson(
        '换成带正电的微粒',
        tex`水合氢离子 $\ce{H3O+}$ 中，O 与三个 H 各形成一根单键。每个 H 周围只容纳两个电子。`,
        hydronium,
        [
          {
            prompt: '整个离子共有几个价电子？',
            answer: 8,
            unit: '个',
            decimals: 0,
            feedback: '三个中性氢原子各有一个价电子。正一价只从整个离子的总数里扣一个。',
            hints: ['氧原子有 6 个价电子，三个氢原子合计有 3 个。', '全体原子提供的价电子数减去正电荷数。'],
            why: tex`正一价表示少一个电子。总价电子数为 $6+3-1=8$。`,
          },
          {
            prompt: '中心 O 上有几对孤电子？',
            answer: 1,
            unit: '对',
            decimals: 0,
            feedback: '每根单键占一对电子。别把氢原子也当作需要八个电子的原子。',
            hints: ['三根单键共占三个电子对。', '从总价电子数中扣去成键所用的 6 个，余数再除以 2。'],
            why: tex`共享的六个电子已满足三个氢原子的需要。剩余两个电子在氧上，组成一对孤电子。`,
          },
          choice(
            '中心 O 的杂化方式与离子的空间结构是哪一组？',
            [
              [tex`$\mathrm{sp}^3$，三角锥形`, '三个 O—H 键加一对孤电子，共四个电子域。'],
              [tex`$\mathrm{sp}^2$，平面三角形`, '只数 O—H 键会漏掉氧原子上的孤电子对。'],
              [tex`$\mathrm{sp}^3$，正四面体形`, '四个方向中只有三个方向有氢原子。另一个方向是孤电子对。'],
            ],
            [
              '先把成键方向和孤电子对数相加。',
              '四个方向按四面体分布。标出三个氢原子形成的平面，再看氧是否在这个平面内。',
            ],
            tex`中心 O 周围共四个电子域，按 $\mathrm{sp}^3$ 杂化处理。三个氢形成底面，氧在底面之外，空间结构为三角锥形。`
          ),
        ]
      ),
    }
  }

  {
    // A molecular graph drives both the structural drawing and the
    // counters. Its edges count sigma bonds; multiplicity above one
    // gives pi bonds for these localized, open-chain structures.
    function structure() {
      const atoms = [],
        links = []
      function add(symbol, x, y, from, order = 1) {
        const id = atoms.push({ symbol, x, y }) - 1
        if (from !== undefined) links.push([from, id, order])
        return id
      }
      return { atoms, links, add }
    }
    function drawGraph(m, { dark = false, focus = -1, highlight = '', hideH = false } = {}) {
      const { atoms, links } = m
      const hidden = (id) => hideH && atoms[id].symbol === 'H'
      const plain = dark ? '#d0ece9' : edge
      const sticks = links
        .map(([i, j, n]) => {
          if (hidden(i) || hidden(j)) return ''
          const a = atoms[i],
            b = atoms[j]
          const hydrogen = [a.symbol, b.symbol].includes('H')
          const theta = Math.atan2(b.y - a.y, b.x - a.x)
          const stroke = rep(n, (k) => {
            const pi = n === 3 ? k !== 1 : k > 0
            const emph =
              (highlight === 'hydrogen' && hydrogen) ||
              (highlight === 'pi' && pi) ||
              (highlight === 'sigma' && !pi)
            const offset = 5.5 * (k - (n - 1) / 2)
            const dx = -Math.sin(theta) * offset,
              dy = Math.cos(theta) * offset
            return l(
              a.x + dx,
              a.y + dy,
              b.x + dx,
              b.y + dy,
              emph ? brick : plain,
              emph ? 3.1 : n === 1 ? 2.8 : 2.1
            )
          })
          return islandInk.group(stroke, 'data-edge="' + i + ' ' + j + '" data-order="' + n + '"')
        })
        .join('')
      const dots = atoms
        .map(({ symbol, x, y }, i) =>
          hidden(i)
            ? ''
            : islandInk.group(
                (i === focus ? o(x, y, 20, 'none', dark ? sun : brick, 2.4) : '') +
                  atom(x, y, symbol, symbol === 'H' ? 10 : 14),
                'data-node="' + i + '" data-element="' + symbol + '"'
              )
        )
        .join('')
      return sticks + dots
    }
    const leftGroups = ['H₃C—', 'H₂C=CH—', 'HC≡C—']
    const rightGroups = ['—CH₃', '—CH=CH₂', '—CH₂CH₃']
    const topGroups = ['—F', '—OH', '—CH₃']
    const branch = (m, parent, side, name) => {
      const x1 = 180 + side * 61,
        x2 = 180 + side * 119,
        x3 = 180 + side * 154
      const a = m.add('C', x1, 119, parent)
      if (name === 'methyl') {
        m.add('H', x1, 74, a)
        m.add('H', x1, 165, a)
        m.add('H', x2, 119, a)
        return
      }
      const b = m.add('C', x2, 119, a, name === 'vinyl' ? 2 : name === 'ethynyl' ? 3 : 1)
      if (name === 'vinyl') {
        m.add('H', x1, 165, a)
        m.add('H', x3, 84, b)
        m.add('H', x3, 154, b)
      } else {
        m.add('H', x3, 119, b)
        if (name === 'ethyl') {
          for (const [id, x] of [
            [a, x1],
            [b, x2],
          ]) {
            m.add('H', x, 74, id)
            m.add('H', x, 165, id)
          }
        }
      }
    }
    function candidate([l, r, u]) {
      const m = structure()
      const center = m.add('C', 180, 119)
      const left = ['methyl', 'vinyl', 'ethynyl'][l],
        right = ['methyl', 'vinyl', 'ethyl'][r]
      const top = ['F', 'OH', 'methyl'][u]
      m.add('H', 180, 179, center)
      const above = m.add(['F', 'O', 'C'][u], 180, 66, center)
      if (u) m.add('H', 213, 43, above)
      if (u === 2) {
        m.add('H', 180, 29, above)
        m.add('H', 147, 43, above)
      }
      branch(m, center, -1, left)
      branch(m, center, 1, right)
      const sigma = m.links.length,
        pi = m.links.reduce((s, [, , n]) => s + n - 1, 0)
      const count = (n) => m.links.filter((a) => a[2] === n).length
      return {
        m,
        sigma,
        pi,
        hydrogen: m.atoms.filter((a) => a.symbol === 'H').length,
        doubles: count(2),
        triples: count(3),
        different: new Set(['H', left, right, top]).size === 4,
      }
    }
    function worktop(v, done) {
      const { m } = candidate(v)
      return card(
        '中央的碳连接氢和三个基团。左、右、上分别是 ' +
          leftGroups[v[0]] +
          '、' +
          rightGroups[v[1]] +
          '、' +
          topGroups[v[2]] +
          '。图中已补出所有氢原子。',
        scope(3, 5, 354, 194) +
          crisp(
            rep(4, (j) =>
              rep(3, (k) => {
                const x = (j % 2 ? 303 : 27) + 10 * k,
                  y = j > 1 ? 182 : 22
                return r(x, y, 7, 3, done ? mint : '#82a9a7')
              })
            )
          ) +
          drawGraph(m, { dark: true, focus: 0 }) +
          label(
            180,
            222,
            done ? '四种基团不同，中心碳符合手性碳条件' : '金圈标出待判的碳，所有 H 均已画出',
            pine,
            14
          ) +
          label(180, 245, '平面结构式只表示连接关系和键数', edge, 14),
        258
      )
    }
    function overlap(_, done) {
      // Side projections of constructive overlap. Different colours on
      // opposite lobes denote opposite phases, not opposite charges.
      const lobe = (x, y, rx, ry, c) => islandInk.tint(0.68, islandInk.ellipse(x, y, rx, ry, c, ink))
      const a = 65,
        b = 115,
        z = 247,
        w = 293
      const lobes = (x) =>
        g(
          x,
          97,
          islandInk.tint(
            0.68,
            p('M0 0C-6 -11 -32 -22 -28 -42C-23 -68 23 -68 28 -42C32 -22 6 -11 0 0Z', ink, 1.7, mint) +
              p('M0 0C-6 11 -32 22 -28 42C-23 68 23 68 28 42C32 22 6 11 0 0Z', ink, 1.7, '#d2b5f2')
          )
        )
      return card(
        '左图的两个轨道沿水平核间轴相向重叠，右图是一对平行 p 轨道，沿核间轴两侧重叠。',
        label(90, 23, 'σ 键') +
          label(270, 23, 'π 键') +
          islandInk.split(180, 13, 161) +
          lobe(a + 12, 97, 34, 20, mint) +
          lobe(b - 12, 97, 34, 20, mint) +
          lobes(z) +
          lobes(w) +
          rep(2, (j) => l(20 + 180 * j, 97, 160 + 180 * j, 97, edge, 1.5, '4 3')) +
          [a, b, z, w].map((x) => o(x, 97, 5, ivory, ink, 1.8)).join('') +
          label(90, 181, '沿轴相向重叠', pine, 14) +
          label(270, 181, '平行轨道侧向重叠', pine, 14) +
          label(
            180,
            210,
            done ? 'p 轨道转到互相垂直，侧向重叠被破坏' : '小圆点为原子核，水平虚线为核间轴',
            edge,
            14
          ),
        224
      )
    }
    function twins(_, done) {
      return card(
        '中央碳原子连接 H、OH、H₂C=CH— 和 —CH=CH₂，横向键线连到两个 CH 上。',
        label(180, 22, '比较中心碳左右连接的基团') +
          l(96, 111, 260, 111, edge, 2.4) +
          l(180, 60, 180, 158, edge, 2.4) +
          atom(180, 111, 'C', 15) +
          atom(180, 158, 'H', 11) +
          islandInk.label(180, 62, 'OH', ink, 16) +
          (done ? r(18, 94, 99, 32, warm) + r(244, 94, 98, 32, warm) : '') +
          label(67, 116, 'H₂C=CH', ink, 17) +
          label(293, 116, 'CH=CH₂', ink, 17) +
          label(180, 203, done ? '两边从连接点向外读，都是 —CH=CH₂' : '从中心碳向两边读', pine, 15),
        217
      )
    }

    function aldehyde(i, done) {
      const m = structure()
      const a = m.add('C', 65, 126),
        b = m.add('C', 143, 126, a, 2),
        c = m.add('C', 221, 126, b)
      m.add('O', 297, 126, c, 2)
      m.add('H', 29, 83, a)
      m.add('H', 29, 168, a)
      m.add('H', 143, 71, b)
      m.add('H', 221, 71, c)
      return card(
        '丙烯醛的结构简式为 CH₂=CH—CHO。下方展开碳氧骨架，醛基中碳和氧以双键相连。',
        label(180, 24, 'CH₂=CH—CHO　结构式') +
          drawGraph(m, {
            hideH: i === 0 && !done,
            highlight: i === 0 ? 'hydrogen' : i === 1 ? 'sigma' : done ? 'pi' : '',
          }) +
          label(
            180,
            205,
            i === 0
              ? done
                ? '红色连线连接四个氢原子'
                : '下图省去了与碳相连的所有 H'
              : i === 1
                ? done
                  ? '4 个 C—H，另有 3 对非氢原子相连'
                  : '红线按相连原子对计数'
                : done
                  ? '两处双键，各有一个 π 键'
                  : '双键多出来的那部分计入哪一类？',
            pine,
            14
          ),
        220
      )
    }
    function diol(i, done) {
      const m = structure()
      const a = m.add('C', 72, 120),
        b = m.add('C', 151, 120, a),
        c = m.add('C', 230, 120, b),
        d = m.add('C', 289, 120, c, 3)
      const first = m.add('O', 72, 65, a),
        second = m.add('O', 151, 65, b)
      m.add('H', 32, 65, first)
      m.add('H', 191, 65, second)
      m.add('H', 27, 120, a)
      m.add('H', 72, 174, a)
      m.add('H', 151, 174, b)
      m.add('H', 334, 120, d)
      return card(
        '结构简式 HOCH₂CH(OH)C≡CH。四个碳从左到右依次编号，羟基分别位于第一和第二个碳上。',
        label(180, 23, 'HOCH₂CH(OH)C≡CH') +
          drawGraph(m, {
            highlight: i === 0 && done ? 'pi' : i === 1 ? 'hydrogen' : '',
            focus: i === 2 && done ? b : -1,
          }) +
          label(
            180,
            215,
            i === 0
              ? done
                ? '三键含两个 π 键'
                : '先数多重键里的 π 键'
              : i === 1
                ? done
                  ? '含氢的连接 6 个，其余连接 5 个'
                  : '羟基中的 H 也要计入'
                : done
                  ? '圈出的碳连接着四种不同的基团'
                  : '沿碳链逐个检查手性碳',
            pine,
            14
          ),
        230
      )
    }

    islandMissions['C14-2'] = {
      title: '分子拼装架',
      crew: 'tower',
      brief: '按指定键数组装分子，检验中心碳的四个基团',
      intro: '拆开的分子模型混进了两套相似零件。两种装法的键数会一样，只有一种能在中央留下一个手性碳。',
      observe: lesson(
        '沿着核间轴转动',
        tex`双键含一个 $\sigma$ 键和一个 $\pi$ 键。前者沿核间轴重叠，后者来自两条平行的 $p$ 轨道在轴的两侧重叠。颜色只用于区别轨道的相位。`,
        overlap,
        [
          choice(
            '假想右端轨道绕水平核间轴转过 90°，左端保持原状。哪种重叠会被破坏？',
            [
              [tex`$\pi$ 键的侧向重叠`, '原来平行的两个 p 轨道转到互相垂直，不能维持原来的侧向重叠。'],
              [tex`$\sigma$ 键的相向重叠`, '沿核间轴转动时，圆柱对称的轴向重叠仍可保留。'],
              ['两种重叠都能完整保留', '核间距离没有改变，但两条 p 轨道的相对取向变了。'],
            ],
            [
              '观察右图的两组叶瓣分别在核间轴的哪两侧。',
              '绕水平轴转动右端，原本向上的叶瓣会转到纸面之外，不再与左端的叶瓣平行。',
            ],
            tex`形成 $\pi$ 键需要侧向重叠，绕轴转动会破坏它。轴向的 $\sigma$ 键可保持。正是这种差别限制了碳碳双键的自由旋转。`
          ),
        ]
      ),
      operate: device(
        '拼出指定的手性碳',
        tex`中央碳已连一个 H，其余三个基团由你安装。相连的每对原子有一个 $\sigma$ 键，双键和三键还分别含一个、两个 $\pi$ 键。手性碳必须连四种不同基团。`,
        {
          goal: tex`让整个分子含 $13$ 个 $\sigma$ 键和 $2$ 个 $\pi$ 键，且金圈中的碳是手性碳。`,
          controls: [
            { name: '左边接入', labels: leftGroups },
            { name: '右边接入', labels: rightGroups },
            { name: '上方接入', labels: topGroups },
          ],
          picture: worktop,
          meters: (v) => {
            const model = candidate(v)
            return [
              ['原子总数', model.m.atoms.length + ' 个'],
              ['其中 H', model.hydrogen + ' 个'],
              ['双键', model.doubles + ' 个'],
              ['三键', model.triples + ' 个'],
            ]
          },
          check: (v) => {
            const model = candidate(v)
            if (model.pi !== 2)
              return model.pi < 2
                ? '侧向重叠形成的键还不够。一个双键贡献一个 π 键，一个三键能贡献几个？'
                : 'π 键多了。试把一端的多重键换成单键。'
            if (model.sigma !== 13)
              return model.sigma < 13
                ? 'π 键总数符合，原子之间的连接还少了些。试接入较长的基团，别漏掉与 H 相连的键。'
                : 'π 键总数合适，但相连的原子对太多。试减去一些只用单键连接的原子。'
            if (!model.different) return '两类键数都合适。请从中心向左右各读一遍，两侧的基团真的不同吗？'
            return true
          },
          hints: [
            '先让多重键合计贡献两个 π 键。可以有一个三键，也可以有两个双键。',
            '图中是连通的无环分子。每接入一个新原子增加一个 σ 键，所以有 13 个 σ 键时原子总数为 14。',
            '两端若都是乙烯基，中心碳会连着两个相同的基团。试把两个 π 键集中在同一端，再保持总原子数不变。',
          ],
          pass: '左接乙炔基，右接乙基，上接羟基。中央碳还连着 H，四种基团不同。14 个原子共有 13 个 σ 键，一个三键另含 2 个 π 键。',
          submit: '检验分子结构',
        }
      ),
      discover: lesson(
        '左右两段写法相反',
        '有一份候选结构满足键数要求。中央碳用四条单键连着四个基团，判断手性还缺最后一次比较。',
        twins,
        [
          choice(
            '为什么图中中央碳不能作为手性碳？',
            [
              ['左右从连接点开始读都是乙烯基', '直接连接的都是 CH，下一层都是与它双键相连的 CH₂，两边相同。'],
              [
                '只要与两个碳原子相连就不可能有手性',
                '直接相连的原子相同，还可能继续连着不同原子。要沿支链向外比较。',
              ],
              [
                '其他位置有双键，整分子就不能有手性碳',
                '是否有双键和这个饱和碳的四个基团是否不同，是两项不同的检查。',
              ],
            ],
            [
              '从中央碳开始向外读，先比较左右第一个碳各带几个 H。',
              '顺着双键再向外读一层，比较两端是否都是 CH₂。',
            ],
            tex`左右两个基团都能写成 $\ce{-CH=CH2}$。改变书写方向不会改变连接关系。中央碳所连的 H、羟基、乙烯基中有一组重复。`
          ),
        ]
      ),
      derive: lesson(
        '把结构简式展开',
        tex`丙烯醛为 $\ce{CH2=CH-CHO}$。醛基中的碳与氧以双键连接。图中键线只表示连接关系。`,
        aldehyde,
        [
          {
            prompt: '整个分子共有几个氢原子？',
            answer: 4,
            unit: '个',
            decimals: 0,
            feedback: '检查末端醛基。末端碳除了氧和相邻碳，还连着一个氢。',
            hints: [
              '按碳原子从左到右逐个补足四条价键。',
              '前两个碳各有 2 个、1 个 H，末端的 —CHO 也有一个 H。',
            ],
            why: '从左到右与碳相连的氢原子数依次为 2、1、1，共有 4 个。每个氢原子只形成一根单键。',
          },
          {
            prompt: tex`每个丙烯醛分子中有几个 $\sigma$ 键？`,
            answer: 7,
            unit: '个',
            decimals: 0,
            feedback: '不要把双键中的两条线都算作 σ 键。先数与 H 相连的，再数其余相邻原子对。',
            hints: [
              '相连的一对原子贡献一个 σ 键。',
              '除了四根 C—H 键，还有两对相邻的碳原子和一对相连的碳氧原子。',
            ],
            why: tex`四个 $\ce{C-H}$ 键、两处碳碳连接和一处碳氧连接，各贡献一个 $\sigma$ 键，共 $4+2+1=7$ 个。`,
          },
          {
            prompt: tex`每个分子中有几个 $\pi$ 键？`,
            answer: 2,
            unit: '个',
            decimals: 0,
            feedback: '羰基和碳碳双键都要检查。每处双键只有一部分属于 π 键。',
            hints: ['在图中圈出所有多重键，不限于两个碳之间的键。', '碳碳双键和碳氧双键都各含一个 π 键。'],
            why: tex`$\ce{C=C}$ 和 $\ce{C=O}$ 各贡献一个 $\pi$ 键，共有 2 个。轴线上下两部分的侧向重叠合在一起算一个 $\pi$ 键。`,
          },
        ]
      ),
      guide: lesson(
        '带两个羟基的炔烃衍生物',
        tex`分子结构简式为 $\ce{HOCH2CH(OH)C#CH}$。从左往右给四个碳编号，判断键的类型和手性。`,
        diol,
        [
          {
            prompt: tex`每个分子有几个 $\pi$ 键？`,
            answer: 2,
            unit: '个',
            decimals: 0,
            feedback: '三条平行键线中，沿核间轴形成的那部分是 σ 键。',
            hints: [
              '先找到分子中唯一的多重键。',
              '碳碳三键含一个 σ 键，其余两部分来自互相垂直的两组侧向重叠。',
            ],
            why: tex`唯一的多重键是 $\ce{C#C}$。它包含一个 $\sigma$ 键和两个 $\pi$ 键。`,
          },
          {
            prompt: tex`每个分子有几个 $\sigma$ 键？`,
            answer: 11,
            unit: '个',
            decimals: 0,
            feedback: '检查两个 O—H 是否都算入了。相邻碳之间即使是三键，也只贡献一个 σ 键。',
            hints: [
              '先数氢原子总数，再数非氢原子之间相连的对数。',
              '四个 C 与两个 O 以五处连接排成无环骨架。还要加上全部六个 H 的连接。',
            ],
            why: tex`有 4 个 $\ce{C-H}$、2 个 $\ce{O-H}$、3 处碳碳连接、2 处碳氧连接。$\sigma$ 键总数为 $4+2+3+2=11$。`,
          },
          choice(
            '从左到右，哪些碳是手性碳？',
            [
              ['只有第 2 个', '它连接 H、羟基、羟甲基和乙炔基，这四种基团都不同。'],
              ['第 1 和第 2 个', '第 1 个碳上有两个氢，出现了重复基团。'],
              ['没有', '第 2 个碳左右直接相连的虽都是碳，但一个接氧和氢，另一个参与碳碳三键。'],
            ],
            [
              '先排除参与三键的碳，再逐个检查剩余的饱和碳。',
              '把第 2 个碳连着的两个含碳基团分别写成 —CH₂OH 和 —C≡CH。',
            ],
            tex`第 1 个碳有两个 H。第 3、4 个碳都参与三键。第 2 个碳连接 $\ce{H}$、$\ce{-OH}$、$\ce{-CH2OH}$、$\ce{-C#CH}$，是唯一的手性碳。`
          ),
        ]
      ),
    }
  }

  {
    const samples = ['CO₂', 'CH₃CN', 'CH₃OH', 'HC≡CH']
    const contacts = ['O', 'N', 'O', 'H']
    const x = 186,
      y = 106
    const offsets = [-28, 0, 28],
      turns = [-35, 0, 35]
    // Angles are calculated from the actual O, marked H and X positions.
    // The construction ray follows O-H. It does not indicate a chemical
    // interaction when a proposed acceptor is unsuitable.
    function fit([index, row, rotation]) {
      const u = 74,
        v = y + offsets[row],
        theta = turns[rotation]
      const [a, b] = islandInk.xy(u, v, 32, theta)
      const other = islandInk.xy(u, v, 32, theta + 104.5)
      const dx = x - a,
        dy = y - b
      const cos = ((u - a) * dx + (v - b) * dy) / (32 * Math.hypot(dx, dy))
      const angle = (Math.acos(Math.max(-1, Math.min(1, cos))) * 180) / Math.PI
      return { u, v, a, b, other, angle, theta, index }
    }
    const link = (x, y, u, v, n = 1, dark = false) =>
      inkBonds.bond(x, y, u, v, n, dark ? '#d7ede8' : edge, 5.5, n === 1 ? 2.9 : 2)
    function target(k) {
      if (k === 0)
        return (
          link(x, y, 240, y, 2, true) +
          link(240, y, 294, y, 2, true) +
          atom(x, y, 'O', 14) +
          atom(240, y, 'C', 14) +
          atom(294, y, 'O', 14)
        )
      if (k === 1)
        return (
          link(x, y, 234, y, 3, true) +
          link(234, y, 287, y, 1, true) +
          atom(x, y, 'N', 14) +
          atom(234, y, 'C', 14) +
          glassLabel(293, y + 3, 53, 'CH₃')
        )
      if (k === 2)
        return (
          link(x, y, 264, y, 1, true) +
          link(x, y, 173, 66, 1, true) +
          atom(x, y, 'O', 14) +
          atom(173, 66, 'H', 11) +
          glassLabel(276, y + 3, 53, 'CH₃')
        )
      return (
        link(x, y, 228, y, 1, true) +
        link(228, y, 277, y, 3, true) +
        link(277, y, 322, y, 1, true) +
        atom(x, y, 'H', 11) +
        atom(228, y, 'C', 14) +
        atom(277, y, 'C', 14) +
        atom(322, y, 'H', 11)
      )
    }
    function platform(v, done) {
      const { u, v: height, a, b, other, angle, theta, index } = fit(v)
      const mark = contacts[index]
      const plane =
        scope(4, 5, 352, 191) +
        label(74, 36, '水分子', '#def5e9') +
        label(263, 36, samples[index], '#def5e9') +
        crisp(
          rep(3, (k) => r(20, y + offsets[k] - 4, k === v[1] ? 16 : 10, 7, k === v[1] ? sun : '#679094'))
        ) +
        link(u, height, a, b, 1, true) +
        link(u, height, ...other, 1, true) +
        (done
          ? l(a, b, x, y, '#94f3c7', 3, '3 5')
          : arrow(a, b, ...islandInk.xy(a, b, 43, theta), '#f1da95', 1.9, 7)) +
        atom(u, height, 'O', 14) +
        atom(a, b, 'H', 10) +
        atom(...other, 'H', 10) +
        o(a, b, 14, 'none', sun, 2.1) +
        target(index) +
        crisp(
          rep(4, (j) => {
            const left = j % 2 === 0,
              top = j < 2
            const cx = left ? x - 19 : x + 17,
              cy = top ? y - 19 : y + 17
            return r(cx - (left ? 0 : 6), cy, 8, 2, mint) + r(cx, cy - (top ? 0 : 6), 2, 8, mint)
          })
        )
      return card(
        '水分子中的一个 H 被黄圈标记。右边的候选分子是 ' +
          samples[index] +
          '，方框标记 ' +
          mark +
          ' 原子。O、H、方框原子夹角约 ' +
          angle.toFixed(1) +
          '°。',
        plane +
          label(
            180,
            218,
            done ? '点线示意水与乙腈间的 O—H···N 氢键' : '金圈是供氢的 H，绿框标出目标原子 X',
            pine,
            14
          ) +
          label(180, 242, done ? '乙腈用 N 上的孤电子对接受氢键' : '箭头沿 O—H 延伸，只作瞄准用', edge, 14),
        255
      )
    }
    function cancel(_, done) {
      return card(
        '中心原子 X 与两个 Y 构成两个相同的极性键。甲的夹角 180°，乙的夹角 120°。箭头从 X 指向两个 Y。',
        label(180, 23, '箭头表示共用电子偏向 Y 的方向', edge, 14) +
          rep(2, (k) => {
            const cx = 90 + k * 180,
              cy = 88
            const ends = k ? [30, 150] : [0, 180]
            return (
              ends
                .map((turn) => {
                  const at = (radius) => islandInk.xy(cx, cy, radius, turn)
                  return arrow(...at(14), ...at(48), blue, 2.6, 9) + atom(...at(63), 'Y', 13)
                })
                .join('') +
              atom(cx, cy, 'X', 14) +
              label(cx, 162, k ? '乙　120°' : '甲　180°') +
              (done ? label(cx, 195, k ? '留下向下的分量' : '两支相互抵消', pine, 14) : '')
            )
          }) +
          islandInk.split(180, 43, 127) +
          (done ? arrow(270, 104, 270, 139, brick, 2.6, 8) : ''),
        done ? 209 : 181
      )
    }
    function receiver(_, done) {
      return card(
        '上图水的 O—H 指向乙腈中的 N，示意氢键。下图用另一分子乙腈的 C—H 对准该 N。',
        label(180, 23, '两次都让标出的 H 朝向 N') +
          rep(2, (j) => {
            const cy = j ? 149 : 73
            return (
              (j
                ? label(66, cy + 5, 'N≡C—CH₂')
                : l(93, cy, 82, cy + 42, edge, 2.6) + atom(82, cy + 42, 'H', 10) + atom(93, cy, 'O', 13)) +
              l(j ? 102 : 106, cy, 125, cy, edge, 2.6) +
              atom(138, cy, 'H', 11) +
              (j ? label(179, cy + 5, done ? '×' : '？', brick, 19) : l(152, cy, 207, cy, teal, 2.6, '3 5')) +
              inkBonds.bond(220, cy, 267, cy, 3, edge, 4, 1.9) +
              l(267, cy, 300, cy, edge, 2.6) +
              atom(220, cy, 'N', 13) +
              atom(267, cy, 'C', 13) +
              label(316, cy + 5, 'CH₃', ink, 16)
            )
          }) +
          label(
            180,
            202,
            done ? '乙腈只有 C—H，缺少常规氢键供体' : '结构简式只表示原子的连接和相对位置',
            pine,
            14
          ),
        217
      )
    }
    function resultant(i, done) {
      const changed = i === 2
      const left = changed ? 117 : 116,
        centerY = 117
      const show = i > 0 || done
      const angle = [30, 150, -90]
      const lengths = [1, 1, changed ? 0.7 : 1]
      return card(
        '理想平面模型。三个成键方向两两相隔 120°。下方两支箭头等长，上方一支长为 ' + lengths[2] + '。',
        angle
          .map((theta, k) => {
            const at = (n) => islandInk.xy(left, centerY, n, theta)
            return (
              l(...at(5), ...at(81), line, 2) +
              arrow(...at(0), ...at(54 * lengths[k]), k === 2 ? brick : blue, 2.5, 9) +
              atom(...at(81), k === 2 && changed ? 'Cl' : 'F', 15)
            )
          })
          .join('') +
          (show ? arrow(left, centerY, left, centerY + 54, teal, 2.8, 9) : '') +
          o(left, centerY, 5, ink, 'none', 0) +
          label(278, 34, changed ? 'BF₂Cl 模型' : 'BF₃ 模型', edge) +
          label(278, 67, '每个夹角 120°', edge, 14) +
          label(278, 100, '蓝箭头各 1.00', blue, 14) +
          label(278, 132, '红箭头 ' + (changed ? '0.70' : '1.00'), brick, 14) +
          label(278, 167, show ? '绿色为蓝色合量' : '求两支蓝色合量', pine, 14) +
          label(
            180,
            210,
            i === 0 && !done
              ? '三支箭头均从中心 B 出发'
              : i === 0
                ? '向下的分量相加，水平的分量抵消'
                : i === 1
                  ? done
                    ? '红、绿等长反向，合量为零'
                    : '还要合成红色与绿色箭头'
                  : done
                    ? '合量为 0.30，方向向下'
                    : '只把向上的红色箭头缩短',
            pine,
            14
          ),
        225
      )
    }
    function boiling(i, done) {
      const solution = i === 2 || (i === 1 && done)
      return card(
        '甲为丙酮 CH₃COCH₃，乙为 1-丙醇 CH₃CH₂CH₂OH。常压沸点约为 56 和 97 摄氏度，顺序待定。',
        label(39, 48, '甲') +
          label(39, 123, '乙') +
          label(191, 48, 'CH₃—C—CH₃', ink, 17) +
          inkBonds.bond(191, 55, 191, 74, 2, edge, 5, 2.1) +
          label(191, 91, 'O', brick, 17) +
          (i || done ? r(251, 104, 59, 26, warm) : '') +
          label(192, 123, 'CH₃—CH₂—CH₂—O—H', ink, 17) +
          readings(
            150,
            [
              ['常压沸点', '甲', '乙'],
              ['°C', solution ? '56' : '？', solution ? '97' : '？'],
            ],
            [140, 92, 92],
            (row, col) => solution && row && col === 2,
            29
          ) +
          label(
            180,
            234,
            i === 2 && done ? '氢键信息不足以判定给出质子的难易' : '两种分子的相对分子质量分别约为 58、60',
            edge,
            14
          ),
        247
      )
    }

    islandMissions['C14-3'] = {
      title: '凝露观测窗',
      crew: 'flight',
      brief: '辨认氢键受体，转动水分子让供氢方向对准它',
      intro:
        '观测窗保留了一幅水分子靠近极性小分子的图像。选出能接收氢键、却缺少常规供氢基团的对象，复原当时的取向。',
      observe: lesson(
        '两根极性键能否相互抵消',
        '本题只看两个相同的极性键。用等长箭头表示每个键中电子的偏向。判断整个分子有无极性时，还要把方向合起来看。',
        cancel,
        [
          choice(
            '甲、乙两个模型中，哪一个的两支箭头能够完全抵消？',
            [
              ['只有甲', '甲中的两支箭头等长且反向。乙的两支箭头都有向下的分量。'],
              ['只有乙', '乙的左右分量相互抵消了。再检查与水平方向垂直的分量。'],
              ['甲、乙都能', '两支箭头等长还不够。完全抵消还要满足方向相反。'],
            ],
            [
              '从同一个起点画出两支表示电子偏向的箭头。',
              '一支向左一支向右，夹角为 180° 时才能让两个等长箭头的合量为零。',
            ],
            '即使每一根键都有极性，分子的总偶极也可能为零。甲的两支箭头完全抵消，乙仍有向下的合量。'
          ),
        ]
      ),
      operate: device(
        '对准受体的孤电子对',
        '按高中常见氢键模型，供体要有与 N、O 或 F 相连的 H，受体要有合适的孤电子对。这里用水提供 H，分子结构决定受体是否合适，角度只用于校准理想取向。',
        {
          goal: '选出整体有极性、能接受氢键但自身缺少常规供氢基团的分子。调节水的位置和取向，让 O—H···X 夹角为 180°。',
          controls: [
            { name: '候选分子', labels: samples },
            { name: '水分子的位置', labels: ['上方', '中间', '下方'] },
            { name: '标记的 O—H 朝向', labels: ['向上偏 35°', '水平向右', '向下偏 35°'] },
          ],
          picture: platform,
          meters: (v) => {
            const s = fit(v)
            return [
              ['绿框原子 X', contacts[s.index]],
              ['O—H···X 夹角', s.angle.toFixed(1) + '°'],
            ]
          },
          check: (v) => {
            const { angle, index } = fit(v)
            if (index === 0) return '二氧化碳有两个极性键，但两端相同且方向相反，整个分子不符合极性要求。'
            if (index === 3) return '乙炔两端对称，绿框里的氢原子也没有可用于接受氢键的孤电子对。'
            if (index === 2) return '甲醇的氧能接受氢键。再看它与氢的连接，甲醇本身是否也能提供氢键中的 H？'
            if (angle < 179.99)
              return '受体选对了。让箭头的延长线穿过绿框原子的中心，比较旋转和上下移动后的角度读数。'
            return true
          },
          hints: [
            '先排查自身有无 O—H 或 N—H。题目要求由水供氢，另一分子自身缺少常规供氢基团。',
            '比较两个末端是否对称。碳氮三键会使电子明显偏向氮，氮上还有一对孤电子。',
            '选定分子后，使水的 O 与绿框原子等高，再把标出的 O—H 沿水平方向摆放。',
          ],
          pass: '乙腈的 N 能用孤电子对接受水提供的氢键，乙腈本身的 H 都与碳相连。图中用 180° 示意有利取向，真实氢键可以偏离直线。',
          submit: '核对观测图',
        }
      ),
      discover: lesson(
        '把供氢的水换成乙腈',
        tex`乙腈 $\ce{CH3CN}$ 是极性分子，氮原子带有孤电子对。把水换成第二个乙腈分子，仍让一个 H 朝向原来的 N。只考虑常见的 $\ce{N-H}$、$\ce{O-H}$、$\ce{F-H}$ 型供体。`,
        receiver,
        [
          choice(
            '两个乙腈分子能够按本题的供体条件形成同类氢键吗？',
            [
              ['不能，乙腈中的 H 都直接连在碳上', '受体仍然合适，供体条件却失去了。'],
              ['能，两端都是极性分子', '分子间有吸引力不等于满足本题的氢键条件。还要检查供氢基团。'],
              ['能，因为两端都有带孤电子对的 N', '两个受体不能替代一个供体。先找与 N、O 或 F 直接相连的 H。'],
            ],
            [
              '从标记的 H 出发，看与它形成共价键的是哪种元素。',
              '对照上图的 O—H 与下图的 C—H，核对本题明确限定的供体。',
            ],
            '乙腈可以接受水的氢键。两个乙腈分子之间仍有色散力、偶极之间的作用等，但缺少本题列出的常规供氢基团。'
          ),
        ]
      ),
      derive: lesson(
        '三个方向的偏向怎样合成',
        tex`$\ce{BF3}$ 为平面三角形。用从 B 指向 F 的箭头表示每根键的电子偏向，长度都取 1。三支箭头两两成 $120^\circ$。`,
        resultant,
        [
          {
            prompt: '两支蓝色箭头关于竖直线对称，它们的合量长度是多少？',
            answer: 1,
            unit: '',
            decimals: 2,
            feedback: '水平方向的分量相反，竖直向下的分量相同。不要把两支箭头的长度直接相加。',
            hints: [
              '总夹角 120°，每支蓝色箭头与竖直向下方向的夹角是多少？',
              tex`每支蓝色箭头向下的分量是 $1\times\cos60^\circ$。`,
            ],
            why: tex`蓝色箭头的两个水平分量抵消。向下的分量相加，合量长度为 $2\cos60^\circ=1$。`,
          },
          choice(
            '加上竖直向上的红色箭头，能得到哪项判断？',
            [
              ['合量为零，BF₃ 为非极性分子', '绿色箭头代替了两支蓝色箭头的合量，它与红色箭头恰好抵消。'],
              ['合量向上，BF₃ 为极性分子', '红色向上，但蓝色合量向下，先比较二者的长度。'],
              [
                '合量向下，因为有两支向下的箭头',
                '不能只比较箭头的数目。两支斜向下箭头在竖直方向各贡献多少？',
              ],
            ],
            [
              '绿色箭头只代表蓝色合量，不能把绿色和蓝色重复相加。',
              '两支蓝色箭头合起来向下，长度为 1。红色箭头长度也为 1。',
            ],
            tex`三支箭头的合量为零。$\ce{BF3}$ 的每根 $\ce{B-F}$ 键都具有极性，三个相同的成键方向对称分布，分子整体无极性。`
          ),
          {
            prompt: tex`作一个理想化替换。把上方 F 换成 Cl，假设夹角不变，向上的箭头缩短为 $0.70$。三支箭头合量的长度是多少？`,
            answer: 0.3,
            unit: '',
            decimals: 2,
            feedback: '下方两个成键方向及箭头长度都没变，沿用它们的合量。所求为长度，取非负值。',
            hints: ['绿色箭头是两个蓝色箭头的合量，和新的红色箭头相反。', '取 1.00 与 0.70 的差。'],
            why: tex`模型中向下的合量为 $1.00-0.70=0.30$。即使中心仍有三个成键方向，换掉一个外围原子也可能破坏抵消条件。这里的长度是示意值。`,
          },
        ]
      ),
      guide: lesson(
        '给两份液体标出常压沸点',
        '甲是丙酮，乙是 1-丙醇。两者的常压沸点约为 56 ℃ 和 97 ℃，顺序待定。可把相近的分子大小作为比较条件，重点看分子间氢键。',
        boiling,
        [
          choice(
            '哪种纯物质的分子既能提供常规氢键中的 H，又能用氧原子接受氢键？',
            [
              ['只有乙', '乙的羟基兼有 O—H 和氧上的孤电子对。'],
              ['甲和乙都能', '甲有羰基氧，可用作受体。检查甲中有没有与氧直接相连的氢。'],
              ['只有甲', '羰基氧能接受氢键，但丙酮的氢都与碳直接相连。'],
            ],
            ['在两份结构中都找出氧原子。', '分别检查氧上有没有孤电子对，以及氧是否直接连着氢。'],
            '丙酮有羰基氧却没有 O—H。1-丙醇既有氧上的孤电子对，也有 O—H，所以自身分子之间可以形成常规氢键。'
          ),
          {
            prompt: '根据两份候选数据，1-丙醇的常压沸点约为多少摄氏度？',
            answer: 97,
            unit: '℃',
            decimals: 0,
            feedback: '加热汽化主要克服分子之间的吸引。先判断哪份液体的分子之间有较强氢键。',
            hints: [
              '两份液体的相对分子质量接近，重点看分子间作用。',
              '较强的分子间吸引通常需要在更高温度下才能使蒸气压达到外压。',
            ],
            why: '1-丙醇分子之间可形成氢键，对应较高的约 97 ℃。丙酮约为 56 ℃。这些是常压沸点的近似值。',
          },
          choice(
            '下列哪项还能由结构和氢键条件合理推出？',
            [
              ['丙酮的氧可以接受水分子提供的氢键', '水含有 O—H，能提供氢，丙酮中的羰基氧可用作受体。'],
              [
                '丙醇沸点较高，证明它在水中更易电离出 H⁺',
                '沸点反映汽化需要克服的分子间作用，判断酸性还需比较给出质子的能力。',
              ],
              ['汽化使丙醇彻底断开分子内的 O—H 键', '汽化是物态变化。断开分子内的共价键会改变分子结构。'],
            ],
            [
              '把水的 O—H 朝向丙酮中的氧，分别辨认供体和受体。',
              '氢键可以改变分子之间的结合。失去质子及断开分子内的共价键属于另一个问题。',
            ],
            '丙酮虽然缺少常规供氢基团，却能接受水提供的氢键。比较氢键、分析酸性、判断共价键是否断裂，要分别看对应的过程。'
          ),
        ]
      ),
    }
  }

  // Crystal records. Measured distances belong to annotated lines,
  // never to projected sphere diameters in the lattice diagrams.
  const specimen = (x, y, name, color = 'jade', rad = 17) => {
    return ball(x, y, rad, color) + islandInk.label(x, y + 4.8, name, ink, name.length > 3 ? 13.5 : 15)
  }
  function jewelLamp(x, y, lit) {
    return crisp(
      o(x, y, 11, '#a7cecf', ink, 2) +
        o(x, y, 8, lit ? '#16816a' : '#4b6774', ink, 1.1) +
        chip(x - 5, y - 5, 10, 10, lit ? '#89f096' : '#617a84') +
        r(x - 3, y - 5, 6, 3, lit ? '#f9ffb7' : '#bed6d0')
    )
  }

  // A rack may contain different species, a highlighted distance, or a
  // second sheet showing internal positions. No repeated point is counted.
  const cubicNames = ['简单立方', '体心立方', '面心立方']
  const cubicPop = [1, 2, 4]
  const cubicSites = (kind, color = 'azure') => [
    color,
    null,
    kind === 2 ? color : null,
    kind === 1 ? color : null,
  ]
  const rackAt = (cx, cy, a) => inkCrystal.layout(cx - a * 0.705, cy + a * 0.635, a)
  function cubicFrame(cx, cy, a, types, opts = {}) {
    const { at, rack, atoms } = rackAt(cx, cy, a)
    const put = (u, v) => opts.draw?.(u, v) || ''
    return islandInk.group(
      rack + put(at, a) + atoms(types, { radius: opts.radius ?? 0.074 * a, hide: opts.hide ?? false }),
      'data-cell-edge="' + a + '"'
    )
  }
  function gaugeRow(x, y, columns, rows, h, slots, color) {
    const n = rows * columns,
      step = 144 / columns
    return islandInk.group(
      crisp(
        rep(n, (j) => {
          const u = x + step * (j % columns),
            v = y + Math.floor(j / columns) * h
          const c = j < slots ? color : '#344854'
          return (
            r(u, v, step - 1.6, h - 1.5, c) +
            r(u + 0.7, v + 0.5, step - 3, Math.min(2, h * 0.25), j < slots ? ivory : '#5e7781')
          )
        })
      ),
      'data-active="' + slots + '" data-slots="' + n + '"'
    )
  }

  {
    const materials = ['银', '溴化钾', '碘']
    const states = ['固态', '熔融态']
    // The arrows indicate drift under a short applied field. The much
    // faster thermal motions and electrode reactions are outside the model.
    function carriers([kind, melt, wire]) {
      const field = [0, -1, 1][wire]
      const electron = kind === 0 ? -field : 0
      const positive = kind === 1 && melt ? field : 0
      return {
        kind,
        melt,
        wire,
        field,
        electron,
        positive,
        negative: -positive,
        lit: !!(electron || positive),
      }
    }
    const motion = (x, y, v, color) => (v ? arrow(x - v * 13, y, x + v * 13, y, color, 2.6, 8.6) : '')
    function plate(left, y, polarity) {
      const x = left ? 29 : 331
      const scheme = polarity > 0 ? 'clay' : polarity < 0 ? 'azure' : 'slate'
      return (
        panel(x - 16, y - 68, 32, 137, scheme, 4) +
        crisp(
          r(x - 20, y - 55, 40, 111, ink) +
            r(x - 18, y - 53, 36, 107, '#194155') +
            rep(6, (k) => r(x - 13, y - 48 + 18 * k, 26, 3, '#356178'))
        ) +
        label(
          x,
          y + 6,
          polarity > 0 ? '＋' : polarity < 0 ? '−' : '断',
          polarity > 0 ? '#ffe399' : '#c7edfc',
          19
        )
      )
    }
    function sample(v, done) {
      const m = carriers(v)
      const ions = m.kind === 1,
        metal = m.kind === 0
      const drift = m.lit ? '灯亮' : '灯灭'
      const wires = m.wire ? (m.field === 1 ? '电场向右' : '电场向左') : '断开电源'
      const actual = [
        '银中 ＋ 表示正离子实，e⁻ 表示离域电子',
        'K⁺ 为钾离子，Br⁻ 为溴离子',
        '碘分子整体不带电',
      ][m.kind]
      const seen =
        m.field === 0
          ? '未加电场'
          : metal
            ? '电子向' + (m.electron > 0 ? '右' : '左') + '漂移'
            : m.positive
              ? 'K⁺ 向' + (m.positive > 0 ? '右，Br⁻ 向左' : '左，Br⁻ 向右') + '漂移'
              : '没有检测到定向漂移'
      const body =
        scope(5, 6, 350, 200) +
        plate(true, 121, m.field) +
        plate(false, 121, -m.field) +
        jewelLamp(32, 34, m.lit) +
        label(68, 39, drift, '#d6f7ed', 14) +
        label(168, 39, materials[m.kind] + ' · ' + states[m.melt], '#fff0cb', 15) +
        label(287, 39, wires, '#d9f5f3', 14) +
        (m.field ? arrow(180 - m.field * 78, 56, 180 + m.field * 78, 56, '#f4d877', 2.2, 8) : '') +
        rep(8, (k) => {
          const col = k % 4,
            row = k >> 2,
            plus = m.melt ? [0, 3, 5, 6].includes(k) : (row + col) % 2 === 0
          const x =
            81 +
            66 * col +
            (m.melt ? (m.kind === 2 ? [1, 1, -1, -4, -4, -3, 2, 3] : [3, 8, -9, -3, -2, -10, 8, 4])[k] : 0)
          const y =
            86 +
            63 * row +
            (m.melt ? (m.kind === 2 ? [-7, 7, -6, 0, 4, -9, 8, -1] : [-4, 3, 5, -2, 2, -4, 4, -3])[k] : 0)
          if (metal)
            return (
              specimen(x, y, '＋', 'slate', 15) +
              islandInk.group(
                label(x - 12, y + 33, 'e⁻', '#ffffdf', 15) + motion(x + 13, y + 29, m.electron, mint),
                'data-drift-electron="' + m.electron + '"'
              )
            )
          if (ions)
            return islandInk.group(
              specimen(x, y, plus ? 'K⁺' : 'Br⁻', plus ? 'ochre' : 'azure', plus ? 15 : 17) +
                motion(x, y + 26, plus ? m.positive : m.negative, plus ? '#ffe2a5' : '#90edfa'),
              'data-drift-' + (plus ? 'cation' : 'anion') + '="' + (plus ? m.positive : m.negative) + '"'
            )
          const angle = m.melt ? [75, -25, 16, -79, -19, 51, -38, 7][k] : col % 2 ? 38 : -38
          const a = islandInk.xy(x, y + 8, 15, angle),
            b = islandInk.xy(x, y + 8, 15, angle + 180)
          return (
            l(...a, ...b, '#f4ccee', 3.2) + specimen(...a, 'I', 'iris', 12) + specimen(...b, 'I', 'iris', 12)
          )
        })
      return card(
        materials[m.kind] + '，' + states[m.melt] + '，' + wires + '。' + seen + '。',
        body +
          label(180, 231, done ? 'K⁺ 移向负极，Br⁻ 移向正极' : actual, pine, 14) +
          label(180, 254, '小箭头表示定向漂移，省略热运动', edge, 14),
        267
      )
    }
    function solidView(_, done) {
      return card(
        '一块固态盐中正负离子交替排列。虚框表示固定的晶格位置，施加向右的电场。',
        label(180, 24, '固态盐　电场向右') +
          arrow(96, 42, 264, 42, brick, 2.4, 9) +
          rep(10, (j) => {
            const x = 55 + (j % 5) * 62,
              y = j < 5 ? 88 : 151,
              positive = j % 2 === 0
            const offset = done ? (positive ? 3 : -3) : 0
            return (
              islandInk.dash(x - 24, y - 24, x + 24, y - 24) +
              islandInk.dash(x + 24, y - 24, x + 24, y + 24) +
              islandInk.dash(x + 24, y + 24, x - 24, y + 24) +
              islandInk.dash(x - 24, y + 24, x - 24, y - 24) +
              specimen(x + offset, y, positive ? '＋' : '−', positive ? 'ochre' : 'azure', 16)
            )
          }) +
          label(
            180,
            207,
            done ? '局部位移示意，离子仍留在各自格点附近' : '虚框标记各离子所在的位置',
            edge,
            14
          ),
        222
      )
    }
    function light(_, done) {
      return card(
        '同一电路接入固态银，灯亮。换成熔融的溴化钾，灯也亮。',
        readings(
          18,
          [
            ['试样', '状态', '灯', '主要载流粒子'],
            ['Ag', '固态', '亮', done ? '电子' : '？'],
            ['KBr', '熔融态', '亮', done ? '正、负离子' : '？'],
          ],
          [70, 85, 46, 135],
          (row, col) => done && row > 0 && col === 3,
          34
        ) + label(180, 159, done ? '电流表只能证明有电荷定向移动' : '只凭灯亮能判断谁在移动吗？', pine),
        175
      )
    }
    function network(i, done) {
      const motif = (x, y, s, n) => {
        const outer = s === 'X' ? 'Y' : 'X'
        return (
          rep(n, (k) => {
            const [u, v] = islandInk.xy(x, y, 48, (360 * k) / n - 90)
            return l(x, y, u, v, ink, 2.6) + specimen(u, v, outer, outer === 'X' ? 'jade' : 'ochre', 12)
          }) + specimen(x, y, s, s === 'X' ? 'jade' : 'ochre', 16)
        )
      }
      if (i === 2)
        return card(
          '左边是 X 与 Y 交替连接的共价网络示意，右边是一枚枚双原子分子的晶体。只表示局部连接关系。',
          label(90, 23, 'X₃Y₄ 网络') +
            label(270, 23, 'I₂ 晶体') +
            rep(3, (j) => {
              const theta = 120 * j - 90
              const [x, y] = islandInk.xy(90, 112, 40, theta)
              return (
                l(90, 112, x, y, edge, 2) +
                rep(3, (k) => {
                  const [u, v] = islandInk.xy(x, y, 30, theta + (k - 1) * 60)
                  return l(x, y, u, v, edge, 2) + specimen(u, v, 'Y', 'ochre', 10)
                }) +
                specimen(x, y, 'X', 'jade', 12)
              )
            }) +
            specimen(90, 112, 'Y', 'ochre', 12) +
            rep(4, (j) => {
              const x = j % 2 ? 307 : 233,
                y = j < 2 ? 77 : 145
              return (
                l(x - 11, y - 11, x + 11, y + 11, edge, 3) +
                specimen(x - 11, y - 11, 'I', 'iris', 11) +
                specimen(x + 11, y + 11, 'I', 'iris', 11)
              )
            }) +
            islandInk.split(180, 33, 150) +
            label(
              180,
              210,
              done ? '网络中的原子通过共价键持续相连' : '网络边缘的 Y 还连接图外的 X',
              edge,
              14
            ),
          226
        )
      return card(
        '两种原子的局部连接。每个 X 和四个 Y 以单键相连，每个 Y 连接三个 X。',
        label(180, 22, '共价网络局部　只表示连接关系') +
          motif(91, 97, 'X', 4) +
          motif(269, 97, 'Y', 3) +
          label(91, 186, '从 X 数键', edge) +
          label(269, 186, '从 Y 数键', edge) +
          label(
            180,
            221,
            i
              ? done
                ? '原子个数比 X ∶ Y ＝ 3 ∶ 4'
                : '4 n(X) ＝ 3 n(Y)'
              : done
                ? '每个 X 对应 4 根键，每个 Y 对应 3 根'
                : '每个键的两端各有一个 X 和一个 Y',
            pine,
            14
          ),
        236
      )
    }

    function binding(i, done) {
      return card(
        '同一结构类型的离子晶体。甲乙都是一价离子，丙都是二价离子。最近的异号离子中心间距依次为 300、360、400 pm。',
        readings(
          14,
          [
            ['试样', '阳离子', '阴离子', '间距 / pm'],
            ['甲', '＋1', '−1', 300],
            ['乙', '＋1', '−1', 360],
            ['丙', '＋2', '−2', 400],
          ],
          [68, 80, 80, 106],
          (row, col) => done && (i === 0 ? row === 1 || row === 2 : row === 3) && col > 0,
          30
        ) +
          label(
            180,
            165,
            [
              done ? '甲、乙离子电荷相同，甲间距小' : '先比较甲、乙两组数据',
              done ? '丙与甲的比值 ＝ 4 × 300 ÷ 400 ＝ 3' : '再把丙、甲的电荷乘积和间距同时纳入',
              done ? '晶格结合强弱不足以判断载流粒子迁移能力' : '能否由结合强弱给电导率排序？',
            ][i],
            pine,
            14
          ) +
          label(180, 194, '表中 ＋1、−1 等表示离子的电荷数', edge, 14),
        208
      )
    }

    islandMissions['C15-1'] = {
      title: '盐穴信号槽',
      crew: 'cell',
      brief: '给两支探头同时送去方向相反的离子信号',
      intro:
        '盐穴的电流指示灯已经能亮，两支离子探头却同时没了信号。检查槽里的试样和接线，查清是谁带着电荷在走。',
      observe: lesson(
        '有离子就一定能导电吗',
        '电流来自电荷的定向移动。观察一块理想的离子晶体，假设离子只能在各自晶格位置附近振动，不能跳到其他位置。',
        solidView,
        [
          choice(
            '施加较弱的恒定电场并等待短暂的调整结束，能否测到持续的离子电流？',
            [
              ['不能，离子受束缚，不能持续通过晶体', '局部偏移有限，离子不能长距离迁移。'],
              ['能，图中已有两种带电粒子', '有电荷之外，还要能在电场下持续定向移动。'],
              ['不能，因为正负离子总电荷为零', '熔融盐整体也呈电中性，却能传导电流。应检查离子能否迁移。'],
            ],
            [
              '想象在晶体中画一条截线，持续电流需要什么？',
              '离子若一直留在原来的小框附近，就无法持续从一端移动到另一端。',
            ],
            '电场可使离子在格点附近略有位移。这种有限的调整不能维持电流。多数普通离子晶体在常温下很难导电。'
          ),
        ]
      ),
      operate: device(
        '把离子信号接回两端',
        '比较各纯物质在各自熔点以下和刚熔融时的情况。模型只看短时弱电场下的主要载流粒子，忽略杂质、晶体缺陷和电极反应。银主要靠电子导电。',
        {
          goal: '让阳离子向左漂移、阴离子向右漂移，并点亮指示灯。两路都要来自离子。',
          controls: [
            { name: '试样', labels: ['银 Ag', '溴化钾 KBr', '碘 I₂'] },
            { name: '物态', labels: states },
            { name: '接线', labels: ['断开', '右接正极', '左接正极'] },
          ],
          picture: sample,
          meters: (v) => {
            const m = carriers(v)
            return [
              ['粒子排列', m.melt ? '无固定格点' : '规则排列'],
              ['外加电场', m.field ? (m.field < 0 ? '向左' : '向右') : '无'],
              ['电流指示灯', m.lit ? '亮' : '灭'],
            ]
          },
          check: (v) => {
            const m = carriers(v)
            if (!m.wire) return '电源尚未接通。调好接线，观察颗粒的漂移方向和指示灯。'
            if (m.kind === 0) return '灯亮了，但银的电流主要由电子传递。两支探头要求正、负两种离子都有漂移。'
            if (m.kind === 2) return '试样中主要是中性碘分子。熔化后它们能移动，仍不能提供所需的正负离子。'
            if (!m.melt) return '试样中已有两种离子。让离子脱离原有晶格位置的束缚，观察指示灯。'
            return m.positive < 0 || '正、负离子都有漂移，但各自去了另一侧。检查电场的方向。'
          },
          hints: [
            '先区分银中的电子、碘分子和盐中的离子。哪种试样中本来就有正、负离子？',
            '改变物态，让原来在固定格点附近振动的离子可以长距离移动。',
            '电场从正极指向负极。阳离子沿电场方向漂移，阴离子沿相反方向漂移。',
          ],
          pass: '熔融的溴化钾中，K⁺ 和 Br⁻ 都能迁移。右端接正极时，K⁺ 向左、Br⁻ 向右，两者贡献的电流方向相同。',
          submit: '检查两路信号',
        }
      ),
      discover: lesson(
        '同一盏灯，两种载流方式',
        '电流表换接两份样品，结果都能使灯发光。结合图中物态，比较形成电流的微观原因。',
        light,
        [
          choice(
            '两次点亮电灯的主要载流粒子分别是什么？',
            [
              ['银中是离域电子，熔融盐中是正负离子', '金属中有可移动的电子，盐熔融后两种离子都能自由移动。'],
              ['两者都是自由移动的电子', '导线中的电流由电子传递，但盐内部传递电荷的是离子。'],
              [
                '银中是正离子，熔融盐中只有阴离子',
                '固态银的正离子实不能长程迁移。熔融盐中正负离子都有贡献。',
              ],
            ],
            [
              '把电流经过的金属导线和槽内的试样分开看。',
              '正、负离子如果朝相反方向移动，它们传递电流的方向相同。',
            ],
            '灯亮只说明电路有电流。判断载流方式还要看试样和物态。少数固体中离子能借助空位迁移，这类固体也能传导离子电流。'
          ),
        ]
      ),
      derive: lesson(
        '从网络局部还原原子比',
        '一种共价晶体只含 X、Y，每个 X 以单键连接四个 Y，每个 Y 以单键连接三个 X。整个网络只含 X—Y 键。忽略晶体表面。',
        network,
        [
          {
            prompt: '选一块含 12 个 X 的代表性网络，按 X 端计，共对应几根 X—Y 键？',
            answer: 48,
            unit: '根',
            decimals: 0,
            feedback: '每根键只有一个 X 端。仅从 X 端统计时，没有把同一根键重复数两次。',
            hints: ['找出一个 X 直接连接的 Y 的个数。', '12 个 X 各连出 4 根，计数时只看 X 这一端。'],
            why: '每个 X 贡献 4 个键端，每根键恰有一个 X 端。共有 12 × 4 ＝ 48 根键。',
          },
          {
            prompt: '同样 48 根键改从 Y 端数，对应几个 Y？',
            answer: 16,
            unit: '个',
            decimals: 0,
            feedback: '一份 Y 对应三根键。要从键的总数反推 Y 的个数。',
            hints: [
              '每根键恰有一个 Y 端，因而 Y 端合计也有 48 个。',
              '三个 Y 端归属于同一个 Y 原子，用 48 除以 3。',
            ],
            why: '48 ÷ 3 ＝ 16。于是 X 和 Y 的个数比为 12∶16 ＝ 3∶4。最简式描述原子比，晶体中没有独立的 X₃Y₄ 分子。',
          },
          choice(
            '碘晶体升华后仍为 I₂。比较它与这种网络晶体，哪种解释合理？',
            [
              [
                '碘升华主要克服分子间作用，拆散网络则需破坏共价键',
                '分子内部的 I—I 键在升华时保留，网络中没有可直接分离的小分子。',
              ],
              ['都只需克服分子间作用', '先检查是否存在独立的分子。共价网络延伸到晶体内部各处。'],
              ['直接比较 I—I 和 X—Y 键强弱即可', '碘升华后仍为双原子分子。过程通常不需要断开 I—I 键。'],
            ],
            [
              '从最终分离出来的微粒反推哪些键保留。',
              '碘蒸气中仍是一对对相连的碘原子，网络晶体中却没有一组组独立的 X₃Y₄。',
            ],
            '碘是分子晶体，完整分子之间用分子间作用维系。无限共价网络若要拆成独立微粒，就必须断开部分共价键。'
          ),
        ]
      ),
      guide: lesson(
        '比较三种同型离子晶体',
        tex`在结构相同的简化模型中，用 $S=|z_+z_-|/d$ 比较静电结合强弱。$z_+$、$z_-$ 为离子电荷数，$d$ 为最近异号离子间距。$S$ 越大，结合越强。`,
        binding,
        [
          choice(
            '甲、乙两种晶体中，哪一个的静电结合更强？',
            [
              ['甲', '电荷相同，甲的离子间距更小。'],
              ['乙', '间距在分母，核对离子间距离增大时吸引作用如何变化。'],
              ['一样强', '电荷乘积相同，还要比较间距。'],
            ],
            ['先比较两种晶体的正、负离子电荷数。', '分子相同，分母较小的分数较大。'],
            '甲、乙的电荷乘积绝对值相同，甲的离子间距较小，故静电结合较强。'
          ),
          {
            prompt: tex`丙的 $S$ 是甲的多少倍？`,
            answer: 3,
            unit: '倍',
            decimals: 1,
            feedback: '把两种离子电荷都计入乘积。指标按距离的一次方比较。',
            hints: ['丙的电荷乘积绝对值是甲的四倍。', '再乘甲与丙的距离之比，即 300 ÷ 400。'],
            why: tex`$\dfrac{S_\text{丙}}{S_\text{甲}}=\dfrac{4/400}{1/300}=3$。这是题给静电指标之比，不代表实测晶格能一定恰为三倍。`,
          },
          choice(
            '据这张表，能否给三种晶体熔融后的电导率排序？',
            [
              ['不能，还缺少载流离子浓度和迁移能力等信息', '静电指标不直接给出熔体中各离子的迁移速率。'],
              ['能，静电结合最强的电导率必最大', '提高电荷数不保证离子在熔体中更容易移动。'],
              ['能，静电结合最弱的电导率必最大', '离子脱离晶格和熔体传导电流是两个过程，还缺熔体中的数据。'],
            ],
            [
              '检查这张表列的是固体结构数据还是熔体实测数据。',
              '比较电导率时，需要知道单位体积内有多少载流离子，以及它们在同一电场中能移动多快。',
            ],
            '晶格能反映把晶体拆分为气态离子时的能量变化。熔体的电导率还取决于温度、离子浓度、所带电荷和迁移能力。'
          ),
        ]
      ),
    }
  }

  {
    // Idealized cubic fluorite electrolyte. A charge-neutral population
    // obeys 4(1−x)+3x = 4p for Y fraction x and oxygen occupancy p.
    const dopant = ['0', '1/12', '1/6', '1/4', '1/3']
    const filled = ['11/12', '15/16', '23/24', '47/48', '1']
    function records([a, b]) {
      const oxygen = 44 + b
      // Keep the 6-cell ledger integral through all selector positions.
      const yttrium = 2 * a,
        zirconium = 24 - yttrium
      return {
        a,
        b,
        oxygen,
        yttrium,
        zirconium,
        empty: 48 - oxygen,
        positive: 3 * yttrium + 4 * zirconium,
        negative: 2 * oxygen,
      }
    }
    function interior(at) {
      return inkCrystal.corners
        .map((pos) => {
          const near = pos[2] === 0
          const p = pos.map((v) => 0.25 + 0.5 * v),
            [x, y] = at(p)
          return islandInk.group(
            o(x, y, 9, ivory, near ? brick : '#cf8665', 1.8) + ball(x, y, 5.8, 'clay'),
            'data-interior="' + p.join(' ') + '"'
          )
        })
        .join('')
    }
    function panelView(v, done) {
      const m = records(v)
      return card(
        '同一立方晶胞分两幅显示。八个顶点和六个面心由金属离子占满，八个氧位都在内部。钇占比 ' +
          dopant[m.a] +
          '，氧位占有率 ' +
          filled[m.b] +
          '。',
        label(90, 20, '全部金属位点', ink, 15) +
          label(270, 20, '全部氧位点', ink, 15) +
          islandInk.split(180, 10, 166) +
          cubicFrame(90, 101, 100, cubicSites(2, 'azure')) +
          cubicFrame(270, 101, 100, [], { draw: interior }) +
          panel(6, 179, 348, 58, 'slate', 4) +
          glassLabel(90, 200, 153, '钇占比 ' + dopant[m.a]) +
          glassLabel(270, 200, 153, '氧位占有率 ' + filled[m.b]) +
          gaugeRow(19, 211, 12, 1, 17, m.a, '#5ed5f6') +
          gaugeRow(199, 211, 24, 2, 8.5, m.oxygen, '#ffac69') +
          label(
            180,
            259,
            done ? '每两个 Y³⁺ 替代 Zr⁴⁺，留下一个氧空位' : '两条标尺仅表示比例，圆点标出可占位点',
            pine,
            14
          ),
        273
      )
    }
    function slice(_, done) {
      return card(
        '经过公共顶点的上下两层，每层四个晶胞。标记位于两层之间的公共顶点。',
        rep(2, (j) => {
          const x = 89 + j * 182,
            y = 103
          return (
            label(x, 21, j ? '下层俯视' : '上层俯视', edge) +
            rep(4, (k) => {
              const a = x - 56 + (k % 2) * 56,
                b = y - 56 + (k >> 1) * 56
              return (
                panel(a, b, 56, 56, !j && !k ? 'ochre' : 'jade') +
                label(a + 28, b + 33, String(1 + k + 4 * j), ink, 16)
              )
            }) +
            o(x, y, 11, ivory, ink, 1.2) +
            ball(x, y, 8.5, 'iris')
          )
        }) +
          islandInk.split(180, 21, 148) +
          label(180, 192, '紫点为层间同一个顶点，金色标出目标晶胞', edge, 14) +
          label(
            180,
            219,
            done ? '一个顶点粒子平均分给每胞 1/8 个' : '上下两层各有四个晶胞与它相接',
            pine,
            15
          ),
        233
      )
    }
    function fractional(_, done) {
      return card(
        '一个晶体中每胞有两个等价的内部位点，占有率均为四分之三。图为四胞的一种可能分布。',
        label(180, 23, '仅列两个内部位置，实心表示已占据') +
          rep(4, (j) => {
            const x = 54 + j * 84
            return (
              panel(x - 32, 44, 64, 108, 'sand') +
              crisp(r(x - 26, 50, 52, 96, '#fff1d6')) +
              rep(2, (k) => {
                const y = 76 + k * 44
                return (j === 1 && k === 0) || (j === 3 && k === 1)
                  ? o(x, y, 14, ivory, gray, 1.9)
                  : ball(x, y, 15, 'azure')
              }) +
              label(x, 181, '第 ' + (j + 1) + ' 胞', edge, 14)
            )
          }) +
          label(180, 216, done ? '平均每胞 6 ÷ 4 ＝ 1.5 个' : '四个晶胞中一种可能的占位情况', pine, 14),
        231
      )
    }
    function edgeLedger(i, done) {
      const cell = cubicFrame(92, 106, 105, ['iris', 'jade', null, 'iris'], {
        hide: false,
        radius: 7.8,
      })
      return card(
        'X 在所有顶点和体心。顶点平均占有率为二分之一，体心占满。Y 占满十二个棱心。',
        cell +
          inkCrystal.key(201, 54, 'X　顶点占一半', 'iris', 14) +
          inkCrystal.key(201, 92, 'X　体心全占满', 'iris', 14) +
          inkCrystal.key(201, 130, 'Y　棱心全占满', 'jade', 14) +
          label(271, 168, '圆点标出位点', edge, 14) +
          label(180, 206, i > 0 || done ? 'Y　12 ÷ 4 ＝ 3' : '每个棱心由 4 个晶胞共有', edge) +
          label(
            180,
            235,
            i === 0
              ? '棱心都在相邻晶胞的交界处'
              : i === 1 && !done
                ? 'X　顶点与体心分别计入'
                : i === 2 && done
                  ? 'n(X) ∶ n(Y) ＝ 1 ∶ 2'
                  : 'X　8 × 1/8 × 1/2 ＋ 1 ＝ 1.5',
            pine,
            15
          ),
        249
      )
    }
    function valenceTable(i, done) {
      const count = i > 0 || done,
        charge = i === 2 || (i === 1 && done)
      return card(
        '立方晶胞的八个顶点为 A²⁺、六个面心为 B，内部有六个 O²⁻。所有位点占满。B 只有 ＋3、＋4 两种价态。',
        label(180, 23, '各位点占满　B 只有 ＋3 和 ＋4 两种价态', ink, 14) +
          readings(
            40,
            [
              ['离子', '位置', '位点总数', '每胞个数'],
              ['A²⁺', '顶点', '8', count ? '1' : '？'],
              ['B', '面心', '6', count ? '3' : '？'],
              ['O²⁻', '内部', '6', count ? '6' : '？'],
            ],
            [64, 85, 93, 94],
            (row, col) => count && row === 2 && col === 3,
            30
          ) +
          label(
            180,
            191,
            !count
              ? '先按每个位置的分摊方式求数目'
              : charge
                ? 'B 提供 10 个单位正电荷'
                : '按离子个数核算 A 和 O 的总电荷',
            edge,
            14
          ) +
          label(
            180,
            220,
            i === 2
              ? done
                ? '1 个 B⁴⁺ 和 2 个 B³⁺ 合计 10 份正电荷'
                : '先假设三份 B 都是 ＋3 价'
              : '化学式和电荷都按晶胞平均组成计算',
            pine,
            14
          ),
        235
      )
    }

    islandMissions['C15-2'] = {
      title: '氧探针晶格室',
      crew: 'tower',
      brief: '调节氧化锆中的钇含量与氧位占有率，恢复探针',
      intro:
        '氧探针里的固体电解质需要一定数量的氧空位。重建晶胞的平均组成，既要保留适量空位，又得让整个晶体保持电中性。',
      observe: lesson(
        '层间的顶点属于谁',
        '许多相同的立方晶胞紧密排列。沿公共顶点所在的平面分开上下两层，从上方观察它们。',
        slice,
        [
          choice(
            '公共顶点被一个粒子占据。平均分摊时，金色晶胞能分得多少个？',
            [
              [tex`$\dfrac18$ 个`, '上下两层共八个晶胞分享同一个顶点。'],
              [tex`$\dfrac14$ 个`, '只数一层时是四个。图中两个紫点代表同一个层间位置。'],
              [tex`$\dfrac12$ 个`, '上下分为两层后，每一层还要在水平方向分摊。'],
            ],
            [
              '先数上层有几个晶胞和紫点相接。',
              '下层也有同样多个。把一个完整粒子平均分给这两层的所有相邻晶胞。',
            ],
            '上层四个、下层四个，共八个晶胞分享同一顶点。同理，一个面心只由两个晶胞共有，内部位点完全属于本胞。'
          ),
        ]
      ),
      operate: device(
        '调节固体电解质的占位情况',
        tex`用理想立方结构模拟掺钇氧化锆。金属位在 8 个顶点和 6 个面心，全部由 $\ce{Zr^4+}$ 或 $\ce{Y^3+}$ 占据。8 个氧位都在胞内，只放 $\ce{O^2-}$ 或留空。忽略其他缺陷。`,
        {
          goal: '调节两种比例，让每 3 个晶胞平均有 1 个氧空位，同时保持电中性。',
          controls: [
            { name: '金属离子中 Y³⁺ 的个数占比', labels: dopant },
            { name: '氧位的平均占有率', labels: filled, start: 4 },
          ],
          picture: panelView,
          meters: (v) => {
            const m = records(v)
            return [
              ['图上金属位点', '8 顶点 ＋ 6 面心'],
              ['氧位点', '8 个内部位'],
              ['每 12 个金属离子中', m.a + ' 个 Y³⁺'],
              ['每 48 个氧位中', m.empty + ' 个空位'],
            ]
          },
          check: (v) => {
            const m = records(v)
            if (m.empty !== 2)
              return m.empty < 2
                ? '氧空位偏少。3 个晶胞合计有 24 个氧位，试着调低氧位占有率。'
                : '氧空位偏多。检查你填入的是已占位的比例，还是空位的比例。'
            if (m.positive > m.negative)
              return '空位数合适，正电荷偏多。用一个 Y³⁺ 替代 Zr⁴⁺，正电荷数怎样变化？'
            if (m.positive < m.negative) return '空位数合适，正电荷偏少。试着用更多四价锆离子填充金属位。'
            return true
          },
          hints: [
            '每个氧位都在胞内。以 3 个晶胞为单位，先从总氧位数中扣除一个空位。',
            '每胞金属离子数为 8 ÷ 8 ＋ 6 ÷ 2。分别计算 3 个晶胞内金属离子总数与氧离子总数。',
            '先把金属离子全当作 Zr⁴⁺。缺一个 O²⁻ 会少两个单位负电荷，每换入一个 Y³⁺ 能少一个单位正电荷。',
          ],
          pass: '3 个晶胞共 12 个金属位、24 个氧位。23 个 O²⁻ 带 46 份负电荷，10 个 Zr⁴⁺ 和 2 个 Y³⁺ 正好平衡。氧空位给高温下的氧离子迁移提供了位置。',
          submit: '校验探针',
        }
      ),
      discover: lesson(
        '每个晶胞都有半个粒子吗',
        '另一种晶体中，每个晶胞有两个等价的内部位点，平均占有率为 75%。只讨论这两个位置。',
        fractional,
        [
          choice(
            '每胞平均有 1.5 个粒子，应怎样理解？',
            [
              ['很多晶胞合计后除以晶胞数，平均为 1.5 个', '两个内部位点分别按 75% 的占有率计入平均数。'],
              [
                '每个晶胞里必有一个半粒子',
                '内部位点上的单个粒子是完整的，平均占有率描述大量位点的统计结果。',
              ],
              ['有一半粒子横跨边界，和邻胞共用', '这两个位置都在晶胞内部，不需要与邻胞分摊。'],
            ],
            ['图中四个晶胞分别有几个实心球？', '把已占位点总数除以 4，再与每个晶胞内实际画出的粒子数比较。'],
            '平均占有率由大量等价位点中被占据的比例给出。单个内部位点在某一时刻可以有一个粒子，也可以是空位。边界分摊和平均占有率要分别处理。'
          ),
        ]
      ),
      derive: lesson(
        '先按位置分摊，再乘占有率',
        '某立方晶胞中，X 的顶点位平均占有率为一半，体心由 X 占满。Y 占满全部十二个棱心。只有这两种粒子。',
        edgeLedger,
        [
          {
            prompt: '每个晶胞分得几个 Y？',
            answer: 3,
            unit: '个',
            decimals: 0,
            feedback: '棱心既不在顶点，也不在面的内部。沿棱看过去，四个晶胞围在一起。',
            hints: [
              '一条棱由四个晶胞共用，棱心粒子也由四个晶胞分享。',
              '把全部十二个棱心按四分之一分别计入。',
            ],
            why: '每个棱心贡献 1/4 个 Y。共有 12 个棱心，每胞分得 12 ÷ 4 ＝ 3 个 Y。',
          },
          {
            prompt: '每个晶胞平均有几个 X？',
            answer: 1.5,
            unit: '个',
            decimals: 1,
            feedback: '核对顶点和体心的占有率。题中的一半只适用于顶点。',
            hints: [
              '八个顶点若占满，合计为一个 X。体心完全在晶胞内。',
              '顶点部分先乘 1/2，再加体心的一个 X。',
            ],
            why: tex`顶点的贡献为 $8\times\dfrac18\times\dfrac12=0.5$，体心贡献 1 个。平均每胞是 1.5 个 X。`,
          },
          choice(
            '该晶体的最简式怎样写？',
            [
              ['XY₂', '把 1.5∶3 同除以 1.5，得到 1∶2。'],
              ['X₃Y₆', '两数都乘 2 可以化为整数，还需约去公因数。'],
              ['X₂Y₃', '这个写法把顶点当作全部占满了。'],
            ],
            ['先列出每胞 X、Y 的平均个数比。', '把 1.5∶3 化成最小整数比，不能把 1.5 直接四舍五入。'],
            '最简式是 XY₂。若要求晶胞平均质量，仍须用每胞 1.5 个 X、3 个 Y 的实际平均数。'
          ),
        ]
      ),
      guide: lesson(
        '用电荷区分同一元素的两种价态',
        '某氧化物的晶胞如表。A 只有 ＋2 价，B 只有 ＋3 和 ＋4 两种价态。求晶体的平均组成。',
        valenceTable,
        [
          {
            prompt: '每个晶胞有几个 B 离子？',
            answer: 3,
            unit: '个',
            decimals: 0,
            feedback: '面心在两个晶胞之间，都被占满也不能给每个晶胞重复记一整份。',
            hints: ['一个面心两侧各有一个晶胞。', '六个面心各计二分之一。'],
            why: 'B 的个数为 6 ÷ 2 ＝ 3。A 的八个顶点合计为一个，六个氧在内部，全部计入。',
          },
          {
            prompt: '每胞所有 B 离子合计带几个单位的正电荷？',
            answer: 10,
            unit: '个',
            decimals: 0,
            feedback: '先合计氧的负电荷，再扣除 A 已经提供的正电荷数。',
            hints: ['六个 O²⁻ 需要十二个单位正电荷与之平衡。', '一个 A²⁺ 已经提供其中两份。'],
            why: '6 × 2 − 1 × 2 ＝ 10。这里需要的是三份 B 合计的正电荷数。',
          },
          {
            prompt: '平均每个晶胞有几个 B⁴⁺？',
            answer: 1,
            unit: '个',
            decimals: 0,
            feedback: '每把一个 B³⁺ 换成 B⁴⁺，只会多出一个单位正电荷。',
            hints: [
              '先算三个 B 全是 ＋3 价时的正电荷总数。',
              tex`设每胞有 $x$ 个 $\ce{B^4+}$，列出 $4x+3(3-x)=10$。`,
            ],
            why: '三个 B 若全为 ＋3 价只提供九份正电荷，还差一份。故每胞平均有一个 B⁴⁺、两个 B³⁺，二者个数比为 1∶2。',
          },
        ]
      ),
    }
  }

  {
    const edges = [280, 300, 320, 340],
      holes = [0, 1, 2, 4]
    function specimenMass([kind, size, defect]) {
      const a = edges[size],
        vacant = holes[defect]
      const z = cubicPop[kind],
        population = z * (1 - vacant / 200)
      // Lengths are in pm. The two mantissas share the scale 10^-23,
      // so the ratio of their displayed units is already in g/cm³.
      const mass = (54 * population) / 6
      const volume = (a * 1e-10) ** 3 / 1e-23
      return { kind, a, vacant, z, population, mass, volume, rho: mass / volume, length: 0.2 * a }
    }
    function vacancySensor(x, y, count) {
      const absent = [16, 123, 78, 192].slice(0, count)
      return islandInk.group(
        scope(x, y, 169, 163) +
          label(x + 84.5, y + 31, '200 个位点的统计', '#f3f8d8', 14) +
          crisp(
            rep(200, (k) => {
              const a = x + 15 + (k % 20) * 7,
                b = y + 45 + ((k / 20) | 0) * 7
              return absent.includes(k)
                ? r(a - 1, b - 1, 7, 7, '#351f2e') +
                    rep(
                      3,
                      (j) =>
                        r(a + j * 2, b + j * 2, 2, 2, '#ffc480') +
                        r(a + 4 - j * 2, b + j * 2, 2, 2, '#ffc480')
                    )
                : r(a, b, 5.3, 5.4, '#73c4c3') + r(a, b, 4, 1.8, '#c0ede3')
            })
          ) +
          label(x + 84.5, y + 141, '空位 ' + count + ' 个', '#ffe7b2', 15),
        'data-vacant="' + count + '"'
      )
    }
    function reconstruction(v, done) {
      const m = specimenMass(v),
        scale = 0.317
      const a = scale * m.a,
        w = m.length * 4.5
      const cell = cubicFrame(91, 105, a, cubicSites(m.kind), { radius: 8 })
      const axisY = 112 + 0.635 * a
      const u = 28 + 60 * 4.5
      return card(
        cubicNames[m.kind] +
          '，边长 ' +
          m.a +
          ' pm，200 个位点中平均有 ' +
          m.vacant +
          ' 个空位。下方横尺对比 200 个晶胞的总长与 60.0 纳米标线。',
        label(91, 22, cubicNames[m.kind] + ' 理想位点') +
          cell +
          dim(91 - a * 0.705, axisY + 8, 91 + a * 0.295, axisY + 8, gray, 4) +
          label(91 - a * 0.205, axisY + 28, m.a + ' pm', edge, 14) +
          vacancySensor(184, 28, m.vacant) +
          panel(11, 211, 338, 30, 'slate', 4) +
          crisp(
            chip(21, 216, 317, 20, '#102d3b') +
              rep(20, (k) => r(28 + (w * k) / 20, 220, w / 20 - 1, 12, done ? mint : '#7dcccc')) +
              r(u - 1, 213, 2, 25, '#fecc86')
          ) +
          label(
            180,
            263,
            done ? '体心立方，每胞平均 1.98 个原子' : '每格 10 胞，橙线标出样段长度 60.0 nm',
            pine,
            14
          ),
        277
      )
    }
    function orthogonal(x, y, w, h, z) {
      const at = ([u, v, k]) => [x + w * u + 0.46 * z * k, y - h * v - 0.31 * z * k]
      const face = (indices, color) =>
        f('M' + indices.map((i) => at(inkCrystal.corners[i]).join(' ')).join('L') + 'Z', color)
      return (
        face([0, 1, 3, 2], fog) +
        face([1, 5, 7, 3], '#c2dcd9') +
        face([2, 3, 7, 6], ice) +
        inkCrystal.edges
          .map(([a, b]) => {
            const back = a === inkCrystal.corners[4] || b === inkCrystal.corners[4]
            return l(...at(a), ...at(b), back ? '#7e9d98' : edge, back ? 1.4 : 2, back ? '4 4' : '')
          })
          .join('') +
        crisp(
          rep(6, (j) => {
            const [u, v] = at(inkCrystal.corners[[0, 1, 2, 3, 5, 7][j]])
            return r(u - 2, v - 2, 4, 4, ink)
          })
        )
      )
    }
    function stretch(_, done) {
      return card(
        '两个长方体晶胞，乙比甲仅沿水平方向增长 10%，每胞质量相同。',
        label(90, 25, '甲') +
          label(269, 25, '乙') +
          rep(2, (j) => {
            const x = 27 + j * 174,
              w = 90 + 9 * j
            return (
              orthogonal(x, 137, w, 73, 73) +
              dim(x, 152, x + w, 152, gray) +
              label(x + w / 2, 178, j ? '1.10 a' : 'a', edge)
            )
          }) +
          label(
            180,
            211,
            done ? '同样的质量分布在更大的体积里' : '另外两个方向长度相同，每胞质量相同',
            pine,
            14
          ),
        226
      )
    }
    function uncertainty(_, done) {
      return card(
        '密度降低，原子数与晶胞体积均待检查。比较质量不变且体积增大、体积不变且质量减少两种可能。',
        label(180, 26, '同一温度下，实际密度低于理想值') +
          rep(2, (j) => {
            const a = j ? 82 : 99,
              x = 90 + j * 180
            return (
              cubicFrame(x, 113, a, j ? ['jade', null, null, 'hole'] : cubicSites(1, 'jade'), {
                radius: 8.2,
              }) + label(x, 202, j ? '质量减少' : '体积增大', edge)
            )
          }) +
          islandInk.split(180, 44, 169) +
          label(180, 236, done ? '两种变化都能让密度降低' : '每幅图只改变一个量，叉号为空位', pine, 14),
        251
      )
    }
    function block(i, done) {
      const volume = i > 0 || done,
        mass = i === 2 || (i === 1 && done)
      return card(
        '直角长方体晶胞，三条棱长分别为 0.30 nm、400 pm、0.50 nm，每胞含两个化学式单元，摩尔质量 72 g/mol。',
        label(180, 22, '三条棱互相垂直，图中省略粒子') +
          orthogonal(37, 167, 75, 100, 125) +
          dim(37, 180, 112, 180, gray) +
          label(74.5, 203, '0.30 nm', edge, 14) +
          dim(26, 67, 26, 167, gray) +
          g(13, 117, label(0, 4, '400 pm', pine, 14), -90) +
          label(171, 178, '0.50 nm', edge, 14) +
          l(158, 162, 144, 148, gray, 1.3) +
          label(269, 67, '每胞 2 个单元', edge) +
          label(269, 102, 'M = 72 g/mol', edge) +
          label(269, 137, volume ? 'V = 6 × 10⁻²³ cm³' : 'V = ？', volume ? pine : edge, 14) +
          label(269, 172, mass ? 'm = 24 × 10⁻²³ g' : 'm = ？', mass ? pine : edge, 14) +
          label(
            180,
            237,
            i === 2 && done
              ? 'ρ = m / V = 4.0 g/cm³'
              : i === 0
                ? '先把三条棱长都换成厘米'
                : '质量与体积必须对应同一个晶胞',
            pine
          ),
        252
      )
    }
    function alloy(i, done) {
      const filled = i > 1
      return card(
        '按一摩尔原有晶格位置计。理想晶体全由摩尔质量 60 g/mol 的 A 占据。样品密度是理想值的 95%，晶胞体积不变。' +
          (filled ? '样品中 B 占原有位点的 6%，B 的摩尔质量为 40 g/mol。' : ''),
        label(180, 23, '按 1 mol 原有位点计　晶胞体积不变') +
          readings(
            41,
            [
              ['晶体', '质量 / g', 'B 占位', '空位率'],
              ['理想', '60', '0', '0'],
              [
                i === 1 ? '假设' : '样品',
                i || done ? '57' : '？',
                filled ? '6%' : i === 1 ? '0' : '待查',
                i === 1 && done ? '5%' : i === 3 || (i === 2 && done) ? '3%' : '？',
              ],
            ],
            [87, 88, 81, 80],
            (row, col) => row === 2 && col === Math.min(i + 1, 3) && done,
            31
          ) +
          label(
            180,
            164,
            i === 0
              ? '样品密度为理想值的 95%'
              : i === 1
                ? '暂假设只有空位，没有其他元素'
                : '另测得 B 占全部位点的 6%，其余是 A 或空位',
            edge,
            14
          ) +
          label(
            180,
            199,
            i < 2
              ? 'A 的摩尔质量为 60 g/mol'
              : i === 3 && done
                ? 'B 占实际原子总数的 6.19%'
                : 'A、B 的摩尔质量分别为 60、40 g/mol',
            pine,
            14
          ),
        215
      )
    }

    islandMissions['C15-3'] = {
      title: '微晶测长轨',
      crew: 'flight',
      brief: '用一段晶格的长度和密度反推金属的空位率',
      intro: '海风磨掉了测长轨上金属样片的编号。测量记录还在，用晶胞边长和位点模型找到与实测密度相符的样片。',
      observe: lesson(
        '只拉长一条棱',
        '把两种晶体都看作许多相同的长方体晶胞紧密平铺。各自的密度都可由一个晶胞的平均质量除以它的体积得到。',
        stretch,
        [
          choice(
            '乙与甲的密度之比是多少？',
            [
              [tex`$\dfrac{1}{1.10}$`, '只有一条棱变长，体积变为 1.10 倍，质量不变。'],
              [
                tex`$\dfrac{1}{1.10^3}$`,
                '另外两个方向没有伸长。只有同时按相同比例改变三条棱才会出现三次方。',
              ],
              ['1.10', '质量不变时，体积增大意味着单位体积内的质量减少。'],
            ],
            ['写出长、宽、高相乘的体积表达式。', '只把第一个因子乘 1.10，再把新体积放进密度式的分母。'],
            tex`只有一条棱伸长，$V_\text{乙}=1.10V_\text{甲}$。每胞质量相同，所以 $\rho_\text{乙}/\rho_\text{甲}=1/1.10$。`
          ),
        ]
      ),
      operate: device(
        '拟合测长轨的两项记录',
        tex`模型金属的摩尔质量为 $54\ \mathrm{g/mol}$。理想的简单、体心、面心立方晶胞分别含 1、2、4 个原子。实际只有原子空位，空位率指未占位点占全部位点的比例。取 $N_\mathrm A=6.0\times10^{23}\ \mathrm{mol^{-1}}$。`,
        {
          goal: '沿一条棱的方向，200 个晶胞首尾相接恰好长 60.0 nm。样片密度为 6.60 g/cm³。还原同时符合两条记录的模型。',
          controls: [
            { name: '晶型', labels: cubicNames },
            { name: '晶胞边长', labels: edges.map((a) => a + ' pm') },
            { name: '空位率', labels: ['0', '0.5%', '1.0%', '2.0%'] },
          ],
          picture: reconstruction,
          meters: (v) => {
            const m = specimenMass(v)
            return [
              ['200 胞长度', m.length.toFixed(1) + ' nm'],
              ['每胞平均原子数', m.population.toFixed(3)],
              ['质量 / 10⁻²³ g', m.mass.toFixed(3)],
              ['体积 / 10⁻²³ cm³', m.volume.toFixed(4)],
            ]
          },
          check: (v) => {
            const m = specimenMass(v)
            if (m.length !== 60)
              return (
                (m.length > 60 ? '样段过长。' : '样段偏短。') +
                '检查边长。1 nm 等于 1000 pm，200 个晶胞的长度是边长的 200 倍。'
              )
            if (m.z !== 2)
              return (
                (m.rho > 6.6 ? '密度偏大很多。' : '密度偏小很多。') +
                '质量和体积读数含有相同的十次幂因子。先试着更换晶型，比较每胞原子数。'
              )
            return (
              Math.abs(m.rho - 6.6) < 1e-6 ||
              (m.rho > 6.6
                ? '剩余的偏差很小，样片仍偏重。多留一些空位会怎样？'
                : '样片的长度合适，但每胞平均质量略小。还原一部分被移去的原子。')
            )
          },
          hints: [
            '先除以 200 求单胞边长，再换成皮米。长度合适后，保持边长不变。',
            '比较质量和体积两项读数，二者相除就得到密度。更换晶型和调节空位率，哪一种影响更大？',
            '先选使密度接近 6.60 的晶型。体积固定时，实际密度与无空位密度之比等于位点占有率。',
          ],
          pass: '边长 300 pm。体心立方每胞有两个原子位，空位率 1% 时平均有 1.98 个原子。质量和体积的读数相除，17.82 ÷ 2.7 ＝ 6.60。',
          submit: '比对样片',
        }
      ),
      discover: lesson(
        '低密度能直接证明有空位吗',
        '另一块样品的密度低于理想值，尚未测量实际晶胞尺寸。离开测长轨之前，先判断还少哪条证据。',
        uncertainty,
        [
          choice(
            '哪项判断最严谨？',
            [
              ['还要检查晶胞体积、组成等条件', '密度只给出质量与体积的比值，体积、组成的改变也会影响读数。'],
              [
                '一定存在空位，且空位率正好等于密度降低的比例',
                '这还要求体积不变、只有同一种原子缺失、无其他成分变化。',
              ],
              ['晶胞体积越大，密度就一定越大', '体积在分母。固定每胞质量，增大体积反而会降低密度。'],
            ],
            ['把密度写成一个晶胞的质量除以其体积。', '如果原子数不变，只把边长稍稍调大，密度也能降低吗？'],
            '要由密度反推空位率，必须说明晶胞体积、缺失的粒子种类以及是否含有其他成分。单凭密度偏低，无法唯一确定缺陷类型。'
          ),
        ]
      ),
      derive: lesson(
        '三条棱用了两种长度单位',
        tex`一种化合物每胞有两个化学式单元，$M=72\ \mathrm{g/mol}$。晶胞为长方体，取 $N_\mathrm A=6.0\times10^{23}\ \mathrm{mol^{-1}}$。`,
        block,
        [
          {
            prompt: tex`一个晶胞的体积是多少个 $10^{-23}\ \mathrm{cm^3}$？`,
            answer: 6,
            unit: '',
            decimals: 1,
            feedback: '把三条边长分别换算成厘米，乘积中的十次幂也要相乘。',
            hints: [
              tex`$1\ \mathrm{nm}=10^{-7}\ \mathrm{cm}$，$1\ \mathrm{pm}=10^{-10}\ \mathrm{cm}$。`,
              tex`三条棱以 $10^{-8}\ \mathrm{cm}$ 为单位，长度分别是 3、4、5。注意题目所用的体积单位。`,
            ],
            why: tex`$V=3\times4\times5\times10^{-24}\ \mathrm{cm^3}=6.0\times10^{-23}\ \mathrm{cm^3}$。长方体体积用三条棱长相乘。`,
          },
          {
            prompt: tex`一个晶胞的质量是多少个 $10^{-23}\ \mathrm g$？`,
            answer: 24,
            unit: '',
            decimals: 1,
            feedback: '摩尔质量是每摩尔化学式单元的质量。还要检查一个晶胞里有几个单元。',
            hints: [
              '单个化学式单元的质量等于摩尔质量除以阿伏加德罗常数。',
              tex`每个晶胞有两个单元，计算 $2\times72/(6.0\times10^{23})$。`,
            ],
            why: tex`$m=2M/N_\mathrm A=24\times10^{-23}\ \mathrm g$，即 $2.4\times10^{-22}\ \mathrm g$。`,
          },
          {
            prompt: '求晶体的密度。',
            answer: 4,
            unit: 'g/cm³',
            decimals: 1,
            feedback: '密度是质量除以体积。质量和体积换成对应单位后，读数中的十次幂因子相同。',
            hints: ['用同一个晶胞的质量与体积相除。', '把分子分母里的 10⁻²³ 同时约去。'],
            why: tex`$\rho=m/V=24/6=4.0\ \mathrm{g/cm^3}$。把很多晶胞铺在一起，质量与体积同时扩大相同倍数，密度不变。`,
          },
        ]
      ),
      guide: lesson(
        '缺失和替代能否区分',
        tex`理想晶体只有 A 原子。实测样品密度为理想值的 95%，晶胞尺寸和位点数都不变。以下均以 $1\ \mathrm{mol}$ 原有位点为基准。`,
        alloy,
        [
          {
            prompt: '这份样品比理想晶体少了多少克？',
            answer: 3,
            unit: 'g',
            decimals: 1,
            feedback: '问的是减少的质量。体积相同时，质量之比才等于密度之比。',
            hints: ['理想晶体的质量为 60 g。', '先从 100% 中减去 95%，再乘理想质量。'],
            why: '相同体积下，质量成为原来的 95%。少了 60 × 5% ＝ 3.0 g，样品质量为 57 g。',
          },
          {
            prompt: '暂时假设样品只有 A 和空位。此时空位率为百分之多少？',
            answer: 5,
            unit: '%',
            decimals: 1,
            feedback: '按这一假设，损失的质量全部由缺少 A 造成。',
            hints: ['先把质量差换成缺失的 A 的物质的量。', '空位率的分母是 1 mol 原有位点。'],
            why: '若仅缺失 A，少 3.0 g 就对应 0.050 mol 空位，空位率为 5.0%。还需用成分分析核对这个假设。',
          },
          {
            prompt: '新证据显示，6.0% 的位点被较轻的 B 占据，其余位点为 A 或空位。实际空位率为百分之多少？',
            answer: 3,
            unit: '%',
            decimals: 1,
            feedback: '先从 3 g 的质量差中扣除 B 替代 A 造成的部分，再把剩余差额换算成空位。',
            hints: [
              '每摩尔 B 替代同量 A 时，减少的是两种摩尔质量之差。',
              '0.060 mol 替代造成 0.060 × (60 − 40) g 的质量差。空位每摩尔另减 60 g。',
            ],
            why: tex`替代造成 $1.2\ \mathrm g$ 的差额。空位数为 $(3.0-1.2)/60=0.030\ \mathrm{mol}$，实际空位率是 3.0%。`,
          },
          {
            prompt: 'B 占所有实际原子的百分之多少？保留两位小数。',
            answer: 6.19,
            unit: '%',
            decimals: 2,
            feedback: '分母已换成实际存在的全部原子，空位不能计入。',
            hints: ['先求 A 和 B 的物质的量之和。', '把 0.060 mol 除以 0.970 mol，再化为百分数。'],
            why: tex`实际原子共 $1-0.030=0.970\ \mathrm{mol}$。B 的原子分数为 $\dfrac{0.060}{0.970}\times100\%\approx6.19\%$，略高于它占原有位点的比例。`,
          },
        ]
      ),
    }
  }

  {
    const paths = ['棱', '面对角线', '体对角线']
    const radii = ['100', '100√2', '100√3', '200']
    const axisEnd = [
      [1, 0, 0],
      [1, 1, 0],
      [1, 1, 1],
    ]
    // Test the selected line and the shortest distance anywhere in the
    // cell independently. A clear gap on one line need not mean the
    // overall proposal is valid. The meter never treats overlaps as a
    // physically meaningful packing fraction.
    function pack([kind, axis, size]) {
      const radius = 100 * Math.sqrt(size + 1)
      const length = 400 * Math.sqrt(axis + 1)
      const steps = (kind === 2 && axis === 1) || (kind === 1 && axis === 2) ? 2 : 1
      const nearest = [400, 200 * Math.sqrt(3), 200 * Math.sqrt(2)][kind]
      const distance = length / steps
      const valid = 2 * radius <= nearest + 1e-8
      const phi = valid ? (100 * cubicPop[kind] * 4 * Math.PI * radius ** 3) / (3 * 400 ** 3) : null
      return { kind, axis, size, radius, length, steps, nearest, distance, valid, phi }
    }
    function row(cx, cy, radii, distances, scale, solid = false) {
      // Centre positions and radii are both in pm. A common scale keeps
      // equal and unequal diameters, gaps and tangencies measurable.
      const total = distances.reduce((s, n) => s + n, 0)
      const centers = [cx - (total * scale) / 2]
      for (const d of distances) centers.push(centers.at(-1) + d * scale)
      return (
        radii
          .map((rad, j) => {
            const x = centers[j],
              r = rad * scale,
              blueBall = solid && j === 1
            const c = blueBall ? blue : teal
            return islandInk.group(
              islandInk.tint(0.53, o(x, cy, r, blueBall ? '#aad5f2' : '#83daca', 'none', 0)) +
                o(x, cy, r, 'none', c, 1.8) +
                islandInk.arc(x, cy, r * 0.84, -152, -99, white, 2.2) +
                islandInk.dot(x, cy, 3.2, ink),
              'data-ball-x="' + x + '" data-ball-radius="' + r + '"'
            )
          })
          .join('') + islandInk.dash(centers[0], cy, centers.at(-1), cy, edge, 1.6, '4 4')
      )
    }
    function bench(v, done) {
      const m = pack(v)
      const length = m.length.toFixed(1)
      return card(
        cubicNames[m.kind] +
          '，边长 400 pm。红线为' +
          paths[m.axis] +
          '，共经过 ' +
          (m.steps + 1) +
          ' 个球心。球半径为 ' +
          radii[m.size] +
          ' pm。下图按比例展示这些球的直径和球心距。',
        cubicFrame(94, 79, 99, cubicSites(m.kind), {
          radius: 8,
          draw: (at) => l(...at([0, 0, 0]), ...at(axisEnd[m.axis]), brick, 4.2),
        }) +
          scope(183, 8, 169, 142) +
          label(267, 36, cubicNames[m.kind], '#fff6cd', 15) +
          label(267, 67, paths[m.axis] + '　' + length + ' pm', '#d2eafa', 14) +
          label(267, 97, '线上球心 ' + (m.steps + 1) + ' 个', '#fbd092', 15) +
          label(267, 127, '半径 ' + radii[m.size] + ' pm', '#dfeee5', 15) +
          row(180, 208, Array(m.steps + 1).fill(m.radius), Array(m.steps).fill(m.distance), 0.226) +
          label(
            180,
            278,
            done ? '沿面对角线相切，空间利用率约 74.0%' : '下图仅画球心在红线上的球，直径按比例',
            pine,
            14
          ),
        292
      )
    }
    function touch(_, done) {
      return card(
        '两组等径球。甲的两个球表面之间有间隙。乙恰好相切。两组球的半径都为 r。',
        label(180, 23, '球心用黑点标出，每球半径均为 r') +
          row(91, 96, [30, 30], [87], 1) +
          row(269, 96, [30, 30], [60], 1) +
          islandInk.split(180, 44, 128) +
          label(91, 160, '甲　有间隙', edge) +
          label(269, 160, '乙　相切', edge) +
          label(180, 191, done ? '甲的球心距大于 2r，乙的球心距等于 2r' : '比较两组球的球心距', pine, 14),
        207
      )
    }
    function planes(_, done) {
      if (!done)
        return card(
          '以面心立方的一个顶点原子为中心。一个晶胞中，与它最近的是与该顶点相连的三个面上的面心。',
          cubicFrame(101, 111, 115, cubicSites(2, 'azure'), {
            draw: (at) =>
              [
                [0.5, 0.5, 0],
                [0, 0.5, 0.5],
                [0.5, 0, 0.5],
              ]
                .map((t) => l(...at([0, 0, 0]), ...at(t), brick, 3))
                .join(''),
          }) +
            o(...rackAt(101, 111, 115).at([0, 0, 0]), 13, 'none', brick, 2.4) +
            label(268, 55, '面心立方') +
            label(268, 91, '图中只有一胞', edge, 14) +
            label(268, 126, '以红圈为中心', edge, 14) +
            label(268, 161, '最近邻有几个？', pine, 14) +
            label(180, 223, '还要计入其他晶胞中等距离的面心', edge, 14),
          239
        )
      return card(
        '三个相互垂直的坐标平面，每个平面有四个最近邻面心，三组不重复。',
        label(180, 23, '沿三个平面分别向四周扩展') +
          rep(3, (j) => {
            const x = 62 + 118 * j,
              y = 101
            return (
              islandInk.grid(x - 48, y - 48, 96, 96, 48, 48, gray) +
              rep(4, (k) => {
                const u = x + (k % 2 ? 24 : -24),
                  v = y + (k > 1 ? 24 : -24)
                return l(x, y, u, v, brick, 2.1) + ball(u, v, 8, 'azure')
              }) +
              ball(x, y, 9, 'azure') +
              o(x, y, 12, 'none', brick, 2.2) +
              label(x, 176, ['xy 平面', 'yz 平面', 'zx 平面'][j], edge, 14)
            )
          }) +
          label(180, 209, '三个平面各有 4 个，共 12 个最近邻', pine),
        224
      )
    }
    function simple(i, done) {
      return card(
        '简单立方只有八个顶点被等径球占据，相邻顶点上的球相切。',
        cubicFrame(91, 103, 104, cubicSites(0), {
          draw: (at) => l(...at([0, 0, 0]), ...at([1, 0, 0]), brick, 3.3),
        }) +
          row(265, 101, [36, 36], [72], 1) +
          label(265, 42, '沿一条棱看', edge) +
          label(265, 165, i > 0 || done ? 'a ＝ 2r' : 'a 与 r 的关系？', pine, 15) +
          label(
            180,
            208,
            i === 0
              ? '立方体边长为 a，原子球半径为 r'
              : i === 1 && !done
                ? '总球体积按晶胞分摊后的个数计算'
                : '每胞球数　8 × 1/8 ＝ 1',
            edge,
            14
          ) +
          label(
            180,
            236,
            i === 2 && done ? '球体积占晶胞体积的 π/6，约为 52.4%' : '左图只标球心位置，右图直径按比例',
            pine,
            14
          ),
        249
      )
    }
    function salt(i, done) {
      const a = 400,
        u = 190,
        v = (a * Math.sqrt(3)) / 2 - u
      return card(
        '顶点全为 A 球，体心是 B 球，A 与 B 相切。边长 400 pm，A 的半径 190 pm。',
        cubicFrame(92, 99, 100, ['jade', null, null, 'azure'], {
          draw: (at) => l(...at([0, 0, 0]), ...at([1, 1, 1]), brick, 3),
        }) +
          inkCrystal.key(200, 43, 'A 半径 190 pm', 'jade', 15) +
          inkCrystal.key(
            200,
            78,
            (i >= 2 && done) || i === 3 ? 'B 半径约 156.4 pm' : 'B 半径未知',
            'azure',
            14
          ) +
          label(266, 119, 'a ＝ 400 pm', edge, 15) +
          label(266, 156, i > 0 || done ? '每胞 A、B 各 1 个' : 'A、B 各有几个？', pine, 14) +
          (i === 0
            ? label(180, 212, '红线为体对角线，图中仅标球心位置', edge, 14)
            : row(180, 213, [u, v, u], [u + v, u + v], 0.207, true) +
              label(
                180,
                282,
                i === 1 && !done
                  ? '体心到顶点的距离等于体对角线的一半'
                  : i === 3 && done
                    ? '球体积相加，利用率约为 69.9%'
                    : '沿体对角线，A、B 球心距约为 346.4 pm',
                pine,
                14
              )),
        i === 0 ? 227 : 297
      )
    }

    islandMissions['C15-4'] = {
      title: '球阵切面仪',
      crew: 'flight',
      brief: '沿球心连线扫描，找出达到装填要求的相切球阵',
      intro:
        '切面仪把投影上看似相碰的球都判为接触。给它换上能沿球心连线测距的标尺，再选一组紧密排列的球做校准。',
      observe: lesson(
        '相邻就一定相切吗',
        '把原子简化成不能互相穿入的硬球。图中甲、乙两组的半径相同。',
        touch,
        [
          choice(
            '哪一组可以把两个球的球心距直接写成 2r？',
            [
              ['只有乙', '乙在连心线上刚好排下两个半径。'],
              ['只有甲', '甲的两个半径之间还有空隙。'],
              ['两组都可以', '同样大小只限定了直径。球与球之间还可能有间隙。'],
            ],
            [
              '沿连接两个黑点的直线看。',
              '如果两球恰好相切，从第一个球心到接触点是一段半径，从接触点到第二个球心又是一段半径。',
            ],
            '等径球相切时，最近的两个球心之间恰好是一条直径。若中间有空隙，球心距就大于直径。'
          ),
        ]
      ),
      operate: device(
        '校准三种立方球阵',
        tex`晶胞边长固定为 $400\ \mathrm{pm}$。简单、体心、面心立方每胞分别有 1、2、4 个等径球。空间利用率是各球总体积占晶胞体积的百分比。单个球体积为 $\dfrac43\pi r^3$。`,
        {
          goal: '使最近邻的球恰好相切，无球重叠，空间利用率在 70% 到 75% 之间。红线要经过相切球的球心。',
          controls: [
            { name: '球阵结构', labels: cubicNames },
            { name: '红线位置', labels: paths },
            { name: '球半径 / pm', labels: radii },
          ],
          picture: bench,
          meters: (v) => {
            const m = pack(v)
            return [
              ['每胞等效球数', cubicPop[m.kind] + ' 个'],
              ['红线全长', m.length.toFixed(1) + ' pm'],
              ['红线上相邻球心距', m.distance.toFixed(1) + ' pm'],
              ['球直径', (2 * m.radius).toFixed(1) + ' pm'],
            ]
          },
          check: (v) => {
            const m = pack(v)
            if (!m.valid) return '球太大，已经与最近邻重叠。若红线上还有间隙，换一条经过最近邻球心的线检查。'
            if (m.distance > m.nearest + 1e-7)
              return '红线上相邻的球心相距太远。试着改变红线的位置，找出最短的相邻球心距。'
            if (m.distance > 2 * m.radius + 1e-7)
              return '红线找对了，但两个球之间仍有间隙。比较相邻球心距和球的直径。'
            return (
              (m.phi >= 70 && m.phi <= 75) ||
              '相切关系成立，但空间利用率约为 ' +
                m.phi.toFixed(1) +
                '%。试试另一种球阵，把每胞的球数也考虑进去。'
            )
          },
          hints: [
            '固定结构依次试三条红线。从读数找出最短的相邻球心距。',
            '把直径调到和最短球心距相等。注意红线中间是否也有一个球心。',
            tex`若每胞有 $Z$ 个球，把 $\dfrac{Z\times4\pi r^3}{3\times400^3}$ 化为百分数。球数多时，半径可能更小。`,
          ],
          pass: '面心立方沿面对角线相切。红线长 400√2 pm，分成两个直径，半径 100√2 pm。每胞 4 个球，空间利用率约为 74.0%。',
          submit: '检查相切与装填',
        }
      ),
      discover: lesson(
        '顶点为什么只看到了三个近邻',
        '面心立方由许多相同晶胞平铺。以一个顶点为中心，只有距离最近的面心才计作它的最近邻。',
        planes,
        [
          choice(
            '把相邻晶胞也接回去，一个顶点原子共有几个最近邻？',
            [
              ['12 个', '过顶点的三个互相垂直的坐标平面各有四个最近邻面心。'],
              ['3 个', '这只是右上方一个晶胞内画出的面心，晶胞边界外还会重复排列。'],
              ['8 个', '八个晶胞在这里共用一个顶点。题目问的是到该顶点距离最近的面心数。'],
              ['6 个', '六个轴向上最近的顶点距中心为一条棱长。同平面里的面心更近。'],
            ],
            [
              '通过这个顶点作三个与立方体表面平行的坐标平面。',
              '在任一平面画出围绕该点的四个正方形，各有一个面心。三个平面上的这些面心是否重合？',
            ],
            tex`最近的面心距离为 $\dfrac{\sqrt2}2a$，小于一条棱长。三个坐标平面各有四个，三组不重复，故最近邻数为 12。计近邻时不用均摊。`
          ),
        ]
      ),
      derive: lesson(
        '从简单立方推装填比例',
        tex`简单立方每个顶点上有一个半径为 $r$ 的球，沿棱相切。晶胞边长为 $a$。`,
        simple,
        [
          choice(
            '相邻两个顶点之间的棱长等于多少？',
            [
              ['2r', '两个顶点恰好是相切球的球心。'],
              ['4r', '这条棱的中点没有其他球心，不需要加一个直径。'],
              ['r', '从球心到接触点才是一段半径。还要从接触点走到相邻球心。'],
            ],
            ['从一个顶点沿棱走到下一个顶点。', '接触点在中间，两端各占一个半径。'],
            tex`一条棱对应两个半径，所以 $a=2r$，晶胞体积是 $(2r)^3=8r^3$。`
          ),
          {
            prompt: '简单立方每个晶胞平均分得几个完整球的体积？',
            answer: 1,
            unit: '个',
            decimals: 0,
            feedback: '要按顶点的共享比例分摊，不能把画在边界上的球都按整个计入。',
            hints: ['每个顶点上的球由八个晶胞共用。', '八个顶点的贡献分别是一个球的八分之一。'],
            why: '八个顶点球各算 1/8，合计一个球的体积。',
          },
          {
            prompt: '空间利用率为百分之多少？保留一位小数。',
            answer: 52.4,
            unit: '%',
            decimals: 1,
            feedback: '晶胞的体积要把棱长整体立方。最后把比值换成百分数。',
            hints: [
              tex`一个球的体积为 $\dfrac43\pi r^3$，晶胞体积为 $8r^3$。`,
              tex`把前者除以后者，约去 $r^3$。取 $\pi\approx3.1416$。`,
            ],
            why: tex`$\dfrac{4\pi r^3/3}{8r^3}=\dfrac{\pi}{6}\approx52.4\%$。计算中半径被约去，这个比例只由此处的排列与相切方式决定。`,
          },
        ]
      ),
      guide: lesson(
        '体心球与顶点球大小不同',
        tex`立方晶胞边长为 $400\ \mathrm{pm}$。顶点全是半径 $190\ \mathrm{pm}$ 的 A 球，体心只有一个 B 球。每个 B 球都与周围的 A 球相切。`,
        salt,
        [
          choice(
            '若要计算空间利用率，晶胞中的 A 球、B 球各计几个？',
            [
              ['A、B 各 1 个', '顶点等效一个 A 球，体心独占一个 B 球。'],
              ['A 有 8 个，B 有 1 个', '这是图上标出的球心数。体积还要按晶胞边界分摊。'],
              ['A、B 各半个', '每个体心球全在晶胞内，顶点球则分给八个晶胞。'],
            ],
            ['分别判断顶点与体心是否和邻胞共有。', 'A 的贡献为 8 × 1/8，体心的 B 不分摊。'],
            '按晶胞分摊，A 有一个，B 有一个。A、B 半径不同，必须分别计算体积。'
          ),
          {
            prompt: '最近 A、B 球心距是多少皮米？保留一位小数。',
            answer: 346.4,
            unit: 'pm',
            decimals: 1,
            feedback: '这里用的是体对角线。先求整条线段长，再看体心位于哪里。',
            hints: [tex`立方体体对角线长为 $\sqrt{a^2+a^2+a^2}$。`, '体心是体对角线的中点。'],
            why: tex`最近球心距是 $\dfrac{\sqrt3}2a=200\sqrt3\ \mathrm{pm}\approx346.4\ \mathrm{pm}$。`,
          },
          {
            prompt: '求 B 球半径，保留一位小数。',
            answer: 156.4,
            unit: 'pm',
            decimals: 1,
            feedback: '沿体对角线相切的是大小不同的球，不能把球心距平均分为两半。',
            hints: ['接触点把最近球心距分成 A 的半径和 B 的半径。', '用最近球心距减去 190 pm。'],
            why: tex`$r_\mathrm{B}=200\sqrt3-190\approx156.4$，单位为 $\mathrm{pm}$。A 的直径为 380 pm，小于棱长，沿棱并不相切。`,
          },
          {
            prompt: '空间利用率为百分之多少？保留一位小数。',
            answer: 69.9,
            unit: '%',
            decimals: 1,
            feedback: '两个半径要分别立方再相加。分母用晶胞边长的三次方。',
            hints: [
              '每胞只需计一个 A 球和一个 B 球。',
              tex`计算 $\dfrac{4\pi[190^3+(200\sqrt3-190)^3]}{3\times400^3}$，再转成百分数。`,
            ],
            why: tex`代入两个球的半径和晶胞边长，得到约 $69.9\%$。同是顶点和体心占位，异径球不宜直接采用等径体心立方的利用率。`,
          },
        ]
      ),
    }
  }

  {
    const en = '乙二胺 en'
    // View along a threefold axis. Opposite vertices of the octahedron
    // project onto opposite tips of a regular hexagon. Adjacent projective
    // tips represent perpendicular bonds and can be bridged by one en.
    const port = (x, y, r, k) => islandInk.xy(x, y, r, 60 * k - 150)
    function shell([a, b, c]) {
      const atoms = [...Array(a * 2).fill('en'), ...Array(b).fill('NH₃'), ...Array(c).fill('Cl⁻')]
      return { atoms, n: a + b + c, direct: atoms.length, charge: 3 - c }
    }
    function complexIcon(x, y, span, center, list, dark = false) {
      const bridge = dark ? '#e0b6f6' : plum
      const connector = rep(3, (k) => {
        if (list[2 * k] !== 'en') return ''
        const a = port(x, y, span, 2 * k),
          b = port(x, y, span, 2 * k + 1)
        const c = port(x, y, span + 31, 2 * k),
          d = port(x, y, span + 31, 2 * k + 1)
        return islandInk.group(
          p('M' + a.join(' ') + 'C' + c.join(' ') + ' ' + d.join(' ') + ' ' + b.join(' '), bridge, 3.4) +
            islandInk.dot(...port(x, y, ((span + 0.75 * 31) * Math.sqrt(3)) / 2, 2 * k + 0.5), 4.4, bridge),
          'data-chelate="en"'
        )
      })
      const sticks = rep(6, (k) => {
        const at = port(x, y, span, k)
        if (!list[k]) return l(x, y, ...at, '#89b0b4', 1.5, '3 4')
        const front = !(k % 2)
        return (
          l(x, y, ...at, dark ? ink : '#4f7579', front ? 7 : 4.6) +
          l(x, y, ...at, front ? (dark ? '#ffe8a9' : '#dfa957') : '#9bcace', front ? 4.5 : 2.6)
        )
      })
      const nodes = rep(6, (k) => {
        const type = list[k]
        const [u, v] = port(x, y, span, k)
        if (!type) return o(u, v, 11, 'none', '#99bec5', 1.9)
        const point = specimen(
          u,
          v,
          type === 'Cl⁻' ? 'Cl' : 'N',
          type === 'Cl⁻' ? 'jade' : type === 'en' ? 'iris' : 'azure',
          k % 2 ? 14 : 16
        )
        return islandInk.group(point, 'data-donor="' + type + '" data-slot="' + k + '"')
      })
      return sticks + connector + nodes + specimen(x, y, center, 'ochre', 18)
    }
    function assembly(v, done) {
      const m = shell(v),
        waiting = Math.max(0, m.direct - 6)
      const types = ['en', 'NH₃', 'Cl⁻']
      const caption =
        m.direct < 6
          ? '还有 ' + (6 - m.direct) + ' 个空位'
          : waiting
            ? waiting + ' 个配位原子待接入'
            : '六个位置已占满'
      return card(
        '八面体投影，以 Cr 为中心。候选有 ' +
          v[0] +
          ' 个乙二胺、' +
          v[1] +
          ' 个氨和 ' +
          v[2] +
          ' 个氯离子。' +
          caption +
          '。',
        scope(5, 7, 215, 207) +
          complexIcon(112, 111, 70, 'Cr', m.atoms, true) +
          panel(228, 8, 124, 205, done ? 'jade' : 'sand', 4) +
          rep(3, (j) => {
            const y = 32 + 50 * j,
              c = [lilac, '#8ceaf6', mint][j]
            return (
              glassLabel(290, y, 104, types[j] + '　' + v[j] + ' 个') +
              crisp(
                r(240, y + 11, 100, 14, ink) +
                  rep([3, 4, 2][j], (k) => {
                    const w = 96 / [3, 4, 2][j]
                    return r(242 + k * w, y + 13, w - 2, 10, k < v[j] ? c : '#526976')
                  })
              )
            )
          }) +
          jewelLamp(249, 184, m.direct === 6) +
          glassLabel(301, 188, 75, '拟占 ' + m.direct) +
          label(
            180,
            239,
            done ? '4 个 N 和 2 个 Cl 直接配位，配位数为 6' : caption + '　·　八面体投影',
            pine,
            14
          ) +
          label(180, 264, '紫弧连接同一个 en 的两个 N，只表示归属', edge, 14),
        278
      )
    }
    function donate(_, done) {
      return card(
        '水分子中的氧有孤电子对，金属离子 M 有能接受电子对的空轨道。',
        label(180, 23, '水与金属离子　成键前') +
          rep(2, (j) => {
            const tip = islandInk.xy(98, 102, 59, j ? 232.25 : 127.75)
            return l(98, 102, ...tip, edge, 2.9) + atom(...tip, 'H', 12)
          }) +
          atom(98, 102, 'O', 16) +
          electricPair(126, 102, 90) +
          o(262, 102, 35, ice, blue, 2.2) +
          label(262, 109, 'Mⁿ⁺', blue, 20) +
          (done ? arrow(145, 102, 217, 102, plum, 2.7, 9) : label(180, 111, '？', plum, 24)) +
          label(98, 175, '只标出一对孤电子', edge, 14) +
          label(262, 175, '有空轨道', edge, 14) +
          label(180, 208, done ? '配位键中的共用电子对来自氧' : '判断配位键中的电子对从哪里来', pine),
        221
      )
    }
    function tris(_, done) {
      return card(
        '三分子乙二胺分别以两个氮原子与同一个镍离子配位。紫弧标记同一个乙二胺的两个端点。',
        complexIcon(109, 112, 76, 'Ni', Array(6).fill('en')) +
          label(272, 45, '[Ni(en)₃]²⁺', ink, 17) +
          label(272, 83, '配体数　3', edge) +
          label(272, 121, '配位数　' + (done ? '6' : '？'), pine) +
          label(272, 159, '配离子电荷 ＋2', edge, 14) +
          label(180, 238, '紫弧示意配体归属，六个配位原子不共面', edge, 14),
        253
      )
    }
    function gly(i, done) {
      // Both abbreviated structures attach at N and at the singly bonded
      // oxygen. The carbonyl C remains bonded to both carboxyl oxygens.
      const ligand = rep(2, (j) => {
        const sign = j ? 1 : -1
        const at = (t) => 180 + sign * t
        const donor = [at(51), 79],
          oxygen = [at(51), 159]
        return (
          l(180, 119, ...donor, edge, 2.7) +
          l(180, 119, ...oxygen, edge, 2.7) +
          l(...donor, at(96), 79, edge, 2.7) +
          l(at(113), 90, at(113), 159, edge, 2.7) +
          l(at(113), 159, ...oxygen, edge, 2.7) +
          inkBonds.bond(at(113), 159, at(151), 159, 2, edge, 5, 2.4) +
          rep(2, (k) => {
            const h = [donor[0] + (k ? 21 : -21), 46]
            return l(...donor, ...h, edge, 2.5) + atom(...h, 'H', 10)
          }) +
          label(at(113), 84, 'CH₂', ink, 16) +
          atom(...donor, 'N', 13) +
          atom(...oxygen, 'O', 13) +
          atom(at(113), 159, 'C', 13) +
          atom(at(151), 159, 'O', 13) +
          (i || done ? o(...donor, 18, 'none', teal, 1.9) + o(...oxygen, 18, 'none', teal, 1.9) : '')
        )
      })
      return card(
        '中性配合物含一个 M 和两个 G⁻。每个 G⁻ 以一个 N 和一个 O 直接连接 M。省略局部电荷，只表示连接。',
        label(180, 22, '中性配合物　每个 G⁻ 带一个单位负电荷', ink, 14) +
          ligand +
          specimen(180, 119, 'M', 'ochre', 17) +
          label(
            180,
            201,
            i || done ? '绿圈标出直接与 M 相连的原子' : '配体为 H₂NCH₂COO⁻，左、右各一个',
            pine,
            14
          ) +
          label(
            180,
            227,
            i === 2 && done ? 'M 为 ＋2 价，配位数为 4' : '图示仅表示连接，未标出局部电荷',
            edge,
            14
          ),
        241
      )
    }
    function hydrate(i, done) {
      const n = i || done,
        out = i > 1 || (i === 1 && done),
        inner = i > 2 || (i === 2 && done)
      return card(
        '样品 CrCl₃·6H₂O 共 0.40 mmol，立即得到 AgCl 114.8 mg，AgCl 的摩尔质量为 143.5 g/mol。',
        label(180, 24, '样品组成　CrCl₃·6H₂O　0.40 mmol') +
          readings(
            42,
            [
              ['AgCl 质量', '摩尔质量', 'AgCl 的量'],
              ['114.8 mg', '143.5 g/mol', n ? '0.80 mmol' : '？'],
            ],
            [99, 125, 111],
            (row, col) => row && n && col === 2,
            30
          ) +
          label(180, 132, out ? '每份样品中有 2 个外界 Cl⁻' : '每份样品中有几个外界 Cl⁻？', pine, 15) +
          rep(6, (k) => {
            const x = 48 + 53 * k
            return !out
              ? ball(x, 175, 13, 'slate')
              : k === 0
                ? specimen(x, 175, 'Cl', 'jade', 15)
                : inner
                  ? specimen(x, 175, 'O', 'clay', 15)
                  : o(x, 175, 12, ivory, edge, 1.8)
          }) +
          label(
            180,
            219,
            i === 3 && done ? '内界有 5 份水，另有 1 份结晶水' : '六格表示配位位置，只标出配位原子',
            edge,
            14
          ),
        234
      )
    }

    islandMissions['C15-5'] = {
      title: '六向配位仪',
      crew: 'tower',
      brief: '给铬离子配齐六个位置，复原内界和外界',
      intro:
        '配位仪还记得样品里有几个配体，却丢了连接图。把各配体放回八面体的六个方向，用离子电荷和配位原子数交叉核对。',
      observe: lesson(
        '共用电子对从哪里来',
        '形成配位键时，一方提供孤电子对，另一方提供能接受它的空轨道。水分子也可以成为配体。',
        donate,
        [
          choice(
            '图中这根金属与水之间的配位键，最初由谁提供电子对？',
            [
              ['水分子的氧原子', '氧上的孤电子对可用于配位。'],
              ['水分子的氢原子', '氢已通过单键与氧相连，图中的孤电子对在氧上。'],
              ['金属离子 M', '这个模型中，金属离子提供空轨道来接受电子对。'],
            ],
            ['紫色双点画在哪个原子旁边？', '区分提供两个电子的一方和提供空轨道的一方。'],
            '水分子的氧原子提供一对孤电子，中心离子提供空轨道。直接与中心相连的氧叫配位原子，整个水分子是配体。'
          ),
        ]
      ),
      operate: device(
        '复原五个配体的连接图',
        tex`中心为 $\ce{Cr^3+}$，配位数为 6。中性乙二胺 en 用两个 N 配位，中性氨用一个 N，$\ce{Cl-}$ 用一个 Cl。只装入内界配体，灰圈是空位。`,
        {
          goal: '配离子恰有 5 个配体，净电荷为 ＋1，且所选配体恰好占满六个位置。',
          controls: [
            { name: en + ' 的个数', labels: ['0', '1', '2', '3'] },
            { name: '氨 NH₃ 的个数', labels: ['0', '1', '2', '3', '4'] },
            { name: '内界 Cl⁻ 的个数', labels: ['0', '1', '2'] },
          ],
          picture: assembly,
          meters: (v) => {
            const m = shell(v)
            return [
              ['已选配体总数', m.n + ' 个'],
              ['所需配位位置', m.direct + ' 个'],
              ['中心电荷数', '＋3'],
              ['所选配体电荷数之和', v[2] ? '−' + v[2] : '0'],
            ]
          },
          check: (v) => {
            const m = shell(v)
            if (m.direct > 6)
              return '六个位置已经用完，仍有配位原子没能接入。一个 en 占两个位置，先减少一些配体。'
            if (m.direct < 6) return '中心仍有空位。数一数每种配体能提供几个与铬直接相连的原子。'
            if (m.n !== 5)
              return m.n > 5
                ? '六个位置虽已占满，配体太多。试着把两个单齿配体换成一个双齿配体。'
                : '六个位置占满了，配体却偏少。试把一个双齿配体换成两个单齿配体。'
            return (
              m.charge === 1 ||
              '配体数和配位数都符合要求。现在只调整两种单齿配体的相对个数，核算配离子的净电荷。'
            )
          },
          hints: [
            '计配体时，一整个 en 只算一个。数配位原子时，同一个 en 提供两个 N。',
            '五个配体共占六个位置，多出来的一个位置由哪种双齿配体提供？',
            '中心电荷为 ＋3，要求配离子带 ＋1。内界只有氯离子带负电，余下的位置用中性配体填满。',
          ],
          pass: '一个 en、两个 NH₃ 和两个 Cl⁻，共五个配体，提供四个 N 和两个 Cl。配离子带 ＋1，若用 Cl⁻ 平衡电荷，还需一个外界氯离子。',
          submit: '检验连接图',
        }
      ),
      discover: lesson(
        '三个配体能否占满六个位置',
        tex`在 $[\mathrm{Ni}(\mathrm{en})_3]^{2+}$ 中，三个乙二胺都用自身两个 N 与镍直接配位。`,
        tris,
        [
          choice(
            '这个镍离子的配位数是多少？',
            [
              ['6', '每个乙二胺提供两个配位原子，共六个。'],
              ['3', '这是配体的数目。一个乙二胺能以两个原子同时配位。'],
              ['2', '上标是配离子的电荷数，不能据此确定配位数。'],
            ],
            [
              '从镍出发，数一数直接连到哪些原子。',
              '每条紫弧把同一配体的两个 N 归在一起。计配位数时，这两个 N 分别计入。',
            ],
            '三个配体共提供六个配位原子，配位数为 6。三个配体都呈电中性，所以 ＋2 的配离子电荷来自中心镍离子。'
          ),
        ]
      ),
      derive: lesson(
        '一个配体有两种配位原子',
        tex`某中性配合物为 $\ce{[M(G)2]}$。每个配体 $\ce{G-}$ 含一个 N 和两个 O，只用其中的 N 和一个 O 与中心配位。`,
        gly,
        [
          {
            prompt: '中心 M 的配位数是多少？',
            answer: 4,
            unit: '',
            decimals: 0,
            feedback: '逐个配体核对。两个氧中只有一个直接连接中心，氮也要计入。',
            hints: ['先数一个配体与中心相连的原子数。', '每个 G⁻ 提供一个 N 和一个 O，一共有两个 G⁻。'],
            why: '两个配体分别通过 N 和 O 配位，因此配位数为 2 × 2 ＝ 4。没有直接连到中心的氧不计入。',
          },
          {
            prompt: '全部配体的电荷数之和是多少？请填带符号的数。',
            answer: -2,
            unit: '',
            decimals: 0,
            feedback: '配体的总电荷按整个配体的电荷相加。不按配位原子数重复计算。',
            hints: ['一个 G⁻ 整体只带一个单位负电荷。', '两个 G⁻ 的总电荷数是 2 × (−1)。'],
            why: '每个 G⁻ 虽有两个配位原子，整体只计一次 −1。全部配体的电荷数之和为 −2。',
          },
          {
            prompt: 'M 的化合价是多少？请填带符号的数。',
            answer: 2,
            unit: '',
            decimals: 0,
            feedback: '中性配合物的净电荷为零。中心必须平衡全部配体的负电荷。',
            hints: ['把中心的化合价记为 x。', '列式 x ＋ (−2) ＝ 0。'],
            why: 'M 为 ＋2 价。这里有两个配体、四个配位原子，整个配合物电中性。配体数、配位数和电荷数分别回答不同的问题。',
          },
        ]
      ),
      guide: lesson(
        '氯化铬水合物中哪些水直接配位',
        tex`组成 $\ce{CrCl3*6H2O}$，Cr 配位数为 6。水和氯离子都是单齿配体。测定条件下只有外界 $\ce{Cl-}$ 立即与过量 $\ce{Ag+}$ 生成 $\ce{AgCl}$，忽略配体交换。`,
        hydrate,
        [
          {
            prompt: '样品立即生成多少毫摩尔氯化银？',
            answer: 0.8,
            unit: 'mmol',
            decimals: 2,
            feedback: '沉淀质量用毫克表示，摩尔质量可等值改写为毫克每毫摩尔。',
            hints: ['每 1 mmol AgCl 的质量为 143.5 mg。', '用 114.8 mg 除以 143.5 mg/mmol。'],
            why: tex`$n(\ce{AgCl})=\dfrac{114.8}{143.5}\ \mathrm{mmol}=0.80\ \mathrm{mmol}$。消耗外界氯离子的物质的量也为 0.80 mmol。`,
          },
          {
            prompt: '每个化学式单元中有几个外界氯离子？',
            answer: 2,
            unit: '个',
            decimals: 0,
            feedback: '沉淀对应整份样品中全部外界氯离子，还要与样品的物质的量作比。',
            hints: ['每摩尔外界氯离子生成一摩尔 AgCl。', '计算 0.80 mmol 与 0.40 mmol 的比值。'],
            why: '每个化学式单元有两个外界氯离子。总共三个氯离子，余下一个在内界与铬直接配位。',
          },
          {
            prompt: '与每个 Cr 直接配位的水分子有几个？',
            answer: 5,
            unit: '个',
            decimals: 0,
            feedback: '先从六个配位位置中扣除内界氯所占的位置。水分子的总数可以大于配位的水分子数。',
            hints: ['只有内界的氯离子占用配位位置。', '六个位置减去一个，剩下的位置各由一个水分子的氧占据。'],
            why: '内界由一个氯离子和五个水分子配位。六份水中还剩一份不直接与铬配位。',
          },
          choice(
            '哪种写法能同时表示配位关系和样品组成？',
            [
              [tex`$\ce{[Cr(H2O)5Cl]Cl2*H2O}$`, '内界六配位，外界两个氯离子，内外合计六份水。'],
              [tex`$\ce{[Cr(H2O)6]Cl3}$`, '这种写法有三个外界氯离子，与沉淀量不符。'],
              [tex`$\ce{[Cr(H2O)4Cl2]Cl*2H2O}$`, '这种写法只有一个外界氯离子，立即沉淀的量偏少。'],
              [tex`$\ce{[Cr(H2O)5Cl]Cl2}$`, '配位关系满足要求，还要核对原组成中的六份水。'],
            ],
            [
              '方括号内只写中心和直接配位的配体。',
              '方括号外写出能够立即沉淀的氯离子，并补齐未配位的那一份水。',
            ],
            tex`内界 $\ce{[Cr(H2O)5Cl]^2+}$ 的电荷由两个外界 $\ce{Cl-}$ 平衡，另有一份水。完整写法是 $\ce{[Cr(H2O)5Cl]Cl2*H2O}$。`
          ),
        ]
      ),
    }
  }

  // Ionic bookkeeping for a mixed-valence oxygen store. A displayed
  // proposal need not be electroneutral until its readings are reconciled.
  {
    function ledger([a, high, lost]) {
      const sr = 2 * a,
        la = 10 - sr,
        low = 10 - high,
        o = 30 - lost
      const A = la * 3 + sr * 2,
        B = low * 3 + high * 4
      return { la, sr, high, low, lost, o, A, B, delta: A + B - o * 2 }
    }
    // One lit window represents one millimole, never a lattice position.
    // The labelled masks remain identifiable in monochrome print.
    function rack(x, y, n, kind) {
      const fills = ['jade', 'ochre', 'azure', 'iris', 'clay']
      return rep(n, (k) => {
        const cell = kind(k),
          u = x + 20 * (k % 10),
          v = y + 21 * Math.floor(k / 10)
        if (cell === 5)
          return islandInk.group(
            o(u, v, 7, 'none', ivory, 1.55) +
              l(u - 3.5, v - 3.5, u + 3.5, v + 3.5, ivory, 1.3) +
              l(u - 3.5, v + 3.5, u + 3.5, v - 3.5, ivory, 1.3),
            'data-window="vacant"'
          )
        const code = ['La', 'Sr', 'Fe3', 'Fe4', 'O'][cell]
        return islandInk.group(
          cell % 2 ? panel(u - 8, v - 8, 16, 16, fills[cell], 3) : ball(u, v, 8.2, fills[cell]),
          'data-window="' + code + '"'
        )
      })
    }
    function ferrite(v, done) {
      const { sr, la, high, low, o: oxygen, lost } = ledger(v)
      const slot = lost * 2
      const spin = (k, d) => [
        Math.cos((Math.PI * (k + slot / 24)) / 3) * d,
        Math.sin((Math.PI * (k + slot / 24)) / 3) * d,
      ]
      const pipe = crisp(
        r(17, 37, 84, 10, ink) +
          r(20, 39, 81, 4, '#d5b07c') +
          r(20, 39, 71, 1, ivory) +
          r(17, 37, 10, 82, ink) +
          r(19, 39, 5, 77, '#d2af79') +
          r(20, 41, 1, 75, ivory) +
          r(58, 39, 10, 54, ink) +
          r(60, 40, 6, 49, '#acd1c5') +
          r(61, 42, 2, 45, white) +
          r(38, 107, 59, 13, ink) +
          r(38, 109, 59, 8, honey) +
          r(38, 110, 59, 2, ivory) +
          r(22, 123, 60, 60, ink) +
          r(25, 124, 54, 54, '#945f41') +
          r(28, 124, 48, 54, '#d4b181') +
          rep(
            4,
            (k) =>
              r(29, 128 + 12 * k, 46, 7, ink) + r(31, 129 + 12 * k, 42, 4, k < lost ? '#ffab68' : '#58817e')
          ) +
          r(16, 178, 72, 11, ink) +
          r(19, 180, 66, 5, '#a7d4c7') +
          r(20, 181, 54, 1, white)
      )
      const wheel = islandInk.group(
        o(52, 105, 38, '#402f44', ink, 2.4) +
          o(52, 105, 34, '#c8915e', '#fff4b2', 2) +
          o(52, 105, 29, '#245361', ink, 2) +
          rep(6, (j) => {
            const [a, b] = spin(j, 26),
              [u, z] = spin(j, 19)
            return l(52, 105, 52 + a, 105 + b, '#b0c8b4', 3.9) + ball(52 + u, 105 + z, 5.5, 'ochre')
          }) +
          ball(52, 105, 12, 'slate'),
        'data-oxygen-loss="' + lost + '"'
      )
      const key = (x, y, a, b, kind, alt, empty = false) =>
        ball(x, y - 4, 7.4, kind) +
        label(x + 43, y, a, ivory, 14) +
        (empty
          ? o(x + 95, y - 4, 7, 'none', ivory, 1.5) +
            l(x + 91, y - 8, x + 99, y, ivory, 1.5) +
            l(x + 91, y, x + 99, y - 8, ivory, 1.5)
          : panel(x + 88, y - 12, 16, 16, alt, 3)) +
        label(x + 141, y, b, ivory, 14)
      return card(
        '储氧材料计量板。镧 ' +
          la +
          '、锶 ' +
          sr +
          '、三价铁 ' +
          low +
          '、四价铁 ' +
          high +
          '、氧 ' +
          oxygen +
          '、氧空位 ' +
          lost +
          '，均以毫摩尔计。',
        seaview(111, 197, 2) +
          pipe +
          wheel +
          shelf(0, 189, 111, 10) +
          scope(101, 5, 252, 216) +
          key(135, 33, 'La³⁺', 'Sr²⁺', 'jade', 'ochre') +
          key(135, 86, 'Fe³⁺', 'Fe⁴⁺', 'azure', 'iris') +
          key(135, 138, 'O²⁻', '空位', 'clay', 'slate', true) +
          rack(138, 53, 10, (k) => (k < la ? 0 : 1)) +
          rack(138, 106, 10, (k) => (k < low ? 2 : 3)) +
          rack(138, 158, 30, (k) => (k < oxygen ? 4 : 5)) +
          // Leave the bottom oxygen row clear of the metal edging.
          glassLabel(52, 21, 82, '储氧轮') +
          label(180, 245, done ? '电荷已平衡，A 位含 4 mmol Sr²⁺' : '每格 1 mmol，空位用叉号标记', pine, 15) +
          label(180, 272, '按种类计数，不表示离子在晶体中的位置', edge, 14),
        286
      )
    }
    function perovskite(_, done) {
      return card(
        '理想立方模型。A 离子在顶点，B 离子在体心，氧离子在面心。各位点均占满。',
        cubicFrame(106, 102, 118, ['jade', null, 'clay', 'azure']) +
          rep(3, (j) => {
            const caption = (done ? ['A　8 ÷ 8', 'B　1 × 1', 'O　6 ÷ 2'] : ['A　顶点', 'B　体心', 'O　面心'])[
              j
            ]
            return inkCrystal.key(219, 52 + 52 * j, caption, ['jade', 'azure', 'clay'][j], 16)
          }) +
          label(
            180,
            218,
            done ? '每胞平均有 1 个 A、1 个 B、3 个 O' : '求三类位置的个数比，均无空位',
            pine,
            15
          ),
        234
      )
    }
    function deplete(_, done) {
      return card(
        '同一块储氧材料中，镧、锶和铁的总量不变。少了两个氧离子，只有铁可以变价。',
        label(180, 24, '局部计数　只画失氧前后需核对的部分') +
          rep(2, (j) => {
            const x = 89 + 182 * j
            return (
              label(x, 61, j ? '失氧后' : '失氧前') +
              rep(2, (k) => {
                const u = x + (k ? 26 : -26)
                return j
                  ? o(u, 98, 17, 'none', gray, 1.8) +
                      l(u - 7, 91, u + 7, 105, gray, 2) +
                      l(u - 7, 105, u + 7, 91, gray, 2)
                  : specimen(u, 98, 'O²⁻', 'clay', 18)
              }) +
              rep(6, (k) => {
                const u = x + ((k % 3) - 1) * 47,
                  y = k < 3 ? 149 : 188
                const reduced = j && k < 4
                return j && !done
                  ? o(u, y, 16, ivory, edge, 1.8) + label(u, y + 5, '？', edge)
                  : specimen(u, y, reduced ? '3＋' : '4＋', reduced ? 'azure' : 'iris', 17)
              }) +
              label(x, 232, j ? (done ? '四个铁降为三价' : '铁价态待核对') : '六个 Fe⁴⁺', edge, 14)
            )
          }) +
          islandInk.split(180, 43, 240) +
          label(180, 269, done ? '负电荷少 4 份，正电荷也少 4 份' : '只画出可能发生变价的六个铁离子', pine),
        283
      )
    }
    function doped(i, done) {
      const m = i > 0 || done,
        high = i > 1 || (i === 1 && done)
      return card(
        '另一种 MO 晶体。40 个氧离子对应 40 个阳离子位，其中有 3 个一价替位离子和 2 个空位。',
        label(180, 23, '40 个 O²⁻　对应 40 个阳离子位') +
          scope(30, 39, 300, 122) +
          rep(40, (k) => {
            const x = 63 + (k % 10) * 26,
              y = 62 + ((k / 10) | 0) * 25
            const dopant = k < 3,
              empty = k > 37,
              oxidized = high && k >= 3 && k < 10
            return empty
              ? o(x, y, 8, 'none', white, 1.6) +
                  l(x - 5, y - 5, x + 5, y + 5, white, 1.5) +
                  l(x - 5, y + 5, x + 5, y - 5, white, 1.5)
              : ball(x, y, 9, dopant ? 'ochre' : oxidized ? 'iris' : 'azure')
          }) +
          inkCrystal.key(35, 190, 'X⁺　3 个', 'ochre', 15) +
          inkCrystal.key(193, 190, high ? 'M²⁺　28 个' : m ? 'M　35 个' : 'M　？个', 'azure', 15) +
          label(180, 223, high ? '蓝色 M²⁺，紫色 M³⁺，叉号为空位' : '蓝色为 M，叉号表示 2 个空位', edge, 14) +
          label(
            180,
            254,
            i === 2 && done
              ? 'M³⁺ 占 M 的 7 ÷ 35 ＝ 20%'
              : high
                ? '7 个 M 需由二价改按三价计'
                : '只显示离子数量，不指定实际分布',
            pine,
            14
          ),
        269
      )
    }
    function cathode(i, done) {
      const B = i > 0 || done,
        O = i > 1 || (i === 1 && done),
        p = i > 2 || (i === 2 && done)
      return card(
        '层状氧化物由 LiMO₂ 变为每个 M 对应 0.60 个 Li 的新组成。M 为三价和四价，氧为负二价。',
        label(180, 24, '按 1 mol M 计，数量单位为 mol') +
          readings(
            42,
            [
              ['状态', 'Li⁺', 'M³⁺', 'M⁴⁺', 'O²⁻'],
              ['原样', '1', '1', '0', '2'],
              ['变化后', '0.60', '0.70', '0.30', O ? '1.95' : '？'],
            ],
            [80, 60, 66, 66, 65],
            (r, c) => r === 2 && (i === 0 ? c === 2 || c === 3 : i === 1 ? c === 4 : false),
            31
          ) +
          label(180, 170, B ? '变化后 M 平均为 ＋3.30 价' : '变化后，M 的平均价态是多少？', edge) +
          label(180, 203, O ? '每摩尔 M 少了 0.05 mol 氧原子' : '保留原有氧位，只允许形成氧空位', pine, 14) +
          label(
            180,
            237,
            i === 3 && done
              ? '4.00 mmol M 对应释放 0.10 mmol O₂'
              : p
                ? '氧位空缺率为 2.5%'
                : '缺失的氧全部按 O₂ 计',
            i === 3 && done ? brick : edge,
            15
          ),
        252
      )
    }

    islandMissions['C26-1'] = {
      title: '雾角储氧轮',
      crew: 'cell',
      brief: '由失氧量和平均价态找回混合金属的实际组成',
      intro:
        '储氧轮的材料会得氧和失氧。检测站留下两份报告，一份记录放出的气体，另一份记录铁的平均价态。用这两份证据重建材料的计量表。',
      observe: lesson(
        '先弄清每个晶胞提供多少位置',
        '从理想立方模型出发。A、B 表示两类阳离子，氧位全满。先把与邻胞共用的位置分摊给本胞。',
        perovskite,
        [
          choice(
            '在这个模型里，每胞 A 位、B 位和氧位的个数比是多少？',
            [
              ['1 ∶ 1 ∶ 3', '八个顶点合一份，体心独占，六个面心合三份。'],
              ['8 ∶ 1 ∶ 6', '这是投影图中画出的标记数，还没有按相邻晶胞数分摊。'],
              ['1 ∶ 1 ∶ 6', '每个面心处在两个晶胞的公共边界上。'],
            ],
            ['确定顶点、面心、体心分别属于几个晶胞。', '顶点除以八，面心除以二，体心全归本胞。'],
            tex`分摊后每胞一份 A、一份 B、三份 O，理想组成是 $\ce{ABO3}$。出现空位时，这个比例只给出位点数，还要乘各类位置的占有率。`
          ),
        ]
      ),
      operate: device(
        '复原检测时的组成',
        tex`离子模型中，A 位由 $\ce{La^3+}$ 与 $\ce{Sr^2+}$ 占满，B 位由 $\ce{Fe^3+}$ 与 $\ce{Fe^4+}$ 占满。A、B 两类位置各有 $10\ \mathrm{mmol}$。原有氧位全满，共 $30\ \mathrm{mmol}$，氧为 $-2$ 价。放氧后只有氧位可空缺。`,
        {
          goal: tex`复原放出 $0.50\ \mathrm{mmol}$ 氧气后的电中性组成，此时铁的平均价态为 $+3.20$。`,
          controls: [
            { name: 'A 位中 Sr²⁺ 的量 / mmol', labels: ['0', '2', '4', '6'] },
            { name: '四价铁的量 / mmol', labels: ['0', '1', '2', '3', '4'] },
            { name: '氧空位的量 / mmol', labels: ['0', '1', '2', '3'] },
          ],
          picture: ferrite,
          meters: (v) => {
            const s = ledger(v)
            return [
              ['La³⁺', s.la + ' mmol'],
              ['Fe³⁺', s.low + ' mmol'],
              ['O²⁻', s.o + ' mmol'],
            ]
          },
          check: (v) => {
            const s = ledger(v)
            if (s.lost !== 1)
              return s.lost
                ? '失氧量偏大。氧气含两个氧原子，每失去一个氧原子才空出一个氧位。'
                : '原样的氧位全满。放出氧气后，要在计量板上扣掉相应数量的氧。'
            if (s.high !== 2)
              return s.high > 2
                ? '铁的平均价态偏高。把一部分四价铁换回三价再核算。'
                : '铁的平均价态偏低。每个四价铁比三价铁多带一个单位正电荷。'
            if (s.delta)
              return s.delta > 0
                ? '正电荷过多。保持铁和氧的读数，试着把 A 位中的高价离子换成低价离子。'
                : '正电荷不足。检查 A 位中二价离子所占的比例是否太大。'
            return true
          },
          hints: [
            '先把氧气的量换成失去的氧原子量。保留这个设置，往下核对。',
            '若铁全是三价，平均为 ＋3。每把 1 mmol 三价铁换成四价，10 mmol 铁的平均价态升高 0.10。',
            '最后只改 A 位。把各栏的毫摩尔数乘电荷数，阳离子的和应等于氧离子负电荷数的绝对值。',
          ],
          pass: '剩余 29 mmol 氧离子。8 mmol 三价铁和 2 mmol 四价铁共提供 32 份正电荷。A 位需再提供 26 份，故有 6 mmol 镧离子和 4 mmol 锶离子。',
          submit: '核对检测报告',
        }
      ),
      discover: lesson(
        '失氧时哪一种铁变多',
        tex`保持金属组成不变。在这个离子计数模型里，每少两个 $\ce{O^2-}$，就放出一个 $\ce{O2}$。只允许铁在三、四价之间变化。`,
        deplete,
        [
          choice(
            '比较放氧前后两个电中性状态，少两个氧离子时，铁的计数如何变化？',
            [
              ['四个四价铁变成三价铁', '每下降一价少一份正电荷，共需少四份。'],
              ['两个四价铁变成三价铁', '少去的每个氧离子带两个单位负电荷。'],
              ['四个三价铁变成四价铁', '失氧后负电荷减少，再增加正电荷会扩大差额。'],
            ],
            ['先看两个氧离子合计带多少负电荷。', '新状态仍然电中性，正电荷与负电荷的绝对值应同增同减。'],
            tex`负电荷数的绝对值减小 4，正电荷数也应减小 4。因此四个 $\ce{Fe^4+}$ 变成 $\ce{Fe^3+}$，铁的平均价态下降。`
          ),
        ]
      ),
      derive: lesson(
        '低价替位和空位同时出现',
        tex`另一种理想晶体为 $\ce{MO}$。在 40 个阳离子位中，3 个由 $\ce{X+}$ 占据，2 个空缺。其余全是 $\ce{M^2+}$ 或 $\ce{M^3+}$。氧离子为 $\ce{O^2-}$，氧位全满。`,
        doped,
        [
          {
            prompt: '这组计数中实际有多少个 M 离子？',
            answer: 35,
            unit: '个',
            decimals: 0,
            feedback: '替位处有离子，但它不是 M。把替位和空位分开扣除。',
            hints: ['先从 40 个位置中扣掉无人占据的空位。', '剩余的是 X 和 M 合计的个数，再扣掉 X。'],
            why: '实际有 40 − 2 ＝ 38 个阳离子，其中 3 个是 X，所以有 35 个 M。',
          },
          {
            prompt: '其中有多少个三价 M？',
            answer: 7,
            unit: '个',
            decimals: 0,
            feedback: '将 M 全按二价估计时，别忘了三份 X 的正电荷。缺少的每份正电荷需要一个 M 升一价。',
            hints: ['40 个氧离子共需要 80 份正电荷。', '若 M 全是二价，已有 35 × 2 ＋ 3 份正电荷。'],
            why: '还差 80 − 73 ＝ 7 份正电荷，故有 7 个三价 M。也可以按缺陷核对，三个低价替位合计少 3 份，两个空位合计少 4 份。',
          },
          {
            prompt: '三价 M 占实际 M 离子的百分之几？',
            answer: 20,
            unit: '%',
            decimals: 0,
            feedback: '题目要比较的是同一元素的两种价态。分母应排除空位和替位的 X。',
            hints: ['在图上只数蓝色和紫色两种 M。', '以三价 M 的个数除以全部 M 的个数，再乘 100%。'],
            why: '7 个三价 M 占 35 个 M 的 20%。若除以 40，算出的是三价 M 占所有阳离子位的比例。',
          },
        ]
      ),
      guide: lesson(
        '从层状氧化物反推出氧空位',
        tex`层状材料的初始组成为 $\ce{LiMO2}$。部分锂和氧离开后，M 的总量不变。检测发现每摩尔 M 对应 $0.60\ \mathrm{mol}$ 的 $\ce{Li+}$，M 中有 $30\%$ 为四价，其余为三价。氧仍为 $-2$ 价。`,
        cathode,
        [
          {
            prompt: '变化后 M 的平均价态是多少？',
            answer: 3.3,
            unit: '',
            decimals: 2,
            feedback: '这里要求平均值。每种价态都要乘上它在 M 中的比例。',
            hints: ['四价占 30%，那么三价占多少？', '计算 3 × 0.70 ＋ 4 × 0.30。'],
            why: '平均价态为 ＋3.30。这个数用于总电荷计算，单个 M 离子在该模型中只按三价或四价计。',
          },
          {
            prompt: '变化后每摩尔 M 对应多少摩尔氧离子？',
            answer: 1.95,
            unit: 'mol',
            decimals: 2,
            feedback: '总正电荷还包括锂离子。每个氧离子平衡两个单位正电荷。',
            hints: ['把锂和 M 的贡献分别写出。', '设所求量为 x mol，列式 0.60 ＋ 3.30 ＝ 2x。'],
            why: '按 1 mol M 计，需 1.95 mol 氧离子。与原有的 2 mol 氧位相比，出现了 0.05 mol 空位。',
          },
          {
            prompt: '氧空位占原有氧位的百分之几？',
            answer: 2.5,
            unit: '%',
            decimals: 1,
            feedback: '分母要用原有氧位数。按一个 M 计，有两个氧位。',
            hints: ['用原有氧位减去实际氧离子求空位数。', '空缺率 ＝ 空位数 ÷ 变化前的氧位总数。'],
            why: '空缺率为 0.05 ÷ 2 × 100% ＝ 2.5%。',
          },
          {
            prompt: tex`若缺失的氧全部变成 $\ce{O2}$，含 $4.00\ \mathrm{mmol}$ 的 M 的样品共释放多少毫摩尔氧气？`,
            answer: 0.1,
            unit: 'mmol',
            decimals: 2,
            feedback: '两个氧原子才能组成一个氧分子。仔细核对样品中 M 的物质的量。',
            hints: [
              '每 1 mmol M 对应缺失 0.05 mmol 氧原子。',
              '先乘 4.00，再按氧原子与氧分子的个数比 2 ∶ 1 换算。',
            ],
            why: tex`缺失的氧原子为 $4.00\times0.05=0.20\ \mathrm{mmol}$，两两组成氧分子，故 $n(\ce{O2})=0.10\ \mathrm{mmol}$。`,
          },
        ]
      ),
    }
  }

  // Idealised esterification. Total extent x after withdrawing d moles
  // of water satisfies x(x-d) = K(a-x)(b-x). We evaluate the smaller
  // root in rationalised form and check unrounded readings throughout.
  {
    const batchNames = ['低温', '中温', '高温']
    const formula = tex`$\ce{A + B <=> E + W}$`
    const mol = (x) => x.toFixed(3) + ' mol'
    function batch([t, i, j]) {
      const K = [8, 4, 2][t],
        cycle = [75, 50, 40][t]
      const a = i + 1,
        b = 6 - a
      function root(d) {
        const q = 6 * K - d
        return (2 * K * a * b) / (q + Math.sqrt(q * q - 4 * (K - 1) * K * a * b))
      }
      const first = root(0),
        loss = (first * j) / 4,
        last = root(loss)
      return { t, a, b, j, K, cycle, first, loss, last, remain: a - last }
    }
    function productionTank(cx, t, k, value) {
      // These are fraction bars on the gauges, not levels of immiscible
      // liquids in the reactors. The chemistry uses a single liquid phase.
      const mask = k ? 'jade' : 'ochre',
        x = cx - 55
      const blueLight = ['#b7eaec', '#f7d689', '#ffa881'][t]
      const lightBox = crisp(
        chip(x, 42, 110, 107, ink, 7) +
          chip(x + 2, 44, 106, 103, '#5b8188', 6) +
          chip(x + 5, 45, 100, 98, '#c4e1d7', 5) +
          r(x + 6, 50, 98, 3, ivory) +
          r(x + 4, 64, 4, 74, '#8cbab9') +
          r(x + 98, 65, 6, 70, '#709da4') +
          r(x + 7, 56, 2, 76, '#fafddb') +
          r(x + 95, 55, 2, 79, '#f3fff7') +
          rep(2, (j) => panel(cx - 50, 57 + 67 * j, 100, 15, mask, 4)) +
          panel(cx - 43, 72, 86, 52, 'slate', 3) +
          chip(cx - 39, 76, 78, 44, ink) +
          rep(2, (j) => r(x + 14 + 74 * j, 145, 9, 19, ink) + r(x + 15 + 74 * j, 146, 4, 15, '#aeab94')) +
          r(cx - 36, 145, 72, 13, ink) +
          rep(6, (j) => r(cx - 33 + j * 11, 148, 9, 6, j < (t + 1) * 2 ? blueLight : '#4f6670'))
      )
      // Same 0…5 mol scale for both substance gauges.
      const height = 14,
        fill = (70 * value) / 5,
        y = 99
      const gauge = islandInk.group(
        crisp(
          r(cx - 35, y, 70, height, '#4c6875') +
            r(cx - 35, y, fill, height, k ? '#ffd179' : '#6ce4cc') +
            r(cx - 35, y, fill, 2, white) +
            rep(4, (j) => r(cx - 21 + 14 * j, y + 7, 1.5, 7, ink))
        ),
        'data-meter-mol="' + value + '"'
      )
      return (
        lightBox +
        gauge +
        label(cx, 93, k ? '余酸 A' : '酯 E', ivory, 14) +
        glassLabel(cx, 23, 112, k ? '第二次平衡' : '第一次平衡')
      )
    }
    function lineView(v, done) {
      const s = batch(v),
        slider = s.j * 8
      const lamp = (u, j) =>
        crisp(
          chip(u, 127, 11, 27, ink) +
            r(u + 2, 129, 7, 23, j < s.j ? '#57dbef' : '#46636f') +
            r(u + 2, 129, 2, 18, j < s.j ? ivory : '#829aa5')
        )
      return card(
        batchNames[s.t] +
          '，初始酸 ' +
          s.a +
          ' mol，醇 ' +
          s.b +
          ' mol。第一次平衡生成酯 ' +
          mol(s.first) +
          '，抽走水 ' +
          mol(s.loss) +
          '。第二次平衡余酸 ' +
          mol(s.remain) +
          '。',
        seaview(360, 169, 1) +
          crisp(
            r(78, 82, 205, 18, ink) +
              r(78, 85, 205, 12, '#578188') +
              r(78, 85, 205, 7, '#e9ad54') +
              r(78, 86, 205, 2, '#fef2b7') +
              rep(
                4,
                (j) =>
                  r([130, 135, 219, 224][j], 80, 5, 22, ink) +
                  r([131, 136, 220, 225][j], 81, 3, 20, '#94b8b0')
              ) +
              r(174, 76, 13, 65, ink) +
              r(177, 78, 7, 63, s.j ? '#6ddcec' : '#6c8b86') +
              panel(147, 119, 66, 41, 'slate', 4)
          ) +
          rep(4, (j) => lamp(154 + j * 14, j)) +
          glassLabel(180, 23, 77, '除水') +
          crisp(
            r(154, 58, 53, 15, ink) +
              r(156, 60, 49, 8, '#f3b771') +
              r(156, 61, 49, 2, ivory) +
              r(158 + slider, 52, 11, 27, ink) +
              r(160 + slider, 54, 7, 22, '#b84236') +
              r(160 + slider, 55, 3, 18, '#ffc784')
          ) +
          arrow(149, 90, 211, 90, ink, 2.4, 9) +
          (s.j ? arrow(180, 99, 180, 117, blue, 2.2, 7) : l(173, 106, 187, 106, brick, 3)) +
          productionTank(70, s.t, 0, s.first) +
          productionTank(290, s.t, 1, s.remain) +
          shelf(0, 161, 360, 10, 'slate') +
          label(180, 196, '表盘每格 1 mol，管线中间只除一次水', edge, 14) +
          label(56, 232, '投料', ink, 15) +
          rep(6, (j) => {
            const x = 101 + 42 * j
            return (
              panel(x - 17, 209, 34, 32, j < s.a ? 'clay' : 'azure', 3) +
              islandInk.label(x, 230, j < s.a ? 'A' : 'B', ink, 16)
            )
          }) +
          label(
            180,
            273,
            done
              ? '每批最终得到酯 ' + mol(s.last)
              : batchNames[s.t] + '　K ＝ ' + s.K + '　单批用时 ' + s.cycle + ' min',
            pine,
            15
          ),
        289
      )
    }
    function shortRuns(_, done) {
      return card(
        '相同的投料，两档温度。测量反应开始后五分钟及各自达到平衡时的酯量。',
        label(180, 23, '酸、醇各投 2.00 mol，起始无酯和水') +
          readings(
            44,
            [
              ['温度', '5 min 时酯量', '平衡时酯量'],
              ['较低', '0.60 mol', done ? '1.50 mol' : '未公布'],
              ['较高', '1.00 mol', done ? '1.20 mol' : '未公布'],
            ],
            [77, 129, 125],
            (row, col) => (row === 2 && col === 1) || (done && row === 1 && col === 2),
            37
          ) +
          label(
            180,
            197,
            done ? '短时间内较高温生成更多，平衡时次序反转' : '两次 5 min 读数均未达到平衡',
            pine,
            14
          ),
        214
      )
    }
    function compare(_, done) {
      return card(
        '同温同量进料，第一次平衡记录相同。甲只移去一半水，乙加入一种不参与反应的溶剂，混合液体积加倍。',
        label(180, 25, '由相同平衡态出发，温度不变') +
          rep(2, (j) => {
            const x = 90 + j * 180
            return (
              label(x, 61, j ? '乙　加溶剂' : '甲　移去水', edge) +
              rep(4, (k) => {
                const h = j || k === 3 ? 32 : 64,
                  u = x - 54 + 36 * k
                return (
                  crisp(
                    chip(u - 12, 81, 24, 66, ink) +
                      r(u - 10, 83, 20, 62, '#dfe9e1') +
                      r(u - 10, 146 - h * 0.97, 20, h * 0.97, k === 3 ? sea : teal) +
                      r(u - 10, 113, 20, 1, ivory)
                  ) + label(u, 169, ['A', 'B', 'E', 'W'][k])
                )
              }) +
              label(
                x,
                206,
                done ? (j ? 'Q ＝ K' : 'Q ＝ K ÷ 2') : j ? '四者都变为原来一半' : '只有 W 变为一半',
                pine,
                14
              )
            )
          }) +
          islandInk.split(180, 39, 211) +
          label(180, 242, '柱高表示改变瞬间各物质的浓度与原值之比', edge, 14),
        256
      )
    }
    function stageOne(i, done) {
      const spent = i || done,
        equilibrium = i > 1 || (i === 1 && done),
        removed = i > 2 || (i === 2 && done),
        last = i === 3 && done
      if (i < 2)
        return card(
          '检验第一批记录。初始投酸三摩尔、醇两摩尔，无产物。第一次平衡时，余醇一摩尔。',
          label(180, 24, 'A ＋ B ⇌ E ＋ W　　数量单位 mol') +
            readings(
              41,
              [
                ['阶段', 'A', 'B', 'E', 'W'],
                ['初始', '3.00', '2.00', '0', '0'],
                [
                  '变化',
                  spent ? '−1.00' : '？',
                  spent ? '−1.00' : '？',
                  spent ? '＋1.00' : '？',
                  spent ? '＋1.00' : '？',
                ],
                ['平衡', spent ? '2.00' : '？', '1.00', spent ? '1.00' : '？', spent ? '1.00' : '？'],
              ],
              [77, 62, 62, 69, 69],
              (r, c) => r === 3 && c === 2,
              34
            ) +
            label(
              180,
              218,
              equilibrium
                ? 'K ＝ (1 × 1) ÷ (2 × 1) ＝ 0.50'
                : spent
                  ? '反应中各变化量的绝对值相等'
                  : '从醇 B 前后的量确定反应进度',
              pine,
              15
            ),
          237
        )
      return card(
        '第一次平衡后移出水 0.60 mol。由除水后的数据计算反应商，核对第二次平衡的组成。',
        label(180, 23, '温度保持不变，K ＝ 0.50，数量单位 mol') +
          readings(
            40,
            [
              ['阶段', 'A', 'B', 'E', 'W'],
              ['平衡一', '2.00', '1.00', '1.00', '1.00'],
              ['除水后', '2.00', '1.00', '1.00', '0.40'],
              [
                '平衡二',
                last ? '1.80' : '？',
                i === 3 ? '0.80' : '？',
                last ? '1.20' : '？',
                last ? '0.60' : '？',
              ],
            ],
            [77, 64, 64, 64, 64],
            (r, c) => (r === 2 && c === 4) || (r === 3 && i === 3 && c === 2),
            32
          ) +
          label(180, 202, removed ? '除水瞬间 Q ＝ 0.20' : '只移出 0.60 mol 水', pine) +
          label(
            180,
            230,
            last
              ? '复核　1.20 × 0.60 ÷ (1.80 × 0.80) ＝ 0.50'
              : i === 3
                ? '第二次平衡余醇实测 0.80 mol'
                : '抽走水不直接改变另外三种物质的量',
            edge,
            14
          ),
        246
      )
    }
    function parallel(i, done) {
      const left = i || done,
        first = i > 1 || (i === 1 && done),
        second = i > 2 || (i === 2 && done)
      return card(
        '起始只有十摩尔 X。低温平衡时，产物 Y 六摩尔，Z 两摩尔。高温平衡时，Y 五摩尔，Z 四摩尔。',
        label(180, 22, '平行反应　X ⇌ Y　　 X ⇌ Z') +
          readings(
            37,
            [
              ['平衡量 / mol', 'X', 'Y', 'Z'],
              ['低温', left ? '2' : '？', '6', '2'],
              ['高温', left ? '1' : '？', '5', '4'],
            ],
            [124, 70, 70, 70],
            (r, c) => r && c === (i < 1 ? 1 : i === 2 ? 3 : 2),
            31
          ) +
          label(180, 158, 'X ⇌ Y 的平衡常数' + (first ? '　低温 3　高温 5' : '　？'), pine, 15) +
          label(180, 190, 'X ⇌ Z 的平衡常数' + (second ? '　低温 1　高温 4' : '　？'), blue, 15) +
          label(
            180,
            224,
            i === 3 && done ? '高温时 X 总转化更多，Y 的量却更少' : '只投 X，每次 10 mol，两组均已达到平衡',
            edge,
            14
          ),
        238
      )
    }

    islandMissions['C26-2'] = {
      title: '双釜香料坊',
      crew: 'tower',
      brief: '分配酸和醇，选择温度与除水比例，按时交足香料',
      intro:
        '香料坊把一次反应分成两段，途中可以单独移出水。比起只看转化率，船长更关心每批究竟能交付多少酯，以及要等多久。',
      observe: lesson(
        '五分钟的产量能说明什么',
        tex`采用理想均相液体模型。酸 A 与醇 B 生成酯 E 和水 W，只有 ${formula}。两次实验体积相同，均在各自的恒温条件下进行。`,
        shortRuns,
        [
          choice(
            '只看两个未平衡的读数，哪项判断有充分依据？',
            [
              ['较高温组前五分钟生成酯的平均净速率更大', '相同时间和体积内，酯的净生成量更多。'],
              ['较高温组的平衡常数更大', '这里只得到了五分钟内的净生成量，缺少平衡组成。'],
              ['较高温组的瞬时净速率始终更大', '两次测量不能显示五分钟里每一时刻的速率。'],
            ],
            ['核对读数对应的时刻、起始量和体积。', '单位时间内浓度的总变化量刻画的是哪一种速率？'],
            '前五分钟，高温组平均净速率更大。后来测得高温组平衡酯量反而更少。比较反应限度需要达到平衡后的数据。'
          ),
        ]
      ),
      operate: device(
        '用两次平衡完成一批交货',
        tex`${formula}。总共投 $6\ \mathrm{mol}$ 酸 A 和醇 B，起始无酯 E 和水 W。第一釜平衡后，只移去选定比例的水，其余全部转入第二釜，在同一温度下再次平衡。单批用时含两次平衡和周转时间，均为模拟数据。`,
        {
          goal: tex`每批不超过 $55\ \mathrm{min}$，最终至少交付 $2.40\ \mathrm{mol}$ 酯。用投酸量和最终余酸量核算产量。`,
          controls: [
            { name: '两釜温度', labels: batchNames },
            { name: '投酸量 ∶ 投醇量', labels: ['1 ∶ 5', '2 ∶ 4', '3 ∶ 3', '4 ∶ 2', '5 ∶ 1'] },
            { name: '移走第一釜中水的比例', labels: ['0%', '25%', '50%', '75%', '100%'] },
          ],
          picture: lineView,
          meters: (v) => {
            const s = batch(v)
            return [
              ['第一釜酯量', mol(s.first)],
              ['移出的水', mol(s.loss)],
              ['最终余酸量', mol(s.remain)],
              ['单批用时', s.cycle + ' min'],
            ]
          },
          check: (v) => {
            const s = batch(v)
            if (s.cycle > 55) return '这一档到交货时还没完成整批周转。先选出能按时结束的温度。'
            if (Math.min(s.a, s.b) < 2.4)
              return '即使把投得少的一种原料全部消耗完，酯量也不够。根据酸和醇的化学计量比重新分料。'
            if (s.last >= 2.4) return true
            if (s.j < 4) return '最终酯量等于投酸量减余酸量，目前还不够。可以在两次平衡之间移出更多水。'
            return '已经尽可能除水。这一档温度的平衡常数偏小，在能按时结束的温度中再作比较。'
          },
          hints: [
            '先按单批用时筛选温度。把两釜看成一个整体，酯量等于酸的净消耗量。',
            '每生成一摩尔酯，需要各耗一摩尔酸和醇。若其中一种不足 2.40 mol，怎样调温也不够。',
            '维持配比不变，先比较不同除水量的效果。按相同除水比例再比较剩下的温度档，寻找最终余酸最少的一组。',
          ],
          pass: (v) =>
            '酸醇各 3 mol，中温时第一釜有 2 mol 酯和等量水。全部移出这批水，再次平衡后余酸 ' +
            mol(batch(v).remain) +
            '，可交付 ' +
            mol(batch(v).last) +
            ' 酯，用时 50 min。',
          submit: '核算本批交货量',
        }
      ),
      discover: lesson(
        '水的浓度减半，结果一样吗',
        tex`在另一批 ${formula} 已平衡的理想溶液中做两种比较。甲只移去一半 W，假设体积不变。乙加入惰性溶剂，把溶液稀释到原体积的两倍。温度不变。`,
        compare,
        [
          choice(
            '比较操作瞬间的反应商，哪项正确？',
            [
              [tex`甲 $Q<K$，乙 $Q=K$`, '甲只改变反应商中的一个因子。乙使分子、分母按相同比例减小。'],
              [tex`两者均为 $Q<K$`, '乙还使 A、B、E 三者的浓度减半，需要完整代入。'],
              [tex`甲 $Q>K$，乙 $Q=K$`, 'W 为生成物，它的浓度出现在分子中，移出它使 Q 减小。'],
            ],
            [
              tex`写出 $Q=\dfrac{c(\mathrm E)c(\mathrm W)}{c(\mathrm A)c(\mathrm B)}$。`,
              '甲只把分子中的一个因子减半。乙则让四个因子都减半。',
            ],
            tex`甲的 $Q$ 降至 $K/2$，净反应正向进行。乙的分子、分母同时变为原来的四分之一，$Q=K$，平衡组成的物质的量不变。`
          ),
        ]
      ),
      derive: lesson(
        '把抽走的水记在哪一步',
        tex`新批次仍按 ${formula} 计算。只移水一次，无其他损失。反应商用同一溶液中的四种浓度表示，体积因子可约去。`,
        stageOne,
        [
          {
            prompt: '第一次平衡时生成了多少摩尔酯 E？',
            answer: 1,
            unit: 'mol',
            decimals: 2,
            feedback: '从进料到第一次平衡还没有除水。找出醇 B 的起始量和剩余量。',
            hints: ['先求消耗的醇，再换算酯。', '每消耗 1 mol B，生成 1 mol E。'],
            why: 'B 由 2.00 mol 减少到 1.00 mol，消耗 1.00 mol。反应系数都是 1，生成的酯和水也各有 1.00 mol。',
          },
          {
            prompt: '由第一次平衡的读数求本批温度下的平衡常数。',
            answer: 0.5,
            unit: '',
            decimals: 2,
            feedback: '用平衡行里酸和醇的剩余量作分母。两者剩余量不同。',
            hints: [
              '将每个浓度写成物质的量除以同一体积。',
              '约去体积后，用酯量乘水量，除以酸量和醇量的乘积。',
            ],
            why: tex`$K=\dfrac{1.00\times1.00}{2.00\times1.00}=0.50$。此时酸、醇的平衡量不同，分母不能写成其中一种的平方。`,
          },
          {
            prompt: '只移出 0.60 mol 水。移出瞬间反应商为多少？',
            answer: 0.2,
            unit: '',
            decimals: 2,
            feedback: '外部移出不是化学反应，不能同时扣掉相同物质的量的酯。',
            hints: [
              '水的量变为 1.00 − 0.60 ＝ 0.40 mol。',
              '酯、酸、醇的量保持在第一次平衡值，替换水这一项。',
            ],
            why: tex`$Q=\dfrac{1.00\times0.40}{2.00\times1.00}=0.20<K$。第二釜中还会净生成酯和水。`,
          },
          {
            prompt: '第二次平衡时余醇实测 0.80 mol。此时釜内有多少摩尔水？',
            answer: 0.6,
            unit: 'mol',
            decimals: 2,
            feedback: '从移水后的组成开始算第二次变化。只加上第二釜新生成的水。',
            hints: [
              '酸、醇在第二釜又各消耗了多少？',
              '醇从 1.00 mol 减少到 0.80 mol，生成的水加到原有 0.40 mol 上。',
            ],
            why: tex`釜内水量为 $0.40+0.20=0.60\ \mathrm{mol}$。酸、醇、酯分别为 1.80、0.80、1.20 mol。代回得到 $Q=0.50=K$，记录自洽。`,
          },
        ]
      ),
      guide: lesson(
        '两条反应都消耗原料，怎样保住目标产量',
        tex`另一条生产线有两条可逆反应 $\ce{X(g) <=> Y(g)}$、$\ce{X(g) <=> Z(g)}$。Y 是目标产物，Z 是副产物。每次只投 $10\ \mathrm{mol}$ 的 X，无物料进出，按理想气体处理。`,
        parallel,
        [
          {
            prompt: '高温组达到平衡时还剩多少摩尔 X？',
            answer: 1,
            unit: 'mol',
            decimals: 0,
            feedback: '目标产物和副产物都来自 X。每条反应都消耗 X。',
            hints: ['两条反应的气体化学计量数之和在反应前后都不变。', '用 10 mol 减去平衡时 Y 和 Z 的总量。'],
            why: '高温组余 X 为 10 − 5 − 4 ＝ 1 mol。同样计算，低温组余 X 为 10 − 6 − 2 ＝ 2 mol。',
          },
          choice(
            tex`对 $\ce{X(g) <=> Y(g)}$，从低温到高温，平衡常数怎样变化？`,
            [
              ['由 3 增到 5', '分别用同一组的平衡 Y 量除以 X 量。'],
              ['由 6 减到 5', '只比较了 Y 的量。生成物和反应物的平衡浓度都要代入。'],
              ['由 0.6 减到 0.5', '分母用了 X 的起始量。这里应取 X 的平衡量。'],
            ],
            ['同一反应器内用浓度比计算，体积可约去。', '分别计算低温的 6 ÷ 2 和高温的 5 ÷ 1。'],
            tex`$K_{\mathrm Y}=n(\mathrm Y)/n(\mathrm X)$，从 3 增到 5。升温使这个平衡常数增大，说明该温度范围内生成 Y 的正反应吸热。`
          ),
          {
            prompt: tex`对副反应 $\ce{X(g) <=> Z(g)}$，高温平衡常数是低温的几倍？`,
            answer: 4,
            unit: '倍',
            decimals: 0,
            feedback: '分别求两次的 Z 与 X 的平衡量之比，再比较两者。不要只比较 Z。',
            hints: ['低温组的 Z 与 X 都是 2 mol。', '高温组的 Z 是 4 mol，X 是 1 mol。'],
            why: '副反应平衡常数从 1 增至 4，是原来的 4 倍。升温后副产物也消耗了更多的 X。',
          },
          choice(
            '如果只追求同等进料下每批平衡时能得到更多 Y，应怎样选？',
            [
              ['选低温，低温组的 Y 多 1 mol', '直接比较同量进料下的目标产物，低温 6 mol，高温 5 mol。'],
              ['选高温，因为 X 的总转化率更大', '多转化的 X 也可能进入副反应。检查高温组生成了多少 Z。'],
              [
                '选高温，因为生成 Y 的平衡常数更大',
                '平衡常数决定 Y 与剩余 X 的比值，剩余 X 的量也受副反应影响。',
              ],
            ],
            ['把 X 的总转化量分成 Y 和 Z 两项。', '目标要求比较的是 Y 本身的平衡量，还需要反应时间吗？'],
            tex`两条反应达到共同平衡时，$n(\mathrm Y)=10K_{\mathrm Y}/(1+K_{\mathrm Y}+K_{\mathrm Z})$，单位为 mol。低温得 6 mol，高温得 5 mol。若还要比较单位时间产量，需另查批次用时。`
          ),
        ]
      ),
    }
  }

  // Molecular and thermal instruments. Dimensions in the cutaways
  // distinguish dial readings from projections of microscopic models.
  function sight(x, y, name, value, kind = 'slate', w = 88) {
    return (
      panel(x - w / 2, y - 27, w, 54, kind, 4) +
      crisp(chip(x - w / 2 + 5, y - 22, w - 10, 44, '#112f3e')) +
      label(x, y - 8, name, '#c1e5e0', 14) +
      label(x, y + 16, value, '#ffedaa', 16)
    )
  }
  function reader(x, y, width, head, entry, accent = teal) {
    return (
      crisp(chip(x, y, width, 53, accent, 3) + chip(x + 1.6, y + 1.6, width - 3.2, 49.8, '#eff8f2', 2)) +
      label(x + width / 2, y + 20, head, edge, 14) +
      label(x + width / 2, y + 43, entry, accent, 16)
    )
  }

  {
    // A 12–6 potential with minimum at r0 and well depth 4 × 10^-21 J.
    // x = r/r0. The probe stops come from exact energy intersections.
    const ep = (x) => 4 * (1 - x ** -6) ** 2
    const stops = [5, 1, 0, 0.5, 2, 3.5].map((u, k) => {
      const side = Math.sign(k - 2),
        ratio = (1 - side * Math.sqrt(u / 4)) ** (-1 / 6)
      return { u, ratio, name: 'ABCDEF'[k], force: side > 0 ? '引力' : side < 0 ? '斥力' : '合力为零' }
    })
    const energy = (n, ref) => n - (ref ? 0 : 4)
    const show = (n) => n.toFixed(1).replace('-', '−')
    function run([a, b, ref]) {
      const start = stops[a],
        finish = stops[b]
      return {
        start,
        finish,
        ref,
        u: energy(start.u, ref),
        v: energy(finish.u, ref),
        work: start.u - finish.u,
      }
    }
    function probe(cx, item, initial) {
      const x = cx - 55,
        x2 = x + 57 * item.ratio,
        y = 47
      const color = initial ? 'jade' : 'ochre',
        inward = item.ratio > 1
      return islandInk.group(
        scope(cx - 86, 4, 172, 70) +
          crisp(
            r(cx - 72, y + 10, 144, 5, ink) +
              r(cx - 71, y + 11, 142, 2, '#70a2a0') +
              rep(13, (j) => r(x + 8 * j, y + 8, 1, 4, '#d4e2bf')) +
              panel(x - 8, y + 7, 16, 10, 'slate') +
              panel(x2 - 8, y + 7, 16, 10, color)
          ) +
          islandInk.dash(x, y, x2, y, '#a9c2bf', 1.2) +
          ball(x, y, 10, 'slate') +
          ball(x2, y, 10, color) +
          (item.ratio === 1
            ? ''
            : arrow(x2 + (inward ? -11 : 11), y, x2 + (inward ? -32 : 32), y, '#ffdc83', 2.7, 8)) +
          label(cx, 27, (initial ? '起点 ' : '终点 ') + item.name + '　' + item.force, ivory, 14),
        'data-stop="' + item.name + '" data-distance="' + item.ratio + '"'
      )
    }
    function graph({ start, finish, ref }, trace = false) {
      const x = (a) => 44 + (a - 0.86) * 352,
        y = (u) => 239 - u * 24
      const coord = (pt) => [x(pt.ratio), y(pt.u)]
      const curveAt = (ratio) => [x(ratio), y(ep(ratio))]
      const snapshot = (pt, a) =>
        a
          ? o(...coord(pt), 7.1, 'none', teal, 3.4)
          : crisp(chip(x(pt.ratio) - 4, y(pt.u) - 4, 8, 8, brick, 1.2))
      return (
        rep(6, (k) => {
          const top = y(k),
            onZero = energy(k, ref) === 0
          return (
            l(39, top, 339, top, onZero ? plum : line, onZero ? 1.9 : 1, onZero ? '6 4' : 'none') +
            t(30, top + 5, String(energy(k, ref)).replace('-', '−'), onZero ? plum : gray, 14, 'end')
          )
        }) +
        label(104, 94, '势能 / (10⁻²¹ J)', ink, 15) +
        label(277, 94, '紫虚线为零势能', plum, 14) +
        curve(curveAt, stops[0].ratio, 1.685, edge, 2.4, 180) +
        (trace
          ? curve(
              curveAt,
              Math.min(start.ratio, finish.ratio),
              Math.max(start.ratio, finish.ratio),
              brick,
              3.7,
              170
            )
          : '') +
        arrow(39, 245, 39, 102, ink, 1.5, 7) +
        arrow(39, 250, 341, 250, ink, 1.5, 7) +
        stops
          .map((pt) => {
            const [a, b] = coord(pt)
            return (
              islandInk.dash(a, b, a, 251, '#779f95', 1.1, '3 3') +
              o(a, b, 3.4, ivory, ink, 1.8) +
              l(a, 250, a, 254, ink, 1.4) +
              label(a, 271, pt.name, pt === start ? teal : pt === finish ? brick : ink, 15)
            )
          })
          .join('') +
        snapshot(start, true) +
        snapshot(finish, false) +
        label(335, 271, 'r', edge, 15)
      )
    }
    function potential(v, done) {
      const d = run(v)
      return card(
        '势能随分子间距变化。起点 ' +
          d.start.name +
          '，终点 ' +
          d.finish.name +
          '。右侧分子的受力箭头只表示方向。' +
          (d.ref ? '以平衡距离处为势能零点。' : '以无穷远处为势能零点。'),
        probe(91, d.start, true) +
          probe(269, d.finish, false) +
          graph(d, done) +
          o(29, 293, 6.4, 'none', teal, 2.7) +
          label(67, 298, '起点', edge, 14) +
          crisp(chip(112, 288, 10, 10, brick)) +
          label(153, 298, '终点', edge, 14) +
          label(264, 298, done ? '净功 ＋1.0 × 10⁻²¹ J' : 'C 为平衡距离', pine, 14),
        313
      )
    }

    function pollen(x, y, size) {
      return g(
        x,
        y,
        rep(11, (k) => ball(...islandInk.xy(0, 0, 15.5, (360 * k) / 11), 4.8, 'sand')) +
          ball(0, 0, 16.3, 'ochre') +
          crisp(
            rep(11, (k) => r(-9 + ((k * 7) % 18), -8 + ((k * 5) % 16), 2, 2, k % 2 ? '#9c5b3a' : '#fff6bf'))
          ),
        0,
        size / 20
      )
    }
    function brownian(_, done) {
      const points = [
        [54, 107],
        [83, 126],
        [75, 94],
        [105, 81],
        [84, 58],
        [115, 68],
        [139, 55],
        [147, 86],
        [123, 118],
      ]
      const base =
        scope(6, 13, 181, 155) +
        o(96, 91, 66, '#98d7da', ink, 2.2) +
        o(96, 91, 63, '#d1f4ec', '#d9eecc', 1.6) +
        points
          .map(([x, y], k) => (k ? islandInk.dash(...points[k - 1], x, y, '#257789', 2.1, '3 3') : ''))
          .join('') +
        points
          .map(([x, y], k) => (k === 8 ? pollen(x, y, 13.5) : o(x, y, 4.4, k ? teal : brick, ivory, 1.3)))
          .join('')
      const molecules = rep(7, (k) => {
        const angle = [-160, -121, -80, -14, 66, 114, 168][k]
        const at = (rad) => islandInk.xy(271, 96, rad, angle)
        return arrow(...at(54), ...at(33), blue, 2, 6) + ball(...at(61), 6.6, 'azure')
      })
      return card(
        '显微镜视野。红点为起点，青色点标出同一个悬浮颗粒的等时间隔位置，末点画出颗粒。',
        base +
          (done
            ? molecules + pollen(271, 96, 27)
            : reader(198, 31, 153, '追踪对象', '同一悬浮颗粒') +
              reader(198, 102, 153, '记录间隔', '每隔 0.5 s', blue)) +
          label(95, 194, '等时位置记录', pine) +
          label(270, 194, done ? '分子碰撞示意' : '红点为起点', edge) +
          label(
            180,
            225,
            done ? '局部放大，水分子与颗粒未按大小比例绘制' : '虚线按时间次序连接各个采样位置',
            edge,
            14
          ),
        240
      )
    }
    function shift(_, done) {
      return card(
        '同一对分子用两套势能零点标记。从 E 位置靠近到 B 位置。表内均以十的负二十一次方焦耳为单位。',
        label(180, 24, '相同过程 E → B　势能单位为 10⁻²¹ J') +
          readings(
            43,
            [
              ['零点', 'E', 'C', 'B'],
              ['无穷远', '−2', '−4', '−3'],
              ['C 处', '2', '0', '1'],
            ],
            [104, 74, 74, 74],
            (r, c) => r && c !== 2,
            32
          ) +
          rep(2, (k) => {
            const x = 89 + 182 * k
            return reader(
              x - 77,
              155,
              154,
              '分子力总功',
              done ? (k ? '2 − 1 ＝ 1' : '−2 − (−3) ＝ 1') : '？',
              k ? teal : blue
            )
          }) +
          label(180, 239, done ? '势能一起平移，初末差值不变' : '两排数据只改变了势能零点', pine, 14),
        254
      )
    }
    function turning(i, done) {
      const initial = 3.5,
        last = i === 2 && done
      const turn = (1 + Math.sqrt(initial / 4)) ** (-1 / 6)
      const at = i === 0 ? 1 : i === 1 ? stops[1].ratio : turn
      const x = (r) => 44 + (r - 0.86) * 352,
        y = (u) => 197 - 32 * u
      const point = (ratio) => [x(ratio), y(ep(ratio))]
      const u = i === 0 ? 0 : i === 1 ? 1 : initial
      return card(
        '一对分子从 F 处静止释放。初始势能 3.5。C 处势能为零，B 处为 1.0，分子间距由大变小。',
        label(180, 24, '势能单位 10⁻²¹ J　　从 F 向左读') +
          rep(3, (j) => {
            const a = [0, 1, 3.5][j]
            return (
              l(39, y(a), 333, y(a), j === 2 ? plum : line, j === 2 ? 1.7 : 1, j === 2 ? '5 4' : 'none') +
              t(31, y(a) + 5, show(a), j === 2 ? plum : edge, 14, 'end')
            )
          }) +
          arrow(39, 204, 39, 37, ink, 1.5, 7) +
          arrow(39, 210, 338, 210, ink, 1.5, 7) +
          curve(point, stops[0].ratio, 1.68, gray, 2.3, 170) +
          curve(point, at, stops[5].ratio, teal, 3.2, 160) +
          label(237, 62, '初始总能量', plum, 14) +
          [stops[1], stops[2], stops[5]]
            .map(
              (s) =>
                o(...point(s.ratio), 3.5, ivory, ink, 1.7) +
                l(x(s.ratio), 206, x(s.ratio), 214, ink, 1.4) +
                label(x(s.ratio), 232, s.name)
            )
            .join('') +
          label(334, 232, 'r', edge) +
          (i < 2 ? dim(x(at), y(initial), x(at), y(u), brick) : '') +
          o(...point(at), 6.2, 'none', brick, 2.5) +
          label(
            180,
            262,
            i === 0
              ? done
                ? 'C 处总动能 3.5'
                : 'C 为势能最低点'
              : i === 1
                ? done
                  ? 'B 处总动能 2.5'
                  : 'B 的间距小于 C 处'
                : last
                  ? '到最近点总动能为零，势能恢复到 3.5'
                  : '左边红圈为首次最近点',
            pine,
            14
          ),
        278
      )
    }

    // Rounded Maxwell speed bins for nitrogen at the two temperatures.
    function distribution(i, done) {
      const totals = i > 0 || done
      return card(
        '同一氮气样本在两种温度下的速率区间统计，百分数四舍五入到整数，忽略气体整体流动。',
        label(180, 24, '氮分子的速率分布　速率单位 m/s') +
          readings(
            40,
            [
              ['速率区间', '300 K', '450 K'],
              ['低于 300', '20%', '12%'],
              ['300 到 500', '38%', '28%'],
              ['500 到 700', '28%', '30%'],
              ['不低于 700', '14%', '30%'],
            ],
            [143, 96, 96],
            (r, c) => r >= 3 && c === 2 && i < 2,
            29
          ) +
          label(180, 212, '中间两档含下限、不含上限，百分数已取整', edge, 14) +
          label(
            180,
            241,
            i === 2 && done
              ? '平均平动动能增至 1.50 倍，个体有快有慢'
              : totals
                ? '速率不低于 500 m/s 的比例从 42% 增至 60%'
                : '每列只统计该温度下的分子',
            pine,
            14
          ),
        255
      )
    }

    islandMissions['P23-1'] = {
      title: '镜潮测力台',
      crew: 'flight',
      brief: '跟踪悬浮颗粒，再用分子间距和势能读数校准探头',
      intro:
        '显微镜能记下水中微粒的位置，却看不清一次次碰撞。测力台有两种画面，一种记录颗粒运动，另一种模拟一对分子靠近时的力和势能。',
      observe: lesson(
        '折线记录的是什么',
        '微粒悬浮在恒温水中。排除水流和振动干扰，每隔相同时间标记一次微粒中心的位置。',
        brownian,
        [
          choice(
            '图中的点和虚线能直接说明什么？',
            [
              [
                '颗粒的位置无规则变化，两点间的实际路径未知',
                '相机只给出一系列采样位置，无法补全两次记录之间的细节。',
              ],
              ['能分辨单个水分子沿虚线前进', '显微镜追踪的是比水分子大得多的悬浮颗粒。'],
              [
                '颗粒在每两次标记之间都做匀速直线运动',
                '两点之间可能已经发生许多次碰撞，实际运动细节没有被记录。',
              ],
            ],
            ['先确认相机对准了哪一个物体。', '两次曝光中间的情况没有记录。连接两个点的线段提供了哪些信息？'],
            '悬浮颗粒的无规则运动叫布朗运动。周围液体分子从各方向撞击颗粒，短时间内效果不平衡，颗粒的速度不断改变。这是液体分子热运动的间接证据。'
          ),
        ]
      ),
      operate: device(
        '选取一段分子力做功的过程',
        tex`固定左分子，右分子沿连心线移动。横轴是间距 $r$，A 至 F 的间距依次增大。上方箭头仅表示右分子受到的合分子力方向。分子力做功等于初势能减末势能。`,
        {
          goal: tex`从引力占优处移到斥力占优处，使分子力全程做功 $+1.0\times10^{-21}\ \mathrm J$。同时选择使终点势能为正的零点。`,
          controls: [
            { name: '起点', labels: stops.map((s) => s.name), start: 2 },
            { name: '终点', labels: stops.map((s) => s.name), start: 5 },
            { name: '势能零点', labels: ['无穷远处', 'C 处'] },
          ],
          picture: potential,
          meters: (v) => {
            const s = run(v)
            return [
              ['起点势能', show(s.u) + ' × 10⁻²¹ J'],
              ['终点势能', show(s.v) + ' × 10⁻²¹ J'],
            ]
          },
          check: (v) => {
            const d = run(v)
            if (d.start.ratio <= 1) return '起点应在引力占优处。固定左分子时，右分子应受到向左的合分子力。'
            if (d.finish.ratio >= 1)
              return '终点应在斥力占优处。试着把间距继续减小，直到右分子受到向右的合分子力。'
            if (d.work !== 1)
              return d.work < 0
                ? '末势能高于初势能，这段过程分子力做负功。要让末势能更低。'
                : '受力方向符合要求，再用起点势能减去终点势能。只改势能零点不会改变这个差值。'
            if (d.v <= 0) return '起点、终点和总功都合适。保持两点不动，换一个势能零点，使终点势能为正。'
            return true
          },
          hints: [
            '先看 C 两侧的受力箭头。左分子固定，右分子受力向左时是引力占优。',
            '在斥力区选一个势能较低的终点，再从引力区寻找比它高 1.0 格的起点。',
            '先用势能差确定两点，再改变零势能的参考位置。确认两次势能读数发生相同的改变量。',
          ],
          pass: '从 E 靠近到 B，分子力先做正功、后做负功。把 C 处势能取为零，E、B 处势能分别为 2.0、1.0，净功为 ＋1.0，单位均为 10⁻²¹ J。',
          submit: '核验起点和终点',
        }
      ),
      discover: lesson(
        '为什么标成负值的势能也能继续降低',
        tex`在同一台仪器上，始终从 E 靠近到 B。C 是两分子间合力为零的平衡位置。现在只改变势能的零点。`,
        shift,
        [
          choice(
            '把无穷远的零点改到 C 后，哪项判断正确？',
            [
              ['同一位置势能升高相同的数值，分子力做功不变', '两点势能一起平移，初末之差保持不变。'],
              ['势能读数变大，分子力做功也变大', '做功对应初末两点的势能差。比较表中同一行两端。'],
              ['C 处势能变为零，引力和斥力都消失', '零点由人选定。C 处合力为零表示引力和斥力大小相等。'],
            ],
            ['在两行之间竖着比较相同位置的势能。', '再在各行内分别用 E 处势能减去 B 处势能。'],
            tex`所有势能都增加 $4\times10^{-21}\ \mathrm J$，两次相减都得到 $1\times10^{-21}\ \mathrm J$。势能可以为负，最低点和功都不依赖零点。`
          ),
        ]
      ),
      derive: lesson(
        '放开两个分子后，能量如何分配',
        tex`把两个分子视作质点，在 F 处从静止释放，只受彼此分子力作用，沿连心线靠近。总动能与分子势能的和守恒。C 处势能取零，以下能量单位均为 $10^{-21}\ \mathrm J$。`,
        turning,
        [
          {
            prompt: '第一次经过平衡位置 C 时，两个分子的总动能是多少？',
            answer: 3.5,
            unit: '',
            decimals: 1,
            feedback: '合力为零只能说明此刻加速度为零。先算释放时的总能量。',
            hints: [
              'F 处总动能为零，释放时总能量等于 F 处的势能。',
              'C 处势能为零，紫色虚线与曲线之间的竖直差就是总动能。',
            ],
            why: '总能量为 3.5。C 处势能最低，两个分子的总动能恰好达到最大值 3.5。',
          },
          {
            prompt: '越过 C 后继续靠近，第一次到 B 时总动能是多少？',
            answer: 2.5,
            unit: '',
            decimals: 1,
            feedback: 'B 在 C 的左侧。此时分子力阻碍继续靠近，势能已经从最低处回升。',
            hints: ['从曲线读取 B 处势能。', '仍用同一总能量减去 B 处的势能 1.0。'],
            why: '到 B 时总动能为 3.5 − 1.0 ＝ 2.5。从 C 到 B，合分子力表现为斥力，做负功。',
          },
          choice(
            '到首次最近点时，两分子的总动能和势能分别是多少？',
            [
              ['0，3.5', '两分子同时静止一瞬间，系统的总能量全部为势能。'],
              ['3.5，0', '这是经过 C 时的状态。此后斥力继续做负功。'],
              ['0，0', '最近点只意味着间距暂时不再减小，总能量仍然守恒。'],
            ],
            [
              '在曲线左支找势能曲线与能量水平线的交点。',
              '这次从静止释放，总动量始终为零。最近点两者相对速度为零，是否还能一起平移？',
            ],
            '总动量为零，两分子沿连心线运动。最近点处两者相对速度为零，因此都瞬时静止。势能回到 3.5，斥力使它们随后分开。'
          ),
        ]
      ),
      guide: lesson(
        '速率分布能说明每个分子都变快了吗',
        tex`同一团氮气从 $300\ \mathrm K$ 升温至 $450\ \mathrm K$，比较两次热平衡时的分子速率。表中是理想气体模型下各速率区间所占比例。`,
        distribution,
        [
          {
            prompt: tex`按表中数据，升温后速率至少为 $500\ \mathrm{m/s}$ 的分子约占百分之几？`,
            answer: 60,
            unit: '%',
            decimals: 0,
            feedback: '检查高温组所有满足速率下限的区间。最后一档也要计入。',
            hints: ['目标速率从第三档起。', '将高温组第三、四档的百分数相加。'],
            why: '高温组为 30% ＋ 30% ＝ 60%，低温组为 28% ＋ 14% ＝ 42%。这是两次整体分布的比较。',
          },
          {
            prompt: '升温后，分子的平均平动动能约为升温前的多少倍？',
            answer: 1.5,
            unit: '倍',
            decimals: 2,
            feedback: '问的是平均平动动能，不能用某一组速率区间的分子数之比代替。',
            hints: [
              '理想气体分子的平均平动动能与热力学温度成正比。',
              '两次温度都已用开尔文给出，计算末温与初温之比。',
            ],
            why: tex`$\overline{E_{\mathrm k}}=\frac32 k_{\mathrm B} T$，所以比值为 $450/300=1.50$。该关系描述大量分子的统计平均值。`,
          },
          choice(
            '从这两份记录还能得出什么结论？',
            [
              [
                '高温组仍有较慢的分子，无法逐一比较同一分子的速率',
                '表中只给出各档比例，没有分子的身份和连续追踪记录。',
              ],
              [
                '高温组的任一分子都比低温组的任一分子快',
                '两组在各速率区间都有分子。观察高温组最低速档和低温组最高速档。',
              ],
              ['每个分子的平动动能都增至 1.50 倍', '温度反映平均值，个体在碰撞中会交换能量。'],
            ],
            ['表格记录的是分子比例，还是单个分子的运动过程？', '查一查升温后仍低于 300 m/s 的分子占多少。'],
            '高温组仍有约 12% 的分子速率低于 300 m/s。升温使平均平动动能提高，单个分子的速率仍然起伏。'
          ),
        ]
      ),
    }
  }

  {
    // Exact cell fractions of a sampled outline. Clip one strip at a
    // time so the displayed contour and every counted cell agree.
    function area(poly) {
      let twice = 0
      for (let j = 0; j < poly.length; j++) {
        const [x, y] = poly[j],
          [u, v] = poly[(j + 1) % poly.length]
        twice += x * v - u * y
      }
      return Math.abs(twice) / 2
    }
    function clip(poly, axis, cut, side) {
      const out = []
      for (let j = 0; j < poly.length; j++) {
        const a = poly[j],
          b = poly[(j + 1) % poly.length]
        const inside = (a[axis] - cut) * side >= 0
        if (inside) out.push(a)
        if (inside !== (b[axis] - cut) * side >= 0) {
          const t = (cut - a[axis]) / (b[axis] - a[axis])
          out.push(a.map((x, k) => x + t * (b[k] - x)))
        }
      }
      return out
    }
    const films = new Map()
    function plate(target, small = false) {
      const key = target + '-' + small
      if (films.has(key)) return films.get(key)
      const cols = small ? 6 : 10,
        rows = small ? 4 : 8
      const outline = Array.from({ length: 96 }, (_, k) => {
        const u = (k * Math.PI) / 48
        const rho =
          1 +
          0.06 * Math.sin(3 * u + (small ? 0.45 : 0.7)) +
          0.038 * Math.cos(5 * u - 0.2) +
          0.014 * Math.cos(8 * u + 0.3) +
          0.025 * Math.cos(u - 0.5)
        return [rho * (small ? 1.36 : 1.26) * Math.cos(u), rho * Math.sin(u)]
      })
      const factor = Math.sqrt(target / area(outline))
      const polygon = outline.map(([a, b]) => [
        (small ? 2.9 : 5) + a * factor,
        (small ? 1.8 : 4.1) + b * factor,
      ])
      const cells = []
      for (let row = 0; row < rows; row++) {
        const strip = clip(clip(polygon, 1, row, 1), 1, row + 1, -1)
        for (let col = 0; col < cols; col++) {
          const shape = clip(clip(strip, 0, col, 1), 0, col + 1, -1)
          const fraction = area(shape)
          cells.push({ row, col, fraction })
        }
      }
      const result = { cols, rows, polygon, cells, target }
      films.set(key, result)
      return result
    }
    const included = (n, rule) => (rule === 0 ? n > 1 - 1e-8 : rule === 1 ? n > 1e-8 : n > 0.5)
    const count = (plate, rule) => plate.cells.filter((q) => included(q.fraction, rule)).length
    const stamp = (x, y) =>
      crisp(
        chip(x - 4.5, y - 4.5, 9, 9, ink, 2) +
          r(x - 2.7, y - 2.7, 5.4, 5.4, '#ffcb56') +
          r(x - 2, y - 2, 3, 1.5, ivory)
      )
    function pane(x, y, step, data, rule, late) {
      const { polygon, cols, rows, cells } = data
      const w = cols * step,
        h = rows * step
      const edgePath = (pts) =>
        'M' + pts.map(([a, b]) => [x + a * step, y + b * step].join(' ')).join('L') + 'Z'
      const image =
        panel(x - 9, y - 9, w + 18, h + 18, 'slate', 4) +
        crisp(
          r(x - 3, y - 3, w + 6, h + 6, ink) +
            r(x, y, w, h, '#d6eeee') +
            rep(35, (j) => r(x + 3 + ((j * 71) % (w - 7)), y + 2 + ((j * 47) % (h - 5)), 3, 1, white))
        ) +
        f(edgePath(polygon), '#7dc8ba') +
        islandInk.grid(x, y, w, h, step, step, '#648987') +
        p(edgePath(polygon), pine, 2.1) +
        (late && data !== late ? p(edgePath(late.polygon), plum, 1.9, 'none', '5 4') : '') +
        cells
          .map(({ row, col, fraction }) => {
            if (rule === null || !included(fraction, rule)) return ''
            return islandInk.group(
              stamp(x + step * (col + 0.5), y + step * (row + 0.5)),
              'data-square="' + col + ' ' + row + '" data-fraction="' + fraction + '"'
            )
          })
          .join('')
      return islandInk.group(image, 'data-film-area="' + data.target + '"')
    }
    const supply = ['0.020%', '0.040%', '0.060%']
    const exposure = ['10 s', '20 s', '40 s']
    function frame([dose, t, rule]) {
      const max = 16 * (dose + 1),
        now = plate(max * [0.55, 0.8, 1][t]),
        after = plate(max * [0.7, 0.9, 1][t])
      return {
        dose,
        t,
        now,
        after,
        rule,
        n: count(now, rule),
        later: count(after, rule),
        volume: 1.6 * (dose + 1),
      }
    }
    function tray(v, done) {
      const { dose, t, now, after, rule, n } = frame(v)
      return card(
        '单滴油膜的方格板，十列八行，每格面积一平方厘米。本次模板计入 ' +
          n +
          ' 格。' +
          (now === after ? '五秒后轮廓重合。' : '五秒后轮廓变大。'),
        pane(16, 17, 21, now, rule, after) +
          seaprobe(dose, t) +
          l(26, 223, 56, 223, pine, 2.5) +
          label(96, 228, '本次', edge, 14) +
          l(148, 223, 180, 223, plum, 2.5, '6 4') +
          label(222, 228, '5 s 后', edge, 14) +
          stamp(281, 223) +
          label(322, 228, '计入', edge, 14) +
          label(
            180,
            264,
            now === after ? '两次轮廓重合　每格面积 1 cm²' : '紫虚线在外　每格面积 1 cm²',
            pine,
            15
          ) +
          label(180, 291, done ? '32 格，估测厚度为 1.0 nm' : '轮廓内超过半格才计 1 格', edge, 14),
        306
      )
    }
    function seaprobe(dose, t) {
      const tier = [10, 20, 40][t]
      return (
        panel(244, 8, 110, 188, 'sand', 5) +
        glassLabel(299, 29, 90, supply[dose]) +
        crisp(
          chip(254, 44, 90, 62, ink) +
            chip(257, 47, 84, 56, '#245166') +
            r(276, 49, 16, 36, ivory) +
            r(278, 50, 12, 33, '#99cabf') +
            r(281, 84, 6, 7, ivory) +
            r(277, 48, 14, 6, ink) +
            r(279, 56, 10, 26, mint) +
            r(280, 56, 2, 25, ivory) +
            rep(4, (k) => r(285, 59 + 5 * k, 6, 1, ink)) +
            rep(
              3,
              (k) =>
                r(301, 58 + 12 * k, 30, 8, ink) +
                r(303, 60 + 12 * k, 26, 4, k <= dose ? '#feca76' : '#567883')
            )
        ) +
        o(284, 96, 3.4, mint, ivory, 1.3) +
        panel(261, 109, 76, 43, 'slate', 3) +
        dial(299, 130, 19, tier / 40, brick) +
        glassLabel(299, 173, 83, exposure[t])
      )
    }
    function monolayer(_, done) {
      const row = (x, b, n, pitch = 15) => rep(n, (k) => ball(x + k * pitch, b, pitch * 0.5, 'ochre'))
      return card(
        '同样多的油酸分子简化为等径球。甲排成两层，乙紧密排成一层。两图只看截面。',
        label(180, 24, '等径球模型　分子数相同') +
          rep(2, (j) => {
            const x = 89 + j * 182,
              base = 147
            return (
              label(x, 63, j ? '乙　单层' : '甲　两层', edge, 15) +
              crisp(
                r(x - 78, base, 156, 27, '#addfe0') +
                  r(x - 77, base, 154, 2, sea) +
                  rep(6, (m) => r(x - 70 + m * 23, base + 9 + ((m * 7) % 14), 12, 1.5, ivory))
              ) +
              (j ? row(x - 67.5, base - 7.5, 10) : row(x - 30, base - 7.5, 5) + row(x - 30, base - 22.5, 5)) +
              dim(x - (j ? 75 : 37.5), base + 42, x + (j ? 75 : 37.5), base + 42, edge) +
              label(
                x,
                215,
                done ? (j ? '厚度约为 1 个直径' : '厚度约为 2 个直径') : '水面上的覆盖范围',
                done && j ? brick : edge,
                14
              )
            )
          }) +
          islandInk.split(180, 43, 204) +
          label(180, 250, done ? '单层紧密排布时，用厚度估计分子大小' : '两幅仅表示层数和覆盖差别', pine, 15),
        266
      )
    }
    function countPolicy(_, done) {
      return card(
        '同一油膜轮廓用两种办法计数。第一种只数完全覆盖的格子，第二种把不满一格且覆盖过半的也计入。',
        rep(2, (k) => {
          const x = 90 + 180 * k
          return (
            label(x, 24, k ? '乙　超过半格' : '甲　只计整格') +
            pane(x - 69, 60, 23, plate(7, true), k ? 2 : 0) +
            label(x, 195, k ? '计入 7 格' : '计入 2 格', k ? pine : edge, 16)
          )
        }) +
          islandInk.split(180, 12, 205) +
          label(180, 233, done ? '甲低估面积，算出的厚度更大' : '同样的纯油酸体积，每格面积相同', pine, 15),
        249
      )
    }
    function unitPath(i, done) {
      const pure = i > 0 || done,
        size = i > 1 || (i === 1 && done),
        answer = i === 2 && done
      return card(
        '每毫升溶液有 100 滴，体积分数为 0.050%。稳定油膜记录在边长 2 厘米的方格板上。',
        label(180, 25, '1 mL 溶液共 100 滴　体积分数 0.050%') +
          pane(22, 56, 27, plate(10, true), size ? 2 : null) +
          label(277, 76, '格边长 2 cm', edge) +
          label(277, 118, size ? '10 格' : '共 ？ 格', pine, 16) +
          label(277, 160, size ? '40 cm²' : '面积 ？', pine, 16) +
          label(180, 209, pure ? '每滴纯油酸体积 5.0 × 10⁻⁶ cm³' : '求一滴中纯油酸的体积', pine, 15) +
          label(
            180,
            245,
            answer ? '厚度 1.25 × 10⁻⁷ cm，即 1.25 nm' : '轮廓内的整格及超过半格的边界格各计一格',
            edge,
            14
          ),
        263
      )
    }
    function areaPer(i, done) {
      const n = i > 0 || done,
        s = i > 1 || (i === 1 && done),
        d = i > 2 || (i === 2 && done)
      return card(
        '一种成膜分子在水面形成单层。按平均每个分子占据一个长方体估算，底面为正方形。',
        label(180, 23, '物质的量 2.0 × 10⁻⁶ mol　总面积 0.30 m²') +
          g(
            17,
            62,
            f('M5 43L53 12L148 12L100 43Z', '#f1d684') +
              f('M5 43H100V91H5Z', '#d5ece5') +
              f('M100 43L148 12V60L100 91Z', '#91ccc2') +
              p('M5 43L53 12H148L100 43Z M5 43V91H100L148 60V12 M100 43V91', edge, 1.7) +
              rep(
                3,
                (k) =>
                  l(28.75 + k * 23.75, 43, 76.75 + k * 23.75, 12, edge, 1.2) +
                  l(28.75 + k * 23.75, 43, 28.75 + k * 23.75, 91, edge, 1.1)
              ) +
              rep(
                2,
                (k) =>
                  l(21 + k * 16, 32.67 - k * 10.33, 116 + k * 16, 32.67 - k * 10.33, edge, 1.1) +
                  l(116 + k * 16, 32.67 - k * 10.33, 116 + k * 16, 80.67 - k * 10.33, edge, 1.1)
              ) +
              dim(-3, 43, -3, 91, brick)
          ) +
          label(91, 183, '示意局部，不按比例', edge, 14) +
          label(267, 65, '分子总数', edge) +
          label(267, 94, n ? '1.2 × 10¹⁸' : '？', pine, 16) +
          label(267, 136, '平均占地面积', edge) +
          label(267, 168, s ? '2.5 × 10⁻¹⁹ m²' : '？', pine, 15) +
          label(180, 219, d ? '底面边长 0.50 nm' : '金色小格代表单个分子的占地面积', edge, 15) +
          label(
            180,
            248,
            i === 3 && done ? '厚 1.44 nm，横向宽度与厚度不同' : '整片膜的体积为 4.32 × 10⁻¹⁰ m³',
            pine,
            15
          ),
        264
      )
    }

    islandMissions['P23-2'] = {
      title: '月湾薄膜台',
      crew: 'flight',
      brief: '在方格板上辨出稳定油膜，校准自动数格器',
      intro:
        '薄膜台的三套数格模板没有贴标签。用相同体积的一滴溶液作记录，比较边界和亮点，找出能按半格规则工作的那一套。',
      observe: lesson(
        '量到的膜厚能否代表分子大小',
        '水面上的油酸分子按等径小球简化，忽略球间空隙。两幅截面含有相同数目的小球，排布方式不同。',
        monolayer,
        [
          choice(
            '用纯油酸体积除以薄膜面积，哪一幅图的结果更适合作为分子直径的估计？',
            [
              ['乙，分子紧密铺成一层', '体积除以面积估计膜厚。单层模型下，这个厚度对应一个球的直径。'],
              ['甲，排成两层更紧凑', '两层的厚度已经超过一个分子的直径。'],
              ['都一样，因为用了等量的油酸', '分子数相同，铺开的面积仍然可能不同。'],
            ],
            ['用体积除以底面积，首先得到的是哪个几何量？', '沿水面的法线方向数一数，穿过了几层小球。'],
            '把油酸简化为紧密排列的单层球，膜厚近似等于分子直径。这种方法给出分子尺度的估计，真实分子的形状和取向也会影响膜厚。'
          ),
        ]
      ),
      operate: device(
        '校准薄膜台的数格模板',
        tex`同一滴管每 $125$ 滴稀溶液共 $1.00\ \mathrm{mL}$。每次取一滴，调油酸体积分数。实线是拍摄时的轮廓，虚线是又过 $5\ \mathrm s$ 的轮廓。金色点标出模板计入的格子。`,
        {
          goal: tex`等轮廓稳定，选出只计整格和覆盖过半边界格的模板。本次计入 $30$ 至 $35$ 格，用纯油酸体积除以面积得到的膜厚约为 $1\ \mathrm{nm}$。`,
          controls: [
            { name: '油酸体积分数', labels: supply },
            { name: '拍摄时刻', labels: exposure },
            { name: '数格模板', labels: ['甲', '乙', '丙'] },
          ],
          picture: tray,
          meters: (v) => {
            const s = frame(v)
            return [
              ['每滴溶液', '0.008 mL'],
              ['每滴纯油酸', s.volume.toFixed(1) + ' × 10⁻⁶ cm³'],
              ['本次计入', s.n + ' 格'],
              ['5 s 后计入', s.later + ' 格'],
            ]
          },
          check: (v) => {
            const s = frame(v)
            if (s.now !== s.after)
              return '五秒后边界仍在向外移动。即使两次计入格数碰巧相同，也要等轮廓稳定后再记录。'
            if (s.rule === 0)
              return '有些边界格超过一半都在油膜里，中央却没有金点。检查这套模板是否只计了完整格。'
            if (s.rule === 1) return '有些边界格只沾到很小一角，也亮起了金点。这会把面积算得偏大。'
            if (s.n < 30) return '数格方法合适，面积偏小。保持每滴溶液体积不变，可以提高其中油酸所占比例。'
            if (s.n > 35) return '面积超过了指定范围。把每滴溶液中所含纯油酸的量调少一些。'
            return true
          },
          hints: [
            '先固定同一种溶液和模板，延后拍摄。什么时候两次轮廓重合？',
            '只切换模板。在一处刚沾到油膜的格子和另一处几乎被油膜盖满的格子上，金点应分别怎样显示？',
            '最后调体积分数。油酸越多，单层面积越大。1 nm 等于 10⁻⁷ cm，可用纯油酸体积与计入格数再核算一次。',
          ],
          pass: '40 s 时两次轮廓重合。丙计入 21 个整格和 11 个超过半格的边界格。3.2 × 10⁻⁶ cm³ 除以 32 cm²，估得 1.0 × 10⁻⁷ cm，即 1.0 nm。',
          submit: '保存薄膜记录',
        }
      ),
      discover: lesson(
        '漏计边界格会影响哪一步',
        '这张小油膜图由两人分别估算面积。甲只计整格，乙还计入了覆盖过半的边界格。两人使用相同的纯油酸体积。',
        countPolicy,
        [
          choice(
            '与乙相比，甲算出的厚度如何变化？',
            [
              ['更大，甲用的分母较小', '纯油酸体积相同，估算面积越小，得到的厚度越大。'],
              ['更小，因为甲数到的格子少', '甲数到的格子少，使除数变小。'],
              ['相同，因为油酸分子没有变', '真实分子没有变。这里问的是用不同面积计算得到的估计值。'],
            ],
            ['先只比较两人用的面积。', '在 d ≈ V ÷ S 中保持 V 不变，减小 S。'],
            '甲记录为两个格子，乙为七个格子。甲的厚度估计是乙的 7 ÷ 2 ＝ 3.5 倍。油膜跨越的格子很少时，边界规则尤其重要。'
          ),
        ]
      ),
      derive: lesson(
        '从一滴稀溶液得到纳米尺度',
        tex`新样品中油酸的体积分数为 $0.050\%$。每 $100$ 滴溶液共 $1.00\ \mathrm{mL}$。图中为一滴完全铺展后的记录，$1\ \mathrm{mL}=1\ \mathrm{cm^3}$。`,
        unitPath,
        [
          {
            prompt: tex`每滴含纯油酸的体积为多少个 $10^{-6}\ \mathrm{cm^3}$？`,
            answer: 5,
            unit: '',
            decimals: 1,
            feedback: '先除以滴数，得到单滴溶液体积，再乘油酸体积分数。注意百分号。',
            hints: ['每滴溶液是 0.010 cm³。', '把 0.050% 写成小数 0.00050，再与单滴体积相乘。'],
            why: tex`$V_\text{纯}=\dfrac{1.00}{100}\times0.00050=5.0\times10^{-6}\ \mathrm{cm^3}$。溶剂的体积不能计入油膜。`,
          },
          {
            prompt: '按半格规则，图中油膜面积约为多少平方厘米？',
            answer: 40,
            unit: 'cm²',
            decimals: 0,
            feedback: '先逐行计入覆盖过半的格子，再乘一个格子的面积。格子的边长要平方。',
            hints: [
              '看每个格子的内部，油膜覆盖超过一半才保留。',
              '图中 4 个整格，另外 6 个边界格覆盖过半。每格边长 2 cm。',
            ],
            why: '共计 10 格。每格的面积是 2² ＝ 4 cm²，油膜面积约 40 cm²。',
          },
          {
            prompt: '把膜厚作为分子大小的估计，得到多少纳米？',
            answer: 1.25,
            unit: 'nm',
            decimals: 2,
            feedback: '体积用立方厘米、面积用平方厘米，除出来还是厘米。再换成纳米。',
            hints: [
              '先算 5.0 × 10⁻⁶ cm³ 除以 40 cm²。',
              '1 cm ＝ 10⁻² m，1 nm ＝ 10⁻⁹ m，所以 1 cm ＝ 10⁷ nm。',
            ],
            why: tex`$d\approx V_\text{纯}/S=1.25\times10^{-7}\ \mathrm{cm}=1.25\ \mathrm{nm}$。数格法本身有近似误差。`,
          },
        ]
      ),
      guide: lesson(
        '分子的横向尺寸和膜厚必须相等吗',
        tex`另一种成膜材料共 $2.0\times10^{-6}\ \mathrm{mol}$，铺成面积为 $0.30\ \mathrm{m^2}$ 的致密单层。把每个分子占有的空间简化为底面是正方形的长方体。取 $N_\mathrm A=6.0\times10^{23}\ \mathrm{mol^{-1}}$。`,
        areaPer,
        [
          {
            prompt: tex`把这片膜的分子总数写成 $a\times10^{18}$，系数 $a$ 是多少？`,
            answer: 1.2,
            unit: '',
            decimals: 1,
            feedback: '物质的量乘阿伏加德罗常数。把结果改写成题目要求的幂次。',
            hints: ['一摩尔对应 6.0 × 10²³ 个分子。', '系数先算 2.0 × 6.0，指数先算 −6 ＋ 23。'],
            why: tex`$N=nN_\mathrm A=12\times10^{17}=1.2\times10^{18}$。`,
          },
          {
            prompt: tex`每个分子平均占水面的面积是多少个 $10^{-19}\ \mathrm{m^2}$？`,
            answer: 2.5,
            unit: '',
            decimals: 1,
            feedback: '按单层模型，全部分子共同分担水面面积。先按个数平均分。',
            hints: ['总面积已知，只需除以分子总数。', '计算 0.30 ÷ (1.2 × 10¹⁸)，再整理为题给幂次。'],
            why: tex`平均每个分子的底面面积为 $0.30/(1.2\times10^{18})=2.5\times10^{-19}\ \mathrm{m^2}$。`,
          },
          {
            prompt: '这个正方形底面的边长约为多少纳米？',
            answer: 0.5,
            unit: 'nm',
            decimals: 2,
            feedback: '从底面积求边长要开平方。可以先把面积化成平方纳米。',
            hints: ['1 nm² ＝ 10⁻¹⁸ m²。', '一个分子的底面积为 0.25 nm²，求它的平方根。'],
            why: '正方形底面的边长约 0.50 nm。这个长度反映分子在水平方向的平均占位宽度。',
          },
          choice(
            tex`已知整片膜的体积为 $4.32\times10^{-10}\ \mathrm{m^3}$，怎样解释两种长度估计？`,
            [
              [
                '膜厚约 1.44 nm，横向宽度与高度可以不同',
                '模型只约定底面为正方形，没有要求长方体一定是正方体。',
              ],
              [
                '膜厚必为 0.50 nm，单层各方向等长',
                '单层只约束垂直方向有一层分子，不能推出分子是球形或立方体。',
              ],
              ['膜厚大于 0.50 nm，必然重叠了多层', '若分子本来较长，单层高度也可以超过横向宽度。'],
            ],
            [
              '膜厚可直接由整片膜的体积和面积确定。',
              '算出 V ÷ S，换成纳米。回到题设看底面与高度之间有什么约束。',
            ],
            tex`$V/S=1.44\times10^{-9}\ \mathrm m=1.44\ \mathrm{nm}$。在给定模型下，底面边长描述横向宽度，膜厚描述竖直高度。把厚度当作分子直径还需要等径球等简化假设。`
          ),
        ]
      ),
    }
  }

  // The submerged station. Pixel strata and light shafts stay behind
  // the calibrated scale, so instrument readings remain independent of art.
  function reef(width = 211, height = 265, lineY = 45) {
    const depth = height - lineY
    return (
      seaview(width, 74, 0) +
      crisp(
        ['#459ea8', '#338396', '#316e83', '#295873', '#21425e']
          .map((c, j) => r(0, lineY + Math.floor((depth * j) / 5), width, Math.ceil(depth / 5), c))
          .join('') + r(0, lineY, width, 2, '#bdecd5')
      ) +
      pixels((put) => {
        for (let z = 0; z < depth - 4; z += 3) {
          for (let k = 0; k < 4; k++) {
            const x = Math.floor(38 + k * 53 - 0.23 * z)
            if (x < 6 || x + 23 > width - 3) continue
            for (let j = 0; j < 6; j++)
              if (j % 3 === 0 || z % 2) put('#67a8b540', x + j * 3, lineY + 2 + z, 2 + (j % 2), 3)
          }
        }
        for (let k = 0; k < 37; k++) {
          const x = 4 + ((17 * k) % (width - 25)),
            y = lineY + 4 + ((113 * k) % (depth - 13))
          put('#91d9d888', x, y, k % 5 ? 1 : 3, 1)
        }
        for (let k = 0; k < 18; k++)
          put('#bde3cf', 5 + ((17 * k) % (width - 24)), lineY + (k % 3) * 3, 5 + 9 * (k % 2), 1)
        for (let j = 0; j < width; j += 2) {
          const h = 4 + Math.round(3 * Math.cos(0.13 * j)) + ((7 * j) % 4)
          put('#18384b', j, height - h, 2, h)
        }
        for (let k = 0; k < 12; k++) {
          const x = width - 47 + k * 3,
            h = 5 + ((k * 13) % 23)
          for (let j = 0; j < h; j += 3) {
            const u = x + Math.floor(2 * Math.cos(j * 0.37))
            put('#1f6062', u, height - j - 6, 3, 4)
            put(k % 3 ? '#348073' : '#72b07e', u, height - j - 6, 1, 3)
          }
        }
      }) +
      crisp(r(0, 0, 3, height, ink) + r(width - 3, 0, 3, height, ink) + r(0, height - 3, width, 3, ink))
    )
  }
  function balloon(cx, cy, V) {
    const rad = 17 * Math.cbrt(V)
    return islandInk.group(
      o(cx, cy, rad, '#77bdd0', ink, 2.6) +
        o(cx, cy - 0.7, rad - 2, '#b6e2db', '#ffe3a1', 1.8) +
        islandInk.arc(cx, cy, rad - 4, 117, 286, '#edffed', 2.6) +
        islandInk.arc(cx, cy, rad - 4, 327, 418, '#62a7bb', 3.2) +
        crisp(
          r(cx - 0.55 * rad, cy - 0.47 * rad, 6, 4, white) + r(cx - 0.37 * rad, cy - 0.6 * rad, 3, 3, white)
        ) +
        p(`M${cx} ${cy - rad}q${rad * 0.61} ${rad} 0 ${rad * 2}`, '#2b788b', 1.6) +
        p(`M${cx} ${cy - rad}q${-rad * 0.61} ${rad} 0 ${rad * 2}`, '#2b788b', 1.6) +
        islandInk.dash(cx - rad + 1, cy, cx + rad - 1, cy, '#477783', 1.3, '3 2'),
      'data-volume="' + V + '" data-bag-radius="' + rad + '"'
    )
  }

  // Equal volumes carry equal molecule counts at equal T and p.
  // Gas particles are symbolic throughout. They do not trace collisions.
  function gasCell(cx, base, w, H, number, kind = 'azure', fixed = true, rail = H) {
    const x = cx - w / 2,
      y = base - H,
      c = kind === 'clay' ? '#ffe5ce' : '#d9efef'
    const columns = Math.ceil(Math.sqrt((number * w) / H)),
      rows = Math.ceil(number / columns)
    return islandInk.group(
      panel(x - 8, base, w + 16, 10, 'slate', 3) +
        crisp(
          r(x - 4, base - rail - 10, 4, rail + 10, ink) +
            r(x + w, base - rail - 10, 4, rail + 10, ink) +
            r(x - 3, base - rail - 10, 2, rail + 10, '#6495a2') +
            r(x + w + 1, base - rail - 10, 2, rail + 10, '#8bb9b7') +
            r(x, y, w, H, c) +
            r(x + 1, y, 3, H, '#739ca7') +
            r(x + 5, y, 2, H, white) +
            r(x + w - 6, y, 5, H, '#90b1b680')
        ) +
        rep(number, (k) => {
          const u = ((k % columns) + 0.5 + 0.18 * Math.cos(k * 81)) / columns
          const v = (Math.floor(k / columns) + 0.5 + 0.21 * Math.sin(k * 52)) / rows
          return ball(
            x + 6 + (w - 12) * u,
            y + 5 + (H - 10) * v,
            Math.min(5, (0.27 * w) / columns, (0.27 * H) / rows),
            kind
          )
        }) +
        (fixed
          ? panel(x - 8, y - 11, w + 16, 12, 'slate')
          : crisp(
              r(cx - 5, base - rail - 17, 10, rail - H + 10, ink) +
                r(cx - 3, base - rail - 17, 6, rail - H + 10, '#92b4b1') +
                r(cx - 2, base - rail - 17, 2, rail - H + 10, ivory)
            ) +
            panel(cx - 18, base - rail - 23, 36, 8, 'slate') +
            panel(x, y - 11, w, 11, 'ochre')) +
        panel(cx - 10, base, 20, 8, 'ochre'),
      'data-depth="' + H + '" data-gas-count="' + number + '"'
    )
  }

  {
    const levels = [5, 10, 15, 20],
      water = [294, 285, 282, 279],
      supply = [4, 5, 6, 7, 8]
    function probe([a, b, c]) {
      const V0 = supply[a],
        h = levels[b],
        T = c ? water[b] : 300
      const pressure = 100 + 10 * h,
        volume = (((V0 * 100) / pressure) * T) / 300
      return { V0, h, water: water[b], T, pressure, volume, net: 10 * (volume - 2.85) }
    }
    function diver(v, done) {
      const s = probe(v),
        x = 132,
        y = 45 + s.h * 8,
        rad = 17 * Math.cbrt(s.volume)
      return card(
        '水下悬浮校准架。囊心深度 ' + s.h + ' m。囊体半径按体积的立方根缩放。深度与囊体采用不同刻度。',
        reef() +
          rep(5, (k) => {
            const y = 45 + 40 * k
            return (
              chip(6, y - 10, 28, 20, '#204259') +
              label(20, y + 5, String(5 * k), white, 14) +
              l(37, y, 53, y, '#e8ffe6', 2.1) +
              (k ? rep(4, (z) => l(42, y - 8 - z * 8, 48, y - 8 - z * 8, '#9cdad5', 1.2)) : '')
            )
          }) +
          glassLabel(33, 27, 57, '深度/m') +
          l(47, 45, 47, 205, '#d8ffed', 1.3) +
          islandInk.dash(48, y, x - rad - 1, y, '#fff281', 2, '5 4') +
          crisp(
            r(180, 12, 8, 248, ink) +
              r(181, 13, 6, 245, '#627785') +
              r(182, 13, 2, 245, '#a6bcc4') +
              rep(17, (j) => r(184, 20 + j * 14, 3, 4, '#355566')) +
              r(x, y - 3, 51, 6, ink) +
              r(x, y - 2, 51, 3, '#aed0b8')
          ) +
          panel(173, y - 12, 21, 24, 'ochre') +
          o(183, y, 4, done ? mint : honey, ink, 1.5) +
          balloon(x, y, s.volume) +
          crisp(r(x - 3, y + rad - 1, 6, 10, ink) + r(x - 2, y + rad - 1, 4, 10, honey)) +
          panel(x - 20, y + rad + 7, 40, 12, 'slate', 3) +
          (done ? glassLabel(100, 244, 118, '支架作用力为零') : '') +
          sight(284, 31, '水面装气量', s.V0.toFixed(1) + ' L', 'slate', 136) +
          sight(284, 91, '该层水温', s.water - 273 + ' ℃', 'azure', 136) +
          sight(284, 151, '气体温度', s.T - 273 + ' ℃', v[2] ? 'azure' : 'ochre', 136) +
          sight(284, 211, '囊内表压', s.pressure - 100 + ' kPa', 'jade', 136) +
          label(284, 260, '水面气压 100 kPa', edge, 14) +
          label(180, 292, '体积对比按比例，深度另用左侧标尺', pine, 14),
        306
      )
    }
    function pump(i, done) {
      return card(
        '从刚性容器抽出一半气体，温度恢复到原值，两态容积相同。每颗球表示相同数量的气体分子。',
        rep(2, (j) => {
          const x = 87 + j * 186
          return (
            label(x, 25, j ? '抽出一半后' : '原来') +
            gasCell(x, 151, 115, 90, j ? 8 : 16) +
            label(x, 187, '300 K', edge, 16) +
            (done ? label(x, 218, j ? '数密度减半' : '原分子数密度', j ? brick : pine, 15) : '')
          )
        }) +
          arrow(156, 102, 204, 102, teal, 2.4) +
          label(
            180,
            249,
            done ? '平均平动动能相同，末态压强较低' : '容积与温度都相同，气体分子数有变化',
            pine,
            14
          ),
        264
      )
    }
    function marks(i, done) {
      const absolute = i > 0 || done
      return card(
        '水下同一深度的两个柔软气囊。它们分别在不同温度下达到平衡，装有相同物质的量的气体。',
        label(180, 23, '两囊表压均为 150 kPa，大气压 100 kPa') +
          rep(2, (k) => {
            const x = 89 + k * 182
            return (
              reader(x - 75, 43, 150, '气体的绝对压强', absolute ? '250 kPa' : '？', k ? teal : blue) +
              label(x, 126, k ? '乙　280 K' : '甲　300 K', edge, 17) +
              reader(
                x - 75,
                146,
                150,
                '平衡体积',
                k ? (i && done ? '2.80 L' : '？') : '3.00 L',
                k ? teal : blue
              )
            )
          }) +
          label(
            180,
            232,
            i
              ? done
                ? '温度降为原来的 14/15，体积也降为 14/15'
                : '气囊内外压强相同，忽略薄膜张力'
              : '表压的零点取在当地大气压',
            pine,
            14
          ),
        249
      )
    }
    function trace(i, done) {
      const b = i > 0 || done,
        c = i > 1 || (i === 1 && done)
      const d = i === 2 && done
      return card(
        '同一气样在 A、B、C 三个平衡状态下的记录。另有一行 D，需核查气体的量有无改变。',
        readings(
          12,
          [
            ['状态', 'p/kPa', 'V/L', 'T/K', 'pV/T'],
            ['A', '120', '2.0', '300', '0.80'],
            ['B', b ? '180' : '？', '2.0', '450', b ? '0.80' : '？'],
            ['C', c ? '225' : '？', '1.6', '450', c ? '0.80' : '？'],
            ['D', '180', '2.0', '400', d ? '0.90' : '？'],
          ],
          [61, 69, 62, 61, 91],
          (r, j) => r === i + 2 && j > 0,
          33
        ) +
          label(180, 207, '均为绝对压强　末列单位 kPa·L/K', edge, 14) +
          label(180, 237, ['A 到 B　容积不变', 'B 到 C　温度不变', 'D 点气体的量是否变了？'][i], pine, 15),
        255
      )
    }
    function ascent(i, done) {
      const abs = i > 0 || done,
        vol = i > 1 || (i === 1 && done)
      return card(
        '回收柔软气囊。深处体积 2.40 L，上升到 2 m 深时实测 3.15 L。核查两个状态的气体的量。',
        readings(
          8,
          [
            ['深度', '温度', '实测体积', '绝对压强'],
            ['8 m', '288 K', '2.40 L', abs ? '180 kPa' : '？'],
            ['2 m', '300 K', '3.15 L', abs ? '120 kPa' : '？'],
          ],
          [70, 78, 93, 102],
          (r, c) => r > 0 && (i === 0 ? c === 3 : i === 1 ? r === 1 && c === 2 : r === 2 && c === 2),
          35
        ) +
          label(180, 145, '水面气压 100 kPa，每加深 1 m 增压 10 kPa', edge, 14) +
          reader(15, 169, 154, '若不漏气的末体积', vol ? '3.75 L' : '？', teal) +
          reader(191, 169, 154, '实际剩余比例', i === 2 && done ? '84%' : '？', plum) +
          label(180, 252, i === 2 && done ? '少了原气体的 16%' : '比较末态的实测体积与理论体积', pine, 15),
        267
      )
    }
    islandMissions['P24-1'] = {
      title: '潜标校准架',
      crew: 'flight',
      brief: '给潜标选装气量，找到能瞬时悬停的水层',
      intro:
        '水下标尺在涨潮时偏了。新潜标的气囊会随水压和温度改变大小。先把潜标锁在支架上，校到浮力正好抵消重力，再松开。',
      observe: lesson(
        '从撞击次数看压强',
        '从刚性密闭罐中抽出一半气体，关阀后等温度回到原值。小球只表示分子数的相对多少。',
        pump,
        [
          choice(
            '这时罐内的压强怎样变化？',
            [
              [
                '减小。单位面积上单位时间内的碰撞次数减少',
                '温度不变，平均平动动能不变。同样空间内的分子数变少了。',
              ],
              [
                '不变。只要温度不变，压强就不变',
                '相同的温度保证了平均平动动能相同。再比较相同体积内有多少个分子。',
              ],
              ['增大。余下分子彼此相隔更远，撞墙时更快', '分子在两次碰撞之间不会因多跑了一段路就自动加速。'],
            ],
            [
              '先只看两边的温度，判断分子的平均平动动能。',
              '再取同一块器壁，比较一段较长时间内分子撞上它的次数。',
            ],
            '压强是单位面积器壁所受的平均压力。气体种类和温度相同，单次撞击传给器壁的平均冲量相同。分子数密度减半，单位面积上单位时间内的平均碰撞次数也减半。'
          ),
        ]
      ),
      operate: device(
        '校准可变容积的潜标',
        tex`在水面按 $100\ \mathrm{kPa}$、$27\ ^\circ\mathrm C$ 装气后密封。气囊柔软，忽略膜张力和囊内各处的压强差。气体可保持原温，也可与该层水同温。每深入 $1\ \mathrm m$，表压增加 $10\ \mathrm{kPa}$。`,
        {
          goal: tex`调到撤架瞬间浮力与重力平衡。潜标总质量按 $2.85\ \mathrm{kg}$ 计，只计气囊排水。水的密度为 $1.00\ \mathrm{kg/L}$。`,
          controls: [
            { name: '水面装气体积', labels: supply.map((v) => v + ' L') },
            { name: '锁定深度', labels: levels.map((h) => h + ' m'), start: 2 },
            { name: '温度控制', labels: ['恒温 27 ℃', '与该层水同温'] },
          ],
          picture: diver,
          meters: (v) => {
            const s = probe(v)
            return [
              ['囊内表压', s.pressure - 100 + ' kPa'],
              ['气体温度', s.T + ' K'],
              ['实测囊体积', s.volume.toFixed(3) + ' L'],
            ]
          },
          check: (v) => {
            const s = probe(v)
            if (Math.abs(s.net) < 1e-7) return true
            if (s.net < 0) return '排开的水比潜标轻，撤架会下沉。固定温度，试着减小水压或增大水面装气量。'
            if (v[2] === 0) return '排开的水偏重。取同一深度，试一试让气囊里的气体随水层降温。'
            return '浮力太大，撤架会上浮。保持装气量不变移到深处，或在同一水层减少装气量。'
          },
          hints: [
            '浮力等于所排开液体的重力。每排开 1 L 水，就相当于托住 1 kg 的质量。',
            '保持水面装气量不变，逐层下移。计算时应把囊内表压加上 100 kPa，得到绝对压强。',
            tex`固定同一团气体，$V=V_0\dfrac{100}{p}\dfrac{T}{300}$。$p$ 用绝对压强的千帕数，$T$ 用开尔文数。先找到略偏大的恒温结果，再尝试冷却。`,
          ],
          pass: tex`装 $6\ \mathrm L$，在 $10\ \mathrm m$ 深处让气体冷却到 $285\ \mathrm K$。压强加倍，温度变为原来的 $0.95$，囊体积为 $2.85\ \mathrm L$，撤架瞬间合力为零。`,
          submit: '检验撤架条件',
        }
      ),
      discover: lesson(
        '压力表的零点在哪里',
        '两只气囊在同一水层达到平衡，装有等量的同种理想气体。甲由恒温器维持原温，乙与水同温。温度均匀，忽略薄膜张力。',
        marks,
        [
          {
            prompt: '写气体状态方程时，应使用多少千帕的压强？',
            unit: 'kPa',
            answer: 250,
            hints: ['相对于大气压，仪表才把读数记成零。', '气体的绝对压强等于表压加上当地大气压。'],
            why: '表压是高出大气压的部分。绝对压强从真空算起，是 150 kPa 加上 100 kPa。',
            feedback: '检查用的是表压还是从真空算起的压强。',
          },
          {
            prompt: '甲的平衡体积是 3.00 L，乙是多少升？',
            unit: 'L',
            answer: 2.8,
            decimals: 2,
            hints: [
              '两者的绝对压强相同。',
              '同样的量在相同压强下，体积与热力学温度成正比。',
              tex`把甲的体积乘以 $\dfrac{280}{300}$。`,
            ],
            why: tex`$p$ 和 $n$ 相同，$V/T$ 相同，所以 $V_{\text{乙}}=3.00\times\dfrac{280}{300}\ \mathrm L=2.80\ \mathrm L$。`,
            feedback: '温度较低的一囊应更小。用开尔文温度比计算。',
          },
        ]
      ),
      derive: lesson(
        '把两组实验关系合在一起',
        'A、B、C 取同一份理想气体。第一步固定体积，只升温。第二步保持高温不变，缓慢压缩。D 是另外一次记录。',
        trace,
        [
          {
            prompt: 'A 到 B，压强和热力学温度成正比。B 的压强是多少？',
            answer: 180,
            unit: 'kPa',
            hints: [
              '在温度列中找到初、末温度，再确认两次体积相同。',
              tex`$p_B/p_A=T_B/T_A$，乘在原压强上的是末温与初温之比。`,
            ],
            feedback: '温度变为原来的 1.5 倍。体积保持不变，压力表应显示更高的绝对压强。',
            why: '定容时分子数密度不变。升温使平均平动动能增加，压强由 120 kPa 增至 180 kPa。',
          },
          {
            prompt: 'B 到 C，压强与体积的乘积不变。C 的压强是多少？',
            answer: 225,
            unit: 'kPa',
            hints: [
              '这一步要从 B 出发，温度不再变化。',
              tex`由 $p_C V_C=p_B V_B$，有 $p_C=180\times\dfrac{2.0}{1.6}\ \mathrm{kPa}$。`,
            ],
            feedback: '先看压缩方向。压强应该比 B 态更高。',
            why: tex`等温时 $pV$ 不变，等容时 $p/T$ 不变。两段的共同不变量是 $pV/T$。给定气体的量，任意两平衡态间都可构造这样的中间态。`,
          },
          choice(
            tex`由 $pV=nRT$，若 D 行数据无误，能与 A、B、C 属于同一份定量理想气体吗？`,
            [
              ['不能，D 的物质的量较大', 'D 的末列为 0.90，比原来的 0.80 大。'],
              [
                '能，D 与 B 的压强和体积都相同',
                '还要比较温度。相同体积内，在较低温度下得到同样压强，需要更多分子。',
              ],
              ['不能，D 的物质的量较小', '核对分母中的温度。D 的温度小于 B，末列反而更大。'],
            ],
            ['先填 D 行最后一格。', '把理想气体状态方程两边同时除以热力学温度，看看哪一项正比于气体的量。'],
            tex`$pV/T=nR$。D 的物质的量是原来的 $0.90/0.80=1.125$ 倍。只有先确定气体的量没变，才能直接让两次的 $pV/T$ 相等。`
          ),
        ]
      ),
      guide: lesson(
        '回收记录能查出漏气吗',
        '另一只气囊从深水缓慢上移，只可能漏气，不会进气。囊内气压等于同深度水压。温度和体积以两次实测值为准，气体视为理想气体。',
        ascent,
        [
          choice(
            '从水深 8 m 到 2 m，两次的绝对压强依次是多少？',
            [
              ['180 kPa、120 kPa', '大气压和上方水柱产生的压强都要计入。'],
              ['80 kPa、20 kPa', '这两项只是相对于大气压的增量。'],
              ['120 kPa、180 kPa', '由深处到浅处，水柱产生的压强在减小。'],
            ],
            ['以水面为深度零点，那里已经有 100 kPa。', '每米增加 10 kPa，按回收时的先后顺序相加。'],
            tex`由 $p=p_0+\rho gh$，先后为 $180\ \mathrm{kPa}$、$120\ \mathrm{kPa}$。`
          ),
          {
            prompt: '先假设完全不漏气。在实测末温和末压下，气囊应有多少升？',
            unit: 'L',
            answer: 3.75,
            decimals: 2,
            hints: [
              '先按不漏气的假设作预测，暂时不用实测的末体积。',
              '温度升高和压强减小都会使体积增大。',
              tex`$V'=2.40\times\dfrac{180}{120}\times\dfrac{300}{288}\ \mathrm L$。`,
            ],
            why: '先在原温下减压，体积变成 3.60 L。再在末压下升温，理论体积变成 3.75 L。',
            feedback: '分别检查温度比、压强比的方向。',
          },
          {
            prompt: '实测末体积为 3.15 L，漏掉了原气体物质的量的百分之几？',
            unit: '%',
            answer: 16,
            hints: [
              '比较理论和实测的末态。这两者有相同压强和温度。',
              '相同压强和温度下，体积比就是物质的量之比。',
              tex`$\dfrac{3.15}{3.75}$ 给出剩余比例。还需换算成漏掉的百分数。`,
            ],
            why: tex`剩余量占 $3.15/3.75=84\%$，因此漏掉 $16\%$。虽然气囊比深水时大，里面的气体却变少了。`,
            feedback: '分母应是原气体全部保留时，在同一末温末压下的体积。',
          },
        ]
      ),
    }
  }

  {
    // The same amount of gas is used after each reset. At 300 K the
    // product p*h is 1800 kPa cm. A new load implies a new initial height.
    const loads = [2, 4, 6],
      limits = [17, 18, 19, 20],
      temperatures = [330, 360, 390, 420, 450]
    function run([a, b, c]) {
      const mass = loads[a],
        limit = limits[b],
        T = temperatures[c]
      const P = 100 + 5 * mass,
        H = 1800 / P
      const reach = (P * limit) / 6
      const h = Math.min(limit, (6 * T) / P),
        p = Math.max(P, (6 * T) / limit)
      return { mass, limit, T, P, H, reach, h, p, lift: h - H, force: 2 * (p - P) }
    }
    function apparatus(cx, base, k, { mass, h, H, limit, T }, w = 103) {
      const x = cx - w / 2,
        y = base - h * k,
        y0 = base - H * k,
        yMax = base - limit * k
      const top = base - k * (Math.max(limit, 21) + 1)
      const warm = T > 360
      return islandInk.group(
        panel(x - 12, base, w + 24, 14, 'slate', 4) +
          crisp(
            r(x - 5, top, w + 10, base - top, ink) +
              r(x, top, w, base - top, ivory) +
              r(x - 3, top, 3, base - top, '#69898a') +
              r(x + w, top, 4, base - top, '#82a6a3') +
              r(x, y, w, base - y, warm ? '#ffddc3' : '#daeeed') +
              r(x + 1, y, 3, base - y, '#90b3bd') +
              r(x + 5, y, 2, base - y, white) +
              r(x + w - 5, y, 4, base - y, '#6d8f9370')
          ) +
          rep(15, (j) => {
            const u = ((j % 3) + 0.5 + 0.24 * Math.sin(j * 30)) / 3,
              v = (Math.floor(j / 3) + 0.5 + 0.21 * Math.cos(j * 14)) / 5
            return ball(
              x + 8 + (w - 16) * u,
              y + 5 + (base - y - 10) * v,
              Math.min(5, 0.064 * w),
              warm ? 'clay' : 'azure'
            )
          }) +
          panel(x, y - 12, w, 12, 'ochre') +
          crisp(r(cx - 18, y - 14, 36, 3, ink) + r(x, y - 2, w, 2, ink)) +
          rep(mass / 2, (j) => panel(cx - 16, y - 23 - j * 9, 32, 9, 'slate', 2)) +
          rep(2, (j) => {
            const left = j ? x + w - 13 : x - 12
            return (
              panel(left, yMax - 26, 25, 14, h === limit ? 'clay' : 'sand', 3) +
              o(left + 12.5, yMax - 19, 2.7, h === limit ? sun : ivory, ink, 1)
            )
          }) +
          islandInk.dash(x - 8, y0, x + w + 8, y0, '#634594', 1.95, '6 3') +
          dim(x - 19, base, x - 19, y, edge) +
          crisp(
            r(x - 6, base, w + 12, 2, ink) +
              r(cx - 24, base + 6, 48, 3, honey) +
              rep(5, (j) => r(cx - 23 + 10 * j, base + 4, 5, 5, orange))
          ),
        'data-height="' + h + '" data-reference="' + H + '" data-limit="' + limit + '"'
      )
    }
    function track(s) {
      const x = (h) => 222 + (h - 12) * 12,
        y = (p) => 162 - (p - 100) * 1.67
      return (
        label(257, 27, 'p / kPa', edge, 15) +
        rep(3, (j) => {
          const p = 100 + j * 30
          return l(x(12), y(p), x(21.5), y(p), line, 1.4) + t(215, y(p) + 5, p, edge, 14, 'end')
        }) +
        arrow(222, 172, 222, 39, ink, 1.6, 7) +
        arrow(217, 169, 343, 169, ink, 1.6, 7) +
        [12, 15, 18, 21]
          .map((h) => l(x(h), 164, x(h), 173, ink, 1.6) + label(x(h), 192, h, edge, 14))
          .join('') +
        label(300, 215, 'h / cm', edge, 15) +
        islandInk.dash(x(s.limit), 43, x(s.limit), 166, brick, 1.7, '5 4') +
        l(x(s.H), y(s.P), x(s.h), y(s.P), teal, 3.4) +
        (s.force > 0 ? l(x(s.h), y(s.P), x(s.h), y(s.p), orange, 3.4) : '') +
        o(x(s.H), y(s.P), 4.2, ivory, plum, 2.3) +
        o(x(s.h), y(s.p), 4.6, sun, ink, 2.1) +
        label(273, 248, '红虚线为高度上限', brick, 14)
      )
    }
    function scene(v, done) {
      const s = run(v)
      return card(
        '限位活塞与压强、气柱高度关系。空心点为初态，实心点为末态。限位后接触块转为橙色。',
        label(92, 24, '紫虚线为初始高度', plum, 14) +
          apparatus(98, 239, 8, s) +
          track(s) +
          glassLabel(92, 284, 148, s.mass + ' kg　' + s.T + ' K') +
          label(
            265,
            286,
            done ? '两卡扣各受力 20 N' : s.h < s.limit ? '自由上移' : s.force > 0 ? '已压紧卡扣' : '刚好接触',
            done ? brick : pine,
            15
          ),
        305
      )
    }
    function balance(i, done) {
      return card(
        '气体位于活塞下方。上方通大气，活塞没有碰到卡扣。缓慢上移，活塞与配重整体受力可按平衡处理。',
        label(180, 21, '活塞和配重一起作为研究对象') +
          apparatus(88, 187, 5, { mass: 4, h: 14, H: 14, limit: 20, T: 300 }, 92) +
          panel(216, 103, 118, 16, 'ochre', 3) +
          panel(248, 84, 54, 19, 'slate', 3) +
          label(274, 57, '大气压力', edge, 14) +
          rep(2, (k) => arrow(225 + 100 * k, 65, 225 + 100 * k, 101, blue, 2.5, 8)) +
          arrow(274, 98, 274, 151, brick, 2.7, 9) +
          label(309, 146, '重力', brick, 14) +
          (done
            ? arrow(230, 177, 230, 121, teal, 2.7, 9) + label(286, 181, '气体压力', pine, 14)
            : label(269, 181, '下方气体', edge, 15)) +
          label(
            180,
            234,
            done ? '下方气体的压力还需托住活塞和配重' : '右侧只标出向下的力，箭头示意方向',
            pine,
            14
          ),
        249
      )
    }
    function reference(i, done) {
      return card(
        '同一个活塞在 A 态刚碰上限，B 态温度更高。两态高度相同。',
        readings(
          14,
          [
            ['状态', '气柱高', '气温', '气压'],
            ['A 刚触及', '18 cm', '360 K', '120 kPa'],
            ['B 已压紧', '18 cm', '420 K', '140 kPa'],
          ],
          [97, 72, 75, 98],
          (r, c) => r > 0 && c === (i ? 3 : 1),
          34
        ) +
          rep(2, (j) => {
            const x = 91 + j * 178
            return (
              panel(x - 57, 159, 114, 14, 'ochre', 3) +
              rep(2, (k) => panel(x - 62 + 104 * k, 145, 20, 14, j ? 'clay' : 'sand', 3)) +
              (i === 1 && done && j
                ? rep(2, (k) => arrow(x - 52 + 104 * k, 131, x - 52 + 104 * k, 164, brick, 2.7, 7))
                : '') +
              label(
                x,
                198,
                i && done ? (j ? '存在向下压力' : '接触力为零') : j ? 'B 加热后' : 'A 刚触及',
                i && done && j ? brick : pine,
                14
              )
            )
          }) +
          label(180, 235, i ? '同一外载，两个状态都静止' : '缓慢加热，活塞不能穿过上限', edge, 15),
        251
      )
    }
    function derive(i, done) {
      const ready = (k) => i > k || (i === k && done)
      return card(
        '竖直气缸，活塞下方密封气体。自由滑动时活塞承受自身重力与大气压力。气柱初始高 20 cm，上限 25 cm。',
        label(180, 24, '活塞质量 3.0 kg　面积 25 cm²') +
          label(180, 51, '大气压 98 kPa　重力加速度 10 m/s²', edge, 14) +
          readings(
            69,
            [
              ['阶段', '气柱高', '气温', '气压'],
              ['初态', '20 cm', '288 K', ready(0) ? '110 kPa' : '？'],
              ['刚触及', '25 cm', ready(1) ? '360 K' : '？', ready(0) ? '110 kPa' : '？'],
              ['末态', ready(1) ? '25 cm' : '？', '396 K', ready(2) ? '121 kPa' : '？'],
            ],
            [82, 78, 78, 98],
            (r, c) => r === Math.min(i + 1, 3) && c === (i === 1 ? 2 : 3),
            31
          ) +
          label(
            180,
            227,
            i < 3 ? '缓慢加热　忽略摩擦' : done ? '挡板作用力 27.5 N，方向向下' : '挡板要抵消哪一部分力？',
            i === 3 ? brick : pine,
            15
          ),
        244
      )
    }
    function release(i, done) {
      const ready = (k) => i > k || (i === k && done)
      const p = ready(0) ? '120 kPa' : '？',
        h = ready(2) ? '12 cm' : '？'
      return card(
        '气体缓慢冷却。起初活塞被上挡板挡住，外界压力与活塞重力之和为 300 N。面积 25 cm²。',
        label(180, 24, '冷却时追踪气柱　横截面积 25 cm²') +
          readings(
            42,
            [
              ['阶段', '气柱高', '气温', '气压'],
              ['初态', '16 cm', '400 K', '160 kPa'],
              ['刚离开', ready(0) ? '16 cm' : '？', ready(1) ? '300 K' : '？', p],
              ['末态', h, '225 K', ready(1) ? p : '？'],
            ],
            [82, 78, 78, 98],
            (r, c) => (i === 0 ? r === 2 && c === 3 : i === 1 ? r === 2 && c === 2 : r === 3 && c === 1),
            32
          ) +
          label(180, 199, '大气压力与活塞重力的合力为 300 N', edge, 15) +
          label(
            180,
            230,
            !i
              ? '开始时挡板还在向下压活塞'
              : i === 1
                ? '从初态到刚离开，体积不变'
                : i === 2
                  ? '继续冷却，活塞自由下移'
                  : done
                    ? '外界做正功 12 J'
                    : '气柱的高度共减小了 4 cm',
            pine,
            15
          ),
        247
      )
    }

    islandMissions['P24-2'] = {
      title: '天窗限位器',
      crew: 'belt',
      brief: '调好活塞行程，让天窗卡扣受力达标',
      intro:
        '靠热胀冷缩开合的观测窗换了卡扣。升温时，活塞先把窗推开，随后压紧卡扣。要分别校准行程和卡扣承受的力。',
      observe: lesson(
        '上移时，活塞为什么不加速',
        '竖直气缸下方密封理想气体，气缸上方与大气相通。忽略摩擦，重力不可忽略。活塞缓慢上升，尚未触碰上方卡扣。',
        balance,
        [
          choice(
            '若大气压和配重不变，此时气体压强怎样？',
            [
              ['近似不变且大于大气压', '下方气体对活塞的压力平衡大气压力和总重力。'],
              ['保持不变且等于大气压', '若上下气体压强相等，重力将使活塞下落。'],
              ['一直增大才能维持缓慢上移', '近似匀速并不需要持续的向上合力。此时体积可随温度增大。'],
            ],
            [
              '把活塞与配重作为整体，看看有几个向下的力。',
              '缓慢移动且惯性影响可忽略时，向上的力要与向下的力平衡。',
            ],
            tex`设总质量为 $m$，活塞面积为 $S$。向上的 $pS$ 平衡向下的 $p_0S+mg$。故 $p=p_0+mg/S$，只要活塞还能自由缓移且外载不变，气体就保持等压。`
          ),
        ]
      ),
      operate: device(
        '调好两个卡扣',
        tex`每次先在 $300\ \mathrm K$ 以所选总质量平衡，再缓慢加热。同一份气体始终有 $ph/T=6\ \mathrm{kPa\cdot cm/K}$。大气压 $100\ \mathrm{kPa}$，活塞面积 $20\ \mathrm{cm^2}$，取 $g=10\ \mathrm{m/s^2}$，忽略摩擦。`,
        {
          goal: '让活塞从各自初始位置升高 3.00 cm，最后对两个卡扣的压力各为 20 N。两卡扣受力均分。',
          controls: [
            { name: '活塞与配重总质量', labels: loads.map((m) => m + ' kg') },
            { name: '气柱高度上限', labels: limits.map((h) => h + ' cm') },
            { name: '加热末温', labels: temperatures.map((t) => t + ' K') },
          ],
          picture: scene,
          meters: (v) => {
            const s = run(v)
            return [
              ['初始高度', s.H.toFixed(2) + ' cm'],
              ['末高度', s.h.toFixed(2) + ' cm'],
              ['自由时压强', s.P + ' kPa'],
              ['末压强', s.p.toFixed(2) + ' kPa'],
            ]
          },
          check: (v) => {
            const s = run(v)
            if (Math.abs(s.lift - 3) > 1e-6)
              return Math.abs(s.H + 3 - s.limit) > 0.001
                ? '卡扣压紧时，末高度等于上限。先让上限高出初始高度 3.00 cm，初始高度由总质量决定。'
                : '卡扣位置合适，但加热不够，活塞还没碰到卡扣。'
            if (s.h < s.limit) return '升高了 3.00 cm，但还没接触卡扣。先把卡扣降到这里，再升温。'
            if (s.force < 1e-6)
              return '行程到了，卡扣还没有受力。接触后还需继续加热，使气压超过自由移动时的压强。'
            if (Math.abs(s.force - 40) > 1e-6)
              return s.force > 40
                ? '行程合适，但两个卡扣的总压力超过了 40 N。稍微降低末温。'
                : '行程合适，两个卡扣的总压力还不到 40 N。提高末温，观察图上的竖直段。'
            return true
          },
          hints: [
            '调总质量，核对初始高度与上限能否相差 3.00 cm。再加热到末高度与上限相同。',
            tex`两个卡扣分担超过原来平衡值的力。总压力大小为 $(p_{\text{末}}-p_{\text{自由}})S$。`,
            tex`面积 $20\ \mathrm{cm^2}=0.0020\ \mathrm{m^2}$。每增加 $1\ \mathrm{kPa}$，两个卡扣合计多受 $2\ \mathrm N$。`,
          ],
          pass: tex`总质量 $4\ \mathrm{kg}$ 时由 15 cm 升至 18 cm。继续加热至 $420\ \mathrm K$，气压由 120 kPa 升至 140 kPa。新增的 $40\ \mathrm N$ 由两个卡扣均分。`,
          submit: '核验开窗行程',
        }
      ),
      discover: lesson(
        '刚碰到和压紧有什么差别',
        '外载不变，气缸横截面积不变。比较同一份气体刚触及上挡板时的记录与继续加热后的记录。',
        reference,
        [
          choice(
            '从 A 到 B，应使用哪一个条件？',
            [
              ['体积不变，压强随温度升高而增大', '气柱高度与横截面积均不变。'],
              ['压强不变，体积随温度升高而增大', '挡板限定了最高位置。自由移动的条件已经失效。'],
              ['高度固定，温度也固定', '加热时温度仍可升高，只是活塞无法继续上移。'],
            ],
            ['比较 A、B 两行，找出相同的量。', '气柱体积是横截面积乘以气柱高度。'],
            tex`两段相接的 A 同时是等压段的终点和等容段的起点。A 到 B 有 $p/T$ 不变。`
          ),
          choice(
            '气体在 B 态的压强更大，活塞却仍静止。哪个力发生了变化？',
            [
              ['挡板向下的作用力由零增大', '它抵消了气压增大带来的额外推力。'],
              ['大气压力增大', '外界大气压和活塞面积没有变化。'],
              ['挡板增加了向上的支持力', '挡板在活塞上方，只能向下压住活塞。'],
            ],
            ['分别画出刚接触与压紧时活塞受到的力。', '气体推力增加，额外的力应当与增量反向。'],
            tex`刚触及时挡板的压力可以为零。此后相互挤压，挡板对活塞施加向下的压力，大小 $N=(p_B-p_A)S$。`
          ),
        ]
      ),
      derive: lesson(
        '用临界态连接两条规律',
        '把活塞下方的一定量理想气体从 288 K 缓慢加热到 396 K。上方敞开，横截面积恒定。先算临界温度，判断能否触及挡板。',
        derive,
        [
          {
            prompt: '初态气体的绝对压强为多少千帕？',
            unit: 'kPa',
            answer: 110,
            hints: [
              '活塞未接触挡板，大气压力和重力都朝下。',
              tex`$25\ \mathrm{cm^2}=2.5\times10^{-3}\ \mathrm{m^2}$，总重力为 $30\ \mathrm N$。`,
              tex`$p=p_0+\dfrac{mg}{S}$，把压强增量换成千帕再相加。`,
            ],
            feedback: '重力除以面积给出压强的增量。别漏掉大气压。',
            why: '重力对应的压强为 12 kPa，加上大气压，气体压强为 110 kPa。',
          },
          {
            prompt: '活塞刚触及上挡板时，气体的温度是多少开尔文？',
            unit: 'K',
            answer: 360,
            hints: [
              '自由缓移时压强保持不变。',
              '同一个等截面气缸内，体积之比等于气柱高度之比。',
              tex`$T_{\text{临}}=288\times\dfrac{25}{20}\ \mathrm K$。`,
            ],
            feedback: '用末高度与初高度之比。不能只用上移路程代替末高度。',
            why: '到达上限需要升温到 360 K。396 K 高于临界温度，随后还有一段等容加热。',
          },
          {
            prompt: '达到 396 K 时，气体压强是多少千帕？',
            unit: 'kPa',
            answer: 121,
            hints: [
              '再加热时高度维持在 25 cm。',
              '用刚触及时的温度作为第二段的初温。',
              tex`$p_{\text{末}}=110\times\dfrac{396}{360}\ \mathrm{kPa}$。`,
            ],
            feedback: '这段从刚触及上挡板时开始，温度比的分母应是 360 K。',
            why: '体积不变，温度变为原来的 1.1 倍，绝对压强也变为原来的 1.1 倍。',
          },
          {
            prompt: '末态时挡板对活塞的压力多大？',
            unit: 'N',
            answer: 27.5,
            decimals: 1,
            hints: [
              '活塞仍然静止。先把与自由移动时相同的力抵消。',
              tex`压力大小是压强增加量乘以面积，压强增加了 $11\ \mathrm{kPa}$。`,
            ],
            feedback: '应取气压相对于自由缓移时的增量，不是相对于外界大气的增量。',
            why: tex`挡板的压力向下，大小 $N=(121-110)\times10^3\times0.0025\ \mathrm N=27.5\ \mathrm N$。`,
          },
        ]
      ),
      guide: lesson(
        '反过来冷却，何时开始下降',
        '另一装置中，活塞起初压紧上挡板。缓慢冷却到 225 K，忽略摩擦，保持外载不变。活塞脱离上挡板后，下方没有障碍。',
        release,
        [
          {
            prompt: '在活塞刚离开挡板的一瞬间，气体的绝对压强是多少千帕？',
            unit: 'kPa',
            answer: 120,
            hints: ['这一瞬间，挡板刚好不再施力。', '向下的已知合力为 300 N，用它除以活塞面积。'],
            feedback: '25 cm² 需先化为平方米，算得的压强还需从帕换成千帕。',
            why: tex`$p=\dfrac{300}{25\times10^{-4}}\ \mathrm{Pa}=120\ \mathrm{kPa}$。起初气压高于此值，冷却时先保持等容。`,
          },
          {
            prompt: '刚脱离挡板的温度是多少？',
            unit: 'K',
            answer: 300,
            hints: [
              '从开始到刚离开，活塞的位置始终没变。',
              tex`$\dfrac{T_{\text{临}}}{400}=\dfrac{120}{160}$。`,
            ],
            feedback: '先把等容段的末压和初压作比。',
            why: '等容段末温是初温的四分之三。继续冷却，活塞才能向下移动。',
          },
          {
            prompt: '气温降到 225 K 时，气柱还有多高？',
            unit: 'cm',
            answer: 12,
            hints: [
              '刚离开时气柱仍高 16 cm，此后按等压变化。',
              '气柱高度之比等于热力学温度之比，分母取临界温度。',
            ],
            feedback: '初温 400 K 跨越了两段过程，不能直接用它求末高度。',
            why: tex`$h=16\times\dfrac{225}{300}\ \mathrm{cm}=12\ \mathrm{cm}$。`,
          },
          {
            prompt: '把气体作为研究对象。整个过程中外界对气体做了多少焦耳的功？',
            unit: 'J',
            answer: 12,
            hints: [
              '等容时活塞无位移，这段没有体积功。',
              '活塞移动时向下压缩气体，压力大小 300 N，位移 4 cm。',
            ],
            feedback: '把活塞下降距离化成米。外力方向和位移方向都向下。',
            why: tex`只有等压段有位移，外界对气体做正功 $W=300\times0.04\ \mathrm J=12\ \mathrm J$。`,
          },
        ]
      ),
    }
  }

  {
    // The contact-line inset uses one common scale along both axes.
    // On the height gauge, only x is enlarged. Zero h is the outer level.
    const radii = [0.2, 0.3, 0.4, 0.5, 0.6],
      angles = [0, 60, 90, 120],
      cosines = [1, 0.5, 0, -0.5]
    function rise([a, b]) {
      const radius = radii[a],
        cos = cosines[b],
        theta = angles[b]
      const height = (12 * cos) / radius,
        capacity = Math.max(0, Math.PI * radius ** 2 * height)
      return { radius, cos, theta, height, capacity }
    }
    function meniscus(x, y, radius, c, scale = 1) {
      const R = c ? radius / Math.abs(c) : 0
      const sag = c ? (R - Math.sqrt(Math.max(0, R * R - radius * radius))) * Math.sign(c) * scale : 0
      const edge = y - sag
      const arc = c ? `A${R} ${R * scale} 0 0 ${c < 0 ? 1 : 0} ${x + radius} ${edge}` : `L${x + radius} ${y}`
      return { edge, d: `M${x - radius} ${edge}${arc}` }
    }
    function column(s) {
      const cx = 112,
        base = 178,
        y = base - 2.12 * s.height
      const rd = s.radius * 38,
        x1 = cx - rd,
        x2 = cx + rd,
        top = 32
      const m = meniscus(cx, y, rd, s.cos, 0.57)
      const wash = s.cos < 0 ? '#9cc0d4' : '#8ad0d1'
      return islandInk.group(
        panel(7, 27, 191, 249, 'slate', 4) +
          chip(13, 32, 179, 238, '#e4efe3') +
          crisp(
            r(15, base, 176, 90, wash) +
              r(15, base, 176, 3, blue) +
              r(15, base + 3, 176, 2, white) +
              rep(17, (k) =>
                r(26 + ((k * 47) % 155), base + 11 + ((k * 9) % 69), 5 + (k % 4), 2, '#c7eeeb')
              ) +
              r(x1 - 5, top, 2 * rd + 10, 222, '#f8fef0')
          ) +
          f(m.d + `L${x2} 257H${x1}Z`, wash) +
          p(m.d, blue, 2.6) +
          rep(2, (j) => {
            const x = j ? x2 : x1 - 6
            return crisp(
              r(x, top, 6, 226, ink) +
                r(x + 1, top, 4, 226, '#75a2ab') +
                r(x + 1, top, 2, 226, ivory) +
                r(x - 2, top, 10, 4, ink)
            )
          }) +
          rep(10, (k) => {
            const h = (6 - k) * 10,
              yy = base - h * 2.12
            return (
              l(52, yy, 64, yy, ink, 1.4) +
              (k % 2 ? '' : label(35, yy + 5, String(h).replace('-', '−'), ink, 14))
            )
          }) +
          l(59, 50.8, 59, 241.6, ink, 1.35) +
          islandInk.dash(62, y, cx, y, brick, 1.8, '4 3') +
          islandInk.dash(cx + rd + 8, base, 189, base, ink, 1.5) +
          (s.height ? arrow(167, base, 167, y, brick, 2.1, 7, '', true) : '') +
          label(94, 19, '液面高度 / mm') +
          label(105, 301, '左图管径横向放大', edge, 14),
        'data-radius="' + s.radius + '" data-height="' + s.height + '" data-wall="' + s.theta + '"'
      )
    }
    function profile(s) {
      const x = 278,
        rd = 30,
        center = s.cos === 1 ? 116 : 99
      const m = meniscus(x, center, rd, s.cos)
      const sin = Math.sqrt(1 - s.cos ** 2)
      return (
        label(278, 20, '接触处放大') +
        f(m.d + `L${x + rd} 151H${x - rd}Z`, '#92d6dd') +
        p(m.d, blue, 2.3) +
        rep(2, (j) => {
          const sign = 2 * j - 1,
            u = x + sign * rd,
            wall = u - (j ? 0 : 8)
          return (
            crisp(
              r(wall, 45, 8, 106, ink) +
                r(wall + 1, 45, 6, 106, '#8caeb0') +
                r(wall + 3, 45, 3, 106, '#ecfff0')
            ) +
            arrow(u, m.edge, u + sign * 34 * sin, m.edge - 34 * s.cos, brick, 3.1, 9) +
            o(u, m.edge, 3.4, sun, ink, 1.5)
          )
        }) +
        label(278, 176, '红箭头为切向拉力', brick, 14) +
        reader(207, 192, 144, '竖直分量占比', (s.cos < 0 ? '−' : '') + Math.abs(s.cos), teal) +
        label(278, 269, '向上取正', edge, 14)
      )
    }
    function station(v, done) {
      const s = rise(v)
      return card(
        '以外液面为零。蓝线为管内液面，红箭头表示液柱在接触处受到的切向拉力。右图按等比例放大。',
        column(s) +
          profile(s) +
          label(276, 301, done ? '高出部分 5.65 μL' : '接触角 ' + s.theta + '°', done ? brick : pine, 14),
        317
      )
    }
    function snowflake(cx, cy) {
      const arm = (x, y, a, h) => {
        const point = (r, theta = a) => islandInk.xy(x, y, r, theta)
        return (
          l(x, y, ...point(h), '#235675', 5.5) +
          l(x, y, ...point(h), '#6cbed5', 3.6) +
          l(x - 1, y - 1, ...point(h - 1), '#dafbf3', 1.45)
        )
      }
      return (
        rep(6, (k) => {
          const a = 60 * k - 90
          return (
            arm(cx, cy, a, 58) +
            rep(3, (j) => {
              const [x, y] = islandInk.xy(cx, cy, 17 + 13 * j, a)
              return arm(x, y, a - 60, 18 - j * 3) + arm(x, y, a + 60, 18 - j * 3)
            }) +
            ball(...islandInk.xy(cx, cy, 56, a), 4.2, 'azure')
          )
        }) + ball(cx, cy, 8, 'azure')
      )
    }
    function crystal(i, done) {
      return card(
        '观察有六条晶枝的雪晶和一个远离固体表面、重力效应很小的球形液滴。',
        scope(10, 36, 163, 162) +
          scope(187, 36, 163, 162) +
          label(91, 24, '雪晶') +
          label(269, 24, '自由小液滴') +
          snowflake(91, 117) +
          o(268, 117, 51, '#66bcd0', '#d9fff2', 2.6) +
          islandInk.arc(268, 117, 46, 2, 114, '#287092', 5) +
          islandInk.arc(268, 117, 45, 192, 254, '#b9f6ee', 4.6) +
          crisp(
            r(239, 92, 5, 10, white) +
              r(243, 89, 6, 4, white) +
              r(242, 98, 4, 5, white) +
              r(291, 136, 6, 3, '#c8e79a')
          ) +
          (done
            ? rep(3, (j) =>
                islandInk.dash(
                  ...islandInk.xy(91, 117, 65, 60 * j - 90),
                  ...islandInk.xy(91, 117, 65, 60 * j + 90),
                  sun,
                  1.2
                )
              )
            : '') +
          label(
            180,
            228,
            done ? '晶体可有特定生长方向，液面趋于收缩' : '液滴所在位置没有固体与它接触',
            pine,
            14
          ),
        246
      )
    }
    function compare(i, done) {
      return card(
        '同一液体。甲、乙用同种管壁，内半径不同。丙只改变管壁，竖直分量为负。',
        readings(
          10,
          [
            ['管', '半径/mm', '竖直占比', '高度/mm'],
            ['甲', '0.30', '0.50', '20'],
            ['乙', '0.60', '0.50', i || done ? '10' : '？'],
            ['丙', '0.30', '−0.50', i && done ? '−20' : '？'],
          ],
          [50, 95, 98, 102],
          (r, c) => r === (i ? 3 : 2) && c > 0,
          32
        ) +
          label(180, 167, '竖直方向向上为正，高度以外液面为零', edge, 14) +
          label(180, 200, i ? '比较甲、丙　只改变管壁材料' : '比较甲、乙　只改变管径', pine, 15),
        217
      )
    }
    function tube(i, done) {
      const ready = (k) => i > k || (done && i === k),
        rd = 41,
        x = 87,
        y = 102
      return card(
        '管口俯视为圆，圆周是管壁与液面的接触线。内半径 0.50 mm，竖直分量是切向拉力的一半。',
        label(x, 27, '俯视管内') +
          o(x, y, rd + 6, '#97b2b3', ink, 1.8) +
          o(x, y, rd, '#9bdadd', brick, 3.4) +
          o(x, y, 2.5, ink, 'none', 0) +
          dim(x, y, x + rd, y, ink) +
          label(x + 20, y - 8, 'r', ink, 17) +
          label(x, 181, '红圈为接触线', brick, 14) +
          reader(170, 15, 179, '接触线长度', ready(0) ? 'π mm' : '？', brick) +
          reader(170, 79, 179, '竖直合力', ready(1) ? '30π μN' : '？', teal) +
          reader(170, 143, 179, '上升高度', ready(2) ? '12 mm' : '？', blue) +
          label(180, 229, 'γ ＝ 60 mN/m　半径 r ＝ 0.50 mm', ink, 15) +
          label(180, 254, '液体密度 1000 kg/m³　g ＝ 10 m/s²', edge, 14),
        271
      )
    }
    function membrane(i, done) {
      const ready = (k) => i > k || (done && i === k)
      const frame = (x, w) => {
        const y = 41,
          H = 65
        return (
          panel(x - 9, y - 8, w + 18, 9, 'slate') +
          crisp(
            r(x, y, w, H, '#b9e3dc') +
              rep(6, (j) => r(x, y + 8 + j * 8, w, 3, ['#b3d2ea', '#e8d0de', '#d9e9c1'][j % 3])) +
              r(x - 5, y, 5, 88, ink) +
              r(x + w, y, 5, 88, ink) +
              r(x - 3, y, 2, 86, '#81a4ac') +
              r(x + w + 1, y, 2, 86, '#adc7c8')
          ) +
          panel(x - 8, y + H - 4, w + 16, 9, 'ochre') +
          arrow(x + w / 2, y + H + 5, x + w / 2, y + H + 32, teal, 2.7, 8) +
          label(x + w / 2, 161, 'L ＝ ' + (w > 65 ? 8 : 5) + ' cm') +
          label(x + w / 2, 188, '读数 ' + (w > 65 ? '6.0' : '4.2') + ' mN', edge, 15) +
          (ready(0)
            ? rep(2, (j) =>
                arrow(
                  x + w * 0.3 + j * 0.4 * w,
                  y + H - 6,
                  x + w * 0.3 + j * 0.4 * w,
                  y + H - 32,
                  brick,
                  2.7,
                  8
                )
              )
            : '')
        )
      }
      return card(
        '俯视水平线框。两次用相同肥皂液，活动边长度分别为 5 cm 和 8 cm，拉力示数分别为 4.2 mN 和 6.0 mN。仪器有相同的零点偏差。',
        label(180, 20, '俯视图　绿箭头示意测力计拉力方向', pine, 14) +
          frame(54, 65) +
          frame(218, 104) +
          label(
            180,
            219,
            !ready(0)
              ? '同一测力计　两次有相同的零点偏差'
              : !ready(1)
                ? '上下两个表面都向膜内拉'
                : !ready(2)
                  ? '示数之差 1.8 mN　长度之差 3 cm'
                  : '表面张力系数 0.030 N/m',
            brick,
            15
          ) +
          label(
            180,
            247,
            i === 3
              ? done
                ? '长边的实际拉力为 4.8 mN，外力做功 96 μJ'
                : '8 cm 的活动边再向外移 2.0 cm'
              : '忽略边缘效应，框内有完整肥皂膜',
            edge,
            14
          ),
        264
      )
    }
    islandMissions['P24-3'] = {
      title: '集露毛细塔',
      crew: 'tower',
      brief: '让液面升到探头高度，减少刻度管里的用液量',
      intro:
        '塔顶的霜晶融成小水滴，汇入储液槽。雨后标尺需要重新校准。用竖直毛细管把槽内的液面引到探头处，只能占用少量标定液。',
      observe: lesson(
        '晶枝与液滴的轮廓',
        '比较单个雪晶和自由液滴。液滴体积一定，重力对形状的影响很小。',
        crystal,
        [
          choice(
            '哪项能解释两者的外形？',
            [
              [
                '晶体可能沿特定方向生长，表面张力使液面趋于收缩',
                '晶体内部有规则的排列。给定体积下，球的表面积最小。',
              ],
              [
                '所有晶体的每种物理性质沿各方向都不同',
                '单晶体的有些性质可表现出各向异性。多晶体在宏观上还可能表现出各向同性。',
              ],
              [
                '把同样的液滴放到玻璃板上，它也一定是球形',
                '液滴接触固体后，固体与液体的相互作用也会影响形状。',
              ],
            ],
            [
              '留意题中“自由液滴”和“体积一定”这两个条件。',
              '同体积的不同形状中，哪一种表面积最小？再看雪晶的晶枝方向。',
            ],
            '单晶体有规则的内部结构，沿不同方向的某些性质可能不同。液体有流动性，表面张力使自由表面有收缩趋势。接触管壁后还需考察浸润性。'
          ),
        ]
      ),
      operate: device(
        '试装毛细管',
        tex`同一标定液，外液面固定。管壁与液面交线处的拉力沿液面切线。涂层改变它的方向，仪器给出竖直分量与拉力大小之比，向上为正。平衡后测高度，忽略弯月面体积。`,
        {
          goal: tex`使管内液面比外面高 $20\ \mathrm{mm}$，高出的液柱体积最多 $6\ \mathrm{\mu L}$。$1\ \mathrm{mm^3}=1\ \mathrm{\mu L}$。`,
          controls: [
            { name: '管的内半径', labels: radii.map((r) => r.toFixed(2) + ' mm'), start: 3 },
            { name: '涂层与液体的接触角', labels: angles.map((a) => a + '°'), start: 2 },
          ],
          picture: station,
          meters: (v) => {
            const s = rise(v)
            return [
              ['上升高度', s.height.toFixed(1).replace('-', '−') + ' mm'],
              ['内半径', s.radius.toFixed(2) + ' mm'],
              ['竖直分量占比', s.cos.toString().replace('-', '−')],
            ]
          },
          check: (v) => {
            const s = rise(v)
            if (s.cos <= 0)
              return s.cos < 0
                ? '拉力的竖直分量向下，液面低于外液面。改用能浸润的管壁。'
                : '这里的拉力水平，无法托起液柱。改变涂层，让切向拉力有向上的分量。'
            if (Math.abs(s.height - 20) > 1e-6)
              return s.height > 20
                ? '液面过高。保持涂层不变，换一根内半径更大的管子，比较高度。'
                : '液面偏低。试试更细的管，或换成向上分量更大的涂层。'
            if (s.capacity > 6) return '高度刚好，液柱却太粗。换细管后，需同时减小拉力的竖直分量占比。'
            return true
          },
          hints: [
            '以外液面为零。先找出使液面上升的两种涂层。',
            '分别固定一种涂层，调整半径，记下使液面升高 20 mm 的两根管。',
            tex`液柱体积为 $\pi r^2h$。把两根管的内半径与上升高度都用毫米代入，就得到微升数。`,
          ],
          pass: tex`用接触角 $60^\circ$、内半径 $0.30\ \mathrm{mm}$ 的管。液柱体积 $\pi\times0.30^2\times20\ \mathrm{mm^3}\approx5.65\ \mathrm{\mu L}$。`,
          submit: '核验高度与用量',
        }
      ),
      discover: lesson(
        '细管能把液面抬得更高吗',
        '同一槽液体，竖直分量占比表示接触处向上的力与切向拉力大小之比。忽略弯月面体积，比较稳定后的高度。',
        compare,
        [
          choice(
            '甲换成乙，内半径加倍。接触线长度变为 2 倍，管内横截面积变成 4 倍。高度如何变？',
            [
              ['减半', '能托住的重量加倍，而每毫米高的液柱重量变为四倍。'],
              ['加倍', '总拉力增大，单位高度液柱重量也变了。比较两者倍率。'],
              ['不变', '同种管壁只能保证单位长度上的拉力及方向不变，截面积变化也要考虑。'],
            ],
            ['先判断接触线上的总拉力如何变。', '托起的液体质量加倍。再考虑相同高度的粗管里有多少倍的液体。'],
            '总拉力随半径增大，单位高度液柱的重量却按半径的平方增大。平衡高度降为原来的二分之一。'
          ),
          choice(
            '甲换成丙，拉力的竖直分量反向而大小不变。液面会到哪里？',
            [
              ['比外液面低 20 mm', '方向改为向下，液面的高度差随之反向。'],
              ['与甲一样高', '拉力竖直分量的符号决定管内液面上升还是下降。'],
              ['回到外液面高度', '竖直分量为零时，才不产生这种毛细液面差。'],
            ],
            ['先不算数，看切向拉力是向上还是向下。', '半径和液体都相同，竖直分量的绝对值也相同。'],
            '不浸润时，接触线处作用于液柱的拉力有向下分量，管内液面低于外液面，弯月面向上凸起。'
          ),
        ]
      ),
      derive: lesson(
        '把一圈拉力和液柱重力联系起来',
        tex`圆管半径 $0.50\ \mathrm{mm}$，液体浸润管壁。单位接触线长度上的拉力为表面张力系数 $\gamma$，竖直分量是它的一半。取外液面以上的液柱为研究对象，忽略弯月面体积。`,
        tube,
        [
          {
            prompt: tex`把圆形接触线的周长写成 $a\pi\ \mathrm{mm}$，$a$ 是多少？`,
            unit: '',
            answer: 1,
            hints: ['接触线沿管子的内壁绕一圈。', '接触线的长度是内圆周长，直径等于半径的两倍。'],
            feedback: '长度用圆周长计算，面积才用半径的平方。',
            why: tex`接触线长度为 $2\pi r=\pi\ \mathrm{mm}$。管内的一个液面只有这一圈边界。`,
          },
          {
            prompt: tex`拉力的竖直合力为 $b\pi\ \mathrm{\mu N}$，$b$ 是多少？`,
            unit: '',
            answer: 30,
            hints: [
              '整圈水平分量因对称而抵消，竖直分量同向相加。',
              tex`每毫米接触线上的拉力为 $60\ \mathrm{\mu N}$，取其一半作为竖直分量。`,
            ],
            feedback: '沿接触线累加拉力后，取竖直方向的分量。',
            why: tex`$60\ \mathrm{mN/m}\times\pi\ \mathrm{mm}\times0.5=30\pi\ \mathrm{\mu N}$，方向向上。`,
          },
          {
            prompt: '这种液体每立方毫米重 10 μN。液面能上升多少毫米？',
            unit: 'mm',
            answer: 12,
            hints: [
              '底面处和液面上方的大气压力影响抵消，向上的拉力平衡液柱重力。',
              tex`用毫米作长度单位，体积为 $\pi\times0.50^2h$ 立方毫米。`,
              tex`列式 $30\pi=10\times\pi\times0.50^2 h$。`,
            ],
            feedback: '截面积需要半径的平方。圆周率可以约掉。',
            why: tex`设竖直分量占比为 $k$。由 $\gamma k\,2\pi r=\rho g\pi r^2 h$ 可得 $h=2\gamma k/(\rho gr)$。代入本题数据，得 $12\ \mathrm{mm}$。`,
          },
        ]
      ),
      guide: lesson(
        '用活动边测薄膜拉力',
        '水平框上的肥皂膜拉着一根可移动的边。外力使边静止。两次只改变活动边的长度，测力计示数都比真实拉力多同一个未知量。忽略摩擦与边缘效应。',
        membrane,
        [
          choice(
            tex`活动边长 $L$，表面张力系数为 $\gamma$。膜对活动边的真实拉力是多少？`,
            [
              [tex`$2\gamma L$，指向膜内`, '薄膜上下两个表面共同作用，每个表面各有一条接触线。'],
              [tex`$\gamma L$，指向膜内`, '这是其中一个表面的拉力。'],
              [tex`$2\gamma L$，指向膜外`, '薄膜有收缩趋势，测力计才向外拉住活动边。'],
            ],
            ['从薄膜的侧面想一想，有几个液面与活动边接触。', '每个表面与细杆的接触线长都是 L，拉力同向。'],
            tex`水平放置，肥皂膜上下各有一个液面，两个拉力均与活动边垂直并指向膜内。总拉力为 $2\gamma L$。`
          ),
          {
            prompt: '两次真实拉力相差多少毫牛？',
            unit: 'mN',
            answer: 1.8,
            decimals: 1,
            hints: ['把共同的零点偏差记成同一个未知数。', '两式相减，偏差正好抵消。'],
            feedback: '先不要用某一次示数替代真实拉力。',
            why: '真实拉力之差等于读数之差，6.0 mN 减去 4.2 mN 得到 1.8 mN。',
          },
          {
            prompt: '这层膜的表面张力系数为多少牛每米？',
            unit: 'N/m',
            answer: 0.03,
            decimals: 3,
            hints: ['长度变化为 0.03 m，拉力变化为 0.0018 N。', tex`$\Delta F=2\gamma\Delta L$。`],
            feedback: '要用两次读数之差，还要计入两个表面。',
            why: tex`$\gamma=\dfrac{0.0018}{2\times0.03}\ \mathrm{N/m}=0.030\ \mathrm{N/m}$。`,
          },
          {
            prompt:
              '用外力把 8 cm 的活动边垂直于自身向外匀速移动 2 cm。膜不破，表面张力系数不变。外力做多少微焦耳的功？',
            unit: 'μJ',
            answer: 96,
            hints: [
              '外力大小应等于膜的真实拉力，不含测力计的偏差。',
              tex`先用 $F=2\gamma L$ 求外力，再用 $W=Fx$。`,
              '一毫牛的力同向移动一毫米做功一微焦耳。',
            ],
            feedback: '应使用 8 cm 活动边的真实拉力。6.0 mN 是含有偏差的示数。',
            why: tex`真实拉力为 $2\times0.030\times0.08\ \mathrm N=4.8\ \mathrm{mN}$。位移 $20\ \mathrm{mm}$，故 $W=96\ \mathrm{\mu J}$。`,
          },
        ]
      ),
    }
  }

  // A calibrated p–V plot. The horizontal baseline is always p=0 when
  // the shaded shape represents work. A vertical segment adds no area.
  function pvFrame(x0, y0, width, height, pTop, volumes, pressures) {
    const x = (v) => x0 + (v * width) / 3
    const y = (p) => y0 - (p * height) / pTop
    const frame =
      label(x0 + 26, y(pTop) - 19, 'p / kPa', edge, 14) +
      label(x(3) - 6, y0 + 45, 'V / L', edge, 14) +
      arrow(x0, y0 + 4, x0, y(pTop) - 10, ink, 1.65, 7) +
      arrow(x0 - 3, y0, x(3) + 14, y0, ink, 1.65, 7) +
      label(x0 - 9, y0 + 18, 0, edge, 14) +
      volumes
        .map((v) => l(x(v), y0 - 2, x(v), y0 + 4, ink, 1.4) + label(x(v), y0 + 21, v, edge, 14))
        .join('') +
      pressures
        .map((p) => l(x0 - 4, y(p), x0, y(p), ink, 1.45) + t(x0 - 8, y(p) + 5, p, edge, 14, 'end'))
        .join('')
    const grid =
      volumes.map((v) => l(x(v), y0, x(v), y(pTop), line, 1)).join('') +
      pressures.map((p) => l(x0, y(p), x(3), y(p), line, 1)).join('')
    const segment = (a, b, c = teal, mark = true) => {
      const u = x(a[0]),
        v = y(a[1]),
        dx = x(b[0]) - u,
        dy = y(b[1]) - v
      return (
        l(u, v, u + dx, v + dy, c, 2.8) +
        (mark ? arrow(u + 0.04 * dx, v + 0.04 * dy, u + 0.76 * dx, v + 0.76 * dy, c, 2.8, 9) : '')
      )
    }
    const trace = (arr, color = teal) =>
      arr.map((pt, k) => (k ? segment(arr[k - 1], pt, color) : '')).join('')
    const shade = (arr, color) => f('M' + arr.map((pt) => x(pt[0]) + ' ' + y(pt[1])).join('L') + 'Z', color)
    return { x, y, frame, grid, segment, trace, shade }
  }
  function flywheel(x, y, radius, angle = 0, kind = 'ochre') {
    const [wall, dark, main, bright, gloss] = islandInk.pal(kind)
    return (
      o(x, y, radius, '#284452', wall, 2.1) +
      o(x, y, radius - 3, main, gloss, 1.3) +
      o(x, y, radius - 8, '#25424c', wall, 2.1) +
      rep(6, (k) => {
        const a = angle + 60 * k
        return (
          l(...islandInk.xy(x, y, 4, a), ...islandInk.xy(x, y, radius - 6, a), wall, 6) +
          l(...islandInk.xy(x, y, 5, a), ...islandInk.xy(x, y, radius - 6, a), bright, 3.2) +
          o(...islandInk.xy(x, y, radius - 4, a), 1.7, dark, wall, 1)
        )
      }) +
      ball(x, y, 9, kind) +
      o(x, y, 3.6, gloss, wall, 1.6)
    )
  }

  {
    // Fixed amount of an ideal monatomic gas with nR=2/3 J/K. The
    // calibrated sample has ΔU/J = ΔT/K. Q is net heat into the gas.
    const ends = [1, 1.5, 2.5, 3],
      pressures = [60, 80, 120, 150]
    const routes = ['先等容后等压', '沿直线变化', '先等压后等容']
    function run([a, b, c]) {
      const V = ends[a],
        P = pressures[b],
        T = 1.5 * P * V
      const A = [2, 100],
        B = [V, P],
        change = T - 300
      const path = c === 1 ? [A, B] : [A, c ? [V, 100] : [2, P], B]
      const mean = [P, (P + 100) / 2, 100][c],
        work = mean * (V - 2),
        heat = change + work
      return { V, P, T, path, work, heat, change }
    }
    function area(fig, s) {
      const { V, path, work } = s
      const color = work > 0 ? teal : plum
      return islandInk.group(
        fig.grid +
          fig.shade([[2, 0], ...path, [V, 0]], work > 0 ? '#aee1c9' : '#e2cdee') +
          fig.frame +
          fig.trace(path, color) +
          o(fig.x(2), fig.y(100), 4.4, ivory, color, 2.2) +
          o(fig.x(V), fig.y(s.P), 4.7, sun, ink, 2),
        'data-pv-path="' + path.map((q) => q.join(',')).join(' ') + '"'
      )
    }
    function slide(v, done) {
      const s = run(v)
      const fig = pvFrame(45, 207, 167, 162, 160, [1, 1.5, 2, 2.5, 3], [60, 80, 100, 120, 150])
      return card(
        '气体准静态状态变化。空心点为起点，实心点为终点，箭头给出过程方向。阴影面积表示体积功的大小。',
        area(fig, s) +
          label(163, 25, s.work > 0 ? '气体膨胀' : '气体压缩', s.work > 0 ? pine : plum, 15) +
          g(237, 6, seaview(118, 224, 1)) +
          gasCell(296, 190, 76, 34 * s.V, 10, s.T > 300 ? 'clay' : 'azure', false, 102) +
          glassLabel(296, 39, 98, '末态气缸') +
          glassLabel(296, 224, 94, s.P + ' kPa') +
          label(296, 255, s.V.toFixed(1) + ' L', edge, 16) +
          label(180, 284, '初态　2 L　100 kPa　300 K', edge, 15) +
          label(
            180,
            312,
            done ? '净吸热 50 J，内能减少 30 J' : '空心点为起点，阴影面积表示功的大小',
            done ? brick : pine,
            14
          ),
        328
      )
    }
    function partition(i, done) {
      const tank = (cx, j) => {
        const x = cx - 68
        return (
          panel(x - 5, 51, 146, 105, 'sand', 3) +
          r(x, 57, 136, 93, ice) +
          (!j
            ? panel(cx - 4, 53, 8, 102, 'slate', 2) +
              r(cx + 4, 57, 64, 93, ivory) +
              label(cx + 36, 109, '真空', edge, 15)
            : '') +
          rep(8, (k) => {
            const u = ((k % 2) + 0.5 + 0.19 * Math.cos(29 * k)) / 2
            const v = (Math.floor(k / 2) + 0.5 + 0.15 * Math.sin(36 * k)) / 4
            return ball(x + 6 + u * (j ? 124 : 50), 60 + v * 87, 5, 'azure')
          })
        )
      }
      return card(
        '固定的绝热箱。初态隔板左侧为理想气体，右侧真空。抽去隔板后，气体占据整个箱子。',
        label(180, 23, '绝热刚性箱　忽略抽板做功') +
          tank(82, 0) +
          tank(278, 1) +
          arrow(161, 101, 199, 101, teal, 2.3) +
          label(82, 187, '移开前', edge) +
          label(278, 187, '再次平衡后', edge) +
          label(
            180,
            225,
            done ? '外界没有取走功，内能和温度不变' : '小球表示同一份气体，颜色不代表温度',
            pine,
            14
          ),
        241
      )
    }
    function paths(i, done) {
      const values = [100, 150]
      return card(
        '两条路线均从 1 L、150 kPa 到 2 L、100 kPa。一个先降压，一个先膨胀。',
        rep(2, (j) => {
          const x = 44 + 178 * j
          const fig = pvFrame(x, 173, 117, 116, 150, [1, 2, 3], [50, 100, 150])
          const way = [[1, 150], j ? [2, 150] : [1, 100], [2, 100]]
          return (
            fig.grid +
            fig.shade([[1, 0], ...way, [2, 0]], '#f9df9a') +
            fig.frame +
            fig.trace(way) +
            label(x + 91, 26, j ? '乙' : '甲', ink, 17) +
            (i || done ? label(x + 43, 245, '做功 ' + values[j] + ' J', pine, 15) : '')
          )
        }) +
          label(
            180,
            272,
            !i
              ? '两条路径的起点、终点分别相同'
              : done
                ? '乙比甲多做功 50 J，也多吸热 50 J'
                : '同样两端，比较两次气体的内能变化',
            edge,
            14
          ),
        288
      )
    }
    function intake(i, done) {
      const a = i > 0 || done,
        b = i > 1 || (i === 1 && done)
      return card(
        '在两次独立的压缩中，外界对气体均做功 120 J。甲为绝热压缩，乙为等温压缩。',
        label(180, 23, '相同初态，分别压缩　各量单位 J') +
          readings(
            46,
            [
              ['过程', '外界做功', '吸热量 Q', '内能变化'],
              ['甲 绝热', '＋120', a ? '0' : '？', a ? '＋120' : '？'],
              ['乙 等温', '＋120', b ? '−120' : '？', b ? '0' : '？'],
            ],
            [80, 88, 87, 91],
            (r, c) => r > 0 && r === Math.min(i + 1, 2) && c >= 2,
            35
          ) +
          reader(17, 173, 151, '甲　温度', a ? '升高' : '？', brick) +
          reader(192, 173, 151, '乙　温度', '不变', teal) +
          label(
            180,
            255,
            i < 2
              ? '先分清哪个量等于零'
              : done
                ? '再加上搅拌轴的功，还需多放出 30 J'
                : '若乙还有搅拌轴输入 30 J 机械功……',
            pine,
            14
          ),
        272
      )
    }
    function transfer(i, done) {
      const ready = (k) => i > k || (i === k && done)
      return card(
        '一团气体在活塞推动下完全穿过固定多孔片。左侧气压恒为 200 kPa，右侧气压恒为 160 kPa。',
        label(180, 22, '取通过多孔片的全部气体为系统') +
          rep(2, (j) => {
            const y = 62 + 55 * j,
              width = j && ready(2) ? 137.5 : 100
            return (
              panel(24, y - 21, 312, 43, 'slate', 3) +
              r(28, y - 17, 304, 35, ivory) +
              r(j ? 186 : 74, y - 16, width, 33, j ? warm : ice) +
              rep(2, (k) => panel(j ? (k ? 186 + width : 162) : k ? 186 : 62, y - 17, 12, 35, 'ochre', 3)) +
              panel(174, y - 17, 12, 35, 'sand', 2) +
              rep(4, (k) => r(174, y - 13 + 7 * k, 12, 3, '#142f34')) +
              label(j ? 186 + width / 2 : 124, y + 5, j ? '末态 160 kPa' : '初态 200 kPa', ink, 14)
            )
          }) +
          readings(
            155,
            [
              ['量', '初态', '末态'],
              ['pV / J', ready(0) ? '400' : '？', ready(2) ? '440' : 'x'],
              ['V / L', '2.00', ready(2) ? '2.75' : '？'],
              ['T / K', '300', ready(3) ? '330' : '？'],
            ],
            [88, 113, 113],
            (r, c) => r === (i < 2 ? 1 : i) && c === (i ? 2 : 1),
            26
          ) +
          label(
            180,
            287,
            i === 1 && done
              ? '净吸热 100 J　外界净做功 (400 − x) J'
              : '两活塞只向右移，缸长及多孔片厚度未按比例',
            pine,
            14
          ),
        304
      )
    }
    islandMissions['P25-1'] = {
      title: '浮吊储能室',
      crew: 'belt',
      brief: '既要推动浮吊，又要把气缸的净吸热量调准',
      intro:
        '浮吊的气缸要把货舱送到检修口。功表和温度计还能用，热量计却坏了。用这两种读数核实气体到底吸收了多少热量。',
      observe: lesson(
        '体积增大就一定对外做功吗',
        '在固定的绝热箱里，移开一块很薄的隔板。气体向真空扩散，最后重新平衡。忽略取出隔板所做的功，气体视为理想气体。',
        partition,
        [
          choice(
            '这一过程中，气体与外界交换了功或热量吗？',
            [
              ['两者都没有。气体内能不变', '箱壁不移动，真空也不对膨胀施加阻力。又没有热传递。'],
              [
                '气体体积变大，所以它对外做了正功',
                '需要找到承受压力并发生位移的外界物体。真空没有提供阻力。',
              ],
              ['气体扩散到另一边，一定从外界吸热', '绝热箱阻断热传递，气体仍能在箱内扩散。'],
            ],
            ['先圈出整个刚性箱，外壁有没有移动？', '气体前方是真空。检查膨胀时外界有什么物体获得了机械能。'],
            '自由膨胀过程中气体体积增大，外界却没有获得功。箱壁绝热，内能不变。一定量理想气体重新平衡后温度与原来相同。自由膨胀也不能直接画成一条平衡态过程线去算面积。'
          ),
        ]
      ),
      operate: device(
        '用做功和温度恢复热量读数',
        tex`从同一初态缓慢调压、移动活塞，气体只做体积功。图中右移表示膨胀，阴影面积表示功的大小。该气样每升高 $1\ \mathrm K$，内能增加 $1\ \mathrm J$。净吸热量等于内能变化量加上气体对外做的净功。`,
        {
          goal: tex`让气体对外做功 $80\ \mathrm J$，全程净吸热 $50\ \mathrm J$。初温 $300\ \mathrm K$。`,
          controls: [
            { name: '末体积', labels: ends.map((v) => v.toFixed(1) + ' L') },
            { name: '末压强', labels: pressures.map((v) => v + ' kPa'), start: 2 },
            { name: '调节路线', labels: routes },
          ],
          picture: slide,
          meters: (v) => {
            const s = run(v)
            return [
              ['实测末温', s.T + ' K'],
              ['气体对外做功', String(s.work).replace('-', '−') + ' J'],
            ]
          },
          check: (v) => {
            const s = run(v)
            if (s.work <= 0) return '末体积比初体积小，外界在压缩气体。浮吊需要气体向外做正功。'
            if (s.change !== -30)
              return '目标中做出去的功比吸收的热量多。多出的能量要从气体内能中扣除，再由温度计核对。'
            if (s.work !== 80)
              return s.work > 80
                ? '温度合适，做功偏多。保持末态，改用阴影面积更小的路径。'
                : '末温合适。只换调节路线，使膨胀时的平均压强升高。'
            return true
          },
          hints: [
            '先让末体积大于初体积，确认气体对外做正功。',
            tex`用 $\Delta U=Q-W_{\text{出}}$ 计算目标内能变化。每减少 $1\ \mathrm J$ 内能，气体降温 $1\ \mathrm K$。`,
            tex`先调末体积和末压强，找到符合降温要求的末态。再比较三个阴影的面积，$1\ \mathrm{kPa\cdot L}=1\ \mathrm J$。`,
          ],
          pass: tex`末态为 3 L、60 kPa、270 K。直线下的梯形面积给出对外做功 80 J。内能减少 30 J，故净吸热 50 J。`,
          submit: '接通热量计',
        }
      ),
      discover: lesson(
        '同一初态和末态，能否交换不同的热量',
        '取同一团理想气体，比较甲、乙两条路径。每次从 1 L、150 kPa 出发，到达同一个规定末态 2 L、100 kPa。过程缓慢，只有体积功。',
        paths,
        [
          choice(
            '哪条路径上气体对外做功更多？',
            [
              ['乙，膨胀发生在较高的压强下', '两次体积都增加 1 L，乙膨胀时气压为 150 kPa。'],
              ['相同，两次体积变化相同', '体积变化相同还要比较膨胀过程中的压强。'],
              ['甲，先降压的气体做功更多', '竖直段活塞不移动，没有体积功。横向移动时甲的压强较低。'],
            ],
            ['纵轴是压强，横轴是体积。只看发生水平位移的那一段。', '等压膨胀做功等于压强乘以体积的增量。'],
            '缓慢膨胀时，气体对外做功的大小由图线下的面积给出。甲做 100 J，乙做 150 J。'
          ),
          {
            prompt: '乙比甲多净吸收了多少焦耳的热量？',
            unit: 'J',
            answer: 50,
            hints: [
              '两次初态相同，末态也相同。先比较两次内能变化量。',
              tex`$Q=\Delta U+W_{\text{出}}$，把两次分别写出再相减。`,
            ],
            feedback: '内能的变化只与两端状态有关，做功和吸热却与路径有关。',
            why: '两次内能变化相同。乙比甲多对外做功 50 J，所以必须多净吸热 50 J。',
          },
        ]
      ),
      derive: lesson(
        '功和热量怎样带符号',
        tex`取固定质量的理想气体为系统。进入系统的能量记正，离开系统的能量记负。于是 $\Delta U=Q+W_{\text{外}}$。从同一初态做两次压缩，不要求末体积相同。`,
        intake,
        [
          {
            prompt: '甲绝热，外界做功 120 J。气体内能变化多少焦耳？增加取正。',
            unit: 'J',
            answer: 120,
            hints: ['绝热只说明没有热量进出。', '外界对气体做正功，能量通过做功进入气体。'],
            feedback: '绝热时为零的是热量，外界做的功仍能改变内能。',
            why: '甲没有热传递，外界的 120 J 功全用来增加内能。一定量理想气体的温度升高。',
          },
          {
            prompt: '乙等温，外界也做功 120 J。气体吸收的热量是多少焦耳？放热填负数。',
            unit: 'J',
            answer: -120,
            hints: ['理想气体的量没变，等温意味着内能不变。', tex`代入 $0=Q+120\ \mathrm J$。`],
            feedback: '外界在输入能量。要保持温度不变，同样多的能量需要通过热传递离开气体。',
            why: '乙放出 120 J 热量，所以 Q 为负。等温和绝热是不同条件。',
          },
          {
            prompt:
              '另一次压缩中，活塞仍输入 120 J，搅拌轴又输入 30 J。气体仍保持等温，共向外放热多少焦耳？填正值。',
            unit: 'J',
            answer: 150,
            hints: ['系统仍是气体，活塞和搅拌轴都是外界。', '把两种外界做功相加，再用内能不变判断放热量。'],
            feedback: '不能只算体积功。题目问放热量的大小，填写正值。',
            why: tex`$W_{\text{外}}=120+30=150\ \mathrm J$，$Q=-150\ \mathrm J$，所以放出 $150\ \mathrm J$。`,
          },
        ]
      ),
      guide: lesson(
        '一团气体穿过多孔片',
        tex`左活塞把全部气体缓慢推过固定多孔片，气体同时推动右活塞。两侧各自恒压，多孔片体积忽略。全过程气体净吸热 $100\ \mathrm J$。已知这份理想气体在平衡态可取 $U=1.5pV$。`,
        transfer,
        [
          {
            prompt: '左侧初压 200 kPa、体积 2.00 L。左活塞对气体做多少焦耳的功？',
            unit: 'J',
            answer: 400,
            hints: ['左侧体积从初值减到零。', '对气体做功为正，数值是左侧压强乘以左侧减小的体积。'],
            feedback: '1 kPa·L 等于 1 J。注意是左活塞向气体输入能量。',
            why: '左活塞对气体做功为 400 J。右侧气压不同，要另算气体对右活塞做的功。',
          },
          choice(
            tex`用 $x$ 表示末态 $pV$ 的焦耳数。按焦耳作单位，第一定律如何列式？`,
            [
              [tex`$1.5(x-400)=100+400-x$`, '左侧输入 400 J，右侧输出 x J，另有 100 J 热量进入。'],
              [tex`$1.5(x-400)=100+400+x$`, '右活塞向外移动，能量从气体传给活塞，这项应扣除。'],
              [tex`$1.5(x-400)=100$`, '两个活塞都在移动，不能假设两部分做功正好抵消。'],
            ],
            [
              '内能变化写成末内能减初内能。',
              '右侧气体从零体积扩张至末体积，因此它对右活塞做的功就是末态的压强乘以体积。',
            ],
            tex`$W_{\text{外}}$ 是两活塞对气体做功的代数和。左侧为正，右侧为负。`
          ),
          {
            prompt: '末态压强为 160 kPa。气体的末体积是多少升？',
            unit: 'L',
            answer: 2.75,
            decimals: 2,
            hints: [
              '整理上一式时，含 x 的两项移到同一边。',
              tex`$2.5(x-400)=100$。求出 $x$ 后再除以右侧压强的千帕数。`,
            ],
            feedback: 'x 是压强与体积的乘积，还要除以 160。',
            why: tex`$x=440$，所以末体积是 $440/160=2.75$ 升。`,
          },
          {
            prompt: '初温为 300 K。这一团气体的末温是多少？',
            unit: 'K',
            answer: 330,
            hints: [
              '始终跟踪通过多孔片的全部气体。',
              '气体的量不变，末温与初温之比等于末态和初态的 pV 之比。',
            ],
            feedback: '先比较两态的压强与体积的乘积。',
            why: tex`$T_2=300\times\dfrac{440}{400}\ \mathrm K=330\ \mathrm K$。右侧输出功比左侧输入功多 $40\ \mathrm J$，还有 $60\ \mathrm J$ 净输入使气体升温。`,
          },
        ]
      ),
    }
  }

  {
    // A complete clockwise rectangular cycle. For this model gas,
    // ΔU=(3/2)Δ(pV). Heating occurs along the left and upper legs.
    const high = [140, 160, 180, 200, 220],
      vols = [1.5, 2, 2.5, 3],
      rates = [1, 2, 3]
    function cycle([a, b, c]) {
      const p = high[a],
        V = vols[b],
        rate = rates[c]
      const take = 1.5 * (p - 100) + 2.5 * p * (V - 1)
      const give = 1.5 * (p - 100) * V + 2.5 * 100 * (V - 1)
      const net = (p - 100) * (V - 1)
      return { p, V, rate, take, give, net, output: net * rate, load: take * rate }
    }
    function generator(x, y, n, done) {
      return g(
        x,
        y,
        seaview(121, 221, 2) +
          crisp(
            r(51, 37, 19, 153, ink) +
              r(53, 37, 15, 150, '#4a7d8a') +
              r(55, 39, 3, 140, '#90c0c7') +
              r(67, 45, 2, 129, ink) +
              r(47, 26, 26, 19, ink) +
              r(49, 28, 22, 15, done ? sun : '#657a8d') +
              r(50, 28, 6, 15, done ? '#fff8cc' : '#afcad2') +
              r(43, 42, 35, 6, ink) +
              r(43, 43, 35, 2, '#e4a752') +
              r(47, 22, 26, 5, ink) +
              r(52, 18, 16, 4, ink) +
              r(58, 11, 4, 8, ink) +
              r(18, 181, 86, 14, ink) +
              r(21, 182, 79, 4, '#88babb')
          ) +
          panel(22, 73, 77, 111, 'sand', 4) +
          panel(28, 78, 65, 95, 'slate', 3) +
          flywheel(60.5, 112, 32, 13 * n) +
          crisp(
            chip(32, 150, 57, 17, ink) +
              rep(
                3,
                (k) =>
                  r(36 + 17 * k, 154, 13, 9, n > k ? mint : '#56767a') +
                  r(36 + 17 * k, 154, 13, 2, n > k ? ivory : '#a7babc')
              )
          ) +
          glassLabel(60, 210, 96, n + ' 周/秒')
      )
    }
    function bench(v, done) {
      const s = cycle(v)
      const fig = pvFrame(40, 207, 166, 159, 230, [1, 1.5, 2, 2.5, 3], [50, 100, 140, 180, 220])
      const loop = [
        [1, 100],
        [1, s.p],
        [s.V, s.p],
        [s.V, 100],
        [1, 100],
      ]
      return card(
        '顺时针热机循环，起始压强 100 kPa、体积 1 L。上方是膨胀，下方是压缩。每周的两段吸热、两段放热各自合计。',
        islandInk.group(
          fig.grid +
            fig.shade(loop, '#ffdb92') +
            fig.frame +
            fig.trace(loop.slice(0, 3), brick) +
            fig.trace(loop.slice(2), blue) +
            o(fig.x(1), fig.y(100), 3.9, ivory, ink, 1.6),
          'data-cycle="' + loop.map((q) => q.join(',')).join(' ') + '"'
        ) +
          label(154, 23, '顺时针循环', edge, 15) +
          generator(232, 7, s.rate, done) +
          label(291, 255, done ? '达到供电要求' : '每秒循环次数', done ? brick : pine, 14) +
          l(18, 280, 45, 280, brick, 3.3) +
          label(78, 285, '吸热段', brick, 14) +
          l(124, 280, 152, 280, blue, 3.3) +
          label(186, 285, '放热段', blue, 14) +
          label(285, 285, done ? '净输出 300 W' : '黄色为净功面积', pine, 14),
        301
      )
    }
    function pipe(i, done) {
      const left = 62,
        right = 300
      return card(
        '密封的均温管连接较热的电路板和较冷的散热片。没有外部动力。',
        label(180, 24, '无外部动力的密封管') +
          panel(21, 126, 81, 28, 'slate') +
          rep(6, (j) => panel(264 + j * 12, 71, 9, 81, 'slate', 2)) +
          crisp(
            r(33, 109, 55, 19, ink) +
              r(35, 113, 51, 12, '#cf583b') +
              rep(5, (j) => r(35 + j * 11, 125, 6, 9, honey)) +
              r(243, 90, 20, 41, ink) +
              r(246, 93, 15, 36, '#89aead') +
              r(255, 97, 78, 11, ink) +
              r(256, 99, 75, 6, '#6894ab') +
              r(41, 71, 209, 41, ink) +
              r(44, 74, 202, 35, '#ce8540') +
              r(48, 78, 196, 26, '#d4eddf') +
              r(48, 101, 196, 3, '#75b6c9') +
              rep(6, (j) => r(left - 13 + j * 7, 97, 4, 3, '#8dd0d4'))
          ) +
          (done
            ? arrow(86, 89, 222, 89, brick, 3.1, 10) + label(155, 60, '热量传递方向', brick, 15)
            : label(160, 61, '哪一端吸热？', edge, 15)) +
          label(left, 180, '电路板', brick, 15) +
          label(left, 204, '60 ℃', ink, 16) +
          label(right, 180, '散热片', blue, 15) +
          label(right, 204, '25 ℃', ink, 16) +
          label(180, 242, done ? '自发传热使两端的温差趋于减小' : '比较两端的温度', pine, 15),
        259
      )
    }
    function compare(i, done) {
      const reveal = i || done
      return card(
        '两个设置都输出 300 W。甲每周吸热 650 J，乙每周吸热 900 J。',
        readings(
          16,
          [
            ['每个循环', '甲', '乙'],
            ['吸热', '650 J', '900 J'],
            ['放热', '550 J', '750 J'],
            ['净功', reveal ? '100 J' : '？', reveal ? '150 J' : '？'],
            ['每秒周数', '3', '2'],
          ],
          [130, 103, 103],
          (r, c) => r > 0 && c > 0 && (i ? r === 4 || r === 1 : r <= 3),
          31
        ) +
          label(180, 198, '两种设置的净输出功率都是 300 W', edge, 15) +
          label(
            180,
            232,
            i && done ? '每秒取热　甲 1950 J　乙 1800 J' : '比较时选取相同的运行时间',
            pine,
            15
          ),
        249
      )
    }
    function pumps(i, done) {
      const machine = i > 0
      return card(
        machine
          ? '制冷机需输入 120 J 电功，每周从冷室吸热 300 J。'
          : '热机每周从高温热源吸热 600 J，向低温冷源放热 480 J。',
        label(180, 26, machine ? '制冷机　每周电功输入 120 J' : '热机　每周能量', ink, 15) +
          reader(
            38,
            47,
            118,
            machine ? '较暖的室内' : '热源',
            machine ? (done || i === 2 ? '420 J' : '？') : '600 J',
            brick
          ) +
          reader(38, 194, 118, machine ? '冷藏室' : '冷源', machine ? '300 J' : '480 J', blue) +
          (machine
            ? arrow(96, 194, 96, 171, blue, 2.8) + arrow(96, 121, 96, 101, brick, 2.8)
            : arrow(96, 101, 96, 121, brick, 2.8) + arrow(96, 171, 96, 194, blue, 2.8)) +
          panel(47, 121, 98, 50, 'slate', 4) +
          glassLabel(96, 150, 87, machine ? '制冷机' : '热机') +
          (machine ? arrow(254, 146, 145, 146, teal, 3, 10) : arrow(145, 146, 254, 146, teal, 3, 10)) +
          label(204, 130, machine ? '电功输入' : '净功输出', pine, 14) +
          flywheel(295, 146, 31, machine ? 35 : 5, machine ? 'azure' : 'ochre') +
          label(
            226,
            204,
            !machine ? (done ? '120 J' : '？') : i === 2 && done ? '制冷量 / 电功' : '120 J',
            edge,
            15
          ) +
          (i === 2 && done ? label(228, 232, '＝ 2.50', pine, 16) : '') +
          label(180, 280, machine ? '制冷时需要外界输入功' : '完整循环后，工质内能回到原值', pine, 15),
        297
      )
    }
    function engine(i, done) {
      const ready = (k) => i > k || (done && i === k)
      const x = (v) => 53 + 147 * (v - 1.25),
        y = (p) => 222 - 0.41 * p
      const hot = (v) => [x(v), y(600 / v)],
        cool = (v) => [x(v), y(360 / v)]
      const abc = [
        [1.5, 400, 'A'],
        [3, 200, 'B'],
        [3, 120, 'C'],
        [1.5, 240, 'D'],
      ]
      return card(
        '理想回热式热机。上方等温膨胀，右侧等容冷却，下方等温压缩，左侧等容回热。',
        arrow(54, 200, 54, 37, ink, 1.6, 7) +
          arrow(54, 200, 338, 200, ink, 1.6, 7) +
          label(62, 24, 'p / kPa', edge, 14) +
          label(311, 226, 'V / L', edge, 14) +
          curve(hot, 1.5, 3, brick, 2.7) +
          curve(cool, 1.5, 3, blue, 2.7) +
          arrow(...hot(1.92), ...hot(2.12), brick, 2.8, 8) +
          arrow(...cool(2.48), ...cool(2.28), blue, 2.8, 8) +
          arrow(x(3), y(200), x(3), y(120), teal, 2.4, 9) +
          arrow(x(1.5), y(240), x(1.5), y(400), teal, 2.4, 9) +
          abc
            .map(
              ([v, p, name], j) =>
                o(x(v), y(p), 3.3, ivory, ink, 1.6) +
                label(x(v) + (j === 1 || j === 2 ? 16 : -16), y(p) + 4, name, ink, 15)
            )
            .join('') +
          label(193, 56, '500 K', brick, 15) +
          label(175, 182, '300 K', blue, 15) +
          label(236, 24, '仅截取循环所在区间', edge, 14) +
          label(180, 254, 'A　400 kPa　1.50 L　　C　120 kPa', edge, 15) +
          label(
            180,
            281,
            i === 3
              ? '外部热表　吸热 416 J　放热 250 J'
              : ready(1)
                ? 'D　240 kPa　　C　3.00 L'
                : ready(0)
                  ? 'D　240 kPa　　C 体积待求'
                  : '求 D 压强与 C 体积',
            pine,
            15
          ) +
          label(
            180,
            309,
            i < 2
              ? '先看竖线与等温线各自保持什么不变'
              : ready(3)
                ? '净功约 166 J，热效率约 40%'
                : ready(2)
                  ? '净功约 166 J'
                  : '外部热表　吸热 416 J　放热 250 J',
            i < 2 ? edge : brick,
            14
          ),
        325
      )
    }

    islandMissions['P25-2'] = {
      title: '温差发电舱',
      crew: 'pilot',
      brief: '调节热机循环，让航标稳定获得 300 瓦功率',
      intro:
        '修复后的航标要长时间点亮。热源每秒能供给的热量有限，必须同时检查每个循环能做多少功，以及一秒钟要取走多少热量。',
      observe: lesson(
        '均温管有没有做功',
        '密封管将较热的电路板与较冷的散热片相连。工质在管内蒸发、凝结并回流。没有外部动力，观察它稳定运行时的传热方向。',
        pipe,
        [
          choice(
            '这根管可以在不消耗外功时持续完成哪件事？',
            [
              ['从电路板吸热，向散热片放热', '热量能自发从高温物体传向低温物体。'],
              [
                '从散热片吸热，向较热的电路板放热，其他一切不变',
                '这相当于无需供电的制冷机，违背热力学第二定律。',
              ],
              [
                '在两端温度相同时仍持续向一端净传热，不产生别的影响',
                '没有温差或其他驱动，平衡后不存在持续的净传热。',
              ],
            ],
            ['比较 60 ℃ 与 25 ℃，先确定哪端温度高。', '若把热量从低温端送回高温端，哪种日常装置要消耗电能？'],
            '热量能自发地从高温端传向低温端。管内工质循环流动，不等于向外输出机械功。热机还要把吸收的部分热量转化为对外做的净功。'
          ),
        ]
      ),
      operate: device(
        '调节功率与取热量',
        tex`红线两段吸热，蓝线两段放热。压强、体积的下限分别为 $100\ \mathrm{kPa}$、$1.0\ \mathrm L$。每周净功等于循环面积，也等于吸热量减放热量。转速只改变每秒运行的周数。`,
        {
          goal: tex`调到净输出功率恰为 $300\ \mathrm W$，每秒从热源吸收的热量不超过 $1850\ \mathrm J$。忽略传动和发电损耗。`,
          controls: [
            { name: '压强上限', labels: high.map((p) => p + ' kPa') },
            { name: '体积上限', labels: vols.map((V) => V.toFixed(1) + ' L') },
            { name: '每秒循环次数', labels: rates.map((f) => f + ' 周') },
          ],
          picture: bench,
          meters: (v) => {
            const s = cycle(v)
            return [
              ['每周吸热', s.take + ' J'],
              ['每周放热', s.give + ' J'],
              ['循环频率', s.rate + ' Hz'],
            ]
          },
          check: (v) => {
            const s = cycle(v)
            if (s.output < 300)
              return '每秒输出的功还不够。固定转速，增大矩形的边长，或先按目标功率倒算每周所需的净功。'
            if (s.output > 300) return '每秒净输出超过了额定值。减少每秒周数，或缩小循环图的面积。'
            if (s.load > 1850)
              return '净功率合适，但每秒取热超标。试试减少每秒周数，同时增大每周净功，核对供热上限。'
            return true
          },
          hints: [
            '扣掉每周放给冷源的热量，剩下的才是每周净功。',
            '把同一个每秒周数分别乘进每周净功和每周吸热，核对两项要求。',
            tex`若每秒运行 2 周，每周需要输出 $150\ \mathrm J$。用矩形的高乘以宽找出相应设置，再验算吸热量。`,
          ],
          pass: '上限取 200 kPa、2.5 L 时，每周吸热 900 J，放热 750 J。每秒运行 2 周，恰好输出 300 W，每秒取热 1800 J，满足供热上限。',
          submit: '给航标接电',
        }
      ),
      discover: lesson(
        '同样的功率，哪台更省热',
        '甲、乙都在做完整循环，每秒净输出功率相同。表中吸热、放热均填正的大小。比较相同运行时间内的能量。',
        compare,
        [
          {
            prompt: '乙每周对外做的净功，比甲多多少焦耳？',
            unit: 'J',
            answer: 50,
            hints: [
              '每一周结束，工质都回到原状态，内能变化为零。',
              '先分别求吸热量与放热量之差，再比较两台机器的结果。',
            ],
            feedback: '不要直接把两台机器的吸热量相减，它们的放热量也不同。',
            why: '甲每周净功 100 J，乙每周净功 150 J。两者的每秒运行周数不同，因此净输出功率可以相同。',
          },
          choice(
            '哪一台热效率高？',
            [
              ['乙。输出同样的净功，消耗的热量更少', '比较一秒钟的取热量。乙每周吸热较多，却只需运行两周。'],
              ['甲。每周吸热量更小', '一周的净功也不同，应把消耗与输出一并比较。'],
              ['两台相同，因为净输出功率相同', '相同的输出功率可以来自不同大小的吸热功率。'],
            ],
            ['把两台机器的运行时间都取为 1 秒。', '输出相同，比较各自取走的总热量，数值较小的一台效率更高。'],
            tex`$\eta=W_{\text{净}}/Q_{\text{吸}}$。每秒输出都是 $300\ \mathrm J$，甲取热 $1950\ \mathrm J$，乙取热 $1800\ \mathrm J$，所以乙的效率较高。`
          ),
        ]
      ),
      derive: lesson(
        '把整个循环的能量流向标清楚',
        '下面先看热机，再换成制冷机。均按一个完整循环计算，列出的吸热量、放热量和耗功量都取大小。',
        pumps,
        [
          {
            prompt: '第一台热机的热效率是百分之几？',
            unit: '%',
            answer: 20,
            hints: [
              '净功等于两个热量的差。',
              '效率表示从高温热源吸收的能量里有多大比例变成了净功。',
              tex`$\eta=\dfrac{600-480}{600}$。`,
            ],
            feedback: '分母应当是从热源吸收的热量，不能取向冷源放出的热量。',
            why: '取热 600 J，向冷源放热 480 J，净输出 120 J，热效率为 20%。循环热机不能只从单一热源吸热并全部变成功而没有其他影响。',
          },
          {
            prompt: '另有一台制冷机。向它输入电功 120 J，它从冷藏室吸热 300 J。它向较暖的室内放热多少焦耳？',
            unit: 'J',
            answer: 420,
            hints: [
              '画出制冷机的系统边界，找出两个输入。',
              '经过一周，工质自身没有能量积累，两个输入都需送到室内。',
            ],
            feedback: '这里电功进入机器，与从冷藏室取得的热量同属输入。',
            why: '输入电功和从低温物体吸收的热量合计 420 J。机器让热量从低温处转移到高温处，同时消耗电功。',
          },
          choice(
            '这台制冷机的制冷量与耗功之比为 2.5。如何理解？',
            [
              ['每耗电 1 J，从冷藏室移出热量 2.5 J', '比值衡量移走热量的能力，移走的能量来自冷藏室。'],
              [
                '热机效率达到 250%，超过了能量守恒的限制',
                '制冷量并非把输入电功转化成的输出功。分子、分母含义均与热机效率不同。',
              ],
              ['每耗电 1 J，向室内只放出热量 2.5 J', '向室内放热还要加上输入的 1 J 电功。'],
            ],
            ['按题目给的次序辨认分子和分母。', '制冷量指从冷藏室取出的热量，向室内排放的热量还包括电功。'],
            '制冷系数是制冷量除以耗功。它可以大于 1。两种循环都服从能量守恒，也都需要考虑能量转化的方向。'
          ),
        ]
      ),
      guide: lesson(
        '读一幅带回热器的循环图',
        '一定量理想气体沿 A、B、C、D 回到 A。上、下两条曲线分别表示 500 K、300 K 的等温过程。两段等容过程交换的热量由内部回热器全部储存、归还。',
        engine,
        [
          {
            prompt: 'D 点压强是多少千帕？',
            unit: 'kPa',
            answer: 240,
            hints: [
              '先把 D 与已知压强的 A 联系起来。',
              '它们的体积相同，压强之比等于温度之比。',
              tex`$p_D=400\times\dfrac{300}{500}\ \mathrm{kPa}$。`,
            ],
            feedback: 'D 在较低温度的等温线上。压强应比 A 低。',
            why: 'D 和 A 之间保持等容，压强随温度成正比，故 D 点压强为 240 kPa。',
          },
          {
            prompt: '已知 C 点压强为 120 kPa。C 点体积是多少升？',
            unit: 'L',
            answer: 3,
            hints: ['C 与 D 同温。D 与 A 的体积相同。', '用等温变化的压强与体积乘积不变。'],
            feedback: 'C 点压强只有 D 点的一半。再想想同温气体体积应该增大还是缩小。',
            why: tex`$V_C=\dfrac{p_D V_D}{p_C}=\dfrac{240\times1.50}{120}\ \mathrm L=3.00\ \mathrm L$。`,
          },
          {
            prompt:
              '把工质和回热器合为一个系统。外部热量表每周读出吸热 416 J、放热 250 J。按这组整数读数，每周净功约多少焦耳？',
            unit: 'J',
            answer: 166,
            hints: [
              '一周以后，工质和回热器都回到原状态。',
              '回热器在系统内部，只有外部热表所记的两项热量穿过系统边界。',
            ],
            feedback: '储存再归还的热量不必重复计入从外界取得的热量。',
            why: '系统没有净储能。按热表读数，净输出功约为 416 J 减去 250 J，即 166 J。',
          },
          {
            prompt: '按这组读数，热效率约为百分之几？四舍五入到整数。',
            unit: '%',
            answer: 40,
            hints: ['分母取外部高温热源提供的吸热量。', '用净功除以 416 J，再化成百分数。'],
            feedback: '取近似值时，最后再对百分数取整。',
            why: tex`$\dfrac{166}{416}\times100\%\approx40\%$。计算使用回热器以外的热量读数，回热器放出的热量没有额外消耗热源。`,
          },
        ]
      ),
    }
  }
})()
