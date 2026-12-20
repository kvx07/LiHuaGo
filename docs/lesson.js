'use strict'
// 对应实验与真正考查的方法，检索时可跨教材章节。
const labTopics = [
  'P02-1 P01-2',
  'P03-1 P33-1',
  'P03-3',
  'P04-1 P33-1',
  'P08-3',
  'P05-2',
  'P06-1',
  'P10-2',
  'P11-1',
  'P11-1 P11-3',
  'P11-3 P11-2',
  'P12-3 P33-2',
  'P14-2',
  'P15-2',
  'P17-1',
  'P17-2',
  'P19-1 P13-1',
  'P20-2',
  'P22-2 P22-1',
  'P23-2',
  'P24-1 P33-1',
  'C02-5',
  'C03-1 C01-4',
  'C05-1',
  'C08-1 C01-3 C21-1',
  'C04-2',
  'C06-3 C10-1 C25-3',
  'C06-2 C12-1',
  'C07-1 C14-1 C17-1',
  'C07-2 C18-2',
  'C12-3',
  'C12-1 C06-2',
  'C10-3 C10-4 C26-2',
  'C11-4 C11-3',
  'C11-2',
  'C15-5',
  'C07-2 C18-4 C16-3',
  'C18-2 C18-3',
  'C19-1 C07-3',
].map((s) => s.split(' '))
function labButtons(s) {
  const station = labFor(s)
  return (
    (station ? btn(icon('flask') + stations[station][1], 'go:lab/' + station, 'text') : '') +
    labTopics
      .map((list, i) =>
        list.includes(s.id)
          ? btn(
              icon(db.practicalDone[i] ? 'check' : 'lens', 17) + esc(experimentsList[i][1]),
              'go:lab/experiment/' + i,
              'text'
            )
          : ''
      )
      .join('')
  )
}
function teachingVisual(s) {
  if (s.custom) return ''
  const raw = fieldFigures[s.id] ? fieldLesson(s) : ''
  return raw && typeof pixelFigures !== 'undefined' ? pixelFigures.transform(raw) : raw
}
function hintLesson(s) {
  const n = notes[s.id]
  return n
    ? `<div class="hintlesson"><b>${esc(n.question)}</b>${teachingVisual(s)}<p>${n.steps.map(esc).join('</p><p>')}</p></div>`
    : ''
}
// The reading bar, example and recall card must lead to the same next step.
function lessonPath(s) {
  const run = currentRun()
  const inRun = run?.mode === 'lesson' && run.keys.includes(s.qs[0].key)
  const from = flowOrigin()
  if (from && from.kind !== 'lesson') return flowReturn(from)
  if (inRun) return { act: 'resume', label: '继续练习' }
  if (!islandMissions[s.id]) return { act: 'learn:' + s.id, label: '开始练习' }
  const stage = tripNext(s)
  const label =
    stage === 6 ? '独立练习' : stage === 7 ? '真题挑战' : tripSaved(s)?.stage ? '继续学习' : '开始学习'
  return { act: 'go:' + tripRoute(s, stage), label, practice: stage === 6 ? '' : 'learn:' + s.id }
}
function lessonActions(s) {
  const { act, label, practice } = lessonPath(s)
  return (
    '<div class="actions">' +
    action(label, act) +
    (practice ? btn('直接练习', practice, 'btn') : '') +
    '</div>'
  )
}
function flashQuestion(s) {
  const alternatives = shuffle(
    [
      ...new Set([
        ...shuffle(s.ch.list),
        ...shuffle(mainS().filter((t) => t.ch.i === s.ch.i)),
        ...shuffle(mainS()),
      ]),
    ]
      .filter((t) => !t.custom && t !== s)
      .slice(0, 2)
      .concat(s)
  )
  return (
    '<p>看到下面的条件，优先调用哪一个模型或方法？</p><p class="formula">' +
    esc(s.lead) +
    '</p><div class="recalloptions">' +
    alternatives.map((t) => btn(esc(t.name), 'recognize:' + s.id + ':' + t.id, 'btn')).join('') +
    '</div><p role="status" class="matchresult"></p>'
  )
}
handlers.recognize = (id, pick, el) => {
  const ok = id === pick,
    target = el.parentElement.nextElementSibling
  target.textContent = ok
    ? '找到了。' + bySkill[id].rule
    : '再对比一下。选择“' + bySkill[pick].name + '”时的提示是“' + bySkill[pick].lead + '”'
  el.classList.add(ok ? 'matched' : 'mismatch')
  if (ok) for (const b of el.parentElement.children) b.disabled = true
}
function featuredQuestions(s) {
  const a = topicStats[s.id],
    all = [...a.items, ...fieldExamples.filter((it) => it.ids.includes(s.id))]
  if (!all.length) return '<p class="muted">当前样本未记录这一考点，可先做上方例题和闯关练习。</p>'
  const pick = examMatches(s, { items: all, limit: 1 })[0]
  const first = pick.item
  return (
    questionCard(first, s.id) +
    `<details class="lesson-reason"><summary>${icon('target', 15)} 为什么练这题</summary><p>${esc(pick.goal)}。${esc(pick.reason)}</p></details>` +
    (all.length > 1
      ? btn(
          '查看全部 ' + all.length + ' 道关联真题' + icon('right', 15),
          'go:exams/' + s.sub + '/' + s.id,
          'text'
        )
      : '')
  )
}
handlers.flipStudy = (id, el) => {
  const showRecall = !$('preview').hidden
  $('preview').hidden = showRecall
  $('recall').hidden = !showRecall
  $('recall').open = showRecall
  $('readerBack').hidden = showRecall
  $('recallBack').hidden = !showRecall
  $('check').open = false
  el.innerHTML = icon(showRecall ? 'eye' : 'repeat', 16) + (showRecall ? '返回讲解' : '遮住讲解自测')
  el.setAttribute('aria-pressed', showRecall)
  document.title = (showRecall ? '自测' : plainMath(bySkill[id].name)) + ' · 理化岛'
  if (showRecall) {
    $('flash').innerHTML = flashQuestion(bySkill[id])
    $('recallWrite').value = db.scratch[id]?.recallWrite || ''
  }
  window.scrollTo(0, 0)
}
handlers.readPart = (part, el) => {
  const target = $(part)
  if (!target) return
  const section = el.closest('.reading-nav')
  for (const b of section.querySelectorAll('.read-link')) {
    b.classList.toggle('active', b === el)
    if (b === el) b.setAttribute('aria-current', 'location')
    else b.removeAttribute('aria-current')
  }
  target.focus({ preventScroll: true })
  target.scrollIntoView({ block: 'start' })
}
handlers.keepExample = (id) => {
  const field = $('working')
  if (field.value.trim()) editJournal(id, field.value)
  else field.focus()
}
function readMore(s) {
  const labs = labButtons(s)
  return `<section class="surface pagepiece bridge">
    ${labs ? `<h2>${pixelArt('flask', 25)}配套实验</h2><div class="related lab-links">${labs}</div>` : ''}
    <h2>${pixelArt('map', 25)}同章串联</h2>
    <div class="nearby">${s.ch.list
      .filter((t) => !t.custom)
      .map((t) => {
        const here = t === s
        return here
          ? `<span aria-current="step">${pixelArt('player', 22)}${esc(s.name)}</span>`
          : btn(icon(complete(t) ? 'check' : 'right', 17) + esc(t.name), 'go:lesson/' + t.id, 'text')
      })
      .join('')}</div>
    <div class="actions">${btn(icon('layers', 16) + '本章速记', 'memorize:' + s.code, 'text')}${btn(icon('pen', 16) + '章节测试', 'chapter:' + s.code, 'text')}</div>
    ${relatedCase(s)}
  </section>`
}
function recallCard(s, n) {
  return `<details class="surface pagepiece recall recall-only" id="recall" hidden>
    <summary>${pixelArt('idea', 28)}辨认模型与回忆原理${icon('down')}</summary>
    <div id="flash"></div>
    <label for="recallWrite">${esc(n.recall)}</label><textarea id="recallWrite" rows="2" placeholder="口头回答，或在这里试着写一下"></textarea>
    <details class="solution" id="check"><summary>核对要点${icon('down', 15)}</summary>
        <p>${esc(n.check)}</p>${selfRate('lesson', s.id, db.seen[s.id])}</details>
    <div class="actions">${btn(icon('eye', 16) + '返回讲解', 'unmask', 'text')}${lessonActions(s)}</div>
  </details>`
}
handlers.unmask = () => $('unmask').click()
function readingBar(s) {
  const parts = [
    ['insight', '图解'],
    ...(changes[s.id] ? [['trial', '变式']] : []),
    ['worked', '例题'],
    ['paperPiece', '真题'],
  ]
  const { act, label } = lessonPath(s)
  return `<div class="reading-nav" role="group" aria-label="本节导航">
     ${parts.map(([part, label], i) => btn(label, 'readPart:' + part, 'read-link' + (i === 0 ? ' active' : ''), i === 0 ? 'aria-current="location"' : '')).join('')}
     <div class="spacer"></div>${progress(s)}
     ${btn(label + icon('arrow', 16), act, 'btn primary launch')}</div>`
}
function workedExample(s, n) {
  return `<article class="surface pagepiece example-page" id="worked" tabindex="-1">
      <div class="rowhead"><h2>${pixelArt('pencil', 26)}例题推演</h2></div>
      <p>${esc(n.example)}</p>
      <details class="attempt-steps"><summary>${icon('pen', 15)}写下第一步${icon('down', 15)}</summary>
        <label><span class="muted">先找已知条件，试着写出第一条关系。</span>
        <textarea id="working" maxlength="600" rows="2" placeholder="草稿随输入保存在本机，也可存入笔记"></textarea></label>
        <div class="save-draft">${btn(icon('note', 15) + '存入笔记', 'keepExample:' + s.id, 'text')}</div></details>
      <details class="solution"><summary>${icon('eye', 16)}核对解题过程${icon('down', 15)}</summary>
        <p>${esc(n.solution)}</p></details>
      <div class="actions">${lessonActions(s)}${progress(s)}</div>
    </article>`
}
pages.lesson = (id) => {
  const s = bySkill[id],
    n = notes[id]
  if (!s || !n) return jump('course', true)
  const a = topicStats[id]
  const origin = flowOrigin()
  const source = lessonMaterial(id)
  const back =
    origin && origin.kind !== 'lesson'
      ? flowReturn(origin)
      : source && { label: source.label, act: 'backToMaterial' }
  $('app').innerHTML = `
    <div class="lessontrail">
      ${btn(icon('back', 16) + esc(back?.label || s.ch.book + ' · ' + s.ch.title), back?.act || 'go:course/' + s.code, 'text muted', 'id="readerBack"')}
      <span class="muted" id="recallBack" hidden>${subjects[s.sub]}　/　自测</span>
      ${btn(icon('repeat', 16) + '遮住讲解自测', 'flipStudy:' + id, 'text', 'id="unmask" aria-pressed="false"')}
    </div>
    ${recallCard(s, n)}
    <div id="preview">
      <div class="reader-head">
        ${pixelArt(s.code, 52)}
        <div><h1>${esc(s.name)}</h1>${exerciseLead(s, origin)}</div><span class="lesson-tools">${abilityButton(s)}${journalButton(s.id)}</span>
      </div>
      <div id="noteSlot">${journalText(id)}</div>
      ${readingBar(s)}
      <article class="surface reading" id="insight" tabindex="-1">
        <h2 class="inquiry">${esc(n.question)}</h2>
        <div class="insight-grid">
          <div class="teachingfig">${figureFrame(teachingVisual(s), '放大图解并标注')}</div>
          <div class="reasoning">${readingTools(s)}<ol class="derivation" id="proofLines">${n.steps.map((v) => '<li>' + esc(v) + '</li>').join('')}</ol>${reasonControls(s)}</div>
        </div>
        <div id="afterProof">${lessonMethod(s)}</div>

      </article>
      ${guideDoor(s)}
      <div class="studygrid">
        <section>
          ${
            changes[id]
              ? `<article class="surface pagepiece change-piece" id="trial" tabindex="-1">
          <div class="rowhead"><h2>${pixelArt('idea', 27)}换个条件</h2><small>${changes[id].kind === 'curve' ? '先判断，再动手验证' : '对比不同情形'}</small></div><div id="probeBody"></div></article>`
              : ''
          }
          ${workedExample(s, n)}
        </section>
        <aside>
          <section class="surface pagepiece paper-piece" id="paperPiece" tabindex="-1">
            <div class="rowhead"><h2>${pixelArt('chart', 26)}真题怎么考</h2>${btn('统计口径', 'examMethod', 'text muted')}</div>
            <div class="frequency">${a.hits} / ${a.total} 份样卷涉及　·　主考点卷均 ${rankFmt(a.average)} 分</div>
            ${pairDoor(s)}${featuredQuestions(s)}
          </section>
          ${readMore(s)}
        </aside>
      </div>
    </div>`
  lessonScratch(s)
  restoreReasoning(s, args[1])
  if (changes[id]) mountProbe($('probeBody'), id)
  const focus = args[1]
  if (focus === 'peer') {
    const el = document.querySelector('.peer-question')
    el.open = true
    requestAnimationFrame(() => {
      if (el.isConnected) el.scrollIntoView({ block: 'center' })
    })
  }
  if (focus === 'recall') $('unmask').click()
  if (['insight', 'trial', 'worked', 'paperPiece'].includes(focus)) {
    const el = document.querySelector('[data-act="readPart:' + focus + '"]')
    requestAnimationFrame(() => {
      if (el?.isConnected) el.click()
    })
  }
}

