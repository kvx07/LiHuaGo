'use strict'
// 24 px original sprites. Integral lines and colour runs stay sharp on both Canvas and SVG.
const pixelArt = (() => {
  const cache = new Map()
  const ink = '#19393f',
    shade = '#325963',
    steel = '#68989d',
    silver = '#add0cc',
    glass = '#dcf2e8',
    ivory = '#fff6dc',
    light = '#fffdf4',
    lemon = '#ffe38a',
    gold = '#efad3e',
    ochre = '#a9682f',
    coral = '#eb6644',
    scarlet = '#ac4030',
    peach = '#ffa16c',
    teal = '#1c8d80',
    jade = '#0f645e',
    mint = '#5ec7a4',
    lime = '#abe5ab',
    fern = '#588742',
    leaf = '#98c757',
    sky = '#8adae9',
    blue = '#3585ae',
    ocean = '#26618d',
    cyan = '#48b2ca',
    violet = '#7765a4',
    lilac = '#baaddd',
    plum = '#573e79'
  function paint(key) {
    const cells = Array.from({ length: 24 }, () => Array(24).fill(null))
    function dot(x, y, c = ink) {
      x = Math.round(x)
      y = Math.round(y)
      if (x >= 0 && y >= 0 && x < 24 && y < 24) cells[y][x] = c
    }
    function rect(x, y, w, h, c = ink) {
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) dot(x + i, y + j, c)
    }
    function line(x, y, X, Y, c = ink, width = 1) {
      const n = Math.max(1, Math.abs(X - x), Math.abs(Y - y))
      for (let i = 0; i <= n; i++) rect(x + ((X - x) * i) / n, y + ((Y - y) * i) / n, width, width, c)
    }
    function stroke(points, c = ink, width = 1) {
      for (let i = 2; i < points.length; i += 2)
        line(points[i - 2], points[i - 1], points[i], points[i + 1], c, width)
    }
    function oval(x, y, rx, ry, c) {
      for (let j = -ry; j <= ry; j++) {
        const reach = Math.round(rx * Math.sqrt(1 - (j / (ry + 0.22)) ** 2))
        rect(x - reach, y + j, reach * 2 + 1, 1, c)
      }
    }
    function ring(x, y, r, c, inner = null, w = 1) {
      oval(x, y, r, r, c)
      if (r >= w) oval(x, y, r - w, r - w, inner)
    }
    function box(x, y, w, h, c, d = shade, shine = light) {
      rect(x, y, w, h)
      rect(x + 1, y + 1, w - 2, h - 2, c)
      rect(x + 1, y + h - 2, w - 2, 1, d)
      rect(x + w - 2, y + 1, 1, h - 2, d)
      if (shine) {
        rect(x + 1, y + 1, w - 3, 1, shine)
        rect(x + 1, y + 2, 1, h - 4, shine)
      }
    }
    function ball(x, y, r, c = coral, d = scarlet) {
      oval(x, y, r, r, ink)
      if (r === 1) {
        dot(x, y, c)
        return
      }
      oval(x, y, r - 1, r - 1, d)
      oval(x - 0.5, y - 0.5, r - 2, r - 2, c)
      if (r >= 3) {
        dot(x - 1, y - 1, ivory)
        if (r >= 4) dot(x, y - 2, light)
      }
    }
    function bolt(x = 12, y = 12, c = gold) {
      for (let i = 0; i < 7; i++) rect(x - Math.floor(i * 0.7), y - 6 + i, 4, i === 6 ? 2 : 1, c)
      for (let i = 0; i < 8; i++) rect(x - 2, y + i - 1, Math.max(1, 6 - Math.floor(i * 0.8)), 1, c)
      rect(x + 1, y - 5, 1, 2, lemon)
    }
    function arrow(x, y, u, v, c = ink) {
      line(x, y, u, v, c, 1)
      const dx = Math.sign(u - x),
        dy = Math.sign(v - y)
      for (const side of [-1, 1]) line(u, v, u - 2 * dx + side * dy * 2, v - 2 * dy + side * dx * 2, c)
    }
    function bond(x, y, u, v) {
      line(x, y, u, v, ink, 3)
      line(x + 1, y + 1, u + 1, v + 1, silver)
    }
    function molecule(points, links) {
      for (const [i, j] of links) {
        const [x, y] = points[i],
          [a, b] = points[j]
        bond(x - 1, y - 1, a - 1, b - 1)
      }
      for (const pt of points) ball(...pt)
    }
    function beaker(x, y, w, h, c, d) {
      rect(x + 1, y + 1, w - 2, h - 2, glass)
      stroke([x, y, x, y + h - 2, x + 1, y + h - 1, x + w - 2, y + h - 1, x + w - 1, y + h - 2, x + w - 1, y])
      rect(x - 1, y, w + 2, 1)
      rect(x + w - 3, y + 1, 2, h - 2, silver)
      rect(x + 1, y + Math.floor(h * 0.4), w - 2, h - 1 - Math.floor(h * 0.4), c)
      rect(x + w - 3, y + Math.floor(h * 0.4) + 1, 2, h - 3 - Math.floor(h * 0.4), d)
      rect(x + 1, y + h - 3, w - 2, 2, d)
      for (let j = 3; j < h - 2; j += 3) rect(x + 1, y + j, 2, 1, shade)
      rect(x + 3, y + 2, 1, h - 6, light)
    }
    function bottle(c, d) {
      rect(9, 4, 6, 7)
      rect(10, 4, 4, 7, glass)
      rect(13, 4, 1, 7, silver)
      box(8, 2, 8, 3, silver, steel)
      for (let i = 0; i < 10; i++) {
        const a = Math.floor(i * 0.62)
        rect(9 - a, 10 + i, 6 + 2 * a, 1)
        rect(10 - a, 10 + i, 4 + 2 * a, 1, i >= 3 ? c : glass)
        rect(12 + a, 10 + i, 2, 1, i >= 4 ? d : silver)
      }
      rect(3, 19, 18, 2)
      rect(4, 20, 16, 2)
      rect(5, 21, 14, 2)
      rect(4, 19, 16, 1, c)
      rect(5, 20, 14, 1, d)
      rect(6, 21, 12, 1, d)
      line(9, 13, 6, 18, light)
      rect(10, 6, 1, 3, light)
      dot(13, 16, ivory)
      rect(10, 18, 2, 1, glass)
      dot(15, 12, c)
    }
    function wheel(x, y, r = 3) {
      ring(x, y, r, ink, silver)
      ring(x, y, r - 2, shade, ivory)
    }
    function flag(x, y, c = coral) {
      rect(x, y, 1, 13)
      rect(x - 1, y + 12, 3, 1)
      rect(x + 1, y + 1, 7, 5)
      rect(x + 1, y + 2, 6, 3, c)
      rect(x + 1, y + 2, 2, 1, peach)
      rect(x + 6, y + 3, 4, 5)
      rect(x + 7, y + 4, 2, 3, scarlet)
      dot(x + 10, y + 3)
      dot(x + 10, y + 7)
    }
    function axis() {
      arrow(3, 20, 3, 2)
      arrow(3, 20, 22, 20)
      for (const t of [7, 11, 15, 19]) {
        dot(t, 19, steel)
        dot(4, t - 2, steel)
      }
    }
    function atom(c, d) {
      for (let n = 0; n < 3; n++) {
        const a = Math.PI / 6 + (n * Math.PI) / 3
        for (let i = 0; i < 140; i++) {
          const x = Math.cos(i / 22) * 10.5,
            y = Math.sin(i / 22) * 4
          dot(
            11.5 + x * Math.cos(a) - y * Math.sin(a),
            11.5 + x * Math.sin(a) + y * Math.cos(a),
            n % 2 ? jade : shade
          )
        }
      }
      ball(12, 12, 3, c, d)
      ball(3, 6, 2, lemon, gold)
      ball(20, 17, 2, mint, teal)
      ball(12, 21, 2, sky, blue)
    }
    function cube(x, y, n, c, d, side = jade) {
      // 对角投影，三面有不同受光。
      for (let i = -n; i <= n; i++) {
        const a = Math.floor(Math.abs(i) / 2)
        rect(x + i, y + a, 1, 2 * n - 2 * a + 1)
        if (Math.abs(i) < n) {
          rect(x + i, y + a + 1, 1, n - 2 * a - 1, c)
          rect(x + i, y + n - a + 1, 1, n - 1, i < 0 ? d : side)
        }
      }
      rect(x, y + n, 1, n, ink)
      line(x - n + 1, y + n / 2 + 1, x - 1, y + n - 1, ivory)
    }
    function waves(y, c, d) {
      for (let i = 0; i < 3; i++)
        for (let x = 2; x < 22; x++)
          rect(x, y + i * 3 + Math.round(Math.sin(x * 0.6 + i)), 1, 2, i === 0 ? c : d)
    }
    function magnet() {
      for (let j = 0; j < 9; j++) {
        const x = Math.round(Math.sqrt(Math.max(0, 64 - j * j)))
        const u = Math.round(Math.sqrt(Math.max(0, 16 - j * j)))
        rect(12 - x, 13 + j, x * 2 + 1, 2, ink)
        rect(13 - x, 13 + j, 2 * x - 1, 1, j >= 7 ? scarlet : coral)
        if (j < 5) rect(12 - u, 13 + j, 2 * u + 1, 1, ink)
        if (j < 4) rect(13 - u, 13 + j, 2 * u - 1, 1, null)
      }
      box(4, 3, 5, 12, coral, scarlet)
      box(16, 3, 5, 12, coral, scarlet)
      for (const x of [4, 16]) {
        box(x, 3, 5, 6, silver, steel)
        rect(x + 1, 14, 3, 2, coral)
        rect(x + 3, 10, 1, 7, scarlet)
      }
      rect(6, 16, 1, 2, peach)
      rect(9, 19, 4, 1, peach)
    }
    function book(x = 2, y = 4) {
      box(x, y, 20, 16, teal, jade)
      box(x + 1, y - 1, 9, 15, ivory, silver)
      box(x + 10, y - 1, 9, 15, ivory, silver)
      rect(x + 9, y + 2, 2, 13, silver)
      rect(x + 10, y, 1, 16, shade)
      for (let i = 0; i < 3; i++) {
        rect(x + 3, y + 3 + i * 3, 5, 1, steel)
        rect(x + 12, y + 3 + i * 3, 5 - i, 1, steel)
      }
      rect(x + 14, y - 1, 3, 7, scarlet)
      rect(x + 14, y - 1, 2, 6, coral)
      dot(x + 15, y + 5, ivory)
    }
    function dial(x, y, r, c = ivory) {
      ring(x, y, r, ink, steel)
      ring(x, y, r - 1, silver, c)
      for (const [a, b] of [
        [0, -1],
        [-1, 0],
        [1, 0],
        [0, 1],
      ])
        dot(x + a * (r - 2), y + b * (r - 2), shade)
      line(x, y, x, y - r + 3, ink)
      line(x, y, x + 3, y + 2, coral)
      dot(x, y)
    }
    if (/^lab[0-9]+$/.test(key)) {
      paintApparatus(Number(key.slice(3)), {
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
        bond,
        molecule,
        beaker,
        bottle,
        wheel,
        flag,
        axis,
        atom,
        cube,
        waves,
        magnet,
        book,
        dial,
      })
      return cells
    }
    switch (key) {
      // 运动、力和能量
      case 'P01': // 分段路标
        rect(5, 20, 13, 2, shade)
        rect(8, 19, 9, 2, leaf)
        box(10, 2, 4, 18, gold, ochre)
        box(4, 4, 14, 6, coral, scarlet)
        for (let i = 0; i < 3; i++) {
          rect(17 + i, 4 + i, 1, 6 - 2 * i)
          rect(16 + i, 5 + i, 1, 4 - 2 * i, coral)
        }
        rect(7, 7, 7, 1, ivory)
        box(6, 11, 14, 6, cyan, blue)
        for (let i = 0; i < 3; i++) {
          rect(5 - i, 11 + i, 1, 6 - 2 * i)
          rect(6 - i, 12 + i, 1, 4 - 2 * i, cyan)
        }
        rect(10, 14, 6, 1, ivory)
        break
      case 'P02': // 秒表
      case 'clock':
        box(9, 1, 6, 4, gold, ochre)
        line(17, 6, 19, 4, ink, 3)
        line(19, 4, 20, 5, coral)
        dial(11, 13, 9)
        rect(4, 9, 1, 5, light)
        break
      case 'P03': // 弓
        stroke([4, 3, 6, 3, 10, 8, 10, 15, 6, 20, 4, 20], ink, 2)
        stroke([5, 4, 6, 4, 10, 8, 10, 15, 6, 20, 5, 20], gold)
        line(4, 4, 2, 12, steel)
        line(2, 12, 4, 20, steel)
        rect(2, 11, 17, 2)
        rect(4, 11, 12, 1, ochre)
        for (let i = 0; i < 5; i++) {
          rect(16 + i, 7 + i, 2, 10 - 2 * i)
          if (i < 4) rect(17 + i, 8 + i, 1, 8 - 2 * i, coral)
        }
        rect(3, 10, 3, 4, teal)
        rect(3, 11, 3, 1, mint)
        break
      case 'P04': // 力学小车
        rect(1, 8, 5, 1, teal)
        rect(3, 11, 3, 1, steel)
        rect(1, 14, 3, 1, steel)
        box(8, 6, 10, 9, gold, ochre)
        rect(11, 5, 4, 2)
        rect(10, 9, 6, 1, peach)
        box(5, 13, 17, 5, teal, jade)
        wheel(9, 18)
        wheel(18, 18)
        break
      case 'P05': // 抛射轨迹
        box(1, 7, 7, 13, teal, jade)
        rect(2, 12, 2, 7, mint)
        rect(1, 19, 22, 2, shade)
        rect(17, 18, 5, 1, coral)
        ball(5, 4, 3, lemon, gold)
        for (const [x, y] of [
          [10, 5],
          [13, 6],
          [16, 8],
          [18, 11],
        ])
          dot(x, y, shade)
        ball(20, 15, 3, peach, coral)
        break
      case 'P06': // 传动齿
        for (const [x, y, r, c, d] of [
          [8, 14, 6, gold, ochre],
          [17, 7, 4, cyan, blue],
        ]) {
          for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4,
              u = Math.round(x + Math.cos(a) * r) - 1,
              v = Math.round(y + Math.sin(a) * r) - 1
            rect(u, v, 3, 3)
            rect(u + 1, v + 1, 1, 1, c)
          }
          ring(x, y, r, ink, d)
          ring(x, y, r - 1, c, c)
          ring(x, y, r - 3, ink, glass)
          dot(x - r + 3, y - r + 1, ivory)
        }
        break
      case 'P07': // 卫星
        line(3, 16, 18, 4, ink, 3)
        line(4, 17, 19, 5, silver)
        for (let i = 0; i < 2; i++) {
          const x = 1 + i * 13,
            y = 11 - i * 10
          for (let j = 0; j < 6; j++) {
            line(x + j, y + 4 - Math.ceil(j * 0.8), x + j + 4, y + 9 - Math.ceil(j * 0.8), ink, 2)
            line(
              x + j + 1,
              y + 4 - Math.ceil(j * 0.8),
              x + j + 4,
              y + 8 - Math.ceil(j * 0.8),
              j % 3 === 1 ? sky : blue
            )
          }
        }
        ball(12, 11, 4, lemon, gold)
        line(13, 15, 17, 19, ink, 2)
        stroke([12, 18, 14, 19, 19, 15, 18, 13], shade, 2)
        dot(21, 19, coral)
        rect(20, 21, 3, 1, teal)
        break
      case 'P08': // 过山车与高度差
        for (const [x, y] of [
          [3, 8],
          [9, 14],
          [16, 16],
          [21, 9],
        ])
          rect(x, y, 1, 22 - y, steel)
        rect(2, 21, 21, 1)
        stroke([2, 7, 7, 11, 12, 16, 15, 17, 18, 16, 21, 10], ink, 2)
        stroke([2, 6, 7, 10, 12, 15, 15, 16, 18, 15, 21, 9], teal)
        ball(9, 7, 4, peach, coral)
        arrow(15, 3, 19, 7, jade)
        break
      case 'P09': // 验电器
        box(6, 9, 13, 13, glass, steel)
        rect(11, 5, 2, 10)
        box(7, 8, 11, 3, lemon, ochre)
        ball(12, 4, 3, lemon, gold)
        line(11, 14, 8, 18, ochre, 2)
        line(12, 14, 15, 18, gold, 2)
        for (const x of [3, 20]) {
          rect(x, 3, 1, 5, coral)
          rect(x - 2, 5, 5, 1, coral)
        }
        break
      case 'P10': // 平行板
        box(2, 3, 4, 18, coral, scarlet)
        box(18, 3, 4, 18, cyan, blue)
        for (const y of [6, 12, 18]) arrow(8, y, 15, y, steel)
        rect(2, 11, 4, 1, ivory)
        rect(3, 10, 1, 3, ivory)
        rect(19, 11, 2, 1, ivory)
        break
      case 'P11': // 万用表
        box(3, 2, 16, 20, gold, ochre)
        box(5, 4, 12, 7, glass, steel)
        line(8, 6, 11, 9, coral)
        rect(8, 9, 6, 1, shade)
        ring(10, 15, 4, ink, shade)
        line(8, 16, 11, 13, ivory, 2)
        stroke([6, 19, 6, 22, 20, 22, 20, 13, 22, 13], scarlet)
        rect(20, 8, 3, 8, scarlet)
        rect(21, 9, 1, 6, coral)
        rect(21, 4, 1, 4)
        break
      case 'P12':
      case 'idea': // 灯泡
        oval(12, 9, 8, 8, ink)
        oval(12, 9, 7, 7, gold)
        oval(11, 8, 6, 6, lemon)
        rect(9, 13, 7, 4, lemon)
        rect(8, 14, 1, 3)
        rect(16, 14, 1, 3)
        rect(7, 6, 2, 4, light)
        rect(9, 4, 3, 2, light)
        stroke([11, 16, 11, 12, 9, 10, 10, 9, 12, 11, 14, 9, 15, 10, 13, 12, 13, 16], ochre)
        box(8, 16, 9, 5, silver, steel)
        rect(10, 21, 5, 2)
        rect(9, 18, 7, 1, shade)
        break
      case 'P13':
        magnet()
        break
      case 'P14': // 牛顿摆
        box(1, 19, 22, 4, teal, jade)
        rect(4, 3, 1, 17, shade)
        rect(21, 3, 1, 17, shade)
        rect(3, 2, 20, 2)
        rect(5, 2, 15, 1, steel)
        line(7, 4, 3, 11, shade)
        for (const x of [10, 15, 20]) {
          rect(x, 4, 1, 10, shade)
          ball(x, 14, 2, sky, blue)
        }
        ball(3, 11, 3, gold, ochre)
        break
      case 'P15': // 弹簧振子
        box(5, 1, 14, 4, silver, steel)
        stroke([11, 4, 11, 6, 7, 7, 16, 8, 7, 10, 16, 11, 7, 13, 12, 14, 12, 18], shade)
        box(8, 16, 9, 7, coral, scarlet)
        arrow(20, 10, 20, 16, teal)
        break
      case 'P16': // 波形仪
        box(1, 4, 22, 16, teal, ink)
        rect(3, 6, 17, 12, ink)
        for (const x of [6, 10, 14, 18]) rect(x, 7, 1, 10, shade)
        rect(3, 12, 17, 1, steel)
        for (let i = 0; i < 17; i++) rect(3 + i, 11 - Math.round(Math.sin((i - 1) * 0.6) * 4), 1, 2, lime)
        dot(21, 7, lemon)
        dot(21, 10, peach)
        dot(21, 15, silver)
        break
      case 'P17': // 三棱镜
        for (let i = 0; i < 16; i++) {
          const x = Math.floor(i * 0.46)
          rect(10 - x, 3 + i, x * 2 + 1, 1)
          if (x >= 1) rect(11 - x, 3 + i, x * 2 - 1, 1, i > 13 ? cyan : sky)
          if (x >= 3) rect(12 - x, 3 + i, x, 1, glass)
        }
        rect(3, 19, 16, 1)
        rect(0, 12, 13, 1, ink)
        for (const [i, c] of [coral, gold, leaf, teal, blue, violet].entries()) line(12, 12, 22, 5 + i * 2, c)
        rect(9, 7, 1, 3, light)
        break
      case 'P18': // 带电粒子回旋
        for (const x of [3, 12, 20])
          for (const y of [4, 12, 20]) {
            line(x - 1, y - 1, x + 1, y + 1, steel)
            line(x - 1, y + 1, x + 1, y - 1, steel)
          }
        for (let i = 0; i < 75; i++) {
          const a = i / 13
          rect(11 + Math.cos(a) * 7, 11 + Math.sin(a) * 7, 2, 2, teal)
        }
        ball(7, 6, 3, peach, coral)
        arrow(12, 18, 6, 17, ink)
        break
      case 'P19': // 导轨滑棒
        for (const x of [2, 17]) {
          line(x, 19, x + 4, 3, ink, 2)
          line(x, 19, x + 4, 3, silver)
        }
        line(6, 4, 21, 4, ink, 2)
        box(9, 2, 9, 5, lemon, ochre)
        box(2, 11, 20, 5, coral, scarlet)
        arrow(11, 16, 11, 22, jade)
        break
      case 'P20': // 双绕组
        box(3, 3, 18, 18, silver, steel)
        rect(6, 6, 12, 12)
        rect(7, 7, 10, 10, null)
        for (let i = 0; i < 5; i++) box(1, 5 + 3 * i, 8, 4, peach, scarlet)
        for (let i = 0; i < 3; i++) box(15, 6 + 4 * i, 8, 5, sky, blue)
        break
      case 'P21': // 天线
        stroke([6, 21, 11, 9, 13, 9, 18, 21], ink, 2)
        line(12, 11, 12, 21, steel)
        line(8, 19, 14, 16, jade)
        line(10, 16, 16, 19, jade)
        rect(5, 21, 15, 2)
        ball(12, 8, 3, peach, coral)
        for (const d of [-1, 1])
          for (const n of [6, 10]) {
            for (let i = -4; i <= 4; i++)
              dot(12 + d * (n - Math.floor(i * i * 0.14)), 8 + i, n === 6 ? teal : cyan)
          }
        break
      case 'P22': // 传感器
        for (let j = 0; j < 2; j++) {
          for (let i = 5; i < 20; i += 4) {
            rect(i, 1 + j * 17, 2, 5, steel)
            rect(1 + j * 17, i, 5, 2, steel)
          }
        }
        box(3, 3, 18, 18, teal, jade)
        box(6, 6, 12, 12, shade, ink, steel)
        dot(5, 5, lemon)
        ball(12, 12, 4, sky, blue)
        dot(11, 11, light)
        break
      case 'P23': // 扩散
        beaker(3, 5, 18, 17, sky, cyan)
        for (const [x, y] of [
          [7, 16],
          [11, 9],
          [17, 14],
          [15, 17],
          [13, 13],
          [12, 18],
        ]) {
          rect(x, y, 2, 2, violet)
          dot(x, y, lilac)
        }
        line(10, 1, 16, 7, shade, 3)
        line(11, 2, 16, 7, lilac)
        dot(16, 10, violet)
        break
      case 'P24': // 密封活塞
        box(4, 7, 16, 16, glass, steel)
        rect(6, 12, 12, 9, sky)
        for (const [x, y] of [
          [7, 13],
          [11, 17],
          [15, 14],
          [7, 19],
          [15, 19],
        ])
          ball(x, y, 1, ink)
        box(10, 3, 4, 8, silver, steel)
        box(7, 1, 10, 4, coral, scarlet)
        box(5, 9, 14, 4, lemon, ochre)
        break
      case 'P25': // 温度
        box(6, 2, 7, 16, glass, steel)
        ring(9, 17, 5, ink, glass)
        ring(9, 17, 3, coral, coral)
        rect(8, 7, 3, 10, coral)
        rect(8, 7, 1, 9, peach)
        for (let i = 0; i < 5; i++) rect(15, 3 + i * 3, i % 2 === 0 ? 6 : 3, 1, shade)
        dot(7, 17, light)
        break
      case 'P26':
        atom(coral, scarlet)
        break
      case 'P27':
        for (const [x, y, c] of [
          [9, 6, sky],
          [14, 6, coral],
          [6, 10, coral],
          [17, 10, sky],
          [8, 15, sky],
          [15, 15, coral],
          [12, 18, sky],
          [11, 11, coral],
        ]) {
          ball(x, y, 3, c, c === sky ? blue : scarlet)
        }
        stroke([1, 3, 3, 5, 3, 2, 5, 4], gold)
        stroke([18, 20, 21, 18, 20, 22, 22, 20], gold)
        break
      case 'P28': // 风力发电
        for (let i = 0; i < 10; i++) rect(11 - Math.floor(i / 5), 12 + i, 2 + 2 * Math.floor(i / 5), 1, shade)
        rect(11, 11, 1, 10, ivory)
        for (const [u, v] of [
          [10, 1],
          [21, 14],
          [4, 17],
        ]) {
          line(11, 10, u, v, ink, 3)
          line(12, 11, u + 1, v + 1, glass, 1)
          line(u, v, u + 1, v + 1, coral, 1)
        }
        ball(12, 11, 2, gold, ochre)
        rect(6, 21, 12, 2, fern)
        rect(5, 20, 6, 1, leaf)
        break
      case 'P29': // 相机
        box(3, 4, 6, 4, silver, steel)
        box(10, 3, 8, 6, teal, jade)
        box(1, 6, 22, 14, gold, ochre)
        rect(2, 11, 20, 7, shade)
        rect(3, 8, 4, 2, light)
        ring(13, 13, 7, ink, silver)
        ball(13, 13, 5, cyan, ocean)
        dot(15, 14, sky)
        break
      case 'P30': // 光钟
        stroke([2, 7, 4, 7, 3, 10, 6, 10], gold)
        rect(1, 14, 6, 2, cyan)
        rect(3, 17, 6, 1, steel)
        dial(14, 12, 8, glass)
        stroke([5, 3, 7, 1, 8, 6, 10, 4], coral)
        break
      case 'P31': // 双球碰撞
        ball(6, 14, 5, sky, blue)
        ball(17, 14, 5, peach, coral)
        stroke([8, 8, 6, 4, 10, 6, 12, 1, 13, 6, 17, 4, 15, 8], gold)
        rect(2, 20, 20, 2, shade)
        break
      case 'P32': // 电磁综合
        box(2, 4, 20, 16, cyan, blue)
        rect(4, 6, 16, 12, ink)
        for (const x of [6, 17])
          for (const y of [8, 12, 16]) {
            rect(x - 1, y, 3, 1, silver)
            rect(x, y - 1, 1, 3, silver)
          }
        bolt()
        break
      case 'P33':
      case 'chart':
        axis()
        line(5, 18, 20, 5, silver)
        stroke([5, 16, 10, 12, 14, 13, 20, 5], jade, 2)
        for (const [x, y] of [
          [5, 16],
          [10, 12],
          [14, 13],
          [20, 5],
        ])
          ball(x, y, 2, peach, coral)
        break
      case 'C01': // 离子反应
        beaker(4, 7, 16, 15, sky, cyan)
        ball(9, 4, 2, lemon, gold)
        ball(14, 8, 2, mint, teal)
        for (const [x, y] of [
          [10, 15],
          [13, 17],
          [16, 14],
          [9, 18],
          [15, 19],
        ])
          rect(x, y, 2, 1, ivory)
        break
      case 'C02': // 晶盐
        waves(13, sky, blue)
        cube(9, 3, 7, light, glass, silver)
        cube(17, 11, 5, light, sky, blue)
        dot(6, 11, light)
        rect(18, 3, 1, 5, gold)
        rect(16, 5, 5, 1, gold)
        dot(18, 5, lemon)
        break
      case 'C03': // 金属锭
        for (const [x, y] of [
          [1, 12],
          [12, 12],
          [6, 4],
        ]) {
          rect(x + 2, y, 7, 1)
          rect(x + 1, y + 1, 9, 2)
          rect(x, y + 3, 11, 4)
          rect(x + 1, y + 7, 9, 1)
          rect(x + 2, y + 1, 7, 2, silver)
          rect(x + 1, y + 3, 9, 3, steel)
          rect(x + 2, y + 6, 7, 1, shade)
          rect(x + 2, y + 3, 7, 1, ivory)
          rect(x + 8, y + 3, 2, 3, shade)
          dot(x + 1, y + 3, glass)
          rect(x + 3, y + 1, 3, 1, light)
          dot(x + 2, y + 4, silver)
        }
        break
      case 'C04': // 元素周期表
        for (let t = 0; t < 5; t++)
          for (let j = 0; j < 7; j++) {
            if ((t === 0 && j > 0 && j < 6) || (t > 0 && t < 3 && j === 2)) continue
            box(
              1 + 3 * j,
              4 + t * 3,
              4,
              4,
              j < 2 ? mint : j === 2 ? silver : j + t < 7 ? sky : j === 6 ? lilac : lemon,
              j < 2 ? teal : j === 2 ? steel : j + t < 7 ? blue : j === 6 ? violet : gold
            )
          }
        rect(3, 20, 9, 1, teal)
        rect(14, 20, 7, 1, ochre)
        break
      case 'C05': // 制酸塔
        box(3, 6, 8, 15, steel, shade)
        box(14, 10, 7, 11, silver, steel)
        for (const y of [9, 13, 17]) rect(4, y, 6, 1, ink)
        for (const y of [12, 16]) rect(15, y, 5, 2, coral)
        stroke([5, 6, 5, 2, 14, 2, 14, 5, 17, 5, 17, 10], ink, 2)
        stroke([6, 5, 6, 3, 13, 3, 13, 6, 16, 6, 16, 9], steel)
        rect(1, 20, 22, 2)
        rect(6, 7, 2, 12, glass)
        rect(18, 11, 1, 8, ivory)
        break
      case 'C06': // 燃烧
        for (let i = 0; i < 20; i++) {
          const [a, b] = [
            [12, 12],
            [12, 13],
            [11, 14],
            [11, 15],
            [10, 15],
            [9, 15],
            [9, 16],
            [8, 16],
            [7, 16],
            [7, 19],
            [5, 19],
            [4, 20],
            [4, 20],
            [4, 20],
            [4, 20],
            [5, 19],
            [5, 19],
            [6, 18],
            [7, 17],
            [9, 15],
          ][i]
          rect(a, 2 + i, b - a + 1, 1)
          rect(a + 1, 2 + i, b - a - 1, 1, coral)
          if (i > 7 && i < 19) rect(a + 3, 2 + i, b - a - 5, 1, gold)
        }
        oval(12, 17, 3, 3, lemon)
        stroke([10, 17, 12, 12, 14, 17], lemon)
        rect(11, 16, 2, 3, ivory)
        rect(4, 8, 1, 2, coral)
        rect(18, 5, 2, 2, gold)
        dot(17, 7, peach)
        break
      case 'C07':
        molecule(
          [
            [4, 15, 3, glass, steel],
            [9, 10, 4, steel, shade],
            [16, 14, 4, steel, shade],
            [20, 8, 3, glass, steel],
            [7, 3, 2, glass, steel],
            [15, 21, 2, glass, steel],
          ],
          [
            [0, 1],
            [1, 2],
            [2, 3],
            [4, 1],
            [5, 2],
          ]
        )
        break
      case 'C08': // 新叶
        for (let i = 0; i < 15; i++) {
          const r = Math.floor(Math.sqrt(Math.max(0, 49 - (i - 7) ** 2)) * 0.8) + 1
          rect(17 - i * 0.7 - r, 4 + i, 2 * r + 1, 1)
          rect(18 - i * 0.7 - r, 4 + i, 2 * r - 1, 1, fern)
          rect(18 - i * 0.7 - r, 4 + i, r - 1, 1, leaf)
        }
        stroke([3, 21, 12, 12, 16, 7], jade, 2)
        stroke([5, 8, 8, 8, 11, 11], ink)
        line(8, 10, 8, 13, lime)
        line(12, 15, 15, 15, leaf)
        line(10, 9, 10, 11, lemon)
        rect(4, 2, 1, 5, gold)
        rect(2, 4, 5, 1, gold)
        break
      case 'C09': // 焓变
        axis()
        stroke([5, 10, 8, 10, 10, 4, 12, 4, 15, 16, 21, 16], coral, 2)
        rect(5, 10, 5, 2, jade)
        rect(16, 16, 6, 2, jade)
        arrow(19, 7, 19, 14, blue)
        dot(17, 10, blue)
        break
      case 'C10': // 天平
        box(10, 7, 4, 14, gold, ochre)
        box(5, 20, 14, 3, gold, ochre)
        for (const x of [5, 18]) {
          stroke([x - 4, 14, x, 6, x + 4, 14], shade)
          rect(x - 4, 14, 9, 2)
          rect(x - 3, 16, 7, 1)
          rect(x - 3, 14, 7, 1, gold)
          rect(x - 2, 15, 5, 1, ochre)
        }
        box(3, 4, 18, 3, silver, steel)
        ball(12, 5, 3, lemon, gold)
        break
      case 'C11': // 酸碱滴定
        beaker(4, 11, 15, 11, lilac, violet)
        rect(10, 1, 5, 6)
        rect(11, 1, 3, 4, sky)
        rect(10, 4, 6, 2)
        rect(8, 3, 2, 4, coral)
        rect(11, 7, 3, 2)
        rect(12, 6, 1, 2, blue)
        ball(12, 11, 2, sky, blue)
        break
      case 'C12': // 原电池
        beaker(3, 9, 18, 13, sky, cyan)
        stroke([6, 9, 6, 4, 17, 4, 17, 9], ink, 2)
        ball(12, 4, 3, lemon, gold)
        box(5, 7, 4, 12, silver, steel)
        box(15, 7, 4, 12, peach, scarlet)
        for (const y of [13, 16, 18]) dot(10, y, light)
        break
      case 'C13':
        for (const r of [6, 10]) {
          for (let t = 0; t < 90; t++) dot(12 + r * Math.cos(t * 0.07), 12 + r * Math.sin(t * 0.07), shade)
        }
        ball(12, 12, 3, lemon, gold)
        for (const xy of [
          [6, 12],
          [18, 12],
          [12, 2],
          [4, 18],
          [20, 18],
        ])
          ball(...xy, 2, sky, blue)
        break
      case 'C14': // 折线形
        molecule(
          [
            [5, 17, 4, glass, steel],
            [12, 8, 6, coral, scarlet],
            [19, 17, 4, glass, steel],
          ],
          [
            [0, 1],
            [1, 2],
          ]
        )
        stroke([10, 17, 11, 18, 13, 18, 14, 17], teal)
        break
      case 'C15': // 晶胞
        for (const x of [4, 15]) for (const y of [9, 20]) line(x, y, x + 5, y - 5, shade, 2)
        for (const [x, y] of [
          [9, 4],
          [4, 9],
        ]) {
          stroke([x, y, x + 11, y, x + 11, y + 11, x, y + 11, x, y], ink, 2)
          for (const a of [x, x + 11]) for (const b of [y, y + 11]) ball(a, b, 2, mint, teal)
        }
        ball(12, 12, 3, peach, coral)
        break
      case 'C16': // 光谱
        box(2, 3, 20, 17, glass, steel)
        rect(4, 6, 16, 11, ivory)
        stroke([4, 15, 6, 15, 7, 8, 8, 15, 11, 15, 12, 6, 13, 15, 16, 15, 17, 10, 18, 15, 19, 15], jade)
        rect(4, 5, 7, 1, coral)
        rect(5, 17, 14, 1, shade)
        rect(8, 20, 8, 1)
        rect(6, 21, 12, 1)
        break
      case 'C17': // 芳环
        stroke([2, 7, 11, 2, 20, 7, 20, 16, 11, 21, 2, 16, 2, 7], ink, 2)
        stroke([6, 8, 11, 5, 16, 8, 16, 15, 11, 18, 6, 15, 6, 8], teal, 2)
        break
      case 'C18':
        molecule(
          [
            [3, 6, 2, ivory, silver],
            [8, 11, 4, steel, shade],
            [15, 15, 4, coral, scarlet],
            [20, 9, 3, ivory, silver],
            [5, 19, 2, ivory, silver],
            [13, 4, 2, ivory, silver],
          ],
          [
            [0, 1],
            [1, 2],
            [2, 3],
            [1, 4],
            [1, 5],
          ]
        )
        break
      case 'C19':
        for (let t = 0; t < 20; t++) {
          const w = Math.round(6 * Math.cos(((t - 2) * Math.PI) / 10))
          if (t % 3 === 0) line(12 - w, 2 + t, 12 + w, 2 + t, steel, 1)
          for (const [x, c, d] of [
            [11 - w, sky, blue],
            [11 + w, peach, scarlet],
          ]) {
            rect(x - 1, 2 + t, 5, 2, ink)
            rect(x, 2 + t, 3, 1, d)
            rect(x, 2 + t, 1, 1, c)
          }
        }
        break
      case 'C20':
        for (let i = 0; i < 3; i++) {
          const [c, d] = [
            [mint, jade],
            [lemon, ochre],
            [sky, blue],
          ][i]
          for (let t = 0; t < 6; t++) ball(4 + t * 3, 4 + i * 6 + (t % 2) * 2, 2, c, d)
        }
        break
      case 'C21':
      case 'flask':
        bottle(mint, teal)
        dot(7, 7, teal)
        ball(17, 9, 2, sky, cyan)
        break
      case 'C22': // 胶囊
        for (let t = 0; t < 2; t++) {
          const x = 2 + t * 10
          box(x, 5 - t * 3, 9, 17, glass, steel)
          rect(x, 6 - t * 3, 9, 7)
          rect(x + 1, 6 - t * 3, 7, 6, t ? teal : coral)
          rect(x + 2, 5 - t * 3, 5, 2, t ? mint : peach)
          rect(x + 2, 7 - t * 3, 1, 4, light)
          rect(x + 1, 20 - t * 3, 7, 2, ink)
          rect(x + 2, 20 - t * 3, 5, 1, silver)
          for (const i of [0, 8]) for (const j of [5, 21]) dot(x + i, j - t * 3, null)
        }
        break
      case 'C23': // 纳米材料
        for (let i = 0; i < 6; i++) {
          const x = 12 + Math.round(Math.cos((i * Math.PI) / 3) * 8),
            y = 12 + Math.round(Math.sin((i * Math.PI) / 3) * 9)
          line(11, 11, x - 1, y - 1, shade, 2)
          ball(x, y, 3, lilac, violet)
        }
        ball(12, 12, 4, lemon, gold)
        break
      case 'C24': // 流程图
        for (const [x, y, c, d] of [
          [2, 2, sky, blue],
          [13, 2, mint, jade],
          [13, 15, lemon, gold],
          [2, 15, peach, coral],
        ])
          box(x, y, 9, 7, c, d)
        rect(10, 5, 4, 1)
        rect(10, 18, 4, 1)
        arrow(18, 9, 18, 14, jade)
        arrow(6, 14, 6, 9, scarlet)
        break
      case 'C25': // 试管架
        for (let i = 0; i < 3; i++) {
          const x = 3 + i * 6
          rect(x, 4, 5, 15)
          rect(x - 1, 3, 7, 1)
          rect(x + 1, 5, 3, 12, glass)
          rect(x + 1, 8 + i, 3, 10 - i, [sky, peach, mint][i])
          dot(x + 2, 18, [blue, scarlet, teal][i])
          rect(x + 1, 6, 1, 5, light)
        }
        box(1, 12, 22, 4, gold, ochre)
        rect(2, 15, 2, 6)
        rect(20, 15, 2, 6)
        rect(1, 20, 22, 2)
        rect(3, 20, 18, 1, ochre)
        break
      case 'C26': // 结构推断
        molecule(
          [
            [4, 5, 3, peach, coral],
            [8, 11, 3, steel, shade],
            [5, 18, 3, sky, blue],
            [13, 4, 2, mint, teal],
          ],
          [
            [0, 1],
            [1, 2],
            [0, 3],
          ]
        )
        line(14, 13, 19, 18, ink, 4)
        line(15, 14, 20, 19, ochre, 2)
        ring(13, 11, 6, ink, sky)
        ring(13, 11, 5, teal, glass)
        stroke([10, 11, 11, 9, 13, 8], light, 2)
        dot(14, 13, steel)
        break
      case 'book':
        book()
        break
      case 'flag':
        for (let i = 0; i < 6; i++) {
          rect(6 - i, 16 + i, 10 + i * 2, 1, ink)
          rect(7 - i, 16 + i, 8 + i * 2, 1, i < 3 ? leaf : jade)
        }
        flag(9, 2)
        break
      case 'compass':
        ring(12, 3, 2, ink, ivory)
        ring(12, 13, 10, ink, ochre)
        ring(12, 12, 9, gold, shade)
        ring(12, 12, 7, ink, ivory)
        for (const [x, y] of [
          [6, 12],
          [18, 12],
          [12, 6],
          [12, 18],
        ])
          dot(x, y, steel)
        for (let i = -5; i <= 5; i++) {
          const t = Math.round((5 - Math.abs(i)) * 0.4)
          rect(12 - i - t, 12 + i, 2 * t + 1, 1, i < 0 ? scarlet : ocean)
          rect(12 - i - t, 12 + i, t + 1, 1, i < 0 ? coral : cyan)
        }
        ball(12, 12, 1, light)
        rect(5, 7, 1, 2, lemon)
        break
      case 'map':
        for (let i = 0; i < 21; i++) {
          const a = Math.round(Math.abs((i % 12) - 6) * 0.6)
          rect(2 + i, 3 + a, 1, 15)
          if (i % 7) rect(2 + i, 4 + a, 1, 13, i > 7 && i < 14 ? lemon : ivory)
        }
        stroke([3, 11, 5, 9, 7, 10, 9, 8, 11, 10], fern, 2)
        stroke([14, 17, 17, 14, 20, 15], blue, 2)
        for (const [x, y] of [
          [4, 18],
          [7, 16],
          [10, 15],
          [12, 12],
          [14, 11],
        ])
          rect(x, y, 2, 1, ochre)
        stroke([16, 7, 19, 10], scarlet, 2)
        line(16, 10, 19, 7, coral, 2)
        break
      case 'pencil':
        box(2, 3, 15, 19, ivory, steel)
        rect(4, 5, 3, 1, coral)
        for (let i = 0; i < 4; i++) rect(5, 8 + i * 3, 9 - i, 1, steel)
        line(8, 15, 18, 5, ink, 5)
        line(9, 16, 19, 6, gold, 3)
        line(9, 16, 19, 6, lemon, 1)
        line(8, 19, 10, 17, ink, 2)
        line(8, 18, 10, 16, peach)
        line(17, 7, 18, 6, coral, 4)
        rect(7, 20, 2, 1)
        break
      case 'calendar':
        box(2, 4, 20, 18, ivory, silver)
        rect(3, 5, 18, 4, coral)
        rect(3, 8, 18, 1, scarlet)
        for (const x of [6, 16]) box(x, 2, 3, 5, steel, shade)
        for (let y = 10; y <= 17; y += 4) for (let x = 5; x <= 15; x += 4) rect(x, y, 2, 2, silver)
        stroke([9, 15, 12, 18, 18, 11], jade, 2)
        break
      case 'bag':
        box(8, 2, 8, 6, ivory, ochre)
        rect(10, 4, 4, 3, null)
        box(2, 11, 20, 9, mint, jade)
        box(5, 5, 14, 17, gold, ochre)
        box(4, 6, 16, 7, lemon, gold)
        rect(6, 7, 12, 1, ivory)
        box(7, 15, 10, 6, teal, jade)
        box(10, 10, 4, 5, ivory, steel)
        rect(9, 18, 5, 1, mint)
        break
      case 'badge':
        for (let i = 0; i < 7; i++) {
          rect(6 - i * 0.4, 14 + i, 6, 1, ink)
          rect(12 + i * 0.4, 14 + i, 6, 1, ink)
          rect(7 - i * 0.4, 14 + i, 4, 1, coral)
          rect(13 + i * 0.4, 14 + i, 4, 1, scarlet)
        }
        ring(12, 10, 9, ink, gold)
        ring(12, 10, 7, ochre, lemon)
        stroke([7, 10, 10, 13, 16, 6], ochre, 2)
        stroke([7, 9, 10, 12, 16, 5], jade, 2)
        break
      case 'boat':
        waves(17, sky, teal)
        rect(11, 2, 1, 16)
        for (let i = 0; i < 10; i++) {
          rect(10 - i * 0.7, 5 + i, 1 + Math.floor(i * 0.7), 1, ivory)
          rect(10 - i * 0.7, 5 + i, 1, 1, ink)
          rect(12, 3 + i, 1 + Math.ceil(0.7 * i), 1, coral)
          rect(12 + 0.7 * i, 3 + i, 1, 1, scarlet)
        }
        rect(2, 15, 20, 2)
        rect(4, 16, 16, 3)
        rect(6, 19, 12, 1)
        rect(4, 16, 16, 1, gold)
        rect(6, 17, 12, 2, ochre)
        break
      case 'beacon':
        rect(11, 1, 1, 4)
        rect(12, 1, 5, 2, coral)
        rect(15, 2, 3, 2, coral)
        for (let j = 0; j < 4; j++) {
          rect(11 - j, 4 + j, 2 + 2 * j, ink)
          if (j > 0) rect(12 - j, 4 + j, 2 * j, coral)
        }
        rect(7, 8, 10, 5)
        rect(8, 9, 8, 3, gold)
        rect(9, 9, 2, 3, lemon)
        rect(12, 9, 1, 3, ochre)
        rect(6, 12, 12, 2)
        for (let n = 0; n < 9; n++) {
          const r = 4 + Math.floor(n / 4)
          rect(12 - r, 14 + n, 2 * r, 1)
          rect(13 - r, 14 + n, 2 * r - 2, 1, n === 3 || n === 4 ? coral : ivory)
          rect(10 + r, 14 + n, 1, 1, n === 3 || n === 4 ? scarlet : steel)
        }
        rect(11, 15, 2, 2)
        rect(11, 20, 2, 3)
        rect(4, 22, 16, 1)
        for (const side of [3, 19]) {
          rect(side - 1, 10, 3, 1, ochre)
          dot(side, 8, gold)
        }
        break
      case 'player':
        // Explorer, facing right
        rect(6, 12, 6, 8)
        rect(7, 13, 4, 6, ochre)
        rect(7, 14, 3, 3, gold)
        rect(9, 17, 8, 4)
        rect(8, 21, 5, 2)
        rect(15, 21, 4, 2)
        rect(9, 12, 9, 7)
        rect(10, 14, 7, 4, teal)
        rect(11, 15, 2, 3, glass)
        rect(15, 15, 2, 2, jade)
        rect(10, 19, 2, 2, shade)
        rect(14, 19, 2, 2, shade)
        rect(8, 6, 11, 8)
        rect(12, 7, 6, 6, peach)
        rect(13, 8, 5, 4, lemon)
        rect(12, 12, 4, 1, peach)
        rect(16, 9, 1, 2)
        rect(10, 9, 2, 3, ochre)
        dot(11, 11, peach)
        rect(9, 3, 9, 5)
        rect(11, 2, 5, 1)
        rect(10, 4, 7, 3, gold)
        rect(11, 3, 5, 1, lemon)
        rect(9, 6, 9, 1, scarlet)
        rect(7, 7, 14, 2)
        rect(8, 7, 12, 1, lemon)
        rect(9, 13, 8, 1, coral)
        rect(6, 11, 4, 2, scarlet)
        rect(5, 10, 2, 2, coral)
        rect(10, 17, 4, 2, ink)
        rect(11, 17, 2, 1, peach)
        break
      default:
        book()
    }
    return cells
  }
  // One SVG path per colour keeps every icon small. Use the same pixels for the map.
  function vector(key) {
    const colors = new Map()
    const rows = paint(key)
    rows.forEach((row, y) => {
      for (let x = 0; x < 24; ) {
        const color = row[x]
        let w = 1
        while (x + w < 24 && row[x + w] === color) w++
        if (color)
          colors.set(color, (colors.get(color) || '') + 'M' + x + ' ' + y + 'h' + w + 'v1h-' + w + 'Z')
        x += w
      }
    })
    return Array.from(colors, ([color, d]) => '<path fill="' + color + '" d="' + d + '"/>').join('')
  }
  const render = (key, size = 40) => {
    if (!/^[A-Za-z0-9]+$/.test(key)) key = 'book'
    if (!cache.has(key)) cache.set(key, vector(key))
    return (
      '<svg class="pixel" data-art="' +
      key +
      '" width="' +
      size +
      '" height="' +
      size +
      '" aria-hidden="true" viewBox="0 0 24 24" shape-rendering="crispEdges">' +
      cache.get(key) +
      '</svg>'
    )
  }
  render.draw = (ctx, key, x, y, k = 1) => {
    paint(key).forEach((row, j) =>
      row.forEach((color, i) => {
        if (!color) return
        ctx.fillStyle = color
        ctx.fillRect(x + i * k, y + j * k, k, k)
      })
    )
  }
  return render
})()
