'use strict'
const books = {
  P: [
    ['必修第一册', '运动的描述', '匀变速直线运动的研究', '相互作用 · 力', '运动和力的关系'],
    ['必修第二册', '抛体运动', '圆周运动', '万有引力与宇宙航行', '机械能守恒定律'],
    [
      '必修第三册',
      '静电场及其应用',
      '静电场中的能量',
      '电路及其应用',
      '电能与能量守恒定律',
      '电磁感应与电磁波初步',
    ],
    ['选择性必修第一册', '动量守恒定律', '机械振动', '机械波', '光'],
    ['选择性必修第二册', '安培力与洛伦兹力', '电磁感应', '交变电流', '电磁振荡与电磁波', '传感器'],
    ['选择性必修第三册', '分子动理论', '气体、固体和液体', '热力学定律', '原子结构和波粒二象性', '原子核'],
    ['选修拓展', '物理学与社会发展', '物理学与技术应用', '近代物理学初步'],
    ['综合专题', '力学过程综合', '电磁场综合', '实验设计与图像'],
  ],
  C: [
    ['必修第一册', '物质及其变化', '海水中的重要元素 · 钠和氯', '铁与金属材料', '物质结构与元素周期律'],
    ['必修第二册', '化工生产中的重要非金属元素', '化学反应与能量', '有机化合物', '化学与可持续发展'],
    [
      '选择性必修一 · 化学反应原理',
      '化学反应的热效应',
      '化学反应速率与化学平衡',
      '水溶液中的离子反应与平衡',
      '化学反应与电能',
    ],
    ['选择性必修二 · 物质结构与性质', '原子结构与性质', '分子结构与性质', '晶体结构与性质'],
    [
      '选择性必修三 · 有机化学基础',
      '有机化合物的结构特点与研究方法',
      '烃',
      '烃的衍生物',
      '生物大分子',
      '合成高分子',
    ],
    ['选修拓展', '实验化学', '化学与社会', '发展中的化学科学'],
    ['综合专题', '无机工艺流程', '实验综合探究', '结构推断与反应原理综合'],
  ],
}
const subjects = { P: '物理', C: '化学' },
  stages = ['理解', '巩固', '串联', '深入'],
  priorities = ['', '主攻', '基础', '拓展']
const chapters = {},
  skills = [],
  bySkill = {},
  questions = {},
  experimentsList = []
for (const sub of ['P', 'C']) {
  let n = 0
  books[sub].forEach(([book, ...titles], i) =>
    titles.forEach((title, j) => {
      const code = sub + String(++n).padStart(2, '0')
      chapters[code] = { code, sub, title, book, i, num: book.startsWith('必修') ? n : j + 1, list: [] }
    })
  )
}
function skill(code, name, priority, lead, why, rule, trap, items) {
  const ch = chapters[code],
    id = code + '-' + (ch.list.length + 1)
  const s = { ch, code, id, name, priority, lead, why, rule, trap, sub: ch.sub }
  s.qs = items.map(([text, ans, hint, solution], level) => {
    const key = id + '_' + level
    return (questions[key] = {
      s,
      key,
      text,
      ans,
      hint,
      solution,
      level,
      type: Array.isArray(ans) ? 'pick' : typeof ans === 'number' ? 'number' : 'written',
    })
  })
  ch.list.push(s)
  bySkill[id] = s
  skills.push(s)
}
function experiments(list) {
  experimentsList.push(...list)
}
function shuffle(input) {
  const a = input.slice()
  for (let n = a.length - 1; n > 0; n--) {
    const j = Math.floor(Math.random() * (n + 1))
    ;[a[n], a[j]] = [a[j], a[n]]
  }
  return a
}
const today = () => {
  let now = new Date()
  return Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000)
}
const keyName = 'lihuago:1'
function initial() {
  return {
    subject: 'P',
    lite: false,
    traveler: {},
    voyages: {},
    insights: {},
    drills: {},
    episodes: {},
    hands: {},
    scratch: {},
    direction: {},
    scope: {},
    focus: {},
    answers: {},
    seen: {},
    memory: {},
    probes: {},
    treks: {},
    journal: {},
    practicalDone: {},
    benches: {},
    examStudy: {},
    originals: {},
    examWork: {},
    sheets: {},
    sheetLog: {},
    pairs: {},
    cases: {},
    guideLog: {},
    recitals: {},
    guideRecaps: {},
    activity: {},
    runs: {},
    last: {},
    experiments: {},
    custom: [],
    reports: [],
    history: [],
    star: {},
  }
}
let db = initial(),
  storageOK = true
