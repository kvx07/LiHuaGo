'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    line,
    light,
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
    pal,
    rep,
    p,
    l,
    o,
    ellipse,
    g,
    f,
    crisp,
    tint,
    r,
    dot,
    bulb,
    t,
    label,
    tag,
    dash,
    arrow,
    dim,
    grid,
    curve,
    xy,
    arc,
    arcArrow,
    hatch,
    pixels,
    tile,
    ball,
    panel,
  } = islandInk
  const { cloud, coast, fir, pier, rail, wheel, cart, auto, crate, walker, spring, pulley, belt } =
    inkMachines
  const fmt = (n) => String(+n.toFixed(3)).replace('-', '−')
  const sign = (n) => (n > 0 ? '+' : '') + fmt(n)
  const rule = (X, Y, a, b, step, labels, c = ink) => {
    let body = l(X(a), Y, X(b), Y, c, 1.6)
    for (let n = a; n <= b + 1e-5; n += step) {
      const mark = labels.includes(n)
      body += l(X(n), Y - 2, X(n), Y + (mark ? 7 : 3), c, 1.3)
      if (mark) body += t(X(n), Y + 22, fmt(n), c, 14)
    }
    return body
  }
  // Same coordinate functions for a plot's marks, curves and worked overlay.
  function graph({
    x1,
    y1,
    x0 = 0,
    y0 = 0,
    xt,
    yt,
    xname = 't (s)',
    yname = 'v (m/s)',
    left = 45,
    right = 302,
    top = 40,
    bottom = 161,
    header = 19,
  }) {
    const X = (n) => left + ((n - x0) / (x1 - x0)) * (right - left)
    const Y = (n) => bottom - ((n - y0) / (y1 - y0)) * (bottom - top)
    const axes =
      xt
        .map(
          (n) =>
            dash(X(n), top, X(n), bottom, line, 1.25) +
            l(X(n), Y(0) - 2, X(n), Y(0) + 3, ink, 1.2) +
            t(X(n), bottom + 21, fmt(n), ink, 14)
        )
        .join('') +
      yt
        .map(
          (n) =>
            dash(left, Y(n), right, Y(n), line, 1.25) +
            l(X(0) - 2, Y(n), X(0) + 2, Y(n), ink, 1.2) +
            t(left - 10, Y(n) + 5, fmt(n), ink, 14, 'end')
        )
        .join('') +
      arrow(left - 3, Y(0), right + 10, Y(0), ink, 1.5, 7) +
      arrow(X(0), bottom + 4, X(0), top - 12, ink, 1.5, 7) +
      t(left - 33, header, yname, ink, 15, 'start') +
      t(right + 15, Y(0) + 5, xname, ink, 14, 'start')
    const trace = (pts, c = teal, width = 2.7, d = 'none') =>
      p('M' + pts.map(([n, m]) => X(n) + ' ' + Y(m)).join(' L'), c, width, 'none', d)
    const fill = (pts, c) => f('M' + pts.map(([n, m]) => X(n) + ' ' + Y(m)).join(' L') + 'Z', c)
    const point = (n, m, c = brick) => o(X(n), Y(m), 4, c, white, 1.35)
    return { X, Y, axes, trace, fill, point }
  }

  // Contact, deformation and restoring force.
  {
    const hanging = (x, a, b, c = teal, n = 8) => g(x, a, spring(0, 0, b - a, 7, n, c), 90)
    const hook = (x, y) =>
      rail(x - 28, y - 9, x + 28, 9) + panel(x - 8, y - 10, 16, 10, 'ochre') + bulb(x, y, 2.4, ink)
    function balance({ up, upName, mg, n, k }) {
      const body = panel(225, 91, 63, 26, 'clay') + r(234, 94, 6, 20, peach) + r(273, 94, 6, 20, peach)
      const vector = (x, a, b, c, txt, y) =>
        arrow(x, a, x, b, c, 2.9, 10) + dot(x, a, 2.5, c) + label(x, y, txt, c, 14)
      return (
        t(258, 21, '箱子受力  /  N', ink, 15) +
        body +
        (up > 0
          ? vector(234, 99, 99 - up * k, blue, upName + ' ' + up, 41)
          : t(223, 75, upName + ' 0', blue)) +
        (n > 0
          ? vector(279, 99, 99 - n * k, teal, '支持力 ' + n, 81 - n * k * 0.75)
          : t(296, 75, '支持力 0', teal)) +
        vector(257, 105, 105 + mg * k, brick, '重力 ' + mg, 124 + mg * k)
      )
    }
    fieldFigure(
      'P03-1',
      '上提弹簧，桌面还托着箱子吗',
      String.raw`箱重 $6\,\mathrm{N}$，弹簧原长 $10\,\mathrm{cm}$，劲度系数 $100\,\mathrm{N/m}$。从原长开始慢慢提上端，观察箱底。`,
      (i) => {
        const d = [0, 4, 6, 6][i],
          b = i === 3 ? 146 : 158,
          a = b - 26 - (10 + d) * 6
        return (
          rail(16, 158, 151, 11) +
          panel(26, 15, 11, 143, 'slate') +
          panel(22, a - 12, 93, 10, 'azure') +
          rep(17, (j) => r(28, j * 8 + 20, j % 3 ? 4 : 7, 1.5, ivory)) +
          hook(85, a) +
          hanging(85, a, b - 26) +
          crate(85, b, 54, 26, 'clay') +
          dim(128, a, 128, b - 26, blue) +
          label(128, (a + b - 26) / 2, 10 + d + ' cm', blue) +
          t(84, 191, '上端升高 ' + [0, 4, 6, 8][i] + ' cm', edge) +
          dash(168, 14, 168, 195, light) +
          balance({ up: d, upName: '弹力', mg: 6, n: 6 - d, k: 7.6 })
        )
      },
      [
        ['原长'],
        [
          '开始拉伸',
          String.raw`箱子还静止在桌面上。弹簧伸长 $4\,\mathrm{cm}$，向上拉力 $4\,\mathrm{N}$。还差的 $2\,\mathrm{N}$ 由桌面提供。`,
        ],
        ['恰好卸重', String.raw`伸长 $6\,\mathrm{cm}$，弹簧独自平衡重力。箱底刚好接触桌面，支持力已降到零。`],
        [
          '提离桌面',
          String.raw`再慢慢上提 $2\,\mathrm{cm}$，箱子也升高 $2\,\mathrm{cm}$。重力没变，弹簧只需保持原有的 $6\,\mathrm{cm}$ 伸长量。`,
        ],
      ],
      206
    )
    function desk(x, y) {
      return (
        rep(
          2,
          (j) =>
            panel(x - 62 + 110 * j, y + 8, 14, 40, 'slate') +
            panel(x - 64 + 110 * j, y + 40, 18, 10, 'azure') +
            r(x - 59 + 110 * j, y + 14, 2, 17, light)
        ) +
        panel(x - 63, y + 11, 126, 8, 'slate') +
        islandInk.shelf(x - 72, y, x + 72, 13)
      )
    }
    workFigure(
      'P03-1_0',
      '静放在桌面上的木箱',
      (i) => {
        if (!i)
          return (
            coast(155, 360, false) +
            pier(0, 155, 360, 16) +
            desk(180, 105) +
            crate(180, 105, 68, 46) +
            walker(66, 155, 2.5) +
            label(180, 44, '静止的木箱', ink, 15) +
            t(180, 192, '桌面和箱底接触', ink, 15)
          )
        if (i === 1)
          return (
            desk(87, 102) +
            t(86, 188, '桌面受力另画', edge) +
            dash(174, 12, 174, 186, light) +
            crate(259, 114, 68, 46) +
            arrow(259, 91, 259, 38, teal, 3, 10) +
            arrow(259, 91, 259, 144, brick, 3, 10) +
            dot(259, 91, 3, ink) +
            t(259, 27, '桌面对箱的支持力', teal) +
            t(259, 166, '地球对箱的引力', brick) +
            t(259, 188, '同一受力物体', ink)
          )
        return (
          crate(93, 99, 68, 46) +
          desk(267, 99) +
          dash(11, 99, 345, 99, gray) +
          arrow(93, 99, 93, 41, teal, 3, 11) +
          dot(93, 99, 3, teal) +
          arrow(267, 99, 267, 157, blue, 3, 11) +
          dot(267, 99, 3, blue) +
          t(93, 29, '桌面对箱的支持力', teal) +
          t(267, 179, '箱对桌面的压力', blue) +
          t(93, 133, '受力者是箱', ink) +
          t(267, 68, '受力者是桌', ink)
        )
      },
      [
        ['只看箱子', '桌面对箱向上，地球对箱向下。这两个力都作用在箱子上，使箱子保持平衡。'],
        [
          '分开接触面',
          '把接触面分开画，保留这对力。交换施力者和受力者，就得到木箱对桌面的压力，大小相等，方向相反。',
        ],
      ],
      204
    )
    workFigure(
      'P03-1_1',
      '同一轻弹簧的原长与受拉后长度',
      (i) => {
        const X = (n) => 26 + 14 * n
        if (i === 2) {
          const { X, Y, axes, trace, point } = graph({
            x1: 3.5,
            y1: 7,
            xt: [0, 1, 2, 3],
            yt: [2, 4, 6],
            bottom: 159,
            right: 272,
            xname: 'Δl (cm)',
            yname: 'F (N)',
          })
          return (
            axes +
            trace([
              [0, 0],
              [3, 6],
            ]) +
            point(3, 6) +
            label(114, 55, '斜率 2 N/cm', teal, 15) +
            t(180, 204, '2 N/cm = 200 N/m', ink)
          )
        }
        return (
          panel(13, 25, 13, 114, 'slate') +
          spring(X(0), 46, X(15), 10, 14, teal) +
          spring(X(0), 110, X(18), 10, 14, blue) +
          arrow(X(18), 110, 338, 110, brick, 2.7, 10) +
          t(311, 99, '6 N', brick, 15) +
          dot(X(18), 110, 3, blue) +
          dot(X(15), 46, 3, teal) +
          dash(X(15), 46, X(15), 154, teal) +
          dash(X(18), 110, X(18), 154, blue) +
          t(129, 25, '原长 15 cm', teal) +
          t(145, 90, '受拉后 18 cm', blue) +
          (i
            ? r(X(15), 127, 42, 26, warm) +
              dim(X(15), 140, X(18), 140, brick) +
              label(258, 78, '伸长 3 cm', brick)
            : '') +
          rule(X, 154, 0, 20, 1, [0, 5, 10, 15, 18, 20]) +
          t(321, 177, 'cm', edge, 14, 'start') +
          (i ? t(180, 205, '3 cm = 0.03 m', brick, 15) : '')
        )
      },
      [
        [
          '找形变量',
          String.raw`把两次测量的左端对齐。横坐标的差值是弹簧的伸长量，$\Delta l=18\,\mathrm{cm}-15\,\mathrm{cm}$。`,
        ],
        [
          '读斜率',
          String.raw`在弹性限度内，$F=k\Delta l$。把伸长量换成米，得 $k=6/0.03=200\,\mathrm{N/m}$。`,
        ],
      ],
      218
    )
    workFigure(
      'P03-1_2',
      '竖直弹簧两次挂码后静止的长度',
      (i) => {
        if (i === 2) {
          const { X, Y, axes, trace, point } = graph({
            x0: 0,
            x1: 17,
            y1: 3.5,
            xt: [0, 10, 12, 16],
            yt: [1, 2, 3],
            right: 278,
            xname: 'l (cm)',
            yname: 'F (N)',
          })
          return (
            axes +
            trace([
              [12, 1],
              [16, 3],
            ]) +
            trace(
              [
                [10, 0],
                [12, 1],
              ],
              brick,
              2.7,
              '5 2'
            ) +
            point(12, 1) +
            point(16, 3) +
            point(10, 0, blue) +
            arrow(119, 122, X(10) - 3, Y(0) - 3, blue) +
            label(105, 110, '零拉力点', blue) +
            t(118, 58, '每 2 cm 差 1 N', teal, 15) +
            t(180, 206, '长度轴截距为 10 cm', ink)
          )
        }
        const anchor = (x, length, m, c) =>
          hook(x, 22) +
          hanging(x, 22, 22 + 7 * length, c, 12) +
          panel(x - 18, 22 + 7 * length, 36, 8 + 6 * m, m === 1 ? 'azure' : 'clay') +
          t(x, 51 + 7 * length + 6 * m, m + ' N', c, 15) +
          dim(x - 35, 22, x - 35, 22 + 7 * length, c) +
          label(x - 35, 22 + 3.5 * length, length + ' cm', c)
        return (
          rail(22, 11, 339, 10) +
          anchor(100, 12, 1, blue) +
          anchor(285, 16, 3, brick) +
          (i
            ? dash(123, 106, 265, 106, blue) +
              dash(123, 134, 265, 134, brick) +
              r(171, 106, 27, 28, warm) +
              dim(184, 106, 184, 134, teal) +
              t(182, 91, '相差 4 cm', teal) +
              t(180, 201, '重力相差 2 N', ink)
            : t(180, 201, '同一弹簧，分别挂码', ink))
        )
      },
      [
        [
          '两次相减',
          String.raw`两次静止时，弹力大小都等于砝码重力。用 $3-1=k(0.16-0.12)$ 消去未知原长，求得 $k=50\,\mathrm{N/m}$。`,
        ],
        [
          '反推零点',
          String.raw`从 $1\,\mathrm{N}$ 对应的 $12\,\mathrm{cm}$ 往回推，少挂 $1\,\mathrm{N}$，缩短 $2\,\mathrm{cm}$。零拉力时长 $10\,\mathrm{cm}$。`,
        ],
      ],
      216
    )
    workFigure(
      'P03-1_3',
      '轻弹簧上端从原长位置缓慢升高 8 cm',
      (i) => {
        const lift = [0, 5, 8][i],
          a = 84 - 7 * lift,
          b = 168 - (i === 2 ? 21 : 0)
        return (
          rail(14, 168, 167, 10) +
          panel(14, 13, 11, 155, 'slate') +
          panel(19, a - 11, 83, 10, 'azure') +
          hook(81, a) +
          hanging(81, a, b - 30, blue, 7) +
          crate(81, b, 58, 30, 'clay') +
          label(81, b - 10, '2 kg', ink) +
          dash(111, 84, 161, 84, gray) +
          (i
            ? dim(130, a, 130, 84, blue) +
              label(139, (a + 84) / 2 + 5, lift + ' cm', blue) +
              balance({ up: 20, upName: '弹力', mg: 20, n: 0, k: 2.3 }) +
              (i === 2 ? dim(130, b, 130, 168, brick) + label(140, 162, '3 cm', brick) : '') +
              t(181, 202, '弹簧伸长保持 5 cm', edge, 15)
            : arrow(130, 84, 130, 28, brick, 2.8, 9) +
              label(143, 61, '8 cm', brick) +
              t(258, 51, '由原长开始', ink, 16) +
              t(258, 89, 'k = 400 N/m', blue, 16) +
              t(258, 123, '轻弹簧竖直', edge) +
              t(258, 151, '上端缓慢上移', edge) +
              t(180, 202, '箱子开始时静放在地面上', ink, 15))
        )
      },
      [
        [
          '支持力降为零',
          String.raw`箱子离地时，弹簧刚好拉得住 $20\,\mathrm{N}$。离地前箱子不动，上端升高量全用于拉长弹簧，需 $20/400=0.05\,\mathrm{m}$。`,
        ],
        [
          '分配位移',
          String.raw`缓慢提升，离地后弹簧仍伸长 $5\,\mathrm{cm}$。上端共升高 $8\,\mathrm{cm}$，下端与箱子共升高 $8-5=3\,\mathrm{cm}$。`,
        ],
      ],
      218
    )
    workFigure(
      'P03-1_4',
      '两轻弹簧串联挂物，静止时总伸长 9 cm',
      (i) => {
        const joint = 98
        return (
          hook(69, 20) +
          hanging(69, 20, joint, teal) +
          hanging(69, joint, 158, blue) +
          panel(61, joint - 4, 16, 8, 'ochre') +
          crate(69, 184, 46, 26, 'sand') +
          t(90, 64, '100 N/m', teal, 14, 'start') +
          t(90, 137, '200 N/m', blue, 14, 'start') +
          (!i
            ? t(251, 69, '竖直串联', ink, 16) +
              t(251, 105, '总伸长 9 cm', ink, 16) +
              t(251, 143, '挂物后静止', edge)
            : i === 1
              ? dash(80, 98, 225, 98, gray) +
                panel(230, 91, 28, 14, 'ochre') +
                arrow(244, 91, 244, 40, teal, 2.8) +
                arrow(244, 105, 244, 156, blue, 2.8) +
                t(246, 25, '单看轻接头', ink, 15) +
                t(258, 56, '上簧拉力', teal, 14, 'start') +
                t(258, 149, '下簧拉力', blue, 14, 'start') +
                t(245, 182, '两力等大', ink)
              : t(252, 35, '各段伸长量', ink, 15) +
                panel(177, 65, 108, 19, 'jade') +
                t(292, 80, '6 cm', teal, 14, 'start') +
                panel(177, 118, 54, 19, 'azure') +
                t(238, 133, '3 cm', blue, 14, 'start') +
                t(253, 174, '拉力均为 6 N', brick, 15)) +
          t(180, 209, '左图为连接示意', gray, 13)
        )
      },
      [
        ['隔离接头', '轻接头没有可计的重力。两弹簧对接头的拉力平衡，两段传递的力相等，都等于重物的重力。'],
        [
          '分段伸长',
          String.raw`同样的拉力下，$\Delta l=F/k$。两段伸长量之比为 $2:1$，上段伸长 $0.06\,\mathrm{m}$，故 $G=100\times0.06=6\,\mathrm{N}$。`,
        ],
      ],
      222
    )
  }

  {
    const shoe = (x, y) =>
      crate(x, y, 52, 29, 'ochre') +
      panel(x - 27, y - 6, 54, 6, 'slate') +
      rep(5, (j) => r(x - 22 + 10 * j, y - 2, 5, 1.7, ink))
    fieldFigure(
      'P03-2',
      '逐渐加大水平拉力，静摩擦能跟到哪一步',
      String.raw`滑块与台面间的最大静摩擦力为 $12\,\mathrm{N}$，滑动摩擦力为 $9\,\mathrm{N}$。从静止开始，没拉时没有水平运动趋势。`,
      (i) => {
        const F = [0, 8, 12, 16][i],
          mu = i === 3 ? 9 : F,
          x = i === 3 ? 126 : 101
        const { X, Y, axes, point, trace } = graph({
          x1: 17,
          y1: 13,
          xt: [0, 8, 12, 16],
          yt: [4, i === 3 ? 9 : 8, 12],
          left: 203,
          right: 321,
          xname: 'F',
          yname: 'f (N)',
          top: 54,
          bottom: 158,
        })
        return (
          rail(15, 120, 163, 9) +
          panel(29, 129, 107, 11, 'slate') +
          shoe(x, 120) +
          (F
            ? arrow(x, 89, x + F * 3, 89, brick, 2.5, 9) + arrow(x, 111, x - mu * 3, 111, teal, 2.8, 9)
            : '') +
          t(89, 37, '拉力 F = ' + F + ' N', brick, 15) +
          t(89, 62, '摩擦 f = ' + mu + ' N', teal, 15) +
          t(90, 174, ['静止', '静止', '即将滑动', '向右滑动'][i], ink, 16) +
          t(305, 21, 'F 的单位为 N', edge, 13) +
          axes +
          (F
            ? trace([
                [0, 0],
                [Math.min(12, F), Math.min(12, F)],
              ]) + point(Math.min(12, F), Math.min(12, F), teal)
            : '') +
          (i === 3
            ? trace(
                [
                  [12, 9],
                  [16, 9],
                ],
                blue
              ) + bulb(X(12), Y(9), 3.25, blue)
            : '') +
          point(F, mu, brick)
        )
      },
      [
        ['松手'],
        [
          '小力拉',
          String.raw`小力拉而未动，静摩擦力向左，大小恰好为 $8\,\mathrm{N}$。最大值只是它能达到的上限。`,
        ],
        ['刚到上限', String.raw`拉力增至 $12\,\mathrm{N}$，滑块恰好仍能静止。静摩擦力已没有增大的余地。`],
        [
          '继续加力',
          String.raw`超过上限，滑块向右滑动，摩擦力仍向左，大小改由 $\mu N$ 决定。图中空心点表示本次增力过程中该端点不取。`,
        ],
      ],
      196
    )
    function beltView(y, sign) {
      return (
        panel(48, y + 22, 13, 19, 'slate') +
        panel(299, y + 22, 13, 19, 'slate') +
        rail(25, y + 40, 334) +
        belt(41, y, 318, 26) +
        rep(9, (j) => r(52 + 30 * j + sign, y, 12, 3, honey))
      )
    }
    workFigure(
      'P03-2_0',
      '水平带面和小箱向右运动，小箱比带面慢',
      (i) => {
        if (!i)
          return (
            coast(147) +
            beltView(106, 2) +
            shoe(96, 106) +
            arrow(96, 70, 170, 70, blue, 2.8) +
            label(131, 58, '箱速', blue, 15) +
            arrow(96, 35, 247, 35, teal, 2.8) +
            label(170, 23, '带速', teal, 15) +
            t(180, 187, '地面参考系', ink, 15)
          )
        return (
          beltView(105, 2) +
          shoe(169, 105) +
          dash(169, 60, 169, 120, blue) +
          dash(248, 60, 248, 121, teal) +
          dot(169, 105, 3.6, blue) +
          dot(248, 105, 3.6, teal) +
          t(169, 55, '箱底点', blue) +
          t(248, 55, '带面点', teal) +
          arrow(248, 30, 169, 30, blue, 2.6, 9) +
          t(208, 19, '相对带向左', blue) +
          (i === 2 ? arrow(169, 98, 235, 98, brick, 3, 10) + label(255, 90, '摩擦', brick, 15) : '') +
          t(180, 184, '最初两点重合，稍后比较位置', ink)
        )
      },
      [
        [
          '跟着带面看',
          '在箱底和带面上各标一点，开始时两点重合。经过同样短的时间，带面点走得更远，箱底点落在它左边。',
        ],
        ['判断受力', '箱底相对带面向左滑，带面对箱子的滑动摩擦力就向右。这个力让箱速增大，相对速度变小。'],
      ],
      201
    )
    workFigure(
      'P03-2_1',
      '静止箱子受 12 N 的水平拉力，最大静摩擦力 18 N',
      (i) => {
        if (i === 2) {
          const { X, Y, axes, point, trace } = graph({
            x1: 19,
            y1: 19,
            xt: [0, 6, 12, 18],
            yt: [6, 12, 18],
            left: 53,
            right: 291,
            xname: 'F (N)',
            yname: 'f (N)',
            top: 45,
            bottom: 163,
          })
          return (
            axes +
            trace([
              [0, 0],
              [18, 18],
            ]) +
            point(18, 18, gray) +
            point(12, 12) +
            label(136, 59, '上限 18 N', edge, 15) +
            label(246, 110, '实际 12 N', brick, 15)
          )
        }
        return (
          rail(19, 130, 340, 11) +
          panel(34, 141, 287, 13, 'slate') +
          shoe(179, 130) +
          arrow(179, 112, 275, 112, brick, 2.9, 11) +
          dot(179, 112, 3, brick) +
          t(261, 98, '12 N', brick, 15) +
          (i ? arrow(179, 112, 83, 112, teal, 2.9, 11) + t(104, 98, '静摩擦', teal, 15) : '') +
          t(180, 42, '静止', ink, 18) +
          t(180, 65, i ? '水平方向合力为零' : '最大静摩擦力 18 N', edge, 15) +
          t(180, 184, i ? '两支箭头等长，方向相反' : '水平地面', ink)
        )
      },
      [
        ['只看水平方向', '箱子保持静止，静摩擦力向左平衡拉力。先按平衡求需要多大的静摩擦力。'],
        [
          '再查上限',
          String.raw`需要的 $12\,\mathrm{N}$ 小于上限 $18\,\mathrm{N}$，静止可维持。图中红点对应实际摩擦力大小。`,
        ],
      ],
      203
    )
    workFigure(
      'P03-2_2',
      '重 50 N 的箱子在水平地面上滑动，斜向上拉力 20 N',
      (i) => {
        const x = 137,
          y = 116,
          w = 86,
          h = 41
        if (i === 2)
          return (
            crate(165, 116, 74, 37, 'clay') +
            arrow(165, 97, 165, 172, brick, 2.6, 9) +
            arrow(151, 97, 151, 40, teal, 2.6, 9) +
            arrow(180, 97, 180, 79, blue, 2.6, 8) +
            t(165, 193, '重力 50 N', brick, 15) +
            t(135, 28, '支持力 38 N', teal, 15) +
            t(244, 71, '竖直分力 12 N', blue, 14) +
            t(280, 122, '滑动摩擦力', ink, 14) +
            t(280, 146, '9.5 N', teal, 18)
          )
        return (
          rail(20, 157, 340, 10) +
          panel(38, 167, 279, 14, 'slate') +
          crate(x, 157, w, h, 'clay') +
          dash(x, 116, 303, 116, gray) +
          (i
            ? dash(241, 38, 241, 116, blue) +
              arrow(x, 116, x, 38, blue, 2.5, 9) +
              dash(x, 38, 241, 38, gray) +
              t(83, 79, '12 N', blue, 16)
            : '') +
          arrow(x, y, 241, 38, brick, 3, 10) +
          arc(x, y, 38, -36.87, 0, brick, 1.6) +
          label(186, 107, 'θ', brick, 16) +
          label(176, 49, '20 N', brick, 16) +
          dot(x, y, 3, ink) +
          label(x, 143, '50 N', ink, 15) +
          t(284, 94, 'sin θ = 0.6', edge, 14) +
          t(180, 204, i ? '竖直方向没有加速度' : '动摩擦因数 0.25', ink, 15)
        )
      },
      [
        [
          '向上分力',
          String.raw`拉力与水平成 $\theta$ 角，向上的分量为 $20\sin\theta=12\,\mathrm{N}$，承担了部分重力。`,
        ],
        [
          '从支持力求摩擦',
          String.raw`只画竖直方向的力及分量。$N=50-12=38\,\mathrm{N}$。已知正在滑动，故 $f=\mu N=9.5\,\mathrm{N}$。`,
        ],
      ],
      218
    )
    const slopeAngle = (-Math.atan(0.75) * 180) / Math.PI
    workFigure(
      'P03-2_3',
      '斜面上的静止木块受平行斜面向上的拉力',
      (i) => {
        if (i === 2) {
          const { X, Y, axes, point, trace } = graph({
            x1: 13,
            y1: 7.5,
            y0: -7.5,
            xt: [0, 6, 12.4],
            yt: [-6.4, 6.4],
            left: 61,
            right: 293,
            xname: 'F (N)',
            yname: 'f (N)',
            top: 44,
            bottom: 174,
          })
          return (
            r(X(0), Y(6.4), X(6) - X(0), Y(0) - Y(6.4), fog) +
            r(X(6), Y(0), X(12.4) - X(6), Y(-6.4) - Y(0), warm) +
            axes +
            trace([
              [0, 6],
              [6, 0],
            ]) +
            trace(
              [
                [6, 0],
                [12.4, -6.4],
              ],
              brick
            ) +
            point(6, 0, ink) +
            point(0, 6, teal) +
            point(12.4, -6.4, brick) +
            label(251, 72, '上限 +6.4 N', teal) +
            label(126, 144, '下限 −6.4 N', brick) +
            t(249, 20, '沿斜面向上为正', ink)
          )
        }
        if (i === 1) {
          return (
            g(
              159,
              99,
              crate(0, 16, 62, 32, 'sand') +
                arrow(0, 0, 0, -64, teal, 2.5, 9) +
                arrow(0, 0, 0, 64, teal, 2.5, 9) +
                arrow(0, 0, -48, 0, blue, 2.5, 9) +
                dash(-48, 0, -48, 64, gray) +
                dash(0, 64, -48, 64, gray),
              slopeAngle
            ) +
            arrow(159, 99, 159, 179, brick, 2.7, 10) +
            dot(159, 99, 3, ink) +
            t(108, 33, '支持力 8 N', teal, 15) +
            t(240, 162, '8 N', teal, 15) +
            t(92, 135, '6 N', blue, 15) +
            t(159, 198, '重力 10 N', brick, 15) +
            t(264, 42, '重力分解', ink, 15) +
            t(265, 71, '静摩擦上限', edge, 14) +
            t(265, 94, '6.4 N', edge, 16)
          )
        }
        return (
          f('M55 186L267 27V186Z', '#d2e9e5') +
          g(
            55,
            186,
            rail(0, 0, 265) + crate(108, 0, 56, 29, 'sand') + arrow(136, -15, 228, -15, brick, 3, 11),
            slopeAngle
          ) +
          arc(55, 186, 50, slopeAngle, 0, ink, 1.6) +
          t(116, 173, 'θ', ink, 16) +
          t(226, 29, 'F', brick, 16) +
          t(66, 43, '木块重 10 N', ink, 15) +
          t(221, 137, 'sin θ = 0.6', ink) +
          t(221, 161, 'cos θ = 0.8', ink)
        )
      },
      [
        [
          '沿面与垂面',
          String.raw`重力沿面向下的分量为 $6\,\mathrm{N}$，压向斜面的分量为 $8\,\mathrm{N}$。支持力为 $8\,\mathrm{N}$，故静摩擦力大小不超过 $6.4\,\mathrm{N}$。`,
        ],
        [
          '让摩擦带正负号',
          String.raw`平衡需要 $f=6-F$。由 $|f|\le6.4$ 且 $F\ge0$ 得 $0\le F\le12.4\,\mathrm{N}$。拉力增大并越过 $6\,\mathrm{N}$ 时，摩擦由沿面向上变为沿面向下，临界点为零。`,
        ],
      ],
      214
    )
    function book(x, y) {
      return g(
        x,
        y,
        panel(-41, -37, 82, 74, 'iris') +
          crisp(
            r(-36, -35, 7, 70, plum) +
              r(-34, -34, 2, 68, '#bb88de') +
              r(-29, 28, 68, 6, ivory) +
              r(-29, 30, 64, 1, light) +
              r(-29, 33, 64, 1, light) +
              r(-15, -22, 38, 28, sun) +
              r(-13, -20, 34, 24, ivory) +
              r(-9, -15, 25, 3, edge) +
              r(-5, -7, 16, 2, edge) +
              r(-29, 23, 66, 2, plum)
          )
      )
    }
    workFigure(
      'P03-2_4',
      '两竖直夹板左右对称夹住一本重 12 N 的书',
      (i) => {
        const plates =
          panel(119, 38, 20, 119, 'slate') +
          panel(221, 38, 20, 119, 'slate') +
          rep(2, (j) => g(j ? 241 : 65, 101, panel(0, -18, 54, 35, 'azure') + wheel(28, 0, 12, 'ochre')))
        return (
          (i ? tint(0.23, plates) : plates) +
          book(180, 101) +
          (i
            ? arrow(180, 101, 180, 173, brick, 2.8, 10) +
              (i === 1
                ? arrow(180, 101, 180, 29, teal, 2.8, 10) + label(252, 49, '两侧摩擦力之和', teal)
                : arrow(139, 101, 139, 65, teal, 2.7, 9) +
                  arrow(221, 101, 221, 65, teal, 2.7, 9) +
                  t(123, 50, '6 N', teal) +
                  t(237, 50, '6 N', teal)) +
              t(180, 194, '重力 12 N', brick, 15)
            : t(180, 26, '竖直夹板', ink, 15) + t(180, 181, '书重 12 N，静止', ink, 15)) +
          (i === 1
            ? t(90, 24, '竖直方向', ink, 15)
            : arrow(i ? 49 : 12, 101, i ? 139 : 64, 101, blue, 2.9, 10) +
              arrow(i ? 311 : 348, 101, i ? 221 : 296, 101, blue, 2.9, 10) +
              t(i ? 81 : 35, 88, i ? '15 N' : '挤压', blue) +
              t(i ? 279 : 323, 88, i ? '15 N' : '挤压', blue))
        )
      },
      [
        [
          '沿竖直方向平衡',
          '书有下滑趋势，夹板两侧都能向上提供静摩擦力。静止时，两侧摩擦力之和要达到书的重力。',
        ],
        [
          '两侧都到上限',
          String.raw`两块板对书的压力大小均为 $N$，两侧的最大静摩擦力之和为 $2\times0.4N$。恰好不滑时等于 $12\,\mathrm{N}$，故每侧最小压力为 $15\,\mathrm{N}$。`,
        ],
      ],
      212
    )
  }

  {
    function signal(x, y, k = 1) {
      return g(
        x,
        y,
        tile(
          -13,
          0,
          [
            '.....00......',
            '....0220.....',
            '....0220.....',
            '...000000....',
            '..03344430...',
            '.0333333330..',
            '011111111110.',
            '.0555555550..',
            '.0544444450..',
            '.0544444450..',
            '.0544444450..',
            '.0555555550..',
            '011111111110.',
            '.0222222220..',
            '..00000000...',
          ],
          pal('ochre'),
          2
        ),
        0,
        k
      )
    }
    const anchor = (x, y) => panel(x - 9, y - 8, 18, 16, 'slate') + bulb(x, y, 3, ink)
    const theta = (Math.atan(0.75) * 180) / Math.PI
    fieldFigure(
      'P03-3',
      '调右绳的方向，怎样拉最省力',
      String.raw`固定左绳方向，灯重 $10\,\mathrm{N}$。移动右端并调绳长，结点始终静止。两根绳的拉力首尾相接，合力竖直向上。`,
      (i) => {
        const a = i * theta,
          T = [12.5, 8, 3.5][i],
          F = [7.5, 6, 7.5][i]
        const x = 300 - 4.8 * T,
          y = 157 - 6.4 * T
        const [u, v] = xy(91, 119, 94, -a)
        return (
          rail(13, 23, 68) +
          panel(36, 33, 9, 21, 'slate') +
          anchor(40, 51) +
          l(40, 51, 91, 119, teal, 2.8) +
          l(91, 119, u, v, brick, 2.8) +
          anchor(u, v) +
          l(91, 119, 91, 137, ink, 2) +
          signal(92, 135, 1.4) +
          dot(91, 119, 4, ink) +
          (i ? dash(91, 119, 185, 119, gray) + arc(91, 119, 26, -a, 0, brick) : '') +
          label(38, 86, '左绳', teal) +
          label(145, 148, '右绳', brick) +
          t(90, 201, '右端拉力 ' + F + ' N', brick, 15) +
          dash(200, 16, 200, 194, light) +
          dash(300, 157, 214, 42.33, gray) +
          (i === 1 ? g(x, y, p('M0 9H9V0', ink, 1.55), -theta) : '') +
          arrow(300, 157, x, y, teal, 2.9, 9) +
          arrow(x, y, 300, 77, brick, 2.9, 9) +
          arrow(300, 157, 300, 77, blue, 2.9, 9) +
          dot(x, y, 3.3, ink) +
          t(273, 31, '首尾相接', ink, 15) +
          label(300, 62, '10 N', blue) +
          t(273, 193, '左绳 ' + T + ' N', teal, 15)
        )
      },
      [
        ['水平拉'],
        [
          '拉到垂直',
          String.raw`绿边的方向固定，合力的终点也固定。红边是从终点到绿边所在直线的线段，垂直时最短。此时右绳拉力为 $6\,\mathrm{N}$。`,
        ],
        [
          '再向上拉',
          String.raw`右绳继续上转，左绳拉力减小，右绳拉力却从最小值回升。两绳的拉力大小不能直接相加。`,
        ],
      ],
      216
    )
    workFigure(
      'P03-3_0',
      '两个共点力分别为 4 N 和 7 N，方向可调',
      (i) => {
        const scale = 17
        const start = 80,
          center = start + scale * 7,
          min = center - scale * 4,
          max = center + scale * 4
        if (i === 2)
          return (
            o(center, 105, scale * 4, 'none', light, 2) +
            dash(start, 105, max + 12, 105, gray) +
            arrow(start, 105, center, 105, blue, 2.9, 9) +
            arrow(center, 105, center, 105 - scale * 4, teal, 2.9, 9) +
            dot(start, 105, 3.2, ink) +
            dot(min, 105, 3.2, brick) +
            dot(max, 105, 3.2, brick) +
            dim(start, 143, min, 143, brick) +
            dim(start, 184, max, 184, brick) +
            t((start + min) / 2, 136, '3 N', brick) +
            label((start + max) / 2, 204, '11 N', brick) +
            label(137, 80, '7 N', blue, 15) +
            label(235, 71, '4 N', teal, 15) +
            t(178, 22, '短箭头的终点绕圆移动', ink)
          )
        if (i === 1)
          return rep(2, (j) => {
            const y = 60 + 81 * j,
              z = j ? min : max
            return (
              t(42, y + 5, j ? '反向' : '同向', ink, 15) +
              arrow(start, y - 3, center, y - 3, blue, 2.9, 9) +
              arrow(center, y + 3, z, y + 3, teal, 2.9, 9) +
              t(111, y - 16, '7 N', blue) +
              t((center + z) / 2, y - 14, '4 N', teal) +
              arrow(start, y + 23, z, y + 23, brick, 2.9, 9) +
              t(z + 9, y + 28, j ? '3 N' : '11 N', brick, 15, 'start')
            )
          })
        return (
          o(124, 125, 80, 'none', light, 1.5) +
          arrow(124, 125, 264, 125, blue, 3, 10) +
          arrow(124, 125, 76, 61, teal, 3, 10) +
          anchor(124, 125) +
          arcArrow(124, 125, 43, -126.87, -6, brick) +
          t(45, 56, '4 N', teal, 15) +
          t(278, 114, '7 N', blue, 15) +
          label(230, 51, '夹角可调', brick, 15) +
          label(230, 181, '同一作用点', ink, 15)
        )
      },
      [
        ['先画极端位置', '把两箭头首尾相接，合力从第一支的起点指向第二支的终点。同向最长，反向最短。'],
        [
          '检查所有方向',
          String.raw`第二支箭头的终点沿圆移动，合力大小在 $|7-4|$ 到 $7+4$ 之间连续变化，含两端。$2\,\mathrm{N}$ 低于下限。`,
        ],
      ],
      216
    )
    function suspension() {
      const e = 69 * Math.sqrt(3)
      return (
        rail(25, 17, 335) +
        panel(53, 26, 253, 8, 'slate') +
        l(180 - e, 33, 180, 102, ink, 2.2) +
        l(180 + e, 33, 180, 102, ink, 2.2) +
        anchor(180 - e, 33) +
        anchor(180 + e, 33) +
        dash(180, 32, 180, 102, gray) +
        arc(180, 102, 43, -150, -90, blue) +
        arc(180, 102, 43, -90, -30, teal) +
        label(146, 55, '60°', blue) +
        label(214, 55, '60°', teal) +
        dot(180, 102, 4, ink) +
        signal(182, 102, 2.1)
      )
    }
    workFigure(
      'P03-3_1',
      '两根绳对称悬挂一盏重 60 N 的灯，每根绳与竖直方向成 60°',
      (i) => {
        if (!i) return suspension() + t(180, 195, '灯重 60 N', ink, 16)
        if (i === 1)
          return (
            dash(180, 36, 180, 105, gray) +
            rep(2, (j) => {
              const x = 180 + (j ? 1 : -1) * 43 * Math.sqrt(3),
                c = j ? teal : blue
              return (
                dash(x, 62, x, 105, c) +
                dash(180, 62, x, 62, c) +
                arrow(180, 105, x, 62, c, 3, 10) +
                arrow(180, 105, x, 105, c, 2.4, 8) +
                t(x + (j ? 9 : -9), 50, 'T', c, 15)
              )
            }) +
            arrow(180, 105, 180, 62, teal, 2.5, 9) +
            arrow(180, 105, 180, 191, brick, 2.5, 9) +
            dot(180, 105, 4, ink) +
            label(180, 47, '各 30 N', teal, 15) +
            label(239, 180, '60 N', brick, 15) +
            t(180, 22, '水平方向相消', ink, 15)
          )
        return (
          arrow(91, 141, 91 + 56 * Math.sqrt(3), 85, teal, 3, 10) +
          dash(91, 85, 91 + 56 * Math.sqrt(3), 85, gray) +
          arrow(91, 141, 91, 85, blue, 2.8, 9) +
          dot(91, 141, 3, ink) +
          arc(91, 141, 28, -90, -30, ink) +
          label(114, 104, '60°', ink) +
          label(61, 111, '30 N', blue, 15) +
          label(183, 119, '60 N', teal, 15) +
          t(176, 41, '单看右绳', ink, 16) +
          t(274, 86, '竖直分量', edge, 14) +
          t(274, 113, '占一半', edge, 15) +
          t(180, 188, 'T cos 60° = 30 N', ink, 16)
        )
      },
      [
        [
          '对称分担重力',
          '两绳的拉力等大。水平分量抵消，竖直分量合起来才与灯的重力平衡，每根绳提供 30 N 的竖直分量。',
        ],
        [
          '反求斜边',
          String.raw`角度从竖直方向量起，拉力的竖直分量为 $T\cos60^\circ$。每根绳的拉力是 $30/0.5=60\,\mathrm{N}$。`,
        ],
      ],
      210
    )
    const gauge = (x, y, a, hue, reading) =>
      g(
        x,
        y,
        crisp(r(0, -1, 13, 2, ink)) +
          panel(10, -9, 68, 18, hue) +
          crisp(
            r(17, -6, 51, 12, ivory) +
              rep(11, (j) => r(20 + 4 * j, -5, 1, j % 5 ? 4 : 7, ink)) +
              r(19 + 8 * reading, -5, 2, 10, brick)
          ) +
          panel(77, -5, 12, 10, 'slate') +
          bulb(94, 0, 5, edge),
        a
      )
    workFigure(
      'P03-3_2',
      '两只测力计垂直牵拉橡皮条结点，示数分别为 3 N 和 4 N',
      (i) => {
        const x = 128,
          y = 128,
          u = 244,
          v = 41
        return (
          l(56, 182, x, y, brick, 5) +
          l(56, 182, x, y, peach, 1.7) +
          anchor(56, 182) +
          t(56, 206, '固定端', ink) +
          (i === 2
            ? dash(x, v, u, v, gray) +
              dash(u, v, u, y, gray) +
              arrow(x, y, u, y, teal, 2.5, 9) +
              arrow(x, y, x, v, blue, 2.5, 9) +
              arrow(x, y, u, v, brick, 3, 11) +
              label(157, 72, '5 N', brick, 15) +
              label(95, 79, '3 N', blue, 15) +
              label(191, 151, '4 N', teal, 15) +
              t(272, 25, '平行四边形对角线', ink)
            : !i
              ? gauge(x, y, -90, 'azure', 3) +
                gauge(x, y, 0, 'jade', 4) +
                p('M128 112h16v16', edge, 1.7) +
                t(95, 78, '3 N', blue, 15) +
                t(180, 159, '4 N', teal, 15) +
                t(261, 71, '两次拉法', ink, 15) +
                t(261, 95, '固定端不动', edge)
              : gauge(x, y, -theta, 'clay', 5) +
                dash(x, y, 265, 25, gray) +
                label(255, 100, '一只测力计', ink, 15) +
                t(262, 126, '记录方向和示数', edge)) +
          bulb(x, y, 4.4, ink) +
          t(107, 121, 'O', ink, 15) +
          (i ? o(x, y, 10, 'none', brick, 1.4) + t(216, 192, '对准原结点 O', brick, 15) : '')
        )
      },
      [
        [
          '固定等效条件',
          '第一次标出结点 O 和两条拉线的方向。换一只测力计后，仍把结点拉到 O。橡皮条长度和方向都相同，弹力才相同。',
        ],
        [
          '比较两个矢量',
          String.raw`按同一比例画对角线，得到 $\sqrt{3^2+4^2}=5\,\mathrm{N}$。把大小和方向都与单只测力计的实测结果比较，允许实验误差。`,
        ],
      ],
      220
    )
    workFigure(
      'P03-3_3',
      '缓慢向右拉起重 12 N 的小球，目标角满足 cos θ = 0.6',
      (i) => {
        if (i === 1)
          return (
            dash(121, 22, 121, 177, gray) +
            arrow(121, 118, 49, 64, teal, 2.8, 10) +
            arrow(121, 118, 193, 118, blue, 2.8, 10) +
            arrow(121, 118, 121, 172, brick, 2.8, 10) +
            dash(49, 64, 121, 64, gray) +
            arrow(121, 118, 121, 64, teal, 2.4, 9) +
            arc(121, 118, 31, -143.13, -90, ink) +
            label(101, 83, 'θ', ink, 15) +
            dot(121, 118, 4, ink) +
            t(45, 46, 'T', teal, 16) +
            label(166, 70, 'T cos θ', teal, 15) +
            t(185, 141, '拉力', blue) +
            t(120, 193, '12 N', brick, 15) +
            t(271, 56, '目标位置', ink, 15) +
            t(271, 94, '竖直分量', edge) +
            t(271, 121, '平衡重力', edge)
          )
        if (i === 2) {
          const { X, Y, axes, point, trace } = graph({
            x1: 58,
            y1: 21,
            y0: 0,
            xt: [0, 30, 53.13],
            yt: [12, 18],
            left: 46,
            right: 299,
            xname: 'θ (°)',
            yname: 'T (N)',
            top: 41,
            bottom: 164,
          })
          const critical = (Math.acos(2 / 3) * 180) / Math.PI,
            end = 90 - theta
          const path = (a, b, c, d) =>
            curve((z) => [X(z), Y(12 / Math.cos((z * Math.PI) / 180))], a, b, c, 2.5, 60, d)
          return (
            axes +
            path(0, critical, teal) +
            path(critical, end, brick, '3 2') +
            point(critical, 18, teal) +
            point(end, 20, brick) +
            dash(X(critical), Y(18), X(critical), Y(0), teal) +
            label(145, 44, '极限 18 N', teal) +
            label(263, 25, '目标需 20 N', brick) +
            t(180, 207, '虚线段超出轻绳承受范围', ink)
          )
        }
        return (
          rail(31, 17, 147) +
          anchor(85, 30) +
          dash(85, 30, 85, 174, gray) +
          dash(85, 30, 197, 114, teal, 2) +
          arc(85, 30, 46, theta, 90, ink) +
          label(113, 92, 'θ', ink, 16) +
          tint(0.55, ball(85, 170, 12, 'azure')) +
          ball(197, 114, 12, 'clay') +
          arrow(210, 114, 292, 114, brick, 2.9, 10) +
          t(262, 102, '水平拉力', brick) +
          t(85, 201, '起点', gray) +
          t(197, 148, '目标位置', ink) +
          t(242, 34, '绳最多承受 18 N', edge, 15) +
          t(242, 62, '目标 cos θ = 0.6', edge)
        )
      },
      [
        [
          '平衡投影',
          String.raw`每个位置都近似平衡。水平力不承担重力，故 $T\cos\theta=12\,\mathrm{N}$。随角度增大，余弦减小，绳子要承受更大的拉力。`,
        ],
        [
          '核对承载力',
          String.raw`目标位置需 $12/0.6=20\,\mathrm{N}$，绳最多承受 $18\,\mathrm{N}$。在到达目标角之前，张力就已达到上限。`,
        ],
      ],
      222
    )
    workFigure(
      'P03-3_4',
      '光滑滑轮两侧绳夹角为 120°，两端静悬相同重物',
      (i) => {
        const root3 = Math.sqrt(3)
        if (i === 2) {
          const h = 78,
            u = (h * root3) / 2
          return (
            dash(180, 19, 180, 161, gray) +
            rep(2, (j) => {
              const x = 180 + (j ? u : -u)
              return (
                arrow(180, 55, x, 94, blue, 3, 10) + dash(x, 94, 180, 133, gray) + t(x, 115, '50 N', blue, 15)
              )
            }) +
            arrow(180, 55, 180, 133, brick, 3, 10) +
            arc(180, 55, 33, 30, 90, teal) +
            label(206, 90, '60°', teal, 14) +
            dot(180, 55, 4, ink) +
            t(180, 28, '水平分量相消', ink, 15) +
            label(180, 156, '合力 50 N', brick, 15) +
            t(180, 195, '每段绳贡献 25 N 的向下分量', ink)
          )
        }
        const y = 46 + (96 - 2.5) / root3 - 2.5 * root3
        return (
          rail(139, 10, 223) +
          panel(174, 20, 12, 28, 'slate') +
          pulley(180, 46, 15) +
          arc(180, 46, 15, -120, -60, teal, 2.6) +
          rep(2, (j) => {
            const s = j ? 1 : -1,
              x = 180 + s * 96,
              z = x + 10 * s
            return (
              panel(x - 6, y - 25, 12, 27, 'slate') +
              pulley(x, y, 10) +
              arc(x, y, 10, j ? -60 : -180, j ? 0 : -120, teal, 2.6) +
              l(180 + s * 7.5, 46 - 7.5 * root3, x + s * 5, y - 5 * root3, teal, 2.6) +
              l(z, y, z, 148, teal, 2.6) +
              panel(z - 20, 148, 40, 26, 'azure') +
              t(z, 196, '50 N', blue, 15) +
              (i
                ? arrow(
                    180 + s * 7.5,
                    46 - 7.5 * root3,
                    180 + s * (7.5 + 35 * root3),
                    81 - 7.5 * root3,
                    brick,
                    2.8,
                    10
                  ) + label(180 + s * 81, 52, '50 N', brick, 15)
                : t(x, 59, '导向', edge))
            )
          }) +
          arc(180, 46 - 10 * root3, 61, 30, 150, ink) +
          label(180, 113, '120°', ink, 16) +
          t(180, 161, i ? '同绳等张力' : '静止', ink, 14)
        )
      },
      [
        [
          '沿同一根绳找力',
          String.raw`重物静止，绳的拉力大小为 $50\,\mathrm{N}$。轻绳通过光滑导向装置，张力大小不变。两段绳都沿切线拉中央滑轮。`,
        ],
        [
          '沿角平分线合成',
          String.raw`把两个力移到作用线的交点。每段绳与竖直向下成 $60^\circ$，所以合力大小为 $2\times 50\cos60^\circ=50\,\mathrm{N}$，竖直向下。`,
        ],
      ],
      214
    )
  }
})()
