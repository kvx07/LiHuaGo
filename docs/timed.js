'use strict'
// In a timed run there is no grading event until the whole paper is locked.
// Written work is then compared to a rubric, with the examination clock stopped.
function validDeferred(run) {
  const d = run.deferred
  if (!d) return true
  if (!['two', 'stage', 'chapter', 'daily'].includes(run.mode)) return false
  const flags = (x) =>
    x &&
    typeof x === 'object' &&
    !Array.isArray(x) &&
    Object.keys(x).every((k) => run.keys.includes(k) && typeof x[k] === 'boolean')
  return (
    flags(d.flagged) &&
    flags(d.onPaper) &&
    flags(d.assessed) &&
    (d.duration === null || (Number.isSafeInteger(d.duration) && d.duration >= 0))
  )
}
function paperState(run, key) {
  const q = questions[key],
    v = run.draft[key]
  if (q.type === 'pick') return q.ans[v] !== undefined ? 'answered' : 'blank'
  if (q.type === 'written') return String(v ?? '').trim() || run.deferred.onPaper[key] ? 'answered' : 'blank'
  if (!String(v ?? '').trim()) return 'blank'
  return Number.isFinite(parseNumber(v, q.unit)) ? 'answered' : 'invalid'
}
function paperOverview(run) {
  const rows = run.keys.map((key, i) => ({
    key,
    i,
    state: paperState(run, key),
    flagged: !!run.deferred.flagged[key],
  }))
  const count = (state) => rows.filter((r) => r.state === state).length
  const flags = rows.filter((r) => r.flagged).length
  const total = rows.length
  return { rows, answered: count('answered'), blank: count('blank'), invalid: count('invalid'), flags, total }
}
function timedNav(run, inside = false) {
  const summary = paperOverview(run)
  const full = inside || run.deferred.duration === null
  const rows = summary.rows.filter(
    ({ key }) => full || (questions[key].type === 'written' && paperState(run, key) === 'answered')
  )
  const labels = { blank: '未答', invalid: '格式待检查', answered: '已作答' }
  return `<div class="timed-steps" role="group" aria-label="${full ? '试卷' : '自评'}题目导航">${rows
    .map(({ key, i, state, flagged }) => {
      const active = i === run.index
      const caption = full
        ? labels[state] + (flagged ? '，已标记' : '')
        : run.deferred.assessed[key]
          ? '已自评'
          : '待自评'
      return btn(
        `${i + 1}${full && flagged ? '<i></i>' : ''}`,
        'paperItem:' + i,
        (full ? state : run.deferred.assessed[key] ? 'answered' : 'blank') +
          (active && !inside ? ' active' : ''),
        `aria-label="第 ${i + 1} 题，${caption}" ${active && !inside ? 'aria-current="step"' : ''}`
      )
    })
    .join('')}</div>`
}
function refreshPaper() {
  const run = currentRun(),
    bar = $('timedBar')
  if (!bar || !run?.deferred) return
  const d = run.deferred
  bar.innerHTML = timedNav(run)
  if (d.duration !== null) return
  const summary = paperOverview(run)
  $('examProgress').textContent =
    `已答 ${summary.answered} / ${summary.total}${summary.invalid ? '　格式待查 ' + summary.invalid : ''}${summary.flags ? '　标记 ' + summary.flags : ''}`
  const mark = $('flagCurrent')
  mark.setAttribute('aria-pressed', d.flagged[currentQ().key] ? 'true' : 'false')
  mark.innerHTML = icon('flag', 16) + (d.flagged[currentQ().key] ? '已标记' : '标记')
}
function freezeRun(run) {
  return run?.deferred && run.deferred.duration !== null
}
function timedSession(run, q) {
  const { index, keys, deferred: d } = run
  const review = freezeRun(run),
    key = q.key
  const last = index === keys.length - 1
  const waiting = review
    ? keys.filter(
        (k) => questions[k].type === 'written' && paperState(run, k) === 'answered' && !d.assessed[k]
      )
    : []
  const lastMark = waiting.every((k) => k === key)
  const onPaper =
    q.type === 'written' && !review
      ? `<label class="toggle on-paper"><input id="onPaper" type="checkbox" ${d.onPaper[key] ? 'checked' : ''}>这题已在纸上完成</label>`
      : ''
  const actions = review
    ? `<div class="answerbar">
   <span class="muted">剩 ${waiting.length} 题待核对</span>
   ${action(lastMark ? '确认并看结果' : '确认，核对下一题', 'scoreWritten')}</div>`
    : `<div class="answerbar timed-controls">
    <div class="actions"><button type="button" class="text" id="flagCurrent" data-act="paperFlag"></button>
     ${index ? btn('上一题', 'paperItem:' + (index - 1), 'text') : ''}
    </div>
    ${action(last ? '检查并交卷' : '下一题', 'paperNext')}</div>`
  $('app').innerHTML = `<div class="work">
   ${workHeading(run, q, true)}
   <div class="timed-head">
    <div><b>${review ? '核对纸笔题' : '整卷作答'}</b><span id="examProgress">${review ? '答题已结束，计时已停止' : ''}</span></div>
    ${!review ? btn(icon('sheet', 16) + '检查与交卷', 'paperCheck', 'text') : ''}
   </div>
   <div id="timedBar"></div>
   <article class="surface question"><div class="solve-grid">
     ${promptView(run, q)}
     <div class="answer-side">${entry(run, q)}${onPaper}${actions}</div>
   </div></article>
   <p class="paper-tip">${review ? '已锁定交卷时的答案。按自己实际写出的步骤勾选，全部核对后查看解析。' : '点题号可返回修改，橙色角标表示待检查。交卷前不显示答案。' + (run.limit ? '保存退出后仍会计时，超时可以继续。' : '')}</p></div>`
  wireAnswers(run, q)
  const checkbox = $('onPaper')
  if (checkbox)
    checkbox.onchange = () => {
      d.onPaper[key] = checkbox.checked
      save()
      refreshPaper()
    }
  refreshPaper()
  if (!review) startClock()
  showTime()
}
handlers.paperItem = (n) => {
  const run = currentRun(),
    key = run?.keys[n]
  if (!run?.deferred || !key) return
  if (freezeRun(run) && (questions[key].type !== 'written' || paperState(run, key) !== 'answered')) return
  handlers.item(n)
  if (paperState(run, key) === 'invalid') numberMessage(currentQ(), true)
}
handlers.paperFlag = () => {
  const r = currentRun(),
    k = currentQ().key
  if (freezeRun(r)) return
  r.deferred.flagged[k] = !r.deferred.flagged[k]
  save()
  refreshPaper()
}
handlers.paperNext = () => {
  const run = currentRun(),
    q = currentQ()
  if (freezeRun(run)) return
  if (paperState(run, q.key) === 'invalid') {
    numberMessage(q, true)
    $('answer').focus()
    return
  }
  if (run.index < run.keys.length - 1) handlers.paperItem(run.index + 1)
  else handlers.paperCheck()
}
handlers.paperCheck = () => {
  const run = currentRun()
  if (!run?.deferred || freezeRun(run)) return
  const { rows, invalid, blank, flags, answered, total } = paperOverview(run)
  const problems = rows.filter((r) => r.state === 'invalid')
  const check = problems[0] || rows.find((r) => r.state === 'blank') || rows.find((r) => r.flagged)
  const summary = invalid
    ? '第 ' + problems.map((r) => r.i + 1).join('、') + ' 题的数值格式有误。请先修改或清空。'
    : (blank ? `还有 ${blank} 题未答，交卷后按跳过记录。` : '已填写全部题目。') +
      (flags ? `另有 ${flags} 题带标记。` : '')
  pop(
    '检查与交卷',
    `<div class="handover">
   <div class="delivery-score"><b>${answered} / ${total}</b><span>已作答</span></div>
   ${timedNav(run, true)}
   <p>${summary}</p>
   <small>点击题号返回对应题目。交卷后答案锁定，纸笔题按得分点自评，自评不占答题时间。</small>
   <div class="actions">${check ? btn('回到第 ' + (check.i + 1) + ' 题', 'paperItem:' + check.i, 'btn') : btn('再检查一下', 'close', 'btn')}
   ${invalid ? '' : action('确认交卷', 'paperSubmit', 'check')}</div>
 </div>`
  )
}
handlers.paperSubmit = () => {
  const run = currentRun()
  if (!run?.deferred || freezeRun(run)) return
  const { rows, invalid } = paperOverview(run)
  if (invalid) return handlers.paperCheck()
  pauseTime()
  const d = run.deferred
  d.duration = Math.max(0, Math.round((Date.now() - run.start) / 1000))
  const mark = rows.filter((r) => questions[r.key].type === 'written' && r.state === 'answered')
  if (!mark.length) return finishPaper(run)
  for (const r of mark) run.revealed[r.key] = true
  run.index = mark[0].i
  save()
  render()
}
handlers.scoreWritten = () => {
  const run = currentRun(),
    q = currentQ()
  if (!freezeRun(run) || q.type !== 'written') return
  run.deferred.assessed[q.key] = true
  const next = run.keys.findIndex((k) => run.revealed[k] && !run.deferred.assessed[k])
  if (next < 0) return finishPaper(run)
  handlers.paperItem(next)
}
function finishPaper(run) {
  if (!freezeRun(run)) return
  for (const key of run.keys) {
    const q = questions[key],
      skipped = paperState(run, key) !== 'answered'
    const value = q.type === 'written' ? run.marked?.[key] || [] : run.draft[key]
    storeAnswer(run, q, skipped, value)
  }
  handlers.finish()
}
