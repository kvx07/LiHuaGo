'use strict'
// A statement of confidence is evidence about recall only. It never awards a scored exercise.
const recallItems = () => Object.values(pastItems)
function validRecall(memory) {
  if (memory === undefined) return true
  return (
    !!memory &&
    typeof memory === 'object' &&
    !Array.isArray(memory) &&
    Object.entries(memory).every(
      ([key, v]) =>
        (Object.hasOwn(notes, key) || Object.hasOwn(pastItems, key)) &&
        v &&
        Number.isSafeInteger(v.day) &&
        Number.isSafeInteger(v.due) &&
        Number.isInteger(v.level) &&
        v.level >= 0 &&
        v.level <= 5
    )
  )
}
function recallPool(kind) {
  return kind === 'exam'
    ? recallItems().filter((it) => it.p.sub === ss())
    : subSkills().filter((s) => notes[s.id])
}
function recallMarks(kind) {
  return kind === 'exam' ? db.examStudy : db.seen
}
function recallDate(kind, key) {
  const saved = db.memory[key]
  if (saved) return saved.due
  return recallMarks(kind)[key] === 1 ? today() : Infinity
}
function saveRecall(kind, key, value) {
  const marks = recallMarks(kind),
    was = db.memory[key],
    day = today()
  db.memory[key] = { day, ...nextReview(was, value !== 1, day, true) }
  logStudy('recall', value !== 1)
  marks[key] = value
  save()
}
// Read only saved dates rather than scanning every paper on each render.
function recallSchedule() {
  const group = new Map(),
    day = today()
  const entries = new Set([...Object.keys(db.memory), ...Object.keys(db.seen), ...Object.keys(db.examStudy)])
  for (const key of entries) {
    if (key[0] !== ss()) continue
    const kind = Object.hasOwn(pastItems, key) ? 'exam' : 'lesson'
    const item = kind === 'exam' ? pastItems[key] : notes[key] && bySkill[key]
    if (!item) continue
    const due = recallDate(kind, key)
    if (!Number.isFinite(due)) continue
    const d = Math.max(0, due - day)
    if (!group.has(d)) group.set(d, { lesson: [], exam: [] })
    group.get(d)[kind].push(item)
  }
  return group
}
function recallCount(kind) {
  return recallSchedule().get(0)?.[kind].length || 0
}
function selectRecall(kind, scope = 'normal') {
  const exam = kind === 'exam',
    marked = recallMarks(kind)
  const key = (it) => it.key || it.id
  const when = (it) => recallDate(kind, key(it))
  let source
  if (scope === 'due') source = recallSchedule().get(0)?.[kind] || []
  else if (route === 'exams' && exam) source = examView.mode === 'extra' ? selectedExtras() : selectedItems()
  else {
    const topics = scopeTopics()
    source = exam
      ? recallPool(kind).filter((it) => visibleExam(it, topics))
      : rangeSkills().filter((s) => notes[s.id])
  }
  const rank = (it) => {
    if (marked[key(it)] === 1) return 300
    if (when(it) <= today()) return 220 + Math.min(today() - when(it), 60)
    const s = exam ? bySkill[it.ids[0]] : it
    return (marked[key(it)] ? 0 : 90) + (db.probes[s.id]?.weak ? 24 : 0) + examScore(s) / 5
  }
  const pool = shuffle(source).sort((a, b) => rank(b) - rank(a))
  // Different problems before repeating a model of the same urgency.
  const used = new Set(),
    take = []
  for (const it of pool) {
    const id = exam ? it.ids[0] : it.id
    if (!used.has(id) || when(it) <= today()) {
      take.push(it)
      used.add(id)
      if (take.length === 5) return take
    }
  }
  return [...take, ...pool.filter((it) => !take.includes(it))].slice(0, 5)
}
let quickSet
handlers.sprint = (kind) => beginRecall(kind)
handlers.sprintDue = (kind) => beginRecall(kind, 'due')
function beginRecall(kind, scope = 'normal') {
  const list = selectRecall(kind, scope)
  if (!list.length) {
    pop(
      '本次范围内没有可用的回忆题',
      `<p>${scope === 'due' ? '本类回忆已清空，可以明天再来。' : '有些真题跨越了几个章节。可以先练当前阶段的模型辨认。'}</p>
   <div class="actions">${action('回忆原理', 'sprint:lesson')}${btn('返回', 'close', 'btn')}</div>`
    )
    return
  }
  quickSet = { kind, list, scope, i: 0, missed: [], time: 0, shown: false }
  showQuick()
}

