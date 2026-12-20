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
    brick,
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
    t,
    label,
    tag,
    chip,
    dash,
    arrow,
    dim,
    brace,
    xy,
    ball,
    panel,
    shelf,
    split,
  } = islandInk
  const {} = inkMachines
  const { beaker, vessel, tube, conical, bubbles, sediment, droplet, glass, clear } = inkLab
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
})()
