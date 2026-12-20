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
    warm,
    honey,
    sun,
    plum,
    rep,
    p,
    l,
    o,
    g,
    f,
    crisp,
    r,
    t,
    label,
    tag,
    chip,
    dash,
    arrow,
    dim,
    xy,
    ball,
    panel,
    shelf,
    split,
  } = islandInk
  const {} = inkMachines
  const { vessel, bubbles, droplet, glass, clear } = inkLab
  const { ring, bond, species } = inkBonds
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
})()