function showQuick() {
  const { kind, list, i, missed, time } = quickSet,
    exam = kind === 'exam',
    item = list[i]
  if (!item) {
    const again = missed.length
      ? btn('再想这 ' + missed.length + ' 题', 'reviewMisses', 'btn')
      : btn('返回', 'close', 'btn')
    pop(
      '本组回忆完成',
      `<div class="quick-result"><h3>独立想出 ${list.length - missed.length} / ${list.length}　·　${elapsed(time)}</h3>
     <p>${missed.length ? '点开回看讲解，也可以先把没想起来的几题再练一次。' : '已经排好下次回忆。试着独立做一道同模型的题。'}</p>
     <div class="related">${missed.map((it) => btn(icon('book', 15) + esc(exam ? examLabel(it) : it.name), exam ? itemAct(it) : 'go:lesson/' + it.id, 'text')).join('')}</div>
     <div class="actions">${again}${action('再来一组', 'sprint:' + kind)}</div></div>`
    )
    return
  }
  const heading = exam ? '真题起手式' : '遮住原理自测'
  pop(
    `${heading}　${i + 1} / ${list.length}`,
    `<div class="quick">
   <div class="exambars"><small>${esc(exam ? examLabel(item) : item.ch.title)}</small><span class="timer" id="quickclock">0:00</span></div>
   <h3>${esc(exam ? item.task : notes[item.id].recall)}</h3>${exam ? paperDiagram(item) : ''}
   <label for="retrievalWrite">${exam ? '先列哪条关系？题干给了什么条件？' : '闭卷说出理由，或写下关键词。'}</label>
   <textarea id="retrievalWrite" maxlength="720" rows="2" placeholder="口头作答也可以"></textarea>
   <div class="actions">${action('核对思路', 'quickReveal', 'eye')}${exam ? examSource(item) : ''}</div></div>`
  )
  quickSet.start = Date.now()
  const timer = $('quickclock')
  const tick = setInterval(() => {
    if (!timer.isConnected || !$('modal').open || quickSet.shown) {
      clearInterval(tick)
      return
    }
    timer.textContent = elapsed(Math.max(0, Math.floor((Date.now() - quickSet.start) / 1000)))
  }, 400)
}
handlers.reviewMisses = () => {
  if (!quickSet?.missed.length) return
  quickSet = { ...quickSet, list: quickSet.missed, i: 0, missed: [], time: 0, shown: false }
  showQuick()
}
handlers.quickReveal = () => {
  if (!quickSet || quickSet.shown) return
  const { list, i, kind } = quickSet,
    it = list[i],
    exam = kind === 'exam',
    s = exam ? bySkill[it.ids[0]] : it
  const time = Math.max(0, Math.round((Date.now() - quickSet.start) / 1000))
  quickSet.time += time
  quickSet.shown = true
  $('quickclock').textContent = elapsed(time)
  const draft = $('retrievalWrite').value.trim()
  const box = document.querySelector('.quick')
  if (exam && paperShelf.includes(it.key)) {
    const preview = box.querySelector('.island-fig, .paper-wait')
    if (preview) preview.outerHTML = examWalk(it, false)
  }
  box.querySelector('label').remove()
  $('retrievalWrite').remove()
  box.querySelector(':scope > .actions').outerHTML = `
  ${draft ? `<div class="last-attempt"><strong>我的思路</strong><p>${esc(draft)}</p></div>` : ''}
  <div class="quick-evidence"><h4>${esc(s.name)}</h4>
  <p>${esc(exam ? it.method : notes[s.id].check)}</p></div>
  <details class="solution"><summary>展开图解与适用条件${icon('down', 15)}</summary>${teachingVisual(s)}<p>${esc(s.trap)}</p></details>
  <div class="actions">${btn('再想一遍', 'quickRate:1', 'btn')}${btn(icon('check') + '能独立说出', 'quickRate:2', 'btn primary')}</div>`
  box.querySelector('.quick-evidence').scrollIntoView({ block: 'nearest' })
}
handlers.quickRate = (value) => {
  if (!quickSet?.shown) return
  const { kind, list, i } = quickSet,
    it = list[i]
  saveRecall(kind, it.key || it.id, +value)
  if (+value === 1) quickSet.missed.push(it)
  quickSet.i++
  quickSet.shown = false
  if (route === 'review') pages.review()
  else if (route === 'exams') {
    if ($('retryCount'))
      $('retryCount').textContent = selectedItems().filter((it) => db.examStudy[it.key] === 1).length
    if (examView.mode === 'saved') examIndex()
    for (const el of document.querySelectorAll('[data-paper]'))
      if (el.dataset.paper === it.key)
        el.querySelector('.studyvote .actions').outerHTML = selfRate('exam', it.key, +value)
  }
  showQuick()
}
function recallPanel() {
  const todayDue = recallSchedule().get(0),
    topics = scopeTopics()
  return `<section class="recall-shortcuts">
   ${cardsHeader('快速回忆')}
   <div class="surface">
   ${[
     ['lesson', '遮住原理自测', 'book'],
     ['exam', '真题起手式', 'pencil'],
   ]
     .map(([k, name, sprite]) => {
       const count =
         todayDue?.[k].filter((it) => (k === 'exam' ? visibleExam(it, topics) : topics.has(it.id))).length ||
         0
       return btn(
         `${pixelArt(sprite, 30)}<span>${name}<small>${count ? count + ' 项到期' : '口述或写下第一步'}</small></span>${icon('right', 16)}`,
         'sprint:' + k,
         'retrieval-link'
       )
     })
     .join('')}
   <p>每组最多 5 题。只选当前范围，优先复习到期项。</p></div>
 </section>`
}
