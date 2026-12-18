'use strict'
;(() => {
  const {
    t,
    l,
    b,
    p,
    g,
    rep,
    o,
    arrow,
    ink,
    teal,
    rust,
    sky,
    pale,
    gray,
    blue,
    white,
    warm,
    lab,
    wave,
    particle,
    dim,
    split,
    draw,
    dash,
    guide,
    axis,
    arc,
    frame,
    atom,
  } = guideKit
  draw(
    'PS331a',
    '窄束 α 粒子射向金箔，探测屏分布在不同散射角',
    () =>
      arc(185, 74, 61, -150, 150, blue, 5) +
      rep(6, (i) => g(185, 74, o(61, 0, 3, white, blue), -125 + 50 * i)) +
      b(181, 38, 8, 72, '#f7cd74', rust, 1) +
      t(185, 31, '金箔', ink, 13) +
      b(21, 61, 52, 26, warm, rust) +
      t(47, 79, 'α', rust) +
      rep(3, (i) => arrow(78, 67 + i * 7, 171, 67 + i * 7, teal, 1.3)) +
      guide(300, 80, '探测屏', blue)
  )
  const levels = (n) =>
    rep(n, (i) => {
      const y = 129 - 110 * (1 - 1 / (i + 1) ** 2)
      return l(85, y, 247, y, teal, 1.9) + guide(55, y + 5, 'n＝' + (i + 1))
    })
  draw(
    'PS331b',
    '氢原子能级示意，从第二能级跃迁至第一能级',
    () =>
      levels(2) +
      arrow(158, 47, 158, 127, rust, 2.2) +
      t(297, 51, '−3.40 eV') +
      t(297, 134, '−13.6 eV') +
      wave(165, 87, 80, 26, 6, rust) +
      t(274, 92, 'hν', rust)
  )
  draw(
    'PS331c',
    '氢原子的四条能级线，大量氢原子最初处于第四能级',
    () =>
      rep(4, (i) => {
        const y = [126, 77, 46, 24][i]
        return l(92, y, 255, y, i === 3 ? rust : teal, 2) + t(61, y + 4, 'n＝' + (i + 1))
      }) +
      rep(6, (i) => o(110 + 25 * i, 24, 3.7, warm, rust)) +
      guide(299, 28, '初态', rust) +
      guide(214, 145, '示意图，能级间隔未按比例', gray),
    158
  )
  const nucleus = (x, y, s, c = teal) => o(x, y, 26, pale, c) + t(x, y + 6, s, c, 16)
  draw(
    'PS332a',
    '由铀核放出一个 α 粒子，用质量数和电荷数确定子核',
    () =>
      nucleus(77, 73, 'U') +
      t(32, 62, '238') +
      t(35, 90, '92') +
      arrow(115, 73, 173, 73) +
      t(148, 58, '衰变') +
      nucleus(221, 73, 'X') +
      t(186, 59, 'A', rust) +
      t(186, 93, 'Z', rust) +
      t(267, 79, '＋') +
      atom(320, 73, 'He', 18, rust, warm) +
      guide(296, 60, '4') +
      guide(296, 94, '2'),
    140
  )
  draw(
    'PS332b',
    '一个中子转化为质子，另有电子和反中微子射出',
    () =>
      nucleus(80, 75, 'n') +
      arrow(109, 75, 193, 75, ink) +
      o(198, 75, 3.5, ink) +
      rep(3, (i) => {
        const y = 28 + 47 * i
        return (
          arrow(200, 75, 246, y, [rust, blue, teal][i]) +
          atom(264, y, ['p', 'e⁻', 'ν̅ₑ'][i], 15, [rust, blue, teal][i], white) +
          guide(316, y + 5, ['质子', '电子', '反中微子'][i])
        )
      })
  )
  draw(
    'PS333a',
    '按半衰期把九天分为三个相同时间段，区分剩余和已经衰变的母核',
    () =>
      arrow(38, 65, 324, 65, ink) +
      rep(
        4,
        (i) => o(50 + 83 * i, 65, 4.5, white, i === 3 ? rust : teal) + t(50 + 83 * i, 91, i * 3 + ' 天')
      ) +
      t(50, 41, '80 mg', teal) +
      t(293, 41, '剩余 ？', rust) +
      guide(171, 125, '问已衰变的量'),
    141
  )
  draw(
    'PS333b',
    '三种射线以相同入射方向进入磁场，磁场垂直纸面',
    () =>
      frame(157, 16, 161, 119, 5, 4) +
      rep(3, (i) => {
        const y = 36 + 39 * i
        return t(55, y + 5, ['α', 'β⁻', 'γ'][i]) + arrow(75, y, 157, y, [rust, blue, teal][i], 2.1)
      }) +
      t(333, 85, 'B', blue)
  )
  draw(
    'PS334a',
    '用二十个符号表示核子个数，求每个核子的平均结合能',
    () =>
      rep(20, (i) => o(43 + (i % 5) * 21, 38 + Math.floor(i / 5) * 22, 8, pale, teal)) +
      guide(85, 133, '20 个核子') +
      t(251, 51, '总结合能') +
      lab(251, 84, '160 MeV', 107, true) +
      guide(251, 130, '平均值 ？', rust)
  )
  draw(
    'PS334b',
    '反应前后静质量总和比较，给出质量差',
    () =>
      rep(2, (i) => {
        const y = 35 + 51 * i
        return (
          guide(46, y + 5, i ? '反应后' : '反应前') +
          b(86, y - 11, 164 - 54 * i, 22, i ? warm : pale, i ? rust : teal, 2)
        )
      }) +
      p('M118 19L126 51M118 70L126 102', white, 13) +
      p('M113 19L121 51M123 19L131 51M113 70L121 102M123 70L131 102', gray, 1.3) +
      dash(250, 51, 250, 109) +
      dash(196, 97, 196, 109) +
      dim(196, 111, 250, '相差 0.0100 u'),
    145
  )
  draw('PS335a', '入射粒子波与两个尺寸不同的待分辨结构', () =>
    rep(2, (i) => {
      const y = 39 + 68 * i,
        r = i ? 9 : 21
      return (
        wave(35, y, 131, 44, 12, teal) +
        arrow(174, y, 218, y, ink) +
        o(259, y, r, i ? warm : pale, i ? rust : teal) +
        guide(317, y + 5, i ? '更小' : '原结构')
      )
    })
  )
  draw(
    'PS341a',
    '光子照射金属表面，观察光电子最大初动能',
    () =>
      b(52, 101, 256, 34, sky, blue) +
      t(180, 124, '金属　W₀＝2.3 eV') +
      g(84, 35, wave(0, 0, 93, 20, 5, rust) + arrow(93, 0, 112, 0, rust), 35) +
      guide(80, 22, '3.1 eV', rust) +
      arrow(181, 95, 251, 39, teal) +
      particle(265, 29, '−', 12) +
      guide(269, 79, 'Eₖₘ ＝ ？', teal)
  )
  draw(
    'PS341b',
    '遏止电压对频率的直线图，标出两个点间的差值',
    () =>
      axis(52, 122, 311, 16, 'ν', 'Uₛ') +
      l(90, 122, 297, 17, teal, 2.4) +
      p('M124 104.75H267V32.22', rust, 1.55, 'none', '4 3') +
      o(124, 104.75, 4, warm, rust) +
      o(267, 32.22, 4, warm, rust) +
      t(303, 76, 'ΔUₛ', rust) +
      t(194, 99, 'Δν', rust)
  )
  draw(
    'PS342a',
    '电子由静止经电势差加速，比较两种电压下的物质波波长',
    () =>
      rep(2, (i) => {
        const x = 23 + 173 * i
        return g(
          x,
          0,
          b(4, 35, 7, 74, sky, blue, 1) +
            b(122, 35, 7, 74, warm, rust, 1) +
            particle(34, 70, '−', 11) +
            arrow(52, 70, 107, 70, teal) +
            t(66, 23, i ? '9U' : 'U', i ? rust : ink) +
            t(66, 134, i ? 'λ′ ＝ ？' : 'λ') +
            guide(8, 25, '−', blue) +
            guide(125, 25, '＋', rust)
        )
      }) + split()
  )
})()
