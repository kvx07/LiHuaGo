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
  const txt = (x, y, text, color = ink, size = 15) => t(x, y, text, color, size, 'middle', 620)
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
})()
