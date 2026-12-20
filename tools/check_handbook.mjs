// Cross-check coverage, course anchors, answer meanings, and arithmetic.
// Run node tools/check_handbook.mjs --write to refresh the public curriculum index.
import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import vm from 'node:vm'

const read = (f) => readFileSync(new URL('../docs/' + f, import.meta.url), 'utf8')
const mathContext = {
  console,
  document: {
    readyState: 'loading',
    compatMode: 'CSS1Compat',
    addEventListener() {},
    body: null,
    documentElement: null,
  },
}
mathContext.window = mathContext
vm.createContext(mathContext)
new vm.Script(read('math.js'), { filename: 'math.js' }).runInContext(mathContext)
const plainMath = mathContext.plainMath
const mathPlain = (value) =>
  plainMath(String(value ?? ''))
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[−–—‐‑]/g, '-')
    .replace(/[∶﹕]/g, ':')
    .replace(/[′’]/g, "'")
    .replace(/[()]/g, '')
    .replace(/\s+/g, '')
const mathMatch = (value) =>
  plainMath(String(value ?? ''))
    .normalize('NFKC')
    .replace(/[−–—‐‑]/g, '-')
    .replace(/[∶﹕]/g, ':')
    .replace(/[′’]/g, "'")
    .replace(/\s+/g, '')
const proseOnly = (value) =>
  String(value ?? '')
    .replace(/\$\$[\s\S]+?\$\$/g, '')
    .replace(/\$[^$\n]+?\$/g, '')
    .replace(/\\\([\s\S]+?\\\)/g, '')
    .replace(/\\\[[\s\S]+?\\\]/g, '')
const scripts = Array.from(read('dev.html').matchAll(/<script src="([^"]+)"/g), (m) => m[1])
const files = scripts.filter((f) => f === 'core.js' || f.startsWith('data/'))
const source = [
  ...files.map(read),
  read('app.js').match(/function esc\(s\)[\s\S]+?(?=function btn)/)[0],
  read('diagram-kit.js'),
  'const handlers = Object.create(null)',
  read('illustration.js'),
  ...scripts.filter((s) => s.startsWith('ink-')).map(read),
  read('bench-ink.js'),
  read('bench-chemistry-kit.js'),
  read('guide-art.js'),
  ...scripts.filter((s) => s.startsWith('guide-sketch-')).map(read),
  read('journey.js').split('function diagnosticQuestions')[0],
  read('guide-memory.js'),
]
const expose =
  'curriculumGuide,handbook,subjects,skills,chapters,questions,guidePlates,guideSolutions,guideIllustration,guidePracticeSet,mainChapters,guideStart'
const {
  curriculumGuide,
  handbook,
  subjects,
  skills,
  chapters,
  questions,
  guidePlates,
  guideSolutions,
  guideIllustration,
  guidePracticeSet,
  mainChapters,
  guideStart,
} = vm.runInNewContext(source.join('\n;') + '\n;({' + expose + '})', {})
const leaves = Object.values(handbook),
  refs = Object.values(curriculumGuide)
const counts = {
  PB: [42, 85],
  PS: [45, 85],
  PX: [50, 51],
  CB: [26, 95],
  CA: [14, 62],
  CS: [11, 40],
  CO: [12, 56],
  CX: [10, 27],
}
for (const [prefix, [n, m]] of Object.entries(counts)) {
  assert.equal(refs.filter((x) => x.ref.startsWith(prefix)).length, n, prefix)
  assert.equal(leaves.filter((x) => x.code === prefix).length, m, prefix)
}
for (const [field, fn] of Object.entries({
  name: (x) => x.name,
  statement: (x) => x.statement,
  why: (x) => x.why,
  limit: (x) => x.limit,
  prompt: (x) => x.task.prompt,
  explanation: (x) => x.task.explanation,
})) {
  const tuples = leaves.map(fn)
  assert.equal(tuples.length, new Set(tuples).size, field + ' is not unique')
}
const visible = new Set(),
  solutions = new Set()
assert.equal(Object.keys(guidePlates).length, leaves.length, 'missing illustrations')
for (const [sub, pref, n, m, total] of [
  ['P', 'PB', 21, 85, 170],
  ['C', 'CB', 54, 95, 253],
]) {
  const first = guidePracticeSet(sub, 'first'),
    comp = guidePracticeSet(sub, 'comp'),
    core = guidePracticeSet(sub, 'main')
  const all = leaves.filter((l) => l.sub === sub)
  assert.equal(first.length, n, sub)
  assert.equal(comp.length, m, sub)
  assert(
    all.every((l) => comp.includes(l) === (l.code === pref)),
    sub + ' compulsory scope'
  )
  assert.equal(core.length, total, sub)
  assert(
    all.every((l) => core.includes(l) === !l.code.endsWith('X')),
    sub + ' electives'
  )
  let previous = []
  for (const ch of mainChapters(sub)) {
    const p = guidePracticeSet(sub, ch.code)
    assert(p.length > previous.length && previous.every((l) => p.includes(l)), ch.code)
    for (const l of p) assert(l.through <= ch.code && l.sub === ch.sub, l.id)
    previous = p
  }
}
for (const k of Object.keys(guideStart)) assert(handbook[k]?.through, k)
const mapped = new Set(),
  csv = [
    [
      '学科',
      '模块',
      '课标索引',
      '课标主题',
      '起始印刷页',
      '知识点编号',
      '知识点名称',
      '课程编号',
      '课程章节',
      '关联关卡',
      '在学抽测起点',
      '手册链接',
      '课程链接',
    ],
  ]
