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
      D: '#2c2032',
      I: '#5e3632',
      U: '#94563b',
      W: '#fffdec',
      P: mix(L, '#d9faff', 0.33),
      R: '#384c60',
      V: '#5c818c',
      T: '#82a9a9',
    }
  }
  // Idle scenes should never start or freeze with someone's eyes shut.
  const blinks = (frame, phase) => islandMotion.enabled() && frame % 67 === phase

  // The same boots are used at rest and on the path. Bend the knee of the
  // lifted leg while keeping the other boot planted in world coordinates.
  function leg(b, p, x, floor, far, bend = 0, stance = 3) {
    const hip = 12 + (far ? stance : -stance)
    const knee = round((hip + x) / 2 + bend)
    const y = floor - 4
    const joint = round((31 + y) / 2)
    for (let i = 0; i < 2; i++) {
      const color = i ? (far ? p.n : p.t) : p.x
      b.line(hip + i, 31, knee + i, joint, color, 4 - 2 * i)
      b.line(knee + i, joint, x + i, y, color, 4 - 2 * i)
    }
    b.sprite(
      x,
      y,
      far ? ['xxxxx.', 'xjnnxx', 'xnnnnx', 'xxxxxx'] : ['xxxxx.', 'xjqqxx', 'xjjttx', 'xxxxxx'],
      p
    )
  }
  function player(value, gait = null, blink = false, pose = 0) {
    const look = looks(value),
      { style, gear } = look
    const cv = sheet(28, 40),
      b = paint(cv),
      { sprite } = b,
      p = palette(look)
    const body = (x, y, rows) => sprite(x, y, rows, p)
    const arm = (x, y, rows, direction = 1) => {
      if (!gait) return body(x, y, rows)
      const swing = gait.swing * direction
      rows.forEach((row, i) => {
        const f = i / (rows.length - 1)
        body(x + round(f * swing), y + i - round((f * Math.abs(swing)) / 4), [row])
      })
    }
    if (!gait) {
      leg(b, p, 15, 40, true)
      leg(b, p, 9, 40, false)
    }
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
      arm(
        16,
        22,
        ['.xxxx..', '.xffex.', '.xefex.', '..xfgex', '..xdedx', '..xxxxx', '...xMSx', '...xSMx', '....xx.'],
        -1
      )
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
    arm(6, 21, [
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
      '..KBBMSSSSSSSSMK.',
      '..KBBMSSSSSSSLMK.',
      '..KBBMSSSSSSSLMK.',
      '.KKBBMSSSSSSSLMK.',
      '.KFMMSSSSSSLSSMK.',
      '.KMFMMSSSSSLSSMK.',
      '..KFMSSSSSSSSMK..',
      '...KKMMSSSaaSMK..',
      '....KKMFMMSMMK...',
      '......xKKKKKK....',
    ])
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
    // Keep the fringe just above both eyes for every haircut.
    body(17, 10, ['SSLMK', 'SSLMK', 'SSLMK'])
    if (gear === 1)
      body(5, 4, [
        '.......xxxxx.xxxx..',
        '...xxxxxyzzzxyzzzx.',
        '.xxjjjyxbwbsxbwbxx.',
        'xjjjxxxxybbbyybbjx.',
        '.xxx....xxxx.xxxx..',
      ])
    // Leave skin between the far eye and the outline. The glasses have a
    // wider near lens, a small brass bridge and light catching the top left.
    if (gear === 2) {
      body(8, 10, ['....RRRV..VRV.', '...VWPPPV.VWPV', 'RRyTPPPPVyVPPV', '...TPPPPV.TPPT', '....TTTT...TT.'])
      for (const x of [13, 18]) body(x, 11, blink ? ['..', '..', 'II'] : ['.I', 'WD', 'UI'])
    } else {
      for (const x of [12, 17]) body(x, 11, blink ? ['...', '...', '.II'] : ['.ID', 'LWD', '.UI'])
    }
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
  // Portraits have two pixels per map pixel. Use that space to separate
  // the upper lashes, iris and catchlight, keeping the spectacle wire thin.
  function closeup(value, blink = false, pose = 0) {
    const look = looks(value)
    const b = paint(sheet(56, 80))
    const glasses = look.gear === 2
    b.layer(player(glasses ? { ...look, gear: 0 } : look, 0, blink, pose), 0, 0, 1, 2)
    const p = palette(look)
    const put = (x, y, rows) => b.sprite(x, y, rows, p)
    p.A = mix(p.M, p.S, 0.56)
    p.J = '#c48043'
    for (const x of [25, 35]) b.r(x, 22, 5, 6, p.S)
    if (glasses) {
      p.u = mix(p.S, '#cffff5', 0.2)
      p.v = mix(p.L, '#dbfbec', 0.4)
      put(16, 23, ['...RRR', 'RRRyyj', 'RR....'])
      put(22, 20, [
        '..VRRRRRRVT.',
        '.RPvvvvuuuvR',
        'RWWuuuuuuuuR',
        'RWuuuuuuuuuV',
        'VvuuuuuuuuuV',
        'VuuuuuuuuuuV',
        'TuuuuuuuuuuT',
        '.VuuuuuuuuvV',
        '.TVTvvvvvVT.',
        '...AVVVVV...',
      ])
      put(34, 23, ['R', 'y'])
      put(35, 20, [
        '..VRRRRV..',
        '.RPvvuuuR.',
        'RWvuuuuuvR',
        'VvuuuuuuuV',
        'VuuuuuuuuV',
        'VuuuuuuuuV',
        'TuuuuuuuuT',
        '.VuuuuuvV.',
        '..TvvvVT..',
        '...VVV....',
      ])
    } else put(25, 19, ['.III.......III.', 'IAAA......A...I'])
    for (const x of [25, glasses ? 36 : 35]) {
      if (blink) put(x, 25, ['I...II', '.IIII.'])
      else put(x, 22, ['.IIII.', '.DDDD.', 'LWWDD.', 'PWDDI.', 'LPDDU.', '..UJU.'])
    }
    put(30, 31, ['......a', '..aaaaM', 'SSMMMM.'])
    return b.cv
  }
  // The route and the coast each have their own native sprite, sharing
  // the full-size character's palette and the saved wardrobe indices.
  function mini(value, width, blink = false) {
    const look = looks(value)
    const { style, gear } = look
    const small = width === 14
    const cv = sheet(width, small ? 20 : 29)
    const { sprite } = paint(cv)
    const p = palette(look)
    const put = (x, y, rows) => sprite(x, y, rows, p)
    if (small) {
      if (style === 1)
        put(2, 4, ['KKBBBBBBBK', 'KCCBBBBBBK', 'KBCBBBBBBK', 'KBBBBBBBBK', 'KBBKBBBKKK', 'KKBKKBK'])
      if (style === 2) put(0, 0, ['.KKKK.', 'KHCBKy', 'KBBKyy', 'KBK...', 'KK....', '.K....'])
      put(0, 9, [
        '.xixxxiiihhx',
        'xhyxnhhhihx.',
        '.xxsxfggigx.',
        '..xqxfefifex',
        '..xnxeeedyfx',
        '..xnxMSxjjyx',
        '...xxddxeeex',
        '....xntxxnx.',
        '....xqtxxnx.',
        '....xjjxxjjx',
        '....xxxxxxxx',
      ])
      put(3, 3, [
        'KBBMMSSSMK',
        'KBBMSSSSLK',
        'KMMSSSSSLK',
        'KMSSSLSSMK',
        '.KMSSSSMK.',
        '..KMSaMK.',
        '...KKKK..',
      ])
      const tops = [
        ['.....K....', '..KKKCKKK.', '.KCHCCCBBK', 'KCCBBBBBBK', 'KBBK..K..K', '.KBK......'],
        ['...KKKKK..', '.KKCHCCBK.', 'KCCBBBCCBK', 'KBBBK.KCBK', 'KBBK....KK', 'KBK.......'],
        ['..........', '..KKKKKK..', '.KHCCCCBKK', '.KCBBBBBBK', '.KBB..K..K', '..KK......'],
        ['.KK.KKKK..', 'KHHKCCBBK.', 'KCCBCHCCBK', 'KBCBBKBBBK', '.KBB..K..K', '..KK......'],
      ]
      put(2, 0, tops[style])
      if (gear === 2) {
        put(4, 4, ['..RV.VR..', 'RyTPPV.PV', '..TT.TT..'])
        put(6, 5, [blink ? 'II.II' : 'WD.WD'])
      } else put(6, 5, blink ? ['.....', 'II.II'] : ['WD.WD', 'SI.SI'])
      if (gear === 1) put(2, 1, ['....xxxxx.', '..jxybxybx', 'xjjxWzjWzx', '....RR.RR.'])
      if (gear === 3) put(2, 0, ['...xxxx...', '..xggfyx..', '.xfeewffx.', 'xxddxxxxxxx'])
      if (gear === 4) put(2, 3, ['.sx', 'xqx', 'xyx', 'xix', '.x.'])
      return cv
    }
    if (style === 1)
      put(3, 6, [
        '.KKBBBBBBBBBBK',
        'KCCBBBBBBBBBBK',
        'KBCBBBBBBBBBBK',
        'KBBBBBBBBBBBBK',
        'KCBBBBBBBBBBBK',
        'KBBBBBBBBBBBBK',
        'KBCBBBBBBBBBBK',
        'KBBKBBBBBBKKKK',
        '.KKBKKBKK.K...',
      ])
    if (style === 2)
      put(0, 0, [
        '..KKKKK..',
        '.KHCCBBK.',
        'KCCBBKyyK',
        'KBBKKKiyK',
        'KBK...KK.',
        'KBK......',
        '.KK......',
        'KBK......',
        'KK.......',
      ])
    put(1, 12, [
      '..xx...xxxxxxx.',
      '.xiixxxiiiiihhx',
      'xhhxnhhhhhhhix.',
      '.xxsxxefggihgx.',
      '.xsnxggfeiwifx.',
      '.xqnxfeeffifeex',
      '.xsnxeeefeifdfx',
      '.xqnxefeeefdedx',
      '.xnnxdddeeyyyxx',
      '.xqnxMSxjjayjMx',
      '..xxdxxeeaaadxx',
      '...xddeedxxedx.',
      '....xxxxntxxx..',
      '.....xqtxxnx...',
      '.....xntxxnx...',
      '.....xjjxxjjx..',
      '.....xxxxxxxx..',
    ])
    put(5, 4, [
      '.KBBBBBBBBK.',
      'KKBBFMMMMMK.',
      'KBBMSSSSSLMK',
      'KBBMSSSSSSSK',
      'KMMSSSSSSSLK',
      'KFMSSSSLSSSK',
      '.KMSSSSLSSMK',
      '.KKMSSSaaMK.',
      '...KMSSSMK..',
      '....KKKKK...',
    ])
    const tops = [
      [
        '......K.......',
        '...KKKCKKKK...',
        '..KCCHCCCBBKK.',
        '.KCCCBBCBBCBK.',
        'KBCBBBBKBBBBBK',
        'KBBBBKKK.KKBKK',
        '.KBBKK.....KK.',
        '..KBK.......K.',
      ],
      [
        '....KKKKKK....',
        '..KKCCHCCBKK..',
        '.KCHCBBBCCCBK.',
        'KCCBBBBKBBCCBK',
        'KBBBBKK..KBBCK',
        'KBCBK.....KBBK',
        'KBBBK......KBK',
        'KBBK........KK',
      ],
      [
        '..............',
        '....KKKKKK....',
        '...KHCCHCCKK..',
        '..KCBBBBBCCBK.',
        '..KCBBBBBBBBBK',
        '..KBBKKKK.KBKK',
        '..KBK......KK.',
        '...KK.........',
      ],
      [
        '......KKKK....',
        '..KKKKCHCCKK..',
        '.KCHCCBBCHCBK.',
        'KCCBBCHCBBBCBK',
        'KCBBBBCBBBBBBK',
        'KBBKKBK..KBBBK',
        '.KBBKK....KKKK',
        '..KK........K.',
      ],
    ]
    put(3, 0, tops[style])
    if (gear === 2) {
      put(6, 7, ['...RR..RR..', 'RyVPPPVPPTV', '..VPPPVPPTV', '...TT..TT..'])
      for (const x of [9, 13]) put(x, 8, blink ? ['..', 'II'] : ['WD', 'PI'])
    } else {
      for (const x of [9, 13]) put(x, 8, blink ? ['..', 'II'] : ['WD', 'LI'])
    }
    if (gear === 1)
      put(4, 2, ['.....xxxxxxx.', '...xxyzzxyzzx', 'xjjjxWbsxWbsx', '...xxbbbybbjx', '.....xxx.xxx.'])
    if (gear === 3)
      put(3, 0, [
        '....xxxxxxx...',
        '..xxgggffyfx..',
        '.xgfffeeywyfx.',
        '.xffeeeffyffx.',
        'xeeeeedddddddx',
        'xxxx..xxxxxxxxx',
      ])
    if (gear === 4) put(3, 4, ['..sx.', '.xqsx', 'xxqqx', 'xnyyx', 'xywwx', 'xnyyx', '.xxx.'])
    return cv
  }

  // Measure along the deck, allowing extra time and shorter strides on
  // steep stairs. Both maps and rooms use the same world-space footfalls.
  function walker(look, path) {
    const p = palette(look)
    const rest = [player(look), player(look, 0, true)]
    const arms = Array.from({ length: 9 }, (_, i) => player(look, { swing: i - 4 }))
    const cel = paint(sheet(28, 46))
    const track = []
    let length = 0
    for (const [x, y] of path) {
      const prev = track.at(-1)
      if (prev) length += Math.hypot(x - prev.x, (y - prev.y) * 1.55)
      track.push({ x, y, length })
    }
    function at(value, field = 'length') {
      let i = 1
      while (i < track.length - 1 && value > track[i][field]) i++
      const a = track[i - 1],
        b = track[i]
      const f = (value - a[field]) / (b[field] - a[field])
      return { x: range(a.x, b.x, f), y: range(a.y, b.y, f), length: range(a.length, b.length, f) }
    }
    let pos, to, from, dir, started, duration, steps, progress, turning
    function advance(x, facing, now = performance.now()) {
      const goal = at(x, 'x')
      if (!pos || !islandMotion.enabled()) {
        pos = to = goal
        progress = 1
        dir = facing
        turning = false
      } else if (to.x !== goal.x) {
        from = pos
        to = goal
        const distance = Math.abs(goal.length - from.length)
        dir = Math.sign(goal.x - from.x) || facing
        started = now
        // Walk to adjacent stops, pick up the pace for a longer crossing.
        steps = Math.max(2, round((distance + 4) / 14.5))
        duration = (1000 * distance) / Math.min(138, 64 + distance * 0.16) + 90
        progress = distance < 4 ? 1 : 0
      }
      if (progress < 1) {
        // Short acceleration and braking, constant speed in the middle.
        const u = Math.max(0, Math.min(1, (now - started) / duration))
        const ramp = Math.min(0.25, 90 / duration)
        const edge = Math.min(u, 1 - u)
        const d = (edge < ramp ? (edge * edge) / (2 * ramp) : edge - ramp / 2) / (1 - ramp)
        progress = u < 0.5 ? d : 1 - d
        pos = at(range(from.length, to.length, progress))
      }
      if (progress === 1) {
        pos = to
        // Finish the step before turning to face the machine.
        turning = dir !== facing && now < started + duration + 100
        if (!turning) dir = facing
      }
      return round(pos.x)
    }
    function stride() {
      const distance = Math.abs(to.length - from.length)
      const phase = progress * steps
      const n = Math.floor(phase),
        f = phase - n
      const lift = Math.sin(f * Math.PI)
      const bob = round(lift)
      // Keep the first and last footholds at the width of the resting stance.
      function foothold(i) {
        if (i < 0) return -3
        if (i === 0) return 3
        if (i === steps - 1) return distance - 3
        if (i === steps) return distance + 3
        return ((i + 0.5) * distance) / steps
      }
      const planted = at(from.length + dir * foothold(n))
      const swing = at(from.length + dir * range(foothold(n - 1), foothold(n + 1), f * f * (3 - 2 * f)))
      cel.c.clearRect(0, 0, cel.w, cel.h)
      for (let i = 0; i < 2; i++) {
        const raised = n % 2 !== i
        const boot = raised ? swing : planted
        const offset = (round(boot.x) - round(pos.x)) * dir
        leg(
          cel,
          p,
          12 + offset,
          40 + bob + round(boot.y) - round(pos.y) - (raised ? round(lift * 3) : 0),
          i === 0,
          raised ? lift * 2 : 0,
          1
        )
      }
      const amplitude = Math.min(1, progress * steps, (1 - progress) * steps)
      cel.layer(arms[4 + round(4 * amplitude * Math.cos(phase * Math.PI))])
      return { image: cel.cv, bob }
    }
    function draw(b, t, pan = 0) {
      const x = round(pos.x) - pan,
        y = round(pos.y)
      const moving = progress < 1
      const frame = moving ? stride() : { image: rest[blinks(t, 43) ? 1 : 0], bob: 0 }
      b.alpha(0.54, () => {
        if (moving) {
          for (let i = -7; i <= 7; i++)
            b.r(x + i, at(x + pan + i, 'x').y - 1, 1, Math.abs(i) > 5 ? 1 : 2, colors.night)
        } else b.oval(x, y - 1, 8, 1, colors.night)
      })
      b.layer(frame.image, x - 14 * dir, y - 40 - frame.bob, dir)
      return moving || turning
    }
    return { advance, draw }
  }
  const cache = new Map()
  function face(value, size = 58, dir = false, pose = false) {
    const look = looks(value)
    const scale = size >= 46 ? 2 : 1
    const key =
      Object.keys(wardrobe)
        .map((k) => look[k])
        .join('') +
      Number(pose) +
      scale
    if (!cache.has(key)) {
      if (cache.size >= 80) cache.clear()
      const cv = sheet(27 * scale, 27 * scale),
        { layer } = paint(cv)
      const image = scale === 2 ? closeup(look, false, pose ? 1 : 0) : player(look, 0, false, pose ? 1 : 0)
      layer(image, 0, 2 * scale)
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
    mini,
    closeup,
    blinks,
    walker,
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
