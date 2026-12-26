'use strict'
// The URL identifies the task. Only reference pages carry a return address
// in their history entry. Answers, marks and timers stay in the original log.
function flowTask(id, stage, spot = 0, paper) {
  if (!Object.hasOwn(islandMissions, id) || !Number.isInteger(stage) || stage < 1 || stage > 7) return null
  const s = bySkill[id]
  if (stage === 7 && !Object.hasOwn(tripPapers(s), paper)) return null
  const size =
    stage === 2
      ? 1
      : stage === 6
        ? s.qs.length + Number(!!s.transfer && firstSeen(s) + 7 <= today())
        : tripCount(s, stage)
  if (!Number.isInteger(spot) || spot < 0 || spot >= size) return null
  return { kind: 'quest', id, stage, spot, paper: stage === 7 ? paper : undefined }
}
function flowFromURL(id, step, part, key) {
  if (!/^[1-7]$/.test(step)) return null
  try {
    return flowTask(id, +step, part == null ? 0 : Number(part) - 1, key && decodeURIComponent(key))
  } catch {
    return null
  }
}
function flowOrigin() {
  if (route === 'lesson' && args[1] === 'quest' && (args[2] === '2' || !history.state?.learning)) {
    const explicit = flowFromURL(args[0], ...args.slice(2))
    if (explicit) return explicit
  }
  const from = history.state?.learning
  if (!from || typeof from.id !== 'string' || !Object.hasOwn(bySkill, from.id)) return null
  if (from.kind === 'quest') return flowTask(from.id, from.stage, from.spot, from.paper)
  if (from.kind === 'lesson' && notes[from.id]) return { kind: 'lesson', id: from.id }
  if (from.kind === 'run') {
    const r = db.runs[bySkill[from.id].sub]
    if (r && r.start === from.start && questions[from.key]?.s.id === from.id && r.keys.includes(from.key))
      return from
  }
  return null
}
function flowTaskPath(from) {
  return tripRoute(bySkill[from.id], from.stage, from.stage === 2 ? undefined : from.spot, from.paper)
}
function flowReturn(from = flowOrigin()) {
  if (!from) return null
  if (from.kind === 'lesson') return { act: 'go:lesson/' + from.id, label: '返回讲解' }
  if (from.kind === 'run') return { act: 'backToRun', label: '返回本题' }
  return { act: 'go:' + flowTaskPath(from), label: from.stage === 2 ? '返回操作' : '返回本题' }
}
handlers.backToRun = () => {
  const from = flowOrigin()
  if (from?.kind !== 'run') return jump('home')
  db.subject = bySkill[from.id].sub
  const r = currentRun()
  r.index = r.keys.indexOf(from.key)
  save()
  jump('run')
}
// A lesson opened from a reference keeps a short breadcrumb. Store only
// validated catalogue keys, never a copy of a lab report or an answer.
function materialSource() {
  if (route === 'lab' && args[0] === 'experiment') return { kind: 'lab', key: Number(args[1]) }
  if (route === 'handbook') return { kind: 'leaf', key: args[1], filter: args[2] }
  if (route === 'item' && readingOriginal)
    return { kind: 'item', key: readingOriginal.key, method: !$('methodCard')?.hidden }
}
function lessonMaterial(id, source = history.state?.material) {
  if (!source) return null
  const { kind, key, filter } = source
  if (kind === 'lab' && Number.isInteger(key) && labTopics[key]?.includes(id))
    return { label: '返回实验', path: 'lab/experiment/' + key }
  if (kind === 'leaf' && handbook[key]?.s?.id === id) {
    const query = typeof filter === 'string' && !filter.includes('/') && filter.length < 2048 ? filter : ''
    return { label: '返回手册', path: guideUrl(handbook[key].sub, key, query) }
  }
  if (kind === 'item' && pastItems[key]?.ids?.includes(id))
    return { label: '返回原题', path: itemAct(pastItems[key]).slice(3), method: source.method === true }
  return null
}
handlers.backToMaterial = () => {
  const back = lessonMaterial(args[0])
  if (!back) return jump('course')
  jump(back.path)
  if (back.method && route === 'item') readingOriginal?.reopen?.()
}
function flowHistory(destination) {
  const [page, id, step] = destination.split('/')
  // Starting another lesson from a graded result is a new session. Treating
  // it as a lookup would send its practice button back to the old question.
  // Keep the original breadcrumb for in-question references and repairs.
  if (page === 'lesson' && route === 'quest' && args[1] === '6' && id !== args[0]) {
    const row = flowRow()
    if (row?.result === 'correct' && !row.help) return null
  }
  // Continue the exact remote page the learner explicitly opened. A link
  // from any other screen, or to a different paper, stays opt-in.
  if (
    page === 'sheet' &&
    route === 'item' &&
    readingOriginal &&
    destination === sheetUrl('one-' + readingOriginal.key) &&
    (readingOriginal.photos || readingOriginal.online)
  )
    return { sourceOpen: readingOriginal.key }
  const reading = ['lesson', 'item', 'lab', 'handbook', 'pairs'].includes(page)
  const coaching = page === 'quest' && /^[1-5]$/.test(step)
  // Return to the same report only when a reference leads back to the
  // exact exercise being repaired. Ordinary navigation drops the link.
  const repair = history.state?.repair
  if (!reading && !coaching) {
    const previous = repair && page === 'quest' && step === '6' && flowOrigin()
    return previous?.kind === 'quest' && flowTaskPath(previous) === destination ? { repair } : null
  }
  let from = flowOrigin()
  if (route === 'quest' && !from) from = flowFromURL(...args)
  if (route === 'run') {
    const r = currentRun(),
      key = r?.keys[r.index]
    if (key && !r.deferred) from = { kind: 'run', id: questions[key].s.id, start: r.start, key }
  }
  if (coaching && from?.stage === 2 && step === '2' && from.id === id) {
    // The bench has a state of its own. Restore it before returning from
    // the bench to a numerical problem opened two pages earlier.
    const prior = history.state?.learning
    if (prior?.kind === 'quest') from = flowTask(prior.id, prior.stage, prior.spot, prior.paper)
  }
  if (coaching && !(from?.kind === 'quest' && from.id === id && from.stage >= 6)) return null
  if (route === 'lesson' && !from && page !== 'lesson' && notes[args[0]]) {
    if (lessonMaterial(args[0])?.path === destination) return null
    from = { kind: 'lesson', id: args[0] }
  }
  if (from?.kind === 'lesson') {
    const material = history.state?.material
    if (page === 'lesson' && id === from.id) return material ? { material } : null
    return { learning: from, material }
  }
  if (!from && page === 'lesson') {
    const material = materialSource()
    if (material && lessonMaterial(id, material)) return { material }
  }
  if (!from) return null
  return repair && from.stage === 6 ? { learning: from, repair } : { learning: from }
}
// Reading the exam stem is allowed. Opening an explanation, hint or
// derivation counts as help only on the still ungraded attempt.
function flowHelp(from = flowOrigin()) {
  if (!from || from.kind === 'lesson') return
  if (from.kind === 'run') {
    const r = db.runs[bySkill[from.id].sub]
    if (!r.results[from.key] && !r.help[from.key] && !r.deferred) {
      r.help[from.key] = 1
      save()
    }
    return
  }
  if (from.stage < 5) return
  const row = tripTask(bySkill[from.id], from.stage, from.spot, from.paper)
  if (!row || row.result || row.reference) return
  row.reference = row.help = true
  save()
}
function flowAttach() {
  const from = flowOrigin()
  if (!from) return
  if (
    route === 'lesson' ||
    (route === 'handbook' && handbook[args[1]]) ||
    (route === 'quest' && ['3', '4', '5'].includes(args[1]))
  )
    flowHelp(from)
  if (route === 'lesson' && from.kind !== 'lesson') return
  const back = flowReturn(from)
  const s = bySkill[from.id]
  const detail =
    from.kind === 'quest'
      ? ' · ' +
        tripSteps[from.stage] +
        (from.stage === 7
          ? from.spot
            ? ' · 变式'
            : ' · 关键一步'
          : from.stage === 2
            ? ''
            : ' · 第 ' + (from.spot + 1) + ' 题')
      : ''
  $('app').insertAdjacentHTML(
    'afterbegin',
    `<div class="study-return">${btn(icon('back', 16) + back.label, back.act, 'text')}<span>${esc(s.name + detail)}</span></div>`
  )
}
function flowHasDraft(row) {
  return (
    row?.result === 'grading' ||
    !!(
      row &&
      !row.result &&
      (String(row.value ?? '').trim() ||
        row.help ||
        row.hints ||
        row.excluded?.length ||
        row.pad?.grid.length ||
        row.pad?.figure.length)
    )
  )
}
function flowResume(s) {
  const v = tripSaved(s)
  if (!v) return null
  for (const stage of new Set([v.stage, 6, 7, 5, 4, 3, 1])) {
    if (!stage || stage === 2) continue
    const paper = stage === 7 ? v.paper?.key : undefined
    const at = stage === v.stage ? v.spot : v.spots?.[stage]
    const size =
      stage === 6 ? s.qs.length + Number(!!s.transfer && firstSeen(s) + 7 <= today()) : tripCount(s, stage)
    for (const i of new Set([at, ...Array.from({ length: size }, (_, j) => j)])) {
      if (Number.isInteger(i) && i < size && flowHasDraft(tripTask(s, stage, i, paper)))
        return flowTask(s.id, stage, i, paper)
    }
  }
  return null
}
function flowRow() {
  if (route !== 'quest') return
  const from = flowFromURL(...args)
  if (from) return tripTask(bySkill[from.id], from.stage, from.spot, from.paper)
}
function flowPadButton() {
  const pad = flowRow()?.pad
  return btn(
    icon('pen', 16) + (pad?.grid.length || pad?.figure.length ? '查看草稿' : '草稿纸'),
    'scratch',
    'text pad-open'
  )
}
// The same per-item estimate powers the range preview, the desk and the
// proposed short set. Use recent unassisted work, with a cold-start estimate.
const studyBudgets = [0, 5, 10, 15, 20, 30, 60]
function studyBudget(sub = ss()) {
  const plan = db.direction[sub]?.plan
  if (plan)
    return plan.day === today() && plan.scope === currentScope(sub) && studyBudgets.includes(plan.minutes)
      ? plan.minutes
      : 0
  // Pre-plan backups only carried the time setting on the traveller.
  if (!Object.keys(db.direction).length && studyBudgets.includes(db.traveler.minutes))
    return db.traveler.minutes
  return 0
}
function questionMinutes(q) {
  const base = q.type === 'written' ? 5 : q.type === 'number' || q.level > 1 ? 2 : 1
  const durations = []
  for (const [key, , solo, sec] of db.history) {
    const other = questions[key]
    if (solo && other?.type === q.type && other.s.sub === q.s.sub && sec >= 12 && sec <= 900)
      durations.push(sec)
    if (durations.length >= 9) break
  }
  if (durations.length < 3) return base
  const middle = durations.sort((a, b) => a - b)[Math.floor(durations.length / 2)]
  return Math.max(1, Math.min(base * 2, Math.ceil(middle / 60)))
}
// A new lesson and an unfinished attempt require different first actions.
function needsClass(s, phase) {
  return (
    ['school', 'preview', 'round1'].includes(phase || goalPhase(s.sub)) &&
    !!notes[s.id]?.classroom &&
    !placementReady(s) &&
    !tripSaved(s)?.stage &&
    !s.qs.some((q) => stat(q).attempts)
  )
}
function nextStudy(tip, minutes = studyBudget()) {
  const s = tip.s
  if (tip.optional) {
    const q = s.qs.find((q) => !won(q))
    if (q)
      return {
        label: '选练第 ' + (q.level + 1) + ' 题',
        act: tripWhere(s, 6, q.level),
        time: questionMinutes(q),
      }
  }
  if (tip.rebuild && handsModule(s)) return { label: '动手补这一步', act: 'hands:' + s.id, time: 3 }
  if (tip.target) {
    if (tip.tier === 3 && stat(tip.target).mode === 'diagnostic' && !won(tip.target))
      return {
        label: '拆解诊断题',
        act: 'questionSteps:' + tip.target.key + ':review',
        time: 1 + questionMinutes(tip.target),
      }
    const label = tip.transfer
      ? '做迁移题'
      : tip.review
        ? '到期回顾'
        : tip.tier === 3
          ? '重做诊断题'
          : '独立重做'
    return { label, act: 'retry:' + tip.target.key, time: questionMinutes(tip.target) }
  }
  if (tip.group) return { label: '辨清条件', act: 'targetCheck:' + s.id, time: 2 }
  if (tip.test)
    return { label: '回到真题', act: itemAct(tip.test), time: Math.ceil(tip.test.points / 2) || 3 }
  if (tip.recall) return { label: '回忆原理', act: 'go:lesson/' + s.id + '/recall', time: 2 }
  if (placementReady(s) && !tripDone(s, 7) && !flowResume(s))
    return { label: '真题挑战', act: tripWhere(s, 7), time: 3 }
  if (!islandMissions[s.id])
    return { label: '开始练习', act: 'learn:' + s.id, time: questionMinutes(s.qs[0]) }
  if (tip.foundation && !done(s) && !tip.needs) {
    const gap = coreGap(tip.foundation)
    if (gap) return { label: '先补基础题', act: 'retry:' + gap.key, time: questionMinutes(gap) }
  }
  if (needsClass(s, tip.phase)) return { label: '开始学习', act: 'go:lesson/' + s.id, time: 4 }
  if (
    !tip.finished &&
    (tip.short || minutes === 5) &&
    !tip.needs &&
    !flowResume(s) &&
    evidence(s)?.decision?.day !== today()
  )
    return { label: '先判第一步', act: 'workDecision:' + s.id, time: 1 }
  if (!tip.finished && !flowResume(s) && ['round2', 'term', 'final'].includes(tip.phase) && tip.own)
    return { label: '独立试做', act: 'retry:' + tip.own.key, time: questionMinutes(tip.own) }
  const stage = tripNext(s)
  const question = s.qs.find((q) => !won(q)) || s.qs[0]
  const time = [0, 1, 3, 2, 2, 3, questionMinutes(question), 3][stage]
  const label = ['', '观察现场', '动手验证', '找规律', '推导原理', '跟做例题', '独立训练', '真题挑战'][stage]
  return { label: stage === 1 && minutes === 5 ? '先做一问' : label, act: 'go:' + tripRoute(s, stage), time }
}
function studyOffer(tip, minutes = studyBudget()) {
  const step = nextStudy(tip, minutes)
  return `${step.label}约 ${step.time} 分钟`
}
// A single-topic retry must not displace a different, unfinished paper.
function repeatQuestion(q) {
  if (!q) return
  const s = q.s
  if (!islandMissions[s.id]) return start([q], 'wrong')
  if (q === s.transfer && firstSeen(s) + 7 > today()) return handlers.learn(s.id)
  const r = currentRun()
  if (
    r &&
    r.keys.includes(q.key) &&
    !r.results[q.key] &&
    !r.deferred &&
    ['wrong', 'lesson'].includes(r.mode)
  ) {
    r.index = r.keys.indexOf(q.key)
    save()
    return handlers.resume()
  }
  const row = tripTask(s, 6, q.level)
  if (row?.result && row.result !== 'grading') delete tripState(s).tasks[tripQuestionKey(6, q.level)]
  jump(tripRoute(s, 6, q.level))
}