// Successful early practice must not postpone evidence of delayed recall.
// After an error, an independent retry can earn at most tomorrow's interval.
const reviewSteps = [1, 1, 3, 7, 14, 30]
function nextReview(previous, success, day = today(), repeatToday = false) {
  if (!success) return { level: 0, due: day + (repeatToday ? 0 : 1) }
  const past = previous?.level ?? previous?.streak ?? 0
  if (past > 0 && previous?.due > day && previous.due <= day + 30) return { level: past, due: previous.due }
  const level = Math.min(5, Math.max(1, past + Number(previous?.day !== day)))
  return { level, due: day + reviewSteps[level] }
}
function record(q, correct, help, seconds, mode, result) {
  const old = db.answers[q.key] || {},
    day = today()
  const independent = correct && !help
  const { level: streak, due } = nextReview(old, independent, day)
  const a = (db.answers[q.key] = {
    day,
    attempts: (old.attempts || 0) + 1,
    correct,
    help,
    independent,
    streak,
    due,
    miss: (old.miss || 0) + Number(!correct),
    // Keep the most recent obstacle after a correct retry and after the full report expires.
    obstacle:
      !independent && result
        ? {
            day,
            help,
            attempt: result.attempt,
            skip: result.skip,
            response: result.response,
            points: result.points,
          }
        : old.obstacle,
    error: old.error || '',
    time: Math.round(seconds),
    best: old.best || independent,
    corrected: old.corrected || (independent && old.miss > 0),
    ...(q.level === 4
      ? {
          spaced:
            !!old.spaced ||
            (!!old.independent && old.day >= firstSeen(q.s) + 7) ||
            (independent && day >= firstSeen(q.s) + 7),
        }
      : {}),
    first: old.first ?? day,
    mode,
    reviewed: old.reviewed || (independent && old.first != null && day - old.first >= 7),
  })
  db.history.unshift([q.key, day, independent, Math.round(seconds), mode])
  db.history = db.history.slice(0, 4500)
  return a
}
// A deliberately small numeric language. Never evaluate arbitrary expressions.
function parseNumber(str, unit = '') {
  if ((typeof str !== 'string' && typeof str !== 'number') || typeof unit !== 'string') return NaN
  const raw = String(str)
  if (raw.length > 96 || !raw.trim()) return NaN
  // Keep baseline and raised digits separate. NFKC over the whole value would
  // silently turn 2³, 2₃ and 23 into the same answer.
  const plain = (s) =>
    s
      .trim()
      .replace(/[！-～]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
      .replace(/[¼½¾⅐-⅞]/g, (c) => '(' + c.normalize('NFKC') + ')')
      .replace(/[㎀-㏟Ω]/g, (c) => c.normalize('NFKC'))
      .replace(/[−﹣]/g, '-')
      .replace(/。/g, '.')
      .replace(/[⁄∕]/g, '/')
      .replace(/[⋅∙]/g, '·')
      .replace(
        /[⁺⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,
        (p, i, text) =>
          '^' + p.normalize('NFKC').replace(/−/g, '-') + (/\d/.test(text[i + p.length]) ? ' ' : '')
      )
  const text = plain(raw).replace(/sqrt(?=\s*\()/g, '√')
  let pos = 0
  function read(pattern) {
    const match = pattern.exec(text.slice(pos))
    if (!match) return ''
    pos += match[0].length
    return match[0].trim()
  }
  const finite = (n, canBeZero) => (Number.isFinite(n) && (n || canBeZero) ? n : NaN)
  function exponent() {
    const bracket = read(/^\s*\(/)
    const digits = read(/^\s*[+-]?\d{1,3}/)
    if (!digits || (bracket && !read(/^\s*\)/))) return NaN
    return Number(digits)
  }
  function atom(depth) {
    if (depth > 8) return NaN
    if (read(/^\s*\(/)) {
      const value = expression(depth + 1)
      return read(/^\s*\)/) ? value : NaN
    }
    if (read(/^\s*√/)) return Math.sqrt(atom(depth + 1))
    if (read(/^\s*π/)) return Math.PI
    const token = read(/^\s*(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i)
    if (!token) return NaN
    return finite(Number(token), !/[1-9]/.test(token.split(/[eE]/)[0]))
  }
  function power(depth) {
    const base = atom(depth)
    if (!read(/^\s*\^/)) return base
    const exp = exponent()
    if (!Number.isFinite(base) || (!base && !exp)) return NaN
    return finite(base ** exp, base === 0)
  }
  function term(depth, denominator = false) {
    const sign = read(/^\s*[+-]/) === '-' ? -1 : 1
    let value = sign * power(depth)
    // Permit 2√3 and 2π. Require parentheses for an ambiguous divisor like 1/2√3.
    if (!denominator && /^\s*(?:[×·*xX]\s*)?[√π]/.test(text.slice(pos))) {
      read(/^\s*[×·*xX]/)
      const factor = power(depth)
      value = finite(value * factor, !value || !factor)
    }
    return value
  }
  function expression(depth) {
    const start = pos
    let value = term(depth)
    if (read(/^\s*\//)) value = finite(value / term(depth, true), !value)
    if (read(/^\s*[×·*xX]\s*10\s*\^/)) {
      if (/[eE]/.test(text.slice(start, pos))) return NaN
      const factor = finite(10 ** exponent(), false)
      value = finite(value * factor, !value)
    }
    return value
  }
  const value = expression(0)
  const suffix = text.slice(pos).trim()
  if (!Number.isFinite(value) || !suffix) return value
  if (!unit) return NaN

  // Compare complete unit tokens, including case and powers. No automatic
  // guesses when a target is missing, a prefix is ambiguous, or units differ.
  const scaled = plain(unit).match(/^×10\^([+-]?\d+)\s+(.+)$/)
  const scale = scaled ? 10 ** Number(scaled[1]) : 1
  function symbol(s) {
    const spelling = s
      .replace(/\*/g, '·')
      .replace(/µ/g, 'μ')
      .replace(/^u(?=[A-Za-zΩ])/, 'μ')
      .replace(/\s*([·/()^])\s*/g, '$1')
      .replace(/\s+/g, ' ')
    const alias = {
      cm3: 'cm^3',
      m3: 'm^3',
      mm3: 'mm^3',
      dm3: 'dm^3',
      'm/s2': 'm/s^2',
      'rad2/s2': 'rad^2/s^2',
      '℃': '°C',
      'N s': 'N·s',
      Ns: 'N·s',
      'kN s': 'kN·s',
      kNs: 'kN·s',
      'kW h': 'kW·h',
      kWh: 'kW·h',
      Wh: 'W·h',
      'kg·m/s': 'N·s',
      'kg·m·s^-1': 'N·s',
      'kg·m/s^2': 'N',
      'kg·m·s^-2': 'N',
      'W·s': 'J',
      Ah: 'A·h',
      mAh: 'mA·h',
      l: 'L',
      ml: 'mL',
      μl: 'μL',
      'mol/l': 'mol/L',
      'm·s^-1': 'm/s',
      'm·s^-2': 'm/s^2',
      'cm·s^-1': 'cm/s',
      'km·h^-1': 'km/h',
      'mm·s^-1': 'mm/s',
      'km·s^-1': 'km/s',
      'cm·s^-2': 'cm/s^2',
      'mm·s^-2': 'mm/s^2',
      'rad·s^-1': 'rad/s',
      'N·m^-1': 'N/m',
      'V·m^-1': 'V/m',
      'N·C^-1': 'N/C',
      'mol·L^-1': 'mol/L',
      'mmol·L^-1': 'mmol/L',
      'μmol·L^-1': 'μmol/L',
      'g·mol^-1': 'g/mol',
      'kJ·mol^-1': 'kJ/mol',
      'J·mol^-1': 'J/mol',
      'mol·L^-1·s^-1': 'mol/(L·s)',
      'mol·L^-1·min^-1': 'mol/(L·min)',
      'g·cm^-3': 'g/cm^3',
      'kg·m^-3': 'kg/m^3',
      'g·L^-1': 'g/L',
      'g·mL^-1': 'g/mL',
    }
    return Object.hasOwn(alias, spelling) ? alias[spelling] : spelling
  }
  const target = symbol(scaled?.[2] ?? plain(unit))
  const source = symbol(suffix)
  if (target === source) return finite(value / scale, !value)
  const groups = [
    { m: 1, km: 1e3, dm: 0.1, cm: 0.01, mm: 1e-3, μm: 1e-6, nm: 1e-9, pm: 1e-12 },
    { 'm^2': 1, 'cm^2': 1e-4, 'mm^2': 1e-6, 'km^2': 1e6 },
    { 'm^3': 1e3, 'dm^3': 1, 'cm^3': 0.001, 'mm^3': 1e-6, L: 1, mL: 0.001, μL: 1e-6 },
    { s: 1, ms: 0.001, μs: 1e-6, ns: 1e-9, min: 60, h: 3600 },
    { 'm/s': 1, 'cm/s': 0.01, 'mm/s': 0.001, 'km/s': 1e3, 'km/h': 1 / 3.6 },
    { 'm/s^2': 1, 'cm/s^2': 0.01, 'mm/s^2': 0.001 },
    { '°': 1, rad: 180 / Math.PI },
    { kg: 1, t: 1e3, g: 0.001, mg: 1e-6, μg: 1e-9 },
    { N: 1, kN: 1e3, mN: 0.001, μN: 1e-6 },
    { 'N·s': 1, 'kN·s': 1e3 },
    { J: 1, kJ: 1e3, MJ: 1e6, mJ: 0.001, μJ: 1e-6, 'W·h': 3600, 'kW·h': 3.6e6 },
    { eV: 1, meV: 0.001, keV: 1e3, MeV: 1e6 },
    { W: 1, kW: 1e3, MW: 1e6, mW: 0.001, μW: 1e-6 },
    { Pa: 1, kPa: 1e3, MPa: 1e6, hPa: 100 },
    { Hz: 1, kHz: 1e3, MHz: 1e6, GHz: 1e9 },
    { A: 1, mA: 0.001, μA: 1e-6 },
    { V: 1, mV: 0.001, kV: 1e3, μV: 1e-6 },
    { 'V/m': 1, 'N/C': 1, 'V/cm': 100 },
    { C: 1, mC: 0.001, μC: 1e-6, nC: 1e-9, pC: 1e-12, 'A·h': 3600, 'mA·h': 3.6 },
    { Ω: 1, kΩ: 1e3, MΩ: 1e6, mΩ: 0.001 },
    { F: 1, mF: 0.001, μF: 1e-6, nF: 1e-9, pF: 1e-12 },
    { T: 1, mT: 0.001, μT: 1e-6 },
    { Wb: 1, mWb: 0.001, μWb: 1e-6 },
    { mol: 1, mmol: 0.001, μmol: 1e-6, kmol: 1e3 },
    { 'mol/L': 1, 'mmol/L': 0.001, 'μmol/L': 1e-6, 'mol/m^3': 0.001 },
    { 'g/mol': 1, 'kg/mol': 1e3 },
    { 'kJ/mol': 1, 'J/mol': 0.001 },
    { 'g/cm^3': 1, 'kg/m^3': 0.001, 'g/mL': 1, 'g/L': 0.001 },
    { 'mol/(L·s)': 1, 'mol/(L·min)': 1 / 60, 'mmol/(L·s)': 0.001 },
  ]
  const group = groups.find((g) => Object.hasOwn(g, target) && Object.hasOwn(g, source))
  return group ? finite(value * (group[source] / group[target] / scale), !value) : NaN
}
function reportedValue(q, n) {
  if (!Number.isFinite(n) || !Number.isInteger(q.decimals) || !n) return n
  // Shift the decimal exponent before rounding, so a tie such as 1.005
  // is treated symmetrically for positive and negative values.
  const [m, e] = Math.abs(n).toExponential().split('e')
  const rounded = Math.round(Number(m + 'e' + (Number(e) + q.decimals)))
  return (Math.sign(n) * rounded) / 10 ** q.decimals
}
function grade(q, answer) {
  if (q.type === 'pick') return answer === 0
  if (q.type === 'number') {
    const a = reportedValue(q, parseNumber(answer, q.unit))
    return Number.isFinite(a) && Math.abs(a - q.ans) <= Math.abs(q.ans) * 1e-8
  }
  return q.ans.points.every((_, i) => answer.includes(i))
}
function subSkills() {
  return skills.filter((s) => s.sub === db.subject)
}
function subQuestions() {
  return subSkills().flatMap((s) => (s.transfer ? [...s.qs, s.transfer] : s.qs))
}
function stat(q) {
  return db.answers[q.key] || {}
}
function won(q) {
  return !!stat(q).independent
}
function due(q) {
  return (q.level === 4 && !stat(q).attempts && firstSeen(q.s) + 7 <= today()) || stat(q).due <= today()
}
function missed(q) {
  return stat(q).miss > 0 && !won(q)
}
function done(s) {
  return s.qs.filter(won).length
}
function complete(s) {
  return done(s) === s.qs.length
}
function mainline(s) {
  return s.ch.i < books[s.sub].length - 2 && !s.custom
}
function mastered(s) {
  return complete(s) && s.transfer && won(s.transfer) && stat(s.transfer).day >= firstSeen(s) + 7
}
function transfer(code, name, [text, ans, hint, solution]) {
  const s = chapters[code].list.find((s) => s.name === name)
  if (!s || s.transfer) throw Error('找不到唯一关联关卡 ' + code + name)
  const key = s.id + '_4'
  s.transfer = questions[key] = {
    s,
    key,
    text,
    ans,
    hint,
    solution,
    level: 4,
    type: Array.isArray(ans) ? 'pick' : typeof ans === 'number' ? 'number' : 'written',
  }
}
function firstSeen(s) {
  return Math.min(...s.qs.map((q) => stat(q).first ?? Infinity))
}

// 原有题号和关卡 ID 保持不变。学习排序是数据的视图，不重排章节数组。
const notes = Object.create(null),
  papers = [],
  fieldExamples = []
function teach(id, question, steps, example, solution, recall, check) {
  if (!bySkill[id] || notes[id]) throw Error('讲解编号重复或不存在 ' + id)
  notes[id] = { question, steps, example, solution, recall, check }
}
// The worked steps belong to the exact example shown to the reader.
// A replacement keeps the independent exercise from repeating the demonstration.
// figureAfter counts terms before the diagram on a phone. The last quiz field
// names a concept, the board or the worked example to revisit after a mistake.
function chalkLesson(id, headline, scene, figureAfter, concepts, board, steps, quiz, replacement) {
  const note = notes[id]
  if (!note || note.classroom) throw Error('课堂讲解编号重复或不存在 ' + id)
  if (replacement) {
    if (note.example !== replacement[0]) note.previousExample = note.example
    ;[note.example, note.solution] = replacement
  }
  note.classroom = { headline, scene, figureAfter, concepts, board, steps, quiz }
}
function paper(sub, year, region, url, source, rows) {
  const p = { sub, year, region, url, source, id: sub + year + '-' + region }
  p.items = rows.map(([num, points, level, tags, task, method, choice]) => ({
    p,
    num,
    points,
    level,
    ids: tags.trim().split(/\s+/),
    task,
    method,
    split: choice === '均摊',
    weight: choice === '选考' ? 0.5 : 1,
    key: p.id + '-' + num,
  }))
  papers.push(p)
}
// 只签入单题的出处不参与整卷分母计算。
function singleExample(sub, year, region, url, source, row) {
  paper(sub, year, region, url, source, [row])
  const p = papers.pop()
  p.extra = true
  fieldExamples.push(p.items[0])
}
function examStats(sub, selection = papers) {
  const sample = selection.filter((p) => p.sub === sub)
  const table = Object.create(null)
  for (const s of skills)
    if (s.sub === sub && !s.custom)
      table[s.id] = { s, total: sample.length, hits: 0, points: 0, items: [], level: 0, average: 0, score: 0 }
  for (const p of sample) {
    const visited = new Set()
    for (const item of p.items) {
      item.ids.forEach((id, i) => {
        const a = table[id]
        if (!a) throw Error(item.key + ' 考点不存在 ' + id)
        if (!visited.has(id)) a.hits++
        visited.add(id)
        if (i === 0) a.points += item.points * item.weight
        a.items.push(item)
        a.level += item.level
      })
    }
  }
  for (const a of Object.values(table)) {
    if (!a.hits) continue
    a.average = a.points / a.total
    a.level /= a.items.length
    a.score = (50 * a.hits) / a.total + 35 * Math.min(a.average / 8, 1) + (15 * (4 - a.level)) / 3
    a.items.sort((x, y) => y.p.year - x.p.year || x.level - y.level || x.num - y.num)
  }
  return Object.values(table).sort(
    (a, b) => b.score - a.score || b.points - a.points || a.s.id.localeCompare(b.s.id)
  )
}
const topicStats = Object.create(null)
function indexExams() {
  for (const sub of ['P', 'C']) {
    const data = examStats(sub)
    // 每科前 1/3 主攻，其余保留基础课，另列课本选修拓展。
    const top = new Set(
      data
        .filter((a) => a.hits && a.s.ch.book !== '选修拓展')
        .slice(0, Math.ceil(data.length / 3))
        .map((a) => a.s.id)
    )
    data.forEach((a, i) => {
      a.rank = i + 1
      topicStats[a.s.id] = a
      if (a.s.ch.book !== '选修拓展') a.s.priority = top.has(a.s.id) ? 1 : 2
    })
  }
}
function examScore(s) {
  return topicStats[s.id]?.score || 0
}
function byFocus(a, b) {
  return examScore(b) - examScore(a) || a.priority - b.priority
}
