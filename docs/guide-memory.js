'use strict'
// A lookup, an open-book attempt and a closed-book recall have different consequences.
// Only the last can lengthen a recall interval. These records never award a lesson step.
const guideLeaves = Object.values(handbook)
const guidePerPage = 9
const guidePool = (sub = ss()) => guideLeaves.filter((l) => l.sub === sub)
const guideByLesson = (id) => guideLeaves.filter((l) => l.s.id === id)
const leafLog = (l) => db.guideLog[l.id] || {}
const leafFailed = (l) => !!leafLog(l).tries && leafLog(l).pick !== l.task.key
const leafDue = (l) => Number.isSafeInteger(leafLog(l).due) && leafLog(l).due <= today()
function guidePracticeSet(sub = ss(), scope = currentScope(sub)) {
  const end = rangeEnd(sub, scope)
  return guidePool(sub).filter((l) => l.through && (oneChapter(scope) ? l.through === end : l.through <= end))
}
function guideLessonSet(id, extra = false) {
  return guideByLesson(id).filter((l) => (extra ? !l.through : !!l.through))
}
function readLeaf(leaf) {
  const log = (db.guideLog[leaf.id] ??= {})
  log.read = Date.now()
  save()
}
function readToday(log, day = today()) {
  if (!log.read) return false
  const d = new Date(log.read)
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000) === day
}
function markLeaf(leaf, pick, blind) {
  const log = (db.guideLog[leaf.id] ??= {})
  const day = today(),
    right = pick === leaf.task.key
  logStudy('guide', right, 1, leaf.sub)
  const wasWrong = leafFailed(leaf)
  const pending = leafDue(leaf)
  const advance = blind && !readToday(log, day) && (!log.tries || (pending && log.day !== day))
  const old = log.streak || 0
  const streak = !right ? 0 : advance ? Math.min(5, old + 1) : wasWrong || pending ? 0 : old
  const due = !right ? day : advance || !log.due || pending || wasWrong ? day + reviewSteps[streak] : log.due
  Object.assign(log, {
    day,
    pick,
    due,
    streak,
    tries: (log.tries || 0) + 1,
    miss: (log.miss || 0) + Number(!right),
    blind: !!blind,
  })
  return log
}
function guideSchedule() {
  const plan = new Map()
  for (const leaf of guidePool()) {
    const r = leafLog(leaf)
    if (!r.tries || !Number.isSafeInteger(r.due)) continue
    const d = Math.max(0, r.due - today())
    if (!plan.has(d)) plan.set(d, [])
    plan.get(d).push(leaf)
  }
  return plan
}
function pendingLeaves() {
  return guidePool()
    .filter(leafFailed)
    .map((leaf) => ({
      key: leaf.id,
      code: leaf.s.code,
      day: leafLog(leaf).day,
      kind: '手册自测',
      title: leaf.s.name,
      text: leaf.task.prompt,
      s: leaf.s,
      task: leaf.task,
      leaf,
    }))
}
function guideRound(pool, max = 8) {
  // Prefer unfinished recalls, then weak skills in the chosen scope. Give each
  // distinct lesson one slot before taking another unseen prompt from that lesson.
  const logs = new Map(pool.map((l) => [l, leafLog(l)]))
  const used = new Set()
  const choices = shuffle(pool)
  const now = today()
  const score = (l) => {
    const r = logs.get(l)
    if (r.due <= now) return 20000 + Math.min(100, now - r.due) * 10 + (leafFailed(l) ? 2000 : 0)
    const s = l.s,
      incorrect = s.qs.some((q) => missed(q))
    return (
      (!r.tries ? 6000 : 0) +
      (incorrect ? 250 : 0) +
      (used.has(s.id) ? 0 : 500) +
      (r.flag ? 100 : 0) +
      examScore(s) -
      (readToday(r, now) || r.day === now ? 1100 : 0)
    )
  }
  const result = []
  while (result.length < max && choices.length) {
    let best = 0,
      bestScore = -Infinity
    for (let i = 0; i < choices.length; i++) {
      const p = score(choices[i])
      if (p > bestScore) {
        bestScore = p
        best = i
      }
    }
    const l = choices.splice(best, 1)[0]
    used.add(l.s.id)
    result.push(l)
  }
  return result
}
function validHandbook(x) {
  const nat = (n, max = 1e7) => Number.isSafeInteger(n) && n >= 0 && n <= max
  const choice = (k) => Number.isInteger(k) && k >= -1 && k < 3
  const logs = x.guideLog || {}
  if (
    !Object.entries(logs).every(([id, a]) => {
      if (!handbook[id] || !a || typeof a !== 'object' || Array.isArray(a)) return false
      if ((a.flag != null && typeof a.flag !== 'boolean') || (a.read != null && !nat(a.read, 8.64e15)))
        return false
      if (a.tries == null)
        return ['pick', 'day', 'due', 'streak', 'miss', 'blind'].every((k) => a[k] === undefined)
      if (
        !nat(a.tries) ||
        !a.tries ||
        !nat(a.miss, a.tries) ||
        typeof a.blind !== 'boolean' ||
        !nat(a.day) ||
        !nat(a.streak, 5) ||
        !choice(a.pick) ||
        !nat(a.due)
      )
        return false
      return a.pick === handbook[id].task.key
        ? a.due > a.day && a.due <= a.day + 30
        : a.miss > 0 && a.due === a.day && a.streak === 0
    })
  )
    return false
  const validSet = (collection, finished) =>
    Object.entries(collection || {}).every(([sub, r]) => {
      if (
        !['P', 'C'].includes(sub) ||
        !r ||
        !Array.isArray(r.keys) ||
        !r.keys.length ||
        r.keys.length > 12 ||
        !nat(r.index, r.keys.length - 1) ||
        !r.keys.every((id) => typeof id === 'string' && handbook[id]?.sub === sub) ||
        new Set(r.keys).size !== r.keys.length ||
        !Array.isArray(r.order) ||
        r.order.length !== r.keys.length ||
        !r.order.every(
          (a) => Array.isArray(a) && a.length === 3 && a.every((k) => nat(k, 2)) && new Set(a).size === 3
        ) ||
        !Array.isArray(r.picks) ||
        r.picks.length < r.index ||
        r.picks.length > r.index + 1 ||
        !r.picks.every(choice)
      )
        return false
      if (finished) {
        if (
          !nat(r.finished) ||
          r.index + 1 !== r.keys.length ||
          r.picks.length !== r.keys.length ||
          r.scratch != null
        )
          return false
      } else if (
        r.finished != null ||
        (r.scratch != null && (typeof r.scratch !== 'object' || Array.isArray(r.scratch) || !validInk(r)))
      )
        return false
      return typeof r.title === 'string' && r.title.length <= 96 && nat(r.start, 8.64e15)
    })
  return validSet(x.recitals, false) && validSet(x.guideRecaps, true)
}
