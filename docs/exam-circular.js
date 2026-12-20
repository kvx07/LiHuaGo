'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    white,
    teal,
    blue,
    brick,
    peach,
    plum,
    rep,
    p,
    l,
    o,
    ellipse,
    g,
    f,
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
    curve,
    xy,
    arc,
    ball,
    panel,
    shelf,
    split,
  } = islandInk
  const { coast, rail, crate, spring } = inkMachines

  const pivot = (x, y) => shelf(x - 23, y - 9, x + 23, 8, 'slate') + o(x, y, 4, peach, ink, 1.6)
  examFigure(
    'P2023-北京-17',
    '摆球 A 从右侧静止释放，与等质量的静止球 B 正碰后粘在一起',
    (i) => {
      if (i === 2)
        return rep(2, (j) => {
          const y = 86 + j * 85
          return (
            label(42, y - 8, j ? '碰后' : '碰前', teal) +
            shelf(82, y, 328, 8, 'slate') +
            ball(173, y - 12, 12, 'azure') +
            ball(j ? 197 : 257, y - 12, 12, 'clay') +
            vec(j ? 179 : 241, y - 37, j ? 127 : 137, y - 37, j ? 'v/2' : 'v', 181, y - 45, brick) +
            (!j ? label(133, y - 7, '静止', blue, 13) : label(275, y - 7, '粘在一起', ink, 13))
          )
        })
      const X = 139,
        Y = 24,
        L = 128,
        a = 42,
        A = xy(X, Y, L, a)
      const fig =
        shelf(46, 162, 316, 10, 'sand') +
        dash(X, Y, X, Y + L) +
        arc(X, Y, L, a, 90, gray, 1.4, '4 3') +
        l(X, Y, ...A, edge, 1.9) +
        label(201, 58, 'L') +
        pivot(X, Y) +
        label(117, 41, 'O') +
        ball(...A, 10, 'clay') +
        label(257, 111, 'A', brick) +
        label(115, i ? 172 : 156, 'B', blue)
      if (!i)
        return (
          fig +
          ball(X, Y + L, 10, 'azure') +
          dim(289, A[1], 289, 162) +
          dash(A[0] + 11, A[1], 289, A[1]) +
          label(305, 142, 'H') +
          t(71, 84, '质量相等') +
          sub(75, 107, 'B 静止')
        )
      return (
        fig +
        vec(X, 151, X, 72, 'F', 123, 78, teal) +
        vec(X, 152, X, 191, 'mg', 164, 190, brick) +
        vec(X, 152, 64, 152, 'v', 75, 141, blue) +
        ball(X, 152, 9, 'clay') +
        label(69, 49, '碰前一瞬', teal) +
        label(267, 55, 'F − mg', teal) +
        label(267, 78, '= mv²/L', teal)
      )
    },
    [
      ['摆下过程', '忽略球的尺寸，用能量守恒得 $mgH=mv^2/2$。到最低点，向心加速度向上，因此 $F-mg=mv^2/L$。'],
      [
        '碰撞过程',
        '仅看碰撞的短时间，水平方向动量守恒。两球粘住后 $mv=2mu$，$u=v/2$。损失的动能为 $mv^2/2-2mu^2/2=mv^2/4$。',
      ],
    ],
    204
  )
  examFigure(
    'P2023-广东-8',
    '20 kg 货物沿四分之一圆弧由 P 滑到 Q，圆弧高度为 4 m',
    (i) => {
      if (i === 1) {
        const start = 68,
          unit = 0.31
        return (
          t(181, 26, '从 P 到 Q 的能量去向', ink) +
          label(34, 65, '重力功', ink, 13) +
          panel(start, 47, 800 * unit, 22, 'azure') +
          t(192, 63, '800 J', white, 14, 'middle', 650) +
          label(34, 119, '分配', ink, 13) +
          panel(start, 101, 360 * unit, 22, 'jade') +
          panel(start + 360 * unit, 101, 440 * unit, 22, 'clay') +
          tag(123, 150, '动能增加', teal) +
          tag(246, 150, '克服阻力', brick) +
          dash(start + 360 * unit, 69, start + 360 * unit, 95) +
          t(123, 174, '360 J', teal) +
          t(246, 174, '440 J', brick)
        )
      }
      const X = 169,
        Y = 35,
        R = 121,
        A = [X - R, Y],
        B = [X, Y + R]
      const slide =
        coast(164) +
        arc(X, Y, R + 4, 90, 180, edge, 8) +
        arc(X, Y, R + 2, 90, 180, light, 3) +
        g(...A, panel(-5, -6, 10, 8, 'slate')) +
        rail(169, 156, 215, 8) +
        dash(...A, X, Y) +
        dash(X, Y, ...B) +
        dot(X, Y, 3, ink) +
        label(183, 31, 'O') +
        label(39, 24, 'P') +
        label(149, 180, 'Q') +
        dim(21, Y, 21, 156, gray) +
        label(20, 100, 'h')
      if (!i)
        return (
          slide +
          g(...xy(X, Y, R, 137), crate(0, 0, 30, 22), 43) +
          label(235, 53, 'h = 4 m', ink) +
          label(250, 84, 'm = 20 kg', ink) +
          vec(176, 144, 280, 144, '6 m/s', 265, 135, teal)
        )
      return (
        slide +
        vec(X, 150, X, 74, 'N', 153, 77, teal) +
        vec(X, 150, X, 190, 'mg', 194, 190, brick) +
        ball(X, 150, 6) +
        t(258, 65, '向心方向向上', teal) +
        label(265, 94, 'N − mg', teal) +
        label(265, 117, '= mv²/h', teal)
      )
    },
    [
      [
        '动能定理',
        '重力做功 $mgh=800\\,\\mathrm J$，动能增加 $mv^2/2=360\\,\\mathrm J$，差值 440 J 用来克服阻力。阻力本身做负功。',
      ],
      [
        '底端受力',
        '圆弧半径就是高度 $h$。在 Q 点沿半径列 $N-mg=mv^2/h=180\\,\\mathrm N$。支持力为 380 N，货物对轨道的压力也为 380 N，方向相反。',
      ],
    ],
    204
  )
  examFigure(
    'P2024-北京-7',
    '弹簧推动物体进入光滑半圆轨道，恰能到达最高点 C',
    (i) => {
      const X = 211,
        Y = 95,
        R = 65
      let body =
        r(16, 160, 195, 7, edge) +
        r(16, 161, 195, 2, light) +
        arc(X, Y, 69, -90, 90, edge, 8) +
        arc(X, Y, 67, -90, 90, light, 2.5) +
        panel(17, 115, 10, 45, 'slate') +
        spring(27, 146, i ? 146 : 84, 8, i ? 10 : 8) +
        dash(X, Y - R, X, Y + R) +
        label(225, 181, 'B') +
        label(230, 23, 'C') +
        dot(X, Y, 3.2, ink) +
        label(X + 15, Y + 5, 'O') +
        dot(X, 160, 3, ink)
      if (!i)
        return (
          body +
          crate(99, 160, 30, 28, 'sand') +
          label(98, 182, 'A') +
          label(94, 51, '弹簧压缩后释放', ink) +
          arrow(122, 144, 178, 144, teal) +
          label(195, 130, 'R', teal)
        )
      if (i === 1)
        return (
          body +
          vec(X, 37, 140, 37, 'v', 147, 27, blue) +
          vec(X, 37, X, 88, 'mg', 192, 78, brick) +
          ball(X, 37, 7) +
          label(76, 57, '临界接触', teal) +
          label(76, 82, 'N = 0', teal)
        )
      return (
        body +
        vec(X, 37, 154, 37, 'v', 158, 24, blue) +
        ball(X, 37, 7) +
        label(87, 67, 'v²/R = g', teal) +
        label(87, 94, 'v = √(gR)', blue) +
        dim(309, 30, 309, 160, edge) +
        label(329, 100, '2R')
      )
    },
    [
      [
        '最高点受力',
        '物体沿轨道内侧运动。在 C 点向下是向心方向，$mg+N=mv_C^2/R$。恰好不断开接触，支持力达到下限 0。',
      ],
      [
        '检查临界速度',
        '此时 $a_C=v_C^2/R=g$，速度仍为 $\\sqrt{gR}$。初始弹性势能还要承担上升 $2R$ 增加的重力势能。',
      ],
    ],
    196
  )
  examFigure(
    'P2025-广东-8',
    '小球在冰坑内沿水平圆运动，过球心的竖直截面中切线倾角为 45°',
    (i) => {
      const x = 95,
        y = 102
      const pit =
        curve((u) => [180 + u, y + (85 * 85 - u * u) / 170], -132, 132, blue, 2.6, 90) +
        curve((u) => [180 + u, y + 4 + (85 * 85 - u * u) / 170], -132, 132, '#8acede', 4, 85) +
        l(12, 42, 48, 42, blue, 2.6) +
        l(312, 42, 348, 42, blue, 2.6)
      let content =
        pit +
        dash(24, y, x, y) +
        l(46, 53, 121, 128, edge, 1.5) +
        arc(x, y, 32, 180, 225, brick, 1.6) +
        label(43, 88, '45°', brick)
      if (!i)
        return (
          content +
          ellipse(180, y, 85, 21, 'none', teal) +
          dot(180, y, 3, ink) +
          l(x, y, 180, y, ink, 1.45) +
          label(137, 95, 'R') +
          label(187, 118, 'O') +
          arrow(156, 81, 199, 81, teal) +
          arrow(199, 123, 156, 123, teal) +
          ball(x, y, 7, 'clay') +
          tag(180, 29, '水平圆 · 半径 0.4 m', teal) +
          t(180, 177, '光滑冰面　m = 0.1 kg')
        )
      content += vec(x, y, 154, 43, 'N', 162, 36, teal) + vec(x, y, x, 161, 'mg', 116, 161, brick)
      if (i === 1)
        return (
          content + ball(x, y, 7, 'clay') + label(227, 62, '只受两个力') + label(227, 88, '合力水平', teal)
        )
      return (
        content +
        dash(154, 43, x, 43, teal) +
        dash(154, 43, 154, y, teal) +
        arrow(x, y, x, 43, blue, 2.25) +
        arrow(x, y, 154, y, plum, 2.25) +
        ball(x, y, 7, 'clay') +
        label(77, 42, 'Nᵧ', blue) +
        label(141, 120, 'Nₓ', plum) +
        t(227, 60, 'Nᵧ = mg', blue) +
        t(228, 87, 'Nₓ = ma', plum) +
        tag(244, 166, 'a = g tan 45°', teal)
      )
    },
    [
      ['竖直截面', '取过轨道圆心和球心的竖直平面。支持力垂直于切面，重力竖直向下，合力必须指向水平圆心。'],
      [
        '分解支持力',
        '竖直方向 $N\\cos45^\\circ=mg$，水平有 $N\\sin45^\\circ=ma$。相除得 $a=g=10\\,\\mathrm{m/s^2}$，再算 $\\omega=\\sqrt{a/R}=5\\,\\mathrm{rad/s}$。',
      ],
    ],
    194
  )
  examFigure(
    'P2026-江苏-11',
    '小球沿圆内接正方形运动，比较碰壁冲量与动量',
    (i) => {
      const X = 102,
        Y = 99,
        a = 40,
        R = a * Math.SQRT2
      let scene =
        o(X, Y, R, '#e2f3f0', teal, 2) +
        dot(X, Y, 2.6, ink) +
        p('M22 99L102 19L182 99L102 179Z', gray, 1.4, 'none', '4 3') +
        p('M62 59H142V139H62Z', edge, 1.6, 'none', '4 3') +
        label(46, 53, 'a') +
        label(160, 53, 'b') +
        label(160, 153, 'c') +
        label(46, 153, 'd') +
        label(11, 104, 'e') +
        label(119, 23, 'f') +
        label(193, 104, 'g') +
        label(119, 188, 'h') +
        arrow(64, 59, 129, 59, brick, 2.25) +
        ball(142, 59, 6, 'clay')
      if (!i)
        return (
          scene +
          t(270, 53, '沿 a → b → c', teal) +
          t(270, 90, '弹性碰撞') +
          t(270, 117, '碰前后等速率') +
          tag(275, 153, '|I| / |p| = ?', brick)
        )
      if (i === 1)
        return (
          scene +
          arrow(142, 67, 142, 130, blue, 2.4) +
          vec(142, 59, 107, 94, 'I', 107, 80, teal) +
          vec(229, 66, 314, 66, 'p前', 269, 54, brick) +
          vec(229, 66, 229, 151, 'p后', 228, 170, blue) +
          vec(314, 66, 229, 151, 'Δp', 286, 127, teal) +
          p('M241 66V78H229', edge, 1.5) +
          label(271, 26, '尾端对齐', ink)
        )
      return (
        scene +
        l(62, 59, 142, 59, brick, 2.8) +
        l(142, 59, 102, 19, blue, 3) +
        l(102, 99, 142, 59, blue, 2.4) +
        g(142, 59, p('M-9 0V9H0', blue, 1.4), 45) +
        t(274, 56, 'ab = √2 R', brick) +
        t(274, 86, 'bf = R', blue) +
        label(274, 126, '|I| = √2 p', teal) +
        tag(274, 162, 'ab / bf', teal)
      )
    },
    [
      [
        '动量作差',
        '在 b 点，入射动量向右，出射动量向下，大小均为 $p$。把尾端对齐，从初动量箭头指向末动量箭头，得到冲量 $\\Delta\\vec p$。',
      ],
      [
        '对照线段',
        '前后动量垂直，故 $|\\vec I|/p=\\sqrt2$。内接正方形边长 $ab=\\sqrt2 R$，外切正方形边长为 $2R$，半边 $bf=R$。',
      ],
    ],
    204
  )
  examFigure(
    'P2026-北京-18',
    '同一绳球分别做单摆和圆锥摆，初始偏角均为 θ',
    (i) => {
      const a = 62,
        L = 122,
        X = 91,
        Y = 26
      const point = (x) => xy(x, Y, L, 180 - a)
      const pend = (x, cone, show = true) => {
        const [u, v] = point(x)
        return (
          (cone
            ? ellipse(x, v, x - u, 12, 'none', teal) + dot(x, v, 2.5, ink)
            : arc(x, Y, L, a, 180 - a, gray, 1.5, '4 4')) +
          dash(x, Y, x, Y + L + 3) +
          l(x, Y, u, v, ink, 2) +
          dash(x, Y, 2 * x - u, v, gray) +
          pivot(x, Y) +
          label(x + 19, Y + 6, 'O') +
          arc(x, Y, 36, 90, 180 - a, brick) +
          label(x - 14, Y + 52, 'θ', brick) +
          label(x - 45, Y + 70, 'l') +
          (show ? ball(u, v, 8, cone ? 'azure' : 'clay') : '') +
          (!cone && show ? bulb(x, Y + L, 6, teal) : '')
        )
      }
      if (!i)
        return (
          pend(X, false) +
          split(180) +
          pend(269, true) +
          label(91, 180, '单摆 · 竖直面内', brick) +
          label(269, 180, '圆锥摆 · 水平圆', teal)
        )
      if (i === 1)
        return (
          pend(X, false, false) +
          dash(...point(X), X, point(X)[1], teal) +
          dim(22, point(X)[1], 22, Y + L, teal, 3) +
          label(12, 148, 'h', teal, 12) +
          vec(X, 148, X, 86, 'F', 104, 90, teal) +
          vec(X, 148, X, 188, 'mg', 117, 190, brick) +
          ball(X, 148, 7, 'clay') +
          label(243, 46, 'h = l (1 − cos θ)', teal) +
          label(243, 78, '最低点　F − mg = mv²/l') +
          label(243, 122, '一整周期　Δp = 0', blue) +
          label(243, 154, 'I绳 与 I重 等大反向', ink, 13)
        )
      const [u, v] = point(114),
        [x, y] = xy(u, v, 75, -62)
      return (
        pend(114, true, false) +
        arrow(u, v, x, y, teal, 2.8) +
        label(x - 12, y - 8, 'F', teal) +
        dash(x, y, u, y, blue) +
        dash(x, y, x, v, blue) +
        arrow(u, v, x, v, blue, 2.5) +
        arrow(u, v, u, y, blue, 2.3) +
        arrow(u, v, u, v + (v - y), brick, 2.2) +
        ball(u, v, 7, 'azure') +
        label(u - 20, 188, 'mg', brick) +
        t(269, 55, 'F cos θ = mg', blue) +
        t(269, 86, 'F sin θ = mω²r', blue) +
        label(269, 123, 'r = l sin θ', ink) +
        tag(269, 161, 'T圆 = T₀ √cos θ', teal)
      )
    },
    [
      [
        '单摆',
        '摆下时 $v^2=2gh$，$F=mg(3-2\\cos\\theta)$。小角度下 $T_0=2\\pi\\sqrt{l/g}$，一整周期动量不变，绳力冲量与重力冲量抵消，大小为 $mgT_0$。',
      ],
      [
        '圆锥摆',
        '圆锥摆球心高度不变。用水平方向的向心力方程除以竖直平衡方程，代入 $r=l\\sin\\theta$，得 $T_{圆}=2\\pi\\sqrt{l\\cos\\theta/g}<T_0$。图中角度为读图放大。',
      ],
    ],
    214
  )
})()
