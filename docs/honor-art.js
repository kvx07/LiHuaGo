'use strict'
// Twelve locally drawn emblems, each earned from a different kind of evidence.
const honorCrest = (() => {
  const { sheet, paint, colors } = dockArt
  const { night, surf, foam, silver, beam, orange, red } = colors
  const slate = '#254054',
    gold = '#ffce74',
    steel = '#548b95'
  const ink = '#15283b',
    sand = '#efbd6b',
    bronze = '#b66941',
    clay = '#7e433d',
    paper = '#fff8d6',
    copper = '#b35537',
    blue = '#316880',
    leaf = '#78d686',
    wine = '#703a43',
    sea = '#247f7c',
    lime = '#94dfbe',
    glass = '#8fd7e6',
    moon = '#e4eddb',
    teal = '#337769'
  const cache = new Map()
  function glyph(b, k) {
    const { r, line, pt, oval, poly } = b
    function cross(x, y, c, d = 2) {
      r(x - d, y, d * 2 + 1, 1, c)
      r(x, y - d, 1, d * 2 + 1, c)
    }
    function flag(x, y, c) {
      r(x, y, 2, 15, sand)
      pt(x, y - 1, paper)
      poly([x + 2, y, x + 13, y + 3, x + 2, y + 7], c)
      r(x + 2, y + 1, 3, 1, paper)
    }
    if (k === 0) {
      oval(16, 15, 9, 9, sand)
      oval(16, 15, 8, 8, ink)
      oval(16, 15, 7, 7, teal)
      for (const d of [-1, 1]) {
        r(16, 15 + 6 * d, 1, 2, moon)
        r(16 + 6 * d, 15, 2, 1, moon)
      }
      poly([10, 21, 13, 12, 22, 9, 18, 18], ink)
      poly([10, 21, 14, 13, 18, 17], paper)
      poly([14, 13, 22, 9, 18, 17], orange)
      r(15, 14, 3, 3, ink)
      pt(16, 15, sand)
    }
    if (k === 1) {
      line(10, 20, 20, 10, ink, 4)
      line(10, 20, 20, 10, glass, 3)
      line(11, 21, 21, 11, paper)
      oval(20, 11, 5, 5, glass)
      oval(22, 9, 3, 3, ink)
      line(21, 9, 23, 6, ink, 2)
      oval(11, 21, 3, 3, blue)
      oval(11, 20, 3, 3, glass)
      r(10, 19, 2, 2, ink)
      cross(10, 10, beam)
      pt(22, 20, moon)
    }
    if (k === 2) {
      flag(15, 6, orange)
      poly([5, 23, 13, 14, 20, 14, 27, 23], glass)
      poly([12, 16, 14, 14, 18, 14, 21, 17, 17, 18, 15, 17], paper)
      poly([6, 23, 13, 18, 15, 20, 18, 17, 26, 23], teal)
      r(6, 23, 21, 2, leaf)
      pt(21, 9, sand)
    }
    if (k === 3) {
      poly([6, 19, 8, 16, 21, 8, 25, 12, 11, 21, 6, 22], paper)
      poly([11, 17, 19, 10, 23, 14, 12, 21], sand)
      line(12, 18, 19, 12, bronze)
      line(20, 10, 23, 13, red, 3)
      r(6, 20, 2, 2, orange)
      line(16, 21, 19, 23, leaf, 2)
      line(19, 23, 24, 17, leaf, 2)
      cross(9, 11, beam)
    }
    if (k === 4) {
      r(15, 7, 2, 16, sand)
      r(11, 22, 10, 2, sand)
      r(6, 10, 20, 2, paper)
      for (const x of [9, 22]) {
        line(x, 11, x - 4, 17, silver)
        line(x, 11, x + 4, 17, silver)
        r(x - 4, 17, 9, 1, paper)
        r(x - 3, 18, 7, 2, x === 9 ? orange : glass)
      }
      oval(16, 10, 2, 2, bronze)
      pt(15, 9, beam)
    }
    if (k === 5) {
      poly([13, 7, 19, 7, 19, 13, 25, 23, 23, 25, 8, 25, 7, 23, 13, 13], paper)
      poly([14, 9, 18, 9, 18, 13, 23, 22, 22, 23, 10, 23, 9, 22, 14, 13], blue)
      poly([10, 22, 13, 17, 20, 17, 23, 22, 22, 23, 11, 23], lime)
      r(12, 7, 8, 2, glass)
      cross(23, 9, beam)
      pt(10, 12, foam)
      pt(14, 19, paper)
      r(16, 14, 2, 2, paper)
    }
    if (k === 6) {
      for (const d of [-3, 0, 3]) {
        const x = 16 + d * 2
        r(x - 3, 13, 7, 9, ink)
        r(x - 2, 14, 5, 7, d === 0 ? orange : surf)
        r(x - 2, 14, 4, 1, foam)
        r(x - 2, 20, 5, 1, steel)
      }
      line(6, 15, 11, 9, paper, 2)
      line(12, 9, 20, 9, paper, 2)
      line(17, 6, 21, 9, paper, 2)
      line(17, 13, 21, 10, paper, 2)
      r(7, 23, 18, 1, gold)
    }
    if (k === 7) {
      r(9, 7, 14, 17, bronze)
      r(9, 7, 12, 16, paper)
      r(8, 6, 14, 3, sand)
      r(8, 6, 12, 1, paper)
      for (let i = 0; i < 3; i++) r(11, 11 + i * 3, i === 2 ? 3 : 7, 1, slate)
      oval(21, 20, 5, 5, sea)
      line(18, 19, 20, 21, paper, 2)
      line(20, 21, 24, 17, paper, 2)
    }
    if (k === 8) {
      r(10, 9, 12, 15, paper)
      for (let j = 0; j < 12; j++) {
        const x = j < 6 ? j : 11 - j
        r(11 + x, 10 + j, 10 - 2 * x, 1, sea)
      }
      r(8, 7, 16, 3, bronze)
      r(8, 7, 15, 2, sand)
      r(8, 22, 16, 3, bronze)
      r(8, 22, 16, 1, beam)
      poly([11, 21, 16, 17, 21, 21], gold)
      poly([13, 12, 19, 12, 16, 15], sand)
      r(16, 15, 1, 5, beam)
      cross(23, 13, moon, 1)
    }
    if (k === 9) {
      for (const [x, y] of [
        [9, 19],
        [22, 19],
        [16, 8],
      ])
        line(16, 15, x, y, moon, 2)
      for (const [x, y, c] of [
        [9, 20, surf],
        [22, 20, orange],
        [16, 8, gold],
        [16, 15, paper],
      ]) {
        oval(x, y, 4, 4, ink)
        oval(x, y, 3, 3, c)
        pt(x - 1, y - 1, paper)
      }
      cross(7, 12, foam, 1)
      cross(23, 11, foam, 1)
    }
    if (k === 10) {
      r(13, 8, 7, 4, gold)
      r(14, 8, 2, 4, paper)
      poly([10, 9, 16, 4, 23, 9], orange)
      r(11, 12, 11, 2, blue)
      r(13, 13, 7, 9, paper)
      r(12, 21, 9, 3, paper)
      r(13, 15, 7, 3, red)
      r(10, 23, 13, 1, blue)
      for (let i = 0; i < 3; i++) {
        r(6 + i * 2, 23 + i, 8, 1, surf)
        r(18 + i, 23 + i, 6, 1, glass)
      }
      r(8, 10, 4, 1, beam)
      r(21, 10, 5, 1, beam)
    }
    if (k === 11) {
      oval(16, 15, 9, 9, surf)
      oval(16, 15, 7, 7, blue)
      poly([10, 11, 15, 9, 18, 10, 15, 13, 14, 17, 9, 14], leaf)
      poly([18, 15, 22, 13, 21, 18, 17, 21], lime)
      line(7, 20, 24, 9, bronze, 2)
      line(7, 20, 24, 9, paper)
      cross(9, 20, beam, 2)
      cross(22, 10, beam, 3)
    }
  }
  function make(k, earned) {
    const cv = sheet(32, 36),
      b = paint(cv)
    const { r, pt, oval, line, poly } = b
    const accent = [teal, blue, wine, copper][k % 4]
    const shape = (x, y, c) => {
      r(x + 6, y, 20, 30, c)
      r(x + 3, y + 2, 26, 26, c)
      r(x + 1, y + 5, 30, 20, c)
    }
    // A stepped brass rim and two stitched fabric tails.
    poly([7, 22, 25, 22, 28, 35, 20, 32, 16, 36, 12, 32, 4, 35], ink)
    poly([8, 25, 24, 25, 26, 33, 20, 30, 16, 34, 12, 30, 6, 33], accent)
    r(9, 29, 2, 2, gold)
    r(22, 29, 2, 2, gold)
    shape(0, 1, ink)
    shape(0, 0, ink)
    for (const [d, c] of [
      [0, bronze],
      [1, sand],
      [2, ink],
    ]) {
      r(7 + d, 1 + d, 18 - d * 2, 28 - d * 2, c)
      r(4 + d, 3 + d, 24 - d * 2, 24 - d * 2, c)
      r(2 + d, 6 + d, 28 - d * 2, 18 - d * 2, c)
    }
    r(10, 1, 11, 1, paper)
    r(4, 3, 6, 1, paper)
    oval(16, 15, 12, 12, accent)
    oval(16, 15, 11, 11, ink)
    oval(16, 16, 10, 10, slate)
    for (const [x, y] of [
      [5, 5],
      [26, 5],
      [5, 24],
      [26, 24],
    ]) {
      pt(x, y, clay)
      pt(x, y - 1, moon)
    }
    glyph(b, k)
    if (!earned) {
      const map = b.c.getImageData(0, 0, 32, 36)
      const p = map.data
      for (let i = 0; i < p.length; i += 4) {
        const gray = p[i] * 0.22 + p[i + 1] * 0.66 + p[i + 2] * 0.12
        p[i] = gray * 0.59 + 68
        p[i + 1] = gray * 0.59 + 83
        p[i + 2] = gray * 0.57 + 82
      }
      b.c.putImageData(map, 0, 0)
    }
    return cv.toDataURL()
  }
  return (k, earned = true, size = 62) => {
    const code = k + (earned ? 0 : 20)
    if (!cache.has(code)) cache.set(code, make(k, earned))
    return `<img class="honor-crest" alt="" width="${size}" height="${Math.round(size * 1.125)}" src="${cache.get(code)}">`
  }
})()
