'use strict'
// Case work has its own four-part answer sheet, never touching a student's current course run.
const caseSteps = ['建模', '列式', '求解', '论证']
let liveCase = null
function blankCase(file, previous = {}) {
  return {
    rounds: previous.rounds || 0,
    completed: previous.completed ?? null,
    best: previous.best || 0,
    solo: previous.solo || 0,
    weak: previous.weak || 0,
    day: today(),
    when: Date.now(),
    mode: file.alt ? 'exam' : 'coach',
    status: 'solve',
    checked: 0,
    help: 0,
    flags: 0,
    paper: false,
    seed: Math.floor(Math.random() * 6),
    pos: 0,
    draft: {},
    marked: {},
    scratch: {},
    times: [0, 0, 0, 0],
  }
}
function validCases(cases) {
  if (cases === undefined) return true
  const map = (x) => x && typeof x === 'object' && !Array.isArray(x)
  const natural = (n) => Number.isSafeInteger(n) && n >= 0
  return (
    map(cases) &&
    Object.entries(cases).every(([id, r]) => {
      const f = caseFiles[id]
      if (
        !f ||
        !map(r) ||
        !['solve', 'mark', 'done'].includes(r.status) ||
        !['coach', 'exam'].includes(r.mode) ||
        !['checked', 'pos', 'weak', 'help', 'rounds', 'best', 'solo', 'when', 'day', 'seed', 'flags'].every(
          (k) => natural(r[k])
        ) ||
        r.pos > 3 ||
        r.seed > 5 ||
        r.best > 12 ||
        r.solo > r.best ||
        typeof r.paper !== 'boolean' ||
        [r.help, r.checked, r.flags, r.weak].some((x) => x > 15) ||
        (r.pending !== undefined &&
          (!natural(r.pending) ||
            r.pending > 7 ||
            (r.pending & r.checked) !== r.pending ||
            f.tasks.some((_, j) => r.pending & (1 << j) && caseStudyOpen(r, j)))) ||
        !Array.isArray(r.times) ||
        r.times.length !== 4 ||
        !r.times.every(natural) ||
        !map(r.draft) ||
        !map(r.marked) ||
        !map(r.scratch)
      )
        return false
      if (r.rounds ? !natural(r.completed) : r.completed !== null) return false
      if (
        (r.status === 'done') !== (r.checked === 15) ||
        (r.status === 'done' && !r.rounds) ||
        (r.status === 'mark' && (r.pos !== 3 || r.checked & 8)) ||
        (r.mode === 'exam' && (r.help || r.checked !== { solve: 0, mark: 7, done: 15 }[r.status]))
      )
        return false
      const keys = f.tasks.map((q) => q.key)
      return (
        Object.entries(r.draft).every(([k, value]) => {
          const i = keys.indexOf(k)
          if (i === 0) return [0, 1, 2].includes(value)
          return i > 0 && typeof value === 'string' && value.length <= (i === 3 ? 1600 : 64)
        }) &&
        Object.entries(r.marked).every(
          ([k, list]) =>
            k === keys[3] &&
            Array.isArray(list) &&
            new Set(list).size === list.length &&
            list.every((n) => natural(n) && n < 4)
        ) &&
        validInk({ keys, scratch: r.scratch }) &&
        Object.values(r.scratch).every((sheet) => {
          if (sheet.views === undefined) return true
          if (!map(sheet.views)) return false
          // 复用原笔迹校验，控制每个附加图层的点数、颜色和坐标范围。
          return Object.entries(sheet.views).every(
            ([layer, figure]) =>
              ['0', '1', '2', '3'].includes(layer) &&
              validInk({ keys: [layer], scratch: { [layer]: { grid: [], figure } } })
          )
        })
      )
    })
  )
}
function saveCase() {
  if (!liveCase) return
  const { file, r } = liveCase
  r.when = Date.now()
  r.day = today()
  db.cases[file.id] = r
  save()
}
function caseDrawing(part) {
  if (!liveCase) return null
  const { file, r } = liveCase,
    key = file.tasks[part ?? r.pos]?.key
  if (!key) return null
  db.cases[file.id] = r
  return (r.scratch[key] ??= { grid: [], figure: [] })
}
function casePause() {
  if (!liveCase?.at) return
  const { file, r, at } = liveCase
  r.times[r.pos] += Math.max(0, Date.now() - at)
  liveCase.at = 0
  if (db.cases[file.id] === r) save()
}
function leaveCase() {
  casePause()
  liveCase = null
}
function casePlay() {
  if (!liveCase || liveCase.at || document.hidden) return
  const r = liveCase.r
  if (r.status === 'solve' && !(r.checked & (1 << r.pos))) liveCase.at = Date.now()
}
function caseElapsed(r, withCurrent = false) {
  const live = withCurrent && liveCase?.at && r === liveCase.r ? Math.max(0, Date.now() - liveCase.at) : 0
  return elapsed((r.times.reduce((a, b) => a + b, 0) + live) / 1000)
}
function setCaseTime() {
  if (liveCase && $('caseClock')) $('caseClock').textContent = caseElapsed(liveCase.r, true)
}
setInterval(setCaseTime, 1000)
document.addEventListener('visibilitychange', () => (document.hidden ? casePause() : casePlay()))
window.addEventListener('pagehide', casePause)
window.addEventListener('pageshow', casePlay)
function caseAnswered(q, r) {
  const a = r.draft[q.key]
  if (q.type === 'pick') return a != null
  if (q.type === 'number') return Number.isFinite(parseNumber(a, q.unit))
  return r.paper || !!a?.trim()
}
function partScore(q, r) {
  if (q.type === 'written') return r.marked[q.key]?.length || 0
  return grade(q, r.draft[q.key]) ? q.marks : 0
}
function caseScore(file, r, independent = false) {
  return file.tasks.reduce(
    (n, q, j) => n + (r.checked & (1 << j) && (!independent || !(r.help & (1 << j))) ? partScore(q, r) : 0),
    0
  )
}
function caseLock(file, r, i) {
  const mask = 1 << i
  if (r.checked & mask) return
  r.checked |= mask
  // 跳问时连错题本和学习报告也暂缓记分。旧版已确认的小问已记过，不能重复累计。
  r.pending = (r.pending || 0) | mask
  for (const [j, q] of file.tasks.entries()) {
    const bit = 1 << j
    if (!(r.pending & bit) || !caseStudyOpen(r, j)) continue
    const independent = partScore(q, r) === q.marks && !(r.help & bit)
    logStudy('scenario', independent, 1, file.sub)
    if (independent) r.weak &= ~bit
    else r.weak |= bit
    r.pending &= ~bit
  }
  if (r.checked === 15) {
    r.status = 'done'
    r.rounds++
    r.completed ??= today()
    r.best = Math.max(r.best, caseScore(file, r))
    r.solo = Math.max(r.solo, caseScore(file, r, true))
  }
}
function pendingCaseChecks() {
  // The two variants diagnose the same prerequisite. Show a single fresh prompt for it.
  const entries = new Map()
  for (const [id, r] of Object.entries(db.cases)) {
    const file = caseFiles[id]
    if (!file || file.sub !== ss() || !r.weak) continue
    file.tasks.forEach(({ s }, i) => {
      if (!(r.weak & (1 << i))) return
      const key = file.code + '~task' + i
      if (entries.get(key)?.when > r.when) return
      const task = caseChecks[file.code][i]
      entries.set(key, {
        key,
        code: s.code,
        day: r.day,
        when: r.when,
        kind: '综合题 · 第 ' + (i + 1) + ' 问',
        title: links[file.i].name,
        text: task.prompt,
        s,
        task,
        i,
        caseFile: file,
      })
    })
  }
  return Array.from(entries.values())
}
function correctCaseCheck(item, k) {
  logStudy('check', item.task.key === k)
  if (item.task.key !== k) return save()
  for (const version of ['a', 'b']) {
    const r = db.cases[item.caseFile.code + version]
    if (r) r.weak &= ~(1 << item.i)
  }
  save()
}
function casePath(file) {
  return 'go:cases/' + file.sub + '/' + file.id
}
function hasCaseWork(r) {
  return (
    r &&
    (r.checked ||
      r.flags ||
      r.help ||
      r.paper ||
      Object.keys(r.draft).length ||
      Object.values(r.scratch).some(
        ({ grid, figure, views }) =>
          grid.length || figure.length || Object.values(views || {}).some((lines) => lines.length)
      ) ||
      r.status === 'mark')
  )
}
function caseProgress(file) {
  const r = db.cases[file.id]
  if (!r || !hasCaseWork(r)) return '未开始'
  if (r.status === 'done') return `本次 ${caseScore(file, r)} / 12`
  if (r.status === 'mark') return '待自评'
  return '继续第 ' + (r.pos + 1) + ' 问'
}
function recentCase() {
  const a = Object.entries(db.cases)
    .filter(([id, r]) => caseFiles[id]?.sub === ss() && r.status !== 'done' && hasCaseWork(r))
    .sort((a, b) => b[1].when - a[1].when)
  return a.length ? caseFiles[a[0][0]] : null
}
// Offer the unseen version once, three local days from the first completed scenario.
function caseSchedule() {
  const queue = new Map()
  for (const path of links) {
    if (path.sub !== ss()) continue
    const code = caseCode(path.i)
    const a = db.cases[code + 'a'],
      b = db.cases[code + 'b']
    if (!!a?.rounds === !!b?.rounds) continue
    const base = a?.rounds ? a : b
    const day = Math.max(0, (base.completed ?? base.day) + 3 - today())
    if (!queue.has(day)) queue.set(day, [])
    queue.get(day).push(caseFiles[code + (a?.rounds ? 'b' : 'a')])
  }
  return queue
}
