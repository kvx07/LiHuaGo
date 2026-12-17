'use strict'
// 24px instrument badges share the chapter palette and can be printed at any size.
function paintApparatus(i, kit) {
  const {
    ink,
    shade,
    steel,
    silver,
    glass,
    ivory,
    light,
    lemon,
    gold,
    ochre,
    coral,
    scarlet,
    peach,
    teal,
    jade,
    mint,
    lime,
    fern,
    leaf,
    sky,
    blue,
    ocean,
    cyan,
    violet,
    lilac,
    plum,
    dot,
    rect,
    line,
    stroke,
    oval,
    ring,
    box,
    ball,
    bolt,
    arrow,
    molecule,
    beaker,
    bottle,
  } = kit
  function cart(x, y, c, d) {
    box(x, y, 10, 6, c, d)
    for (const dx of [2, 7]) ring(x + dx, y + 6, 2, ink, silver)
  }
  function strip(x, y, w) {
    box(x, y, w, 6, ivory, gold)
    for (let a = 2; a < w - 1; a += 2) rect(x + a, y, 1, a % 4 ? 2 : 3, ink)
  }
  function meter(x, y) {
    box(x, y, 14, 11, ivory, steel)
    for (let v = 0; v < 5; v++) dot(x + 3 + 2 * v, y + (v === 0 || v === 4 ? 4 : 3), shade)
    line(x + 7, y + 8, x + 10, y + 4, coral)
    rect(x + 5, y + 7, 4, 2)
    for (const v of [2, 10]) rect(x + v, y + 11, 2, 2)
  }
  function tube(x, y, col, c, vol = 7) {
    box(x, y, 7, 16, glass, silver)
    rect(x + 1, y + 15 - vol, 5, vol, col)
    rect(x + 5, y + 15 - vol, 1, vol, c)
    rect(x + 1, y + 14, 5, 1, c)
    rect(x - 1, y, 9, 2)
    rect(x + 1, y, 5, 1, silver)
    rect(x + 2, y + 2, 1, 10, light)
    rect(x, y + 15, 7, 1, null)
    rect(x + 1, y + 15, 5, 1)
    rect(x + 2, y + 15, 3, 1, c)
    rect(x + 2, y + 16, 3, 1)
  }
  function bubbles(x, y, col) {
    ring(x, y, 1, col, light)
    ring(x + 3, y - 4, 1, col, light)
    dot(x - 1, y - 6, ink)
  }
  switch (i) {
    case 0:
      box(1, 6, 8, 8, teal, jade)
      box(12, 6, 10, 8, gold, ochre)
      box(2, 12, 20, 7, ivory, silver)
      for (const k of [4, 6, 9, 13, 19]) dot(k, 15, k === 9 ? coral : ink)
      for (const k of [4, 15]) rect(k, 7, 2, 2, lemon)
      rect(1, 19, 22, 1)
      break
    case 1:
      box(3, 2, 17, 4, silver, steel)
      rect(5, 5, 2, 15)
      rect(6, 6, 1, 13, silver)
      for (let j = 0; j < 4; j++) stroke([13, 5 + 2 * j, 11, 6 + 2 * j, 15, 6 + 2 * j, 14, 7 + 2 * j], shade)
      box(9, 14, 9, 6, gold, ochre)
      rect(2, 20, 20, 2)
      rect(13, 13, 1, 2)
      break
    case 2:
      stroke([3, 11, 10, 4, 20, 11, 10, 19, 3, 11], steel)
      arrow(3, 11, 10, 4, blue)
      arrow(3, 11, 10, 19, jade)
      arrow(3, 11, 21, 11, coral)
      ball(4, 11, 3, lemon, gold)
      dot(20, 11, ink)
      break
    case 3:
      rect(1, 18, 22, 2)
      cart(4, 9, mint, teal)
      arrow(13, 8, 22, 8, coral)
      for (let j = 0; j < 2; j++) rect(2 + j, 6 - j * 2, 6 - j * 2, 1, steel)
      break
    case 4:
      box(9, 2, 7, 19, ivory, silver)
      for (const y of [4, 6, 9, 13, 18]) dot(12, y)
      box(6, 15, 13, 7, gold, ochre)
      arrow(5, 4, 5, 12, teal)
      rect(10, 17, 5, 2, ink)
      break
    case 5:
      box(1, 9, 9, 12, steel, shade)
      box(3, 13, 5, 8, glass, sky)
      ball(6, 6, 3, peach, coral)
      for (const [x, y] of [
        [11, 6],
        [14, 7],
        [16, 9],
        [18, 12],
        [19, 15],
      ])
        dot(x, y, teal)
      ball(20, 19, 2, gold, coral)
      rect(14, 21, 9, 1, ink)
      break
    case 6:
      oval(12, 13, 10, 7)
      oval(12, 13, 9, 6, steel)
      oval(12, 12, 9, 6, silver)
      oval(12, 12, 7, 4, ivory)
      line(12, 12, 19, 11)
      ball(12, 12, 2, teal, jade)
      ball(19, 10, 3, gold, coral)
      arrow(5, 7, 13, 5, blue)
      break
    case 7:
      rect(7, 3, 11, 16)
      rect(8, 4, 9, 12, sky)
      rect(15, 4, 2, 14, blue)
      rect(10, 19, 1, 4)
      rect(15, 19, 1, 3)
      oval(12, 4, 5, 2, ink)
      oval(12, 4, 4, 1, silver)
      rect(8, 6, 1, 10, glass)
      rect(9, 10, 6, 1)
      rect(11, 8, 1, 5)
      rect(5, 5, 1, 8, coral)
      break
    case 8:
      strip(2, 6, 20)
      rect(3, 3, 2, 15)
      rect(5, 12, 2, 4)
      rect(4, 16, 2, 3)
      box(10, 4, 7, 10, silver, steel)
      rect(10, 14, 3, 4)
      rect(9, 15, 1, 4)
      rect(13, 5, 2, 6, light)
      ball(7, 19, 2, mint, jade)
      break
    case 9:
      box(2, 8, 20, 9, coral, scarlet)
      for (let j = 3; j < 22; j += 2) rect(j, 9, 1, 7, gold)
      for (const x of [3, 17]) box(x, 5, 4, 15, silver, steel)
      rect(6, 19, 14, 1)
      dot(15, 5, blue)
      break
    case 10:
      box(4, 1, 16, 21, teal, shade)
      meter(5, 2)
      ring(12, 17, 3, ink, silver)
      line(11, 18, 13, 16)
      dot(6, 19, coral)
      dot(17, 19)
      break
    case 11:
      for (const x of [2, 10]) {
        box(x, 5, 7, 14, teal, jade)
        box(x, 4, 7, 6, gold, ochre)
        rect(x + 2, 2, 3, 2)
        rect(x + 2, 11, 1, 5, glass)
      }
      box(12, 10, 10, 12, ivory, silver)
      bolt(16, 14, coral)
      break
    case 12:
      cart(1, 9, gold, ochre)
      cart(13, 9, sky, ocean)
      rect(1, 18, 22, 2)
      for (const x of [8, 12, 16]) line(x, 3, 12 + (x - 12) / 2, 7, coral)
      break
    case 13:
      box(2, 2, 20, 4, silver, steel)
      line(11, 5, 17, 17)
      for (let y = 7; y < 19; y += 2) dot(11, y, steel)
      ball(17, 17, 4, gold, coral)
      arrow(3, 16, 10, 20, jade)
      break
    case 14:
      box(3, 7, 18, 10, sky, cyan)
      line(4, 2, 10, 8, coral, 2)
      line(10, 8, 13, 15, scarlet, 2)
      line(13, 15, 19, 21, coral, 2)
      for (let y = 3; y <= 14; y += 2) dot(10, y, shade)
      line(17, 9, 15, 11, light)
      break
    case 15:
      box(1, 5, 22, 13, shade, ink)
      for (let x = 4; x < 22; x += 4) {
        rect(x, 6, 2, 11, scarlet)
        rect(x, 6, 1, 11, peach)
      }
      strip(2, 15, 20)
      break
    case 16:
      box(2, 8, 16, 8, blue, ocean)
      box(10, 8, 8, 8, coral, scarlet)
      for (let x = 14; x <= 20; x += 3) {
        oval(x, 12, 2, 8, ink)
        oval(x, 12, 1, 7, gold)
      }
      arrow(3, 5, 10, 5, teal)
      break
    case 17:
      box(4, 3, 16, 18, steel, shade)
      box(8, 6, 8, 12, null, silver, null)
      for (let j = 0; j < 5; j++) {
        box(2, 5 + 3 * j, 7, 4, peach, coral)
        if (j !== 0 && j !== 4) box(15, 5 + 3 * j, 7, 4, gold, ochre)
      }
      break
    case 18:
      ring(12, 12, 8, ink, lemon)
      stroke([7, 12, 9, 9, 11, 15, 13, 9, 15, 15, 17, 12], scarlet)
      arrow(1, 1, 7, 7, teal)
      arrow(6, 0, 11, 5, teal)
      rect(9, 20, 1, 3)
      rect(15, 20, 1, 3)
      break
    case 19:
      box(2, 5, 20, 17, sky, cyan)
      oval(12, 14, 8, 6, mint)
      oval(10, 12, 6, 5, lime)
      for (let x = 6; x < 22; x += 4) rect(x, 6, 1, 15, jade)
      for (let y = 9; y < 21; y += 4) rect(3, y, 18, 1, jade)
      ball(14, 4, 2, gold, ochre)
      break
    case 20:
      box(5, 7, 17, 11, sky, blue)
      box(1, 11, 11, 3, silver, steel)
      rect(1, 8, 2, 9)
      rect(11, 8, 2, 9)
      for (let x = 14; x < 21; x += 2) rect(x, 8, 1, 2)
      rect(22, 11, 2, 3)
      dot(16, 15, light)
      dot(19, 13, blue)
      break
    case 21:
      oval(12, 15, 8, 7, ink)
      oval(12, 15, 7, 6, glass)
      rect(10, 2, 5, 11)
      rect(11, 2, 3, 11, glass)
      for (let a = 0; a < 8; a++)
        rect(
          12 - Math.round(Math.sqrt(44 - a * a * 0.65)),
          12 + a,
          2 * Math.round(Math.sqrt(44 - a * a * 0.65)) + 1,
          1,
          a < 5 ? sky : cyan
        )
      box(9, 1, 7, 4, steel, silver)
      rect(9, 7, 7, 1, coral)
      line(8, 11, 7, 15, light)
      rect(7, 21, 11, 1, ink)
      break
    case 22:
      tube(3, 4, mint, jade, 9)
      tube(14, 4, coral, scarlet, 9)
      line(16, 2, 20, 2, violet, 2)
      dot(18, 7, scarlet)
      break
    case 23:
      tube(8, 4, sky, cyan, 9)
      for (let j = 0; j < 5; j++) rect(9 + j, 17 - (j % 3), 1, 2 + (j % 3), ivory)
      for (const [x, y] of [
        [4, 12],
        [18, 7],
        [20, 12],
        [6, 16],
      ])
        ball(x, y, 2, lemon, gold)
      break
    case 24:
      beaker(6, 13, 12, 9, sky, cyan)
      for (let n = 0; n < 7; n++) {
        rect(3 + n, 3 + n, 18 - 2 * n, 1)
        rect(5 + n, 3 + n, 14 - 2 * n, 1, n > 3 ? sky : ivory)
      }
      rect(10, 9, 4, 6)
      rect(11, 9, 2, 7, sky)
      rect(2, 2, 20, 2)
      rect(4, 3, 16, 1, silver)
      dot(12, 17, blue)
      break
    case 25:
      beaker(2, 9, 9, 12, lime, mint)
      beaker(13, 9, 9, 12, sky, blue)
      bubbles(6, 8, blue)
      bubbles(17, 12, jade)
      rect(4, 18, 5, 1, steel)
      rect(15, 18, 5, 1, steel)
      break
    case 26:
      tube(2, 5, sky, blue, 6)
      stroke([5, 6, 5, 2, 17, 2, 17, 6], ink, 2)
      box(13, 5, 8, 15, glass, silver)
      rect(14, 12, 6, 7, cyan)
      for (let j = 0; j < 4; j++) rect(17, 7 + 3 * j, 4, 1, shade)
      bubbles(6, 14, teal)
      break
    case 27:
      beaker(3, 10, 18, 12, sky, blue)
      stroke([6, 8, 6, 3, 18, 3, 18, 8])
      box(4, 7, 4, 11, silver, steel)
      box(16, 7, 4, 11, peach, coral)
      ball(12, 4, 3, gold, ochre)
      rect(11, 13, 3, 1, ocean)
      break
    case 28:
      molecule(
        [
          [7, 11, 4, teal, jade],
          [16, 13, 4, teal, jade],
          [4, 5, 2, ivory, silver],
          [12, 4, 2, ivory, silver],
          [19, 6, 2, ivory, silver],
          [20, 19, 2, ivory, silver],
          [4, 18, 2, ivory, silver],
          [12, 20, 2, ivory, silver],
        ],
        [
          [0, 1],
          [0, 2],
          [0, 3],
          [1, 4],
          [1, 5],
          [0, 6],
          [1, 7],
        ]
      )
      break
    case 29:
      tube(2, 5, glass, silver, 8)
      tube(14, 5, sky, blue, 8)
      bubbles(19, 13, jade)
      box(5, 14, 14, 5, gold, ochre)
      dot(11, 15, ink)
      dot(13, 15, ink)
      break
    case 30:
      beaker(2, 10, 20, 12, blue, ocean)
      stroke([6, 10, 6, 4, 17, 4, 17, 11])
      box(9, 1, 6, 6, gold, coral)
      box(4, 8, 4, 11, peach, scarlet)
      ring(17, 14, 4, ink, gold, 2)
      ring(17, 14, 2, peach, blue)
      rect(17, 8, 2, 3)
      dot(16, 11, ivory)
      break
    case 31:
      box(3, 6, 18, 15, sky, blue)
      box(8, 6, 8, 15, glass, silver)
      arrow(0, 3, 6, 3, teal)
      arrow(23, 3, 17, 3, coral)
      rect(4, 2, 2, 6, teal)
      rect(18, 2, 2, 6, coral)
      bolt(12, 13, gold)
      dot(12, 11, ivory)
      break
    case 32:
      tube(2, 5, coral, scarlet, 8)
      tube(15, 5, peach, coral, 8)
      arrow(7, 2, 16, 2, teal)
      arrow(16, 5, 9, 5, teal)
      break
    case 33:
      box(2, 20, 19, 3, steel, shade)
      rect(4, 2, 2, 18)
      rect(5, 7, 10, 2)
      box(10, 1, 5, 10, sky, blue)
      rect(9, 10, 8, 2)
      rect(12, 12, 1, 2)
      dot(12, 15, blue)
      for (let k = 0; k < 3; k++) rect(11, 3 + k * 2, 2, 1, shade)
      stroke([10, 13, 10, 15, 7, 19, 17, 19, 14, 15, 14, 13])
      rect(9, 17, 7, 2, peach)
      rect(10, 17, 4, 1, ivory)
      break
    case 34:
      box(2, 5, 20, 16, ivory, silver)
      for (let x = 0; x < 6; x++) rect(3 + x * 3, 14, 3, 5, [coral, gold, leaf, teal, blue, violet][x])
      box(9, 1, 6, 15, ivory, gold)
      rect(10, 9, 4, 6, blue)
      rect(10, 10, 2, 4, cyan)
      break
    case 35:
      tube(5, 5, blue, ocean, 10)
      tube(13, 5, violet, plum, 12)
      bubbles(8, 9, teal)
      rect(6, 16, 5, 4, sky)
      dot(16, 15, lilac)
      break
    case 36:
      stroke([6, 11, 6, 3, 18, 3, 18, 9], ink, 2)
      rect(5, 7, 4, 8)
      rect(6, 8, 2, 6, sky)
      for (let j = 0; j < 6; j++) {
        rect(4 - j / 2, 14 + j, 6 + j, 1)
        rect(5 - j / 2, 14 + j, 4 + j, 1, j > 1 ? gold : glass)
      }
      rect(2, 20, 10, 1)
      beaker(15, 13, 7, 8, sky, blue)
      rect(16, 15, 5, 2, lemon)
      dot(19, 11, gold)
      break
    case 37:
      tube(7, 2, sky, cyan, 7)
      for (let j = 0; j < 5; j++) rect(8 + j, 15 - (j % 2), 1, 3, scarlet)
      stroke([2, 20, 10, 20, 13, 21, 21, 21], shade)
      for (const x of [5, 11, 17]) rect(x, 19, 2, 3, x === 11 ? coral : gold)
      break
    case 38:
      tube(2, 5, violet, plum, 9)
      tube(15, 5, peach, scarlet, 6)
      stroke([5, 6, 5, 3, 18, 3, 18, 6])
      ball(12, 3, 2, lemon, gold)
      rect(16, 17, 5, 3, scarlet)
      dot(17, 15, coral)
      break
  }
}
