'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    line,
    pine,
    teal,
    brick,
    orange,
    rust,
    sun,
    rep,
    p,
    l,
    layer,
    r,
    sub,
    label,
    tag,
    dash,
    arrow,
    vec,
    dim,
    curve,
    ball,
    panel,
  } = islandInk
  const { coast, pier, rail, cart } = inkMachines

  fieldFigure(
    'P05-2',
    '同一时刻，两球在同一高度',
    '每隔 T 记录两球的位置。两球离起点的竖直落差之比均为 1∶4∶9，平抛球的水平间隔相同。',
    (stage) => {
      const d = stage === 1 ? 48 : 72,
        yo = 43,
        H = 117,
        ox = 101
      const x = (k) => ox + d * k,
        y = (k) => yo + (H * k * k) / 9
      const land = 167
      return (
        coast(land) +
        pier(0, land, 360, 17) +
        layer(
          'stand',
          panel(2, 50, 17, 117, 'slate') +
            rail(0, 49, 38, 7) +
            rail(71, 49, 101, 7) +
            r(74, 56, 6, 111, edge) +
            r(75, 56, 2, 110, light)
        ) +
        layer(
          'guides',
          rep(4, (i) => dash(43, y(i), x(i), y(i), i === 3 ? pine : '#578584', 1.2, '4 3')) +
            rep(3, (i) => dash(x(i + 1), yo, x(i + 1), y(i + 1), '#6c999c', 1.2, '3 4'))
        ) +
        curve((i) => [x(i), y(i)], 0, 3, teal, 2.25) +
        rep(
          4,
          (i) =>
            layer('drop-' + i, ball(43, y(i), 6.4, 'clay')) +
            layer('throw-' + i, ball(x(i), y(i), 6.4, 'jade'))
        ) +
        rep(3, (i) =>
          tag(116, y(i + 1) + 4, `${i === 0 ? '' : i + 1}T`, i < 2 ? edge : pine, 12, 28, '#f4faf3')
        ) +
        label(43, 24, '自由落体', brick) +
        (stage === 2 ? '' : label(97, 24, '平抛', pine)) +
        arrow(110, yo, x(1) - 5, yo, teal, 2.2) +
        label(119 + d * 0.3, yo - 7, stage === 1 ? '2v₀/3' : 'v₀', pine, 13) +
        (stage === 2
          ? rep(3, (i) => dim(x(i), 21, x(i + 1), 21, pine) + sub((x(i) + x(i + 1)) / 2, 15, 'Δx', pine))
          : tag(274, 23, '竖直初速度均为 0', ink, 13, 128)) +
        (stage === 1 ? dash(317, land - 27, 317, land, gray) + tag(302, land - 32, '原落点', gray, 12) : '')
      )
    },
    [
      ['同时释放'],
      ['减小初速', '只把平抛初速度减到原来的三分之二。落地时刻仍是 3T，水平射程缩短为原来的三分之二。'],
      ['比较间距', '相邻时刻的水平位移都为 v₀T，竖直方向每段新增的落差之比是 1∶3∶5。'],
    ]
  )
  fieldFigure(
    'P14-2',
    '两辆等质量小车对碰',
    '向右为正。动量守恒给出两车末速度之和为 2 m/s。粘在一起后，两车各以 1 m/s 向右运动。',
    (index) => {
      const contact = index === 1,
        elastic = index === 2
      const a = contact ? 150 : elastic ? 110 : 174,
        b = contact ? 210 : elastic ? 222 : 234
      return (
        rail(14, 65, 346) +
        rail(14, 159, 346) +
        cart(88, 65, 'jade', '甲') +
        cart(286, 65, 'clay', '乙') +
        tag(38, 21, '碰前', ink, 13, 44, '#e0eee9') +
        vec(119, 50, 203, 50, '+3 m/s', 162, 34, teal) +
        vec(255, 50, 227, 50, '−1 m/s', 235, 34, rust) +
        cart(a, 159, 'jade', '甲') +
        cart(b, 159, 'clay', '乙') +
        tag(38, 111, contact ? '接触' : '碰后', ink, 13, 44, '#e0eee9') +
        (contact
          ? vec(a, 122, a - 56, 122, '乙对甲', a - 28, 112, rust) +
            vec(b, 122, b + 56, 122, '甲对乙', b + 28, 112, teal) +
            p('M180 137l-5 -10 5 1 -3 -12 10 14 -6 -1 2 8', orange, 1.6, sun)
          : elastic
            ? vec(a - 31, 143, a - 59, 143, '−1 m/s', a - 55, 132, teal) +
              vec(b + 31, 143, b + 115, 143, '+3 m/s', b + 54, 125, rust)
            : vec(b + 31, 143, b + 59, 143, '+1 m/s', b + 33, 125, pine) +
              p('M191 125v-6h26v6', edge, 1.5) +
              label(204, 111, '粘连', gray, 13)) +
        l(17, 88, 343, 88, line, 1.2, '4 4')
      )
    },
    [
      ['粘在一起'],
      [
        '碰撞瞬间',
        '两车受到的相互作用力等大反向，作用时间相同。两个冲量在全系统中相消，单独一辆车的动量会改变。',
      ],
      ['弹性正碰', '改成完全弹性正碰。两车质量相同，动量和动能都守恒，碰后交换速度。'],
    ]
  )
})()
