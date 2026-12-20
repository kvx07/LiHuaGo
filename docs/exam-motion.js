'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    line,
    ivory,
    white,
    teal,
    fog,
    ice,
    blue,
    brick,
    orange,
    peach,
    sun,
    rep,
    p,
    l,
    g,
    f,
    r,
    dot,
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
    axis,
    curve,
    arc,
    hatch,
    ball,
    panel,
    shelf,
  } = islandInk
  const { coast, rail, wheel, crate, belt } = inkMachines

  examFigure(
    'P2024-山东-3',
    '两次释放时木板下端到 A 的距离均为 L，虚线表示长板多出的部分',
    (i) => {
      if (!i) return passageAtA()
      if (i === 1) {
        const X = 72,
          U = 74,
          A = X + U * 3
        return (
          tag(182, 22, '沿斜面展开 · 从静止释放算起', teal) +
          dash(A, 34, A, 165, brick, 1.6) +
          dot(A, 73, 3.7, brick) +
          label(A + 15, 57, 'A', brick) +
          dot(A, 144, 3.7, brick) +
          label(A + 15, 131, 'A', brick) +
          rep(2, (j) => {
            const y = 73 + j * 71,
              w = U * (j + 1),
              a = A - U - w
            return (
              t(32, y - 6, j ? '长板' : '短板', j ? teal : brick) +
              rail(60, y, 334, 6) +
              panel(a, y - 17, w, 17, j ? 'jade' : 'sand') +
              arrow(a, y - 27, A, y - 27, j ? teal : brick, 1.85) +
              label((a + A) / 2, y - 31, j ? '3L' : '2L', j ? teal : brick, 13) +
              dim(A - U, y + 11, A, y + 11, ink) +
              label(A - U / 2, y + 26, 'L', ink, 13) +
              dot(a, y - 9, 3.5, ivory)
            )
          })
        )
      }
      const T = (t) => 32 + 151 * Math.sqrt(t)
      return (
        label(177, 26, '同加速度　t ∝ √s', teal) +
        arrow(21, 133, 326, 133, ink, 1.8) +
        t(337, 138, 't') +
        [0, 1, 2, 3]
          .map(
            (n) =>
              dash(T(n), n === 3 ? 96 : 47, T(n), 135) +
              label(T(n), 154, ['0', 't₀', '√2 t₀', '√3 t₀'][n], ink, 13)
          )
          .join('') +
        l(T(1), 59, T(2), 59, brick, 7) +
        l(T(1), 102, T(3), 102, teal, 7) +
        label(94, 64, '短板通过', brick) +
        label(94, 107, '长板通过', teal) +
        tag(180, 181, '都要减去前端到 A 的时间', teal, 13)
      )
    },
    [
      [
        '标出两端',
        '白点是后端。前端走 $L$ 到达 A，后端分别要走 $2L$ 和 $3L$。木板通过的时间是两端到达时刻之差。',
      ],
      [
        '时间轴做差',
        '设前端到 A 用时 $t_0$。由 $s=at^2/2$，两段通过时间为 $(\\sqrt2-1)t_0$、$(\\sqrt3-1)t_0$。题目要长板比短板，顺序别颠倒。',
      ],
    ],
    198
  )
  examFigure(
    'P2024-北京-10',
    '静止物块轻放到匀速水平传送带上',
    (i) => {
      if (i === 2)
        return (
          grid(44, 26, 280, 120, 28, 24) +
          axis(44, 146, 326, 16) +
          dash(44, 50, 308, 50, blue, 2) +
          l(44, 146, 208, 50, brick, 3) +
          l(208, 50, 307, 50, teal, 3) +
          dot(208, 50, 4.2, ink) +
          dash(208, 50, 208, 146) +
          label(95, 41, '带速 u', blue) +
          label(262, 41, '共同匀速', teal) +
          label(101, 89, '斜率 μg', brick) +
          label(208, 168, 'u/(μg)', ink) +
          label(31, 164, 'O')
        )
      const x = i ? 166 : 88
      return (
        coast(159) +
        shelf(15, 159, 345, 9, 'slate') +
        rep(3, (j) => panel(51 + 110 * j, 137, 12, 22, 'slate')) +
        belt(39, 111, 321, 28) +
        crate(x, 111, 56, 40, 'sand') +
        vec(230, 91, 318, 91, '带速 u', 272, 78, blue) +
        (!i
          ? label(88, 45, 'v₀ = 0', brick) + tag(244, 36, '轻放上去', teal)
          : arrow(x, 56, x - 79, 56, brick) +
            label(112, 42, '相对带向后', brick) +
            vec(x, 105, x + 47, 105, 'f', 209, 93, teal) +
            label(250, 29, '地面参考系', ink))
      )
    },
    [
      [
        '辨相对运动',
        '物块刚放上时速度为零，皮带从下方向右滑过。物块相对皮带向左，因此皮带对物块的滑动摩擦力向右，对物块做正功。',
      ],
      [
        '读共速时刻',
        '滑动时 $f=\\mu mg$、$a=\\mu g$，直到 $v=u$。无其他水平力时此后摩擦力为零。带速越大，斜线升到共速所需时间 $u/(\\mu g)$ 越长。',
      ],
    ]
  )
  examFigure(
    'P2024-广东-10',
    '两个相同的滑块从不同高度同时下滑，在粗糙水平面上弹性碰撞',
    (i) => {
      if (i === 1)
        return (
          t(181, 24, '沿水平方向碰撞 · 两滑块等质量') +
          rep(2, (j) => {
            const y = 87 + 78 * j
            return (
              shelf(75, y, 326, 8, 'slate') +
              label(41, y - 12, j ? '碰后' : '碰前') +
              crate(116, y, 42, 28, 'jade', '乙') +
              crate(229, y, 42, 28, 'sand', '甲') +
              vec(
                116,
                y - 36,
                116 + (j ? 32 : 68),
                y - 36,
                j ? 'u甲' : 'u乙',
                167,
                y - 41,
                j ? brick : teal
              ) +
              vec(229, y - 36, 229 + (j ? 68 : 32), y - 36, j ? 'u乙' : 'u甲', 280, y - 41, j ? teal : brick)
            )
          })
        )
      const a = Math.atan(0.64),
        at = (x) => 152 - (210 - x) * 0.64,
        block = (x, c, key) => g(x, at(x), crate(0, 0, 38, 24, c, key), (a * 180) / Math.PI)
      const outline =
        p('M18 29.12L210 152H344', ink, 2.4) +
        dash(17, 152, 210, 152) +
        hatch(211, 152, 344) +
        label(203, 173, 'O') +
        label(270, 175, '粗糙 μ', brick, 13)
      return (
        coast(152) +
        f('M18 29.12L210 152H18Z', fog) +
        outline +
        dim(62, at(62), 62, 152) +
        label(40, 110, 'H乙', teal) +
        block(62, 'jade', '乙') +
        (!i
          ? dim(143, at(143), 143, 152) +
            label(120, 140, 'H甲', brick) +
            block(143, 'sand', '甲') +
            label(211, 51, '光滑斜面', teal) +
            t(262, 78, '同一时刻释放')
          : arrow(221, 118, 316, 118, teal, 2.7) +
            label(270, 104, '接续乙的速度', teal, 13) +
            arrow(251, 136, 210, 136, brick) +
            label(287, 141, '摩擦', brick) +
            label(227, 33, '沿乙原来的运动追踪', teal) +
            label(237, 62, 'mgH乙 = μmgx', ink))
      )
    },
    [
      [
        '相同质量弹碰',
        '两块在斜坡上加速度都为 $g\\sin\\theta$。乙追上甲时，在碰撞的短时间内用动量和动能守恒，等质量正碰后交换速度。',
      ],
      [
        '接续乙的运动',
        '乙的速度交给甲后，甲在水平面受的摩擦力和乙相同。把碰撞前的乙与碰撞后的甲拼成一段，$mgH_{乙}=\\mu mgx$，所以甲停在 $x=H_{乙}/\\mu$。',
      ],
    ],
    192
  )
  examFigure(
    'P2025-广东-7',
    '水平恒力始终等大反向，M 和 N 从静止相向运动并反弹',
    (i) => {
      if (!i)
        return (
          coast(136) +
          rail(16, 136, 344, 11) +
          ball(64, 121, 15, 'clay') +
          ball(296, 121, 15, 'azure') +
          vec(82, 120, 156, 120, 'F₁', 116, 110, brick) +
          vec(278, 120, 204, 120, 'F₂', 247, 110, blue) +
          label(64, 95, 'M') +
          label(296, 95, 'N') +
          dash(180, 51, 180, 136) +
          tag(180, 30, '光滑面 · 从静止开始', teal) +
          label(180, 173, 't₁ 正碰后各自反向')
        )
      const O = 46,
        X = 194,
        Y = 94
      let body =
        axis(O, Y, 328, 17, 't', 'v', 179) +
        l(O, Y, X, Y - 44, brick, 2.6) +
        l(O, Y, X, Y + 66, blue, 2.6) +
        label(139, 53, 'M', brick) +
        label(138, 156, 'N', blue) +
        dash(X, 24, X, 166) +
        label(X, 184, 't₁') +
        label(35, 112, 'O')
      if (i === 1)
        return (
          body +
          label(263, 35, '系统合外力为零') +
          label(270, 68, '总动量为零', teal) +
          t(273, 124, '两球速度') +
          t(273, 146, '方向相反')
        )
      return (
        body +
        l(X, Y + 22, 268, Y, brick, 2.65) +
        l(X, Y - 33, 268, Y, blue, 2.65) +
        label(216, 133, 'M', brick) +
        label(224, 62, 'N', blue) +
        dot(268, Y, 3.4, ink) +
        label(267, 116, '同时停下', teal, 13) +
        label(254, 26, '一种可能的图像', teal, 13)
      )
    },
    [
      [
        '先看系统',
        '两水平力等大反向，合外力为零。初动量为零，所以任一时刻 $m_Mv_M+m_Nv_N=0$。一球停下时另一球也一定停下。',
      ],
      [
        '检验斜率',
        '每个球碰撞前后所受的水平恒力不变，其图线斜率必须保持。图中给出一种可能情形，两球反弹速率均减半，故再经过 $t_1/2$ 同时停止。',
      ],
    ],
    200
  )
  examFigure(
    'P2026-江苏-4',
    '排球从同一点水平发出，落到对侧端线上的三个点',
    (i) => {
      const colors = [brick, teal, blue]
      if (i === 1)
        return (
          tag(170, 24, '侧视 · 只看竖直运动', teal) +
          l(48, 157, 314, 157, ink, 2) +
          dash(78, 54, 78, 157) +
          dim(56, 54, 56, 157, gray) +
          label(42, 110, 'h') +
          ball(78, 54, 7, 'ochre') +
          label(78, 41, 'P') +
          rep(4, (j) => {
            const y = 54 + 103 * ((j + 1) / 4) ** 2
            return dash(88, y, 139, y) + ball(78, y, 3 + j, 'ochre')
          }) +
          label(233, 84, 'h = gt²/2', teal) +
          label(234, 118, '落地时间相同', teal) +
          sub(179, 181, '相邻标记之间的时间相等')
        )
      const top = i === 2
      const map = (u, v) => (top ? [54 + 12 * u, 150 - 12 * v] : [28 + 12 * u + 8 * v, 164 - 7 * v])
      const line = (u, b, U, B, c = white, width = 1.7) => l(...map(u, b), ...map(U, B), c, width)
      const [X, Y] = map(0, 0),
        ys = [8, 5, 2]
      let s =
        p(`M${map(0, 0)} L${map(0, 9)} L${map(18, 9)} L${map(18, 0)} Z`, teal, 2, '#aedfd2') +
        rep(2, (j) => line(6 + j * 6, 0, 6 + j * 6, 9)) +
        line(9, 0, 9, 9, teal, 2) +
        rep(5, (j) => line(1 + j * 3, 0, 1.4 + j * 3, 0, edge, 0.9))
      if (!top) {
        const [a, b] = map(9, 0),
          [c, d] = map(9, 9)
        s =
          coast(175) +
          s +
          rep(10, (j) => {
            const [xx, yy] = map(9, j)
            return l(xx, yy, xx, yy - 42, gray, 1)
          }) +
          rep(7, (j) => l(a, b - 7 * j, c, d - 7 * j, gray, 1)) +
          l(a, b - 42, c, d - 42, ink, 2.5) +
          dash(X, Y - 80, X, Y) +
          label(28, 64, 'P') +
          ball(X, Y - 80, 7, 'ochre')
      } else s += dot(X, Y, 4, ink) + label(X - 17, Y + 5, 'P′') + tag(181, 23, '俯视 · 比较水平射程', teal)
      for (const [j, z] of ys.entries()) {
        const [x, y] = map(18, z)
        s +=
          (top
            ? line(0, 0, 18, z, colors[j], 2)
            : curve(
                (t) => {
                  const [x, y] = map(18 * t, z * t)
                  return [x, y - 80 * (1 - t * t)]
                },
                0,
                1,
                colors[j],
                2,
                50,
                '4 3'
              )) +
          dot(x, y, 4, colors[j]) +
          label(x + 16, y + 5, 'ABC'[j], colors[j])
      }
      return (
        s +
        (!top
          ? tag(165, 26, '同一点水平击出', teal) +
            l(255, 164, 279, 176, gray, 1.4) +
            label(298, 185, '端线', gray, 13)
          : label(180, 183, 'P′A ＞ P′B ＞ P′C', ink))
      )
    },
    [
      [
        '同一落差',
        '三个方向的初速度都水平，竖直分运动完全相同，$t=\\sqrt{2h/g}$。侧视图的相邻标记间隔时间相等，落差逐渐变大。',
      ],
      [
        '转到俯视图',
        '在地面标出击球点的正下方 P′。同一段时间内，水平位移是各自从 P′ 到落点的直线距离。A 最远，C 最近，故 $v_A>v_B>v_C$。',
      ],
    ],
    201
  )
  examFigure(
    'P2023-山东-15',
    '灭火弹从消防车斜向上发射，击中水平距离 60 m 的高楼',
    (i) => {
      const truck = (x, y) =>
        g(
          x,
          y,
          panel(-22, -21, 81, 15, 'slate') +
            panel(28, -43, 31, 27, 'clay') +
            panel(54, -34, 14, 20, 'clay') +
            r(31, -39, 15, 9, ice) +
            r(49, -39, 6, 9, light) +
            r(57, -26, 8, 5, sun) +
            r(33, -48, 12, 5, edge) +
            r(35, -48, 8, 4, orange) +
            r(-15, -26, 35, 5, teal) +
            [-12, 9, 52].map((a) => wheel(a, -6, 7)).join('') +
            g(-2, -27, panel(-5, -31, 10, 38, 'slate') + r(-4, -30, 6, 3, peach), -37)
        )
      if (i === 2)
        return (
          label(180, 25, '储能电容 → 灭火弹动能') +
          panel(41, 56, 28, 76, 'slate') +
          panel(100, 56, 28, 76, 'slate') +
          rep(
            3,
            (j) =>
              label(55, 77 + j * 22, '+', white, 15, 'middle', edge) +
              label(114, 77 + j * 22, '−', white, 15, 'middle', edge)
          ) +
          dim(69, 139, 100, 139) +
          label(85, 159, 'U') +
          t(86, 185, 'C = 0.025 F') +
          arrow(143, 95, 218, 95, teal, 3) +
          label(180, 81, '15%', teal) +
          ball(254, 95, 14, 'clay') +
          arrow(272, 95, 336, 95, brick, 2.8) +
          label(302, 78, '50 m/s', brick) +
          label(253, 131, '3 kg') +
          label(268, 170, '动能 3750 J', teal)
        )
      const point = (z) => [225 - 72 * z, 169 - 2.4 * (40 * z - 5 * z * z)]
      let view =
        coast(169) +
        shelf(11, 169, 349, 8, 'slate') +
        panel(18, 13, 63, 156, 'slate') +
        rep(21, (j) => {
          const x = 24 + 18 * (j % 3),
            y = 22 + 21 * Math.floor(j / 3)
          return (
            r(x, y, 12, 15, ink) +
            r(x + 1.5, y + 1, 9, 11, j === 2 ? peach : '#b6e0e5') +
            r(x + 3, y + 2, 5, 3, white)
          )
        }) +
        g(
          0,
          i ? 0 : -46,
          arrow(225, 169, 177, 105, brick, 2.7) +
            dash(225, 169, 148, 169) +
            arc(225, 169, 32, 180, 233.13, brick) +
            label(166, 151, '53°', brick)
        ) +
        brace(81, 184, 225, '60 m', ink, 16)
      if (!i)
        return (
          view +
          g(243, 168, truck(0, 0), 0, 0.86) +
          dash(225, 123, 225, 178, gray) +
          label(146, 57, '50 m/s', brick) +
          label(268, 33, '击中高度 H = ?', ink) +
          sub(270, 56, '忽略炮口高度')
        )
      return (
        view +
        curve(point, 0, 2, teal, 2.2, 64, '4 3') +
        [0, 1, 2].map((k) => ball(...point(k), 5, 'clay')).join('') +
        dash(81, 25, 309, 25, teal) +
        dim(320, 25, 320, 169, teal) +
        label(332, 99, 'H', teal) +
        arrow(225, 169, 225, 105, blue) +
        label(266, 127, '40 m/s', blue) +
        arrow(225, 169, 177, 169, blue) +
        label(254, 164, '30 m/s', blue) +
        label(205, 66, '飞行 2 s', teal) +
        label(175, 48, 'H = 60 m', teal)
      )
    },
    [
      [
        '分解初速度',
        '水平分量为 $30\\,\\mathrm{m/s}$，竖直分量为 $40\\,\\mathrm{m/s}$。匀速水平运动给出 $t=60/30=2\\,\\mathrm s$，竖直上升 $H=40t-5t^2=60\\,\\mathrm m$。',
      ],
      [
        '反推电能',
        '先换单位，$2.5\\times10^4\\,\\mu\\mathrm F=0.025\\,\\mathrm F$。电能只有 15% 变成动能，$0.15\\times CU^2/2=mv_0^2/2$，所以 $U=1000\\sqrt2\\,\\mathrm V$。',
      ],
    ],
    212
  )
})()
