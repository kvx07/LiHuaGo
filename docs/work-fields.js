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

  function electrode(x, y, width, q, colors = true, n = 0) {
    const count = n || Math.floor(width / 25)
    return (
      panel(x, y, width, 13, colors ? (q > 0 ? 'clay' : 'azure') : 'slate') +
      (q ? rep(count, (j) => polarity(x + ((j + 0.5) * width) / count, y + 6.5, q, ink, 3.5)) : '')
    )
  }
  function beamGun(x, y, c = 'azure') {
    return (
      panel(x - 39, y - 15, 25, 30, 'slate') +
      rep(3, (j) => panel(x - 18 + j * 5, y - 11, 5, 22, c)) +
      panel(x - 5, y - 8, 5, 16, 'ochre') +
      crisp(r(x - 31, y - 10, 4, 19, ink) + r(x - 27, y - 10, 4, 9, ice))
    )
  }
  const meterFace = (x, y, val, w = 85, h = 32, color = 'slate') =>
    panel(x - w / 2, y - h / 2, w, h, color) +
    r(x - w / 2 + 5, y - h / 2 + 5, w - 10, h - 10, ivory) +
    caption(x, y + 5, val, ink)

  // The wires stay underneath opaque IEC resistor and meter symbols. Branch
  // dots are explicit so that the internal/external ammeter cases stay distinct.
  const trace = (d, c = ink, w = 2.2) => p(d, c, w)
  const point = (x, y, c = ink) => dot(x, y, 3.8, c)
  const terminal = (x, y, c = ink) => o(x, y, 4, ivory, c, 2)
  function dc(x, y) {
    return (
      r(x - 14, y - 6, 28, 12, '#f5faf7') +
      l(x - 5, y - 15, x - 5, y + 15, ink, 2.5) +
      l(x + 7, y - 8, x + 7, y + 8, ink, 4) +
      l(x - 15, y, x - 5, y, ink, 2.2) +
      l(x + 7, y, x + 15, y, ink, 2.2) +
      t(x - 18, y - 7, '+', brick)
    )
  }
  function res(x, y, text, width = 57, c = ink, vertical = false) {
    const w = vertical ? 24 : width,
      h = vertical ? width : 24
    return (
      `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" fill="${ivory}" stroke="${c}" stroke-width="2.2"/>` +
      (text ? label(x, y + 5, text, c, 14) : '')
    )
  }
  function gauge(x, y, name, c = ink) {
    return o(x, y, 18, ivory, c, 2.3) + caption(x, y + 5, name, c)
  }
  function dial(x, y, k = 1, frac = 1, c = 'slate') {
    const inkColor = pal(c)
    return g(
      x,
      y,
      panel(-54, -27, 108, 57, c) +
        r(-48, -22, 96, 43, ivory) +
        arc(0, 16, 33, 210, 330, ink, 1.1) +
        rep(11, (j) =>
          l(...xy(0, 16, 33, 210 + 12 * j), ...xy(0, 16, j % 5 ? 29 : 25, 210 + 12 * j), ink, 1.3)
        ) +
        arrow(0, 16, ...xy(0, 16, 31, 210 + 120 * frac), brick, 2.1, 5) +
        dot(0, 16, 3.3, inkColor[0]),
      0,
      k
    )
  }

  const transverse = (x, y, out, c = blue, a = 6) =>
    o(x, y, a, 'none', c, 1.6) +
    (out
      ? dot(x, y, a * 0.35, c)
      : l(x - a * 0.53, y - a * 0.53, x + a * 0.53, y + a * 0.53, c, 1.6) +
        l(x - a * 0.53, y + a * 0.53, x + a * 0.53, y - a * 0.53, c, 1.6))
  function magnetic(x, y, w, h, out = false, cols = 5, rows = 4) {
    return (
      r(x, y, w, h, out ? '#e4f1fb' : '#e0f2ed') +
      rep(rows, (j) =>
        rep(cols, (k) =>
          transverse(x + (w * (k + 0.5)) / cols, y + (h * (j + 0.5)) / rows, out, '#7da6a5', 5)
        )
      )
    )
  }

  // A wave drawn against distance, sampled at 32 points per period.
  const sinSpace = (x, y, w, a, lambda, c = teal, phi = 0) =>
    curve(
      (v) => [x + v, y - a * Math.sin((2 * Math.PI * v) / lambda + phi)],
      0,
      w,
      c,
      2.6,
      Math.ceil((32 * w) / lambda)
    )
  function emitter(x, y, shade = 'clay') {
    return (
      panel(x - 49, y - 16, 32, 32, 'slate') +
      panel(x - 43, y - 21, 5, 42, 'slate') +
      rep(3, (j) => panel(x - 29 + 5 * j, y - 21, 5, 42, 'ochre')) +
      panel(x - 14, y - 13, 14, 26, shade) +
      crisp(r(x - 3, y - 7, 3, 14, white) + r(x - 36, y - 8, 5, 5, mint))
    )
  }
  function photon(x, y, c = 'ochre', a = 1) {
    return g(
      x,
      y,
      tile(
        -8,
        -8,
        ['...0...', '...1...', '..121..', '0123210', '..121..', '...1...', '...0...'],
        pal(c).slice(1),
        2.25
      ),
      0,
      a
    )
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

  // P10 · Electric potential, constraints and deflection
  {
    function across(i) {
      const reverse = i === 2,
        q = i ? -1 : 1,
        a = reverse ? 259 : 101,
        b = reverse ? 101 : 259
      let art = rep(5, (j) => {
        const x = 22 + j * 79
        return dash(x, 40, x, 141, light) + t(x, 24, `${6 - 2 * j} V`, gray)
      })
      art += vec(42, 61, 318, 61, 'E', 180, 50, teal) + arrow(a, 105, b, 105, ink, 2.4, 8, '6 4')
      art += charge(a, 105, q, 12) + dot(b, 105, 4, ink) + t(a, 139, '起点', ink) + t(b, 139, '终点')
      art += caption(180, 91, q > 0 ? '+1 μC' : '−1 μC', q > 0 ? brick : blue)
      const from = q * (reverse ? 0 : 4),
        to = q * (reverse ? 4 : 0)
      art +=
        meterFace(reverse ? 273 : 87, 176, `${sign(from)} μJ`) +
        meterFace(reverse ? 87 : 273, 176, `${sign(to)} μJ`)
      art +=
        arrow(a === 101 ? 135 : 225, 176, a === 101 ? 225 : 135, 176, q > 0 ? brick : blue, 2.2) +
        t(180, 165, '电势能')
      return art
    }
    fieldFigure(
      'P10-1',
      '先看两个位置的电势，再看电荷正负',
      tex`等势面用竖虚线表示。沿电场从 $4\ \mathrm V$ 移到零电势处，$+1\ \mu\mathrm C$ 电荷的电势能从 $4\ \mu\mathrm J$ 降为零，电场力做正功。`,
      across,
      [
        ['正电荷顺场'],
        [
          '负电荷顺场',
          tex`同样的两个位置，$-1\ \mu\mathrm C$ 电荷的电势能从 $-4\ \mu\mathrm J$ 升到零。由 $W=E_{p,\text{初}}-E_{p,\text{末}}$，电场力做负功。`,
        ],
        [
          '负电荷逆场',
          tex`负电荷改从零电势处移向 $4\ \mathrm V$。电势能从零降为 $-4\ \mu\mathrm J$，电场力做 $+4\ \mu\mathrm J$ 的功。`,
        ],
      ],
      205
    )
    workFigure(
      'P10-1_0',
      '负试探电荷从 A 沿一条电场线移动到很近的 B。虚箭头仅标位移方向。',
      (i) => {
        let art = arrow(21, 88, 339, 88, teal, 2.4) + label(304, 69, '电场线', teal)
        art += charge(96, 88, -1, 13) + dot(259, 88, 4, ink) + t(96, 65, 'A') + t(259, 65, 'B')
        art += arrow(96, 115, 259, 115, gray, 2.1, 8, '6 4')
        if (!i) art += caption(180, 164, '负电荷沿场线向右移动', gray)
        if (i) art += t(96, 32, '电势较高', brick) + t(259, 32, '电势较低', blue)
        if (i === 1) art += caption(180, 164, '电势从 A 到 B 降低', teal)
        if (i === 2)
          art +=
            arrow(79, 88, 29, 88, brick, 2.8) +
            label(49, 74, 'F', brick) +
            caption(96, 161, '电势能较低', blue) +
            caption(259, 161, '电势能较高', brick)
        return art
      },
      [
        ['比较电势', '沿电场线的箭头走，电势降低。这个结论取决于电场本身，与放入的电荷正负无关。'],
        [
          '再看电荷',
          tex`负电荷受力与位移相反，电场力做负功，电势能增加。也可用 $E_p=q\varphi$ 核对，负数乘上更小的数，结果反而更大。`,
        ],
      ],
      187
    )
    workFigure(
      'P10-1_1',
      '电荷从 A 移到 B。纵轴表示电势，横向只区分起终点。',
      (i) => {
        const x = 102,
          u = 254,
          y = 112,
          k = 14
        let art = axis(49, y, 318, 16, '', '', 177, 40) + t(23, 21, 'φ/V', gray, 13)
        art += rep(9, (j) => {
          const v = j - 3,
            b = y - v * k
          return l(45, b, 52, b, gray, 1.2) + ([-3, 0, 5].includes(v) ? t(28, b + 5, sign(v), ink, 13) : '')
        })
        art += dash(51, y + 3 * k, x, y + 3 * k, blue) + dash(51, y - 5 * k, u, y - 5 * k, brick)
        art +=
          dot(x, y + 3 * k, 5, blue) +
          dot(u, y - 5 * k, 5, brick) +
          t(x, y + 3 * k + 22, 'A') +
          t(u, y - 5 * k - 12, 'B')
        art +=
          arrow(x + 9, y + 3 * k - 6, u - 9, y - 5 * k + 6, ink, 2.1, 8, '5 5') + charge(178, 100, -1, 11)
        art += label(153, 71, '−2 μC', blue)
        if (i) art += dim(293, 42, 293, 154, ink) + label(295, 102, '8 V')
        if (i === 1) art += caption(230, 187, '起点减终点为 −8 V', teal)
        if (i === 2) art += meterFace(228, 181, 'W = +16 μJ', 114)
        return art
      },
      [
        [
          '先做减法',
          tex`从 A 到 B，$U_{AB}=\varphi_A-\varphi_B=(-3-5)\ \mathrm V=-8\ \mathrm V$。图上竖直间距为 8 V，方向决定符号。`,
        ],
        [
          '再乘电荷量',
          tex`$W_{AB}=qU_{AB}$，两个负号相消，得 $+16\ \mu\mathrm J$。负电荷到达高电势处，电势能反而减小。`,
        ],
      ],
      208
    )
    workFigure(
      'P10-1_2',
      '匀强电场平行于三角形平面，AB、AC 垂直。三点间距离按同一比例绘制。',
      (i) => {
        const x = 97,
          y = 166,
          k = 31
        let art =
          p(`M${x} ${y}h${3 * k}l${-3 * k} ${-4 * k}Z`, gray, 1.7) + p(`M${x} ${y - 12}h12v12`, gray, 1.5)
        art += rep(3, (j) => dot(x + [0, 3, 0][j] * k, y - [0, 0, 4][j] * k, 4, ink))
        art += t(x - 11, y + 20, 'A 10 V') + t(x + 3 * k + 38, y + 6, 'B 1 V') + t(x, 24, 'C −6 V')
        art += dim(58, y - 4 * k, 58, y, gray) + label(36, 107, '4 cm')
        if (!i) art += brace(x, 193, x + 3 * k, '3 cm')
        else {
          art += arrow(x, y, x + 3 * k, y, blue, 2.7) + arrow(x, y, x, y - 4 * k, teal, 2.7)
          art += label(251, 71, '沿 AB 为 300 V/m', blue) + label(251, 97, '沿 AC 为 400 V/m', teal)
          if (i === 2)
            art +=
              dash(x, y - 4 * k, x + 3 * k, y - 4 * k) +
              dash(x + 3 * k, y - 4 * k, x + 3 * k, y) +
              arrow(x, y, x + 3 * k, y - 4 * k, brick, 2.7) +
              caption(252, 127, '合场 500 V/m', brick)
        }
        return art
      },
      [
        [
          '拆成两轴',
          tex`沿 AB 的电势降为 $9\ \mathrm V$，除以 $0.03\ \mathrm m$ 得 $300\ \mathrm{V/m}$。沿 AC 的电势降为 $16\ \mathrm V$，除以 $0.04\ \mathrm m$ 得 $400\ \mathrm{V/m}$。`,
        ],
        [
          '合成分量',
          tex`两场强分量分别沿 AB、AC，互相垂直。对角线长代表合场强大小 $\sqrt{300^2+400^2}=500\ \mathrm{V/m}$。`,
        ],
      ],
      225
    )
    workFigure(
      'P10-1_3',
      '横轴是位置，纵轴是电势。正粒子从原点向右，沿途只受电场力。',
      (i) => {
        const X = (x) => 46 + 43 * x,
          Y = (v) => 166 - 10 * v
        let art =
          grid(46, 36, 258, 130, 43, 10) +
          axis(X(0), Y(0), 319, 13, '', '', 174, 35) +
          t(21, 18, 'φ/V', gray, 13) +
          t(337, 164, 'x/cm', gray, 13)
        art += p(`M46 ${Y(4)}L${X(2)} ${Y(1)}L${X(6)} ${Y(13)}`, teal, 2.6)
        for (const [j, k] of [
          [0, 4],
          [2, 1],
          [6, 13],
        ]) {
          art += dot(X(j), Y(k), 3.6, ink) + t(30, Y(k) + 4, k, ink, 13) + t(X(j), 189, j, ink, 13)
        }
        if (!i)
          art +=
            charge(78, 71, 1, 9) + arrow(93, 71, 143, 71, brick, 2.5) + label(137, 47, '初动能 12 μJ', brick)
        if (i === 1)
          art +=
            dash(X(2), Y(1), X(2), Y(7), brick) +
            label(125, 82, '最低电势', brick) +
            tag(152, 37, '最大动能 18 μJ', teal)
        if (i === 2)
          art +=
            dash(46, Y(10), X(5), Y(10), brick, 1.8) +
            dash(X(5), Y(10), X(5), Y(0), brick, 1.8) +
            dot(X(5), Y(10), 5, brick) +
            t(29, Y(10) + 5, '10', brick, 13) +
            t(X(5), 189, '5', brick) +
            tag(141, 49, '折返 · 动能为零', brick)
        return art
      },
      [
        [
          '先找动能峰值',
          tex`总能量为 $(12+2\times4)\ \mu\mathrm J=20\ \mu\mathrm J$。正粒子在 $x=2\ \mathrm{cm}$ 处电势能最小，此处动能为 $18\ \mu\mathrm J$。`,
        ],
        [
          '求第一次折返',
          tex`动能为零时，电势为 $10\ \mathrm V$。第二段电势每厘米升高 $3\ \mathrm V$，从谷底再走 $3\ \mathrm{cm}$ 就到 $x=5\ \mathrm{cm}$。更右边的图线只代表场。`,
        ],
      ],
      207
    )
    workFigure(
      'P10-1_4',
      '从 M 到 N 的两次动能读数，蓝色量尺表示动能。',
      (i) => {
        let art = caption(180, 23, '只受静电力 · q = −5 μC', blue)
        art += rep(2, (j) => {
          const y = 60 + 73 * j
          return (
            caption(28, y + 5, j ? 'N' : 'M') +
            panel(49, y - 13, j ? 216 : 144, 25, 'azure') +
            t(j ? 307 : 235, y + 5, j ? '45 μJ' : '30 μJ', blue) +
            t(74, y + 34, !j ? '2 V' : i === 2 ? '5 V' : '？ V', j ? teal : ink)
          )
        })
        if (i)
          art +=
            dash(193, 75, 193, 109, gray) + dim(193, 107, 265, 107, teal) + label(229, 101, '+15 μJ', teal)
        if (i === 2) art += tag(180, 182, '电势增加 3 V', brick)
        return art
      },
      [
        ['看动能差', tex`动能增加 $15\ \mu\mathrm J$。只有静电力做功，所以 $W_{MN}=+15\ \mu\mathrm J$。`],
        [
          '还原电势',
          tex`$U_{MN}=W_{MN}/q=-3\ \mathrm V$，即 $\varphi_M-\varphi_N=-3\ \mathrm V$。所以 N 点电势为 $5\ \mathrm V$。`,
        ],
      ],
      200
    )
  }

  {
    // The separation is always measured between the inner faces. A detached
    // source has an explicit open switch, independent of the plate spacing.
    function cap(x, y, w, h, on, n = 0, payload = '') {
      const top = y - h / 2,
        bottom = y + h / 2,
        u = x - 28
      let art =
        payload +
        p(
          `M${u} ${y - 5}V${top - 6}H${u + 5}M${x - 6} ${top - 6}H${x}M${u} ${y + 5}V${bottom + 6}H${x}`,
          ink,
          2
        )
      art += l(u - 11, y - 5, u + 11, y - 5, ink, 2.4) + l(u - 6, y + 5, u + 6, y + 5, ink, 3.5)
      art +=
        l(u + 5, top - 6, x - 6, top - (on ? 6 : 18), ink, 1.9) +
        bulb(u + 5, top - 6, 2.4, ink) +
        bulb(x - 6, top - 6, 2.4, ink)
      art += electrode(x, top - 13, w, n ? 1 : 0, !!n, n) + electrode(x, bottom, w, n ? -1 : 0, !!n, n)
      return art
    }
    function lines(x, y, w, h, n) {
      return rep(n, (j) =>
        arrow(x + ((j + 0.5) * w) / n, y - h / 2 + 6, x + ((j + 0.5) * w) / n, y + h / 2 - 6, teal, 1.8)
      )
    }
    function comparison(i) {
      const h = i ? 82 : 41,
        n = i === 1 ? 4 : 8
      let art = cap(85, 109, 206, h, i !== 2, n, lines(85, 109, 206, h, n))
      art += dim(311, 109 - h / 2, 311, 109 + h / 2, gray) + label(330, 114, i ? '2d' : 'd')
      art += caption(180, 27, ['恒压充电', '保持接通后增距', '先断开再增距'][i])
      art +=
        t(67, 190, i === 2 ? '2U' : 'U', blue) +
        t(180, 190, i === 1 ? 'Q / 2' : 'Q', brick) +
        t(293, 190, i === 1 ? 'E / 2' : 'E', teal)
      art += t(67, 211, '电压', gray) + t(180, 211, '电荷量', gray) + t(293, 211, '场强', gray)
      return art
    }
    fieldFigure(
      'P10-2',
      '同样把板距加倍，先看开关',
      tex`初态是空气平行板，忽略边缘效应。用 $U,Q,E$ 记下电压、极板电荷量的大小和场强。下面两种操作都从这个初态出发。`,
      comparison,
      [
        ['同一初态'],
        ['保持接通', tex`电源锁定电压。$d$ 加倍，电容减半，$Q'=C'U=Q/2$。由 $E'=U/(2d)$ 知场强也减半。`],
        [
          '先断开',
          tex`断开后极板电荷量保持不变。电容减半，$U'=Q/C'=2U$。电压与板距同步加倍，所以场强不变。符号疏密只表示相对大小。`,
        ],
      ],
      226
    )
    workFigure(
      'P10-2_0',
      '两种板距，均接着同一个恒压源。正对面积保持不变。',
      (i) => {
        let art = split(179, 12, 179)
        for (let j = 0; j < 2; j++) {
          const x = 49 + 174 * j,
            h = 42 + 42 * j
          art += cap(x, 105, 94, h, true, i ? 6 - 3 * j : 0, i === 2 ? lines(x, 105, 94, h, 6 - 3 * j) : '')
          art += t(x + 47, 24, j ? '板距 2d' : '板距 d')
          art += label(x + 47, 110, 'U')
          if (i === 1) art += t(x + 47, 190, j ? 'C / 2，Q / 2' : 'C，Q', brick)
          if (i === 2) art += t(x + 47, 190, j ? '场强 E / 2' : '场强 E', teal)
        }
        return art
      },
      [
        ['电荷量', tex`恒压源使 $U$ 保持不变。板距增至原来的 2 倍，$C$ 减半。由 $Q=CU$，极板带电量也减半。`],
        [
          '再看场强',
          tex`忽略边缘效应，$E=U/d$。同样电势降分布在两倍距离内，场强减半。箭头疏密表示相对场强。`,
        ],
      ],
      208
    )
    workFigure(
      'P10-2_1',
      '电容器充到十二伏后断开。在保持绝缘的条件下插入电介质。',
      (i) => {
        let art = cap(
          89,
          99,
          148,
          66,
          false,
          i ? 6 : 0,
          i ? panel(90, 67, 146, 64, 'iris') + label(163, 105, '电介质', plum) : ''
        )
        if (!i)
          art +=
            panel(265, 68, 75, 62, 'iris') +
            label(302, 104, '电介质', plum) +
            arrow(264, 99, 219, 99, plum, 2.4)
        art += caption(161, 29, i ? '插入后 18 μF' : '起初 6 μF')
        art += t(32, 72, '断开', gray)
        if (!i) art += t(181, 178, '充电时 12 V · 插入后 18 μF', gray)
        else art += meterFace(135, 178, '72 μC', 90) + t(261, 183, i === 1 ? '电荷量不变' : '电压 4 V', teal)
        return art
      },
      [
        [
          '看开关',
          tex`断开后没有外电路供电子进出。每个极板的电荷量绝对值保持 $Q=6\times12=72\ \mu\mathrm C$。`,
        ],
        [
          '算电压',
          tex`介质使电容从 $6\ \mu\mathrm F$ 增至 $18\ \mu\mathrm F$。新电压为 $Q/C'=72/18=4\ \mathrm V$，降到原来的三分之一。`,
        ],
      ],
      205
    )
    workFigure(
      'P10-2_2',
      '相同油滴位于水平极板之间，两次电压相同。图中只标板距，不指定极性。',
      (i) => {
        let art = split(180, 16, 188)
        for (let j = 0; j < 2; j++) {
          const x = 90 + 180 * j,
            y = 114,
            h = j ? 130 : 104
          art += t(x, 23, j ? '增距后 1.25d' : '静止时 d')
          art +=
            electrode(x - 65, y - h / 2 - 13, 130, 0, false) + electrode(x - 65, y + h / 2, 130, 0, false)
          art += ball(x, y, 8, 'ochre')
          if (!i) art += label(x, y + 31, '油滴')
          else {
            art +=
              arrow(x, y, x, y - 40 + 8 * j, blue, 2.4) +
              arrow(x, y, x, y + 40, brick, 2.4) +
              dot(x, y, 3.4, ink)
            art += label(x + 37, y - 21, j ? '0.8mg' : 'mg', blue) + label(x + 28, y + 29, 'mg', brick)
          }
          if (i === 2) art += caption(x, 214, j ? '向下 2 m/s²' : '合力为零', teal)
        }
        return art
      },
      [
        ['比较两力', tex`初态电场力向上，与重力平衡。电压不变，板距乘 1.25，场强和电场力都乘 $1/1.25=0.8$。`],
        ['求加速度', tex`重力不变，合力变为向下的 $0.2mg$，加速度大小为 $0.2g=2\ \mathrm{m/s^2}$。`],
      ],
      229
    )
    workFigure(
      'P10-2_3',
      '恒压源、可断开的开关和空气平行板。起初板距为三毫米。',
      (i) => {
        const h = i >= 2 ? 80 : 40,
          n = i === 3 ? 4 : 8
        let art = cap(65, 105, 174, h, i === 0 || i === 3, i ? n : 0, i >= 2 ? lines(65, 105, 174, h, n) : '')
        art += caption(150, 30, ['接通充电', '断开电源', '保持断开增距', '按原极性重接'][i])
        art += dim(251, 105 - h / 2, 251, 105 + h / 2) + label(294, 111, i >= 2 ? '6 mm' : '3 mm')
        art += t(149, 48, i < 2 ? '4 μF' : '2 μF', ink)
        if (i >= 2) art += label(152, 110, i === 2 ? '4 000 V/m' : '2 000 V/m', teal)
        art += meterFace(93, 192, i === 2 ? '24 V' : '12 V')
        art += t(235, 197, ['随后断开', 'Q = 48 μC', 'Q = 48 μC', 'Q = 24 μC'][i], i ? brick : gray)
        return art
      },
      [
        [
          '电源刚断开',
          tex`断开前后几何条件没有改变。初始正极板电荷量为 $4\ \mu\mathrm F\times12\ \mathrm V=48\ \mu\mathrm C$。`,
        ],
        [
          '断开后增距',
          tex`电容减至 $2\ \mu\mathrm F$，电荷量不变，电压升到 24 V。用 $24/0.006$ 得场强 $4000\ \mathrm{V/m}$。`,
        ],
        [
          '重接电源',
          tex`电压回到 12 V，电容仍为 $2\ \mu\mathrm F$。正极板电荷量变为 $24\ \mu\mathrm C$，比重接前少 $24\ \mu\mathrm C$。`,
        ],
      ],
      218
    )
    workFigure(
      'P10-2_4',
      '传感器俯视图。矩形表示两块极板的投影，阴影表示重叠部分。两板距离和电压不变。',
      (i) => {
        let art = split(180, 12, 182)
        for (let j = 0; j < 2; j++) {
          const x = 22 + 180 * j,
            dx = 40 * j
          art += caption(x + 68, 23, j ? '平移后' : '起初')
          art +=
            panel(x, 58, 100, 60, 'azure') +
            tint(0.62, panel(x + dx, 58, 100, 60, 'ochre')) +
            r(x + dx, 58, 100 - dx, 60, '#78ceb9b8')
          art +=
            dash(x + dx, 50, x + dx, 125, teal) +
            dash(x + 100, 50, x + 100, 125, teal) +
            label(x + 50 + dx / 2, 93, j ? '12 cm²' : '20 cm²', ink)
          if (j) art += arrow(x + 60, 44, x + 100, 44, brick, 2.4)
          art += t(x + 68, 148, j ? (i ? '48 pF' : '待测') : '80 pF', blue)
          art += i === 2 ? caption(x + 68, 179, j ? '240 pC' : '400 pC', brick) : t(x + 68, 179, '5 V', gray)
        }
        if (i === 2) art += caption(180, 208, '正极板电荷量减少 160 pC', teal)
        return art
      },
      [
        ['算重叠比例', tex`其他条件不变，电容与正对面积成正比。新电容为 $80\times12/20=48\ \mathrm{pF}$。`],
        [
          '看电荷变化',
          tex`两次都接在 $5\ \mathrm V$ 电源上。电荷量由 $400\ \mathrm{pC}$ 降到 $240\ \mathrm{pC}$，相减得 $160\ \mathrm{pC}$。`,
        ],
      ],
      225
    )
  }

  {
    // yOffset is positive upward. Free motion starts at the board's end
    // with the parabola's tangent, not its average slope.
    const heightAt = (u, l, offset) => (u <= l ? offset * (u / l) ** 2 : offset * (1 + 2 * (u / l - 1)))
    function arcBeam(x, y, l, d, offset, c = brick) {
      return (
        curve((u) => [x + u, y - heightAt(u, l, offset)], 0, l, c, 2.6) +
        (d ? lSegment(x, y, l, d, offset, c) : '')
      )
    }
    const lSegment = (x, y, w, d, h, c) => l(x + w, y - h, x + w + d, y - heightAt(w + d, w, h), c, 2.6)
    const plates = (x, y, w, gap, q = 0) =>
      electrode(x, y - gap / 2 - 13, w, q, !!q) + electrode(x, y + gap / 2, w, -q, !!q)
    function flight(i) {
      const sign = i === 1 ? 1 : i === 2 ? -1 : 0,
        h = 12 * sign,
        x = 72,
        y = 108,
        w = 144,
        d = 108
      let art = beamGun(47, y, 'clay') + arrow(47, y, x, y, brick, 2.5) + plates(x, y, w, 96, -sign)
      art +=
        panel(x + w + d, 34, 10, 146, 'slate') + dash(x, y, x + w + d, y, gray, 1.5) + arcBeam(x, y, w, d, h)
      art += charge(x, y, 1, 8) + dot(x + w + d, y - 2.5 * h, 4.6, brick) + dot(x + w, y - h, 3, brick)
      art += caption(147, 26, '板间 · 12 cm') + t(272, 26, '无场 · 9 cm', gray, 13)
      if (sign)
        art += arrow(115, y - 11 * sign, 115, y - 39 * sign, teal, 2.4) + label(133, y - 29 * sign, 'F', teal)
      art += t(
        180,
        202,
        ['未偏转', '出板上移 1 cm，屏上上移 2.5 cm', '出板下移 1 cm，屏上下移 2.5 cm'][i],
        teal
      )
      return art
    }
    fieldFigure(
      'P10-3',
      '出板时的速度决定屏上落点',
      '正粒子从中线水平射入。两板等电势时没有偏转电场，忽略其他力，粒子沿直线匀速飞向屏幕。',
      flight,
      [
        ['等电势'],
        [
          '下正上负',
          '匀强电场向上，正粒子在板间走抛物线。板外没有电场，粒子沿出口切线继续直行。图中出板已上移 1 cm，飞到屏幕又上移 1.5 cm。',
        ],
        ['交换极性', '仅互换两板极性，电场力大小不变、方向反转。横向运动不变，落点关于中线对称。'],
      ],
      217
    )
    workFigure(
      'P10-3_0',
      '甲乙带等量正电，质量不同，从静止通过同一加速电压。',
      (i) => {
        let art = rep(2, (j) => {
          const y = 62 + j * 82
          return (
            t(41, y + 6, j ? '乙' : '甲') +
            charge(83, y, 1, 13) +
            arrow(103, y, 247, y, teal, 2.2, 8, '5 4') +
            t(177, y - 12, 'U', gray) +
            (i === 0
              ? t(293, y + 6, '到达')
              : i === 1
                ? meterFace(293, y, 'W = qU', 91)
                : panel(253, y - 12, 83, 24, 'jade') + label(294, y + 5, 'qU'))
          )
        })
        art +=
          i === 2 ? caption(180, 194, '获得相同动能', teal) : caption(180, 194, '虚箭头只表示加速过程', gray)
        return art
      },
      [
        [
          '电场力做功',
          tex`两粒子都从高电势处运动到低电势处，电荷量相同，经历相同电势降，电场力对每个都做功 $qU$。`,
        ],
        [
          '用动能定理',
          tex`从静止开始，末动能等于 $qU$。质量不同，所以速率 $\sqrt{2qU/m}$ 和动量大小 $\sqrt{2mqU}$ 都不同。`,
        ],
      ],
      209
    )
    workFigure(
      'P10-3_1',
      '水平入射，竖直加速度只给出大小。图中任选向下为偏转方向，竖直偏移放大。',
      (i) => {
        const x = 78,
          y = 95,
          w = 213
        let art = plates(x, y, w, 103) + arrow(15, y, x, y, ink, 2.4) + dash(x, y, x + w + 34, y)
        art += label(49, 78, '2 000 m/s') + brace(x, 174, x + w, '8 cm')
        if (i === 0) art += caption(183, 119, '竖直加速度已知', gray)
        if (i === 1)
          art +=
            rep(5, (j) => dot(x + (j * w) / 4, y, 4, blue)) +
            caption(184, 127, '水平等时间投影', blue) +
            t(180, 22, '板内用时 40 μs', teal)
        if (i === 2)
          art +=
            arcBeam(x, y, w, 0, -34) +
            rep(5, (j) => dot(x + (j * w) / 4, y + 34 * (j / 4) ** 2, 4, brick)) +
            dim(306, y, 306, y + 34, brick) +
            label(329, 118, '4 mm', brick) +
            t(180, 22, '偏移量已放大', gray)
        return art
      },
      [
        [
          '水平求时间',
          tex`水平速度恒定，用板长除以水平速度，$t=0.08/2000=4.0\times10^{-5}\ \mathrm s$。等时间内，水平方向移动相同距离。`,
        ],
        [
          '竖直求偏移',
          tex`竖直初速度为零，$|y|=at^2/2=0.004\ \mathrm m=4\ \mathrm{mm}$。红点对应相等时间间隔，竖直方向放大。`,
        ],
      ],
      211
    )
    workFigure(
      'P10-3_2',
      '正粒子从中线水平射入，恰好擦过某个出口板端。图中只计板间电场。',
      (i) => {
        const x = 76,
          y = 107,
          w = 224,
          h = 56
        let art =
          plates(x, y, w, h) + beamGun(47, y, 'clay') + arrow(48, y, x, y, brick, 2.4) + charge(x, y, 1, 6.9)
        art += dash(x + 8, y, x + w + 10, y) + brace(x, 170, x + w, '8 cm') + t(111, 26, '加速电压 200 V')
        if (!i) art += dim(315, y - h / 2, 315, y + h / 2) + label(337, y + 5, '2 cm')
        if (i)
          art +=
            arcBeam(x, y, w, 0, h / 2) +
            dot(x + w, y - h / 2, 4.8, brick) +
            dim(314, y - h / 2, 314, y, brick) +
            label(336, 99, '1 cm', brick) +
            t(270, 51, '恰好擦边', brick)
        if (i === 2) art += meterFace(244, 22, '偏转 25 V', 110)
        return art
      },
      [
        [
          '临界偏移',
          tex`从中线进入，沿哪个方向擦边都只需偏移 $d/2=1\ \mathrm{cm}$。水平用时为 $L/v_0$，且 $v_0^2=2qU_0/m$。`,
        ],
        [
          '消去比荷',
          tex`偏移量 $UL^2/(4dU_0)=d/2$，得 $U=2U_0(d/L)^2=25\ \mathrm V$。只求大小，图中以擦过上板为例。`,
        ],
      ],
      205
    )
    workFigure(
      'P10-3_3',
      '正离子经二百五十伏加速，从中线进入板间，屏在出口右方十五厘米处。上板电势较低。',
      (i) => {
        const x = 29,
          y = 106,
          w = 120,
          d = 180,
          h = 6
        let art =
          plates(x, y, w, 48, -1) +
          panel(x + w + d, 34, 10, 142, 'slate') +
          dash(x, y, x + w + d, y, gray, 1.5)
        art += charge(x, y, 1, 7.5) + arrow(8, y, x - 7, y, brick, 2) + t(88, 52, '上板低 20 V', blue)
        art +=
          t(88, 170, '板距 4 cm', gray) +
          brace(x, 189, x + w, '10 cm') +
          brace(x + w, 189, x + w + d, '15 cm')
        if (!i) art += t(245, 61, '板外无场', gray)
        else art += arcBeam(x, y, w, i >= 2 ? d : 0, h) + dot(x + w, y - h, 3.5, brick)
        if (i === 1) art += t(239, 88, '上移 0.5 cm', brick) + t(239, 136, '距上板 1.5 cm', teal)
        if (i >= 2)
          art +=
            dash(x + w, y - h, 308, y - h, gray) +
            dim(315, y - 4 * h, 315, y, brick) +
            label(286, 78, '2 cm', brick) +
            dot(329, 82, 4, brick)
        if (i === 2) art += t(232, 144, '切线斜率 0.10', teal)
        if (i === 3)
          art +=
            rep(6, (j) => {
              const u = 40 + j * 48
              return dot(x + u, y - heightAt(u, w, h), 3.4, blue)
            }) + t(238, 143, '更换离子 · 轨迹重合', blue)
        return art
      },
      [
        [
          '会不会撞板',
          tex`正离子向上偏，出口偏移 $y=UL^2/(4dU_0)=0.5\ \mathrm{cm}$。小于半板距 $2\ \mathrm{cm}$，可以出板。`,
        ],
        [
          '沿切线到屏',
          tex`出口斜率为 $2y/L=0.10$。板外再上移 $15\times0.10=1.5\ \mathrm{cm}$，总计上移 $2.0\ \mathrm{cm}$。`,
        ],
        [
          '换正离子',
          tex`静止出发、同电压加速时，偏转公式中的比荷约掉。屏上落点不变。蓝点只标第二种离子经过的位置，没有标记时间。`,
        ],
      ],
      222
    )
    workFigure(
      'P10-3_4',
      '电子经加速后平行于偏转极板入射。偏转区与无场区的水平长度保持不变。',
      (i) => {
        const x = 85,
          y = 115,
          w = 125,
          d = 101,
          h = 14
        let art = beamGun(51, y, 'azure') + arrow(51, y, x, y, blue, 2.4) + charge(x, y, -1, 7)
        art += plates(x, y, w, 100, 1) + panel(x + w + d, 31, 9, 170, 'slate')
        art +=
          t(47, 65, i ? '2U₀' : 'U₀', blue) +
          caption(149, 35, i ? '2U' : 'U', brick) +
          t(264, 35, '无场', gray)
        art += dash(x, y, x + w + d, y)
        if (!i) art += arcBeam(x, y, w, d, h, gray) + t(182, 207, '初始轨迹示意 · 两电压将同时加倍', gray)
        if (i === 1)
          art +=
            arrow(94, y, 200, y, blue, 2.6) +
            label(148, y - 14, '√2 v₀', blue) +
            label(151, 152, '加速度加倍', brick)
        if (i === 2) {
          art += arcBeam(x, y, w, d, h, blue) + dot(x + w + d, y - heightAt(w + d, w, h), 4, blue)
          art +=
            rep(6, (j) => dot(x + 40 * j, y - heightAt(40 * j, w, h), 3.1, gray)) +
            rep(4, (j) =>
              o(x + 40 * Math.SQRT2 * j, y - heightAt(40 * Math.SQRT2 * j, w, h), 4.5, 'none', brick, 2)
            )
          art += t(181, 207, '等时间打点 · 初态实心，调压后空心', gray, 13)
        }
        return art
      },
      [
        [
          '比较飞行时间',
          tex`加速电压加倍，水平速度乘 $\sqrt2$，两段飞行时间均变为原来的 $1/\sqrt2$。偏转电压也加倍，竖直加速度加倍。`,
        ],
        [
          '核对落点',
          tex`板内偏移正比于 $at_1^2$，板外新增偏移正比于 $at_1t_2$，都不变。图示两次轨迹重合，调压后相同时间的水平间隔增大。`,
        ],
      ],
      222
    )
  }

  // P11 · Current and electrical instruments
  {
    function copper(x, y, w, d) {
      return (
        panel(x, y - d / 2, w, d, 'sand') +
        crisp(r(x + 4, y - d / 2 + 3, w - 8, 2, peach) + r(x + 4, y + d / 2 - 5, w - 8, 2, brick)) +
        ellipse(x + w, y, d * 0.19, d / 2, peach, brick, 1.5) +
        ellipse(x + w, y, d * 0.11, d * 0.4, warm, rust, 1)
      )
    }
    function carriers(i) {
      const h = i === 2 ? 68 : 34,
        len = i === 1 ? 136 : 68,
        x = 154,
        y = 115
      let art =
        panel(45, y - h / 2 - 3, 277, h + 6, 'sand') +
        r(48, y - h / 2, 271, h, ivory) +
        r(x, y - h / 2, len, h, ice)
      art +=
        dash(x, y - h / 2 - 9, x, y + h / 2 + 9, teal, 2.4) +
        dash(x + len, y - h / 2 - 3, x + len, y + h / 2 + 5, gray)
      art += brace(x, 164, x + len, i === 1 ? '2v Δt' : 'v Δt', blue)
      art += rep(i === 1 ? 4 : 2, (j) =>
        rep(i === 2 ? 4 : 1, (k) => charge(x + 17 + j * 34, y + (i === 2 ? k * 16 - 24 : 0), -1, 6.5))
      )
      art += arrow(101, 66, 49, 66, blue, 2.4) + t(74, 50, '电子', blue)
      art += arrow(239, 49, 299, 49, brick, 2.4) + t(265, 34, '电流', brick)
      art += o(89, y, h / 2, ice, teal, 1.8) + label(89, y + 6, i === 2 ? '4S' : 'S', teal)
      art += caption(180, 207, ['扫过体积 S v Δt', '时间加倍 · 体积加倍', '直径加倍 · 体积为四倍'][i])
      return art
    }
    fieldFigure(
      'P11-1',
      '截面在一段时间内通过多少电荷',
      tex`理想模型中电子以定向速率 $v$ 向左漂移。看绿色虚线截面，在 $\Delta t$ 内能通过的电子原来分布在右侧长度 $v\Delta t$ 内。圆形插图示截面，符号只示移动方向。`,
      carriers,
      [
        ['看一段时间'],
        [
          '观察两倍时间',
          tex`数密度为 $n$ 时，电子数为 $nSv\Delta t$。时间加倍，通过电荷量也加倍，电流 $I=neSv$ 不变。`,
        ],
        [
          '保持速率增大直径',
          '回到原来的观察时长。直径加倍，圆截面积变为四倍。保持载流子数密度和定向速率不变，通过电流也为原来的四倍。',
        ],
      ],
      222
    )
    workFigure(
      'P11-1_0',
      '电解液中的正、负离子在一秒内沿相反方向通过同一截面。',
      (i) => {
        let art =
          panel(20, 24, 320, 117, 'azure') + r(26, 30, 308, 105, ice) + dash(180, 16, 180, 146, ink, 1.8)
        art +=
          charge(86, 56, 1, 11) +
          charge(274, 111, -1, 11) +
          arrow(102, 56, 252, 56, brick, 2.2) +
          arrow(257, 111, 106, 111, blue, 2.2)
        art += label(288, 61, '+2 C', brick) + label(69, 116, '−3 C', blue)
        if (!i) art += t(180, 175, '同一截面 · 1 s', gray)
        if (i === 1)
          art +=
            arrow(107, 163, 161, 163, brick, 2.6) +
            arrow(107, 187, 188, 187, blue, 2.6) +
            t(218, 168, '2 A', brick) +
            t(218, 192, '3 A', blue)
        if (i === 2) art += arrow(85, 172, 220, 172, teal, 3.2) + caption(263, 177, '5 A', teal)
        return art
      },
      [
        ['先统一方向', '正离子向右贡献 2 A 的向右电流。负离子向左，相当于正电荷向右，贡献 3 A 的向右电流。'],
        [
          '同向相加',
          tex`取向右为正，$I=(2+3)\ \mathrm C/(1\ \mathrm s)=5\ \mathrm A$。不能把两种电荷的正负号当成两股电流的方向。`,
        ],
      ],
      208
    )
    workFigure(
      'P11-1_1',
      '同材料同温度的甲乙圆导线。乙长为甲的三倍，直径为甲的两倍。',
      (i) => {
        let art = copper(57, 60, 74, 15) + copper(57, 137, 222, 30) + t(29, 65, '甲') + t(29, 142, '乙')
        art += t(95, 39, 'L') + t(171, 105, '3L') + t(189, 65, '8 Ω')
        art += o(315, 60, 12, peach, brick, 1.6) + o(315, 137, 24, peach, brick, 1.6)
        if (!i) art += t(315, 35, 'd') + t(315, 99, '2d')
        if (i) art += label(315, 65, 'S') + label(315, 142, '4S')
        if (i === 1) art += t(180, 193, '长度乘 3，截面积乘 4', teal)
        if (i === 2)
          art +=
            rep(3, (j) => l(57 + 74 * j, 157, 57 + 74 * j, 167, brick, 1.4)) +
            caption(180, 194, '乙的电阻为 6 Ω', teal)
        return art
      },
      [
        [
          '面积看平方',
          tex`同材料同温度，电阻率相同。圆截面积 $S=\pi d^2/4$，乙的直径是两倍，面积为四倍。右侧是放大的截面。`,
        ],
        [
          '同时比较两项',
          tex`$R=\rho L/S$。乙每单位长度的电阻只有甲的四分之一，但长度为甲的三倍，故 $R_\text{乙}=8\times3/4=6\ \Omega$。`,
        ],
      ],
      211
    )
    workFigure(
      'P11-1_2',
      '同种金属的两段导线串联，粗段直径是细段的两倍，电流稳恒。',
      (i) => {
        let art = copper(20, 101, 146, 56) + copper(166, 101, 164, 28)
        art += caption(89, 37, '粗段 2d') + caption(254, 37, '细段 d')
        if (!i) art += t(91, 162, '0.15 mm/s', blue) + t(251, 162, '速率待求', gray)
        if (i) art += t(92, 61, '面积 4S', teal) + t(256, 61, '面积 S', teal)
        if (i === 1)
          art +=
            arrow(60, 101, 129, 101, white, 2.6) +
            arrow(211, 101, 280, 101, white, 2.6) +
            caption(180, 168, '稳恒电流 · 两段电流相等', teal)
        if (i === 2)
          art +=
            charge(111, 101, -1, 8) +
            charge(313, 101, -1, 8) +
            arrow(101, 101, 71, 101, white, 2.6) +
            arrow(303, 101, 183, 101, white, 2.6) +
            t(86, 158, '0.15 mm/s', blue) +
            t(258, 158, '0.60 mm/s', blue) +
            caption(180, 192, '箭头比较电子定向速率', gray)
        return art
      },
      [
        [
          '找相同量',
          tex`稳恒时任一截面通过的电流相同，电子数密度也相同。由 $I=neSv$，两段的 $Sv$ 相等。图中任选向右为电流方向。`,
        ],
        [
          '换成速率',
          tex`粗段的面积是细段的四倍，因此细段的电子漂移速率为 $4\times0.15=0.60\ \mathrm{mm/s}$，方向和电流相反。`,
        ],
      ],
      210
    )
    workFigure(
      'P11-1_3',
      '同一金属丝改变接入长度的两组总电阻读数。横轴为长度，纵轴为总电阻。',
      (i) => {
        if (i === 3) {
          return (
            rep(2, (j) => {
              const x = 87 + 183 * j
              return (
                o(x, 102, j ? 55 : 42, peach, brick, 2.1) +
                o(x, 102, 42, 'none', ink, 1.5) +
                dim(x - (j ? 55 : 42), 102, x + (j ? 55 : 42), 102, ink) +
                label(x, 90, j ? '测大' : '真值') +
                t(x, 182, j ? '面积偏大' : '实际截面', j ? brick : ink)
              )
            }) + caption(180, 26, '只比较直径误差 · 已夸大', gray)
          )
        }
        const X = (u) => 56 + 148 * u,
          Y = (v) => 173 - 22 * v
        let art =
          axis(X(0), Y(0), 323, 11, '', '', 178, 49) + t(24, 18, 'R/Ω', ink, 13) + t(332, 194, 'L/m', ink, 13)
        art += grid(X(0), Y(6), 37 * 6, 132, 37, 22)
        if (i) art += l(X(0), Y(0.2), X(1.62), Y(6.68), teal, 2.3)
        for (const [a, b] of [
          [0.5, 2.2],
          [1.5, 6.2],
        ]) {
          art += dash(X(a), Y(b), X(a), Y(0)) + dash(X(0), Y(b), X(a), Y(b)) + dot(X(a), Y(b), 4.8, ink)
          art += t(X(a), 193, a.toFixed(2), ink, 13) + t(33, Y(b) + 5, b, ink, 13)
        }
        if (i === 1)
          art +=
            p(`M${X(0.5)} ${Y(2.2)}H${X(1.5)}V${Y(6.2)}`, brick, 2.3) +
            label(201, 146, '1.00 m', brick) +
            label(312, 86, '4.0 Ω', brick)
        if (i === 2)
          art +=
            dot(X(0), Y(0.2), 4.2, brick) +
            label(31, 167, '0.2', brick) +
            caption(180, 215, '纵截距是附加电阻', teal)
        if (!i) art += t(180, 215, '直径 0.40 mm', gray)
        return art
      },
      [
        [
          '相减去固定量',
          tex`同一根丝的电阻随长度线性变化。斜率 $k=(6.2-2.2)/(1.50-0.50)=4.0\ \mathrm{\Omega/m}$，固定的引线与接触电阻已相消。`,
        ],
        [
          '截距与电阻率',
          tex`截距 $2.2-4\times0.50=0.2\ \Omega$。半径为 $0.20\ \mathrm{mm}$，故 $\rho=kS=5.024\times10^{-7}\ \mathrm{\Omega\cdot m}$。`,
        ],
        [
          '看误差',
          tex`斜率来自长度和电阻，与直径读数无关。若直径测大，算出的 $S=\pi d^2/4$ 偏大，电阻率也偏大。`,
        ],
      ],
      231
    )
    workFigure(
      'P11-1_4',
      '同一段均匀金属丝的电阻从四欧变为九欧。拉长时温度、体积和电阻率保持不变。',
      (i) => {
        const x = 78
        let art = copper(x, 51, 139, 30) + caption(147, 24, '原长 L') + t(266, 56, '4 Ω')
        if (!i)
          art +=
            arrow(x - 3, 121, 21, 121, brick, 2.3) +
            arrow(221, 121, 278, 121, brick, 2.3) +
            label(148, 126, '均匀拉长') +
            caption(180, 178, '拉长后 9 Ω')
        if (i === 1) art += t(180, 118, 'S × L = 体积 V', teal) + t(180, 152, '拉得越长，截面越小', gray)
        if (i === 2)
          art +=
            copper(x, 130, 139 * 1.5, 30 / Math.sqrt(1.5)) +
            t(320, 135, '9 Ω') +
            dash(x + 139, 73, x + 139, 158) +
            brace(x + 139, 162, x + 139 * 1.5, '增加 50%', brick)
        return art
      },
      [
        ['消去面积', tex`体积 $V$ 保持不变，$S=V/L$。代入得到 $R=\rho L^2/V$，电阻与长度平方成正比。`],
        ['分清倍数与增幅', tex`长度比为 $\sqrt{9/4}=1.5$。新长度为原来的 $150\%$，比原来增加 $50\%$。`],
      ],
      201
    )
  }

  {
    function conversion(i) {
      let art =
        dial(76, 62, 1, 1) + caption(76, 110, '表头满偏') + t(228, 49, '表头 50 Ω') + t(228, 74, '满偏 2 mA')
      if (i === 1) {
        art += trace('M30 162H104V130H256V162H330M104 162V194H256V162') + point(104, 162) + point(256, 162)
        art +=
          gauge(180, 130, 'G') +
          res(180, 194, '5 Ω', 61, teal) +
          t(63, 150, '22 mA', teal) +
          t(291, 199, '20 mA', teal)
      } else
        art +=
          trace('M30 162H330') +
          gauge(i === 2 ? 112 : 180, 162, 'G') +
          (i === 2
            ? res(241, 162, '9 950 Ω', 88, brick) + brace(30, 195, 330, '20 V', brick)
            : brace(30, 195, 330, '0.10 V', blue))
      return art + terminal(30, 162) + terminal(330, 162)
    }
    fieldFigure(
      'P11-2',
      '同一只表头，接法决定量程',
      tex`满偏电流 $2\ \mathrm{mA}$，表头内阻 $50\ \Omega$，满偏电压只有 $0.10\ \mathrm V$。改装后表头内部的满偏条件不变。`,
      conversion,
      [
        ['只看表头'],
        [
          '并联分流',
          tex`并联 $5\ \Omega$ 电阻，满偏时它也承受 $0.10\ \mathrm V$，分走 $20\ \mathrm{mA}$。加上表头的 $2\ \mathrm{mA}$，可测到 $22\ \mathrm{mA}$。`,
        ],
        [
          '串联分压',
          tex`串联 $9950\ \Omega$，总电阻变为 $10\ \mathrm{k\Omega}$。满偏时总电压 $0.002\times10000=20\ \mathrm V$，其中表头只分得 $0.10\ \mathrm V$。`,
        ],
      ],
      228
    )
    function parallel(x, y, u, a, b) {
      const mid = (x + u) / 2
      return (
        trace(`M${x} ${y}v-34H${u}v68H${x}Z`) +
        point(x, y) +
        point(u, y) +
        res(mid, y - 34, a) +
        res(mid, y + 34, b)
      )
    }
    workFigure(
      'P11-2_0',
      '两只电阻接在同一对节点之间，回路由图外电源供电。',
      (i) => {
        let art =
          trace('M23 105H74M286 105H337') +
          terminal(23, 105) +
          terminal(337, 105) +
          parallel(74, 105, 286, '6 Ω', '3 Ω')
        if (i === 0) art += t(74, 176, 'A') + t(286, 176, 'B')
        if (i === 1)
          art +=
            dim(74, 34, 286, 34, teal) +
            label(180, 39, 'U', teal) +
            dim(74, 179, 286, 179, teal) +
            label(180, 184, 'U', teal)
        if (i === 2)
          art +=
            arrow(88, 71, 111, 71, blue, 2.6) +
            arrow(88, 139, 134, 139, blue, 2.6) +
            t(251, 56, 'I', blue) +
            t(251, 126, '2I', blue) +
            caption(180, 188, '电流比 1 ∶ 2', teal)
        return art
      },
      [
        ['标出同压', '两条支路的左右端点分别相连，跨的是同一对节点，因此两端电压相同。'],
        [
          '画出电流比',
          tex`取左端电势较高来示意。$I_6/I_3=(U/6)/(U/3)=1/2$。即使把电源正负对调，大小之比也不变。`,
        ],
      ],
      207
    )
    workFigure(
      'P11-2_1',
      '四欧电阻与一个并联组合串联。电源两端保持十二伏。',
      (i) => {
        let art =
          trace('M175 77H34V168H322V77H284') +
          res(102, 77, '4 Ω', 57, i === 2 ? brick : ink) +
          dc(180, 168) +
          t(180, 199, '12 V')
        if (i === 0) art += parallel(175, 77, 284, '6 Ω', '3 Ω')
        else art += trace('M175 77H284') + res(229, 77, '2 Ω', 58, teal)
        if (i === 1)
          art +=
            brace(65, 108, 295, '串联共 6 Ω', teal) +
            arrow(34, 146, 34, 99, blue, 2.4) +
            label(66, 137, '2 A', blue)
        if (i === 2)
          art +=
            brace(54, 111, 150, '8 V', brick) +
            brace(180, 111, 276, '4 V', teal) +
            caption(180, 29, '两段同过 2 A', gray)
        return art
      },
      [
        [
          '先等效',
          tex`并联部分 $R_p=6\times3/(6+3)=2\ \Omega$。再串联 $4\ \Omega$，总电阻为 $6\ \Omega$，干路电流为 $2\ \mathrm A$。`,
        ],
        [
          '再分压',
          tex`$4\ \Omega$ 电阻就在干路中，电压为 $2\times4=8\ \mathrm V$。余下 $4\ \mathrm V$ 落在并联组合两端。`,
        ],
      ],
      216
    )
    workFigure(
      'P11-2_2',
      '表头 G 与待选电阻串联，目标是三伏电压表。表头满偏电流为一毫安。',
      (i) => {
        let art = dial(79, 56, 0.98, 1) + t(240, 42, '满偏 1 mA') + t(240, 69, '表头 100 Ω')
        art +=
          trace('M31 123H329') +
          terminal(31, 123) +
          terminal(329, 123) +
          gauge(103, 123, 'G') +
          res(245, 123, i === 2 ? '2 900 Ω' : 'R', 90, i === 2 ? brick : ink)
        if (!i) art += brace(31, 159, 329, '量程 3 V')
        if (i === 1) art += brace(31, 159, 329, '总电阻 3 000 Ω', teal) + arrow(135, 123, 187, 123, teal, 2.4)
        if (i === 2) art += brace(51, 159, 155, '0.10 V') + brace(188, 159, 302, '2.90 V', brick)
        return art
      },
      [
        [
          '从整体算',
          tex`改装后满偏时电流仍为 $1\ \mathrm{mA}$，总电压为 $3\ \mathrm V$，因此表的总电阻为 $3/0.001=3000\ \Omega$。`,
        ],
        [
          '扣除表头',
          tex`总电阻里已经包含表头。外接电阻应为 $3000-100=2900\ \Omega$，它在满偏时分担 $2.90\ \mathrm V$。`,
        ],
      ],
      200
    )
    workFigure(
      'P11-2_3',
      '表头与分流电阻组成电流表，接入一百一十一欧外电阻和一点二伏理想电源。',
      (i) => {
        let art =
          trace('M84 103H27V184H332V103H221') +
          res(276, 103, '111 Ω', 74) +
          dc(178, 184) +
          t(178, 214, '1.2 V')
        if (i < 2) {
          art += trace('M84 103V67H221V139H84Z') + point(84, 103) + point(221, 103) + gauge(153, 67, 'G')
          art += res(153, 139, i ? '10 Ω' : 'R', 61, i ? blue : ink)
          art += t(147, 22, '90 Ω · 1 mA')
          if (i)
            art +=
              t(275, 53, '满偏 0.09 V', teal) + arrow(90, 139, 115, 139, blue) + t(262, 146, '9 mA', blue)
        } else {
          art += trace('M84 103H221') + res(153, 103, '9 Ω', 63, blue) + caption(155, 72, '整表内阻', blue)
          if (i === 2) art += brace(84, 139, 312, '共 120 Ω', teal)
          if (i === 3)
            art +=
              arrow(27, 150, 27, 112, brick, 2.4) +
              t(70, 50, '10 mA', brick) +
              caption(174, 143, '不能省略内阻', brick)
        }
        return art
      },
      [
        [
          '并联分流',
          tex`满偏电压 $0.001\times90=0.09\ \mathrm V$。量程为 $10\ \mathrm{mA}$，电阻分走 $9\ \mathrm{mA}$，故分流电阻为 $10\ \Omega$。`,
        ],
        [
          '代回整表',
          tex`两支路并联后内阻为 $9\ \Omega$。改装表整体与 $111\ \Omega$ 串联，电路总电阻为 $120\ \Omega$。`,
        ],
        [
          '判断偏差',
          tex`实测电流为 $1.2/120=0.010\ \mathrm A$，表读 $10\ \mathrm{mA}$。把表当作零内阻，计算时分母变小，电流将偏大。`,
        ],
      ],
      231
    )
    workFigure(
      'P11-2_4',
      '电压表满偏时，两端电压为三伏。初次校准把它和六千欧电阻接到九伏电源上。',
      (i) => {
        let art =
          trace('M44 74H316V164H44Z') +
          dc(180, 164) +
          t(180, 197, i === 2 ? '15 V' : '9 V') +
          gauge(111, 74, 'V', blue) +
          res(248, 74, i === 2 ? '12 kΩ' : '6 kΩ', 80, brick)
        art += t(111, 37, '满偏 3 V', blue)
        if (i)
          art +=
            t(248, 37, i === 2 ? '分担 12 V' : '分担 6 V', brick) +
            arrow(44, 142, 44, 94, teal, 2.2) +
            label(83, 125, '1 mA', teal)
        if (i === 2) art += t(238, 124, '外串总电阻', brick)
        return art
      },
      [
        [
          '用原接法标定',
          tex`原来满偏时，外串电阻分得 $9-3=6\ \mathrm V$，故满偏电流为 $6/(6\times10^3)=1.0\ \mathrm{mA}$。`,
        ],
        [
          '更换外串电阻',
          tex`新量程下，表头仍分得 3 V，外串部分要分得 12 V。外串总电阻是 $12\ \mathrm{k\Omega}$。若保留原有电阻，只需再加 $6\ \mathrm{k\Omega}$。`,
        ],
      ],
      211
    )
  }

  {
    function ammeter(inside, y, active = 0, R = 'Rₓ') {
      const left = inside ? 48 : 151,
        right = 306
      const c = active === 1 ? blue : ink,
        d = active === 2 ? teal : ink
      let art = trace(`M18 ${y}H340`) + terminal(18, y) + terminal(340, y)
      art += trace(`M${left} ${y}v64H${right}v-64`, c)
      art +=
        gauge(94, y, 'A', inside ? d : ink) +
        res(229, y, R, 80, d) +
        gauge((left + right) / 2, y + 64, 'V', c)
      return art + point(left, y) + point(right, y)
    }
    function error(i) {
      const inside = i === 0
      let art = ammeter(inside, 74, inside ? 2 : 1)
      if (inside) art += brace(58, 27, 295, '电压表跨过两件元件', teal, 21)
      else
        art +=
          arrow(111, 74, 141, 74, brick) +
          arrow(151, 98, 151, 126, blue) +
          arrow(158, 74, 183, 74, teal) +
          t(91, 45, '总电流', brick) +
          t(225, 45, '待测支路', teal)
      art += caption(180, 196, inside ? 'U / I 包含电流表内阻' : 'I 包含电压表的电流', inside ? teal : blue)
      return art
    }
    fieldFigure(
      'P11-3',
      '伏安法里，哪只电表多量了一点',
      tex`电流表内接，电压表跨在电流表和待测电阻整体两端。电压读数包含电流表上的电压降，$U/I=R_x+R_A$，测量值偏大。`,
      error,
      [
        ['电流表内接'],
        [
          '电流表外接',
          tex`电压表只跨在待测电阻上，电流表却把流入电压表的电流也计入。$U/I$ 是 $R_x$ 和 $R_V$ 的并联值，测量值偏小。箭头任选一个供电方向。`,
        ],
      ],
      215
    )
    function ohms(i) {
      const x = 118,
        y = 151,
        full = i === 1,
        v = full ? 1 : i === 2 ? 0.5 : 1 / 11
      const angle = (u) => 210 + 120 * u
      let art = panel(9, 12, 220, 185, 'slate') + r(17, 20, 204, 150, ivory)
      art += arc(x, y, 92, 210, 330, ink, 1.9)
      for (const n of [0, 1 / 21, 1 / 11, 1 / 6, 1 / 4, 1 / 3, 0.4, 0.5, 0.625, 1 / 1.4, 0.8, 1 / 1.1, 1]) {
        art += l(
          ...xy(x, y, 92, angle(n)),
          ...xy(x, y, n === 0 || n === 1 || n === 0.5 ? 81 : 85, angle(n)),
          ink,
          1.7
        )
      }
      art += t(24, 100, '∞', ink, 16) + t(212, 100, '0') + t(x, 46, '中值', gray, 13)
      art += arrow(x, y, ...xy(x, y, 90, angle(v)), brick, 2.2, 7) + o(x, y, 7, teal, ink, 2.3)
      art += t(x, 190, i ? '×1 000' : '×100', white)
      art += t(291, 39, full ? '短接表笔' : '独立电阻')
      if (full) {
        art += trace('M198 180H272V93H287', brick) + trace('M215 190H319V93H287', ink) + point(287, 93)
        art += caption(294, 142, '调零', teal)
      } else {
        art +=
          trace('M198 180H291V121', brick) +
          trace('M215 190H339V61H291V79', ink) +
          res(291, 100, '', 43, ink, true)
        art += label(311, 108, 'R')
      }
      return art
    }
    workFigure(
      'P11-3_0',
      '欧姆挡表盘左端为无穷大，右端为零。指针靠近左端。倍率开关在一百倍。',
      ohms,
      [
        [
          '换较大倍率',
          '指针靠近无穷大，原刻度读数太大。改用更大倍率，再把两表笔短接，调节欧姆调零旋钮使指针指向右端零刻度。',
        ],
        [
          '重新测量',
          '再接入已与电路分离的电阻。若指针落在中段附近，读数更可靠。阻值等于刻度读数乘新倍率，图示位置仅作比较。',
        ],
      ],
      212
    )
    workFigure(
      'P11-3_1',
      '电流表内接，电压表跨接在电流表和待测电阻整体两端。',
      (i) => {
        let art = ammeter(true, 70, i === 1 ? 2 : 0, i === 2 ? '11.5 Ω' : 'Rₓ')
        art += t(94, 36, '0.20 A') + t(176, 178, '2.4 V', blue)
        if (!i) art += t(237, 36, '电流表内阻 0.50 Ω', gray)
        if (i === 1) art += dim(55, 102, 299, 102, teal) + label(179, 107, '12 Ω', teal)
        if (i === 2) art += t(224, 37, '电阻上 2.30 V', teal) + t(93, 108, '0.10 V', brick)
        return art
      },
      [
        [
          '圈出总电阻',
          tex`电流表测到待测电阻的电流。把总电压除以它，$2.4/0.20=12\ \Omega$，结果还含电流表内阻。`,
        ],
        ['去掉电流表', tex`电流表分得 $0.20\times0.50=0.10\ \mathrm V$。待测电阻为 $12-0.50=11.5\ \Omega$。`],
      ],
      198
    )
    workFigure(
      'P11-3_2',
      '电流表在干路，电压表直接跨在待测电阻上。',
      (i) => {
        let art = ammeter(false, 71, i, i === 2 ? '1 000 Ω' : 'Rₓ')
        art += t(93, 36, '4.0 mA') + t(230, 177, '3.0 V', blue)
        if (!i) art += t(237, 36, '电压表 3 000 Ω', gray)
        if (i) art += arrow(151, 84, 151, 114, blue, 2.4) + t(109, 111, '1 mA', blue)
        if (i === 2) art += arrow(156, 71, 181, 71, teal, 2.4) + t(230, 36, '3 mA', teal)
        return art
      },
      [
        ['先求分流', tex`电压表读数就是自己两端的电压，$I_V=3.0/3000=0.001\ \mathrm A=1\ \mathrm{mA}$。`],
        ['再求真值', tex`待测电阻中只有 $4-1=3\ \mathrm{mA}$。电阻为 $3/0.003=1000\ \Omega$。`],
      ],
      198
    )
    function alternatives(i, values, given) {
      let art = split(180, 13, 191)
      for (let j = 0; j < 2; j++) {
        const x = 12 + j * 178,
          y = 68,
          a = j ? 68 : 17,
          b = 139
        const color = i === j + 1 ? teal : ink
        art += t(x + 78, 26, j ? '电流表外接' : '电流表内接', color)
        const m = (a + b) / 2
        art += g(
          x,
          y,
          trace(`M0 0H155M${a} 0V57H${b}V0`) +
            point(a, 0) +
            point(b, 0) +
            res(103, 0, 'Rₓ', 45, color) +
            o(41, 0, 14, ivory, j ? ink : color, 2) +
            t(41, 5, 'A') +
            o(m, 57, 14, ivory, j ? color : ink, 2) +
            t(m, 62, 'V')
        )
        art += t(x + 78, 167, values[j], color)
      }
      return art + caption(180, 203, given, gray)
    }
    workFigure(
      'P11-3_3',
      '两种接法测同一电阻。电流表内阻一欧，电压表内阻九百欧。',
      (i) => {
        const labels = [
          ['真值 100 Ω', '真值 100 Ω'],
          ['101 Ω', '待比较'],
          ['101 Ω', '90 Ω'],
          ['偏大 1%', '偏小 10%'],
        ]
        return alternatives(
          i,
          labels[i],
          ['比较直接用 U / I 的结果', '电流表内阻 1 Ω', '电压表内阻 900 Ω', '内接的相对误差较小'][i]
        )
      },
      [
        ['算内接', tex`左图电压表跨过电流表。示数之商为 $R_x+R_A=101\ \Omega$。`],
        ['算外接', tex`右图电流表读数包含流经电压表的部分。示数之商为 $100\times900/(100+900)=90\ \Omega$。`],
        [
          '比较误差',
          '相对误差要除以真值。内接高出 1%，外接低了 10%。在题设量程都合适、忽略读数误差时，选择内接。',
        ],
      ],
      218
    )
    workFigure(
      'P11-3_4',
      '同一电阻改换接法，电流表内阻为二欧。左右两图给出各自的电压读数与电流读数之商。',
      (i) => {
        const labels = [
          ['U / I = 102 Ω', 'U / I = 90 Ω'],
          ['Rₓ = 100 Ω', '并联后 90 Ω'],
          ['Rₓ = 100 Ω', '电压表 900 Ω'],
        ]
        return alternatives(
          i,
          labels[i],
          ['已知电流表内阻 2 Ω', '先从内接还原待测电阻', '再由并联关系还原电压表'][i]
        )
      },
      [
        [
          '从内接入手',
          tex`左图的 $102\ \Omega$ 包含电流表内阻。扣除 $2\ \Omega$，待测电阻为 $100\ \Omega$。`,
        ],
        [
          '回到外接图',
          tex`右图的 $90\ \Omega$ 是并联值。由 $1/R_V=1/90-1/100$（电阻单位为欧姆），得 $R_V=900\ \Omega$。`,
        ],
      ],
      218
    )
  }

  // P12 · Energy conversion and external circuit
  {
    function motor(x, y, moving = true) {
      return g(
        x,
        y,
        panel(-43, 19, 80, 9, 'slate') +
          panel(-35, -21, 54, 42, 'azure') +
          panel(-45, -14, 13, 27, 'slate') +
          panel(-20, -29, 24, 10, 'ochre') +
          rep(5, (j) => crisp(r(-30 + j * 9, -14, 5, 28, ink) + r(-29 + j * 9, -12, 2, 25, sea))) +
          panel(16, -16, 11, 32, 'slate') +
          panel(25, -5, 26, 10, 'slate') +
          ball(47, 0, 13, 'ochre') +
          dot(47, 0, 4, ink) +
          (moving ? arcArrow(47, 0, 21, 145, 365, teal, 2) : '') +
          shelf(-51, 28, 62, 7, 'sand')
      )
    }
    function heat(x, y) {
      return rep(3, (j) => curve((u) => [x + j * 10 + 2 * Math.sin(u / 4), y - u], 0, 25, brick, 1.8, 18))
    }
    function power(i) {
      const I = [1, 3, 6][i],
        input = 18 * I,
        loss = 3 * I * I,
        k = 2.58
      let art =
        motor(78, 77, i !== 2) +
        heat(60, 43) +
        caption(238, 33, '18 V · 线圈 3 Ω') +
        t(235, 61, `电流 ${I} A`, blue) +
        meterFace(237, 93, `输入 ${input} W`, 128)
      art += panel(36, 136, 108 * k, 29, 'slate') + r(38, 139, 108 * k - 4, 23, ice)
      art += r(36, 136, k * loss, 29, orange) + r(36 + k * loss, 136, k * (input - loss), 29, teal)
      art += t(92, 193, `发热 ${loss} W`, brick) + t(253, 193, `机械 ${input - loss} W`, teal)
      return art
    }
    fieldFigure(
      'P12-1',
      '电动机的输入功率怎样分配',
      tex`假设只损失线圈发热。电动机正常旋转，$UI=18\ \mathrm W$，$I^2r=3\ \mathrm W$，轴上输出 15 W。下方用同一刻度显示各次功率，空白部分不计。`,
      power,
      [
        ['电流 1 A'],
        [
          '负载改变',
          tex`电流变为 $3\ \mathrm A$ 时，输入功率为 54 W，发热 27 W。电流变为三倍，热功率变为九倍。`,
        ],
        [
          '停转模型',
          tex`仅在理想的停转稳态，反电动势为零，电流达到 $18/3=6\ \mathrm A$。此时没有机械输出，输入全部转为热。这种状态易烧毁电机，只作理论比较。`,
        ],
      ],
      213
    )
    workFigure(
      'P12-1_0',
      '稳定旋转的直流电动机，已知两端电压、电流和线圈电阻。',
      (i) => {
        let art =
          motor(145, 96) +
          arrow(24, 96, 91, 96, blue, 2.6) +
          caption(54, 76, i ? 'UI' : '输入', blue) +
          t(147, 151, '线圈 r', gray)
        if (!i)
          art += t(53, 126, 'U，I', blue) + arrow(219, 96, 295, 96, teal, 2.6) + t(287, 76, '机械输出', teal)
        if (i)
          art +=
            heat(114, 60) +
            t(187, 38, 'I²r', brick) +
            arrow(216, 96, 308, 96, teal, 2.5) +
            caption(259, 75, '机械输出', teal)
        if (i === 2) art += tag(180, 183, '输出功率 = UI − I²r', teal)
        return art
      },
      [
        [
          '分清两种功率',
          tex`对整个电动机，用 $P_{\text{入}}=UI$。对线圈内阻，用焦耳定律得到 $P_{\text{热}}=I^2r$。`,
        ],
        [
          '相减得输出',
          tex`稳定转动且只有线圈发热这一项损耗，机械输出为 $UI-I^2r$。正常转动时，不能把 $U/r$ 当成电流。`,
        ],
      ],
      201
    )
    workFigure(
      'P12-1_1',
      '电热器以额定功率工作。圆盘一周代表一小时，标出的时间跨度为十五分钟。',
      (i) => {
        let art = panel(25, 44, 139, 89, 'slate') + r(31, 50, 127, 73, ink)
        art += rep(3, (j) =>
          p(`M37 ${62 + j * 22}h8` + rep(9, () => `l5 -6 5 12` + 'v-6') + 'h13', j === 1 ? sun : peach, 2.8)
        )
        art += o(257, 88, 59, ivory, ink, 2.3) + p('M257 88V32A56 56 0 0 1 313 88Z', teal, 1.4, mint)
        art += rep(12, (j) => l(...xy(257, 88, 51, 30 * j), ...xy(257, 88, 56, 30 * j), ink, 1.4))
        art +=
          dot(257, 88, 4, ink) +
          t(94, 157, i ? '1.2 kW' : '1 200 W', brick) +
          t(257, 168, i ? '0.25 h' : '15 min', teal)
        if (i === 2) art += caption(180, 201, '电能 0.30 kW·h')
        return art
      },
      [
        [
          '把单位配好',
          tex`额定功率 $1200\ \mathrm W=1.2\ \mathrm{kW}$，工作时长 $15\ \mathrm{min}=0.25\ \mathrm h$。`,
        ],
        ['功率乘时间', tex`$W=Pt=1.2\times0.25=0.30\ \mathrm{kW\cdot h}$。千瓦时表示电能，千瓦表示功率。`],
      ],
      218
    )
    workFigure(
      'P12-1_2',
      '电动机在二十四伏下稳定转动，电流为三安培，线圈电阻为二欧。',
      (i) => {
        let art =
          motor(78, 77) +
          caption(237, 48, '24 V · 3 A') +
          t(236, 76, '线圈 2 Ω') +
          t(236, 104, '只计线圈发热', gray)
        if (!i) art += caption(180, 166, '求机械效率', teal)
        if (i) {
          art +=
            heat(62, 45) +
            panel(36, 143, 72, 20, 'clay') +
            panel(108, 143, 216, 20, 'jade') +
            t(73, 133, '热 18 W', brick)
          art +=
            i === 1
              ? brace(36, 175, 324, '输入 72 W')
              : t(216, 133, '机械 54 W', teal) + caption(180, 192, '机械效率 75%', teal)
        }
        return art
      },
      [
        [
          '同一时间比功率',
          tex`输入功率 $24\times3=72\ \mathrm W$。线圈发热功率 $3^2\times2=18\ \mathrm W$，占总功率的四分之一。`,
        ],
        ['机械功率作分子', tex`机械功率是剩下的 $54\ \mathrm W$，效率为 $54/72=75\%$。填百分号前的数 75。`],
      ],
      210
    )
    function lift(i) {
      const y = i ? 93 : 173
      let art =
        inkMachines.coast(203, 360) +
        inkMachines.fir(15, 201) +
        inkMachines.fir(327, 201, 0.91) +
        inkMachines.fir(346, 201, 1.18) +
        panel(22, 16, 134, 12, 'slate') +
        panel(32, 25, 13, 179, 'slate') +
        p('M44 71L90 27', ink, 6) +
        p('M44 71L90 27', light, 2.7) +
        panel(65, 8, 55, 23, 'ochre') +
        ball(130, 25, 12, 'slate') +
        l(140, 25, 140, y - 18, ink, 2.4)
      art +=
        tint(0.43, panel(116, i ? 157 : 77, 48, 32, 'sand')) +
        panel(116, y - 16, 48, 32, 'sand') +
        crisp(r(120, y - 14, 4, 29, honey) + r(156, y - 14, 4, 29, honey))
      art += dim(87, 93, 87, 173, teal) + label(87, 136, '6 m', teal)
      art += label(141, y + 5, '30 kg', ink, 13)
      if (!i) {
        art += caption(253, 38, '48 V · 5 A') + t(253, 70, '线圈 1.6 Ω') + t(253, 103, '匀速上升 10 s')
        art += arrow(180, 167, 180, 94, teal, 2.4)
      } else {
        art += meterFace(256, 40, '输入 2 400 J', 140) + label(258, 83, '线圈热 400 J', brick)
        if (i === 2) art += label(258, 117, '有用功 1 800 J', teal) + label(258, 151, '其他损耗 200 J', gray)
        if (i === 3)
          art +=
            panel(189, 109, 108, 25, 'jade') +
            panel(297, 109, 24, 25, 'clay') +
            panel(321, 109, 12, 25, 'slate')
      }
      if (i === 3) {
        art += label(257, 166, '有用功占 75%', teal)
      }
      return art
    }
    workFigure(
      'P12-1_3',
      '电动提升机将三十千克重物匀速提升六米。浅色轮廓标出另一高度。',
      lift,
      [
        ['输入和发热', tex`十秒内输入 $UIt=2400\ \mathrm J$，线圈产生 $I^2rt=400\ \mathrm J$ 的热。`],
        [
          '列能量去向',
          tex`匀速上升，动能不变。有用功 $mgh=1800\ \mathrm J$。其余损耗为 $(2400-400-1800)\ \mathrm J=200\ \mathrm J$。`,
        ],
        [
          '效率看整机',
          tex`整机效率用提升重物的有用功除以输入电能，$\eta=1800/2400=75\%$。图中从左到右为有用功、线圈热和其他损耗，三段宽度之比为 $9:2:1$。`,
        ],
      ],
      210
    )
    function pump(i) {
      let art =
        inkMachines.coast(198, 360) +
        panel(23, 145, 117, 46, 'slate') +
        r(28, 150, 107, 34, sea) +
        r(28, 150, 107, 4, ice)
      art +=
        panel(229, 40, 97, 58, 'slate') +
        r(235, 45, 85, 47, sea) +
        r(235, 45, 85, 5, ice) +
        panel(242, 98, 13, 99, 'sand') +
        panel(301, 98, 13, 99, 'sand')
      const d = 'M78 169V111H165V30H282V70'
      art +=
        p(d, ink, 10) +
        p(d, '#85ced7', 5) +
        arrow(165, 98, 165, 49, blue, 2.4) +
        panel(92, 94, 45, 33, 'ochre') +
        ball(114, 110, 12, 'azure')
      art += dim(206, 45, 206, 150, teal) + label(206, 105, '10 m', teal)
      art +=
        label(78, 68, '1 000 W', brick) + label(278, 22, '1.8 m³') + label(78, 183, i ? '300 s' : '5 min')
      if (i) art += label(84, 30, '水 1 800 kg', blue)
      if (i === 1) art += label(263, 143, '有用 600 W', teal)
      if (i === 2) art += label(265, 137, '每秒其余', gray) + label(265, 165, '400 J', brick)
      return art
    }
    workFigure(
      'P12-1_4',
      '抽水机在五分钟内把一点八立方米水送至高十米的水箱。图中高度只表示两水面高度差。',
      pump,
      [
        [
          '有用功率',
          tex`水的质量 $1000\times1.8=1800\ \mathrm{kg}$，增加的重力势能为 $180000\ \mathrm J$，除以 $300\ \mathrm s$ 得 $600\ \mathrm W$。`,
        ],
        [
          '还剩多少',
          tex`输入功率 1000 W，有用功率 600 W，差额 400 W。这表示每秒平均有 400 J 电能未转化为水的重力势能。`,
        ],
      ],
      207
    )
  }

  {
    const watts = (e, r, z) => (e ** 2 * z) / (r + z) ** 2
    function sweep(i) {
      const x = (z) => 49 + 31 * z,
        y = (w) => 168 - 15 * w,
        load = [1, 2, 4][i],
        P = watts(8, 2, load)
      let art = grid(x(0), y(8), 186, 120, 31, 30) + axis(x(0), y(0), 251, 19, '', '', 178, 38)
      art += t(24, 22, 'P/W', ink, 13) + t(241, 193, 'R/Ω', ink, 13)
      art += curve((z) => [x(z), y(watts(8, 2, z))], 0, 6, teal, 2.7, 95)
      art += dash(x(load), y(P), x(load), y(0), brick) + dot(x(load), y(P), 5, brick)
      art += rep(3, (j) => t(x([1, 2, 4][j]), 187, [1, 2, 4][j], ink, 13)) + t(32, y(8) + 5, 8, ink, 13)
      art +=
        t(296, 43, `R = ${load} Ω`, blue) +
        meterFace(296, 78, round(P) + ' W') +
        t(296, 123, `η ${round((100 * load) / (load + 2), 1)}%`, teal)
      art += caption(164, 217, '电源 8 V · 内阻 2 Ω', gray)
      return art
    }
    fieldFigure(
      'P12-2',
      '输出功率高，电源效率也一定高吗',
      tex`固定电动势 8 V 和内阻 $2\ \Omega$。横轴为外接电阻，纵轴为外阻实际获得的功率。外阻较小时，内阻分去的功率占比较大。`,
      sweep,
      [
        ['外阻 1 Ω'],
        [
          '外阻 2 Ω',
          tex`当 $R=r$ 时，外阻功率达到最大值 $E^2/(4r)=8\ \mathrm W$。内、外电阻相等，各消耗一半功率，效率为 50%。`,
        ],
        [
          '外阻 4 Ω',
          tex`此时外阻功率与 $1\ \Omega$ 时相同，效率却由约 33.3% 升至约 66.7%。效率 $\eta=R/(R+r)$ 随外阻增大而提高。`,
        ],
      ],
      232
    )
    function sourceLine(E, r0, y = 154) {
      return (
        trace(`M44 ${y}H316`) +
        dc(110, y) +
        res(231, y, r0, 62) +
        t(107, y + 35, E, ink) +
        t(231, y + 35, '内阻', gray)
      )
    }
    function simple(E, r0, R, toggle = false) {
      let art = sourceLine(E, r0) + trace('M44 154V62H316V154') + res(180, 62, toggle ? '' : R, 86)
      if (toggle) art += arrow(151, 92, 213, 32, ink, 2) + label(150, 40, 'R')
      return art
    }
    workFigure(
      'P12-2_0',
      '带内阻的电源接电阻 R₁。闭合开关，第二只电阻 R₂ 将并入。',
      (i) => {
        let art = sourceLine('E', 'r', 170) + trace('M44 170V46H316V170M44 108H97M135 108H316')
        art +=
          point(44, 108) +
          point(316, 108) +
          res(182, 46, 'R₁', 64, i === 2 ? brick : ink) +
          res(226, 108, 'R₂', 64)
        art += l(97, 108, 135, i ? 108 : 83, ink, 2.4) + terminal(97, 108) + terminal(135, 108)
        if (!i) art += t(182, 22, '开关待闭合', gray)
        if (i) art += arrow(44, 163, 44, 119, teal, 2.6) + label(100, 144, '干路增大', teal)
        if (i === 1) art += caption(229, 146, '内压降增大', teal)
        if (i === 2) art += arrow(82, 46, 126, 46, brick, 2.5) + label(178, 21, '原支路电流减小', brick)
        return art
      },
      [
        [
          '先看干路',
          '闭合后，外电路增加一条并联支路，总外阻减小。电动势不变，干路电流增大，内阻上的电压降也随之增大。',
        ],
        [
          '再看原支路',
          tex`电源端电压 $U=E-Ir$ 降低。原电阻两端电压降低，原支路电流 $U/R_1$ 变小。箭头只表示方向。`,
        ],
      ],
      221
    )
    workFigure(
      'P12-2_1',
      '两个串联负载由电动势六伏、内阻一欧的电源供电。',
      (i) => {
        let art =
          sourceLine('6 V', '1 Ω') + trace('M44 154V62H316V154') + res(113, 62, '2 Ω') + res(246, 62, '3 Ω')
        if (i === 1)
          art +=
            arrow(44, 136, 44, 91, teal, 2.4) + t(85, 118, '1 A', teal) + caption(180, 25, '回路总电阻 6 Ω')
        if (i === 2)
          art +=
            brace(60, 90, 300, '外电压 5 V', teal) +
            t(230, 130, '1 V', brick) +
            t(113, 32, '2 V', teal) +
            t(246, 32, '3 V', teal)
        return art
      },
      [
        ['求回路电流', tex`把内阻也计入。总电阻为 $(1+2+3)\ \Omega=6\ \Omega$，干路电流为 1 A。`],
        ['扣掉内压降', tex`电源端电压 $U=E-Ir=6-1=5\ \mathrm V$。也可以把两个外接电阻上的 2 V 和 3 V 相加。`],
      ],
      204
    )
    workFigure(
      'P12-2_2',
      '十二伏电源内阻二欧，外接可调电阻只能在四欧至十欧之间变化。',
      (i) => {
        if (!i) return simple('12 V', '2 Ω', 'R', true) + caption(180, 114, '可调范围 4 至 10 Ω', teal)
        const x = (z) => 53 + 25 * z,
          y = (w) => 166 - 7.5 * w
        let art = r(x(4), 22, 150, 144, fog) + grid(53, 31, 250, 135, 25, 22.5)
        art +=
          axis(53, 166, 326, 12, '', '', 178, 42) + t(23, 23, 'P/W', ink, 13) + t(333, 189, 'R/Ω', ink, 13)
        art +=
          curve((z) => [x(z), y(watts(12, 2, z))], 0, 10, blue, 2.5, 120) +
          curve((z) => [x(z), y(watts(12, 2, z))], 4, 10, teal, 3.5)
        art += t(246, 103, '允许区间', teal) + dot(x(2), y(18), 4, gray)
        for (const z of [2, 4, 10])
          art += dash(x(z), y(watts(12, 2, z)) + 4, x(z), 166) + t(x(z), 186, z, ink, 13)
        if (i === 2)
          art +=
            dot(x(4), y(16), 5, brick) + dash(53, y(16), x(4), y(16), brick) + t(30, y(16) + 5, '16', brick)
        return art
      },
      [
        [
          '先看能否取到峰顶',
          tex`完整曲线在 $R=r=2\ \Omega$ 达到峰值，但这个阻值不在调节范围内。绿色区间内，外阻越小，输出功率越大。`,
        ],
        [
          '改查边界',
          tex`取 $R=4\ \Omega$，总电流 $I=12/(4+2)=2\ \mathrm A$，外接电阻获得 $I^2R=16\ \mathrm W$。`,
        ],
      ],
      207
    )
    workFigure(
      'P12-2_3',
      '十伏电源带二欧内阻，调整负载，使输出功率为十二瓦。',
      (i) => {
        if (!i) return simple('10 V', '2 Ω', 'R', true) + caption(180, 113, '负载得到 12 W', teal)
        if (i === 3) {
          return (
            caption(180, 22, '同样输出 12 W') +
            rep(2, (j) => {
              const y = 63 + 70 * j
              return (
                t(48, y + 5, j ? '3 A' : '2 A') +
                panel(80, y - 13, 96, 26, 'jade') +
                panel(176, y - 13, j ? 144 : 64, 26, 'clay') +
                label(128, y + 5, '12 W') +
                label(j ? 248 : 208, y + 5, j ? '18 W' : '8 W') +
                t(164, y + 37, j ? '效率 40%' : '效率 60%', teal)
              )
            }) +
            t(180, 204, '绿色为输出，橙色为内部损耗', gray, 13)
          )
        }
        const X = (a) => 53 + a * 51,
          Y = (w) => 167 - w * 10
        let art =
          axis(53, 167, 322, 14, '', '', 175, 45) + t(24, 22, 'P/W', ink, 13) + t(332, 190, 'I/A', ink, 13)
        art +=
          curve((a) => [X(a), Y(10 * a - 2 * a * a)], 0, 5, teal, 2.6, 100) +
          dash(53, Y(12), 304, Y(12), brick) +
          t(30, Y(12) + 6, '12', brick)
        for (const a of [2, 3])
          art += dot(X(a), Y(12), 4, brick) + dash(X(a), Y(12) + 7, X(a), 167, gray) + t(X(a), 187, a)
        if (i === 2)
          art +=
            label(123, 25, '3 Ω', blue) +
            label(241, 25, '4/3 Ω', blue) +
            l(132, 30, 152, 43, blue, 1.3) +
            l(222, 30, 209, 43, blue, 1.3)
        return art
      },
      [
        [
          '找两个电流',
          tex`外电路功率 $P=EI-I^2r=10I-2I^2$。与 $P=12\ \mathrm W$ 的水平线有两个交点，对应 2 A、3 A。`,
        ],
        ['还原阻值', tex`用 $R=P/I^2$。电流为 2 A 时外阻为 $3\ \Omega$，电流为 3 A 时外阻为 $4/3\ \Omega$。`],
        [
          '同输出比消耗',
          tex`两次总功率为 20 W 和 30 W，效率分别为 60% 和 40%。选 $3\ \Omega$ 时电流较小，同样时间内电源内部产生的热量更少。`,
        ],
      ],
      218
    )
    workFigure(
      'P12-2_4',
      '同一电源分别接二欧、八欧的纯电阻，两次外接电阻的功率相等且不为零。',
      (i) => {
        if (i === 2) {
          const x = (z) => 47 + 28 * z,
            y = (z) => 168 - (110 * 16 * z) / (4 + z) ** 2
          let art =
            axis(47, 168, 323, 16, '', '', 176, 40) + t(23, 28, 'P', ink) + t(327, 192, 'R/Ω', ink, 13)
          art += curve((z) => [x(z), y(z)], 0, 9.5, teal, 2.7, 100) + dash(x(2), y(2), x(8), y(8), brick, 1.8)
          for (const z of [2, 4, 8])
            art +=
              dot(x(z), y(z), 4, z === 4 ? teal : brick) +
              dash(x(z), y(z) + 4, x(z), 168, gray) +
              t(x(z), 190, z)
          return art + label(x(4), 36, 'r = 4 Ω', teal)
        }
        let art = split(180, 14, 180)
        for (let j = 0; j < 2; j++) {
          const x = 24 + 178 * j
          art += g(
            x,
            0,
            trace('M0 56H132V145H0Z') +
              res(66, 56, j ? '8 Ω' : '2 Ω') +
              dc(34, 145) +
              res(95, 145, 'r', 42) +
              t(34, 178, 'E')
          )
          art += caption(x + 66, 28, '同一功率 P', teal)
          if (i === 1) art += t(x + 67, 104, j ? 'I' : '2I', brick)
        }
        return art
      },
      [
        [
          '先取电流比',
          tex`由 $2I_1^2=8I_2^2$，取正值得 $I_1=2I_2$。同一电源满足 $E/(2+r)=2E/(8+r)$，电阻用欧姆。`,
        ],
        [
          '求内阻并核对',
          tex`整理得 $8+r=2(2+r)$，内阻为 $4\ \Omega$。图中 2 Ω 和 8 Ω 两点等高，分处峰值两侧。`,
        ],
      ],
      207
    )
  }

  {
    function terminalCurve(i) {
      const x = (v) => 41 + 260 * v,
        y = (v) => 171 - 88 * v,
        I = [0, 0.25, 0.5][i],
        U = 1.5 - I
      let art = grid(x(0), y(1.5), 130, 132, 26, 22) + axis(x(0), y(0), 189, 17, '', '', 177, 35)
      art += l(x(0), y(1.5), x(0.54), y(0.96), blue, 2.6) + dot(x(I), y(U), 4.7, brick)
      art +=
        t(21, 20, 'U/V', ink, 13) +
        t(194, 192, 'I/A', ink, 13) +
        t(23, 44, '1.5', ink, 13) +
        t(28, 187, '0', ink, 13)
      if (i) art += dash(x(I), y(U) + 5, x(I), y(0)) + t(x(I), 190, round(I), gray, 13)
      art += meterFace(276, 49, `${round(U)} V`, 121) + meterFace(276, 95, `${round(I)} A`, 121)
      art += t(277, 139, i === 0 ? '外电路断开' : i === 1 ? '外接 5 Ω' : '外接 2 Ω', ink)
      art += t(277, 169, '内阻 1 Ω', gray)
      art += caption(180, 213, `内压降 ${round(I)} V`, teal)
      return art
    }
    fieldFigure(
      'P12-3',
      '用电流改变时的电压降读内阻',
      tex`理想电压表跨接电源。外电路断开时电流为零，内电阻没有分压，端电压等于电动势 $1.50\ \mathrm V$。`,
      terminalCurve,
      [
        ['开路'],
        [
          '接 5 Ω',
          tex`电源内阻 $1\ \Omega$。闭合电路后，$I=1.5/(5+1)=0.25\ \mathrm A$，端电压降到 $1.25\ \mathrm V$。`,
        ],
        [
          '改接 2 Ω',
          tex`电流再增 $0.25\ \mathrm A$，端电压又降 $0.25\ \mathrm V$。内阻为 $|\Delta U/\Delta I|=1\ \Omega$。单点的 $U/I$ 是外阻。`,
        ],
      ],
      227
    )
    function measure(i, voltmeter) {
      const tap = voltmeter ? 218 : i === 2 ? 266 : 205,
        y = 73
      let art = trace('M43 122H312M43 122V73H145M43 122V191H312V122')
      art += dc(129, 122) + res(211, 122, 'r', 44) + t(126, 153, 'E') + point(43, 122) + point(312, 122)
      art += gauge(183, 191, 'V', voltmeter && i ? blue : ink) + gauge(91, y, 'A')
      art += res(205, y, '', 122) + trace(`M${tap} 39H312V61`) + arrow(tap, 39, tap, 61, ink, 2)
      art +=
        trace('M312 88V122') +
        l(312, 61, !voltmeter && i < 2 ? 295 : 312, !voltmeter && i < 2 ? 78 : 88, ink, 2.2) +
        terminal(312, 61) +
        terminal(312, 88)
      if (!voltmeter) {
        art += t(205, 25, '滑片', gray)
        if (i) art += l(146, y, tap, y, teal, 3.4) + t(81, 28, i === 1 ? '接入左段' : '接入最大', teal)
      } else {
        art += t(90, 39, 'I', ink)
        if (i === 1)
          art +=
            arrow(43, 138, 43, 180, blue, 2.6) +
            label(89, 170, 'U / Rᵥ', blue) +
            arrow(46, 73, 69, 73, brick, 2.2) +
            label(272, 167, '两路相加', teal)
      }
      return art
    }
    workFigure(
      'P12-3_0',
      '测电源电动势和内阻。电流表、开关与变阻器串联，电压表直接接在电源两端。滑片位置待定。',
      (i) => measure(i, false),
      [
        [
          '认接线端',
          '电流从变阻器左端进入，经滑片引出。真正接入回路的是左端到滑片这一段。图示滑片仅作示意。',
        ],
        [
          '保护电表',
          '先把滑片移到最右，使接入电阻最大，再闭合开关。此时初始电流较小，此后逐步调节并核对电表量程。',
        ],
      ],
      224
    )
    workFigure(
      'P12-3_1',
      '电池的端电压与电流拟合直线。纵轴从一点二伏附近起画，横轴单位为安培。',
      (i) => {
        const x = (a) => 63 + 490 * a,
          y = (u) => 168 - 405 * (u - 1.2)
        let art = grid(63, y(1.5), 245, 121.5, 49, 24.3) + axis(63, 168, 319, 14, '', '', 174, 55)
        art +=
          t(31, 20, 'U/V', ink, 13) + t(332, 190, 'I/A', ink, 13) + p('M58 163l10-4m-10 0 10-4', ink, 1.5)
        art += l(x(0), y(1.5), x(0.5), y(1.2), teal, 2.5)
        for (const [a, b] of [
          [0.1, 1.44],
          [0.4, 1.26],
        ]) {
          art += dash(x(a), y(b), x(a), 168) + dash(63, y(b), x(a), y(b)) + dot(x(a), y(b), 4, ink)
          art += t(x(a), 190, a.toFixed(2)) + t(31, y(b) + 5, b.toFixed(2))
        }
        if (i)
          art +=
            p(`M${x(0.1)} ${y(1.44)}H${x(0.4)}V${y(1.26)}`, brick, 1.9) +
            label(184, 57, '0.30 A', brick) +
            label(298, 111, '0.18 V', brick)
        if (i === 2) art += caption(180, 216, '斜率 −0.60 V/A，内阻 0.60 Ω', teal)
        return art
      },
      [
        [
          '从两点作差',
          tex`电流从 0.10 A 增至 0.40 A，变化量 $+0.30\ \mathrm A$。路端电压从 1.44 V 降到 1.26 V，变化量 $-0.18\ \mathrm V$。`,
        ],
        [
          '取斜率绝对值',
          tex`$U=E-rI$ 的斜率为 $-r$。图中斜率是 $-0.18/0.30=-0.60\ \mathrm{V/A}$，故 $r=0.60\ \Omega$。`,
        ],
      ],
      230
    )
    workFigure(
      'P12-3_2',
      '电源端电压随电流变化。外接负载为二点五欧。',
      (i) => {
        const x = (a) => 51 + 153 * a,
          y = (u) => 172 - 44 * u
        let art = grid(51, 40, 229.5, 132, 38.25, 22) + axis(51, 172, 310, 13, '', '', 181, 40)
        art +=
          t(24, 23, 'U/V', ink, 13) +
          t(324, 194, 'I/A', ink, 13) +
          t(31, 45, '3', ink, 13) +
          t(37, 190, '0', ink, 13)
        art += l(x(0), y(3), x(1.5), y(2.25), blue, 2.5) + label(193, 25, 'U = 3.0 − 0.50I', blue)
        if (!i) art += meterFace(187, 126, '外接 2.5 Ω', 139)
        if (i) art += l(x(0), y(0), x(1.3), y(3.25), brick, 2.4) + label(229, 122, 'U = 2.5I', brick)
        if (i === 2)
          art +=
            dash(x(1), y(2.5), x(1), 172) +
            dash(51, y(2.5), x(1), y(2.5)) +
            dot(x(1), y(2.5), 5, ink) +
            t(x(1), 193, '1') +
            t(30, y(2.5) + 5, '2.5', teal)
        return art
      },
      [
        [
          '两条关系同时成立',
          tex`负载两端电压也是电源端电压。除电源的 $U=3.0-0.50I$ 外，还必须满足外电路的 $U=2.5I$。`,
        ],
        [
          '读工作点',
          tex`令两式相等，得 $I=1.0\ \mathrm A$。代回外电路关系，$U=2.5\ \mathrm V$。纵截距 3.0 V 对应开路。`,
        ],
      ],
      211
    )
    workFigure(
      'P12-3_3',
      '有限内阻的电压表直接跨在电源两端，理想电流表只测变阻器的电流。',
      (i) => {
        if (i < 2) return measure(i, true)
        const x = 53,
          y = 176,
          u = 296
        let art = axis(x, y, 324, 12, 'I', 'U') + l(x, 36, u, y, ink, 2.5) + l(x, 74, u, y, blue, 2.5)
        art +=
          t(31, 43, 'E') +
          t(31, 80, 'E′', blue) +
          label(193, 57, '理想测量', ink) +
          label(113, 124, '电压表分流后', blue)
        art += caption(180, 210, '截距变小，斜率绝对值也变小', teal)
        return art
      },
      [
        [
          '补上漏计的电流',
          tex`电池总电流为 $I+U/R_v$，其中后者没有通过电流表。路端电压满足 $U=E-r(I+U/R_v)$。`,
        ],
        [
          '一起除以大于一的数',
          tex`整理为 $U=(E-rI)/(1+r/R_v)$。截距和斜率绝对值都按同一比例缩小，测得的电动势与内阻均偏小。图线只示偏差趋势。`,
        ],
      ],
      224
    )
    workFigure(
      'P12-3_4',
      '横轴是电压，纵轴是电流。低温和常温各有一条电流对电压的拟合直线。',
      (i) => {
        const x = (u) => 48 + 116 * u,
          y = (a) => 175 - 29 * a
        let art = grid(48, 30, 232, 145, 58, 29) + axis(48, 175, 315, 11, '', '', 181, 41)
        art += t(80, 20, 'I/A', ink, 13) + t(327, 197, 'U/V', ink, 13) + t(35, 193, '0', ink, 13)
        for (const [j, w] of [
          [0, 2],
          [1, 2.5],
        ]) {
          const c = j ? brick : blue
          art += l(x(i ? 0 : 0.45), y(w * (i ? 2 : 1.55)), x(i ? 2 : 1.55), y(w * (i ? 0 : 0.45)), c, 2.4)
          art += t(241, 31 + j * 27, j ? '常温 5.0 − 2.5U' : '低温 4.0 − 2.0U', c, 13)
          art += t(30, y(w * 2) + 4, String(w * 2), c, 13)
        }
        if (i) art += dot(x(2), y(0), 4.2, teal) + t(x(2), 196, '2.0', teal, 13)
        if (i === 2) art += label(94, 162, '低温 0.50 Ω', blue) + label(274, 96, '常温 0.40 Ω', brick)
        return art
      },
      [
        ['开路看横截距', tex`纵轴是电流。令 $I=0$，两次都得到端电压 $U=2.0\ \mathrm V$，即电动势相同。`],
        [
          '斜率要取倒数',
          tex`$I=E/r-U/r$，斜率绝对值为 $1/r$。低温内阻 $1/2.0=0.50\ \Omega$，常温内阻 $1/2.5=0.40\ \Omega$。`,
        ],
      ],
      212
    )
  }

  // P13 · Magnetism and electromagnetic waves
  {
    function cosine(x, y, w, h, theta) {
      let art = axis(x, y, x + w + 15, y - h - 15, 'θ', 'Φ', y + h + 9, x - 5)
      art += curve((a) => [x + (w * a) / 180, y - h * Math.cos(a * degree)], 0, 180, teal, 2.6, 65)
      art +=
        t(x - 9, y + 5, '0', gray, 13) +
        label(x + w / 2, y + h + 24, '90°', gray, 13) +
        dash(x + w / 2, y + 4, x + w / 2, y + h + 5) +
        t(x + w, y + h + 24, '180°', gray, 13)
      art += dot(x + (w * theta) / 180, y - h * Math.cos(theta * degree), 4.6, brick)
      return art
    }
    function rotor(x, y, theta) {
      return (
        dash(x - 68, y, x + 68, y, gray) +
        g(x, y, panel(-4, -50, 8, 100, 'ochre'), -theta) +
        (theta ? arc(x, y, 20, -theta, 0, blue, 1.5) : '') +
        arrow(x, y, ...xy(x, y, 52, -theta), blue, 2.4) +
        label(...xy(x, y + 4, 64, -theta), 'n', blue) +
        dot(x, y, 3.4, ink)
      )
    }
    function rotate(i) {
      const a = [0, 60, 90, 180][i]
      let art = rotor(82, 104, a) + arrow(33, 170, 122, 170, teal, 2.5) + t(136, 175, 'B', teal)
      art += cosine(203, 99, 119, 55, a) + caption(81, 22, `${a}°`)
      art += caption(176, 211, ['Φ = BS', 'Φ = BS / 2', 'Φ = 0', 'Φ = −BS'][i], teal)
      return art
    }
    fieldFigure(
      'P13-1',
      '给转动的线圈固定一个正面',
      tex`侧视图中，金色线段代表线圈平面，蓝箭头 n 是随线圈转动的正法线。磁场向右，$\theta$ 从磁场量到正法线。两者同向时磁通量最大。`,
      rotate,
      [
        ['同向'],
        ['转到 60°', tex`垂直磁场的投影面积为 $S\cos60^\circ=S/2$。每匝磁通量由 $BS$ 减至 $BS/2$。`],
        [
          '转到 90°',
          '此时正法线垂直磁场，线圈平面平行磁场。磁通量为零，图线却有斜率，说明磁通量仍可继续变化。',
        ],
        ['翻面', '转动半周，正法线反向。磁通量变为负的 BS。面积和磁场强度没有变，改变的是穿过线圈的方向。'],
      ],
      225
    )
    workFigure(
      'P13-1_0',
      '长直导线垂直于纸面，电流指向纸外，P 在导线右方。',
      (i) => {
        const x = 151,
          y = 108
        let art =
          transverse(x, y, true, ink, 14) +
          l(x + 19, y, 227, y, gray, 1.3, '5 4') +
          dot(227, y, 4, ink) +
          t(243, 114, 'P')
        if (!i) art += caption(151, 59, '电流向外')
        if (i)
          art +=
            o(x, y, 76, 'none', blue, 1.2) +
            o(x, y, 49, 'none', blue, 1.2) +
            arcArrow(x, y, 76, -12, -349, blue, 2.2) +
            arcArrow(x, y, 49, 180, -150, blue, 2.1) +
            t(74, 28, '逆时针', blue)
        if (i === 2)
          art +=
            arrow(227, y, 227, 47, brick, 2.7) + label(249, 60, 'B', brick) + p('M215 108V96H227', gray, 1.3)
        return art
      },
      [
        [
          '沿导线握右手',
          '右手拇指指向电流，即朝纸面外。其余四指沿导线周围磁感线的方向弯曲，从正面看为逆时针。',
        ],
        [
          '读切线',
          'P 在圆的最右端。该点磁场沿逆时针切线方向，即竖直向上。图中的圆只表示磁感线的形状和方向。',
        ],
      ],
      208
    )
    workFigure(
      'P13-1_1',
      '侧视图中线圈平面与磁场方向的夹角是三十度。磁场均匀，线圈为单匝。',
      (i) => {
        const x = 162,
          y = 108
        let art =
          rep(3, (j) => arrow(24, 65 + 43 * j, 321, 65 + 43 * j, light, 1.6)) +
          caption(73, 32, 'B = 0.5 T', teal)
        art += g(x, y, panel(-85, -4, 170, 8, 'ochre'), -30) + dot(x, y, 4, ink)
        art +=
          arrow(x, y, x + 137, y, teal, 2.5) + arc(x, y, 38, -30, 0, teal, 1.7) + label(222, 97, '30°', teal)
        if (!i) art += caption(178, 189, '线圈面积 200 cm²', gray)
        if (i)
          art +=
            arrow(x, y, ...xy(x, y, 80, 60), blue, 2.6) +
            label(216, 173, 'n', blue) +
            arc(x, y, 44, 0, 60, blue, 1.5) +
            label(222, 142, '60°', blue)
        if (i === 1) art += t(118, 192, '面积 0.020 m²', gray)
        if (i === 2)
          art +=
            dash(88.4, 150.5, 316, 150.5) +
            dash(235.6, 65.5, 316, 65.5) +
            dim(316, 65.5, 316, 150.5, brick) +
            caption(166, 201, '垂直投影面积 0.010 m²', brick)
        return art
      },
      [
        [
          '找法线夹角',
          tex`线圈平面与磁场成 $30^\circ$，所以法线与磁场成 $60^\circ$。面积换算为 $200\times10^{-4}=0.020\ \mathrm{m^2}$。`,
        ],
        [
          '计算磁通量',
          tex`投影面积为 $S\cos60^\circ=0.010\ \mathrm{m^2}$。磁通量大小 $BS\cos60^\circ=0.005\ \mathrm{Wb}=5\ \mathrm{mWb}$。`,
        ],
      ],
      216
    )
    workFigure(
      'P13-1_2',
      '矩形线框水平匀速向右穿过有界匀强磁场。俯视时磁场向里，磁场区域比线框宽。',
      (i) => {
        if (i === 2) {
          const x = 56,
            y = 160
          return (
            axis(x, y, 319, 27, 't', '', 170, 46) +
            t(57, 19, '|Φ|') +
            p('M56 160L111 65H221L276 160', teal, 2.8) +
            dash(111, 65, 111, 160) +
            dash(221, 65, 221, 160) +
            t(85, 188, '进入') +
            t(166, 188, '全在内') +
            t(252, 188, '离开') +
            label(82, 87, '有', brick) +
            t(166, 50, '无电流', gray) +
            label(258, 87, '有', brick)
          )
        }
        let art = magnetic(99, 31, 171, 128, false, 6, 4)
        if (!i)
          art +=
            trace('M23 57H80V133H23Z') +
            arrow(38, 94, 118, 94, brick, 2.5) +
            caption(187, 189, '磁场向里 · 线框向右', gray)
        if (i) {
          for (const [j, x] of [70.5, 156, 241.5].entries()) {
            art += r(Math.max(x, 99), 57, j === 1 ? 57 : 28.5, 76, '#fede987d') + trace(`M${x} 57h57v76h-57Z`)
            art += t(x + 28.5, 187, ['进入', '全在内', '离开'][j])
          }
        }
        return art
      },
      [
        [
          '圈出有效面积',
          '从左到右是同一线框的三个时刻。进入时，磁场覆盖的面积增大，完全进入后保持不变，离开时减小。',
        ],
        [
          '找变化的时段',
          '取磁通量的大小作图。进入和离开时图线倾斜，闭合线框中有感应电流。中间图线水平，虽然线框在运动，却没有感应电流。',
        ],
      ],
      208
    )
    function magnet(i) {
      if (i === 3)
        return (
          rotor(84, 109, 90) +
          arrow(32, 177, 124, 177, teal, 2.3) +
          t(138, 182, 'B', teal) +
          cosine(201, 103, 117, 54, 90) +
          caption(180, 218, '匀速转动 · 过零时变化最快', teal)
        )
      if (i === 2)
        return (
          rep(
            3,
            (j) =>
              dial(62 + 118 * j, 101, 0.96, [0.82, 0.5, 0.18][j]) +
              t(62 + 118 * j, 57, ['插入', '停住', '抽出'][j]) +
              t(62 + 118 * j, 157, ['向一侧偏', '回零', '反向偏'][j], teal)
          ) + caption(180, 199, '接线始终不变', gray)
        )
      let art = dial(286, 95, 1, i ? 0.82 : 0.5) + t(286, i ? 30 : 145, '灵敏电流计', gray)
      if (i) art += branchLeads()
      const spiral = (z) => [
        147 + 7 * z - 14 * Math.sin(2 * Math.PI * z),
        103 - 44 * Math.cos(2 * Math.PI * z),
      ]
      art += rep(
        6,
        (j) => curve(spiral, j, j + 0.5, rust, 2.7, 24) + curve(spiral, j, j + 0.5, honey, 1.2, 24)
      )
      const x = i ? 90 : 21
      art +=
        panel(x, 85, 46, 35, 'azure') +
        panel(x + 46, 85, 46, 35, 'clay') +
        t(x + 22, 108, 'S', white) +
        t(x + 69, 108, 'N', white)
      if (i) art += arrow(31, 103, 81, 103, teal, 2.5)
      art += rep(
        5,
        (j) => curve(spiral, j + 0.5, j + 1, rust, 3.5, 24) + curve(spiral, j + 0.5, j + 1, peach, 1.5, 24)
      )
      art += caption(158, 39, '线圈') + caption(180, 193, i ? '磁铁沿轴插入' : '设计一组对照实验', gray)
      return art
    }
    function branchLeads() {
      return trace('M147 59V45H261V69M185.5 147V165H312V120', ink, 2)
    }
    workFigure(
      'P13-1_3',
      '条形磁铁、线圈和灵敏电流计，用于检验产生感应电流的条件。',
      magnet,
      [
        [
          '闭合并插入',
          '把线圈与零刻度在中央的灵敏电流计连成闭合回路。沿线圈轴线插入磁铁，指针偏向一侧。图中偏转方向取决于接线，大小只作示意。',
        ],
        ['停住再抽出', '磁铁停在线圈中，磁通量不变，指针回零。再把磁铁抽出，变化方向反转，指针向另一侧偏。'],
        [
          '反例看过零',
          '让闭合线圈绕垂直磁场的面内轴匀速转动。平面平行磁场时，磁通量瞬时为零且正在变号。此刻变化率绝对值最大，忽略自感时感应电流仍存在。',
        ],
      ],
      231
    )
    workFigure(
      'P13-1_4',
      '水平线圈左四分之一面积内的磁场向上，其余面积内磁场向下。向上为正。',
      (i) => {
        const x = 38,
          y = 54,
          w = 72,
          h = 95
        let art =
          magnetic(x, y, w, h, true, 2, 3) +
          magnetic(x + w, y, 3 * w, h, false, 3, 2) +
          trace(`M${x} ${y}h288v${h}H${x}Z`) +
          l(x + w, y, x + w, y + h, gray, 1.5)
        art += t(73, 31, '↑ 0.60 T', blue) + t(218, 31, '↓ 0.20 T', teal)
        if (!i) art += brace(x, 168, x + w, '1/4') + brace(x + w, 168, x + 4 * w, '3/4')
        if (i === 1) art += label(74, 105, '0.01 m²', blue, 13) + label(218, 105, '0.03 m²', teal)
        if (i === 2)
          art +=
            label(74, 105, '+6 mWb', blue, 13) +
            label(218, 105, '−6 mWb', teal) +
            caption(180, 188, '总磁通量 0 mWb')
        return art
      },
      [
        [
          '先分面积',
          tex`总面积 $0.040\ \mathrm{m^2}$，分成 $0.010$ 和 $0.030\ \mathrm{m^2}$ 两部分。磁场方向相反，要采用同一个正法线。`,
        ],
        [
          '再作代数和',
          tex`左边 $+0.60\times0.010=+0.006\ \mathrm{Wb}$，右边 $-0.20\times0.030=-0.006\ \mathrm{Wb}$。总磁通量为零，两处的磁场都非零。`,
        ],
      ],
      208
    )
  }

  {
    fieldFigure(
      'P13-2',
      '用一个光子和固定时间内的总数分开记账',
      tex`上方沿传播方向画出归一化的电场波形，下方以星号计数。取 $h=6.6\times10^{-34}\ \mathrm{J\cdot s}$，$c=3\times10^8\ \mathrm{m/s}$。波长 $600\ \mathrm{nm}$ 时，单个光子的能量为 $3.3\times10^{-19}\ \mathrm{J}$。`,
      (i) => {
        const lambda = i === 2 ? 72 : 96,
          color = i === 2 ? plum : brick,
          n = i ? 8 : 4
        let art = caption(50, 24, '真空中', gray) + l(67, 59, 333, 59, light, 1.3)
        art += emitter(64, 59, i === 2 ? 'iris' : 'clay') + sinSpace(65, 59, 264, 19, lambda, color)
        art += brace(65 + lambda / 4, 87, 65 + 1.25 * lambda, i === 2 ? '450 nm' : '600 nm', color)
        art +=
          t(252, 112, '单个光子的能量', gray) +
          r(187, 126, i === 2 ? 144 : 108, 12, color) +
          t(253, 161, i === 2 ? '4.4 × 10⁻¹⁹ J' : '3.3 × 10⁻¹⁹ J', color)
        art += rep(n, (j) =>
          photon(35 + (j % 4) * 32, 134 + Math.floor(j / 4) * 24, i === 2 ? 'iris' : 'clay', 1.2)
        )
        art += caption(84, 191, `计数 ${n} 个`)
        art += caption(249, 191, '计数时间相同', gray)
        return art
      },
      [
        ['初次计数'],
        [
          '只增加个数',
          tex`在同一段时间内，波长仍为 $600\ \mathrm{nm}$，光子数变为原来的 2 倍。单个光子的能量不变，总能量和平均光功率都加倍。波形只用来读波长，纵向经过归一化。`,
        ],
        [
          '保持个数换光色',
          tex`波长减为原来的 $3/4$，每秒发出的光子数保持第二幅的水平。由 $\varepsilon=hc/\lambda$ 知，单个光子的能量和平均光功率都变为第二幅的 $4/3$。`,
        ],
      ],
      211
    )
    workFigure(
      'P13-2_0',
      '真空中两束单色光的电场随距离变化，甲的波长是乙的两倍。纵向只示意波形。',
      (i) => {
        let art = rep(2, (j) => {
          const y = 54 + j * 86,
            w = j ? 70 : 140,
            c = j ? blue : brick
          return (
            t(25, y + 4, j ? '乙' : '甲', c) +
            l(43, y, 332, y, light, 1.3) +
            sinSpace(46, y, 280, 18, w, c) +
            dim(46 + w / 4, y - 28, 46 + w * 1.25, y - 28, c) +
            label(46 + w * 0.75, y - 31, j ? 'λ' : '2λ', c) +
            (i ? arrow(249, y + 27, 308, y + 27, teal, 2.3) + t(320, y + 32, 'c', teal) : '')
          )
        })
        art += caption(
          179,
          203,
          ['同一距离范围', '传播速率相同 · 频率比 1 ∶ 2', '单个光子的能量比 1 ∶ 2'][i],
          i ? teal : gray
        )
        return art
      },
      [
        [
          '固定波速看频率',
          tex`两束光都在真空中传播，速率同为 $c$。相同传播时间内通过同样长的距离，甲只有乙一半的波数，所以 $\nu_\text{甲}/\nu_\text{乙}=1/2$。`,
        ],
        [
          '换算单个光子',
          tex`光子能量与频率成正比，$\varepsilon=h\nu$。甲的波长较长，单个光子的能量只有乙的一半。`,
        ],
      ],
      220
    )
    function antenna() {
      return (
        pixels((q) => {
          for (let j = 0; j < 74; j++) {
            const x = Math.round(j / 6) + 3,
              y = 82 + j
            for (const s of [1, -1]) {
              q(ink, 49 + s * x - 2, y, 5, 1)
              q(j % 28 < 14 ? peach : ice, 49 + s * x - 1, y, 2, 1)
            }
          }
          q(ink, 48, 46, 3, 52)
          q(brick, 48, 47, 2, 19)
          q(blue, 8, 175, 344, 10)
          q(sea, 8, 175, 344, 6)
          for (let j = 0; j < 10; j++) q(ice, 17 + 32 * j, 176 + (j % 3), 13 + ((j * 7) % 18))
          for (let j = 0; j < 5; j++) {
            q(edge, 14 - j, 155 + 4 * j, 66 + 3 * j, 4)
            q(j === 0 ? mint : gray, 24 + 9 * j, 155 + 4 * j, 23, 4)
          }
        }) +
        rep(3, (j) =>
          p(`M${42 - 4 * j} ${97 + 20 * j}l${16 + 8 * j} 20H${40 - 4 * j}l${16 + 8 * j} -20Z`, edge, 1.7)
        ) +
        panel(31, 80, 36, 7, 'ochre') +
        ball(49, 43, 5, 'rose') +
        rep(2, (j) => arc(49, 43, 13 + 9 * j, 130, 230, teal, 2) + arc(49, 43, 13 + 9 * j, -50, 50, teal, 2))
      )
    }
    workFigure(
      'P13-2_1',
      '海岛电台的发射频率为七十五兆赫，图中取沿传播方向的一段波形。',
      (i) => {
        let art =
          antenna() +
          caption(198, 32, i ? '频率 75 × 10⁶ Hz' : '频率 75 MHz') +
          arrow(110, 57, 303, 57, blue, 2.1) +
          label(208, 59, '3.0 × 10⁸ m/s', blue)
        art += l(94, 102, 336, 102, light, 1.4) + sinSpace(94, 102, 240, 24, 96, teal)
        if (i)
          art +=
            dash(118, 78, 118, 140) +
            dash(214, 78, 214, 140) +
            brace(118, 141, 214, i === 1 ? 'λ' : '4 m', teal)
        if (i === 2) art += brace(214, 141, 310, '4 m', teal) + dash(310, 78, 310, 140)
        return art
      },
      [
        [
          '取相邻波峰',
          tex`同一时刻沿传播方向观察，相邻波峰间距是一整个波长。先把发射频率换成 $75\times10^6\ \mathrm{Hz}$。`,
        ],
        [
          '每周期走多远',
          tex`波在一个周期内恰好传播一个波长，$\lambda=c/\nu=3.0\times10^8/(75\times10^6)\ \mathrm{m}=4\ \mathrm{m}$。`,
        ],
      ],
      197
    )
    workFigure(
      'P13-2_2',
      '单色光源每秒发出二乘十的十六次方个光子。每颗星代表十的十五次方个光子。',
      (i) => {
        let art = caption(95, 30, '频率 5 × 10¹⁴ Hz') + caption(268, 30, '采集 1 s', teal)
        art +=
          emitter(72, 98) +
          rep(4, (j) => rep(5, (k) => photon(128 + k * 43, 59 + j * 26, 'clay', 1.25))) +
          brace(107, 161, 320, '每颗星表示 10¹⁵ 个', gray)
        if (!i) art += caption(180, 210, 'h = 6.6 × 10⁻³⁴ J·s', gray)
        if (i === 1)
          art += caption(180, 210, '每个光子 3.3 × 10⁻¹⁹ J', brick) + l(84, 49, 84, 148, light, 1.4)
        if (i === 2) art += caption(180, 210, '1 s 内共 6.6 × 10⁻³ J', teal)
        return art
      },
      [
        [
          '先算一个',
          tex`频率相同的光子能量相同。单个光子携带的能量为 $\varepsilon=h\nu=6.6\times10^{-34}\times5\times10^{14}\ \mathrm{J}=3.3\times10^{-19}\ \mathrm{J}$。`,
        ],
        [
          '再算一秒',
          tex`一秒共发出 $2\times10^{16}$ 个光子。合计能量 $6.6\times10^{-3}\ \mathrm{J}$，除以一秒得到光功率 $6.6\ \mathrm{mW}$。`,
        ],
      ],
      226
    )
    workFigure(
      'P13-2_3',
      '两光源的输入功率均为十瓦，甲发出四百纳米单色光，乙发出六百纳米单色光，效率不同。',
      (i) => {
        if (i === 2) {
          return (
            caption(99, 28, '光功率') +
            caption(261, 28, '单个光子的能量') +
            split(181, 46, 101) +
            rep(2, (j) => {
              const color = j ? brick : plum,
                y = 62 + 55 * j
              return (
                t(20, y + 5, j ? '乙' : '甲', color) +
                r(38, y - 9, j ? 80 : 120, 18, color) +
                r(207, y - 9, j ? 80 : 120, 18, color) +
                t(78, y + 5, j ? '2 W' : '3 W', white) +
                t(247, y + 5, j ? '2 份' : '3 份', white)
              )
            }) +
            t(98, 156, '3 ∶ 2', teal) +
            t(260, 156, '3 ∶ 2', teal) +
            caption(180, 201, '每秒光子数之比 1 ∶ 1', teal)
          )
        }
        return (
          rep(2, (j) => {
            const c = j ? brick : plum,
              y = 56 + 88 * j
            return (
              emitter(79, y, j ? 'clay' : 'iris') +
              caption(54, y + 38, j ? '乙' : '甲') +
              r(100, y - 8, 220, 16, line) +
              rep(11, (k) => l(100 + 22 * k, y - 9, 100 + 22 * k, y + 9, gray, 0.8)) +
              r(100, y - 8, j ? 44 : 66, 16, c) +
              rep(j ? 1 : 2, (k) => l(122 + 22 * k, y - 8, 122 + 22 * k, y + 8, ivory, 1.1)) +
              t(154, y - 20, j ? '600 nm' : '400 nm', c) +
              t(274, y - 20, '输入 10 W') +
              label(148, y + 34, i ? (j ? '发光 2 W' : '发光 3 W') : j ? '20%' : '30%', c) +
              t(274, y + 34, '其余损耗', gray)
            )
          }) + caption(181, 208, '每格 1 W', gray)
        )
      },
      [
        [
          '取出用于发光的部分',
          tex`输入电功率乘以效率，才是题设波长对应的光功率。甲为 $10\times30\%=3\ \mathrm W$，乙为 $10\times20\%=2\ \mathrm W$。`,
        ],
        [
          '比较每个光子的能量',
          tex`由 $\varepsilon=hc/\lambda$，甲、乙单个光子能量之比为 $600:400=3:2$。每秒光子数等于光功率除以单个光子能量，两项的比值相同，故计数之比为 $1:1$。`,
        ],
      ],
      225
    )
    workFigure(
      'P13-2_4',
      '波长六百六十纳米的激光脉冲，整个脉冲含六乘十的十二次方个光子。脉冲轮廓只作示意。',
      (i) => {
        const pulse = (x) => 154 - 103 * Math.sqrt(Math.max(0, 1 - ((x - 186) / 95) ** 2)) ** 6
        let art = axis(54, 154, 314, 31, 't', 'P') + caption(186, 24, '660 nm 激光脉冲', brick)
        if (i === 2)
          art += f(
            'M91 154' + rep(95, (k) => 'L' + (93 + 2 * k) + ' ' + round(pulse(93 + 2 * k))) + 'Z',
            warm
          )
        art += curve((x) => [x, pulse(x)], 59, 306, brick, 2.9, 160)
        if (i === 1) art += photon(182, 95, 'clay', 1.5) + label(184, 132, '3 × 10⁻¹⁹ J', brick)
        if (i === 2) art += label(186, 121, '1.8 μJ', brick)
        art += brace(91, 172, 281, '共 6 × 10¹² 个光子', gray)
        return art
      },
      [
        [
          '按波长算一个',
          tex`脉冲形状仅示意，单个光子能量由波长决定。$660\ \mathrm{nm}=6.6\times10^{-7}\ \mathrm m$，由 $\varepsilon=hc/\lambda$ 得 $3\times10^{-19}\ \mathrm J$。`,
        ],
        [
          '合计整个脉冲',
          tex`已知整个脉冲的光子数，无须另乘时间。$E=N\varepsilon=6\times10^{12}\times3\times10^{-19}\ \mathrm J=1.8\ \mu\mathrm J$。图中阴影表示光功率随时间累积的能量。`,
        ],
      ],
      211
    )
  }

  // P17 · Light at an interface. In all sketches x grows to the right;
  // rotation angles are SVG degrees. Physical angles are measured to normals.
  {
    const n = Math.sqrt(2)
    function ray(x, y, u, v, c = teal, w = 2.5) {
      const A = x + 0.39 * (u - x),
        B = y + 0.39 * (v - y),
        C = x + 0.58 * (u - x),
        D = y + 0.58 * (v - y)
      return l(x, y, u, v, c, w) + arrow(A, B, C, D, c, w, 10)
    }
    function media(x, y, w, h, below = true) {
      return (
        r(x, below ? y : y - h, w, h, '#dcf1f5') +
        l(x, y, x + w, y, blue, 2.1) +
        rep(Math.floor(w / 27), (j) =>
          l(x + 8 + 27 * j, y + (below ? 4 : -4), x + 20 + 27 * j, y + (below ? 4 : -4), white, 1.2)
        )
      )
    }
    function boundary(i) {
      const u = i === 3 ? 1 / n : n,
        theta = [30, 45, 60, 60][i],
        x = 163,
        y = 107
      const q = u * Math.sin(theta * degree),
        angle = Math.asin(Math.min(q, 1)) / degree
      let art = media(10, y, 340, 96, i === 3) + dash(x, 13, x, 196, gray, 1.5)
      art +=
        t(55, 24, i === 3 ? '空气 1' : '玻璃 √2', i === 3 ? ink : blue) +
        t(55, 191, i === 3 ? '玻璃 √2' : '空气 1', i === 3 ? blue : ink)
      art +=
        ray(...xy(x, y, 106, -90 - theta), x, y, ink) +
        arc(x, y, 39, -90 - theta, -90, ink, 1.7) +
        label(...xy(x, y + 5, 63, -90 - theta / 2), `${theta}°`, ink)
      art += ray(x, y, ...xy(x, y, 95, -90 + theta), teal, i === 2 ? 2.9 : 1.8)
      if (q <= 1 + 1e-8) {
        art += ray(x, y, ...xy(x, y, theta === 45 ? 161 : 106, 90 - angle), brick)
        art +=
          arc(x, y, 33, 90 - angle, 90, brick, 1.6) +
          label(...xy(x, y + 5, 66, 90 - angle / 2), `${round(angle, 1)}°`, brick)
      }
      art += point(x, y)
      art += caption(180, 225, ['向法线外偏折', '临界时沿界面', '只剩反射光', '空气射入玻璃'][i], teal)
      return art
    }
    fieldFigure(
      'P17-1',
      '转动光线，观察折射光何时沿着界面',
      tex`虚线为法线，空气折射率取 1，玻璃折射率为 $\sqrt2$。黑色是入射光，青色是反射光，橙色是折射光，线宽不表示光强。由玻璃入射，$30^\circ$ 入射角对应 $45^\circ$ 折射角。`,
      boundary,
      [
        ['从 30° 开始'],
        [
          '增到 45°',
          tex`临界角满足 $\sin C=1/\sqrt2$。入射角为 $45^\circ$ 时，折射角达到 $90^\circ$，图中画出沿界面的极限方向。`,
        ],
        [
          '再增到 60°',
          tex`从光密介质射向光疏介质，且 $i>C$ 时，折射定律要求的 $\sin r$ 超过 1。此时发生全反射，反射角仍等于入射角。`,
        ],
        [
          '交换两侧介质',
          tex`保持 $60^\circ$ 入射角，从空气射入玻璃。此时 $\sin r=\sin60^\circ/\sqrt2$。向光密介质入射时，即使入射角很大也不发生全反射。`,
        ],
      ],
      240
    )
    workFigure(
      'P17-1_0',
      '一束光从空气斜射到平坦的玻璃表面，图中标出入射点和法线。',
      (i) => {
        const x = 159,
          y = 109,
          a = 45,
          b = 30
        let art =
          media(12, y, 336, 103) +
          dash(x, 13, x, 203) +
          caption(307, 34, '空气') +
          caption(309, 193, '玻璃', blue)
        art += ray(...xy(x, y, 125, -90 - a), x, y, ink) + point(x, y)
        if (i) {
          const wb = 30 / n
          art += ray(x, y, ...xy(x, y, 110, 90 - b), brick)
          for (const [j, angle, space] of [
            [0, -135, 30],
            [1, 60, wb],
          ]) {
            art += rep(4, (k) => {
              const [u, v] = xy(x, y, (k + 1) * space, angle)
              return l(...xy(u, v, 14, angle + 90), ...xy(u, v, 14, angle - 90), j ? brick : teal, 2)
            })
          }
        }
        if (i === 1) art += t(257, 77, '同一光源', teal) + label(280, 145, '频率不变', teal)
        if (i === 2)
          art +=
            label(62, 149, '波速减小', blue) +
            label(62, 175, '波长变短', brick) +
            label(253, 64, '波面与光线垂直', gray)
        return art
      },
      [
        [
          '追踪同一列波',
          '光跨过静止界面时，交界处两侧的振动步调相同。频率由光源决定，不随介质改变。短横线表示相邻的同相波面。',
        ],
        [
          '比较波面间距',
          tex`玻璃中光速 $v=c/n$ 较小，同一周期内前进距离更短。由 $\lambda=v/f$ 知波长变短。图示取 $n=\sqrt2$，仅画透射光路。`,
        ],
      ],
      225
    )
    workFigure(
      'P17-1_1',
      '插针法测玻璃砖折射率。空气中入射角的正弦为零点七五，玻璃中折射角的正弦为零点五零。',
      (i) => {
        const a = Math.asin(0.75) / degree,
          b = 30,
          x = 142,
          y = 78
        if (!i) {
          const [u, v] = xy(x, y, 70, 90 - b)
          let art = media(13, y, 334, v - y) + l(13, v, 347, v, blue, 1.8) + dash(x, 12, x, v - 7)
          art += ray(...xy(x, y, 94, -90 - a), x, y) + ray(x, y, u, v) + ray(u, v, ...xy(u, v, 88, 90 - a))
          for (const [j, z] of [38, 79, 28, 69].entries()) {
            const [cx, cy] = j < 2 ? xy(x, y, z, -90 - a) : xy(u, v, z, 90 - a)
            art += o(cx, cy, 5, ivory, brick, 2) + dot(cx, cy, 2, brick)
          }
          art +=
            arc(x, y, 29, -90 - a, -90, ink) +
            arc(x, y, 36, 90 - b, 90, brick) +
            label(124, 40, 'i') +
            label(153, 127, 'r', brick)
          art +=
            caption(256, 39, 'sin i = 0.75') +
            caption(257, 113, 'sin r = 0.50', blue) +
            t(91, 171, '空气', gray)
          return art
        }
        const X = 150,
          Y = 105,
          d = 87
        let art = media(9, Y, 342, 93) + dash(X, 12, X, 197) + o(X, Y, d, 'none', gray, 1.25)
        for (const [j, ang] of [-90 - a, 90 - b].entries()) {
          const [u, v] = xy(X, Y, d, ang)
          art += l(X, Y, u, v, j ? brick : teal, 2.4) + dash(u, v, X, v) + point(u, v)
          art += label((X + u) / 2, v - 8, j ? '0.50' : '0.75', j ? brick : teal)
          if (i === 1) art += label((X + u) / 2 + (j ? 15 : -13), (Y + v) / 2 + 4, '1')
        }
        art += point(X, Y)
        art += i === 1 ? caption(284, 91, '等半径', gray) : caption(288, 90, 'n = 1.50', brick)
        if (i === 2) art += label(289, 143, '0.75 ÷ 0.50', brick)
        return art
      },
      [
        [
          '取同一个半径',
          tex`以入射点为圆心，取单位长度为半径。入射线和折射线在圆上的交点到法线的距离分别为 $\sin i$ 和 $\sin r$。只放大第一界面附近。`,
        ],
        [
          '两投影相除',
          tex`空气折射率取 1，故 $\sin i=n\sin r$。两条半径相同，横向投影之比为 $n=0.75/0.50=1.50$，没有单位。`,
        ],
      ],
      211
    )
    workFigure(
      'P17-1_2',
      '玻璃上表面与侧面垂直。入射光在玻璃中与上表面成三十度，反射后到达右侧面。',
      (i) => {
        const x = 142,
          y = 53,
          u = 239,
          v = y + (u - x) * Math.tan(30 * degree)
        let art = media(13, y, u - 13, 146) + l(u, y, u, 199, blue, 2.1)
        art +=
          ray(...xy(x, y, 137, 150), x, y, ink) +
          arc(x, y, 47, 150, 180, ink) +
          label(76, 78, '30°') +
          ray(x, y, u, v, teal) +
          point(x, y) +
          point(u, v)
        art += caption(76, 28, '空气') + label(66, 175, '玻璃 n = √2', blue)
        if (i) {
          art +=
            dash(x, 22, x, 155) +
            arc(x, y, 34, 90, 150, brick) +
            label(118, 106, '60°', brick) +
            dash(u - 70, v, u + 88, v) +
            arc(u, v, 34, 180, 210, ink) +
            label(191, v - 8, '30°')
        }
        if (i === 1) art += label(217, 28, '上表面全反射', teal)
        if (i === 2)
          art +=
            ray(u, v, ...xy(u, v, 118, 45), brick) +
            arc(u, v, 33, 0, 45, brick) +
            label(301, 137, '45°', brick)
        return art
      },
      [
        [
          '重新画两次法线',
          tex`临界角 $C=45^\circ$。光线和上表面成 $30^\circ$，与法线成 $60^\circ$，所以先全反射。右侧面法线水平，第二次入射角为 $30^\circ$。`,
        ],
        [
          '按侧面的角计算',
          tex`侧面入射角小于临界角。由 $\sin r=\sqrt2\sin30^\circ=\sqrt2/2$ 得 $r=45^\circ$。图中只画从侧面射出的折射光。`,
        ],
      ],
      212
    )
    workFigure(
      'P17-1_3',
      '水面下深一点二米处有点光源，水面足够大，忽略反射后再次到达水面的光。',
      (i) => {
        if (i === 3) {
          return (
            r(13, 15, 334, 190, ice) +
            o(178, 109, 83, '#fff2c5', brick, 2.2) +
            lineDisk(178, 109, 83) +
            label(180, 159, '2.56π m²', brick) +
            label(65, 40, '俯视', blue)
          )
        }
        const x = 183,
          y = 170,
          h = 90,
          w = 120,
          theta = Math.asin(0.8) / degree
        let art = media(10, y - h, 340, 124) + caption(55, 36, '空气') + caption(307, 185, '水 n = 5/4', blue)
        art += dim(x, y - h, x, y, gray) + label(x + (i ? 30 : 90), 129, '1.2 m', gray)
        if (i) {
          art += r(63, 75, 240, 7, '#fff0a6') + ray(x, y, 63, 80, teal) + ray(x, y, 303, 80, teal)
          art += arrow(63, 80, 16, 80, brick, 2.4) + arrow(303, 80, 345, 80, brick, 2.4)
          art += dash(63, 29, 63, 148) + arc(63, 80, 31, 90 - theta, 90, ink) + label(83, 127, 'C')
          art += arc(x, y, 34, -90 - theta, -90, ink) + label(157, 129, 'C')
        }
        if (i === 1) art += caption(211, 43, 'sin C = 4/5', teal)
        if (i === 2) art += brace(x, 56, x + w, '1.6 m', brick) + dash(303, 46, 303, 80)
        art += ball(x, y, 10, 'ochre')
        if (!i)
          art +=
            rep(7, (j) => arrow(...xy(x, y, 18, 204 + 22 * j), ...xy(x, y, 63, 204 + 22 * j), honey, 2)) +
            caption(82, 164, '点光源')
        return art
      },
      [
        [
          '用临界光线封边',
          tex`水中光线射向空气，$\sin C=1/(5/4)=4/5$。临界光线在面外的极限方向平行水面。入射角更大时发生全反射。`,
        ],
        [
          '求半径',
          tex`水面法线与光源正上方的竖直线平行。临界光线和竖直线也成 $C$，故 $R=1.2\tan C=1.2\times4/3=1.6\ \mathrm m$。`,
        ],
        [
          '转成俯视图',
          tex`绕光源正上方的竖直线旋转，边界是圆。恰好遮住整个直接出射区域需要面积 $\pi R^2=2.56\pi\ \mathrm{m^2}$ 的圆片。`,
        ],
      ],
      218
    )
    function lineDisk(x, y, a) {
      return dot(x, y, 4, ink) + dim(x, y, x + a, y, ink) + label(x + a / 2, y - 10, '1.6 m')
    }
    workFigure(
      'P17-1_4',
      '同一束光从折射率一点五的玻璃斜射到上表面，先接空气，再改为接折射率三分之四的液体。',
      (i) => {
        return rep(2, (j) => {
          const x = 88 + 179 * j,
            y = 99
          let art =
            media(x - 82, y, 164, 80) +
            (j ? r(x - 82, 19, 164, 78, '#d5eee6') : '') +
            caption(x, 41, j ? '液体 4/3' : '空气 1', j ? teal : ink) +
            dash(x, 46, x, 174)
          art +=
            ray(x - 72, y + 54, x, y, ink) +
            arc(x, y, 34, 90, 90 + Math.asin(0.8) / degree, ink) +
            label(x - 27, 155, 'i') +
            point(x, y)
          if (i && !j) art += ray(x, y, x + 72, y + 54, brick) + label(x, 68, '全反射', brick)
          if (i === 2 && j)
            art +=
              ray(x, y, ...xy(x, y, 82, -90 + Math.asin(0.9) / degree), brick) +
              arc(x, y, 32, -90, -90 + Math.asin(0.9) / degree, brick) +
              label(x + 21, 58, 'r', brick)
          return (
            art +
            caption(
              x,
              203,
              j && i === 2 ? 'sin r = 0.90' : i ? 'n₁ sin i = 1.20' : 'sin i = 0.80',
              i ? teal : ink
            )
          )
        })
      },
      [
        [
          '检验空气侧',
          tex`入射侧 $n_1\sin i=1.50\times0.80=1.20$。若外侧为空气，则要有 $\sin r=1.20$，超出允许范围，发生全反射。`,
        ],
        [
          '只改变外侧介质',
          tex`换成液体后，$\sin r=1.20/(4/3)=0.90$，有折射光。全反射同时取决于两侧介质和入射角。右图省去较弱的反射光。`,
        ],
      ],
      219
    )
  }

  {
    // Fringe positions and intensities come from a single spacing. A white
    // tick denotes the chosen central maximum, including after a rescale.
    function fringes(x, y, w, h, step, c, center = x + w / 2) {
      const values = Array.from({ length: 15 }, () => [])
      for (let j = 0; j < Math.ceil(w); j++) {
        const frac = Math.cos((Math.PI * (x + j + 0.5 - center)) / step) ** 2
        values[Math.round(14 * frac)].push(`M${x + j} ${y}h1v${h}h-1Z`)
      }
      return (
        panel(x - 4, y - 4, w + 8, h + 8, 'slate') +
        crisp(
          r(x, y, w, h, '#17263c') +
            values.map((row, j) => (row.length ? tint(j / 14, f(row.join(''), c)) : '')).join('')
        )
      )
    }
    function slits(x, y, d, c = 'slate') {
      return (
        panel(x - 4, y - 51, 8, 48 - d / 2, c) +
        panel(x - 4, y - d / 2 + 3, 8, d - 6, c) +
        panel(x - 4, y + d / 2 + 3, 8, 48 - d / 2, c)
      )
    }
    function bench(x, y, u, d, hue, lit = true) {
      let art =
        emitter(x - 12, y, hue === peach ? 'clay' : 'jade') +
        slits(x + 32, y, d) +
        panel(u, y - 55, 8, 110, 'slate')
      art +=
        rep(2, (j) => l(x - 12, y, x + 32, y + (j - 0.5) * d, ink, 1.8)) +
        dim(x + 18, y - d / 2, x + 18, y + d / 2, ink)
      if (lit) {
        art +=
          dash(x + 32, y, u, y, gray) +
          rep(
            2,
            (j) =>
              l(x + 32, y + (j - 0.5) * d, u, y, teal, 1.7) +
              l(x + 32, y + (j - 0.5) * d, u, y - 34, rust, 1.7)
          )
      }
      return art
    }
    fieldFigure(
      'P17-2',
      '让一把毫米尺比较几种双缝条纹',
      tex`下方沿同一毫米尺显示中心附近的亮暗分布，白线标中央亮纹。上方只示意光路，缝距放大。取 $d=0.20\ \mathrm{mm}$、$L=1.0\ \mathrm m$、$\lambda=500\ \mathrm{nm}$，明纹间距为 $2.50\ \mathrm{mm}$。`,
      (i) => {
        const gap = i === 1 ? 0.4 : 0.2,
          L = i === 2 ? 1.4 : 1,
          lambda = i === 3 ? 600 : 500
        const step = ((lambda * L) / gap) * 0.001,
          color = i === 3 ? peach : mint,
          center = 180
        let art = bench(74, 79, 106 + 155 * L, 120 * gap, color)
        art +=
          t(69, 21, `${gap.toFixed(2)} mm`, ink) +
          brace(106, 121, 106 + 155 * L, `${L.toFixed(1)} m`, gray) +
          t(50, 122, `${lambda} nm`, color === peach ? brick : teal)
        art += fringes(30, 156, 300, 35, 20 * step, color) + l(center, 151, center, 196, white, 1.65)
        art += rep(15, (k) => l(40 + 20 * k, 199, 40 + 20 * k, k % 5 === 2 ? 211 : 205, gray, 1.1))
        art +=
          t(80, 227, '−5', gray, 13) +
          t(180, 227, '0', gray, 13) +
          t(280, 227, '5', gray, 13) +
          t(325, 227, 'mm', gray, 13)
        art += label(207, 44, `间距 ${step.toFixed(2)} mm`, teal)
        return art
      },
      [
        ['基准'],
        [
          '只加倍缝距',
          tex`两条缝的中心距离加倍，同一屏上位置的光程差也近似加倍。根据 $\Delta x=L\lambda/d$，相邻明纹间距减为 $1.25\ \mathrm{mm}$。`,
        ],
        [
          '只把屏移远',
          tex`恢复原来的缝距。把屏距增至 $1.4\ \mathrm m$，同一干涉级对应的屏上位置向外移，明纹间距增至 $3.50\ \mathrm{mm}$。`,
        ],
        [
          '只换长波光',
          tex`恢复基准装置，只把波长改为 $600\ \mathrm{nm}$。明纹间距变为 $3.00\ \mathrm{mm}$，中央亮纹位置不变。`,
        ],
      ],
      243
    )
    function polarizer(x, y, a, lightOn) {
      return (
        o(x, y, 42, ivory, ink, 2.8) +
        o(x, y, 36, lightOn ? ice : '#c3d6d6', edge, 1.5) +
        g(
          x,
          y,
          rep(7, (j) => {
            const v = 9 * (j - 3),
              d = Math.sqrt(35 ** 2 - v ** 2)
            return l(v, -d, v, d, '#87aaa6', 1.5)
          }) +
            panel(-6, -48, 12, 13, 'ochre') +
            panel(-6, 35, 12, 13, 'ochre'),
          a
        )
      )
    }
    workFigure(
      'P17-2_0',
      '自然光依次通过两片理想偏振片。正对光束看两片，第二片可以转动。',
      (i) => {
        const a = [45, 0, 90][i]
        let art =
          polarizer(67, 104, 0, true) +
          polarizer(193, 104, a, i !== 2) +
          t(68, 34, '第一片') +
          t(191, 34, '第二片') +
          t(305, 34, '屏上') +
          panel(270, 63, 69, 82, 'slate') +
          r(276, 69, 57, 70, '#142f42') +
          (i === 2 ? '' : dot(304, 104, 22, i ? sun : '#a09768'))
        if (!i)
          art += arcArrow(193, 104, 56, 40, -25, teal, 2.3) + caption(180, 190, '转动第二片 · 比较亮度', gray)
        if (i)
          art +=
            arrow(67, 78, 67, 130, blue, 2.6, 8, '', true) +
            g(193, 104, arrow(0, -26, 0, 26, blue, 2.6, 8, '', true), a) +
            caption(180, 190, i === 1 ? '透振方向平行 · 亮' : '透振方向垂直 · 暗', teal)
        return art
      },
      [
        [
          '对齐两片',
          '第一片从自然光中选出沿其透振方向的振动。第二片的透振方向与它平行时，这一方向的振动能继续通过。图为沿光束方向依次正视两片。',
        ],
        [
          '转过直角',
          '两片透振方向垂直时，第一片透过的振动不能通过第二片。绕传播方向转动就能筛选不同的振动方向，直接说明光有横波性质。',
        ],
      ],
      207
    )
    workFigure(
      'P17-2_1',
      '读数显微镜先后对准第二、第八条亮纹中心。两次读数为一点二零和十点八零毫米。',
      (i) => {
        const a = 48,
          d = 44,
          b = a + 6 * d
        let art =
          fringes(26, 68, 308, 60, d, sun, a) +
          caption(a, 26, '第 2 条') +
          caption(b, 26, '第 8 条') +
          t(a, 49, '1.20 mm', teal) +
          t(b, 49, '10.80 mm', teal)
        for (const x of [a, b]) art += l(x, 55, x, 141, brick, 1.8) + l(x - 13, 98, x + 13, 98, brick, 1.8)
        if (i)
          art += rep(
            7,
            (j) =>
              (j && j < 6 ? t(a + j * d, 98 + 5, String(j + 2), ink) : '') +
              l(a + j * d, 137, a + j * d, 150, teal, 1.5)
          )
        if (i === 1)
          art +=
            rep(
              6,
              (j) =>
                dim(a + j * d, 145, a + (j + 1) * d, 145, teal) +
                t(a + (j + 0.5) * d, 167, String(j + 1), teal)
            ) + caption(180, 199, '从第 2 条到第 8 条有 6 个间隔', teal)
        if (i === 2)
          art += brace(a, 145, b, '9.60 mm', teal) + brace(a + 2 * d, 188, a + 3 * d, '1.60 mm', brick)
        if (!i) art += caption(180, 178, '红十字对准亮纹中心', gray)
        return art
      },
      [
        ['数亮纹之间的空档', tex`从第 2 条到第 8 条，一共看到 7 条亮纹，跨越的是 $8-2=6$ 个间隔。`],
        [
          '先减再除',
          tex`总距离 $(10.80-1.20)\ \mathrm{mm}=9.60\ \mathrm{mm}$。相邻亮纹间距为 $9.60/6=1.60\ \mathrm{mm}$。`,
        ],
      ],
      224
    )
    workFigure(
      'P17-2_2',
      '双缝间距零点三零毫米，缝到屏距离一点五米，屏上明纹间距三点零毫米。上方装置只示意关系。',
      (i) => {
        let art = bench(77, 80, 300, 36, mint) + caption(64, 23, 'd = 0.30 mm')
        art +=
          brace(109, 120, 300, i ? 'L = 1 500 mm' : 'L = 1.5 m', gray) +
          fringes(24, 161, 312, 30, 68, i === 2 ? peach : ivory) +
          brace(180, 202, 248, '3.0 mm', teal)
        if (i === 1) art += label(212, 36, '统一到 mm', teal)
        if (i === 2) art += label(201, 36, '波长 600 nm', brick)
        return art
      },
      [
        [
          '先统一长度单位',
          tex`两个缝的中心距离 $d$、缝到屏的距离 $L$ 和屏上明纹间距 $\Delta x$ 是三个不同的量。将 $L=1.5\ \mathrm m$ 换成 $1500\ \mathrm{mm}$。`,
        ],
        [
          '反求波长',
          tex`$\lambda=d\Delta x/L=0.30\times3.0/1500\ \mathrm{mm}=0.00060\ \mathrm{mm}$。用 $1\ \mathrm{mm}=10^6\ \mathrm{nm}$ 得 $600\ \mathrm{nm}$。`,
        ],
      ],
      236
    )
    workFigure(
      'P17-2_3',
      '六百纳米与四百五十纳米两束光使用同一双缝，中央亮纹重合。缝距零点三零毫米，屏距一点二米。',
      (i) => {
        if (!i) {
          return (
            bench(81, 88, 296, 42, mint) +
            t(80, 24, 'd = 0.30 mm') +
            brace(113, 135, 296, 'L = 1.20 m') +
            dot(58, 182, 6, peach) +
            t(109, 187, '600 nm', brick) +
            dot(223, 182, 6, plum) +
            t(274, 187, '450 nm', plum) +
            caption(180, 217, '从重合的中央亮纹向同一侧找', gray)
          )
        }
        const k = i === 3 ? 0.5 : 1,
          x = 53,
          z = x + 216 * k
        let art = ''
        for (let j = 0; j < 2; j++) {
          const y = 44 + 82 * j,
            d = k * (j ? 54 : 72),
            c = j ? plum : brick
          art +=
            fringes(32, y, 298, 37, d, j ? '#aa9aff' : peach, x) + t(103, y - 13, j ? '450 nm' : '600 nm', c)
          art += t(248, y - 13, `间距 ${round(d / 30)} mm`, c)
          if (i === 2) art += rep(j ? 5 : 4, (m) => label(x + d * m, y + 24, String(m), c, 13))
        }
        const guideLine = (u) =>
          dim(u, 38, u, 50, teal) +
          l(u, 76, u, 97, teal, 1.8) +
          l(u, 117, u, 131, teal, 1.8) +
          l(u, 158, u, 174, teal, 1.8)
        art += guideLine(x)
        if (i > 1) art += guideLine(z) + brace(x, 184, z, i === 3 ? '3.6 mm' : '7.2 mm', teal)
        art += caption(180, 228, i === 3 ? '缝距加倍 · 两列都变密' : '上下分列 · 共用一把尺', gray)
        return art
      },
      [
        [
          '分别算间距',
          tex`由 $\Delta x=L\lambda/d$，两色间距依次为 $2.4\ \mathrm{mm}$ 和 $1.8\ \mathrm{mm}$。图中将两色上下分开，在同一水平尺度下比较。`,
        ],
        [
          '找最小公倍距离',
          tex`从中央亮纹记作零级，解 $2.4m=1.8n$。最小正整数解为 $m=3$、$n=4$，首次再次重合在距离中心 $7.2\ \mathrm{mm}$ 处。`,
        ],
        [
          '只加倍缝距',
          tex`两种光的间距同比例减半，首次重合的两条亮纹仍为三级和四级，重合位置移至 $3.6\ \mathrm{mm}$。`,
        ],
      ],
      243
    )
    workFigure(
      'P17-2_4',
      '双缝与屏之间从空气换成透明液体。光源频率不变，两组明纹共用同一长度单位。',
      (i) => {
        const x = 116
        let art = rep(2, (j) => {
          const d = j ? 48 : 60,
            y = 43 + 92 * j
          return (
            fringes(34, y, 292, 33, d, sun, x) +
            t(73, y - 14, j ? '液体' : '空气', j ? teal : ink) +
            brace(x, y + 45, x + d, j ? '1.6 mm' : '2.0 mm', j ? teal : ink)
          )
        })
        art += dash(x, 36, x, 184, brick, 1.6)
        if (i === 1) art += label(245, 29, 'L、d 均不变', gray) + label(249, 121, '频率不变', gray)
        if (i === 2) art += label(247, 30, '波长比 5 ∶ 4', teal) + label(251, 121, 'n = 1.25', teal)
        return art
      },
      [
        [
          '找出随介质变的量',
          tex`光源频率不变。液体中光速降为 $c/n$，波长也变为空气中波长的 $1/n$。装置尺寸保持不变，明纹间距跟波长同比例缩小。`,
        ],
        [
          '取两种间距的比值',
          tex`波长之比等于明纹间距之比。由 $n=\Delta x_\text{空气}/\Delta x_\text{液}$ 得 $n=2.0/1.6=1.25$。`,
        ],
      ],
      215
    )
  }
})()
