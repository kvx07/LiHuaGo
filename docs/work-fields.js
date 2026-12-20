'use strict'
;(() => {
  // These are the unassisted quiz plates and their successive overlays.
  // All geometry and readouts are local to the relevant physics problem.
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
    paint,
    pal,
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
    dot,
    t,
    sub,
    bulb,
    label,
    tag,
    dash,
    arrow,
    vec,
    dim,
    brace,
    grid,
    axis,
    curve,
    xy,
    arc,
    arcArrow,
    pixels,
    tile,
    ball,
    panel,
    shelf,
    split,
    caption,
    hatch,
  } = islandInk
  const tex = String.raw,
    round = (n, d = 2) => String(+n.toFixed(d))
  const sign = (n) => (n > 0 ? '+' + round(n) : n < 0 ? '−' + round(-n) : '0')
  const degree = Math.PI / 180
  function charge(x, y, v, a = 13) {
    const shade = v > 0 ? 'clay' : v < 0 ? 'azure' : 'slate'
    return (
      ball(x, y, a, shade) +
      (!v ? '' : dot(x, y, a * 0.62, pal(shade)[1]) + polarity(x, y, v, white, a * 0.36))
    )
  }
  const polarity = (x, y, v, c = v > 0 ? brick : blue, a = 5) =>
    l(x - a, y, x + a, y, c, 2.2) + (v > 0 ? l(x, y - a, x, y + a, c, 2.2) : '')
  function pedestal(x, y, h) {
    return (
      panel(x - 6, y, 12, h, 'slate') +
      crisp(r(x - 3, y + 2, 4, h - 5, ice) + r(x - 3, y + 2, 2, h - 7, white)) +
      rep(2, (j) => panel(x - 10, y + h - 21 + 8 * j, 20, 6, 'azure')) +
      panel(x - 24, y + h - 9, 48, 10, 'slate')
    )
  }
  function metal(x, y, a, q = 0) {
    return (
      ball(x, y, a, 'slate') +
      dot(x, y, a * 0.74, '#cae1de') +
      (q ? polarity(x, y, q, q > 0 ? brick : blue, a * 0.31) : '')
    )
  }
  function rod(x, y, q, angle = 0) {
    return g(
      x,
      y,
      panel(-104, -7, 38, 14, 'sand') +
        panel(-81, -13, 81, 26, q > 0 ? 'clay' : 'azure') +
        rep(4, (j) => polarity(-68 + j * 18, 0, q, white, 4.2)),
      angle
    )
  }
  function ground(x, y) {
    return rep(3, (j) => l(x - 14 + 5 * j, y + 6 * j, x + 14 - 5 * j, y + 6 * j, ink, 2))
  }

  // P09 · Charge, forces and superposition
  {
    function shell(x, y, a) {
      return (
        o(x, y, a, gray, ink, 2.3) +
        o(x, y, a - 3, '#9abec0', edge, 1) +
        arc(x, y, a - 5, 202, 290, ivory, 3.2) +
        o(x, y, a - 14, '#f8fffc', edge, 1.8)
      )
    }
    function ringSigns(x, y, a, q, angles) {
      return angles.map((angle) => polarity(...xy(x, y, a, angle), q, undefined, 3.8)).join('')
    }
    function enclosure(i) {
      const x = 129,
        y = 108,
        grounded = i === 2
      const angles = [45, 135, 225, 315]
      let art = shell(x, y, 70)
      if (i) {
        art += charge(x, y, 1, 13) + ringSigns(x, y, 61, -1, angles)
        art += rep(4, (j) => arrow(...xy(x, y, 20, j * 90), ...xy(x, y, 47, j * 90), brick, 1.8, 7))
        if (!grounded)
          art +=
            ringSigns(x, y, 78, 1, angles) +
            rep(4, (j) => arrow(...xy(x, y, 75, j * 90), ...xy(x, y, 99, j * 90), brick, 1.9))
      } else art += caption(x, y + 5, '空腔')
      if (grounded) art += p('M199 108H284V163', ink, 2.4) + ground(284, 163) + t(310, 148, '地')
      art += t(278, 42, i ? '中心 +Q' : '中心无电荷', i ? brick : ink)
      art += caption(278, 77, i ? '内壁 −Q' : '内壁不带电', i ? blue : ink)
      art += caption(278, grounded ? 99 : 112, i === 1 ? '外壁 +Q' : '外壁不带电', i === 1 ? brick : ink)
      if (!grounded) art += t(278, 154, '球壳绝缘', gray)
      return art
    }
    fieldFigure(
      'P09-1',
      '封闭金属球壳内外，电荷各在哪里',
      '没有外电场，起初球壳不带电，空腔里也没有电荷。静电平衡时，金属内部和空腔内的电场都为零。',
      enclosure,
      [
        ['空球壳'],
        [
          '中心放正电荷',
          tex`绝缘悬置 $+Q$，不接触内壁。金属内电场为零，内壁感应出 $-Q$，外壁有 $+Q$。空腔有了场源，腔内场强不再处处为零。`,
        ],
        [
          '保持电荷并接地',
          tex`球壳与大地连通，电子可从大地进入。内壁仍带 $-Q$，外壁在无外场时不带电。图中符号标明所在表面，不代表电荷深入金属。`,
        ],
      ],
      216
    )

    workFigure(
      'P09-1_0',
      '带负电的棒靠近绝缘支架上的金属球，棒与球之间留有间隙。',
      (i) => {
        const x = 229,
          y = 93
        let art = shelf(35, 175, 331) + pedestal(x, 110, 65) + rod(141, y, -1) + metal(x, y, 53)
        art +=
          caption(80, 48, '带负电的棒', blue) +
          t(128, 158, '绝缘支架', gray) +
          l(167, 153, 215, 153, gray, 1.3)
        if (!i) art += caption(x, 25, '原来中性')
        if (i === 1)
          art +=
            charge(x - 24, y, -1, 9) +
            arrow(x - 11, y, x + 30, y, blue, 2.5) +
            caption(x, 25, '电子移动', blue)
        if (i === 2) {
          art += ringSigns(x, y, 61, 1, [143, 168, 192, 217]) + ringSigns(x, y, 61, -1, [-53, -17, 17, 53])
          art += t(180, 25, '近端', brick) + t(279, 25, '远端', blue) + label(x, y + 5, '净电荷 0')
        }
        return art
      },
      [
        [
          '追踪电子',
          '棒和电子都带负电。靠近时，球内自由电子受到排斥，向远离棒的一侧移动。箭头只描述建立平衡的过程。',
        ],
        [
          '核对分布',
          '近端电子减少而带正电，远端电子增多而带负电。棒没有接触球，支架又绝缘，球的总电荷仍为零。符号只表示表面分布。',
        ],
      ],
      197
    )
    workFigure(
      'P09-1_1',
      '同一绝缘小球在电荷转移前后，开始呈电中性。',
      (i) => {
        let art =
          t(65, 28, '原来') + t(294, 28, '后来') + ball(65, 85, 32, 'slate') + ball(294, 85, 32, 'ochre')
        art += label(65, 91, '中性') + dot(294, 85, 15, ivory) + polarity(294, 85, 1, brick, 9)
        art += arrow(109, 85, 245, 85, teal, 2.5) + caption(180, 66, '只转移电子', teal)
        art += t(65, 144, '0 C') + t(276, 144, '+4.8 × 10⁻¹⁵ C', brick)
        if (i)
          art +=
            charge(299, 51, -1, 8) +
            arrow(309, 51, 337, 39, blue, 2.3) +
            caption(180, 111, '每少一个就多 +e', blue)
        art += i === 2 ? tag(180, 179, '失去 30 000 个电子', teal) : t(180, 179, 'e = 1.6 × 10⁻¹⁹ C', gray)
        return art
      },
      [
        ['看符号', tex`少了一个带 $-e$ 的电子，净电荷就增加 $e$。若失去 $N$ 个电子，电荷量为 $+Ne$。`],
        ['数份数', tex`$N=4.8\times10^{-15}/(1.6\times10^{-19})=3.0\times10^4$。指数相减时注意负号。`],
      ],
      199
    )
    workFigure(
      'P09-1_2',
      '三只相同小金属球，依次接触再分开。图中只示电荷量，球间距不按比例。',
      (i) => {
        const values = [
          [8, -2, 0],
          [3, 3, 0],
          [3, 1.5, 1.5],
        ][i]
        let art = caption(180, 22, ['起初 · 相距很远', '甲乙接触后分开', '乙丙接触后分开'][i])
        art += rep(3, (j) => {
          const x = 68 + 112 * j,
            y = 89
          return (
            t(x, 52, '甲乙丙'[j]) +
            shelf(x - 37, 154, x + 37, 7) +
            pedestal(x, 100, 54) +
            metal(x, y, 26, values[j]) +
            t(x, 186, sign(values[j]) + ' nC', values[j] < 0 ? blue : values[j] ? brick : ink)
          )
        })
        if (i) {
          const x = 68 + 112 * (i - 1)
          art += brace(x, 124, x + 112, i === 1 ? '共 +6 nC' : '共 +3 nC', teal)
        }
        return art
      },
      [
        [
          '先看甲乙',
          tex`只对接触的甲乙求和，$8+(-2)=6$，单位为 nC。相同小球均分，各得 $+3\ \mathrm{nC}$。丙仍是零。`,
        ],
        [
          '再看乙丙',
          tex`甲已分开。乙把 $+3\ \mathrm{nC}$ 带入第二次接触，乙丙各得 $+1.5\ \mathrm{nC}$。三球最后的总电荷仍为 $+6\ \mathrm{nC}$。`,
        ],
      ],
      200
    )
    workFigure(
      'P09-1_3',
      '带正电的棒在中性金属空壳外，壳上有一条可以断开的接地线。',
      (i) => {
        const x = 191,
          y = 92,
          linked = i === 1 || i === 3,
          near = i < 2
        let art = shell(x, y, 56) + p('M247 92H263M295 92H319V148', ink, 2.2) + ground(319, 148)
        art += l(263, 92, 295, linked ? 92 : 65, ink, 2.4) + bulb(263, 92, 3.4, ink) + bulb(295, 92, 3.4, ink)
        art += caption(281, 39, linked ? '接通' : '断开')
        if (near) art += rod(115, 92, 1) + t(67, 53, '正电棒', brick)
        else art += t(64, 80, '棒已移开', gray) + arrow(95, 104, 25, 104, gray, 2.1)
        if (i === 1)
          art +=
            ringSigns(x, y, 64, -1, [123, 155, 180, 205, 237]) +
            arrow(315, 115, 270, 115, blue, 2.3) +
            t(285, 137, '电子', blue)
        if (i === 2) art += ringSigns(x, y, 64, -1, [30, 90, 150, 210, 270, 330])
        if (i === 3) art += arrow(269, 115, 314, 115, blue, 2.3) + t(285, 137, '回流', blue)
        art += caption(x, y + 5, i ? 'E = 0' : '空腔', i ? teal : ink)
        art += t(
          180,
          192,
          ['空腔内没有电荷', '保持正电棒 · 接地', '先断地线 · 后移棒', '先移棒 · 仍接地'][i],
          gray
        )
        return art
      },
      [
        ['接地', '棒仍在，吸引电子从大地经导线进入金属壳。封闭空腔里没有电荷，静电平衡时腔内场强为零。'],
        ['先断地线', '先断开地线，电子的出入通道被切断。移棒后多余的电子仍留在壳上，最终壳带负电。'],
        [
          '先移棒',
          '保留接地通道再移棒，多余电子就能回到大地。重新平衡后断开地线，球壳为电中性。箭头表示回流过程。',
        ],
      ],
      209
    )
    function scope(x, q) {
      const span = q > 2 ? 28 : 14
      return g(
        x,
        0,
        p('M-29 91H29L39 106V157H-39V106Z', edge, 2, ice) +
          crisp(r(-33, 109, 4, 30, white) + r(-2, 75, 4, 40, honey)) +
          p(`M${-span} 145L0 114L${span} 145`, ink, 5) +
          p(`M${-span} 145L0 114L${span} 145`, honey, 3) +
          panel(-31, 85, 62, 9, 'sand') +
          panel(-45, 154, 90, 8, 'slate') +
          metal(0, 59, 18, q) +
          t(0, 186, sign(q) + ' nC', q > 0 ? brick : blue)
      )
    }
    workFigure(
      'P09-1_4',
      '甲乙两只相同验电器，连接前分别带正电和负电。中间是带绝缘柄的金属棒。',
      (i) => {
        const joined = i === 1
        let art = scope(66, i ? 2 : 6) + scope(294, i ? 2 : -2) + t(66, 27, '甲') + t(294, 27, '乙')
        art +=
          panel(180 - 10, joined ? 10 : 9, 20, joined ? 47 : 23, 'sand') +
          panel(82, joined ? 54 : 28, 196, 11, 'slate')
        if (i === 0) art += t(180, 82, '待连接', gray)
        if (i === 1) art += caption(180, 101, '总电荷 +4 nC', teal) + t(180, 132, '两边相同', teal)
        if (i === 2)
          art +=
            arrow(253, 76, 107, 76, blue, 2.4) + t(180, 101, '电子净转移', blue) + tag(180, 132, '4 nC', blue)
        return art
      },
      [
        [
          '平分总量',
          tex`放在对称位置的两只相同验电器连通，达到静电平衡后电荷量相等。每只带 $(6-2)/2=+2\ \mathrm{nC}$。`,
        ],
        [
          '核对方向',
          tex`甲由 $+6$ 变为 $+2$，得到电子。乙由 $-2$ 变为 $+2$，失去电子。电子从乙到甲，转移电荷量的绝对值为 $4\ \mathrm{nC}$。`,
        ],
      ],
      200
    )
  }

  {
    function forceScale(i) {
      const d = i ? 111 : 55.5,
        mag = i ? 22 : 88,
        z = i === 2 ? -1 : 1
      let art = caption(180, 24, ['同号 · 间距 r', '同号 · 间距 2r', '异号 · 间距 2r'][i])
      art += grid(26, 130, 308, 22, 22, 22)
      for (const s of [-1, 1]) {
        const x = 180 + d * s
        art +=
          charge(x, 88, s < 0 ? 1 : z, 16) +
          caption(x, 59, s < 0 ? '+q' : z > 0 ? '+2q' : '−2q', s < 0 || z > 0 ? brick : blue)
        art +=
          rep(i ? 2 : 5, (j) => l(x + s * z * 22 * j, 130, x + s * z * 22 * j, 152, light, 1.1)) +
          dash(x, 108, x, 141) +
          dot(x, 141, 3, ink)
        art += arrow(x, 141, x + s * mag * z, 141, s < 0 ? brick : blue, 2.8, 9)
        art += t(x + s * mag * z * 0.42, 174, i ? 'F / 4' : 'F', s < 0 ? brick : blue)
      }
      art += t(180, 194, '下方每格代表初始力的四分之一', gray, 13)
      return art
    }
    fieldFigure(
      'P09-2',
      '移动一个点电荷，比较相互作用力',
      tex`真空中，$+q$ 和 $+2q$ 相距 $r$。它们相互排斥，在同一直线上各自受力，大小都记为 $F$。下方把两力平移到同一排作比较。`,
      forceScale,
      [
        ['距离 r'],
        [
          '拉开到 2r',
          tex`两者电荷量不变。距离增为 2 倍，分母 $r^2$ 增为 4 倍，所以两力都减为原来的 $1/4$，方向不变。`,
        ],
        [
          '让右侧带负电',
          tex`只把右侧变为 $-2q$，两者相吸。大小仍由 $k|q_1q_2|/r_{\text{实际}}^2$ 决定，两个力作用于不同物体。`,
        ],
      ],
      209
    )
    workFigure(
      'P09-2_0',
      '两点电荷的电荷量都加倍，间距也加倍。上下两排使用同一距离标度。',
      (i) => {
        let art = rep(2, (j) => {
          const y = 50 + 81 * j,
            d = 58 * (1 + j)
          return (
            metal(180 - d, y, 14) +
            metal(180 + d, y, 14) +
            t(180 - d, y - 22, j ? '2q₁' : 'q₁') +
            t(180 + d, y - 22, j ? '2q₂' : 'q₂') +
            brace(180 - d, y + 20, 180 + d, j ? '2r' : 'r')
          )
        })
        if (i === 1) art += tag(180, 54, '乘积 ×4', teal) + tag(180, 135, '距离平方 ×4', brick)
        if (i === 2)
          art +=
            rep(2, (j) => panel(144, 43 + 81 * j, 72, 14, 'jade')) + caption(180, 194, '力的大小相等', teal)
        return art
      },
      [
        ['看两个倍数', tex`电荷量乘积的绝对值乘 $2\times2$。两点之间的距离乘 2，距离平方就乘 $2^2$。`],
        ['比较力', tex`新旧库仑力大小之比为 $4/4=1$。绿色等长条只比较大小，不预设电荷的正负。`],
      ],
      210
    )
    workFigure(
      'P09-2_1',
      '真空中两点电荷位于同一直线上，相距零点三零米。',
      (i) => {
        let art = charge(71, 94, 1, 20) + charge(289, 94, -1, 20)
        art +=
          caption(71, 45, i ? '+2 × 10⁻⁶ C' : '+2 μC', brick) +
          caption(289, 45, i ? '−3 × 10⁻⁶ C' : '−3 μC', blue)
        art += brace(71, 130, 289, '0.30 m')
        if (i) art += arrow(94, 94, 166, 94, brick, 2.6) + arrow(266, 94, 194, 94, blue, 2.6)
        if (i === 1) art += caption(180, 179, '距离平方 0.090 m²', teal)
        if (i === 2)
          art +=
            caption(130, 77, '0.60 N', brick) +
            caption(230, 77, '0.60 N', blue) +
            caption(180, 179, '一对引力', teal)
        return art
      },
      [
        ['统一单位', tex`$1\ \mu\mathrm C=10^{-6}\ \mathrm C$。异号决定相吸，算大小时用电荷量乘积的绝对值。`],
        [
          '代入核对',
          tex`$k|q_1q_2|=0.054\ \mathrm{N\cdot m^2}$，再除以 $0.090\ \mathrm{m^2}$，每个点电荷受力均为 $0.60\ \mathrm N$。`,
        ],
      ],
      196
    )
    workFigure(
      'P09-2_2',
      '两个相同金属小球起初带异号电荷。接触后再放回原位。',
      (i) => {
        let art = rep(i ? 2 : 1, (j) => {
          const y = i ? 59 + 95 * j : 93
          let row =
            metal(94, y, 17, 1) +
            metal(266, y, 17, j ? 1 : -1) +
            t(94, y - 25, j ? '+2 nC' : '+6 nC', brick) +
            t(266, y - 25, j ? '+2 nC' : '−2 nC', j ? brick : blue)
          row += brace(94, y + 23, 266, 'r')
          if (i) row += t(180, y - 25, j ? '放回' : '起初', gray)
          if (i === 2) {
            row += j
              ? arrow(74, y, 54, y, brick, 2.3) +
                arrow(286, y, 306, y, brick, 2.3) +
                t(180, y + 6, 'F / 3', brick)
              : arrow(114, y, 174, y, teal, 2.3) +
                arrow(246, y, 186, y, teal, 2.3) +
                t(146, y - 11, 'F', teal)
          }
          return row
        })
        if (!i) art += caption(180, 174, '接触后回到相同间距', gray)
        return art
      },
      [
        [
          '先均分',
          tex`两球总量为 $+4\ \mathrm{nC}$，接触后各得 $+2\ \mathrm{nC}$。放回原位使比较时的距离相同。`,
        ],
        [
          '再比较',
          tex`异号变同号，变为斥力。电荷量乘积的绝对值由 12 变为 4，单位均为 $\mathrm{nC^2}$，力减至原来的 $1/3$。`,
        ],
      ],
      211
    )
    workFigure(
      'P09-2_3',
      '左侧小球固定，两球等高。右球由与竖直方向成三十七度角的绝缘细线悬挂。',
      (i) => {
        const x = 246,
          y = 121,
          bx = 174,
          by = 25
        let art = panel(125, 12, 98, 13, 'sand') + dot(bx, by, 4, ink) + dash(bx, by, bx, 123)
        art +=
          l(bx, by, x, y, ink, 2) +
          arc(bx, by, 37, Math.atan2(4, 3) / degree, 90, brick) +
          label(194, 78, '37°', brick)
        art += pedestal(65, y, 62) + charge(65, y, 1, 14) + t(65, 92, i === 2 ? '+0.90 μC' : '+Q', brick)
        art += dash(82, y, x - 15, y, gray) + charge(x, y, 1, 14)
        if (!i) art += caption(278, 64, '+1 μC', brick) + t(278, 89, '12 g') + brace(65, 196, x, '0.30 m')
        if (i) {
          art +=
            arrow(x, y, x + 45, y, brick, 2.7, 9) +
            arrow(x, y, x, y + 60, teal, 2.7, 9) +
            arrow(x, y, x - 45, y - 60, blue, 2.7, 9)
          art += dot(x, y, 3.5, ink)
          art +=
            label(i === 2 ? 309 : 303, 107, i === 2 ? '0.09 N' : 'F', brick) +
            label(i === 2 ? 282 : 270, 179, i === 2 ? '0.12 N' : 'mg', teal)
          art += label(247, 48, i === 2 ? 'T = 0.15 N' : 'T', blue)
          if (i === 1) art += dash(x - 45, y - 60, x, y - 60, blue) + dash(x, y - 60, x, y - 6, blue)
          if (i === 2) art += caption(164, 206, '水平分力与竖直分力之比为 3 ∶ 4', ink)
        }
        return art
      },
      [
        [
          '分解拉力',
          tex`取悬球为对象，向左的拉力分量平衡斥力，向上的分量平衡重力。$F/(mg)=\tan37^\circ=0.75$，故 $F=0.09\ \mathrm N$。`,
        ],
        [
          '求出两量',
          tex`$Q=Fr^2/(kq)=+0.90\ \mu\mathrm C$。拉力大小为 $\sqrt{F^2+(mg)^2}=0.15\ \mathrm N$。力箭头长度按 $3:4:5$ 绘制。`,
        ],
      ],
      220
    )
    workFigure(
      'P09-2_4',
      '上球固定并带负电，下球解除固定仍静止。两球电荷量的绝对值相等。',
      (i) => {
        let art = panel(65, 13, 101, 9, 'slate') + l(115, 22, 115, 39, ink, 2) + charge(115, 45, -1, 15)
        art += dim(52, 45, 52, 139) + label(39, 96, 'r') + charge(115, 139, i === 2 ? 1 : 0, 15)
        if (i !== 2) art += label(115, 144, '？')
        art +=
          t(228, 49, '上球 −1.0 μC', blue) +
          t(231, 126, i === 2 ? '下球 +1.0 μC' : '下球 9.0 g', i === 2 ? brick : ink)
        if (!i) art += t(231, 157, '电荷量大小相等', gray)
        if (i) {
          art +=
            arrow(115, 122, 115, 77, brick, 2.6) +
            arrow(115, 156, 115, 201, teal, 2.6) +
            caption(139, 95, 'F', brick) +
            caption(143, 183, 'mg', teal)
          art += t(238, 87, 'F = 0.090 N', brick)
        }
        if (i === 2) art += caption(244, 171, 'r² = 0.10 m²', teal)
        return art
      },
      [
        [
          '确定电性',
          tex`下球的重力向下。静止需要电场力竖直向上，指向上球，所以两球异号。下球带正电，$mg=0.090\ \mathrm N$。`,
        ],
        [
          '辨别平方',
          tex`$r^2=kq^2/(mg)=0.10\ \mathrm{m^2}$。算出的是距离平方，取正平方根得到 $r=\sqrt{0.10}\ \mathrm m$。`,
        ],
      ],
      219
    )
  }

  {
    function superposition(i) {
      const x = 180,
        y = 107
      let art = caption(180, 22, ['两端同为正', '只改右端电性', '两端同为负'][i])
      const direction = i === 0 ? [0, -72] : i === 1 ? [72, 0] : [0, 72]
      for (const side of [-1, 1]) {
        const q = side > 0 ? (i ? -1 : 1) : i === 2 ? -1 : 1
        art += dash(x, y, x + side * 80, y + 80) + charge(x + side * 80, y + 80, q, 14)
        art += t(x + side * 121, y + 85, q > 0 ? '+Q' : '−Q', q > 0 ? brick : blue)
        art += arrow(x, y, x - 36 * side * q, y - 36 * q, side < 0 ? blue : plum, 2.5, 8)
        art += dash(x - 36 * side * q, y - 36 * q, x + direction[0], y + direction[1], gray)
      }
      art += arrow(x, y, x + direction[0], y + direction[1], teal, 3.1, 10) + dot(x, y, 4, ink)
      art += label(x - 19, y + (i === 2 ? -9 : 13), 'P')
      art +=
        label(55, 76, '左源场强', blue) + label(55, 101, '右源场强', plum) + label(55, 126, '合场强', teal)
      return art
    }
    fieldFigure(
      'P09-3',
      '同一点的两个场强怎样相加',
      'P 到左右两枚等量正电荷的距离相等。沿两条连线分别画出背离场源的场强，横向分量相消，合场强竖直向上。',
      superposition,
      [
        ['两正'],
        ['左正右负', '只把右边改为负电荷。它在 P 处的场强掉头，大小不变。现在竖直分量相消，合场强水平向右。'],
        ['两负', '把两端都改为负电荷，两个分场强都指向各自的场源。与最初相比，合场强大小相同，方向相反。'],
      ],
      212
    )
    workFigure(
      'P09-3_0',
      '一条电场线在 P 处切线水平，箭头向右，微小的负电荷放在 P。',
      (i) => {
        let art = p('M25 153Q103 105 180 105T335 56', gray, 2.2) + arrow(99, 117, 131, 110, gray, 2.1)
        art += dash(55, 105, 307, 105, gray) + charge(180, 105, -1, 13) + caption(180, 76, 'P')
        if (!i) art += t(172, 168, '虚线是 P 处的切线', gray)
        if (i) art += vec(196, 105, 284, 105, 'E', 240, 90, teal)
        if (i === 1) art += caption(180, 166, '先读电场线方向', teal)
        if (i === 2)
          art +=
            vec(164, 105, 76, 105, 'F', 124, 90, brick) + caption(180, 166, '负电荷 · 受力与场强反向', brick)
        return art
      },
      [
        ['先定场强', '电场线在该点的切线给出场强所在的直线。箭头朝右，说明场强方向水平向右。'],
        ['再定电场力', tex`由 $\vec F=q\vec E$，当 $q<0$ 时，力的方向与场强相反。图中两种箭头只比较方向。`],
      ],
      190
    )
    workFigure(
      'P09-3_1',
      'P 点的两个场强分别向东和向北，每小格表示一百牛每库仑。',
      (i) => {
        const x = 99,
          y = 169,
          k = 35
        let art =
          grid(x, y - 4 * k, 3 * k, 4 * k, k, k) +
          arrow(x, y, x + 3 * k, y, blue, 2.6) +
          arrow(x, y, x, y - 4 * k, teal, 2.6)
        art +=
          dot(x, y, 3.5, ink) + t(x - 12, y + 16, 'P') + t(51, 87, '400 N/C', teal) + t(52, 64, '北', teal)
        art += t(161, 193, '300 N/C', blue) + t(225, 174, '东', blue)
        if (i) {
          art +=
            dash(x + 3 * k, y, x + 3 * k, y - 4 * k, teal, 1.7) +
            dash(x, y - 4 * k, x + 3 * k, y - 4 * k, blue, 1.7) +
            p(`M${x + 16} ${y}v-16h-16`, ink, 1.6)
          art += arrow(x, y, x + 3 * k, y - 4 * k, brick, 2.8, 9)
        }
        if (i === 1) art += caption(273, 100, '对角线', brick)
        if (i === 2) art += tag(277, 94, '500 N/C', brick) + caption(276, 125, '东北象限', gray)
        return art
      },
      [
        ['补平行四边形', '两支箭头共用起点，向东三格、向北四格。补成矩形，过 P 的对角线就是合场强。'],
        [
          '算对角线',
          tex`两个分场强相互垂直，合场强大小为 $\sqrt{300^2+400^2}=500\ \mathrm{N/C}$。图上对角线正好长五格。`,
        ],
      ],
      209
    )
    workFigure(
      'P09-3_2',
      '两枚正点电荷固定在相距三十厘米的两个位置，求直线上合场强为零的位置。',
      (i) => {
        const y = 84
        let art = l(15, y, 345, y, gray, 1.5) + charge(63, y, 1, 14) + charge(297, y, 1, 14)
        art += caption(63, 50, '+Q', brick) + caption(297, 50, '+4Q', brick)
        if (!i) art += brace(63, 129, 297, '30 cm')
        if (i === 1) {
          art += rep(3, (j) => {
            const x = [32, 180, 328][j]
            return (
              arrow(x, 119, x + (j === 0 ? -25 : 25), 119, blue, 2, 7) +
              arrow(x, 139, x + (j === 2 ? 25 : -25), 139, plum, 2, 7) +
              dot(x, 119, 2, ink) +
              dot(x, 139, 2, ink)
            )
          })
          art += caption(180, 178, '各区两场方向 · 只比较方向', gray)
        }
        if (i === 2) {
          const x = 63 + 234 / 3
          art +=
            arrow(x, y, x + 46, y, blue, 2.5) +
            arrow(x, y, x - 46, y, plum, 2.5) +
            dot(x, y, 4, ink) +
            t(x, 67, 'P')
          art +=
            brace(63, 120, x, '10 cm', blue) +
            brace(x, 120, 297, '20 cm', plum) +
            caption(180, 176, '两场大小相等、方向相反', teal)
        }
        return art
      },
      [
        [
          '分区看方向',
          '蓝箭头来自左边的正电荷，紫箭头来自右边的正电荷。两点之外的两场同向，只有中间可能相消。',
        ],
        [
          '再比距离',
          tex`在中间取 P，两个分场强大小相等要求 $r_2/r_1=\sqrt{4}=2$。总长 $30\ \mathrm{cm}$，到左边的距离是 $10\ \mathrm{cm}$。`,
        ],
      ],
      201
    )
    workFigure(
      'P09-3_3',
      '坐标轴上两枚固定点电荷。正电荷在原点，负电荷在右侧。',
      (i) => {
        const y = 80
        let art =
          arrow(14, y, 329, y, gray, 1.8) +
          t(342, y + 5, 'x') +
          charge(180, y, 1, 13) +
          charge(290, y, -1, 13)
        art +=
          caption(180, 45, '+Q', brick) +
          caption(290, 45, '−4Q', blue) +
          t(180, 107, '0') +
          t(290, 107, '0.30 m')
        if (!i) art += caption(180, 169, '在整条 x 轴上寻找零场点', gray)
        if (i === 1) {
          art += rep(3, (j) => {
            const x = [100, 228, 323][j]
            return (
              arrow(x, 126, x + (j === 0 ? -26 : 26), 126, brick) +
              arrow(x, 153, x + (j === 2 ? -26 : 26), 153, blue) +
              dot(x, 126, 2.4, ink) +
              dot(x, 153, 2.4, ink)
            )
          })
          art += caption(180, 190, '上排来自 +Q，下排来自 −4Q', gray)
        }
        if (i >= 2) {
          const x = i === 2 ? 70 : 92
          art += dot(70, y, 4, ink) + label(70, 59, '−0.30 m')
          if (i === 2) art += brace(x, 122, 180, 'd') + brace(x, 159, 290, 'd + 0.30 m')
          else {
            art +=
              charge(x, y, 1, 8) +
              arrow(x, 135, x - 54 * (198 / 176) ** 2, 135, brick, 2.5) +
              arrow(x, 135, x + 54, 135, blue, 2.5) +
              dot(x, 135, 3.4, ink)
            art +=
              t(243, 140, '向左的场更强', brick) +
              arrow(x, 175, x - 54 * ((198 / 176) ** 2 - 1), 175, teal, 2.8) +
              t(167, 180, '合场向左', teal)
          }
        }
        return art
      },
      [
        [
          '排除两区',
          '两电荷之间，两场都向右。负电荷右侧，负电荷量的绝对值更大、距离又更小，向左的场占优。图中只标方向。',
        ],
        [
          '算零场点',
          tex`左侧 P 到原点的距离为 $d$。要使两场等大，须有 $d+0.30\ \mathrm m=2d$，故 $x=-0.30\ \mathrm m$。`,
        ],
        [
          '微移检验',
          tex`右移后 $d$ 变小，$d+0.30\ \mathrm m>2d$。负电荷的距离超过正电荷距离的两倍，向左的场更强，正试探电荷初始加速度向左。图中夸大微移量。`,
        ],
      ],
      210
    )
    workFigure(
      'P09-3_4',
      '三枚相同正点电荷分别固定在正方形的三个顶点，中心为 O。',
      (i) => {
        const x = 126,
          y = 106,
          k = 72
        let art = p(`M${x - k} ${y - k}h144v144h-144Z`, gray, 1.7)
        for (const [u, v] of [
          [-1, -1],
          [1, 1],
          [-1, 1],
        ]) {
          art += tint(i === 2 && u === v ? 0.4 : 1, charge(x + u * k, y + v * k, 1, 14))
        }
        art += dot(x + k, y - k, 4, gray) + t(x + k + 34, y - k + 5, '空顶点')
        if (i === 1)
          art +=
            dash(x - k, y - k, x + k, y + k) +
            arrow(x, y, x - 42, y - 42, blue, 2.6) +
            arrow(x, y, x + 42, y + 42, plum, 2.6)
        if (i === 2) art += dash(x - k, y + k, x + k, y - k) + arrow(x, y, x + 42, y - 42, teal, 2.8)
        art += dot(x, y, 4, ink) + label(x - 21, y + 5, 'O')
        art +=
          t(273, 104, ['每枚产生', '这两场', '合场强'][i], gray) +
          caption(273, 133, i === 1 ? '正好抵消' : '120 N/C', i === 2 ? teal : ink)
        return art
      },
      [
        ['先配对', '左上和右下两个顶点关于中心对称，电荷等量同号，在 O 的两个场强大小相等、方向相反。'],
        [
          '再看余项',
          tex`左下的正电荷在 O 产生的场指向右上方空顶点。合场强大小就是这一项，等于 $120\ \mathrm{N/C}$。`,
        ],
      ],
      209
    )
  }
})()
