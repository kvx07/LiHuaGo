'use strict'
const stations = {
  drop: ['P', '断桥空投', 'P05', /平抛/],
  conveyor: ['P', '传送带临界', 'P04', /传送带/],
  tank: ['C', '除镁与过量', 'C01', /离子方程/],
  balance: ['C', '沉淀与平衡', 'C11', /沉淀/],
}
function labFor(s) {
  if (s.code === 'C10') return 'balance'
  return Object.keys(stations).find((k) => stations[k][2] === s.code && stations[k][3].test(s.name))
}
function labLinks(k) {
  const [, n, code, re] = stations[k],
    s = chapters[code].list.find((s) => re.test(s.name))
  return (
    (s ? btn('练习 · ' + esc(s.name) + icon('arrow'), 'learn:' + s.id, 'text') : '') +
    (k === 'balance' ? btn('练习 · 平衡移动' + icon('arrow'), 'learn:C10-3', 'text') : '')
  )
}
pages.lab = (k, index) => {
  if (k === 'experiment' && Number.isInteger(+index) && experimentsList[+index]) return practicalPage(+index)
  const labs = Object.keys(stations).filter((i) => stations[i][0] === ss())
  if (!labs.includes(k) && k !== 'experiments') k = labs[0]
  const list = experimentsList
    .map(([code, name, test, desc, trap], i) => ({ code, name, test, desc, trap, i }))
    .filter((t) => t.code[0] === ss())
  $('app').innerHTML =
    title('实验室', '先做预测，再看改变一个条件后，原来的判断是否仍然成立。') +
    '<div class="segments labnav">' +
    [...labs, 'experiments']
      .map((i) =>
        btn(
          i === 'experiments' ? '必做实验 · ' + list.length : stations[i][1],
          'go:lab/' + i,
          i === k ? 'active' : ''
        )
      )
      .join('') +
    '</div>' +
    (k === 'experiments'
      ? '<p class="muted">模拟完成 ' +
        list.filter((l) => db.practicalDone[l.i]).length +
        ' / ' +
        list.length +
        '　·　请在教师指导下完成真实实验。</p><div class="sect">' +
        list
          .map(
            (l, index) =>
              '<details class="surface recap"><summary><small>' +
              String(index + 1).padStart(2, '0') +
              '</small><span>' +
              esc(l.name) +
              (db.practicalDone[l.i] ? '<small class="doneflag">已模拟</small>' : '') +
              '</span><small id="labtag' +
              l.i +
              '">' +
              (db.experiments[l.i] ? '已复盘' : '') +
              '</small>' +
              icon('down', 16) +
              '</summary><p>' +
              esc(l.test) +
              '</p><div class="actions">' +
              btn(
                icon('flask') + (db.practicalDone[l.i] ? '再次模拟' : '开始模拟'),
                'go:lab/experiment/' + l.i,
                'btn primary'
              ) +
              btn('知识讲解' + icon('book'), 'go:lesson/' + labTopics[l.i][0], 'text') +
              '</div><details class="memo"><summary>核对实验思路' +
              icon('down') +
              '</summary><p>' +
              esc(l.desc) +
              '</p><div class="formula">' +
              esc(l.trap) +
              '</div><div class="flex between"><label class="toggle"><input type="checkbox" class="labcheck" value="' +
              l.i +
              '" ' +
              (db.experiments[l.i] ? 'checked' : '') +
              '>已复盘</label>' +
              btn('关联章节' + icon('arrow'), 'go:course/' + l.code, 'text') +
              '</div></details></details>'
          )
          .join('') +
        '</div>'
      : '<div class="surface labcard"><div id="station"></div><div class="actions lablinks">' +
        labLinks(k) +
        '</div></div>') +
    (currentRun() ? '<div class="actions sect">' + action('继续上次训练', 'resume') + '</div>' : '')
  if (k === 'experiments') {
    document.querySelectorAll('.labcheck').forEach(
      (el) =>
        (el.onchange = () => {
          db.experiments[el.value] = el.checked
          save()
          $('labtag' + el.value).textContent = el.checked ? '已复盘' : ''
        })
    )
  } else if (k === 'conveyor') setupConveyor($('station'))
  else if (k === 'balance') setupBalance($('station'))
  else setupIsland($('station'), k === 'tank')
}
function setupIsland(el, chem) {
  const conf = chem
    ? {
        title: '恰好除去 3 mmol 镁离子',
        given:
          '已知氢氧化镁难溶。向氯化镁溶液中加 NaOH，按完全沉淀计算，忽略其他反应。黄圆与绿方依次表示 1 mmol 镁离子、1 mmol 氢氧根。',
        predict: '加入 4 mmol NaOH，哪种离子会剩余？',
        opts: ['Mg²⁺', 'OH⁻', '都不剩'],
        right: 0,
        lab: '加入 NaOH',
        unit: 'mmol',
        min: 2,
        max: 10,
        step: 2,
        initial: 4,
        play: '混合',
        why: 'Mg²⁺ + 2OH⁻ → Mg(OH)₂↓。每消耗 2 mmol 氢氧根才能沉淀 1 mmol 镁离子。沉淀量达到上限后，继续加碱只会增加剩余的氢氧根。',
      }
    : {
        title: '把补给箱送上接收台',
        given:
          '补给箱从平台水平飞出，落差 20 m，目标中心在水平前方 30 m。箱子看作质点，忽略空气阻力，g 取 10 m/s²。',
        predict: '只增大水平初速度，飞到接收面高度需要的时间怎样变？',
        opts: ['变长', '不变', '变短'],
        right: 1,
        lab: '水平初速度',
        unit: 'm/s',
        min: 5,
        max: 22,
        step: 1,
        initial: 10,
        play: '投放',
        why: '竖直初速度为零，下落 20 m 所需时间 t = √(2h/g) = 2 s，与水平初速度无关。水平方向无加速度，射程 x = v₀t。',
      }
  el.innerHTML =
    '<div class="scene"><div><canvas width="320" height="140" id="island" aria-label="' +
    conf.title +
    '"></canvas><p>' +
    conf.given +
    '</p><div id="observations"></div></div><div><h2>' +
    conf.title +
    '</h2><p>' +
    conf.predict +
    '</p><div class="actions opts">' +
    conf.opts.map((a, i) => '<button class="btn" data-pred="' + i + '">' + a + '</button>').join('') +
    '</div><p id="prediction" role="status"></p><label class="flex between" for="variable">' +
    conf.lab +
    '<b id="vval"></b></label><input id="variable" type="range" min="' +
    conf.min +
    '" max="' +
    conf.max +
    '" step="' +
    conf.step +
    '" value="' +
    conf.initial +
    '"><div class="actions"><button class="btn primary" id="trial">' +
    conf.play +
    '</button><span class="muted" id="readout" role="status">先预测，后验证。</span></div><div id="insight"></div></div></div>'
  const can = $('island'),
    g = can.getContext('2d')
  const ink = '#19354b',
    navy = '#25526a',
    gold = '#ffd46c',
    cream = '#fff5cf',
    teal = '#188e87',
    mint = '#72e6bb',
    ruby = '#f55548',
    brown = '#81413e',
    rust = '#bd623e'
  let seed
  function rand(n) {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return Math.floor((n * seed) / 4294967296)
  }
  function box(x, y, w, h, c) {
    g.fillStyle = c
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h))
  }
  function line(x, y, ex, ey, c, w = 1) {
    let n = Math.ceil(Math.max(Math.abs(ex - x), Math.abs(ey - y), 1))
    for (let i = 0; i <= n; i++) box(x + ((ex - x) * i) / n, y + ((ey - y) * i) / n, w, w, c)
  }
  function dot(x, y, r, c) {
    for (let i = -r; i <= r; i++) {
      let a = Math.round(Math.sqrt(r * r - i * i))
      box(x - a, y + i, 2 * a + 1, 1, c)
    }
  }
  function cloud(x, y, k) {
    for (let [a, b, w, h] of [
      [0, 0, 32, 2],
      [5, -3, 24, 4],
      [8, -6, 9, 4],
      [11, -8, 4, 3],
      [16, -4, 7, 4],
      [24, -2, 5, 4],
      [34, 1, 5, 1],
    ])
      box(x + a * k, y + b * k, w * k, h * k, '#fff6d8')
    box(x + 3 * k, y + 2 * k, 23 * k, k, '#ffe4ba')
  }
  function blade(x, y, s) {
    box(x - 1, y, 3, s + 10, '#e6f7ed')
    box(x + 1, y, 1, s + 10, '#82b5b5')
    for (let i = 0; i < 3; i++) {
      let a = 2.094 * i + 0.3
      line(x, y, x + s * Math.cos(a), y + s * Math.sin(a), cream, 2)
      line(x, y, x + s * 0.58 * Math.cos(a), y + s * 0.58 * Math.sin(a), '#cae3de', 1)
    }
    dot(x, y, 2, navy)
    box(x, y, 1, 1, cream)
  }
  function sky() {
    seed = 76
    for (let [h, c] of [
      [140, '#66c6e6'],
      [14, '#76d3ea'],
      [25, '#8adbed'],
      [36, '#a2e4eb'],
      [45, '#bcebe6'],
      [54, '#ffe7bf'],
      [71, '#fdd29e'],
    ])
      box(0, h === 140 ? 0 : h, 320, 140, c)
    dot(253, 30, 17, '#ffedaa')
    dot(253, 30, 14, '#fff9cd')
    cloud(86, 22, 1)
    cloud(149, 47, 2)
    cloud(218, 42, 1)
    cloud(279, 27, 1)
    cloud(-16, 26, 2)
    cloud(58, 55, 1)
    for (let l = 0; l < 3; l++)
      for (let x = 0; x < 320; x += 2) {
        let y =
          [71, 82, 91][l] +
          Math.round(
            6 * Math.sin(x * 0.047 + l * 3) + 3 * Math.sin(x * 0.095 + 0.1) + 2 * Math.sin(x * 0.16 + 9 * l)
          )
        y -= Math.floor(Math.max(0, 1 - Math.abs(x - 121) / 33) * (29 - 8 * l))
        box(x, y, 2, 105 - y, ['#8db9cf', '#609fb7', '#427e92'][l])
        if (l === 2) {
          box(x, y - rand(5), 2, 8, '#427e92')
          box(x, y, 2, 3, '#4c92a0')
        }
      }
    blade(158, 65, 12)
    blade(286, 54, 18)
    blade(305, 68, 10)
    for (let i = 0; i < 14; i++) {
      let x = 225 + rand(95),
        y = 84 - rand(12)
      box(x, y, 7, 92 - y, '#327285')
      box(x, y, 7, 2, '#73b2b0')
      box(x + 2, y + 3, 1, 2, cream)
    }
    for (let [x, y] of [
      [143, 17],
      [149, 13],
      [223, 24],
      [211, 27],
    ]) {
      box(x, y, 2, 1, navy)
      box(x + 2, y + 1, 1, 1, navy)
      box(x + 3, y, 2, 1, navy)
    }
    box(0, 96, 320, 44, '#39b1bf')
    box(0, 96, 320, 2, '#9ce5d9')
    box(0, 105, 320, 35, '#239aac')
    box(0, 117, 320, 23, '#197b97')
    box(0, 131, 320, 9, '#146588')
    for (let i = 0; i < 192; i++) {
      let x = rand(320),
        y = 97 + rand(43)
      box(x, y, rand(13) + 1, 1, Math.abs(x - 250) < rand(25) ? '#ffe295' : rand(2) ? '#72d7d1' : '#40b3c2')
    }
  }
  function pine(x, y, h) {
    box(x - 1, y - h / 2, 2, h / 2, brown)
    for (let j = 0; j < 3; j++) {
      for (let i = 0; i < h * 0.4; i += 2) {
        let a = Math.floor(i * 0.55)
        box(x - a, y - h + i + j * h * 0.19, 2 * a + 1, 2, j === 0 ? '#248674' : '#176662')
        box(x - a, y - h + i + j * h * 0.19, a + 1, 2, j === 0 ? '#89cf6b' : '#44ab69')
      }
    }
  }
  function crate(x, y) {
    box(x - 6, y - 11, 13, 12, ink)
    box(x - 5, y - 10, 11, 9, rust)
    box(x - 4, y - 9, 9, 7, '#ed9442')
    box(x - 5, y - 10, 11, 2, gold)
    box(x - 2, y - 10, 4, 4, cream)
    box(x - 4, y - 4, 3, 1, cream)
    box(x - 5, y - 1, 11, 1, brown)
  }
  function cliffs() {
    box(0, 24, 57, 116, ink)
    box(0, 26, 54, 114, '#40516a')
    box(0, 26, 49, 114, '#725963')
    for (let i = 0; i < 100; i++) {
      let x = rand(50),
        y = 29 + rand(111)
      box(x, y, 2 + rand(6), 4 + rand(13), ['#3c5065', '#564f68', '#92675d', '#bc8159'][rand(4)])
    }
    for (let i = 0; i < 19; i++) {
      let x = rand(54)
      box(x, 26, 4, rand(15) + 3, '#146155')
      box(x, 26, 4, rand(9) + 2, '#50974c')
    }
    box(0, 23, 58, 5, '#469553')
    box(0, 22, 58, 3, '#b2da63')
    pine(5, 23, 22)
    pine(13, 23, 15)
    pine(23, 23, 20)
    box(30, 22, 34, 4, ink)
    box(30, 22, 34, 1, cream)
    for (let i = 0; i < 5; i++) {
      box(32 + i * 6, 24, 3, 1, '#6694a5')
    }
    box(34, 15, 7, 7, ink)
    box(35, 16, 5, 4, teal)
    box(36, 16, 3, 2, mint)
    for (let j = 0; j < 3; j++) {
      let x = 180 + j * 16
      box(x, 115, 5, 20, ink)
      box(x + 1, 116, 2, 17, '#96776b')
      box(x, 129, 5, 1, teal)
      box(x - 2, 135, 10, 1, '#48b9bf')
    }
    box(174, 112, 46, 6, ink)
    box(175, 113, 44, 2, '#d48a4a')
    box(175, 112, 44, 1, gold)
    box(188, 110, 17, 2, cream)
    box(192, 110, 9, 2, ruby)
    box(214, 83, 2, 29, ink)
    box(215, 84, 1, 26, cream)
    box(216, 85, 12, 7, ruby)
    box(228, 86, 4, 6, '#bb393a')
    box(217, 85, 10, 1, '#ffac55')
    box(219, 87, 3, 3, cream)
    dot(215, 82, 1, gold)
    for (let i = 0; i < 3; i++) {
      box(194 + i, 95 + i, 5 - 2 * i, 1, cream)
    }
    box(62, 33, 1, 80, '#d8faf3')
    box(59, 32, 7, 1, cream)
    box(59, 112, 7, 1, cream)
    for (let x = 68; x < 185; x += 6) box(x, 112, 3, 1, '#d8faf3')
    box(277, 101, 43, 39, ink)
    box(279, 103, 42, 37, navy)
    box(276, 98, 44, 4, '#71b955')
    box(274, 98, 46, 2, '#c4df66')
    pine(311, 99, 27)
    pine(300, 99, 21)
    box(283, 82, 13, 16, cream)
    box(285, 85, 6, 6, navy)
    box(283, 94, 14, 4, rust)
    box(281, 80, 17, 3, ink)
    box(284, 73, 11, 7, navy)
    box(286, 74, 7, 5, gold)
    box(288, 74, 3, 5, cream)
    box(281, 71, 17, 3, ruby)
    box(285, 68, 9, 3, ruby)
    box(289, 64, 1, 5, ink)
  }
  function drop(v, p) {
    sky()
    cliffs()
    const x = 61 + 9 * v * p,
      y = 22 + 90 * p * p
    if (p > 0) {
      for (let i = 0; i <= p * 20; i++) {
        let t = i / 20
        box(60 + 9 * v * t, 21 + 90 * t * t, 3, 3, navy)
        box(60 + 9 * v * t, 21 + 90 * t * t, 2, 2, cream)
      }
    }
    if (!p) {
      line(71, 17, 71 + 1.7 * v, 17, navy, 2)
      line(67 + 1.7 * v, 13, 71 + 1.7 * v, 17, navy, 2)
      line(67 + 1.7 * v, 21, 71 + 1.7 * v, 17, navy, 2)
    }
    crate(x, y)
    if (p === 1 && v === 15) {
      for (let i = 0; i < 12; i++) box(172 + rand(44), 83 + rand(19), 2, 2, i % 2 ? gold : cream)
    }
  }
  function lab(v, p) {
    sky()
    for (let x of [0, 78, 158, 238, 315]) {
      box(x, 0, 6, 101, navy)
      box(x + 1, 0, 2, 101, '#588798')
    }
    box(0, 47, 320, 4, navy)
    box(0, 94, 320, 25, ink)
    box(0, 98, 320, 19, '#427888')
    box(0, 109, 320, 31, ink)
    box(0, 111, 320, 8, '#ecae67')
    box(0, 119, 320, 3, '#995842')
    for (let i = 0; i < 5; i++) {
      box(i * 65 + 1, 125, 62, 15, '#30566c')
      box(i * 65 + 1, 125, 62, 1, '#548590')
      box(i * 65 + 23, 129, 17, 4, ink)
      box(i * 65 + 24, 129, 15, 2, '#8bd0ce')
    }
    box(0, 0, 320, 6, ink)
    box(98, 6, 116, 4, navy)
    box(103, 10, 106, 2, cream)
    for (let i = 0; i < 2; i++) {
      box(0, 36 + i * 41, 64, 5, ink)
      box(0, 36 + i * 41, 64, 2, gold)
      for (let j = 0; j < 3; j++) {
        let x = 8 + j * 18,
          y = 36 + i * 41,
          h = 11 + rand(8)
        box(x, y - h, 13, h, navy)
        box(x + 4, y - h - 6, 5, 6, navy)
        box(x + 2, y - h - 7, 9, 3, ink)
        box(x + 1, y - h + 1, 11, h - 2, '#bef5e6')
        box(x + 1, y - h + 6, 11, h - 7, [ruby, teal, '#786ab8', teal, gold, ruby][i * 3 + j])
        box(x + 2, y - h + 2, 2, 6, cream)
        box(x + 4, y - 6, 6, 3, cream)
      }
    }
    for (let [x, y, w, h] of [
      [243, 65, 63, 43],
      [251, 29, 46, 36],
      [6, 94, 58, 15],
    ]) {
      box(x, y, w, h, ink)
      box(x + 2, y + 2, w - 4, h - 4, '#487787')
      box(x + 2, y + 2, w - 4, 2, '#83b9be')
    }
    box(258, 36, 32, 21, ink)
    box(260, 38, 28, 17, '#28545c')
    for (let i = 0; i < 5; i++) {
      let h = i < Math.min(5, v / 2) ? i * 2 + 4 : 1
      box(262 + 5 * i, 53 - h, 3, h, mint)
    }
    dot(261, 86, 12, ink)
    dot(261, 86, 10, cream)
    line(261, 86, 254 + v, 79, ruby, 2)
    dot(261, 86, 2, ink)
    for (let j = 0; j < 3; j++) {
      box(282, 76 + j * 8, 16, 5, ink)
      box(283, 77 + j * 8, 14, 3, j === 0 && p === 1 && v === 6 ? mint : j === 2 ? gold : teal)
    }
    for (let i = 0; i < 5; i++) {
      let x = 12 + i * 10
      box(x, 84, 7, 18, ink)
      box(x + 1, 85, 5, 16, '#ccf4eb')
      box(x + 1, 89 + rand(3), 5, 8, [ruby, '#7767cd', mint, gold, teal][i])
      box(x - 1, 83, 9, 2, navy)
    }
    box(76, 28, 157, 80, ink)
    box(79, 32, 151, 72, '#d1f7ed')
    box(80, 48, 149, 54, '#41b9c8')
    box(80, 52, 149, 48, '#259db0')
    box(80, 88, 149, 13, '#1b839e')
    box(85, 33, 3, 58, cream)
    box(218, 33, 3, 54, '#abf8e9')
    box(71, 26, 167, 7, ink)
    box(74, 27, 161, 2, '#93cabf')
    box(71, 104, 167, 6, ink)
    box(76, 105, 158, 2, '#568697')
    for (let i = 0; i < 28; i++) box(92 + rand(121), 50 + rand(41), 2, 2, '#68d9d2')
    const pairs = Math.min(3, v / 2)
    for (let j = 0; j < 3; j++) {
      let x = 111 + j * 43,
        t = Math.min(1, Math.max(0, (p - 0.2) * 1.25)),
        y = 69 + (pairs > j ? t * 20 : 0)
      if (j < pairs && p > 0.2) {
        box(x - 16, y - 10, 33, 20, '#aee9e2')
        box(x - 14, y - 12, 29, 24, '#d8fff3')
      }
      dot(x, y, 8, ink)
      dot(x, y, 6, '#ffc553')
      box(x - 2, y - 4, 3, 2, cream)
      if (j < pairs && p > 0)
        for (let d of [-1, 1]) {
          let yy = 16 + Math.min(p * 4, 1) * (y - 16)
          box(x + d * 11 - 4, yy - 4, 9, 9, ink)
          box(x + d * 11 - 3, yy - 3, 7, 7, mint)
          box(x + d * 11 - 2, yy - 2, 4, 1, cream)
        }
    }
    if (p > 0)
      for (let j = 0; j < v - 6; j++) {
        let x = 124 + j * 19
        box(x, 57, 9, 9, ink)
        box(x + 1, 58, 7, 7, mint)
      }
  }
  const input = $('variable'),
    trial = $('trial'),
    historyList = []
  let prediction,
    anim,
    last = 0
  function drawFrame(p) {
    ;(chem ? lab : drop)(+input.value, p)
  }
  function reset() {
    cancelAnimationFrame(anim)
    drawFrame(0)
    $('vval').textContent = input.value + ' ' + conf.unit
    trial.disabled = prediction === undefined
    $('readout').textContent = trial.disabled ? '先预测，后验证。' : '试一次，观察结果。'
  }
  input.oninput = reset
  reset()
  el.querySelectorAll('[data-pred]').forEach(
    (b) =>
      (b.onclick = () => {
        prediction = +b.dataset.pred
        $('prediction').textContent = ''
        el.querySelectorAll('[data-pred]').forEach((c) => {
          c.classList.toggle('primary', c === b)
          c.setAttribute('aria-pressed', c === b ? 'true' : 'false')
        })
        reset()
      })
  )
  trial.onclick = () => {
    const v = +input.value,
      start = performance.now(),
      dur = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : chem ? 850 : 2000
    trial.disabled = true
    $('readout').textContent = '进行中…'
    function run(now) {
      if (!can.isConnected) return
      let p = Math.min(1, Math.max(0, (now - start) / dur))
      drawFrame(p)
      if (p < 1) {
        anim = requestAnimationFrame(run)
        return
      }
      trial.disabled = false
      let diff = v * 2 - 30,
        got = Math.min(3, v / 2)
      const info = chem
        ? '沉淀 ' +
          got +
          ' mmol，' +
          (v === 6 ? '恰好反应' : v < 6 ? '余 ' + (3 - got) + ' mmol Mg²⁺' : '余 ' + (v - 6) + ' mmol OH⁻')
        : '2 s 飞行 ' +
          v * 2 +
          ' m，' +
          (diff === 0 ? '正中目标' : diff < 0 ? '差 ' + -diff + ' m' : '超过 ' + diff + ' m')
      $('prediction').textContent =
        (prediction === conf.right ? '预测正确。' : '再想一想。') +
        (chem ? '加 4 mmol 碱时，还剩下 1 mmol 镁离子。' : '保持落差不变，对比两次落地时间。')
      $('readout').textContent = info
      if (last !== v) {
        historyList.unshift([v, info])
        last = v
      }
      $('observations').innerHTML = historyList
        .slice(0, 3)
        .map(
          ([x, t]) => '<div class="schedule"><b>' + x + ' ' + conf.unit + '</b><span>' + t + '</span></div>'
        )
        .join('')
      $('insight').innerHTML =
        '<details class="memo" ' +
        (last === (chem ? 6 : 15) ? 'open' : '') +
        '><summary>推导过程' +
        icon('down') +
        '</summary><p>' +
        conf.why +
        '</p></details>'
    }
    anim = requestAnimationFrame(run)
  }
}

