'use strict'
// Every sprite and map is drawn on a native, integer pixel grid. This also
// lets the map use the player's actual clothes, hairstyle and walking cycle.
const dockArt = (() => {
  const colors = {
    night: '#121e33',
    outline: '#18263b',
    slate: '#273c52',
    silver: '#9bb8ba',
    beam: '#ffdd82',
    surf: '#91d9d2',
    mint: '#c9efcc',
    foam: '#eff8da',
    orange: '#ec814c',
    red: '#b8483e',
  }
  const round = Math.round
  const range = (a, b, t) => a + (b - a) * t
  function mix(a, b, t) {
    const channel = (i) =>
      round(range(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), t))
        .toString(16)
        .padStart(2, '0')
    return '#' + channel(1) + channel(3) + channel(5)
  }
  function random(seed) {
    return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  }
  function sheet(w, h) {
    const cv = document.createElement('canvas')
    cv.width = w
    cv.height = h
    return cv
  }
  function paint(cv) {
    const c = cv.getContext('2d'),
      w = cv.width,
      h = cv.height
    c.imageSmoothingEnabled = false
    function r(x, y, width, height, color) {
      if (!color || height <= 0 || width <= 0) return
      c.fillStyle = color
      c.fillRect(round(x), round(y), round(width), round(height))
    }
    function pt(x, y, color) {
      r(x, y, 1, 1, color)
    }
    function line(x, y, u, v, color, width = 1) {
      const steps = Math.max(1, Math.ceil(Math.max(Math.abs(u - x), Math.abs(v - y))))
      for (let i = 0; i <= steps; i++) r(range(x, u, i / steps), range(y, v, i / steps), width, width, color)
    }
    function oval(x, y, rx, ry, clr) {
      const half = round(ry)
      if (!half) return r(x - rx, y, rx * 2 + 1, 1, clr)
      for (let dy = -half; dy <= half; dy++) {
        const dx = round(rx * Math.sqrt(Math.max(0, 1 - (dy / (half + 0.15)) ** 2)))
        r(x - dx, y + dy, dx * 2 + 1, 1, clr)
      }
    }
    function poly(points, color) {
      let lo = Infinity,
        hi = -Infinity
      for (let i = 1; i < points.length; i += 2) {
        lo = Math.min(lo, points[i])
        hi = Math.max(hi, points[i])
      }
      for (let y = Math.ceil(lo); y < hi; y++) {
        const xs = []
        for (let j = 0, k = points.length - 2; j < points.length; k = j, j += 2) {
          const a = points[j + 1],
            b = points[k + 1]
          if ((a <= y && b > y) || (b <= y && a > y)) xs.push(range(points[j], points[k], (y - a) / (b - a)))
        }
        xs.sort((a, b) => a - b)
        for (let i = 0; i + 1 < xs.length; i += 2)
          r(round(xs[i]), y, round(xs[i + 1]) - round(xs[i]), 1, color)
      }
    }
    function fade(x, y, w, h, a, b, stripes = 1) {
      for (let j = 0; j < h; j += stripes)
        r(x, y + j, w, Math.min(h - j, stripes), mix(a, b, j / Math.max(1, h - 1)))
    }
    function sprite(x, y, rows, palette) {
      rows.forEach((row, j) => {
        let l = 0
        for (let i = 1; i <= row.length; i++)
          if (row[i] !== row[l]) {
            if (row[l] !== '.') r(x + l, y + j, i - l, 1, palette[row[l]])
            l = i
          }
      })
    }
    function layer(img, x = 0, y = 0, dir = 1, scale = 1) {
      if (dir !== 1 || scale !== 1) {
        c.save()
        c.translate(round(x), round(y))
        c.scale(dir * scale, scale)
        c.drawImage(img, 0, 0)
        c.restore()
      } else c.drawImage(img, round(x), round(y))
    }
    function alpha(op, fn) {
      c.save()
      c.globalAlpha *= op
      fn()
      c.restore()
    }
    function clip(x, y, u, v, fn) {
      c.save()
      c.beginPath()
      c.rect(x, y, u, v)
      c.clip()
      fn()
      c.restore()
    }
    function glow(x, y, radius, color, level = 0.3) {
      const f = c.createRadialGradient(x, y, 0, x, y, radius)
      f.addColorStop(0, color)
      f.addColorStop(1, color + '00')
      alpha(level, () => {
        c.fillStyle = f
        c.fillRect(x - radius, y - radius, 2 * radius, 2 * radius)
      })
    }
    return { cv, c, w, h, r, pt, line, oval, poly, fade, sprite, layer, alpha, clip, glow }
  }
  const hair = [
    ['#191e2e', '#293348', '#404e61', '#6c8291'],
    ['#352532', '#62383c', '#995245', '#ce8154'],
    ['#2a283e', '#585379', '#8989a9', '#bcbad4'],
    ['#32282e', '#8a5d40', '#cd9155', '#ffd58b'],
    ['#1a2b38', '#214756', '#397273', '#6e9d96'],
  ]
  const skin = [
    ['#a05147', '#df8763', '#ffc692', '#ffe5b6'],
    ['#813f39', '#b95e46', '#e99f67', '#ffcc8b'],
    ['#643533', '#8d4837', '#bf7350', '#e69d6f'],
    ['#4c3131', '#713e34', '#9a5843', '#bf8059'],
  ]
  const coats = [
    ['#153d48', '#14615f', '#258883', '#6cc2a0', '#dd7544', '#ffd373'],
    ['#5b2c39', '#9b4138', '#d05c37', '#ffa357', '#32958b', '#91dec2'],
    ['#3a3243', '#785134', '#ba7d2e', '#f9c151', '#9e3635', '#f56748'],
    ['#222942', '#364876', '#506fa8', '#94b2db', '#bd6638', '#ffd789'],
    ['#462744', '#663e68', '#965589', '#e18994', '#77aea4', '#d6f5cf'],
    ['#363448', '#71695e', '#b2a891', '#fff2c5', '#205560', '#5ab5a8'],
  ]
  const defaultLook = Object.freeze({ style: 0, hair: 0, skin: 0, coat: 0, gear: 0 })
  const named = {
    classmate: { style: 3, hair: 1, skin: 0, coat: 4, gear: 1 },
    archivist: { style: 0, hair: 2, skin: 2, coat: 3, gear: 2 },
    pilot: { style: 1, hair: 1, skin: 1, coat: 5, gear: 3 },
    belt: { style: 0, hair: 0, skin: 2, coat: 2, gear: 1 },
    flight: { style: 2, hair: 2, skin: 0, coat: 3, gear: 4 },
    cell: { style: 3, hair: 4, skin: 1, coat: 0, gear: 2 },
    tower: { style: 1, hair: 0, skin: 3, coat: 5, gear: 2 },
  }
  const wardrobe = {
    style: ['短发', '波浪', '高马尾', '蓬松卷发'],
    hair: ['墨黑', '赤棕', '银灰', '蜜金', '深青'],
    skin: ['浅杏', '暖麦', '棕褐', '深棕'],
    coat: ['松石', '焰橙', '琥珀', '靛蓝', '木槿', '帆白'],
    gear: ['无配饰', '护目镜', '眼镜', '航行帽', '耳机'],
  }
  const looks = (value) => (typeof value === 'string' ? named[value] || defaultLook : value || defaultLook)
  const validLook = (v) =>
    v &&
    typeof v === 'object' &&
    !Array.isArray(v) &&
    Object.entries(wardrobe).every(
      ([key, list]) => Number.isInteger(v[key]) && v[key] >= 0 && v[key] < list.length
    )
  function palette(value) {
    const look = looks(value)
    const [K, B, C, H] = hair[look.hair]
    const [F, M, S, L] = skin[look.skin]
    const [d, e, f, g, h, i] = coats[look.coat]
    return {
      K,
      B,
      C,
      H,
      F,
      M,
      S,
      L,
      d,
      e,
      f,
      g,
      h,
      i,
      x: '#131f30',
      w: '#fff5d1',
      n: '#293950',
      t: '#405875',
      q: '#74899a',
      s: '#aac0c2',
      j: '#905333',
      y: '#f3ad4b',
      b: '#47899b',
      z: '#9de2d8',
      a: '#492e31',
    }
  }
  function player(value, step = 0, blink = false, pose = 0) {
    const look = looks(value),
      { style, gear } = look
    const cv = sheet(28, 40),
      b = paint(cv),
      { sprite, r, pt } = b,
      p = palette(look)
    const bob = step === 1 || step === 3 ? 1 : 0
    const body = (x, y, rows) => sprite(x, y - bob, rows, p)
    const left = step === 1 ? -3 : step === 3 ? 3 : 0
    const right = -left
    const boot = (x, k, shade) => {
      const { line } = b
      line(x, 31 - bob, x + k, 36, p.x, 5 - 1)
      line(x + 1, 31 - bob, x + k + 1, 36, shade ? p.n : p.t, 2)
      sprite(
        x + k,
        36,
        shade ? ['xxxxx.', 'xjnnxx', 'xnnnnx', 'xxxxxx'] : ['xxxxx.', 'xjqqxx', 'xjjttx', 'xxxxxx'],
        p
      )
    }
    boot(15, right, true)
    boot(9, left, false)
    if (style === 1)
      body(4, 10, [
        '...KKKKKKKKKKKKKK..',
        '..KBBBBBBBBBBBBBBK.',
        '..KCCCCBBBBBBBBBBK.',
        '.KBCBBBBBBBBBBBBBK.',
        '.KBBBKBBBBBBBBBBBK.',
        '.KBKKBBBBBBBBBBBBK.',
        'KBCBBBBBBBBBBBBBKK.',
        'KCBBBBBBBBBBBKBBBK.',
        'KBKBBBBBBBBBBKKBBBK',
        'KKKBKBBBBBBBBBKKKK.',
        '.KBBKKBBBKBBKBK....',
        '..KK..KKK.KK.K.....',
      ])
    if (style === 2)
      body(0, 0, [
        '....KKKKK.......',
        '..KKCCCBBKK.....',
        '.KCHHCBCBBKxx...',
        '.KCCBBBCBBxyyx..',
        'KCBBBBBKBBxyix..',
        'KCBBKKKKKBBxx...',
        'KCBK....KKK.....',
        'KBBK............',
        '.KBK............',
        '.KBBK...........',
        'KBBK............',
        'KKBK............',
        '..K.............',
      ])
    // Folded scarf, canvas bag and leather belt sit behind the foreground arm.
    body(1, 18, [
      '..xx....xxxxxxx..',
      '.xhixxxxihhhhhhxx',
      'xhiihhhhhhhdhhhhh',
      '.xxxxhhhhxxxxdddx',
      '....xxxxx........',
    ])
    if (pose === 1)
      body(18, 17, [
        '.....xxx..',
        '....xSSSx.',
        '....xLLMx.',
        '...xxxMMx.',
        '..xggfxx..',
        '.xfffex...',
        'xfeeex....',
        'xeedx.....',
        'xdxx......',
      ])
    else
      body(16, 22, [
        '.xxxx..',
        '.xffex.',
        '.xefex.',
        '..xfgex',
        '..xdedx',
        '..xxxxx',
        '...xMSx',
        '...xSMx',
        '....xx.',
      ])
    body(3, 19, [
      '..xxx.xxxxxxxxx....',
      '.xqnnxdefggiiigx...',
      'xnnnxdefgffwiiifx..',
      'xssnxefeeffwifegx..',
      'xqqnxeefgfeeifefx..',
      'xqsnxdefeeeefdefx..',
      'xnnnxdeeefefeddfx..',
      'xqnnddeefefeeddex..',
      'xqqnxdeeeeyyyyyyx..',
      'xqqnxdejjaayijjax..',
      '.xxxddedeeaaaeeex..',
      '...xddeeeexxxeedx..',
      '...xdedddxntxxddx..',
      '....xxxxnnnnnxxx...',
      '........xxxxxx.....',
    ])
    body(6 - Math.round(right * 0.45), 21, [
      '..xxxx..',
      '.xgggex.',
      'xfffefx.',
      'xfeeeex.',
      'xedeeex.',
      'xegfgex.',
      'xdeedx..',
      'xxxxxx..',
      'xMMSMx..',
      'xMSMMx..',
      '.xxxx...',
    ])
    body(8, 16, [
      '..xxxxxxxxxxx..',
      '.xiiiiiiiiihhx.',
      'xhhiiihhhhhhix.',
      'xhhhhhhhhhhix..',
      '.xxxxxxhhxxx...',
      '......xix......',
      '.......x.......',
    ])
    // Slight three-quarter turn with a lit temple and a single shade under the jaw.
    body(6, 4, [
      '....KKKKKKKKKK...',
      '...KBBBBBBBBBBK..',
      '..KBCBBBHHBBBCK..',
      '..KBBBBBBBBBBBK..',
      '..KBBFFMMMMMMMK..',
      '..KBBMSSSSSSSSK..',
      '..KBBSSSSSSSLLK..',
      '..KBBMSxxSSSxxK..',
      '.KKBBSSxwSSSxwK..',
      '.KFMMSSxnSSSxnK..',
      '.KMFMSSSSSSLSSK..',
      '..KFMSSSSSSSMMK..',
      '...KKMMSSSaaSMK..',
      '....KKMFMMSSMK...',
      '......xKKKKKK....',
    ])
    if (blink) {
      for (const x of [13, 18]) {
        r(x, 11 - bob, 2, 2, p.S)
        r(x, 13 - bob, 2, 1, p.x)
      }
    }
    const tops = [
      [
        '........K............',
        '.....KKKBKKKKK.......',
        '...KKCCBCBCCBBKK.....',
        '..KBCCHCCCCCBCBBK....',
        '.KBCBBBBCCBBBBBBBK...',
        '.KCCBBBCBBBBKBBBCBK..',
        'KKCBBBBKBBBKKBKBBBK..',
        '.KBKBBKBKBK.MK.KBKK..',
        '.KBBBBKKKK.....KK.K..',
        '.KBBKBK...........K..',
        '..KBKBK..............',
        '...KKK...............',
      ],
      [
        '.....KKKKKKKK........',
        '...KKCCCBCCHBKK......',
        '..KCHHCCBBCCBCCKK....',
        '.KCCBBCBBBBBBBHCBK...',
        'KCBBBBCBBBBKBBBCCBK..',
        'KBBCCBBBBBKKKBBBBCK..',
        'KBCBKBCCBK..KBBBBBK..',
        'KBBBCCBK.....KKCBBK..',
        'KBBKCBK.......KKBCK..',
        'KBCBBBK........KBBK..',
        'KBBBKBBK........KKK..',
        'KBBBKKBK..........K..',
        'KBBBK.KK.............',
        '.KKBBK.KK............',
      ],
      [
        '......KKKKKKKK.......',
        '....KKCCCCHCCBKK.....',
        '...KBCHHCCCCBCBBK....',
        '..KCCCCCCBCBBBBBBK...',
        '..KCBBBBBBBBBBBBBK...',
        '.KCBBBBBBKBBKBKBBBK..',
        '.KBBBBBBKKKK.K.KBKK..',
        '.KBCBBBK........KK...',
        '..KBCBK..............',
        '..KBBBK..............',
        '...KKBK..............',
        '.....KK..............',
      ],
      [
        '.........KKKK........',
        '....KKKKKCHCBKKK.....',
        '..KKCHHCCBBBBCBKKK...',
        '.KCCBCCBBCCBBBCCHCK..',
        '.KCCBBBBBBBBKBBCCBK..',
        'KBBBCBCCCBBKCCBKKBBK.',
        'KCCBKBBBKBKKKBBBCCBK.',
        '.KBBBCCBBBK..KKBBKKK.',
        'KCCBKKKBBK.....KKBBK.',
        'KBBBK.KKK.......KKBK.',
        '.KBBKBK............K.',
        '..KKKK...............',
      ],
    ]
    body(4, style === 2 ? 2 : 1, tops[style])
    if (gear === 1)
      body(5, 4, [
        '.......xxxxx.xxxx..',
        '...xxxxxyzzzxyzzzx.',
        '.xxjjjyxbwbsxbwbxx.',
        'xjjjxxxxybbbyybbjx.',
        '.xxx....xxxx.xxxx..',
      ])
    if (gear === 2) body(9, 11, ['...xxxx..xxxx.', 'xxx....xx....x', '...x...x.x...x', '...xxxxx.xxxxx'])
    if (gear === 3)
      body(4, 0, [
        '......xxxxxxxx......',
        '....xxggggggffxx....',
        '...xggffffffwfffxx..',
        '..xfffeeffeywyfffx..',
        '..xffeffffeeyeeffx..',
        '.xeeeeeeddddddddddx.',
        '.xdddddxxxxxxxxxxxx.',
        '.xxx..xxxxxxxxxxxxxx',
      ])
    if (gear === 4)
      body(4, 5, [
        '..xx............',
        '.xqsx...........',
        '.xqsx...........',
        'xxqqxx..........',
        'xnnnnnx.........',
        'xnqyyqx.........',
        'xnywwyx.........',
        'xnyyyqx.........',
        '.xnnnx..........',
        '..xxx...........',
      ])
    return cv
  }
  const cache = new Map()
  function face(value, size = 58, dir = false, pose = false) {
    const look = looks(value)
    const key =
      Object.keys(wardrobe)
        .map((k) => look[k])
        .join('') + Number(pose)
    if (!cache.has(key)) {
      if (cache.size >= 80) cache.clear()
      const cv = sheet(27, 27),
        { layer } = paint(cv)
      layer(player(look, 0, false, pose ? 1 : 0), 0, 2)
      cache.set(key, cv.toDataURL())
    }
    return `<img class="dock-portrait${dir ? ' flipped' : ''}" width="${size}" height="${size}" src="${cache.get(key)}" alt="" decoding="sync">`
  }
  return {
    sheet,
    paint,
    random,
    colors,
    round,
    mix,
    range,
    named,
    player,
    face,
    defaultLook,
    wardrobe,
    validLook,
    palette,
    coats,
    hair,
    skin,
  }
})()
