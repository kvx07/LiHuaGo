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

  function ampereWire(x, y, u, v, c = 'sand') {
    const angle = Math.atan2(v - y, u - x) / degree,
      w = Math.hypot(u - x, v - y)
    return g(x, y, panel(0, -6, w, 12, c) + r(5, -3, w - 10, 2, peach), angle)
  }
  function rightAngle(x, y, a, w = 11, c = gray) {
    return g(x, y, p(`M${w} 0V${w}H0`, c, 1.5), a)
  }

  // IEC coils in series and on a common core. Winding marks are schematic.
  function winding(x, y, n = 5, w = 14, c = ink, a = 0) {
    return g(x, y, p('M0 0' + rep(n, () => `a${w / 2} ${w * 0.8} 0 0 1 ${w} 0`), c, 2.2), a)
  }
  function coupled(x, y, h, n1 = 5, n2 = 5) {
    let art = rep(2, (j) => l(x + 6 * j - 3, y - 6, x + 6 * j - 3, y + h + 6, gray, 2.5))
    for (const [j, n] of [n1, n2].entries()) {
      const a = h / n,
        w = Math.min(11, a * 0.8)
      art += p(
        `M${x + (j ? 20 : -20)} ${y}` + rep(n, () => `a${w} ${a / 2} 0 0 ${1 - j} 0 ${a}`),
        j ? teal : rust,
        2.5
      )
    }
    return art
  }
  function ac(x, y) {
    return o(x, y, 18, ivory, ink, 2.2) + sinSpace(x - 11, y, 22, 5, 22, teal)
  }

  function beacon(x, y) {
    return g(
      x,
      y,
      panel(-25, -7, 50, 8, 'slate') +
        panel(-14, -31, 28, 24, 'slate') +
        r(-11, -28, 22, 14, ink) +
        r(-8, -25, 11, 4, mint) +
        panel(-7, -49, 14, 18, 'sand') +
        g(
          0,
          -49,
          p('M17 -26 Q-26 0 17 26L14 20Q-13 0 14 -20Z', ink, 2, ice) +
            l(-2, 2, 18, 0, ink, 2.4) +
            ball(20, 0, 5, 'ochre'),
          -19
        )
    )
  }
  function boat(x, y, shade = 'clay', scale = 1) {
    return g(
      x,
      y,
      crisp(
        r(-20, -17, 39, 5, ink) +
          r(-19, -22, 19, 7, white) +
          r(-22, -25, 24, 4, ink) +
          r(-19, -21, 19, 6, ice) +
          r(-15, -20, 4, 4, blue) +
          r(-6, -20, 4, 4, blue) +
          r(-3, -36, 3, 12, ink) +
          r(0, -35, 12, 7, sun)
      ) +
        p('M-33 -13H31L19 0H-24Z', ink, 2, pal(shade)[2]) +
        l(-27, -8, 22, -8, peach, 2.5) +
        crisp(r(-36, 1, 74, 3, sea) + r(-27, 4, 33, 3, ice) + r(11, 5, 25, 2, sea)),
      0,
      scale
    )
  }
  function water(x, y, width, h) {
    return (
      r(x, y, width, h, '#cfecef') +
      l(x, y, x + width, y, blue, 1.5) +
      rep(Math.floor(width / 41), (j) => r(x + 5 + 41 * j, y + 4 + (j % 3) * 3, 16, 2, white))
    )
  }

  function worker(x, y, k = 2) {
    return g(
      x,
      y,
      tile(
        -8,
        -33,
        [
          '......00000.....',
          '.....0555550....',
          '....055555550...',
          '...05555555550..',
          '..000000000000..',
          '....011999910...',
          '....019999990...',
          '....019099090...',
          '....009999990...',
          '.....0999990....',
          '......00000.....',
          '....00099000....',
          '...0422992240...',
          '..042222222240..',
          '..022522225220..',
          '..022555555220..',
          '..022525525220..',
          '..022555555220..',
          '..022222222220..',
          '..099222222990..',
          '..099000000990..',
          '...0011111100...',
          '....01100110....',
          '....01100110....',
          '....01100110....',
          '....01100110....',
          '....01100110....',
          '....01100110....',
          '....01100110....',
          '....00000000....',
          '...0111001110...',
          '..011110011110..',
          '..000000000000..',
        ],
        [ink, '#345263', teal, sea, mint, honey, rust, gray, ivory, peach],
        1
      ),
      0,
      k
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

  // P18 · Magnetic forces on currents and mobile charges
  {
    fieldFigure(
      'P18-1',
      '分别改变电流方向和磁场方向',
      tex`水平直导线中电流向右，叉号表示匀强磁场垂直纸面向里。由左手定则得安培力向上。导线长度、电流大小、磁感应强度大小均固定。`,
      (i) => {
        const right = i === 0 || i === 3,
          out = i === 2,
          parallel = i === 3
        const up = right !== out
        let art = parallel
          ? rep(3, (j) => arrow(34, 54 + j * 49, 323, 54 + j * 49, teal, 2.2))
          : magnetic(21, 34, 318, 144, out, 9, 4)
        art +=
          ampereWire(31, 106, 327, 106) +
          arrow(right ? 47 : 145, 106, right ? 145 : 47, 106, ivory, 2.4) +
          label(96, 88, 'I', ink)
        art += caption(182, 24, parallel ? 'B 向右' : out ? 'B 向外' : 'B 向里', blue)
        if (!parallel)
          art +=
            arrow(208, 106, 208, up ? 44 : 168, brick, 3.1) +
            label(231, up ? 57 : 165, 'F', brick) +
            point(208, 106)
        art += caption(180, 205, parallel ? '平行时 F = 0' : up ? '安培力向上' : '安培力向下', brick)
        return art
      },
      [
        ['初态'],
        ['只反转电流', '磁场仍向里，电流改向左。安培力改向下，大小保持不变。'],
        ['两者都反转', '以初态为基准，把电流和磁场方向都反转。安培力经历两次反向，最终仍然向上。'],
        [
          '让两方向平行',
          tex`将电流改回向右，磁场也向右。安培力大小 $F=BIL\sin\theta$，电流与磁场平行时，$\theta=0$，导线受安培力为零。`,
        ],
      ],
      222
    )
    workFigure(
      'P18-1_0',
      '水平直导线的电流向右。叉号表示磁场垂直纸面向里。',
      (i) => {
        let art =
          magnetic(19, 24, 322, 148, false, 8, 4) +
          ampereWire(29, 108, 327, 108) +
          arrow(53, 108, 144, 108, ivory, 2.5) +
          label(93, 88, 'I', ink) +
          label(288, 49, 'B 向里', blue)
        if (i === 1)
          art += t(180, 196, '磁场穿入掌心 · 四指向右', teal) + transverse(219, 108, false, teal, 12)
        if (i === 2)
          art +=
            point(210, 108) +
            arrow(210, 108, 210, 33, brick, 3.1) +
            label(236, 51, 'F', brick) +
            rightAngle(210, 108, -90) +
            caption(180, 196, '左手拇指向上', brick)
        if (!i) art += caption(180, 196, '电流向右')
        return art
      },
      [
        [
          '摆好左手',
          '让磁场从掌心穿入，四指顺着电流指向右。导线与磁场互相垂直，安培力同时垂直于这两个方向。',
        ],
        [
          '读出拇指方向',
          '左手的大拇指指向上方，导线受到竖直向上的安培力。若只把导线中电流反向，安培力也会反向。',
        ],
      ],
      211
    )
    workFigure(
      'P18-1_1',
      '长零点五米的直导线电流四安培，电流与零点三特斯拉的匀强磁场成三十度。',
      (i) => {
        const x = 66,
          y = 155,
          [u, v] = xy(x, y, 220, -30)
        let art =
          rep(3, (j) => arrow(22, 45 + j * 55, 337, 45 + j * 55, light, 2)) +
          caption(61, 29, 'B = 0.30 T', teal)
        art +=
          ampereWire(x, y, u, v) +
          arrow(...xy(x, y, 48, -30), ...xy(x, y, 144, -30), white, 2.4) +
          label(144, 94, '4 A') +
          label(213, 47, '0.50 m') +
          arrow(x, y, u, y, teal, 2.2) +
          arc(x, y, 53, -30, 0, ink) +
          label(145, 141, '30°') +
          point(x, y)
        if (i) art += dim(u, v, u, y, brick) + rightAngle(u, y, 180) + label(301, 98, '0.25 m', brick)
        if (i === 1) art += caption(180, 196, '垂直磁场的投影长度', brick)
        if (i === 2) art += transverse(82, 97, false, brick, 12) + caption(180, 196, '安培力 0.30 N', brick)
        return art
      },
      [
        [
          '投影到垂直方向',
          tex`把导线沿磁场和垂直磁场的方向分解。垂直分量对应的长度 $L\sin30^\circ=0.25\ \mathrm m$。`,
        ],
        [
          '乘磁感应强度和电流',
          tex`$F=BI(L\sin30^\circ)=0.30\times4\times0.25\ \mathrm N=0.30\ \mathrm N$。按图中所选方向，安培力垂直纸面向里。`,
        ],
      ],
      213
    )
    workFigure(
      'P18-1_2',
      '半圆弧半径十厘米，电流五安培，磁感应强度零点四特斯拉，磁场垂直弧面。示意取向里。',
      (i) => {
        const x = 180,
          y = 144,
          a = 84
        let art =
          magnetic(13, 19, 334, 143, false, 9, 4) +
          arc(x, y, a, 180, 360, ink, 8) +
          arc(x, y, a, 180, 360, peach, 4)
        art +=
          arcArrow(x, y, a, 205, 247, ink, 2.7) +
          (!i ? arcArrow(x, y, a + 17, 205, 249, brick, 2.4) : '') +
          label(60, 67, '5 A', brick) +
          label(277, 37, '0.40 T', blue)
        art += point(96, y) + point(264, y)
        if (!i)
          art +=
            dim(x, y, ...xy(x, y, a, 305), ink) +
            label(229, 121, '10 cm') +
            caption(180, 194, '半圆弧 · 磁场向里', gray)
        if (i === 1) {
          for (const angle of [216, 243, 270, 297, 324])
            art += arrow(...xy(x, y, a, angle), ...xy(x, y, a + 34, angle), teal, 2.4)
          art += arrow(96, y, 264, y, ink, 2.3) + brace(96, 172, 264, '端点连线 20 cm')
        }
        if (i === 2)
          art +=
            arrow(96, y, 264, y, ink, 2.5) +
            arrow(x, y, x, y - 68, brick, 2.8) +
            label(208, 98, 'F', brick) +
            caption(180, 194, '合力大小 0.40 N', brick)
        return art
      },
      [
        [
          '把小段电流首尾相加',
          '在匀强磁场中，把各小段的安培力作矢量和，结果等于从电流起点直连终点的直导线受力。半圆弧对应一条直径。',
        ],
        [
          '用直径算合力',
          tex`端点距离 $L=2r=0.20\ \mathrm m$，且垂直磁场。$F=BIL=0.40\times5\times0.20\ \mathrm N=0.40\ \mathrm N$。箭头仅表示合力方向，未求作用线。`,
        ],
      ],
      213
    )
    workFigure(
      'P18-1_3',
      '斜面角三十度。侧视导轨，导体棒静止，磁场垂直斜面，安培力沿斜面向上。',
      (i) => {
        const x = 170,
          y = 98,
          R = 12,
          a = x + R / 2,
          b = y + (R * Math.sqrt(3)) / 2
        const left = xy(a, b, 150, 150)
        let art =
          g(a, b, shelf(-150, 0, 152, 8, 'slate'), -30) +
          l(...left, 223, left[1], gray, 1.7) +
          arc(...left, 57, -30, 0, gray, 1.5) +
          label(left[0] + 88, left[1] - 16, '30°') +
          o(x, y, R, ivory, ink, 2) +
          transverse(x, y, false, ink, R - 3)
        art +=
          (i === 2
            ? arrow(77, 59, 105, 107.5, teal, 2.5)
            : arrow(105, 127, ...xy(105, 127, 56, -120), teal, 2.5)) + label(63, 74, 'B', teal)
        if (i)
          art +=
            arrow(x, y, ...xy(x, y, 80, 90), ink, 2.3) +
            label(194, 176, 'mg') +
            arrow(x, y, ...xy(x, y, 80 * Math.cos(30 * degree), -120), blue, 2.4) +
            label(117, 33, 'N', blue)
        if (i === 1) art += arrow(x, y, ...xy(x, y, 40, 150), gray, 2.5)
        art +=
          arrow(x, y, ...xy(x, y, 40, i === 2 ? 150 : -30), brick, 2.9) +
          label(i === 2 ? 124 : 214, i === 2 ? 115 : 64, 'F', brick)
        if (i === 2) art += arrow(298, 119, ...xy(298, 119, 80, 150), teal, 2.8) + label(315, 123, 'a', teal)
        if (!i) art += caption(94, 27, '质量 0.10 kg') + caption(267, 174, '轨距 0.50 m')
        if (i === 1) art += label(265, 129, 'B = 0.25 T', teal)
        art += caption(180, 216, i === 2 ? '向下加速 10 m/s²' : '电流向里 · 4 A', i === 2 ? teal : ink)
        return art
      },
      [
        [
          '沿斜面列平衡式',
          tex`图示取初始磁场垂直斜面向外，电流向纸内。灰箭头为重力沿斜面的分力，大小 $mg\sin30^\circ=0.50\ \mathrm N$。平衡时 $BIL=0.50\ \mathrm N$，得 $B=0.25\ \mathrm T$。`,
        ],
        [
          '只反转磁场',
          tex`安培力大小仍为 $0.50\ \mathrm N$，沿斜面向下，与重力沿斜面的分力同向。$a=(0.50+0.50)/0.10=10\ \mathrm{m/s^2}$，沿斜面向下。`,
        ],
      ],
      232
    )
    workFigure(
      'P18-1_4',
      '磁铁在秤上，直导线由秤外独立支架固定。通入三安培电流后，秤的读数增加十二克。',
      (i) => {
        let art =
          panel(57, 153, 247, 55, 'slate') +
          shelf(47, 145, 313, 10, 'slate') +
          meterFace(181, 181, '+12 g', 97, 38, 'jade')
        art +=
          panel(83, 117, 192, 28, 'slate') +
          panel(83, 51, 39, 78, i === 2 ? 'clay' : 'slate') +
          panel(236, 51, 39, 78, i === 2 ? 'azure' : 'slate')
        art += t(33, 89, '磁铁', gray) + caption(180, 26, '导线由外架固定')
        art += o(178, 81, 11, peach, ink, 2.5)
        if (i) art += arrow(212, 120, 212, 154, brick, 2.8) + label(265, 141, '0.12 N', brick)
        if (i === 2) {
          art +=
            t(103, 81, 'N', white) +
            t(256, 81, 'S', white) +
            dot(178, 81, 4, ink) +
            arrow(178, 69, 178, 35, teal, 2.7) +
            label(222, 50, '0.12 N', teal)
          art += arrow(125, 101, 233, 101, teal, 2.4) + label(176, 119, '0.20 T', teal)
        } else art += label(173, 109, 'I = 3.0 A') + caption(181, 233, '有效导线长 0.20 m', gray)
        if (i === 2) art += caption(181, 233, '导线与磁铁受到等大反向的作用力', teal)
        return art
      },
      [
        [
          '先研究秤上的磁铁',
          tex`秤显示的是质量的增加量。多出的支持力为 $\Delta N=0.012\times10=0.12\ \mathrm N$，因此磁铁受到一个向下的附加作用力。导线及支架不在秤上。`,
        ],
        [
          '再看导线',
          tex`由相互作用，导线受向上的安培力。电流与磁场垂直，$B=F/(IL)=0.12/(3.0\times0.20)=0.20\ \mathrm T$。图示取磁场向右、电流向外这一种可能组合。`,
        ],
      ],
      248
    )
  }

  {
    // Entry is tangent to +x. With positive q and B into the page the orbit
    // rises, so the SVG central angle decreases from +90 degrees.
    function orbit(x, y, a, theta, c = teal) {
      const end = 90 - theta
      return (
        arc(x, y - a, a, 90, end, c, 2.9) +
        arrow(...xy(x, y - a, a, 90 - 0.42 * theta), ...xy(x, y - a, a, 90 - 0.57 * theta), c, 2.8, 9)
      )
    }
    function boundary(i) {
      const x = 79,
        y = 178,
        a = i === 1 ? 100 : 50,
        w = 60,
        V = i ? 2 : 1
      const theta = w < a ? Math.asin(w / a) / degree : 180,
        [u, v] = xy(x, y - a, a, 90 - theta)
      let art =
        magnetic(x, 23, w, 178, false, 2, 6) +
        l(x, 23, x, 201, teal, 1.8) +
        l(x + w, 23, x + w, 201, teal, 1.8)
      art +=
        orbit(x, y, a, theta) +
        point(x, y) +
        point(u, v) +
        dot(x, y - a, 4, ink) +
        dash(x, y, x, y - a) +
        dash(x, y - a, u, v)
      art += arrow(x - 26 * V, y, x, y, ink, 2.3) + arrow(u, v, ...xy(u, v, V * 26, -theta), brick, 2.5)
      art += brace(x, 207, x + w, '12 cm') + label(x - 19, y - a + 4, 'O')
      art += caption(243, 38, ['速率 v，磁场 B', '速率 2v，磁场 B', '速率 2v，磁场 2B'][i])
      art += t(249, 74, i === 1 ? '半径 20 cm' : '半径 10 cm', teal)
      art += label(260, 109, i === 1 ? '先碰右边界' : '回到左边界', teal)
      art += label(251, 151, i === 1 ? '转约 37°' : '转过 180°', brick)
      if (i === 2) art += caption(251, 189, '用时是初态的一半', brick)
      return art
    }
    fieldFigure(
      'P18-2',
      '用边界截出粒子实际走过的圆弧',
      tex`正粒子向右水平进入向里的匀强磁场。由洛伦兹力方向确定圆心 O 在入口正上方。磁场宽 $12\ \mathrm{cm}$，大于轨道半径，粒子会沿半圆回到左边界。`,
      boundary,
      [
        ['初态'],
        [
          '只加倍速率',
          tex`垂直入射时 $r=mv/(qB)$。速率加倍后半径为 $20\ \mathrm{cm}$，第一次碰到的是右边界。所转角度满足 $\sin\theta=12/20$，约 $37^\circ$。`,
        ],
        [
          '两者都加倍',
          tex`速率和磁感应强度都加倍，轨道半径不变，走过的弧长相同。速度是最初的两倍，所以在场时间减半。`,
        ],
      ],
      241
    )
    workFigure(
      'P18-2_0',
      '电子水平向右射入磁场，磁场垂直纸面向里。此后只受磁场力。',
      (i) => {
        const x = 110,
          y = 56,
          a = 88
        let art =
          magnetic(x, 20, 229, 186, false, 6, 5) +
          label(276, 47, 'B 向里', blue) +
          arrow(27, y, x - 10, y, ink, 2.5) +
          t(65, 42, 'v') +
          charge(x, y, -1, 10) +
          t(68, 83, '电子', blue)
        if (i)
          art +=
            arrow(x, y + 13, x, y + 64, brick, 2.8) +
            label(x + 16, 110, 'F', brick) +
            rightAngle(x, y, 90, 16, brick)
        if (i === 1) art += label(241, 124, '负电荷', brick) + label(241, 150, '初始受力向下', brick)
        if (i === 2) {
          art += arc(x, y + a, a, -83, 0, teal, 2.8) + dot(x, y + a, 4, ink) + dot(x + a, y + a, 4, teal)
          art +=
            arrow(x + a, y + a, x + a, y + a + 73, ink, 2.5) +
            label(x + a + 18, 196, 'v') +
            arrow(x + a, y + a, x + a - 51, y + a, brick, 2.8) +
            label(x + a - 25, y + a - 12, 'F', brick) +
            rightAngle(x + a, y + a, 90)
          art += label(274, 185, '速率不变', teal)
        }
        return art
      },
      [
        [
          '先看电荷的正负',
          '按正电荷向右运动判断，会受向上的磁场力。电子带负电，刚进入时的洛伦兹力方向相反，指向下方。',
        ],
        [
          '再看力是否做功',
          '磁场力始终与瞬时速度垂直，只改变速度方向，不做功。图中取四分之一圆弧，两根速度箭头等长，表示速率不变。',
        ],
      ],
      229
    )
    workFigure(
      'P18-2_1',
      '粒子垂直磁场射入，已知比荷的大小和入射速率。图示任选正电荷和向里的磁场。',
      (i) => {
        const x = 132,
          y = 170,
          a = 82
        let art =
          magnetic(94, 24, 247, 171, false, 6, 4) +
          charge(x, y, 1, 9) +
          arrow(23, y, x - 10, y, ink, 2.3) +
          label(63, 155, '2 × 10⁶ m/s') +
          label(255, 55, 'B = 0.20 T', blue)
        if (!i) art += caption(184, 217, '比荷大小 5 × 10⁷ C/kg')
        if (i) {
          art +=
            orbit(x, y, a, 90) +
            dash(x, y, x, y - a) +
            point(x, y - a) +
            arrow(x, y - 11, x, y - 60, brick, 2.7) +
            label(x - 17, y - 45, 'F', brick) +
            dim(x, y - a, x + a, y - a, teal) +
            label(x + a / 2, y - a - 10, i === 1 ? 'r' : '20 cm', teal)
          art += caption(182, 217, i === 1 ? '洛伦兹力提供向心力' : '0.20 m = 20 cm', teal)
        }
        return art
      },
      [
        [
          '列向心力方程',
          tex`取电荷量大小。磁场力提供向心力，$|q|vB=mv^2/r$。两边约去一个 $v$ 就能直接使用比荷。`,
        ],
        [
          '直接代比荷',
          tex`$r=v/[(|q|/m)B]$。分母为 $10^7\ \mathrm{s^{-1}}$，半径是 $0.20\ \mathrm m=20\ \mathrm{cm}$。`,
        ],
      ],
      231
    )
    workFigure(
      'P18-2_2',
      '右半平面有垂直纸面向里的匀强磁场，正粒子从原点水平向右射入，轨道半径十二厘米。',
      (i) => {
        const x = 108,
          y = 188,
          a = 72
        let art = magnetic(x, 14, 220, 174, false, 6, 5) + axis(x, y, 339, 14, 'x', 'y', 205, 26)
        art += arrow(35, y, x, y, ink, 2.6) + label(x - 16, y + 20, 'O') + point(x, y)
        art += label(245, 36, 'B 向里', blue) + t(i ? 40 : 66, 174, '正粒子', brick)
        if (i) {
          art +=
            arrow(x, y, x, y - 46, brick, 2.7) +
            dot(x, y - a, 4.3, teal) +
            label(x + 18, y - a + 3, 'C', teal)
          art += dim(76, y - a, 76, y, teal) + label(42, y - a / 2, '12 cm', teal)
        } else art += label(248, 152, 'r = 12 cm')
        if (i === 1) art += label(219, 127, '圆心在 y 轴上', teal)
        if (i === 2)
          art +=
            orbit(x, y, a, 180) +
            dot(x, y - 2 * a, 4, brick) +
            arrow(x, y - 2 * a, 37, y - 2 * a, ink, 2.5) +
            dim(76, y - 2 * a, 76, y - a, teal) +
            label(42, y - 1.5 * a, '12 cm', teal) +
            label(226, 126, 'y = 24 cm', teal)
        return art
      },
      [
        ['把圆心钉在边界上', '入射时磁场力向上，圆心 C 在原点正上方。入口与圆心的距离是半径 12 cm。'],
        [
          '找第一次返回',
          '粒子只能在右半平面画圆弧。第一次返回 y 轴时刚好走过半圆，入口和出口的距离是一条直径，出口纵坐标为 24 cm。',
        ],
      ],
      222
    )
    workFigure(
      'P18-2_3',
      '沿正 x 方向射入宽零点三米的条形磁场。磁场垂直纸面向里，轨道半径零点五米。',
      (i) => {
        const x = 99,
          y = 174,
          a = 136,
          w = 0.6 * a,
          u = x + w,
          v = y - 0.2 * a,
          theta = Math.asin(0.6) / degree
        let art =
          magnetic(x, 20, w, 154, false, 3, 5) +
          l(u, 18, u, y, blue, 1.7) +
          axis(x, y, 323, 11, 'x', 'y', 180, 26)
        art += brace(x, 193, u, '0.30 m') + arrow(24, y, x, y, ink, 2.6) + point(x, y) + label(84, 194, 'O')
        if (!i)
          art += label(264, 63, 'r = 0.50 m') + label(264, 96, '正粒子') + label(264, 127, '2 × 10⁶ m/s')
        if (i) {
          art +=
            orbit(x, y, a, theta) +
            point(u, v) +
            point(x, y - a) +
            label(x - 32, y - a + 5, 'C') +
            l(x, y - a, u, v, teal, 1.8) +
            dash(x, v, u, v) +
            rightAngle(x, v, -90)
          art += arc(x, y - a, 40, 90 - theta, 90, brick) + label(x + 19, y - a + 57, 'θ', brick)
          art += label(58, 96, '0.50 m', gray) + dim(85, y - a, 85, y, gray)
        }
        if (i === 1) art += label(266, 73, 'sin θ = 0.60', brick) + label(261, 108, 'θ ≈ 37°', brick)
        if (i >= 2)
          art +=
            dash(u, v, u + 98, v) +
            arrow(u, v, ...xy(u, v, 104, -theta), brick, 2.6) +
            rightAngle(u, v, 270 - theta) +
            arc(u, v, 42, -theta, 0, brick) +
            label(u + 65, v - 10, '37°', brick) +
            dim(285, v, 285, y, teal) +
            label(313, 158, '0.10 m', teal)
        if (i === 2) art += label(259, 50, '出口速度沿切线', teal)
        if (i === 3) art += label(260, 54, '约 1.6 × 10⁻⁷ s', teal)
        return art
      },
      [
        [
          '判断先碰哪边',
          tex`圆心 C 在 $y$ 轴正半轴。场宽小于半径，先从右侧离开。$\sin\theta=0.30/0.50=0.60$，所以 $\theta\approx37^\circ$。`,
        ],
        [
          '沿半径找坐标',
          tex`出口纵坐标 $y=r(1-\cos\theta)=0.10\ \mathrm m$，横坐标为 $0.30\ \mathrm m$。速度垂直半径，方向向右上，与正 $x$ 轴约成 $37^\circ$。`,
        ],
        [
          '只取场内圆弧',
          tex`速度转角等于半径转角，弧长约为整圆周的 $37/360$。用时 $t=(37/360)(2\pi r/v)$，约 $1.6\times10^{-7}\ \mathrm s$。`,
        ],
      ],
      226
    )
    workFigure(
      'P18-2_4',
      '粒子从 A 沿圆弧走到 B，速度方向连续转过六十度，A、B 间直线距离十二厘米。',
      (i) => {
        const x = 177,
          y = 24,
          a = 132,
          [u, v] = xy(x, y, a, 120),
          z = u + a
        let art = arc(x, y, a, 60, 120, teal, 3.1) + point(u, v) + point(z, v)
        art += arrow(u, v, ...xy(u, v, 64, 30), ink, 2.3) + arrow(z, v, ...xy(z, v, 64, -30), ink, 2.3)
        art +=
          label(u - 14, v + 5, 'A') +
          label(z + 15, v + 5, 'B') +
          l(u, v, z, v, gray, 1.5) +
          label(x, v - 6, '12 cm', gray)
        if (!i) art += t(179, 35, '速度方向转过 60°') + t(179, 72, '速率 2.0 × 10⁶ m/s')
        if (i) {
          art +=
            l(x, y, u, v, teal, 2.1) +
            l(x, y, z, v, teal, 2.1) +
            dot(x, y, 4, teal) +
            arc(x, y, 37, 60, 120, brick) +
            label(x, y + 60, '60°', brick)
          art += rightAngle(u, v, -60) + rightAngle(z, v, 240)
        }
        if (i === 1)
          art +=
            label(114, 74, 'r', teal) +
            label(244, 74, 'r', teal) +
            caption(180, 208, '正三角形 · 半径 12 cm', teal)
        if (i === 2) art += label(92, 67, '弧长 0.1256 m', teal) + caption(180, 208, '在场时间 62.8 ns', teal)
        return art
      },
      [
        [
          '弦长还原半径',
          tex`入口、出口速度都与对应半径垂直，圆心角也是 $60^\circ$。两条半径与弦组成正三角形，$r=12\ \mathrm{cm}$。`,
        ],
        [
          '用弧长除速率',
          tex`实际路程为六分之一圆周，$s=2\pi r/6=0.1256\ \mathrm m$。取 $\pi=3.14$，时间 $t=s/v=62.8\ \mathrm{ns}$。`,
        ],
      ],
      224
    )
  }

  {
    function selector(x, y, w, h) {
      return magnetic(x, y, w, h, false, 7, 4) + electrode(x, y - 13, w, 1) + electrode(x, y + h, w, -1)
    }
    function forces(x, y, q, ratio = 1, k = 38) {
      const e = k * q,
        b = -e * ratio
      return (
        arrow(x, y, x, y + e, brick, 2.8) +
        label(x - 24, y + e + 4, 'F电', brick, 13) +
        arrow(x, y, x, y + b, blue, 2.8) +
        label(x + 24, y + b + 4, 'F磁', blue, 13) +
        charge(x, y, q, 8)
      )
    }
    fieldFigure(
      'P18-3',
      '改变入射速率，找出能沿中线通过的粒子',
      tex`磁场向里，电场向下，粒子从左侧水平射入。只在入口画两种力。取 $v_0=E/B$，此速率下两力等大、反向，粒子保持原来的匀速直线运动。`,
      (i) => {
        // In uniform crossed fields, use the exact path from Lorentz's law.
        // x and y are scaled by the drift speed divided by cyclotron frequency.
        const q = i === 3 ? -1 : 1,
          v = [1, 0.7, 1.3, 1][i]
        const x = 75,
          y = 114,
          w = 224,
          h = 136,
          k = 154
        const path = (a) => [x + k * (a + (v - 1) * Math.sin(a)), y - q * k * (v - 1) * (1 - Math.cos(a))]
        let lo = 0,
          hi = Math.PI
        for (let j = 0; j < 36; j++) {
          const a = (lo + hi) / 2
          if (path(a)[0] > x + w) hi = a
          else lo = a
        }
        const [u, z] = path(lo)
        let art = selector(x, y - h / 2, w, h) + dash(x, y, x + w + 32, y) + curve(path, 0, lo, teal, 2.7, 60)
        art += arrow(x - 44 * v, y, x, y, ink, 2.3) + forces(x, y, q, v, 41) + dot(u, z, 4, teal)
        art += rep(2, (j) => panel(x + w + 8, y - 70 + j * 81, 12, 59, 'slate'))
        art +=
          v === 1
            ? arrow(u, z, u + 38, z, teal, 2.5)
            : l(
                u,
                z,
                u + 8,
                z + (8 * (-q * (v - 1) * Math.sin(lo))) / (1 + (v - 1) * Math.cos(lo)),
                teal,
                2.5
              )
        art += caption(180, 23, ['正粒子 · v₀', '正粒子 · 0.7 v₀', '正粒子 · 1.3 v₀', '负粒子 · v₀'][i])
        art += caption(180, 226, ['沿中线通过', '起初向下偏', '起初向上偏', '两力都反向 · 仍走直线'][i], teal)
        return art
      },
      [
        ['平衡速率'],
        [
          '减慢',
          tex`入射速率小于 $E/B$，入口处磁场力较小，正粒子向下偏。速度改变后，磁场力的方向和大小也会变。只比较刚进入时的两根箭头。`,
        ],
        [
          '加快',
          tex`入射速率大于 $E/B$，正粒子刚进入时磁场力较大，先向上偏。由于电场还可以做功，这段曲线不能直接当作匀速圆周运动。`,
        ],
        [
          '只改为负电',
          tex`恢复平衡速率。电荷反号后电场力和磁场力同时反向，仍互相抵消。由 $|q|E=|q|vB$ 可看出，选速条件与电荷量大小、质量无关。`,
        ],
      ],
      243
    )
    workFigure(
      'P18-3_0',
      '第一种带电粒子水平穿过正交电场和磁场，没有偏转。再换成带相反电荷的粒子，两次速度相同。',
      (i) => {
        const q = i === 2 ? -1 : 1
        let art = selector(42, 47, 273, 118) + t(178, 24, '磁场向里 · 电场向下', gray)
        art += arrow(15, 106, 101, 106, ink, 2.3) + t(27, 93, 'v')
        if (!i)
          art +=
            l(101, 106, 339, 106, teal, 2.5) +
            charge(113, 106, 1, 8) +
            caption(181, 210, '先以正电荷直穿为例')
        if (i)
          art +=
            l(101, 106, 339, 106, teal, 2.4) +
            forces(155, 106, q, 1, 42) +
            caption(180, 210, q > 0 ? '正电荷 · 两力平衡' : '负电荷 · 两力仍平衡', teal)
        return art
      },
      [
        [
          '先看直穿条件',
          tex`图中选正电荷作为第一种粒子。磁场力向上，电场力向下，恰好抵消。由 $|q|E=|q|vB$ 得 $E=vB$。`,
        ],
        [
          '再换电性',
          '电荷反号，两种力同时反向。即使第二个粒子的电荷量大小不同，两种力仍按同一比例改变。它也能以原速度沿直线匀速通过。',
        ],
      ],
      226
    )
    workFigure(
      'P18-3_1',
      '速度选择器中，电场强度六万伏每米，磁感应强度零点三特斯拉。粒子沿中线穿过。',
      (i) => {
        let art = selector(30, 49, 299, 119) + label(184, 27, 'E = 6 × 10⁴ V/m', brick)
        art += arrow(13, 108, 346, 108, teal, 2.8) + label(266, 85, 'B = 0.30 T', blue)
        if (i) art += forces(119, 108, 1, 1, 41)
        if (i === 1) art += caption(180, 213, '|q| E = |q| v B', teal)
        if (i === 2) art += caption(180, 213, '2 × 10⁵ m/s = 200 km/s', teal)
        if (!i) art += caption(180, 213, '速度方向保持不变')
        return art
      },
      [
        [
          '消去电荷量',
          tex`以正粒子为例，电场力向下，磁场力向上。粒子匀速直穿，故 $|q|E=|q|vB$，得 $v=E/B$。`,
        ],
        [
          '按题目单位作答',
          tex`$v=6\times10^4/0.30=2\times10^5\ \mathrm{m/s}$。每千米等于一千米，除以 1000 得 $200\ \mathrm{km/s}$。`,
        ],
      ],
      229
    )
    workFigure(
      'P18-3_2',
      '两种一价正离子从静止经相同电压加速，在同一匀强磁场中各走半圆。落点离入口分别为二十、三十厘米。',
      (i) => {
        const x = 144,
          y = 183
        let art =
          magnetic(x, 16, 188, 180, false, 5, 5) + l(x, 16, x, 196, ink, 2.3) + label(247, 44, 'B 向里', blue)
        art += rep(2, (j) => {
          const a = j ? 78 : 52,
            c = j ? brick : teal,
            k = j ? 42 : 93
          let row =
            arc(x, y - a, a, -90, 90, c, 2.6) +
            dot(x, y - 2 * a, 4.2, c) +
            dim(k, y - 2 * a, k, y, c) +
            dash(k, y - 2 * a, x, y - 2 * a, c) +
            label(k, y - a, j ? '30 cm' : '20 cm', c)
          if (i === 1)
            row += dim(x, y - a, x + a, y - a, c) + label(x + a + 40, y - a + 5, j ? '15 cm' : '10 cm', c)
          if (i === 2) row += label(x + a + 38, y - a + 4, j ? 'm₂' : 'm₁', c)
          return row
        })
        art += arrow(103, y, x, y, ink, 2.5) + label(174, 192, '入口') + dash(42, y, 99, y)
        art += caption(
          180,
          219,
          ['同一加速电压 · 同为 +e', '落点距离是直径', '质量比 m₂ / m₁ = 2.25'][i],
          i ? teal : ink
        )
        return art
      },
      [
        [
          '从直径得到半径',
          tex`两条轨迹在入口处相切，各自转过 $180^\circ$ 回到边界。半径分别为 10 cm、15 cm，半径比为 $3/2$。`,
        ],
        [
          '辨认同电压加速',
          tex`从静止加速有 $qU=mv^2/2$，在磁场中 $r=mv/(qB)$。消去速率得到 $m=qB^2r^2/(2U)$，质量比为 $(3/2)^2=2.25$。`,
        ],
      ],
      234
    )
    function cyclotron(i) {
      if (i === 3) {
        let art =
          axis(46, 160, 307, 23, 'N', 'r²') + dash(46, 58, 288, 58, brick, 1.8) + label(29, 63, 'R²', brick)
        for (const [j, k] of [1, 2].entries()) {
          const c = j ? brick : blue
          art += rep(8 / k, (n) => dot(46 + 30 * (n + 1), 160 - 12.75 * k * (n + 1), 4, c))
          art +=
            l(46, 160, 46 + (30 * 8) / k, 58, c, 1.6, '5 4') + label(j ? 143 : 236, 43, j ? '2U' : 'U', c)
        }
        art +=
          caption(180, 197, 'N 为加速次数 · 每次能量增量固定', gray) +
          caption(180, 223, '同一半径上限 R', teal)
        return art
      }
      const x = 173,
        y = 112,
        R = 88
      let art = ''
      for (const side of [-1, 1]) {
        art += p(
          `M${x + side * 4} ${y - R}a${R} ${R} 0 0 ${side > 0 ? 1 : 0} 0 ${2 * R}Z`,
          ink,
          2.2,
          '#ddeeea'
        )
        for (let a = -2; a <= 2; a++)
          for (let b = 1; b <= 2; b++) {
            if (a * a + b * b > 6) continue
            art += transverse(x + side * b * 29, y + a * 33, false, '#76a9a4', 5)
          }
      }
      art += caption(55, 24, 'B = 0.40 T', blue)
      if (!i)
        art +=
          charge(x, y, 1, 8) +
          dim(x + 4, y, x + 4 + R, y, teal) +
          label(230, 102, '0.50 m', teal) +
          label(258, 206, '狭缝', gray) +
          l(173, 188, 229, 202, gray, 1.4)
      if (i === 1) {
        let yy = y
        for (let j = 1; j <= 3; j++) {
          const side = j % 2 ? 1 : -1,
            a = 30 * Math.sqrt(j),
            z = yy - side * a,
            b = side > 0 ? 90 : -90
          art +=
            arc(x, z, a, b - 180, b, j % 2 ? brick : teal, 2.6) +
            arrow(x - side * 17, yy, x + side * 17, yy, j % 2 ? brick : teal, 2.9)
          yy -= 2 * side * a
        }
        art += dot(x, y, 4, ink) + label(91, 216, '每半圈过缝', teal) + label(257, 216, '电场反向', brick)
      }
      if (i === 2)
        art +=
          arc(x + 4, y, R - 2, -90, 90, brick, 3.2) +
          arrow(x + 4, y, x + 4 + R - 2, y, brick, 2.5) +
          label(224, 103, 'R', brick) +
          label(183, 215, 'v 上限 = 1.0 × 10⁷ m/s', teal)
      return art
    }
    workFigure(
      'P18-3_3',
      '回旋加速器用半径零点五米的两只 D 形盒。磁感应强度零点四特斯拉，正离子从中心开始加速。',
      cyclotron,
      [
        [
          '半周同步',
          tex`非相对论条件下 $T=2\pi m/(qB)$。每半圈过一次缝，电场也要反向一次。基频 $f=1/T=10^7/\pi\ \mathrm{Hz}$。图示等能量增量的前几段，过缝箭头表示加速方向。`,
        ],
        [
          '用半径定上限',
          tex`由 $r=mv/(qB)$ 和 $r\le R$ 得 $v_{\max}=qBR/m$。代入比荷、磁场和半径得 $1.0\times10^7\ \mathrm{m/s}$，忽略盒缝宽度。`,
        ],
        [
          '再提高电压',
          tex`理想化为初动能忽略、每次过缝均增加 $qU$，则 $r^2$ 随过缝次数均匀增加。图示两种电压的示例。电压加倍会减少所需次数，半径和速率上限都不变。`,
        ],
      ],
      239
    )
    workFigure(
      'P18-3_4',
      '质谱装置先用正交电磁场选速，再让离子进入另一磁场走半圆。入口到探测器距离为十六厘米。',
      (i) => {
        const x = 213,
          y = 158,
          a = 61
        let art =
          selector(24, 122, 154, 72) + magnetic(x, 17, 126, 173, false, 4, 5) + l(x, 17, x, 191, ink, 2.1)
        art +=
          arrow(12, y, x, y, ink, 2.5) +
          arc(x, y - a, a, -90, 90, teal, 2.7) +
          point(x, y) +
          panel(x - 5, y - 2 * a - 7, 10, 14, 'ochre')
        art +=
          label(274, 184, 'B₂ = 0.50 T', blue) +
          caption(93, 47, 'E = 4.0 × 10⁴ V/m', brick) +
          t(94, 77, 'B₁ = 0.20 T', blue)
        if (!i) art += dim(x - 16, y - 2 * a, x - 16, y, ink) + label(194, y - a, '16 cm')
        if (i === 1) art += label(101, 147, '2 × 10⁵ m/s', teal)
        if (i === 2)
          art +=
            dot(x, y - a, 4, teal) + dim(x, y - a, x + a, y - a, teal) + label(244, y - a - 10, '8 cm', teal)
        art += caption(
          180,
          231,
          i === 2 ? '比荷大小 5 × 10⁶ C/kg' : '左侧选速 · 右侧分析',
          i === 2 ? teal : gray
        )
        return art
      },
      [
        [
          '在第一区定速',
          tex`选速器中平衡给出 $v=E/B_1$，故 $v=4.0\times10^4/0.20=2.0\times10^5\ \mathrm{m/s}$。图示按正离子画出弯曲方向。`,
        ],
        [
          '在第二区定比荷',
          tex`16 cm 是直径，半径为 $0.080\ \mathrm m$。由 $|q|/m=v/(B_2r)$ 得 $5.0\times10^6\ \mathrm{C/kg}$，故填 5。`,
        ],
      ],
      247
    )
  }

  // P19 · Electromagnetic induction
  {
    function ring(x, y, a, fieldOut, turn = 0) {
      let art = o(x, y, a, '#e3f5ee', ink, 6) + o(x, y, a, 'none', peach, 2.5)
      art += rep(6, (k) => transverse(...xy(x, y, a * 0.64, k * 60), fieldOut, gray, 5))
      if (turn) {
        const rot = turn === 1 ? -1 : 1
        art +=
          arcArrow(x, y, a + 9, 15 * rot, 162 * rot, blue, 2.6) +
          arcArrow(x, y, a + 9, 195 * rot, 342 * rot, blue, 2.6)
      }
      return art
    }
    fieldFigure(
      'P19-1',
      '在同一只线圈上比较磁通量的改变量与变化快慢',
      tex`每匝磁通量向外为正。线圈 20 匝，总电阻 $4\ \Omega$，忽略自感。向外磁通量减小，感应场也向外，所以电流逆时针。取逆时针为正，净电量为 $+10\ \mathrm{mC}$。`,
      (i) => {
        const start = [3, 1, 1, 2][i],
          end = [1, 3, 3, 2][i],
          dt = i === 2 ? 25 : 50
        const X = (t) => 36 + t * 2.44,
          Y = (a) => 161 - 34 * a,
          I = (-5 * (end - start)) / dt
        let art = axis(36, 161, 176, 38, '', '') + t(77, 27, 'Φ / mWb', gray) + t(113, 199, 't / ms', gray)
        art +=
          l(X(0), Y(start), X(dt), Y(end), teal, 2.7) +
          dash(X(dt), Y(end), X(dt), 161) +
          dash(36, Y(end), X(dt), Y(end)) +
          dot(X(0), Y(start), 4, ink) +
          dot(X(dt), Y(end), 4, ink)
        for (const j of new Set([start, end])) art += t(19, Y(j) + 5, String(j))
        art += t(34, 179, '0', gray, 13) + t(X(dt), 179, String(dt), gray, 13)
        art +=
          ring(263, 104, 51, true, Math.sign(I)) +
          caption(264, 24, I === 0 ? '无感应电流' : I > 0 ? '逆时针' : '顺时针', blue) +
          label(263, 109, '原场', gray) +
          t(263, 189, `I = ${sign(I)} A`, blue)
        art += caption(180, 231, `净电量 ${sign(-5 * (end - start))} mC`, teal)
        return art
      },
      [
        ['向外减弱'],
        [
          '改为增强',
          tex`磁通量由 $+1$ 增至 $+3\ \mathrm{mWb}$，变化方向反转。感应场要指向纸内，电流改为顺时针。带符号的净电量为 $-10\ \mathrm{mC}$。`,
        ],
        ['增强用时减半', '磁通量的改变量不变，用时减半。电动势和电流的大小都加倍，通过的净电荷量保持不变。'],
        [
          '保持不变',
          '磁通量保持在 2 mWb 时，图线斜率为零。即使磁通量非零，闭合回路中也没有由它产生的感应电流。',
        ],
      ],
      247
    )
    workFigure(
      'P19-1_0',
      '从纸面正面看闭合圆形线圈，原磁场向里，且正在减弱。',
      (i) => {
        let art = ring(177, 110, 69, false, i === 2 ? -1 : 0) + caption(180, 22, '原场向里并减弱', gray)
        if (!i) art += label(177, 115, '原场', gray)
        if (i) {
          art +=
            transverse(177, 110, false, brick, 16) +
            label(282, 101, '感应场', brick) +
            label(283, 126, '向里', brick)
          art += l(195, 110, 248, 110, brick, 1.6, '3 3')
        }
        if (i === 2) art += caption(180, 214, '电流顺时针', blue)
        return art
      },
      [
        [
          '先判断感应磁场',
          '向里的磁通量正在减小。为了阻碍这种减小，感应电流需要产生向里的磁场。中心的大叉号标出感应场。',
        ],
        [
          '再用右手判断电流',
          '让右手拇指朝向纸内，弯曲的四指沿顺时针方向。因此从纸面正面观察，感应电流沿顺时针方向。',
        ],
      ],
      230
    )
    workFigure(
      'P19-1_1',
      '五十匝线圈，每匝面积一百平方厘米。垂直穿过线圈的磁场在零点二秒内均匀增强。',
      (i) => {
        const phi = i === 2
        let art =
          axis(68, 164, 316, 31, '', '') +
          caption(110, 23, phi ? 'Φ / mWb' : 'B / T', blue) +
          t(320, 188, 't / s', gray)
        art +=
          grid(68, 44, 202, 120, 50.5, 24) +
          l(68, 140, 270, 44, blue, 2.8) +
          dot(68, 140, 4, ink) +
          dot(270, 44, 4, ink) +
          dash(68, 44, 270, 44) +
          dash(270, 44, 270, 164)
        art +=
          t(39, 145, phi ? '1' : '0.10') +
          t(39, 49, phi ? '5' : '0.50') +
          t(68, 185, '0') +
          t(270, 185, '0.20')
        if (i === 1) art += p('M68 140H270V44', brick, 2.2) + label(309, 99, '0.40 T', brick)
        if (i === 2) art += dim(282, 44, 282, 140, brick) + label(318, 98, '4 mWb', brick)
        art += caption(
          180,
          213,
          ['每匝 100 cm² · 共 50 匝', '每匝 0.010 m²', '感应电动势大小 1 V'][i],
          i ? teal : ink
        )
        return art
      },
      [
        [
          '读出磁场变化量',
          tex`磁感应强度的改变量为 $(0.50-0.10)\ \mathrm T=0.40\ \mathrm T$。每匝面积先换成 $0.010\ \mathrm{m^2}$。`,
        ],
        [
          '把纵轴换成单匝磁通量',
          tex`单匝磁通量增加 $4\ \mathrm{mWb}$。图线斜率为 $\Delta\Phi/\Delta t=0.020\ \mathrm V$，50 匝串联得 $1\ \mathrm V$。`,
        ],
      ],
      230
    )
    workFigure(
      'P19-1_2',
      '二十匝闭合线圈的正法线从沿磁场方向转到与磁场方向相反，线圈总电阻五欧。',
      (i) => {
        let art =
          rep(2, (j) => {
            const x = 90 + 180 * j
            return (
              caption(x, 25, j ? '翻转后' : '起始') +
              rep(2, (k) => arrow(x - 61, 49 + 98 * k, x + 61, 49 + 98 * k, light, 1.8)) +
              panel(x - 5, 36, 10, 124, 'ochre') +
              arrow(x, 98, x + (j ? -58 : 58), 98, blue, 2.7) +
              label(x + (j ? -61 : 61), 84, 'n', blue) +
              point(x, 98) +
              (i ? label(x, 183, j ? '−10 mWb' : '+10 mWb', j ? brick : teal) : '')
            )
          }) + split(180, 18, 154)
        if (!i) art += caption(180, 185, 'B 向右 · 0.50 T') + caption(180, 214, '每匝面积 0.020 m²', gray)
        if (i === 1) art += caption(180, 218, '每匝磁通量变化量 −20 mWb', teal)
        if (i === 2) art += caption(180, 218, '净电量大小 80 mC', teal)
        return art
      },
      [
        [
          '固定正法线',
          tex`取随线圈转动的同一根正法线。初始 $\Phi=BS=0.010\ \mathrm{Wb}$，翻面后 $\Phi=-BS$，两者的代数差为 $-0.020\ \mathrm{Wb}$。`,
        ],
        [
          '用首尾差求净电量',
          tex`总电阻不变，忽略自感，$|q|=n|\Delta\Phi|/R$。代入得 $20\times0.020/5=0.080\ \mathrm C=80\ \mathrm{mC}$。`,
        ],
      ],
      233
    )
    workFigure(
      'P19-1_3',
      '一百匝闭合线圈总电阻十欧。单匝磁通量先用零点一秒从零均匀升到四毫韦伯，再用零点二秒均匀回到零。',
      (i) => {
        const pos = i === 0 || i === 3,
          y = pos ? 160 : 119
        let art =
          axis(57, y, 323, 22, '', '', 175, 47) +
          t(96, 23, ['Φ / mWb', 'I / A', 'I / A', 'P / W'][i], gray) +
          t(332, 179, 't / s', gray, 13)
        art += t(57, 193, '0') + t(137, 193, '0.10') + t(297, 193, '0.30')
        if (!i)
          art +=
            p('M57 160L137 48L297 160', teal, 2.8) +
            dash(57, 48, 137, 48) +
            dash(137, 48, 137, 160) +
            t(34, 53, '4') +
            caption(180, 220, '单匝磁通量', teal)
        if (i === 1 || i === 2) {
          if (i === 2) art += r(57, 43, 80, 76, '#c8ecde') + r(137, 119, 160, 38, warm)
          art +=
            p('M57 43H137', teal, 2.8) +
            p('M137 157H297', brick, 2.8) +
            dash(137, 43, 137, 175) +
            dash(297, 119, 297, 175) +
            dash(57, 157, 137, 157) +
            t(31, 48, '0.40', teal) +
            t(28, 162, '−0.20', brick)
          if (i === 1) art += caption(180, 220, '取第一段电流方向为正', gray)
          if (i === 2)
            art +=
              label(97, 89, '+40 mC', teal, 13) +
              label(217, 144, '−40 mC', brick) +
              caption(180, 220, '净电量为零', teal)
        }
        if (i === 3)
          art +=
            r(57, 48, 80, 112, '#b5dfce') +
            r(137, 132, 160, 28, warm) +
            p('M57 48H137V132H297', ink, 2.5) +
            dash(57, 132, 137, 132) +
            t(32, 53, '1.6') +
            t(32, 137, '0.4') +
            label(97, 106, '0.16 J') +
            label(220, 151, '0.08 J') +
            caption(180, 220, '总热量 0.24 J', teal)
        return art
      },
      [
        [
          '按斜率求电流',
          tex`按第一段电流方向为正。两段 $|I|=n|\Delta\Phi|/(R\Delta t)$，分别为 0.40 A、0.20 A。第二段磁通量变化方向反转，所以电流反向。`,
        ],
        [
          '带符号的面积',
          tex`两块面积分别为 $0.40\times0.10=0.040\ \mathrm C$ 和 $-0.20\times0.20=-0.040\ \mathrm C$，净电量为零。`,
        ],
        [
          '发热功率都为正',
          tex`改画 $P=I^2R$。第一段 $1.6\times0.10=0.16\ \mathrm J$，第二段 $0.4\times0.20=0.08\ \mathrm J$，两段相加为 0.24 J。`,
        ],
      ],
      236
    )
    workFigure(
      'P19-1_4',
      '磁场垂直线圈平面并从未知初值减弱到零。总电阻八欧，电量表记录十五毫库仑。',
      (i) => {
        let art = rep(2, (j) => {
          const x = 92 + 176 * j
          return (
            o(x, 89, 55, '#e1f1eb', ink, 5) +
            o(x, 89, 55, 'none', peach, 2.8) +
            caption(x, 22, j ? '末态 B = 0' : '初态 B₀') +
            (j ? '' : rep(6, (z) => transverse(...xy(x, 89, 33, z * 60), false, blue, 6))) +
            label(x, 94, j ? 'Φ = 0' : i ? 'Φ₀' : '50 cm²', gray)
          )
        })
        art += arrow(153, 89, 207, 89, ink, 2.3)
        if (!i) art += meterFace(176, 178, '15 mC', 92, 40, 'jade') + t(81, 181, '40 匝') + t(272, 181, '8 Ω')
        if (i === 1) art += caption(180, 178, '单匝磁通量减小 3 mWb', teal)
        if (i === 2) art += caption(180, 178, '面积 0.0050 m² · 初始 B₀ = 0.60 T', teal)
        return art
      },
      [
        [
          '用电量倒推磁通量',
          tex`磁场单调减弱，电流不反向，累计电量等于净电量的大小。单匝初始磁通量大小为 $qR/n=0.015\times8/40=0.003\ \mathrm{Wb}$。`,
        ],
        [
          '除以每匝面积',
          tex`由 $50\ \mathrm{cm^2}=0.0050\ \mathrm{m^2}$，得初始磁感应强度 $B_0=0.003/0.0050=0.60\ \mathrm T$。`,
        ],
      ],
      214
    )
  }

  {
    function track({
      x = 199,
      open = false,
      load = '',
      force = false,
      flow = false,
      polarityOn = false,
      out = false,
    }) {
      const y = 54,
        h = 108
      let art =
        r(50, 30, 266, 155, out ? '#e4f1fb' : '#e0f2ed') +
        rep(4, (j) => rep(7, (k) => transverse(86 + k * 36, [41, 79, 136, 174][j], out, '#7da6a5', 5))) +
        trace('M317 54H64V89M64 126V162H317') +
        ampereWire(x, y - 10, x, y + h + 10, 'ochre')
      if (open) art += terminal(64, 89) + terminal(64, 126) + l(64, 126, 83, 91, ink, 2.5)
      else art += trace('M64 89V126') + (load ? res(64, 108, '', 55, ink, true) + label(108, 113, load) : '')
      if (flow)
        art +=
          arrow(x, out ? 78 : 138, x, out ? 138 : 78, ink, 2.6) +
          arrow(out ? 92 : x - 20, 54, out ? x - 20 : 92, 54, teal, 2.9) +
          label(x - 16, 96, 'I', teal)
      if (force) art += arrow(x - 7, 113, x - 70, 113, brick, 2.8) + label(x - 53, 99, 'F', brick)
      if (polarityOn) art += polarity(x + 23, 72, out ? -1 : 1) + polarity(x + 23, 144, out ? 1 : -1)
      art += arrow(x + 13, 113, x + 86, 113, teal, 2.7)
      return art
    }
    fieldFigure(
      'P19-2',
      '导体棒向右滑，哪些条件决定制动力',
      tex`俯视光滑水平平行导轨，导体棒向右。磁场垂直纸面向里。开路时，电子向下端聚集，稳定后仍有动生电动势，回路中没有持续电流。`,
      (i) => {
        let art =
          track({
            x: 221,
            open: i === 0,
            load: 'R',
            force: i !== 0,
            flow: i !== 0,
            polarityOn: i === 0,
            out: i === 2,
          }) +
          label(268, 101, 'v', teal) +
          caption(181, 23, i === 2 ? '磁场向外' : '磁场向里', blue)
        art += caption(
          180,
          211,
          ['开路 · 上端电势高', '闭合 · 安培力向左', '反转磁场 · 安培力仍向左'][i],
          i ? brick : teal
        )
        return art
      },
      [
        ['先断开'],
        [
          '闭合接入负载',
          tex`电流沿棒向上，安培力阻碍向右运动。设回路总电阻为 $R_{\text{总}}$，忽略自感，制动力大小 $B^2L^2v/R_{\text{总}}$。`,
        ],
        [
          '反转磁场',
          '运动不变，磁场向外，棒中电流改为向下。安培力仍向左。若想维持匀速，外力做的功要补足回路的焦耳热。',
        ],
      ],
      228
    )
    workFigure(
      'P19-2_0',
      '俯视水平平行导轨。磁场向下，导体棒垂直导轨，以恒定速率向右滑。左侧开关断开。',
      (i) => {
        let art =
          track({ x: 219, open: true, polarityOn: i > 0 }) +
          label(271, 102, 'v', teal) +
          caption(185, 23, '磁场竖直向下', blue)
        if (i === 1) art += arrow(196, 75, 196, 143, brick, 2.4) + label(154, 109, '电子', brick)
        if (i === 2) art += o(72, 107, 28, 'none', brick, 2) + label(137, 112, '断开', brick)
        art += caption(
          178,
          212,
          ['向右匀速滑动', '电子向下端聚集', '有端电压 · 无持续电流'][i],
          i ? teal : ink
        )
        return art
      },
      [
        [
          '先看棒上的电荷',
          '随棒运动的电子起初受到向下的磁场力，逐渐在下端聚集。上端相对带正电，两端形成电势差。',
        ],
        [
          '检查通路',
          '两端电势差建立后，棒中的电场力可以平衡沿棒方向的磁场力。开关断开，没有闭合路径，因而不会有持续的回路电流。',
        ],
      ],
      227
    )
    workFigure(
      'P19-2_1',
      '相距半米的水平导轨组成闭合回路，导体棒以每秒八米沿轨道运动，磁感应强度零点四特斯拉。示意取向里。',
      (i) => {
        let art =
          track({ x: 227, load: 'R', flow: i > 0, force: i === 2 }) +
          caption(109, 24, 'B = 0.40 T', blue) +
          label(280, 103, '8 m/s', teal) +
          dim(332, 54, 332, 162, ink) +
          t(277, 24, '轨距 0.50 m')
        if (i === 1) art += label(129, 143, '2 A', teal)
        if (i === 2) art += label(162, 145, '0.40 N', brick)
        art += caption(
          180,
          211,
          ['回路总电阻 0.80 Ω', '电动势 1.6 V · 电流 2 A', '安培力与运动方向相反'][i],
          i ? teal : gray
        )
        return art
      },
      [
        [
          '先求感应电流',
          tex`有效长度为导轨间距。$E=BLv=1.6\ \mathrm V$，闭合回路电流 $I=E/R_{\text{总}}=2\ \mathrm A$。`,
        ],
        [
          '再求安培力',
          tex`棒与磁场垂直，$F=BIL=0.40\times2\times0.50=0.40\ \mathrm N$。不论竖直磁场向上还是向下，安培力都与运动方向相反。`,
        ],
      ],
      227
    )
    workFigure(
      'P19-2_2',
      '棒电阻一欧，导轨左端接三欧电阻，棒沿导轨以每秒四米匀速运动五秒。轨距一米，磁场两特斯拉。',
      (i) => {
        let art =
          track({ x: 222, load: '3 Ω', flow: i > 0 }) +
          label(218, 25, '棒 1 Ω') +
          label(267, 97, '4 m/s', teal) +
          label(102, 24, 'B = 2 T', blue)
        if (i === 2)
          art +=
            r(57, 197, 186, 14, teal) +
            r(243, 197, 62, 14, orange) +
            label(150, 232, '外接 60 J', teal) +
            label(279, 232, '棒 20 J', brick)
        else
          art += caption(178, 212, i === 1 ? '总电阻 4 Ω · 电流 2 A' : '轨距 1 m · 持续 5 s', i ? teal : gray)
        return art
      },
      [
        [
          '棒电阻也在回路中',
          tex`$E=BLv=8\ \mathrm V$。棒和外电阻串联，回路电流为 $8/(3+1)=2\ \mathrm A$。图示取磁场竖直向下。`,
        ],
        [
          '只取外接部分',
          tex`外接电阻得到 $Q=I^2Rt=2^2\times3\times5=60\ \mathrm J$。另有 20 J 在棒内产生。匀速时外力总功为两者之和。`,
        ],
      ],
      249
    )
    function vertical(i) {
      if (i === 1) {
        return (
          axis(55, 169, 323, 27, '', '') +
          caption(98, 22, '力 / N', gray) +
          t(315, 196, 'v / (m/s)', gray, 13) +
          l(55, 169, 302, 32, blue, 2.8) +
          l(55, 57, 311, 57, brick, 2.6) +
          dash(55 + (247 * 112) / 137, 57, 55 + (247 * 112) / 137, 169) +
          dot(55 + (247 * 112) / 137, 57, 4.6, ink) +
          t(32, 62, '2') +
          t(55 + (247 * 112) / 137, 190, '2') +
          label(112, 47, '重力', brick) +
          label(197, 114, '安培力', blue) +
          t(45, 191, '0') +
          caption(179, 222, '两力平衡时达到极限速度', teal)
        )
      }
      if (i === 3) {
        return (
          caption(180, 26, '速率 1.8 m/s 时的功率分配') +
          r(41, 51, 280, 25, ink) +
          t(185, 69, '重力功率 3.60 W', white) +
          r(41, 109, 252, 25, teal) +
          r(293, 109, 28, 25, honey) +
          label(151, 154, '发热功率 3.24 W', teal) +
          l(307, 138, 307, 174, brick, 1.5) +
          label(236, 195, '动能增加率 0.36 W', brick)
        )
      }
      let art =
        magnetic(32, 21, 189, 176, false, 6, 6) +
        trace('M62 199V39H188V199') +
        res(125, 39, '') +
        ampereWire(47, 116, 203, 116, 'ochre') +
        brace(62, 207, 188, '0.50 m')
      art += arrow(225, 112, 225, 171, teal, 2.7) + label(277, 163, '1.8 m/s', teal)
      if (i === 2) {
        art +=
          arrow(125, 116, 125, 181, ink, 2.7) +
          label(151, 178, '2 N') +
          arrow(125, 116, 125, 57.5, brick, 2.8) +
          label(157, 74, '1.8 N', brick) +
          label(289, 60, '合力 0.2 N', teal) +
          label(284, 99, '向下 1 m/s²', teal)
      } else art += t(285, 39, '总电阻 1 Ω') + t(285, 72, 'B = 2 T', blue) + t(285, 105, '0.20 kg')
      return art
    }
    workFigure(
      'P19-2_3',
      '水平棒由静止沿光滑竖直导轨下落，回路上端封闭，总电阻一欧。图示取磁场垂直纸面向里。',
      vertical,
      [
        [
          '找两条力图线的交点',
          tex`忽略自感，安培力 $F=B^2L^2v/R$。在所给条件下，安培力用 N、速率用 m/s 时两者数值相同。重力为 2 N，极限速度为 $2\ \mathrm{m/s}$。`,
        ],
        [
          '在给定速度处求加速度',
          tex`棒还没达到极限速度。速率为 $1.8\ \mathrm{m/s}$ 时，安培力为 1.8 N，合力向下，大小 0.20 N，加速度 $0.20/0.20=1.0\ \mathrm{m/s^2}$。`,
        ],
        [
          '核对发热功率',
          tex`电流 $I=BLv/R=1.8\ \mathrm A$，发热功率 $I^2R=3.24\ \mathrm W$，也等于制动力与速率之积。其余 $mgv-I^2R=0.36\ \mathrm W$ 是动能的增加率。`,
        ],
      ],
      241
    )
    workFigure(
      'P19-2_4',
      '长零点六米、宽零点二米的单匝矩形框沿长边向右，以每秒四米进入竖直磁场。',
      (i) => {
        const x = i ? 94 : 30,
          y = 78,
          w = 180,
          h = 60
        let art =
          magnetic(210, 26, 135, 155, false, 4, 4) +
          l(210, 26, 210, 181, blue, 1.8) +
          t(274, 20, '0.50 T', blue)
        art +=
          trace(`M${x} ${y}h${w}v${h}h-${w}Z`) +
          arrow(x + w + 8, 108, x + w + 62, 108, ink, 2.6) +
          label(x + w + 36, 94, '4 m/s')
        art += brace(x, 151, x + w, '0.60 m') + dim(x - 12, y, x - 12, y + h, gray)
        if (!i) art += t(91, 43, '宽 0.20 m') + caption(181, 211, '总电阻 0.40 Ω')
        if (i) art += arrow(x + w, y + h, x + w, y, teal, 3.1) + label(x + w - 30, 115, '1 A', teal)
        if (i === 1) art += label(137, 44, '切割长度 0.20 m', teal) + caption(180, 210, '电动势 0.40 V')
        if (i === 2)
          art +=
            arrow(x + w - 10, 118, x + w - 84, 118, brick, 2.8) +
            label(168, 113, '阻力', brick) +
            caption(180, 211, '进入用时 0.15 s · 外力做功 0.060 J', teal)
        return art
      },
      [
        [
          '谁在切割',
          tex`进入过程中，前边在场内切割，长度为框宽 0.20 m。$E=B\ell v=0.40\ \mathrm V$，$I=E/R=1.0\ \mathrm A$。图示取磁场竖直向下。`,
        ],
        [
          '谁决定时间',
          tex`后边要再前进一个框长，进入用时 $t=0.60/4=0.15\ \mathrm s$。匀速时外力做功补偿焦耳热，$W=I^2Rt=0.060\ \mathrm J$。`,
        ],
      ],
      228
    )
  }

  {
    fieldFigure(
      'P19-3',
      '原线圈电流分段变化，比较自感与互感',
      tex`原线圈电流先从零均匀增大，再保持不变，最后均匀减小到零。线圈固定，忽略铁芯饱和。两个斜坡的陡峭程度不同。`,
      (i) => {
        const left = 44,
          right = 325,
          y = 103,
          v = 170,
          lines = [
            'M44 103L134 41H248L293 103H313',
            'M44 199H134M134 170H248M248 112H293M293 170H313',
            'M44 184.5H134M134 170H248M248 141H293M293 170H313',
          ]
        let art =
          axis(left, y, right, 23, '', '') +
          t(27, 27, 'I', gray) +
          t(335, y + 5, 't', gray) +
          p(lines[0], teal, 2.8)
        for (const x of [134, 248, 293]) art += dash(x, 42, x, i === 0 ? 118 : 208, gray)
        if (!i)
          return (
            art +
            caption(87, 141, '均匀增大', teal) +
            caption(189, 141, '恒定', gray) +
            caption(271, 141, '减小', brick) +
            caption(180, 192, '回落时间为上升时间的一半', ink)
          )
        art +=
          axis(left, v, right, 116, '', '', 211) +
          label(23, v - 38, i === 1 ? 'E₁' : 'E₂', i === 1 ? brick : blue) +
          t(335, v + 5, 't', gray) +
          p(lines[i], i === 1 ? brick : blue, 2.8) +
          label(85, i === 1 ? 190 : 203, '−', ink, 18) +
          label(271, 158, '+', ink, 18)
        art += caption(180, 232, i === 1 ? '原线圈自感电动势' : '副线圈互感电动势', i === 1 ? brick : blue)
        return art
      },
      [
        ['原电流'],
        [
          '本线圈',
          tex`以原线圈电流正方向为电动势正方向，自感电动势 $E_1=-L\Delta I/\Delta t$。上升段为负，恒定段为零，下降段为正。下降段的大小是上升段的两倍。`,
        ],
        [
          '相邻线圈',
          tex`规定正向电流产生的磁通在两线圈都取正。副线圈开路，取互感系数为原线圈自感系数的一半。同一纵轴标度下，副线圈感应电动势 $E_2=-M\Delta I/\Delta t$ 的大小为前一图的一半。`,
        ],
      ],
      247
    )
    workFigure(
      'P19-3_0',
      '同一铁芯上的两只固定线圈。甲接通直流电源，电流已稳定，乙接灵敏电流计。',
      (i) => {
        let art =
          coupled(177, 52, 83, 6, 5) +
          trace('M157 52H47V135H157M197 52H309V135H197') +
          dc(99, 135) +
          gauge(309, 94, 'G') +
          terminal(82, 52) +
          terminal(115, 52) +
          l(82, 52, 115, 52, ink, 2.4) +
          caption(107, 28, '甲 · 直流', brick) +
          caption(254, 28, '乙', teal)
        if (i)
          art +=
            arrow(75, 52, 121, 52, brick, 2.6) +
            label(98, 91, 'I 恒定', brick) +
            label(249, 98, 'Φ 恒定', blue)
        art += caption(180, 180, ['已达稳态', '铁芯内磁场保持稳定', '乙中互感电动势为零'][i], i ? teal : gray)
        if (i === 2) art += label(335, 99, '0', teal, 16)
        return art
      },
      [
        ['看穿过乙的磁通量', '甲中电流稳定，两线圈和铁芯都固定。铁芯内仍有磁场，穿过乙的磁通量保持不变。'],
        [
          '看变化率',
          tex`乙中感应电动势大小为 $n|\Delta\Phi/\Delta t|$。磁通量不变时互感电动势为零，电流计示数回到零。`,
        ],
      ],
      200
    )
    workFigure(
      'P19-3_1',
      '自感系数零点四亨的线圈中，电流在二十毫秒内从三安均匀减到一安。',
      (i) => {
        let art =
          axis(53, 159, 319, 22, '', '') +
          t(90, 22, 'I / A', gray) +
          t(324, 187, 't / ms', gray) +
          grid(53, 42, 214, 117, 53.5, 39) +
          l(53, 42, 267, 120, teal, 2.8) +
          point(53, 42) +
          point(267, 120) +
          dash(53, 120, 267, 120) +
          dash(267, 120, 267, 159) +
          t(33, 47, '3') +
          t(33, 125, '1') +
          t(53, 183, '0') +
          t(267, 183, '20')
        if (i)
          art +=
            p('M53 42H267V120', brick, 2.3) + label(159, 32, '20 ms', brick) + label(297, 82, '−2 A', brick)
        art += caption(
          180,
          216,
          ['L = 0.40 H', '电流变化率 −100 A/s', '自感电动势大小 40 V'][i],
          i ? teal : ink
        )
        return art
      },
      [
        ['带符号求斜率', tex`时间要用秒。图线的斜率 $(1-3)/0.020=-100\ \mathrm{A/s}$，负号表示电流减小。`],
        [
          '取大小乘自感系数',
          tex`$|E|=L|\Delta I/\Delta t|=0.40\times100=40\ \mathrm V$。自感电动势与原电流同向，阻碍电流的减小。`,
        ],
      ],
      233
    )
    function vane(x, y, slit, a, state) {
      let body =
        panel(-4, 0, 8, 82, 'slate') +
        panel(-27, 63, 54, 61, 'sand') +
        crisp(r(-24, 71, 47, 2, peach) + r(-21, 68, 4, 5, white))
      if (slit) body += rep(4, (k) => r(-17 + 10 * k, 69, 3, 57, ivory))
      if (state === 1) {
        if (!slit) body += arcArrow(0, 97, 20, 174, -160, blue, 2.8)
        else body += rep(3, (k) => ellipse(-10 + k * 10, 97, 2.6, 14, 'none', blue, 1.8))
      }
      return g(x, y, body, a) + bulb(x, y, 5, ink) + dot(x, y, 2.5, gray)
    }
    workFigure(
      'P19-3_2',
      '实心铜摆片与开有多条长缝的铜摆片从相同高度摆入局部磁场。',
      (i) => {
        let art = split(180, 19, 185)
        art += rep(2, (j) => {
          const x = 93 + j * 176
          return (
            caption(x, 24, j ? '开缝片' : '实心片') +
            magnetic(x - 6, 111, 62, 69, false, 3, 3) +
            l(x - 6, 111, x - 6, 180, blue, 1.3) +
            arc(x, 47, 98, 48, 124, gray, 1.2, '4 4') +
            vane(x, 47, j, i === 0 ? 28 : i === 1 ? 0 : j ? -25 : -10, i)
          )
        })
        if (i === 0) art += dash(45, 184, 315, 184)
        if (i === 1) art += rep(2, (j) => arrow(72 + 176 * j, 189, 113 + 176 * j, 189, teal, 2.4))
        art += caption(
          180,
          220,
          ['同高释放 · 磁场向里', '主要涡流路径示意', '另一侧的最大摆角示意'][i],
          i ? teal : ink
        )
        return art
      },
      [
        [
          '摆入磁场',
          '摆片的一部分越过磁场边界，穿过内部回路的磁通量改变。实心片允许较大范围的涡流。开长缝后主要通路被切断，局部仍可能有较小涡流。',
        ],
        [
          '比较摆动衰减',
          '实心片受较强的电磁阻尼，较多机械能转化为焦耳热，再摆起的高度较小。图中摆角只示意大小关系，具体角度需实测。',
        ],
      ],
      235
    )
    workFigure(
      'P19-3_3',
      '理想六伏直流电源接在两条并联支路上。上支路为有电阻的线圈，另一条支路为六欧电阻。',
      (i) => {
        let art =
          trace('M126 52H48V183H223M250 183H311V52H196M48 116H311') +
          winding(126, 52, 5, 14) +
          res(239, 52, '2 Ω', 59) +
          res(176, 116, '6 Ω', 64) +
          point(48, 116) +
          point(311, 116) +
          dc(135, 183) +
          label(160, 24, '0.40 H') +
          label(151, 161, '6 V') +
          terminal(223, 183) +
          terminal(250, 183) +
          l(223, 183, 250, i > 1 ? 158 : 183, ink, 2.5)
        if (i) {
          art += arrow(60, 52, 112, 52, teal, 2.9) + label(84, 39, '3 A', teal)
          art +=
            arrow(i === 1 ? 60 : 125, 116, i === 1 ? 125 : 60, 116, brick, 2.9) +
            label(92, 104, i === 1 ? '1 A' : '3 A', brick)
        }
        if (i === 3)
          return (
            r(52, 46, 256, 24, ink) +
            t(180, 63, '断开时磁场储能 1.8 J', ivory) +
            r(52, 112, 192, 25, teal) +
            r(244, 112, 64, 25, honey) +
            label(148, 103, '6 Ω', teal) +
            label(276, 103, '2 Ω', brick) +
            label(148, 161, '1.35 J', teal) +
            label(276, 161, '0.45 J', brick) +
            caption(180, 207, '热量按电阻分配')
          )
        art += caption(
          180,
          220,
          ['稳态后仅断开电源', '断开前 · 并联分流', '断开瞬间 · 电阻中电流反向'][i],
          i ? teal : gray
        )
        return art
      },
      [
        [
          '断开前分别求电流',
          tex`稳恒电流通过线圈，线圈的自感电动势为零。两条支路各承受 6 V，线圈电流为 3 A，定值电阻电流为 1 A。`,
        ],
        [
          '保留线圈电流',
          '断开瞬间，线圈中仍有向右的 3 A 电流。电源已被切断，电流只能经过 6 Ω 电阻回流，故电阻中电流变为向左的 3 A。',
        ],
        [
          '追踪储能的去向',
          tex`断开时磁场储能 $LI^2/2=1.8\ \mathrm J$。随后电流衰减，两电阻始终串联，产生的热量之比为 $6:2$。定值电阻产生 $1.8\times6/(6+2)=1.35\ \mathrm J$ 热量。`,
        ],
      ],
      236
    )
    function magnet(x, y) {
      return (
        panel(x - 11, y - 26, 22, 27, 'clay') +
        panel(x - 11, y, 22, 27, 'azure') +
        t(x, y - 8, 'N', ink) +
        t(x, y + 19, 'S', ink)
      )
    }
    workFigure(
      'P19-3_4',
      '同一磁铁在完整铜管与纵向开缝铜管上方，从同一高度静止释放。',
      (i) => {
        if (i === 2)
          return (
            caption(180, 25, '完整管内的匀速段') +
            panel(49, 45, 14, 144, 'sand') +
            panel(127, 45, 14, 144, 'sand') +
            magnet(95, 117) +
            arrow(95, 90, 95, 47, teal, 2.7) +
            arrow(95, 144, 95, 187, ink, 2.7) +
            label(188, 67, '阻力', teal) +
            label(188, 177, '重力') +
            arrow(278, 72, 278, 159, brick, 2.7) +
            label(278, 53, '重力势能', brick) +
            label(278, 186, '焦耳热', brick) +
            caption(180, 219, '动能保持不变', teal)
          )
        let art = split(180, 26, 179)
        art += rep(2, (j) => {
          const x = 91 + j * 178
          let view = caption(x, 24, j ? '纵向开缝' : '完整铜管')
          if (i === 0) {
            view +=
              magnet(x, 61) +
              panel(x - 40, 113, 80, 76, 'sand') +
              crisp(r(x - 33, 115, 13, 72, '#c4804f') + r(x - 18, 115, 6, 72, peach)) +
              ellipse(x, 113, 39, 8, '#85462e', ink, 2.1) +
              ellipse(x, 113, 31, 4, gray, ink, 1.6)
            if (j) view += r(x - 3, 118, 6, 75, ivory)
            return view
          }
          const end = j ? 443 : 450,
            start = j ? 97 : 90
          view +=
            arc(x, 109, 49, start, end, ink, 21) +
            arc(x, 109, 49, start, end, peach, 17) +
            arc(x, 109, 49, start, end, teal, 3.2) +
            o(x, 109, 18, ice, ink, 2) +
            label(x, 114, 'S', blue)
          if (j) view += r(x - 5, 142, 10, 31, ivory) + arrow(x + 42, 181, x + 8, 163, brick, 2)
          return view
        })
        art += caption(180, 220, i ? '横截面 · 沿管壁绕一周' : '两管尺寸相同', i ? teal : gray)
        return art
      },
      [
        [
          '找闭合路径',
          '磁铁下落，磁通量改变。沿横截面看，完整管有绕管壁一周的闭合通路，涡流较强，磁铁下落较慢。开缝管切断了这条主要通路。',
        ],
        [
          '分清能量转化',
          '完整管内若出现匀速段，磁铁受到的电磁阻力和重力平衡，动能不变。减少的重力势能主要转化为铜管内的焦耳热。',
        ],
      ],
      235
    )
  }

  // P20 · AC generator and power
  {
    function rotating(x, y, angle, normal = true) {
      let art = rep(4, (k) => arrow(x - 64, y - 44 + 28 * k, x + 64, y - 44 + 28 * k, '#8cb8b1', 1.9))
      art += g(
        x,
        y,
        panel(-5, -49, 10, 98, 'ochre') + panel(-7, -52, 14, 8, 'sand') + panel(-7, 44, 14, 8, 'sand'),
        angle
      )
      if (normal) art += arrow(x, y, ...xy(x, y, 52, angle), blue, 2.7)
      art += bulb(x, y, 6, ink) + dot(x, y, 2.8, ink)
      return art
    }
    function phase(i) {
      const x = 181,
        y = 106,
        w = 144,
        h = 49,
        n = x + (i * w) / 4
      let art =
        rotating(80, y, i * 90) + caption(82, 25, '磁场向右') + label(78, 185, '蓝箭头为法线', blue, 13)
      art += axis(x, y, x + w + 16, 32, '', '', 168) + t(x - 12, 30, '1', gray) + t(x - 14, y + 5, '0', gray)
      art +=
        dash(x, y - h, x + w, y - h, gray) +
        dash(x, y + h, x + w, y + h, gray) +
        t(x - 15, y + h + 5, '−1', gray)
      art +=
        sinSpace(x, y, w, h, w, blue, Math.PI / 2) +
        sinSpace(x, y, w, h, w, brick) +
        l(n, y - h - 7, n, y + h + 7, gray, 1.6, '4 3') +
        dot(n, y - h * Math.cos((i * Math.PI) / 2), 5, blue) +
        dot(n, y - h * Math.sin((i * Math.PI) / 2), 5, brick)
      art += t(244, 24, 'Φ / Φm', blue) + t(310, 24, 'e / Em', brick) + t(253, 189, '转过一周', gray)
      art += caption(
        180,
        222,
        [
          '磁通量最大 · 电动势为零',
          '磁通量过零 · 电动势最大',
          '磁通量最小 · 电动势为零',
          '磁通量过零 · 电动势最小',
        ][i],
        i % 2 ? brick : blue
      )
      return art
    }
    fieldFigure(
      'P20-1',
      '磁通量和感应电动势错开四分之一个周期',
      tex`沿转轴看线圈。蓝箭头与线圈平面垂直，顺时针匀速转动。磁通量与电动势各除以自己的最大值。起点正法线沿磁场，磁通量达正最大，瞬时变化率为零，感应电动势为零。`,
      phase,
      [
        ['起点'],
        [
          '转过 90°',
          tex`正法线与磁场垂直，磁通量从正向负变化，过零时变化最快。按法拉第电磁感应定律，此时感应电动势为正最大值。`,
        ],
        ['转过 180°', '正法线与磁场反向。磁通量取负的最小值，绝对值最大，图线切线水平，电动势再次过零。'],
        [
          '转过 270°',
          tex`磁通量从负向正过零，电动势取负的最小值。若以起点计时，$\Phi=\Phi_m\cos\omega t$，$e=-n\mathrm d\Phi/\mathrm dt=E_m\sin\omega t$。`,
        ],
      ],
      238
    )
    workFigure(
      'P20-1_0',
      '沿转轴看线圈，磁场向右，线圈平面此时垂直于磁场。',
      (i) => {
        let art =
          rotating(93, 108, 0, !!i) +
          caption(90, 26, '沿转轴观察') +
          arcArrow(93, 108, 68, 214, 301, gray, 1.9)
        if (!i)
          art +=
            label(94, 200, '磁场向右', teal) +
            p('M248 49L284 69V171L248 151ZM266 40V178', ink, 2.2) +
            rep(2, (j) => arrow(199, 90 + j * 35, 325, 90 + j * 35, teal, 2)) +
            caption(264, 199, '线圈与转轴', gray)
        if (i === 1)
          art +=
            caption(254, 53, '法线平行磁场', blue) +
            caption(259, 107, '投影面积最大') +
            caption(250, 159, '|Φ| 达到最大值', teal)
        if (i === 2)
          art +=
            axis(191, 146, 335, 37, '', '') +
            t(204, 32, 'Φ', blue) +
            t(335, 169, 't', gray) +
            sinSpace(192, 146, 128, 80, 256, blue) +
            l(209, 66, 304, 66, brick, 2.1) +
            dot(256, 66, 4, ink) +
            caption(250, 202, '斜率为零 · e = 0', teal)
        return art
      },
      [
        [
          '从法线看投影',
          tex`取法线沿磁场方向，此刻 $\Phi=BS\cos0^\circ=BS$。不论选哪侧为正，磁通量绝对值均达到最大。`,
        ],
        [
          '从峰顶看变化率',
          tex`此时磁通量随时间的图线在峰顶，瞬时斜率为零。由 $e=-n\mathrm d\Phi/\mathrm dt$ 得电动势为零。`,
        ],
      ],
      221
    )
    workFigure(
      'P20-1_1',
      '正弦电压幅值为二百二十根号二伏，角频率为每秒一百π弧度。',
      (i) => {
        let art =
          axis(70, 114, 331, 27, '', '', 189) +
          caption(101, 25, 'u / V', gray) +
          sinSpace(70, 114, 228, 62, 228, blue) +
          dash(70, 52, 127, 52) +
          t(36, 57, '220√2', blue) +
          t(50, 119, '0')
        art +=
          dot(70, 114, 4, ink) +
          dot(298, 114, 4, ink) +
          brace(70, 194, 298, i === 2 ? '0.020 s' : '完整一周', gray)
        art += t(315, 141, i === 0 ? '100πt' : i === 1 ? '相位' : 't', ink)
        if (i === 1) art += label(230, 57, '100πT = 2π', teal)
        if (i === 2) art += label(229, 57, 'f = 50 Hz', teal)
        return art
      },
      [
        [
          '同向过零才走完一周',
          tex`图中两个黑点都由负向正过零。经历一个周期，正弦函数的相位增加 $2\pi$，所以 $100\pi T=2\pi$。`,
        ],
        [
          '求周期的倒数',
          tex`$T=0.020\ \mathrm s$，$f=1/T=50\ \mathrm{Hz}$。式中的 $220\sqrt2$ 是峰值，$220\ \mathrm V$ 是有效值。`,
        ],
      ],
      231
    )
    workFigure(
      'P20-1_2',
      '五十匝线圈，每匝面积零点零二平方米，磁感应强度零点四特斯拉，角速度每秒一百弧度。',
      (i) => {
        let art =
          trace('M55 66H265V153H55Z') +
          ac(55, 109) +
          res(161, 66, '2 Ω') +
          res(265, 109, '', 47, ink, true) +
          t(324, 114, '8 Ω') +
          caption(
            165,
            28,
            i === 0 ? '线圈 50 匝 · 每匝 0.020 m²' : i === 1 ? '峰值电动势 40 V' : '电流有效值 2√2 A',
            i ? teal : ink
          )
        if (i)
          art +=
            o(i === 1 ? 161 : 265, i === 1 ? 66 : 109, 36, 'none', teal, 1.5) +
            label(144, 116, '总电阻 10 Ω', gray)
        else art += label(159, 115, '0.40 T', blue)
        art += caption(
          180,
          193,
          ['角速度 100 rad/s', '峰值电流 4 A', '外接电阻平均功率 64 W'][i],
          i ? teal : gray
        )
        return art
      },
      [
        [
          '峰值与总电阻',
          tex`正弦电动势峰值 $E_m=nBS\omega=40\ \mathrm V$。线圈内阻也在回路中，故 $I_m=40/(2+8)=4\ \mathrm A$。`,
        ],
        [
          '换成有效值再求外接功率',
          tex`正弦电流的有效值为 $4/\sqrt2=2\sqrt2\ \mathrm A$。外接电阻平均功率 $I^2R=8\times8=64\ \mathrm W$，内阻另消耗 16 W。`,
        ],
      ],
      213
    )
    workFigure(
      'P20-1_3',
      '一个周期零点一秒。前零点零二秒电流为正六安，后零点零八秒电流为负一点五安。',
      (i) => {
        const heat = i >= 2,
          y = heat ? 173 : 125,
          y1 = 45,
          y2 = heat ? 165 : 145
        let art = axis(58, y, 333, 22, '', '', 177) + label(99, 21, heat ? 'P / W' : 'i / A', gray)
        if (i) art += r(58, y1, 49, y - y1, '#bdebe0') + r(107, Math.min(y2, y), 196, Math.abs(y - y2), warm)
        art +=
          l(58, y1, 107, y1, teal, 2.8) +
          l(107, y2, 303, y2, brick, 2.8) +
          dash(107, y1, 107, 175) +
          dash(58, y2, 107, y2) +
          t(30, y1 + 5, heat ? '144' : '+6', teal) +
          t(30, y2 + 5, heat ? '9' : '−1.5', brick)
        art += t(58, 196, '0') + t(107, 196, '0.02') + t(303, 196, '0.10') + t(332, 165, 't / s', gray, 13)
        if (i === 1) art += label(83, 96, '0.12', teal, 13) + label(208, 141, '−0.12 C', brick)
        if (i === 2) art += label(82, 113, '2.88', teal, 13) + label(217, 152, '0.72 J', brick)
        if (i === 3) art += l(58, 141, 303, 141, blue, 2.8, '5 3') + label(213, 130, '平均 36 W', blue)
        art += caption(
          180,
          228,
          ['电阻 4 Ω', '带符号面积相抵 · 净电量为零', '发热量相加 · 共 3.60 J', '等效直流电流 3 A'][i],
          i ? teal : gray
        )
        return art
      },
      [
        [
          '电量有正负',
          tex`图上两块面积的单位为 C。前段为 $6\times0.02=0.12$，后段为 $-1.5\times0.08=-0.12$，净电量为零。`,
        ],
        [
          '改画功率图',
          tex`两段功率 $i^2R$ 都为正，分别为 144 W、9 W。面积对应热量，相加得 $144\times0.02+9\times0.08=3.60\ \mathrm J$。`,
        ],
        [
          '铺成等高的长方形',
          tex`同一时间内，产生相同热量的直流功率为 $3.60/0.10=36\ \mathrm W$。由 $I^2R=36\ \mathrm W$ 得有效值 $I=3\ \mathrm A$。`,
        ],
      ],
      244
    )
    workFigure(
      'P20-1_4',
      '电热丝两端电压在每周期前四分之一为二十四伏，此后为零。',
      (i) => {
        const heat = i === 1
        let art =
          axis(66, 164, 332, 26, '', '') +
          label(117, 24, heat ? 'u² / V²' : 'u / V', gray) +
          t(335, 185, 't', gray)
        if (i) art += r(66, 44, 59, 120, '#b9e8df')
        art +=
          l(66, 44, 125, 44, teal, 2.8) +
          dash(125, 44, 125, 164) +
          l(125, 164, 302, 164, teal, 2.8) +
          t(39, 49, heat ? '576' : '24', teal) +
          t(66, 186, '0') +
          t(125, 186, 'T/4') +
          t(302, 186, 'T')
        if (heat) art += l(66, 134, 302, 134, brick, 2, '5 3') + label(221, 121, '平均 144 V²', brick)
        if (i === 2) art += l(66, 104, 302, 104, brick, 2.8) + label(225, 90, '直流 12 V', brick)
        art += caption(
          180,
          220,
          ['每周期仅通电四分之一', '电压平方先取时间平均', '相同电阻上两者发热相同'][i],
          i ? teal : gray
        )
        return art
      },
      [
        [
          '先平方再平均',
          tex`电阻恒定时，功率与电压的平方成正比。电压的平方在前四分之一时间为 $24^2$，其余为零，整周期平均为 $144\ \mathrm{V^2}$。`,
        ],
        [
          '按相同热效应取正根',
          tex`直流电压为 $\sqrt{144}=12\ \mathrm V$。脉冲电压的算术平均值为 6 V，按它供电只能得到原平均发热功率的四分之一。`,
        ],
      ],
      236
    )
  }

  {
    function station({
      a = '原线圈',
      b = '副线圈',
      u = 'U₁',
      v = 'U₂',
      ia = '',
      ib = '',
      load = 'R',
      n = 6,
      m = 4,
      open = false,
    }) {
      let art = coupled(180, 61, 91, n, m) + trace('M160 61H48V152H160M200 61H303M200 152H303') + ac(48, 107)
      if (open) art += terminal(303, 61) + terminal(303, 152) + dim(319, 61, 319, 152, teal)
      else art += trace('M303 61V152') + res(303, 107, '', 48, ink, true) + t(336, 112, load)
      art +=
        caption(103, 22, a, brick) +
        caption(255, 22, b, teal) +
        label(108, 112, u, brick) +
        label(252, 112, v, teal)
      if (ia) art += label(102, 49, ia, blue) + l(76, 61, 128, 61, blue, 3)
      if (ib) art += label(254, 49, ib, blue) + l(228, 61, 280, 61, blue, 3)
      return art
    }
    fieldFigure(
      'P20-2',
      '理想变压器中负载、匝数与输入电流的关系',
      tex`电源为 24 V 正弦交流，所有读数用有效值。原副线圈分别为 400、100 匝，线圈符号不按实际匝数画。副线圈电压为 6 V。接 $6\ \Omega$ 电阻，输出与输入功率都是 6 W。`,
      (i) => {
        const change = i === 2
        return (
          station({
            a: '400 匝',
            b: change ? '200 匝' : '100 匝',
            u: '24 V',
            v: change ? '12 V' : '6 V',
            ia: ['0.25 A', '0.50 A', '1.0 A'][i],
            ib: i ? '2.0 A' : '1.0 A',
            load: i === 1 ? '3 Ω' : '6 Ω',
            n: 7,
            m: change ? 6 : 3,
          }) +
          caption(180, 186, ['输入与输出均为 6 W', '负载电阻减半 · 12 W', '副线圈匝数加倍 · 24 W'][i], teal)
        )
      },
      [
        ['初始'],
        [
          '只改负载',
          tex`保持电压和匝数比不变，负载改为 $3\ \Omega$。副线圈电流加倍，两端功率都加倍，原线圈电流也加倍。`,
        ],
        [
          '只改匝数',
          tex`恢复 $6\ \Omega$ 负载，将副线圈匝数改为 200 匝。输出电压加倍，电阻功率变为初始的四倍，输入电流也变为初始的四倍。`,
        ],
      ],
      204
    )
    workFigure(
      'P20-2_0',
      '理想变压器原线圈接恒压正弦电源，保持匝数不变，将纯电阻负载的阻值减半。',
      (i) => {
        return (
          station({
            a: '原线圈',
            b: '副线圈',
            ia: i === 2 ? '2I₁' : '',
            ib: i ? '2I₂' : '',
            load: i ? 'R/2' : 'R',
          }) +
          caption(
            180,
            188,
            ['初始负载 R', '电压不变 · 副线圈电流加倍', '输入功率和原线圈电流都加倍'][i],
            i ? teal : ink
          )
        )
      },
      [
        [
          '从副线圈看',
          tex`$U_2/U_1=n_2/n_1$。电源电压与匝数比不变，$U_2$ 不变，负载电阻减半使电流由 $I_2$ 加倍为 $2I_2$。`,
        ],
        [
          '从输入功率看',
          tex`负载功率和输入功率都变为原来的两倍。在 $U_1$ 恒定、纯电阻负载时，原线圈电流从 $I_1$ 增至 $2I_1$。`,
        ],
      ],
      206
    )
    workFigure(
      'P20-2_1',
      '理想变压器接十二伏交流电源，原线圈六百匝，要求副线圈输出四伏。线圈符号不表示实际匝数。',
      (i) => {
        let art = station({
          a: '600 匝',
          b: i === 2 ? '200 匝' : '匝数待定',
          u: '12 V',
          v: '4 V',
          open: true,
          n: 6,
          m: i === 2 ? 2 : 6,
        })
        art += caption(
          180,
          191,
          ['电压均为有效值', '每匝对应 0.020 V', '副线圈需 200 匝'][i],
          i ? teal : gray
        )
        return art
      },
      [
        [
          '每一匝分到多少电压',
          tex`同一铁芯中，每匝磁通量变化相同。理想变压器每匝感应电动势有效值相同，为 $12/600=0.020\ \mathrm V$。`,
        ],
        [
          '按输出要求配匝数',
          tex`要输出 4 V，就需 $4/0.020=200$ 匝。核对电压比和原副线圈匝数比，都为 $3:1$。`,
        ],
      ],
      206
    )
    workFigure(
      'P20-2_2',
      '送端功率恒为一百千瓦，电压由两千伏升为十千伏。线路往返总电阻四欧。',
      (i) => {
        let art = caption(180, 24, '送端功率恒为 100 kW')
        if (i === 2) {
          art += rep(2, (j) => {
            const y = 78 + 71 * j
            return (
              t(48, y + 5, j ? '10 kV' : '2 kV') +
              r(91, y - 13, j ? 9 : 225, 26, j ? teal : orange) +
              t(j ? 145 : 254, y + 5, j ? '400 W' : '10 kW', j ? teal : ink)
            )
          })
          return art + caption(180, 202, '线路损耗变为原来的 1/25', teal)
        }
        for (const j of [0, 1]) {
          const y = 76 + j * 77
          art +=
            t(38, y + 5, j ? '10 kV' : '2 kV') +
            trace(`M84 ${y}H317`) +
            terminal(84, y) +
            terminal(317, y) +
            res(226, y, '4 Ω') +
            (i ? l(104, y, 177, y, teal, 3) + label(139, y - 13, j ? '10 A' : '50 A', teal) : '')
        }
        return art + caption(180, 203, i ? '线路电流变为原来的 1/5' : '比较往返线路的等效电阻', gray)
      },
      [
        [
          '从送端量算电流',
          tex`在纯电阻模型下 $P=UI$。原来线路电流 $100/2=50\ \mathrm A$，升压后 $100/10=10\ \mathrm A$。`,
        ],
        [
          '对线路电阻算热损耗',
          tex`$P_{\text{损}}=I^2R$。升压后为 $10^2\times4=400\ \mathrm W$，原来为 $50^2\times4=10000\ \mathrm W$。`,
        ],
      ],
      219
    )
    workFigure(
      'P20-2_3',
      '电站经理想升压变压器送出二百千瓦，送端一万伏，输电线总电阻十欧。理想降压变压器接二百二十伏用户。',
      (i) => {
        let art =
          trace('M82 68H24V151H82M122 68H219M122 151H219M259 68H328V151H259') +
          coupled(102, 68, 83, 3, 6) +
          coupled(239, 68, 83, 7, 3) +
          ac(24, 110) +
          res(171, 68, '10 Ω', 54) +
          res(328, 110, '', 45, ink, true)
        art +=
          caption(69, 24, '升压') +
          caption(278, 24, '降压') +
          t(139, 181, '10 kV', blue) +
          t(295, 181, '220 V', teal)
        art += t(171, 48, i ? '20 A' : '200 kW', ink)
        if (i === 1) art += label(171, 113, '损耗 4 kW', brick)
        if (i === 2)
          art +=
            label(171, 103, '末端', teal) +
            label(171, 127, '9800 V', teal) +
            label(243, 207, '匝数比 490 : 11', blue)
        if (i === 3) art += label(169, 113, '196 kW', teal) + label(283, 114, '用户', gray)
        if (i !== 2)
          art += caption(
            180,
            217,
            ['线路往返总电阻已合并', '线损只计一次', '', '用户可得 196 kW'][i],
            i ? teal : gray
          )
        return art
      },
      [
        [
          '先求线路损耗',
          tex`线路电流 $200/10=20\ \mathrm A$，线路损耗 $20^2\times10=4000\ \mathrm W=4\ \mathrm{kW}$。`,
        ],
        [
          '末端电压决定降压比',
          tex`线路压降为 $IR=200\ \mathrm V$。降压变压器原线圈电压为 $10000-200=9800\ \mathrm V$，匝数比 $9800:220=490:11$。`,
        ],
        [
          '核对功率去向',
          tex`两台理想变压器都无损耗，用户功率为 $200-4=196\ \mathrm{kW}$，也等于末端电压与线路电流的乘积。`,
        ],
      ],
      236
    )
    workFigure(
      'P20-2_4',
      '原副线圈匝数比五比一，副线圈接八欧电热器，从原线圈两端看等效负载。',
      (i) => {
        if (i === 2)
          return (
            trace('M80 55H268V150H80Z') +
            ac(80, 103) +
            res(268, 103, '', 55, ink, true) +
            t(169, 108, 'U') +
            label(309, 108, '200 Ω', teal) +
            caption(172, 29, '由电源看到的等效电阻') +
            caption(180, 187, '保持输入功率不变', teal)
          )
        return (
          station({
            a: '原线圈 5 份',
            b: '副线圈 1 份',
            u: 'U',
            v: i ? 'U / 5' : '?',
            load: '8 Ω',
            n: 7,
            m: 3,
          }) + caption(180, 185, i ? '输出功率为 U² / 200' : '以相同输入电压比较', i ? teal : gray)
        )
      },
      [
        [
          '把输出功率写成输入电压的函数',
          tex`设原线圈电压为 $U$，副线圈电压为 $U/5$。纯电阻负载功率 $P=(U/5)^2/8=U^2/200$，电压用伏，功率用瓦。`,
        ],
        [
          '替换变压器和负载',
          tex`理想变压器输入功率等于输出功率。由 $U^2/R_{\text{等}}=U^2/200$ 得 $R_{\text{等}}=200\ \Omega$。电压比为 5，折算电阻需乘 $5^2$。`,
        ],
      ],
      206
    )
  }

  // P21 · LC exchange
  {
    // Charge on the upper capacitor plate defines U. Positive current
    // follows the top branch to the right and the inductor downwards.
    function lc(q, i, { x = 70, w = 150, y = 101, from = '', to = '' } = {}) {
      const coil = x + w
      let art =
        trace(`M${x} ${y - 8}V${y - 49}H${coil}V${y - 35}M${coil} ${y + 35}V${y + 49}H${x}V${y + 8}`) +
        winding(coil, y - 35, 5, 14, ink, 90)
      for (const j of [0, 1]) {
        const sign = (j ? -1 : 1) * Math.sign(q),
          side = j ? 1 : -1
        art += l(x - 29, y + 8 * side, x + 29, y + 8 * side, sign > 0 ? brick : sign < 0 ? blue : ink, 3.1)
        if (sign)
          art += rep(2, (k) => polarity(x + 32 * k - 16, y + side * 19, sign, sign > 0 ? brick : blue, 4.2))
      }
      if (i) art += arrow(x + (i > 0 ? 19 : w - 18), y - 49, x + (i > 0 ? w - 18 : 19), y - 49, teal, 2.7)
      if (from) art += label(x, y + 80, from, blue)
      if (to) art += label(coil, y + 80, to, brick)
      return art
    }
    function share(x, y, w, a) {
      return (
        r(x, y, w * a, 20, blue) +
        r(x + w * a, y, w * (1 - a), 20, honey) +
        l(x, y + 21, x + w, y + 21, ink, 1.1)
      )
    }
    const uNames = ['正峰值', '零', '负峰值', '零']
    fieldFigure(
      'P21-1',
      '上极板从正到负，又如何回到正电',
      tex`理想 LC 回路没有能量损失。以电容器上极板带正电最多时为起点，电压达到正峰值，电流为零。下方蓝色表示电场能，黄色表示磁场能。`,
      (i) => {
        const q = [1, 0, -1, 0][i],
          current = [0, 1, 0, -1][i]
        let art =
          lc(q, current, { x: 60, w: 133, y: 92 }) +
          caption(146, 24, ['起点', '经过 T/4', '经过 T/2', '经过 3T/4'][i])
        art +=
          label(281, 72, '电容器电压', gray) +
          caption(280, 97, uNames[i], blue) +
          t(279, 133, current ? '电流大小最大' : '电流为零', teal) +
          share(44, 166, 270, q * q) +
          t(88, 213, '电场能', blue) +
          t(265, 213, '磁场能', brick)
        return art
      },
      [
        ['起点'],
        [
          '四分之一周期',
          '放电时，电流先从上极板经线圈流向下极板。到四分之一周期，电容器电压为零，电流大小与磁场能都达到最大。电流随后继续沿原方向给下极板充电。',
        ],
        ['半周期', '上极板带负电最多，电压反向。电流为零，能量再次全部储存在电容器中。'],
        [
          '四分之三周期',
          '电流方向反转。电荷量又一次过零，磁场能再次达到峰值。再经过四分之一周期，回到起点。',
        ],
      ],
      231
    )
    workFigure(
      'P21-1_0',
      '理想电感电容回路从电容器充满电、线圈电流为零时开始振荡。',
      (i) => {
        let art =
          lc(i ? 0 : 1, i ? 1 : 0, { x: 74, w: 212, y: 100, from: '电容器', to: '线圈' }) +
          caption(180, 24, i ? '四分之一周期后' : '初始时刻') +
          label(177, 107, i ? '电压为零' : '电流为零', i ? blue : ink)
        if (i === 2) art += share(54, 200, 250, 0) + label(181, 216, '全部为磁场能')
        else art += caption(180, 220, i ? '上极板刚好放完电' : '上极板先带正电', gray)
        return art
      },
      [
        [
          '上极板第一次放完电',
          tex`起点取 $U=U_m$。经过 $T/4$，电容器电荷量第一次过零，电压为零，电场能也为零。`,
        ],
        [
          '能量并未消失',
          tex`理想回路总能量不变，电场能为零时全部转入线圈。由磁场能 $LI^2/2$ 取最大值得到电流大小此刻最大。`,
        ],
      ],
      238
    )
    workFigure(
      'P21-1_1',
      '理想电感电容回路原周期六微秒，保持电感不变，电容改为原来的四倍。',
      (i) => {
        let art = caption(180, 23, '电感不变 · 比较电流波形')
        for (const j of [0, 1]) {
          const y = 73 + 87 * j
          art += label(31, y + 5, j ? '4C' : 'C') + arrow(62, y, 333, y, gray, 1.4, 6)
          if (!j || i === 2)
            art +=
              sinSpace(62, y, 244, 24, j ? 244 : 122, j ? teal : blue) +
              brace(62, y + 31, j ? 306 : 184, j ? '12 μs' : '6 μs', gray)
          else if (i === 1) art += label(186, y - 10, '周期比为 √4', teal)
          else art += label(184, y - 10, '周期待求', gray)
        }
        return art
      },
      [
        [
          '只比较变化的量',
          tex`由 $T=2\pi\sqrt{LC}$，电感不变，周期随电容的平方根变化。新旧周期之比为 $\sqrt{4C/C}=2$。`,
        ],
        [
          '在同一时间轴上比较',
          tex`原回路完成两次振荡的时间，新回路只完成一次。新周期 $T'=2\times6=12\ \mu\mathrm s$。图中纵向各按自身峰值归一化。`,
        ],
      ],
      227
    )
    workFigure(
      'P21-1_2',
      '理想回路的电容为四微法，电感为一毫亨，电容器电压最大值为十伏。',
      (i) => {
        let art =
          lc(i === 2 ? 0 : 1, i === 2 ? 1 : 0, { x: 68, w: 215, y: 94, from: '4 μF', to: '1 mH' }) +
          caption(180, 23, i === 2 ? '磁场能最大时' : '电场能最大时') +
          label(173, 101, i === 2 ? '电流峰值' : '10 V', blue)
        if (i === 1) art += share(57, 196, 246, 1) + t(180, 211, '电场能 200 μJ', white)
        else if (i === 2) art += share(57, 196, 246, 0) + label(180, 212, '磁场能 200 μJ · 约 0.63 A')
        return art
      },
      [
        [
          '先求总能量',
          tex`电压最大时，线圈电流为零。总能量为 $CU_m^2/2=4\times10^{-6}\times10^2/2=2.0\times10^{-4}\ \mathrm J$。`,
        ],
        [
          '在另一个时刻反推峰值',
          tex`电流达到峰值时，$LI_m^2/2=2.0\times10^{-4}\ \mathrm J$。由 $1\ \mathrm{mH}=10^{-3}\ \mathrm H$ 得 $I_m=\sqrt{0.40}\ \mathrm A\approx0.63\ \mathrm A$。`,
        ],
      ],
      234
    )
    workFigure(
      'P21-1_3',
      '理想回路周期八微秒，电流峰值零点五安。此刻电容器电压为正峰值的零点六倍且正在下降。',
      (i) => {
        const x = 54,
          y = 102,
          t0 = Math.acos(0.6),
          T = 247
        let art = caption(105, 23, '上极板电压', blue) + t(249, 23, '周期 8 μs', gray)
        if (i === 2) art += sinSpace(x, y, T, 58, T, teal, t0) + label(247, 167, '电流', teal)
        art +=
          axis(x, y, 330, 31, '', '', 165) +
          sinSpace(x, y, T, 58, T, blue, t0 + Math.PI / 2) +
          dot(x, y - 34.8, 4, ink)
        art += t(27, y - 29, '0.60', blue, 13) + t(28, y + 5, '0', gray) + t(54, 183, '此刻')
        if (i === 2) {
          art +=
            dot(x, y - 46.4, 4, teal) +
            t(27, 49, '0.80', teal, 13) +
            dot(x + T / 2, y + 34.8, 4, ink) +
            dot(x + T / 2, y + 46.4, 4, teal) +
            dash(x + T / 2, 42, x + T / 2, 167, gray) +
            t(x + T / 2, 183, '4 μs 后') +
            caption(180, 219, '电压、电流均反向 · 大小不变', teal)
        }
        if (i === 1) art += share(53, 197, 254, 0.36) + t(100, 212, '电 36%', white) + t(226, 212, '磁 64%')
        if (!i) art += t(180, 217, '纵轴按峰值归一化', gray)
        return art
      },
      [
        [
          '先平方求能量份额',
          tex`电场能占 $0.60^2=0.36$，余下的 0.64 是磁场能。因此 $|I|=I_m\sqrt{0.64}=0.40\ \mathrm A$。`,
        ],
        [
          '沿横轴移动半个周期',
          tex`以从上极板放电的电流为正，图中两条曲线各按自身峰值归一化。经过 $4\ \mu\mathrm s=T/2$，电压和电流大小都不变，符号都相反。`,
        ],
      ],
      237
    )
    workFigure(
      'P21-1_4',
      '磁场能连续两次达到峰值的间隔为五微秒，改装时电容增为原来的四倍，电感不变。',
      (i) => {
        let art =
          caption(95, 24, '磁场能', brick) +
          caption(260, 24, i === 2 ? '电容改为 4C' : '原回路', gray) +
          axis(53, 109, 331, 35, '', '') +
          curve((t) => [53 + 246 * t, 109 - 56 * Math.sin(2 * Math.PI * t) ** 2], 0, 1, brick, 2.6)
        art +=
          dash(114.5, 52, 114.5, i === 1 ? 177 : 129) +
          dash(237.5, 52, 237.5, i === 1 ? 177 : 129) +
          brace(114.5, i === 1 ? 175 : 126, 237.5, '5 μs', gray)
        if (i === 1)
          art +=
            sinSpace(53, 109, 246, 56, 246, teal) +
            label(291, 170, '电流', teal) +
            caption(180, 217, '完整电流周期 10 μs', teal)
        if (i === 2)
          return (
            caption(180, 26, '电流周期比较 · 电感不变') +
            rep(2, (j) => {
              const y = 77 + 80 * j
              return (
                l(65, y, 324, y, ink, 1.3) +
                sinSpace(65, y, 244, 23, j ? 244 : 122, j ? teal : blue) +
                t(32, y + 5, j ? '4C' : 'C') +
                label(285, y - 22, j ? '20 μs' : '10 μs', gray)
              )
            }) +
            caption(180, 211, '新频率 50 kHz', teal)
          )
        if (!i) art += caption(180, 191, '纵轴为线圈储能', gray)
        return art
      },
      [
        [
          '一个电流周期中有几次峰值',
          tex`磁场能与电流平方成正比。正、负电流峰值都给出最大磁场能。因此间隔 $5\ \mu\mathrm s$ 对应半个电流周期，原周期为 $10\ \mu\mathrm s$。`,
        ],
        [
          '用新周期的倒数',
          tex`电容增为 4 倍，周期增为 2 倍。新频率 $1/(20\times10^{-6})=5.0\times10^4\ \mathrm{Hz}=50\ \mathrm{kHz}$。电流按各自峰值归一化。`,
        ],
      ],
      229
    )
  }

  {
    function amSignal(y, envelope = false) {
      const x = 44,
        h = 31,
        w = 272,
        mod = (t) => Math.cos(4 * Math.PI * t),
        A = (t) => h * (0.7 + 0.3 * mod(t))
      let art = arrow(x - 5, y, x + w + 11, y, gray, 1.25, 5) + t(340, y + 4, 't', gray, 13)
      art += curve((t) => [x + w * t, y - A(t) * Math.sin(36 * Math.PI * t)], 0, 1, blue, 1.8, 540)
      if (envelope) art += curve((t) => [x + w * t, y - A(t)], 0, 1, brick, 2.6)
      return art
    }
    fieldFigure(
      'P21-2',
      '从载波到音频，信号如何进入收音机',
      tex`调制前的高频载波振幅恒定。下图的低频波形代表一个音频信号。两图时间轴相同，频率比例仅为示意。`,
      (i) => {
        let art = caption(180, 25, i ? '调幅后的高频信号' : '等幅高频载波', blue)
        if (i === 0) art += sinSpace(44, 69, 272, 29, 272 / 18, blue) + arrow(38, 69, 328, 69, gray, 1.2, 5)
        else art += amSignal(69, i > 1)
        if (i <= 1)
          art +=
            caption(180, 133, '原音频', teal) +
            sinSpace(44, 173, 272, 23, 136, teal, Math.PI / 2) +
            arrow(38, 173, 328, 173, gray, 1.2, 5)
        if (i === 2) {
          const X = (f) => 52 + 80 * f
          art +=
            axis(52, 194, 326, 114, '', '') +
            t(294, 215, '频率', gray) +
            rep(3, (j) => l(X(j + 1), 194, X(j + 1), j === 1 ? 130 : 154, j === 1 ? teal : gray, 3.2)) +
            curve((a) => [X(a), 194 - 68 / (1 + 80 * (a - 2) ** 2)], 0.2, 3.1, teal, 2.1, 165) +
            label(148, 131, '选台', teal)
        }
        if (i === 3)
          art +=
            caption(180, 133, '解调得到音频', teal) +
            sinSpace(44, 173, 272, 23, 136, teal, Math.PI / 2) +
            arrow(38, 173, 328, 173, gray, 1.2, 5)
        return art
      },
      [
        ['调制前'],
        ['调幅', '让高频载波的振幅随原音频信号变化。低频信号上升时，调幅波的外轮廓也升高。'],
        [
          '调谐',
          tex`下图各竖线示意不同台的中心频率。改变接收回路的电容或电感，使 $1/(2\pi\sqrt{LC})$ 接近所需载频。调谐只负责选取频段。`,
        ],
        [
          '解调',
          '对这种调幅信号做包络检波，去掉直流成分，可以恢复音频的变化。经放大后，音频信号驱动扬声器。',
        ],
      ],
      230
    )
    workFigure(
      'P21-2_0',
      '收音机的接收电路已经选出一个调幅高频信号，需要恢复音频。',
      (i) => {
        let art = caption(180, 23, '已选出的高频信号', blue) + amSignal(75, i > 0)
        if (i === 0)
          art +=
            panel(113, 137, 134, 55, 'sand') +
            rep(8, (j) => r(124 + 6 * j, 147, 3, 31, ink)) +
            panel(176, 145, 60, 22, 'slate') +
            r(182, 151, 47, 9, ivory) +
            dot(189, 155, 3.5, teal) +
            ball(222, 179, 6, 'ochre')
        if (i === 1)
          art +=
            label(177, 149, '幅度变化中包含音频信息', brick) +
            curve((t) => [44 + 272 * t, 185 - 12 * Math.cos(4 * Math.PI * t)], 0, 1, brick, 2.5)
        if (i === 2)
          art +=
            caption(180, 143, '解调后恢复音频', teal) +
            sinSpace(44, 182, 272, 23, 136, teal, Math.PI / 2) +
            arrow(40, 182, 331, 182, gray, 1.4, 6)
        return art
      },
      [
        [
          '看振幅的外轮廓',
          '调谐已经选出所需电台的高频信号。仔细看高频波上方的包络线，音频信息记录在振幅的缓慢变化中。',
        ],
        [
          '取出音频',
          '这一步叫解调。理想包络检波取出缓变部分，除去直流分量后恢复音频波形，随后可以放大并驱动扬声器。',
        ],
      ],
      222
    )
    workFigure(
      'P21-2_1',
      '雷达发射微波，经过六十微秒接收到静止目标的回波。',
      (i) => {
        let art =
          water(20, 146, 320, 15) + beacon(64, 146) + boat(295, 146) + caption(180, 23, '发出到收到 · 60 μs')
        art += arrow(93, 77, 272, 111, teal, 2.7) + arrow(273, 114, 91, 92, blue, 2.6)
        if (i === 0) art += label(202, 77, '微波', teal) + brace(65, 177, 295, '单程距离 d')
        if (i === 1) art += label(188, 57, '总路程 18 km', teal) + brace(65, 177, 295, '去、回各走 d')
        if (i === 2) art += label(191, 60, '单程 30 μs', teal) + brace(65, 177, 295, '9 km', teal)
        return art
      },
      [
        [
          '先算总路程',
          tex`$60\ \mu\mathrm s=60\times10^{-6}\ \mathrm s$。微波在这段时间共传播 $3\times10^8\times60\times10^{-6}=18000\ \mathrm m$。`,
        ],
        [
          '去回各占一半',
          tex`目标静止且忽略设备延迟，往返路程为 $2d$，单程距离 $d=18000/2=9000\ \mathrm m=9\ \mathrm{km}$。`,
        ],
      ],
      214
    )
    workFigure(
      'P21-2_2',
      '接收电路原电容一百八十皮法，接收波长三百米。电感保持不变，改为接收波长二百米。',
      (i) => {
        let art = caption(180, 22, '同一空间长度 · 传播速度相同')
        for (const j of [0, 1]) {
          const y = 66 + 81 * j,
            w = j ? 74 : 111
          art +=
            sinSpace(28, y, 222, 19, w, j ? teal : blue) +
            brace(28, y + 25, 28 + w, j ? '200 m' : '300 m', j ? teal : blue)
          art +=
            rep(2, (k) => l(274, y - 6 + 12 * k, 331, y - 6 + 12 * k, ink, 2.3)) +
            l(302, y - 23, 302, y - 6, ink, 2.1) +
            l(302, y + 6, 302, y + 23, ink, 2.1) +
            t(302, y + 44, j ? (i === 2 ? '80 pF' : '?') : '180 pF', ink, 13)
        }
        if (i) art += caption(180, 224, i === 1 ? '波长比为 2/3' : '电容比为 4/9', teal)
        return art
      },
      [
        ['先把波长换成周期', tex`波速相同，$\lambda=cT$，所以新旧周期比等于波长比 $200/300=2/3$。`],
        ['电容按周期的平方变化', tex`$T=2\pi\sqrt{LC}$，保持电感不变，$C'=180(2/3)^2=80\ \mathrm{pF}$。`],
      ],
      240
    )
    workFigure(
      'P21-2_3',
      '微波脉冲每一百微秒发射一次，每次持续两微秒，发射时接收器关闭。',
      (i) => {
        const X = (u) => 43 + 2.64 * u
        let art =
          caption(180, 24, '横坐标为时刻 · μs') +
          arrow(X(0) - 8, 77, 337, 77, ink, 1.5) +
          r(X(2), 53, X(100) - X(2), 18, '#c0e7d9') +
          label(182, 68, '接收开启', teal)
        for (const s of [0, 100]) art += r(X(s), 36, X(2) - X(0), 41, brick)
        art +=
          t(32, 99, '0') +
          t(62, 99, '2') +
          t(X(100), 99, '100') +
          dash(X(2), 74, X(2), 184) +
          dash(X(100), 74, X(100), 184)
        if (!i) art += r(X(44), 130, X(2) - X(0), 31, blue) + t(174, 188, '回波长 2 μs · 位置待定', blue)
        if (i)
          art +=
            r(X(2), 116, X(2) - X(0), 28, blue) +
            r(X(98), 159, X(2) - X(0), 28, blue) +
            label(129, 136, '最早从 2 μs 开始', blue) +
            label(213, 179, '最晚从 98 μs 开始', blue)
        if (i === 2) art += caption(180, 220, '300 m ≤ d ≤ 14 700 m', teal)
        return art
      },
      [
        [
          '把完整回波放进窗口',
          tex`设回波起点为 $\tau$，用微秒计时。接收器在 2 到 100 之间开启，故 $\tau\ge2$，且 $\tau+2\le100$。最晚起点为 98。`,
        ],
        [
          '两个端点都换成单程距离',
          tex`往返时间每增加 $1\ \mu\mathrm s$，单程距离增加 150 m。故 $2\times150\le d\le98\times150$，即 300 至 14700 m，两端都可取。`,
        ],
      ],
      238
    )
    workFigure(
      'P21-2_4',
      '同一脉冲在同一方向遇到两艘静止船，回波时刻相差八微秒，接收电路延迟相同。',
      (i) => {
        let art =
          water(18, 116, 326, 14) +
          beacon(52, 116) +
          boat(172, 116, 'jade', 0.82) +
          boat(306, 116, 'clay', 0.89) +
          caption(185, 22, '接收延迟相同')
        art += dim(172, 48, 306, 48, blue) + label(238, 52, i === 2 ? '1200 m' : 'Δd', blue)
        if (!i)
          art += p('M38 185H112V150H125V185H232V150H245V185H321', blue, 2.3) + brace(112, 198, 232, '8.0 μs')
        if (i)
          art +=
            arrow(172, 157, 306, 157, teal, 2.6) +
            arrow(306, 179, 172, 179, teal, 2.6) +
            label(105, 173, '多走的路', teal) +
            caption(180, 219, i === 1 ? '往返多用 8.0 μs' : '往返多走 2400 m', teal)
        return art
      },
      [
        [
          '相减消去共同延迟',
          tex`两次接收时刻可写成 $t_1=2d_1/c+t_0$、$t_2=2d_2/c+t_0$。相减后，固定延迟 $t_0$ 消去。`,
        ],
        [
          '远船多出的路走了两次',
          tex`往返路程相差 $3.0\times10^8\times8.0\times10^{-6}=2400\ \mathrm m$。船到雷达的距离之差为 $2400/2=1200\ \mathrm m$。`,
        ],
      ],
      236
    )
  }

  // P22 · Analog sensors and digital decisions
  {
    fieldFigure(
      'P22-1',
      '标定曲线的斜率、空载值和可测范围',
      tex`压力传感器的空载电压为 0.40 V。图中每增加 5 N，输出增加 0.50 V，斜率是 $0.10\ \mathrm{V/N}$。右端达到接收器的 2.40 V 上限。`,
      (i) => {
        const X = (f) => 55 + 10 * f,
          Y = (u) => 175 - u * 54
        let art =
          axis(55, 175, 330, 21, '', '') +
          t(97, 21, 'U / V', gray) +
          t(320, 158, 'F / N', gray, 13) +
          l(X(0), Y(0.4), X(20), Y(2.4), blue, 2.7) +
          l(X(20), Y(2.4), X(25), Y(2.4), teal, 2.7)
        const vals = [0, i === 0 ? 5 : i === 1 ? 12 : 25, 20]
        for (const f of vals) {
          const u = Math.min(2.4, f * 0.1 + 0.4)
          art +=
            dash(X(f), Y(u), X(f), 175) +
            dash(55, Y(u), X(f), Y(u)) +
            point(X(f), Y(u), ink) +
            t(X(f), 195, String(f), ink, 13)
          if (f < 25) art += t(29, Y(u) + 5, u.toFixed(2), blue, 13)
        }
        if (i === 0)
          art += p(`M55 ${Y(0.4)}H105V${Y(0.9)}`, brick, 2.3) + label(152, 148, 'ΔU = 0.50 V', brick)
        if (i === 1)
          art += arrow(55, Y(1.6), 175, Y(1.6), brick, 2.4) + arrow(175, Y(1.6), 175, 175, brick, 2.4)
        if (i === 2) art += l(X(20), Y(2.4), X(25), Y(2.4), brick, 4.7) + label(275, 80, '达到上限', brick)
        art += caption(180, 227, ['0.40 V 是空载输出', '1.60 V 对应 12 N', '2.40 V 只说明至少 20 N'][i], teal)
        return art
      },
      [
        ['看空载与斜率'],
        [
          '反向读图',
          tex`在斜线段读到 1.60 V，先减 0.40 V 再除以斜率，得到 $(1.60-0.40)/0.10=12\ \mathrm N$。`,
        ],
        ['检查饱和', '20 N 以上的输入给出相同的上限读数。到达上限后，单凭读数无法唯一确定压力，需要换量程。'],
      ],
      244
    )
    workFigure(
      'P22-1_0',
      '力传感器空载时有零点二伏的正输出，随力沿直线上升。',
      (i) => {
        const x = 59,
          y = 169,
          u = 80,
          F = 59 + (65 * 226) / 108,
          z = 59 + (89 * 226) / 108
        let art =
          axis(x, y, 326, 26, '', '') +
          t(98, 24, 'U / V', gray) +
          t(330, 187, 'F', gray) +
          l(x, 145, 285, 37, blue, 2.7) +
          t(30, 150, '0.20', blue, 13) +
          t(x, 192, '0')
        if (i) {
          art +=
            l(x, 169, 285, 61, brick, 2, '4 3') + label(242, 32, '实际', blue) + label(295, 82, '误用', brick)
          art +=
            dash(x, u, z, u, ink) + point(F, u, teal) + dash(F, u, F, y, teal) + label(F, 189, '真值', teal)
          if (i === 2)
            art +=
              point(z, u, brick) +
              dash(z, u, z, y, brick) +
              label(z, 189, '误读', brick) +
              arrow(F, 141, z, 141, brick, 2.5)
        }
        art += caption(
          180,
          223,
          ['斜率 k 为正', '同一斜率 · 不同截距', '多算了 0.20 / k'][i],
          i ? teal : gray
        )
        return art
      },
      [
        ['画出误用的公式', tex`蓝线满足 $U=0.20+kF$。直接用 $U/k$ 相当于沿过原点的红虚线反查，两条线平行。`],
        [
          '固定输出向右比较',
          tex`同一电压下，红线交点在右边。错误值 $U/k$ 比真值 $(U-0.20)/k$ 偏大 $0.20/k$。`,
        ],
      ],
      239
    )
    workFigure(
      'P22-1_1',
      '线性温度传感器在零摄氏度时输出零点五伏，在五十摄氏度时输出一点五伏。',
      (i) => {
        const X = (n) => 64 + 4.5 * n,
          Y = (n) => 179 - 88 * n
        let art =
          axis(64, 179, 329, 26, '', '') +
          label(113, 27, 'U / V', gray) +
          t(329, 201, 't / ℃', gray, 13) +
          l(64, Y(0.5), X(50), Y(1.5), teal, 2.8) +
          dash(64, Y(1.5), X(50), Y(1.5)) +
          dash(X(50), Y(1.5), X(50), 179) +
          t(35, Y(0.5) + 5, '0.50') +
          t(35, Y(1.5) + 5, '1.50') +
          t(64, 201, '0') +
          t(X(50), 201, '50') +
          dash(64, Y(1.1), X(30), Y(1.1), brick) +
          t(35, Y(1.1) + 5, '1.10', brick)
        if (i === 1) art += p(`M64 ${Y(0.5)}H${X(50)}V${Y(1.5)}`, blue, 2.2) + label(233, 154, '50 ℃', blue)
        if (i === 2)
          art +=
            arrow(64, Y(1.1), X(30), Y(1.1), brick, 2.5) +
            arrow(X(30), Y(1.1), X(30), 179, brick, 2.5) +
            t(X(30), 201, '30', brick)
        art += caption(
          180,
          228,
          ['电压随温度线性增加', '每摄氏度增加 0.020 V', '输出 1.10 V · 温度 30 ℃'][i],
          i ? teal : gray
        )
        return art
      },
      [
        [
          '两端作差',
          tex`从零到 50 ℃，电压增加 $1.50-0.50=1.00\ \mathrm V$。斜率 $1.00/50=0.020\ \mathrm{V/^\circ C}$。`,
        ],
        [
          '从零摄氏度起算',
          tex`测得 1.10 V，比零摄氏度时高 0.60 V，因此温度为 $(1.10-0.50)/0.020=30\ ^\circ\mathrm C$。`,
        ],
      ],
      245
    )
    workFigure(
      'P22-1_2',
      '五十千克的乘客相对电梯地板静止。地板上的压力传感器输出二点九伏。',
      (i) => {
        let art =
          panel(30, 24, 133, 155, 'slate') +
          r(38, 32, 117, 132, '#e5f2f2') +
          r(42, 34, 4, 126, white) +
          r(98, 34, 3, 126, '#bfd9d9') +
          worker(96, 157, 3) +
          panel(53, 157, 87, 10, 'ochre') +
          meterFace(251, 50, '2.90 V', 102, 42, 'jade') +
          (i ? '' : label(95, 204, '乘客 50 kg'))
        if (!i) art += caption(251, 113, 'U = 0.50 + 0.004F') + t(249, 145, '电压 V · 压力 N', gray)
        if (i === 1)
          art +=
            arrow(96, 166, 96, 217, brick, 2.8) +
            label(255, 123, '净信号 2.40 V', teal) +
            label(255, 154, '对地板 600 N', brick)
        if (i === 2) {
          art =
            caption(97, 25, '只画乘客受力') +
            worker(67, 174, 3) +
            dash(90, 121, 142, 121) +
            arrow(141, 121, 141, 49, teal, 2.9) +
            arrow(141, 121, 141, 181, brick, 2.9) +
            label(187, 57, '600 N', teal) +
            label(187, 181, '500 N', brick) +
            point(141, 121) +
            arrow(271, 157, 271, 72, blue, 2.6) +
            label(271, 56, '加速度', blue) +
            t(271, 180, '2 m/s²', blue)
        }
        if (i !== 1) art += caption(242, 220, i ? '合力向上 100 N' : 'g = 10 m/s²', i ? teal : gray)
        return art
      },
      [
        [
          '先求压力',
          tex`读数扣除 0.50 V，净信号为 2.40 V。由标定式得到地板受到的压力为 $2.40/0.004=600\ \mathrm N$。`,
        ],
        [
          '换研究对象',
          tex`乘客受到向上的支持力 600 N，重力 500 N，合力向上。$a=(600-500)/50=2\ \mathrm{m/s^2}$。加速度方向不能独自确定电梯速度方向。`,
        ],
      ],
      235
    )
    function gateCart(x, y) {
      return (
        panel(x - 32, y - 23, 64, 15, 'clay') +
        panel(x - 5, y - 61, 10, 38, 'slate') +
        rep(2, (j) => ball(x - 20 + j * 40, y - 7, 7, 'slate')) +
        panel(x - 17, y - 69, 34, 12, 'ochre') +
        r(x - 8, y - 58, 16, 3, ink) +
        l(x, y - 55, x, y - 25, brick, 1.8, '3 3') +
        dot(x, y - 55, 3, orange)
      )
    }
    workFigure(
      'P22-1_3',
      '小车的遮光条宽两厘米，先后通过相距一点五米的两道光电门。',
      (i) => {
        if (i === 3)
          return (
            caption(180, 28, '同一速度 · 缩窄遮光条') +
            rep(2, (j) => {
              const y = 73 + 67 * j,
                w = j ? 72 : 144
              return (
                panel(45 - w / 6, y - 20, w / 3, 41, 'slate') +
                l(117, y, 117 + w, y, blue, 3) +
                l(117 + w - 10, y - 10, 117 + w - 10, y + 10, brick, 2.3) +
                l(117 + w + 10, y - 10, 117 + w + 10, y + 10, brick, 2.3) +
                r(117 + w - 10, y - 2, 20, 4, brick) +
                label(117 + w / 2, y - 13, '挡光时间', blue, 13)
              )
            }) +
            label(267, 145, '误差占比增加', brick) +
            caption(180, 205, '时间越短 · 越接近瞬时速度', teal)
          )
        let art =
          caption(180, 23, '遮光条宽 2.0 cm · 装置示意') +
          panel(21, 130, 318, 11, 'slate') +
          gateCart(77, 130) +
          gateCart(280, 130) +
          arrow(128, 95, 226, 95, teal, 2.6)
        art += t(77, 50, '20 ms') + t(280, 50, '10 ms') + brace(77, 153, 280, '1.5 m', gray)
        if (i) art += label(77, 197, '约 1 m/s', blue) + label(280, 197, '约 2 m/s', blue)
        if (i === 2) art += caption(180, 222, '加速度约 1 m/s²', teal)
        return art
      },
      [
        [
          '用窄条挡光代替瞬时测量',
          tex`两次平均速度近似等于过门速度，分别为 $0.020/0.020=1.0\ \mathrm{m/s}$ 和 $0.020/0.010=2.0\ \mathrm{m/s}$。`,
        ],
        [
          '用两门间距求加速度',
          tex`匀加速直线运动中，$a=(v_2^2-v_1^2)/(2s)\approx(4-1)/(2\times1.5)=1.0\ \mathrm{m/s^2}$。`,
        ],
        [
          '检查两种误差',
          tex`红段表示固定的计时误差范围。遮光条越窄，平均速度越接近瞬时速度，但挡光时间缩短使相对计时误差 $\delta t/t$ 增大。`,
        ],
      ],
      237
    )
    workFigure(
      'P22-1_4',
      '敞口水罐的底部装有压强传感器，空罐零点八伏，装水后读数三点二伏。',
      (i) => {
        let art = caption(180, 25, '两次测量大气压相同')
        for (const j of [0, 1]) {
          const x = 92 + j * 173
          if (j)
            art +=
              r(x - 54, 73, 108, 68, '#aedee9') +
              l(x - 54, 73, x + 54, 73, blue, 2) +
              dim(x + 39, 73, x + 39, 141, blue) +
              label(x + 13, 109, i === 2 ? '1.2 m' : 'h', blue)
          art +=
            p(`M${x - 54} 42V141H${x + 54}V42`, ink, 3) +
            panel(x - 17, 134, 34, 9, 'slate') +
            meterFace(x, 162, j ? '3.20 V' : '0.80 V', 89, 34, 'jade')
        }
        if (i === 1) art += arrow(144, 163, 211, 163, teal, 2.6) + label(179, 149, '+2.40 V', teal, 13)
        art += caption(
          180,
          210,
          ['每千帕增加 0.20 V', '水产生的压强为 12 kPa', '12 000 Pa 对应水深 1.2 m'][i],
          i ? teal : gray
        )
        return art
      },
      [
        [
          '扣除空罐读数',
          tex`压强增加量来自水柱。对应电压增加 $3.20-0.80=2.40\ \mathrm V$，水产生的压强为 $2.40/0.20=12\ \mathrm{kPa}$。`,
        ],
        [
          '压强用帕再算深度',
          tex`$12\ \mathrm{kPa}=12000\ \mathrm{Pa}$，由 $p=\rho gh$ 得 $h=12000/(1000\times10)=1.2\ \mathrm m$。`,
        ],
      ],
      228
    )
  }

  {
    // Voltage sampling is indicated by a bracket, with no extra current
    // branch. The comparator's input current is negligible in each problem.
    function series({ U = 'U', fixed = '定值', sensor = '热敏', pick = 0, open = false, y = 85 } = {}) {
      let art =
        trace(`M67 ${y}H142M${open ? 268 : 219} ${y}H293`) +
        point(180, y) +
        terminal(67, y) +
        terminal(293, y) +
        label(33, y + 5, '+' + U, brick) +
        label(327, y + 5, '0 V', gray)
      art += res(123, y, fixed, 65, pick === 1 ? teal : ink) + trace(`M156 ${y}H204`)
      if (open)
        art +=
          terminal(204, y, brick) +
          terminal(268, y, brick) +
          l(268, y, 218, y - 22, brick, 2.5) +
          trace(`M268 ${y}H292`)
      else art += res(236, y, sensor, 65, pick === 2 ? teal : ink)
      if (pick) {
        const x = pick === 1 ? 67 : 180
        art +=
          l(x, y + 5, x, y + 29, teal, 1.5) +
          l(x + 113, y + 5, x + 113, y + 29, teal, 1.5) +
          dim(x, y + 29, x + 113, y + 29, teal) +
          label(x + 56, y + 34, '取样', teal)
      }
      return art
    }
    fieldFigure(
      'P22-2',
      '同一只光敏电阻，两种取样位置',
      tex`光敏电阻在亮处为 $2\ \mathrm{k}\Omega$，与 $4\ \mathrm{k}\Omega$ 定值电阻串联接 12 V 电源。取样不分流。图中长条按两电阻各自的分压分段。`,
      (i) => {
        const dark = i > 0,
          w = 258 / (dark ? 3 : 1.5)
        return (
          caption(180, 23, dark ? '变暗 · 光敏电阻增至 8 kΩ' : '明亮 · 光敏电阻为 2 kΩ') +
          series({ U: '12 V', fixed: '4 kΩ', sensor: '光敏', pick: i === 2 ? 1 : 2, y: 70 }) +
          r(51, 127, w, 22, blue) +
          r(51 + w, 127, 258 - w, 22, honey) +
          t(51 + w / 2, 143, dark ? '4 V' : '8 V', white) +
          t(180 + w / 2, 143, dark ? '8 V' : '4 V') +
          t(51 + w / 2, 170, '定值', blue) +
          t(180 + w / 2, 170, '光敏', brick) +
          caption(
            180,
            205,
            i === 2 ? '检测定值 · 越暗电压越低' : i ? '检测光敏 · 电压升高' : '检测光敏 · 电压 4 V',
            teal
          )
        )
      },
      [
        ['明亮'],
        [
          '变暗',
          tex`光敏电阻增大到 $8\ \mathrm{k}\Omega$。光敏电阻分得 $12\times8/(4+8)=8\ \mathrm V$，自身分压随阻值增大而升高。`,
        ],
        [
          '换取样端',
          '同一个暗处状态，改为取定值电阻的电压，读数为 4 V。天色由亮转暗，定值电阻分压从 8 V 降到 4 V。',
        ],
      ],
      224
    )
    workFigure(
      'P22-2_0',
      '负温度系数热敏电阻与定值电阻串联接恒压源，测量定值电阻两端的电压。',
      (i) => {
        let art = series({ pick: 1 }) + caption(180, 24, '负温度系数热敏电阻')
        if (!i) art += label(237, 140, '升温 · 阻值减小', brick)
        if (i) art += arrow(89, 52, 154, 52, blue, 2.6) + label(249, 51, '电流增大', blue)
        if (i === 1) art += caption(180, 159, '总电阻减小', teal)
        if (i === 2) art += caption(125, 165, '电压增大', teal) + caption(240, 165, '电压减小', brick)
        return art
      },
      [
        ['先看串联电流', '升温时热敏电阻变小，串联总电阻随之减小。电源电压保持不变，回路电流增大。'],
        [
          '再看定值电阻',
          tex`由 $U_{\text{定}}=IR_{\text{定}}$，定值电阻的电压升高。两电阻的电压之和不变，热敏电阻的电压随之降低。`,
        ],
      ],
      188
    )
    workFigure(
      'P22-2_1',
      '光敏电阻与三千欧定值电阻串联接六伏电源。比较器不分流，光敏电阻两端为四伏。',
      (i) => {
        let art =
          series({ U: '6 V', fixed: '3 kΩ', sensor: i === 2 ? '6 kΩ' : '光敏', pick: 2, y: 74 }) +
          caption(238, 36, '4 V', teal)
        if (i) {
          art +=
            caption(121, 36, '2 V', blue) +
            r(51, 134, 86, 22, blue) +
            r(137, 134, 172, 22, teal) +
            t(94, 150, '2 V', white) +
            t(223, 150, '4 V', white)
          art += caption(180, 190, i === 1 ? '分压比 1 : 2' : '电阻比 1 : 2', teal)
        } else art += caption(180, 158, '检测端不分流')
        return art
      },
      [
        [
          '补出定值电阻的电压',
          tex`串联电路中各部分电压之和为 6 V。定值电阻电压为 $6-4=2\ \mathrm V$，光敏电阻电压是它的两倍。`,
        ],
        [
          '等电流时比较阻值',
          tex`两电阻电流相同，阻值比等于电压比。$R_{\text{光}}=3\times4/2=6\ \mathrm{k}\Omega$。`,
        ],
      ],
      208
    )
    function fan(x, y) {
      let art = panel(x - 31, y - 31, 62, 62, 'slate') + o(x, y, 26, ivory, ink, 2)
      art += rep(5, (j) => g(x, y, p('M0 0 Q-19 -10 -8 -21 Q7 -20 2 -4Z', teal, 1.3, mint), j * 72))
      return art + ball(x, y, 6, 'ochre')
    }
    workFigure(
      'P22-2_2',
      '温控风扇的检测端取定值电阻电压，三伏启动。九伏电源，启动时负温度系数热敏电阻为八千欧。',
      (i) => {
        let art =
          series({ U: '9 V', fixed: i === 2 ? '4 kΩ' : '定值', sensor: '8 kΩ', pick: 1, y: 71 }) +
          caption(121, 33, '3 V', teal) +
          fan(278, 152)
        if (i) art += caption(238, 33, '6 V', brick)
        art +=
          p('M123 111V150H244', teal, 1.7, 'none', '4 4') +
          arrow(213, 150, 242, 150, teal, 2, 6) +
          label(166, 140, '控制信号', teal, 13)
        art += caption(
          180,
          211,
          ['检测端不分流 · 风扇另行供电', '启动时两电阻分压比 1 : 2', '升温后取样电压继续上升'][i],
          i ? teal : gray
        )
        return art
      },
      [
        [
          '先到启动边界',
          tex`刚启动时固定电阻的分压为 3 V，热敏电阻分得 $9-3=6\ \mathrm V$。两只电阻串联，分压比为 $1:2$。`,
        ],
        [
          '再核对控制方向',
          tex`$R_{\text{定}}=8\times3/6=4\ \mathrm{k}\Omega$。继续升温时，热敏电阻下降，总电流增大，定值电阻分压继续增大。`,
        ],
      ],
      227
    )
    workFigure(
      'P22-2_3',
      '天越暗，光敏电阻越大。六伏分压电路串联六千欧定值电阻，灯塔控制器升到四伏开灯，降至三伏关灯。',
      (i) => {
        if (i < 2) {
          let art =
            caption(180, 24, '天色变暗 · 光敏电阻增大') +
            series({ U: '6 V', fixed: '6 kΩ', sensor: '光敏', pick: i ? 2 : 0, y: 69 })
          art += rep(2, (j) => {
            const y = 142 + 39 * j
            return (
              t(92, y + 5, j ? '降到 3 V' : '升到 4 V', gray) +
              arrow(137, y, 225, y, j ? blue : brick, 2.3) +
              t(264, y + 5, j ? '关灯' : '开灯', j ? blue : brick)
            )
          })
          if (i === 1) art += caption(180, 223, '天暗时取样电压要升高', teal)
          return art
        }
        const X = (a) => 52 + 14.5 * a,
          Y = (u) => 182 - u * 31
        let art =
          axis(52, 182, 333, 22, '', '') +
          t(96, 21, 'U / V', gray) +
          t(310, 211, 'R / kΩ', gray, 13) +
          r(X(6), Y(4), X(12) - X(6), Y(3) - Y(4), warm) +
          curve((a) => [X(a), Y((6 * a) / (6 + a))], 0, 18, teal, 2.7)
        for (const n of [6, 12, ...(i === 3 ? [9] : [])]) {
          const u = (6 * n) / (6 + n),
            tone = n === 9 ? brick : ink
          art +=
            dash(X(0), Y(u), X(n), Y(u), tone) +
            dash(X(n), Y(u), X(n), 182, tone) +
            point(X(n), Y(u), tone) +
            t(X(n), 202, String(n), tone) +
            (n === 9 ? label(277, Y(u) + 7, '3.6 V', brick) : t(29, Y(u) + 5, String(u), tone, 13))
        }
        if (i === 3) art += dash(X(9), Y(3.6), 247, Y(3.6), brick)
        art += caption(
          180,
          237,
          i === 2 ? '下降到 6 kΩ 关 · 上升到 12 kΩ 开' : '9 kΩ 处要看先前状态',
          i === 2 ? teal : brick
        )
        return art
      },
      [
        [
          '取光敏电阻分压',
          tex`天色变暗时，开灯信号要上升。取光敏电阻两端的电压 $U=6R/(R+6)$，其中阻值用千欧，电压用伏。`,
        ],
        [
          '沿同一曲线反查两次',
          tex`上升到 4 V 时解得 $R=12\ \mathrm{k}\Omega$。下降到 3 V 时解得 $R=6\ \mathrm{k}\Omega$。`,
        ],
        [
          '落在两个阈值中间',
          tex`当 $R=9\ \mathrm{k}\Omega$，取样电压为 3.6 V。若此前已开则继续开，若此前已关则继续关。两个阈值分开可减少反复启停。`,
        ],
      ],
      253
    )
    workFigure(
      'P22-2_4',
      '压敏电阻与定值电阻串联接十二伏电源，压力增大时压敏电阻减小。检测电压不超过四伏时报警。',
      (i) => {
        let art = series({
          U: '12 V',
          fixed: i >= 2 ? '4 kΩ' : '定值',
          sensor: '2 kΩ',
          pick: i ? 2 : 0,
          open: i === 3,
          y: 81,
        })
        if (!i) art += caption(180, 27, '报警边界 · 压敏电阻 2 kΩ') + caption(180, 151, '检测端电压为 4 V')
        if (i && i < 3)
          art +=
            caption(238, 39, '4 V', teal) +
            caption(180, 162, i === 1 ? '压力升高 · 取样电压下降' : '固定电阻分压是压敏电阻的两倍', teal)
        if (i === 2) art += caption(121, 39, '8 V', brick)
        if (i === 3)
          art +=
            caption(120, 37, '0 V', gray) +
            caption(236, 37, '12 V', brick) +
            caption(180, 163, '压敏断路 · 电压升高 · 不报警', brick)
        return art
      },
      [
        ['低压报警需取哪一端', '压力升高时压敏电阻减小。检测电压要下降到 4 V，应取压敏电阻两端的电压。'],
        [
          '按边界值设计',
          tex`定值电阻分得 $12-4=8\ \mathrm V$，是压敏电阻分压的两倍。因此 $R_{\text{定}}=2\times2=4\ \mathrm{k}\Omega$。`,
        ],
        [
          '再查断路故障',
          '压敏电阻断路，检测端不分流，定值电阻中没有电流。检测电压为 12 V，未满足低压报警条件。这一阈值检测不到该断路。',
        ],
      ],
      185
    )
  }

  // P26 · Spectral lines and ionisation
  {
    fieldFigure(
      'P26-1',
      '同一个上能级，可以沿不同路径回到基态',
      tex`图中能量以电离界限为零，按氢原子 $E_n=-13.6/n^2\ \mathrm{eV}$ 标出前三个能级。忽略选择定则。从第三能级直接回到基态发出一枚约 12.09 eV 的光子。`,
      (i) => {
        const Y = (e) => 42 - e * 11
        let art =
          caption(180, 21, '氢原子 · 能量单位 eV') +
          r(79, 28, 186, 14, ice) +
          dash(79, 42, 265, 42, gray) +
          t(43, 42, '0', gray)
        for (const j of [1, 2, 3]) {
          const y = Y(-13.6 / j ** 2)
          art +=
            l(79, y, 265, y, ink, 1.9) +
            t(43, y + 5, '−' + round(13.6 / j ** 2)) +
            t(304, y + 5, `n = ${j}`, gray, 13)
        }
        if (!i) art += arrow(119, Y(-13.6 / 9), 119, Y(-13.6), teal, 2.7) + label(190, 139, '12.09 eV', teal)
        if (i === 1)
          art +=
            arrow(114, Y(-13.6 / 9), 114, Y(-3.4), blue, 2.5) +
            arrow(188, Y(-3.4), 188, Y(-13.6), teal, 2.5) +
            label(189, 72, '1.89 eV', blue, 13) +
            label(136, 137, '10.20 eV', teal)
        if (i === 2)
          art += arrow(119, Y(-13.6), 119, Y(-13.6 / 9), plum, 2.6) + label(196, 134, '12.09 eV', plum)
        art += caption(
          180,
          226,
          ['一次发出一枚光子', '两次发光 · 总能量相同', '从基态吸收单枚光子'][i],
          i === 2 ? plum : teal
        )
        return art
      },
      [
        ['直接回落'],
        [
          '经过第二级',
          '先由第三能级到第二能级，发出约 1.89 eV 的光子，再到基态发出 10.20 eV 光子。两枚能量相加等于直接跃迁的能量。',
        ],
        [
          '反过来激发',
          '光子被完整吸收时，要从基态跃迁到第三能级，光子能量必须匹配两能级之差。图上数值经过舍入，箭头向上表示吸收。',
        ],
      ],
      243
    )
    function foil(i) {
      if (i === 0) {
        return (
          caption(180, 22, '散射现象示意 · 不按数量比例') +
          emitter(66, 107) +
          panel(153, 43, 7, 127, 'ochre') +
          rep(3, (j) => arrow(68, 92 + 15 * j, 318, 92 + 15 * j, teal, 2, 7)) +
          p('M70 109H155L112 53', brick, 2.2) +
          arrow(116, 58, 103, 41, brick, 2.3) +
          t(169, 191, '薄金箔', gray) +
          label(260, 71, '绝大多数', teal) +
          label(62, 53, '极少数', brick)
        )
      }
      // Classical repulsive scattering, X,Y measured from a fixed nucleus.
      const x = 188,
        y = 129,
        a = 5
      function ray(b, c) {
        const d = Math.hypot(a, b),
          data = []
        for (let k = -250; k < 250; k++) {
          const q = k / 50,
            u = x - a + (b * b * Math.sinh(q) - a * a * Math.cosh(q)) / d,
            v = y - b - (a * b * Math.exp(q)) / d
          if (u > 18 && u < 337 && v > 30 && v < 180) data.push([u, v])
        }
        return (
          p('M' + data.map((row) => row.map((n) => round(n)).join(' ')).join(' '), c, 2.4) +
          arrow(...data.at(-8), ...data.at(-1), c, 2.4)
        )
      }
      let art =
        caption(180, 21, '放大单核附近 · 入射方向向右') +
        charge(x, y, 1, 9) +
        ray(58, teal) +
        label(265, 138, '原子核', brick)
      if (i === 2) art += ray(2, brick)
      art += caption(
        180,
        199,
        i === 1 ? '远离核 · 方向改变小' : '靠近核 · 强斥力使方向大幅改变',
        i === 1 ? teal : brick
      )
      return art
    }
    workFigure(
      'P26-1_0',
      '带正电的 α 粒子射向金箔，大多直穿，极少数发生大角度偏转。',
      foil,
      [
        [
          '解释常见现象',
          '绝大多数粒子的运动方向几乎不变。若用有核模型解释，它们离核较远，经过的区域电场较弱。图中只放大单个原子核附近。',
        ],
        [
          '同时解释罕见现象',
          '极少数粒子从很靠近核的地方掠过，受到强烈的库仑斥力。这两项事实共同支持原子的正电荷集中在体积很小的核内。',
        ],
      ],
      216
    )
    workFigure(
      'P26-1_1',
      '氢原子从第二能级回到基态，能量由负三点四变为负十三点六电子伏。',
      (i) => {
        let art =
          caption(180, 24, '氢原子 · E / eV') +
          l(84, 51, 309, 51, ink, 2) +
          l(84, 161, 309, 161, ink, 2) +
          t(49, 56, '−3.4') +
          t(49, 166, '−13.6') +
          t(320, 76, 'n=2', gray, 13) +
          t(319, 186, 'n=1', gray, 13) +
          arrow(122, 51, 122, 161, blue, 2.7)
        if (i) art += dim(184, 51, 184, 161, teal) + label(231, 112, i === 1 ? '能量差' : '10.2 eV', teal)
        if (i === 2) art += sinSpace(144, 77, 108, 8, 26, plum) + photon(261, 76, 'ochre', 0.88)
        art += caption(180, 212, ['向下跃迁', '高能级减低能级', '发出光子能量 10.2 eV'][i], i ? teal : gray)
        return art
      },
      [
        [
          '取正的能量差',
          '第二能级较高，数值是 −3.4 eV。跃迁到基态时，把初态能量减去末态能量，得到原子释放的能量。',
        ],
        ['转给一枚光子', tex`忽略反冲，$h\nu=E_2-E_1=(-3.4)-(-13.6)=10.2\ \mathrm{eV}$。`],
      ],
      229
    )
    workFigure(
      'P26-1_2',
      '大量氢原子从第四能级回落到基态，忽略选择定则和精细结构。',
      (i) => {
        const Y = (n) => 54 + 40 * (4 - n)
        let art = caption(180, 23, '四个能级 · 级间距示意')
        for (let n = 1; n <= 4; n++) art += t(39, Y(n) + 5, `n = ${n}`, gray) + l(73, Y(n), 324, Y(n), ink, 2)
        if (i) {
          const transitions = [
            [4, 3],
            [4, 2],
            [4, 1],
            [3, 2],
            [3, 1],
            [2, 1],
          ]
          for (const [j, [a, b]] of transitions.entries()) {
            if (i === 1 && a !== 4) continue
            const x = 92 + 43 * j
            art += arrow(x, Y(a), x, Y(b), a === 4 ? teal : a === 3 ? blue : brick, 2.6)
          }
        }
        art += caption(
          180,
          210,
          ['从 n = 4 开始', '先数从第四能级出发的三种', '3 + 2 + 1 = 6 种频率'][i],
          i ? teal : gray
        )
        return art
      },
      [
        [
          '先看第一步',
          '原子可先从第四能级跃迁到第三、第二或第一能级。大量原子可以走不同路径，这三种情况都要计入。',
        ],
        [
          '继续数新的能级对',
          tex`从第三能级还能到第二、第一能级，第二能级能到第一能级。这六对氢原子能级的能量差互异。单个原子一次回落最多发出 3 枚光子。`,
        ],
      ],
      227
    )
    workFigure(
      'P26-1_3',
      '基态氢原子吸收一枚十二点七五电子伏的光子，需要确定最终能级和可能出现的最长波长。',
      (i) => {
        if (!i)
          return (
            caption(180, 24, '从基态吸收一枚光子') +
            l(73, 166, 309, 166, ink, 2) +
            t(43, 171, '−13.6') +
            t(47, 53, 'eV') +
            dash(73, 51, 309, 51) +
            label(173, 56, '激发态待求', blue) +
            arrow(102, 166, 102, 54, blue, 2.7) +
            sinSpace(143, 107, 81, 9, 17, plum) +
            photon(234, 107) +
            label(219, 137, '12.75 eV', plum) +
            t(181, 206, 'Eₙ = −13.6 / n²', gray)
          )
        const ys = [0, 178, 122, 77, 45]
        let art = caption(180, 21, '能量单位 eV · 级间距示意')
        for (let j = 1; j <= 4; j++) {
          art +=
            l(72, ys[j], 303, ys[j], ink, 1.8) +
            t(34, ys[j] + 5, '−' + round(13.6 / (j * j))) +
            t(329, ys[j] + 5, `n=${j}`, gray, 13)
        }
        art += arrow(104, 178, 104, 45, blue, 2.5)
        if (i === 2)
          art +=
            arrow(201, 45, 201, 77, brick, 2.5) +
            label(250, 66, '最小差', brick) +
            label(198, 155, 'ΔE ≈ 0.661 eV', teal)
        art += caption(180, 214, i === 1 ? '吸收后 n = 4' : '最长波长约 1876 nm', teal)
        return art
      },
      [
        [
          '先算吸收后的能量',
          tex`$E_n=-13.6+12.75=-0.85\ \mathrm{eV}$。代入 $E_n=-13.6/n^2$ 得 $n^2=16$，故 $n=4$。`,
        ],
        [
          '保留最小能量差的精度',
          tex`波长最长对应 $4\to3$。按能级公式直接算，$\lambda=1240/[13.6(1/9-1/16)]\ \mathrm{nm}\approx1876\ \mathrm{nm}$。图中的能级值已舍入，避免中途用近似差相除。`,
        ],
      ],
      232
    )
    workFigure(
      'P26-1_4',
      '能量为负三点四电子伏的氢原子，吸收一枚五电子伏光子后电离。',
      (i) => {
        const Y = (e) => 87 - 26 * e
        let art =
          caption(180, 22, '电离能量零点 · 单位 eV') +
          r(76, 35, 236, 52, ice) +
          dash(76, Y(0), 312, Y(0), gray) +
          l(76, Y(-3.4), 312, Y(-3.4), ink, 2) +
          t(47, Y(-3.4) + 5, '−3.40') +
          t(47, Y(0) + 5, '0') +
          label(235, 79, '自由电子区', gray)
        if (!i)
          art += sinSpace(100, 123, 76, 9, 17, plum) + photon(184, 123) + label(249, 129, '5.00 eV', plum)
        if (i) art += arrow(110, Y(-3.4), 110, Y(0), blue, 2.6) + label(227, 135, '先消耗 3.40 eV', blue)
        if (i === 2) art += arrow(110, Y(0), 110, Y(1.6), teal, 2.6) + label(211, 50, '剩余 1.60 eV', teal)
        art += caption(180, 212, ['初态 n = 2', '先达到电离界限', '剩余部分为电子的动能'][i], i ? teal : gray)
        return art
      },
      [
        [
          '先算脱离束缚所需能量',
          tex`电子在无穷远处静止对应能量为零。从 $-3.40\ \mathrm{eV}$ 到零需要吸收 $3.40\ \mathrm{eV}$。`,
        ],
        [
          '超出部分计入动能',
          tex`忽略反冲，电子在无穷远处的动能 $E_k=5.00-3.40=1.60\ \mathrm{eV}$。连续态的动能可以取连续的值。`,
        ],
      ],
      230
    )
  }

  {
    function reverse(captionText, K, U, forward = false) {
      const x = 87,
        w = 190,
        d = forward ? w : Math.min(1, K / U) * w
      let art =
        caption(180, 25, captionText) +
        panel(x - 15, 52, 15, 108, 'ochre') +
        panel(x + w, 52, 15, 108, 'slate') +
        polarity(x - 7, 40, forward ? -1 : 1) +
        polarity(x + w + 7, 40, forward ? 1 : -1) +
        label(46, 116, 'K', gray) +
        label(315, 116, 'A', gray)
      if (K > 0)
        art +=
          arrow(x, 93, x + d, 93, blue, 2.5) +
          charge(x + d * 0.38, 93, -1, 10) +
          (d < w ? arrow(x + d, 113, x + 8, 113, brick, 2.1) : '')
      art +=
        arrow(forward ? 139 : 222, 137, forward ? 222 : 139, 137, teal, 2.5) + label(181, 158, '电场力', teal)
      return art
    }
    fieldFigure(
      'P26-2',
      '光电子离开阴极后，反向电压如何筛选它们',
      tex`左极 K 发出光电子，收集极 A 电势较低。只追踪沿极板法线逸出的最快电子，最大初动能为 1.2 eV。反向电压 0.6 V，电子到 A 时还有 0.6 eV 动能。`,
      (i) => {
        const u = [0.6, 1.2, 1.8][i]
        let art = reverse(`反向电压 ${u} V`, 1.2, u)
        if (i >= 1)
          art +=
            dot(87 + (190 * 1.2) / u, 93, 4.8, brick) +
            label(183, 69, i === 1 ? '刚到 A 板' : '提前停下', brick)
        art += caption(
          180,
          199,
          ['最快电子仍能到达', '临界状态 · 初动能恰好用完', '最快电子也折返'][i],
          i ? brick : teal
        )
        return art
      },
      [
        ['较弱'],
        [
          '遏止电压',
          tex`当 $eU_{\text{遏}}=E_{k\max}$，最快电子到达收集极时动能刚好为零。此时为光电流降到零的临界状态。`,
        ],
        [
          '超过遏止电压',
          '反向电压继续增大。在匀强电场中，最快电子走过板间距的三分之二就已耗尽初动能，随后折返。图中返回箭头错开表示。',
        ],
      ],
      217
    )
    workFigure(
      'P26-2_0',
      '单色光频率超过截止频率，保持照射面积和频率不变，增加光强。',
      (i) => {
        if (i === 2)
          return (
            axis(154, 165, 332, 31, '', '', 176, 31) +
            t(132, 37, 'I', gray) +
            t(335, 186, 'U', gray) +
            rep(
              2,
              (j) =>
                curve(
                  (x) => [69 + 238 * x, 165 - (j ? 118 : 59) * x * x * (3 - 2 * x)],
                  0,
                  1,
                  j ? teal : blue,
                  2.5
                ) +
                l(307, j ? 47 : 106, 326, j ? 47 : 106, j ? teal : blue, 2.5) +
                label(302, j ? 33 : 92, j ? '强光' : '弱光', j ? teal : blue)
            ) +
            point(69, 165) +
            t(69, 190, '−U遏', brick) +
            t(156, 190, '0') +
            caption(180, 220, '饱和电流增大 · 截止位置相同', teal)
          )
        let art = caption(180, 25, '同一金属 · 两次照射频率相同') + split(180, 44, 121)
        art += rep(2, (j) => {
          const x = 94 + 173 * j,
            n = j ? 4 : 2
          return (
            panel(x - 57, 136, 114, 15, 'sand') +
            rep(n, (k) => {
              const u = x + 27 * (k - (n - 1) / 2)
              return g(u, 49, sinSpace(0, 0, 55, 5, 19, plum), 90) + photon(u, 117, 'ochre', 0.8)
            }) +
            t(x, 185, j ? '强光' : '弱光')
          )
        })
        if (i) art += caption(180, 221, '强光每秒送到的光子更多', teal)
        return art
      },
      [
        [
          '区分个数和能量',
          tex`每枚光子能量为 $h\nu$，频率不变。照射面积不变时增强光强，单位时间到达的光子数增多，逸出电子数也随之增加。`,
        ],
        [
          '分别读两端',
          tex`光电流图的饱和平台升高。由于 $E_{k\max}=h\nu-W_0$ 不变，反向截止点不变，遏止电压大小相同。`,
        ],
      ],
      237
    )
    workFigure(
      'P26-2_1',
      '光子能量四点五电子伏，金属逸出功二点二电子伏，求遏止电压的大小。',
      (i) => {
        if (i === 2)
          return (
            reverse('遏止临界状态', 2.3, 2.3) +
            label(179, 72, '末动能为零', blue) +
            caption(180, 201, '反向电压大小 2.3 V', teal)
          )
        let art = caption(180, 24, '能量单位 eV') + r(44, 49, 270, 23, plum) + t(180, 66, '光子 4.5', white)
        art +=
          r(44, 115, 132, 23, orange) +
          r(176, 115, 138, 23, i ? teal : '#b7d3cf') +
          label(108, 100, '逸出功 2.2', brick) +
          label(247, 100, i ? '最大初动能 2.3' : '余量待求', teal)
        if (i) art += caption(180, 186, '还需电场力做负功', teal)
        return art
      },
      [
        ['先从光子扣除逸出功', tex`电子刚逸出时，最大初动能为 $4.5-2.2=2.3\ \mathrm{eV}$。`],
        [
          '让最快电子恰好停下',
          tex`沿法线射出的最快电子穿过反向电场，克服电场力做功 $eU_{\text{遏}}=2.3\ \mathrm{eV}$，所需电压大小为 2.3 V。`,
        ],
      ],
      218
    )
    workFigure(
      'P26-2_2',
      '三百一十纳米的光照射金属，逸出功二点五电子伏。电子再由三伏电压加速。',
      (i) => {
        if (!i)
          return (
            reverse('收集极电势高 3 V', 1, 1, true) +
            sinSpace(14, 83, 55, 6, 14, plum) +
            label(182, 68, '加速电场', teal) +
            caption(180, 193, '波长 310 nm · 逸出功 2.5 eV')
          )
        let art = caption(180, 26, '能量单位 eV') + r(37, 53, 240, 21, plum) + t(156, 69, '光子 4.0', white)
        art +=
          r(37, 111, 150, 21, orange) +
          r(187, 111, 90, 21, teal) +
          label(109, 101, '逸出功 2.5', brick) +
          label(232, 101, '初动能 1.5', teal)
        if (i === 2)
          art +=
            r(37, 164, 90, 21, teal) +
            r(127, 164, 180, 21, blue) +
            t(214, 180, '电场做功 3.0', white) +
            caption(180, 212, '到达阳极 · 最大动能 4.5 eV', teal)
        return art
      },
      [
        [
          '先判断刚逸出时的能量',
          tex`$E_\gamma=hc/\lambda=1240/310=4.0\ \mathrm{eV}$。减去逸出功，最大初动能为 1.5 eV。`,
        ],
        [
          '加速电场继续做功',
          tex`电子从低电势向高电势运动，电场力做正功 $eU=3.0\ \mathrm{eV}$。所以最大末动能为 $1.5+3.0=4.5\ \mathrm{eV}$。`,
        ],
      ],
      231
    )
    workFigure(
      'P26-2_3',
      '两次入射光频率分别为六和八乘十的十四次方赫兹，遏止电压为零点四和一点二伏。',
      (i) => {
        const X = (n) => 45 + 31 * n,
          Y = (u) => 168 - u * 96
        let art =
          axis(45, 168, 326, 25, '', '') +
          t(79, 23, 'U / V', gray) +
          t(285, 211, 'ν / (10¹⁴ Hz)', gray, 13) +
          t(45, 188, '0')
        for (const [n, u] of [
          [6, 0.4],
          [8, 1.2],
        ]) {
          art +=
            dash(45, Y(u), X(n), Y(u)) +
            dash(X(n), Y(u), X(n), 168) +
            point(X(n), Y(u)) +
            t(23, Y(u) + 5, String(u)) +
            t(X(n), 188, String(n))
        }
        if (i >= 1) art += l(X(6), Y(0.4), X(8), Y(1.2), blue, 2.7)
        if (i === 1)
          art +=
            p(`M${X(6)} ${Y(0.4)}H${X(8)}V${Y(1.2)}`, brick, 2) +
            label(316, 94, '0.8 V', brick) +
            caption(140, 226, '斜率 = h / e', teal)
        if (i === 2)
          art +=
            l(X(5), 168, X(6), Y(0.4), blue, 2.7) +
            point(X(5), 168, blue) +
            t(X(5), 188, '5', blue) +
            caption(120, 225, '横轴截距给出截止频率', teal)
        if (i === 3)
          art +=
            r(X(4) - 3, 45, 6, 121, '#ffcb9a') +
            t(X(4), 188, '4', brick) +
            point(X(5), 168, blue) +
            t(X(5), 188, '5', blue) +
            l(X(5), 168, X(6), Y(0.4), blue, 2.7) +
            caption(115, 225, '低于截止频率', brick)
        return art
      },
      [
        [
          '求斜率再乘元电荷',
          tex`$U=(h/e)(\nu-\nu_0)$。图线斜率为 $(1.2-0.4)/(2\times10^{14})=4\times10^{-15}\ \mathrm{V\cdot s}$，故 $h=6.4\times10^{-34}\ \mathrm{J\cdot s}$。`,
        ],
        [
          '外推到横轴',
          tex`按相同斜率，将 0.4 V 再降到零，频率需从 $6\times10^{14}\ \mathrm{Hz}$ 减少 $1\times10^{14}\ \mathrm{Hz}$。故截止频率为 $5\times10^{14}\ \mathrm{Hz}$。`,
        ],
        [
          '不把直线延到负电压',
          tex`$4\times10^{14}\ \mathrm{Hz}$ 低于阈值。单枚光子能量不足时，增强光强仍不能引发通常的单光子光电效应。`,
        ],
      ],
      241
    )
    workFigure(
      'P26-2_4',
      '一束光同时照射两种金属，两种逸出功为二点二和三点零电子伏。原来甲的遏止电压为一点一伏，现将频率降为原来的八成。',
      (i) => {
        const X = (e) => 62 + 73 * e
        let art =
          caption(180, 24, '同一入射光 · 能量单位 eV') +
          rep(2, (j) => {
            const y = 92 + 57 * j,
              w = j ? 3 : 2.2
            return (
              t(33, y + 5, j ? '乙' : '甲') +
              r(X(0), y - 11, X(w) - X(0), 22, j ? blue : teal) +
              t(140, y + 5, `逸出功 ${w.toFixed(1)}`, white)
            )
          })
        if (!i) art += caption(180, 195, '原先甲的遏止电压为 1.1 V', gray)
        if (i) {
          const end = X(i === 1 ? 3.3 : 2.64)
          art +=
            l(end, 57, end, 174, brick, 2.5, '4 3') +
            label(end - 25, 51, i === 1 ? '原光子 3.30' : '新光子 2.64', brick)
          if (i === 1) art += r(X(2.2), 81, X(3.3) - X(2.2), 22, honey) + label(262, 97, '1.10', ink)
          art += caption(180, 196, i === 1 ? '由甲反推光子能量' : '只超过甲的逸出功', teal)
        }
        return art
      },
      [
        ['从旧遏止电压反推', tex`原光子能量 $h\nu=W_{\text{甲}}+eU_{\text{遏}}=2.2+1.1=3.3\ \mathrm{eV}$。`],
        [
          '改变频率后分别检查',
          tex`新光子能量为 $0.80\times3.3=2.64\ \mathrm{eV}$。它高于甲的 2.2 eV，却低于乙的 3.0 eV，故只有甲可发生单光子光电效应。`,
        ],
      ],
      216
    )
  }

  {
    function ripples(x, y, w, period, c) {
      // Wavefronts at equal phase and the trace of a single sinusoidal
      // amplitude. They do not describe the trajectory of a particle.
      return (
        rep(1 + Math.floor(w / period), (k) =>
          l(x + k * period, y - 30, x + k * period, y + 30, light, 1.4, '3 2')
        ) + sinSpace(x, y, w, 23, period, c, Math.PI / 2)
      )
    }
    fieldFigure(
      'P26-3',
      '动量、动能和德布罗意波长如何一起变',
      tex`先看质量为 $m$、动量为 $p$ 的低速粒子。余弦线表示物质波在某时刻的示意波形，竖虚线之间是一个波长。粒子沿水平方向运动。`,
      (i) => {
        const w = [120, 60, 60][i]
        return (
          caption(180, 25, ['质量 m · 动量 p', '质量 m · 动量 2p', '质量 4m · 动量 2p'][i]) +
          ripples(58, 92, 240, w, i ? teal : blue) +
          brace(58, 130, 58 + w, i ? 'λ/2' : 'λ', gray) +
          caption(180, 190, ['动能 E · 波长 λ', '动能 4E · 波长 λ/2', '动能 E · 波长 λ/2'][i], teal)
        )
      },
      [
        ['原粒子'],
        [
          '同质量，动量加倍',
          tex`由 $\lambda=h/p$，动量变为原来的 2 倍，波长减半。低速条件下 $E_k=p^2/(2m)$，动能增为原来的 4 倍。`,
        ],
        [
          '改用重粒子',
          tex`质量为原来的 4 倍，动能和最初相同。由 $p=\sqrt{2mE_k}$，动量是最初的 2 倍，物质波波长仍为最初的一半。`,
        ],
      ],
      209
    )
    function impacts(x, y, n) {
      let art = panel(x, y, 158, 107, 'slate') + r(x + 6, y + 6, 146, 95, '#113846')
      // Deterministic illustrative double-slit sample. The acceptance rate
      // has the cos² fringes and a broad illumination envelope.
      art += pixels((put) => {
        let kept = 0
        for (let k = 1; k < 6500 && kept < n; k++) {
          const u = 142 * ((k * 0.61803398875) % 1) - 71,
            v = 91 * ((k * 0.754877666) % 1)
          const weight = Math.cos((Math.PI * u) / 20) ** 2 * (1 - 0.58 * (u / 71) ** 2)
          if ((k * 0.569840291) % 1 > weight) continue
          put(k % 4 ? mint : ivory, x + 78 + u, y + 7 + v, 2.2, 2.2)
          kept++
        }
      })
      return art
    }
    workFigure(
      'P26-3_0',
      '电子逐个通过双缝，长时间在屏上累积出明暗相间的干涉条纹。',
      (i) => {
        let art = caption(180, 24, '双缝装置 · 电子逐个通过')
        if (!i)
          art +=
            beamGun(62, 103) +
            charge(107, 103, -1, 9) +
            arrow(123, 103, 166, 103, teal, 2.6) +
            panel(174, 41, 9, 32, 'sand') +
            panel(174, 81, 9, 43, 'sand') +
            panel(174, 132, 9, 34, 'sand') +
            panel(301, 41, 10, 125, 'slate') +
            t(177, 189, '两条狭缝') +
            t(304, 189, '屏')
        else
          art +=
            impacts(14, 51, 1) +
            impacts(188, 51, i === 1 ? 25 : 870) +
            t(93, 184, '单个电子') +
            t(267, 184, i === 1 ? '先后记录少量电子' : '长时间积累')
        if (i === 2) art += caption(180, 217, '落点局域 · 分布有干涉条纹', teal)
        return art
      },
      [
        [
          '看每次记录',
          '一次探测只留下一个局部亮点。在足够弱的束流中，各电子先后单独经过装置，少量落点还不易显示规律。',
        ],
        [
          '再看大量事件',
          '大量电子的落点概率呈稳定的干涉条纹，表明电子具有波动性。这个现象无需假定两个电子同时经过双缝后相互碰撞。',
        ],
      ],
      234
    )
    workFigure(
      'P26-3_1',
      '电子的动量为三点三乘十的负二十四次方千克米每秒。',
      (i) => {
        let art =
          charge(69, 67, -1, 13) +
          arrow(88, 67, 276, 67, teal, 2.8) +
          label(184, 43, 'p = 3.3 × 10⁻²⁴ kg·m/s', teal)
        if (!i) art += caption(183, 136, 'h = 6.6 × 10⁻³⁴ J·s') + t(180, 175, '待求物质波波长', gray)
        if (i)
          art +=
            ripples(65, 130, 225, 75, blue) +
            brace(65, 169, 140, i === 1 ? 'λ' : '0.20 nm', blue) +
            label(238, 185, i === 1 ? 'λ = h / p' : '1 nm = 10⁻⁹ m', gray)
        return art
      },
      [
        [
          '从动量读波长',
          tex`已知动量，无需求速度或动能。$\lambda=h/p=(6.6/3.3)\times10^{-34+24}\ \mathrm m=2.0\times10^{-10}\ \mathrm m$。`,
        ],
        [
          '改成纳米',
          tex`$1\ \mathrm{nm}=10^{-9}\ \mathrm m$。所以 $\lambda=2.0\times10^{-10}/10^{-9}=0.20\ \mathrm{nm}$。`,
        ],
      ],
      209
    )
    workFigure(
      'P26-3_2',
      '电子两次由静止经一百伏、九百伏电场加速，忽略相对论效应。',
      (i) => {
        let art = caption(180, 24, '同种电子 · 两次从静止出发')
        for (let j = 0; j < 2; j++) {
          const y = 76 + 79 * j,
            x = 97
          art += t(50, y + 5, j ? '900 V' : '100 V')
          if (i === 2) art += ripples(x, y, 216, j ? 36 : 108, j ? teal : blue)
          else {
            art +=
              panel(x, y - 26, 9, 52, 'azure') +
              panel(305, y - 26, 9, 52, 'clay') +
              charge(x + 25, y, -1, 9) +
              polarity(x + 4, y, -1, white, 2.6) +
              polarity(309, y, 1, white, 2.6)
            if (i === 1)
              art +=
                arrow(140, y, 140 + 50 * (j ? 3 : 1), y, teal, 2.6) +
                label(j ? 212 : 164, y - 12, j ? '3p' : 'p', teal)
          }
        }
        art += caption(
          180,
          217,
          ['电荷量大小均为 e', '动能比 1 : 9 · 动量比 1 : 3', '同一长度中波长比 3 : 1'][i],
          i ? teal : gray
        )
        return art
      },
      [
        [
          '比较加速后的动量',
          tex`由 $p^2=2mE_k=2meU$，电压改为 9 倍，动量改为 3 倍。图中箭头长度代表动量大小。`,
        ],
        [
          '波长与动量成反比',
          tex`$\lambda_{100}/\lambda_{900}=p_{900}/p_{100}=3$。下方相同水平距离内的波形重复次数是上方的三倍。`,
        ],
      ],
      233
    )
    workFigure(
      'P26-3_3',
      '电子和质子从静止经过相同大小的加速电压，分别垂直射入同一匀强磁场。',
      (i) => {
        if (!i)
          return (
            caption(180, 23, '等电压加速后 · 分别垂直入射') +
            magnetic(179, 44, 138, 127, false, 4, 4) +
            rep(2, (j) => {
              const y = 73 + 62 * j
              return (
                t(45, y + 5, j ? '质子' : '电子') +
                charge(92, y, j ? 1 : -1, 10) +
                arrow(111, y, 172, y, blue, 2.6)
              )
            }) +
            t(182, 202, '箭头仅表示入射方向', gray)
          )
        if (i === 1)
          return (
            caption(180, 24, '动能相同 · 低速近似') +
            rep(2, (j) => {
              const y = 77 + 68 * j
              return (
                t(51, y + 4, j ? '质子' : '电子') +
                r(96, y - 9, j ? 220 : 220 / Math.sqrt(1836), 18, j ? teal : blue) +
                label(179, y - 20, j ? '√1836 p' : 'p', j ? teal : blue)
              )
            }) +
            caption(180, 197, '质子动量较大 · 波长较短', teal)
          )
        if (i === 2) {
          const x = 86,
            y = 165,
            R = 129,
            small = R / Math.sqrt(1836)
          return (
            magnetic(x, 22, 241, 171, false, 7, 5) +
            arrow(26, y, x, y, ink, 2.3) +
            arc(x, y - R, R, 90, 0, brick, 2.7) +
            arc(x, y + small, small, -90, 90, blue, 2.4) +
            arrow(x, y + 2 * small, 32, y + 2 * small, blue, 2.3) +
            label(268, 57, '质子', brick) +
            label(66, 196, '电子', blue) +
            caption(232, 214, '质子 : 电子 = √1836 : 1', teal)
          )
        }
        return (
          caption(180, 27, '同一磁场 · 电荷量大小相同') +
          label(88, 72, 'λ = h / p', blue, 16) +
          label(263, 72, 'r = p / (eB)', brick, 16) +
          p('M89 91V109H265V91M177 109V131', gray, 1.8) +
          caption(178, 154, 'λr = h / (eB)', teal) +
          t(178, 199, '动量在乘积中约去')
        )
      },
      [
        [
          '从相同动能到不同动量',
          tex`两者动能均为 $eU$。动量大小 $p=\sqrt{2meU}$，质子动量是电子的 $\sqrt{1836}$ 倍。质子波长是电子的 $1/\sqrt{1836}$。`,
        ],
        [
          '保持同一半径比例尺',
          tex`$r=p/(eB)$。质子的半径是电子的 $\sqrt{1836}$ 倍。示意均沿水平方向向右入射，磁场向里，因电荷符号不同弯转方向相反。`,
        ],
        [
          '检查乘积',
          tex`$\lambda r=(h/p)\cdot p/(eB)=h/(eB)$。两者的乘积相同，条件是电荷量大小相同，且都垂直进入同一磁场。`,
        ],
      ],
      231
    )
    workFigure(
      'P26-3_4',
      '两束低速中子波长之比为二比三，甲每个中子动能为四十五毫电子伏。',
      (i) => {
        let art = caption(180, 25, '同一种粒子 · 中子')
        for (const j of [0, 1]) {
          const y = 76 + 77 * j
          art += t(35, y + 5, j ? '乙' : '甲')
          if (!i) art += ripples(64, y, 264, j ? 132 : 88, j ? teal : blue)
          if (i === 1)
            art +=
              arrow(62, y, 62 + 72 * (j ? 2 : 3), y, j ? teal : blue, 2.7) +
              label(153, y - 12, j ? '动量 2 份' : '动量 3 份', j ? teal : blue)
          if (i === 2)
            art +=
              r(62, y - 14, 27 * (j ? 4 : 9), 28, j ? teal : blue) +
              t(114, y + 5, j ? '20 meV' : '45 meV', white)
        }
        art += caption(
          180,
          216,
          ['波长比 2 : 3 · 甲为 45 meV', '动量比 3 : 2', '动能比 9 : 4'][i],
          i ? teal : gray
        )
        return art
      },
      [
        [
          '由波长反推动量',
          tex`两束都是中子。由 $\lambda=h/p$ 得 $p_{\text{甲}}:p_{\text{乙}}=3:2$。乙波长较长，动量较小。`,
        ],
        [
          '同质量时动能比取平方',
          tex`由 $E_k=p^2/(2m)$，动能比为 $9:4$，所以乙束单个中子的动能为 $45\times4/9=20\ \mathrm{meV}$。`,
        ],
      ],
      232
    )
  }

  // P27 · The two independently conserved counts in nuclear reactions.
  {
    const halfChart = (labels, v0, k, end = 3, unit = '') => {
      const X = (j) => 60 + (j * 256) / end,
        Y = (n) => 159 - (n * 119) / v0
      let art =
        axis(60, 159, 339, 22, '', '') +
        caption(155, 22, labels) +
        curve((t) => [X(t), Y(v0 * 2 ** -t)], 0, k, teal, 2.5)
      for (let j = 0; j <= end; j++) {
        const x = X(j),
          v = v0 / 2 ** j,
          y = Y(v)
        if (j <= k) {
          art +=
            dash(x, y, x, 159, gray) +
            dash(60, y, x, y, gray) +
            dot(x, y, 4, teal) +
            t(33, y + 4 + (j === 3 ? 4 : 0), round(v), teal, 13)
        }
        art += t(x, 183, j === 0 ? '0' : unit ? String(j * 6) : j === 1 ? 'T' : j + 'T', ink, 13)
      }
      return art
    }
    fieldFigure(
      'P27-1',
      '按同样的时间切分衰变曲线',
      tex`纵轴按初始母核的总数归一，以百分数表示。对于大量同种母核，经过一个半衰期 $T$ 约剩原来的 50%。`,
      (i) => {
        return (
          halfChart('母核剩余百分比', 100, i + 1) +
          caption(
            180,
            215,
            ['第一段减少初始数的 50%', '第二段减少初始数的 25%', '第三段减少初始数的 12.5%'][i],
            blue
          )
        )
      },
      [
        ['第一段'],
        ['再等一个 T', '第二段从 50% 开始，减半后剩 25%。相邻两段虽然用时相同，减少的数量已经不同。'],
        [
          '推广到任意时刻',
          tex`从 25% 再减半得 12.5%。一般地，$N=N_0(1/2)^{t/T}$。这反映大量同种母核的统计规律，不能预测单个核在何时衰变。`,
        ],
      ],
      233
    )
    const carbon = (x, y, Z) =>
      rep(14, (j) =>
        charge(x + 21 * (j % 7) - 63, y + (j < 7 ? -11 : 11), j % 2 === 0 && j / 2 < Z ? 1 : 0, 10)
      )
    workFigure(
      'P27-1_0',
      '碳十四核发生一次贝塔负衰变，追踪核子数与电荷数。',
      (i) => {
        let art = caption(180, 22, '碳 14 · 质子 6 个，中子 8 个') + carbon(180, 61, 6)
        if (!i)
          return (
            art +
            arrow(180, 90, 180, 141, gray, 2.3) +
            t(214, 119, 'β⁻', blue) +
            caption(180, 171, '子核的质量数、电荷数？', gray)
          )
        if (i === 1)
          return (
            art +
            charge(61, 129, 0, 12) +
            arrow(86, 129, 132, 129, teal, 2.5) +
            charge(155, 129, 1, 11) +
            t(180, 134, '+') +
            charge(207, 129, -1, 10) +
            t(230, 134, '+') +
            t(289, 134, '反中微子', gray) +
            caption(180, 177, '核内一个中子变成一个质子', teal)
          )
        return (
          art +
          arrow(180, 90, 180, 117, teal, 2.3) +
          carbon(180, 145, 7) +
          charge(284, 105, -1, 9) +
          t(278, 87, '放出电子', blue, 13) +
          caption(180, 193, '氮 14 · 质子 7 个，中子 7 个', teal)
        )
      },
      [
        ['跟踪一个中子', 'β⁻ 衰变时，核内一个中子变成一个质子，另有电子和反中微子放出。核子总数不变。'],
        [
          '检查电荷守恒',
          tex`子核的质量数为 14。设子核电荷数为 $Z$，放出的电子电荷数为 $-1$，反中微子不带电，所以 $6=Z-1$，得 $Z=7$。`,
        ],
      ],
      211
    )
    workFigure(
      'P27-1_1',
      '初始母核质量八十毫克，半衰期六小时，考察十八小时末。',
      (i) => {
        if (i === 2)
          return (
            halfChart('母核质量 / mg', 80, 3, 3, 'h') + caption(180, 215, '时间单位 h · 末态约剩 10 mg', teal)
          )
        return (
          caption(180, 23, '母核初始质量 80 mg') +
          panel(39, 58, 45, 44, 'slate') +
          r(44, 63, 35, 34, '#20394a') +
          rep(8, (j) => ball(49 + (j % 4) * 8, 72 + 14 * Math.floor(j / 4), 4, 'ochre')) +
          arrow(103, 80, 282, 80, gray, 2) +
          label(193, 66, '经过 18 h', gray) +
          label(309, 85, '?', blue, 20) +
          l(60, 144, 316, 144, ink, 2) +
          rep(4, (j) => {
            const x = 60 + (256 * j) / 3
            return !i && j === 2 ? '' : l(x, 138, x, 150, ink, 2) + t(x, 169, 6 * j + ' h', ink, 13)
          }) +
          caption(180, 213, i ? '分成三个等长时段' : '每段半衰期 6 h', i ? teal : gray)
        )
      },
      [
        ['数减半次数', tex`$t/T=18/6=3$。每一段都从上一段末尾剩余的母核质量开始算。`],
        ['读剩余质量', tex`依次剩余约 40、20、10 mg。也可直接用 $80\times(1/2)^3=10\ \mathrm{mg}$。`],
      ],
      233
    )
    workFigure(
      'P27-1_2',
      '比较链首、链末的质量数和电荷数，确定两类衰变各有几次。',
      (i) => {
        const box = (x, y, a, z) =>
          panel(x - 39, y - 37, 78, 74, 'slate') +
          r(x - 34, y - 32, 68, 64, ivory) +
          t(x, y - 8, 'A=' + a, blue) +
          t(x, y + 20, 'Z=' + z, brick)
        let art =
          box(58, 71, 238, 92) +
          box(302, 71, 206, 82) +
          arrow(109, 71, 251, 71, gray, 2.3) +
          label(180, 47, i ? 'ΔA = −32' : '多次衰变', i ? blue : gray) +
          label(180, 101, i === 2 ? 'ΔZ = −10' : 'α 与 β⁻', i === 2 ? brick : gray)
        if (!i) return art + caption(180, 151, '两类衰变各发生几次？') + t(180, 188, '先后次序未知', gray)
        if (i === 1)
          return (
            art +
            rep(8, (j) => panel(40 + j * 35, 138, 32, 14, 'azure')) +
            t(180, 178, '每格为一个 α 粒子的 4 个核子', blue) +
            caption(180, 209, '质量数减少 32 · 共 8 次 α', teal)
          )
        return (
          art +
          arrow(256, 147, 64, 147, blue, 2.8) +
          arrow(64, 163, 136, 163, brick, 2.8) +
          t(256, 139, '92', gray) +
          t(64, 139, '76', blue) +
          t(136, 183, '82', brick) +
          caption(180, 206, '电荷数合计减少 16 再补回 6', teal)
        )
      },
      [
        ['先看质量数', tex`只有 $\alpha$ 衰变减少质量数，每次减少 4。由 $238-206=32$ 得知需要 8 次。`],
        [
          '分开合计电荷数',
          tex`8 次 $\alpha$ 使电荷数合计减少 16，而实际只减少 10。每次 $\beta^-$ 使电荷数加一，故有 6 次。图中两段只用于合计，不能推出真实衰变顺序。`,
        ],
      ],
      227
    )
    workFigure(
      'P27-1_3',
      '同一个探测器记录放射源和空白样本的每分钟计数。',
      (i) => {
        let art = caption(180, 24, i ? '每分钟计数 · 深色为本底' : '每分钟总计数')
        const data = i === 2 ? [420, 120, 45] : [420, 120, 20]
        for (let j = 0; j < 3; j++) {
          const x = 83,
            y = 62 + j * 51,
            w = 0.49 * data[j]
          art +=
            t(40, y + 4, i === 2 || j < 2 ? 12 * j + ' h' : '空白') +
            r(x, y - 11, w, 22, i ? teal : blue) +
            (i ? r(x, y - 11, 0.49 * 20, 22, ink) : '') +
            t(321, y + 4, round(data[j])) +
            (i && data[j] > 20
              ? t(j ? 199 : 169, y + 5, '净计数 ' + (data[j] - 20), j ? teal : white, 13)
              : '')
        }
        art += caption(
          180,
          214,
          ['空白样本用于确定稳定本底', '净计数变为四分之一 · 经过两个 T', '24 h 时净计数再加回本底'][i],
          i ? teal : gray
        )
        return art
      },
      [
        [
          '先扣掉固定本底',
          tex`放射源的净计数率从每分钟 $420-20=400$ 次减至 $120-20=100$ 次。12 h 经过两个半衰期，因此 $T=6\ \mathrm h$。`,
        ],
        [
          '最后把本底加回来',
          tex`再过 12 h，净计数率又减至前值的四分之一，即每分钟 25 次。总计数率为每分钟 $25+20=45$ 次。`,
        ],
      ],
      231
    )
    workFigure(
      'P27-1_4',
      '封闭矿物中子核与母核的现存数之比为七比一，形成时只有母核。',
      (i) => {
        const chips = (y, n) => rep(8, (j) => ball(43 + j * 39, y, 13, j < n ? 'ochre' : 'azure'))
        if (i === 2)
          return (
            caption(180, 23, '每行代表相同总数的核') +
            rep(4, (j) => {
              const n = 8 / 2 ** j
              return (
                rep(8, (k) => ball(38 + k * 30, 55 + 39 * j, 11, k < n ? 'ochre' : 'azure')) +
                t(301, 60 + 39 * j, j ? j + ' T' : '初始', gray)
              )
            }) +
            caption(180, 216, '3 × 1.2 亿年 = 3.6 亿年', teal)
          )
        return (
          caption(180, 24, '金色为母核 · 蓝色为稳定子核') +
          (i ? chips(62, 8) + arrow(180, 83, 180, 116, gray, 2.3) : t(180, 80, '形成时 · 只有母核', gray)) +
          chips(139, 1) +
          t(180, 177, '现在 · 子核 7 份，母核 1 份') +
          caption(180, 214, i ? '总数始终是 8 份' : '半衰期为 1.2 亿年', i ? teal : gray)
        )
      },
      [
        [
          '把今天的子核还原成母核',
          '每个子核来自一个母核。没有流失，初始母核数就等于现存母核数与子核数的和。每颗球代表同样多的核。',
        ],
        ['数还剩几分之一', tex`母核剩余比例为 $1/(7+1)=1/8$，对应 3 个半衰期。矿物年龄约为 3.6 亿年。`],
      ],
      233
    )
  }

  {
    // Nucleon locations are counters only. No nucleus is to scale.
    const bundle = (x, y, a = 4, z = 2, s = 11) => {
      const sites =
        a === 4
          ? [
              [-1, -1],
              [1, 1],
              [1, -1],
              [-1, 1],
            ]
          : a === 3
            ? [
                [-1, 0.8],
                [1, 0.8],
                [0, -1],
              ]
            : a === 2
              ? [
                  [-1, 0],
                  [1, 0],
                ]
              : [[0, 0]]
      return sites.map(([u, v], j) => charge(x + s * u, y + s * v, j < z ? 1 : 0, s)).join('')
    }
    fieldFigure(
      'P27-2',
      '从同一组自由核子出发比较结合能',
      '竖直方向表示系统静能。把两个质子和两个中子分开静置作为共同参照。每个核子的静能只计一次。',
      (i) => {
        let art =
          caption(180, 21, '共同参照 · 两质子和两中子') +
          l(28, 70, 335, 70, gray, 1.9) +
          rep(4, (j) => charge(97 + 55 * j, 47, j < 2 ? 1 : 0, 10))
        if (!i)
          return (
            art +
            arrow(38, 173, 38, 92, ink, 2.3) +
            t(68, 144, '静能') +
            t(211, 136, '不同结合方式', gray) +
            caption(180, 212, '相同的自由核子静能之和')
          )
        art +=
          bundle(88, 111, 2, 1) +
          bundle(141, 111, 2, 1) +
          l(51, 91, 171, 91, blue, 2.4) +
          arrow(38, 70, 38, 91, blue, 2) +
          t(113, 150, '两个氘核', blue)
        if (i === 2)
          art +=
            l(200, 202, 322, 202, teal, 2.4) +
            arrow(331, 70, 331, 202, teal, 2.2) +
            bundle(261, 139) +
            t(261, 187, '一个氦 4 核', teal) +
            label(256, 102, '结合得更紧', teal)
        return (
          art + caption(i === 1 ? 180 : 106, 202, i === 1 ? '质量亏损对应结合能' : '下降越多，结合越紧', teal)
        )
      },
      [
        ['同一参照'],
        [
          '分成两个氘核',
          tex`相对于自由核子，结合后核的静能较低。质量亏损为 $\Delta m$ 时，结合能为 $\Delta mc^2$。两颗氘核的结合能要相加。`,
        ],
        [
          '合成一个氦 4 核',
          '图中能级按氘核每核子约 1.1 MeV、氦 4 核每核子约 7.1 MeV 示意。氦 4 的总结合能更大。产物静能更低，差额可转给动能或辐射。',
        ],
      ],
      224
    )
    workFigure(
      'P27-2_0',
      '一个重核分裂和两个轻核结合，比较前后核子结合的紧密程度。',
      (i) => {
        if (!i)
          return (
            caption(180, 23, '裂变和聚变 · 过程示意') +
            ball(72, 73, 30, 'slate') +
            arrow(120, 73, 224, 73, gray, 2.2) +
            ball(255, 73, 21, 'azure') +
            ball(303, 73, 18, 'azure') +
            t(171, 59, '重核裂变') +
            ball(51, 152, 11, 'ochre') +
            ball(90, 152, 11, 'ochre') +
            arrow(120, 152, 224, 152, gray, 2.2) +
            ball(278, 152, 17, 'clay') +
            t(171, 138, '轻核聚变') +
            caption(180, 209, '省略其他产物，图形不按比例', gray)
          )
        let art =
          axis(44, 174, 333, 24, '', '') +
          caption(105, 21, '比结合能') +
          t(300, 197, '质量数', gray) +
          p('M49 173Q56 74 74 63Q97 42 117 42Q223 50 319 73', teal, 2.7) +
          t(169, 34, '中等质量', teal)
        if (i === 1)
          return (
            art +
            t(82, 132, '轻核', blue) +
            t(292, 106, '重核', brick) +
            caption(180, 223, '一般趋势 · 忽略局部起伏', gray)
          )
        art +=
          arrow(56, 128, 78, 59, blue, 2.6) +
          arrow(321, 75, 183, 48, brick, 2.6) +
          label(108, 107, '聚变', blue) +
          label(242, 107, '裂变', brick) +
          caption(180, 223, '总结合能增加时可以放能', teal)
        return art
      },
      [
        [
          '看每个核子平均结合多紧',
          '比结合能是总结合能除以质量数。图中只画总体趋势，中等质量的原子核一般比很轻、很重的原子核有更大的比结合能。',
        ],
        [
          '累加所有产物',
          '若各产物总结合能之和增加，系统静能就能下降，差额转化为动能或辐射。两类过程都可能满足此条件。计算时不能漏掉其他产物。',
        ],
      ],
      241
    )
    workFigure(
      'P27-2_1',
      '反应前后对应的总静质量减少了零点零二零个原子质量单位。',
      (i) => {
        let art =
          l(46, 59, 167, 59, blue, 2.3) +
          l(194, 156, 315, 156, teal, 2.3) +
          t(103, 42, '反应前', blue) +
          t(254, 183, '反应后', teal) +
          dash(167, 59, 311, 59, gray) +
          dash(52, 156, 194, 156, gray) +
          dim(105, 59, 105, 156, brick) +
          label(251, 113, ['Δm = 0.020 u', 'Q = Δm c²', 'Q = 18.63 MeV'][i], i ? teal : brick, 16)
        if (i) art += arrow(179, 65, 179, 146, teal, 2.5)
        return (
          art +
          caption(
            180,
            219,
            ['总静质量变化示意', '1 u 对应静能 931.5 MeV', '减少的静能转为释放的能量'][i],
            i ? teal : gray
          )
        )
      },
      [
        [
          '换成静能差',
          tex`用反应前减去反应后得到 $\Delta m>0$。释放能量 $Q=\Delta m c^2$，题中的 931.5 MeV 已给出 $1\ \mathrm u$ 对应的静能。`,
        ],
        ['一次换算即可', tex`$Q=0.020\times931.5\ \mathrm{MeV}=18.63\ \mathrm{MeV}$。不应再乘一次 $c^2$。`],
      ],
      237
    )
    function linked(i, split) {
      const start = split ? 1.1 : 1.11,
        end = split ? 7.1 : 2.57,
        count = split ? 4 : 3
      const deuterons = (x, y) => bundle(x - 35, y, 2, 1) + t(x, y + 4, '+') + bundle(x + 35, y, 2, 1)
      const helium = (x, y) =>
        split ? bundle(x, y) : bundle(x - 28, y, 3, 2) + t(x + 5, y + 4, '+') + bundle(x + 34, y, 1, 0)
      const a = (4 * start).toFixed(split ? 1 : 2),
        b = (count * end).toFixed(split ? 1 : 2)
      if (i < 2)
        return (
          caption(180, 25, i ? '总结合能 / MeV' : '每核子结合能 / MeV') +
          deuterons(83, 87) +
          helium(274, 87) +
          arrow(split ? 199 : 158, 87, split ? 158 : 199, 87, gray, 2.4) +
          t(83, 142, '两个氘核') +
          t(274, 142, split ? '氦 4' : '氦 3 和中子') +
          label(83, 174, i ? `4 × ${start} = ${a}` : String(start), blue) +
          label(274, 174, i ? `${count} × ${end} = ${b}` : split ? String(end) : `${end} 与 0`, teal) +
          caption(180, 213, '红色为质子，灰色为中子', gray)
        )
      const Y = (t) => 68 + (t * 92) / b,
        d = Y(a)
      return (
        caption(180, 22, '总静能 · 以自由核子为共同参照') +
        l(58, d, 151, d, blue, 2.5) +
        l(214, 160, 304, 160, teal, 2.5) +
        label(105, d - 13, '两个氘核', blue) +
        label(264, 187, split ? '氦 4' : '氦 3 和中子', teal) +
        dash(151, d, 218, d, gray) +
        dash(153, 160, 214, 160, gray) +
        arrow(178, split ? 160 : d, 178, split ? d : 160, brick, 2.7) +
        label(258, (160 + d) / 2 + 4, split ? '输入 24' : '释放 3.27', brick) +
        caption(180, 220, split ? '28.4 − 4.4 = 24 MeV' : '7.71 − 4.44 = 3.27 MeV', teal)
      )
    }
    workFigure(
      'P27-2_2',
      '两个氘核聚变后形成氦三核和一个自由中子，比较总结合能。',
      (i) => linked(i, false),
      [
        [
          '先把平均值乘回去',
          tex`初态四个核子都在氘核内。末态只有三个核子结合在氦 3 核内，自由中子的结合能为 0。初态总结合能 $4\times1.11=4.44\ \mathrm{MeV}$，末态为 $3\times2.57=7.71\ \mathrm{MeV}$。`,
        ],
        ['看总静能降低多少', '总结合能增加了 3.27 MeV，系统静能相应减少 3.27 MeV。这一差额就是释放的能量。'],
      ],
      237
    )
    workFigure(
      'P27-2_3',
      '静止母核发生二体衰变，子核质量是 α 粒子的五十倍。',
      (i) => {
        let art = caption(180, 24, '释放 5.10 MeV · 全部转为动能')
        if (!i)
          return (
            art +
            ball(180, 71, 25, 'slate') +
            label(237, 76, '静止', gray) +
            arrow(164, 100, 112, 134, gray, 2) +
            arrow(197, 100, 245, 134, gray, 2) +
            bundle(87, 147, 4, 2, 8) +
            ball(274, 147, 24, 'slate') +
            t(87, 193, 'α 粒子 · m') +
            t(274, 193, '子核 · 50m')
          )
        if (i === 1)
          return (
            art +
            bundle(129, 95, 4, 2, 8) +
            ball(231, 95, 24, 'slate') +
            arrow(129, 95, 31, 95, blue, 2.9) +
            arrow(231, 95, 329, 95, blue, 2.9) +
            label(79, 75, 'p', blue, 16) +
            label(280, 75, 'p', blue, 16) +
            t(129, 139, 'm') +
            t(231, 139, '50m') +
            caption(180, 186, '总动量为零 · 动量大小相等', teal)
          )
        return (
          art +
          caption(180, 66, '动能与质量成反比') +
          r(29, 91, 300, 22, teal) +
          r(329, 91, 6, 22, brick) +
          t(178, 107, 'α 粒子 · 50 份', white) +
          p('M332 115V140H288', brick, 1.7) +
          t(248, 146, '子核 1 份', brick) +
          caption(180, 192, 'α 得 5.00 MeV · 子核得 0.10 MeV', teal)
        )
      },
      [
        [
          '用反冲定动量',
          '内力改变两物体各自的动量，总动量保持为零。只有两个产物，两者的动量大小相等，方向相反。',
        ],
        [
          '按质量反比分能量',
          tex`非相对论近似下 $E_k=p^2/(2m)$。因此较轻的 $\alpha$ 粒子分得 50 份，子核分得 1 份，每份 $5.10/51=0.10\ \mathrm{MeV}$。`,
        ],
      ],
      213
    )
    workFigure(
      'P27-2_4',
      '把一个氦四核拆成两个氘核，核子种类和数目保持不变。',
      (i) => linked(i, true),
      [
        [
          '两侧都用总结合能',
          tex`氦 4 核的总结合能为 $4\times7.1=28.4\ \mathrm{MeV}$。两个氘核共有 4 个核子，结合能合计为 $4\times1.1=4.4\ \mathrm{MeV}$。`,
        ],
        ['总结合能减小', '拆分后系统静能升高。若无额外动能等支出，至少要提供两者总结合能之差 24 MeV。'],
      ],
      237
    )
  }

  {
    // P28 · What does the evidence support, and over what interval?
    function starField(x, y, w, h, count = 31) {
      return (
        r(x, y, w, h, '#132e46') +
        pixels((put) => {
          for (let j = 0; j < count; j++) {
            const z = j % 4 ? 1.4 : 2
            put(
              [ice, '#86b8df', ivory][j % 3],
              x + 6 + ((j * 127) % (w - 12)),
              y + 6 + ((j * j * 41 + 35 * j) % (h - 12)),
              z,
              z
            )
          }
        })
      )
    }
    const jupiter = (x, y, a) =>
      g(
        x,
        y,
        tile(
          -10,
          -10,
          [
            '.......111111.......',
            '.....1144443311.....',
            '....143333333221....',
            '...12322211221211...',
            '..1443433333233211..',
            '.133333444443333211.',
            '.134444445444443321.',
            '12312222222222222211',
            '14444323323323223321',
            '14555434555544444321',
            '14433443343443333221',
            '12221222222122222211',
            '12323332212220022211',
            '.144443332222223321.',
            '.134443334333333211.',
            '..1322232322212211..',
            '...13333333333221...',
            '....123332232221....',
            '.....1122222211.....',
            '.......111111.......',
          ],
          ['#994126', '#734843', '#bc7755', '#e7b981', '#ffdaa3', '#fff2cf'],
          1
        ),
        0,
        a
      )
    function lamp(x, y, k, c = 'ochre') {
      return g(
        x,
        y,
        ball(0, 0, 15, c) +
          panel(-7, 11, 14, 15, 'slate') +
          rep(4, (j) => r(-8, 11 + 4 * j, 16, 2, ink)) +
          rep(5, (j) => l(...xy(0, 0, 21, -180 + 45 * j), ...xy(0, 0, 28, -180 + 45 * j), honey, 2.6)),
        0,
        k
      )
    }
    function flywheel(x, y, n = 6) {
      return (
        o(x, y, 22, warm, ink, 3) +
        o(x, y, 19, ivory, rust, 3) +
        rep(n, (j) => l(x, y, ...xy(x, y, 18, 20 + (j * 360) / n), ink, 2.1)) +
        ball(x, y, 6, 'ochre')
      )
    }
    function steamEngine(x, y) {
      return g(
        x,
        y,
        panel(-60, 17, 120, 11, 'slate') +
          panel(-55, -23, 64, 43, 'clay') +
          panel(-47, -47, 15, 30, 'sand') +
          panel(-50, -53, 21, 8, 'slate') +
          panel(-31, -34, 25, 17, 'slate') +
          panel(-44, 0, 28, 19, 'slate') +
          r(-40, 4, 20, 11, ink) +
          crisp(r(-39, 10, 15, 4, orange) + r(-34, 7, 5, 5, sun)) +
          panel(3, -3, 46, 19, 'slate') +
          flywheel(35, -3) +
          l(1, 6, 38, 7, gray, 5) +
          ball(38, 7, 4, 'slate') +
          ball(-40, -63, 7, 'slate') +
          ball(-28, -72, 6, 'slate')
      )
    }
    fieldFigure(
      'P28-1',
      '两台设备耗电一样，供电条件也一样吗',
      '一条小型供电线路最多稳定输出 3 kW。设备甲以 2 kW 连续工作 4 h，耗电 8 kW·h。设备正在运行时，供电功率足够。',
      (i) => {
        const x = 63,
          y = 167,
          w = i === 0 ? 252 : 126,
          h = i === 0 ? 56 : 112
        let art =
          axis(x, y, 339, 20, '', '') +
          t(102, 19, 'P / kW', gray) +
          t(325, 209, 't / h', gray) +
          rep(4, (j) => t(39, y + 5 - 28 * (j + 1), j + 1, gray)) +
          rep(5, (j) => t(x + 63 * j, 188, j, gray))
        if (i === 2)
          art += r(x, 111, 252, 56, ice) + r(x, 55, 126, 56, peach) + label(123, 76, '缺 1 kW', brick)
        else art += r(x, y - h, w, h, i ? warm : ice)
        art +=
          p(`M63 ${y - h}h${w}v${h}`, i ? rust : blue, 2.4) +
          dash(x, 83, 321, 83, teal, 2.2) +
          label(260, 75, '供电上限', teal) +
          label(i ? 123 : 181, 144, i ? '乙' : '甲', i ? rust : blue)
        if (i === 2) art += p('M63 111H315V167', blue, 2.4) + t(253, 144, '甲', blue)
        return (
          art +
          caption(180, 222, ['甲 · 2 × 4 = 8 kW·h', '乙 · 4 × 2 = 8 kW·h', '面积相等，峰值功率不同'][i], teal)
        )
      },
      [
        ['设备甲'],
        [
          '设备乙',
          '乙以 4 kW 工作 2 h，电功率图线下的矩形面积也为 8 kW·h。检查供电，还要看运行时的功率能否达到 4 kW。',
        ],
        [
          '与上限比较',
          '相同电量下，乙需要更大的瞬时功率。只有这条线路供电时，乙比上限高出 1 kW，不能按题设方式运行。',
        ],
      ],
      239
    )
    workFigure(
      'P28-1_0',
      '望远镜中几颗卫星绕木星运动，判断这一观测支持的结论。',
      (i) => {
        if (!i)
          return (
            caption(180, 23, '望远镜视野示意') +
            starField(17, 36, 326, 137, 60) +
            jupiter(179, 103, 3.6) +
            [41, 99, 264, 307].map((x, j) => ball(x, 103 + (j - 1) * 2, [5, 7, 6, 5][j], 'slate')).join('') +
            t(180, 201, '木星与它的卫星 · 大小和距离示意', gray)
          )
        let art = caption(180, 24, '追踪卫星与木星的相对位置') + starField(17, 36, 326, 136, 39)
        for (const [j, a] of [51, 79, 111, 147].entries()) {
          const b = a * 0.42,
            q = [145, -45, 23, 201][j] * degree
          art +=
            ellipse(180, 102, a, b, 'none', j === 1 ? mint : light, 1.4) +
            ball(180 + a * Math.cos(q), 102 + b * Math.sin(q), 6, 'ochre')
        }
        if (i === 2) art += o(180, 102, 22, 'none', sun, 2.5) + t(304, 56, '共同绕转', sun)
        return (
          art +
          jupiter(180, 102, 1.6) +
          t(180, 198, i === 1 ? '示意轨迹 · 不能确定精确轨道形状' : '至少有天体绕地球以外的中心运动', teal)
        )
      },
      [
        [
          '只看这一组的运动',
          '图中示意几颗卫星在木星附近绕它运动。运动关系能从观测得到。轨道的精确形状还需要更多位置数据。',
        ],
        [
          '限定结论范围',
          '一组绕木星运动的实例，就足以说明并非所有天体都只绕地球运动。要推断整个宇宙的结构，还需要其他证据。',
        ],
      ],
      218
    )
    workFigure(
      'P28-1_1',
      '蒸汽机在一小时内消耗的燃料放热四百五十兆焦，有效机械输出二十五千瓦。',
      (i) => {
        if (i === 2)
          return (
            caption(180, 25, '同一小时的能量 · MJ') +
            dim(32, 55, 327, 55, ink) +
            t(180, 49, '燃料放热 450') +
            r(32, 73, 59, 42, teal) +
            r(91, 73, 236, 42, warm) +
            t(61, 99, '90', white) +
            t(205, 99, '其余 360', brick) +
            t(61, 139, '机械功', teal) +
            caption(180, 186, '90 ÷ 450 = 20%', teal)
          )
        return (
          caption(180, 24, '计时 1 h') +
          steamEngine(180, 123) +
          arrow(43, 104, 112, 104, brick, 2.6) +
          arrow(247, 104, 316, 104, teal, 2.6) +
          label(70, 85, '450 MJ', brick) +
          label(283, 85, i ? '90 MJ' : '25 kW', teal) +
          caption(180, 187, i ? '25 kJ/s × 3600 s = 90 MJ' : '热量输入 · 机械输出', i ? teal : gray)
        )
      },
      [
        [
          '把功率还原为同一小时的功',
          tex`$1\ \mathrm{kW}=1\ \mathrm{kJ/s}$。有效机械功为 $25\times3600=90\,000\ \mathrm{kJ}=90\ \mathrm{MJ}$。`,
        ],
        [
          '求有用输出所占的比例',
          '热效率比较同一段时间内的有用机械输出与燃料总放热。有效输出占五分之一，热效率为 20%。',
        ],
      ],
      205
    )
    workFigure(
      'P28-1_2',
      '等亮度的两种灯，功率六十瓦和十瓦，共更换一百盏。',
      (i) => {
        if (!i)
          return (
            caption(180, 24, '同亮度 · 共换 100 盏') +
            lamp(83, 90, 1.35) +
            lamp(277, 90, 1.35, 'azure') +
            arrow(142, 90, 218, 90, gray, 2) +
            t(83, 153, '60 W') +
            t(277, 153, '10 W') +
            caption(180, 196, '每天点亮 5 h · 一个月按 30 天计')
          )
        if (i === 1)
          return (
            caption(180, 24, '全部灯的功率 / kW') +
            rep(2, (j) => {
              const y = 70 + 64 * j
              return (
                lamp(45, y, 0.78, j ? 'azure' : 'ochre') +
                r(93, y - 11, j ? 38 : 228, 22, j ? teal : honey) +
                t(j ? 152 : 283, y + 5, j ? '1' : '6')
              )
            }) +
            dim(131, 161, 321, 161, teal) +
            caption(225, 194, '总共节省 5 kW', teal)
          )
        return (
          caption(180, 24, '每格一天 · 每天节电 25 kW·h') +
          rep(30, (j) => panel(43 + (j % 10) * 28, 43 + 32 * Math.floor(j / 10), 22, 24, 'jade')) +
          t(180, 158, '30 天共节电 750 kW·h') +
          caption(180, 194, '按每度 0.6 元 · 节省 450 元', teal)
        )
      },
      [
        [
          '先合计功率差',
          tex`每盏节省 $60-10=50\ \mathrm W$，100 盏共少用 $5000\ \mathrm W=5\ \mathrm{kW}$。`,
        ],
        [
          '按实际点亮时间累计',
          tex`每日电量差 $5\times5=25\ \mathrm{kW\cdot h}$。30 天节电 750 度，按每度 0.6 元，节省 $750\times0.6=450$ 元。`,
        ],
      ],
      214
    )
    workFigure(
      'P28-1_3',
      '比较避难所白天的发电和负荷，再看电池夜间可用的电量。',
      (i) => {
        const key = ['发电 6 kW', '发电 6 kW', '发电 7 kW'][i]
        if (!i)
          return (
            caption(180, 24, '每段各 6 h · 其余时段无负载') +
            r(19, 40, 151, 123, warm) +
            r(190, 40, 151, 123, '#19364d') +
            ball(54, 73, 15, 'ochre') +
            ball(227, 73, 14, 'slate') +
            dot(232, 68, 13, '#19364d') +
            t(113, 77, '白天') +
            t(287, 77, '夜间', ice) +
            t(94, 114, key) +
            t(94, 144, '用电 2 kW') +
            t(266, 114, '无发电', ice) +
            t(266, 144, '用电 4 kW', ice) +
            caption(180, 202, '电池初始为空 · 往返效率 80%', gray)
          )
        let art =
          caption(180, 23, '每段电量 · kW·h') +
          t(45, 67, '白天') +
          t(45, 143, '夜间') +
          r(81, 48, 72, 30, blue) +
          t(117, 68, '用 12', white) +
          r(153, 48, i === 1 ? 144 : 180, 30, honey) +
          t(222, 68, i === 1 ? '充入 24' : '充入 30') +
          arrow(190, 82, 190, 121, gray, 2) +
          t(240, 107, '× 80%', gray) +
          r(81, 124, i === 1 ? 115.2 : 144, 30, teal) +
          t(137, 145, i === 1 ? '供 19.2' : '供 24', white) +
          dim(81, 167, 225, 167, ink) +
          t(153, 188, '需求 24')
        if (i === 1) art += r(196.2, 124, 28.8, 30, peach) + t(276, 145, '缺 4.8', brick)
        return art + caption(180, 220, i === 1 ? '发电 6 kW · 夜间仍有缺口' : '发电下限 42 ÷ 6 = 7 kW', teal)
      },
      [
        [
          '分开直供和储能',
          tex`白天发 36 度，直供 12 度，余下 24 度充入电池。夜间只能取出 $24\times80\%=19.2$ 度，距离所需的 24 度还差 4.8 度。`,
        ],
        [
          '从夜间需求倒推',
          tex`要取出 24 度，需充入 $24/0.8=30$ 度。白天还要直接供应 12 度，发电功率下限为 $(30+12)/6=7\ \mathrm{kW}$。`,
        ],
      ],
      237
    )
    workFigure(
      'P28-1_4',
      '利用五十米水位差发电，连续四小时维持五千瓦应急照明。',
      (i) => {
        let art =
          caption(180, 23, ['夜间发电 · 效率 80%', '输出的电能', '需要储备的重力势能'][i]) +
          water(83, 65, 89, 27) +
          water(236, 169, 100, 24) +
          p('M78 49V99H179V49M228 151V198H341V149', ink, 3.6) +
          p('M151 85H175L254 157V178', ink, 11) +
          p('M151 85H175L254 157V178', sea, 6) +
          arrow(183, 73, 229, 115, teal, 2.4) +
          flywheel(254, 145) +
          dash(45, 65, 83, 65) +
          dash(45, 169, 233, 169) +
          dim(51, 65, 51, 169, blue) +
          label(51, 119, '50 m', blue) +
          t(128, 51, i === 2 ? '180 m³' : '上水库', i === 2 ? teal : blue) +
          p('M277 145H306V91', ink, 2) +
          lamp(306, 68, 0.9)
        art += caption(
          180,
          223,
          ['照明 5 kW · 连续 4 h', '20 kW·h = 7.2 × 10⁷ J', '9.0 × 10⁷ J · 每立方米 5 × 10⁵ J'][i],
          i ? teal : gray
        )
        if (i) art += label(118, 154, i === 2 ? 'ρVgh' : '电能 Pt', teal, 15)
        return art
      },
      [
        [
          '按输出计算电能',
          tex`照明需要 $5\times4=20\ \mathrm{kW\cdot h}=7.2\times10^7\ \mathrm J$。发电效率只作用在由水的重力势能转化成电能的阶段。`,
        ],
        [
          '由势能反求水量',
          tex`水应释放的重力势能至少为 $7.2\times10^7/0.8=9.0\times10^7\ \mathrm J$。每立方米水释放 $\rho gh=5\times10^5\ \mathrm J$，因此至少要有 $180\ \mathrm{m^3}$ 可用水量。`,
        ],
      ],
      240
    )
  }

  {
    // P29 · A time trace and a spatial ray diagram are kept separate.
    function transducer(x, y) {
      return g(
        x,
        y,
        panel(-37, -10, 25, 20, 'slate') +
          panel(-24, -19, 16, 38, 'azure') +
          panel(-11, -22, 11, 44, 'slate') +
          r(-7, -18, 5, 36, ivory) +
          rep(5, (j) => panel(-11, -18 + 7 * j, 6, 5, 'ochre')) +
          r(-34, -5, 6, 10, mint)
      )
    }
    function pulse(x, y, w, h, c = teal) {
      return curve(
        (z) => [x + w * z, y - h * Math.sin(Math.PI * 8 * z) * Math.exp(-7 * z * z)],
        -1,
        1,
        c,
        2,
        88
      )
    }
    const echoAxis = (x, y, w) => arrow(x, y, x + w, y, gray, 1.5) + t(x + w - 7, y + 21, 't', gray)
    fieldFigure(
      'P29-1',
      '把超声回波的时刻换算成距离',
      '在同一均匀介质中，超声以 1500 m/s 垂直射向固定界面。深度为 3 cm 时，从发出到收到回波经过 40 μs。两个脉冲的间距表示时间，振幅只作示意。',
      (i) => {
        const x = 66,
          a = x + [120, 180, 180][i],
          start = 60 + (i === 2 ? 30 : 0),
          end = start + (a - x)
        let art =
          r(65, 35, 249, 76, ice) +
          transducer(x, 73) +
          panel(a, 27, 10, 79, 'sand') +
          arrow(x + 8, 59, a - 3, 59, teal, 2.4) +
          arrow(a - 3, 88, x + 8, 88, brick, 2.4) +
          label((x + a) / 2, 22, i ? '4.5 cm' : '3 cm') +
          echoAxis(25, 162, 312) +
          pulse(start, 162, 22, 28, teal) +
          pulse(end, 162, 22, 24, brick) +
          t(start, 123, '发出', teal) +
          t(end, 123, '收到', brick) +
          dim(start, 194, end, 194, blue) +
          t((start + end) / 2, 216, i ? '60 μs' : '40 μs', blue)
        if (i === 2) art += dim(60, 183, start, 183, gray) + t(42, 212, '10 μs', gray)
        return art
      },
      [
        ['界面较近'],
        ['界面较远', tex`深度增至原来的 1.5 倍，往返时间也增至 60 μs。记声速为 $v$，有 $2d=v\Delta t$。`],
        [
          '记录整体延迟',
          '记录器若给两个时刻同时加上 10 μs，两个脉冲的间距仍为 60 μs。若只延迟接收端，则需另外扣除延迟。',
        ],
      ],
      233
    )
    workFigure(
      'P29-1_0',
      '探头接收静止界面与流动血液的回波，分别追踪界面位置和沿声束的速度。',
      (i) => {
        if (i === 1)
          return (
            caption(180, 23, '固定界面 · 比较脉冲时刻') +
            transducer(71, 74) +
            panel(292, 40, 12, 71, 'sand') +
            arrow(83, 63, 285, 63, teal, 2.5) +
            arrow(285, 87, 83, 87, brick, 2.5) +
            echoAxis(28, 150, 297) +
            pulse(70, 150, 26, 32) +
            pulse(272, 150, 26, 27, brick) +
            dim(70, 180, 272, 180, blue) +
            caption(173, 207, '回波延时 → 界面深度', blue)
          )
        if (i === 2)
          return (
            caption(180, 23, '散射体迎向探头 · 频率示意') +
            rep(2, (j) => {
              const y = 76 + 74 * j
              return (
                t(46, y + 5, j ? '回波' : '发射', j ? brick : teal) +
                l(90, y, 321, y, light, 1.2) +
                sinSpace(90, y, 228, 20, j ? 38 : 57, j ? brick : teal)
              )
            }) +
            caption(180, 207, '同一时间窗 · 频移反映沿声束速度', teal)
          )
        return (
          caption(180, 24, '同一探头 · 两类目标') +
          rep(2, (j) => {
            const y = 76 + 85 * j
            let art =
              transducer(59, y) +
              r(63, y - 26, 260, 52, j ? '#fce1d6' : ice) +
              rep(4, (k) => arc(63, y, 25 + 21 * k, -15, 15, teal, 2.1))
            if (j)
              art +=
                rep(3, (k) => ellipse(200 + 42 * k, y + (k % 2 ? 6 : -6), 13, 7, '#d87458', brick, 2)) +
                arrow(246, y + 13, 173, y + 13, brick, 2.4)
            else art += panel(258, y - 31, 10, 62, 'sand') + label(194, y + 4, '静止界面')
            return art
          }) +
          t(180, 214, '下图血液沿声束方向靠近探头', brick)
        )
      },
      [
        ['固定界面看延时', '同一声速下，界面越深，脉冲往返需要的时间越长。把校正后的回波延时换算为深度。'],
        [
          '流动目标看频移',
          '运动散射体引起回波频率变化。图中把频率差放大以便比较。多普勒频移可反映沿声束方向的速度分量，不能直接给出垂直于声束的分量。',
        ],
      ],
      232
    )
    workFigure(
      'P29-1_1',
      '超声从发出到收到正前方界面回波相隔八十微秒，声速每秒一千五百米。',
      (i) => {
        let art =
          caption(180, 24, '声速 1500 m/s · 垂直入射') +
          r(75, 60, 217, 69, ice) +
          transducer(75, 94) +
          panel(292, 50, 12, 86, 'sand') +
          arrow(83, 80, 286, 80, teal, 2.4) +
          arrow(286, 108, 83, 108, brick, 2.4)
        if (!i) return art + caption(184, 163, '发出到返回 · 80 μs') + t(180, 201, '界面深度待求', gray)
        art +=
          label(178, 61, '去程 40 μs', teal) +
          label(178, 134, '回程 40 μs', brick) +
          (i === 1 ? '' : dim(75, 161, 292, 161, blue) + label(183, 168, 'd', blue)) +
          caption(180, 198, i === 1 ? '往返共走 0.12 m' : '单程深度 0.060 m = 6 cm', blue)
        return art
      },
      [
        ['求整段路程', tex`往返均为同一深度。总路程为 $1500\times80\times10^{-6}=0.12\ \mathrm m$。`],
        ['取单程并换单位', tex`从探头到界面的深度 $d=0.12/2=0.060\ \mathrm m$。米换成厘米乘 100，得 6 cm。`],
      ],
      219
    )
    workFigure(
      'P29-1_2',
      '光线在纤芯内与轴线成三十度，纤芯和包层折射率分别为一点五和一点二。',
      (i) => {
        const x = 181,
          y = 69,
          w = 129,
          d = w / Math.sqrt(3)
        let art =
          caption(180, 20, '光纤局部放大 · 轴向水平') +
          r(18, y - 32, 324, 32, '#e5f0ef') +
          r(18, y, 324, d + 10, ice) +
          r(18, y + d + 10, 324, 20, '#e5f0ef') +
          l(18, y, 342, y, blue, 1.7) +
          l(18, y + d + 10, 342, y + d + 10, blue, 1.7) +
          t(82, y - 11, '包层 1.2', blue) +
          t(71, y + 23, '纤芯 1.5') +
          l(x - w, y + d, x, y, teal, 2.6) +
          arrow(x - 76, y + 76 / Math.sqrt(3), x - 59, y + 59 / Math.sqrt(3), teal, 2.6)
        if (!i)
          return (
            art +
            dash(x - w, y + d, x - 17, y + d, gray) +
            arc(x - w, y + d, 42, -30, 0, gray, 2) +
            label(123, y + d - 8, '30°') +
            caption(180, 210, '光纤长 300 m · 曲折传播')
          )
        art +=
          dash(x, y - 28, x, y + 94, ink) +
          arc(x, y, 35, 90, 150, brick, 2.2) +
          label(x - 24, y + 52, '60°', brick) +
          l(x, y, x + w, y + d, teal, 2.6) +
          arrow(x + 62, y + 62 / Math.sqrt(3), x + 80, y + 80 / Math.sqrt(3), teal, 2.6)
        if (i === 1)
          art += label(205, y - 10, '法线', gray) + caption(180, 210, 'sin 60° > 1.2 / 1.5 · 全反射', teal)
        if (i === 2)
          art +=
            arrow(x, y, x + w, y, brick, 2.7) +
            label(256, y - 12, '轴向分量', brick) +
            dash(x + w, y, x + w, y + d, gray) +
            caption(180, 210, '轴向速度 (c / 1.5) cos 30°', teal)
        if (i === 3)
          art =
            caption(180, 24, '光纤等效展开 · 单段关系') +
            l(72, 164, 287, 164, ink, 2.4) +
            l(72, 164, 287, 164 - 215 / Math.sqrt(3), teal, 2.8) +
            dash(287, 164, 287, 164 - 215 / Math.sqrt(3), gray) +
            arc(72, 164, 42, -30, 0, ink, 1.8) +
            label(147, 152, '30°') +
            t(178, 188, '轴向长度 300 m') +
            label(114, 89, '实际路程约 346 m', teal) +
            caption(180, 219, '传播时间约 1.73 μs', teal)
        return art
      },
      [
        [
          '把角度转向法线',
          tex`侧面法线与轴线垂直，入射角为 $60^\circ$。由纤芯射向包层，临界角的正弦为 $1.2/1.5=0.8$，因此满足全反射条件。`,
        ],
        [
          '只取沿轴速度',
          tex`纤芯内速率为 $c/1.5=2.0\times10^8\ \mathrm{m/s}$。每一次反射前后，沿轴方向的速度分量都等于速率乘 $\cos30^\circ$。`,
        ],
        [
          '用实际路程核对',
          tex`将反射路径展开，光的实际路程为 $300/\cos30^\circ$ 米，传播时间约 $1.73\ \mu\mathrm s$。等价地，可用 300 m 除以轴向速度。`,
        ],
      ],
      236
    )
    workFigure(
      'P29-1_3',
      '救援站通过光纤收发消息，往返含一次对端处理，再考察同距离无线电通信。',
      (i) => {
        const adapter =
          panel(-44, -23, 28, 46, 'slate') +
          panel(-23, -20, 17, 40, 'azure') +
          rep(2, (j) => panel(-10, -23 + j * 34, 10, 12, 'ochre')) +
          r(-38, -16, 7, 7, mint)
        if (!i)
          return (
            caption(180, 24, '光纤收发 · 合计 180 μs') +
            g(68, 108, adapter) +
            g(289, 108, adapter, 180) +
            arrow(75, 91, 284, 91, teal, 2.4) +
            arrow(284, 125, 75, 125, blue, 2.4) +
            t(177, 73, '去程') +
            t(177, 154, '回程') +
            t(52, 161, '救援站') +
            t(307, 161, '对端') +
            caption(180, 200, '对端处理 30 μs · 仅一次', gray)
          )
        const row = (y, j) => {
          const w = j ? 75 : 112.5,
            x = 49,
            z = x + w + 45
          return (
            r(x, y, w, 25, teal) +
            r(x + w, y, 45, 25, honey) +
            r(z, y, w, 25, blue) +
            t(x + w / 2, y + 18, j ? '50' : '75', white) +
            t(x + w + 22.5, y + 18, '30') +
            t(z + w / 2, y + 18, j ? '50' : '75', white)
          )
        }
        let art =
          caption(180, 23, '去程 · 处理 · 回程，时间单位 μs') +
          t(92, 58, '光纤', teal) +
          t(268, 58, '总计 180') +
          row(69, 0)
        if (i === 1)
          art +=
            dim(49, 114, 161.5, 114, blue) +
            label(105, 138, '75 μs', blue) +
            caption(180, 191, '单程传播距离 15 km', teal)
        else
          art +=
            row(146, 1) +
            t(92, 135, '无线电', teal) +
            t(243, 135, '总计 130') +
            caption(180, 206, '处理不变 · 传播时间共减少 50 μs', teal)
        return art
      },
      [
        [
          '先扣一次处理时间',
          tex`光纤单程传播用时 $(180-30)/2=75\ \mu\mathrm s$，距离为 $2.0\times10^8\times75\times10^{-6}=15\,000\ \mathrm m$。`,
        ],
        [
          '保留处理时间再求和',
          tex`同样 15 km，无线电单程用时 $15000/(3.0\times10^8)=50\ \mu\mathrm s$。总时延为 $50+30+50=130\ \mu\mathrm s$。`,
        ],
      ],
      224
    )
    workFigure(
      'P29-1_4',
      '金属板内多次反射，记录到的两个相邻底面回波相隔八微秒。',
      (i) => {
        if (!i)
          return (
            caption(180, 24, '相邻底面回波 · 时间记录') +
            echoAxis(21, 132, 310) +
            pulse(97, 132, 32, 48) +
            pulse(255, 132, 32, 38, brick) +
            dim(97, 59, 255, 59, gray) +
            t(176, 50, '8 μs') +
            caption(180, 197, '每个时刻均含相同电子延迟', gray)
          )
        let art =
          caption(180, 23, '后一回波多走的路程') +
          r(63, 70, 229, 91, '#ddedec') +
          l(63, 70, 292, 70, ink, 2.4) +
          l(63, 161, 292, 161, ink, 2.4) +
          g(180, 70, transducer(0, 0), 90) +
          arrow(169, 74, 169, 155, teal, 2.6) +
          arrow(191, 155, 191, 74, brick, 2.6) +
          t(122, 122, '向下', teal) +
          t(237, 122, '向上', brick) +
          dim(44, 70, 44, 161, blue) +
          label(43, 118, i === 2 ? '20 mm' : 'd', blue)
        if (i === 2) art += p('M299 70H315V161H299', teal, 2.3) + label(315, 118, 'd', teal)
        return art + caption(180, 201, i === 1 ? '一个额外往返 · 2d' : '5000 m/s × 8 μs = 40 mm', teal)
      },
      [
        [
          '相减消除延迟',
          '后一个回波在板中比前一个多往返一次，图中把重合的垂直声路稍作横向错开。两次记录都含相同延迟，作差即可消去。',
        ],
        [
          '用两倍板厚对应时差',
          tex`$2d=5000\times8\times10^{-6}=0.040\ \mathrm m$，板厚为 $0.020\ \mathrm m=20\ \mathrm{mm}$。`,
        ],
      ],
      220
    )
  }

  // P30 · Each comparison identifies the inertial frame and the same events.
  {
    function ship(x, y, w = 68, h = 26) {
      return group(
        tile(
          0,
          -6,
          [
            '.000000.................',
            '.01121100...............',
            '..01232210000000000.....',
            '00011224444444133330....',
            '0330145555555514454300..',
            '011114555555551222222200',
            '011114333333332222222210',
            '0330144444444426666200..',
            '00011222222222111110....',
            '..01232210000000000.....',
            '.01121100...............',
            '.000000.................',
          ],
          [ink, '#2a5061', '#518395', '#76c5d2', '#abcaca', ivory, honey]
        ),
        `transform="translate(${x} ${y}) scale(${w / 24} ${h / 12})"`
      )
    }
    const event = (x, y, n) => o(x, y, 9, ivory, blue, 1.9) + t(x, y + 5, n, blue, 13)
    const stars = (x, y, w, h) =>
      r(x, y, w, h, '#102f44') +
      rep(31, (j) =>
        r(
          x + 7 + ((117 * j) % (w - 14)),
          y + 7 + ((17 * j * j + 21 * j) % (h - 14)),
          j % 3 ? 1 : 2,
          1.6,
          j % 2 ? mint : white
        )
      )
    const clock = (x, y, n, c = 'slate') =>
      panel(x - 31, y - 13, 62, 26, c) + r(x - 27, y - 9, 54, 18, ivory) + t(x, y + 5, n, ink, 13)
    fieldFigure(
      'P30-1',
      '同一台横向光钟，两组不同的测时记录',
      '在光钟静止系，光在上下反射镜之间竖直往返。发射和回到下镜这两个事件发生在同一位置。镜距为 h，光速为 c，本钟记录的往返时间是 2h/c。',
      (i) => {
        const x = 102,
          y = 163,
          h = 96,
          w = i ? 72 : 0
        let art =
          caption(180, 23, i ? '地面系 · 光钟以 0.60c 向右运动' : '光钟静止系') +
          panel(x + w - 28, y - h - 10, 56, 10, 'slate') +
          panel(x - 28, y, 56, 10, 'slate') +
          dim(48, y - h, 48, y, blue) +
          label(48, 119, 'h', blue, 16)
        if (!i)
          return (
            art +
            arrow(x - 6, y, x - 6, y - h, teal, 2.7) +
            arrow(x + 6, y - h, x + 6, y, brick, 2.7) +
            t(207, 83, '上镜反射', gray) +
            t(229, 159, '同一位置收发', gray) +
            caption(180, 211, '去程与回程稍作错开', gray)
          )
        art +=
          panel(x + 2 * w - 28, y, 56, 10, 'slate') +
          arrow(x, y, x + w, y - h, teal, 2.7) +
          arrow(x + w, y - h, x + 2 * w, y, brick, 2.7) +
          t(99, 191, '发出', teal) +
          t(249, 191, '收到', brick) +
          arrow(112, 43, 246, 43, gray, 2.2)
        if (i === 2)
          art +=
            dash(x + w, y - h, x + w, y, gray) +
            dim(x, y, x + w, y, blue) +
            label(135, 151, '0.6ct', blue) +
            label(202, 124, 'ct', brick, 15) +
            rightAngle(x + w, y, 180)
        return (
          art +
          caption(
            180,
            221,
            i === 1 ? '相同的一次往返 · 地面系光路更长' : '去程时间 t · ct 是三角形斜边',
            teal
          )
        )
      },
      [
        ['随钟静止'],
        [
          '改从地面看',
          '地面系里光还是以 c 传播。镜子在横向移动，光须沿斜线才能到达移动后的镜面。这里叠画的是三次事件各自发生时的镜面位置。',
        ],
        [
          '只取去程',
          tex`地面系去程时间记为 $t$。由 $(ct)^2=h^2+(0.6ct)^2$ 得 $t=1.25h/c$。回程同理，地面系记录的总时间是光钟静止系的 1.25 倍。`,
        ],
      ],
      238
    )
    workFigure(
      'P30-1_0',
      '飞船相对地球以零点六倍光速飞行，沿前进方向发光。',
      (i) => {
        if (!i)
          return (
            caption(180, 25, '地球系 · 真空中') +
            stars(14, 39, 332, 112) +
            ball(43, 116, 21, 'azure') +
            ship(92, 96, 89, 36) +
            arrow(92, 61, 175, 61, ice, 2.5) +
            t(218, 66, '0.6c', ice) +
            photon(190, 96) +
            arrow(202, 96, 317, 96, sun, 2.8) +
            t(263, 122, '光束', sun) +
            caption(180, 188, '求地球系测得的光速')
          )
        const x = 69,
          y = 104,
          w = 224
        return (
          caption(180, 24, i === 1 ? '飞船系 · 发光后经过 Δt′' : '地球系 · 发光后经过 Δt') +
          stars(13, 41, 334, 107) +
          dash(x, 53, x, 138, ice) +
          dash(x + w, 53, x + w, 138, ice) +
          ship(i === 1 ? x - 49 : x + 0.6 * w - 39.2, y, i === 1 ? 49 : 39.2, 22) +
          arrow(x, 76, x + w, 76, sun, 2.4) +
          photon(x + w, y) +
          t(180, 65, i === 1 ? 'c Δt′' : 'c Δt', sun) +
          (i === 2 ? arrow(x, 129, x + 0.6 * w, 129, mint, 2) + t(139, 119, '0.6c Δt', mint, 13) : '') +
          caption(180, 187, i === 1 ? '船上测得真空光速为 c' : '地球系中光速仍为 c', teal)
        )
      },
      [
        [
          '确定测量者',
          '在发光飞船的惯性系中，光在真空中以光速 c 传播。图上虚线标出发射点和稍后的光脉冲位置。',
        ],
        [
          '改用地球系的钟尺',
          tex`真空光速对所有惯性系都相同。地球系中经过 $\Delta t$，船头前进 $0.6c\Delta t$，光前进 $c\Delta t$。不能用低速速度相加得到 $1.6c$。`,
        ],
      ],
      207
    )
    workFigure(
      'P30-1_1',
      '同一粒子以零点八倍光速相对实验室运动，随粒子经过三微秒。',
      (i) => {
        let art =
          caption(180, 24, '同一粒子上的两个事件 · 时间轴') +
          t(58, 70, '粒子系') +
          event(124, 66, '1') +
          event(270, 66, '2') +
          arrow(137, 66, 257, 66, teal, 2.5) +
          t(197, 55, '3 μs', teal) +
          t(198, 94, '同地发生', gray)
        if (!i)
          return (
            art +
            ball(129, 142, 12, 'azure') +
            arrow(153, 142, 275, 142, blue, 2.6) +
            label(204, 130, '0.8c', blue) +
            caption(180, 197, '实验室计时待求', gray)
          )
        if (i === 1)
          return (
            art +
            split(180, 114, 63) +
            clock(96, 138, '3 μs', 'jade') +
            t(96, 175, '固有时间', teal) +
            t(268, 143, 'γ = 5 / 3', blue, 16) +
            t(268, 175, '洛伦兹因子', blue) +
            caption(180, 210, 'Δt = γ Δτ', teal)
          )
        return (
          caption(180, 23, '两次事件间的时间 · μs') +
          rep(2, (j) => {
            const y = 70 + 70 * j,
              n = j ? 5 : 3
            return (
              t(55, y + 5, j ? '实验室' : '随粒子') +
              rep(n, (k) => panel(105 + 42 * k, y - 14, 39, 28, j ? 'azure' : 'jade')) +
              t(105 + 42 * n + 15, y + 5, n, j ? blue : teal)
            )
          }) +
          caption(180, 207, '5 / 3 × 3 μs = 5 μs', teal)
        )
      },
      [
        [
          '识别固有时间',
          tex`两个事件在粒子静止系同地发生，3 μs 是固有时间 $\Delta\tau$。洛伦兹因子 $\gamma=1/\sqrt{1-0.8^2}=5/3$。`,
        ],
        [
          '用实验室的钟测',
          tex`在实验室系，两个事件发生在不同地点。该系同步钟测得 $\Delta t=\gamma\Delta\tau=5\ \mu\mathrm s$。`,
        ],
      ],
      229
    )
    workFigure(
      'P30-1_2',
      '飞船沿长轴匀速掠过空间站，站内同时测得首尾相距一百二十米。',
      (i) => {
        let art =
          caption(180, 23, '空间站系 · 同时标出首尾位置') +
          ship(58, 93, 192, 41) +
          dim(58, 65, 250, 65, blue) +
          label(154, 55, '120 m', blue) +
          dash(58, 78, 58, 147, gray) +
          dash(250, 78, 250, 147, gray) +
          arrow(262, 93, 331, 93, teal, 2.4) +
          t(295, 82, '0.6c', teal)
        if (!i)
          return (
            art +
            clock(58, 156, 't') +
            clock(250, 156, 't') +
            caption(180, 205, '两处同步钟 · 同一时刻', gray)
          )
        if (i === 1)
          return (
            art +
            label(153, 139, '运动长度 L', blue) +
            label(178, 172, '√(1 − 0.6²) = 0.8', teal, 16) +
            caption(180, 208, 'L = 0.8 L₀', teal)
          )
        return (
          art +
          ship(58, 161, 240, 41) +
          dim(58, 196, 298, 196, teal) +
          caption(180, 221, '下图为飞船静止系 · 150 m', teal)
        )
      },
      [
        [
          '区分两种长度',
          tex`120 m 是空间站系同一时刻记录的运动长度。以飞船静止系测得的固有长度为 $L_0$，有 $L=L_0\sqrt{1-0.6^2}=0.8L_0$。`,
        ],
        ['恢复固有长度', tex`$L_0=120/0.8=150\ \mathrm m$。图中两种长度用同一标度。静止系中的自身长度较大。`],
      ],
      239
    )
    workFigure(
      'P30-1_3',
      '地球与目标星球在地球系中相距八光年，探测器以零点八倍光速飞向目标。',
      (i) => {
        const row = (y, j) => {
          const x = 54,
            w = j ? 151.2 : 252
          return (
            ball(x, y, 13, 'azure') +
            ball(x + w, y, 14, 'clay') +
            dim(x, y + 24, x + w, y + 24, j ? teal : blue) +
            label(x + w / 2, y + 45, j ? '4.8 光年' : '8 光年', j ? teal : blue) +
            (j
              ? arrow(x + w - 22, y, x + 48, y, teal, 2.5) +
                ship(x + 15, y, 28, 16) +
                t(291, y + 4, '6 年', teal)
              : ship(x + 17, y, 38, 16) +
                arrow(x + 68, y, x + w - 25, y, blue, 2.5) +
                label(207, y - 12, '0.8c', blue))
          )
        }
        let art = caption(180, 23, '上图 · 地球系') + row(61, 0)
        if (!i)
          return (
            art +
            t(60, 149, '地球') +
            t(300, 149, '目标星球') +
            caption(180, 202, '从出发到到达，比较两系用时', gray)
          )
        if (i === 1)
          return (
            art +
            rep(10, (k) => panel(42 + k * 28, 140, 25, 19, 'azure')) +
            t(179, 188, '每格 1 年', gray) +
            caption(180, 219, '地球系 · 航程用时 10 年', teal)
          )
        return art + row(165, 1) + caption(180, 237, '下图 · 探测器系，目标向左接近', teal)
      },
      [
        ['先用同一参考系的量', tex`地球系中，探测器每年行进 0.8 光年，走完 8 光年需要 $8/0.8=10$ 年。`],
        [
          '在探测器系核对',
          tex`出发与到达在探测器系同地发生，固有时间是 $10\sqrt{1-0.8^2}=6$ 年。该系测得两星距离为 $8\times0.6=4.8$ 光年，按 $0.8c$ 也得到 6 年。`,
        ],
      ],
      255
    )
    workFigure(
      'P30-1_4',
      '同一盏灯闪光两次，飞船与空间站各自记录了发光事件的时间间隔。',
      (i) => {
        if (i === 2)
          return (
            caption(180, 23, '洛伦兹因子 γ = 5 / 4') +
            l(111, 164, 261, 164, ink, 1.9) +
            l(111, 164, 111, 51.5, ink, 1.9) +
            l(111, 51.5, 261, 164, teal, 2.5) +
            rightAngle(111, 164, -90) +
            t(68, 115, 'v / c', blue, 16) +
            label(201, 91, '1', teal, 16) +
            t(186, 187, '4 / 5') +
            caption(180, 221, '比例辅助图 · v / c = 3 / 5', teal)
          )
        return (
          caption(180, 24, '只比较发光时刻 · 已校正传播延迟') +
          t(51, 78, '飞船系') +
          t(51, 157, '空间站系') +
          rep(2, (j) => {
            const y = 72 + j * 78
            if (!i)
              return (
                ship(105, y, 60, 23) +
                photon(165, y - 10) +
                t(246, y + 4, j ? '间隔 5 s' : '间隔 4 s', j ? blue : teal)
              )
            return (
              rep(j ? 5 : 4, (k) => panel(100 + 44 * k, y - 10, 41, 20, j ? 'azure' : 'jade')) +
              t(201, y + 30, j ? '5 s · 两地同步钟' : '4 s · 同地同一盏灯', j ? blue : teal)
            )
          }) +
          caption(180, 216, i ? 'Δτ / Δt = 4 / 5' : '飞船和空间站相对匀速运动', i ? teal : gray)
        )
      },
      [
        [
          '找到同地发生的系',
          '灯相对飞船静止。船系的 4 s 是固有时间，站系的 5 s 是同步钟记录的两个发光时刻之差。',
        ],
        [
          '由时间比还原速率',
          tex`$\Delta\tau/\Delta t=\sqrt{1-v^2/c^2}=4/5$。图用单位斜边的直角三角形表示这个数量关系，$v/c=\sqrt{1-(4/5)^2}=0.60$。`,
        ],
      ],
      239
    )
  }

  // P32 · One length scale per panel, with external arrows only for velocity.
  {
    const head = (x, y) =>
      beamGun(x - 40, y) + charge(x - 30, y, 1, 8) + arrow(x - 19, y, x, y, ink, 2.4) + point(x, y)
    function strip(x, y, h, w) {
      return (
        magnetic(x, y, w, h, false, Math.max(2, Math.round(w / 30)), 5) +
        l(x, y, x, y + h, ink, 1.7) +
        l(x + w, y, x + w, y + h, ink, 1.7)
      )
    }
    function bend(x, y, width, R, turn = true, show = true) {
      const passes = R > width,
        a = passes ? Math.asin(width / R) / degree : 90
      const u = x + Math.min(width, R),
        v = y - R * (1 - Math.cos(a * degree))
      let layer =
        arc(x, y - R, R, 90, 90 - a, blue, 2.8) +
        l(x, y - R, u, v, teal, 1.9) +
        point(x, y - R) +
        label(x - 15, y - R + 4, 'C', ink, 15) +
        point(u, v)
      if (R < width && turn)
        return layer + arc(x, y - R, R, 0, -90, blue, 2.8) + arrow(x, y - 2 * R, x - 51, y - 2 * R, blue, 2.5)
      return layer + (show ? arrow(u, v, ...xy(u, v, 43, -a), blue, 2.5) : '')
    }
    fieldFigure(
      'P32-1',
      '把轨迹半径和条形磁场宽度先作比较',
      tex`正离子从左侧垂直边界射入，磁场指向纸内。图取 $r=0.75d$。圆心 C 在入射点正上方，离子走过半圆回到左边界。`,
      (i) => {
        const x = 112,
          y = 180,
          w = 93,
          R = [0.75, 1, 1.5][i] * w
        let art =
          strip(x, 25, 168, w) +
          head(x, y) +
          bend(x, y, w, R) +
          dim(x, 204, x + w, 204, gray) +
          label(157, 226, 'd', gray, 15) +
          caption(275, 54, ['r < d', 'r = d', 'r > d'][i], blue) +
          t(275, 80, ['左侧出射', '边界相切', '右侧出射'][i], teal)
        if (i === 2)
          art +=
            l(x, y - R, x, y, teal, 1.8) +
            arc(x, y - R, 47, 90 - Math.asin(w / R) / degree, 90, brick, 2.1) +
            label(133, 100, 'θ', brick, 15)
        return art
      },
      [
        ['到不了右侧'],
        ['恰好相切', tex`$r=d$ 时，到达右边界的速度竖直向上。沿边界法线的速度为零，这里只画到首次接触边界。`],
        [
          '穿过对侧',
          tex`$r>d$ 时，入射方向到出射方向转过的角度为 $\theta$，等于圆心角。由半径的水平投影得 $d=r\sin\theta$。`,
        ],
      ],
      242
    )
    workFigure(
      'P32-1_0',
      '正粒子垂直于左侧边界向右进入磁场，轨道半径小于磁场宽度。',
      (i) => {
        const x = 115,
          y = 181,
          w = 160,
          R = 68
        let art =
          strip(x, 27, 167, w) + head(x, y) + dim(x, 205, x + w, 205, gray) + label(195, 224, 'd', gray, 15)
        if (!i) return art + label(177, 98, '磁场向里') + label(177, 124, 'r < d', blue, 16)
        art +=
          bend(x, y, w, R, i === 2) +
          l(x, y - R, x, y, teal, 1.8) +
          label(x + R / 2, y - R - 10, 'r', teal, 16) +
          label(224, 153, 'x 最大为 r', teal)
        if (i === 2) art += label(58, 70, '反向出射', blue) + label(211, 67, '转过 180°', blue)
        return art
      },
      [
        ['找最右点', tex`左手定则判断刚入射时的磁场力向上。由圆心 C 到最右点的距离为 $r$，小于场宽 $d$。`],
        [
          '沿弧找到出口',
          '离子未接触右边界便开始向左偏转。走过半圆后从左边界出射，速度沿负 x 方向，速率不变。',
        ],
      ],
      240
    )
    workFigure(
      'P32-1_1',
      '比荷一亿库仑每千克的正粒子从静止经五千伏加速，随后垂直进入零点二特斯拉磁场。',
      (i) => {
        if (i === 2)
          return (
            caption(180, 23, '磁场力提供向心力') +
            magnetic(89, 36, 186, 141, false, 6, 4) +
            arc(182, 105, 59, 90, -165, blue, 2.4) +
            dot(182, 105, 4, teal) +
            l(182, 105, 241, 105, teal, 2.1) +
            label(213, 95, '5 cm', teal) +
            charge(241, 105, 1, 8) +
            arrow(241, 96, 241, 54, blue, 2.6) +
            label(258, 71, 'v', blue) +
            caption(180, 208, '磁场方向取向里示意 · B = 0.20 T', gray)
          )
        return (
          caption(180, 23, 'q / m = 1.0 × 10⁸ C/kg') +
          panel(54, 55, 9, 111, 'clay') +
          panel(175, 55, 8, 47, 'azure') +
          panel(175, 119, 8, 47, 'azure') +
          charge(85, 110, 1, 10) +
          polarity(59, 76, 1, white, 3) +
          polarity(179, 77, -1, white, 3) +
          arrow(102, 110, 225, 110, teal, 2.6) +
          magnetic(227, 48, 99, 123, false, 3, 4) +
          dim(58, 177, 179, 177, ink) +
          label(118, 198, '5000 V') +
          label(276, 194, '0.20 T', blue) +
          (i ? label(146, 89, '10⁶ m/s', teal) : label(96, 83, '静止', gray))
        )
      },
      [
        [
          '静电力先做功',
          tex`$qU=mv^2/2$，故 $v=\sqrt{2(q/m)U}=1.0\times10^6\ \mathrm{m/s}$。无论磁场随后怎样弯折轨迹，静磁场均不改变该速率。`,
        ],
        [
          '用速率求半径',
          tex`入射速度垂直于磁场，$qvB=mv^2/r$。于是 $r=v/[(q/m)B]=0.050\ \mathrm m=5\ \mathrm{cm}$。`,
        ],
      ],
      224
    )
    workFigure(
      'P32-1_2',
      '八百伏时轨道半径八厘米，在十二厘米宽的磁场中寻找与右界相切的加速电压。',
      (i) => {
        const x = 103,
          y = 178,
          w = 102,
          R = i ? 102 : 68
        let art =
          strip(x, 21, 169, w) +
          head(x, y) +
          bend(x, y, w, R) +
          dim(x, 205, x + w, 205, gray) +
          label(154, 226, '12 cm', gray)
        art +=
          label(x + R / 2, y - R - 12, i ? '12 cm' : '8 cm', teal) +
          caption(276, 63, i ? (i === 1 ? '临界相切' : 'U = 1800 V') : 'U = 800 V', blue)
        if (i)
          art +=
            arc(x, y - 68, 68, 90, -90, gray, 1.4, '3 4') +
            label(275, 109, i === 1 ? 'r = d' : '半径比 1.5', teal)
        if (i === 2) art += label(276, 139, '电压比 2.25', teal)
        return art
      },
      [
        [
          '半径增至场宽',
          tex`保持磁场和入射方向不变。半径从 8 cm 增至 12 cm，速度在切点平行于右边界，法向分速度为零。虚线表示原轨迹。`,
        ],
        ['速度平方与电压成正比', tex`$r=mv/(qB)$ 且 $v^2=2qU/m$。因而 $U=800(12/8)^2=1800\ \mathrm V$。`],
      ],
      243
    )
    workFigure(
      'P32-1_3',
      '离子沿正 x 轴进入八厘米宽的磁场，右边紧邻向下的电场。',
      (i) => {
        if (!i)
          return (
            caption(180, 23, '初始加速电压 5000 V') +
            strip(92, 36, 144, 100) +
            head(92, 157) +
            r(193, 36, 142, 144, warm) +
            rep(4, (j) => arrow(211 + 35 * j, 85, 211 + 35 * j, 159, brick, 1.9)) +
            label(143, 69, 'B = 0.10 T') +
            label(262, 63, '2 × 10⁴ V/m', brick) +
            dim(92, 199, 192, 199, gray) +
            label(141, 221, '0.080 m')
          )
        if (i === 1 || i === 2) {
          const x = 93,
            y = 189,
            R = 135,
            b = x + 0.8 * R,
            h = y - 0.4 * R
          let art =
            strip(x, 32, 169, b - x) +
            head(x, y) +
            l(x, y - R, x, y, teal, 2) +
            bend(x, y, b - x, R, true, i === 1) +
            dash(x, y - R, b, y - R, gray) +
            label(146, 39, '8 cm') +
            (i === 1 ? label(221, 94, '6 cm') : '') +
            dim(224, h, 224, y, teal) +
            label(254, 179, '4 cm', teal) +
            label(b + 12, h + 18, 'A', blue)
          if (i === 1)
            art += label(98, 97, '10 cm', teal) + caption(180, 227, '圆心高 10 cm，A 点高 4 cm', teal)
          else
            art +=
              arrow(b, h, b + 54, h - 72, blue, 2.6) +
              arrow(b, h, b + 54, h, brick, 2.1) +
              arrow(b + 54, h, b + 54, h - 72, brick, 2.1) +
              label(292, 105, 'vᵧ', brick, 16) +
              label(b + 50, h + 19, 'vₓ', brick, 16) +
              caption(180, 227, '速度方向为右上 · vₓ ∶ vᵧ = 3 ∶ 4', teal)
          return art
        }
        const x = 54,
          y = 197,
          u = 8,
          k = 7.4,
          b = x + u * k,
          X = x + 32 * k,
          Y = y - 20 * k,
          R = 10 * k
        return (
          strip(x, 39, 164, u * k) +
          r(b, 39, 329 - b, 164, warm) +
          rep(4, (j) => arrow(b + 28 + j * 54, 144, b + 28 + j * 54, 183, '#d79b68', 1.9)) +
          arc(x, y - R, R, 90, 90 - Math.asin(0.8) / degree, blue, 2.6) +
          curve((z) => [b + 24 * k * z, y - k * (4 + 32 * z - 16 * z * z)], 0, 1, brick, 2.6) +
          point(x, y) +
          label(x - 16, y + 7, 'O') +
          point(b, y - 0.4 * R) +
          label(b - 10, y - 0.4 * R - 14, 'A', teal) +
          point(X, Y) +
          arrow(X, Y, X + 51, Y, teal, 2.7) +
          dash(X, Y, X, y, gray) +
          dim(x, 213, X, 213, gray) +
          label(173, 233, '0.32 m', teal) +
          label(278, 123, '0.20 m', teal) +
          caption(180, 23, '最高点仍向右运动', teal)
        )
      },
      [
        [
          '定位出磁场的点',
          tex`加速后速率 $v=10^6\ \mathrm{m/s}$，半径 $r=v/[(q/m)B]=0.10\ \mathrm m$。由直角三角形，A 比圆心低 6 cm，故 $y_A=0.040\ \mathrm m$。`,
        ],
        [
          '在切线上分解速度',
          tex`出射方向垂直于 CA，水平与竖直分量之比为 $6:8$。故 $v_x=6\times10^5\ \mathrm{m/s}$、$v_y=8\times10^5\ \mathrm{m/s}$。`,
        ],
        [
          '用电场段位移补齐坐标',
          tex`向下加速度 $a=(q/m)E=2\times10^{12}\ \mathrm{m/s^2}$。上升至最高点用时 $v_y/a=4\times10^{-7}\ \mathrm s$。向右 0.24 m，上升 0.16 m，加上 A 的坐标得 $(0.32,0.20)\ \mathrm m$。`,
        ],
      ],
      250
    )
    workFigure(
      'P32-1_4',
      '正离子由原点水平射入磁场，在上方二十厘米处切换为竖直向下的电场。',
      (i) => {
        const x = 121,
          y = 196,
          R = 83,
          b = x + R,
          h = y - R
        let art =
          magnetic(x, h, 204, 101, false, 6, 3) +
          head(x, y) +
          r(31, 17, 294, h - 17, warm) +
          l(31, h, 325, h, ink, 2) +
          l(x, h, x, 214, ink, 1.7) +
          rep(5, (j) => arrow(47 + j * 61, 40, 47 + j * 61, 91, '#d09569', 2)) +
          (i ? label(104, 130, 'C', teal) : '') +
          label(107, 219, 'O') +
          label(69, h - 12, '0.20 m', teal)
        if (!i)
          return (
            art +
            label(157, 44, '2000 V/m ↓', brick) +
            label(248, 164, 'B = 0.020 T') +
            label(61, 174, '400 V', gray) +
            caption(180, 239, '先经磁场，后进电场', gray)
          )
        art +=
          dot(x, h, 4, teal) +
          l(x, h, b, h, teal, 2.1) +
          arc(x, h, R, 90, 0, blue, 2.6) +
          dot(b, h, 4, blue) +
          label(220, h + 14, 'A', blue) +
          dim(x, 210, b, 210, teal) +
          label(159, 231, '0.20 m', teal)
        if (i === 1)
          art +=
            arrow(b, h, b, h - 54, blue, 2.7) +
            label(238, 68, '向上', blue) +
            label(277, 164, 'r = 0.20 m', teal)
        else
          art +=
            l(b, h, b, h - R, brick, 2.7) +
            dot(b, h - R, 5, brick) +
            label(253, h - R + 4, '首次停下', brick) +
            dim(234, h - R, 234, h, teal) +
            label(281, 85, '0.20 m', teal) +
            t(259, 188, 'y = 0.40 m', teal)
        return art
      },
      [
        [
          '用半径定位边界',
          tex`$v=\sqrt{2(q/m)U}=2.0\times10^5\ \mathrm{m/s}$，$r=0.20\ \mathrm m$。圆心 C 恰落在两场分界线上。走过四分之一圆后，到达 $(0.20,0.20)\ \mathrm m$，速度竖直向上。`,
        ],
        [
          '电场力抵消先前的功',
          tex`入电场时没有水平分速度。磁场未做功，首次停下要满足 $qE\Delta y=qU$。再上升 $400/2000=0.20\ \mathrm m$，到达 $(0.20,0.40)\ \mathrm m$。`,
        ],
      ],
      257
    )
  }

  {
    // Equal fields at both rods. Coordinates in the schematic describe the
    // indicated instant, not the displacement between separate snapshots.
    function rails(a, b, I = 0) {
      let art = magnetic(18, 50, 324, 112, false, 9, 4)
      for (const y of [64, 138]) art += panel(15, y, 330, 10, 'slate') + r(22, y + 2, 316, 2, ice)
      for (const [j, x] of [a, b].entries()) {
        art +=
          panel(x - 7, 55, 14, 102, j ? 'azure' : 'clay') +
          panel(x - 10, 60, 20, 14, 'ochre') +
          panel(x - 10, 138, 20, 14, 'ochre')
        if (I) {
          const delta = (j ? -1 : 1) * 22 * I
          art +=
            l(x, 83, x, 129, ivory, 6) +
            arrow(x, 106 - delta, x, 106 + delta, ink, 2.4) +
            label(x + I * (j ? 19 : -19), 111, 'I', ink)
        }
      }
      return art
    }
    function drift(x, v, c, k = 18) {
      const w = k * v
      return (
        (v ? arrow(x, 43, x + w, 43, c, 2.6) : dot(x, 43, 3, c)) +
        label(x + w / 2, 27, v ? v + ' m/s' : '静止', c)
      )
    }
    fieldFigure(
      'P32-2',
      '让两根棒的右行速度分别改变',
      '俯视光滑导轨，磁场向下。右棒比左棒快，两棒间距增大。俯视电流逆时针，两棒受力都指向回路内侧。',
      (i) => {
        const a = 90,
          b = 244,
          I = [1, 0, -1][i],
          u = 3 - I,
          v = 3 + I
        let art = rails(a, b, I) + drift(a, u, brick) + drift(b, v, blue)
        if (I)
          art +=
            arrow(a + 8 * I, 106, a + 63 * I, 106, teal, 2.8) +
            arrow(b - 8 * I, 106, b - 63 * I, 106, teal, 2.8)
        else art += dim(a, 105, b, 105, teal) + label((a + b) / 2, 113, '间距不变', teal)
        return (
          art +
          caption(
            180,
            189,
            ['间距增大 · 安培力向内', '两棒同速 · 无感应电流', '间距减小 · 安培力向外'][i],
            teal
          ) +
          t(180, 218, '上方箭头为速度 · 轨间横箭头为安培力', gray, 13)
        )
      },
      [
        ['右棒较快'],
        [
          '两棒同速',
          '每根棒都在切割磁感线，但两棒产生的动生电动势沿回路恰好抵消。忽略自感时，回路电流为零。',
        ],
        [
          '左棒较快',
          tex`左棒靠近右棒，面积减小，电流反向。安培力分别使快棒减速、慢棒加速。电动势大小为 $BL|v_1-v_2|$。`,
        ],
      ],
      237
    )
    workFigure(
      'P32-2_0',
      '两根棒同时向右匀速移动，速率均为每秒三米。俯视图把竖直磁场取为向下。',
      (i) => {
        const a = 76,
          b = 215,
          s = 42
        let art = rails(a, b) + drift(a, 3, brick) + drift(b, 3, blue)
        if (i === 1) {
          for (const x of [a, b])
            art +=
              tint(0.7, r(x + 8, 75, s - 8, 62, x === a ? peach : mint)) +
              dash(x + s, 55, x + s, 153, ink, 2.2)
          art += caption(180, 196, '一边减少的面积与另一边新增的相等', teal)
        } else if (i === 2) {
          for (const x of [a, b]) art += polarity(x, 86, 1, white, 4) + polarity(x, 126, -1, white, 4)
          art += caption(180, 196, '两棒上端都为正，回路电动势为零', teal)
        } else art += caption(180, 196, '同一竖直匀强磁场 · 取向下示意', gray)
        return art
      },
      [
        [
          '比较同一时间扫过的面积',
          '把两棒在同一小段时间后的位置画成虚线。左侧减少的面积等于右侧增加的面积，回路磁通量保持不变。',
        ],
        [
          '沿回路看电动势',
          '两棒上端均为正端。沿一个方向绕行，两棒给出的电动势大小相同、符号相反，总电动势为零。忽略自感时回路中没有电流。',
        ],
      ],
      216
    )
    workFigure(
      'P32-2_1',
      '两棒同向，速率分别为每秒二米和五米。图取快棒在右，磁场向下示意。',
      (i) => {
        const a = 81,
          b = 229
        let art = rails(a, b, i === 2 ? 1 : 0) + drift(a, 2, brick) + drift(b, 5, blue)
        if (!i)
          return (
            art +
            label(157, 97, '0.80 T') +
            label(157, 122, '总计 0.60 Ω') +
            dim(45, 69, 45, 143, ink) +
            label(47, 113, '0.5 m') +
            caption(180, 199, '示意 · 右棒较快，磁场取向下', gray)
          )
        if (i === 1)
          return (
            art +
            dim(b + 36, 169, b + 90, 169, teal) +
            dash(b + 36, 43, b + 36, 174, gray) +
            dash(b + 90, 43, b + 90, 174, gray) +
            caption(179, 203, '相对速率 3 m/s · 电动势 1.2 V', teal)
          )
        return art + label(156, 110, '2.0 A', teal, 16) + caption(180, 203, '1.2 V ÷ 0.60 Ω = 2.0 A', teal)
      },
      [
        [
          '先算间距变化率',
          tex`同向时相对速率为 $5-2=3\ \mathrm{m/s}$。电动势大小为 $BL\Delta v=0.80\times0.50\times3=1.2\ \mathrm V$。`,
        ],
        [
          '除以总电阻',
          tex`两棒所在的回路只有一股电流，$I=1.2/0.60=2.0\ \mathrm A$。若换成左棒较快，电流方向会变，大小不变。`,
        ],
      ],
      222
    )
    const bar = (x, y, w, c, s) => r(x, y - 13, w, 26, c) + t(x + w / 2, y + 5, s, white, 13)
    workFigure(
      'P32-2_2',
      '两棒质量各零点五千克，左棒静止，右棒以每秒六米向右滑动。',
      (i) => {
        if (!i)
          return (
            rails(80, 207) +
            drift(80, 0, brick) +
            drift(207, 6, blue) +
            t(80, 187, '0.50 kg', brick) +
            t(207, 187, '0.50 kg', blue) +
            t(183, 217, '俯视 · 竖直磁场取向下示意', gray, 13)
          )
        if (i === 1) {
          const X = (u) => 49 + 61 * u,
            Y = (v) => 168 - 20 * v
          return (
            axis(49, 168, 331, 21, '', '') +
            t(101, 22, 'v / (m/s)', gray) +
            t(324, 190, 't', gray) +
            rep(3, (j) => t(29, Y(3 * j) + 5, 3 * j, gray)) +
            dash(49, 108, 310, 108, teal) +
            curve((u) => [X(u), Y(3 + 3 * Math.exp(-u))], 0, 4.4, blue, 2.5) +
            curve((u) => [X(u), Y(3 - 3 * Math.exp(-u))], 0, 4.4, brick, 2.5) +
            label(194, 61, '右棒', blue) +
            label(194, 146, '左棒', brick) +
            caption(180, 214, '趋近同速 3 m/s · 时间轴示意', teal)
          )
        }
        return (
          caption(180, 26, '动能与焦耳热 · J') +
          t(45, 74, '初始') +
          t(45, 143, '极限') +
          bar(81, 69, 252, blue, '右棒动能 9') +
          bar(81, 138, 126, teal, '总动能 4.5') +
          bar(207, 138, 126, brick, '热量 4.5') +
          caption(180, 199, '仍有平动动能，回路共发热 4.5 J', teal)
        )
      },
      [
        [
          '先用动量守恒',
          tex`两棒安培力大小相等、方向相反。总动量始终为 $0.50\times6=3\ \mathrm{kg\cdot m/s}$，总质量为 1 kg，共同速度趋于 3 m/s。`,
        ],
        [
          '扣掉共同平动动能',
          tex`末动能趋于 $1.0\times3^2/2=4.5\ \mathrm J$。初动能为 9 J，减少的 4.5 J 全部转化为焦耳热。`,
        ],
      ],
      235
    )
    workFigure(
      'P32-2_3',
      '质量和电阻不同的两棒跨放在导轨上，右棒向右，左棒静止，磁场向下。',
      (i) => {
        const a = 90,
          b = 225
        if (i === 0)
          return (
            rails(a, b) +
            drift(a, 0, brick) +
            drift(b, 10, blue, 10) +
            label(159, 96, '0.50 T') +
            label(157, 122, '轨距 0.80 m', gray, 13) +
            t(a, 193, '0.30 kg · 0.60 Ω', brick) +
            t(b + 36, 193, '0.20 kg · 0.20 Ω', blue)
          )
        if (i === 1)
          return (
            rails(a, b) +
            drift(a, 4, brick) +
            drift(b, 4, blue) +
            label(155, 97, '质量和') +
            label(155, 122, '0.50 kg') +
            caption(180, 202, '极限同速 · 向右 4 m/s', teal)
          )
        if (i === 2)
          return (
            caption(180, 27, '从初动能中分出热量 · J') +
            bar(30, 67, 300, blue, '初始动能 10') +
            bar(30, 117, 120, teal, '动能 4') +
            bar(150, 117, 180, brick, '总热量 6') +
            bar(150, 164, 135, brick, '左棒 4.5') +
            bar(285, 164, 45, blue, '1.5') +
            t(180, 209, '热量按电阻比 3 ∶ 1 分配', teal)
          )
        if (i === 3)
          return (
            rails(a, b, 1) +
            caption(180, 23, '初始时刻 · 回路面积增大') +
            arrow(a + 8, 106, a + 56, 106, teal, 2.7) +
            arrow(b - 8, 106, b - 56, 106, teal, 2.7) +
            t(180, 190, '左棒冲量 1.2 N·s = BLq', teal) +
            caption(180, 218, '通过电荷量 3 C', teal)
          )
        return (
          caption(180, 23, '把左棒位置对齐 · 比较相对位移') +
          rails(64, 307) +
          dash(159, 49, 159, 158, gray, 2.2) +
          tint(0.68, r(160, 74, 140, 64, mint)) +
          label(230, 111, '新增面积', teal) +
          dim(159, 177, 307, 177, teal) +
          t(234, 197, '6 m', teal) +
          caption(180, 225, '初始间距取示意 · 增量由磁通量求', gray)
        )
      },
      [
        [
          '求极限速度',
          tex`图中先只标出速度。总动量守恒，极限共同速度为 $0.20\times10/(0.20+0.30)=4\ \mathrm{m/s}$。`,
        ],
        [
          '热量按电阻比分配',
          tex`总热量为 $10-0.50\times4^2/2=6\ \mathrm J$，两棒串联，右棒发热为 $6\times0.20/0.80=1.5\ \mathrm J$。`,
        ],
        [
          '从任一棒的冲量反推电荷量',
          tex`左棒动量增量为 $0.30\times4=1.2\ \mathrm{kg\cdot m/s}$。安培力冲量为 $BLq$，故 $q=1.2/(0.50\times0.80)=3\ \mathrm C$。`,
        ],
        [
          '换成间距增量',
          tex`相对左棒，右棒从虚线处向右移动。由 $q=BL\Delta x/R_{\text{总}}$ 得 $\Delta x=3\times0.80/(0.50\times0.80)=6\ \mathrm m$。`,
        ],
      ],
      242
    )
    workFigure(
      'P32-2_4',
      '左棒原来静止，右棒初速向右六米每秒。指定时刻累计电荷量为零点八库仑。',
      (i) => {
        const a = 83,
          b = 222
        if (i < 2)
          return (
            rails(a, b, i) +
            drift(a, 0, brick) +
            drift(b, 6, blue, 17) +
            (i
              ? arrow(a + 9, 106, a + 59, 106, teal, 2.8) + arrow(b - 9, 106, b - 59, 106, teal, 2.8)
              : label(150, 94, '0.50 T') + label(150, 121, '轨距 1.0 m', gray, 13)) +
            t(a, 185, '0.20 kg', brick) +
            t(b, 185, '0.40 kg', blue) +
            caption(
              180,
              219,
              i ? '两棒冲量等大反向 · 各为 0.40 N·s' : '初态 · 考察到通过 0.80 C 时',
              i ? teal : gray
            )
          )
        if (i === 2)
          return (
            rails(a, b, 1) +
            drift(a, 2, brick) +
            drift(b, 5, blue, 18) +
            label(154, 115, '仍有电流', teal) +
            caption(180, 199, '此时两棒尚未同速', teal)
          )
        return (
          caption(180, 23, '能量分配 · 单位 J') +
          bar(36, 67, 288, blue, '初动能 7.2') +
          bar(36, 139, 200, blue, '右棒动能 5.0') +
          r(236, 126, 16, 26, teal) +
          bar(252, 139, 72, brick, '热量 1.8') +
          p('M244 154V184H204', teal, 1.6) +
          t(155, 189, '左棒动能 0.4', teal) +
          caption(180, 223, '7.2 − 5.0 − 0.4 = 1.8 J', teal)
        )
      },
      [
        [
          '把电荷量换成冲量',
          tex`两棒所受安培力等大反向，冲量大小均为 $BLq=0.50\times1.0\times0.80=0.40\ \mathrm{N\cdot s}$。图中仍画初速，上方为速度，轨间为受力方向。`,
        ],
        [
          '逐棒更新速度',
          tex`右棒速度减至 $6-0.40/0.40=5\ \mathrm{m/s}$，左棒速度增至 $0.40/0.20=2\ \mathrm{m/s}$。不能在此刻套用极限同速条件。`,
        ],
        [
          '扣掉两棒现有动能',
          tex`初动能 $0.40\times6^2/2=7.2\ \mathrm J$。右棒仍有 5.0 J，左棒已有 0.4 J，此前发热 1.8 J。`,
        ],
      ],
      239
    )
  }

  // P33 · Distinguish the quantity on each axis, the fitted line and
  // the region that can actually be accessed without exceeding the range.
  {
    function series(extra = false, zero = false) {
      return (
        trace('M45 65H315V161H45Z') +
        dc(120, 65) +
        t(120, 35, 'E') +
        res(225, 65, 'r') +
        gauge(99, 161, 'A', blue) +
        res(extra ? 264 : 216, 161, zero ? '0 Ω' : 'R', 61, teal) +
        (extra ? res(183, 161, 'R₀', 56, brick) : '') +
        arrow(45, 85, 45, 140, blue, 2.5) +
        label(66, 118, 'I', blue)
      )
    }
    const axes = (h, k, y = 181) =>
      axis(61, y, 337, 23, '', '') + t(106, 21, k, gray) + t(294, y + 39, h, gray)
    fieldFigure(
      'P33-2',
      '同一组数据，怎样把曲线变直',
      '示例电池电动势 3 V，全部固定串联电阻共 2 Ω，电阻箱读数为 R。先画电流随 R 的变化。只在允许电流范围内采集数据，图中只取 R 为 4 至 10 Ω 的区间。',
      (i) => {
        const X = (t) => 61 + 24.5 * t,
          Y = (n) => 179 - n * (i ? 34 : 225),
          value = (t) => (i ? (2 + t) / 3 : 3 / (2 + t))
        let art =
          axes('R / Ω', i ? '(1/I) / A⁻¹' : 'I / A', 179) +
          curve((t) => [X(t), Y(value(t))], 4, 10, teal, 2.6)
        for (const x of [4, 6, 8, 10]) {
          art += dot(X(x), Y(value(x)), 4.1, blue) + t(X(x), 199, x)
        }
        for (const v of i ? [2, 4] : [0.25, 0.5]) {
          const x = i ? 3 * v - 2 : 3 / v - 2
          art += dash(61, Y(v), X(x), Y(v), gray) + t(32, Y(v) + 5, round(v), blue)
        }
        if (i === 2)
          art +=
            dash(61, Y(value(0)), X(4), Y(2), rust, 2.1) +
            dot(61, Y(value(0)), 3.9, rust) +
            label(32, Y(value(0)) + 5, '2/3', rust) +
            label(217, 153, '斜率 1/3', teal)
        return (
          art +
          caption(
            180,
            241,
            ['R 增大，电流减小', '对电流取倒数，数据点共线', '虚线向左延长 · 读纵截距'][i],
            teal
          )
        )
      },
      [
        ['电流作纵轴'],
        [
          '改用电流倒数',
          tex`原式为 $I=3/(R+2)$。对电流取倒数后，$1/I=R/3+2/3$，横坐标不动，纵坐标随 R 均匀增加。`,
        ],
        [
          '读两个系数',
          tex`斜率 $1/3\ \mathrm{V^{-1}}$ 给出电动势 3 V。截距除以斜率得 2 Ω，代表内阻和所有外接固定串联电阻之和。截距由拟合外推。`,
        ],
      ],
      259
    )
    workFigure(
      'P33-2_0',
      '电源、内阻、理想电流表与电阻箱串联，多次改变电阻箱的阻值。',
      (i) => {
        if (!i) return series() + caption(180, 207, '记录数据对 R、I · 寻找斜率 1 / E')
        if (i === 1)
          return (
            axes('R', 'I', 169) +
            curve((t) => [61 + t, 169 - (133 * 68) / (68 + t)], 0, 253, teal, 2.6) +
            label(232, 80, 'I = E / (R + r)', teal, 16) +
            caption(180, 219, '直接画 I 随 R 的变化是曲线', gray)
          )
        return (
          axes('R', '1 / I', 169) +
          l(61, 137, 313, 39, teal, 2.7) +
          dot(61, 137, 4, teal) +
          p('M61 137H313V39', gray, 1.6, 'none', '4 4') +
          label(34, 143, 'r / E', teal) +
          label(217, 112, '斜率 1 / E', blue) +
          caption(180, 219, '1 / I = R / E + r / E', teal)
        )
      },
      [
        ['先看为什么弯曲', tex`由闭合电路欧姆定律 $I=E/(R+r)$。电阻箱读数在分母，$I$ 与 $R$ 不是线性关系。`],
        [
          '取倒数后比较系数',
          tex`$1/I=R/E+r/E$。把 $R$ 放在横轴，$1/I$ 放在纵轴，斜率就是 $1/E$。互换两轴，斜率就成了 $E$。`,
        ],
      ],
      236
    )
    workFigure(
      'P33-2_1',
      '拟合直线以电阻箱读数为横坐标，电流倒数为纵坐标，斜率零点五零，纵截距零点三零。',
      (i) => {
        const X = (R) => 90 + 100 * R,
          Y = (v) => 171 - 84 * v
        let art =
          axis(90, 171, 336, 18, '', '', 178, 15) +
          t(142, 19, '(1/I) / A⁻¹', gray) +
          t(308, 199, 'R / Ω', gray) +
          l(90, Y(0.3), X(2.4), Y(1.5), teal, 2.6) +
          dot(90, Y(0.3), 4, teal) +
          t(61, Y(0.3) + 4, '0.30', teal)
        if (!i)
          return (
            art +
            label(182, 66, 'k = 0.50 V⁻¹', blue) +
            caption(180, 221, '电流表理想 · 无其他串联电阻', gray)
          )
        if (i === 1)
          return (
            art +
            p(`M90 ${Y(0.3)}H${X(2.4)}V${Y(1.5)}`, gray, 1.6, 'none', '4 4') +
            label(238, 125, 'k = 1 / E', blue) +
            caption(180, 222, 'b = r / E · k = 1 / E', teal)
          )
        return (
          art +
          dash(90, Y(0.3), 30, 171, rust, 2.1) +
          dot(30, 171, 4, rust) +
          t(44, 195, '−0.60', rust) +
          label(184, 58, 'r = b / k', blue, 16) +
          caption(180, 221, '0.30 ÷ 0.50 = 0.60 Ω', teal)
        )
      },
      [
        ['让斜率和纵截距对应同一电路', tex`$1/I=R/E+r/E$，故斜率为 $k=1/E$，纵截距为 $b=r/E$。`],
        [
          '用比值消去电动势',
          tex`$r=b/k=0.60\ \Omega$。横轴负半轴的虚线只表示数学延长，横截距为 $-r$，不要求电阻箱接负电阻。`,
        ],
      ],
      239
    )
    workFigure(
      'P33-2_2',
      '为三伏电池和零点三安量程电流表的串联回路选择保护电阻。',
      (i) => {
        if (i === 2)
          return (
            caption(180, 26, '电阻箱调至零 · 所需总电阻 10 Ω') +
            r(30, 86, 30, 38, ink) +
            r(60, 86, 15, 38, blue) +
            r(75, 86, 255, 38, brick) +
            t(204, 110, '保护电阻至少 8.5 Ω', white) +
            p('M45 85V58H90', ink, 1.7) +
            t(137, 62, '内阻 1 Ω') +
            p('M67 126V150H109', blue, 1.7) +
            t(175, 154, '表内阻 0.50 Ω', blue) +
            caption(180, 204, '所有串联电阻合计 · 电流不超 0.30 A', teal)
          )
        return (
          series(true, !!i) +
          t(167, 35, '3.0 V', teal) +
          t(224, 36, '1 Ω') +
          t(130, 111, '表内阻 0.50 Ω', blue) +
          caption(180, 211, i ? '最大电流对应电阻箱调至零' : '电阻箱可调至零 · 量程 0.30 A', i ? teal : gray)
        )
      },
      [
        [
          '按最小回路电阻验算',
          tex`电阻箱读数最小时电流最大。为不超过量程，回路总电阻至少为 $3.0/0.30=10\ \Omega$。`,
        ],
        [
          '扣除已有串联电阻',
          tex`电池内阻与表内阻也起限流作用。保护电阻至少为 $10-1.0-0.50=8.5\ \Omega$。实际接通前从电阻箱较大阻值开始。`,
        ],
      ],
      229
    )
    workFigure(
      'P33-2_3',
      '横轴为电流倒数，纵轴为电阻箱读数。直线经过三与四、五与十二这两组数据。',
      (i) => {
        if (i === 3)
          return (
            caption(180, 24, '电阻箱为零时 · 固定电阻共 8 Ω') +
            r(32, 60, 74, 32, ink) +
            r(106, 60, 37, 32, blue) +
            r(143, 60, 185, 32, brick) +
            t(69, 81, '2 Ω', white) +
            t(125, 81, '1 Ω', white, 13) +
            t(235, 81, '保护 5 Ω', white) +
            t(67, 116, '内阻') +
            t(131, 116, '表内阻', blue) +
            dial(180, 170, 1, 1) +
            caption(180, 225, '4.0 V ÷ 8.0 Ω = 0.50 A · 恰达量程', teal)
          )
        const X = (n) => 61 + 48 * n,
          Y = (v) => 133 - 7.8 * v,
          x1 = X(3),
          x2 = X(5),
          y1 = Y(4),
          y2 = Y(12)
        let art =
          axis(61, 133, 337, 16, '', '', 205) +
          t(103, 18, 'R / Ω', gray) +
          t(275, 184, '(1/I) / A⁻¹', gray) +
          l(x1, y1, x2, y2, teal, 2.7)
        for (const [a, b] of [
          [3, 4],
          [5, 12],
        ])
          art +=
            dash(61, Y(b), X(a), Y(b), gray) +
            dash(X(a), Y(b), X(a), 133, gray) +
            t(37, Y(b) + 5, b, gray) +
            t(X(a), 155, a, gray) +
            dot(X(a), Y(b), 4, teal)
        if (!i) return art + caption(180, 225, '保护电阻 5 Ω · 表内阻 1 Ω')
        if (i === 1)
          return (
            art +
            dash(x1, y1, x2, y1, blue, 2.1) +
            l(x2, y2, x2, y1, blue, 2.1) +
            label(255, 94, 'Δx = 2', blue) +
            t(323, 75, '8', blue) +
            caption(180, 225, '斜率为 8 / 2 = 4.0 V', teal)
          )
        return (
          art +
          dash(61, Y(-8), x1, y1, rust, 2.2) +
          dot(61, Y(-8), 4, rust) +
          t(31, Y(-8) + 4, '−8', rust) +
          t(132, 208, '截距 −8 Ω', rust) +
          caption(180, 234, '电池内阻 8 − 5 − 1 = 2 Ω', teal)
        )
      },
      [
        [
          '先确认谁是纵轴',
          tex`本题拟合 $R=E(1/I)-(r+R_0+R_a)$，斜率直接给电动势，$E=(12-4)/(5-3)=4.0\ \mathrm V$。`,
        ],
        [
          '外推负截距',
          tex`纵截距 $4-4\times3=-8\ \Omega$。故 $r=8-5-1=2\ \Omega$。若漏掉表内阻，内阻会算成 3 Ω，电动势仍由斜率给出。`,
        ],
        [
          '检查最大电流',
          tex`电阻箱调至零时，回路电流为 $4/8=0.50\ \mathrm A$，恰达量程。实际接通前仍从电阻箱较大阻值开始。`,
        ],
      ],
      254
    )
    workFigure(
      'P33-2_4',
      '恒压源与六千欧定值电阻串联，电压表和电阻箱组成并联负载。',
      (i) => {
        if (i === 2)
          return (
            caption(180, 22, '以 1/R 为横坐标') +
            axis(56, 174, 331, 53, '', '') +
            t(105, 50, '(1/U) / V⁻¹', gray) +
            t(286, 199, '(1/R) / Ω⁻¹', gray) +
            l(56, 140, 309, 55, teal, 2.7) +
            dot(56, 140, 4, teal) +
            t(28, 144, '0.20', teal) +
            label(208, 139, '斜率 6000 / E = 1000', blue) +
            caption(180, 229, 'E = 6.0 V · Rᵥ = 30 kΩ', teal)
          )
        let art =
          trace('M43 67H314V188H43Z M43 126H314') +
          dc(115, 67) +
          res(229, 67, '6 kΩ', 69, brick) +
          gauge(177, 126, 'V', blue) +
          res(177, 188, 'R', 63, teal) +
          point(43, 126) +
          point(314, 126) +
          t(114, 33, i === 3 ? '6.0 V' : 'E')
        if (i)
          art +=
            arrow(43, 73, 43, 113, ink, 2.6) +
            arrow(78, 126, 133, 126, blue, 2.4) +
            label(102, 115, i === 3 ? '30 kΩ' : 'U / Rᵥ', blue)
        if (i === 1) art += arrow(43, 141, 43, 181, teal, 2.4) + t(81, 166, 'U / R', teal)
        if (i === 3)
          art +=
            r(65, 180, 41, 14, '#f5faf7') +
            terminal(65, 188) +
            terminal(106, 188) +
            l(66, 184, 97, 166, ink, 2.2) +
            t(229, 111, '5.0 V', blue)
        return (
          art +
          caption(
            180,
            230,
            i === 3
              ? '只断开电阻箱 · 电压表仍接通'
              : i
                ? '两支路电流相加后流过 6 kΩ'
                : '1 / U = 0.20 + 1000 / R',
            i ? teal : ink
          )
        )
      },
      [
        [
          '还原并联电流',
          tex`两支路电压同为 $U$。由 $E=U+6000(U/R+U/R_v)$，两边同除以 $EU$，得到 $1/U=(1+6000/R_v)/E+(6000/E)(1/R)$。`,
        ],
        [
          '逐项比较',
          tex`先由斜率 $6000/E=1000$ 求得 $E=6.0\ \mathrm V$。再由截距 $(1+6000/R_v)/6=0.20$，得 $R_v=30\ \mathrm{k}\Omega$。`,
        ],
        [
          '用断开状态验证截距',
          tex`只断开电阻箱相当于 $1/R=0$。此时 $1/U=0.20\ \mathrm{V^{-1}}$，读数为 5.0 V，与 30 kΩ 和 6 kΩ 串联分压的结果相符。`,
        ],
      ],
      248
    )
  }
})()
