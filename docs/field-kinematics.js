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
    brick,
    rust,
    warm,
    rep,
    p,
    l,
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
    axis,
    curve,
    ball,
  } = islandInk
  const { coast, fir, pier, rail, auto, walker } = inkMachines

  function stadium(i) {
    const round = i === 1,
      back = i === 2
    const first = 'M42 89A46 46 0 0 1 88 43H272A46 46 0 0 1 318 89'
    const second = 'A46 46 0 0 1 272 135H88A46 46 0 0 1 42 89Z'
    const full = first + second
    const cx = round ? 42 : back ? 180 : 318,
      cy = round ? 89 : back ? 135 : 89
    return (
      r(0, 0, 360, 154, '#e8f3df') +
      rep(9, (j) => r(40 * j, 0, 20, 154, '#e0efd8')) +
      rep(
        2,
        (j) => fir(17 + j * 323, 48, 1.22) + fir(31 + j * 297, 43, 0.87) + fir(15 + j * 330, 144, 0.82)
      ) +
      p(full, '#648878', 24, '#cfe8c5') +
      p(full, '#f9fcf4', 21) +
      p(full, '#edbf91', 18) +
      p(full, '#fff6e8', 1.4) +
      p(full, '#c88e63', 1.15, 'none', '3 5') +
      rep(4, (j) => p(`M${36 + j * 3} 79v20`, j % 2 ? white : edge, 2.7)) +
      p(round ? full : back ? first + 'A46 46 0 0 1 272 135H180' : first, teal, 4.5) +
      arrow(142, 43, 185, 43, teal, 4, 13) +
      (round || back ? arrow(254, 135, 216, 135, teal, 4, 13) : '') +
      (round ? '' : arrow(42, 89, cx, cy, rust, 3, 11)) +
      bulb(42, 89, 5, teal) +
      dot(cx, cy, 5.2, rust) +
      walker(cx, cy - 4, 1.02, i ? -1 : 1) +
      tag(180, 21, '沿跑道走', teal, 13, 83) +
      tag(
        round ? 181 : back ? 115 : 177,
        round ? 93 : 86,
        round ? '回到起点' : back ? '位移' : '位移',
        brick,
        14,
        round ? 87 : 56
      ) +
      (round ? '' : label(75, 78, '起点', teal, 12)) +
      t(83, 177, ['路程 200 m', '路程 400 m', '路程 300 m'][i], pine, 14) +
      t(251, 177, ['位移向右', '位移为 0', '位移斜向右下'][i], brick, 14)
    )
  }
  fieldFigure(
    'P01-1',
    '路程跟着脚步，位移只连首尾',
    '一圈 400 m。走完半圈，绿色轨迹沿着跑道弯曲。橙色箭头从起点直指终点，箭头的长度比走过的路程短。',
    stadium,
    [
      ['走半圈'],
      ['走一圈', '回到起点，位移为零。一圈用时即使不为零，平均速度也是零。平均速率要用 400 m 除以这段时间。'],
      [
        '走四分之三圈',
        '后半段已经向左走，但终点仍在起点的右下方。注意区分这一刻的速度方向和从起点算起的位移方向。',
      ],
    ],
    190
  )
  fieldFigure(
    'P01-2',
    '图线一直上升，车却先慢后快',
    String.raw`取向右为正。$0$ 到 $3\ \mathrm s$，速度由 $-6$ 增至 $0\ \mathrm{m/s}$。图线斜率为正，车向左运动，速率在减小。`,
    (i) => {
      const X = (k) => 53 + k * 42,
        Y = (v) => 76 - 8 * v
      const a = i === 0 ? 1.5 : i === 1 ? 3 : 4.5
      const speed = 2 * a - 6,
        x = 310 + 26 * (a * a - 6 * a)
      return (
        grid(53, 28, 252, 96, 42, 24) +
        tint(i === 2 ? 0.29 : 1, f('M53 124V76H179Z', '#ffdfbd')) +
        tint(i === 0 ? 0.24 : 1, f('M179 76L305 28V76Z', '#abe8ce')) +
        axis(53, 76, 321, 8, 't / s', '', 131, 32) +
        t(69, 17, 'v / (m·s⁻¹)', ink, 13, 'start') +
        t(44, 33, '6', edge, 13, 'end') +
        t(44, 128, '−6', edge, 13, 'end') +
        t(44, 94, '0', edge, 13, 'end') +
        t(179, 94, 3, edge, 13) +
        t(305, 94, 6, edge, 13) +
        l(53, 124, 305, 28, teal, 2.6) +
        (i === 1
          ? label(86, 95, '−9 m', brick, 13) + label(275, 68, '+9 m', pine, 13)
          : dash(X(a), Y(speed), X(a), 76, i ? teal : rust, 1.45)) +
        bulb(X(a), Y(speed), 4, i ? teal : rust) +
        tag(252, 116, ['向左 · 减速', '瞬时静止', '向右 · 加速'][i], i ? teal : brick, 13, 94) +
        rail(20, 183, 340, 8) +
        auto(x, 181, 'clay', 1.02) +
        dash(310, 139, 310, 183, gray) +
        sub(310, 132, '起点', gray) +
        (i === 1
          ? label(154, 169, 'v = 0', ink)
          : vec(
              x + (i ? 34 : -34),
              165,
              x + (i ? 86 : -86),
              165,
              i ? '+3 m/s' : '−3 m/s',
              x + (i ? 57 : -57),
              151,
              i ? teal : rust
            ))
      )
    },
    [
      ['1.5 s'],
      [
        '3 s',
        String.raw`速度刚好为零。加速度仍为 $2\ \mathrm{m/s^2}$，车在这里转向。两块三角形面积带相反符号，到 $6\ \mathrm s$ 恰好抵消。`,
      ],
      [
        '4.5 s',
        String.raw`这时 $v>0$，加速度也为正。车向右加速，经过了与 $1.5\ \mathrm s$ 时相同的位置。相同的位置可以有不同的速度。`,
      ],
    ],
    202
  )
  fieldFigure(
    'P02-1',
    '中间时刻，取前后两段一起算',
    String.raw`图中打点频率为 $50\ \mathrm{Hz}$。两相邻计数点之间另有 4 个点，共 5 个时间间隔，所以 $T=0.10\ \mathrm s$。`,
    (i) => {
      const X = (k) => 40 + 23 * (0.2 * k + 0.04 * k * k)
      const left = i === 2 ? 5 : 0,
        right = i === 1 ? 10 : 15
      return (
        t(28, 24, '计数点', edge, 13, 'start') +
        tag(260, 24, '打点频率 50 Hz', pine, 13, 133, fog) +
        p('M12 57H348L343 65L348 72L343 79L348 86L344 93H13L16 84L12 75L17 66Z', '#a7a187', 1.4, '#fff6d7') +
        r(X(left), 59, X(right) - X(left), 32, i ? '#c8efd9' : '#fff8d8') +
        rep(16, (k) => dot(X(k), 76, k % 5 ? 1.65 : 3.35, ink)) +
        rep(4, (j) => t(X(j * 5), 49, 'ABCD'[j], ink, 14) + dash(X(j * 5), 84, X(j * 5), 113, gray, 1)) +
        rep(3, (j) => brace(X(j * 5), 110, X(j * 5 + 5), `${2 * (j + 1)} cm`, edge, 17)) +
        (i
          ? arrow(X(i * 5), 57, X(i * 5), 70, teal, 2) +
            tag(
              180,
              164,
              i === 1 ? 'B　6 cm ÷ 0.20 s = 0.30 m/s' : 'C　10 cm ÷ 0.20 s = 0.50 m/s',
              pine,
              14,
              303,
              fog
            )
          : tag(180, 164, '相邻计数点相隔 0.10 s', ink, 14, 207, warm))
      )
    },
    [
      ['看时间'],
      [
        '求 B 点速度',
        String.raw`从 A 到 C 用时 $2T$，位移 $6\ \mathrm{cm}$。匀变速直线运动的中间时刻恰在 B，故 $v_B=\frac{x_C-x_A}{2T}$。`,
      ],
      [
        '求 C 点速度',
        String.raw`同理取 BD 段求 $v_C$。两次速度对应时刻相隔 $T$，所以 $a=(v_C-v_B)/T=2.0\ \mathrm{m/s^2}$。`,
      ],
    ],
    191
  )
  fieldFigure(
    'P02-2',
    '后车减速，间距还会先缩小',
    String.raw`前车匀速 $8\ \mathrm{m/s}$，后车初速 $16\ \mathrm{m/s}$，从此刻以 $2\ \mathrm{m/s^2}$ 刹车。初始净间距 24 m。淡色三角形是到两车同速时，后车比前车多走的距离。`,
    (i) => {
      const T = i === 2 ? 2 : i === 1 ? 4 : 0
      const D = i === 2 ? 12 : 24
      const gap = D - 8 * T + T * T,
        left = 65 + T * 17,
        right = left + 48 + gap * 8.5
      const X = (k) => 40 + 31 * k,
        Y = (v) => 160 - 4.9 * v
      const c = gap > 0 ? teal : rust
      return (
        coast(61) +
        rail(0, 61, 360, 7) +
        auto(left, 59.5, 'clay', 0.75) +
        auto(right, 59.5, 'jade', 0.75) +
        label(left, 32, 16 - 2 * T + ' m/s', brick, 13) +
        label(right, 32, '8 m/s', pine, 13) +
        (gap
          ? dim(left + 24, 48, right - 24, 48, ink, 5) +
            tag((left + right) / 2, 17, '间距 ' + gap + ' m', pine, 12, 84)
          : tag(123, 15, '接触', brick, 13, 61, warm)) +
        grid(40, Y(16), 186, 78.4, 62, 39.2) +
        f(`M40 ${Y(16)}V${Y(8)}H${X(4)}Z`, '#e6f3e6') +
        (T ? f(`M40 ${Y(16)}V${Y(8)}H${X(T)}V${Y(16 - 2 * T)}Z`, i === 2 ? '#ffd9ad' : '#9edec9') : '') +
        axis(40, 160, 236, 73, 't / s', '', 165, 28) +
        t(138, 88, 'v / (m·s⁻¹)', ink, 12) +
        rep(3, (k) => t(30, Y(k * 8) + 4, k * 8, edge, 12, 'end')) +
        rep(3, (k) => sub(X((k + 1) * 2), 179, (k + 1) * 2, edge)) +
        l(40, Y(8), X(6), Y(8), teal, 2.7, i === 2 ? '5 4' : 'none') +
        l(40, Y(16), X(6), Y(4), rust, 2.7, i === 2 ? '5 4' : 'none') +
        (i === 2 ? l(40, Y(8), X(2), Y(8), teal, 2.7) + l(40, Y(16), X(2), Y(12), rust, 2.7) : '') +
        dash(X(T), Y(16 - 2 * T), X(T), 160, gray) +
        bulb(X(T), Y(16 - 2 * T), 3.8, rust) +
        bulb(X(T), Y(8), 3.8, teal) +
        label(287, 92, i === 2 ? '提前相撞' : i === 1 ? '两车同速' : '开始刹车', c, 14) +
        t(287, 117, '后车多走', edge, 13) +
        tag(289, 141, 8 * T - T * T + ' m', c, 15, 68, i === 2 ? warm : fog)
      )
    },
    [
      ['刹车瞬间'],
      [
        '4 s 时',
        String.raw`到 $4\ \mathrm s$ 时两车同速，速度差从 8 降到 0。三角形面积为 $\frac12\times4\times8=16\ \mathrm m$，间距还剩 8 m。之后后车更慢，间距又变大。`,
      ],
      [
        '换成 12 m',
        String.raw`初始间距缩短为 12 m。把这段距离代入 $8t-t^2=12$，首次相遇是 $t=2\ \mathrm s$。已经相撞，虚线外推的同速时刻不再适用。`,
      ],
    ],
    191
  )
  fieldFigure(
    'P02-3',
    '经过同一高度，速度方向相反',
    String.raw`竖直上抛初速度 $20\ \mathrm{m/s}$。取向上为正，忽略空气阻力，$g=10\ \mathrm{m/s^2}$。第 1 秒末上升到 15 m，速度为正。`,
    (i) => {
      const s = i + 1,
        x = 76,
        y = (h) => 162 - h * 6.1,
        H = (k) => 20 * k - 5 * k * k
      const X = (k) => 177 + k * 39
      const v = 20 - 10 * s
      return (
        coast(170, 128) +
        pier(0, 170, 128, 17) +
        dash(x, 22, x, 162, gray) +
        rep(
          3,
          (j) => l(15, y(10 * j), 31, y(10 * j), edge, 1.3) + label(27, y(10 * j) - 5, 10 * j, ink, 12)
        ) +
        ball(x, y(H(s)), 8.2, 'clay') +
        (v
          ? arrow(x, y(15) + (v > 0 ? -9 : 9), x, y(15) - Math.sign(v) * 39, teal, 2.4, 9) +
            label(57, v > 0 ? 47 : 101, 'v', teal)
          : label(x, 26, 'v = 0', teal, 13)) +
        arrow(106, y(H(s)), 106, y(H(s)) + 38, rust, 2.7) +
        label(115, y(H(s)) + 23, 'g', rust, 14) +
        t(24, 16, 'h / m', edge, 12) +
        grid(177, y(20), 156, 122, 39, 30.5) +
        axis(177, y(0), 347, 18, '', '') +
        sub(207, 24, 'h / m', ink) +
        sub(340, 153, 't / s', ink, 'end') +
        rep(5, (j) => t(X(j), 180, j, edge, 12)) +
        t(161, y(15) + 4, 15, edge, 13) +
        t(161, y(20) + 4, 20, edge, 13) +
        curve((k) => [X(k), y(H(k))], 0, 4, teal, 2.45) +
        dash(177, y(H(s)), X(s), y(H(s)), rust) +
        dash(X(s), y(H(s)), X(s), y(0), rust) +
        rep(3, (k) => bulb(X(k + 1), y(H(k + 1)), 3.1, teal)) +
        dot(X(s), y(H(s)), 4.2, rust) +
        tag(255, 125, v === 0 ? 'v = 0' : v > 0 ? 'v = +10 m/s' : 'v = −10 m/s', ink, 13, 100, white)
      )
    },
    [
      ['上升 · 1 s'],
      [
        '最高点 · 2 s',
        String.raw`此刻速度为零，重力加速度仍向下。图像在最高点的切线水平，斜率为零。最高点相对抛出点的高度是 $20\ \mathrm m$。`,
      ],
      [
        '下降 · 3 s',
        String.raw`再次经过 15 m 高度时，速度变为 $-10\ \mathrm{m/s}$。两个时刻关于最高点时刻对称。解高度方程后要用运动方向筛选时间。`,
      ],
    ],
    197
  )
})()
