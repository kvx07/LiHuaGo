'use strict'
;(() => {
  const {
    ink,
    gray,
    ivory,
    white,
    teal,
    ice,
    blue,
    brick,
    orange,
    peach,
    rep,
    p,
    l,
    r,
    dot,
    t,
    label,
    tag,
    dash,
    arrow,
    vec,
    dim,
    brace,
    axis,
    curve,
    xy,
    arc,
    panel,
    split,
  } = islandInk

  const crosses = (x, y, dx, dy, n, m, rad = 3, c = '#619693') =>
    rep(n * m, (j) => {
      const X = x + (j % n) * dx,
        Y = y + Math.floor(j / n) * dy
      return l(X - rad, Y - rad, X + rad, Y + rad, c, 1.4) + l(X + rad, Y - rad, X - rad, Y + rad, c, 1.4)
    })
  const track = (x, y, u) =>
    l(x, y, u, y, ink, 6) + l(x, y, u, y, '#67909a', 3.6) + l(x, y - 1, u, y - 1, '#c7ebe6', 1.15)
  examFigure(
    'P2026-北京-17',
    '水平 U 形导轨上的导体棒 ab 向右运动。俯视，磁场竖直向下',
    (i) => {
      const rod = 208
      let base =
        r(58, 42, 262, 100, ice) +
        crosses(80, 57, 30, 23, 8, 4) +
        l(58, 42, 58, 142, ink, 3.6) +
        panel(50, 68, 16, 48, 'clay') +
        rep(4, (j) => r(52, 78 + j * 9, 12, 2, ivory)) +
        track(58, 42, 320) +
        track(58, 142, 320) +
        panel(rod - 6, 34, 12, 116, 'ochre') +
        label(58, 27, 'R', brick) +
        label(rod, 28, 'b') +
        label(rod, 170, 'a') +
        dim(29, 42, 29, 142, gray) +
        label(18, 96, 'L') +
        tag(123, 27, '×  B 向里', teal, 13) +
        vec(rod + 11, 91, 303, 91, i === 2 ? 'v' : 'v₀', 268, 80, blue)
      if (!i) return base + t(110, 174, '俯视 · 接触良好', gray, 13)
      if (i === 1)
        return (
          base +
          arrow(rod, 128, rod, 53, brick, 3.1) +
          arrow(174, 42, 98, 42, brick, 2.8) +
          arrow(97, 142, 174, 142, brick, 2.8) +
          arrow(58, 73, 58, 110, white, 2.5) +
          label(191, 99, 'I', brick) +
          label(111, 174, 'a → b', brick)
        )
      return (
        base +
        arrow(rod, 130, rod, 54, brick, 2.5) +
        vec(rod - 11, 92, 109, 92, 'F安', 155, 82, brick) +
        rep(3, (j) => p(`M${46 - j * 6} 75q-5 5 0 10t0 10t0 10`, orange, 1.5)) +
        label(109, 174, '动能 → 热量', brick)
      )
    },
    [
      [
        '判断电流',
        '俯视时磁场向纸内。正电荷随棒向右，受磁场力向上，棒内电流从 a 到 b。切割电动势 $BLv_0$，故 $I_0=BLv_0/R$。',
      ],
      [
        '追踪能量',
        '安培力向左，初始加速度大小为 $BI_0L/m$，随速度减小而减小。全程摩擦不计，只有 R 发热，所以 $Q=mv_0^2/2$。',
      ],
    ],
    190
  )
  examFigure(
    'P2023-北京-9',
    '边长 L 的正方形导线框在光滑水平面上完全穿过向下的匀强磁场',
    (i) => {
      const x1 = 87,
        x2 = 273,
        Y = 61,
        w = 56
      const loop = (x, c, dimmed = false) =>
        p(`M${x} ${Y}h${w}v${w}h-${w}Z`, c, dimmed ? 1.9 : 3.3, 'none', dimmed ? '5 4' : 'none') +
        (dimmed ? '' : p(`M${x + 1} ${Y + 1}h${w - 2}v${w - 2}`, peach, 1.2))
      const base =
        r(x1, 16, x2 - x1, 139, ice) +
        dash(x1, 12, x1, 157, blue) +
        dash(x2, 12, x2, 157, blue) +
        crosses(103, 33, 31, 27, 6, 5)
      if (!i)
        return (
          base +
          loop(16, brick) +
          loop(289, blue, true) +
          arrow(34, 43, 88, 43, teal) +
          brace(16, 132, 72, 'L') +
          tag(178, 92, 'B 向里', teal) +
          t(180, 177, '进入 → 完全在场内 → 穿出')
        )
      if (i === 1)
        return (
          base +
          loop(15, gray, true) +
          r(152, Y, w, w, '#ffdea6') +
          crosses(165, 75, 30, 27, 2, 2, 3, brick) +
          loop(152, brick) +
          loop(289, gray, true) +
          label(44, 146, 'Φ = 0', ink) +
          label(180, 145, 'Φ = BL²', brick) +
          label(316, 146, 'Φ = 0', ink) +
          arrow(55, 42, 136, 42, teal) +
          arrow(220, 42, 301, 42, teal) +
          tag(180, 180, '两次变化量等大', teal)
        )
      return (
        base +
        loop(59, brick) +
        loop(245, brick) +
        arrow(105, 61, 72, 61, blue, 2.5) +
        arrow(257, 61, 289, 61, blue, 2.5) +
        arrow(60, 43, 135, 43, brick) +
        arrow(257, 43, 299, 43, brick) +
        label(87, 142, '进入快', brick) +
        label(273, 142, '穿出慢', brick) +
        tag(180, 177, '电荷量相等，发热不同', teal)
      )
    },
    [
      [
        '看磁通量',
        '线框完全进入前，磁通量从 0 变到 $BL^2$。穿出时再从 $BL^2$ 回到 0。两次变化方向相反，大小相同。',
      ],
      [
        '区分电荷与热量',
        '蓝箭头是电流，橙箭头是速度。两次通过截面的电荷量均为 $|\\Delta\\Phi|/R$。安培力阻碍运动，进入阶段更快。热量要累加 $I^2R\\Delta t$，仅凭电荷量相等推不出热量相等。',
      ],
    ],
    194
  )
  examFigure(
    'P2024-山东-8',
    '正方形线圈绕 y 轴转动，比较改变磁场区域前后的电动势',
    (i) => {
      const center = 80,
        z = 52,
        x = 178,
        y = 95,
        u = 328
      const signal = (t) => [x + (u - x) * t, y - 54 * Math.sin(2 * Math.PI * t)]
      const chart =
        axis(x, y, u + 2, 22, 't', 'e', 163) +
        curve(signal, 0, 1, gray, 1.5, 100, '4 3') +
        label(x - 10, 55, 'E', gray, 13) +
        [1 / 6, 2 / 3].map((start) => curve(signal, start, start + 1 / 6, brick, 3.1)).join('') +
        [
          [0, 1 / 6],
          [1 / 3, 2 / 3],
          [5 / 6, 1],
        ]
          .map(([a, b]) => l(signal(a)[0], y, signal(b)[0], y, brick, 3.2))
          .join('') +
        label(328, 115, 'T') +
        label(253, 180, '实线为改变后', brick, 13)
      if (i === 1)
        return (
          axis(60, 98, 322, 22, 't', 'e', 173) +
          curve((t) => [60 + t * 250, 98 - 66 * Math.sin(2 * Math.PI * t)], 0, 1, gray, 1.7, 100, '4 3') +
          curve((t) => [60 + t * 250, 98 - 66 * Math.sin(2 * Math.PI * t)], 1 / 6, 1 / 3, brick, 3) +
          curve((t) => [60 + t * 250, 98 - 66 * Math.sin(2 * Math.PI * t)], 2 / 3, 5 / 6, brick, 3) +
          dash(60, 40.84, 101.67, 40.84, blue) +
          dash(101.67, 40.84, 101.67, 98, blue) +
          dot(101.67, 40.84, 4, blue) +
          label(29, 49, '√3 E/2', blue, 13) +
          label(101.67, 119, 'T/6', blue) +
          label(292, 119, 'T') +
          tag(220, 35, '首次出现电动势', teal) +
          label(154, 165, '转角 π/3', teal)
        )
      const w = i ? z / 2 : z
      const model =
        r(center - w, y - z, w * 2, z * 2, ice) +
        crosses(center - w + 13, y - z + 13, 26, 26, i ? 2 : 4, 4) +
        p(`M${center - w} ${y - z}h${2 * w}v${2 * z}h-${2 * w}Z`, teal, 2.2) +
        axis(center, y, 141, 22, 'x', 'y', 158, 16) +
        brace(center - w, 159, center + w, i ? 'd' : '2d', teal) +
        tag(108, 23, i ? '投影' : '原磁区', teal, 12.5)
      if (!i) return model + chart
      const O = [249, 106],
        v = xy(...O, 74, -60),
        L = xy(...O, 74, 120)
      return (
        model +
        split(162) +
        l(174, 106, 332, 106, gray, 1.5) +
        r(212, 100, 74, 12, ice) +
        l(...L, ...v, brick, 2.7) +
        dash(...v, 286, 106, blue) +
        dash(...L, 212, 106, blue) +
        label(249, 23, '沿转轴俯视', teal) +
        label(253, 64, 'd', brick) +
        arc(...O, 25, -60, 0, blue) +
        label(310, 88, '60°', blue, 13) +
        brace(212, 118, 286, 'd', teal, 18) +
        label(251, 183, '2d cos 60° = d', teal, 13)
      )
    },
    [
      [
        '定位间断点',
        '虚线给出原来的 $e=E\\sin\\omega t$。实线从零突变为 $\\sqrt3 E/2$ 时，波形仍在上升，第一次切割对应 $\\omega t=\\pi/3$。',
      ],
      [
        '投影找边界',
        '两条有效边相距 $2d$。转到 60° 时才进入磁场，水平投影宽度为 $2d\\cos60^\\circ=d$，边界在 $x=\\pm d/2$。',
      ],
    ],
    198
  )
})()
