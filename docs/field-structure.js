'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    white,
    pine,
    teal,
    fog,
    ice,
    blue,
    brick,
    rust,
    warm,
    plum,
    lilac,
    rep,
    p,
    l,
    o,
    g,
    f,
    group,
    tint,
    r,
    dot,
    t,
    sub,
    label,
    tag,
    arrow,
    dim,
    brace,
    xy,
    ball,
    split,
  } = islandInk

  const { layout, positions, sharing, corners, edges, key } = inkCrystal
  const sharingPicture = (kind) => {
    const n = [kind === 3 ? 1 : 2, kind < 2 ? 2 : 1, kind === 0 ? 2 : 1]
    const len = kind === 0 ? 26 : kind === 1 ? 29 : 38
    const proj = ([x, y, z]) => [266 + len * (x + 0.47 * z), 82 - len * (y + 0.32 * z)]
    const local = (v, indices) => v.map((value, i) => value + indices[i] - n[i] / 2)
    let body = ''
    for (let k = n[2] - 1; k >= 0; k--)
      for (let j = n[1] - 1; j >= 0; j--)
        for (let i = n[0] - 1; i >= 0; i--) {
          const pos = [i, j, k]
          const at = (s) => proj(local(s, pos))
          const own = i + j + k === 0
          const part = edges
            .map(([a, b]) => l(...at(a), ...at(b), own ? teal : '#a4c3bd', own ? 1.55 : 1))
            .join('')
          body += group(
            (own
              ? tint(
                  0.45,
                  f('M' + [0, 1, 5, 7, 6, 2].map((i) => at(corners[i]).join(' ')).join('L') + 'Z', '#66c4aa')
                )
              : '') + part,
            'data-neighbour="' + pos.join('-') + '"'
          )
        }
    return body + dot(266, 82, 7, white) + ball(266, 82, 6, ['jade', 'clay', 'azure', 'iris'][kind])
  }
  fieldFigure(
    'C15-2',
    '同一个晶胞，四种位置怎样分摊',
    String.raw`先按位置分组。图中标出了全部 8 个顶点、12 条棱的中点、6 个面心和 1 个体心。请依次选中一类，看有几个晶胞共用。`,
    (i) => {
      const c = ['jade', 'clay', 'azure', 'iris']
      const { rack, atoms } = layout(19, 164, 111)
      const all = [8, 12, 6, 1]
      return (
        rack +
        atoms(c, { hide: i === 0 ? false : i - 1 }) +
        (i === 0
          ? rep(4, (j) => key(211, 48 + j * 34, `${positions[j]}　${all[j]} 个`, c[j], 14.5))
          : key(207, 35, `${positions[i - 1]}　${all[i - 1]} 个`, c[i - 1], 14) +
            sharingPicture(i - 1) +
            t(266, 134, i === 4 ? '全部归本胞' : `${sharing[i - 1]} 个晶胞共用`, gray, 13) +
            tag(
              266,
              158,
              ['8 × 1/8 = 1', '12 × 1/4 = 3', '6 × 1/2 = 3', '1 × 1 = 1'][i - 1],
              ink,
              15,
              133,
              fog
            ))
      )
    },
    [
      ['全部'],
      [
        '顶点',
        String.raw`过顶点的三个面把周围空间分成八份。每个顶点给一个晶胞 $\tfrac18$ 个，8 个顶点合计 1 个。`,
      ],
      [
        '棱心',
        String.raw`沿着棱看过去，四个晶胞围着一个点。每个棱心给本胞 $\tfrac14$ 个，12 个棱心合计 3 个。`,
      ],
      ['面心', String.raw`一个面隔开相邻的两个晶胞。每个面心给本胞 $\tfrac12$ 个，6 个面心合计 3 个。`],
      ['体心', '体心完全在晶胞内部，无需和相邻晶胞分摊。若题目给出占有率，还要乘实际平均占有率。'],
    ]
  )
  fieldFigure(
    'C15-3',
    '一个晶胞的质量除以它的体积',
    String.raw`以 $Z=4$、$M=60\ \mathrm{g/mol}$、$a=0.50\ \mathrm{nm}$ 为例。先分别算出一小格里的质量和体积，取 $N_{\mathrm A}\approx6.0\times10^{23}\ \mathrm{mol^{-1}}$。`,
    (i) => {
      const { rack, atoms } = layout(22, 141, 92)
      return (
        rack +
        atoms(['jade', null, 'jade']) +
        brace(22, 155, 114, i < 2 ? 'a = 0.50 nm' : '5.0 × 10⁻⁸ cm') +
        key(191, 33, '示例 · 面心立方') +
        tag(
          260,
          72,
          i === 0 ? '每胞等效 4 个原子' : '240 g ÷ (6 × 10²³)',
          teal,
          14,
          159,
          i === 2 ? white : fog
        ) +
        l(182, 91, 337, 91, edge, 1.6) +
        tag(260, 116, i < 2 ? '边长的三次方' : '1.25 × 10⁻²² cm³', rust, 14, 159, i === 1 ? white : warm) +
        t(260, 160, ['ρ = m / V', '质量 4.0 × 10⁻²² g', '密度 3.2 g/cm³'][i], ink, 14)
      )
    },
    [
      ['完整关系'],
      [
        '算质量',
        String.raw`每摩尔有 $N_{\mathrm A}$ 个原子。把一摩尔的质量除以 $N_{\mathrm A}$，再乘 4，得晶胞质量 $4.0\times10^{-22}\ \mathrm g$。`,
      ],
      [
        '算体积',
        String.raw`先把边长换成 $5.0\times10^{-8}\ \mathrm{cm}$，再立方。体积是 $1.25\times10^{-22}\ \mathrm{cm^3}$，密度为 $3.2\ \mathrm{g/cm^3}$。`,
      ],
    ]
  )
  fieldFigure(
    'C15-4',
    '找一列相切的球，沿球心连线看',
    String.raw`体心立方沿体对角线相切。两端各贡献一个半径，中间贡献一个直径，所以 $\sqrt3 a=4r$。`,
    (i) => {
      const { rack, diag, atoms } = layout(18, 145, 95)
      return (
        rack +
        diag(!i) +
        atoms(i ? ['jade', null, 'jade'] : ['jade', null, null, 'jade']) +
        brace(18, 157, 113, 'a') +
        sub(241, 29, '把相切的一列拉平看', edge) +
        rep(3, (j) => o(192 + 64 * j, 87, 32, j === 1 ? fog : ice, teal, 1.7)) +
        l(192, 87, 320, 87, rust, 2.5) +
        rep(5, (j) => dot(192 + 32 * j, 87, j % 2 ? 2.8 : 3.5, ink)) +
        rep(4, (j) => t(208 + 32 * j, 80, 'r', rust, 14)) +
        dim(192, 130, 320, 130, rust) +
        t(256, 158, i ? '√2 a = 4r' : '√3 a = 4r', ink, 16)
      )
    },
    [
      ['体心立方'],
      [
        '面心立方',
        String.raw`面心立方的顶点和面心沿同一条面对角线相切。沿一个正方形的对角线有 $\sqrt2 a=4r$，不能代入体对角线的长度。`,
      ],
    ]
  )
  fieldFigure(
    'C26-1',
    '金属位出现空缺，电荷由谁补回',
    String.raw`以 10 个 $\ce{O^2-}$ 为一组，从理想的 $\ce{MO}$ 出发。10 个 $\ce{M^2+}$ 正好提供 20 个单位正电荷。`,
    (i) => {
      const count = i ? 9 : 10,
        oxid = i === 2 ? 2 : 0
      return (
        key(27, 27, '氧离子', 'azure') +
        key(146, 27, '二价金属', 'jade') +
        key(269, 27, '三价金属', 'clay') +
        rep(10, (j) => {
          const x = 40 + 31 * j
          return (
            ball(x, 63, 12, 'azure') +
            sub(x, 90, '−2', blue) +
            (j >= count
              ? o(x, 115, 11, white, gray, 1.2) + t(x, 120, '空', gray, 13)
              : ball(x, 115, 12, j < oxid ? 'clay' : 'jade')) +
            (j >= count ? '' : sub(x, 144, j < oxid ? '+3' : '+2', j < oxid ? brick : teal))
          )
        }) +
        tag(
          180,
          171,
          ['正负电荷相抵', '假设价态不变，少 2 份正电荷', '两份 +2 变 +3，电荷重新平衡'][i],
          i === 1 ? brick : teal,
          13,
          248,
          i === 1 ? warm : fog
        )
      )
    },
    [
      ['理想组成'],
      ['缺一个金属', '先假设其余金属的价态不变，这样总正电荷从 20 减到 18。此图只表示暂时的计数缺口。'],
      [
        '恢复电中性',
        String.raw`把两份 $\ce{M^2+}$ 变为 $\ce{M^3+}$，就补足了两份正电荷。三价金属占实际金属数的 $\tfrac29$，分母要扣掉空位。`,
      ],
    ]
  )
  function diamond(cx, cy) {
    // Project four tetrahedral directions with one solid and one hatched bond.
    const v = [
      [-46, -27],
      [45, -34],
      [-31, 43],
      [39, 36],
    ]
    return g(
      cx,
      cy,
      l(...v[0], 0, 0, edge, 4) +
        l(...v[3], 0, 0, edge, 4) +
        p('M-37 38L0 -1L-25 46Z', teal, 1, teal) +
        rep(8, (i) => l(6 + i * 4.8, -4 - i * 4.23, 6 + i * 5.8, -4 - i * 3, gray, 1.85)) +
        rep(4, (i) => ball(...v[i], [10, 8, 12, 10][i], 'slate')) +
        ball(0, 0, 13, 'jade')
    )
  }
  function graphite(cx, cy, slide = false) {
    const pave = (y, dx, color) => {
      const atoms = new Map(),
        strokes = new Set()
      const mesh = rep(3, (j) => {
        const x = dx + (j - 1) * 36
        const hex = Array.from({ length: 6 }, (_, i) => {
          const [u, v] = xy(0, 0, 1, -30 + i * 60)
          const k = Math.round(x + u * 20.7846 + v * 8) + ',' + Math.round(y + v * 14)
          atoms.set(k, k.split(',').map(Number))
          return k
        })
        return rep(6, (i) => {
          const a = hex[i],
            b = hex[(i + 1) % 6],
            s = [a, b].sort().join(' ')
          if (strokes.has(s)) return ''
          strokes.add(s)
          return l(...atoms.get(a), ...atoms.get(b), color === 'slate' ? edge : teal, 2)
        })
      })
      return mesh + [...atoms.values()].map((pt) => ball(...pt, 3.8, color)).join('')
    }
    return g(
      cx,
      cy,
      pave(35, 0, 'slate') +
        pave(0, 5, 'slate') +
        pave(-35, slide ? 18 : 0, 'jade') +
        (slide ? arrow(-35, -61, 48, -61, rust, 2.4) : '')
    )
  }
  fieldFigure(
    'C15-1',
    '同是碳，连接成网的方式不同',
    '金刚石的每个碳与四个碳相连，构成三维共价网。石墨的每个碳在层内连接三个相邻碳，层与层之间容易相对滑动。',
    (i) => {
      return (
        diamond(85, 87) +
        split(174, 17, 150) +
        graphite(264, 84, i === 1) +
        label(84, 161, '金刚石 · 四面体局部', ink, 13) +
        label(264, 161, '石墨 · 层状结构', ink, 13)
      )
    },
    [
      ['比较结构'],
      [
        '推动一层',
        '石墨的片层内仍保持六元环。外力较容易使片层相对滑动，体现层内和层间作用的差别。图中只画局部原子。',
      ],
    ]
  )
  fieldFigure(
    'C15-5',
    '数配体，还是数与金属相连的原子',
    String.raw`图示 $\ce{[Cu(NH3)4]^2+}$ 的简化结构。四个氨分子各有一个 N 与 Cu 直接相连，配体数和配位数都为 4。`,
    (i) => {
      const at = (j) => xy(97, 92, 60, (j * 360) / (i ? 6 : 4) - 90)
      return (
        (i
          ? rep(2, (j) => {
              const v = j ? 4 : 1
              return p(`M${at(v).join(' ')}Q${j ? 5 : 189} 92 ${at(v + 1).join(' ')}`, plum, 4.2)
            })
          : '') +
        rep(i ? 6 : 4, (j) => l(97, 92, ...at(j), teal, 2.15)) +
        rep(i ? 6 : 4, (j) => {
          const [x, y] = at(j),
            chlor = i && j % 3 === 0
          return (
            o(x, y, i ? 13 : 19, chlor ? fog : i ? lilac : ice, chlor ? teal : i ? plum : blue, 1.6) +
            t(x, y + 5, chlor ? 'Cl' : i ? 'N' : 'NH₃', chlor ? pine : i ? plum : blue, 13)
          )
        }) +
        o(97, 92, 18, warm, rust, 1.6) +
        t(97, 97, i ? 'Co' : 'Cu', brick, 14, 'middle', 670) +
        split(186, 22, 138) +
        t(270, 43, i ? '2 个双齿配体' : '4 个单齿配体', ink) +
        t(270, 71, i ? '另有 2 个 Cl⁻' : '每个给 1 个 N', edge) +
        tag(270, 108, '配体数  4', teal, 14, 133, fog) +
        tag(270, 143, i ? '配位数  6' : '配位数  4', brick, 14, 133, warm)
      )
    },
    [
      ['单齿配体'],
      [
        '含双齿配体',
        String.raw`在 $[\mathrm{Co}(\mathrm{en})_2\mathrm{Cl}_2]^+$ 中，每条紫色连线代表同一乙二胺的两端。两个乙二胺和两个氯配体共提供 $2\times2+2=6$ 个配位原子。图中只示意连接关系。`,
      ],
    ]
  )
})()