// In a wide layout the prediction and example paper start side by side.
// Keep the explicit selection on a tie and follow the next block as the reader scrolls.
;(() => {
  let pending = false
  function sync() {
    pending = false
    if (route !== 'lesson' || !$('preview') || $('preview').hidden) return
    const bar = $('preview').querySelector('.reading-nav')
    const offset = Math.max(90, Math.round(innerHeight * 0.23))
    const candidates = Array.from(bar.querySelectorAll('.read-link'), (button) => {
      const el = $(button.dataset.act.split(':')[1])
      return {
        button,
        y: Math.round(el.getBoundingClientRect().top),
        chosen: button.classList.contains('active'),
      }
    })
    const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
    let selected = candidates[0]
    for (const part of candidates) {
      if ((bottom || part.y <= offset) && (part.y > selected.y || (part.y === selected.y && part.chosen)))
        selected = part
    }
    for (const { button } of candidates) {
      button.classList.toggle('active', button === selected.button)
      if (button === selected.button) button.setAttribute('aria-current', 'location')
      else button.removeAttribute('aria-current')
    }
  }
  function queue() {
    if (route === 'lesson' && !pending) {
      pending = true
      requestAnimationFrame(sync)
    }
  }
  addEventListener('scroll', queue, { passive: true })
  addEventListener('resize', queue)
})()
// The illustration stays independent: many views contrast two cases or
// conditions, so their indices need not correspond to the lines of the proof.
function readingTools(s) {
  const review = learningLinks(s)
  return `<div class="read-tools">
    ${btn(icon('layers', 16) + '逐步推导', 'reasonStart:' + s.id, 'text', 'id="reasonStart" aria-controls="proofLines afterProof" aria-pressed="false"')}
    ${review.length || entryFoundations[s.id] ? btn(icon('book', 16) + '回顾基础', 'priorMethod:' + s.id, 'text') : ''}
  </div>`
}
function reasonControls(s) {
  return `<div id="reasonControls" class="reason-controls" hidden>
   ${btn(icon('back', 15) + '上一步', 'reasonStep:' + s.id + ':-1', 'text', 'id="reasonPrev" aria-controls="proofLines"')}
   <span role="status" id="reasonStatus"></span>
   ${btn('下一步' + icon('arrow', 15), 'reasonStep:' + s.id + ':1', 'btn', 'id="reasonNext" aria-controls="proofLines afterProof"')}
   </div>`
}
function readReasoning(s, count, active) {
  const lines = $('proofLines').children
  const all = lines.length
  const step = Math.max(0, Math.min(all, count))
  for (let i = 0; i < all; i++) {
    lines[i].hidden = !!step && i >= step
    if (i === step - 1) lines[i].setAttribute('aria-current', 'step')
    else lines[i].removeAttribute('aria-current')
  }
  $('reasonStart').setAttribute('aria-pressed', !!step)
  $('reasonStart').innerHTML = icon('layers', 16) + (step ? '完整推导' : '逐步推导')
  $('reasonControls').hidden = !step
  $('afterProof').hidden = !!step && step !== all
  $('reasonStatus').textContent = step ? `第 ${step} / ${all} 步` : ''
  $('reasonNext').innerHTML = (step === all ? '看方法' : '下一步') + icon('arrow', 15)
  $('reasonPrev').disabled = step < 2
  if (active) {
    readDraft(s, 'step', step)
    if (step) {
      if (document.activeElement === $('reasonPrev') && step === 1)
        $('reasonNext').focus({ preventScroll: true })
      const node = lines[step - 1]
      const rect = node.getBoundingClientRect()
      if (rect.top < 130 || rect.bottom > innerHeight - 50) node.scrollIntoView({ block: 'center' })
    }
  }
}
function restoreReasoning(s, focus) {
  const d = db.scratch[s.id]
  if (d?.view) {
    const holder = $('insight').querySelector('.field-lesson')
    const b = holder?.querySelectorAll('.field-switch button')[d.view]
    if (b) handlers.field(s.id, d.view, b)
  }
  if (focus === 'peer' && d?.step) readDraft(s, 'step', 0)
  else if (d?.step) readReasoning(s, d.step, false)
}
handlers.reasonStart = (id) => readReasoning(bySkill[id], $('reasonControls').hidden ? 1 : 0, true)
handlers.reasonStep = (id, delta) => {
  const s = bySkill[id]
  const next = (db.scratch[id]?.step || 0) + Number(delta)
  if (next < 1) return
  if (next > notes[id].steps.length) {
    readReasoning(s, 0, true)
    const method = $('afterProof')
    method.tabIndex = -1
    method.focus({ preventScroll: true })
    method.scrollIntoView({ block: 'start' })
  } else readReasoning(s, next, true)
}
handlers.priorMethod = (id) => {
  const links = learningLinks(bySkill[id]).sort((a, b) => Number(!!coreGap(b)) - Number(!!coreGap(a)))
  const link = (a) => `<details class="prior-card"${a === links[0] ? ' open' : ''}><summary>
      ${pixelArt(a.code, 26)}<span>${esc(a.name)}${coreGap(a) ? '<small>建议先复习</small>' : ''}</span>${icon('down', 16)}
    </summary><p>${esc(a.why)}</p><strong>${esc(a.rule)}</strong><p>${esc(a.trap)}</p>
    ${btn('完整讲解' + icon('right', 15), 'go:lesson/' + a.id, 'text')}</details>`
  const intro = entryFoundations[id]
  const basics = intro
    ? `<article class="prior-intro"><h3>${esc(intro[0])}</h3><p>${esc(intro[1])}</p><div><b>试着想一想</b><p>${esc(intro[2])}</p>
  <details><summary>${icon('eye', 16)}核对想法</summary><p>${esc(intro[3])}</p></details></div></article>`
    : ''
  pop(
    '回顾基础',
    basics +
      links.map(link).join('') +
      `<div class="actions">${btn('继续推导', 'close', 'btn primary')}</div>`
  )
  islandMath.typeset($('modal'))
}