function practicalPage(index) {
  const [code, name, test, desc, trap] = experimentsList[index]
  const next = experimentsList[index + 1]?.[0]?.[0] === ss()
  $('app').innerHTML =
    `<div class="lessontrail">${btn(icon('back', 16) + '必做实验', 'go:lab/experiments', 'text muted')}
   <span id="practicalState" role="status">${db.practicalDone[index] ? '已完成模拟' : '模拟中'}</span></div>
   ${title(name, test)}
   <section class="surface labcard"><div id="practical"></div>
   <details class="memo"><summary>复盘原理与误差${icon('down')}</summary><p>${esc(desc)}</p>
    <p class="formula">${esc(trap)}</p><label class="toggle"><input id="checkedLab" type="checkbox" ${db.experiments[index] ? 'checked' : ''}>已复盘</label></details>
   <div class="actions lablinks">${labTopics[index].map((id) => btn(icon('book') + esc(bySkill[id].name), 'go:lesson/' + id, 'text')).join('')}
   ${currentRun() ? btn('继续训练', 'resume', 'btn') : btn('练习本考点', 'learn:' + labTopics[index][0], 'btn')}
   ${next ? btn('下一项实验' + icon('arrow'), 'go:lab/experiment/' + (index + 1), 'text') : btn('返回实验列表', 'go:lab/experiments', 'text')}</div></section>
   <p class="examfoot">模拟中的数据按教学模型生成。真实实验请在学校实验室按教师指导完成。</p>`
  $('checkedLab').onchange = (e) => {
    db.experiments[index] = e.target.checked
    save()
  }
  $('practical').addEventListener('practical-complete', (e) => {
    if (e.detail.index !== index) return
    db.practicalDone[index] = true
    save()
    $('practicalState').textContent = '已完成模拟'
    toast('模拟已完成，可展开下方的原理与误差复盘。')
  })
  const startLab = ss() === 'P' ? setupPhysicsPractical : setupChemistryPractical
  startLab($('practical'), index)
}
