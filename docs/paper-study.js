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
  const skill = item.ids[0]
  return topicStats[skill].items
    .filter((it) => it.p.id !== item.p.id)
    .sort(
      (a, b) =>
        Number(b.ids[0] === skill) - Number(a.ids[0] === skill) ||
        Number(!!db.examStudy[a.key]) - Number(!!db.examStudy[b.key]) ||
        Math.abs(a.level - item.level) - Math.abs(b.level - item.level) ||
        b.p.year - a.p.year
    )[0]
}
function workLink(item, here) {
  const label = here ? '回到第一步' : db.examWork[item.key]?.draft ? '继续研读' : '研读'
  return btn(icon('note', 15) + label, itemAct(item), 'text')
}
function unfinishedOriginals(sub = ss()) {
  return Object.entries(db.examWork)
    .filter(([k, val]) => val.draft?.trim() && k[0] === sub && pastItems[k])
    .sort((a, b) => b[1].day - a[1].day)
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
    extend = nextExercise(item)
  const companion = studyCompanion(item)
  const state = db.examWork[key] || { day: today(), draft: '', prior: '' }
  const art = paperDiagram(item)
  const unscored = !!chemistrySource(item)?.choice && !answerLetters(item)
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
   <small>题意摘要</small>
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
      <button type="button" class="text" id="seePrompt">${icon('bulb', 15)}看切入提示</button></div>
     <p id="moveHint" hidden>${esc(base.lead)}　${esc(notes[base.id].question)}</p>
     <div class="actions" id="moveCheck"><button type="button" id="openMethod" class="btn primary">对照速解${icon('eye', 16)}</button>
     ${state.prior ? '<button type="button" class="text" id="pastMove">看上次作答</button>' : ''}</div>
     <div id="itemNoteSlot">${journalText(key)}</div>
    </article>
    <article class="surface reasoning" id="methodCard" tabindex="-1" hidden>
     <h2>${pixelArt('idea', 29)}对照解题思路</h2>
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
     <div class="move-assess"><p>能独立写出第一步吗？</p>${selfRate('exam', key, db.examStudy[key])}
     <small id="moveReview"></small></div>
     <div class="actions"><button type="button" id="noteMove" class="text">${icon('pen', 15)}整理成笔记</button>
     <button type="button" id="writeAgain" class="text muted">${icon('repeat', 15)}合上再写</button></div>
    </article>
   </div>
  </div>
  <section class="paper-outlets" hidden>
   ${companion ? pairDoor(companion.pair.s) : ''}
   ${extend ? btn(`<span><small>换一份卷，试试同一考点</small><b>${esc(examLabel(extend))}</b>${esc(extend.task)}</span>${icon('arrow')}`, itemAct(extend), 'pair-door next-original') : ''}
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
  function writeDraft() {
    state.day = today()
    state.draft = field.value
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
    if (!hint.hidden) flowHelp()
    e.currentTarget.setAttribute('aria-expanded', String(!hint.hidden))
    e.currentTarget.innerHTML = icon('bulb', 15) + (hint.hidden ? '看切入提示' : '收起提示')
  }
  $('openMethod').onclick = () => {
    flowHelp()
    if (field.value.trim()) {
      state.prior = field.value
      state.draft = ''
      state.day = today()
      db.examWork[key] = state
      save()
    }
    $('moveCount').textContent = field.value.trim() ? '本次作答' : '纸上或口头作答'
    $('moveCheck').hidden = true
    $('seePrompt').hidden = true
    field.readOnly = true
    field.hidden = !field.value
    if (paperShelf.includes(key) && !check.querySelector('.worked-figure, .paper-wait'))
      check.querySelector('.reason-method').insertAdjacentHTML('beforebegin', examWalk(item))
    extra.hidden = check.hidden = false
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
  drawItemPage(item)
}
