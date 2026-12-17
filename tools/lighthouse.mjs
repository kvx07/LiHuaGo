// Pixel app icon at integer scale, generated from an original 32×32 drawing.
import { deflateSync, crc32 } from 'node:zlib'
export function islandIcon(size) {
  const ink = '0d3838',
    teal = '176460',
    night = '14514f',
    jade = '268480',
    sun = 'ffbc53',
    milk = 'fff5d8',
    slate = 'b4cec2',
    coral = 'e36740'
  const board = Array.from({ length: 32 }, () => Array.from({ length: 32 }, () => night))
  function fill(col, x, y, w = 1, h = 1) {
    for (let row = y; row < y + h; row++) board[row].fill(col, x, x + w)
  }
  fill(teal, 0, 14, 32, 9)
  fill(jade, 0, 20, 32, 8)
  fill('419d8f', 0, 22, 32, 3)
  fill(night, 0, 26, 32, 6)
  fill(teal, 0, 29, 32, 3)
  fill('57ac98', 1, 14, 4)
  fill('57ac98', 5, 13, 4, 2)
  fill('57ac98', 7, 14, 4)
  fill('57ac98', 23, 18, 5)
  fill('57ac98', 27, 17, 5, 2)
  fill(sun, 23, 7)
  fill(sun, 8, 9)
  fill('83c5ac', 3, 6)
  fill('83c5ac', 20, 4)
  fill('83c5ac', 26, 11, 2)
  fill(ink, 15, 4, 2, 4)
  fill(milk, 15, 5, 2, 2)
  fill(ink, 13, 7, 6, 2)
  fill(ink, 11, 8, 10, 3)
  fill(coral, 13, 8, 6)
  fill(coral, 11, 9, 10)
  fill(ink, 12, 10, 8, 15)
  fill(ink, 10, 14, 12, 2)
  fill(sun, 13, 11, 6, 3)
  fill(milk, 14, 11, 3, 3)
  fill(ink, 11, 21, 10, 5)
  fill(milk, 13, 16, 6, 6)
  fill(slate, 18, 16, 1, 6)
  fill(coral, 13, 18, 6, 2)
  fill(milk, 12, 21, 8, 4)
  fill(slate, 18, 21, 2, 4)
  fill(ink, 14, 22, 3, 3)
  fill(ink, 15, 21)
  fill(ink, 8, 24, 4, 2)
  fill(ink, 20, 24, 4, 2)
  fill(ink, 6, 25, 20, 2)
  fill(ink, 3, 26, 26)
  fill('78c4ab', 5, 22, 3)
  fill(milk, 23, 22, 5)
  fill('78c4ab', 0, 24, 5)
  fill('78c4ab', 7, 27, 6)
  fill('78c4ab', 20, 27, 5)
  fill('78c4ab', 15, 28, 3)
  fill('47a597', 4, 30, 6)
  fill('47a597', 21, 29, 3)
  const word = (n) => {
    const b = Buffer.alloc(4)
    b.writeUInt32BE(n)
    return b
  }
  function chunk(k, v) {
    const buf = Buffer.concat([Buffer.from(k), v])
    return Buffer.concat([word(v.length), buf, word(crc32(buf))])
  }
  const step = size * 3 + 1,
    data = Buffer.alloc(step * size)
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      data.writeUIntBE(
        parseInt(board[Math.floor((y * 32) / size)][Math.floor((x * 32) / size)], 16),
        y * step + 1 + x * 3,
        3
      )
    }
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', Buffer.concat([word(size), word(size), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0)),
  ])
}
