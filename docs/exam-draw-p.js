'use strict'
function examVisualP(item) {
  return examScenes[item.key]?.plate(0) || ''
}
function passageAtA() {
  const {
    g,
    p,
    f,
    rep,
    l,
    dim,
    label,
    t,
    dot,
    ink,
    edge,
    teal,
    rust,
    brick,
    gray,
    warm,
    mint,
    light,
    layer,
  } = islandInk
  const { rail } = inkMachines
  // One board, two possible upper ends. The common downhill end stays
  // exactly one L uphill from A in both cases.
  const a = Math.atan(0.4),
    L = 60,
    at = 3.4 * L,
    x = 18,
    y = 44
  const px = (s) => x + Math.cos(a) * s
  const py = (s) => y + Math.sin(a) * s
  const onTrack = (s, v, picture) =>
    g(px(s) - Math.sin(a) * v, py(s) + Math.cos(a) * v, picture, (a * 180) / Math.PI)
  const z = px(5.6 * L)
  return (
    p('M18 44V' + py(5.6 * L) + 'H' + z + 'Z', ink, 1.6, '#deeee8') +
    rep(6, (i) => l(34 + i * 38, 65 + i * 15.2, 34 + i * 38, py(5.6 * L) - 4, light, 1.4)) +
    onTrack(0, 0, rail(0, 0, 5.6 * L - 11, 5)) +
    layer('extension', onTrack(0.4 * L, -19, p('M0 19V0H60V19', teal, 1.7, '#e0f3e7', '5 3'))) +
    layer('board', onTrack(1.4 * L, -19, shelfPart())) +
    onTrack(0.4 * L, -29, dim(0, 0, 120, 0, teal)) +
    label(119, 30, '长板 2L', teal, 14) +
    onTrack(1.4 * L, -1, dim(0, 12, 60, 12, rust)) +
    label(116, 118, '短板 L', brick) +
    layer(
      'gap',
      onTrack(
        2.4 * L,
        -22,
        dim(0, 0, L, 0, ink) + l(0, 1, 0, 18, gray, 1, '3 3') + l(L, 1, L, 18, gray, 1, '3 3')
      )
    ) +
    label(191, 78, 'L', ink, 15) +
    dot(px(at), py(at), 4, ink) +
    label(px(at) + 14, py(at) - 9, 'A', ink, 16) +
    t(54, 152, '光滑斜面', edge, 13) +
    t(268, 29, '下端起点相同', ink, 14) +
    t(268, 50, '比较通过 A 的时长', gray, 13)
  )
  function shelfPart() {
    return (
      p('M0 0H60V18H0Z', brick, 1.5, warm) +
      l(2, 3, L - 2, 3, '#fffefa', 2) +
      l(3, 14, L - 2, 14, '#ebb980', 2) +
      l(7, 6, 22, 6, '#ebb980', 1.5) +
      l(32, 10, 54, 10, '#ebb980', 1.5)
    )
  }
}
