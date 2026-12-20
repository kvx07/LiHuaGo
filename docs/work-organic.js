'use strict'
// Materials, organic chemistry and review. The zero frame of each
// practice plate shows only the conditions supplied by that question.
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
    tint,
    r,
    t,
    label,
    tag,
    chip,
    dash,
    arrow,
    dim,
    brace,
    xy,
    tile,
    ball,
    panel,
    shelf,
    split,
  } = islandInk
  const { coast, cart, crate } = inkMachines
  const {
    beaker,
    vessel,
    tube,
    conical,
    volumetric,
    bubbles,
    sediment,
    burette,
    droplet,
    colors,
    glass,
    rim,
    clear,
    shade,
  } = inkLab
  const { polygon, skeleton, ring, bond, species } = inkBonds
  const paper = '#f5faf7',
    night = '#143741'
  const badge = (x, y, msg, w, col = pine, bg = fog, n = 14) => tag(x, y, msg, col, n, w, bg)
  const subN = (n) => (n === 1 ? '' : String(n).replace(/\d/g, (i) => '₀₁₂₃₄₅₆₇₈₉'[i]))
  const blueGlass = '#cff3f0'
  const bolt = (x, y) =>
    crisp(r(x - 2, y - 2, 5, 5, ink) + r(x - 1, y - 1, 3, 3, light) + r(x - 1, y - 1, 1, 1, white))
  // A workbench case around a quantitative display, with an even interior
  // and no perspective or texture underneath a measuring scale.
  function consoleFace(x, y, w, h, hue = 'slate', bg = night) {
    return (
      panel(x, y, w, h, hue) +
      crisp(
        chip(x + 4, y + 4, w - 8, h - 8, ink) +
          r(x + 6, y + 6, w - 12, h - 12, bg) +
          r(x + 7, y + 6, w - 14, 2, bg === night ? '#315563' : '#b9d5cc')
      )
    )
  }
  // A square tracer follows the same atom in consecutive atom maps.
  // It is only used when the local bond lengths leave room for the mark.
  const tracer = (x, y, s = 'C', hue = 'jade') =>
    panel(x - 10, y - 11, 20, 22, hue) + label(x, y + 5, s, ink, 14)
  function puck(x, y, n, col = 'jade', radius = 7, step = 16) {
    return rep(n, (j) => ball(x + step * (j - (n - 1) / 2), y, radius, col))
  }

  // Bonds of a repeating chain cross both vertical brackets.
  function repeatBrackets(left, right, top, bottom) {
    return (
      p(`M${left + 9} ${top}h-9V${bottom}h9M${right - 9} ${top}h9V${bottom}h-9`, edge, 1.9, 'none') +
      t(right + 9, bottom + 5, 'n', edge, 14)
    )
  }

  // C16-1. Weighing modules are shared; the carbon, hydrogen and oxygen
  // balances in the six plates are those of the individual samples.
  {
    const gasName = ['CO₂', 'H₂O', 'O₂']
    const warmO = '#a34324'
    function molecule(x, y, k) {
      return g(
        x,
        y,
        k === 0
          ? bond(-19, 0, 19, 0, 2, edge, 5) +
              ball(-21, 0, 10, 'clay') +
              ball(21, 0, 10, 'clay') +
              ball(0, 0, 10, 'slate')
          : k === 1
            ? p('M-17 10L0 -4L17 10', edge, 3) +
              ball(0, -4, 11, 'clay') +
              ball(-17, 10, 7, 'azure') +
              ball(17, 10, 7, 'azure')
            : bond(-10, 0, 10, 0, 2, edge, 5) + ball(-13, 0, 10, 'clay') + ball(13, 0, 10, 'clay')
      )
    }
    function balance(x, y, kind, caption) {
      return g(
        x,
        y,
        molecule(0, -36, kind) +
          panel(-48, -15, 96, 8, 'slate') +
          r(-29, -8, 58, 10, edge) +
          panel(-62, 0, 124, 41, kind ? 'azure' : 'jade') +
          chip(-52, 6, 104, 27, night) +
          t(0, 25, caption, ivory, 15) +
          rep(2, (k) => bolt(k ? 57 : -57, 19)) +
          badge(0, -61, gasName[kind], 69, kind ? blue : pine, kind ? ice : fog, 16)
      )
    }
    function gases(co2, water, raw, legend) {
      return (
        badge(180, 23, raw, 292, edge, white, 14) +
        balance(90, 115, 0, co2) +
        balance(270, 115, 1, water) +
        t(180, 187, legend, edge, 14)
      )
    }
    function parts(total, carb, hydrogen, oxygen, limit, y) {
      const colors = [teal, blue, warmO],
        values = [carb, hydrogen, oxygen]
      const vals = [Number(carb), Number(hydrogen), Number(oxygen)]
      return g(
        0,
        y,
        t(180, 0, '试样质量  ' + total + ' g', ink, 15) +
          rep(3, (j) => {
            const x = 22 + (vals.slice(0, j).reduce((a, b) => a + b, 0) * 316) / limit
            const w = (316 * vals[j]) / limit
            return (
              crisp(r(x, 19, w, 22, colors[j]) + r(x + 1, 20, w - 2, 2, mint)) +
              t(60 + j * 120, 68, ['碳', '氢', '氧'][j] + '  ' + values[j] + ' g', colors[j], 14)
            )
          })
      )
    }
    function concept(i) {
      if (i === 0)
        return gases('4.4 g', '1.8 g', '3.0 g　含碳、氢、氧的试样完全燃烧', '产物分子模型仅用于核对原子数')
      if (i === 1)
        return (
          rep(2, (k) => {
            const x = k ? 270 : 90
            return (
              molecule(x, 34, k) +
              t(x, 76, k ? '0.10 mol H₂O' : '0.10 mol CO₂', ink, 15) +
              arrow(x, 87, x, 124, k ? blue : teal, 2) +
              t(x + 16, 110, k ? '× 2' : '× 1', edge, 14, 'start') +
              badge(x, 152, k ? '0.20 mol H' : '0.10 mol C', 137, k ? blue : pine, k ? ice : fog, 15) +
              t(x, 186, k ? '氢  0.20 g' : '碳  1.20 g', ink, 16)
            )
          }) + split(180, 17, 174)
        )
      if (i === 2)
        return (
          parts('3.0', '1.2', '0.2', '1.6', 3, 28) +
          rep(3, (j) => {
            const x = 60 + 120 * j
            return (
              arrow(x, 110, x, 143, [teal, blue, warmO][j], 2) +
              t(x + 8, 132, '÷ ' + [12, 1, 16][j], gray, 13, 'start') +
              t(x, 166, ['0.10 mol', '0.20 mol', '0.10 mol'][j], ink, 15)
            )
          }) +
          t(180, 198, '原子个数比　C ∶ H ∶ O = 1 ∶ 2 ∶ 1', edge, 14)
        )
      return (
        rep(2, (j) => {
          const x = 87 + 186 * j
          return (
            consoleFace(x - 72, 19, 144, 139, j ? 'jade' : 'slate', paper) +
            t(x, 46, j ? '分子式' : '最简式', edge, 14) +
            rep(3, (k) =>
              puck(x, 70 + 25 * k, (1 + j) * [1, 2, 1][k], ['slate', 'azure', 'clay'][k], 8, 20)
            ) +
            t(x, 148, j ? 'C₂H₄O₂' : 'CH₂O', ink, 17) +
            t(x, 187, j ? '相对分子质量 60' : '式量 30', ink, 14)
          )
        }) +
        arrow(161, 95, 198, 95, teal, 2) +
        t(180, 81, '×2', teal, 14)
      )
    }
    fieldFigure(
      'C16-1',
      '追踪燃烧产物中的碳与氢',
      '产物中碳和氢都来自试样。氧还可能来自助燃的氧气，不能把产物中所有的氧都算进试样。',
      concept,
      [
        ['称产物'],
        [
          '换成原子',
          String.raw`每个 $\ce{CO2}$ 分子含一个碳原子，每个 $\ce{H2O}$ 分子含两个氢原子。先换算物质的量，再求两种元素的质量。`,
        ],
        [
          '求氧质量',
          String.raw`试样只含三种元素，氧的质量为 $(3.0-1.2-0.2)\,\mathrm{g}=1.6\,\mathrm{g}$。条长按质量分配，再把质量分别除以相应摩尔质量。`,
        ],
        [
          '定分子式',
          String.raw`球只表示各类原子的个数。最简式 $\ce{CH2O}$ 的式量为 30，相对分子质量为 60，所以三种原子数都要乘 2。`,
        ],
      ],
      212
    )
    workFigure(
      'C16-1_0',
      '由二氧化碳和水的质量追踪两种原子',
      (i) => {
        if (!i) return gases('8.8 g', '5.4 g', '仅含 C、H、O　完全燃烧', '比较试样分子中的碳、氢原子个数')
        return (
          rep(2, (k) => {
            const x = 91 + 178 * k
            return (
              molecule(x, 29, k) +
              t(x, 71, k ? '5.4 g H₂O' : '8.8 g CO₂', ink, 15) +
              t(x, 99, k ? '÷ 18 g/mol' : '÷ 44 g/mol', edge, 14) +
              badge(x, 131, k ? '0.30 mol H₂O' : '0.20 mol CO₂', 144, k ? blue : pine, k ? ice : fog) +
              (i === 2 ? t(x, 164, k ? '0.60 mol H' : '0.20 mol C', k ? blue : teal, 15) : '')
            )
          }) +
          split(180, 10, 155) +
          t(180, 195, i === 1 ? '下一步改数原子，注意水中的下标' : '碳原子与氢原子的个数比为 1∶3', ink, 14)
        )
      },
      [
        [
          '算产物的量',
          String.raw`$8.8/44=0.20$，$5.4/18=0.30$。两行分别得到二氧化碳和水的物质的量，单位为 $\mathrm{mol}$。`,
        ],
        ['再数原子', String.raw`水中氢原子的物质的量还要乘 2。碳、氢原子个数比为 $0.20:(2\times0.30)=1:3$。`],
      ],
      211
    )
    workFigure(
      'C16-1_1',
      '六克试样的质量由哪些元素组成',
      (i) => {
        if (!i) return gases('8.8 g', '3.6 g', '试样 6.0 g　仅含 C、H、O', '燃烧时另有氧气参与')
        return (
          rep(2, (k) => {
            const x = 90 + 180 * k
            return (
              badge(x, 27, k ? '3.6 g H₂O' : '8.8 g CO₂', 145, k ? blue : pine, k ? ice : fog) +
              t(x, 62, k ? '氢占 2 / 18' : '碳占 12 / 44', edge, 15) +
              t(x, 93, k ? '0.4 g 氢' : '2.4 g 碳', k ? blue : teal, 16)
            )
          }) +
          split(180, 14, 84) +
          (i === 2
            ? parts('6.0', '2.4', '0.4', '3.2', 6, 129)
            : consoleFace(21, 121, 318, 60) + t(180, 157, '试样质量 = 碳质量 + 氢质量 + 氧质量', ivory, 14))
        )
      },
      [
        [
          '算碳和氢',
          String.raw`由元素质量分数得碳质量 $8.8\times12/44=2.4\,\mathrm{g}$，氢质量 $3.6\times2/18=0.4\,\mathrm{g}$。`,
        ],
        [
          '扣除已知量',
          String.raw`条长表示各元素在试样中的质量。氧占剩余部分，即 $(6.0-2.4-0.4)\,\mathrm{g}=3.2\,\mathrm{g}$。`,
        ],
      ],
      211
    )
    workFigure(
      'C16-1_2',
      '分子式与两种已知结构单元',
      (i) => {
        if (i === 2)
          return (
            badge(180, 28, '一种符合条件的结构', 188) +
            ring(66, 108, 46, [0, 2, 4], ink, ink, 0) +
            bond(112, 108, 131, 108) +
            t(136, 113, 'CH₂', teal, 17, 'start') +
            bond(169, 108, 190, 108) +
            t(195, 113, 'CH₂', teal, 17, 'start') +
            bond(228, 108, 253, 108) +
            species(264, 108, 'C', ink, 17) +
            bond(264, 98, 264, 70, 2, brick, 5) +
            species(264, 59, 'O', brick, 17) +
            bond(274, 108, 297, 108) +
            t(302, 113, 'OH', ink, 17, 'start') +
            p('M137 129V141H224V129', teal, 1.8) +
            t(180, 186, '苯环外仍可有饱和亚甲基', teal, 15)
          )
        return (
          badge(180, 24, 'C₉H₁₀O₂' + (i ? '　不饱和度为 5' : ''), i ? 220 : 139) +
          ring(88, 102, 43, [0, 2, 4]) +
          split(178, 41, 117) +
          dash(204, 115, 215, 115, edge, 1.7) +
          bond(216, 115, 252, 115) +
          species(262, 115, 'C', ink, 17) +
          bond(262, 104, 262, 75, 2, brick, 5) +
          species(262, 63, 'O', brick, 17) +
          bond(272, 115, 297, 115) +
          t(303, 120, 'OH', ink, 16, 'start') +
          t(88, 169, i ? '苯环占 4' : '苯环', teal, 15) +
          t(268, 169, i ? '羰基占 1' : '羧基', brick, 15) +
          t(180, 199, i ? '5 − 4 − 1 = 0' : '仅示已知单元，不表示二者直接相连', edge, 14)
        )
      },
      [
        [
          '分配不饱和度',
          String.raw`总不饱和度为 $(2\times9+2-10)/2=5$。苯环占 4，羧基中的碳氧双键占 1，没有余量。`,
        ],
        [
          '构造例子',
          String.raw`不能再增加环或双键。$\ce{C6H5CH2CH2COOH}$ 恰有九个碳，环外的饱和亚甲基不增加不饱和度。`,
        ],
      ],
      215
    )
    workFigure(
      'C16-1_3',
      '由燃烧记录和水解片段推回链状有机物',
      (i) => {
        if (!i)
          return gases(
            '8.8 g',
            '3.6 g',
            '链状试样 4.4 g　相对分子质量 88',
            '碱性水解后酸化，得到两种等碳数有机物'
          )
        if (i === 1)
          return (
            badge(180, 23, '4.4 g ÷（88 g/mol）= 0.050 mol', 275) +
            rep(3, (j) => {
              const x = 60 + 120 * j
              return (
                t(x, 61, ['碳', '氢', '氧'][j], [teal, blue, warmO][j], 16) +
                t(x, 88, ['2.4 g', '0.4 g', '1.6 g'][j], ink, 15) +
                t(x, 118, ['0.20 mol', '0.40 mol', '0.10 mol'][j], edge, 14) +
                puck(x, 147, [4, 8, 2][j], ['slate', 'azure', 'clay'][j], 5.5, 13)
              )
            }) +
            t(180, 185, '每分子含 4 个碳、8 个氢、2 个氧', ink, 14)
          )
        if (i === 2)
          return (
            badge(180, 27, 'C₄H₈O₂　不饱和度为 1', 218) +
            rep(2, (j) => {
              const x = 89 + j * 182
              return (
                puck(x, 72, 2, 'slate', 12, 32) +
                arrow(x, 96, x, 122, teal, 2) +
                t(x, 150, j ? 'CH₃CH₂OH' : 'CH₃COOH', ink, 17) +
                t(x, 183, j ? '两个碳的醇' : '两个碳的酸', edge, 14)
              )
            }) +
            dash(180, 48, 180, 192, gray, 1.7)
          )
        return (
          t(180, 26, '乙酸乙酯', ink, 16) +
          t(89, 83, 'H₃C', ink, 17, 'end') +
          bond(95, 77, 126, 77) +
          species(136, 77, 'C', ink, 17) +
          bond(136, 67, 136, 49, 2, ink, 5) +
          species(136, 39, 'O', ink, 16) +
          bond(146, 77, 182, 77) +
          t(188, 83, 'OCH₂CH₃', teal, 17, 'start') +
          dash(164, 58, 164, 94, brick, 1.9) +
          arrow(180, 97, 180, 137, teal, 2.1) +
          t(199, 115, 'NaOH，加热', teal, 14, 'start') +
          t(180, 167, 'CH₃COONa   +   CH₃CH₂OH', ink, 17) +
          t(180, 197, '碱性水解得到盐，酸化后才得到羧酸', edge, 14)
        )
      },
      [
        [
          '算分子式',
          String.raw`由产物反推试样中的碳和氢，剩余 $1.6\,\mathrm{g}$ 为氧。各元素的物质的量除以试样的 $0.050\,\mathrm{mol}$，得到 $\ce{C4H8O2}$。`,
        ],
        [
          '按碳数分开',
          '链状物可水解成两个等碳数片段，结合两个氧和一个不饱和度，按羧酸酯判断。酸化后得到乙酸和乙醇。',
        ],
        [
          '核对断键',
          String.raw`沿虚线断键。碱性水解写成 $\ce{CH3COOCH2CH3 + NaOH ->[\Delta] CH3COONa + CH3CH2OH}$，生成乙酸钠而非游离乙酸。`,
        ],
      ],
      211
    )
    workFigure(
      'C16-1_4',
      '完全燃烧时氧原子的两种来源',
      (i) => {
        return (
          rep(2, (j) => {
            const y = 19 + j * 86
            return (
              panel(10, y, 34, 61, j ? 'azure' : 'jade') +
              rep(j ? 2 : 3, (k) =>
                label(27, y + (j ? 25 : 17) + k * 19, (j ? '产物' : '反应物')[k], ink, 13)
              ) +
              rep(2, (k) => {
                const x = 101 + 151 * k,
                  idx = j * 2 + k
                return (
                  (idx
                    ? g(x - 30, y + 23, molecule(0, 0, [0, 2, 0, 1][idx]), 0, 0.76)
                    : g(
                        x - 30,
                        y + 20,
                        crisp(
                          panel(-12, -17, 24, 10, 'sand') +
                            r(-10, -8, 20, 5, edge) +
                            chip(-15, -4, 30, 23, edge) +
                            r(-13, -2, 26, 18, '#f8db86') +
                            r(-8, -2, 3, 16, ivory)
                        )
                      )) +
                  t(x + 33, y + 16, ['试样', 'O₂', 'CO₂', 'H₂O'][idx], ink, 16) +
                  t(x + 33, y + 38, ['0.10 mol', '0.40 mol', '0.30 mol', '0.30 mol'][idx], edge, 14) +
                  (i
                    ? t(
                        x,
                        y + 61,
                        [i === 2 ? '氧 0.10 mol' : '氧 ？', '氧 0.80 mol', '氧 0.60 mol', '氧 0.30 mol'][idx],
                        warmO,
                        14
                      )
                    : '')
                )
              })
            )
          }) +
          dash(14, 91, 346, 91, line, 1.7) +
          t(
            180,
            195,
            !i
              ? '上方两种物质中的氧原子全部进入产物'
              : i === 1
                ? '产物合计含 0.90 mol 氧原子'
                : '试样中的氧与试样的物质的量之比为 1∶1',
            pine,
            14
          )
        )
      },
      [
        [
          '清点氧原子',
          String.raw`产物含氧原子 $(2\times0.30+0.30)\,\mathrm{mol}=0.90\,\mathrm{mol}$。氧气提供 $2\times0.40=0.80\,\mathrm{mol}$ 氧原子。`,
        ],
        [
          '折合每分子',
          String.raw`试样提供 $0.10\,\mathrm{mol}$ 氧原子，恰与试样的物质的量相等。每分子含一个氧原子。`,
        ],
      ],
      211
    )
  }

  // C16-2. The instrument displays integrated areas. It neither predicts
  // chemical shifts nor equates the tallest line with the largest integral.
  {
    const accents = [teal, blue, plum]
    function integral(x, y, w, values, legend) {
      const span = (w - 26) / values.length,
        max = Math.max(...values)
      return (
        consoleFace(x, y, w, 120, 'slate') +
        rep(3, (j) => l(x + 15, y + 84 - j * 24, x + w - 15, y + 84 - j * 24, '#39636a', 1.2)) +
        rep(values.length, (j) => {
          const u = x + 13 + span * (j + 0.5),
            h = (48 * values[j]) / max,
            b = Math.min(span * 0.45, 43)
          const tone = ['#6ce1c1', '#67c8f3', '#e1aff2'][j]
          return (
            crisp(
              r(u - b / 2, y + 84 - h, b, h, tone) +
                r(u - b / 2, y + 84 - h, b, 2, white) +
                r(u - b / 2, y + 84 - h, 2, h - 1, mint)
            ) +
            t(u, y + 78 - h, values[j], ivory, 15) +
            t(u, y + 105, legend[j], ivory, 14)
          )
        })
      )
    }
    function record(formula, vals, note) {
      return (
        badge(180, 24, formula, 236) +
        integral(40, 42, 280, vals, ['甲组', '乙组', '丙组']) +
        t(180, 186, '柱高表示相对积分，不表示单条峰线的高度', edge, 13) +
        t(180, 213, note, ink, 14)
      )
    }
    function tert(x, y, tail, highlight = true) {
      const c = highlight ? teal : ink
      return g(
        x,
        y,
        species(0, 0, 'C', ink, 17) +
          t(-40, 5, 'H₃C', c, 16, 'end') +
          bond(-34, 0, -10, 0) +
          rep(2, (j) => {
            const d = j ? 1 : -1
            return bond(0, 10 * d, 0, 32 * d) + t(-5, 44 * d + 5, 'CH₃', c, 16, 'start')
          }) +
          bond(10, 0, 38, 0) +
          (tail ? t(42, 5, tail, highlight ? blue : ink, 17, 'start') : '')
      )
    }
    function field(i) {
      if (!i)
        return (
          badge(180, 24, 'C₄H₁₀O　红外光谱局部示意', 232) +
          consoleFace(15, 41, 330, 125, 'azure') +
          p('M29 58V130H329', '#bdd4d6', 1.4) +
          p(
            'M31 65L65 64Q84 60 102 72C118 83 121 120 156 121C195 120 200 74 226 68L255 66L265 74L273 65L284 71L291 65L328 64',
            '#80e8c3',
            2.3
          ) +
          rep(4, (j) => t(45 + 89 * j, 151, 4000 - 500 * j, ivory, 13)) +
          t(151, 87, 'O—H', sun, 14) +
          t(180, 186, '横轴为波数 / cm⁻¹，纵轴为透过率', edge, 14) +
          t(180, 211, '羟基吸收较宽，先保留醇类候选', teal, 14)
        )
      if (i === 1) return record('C₄H₁₀O　计入羟基氢', [9, 1], '大组对应 9 个氢，小组对应 1 个氢')
      return (
        badge(180, 22, '2-甲基-2-丙醇', 158) +
        tert(169, 98, 'OH') +
        t(77, 174, '9 个甲基氢', teal, 15) +
        t(279, 174, '1 个羟基氢', blue, 15) +
        t(180, 210, '三个等效甲基都连在同一个碳上', edge, 14)
      )
    }
    fieldFigure(
      'C16-2',
      '由红外与氢谱筛选同分异构体',
      '含一个氧且有羟基吸收，结合分子式可先排除醚。红外局部只能帮助辨认官能团，不能直接指出羟基位置。',
      field,
      [
        ['看红外'],
        ['分配积分', '按题设计入羟基氢，不考虑偶然重叠。十个氢按九比一分配，先找能提供九个等效氢的结构。'],
        ['验对称性', String.raw`三个等效甲基提供九个氢。余下一个氢属于羟基，因此结构为 $\ce{(CH3)3COH}$。`],
      ],
      227
    )
    workFigure(
      'C16-2_0',
      '沿甲乙醚的氧原子比较两侧连接',
      (i) => {
        const y = i === 2 ? 35 : 76
        return (
          t(57, y + 6, 'H₃C', i ? teal : ink, 17) +
          bond(78, y, 110, y) +
          species(121, y, 'O', brick, 17) +
          bond(133, y, 171, y) +
          t(194, y + 6, 'CH₂', i === 2 ? blue : ink, 17) +
          bond(217, y, 273, y) +
          t(295, y + 6, 'CH₃', i ? plum : ink, 17) +
          (!i
            ? badge(180, 29, '甲乙醚', 108) +
              t(180, 134, '忽略自旋耦合，比较各氢的连接环境', edge, 14) +
              t(180, 175, '两个甲基分别连着什么原子？', ink, 14)
            : i === 1
              ? p('M57 53V37H121V53', teal, 1.9) +
                p('M194 53V37H295V53', plum, 1.9) +
                t(88, 129, '直接连氧', teal, 15) +
                t(249, 129, '直接连碳', plum, 15) +
                t(180, 179, '两个甲基不能互换', edge, 14)
              : integral(25, 56, 310, [3, 2, 3], ['左甲基', '亚甲基', '右甲基']) +
                t(180, 203, '每柱表示一组氢的积分', edge, 14))
        )
      },
      [
        ['看直接邻原子', '左端甲基与氧相连，右端甲基与碳相连。即使都是三个氢，两处也不能合并。'],
        [
          '按环境分组',
          String.raw`再加上亚甲基，氢谱共三组。按图中的结构次序，积分比为 $3:2:3$，柱的位置不表示化学位移。`,
        ],
      ],
      219
    )
    workFigure(
      'C16-2_1',
      '羰基吸收与单组氢谱信号',
      (i) => {
        if (!i)
          return (
            badge(180, 24, '分子式  C₃H₆O', 161) +
            rep(2, (j) => {
              const x = 17 + 173 * j
              return (
                consoleFace(x, 45, 153, 111, j ? 'jade' : 'slate') +
                t(x + 77, 70, j ? '氢谱' : '红外', ivory, 15) +
                (j
                  ? l(x + 15, 133, x + 138, 133, light, 1.3) +
                    p('M' + (x + 71) + ' 133l6 -49l6 49', '#85eeca', 2.2)
                  : p('M' + (x + 17) + ' 91h35q11 0 14 23t13 22q12 0 14 -22t12 -23h29', sun, 2.2)) +
                t(x + 77, 185, j ? '只有一组信号' : '有羰基吸收', ink, 14)
              )
            }) +
            t(180, 214, '只示题给特征，未给出峰位数据', gray, 13)
          )
        if (i === 1)
          return (
            rep(2, (j) => {
              const y = 69 + 97 * j
              return (
                badge(55, y + 5, j ? '丙酮' : '丙醛', 70) +
                t(166, y + 5, j ? 'H₃C' : 'H₃CCH₂', ink, 16, 'end') +
                bond(172, y, 198, y) +
                species(208, y, 'C', ink, 17) +
                bond(208, y - 10, 208, y - 33, 2, brick, 5) +
                species(208, y - 44, 'O', brick, 16) +
                bond(219, y, 248, y) +
                t(254, y + 5, j ? 'CH₃' : 'H', j ? ink : blue, 16, 'start')
              )
            }) + t(180, 213, '两种都含羰基，还要比较氢环境', edge, 14)
          )
        return (
          t(87, 86, 'H₃C', teal, 18) +
          bond(111, 80, 170, 80) +
          species(180, 80, 'C', ink, 18) +
          bond(180, 69, 180, 41, 2, brick, 5) +
          species(180, 30, 'O', brick, 17) +
          bond(190, 80, 249, 80) +
          t(272, 86, 'CH₃', teal, 18) +
          p('M87 103V121H272V103', teal, 1.8) +
          puck(180, 149, 6, 'jade', 8, 20) +
          t(180, 193, '两个甲基等效，六个氢属于同一组', pine, 15)
        )
      },
      [
        ['先保留羰基', '丙醛与丙酮都满足羰基吸收。丙醛中醛基上的氢与乙基上的氢显然不等效。'],
        ['核对氢谱', String.raw`丙酮 $\ce{CH3COCH3}$ 的两个甲基可以互换，六个氢只提供一组信号。`],
      ],
      228
    )
    workFigure(
      'C16-2_2',
      '芳香烃的两组氢谱积分',
      (i) => {
        if (!i) return record('芳香烃  C₈H₁₀', [3, 2], '积分大小之比为 3∶2')
        if (i === 1)
          return (
            badge(180, 23, '十个氢按 3∶2 分配', 201) +
            rep(2, (j) => {
              const y = 74 + j * 69
              return (
                t(45, y + 5, j ? '乙组' : '甲组', j ? blue : pine, 15) +
                puck(179, y, j ? 4 : 6, j ? 'azure' : 'jade', 11, 28) +
                t(316, y + 5, (j ? 4 : 6) + ' 个', edge, 15)
              )
            }) +
            t(180, 205, '考察两个甲基和四个环氢能否分别等效', ink, 14)
          )
        return (
          ring(180, 102, 56, [0, 2, 4], ink, ink, 0) +
          rep(6, (k) => {
            const methyl = k % 3 === 0,
              theta = k * 60,
              [u, v] = xy(180, 102, 90, theta)
            const c = methyl ? teal : blue
            return (
              bond(...xy(180, 102, 56, theta), ...xy(180, 102, 77, theta), 1, c) +
              t(
                u,
                v + 6,
                methyl ? (k ? 'H₃C' : 'CH₃') : 'H',
                c,
                17,
                methyl ? (k ? 'end' : 'start') : 'middle'
              )
            )
          }) +
          t(180, 208, '对二甲苯　甲基氢 6 个，环氢 4 个', pine, 14)
        )
      },
      [
        ['换算氢数', '积分对应六个氢和四个氢。乙苯含有甲基、亚甲基和芳环氢，信号一定多于两组。'],
        [
          '比较环氢',
          '对二甲苯的两个甲基等效，四个环氢也可通过对称变换互相对应。邻、间二甲苯的环氢都不能全归为一组。',
        ],
      ],
      229
    )
    function smallEsters(i) {
      if (!i) return record('链状酯  C₄H₈O₂', [3, 3, 2], '共三组，忽略裂分')
      if (i === 1)
        return (
          badge(180, 25, '先检查甲酸酯', 165) +
          species(66, 103, 'H', brick, 17) +
          bond(77, 103, 119, 103) +
          species(129, 103, 'C', ink, 17) +
          bond(129, 92, 129, 62, 2, ink, 5) +
          species(129, 51, 'O', ink, 16) +
          bond(140, 103, 181, 103) +
          species(192, 103, 'O', ink, 17) +
          bond(203, 103, 247, 103) +
          t(254, 108, 'C₃H₇', ink, 16, 'start') +
          arrow(65, 152, 65, 119, brick, 2) +
          t(86, 153, '独立的甲酸酯氢', brick, 14, 'start') +
          t(180, 205, '三组实际氢数是 3、3、2，没有 1', edge, 15)
        )
      if (i === 2)
        return (
          rep(2, (j) => {
            const y = 58 + 95 * j
            return (
              t(123, y + 5, j ? 'H₃CCH₂' : 'H₃C', ink, 16, 'end') +
              bond(130, y, 157, y) +
              species(167, y, 'C', ink, 17) +
              bond(167, y - 10, 167, y - 27, 2, ink, 5) +
              species(167, y - 38, 'O', brick, 16) +
              bond(177, y, 209, y) +
              t(215, y + 5, j ? 'OCH₃' : 'OCH₂CH₃', teal, 16, 'start') +
              dash(193, y - 25, 193, y + 24, brick, 1.6) +
              t(180, y + 37, j ? '水解所得醇为甲醇' : '水解所得醇为乙醇', edge, 14)
            )
          }) + t(180, 219, '两种候选都符合积分比', pine, 14)
        )
      return (
        badge(180, 29, 'CH₃COOCH₂CH₃', 205, pine, fog, 17) +
        arrow(180, 45, 180, 82, teal, 2) +
        t(200, 69, '水解、酸化', edge, 14, 'start') +
        t(110, 110, 'CH₃COOH', ink, 17) +
        t(241, 110, 'CH₃CH₂OH', teal, 17) +
        arrow(241, 123, 241, 163, teal, 2) +
        t(218, 149, '催化氧化', edge, 14, 'end') +
        t(241, 188, 'CH₃CHO', teal, 17) +
        t(180, 219, '乙醛对应的醇必须是乙醇', edge, 14)
      )
    }
    workFigure(
      'C16-2_3',
      '用氢谱和水解产物确定四碳酯',
      smallEsters,
      [
        [
          '排除甲酸酯',
          String.raw`总氢数为八，三组积分已经给出各组实际氢数。甲酸酯的 $\ce{HCOO\bond{-}}$ 会单独贡献一个氢，与题设不符。`,
        ],
        [
          '列出候选',
          '酸、醇部分的碳数还可分为 2 与 2、3 与 1。乙酸乙酯和丙酸甲酯都有两组甲基氢和一组亚甲基氢。',
        ],
        ['追踪乙醛', '水解所得醇能氧化成乙醛，说明醇保留两个碳，因此只能选乙酸乙酯。'],
      ],
      233
    )
    workFigure(
      'C16-2_4',
      '由两组积分和醇的氧化情况判断酯的连接',
      (i) => {
        if (!i) return record('酯  C₆H₁₂O₂', [3, 1], '酸性水解所得醇可催化氧化为醛')
        if (i === 1)
          return (
            badge(180, 25, '12 个氢分为 9 个和 3 个', 228) +
            tert(134, 103, '其余部分') +
            t(180, 187, '先寻找三个等效甲基构成的叔丁基', teal, 14) +
            t(180, 214, '还需确定它属于酸的一侧还是醇的一侧', edge, 14)
          )
        if (i === 2)
          return (
            t(180, 27, '比较水解所得的醇', ink, 15) +
            tert(89, 103, 'OH', false) +
            split(191, 43, 122) +
            t(275, 109, 'CH₃—OH', ink, 18) +
            t(95, 183, '连氧碳没有氢', brick, 14) +
            t(276, 183, '连氧碳有氢', teal, 14) +
            t(180, 217, '只有甲醇能按题设氧化成醛', edge, 14)
          )
        return (
          tert(132, 79, '') +
          species(180, 79, 'C', ink, 17) +
          bond(180, 69, 180, 47, 2, ink, 5) +
          species(180, 36, 'O', ink, 17) +
          bond(190, 79, 226, 79) +
          t(231, 85, 'OCH₃', blue, 17, 'start') +
          dash(208, 56, 208, 108, brick, 1.8) +
          t(180, 157, '(CH₃)₃CCOOH  +  CH₃OH', ink, 16) +
          arrow(245, 169, 245, 191, teal, 2) +
          t(245, 213, 'HCHO', teal, 16) +
          t(180, 205, '甲醇氧化', edge, 14, 'end')
        )
      },
      [
        ['分出九个氢', '总氢数按三比一分配。九个等效氢提示三个甲基连接同一个碳，另有独立的三个等效氢。'],
        [
          '对照两种醇',
          '若为乙酸叔丁酯，水解得到叔丁醇。连氧的碳已经连着三个碳，没有氢，不能保持碳架氧化成醛。',
        ],
        [
          '接回酯基',
          String.raw`水解得到甲醇和 2,2-二甲基丙酸，原酯为 $\ce{(CH3)3CCOOCH3}$。甲醇氧化可生成甲醛。`,
        ],
      ],
      230
    )
  }

  // C16-3. The solvent density is unspecified in the extraction questions.
  // Show the separated phases side by side unless the order is known.
  {
    function solids(x, y, n = 5) {
      return g(
        x,
        y,
        rep(n, (k) => {
          const u = (k - (n - 1) / 2) * 10,
            h = 10 + ((k * 7) % 6)
          return crisp(
            chip(u - 5, -h, 10, h, glass, 2) +
              chip(u - 4, -h + 1, 8, h - 2, '#8eb5bc', 1) +
              r(u - 3, -h + 2, 6, h - 5, '#e0f6f6') +
              r(u - 3, -h + 1, 2, h - 4, white) +
              r(u - 2, -h, 4, 3, white)
          )
        })
      )
    }
    function stand(x, y, w = 126) {
      return (
        shelf(x - w / 2, y, x + w / 2, 8, 'sand') + rep(2, (j) => bolt(x + (j ? 1 : -1) * (w / 2 - 8), y + 4))
      )
    }
    function lessons(i) {
      if (i === 2) {
        const w = 300
        return (
          badge(180, 25, '理论产量 8.0 g', 177) +
          rep(2, (k) => {
            const y = 75 + 65 * k,
              v = k ? 5.4 : 6
            return (
              t(30, y - 11, k ? '纯产品  5.4 g' : '粗品  6.0 g', k ? teal : edge, 15, 'start') +
              crisp(
                r(30, y, w, 18, line) +
                  r(30, y, (w * v) / 8, 18, k ? teal : edge) +
                  r(31, y + 1, (w * v) / 8 - 2, 2, mint)
              ) +
              (k
                ? r(30 + (w * 5.4) / 8, y, (w * 0.6) / 8, 18, honey) +
                  t(329, y - 10, '杂质 0.6 g', brick, 14, 'end')
                : '')
            )
          }) +
          t(180, 203, '产率  5.4 ÷ 8.0 × 100% = 67.5%', pine, 15)
        )
      }
      if (i === 1)
        return (
          rep(2, (j) => {
            const x = 83 + j * 194
            return (
              vessel(x, 143, 89, 95, 0.71, 'water', j ? solids(45, 91, 6) : '') +
              stand(x, 143) +
              t(x, 28, j ? '冷却后' : '热溶液', ink, 15) +
              t(x, 179, j ? '母液仍含目标物' : '目标物全部溶解', edge, 14)
            )
          }) +
          arrow(139, 88, 217, 88, teal, 2) +
          t(180, 73, '降温', teal, 14) +
          t(180, 212, '收率计算要扣除留在母液中的部分', pine, 14)
        )
      return (
        rep(2, (j) => {
          const x = 86 + j * 188
          return (
            vessel(
              x,
              143,
              93,
              99,
              0.79,
              'water',
              j ? r(2, 21, 89, 31, '#f7d188') + l(2, 52, 91, 52, edge, 1.5) : '',
              false
            ) +
            stand(x, 143) +
            t(x, 29, j ? '不互溶' : '完全互溶', ink, 15) +
            t(x, 179, j ? '静置后可分层' : '同一个液相', edge, 14)
          )
        }) +
        split(180, 13, 166) +
        t(180, 212, '分液前确认目标物在哪一层，颜色仅作区分', pine, 13)
      )
    }
    fieldFigure(
      'C16-3',
      '分离依据和产率的分母',
      '互溶液体不能靠分液分开。若静置后分层，还要结合密度或题给现象确认水相，不能默认有机相在上。',
      lessons,
      [
        ['看相态'],
        ['看溶解度', '若目标物在水中的溶解度随温度降低而明显减小，冷却可析出晶体。晶体和母液要分开考虑。'],
        [
          '扣除杂质',
          String.raw`粗品纯度为 $90\%$，纯产品质量为 $6.0\times90\%=5.4\,\mathrm g$。产率以理论产量为分母，图中两条满格都表示 $8.0\,\mathrm g$。`,
        ],
      ],
      227
    )
    function still() {
      // The water jacket falls to the right. Coolant enters at its lower
      // end and leaves at the upper end, opposite the condensate flow.
      return (
        stand(180, 177, 348) +
        panel(38, 146, 75, 31, 'sand') +
        r(43, 151, 65, 7, night) +
        r(51, 153, 49, 2, honey) +
        panel(61, 160, 30, 11, 'slate') +
        r(65, 164, 13, 3, mint) +
        panel(13, 169, 47, 8, 'slate') +
        r(25, 33, 6, 139, glass) +
        r(26, 34, 2, 133, light) +
        panel(20, 61, 44, 8, 'slate') +
        p('M66 33V85A34 34 0 1 0 84 85V33Z', glass, 2, clear) +
        f('M44 115H106A31.1 31.1 0 0 1 44 115Z', blueGlass) +
        l(44, 115, 106, 115, edge, 1.3) +
        bubbles(75, 135, 4) +
        p('M70 46V86Q45 97 50 119', white, 3) +
        panel(62, 29, 26, 10, 'sand') +
        r(72, 6, 6, 44, glass) +
        r(73.5, 8, 3, 41, white) +
        r(74, 17, 1.8, 32, brick) +
        o(75, 51, 3.4, brick, ink, 0.8) +
        g(
          83,
          50,
          crisp(
            r(37, -14, 153, 29, glass) +
              r(39, -12, 149, 25, '#8fd2e1') +
              r(48, -26, 10, 15, glass) +
              r(50, -26, 6, 17, '#8fd2e1') +
              r(169, 12, 10, 16, glass) +
              r(171, 10, 6, 18, '#8fd2e1')
          ) +
            r(0, -5, 215, 11, glass) +
            r(-1, -3, 214, 7, clear) +
            r(2, -2, 211, 2, white) +
            arrow(68, 0, 104, 0, teal, 1.6, 6) +
            arrow(155, -8, 126, -8, blue, 1.5, 5) +
            arrow(53, -23, 53, -39, blue, 1.7, 6) +
            arrow(174, 40, 174, 22, blue, 1.7, 6),
          15
        ) +
        vessel(317, 177, 54, 45, 0.34, 'water', droplet(28, 21, 'water', 0.56), false) +
        p('M290 106L318 114V139', glass, 11) +
        p('M288 105L318 114V139', clear, 7) +
        t(150, 22, '冷却水出口', blue, 13) +
        t(224, 154, '冷却水入口', blue, 13) +
        t(230, 49, '蒸气冷凝', teal, 14) +
        t(180, 213, '加热、冷凝并收集馏分', pine, 14)
      )
    }
    workFigure(
      'C16-3_0',
      '比较互溶性和沸点差异',
      (i) => {
        if (i === 2) return still()
        return (
          badge(180, 24, '受热稳定，不形成共沸物', 224) +
          vessel(83, 150, 86, 96, 0.75, 'water', '', false) +
          stand(83, 150) +
          t(83, 184, i ? '无液层界面' : '两种液体互溶', ink, 14) +
          consoleFace(176, 43, 164, 125, 'slate', paper) +
          rep(2, (j) => {
            const y = 74 + 63 * j
            return (
              l(242, y, 316, y, j ? blue : brick, 2.1) +
              t(238, y + 5, j ? '低沸点' : '高沸点', j ? blue : brick, 14, 'end')
            )
          }) +
          dim(289, 74, 289, 137, gray, 5) +
          t(258, 188, '温差较大，示意', gray, 13) +
          t(180, 215, i ? '利用挥发性差异，低沸组分更易进入蒸气' : '选择合适的分离方法', pine, 14)
        )
      },
      [
        [
          '选分离依据',
          '两液体互溶，没有可供分液的界面，也没有可过滤的固体。沸点相差很大，可以利用挥发性差异。',
        ],
        [
          '核对蒸馏',
          '蒸馏时低沸点组分更易进入蒸气，经冷凝成为液体后收集。冷凝管中的冷却水从低处进、高处出。',
        ],
      ],
      231
    )
    workFigure(
      'C16-3_1',
      '每次用新鲜溶剂萃取水相中的溶质',
      (i) => {
        return (
          badge(180, 23, '每次移走当时水相中溶质的 60%', 258) +
          rep(3, (j) => {
            const x = 56 + 124 * j,
              known = j <= i
            const w = [1, 0.4, 0.16][j] * 82
            return (
              vessel(x, 136, 70, 67, 0.7, 'water', '', false) +
              stand(x, 136, 92) +
              t(x, 54, ['萃取前', '第一次后', '第二次后'][j], ink, 14) +
              (j ? arrow(x - 84, 100, x - 41, 100, teal, 1.8, 7) : '') +
              (known
                ? r(x - 41, 157, 82, 10, line) + r(x - 41, 157, w, 10, blue)
                : dash(x - 41, 162, x + 41, 162, gray, 1.4)) +
              t(x, 191, known ? ['2.0 g', '0.80 g', '0.32 g'][j] : '？', known ? blue : edge, 15)
            )
          }) +
          t(180, 220, '只画水相，条长表示剩余溶质质量', edge, 14)
        )
      },
      [
        ['第一次后', String.raw`第一次萃取留下原量的 $40\%$。水相剩 $2.0\times0.40=0.80\,\mathrm g$。`],
        [
          '第二次后',
          String.raw`第二次以 $0.80\,\mathrm g$ 为基数，剩 $0.80\times0.40=0.32\,\mathrm g$。两次剩余比例要相乘。`,
        ],
      ],
      235
    )
    workFigure(
      'C16-3_2',
      '结晶前后，目标物去了哪里',
      (i) => {
        if (i === 2)
          return (
            badge(180, 23, '只跟踪起初的 9.0 g 目标物', 240) +
            rep(2, (j) => {
              const x = 80 + 200 * j
              return (
                (j ? vessel(x, 99, 80, 58, 0.69, 'water', '', false) : solids(x, 89, 7)) +
                t(x, 128, j ? '母液中 1.8 g' : '晶体 7.2 g', j ? blue : pine, 14)
              )
            }) +
            crisp(r(30, 148, 240, 22, teal) + r(270, 148, 60, 22, blue) + r(31, 149, 298, 2, mint)) +
            t(180, 205, '回收率  7.2 ÷ 9.0 × 100% = 80%', pine, 14)
          )
        return (
          badge(180, 23, i ? '冷却，水量保持 50 g' : '加热后恰好全溶', 203) +
          vessel(94, 156, 122, 109, 0.81, 'water', i ? solids(61, 105, 9) : '', false) +
          stand(94, 156, 147) +
          rep(3, (j) => {
            const y = 64 + 36 * j
            return t(
              182,
              y,
              (i
                ? ['母液含目标物 1.8 g', '杂质仍在母液中', '晶体中无杂质']
                : ['目标物 9.0 g', '可溶杂质 1.0 g', '水 50 g'])[j],
              j === 0 ? teal : edge,
              14,
              'start'
            )
          }) +
          t(180, 198, '冷却后每 100 g 水能溶解 3.6 g 目标物', edge, 14) +
          t(180, 222, i ? '要从原有目标物中扣除母液里的部分' : '忽略蒸发和晶体夹带', pine, 14)
        )
      },
      [
        [
          '先算母液',
          String.raw`溶解度的分母是水的质量。$50\,\mathrm g$ 水在冷却后仍能溶解 $50\times3.6/100=1.8\,\mathrm g$ 目标物。`,
        ],
        [
          '再算回收率',
          String.raw`晶体中目标物为 $(9.0-1.8)\,\mathrm g=7.2\,\mathrm g$。分母取原来目标物的 $9.0\,\mathrm g$，不把杂质计入。`,
        ],
      ],
      238
    )
    function rinse() {
      return (
        stand(96, 176, 155) +
        panel(23, 168, 47, 8, 'slate') +
        r(37, 42, 7, 126, glass) +
        r(39, 43, 2, 124, light) +
        panel(32, 75, 118, 7, 'slate') +
        vessel(137, 176, 82, 53, 0.44, 'water', '', false) +
        p('M43 48L97 106V147L104 143V106L158 48', glass, 2, clear) +
        p('M54 53L100 100L148 53', edge, 1.45, ivory) +
        solids(100, 87, 3) +
        droplet(100, 41, 'water', 1.1) +
        t(100, 21, '少量冷水', blue, 14) +
        t(194, 69, '滤纸上留晶体', pine, 15, 'start') +
        t(194, 109, '可溶盐随水洗去', edge, 14, 'start') +
        t(194, 149, '减少苯甲酸溶解', edge, 14, 'start') +
        t(180, 214, '洗涤后干燥，得到苯甲酸', pine, 14)
      )
    }
    workFigure(
      'C16-3_3',
      '苯甲酸和中性杂质在两相间的去向',
      (i) => {
        if (i === 3) return rinse()
        if (i === 2)
          return (
            badge(180, 25, '分液取水相', 140) +
            vessel(76, 155, 100, 90, 0.7, 'water', '', false) +
            vessel(284, 155, 100, 90, 0.7, 'water', solids(50, 86, 7), false) +
            arrow(138, 107, 222, 107, teal, 2) +
            t(180, 86, '酸化、冷却', teal, 14) +
            t(76, 184, '苯甲酸钠溶液', blue, 14) +
            t(284, 184, '析出苯甲酸', pine, 14) +
            t(180, 216, '过滤分开晶体与母液', edge, 14)
          )
        if (i === 1)
          return (
            badge(180, 24, '碳酸氢钠溶液将酸转成盐', 232) +
            rep(2, (j) => {
              const x = 89 + 182 * j
              return (
                vessel(x, 141, 110, 81, 0.78, j ? 'water' : '#f5d999', '', false) +
                stand(x, 141) +
                t(x, 92, j ? '水相' : '有机相', ink, 14) +
                label(x, 122, j ? '苯甲酸钠' : '中性杂质', ink, 15) +
                t(x, 178, j ? '保留' : '分开', j ? teal : edge, 15)
              )
            }) +
            t(180, 215, '分开表示两相，不假设密度大小', edge, 14)
          )
        return (
          badge(180, 25, '有机溶剂与水不互溶', 201) +
          vessel(79, 158, 102, 106, 0.76, '#f5d999', '', false) +
          stand(79, 158) +
          label(79, 108, '苯甲酸', ink, 14) +
          label(79, 138, '中性杂质', ink, 14) +
          t(158, 75, '苯甲酸钠易溶于水', pine, 15, 'start') +
          t(158, 112, '中性杂质只溶于有机相', edge, 14, 'start') +
          t(158, 151, '溶剂密度未给出', edge, 14, 'start') +
          t(180, 210, '怎样让目标物和杂质分开？', pine, 14)
        )
      },
      [
        [
          '转盐分离',
          String.raw`用 $\ce{NaHCO3}$ 溶液将苯甲酸转成易溶于水的苯甲酸钠。反应放出 $\ce{CO2}$，要注意排气。静置分层，辨明并分出水层。`,
        ],
        ['酸化析晶', '水相用稀盐酸充分酸化，苯甲酸根转为难溶的苯甲酸。冷却后过滤，分离出晶体。'],
        ['洗涤晶体', '用少量冷水洗去晶体表面可溶性盐。水温低、用量少，有利于减少苯甲酸因溶解而损失。'],
      ],
      232
    )
    workFigure(
      'C16-3_4',
      '洗涤乙酸乙酯时发生的损失',
      (i) => {
        if (i === 2)
          return (
            badge(180, 25, '饱和碳酸钠溶液短时洗涤', 242) +
            vessel(
              88,
              166,
              103,
              116,
              0.86,
              'water',
              r(2, 17, 99, 42, '#f6d894') + l(2, 59, 101, 59, edge, 1.45),
              false
            ) +
            stand(88, 166) +
            l(131, 89, 171, 81, edge, 1.6) +
            l(130, 137, 171, 142, edge, 1.6) +
            t(181, 85, '上层以乙酸乙酯为主', pine, 14, 'start') +
            t(181, 135, '水相含乙酸钠', blue, 14, 'start') +
            t(181, 157, '乙醇也进入水相', blue, 14, 'start') +
            t(180, 213, '颜色区分两相，静置后及时分液保留上层', edge, 14)
          )
        if (i === 1)
          return (
            badge(180, 22, '强碱中长时间加热', 184, brick, warm) +
            t(104, 90, 'H₃C', ink, 16, 'end') +
            bond(111, 85, 148, 85) +
            species(158, 85, 'C', ink, 16) +
            bond(158, 75, 158, 58, 2, ink, 5) +
            species(158, 47, 'O', ink, 16) +
            bond(168, 85, 203, 85) +
            t(207, 90, 'OCH₂CH₃', teal, 16, 'start') +
            dash(186, 63, 186, 103, brick, 1.8) +
            arrow(180, 106, 180, 137, brick, 2) +
            t(197, 129, 'NaOH', brick, 14, 'start') +
            t(180, 166, 'CH₃COONa  +  CH₃CH₂OH', ink, 17) +
            t(180, 201, '目标酯发生水解，回收量下降', brick, 14)
          )
        return (
          badge(180, 25, '原样品中乙酸乙酯为 8.8 g', 232) +
          vessel(76, 146, 101, 94, 0.75, '#f6d894', '', false) +
          stand(76, 146) +
          label(76, 105, '乙酸乙酯', ink, 14) +
          t(161, 75, '杂质为少量乙酸、乙醇', edge, 14, 'start') +
          t(161, 111, '原方案用过量 NaOH', ink, 14, 'start') +
          t(161, 146, '长时间加热洗涤', brick, 14, 'start') +
          t(180, 203, '结果　乙酸乙酯严重损失', edge, 15)
        )
      },
      [
        ['定位损失', '过量强碱和长时间加热促进酯水解。消除乙酸的同时，目标物也被转化成了乙酸钠和乙醇。'],
        [
          '改进洗涤',
          String.raw`饱和 $\ce{Na2CO3}$ 溶液能中和乙酸，乙醇向水相转移，乙酸乙酯在盐溶液中的溶解度较低。短时洗涤并及时分液可减少损失。`,
        ],
      ],
      229
    )
  }

  // C17-1. Fixed positions refer to the carbon centers, so vertical
  // branches touch the C glyph and the hydrogens follow carbon valence.
  {
    const hues = ['jade', 'azure', 'iris', 'clay']
    const tones = [pine, blue, plum, brick]
    function chain(xs, y, site, branch, groups = [], rail = false) {
      return (
        (rail
          ? g(
              0,
              y,
              crisp(
                chip(xs[0] - 33, -16, xs.at(-1) - xs[0] + 66, 32, '#cdeee1', 4) +
                  r(xs[0] - 30, -13, xs.at(-1) - xs[0] + 60, 2, white)
              )
            )
          : '') +
        rep(xs.length, (j) => {
          const x = xs[j],
            first = j === 0,
            last = j === xs.length - 1
          const tone = groups[j] == null ? ink : tones[groups[j]]
          const cap = first ? 'H₃C' : last ? 'CH₃' : j === site ? 'CH' : 'CH₂'
          const end = j === site ? 22 : j === 0 ? 10 : 33
          return (
            (last ? '' : bond(x + end, y, xs[j + 1] - 10, y, 1, rail ? teal : ink, 4, 2.2)) +
            t(x + (first ? 6 : -6), y + 5, cap, tone, 16, first ? 'end' : 'start') +
            (j !== site
              ? ''
              : bond(x, y + 10 * branch, x, y + 39 * branch, 1, groups.length ? tones[groups.at(-1)] : ink) +
                t(x - 6, y + 5 + 50 * branch, 'CH₃', groups.length ? tones[groups.at(-1)] : ink, 16, 'start'))
          )
        })
      )
    }
    function main(i) {
      const names = ['端甲基', '亚甲基', '次甲基', '支链甲基']
      const marks = i === 1 ? [0, 1, null, 1, 0, 3] : i === 2 ? [0, 1, 2, 1, 0, 3] : []
      return (
        badge(180, 24, '3-甲基戊烷', 147) +
        chain([41, 109, 177, 245, 313], 85, 2, 1, marks) +
        (i === 1
          ? dash(177, 38, 177, 67, teal, 1.8) + p('M41 60V47H109V60M245 60V47H313V60', teal, 1.7)
          : '') +
        (i === 2
          ? rep(4, (j) => {
              const x = 48 + 88 * j
              return t(x, 174, names[j], tones[j], 14) + t(x, 203, [6, 4, 1, 3][j] + ' 个氢', tones[j], 14)
            })
          : t(
              180,
              191,
              i ? '交换两边的乙基，所有连接仍可对应' : '保持碳骨架不变，每次只把一个氢换成氯',
              edge,
              14
            ))
      )
    }
    fieldFigure(
      'C17-1',
      '同一个碳骨架上，哪些氢可以合并',
      '把一次取代看成将某个氢换成氯。只比较构造时，若两种替换得到相同的原子连接方式，就只算一种。',
      main,
      [
        ['找碳架'],
        [
          '比两端',
          '左右乙基能够互换。两个末端甲基等效，两个亚甲基也等效。支链甲基直接连在次甲基上，与末端甲基的环境不同。',
        ],
        [
          '合并计数',
          String.raw`四类氢分别为 6、4、1、3 个，总计 14 个。因而 $\ce{C6H14}$ 的这种骨架有四种一氯代物，只计构造异构。`,
        ],
      ],
      224
    )
    workFigure(
      'C17-1_0',
      '由碳的连接方式确定主链和编号',
      (i) => {
        const xs = [48, 134, 220, 306],
          y = 86
        return (
          badge(180, 23, i ? '连续相连的碳构成主链' : 'CH₃CH(CH₃)CH₂CH₃', 225) +
          chain(xs, y, 2, 1, i === 2 ? [0, 0, 0, 0, 3] : [], !!i) +
          (i === 2
            ? xs.map((x, k) => t(x, 51, 4 - k, pine, 14)).join('') +
              arrow(301, 134, 252, 134, brick, 2, 7) +
              t(180, 192, '2-甲基丁烷', pine, 16)
            : t(
                180,
                190,
                i ? '最长链有四个碳，从哪一端编号更合适？' : '原子连接关系不随书写方向而改变',
                edge,
                14
              ))
        )
      },
      [
        ['确定最长链', '横向连续四个碳。支链碳若也排入主链，就必须舍去右端甲基，不能得到更长的链。'],
        ['选择编号', '从图中右端向左编号，甲基在 2 位。若反向编号会得到较大的位次 3，故名称为 2-甲基丁烷。'],
      ],
      211
    )
    workFigure(
      'C17-1_1',
      '对照 2-甲基丁烷各个位置的氢',
      (i) => {
        return (
          chain(
            [47, 132, 217, 302],
            97,
            1,
            -1,
            i === 2 ? [0, 1, 2, 3, 0] : i ? [0, null, null, null, 0] : []
          ) +
          (i ? p('M47 76V46H115', teal, 1.8, 'none', '4 3') : '') +
          (i === 2
            ? rep(4, (j) => {
                const x = 48 + 88 * j
                return (
                  t(x, 144, ['等效甲基', '次甲基', '亚甲基', '右端甲基'][j], tones[j], 14) +
                  puck(x, 173, [6, 1, 2, 3][j], hues[j], 5, 12)
                )
              })
            : t(180, 159, i ? '两个甲基都与同一个次甲基相连' : '分别替换一个氢，碳架不变', edge, 14)) +
          t(180, 205, i === 2 ? '6 + 1 + 2 + 3 = 12　共四类氢' : '只计构造异构', pine, 14)
        )
      },
      [
        [
          '合并甲基',
          '左端和上方的甲基都与同一个次甲基相连，互换后连接不变。右端甲基连着亚甲基，要另算一类。',
        ],
        [
          '核对十二个氢',
          '再加上次甲基、亚甲基各一类。四个颜色分别表示四类氢，球数为每类的氢数。共有四种一氯代物。',
        ],
      ],
      221
    )
    function tetra(x, y, k = 0) {
      return g(
        x,
        y,
        rep(4, (j) => {
          const th = 90 * j,
            substituted = j === 0 && k
          const name = substituted ? 'CH₂Cl' : j === 2 ? 'H₃C' : 'CH₃'
          const [u, v] = xy(0, 0, 56, th)
          return (
            bond(...xy(0, 0, 11, th), ...xy(0, 0, 44, th), 1, substituted ? brick : ink, 4, 2.1) +
            t(
              u + (j === 2 ? 6 : -6),
              v + 5,
              name,
              substituted ? brick : k ? pine : ink,
              16,
              j === 2 ? 'end' : 'start'
            )
          )
        }) + species(0, 0, 'C', k ? blue : ink, 17)
      )
    }
    workFigure(
      'C17-1_2',
      '烷烃的燃烧比例与一种一氯代物',
      (i) => {
        if (i === 2)
          return (
            tetra(142, 103) +
            badge(297, 57, '四个甲基', 101) +
            t(297, 89, '可互换', teal, 14) +
            arrow(217, 136, 157, 110, blue, 2) +
            t(252, 158, '中心碳不连氢', blue, 14) +
            t(180, 204, '新戊烷　只有一个碳直接连接四个碳', pine, 14)
          )
        return (
          badge(180, 26, '烷烃完全燃烧', 164) +
          rep(2, (j) => {
            const y = 74 + j * 59
            return (
              t(18, y + 5, j ? '水' : '二氧化碳', ink, 14, 'start') +
              puck(174, y, j ? 6 : 5, j ? 'azure' : 'slate', 10, 26) +
              t(301, y + 5, i ? (j ? 'n + 1 = 6' : 'n = 5') : j ? '6 mol' : '5 mol', edge, 15)
            )
          }) +
          t(180, 175, i ? '每摩尔烷烃生成的两种产物相差 1 mol' : '每颗球表示 1 mol 相应的产物', edge, 14) +
          t(180, 205, i ? '分子式  C₅H₁₂' : '另知该烷烃只有一种一氯代物', pine, 14)
        )
      },
      [
        [
          '先求分子式',
          String.raw`$\ce{C_nH_{2n+2}}$ 完全燃烧，二氧化碳与水的物质的量之比为 $n:(n+1)=5:6$，解得 $n=5$。`,
        ],
        [
          '再用对称性',
          '戊烷的三种骨架中，只有新戊烷的十二个氢都等效。图只示连接关系，实际四个甲基围绕中心碳呈四面体分布。',
        ],
      ],
      221
    )
    const frames = [
      [
        [31, 41],
        [71, 18],
        [111, 41],
        [151, 18],
        [191, 41],
      ],
      [
        [31, 103],
        [84, 103],
        [137, 103],
        [190, 103],
        [84, 69],
      ],
      [
        [42, 189],
        [111, 144],
        [181, 189],
        [111, 214],
        [111, 183],
      ],
    ]
    function paths(i) {
      if (!i)
        return (
          badge(180, 25, 'C₅H₁₂　→　C₅H₁₁Cl', 204) +
          puck(180, 71, 5, 'slate', 13, 47) +
          t(180, 114, '先给五个碳安排全部可能的连接方式', edge, 14) +
          arrow(180, 132, 180, 168, teal, 2) +
          t(180, 197, '每种碳架上各换一个氢', ink, 15)
        )
      const equivalent = [
        [0, 1, 2, 1, 0],
        [0, 1, 2, 3, 0],
        [0, 0, 0, 0, null],
      ]
      return (
        frames
          .map((points, k) => {
            const lines =
              k === 2
                ? [
                    [0, 4],
                    [1, 4],
                    [2, 4],
                    [3, 4],
                  ]
                : k === 1
                  ? [
                      [0, 1],
                      [1, 2],
                      [2, 3],
                      [1, 4],
                    ]
                  : [
                      [0, 1],
                      [1, 2],
                      [2, 3],
                      [3, 4],
                    ]
            const y = [31, 89, 177][k]
            return (
              lines.map(([a, b]) => l(...points[a], ...points[b], edge, 2.3)).join('') +
              points
                .map(([x, v], j) => {
                  const index = equivalent[k][j]
                  return i === 1
                    ? ball(x, v, 9, 'slate')
                    : panel(x - 11, v - 11, 22, 22, hues[index] || 'slate') +
                        label(x, v + 5, index === null ? '×' : index + 1, ink, 13)
                })
                .join('') +
              t(274, y, ['正戊烷', '2-甲基丁烷', '新戊烷'][k], ink, 14) +
              t(274, y + 24, i === 1 ? '最长链 ' + (5 - k) + ' 个碳' : [3, 4, 1][k] + ' 类氢', teal, 14)
            )
          })
          .join('') +
        t(180, 249, i === 1 ? '先按最长链缩短的顺序列骨架' : '同一碳架内同号等效，× 表示该碳无氢', edge, 13)
      )
    }
    workFigure(
      'C17-1_3',
      '五个碳的不同连接方式与一氯代物',
      (i) => {
        if (i !== 3) return paths(i)
        return (
          badge(180, 28, '氯换回氢，可识别原来的骨架', 248) +
          rep(3, (j) => {
            const y = 74 + 54 * j,
              n = [3, 4, 1][j]
            return (
              t(20, y + 5, ['正戊烷', '2-甲基丁烷', '新戊烷'][j], ink, 14, 'start') +
              arrow(116, y, 169, y, teal, 2, 7) +
              rep(n, (k) => panel(185 + 32 * k, y - 12, 24, 24, hues[k])) +
              t(332, y + 5, n, ink, 15)
            )
          }) +
          t(180, 238, '不同骨架的产物不重复　3 + 4 + 1 = 8', pine, 14)
        )
      },
      [
        [
          '排碳架',
          '球表示碳原子，不画氢。最长链为五、四、三个碳时各有一种骨架。最后一种的中心碳连接四个末端碳。',
        ],
        [
          '合并等效位置',
          '正戊烷有末端、相邻内侧和中央三类位置。支链骨架有四类氢。新戊烷的四个甲基等效，只有一类氢。',
        ],
        [
          '检查重复',
          '一氯取代不改变碳骨架。若两种一氯代物构造相同，氯换回氢后也必为相同骨架，因此三类计数可以直接相加。',
        ],
      ],
      264
    )
    workFigure(
      'C17-1_4',
      '在新戊烷中依次替换两个氢',
      (i) => {
        if (i === 2)
          return (
            rep(2, (j) => {
              const y = 66 + j * 93
              return (
                t(180, y, ['(CH₃)₃C—CHCl₂', '(CH₃)₂C(CH₂Cl)₂'][j], ink, 17) +
                badge(
                  180,
                  y + 32,
                  j ? '两个氯在不同碳上' : '两个氯在同一碳上',
                  182,
                  j ? pine : brick,
                  j ? fog : warm
                )
              )
            }) +
            dash(23, 118, 337, 118, line, 1.7) +
            t(180, 224, '只计构造，共两种', ink, 15)
          )
        return (
          badge(180, 22, i ? '固定第一次取代的位置' : '新戊烷　四个甲基等效', 204) +
          tetra(178, 108, i) +
          t(180, 199, i ? '另三个甲基仍可互换' : '图示连接关系，实际中心碳是四面体构型', edge, 13) +
          t(180, 225, i ? '第二个氯还可以替换哪一类氢？' : '只计构造异构', pine, 14)
        )
      },
      [
        [
          '固定一个氯',
          String.raw`把一个甲基变成 $\ce{\bond{-}CH2Cl}$。该碳上还剩两个氢，另外三个甲基仍然等效。`,
        ],
        [
          '比较第二次取代',
          '第二个氯可以仍在同一个碳上，也可以在另外三个等效甲基中的任一个上。两种情况不能互相转换，共两种构造。',
        ],
      ],
      241
    )
  }

  // C17-2. In a cleavage plate the two carbonyl carbons keep their
  // substituents; the corresponding alkene uses the same coordinates.
  {
    function bridge(y, groups, cut = false, marked = false) {
      return (
        rep(2, (k) => {
          const x = k ? 239 : 121,
            d = k ? 1 : -1
          return (
            tracer(x, y, 'C', k ? 'azure' : 'jade') +
            rep(2, (j) => {
              const s = j ? 1 : -1
              return (
                bond(x + 6 * d, y + 8 * s, x + 24 * d, y + 31 * s) +
                t(
                  x + 29 * d,
                  y + 33 * s + 5,
                  groups[2 * k + j],
                  marked && k ? brick : ink,
                  16,
                  d > 0 ? 'start' : 'end'
                )
              )
            }) +
            (cut
              ? bond(x - d * 10, y, x - d * 32, y, 2, brick, 5) + species(x - d * 44, y, 'O', brick, 16)
              : '')
          )
        }) + (cut ? dash(180, y - 32, 180, y + 32, gray, 1.35) : bond(131, y, 229, y, 2, teal, 6, 2.25))
      )
    }
    function hydrogenations(i) {
      if (i === 2)
        return (
          badge(180, 22, '按题设断裂到羰基', 195) +
          bridge(78, ['H', 'H', 'CH₃', 'H'], true) +
          arrow(180, 120, 180, 142, teal, 1.7) +
          t(180, 169, 'CH₂=CH—CH₃', ink, 18) +
          t(180, 202, '逆推时去掉两个羰基氧，连接原来的两个碳', edge, 13)
        )
      return (
        badge(180, 23, i ? '乙炔完全加氢' : '乙烯完全加氢', 173) +
        rep(2, (j) => {
          const d = j ? 1 : -1,
            x = 180 + d * 37
          return (
            species(x, 77, 'C', ink, 17) +
            rep(i ? 1 : 2, (k) => {
              const u = x + d * (i ? 39 : 25),
                v = 77 + (i ? 0 : k ? 26 : -26)
              return (
                bond(x + d * 7, 77 + (i ? 0 : k ? 8 : -8), u - d * 9, v + (i ? 0 : k ? -7 : 7)) +
                species(u, v, 'H', ink, 15)
              )
            })
          )
        }) +
        bond(153, 77, 207, 77, i ? 3 : 2, teal, 6, 2.2) +
        arrow(180, 104, 180, 147, teal, 1.9) +
        rep(i ? 2 : 1, (j) => {
          const x = 211 + j * 38
          return ball(x - 6, 126, 7, 'azure') + ball(x + 6, 126, 7, 'azure')
        }) +
        t(158, 131, i ? '加 2 个 H₂' : '加 1 个 H₂', blue, 14, 'end') +
        t(180, 172, 'H₃C—CH₃', ink, 17) +
        t(180, 205, i ? '三键降为单键，两端各增加两个氢' : '双键降为单键，两端各增加一个氢', edge, 14)
      )
    }
    fieldFigure(
      'C17-2',
      '看清多重键，追踪两端的碳',
      '双键中有一个 π 键。完全加氢时碳骨架保留，每个双键碳各接入一个氢原子。',
      hydrogenations,
      [
        ['双键加氢'],
        [
          '三键加氢',
          String.raw`三键中有两个 π 键。完全加氢时，每摩尔碳碳三键要消耗 $2\,\mathrm{mol}$ 氢气。`,
        ],
        [
          '断键逆推',
          String.raw`若断裂只得到甲醛和乙醛，按图去掉羰基氧，再把原羰基碳用双键连接。其余基团都保留，复原为丙烯 $\ce{CH2=CHCH3}$。`,
        ],
      ],
      222
    )
    workFigure(
      'C17-2_0',
      '比较烯烃双键两端各自相连的基团',
      (i) => {
        if (!i)
          return (
            badge(180, 26, '逐端比较双键上的四个位置', 251) +
            bridge(103, ['甲', '乙', '丙', '丁']) +
            t(180, 178, '甲、乙、丙、丁表示位置，可以连接相同基团', edge, 13) +
            t(180, 207, '只判断能否形成顺反异构', pine, 14)
          )
        if (i === 1)
          return (
            badge(180, 26, '先找可排除的局部结构', 206) +
            bridge(104, ['H', 'H', 'CH₂CH₃', 'H']) +
            p('M65 68H49V138H65', brick, 1.7, 'none', '4 3') +
            t(180, 181, '左端两个基团相同', brick, 15) +
            t(180, 212, '只要有一端不符合，就不能形成顺反异构', edge, 13)
          )
        return (
          bridge(50, ['H₃C', 'H', 'CH₃', 'H']) +
          bridge(156, ['H₃C', 'H', 'H', 'CH₃']) +
          dash(18, 103, 342, 103, line, 1.6) +
          badge(180, 29, '顺式', 70) +
          badge(180, 134, '反式', 70, blue, ice) +
          t(180, 220, '2-丁烯，两端各接一个氢和一个甲基', pine, 14)
        )
      },
      [
        [
          '看一端即可排除',
          '例如 1-丁烯的末端双键碳连着两个氢，不能形成顺反异构。有一端连两个甲基时也是如此。',
        ],
        [
          '两端都合格',
          '2-丁烯的每个双键碳都连着两个不同的基团。图中两个甲基分别在双键的同侧和异侧，构成顺、反两种构型。',
        ],
      ],
      235
    )
    workFigure(
      'C17-2_1',
      '同一碳架上既有双键又有三键',
      (i) => {
        if (i === 2)
          return (
            badge(180, 26, '每个原料分子接入三个 H₂', 230) +
            rep(3, (j) => {
              const x = 92 + 88 * j
              return ball(x - 9, 69, 10, 'azure') + ball(x + 9, 69, 10, 'azure')
            }) +
            arrow(180, 88, 180, 126, teal, 1.9) +
            t(180, 152, 'CH₃—CH₂—CH₂—CH₃', ink, 17) +
            t(180, 196, '0.20 mol × 3 = 0.60 mol', pine, 16)
          )
        return (
          badge(180, 29, '链状烃　0.20 mol', 175) +
          rep(4, (j) => {
            const x = 50 + 87 * j
            return (
              t(x, 99, ['H₂C', 'CH', 'C', 'CH'][j], ink, 17) +
              (j < 3
                ? bond(
                    x + (j === 2 ? 10 : 19),
                    93,
                    x + (j === 1 ? 77 : 69),
                    93,
                    [2, 1, 3][j],
                    i && j !== 1 ? teal : ink,
                    5,
                    2.1
                  )
                : '')
            )
          }) +
          (i
            ? rep(2, (j) => {
                const x = 94 + j * 174
                return (
                  arrow(x, 110, x, 144, teal, 1.9) +
                  badge(x, 166, j ? '三键　2 个 H₂' : '双键　1 个 H₂', 145, j ? blue : pine, j ? ice : fog)
                )
              })
            : t(180, 154, '完全加氢后，碳碳键都变成单键', edge, 14)) +
          t(180, 205, i ? '两种多重键的需氢量应当相加' : '保持四碳骨架不变', pine, 14)
        )
      },
      [
        [
          '分别数键',
          '左侧双键打开一个 π 键，右侧三键打开两个 π 键，中央单键不变。每打开一个 π 键需要一个氢分子。',
        ],
        [
          '乘试样的量',
          String.raw`总计每摩尔需三个摩尔氢气。原烃加氢后得到丁烷，$n(\ce{H2})=0.20\times3=0.60\,\mathrm{mol}$。`,
        ],
      ],
      221
    )
    function gasMix(i) {
      if (!i)
        return (
          consoleFace(19, 16, 320, 90, 'slate', paper) +
          rep(2, (k) => {
            const x = k ? 254 : 105
            return t(x, 48, k ? '乙炔' : '乙烯', ink, 14) + t(x, 80, k ? 'HC≡CH' : 'H₂C=CH₂', ink, 17)
          }) +
          split(180, 30, 63) +
          t(180, 137, '混合气共 0.30 mol', ink, 16) +
          t(180, 179, '完全加氢共消耗 0.42 mol H₂', teal, 15)
        )
      const total = i === 1 ? 0.42 : 0.3,
        a = i === 1 ? 0.3 : 0.18,
        x = 29,
        w = 302,
        n = (w * a) / total
      return (
        badge(180, 26, i === 1 ? '比较加氢量' : '还原混合气组成', 190) +
        t(180, 65, i === 1 ? '总耗氢量 0.42 mol' : '原混合气 0.30 mol', ink, 15) +
        crisp(r(x, 83, n, 29, teal) + r(x + n, 83, w - n, 29, plum) + r(x + 1, 84, w - 2, 2, mint)) +
        t(x + n / 2, 103, i === 1 ? '0.30 mol' : '0.18 mol', ivory, 14) +
        t(x + (n + w) / 2, 103, '0.12 mol', ivory, 14) +
        t(x + n / 2, 140, i === 1 ? '全按乙烯算' : '乙烯', pine, 14) +
        t(x + (n + w) / 2, 140, i === 1 ? '多耗氢' : '乙炔', plum, 14) +
        t(180, 189, i === 1 ? '每摩尔乙炔比乙烯多消耗 1 mol H₂' : '乙炔占 0.12 ÷ 0.30 × 100% = 40%', ink, 14)
      )
    }
    workFigure(
      'C17-2_2',
      '由额外的需氢量判断混合气组成',
      gasMix,
      [
        [
          '假设全是乙烯',
          String.raw`若全是乙烯，只要 $0.30\,\mathrm{mol}$ 氢气。实际多消耗的 $0.12\,\mathrm{mol}$ 来自乙炔比乙烯多出的一个 π 键。`,
        ],
        [
          '还原物质的量',
          String.raw`每摩尔乙炔多耗一摩尔氢气，所以乙炔有 $0.12\,\mathrm{mol}$。分母是混合气的总量 $0.30\,\mathrm{mol}$，乙炔占 $40\%$。`,
        ],
      ],
      211
    )
    workFigure(
      'C17-2_3',
      '从乙醛和丙酮保留下来的基团复原烯烃',
      (i) => {
        if (i === 3)
          return (
            badge(180, 22, '完全加氢，保留原有碳架', 218) +
            t(40, 99, 'H₃C', ink, 16) +
            bond(61, 93, 97, 93) +
            t(117, 99, 'CH₂', ink, 16) +
            bond(137, 93, 204, 93) +
            t(223, 99, 'CH', ink, 16) +
            bond(241, 93, 295, 93) +
            t(315, 99, 'CH₃', ink, 16) +
            bond(217, 104, 217, 132, 1, brick) +
            t(211, 153, 'CH₃', brick, 16, 'start') +
            [47, 108, 217, 306].map((x, k) => t(x, 65, 4 - k, teal, 14)).join('') +
            t(180, 202, '最长链四个碳，名称为 2-甲基丁烷', pine, 14)
          )
        return (
          badge(180, 26, i ? '将原来的两个羰基碳用双键相连' : '单烯烃断裂，产物物质的量相等', 271) +
          bridge(105, ['H₃C', 'H', 'CH₃', 'CH₃'], !i, i === 2) +
          (i === 2 ? p('M307 69H325V141H307', brick, 1.7, 'none', '4 3') : '') +
          (!i
            ? t(107, 177, '乙醛', teal, 15) + t(252, 177, '丙酮', teal, 15)
            : t(180, 177, i === 1 ? 'CH₃CH=C(CH₃)₂' : '右端两个甲基相同', i === 1 ? ink : brick, 16)) +
          t(
            180,
            208,
            ['每个羰基碳都来自原来的双键', '核对总碳数　2 + 3 = 5', '这条双键不能形成顺反异构'][i],
            edge,
            14
          )
        )
      },
      [
        [
          '复原连接',
          String.raw`乙醛提供带氢和甲基的碳，丙酮提供连接两个甲基的碳。彩色方格跟踪这两个碳。移去两个羰基氧后拼得 $\ce{CH3CH=C(CH3)2}$。`,
        ],
        ['辨析构型', '右端两个基团完全相同。即使左端接着两个不同的基团，整条双键仍不满足顺反异构条件。'],
        ['加氢命名', '两个双键碳各接一个氢。取四碳主链，从离支链近的一端开始编号，甲基在 2 位。'],
      ],
      225
    )
    workFigure(
      'C17-2_4',
      '双键断裂后只得到一个二醛分子',
      (i) => {
        if (!i)
          return (
            badge(180, 24, '原烃只有一处碳碳双键', 220) +
            t(180, 70, '1 mol 原烃', ink, 16) +
            arrow(180, 85, 180, 126, teal, 2) +
            t(200, 109, '按题设断裂', edge, 14, 'start') +
            t(180, 153, '1 mol  OHC—(CH₂)₄—CHO', ink, 17) +
            t(180, 193, '只有这一种产物，物质的量未改变', edge, 14)
          )
        if (i === 1)
          return (
            t(180, 24, '把六个碳按连接顺序排开', ink, 14) +
            rep(2, (j) => {
              const x = 54 + 252 * j
              return (
                tracer(x, 94) +
                bond(x, 84, x, 61, 2, brick, 5) +
                species(x, 51, 'O', brick, 16) +
                bond(x, 103, x, 125) +
                species(x, 136, 'H', ink, 16)
              )
            }) +
            bond(64, 94, 113, 94) +
            t(180, 100, 'CH₂CH₂CH₂CH₂', ink, 16) +
            bond(247, 94, 296, 94) +
            t(180, 187, '两个羰基碳是同一条链的两端', edge, 14)
          )
        return (
          ring(180, 108, 64, [4], ink, teal, 0) +
          polygon(180, 108, 64, 6, 0)
            .map(([x, y], k) => ball(x, y, k > 3 ? 9 : 7, k > 3 ? 'jade' : 'slate'))
            .join('') +
          t(180, 27, '接回双键', teal, 14) +
          t(180, 113, '六元环', edge, 14) +
          t(180, 201, '环己烯断开一处双键后仍是一个分子', pine, 14)
        )
      },
      [
        [
          '找两端',
          '两端的醛基都由原双键碳形成。它们之间仍有四个亚甲基相连，说明两个双键碳之间还存在另一条碳链。',
        ],
        [
          '闭合碳架',
          '移去两个羰基氧，将两端碳以双键相连。绿色球标出这两个碳，六个碳恰好合成一个环。若是链状单烯烃，断裂会分成两个分子。',
        ],
      ],
      217
    )
  }

  // C17-3. A ring position is one-based in the captions. Molecular
  // coordinates run clockwise from the first substituent.
  {
    function benzene(x, y, radius, label, start = 0, color = ink) {
      return (
        ring(x, y, radius, [0, 2, 4], ink, ink, start) +
        bond(x + radius, y, x + radius + 23, y) +
        t(x + radius + 28, y + 5, label, color, 16, 'start')
      )
    }
    function ethyl(i) {
      if (i === 2)
        return (
          rep(2, (k) => {
            const y = 50 + 87 * k
            return (
              benzene(77, y, 32, k ? 'COOH' : 'CH₂CH₃', 0, k ? teal : ink) +
              t(224, y + 5, k ? '羧基碳' : '苄位碳', k ? teal : blue, 14, 'start')
            )
          }) +
          arrow(144, 71, 144, 113, teal, 2) +
          t(162, 99, '充分氧化', teal, 14, 'start') +
          t(180, 211, '仅保留含苯环的主要有机产物', edge, 14)
        )
      return (
        badge(180, 24, '乙苯　C₆H₅CH₂CH₃', 184) +
        ring(83, 112, 51, [0, 2, 4], ink, ink, 0) +
        bond(134, 112, 202, 112) +
        (i ? tracer(212, 112) : species(212, 112, 'C', ink, 17)) +
        bond(222, 112, 273, 112) +
        t(279, 117, 'CH₃', ink, 17, 'start') +
        rep(2, (k) => {
          const s = k ? 1 : -1
          return (
            bond(212, 112 + s * 11, 212, 112 + s * 35, 1, i ? teal : ink) +
            species(212, 112 + s * 46, 'H', i ? teal : ink, 16)
          )
        }) +
        (i ? arrow(276, 62, 227, 102, teal, 1.8) + t(283, 55, '苄位', teal, 14) : '') +
        t(180, 203, i ? '苄位碳直接连接两个氢' : '先找与苯环直接相连的侧链碳', edge, 14)
      )
    }
    fieldFigure(
      'C17-3',
      '烷基苯氧化时，跟踪紧邻苯环的碳',
      '乙苯的两个侧链碳并不等价。把与苯环直接相连的那个碳叫作苄位碳。',
      ethyl,
      [
        ['找侧链'],
        [
          '看苄位氢',
          '方格圈出的碳上有两个氢。判断普通烷基苯能否按常规侧链氧化规律反应，要检查苄位是否有氢。',
        ],
        [
          '追踪羧基',
          String.raw`足量酸性 $\ce{KMnO4}$ 充分氧化时，苄位碳成为羧基碳。乙苯的含环产物为 $\ce{C6H5COOH}$，末端碳不留在苯甲酸中。`,
        ],
      ],
      226
    )
    workFigure(
      'C17-3_0',
      '同一甲苯在两种条件下发生一溴取代',
      (i) => {
        return (
          badge(180, 22, '一份甲苯分别按甲、乙条件比较', 259) +
          rep(2, (k) => {
            const y = 78 + 89 * k,
              x = 112
            const active = i > k
            return (
              badge(22, y + 5, k ? '乙' : '甲', 31, k ? blue : pine, k ? ice : fog) +
              ring(x, y, 33, [0, 2, 4], ink, ink, 0) +
              bond(x + 33, y, x + 51, y) +
              t(x + 57, y + 5, !k && active ? 'CH₂Br' : 'CH₃', !k && active ? brick : ink, 16, 'start') +
              (k && active
                ? bond(x - 33, y, x - 48, y, 1, brick) + t(x - 52, y + 5, 'Br', brick, 15, 'end')
                : '') +
              consoleFace(241, y - 30, 109, 60, k ? 'azure' : 'ochre', paper) +
              t(295, y - 4, k ? 'Br₂、铁粉' : 'Br₂、光照', ink, 14) +
              t(295, y + 17, active ? (k ? '环上取代' : '侧链取代') : '位置待定', active ? teal : edge, 13)
            )
          }) +
          t(180, 223, i === 2 ? '乙画出一种环上取代产物，省略 HBr' : '两组条件彼此独立', edge, 13)
        )
      },
      [
        [
          '先看光照',
          String.raw`甲在光照下主要发生侧链上的取代，甲基中的一个氢被溴原子替换，得到 $\ce{C6H5CH2Br}$。`,
        ],
        [
          '再看铁粉',
          '乙的铁粉和溴形成催化体系，主要发生环上取代。图中以对位产物为例，不能据此认定只生成对位产物。',
        ],
      ],
      238
    )
    workFigure(
      'C17-3_1',
      '四种烷基苯的苄位环境',
      (i) => {
        if (i === 2)
          return (
            badge(180, 24, '叔丁基苯', 122) +
            ring(81, 114, 48, [0, 2, 4], ink, ink, 0) +
            bond(129, 114, 199, 114) +
            tracer(210, 114, 'C', 'clay') +
            bond(220, 114, 266, 114) +
            t(272, 119, 'CH₃', ink, 16, 'start') +
            rep(2, (k) => {
              const s = k ? 1 : -1
              return (
                bond(210, 114 + s * 11, 210, 114 + s * 42) + t(204, 119 + s * 54, 'CH₃', ink, 16, 'start')
              )
            }) +
            t(180, 209, '苄位碳的四个价键都已接碳，不能再接氢', brick, 14)
          )
        return (
          badge(180, 23, i ? '只数与环直接相连的碳上的氢' : '酸性 KMnO₄　常规加热氧化', 233) +
          rep(4, (k) => {
            const x = k % 2 ? 209 : 36,
              y = k < 2 ? 68 : 159
            return (
              ring(x, y, 24, [0, 2, 4], ink, ink, 0) +
              bond(x + 24, y, x + 42, y) +
              t(x + 46, y + 5, ['CH₃', 'CH₂CH₃', 'CH(CH₃)₂', 'C(CH₃)₃'][k], ink, 15, 'start') +
              (i ? t(x + 52, y + 39, '苄位氢  ' + (3 - k) + ' 个', k === 3 ? brick : teal, 14) : '')
            )
          }) +
          split(180, 44, 163) +
          dash(14, 122, 346, 122, line, 1.5)
        )
      },
      [
        ['从邻碳数氢', '先在每个分子中定位与苯环相连的侧链碳，再用四减去这个碳直接连接的碳原子数。'],
        [
          '看规则边界',
          '叔丁基苯中的苄位碳不带氢，不能按上述常规规律氧化成苯甲酸。周围甲基上的氢并不在苄位。',
        ],
      ],
      225
    )
    // The two planar fragments share the ring–vinyl bond, drawn along x.
    // Tilt the olefin plane about that actual rotation axis, then flatten it.
    function styrene(i) {
      if (!i)
        return (
          badge(180, 25, '苯乙烯  C₆H₅CH=CH₂', 201) +
          benzene(92, 106, 52, 'CH=CH₂') +
          t(180, 192, '只问最多可以共面，不预设单键的转角', edge, 14)
        )
      const flat = i === 2,
        x = 103,
        y = 112,
        R = 46
      const side = ([u, v]) => [u + (flat ? 0 : 0.35 * v), y + v * (flat ? 1 : 0.61)]
      const common = [x + R, y],
        c1 = side([210, 0]),
        c2 = side([240, -52])
      const h1 = side([228, 31]),
        h2 = side([275, -52]),
        h3 = side([222, -83])
      const site = (a, hue = 'slate', rad = 8) => ball(...a, rad, hue)
      const C = polygon(x, y, R, 6, 0)
      return (
        f('M19 22H165L228 75V160L165 200H19Z', '#d8efec') +
        tint(
          flat ? 0.45 : 0.65,
          f(
            'M' +
              [
                [145, -97],
                [290, -97],
                [290, 48],
                [145, 48],
              ]
                .map((c) => side(c).join(' '))
                .join('L') +
              'Z',
            '#ffe0b4'
          )
        ) +
        skeleton(C, [0, 2, 4], edge, 5, 2.2) +
        rep(6, (k) => {
          const end = xy(x, y, 75, 60 * k)
          return (
            (k ? bond(...C[k], ...end) + site(end, 'azure', 6) : '') + site(C[k], k ? 'slate' : 'jade', 9)
          )
        }) +
        bond(...common, ...c1, 1, teal, 4, 3) +
        bond(...c1, ...c2, 2, ink, 5, 2.2) +
        bond(...c1, ...h1) +
        bond(...c2, ...h2) +
        bond(...c2, ...h3) +
        site(common, 'jade', 9) +
        site(c1, 'jade', 9) +
        site(c2, 'slate', 9) +
        site(h1, 'azure', 6) +
        site(h2, 'azure', 6) +
        site(h3, 'azure', 6) +
        t(103, 118, '苯环', ink, 15) +
        t(282, 184, '蓝球为氢', blue, 13) +
        t(180, 221, flat ? '8 个碳、8 个氢可以同时共面' : '两个平面共用绿色两碳之间的单键', pine, 14)
      )
    }
    workFigure(
      'C17-3_2',
      '苯乙烯中两个平面能否重合',
      styrene,
      [
        [
          '找公共单键',
          '绿色球和灰色球都表示碳，蓝色球表示氢。苯环所在平面有十二个原子，双键所在平面有六个原子，两个绿色碳属于两个平面。',
        ],
        [
          '调整两面夹角',
          String.raw`绕公共单键转动可使两个平面重合。扣除重复的两个碳，共 $12+6-2=16$ 个原子。题目问能达到的最大值。`,
        ],
      ],
      237
    )
    function para(i) {
      const x = 173,
        y = 111,
        R = 55
      const labels = i === 0 ? ['COOH', 'HOOC'] : i === 1 ? ['烷基', '烷基'] : ['CH₂CH₃', 'H₃C']
      const done = i === 3
      return (
        badge(180, 23, !i ? 'C₉H₁₂ 的氧化产物' : i === 1 ? '环外有三个碳' : '一个甲基和一个乙基', 213) +
        ring(x, y, R, [0, 2, 4], ink, ink, 0) +
        rep(2, (k) => {
          const d = k ? -1 : 1
          return (
            bond(x + d * R, y, x + d * 78, y) +
            t(x + d * 84, y + 5, labels[k], k ? blue : teal, 16, k ? 'end' : 'start')
          )
        }) +
        (done
          ? rep(6, (j) => {
              const [u, v] = xy(x, y, 36, j * 60 + 180)
              const [a, b] = xy(x, y, 78, j * 60 + 180)
              const color = j === 1 || j === 5 ? blue : plum
              return (
                t(u, v + 5, j + 1, edge, 13) +
                (j % 3
                  ? bond(...xy(x, y, R, j * 60 + 180), ...xy(x, y, 66, j * 60 + 180), 1, color) +
                    label(a, b + 5, 'H', color, 14)
                  : '')
              )
            })
          : '') +
        t(
          180,
          210,
          [
            '两个羧基呈对位',
            '氧化后的位置关系保持不变',
            '甲基与乙基不能作为等效的取代基',
            '2、6 位等效，3、5 位等效',
          ][i],
          edge,
          14
        ) +
        (done ? t(180, 234, '共两种环上一氯代物', pine, 15) : '')
      )
    }
    workFigure(
      'C17-3_3',
      '由氧化产物的位置追踪两条烷基侧链',
      para,
      [
        [
          '定位与分配碳',
          '两个羧基说明原来有两条可以氧化的侧链，且二者处于对位。扣除六个环碳，余下三个碳只能分成一个和两个。',
        ],
        [
          '复原侧链',
          String.raw`原烃为对位的 $\ce{CH3C6H4CH2CH3}$。甲基与乙基的结构不同，不能把它们当成等效的取代基。`,
        ],
        [
          '比较环氢',
          '以甲基为 1 位，乙基为 4 位。沿两个取代基所在直线翻转，2、6 位互换，3、5 位互换，但前后两组不能相互替换。',
        ],
      ],
      249
    )
    function xylenes(i) {
      if (i === 1)
        return (
          rep(2, (j) => {
            const x = 86 + 184 * j,
              y = 103,
              a = j ? 2 : 4
            return (
              ring(x, y, 42, [0, 2, 4]) +
              rep(6, (k) => {
                const th = -90 + k * 60,
                  occupied = k === 0 || k + 1 === a
                const [u, v] = xy(x, y, 64, th)
                const h = !j || k === 2 || k === 5 ? blue : plum
                return (
                  bond(...xy(x, y, 42, th), ...xy(x, y, 53, th), 1, occupied ? ink : h) +
                  t(u, v + 5, occupied ? 'CH₃' : 'H', occupied ? ink : h, 14)
                )
              }) +
              t(x, 208, j ? '邻位　两类环氢' : '对位　一类环氢', edge, 14)
            )
          }) + split(178, 26, 163)
        )
      const x = i ? 163 : 113,
        y = 114,
        R = 54
      return (
        ring(x, y, R, [0, 2, 4]) +
        rep(6, (k) => {
          const th = -90 + k * 60,
            [a, b] = xy(x, y, 35, th),
            [u, v] = xy(x, y, 79, th)
          const c = k === 1 ? blue : k === 4 ? plum : teal
          const mark = k === 0 || (i === 2 && k === 2)
          return (
            t(a, b + 5, k + 1, edge, 14) +
            (mark || i
              ? bond(...xy(x, y, R, th), ...xy(x, y, 69, th), 1, mark ? ink : c) +
                t(u, v + 5, mark ? 'CH₃' : 'H', mark ? ink : c, 16)
              : '')
          )
        }) +
        (!i
          ? consoleFace(192, 76, 153, 75, 'ochre', paper) +
            t(268, 105, '另一甲基', ink, 15) +
            t(268, 130, '连接位置待定', edge, 14)
          : '') +
        t(180, 221, i ? '2 位、5 位各成一类，4、6 位等效' : '一氯代物　A 有 3 种，B 有 2 种', pine, 14)
      )
    }
    workFigure(
      'C17-3_4',
      '由环上取代的种数辨别二甲苯',
      xylenes,
      [
        [
          '先排除两种',
          '对二甲苯的四个环氢都等效。邻二甲苯中，紧邻甲基的两个环氢是一类，另外两个环氢是另一类，所以 B 为邻二甲苯。',
        ],
        ['核准最小位次', 'A 只有取间位结构才有三类环氢。一个甲基在 1 位时，另一甲基按较小位次取 3 位。'],
      ],
      237
    )
  }

  // C18-1. The displayed carbon skeleton stays fixed between routes.
  // Explicit vertical C-H bonds tell which hydrogen may leave.
  {
    function alkyl(i, y = 78, plain = false) {
      const target = i === 1 ? 0 : i === 2 ? 2 : -1
      return rep(4, (k) => {
        const x = 78 + 68 * k,
          here = k === 1,
          chosen = k === target
        return (
          (plain || (!here && !chosen)
            ? species(x, y, 'C', ink, 17)
            : tracer(x, y, 'C', here ? 'jade' : 'azure')) +
          (k < 3
            ? bond(x + 11, y, x + 57, y, 1, (i === 1 && k === 0) || (i === 2 && k === 1) ? blue : ink)
            : '') +
          rep(2, (j) => {
            const d = j ? 1 : -1,
              br = here && j
            const hue = plain ? ink : br || (chosen && !j) ? brick : ink
            return (
              bond(x, y + d * 12, x, y + d * 34, 1, hue) +
              species(x, y + d * 46, br ? 'Br' : 'H', hue, 15) +
              (!plain && i && (br || (chosen && !j))
                ? l(x - 6, y + 26 * d + 3, x + 6, y + 26 * d - 3, brick, 2.2)
                : '')
            )
          }) +
          (k === 0 || k === 3
            ? bond(x + (k ? 10 : -10), y, x + (k ? 32 : -32), y) +
              species(x + (k ? 44 : -44), y, 'H', ink, 15)
            : '')
        )
      })
    }
    function butenes(i, y) {
      const groups =
        i === 1
          ? ['H₂C', 'CH', 'CH₂', 'CH₃']
          : i === 2
            ? ['H₃C', 'CH', 'CH', 'CH₃']
            : ['H₃C', 'CH', 'CH₂', 'CH₃']
      return rep(4, (k) => {
        const x = 78 + k * 68,
          db = i < 3 && k + 1 === i
        return (
          species(x, y, groups[k], ink, 16) +
          (k < 3 ? bond(x + 17, y, x + 50, y, db ? 2 : 1, db ? blue : ink, 5, 2.2) : '') +
          (i === 3 && k === 1
            ? bond(x - 5, y + 11, x - 5, y + 28, 1, teal) + t(x - 11, y + 44, 'OH', teal, 15, 'start')
            : '')
        )
      })
    }
    fieldFigure(
      'C18-1',
      '2-溴丁烷的水解和两种直接消去',
      '方格标出连溴的碳。先找左、右两个邻碳上的氢。每次只从一侧脱去一个氢，看双键会出现在哪里。',
      (i) =>
        alkyl(i) +
        (i
          ? arrow(33, 146, 33, 181, teal, 2) +
            badge(183, 165, i < 3 ? 'NaOH 醇溶液，加热' : 'NaOH 水溶液，加热', 197) +
            butenes(i, 195) +
            (i < 3
              ? t(180, 236, i === 1 ? '左侧邻碳失氢，生成 1-丁烯' : '右侧邻碳失氢，生成 2-丁烯', blue, 14)
              : '')
          : consoleFace(34, 157, 292, 80, 'jade', paper) +
            t(180, 190, '连溴的碳在 2 位', ink, 16) +
            t(180, 217, '左右两个邻碳，分别是甲基碳和亚甲基碳', edge, 13)),
      [
        ['看邻碳'],
        [
          '从左消去',
          '斜线标出断裂的键。溴原子与左邻碳上的一个氢分别脱去，这两个碳之间形成双键，得到 1-丁烯。图中只画有机产物。',
        ],
        [
          '从右消去',
          '改从右侧的亚甲基脱去氢，双键移至 2 位。若只按连接方式计，顺式与反式的 2-丁烯合计为一种。',
        ],
        ['对照水解', '改用碱的水溶液加热，主要发生水解。羟基取代溴原子，生成 2-丁醇，碳碳单键仍保留。'],
      ],
      257
    )
    workFigure(
      'C18-1_0',
      '从溴乙烷到乙醇，比较反应前后的连接方式',
      (i) => {
        if (i === 2)
          return (
            badge(180, 24, 'NaOH 溶液，加热', 183) +
            rep(2, (k) => {
              const y = 72 + k * 93
              return (
                beaker(22, y - 26, 56, 53, 0.59, 'water') +
                t(130, y + 5, k ? '醇溶液' : '水溶液', ink, 14) +
                arrow(163, y, 193, y, teal, 2) +
                t(268, y - 6, k ? 'H₂C=CH₂' : 'CH₃CH₂OH', k ? blue : teal, 17) +
                t(268, y + 19, k ? '消去为主' : '取代为主', edge, 14)
              )
            }) +
            dash(15, 120, 345, 120, line, 1.6) +
            t(180, 220, '图示主要有机产物', edge, 14)
          )
        return (
          rep(2, (k) => {
            const y = 48 + 132 * k
            const c = i ? (k ? teal : brick) : ink
            return (
              badge(45, y + 5, k ? '目标' : '原料', 61) +
              species(128, y, 'H₃C', ink, 17) +
              bond(148, y, 192, y) +
              species(213, y, 'CH₂', ink, 17) +
              bond(232, y, 276, y, 1, c, 4, i ? 2.6 : 1.9) +
              species(298, y, k ? 'OH' : 'Br', c, 17) +
              (i ? crisp(r(279, y + 13, 38, 3, k ? mint : peach)) : '')
            )
          }) +
          arrow(180, 73, 180, 153, teal, 2) +
          t(196, 117, i ? '保留碳架' : '条件待选', edge, 14, 'start') +
          t(180, 222, i ? '羟基取代溴原子，碳碳单键保留' : '比较反应前后各原子的连接方式', pine, 14)
        )
      },
      [
        ['看变动的键', '目标产物比原料少一个溴原子，多一个羟基。碳碳单键没有变，所需的反应是取代。'],
        [
          '判断主要反应',
          String.raw`宜选 $\ce{NaOH}$ 水溶液加热，生成乙醇和 $\ce{NaBr}$。若用醇溶液加热，主要发生消去，生成乙烯。`,
        ],
      ],
      238
    )
    function adjacent(i) {
      if (i === 2)
        return (
          badge(180, 24, '唯一相邻的碳', 177) +
          t(63, 110, 'H₃C', ink, 16) +
          bond(83, 105, 133, 105) +
          tracer(144, 105, 'C', 'clay') +
          bond(155, 105, 207, 105) +
          species(228, 105, 'CH₂', teal, 16) +
          bond(247, 105, 288, 105) +
          species(308, 105, 'Br', brick, 16) +
          rep(2, (k) => {
            const d = k ? 1 : -1
            return bond(144, 105 + 11 * d, 144, 105 + 41 * d) + t(138, 110 + d * 53, 'CH₃', ink, 16, 'start')
          }) +
          t(180, 202, '方框内的碳连着四个碳，已没有氢', brick, 14) +
          t(180, 228, '连溴的碳上虽有两个氢，也不能代替邻碳氢', edge, 13)
        )
      return (
        rep(4, (k) => {
          const x = 92 + 176 * (k % 2),
            y = 54 + 105 * Math.floor(k / 2)
          const s = ['CH₃CH₂Br', '(CH₃)₂CHBr', '(CH₃)₃CBr', '(CH₃)₃CCH₂Br'][k]
          const count = [1, 2, 3, 0][k]
          return (
            t(x, y, s, ink, 16) +
            (i
              ? puck(x, y + 24, k === 3 ? 1 : count, k === 3 ? 'clay' : 'azure', 6, 18) +
                t(x, y + 49, '带氢的邻碳 ' + count + ' 个', k === 3 ? brick : blue, 13)
              : '')
          )
        }) +
        split(180, 19, 189) +
        dash(10, 112, 350, 112, line, 1.7) +
        t(180, 237, i ? '小球标示邻碳，橙色的碳不带氢' : '只考虑从相邻碳脱氢、脱卤的直接消去', edge, 14)
      )
    }
    workFigure(
      'C18-1_1',
      '四种溴代烷中与连溴碳相邻的碳',
      adjacent,
      [
        [
          '检查所有邻碳',
          String.raw`从连溴的碳向外数一根碳碳单键。即使连溴碳上没有氢，如 $\ce{(CH3)3CBr}$，它相邻的三个甲基都有氢，仍能消去。`,
        ],
        [
          '验证例外',
          String.raw`在 $\ce{(CH3)3CCH2Br}$ 中，唯一的邻碳是与三个甲基和一个 $\ce{CH2Br}$ 相连的季碳，不能提供氢。`,
        ],
      ],
      252
    )
    function geometry(y, trans) {
      return (
        rep(2, (k) => {
          const x = 113 + 65 * k,
            d = k ? 1 : -1
          return (
            species(x, y, 'C', ink, 16) +
            rep(2, (j) => {
              const a = j ? 1 : -1,
                methyl = k && trans ? j : !j
              return (
                bond(x + d * 7, y + a * 7, x + d * 25, y + a * 25) +
                t(
                  x + d * 30,
                  y + a * 29 + 5,
                  methyl ? (k ? 'CH₃' : 'H₃C') : 'H',
                  methyl ? teal : ink,
                  15,
                  k ? 'start' : 'end'
                )
              )
            })
          )
        }) +
        bond(122, y, 169, y, 2, blue, 5, 2) +
        badge(288, y + 5, trans ? '反式' : '顺式', 79, trans ? blue : pine, trans ? ice : fog)
      )
    }
    workFigure(
      'C18-1_2',
      '2-溴丁烷直接消去后，哪些产物要计入顺反异构',
      (i) => {
        if (!i)
          return (
            alkyl(0, 88, true) +
            badge(180, 176, 'NaOH 醇溶液，加热', 215) +
            t(180, 217, '只计直接消去，考虑顺反异构', ink, 15)
          )
        if (i === 1)
          return (
            rep(2, (k) => {
              const y = 44 + 107 * k
              return (
                butenes(k + 1, y) +
                t(
                  180,
                  y + 39,
                  k ? '2-丁烯　两端均连接一个氢和一个甲基' : '1-丁烯　左端连接两个相同的氢',
                  edge,
                  14
                )
              )
            }) +
            dash(20, 110, 340, 110, line, 1.65) +
            t(180, 227, '只有两端各接两种不同基团时才需继续判断', pine, 13)
          )
        return (
          geometry(48, false) +
          geometry(151, true) +
          dash(19, 100, 341, 100, line, 1.6) +
          t(180, 222, '1-丁烯 1 种，2-丁烯 2 种，共 3 种', pine, 15)
        )
      },
      [
        [
          '先按双键位置分',
          '两种相邻碳都带氢，分别形成 1-丁烯和 2-丁烯。1-丁烯的末端双键碳连着两个氢，没有顺反异构。',
        ],
        [
          '再按两端基团分',
          '2-丁烯的两个甲基可在双键的同侧或异侧，分别是顺式和反式。两者连接方式相同，但空间排列不同。',
        ],
      ],
      245
    )
    function assay(i) {
      if (!i)
        return (
          rep(2, (k) => {
            const x = k ? 277 : 83
            return (
              t(x, 32, k ? '干燥 AgBr' : '一溴代烷', edge, 15) +
              (k
                ? sediment(x - 25, 87, 50, 17, '#ffe69a', '#c29c4d') + panel(x - 34, 86, 68, 6, 'slate')
                : conical(x, 91, 'water', 0.61)) +
              panel(x - 43, 91, 86, 9, 'azure') +
              consoleFace(x - 61, 100, 122, 50, 'slate') +
              t(x, 131, k ? '3.76 g' : '2.46 g', ivory, 18)
            )
          }) +
          arrow(155, 79, 205, 79, teal, 2.2) +
          shelf(15, 150, 345, 9, 'slate') +
          t(180, 189, '完全水解　→　加足量稀硝酸　→　加过量 AgNO₃', edge, 13) +
          t(180, 222, 'AgBr 的摩尔质量为 188 g/mol', pine, 15)
        )
      if (i === 1)
        return (
          badge(180, 28, '追踪同一个溴原子', 200) +
          rep(3, (k) => {
            const x = 56 + 124 * k
            return (
              ball(x, 83, 14, 'ochre') +
              t(x, 130, ['R—Br', 'Br⁻', 'AgBr'][k], ink, 17) +
              (k < 2
                ? arrow(x + 29, 83, x + 93, 83, teal, 2) + t(x + 61, 65, k ? '沉淀' : '水解', edge, 13)
                : '')
            )
          }) +
          t(180, 177, '每摩尔原料生成 1 mol AgBr', pine, 15) +
          t(180, 217, '3.76 g ÷ 188 g/mol = 0.020 mol', ink, 16)
        )
      if (i === 2)
        return (
          badge(180, 24, 'CₙH₂ₙ₊₁Br　摩尔质量 123 g/mol', 291) +
          t(180, 65, '14n ＋ 81 ＝ 123，n ＝ 3', ink, 16) +
          rep(2, (k) => {
            const y = 115 + 73 * k,
              x = k ? 151 : 216
            return (
              rep(
                3,
                (j) =>
                  ball(86 + j * 65, y, 10, j === (k ? 1 : 2) ? 'jade' : 'slate') +
                  (j < 2 ? bond(96 + j * 65, y, 141 + j * 65, y) : '')
              ) +
              bond(x, y + 10, x, y + 23, 1, brick) +
              species(x, y + 34, 'Br', brick, 15) +
              t(294, y + 7, k ? '2-溴丙烷' : '1-溴丙烷', edge, 14)
            )
          }) +
          t(28, 163, '省氢', edge, 13)
        )
      return (
        rep(2, (k) => {
          const x = 94 + 172 * k
          return (
            badge(x, 26, k ? '改用盐酸' : '加稀硝酸', 126, k ? brick : pine, k ? warm : fog) +
            vessel(
              x,
              149,
              84,
              78,
              0.73,
              'water',
              sediment(3, 73, k ? 39 : 78, 14, '#ffe69a', '#c29c4d') +
                (k ? sediment(42, 73, 39, 14, white, '#bed1d1') : ''),
              false
            ) +
            t(x, 57, k ? '额外引入 Cl⁻' : '中和余碱', edge, 14) +
            t(x, 178, k ? 'AgBr 和 AgCl' : '只有 AgBr', ink, 15) +
            t(x, 208, k ? '称量结果偏大' : '不额外引入沉淀', k ? brick : pine, 14)
          )
        }) +
        split(180, 15, 206) +
        t(180, 235, '沉淀颜色分区仅用于区别成分', edge, 13)
      )
    }
    workFigure(
      'C18-1_3',
      '由一溴代烷和溴化银的质量反推结构',
      assay,
      [
        [
          '按溴守恒',
          String.raw`样品与沉淀的物质的量相同，均为 $0.020\,\mathrm{mol}$。样品的摩尔质量为 $2.46\,\mathrm{g}\div0.020\,\mathrm{mol}=123\,\mathrm{g/mol}$。`,
        ],
        [
          '列分子式',
          String.raw`一溴代烷通式为 $\ce{C_nH_{2n+1}Br}$，相对分子质量为 $14n+81$。解得 $\ce{C3H7Br}$，溴可连在链端或中间，图中小球只表示碳。`,
        ],
        [
          '排除干扰',
          String.raw`稀硝酸中和余碱，以免 $\ce{Ag+}$ 在碱性溶液中生成 $\ce{Ag2O}$ 等沉淀。盐酸还会带入 $\ce{Cl-}$，导致 $\ce{AgCl}$ 混入。`,
        ],
      ],
      250
    )
    function branch(i) {
      if (!i)
        return (
          consoleFace(102, 15, 156, 50, 'jade', paper) +
          t(180, 46, 'A　C₄H₉Br', ink, 17) +
          rep(2, (k) => {
            const x = k ? 268 : 92
            return (
              arrow(180 + (k ? 21 : -21), 65, x, 116, teal, 2) +
              t(x, 141, k ? '水解' : '直接消去', pine, 14) +
              (k
                ? t(x, 175, '醇', ink, 16) +
                  arrow(x, 185, x, 209, teal, 2) +
                  t(x + 13, 201, '氧化', edge, 13, 'start') +
                  t(x, 233, '醛', ink, 16)
                : t(113, 181, 'C', ink, 16) +
                  bond(68, 176, 104, 176, 2, teal, 5) +
                  t(49, 181, 'H₂C', ink, 16) +
                  rep(
                    2,
                    (j) =>
                      bond(120, 176 + (j ? 6 : -6), 135, 176 + (j ? 20 : -20)) +
                      t(139, 181 + (j ? 24 : -24), 'CH₃', ink, 14, 'start')
                  ))
            )
          }) +
          split(180, 104, 124)
        )
      return (
        rep(2, (k) => {
          const y = k ? 163 : 56,
            selected = i === 2
          return (
            badge(55, y + 5, k ? '支化点' : '链端', 82, k ? brick : pine, k ? warm : fog) +
            t(196, y + 4, k ? 'C' : 'CH', ink, 16) +
            bond(k ? 185 : 181, y, 145, y) +
            t(139, y + 5, 'H₃C', ink, 15, 'end') +
            bond(211, y, 244, y) +
            t(250, y + 5, k ? 'CH₃' : selected ? 'CH₂OH' : 'CH₂Br', k ? ink : teal, 16, 'start') +
            bond(k ? 196 : 191, y - 11, k ? 196 : 191, y - 26) +
            t(k ? 190 : 185, y - 31, 'CH₃', ink, 15, 'start') +
            (k
              ? bond(195, y + 10, 195, y + 27, 1, brick) +
                t(189, y + 43, selected ? 'OH' : 'Br', brick, 15, 'start')
              : '') +
            (!k && selected ? t(210, 92, '伯醇，可氧化成醛', teal, 14) : '')
          )
        }) +
        dash(13, 107, 347, 107, line, 1.7) +
        t(
          180,
          236,
          i === 2 ? '下图是叔醇，连羟基的碳没有氢' : '两个溴代烷都能直接消去生成 2-甲基丙烯',
          edge,
          14
        )
      )
    }
    workFigure(
      'C18-1_4',
      '由同一溴代烷的两条转化路线反推结构',
      branch,
      [
        [
          '固定碳骨架',
          '在 2-甲基丙烯的双键两端分别补回氢和溴。溴可在链端，也可在支化点，仅凭消去产物还无法确定原料。',
        ],
        [
          '用醛作检验',
          String.raw`原料为 $\ce{(CH3)2CHCH2Br}$，水解得 $\ce{(CH3)2CHCH2OH}$。叔丁基溴水解得叔丁醇，在题给催化氧化条件下不能生成醛。`,
        ],
      ],
      252
    )
  }

  // C18-2. Para substitution is illustrative when the question does
  // not specify a position; no inference here depends on that choice.
  {
    function mixed(y, mode = 0) {
      const x = 148,
        ph = mode === 1 || mode === 3,
        alc = mode === 2 || mode === 3
      const L = ph ? teal : ink,
        R = alc ? blue : ink
      return (
        ring(x, y, 48, [0, 2, 4], ink, ink, 0) +
        bond(100, y, 76, y, 1, L) +
        species(65, y, 'O', L, 16) +
        bond(55, y, 32, y, 1, L) +
        species(21, y, 'H', L, 16) +
        bond(196, y, 215, y) +
        species(235, y, 'CH₂', ink, 16) +
        bond(254, y, 273, y, 1, R) +
        species(284, y, 'O', R, 16) +
        bond(294, y, 321, y, 1, R) +
        species(332, y, 'H', R, 16) +
        (ph ? arrow(54, y - 32, 86, y - 6, teal, 1.9) + t(53, y - 42, '酚羟基', teal, 14) : '') +
        (alc ? arrow(285, y - 32, 261, y - 6, blue, 1.9) + t(285, y - 42, '醇羟基', blue, 14) : '')
      )
    }
    function sites(i) {
      if (i === 3)
        return (
          badge(180, 25, '足量 NaOH 水溶液', 201) +
          ring(156, 109, 49, [0, 2, 4], ink, ink, 0) +
          bond(107, 109, 84, 109, 1, teal) +
          t(79, 114, 'O⁻', teal, 16, 'end') +
          t(38, 114, 'Na⁺', teal, 16) +
          bond(205, 109, 230, 109) +
          t(235, 114, 'CH₂OH', ink, 16, 'start') +
          t(180, 196, '左侧酚羟基中的氢参与中和', pine, 15) +
          t(180, 226, '右侧醇羟基保留', blue, 14)
        )
      return (
        mixed(92, i) +
        consoleFace(23, 165, 314, 69, 'slate', paper) +
        t(180, 191, ['从每个羟基的氧出发', '左侧的氧直接连苯环', '右侧的氧直接连亚甲基'][i], ink, 15) +
        t(
          180,
          216,
          ['沿单键找到与氧相连的碳', '与氧相连的碳在环上，是酚羟基', '与氧相连的碳在侧链上，是醇羟基'][i],
          edge,
          14
        )
      )
    }
    fieldFigure(
      'C18-2',
      '在同一分子里区分酚羟基和醇羟基',
      '用对羟基苯甲醇作例子。两个羟基都连着碳，先找这个碳是苯环上的碳，还是侧链上的饱和碳。',
      sites,
      [
        ['找氧'],
        ['看左端', '左端氧原子直接连着苯环上的碳。这个羟基是酚羟基，能与氢氧化钠发生酸碱反应。'],
        [
          '看右端',
          String.raw`右端羟基与苯环之间隔着一个 $\ce{CH2}$，属于醇羟基。在通常的水溶液中，不计其对 $\ce{NaOH}$ 的消耗。`,
        ],
        [
          '对照产物',
          String.raw`每摩尔该物质只消耗 $1\,\mathrm{mol}$ 的 $\ce{NaOH}$。左端转变为酚钠结构，图中省略生成的水。`,
        ],
      ],
      246
    )
    function compare(i) {
      if (i === 2)
        return (
          badge(180, 24, '苯酚的两项独立检验', 199) +
          ring(61, 119, 42, [0, 2, 4], ink, ink, 0) +
          bond(103, 119, 124, 119) +
          t(130, 124, 'OH', teal, 16, 'start') +
          arrow(162, 110, 211, 67, teal, 2) +
          arrow(162, 128, 211, 173, teal, 2) +
          t(228, 66, 'NaOH', ink, 15, 'start') +
          t(228, 91, '形成苯酚钠', teal, 14, 'start') +
          tube(319, 207, '#a974cb', 69, 27, 0.6) +
          t(223, 171, 'FeCl₃', ink, 15, 'start') +
          t(223, 195, '显紫色', plum, 15, 'start') +
          t(180, 236, '苯甲酸缺少酚羟基，不能同时满足两项', edge, 14)
        )
      return (
        rep(4, (k) => {
          const x = k % 2 ? 223 : 43,
            y = k < 2 ? 43 : 141
          const acid = k === 1 || k === 2
          return (
            (k === 0
              ? t(x + 45, y + 5, 'CH₃CH₂OH', ink, 16)
              : ring(x, y, 30, [0, 2, 4], ink, ink, 0) +
                bond(x + 30, y, x + 46, y) +
                t(x + 51, y + 5, ['', 'COOH', 'OH', 'CH₂OH'][k], i && acid ? teal : ink, 16, 'start')) +
            t(
              x + 43,
              y + 49,
              i ? (acid ? '能中和 NaOH' : '不计耗碱') : ['乙醇', '苯甲酸', '苯酚', '苯甲醇'][k],
              i && acid ? teal : edge,
              14
            )
          )
        }) +
        split(180, 14, 185) +
        dash(10, 102, 350, 102, line, 1.6) +
        t(180, 231, i ? '羧酸和酚都可与强碱反应' : '两项条件　与 NaOH 中和、遇 FeCl₃ 显紫色', pine, 14)
      )
    }
    workFigure(
      'C18-2_0',
      '依据酸碱反应和显色现象辨别四种有机物',
      compare,
      [
        [
          '先筛酸性基团',
          '苯甲酸含羧基，苯酚含酚羟基，两者都能与氢氧化钠反应。乙醇和苯甲醇中的羟基都属于醇羟基。',
        ],
        [
          '再查显色',
          String.raw`在给出的四种物质中，苯酚可与 $\ce{Fe^3+}$ 作用而显紫色，符合两项要求。只凭第一项还不能把苯酚与苯甲酸区分开。`,
        ],
      ],
      250
    )
    function propanol(i) {
      if (i === 2)
        return (
          rep(2, (k) => {
            const y = 57 + 118 * k
            return (
              tracer(180, y, 'C') +
              rep(2, (j) => {
                const d = j ? 1 : -1
                return (
                  bond(180 + 10 * d, y, 180 + 63 * d, y) +
                  t(180 + 69 * d, y + 5, j ? 'CH₃' : 'H₃C', ink, 16, j ? 'start' : 'end')
                )
              }) +
              bond(180, y - 11, 180, y - 26, k ? 2 : 1, teal, 5) +
              species(180, y - 37, 'O', teal, 15) +
              (k
                ? ''
                : bond(190, y - 37, 218, y - 37, 1, brick) +
                  species(230, y - 37, 'H', brick, 15) +
                  bond(180, y + 12, 180, y + 27, 1, brick) +
                  species(180, y + 38, 'H', brick, 15)) +
              badge(39, y + 5, k ? '丙酮' : '2-丙醇', 62)
            )
          }) +
          arrow(180, 110, 180, 124, teal, 1.8) +
          t(204, 122, '铜催化氧化', edge, 14, 'start') +
          t(180, 227, '羰基碳连接两个甲基，碳骨架保持不变', pine, 14)
        )
      return (
        badge(180, 23, i ? '连羟基的碳上有几个氢' : '铜催化，氧气氧化，保持原碳骨架', 272) +
        rep(4, (k) => {
          const y = 60 + 45 * k,
            h = [3, 2, 0, 1][k]
          return (
            t(30, y + 5, ['CH₃OH', 'CH₃CH₂CH₂OH', '(CH₃)₃COH', 'CH₃CH(OH)CH₃'][k], ink, 16, 'start') +
            (i
              ? (h ? puck(226, y, h, 'azure', 7, 18) : o(226, y, 6, 'none', gray, 1.5)) +
                t(305, y + 5, h + ' 个', h === 1 ? teal : edge, 14)
              : t(276, y + 5, ['甲醇', '1-丙醇', '叔丁醇', '2-丙醇'][k], edge, 14)) +
            (k < 3 ? dash(18, y + 23, 342, y + 23, line, 1.5) : '')
          )
        }) +
        t(180, 237, i ? '要生成酮，连羟基的碳应连一个氢和两个碳' : '四种醇各自独立进行反应', pine, 14)
      )
    }
    workFigure(
      'C18-2_1',
      '比较四种醇在催化氧化时原有碳骨架的去向',
      propanol,
      [
        [
          '数碳上的氢',
          '羟基失去一个氢，相连的碳也要失去一个氢，才能形成羰基。若该碳还带氢，则产物是醛。叔丁醇的这个碳上没有氢。',
        ],
        [
          '检查羰基两侧',
          String.raw`2-丙醇的羟基碳正好连一个氢和两个甲基。氧化后两个甲基都保留，羰基两端都连碳，产物是丙酮 $\ce{CH3COCH3}$。`,
        ],
      ],
      252
    )
    workFigure(
      'C18-2_2',
      '等量试样分别与金属钠、氢氧化钠水溶液反应',
      (i) => {
        if (!i)
          return (
            badge(180, 24, '为便于比较，以对位结构为例', 246) +
            mixed(96) +
            rep(2, (k) => {
              const x = k ? 270 : 90
              return (
                consoleFace(x - 76, 162, 152, 75, k ? 'azure' : 'jade', paper) +
                t(x, 190, '0.10 mol 试样', edge, 14) +
                t(x, 217, k ? '足量 NaOH 水溶液' : '足量 Na', ink, 14)
              )
            })
          )
        if (i === 1)
          return (
            mixed(85, 3) +
            rep(2, (k) => {
              const x = k ? 332 : 21,
                u = k ? 189 : 171
              return (
                arrow(x, 98, x, 169, k ? blue : teal, 1.8) +
                arrow(x, 169, u + (k ? 18 : -18), 169, k ? blue : teal, 1.8) +
                ball(u, 169, 10, k ? 'azure' : 'jade')
              )
            }) +
            t(180, 204, '两种羟基都与金属钠反应', edge, 14) +
            t(180, 232, '两摩尔羟基对应一摩尔 H₂', pine, 14)
          )
        return (
          mixed(85, 1) +
          t(180, 168, '水溶液中只有酚羟基与 NaOH 中和', edge, 14) +
          rep(2, (k) => {
            const x = k ? 258 : 102
            return badge(x, 201, (k ? 'NaOH' : 'H₂') + '　0.10 mol', 144, k ? blue : pine, k ? ice : fog)
          }) +
          t(180, 235, '两者物质的量之比为 1 ∶ 1', pine, 15)
        )
      },
      [
        [
          '算氢气',
          String.raw`两种羟基各有 $0.10\,\mathrm{mol}$，均能与钠反应。每两个羟基提供两个氢原子，形成一个氢分子，故生成 $0.10\,\mathrm{mol}$ 氢气。图示氢原子计数关系。`,
        ],
        [
          '算耗碱量',
          String.raw`另一份样品只有酚羟基中和碱，消耗 $0.10\,\mathrm{mol}$ 的 $\ce{NaOH}$。注意比较的是氢气和碱的物质的量，金属钠的用量并不在此比值中。`,
        ],
      ],
      253
    )
    function methylPhenol(i) {
      if (!i)
        return (
          badge(180, 25, 'A、B　C₇H₈O　都含苯环', 216) +
          rep(2, (k) => {
            const x = k ? 265 : 95
            return (
              t(x, 64, k ? 'B' : 'A', ink, 17) +
              ring(x, 117, 38, [0, 2, 4]) +
              t(x, 122, '苯环', edge, 14) +
              t(x, 191, k ? '与 Na 放出 H₂' : '能与 NaOH 反应', ink, 14) +
              t(x, 221, k ? '不与 NaOH 反应' : '两类环氢', ink, 14)
            )
          }) +
          split(180, 49, 178)
        )
      if (i === 1)
        return (
          ring(180, 104, 54, [0, 2, 4], ink, ink, 0) +
          rep(6, (j) => {
            const a = j * 60,
              u = j === 1 || j === 5 ? blue : plum
            const [x, y] = xy(180, 104, 88, a)
            return (
              bond(...xy(180, 104, 54, a), ...xy(180, 104, j % 3 ? 75 : 82, a), 1, j % 3 ? u : ink) +
              t(
                x,
                y + 5,
                j % 3 ? 'H' : j ? 'H₃C' : 'OH',
                j % 3 ? u : ink,
                15,
                j % 3 ? 'middle' : j ? 'end' : 'start'
              )
            )
          }) +
          dash(120, 104, 240, 104, gray, 1.3) +
          t(180, 214, 'A　对甲基苯酚', pine, 15) +
          t(180, 239, '上下两组位置关于虚线对称', edge, 14)
        )
      return (
        rep(2, (k) => {
          const y = k ? 164 : 52
          return (
            ring(90, y, 41, [0, 2, 4], ink, ink, 0) +
            bond(131, y, 167, y) +
            t(171, y + 5, k ? 'CHO' : 'CH₂OH', teal, 17, 'start') +
            badge(296, y + 5, k ? '苯甲醛' : '苯甲醇', 91)
          )
        }) +
        arrow(167, 77, 167, 138, teal, 2) +
        t(183, 113, 'O₂，铜催化，加热', ink, 14, 'start') +
        t(180, 232, 'B　羟基在侧链上，氧化后形成醛基', pine, 14)
      )
    }
    workFigure(
      'C18-2_3',
      '根据芳环氢的种类和两种试剂的反应推断异构体',
      methylPhenol,
      [
        [
          '推断 A',
          'A 只有一个氧，又能与氢氧化钠反应，应为酚。环外余下一个碳，为甲基。两个不同取代基在对位，才能使四个环氢两两等效。',
        ],
        [
          '推断 B',
          String.raw`B 能与钠反应放出氢气，可排除醚，余下苯甲醇。铜催化、加热时，$\ce{2C6H5CH2OH + O2 -> 2C6H5CHO + 2H2O}$。`,
        ],
      ],
      254
    )
    workFigure(
      'C18-2_4',
      '区分同一分子内不同基团的耗碱量',
      (i) => {
        if (!i)
          return (
            badge(180, 25, '已知基团，不限定连接位置', 244) +
            ring(59, 88, 35, [0, 2, 4]) +
            t(59, 93, '苯环', ink, 14) +
            rep(3, (k) => {
              const x = k ? 150 + 79 * k : 145,
                w = k ? 70 : 86
              return (
                panel(x - w / 2, 66, w, 45, k ? 'azure' : 'jade') +
                r(x - w / 2 + 6, 72, w - 12, 33, paper) +
                bond(x - (k ? 22 : 29), 88, x - (k ? 9 : 16), 88) +
                t(x - (k ? 6 : 13), 93, k ? 'OH' : 'COOH', ink, 14, 'start')
              )
            }) +
            t(180, 154, '除羧基外另有两个羟基', edge, 15) +
            consoleFace(22, 177, 316, 58, 'slate') +
            t(180, 212, '0.10 mol 样品消耗 0.20 mol NaOH', ivory, 15)
          )
        return (
          badge(180, 26, '1 mol 样品恰好消耗 2 mol NaOH', 275) +
          rep(3, (k) => {
            const y = 71 + 57 * k
            return (
              t(
                30,
                y + 6,
                k ? (i === 1 ? '待定羟基' : k === 1 ? '酚羟基' : '醇羟基') : '羧基',
                ink,
                15,
                'start'
              ) +
              (k && i === 1
                ? dash(146, y, 245, y, gray, 1.6) + t(300, y + 5, '待定', edge, 14)
                : (k !== 2 ? panel(146, y - 10, 101, 20, 'jade') : l(146, y, 247, y, line, 2.4)) +
                  t(300, y + 5, k === 2 ? '0 mol' : '1 mol', k === 2 ? edge : teal, 15))
            )
          }) +
          t(180, 233, i === 1 ? '扣除羧基，尚有 1 mol 碱要分配' : '直接连在苯环上的羟基有 1 个', pine, 15)
        )
      },
      [
        [
          '先扣羧基',
          String.raw`把用量换算到 $1\,\mathrm{mol}$ 试样。总耗碱量为 $2\,\mathrm{mol}$，羧基已消耗 $1\,\mathrm{mol}$，不能把羧基中的羟基再计一次。`,
        ],
        [
          '再分两类羟基',
          String.raw`只有酚羟基还能消耗剩余的 $1\,\mathrm{mol}$ 碱。每分子有一个酚羟基，另一个是普通醇羟基。`,
        ],
      ],
      253
    )
  }

  // C18-3. The silver coating illustrates the observation. Quantities
  // use individual silver tokens, independent of that schematic thickness.
  {
    function silverMirror(x, y, bright) {
      return tube(
        x,
        y,
        '#e5f5f5',
        85,
        41,
        0.56,
        bright
          ? crisp(
              f('M-17 -57H16V-13H13V-8H8V-5H-8V-8H-13V-13H-17Z', '#8399a8') +
                f('M-14 -56H12V-14H9V-10H6V-8H-7V-11H-12V-15H-14Z', '#bdced7') +
                r(-7, -54, 5, 42, white) +
                r(6, -55, 4, 37, '#758b99') +
                rep(5, (k) => r(-3 + k * 2, -19 - k * 3, 6, 3, '#f5fcff')) +
                r(-12, -56, 22, 2, ivory) +
                r(1, -53, 2, 17, white)
            )
          : ''
      )
    }
    function carbonyl(x, y, left, right, mark = false, half = 35, n = 16) {
      return (
        (mark ? tracer(x, y) : species(x, y, 'C', ink, n)) +
        bond(x, y - 11, x, y - 30, 2, mark ? teal : ink, 5, 1.9) +
        species(x, y - 42, 'O', mark ? teal : ink, n) +
        (left ? bond(x - 10, y, x - half, y) + t(x - half - 5, y + 5, left, ink, n, 'end') : '') +
        (right ? bond(x + 10, y, x + half, y) + t(x + half + 5, y + 5, right, ink, n, 'start') : '')
      )
    }
    function silverRow(x, y, n) {
      return rep(n, (k) => {
        const u = x + 28 * (k - (n - 1) / 2)
        return ball(u, y, 11, 'slate') + crisp(r(u - 5, y - 5, 3, 4, white) + r(u - 2, y - 7, 4, 3, white))
      })
    }
    function compare(i) {
      const n = [2, 0, 4, 4][i]
      return (
        badge(
          180,
          24,
          ['普通单醛　以乙醛为例', '普通酮　以丙酮为例', '二元醛　以乙二醛为例', '特殊情形　甲醛彻底氧化'][i],
          237
        ) +
        (i === 2
          ? carbonyl(130, 103, 'H', '', true) + carbonyl(230, 103, '', 'H', true) + bond(140, 103, 220, 103)
          : carbonyl(180, 103, i === 3 ? 'H' : 'H₃C', i === 1 ? 'CH₃' : 'H', !!n)) +
        (n
          ? arrow(180, 122, 180, 149, teal, 1.9) + silverRow(180, 170, n)
          : t(180, 168, '羰基碳两侧都连碳', edge, 15)) +
        t(
          180,
          208,
          [
            '每个醛基还原出 2 个银原子',
            '该条件下不发生银镜反应',
            '两个醛基合计还原出 4 个银原子',
            '每个甲醛分子可还原出 4 个银原子',
          ][i],
          pine,
          14
        ) +
        t(
          180,
          235,
          [
            '乙醛的醛基碳由 +1 价升至 +3 价',
            '两个甲基上的氢不直接连接羰基碳',
            '每个醛基碳分别由 +1 价升至 +3 价',
            '这里碳从 0 价升至 +4 价',
          ][i],
          edge,
          13
        )
      )
    }
    fieldFigure(
      'C18-3',
      '把羰基的连接方式与银镜反应的计量联系起来',
      '银氨溶液足量，反应完全。先找直接连着氢的羰基碳。乙醛的醛基碳在氧化中失去两个电子，能还原出两个银原子。',
      compare,
      [
        ['普通醛'],
        [
          '对照酮',
          '丙酮中，羰基碳直接连着两个甲基，没有直接相连的氢。丙酮可催化加氢，但不能与银氨溶液发生银镜反应。',
        ],
        [
          '两个醛基',
          String.raw`乙二醛中的两个碳都是醛基碳。每摩尔乙二醛对应 $2\times 2=4\,\mathrm{mol}$ 的银。银球仅表示计量关系。`,
        ],
        [
          '检查例外',
          String.raw`甲醛有两个氢直接连在同一个羰基碳上，不是有两个醛基。题目指定彻底氧化时，每摩尔甲醛可还原出 $4\,\mathrm{mol}$ 的银。甲酸酯也可能发生银镜反应。`,
        ],
      ],
      252
    )
    function isomers(i) {
      if (i === 2)
        return (
          rep(2, (k) => {
            const x = k ? 266 : 94
            return (
              t(x, 26, k ? '丙酮' : '丙醛', ink, 15) +
              silverMirror(x, 144, !k) +
              t(x, 173, k ? '无银镜' : '管壁附着银镜', k ? edge : teal, 14)
            )
          }) +
          split(180, 15, 160) +
          shelf(16, 144, 344, 7, 'slate') +
          badge(180, 211, '银氨溶液，水浴加热', 210) +
          t(180, 238, '观察银镜，不用能否催化加氢来区分', edge, 14)
        )
      return (
        rep(2, (k) => {
          const y = k ? 169 : 66
          return (
            carbonyl(180, y, k ? 'H₃C' : 'H₃CCH₂', k ? 'CH₃' : 'H', !!i) +
            badge(309, y + 5, k ? '丙酮' : '丙醛', 66) +
            (i ? t(180, y + 32, k ? '羰基碳两侧都连碳' : '羰基碳直接连一个氢', k ? edge : teal, 14) : '')
          )
        }) +
        dash(17, 109, 343, 109, line, 1.7) +
        t(180, 235, i ? '只有丙醛中有醛基' : '比较两种物质中羰基两侧的基团', pine, 14)
      )
    }
    workFigure(
      'C18-3_0',
      '从丙醛和丙酮的结构判断可用于鉴别的现象',
      isomers,
      [
        ['找氢的位置', '丙醛中有醛基，丙酮中没有。两者都有羰基，都能发生催化加氢，不能据此区分。'],
        ['看现象差异', '与银氨溶液作用时，丙醛可在试管内壁形成银镜，丙酮不出现这个现象。'],
      ],
      253
    )
    workFigure(
      'C18-3_1',
      '乙二醛与足量银氨溶液反应的银量',
      (i) => {
        if (i === 2)
          return (
            badge(180, 28, '每摩尔乙二醛析出 4 mol Ag', 245) +
            t(180, 69, '0.015 mol × 4 = 0.060 mol', ink, 16) +
            silverRow(180, 107, 4) +
            panel(107, 120, 146, 8, 'azure') +
            consoleFace(79, 128, 202, 61, 'slate') +
            t(180, 166, '6.48 g', ivory, 20) +
            t(180, 224, '0.060 mol × 108 g/mol', pine, 16)
          )
        return (
          badge(180, 25, '乙二醛　0.015 mol', 181) +
          bond(115, 107, 245, 107) +
          rep(2, (k) => {
            const x = k ? 255 : 105
            return (
              carbonyl(x, 107, k ? '' : 'H', k ? 'H' : '', !!i) +
              (i ? arrow(x, 125, x, 152, teal, 1.8) + silverRow(x, 173, 2) : '')
            )
          }) +
          (!i ? t(180, 177, '足量银氨溶液，充分反应', edge, 15) : '') +
          t(180, 223, i ? '每个醛基各还原出两个银原子' : '银的摩尔质量为 108 g/mol', pine, 15)
        )
      },
      [
        [
          '数醛基',
          String.raw`沿中央单键把分子分成两半，两端都是 $\ce{\bond{-}CHO}$。每个乙二醛分子共有两个醛基，对应四个银原子。`,
        ],
        [
          '由物质的量求质量',
          String.raw`先乘计量数，求出 $n(\ce{Ag})=0.060\,\mathrm{mol}$。再乘银的摩尔质量，得到 $m(\ce{Ag})=6.48\,\mathrm{g}$。`,
        ],
      ],
      244
    )
    function c4(i) {
      if (!i)
        return (
          badge(180, 25, 'C₄H₈O　链状羰基化合物', 238) +
          carbonyl(180, 106, '？', '？', false, 37) +
          t(180, 143, '与银氨溶液不发生银镜反应', edge, 14) +
          t(35, 200, '原料', ink, 15) +
          arrow(60, 195, 140, 195, teal, 2) +
          t(100, 180, '催化加氢', teal, 14) +
          t(182, 200, '产物', ink, 15) +
          arrow(216, 195, 288, 195, teal, 2) +
          t(252, 180, '消去', teal, 14) +
          t(324, 200, '烯烃', ink, 15) +
          t(180, 235, '忽略重排及立体异构', edge, 14)
        )
      if (i === 1)
        return (
          carbonyl(180, 63, 'H₃C', 'CH₂CH₃', true, 41) +
          t(180, 94, '2-丁酮', edge, 14) +
          arrow(67, 86, 67, 142, teal, 2) +
          t(81, 119, '催化加氢', teal, 14, 'start') +
          t(116, 166, 'H₃C', ink, 16, 'end') +
          bond(122, 161, 170, 161) +
          tracer(180, 161) +
          bond(190, 161, 230, 161) +
          t(236, 166, 'CH₂CH₃', ink, 16, 'start') +
          bond(180, 172, 180, 192) +
          t(174, 209, 'OH', blue, 15, 'start') +
          bond(180, 150, 180, 133, 1, blue) +
          species(180, 121, 'H', blue, 15) +
          t(180, 237, '2-丁醇', pine, 14)
        )
      return (
        badge(180, 26, '检查羟基左右两侧的邻碳', 237) +
        t(98, 74, 'CH₃', teal, 16) +
        bond(118, 69, 158, 69) +
        t(176, 74, 'CH', ink, 16) +
        bond(192, 69, 232, 69) +
        t(251, 74, 'CH₂', blue, 16) +
        bond(271, 69, 296, 69) +
        t(316, 74, 'CH₃', ink, 16) +
        bond(171, 79, 171, 102) +
        t(165, 118, 'OH', ink, 16, 'start') +
        rep(2, (k) => {
          const x = k ? 260 : 96
          return (
            arrow(x, 84, x, 145, k ? blue : teal, 2) +
            t(x, 172, k ? 'CH₃CH=CHCH₃' : 'CH₂=CHCH₂CH₃', k ? blue : teal, 16) +
            t(x, 197, k ? '2-丁烯' : '1-丁烯', edge, 14)
          )
        }) +
        t(180, 235, '按构造计，共 2 种', pine, 15)
      )
    }
    workFigure(
      'C18-3_2',
      '由分子式和银镜反应判断加氢、消去后的碳骨架',
      c4,
      [
        [
          '先定位羰基',
          '该链状羰基化合物只有一个氧，不能发生银镜反应，应为酮。除羰基碳外的三个碳只能排成一个甲基和一个乙基，羰基加氢得到 2-丁醇。',
        ],
        [
          '再选失氢位置',
          '连羟基的碳两侧分别为甲基碳和亚甲基碳，都能提供氢。分别消去可得到 1-丁烯和 2-丁烯。题目不区分后者的顺、反结构。',
        ],
      ],
      253
    )
    function mass(i) {
      if (!i)
        return (
          badge(180, 25, '两份乙醛和丙酮的混合物', 234) +
          rep(2, (k) => {
            const x = k ? 260 : 100
            return (
              t(x, 65, '5.24 g', ink, 17) +
              arrow(x, 82, x, 130, teal, 2) +
              t(x, 157, k ? '完全催化加氢' : '足量银氨溶液', edge, 14) +
              consoleFace(x - 71, 181, 142, 55, k ? 'jade' : 'slate') +
              t(x, 215, k ? 'H₂ 用量待求' : 'Ag　8.64 g', ivory, 15)
            )
          }) +
          split(180, 47, 183)
        )
      if (i === 1)
        return (
          silverMirror(73, 126, true) +
          t(73, 155, '8.64 g Ag', ink, 15) +
          arrow(116, 89, 177, 89, teal, 2) +
          t(145, 76, '折算', teal, 14) +
          carbonyl(255, 93, 'H₃C', 'H', true, 32) +
          t(255, 139, '0.040 mol 乙醛', teal, 15) +
          t(180, 191, '银为 0.080 mol，只有乙醛还原银', edge, 14) +
          t(180, 225, '乙醛质量　0.040 mol × 44 g/mol = 1.76 g', pine, 14)
        )
      if (i === 2) {
        const x0 = 26,
          w = 308,
          a = (w * 1.76) / 5.24
        return (
          badge(180, 25, '样品总质量 5.24 g', 186) +
          rep(2, (k) => {
            const width = k ? w - a : a,
              x = k ? x0 + a : x0
            return (
              t(x + width / 2, 70, k ? '丙酮' : '乙醛', k ? blue : teal, 15) +
              panel(x, 82, width, 25, k ? 'azure' : 'jade') +
              t(x + width / 2, 136, k ? '3.48 g' : '1.76 g', ink, 16)
            )
          }) +
          t(180, 182, '5.24 g − 1.76 g = 3.48 g', edge, 15) +
          t(180, 223, '丙酮　3.48 g ÷ 58 g/mol = 0.060 mol', pine, 15)
        )
      }
      return (
        rep(2, (k) => {
          const y = k ? 137 : 46
          return (
            t(23, y, k ? '丙酮' : '乙醛', ink, 15, 'start') +
            t(23, y + 26, k ? '0.060 mol' : '0.040 mol', edge, 14, 'start') +
            arrow(107, y + 8, 193, y + 8, teal, 2) +
            puck(150, y - 10, 2, 'azure', 7, 12) +
            t(272, y + 13, k ? 'CH₃CH(OH)CH₃' : 'CH₃CH₂OH', ink, 16)
          )
        }) +
        dash(17, 100, 343, 100, line, 1.6) +
        t(180, 205, '两种分子都只含一个羰基', edge, 14) +
        t(180, 233, '共需氢气　0.040 mol ＋ 0.060 mol = 0.100 mol', pine, 14)
      )
    }
    workFigure(
      'C18-3_3',
      '利用两份同组成样品分别追踪析银量和加氢量',
      mass,
      [
        [
          '由银求乙醛',
          String.raw`每摩尔乙醛还原出 $2\,\mathrm{mol}$ 银，丙酮不参与。乙醛物质的量为 $\dfrac{8.64}{108\times2}\,\mathrm{mol}=0.040\,\mathrm{mol}$。`,
        ],
        [
          '由总质量求丙酮',
          String.raw`从总质量中扣除乙醛的 $1.76\,\mathrm{g}$，余下的 $3.48\,\mathrm{g}$ 是丙酮。除以丙酮的摩尔质量，得 $0.060\,\mathrm{mol}$。`,
        ],
        [
          '换用另一份样品',
          String.raw`乙醛和丙酮的羰基都能加氢。每个羰基加一个 $\ce{H2}$，分别生成乙醇和 2-丙醇，耗氢量应当相加。`,
        ],
      ],
      253
    )
    workFigure(
      'C18-3_4',
      '用析银量、耗氢量和分子式共同约束结构',
      (i) => {
        if (i === 2)
          return (
            badge(180, 25, '核对 C₃H₄O', 157) +
            t(62, 99, 'H₂C', ink, 17) +
            bond(82, 94, 132, 94, 2, blue, 5, 2.2) +
            t(149, 99, 'CH', ink, 17) +
            bond(168, 94, 233, 94) +
            carbonyl(243, 94, '', 'H', true) +
            rep(2, (k) => {
              const x = k ? 243 : 107
              return (
                puck(x, 136, 2, k ? 'jade' : 'azure', 7, 13) +
                t(x, 168, k ? '羰基' : '碳碳双键', k ? teal : blue, 14)
              )
            }) +
            arrow(180, 175, 180, 198, teal, 1.8) +
            t(180, 226, '完全加氢后得到 CH₃CH₂CH₂OH', pine, 15)
          )
        return (
          badge(180, 26, '链状有机物　C₃H₄O', 206) +
          rep(2, (k) => {
            const y = 72 + k * 85
            return (
              t(60, y + 5, i ? '1 mol' : '0.10 mol', ink, 16) +
              arrow(112, y, 203, y, teal, 2) +
              t(157, y - 14, k ? '加氢' : '银镜反应', edge, 13) +
              t(275, y + 5, (i ? '2 mol ' : '0.20 mol ') + (k ? 'H₂' : 'Ag'), ink, 16) +
              (i
                ? t(
                    179,
                    y + 35,
                    k ? '完全加氢一共消耗两份氢气' : '每摩尔样品含一摩尔普通醛基',
                    k ? blue : teal,
                    14
                  )
                : '')
            )
          }) +
          dash(14, 120, 346, 120, line, 1.6) +
          t(
            180,
            230,
            i ? '羰基先计一份，还要找另一处耗氢的键' : '两份试样等量，分别比较生成和消耗的量',
            pine,
            14
          )
        )
      },
      [
        [
          '化为每摩尔',
          String.raw`样品中每摩尔有机物能析出 $2\,\mathrm{mol}$ 银，说明有一个普通醛基。完全加氢消耗 $2\,\mathrm{mol}$ 氢气，羰基只能解释其中一半。`,
        ],
        [
          '补齐另一处双键',
          String.raw`剩余两个碳之间应有一个双键。$\ce{CH2=CHCHO}$ 同时满足分子式和两组计量关系。每对小球表示一个氢分子。`,
        ],
      ],
      247
    )
  }

  // C18-4. Preserve the acyl-carbon / ester-oxygen order. A slash
  // crosses only their single bond, never the aromatic C–O bond.
  {
    function ester(y, phenoxy, cut = false, offset = 0) {
      const a = 159 + offset,
        b = 224 + offset,
        C = phenoxy ? b : a,
        O = phenoxy ? a : b
      return (
        ring(78 + offset, y, 40, [0, 2, 4], ink, ink, 0) +
        bond(118 + offset, y, a - 11, y) +
        bond(a + 11, y, b - 11, y, 1, cut ? brick : ink) +
        bond(b + 11, y, b + 42, y) +
        t(b + 47, y + 5, 'CH₃', ink, 16, 'start') +
        (cut
          ? tracer(C, y, 'C', 'jade') +
            tracer(O, y, 'O', 'azure') +
            l(a + 26, y + 9, a + 38, y - 9, brick, 2.4)
          : species(C, y, 'C', ink, 16) + species(O, y, 'O', ink, 16)) +
        bond(C, y - 11, C, y - 26, 2, ink, 4.7) +
        species(C, y - 38, 'O', ink, 15)
      )
    }
    function combo() {
      return (
        badge(180, 25, '同一分子中的两个酯基', 209) +
        ring(180, 111, 40, [0, 2, 4], ink, ink, 0) +
        rep(2, (k) => {
          const d = k ? 1 : -1,
            a = 180 + d * 69,
            b = 180 + d * 116,
            C = k ? a : b,
            O = k ? b : a
          return (
            bond(180 + d * 40, 111, a - 10 * d, 111) +
            bond(a + 10 * d, 111, b - 10 * d, 111, 1, brick) +
            l(180 + d * 92 - 6, 120, 180 + d * 92 + 6, 102, brick, 2.2) +
            tracer(C, 111) +
            tracer(O, 111, 'O', 'azure') +
            bond(C, 100, C, 79, 2, ink, 4.5) +
            species(C, 67, 'O', ink, 15) +
            bond(b + 10 * d, 111, b + 24 * d, 111) +
            t(b + 28 * d, 116, k ? 'CH₃' : 'H₃C', ink, 14, k ? 'start' : 'end') +
            t(180 + d * 92, 175, k ? '环直接连羰基碳' : '环直接连单键氧', edge, 14) +
            t(180 + d * 92, 204, k ? '耗碱 1 份' : '耗碱 2 份', k ? pine : blue, 15)
          )
        }) +
        t(180, 237, '以对位为例，合计耗碱 3 份', pine, 14)
      )
    }
    function hydrolysis(i) {
      if (i === 3) return combo()
      const phenoxy = i !== 1
      return (
        badge(180, 26, phenoxy ? '乙酸苯酯' : '苯甲酸甲酯', 149) +
        ester(98, phenoxy, true) +
        arrow(180, 135, 180, 158, teal, 1.9) +
        t(195, 150, '足量 NaOH，加热', edge, 13, 'start') +
        (i === 2
          ? t(180, 188, 'C₆H₅ONa  ＋  CH₃COONa  ＋  H₂O', ink, 17) +
            t(180, 229, '每摩尔乙酸苯酯共消耗 2 mol NaOH', pine, 14)
          : rep(2, (k) => {
              const x = k ? 266 : 94
              return (
                badge(
                  x,
                  190,
                  (phenoxy ? ['酚的一侧', '酸的一侧'] : ['酸的一侧', '醇的一侧'])[k],
                  145,
                  k ? blue : pine,
                  k ? ice : fog
                ) +
                t(x, 228, (phenoxy ? ['形成苯酚钠', '形成乙酸钠'] : ['形成苯甲酸钠', '生成甲醇'])[k], ink, 15)
              )
            }))
      )
    }
    fieldFigure(
      'C18-4',
      '苯环与酯基的连接次序如何影响耗碱量',
      '看酯基中以单键相连的氧。乙酸苯酯的这个氧直接连着苯环。沿红线断开酰基碳与氧的键，左侧仍保留苯环和氧。',
      hydrolysis,
      [
        ['苯环连氧'],
        [
          '苯环连碳',
          '苯甲酸甲酯中，苯环直接连着羰基碳。碱性水解生成苯甲酸钠和甲醇，甲醇不再耗碱，每摩尔酯只消耗一摩尔碱。',
        ],
        [
          '核对成盐',
          String.raw`乙酸苯酯水解产生的酚羟基还能中和强碱。每摩尔酯水解并充分成盐，合计消耗 $2\,\mathrm{mol}$ 的 $\ce{NaOH}$。`,
        ],
        [
          '两个酯基',
          '分别检查两处水解后生成的含氧基团。左侧还要为酚羟基成盐计一份碱，右侧生成甲醇，没有这项额外消耗。',
        ],
      ],
      253
    )
    function pairs(i) {
      if (i === 2)
        return (
          badge(180, 26, '乙酸苯酯', 155) +
          ester(94, true, true) +
          rep(2, (k) => {
            const x = k ? 259 : 101
            return (
              arrow(k ? 224 : 159, 119, x, 157, teal, 1.8) +
              t(x, 182, k ? 'CH₃COONa' : 'C₆H₅ONa', ink, 16) +
              t(x, 209, '1 mol NaOH', k ? teal : blue, 14)
            )
          }) +
          t(180, 239, '合计 2 mol NaOH，图中省略水', pine, 14)
        )
      return (
        t(102, 28, '酯的结构简式', edge, 15) +
        t(264, 28, i ? '复原的醇或酚' : '名称', edge, 15) +
        rep(4, (k) => {
          const y = 64 + 42 * k
          return (
            t(101, y, ['CH₃COOCH₃', 'C₆H₅COOCH₃', 'CH₃COOC₆H₅', 'CH₃COOCH₂C₆H₅'][k], ink, 15) +
            t(
              264,
              y,
              (i ? ['甲醇', '甲醇', '苯酚', '苯甲醇'] : ['乙酸甲酯', '苯甲酸甲酯', '乙酸苯酯', '乙酸苄酯'])[
                k
              ],
              i && k === 2 ? teal : ink,
              15
            ) +
            (k < 3 ? dash(12, y + 17, 348, y + 17, line, 1.5) : '')
          )
        }) +
        split(186, 16, 184) +
        t(
          180,
          235,
          i ? '醇或酚的判断取决于氧直接连着哪种碳' : '各取 1 mol，与足量 NaOH 溶液充分加热',
          pine,
          14
        )
      )
    }
    workFigure(
      'C18-4_0',
      '对照四种酯的结构，比较充分水解并成盐的耗碱量',
      pairs,
      [
        [
          '复原醇或酚',
          '假想把酯拆回酸与醇或酚。乙酸苄酯的氧与苯环之间隔着一个亚甲基，拆回的是苯甲醇。只有乙酸苯酯能拆回苯酚。',
        ],
        [
          '计入酚成盐',
          String.raw`乙酸苯酯水解成盐后，苯酚钠和乙酸钠各对应一份碱。其余三种只形成一种羧酸盐，每摩尔消耗 $1\,\mathrm{mol}$ 的 $\ce{NaOH}$。`,
        ],
      ],
      254
    )
    function allocation(i) {
      if (!i)
        return (
          badge(180, 27, '链状饱和一元羧酸酯　C₄H₈O₂', 256) +
          puck(180, 67, 4, 'slate', 10, 30) +
          species(130, 144, 'C', ink, 17) +
          bond(130, 133, 130, 116, 2, ink, 5) +
          species(130, 104, 'O', ink, 16) +
          bond(120, 144, 87, 144) +
          species(72, 144, '？', edge, 16) +
          bond(140, 144, 200, 144) +
          species(211, 144, 'O', ink, 16) +
          bond(222, 144, 267, 144) +
          species(282, 144, '？', edge, 16) +
          t(180, 193, '把 4 个碳分配给酸和醇的部分', edge, 14) +
          t(180, 228, '羰基碳也在分子式的 4 个碳之内', pine, 14)
        )
      if (i === 1)
        return (
          badge(101, 25, '酸中碳数', 131) +
          badge(260, 25, '醇中碳数', 131, blue, ice) +
          rep(3, (k) => {
            const y = 62 + 54 * k
            return (
              puck(71, y, k + 1, 'jade', 8, 19) +
              t(146, y + 5, k + 1, teal, 15) +
              puck(239, y, 3 - k, 'azure', 8, 19) +
              t(316, y + 5, 3 - k, blue, 15)
            )
          }) +
          split(180, 41, 151) +
          t(180, 228, '酸和醇各至少含 1 个碳', pine, 14)
        )
      return (
        rep(4, (k) => {
          const y = 40 + 48 * k
          return (
            t(74, y, ['甲酸正丙酯', '甲酸异丙酯', '乙酸乙酯', '丙酸甲酯'][k], ink, 15) +
            t(
              241,
              y,
              ['HCOOCH₂CH₂CH₃', 'HCOOCH(CH₃)₂', 'CH₃COOCH₂CH₃', 'CH₃CH₂COOCH₃'][k],
              k < 2 ? blue : teal,
              15
            ) +
            (k < 3 ? dash(18, y + 19, 342, y + 19, line, 1.6) : '')
          )
        }) + t(180, 231, '甲酸酯有 2 种，另两种分配各有 1 种', pine, 14)
      )
    }
    workFigure(
      'C18-4_1',
      '将酯中的四个碳分配到酸和醇两侧',
      allocation,
      [
        [
          '分碳',
          '羧基至少含一个碳，酯中的烷基至少含一个碳。先把四个碳按酸和醇的顺序分成一与三、二与二、三与一。',
        ],
        [
          '检查连接位置',
          '三碳的醇有 1-丙醇和 2-丙醇两种。另两组分配的酸和醇各只有一种结构，因此共有四种构造异构体。',
        ],
      ],
      249
    )
    function aspirin(i) {
      if (i === 2)
        return (
          badge(180, 25, '按原有羧基和酚酯分别计算', 252) +
          rep(2, (k) => {
            const y = 67 + 48 * k,
              w = k ? 112 : 56
            return (
              t(55, y + 5, k ? '酚酯' : '羧基', ink, 14) +
              panel(94, y - 11, w, 22, k ? 'jade' : 'azure') +
              t(283, y + 5, k ? '0.040 mol' : '0.020 mol', k ? teal : blue, 15)
            )
          }) +
          t(180, 170, '需碱 0.060 mol　浓度 1.0 mol/L', edge, 15) +
          consoleFace(85, 191, 190, 50, 'slate') +
          t(180, 222, '0.060 L = 60 mL', ivory, 16)
        )
      const x = 102,
        y = 97
      return (
        badge(180, 25, '邻位结构　阿司匹林 0.020 mol', 251) +
        ring(x, y, 52, [0, 2, 4], ink, ink, 0) +
        bond(154, y, 181, y) +
        species(193, y, 'O', i ? teal : ink, 16) +
        bond(204, y, 237, y, 1, i ? brick : ink) +
        (i ? l(214, y + 8, 226, y - 8, brick, 2.3) : '') +
        species(249, y, 'C', ink, 16) +
        bond(249, y - 10, 249, y - 28, 2, ink, 5) +
        species(249, y - 41, 'O', ink, 16) +
        bond(259, y, 293, y) +
        t(298, y + 5, 'CH₃', ink, 16, 'start') +
        bond(...xy(x, y, 52, 60), ...xy(x, y, 81, 60), 1, i ? blue : ink) +
        t(143, 184, 'COOH', i ? blue : ink, 16, 'start') +
        (i ? badge(249, 143, '酚酯　2 份', 120) + badge(72, 183, '羧基　1 份', 109, blue, ice) : '') +
        t(180, 228, i ? '原有羧基与酯基都要计入' : '与 1.0 mol/L NaOH 溶液充分加热', pine, 14)
      )
    }
    workFigure(
      'C18-4_2',
      '阿司匹林中相邻的两个取代基与氢氧化钠的反应',
      aspirin,
      [
        [
          '分别认基团',
          '原有的游离羧基消耗一份碱。酯基的单键氧直接连苯环，水解及新生酚羟基成盐合计消耗两份碱。',
        ],
        [
          '由用量求体积',
          String.raw`消耗 $0.020\times3=0.060\,\mathrm{mol}$ 碱。由 $V=n/c$ 得体积为 $0.060\,\mathrm{L}$，换成毫升要乘 $1000$。`,
        ],
      ],
      254
    )
    function cresol(i) {
      if (!i)
        return (
          badge(180, 25, '芳香酯　C₈H₈O₂', 188) +
          rep(2, (k) => {
            const x = k ? 268 : 92
            return (
              consoleFace(x - 75, 50, 150, 137, k ? 'jade' : 'azure', paper) +
              t(x, 85, k ? '充分碱性水解' : '银氨溶液', edge, 14) +
              (k
                ? puck(x, 114, 2, 'jade', 8, 26)
                : tube(
                    x,
                    139,
                    '#e3f4f4',
                    44,
                    26,
                    0.64,
                    crisp(
                      r(-10, -31, 20, 25, '#b6c6d4') +
                        r(-7, -29, 4, 20, white) +
                        r(6, -30, 2, 19, '#7f92a0') +
                        r(-4, -6, 9, 2, '#b6c6d4')
                    )
                  )) +
              t(x, 161, k ? '消耗 2 mol NaOH' : '能形成银镜', ink, 14)
            )
          }) +
          t(180, 227, '耗碱量以 1 mol 芳香酯计', pine, 14)
        )
      if (i === 1)
        return (
          badge(180, 23, '先定位酯基中的两个氧', 220) +
          species(41, 95, 'H', ink, 15) +
          bond(53, 95, 96, 95) +
          tracer(106, 95) +
          bond(106, 84, 106, 64, 2, ink, 5) +
          species(106, 52, 'O', ink, 15) +
          bond(117, 95, 162, 95, 1, brick) +
          l(134, 102, 146, 88, brick, 2.1) +
          tracer(172, 95, 'O', 'azure') +
          bond(182, 95, 214, 95) +
          ring(255, 95, 41, [0, 2, 4], ink, ink, 0) +
          t(180, 172, '羰基碳连氢，单键氧直接连苯环', edge, 14) +
          t(180, 205, '已用 7 个碳，还要在环上接一个甲基', pine, 14) +
          t(180, 235, '此图只画出已确定的部分', edge, 13)
        )
      if (i === 2)
        return (
          rep(3, (k) => {
            const x = [43, 159, 286][k],
              y = 110,
              a = -30 + 60 * k
            const [u, v] = xy(x, y, 57, a)
            return (
              ring(x, y, 32, [0, 2, 4]) +
              bond(x, 78, x, 54) +
              t(x + 6, 47, 'HCOO', teal, 14, 'end') +
              bond(...xy(x, y, 32, a), ...xy(x, y, 49, a)) +
              t(k === 2 ? u - 5 : u, v + (k === 2 ? 12 : 5), 'CH₃', blue, 14, 'start') +
              badge(x, 209, ['邻位', '间位', '对位'][k], 76)
            )
          }) + t(180, 239, '甲酸酯基与甲基在苯环上的相对位置', edge, 14)
        )
      return (
        badge(180, 25, '以对位为例，足量 NaOH，加热', 267) +
        ring(176, 96, 46, [0, 2, 4], ink, ink, 0) +
        bond(130, 96, 106, 96) +
        t(101, 101, 'NaO', teal, 16, 'end') +
        bond(222, 96, 247, 96) +
        t(253, 101, 'CH₃', blue, 16, 'start') +
        t(180, 179, '甲基与酚氧基的位置关系保持不变', edge, 14) +
        t(180, 221, '另生成 HCOONa 和 H₂O', pine, 15)
      )
    }
    workFigure(
      'C18-4_3',
      '由芳香酯的检验现象和耗碱量推断全部构造',
      cresol,
      [
        [
          '联合两条证据',
          String.raw`两个氧都在酯基内。银镜反应指向甲酸酯，耗碱两份说明单键氧与芳环直接相连。扣除甲酸酯的一个碳和苯环六个碳，余下一个碳。`,
        ],
        [
          '枚举位置',
          String.raw`余下一个碳作为甲基连在环上。$\ce{HCOO\bond{-}C6H4\bond{-}CH3}$ 有邻、间、对三种位置异构。若把亚甲基插在氧和苯环之间，则只能消耗一份碱。`,
        ],
        [
          '检验一种结构',
          String.raw`对位异构体加热时，$\ce{HCOOC6H4CH3 + 2NaOH -> HCOONa + CH3C6H4ONa + H2O}$。反应前后环上两个取代基仍处于对位。`,
        ],
      ],
      254
    )
    function extra(i) {
      if (i === 2)
        return (
          badge(180, 25, '1 格表示 0.01 mol NaOH', 218) +
          rep(2, (k) => {
            const y = 77 + 61 * k
            return (
              t(25, y - 16, k ? '额外耗碱　0.06 mol' : '酯基水解　0.15 mol', ink, 14, 'start') +
              rep(k ? 6 : 15, (j) => panel(25 + 21 * j, y, 17, 18, k ? 'jade' : 'slate'))
            )
          }) +
          t(180, 191, '多耗的 0.06 mol 来自乙酸苯酯', teal, 14) +
          t(180, 228, '0.06 ÷ 0.15 × 100% = 40%', pine, 16)
        )
      return (
        rep(2, (k) => {
          const y = k ? 156 : 56
          return (
            ester(y, !k, !!i, -19) +
            (i
              ? badge(320, y + 5, k ? '1 份' : '2 份', 55, k ? pine : blue, k ? fog : ice)
              : t(297, y + 40, k ? '苯甲酸甲酯' : '乙酸苯酯', edge, 13))
          )
        }) +
        dash(13, 105, 347, 105, line, 1.6) +
        t(
          180,
          235,
          i ? '只有乙酸苯酯需要多消耗 1 份碱' : '两种酯共 0.15 mol，消耗 NaOH 共 0.21 mol',
          pine,
          14
        )
      )
    }
    workFigure(
      'C18-4_4',
      '比较两种酯的连接方式，分析混合物总耗碱量',
      extra,
      [
        [
          '找不同的那一份',
          '两种酯水解都先形成羧酸盐，按每摩尔酯消耗一摩尔碱计。乙酸苯酯还要形成苯酚钠，每摩尔额外消耗一摩尔碱。',
        ],
        [
          '从多耗量求比例',
          String.raw`多消耗的 $0.21-0.15=0.06\,\mathrm{mol}$ 碱，等于乙酸苯酯的物质的量。除以混合物中酯的总物质的量，得 $40\%$。`,
        ],
      ],
      252
    )
  }

  // C18-5. The broken line marks a retrosynthetic disconnection only.
  // These are atom maps, not reaction mechanisms or laboratory recipes.
  {
    function amine(i) {
      if (i === 2)
        return (
          rep(2, (k) => {
            const y = k ? 159 : 62
            return (
              (k
                ? t(86, y + 5, 'H₂N', blue, 16, 'end') +
                  bond(94, y, 141, y, 1, blue) +
                  t(148, y + 5, 'CH₂CH₃', blue, 16, 'start')
                : t(103, y + 5, 'H₃CCH₂', teal, 16, 'end') +
                  bond(109, y, 154, y) +
                  tracer(164, y) +
                  bond(164, y - 11, 164, y - 29, 2, teal, 5) +
                  species(164, y - 41, 'O', teal, 16) +
                  bond(174, y, 207, y) +
                  species(217, y, 'H', teal, 16)) +
              badge(289, y + 5, k ? '乙胺' : '丙醛', 85, k ? blue : pine, k ? ice : fog)
            )
          }) +
          dash(18, 104, 342, 104, line, 1.6) +
          t(180, 202, '丙醛提供 3 个碳，乙胺提供 2 个碳', edge, 14) +
          t(180, 232, '正向核对，目标产物的碳数为 5', pine, 15)
        )
      return (
        badge(180, 27, '已知含氮原料为乙胺', 212) +
        t(75, 105, 'H₃CCH₂', i ? teal : ink, 16, 'end') +
        bond(81, 100, 117, 100) +
        t(135, 105, 'CH₂', i ? teal : ink, 16) +
        bond(154, 100, 193, 100, 1, i ? brick : ink) +
        t(212, 105, 'NH', i ? blue : ink, 16) +
        bond(231, 100, 263, 100) +
        t(268, 105, 'CH₂CH₃', i ? blue : ink, 16, 'start') +
        (i
          ? dash(174, 65, 174, 138, brick, 1.9) +
            arrow(131, 116, 131, 154, teal, 2) +
            arrow(206, 116, 206, 154, blue, 2) +
            t(104, 179, '恢复为醛基', teal, 14) +
            t(255, 179, '补氢恢复乙胺', blue, 14)
          : consoleFace(46, 145, 268, 56, 'slate', paper) +
            t(180, 180, 'RCHO 的羰基碳转变为亚甲基碳', ink, 14)) +
        t(180, 232, i ? '切开的是丙基与氮之间的键' : '从氮向两侧数碳，找出乙基', edge, 14)
      )
    }
    fieldFigure(
      'C18-5',
      '按给定的还原胺化关系逆推醛的结构',
      String.raw`已知醛 $\ce{RCHO}$ 与乙胺按题设转化为 $\ce{RCH2NHCH2CH3}$。把目标产物与这个通式逐段比较，先认出原来就在乙胺中的碳氮键。`,
      amine,
      [
        ['找旧键'],
        [
          '断新键',
          '题给乙胺保留了右边的乙基和氮。左侧直接连氮的亚甲基来自醛基，把新形成的碳氮键沿虚线切开。',
        ],
        [
          '复原原料',
          String.raw`左侧片段末端的 $\ce{CH2}$ 恢复为 $\ce{CHO}$，得到丙醛。再按题给转化正向拼回，两侧碳数及氮的位置都相符。`,
        ],
      ],
      249
    )
    function amide(i) {
      if (i === 2)
        return (
          badge(180, 24, '恢复羧酸和胺的结构', 224) +
          species(98, 106, 'C', teal, 16) +
          bond(98, 95, 98, 77, 2, teal, 5) +
          species(98, 64, 'O', teal, 16) +
          bond(87, 106, 58, 106) +
          t(53, 111, 'H₃C', teal, 16, 'end') +
          bond(108, 106, 133, 106) +
          t(137, 111, 'OH', brick, 16, 'start') +
          t(235, 111, 'H₂N', blue, 16, 'end') +
          bond(240, 106, 271, 106) +
          t(275, 111, 'CH₂CH₃', blue, 16, 'start') +
          split(180, 51, 127) +
          badge(93, 166, '乙酸', 84) +
          badge(274, 166, '乙胺', 84, blue, ice) +
          t(180, 209, '按脱水关系核对原子组成', edge, 14) +
          t(180, 237, '仍需题设的适当反应条件', pine, 14)
        )
      return (
        badge(180, 25, '目标酰胺', 130) +
        species(133, 107, 'C', i ? teal : ink, 17) +
        bond(133, 96, 133, 76, 2, i ? teal : ink, 5) +
        species(133, 64, 'O', i ? teal : ink, 16) +
        bond(122, 107, 72, 107) +
        t(66, 112, 'H₃C', i ? teal : ink, 16, 'end') +
        bond(143, 107, 193, 107, 1, i ? brick : ink) +
        t(199, 112, 'NH', i ? blue : ink, 16, 'start') +
        bond(230, 107, 267, 107) +
        t(272, 112, 'CH₂CH₃', i ? blue : ink, 16, 'start') +
        (i
          ? dash(168, 65, 168, 147, brick, 1.9) +
            badge(94, 174, '来自酸的片段', 141) +
            badge(264, 174, '来自胺的片段', 142, blue, ice)
          : t(180, 174, '题设路线　羧酸与胺在适当条件下脱水', edge, 14)) +
        t(180, 225, i ? '酸中有 2 个碳，胺中也有 2 个碳' : '按目标产物的连接顺序核对原料', pine, 14)
      )
    }
    workFigure(
      'C18-5_0',
      '由目标酰胺反推羧酸与胺两种原料',
      amide,
      [
        [
          '切开新键',
          '新键连接羰基碳和氮。切开这根键，左侧酰基中包括羰基碳在内共有两个碳，右侧氮仍与一个乙基相连。',
        ],
        [
          '补回原子',
          String.raw`给酰基补羟基，给氮补氢，分别还原为 $\ce{CH3COOH}$ 和 $\ce{CH3CH2NH2}$。酸和胺直接混合可能先成盐，生成酰胺需适当条件。`,
        ],
      ],
      252
    )
    workFigure(
      'C18-5_1',
      '比较连续两次转化前后的碳原子来源',
      (i) => {
        if (!i)
          return (
            badge(180, 24, '按题给连接关系转化', 206) +
            t(62, 86, 'R—Br', ink, 16) +
            arrow(98, 81, 137, 81, teal, 2) +
            t(180, 86, 'R—C≡N', ink, 16) +
            arrow(223, 81, 258, 81, teal, 2) +
            t(303, 86, 'R—COOH', ink, 16) +
            consoleFace(47, 131, 266, 63, 'jade', paper) +
            t(180, 169, '起点　CH₃CH₂Br', ink, 17) +
            t(180, 228, '字母 R 表示转化中保留的烃基', edge, 14)
          )
        return (
          badge(180, 25, i === 1 ? '腈基中的碳' : '羧基中的碳', 168) +
          t(94, 106, 'H₃CCH₂', ink, 17, 'end') +
          bond(101, 101, 169, 101) +
          tracer(180, 101) +
          (i === 1
            ? bond(190, 101, 247, 101, 3, teal, 5) + species(259, 101, 'N', blue, 17)
            : bond(180, 90, 180, 65, 2, teal, 5) +
              species(180, 52, 'O', teal, 16) +
              bond(190, 101, 244, 101) +
              t(249, 106, 'OH', teal, 16, 'start')) +
          rep(3, (k) => ball(115 + k * 65, 162, 10, k === 2 ? 'jade' : 'slate')) +
          brace(105, 181, 190, '原有两个碳', edge, 22) +
          t(246, 203, '新增碳', teal, 14) +
          t(180, 235, i === 1 ? '乙基仍在，腈基多带入一个碳' : '羧基碳来自腈基，所得酸为丙酸', pine, 14)
        )
      },
      [
        [
          '数第一步的碳',
          String.raw`把 $\ce{CH3CH2Br}$ 与题给通式逐项对照，保留的烃基是乙基。腈基中的碳还要另计一个，所以第一步产物已有三个碳。`,
        ],
        [
          '追踪羧基碳',
          String.raw`第二步把腈基碳转化为羧基碳，碳原子总数不再增加。所得酸为 $\ce{CH3CH2COOH}$，即丙酸。`,
        ],
      ],
      249
    )
    // Aromatic ring and side-chain atoms share the same coordinates in
    // the aldehyde, acid and ester. Geometry here encodes connectivity.
    function cinnamoyl(y, end = 'H', mark = 0) {
      return (
        ring(47, y, 33, [0, 2, 4], ink, ink, 0) +
        bond(80, y, 102, y) +
        t(119, y + 5, 'CH', ink, 16) +
        bond(134, y, 159, y, 2, mark ? blue : ink, 5, 2.1) +
        t(175, y + 5, 'CH', ink, 16) +
        bond(190, y, 213, y) +
        species(224, y, 'C', mark ? teal : ink, 16) +
        bond(224, y - 11, 224, y - 28, 2, mark ? teal : ink, 5) +
        species(224, y - 40, 'O', mark ? teal : ink, 16) +
        bond(235, y, 258, y, 1, mark === 2 ? brick : ink) +
        (mark === 2 ? dash(246, y - 20, 246, y + 19, brick, 2) : '') +
        t(262, y + 5, end, mark ? plum : ink, 16, 'start')
      )
    }
    workFigure(
      'C18-5_2',
      '根据苯甲醛与乙醛的转化关系核对侧链加氢量',
      (i) => {
        if (!i)
          return (
            badge(180, 26, 'RCHO　对应苯甲醛', 192) +
            ring(100, 94, 45, [0, 2, 4], ink, ink, 0) +
            bond(145, 94, 181, 94) +
            t(188, 99, 'CHO', ink, 16, 'start') +
            t(279, 99, '＋ CH₃CHO', ink, 15) +
            t(180, 168, '题给有机产物　RCH=CHCHO', edge, 16) +
            t(180, 207, '只将侧链的双键和醛基完全加氢', pine, 14) +
            t(180, 230, '按 1 mol 有机产物计算', edge, 14)
          )
        if (i === 1)
          return (
            cinnamoyl(81, 'H', 1) +
            rep(2, (k) => {
              const x = k ? 224 : 146
              return (
                arrow(x, 100, x, 129, k ? teal : blue, 2) + t(x, 155, k ? 'C=O' : 'C=C', k ? teal : blue, 16)
              )
            }) +
            t(180, 197, '侧链中的两个双键分别连着哪些原子？', edge, 14) +
            t(180, 228, '题设限定苯环不加氢', pine, 14)
          )
        return (
          cinnamoyl(60, 'H', 1) +
          rep(2, (k) => puck(k ? 224 : 146, 100, 2, k ? 'jade' : 'azure', 7, 13)) +
          arrow(181, 105, 181, 139, teal, 2) +
          ring(76, 168, 30, [0, 2, 4], ink, ink, 0) +
          bond(106, 168, 135, 168) +
          t(142, 173, 'CH₂CH₂CH₂OH', ink, 17, 'start') +
          t(180, 229, '1 mol 产物的两个双键共需 2 mol 氢气', pine, 14)
        )
      },
      [
        [
          '代入苯基',
          String.raw`题给的 $\ce{R}$ 为 $\ce{C6H5}$，产物是 $\ce{C6H5CH=CHCHO}$。把醛基展开可以看到，除碳碳双键外还有一个羰基。`,
        ],
        [
          '逐处加氢',
          String.raw`每个 $\ce{C=C}$ 和每个 $\ce{C=O}$ 各需一个氢分子。按题设，苯环保持不变。所得醇为 $\ce{C6H5CH2CH2CH2OH}$。`,
        ],
      ],
      248
    )
    function route(i) {
      if (i === 2)
        return (
          rep(2, (k) => cinnamoyl(k ? 174 : 58, k ? 'OH' : 'H', 1)) +
          arrow(224, 82, 224, 116, teal, 1.9) +
          t(239, 105, '试剂乙', teal, 14, 'start') +
          t(180, 235, '只氧化醛基，保留蓝色的碳碳双键', pine, 14)
        )
      if (i === 3)
        return (
          rep(3, (k) => {
            const y = 32 + k * 79
            return (
              t(180, y, ['C₆H₅CHO ＋ CH₃CHO', 'C₆H₅CH=CHCHO', 'C₆H₅CH=CHCOOH'][k], ink, 16) +
              (k < 2
                ? arrow(180, y + 13, 180, y + 51, teal, 1.9) +
                  t(196, y + 37, k ? '试剂乙' : '条件甲', teal, 14, 'start')
                : '')
            )
          }) + t(180, 225, '再与乙醇酯化，得到目标产物', pine, 14)
        )
      return (
        badge(180, 24, '目标酯', 145) +
        cinnamoyl(95, 'OCH₂CH₃', i ? 2 : 0) +
        (i
          ? t(180, 163, '复原为酸和乙醇', edge, 15) +
            t(180, 197, 'C₆H₅CH=CHCOOH ＋ CH₃CH₂OH', ink, 16) +
            t(180, 232, '酸的碳架还需要一个含双键的前体', pine, 14)
          : t(180, 163, '原料　苯甲醛、乙醛、乙醇', ink, 15) +
            t(180, 199, '条件甲　两种醛按题给方式转化', edge, 14) +
            t(180, 229, '试剂乙　选择性氧化醛基', edge, 14))
      )
    }
    workFigure(
      'C18-5_3',
      '利用题给转化设计保留碳碳双键的合成路线',
      route,
      [
        [
          '从酯向前推',
          '从酰基碳与氧之间切开，恢复羧酸和乙醇。乙醇已在原料中，接下来应考虑怎样得到含碳碳双键的酸。',
        ],
        [
          '由酸推回醛',
          String.raw`条件甲可将苯甲醛和乙醛转化为 $\ce{C6H5CH=CHCHO}$。试剂乙只氧化醛基，得到 $\ce{C6H5CH=CHCOOH}$。酸性 $\ce{KMnO4}$ 还会氧化碳碳双键。`,
        ],
        [
          '正向核对',
          String.raw`先用条件甲，再用试剂乙。最后让所得羧酸与乙醇在浓硫酸催化、加热条件下酯化，得 $\ce{C6H5CH=CHCOOCH2CH3}$。`,
        ],
      ],
      248
    )
    function restore(i) {
      if (!i)
        return (
          t(180, 28, 'RCOOR′ ＋ NH₃ → RCONH₂ ＋ R′OH', ink, 16) +
          rep(2, (k) => {
            const x = k ? 266 : 94
            return (
              badge(x, 73, k ? '醇' : '酰胺', 107, k ? blue : pine, k ? ice : fog) +
              (k
                ? t(x, 108, 'R′OH', ink, 16) +
                  arrow(x, 118, x, 163, teal, 1.8) +
                  t(254, 148, '氧化', teal, 13, 'end') +
                  t(x, 187, 'CH₃COCH₃', ink, 16)
                : t(x, 147, 'CH₃CH₂CONH₂', ink, 16))
            )
          }) +
          split(180, 50, 153) +
          t(180, 231, '利用两种产物的信息反推原酯', edge, 14)
        )
      if (i === 1)
        return (
          badge(180, 28, '由丙酮反推醇', 156) +
          rep(2, (k) => {
            const y = k ? 177 : 96
            return (
              t(113, y + 5, 'H₃C', ink, 16, 'end') +
              bond(119, y, 165, y) +
              t(180, y + 5, k ? 'CH' : 'C', blue, 16) +
              bond(197, y, 241, y) +
              t(246, y + 5, 'CH₃', ink, 16, 'start') +
              (k
                ? bond(175, y + 11, 175, y + 31) + t(169, y + 47, 'OH', blue, 16, 'start')
                : bond(180, y - 11, 180, y - 27, 2, teal, 5) + species(180, y - 40, 'O', teal, 16))
            )
          }) +
          arrow(180, 114, 180, 153, teal, 2) +
          t(195, 140, '逆推', teal, 14, 'start') +
          t(49, 182, '2-丙醇', edge, 14)
        )
      return (
        badge(180, 25, '把丙酰基与醇中的氧相连', 251) +
        t(82, 101, 'H₃CCH₂', teal, 15, 'end') +
        bond(88, 96, 116, 96) +
        tracer(126, 96) +
        bond(126, 85, 126, 70, 2, teal, 5) +
        species(126, 58, 'O', teal, 15) +
        bond(136, 96, 178, 96, 1, brick, 4, 2.8) +
        tracer(188, 96, 'O', 'azure') +
        bond(198, 96, 225, 96) +
        t(231, 101, 'CH(CH₃)₂', blue, 15, 'start') +
        rep(2, (k) =>
          badge(k ? 255 : 90, 153, k ? '醇提供的部分' : '酰胺标明的部分', 145, k ? blue : pine, k ? ice : fog)
        ) +
        t(180, 202, 'CH₃CH₂COOCH(CH₃)₂', ink, 17) +
        t(180, 233, '丙酸异丙酯', pine, 14)
      )
    }
    workFigure(
      'C18-5_4',
      '分别从酰胺和醇的氧化产物推断原酯的两个片段',
      restore,
      [
        ['由酮定位羟基', '丙酮的羰基碳连接两个甲基。沿这一步逆推，相应的醇为 2-丙醇，羟基位于中间的碳上。'],
        [
          '复原酯键',
          String.raw`丙酰胺表明酰基为 $\ce{CH3CH2CO\bond{-}}$，2-丙醇提供 $\ce{\bond{-}OCH(CH3)2}$。将两部分连接，得到丙酸异丙酯。`,
        ],
      ],
      250
    )
  }

  // C19-1. A sugar tile denotes a mole ratio, never a molecular shape.
  {
    function syrup(y, kind, word) {
      const positive = kind === 'Cu',
        blueIodine = kind === 'I'
      return (
        tube(
          49,
          y,
          positive ? '#e4f3f0' : blueIodine ? '#31489a' : '#e3b063',
          73,
          28,
          0.65,
          positive
            ? crisp(
                f('M-12 -22H12V-12H10V-8H6V-5H-6V-8H-10V-12H-12Z', '#b84926') +
                  sediment(-12, -20, 24, 7, '#ce4f26', '#f69560')
              )
            : ''
        ) +
        t(84, y - 37, word, ink, 15, 'start') +
        t(
          84,
          y - 11,
          positive ? '出现砖红色沉淀' : blueIodine ? '变蓝' : '未变蓝',
          positive ? brick : blueIodine ? blue : edge,
          14,
          'start'
        )
      )
    }
    function checks(i) {
      if (!i)
        return (
          badge(180, 25, '忽略端基，按链节式计量', 232) +
          rep(5, (k) => {
            const x = 58 + k * 61
            return (
              (k ? bond(x - 47, 68, x - 13, 68, 1, edge, 4, 2.5) : '') + panel(x - 13, 55, 26, 26, 'ochre')
            )
          }) +
          t(180, 105, '淀粉链节　C₆H₁₀O₅', ink, 15) +
          arrow(180, 116, 180, 145, teal, 2) +
          t(196, 136, '水解，水参与反应', teal, 14, 'start') +
          rep(5, (k) => panel(45 + k * 61, 157, 26, 26, 'jade')) +
          t(180, 212, '葡萄糖　C₆H₁₂O₆', ink, 15) +
          t(180, 237, '图中每格表示等量的链节或葡萄糖', edge, 13)
        )
      if (i === 1)
        return (
          syrup(91, 'I', '第一份　检查剩余淀粉') +
          t(84, 105, '仍能检出淀粉', pine, 14, 'start') +
          dash(18, 122, 342, 122, line, 1.6) +
          syrup(209, 'Cu', '第二份　检查还原糖') +
          t(84, 223, '已有还原糖生成', pine, 14, 'start')
        )
      return (
        badge(180, 26, '碘液不变蓝时，能得出什么结论', 267) +
        syrup(131, 'clear', '第一份　未检出淀粉') +
        t(84, 151, '不能说明其他糖类的组成', edge, 14, 'start') +
        t(180, 191, '第二份若检出还原糖，仍可能含有麦芽糖', ink, 14) +
        t(180, 228, '单凭这两项不能证实产物只有葡萄糖', pine, 14)
      )
    }
    fieldFigure(
      'C19-1',
      '淀粉水解时的质量变化与两项检验的证据',
      String.raw`按淀粉链节式，每 $162\,\mathrm{g}$ 链节完全水解结合 $18\,\mathrm{g}$ 水，生成 $180\,\mathrm{g}$ 葡萄糖。增重来自参加反应的水。`,
      checks,
      [
        ['追踪增重'],
        [
          '对照两份',
          '起始样品为纯淀粉，分别检验剩余淀粉和生成的还原糖。若两项结果同时为阳性，说明水解已发生，但仍有淀粉剩余。',
        ],
        [
          '限定结论',
          '碘液不变蓝，只能说在检验条件下未检出淀粉。即使另一份含还原糖，也不能认定所有链节都已转化成葡萄糖。',
        ],
      ],
      253
    )
    function sugars(i) {
      return (
        rep(2, (k) => {
          const y = 59 + k * 103
          return (
            badge(60, y + 5, k ? '麦芽糖' : '蔗糖', 86, k ? blue : pine, k ? ice : fog) +
            (i
              ? arrow(115, y, 165, y, teal, 2) +
                t(140, y - 14, '水解', teal, 13) +
                rep(2, (j) => {
                  const x = 206 + 82 * j,
                    isGlucose = k === 1 || j === 0
                  return i === 1 || isGlucose
                    ? consoleFace(x - 37, y - 23, 74, 45, isGlucose ? 'jade' : 'ochre', paper) +
                        t(x, y + 5, isGlucose ? '葡萄糖' : '果糖', isGlucose ? teal : brick, 14)
                    : t(x, y + 5, '不计果糖', edge, 13)
                })
              : t(219, y - 6, 'C₁₂H₂₂O₁₁', ink, 17) + t(219, y + 23, '1 mol，完全水解', edge, 14))
          )
        }) +
        dash(18, 110, 342, 110, line, 1.6) +
        t(
          180,
          233,
          i === 2
            ? '只数葡萄糖　蔗糖与麦芽糖所得量之比为 1 ∶ 2'
            : i
              ? '每格表示 1 mol 单糖'
              : '按两种二糖各取 1 mol 比较',
          pine,
          14
        )
      )
    }
    workFigure(
      'C19-1_0',
      '等物质的量的两种二糖分别完全水解',
      sugars,
      [
        ['分清单糖种类', '蔗糖水解生成等量的葡萄糖和果糖。麦芽糖水解时，一个麦芽糖分子对应两个葡萄糖分子。'],
        [
          '只计葡萄糖',
          String.raw`题目不问全部单糖的量。蔗糖水解所得的果糖不计入葡萄糖，故两者所得葡萄糖的物质的量之比为 $1:2$。`,
        ],
      ],
      252
    )
    workFigure(
      'C19-1_1',
      '纯淀粉完全水解时链节与葡萄糖的质量关系',
      (i) => {
        if (i === 2)
          return (
            badge(180, 25, '0.50 mol 链节对应 0.50 mol 葡萄糖', 284) +
            rep(2, (k) => {
              const y = 67 + k * 82
              return (
                t(30, y, k ? '葡萄糖' : '纯淀粉', edge, 14, 'start') +
                t(330, y, k ? '90 g' : '81 g', ink, 16, 'end') +
                panel(30, y + 14, 270, 21, 'ochre') +
                (k ? panel(300, y + 14, 30, 21, 'azure') : '')
              )
            }) +
            t(180, 226, '多出的 9 g 来自水', blue, 15)
          )
        return (
          rep(2, (k) => {
            const x = k ? 268 : 92
            return (
              consoleFace(x - 72, 20, 144, 96, k ? 'jade' : 'ochre', paper) +
              t(x, 51, k ? '葡萄糖' : '淀粉链节', ink, 15) +
              t(x, 77, k ? 'C₆H₁₂O₆' : 'C₆H₁₀O₅', edge, 16) +
              t(x, 101, k ? '180 g/mol' : '162 g/mol', ink, 14) +
              t(x, 156, k ? (i ? '0.50 mol' : '质量待求') : i ? '0.50 mol' : '81 g', k ? teal : ink, 16)
            )
          }) +
          arrow(151, 150, 209, 150, teal, 1.9) +
          t(180, 207, i ? '81 g ÷ 162 g/mol = 0.50 mol' : '纯淀粉全部水解，忽略端基', pine, 15)
        )
      },
      [
        [
          '先算链节的量',
          String.raw`链节的物质的量为 $81/162=0.50\,\mathrm{mol}$。按链节式，葡萄糖的物质的量也是 $0.50\,\mathrm{mol}$。`,
        ],
        [
          '换算葡萄糖质量',
          String.raw`$m(\text{葡萄糖})=0.50\times180\,\mathrm{g}=90\,\mathrm{g}$。下条的总长度为上条的 $180/162$ 倍，其中蓝色表示水贡献的质量。`,
        ],
      ],
      245
    )
    function blocks(y, n, m, hue = 'jade') {
      return rep(n + m, (j) => panel(28 + 22 * j, y, 18, 22, j < n ? 'slate' : hue))
    }
    workFigure(
      'C19-1_2',
      '用混合二糖的总量和水解后的葡萄糖量反推组成',
      (i) => {
        if (i === 2)
          return (
            badge(180, 27, '每格 0.01 mol 二糖', 200) +
            rep(2, (k) => {
              const y = 58 + k * 65
              return (
                t(28, y + 7, k ? '麦芽糖　0.04 mol' : '蔗糖　0.06 mol', ink, 15, 'start') +
                (k ? blocks(y + 22, 0, 4) : blocks(y + 22, 6, 0))
              )
            }) +
            t(180, 219, '蔗糖占 0.06 ÷ 0.10 × 100% = 60%', pine, 15)
          )
        return (
          badge(180, 26, '每格 0.01 mol', 166) +
          rep(2, (k) => {
            const y = 68 + k * 74
            return (
              t(
                28,
                y,
                k ? '实测葡萄糖　0.14 mol' : i ? '假设全为蔗糖，得葡萄糖 0.10 mol' : '混合二糖　0.10 mol',
                ink,
                15,
                'start'
              ) + (k ? blocks(y + 15, i ? 10 : 0, i ? 4 : 14) : blocks(y + 15, 10, 0))
            )
          }) +
          t(180, 225, i ? '多出的 4 格来自麦芽糖多生成的葡萄糖' : '原料中只有蔗糖和麦芽糖', pine, 14)
        )
      },
      [
        [
          '先按全为蔗糖计',
          String.raw`若全为蔗糖，只产生 $0.10\,\mathrm{mol}$ 葡萄糖。每换入一摩尔麦芽糖，就比原来多一摩尔葡萄糖。差额 $0.04\,\mathrm{mol}$ 正是麦芽糖的量。`,
        ],
        [
          '返回蔗糖',
          String.raw`从混合二糖的总量中扣除麦芽糖，得蔗糖 $0.06\,\mathrm{mol}$。分母取原混合物的量，不用水解后葡萄糖的量。`,
        ],
      ],
      242
    )
    function error(i) {
      if (i === 2)
        return (
          syrup(91, 'I', '甲份　检验剩余淀粉') +
          t(84, 105, '碘液变蓝，说明仍有淀粉', pine, 14, 'start') +
          dash(13, 122, 347, 122, line, 1.6) +
          syrup(209, 'Cu', '乙份　检验还原糖') +
          t(84, 223, '两项同时出现，支持部分水解', pine, 14, 'start')
        )
      return (
        badge(180, 26, i ? '余酸影响氢氧化铜' : '学生原来的检验记录', 213) +
        beaker(26, 72, 74, 76, 0.63, 'water') +
        t(63, 175, i ? '仍有余酸' : '热的酸性液', ink, 14) +
        arrow(116, 116, 229, 116, teal, 2) +
        t(171, 78, '少量新制', edge, 14) +
        t(171, 102, 'Cu(OH)₂', blue, 15) +
        tube(288, 148, i ? '#bde6f4' : 'water', 79, 33, 0.6) +
        t(288, 175, i ? '可被酸溶解' : '未见砖红色', i ? blue : edge, 14) +
        t(180, 220, i ? '没有砖红色沉淀，未必是没有还原糖' : '取一份热的水解液，直接加入悬浊液', pine, 14)
      )
    }
    workFigure(
      'C19-1_3',
      '检查淀粉水解液的原检验记录和判断依据',
      error,
      [
        [
          '分析干扰',
          String.raw`余酸能消耗氢氧化铜，$\ce{Cu(OH)2 + 2H+ -> Cu^2+ + 2H2O}$。若检验条件不合适，即使有还原糖也可能看不到砖红色沉淀。`,
        ],
        [
          '对照两项证据',
          String.raw`冷却后分取两份。甲份用碘液检验淀粉，乙份先中和余酸并保持碱性，再用新制 $\ce{Cu(OH)2}$ 加热检验还原糖。两种阳性现象需分别观察。`,
        ],
      ],
      244
    )
    function same(i) {
      if (i === 2)
        return (
          badge(180, 29, '按相同质量比较葡萄糖的量', 234) +
          rep(2, (k) => {
            const y = 72 + k * 72
            return (
              t(22, y, k ? '淀粉水解后' : '葡萄糖直接溶解', edge, 14, 'start') +
              rep(9 + k, (j) => panel(25 + j * 27, y + 13, 22, 19, k ? 'azure' : 'jade')) +
              t(317, y + 29, k ? '10' : '9', ink, 16)
            )
          }) +
          t(180, 225, '两份所得葡萄糖的物质的量之比为 9 ∶ 10', pine, 14)
        )
      return (
        rep(2, (k) => {
          const x = k ? 265 : 95
          return (
            t(x, 35, k ? '纯淀粉' : '无水葡萄糖', ink, 15) +
            consoleFace(x - 61, 53, 122, 45, k ? 'azure' : 'jade') +
            t(x, 82, '质量 m', ivory, 16) +
            t(x, 127, k ? '链节 162 g/mol' : '180 g/mol', edge, 14) +
            arrow(x, 138, x, 165, teal, 2) +
            t(x, 187, i ? (k ? '(m/162) mol' : '(m/180) mol') : k ? '完全水解' : '直接溶解', ink, 15)
          )
        }) +
        split(180, 18, 174) +
        t(180, 227, i ? '各自用质量除以对应的摩尔质量' : 'm 表示两份原料各自以克计的质量数值', pine, 14)
      )
    }
    workFigure(
      'C19-1_4',
      '等质量葡萄糖与淀粉分别转化为葡萄糖溶液',
      same,
      [
        [
          '统一质量',
          String.raw`两份原料各取 $m\,\mathrm{g}$。左边按葡萄糖自身的摩尔质量计算。右边先按淀粉链节计算，再用每摩尔链节生成一摩尔葡萄糖。`,
        ],
        [
          '比较两个商',
          String.raw`所求之比为 $\dfrac{m}{180}:\dfrac{m}{162}=162:180=9:10$。图中每格表示相同的物质的量，只表示比例。`,
        ],
      ],
      244
    )
  }

  // C19-2. Swapping the left/right residues moves the methyl branch,
  // not the amino and carboxyl ends. No spatial conformation is implied.
  {
    function two(y, reverse = false) {
      const x = reverse ? 88 : 238
      return (
        t(17, y + 5, 'H₂N', ink, 15, 'start') +
        bond(50, y, 73, y) +
        species(91, y, reverse ? 'CH' : 'CH₂', ink, 15) +
        bond(109, y, 134, y) +
        tracer(144, y, 'C', 'jade') +
        bond(144, y - 11, 144, y - 32, 2, ink, 5) +
        species(144, y - 44, 'O', ink, 15) +
        bond(154, y, 175, y, 1, teal, 4, 2.5) +
        species(192, y, 'NH', teal, 15) +
        bond(209, y, 223, y) +
        species(240, y, reverse ? 'CH₂' : 'CH', ink, 15) +
        bond(258, y, 282, y) +
        t(287, y + 5, 'COOH', ink, 15, 'start') +
        bond(x - 2, y + 10, x - 2, y + 30, 1, blue) +
        t(x - 7, y + 47, 'CH₃', blue, 15, 'start')
      )
    }
    function chain(x, y, n, step, marked = false, broken = false, hue = 'slate') {
      return (
        (broken
          ? ''
          : rep(n - 1, (j) => {
              const u = x + j * step
              return (
                bond(u + 6, y, u + step - 6, y, 1, marked ? teal : ink, 4, 3) +
                (marked ? l(u + step / 2 - 4, y + 8, u + step / 2 + 4, y - 8, brick, 2.1) : '')
              )
            })) + rep(n, (j) => ball(x + step * j, y, 9, hue))
      )
    }
    function necklace(x, y, n, R, shade = 'jade') {
      const pts = polygon(x, y, R, n, -90)
      return skeleton(pts, [], edge, 4, 2.8) + pts.map((v) => ball(...v, 9, shade)).join('')
    }
    function bonds(i) {
      if (!i)
        return (
          badge(180, 25, '开链二肽的局部连接', 204) +
          two(103) +
          arrow(187, 150, 166, 110, teal, 1.9) +
          t(196, 165, '肽键', teal, 14) +
          t(180, 204, '找到羰基碳和氮之间相连的单键', edge, 14) +
          t(180, 234, '一个肽键完全水解需要一个水分子', pine, 14)
        )
      return (
        chain(26, 95, 4, 40) +
        necklace(270, 95, 3, 44) +
        rep(2, (k) => {
          const x = k ? 270 : 86
          return (
            badge(x, 24, k ? '环状三肽' : '开链四肽', 132, k ? pine : blue, k ? fog : ice) +
            t(x, 162, i === 1 ? (k ? '3 个残基，3 个键' : '4 个残基，3 个键') : '消耗 3 mol 水', edge, 14) +
            (i === 2 ? rep(3, (j) => droplet(x - 26 + 26 * j, 192, 'water', 1.18)) : '')
          )
        }) +
        split(179, 12, 184) +
        t(180, 232, i === 1 ? '小球表示残基，实线表示肽键' : '各 1 mol 肽，完全水解共需水 108 g', pine, 14)
      )
    }
    fieldFigure(
      'C19-2',
      '从结构式中的肽键到开链、环肽的计数',
      String.raw`普通肽键位于 $\ce{\bond{-}CO\bond{-}NH\bond{-}}$ 中。图中方格标出羰基碳，绿色短线标出它与氮之间的肽键。`,
      bonds,
      [
        ['找肽键'],
        ['比较连接', '一条开链两端不相连，肽键数比残基数少一。环肽的首尾相连，肽键数和残基数相等。'],
        [
          '折算水量',
          String.raw`各取 $1\,\mathrm{mol}$，两者含有的肽键均为 $3\,\mathrm{mol}$。完全水解共需 $6\,\mathrm{mol}$ 水，质量为 $6\times18=108\,\mathrm{g}$。`,
        ],
      ],
      251
    )
    workFigure(
      'C19-2_0',
      '直链五肽完全水解时的连接变化',
      (i) => {
        return (
          badge(180, 26, i === 2 ? '完全水解，得到 5 个氨基酸分子' : '直链五肽，两个端点没有相连', 273) +
          chain(43, 106, 5, 68, i === 1, i === 2) +
          rep(i === 2 ? 4 : 5, (j) => {
            const x = (i === 2 ? 77 : 43) + 68 * j
            return i === 2 ? droplet(x, 71, 'water', 1.22) : t(x, 76, j + 1, edge, 14)
          }) +
          (i === 1
            ? rep(4, (k) => badge(77 + 68 * k, 153, '键 ' + (k + 1), 50, brick, warm, 13))
            : t(180, 158, i === 2 ? '每个水解位置用去一个水分子' : '每个圆点代表一个残基', edge, 14)) +
          t(
            180,
            212,
            i === 1
              ? '斜线标出了 4 处需要水解的肽键'
              : i === 2
                ? '1 mol 直链五肽消耗 4 mol 水'
                : '题中按 1 mol 五肽计算',
            pine,
            14
          )
        )
      },
      [
        ['找连接点', '直链相邻的两个残基之间有一个肽键。从左数到右，第五个残基后不再有下一个残基。'],
        [
          '换算耗水量',
          String.raw`五个残基之间有四个肽键。每摩尔肽键完全水解消耗一摩尔水，故每摩尔直链五肽消耗 $4\,\mathrm{mol}$ 水。`,
        ],
      ],
      231
    )
    workFigure(
      'C19-2_1',
      '甘氨酸和丙氨酸形成的开链二肽',
      (i) => {
        if (!i)
          return (
            rep(2, (k) => {
              const y = 57 + k * 95
              return (
                badge(64, y + 5, k ? '丙氨酸' : '甘氨酸', 99, k ? blue : pine, k ? ice : fog) +
                t(226, y + 5, k ? 'H₂NCH(CH₃)COOH' : 'H₂NCH₂COOH', ink, 16)
              )
            }) +
            dash(17, 105, 343, 105, line, 1.6) +
            t(180, 213, '每种氨基酸各一个分子，只考虑开链二肽', edge, 14)
          )
        return (
          badge(180, 26, i === 1 ? '甘氨酸在氨基端' : '丙氨酸在氨基端', 185) +
          two(103, i === 2) +
          t(180, 193, i === 1 ? '甘氨酰丙氨酸' : '丙氨酰甘氨酸', ink, 15) +
          t(
            180,
            226,
            i === 1 ? '甲基所在的残基靠近羧基端' : '甲基改在氨基端一侧，共有 2 种连接顺序',
            pine,
            14
          )
        )
      },
      [
        ['固定氨基端', '把带游离氨基的一端写在左边。左端为甘氨酸时，丙氨酸中的甲基跟随右边的残基。'],
        [
          '交换两个残基',
          '仍把氨基端写在左边，改由丙氨酸占据这一端。此时甲基与两端的位置关系改变，图中的两个二肽不能通过翻转纸面重合。',
        ],
      ],
      244
    )
    function twoChains(i) {
      if (i === 2)
        return (
          badge(180, 27, '相对分子质量的变化', 216) +
          t(51, 80, '原料', edge, 15) +
          t(175, 80, '9600', ink, 17) +
          t(51, 125, '脱水', edge, 15) +
          t(175, 125, '− 78 × 18', brick, 17) +
          l(23, 146, 327, 146, edge, 1.7) +
          t(51, 181, '产物', edge, 15) +
          consoleFace(110, 156, 131, 42, 'jade') +
          t(175, 183, '8196', ivory, 17) +
          t(180, 227, '只扣除形成肽键所脱的水', pine, 14)
        )
      return (
        badge(180, 26, '两条开链　共 80 个残基', 227) +
        rep(2, (k) => {
          const y = 71 + 73 * k
          return (
            t(34, y + 5, k ? '乙' : '甲', ink, 15) +
            chain(78, y, 2, 31, false, false, k ? 'azure' : 'slate') +
            dash(120, y, 160, y, gray, 2, '2 5') +
            chain(172, y, 2, 31, false, false, k ? 'azure' : 'slate') +
            t(279, y + 5, i ? (k ? 'b − 1 个键' : 'a − 1 个键') : k ? 'b 个残基' : 'a 个残基', edge, 14)
          )
        }) +
        t(180, 199, i ? '(a − 1) ＋ (b − 1) = 80 − 2' : 'a ＋ b = 80', pine, 16) +
        t(180, 230, i ? '共 78 个肽键，中间点线表示省略部分' : '原料合计 9600，点线表示省略部分', edge, 13)
      )
    }
    workFigure(
      'C19-2_2',
      '由两条开链的残基总数计算脱水后的相对分子质量',
      twoChains,
      [
        [
          '分别减一',
          String.raw`两条链不一定等长。设各有 $a$、$b$ 个残基，肽键总数为 $(a-1)+(b-1)=a+b-2=78$，具体链长不影响总数。`,
        ],
        [
          '减去失水部分',
          String.raw`每形成一个肽键脱去一个水分子。相对分子质量从游离氨基酸的合计值中扣除 $78\times18$，得到 $8196$。`,
        ],
      ],
      248
    )
    function cyclic(i) {
      if (i <= 1)
        return (
          badge(180, 26, '一个肽分子，由下列原料脱水形成', 271) +
          rep(2, (k) => {
            const y = 72 + 56 * k
            return (
              t(54, y + 5, k ? '丙氨酸' : '甘氨酸', ink, 15) +
              puck(155, y, k ? 2 : 4, k ? 'azure' : 'jade', 9, 24) +
              t(
                282,
                y + 5,
                i ? (k ? '2 × 89' : '4 × 75') : k ? '相对分子质量 89' : '相对分子质量 75',
                edge,
                13
              )
            )
          }) +
          dash(12, 162, 348, 162, line, 1.6) +
          t(180, 195, i ? '原料合计 478，脱水后为 370' : '该肽的相对分子质量为 370', ink, 15) +
          t(180, 228, i ? '(478 − 370) ÷ 18 = 6' : '相对分子质量只因肽键脱水而减小', pine, 14)
        )
      if (i === 2)
        return (
          necklace(96, 107, 6, 64) +
          t(96, 112, '环状', pine, 15) +
          t(258, 75, '6 个残基', ink, 15) +
          t(258, 112, '6 个肽键', ink, 15) +
          rep(6, (j) => droplet(203 + j * 22, 151, 'water', 1.12)) +
          t(180, 205, '1 mol 环肽完全水解需要 6 mol 水', pine, 14) +
          t(180, 233, '小球只表示残基，不指定排列顺序', edge, 13)
        )
      return rep(2, (k) => {
        const y = 67 + 110 * k
        const pts = [
          [96, y + 23],
          [121, y - 23],
          [165, y - 23],
          [190, y + 23],
          [235, y + 23],
          [260, y - 23],
        ]
        return (
          (k
            ? chain(81, y, 6, 40, false, true)
            : rep(5, (j) => bond(...pts[j], ...pts[j + 1], 1, ink, 4, 2.5)) +
              rep(6, (j) => ball(...pts[j], 9, 'jade'))) +
          t(180, y + 61, k ? '完全水解，肽键全部断开' : '蛋白质变性，肽键可以保留', k ? edge : teal, 14)
        )
      })
    }
    workFigure(
      'C19-2_3',
      '从氨基酸组成和肽的相对分子质量判断链的连接方式',
      cyclic,
      [
        [
          '由失水量数键',
          String.raw`游离氨基酸的相对分子质量之和为 $4\times75+2\times89=478$。与 $370$ 相差 $108$，对应六个水分子，形成六个肽键。`,
        ],
        [
          '判断是否成环',
          '六个残基连成一条开链只能形成五个肽键。实际多一个，说明首尾相接成环。完全水解要把这六个肽键全部断开。',
        ],
        [
          '区分变性与水解',
          '本幅另用一条简化的开放链说明两者的区别。蛋白质变性主要改变空间结构，不能据此认定所有肽键都已水解。',
        ],
      ],
      254
    )
    function unknown(i) {
      if (i === 2)
        return (
          badge(180, 27, '两种残基各 5 个，合计 10 个', 250) +
          chain(35, 94, 10, 32, true) +
          t(180, 139, '只表示连接关系，不指定两种残基的次序', edge, 13) +
          t(180, 187, '开链末端没有首尾相连', edge, 14) +
          t(180, 224, '10 个残基之间共有 9 个肽键', pine, 15)
        )
      return (
        badge(180, 26, '单条开链，肽的相对分子质量为 658', 302) +
        rep(2, (k) => {
          const x = k ? 266 : 94
          return (
            consoleFace(x - 70, 50, 140, 87, k ? 'azure' : 'jade', paper) +
            t(x, 80, k ? '丙氨酸' : '甘氨酸', ink, 15) +
            t(x, 114, i ? (k ? '89x' : '75x') : k ? '相对分子质量 89' : '相对分子质量 75', edge, 14)
          )
        }) +
        t(180, 177, i ? '合计 2x 个残基，脱去 2x − 1 个水分子' : '两种残基数相同，设各有 x 个', ink, 14) +
        t(180, 218, i ? '75x ＋ 89x − 18(2x − 1) = 658' : '只考虑形成肽键时的失水', pine, 15)
      )
    }
    workFigure(
      'C19-2_4',
      '两种残基等量时，怎样由相对分子质量反推肽键数',
      unknown,
      [
        [
          '按一种残基设未知数',
          String.raw`每种残基各有 $x$ 个。游离氨基酸的相对分子质量之和是 $(75+89)x$。一条开链形成 $2x-1$ 个肽键，脱去同样数目的水分子。`,
        ],
        [
          '解出残基数再减一',
          String.raw`化简得 $128x+18=658$，所以 $x=5$。两种残基合计十个，对应九个肽键。两种残基数目相同不表示它们一定交替排列。`,
        ],
      ],
      245
    )
  }

  // C19-3. Composition and fully paired totals. Grouping by base is
  // always a count, never an order along a strand.
  {
    function pentose(x, y, word) {
      const outline = 'M' + x + ' ' + (y - 29) + 'l32 22 -12 32h-40l-12 -32Z'
      return p(outline, teal, 2, fog) + t(x, y + 7, word, pine, 14)
    }
    function base(x, y, word, hue = 'jade') {
      return panel(x - 16, y - 16, 32, 32, hue) + label(x, y + 5, word, ink, 15)
    }
    function components(y, sugar, word) {
      return (
        badge(56, y + 5, '磷酸', 70, plum, lilac) +
        bond(91, y, 149, y) +
        pentose(178, y, '糖') +
        bond(207, y, 252, y) +
        badge(293, y + 5, word, 82, blue, ice) +
        t(178, y + 50, sugar, edge, 14)
      )
    }
    function lesson(i) {
      if (i < 2)
        return (
          badge(180, 26, i ? '典型 RNA 的核苷酸' : '典型 DNA 的核苷酸', 217) +
          components(95, i ? '核糖' : '脱氧核糖', '碱基') +
          rep(4, (k) =>
            base(86 + k * 63, 185, (i ? 'AUGC' : 'ATGC')[k], ['jade', 'ochre', 'azure', 'iris'][k])
          ) +
          t(180, 233, '一分子核苷酸含一种碱基，框中列出四种可能', edge, 13)
        )
      const values = i === 2 ? [42, 18, 13, 27] : [60, 60, 40, 40]
      return (
        badge(180, 26, i === 2 ? '只统计甲链　100 个碱基' : '计入互补链　200 个碱基', 243) +
        rep(4, (k) => {
          const y = 63 + 38 * k,
            width = 3.8 * values[k]
          return (
            t(32, y + 5, 'ATGC'[k], ink, 15) +
            panel(61, y - 9, width, 18, ['jade', 'ochre', 'azure', 'iris'][k]) +
            t(320, y + 5, values[k], edge, 15)
          )
        }) +
        t(
          180,
          230,
          i === 2 ? '单链内，A 与 T 的个数可以不同' : '双链充分配对时，A 与 T、G 与 C 各自等量',
          pine,
          14
        )
      )
    }
    fieldFigure(
      'C19-3',
      '先比较五碳糖，再判断碱基计数的范围',
      '每个核苷酸都含磷酸、五碳糖和一种含氮碱基。典型 DNA 的五碳糖是脱氧核糖，图中各部分只表示组成和连接关系。',
      lesson,
      [
        ['DNA 组成'],
        ['RNA 组成', '典型 RNA 含核糖，用尿嘧啶 U 代替典型 DNA 中的胸腺嘧啶 T。A、G、C 为两者共有的碱基。'],
        [
          '统计一条链',
          '这里是一个假想双链 DNA 中甲链的分类计数。甲链有四十二个 A，另一条链就有四十二个 T，甲链自身的 T 只有十八个。',
        ],
        [
          '统计两条链',
          '把两条互补链的数字按碱基种类相加，A 和 T 都有六十个，G 和 C 各有四十个。充分配对不要求四种碱基的数量都相等。',
        ],
      ],
      251
    )
    function oxygen(i) {
      if (i === 1)
        return (
          badge(180, 27, '只看发生改变的局部', 203) +
          rep(2, (k) => {
            const y = 79 + k * 89
            return (
              badge(59, y + 5, k ? '替换后' : '替换前', 84, k ? blue : pine, k ? ice : fog) +
              species(141, y, 'C', ink, 17) +
              bond(151, y, k ? 286 : 211, y) +
              (k ? '' : species(223, y, 'O', brick, 17) + bond(234, y, 286, y)) +
              species(297, y, 'H', teal, 17)
            )
          }) +
          t(180, 225, '局部仍有 1 个氢，氧原子少 1 个', pine, 14)
        )
      return (
        badge(180, 27, i ? '脱氧核糖　C₅H₁₀O₄' : '核糖　C₅H₁₀O₅', 201) +
        rep(3, (k) => {
          const n = [5, 10, i ? 4 : 5][k],
            y = 72 + 47 * k
          return (
            t(29, y + 5, 'CHO'[k], ink, 16) +
            rep(n, (j) => ball(64 + 23 * j, y, 8, ['slate', 'azure', 'clay'][k])) +
            t(318, y + 5, n + ' 个', ink, 14)
          )
        }) +
        t(180, 223, i ? '分子中碳和氢的数目都没有改变' : '把一个羟基换成氢原子', pine, 14)
      )
    }
    workFigure(
      'C19-3_0',
      '比较核糖与脱氧核糖的组成差别',
      oxygen,
      [
        [
          '逐个数原子',
          String.raw`原来的 $\ce{\bond{-}OH}$ 本身含有一个氢，换上的 $\ce{\bond{-}H}$ 也有一个氢。氢原子总数保持不变。`,
        ],
        [
          '写分子式',
          String.raw`只少一个氧原子，所以由 $\ce{C5H10O5}$ 得到 $\ce{C5H10O4}$。小球只是计数标记，不表示分子内原子的排列。`,
        ],
      ],
      243
    )
    function checkSugar(i) {
      if (i === 1)
        return (
          badge(180, 28, '比较典型组成', 189) +
          rep(2, (k) => {
            const y = 84 + k * 91
            return (
              t(48, y + 5, k ? 'RNA' : 'DNA', ink, 16) +
              t(145, y + 5, k ? '核糖' : '脱氧核糖', k ? teal : edge, 14) +
              rep(4, (j) => {
                const x = 218 + 34 * j
                return (
                  panel(x - 13, y - 14, 26, 28, j === 1 ? (k ? 'jade' : 'ochre') : 'slate') +
                  label(x, y + 5, (k ? 'AUGC' : 'ATGC')[j], ink, 14)
                )
              })
            )
          }) +
          dash(18, 130, 342, 130, line, 1.6) +
          t(180, 233, '先辨认糖，再看 T 或 U', pine, 14)
        )
      return (
        badge(180, 27, i ? '两项证据相符' : '待辨认的核酸', 173) +
        components(87, '五碳糖', '含氮碱基') +
        t(180, 176, '水解产物中检出核糖和尿嘧啶', ink, 15) +
        t(180, 221, i ? '与典型 RNA 的组成相符' : '尿嘧啶用字母 U 表示', pine, 15)
      )
    }
    workFigure(
      'C19-3_1',
      '依据彻底水解所得的五碳糖和碱基辨认核酸',
      checkSugar,
      [
        [
          '对照典型组成',
          'DNA 的糖是脱氧核糖，典型碱基中有 T。RNA 的糖是核糖，典型碱基中有 U。磷酸为两类核酸共有。',
        ],
        [
          '核实两条线索',
          '检出的糖为核糖，还检出了尿嘧啶 U，因此按典型组成判为 RNA。不能仅凭一种共有成分判断。',
        ],
      ],
      249
    )
    workFigure(
      'C19-3_2',
      '由双链整体的碱基占比求另一种碱基的个数',
      (i) => {
        const rows = !i
          ? [
              ['A', 72, 'jade'],
              ['其余', 168, 'slate'],
            ]
          : i === 1
            ? [
                ['A', 72, 'jade'],
                ['T', 72, 'ochre'],
                ['G 和 C', 96, 'slate'],
              ]
            : [
                ['A', 72, 'jade'],
                ['T', 72, 'ochre'],
                ['G', 48, 'azure'],
                ['C', 48, 'iris'],
              ]
        let x = 24
        return (
          badge(180, 27, '充分配对，两链合计 240 个碱基', 260) +
          rows
            .map(([name, n, hue], j) => {
              const w = 1.3 * n,
                u = x + w / 2
              x += w
              return (
                t(u, 80, name, ink, 15) +
                panel(u - w / 2, 93, w, 29, hue) +
                t(u, 149, i ? n + ' 个' : j ? '待分配' : '30%', edge, 14)
              )
            })
            .join('') +
          t(
            180,
            193,
            ['A 与 T 配对，G 与 C 配对', 'A、T 各占 30%，余下 40%', 'G 和 C 各占全部碱基的 20%'][i],
            edge,
            14
          ) +
          t(
            180,
            226,
            ['条形总长表示两条链的碱基总数', '240 − 72 − 72 = 96', '96 ÷ 2 = 48，G 有 48 个'][i],
            pine,
            14
          )
        )
      },
      [
        [
          '先求 A 和 T',
          String.raw`每个 A 都有一个 T 配对，所以两者各为 $240\times30\%=72$ 个。剩下的 $96$ 个碱基全是 G 或 C。`,
        ],
        ['再平分余量', '每一对 G 与 C 恰有一个 G。把这九十六个碱基平均分成两份，得到四十八个 G。'],
      ],
      245
    )
    function polymers(i) {
      if (i === 2)
        return (
          badge(180, 26, '反例　假设只统计一条链', 241) +
          rep(4, (k) => {
            const x = 61 + 80 * k,
              n = [4, 2, 3, 1][k]
            return (
              rep(n, (j) => panel(x - 13, 143 - 22 * j, 26, 18, ['jade', 'ochre', 'azure', 'iris'][k])) +
              t(x, 186, 'ATGC'[k] + '　' + n, ink, 15)
            )
          }) +
          t(180, 217, '四种碱基均有，A 和 T 的数目仍可不同', edge, 14) +
          t(180, 243, '还需知道是否为完全配对的双链整体', pine, 14)
        )
      if (!i)
        return (
          rep(2, (k) => {
            const y = k ? 168 : 67,
              x = 213
            return (
              badge(44, y + 6, k ? 'Y' : 'X', 42) +
              consoleFace(80, y - 46, 265, 91, k ? 'azure' : 'jade', paper) +
              t(x, y - 6, k ? '仅有多种' : '磷酸、脱氧核糖', edge, 15) +
              t(x, y + 21, k ? 'α-氨基酸' : 'A、T、G、C', ink, 16)
            )
          }) + t(180, 244, '题给的是充分水解后的产物种类', pine, 14)
        )
      return (
        badge(36, 66, 'X', 40) +
        pentose(121, 61, '糖') +
        pentose(277, 61, '糖') +
        bond(149, 61, 183, 61) +
        bond(215, 61, 249, 61) +
        ball(199, 61, 16, 'iris') +
        label(199, 66, 'P', ink, 15) +
        t(193, 115, 'DNA　核苷酸间由磷酸二酯键连接', teal, 14) +
        dash(16, 133, 344, 133, line, 1.6) +
        badge(36, 189, 'Y', 40) +
        bond(91, 184, 146, 184) +
        tracer(156, 184) +
        bond(156, 173, 156, 162, 2, ink, 5) +
        species(156, 151, 'O', ink, 15) +
        bond(166, 184, 219, 184, 1, teal, 4, 2.5) +
        species(236, 184, 'NH', teal, 16) +
        bond(254, 184, 306, 184) +
        t(192, 233, '多肽或蛋白质　主链含肽键', pine, 14)
      )
    }
    workFigure(
      'C19-3_3',
      '由两份高分子样品的水解产物辨认主链及其连接',
      polymers,
      [
        [
          '辨认主链',
          String.raw`X 的五碳糖为脱氧核糖，支持 DNA。图中 P 表示磷酸部分。Y 只得到多种 $\alpha$-氨基酸，支持多肽或蛋白质，其主链含肽键。`,
        ],
        [
          '判断证据是否充分',
          '列出碱基种类不能说明原来有几条链、是否完全配对。图中的假想计数也有四种碱基，却不能满足 A 与 T 等量。',
        ],
      ],
      260
    )
    function hydrogen(i) {
      if (!i)
        return (
          badge(180, 26, '100 对碱基，链间共 246 个氢键', 268) +
          rep(2, (k) => {
            const y = 81 + 76 * k
            return (
              base(67, y, k ? 'G' : 'A', k ? 'azure' : 'jade') +
              base(220, y, k ? 'C' : 'T', k ? 'iris' : 'ochre') +
              rep(k ? 3 : 2, (j) =>
                dash(84, y + 11 * (j - (k ? 1 : 0.5)), 203, y + 11 * (j - (k ? 1 : 0.5)), gray, 1.9, '4 4')
              ) +
              t(288, y + 5, k ? '3 个' : '2 个', ink, 15)
            )
          }) +
          t(180, 224, '每条虚线表示一个氢键', edge, 14)
        )
      if (i === 1)
        return (
          rep(2, (k) => {
            const y = k ? 132 : 44,
              u = 30 + 1.2 * 200
            return (
              t(30, y, k ? '实际记录' : '若全是 A 与 T', edge, 14, 'start') +
              t(325, y, k ? '246 个氢键' : '200 个氢键', ink, 14, 'end') +
              panel(30, y + 15, 240, 21, 'jade') +
              (k ? panel(u, y + 15, 1.2 * 46, 21, 'azure') : '')
            )
          }) + t(180, 217, '蓝色部分比假设多出 46 个氢键', blue, 14)
        )
      return (
        badge(180, 27, '每多 1 对 G 与 C，多 1 个氢键', 262) +
        rep(2, (k) => {
          const x = k ? 261 : 111
          return (
            t(x, 77, k ? 'G 与 C' : 'A 与 T', ink, 14) +
            panel(k ? 192 : 30, 96, k ? 138 : 162, 28, k ? 'azure' : 'jade') +
            t(x, 154, k ? '46 对' : '54 对', edge, 15)
          )
        }) +
        t(180, 195, '每对 G 与 C 只含一个 C', edge, 14) +
        t(180, 226, '两链合计有 46 个 C', pine, 15)
      )
    }
    workFigure(
      'C19-3_4',
      '利用两类碱基对的氢键数差异反推组成',
      hydrogen,
      [
        [
          '先设最低值',
          String.raw`假设全部是 A 与 T，就只有 $100\times2=200$ 个氢键。实际记录多出 $246-200=46$ 个。`,
        ],
        [
          '用差额数配对',
          '每把一对 A 与 T 换成一对 G 与 C，氢键数就多一个。故有四十六对 G 与 C，每对贡献一个 C。',
        ],
      ],
      244
    )
  }

  // C20-1. In a single alkene-derived unit, only the two end bonds
  // turn back into a second shared pair. The ester oxygen in the
  // vinyl acetate unit is on the chain side of the hydrolysed bond.
  {
    function viewer(msg, y = 28) {
      return (
        shelf(14, y - 3, 346, 7, 'slate') +
        rep(2, (j) => panel(30 + 271 * j, y - 13, 28, 26, 'ochre') + bolt(44 + 271 * j, y)) +
        badge(180, y + 5, msg, 229, pine, fog)
      )
    }
    function origin(y, side, i) {
      const free = i === 2
      const x = 206
      const cut = side === 'propene' ? y - 29 : y - 70
      const tone = i ? teal : ink
      const c = side === 'propene' ? 'CH' : 'C'
      return (
        (free
          ? ''
          : repeatBrackets(53, 307, cut, y + 72) +
            bond(34, y, 96, y, 1, tone) +
            bond(side === 'propene' ? 227 : 217, y, 326, y, 1, tone)) +
        (i === 1
          ? rep(2, (k) => {
              const a = k ? 291 : 69
              return l(a - 6, y + 11, a + 6, y - 11, brick, 2.5)
            })
          : '') +
        species(115, y, free ? 'H₂C' : 'CH₂', ink, 17) +
        bond(135, y, x - 11, y, free ? 2 : 1, tone, 5, 2.4) +
        t(x - 6, y + 5, c, ink, 17, 'start') +
        (side !== 'propene' ? bond(x, y - 12, x, y - 35) + t(x - 6, y - 41, 'CH₃', ink, 16, 'start') : '') +
        bond(x, y + 12, x, y + 36) +
        (side === 'methacrylate'
          ? species(x, y + 50, 'C', ink, 16) +
            bond(x - 11, y + 50, x - 43, y + 50, 2, ink, 4.9) +
            species(x - 55, y + 50, 'O', ink, 16) +
            bond(x + 10, y + 50, x + 27, y + 50) +
            t(x + 32, y + 55, 'OCH₃', blue, 16, 'start')
          : t(x - 6, y + 53, 'CH₃', blue, 16, 'start'))
      )
    }
    function four(y, free) {
      const xs = [63, 140, 218, 295]
      return (
        (free ? '' : repeatBrackets(29, 330, y - 29, y + 29) + bond(15, y, 45, y) + bond(313, y, 345, y)) +
        rep(4, (j) => {
          const x = xs[j],
            double = free ? j !== 1 : j === 1
          return (
            panel(x - 12, y - 64, 24, 23, 'slate') +
            label(x, y - 47, j + 1, ink, 14) +
            species(x, y, !j && free ? 'H₂C' : !j || j === 3 ? 'CH₂' : 'CH', ink, 16) +
            (j < 3 ? bond(x + 18, y, xs[j + 1] - 18, y, double ? 2 : 1, double ? blue : ink, 5, 2.2) : '')
          )
        })
      )
    }
    fieldFigure(
      'C20-1',
      '从加聚链节复原双键的位置',
      '这是由一种单烯形成的聚合物。沿两端伸出方括号的键走，经过的两个碳属于主链。与右侧主链碳相连的两个甲基是侧基。',
      (i) => {
        if (i <= 1)
          return (
            viewer(i ? '单烯的双键复原' : '单烯加聚的链节') +
            origin(132, 'isobutene', i + 1) +
            t(180, 242, i ? 'CH₂=C(CH₃)₂' : '斜线标出通向相邻链节的两根键', pine, 15)
          )
        return (
          viewer(i === 2 ? '1,4-加聚的链节' : '复原的共轭二烯') +
          four(133, i === 3) +
          t(180, 205, i === 2 ? '中间是 2、3 号碳之间的双键' : '两个双键之间有一个单键', edge, 14) +
          t(
            180,
            240,
            i === 2 ? '两端分别由 1、4 号碳连接邻单元' : '1、2 之间和 3、4 之间各有一个双键',
            pine,
            14
          )
        )
      },
      [
        ['认主链'],
        [
          '复原单烯',
          String.raw`去掉伸向相邻链节的两根单键，主链中的两个碳便各少一根键。把两者间的单键改成双键，得到 $\ce{CH2=C(CH3)2}$。`,
        ],
        [
          '对照二烯',
          String.raw`另看 1,4-加聚形成的链节。沿主链连续数出四个碳，$\ce{C=C}$ 在中间。若直接把两个外侧单键改成双键，中间两个碳的成键数就会超过四。`,
        ],
        [
          '复原二烯',
          String.raw`将中间的双键还原成单键，同时恢复两端的双键，得到 $\ce{CH2=CH\bond{-}CH=CH2}$。主链碳的成键数都回到四。`,
        ],
      ],
      261
    )
    workFigure(
      'C20-1_0',
      '两个主链碳和一个甲基的连接',
      (i) =>
        viewer(['给出的重复单元', '从两端去掉外伸的键', '保留甲基，恢复双键'][i]) +
        origin(101, 'propene', i) +
        t(180, 210, ['方括号表示这个单元重复出现', '两个主链碳各需补一根键', 'CH₂=CHCH₃　丙烯'][i], pine, 15),
      [
        [
          '保留侧基',
          String.raw`主链从一个 $\ce{CH2}$ 经过一个 $\ce{CH}$，再接到下个链节。$\ce{CH}$ 上的甲基在主链以外，复原时仍接在原来的碳上。`,
        ],
        [
          '恢复双键',
          String.raw`两个主链碳之间已经有一根单键，再增加一根键就都满足四价。单体为丙烯 $\ce{CH2=CHCH3}$。`,
        ],
      ],
      232
    )
    workFigure(
      'C20-1_1',
      '含酯基的重复单元和主链的连接位置',
      (i) =>
        viewer(['从左到右追踪连续的键', '主链只经过两个碳', '加聚单体的结构'][i]) +
        origin(133, 'methacrylate', i) +
        t(180, 243, ['同一个碳上分别连接两个侧基', '下方的酯基不在主链上', 'CH₂=C(CH₃)COOCH₃'][i], pine, 15),
      [
        [
          '分清主链与侧基',
          '斜线标出的两根键连接前后链节。沿主链只经过碳碳单键，酯基在侧面。水解酯基不能断开这段主链。',
        ],
        [
          '还原甲基丙烯酸甲酯',
          String.raw`把两根外伸单键复原为主链碳之间增加的一根键，保留甲基和酯基。得到的 $\ce{CH2=C(CH3)COOCH3}$ 能发生加聚反应。`,
        ],
      ],
      263
    )
    workFigure(
      'C20-1_2',
      '聚丁二烯链节中剩余双键的加成计量',
      (i) => {
        if (i === 2)
          return (
            viewer('每个双键加成一分子溴') +
            repeatBrackets(29, 330, 66, 165) +
            bond(14, 94, 45, 94) +
            bond(313, 94, 345, 94) +
            rep(4, (j) => {
              const x = [63, 140, 218, 295][j]
              return (
                (!j || j === 3
                  ? species(x, 94, 'CH₂', ink, 16)
                  : t(x - 6, 99, 'CH', ink, 16, 'start') +
                    bond(x, 106, x, 133, 1, brick) +
                    species(x, 146, 'Br', brick, 16)) + (j < 3 ? bond(x + 18, 94, x + 59, 94) : '')
              )
            }) +
            t(180, 203, '0.10 mol 链节恰好消耗 0.10 mol Br₂', edge, 14) +
            t(180, 235, '0.10 × 160 g = 16.0 g', pine, 15)
          )
        return (
          viewer(i ? '数链节中的双键' : '5.40 g 聚丁二烯') +
          four(126, false) +
          (i ? arrow(180, 174, 180, 138, teal, 2) : '') +
          t(180, 200, i ? '每个链节有一个双键' : '链节的摩尔质量为 54 g/mol', edge, 14) +
          t(180, 234, i ? '5.40 ÷ 54 = 0.10，链节共 0.10 mol' : 'Br₂ 的摩尔质量为 160 g/mol', pine, 14)
        )
      },
      [
        [
          '数剩余双键',
          String.raw`原单体有两个碳碳双键，1,4-加聚后每个链节只有一个。$5.40\,\mathrm{g}$ 试样含链节 $\dfrac{5.40}{54}=0.10\,\mathrm{mol}$。`,
        ],
        [
          '由双键求溴的质量',
          String.raw`每摩尔碳碳双键完全加成需要一摩尔 $\ce{Br2}$，故耗溴质量为 $0.10\times160=16.0\,\mathrm{g}$。图中只标出溴原子的连接位置，未标立体构型。`,
        ],
      ],
      255
    )
    function acetate(y, alcohol = false, cut = false) {
      return (
        bond(50, y, 89, y) +
        species(108, y, 'CH₂', ink, 16) +
        bond(126, y, 159, y) +
        t(164, y + 5, 'CH', ink, 16, 'start') +
        bond(191, y, 300, y) +
        bond(170, y + 11, 170, y + 32, 1, teal) +
        t(164, y + 49, alcohol ? 'OH' : 'O', teal, 16, 'start') +
        (alcohol
          ? ''
          : bond(181, y + 44, 221, y + 44, 1, cut ? brick : ink) +
            species(233, y + 44, 'C', ink, 16) +
            bond(233, y + 34, 233, y + 26, 2) +
            species(233, y + 16, 'O', ink, 15) +
            bond(245, y + 44, 264, y + 44) +
            t(270, y + 49, 'CH₃', ink, 15, 'start') +
            (cut ? l(195, y + 56, 207, y + 32, brick, 2.5) : ''))
      )
    }
    function copolymer(i) {
      if (!i)
        return (
          viewer('共聚物共 14.2 g') +
          rep(2, (j) => {
            const y = 79 + j * 64
            return (
              t(21, y + 5, j ? 'CH₂=CHOCOCH₃' : 'CH₂=CH₂', ink, 16, 'start') +
              t(323, y + 5, j ? '86 g/mol' : '28 g/mol', edge, 15, 'end')
            )
          }) +
          dash(15, 179, 345, 179, line, 1.5) +
          t(180, 220, '侧基完全水解消耗 0.10 mol NaOH', pine, 14)
        )
      if (i === 2) {
        const a = (284 * 5.6) / 14.2,
          b = 284 - a
        return (
          viewer('把 14.2 g 分成两份') +
          rep(2, (j) => {
            const x = j ? 38 + a : 38,
              w = j ? b : a,
              hue = j ? 'jade' : 'slate'
            return (
              panel(x, 70, w, 37, hue) +
              label(x + w / 2, 94, j ? '8.6 g' : '5.6 g', ink, 15) +
              t(x + w / 2, 137, j ? '乙酸乙烯酯单元' : '乙烯单元', edge, 14) +
              t(x + w / 2, 170, j ? '0.10 mol' : '0.20 mol', ink, 15)
            )
          }) +
          t(180, 212, '单元数之比  0.20 ∶ 0.10 = 2 ∶ 1', pine, 15) +
          t(180, 241, '长条按两种单元的质量分段', edge, 13)
        )
      }
      return (
        viewer(i === 1 ? '找消耗碱的单元' : '只看原来带酯基的单元') +
        acetate(86, i === 3, i === 1) +
        t(180, 181, i === 1 ? '每个酯基消耗一个 NaOH' : '绿色的氧仍连在主链上', edge, 14) +
        t(180, 221, i === 1 ? '乙酸乙烯酯单元共 0.10 mol' : '水解后的单元为 —CH₂—CH(OH)—', pine, 15)
      )
    }
    workFigure(
      'C20-1_3',
      '由两种单体的摩尔质量与共聚物的耗碱量判断组成',
      copolymer,
      [
        [
          '用耗碱量确定一种单元',
          String.raw`一个乙酸乙烯酯单元含一个酯基，乙烯单元不含酯基。耗去 $0.10\,\mathrm{mol}$ 氢氧化钠，说明前者有 $0.10\,\mathrm{mol}$，在原聚合物中占 $8.6\,\mathrm{g}$。`,
        ],
        [
          '扣除这部分质量',
          String.raw`来自乙烯的单元共有 $14.2-8.6=5.6\,\mathrm{g}$，即 $0.20\,\mathrm{mol}$。按题目给出的顺序，乙烯与乙酸乙烯酯的单元数之比为 $2:1$。`,
        ],
        [
          '追踪与主链相连的氧',
          String.raw`原来的酯基中，直接连在主链碳上的氧在水解后形成羟基。原含酯基的单元变为 $\ce{\bond{-}CH2\bond{-}CH(OH)\bond{-}}$。这一步不改变两个单元的数量之比。`,
        ],
      ],
      260
    )
    workFigure(
      'C20-1_4',
      '酯基水解前后聚合物干重的变化',
      (i) => {
        if (!i)
          return (
            viewer('原聚合物 17.2 g') +
            acetate(76) +
            t(180, 178, '水解前　—CH₂—CH(OCOCH₃)—　86 g/mol', ink, 14) +
            t(180, 221, '水解后　—CH₂—CH(OH)—　44 g/mol', edge, 14)
          )
        if (i === 1)
          return (
            viewer('主链未断，重复单元数不变') +
            acetate(76, true) +
            t(180, 175, '原聚合物的重复单元', edge, 14) +
            t(180, 218, '17.2 ÷ 86 = 0.20，合计 0.20 mol', pine, 15)
          )
        return (
          viewer('只计干燥后的聚合物') +
          rep(2, (j) => {
            const y = 80 + 62 * j,
              w = 2 * (j ? 44 : 86)
            return (
              t(47, y + 6, j ? '水解后' : '水解前', ink, 14) +
              panel(83, y - 15, w, 31, j ? 'jade' : 'slate') +
              label(83 + w / 2, y + 5, '0.20 mol', ink, 14) +
              t(265, y + 6, j ? '8.8 g' : '17.2 g', edge, 15, 'start')
            )
          }) +
          t(180, 198, '长条表示聚合物的质量', edge, 13) +
          t(180, 231, '0.20 × 44 g = 8.8 g', pine, 15)
        )
      },
      [
        [
          '先算原重复单元数',
          String.raw`水解改变主链上的侧基，碳碳主链仍然相连。忽略端基和操作损失，重复单元的物质的量保持为 $17.2/86=0.20\,\mathrm{mol}$。`,
        ],
        [
          '按新单元的质量折算',
          String.raw`每摩尔新重复单元只有 $44\,\mathrm{g}$，所以聚合物的干重为 $0.20\times44=8.8\,\mathrm{g}$。从侧基脱离的小分子已不属于聚合物。`,
        ],
      ],
      250
    )
  }

  // C20-2. When the chain ends are part of the data the outward bonds
  // have actual terminal groups. Brackets in structural diagrams always
  // describe just one repeating unit, not the finite-molecule formula.
  {
    const tileAt = (x, y, text, hue = 'jade', w = 29) =>
      panel(x - w / 2, y - 13, w, 26, hue) + label(x, y + 5, text, ink, 14)
    function acidChain(i) {
      if (i === 2)
        return (
          badge(180, 28, '12 个乳酸分子，连成一条开链', 266) +
          rep(11, (j) => {
            const x = 30 + 27 * j
            return l(x, 111, x + 27, 111, teal, 3) + droplet(x + 13.5, 80, 'water', 1.05)
          }) +
          rep(12, (j) => ball(30 + 27 * j, 111, 8, 'jade')) +
          t(180, 162, '小球表示单体留下的部分，水滴表示脱水', edge, 14) +
          t(180, 198, '12 个分子只形成 11 个酯键', ink, 15) +
          t(180, 235, '相对分子质量　12 × 90 − 11 × 18 = 882', pine, 14)
        )
      return (
        badge(180, 25, i ? '接成开链，两个端基保留' : '用方块简写乳酸中间的片段', 264) +
        t(180, 63, 'R 表示 —CH(CH₃)—', edge, 15) +
        (i
          ? species(29, 130, 'HO', teal, 15) +
            bond(44, 130, 55, 130) +
            rep(3, (j) => {
              const x = 67 + j * 95
              return (
                tileAt(x, 130, 'R', 'slate', 24) +
                bond(x + 12, 130, x + 25, 130) +
                species(x + 35, 130, 'C', ink, 15) +
                bond(x + 35, 119, x + 35, 96, 2) +
                species(x + 35, 86, 'O', ink, 15) +
                bond(x + 45, 130, x + 59, 130, 1, j === 2 ? ink : teal) +
                t(x + 63, 135, j === 2 ? 'OH' : 'O', teal, 15, 'start') +
                (j === 2 ? '' : bond(x + 77, 130, x + 83, 130) + droplet(x + 52, 167, 'water', 1.25))
              )
            }) +
            t(180, 201, '相邻两段之间生成一个酯键，脱一分子水', edge, 14) +
            t(180, 234, '两端还有一个醇羟基和一个羧基', pine, 14)
          : t(71, 134, 'HO', teal, 16) +
            bond(86, 129, 128, 129) +
            tileAt(145, 129, 'R', 'slate', 34) +
            bond(162, 129, 205, 129) +
            species(216, 129, 'C', ink, 16) +
            bond(216, 118, 216, 92, 2) +
            species(216, 81, 'O', ink, 16) +
            bond(227, 129, 268, 129) +
            t(273, 134, 'OH', brick, 16, 'start') +
            t(73, 189, '醇羟基', teal, 14) +
            t(246, 189, '羧基', brick, 14) +
            t(180, 233, '每个乳酸分子含一个醇羟基和一个羧基', pine, 14))
      )
    }
    fieldFigure(
      'C20-2',
      '单个乳酸分子怎样连接成有限长的聚酯链',
      String.raw`图中 $\ce{R}$ 只代指乳酸分子中间的 $\ce{\bond{-}CH(CH3)\bond{-}}$ 部分。左边的羟基连在饱和碳上，右边的羟基属于羧基。`,
      acidChain,
      [
        ['两种基团'],
        [
          '连接三段',
          '羧基与另一个乳酸分子的醇羟基反应，脱去水形成酯键。三个分子连成一条开链只形成两个酯键，首尾各有一个未参与反应的基团。',
        ],
        [
          '数完整开链',
          String.raw`设 $k$ 个乳酸分子连成一条无环直链，连接处就有 $k-1$ 个。用单体相对分子质量之和减去 $k-1$ 个水分子的相对分子质量之和，才能计入端基。`,
        ],
      ],
      257
    )
    function nylon(i) {
      if (i === 2)
        return (
          badge(180, 26, '水解后按中性结构书写', 226) +
          rep(2, (j) => {
            const y = 85 + 81 * j
            return (
              tileAt(62, y, j ? '己二酸' : '己二胺', j ? 'ochre' : 'jade', 77) +
              t(221, y + 5, j ? 'HOOC—(CH₂)₄—COOH' : 'H₂N—(CH₂)₆—NH₂', ink, 16) +
              t(221, y + 34, j ? '4 ＋ 2 = 6 个碳' : '6 个碳', edge, 14)
            )
          }) +
          t(180, 244, '数二元酸的碳时要包括两个羧基碳', pine, 14)
        )
      const groups = ['NH', '(CH₂)₆', 'NH', 'CO', '(CH₂)₄', 'CO'],
        xs = [46, 99, 151, 204, 257, 310]
      return (
        badge(180, 26, i ? '斜线标出酰胺键' : '主链中反复出现的片段', 229) +
        repeatBrackets(26, 330, 81, 143) +
        rep(6, (j) => species(xs[j], 111, groups[j], i ? (j < 3 ? teal : brick) : ink, 15)) +
        rep(7, (j) => {
          const a = [14, 61, 125, 166, 219, 283, 325][j],
            b = [31, 73, 136, 189, 231, 295, 346][j]
          const cut = i && j % 3 === 0,
            x = j === 0 ? 19 : j === 6 ? 339 : (a + b) / 2
          return (
            bond(a, 111, b, 111, 1, cut ? brick : ink) + (cut ? l(x - 4, 121, x + 4, 101, brick, 2.3) : '')
          )
        }) +
        (i ? badge(100, 183, '氮端补 H', 129) + badge(258, 183, '羰基碳端补 OH', 149, brick, warm) : '') +
        t(180, 224, i ? '左右外伸键与相邻链节相接' : 'n 表示重复次数', edge, 14)
      )
    }
    workFigure(
      'C20-2_0',
      '聚酰胺的重复单元与完全水解',
      nylon,
      [
        [
          '切开羰基碳和氮之间的键',
          String.raw`找到 $\ce{\bond{-}CO\bond{-}NH\bond{-}}$。链节内部有一个酰胺键，相邻链节之间也以酰胺键相连。左右外伸的键各连接一个相邻链节。完全水解时在氮端补氢，在羰基碳端补羟基。`,
        ],
        [
          '核对碳数',
          String.raw`二胺中有六个亚甲基。二元酸除四个亚甲基外还有两个羧基碳，共六个碳。两种单体分别是己二胺和己二酸。`,
        ],
      ],
      264
    )
    function lactate(i) {
      const xs = [32, 83, 134, 224, 275, 326],
        n = [1, 2, 3, 198, 199, 200]
      return (
        badge(180, 27, '200 个乳酸分子连成一条无环直链', 281) +
        rep(5, (j) => {
          const x = xs[j],
            u = xs[j + 1]
          return j === 2
            ? dash(x + 17, 105, u - 17, 105, gray, 2.1, '3 6')
            : l(x, 105, u, 105, teal, 3) + (i ? droplet((x + u) / 2, 75, 'water', 1.25) : '')
        }) +
        rep(6, (j) => tileAt(xs[j], 105, n[j], j === 0 || j === 5 ? 'ochre' : 'jade', 38)) +
        t(180, 154, '按连接顺序编号，点线省略中间部分', edge, 14) +
        (i === 1
          ? arrow(27, 198, 27, 126, brick, 2) +
            t(180, 205, '第 1 个单独放置时无需脱水', pine, 14) +
            t(180, 235, '此后每接入 1 个分子，脱去 1 个水分子', pine, 14)
          : t(
              180,
              212,
              i ? '200 − 1 = 199，共脱去 199 个水分子' : '只通过酯化反应连接，链的两端不相连',
              pine,
              14
            ))
      )
    }
    workFigure(
      'C20-2_1',
      '从首尾两个单元看聚乳酸直链的连接数',
      lactate,
      [
        [
          '从第二个开始数',
          '先放一个分子，随后每增加一个分子，只需与原来的链端形成一个酯键，脱去一个水分子。',
        ],
        [
          '扣除一个起点',
          String.raw`从第 $2$ 个数到第 $200$ 个，共有 $199$ 次连接。两端没有首尾相接，因此共脱水 $199$ 个分子。`,
        ],
      ],
      257
    )
    function network(i) {
      function strand(k) {
        const y = 64 + 48 * k
        return rep(9, (j) => {
          const x = 51 + j * 28
          return (j < 8 ? l(x, y, x + 28, y, edge, 3) : '') + ball(x, y, 7, k % 2 ? 'azure' : 'jade')
        })
      }
      const joins = [
        [1, 0],
        [5, 0],
        [3, 1],
        [7, 1],
        [1, 2],
        [5, 2],
      ]
      return (
        badge(
          180,
          23,
          ['原材料中的几条独立分子链', '相邻链之间形成许多共价交联', '再看两条链能否自由错开'][i],
          262
        ) +
        (i
          ? joins
              .map(([j, k]) => {
                const x = 51 + j * 28,
                  y = 64 + k * 48
                return l(x, y, x, y + 48, brick, 3.2) + panel(x - 6, y + 18, 12, 12, 'ochre')
              })
              .join('')
          : '') +
        rep(4, strand) +
        (i === 2
          ? rep(2, (j) => {
              const x = j ? 324 : 27
              return arrow(x - 10 + j * 20, 64 + 48 * j, x + 10 - j * 20, 64 + 48 * j, brick, 2.1)
            })
          : '') +
        t(
          180,
          249,
          i === 2
            ? '拉动一条链也会牵动邻链，链间滑移受限'
            : i
              ? '竖线表示交联，原有主链仍然连续'
              : '圆点只表示链上的位置，图中省略其余部分',
          pine,
          14
        )
      )
    }
    workFigure(
      'C20-2_2',
      '从链之间的连接比较交联前后的受热行为',
      network,
      [
        [
          '画出交联位置',
          '原来彼此独立的线型高分子之间形成许多共价键，把分子链联成网状结构。原主链仍然存在。',
        ],
        [
          '比较相对滑移',
          '若两条链要相互滑过，连接它们的共价键就会限制这种运动。因此大量交联后的材料受热时通常更难熔融流动，继续升温还有可能分解。',
        ],
      ],
      269
    )
    function aromatic(y, unit) {
      const x = unit ? 234 : 180,
        d = 62
      function carbonyl(u) {
        return species(u, y, 'C', ink, 16) + bond(u, y - 11, u, y - 32, 2) + species(u, y - 44, 'O', ink, 16)
      }
      return (
        ring(x, y, 30, [0, 2, 4], ink, ink, 0) +
        rep(2, (j) => {
          const s = j ? 1 : -1,
            u = x + d * s
          return carbonyl(u) + bond(x + 30 * s, y, u - s * 11, y)
        }) +
        (unit
          ? repeatBrackets(25, 329, y - 68, y + 32) +
            bond(14, y, 40, y) +
            species(51, y, 'O', ink, 15) +
            bond(62, y, 70, y) +
            species(96, y, 'CH₂CH₂', ink, 15) +
            bond(122, y, 131, y) +
            species(142, y, 'O', ink, 15) +
            bond(152, y, 162, y, 1, teal) +
            bond(306, y, 346, y)
          : bond(107, y, 75, y) +
            t(70, y + 5, 'HO', teal, 16, 'end') +
            bond(253, y, 285, y) +
            t(290, y + 5, 'OH', teal, 16, 'start'))
      )
    }
    function terephthalate(i) {
      if (!i)
        return (
          badge(180, 26, '对苯二甲酸　100 个，166', 231) +
          aromatic(102, false) +
          badge(180, 161, '乙二醇　100 个，62', 231, blue, ice) +
          t(180, 203, 'HO—CH₂—CH₂—OH', ink, 16) +
          t(180, 242, '数值为相对分子质量，水取 18', edge, 14)
        )
      if (i === 1)
        return (
          badge(180, 26, '只画重复单元，苯环上是对位', 258) +
          aromatic(126, true) +
          t(180, 197, '醇的两个氧连接两侧的羰基碳', edge, 14) +
          t(180, 235, '每个重复单元的相对质量为 192', pine, 14)
        )
      if (i === 2)
        return (
          badge(180, 25, '100 个二元醇和 100 个二元酸', 258) +
          t(41, 106, 'HO', teal, 15) +
          bond(55, 101, 77, 101) +
          rep(4, (j) => {
            const x = [96, 145, 214, 263][j]
            return (
              tileAt(x, 101, j % 2 ? '酸' : '醇', j % 2 ? 'ochre' : 'jade', 37) +
              (j === 1
                ? dash(164, 101, 195, 101, gray, 2, '3 5')
                : l(x + 19, 101, x + (j === 3 ? 28 : 30), 101, edge, 2.4))
            )
          }) +
          t(295, 106, 'COOH', teal, 15, 'start') +
          t(180, 151, '两端各保留一个未反应的基团', edge, 14) +
          t(180, 197, '200 个分子连成一条无环直链', ink, 14) +
          t(180, 234, '脱水数 = 200 − 1 = 199', pine, 15)
        )
      return (
        badge(180, 26, '精确计算这一条链的相对分子质量', 291) +
        rep(2, (j) => {
          const y = 76 + j * 47
          return (
            t(23, y, j ? '减去水' : '原料合计', edge, 14, 'start') +
            t(166, y, j ? '199 × 18' : '100 × (166 ＋ 62)', ink, 14) +
            t(329, y, j ? '3582' : '22800', ink, 15, 'end')
          )
        }) +
        l(18, 143, 342, 143, ink, 1.7) +
        consoleFace(110, 159, 140, 43, 'jade') +
        t(180, 186, '19218', ivory, 17) +
        t(180, 236, '也可算 100 × 192 ＋ 18，补回两端差额', pine, 14)
      )
    }
    workFigure(
      'C20-2_3',
      '对苯二甲酸与乙二醇形成一条直链时的结构和计量',
      terephthalate,
      [
        [
          '把两个原料片段相接',
          String.raw`二元酸与二元醇缩合形成酯键，苯环的两个取代基仍为对位。按重复单元计算，每对单体扣除两个水分子，对应的相对质量为 $166+62-2\times18=192$。`,
        ],
        [
          '检查实际端基',
          String.raw`这条直链由 $200$ 个分子连成，只形成 $199$ 个酯键。首尾没有相接，分别保留醇羟基和羧基。图中虚线省略中间重复的部分。`,
        ],
        [
          '按实际失水数扣除',
          String.raw`相对分子质量为 $100(166+62)-199\times18=19218$。若先乘重复单元数，就会多扣一个水分子，须另加 $18$。`,
        ],
      ],
      264
    )
    function succinate(i) {
      if (i <= 1)
        return (
          badge(180, 25, i ? '在羰基碳和单键氧之间断开' : '线型聚酯的重复单元', 235) +
          repeatBrackets(24, 328, 61, 156) +
          bond(13, 125, 37, 125) +
          species(48, 125, 'O', teal, 16) +
          bond(59, 125, 75, 125) +
          species(102, 125, 'CH₂CH₂', ink, 15) +
          bond(129, 125, 139, 125) +
          species(150, 125, 'O', teal, 16) +
          bond(161, 125, 185, 125) +
          rep(2, (j) => {
            const x = 196 + j * 105
            return species(x, 125, 'C', ink, 16) + bond(x, 114, x, 93, 2) + species(x, 81, 'O', ink, 15)
          }) +
          bond(207, 125, 222, 125) +
          species(249, 125, 'CH₂CH₂', ink, 15) +
          bond(276, 125, 290, 125) +
          bond(312, 125, 346, 125) +
          (i ? rep(3, (j) => l([14, 169, 335][j], 135, [22, 177, 343][j], 115, brick, 2.4)) : '') +
          (i
            ? t(180, 196, '乙二醇　HOCH₂CH₂OH', ink, 15) + t(180, 234, '丁二酸　HOOCCH₂CH₂COOH', pine, 15)
            : t(180, 196, '51 个二元醇分子，50 个二元酸分子', ink, 14) +
              t(180, 233, '只形成一条无环无支链的长链', edge, 14))
        )
      if (i === 2)
        return (
          badge(180, 25, '先数成链前的官能团', 229) +
          rep(2, (j) => {
            const x = j ? 265 : 95
            return (
              tileAt(x, 75, j ? '50 个二元酸' : '51 个二元醇', j ? 'ochre' : 'jade', 130) +
              t(x, 121, j ? '50 × 2 = 100' : '51 × 2 = 102', ink, 15) +
              t(x, 158, j ? '100 个羧基' : '102 个醇羟基', edge, 14)
            )
          }) +
          t(180, 201, '101 个分子成一条链，连接 100 次', edge, 14) +
          t(180, 235, '脱水 100 个分子，消耗 100 对基团', pine, 14)
        )
      return (
        badge(180, 25, '两类单体交替连接', 214) +
        t(32, 120, 'HO', teal, 16) +
        t(328, 120, 'OH', teal, 16) +
        rep(5, (j) => {
          const x = 73 + j * 53.5
          return (
            tileAt(x, 115, j % 2 ? '酸' : '醇', j % 2 ? 'ochre' : 'jade', 38) +
            (j === 0 ? bond(46, 115, 54, 115) : '') +
            (j === 1 || j === 2
              ? dash(x + 19, 115, x + 34, 115, gray, 2, '2 3')
              : bond(x + 19, 115, x + (j === 4 ? 27 : 34), 115))
          )
        }) +
        t(180, 175, '点线处省略交替排列的若干单元', edge, 14) +
        t(180, 214, '多一个二元醇，醇片段位于两端', ink, 14) +
        t(180, 244, '两端各保留一个醇羟基', pine, 15)
      )
    }
    workFigure(
      'C20-2_4',
      '从线型聚酯的重复单元确定原料和端基',
      succinate,
      [
        [
          '在酯键处复原单体',
          String.raw`链节两端的外伸键都属于相邻链节间的酯键。水解后两个羰基碳各补上一个羟基，得到丁二酸 $\ce{HOOCCH2CH2COOH}$。另一段的两个氧各补一个氢，得到乙二醇 $\ce{HOCH2CH2OH}$。`,
        ],
        [
          '逐项核对连接数',
          String.raw`共 $51+50=101$ 个分子。一条无环直链形成 $100$ 个酯键，脱去 $100$ 个水分子，同时消耗 $100$ 个羧基和 $100$ 个醇羟基。`,
        ],
        ['判断两端', '羧基全部消耗，醇羟基剩两个。这条链无支链，反应后剩余的两个羟基分居链的两端。'],
      ],
      266
    )
  }

  // C21-1. Original salt, newly formed salt and impurity have distinct
  // blocks even when the first two are indistinguishable by weighing.
  {
    function origin(i) {
      return (
        badge(180, 25, '按质量追踪氯化钠的来源', 241) +
        rep(2, (j) => {
          const y = 79 + 65 * j,
            w = (j ? 21 : 25) * 10,
            U = (j ? 19.8 : 22) * 10
          return (
            t(14, y - 5, j ? '产品' : '原盐', edge, 14, 'start') +
            t(14, y + 17, j ? '21 g' : '25 g', ink, 14, 'start') +
            panel(72, y - 16, w, 32, j ? 'ochre' : 'sand') +
            panel(72, y - 16, j && !i ? w : U, 32, j && !i ? 'slate' : 'jade') +
            label(
              163,
              y + 6,
              j ? (i ? '原有部分 19.8 g' : '纯 NaCl 21 g') : i ? '原有 NaCl 22 g' : 'NaCl 占 88%',
              ink,
              14
            )
          )
        }) +
        (i
          ? arrow(277, 185, 277, 165, brick, 1.8) +
            t(180, 205, '右端金色段为反应新增的 1.2 g NaCl', brick, 14)
          : t(180, 199, '原盐中棕色段表示杂质', edge, 14)) +
        t(
          180,
          243,
          ['称量只能得到产品总质量', '只比较两条绿色部分', '原有 NaCl 回收率 19.8 ÷ 22 = 90%'][i],
          pine,
          14
        )
      )
    }
    fieldFigure(
      'C21-1',
      '原盐和产品中的氯化钠是否都来自同一批原料',
      String.raw`先看原盐。$25\,\mathrm{g}$ 原盐中氯化钠的质量为 $25\times88\%=22\,\mathrm{g}$。右端的棕色部分是杂质，不计入回收率的分母。`,
      origin,
      [
        ['折算原盐'],
        [
          '扣除新增',
          String.raw`已知最终产品中有 $1.2\,\mathrm{g}$ 氯化钠来自除杂反应。原有氯化钠的实际回收量只有 $21-1.2=19.8\,\mathrm{g}$。`,
        ],
        [
          '比较来源',
          String.raw`回收率为 $\dfrac{19.8}{22}\times100\%=90\%$。只称量产品，不能分清氯化钠的来源。这里能够作差，是因为已知新增并留在产品中的质量。`,
        ],
      ],
      262
    )
    const precip = (x, y, w = 78, h = 88) =>
      vessel(x, y, w, h, 0.72, 'water', sediment(4, h - 4, w - 8, 14, '#fdfef8', '#a4bdbd'), false)
    function supernatant(i) {
      if (!i)
        return (
          badge(180, 27, '粗盐水含 NaCl 和少量 CaCl₂', 249) +
          vessel(85, 146, 75, 77, 0.72, 'water', '', false) +
          t(85, 180, '粗盐水', edge, 14) +
          vessel(269, 146, 75, 77, 0.72, 'water', '', false) +
          t(269, 180, 'Na₂CO₃ 溶液', edge, 14) +
          t(180, 223, '怎样判断处理后是否仍有可检出的 Ca²⁺？', pine, 14)
        )
      if (i === 1)
        return (
          badge(180, 27, '待沉淀静置后，另取少量上清液', 277) +
          precip(85, 176, 98, 112) +
          arrow(137, 112, 225, 112, teal, 2.2) +
          t(179, 96, '取上层', edge, 14) +
          l(48, 112, 124, 112, teal, 1.5) +
          tube(266, 176, 'water', 104, 41, 0.47) +
          t(85, 205, '已有沉淀', edge, 14) +
          t(266, 205, '待检液', edge, 14) +
          t(180, 243, '不带入下层固体，便于辨认新沉淀', pine, 14)
        )
      return (
        badge(180, 25, '另取的上清液中补加 Na₂CO₃', 259) +
        rep(2, (j) => {
          const x = 89 + 182 * j
          return (
            droplet(x, 56, 'water', 1.22) +
            tube(
              x,
              166,
              'water',
              92,
              44,
              0.66,
              j
                ? ''
                : rep(67, (k) => {
                    const u = 15 * Math.sin(2.46 * k),
                      v = -55 + ((k * 11.1) % 41)
                    return crisp(r(u - 1, v - 1, 3.6, 3.6, white) + r(u, v + 2, 1.7, 0.9, '#b5c9ca'))
                  })
            ) +
            t(x, 195, j ? '未见新沉淀' : '出现白色浑浊', edge, 14) +
            t(x, 227, j ? '未检出 Ca²⁺' : '检出 Ca²⁺', j ? pine : brick, 15)
          )
        }) +
        split(180, 49, 181)
      )
    }
    workFigure(
      'C21-1_0',
      '粗盐水除钙后怎样判断仍有无可检出的钙离子',
      supernatant,
      [
        [
          '把原有沉淀分开',
          '等沉淀沉降后，取少量澄清的上层液体另行检验。若直接观察原来的悬浊液，已有的沉淀会妨碍判断。',
        ],
        [
          '比较是否新生成沉淀',
          String.raw`向上清液中补加少量碳酸钠溶液。若有可检出的钙离子，会发生 $\ce{Ca^2+ + CO3^2- -> CaCO3 v}$。未见浑浊只表示在本次检验条件下未检出。`,
        ],
      ],
      263
    )
    function volume(i) {
      if (i === 2) {
        const y = (v) => 190 - 2.6 * v
        return (
          badge(180, 27, '将体积从升换成毫升', 204) +
          r(34, y(50), 24, 130, ice) +
          r(34, y(40), 24, 104, sea) +
          rep(
            6,
            (j) =>
              l(58, y(j * 10), 68, y(j * 10), edge, 1.7) + t(77, y(j * 10) + 5, 10 * j, edge, 13, 'start')
          ) +
          t(46, 222, 'mL', edge, 14) +
          dash(25, y(40), 70, y(40), brick, 1.7) +
          t(222, 98, '0.020 ÷ 0.50', ink, 16) +
          t(222, 142, '= 0.040 L', ink, 15) +
          consoleFace(159, 163, 126, 43, 'jade') +
          t(222, 191, '40 mL', ivory, 17) +
          t(180, 248, '左侧为体积标尺，1 L = 1000 mL', pine, 14)
        )
      }
      if (i === 1)
        return (
          badge(180, 27, '钙离子与碳酸根按 1 ∶ 1 结合', 263) +
          rep(2, (j) => {
            const x = 96 + 168 * j
            return (
              t(x, 81, j ? 'CO₃²⁻' : 'Ca²⁺', j ? teal : blue, 17) +
              puck(x, 122, 4, j ? 'jade' : 'azure', 10, 27) +
              t(x, 176, '0.020 mol', ink, 15)
            )
          }) +
          t(180, 212, '每个小球代表 0.005 mol 相应离子', edge, 13) +
          t(180, 246, '恰好完全沉淀时，两种离子均无过量', pine, 14)
        )
      return (
        badge(180, 26, '按钙离子完全沉淀计算', 219) +
        rep(2, (j) => {
          const x = 93 + 174 * j
          return (
            vessel(x, 141, 78, 76, 0.7, 'water', '', false) +
            t(x, 173, j ? 'Na₂CO₃ 溶液' : '盐水中的 Ca²⁺', edge, 14) +
            t(x, 205, j ? '0.50 mol/L' : '0.020 mol', ink, 15)
          )
        }) +
        t(180, 246, '求所需碳酸钠溶液的最小体积', pine, 14)
      )
    }
    workFigure(
      'C21-1_1',
      '从盐水中钙离子的物质的量求试剂体积',
      volume,
      [
        [
          '按离子方程式计量',
          String.raw`$\ce{Ca^2+ + CO3^2- -> CaCO3 v}$。沉淀 $0.020\,\mathrm{mol}$ 钙离子需要等物质的量的碳酸根，也就需要 $0.020\,\mathrm{mol}$ 碳酸钠。`,
        ],
        [
          '用浓度求体积',
          String.raw`由 $c=n/V$ 得 $V=\dfrac{0.020}{0.50}\,\mathrm{L}=0.040\,\mathrm{L}$。题目要求用毫升表示，应再乘 $1000$。`,
        ],
      ],
      267
    )
    function dry(x, y, msg, k = 1) {
      return g(
        x,
        y,
        g(
          0,
          -14 * (1 - k),
          crisp(
            f('M-33 -23h10v-6h9v-5h15v-4h8v4h13v6h8v5h4v9h-67Z', '#a4babe') +
              f('M-28 -22h8v-5h9v-5H4v-3h4v5h11v5h9v5h4v4h-60Z', white)
          ),
          0,
          k
        ) +
          crisp(r(-47, -18, 94, 6, ink) + r(-43, -17, 86, 2, light) + r(-22, -12, 44, 13, edge)) +
          consoleFace(-64, -4, 128, 45, 'slate') +
          t(0, 24, msg, ivory, 16)
      )
    }
    function purity(i) {
      if (!i)
        return (
          badge(180, 25, '盐样仅含 NaCl 和 CaCl₂', 236) +
          dry(90, 112, '10.00 g') +
          dry(270, 112, '1.00 g', 0.52) +
          t(90, 186, '原干盐样', edge, 14) +
          t(270, 186, '洗净干燥的沉淀', edge, 14) +
          t(180, 230, '原盐溶解后加入足量 Na₂CO₃', pine, 14)
        )
      if (i === 1)
        return (
          badge(180, 25, '用钙元素追踪原有的 CaCl₂', 255) +
          rep(2, (j) => {
            const x = 89 + 182 * j
            return (
              t(x, 78, j ? 'CaCl₂' : 'CaCO₃', ink, 17) +
              t(x, 112, j ? '111 g/mol' : '100 g/mol', edge, 14) +
              t(x, 148, '0.0100 mol', teal, 15) +
              t(x, 185, j ? '1.11 g' : '1.00 g', ink, 16)
            )
          }) +
          arrow(146, 142, 214, 142, teal, 2) +
          t(180, 232, '钙的物质的量相同，两种盐的质量不同', pine, 14)
        )
      return (
        badge(180, 25, '回到最初的 10.00 g 干盐样', 253) +
        panel(30, 76, 266.7, 40, 'jade') +
        panel(296.7, 76, 33.3, 40, 'ochre') +
        label(160, 101, 'NaCl  8.89 g', ink, 15) +
        arrow(257, 159, 313, 122, brick, 2) +
        t(245, 171, 'CaCl₂  1.11 g', brick, 14, 'end') +
        t(180, 211, '10.00 − 1.11 = 8.89', edge, 15) +
        t(180, 242, 'NaCl 质量分数为 88.9%', pine, 15)
      )
    }
    workFigure(
      'C21-1_2',
      '由干燥沉淀的质量推算原盐组成',
      purity,
      [
        [
          '先换算回氯化钙',
          String.raw`每摩尔碳酸钙和每摩尔氯化钙都含一摩尔钙。$1.00\,\mathrm{g}$ 碳酸钙有 $0.0100\,\mathrm{mol}$，可换算得到原有氯化钙 $1.11\,\mathrm{g}$。`,
        ],
        [
          '按原盐组成求比例',
          String.raw`原盐中氯化钠的质量是 $10.00-1.11=8.89\,\mathrm{g}$，占原盐的 $88.9\%$。沉淀中的碳酸根来自所加试剂，不能直接从原盐质量中扣掉沉淀质量。`,
        ],
      ],
      262
    )
    function addition(i) {
      if (!i)
        return (
          badge(180, 26, '原盐与结晶产品的称量记录', 245) +
          rep(2, (j) => {
            const x = 94 + j * 172
            return t(x, 77, j ? 'CaCl₂' : 'NaCl', ink, 16) + t(x, 111, j ? '1.11 g' : '5.85 g', edge, 15)
          }) +
          arrow(180, 104, 180, 128, teal, 2) +
          dry(180, 173, '6.318 g') +
          t(180, 246, '除钙、过滤后结晶所得纯 NaCl', pine, 14)
        )
      if (i === 1)
        return (
          badge(180, 27, '每 1 mol CaCl₂ 对应 2 mol 新增 NaCl', 301) +
          t(180, 74, 'CaCl₂ ＋ Na₂CO₃ → CaCO₃↓ ＋ 2NaCl', ink, 15) +
          rep(2, (j) => {
            const x = j ? 264 : 96
            return (
              puck(x, 125, j ? 2 : 1, j ? 'jade' : 'azure', 11, 32) +
              t(x, 167, j ? '0.020 mol NaCl' : '0.010 mol CaCl₂', edge, 14) +
              t(x, 204, j ? '1.17 g' : '1.11 g', ink, 16)
            )
          }) +
          arrow(134, 125, 220, 125, teal, 2) +
          t(180, 244, '每个小球表示相应物质 0.010 mol', pine, 14)
        )
      const scale = 36
      return (
        badge(180, 26, '按反应完成后的 NaCl 总量结算', 281) +
        t(26, 70, '理论 7.02 g', edge, 14, 'start') +
        panel(26, 81, 5.85 * scale, 32, 'jade') +
        panel(26 + 5.85 * scale, 81, 1.17 * scale, 32, 'ochre') +
        label(125, 102, '原有 5.85 g', ink, 15) +
        t(290, 102, '＋1.17 g', brick, 13, 'start') +
        t(26, 154, '实际结晶 6.318 g', edge, 14, 'start') +
        panel(26, 165, 6.318 * scale, 28, 'azure') +
        dash(26 + 7.02 * scale, 114, 26 + 7.02 * scale, 198, gray, 1.8) +
        t(180, 237, '结晶回收率 6.318 ÷ 7.02 = 90%', pine, 15)
      )
    }
    workFigure(
      'C21-1_3',
      '除杂后氯化钠的理论总量与实际结晶量',
      addition,
      [
        [
          '追踪试剂新增的盐',
          String.raw`由 $\ce{CaCl2 + Na2CO3 -> CaCO3 v + 2NaCl}$，$1.11\,\mathrm{g}$ 氯化钙对应 $0.020\,\mathrm{mol}$ 新增氯化钠，质量为 $1.17\,\mathrm{g}$。`,
        ],
        [
          '改用结晶前的理论总量',
          String.raw`把 $6.318\,\mathrm{g}$ 当成原有 $5.85\,\mathrm{g}$ 中回收的部分，才会算出 $108\%$。结晶前理论上有 $5.85+1.17=7.02\,\mathrm{g}$ 氯化钠，结晶回收率为 $90\%$。`,
        ],
      ],
      265
    )
    function order(i) {
      if (i === 2)
        return (
          badge(180, 26, '先把难溶固体分开', 194) +
          precip(75, 156, 79, 83) +
          arrow(121, 117, 192, 117, teal, 2) +
          t(156, 98, '过滤', edge, 14) +
          vessel(255, 156, 88, 79, 0.65, 'water', '', false) +
          droplet(255, 63, 'water', 1.24) +
          t(282, 64, '稀盐酸', brick, 14, 'start') +
          t(75, 192, '含沉淀的混合物', ink, 14) +
          t(255, 192, '澄清滤液', ink, 14) +
          t(180, 239, '只向滤液中加适量酸，除去剩余碳酸根', pine, 14)
        )
      return (
        badge(180, 26, i ? '若在过滤前加足量酸' : '两次除杂后，尚未过滤', 228) +
        (i
          ? vessel(
              86,
              182,
              102,
              107,
              0.71,
              'water',
              sediment(5, 103, 92, 9, '#fdfef8') + bubbles(31, 85, 7) + bubbles(64, 75, 6),
              false
            ) + droplet(86, 57, 'water', 1.3)
          : precip(86, 182, 102, 107)) +
        t(166, 87, i ? '溶液又含有' : '液中有过量', edge, 14, 'start') +
        t(166, 120, i ? 'Ca²⁺、Ba²⁺' : 'CO₃²⁻', ink, 16, 'start') +
        t(166, 163, i ? '仍有硫酸钡沉淀' : '下层有三种沉淀', edge, 14, 'start') +
        t(166, 192, i ? '碳酸盐放出 CO₂' : 'BaSO₄、CaCO₃、BaCO₃', ink, 14, 'start') +
        t(
          180,
          237,
          i ? '碳酸盐沉淀溶解，已除去的离子重新入液' : '待除的碳酸根与沉淀仍在同一个容器中',
          pine,
          14
        )
      )
    }
    workFigure(
      'C21-1_4',
      '过量碳酸钠除杂后，过滤和加酸的先后次序',
      order,
      [
        [
          '考虑酸与沉淀的反应',
          String.raw`若过滤前就加酸除尽碳酸根，沉淀中的碳酸盐也会反应。例如 $\ce{CaCO3 + 2H+ -> Ca^2+ + H2O + CO2 ^}$。碳酸钡同理，已除去的钙离子和钡离子会重新进入溶液。`,
        ],
        [
          '隔开固体再除多余试剂',
          String.raw`先过滤除去硫酸钡、碳酸钙和碳酸钡，再向滤液中加适量稀盐酸。此时只需让剩余碳酸根按 $\ce{CO3^2- + 2H+ -> H2O + CO2 ^}$ 反应。`,
        ],
      ],
      258
    )
  }

  // C22-1. Use only integer numbers of uses. The samples on the two
  // series share a scale, and only the break-even point is common.
  {
    function mug(x, y, hue = 'jade', k = 1) {
      return g(
        x,
        y,
        crisp(
          f('M-15 -31h30v13h-2v10h-2v8h-22v-8h-2v-10h-2Z', ink) +
            f('M-12 -28h24v10h-2v9H8v6H-8v-6h-2v-9h-2Z', ivory) +
            panel(-16, -33, 32, 8, hue) +
            panel(-12, -20, 24, 11, hue) +
            r(-9, -17, 6, 3, ivory)
        ),
        0,
        k
      )
    }
    function crossover(i) {
      if (!i)
        return (
          rep(2, (j) => {
            const x = j ? 266 : 94
            return (
              badge(x, 29, j ? '复用杯' : '一次性杯', 137, j ? pine : brick, j ? fog : warm) +
              mug(x, 123, j ? 'jade' : 'sand', 1.73) +
              shelf(x - 57, 123, x + 57, 8, 'slate') +
              t(x, 167, j ? '固定 120 g' : '每次使用一只', ink, 15) +
              t(x, 202, j ? '每次另排放 3 g' : '每只排放 18 g', edge, 14)
            )
          }) +
          split(180, 20, 196) +
          t(180, 250, '提供相同一杯饮品，排放均按 CO₂ 当量计', pine, 14)
        )
      const X = (n) => 52 + 27 * n,
        Y = (v) => 202 - 0.74 * v
      const selected = i === 1 ? 8 : 9
      return (
        t(20, 25, '总排放 / g', edge, 13, 'start') +
        ball(137, 21, 5, 'sand') +
        t(147, 25, '一次性杯', brick, 13, 'start') +
        panel(240, 16, 11, 11, 'jade') +
        t(258, 25, '复用杯', pine, 13, 'start') +
        rep(4, (j) => {
          const y = Y(60 * j)
          return l(52, y, 327, y, line, 1.6) + t(43, y + 5, 60 * j, gray, 13, 'end')
        }) +
        l(52, 51, 52, 202, edge, 1.7) +
        l(52, 202, 328, 202, edge, 1.7) +
        rep(6, (j) => l(X(2 * j), 202, X(2 * j), 208, edge, 1.4) + t(X(2 * j), 224, 2 * j, edge, 13)) +
        dash(X(selected), Y(18 * selected) - 12, X(selected), 202, blue, 1.8, '3 4') +
        rep(10, (k) => {
          const n = k + 1,
            x = X(n)
          return n === 8
            ? o(x, Y(144), 6, teal, brick, 2.5)
            : ball(x, Y(18 * n), 5, 'sand') + panel(x - 4.5, Y(120 + 3 * n) - 4.5, 9, 9, 'jade')
        }) +
        t(
          180,
          250,
          i === 1 ? '使用 8 次，两者总排放均为 144 g' : '使用 9 次，复用杯 147 g，一次性杯 162 g',
          pine,
          14
        ) +
        t(180, 277, '横轴表示使用次数，竖虚线标出比较位置', edge, 13)
      )
    }
    fieldFigure(
      'C22-1',
      '同样提供一杯饮品，两种包装的总排放随使用次数怎样变化',
      '一只复用杯的制造等固定排放只计一次，清洗排放按每次使用计。一次性杯每使用一次就要新投入一只。图中排放量均为二氧化碳当量。',
      crossover,
      [
        ['统一服务量'],
        [
          '找相等点',
          String.raw`提供 $n$ 杯饮品时，一次性杯排放为 $18n$ 克，复用杯为 $120+3n$ 克。图中只标整数次。两式在 $n=8$ 时相等，重合点用双色圆表示。`,
        ],
        [
          '检查下一次',
          String.raw`要严格更低，须有 $120+3n<18n$，即 $n>8$。最少要使用九次，还应核对一只复用杯能否实际用到九次。`,
        ],
      ],
      295
    )
    function compost(i) {
      if (!i)
        return (
          badge(180, 25, '餐盒包装上的说明', 186) +
          g(
            180,
            153,
            crisp(
              f('M-111 -76h222v18h-5v29h-4v21h-7v8H-95v-8h-7v-21h-4v-29h-5Z', ink) +
                f('M-107 -72h214v13h-5v29h-4v18h-7v8H-91v-8h-7v-18h-4v-29h-5Z', '#c8ddce') +
                panel(-117, -84, 234, 17, 'jade') +
                chip(-93, -54, 186, 33, ivory)
            ) + t(0, -32, '工业堆肥条件下可降解', ink, 15)
          ) +
          shelf(33, 154, 327, 12, 'sand') +
          t(180, 211, '只凭这条说明，能直接判断到哪一步？', pine, 14)
        )
      if (i === 2)
        return (
          badge(180, 25, '本地实际处理路径也需核实', 243) +
          panel(36, 78, 54, 52, 'slate') +
          panel(31, 69, 64, 14, 'jade') +
          rep(3, (k) => r(49 + 12 * k, 91, 4, 30, gray)) +
          arrow(102, 105, 146, 105, teal, 2) +
          cart(181, 130, 'ochre', '', 1.16) +
          arrow(221, 105, 257, 105, teal, 2) +
          panel(263, 89, 71, 41, 'slate') +
          panel(270, 61, 13, 36, 'slate') +
          panel(315, 72, 14, 24, 'slate') +
          r(275, 106, 21, 23, night) +
          r(300, 99, 27, 10, ice) +
          r(311, 98, 2, 12, edge) +
          shelf(15, 130, 345, 8, 'slate') +
          rep(3, (k) => t([63, 180, 298][k], 166, ['分类收集', '运输', '设施处理'][k], ink, 14)) +
          t(180, 209, '餐盒是否真的送去工业堆肥？', pine, 15) +
          t(180, 242, '制造、运输等环节的排放也要另外核算', edge, 14)
        )
      return (
        rep(2, (j) => {
          const x = 95 + 171 * j
          return (
            badge(x, 26, j ? '海水环境' : '工业堆肥', 132, j ? blue : pine, j ? ice : fog) +
            (j
              ? g(x - 66, 54, coast(90, 132) + rep(3, (k) => r(20 + 29 * k, 79 + k * 3, 16, 2, white)))
              : panel(x - 57, 69, 114, 74, 'slate') +
                panel(x - 62, 60, 124, 14, 'jade') +
                panel(x - 41, 86, 82, 33, 'ochre') +
                label(x, 108, '受控环境', ink, 14)) +
            t(x, 176, j ? '实际海况不同' : '温度、湿度等', edge, 14)
          )
        }) +
        t(180, 213, '标签只给出了工业堆肥条件下的表现', pine, 14) +
        t(180, 244, '海水中能否降解，需另有证据', edge, 14)
      )
    }
    workFigure(
      'C22-1_0',
      '餐盒的材料标识和实际废弃环境',
      compost,
      [
        [
          '找标签的适用条件',
          '标签限定了工业堆肥条件。实际海水的温度、含水状况等与这些条件不同，不能据此认定餐盒在海水中也会迅速完全降解。',
        ],
        [
          '核对当地处置方式',
          '应查明当地能否单独收集这类餐盒，是否送达适宜的处理设施。这项标识没有给出生产或使用过程的排放数据。',
        ],
      ],
      264
    )
    function uses(i) {
      if (i === 2)
        return (
          badge(180, 26, '每一次使用分摊的排放', 222) +
          panel(28, 82, 240, 38, 'slate') +
          panel(268, 82, 64, 38, 'jade') +
          label(148, 106, '分摊制造 30 g', ink, 15) +
          label(300, 106, '8 g', ink, 14) +
          arrow(289, 153, 300, 125, teal, 1.9) +
          t(280, 168, '清洗', edge, 14) +
          t(180, 209, '900 ÷ 30 ＋ 8 = 38', ink, 16) +
          t(180, 243, '平均每次排放 38 g CO₂ 当量', pine, 14)
        )
      return (
        badge(180, 26, '同一只容器重复使用 30 次', 246) +
        mug(51, 105, 'slate', 1.24) +
        t(52, 132, '制造', edge, 14) +
        rep(30, (j) => {
          const x = 125 + 36 * (j % 6),
            y = 53 + 25 * Math.floor(j / 6)
          return i
            ? panel(x - 15, y - 10, 30, 21, 'slate') + label(x, y + 5, '30', ink, 13)
            : droplet(x, y, 'water', 1.2)
        }) +
        t(
          180,
          193,
          i ? '每格表示分摊到这一次的制造排放，单位 g' : '一滴水表示一次清洗，每次清洗排放 8 g',
          edge,
          14
        ) +
        t(180, 226, i ? '制造排放的分摊额 900 ÷ 30 = 30 g' : '制造排放 900 g，均按 CO₂ 当量计', pine, 14)
      )
    }
    workFigure(
      'C22-1_1',
      '制造一只容器和清洗三十次的平均排放',
      uses,
      [
        [
          '分摊制造排放',
          String.raw`一只容器只制造一次。把制造排放按三十次使用平均分摊，每次应计 $900/30=30\,\mathrm{g}$ 二氧化碳当量。`,
        ],
        [
          '加上本次清洗',
          String.raw`每次都清洗一次，所以清洗排放每次都计 $8\,\mathrm{g}$。平均每次合计 $30+8=38\,\mathrm{g}$ 二氧化碳当量。`,
        ],
      ],
      263
    )
    function blend(i) {
      const ratio = 0.097
      if (i === 2)
        return (
          badge(180, 26, '扣除额外运输，计算净减排', 257) +
          rep(2, (j) => {
            const y = 83 + j * 72
            return (
              t(25, y - 12, j ? '混用　2290 kg' : '全用原生料　2800 kg', ink, 14, 'start') +
              (j
                ? panel(25, y, 1680 * ratio, 23, 'slate') +
                  panel(25 + 1680 * ratio, y, 520 * ratio, 23, 'jade') +
                  panel(25 + 2200 * ratio, y, 90 * ratio, 23, 'ochre')
                : panel(25, y, 2800 * ratio, 23, 'slate'))
            )
          }) +
          t(180, 211, '末端金色段为额外运输排放 90 kg', edge, 14) +
          t(180, 245, '净减排 2800 − 2290 = 510 kg', pine, 15)
        )
      return (
        badge(180, 25, '包装材料总质量 1000 kg', 231) +
        panel(30, 61, 180, 35, 'slate') +
        panel(210, 61, 120, 35, 'jade') +
        label(120, 83, i ? '600 kg' : '原生料', ink, 15) +
        label(270, 83, i ? '400 kg' : '再生料 40%', ink, 14) +
        rep(2, (j) => {
          const x = 120 + 150 * j
          return t(x, 132, j ? '1.3 kg/kg' : '2.8 kg/kg', edge, 14)
        }) +
        t(180, 173, i ? '仅比较被替代的 400 kg 材料' : '上方数值为每千克原料的 CO₂ 当量排放', edge, 14) +
        t(180, 215, i ? '400 × (2.8 − 1.3) = 600 kg' : '混用方案另有运输排放 90 kg', pine, 15)
      )
    }
    workFigure(
      'C22-1_2',
      '原生料与再生料的质量比例和运输排放',
      blend,
      [
        [
          '只看发生替换的部分',
          String.raw`换成再生料的部分为 $1000\times40\%=400\,\mathrm{kg}$。每千克少排放 $2.8-1.3=1.5\,\mathrm{kg}$ 二氧化碳当量，共少排放 $600\,\mathrm{kg}$。`,
        ],
        [
          '计入新增运输',
          String.raw`混用方案的原料生产排放为 $600\times2.8+400\times1.3=2200\,\mathrm{kg}$，再计 $90\,\mathrm{kg}$ 额外运输。与全用原生料相比，净减排 $600-90=510\,\mathrm{kg}$。`,
        ],
      ],
      264
    )
    function boxes(i) {
      if (!i)
        return (
          badge(180, 26, '比较同样送一份餐的包装排放', 255) +
          rep(2, (j) => {
            const x = 93 + 174 * j
            return (
              panel(x - 48, 74, 96, 43, j ? 'jade' : 'sand') +
              panel(x - 54, 66, 108, 12, j ? 'slate' : 'ochre') +
              panel(x - 8, 76, 16, 10, 'slate') +
              r(x - 37, 85, 5, 22, ivory) +
              r(x - 31, 85, 2, 5, white) +
              t(x, 151, j ? '周转盒' : '一次性盒', ink, 15) +
              t(x, 184, j ? '固定排放 900 g' : '每次排放 45 g', edge, 14) +
              (j ? t(x, 214, '清洗回运 15 g/次', pine, 14) : '')
            )
          }) +
          t(180, 250, '所有排放均以 CO₂ 当量计', edge, 13)
        )
      if (i === 1)
        return (
          badge(180, 25, '每份餐最多能分摊多少固定排放', 285) +
          t(28, 72, '一次性盒　每份 45 g', ink, 14, 'start') +
          panel(28, 86, 292.5, 26, 'sand') +
          t(28, 151, '周转盒每份的排放', ink, 14, 'start') +
          panel(28, 165, 97.5, 28, 'jade') +
          r(125.5, 165, 195, 28, ice) +
          label(77, 184, '15 g', ink, 14) +
          t(223, 184, '还剩 30 g', edge, 14) +
          dash(320.5, 83, 320.5, 202, brick, 1.7) +
          t(180, 238, '要严格更低，固定分摊额须小于 30 g', pine, 14)
        )
      if (i === 2)
        return (
          badge(180, 25, '先验算相等处，再试下一个整数', 278) +
          rep(2, (j) => {
            const x = 93 + 174 * j
            return (
              consoleFace(x - 72, 52, 144, 126, j ? 'jade' : 'slate', paper) +
              t(x, 84, j ? '使用 31 次' : '使用 30 次', ink, 15) +
              t(x, 117, j ? '900 ÷ 31 ＋ 15' : '900 ÷ 30 ＋ 15', edge, 14) +
              t(x, 152, j ? '约 44.03 g' : '45 g', ink, 16) +
              t(x, 213, j ? '严格较低' : '恰好相等', j ? pine : brick, 14)
            )
          }) +
          t(180, 249, '最少使用 31 次', pine, 15)
        )
      return (
        badge(180, 25, '实际只使用 25 次', 217) +
        t(180, 75, '制造与处置分摊 900 ÷ 25 = 36 g', edge, 14) +
        panel(28, 99, 234, 34, 'slate') +
        panel(262, 99, 58.5, 34, 'ochre') +
        label(145, 121, '36 g', ink, 15) +
        label(291, 121, '9 g', ink, 14) +
        arrow(287, 165, 291, 138, brick, 2) +
        t(180, 193, '金色段表示从 45 g 中扣除 36 g 后的余额', edge, 14) +
        t(180, 237, '每次清洗和回运合计须低于 9 g', pine, 15)
      )
    }
    workFigure(
      'C22-1_3',
      '周转盒的使用次数与清洗回运排放限制',
      boxes,
      [
        [
          '算出严格的上限',
          String.raw`每次清洗和回运已经排放 $15\,\mathrm{g}$。要低于一次性盒的 $45\,\mathrm{g}$，固定排放分摊到每次必须少于 $30\,\mathrm{g}$。`,
        ],
        [
          '排除相等的次数',
          String.raw`解 $900/n<30$ 得 $n>30$。用满三十次时恰好相等，所以至少要使用三十一次。`,
        ],
        [
          '改按实际使用次数',
          String.raw`只用二十五次时，每次分摊 $36\,\mathrm{g}$。若固定排放不变，每次清洗和回运排放合计就必须小于 $9\,\mathrm{g}$。`,
        ],
      ],
      270
    )
    function bottle(x, y, hue) {
      return g(
        x,
        y,
        crisp(
          f('M-3 -17h6v5h2V0H-5v-12h2Z', ink) +
            r(-3, -11, 6, 9, hue) +
            r(-1, -15, 2, 6, hue) +
            r(-2, -10, 1.5, 5, white) +
            r(-3, -18, 6, 2, '#97562a')
        )
      )
    }
    function exchange(i) {
      if (i === 2)
        return (
          badge(180, 25, '把两项排放分到 100 瓶次', 241) +
          panel(35, 80, 240, 35, 'slate') +
          panel(275, 80, 50, 35, 'jade') +
          label(155, 103, '制造 2400 g', ink, 15) +
          label(300, 103, '500 g', ink, 13) +
          arrow(271, 151, 301, 121, teal, 1.9) +
          t(259, 166, '清洗合计 500 g', teal, 14, 'end') +
          t(180, 208, '(2400 ＋ 500) ÷ 100 = 29', edge, 15) +
          t(180, 242, '平均每瓶次排放 29 g CO₂ 当量', pine, 14)
        )
      return (
        badge(180, 25, '稳定运行，按 100 瓶次核算', 255) +
        rep(100, (j) => bottle(24 + 16.4 * (j % 20), 68 + 24 * Math.floor(j / 20), j < 4 ? honey : mint)) +
        t(180, 199, i ? '新增制造 4 × 600 = 2400 g' : '金色为 4 只新瓶，每只制造排放 600 g', edge, 14) +
        t(180, 236, i ? '全部清洗 100 × 5 = 500 g' : '每瓶次都清洗，清洗排放 5 g / 瓶次', pine, 14)
      )
    }
    workFigure(
      'C22-1_4',
      '稳定配送时按瓶次核算制造和清洗排放',
      exchange,
      [
        [
          '分开统计新瓶和瓶次',
          String.raw`每一百瓶次只新造四只瓶，制造排放为 $4\times600=2400\,\mathrm{g}$。但每瓶次都要清洗，包括补入的新瓶。清洗排放为 $100\times5=500\,\mathrm{g}$。`,
        ],
        [
          '按服务次数平均',
          String.raw`总排放为 $2900\,\mathrm{g}$ 二氧化碳当量，平均每瓶次为 $29\,\mathrm{g}$。这里的分母是一百瓶次，不能只除以补入的新瓶数。`,
        ],
      ],
      263
    )
  }

  // C23-1. The liquid may lose its colour by more than one route.
  // Comparisons of shade are qualitative. Quantitative answers use
  // only the concentrations printed beside the measured samples.
  {
    const dye = (c) => 'rgb(' + [243 - 1.9 * c, 249 - 1.4 * c, 254 - 0.46 * c].map(Math.round).join(',') + ')'
    function vial(x, y, c, w = 68, h = 75) {
      return vessel(x, y, w, h, 0.72, dye(c), '', false)
    }
    function material(x, y, count, scale = 1) {
      return g(
        x,
        y,
        rep(count, (k) => {
          const u = (k % 5) * 13 - 26,
            v = -Math.floor(k / 5) * 13
          return panel(u - 5, v - 5, 11, 11, 'slate')
        }),
        0,
        scale
      )
    }
    function adsorption(i) {
      if (i === 2)
        return (
          badge(180, 26, '同样吸附 8.0 mg 染料', 223) +
          rep(2, (j) => {
            const x = 91 + 178 * j
            return (
              material(x, 107, j ? 10 : 5, 1.4) +
              t(x, 157, j ? '0.80 g 材料' : '0.40 g 材料', edge, 15) +
              t(x, 194, j ? '10 mg/g' : '20 mg/g', ink, 16)
            )
          }) +
          t(180, 235, '材料用量加倍，每克吸附量减半', pine, 14)
        )
      return (
        badge(180, 26, '体积不变　200 mL　只发生吸附', 263) +
        vial(78, 146, 50) +
        vial(282, 146, 10) +
        arrow(127, 94, 233, 94, teal, 2.2) +
        material(180, 136, 5, 1.2) +
        t(180, 167, '0.40 g', edge, 14) +
        rep(2, (j) => {
          const x = j ? 282 : 78
          return (
            t(x, 59, j ? '处理后' : '处理前', ink, 14) +
            t(x, 185, i ? (j ? '剩余 2 mg' : '原有 10 mg') : j ? '10 mg/L' : '50 mg/L', edge, 14)
          )
        }) +
        t(180, 230, i ? '吸附质量 10 − 2 = 8 mg' : '浓度改变，液相中染料质量怎样变？', pine, 14)
      )
    }
    fieldFigure(
      'C23-1',
      '从浓度读数到单位质量吸附量',
      String.raw`读出两次测得的液相浓度。把 $200\,\mathrm{mL}$ 换算成 $0.200\,\mathrm{L}$，浓度乘溶液体积就是相应的染料质量。图中方块表示吸附材料。`,
      adsorption,
      [
        ['记录浓度'],
        [
          '计算转移质量',
          String.raw`若仅发生吸附，液相中减少的染料都转移到了材料上。转移质量为 $(50-10)\times0.200=8.0\,\mathrm{mg}$。`,
        ],
        [
          '按每克比较',
          String.raw`本次 $q=8.0/0.40=20\,\mathrm{mg/g}$。设材料质量加倍后终浓度仍相同，则总吸附量不变，每克吸附量只有原来的一半。`,
        ],
      ],
      255
    )
    function lightBox(x, y, lit, solid) {
      return g(
        x,
        y,
        panel(-45, -108, 90, 112, 'slate') +
          r(-40, -103, 80, 101, lit ? '#fff9dc' : night) +
          panel(-30, -101, 60, 11, lit ? 'ochre' : 'slate') +
          r(-26, -95, 52, 4, lit ? sun : gray) +
          (lit ? rep(4, (k) => l(-19 + k * 13, -85, -19 + k * 13, -75, honey, 2)) : '') +
          vial(0, -9, 55, 55, 60) +
          (solid ? material(0, -17, 5, 0.78) : '')
      )
    }
    function control(i) {
      return (
        badge(180, 25, i ? '平行对照　只改变一项条件' : '已有一组，其他条件待定', 251) +
        rep(i + 1, (j) => {
          const x = 180 + (j - i * 0.5) * 114
          return (
            lightBox(x, 170, j !== 1, j !== 2) +
            t(x, 203, ['材料＋光照', '材料＋避光', '无材料光照'][j], j ? pine : ink, 14)
          )
        }) +
        t(
          180,
          246,
          [
            '图中表示处理前，深色方块为材料',
            '比较前两组，辨别无光时的影响',
            '还要检查染料单独受光时是否减少',
          ][i],
          pine,
          14
        )
      )
    }
    workFigure(
      'C23-1_0',
      '辨别材料吸附和染料自行光解的对照设计',
      control,
      [
        [
          '只改变光照',
          '保留材料，增加避光组。若其液相染料浓度也降低，就要考虑暗吸附等影响。图中表示各组的起始状态，避光组需遮光。',
        ],
        [
          '再只改变有无材料',
          '保留光照，增加无材料组，检验染料自身光解的影响。其余条件如温度、起始浓度、体积、时间等保持一致，才能有意义地比较。',
        ],
      ],
      266
    )
    function proportion(i) {
      if (!i)
        return (
          badge(180, 26, '同一份溶液，体积始终为 100 mL', 272) +
          rep(2, (j) => {
            const x = 87 + 186 * j
            return (
              vial(x, 157, j ? 8 : 50, 83, 94) +
              t(x, 186, j ? '处理后' : '处理前', edge, 14) +
              t(x, 218, j ? '8 mg/L' : '50 mg/L', ink, 16)
            )
          }) +
          arrow(146, 115, 214, 115, teal, 2.3)
        )
      return (
        badge(180, 25, '条长表示液相染料浓度', 230) +
        t(30, 73, '初始 50 mg/L', ink, 14, 'start') +
        panel(30, 86, 300, 26, 'slate') +
        panel(30, 141, 48, 32, 'azure') +
        panel(78, 141, 252, 32, 'jade') +
        label(54, 162, i === 1 ? '8' : '16%', ink, 14) +
        label(205, 162, i === 1 ? '减少 42 mg/L' : '减少 84%', ink, 15) +
        t(56, 200, '残留', blue, 14) +
        t(204, 200, '去除', teal, 14) +
        t(180, 240, i === 1 ? '体积不变，按浓度差求去除比例' : '42 ÷ 50 = 84%', pine, 15)
      )
    }
    workFigure(
      'C23-1_1',
      '染料处理前后的液相浓度与去除率',
      proportion,
      [
        [
          '区分减少量和剩余量',
          String.raw`每升液体中，剩余染料为 $8\,\mathrm{mg}$，减少的染料为 $50-8=42\,\mathrm{mg}$。体积相同，质量比可以用相应的浓度比表示。`,
        ],
        [
          '按初始量计算',
          String.raw`去除率为 $\dfrac{50-8}{50}\times100\%=84\%$。若用 $8/50$ 得到 $16\%$，算出的是剩余比例。`,
        ],
      ],
      260
    )
    function comparison(i) {
      if (i === 2)
        return (
          badge(180, 26, '按每克材料折算本次吸附量', 244) +
          rep(2, (j) => {
            const y = 79 + 78 * j
            return (
              t(18, y + 6, j ? '乙' : '甲', edge, 15, 'start') +
              panel(51, y - 13, j ? 130 : 260, 30, j ? 'slate' : 'jade') +
              label(51 + (j ? 65 : 130), y + 7, j ? '50 mg/g' : '100 mg/g', ink, 15) +
              t(52, y + 42, j ? '25 mg ÷ 0.50 g' : '20 mg ÷ 0.20 g', edge, 14, 'start')
            )
          }) +
          t(180, 239, '甲与乙的单位质量吸附量之比为 2 ∶ 1', pine, 14)
        )
      return (
        badge(180, 26, '各取 0.50 L，起始浓度 60 mg/L', 267) +
        rep(2, (j) => {
          const x = 93 + 174 * j
          return (
            vial(x, 127, j ? 10 : 20) +
            t(x, 157, j ? '乙　10 mg/L' : '甲　20 mg/L', ink, 15) +
            t(x, 189, j ? '投料 0.50 g' : '投料 0.20 g', edge, 14) +
            (i ? t(x, 224, j ? '共吸附 25 mg' : '共吸附 20 mg', teal, 15) : '')
          )
        }) +
        (i ? '' : t(180, 232, '只发生吸附，平衡时体积不变', pine, 14))
      )
    }
    workFigure(
      'C23-1_2',
      '用不同质量的两种材料处理等量染料溶液',
      comparison,
      [
        [
          '各算吸附的总量',
          String.raw`甲对应的总吸附量为 $(60-20)\times0.50=20\,\mathrm{mg}$，乙对应的总吸附量为 $(60-10)\times0.50=25\,\mathrm{mg}$。`,
        ],
        [
          '除以各自投料量',
          String.raw`甲的单位质量吸附量为 $100\,\mathrm{mg/g}$，乙为 $50\,\mathrm{mg/g}$。本次甲是乙的两倍。乙的用量较大，虽总吸附量更多，却不能由此判断每克吸附得更多。`,
        ],
      ],
      260
    )
    function controls(i) {
      if (i < 2)
        return (
          badge(180, 26, '初始 100 mg/L，均处理 1 h', 232) +
          rep(3, (j) => {
            const y = 72 + 54 * j,
              c = [90, 70, 10][j],
              v = i ? 100 - c : c
            return (
              t(13, y + 5, ['无材料光照', '有材料避光', '有材料光照'][j], edge, 14, 'start') +
              r(97, y - 12, 186, 24, ice) +
              panel(97, y - 12, v * 1.86, 24, i ? 'jade' : 'slate') +
              t(293, y + 5, i ? v + '%' : v, ink, 14, 'start')
            )
          }) +
          t(180, 237, i ? '长条表示浓度下降的百分比' : '长条表示一小时后原染料浓度，单位 mg/L', pine, 14)
        )
      if (i === 2)
        return (
          badge(180, 25, '原染料减少时的可能去向', 260) +
          rep(3, (j) => {
            const x = 64 + 116 * j
            return (
              (j === 0
                ? material(x, 118, 10, 1.45)
                : j === 1
                  ? vial(x, 132, 0, 56, 68)
                  : t(x, 91, 'CO₂ 等', ink, 16) + t(x, 123, '无机物', ink, 16)) +
              t(x, 170, ['被材料吸附', '生成无色有机物', '完全矿化'][j], ink, 14)
            )
          }) +
          t(180, 208, '中间的溶液即使无色，也可能含有机物', edge, 14) +
          t(180, 243, '仅凭原染料变少，不能判定完全矿化', pine, 14)
        )
      return (
        badge(180, 25, '密闭体系内按碳元素核算', 222) +
        consoleFace(31, 54, 298, 111, 'slate', paper) +
        r(40, 111, 280, 44, ice) +
        t(180, 91, '气相 CO₂ 中碳的净增量', ink, 15) +
        t(180, 140, '溶液无机碳的净增量', ink, 15) +
        t(180, 201, '两项分别扣除空白，再合计', edge, 14) +
        t(180, 237, '除以染料初始碳量，估算矿化比例', pine, 14)
      )
    }
    workFigure(
      'C23-1_3',
      '有无光照和材料时原染料浓度的变化',
      controls,
      [
        [
          '辨认实测结果',
          String.raw`有材料光照组的原染料浓度下降了 $90\%$。避光时也下降了 $30\%$，说明还要考虑无光时的影响。单独光照组的结果也不能忽略。`,
        ],
        [
          '区分脱色与矿化',
          '材料可能吸附原染料，染料发生反应也可能先变成无色有机物。浓度降低本身不能说明其中多少碳已经转化为无机碳。',
        ],
        [
          '补充碳收支证据',
          String.raw`在密闭体系中分别测量气相 $\ce{CO2}$ 和液相无机碳，统一折算为碳的质量，扣除空白干扰。若无其他无机碳去向，可将两项净增量之和与初始染料含碳量相比。`,
        ],
      ],
      264
    )
    function endpoint(i) {
      const X = (t) => 61 + 12.5 * t,
        Y = (c) => 190 - 1.26 * c
      if (i === 2)
        return (
          badge(180, 26, '比较达到同一终点的平均消耗速率', 279) +
          rep(2, (j) => {
            const y = 82 + 74 * j
            return (
              t(23, y - 12, j ? '对照材料' : '新材料', edge, 14, 'start') +
              panel(23, y, j ? 142 : 284, 26, j ? 'slate' : 'jade') +
              label(j ? 94 : 165, y + 18, j ? '80 ÷ 20 = 4' : '80 ÷ 10 = 8', ink, 15)
            )
          }) +
          t(180, 214, '单位 mg/(L·min)', edge, 14) +
          t(180, 246, '本段平均速率之比为 2 ∶ 1', pine, 14)
        )
      if (i === 3)
        return (
          badge(180, 25, '还缺少平衡状态的组成', 222) +
          rep(2, (j) => {
            const y = 82 + j * 77
            return (
              t(22, y + 5, j ? '对照' : '新材料', edge, 14, 'start') +
              panel(86, y - 16, 84, 32, j ? 'slate' : 'jade') +
              label(128, y + 5, j ? '20 min' : '10 min', ink, 14) +
              arrow(181, y, 239, y, teal, 2.1) +
              badge(293, y + 5, '待测', 79, brick, warm)
            )
          }) +
          t(180, 211, '继续跟踪组成，必要时从正逆两个方向验证', edge, 14) +
          t(180, 246, '仅凭到达某浓度的快慢，不能比较平衡转化率', pine, 14)
        )
      return (
        t(18, 27, '浓度 / (mg/L)', edge, 13, 'start') +
        l(61, 46, 61, 190, edge, 1.7) +
        l(61, 190, 331, 190, edge, 1.7) +
        rep(3, (j) => {
          const y = Y([0, 20, 100][j])
          return (
            t(51, y + 5, [0, 20, 100][j], edge, 13, 'end') + (j ? dash(X(0), y, X(20), y, line, 1.5) : '')
          )
        }) +
        ball(X(0), Y(100), 6, 'ochre') +
        t(77, Y(100) + 5, '共同起点', edge, 14, 'start') +
        rep(2, (j) => {
          const x = X(10 + 10 * j),
            y = Y(20)
          return (
            dash(x, y, x, 190, gray, 1.5) +
            ball(x, y, 7, j ? 'slate' : 'jade') +
            t(x, 139, j ? '对照' : '新材料', edge, 14) +
            t(x, 211, 10 + 10 * j, edge, 14)
          )
        }) +
        t(112, 210, '时间 / min', edge, 13) +
        (i
          ? arrow(146, Y(100), 146, Y(20) - 8, brick, 1.8) + t(159, 103, '减少 80 mg/L', brick, 14, 'start')
          : '') +
        t(180, 247, i ? '两组该时刻的转化率均为 80%' : '只标实测点，点间变化未知', pine, 14)
      )
    }
    workFigure(
      'C23-1_4',
      '同一反应在相同温度下达到相同浓度的时间记录',
      endpoint,
      [
        [
          '先比较转化程度',
          String.raw`两组的反应物浓度都从 $100$ 降到 $20\,\mathrm{mg/L}$。体积不变且浓度降低只来自该反应，因而各自测量终点的转化率均为 $80\%$。`,
        ],
        [
          '再比较快慢',
          String.raw`分别用相同的浓度减少量除以对应时间，得 $8$ 和 $4\,\mathrm{mg/(L\cdot min)}$。相差一倍的是达到该终点这段时间内的平均消耗速率。`,
        ],
        [
          '确定还需哪类证据',
          '相同温度下，单纯改变催化剂不会改变平衡常数。两组都须排除吸附与副反应，跟踪体系组成至平衡，必要时从正逆两方向核实，再比较平衡转化率。',
        ],
      ],
      267
    )
  }

  // C24-1. Arrows between the half-reactions denote electrons, not
  // material flow. Only the case with peroxide disproportionation has
  // two separate contributions to the gas yield.
  {
    function valence(x, y, n, hue) {
      return panel(x - 19, y - 15, 38, 30, hue) + label(x, y + 5, n, ink, 15)
    }
    function redox(i) {
      if (i === 2)
        return (
          badge(180, 26, '再配氧、氢，最后核对电荷', 251) +
          t(180, 76, 'MnO₂ ＋ 2Fe²⁺ ＋ 4H⁺', ink, 17) +
          arrow(180, 92, 180, 123, teal, 2.3) +
          t(180, 151, 'Mn²⁺ ＋ 2Fe³⁺ ＋ 2H₂O', ink, 17) +
          t(180, 198, '左侧 2 × (＋2) ＋ 4 = ＋8', edge, 14) +
          t(180, 232, '右侧 2 ＋ 2 × (＋3) = ＋8', pine, 14)
        )
      return (
        badge(180, 24, i ? '让得失电子数相等' : '先标出转化前后的化合价', 247) +
        rep(2, (j) => {
          const x = 88 + 184 * j
          return (
            t(x, 69, j ? 'MnO₂' : i ? '2Fe²⁺' : 'Fe²⁺', ink, 16) +
            valence(x, 102, j ? '＋4' : '＋2', j ? 'slate' : 'jade') +
            arrow(x, 123, x, 145, edge, 1.8) +
            valence(x, 165, j ? '＋2' : '＋3', j ? 'slate' : 'jade') +
            t(x, 205, j ? 'Mn²⁺' : i ? '2Fe³⁺' : 'Fe³⁺', ink, 16)
          )
        }) +
        (i ? arrow(122, 132, 237, 132, brick, 2.3) + t(180, 116, '转移 2e⁻', brick, 14) : '') +
        t(180, 240, i ? '每 1 mol MnO₂ 消耗 2 mol Fe²⁺' : '铁的化合价升高，锰的化合价降低', pine, 14)
      )
    }
    fieldFigure(
      'C24-1',
      '由锰和铁的化合价变化配平酸性浸出反应',
      String.raw`$\ce{MnO2}$ 中锰为 $+4$ 价，进入溶液后变为 $+2$ 价。铁由 $+2$ 价升到 $+3$ 价。方格内标出发生变化的元素的化合价。`,
      redox,
      [
        ['找变价'],
        [
          '配电子',
          String.raw`每个锰原子得到两个电子，每个亚铁离子失去一个电子。因此还原 $0.40\,\mathrm{mol}$ 二氧化锰需要 $0.80\,\mathrm{mol}$ 亚铁离子。`,
        ],
        [
          '查原子和电荷',
          String.raw`二氧化锰中的两个氧配成两分子水，需要四个氢离子。核对 $\ce{MnO2 + 2Fe^2+ + 4H+ -> Mn^2+ + 2Fe^3+ + 2H2O}$，方程式两边各种原子数和电荷总数分别相等。`,
        ],
      ],
      261
    )
    function phases(i) {
      if (i === 2)
        return (
          badge(180, 25, '过滤分开两相，分别追踪元素', 249) +
          rep(2, (j) => {
            const x = j ? 269 : 91
            return (
              (j
                ? panel(x - 55, 127, 110, 12, 'slate') + sediment(x - 43, 127, 86, 22, '#d6e0da')
                : vessel(x, 139, 88, 71, 0.73, '#ffecb3', '', false)) +
              t(x, 169, j ? '滤渣' : '滤液', edge, 14) +
              t(x, 203, j ? 'SiO₂' : 'Zn²⁺ 和 Fe³⁺', ink, 16)
            )
          }) +
          t(180, 240, '锌进入滤液，硅留在滤渣中', pine, 15)
        )
      return (
        badge(180, 26, '矿粉中只有三种氧化物', 227) +
        rep(3, (j) => {
          const x = 65 + 115 * j
          return (
            consoleFace(x - 47, 54, 94, 57, j === 1 ? 'clay' : 'slate', paper) +
            t(x, 88, ['ZnO', 'Fe₂O₃', 'SiO₂'][j], ink, 16) +
            arrow(x, 119, x, 154, edge, 1.8) +
            t(x, 183, i ? ['Zn²⁺', 'Fe³⁺', 'SiO₂ 固体'][j] : j === 2 ? '不反应' : '全部溶解', edge, 14)
          )
        }) +
        t(180, 230, i ? '过滤前，只有二氧化硅仍是固体' : '用过量稀硫酸浸取，再过滤', pine, 14)
      )
    }
    workFigure(
      'C24-1_0',
      '酸浸前后的含锌、铁、硅物质',
      phases,
      [
        [
          '按题设判断是否溶解',
          String.raw`氧化锌和氧化铁分别变为可溶的锌盐和铁盐，$\ce{SiO2}$ 不与稀硫酸反应，仍然是固体。`,
        ],
        [
          '按相态判断去向',
          '过滤时，已溶解的锌、铁随溶液进入滤液，硅随二氧化硅留在滤渣中。锌进入滤液并不表示铁已经分离。',
        ],
      ],
      260
    )
    function electrons(i) {
      if (!i)
        return (
          badge(180, 24, '酸性溶液中反应的两组物质', 245) +
          rep(2, (j) => {
            const y = 82 + 72 * j
            return (
              t(81, y + 5, j ? 'Fe²⁺' : 'MnO₂', ink, 17) +
              arrow(124, y, 236, y, teal, 2.3) +
              t(277, y + 5, j ? 'Fe³⁺' : 'Mn²⁺', ink, 17)
            )
          }) +
          t(180, 226, '实际浸出 0.25 mol MnO₂', pine, 15)
        )
      return (
        badge(180, 25, i === 1 ? '按每个粒子的变价数比较' : '按转移电子的总量换算', 245) +
        rep(2, (k) => {
          const x = 80 + 200 * k
          return (
            t(x, 78, k ? 'MnO₂' : 'Fe²⁺', ink, 16) +
            t(x, 121, k ? '＋4 → ＋2' : '＋2 → ＋3', edge, 14) +
            t(x, 168, i === 1 ? (k ? '每个得 2e⁻' : '每个失 1e⁻') : k ? '0.25 mol' : '0.50 mol', ink, 15)
          )
        }) +
        arrow(130, 116, 230, 116, brick, 2.1) +
        (i === 2 ? t(180, 99, '0.50 mol e⁻', brick, 14) : t(180, 99, '电子', brick, 14)) +
        t(180, 222, i === 1 ? '每还原 1 个锰，需要 2 个亚铁离子' : '0.25 × 2 = 0.50 mol', pine, 15)
      )
    }
    workFigure(
      'C24-1_1',
      '二氧化锰和亚铁离子的电子转移计量',
      electrons,
      [
        [
          '比较得失电子数',
          String.raw`锰从 $+4$ 价降至 $+2$ 价，每个得两个电子。$\ce{Fe^2+}$ 变为 $\ce{Fe^3+}$，每个失一个电子。`,
        ],
        [
          '从电子总量换回试剂量',
          String.raw`$0.25\,\mathrm{mol}$ 二氧化锰共接受 $0.50\,\mathrm{mol}$ 电子，需要等物质的量的亚铁离子提供。`,
        ],
      ],
      244
    )
    function zinc(i) {
      if (i === 2)
        return (
          badge(180, 26, '只按锌元素作质量守恒', 219) +
          t(24, 74, '原有锌 3.25 kg', ink, 14, 'start') +
          panel(24, 89, 280.8, 36, 'jade') +
          panel(304.8, 89, 31.2, 36, 'slate') +
          label(154, 112, '进入浸出液 2.925 kg', ink, 15) +
          arrow(271, 161, 318, 132, edge, 1.9) +
          t(261, 174, '留渣 0.325 kg', edge, 14, 'end') +
          t(180, 223, '2.925 ÷ 3.25 = 90%', pine, 16)
        )
      return (
        badge(180, 26, i ? '两份固体分别乘自己的含锌率' : '原矿与干滤渣的记录', 268) +
        rep(2, (j) => {
          const x = 94 + 172 * j
          return (
            t(x, 75, j ? '干滤渣' : '原矿', ink, 15) +
            crate(x, 152, j ? 84 : 132, j ? 37 : 65, j ? 'slate' : 'sand') +
            label(x, j ? 139 : 125, j ? '2.50 kg' : '10.0 kg', ink, 15) +
            t(x, 183, j ? '锌占 13.0%' : '锌占 32.5%', edge, 14) +
            (i ? t(x, 222, j ? '锌 0.325 kg' : '锌 3.25 kg', teal, 15) : '')
          )
        }) +
        (i ? '' : t(180, 226, '除留在渣中的锌外，其余锌都进入浸出液', pine, 14))
      )
    }
    workFigure(
      'C24-1_2',
      '原矿含锌率与干滤渣含锌率的基准',
      zinc,
      [
        [
          '分别换成锌的质量',
          String.raw`原矿含锌 $10.0\times32.5\%=3.25\,\mathrm{kg}$。干滤渣的 $13.0\%$ 以滤渣为基准，渣中锌为 $2.50\times13.0\%=0.325\,\mathrm{kg}$。`,
        ],
        [
          '扣掉未浸出的锌',
          String.raw`进入液相的锌为 $3.25-0.325=2.925\,\mathrm{kg}$，浸出率为 $2.925/3.25=90\%$。滤渣中还含有其他成分，不能把它的总质量当成损失的锌。`,
        ],
      ],
      246
    )
    function peroxide(i) {
      if (i === 3)
        return (
          badge(180, 27, '选用 ZnO 调高 pH', 205) +
          t(180, 81, 'ZnO ＋ 2H⁺ → Zn²⁺ ＋ H₂O', ink, 17) +
          t(180, 122, '消耗 H⁺，引入的仍是目标离子', edge, 14) +
          dash(22, 145, 338, 145, line, 1.6) +
          t(180, 186, 'CaO ＋ 2H⁺ → Ca²⁺ ＋ H₂O', ink, 17) +
          t(180, 226, '若用 CaO 会引入新的 Ca²⁺', brick, 14)
        )
      if (i === 2)
        return (
          badge(180, 27, '从纯 H₂O₂ 换算到溶液', 224) +
          t(180, 71, '0.10 mol × 34 g/mol = 3.4 g', ink, 15) +
          panel(25, 105, 31, 34, 'jade') +
          panel(56, 105, 279, 34, 'azure') +
          label(194, 127, '溶剂等占 90.0%', ink, 14) +
          arrow(77, 176, 41, 145, teal, 2) +
          t(85, 185, 'H₂O₂ 占 10.0%', teal, 14, 'start') +
          t(180, 230, '所需溶液 3.4 ÷ 0.100 = 34 g', pine, 15)
        )
      return (
        badge(180, 25, '酸性锌浸出液中除铁', 214) +
        rep(2, (j) => {
          const x = j ? 265 : 95
          return (
            t(x, 73, j ? 'H₂O₂' : i ? '2Fe²⁺' : 'Fe²⁺', ink, 17) +
            arrow(x, 91, x, 129, edge, 1.8) +
            t(x, 158, j ? (i ? '2H₂O' : 'H₂O') : i ? '2Fe³⁺' : 'Fe³⁺', ink, 17) +
            t(x, 196, j ? (i ? 'H₂O₂ 0.10 mol' : 'H₂O₂ 10.0%') : 'Fe²⁺ 0.20 mol', edge, 14)
          )
        }) +
        (i ? arrow(130, 109, 230, 109, brick, 2.3) + t(180, 94, '2e⁻', brick, 14) : '') +
        t(180, 235, i ? '酸性条件下左侧还需补 2H⁺' : '氧化后加 ZnO 调节 pH，除铁留锌', pine, 14)
      )
    }
    workFigure(
      'C24-1_3',
      '先氧化亚铁离子再调节酸度的计量与选料',
      peroxide,
      [
        [
          '用电子守恒配平',
          String.raw`$\ce{2Fe^2+ + H2O2 + 2H+ -> 2Fe^3+ + 2H2O}$。每个亚铁离子失一个电子，每分子过氧化氢得两个电子。处理 $0.20\,\mathrm{mol}$ 亚铁离子需过氧化氢 $0.10\,\mathrm{mol}$。`,
        ],
        [
          '看清质量分数的分母',
          String.raw`纯过氧化氢质量为 $0.10\times34=3.4\,\mathrm{g}$。这是溶液质量的 $10.0\%$，故所需溶液质量为 $34\,\mathrm{g}$。`,
        ],
        [
          '判断除铁的条件',
          String.raw`先氧化成 $\ce{Fe^3+}$，使铁在较低 $\mathrm{pH}$ 就能水解沉淀，有利于把锌保留在滤液中。$\ce{ZnO}$ 能消耗氢离子，也不会像 $\ce{CaO}$ 那样引入新的金属离子种类。`,
        ],
      ],
      257
    )
    function twoSources(i) {
      if (i === 1)
        return (
          badge(180, 26, '主反应中 H₂O₂ 提供电子', 231) +
          t(180, 74, 'MnO₂ ＋ H₂O₂ ＋ 2H⁺', ink, 17) +
          arrow(180, 90, 180, 119, teal, 2.3) +
          t(180, 146, 'Mn²⁺ ＋ O₂↑ ＋ 2H₂O', ink, 17) +
          t(180, 191, '锰 ＋4 → ＋2　过氧化物中氧 −1 → 0', edge, 14) +
          t(180, 233, '0.10 mol MnO₂ 对应 0.10 mol O₂', pine, 15)
        )
      return (
        badge(180, 26, i ? '分别计算两路生成的氧气' : '气体来自两个反应', 241) +
        rep(2, (j) => {
          const x = 93 + j * 174
          return screenPart(x, j, i)
        }) +
        t(180, 204, i ? '自行分解 2H₂O₂ → 2H₂O ＋ O₂↑' : '另有的 0.040 mol H₂O₂ 全部自行分解', edge, 14) +
        t(180, 241, i ? '合计 0.10 ＋ 0.020 = 0.12 mol O₂' : '主反应中 MnO₂ 转为 Mn²⁺', pine, 14)
      )
    }
    function screenPart(x, j, i) {
      return (
        consoleFace(x - 73, 53, 146, 122, j ? 'azure' : 'slate', paper) +
        t(x, 84, j ? '自行分解' : '主反应', ink, 14) +
        t(x, 117, j ? '0.040 mol H₂O₂' : '0.10 mol MnO₂', edge, 14) +
        t(x, 151, i ? (j ? 'O₂ 0.020 mol' : 'O₂ 0.10 mol') : 'O₂ 的量待求', teal, 14)
      )
    }
    workFigure(
      'C24-1_4',
      '酸性浸出中主反应与过氧化氢自行分解的产气量',
      twoSources,
      [
        [
          '确定主反应中的作用',
          String.raw`锰得两个电子，$\ce{H2O2}$ 中两个氧由 $-1$ 价升至 $0$ 价，故过氧化氢在主反应中是还原剂。配平得 $\ce{MnO2 + H2O2 + 2H+ -> Mn^2+ + O2 ^ + 2H2O}$。`,
        ],
        [
          '另算分解产生的氧气',
          String.raw`主反应产生 $0.10\,\mathrm{mol}$ 氧气。另有过氧化氢按 $\ce{2H2O2 -> 2H2O + O2 ^}$ 分解，产生 $0.040/2=0.020\,\mathrm{mol}$ 氧气。两路合计 $0.12\,\mathrm{mol}$。`,
        ],
      ],
      261
    )
  }

  // C24-2. A magnified wet cake shows retained liquid explicitly.
  // AgCl tests use a fresh portion of the last wash.
  {
    function cake(x, y) {
      return g(
        x,
        y,
        crisp(
          r(-62, -76, 124, 77, glass) +
            r(-59, -76, 118, 70, clear) +
            r(-59, -45, 118, 36, '#b7ddd9') +
            rep(15, (j) => {
              const x = -53 + 21 * (j % 5) + (Math.floor(j / 5) % 2) * 5,
                y = -23 - Math.floor(j / 5) * 13
              return chip(x, y, 17, 12, '#709a9f', 2) + chip(x + 1.5, y + 1.5, 14, 9, white, 1.4)
            }) +
            r(-59, -9, 118, 5, gray) +
            rep(16, (k) => r(-56 + 7 * k, -9, 3, 5, rim)) +
            panel(-66, 0, 132, 9, 'slate') +
            panel(-12, 9, 24, 6, 'slate')
        )
      )
    }
    function whiteTurbidity() {
      return rep(47, (j) => r(14 * Math.sin(2.54 * j), -54 + ((j * 13.12) % 38), 3.4, 2.8, white))
    }
    function concept(i) {
      if (!i)
        return (
          badge(180, 24, '沉淀阶段　检查硫酸根是否残留', 281) +
          vessel(85, 160, 97, 86, 0.78, 'water', sediment(4, 82, 89, 13, white), false) +
          arrow(142, 113, 222, 113, teal, 2) +
          t(182, 95, '取上清液', edge, 14) +
          tube(274, 161, 'water', 91, 42, 0.6) +
          droplet(274, 52, 'water', 1.2) +
          t(85, 191, '已有 BaSO₄', edge, 14) +
          t(274, 191, '补加 BaCl₂', edge, 14) +
          t(180, 231, '观察另取的清液中是否新出现白色浑浊', pine, 14)
        )
      if (i === 1)
        return (
          badge(180, 26, '洗涤阶段　滤饼的局部放大', 238) +
          cake(93, 136) +
          arrow(169, 86, 143, 93, edge, 1.8) +
          t(176, 88, '白色颗粒为 BaSO₄', ink, 14, 'start') +
          arrow(170, 135, 145, 125, teal, 1.8) +
          t(176, 139, '间隙里仍有母液', pine, 14, 'start') +
          droplet(93, 171, 'water', 1.3) +
          t(180, 210, '让洗液带走附着的可溶性氯化物', edge, 14) +
          t(180, 239, '最后一次洗液单独收集', pine, 14)
        )
      return (
        badge(180, 26, '在另取的末次洗液中检验 Cl⁻', 245) +
        rep(2, (j) => {
          const x = 89 + 182 * j
          return (
            t(x, 68, j ? '再加 AgNO₃' : '先用稀硝酸酸化', edge, 14) +
            droplet(x, 88, 'water', 1.15) +
            tube(x, 183, 'water', 79, 43, 0.62)
          )
        }) +
        arrow(132, 135, 228, 135, teal, 2.1) +
        t(180, 215, '未见白色沉淀，说明未检出 Cl⁻', pine, 14) +
        t(180, 244, '不能改用盐酸酸化，它也会带来 Cl⁻', brick, 14)
      )
    }
    fieldFigure(
      'C24-2',
      '沉淀完全和沉淀洗净，分别该检验哪一份液体',
      String.raw`以沉淀硫酸钡为例。静置后另取上清液，补加少量氯化钡溶液，检查是否仍有可检出的硫酸根。此时观察的是有没有新沉淀生成。`,
      concept,
      [
        ['取上清液'],
        [
          '看滤饼',
          '即使沉淀已经完全生成，过滤所得固体表面和颗粒间隙仍会夹带母液。若要除去其中的可溶性盐，还须洗涤。',
        ],
        [
          '取末次洗液',
          String.raw`检查可溶性氯化物，应把末次洗液另取少量，用稀硝酸酸化后加硝酸银。若有 $\ce{Cl-}$，可发生 $\ce{Ag+ + Cl- -> AgCl v}$。判断结果受检出限约束。`,
        ],
      ],
      264
    )
    function sulfate(i) {
      if (!i)
        return (
          badge(180, 25, '已加 BaCl₂ 生成白色沉淀', 228) +
          vessel(180, 162, 136, 98, 0.71, 'water', sediment(4, 94, 128, 22, white), false) +
          t(180, 196, '原液含 SO₄²⁻，无其他离子干扰', edge, 14) +
          t(180, 232, '还要判断液体中是否有硫酸根残留', pine, 14)
        )
      if (i === 1)
        return (
          badge(180, 25, '选对取样位置', 169) +
          vessel(83, 165, 103, 109, 0.77, 'water', sediment(4, 105, 95, 17, white), false) +
          l(47, 105, 124, 105, teal, 1.5) +
          arrow(137, 105, 230, 105, teal, 2.1) +
          t(186, 86, '取上清液', edge, 14) +
          tube(269, 165, 'water', 109, 41, 0.48) +
          t(83, 195, '已有沉淀', edge, 14) +
          t(269, 195, '另行检验', pine, 14) +
          t(180, 233, '若取到原沉淀，会妨碍观察新浑浊', edge, 14)
        )
      return (
        badge(180, 25, '向另取的上清液中补加 BaCl₂', 249) +
        rep(2, (j) => {
          const x = 91 + j * 178
          return (
            droplet(x, 53, 'water', 1.22) +
            tube(x, 163, 'water', 91, 44, 0.67, j ? '' : whiteTurbidity()) +
            t(x, 195, j ? '无新浑浊' : '出现新浑浊', ink, 14) +
            t(x, 230, j ? '未检出 SO₄²⁻' : '仍有 SO₄²⁻', j ? pine : brick, 15)
          )
        }) +
        split(180, 46, 155)
      )
    }
    workFigure(
      'C24-2_0',
      '已有硫酸钡沉淀时怎样判断硫酸根是否仍有剩余',
      sulfate,
      [
        [
          '先避开已有沉淀',
          '静置，等原来的沉淀沉降，另取少量澄清上层液。原有沉淀的多少和颜色不能直接说明液体中是否还有硫酸根。',
        ],
        [
          '补加沉淀剂',
          String.raw`滴入少量 $\ce{BaCl2}$ 溶液，若没有新白色沉淀，说明在此检出限下硫酸根已沉淀完全。滴加硫酸钠检验的是钡离子。`,
        ],
      ],
      252
    )
    function windowAt(i) {
      const X = (p) => 81 + (p - 2) * 51
      return (
        badge(180, 24, i === 2 ? '先氧化，选择除铁留铜的区间' : '不同含铁离子和铜离子的沉淀界限', 281) +
        (i === 2 ? r(X(3.2), 44, X(5) - X(3.2), 153, fog) : '') +
        rep(3, (j) => {
          const x = X([3.2, 5, 6.2][j]),
            y = 76 + 47 * j
          return (
            t(18, y + 5, ['Fe³⁺', 'Cu²⁺', 'Fe²⁺'][j], ink, 15, 'start') +
            l(X(2), y, X(7), y, line, 1.6) +
            (i === 1 && j === 2 ? arrow(x, y + 7, x, y + 24, brick, 2) : '') +
            t(x, y - 10, ['完全 3.2', '开始 5.0', '开始 6.2'][j], edge, 13) +
            (j ? ball(x, y, 6, j === 1 ? 'azure' : 'slate') : panel(x - 6, y - 6, 12, 12, 'clay'))
          )
        }) +
        l(X(2), 200, X(7), 200, edge, 1.6) +
        t(31, 205, 'pH', edge, 14) +
        rep(6, (j) => l(X(2 + j), 200, X(2 + j), 206, edge, 1.5) + t(X(2 + j), 222, 2 + j, edge, 13)) +
        (i === 2
          ? l(X(3.2), 190, X(5), 190, teal, 3) +
            o(X(3.2), 190, 4, teal, teal, 1.5) +
            o(X(5), 190, 4, white, teal, 1.7) +
            dash(X(4), 92, X(4), 186, teal, 1.6)
          : '') +
        t(
          180,
          258,
          [
            'pH 从左到右增大，注意开始与完全的区别',
            '直接升高 pH 时，铜先于亚铁离子沉淀',
            '3.2 ≤ pH ＜ 5.0，可取 pH = 4.0',
          ][i],
          pine,
          14
        )
      )
    }
    workFigure(
      'C24-2_1',
      '三种离子开始沉淀或沉淀完全时的酸度',
      windowAt,
      [
        [
          '先排除直接调节酸度',
          String.raw`若保留 $\ce{Fe^2+}$，铜离子在 $\mathrm{pH}=5.0$ 就开始沉淀，而亚铁离子到 $6.2$ 才开始沉淀。此时不能靠升高 $\mathrm{pH}$ 先除去铁而保留铜。`,
        ],
        [
          '将下限与上限相交',
          String.raw`先把 $\ce{Fe^2+}$ 氧化为 $\ce{Fe^3+}$。使铁沉淀完全需 $\mathrm{pH}\ge3.2$，保留铜离子需 $\mathrm{pH}<5.0$。可调至 $4.0$ 再过滤。实心点表示含端点，空心点表示不含端点。`,
        ],
      ],
      278
    )
    function ions(i) {
      if (!i)
        return (
          badge(180, 26, '混合两份溶液，按完全反应计算', 263) +
          rep(2, (j) => {
            const x = 92 + j * 176
            return (
              vessel(x, 136, 75, 74, 0.66, 'water', '', false) +
              t(x, 168, j ? 'Na₂CO₃' : 'CaCl₂', ink, 16) +
              t(x, 199, j ? '0.080 mol' : '0.100 mol', edge, 14)
            )
          }) +
          t(180, 237, '过滤并充分洗涤，合并滤液和洗液', pine, 14)
        )
      const ns = i === 1 ? [5, 4] : [1, 10]
      return (
        badge(180, 26, i === 1 ? '混合前　比较钙离子与碳酸根' : '合并液中只比较钙离子与氯离子', 279) +
        rep(2, (j) => {
          const y = 80 + j * 56
          return (
            t(20, y + 5, j ? (i === 1 ? 'CO₃²⁻' : 'Cl⁻') : 'Ca²⁺', edge, 15, 'start') +
            rep(ns[j], (k) => ball(92 + k * 25, y, 9, j ? 'jade' : 'azure')) +
            (!j && i === 1 ? t(262, y + 5, '0.100 mol', ink, 14) : '')
          )
        }) +
        (i === 1 ? rep(4, (j) => l(92 + j * 25, 94, 92 + j * 25, 122, teal, 2.4)) : '') +
        t(180, 189, '每个小球表示相应离子 0.020 mol', edge, 14) +
        t(180, 229, i === 1 ? '碳酸根先用完，钙离子还剩一份' : '0.020 ∶ 0.200 = 1 ∶ 10', pine, 15)
      )
    }
    workFigure(
      'C24-2_2',
      '氯化钙和碳酸钠反应后各离子留在何处',
      ions,
      [
        [
          '按一比一扣去沉淀的钙',
          String.raw`$\ce{Ca^2+ + CO3^2- -> CaCO3 v}$。碳酸根只有 $0.080\,\mathrm{mol}$，沉淀等量的钙离子，合并液中剩下 $0.020\,\mathrm{mol}$ 钙离子。`,
        ],
        [
          '保留全部氯离子',
          String.raw`每摩尔氯化钙含两摩尔氯离子。氯离子不进入沉淀，充分洗涤并合并滤液和洗液后仍有 $0.200\,\mathrm{mol}$，所以钙离子与氯离子的物质的量之比为 $1:10$。`,
        ],
      ],
      258
    )
    function interference(i) {
      if (!i)
        return (
          badge(180, 25, '碳酸钠稍过量，混合后生成 CaCO₃', 265) +
          rep(2, (j) => {
            const x = 88 + 184 * j
            return (
              t(x, 79, j ? 'Na₂CO₃' : 'CaCl₂', ink, 16) + arrow(x, 93, 180 + (j ? 17 : -17), 135, edge, 1.8)
            )
          }) +
          vessel(180, 204, 90, 65, 0.7, 'water', sediment(4, 61, 82, 14, white), false) +
          t(180, 239, '题设要求检验可溶性氯化物是否洗净', pine, 14)
        )
      if (i === 1)
        return (
          badge(180, 25, '湿滤饼局部放大', 176) +
          cake(93, 145) +
          t(175, 87, '颗粒为 CaCO₃', ink, 15, 'start') +
          t(175, 123, '母液含 NaCl', edge, 14, 'start') +
          t(175, 159, '也有过量 Na₂CO₃', edge, 14, 'start') +
          droplet(93, 182, 'water', 1.2) +
          t(180, 229, '洗去母液，另取末次洗液作检验', pine, 14)
        )
      if (i === 2)
        return (
          badge(180, 25, '直接加 AgNO₃ 可能出现的干扰', 263) +
          rep(2, (j) => {
            const x = 92 + j * 176
            return (
              tube(
                x,
                151,
                'water',
                90,
                48,
                0.68,
                g(
                  0,
                  0,
                  rep(30, (k) =>
                    r(16 * Math.sin(2.4 * k), -56 + ((k * 11.2) % 38), 4, 3, j ? '#f1dfaa' : white)
                  )
                )
              ) +
              t(x, 184, j ? 'Ag₂CO₃' : 'AgCl', ink, 15) +
              t(x, 213, j ? '干扰沉淀' : '目标沉淀', j ? brick : pine, 14)
            )
          }) +
          t(180, 248, '浑浊本身不能证明仍有 Cl⁻', edge, 14)
        )
      return (
        badge(180, 25, '在少量末次洗液中分两步检验', 259) +
        rep(2, (j) => {
          const x = 91 + 178 * j
          return (
            t(x, 66, j ? '再加 AgNO₃' : '先加足量稀硝酸', ink, 14) +
            droplet(x, 88, 'water', 1.1) +
            tube(x, 189, 'water', 82, 45, 0.62, j ? '' : bubbles(0, -14, 5)) +
            t(x, 219, j ? '观察有无白色沉淀' : '先除去 CO₃²⁻', edge, 14)
          )
        }) +
        arrow(131, 142, 229, 142, teal, 2.2) +
        t(180, 250, '未见白色沉淀，视为氯离子已洗净', pine, 14)
      )
    }
    workFigure(
      'C24-2_3',
      '制备碳酸钙时滤饼的洗涤和末次洗液检验',
      interference,
      [
        [
          '找母液中的可溶物',
          '碳酸钙颗粒表面和空隙中有母液，内含反应生成的氯化钠和剩余的碳酸钠。为得到较纯的固体，需要洗涤。',
        ],
        [
          '找出可能的误判',
          String.raw`若直接滴入硝酸银，剩余的碳酸根也可能与银离子形成难溶的 $\ce{Ag2CO3}$。图中分别表示两种可能产生沉淀的原因。只凭浑浊可能误判为还有氯离子。`,
        ],
        [
          '先除干扰再检验',
          String.raw`另取少量末次洗液，先加足量稀硝酸除去碳酸根，再滴加硝酸银。若无白色沉淀，说明在此检出限下已检不出氯离子。酸化的是洗液，酸不能直接加到 $\ce{CaCO3}$ 滤饼上。`,
        ],
      ],
      270
    )
    function residual(i) {
      if (i === 2)
        return (
          badge(180, 24, '每轮保留上一轮溶质的一半', 252) +
          rep(4, (j) => {
            const y = 65 + j * 39
            return (
              t(20, y + 5, j ? '第 ' + j + ' 次' : '洗前', ink, 14, 'start') +
              panel(81, y - 11, 184 / 2 ** j, 23, j ? 'jade' : 'slate') +
              t(279, y + 5, 100 / 2 ** j + '%', edge, 14, 'start')
            )
          }) +
          t(180, 238, '三次后保留 (1/2)³ = 12.5%', pine, 15)
        )
      return (
        badge(180, 25, i ? '一次充分混匀后再过滤' : '30 mL 纯水分三次等量使用', 253) +
        (i
          ? panel(30, 74, 150, 36, 'slate') +
            panel(180, 74, 150, 36, 'azure') +
            label(105, 97, '原有 10 mL', ink, 14) +
            label(255, 97, '加水 10 mL', ink, 14) +
            l(101, 113, 180, 133, edge, 1.7) +
            l(259, 113, 180, 133, edge, 1.7) +
            arrow(180, 133, 105, 153, teal, 2) +
            arrow(180, 133, 255, 153, edge, 2) +
            badge(180, 138, '混匀', 61) +
            t(105, 175, '留在滤饼 10 mL', teal, 14) +
            t(255, 175, '流出 10 mL', edge, 14) +
            t(180, 221, '两份液体浓度相同，留下溶质的一半', pine, 14)
          : cake(91, 151) +
            rep(3, (j) => droplet(196 + 55 * j, 80, 'water', 1.6) + t(196 + 55 * j, 115, '10 mL', edge, 13)) +
            t(248, 156, '每次均充分混合', edge, 14) +
            t(180, 211, '每次过滤后滤饼仍滞留 10 mL 溶液', pine, 14))
      )
    }
    workFigure(
      'C24-2_4',
      '滤饼反复洗涤时滞留液和氯化钠剩余量的关系',
      residual,
      [
        [
          '先算一轮',
          String.raw`每轮在原有 $10\,\mathrm{mL}$ 液体中加入 $10\,\mathrm{mL}$ 水，混匀后总体积为 $20\,\mathrm{mL}$。过滤后只留一半体积，氯化钠也只留这一轮开始时的一半。`,
        ],
        [
          '逐轮相乘',
          String.raw`每轮都以当时的剩余量为基准。三次洗涤后，氯化钠的剩余比例为 $\left(\dfrac12\right)^3=12.5\%$。`,
        ],
      ],
      258
    )
  }

  // C24-3. Green represents the anhydrous part in mass bars.
  // Crystal sprites of copper sulfate pentahydrate are blue.
  {
    function crystals(x, y, copper = true, k = 1) {
      return g(
        x,
        y,
        rep(5, (j) => {
          const [a, b] = [
            [-24, -3],
            [-6, -7],
            [16, -5],
            [-13, -17],
            [5, -20],
          ][j]
          return tile(
            a - 9,
            b - 10,
            [
              '....000000',
              '..00112220',
              '.033122220',
              '0333122220',
              '0333122210',
              '033312210.',
              '0333110...',
              '.00000....',
            ],
            copper ? [blue, '#3397cd', '#78caf0', '#bfebfb'] : [gray, '#9cb9bb', '#cadfd5', '#fbfdf2'],
            2
          )
        }),
        0,
        k
      )
    }
    function solution(i) {
      if (!i)
        return (
          badge(180, 27, '冷却析出 25 g CuSO₄·5H₂O', 249) +
          vessel(89, 153, 85, 96, 0.73, 'cu', '', false) +
          arrow(151, 115, 214, 115, teal, 2) +
          crystals(270, 143, true, 1.3) +
          shelf(213, 148, 329, 8, 'slate') +
          t(89, 186, 'CuSO₄ 48 g', ink, 14) +
          t(89, 217, '水 118 g', edge, 14) +
          t(269, 188, '晶体中也有水', blue, 14) +
          t(269, 219, '无蒸发损失', edge, 14)
        )
      if (i === 1)
        return (
          badge(180, 26, '每摩尔晶体的组成', 204) +
          panel(30, 65, 192, 33, 'jade') +
          panel(222, 65, 108, 33, 'azure') +
          label(126, 87, 'CuSO₄ 160 g', ink, 14) +
          label(276, 87, '水 90 g', ink, 14) +
          arrow(180, 112, 180, 148, edge, 2) +
          t(197, 135, '取 0.10 mol', edge, 14, 'start') +
          panel(30, 161, 192, 33, 'jade') +
          panel(222, 161, 108, 33, 'azure') +
          label(126, 182, 'CuSO₄ 16 g', ink, 14) +
          label(276, 182, '水 9 g', ink, 14) +
          t(180, 235, '两条只比较组成比例，盐与水均随晶体离开', pine, 14)
        )
      return (
        badge(180, 26, '按盐和水分别扣除', 204) +
        rep(2, (j) => {
          const y = 80 + j * 64
          return (
            t(38, y + 5, j ? '水' : '盐', ink, 15) +
            t(80, y + 5, j ? '118 − 9' : '48 − 16', edge, 15, 'start') +
            arrow(157, y, 188, y, edge, 2) +
            panel(200, y - 15, j ? 130.8 : 38.4, 31, j ? 'azure' : 'jade') +
            (j ? label(264, y + 5, '109 g', ink, 14) : t(253, y + 5, '32 g', ink, 15, 'start'))
          )
        }) +
        t(180, 199, '母液质量 32 ＋ 109 = 141 g', ink, 15) +
        t(180, 234, '与总质量 48 ＋ 118 − 25 一致', pine, 14)
      )
    }
    fieldFigure(
      'C24-3',
      '析出五水硫酸铜后，水和无水盐各剩多少',
      String.raw`初始溶液含 $48\,\mathrm{g}$ 无水硫酸铜和 $118\,\mathrm{g}$ 水。析出的晶体是 $\ce{CuSO4 * 5H2O}$，因而盐和水都要分开记。`,
      solution,
      [
        ['看晶体组成'],
        [
          '拆分水合盐',
          String.raw`晶体的摩尔质量为 $250\,\mathrm{g/mol}$。$25\,\mathrm{g}$ 晶体含 $0.10\,\mathrm{mol}$ 硫酸铜和 $0.50\,\mathrm{mol}$ 结晶水，分别为 $16\,\mathrm{g}$ 和 $9\,\mathrm{g}$。`,
        ],
        [
          '核对母液',
          String.raw`母液中有 $32\,\mathrm{g}$ 无水硫酸铜和 $109\,\mathrm{g}$ 水。若母液恰好饱和，每 $100\,\mathrm{g}$ 水可溶硫酸铜约 $32/109\times100=29.4\,\mathrm{g}$。`,
        ],
      ],
      255
    )
    function cool(i) {
      if (!i)
        return (
          badge(180, 25, '题给信息　只比较冷热水中的溶解性', 301) +
          rep(2, (j) => {
            const x = 90 + j * 180
            return (
              badge(x, 78, j ? '少量杂质' : '目标盐', 126, j ? pine : blue, j ? fog : ice) +
              t(x, 126, j ? '冷水中极易溶' : '升温时溶解度', ink, 14) +
              t(x, 163, j ? '热水中也极易溶' : '明显增大', edge, 14)
            )
          }) +
          split(180, 49, 121) +
          t(180, 218, '起始为目标盐的热浓溶液', pine, 14)
        )
      if (i === 1)
        return (
          badge(180, 25, '降温时目标盐的溶解度降低', 250) +
          rep(2, (j) => {
            const x = 87 + 186 * j
            return (
              vessel(x, 153, 101, 90, 0.78, 'water', j ? crystals(52, 83, false, 0.9) : '', false) +
              t(x, 183, j ? '降温后析出固体' : '热浓溶液', edge, 14)
            )
          }) +
          arrow(155, 109, 205, 109, teal, 2) +
          t(180, 225, '少量易溶杂质仍能留在母液中', pine, 14)
        )
      return (
        badge(180, 25, '冷却后过滤，分开晶体和母液', 252) +
        crystals(90, 122, false, 1.35) +
        shelf(32, 127, 148, 9, 'slate') +
        vessel(268, 134, 74, 74, 0.7, 'water', '', false) +
        t(90, 166, '主要为目标盐', edge, 14) +
        t(268, 166, '母液含可溶杂质', edge, 14) +
        t(180, 204, '若把母液也蒸干，杂质会一起留下', brick, 14) +
        t(180, 235, '应优先冷却结晶后过滤', pine, 15)
      )
    }
    workFigure(
      'C24-3_0',
      '由两种物质的溶解性选择提纯操作',
      cool,
      [
        [
          '分析降温后的去向',
          '热浓溶液降温，目标盐的溶解度明显减小，达到饱和后继续降温便可析出。杂质很少，在冷水中仍然极易溶。',
        ],
        [
          '用过滤分离',
          '此时过滤，把已析出的目标盐与含杂质的母液分开。若直接蒸干全部母液，溶解的杂质也会成为固体，难以达到提纯目的。',
        ],
      ],
      255
    )
    function stages(i) {
      const mass = [200, 180, 162, 129.6]
      return (
        badge(180, 26, '只跟踪目标元素　各步按本步进料计', 298) +
        rep(4, (j) => {
          const y = 65 + j * 41,
            amount = !j || (j < 3 && i) || i === 2
          const n = amount ? mass[j] : null
          return (
            t(14, y + 5, ['原矿', '浸出', '净化', '结晶'][j], edge, 14, 'start') +
            (n === null
              ? dash(70, y, 200, y, gray, 1.8)
              : panel(67, y - 11, 0.84 * n, 22, j === 3 ? 'jade' : 'slate')) +
            t(
              248,
              y + 5,
              n !== null ? n + ' kg' : ['', '浸出 90%', '损失 10%', '回收 80%'][j],
              ink,
              14,
              'start'
            )
          )
        }) +
        t(
          180,
          239,
          ['先分清“损失”和“回收”', '净化保留浸出液中目标元素的 90%', '最后 162 × 80% = 129.6 kg'][i],
          pine,
          14
        )
      )
    }
    workFigure(
      'C24-3_1',
      '浸出、净化和结晶各步的目标元素去向',
      stages,
      [
        [
          '逐步更新基准',
          String.raw`先有 $200\times90\%=180\,\mathrm{kg}$ 目标元素浸出。净化损失的是这 $180\,\mathrm{kg}$ 中的 $10\%$，所以还剩 $180\times90\%=162\,\mathrm{kg}$。`,
        ],
        [
          '再乘结晶回收率',
          String.raw`结晶以净化液中余下的 $162\,\mathrm{kg}$ 为基准。晶体中的目标元素为 $162\times80\%=129.6\,\mathrm{kg}$。各步基准不同，不能把损失百分数相加。`,
        ],
      ],
      261
    )
    function recycle(i) {
      return (
        badge(180, 25, '稳定运行，按每小时目标组分计量', 282) +
        t(61, 80, '新料 90 mol', edge, 14) +
        arrow(24, 114, 130, 114, teal, 2.3) +
        consoleFace(135, 60, 91, 81, 'slate') +
        t(180, 90, '分离器', ivory, 14) +
        t(180, 121, i === 2 ? '100 mol' : 'x mol', ivory, 14) +
        arrow(230, 90, 330, 90, teal, 2) +
        t(280, 73, i === 2 ? '产品 75 mol' : '产品占 75%', ink, 14) +
        l(181, 145, 181, 186, edge, 2.3) +
        t(196, 165, i === 2 ? '余 25 mol' : i ? '余 0.25x mol' : '未回收部分', edge, 14, 'start') +
        arrow(181, 186, 332, 186, edge, 2.3) +
        t(289, 214, i === 2 ? '排出 15 mol' : '其余排出', edge, 14) +
        l(181, 186, 73, 186, teal, 2.3) +
        arrow(73, 186, 73, 114, teal, 2.3) +
        t(96, 214, ['其中 40% 回流', '回流 0.10x mol', '回流 10 mol'][i], pine, 14) +
        t(
          180,
          254,
          ['入口目标组分的量待求', '入口满足 x = 90 ＋ 0.10x', '核对外部收支　90 = 75 ＋ 15'][i],
          pine,
          15
        )
      )
    }
    workFigure(
      'C24-3_2',
      '连续工艺中分离器进料、产品、排出与回流的关系',
      recycle,
      [
        [
          '先算未回收部分的回流量',
          String.raw`设每小时进入分离器的目标组分有 $x$ 摩尔。未回收量为 $0.25x$ 摩尔，其中 $40\%$ 返回入口，回流量为 $0.10x$ 摩尔。`,
        ],
        [
          '在入口列守恒',
          String.raw`稳态下 $x=90+0.10x$，解得 $x=100$。若把整个流程看成一体，每小时产品 $75\,\mathrm{mol}$ 加排出量 $15\,\mathrm{mol}$，恰等于新料中的 $90\,\mathrm{mol}$。`,
        ],
      ],
      273
    )
    function pentahydrate(i) {
      if (!i)
        return (
          badge(180, 26, '250 g 硫酸铜溶液，含 CuSO₄ 94 g', 284) +
          vessel(85, 145, 91, 84, 0.76, 'cu', '', false) +
          arrow(149, 104, 211, 104, teal, 2.3) +
          t(180, 82, '冷却', edge, 14) +
          crystals(273, 131, true, 1.21) +
          shelf(222, 136, 326, 8, 'slate') +
          t(85, 180, '水未蒸发', edge, 14) +
          t(273, 180, 'CuSO₄·5H₂O', blue, 14) +
          t(180, 220, '母液饱和，每 100 g 水溶解 25 g CuSO₄', pine, 14)
        )
      if (i === 1)
        return (
          badge(180, 26, '两处 CuSO₄ 的质量分数不同', 246) +
          rep(2, (j) => {
            const y = 79 + 76 * j,
              u = j ? 60 : 192
            return (
              t(30, y - 12, j ? '饱和母液　25 ÷ (100 ＋ 25)' : '水合晶体　160 ÷ 250', edge, 14, 'start') +
              panel(30, y, u, 28, 'jade') +
              panel(30 + u, y, 300 - u, 28, 'azure') +
              label(30 + u / 2, y + 19, j ? '20%' : '64%', ink, 14) +
              label(180 + u / 2, y + 19, j ? '水 80%' : '水 36%', ink, 14)
            )
          }) +
          t(180, 230, '每条代表相应物质的总质量，绿色为无水盐', pine, 14)
        )
      if (i === 2)
        return (
          badge(180, 26, '将 94 g 无水盐分到两处', 224) +
          rep(2, (j) => {
            const x = 92 + 176 * j
            return (
              consoleFace(x - 75, 57, 150, 109, j ? 'azure' : 'jade', paper) +
              t(x, 86, j ? '母液' : '水合晶体', ink, 14) +
              t(x, 116, j ? '(250 − x) g' : 'x g', edge, 15) +
              t(x, 146, j ? '含盐 20%' : '含盐 64%', teal, 14)
            )
          }) +
          t(180, 200, '0.64x ＋ 0.20(250 − x) = 94', ink, 15) +
          t(180, 236, '解得水合晶体质量 x = 100 g', pine, 15)
        )
      return (
        badge(180, 25, '初始水 250 − 94 = 156 g', 241) +
        panel(24, 68, 72, 34, 'azure') +
        panel(96, 68, 240, 34, 'slate') +
        label(60, 91, '36 g', ink, 14) +
        label(216, 91, '120 g', ink, 14) +
        t(60, 139, '结晶水', blue, 14) +
        t(218, 139, '留在母液中的水', edge, 14) +
        t(180, 189, '母液中无水盐 120 × 25 ÷ 100 = 30 g', ink, 14) +
        t(180, 228, '若沿用 156 g 水，就会高估母液中的盐量', pine, 14)
      )
    }
    workFigure(
      'C24-3_3',
      '冷却硫酸铜溶液时晶体和母液的组成',
      pentahydrate,
      [
        [
          '先统一成无水盐质量分数',
          String.raw`水合晶体中无水盐占 $160/250=64\%$。饱和母液每 $100\,\mathrm{g}$ 水含盐 $25\,\mathrm{g}$，相当于每 $125\,\mathrm{g}$ 溶液中有 $25\,\mathrm{g}$ 盐，质量分数为 $20\%$。`,
        ],
        [
          '按无水盐列式',
          String.raw`设析出 $x$ 克水合晶体。无蒸发时母液为 $(250-x)$ 克。晶体和母液中的无水盐加起来仍是 $94\,\mathrm{g}$，解得 $x=100$。`,
        ],
        [
          '检查结晶水的去向',
          String.raw`晶体带走 $100\times36\%=36\,\mathrm{g}$ 水，母液只剩 $120\,\mathrm{g}$ 水，能溶解 $30\,\mathrm{g}$ 硫酸铜。它与晶体中的 $64\,\mathrm{g}$ 相加恰为 $94\,\mathrm{g}$。`,
        ],
      ],
      258
    )
    function surface(i) {
      if (i === 2)
        return (
          badge(180, 25, '目标产品是含结晶水的水合盐', 245) +
          rep(2, (j) => {
            const y = 77 + j * 73
            return (
              t(28, y - 9, j ? '实际回收' : '理论回收', edge, 14, 'start') +
              panel(28, y, j ? 270 : 300, 28, j ? 'jade' : 'slate') +
              label(165, y + 18, j ? '72 kg' : '80 kg', ink, 15)
            )
          }) +
          t(180, 225, '产品回收率 72 ÷ 80 = 90%', pine, 15)
        )
      return (
        badge(180, 25, '湿晶体共 75 kg，理论回收量 80 kg', 289) +
        crystals(123, 147, false, 1.7) +
        rep(i ? 0 : 3, (j) => droplet(67 + 40 * j, 80 + 16 * Math.abs(j - 1), 'water', 1.03)) +
        shelf(47, 153, 198, 9, 'slate') +
        t(263, 96, i ? '扣除附着水' : '表面附着水', edge, 14) +
        t(263, 133, i ? '3 kg' : '占湿重 4%', ink, 16) +
        t(180, 200, i ? '保留晶体内部的结晶水' : '其余部分都是目标水合盐', edge, 14) +
        t(180, 235, i ? '实际水合盐质量 75 − 3 = 72 kg' : '只去掉表面附着水', pine, 15)
      )
    }
    workFigure(
      'C24-3_4',
      '湿晶体中的表面附着水和水合盐产品',
      surface,
      [
        [
          '只扣除表面附着水',
          String.raw`附着水的质量为 $75\times4\%=3\,\mathrm{kg}$。除去这部分后得到水合盐 $72\,\mathrm{kg}$。结晶水属于产品本身，应当保留。`,
        ],
        [
          '按同一种产品比较',
          String.raw`分子和分母都按水合盐的质量计，实际为 $72\,\mathrm{kg}$，理论为 $80\,\mathrm{kg}$，故回收率为 $90\%$。`,
        ],
      ],
      255
    )
  }

  // C25-1. U-shaped drying or absorption tubes. Pellet colours represent
  // uncoloured packing. Endcaps, not the reagents, identify the stations.
  {
    function trap(x, y, hue = 'slate', packed = true, k = 1) {
      return g(
        x,
        y,
        crisp(
          rep(2, (j) => r(j ? 18 : -46, -6, 28, 8, glass) + r(j ? 20 : -46, -4, 26, 4, clear)) +
            rep(2, (j) => r((j ? 22 : -22) - 4, -4, 8, 12, glass) + r((j ? 22 : -22) - 2, -4, 4, 12, clear)) +
            rep(2, (j) => r(j ? 24 : -26, -4, 2, 4, clear)) +
            f('M-34 2h24v44h20V2h24v55h-4v7h-6v4h-48v-4h-6v-7h-4Z', glass) +
            f('M-32 3h20v46h24V3h20v53h-4v6h-6v4h-44v-4h-6v-6h-4Z', clear) +
            rep(2, (j) => {
              const a = j ? 22 : -22
              return (
                panel(a - 14, 0, 28, 11, hue) +
                r(a - 4, -4, 8, 14, glass) +
                r(a - 2, -4, 4, 14, clear) +
                (packed ? rep(5, (n) => rep(2, (m) => ball(a - 5 + 9 * m, 18 + n * 8, 4.6, 'slate'))) : '') +
                r(a - 9, 12, 2, 39, white) +
                r(a + 8, 13, 1.4, 40, shade)
              )
            }) +
            (packed ? rep(6, (j) => ball(-20 + j * 8, 59, 4.4, 'slate')) : '') +
            r(-20, 62, 33, 1, white)
        ),
        0,
        k
      )
    }
    function train(i) {
      if (!i)
        return (
          badge(180, 26, '称量的边界在哪里？', 210) +
          rep(3, (j) => {
            const x = 63 + 117 * j
            return (
              trap(x, 83, ['azure', 'jade', 'ochre'][j], true, 0.92) +
              t(x, 184, ['干燥管', '称量管', '防护管'][j], ink, 14) +
              (j < 2 ? arrow(x + 43, 81, x + 74, 81, teal, 2) : '')
            )
          }) +
          arrow(18, 54, 152, 54, teal, 2) +
          t(174, 59, '混合气流', edge, 14, 'start') +
          t(180, 229, '只比较中间一支管的前后质量', pine, 14)
        )
      if (i === 1)
        return (
          badge(180, 26, '吸收管增重 0.91 g', 196) +
          trap(90, 83, 'jade', true, 1.13) +
          arrow(148, 125, 204, 125, teal, 2) +
          t(225, 97, '水 0.03 g', blue, 15, 'start') +
          t(225, 154, '其余为 CO₂', ink, 15, 'start') +
          t(180, 200, '扣去水，才得到吸收的 CO₂ 质量', edge, 14) +
          t(180, 234, '0.91 − 0.03 = 0.88 g', pine, 15)
        )
      return (
        badge(180, 26, '从质量换成物质的量', 217) +
        consoleFace(94, 49, 172, 46, 'jade') +
        t(180, 78, 'CO₂  0.88 g', ivory, 16) +
        arrow(180, 104, 180, 155, teal, 2.1) +
        t(200, 134, '÷ 44 g/mol', edge, 14, 'start') +
        consoleFace(94, 165, 172, 46, 'jade') +
        t(180, 195, '0.020 mol', ivory, 16) +
        t(180, 239, '若还要推算生成量，需确认没有漏收', pine, 14)
      )
    }
    fieldFigure(
      'C25-1',
      '沿气路分清吸收管中增加的物质',
      '沿气流方向看，前管除去干扰，中管吸收并称量，防护管阻挡外界水蒸气等进入。只把中管前后的质量差记为增重。',
      train,
      [
        ['看三支管'],
        [
          '扣除干扰',
          String.raw`若干燥不完全，称量管除了吸收 $\ce{CO2}$ 还吸收了 $0.03\,\mathrm{g}$ 水，应先把水扣除。`,
        ],
        [
          '从质量换算',
          String.raw`实际吸收的二氧化碳为 $0.88/44=0.020\,\mathrm{mol}$。只有定量吸收且没有漏失时，才能用它表示样品产生的全部二氧化碳。`,
        ],
      ],
      258
    )
    workFigure(
      'C25-1_0',
      '混合气先经过待选装置，再进入碱石灰称量管',
      (i) =>
        badge(180, 25, '气流中有 CO₂、H₂O 和 N₂', 246) +
        (i === 2
          ? trap(88, 84, 'azure')
          : consoleFace(46, 64, 84, 69, 'slate') + t(88, 108, '？', ivory, 23)) +
        trap(272, 84, 'jade') +
        arrow(137, 82, 223, 82, teal, 2.3) +
        t(180, 61, i ? (i === 1 ? '需保留 CO₂' : 'CO₂、N₂') : '气流', edge, 14) +
        t(88, 183, ['待选装置', '只需除水', '无水 CaCl₂'][i], ink, 15) +
        t(272, 183, '碱石灰', ink, 15) +
        t(
          180,
          226,
          ['只用后管的增重测定 CO₂', '若前管也吸收 CO₂，称量管就会少收', '水留在前管，后管只吸收 CO₂'][i],
          pine,
          14
        ),
      [
        [
          '区分两种干扰',
          String.raw`碱石灰能吸收 $\ce{CO2}$ 和水。若水进入后管，读数偏高。若前管先吸走 $\ce{CO2}$，读数又会偏低。`,
        ],
        [
          '选择前管',
          String.raw`在本题的混合气中，无水 $\ce{CaCl2}$ 能除水，又能让 $\ce{CO2}$ 通过。其他选项都可能提前消耗目标气体。`,
        ],
      ],
      245
    )
    function carbonate(i) {
      if (!i)
        return (
          badge(180, 26, '加足量酸，杂质不放出气体', 247) +
          crate(86, 134, 112, 61, 'sand') +
          label(86, 111, '2.50 g', ink, 16) +
          arrow(154, 101, 218, 101, teal, 2.2) +
          t(186, 84, 'CO₂', edge, 15) +
          trap(272, 87, 'jade') +
          t(86, 183, '含 CaCO₃', edge, 15) +
          t(272, 183, '增重 0.88 g', edge, 15) +
          t(180, 227, '已干燥并完全吸收，称量无干扰', pine, 14)
        )
      if (i === 1)
        return (
          badge(180, 26, '每 1 mol CaCO₃ 放出 1 mol CO₂', 273) +
          rep(2, (j) => {
            const x = 89 + 182 * j
            return (
              t(x, 74, j ? 'CaCO₃' : 'CO₂', ink, 16) +
              t(x, 116, j ? '100 g/mol' : '44 g/mol', edge, 14) +
              t(x, 161, '0.020 mol', teal, 15) +
              t(x, 211, j ? '2.00 g' : '0.88 g', ink, 16)
            )
          }) +
          arrow(142, 156, 218, 156, teal, 2) +
          t(180, 236, '按碳原子守恒，两者的物质的量相等', pine, 14)
        )
      return (
        badge(180, 26, '样品总质量 2.50 g', 188) +
        panel(30, 84, 240, 36, 'jade') +
        panel(270, 84, 60, 36, 'slate') +
        label(150, 108, 'CaCO₃  2.00 g', ink, 15) +
        arrow(300, 127, 300, 155, edge, 1.8) +
        t(300, 178, '杂质 0.50 g', edge, 14) +
        t(180, 223, '质量分数 2.00 ÷ 2.50 × 100% = 80%', pine, 14)
      )
    }
    workFigure(
      'C25-1_1',
      '用吸收管的增重分析含碳酸钙的样品',
      carbonate,
      [
        [
          '由气体追到原料',
          String.raw`吸收管只收到了 $\ce{CO2}$，其物质的量为 $0.88/44=0.020\,\mathrm{mol}$。每个 $\ce{CaCO3}$ 化学式单位仅含一个碳原子，原样就有同样多摩尔的碳酸钙。`,
        ],
        [
          '再除样品总质量',
          String.raw`碳酸钙质量为 $0.020\times100=2.00\,\mathrm{g}$。用它除以样品总质量 $2.50\,\mathrm{g}$，得 $80\%$。`,
        ],
      ],
      256
    )
    workFigure(
      'C25-1_2',
      '水蒸气、二氧化碳和载气依次通过甲乙两管',
      (i) =>
        badge(180, 26, '先过甲，再过乙　载气不反应', 263) +
        trap(82, 85, 'jade') +
        trap(278, 85, 'azure') +
        arrow(132, 83, 228, 83, teal, 2.1) +
        t(180, 64, i ? '只剩载气' : '流向乙', edge, 14) +
        t(82, 183, '甲　碱石灰', ink, 14) +
        t(278, 183, '乙　无水 CaCl₂', ink, 14) +
        (i
          ? rep(2, (j) =>
              t(
                j ? 278 : 82,
                216,
                i === 1 ? (j ? '不增重' : '收到 CO₂ 和水') : j ? '水偏低' : 'CO₂ 偏高',
                j ? blue : brick,
                15
              )
            )
          : '') +
        t(
          180,
          255,
          ['记录时把甲的增重全算成 CO₂', '甲已经吸尽两种气体，乙没有水可吸', '水的质量错记在 CO₂ 一栏'][i],
          pine,
          14
        ),
      [
        [
          '跟踪实际去向',
          String.raw`根据题设，甲把 $\ce{CO2}$ 和水都截留了。乙即使能吸水，到达它的载气中也已没有水。`,
        ],
        [
          '比较记录与真值',
          String.raw`把甲的全部增重算给 $\ce{CO2}$，会多算水的质量。按乙的增重计算水，又会少算水。因此前者偏高，后者偏低。`,
        ],
      ],
      274
    )
    function purge(i) {
      if (i === 1)
        return (
          badge(180, 26, '反应前，称量管尚未接入', 236) +
          t(69, 82, '除去 CO₂ 的空气', ink, 14) +
          arrow(24, 113, 120, 113, teal, 2) +
          tray(180, 116) +
          arrow(238, 113, 333, 113, teal, 2) +
          t(285, 82, '原有 CO₂', brick, 14) +
          t(180, 196, '先置换原有空气', edge, 14) +
          t(180, 235, '若原有 CO₂ 也被称量，读数会偏高', pine, 14)
        )
      if (i === 2)
        return (
          badge(180, 26, '反应结束后，气流仍向右', 245) +
          tray(71, 119) +
          arrow(133, 116, 224, 116, teal, 2.2) +
          t(179, 97, '残留 CO₂', edge, 14) +
          trap(277, 116, 'jade') +
          t(72, 211, '前段管路', ink, 14) +
          t(277, 211, '称量管', ink, 14) +
          t(180, 249, '若立即停气，部分 CO₂ 留在前段', pine, 14)
        )
      return (
        badge(180, 26, i ? '末端还要隔绝空气' : '测碳酸盐反应产生的 CO₂', 244) +
        rep(3, (j) => {
          const x = 64 + 116 * j
          return (
            trap(x, 95, ['azure', 'jade', 'ochre'][j], true, 0.93) +
            t(x, 192, ['干燥管', '称量管', '防护管'][j], ink, 14) +
            (j < 2 ? arrow(x + 46, 93, x + 72, 93, teal, 1.9) : '')
          )
        }) +
        (i
          ? t(301, 59, '外界水和 CO₂', brick, 14) + arrow(344, 68, 339, 88, brick, 2)
          : t(179, 63, '反应前后都通入除去 CO₂ 的空气', edge, 14)) +
        t(
          180,
          237,
          i ? '防护管挡住外来物质，本身不称量' : '前一次在接入称量管之前，后一次在反应之后',
          pine,
          14
        )
      )
    }
    function tray(x, y) {
      return g(
        x,
        y,
        crisp(
          r(-50, -16, 100, 32, glass) +
            r(-48, -14, 96, 28, clear) +
            r(-40, -13, 68, 2, white) +
            r(-43, 9, 85, 2, rim) +
            panel(-53, -19, 10, 38, 'slate') +
            panel(43, -19, 10, 38, 'slate')
        ) + rep(3, (j) => ball(-25 + j * 25, 0, 7, 'ochre'))
      )
    }
    workFigure(
      'C25-1_3',
      '气路连接次序与反应前后两次通气',
      purge,
      [
        [
          '反应前置换空气',
          String.raw`装置原有的空气也可能含 $\ce{CO2}$。先将它排出再接入称量管，能避免把背景中的 $\ce{CO2}$ 算进样品的结果。`,
        ],
        [
          '反应后赶尽气体',
          String.raw`反应结束不等于气体已全部到达称量管。继续通气是为了赶尽前段残留的 $\ce{CO2}$，省去这一步会使结果偏低。`,
        ],
        [
          '核对防护管的位置',
          String.raw`靠近大气的防护管阻挡外界 $\ce{CO2}$ 和水蒸气进入称量管。它吸收的物质不应计入称量。`,
        ],
      ],
      268
    )
    function errors(i) {
      if (!i)
        return (
          badge(180, 25, '干燥失效，还有气体滞留', 237) +
          trap(96, 107, 'azure') +
          trap(264, 107, 'jade') +
          arrow(143, 105, 217, 105, teal, 2) +
          droplet(181, 80, 'water', 1.1) +
          t(180, 63, '有水通过', blue, 14) +
          t(96, 204, '前段残留 CO₂', edge, 14) +
          t(264, 204, '称量管吸收水', edge, 14) +
          t(180, 244, '把增重全部用于计算样品中碳酸盐的含量', pine, 14)
        )
      if (i === 1)
        return (
          badge(180, 26, '先分别确定两种影响的方向', 257) +
          t(180, 139, '应有的 CO₂ 质量', ink, 15) +
          arrow(180, 113, 180, 71, brick, 2) +
          t(200, 97, '多计水的质量', brick, 14, 'start') +
          arrow(180, 156, 180, 199, blue, 2) +
          t(161, 181, '少计残留 CO₂', blue, 14, 'end') +
          t(180, 239, '箭头只表示偏差方向', edge, 14)
        )
      return (
        badge(180, 26, '偏差 = 吸收水的质量 − 残留 CO₂ 质量', 316) +
        rep(3, (j) => {
          const y = 82 + j * 53
          return (
            t(30, y, '水', blue, 14, 'start') +
            t(83, y, ['＞', '＝', '＜'][j], ink, 16) +
            t(111, y, '残留 CO₂', edge, 14, 'start') +
            arrow(185, y - 5, 232, y - 5, teal, 1.9) +
            t(285, y, ['偏高', '无偏差', '偏低'][j], ink, 15)
          )
        }) +
        t(180, 238, '两种质量都未知，无法判断净偏差的方向', pine, 14)
      )
    }
    workFigure(
      'C25-1_4',
      '水进入称量管，同时部分二氧化碳留在前段',
      errors,
      [
        [
          '区分多计和漏计',
          String.raw`水进入并留在称量管内，使读数增加。未进入称量管的 $\ce{CO2}$ 则使读数减少。`,
        ],
        [
          '比较质量大小',
          String.raw`实际增重 $=$ 应收 $\ce{CO2}$ 的质量 $+$ 吸入的水 $-$ 漏收的 $\ce{CO2}$。题目只给出两种影响同时存在，没有给出质量大小关系。`,
        ],
      ],
      263
    )
  }

  // C25-2. Volumes are the data. Flask silhouettes show which solution
  // is being followed, not a scale drawing of their volumes.
  {
    function samplePair(volume, portion, fill = 'ferrous') {
      return (
        volumetric(66, 154, fill, 0.91) +
        conical(282, 154, fill, 1) +
        shelf(26, 154, 333, 7, 'slate') +
        arrow(113, 112, 230, 112, teal, 2.3) +
        t(173, 95, '混匀后移取', edge, 14) +
        t(66, 189, volume + ' mL', ink, 14) +
        t(282, 189, portion + ' mL', ink, 14)
      )
    }
    function magnify(x, y, n, k) {
      const w = 264 / n
      return (
        rep(n, (j) => panel(x + w * j, y, w, 31, j ? 'slate' : 'jade')) +
        arrow(x + w / 2, y + 39, x + w / 2, y + 64, teal, 2) +
        t(x + w / 2 + 16, y + 56, k, edge, 14, 'start')
      )
    }
    function iron(i) {
      if (!i)
        return (
          badge(180, 25, '同一份 Fe²⁺ 溶液', 203) +
          samplePair('100', '20.00') +
          t(180, 226, '小份耗去 16.00 mL 酸性 KMnO₄ 标准液', pine, 14)
        )
      if (i === 1)
        return (
          badge(180, 25, '先看 20.00 mL 样液', 209) +
          burette(71, 47, 95, 0.42, true, 'perm') +
          conical(71, 224, 'ferrous', 0.85) +
          shelf(27, 225, 115, 7, 'slate') +
          t(136, 78, 'KMnO₄　0.0100 mol/L', ink, 15, 'start') +
          t(136, 116, '消耗 16.00 mL', edge, 14, 'start') +
          t(136, 159, 'MnO₄⁻  0.160 mmol', edge, 14, 'start') +
          t(136, 206, 'Fe²⁺  0.800 mmol', pine, 15, 'start')
        )
      return (
        badge(180, 25, '对混匀后的原液分份', 216) +
        t(180, 68, '100 mL 共 5 份', ink, 14) +
        magnify(48, 87, 5, '移取一份，含 Fe²⁺ 0.800 mmol') +
        t(180, 193, '原液中 Fe²⁺  0.800 × 5 = 4.00 mmol', ink, 14) +
        t(180, 232, '即 0.00400 mol', pine, 15)
      )
    }
    fieldFigure(
      'C25-2',
      '两次换算分别来自反应系数和取样比例',
      String.raw`从 $100\,\mathrm{mL}$ 亚铁盐溶液中移取 $20.00\,\mathrm{mL}$，滴定时锥形瓶中只有原样的一部分。图中器皿只表示取样关系。`,
      iron,
      [
        ['追踪取样'],
        [
          '先换算小份',
          String.raw`酸性条件下，每摩尔高锰酸根氧化 $5\,\mathrm{mol}$ 亚铁离子。小份中的 $n(\ce{Fe^2+})=5\times 0.0100\times 16.00=0.800\,\mathrm{mmol}$。`,
        ],
        [
          '还原总体积',
          String.raw`总量是小份的 $100/20.00=5$ 倍。这里的 $5$ 来自取样体积比，与反应系数中的 $5$ 来源不同。`,
        ],
      ],
      255
    )
    function electronCount(i) {
      return (
        badge(180, 26, '在酸性条件下比较两种离子的变化', 287) +
        rep(2, (j) => {
          const x = 81 + 198 * j
          return (
            t(x, 76, j ? 'Fe²⁺' : 'MnO₄⁻', ink, 17) +
            arrow(x, 89, x, 154, teal, 2.1) +
            t(x, 182, j ? 'Fe³⁺' : 'Mn²⁺', ink, 17) +
            (i ? t(j ? x + 14 : x - 14, 127, j ? '失 1e⁻' : '得 5e⁻', brick, 14, j ? 'start' : 'end') : '')
          )
        }) +
        (i === 2 ? puck(180, 107, 5, 'ochre', 6, 15) + arrow(241, 134, 119, 134, brick, 2.1) : '') +
        t(
          180,
          225,
          ['每种粒子要转移多少电子？', 'Mn 从 ＋7 到 ＋2，Fe 从 ＋2 到 ＋3', '1 mol MnO₄⁻ 氧化 5 mol Fe²⁺'][
            i
          ],
          pine,
          14
        )
      )
    }
    workFigure(
      'C25-2_0',
      '由高锰酸根和亚铁离子的转化关系比较电子得失',
      electronCount,
      [
        [
          '读出价态变化',
          String.raw`$\ce{MnO4-}$ 中锰为 $+7$ 价，变为 $+2$ 价时得五个电子。每个 $\ce{Fe^2+}$ 只失一个电子。`,
        ],
        [
          '让电子得失相等',
          String.raw`一个高锰酸根得到的电子恰由五个亚铁离子提供。因此两者反应的物质的量之比为 $1:5$。`,
        ],
      ],
      245
    )
    function nozzle(x, y, gas) {
      return g(
        x,
        y,
        crisp(
          f('M-16 0H16V35H9V73H6V81H-6V73H-9V35H-16Z', glass) +
            f('M-13 0H13V32H6V71H3V80H-3V71H-6V32H-13Z', colors.perm) +
            r(-10, 1, 3, 26, white) +
            r(-5, 39, 2, 30, rim) +
            panel(-27, 19, 54, 13, 'slate') +
            r(-9, 23, 18, 5, ivory) +
            r(-2, 15, 4, 19, rust)
        ) + (gas ? ellipse(0, 58, 5.6, 11, ivory, edge, 1) + r(-3, 53, 1.8, 4, white) : '')
      )
    }
    function tip(i) {
      if (!i)
        return (
          badge(180, 26, '酸性 KMnO₄ 滴定 Fe²⁺', 236) +
          burette(79, 49, 89, 0.3, true, 'perm') +
          conical(79, 225, 'ferrous', 0.89) +
          shelf(31, 225, 128, 7, 'slate') +
          t(149, 87, '由读数差求标准液用量', ink, 14, 'start') +
          t(149, 140, '微过量为终点', edge, 14, 'start') +
          t(149, 192, '比较各操作的偏差方向', pine, 14, 'start')
        )
      if (i === 1)
        return (
          badge(180, 26, '放大滴定管尖嘴', 184) +
          nozzle(86, 57, true) +
          nozzle(272, 57, false) +
          arrow(141, 103, 217, 103, teal, 2.2) +
          t(86, 171, '开始时有气泡', edge, 14) +
          t(272, 171, '结束时已充满', edge, 14) +
          t(180, 217, '有一部分标准液只用来填满尖嘴', pine, 14)
        )
      return (
        badge(180, 26, '滴定管的读数差', 188) +
        panel(34, 65, 230, 32, 'jade') +
        panel(264, 65, 62, 32, 'ochre') +
        label(148, 86, '滴入锥形瓶', ink, 14) +
        arrow(297, 103, 297, 133, edge, 2) +
        t(297, 158, '填满尖嘴', brick, 14) +
        t(144, 153, '这部分参与滴定', edge, 14) +
        t(180, 192, '分段表示去向，不代表实际比例', edge, 14) +
        t(180, 228, '按两段总和计算，Fe²⁺ 的测定值偏高', pine, 14)
      )
    }
    workFigure(
      'C25-2_1',
      '比较酸性高锰酸钾滴定中的操作与读数',
      tip,
      [
        [
          '比较尖嘴前后状态',
          String.raw`若滴定前尖嘴有气泡，结束后气泡消失，部分标准液从有刻度的管身流入尖嘴，未进入锥形瓶。`,
        ],
        [
          '区分读数与反应用量',
          String.raw`把填满尖嘴的体积也计入反应用量，反推出的 $\ce{Fe^2+}$ 就会偏多。若仅用水冲洗瓶壁并保留洗液，待测物的总量不变。`,
        ],
      ],
      249
    )
    workFigure(
      'C25-2_2',
      '铁盐样品定容后取一份进行滴定',
      (i) => {
        if (!i)
          return (
            badge(180, 26, 'KMnO₄ 标准液 0.0200 mol/L', 246) +
            samplePair('250.0', '25.00') +
            t(180, 227, '小份消耗标准液 20.00 mL', pine, 14)
          )
        if (i === 1)
          return (
            badge(180, 26, '本次滴定只涉及移取的一份', 242) +
            t(180, 74, '0.0200 mol/L × 20.00 mL', edge, 15) +
            t(180, 115, 'MnO₄⁻  0.400 mmol', ink, 16) +
            arrow(180, 132, 180, 179, teal, 2) +
            t(200, 161, '× 5', teal, 14, 'start') +
            t(180, 213, 'Fe²⁺  2.00 mmol', ink, 16)
          )
        return (
          badge(180, 26, '把原液等分为 10 份', 208) +
          t(180, 70, '250.0 ÷ 25.00 = 10', edge, 15) +
          magnify(48, 91, 10, '移取的一份含 2.00 mmol Fe²⁺') +
          t(180, 211, '原样含 Fe²⁺  2.00 × 10 = 20.0 mmol', pine, 14)
        )
      },
      [
        [
          '只算移取液',
          String.raw`以 $\mathrm{mol/L}$ 为浓度单位、$\mathrm{mL}$ 为体积单位，相乘可直接得到毫摩尔数。每摩尔 $\ce{MnO4-}$ 对应五摩尔 $\ce{Fe^2+}$。`,
        ],
        [
          '乘以体积比',
          String.raw`混匀后的原液为移取体积的 $10$ 倍，所以原样含 $20.0\,\mathrm{mmol}$ 亚铁离子。`,
        ],
      ],
      248
    )
    function peroxide(i) {
      if (!i)
        return (
          badge(180, 26, '含 H₂O₂ 的样品 5.00 g', 222) +
          samplePair('100.0', '20.00', 'water') +
          t(180, 226, 'KMnO₄  0.0200 mol/L，消耗 16.00 mL', pine, 14)
        )
      if (i === 1)
        return (
          badge(180, 26, '比较氧化剂与还原剂的变价', 244) +
          rep(2, (j) => {
            const x = 87 + 186 * j
            return (
              t(x, 75, j ? 'H₂O₂ → O₂' : 'MnO₄⁻ → Mn²⁺', ink, 15) +
              t(x, 114, j ? '每分子失 2e⁻' : '每个得 5e⁻', edge, 14) +
              puck(x, 148, j ? 5 : 2, j ? 'azure' : 'iris', 7, 17) +
              t(x, 186, j ? '5 × 2' : '2 × 5', ink, 15)
            )
          }) +
          t(180, 228, '共转移 10 个电子，再配氢和氧', pine, 14)
        )
      if (i === 2)
        return (
          badge(180, 26, '分清两次换算', 186) +
          rep(3, (j) => {
            const y = 66 + 71 * j
            return (
              t(30, y, ['消耗 MnO₄⁻', '小份 H₂O₂', '原样 H₂O₂'][j], edge, 14, 'start') +
              t(226, y, ['0.320', '0.800', '4.00'][j] + ' mmol', ink, 15) +
              (j === 2
                ? ''
                : arrow(226, y + 12, 226, y + 50, teal, 1.9) +
                  t(247, y + 38, j ? '× 5' : '× 5/2', teal, 14, 'start'))
            )
          }) +
          t(180, 249, '用 4.00 mmol 换算为 0.136 g', pine, 14)
        )
      return (
        badge(180, 26, '核对含量，辨认终点', 217) +
        conical(85, 144, colors.water, 1.12) +
        conical(274, 144, '#f8d6e2', 1.12) +
        shelf(32, 145, 329, 7, 'slate') +
        arrow(139, 103, 220, 103, teal, 2) +
        droplet(180, 75, 'perm', 0.9) +
        t(85, 186, '粉红色褪去', edge, 14) +
        t(274, 186, '浅粉红色保持', brick, 14) +
        t(180, 220, '振荡后保持约 30 s 不褪色', edge, 14) +
        t(180, 254, '质量分数 0.136 ÷ 5.00 × 100% = 2.72%', pine, 14)
      )
    }
    workFigure(
      'C25-2_3',
      '定容取样后测定过氧化氢的含量',
      peroxide,
      [
        [
          '用电子守恒配平',
          String.raw`每个 $\ce{H2O2}$ 含两个 $-1$ 价氧原子。电子得失相等后再配氢、氧，得 $\ce{2MnO4- + 5H2O2 + 6H+ -> 2Mn^2+ + 5O2 ^ + 8H2O}$。`,
        ],
        [
          '从小份推到原样',
          String.raw`消耗 $0.0200\times16.00=0.320\,\mathrm{mmol}$ 高锰酸根。先乘反应比 $5/2$，再乘取样倍数 $100.0/20.00$，得 $4.00\,\mathrm{mmol}$ 过氧化氢。`,
        ],
        [
          '算质量分数，读终点',
          String.raw`原样含过氧化氢 $0.00400\times34.0=0.136\,\mathrm{g}$，质量分数为 $2.72\%$。最后一滴使溶液出现浅粉红色，振荡后约 $30\,\mathrm{s}$ 不褪去，说明标准液已微过量。`,
        ],
      ],
      273
    )
    function blank(i) {
      if (!i)
        return (
          badge(180, 26, '同条件滴定　Na₂S₂O₃  0.0500 mol/L', 293) +
          rep(2, (j) => {
            const x = 88 + 184 * j
            return (
              conical(x, 142, 'water', 1.09) +
              t(x, 181, j ? '同条件空白' : '水样 25.00 mL', ink, 14) +
              t(x, 215, j ? '用去 0.40 mL' : '用去 16.40 mL', edge, 14)
            )
          }) +
          shelf(30, 142, 330, 7, 'slate')
        )
      if (i === 1)
        return (
          badge(180, 26, '扣除空白所消耗的标准液', 239) +
          panel(32, 73, 288, 32, 'jade') +
          panel(320, 73, 7.2, 32, 'ochre') +
          label(175, 94, '测定 X 的有效用量', ink, 14) +
          arrow(323, 111, 323, 141, edge, 2) +
          t(331, 164, '空白 0.40 mL', edge, 14, 'end') +
          t(180, 199, '16.40 − 0.40 = 16.00 mL', ink, 15) +
          t(180, 237, '有效消耗 S₂O₃²⁻  0.800 mmol', pine, 14)
        )
      return (
        badge(180, 26, '按反应计量关系由右向左推', 254) +
        rep(3, (j) => {
          const x = 68 + j * 112
          return (
            t(x, 80, ['X', 'I₂', '2S₂O₃²⁻'][j], ink, 16) +
            puck(x, 119, j === 2 ? 2 : 1, ['jade', 'iris', 'ochre'][j], 8, 19) +
            (j ? arrow(x - 29, 119, x - 82, 119, teal, 2) : '') +
            t(x, 165, (j === 2 ? '0.800' : '0.400') + ' mmol', ink, 14)
          )
        }) +
        t(180, 204, '水样体积为 0.02500 L', edge, 14) +
        t(180, 241, '浓度 0.400 ÷ 0.02500 = 16.0 mmol/L', pine, 14)
      )
    }
    workFigure(
      'C25-2_4',
      '水样与空白在相同条件下的滴定记录',
      blank,
      [
        [
          '先减去背景',
          String.raw`空白不含待测物，其消耗的标准液不能算给 $\ce{X}$。扣除后，$n(\ce{S2O3^2-})=0.0500\times16.00=0.800\,\mathrm{mmol}$。`,
        ],
        [
          '经由碘转回原水样',
          String.raw`每 $2\,\mathrm{mol}$ 硫代硫酸根对应 $1\,\mathrm{mol}$ 碘，又对应 $1\,\mathrm{mol}$ 的 $\ce{X}$。水样中有 $0.400\,\mathrm{mmol}$ 的 $\ce{X}$。除以水样体积，得到 $16.0\,\mathrm{mmol/L}$。`,
        ],
      ],
      261
    )
  }

  // C25-3. Calibrated gas volume in equal cylinders. Each 10 mL occupies
  // the same length; the connected apparatus outside the scale is omitted.
  {
    function barrel(x, y) {
      return g(
        x,
        y,
        crisp(
          r(-36, -12, 21, 12, glass) +
            r(-36, -9, 21, 6, clear) +
            r(-21, -88, 42, 91, glass) +
            r(-19, -86, 38, 87, clear) +
            r(-18, -60, 36, 60, '#eaf7fb') +
            r(-18, -67, 36, 7, glass) +
            r(-3, -86, 6, 22, edge) +
            r(-23, -9, 7, 6, clear) +
            panel(-13, -91, 26, 8, 'slate') +
            r(-16, -56, 2, 48, white)
        ) +
          rep(21, (j) => l(j % 5 ? 14 : 10, -j * 4, 20, -j * 4, edge, j % 5 ? 1 : 1.6)) +
          dash(0, -60, 27, -60, brick, 1.3, '3 2') +
          t(31, -55, '30', ink, 14, 'start') +
          t(31, 5, '0', ink, 14, 'start')
      )
    }
    function period(i, a, b) {
      const second = b < a
      if (!i)
        return (
          badge(180, 26, '同温同压　都收集 30 mL 气体', 255) +
          rep(2, (j) => {
            const x = 78 + 176 * j
            return (
              barrel(x, 153) +
              t(x, 194, '第' + ['一', '二'][j] + '组', ink, 14) +
              t(x, 226, (j ? b : a) + ' s', edge, 15)
            )
          })
        )
      if (i === 1)
        return (
          badge(180, 26, '相同气体体积，比较用时', 244) +
          rep(2, (j) => {
            const s = j ? b : a,
              y = 80 + 72 * j,
              w = (s / Math.max(a, b)) * 192
            return (
              t(18, y + 19, ['第一组', '第二组'][j], ink, 14, 'start') +
              panel(81, y, w, 31, j ? 'jade' : 'slate') +
              t(92 + w, y + 20, s + ' s', ink, 15, 'start')
            )
          }) +
          t(180, 227, '这一段的平均产气速率为 30 mL 除以用时', pine, 14)
        )
      const times = second ? [a, b] : [b, a]
      return (
        badge(180, 26, second ? '第二组与第一组相比' : '第一组与第二组相比', 239) +
        rep(2, (j) => {
          const x = 90 + 180 * j
          return (
            t(x, 75, j ? '分母' : '分子', edge, 14) +
            t(x, 115, '30 mL', ink, 16) +
            l(x - 40, 125, x + 40, 125, edge, 1.6) +
            t(x, 151, times[1 - j] + ' s', ink, 16)
          )
        }) +
        t(180, 133, '÷', teal, 18) +
        t(180, 198, second ? '40 ÷ 25 = 1.6' : '75 ÷ 45 ≈ 1.67', pine, 16) +
        t(180, 235, '只比较从开始到收集 30 mL 的平均速率', edge, 14)
      )
    }
    fieldFigure(
      'C25-3',
      '催化剂用量不同时，到达相同进度的时间',
      String.raw`两组只改变催化剂的用量，比较收集 $30\,\mathrm{mL}$ 气体所需的时间。量气示意图只画读数部分，气体温度和压强相同。`,
      (i) => period(i, 45, 75),
      [
        ['固定进度'],
        [
          '比较用时',
          '两根横条表示时间。在这个区间内，两组收集到的气体体积相同，用时越短，平均产气速率越大。',
        ],
        [
          '用比值核对',
          String.raw`第一组与第二组的平均产气速率之比为 $\dfrac{30/45}{30/75}=\dfrac{75}{45}\approx 1.67$。这里没有测最终产气量。`,
        ],
      ],
      254
    )
    function marble(i) {
      return (
        badge(180, 25, ['等质量、同批次的大理石', '只改变颗粒大小', '在同温同压下比较同一反应进度'][i], 276) +
        rep(2, (j) => {
          const x = 91 + 178 * j
          const powder = rep(54, (n) => {
            const row = Math.floor(n / 11),
              column = n % 11
            const a = 10 + column * 5.55 + (row % 2) * 2.5,
              b = 75 - row * 4.1 - (n % 3 === 1)
            return r(a, b, 5, 4, edge) + r(a + 0.7, b + 0.7, 3.5, 2.5, n % 4 ? '#f8f5df' : '#cedcd8')
          })
          const whole = tile(
            20,
            51,
            [
              '..00000000...',
              '.0111111210..',
              '011222221110.',
              '012212212210.',
              '012222222210.',
              '011222221110.',
              '031111111310.',
              '.0333333330..',
              '..00000000...',
            ],
            [edge, '#dde4dc', '#f8f5df', '#9bb9b7'],
            3
          )
          const clock =
            i === 2
              ? g(
                  x + 29,
                  58,
                  panel(-5, -20, 10, 6, 'ochre') + o(0, 0, 16, ivory, ink, 2) + t(0, 6, '？', teal, 15)
                )
              : ''
          return (
            beaker(
              x - 42,
              60,
              84,
              83,
              i ? 0.69 : 0,
              'water',
              (j ? whole : powder) + (i === 2 ? bubbles(38, 49, 4) : ''),
              false
            ) +
            clock +
            t(x, 172, j ? '块状' : '粉末状', ink, 15) +
            t(x, 207, i ? '相同过量酸' : '待加酸', edge, 14)
          )
        }) +
        t(
          180,
          246,
          ['两种样品的颗粒大小不同', '温度相同，酸的体积与浓度也相同', '记录各自放出相同少量 CO₂ 所需的时间'][
            i
          ],
          pine,
          14
        )
      )
    }
    workFigure(
      'C25-3_0',
      '等质量的大理石粉末和块状样品与酸反应',
      marble,
      [
        [
          '控制其他变量',
          '两组样品来自同一批次、质量相同。除了颗粒大小，温度和酸的浓度、体积都应相同。两份酸还要分别取用，保证都过量。',
        ],
        [
          '选相同的观察终点',
          String.raw`用收集相同少量 $\ce{CO2}$ 的时间衡量这一段的反应快慢。两份大理石完全反应的产气总量可以相同，不能据此比较快慢。`,
        ],
      ],
      265
    )
    workFigure(
      'C25-3_1',
      '两组从开始到收集相同体积气体的用时',
      (i) => period(i, 40, 25),
      [
        [
          '分别列出平均速率',
          String.raw`第一组为 $30/40\,\mathrm{mL/s}$，第二组为 $30/25\,\mathrm{mL/s}$。第二组达到同一进度更快。`,
        ],
        [
          '按所求方向作比',
          String.raw`求第二组是第一组的几倍，要把第二组放在分子。平均速率比为 $\dfrac{30/25}{30/40}=1.6$，不能据此确定每一瞬间的速率之比。`,
        ],
      ],
      254
    )
    function chloride(i) {
      if (!i)
        return (
          badge(180, 25, '比较 H₂O₂ 分解　等体积加入', 260) +
          rep(2, (j) => {
            const x = 89 + 182 * j
            return (
              t(x, 70, j ? '乙　水' : '甲　FeCl₃ 溶液', ink, 15) +
              droplet(x, 91, j ? 'water' : 'ferric', 0.95) +
              vessel(x, 177, 78, 70, 0.7, j ? 'water' : '#f7e5af', bubbles(39, 59, j ? 2 : 6), false) +
              t(x, 209, j ? '产气较慢' : '产气较快', edge, 14)
            )
          }) +
          t(180, 245, '温度、pH、总液量均相同', pine, 14)
        )
      return (
        badge(180, 25, i === 1 ? '每个化学式单位提供多少 Cl⁻？' : '让加入的 Cl⁻ 总量相同', 264) +
        rep(2, (j) => {
          const y = 83 + 77 * j,
            n = j && i === 1 ? 1 : 3
          return (
            t(23, y + 5, j ? (i === 1 ? 'NaCl' : '3NaCl') : 'FeCl₃', ink, 15, 'start') +
            arrow(95, y, 144, y, teal, 2) +
            puck(221, y, n, 'jade', 10, 29) +
            t(307, y + 5, n === 1 ? 'Cl⁻' : '3Cl⁻', ink, 15)
          )
        }) +
        t(180, 211, '绿色圆点只代表 Cl⁻，略去其他离子', edge, 14) +
        t(
          180,
          250,
          i === 1 ? '两种盐等浓度、等体积时，Cl⁻ 量不同' : '体积相同，NaCl 浓度应为 FeCl₃ 的 3 倍',
          pine,
          14
        )
      )
    }
    workFigure(
      'C25-3_2',
      '氯化铁溶液组与加水组的产气对照',
      chloride,
      [
        [
          '找出还缺的对照',
          String.raw`甲与乙相比，同时引入了 $\ce{Fe^3+}$ 和 $\ce{Cl-}$。若另加等体积、等浓度的 $\ce{NaCl}$ 溶液，带入的氯离子只有甲的三分之一。`,
        ],
        [
          '只对齐氯离子',
          String.raw`在其他条件相同时，改用等体积、浓度为 $\ce{FeCl3}$ 三倍的 $\ce{NaCl}$ 溶液。该对照只检验氯离子能否解释差异，不能单凭它证明全部催化机理。`,
        ],
      ],
      270
    )
    function rusting(i) {
      return (
        badge(
          180,
          26,
          ['相同的铁片，相同的浸泡时间', '乙组降低了溶解氧的含量', '只比较敞口的甲、丙两组'][i],
          252
        ) +
        rep(3, (j) => {
          if (i === 2 && j === 1) return ''
          const x = 63 + 117 * j
          const stain = rep(j === 0 ? 4 : j === 1 ? 1 : 8, (n) =>
            r(27 + (n % 3) * 4, 36 + ((n * 17) % 38), 4, 4, n % 2 ? '#b7562a' : '#da8445')
          )
          return (
            beaker(
              x - 33,
              69,
              66,
              88,
              0.69,
              'water',
              (j === 1 ? r(2, 18, 62, 10, '#f6da8b') : '') + panel(24, 34, 18, 47, 'slate') + stain,
              false
            ) +
            t(x, 185, ['甲', '乙', '丙'][j], ink, 15) +
            t(x, 214, ['蒸馏水', '煮沸冷却', '3% NaCl'][j], edge, 14) +
            t(x, 240, j === 1 ? '覆盖油层' : '敞口', edge, 14) +
            (i === 1
              ? j === 1
                ? t(x, 59, '油层', brick, 14)
                : arrow(x, 46, x, 87, teal, 2.1) + t(x + 12, 59, 'O₂', teal, 14, 'start')
              : '')
          )
        }) +
        (i === 2 ? arrow(110, 126, 247, 126, teal, 2.2) + t(178, 104, '丙锈蚀更重', edge, 14) : '') +
        t(
          180,
          277,
          [
            '锈蚀程度　丙 ＞ 甲 ＞ 乙',
            '煮沸除去部分氧，油层减少空气补充',
            '结论只适用于所测浓度的氯化钠溶液',
          ][i],
          pine,
          14
        )
      )
    }
    workFigure(
      'C25-3_3',
      '铁片在三种水样中的锈蚀记录',
      rusting,
      [
        [
          '比较甲和乙的供氧',
          '乙组用煮沸冷却的蒸馏水以降低溶解氧含量，覆盖油层又减少空气中的氧重新溶入。图中锈斑仅表示相对程度。',
        ],
        [
          '隔离盐水的影响',
          String.raw`甲与丙都是敞口，供氧方式相同。它们支持在这些条件下，$3\%$ 的氯化钠溶液比蒸馏水更能促进锈蚀。其他盐及其他浓度尚未比较。`,
        ],
      ],
      296
    )
    function matrix(i) {
      return (
        badge(
          180,
          26,
          ['横向改催化剂，纵向改温度', '丙与甲同温，与乙加等量催化剂', '还缺 40 ℃ 时不加催化剂的一组'][i],
          280
        ) +
        t(135, 74, '不加', ink, 14) +
        t(278, 74, '加 MnO₂', ink, 14) +
        rep(2, (j) => {
          const y = 115 + j * 81
          return (
            t(19, y + 5, (j ? 40 : 20) + ' ℃', edge, 14, 'start') +
            rep(2, (k) => {
              const x = 137 + 141 * k,
                key = 2 * j + k,
                show = j === k || (i && k)
              if (show)
                return (
                  consoleFace(x - 46, y - 23, 92, 46, key === 1 ? 'jade' : 'slate') +
                  t(x, y + 6, ['甲', '丙', '', '乙'][key], ivory, 16)
                )
              return (
                chip(x - 42, y - 20, 84, 40, i === 2 ? warm : fog) +
                t(x, y + 5, i === 2 ? '缺对照' : '未做', i === 2 ? brick : edge, 14)
              )
            })
          )
        }) +
        (i
          ? arrow(188, 115, 228, 115, teal, 2.1, 7, '', true) +
            arrow(278, 144, 278, 167, teal, 2.1, 7, '', true)
          : '') +
        t(
          180,
          248,
          [
            '加入的 MnO₂ 为 0.10 g',
            '甲丙比较催化作用，丙乙比较温度作用',
            '只有一横行完整，无法比较两个加速倍数',
          ][i],
          pine,
          14
        )
      )
    }
    workFigure(
      'C25-3_4',
      '用两行两列记录温度及是否加入二氧化锰',
      matrix,
      [
        [
          '补成一横一竖',
          String.raw`可令丙为 $20\ ^\circ\mathrm{C}$ 加 $0.10\,\mathrm{g}$ 相同的 $\ce{MnO2}$。横向看甲、丙，只改变催化剂。纵向看丙、乙，只改变温度。`,
        ],
        [
          '核对结论范围',
          String.raw`要看加速倍数是否随温度而变，每个温度都需要有、无催化剂一对。若先补 $40\ ^\circ\mathrm{C}$ 不加催化剂的一组也可分别比较两因素，但那样又缺 $20\ ^\circ\mathrm{C}$ 加催化剂的一组。`,
        ],
      ],
      268
    )
  }
})()