const base = 'https://kvx07.github.io/LiHuaGo/#/'
const other = new Set(Object.values(questions).map((q) => q.text))
for (const g of refs) {
  assert(g.items.length && g.heading && g.page >= 11 && g.page < 65, g.ref)
  for (const id of [...g.items].sort()) {
    const l = handbook[id]
    assert(!mapped.has(id) && l?.ref === g && g.ref.replaceAll('.', '') === id.slice(0, -1), id)
    mapped.add(id)
    const { s, sub, task: t } = l
    assert(s && chapters[s.code].list.includes(s) && s.sub === sub && l.label.includes(String(g.page)), id)
    assert(!other.has(t.prompt) && t.prompt.length >= 10 && t.explanation.length >= 20, id)
    assert(
      !/(?:第[一二三]|[前后]两)项|选项[ABC]|[ABC]选项/.test(t.explanation) &&
        !(t.prompt.startsWith('下列') && /第[一二三]种/.test(t.explanation)),
      id + ' refers to a shuffled position'
    )
    assert.equal(t.options.length, 3, id)
    assert.equal(new Set(t.options.map((x) => x.normalize('NFKC').trim())).size, 3, id)
    assert(l.why.length >= 30 && l.statement.length >= 20 && l.limit.length >= 20, id)
    for (const x of [l.name, l.why, l.statement, l.limit, t.prompt, t.explanation, ...t.options]) {
      assert(
        x.trim() === x && x && !/undefined|Infinity|\bNaN\b|[;；�]/.test(x) && !/[<>]/.test(proseOnly(x)),
        id + ' ' + x
      )
    }
    const svg = guideIllustration(l)
    assert(
      svg.includes('role="img" aria-label="') &&
        svg.includes('<title>') &&
        !/NaN|undefined|Infinity|<script/.test(svg),
      id
    )
    const geometry = svg.split('</title>')[1]
    assert(geometry.length > 100 && !visible.has(geometry), id + ' repeated illustration')
    visible.add(geometry)
    const solved = guideSolutions[id]?.()
    if (l.sub === 'P' || /^C[ABSO]/.test(id)) assert(solved, id + ' needs an explanation figure')
    if (solved) {
      assert(
        solved.includes('role="img" aria-label="') &&
          solved.includes('<title>') &&
          !/NaN|undefined|Infinity|<script/.test(solved),
        id + ' solution'
      )
      const answerGeometry = solved.split('</title>')[1]
      assert(
        answerGeometry.length > 100 && !solutions.has(answerGeometry) && geometry !== answerGeometry,
        id + ' duplicate solution'
      )
      assert.notEqual(
        svg.split('</title>')[0],
        solved.split('</title>')[0],
        id + ' solution needs its own alt text'
      )
      solutions.add(answerGeometry)
    }
    csv.push([
      subjects[sub],
      l.tag,
      g.ref,
      g.heading,
      g.page,
      id,
      plainMath(l.name).replace(/\s+/g, ' ').trim(),
      s.id,
      s.ch.title,
      s.name,
      l.through || '选修拓展',
      base + 'handbook/' + sub + '/' + id,
      base + 'lesson/' + s.id,
    ])
  }
}
assert.equal(mapped.size, leaves.length)
for (const s of skills)
  assert(
    leaves.some((x) => x.s === s),
    s.id + ' unlinked'
  )
const csvPath = new URL('../data/coverage.csv', import.meta.url)
const encode = (x) => '"' + String(x).replaceAll('"', '""') + '"'
const body = '\uFEFF' + csv.map((row) => row.map(encode).join(',')).join('\n') + '\n'

// These are intentionally independent of the option position and UI shuffling.
const { sqrt, abs, PI } = Math
const seen = new Set()
let solved = 0
const value = (n, spec = Number) => {
  solved++
  if (spec === Number) return String(+n.toPrecision(10))
  if (typeof spec === 'number')
    return n.toLocaleString('en-US', {
      minimumFractionDigits: spec,
      maximumFractionDigits: spec,
      useGrouping: false,
    })
  return spec(n)
}
const signed = (n, spec = 0) => value(n, (x) => (x > 0 ? '＋' : '－') + abs(x).toFixed(spec))
function key(prefix, answers) {
  for (const [tail, test] of Object.entries(answers)) {
    const id = prefix + tail
    assert(handbook[id] && !seen.has(id), id)
    seen.add(id)
    const { task: t } = handbook[id]
    const picks = t.options.map((x) => {
      if (test instanceof RegExp) {
        const pattern = new RegExp(
          test.source
            .normalize('NFKC')
            .replace(/[−–—‐‑]/g, '-')
            .replace(/[∶﹕]/g, ':')
            .replace(/\s+/g, ''),
          test.flags
        )
        return pattern.test(mathMatch(x))
      }
      return mathPlain(x) === mathPlain(test)
    })
    const message = id + ' ' + t.options.join(' / ') + ' vs ' + test
    assert.equal(picks.filter(Boolean).length, 1, message)
    assert(picks[t.key], message)
  }
}
const n = value,
  cos60 = Math.cos(PI / 3),
  eV = 1
