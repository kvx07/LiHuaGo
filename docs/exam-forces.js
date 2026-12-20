'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    white,
    teal,
    mint,
    fog,
    blue,
    brick,
    plum,
    rep,
    p,
    l,
    o,
    g,
    f,
    tint,
    r,
    dot,
    bulb,
    t,
    sub,
    label,
    tag,
    dash,
    arrow,
    vec,
    dim,
    brace,
    grid,
    curve,
    xy,
    arc,
    hatch,
    ball,
    shelf,
  } = islandInk
  const { coast, fir, crate } = inkMachines

  examFigure(
    'P2022-北京-5',
    '粗糙斜面上正在加速下滑的物块',
    (i) => {
      const a = 23,
        th = (a * Math.PI) / 180,
        cs = Math.cos(th),
        sn = Math.sin(th)
      const x = 182,
        y = 165 - (x - 22) * Math.tan(th),
        cx = x - 16 * sn,
        cy = y - 16 * cs
      const base =
        (i ? whiteScene() : coast(165, 360, false) + fir(23, 163, 0.7) + fir(343, 163, 0.8)) +
        f('M22 165L332 ' + (165 - 310 * Math.tan(th)) + 'V165Z', fog) +
        g(22, 165, hatch(0, 0, 310 / cs, teal), -a) +
        shelf(10, 165, 348, 11, 'slate') +
        arc(22, 165, 54, -a, 0, brick, 1.8) +
        label(93, 156, 'θ', brick)
      function whiteScene() {
        return grid(0, 0, 360, 180, 20, 20, '#e5f0eb')
      }
      if (!i)
        return (
          base +
          g(x, y, crate(0, 0, 50, 32, 'sand', 'm') + arrow(-31, -12, -101, -12, blue, 2.6), -a) +
          tag(84, 68, '加速下滑', blue) +
          label(260, 148, '动摩擦因数 μ', edge)
        )
      const force =
        vec(cx, cy, cx, cy + 69, 'mg', cx + 20, cy + 65, brick) +
        vec(cx, cy, cx - 69 * cs * sn, cy - 69 * cs * cs, 'N', cx - 41, cy - 49, blue) +
        vec(cx, cy, cx + 69 * 0.26 * cs * cs, cy - 69 * 0.26 * cs * sn, 'f', cx + 27, cy - 10, teal)
      const pX = cx + 69 * cs * sn,
        pY = cy + 69 * cs * cs
      return (
        base +
        g(x, y, tint(0.23, crate(0, 0, 44, 32, 'sand')), -a) +
        (i === 2
          ? arrow(cx, cy, pX, pY, plum, 2, 7, '4 3') +
            dash(cx, cy + 69, pX, pY, plum) +
            l(pX + 4, pY - 3, 220, 128, plum, 1.1) +
            label(262, 130, 'mg cos θ', plum) +
            arc(cx, cy, 39, 90 - a, 90, plum) +
            label(cx + 10, cy + 48, 'θ', plum, 13)
          : label(270, 130, 'f 沿斜面向上', teal)) +
        force +
        dot(cx, cy, 2.8, ink) +
        tag(65, 28, i === 1 ? '三个力' : '法向平衡', teal)
      )
    },
    [
      ['隔离物块', '先看接触面。物块相对斜面向下滑，滑动摩擦力沿坡向上。支持力垂直斜面，重力始终竖直向下。'],
      [
        '法向投影',
        '物块没有离开或陷入斜面，法向加速度为零。$N=mg\\cos\\theta$，所以 $f=\\mu mg\\cos\\theta$。紫色虚线只表示重力的分量。',
      ],
    ]
  )
  examFigure(
    'P2022-江苏-9',
    '正方形四个顶点的等量正电荷，沿 OA 延长线移走 A 处的电荷',
    (i) => {
      const A = [81, 47],
        B = [187, 47],
        C = [187, 153],
        D = [81, 153],
        O = [134, 100]
      const outline =
        p('M81 47H187V153H81Z', gray, 1.3, 'none', '4 4') +
        dash(...A, ...C) +
        dash(...B, ...D) +
        [A, B, C, D].map(([x, y], j) => label(x + (x < 134 ? -20 : 20), y + 5, 'ABCD'[j])).join('') +
        label(148, 97, 'O')
      let scene = outline
      for (const point of [B, C, D]) scene += electricPoint(...point)
      if (i === 0)
        scene += electricPoint(...A) + arrow(71, 37, 48, 14, brick) + tag(279, 69, '向远处移走', brick)
      if (i === 1)
        scene +=
          arrow(134, 100, 151, 117, gray, 1.8, 7, '3 3') +
          vec(134, 100, 95, 61, 'E余', 96, 86, teal) +
          electricPoint(52, 18) +
          label(287, 74, '其余三电荷', teal) +
          t(287, 102, '等效去掉 A')
      if (i === 2)
        scene +=
          p('M81 47H187 M81 47V153L187 47 M81 47L187 153', light, 1.4, 'none', '4 4') +
          rep(3, (j) => l(...O, ...[B, C, D][j], teal, 2.4)) +
          arrow(...O, 86, 52, brick, 2) +
          bulb(...A, 5, brick) +
          t(285, 57, 'O → A', brick) +
          t(285, 84, '到 B、C、D') +
          t(285, 107, '距离都增加') +
          tag(285, 142, 'φO ＞ φA', teal)
      if (!i) scene += t(279, 101, '其余三点固定') + sub(279, 128, '每个电荷均为 +q')
      if (i === 1) scene += tag(286, 139, '场强指向 A', teal)
      return (
        scene +
        (i === 2 ? [B, C, D].map((point) => electricPoint(...point)).join('') : '') +
        dot(...O, 3, ink)
      )
    },
    [
      [
        '利用对称',
        '原来中心场强为零。移开 A 后，剩余三个电荷在 O 的合场指向 A。移动电荷在 O 产生的反向场逐渐减弱。',
      ],
      [
        '比较电势',
        '移到无穷远后，由 O 到 A，离 B、C、D 都越来越远。电势按标量相加，三项 $kq/r$ 都变小，所以 $\\varphi_O>\\varphi_A$。',
      ],
    ]
  )
  function electricPoint(x, y, sign = 1, R = 10) {
    const c = sign === 1 ? 'clay' : 'azure'
    return (
      ball(x, y, R, c) +
      o(x, y, R - 2.5, sign === 1 ? brick : blue, 'none', 0) +
      l(x - 4.5, y, x + 4.5, y, white, 1.9) +
      (sign > 0 ? l(x, y - 4.5, x, y + 4.5, white, 1.9) : '')
    )
  }
  examFigure(
    'P2022-山东-3',
    '正电圆环去掉相隔 120° 的两段小弧，在左侧 D 处补电荷',
    (i) => {
      const cx = 192,
        cy = 89,
        R = 68
      const rim =
        arc(cx, cy, R, 65, 295, edge, 6) +
        arc(cx, cy, R, -55, 55, edge, 6) +
        arc(cx, cy, R, 65, 295, mint, 2.8) +
        arc(cx, cy, R, -55, 55, mint, 2.8)
      let s =
        rim +
        dash(56, cy, cx, cy) +
        dash(cx, cy, ...xy(cx, cy, R, -60)) +
        dash(cx, cy, ...xy(cx, cy, R, 60)) +
        label(177, 79, 'O') +
        label(111, 80, 'C') +
        label(56, 68, 'D')
      for (const a of [-60, 60]) s += label(...xy(cx, cy, R + 18, a), a < 0 ? 'A' : 'B', brick)
      if (!i)
        s +=
          bulb(56, cy, 6, plum) +
          label(56, 112, 'q') +
          brace(56, 129, cx, '2R', ink, 16) +
          arc(cx, cy, 26, -60, 60, gray) +
          label(234, 94, '120°', ink, 13) +
          label(303, 56, '每段 ΔL', brick) +
          sub(302, 79, '取走正电荷') +
          label(306, 140, 'Eₒ = 0', teal)
      else {
        for (const a of [-60, 60]) {
          s += electricPoint(...xy(cx, cy, R, a), -1, 9) + arrow(cx, cy, ...xy(cx, cy, 47, a), teal, 2.3)
          s += dash(...xy(cx, cy, 47, a), cx + 47, cy, teal)
        }
        s += arrow(cx, cy, cx + 47, cy, brick, 2.6) + label(301, 96, '缺口合场', brick)
        if (i === 2)
          s +=
            electricPoint(56, cy, -1) +
            arrow(cx, cy, cx - 47, cy, blue, 2.8) +
            label(151, 110, 'Eᴅ', blue) +
            tag(64, 127, '负电荷', blue) +
            tag(304, 143, '|q| = 4Δq', ink)
        else
          s += dot(56, cy, 3, gray) + tag(66, 126, '完整环场为零', teal) + label(305, 120, '大小 E₁', brick)
      }
      return s + dot(cx, cy, 3, ink)
    },
    [
      [
        '补全圆环',
        '把取走的两段看作在完整环上各叠加 $-\\Delta q$，其中 $\\Delta q=Q\\Delta L/(2\\pi R)$。两个等长场矢量夹角为 120°，合场向右、大小等于单个场强。',
      ],
      [
        '补偿合场',
        'D 在左侧，需加负电荷使场向左。距离加倍，电荷量大小要乘 4。由 $k|q|/(2R)^2=k\\Delta q/R^2$ 得 $q=-2Q\\Delta L/(\\pi R)$。',
      ],
    ]
  )
  examFigure(
    'P2023-北京-8',
    '中垂线上的负电荷从 E 点静止释放，EO 和 OF 相等',
    (i) => {
      const Y = 95,
        lo = 27,
        hi = 163,
        X = 132
      let s =
        dash(26, Y, 238, Y) +
        dash(X, 12, X, 180) +
        electricPoint(39, Y) +
        electricPoint(225, Y) +
        label(39, 123, 'M') +
        label(225, 123, 'N') +
        label(112, 30, 'E') +
        label(112, 168, 'F') +
        label(117, Y + 16, 'O') +
        dot(X, Y, 2.6, ink) +
        dot(X, lo, 3, ink) +
        dot(X, hi, 3, ink) +
        rep(2, (j) => l(127, 61 + j * 68, 137, 61 + j * 68, gray, 1.4))
      if (!i)
        return (
          s +
          electricPoint(X, lo, -1) +
          t(291, 53, '由静止释放', brick) +
          t(291, 91, 'EO = OF') +
          sub(291, 127, '比较两段用时')
        )
      if (i === 1)
        return (
          s +
          dash(39, Y, X, lo) +
          dash(225, Y, X, lo) +
          arrow(X, lo, 85.5, 61, blue, 2.2) +
          arrow(X, lo, 178.5, 61, blue, 2.2) +
          arrow(X, lo, X, 93, brick, 2.5) +
          electricPoint(X, lo, -1) +
          label(152, 81, 'F合', brick) +
          tag(293, 49, '向 O 加速', brick) +
          t(293, 91, '到 O 时') +
          t(293, 116, '合力为零', blue)
        )
      return (
        s +
        rep(2, (j) => {
          const y = 51 + j * 88
          return arrow(X, y, X, y + 34, blue) + electricPoint(X, y, -1, 8) + label(150, y + 23, 'v', blue)
        }) +
        t(291, 53, '对称位置', ink) +
        t(291, 79, '速率相同', teal) +
        tag(291, 140, 't₁ = t₂', teal)
      )
    },
    [
      ['合力方向', 'E 处受到两侧正电荷的吸引，横向分量相消。O 点两力正好相消，此时速率最大。加速度在变化。'],
      [
        '对称计时',
        '关于 O 对称的两点电势能相同，速率相同。把 EO 上的小段和 OF 上的镜像小段一一配对，对应路程和速率都相等，总时间也相等。',
      ],
    ],
    198
  )
  examFigure(
    'P2024-北京-11',
    '等量异号电荷保持位置不变，比较电荷量加倍前后的场强',
    (i) => {
      const X = 114,
        Y = 93
      let fig =
        dash(33, Y, 327, Y) +
        electricPoint(33, Y) +
        electricPoint(327, Y, -1) +
        label(33, 120, 'M') +
        label(327, 120, 'N') +
        label(33, 71, i === 2 ? '+2q' : '+q', brick) +
        label(327, 71, i === 2 ? '−2q' : '−q', blue) +
        label(X, 116, 'P') +
        label(246, 116, 'Q') +
        dot(X, Y, 3.3, ink) +
        dot(246, Y, 3.3, ink)
      if (!i) return fig + t(180, 31, 'MP = QN', teal) + t(180, 158, '两端电荷量的大小都变为原来的 2 倍')
      const k = i === 1 ? 1 : 2,
        d = 69 * k,
        e = d * (81 / 213) ** 2
      return (
        fig +
        dash(X, 27, X, 149) +
        vec(X, 37, X + d, 37, 'E₊', 91, 42, brick) +
        vec(X, 65, X + e, 65, 'E₋', 91, 70, blue) +
        vec(X, 143, X + d + e, 143, 'E合', 89, 148, teal) +
        label(195, 174, i === 1 ? 'P 点两场同向' : '每一项都加倍', teal)
      )
    },
    [
      [
        '先定方向',
        '正电荷在 P 产生的场指向右，负电荷在 P 的场也指向右。把矢量平移到图中上下两行，能看出两者同向相加。',
      ],
      ['再看倍数', '到两端的距离没有改变。由 $E=k|q|/r^2$，两项场强都乘 2，合场强也乘 2。'],
    ],
    190
  )
  examFigure(
    'P2025-江苏-13',
    '带正电的两粒子以相反的竖直分速度射入向下的匀强电场',
    (i) => {
      const x = 49,
        y = 71,
        dx = 165,
        dy = 34,
        at = (k, z) => [x + dx * z, y + dy * (z * z + 2 * k * z)]
      let fig =
        rep(5, (j) => arrow(19 + j * 76, 18, 19 + j * 76, 188, light, 1.65, 8)) +
        label(20, 30, 'E', teal) +
        dash(40, y, x + dx + 8, y) +
        dot(x, y, 3, ink) +
        label(33, 76, 'O')
      for (const k of [-1, 1]) {
        const color = k > 0 ? brick : blue
        fig +=
          curve((z) => at(k, z), 0, 1, color, 1.9, 48, '5 4') +
          arrow(x, y, x + 59, y + (2 * dy * k * 59) / dx, color, 2.35) +
          label(103, y + 34 * k + 4, 'v₀', color) +
          label(203, at(k, 1)[1] - 10, k > 0 ? 'b' : 'a', color) +
          electricPoint(...at(k, 1), 1, 6)
      }
      if (i === 0)
        return (
          fig +
          braceGap() +
          t(287, 36, '同速率', ink) +
          t(287, 58, '夹角 ±θ', teal) +
          arc(x, y, 36, -22.4, 22.4, teal, 1.5) +
          label(x + 50, y - 5, 'θ', teal, 12) +
          label(x + 50, y + 14, 'θ', teal, 12)
        )
      if (i === 1)
        return (
          fig +
          arrow(x, y, x, y - 24, blue) +
          dash(x, y - 24, x + 59, y - 24) +
          vec(214, 37, 256, 37, 'vₓ', 277, 42, blue) +
          label(276, 77, 'vᵧ = 0', blue) +
          vec(214, 48, 214, 85, 'a', 230, 82, teal) +
          label(272, 126, 'a = qE/m', teal)
        )
      return (
        fig +
        braceGap() +
        arrow(275, 77, 275, 133, plum) +
        label(267, 25, '同一水平位移', ink) +
        label(312, 86, 'Δa = 0', teal) +
        label(312, 126, '相对匀速', plum) +
        label(91, 173, '以 a 为参考', plum, 13)
      )
      function braceGap() {
        return dim(240, 37, 240, 173, edge) + label(254, 111, 'H', ink)
      }
    },
    [
      [
        '顶点条件',
        '两粒子加速度均向下，大小 $a=qE/m$。上行粒子的竖直分速度减为零时到达最高点，$t=mv_0\\sin\\theta/(qE)$。',
      ],
      [
        '改看相对运动',
        '水平速度相同，竖直加速度相同。两粒子间的竖直速度差始终是 $2v_0\\sin\\theta$，故间距 $H=2v_0t\\sin\\theta$。',
      ],
    ],
    200
  )
})()
