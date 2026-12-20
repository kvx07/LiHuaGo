'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    white,
    pine,
    teal,
    ice,
    blue,
    sea,
    brick,
    orange,
    rust,
    warm,
    sun,
    rep,
    p,
    l,
    o,
    g,
    tint,
    r,
    dot,
    t,
    label,
    dash,
    arrow,
    dim,
    xy,
    arc,
    arcArrow,
    panel,
    split,
  } = islandInk

  const { face } = benchInk
  const { strip } = inkLab

  const { abs, PI, sin, sqrt } = Math
  const { read, proof } = studyInk

  function boundary(x, y, h = 150) {
    return (
      r(0, y, 360, h - y, ice) +
      l(0, y, 360, y, sea, 1.6) +
      l(0, y + 2, 360, y + 2, white, 1.5) +
      rep(7, (j) => l(299 + j * 8, y + 16, 277 + j * 8, h - 5, '#ccebf0', 2.6)) +
      dash(x, 7, x, h - 4, edge, 1.25) +
      p(`M${x} ${y - 10}h10v10`, gray, 1.2) +
      t(x + 24, 45, '法线', edge, 13) +
      t(304, y - 18, '空气', ink) +
      label(304, y + 36, '玻璃', blue)
    )
  }
  read(
    'PS131a',
    '入射光线与界面夹角为 30°，折射线与法线夹角为 30°',
    '入射光线与法线的夹角为 60°，折射角为 30°，所以折射率为根号三',
    (show) => {
      const x = 174,
        y = 78
      return (
        boundary(x, y) +
        arrow(...xy(x, y, 122, 210), x, y, rust, 2.6, 9) +
        arrow(x, y, ...xy(x, y, 80, 60), teal, 2.6, 9) +
        arc(x, y, 53, 180, 210, rust, 1.8) +
        arc(x, y, 39, 60, 90, teal, 1.8) +
        t(96, 67, '30°', rust, 14) +
        t(190, 137, '30°', teal, 13) +
        (show
          ? arc(x, y, 34, 210, 270, blue, 2.5) +
            t(149, 34, '60°', blue) +
            t(95, 111, '入射角', blue, 14) +
            t(95, 133, '90° − 30°', ink, 13)
          : '') +
        proof(show, '先区分光线与界面的夹角和入射角', 'n = sin 60° ÷ sin 30° = √3')
      )
    }
  )
  read(
    'PS131b',
    '圆心在入射点，光线在圆上的两点到法线的垂直距离为 4.5 和 3.0 厘米',
    '同圆半径消去后，折射率为两条垂距之比，即 1.50',
    (show) => {
      const x = 150,
        y = 76,
        R = 65,
        a = x - 54,
        b = y - sqrt(R * R - 54 * 54),
        c = x + 36,
        d = y + sqrt(R * R - 36 * 36)
      return (
        boundary(x, y) +
        o(x, y, R, 'none', edge, 1.5) +
        arrow(a - 20, b - ((y - b) * 20) / 54, x, y, rust, 2.5) +
        arrow(x, y, c + 7, d + ((d - y) * 7) / 36, teal, 2.5) +
        dot(a, b, 3.6, brick) +
        dot(c, d, 3.6, teal) +
        l(a, b, x, b, brick, 2.4) +
        l(x, d, c, d, teal, 2.4) +
        (show
          ? p(`M${x - 9} ${b}v9h9M${x + 9} ${d}v-9h-9`, gray, 1.2) +
            label(122, b - 6, 'R sin i', brick, 13) +
            label(227, d + 5, 'R sin r', pine, 13) +
            arc(x, y, 24, 214.0, 270, rust) +
            arc(x, y, 32, 56.4, 90, teal) +
            t(50, 117, '同半径 R', blue, 13)
          : label(122, b - 6, '4.5 cm', brick, 13) + label(227, d + 5, '3.0 cm', teal, 13)) +
        proof(show, '比较交点到法线的距离，圆心位于入射点', 'n = sin i / sin r = 4.5 / 3.0 = 1.50')
      )
    }
  )
  read(
    'PS132a',
    '光从纤芯射向包层，入射角正弦为 0.90，折射率之比为 5 比 4',
    '临界角正弦为 0.80，入射角更大，发生全反射',
    (show) => {
      const x = 176,
        y = 47,
        dx = 135,
        dy = 150 * sqrt(1 - 0.9 ** 2)
      return (
        r(0, 7, 360, 137, '#c1dfe6') +
        r(0, y, 360, 74, '#edf8fb') +
        l(0, y, 360, y, blue) +
        l(0, 121, 360, 121, blue) +
        rep(2, (j) => r(0, 10 + 129 * j, 360, 4, white)) +
        t(48, 34, '包层', blue) +
        t(48, 67, '纤芯', ink) +
        dash(x, 9, x, 120, edge) +
        arrow(x - dx, y + dy, x, y, brick, 2.7) +
        arc(x, y, 40, 90, 154.16, brick, 1.7) +
        label(140, 103, 'i', rust) +
        t(258, 30, show ? 'sin C = 4/5' : '折射率比 5 ∶ 4', blue, 13) +
        (show
          ? arrow(x, y, x + dx, y + dy, teal, 2.6) +
            arc(x, y, 40, 25.84, 90, teal, 1.7) +
            label(224, 103, 'i', teal)
          : label(260, 90, 'sin i = 0.90', brick)) +
        proof(show, '光从折射率较大的纤芯射向包层', 'sin i = 0.90 ＞ 0.80，发生全反射')
      )
    }
  )
  function fringe(x, y, w, h, period, n) {
    const stripe = (j) =>
      tint(
        0.05 + 0.055 * j,
        r(-period * (0.47 - 0.05 * j), 5, period * (0.94 - 0.1 * j), h - 10, j > 5 ? sun : orange)
      )
    return g(
      x,
      y,
      panel(0, 0, w, h, 'slate') +
        r(4, 4, w - 8, h - 8, '#282435') +
        rep(n, (k) => g(w / 2 + (k - (n - 1) / 2) * period, 0, rep(8, stripe)))
    )
  }
  read(
    'PS133a',
    '屏上从第 1 条亮纹中心到第 6 条亮纹中心量得 12 毫米',
    '六条亮纹之间有五个间距，每一间距为 2.4 毫米，波长为 600 纳米',
    (show) => {
      return (
        fringe(11, 43, 338, 60, 54, 6) +
        dim(45, 27, 315, 27, gray) +
        dash(45, 26, 45, 69, ivory) +
        dash(315, 26, 315, 69, ivory) +
        label(180, 32, '12 mm') +
        (show
          ? rep(
              5,
              (j) => dim(45 + j * 54, 112, 99 + j * 54, 112, teal) + t(72 + j * 54, 131, j + 1 + '', teal, 13)
            ) + t(180, 149, 'Δx = 12 ÷ 5 = 2.4 mm', ink, 13)
          : rep(6, (j) => t(45 + 54 * j, 125, j + 1 + '', ink)) +
            t(180, 147, '缝距 0.25 mm，屏距 1.0 m', blue, 13)) +
        proof(show, '从第一条亮纹到第六条，数一数有几个间距', 'λ = dΔx / L = 6.0 × 10⁻⁷ m = 600 nm')
      )
    }
  )

  function single(x, y, w) {
    const intensity = (z) => {
      const a = ((z - 76) * 2 * PI) / w
      return abs(a) < 0.0001 ? 1 : (sin(a) / a) ** 2
    }
    return g(
      x,
      y,
      panel(0, 0, 152, 55, 'slate') +
        r(4, 4, 144, 47, '#171f2c') +
        rep(72, (j) => tint(intensity(5 + 2 * j) ** 0.58, r(4 + 2 * j, 5, 2.15, 45, '#ff8f51'))) +
        dim(76 - w / 2, 65, 76 + w / 2, 65, edge)
    )
  }
  read(
    'PS133b',
    '同一激光照射单缝，缝宽从 a 减半，屏距不变',
    '中央亮纹以两侧第一暗纹为边界，缝宽减半时中央亮纹近似变为两倍宽',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 94 + 172 * j,
            gap = j ? 8 : 16
          return (
            strip(x - 60, 15, 60 - gap, 10) +
            strip(x + gap, 15, 60 - gap, 10) +
            label(x, 41, j ? 'a/2' : 'a', blue, 13) +
            (show || !j
              ? single(x - 76, 53, j ? 88 : 44) + t(x, 141, j ? '约 2w' : 'w', j ? teal : edge)
              : face(x - 73, 53, 146, 55) + t(x, 87, '？', edge, 19))
          )
        }) +
        split(180, 8, 132) +
        proof(show, '固定屏距和波长，观察中央亮纹的宽度', '小角度下 w ≈ 2Lλ/a，缝越窄，中央越宽')
      )
    }
  )
  read(
    'PS133c',
    '两片偏振片的透光轴最初互相垂直，第一片旋转 90 度',
    '第一片旋转后两轴平行，透过光从最暗变为最亮',
    (show) => {
      const polar = (x, angle) =>
        g(
          x,
          74,
          o(0, 0, 42, '#315368', ink, 2) +
            o(0, 0, 36, ice, sea, 2) +
            rep(9, (i) => {
              const a = (i - 4) * 7,
                b = sqrt(33 ** 2 - a * a)
              return l(a, -b, a, b, '#94bec8', 2)
            }) +
            arrow(0, -27, 0, 27, teal, 2.7, 8, '', true),
          angle
        )
      return (
        polar(66, show ? 90 : 0) +
        polar(187, 90) +
        arrow(116, 74, 138, 74, edge) +
        arcArrow(66, 74, 51, -124, -34, rust, 2.3) +
        t(140, 34, '90°', brick) +
        t(66, 140, '第一片', ink, 13) +
        t(187, 140, '第二片', ink, 13) +
        face(260, 36, 76, 76, 'slate', show ? sun : ivory) +
        (show
          ? o(298, 74, 23, '#fff6be') + t(298, 141, '最亮', teal, 13)
          : t(298, 80, '？', ink, 20) + t(298, 141, '透光变化', edge, 13)) +
        proof(show, '箭头标出两片偏振片各自的透光轴', '两轴从垂直转为平行，透射光由暗变到最亮')
      )
    }
  )
  read(
    'PS134a',
    '同一束激光分成两束，沿不同路径返回，经分光镜叠加',
    '两束光频率相同，相位差稳定，才能持续形成明暗相间的条纹',
    (show) => {
      const x = 116,
        y = 87
      return (
        face(9, 69, 53, 36, 'slate', warm) +
        r(62, 79, 9, 16, edge) +
        t(36, 92, '激光', brick, 13) +
        arrow(71, y, x, y, rust) +
        strip(90, 9, 52, 9) +
        strip(215, 59, 9, 56) +
        arrow(x - 2, y, x - 2, 18, teal) +
        arrow(x + 2, 18, x + 2, y, teal) +
        arrow(x, y - 2, 215, y - 2, brick) +
        arrow(215, y + 2, x, y + 2, brick) +
        l(100, 103, 132, 71, blue, 4) +
        arrow(x, y, x, 134, blue) +
        strip(85, 134, 62, 9, 'slate') +
        t(69, 52, '分光镜', blue, 13) +
        dash(90, 57, 110, 90, blue) +
        t(276, 28, '观察屏上', edge, 13) +
        fringe(237, 41, 111, 63, 14, 7) +
        (show
          ? label(269, 133, '相位差稳定', teal) +
            rep(2, (j) => arc(116, 92, 20 + j * 11, 65, 115, orange, 2.2))
          : label(269, 133, '稳定条纹', ink)) +
        proof(show, '同一束激光分为两路，再叠加到观察屏上', '条纹位置稳定，说明两束光的相干性好')
      )
    }
  )
})()