key('PB', {
  '111a': 'x/t²',
  '112a': n(800 + 200) + ' m',
  '112b': '向东 ' + n(6 - -4) + ' m/s',
  '113a': n((9 + 4) / (3 + 2)) + ' m/s',
  '113b': n(2 * ((2 * 2) / 2)) + ' m',
  '113c': 'a＝(8²−2²)/(2×15)',
  '113d': n((0.05 - 0.03) / (5 / 50) ** 2) + ' m/s²',
  '113e': n((10 - 6) ** 2 / (2 * 2)) + ' m',
  '114a': n((10 + sqrt(100 + 2 * 10 * 15)) / 10) + ' s',
  '114b': n((10 * (3 ** 2 - 2 ** 2)) / 2) + ' m',
  '121a': '零',
  '121b': n(12 - (2 * (18 - 12)) / (5 - 2)) + ' cm',
  '121c': n(Math.min(6, 10)) + ' N',
  '122a': n(60 / (2 * cos60)) + ' N',
  '122b': '增大',
  '123a': '向左 ' + n(6 / 2) + ' m/s²',
  '123b': '始终相等',
  '123c': n(50 * (10 + 2)) + ' N',
  '123d': n((2 * 12) / (2 + 1)) + ' N',
  '123e': n((6 ** 2 - 4 ** 2) / (2 * 2)) + ' m',
  '124a': 'kg/s',
  '211a': n(20 * cos60 * 3) + ' J',
  '211b': n((200 * 10 * 0.5) / 0.8 / 1000) + ' kW',
  '211c': '向前 ' + n(60 / 20 - 2, 1) + ' kN',
  '212a': n((6 ** 2 - 2 ** 2) / 2 ** 2) + ' 倍',
  '212b': n((6 - 2) * 0.5 * 4) + ' J',
  '213a': signed(2 * 10 * (3 + 1)) + ' J',
  '213b': n(0.5 * ((-2) ** 2 - 2 ** 2)),
  '214a': n(sqrt((2 * (3 - 1) * 10 * 0.4) / (3 + 1))) + ' m/s',
  '214b': /可在等式两侧约去质量/,
  '214c': n(5 * (6 - 2)) + ' J',
  '214d': n((6 * 2) / 2) + ' m',
  '221a': '速率增大，轨迹向北弯',
  '221b': n(60 / sqrt(5 ** 2 - 3 ** 2)) + ' s',
  '222a': n(6 * sqrt((2 * 1.25) / 10)) + ' m',
  '222b': n(2 * 0.4, 2),
  '222c': n((8 * 6) / 10) + ' m',
  '223a': n((1 / 3) * 3) + '∶3',
  '223b': n(2 ** 2) + ' 倍',
  '223c': '竖直向上，大小 mg/2',
  '223d': n(4 * sqrt((2 * 1.25) / 10)) + ' m',
  '224a': n(9 ** 1.5) + '∶' + n(4 ** 1.5),
  '224b': n(2 ** 3 / 2 ** 2) + '∶1',
  '225a': n(7.9 / sqrt(4)) + ' km/s',
  '225b': '相同',
  '231a': /篮球/,
  '232a': /船上这只表/,
  '233a': n((550 - 500) / 500, 2),
  '311a': '失去部分电子，变为 ' + signed((6 - 2) / 2) + ' nC',
  '311b': '不带净电荷',
  '312a': n(2 * 2) + '/' + n(3 ** 2),
  '313a': '向西 ' + n(6e-3 / 2e-6 / 1e3, 1) + '×10³ N/C',
  '313b': '由正电荷指向负电荷',
  '314a': '空腔中的电场强度',
  '315a': signed(-eV * (2 - 7)) + ' eV',
  '315b': n(200 * 0.1 * cos60) + ' V',
  '315c': '相等',
  '315d': n(20 - 8) + ' eV',
  '316a': '电压加倍，场强不变',
  '316b': n(10 * (6 - 2)) + ' μC',
  '321a': n(10 * 32) + ' Ω',
  '321b': '串联 ' + n(3 / 0.001 - 100) + ' Ω',
  '321c': '电流表外接',
  '321d': /分压接法/,
  '322a': '变为 ' + n(2 * 2) + ' 倍',
  '322b': n(3 / 1) + ' 倍',
  '323a': n(4 + (6 * 3) / (6 + 3)) + ' Ω',
  '324a': '减小',
  '324b': n(2.9 + (0.2 * (2.9 - 2.6)) / (0.8 - 0.2), 2) + ' V',
  '324c': n(4 ** 2 / (4 * 2)) + ' W',
  '324d': n(3.5 - 2) + ' Ω',
  '325a': n(12 * 2 - 2 ** 2 * 1) + ' W',
  '326a': n((1.2 * 20) / 60, 2) + ' kW·h',
  '331a': /合磁场/,
  '332a': '纸面内向上',
  '332b': n(0.12 / (0.2 * 2), 2) + ' T',
  '333a': n(0.4 * 0.1 * Math.sin(PI / 6), 3) + ' Wb',
  '333b': /没有,通量不变/,
  '334a': /无线电/,
  '335a': n(3e8 / 100e6) + ' m',
  '336a': n(1 / (1 / 2)) + ' 倍',
  '341a': /光伏/,
  '342a': n((52 / 80) * 100) + '%',
  '343a': /风能可再生/,
  '344a': n((300 * 1000) / 6000 + 10) + ' g',
})
const gamma = (v) => 1 / sqrt(1 - v ** 2)
const sup = (str) => String(str).replace(/[0-9-]/g, (k) => (k === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+k]))
const sci = (v, p = 0) => {
  const [m, e] = v.toExponential(p).split('e')
  return n(+m, p) + '×10' + sup(+e)
}
const percent = (v) => n(v * 100) + '%'
const ratio = (x, y) => {
  const gcd = (a, b) => (b ? gcd(b, a % b) : a)
  const d = gcd(x, y)
  return n(x / d) + '/' + y / d
}
key('PS', {
  '111a': n(abs(0.2 * (-4 - 6))) + ' N·s，向左',
  '111b': n(50 * (10 + 3 / 0.3)) + ' N',
  '111c': '水平方向总动量',
  '112a': signed(-2) + ' m/s',
  '112b': n(0.5 * 2 * 3 ** 2 - 0.5 * 3 * ((2 * 3) / 3) ** 2) + ' J',
  '112c': '左 1 m/s，右 3 m/s',
  '113a': '向左 ' + n((60 * 5) / (60 + 90)) + ' m',
  '113b': n((3 + 1) * sqrt(2 * 10 * 0.2)) + ' m/s',
  '121a': n(sqrt(16)) + ' rad/s',
  '121b': '速率增大，加速度大小减小',
  '121c': n((1.2 / 0.8) * 4 * 6) + ' cm',
  '122a': n(sqrt(1 / 0.25)) + ' 倍',
  '122b': n((4 * 9.87) / 4) + ' m/s²',
  '123a': '12 Hz',
  '124a': '回到原来的振动状态',
  '124b': '向下且速率最大',
  '124c': n([0, 1, 2, 3].map((j) => (1 + j * 4) / 0.5).find((s) => s > 6 && s < 15)) + ' m/s',
  '125a': '降低频率',
  '125b': /加强点也会过零/,
  '126a': '音调降低',
  '131a': '√3',
  '131b': n(4.5 / 3, 2),
  '132a': '全反射',
  '133a': n(((0.25e-3 * 12e-3) / (6 - 1) / 1) * 1e9) + ' nm',
  '133b': '近似加倍',
  '133c': '由暗变到最亮',
  '134a': '相干性好',
  '211a': '纸面内向上',
  '211b': n(10 * 0.8) + ' N',
  '212a': '向下，速率不变',
  '212b': '仍匀速直线通过',
  '213a': '半径加倍，周期不变',
  '213b': ratio(Math.round((Math.asin(0.5) * 360) / PI), 360),
  '213c': n(2 ** 2) + ' 倍',
  '221a': '顺时针',
  '221b': n(12 * 1) + ' J',
  '222a': n((50 * (0.03 - 0.01)) / 10, 2) + ' C',
  '222b': n((2 * 1) / (1 * 0.5) ** 2) + ' m/s',
  '222c': n(4 ** 2 / 2 - (2 * (4 / 2) ** 2) / 2) + ' J',
  '223a': '保持原方向',
  '223b': '铁芯涡流损耗',
  '224a': '达到峰值',
  '224b': n(sqrt(0.25 * 4 ** 2)) + ' A',
  '225a': '加倍',
  '225b': ratio(10 ** 2, 50 ** 2),
  '226a': percent(4.5 / 5),
  '231a': /变化磁场激发/,
  '232a': '极性反转，电流为零',
  '233a': '减至原来的 ' + ratio(1, 2 ** 2),
  '233b': n((3e8 * 40e-6) / 2 / 1e3, 1) + ' km',
  '234a': '紫外线',
  '241a': n(((0.7 - 0.2) * 10) / (1.2 - 0.2)) + ' N',
  '242a': '减小',
  '242b': n(2 * (6 / 4 - 1)) + ' kΩ',
  '243a': n((80 / 8 / 2) * 60) + ' r/min',
  '311a': sci(0.05e-6 / 1000 / 0.025) + ' m',
  '311b': sci(0.024 / 6e23) + ' m³',
  '311c': '升高',
  '312a': /不规则移动/,
  '312b': /平均平动动能/,
  '313a': /取向不同/,
  '313b': /偏振特性/,
  '314a': n(2 ** 2) + ' 倍',
  '315a': sci(2 * 0.03 * 0.1, 1) + ' N',
  '316a': ratio(127 + 273, 27 + 273) + ' 倍',
  '316b': n(2 * 0.75) + ' 倍',
  '316c': sci(1e5 + (2 * 10) / 0.002, 1) + ' Pa',
  '316d': n((300 * 100) / 80) + ' K',
  '321a': '增加 ' + n(150 - 90) + ' J',
  '321b': n(500 + 2 * 200) + ' J',
  '322a': percent(1 - 500 / 800),
  '323a': n(100) + ' J',
  '331a': /近乎反向/,
  '331b': n(13.6 * (1 - 1 / 4)) + ' eV',
  '331c': n((4 * 3) / 2) + ' 种',
  '332a': n(238 - 4) + '、' + n(92 - 2),
  '332b': '弱相互作用',
  '333a': n(80 * (1 - 0.5 ** (9 / 3))) + ' mg',
  '333b': 'γ',
  '334a': n(160 / 20) + ' MeV',
  '334b': n(0.01 * 931.5, 2) + ' MeV',
  '335a': '提高动量',
  '341a': n(3.1 - 2.3) + ' eV',
  '341b': sci((1.6e-19 * 0.82) / 2e14, 1) + ' J·s',
  '342a': 'λ/' + n(sqrt(9)),
})
key('PX', {
  '111a': n(4 ** 1.5) + ' 倍',
  '112a': /保持进入时/,
  '113a': /相同的负电粒子/,
  '114a': /必须依赖不同电子/,
  '115a': /分立能级/,
  '116a': /受挑战/,
  '121a': n(1 / 0.8) + ' 倍',
  '122a': /同功率/,
  '123a': n(2 ** 8) + ' 种',
  '124a': n((1000 * 800 * 8) / 8e6) + ' s',
  '125a': '减半',
  '131a': n(0.6 * 200) + ' kW·h',
  '132a': '加倍',
  '133a': n((4 * 3.8) / 1.9) + ' h',
  '134a': n((1e5 / 2e8) * 1000, 2) + ' ms',
  '135a': '地球静止轨道',
  '211a': n(((1540 * 60e-6) / 2) * 100) + ' cm',
  '212a': '减半',
  '213a': n((1 - 0.7) / (1 - 0.4)) + ' 倍',
  '214a': /从侧面/,
  '215a': 'B 超',
  '221a': percent(720 / (100 * 24)),
  '222a': n(800 * 2 * cos60 * 0.2) + ' W',
  '223a': ratio(1, 2 ** 2),
  '224a': n(2 ** 3) + ' 倍',
  '231a': 600 / 3 > 800 / 5 ? '甲' : '乙',
  '232a': n(10 ** 3 / 10 ** 2) + ' 倍',
  '233a': '零',
  '234a': '压电效应',
  '241a': n(8000 * 16) + ' bit',
  '242a': '0',
  '243a': /易失性内存/,
  '244a': '约 ' + n(3e8 * 1e-6) + ' m',
  '311a': /平均约 30 个/,
  '312a': '相同',
  '313a': n(1 / (1 / 3)) + ' 倍',
  '314a': n((2 - 1 - 1) / 3),
  '315a': '向西',
  '321a': 'c',
  '322a': n(100 / gamma(0.6)) + ' m',
  '322b': n(2 * gamma(0.8), 2) + ' μs',
  '323a': sci(9e12 / 3e8 ** 2, 1) + ' kg',
  '324a': /引力透镜/,
  '325a': ratio(5, 3) + ' 倍',
  '331a': n((750 - 500) / 500, 2),
  '332a': 'v²r/G',
  '333a': '加倍',
  '334a': n((0.511 * 2) / 2) + ' MeV',
  '335a': /发射时刻差/,
  '341a': /近电中性/,
  '342a': /误差可控/,
})
const mol = (v, d) => n(v, d) + ' mol',
  log = Math.log10
