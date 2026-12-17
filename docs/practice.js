'use strict'
const modeNames = {
  chain: '跨章串联',
  lesson: '分阶训练',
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
  if (run.mode === 'diagnostic' && run.scope) db.scope[ss()] = run.scope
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
  if (s) start(s.qs, s.custom ? 'custom' : 'lesson', s.name)
}
handlers.leave = () => {
  pauseTime()
  save()
  jump('home')
}
function pauseTime() {
  if (!activeClock) return
  const { run, key, at } = activeClock
  run.time[key] = (run.time[key] || 0) + (Date.now() - at) / 1000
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
  if (pending) pending.reason = reason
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
  return q.s.sub === 'P'
    ? physicsFig(q) || drawPhysics(q) || physicsSupplement(q)
    : chemistryFig(q) || drawChemistry(q) || chemistrySupplement(q)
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
    padButton(q) +
    star(q) +
    '</div></div><h2 class="stem">' +
    esc(q.text) +
    '</h2>' +
    figureFrame(diagram(q), '放大题图与标注') +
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
        esc(q.hint) +
        (help === 2 ? hintLesson(q.s) + principle(q.s) : '') +
        '</aside>'
      : '') +
    '<div class="answerbar"><div class="actions">' +
    (available && help < 2 ? btn(icon('bulb') + (help ? '看图解与原理' : '给个提示'), 'help', 'text') : '') +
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
function afterAnswer(run, q, out) {
  const s = q.s
  const isEnd = Object.keys(run.results).length === run.keys.length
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
    '" id="feedback" role="status"><h3>' +
    pixelArt(out.ok && !out.help ? 'badge' : 'idea', 29) +
    feedback +
    '<small>' +
    elapsed(out.time) +
    '</small></h3>' +
    (q.type === 'number' ? '<p><b>正确数值</b>　' + answerText(q) + '</p>' : '') +
    '<p>' +
    esc(q.solution) +
    '</p></section>' +
    (!out.ok ? correction(q) : '') +
    '<details class="memo" ' +
    (!out.ok || q.level === 0 ? 'open' : '') +
    '><summary>原理与适用条件' +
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
    '</div>' +
    action(isEnd ? '查看结果' : '下一题', isEnd ? 'finish' : 'next') +
    '</div>'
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
  const blind = ['two', 'diagnostic', 'chapter', 'stage'].includes(run.mode)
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
  $('feedback').scrollIntoView({ block: 'nearest' })
}
function storeAnswer(run, q, skipped, a) {
  const key = q.key
  if (run.results[key]) return
  const help = !!run.help[key],
    ok = !skipped && grade(q, a),
    time = Math.round(run.time[key] || 0)
  run.results[key] = {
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
  db.reports.unshift({
    name: r.name,
    sub: ss(),
    mode: r.mode,
    keys: r.keys,
    results: r.results,
    date: Date.now(),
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
pages.result = (id) => {
  const r = db.reports.find((v) => v.date == id && v.sub === ss())
  if (!r) {
    jump('home', true)
    return
  }
  const right = r.keys.filter((k) => r.results[k].ok && !r.results[k].help),
    weak = r.keys.filter((k) => !right.includes(k))
  const sum = r.keys.reduce((a, k) => a + r.results[k].time, 0)
  const answered = r.keys.filter((k) => !r.results[k].skip && r.results[k].time > 0 && questions[k])
  const slow = answered.sort((a, b) => r.results[b].time - r.results[a].time)[0]
  const speedNote =
    slow && answered.length > 1
      ? '<div class="formula"><small>用时最长 · 第 ' +
        (r.keys.indexOf(slow) + 1) +
        ' 题 · ' +
        elapsed(r.results[slow].time) +
        '</small><p>' +
        esc(questions[slow].s.lead) +
        '</p></div>'
      : ''
  const next = recommended().find((s) => !complete(s))
  const cta = weak.length
    ? action('重练未掌握题', 'redo:' + r.date)
    : next
      ? action('下一关', 'learn:' + next.id)
      : action('去复习', 'go:review')
  const lesson = r.mode === 'lesson'
  $('app').innerHTML =
    '<div class="work">' +
    title(
      r.name,
      weak.length ? '已将需要回顾的题目加入复习计划。' : '本组全部独立完成。下次回顾时间已更新。'
    ) +
    '<div class="surface question"><div class="resultstats"><div><strong>' +
    right.length +
    ' / ' +
    r.keys.length +
    '</strong><small>独立完成</small></div><div><strong>' +
    elapsed(r.limit ? r.duration : sum) +
    '</strong><small>' +
    (r.limit ? '用时 / 建议 ' + elapsed(r.limit) : '答题用时') +
    '</small></div><div><strong>' +
    weak.length +
    '</strong><small>待巩固</small></div></div>' +
    (r.mode === 'diagnostic'
      ? diagnosticBrief(r)
      : speedNote + '<div class="actions">' + cta + btn('回学习台', 'go:home', 'btn') + '</div>') +
    '</div>' +
    (r.weak.length
      ? '<div class="sect">' +
        cardsHeader('建议补练') +
        '<div class="surface list">' +
        r.weak
          .map((id) => bySkill[id])
          .filter(Boolean)
          .map((s, i) => skillLine(s, i, true))
          .join('') +
        '</div></div>'
      : '') +
    (lesson ? bridge(questions[r.keys[0]].s) : '') +
    '<div class="sect">' +
    cardsHeader('分题回看') +
    r.keys
      .filter((k) => questions[k])
      .map(
        (k, i) =>
          '<details class="surface recap"><summary><span>' +
          (i + 1) +
          '. ' +
          esc(lesson ? stages[questions[k].level] : questions[k].s.name) +
          '</span><small>' +
          elapsed(r.results[k].time) +
          '　' +
          (right.includes(k) ? '独立完成' : r.results[k].ok ? '有提示' : '需订正') +
          '</small>' +
          icon('down', 16) +
          '</summary><p>' +
          esc(questions[k].text) +
          '</p>' +
          figureFrame(diagram(questions[k])) +
          (r.results[k].response ? '<p class="muted">你的作答　' + esc(r.results[k].response) + '</p>' : '') +
          '<b>' +
          answerText(questions[k]) +
          '</b><p>' +
          esc(questions[k].solution) +
          '</p></details>'
      )
      .join('') +
    '</div></div>'
}
handlers.redo = (id) => {
  const r = db.reports.find((v) => v.date == id)
  start(
    r.keys
      .filter((k) => !r.results[k].ok || r.results[k].help)
      .map((k) => questions[k])
      .filter(Boolean),
    'wrong'
  )
}
