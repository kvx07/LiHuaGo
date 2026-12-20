'use strict'
// 一题一页。只让学生判断能否独立起笔，不给主观题估算分数。
let readingOriginal = null
function leaveReading() {
  if (readingOriginal) closePaperReader(readingOriginal)
  readingOriginal = null
}
function validReading(work) {
  return Object.entries(work || {}).every(
    ([key, r]) =>
      Object.hasOwn(pastItems, key) &&
      r &&
      Number.isSafeInteger(r.day) &&
      (r.walk === undefined || (Number.isInteger(r.walk) && r.walk >= 0 && r.walk <= 30)) &&
      (r.touched === undefined || (Number.isSafeInteger(r.touched) && r.touched >= 0)) &&
      (r.from === undefined ||
        (r.from &&
          typeof r.from.id === 'string' &&
          [0, 1].includes(r.from.spot) &&
          !!examLinks[r.from.id]?.[key])) &&
      typeof r.draft === 'string' &&
      r.draft.length <= 720 &&
      typeof r.prior === 'string' &&
      r.prior.length <= 720
  )
}
const itemAct = (it) => 'go:item/' + it.p.sub + '/' + encodeURIComponent(it.key)
function itemPath(p) {
  return 'exams/' + p.sub + '/paper/' + encodeURIComponent(p.id)
}
function itemGroup(p) {
  return p.extra ? fieldExamples.filter((it) => it.p.id === p.id) : p.items
}
function studyCompanion(item) {
  for (const id of item.ids) {
    const pair = comparisons[id]
    if (!pair) continue
    const i = pair.tasks.findIndex((t) => t.item === item)
    if (i !== -1) return { pair, i }
  }
}
function companionArt(item) {
  const match = studyCompanion(item)
  if (!match) return ''
  const { pair, i } = match
  return `<figure class="associate-art">${pairedFigure(pair, i)}<figcaption>对读示意 · 条件按教学需要简化，数值请看原卷</figcaption></figure>`
}
function nextExercise(item) {
  const id = item.ids[0]
  const items = topicStats[id].items.filter((it) => it.p.id !== item.p.id)
  return examMatches(id, { items, limit: 1 })[0]
}
// The exercise is pinned to the paper being read, even if a newer paper
// or a different level would normally come first in the chapter.
function originalChallenge(item) {
  const from = flowOrigin()
  if (from?.stage === 7 && from.paper === item.key) return ''
  const id = item.ids.find((id) => examLinks[id]?.[item.key])
  if (!id) return ''
  const s = bySkill[id]
  const task = examLinks[id][item.key]
  const rows = [0, 1].map((j) => tripTask(s, 7, j, item.key))
  const draft = rows.findIndex(flowHasDraft)
  const done = rows.every((row) => row?.solo && !row.weak)
  const spot = draft >= 0 ? draft : !done && rows[0]?.solo && !rows[0].weak ? 1 : 0
  const label = draft >= 0 ? '继续作答' : done ? '回看两问' : spot ? '练变式' : '做两问'
  return btn(
    `<span><small>本题改编 · 与原卷分开记录</small><b>${esc(task.goal)}</b></span><strong>${label}${icon('right', 15)}</strong>`,
    'go:' + tripRoute(s, 7, spot, item.key),
    'pair-door paper-practice'
  )
}
function draftTime(work) {
  return work.touched ?? work.day * 86400000
}
function resumePaperDraft(item) {
  if (history.state?.learning) return
  const work = db.examWork[item.key]
  if (!work?.draft?.trim() || !work.from) return
  const { id, spot } = work.from
  const from = flowTask(id, 7, spot, item.key)
  if (from && tripTask(bySkill[id], 7, spot, item.key)) {
    history.replaceState({ ...history.state, learning: from }, '', location.href)
  }
}
function workLink(item, here) {
  const label = here ? '回到第一步' : db.examWork[item.key]?.draft ? '继续研读' : '研读'
  return btn(icon('note', 15) + label, itemAct(item), 'text')
}
function unfinishedOriginals(sub = ss()) {
  return Object.entries(db.examWork)
    .filter(([k, val]) => (val.draft?.trim() || val.walk !== undefined) && k[0] === sub && pastItems[k])
    .sort((a, b) => draftTime(b[1]) - draftTime(a[1]))
    .map(([key]) => pastItems[key])
}
function itemSummary(item) {
  const { points, split, weight } = item
  return [
    item.p.extra ? '补充材料' : weight < 1 ? '选考' : '',
    points == null
      ? '题分未标注'
      : (split ? '约 ' + Number(points.toFixed(2)) : points) + ' 分' + (split ? '（均摊）' : ''),
    difficulty[item.level],
    choiceFormat(item),
  ]
    .filter(Boolean)
    .join('　·　')
}
function drawItemPage(item) {
  const { p, ids, key, method, task } = item,
    base = bySkill[ids[0]]
  const col = itemGroup(p),
    pos = col.indexOf(item)
  const previous = col[pos - 1],
    next = col[pos + 1],
    follow = nextExercise(item),
    extend = follow?.item
  const companion = studyCompanion(item)
  const state = db.examWork[key] || { day: today(), draft: '', prior: '' }
  const art = paperDiagram(item)
  const unscored = !!sourceChoice(item) && !answerLetters(item)
  const sideLink = (v, label, go) =>
    v ? btn((go ? '' : icon('back', 15)) + label + (go ? icon('arrow', 15) : ''), itemAct(v), 'text') : ''
  readingOriginal = { key, item }
  document.title = subjects[p.sub] + ' ' + plainMath(examLabel(item)) + ' · 理化岛'
  $('app').innerHTML = `
  <div class="lessontrail">
   ${btn(icon('back', 15) + (p.extra ? '补充材料' : '整卷目录'), 'go:' + itemPath(p), 'text muted')}
   <div class="actions">${sideLink(previous, '上一题', false)}<small>${pos + 1} / ${col.length}</small>${sideLink(next, '下一题', true)}</div></div>
  ${title(examLabel(item), itemSummary(item), `<div class="actions">${journalButton(key)}${originalDoor(item)}</div>`)}
  <div class="read-original">
   <section class="surface sheet-task">
   <div class="kit-stem-head"><small>题意摘要</small>${questionKitButton()}</div>
   <h2>${esc(task)}</h2>${examPreview(item, art)}
   ${unscored ? `<p class="sheet-hint">本题仅供研读。${p.extra ? '补充材料不计入考频。' : '题面或参考答案有疑问，核对时请查看下方说明。'}</p>` : ''}
   <div class="sheet-from">${examSource(item)}</div><div id="sheetSource"></div>
   </section>
   <div class="paper-thinking">
    <article class="surface">
     <h2>${pixelArt('pencil', 30)}写出第一步</h2>
     <label for="firstMove">${p.sub === 'P' ? '选哪个对象和过程？用题干里的条件列出关键关系。' : '找出设问和限制条件，写出反应、守恒关系或判断依据。'}</label>
     <textarea id="firstMove" rows="4" maxlength="720" placeholder="可以只写关键式，也可以先在纸上做。">${esc(state.draft)}</textarea>
     <div class="work-control"><small id="moveCount" role="status"></small>
      <button type="button" class="text" id="seePrompt" aria-expanded="false" aria-controls="moveHint">${icon('bulb', 15)}看切入提示</button></div>
     <div id="moveHint" hidden><small>从这一步想起</small>
       <p id="paperCue">${esc(paperCues[key])}</p>
     <details id="methodCue"><summary>再看一条模型提示 ${icon('down', 15)}</summary><small>${esc(base.name)} · 同类问题的常用思路</small>
       <p>${esc(modelCoaches[base.id].first)}</p>
       <p class="cue-limit">${esc(modelCoaches[base.id].boundary || base.lead)}</p></details></div>
     <div class="actions" id="moveCheck">
     ${paperShelf.includes(key) ? '<button type="button" id="startWalk" class="btn primary">' + walkLabel() + icon('right', 16) + '</button>' : ''}
     <button type="button" id="openMethod" class="btn">对照速解${icon('eye', 16)}</button>
     ${state.prior ? '<button type="button" class="text" id="pastMove">看上次作答</button>' : ''}</div>
     <div id="itemNoteSlot">${journalText(key)}</div>
    </article>
    <article class="surface reasoning" id="methodCard" tabindex="-1" hidden>
     <h2>${pixelArt('idea', 29)}对照解题思路</h2>
     <button type="button" id="finishWalk" class="btn primary" hidden>展开完整速解${icon('eye', 16)}</button>
     <div id="fullReasoning">
     <p class="reason-method">${esc(method)}</p>
     ${art ? '' : companionArt(item)}
     ${sourceCredit(item)}
     <div class="reason-points">${ids
       .map((id, i) => {
         const s = bySkill[id]
         return `<details ${i ? '' : 'open'}><summary>${esc(s.name)}${icon('down', 16)}</summary><p>${esc(s.rule)}</p><p><b>检查条件</b>　${esc(s.trap)}</p>
       <div class="actions">${btn('图解原理' + icon('right', 15), 'go:lesson/' + id, 'text')}${btn('练同类题' + icon('right', 15), 'learn:' + id, 'text')}</div></details>`
       })
       .join('')}</div>
     </div><div class="move-assess"><p>能独立写出第一步吗？</p>${selfRate('exam', key, db.examStudy[key])}
     <small id="moveReview"></small></div>
     <div class="actions">
     ${btn(icon('book', 15) + '回看原理', 'go:lesson/' + base.id, 'text', 'id="walkLesson" hidden')}
     <button type="button" id="noteMove" class="text">${icon('pen', 15)}整理成笔记</button>
     <button type="button" id="writeAgain" class="text muted">${icon('repeat', 15)}合上再写</button></div>
    </article>
   </div>
  </div>
  ${originalChallenge(item)}
  <section class="paper-outlets" hidden>
   ${companion ? pairDoor(companion.pair.s) : ''}
   ${extend ? btn(`<span><small>换一份卷，试试同一考点</small><b>${esc(examLabel(extend))}</b>${esc(extend.task)}<small>${esc(follow.reason)}</small></span>${icon('arrow')}`, itemAct(extend), 'pair-door next-original') : ''}
  </section>
  <div class="rowhead read-next">${sideLink(previous, '上一题', false)}${btn('同考点真题', 'go:exams/' + p.sub + '/' + base.id, 'text')}${sideLink(next, '下一题', true)}</div>`
  setupPaperReader(item)
  const field = $('firstMove'),
    check = $('methodCard'),
    extra = document.querySelector('.paper-outlets')
  const update = () => {
    $('moveCount').textContent =
      field.value.length + ' / 720' + (state.draft && storageOK ? '　已存本机' : '')
  }
  function walkLabel() {
    return state.walk === undefined ? '分步核对' : state.walk ? '继续第 ' + state.walk + ' 步' : '继续读图'
  }
  function saveWalk(i) {
    if (i === undefined && state.walk === undefined) return
    if (i === undefined) delete state.walk
    else state.walk = i
    state.day = today()
    state.touched = Date.now()
    if (!state.draft && !state.prior && state.walk === undefined) delete db.examWork[key]
    else db.examWork[key] = state
    save()
  }
  readingOriginal.changePart = (i) => {
    if ($('fullReasoning').hidden) saveWalk(i)
  }
  function writeDraft() {
    if (state.walk !== undefined) {
      delete state.walk
      if ($('startWalk')) $('startWalk').innerHTML = walkLabel() + icon('right', 16)
    }
    state.day = today()
    state.draft = field.value
    state.touched = Date.now()
    const from = flowOrigin()
    if (state.draft.trim() && from?.stage === 7 && from.paper === key)
      state.from = { id: from.id, spot: from.spot }
    else delete state.from
    if (!state.prior && !state.draft) delete db.examWork[key]
    else db.examWork[key] = state
    save()
    update()
  }
  update()
  field.oninput = writeDraft
  $('seePrompt').onclick = (e) => {
    const hint = $('moveHint')
    hint.hidden = !hint.hidden
    if (hint.hidden) $('methodCue').open = false
    else flowHelp()
    e.currentTarget.setAttribute('aria-expanded', String(!hint.hidden))
    e.currentTarget.innerHTML = icon('bulb', 15) + (hint.hidden ? '看切入提示' : '收起提示')
  }
  if ($('startWalk')) $('startWalk').onclick = () => compareAnswer(true)
  $('openMethod').onclick = () => compareAnswer(false)
  $('finishWalk').onclick = () => {
    saveWalk()
    $('finishWalk').hidden = $('walkLesson').hidden = true
    $('fullReasoning').hidden = false
    extra.hidden = false
    check.querySelector('.move-assess').hidden = false
    $('fullReasoning').querySelector('.reason-method').setAttribute('tabindex', '-1')
    $('fullReasoning').querySelector('.reason-method').focus({ preventScroll: true })
    $('fullReasoning').scrollIntoView({ block: 'nearest' })
  }
  function compareAnswer(guided) {
    flowHelp()
    if (guided && state.walk !== undefined && !field.value) field.value = state.prior
    if (field.value.trim()) {
      state.prior = field.value
      state.draft = ''
      delete state.from
      state.day = today()
      db.examWork[key] = state
      if (!guided) save()
    }
    saveWalk(guided ? (state.walk ?? 1) : undefined)
    showMethod(guided)
  }
  // Returning from a lesson may redisplay an already opened solution.
  // Never resubmit it or overwrite a more recent draft from another tab.
  readingOriginal.reopen = () => {
    if (state.draft || flowOrigin()) return
    field.value = state.prior
    showMethod(state.walk !== undefined)
    if (field.value) $('moveCount').textContent = '上次作答'
  }
  function showMethod(guided = false) {
    $('moveHint').hidden = true
    $('finishWalk').hidden = !guided
    $('walkLesson').hidden = !guided || !!flowOrigin()
    $('fullReasoning').hidden = guided
    check.querySelector('.move-assess').hidden = guided
    $('moveCount').textContent = field.value.trim() ? '本次作答' : '纸上或口头作答'
    $('moveCheck').hidden = true
    $('seePrompt').hidden = true
    field.readOnly = true
    field.hidden = !field.value
    if (paperShelf.includes(key) && !check.querySelector('.worked-figure, .paper-wait'))
      $('finishWalk').insertAdjacentHTML('beforebegin', examWalk(item, true, guided ? state.walk : undefined))
    extra.hidden = guided
    check.hidden = false
    check.focus({ preventScroll: true })
    check.scrollIntoView({ block: 'nearest' })
    updateMoveReview(key)
  }
  $('noteMove').onclick = () =>
    editJournal(
      key,
      field.value.trim() && field.value.trim() !== db.journal[key]?.text ? field.value.trim() : ''
    )
  $('writeAgain').onclick = () => {
    field.value = ''
    check.querySelector('.worked-figure, .paper-wait')?.remove()
    if ($('startWalk')) $('startWalk').innerHTML = '分步核对' + icon('right', 16)
    $('methodCue').open = false
    $('moveHint').hidden = check.hidden = extra.hidden = true
    $('moveCheck').hidden = $('seePrompt').hidden = field.readOnly = field.hidden = false
    $('seePrompt').innerHTML = icon('bulb', 15) + '看切入提示'
    $('seePrompt').setAttribute('aria-expanded', 'false')
    writeDraft()
    if (state.prior && !$('pastMove')) {
      const b = document.createElement('button')
      b.id = 'pastMove'
      b.className = 'text'
      b.textContent = '看上次作答'
      $('moveCheck').append(b)
    }
    past()
    field.focus()
  }
  function past() {
    if ($('pastMove'))
      $('pastMove').onclick = () => {
        flowHelp()
        pop('上次写下的第一步', `<p class="last-write">${esc(state.prior)}</p>`)
      }
  }
  past()
}
function updateMoveReview(key) {
  const due = recallDate('exam', key)
  if (route === 'item' && $('moveReview'))
    $('moveReview').textContent = Number.isFinite(due)
      ? due <= today()
        ? '已加入今天的真题回忆。'
        : '下次回忆在 ' + dayStamp(due) + '。'
      : '自评只安排回忆，不计入实战成绩。'
}
pages.item = (sub, key = '') => {
  let item
  try {
    item = pastItems[decodeURIComponent(key)]
  } catch {}
  if (!item?.p || item.p.sub !== ss()) {
    $('app').innerHTML = blank(
      '未找到这道题',
      '请回到题库查找年份、地区和题号。',
      '返回题库',
      'go:exams/' + ss()
    )
    return
  }
  resumePaperDraft(item)
  drawItemPage(item)
}