key('CB', {
  '11a': /排列和运动/,
  '11b': n((14.2 / 142) * 2, 2) + 'Nₐ',
  '11c': mol((20 / (2 * 2 + 16)) * (2 + 8)),
  '11d': mol((2 * 5.6) / 22.4, 2),
  '11e': n((1 * 2 + 3 * 28) / (1 + 3)) + ' g/mol',
  '11f': n((1.1 * 1000 * 0.1) / 40) + ' mol/L',
  '11g': mol(2 * Math.min(3 / 2, 1)),
  '12a': /比较生成等量气体/,
  '12b': /Na2CO3/,
  '13a': '过滤',
  '13b': '下层',
  '13c': '最后一次洗涤液',
  '13d': '盐酸',
  '14a': /报告老师/,
  '14b': /金属废液/,
  '15a': n(58.5 * 0.25 * 0.2) + ' g',
  '15b': '浓度偏低',
  '15c': n((100 * 0.3) / 2, 1) + ' mL',
  '21a': /一种元素的混合物/,
  '21b': '两性氧化物',
  '21c': /渗析/,
  '21d': 'Fe₂O₃ → Fe³⁺',
  '22a': 'Cu²⁺',
  '22b': mol(0.2 * 3, 2),
  '22c': mol((7 - 2) / (3 - 2)),
  '22d': mol((2 / 2) * 1),
  '22e': 'Fe³⁺ 强于 I₂',
  '23a': 'NaCl 晶体',
  '23b': 'CH₃COOH＋OH⁻ → CH₃COO⁻＋H₂O',
  '23c': mol(0.5 / 1, 2) + ' HCO₃⁻',
  '23d': 'Na⁺、K⁺、NO₃⁻',
  '23e': '原液含 SO₄²⁻',
  '23f': /引入待检/,
  '24a': /Cu\(OH\)2/,
  '24b': mol(0.4 / 2, 2),
  '24c': '1∶1',
  '24d': /可能有钠/,
  '24e': mol(4 * 2 - 3 * 2),
  '24f': mol(0.1 * 2, 2),
  '24g': percent((0.1 * 56) / 10),
  '24h': mol(1 - (3.5 - 3), 2),
  '25a': '酸性、氧化性',
  '25b': mol(0.1 * 2, 2),
  '25c': '铵态氮',
  '25d': /压差减小/,
  '25e': 'N₂ 转化为 NH₃',
  '25f': mol((0.6 * (5 - 4)) / 4),
  '25g': mol((0.3 * 2) / (5 - 2), 2),
  '25h': '还原性',
  '25i': mol(2 / (6 - 4)),
  '25j': 'Si 与 SiO₂',
  '26a': /Cu2\+的滤液/,
  '26b': /电解溶有氧化铝/,
  '27a': 'Fe²⁺',
  '27b': /酸化剂本身/,
  '27c': 'Ba²⁺',
  '31a': n(37 - 17) + '、' + n(17 + 1),
  '31b': n((35 * 3 + 37) / 4),
  '31c': '第三周期第 ' + n(18 - 2) + ' 族',
  '31d': 'O²⁻ ＞ Na⁺ ＞ Mg²⁺',
  '31e': 'HClO₄',
  '31f': 'I⁻',
  '32a': 'NH₄Cl',
  '32b': 'CO₂ 分子间作用力',
  '32c': n((8 - 2 * 2) / 2) + ' 对',
  '33a': n((0.4 * 3) / 2 / 2 / 10, 3) + ' mol/(L·s)',
  '33b': /NH3 浓度/,
  '33c': '相同',
  '34a': signed(436 + 243 - 431 * 2) + ' kJ',
  '34b': '锌极流向铜极',
  '34c': signed(-85) + ' kJ',
  '35a': /氧化膜/,
  '35b': n(30 / 20 / (30 / 40)) + '∶1',
  '35c': /趋于零/,
  '41a': 'HC≡CH',
  '41b': '酯基',
  '41c': '同分异构体',
  '42a': '加成反应',
  '42b': mol(0.2 / 2, 2),
  '42c': /连接乙基/,
  '43a': '葡萄糖',
  '43b': n(28000 / 28),
  '44a': '不会',
  '44b': '样品中有乙酸',
  '51a': percent((2 * 12 + 6 + 16) / (2 * 12 + 4 + 18)),
  '51b': n(120 - 35) + ' kg',
  '52a': '复合材料',
  '52b': percent(100 / (0.5 * 1000)),
  '53a': percent(1 - (1 - 0.2) ** 2),
  '53b': mol(2 * 0.9),
  '53c': '裂化',
  '53d': percent(0.9 * 0.8),
  '54a': n((64 / 64) * 172) + ' kg',
  '54b': n((200 - 200) / 200),
  '55a': n(4 / 0.25) + ' mg/kg，低于限值',
})
const enthalpy = (x, p) => signed(x, p) + ' kJ/mol'
const power10 = (x) => '10' + sup(Math.round(log(x)))
key('CA', {
  '11a': signed(-60 - 5) + ' kJ',
  '11b': signed(-30 + 4) + ' kJ',
  '12a': enthalpy(80 - 125),
  '12b': enthalpy(-572 / -2),
  '12c': enthalpy(-130 - -50),
  '12d': enthalpy(-222.5 / 0.25),
  '12e': enthalpy((-100 * 4.2 * 5) / 1000 / 0.04, 1),
  '12f': n(Math.min(0.05, 0.08) * 57) + ' kJ',
  '13a': '接电源负极的阴极',
  '13b': 'O₂＋2H₂O＋4e⁻ → 4OH⁻',
  '13c': '2 mol Ag⁺ 得 2 mol 电子',
  '13d': mol(0.6 / 2, 2),
  '13e': '减少 ' + n(0.2 * 7) + ' g',
  '13f': n(2 * 30 * 60) + ' C',
  '13g': '近似不变',
  '13h': mol((0.5 * 0.8) / 2, 2),
  '13i': '升高',
  '13j': mol((0.1 * 4) / 2, 2),
  '13k': '锌层',
  '14a': n((0.89 / 8.9 / 100) * 1e4) + ' μm',
  '14b': mol((0.6 * 2) / 4, 2),
  '21a': 'T＞' + n((40 * 1000) / 100) + ' K',
  '21b': /^CaCO3/,
  '21c': ratio(1, 4 ** 2),
  '21d': 0.3 / (0.2 * 0.5) < 5 ? '正向' : '逆向',
  '21e': n((0.8 / 2) ** 2 / ((1 - 0.8 / 2) / 2), 3),
  '21f': percent(60 / (100 - 20)),
  '21g': n((300 * 2) / (2 + 1 + 3)) + ' kPa',
  '21h': '向反应物一侧移动',
  '21i': '放热',
  '22a': n(log(9) / log(3)),
  '22b': /有效接触面积/,
  '22c': n(60 - -40) + ' kJ/mol',
  '22d': '偏小',
  '23a': /还受速率/,
  '23b': '乙，' + percent(Math.max(0.9 * 0.6, 0.8 * 0.8)),
  '24a': '逐渐变浅',
  '24b': percent(0.6 / 1) + ' 变为 ' + percent(0.8 / 2),
  '31a': n(abs(-2)),
  '31b': '0.10－x',
  '31c': 'b－a',
  '32a': n(-log(sqrt(0.1 * 1e-5)), 1),
  '32b': ratio(1, sqrt(0.1 / 0.001)),
  '32c': n(1e-5 / 1e-6) + '∶1',
  '32d': 6.5 > -log(sqrt(1e-12)) ? '碱性' : '酸性',
  '32e': power10(1e-14 / 1e-2) + ' mol/L',
  '32f': n(14 + log((20 * 0.3 - 10 * 0.3) / 30)),
  '32g': /校准/,
  '33a': power10(1e-14 / 1e-5),
  '33b': 1e-14 / 1e-5 > 1e-11 ? '显碱性' : '显酸性',
  '33c': 'c(Na⁺)＞c(CH₃COO⁻)',
  '33d': '水解程度增大，pH 降低',
  '34a': sci(Math.cbrt(4e-12 / 4), 1) + ' mol/L',
  '34b': '不会，Q＝' + sci((2e-5 / 2) ** 2, 1),
  '34c': 1e-10 / 0.001 < 1e-9 / 0.1 ? 'AX' : 'BX',
  '34d': power10(1e-8 / 1e-12),
  '35a': n(14 + log(sqrt(1e-18 / 1e-6))),
  '35b': n(4.8 + log(10 / (20 - 10))),
  '35c': mol((0.02 * 0.02 * 5 * 250) / 25, 4),
  '36a': n((0.1 * (20.7 - 0.5)) / 20, 4) + ' mol/L',
  '36b': '偏高',
  '36c': '盐酸',
})
const each = (x) => n(x) + ' 个'
const tag = (x) => n(x).replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[d])
key('CS', {
  '11a': /单位体积/,
  '11b': each(2 * 3 ** 2),
  '11c': n(1 / 0.5) + ' 倍',
  '12a': each(3 - (4 - 3)),
  '12b': '[Ar]3d¹⁰4s²4p³',
  '12c': each(5 + 1),
  '12d': each(10 - (2 - 1)),
  '13a': 'Al ＜ Mg ＜ Si',
  '13b': 'X²⁺',
  '13c': '碳端',
  '13d': '第四周期第 16 族 p 区',
  '21a': '离域电子',
  '21b': 'NH₃ 中的 N',
  '21c': signed(1 - -1 * 2) + '、' + n(2 * 2 + 2),
  '21d': /正戊烷,分子间/,
  '21e': /较强氢键/,
  '22a': each(3 + 2 + 1) + ' σ、' + each(1 + 2) + ' π',
  '22b': '乙烷 ＞ 乙烯 ＞ 乙炔',
  '22c': /正四面体方向/,
  '23a': '三角锥形',
  '23b': '3 个方向、0 对孤电子',
  '23c': 'sp³、sp',
  '23d': 'CH₄ ＞ NH₃ ＞ H₂O',
  '23e': '1 个',
  '23f': '乙醇',
  '24a': '离子晶体',
  '24b': 'A' + tag(8 / 8 + 1) + 'B' + tag(12 / 4),
  '24c': n(2 ** 3),
  '24d': n((4 * 60) / (6e23 * 0.5e-7 ** 3)) + ' g/cm³',
  '24e': n(Math.min(0.9 - 0.1, 1 + 0.1 - 0.9)) + 'a',
  '24f': 'a/√2',
  '24g': 'π/6',
  '24h': mol(2 - 2 * 0.9, 2),
  '24i': each(4 * 0.75),
  '24j': '3N/2',
  '25a': signed(2 - 4 * 0),
  '31a': /固定温度与浓度/,
  '32a': '单晶 X 射线衍射',
  '32b': n(0.154 / (2 * Math.sin(((60 / 2) * PI) / 180))) + ' nm',
  '33a': '第一种，' + n(Math.max(12 / 2, 20 / 5)) + ' mg/g',
})
const C = 8.8 / 44,
  H = (5.4 / 18) * 2,
  O = (4.6 - C * 12 - H) / 16,
  scale = 90 / (12 + 2 + 16)
