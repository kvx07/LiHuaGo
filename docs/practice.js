'use strict'
const modeNames = {
  daily: '今日短练',
  chain: '跨章串联',
  lesson: '分阶训练',
  mission: '独立闯关',
  diagnostic: '入岛诊断',
  chapter: '章节测试',
  stage: '阶段复习',
  one: '一轮复习',
  two: '二轮复习',
  wrong: '错题订正',
  due: '到期回顾',
  favorite: '收藏训练',
  custom: '教师练习',
}
const errTypes = ['审题遗漏', '知识遗忘', '选错方法', '条件判断', '计算或单位', '表达不全']
let pendingStart = null,
  activeClock = null
const elapsed = (n) => Math.floor(n / 60) + ':' + String(Math.floor(n % 60)).padStart(2, '0')
function start(qs, mode, name, limit = 0, scope = null, delayed = mode === 'two') {
  if (!qs.length) {
    toast('当前范围没有题目，请换一个范围。')
    return
  }
  const keys = [...new Set(qs.map((q) => q.key))]
  const run = currentRun()
  if (
    run?.mode === mode &&
    (mode !== 'diagnostic' || run.scope === scope) &&
    !!run.deferred === !!delayed &&
    (run.limit || 0) === limit &&
    JSON.stringify(run.keys) === JSON.stringify(keys)
  ) {
    jump('run')
    return
  }
  pendingStart = { keys, mode, name: name || modeNames[mode], limit, scope }
  if (delayed) pendingStart.deferred = { flagged: {}, onPaper: {}, assessed: {}, duration: null }
  if (run) {
    pop(
      '还有一组训练未完成',
      '<p>正在进行「' +
        esc(run.name) +
        '」。开始新训练将替换本组进度，已提交的答题记录会保留。</p><div class="actions">' +
        action('继续上一组', 'resume') +
        btn('开始新训练', 'replace', 'btn') +
        '</div>'
    )
  } else handlers.replace()
}
handlers.replace = () => {
  if (!pendingStart) return
  const run = (db.runs[ss()] = {
    ...pendingStart,
    index: 0,
    results: {},
    help: {},
    draft: {},
    order: {},
    time: {},
    revealed: {},
    start: Date.now(),
  })
  pendingStart = null
  if (run.mode === 'diagnostic' && run.scope) {
    db.scope[ss()] = run.scope
    courseState.sub = null
  }
  run.keys.forEach((k) => {
    const q = questions[k]
    if (q.type === 'pick') run.order[k] = shuffle(q.ans.map((a, i) => i))
  })
  if (run.mode === 'lesson') db.last[ss()] = questions[run.keys[0]].s.id
  save()
  jump('run')
}
handlers.resume = () => jump('run')
handlers.learn = (id) => {
  const s = bySkill[id]
  if (!s) return
  if (!islandMissions[s.id]) return start(s.qs, s.custom ? 'custom' : 'lesson', s.name)
  const existing = currentRun()
  if (existing?.mode === 'lesson' && existing.keys.includes(s.qs[0].key)) return handlers.resume()
  const from = flowOrigin()
  jump(from?.kind === 'quest' && from.id === id && from.stage === 6 ? flowTaskPath(from) : tripRoute(s, 6))
}
handlers.leave = () => {
  pauseTime()
  save()
  jump('home')
}
function pauseTime() {
  if (!activeClock) return
  const { run, key, at } = activeClock
  run.touched = Date.now()
  run.time[key] = (run.time[key] || 0) + Math.max(0, run.touched - at) / 1000
  activeClock = null
}
function startClock() {
  const run = currentRun()
  if (!run || route !== 'run' || document.hidden || freezeRun(run)) return
  const key = run.keys[run.index]
  if (!run.results[key] && !activeClock) activeClock = { run, key, at: Date.now() }
}
function showTime() {
  const run = currentRun(),
    clock = $('clock')
  if (!clock || !run) return
  const key = run.keys[run.index],
    sec = (run.time[key] || 0) + (activeClock ? (Date.now() - activeClock.at) / 1000 : 0)
  if (freezeRun(run)) {
    clock.textContent = '用时 ' + elapsed(run.deferred.duration)
    return
  }
  let text = elapsed(sec)
  if (run.limit) {
    const total = Math.floor((Date.now() - run.start) / 1000)
    text = total > run.limit ? '超时 ' + elapsed(total - run.limit) : '剩余 ' + elapsed(run.limit - total)
  }
  clock.textContent = text
}
setInterval(showTime, 500)
window.addEventListener('pagehide', () => {
  if (route === 'run') {
    pauseTime()
    save()
  }
})
window.addEventListener('pageshow', startClock)
document.addEventListener('visibilitychange', () => {
  if (route !== 'run') return
  if (document.hidden) {
    pauseTime()
    save()
  } else startClock()
})
function currentQ() {
  const run = currentRun()
  return questions[run.keys[run.index]]
}
function correction(q) {
  return (
    '<div class="reason"><p>记录这次卡住的原因</p><div class="actions">' +
    errTypes
      .map((t, i) =>
        btn(
          t,
          'error:' + q.key + ':' + i,
          stat(q).error === t ? 'selected' : '',
          'aria-pressed="' + (stat(q).error === t) + '"'
        )
      )
      .join('') +
    '</div></div>'
  )
}
handlers.error = (key, i, el) => {
  const reason = stat(questions[key]).error === errTypes[i] ? '' : errTypes[i]
  db.answers[key].error = reason
  const pending = currentRun()?.results[key]
  if (pending && pending.attempt === stat(questions[key]).attempts) pending.reason = reason
  save()
  el.closest('.reason').outerHTML = correction(questions[key])
  if (route === 'errors') updateNotebookReason(questions[key])
}
function answerText(q) {
  if (q.type === 'pick') return esc(q.ans[0])
  if (q.type === 'written')
    return '<ol>' + q.ans.points.map((p) => '<li>' + esc(p) + '</li>').join('') + '</ol>'
  return esc(q.ans) + (q.unit ? ' ' + esc(q.unit) : '')
}
function diagram(q) {
  const raw = q.s.custom ? '' : workedScenes[q.key]?.plate() || ''
  return raw && typeof pixelFigures !== 'undefined' ? pixelFigures.transform(raw) : raw
}
function label(q) {
  return { pick: '单项选择', number: '数值填空', written: '纸笔作答' }[q.type]
}
function journeySteps(run) {
  const lesson = run.mode === 'lesson'
  return (
    '<div class="steps ' +
    (lesson ? 'ladder' : '') +
    '" role="group" aria-label="题目导航">' +
    run.keys
      .map((k, j) => {
        const completed = run.results[k],
          active = j === run.index
        const result = completed ? (completed.ok && !completed.help ? 'pass' : 'retry') : ''
        const label =
          '第 ' +
          (j + 1) +
          ' 题' +
          (lesson ? '，' + stages[j] : '') +
          (result === 'pass' ? '，独立完成' : result ? '，待补练' : '，未作答')
        const picture =
          result === 'pass'
            ? icon('check', 16)
            : result === 'retry'
              ? icon('repeat', 15)
              : lesson && active
                ? pixelArt('player', 30)
                : j + 1
        return btn(
          '<span>' + picture + '</span>' + (lesson ? stages[j] : ''),
          'item:' + j,
          (active ? 'active ' : '') + result,
          'aria-label="' + label + '"' + (active ? ' aria-current="step"' : '')
        )
      })
      .join('') +
    '</div>'
  )
}
function workHeading(run, q, blind) {
  const s = q.s,
    lesson = run.mode === 'lesson'
  const topic = lesson ? s.ch.title : blind ? '独立作答' : s.name
  return (
    '<div class="worktop"><div class="work-title">' +
    pixelArt(blind ? (run.mode === 'diagnostic' ? 'compass' : 'pencil') : s.code, 48) +
    '<div><small>' +
    subjects[ss()] +
    '　/　' +
    esc(topic) +
    '</small><h1>' +
    esc(run.name) +
    '</h1></div></div>' +
    '<div class="timer">' +
    icon('time', 17) +
    '<span id="clock"></span></div></div>'
  )
}
function promptView(run, q) {
  const index = run.index
  return (
    '<div class="prompt-side"><div class="between flex"><div class="eyebrow">' +
    String(index + 1).padStart(2, '0') +
    ' / ' +
    run.keys.length +
    '　' +
    label(q) +
    '</div>' +
    '<div class="flex marking">' +
    questionKitButton() +
    padButton(q) +
    star(q) +
    '</div></div><h2 class="stem">' +
    esc(q.text) +
    '</h2>' +
    solvedGraphic(q, !run.deferred && !!run.results[q.key]) +
    '</div>'
  )
}
function readyToSubmit(run, q, blind) {
  const key = q.key,
    view = run.revealed[key],
    help = run.help[key] || 0
  const available = !blind && !view
  return (
    (help
      ? '<aside class="help"><b>第一步</b>　' +
        esc(learningHints(q)[0]) +
        (help === 2
          ? (learningHints(q)[1] && modelCoaches[q.s.id]
              ? '<p><b>接着想</b>　' + esc(learningHints(q)[1]) + '</p>'
              : '') +
            hintLesson(q.s) +
            '<details class="solution"><summary>适用条件与易错点' +
            icon('down', 16) +
            '</summary>' +
            principle(q.s) +
            '</details>' +
            (q.s.custom ? '' : btn(icon('book', 16) + '回看这节课', 'go:lesson/' + q.s.id, 'text'))
          : '') +
        '</aside>'
      : '') +
    '<div class="answerbar"><div class="actions">' +
    (available && help < 2
      ? btn(icon('bulb') + (help ? '再给一步与图解' : '给个提示'), 'help', 'text')
      : '') +
    (!view ? btn('暂时不会', 'skip', 'text muted') : '') +
    '</div>' +
    action(q.type === 'written' ? (view ? '确认自评' : '核对步骤') : '提交答案', 'submit') +
    '</div>' +
    (available && !help
      ? '<small class="hintnote">使用提示后，本题会安排独立复测。</small>'
      : run.mode === 'diagnostic'
        ? '<small class="hintnote">跳过的题会进入补练，先按自己的思路作答。</small>'
        : '')
  )
}
// Keep the action and a single, relevant observation together on a small
// screen. The full solution and error breakdown stay in the same question.
function diagnosticFeedback(run, q, out, isEnd) {
  const clue = !out.ok && !out.skip && repairView(q, out)?.rows.find((r) => r.focus)?.text
  const note = out.ok ? q.solution : clue || learningHints(q)[0]
  const next = action(isEnd ? '查看结果' : '下一题', isEnd ? 'finish' : 'next')
  const guide = workedScenes[q.key]
    ? btn(icon('layers', 16) + '分步看图', 'questionSteps:' + q.key + ':run', 'text')
    : ''
  return `<section id="feedback" class="feedback diagnostic-answer${out.ok ? '' : ' retry'}" tabindex="-1" role="status">
    <h3>${pixelArt(out.ok ? 'badge' : 'idea', 25)}${out.ok ? '独立完成' : out.skip ? '已跳过' : '再想一步'}<small>${esc(partName(q))}</small></h3>
    ${!out.ok ? '<p><b>参考答案</b>　' + answerText(q) + '</p>' : ''}
    <p>${esc(note)}</p>
    <div class="actions feedback-actions">${next}${guide}</div>
  </section>
  <details class="memo diagnostic-review"><summary>查看解法与易错点${icon('down', 16)}</summary>
    ${!out.ok ? '<p>' + esc(q.solution) + '</p>' : ''}
    ${correctionGuide(q, out)}${!out.ok ? correction(q) : ''}
    <details class="solution"><summary>原理与适用条件${icon('down', 16)}</summary>${principle(q.s)}${hintLesson(q.s)}</details>
    <div class="actions">${journalButton(q.key)}${btn(icon('book', 16) + '讲解与真题', 'go:lesson/' + q.s.id, 'text')}</div>
  </details>`
}
function afterAnswer(run, q, out) {
  const s = q.s
  const isEnd = Object.keys(run.results).length === run.keys.length
  if (run.mode === 'diagnostic') return diagnosticFeedback(run, q, out, isEnd)
  const [why, alternatives] = correctionParts(q, out)
  const feedback = out.ok
    ? out.help
      ? '在提示下完成'
      : '独立完成'
    : out.skip
      ? '已跳过，来看看思路'
      : '需要再练一次'
  return (
    '<section class="feedback ' +
    (!out.ok ? 'retry' : out.help ? 'assisted' : '') +
    '" id="feedback" tabindex="-1" role="status"><h3>' +
    pixelArt(out.ok && !out.help ? 'badge' : 'idea', 29) +
    feedback +
    '<small>' +
    elapsed(out.time) +
    '</small></h3>' +
    (q.type === 'number' ? '<p><b>正确数值</b>　' + answerText(q) + '</p>' : '') +
    '<p>' +
    esc(q.solution) +
    '</p>' +
    why +
    '<div class="actions feedback-actions">' +
    action(isEnd ? '查看结果' : '下一题', isEnd ? 'finish' : 'next') +
    (workedScenes[q.key] ? btn(icon('layers', 16) + '分步看图', 'showWork', 'text see-work') : '') +
    '</div></section>' +
    alternatives +
    (!out.ok ? correction(q) : '') +
    '<details class="memo"><summary>原理与适用条件' +
    icon('down') +
    '</summary>' +
    principle(s) +
    (s.custom
      ? ''
      : '<details class="solution"><summary>' +
        icon('book', 16) +
        '展开知识图解' +
        icon('down', 15) +
        '</summary>' +
        hintLesson(s) +
        '</details>') +
    '</details><div class="answerbar"><div class="actions">' +
    journalButton(q.key) +
    (s.custom ? '' : btn(icon('book', 16) + '讲解与真题', 'go:lesson/' + s.id, 'text')) +
    (labFor(s) ? btn(icon('flask') + '去实验室', 'go:lab/' + labFor(s), 'text') : '') +
    '</div></div>'
  )
}
pages.run = () => {
  const run = currentRun()
  if (!run || run.keys.some((k) => !questions[k])) {
    delete db.runs[ss()]
    jump('home', true)
    return
  }
  const q = currentQ(),
    out = run.results[q.key]
  if (run.deferred) return timedSession(run, q)
  const blind = ['two', 'diagnostic', 'chapter', 'stage', 'daily'].includes(run.mode)
  const keyboard =
    q.type === 'pick' && !out
      ? '<div class="keys-tip"><kbd>A</kbd> – <kbd>' +
        'ABCD'[q.ans.length - 1] +
        '</kbd> 选答　 <kbd>Shift</kbd> + 字母排除　 <kbd>Enter</kbd> 提交</div>'
      : ''
  $('app').innerHTML =
    '<div class="work">' +
    workHeading(run, q, blind && !out) +
    journeySteps(run) +
    '<article class="surface question"><div class="solve-grid">' +
    promptView(run, q) +
    '<div class="answer-side">' +
    entry(run, q, out) +
    (!out ? readyToSubmit(run, q, blind) : '') +
    '</div></div>' +
    (out ? afterAnswer(run, q, out) : '') +
    '</article>' +
    keyboard +
    '</div>'
  wireAnswers(run, q)
  startClock()
  showTime()
}
handlers.item = (i) => {
  pauseTime()
  currentRun().index = +i
  save()
  render()
}
handlers.next = () => {
  const run = currentRun()
  let i = run.index
  for (let n = 0; n < run.keys.length; n++) {
    i = (i + 1) % run.keys.length
    if (!run.results[run.keys[i]]) return handlers.item(i)
  }
  handlers.finish()
}
handlers.help = () => {
  const r = currentRun(),
    k = currentQ().key
  r.help[k] = (r.help[k] || 0) + 1
  save()
  render(false)
  document.querySelector('.help').scrollIntoView({ block: 'nearest' })
}
handlers.skip = () => submit(true)
handlers.submit = () => submit(false)
function submit(skipped) {
  const run = currentRun(),
    q = currentQ(),
    key = q.key
  if (run.results[key]) return
  if (run.deferred) return handlers.paperNext()
  let a = run.draft[key]
  if (!skipped) {
    if (q.type === 'pick' && a == null) {
      toast('请先选择一个答案')
      return
    }
    if (q.type === 'number' && !numberMessage(q, true)) {
      $('answer').focus()
      return
    }
    if (q.type === 'written') {
      if (!run.revealed[key]) {
        run.revealed[key] = true
        save()
        render(false)
        document.querySelector('.rubric').scrollIntoView({ block: 'nearest' })
        return
      }
      a = Array.from(document.querySelectorAll('[name=point]:checked'), (e) => +e.value)
    }
  }
  pauseTime()
  storeAnswer(run, q, skipped, a)
  save()
  render(false)
  const panel = $('feedback')
  islandMath.typeset(panel)
  panel.focus({ preventScroll: true })
  panel.scrollIntoView({ block: 'center' })
  const actions = panel.querySelector('.feedback-actions')
  if (actions.getBoundingClientRect().bottom > innerHeight) actions.scrollIntoView({ block: 'end' })
}
function storeAnswer(run, q, skipped, a) {
  const key = q.key
  if (run.results[key]) return
  const help = !!run.help[key],
    ok = !skipped && grade(q, a),
    time = Math.round(run.time[key] || 0)
  run.results[key] = {
    attempt: (stat(q).attempts || 0) + 1,
    ok,
    help,
    time,
    points: q.type === 'written' && !skipped ? a : [],
    skip: skipped,
    response: skipped ? '' : String(q.type === 'pick' ? q.ans[a] : run.draft[key] || '').slice(0, 1600),
  }
  record(q, ok, help, time, run.mode, run.results[key])
}
handlers.finish = () => {
  const r = currentRun()
  if (Object.keys(r.results).length !== r.keys.length) return
  const weak = [
    ...new Set(r.keys.filter((k) => !r.results[k].ok || r.results[k].help).map((k) => questions[k].s.id)),
  ]
  if (r.mode === 'diagnostic') {
    db.focus ??= {}
    db.focus[ss()] = weak
  }
  let date = Date.now()
  while (db.reports.some((report) => report.date === date)) date++
  db.reports.unshift({
    name: r.name,
    sub: ss(),
    mode: r.mode,
    keys: r.keys,
    results: r.results,
    date,
    order: r.order,
    weak,
    limit: r.limit,
    scope: r.scope,
    duration: r.deferred?.duration ?? Math.round((Date.now() - r.start) / 1000),
    flags: r.deferred ? Object.keys(r.deferred.flagged).filter((k) => r.deferred.flagged[k]) : [],
    delayed: !!r.deferred,
  })
  db.reports = db.reports.slice(0, 50)
  delete db.runs[ss()]
  save()
  jump('result/' + db.reports[0].date, true)
}
handlers.redo = (id) => {
  const r = db.reports.find((v) => v.date == id)
  if (!r) return
  const keys = supportsReportRepair(r) ? reportGaps(r) : r.keys.filter((k) => !reportGood(r.results[k]))
  start(keys.map((k) => questions[k]).filter(Boolean), 'wrong')
}
function correctionGuide(q, out) {
  return correctionParts(q, out).join('')
}
function correctionParts(q, out) {
  const guide = repairView(q, out)
  if (!guide) return ['', '']
  const [first, ...rest] = guide.rows.filter((row) => row.focus)
  const other = [...rest, ...guide.rows.filter((row) => !row.focus)]
  const header = first
    ? `<div class="answer-guidance"><b>${esc(guide.match)}${q.type === 'written' ? ' · ' + esc(first.label) : ''}</b><p>${esc(first.text)}</p></div>`
    : ''
  if (!other.length) return [header, '']
  const title = q.type === 'pick' && first ? '看看其他干扰项' : guide.title
  return [
    header,
    `<details class="other-errors"><summary>${icon('search', 15)}${esc(title)}${icon('down', 14)}</summary>
     <dl>${other.map((row) => `<div class="${row.focus ? 'missed' : ''}"><dt>${esc(row.label)}${row.focus ? ' · 需补充' : ''}</dt><dd>${esc(row.text)}</dd></div>`).join('')}</dl>
   </details>`,
  ]
}
