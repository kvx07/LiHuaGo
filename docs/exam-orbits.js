'use strict'
;(() => {
  const {
    ink,
    white,
    teal,
    brick,
    sun,
    rep,
    o,
    ellipse,
    r,
    dot,
    t,
    label,
    tag,
    dash,
    arrow,
    brace,
    curve,
    panel,
    caption,
  } = islandInk

  const { sky, globe, orbiter } = inkSky
  const cold = '#97d0e6',
    pale = '#adf5d6'
  examFigure(
    'P2025-北京-7',
    '嫦娥六号由环月圆轨道转入椭圆轨道，A 为近月点，B 为远月点',
    (i) => {
      const X = 181,
        Y = 111,
        a = 131,
        c = 91,
        b = Math.sqrt(a * a - c * c),
        r = a - c,
        m = X - c
      const pos = (theta) => [X + a * Math.cos(theta), Y + b * Math.sin(theta)]
      const text = (x, y, s, h = white) => t(x, y, s, h, 14, 'middle', 600)
      const theta = 1.52 * Math.PI,
        A = pos(Math.PI),
        B = pos(0),
        P = pos(theta)
      let base =
        sky(360, 222) +
        ellipse(X, Y, a, b, 'none', cold) +
        o(m, Y, r, 'none', pale, 1.5) +
        globe(m, Y, 28, true) +
        text(105, 174, '月球', white) +
        dot(...A, 3.7, sun) +
        dot(...B, 3.7, sun) +
        text(24, 94, 'A', sun) +
        text(333, 94, 'B', sun)
      if (!i)
        return (
          base +
          orbiter(...A, 0.78) +
          text(147, 99, '1', pale) +
          text(283, 77, '2', cold) +
          text(212, 133, '从 A 到 B') +
          text(212, 157, '动能怎样变化？', pale)
        )
      if (i === 1)
        return (
          base +
          curve(pos, Math.PI, theta, sun, 2.4) +
          arrow(...P, P[0] - 50, P[1] + 48, sun, 2.3) +
          dash(P[0] - 50, P[1] + 48, m, Y, sun) +
          arrow(...P, P[0] + 70, P[1] + 3.16, pale, 2.3) +
          orbiter(...P, 0.66, 93) +
          text(158, 82, '引力', sun) +
          text(248, 47, 'v', pale) +
          text(205, 124, '速度有向外分量') +
          text(205, 152, '引力做负功', sun)
        )
      return (
        base +
        dash(m, Y, ...B, white) +
        dot(m, Y, 2.8, ink) +
        orbiter(311, Y, 0.75, 180) +
        text(179, 72, '距离增大', white) +
        text(208, 141, '势能增加', pale) +
        text(208, 166, '动能减小', sun)
      )
    },
    [
      [
        '看做功方向',
        '离开 A 以后，探测器的速度有沿月心半径向外的分量。月球引力指向月心，对从 A 到 B 的运动做负功。',
      ],
      [
        '沿同一轨道比较',
        '在轨道 2 上只受万有引力，机械能不变。从 A 到 B，$r$ 增大，$-GMm/r$ 增大，动能逐渐减小。变轨点的两侧需要另比。',
      ],
    ],
    222
  )
  examFigure(
    'P2025-山东-6',
    '质量比为五比一的两舱绕行星做圆周运动，在 P 点沿运动方向弹射返回舱',
    (i) => {
      if (!i)
        return (
          sky(360, 206) +
          o(123, 105, 82, 'none', cold, 1.6) +
          dash(41, 105, 123, 105, cold) +
          globe(123, 105, 30) +
          orbiter(41, 105, 0.89, 22) +
          dot(41, 105, 2, white) +
          arrow(41, 83, 41, 37, sun, 2.6) +
          t(23, 84, 'P', sun) +
          t(26, 57, 'u', pale) +
          t(79, 96, 'r', cold) +
          t(123, 151, 'M', white) +
          t(273, 54, '轨道舱 5m', pale) +
          t(273, 84, '返回舱 m', pale) +
          t(275, 126, '沿切线向前弹出', white) +
          t(274, 154, '速度为 2u', sun)
        )
      if (i === 1)
        return (
          sky(360, 206) +
          tag(180, 25, '沿瞬时切线取正向 →', teal) +
          orbiter(80, 74, 0.94, 90) +
          arrow(103, 74, 178, 74, pale, 2.6) +
          t(142, 65, 'u', pale) +
          t(35, 79, '合体', white) +
          t(257, 80, '总动量 6mu', white) +
          dash(18, 104, 342, 104, cold) +
          t(35, 147, '分离', white) +
          orbiter(80, 143, 0.94, 90) +
          arrow(103, 143, 163, 143, pale, 2.6) +
          t(133, 135, 'v', pale) +
          panel(169, 135, 14, 16, 'clay') +
          arrow(187, 143, 337, 143, sun, 2.6) +
          t(261, 133, '2u', sun) +
          t(79, 185, '5m', pale) +
          t(176, 185, 'm', sun)
        )
      return (
        caption(180, 22, '分离前后的切向动量') +
        label(44, 76, '分离前') +
        label(44, 134, '分离后') +
        rep(
          6,
          (j) =>
            panel(82 + 41 * j, 53, 39, 34, 'slate') + panel(82 + 41 * j, 111, 39, 34, j < 4 ? 'jade' : 'clay')
        ) +
        t(203, 45, '6mu', ink) +
        brace(82, 155, 244, '5mv = 4mu', teal) +
        brace(247, 155, 326, '2mu', brick)
      )
    },
    [
      [
        '先看切线',
        '圆轨道速率 $u=\\sqrt{GM/r}$。分离时间极短，沿切线的外力冲量可忽略。两舱的速度都以行星为参考。',
      ],
      [
        '再分配动量',
        '分离前的 $6mu$ 中，向前弹出的返回舱带走 $2mu$，剩下 $4mu$ 归质量 $5m$ 的轨道舱。所以 $v=4u/5$。',
      ],
    ],
    206
  )
})()
