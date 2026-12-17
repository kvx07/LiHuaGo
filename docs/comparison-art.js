'use strict'
const comparisonArt = Object.create(null)
function pairedFigure(pair, i) {
  if (i === 2 || !comparisonArt[pair.id]) return ''
  return figureFrame(comparisonArt[pair.id](i), '放大' + pair.tasks[i].caption + '图示')
}
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
  } = plateKit
  const plot = (name, body, y = 'U', x = 'I') =>
    pic(
      name,
      grid(67, 15, 228, 84, 38, 21) +
        arrow(67, 99, 311, 99, gray) +
        arrow(67, 99, 67, 6, gray) +
        t(44, 17, y) +
        t(324, 104, x) +
        t(56, 114, 'O', gray, 13) +
        body,
      121
    )
  comparisonArt['P12-3'] = (i) =>
    i
      ? plot(
          '两张图上的截距。图Ⅰ的纵轴读数为 1.80 V，图Ⅱ的横轴读数为 0.40 A。',
          l(67, 17, 272.2, 99, teal, 2.6) +
            l(67, 21.56, 295, 99, rust, 2.6) +
            o(67, 17, 3, teal, teal) +
            t(54, 38, '1.80', teal, 13, 'end') +
            o(295, 99, 3, rust, rust) +
            t(295, 116, '0.40', rust) +
            t(135, 78, '图Ⅰ', teal) +
            t(226, 52, '图Ⅱ', rust),
          'U/V',
          'I/A'
        )
      : plot(
          '修正横坐标，在同一电压下横坐标增加 U 除以电压表内阻。',
          l(67, 30, 260, 99, ink, 2) +
            o(130, 52.5, 4, teal, teal) +
            arrow(138, 52.5, 209, 52.5, rust) +
            o(214, 52.5, 4, white, rust) +
            t(181, 37, '＋U/Rᵥ', rust, 15) +
            t(120, 75, 'I', ink) +
            t(236, 76, 'I＋U/Rᵥ', rust)
        )
  comparisonArt['P15-2'] = (i) =>
    i
      ? pic(
          '纵轴为线长 l，横轴为周期平方。画直线时没有要求经过原点。',
          grid(62, 12, 238, 91, 34, 22.75) +
            arrow(62, 84, 314, 84, gray) +
            arrow(62, 108, 62, 6, gray) +
            t(43, 15, 'l') +
            t(331, 90, 'T²') +
            t(48, 99, 'O', gray) +
            l(62, 103, 296, 13, teal, 2) +
            rep(5, (i) => o(127 + 39 * i, 78 - 15 * i, 4, white, teal, 2)) +
            l(62, 103, 35, 103, rust, 1.5, '3 3') +
            t(25, 109, '?', rust, 16),
          121
        )
      : pic(
          '悬点到球顶之间是线长 l。球顶到球心还隔着半径 r。',
          p('M89 14H245', ink, 3) +
            rep(15, (j) => l(96 + 10 * j, 14, 103 + 10 * j, 7, gray, 1)) +
            o(157, 14, 3, ink) +
            l(157, 14, 157, 73) +
            o(157, 93, 20, warm, rust, 2) +
            o(157, 93, 3, rust, rust) +
            l(157, 73, 157, 93, rust) +
            l(157, 73, 214, 73, gray, 1, '4 4') +
            l(157, 93, 214, 93, gray, 1, '4 4') +
            p('M210 14v59m-5 0h10', teal, 1.6) +
            l(210, 73, 210, 93, rust, 1.6) +
            t(226, 49, 'l', teal, 16) +
            t(226, 87, 'r', rust, 16) +
            t(118, 99, '球心', rust, 14, 'end') +
            t(135, 41, '悬点', teal, 14, 'end'),
          121
        )
})()