const kinds = (k) => n(k) + ' 种'
key('CO', {
  '11a': 'C' + tag(C / O) + 'H' + tag(H / O) + 'O',
  '11b': 'C' + tag(scale) + 'H' + tag(2 * scale) + 'O' + tag(scale),
  '11c': n((2 * 8 + 2 - 8) / 2),
  '11d': 'CH₃COOH',
  '11e': '3 组，3∶2∶3',
  '11f': '对二甲苯',
  '11g': '2-丁烯',
  '12a': '2-甲基戊烷',
  '12b': '酮羰基',
  '12c': 'C₆H₅CH₂OH',
  '12d': '先氧化再氧化',
  '13a': 'C—Br 断裂，C—O 形成',
  '13b': '苯酚',
  '21a': kinds(1 + 1 + 1),
  '21b': '1 种',
  '21c': kinds(['11', '12', '13', '22'].length),
  '21d': mol(1 + 2),
  '21e': 'CH₃CH＝CHCH₃',
  '21f': 'C₂ 与 C₃',
  '21g': 'C₆H₅CH₂Cl',
  '21h': '叔丁基苯',
  '22a': kinds([1, 2].length),
  '22b': /OH− 与银离子/,
  '22c': '丙酮',
  '22d': mol(3 - 1),
  '22e': mol(0.05 * 2 * 2, 2),
  '22f': '丙酮',
  '22g': mol(1 + 1),
  '22h': mol(1 + 1 + 1),
  '22i': '苯酚',
  '22j': 'CH₃CONH₂',
  '23a': '丙酸与甲醇',
  '23b': '2-丁醇',
  '23c': '用甲选择性氧化',
  '23d': each(2 * 3 - 1),
  '24a': n(3 / 2),
  '25a': /水解使产率下降/,
  '25b': n(((7.7 * 0.8) / 8.8) * 100, 1) + '%',
  '25c': /银镜反应呈阳性/,
  '31a': '丙烯',
  '31b': each(100 * 1),
  '31c': 'HOCH₂COOH',
  '31d': each(5 + 5 - 1),
  '32a': /环状和开链/,
  '32b': '1∶2',
  '32c': n((32.4 / 162) * 180, 1) + ' g',
  '32d': '－1',
  '32e': each(120 - 3),
  '32f': /变性并聚集/,
  '32g': '核苷',
  '32h': n(30 * 2 + (100 - 30) * 3) + ' 条',
  '32i': kinds(2 * 1),
  '33a': '三维交联网络',
  '33b': /沿轴向/,
  '34a': /部分水解/,
  '34b': /不足以支持/,
})
key('CX', {
  '11a': percent(((1.435 / 143.5) * 58.5) / 1),
  '11b': n((180 / (100 + 80)) * (80 - 30)) + ' g',
  '11c': n((30 - 100 * 0.2) / (0.6 - 0.2)) + ' g',
  '11d': n((4 - 1) / (7 - 1), 2),
  '11e': mol((0.96 - 0.08) / 44, 3),
  '12a': sci((2 * 60) / (2 * 1e-22), 1) + ' mol⁻¹',
  '12b': n(0.01 / (0.02 - 0.01) ** 2),
  '12c': '1.0 mol/L 一侧',
  '13a': n((168 / 84 / 2) * 106) + ' kg',
  '13b': n(2 / 0.05) + ' kg/h',
  '13c': each(6 + 6),
  '14a': n(((0.34 - 0.02) / 0.04) * 5) + ' mg/L',
  '14b': n(10 - 15 * 0.2, 2) + ' mmol',
  '14c': percent(1 - 5 / 50) + '、' + percent(60 / 100),
  '21a': n((((230 * 50) / 100) * 58.5) / 23, 0) + ' mg',
  '21b': /包含水化/,
  '21c': n(50 * (0.12 - 0.04), 1) + ' mg',
  '22a': '分馏',
  '22b': n((500 * 0.24 * 0.9) / 0.96) + ' kg',
  '23a': n((1 * 10 + 3 * 2) / (1 + 3)) + ' mg/L',
  '23b': n(Math.floor(80 / (12 - 2)) + 1) + ' 次',
  '31a': '甲，' + n(Math.max(12 / 2, 15 / 3)) + ' min⁻¹',
  '31b': n(0.02 + 3 * 0.003),
  '32a': n((0.5 * (60 - 12)) / 2) + ' mg/g',
  '32b': n(150 * 3.2) + ' W·h/kg',
  '33a': /传质限制/,
  '33b': /晶体总质量/,
})
assert.deepEqual(seen, mapped)
if (process.argv.includes('--write')) writeFileSync(csvPath, body)
assert.equal(readFileSync(csvPath, 'utf8') === body, true, 'data/coverage.csv is stale')
console.log(
  refs.length,
  'curriculum references;',
  skills.length,
  'courses;',
  seen.size,
  'verified keys;',
  solved,
  'evaluated factors/values;',
  visible.size,
  'distinct illustrations;',
  solutions.size,
  'solution diagrams; all 47 chapter boundaries and index match'
)
