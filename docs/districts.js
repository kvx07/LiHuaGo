'use strict'
// A district is a view of existing chapters. Visits, map selections and
// postcards never change the learning record or the recommended range.
const districtAtlas = (() => {
  const regions = [
    ['port', '晨曦港口', '运动学', 'P01 P02 P05', '木桥上的轨迹从哪里开始量？'],
    ['mill', '风车丘陵', '力学', 'P03 P04 P06 P08 P14 P15 P31 P33', '矿车还在上坡，合力一定沿坡向上吗？'],
    ['sky', '云端观测站', '天体与近代物理', 'P07 P27 P30', '从观测台看卫星，先分清高度和轨道半径。'],
    [
      'coil',
      '雷鸣工坊',
      '电磁学',
      'P09 P10 P11 P12 P13 P18 P19 P20 P21 P22 P32',
      '从场的方向追到力的方向，再看运动怎样改变。',
    ],
    ['glass', '琉璃海岸', '光与波', 'P16 P17 P26 P29', '站在灯塔下，沿着光线找每一次转向。'],
    ['steam', '蒸汽矿区', '热学与能源', 'P23 P24 P25 P28', '矿车开动时，锅炉送来的能量都去了哪里？'],
    [
      'ore',
      '元素山谷',
      '无机化学与工艺',
      'C01 C02 C03 C05 C08 C24',
      '追踪矿石中同一种元素，看它的价态怎么变。',
    ],
    ['tide', '潮汐研究所', '水溶液与反应原理', 'C06 C09 C10 C11 C12', '池水稀释前后，哪些粒子的数量会变？'],
    ['leaf', '翡翠温室', '有机化学', 'C07 C16 C17 C18 C19 C20', '从分子里圈出官能团，推断可以发生的变化。'],
    ['gem', '晶石洞窟', '结构化学', 'C04 C13 C14 C15 C26', '看清晶胞的边界，数一数每个位置归属的份额。'],
    ['still', '炼金工坊', '实验与应用', 'C21 C22 C23 C25', '从想验证的结论出发，该做哪一组对照？'],
  ].map(([id, name, topic, codes, cue], i) => ({
    id,
    name,
    topic,
    sub: codes[0],
    codes: codes.split(' '),
    cue,
    i,
  }))
  const chaptersHere = new Map(regions.flatMap((d) => d.codes.map((code) => [code, d])))
  function of(s) {
    return chaptersHere.get(s?.code || String(s?.id || s).split('-')[0])
  }
  function memory(s) {
    if (!s?.qs?.length || s.custom || !of(s)) return ''
    const v = tripSaved(s)
    const review = s.transfer && stat(s.transfer)
    if (review?.miss && !review.independent) return '新情境题还需要订正，回头再读一次题设。'
    const retry = s.qs.findIndex(missed)
    if (retry >= 0) return `第 ${retry + 1} 题还需要订正，先试着自己列出第一步。`
    if (review?.spaced || mastered(s)) return '初练满一周后，你独立答对了新情境题。'
    if (v?.passedPaper) return '你已独立做对这关的真题改编题和变式。'
    const fixed = s.qs.findIndex((q) => stat(q).corrected || (stat(q).miss && won(q)))
    if (fixed >= 0) return `你独立改对了第 ${fixed + 1} 题，还记得改动的是哪一步吗？`
    const count = s.qs.filter((q) => stat(q).best).length
    if (count === s.qs.length) return '这关的四道分阶题，你都曾独立答对。'
    if (count) return `四道分阶题里，你已独立答对过 ${count} 道。`
    if (v?.operation)
      return v.operation.solo
        ? '你曾独立完成这处操作，怎样用一句话解释结果？'
        : '你已经完成操作，可以再试着独立解释原因。'
    return ''
  }

  // Historical passes follow honorStats. A later mistake belongs to the
  // review queue and does not undo the learner's earlier accomplishment.
  const passed = (s) => s.qs.every((q) => stat(q).best)
  function report(d) {
    const sites = d.codes.flatMap((code) => chapters[code].list.filter((s) => !s.custom))
    const complete = sites.filter(passed).length
    const lit = sites.some((s) => tripSaved(s)?.operation || s.qs.some((q) => stat(q).best))
    const level = complete && complete === sites.length ? 3 : complete ? 2 : lit ? 1 : 0
    return { d, sites, complete, level }
  }

  // Calendar accents are local. The learner's night and festival choices
  // always take precedence over seasonal foliage on the default coast.
  const months = ['冬', '冬', '春', '春', '春', '夏', '夏', '夏', '秋', '秋', '秋', '冬']
  const seasonNames = { 春: '春日', 夏: '盛夏', 秋: '金秋', 冬: '冬日' }
  function season(date = new Date()) {
    const m = date.getMonth()
    const choice = shoreSeason()
    const key = choice === 'island' ? months[m] : choice
    const term =
      m === 5
        ? '毕业季'
        : m === 8
          ? '开学季'
          : m === 6 || m === 7
            ? '暑期'
            : m < 1 || m > 7
              ? '上学期'
              : '下学期'
    return { key, title: seasonNames[key] || shoreSeasons[key].name, term }
  }

  // Render the same 32×32 model into a map sprite and a compact SVG.
  // Replay dockArt's integer rectangles into rows, avoiding canvas readback.
  function drawModel(id, on, { r, pt, line, oval, poly }) {
    const k = '#162e40',
      dark = '#2b4a58',
      sea = '#267c86',
      blue = '#4695a8',
      aqua = '#95e3dc',
      snow = '#fffcdf',
      pale = '#c6d8c9',
      white = '#f4e5bb',
      tan = '#d18b48',
      brown = '#8a4d37',
      red = '#b74434',
      coral = '#fb7841',
      brass = '#feba4c',
      gold = '#ffe580',
      leaf = '#64ad59',
      vivid = '#bde76a',
      pine = '#286858',
      plum = '#795179',
      orchid = '#c98cca',
      icy = '#aceef6',
      light = on ? gold : '#6f96a1'
    function block(x, y, w, h, c, edge = k) {
      r(x, y, w, h, edge)
      r(x + 1, y + 1, w - 2, h - 2, c)
    }
    function spark(x, y, c) {
      r(x - 2, y, 5, 1, c)
      r(x, y - 2, 1, 5, c)
    }
    function gem(x, y, h, c, l, d) {
      poly([x - 4, y - h + 4, x, y - h, x + 4, y - h + 4, x + 3, y, x - 3, y], k)
      poly([x - 3, y - h + 5, x, y - h + 1, x + 3, y - h + 4, x + 2, y - 1, x - 2, y - 1], c)
      r(x, y - h + 4, 2, h - 5, d)
      line(x - 2, y - h + 5, x, y - h + 2, l)
      r(x - 2, y - h + 6, 1, h - 9, l)
      pt(x, y - h + 2, snow)
    }
    function wheels() {
      for (const x of [9, 21]) {
        oval(x, 25, 4, 4, k)
        oval(x, 25, 3, 3, red)
        oval(x, 25, 1, 1, white)
      }
      line(9, 25, 21, 25, white)
    }
    function vent(x, y) {
      block(x, y, 5, 10, tan)
      block(x - 1, y - 1, 7, 4, red)
      if (on) {
        r(x + 1, y - 3, 3, 2, aqua)
        r(x + 3, y - 5, 4, 2, pale)
        r(x + 5, y - 6, 4, 2, snow)
      }
    }
    if (id === 'port') {
      r(17, 3, 1, 16, k)
      line(18, 7, 27, 19, k)
      r(18, 3, 6, 3, red)
      r(18, 3, 4, 1, coral)
      vent(7, 9)
      block(6, 13, 12, 7, white)
      r(5, 12, 14, 2, k)
      for (const x of [8, 12]) r(x, 15, 3, 3, sea)
      block(18, 16, 7, 5, tan)
      poly([1, 18, 30, 18, 26, 27, 8, 27], k)
      poly([3, 19, 28, 19, 26, 23, 7, 23], red)
      r(4, 19, 24, 1, white)
      for (const x of [10, 16, 22]) r(x, 21, 2, 2, light)
      r(1, 26, 27, 2, sea)
      r(5, 26, 10, 1, aqua)
      r(18, 27, 12, 2, blue)
    } else if (id === 'mill') {
      poly([11, 9, 20, 9, 24, 28, 7, 28], k)
      poly([12, 9, 19, 9, 22, 27, 9, 27], white)
      r(17, 13, 3, 14, tan)
      block(13, 21, 5, 7, brown)
      poly([6, 15, 15, 5, 25, 15], k)
      poly([9, 14, 15, 7, 22, 14], red)
      for (const [x, y] of [
        [-9, -9],
        [9, -9],
        [9, 9],
        [-9, 9],
      ]) {
        const a = Math.sign(x),
          b = Math.sign(y)
        line(15, 12, 15 + x, 12 + y, k, 2)
        line(14 + 4 * a, 11 + 4 * b, 14 + x, 11 + y, k, 5)
        line(15 + 4 * a, 12 + 4 * b, 15 + x, 12 + y, white, 3)
        line(15 + 4 * a, 12 + 4 * b, 15 + x, 12 + y, snow)
      }
      oval(16, 13, 3, 3, k)
      oval(16, 13, 2, 2, brass)
      pt(16, 13, red)
      r(4, 27, 24, 2, pine)
    } else if (id === 'sky') {
      oval(14, 17, 11, 10, k)
      oval(14, 17, 10, 9, aqua)
      oval(14, 18, 8, 9, blue)
      r(11, 8, 5, 9, k)
      block(3, 18, 23, 11, white)
      r(2, 17, 25, 3, k)
      r(3, 18, 22, 1, pale)
      r(19, 20, 6, 8, tan)
      for (const x of [6, 13, 20]) block(x, 21, 4, 5, light)
      line(13, 11, 23, 4, k, 6)
      line(14, 12, 24, 5, brass, 4)
      line(20, 4, 25, 11, k, 3)
      line(23, 3, 28, 9, k, 2)
      line(24, 4, 28, 9, icy)
      spark(6, 5, brass)
    } else if (id === 'coil') {
      block(3, 21, 26, 8, dark)
      for (const x of [5, 20]) {
        block(x + 1, 6, 5, 17, pale)
        block(x, 5, 7, 5, blue)
        for (const y of [10, 14, 18]) {
          block(x - 1, y, 9, 4, coral)
          r(x, y + 1, 4, 1, gold)
        }
      }
      r(6, 24, 14, 2, blue)
      r(23, 24, 3, 2, light)
      poly([17, 1, 23, 1, 18, 10, 23, 10, 11, 24, 14, 14, 9, 14], k)
      poly([18, 2, 21, 2, 16, 11, 20, 11, 13, 20, 16, 13, 11, 13], gold)
    } else if (id === 'glass') {
      poly([12, 9, 20, 9, 24, 28, 8, 28], k)
      poly([13, 10, 19, 10, 22, 27, 10, 27], snow)
      r(11, 17, 10, 4, red)
      r(10, 20, 12, 2, coral)
      block(10, 8, 12, 8, light)
      r(15, 9, 2, 6, red)
      poly([6, 9, 16, 1, 26, 9], k)
      poly([9, 8, 16, 3, 23, 8], red)
      r(8, 14, 16, 2, k)
      block(14, 23, 4, 5, brown)
      for (const x of [3, 24]) {
        r(x, 10, 5, 2, brass)
        r(x + 1, 9, 3, 1, gold)
      }
      r(3, 27, 26, 2, sea)
      r(1, 28, 10, 2, aqua)
    } else if (id === 'steam') {
      vent(20, 8)
      block(3, 8, 12, 17, tan)
      block(1, 6, 16, 4, red)
      block(5, 11, 7, 7, light)
      block(13, 14, 15, 10, sea)
      r(14, 15, 12, 2, aqua)
      r(23, 15, 2, 7, brass)
      block(2, 21, 28, 4, red)
      wheels()
    } else if (id === 'ore') {
      gem(9, 25, 18, tan, gold, brown)
      gem(17, 22, 20, brass, snow, coral)
      gem(23, 25, 14, tan, light, brown)
      poly([1, 16, 8, 19, 11, 24, 20, 23, 26, 17, 30, 16, 28, 28, 5, 28], k)
      poly([3, 18, 8, 21, 10, 25, 20, 24, 26, 20, 29, 18, 27, 27, 6, 27], dark)
      r(4, 24, 9, 2, sea)
      r(19, 26, 5, 1, blue)
      spark(26, 5, gold)
    } else if (id === 'tide') {
      block(3, 15, 26, 13, aqua)
      block(2, 14, 28, 4, pale)
      r(4, 20, 24, 7, blue)
      r(6, 21, 12, 2, icy)
      r(19, 24, 8, 1, aqua)
      block(5, 5, 4, 13, tan)
      r(4, 5, 16, 2, k)
      block(15, 1, 6, 9, snow)
      r(16, 4, 4, 4, blue)
      r(17, 10, 2, 3, k)
      r(14, 9, 8, 2, k)
      pt(17, 13, aqua)
      r(16, 14, 4, 4, light)
      r(17, 18, 2, 1, snow)
      spark(24, 21, snow)
    } else if (id === 'leaf') {
      oval(16, 17, 13, 12, k)
      oval(16, 17, 12, 11, aqua)
      oval(16, 18, 10, 10, sea)
      oval(16, 19, 8, 11, aqua)
      block(3, 15, 26, 14, sea)
      r(4, 16, 24, 8, blue)
      for (const x of [5, 10, 20, 25]) r(x, 16, 2, 8, icy)
      r(15, 5, 2, 16, pine)
      line(13, 9, 9, 6, k, 4)
      line(17, 6, 22, 2, k, 4)
      line(12, 9, 9, 6, leaf, 3)
      line(17, 6, 22, 2, vivid, 3)
      block(12, 18, 8, 11, light)
      r(15, 19, 1, 9, pine)
      for (const x of [4, 22]) {
        oval(x + 2, 24, 4, 4, pine)
        oval(x + 1, 23, 3, 2, leaf)
        pt(x + 2, 23, vivid)
      }
    } else if (id === 'gem') {
      poly([1, 28, 2, 16, 8, 6, 17, 2, 26, 6, 30, 17, 31, 28], k)
      poly([2, 26, 4, 15, 9, 7, 17, 4, 24, 7, 29, 16, 30, 27], plum)
      oval(16, 19, 10, 11, k)
      r(9, 18, 16, 10, k)
      gem(16, 28, 18, aqua, snow, blue)
      gem(9, 29, 11, orchid, white, plum)
      gem(23, 29, 12, orchid, white, plum)
      spark(11, 9, light)
    } else if (id === 'still') {
      block(6, 4, 7, 13, pale)
      block(4, 3, 11, 4, red)
      line(10, 9, 25, 15, k, 3)
      line(11, 9, 24, 14, snow, 2)
      line(12, 8, 20, 11, blue, 3)
      oval(9, 20, 8, 8, k)
      oval(9, 20, 7, 7, snow)
      oval(9, 21, 6, 5, coral)
      r(3, 18, 13, 3, coral)
      r(5, 16, 2, 6, snow)
      pt(11, 21, light)
      block(22, 14, 5, 6, white)
      poly([22, 18, 27, 18, 31, 28, 18, 28], k)
      poly([23, 18, 26, 18, 29, 27, 20, 27], pale)
      r(22, 23, 5, 3, sea)
      r(21, 25, 7, 2, blue)
    }
  }

  const sprites = new Map()
  function model(id, on = true) {
    const key = id + (on ? '+' : '-')
    if (!sprites.has(key)) {
      const cv = dockArt.sheet(32, 32)
      drawModel(id, on, dockArt.paint(cv))
      sprites.set(key, cv)
    }
    return sprites.get(key)
  }

  const paths = new Map()
  function badge(s, size = 32) {
    const d = of(s)
    if (!d) return ''
    if (!paths.has(d.id)) {
      const rows = Array.from({ length: 32 }, () => Array(32))
      const ink = {
        fillRect(x, y, w, h) {
          for (let j = Math.max(y, 0); j < Math.min(y + h, 32); j++)
            rows[j].fill(this.fillStyle, Math.max(x, 0), Math.max(x + w, 0))
        },
      }
      drawModel(d.id, true, dockArt.paint({ width: 32, height: 32, getContext: () => ink }))
      const colors = new Map()
      for (const [y, row] of rows.entries()) {
        for (let x = 0; x < 32; x++) {
          const color = row[x]
          if (!color) continue
          let len = 1
          while (row[x + len] === color) len++
          colors.set(color, (colors.get(color) || '') + `M${x} ${y}h${len}v1h-${len}z`)
          x += len - 1
        }
      }
      paths.set(d.id, [...colors].map(([color, path]) => `<path fill="${color}" d="${path}"/>`).join(''))
    }
    const width = Number.isFinite(size) && size > 0 ? Math.round(size) : 32
    return `<svg class="district-emblem" aria-hidden="true" width="${width}" height="${width}" viewBox="0 0 32 32" shape-rendering="crispEdges">${paths.get(d.id)}</svg>`
  }

  // Hand-placed towns, in the same reading order on both charts. Keep
  // labels and all controls in HTML, including when the scene is paused.
  const charts = {
    wide: {
      w: 550,
      h: 186,
      columns: 6,
      rows: [
        [0, 1, 2, 3, 4, 5],
        [6, 7, 8, 9, 10],
      ],
      xy: [
        [48, 54],
        [137, 43],
        [227, 57],
        [321, 44],
        [411, 53],
        [501, 45],
        [77, 132],
        [175, 141],
        [277, 126],
        [377, 143],
        [477, 129],
      ],
    },
    small: {
      w: 204,
      h: 286,
      columns: 3,
      rows: [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [9, 10],
      ],
      xy: [
        [35, 39],
        [102, 43],
        [169, 37],
        [35, 110],
        [102, 114],
        [169, 108],
        [35, 181],
        [102, 185],
        [169, 179],
        [59, 250],
        [145, 254],
      ],
    },
  }
  const palettes = {
    // Deep sea, open water, reef, shallows, crest, ground, foliage, new growth.
    春: ['#207c87', '#349ba2', '#56beba', '#8ad5bb', '#d6f0d3', '#93c278', '#438865', '#f8b7b1'],
    夏: ['#25688a', '#288fa3', '#43b9bb', '#81d8c6', '#cbefe1', '#8bc65f', '#397f5d', '#bcdf72'],
    秋: ['#336c7f', '#4898a1', '#66b7ab', '#96d2b0', '#f5eebf', '#cea354', '#a25137', '#f2b456'],
    冬: ['#345b7a', '#477d96', '#70b1bd', '#9ad7dc', '#e5f9f2', '#c1dbc7', '#387679', '#eff9ee'],
    night: ['#12233d', '#1a3956', '#285676', '#376c88', '#6cadba', '#598e8d', '#234956', '#64979a'],
    christmas: ['#295675', '#457e99', '#6ba4c3', '#94cfdd', '#f5fae7', '#d8ece4', '#276567', '#fffbe8'],
    spring: ['#66425a', '#99605f', '#cf805e', '#f6ac73', '#ffe6a4', '#b7ba67', '#7d4433', '#e84a39'],
  }
  function pine(b, x, y, h, bark, leaf, sun) {
    b.r(x - 1, y - h, 2, h, bark)
    for (let n = 0; n < 3; n++) {
      const w = n + 1,
        top = y - h + 2 * n
      b.poly([x - w, top + 4, x, top - 1, x + w + 1, top + 4], bark)
      b.poly([x - w + 1, top + 3, x, top, x + w + 1, top + 3], leaf)
      b.r(x - w + 1, top + 1, w, 1, sun)
    }
  }
  function flag(b, x, y, level) {
    b.r(x, y - 15, 1, 15, '#102d41')
    b.r(x, y - 16, 1, 2, '#fffaad')
    b.r(x + 1, y - 14, 8, 5, '#1d3544')
    b.r(x + 1, y - 14, 7, 4, level === 3 ? '#ffc856' : '#de5436')
    b.r(x + 1, y - 14, 5, 1, '#fff29b')
    b.r(x + 9, y - 13, 2, 3, '#16374e')
    if (level === 3) {
      b.r(x - 1, y - 19, 3, 1, '#ffffce')
      b.r(x, y - 20, 1, 3, '#ffffce')
    }
  }
  function island(b, x, y, rx, status, palette, season) {
    const { r, pt, oval, poly, line, layer } = b
    const { d, level } = status
    const [, water, reef, shoal, crest, sod, green, leaf] = palette
    const dark = '#193345',
      pineGreen = '#285953',
      grey = '#637481',
      cloud = '#fffae0',
      sand = '#f4cf87',
      bank = '#b7764d',
      cedar = '#824632',
      warm = '#ff8c49'
    const id = d.id,
      compact = rx < 36
    const chance = dockArt.random(10041 + d.i * 859)
    const dull = season === 'night'
    const cold = season === '冬' || season === 'christmas'
    const ice = id === 'sky' || cold
    const ground =
      (dull
        ? '#588288'
        : {
            sky: '#e7ecea',
            ore: '#cc9967',
            gem: '#ad88a7',
            port: sand,
            glass: '#f3d994',
            steam: '#b89178',
            leaf: '#94bd5c',
            tide: '#a3cf99',
          }[id]) || sod
    const edge = id === 'gem' ? '#644967' : dull ? '#29485a' : bank
    // Uneven waterline and cliff faces share the same horizontal samples.
    const ry = compact ? 10 : 13
    for (const [rise, pad, color] of [
      [6, 5, reef],
      [5, 4, shoal],
      [5, 1, crest],
      [4, 1, dark],
      [3, 0, edge],
      [1, 0, sand],
      [-2, -1, ground],
    ]) {
      for (let j = -rx - pad; j <= rx + pad; j++) {
        const phase = d.i * 17 + j
        const t = Math.sqrt(1 - (j / (rx + pad)) ** 2)
        const half = (ry + pad) * t * (0.92 + 0.13 * Math.cos(phase * 0.37) + 0.09 * Math.sin(phase * 0.8))
        const base = y + rise + Math.sin(phase * 0.25) * 2
        r(x + j, base - half, 1, 2 * half, color)
      }
    }
    for (let j = 0; j < rx; j++) {
      const dx = Math.round((chance() - 0.5) * 1.74 * rx)
      const dy = Math.round((chance() - 0.55) * ry)
      r(x + dx, y + dy, 1 + Math.floor(chance() * 3), 1, j % 2 ? '#fff6ce66' : '#1b3b442a')
      if (Math.abs(dx) > 6 && j % 5 === 0) {
        pt(x + dx, y + dy - 1, j % 3 ? cloud : warm)
        pt(x + dx, y + dy, green)
      }
    }
    function peak(xx, yy, h, top) {
      const a = Math.round(h * 0.57)
      poly([xx - a, yy, xx - 4, yy - h + 4, xx, yy - h, xx + 3, yy - h + 3, xx + a, yy], dark)
      poly([xx - a + 2, yy, xx, yy - h + 1, xx + a - 1, yy], grey)
      poly([xx, yy - h + 1, xx + a - 1, yy, xx - 2, yy, xx + 2, yy - 6], dull ? '#293947' : '#414866')
      poly([xx - 5, yy - h + 8, xx, yy - h, xx + 6, yy - h + 9, xx, yy - h + 6, xx - 2, yy - h + 9], top)
      line(xx - a + 2, yy - 1, xx - 4, yy - h + 9, '#abd1bc')
    }
    const tree = (dx, dy, h) => pine(b, x + dx, y + dy, h, dark, ice ? pineGreen : green, ice ? cloud : leaf)
    const a = compact ? 18 : 22
    if (['gem', 'sky', 'steam', 'ore'].includes(id)) {
      const cap = ice ? cloud : id === 'gem' ? '#c79fd7' : '#edac67'
      peak(x - a + 2, y - 4, id === 'sky' ? 28 : 20, cap)
      peak(x + a - 5, y - 3, 19, cap)
      peak(x - a + 8, y - 6, 24, cap)
      tree(a + 2, -2, 12)
    } else {
      for (let j = 0; j < 5; j++) {
        const h = 10 + Math.round(chance() * 9)
        const dx = (a - 7 + (j >> 1) * 5) * (j % 2 ? -1 : 1)
        tree(dx, -6 + j, h)
      }
    }
    if (id === 'port' || id === 'tide' || id === 'glass') {
      oval(x - a + 2, y + 3, 7, 3, water)
      r(x - a - 4, y + 4, 10, 1, crest)
      for (let j = 0; j < 4; j++) {
        r(x - a - 3 + j * 3, y - 1, 3, 9, cedar)
        r(x - a - 3 + j * 3, y - 1, 2, 7, sand)
      }
    } else if (id === 'steam' || id === 'coil') {
      for (let j = -a - 4; j < a + 4; j += 4) r(x + j, y + 2, 2, 6, cedar)
      for (const yy of [y + 3, y + 6]) r(x - a - 4, yy, 2 * a + 8, 1, dark)
    } else {
      line(x - a + 1, y + 6, x + a - 2, y + 1, ice ? '#f4f9df' : sand, 2)
      line(x - 1, y, x + a - 3, y + 6, ice ? '#f4f9df' : sand, 2)
    }
    if (season === 'spring' || season === 'christmas') {
      for (const side of [-1, 1]) {
        const u = x + side * a
        r(u, y - 17, 1, 11, dark)
        r(u - 2, y - 16, 5, 6, '#b73f37')
        r(u - 2, y - 16, 5, 1, sand)
        r(u - 1, y - 15, 2, 4, '#ffbf58')
        pt(u, y - 9, '#f5bb5e')
      }
    }
    if (level) {
      for (const dx of [-a, a]) {
        r(x + dx - 1, y - 3, 2, 7, dark)
        r(x + dx - 2, y - 6, 4, 5, dark)
        r(x + dx - 1, y - 5, 2, 3, '#ffe156')
        pt(x + dx - 1, y - 4, cloud)
      }
    }
    layer(model(id, !!level), x - 16, y - 28)
    if (level >= 2) flag(b, x + a - 3, y, level)
    if (level === 3) {
      for (const u of [x - a, x + a]) {
        r(u - 3, y - 23, 7, 1, cloud)
        r(u, y - 26, 1, 7, cloud)
        pt(u, y - 23, '#ffbe3f')
      }
    }
  }
  let latest
  function tiles(sheet, states, key) {
    const signature = [sheet.w, key, ...states.map((s) => s.level)].join(':')
    if (latest?.signature === signature) return latest.cv
    const { w, h, xy, rows } = sheet
    const cv = dockArt.sheet(w, h),
      b = dockArt.paint(cv)
    const { r, pt, oval, line } = b
    const palette = palettes[key]
    const [deep, sea, reef, shoal, crest] = palette
    const random = dockArt.random(7117)
    r(0, 0, w, h, sea)
    for (let j = 0; j < Math.round((w * h) / 460); j++) {
      const x = w * random(),
        y = h * random()
      oval(x, y, 8 + random() * 40, 2 + random() * 5, j % 2 ? deep + '48' : reef + '40')
    }
    for (let j = 0; j < (w * h) / 46; j++) {
      const x = w * random(),
        y = h * random()
      r(x, y, random() * 5 + 1, 1, j % 3 ? reef + '77' : crest + '6d')
      if (j % 9 === 0) pt(x - 2, y + 1, shoal)
    }
    for (let j = 0; j < xy.length - 1; j++) {
      const [a, c] = xy[j],
        [u, v] = xy[j + 1]
      if (!rows.some((row) => row.includes(j) && row.includes(j + 1))) continue
      const n = Math.round((u - a) / 5)
      for (let i = 1; i < n; i++) {
        const x = a + ((u - a) * i) / n,
          y = c + ((v - c) * i) / n + Math.sin((i / n) * 6.28) * 2
        r(x, y + 1, 3, 2, deep)
        r(x, y, 3, 2, states[j].level && states[j + 1].level ? '#ffcf69' : crest)
      }
    }
    for (let i = 0; i < xy.length; i++) {
      const [x, y] = xy[i]
      island(b, x, y, w < 300 ? 26 : 36, states[i], palette, key)
    }
    if (w > 300) {
      for (const [x, y] of [
        [17, 101],
        [300, 92],
        [523, 142],
      ]) {
        oval(x, y, 9, 3, reef)
        r(x - 6, y, 13, 1, crest)
        r(x - 3, y - 2, 8, 2, deep)
        r(x, y - 4, 3, 3, shoal)
      }
      harborProps.gulls(b, 0, 246, 19, 0.7, crest)
    }
    latest = { cv, signature }
    return cv
  }

  // The smaller chapter maps retain their book colours. Carry the season,
  // landmark and earned district lights onto the selected chapter.
  function scenery(base, nodes, cell) {
    const { key } = season()
    const [, water, reef, shoal, crest, sod, green, leaf] = palettes[key]
    const colors = [water, reef, shoal, sod, crest, green, green, leaf]
    const weights = [0.27, 0.28, 0.19, 0.5, 0.48, 0.51, 0.75, 0.9]
    const palette = base.map((color, i) => dockArt.mix(color, colors[i], key === 'night' ? 0.85 : weights[i]))
    const size = Math.min(19, Math.max(12, Math.floor(cell / 4) - 13))
    const cache = new Map()
    const markers = nodes.map(({ code }) => {
      const d = of(code)
      if (!d) return null
      if (cache.has(d)) return cache.get(d)
      const { level } = report(d)
      const cv = dockArt.sheet(size, size + 3)
      const { r, oval, layer } = dockArt.paint(cv)
      const pier = d.id !== 'port'
      oval(Math.floor(size / 2), size - 1, Math.floor(size / 2), 2, pier ? '#37594d77' : water)
      if (pier) {
        for (const x of [2, size - 4]) r(x, size - 1, 2, 3, '#684739')
        r(0, size - 2, size, 2, '#53383b')
      }
      layer(model(d.id, !!level), 0, 0, 1, size / 32)
      r(1, size - 2, size - 2, 1, [pier ? '#cf9d65' : crest, '#f3e3af', '#ed7248', '#ffe258'][level])
      cache.set(d, cv)
      return cv
    })
    return { palette, markers }
  }

  function postcard(d, stats, graduation, displayName, date) {
    const w = 384,
      h = 222,
      scale = 4,
      frame = 124
    const dst = dockArt.sheet(w * scale, h * scale)
    const scene = dockArt.sheet(w, frame)
    const b = dockArt.paint(scene)
    const { r, pt, line, poly, oval, layer } = b
    const { key } = season(date)
    const theme = key === 'night' ? 'moon' : graduation || key === 'spring' || key === '秋' ? 'amber' : 'day'
    const { pal } = shoreInk.coast(b, {
      theme,
      seed: 1807 + d.i * 13,
      horizon: 81,
      sunX: 0.28,
      sunY: 0.46,
      sunR: 15,
      peaks: 3,
      city: false,
    })
    const { rocks, gulls, dock, trawler, crate, cottage, lamp, wire } = harborProps
    const [, , , , , , green, leaf] = palettes[key]
    const dark = '#122737',
      paper = '#fff9df',
      gold = '#ffcf65'
    const lit = stats[d.i].level
    rocks(b, 339, 80, 65, 40, pal, 2301, 1)
    for (let i = 0; i < 5; i++) pine(b, 300 + i * 15, 81 - ((i * 7) % 4), 24 + (i % 3) * 9, dark, green, leaf)
    cottage(b, 341, 80, 25, 19, !!lit, 2)
    layer(model(d.id, !!lit), 291, 21, 1, 2)
    if (lit >= 2) flag(b, 349, 57, lit)
    trawler(b, 52, 88, 1, !!lit)
    gulls(b, 19, 153, 26, 0.8, paper)
    gulls(b, 31, 75, 34, 0.7, dark)
    if (graduation) {
      const rand = dockArt.random(8124)
      for (let j = 0; j < 45; j++) {
        const x = Math.floor(rand() * w),
          y = Math.floor(rand() * 55)
        r(x, y, j % 2 ? 1 : 2, j % 2 ? 3 : 1, [paper, gold, '#e26854'][j % 3])
      }
    }
    dock(b, 0, 110, w, 13)
    for (const side of [0, 1]) {
      const x = side ? 325 : 59
      lamp(b, x, 109, true, 23)
      wire(b, x, 95, side ? w : 0, 81, 10, dark)
      crate(b, side ? 344 : 23, 110, 16, 'wood')
      crate(b, side ? 333 : 34, 110, 12, 'teal')
    }
    const count = stats.filter((st) => st.level).length
    function person(look, x, s, dir = 1, pose = 0) {
      oval(x, 110, Math.round(10 * s), 2, dark)
      layer(dockArt.player(look, 0, false, pose), x - dir * 14 * s, 110 - 40 * s, dir, s)
    }
    if (graduation) {
      person('flight', 94, 1.22)
      person('belt', 132, 1.28)
      person('pilot', 244, 1.36, -1)
      person('tower', 279, 1.22, -1)
      person('cell', 309, 1.1, -1)
    } else {
      person(tripNPC(bySkill[islandDefault([], d.codes[0])]), 247, 1.38, -1)
    }
    person(tripLook(), 184, 1.7, 1, 1)
    if (graduation) {
      poly([150, 45, 184, 35, 218, 45, 184, 57], dark)
      poly([155, 45, 184, 37, 213, 45, 184, 53], '#233b59')
      line(155, 45, 184, 37, '#789097')
      line(184, 43, 207, 48, gold)
      r(207, 48, 1, 13, gold)
      r(205, 60, 5, 5, '#a6352b')
      r(206, 60, 2, 4, '#ffc361')
      pt(184, 43, paper)
    }
    const ink = '#153b3d',
      sub = '#347169'
    const c = dst.getContext('2d')
    c.imageSmoothingEnabled = false
    c.fillStyle = '#fffbee'
    c.fillRect(0, 0, w * scale, h * scale)
    c.scale(scale, scale)
    c.drawImage(scene, 0, 0)
    function print(s, x, y, sz, color = ink, align = 'left', width = 330, weight = 600) {
      c.font = `${weight} ${sz}px system-ui,"PingFang SC","Microsoft YaHei",sans-serif`
      c.textAlign = align
      c.fillStyle = color
      c.fillText(s, x, y, width)
    }
    const title = graduation ? '理化岛 · 毕业纪念' : '理化岛 · 航行纪念'
    const name = displayName ? tripName() : ''
    const { rank, passed, earned } = honorStats()
    const stamp = date
      .toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' })
      .replaceAll('/', '.')
    print(title, 18, 151, 18)
    print(stamp, w - 18, 150, 11, sub, 'right', 114)
    print(name && name !== rank ? name + '  /  ' + rank : rank, 19, 175, 13, ink, 'left', 216)
    print(d.name, w - 18, 175, 12, sub, 'right', 118)
    c.fillStyle = '#c8d9c9'
    c.fillRect(18, 185, w - 36, 1)
    const record =
      count || earned
        ? `点亮 ${count} 个地区    曾独立过关 ${passed} 关    获得 ${earned} 枚徽章`
        : '从这里出发，去认识身边的物理与化学。'
    print(record, 19, 206, 11, sub, 'left', 346, 500)
    return {
      src: dst.toDataURL('image/png'),
      alt: [title, stamp, name, rank, d.name, record].filter(Boolean).join('，'),
    }
  }

  function photo(el) {
    const d = regions.find((d) => d.id === el.dataset.active)
    if (!d) return
    const date = new Date()
    const stats = regions.map(report)
    const day =
      String(date.getFullYear()) +
      '-' +
      String(date.getMonth() + 1).padStart(2, '0') +
      '-' +
      String(date.getDate()).padStart(2, '0')
    pop(
      '纪念留影',
      `<div class="district-photo">
        <div class="district-style" role="group" aria-label="选择构图">
          <button type="button" aria-pressed="true">航行纪念</button>
          <button type="button" aria-pressed="false">毕业合影</button>
        </div>
        <img width="1536" height="888" alt="" />
        <div>
          ${db.traveler.name ? '<label><input type="checkbox" checked>显示称呼</label>' : ''}
          <a class="btn primary">${icon('cloud', 18)}下载图片</a>
        </div>
        <p>成绩取自本机学习记录。可下载或长按图片保存。</p>
      </div>`
    )
    const dialog = $('modal')
    dialog.classList.add('district-dialog')
    const img = dialog.querySelector('.district-photo img'),
      link = dialog.querySelector('a')
    const show = dialog.querySelector('input')
    const buttons = dialog.querySelectorAll('.district-style button')
    let graduation = false
    function draw() {
      const card = postcard(d, stats, graduation, show?.checked, date)
      for (const [j, b] of buttons.entries()) b.setAttribute('aria-pressed', String(graduation === !!j))
      img.src = link.href = card.src
      img.alt = card.alt
      link.download = '理化岛-' + (graduation ? '毕业合影' : '航行纪念') + '-' + day + '.png'
    }
    for (const [j, b] of buttons.entries())
      b.onclick = () => {
        graduation = !!j
        draw()
      }
    if (show) show.onchange = draw
    draw()
  }

  function link(s) {
    const d = of(s)
    return btn(
      badge(s, 24) + esc(d.name) + icon('down', 13),
      'locateDistrict',
      'district-locator',
      `aria-label="${d.name}，在全岛地图中查看" aria-controls="districtMap" data-place="${d.id}" title="查看全岛地图"`
    )
  }

  function view() {
    const { title, term } = season()
    return `<section id="districtMap" aria-labelledby="districtTitle">
      <div class="district-heading">
        <h2 id="districtTitle">全岛地图</h2>
        <span>${title} · ${term}</span>
        ${btn(icon('districtCamera', 17) + '纪念留影', 'districtPhoto', 'text', 'aria-haspopup="dialog"')}
      </div>
      <div class="district-print">
        <div class="district-sea">
          <canvas aria-hidden="true"></canvas>
          <div class="district-stops" role="group" aria-label="选择地区查看章节，可用方向键切换"></div>
        </div>
        <div id="districtLog"></div>
      </div>
    </section>`
  }

  function story(status, current) {
    const { d, sites, complete, level } = status
    const when = (s) =>
      Math.max(
        ...s.qs.map((q) => stat(q).day || 0),
        (s.transfer && stat(s.transfer).day) || 0,
        tripSaved(s)?.operation?.day || 0
      )
    const recent = sites.filter((s) => memory(s)).sort((a, b) => when(b) - when(a))
    const sample = sites.includes(current) && memory(current) ? current : recent[0]
    const note = sample ? `「${sample.name}」${memory(sample)}` : d.cue
    const statusText = !level
      ? '完成操作或独立答对一道分阶题，点亮岸灯。'
      : level === 1
        ? '岸灯已亮。独立答对一关的四道分阶题，就会升红旗。'
        : `${level === 3 ? '全区金旗' : '红旗已升'} · 曾独立过关 ${complete} / ${sites.length}${level === 2 ? '，全区过关升金旗。' : ''}`
    return `<div class="district-tale" aria-live="polite">
      <div>${badge(d.codes[0], 40)}</div>
      <div><h3>${d.name}<small>${subjects[d.sub]} · ${d.topic}</small></h3>
        <p>${esc(note)}</p><small>${statusText}</small></div>
      </div>`
  }

  function routes(status, current, plan, open) {
    const { d, sites } = status
    const scope = currentScope(d.sub)
    const inRange = (code) => scopeContains(code, d.sub, scope)
    const entries = d.codes
      .map((code) => {
        const ch = chapters[code],
          rows = sites.filter((s) => s.code === code)
        const entered = rows.includes(current)
        const target = entered ? current.id : islandDefault(plan, code)
        const n = rows.filter(passed).length
        const suffix = !inRange(code)
          ? '范围外'
          : entered
            ? '当前位置'
            : n
              ? `过关 ${n} / ${rows.length}`
              : ''
        const label = `<span>${esc(ch.title)}</span><small>${suffix}</small>${icon('right', 15)}`
        return btn(
          label,
          'go:world/' + d.sub + '/' + target,
          'district-stop',
          entered ? 'aria-current="location"' : ''
        )
      })
      .join('')
    const dueNow =
      d.sub === ss() &&
      sites
        .filter((s) => inRange(s.code))
        .flatMap((s) => (s.transfer ? [...s.qs, s.transfer] : s.qs))
        .filter((q) => due(q))
        .sort((a, b) => (stat(a).due ?? firstSeen(a.s) + 7) - (stat(b).due ?? firstSeen(b.s) + 7))[0]
    const reminder = dueNow
      ? btn(
          icon('time', 16) +
            `到期复习 · ${esc(dueNow.s.name)} · ${dueNow.level === 4 ? '迁移题' : '第 ' + (dueNow.level + 1) + ' 题'}` +
            icon('right', 15),
          'retry:' + dueNow.key,
          'text district-review'
        )
      : ''
    return `<button type="button" class="district-more" aria-expanded="${open}" aria-controls="districtChapters">
      本区 ${d.codes.length} 章 ${icon('down', 16)}</button>
      <div id="districtChapters" ${open ? '' : 'hidden'}>${entries}</div>${reminder}`
  }

  function mount(current, plan) {
    const box = $('districtMap'),
      scene = box.querySelector('.district-sea')
    const cv = scene.querySelector('canvas'),
      group = scene.querySelector('.district-stops')
    const log = $('districtLog'),
      states = regions.map(report)
    const small = dockArt.mini(tripLook(), 14)
    const large = dockArt.mini(tripLook(), 20)
    let chart,
      cursor = of(current).i
    const buttons = states.map(({ d, level, complete, sites }) => {
      const el = document.createElement('button')
      const status = ['待点亮', '岸灯已亮', '已升红旗', '全区金旗'][level]
      const label = `${d.name}，${subjects[d.sub]} · ${d.topic}，${status}，曾独立过关 ${complete} / ${sites.length}`
      el.type = 'button'
      el.dataset.district = d.id
      el.dataset.level = level
      el.title = label
      el.setAttribute('aria-label', label)
      el.setAttribute('aria-controls', 'districtLog')
      el.innerHTML = `<span>${d.name}</span>`
      group.append(el)
      el.onclick = () => select(d.i, true, true)
      el.onkeydown = (e) => {
        if (e.isComposing || e.altKey || e.ctrlKey || e.metaKey) return
        const row = chart.rows.findIndex((line) => line.includes(cursor))
        const step = { ArrowUp: -1, ArrowDown: 1 }[e.key]
        let dest
        if (step) {
          const next = chart.rows[(row + step + chart.rows.length) % chart.rows.length]
          const dx = (i) => Math.abs(chart.xy[i][0] - chart.xy[cursor][0])
          dest = next.reduce((a, b) => (dx(a) < dx(b) ? a : b))
        } else {
          dest = {
            Home: 0,
            End: buttons.length - 1,
            ArrowLeft: (cursor + buttons.length - 1) % buttons.length,
            ArrowRight: (cursor + 1) % buttons.length,
          }[e.key]
        }
        if (!Number.isInteger(dest)) return
        e.preventDefault()
        select(dest, true, false)
      }
      return el
    })

    function paint() {
      const b = dockArt.paint(cv)
      b.layer(tiles(chart, states, season().key))
      const [x, y] = chart.xy[cursor]
      const player = chart === charts.wide ? large : small
      const dx = x + (chart === charts.wide ? -33 : -28)
      b.oval(dx + player.width / 2, y + 4, 6, 2, '#15324791')
      b.layer(player, dx, y + 4 - player.height)
    }
    function resize() {
      const next = scene.clientWidth >= 550 ? charts.wide : charts.small
      if (chart === next) return
      chart = next
      cv.width = chart.w
      cv.height = chart.h
      for (const [i, el] of buttons.entries()) {
        const [x, y] = chart.xy[i]
        el.style.left = (100 * x) / chart.w + '%'
        el.style.top = (100 * (y + 8)) / chart.h + '%'
        el.style.width = (chart === charts.wide ? 15.5 : 32) + '%'
        el.style.height = (100 * 40) / chart.h + '%'
      }
      paint()
    }
    function select(i, focus = false, expand = false) {
      const old = cursor
      const keep = log.querySelector('.district-more')?.getAttribute('aria-expanded') === 'true'
      cursor = i
      if (i !== old) {
        paint()
        if (focus) harborSound.play('tap')
      }
      for (const [j, el] of buttons.entries()) {
        el.tabIndex = j === i ? 0 : -1
        el.setAttribute('aria-pressed', String(j === i))
      }
      const status = states[i]
      log.innerHTML = story(status, current) + routes(status, current, plan, expand || keep)
      box.querySelector('[data-act="districtPhoto"]').dataset.active = status.d.id
      if (focus) {
        buttons[i].focus({ preventScroll: true })
        if (!expand) buttons[i].scrollIntoView({ block: 'nearest' })
      }
      if (expand && log.getBoundingClientRect().top > innerHeight - 106)
        log.querySelector('.district-tale').scrollIntoView({ block: 'nearest' })
    }
    log.onclick = (e) => {
      const more = e.target.closest('.district-more')
      if (!more) return
      const list = $('districtChapters')
      list.hidden = !list.hidden
      more.setAttribute('aria-expanded', String(!list.hidden))
      if (!list.hidden) list.firstElementChild.scrollIntoView({ block: 'nearest' })
    }
    box.addEventListener('shorechange', () => {
      const { title, term } = season()
      box.querySelector('.district-heading > span').textContent = title + ' · ' + term
      paint()
    })
    resize()
    select(cursor)
    const observer = 'ResizeObserver' in window ? new ResizeObserver(resize) : null
    if (observer) observer.observe(scene)
    else window.addEventListener('resize', resize)
    return {
      sync(s) {
        current = s
        select(of(s).i)
      },
      close() {
        observer?.disconnect()
        if (!observer) window.removeEventListener('resize', resize)
      },
    }
  }

  function locate(el) {
    const box = $('districtMap')
    const pin = box?.querySelector(`[data-district="${el.dataset.place}"]`)
    if (!pin) return
    if (pin.getAttribute('aria-pressed') !== 'true') pin.click()
    box.scrollIntoView({ block: 'start' })
    pin.focus({ preventScroll: true })
    // On short phone screens the lower two rows can be below the fold.
    pin.scrollIntoView({ block: 'nearest' })
  }

  return { of, badge, memory, report, season, scenery, regions, mount, view, link, locate, photo }
})()
function districtOf(s) {
  return districtAtlas.of(s)
}
function districtIcon(s, size) {
  return districtAtlas.badge(s, size)
}
function districtMemory(s) {
  return districtAtlas.memory(s)
}
handlers.locateDistrict = districtAtlas.locate
handlers.districtPhoto = districtAtlas.photo
glyphs.districtCamera = 'M3 8h4l2-3h6l2 3h4v12H3zM16 13a4 4 0 1 0-8 0 4 4 0 0 0 8 0Z'
