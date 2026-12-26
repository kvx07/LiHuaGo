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
  const lesson = notes[s.id]?.classroom
  if (!lesson) return ''
  const [name, explanation] = lesson.concepts[lesson.figureAfter - 1]
  return `<div class="hintlesson">
      <b>${esc(name)}</b><p>${esc(explanation)}</p>
      ${teachingVisual(s)}
      <p class="class-reminder">${esc(lesson.board[0])}</p>
    </div>`
}
// A reference opened during a question always leads back to that question.
// A new class can go straight from the demonstration to the four graded items.
function lessonPath(s) {
  const from = flowOrigin()
  if (from && from.kind !== 'lesson') return flowReturn(from)
  const run = currentRun()
  if (run?.mode === 'lesson' && run.keys.includes(s.qs[0].key)) return { act: 'resume', label: '继续练习' }
  const pending = flowResume(s)
  if (pending) return { act: 'go:' + flowTaskPath(pending), label: '继续上次' }
  if (complete(s) && tripNext(s) === 7) return { act: tripWhere(s, 7), label: '真题挑战' }
  const started = done(s)
  return {
    act: 'learn:' + s.id,
    label: started ? '继续练习' : '练习 ' + s.qs.length + ' 题',
    quick: !started && !from && !dayPlan(),
  }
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
  $('lessonJournal').hidden = showRecall
  if (showRecall) $('recallBack').after(el)
  else document.querySelector('.class-topics').prepend(el)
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
// A concept or example is a stable bookmark across font loads, rotations
// and tabs. Restoring a stale pixel offset would jump back to the old quiz.
function markClassPart(part, classAnswer = history.state?.classAnswer) {
  history.replaceState({ ...history.state, lessonPart: part, classAnswer }, '')
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
}
function showClassPart(target) {
  const group = target.closest('.class-after')
  if (group) group.open = true
  if (target.matches('details')) target.open = true
  if (target.id === 'trial' && !$('probeBody').childElementCount) mountProbe($('probeBody'), args[0])
  target.focus({ preventScroll: true })
  target.scrollIntoView({ block: 'start' })
}
handlers.readPart = (part, el) => {
  const target = $(part)
  if (!target) return
  if (target.matches('details') && target.open && target.contains(el)) {
    target.open = false
    return
  }
  if (['insight', 'worked', 'tryIt'].includes(part)) {
    markClassPart(part)
    if (part === 'tryIt' && ($('backToQuiz') || $('classReply')?.classList.contains('class-wrong')))
      resetClassQuiz()
  }
  showClassPart(target)
  if (part === 'worked' || part === 'tryIt') rememberClass(bySkill[args[0]], part)
}
handlers.keepExample = (id) => {
  const field = $('working')
  if (field.value.trim()) editJournal(id, field.value)
  else field.focus()
}
function readMore(s) {
  return `<section class="surface pagepiece bridge">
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
function recallCard(s, n, path) {
  return `<details class="surface pagepiece recall recall-only" id="recall" hidden>
    <summary>${pixelArt('idea', 28)}辨认模型与回忆原理${icon('down')}</summary>
    <div id="flash"></div>
    <label for="recallWrite">${esc(n.recall)}</label><textarea id="recallWrite" rows="2" placeholder="口头回答，或在这里试着写一下"></textarea>
    <details class="solution" id="check"><summary>核对要点${icon('down', 15)}</summary>
        <p>${esc(n.check)}</p>${selfRate('lesson', s.id, db.seen[s.id])}</details>
    <div class="actions">${btn(icon('eye', 16) + '返回讲解', 'unmask', 'text')}${action(path.label, path.act)}</div>
  </details>`
}
handlers.unmask = () => $('unmask').click()
function readingBar(s, { act, label, quick }) {
  const parts = [
    ['insight', '讲解'],
    ['worked', '例题'],
    ['tryIt', '试一试'],
  ]
  // Only one shortcut beside the reading index. Resume a question in
  // progress before offering the two-item placement check.
  const shortcut = quick ? checkEntrance(s) : btn(label + icon('arrow', 16), act, 'text launch')
  return `<div class="reading-nav" role="group" aria-label="本节导航">
    ${parts.map(([part, name], i) => btn(name, 'readPart:' + part, 'read-link' + (i ? '' : ' active'), i ? '' : 'aria-current="location"')).join('')}
    <span class="spacer"></span><span class="class-skip${quick ? ' quick' : ''}">${shortcut}</span></div>`
}

function classNotes(s, n) {
  const { headline, scene, figureAfter, concepts, board } = n.classroom
  const explain = ([title, text]) =>
    `<section class="class-term"><h3>${esc(title)}</h3><p>${esc(text)}</p></section>`
  return `<article id="insight" tabindex="-1" class="surface class-intro">
    <div class="class-layout">
      <div class="class-copy">
        <header><h2>${esc(headline)}</h2><p>${esc(scene)}</p></header>
        ${concepts.slice(0, figureAfter).map(explain).join('')}
        <div class="class-rest">${concepts.slice(figureAfter).map(explain).join('')}</div>
      </div>
      <div class="class-visual">
        <div class="teachingfig">${figureFrame(teachingVisual(s), '放大图解并标注')}
          ${handsButton(s)}</div>
        <div class="class-board">
          <strong>${esc(board[0])}</strong><p>${esc(board[1])}</p>
        </div>
      </div>
    </div>
    <div class="class-line">${readingTools(s)}
      ${btn('看例题' + icon('arrow', 16), 'readPart:worked', 'text class-forward')}</div>
    <section id="classProof" class="class-proof" hidden>
      <h3>${esc(n.question)}</h3>
      <ol class="derivation" id="proofLines">${n.steps.map((v) => '<li>' + esc(v) + '</li>').join('')}</ol>${reasonControls(s)}
      <div id="afterProof">${lessonMethod(s)}</div>
      ${btn('收起推导' + icon('minus', 16), 'foldProof:' + s.id, 'text')}
    </section>
  </article>`
}

function workedExample(s, n) {
  const draft = db.scratch[s.id]
  const previous =
    n.previousExample && draft?.working
      ? `<details class="former-draft" ${draft.reading === 'worked' && !draft.classWorking ? 'open' : ''}>
        <summary>${icon('note', 16)}先前保存的草稿${icon('down', 15)}</summary>
        <p><b>上版例题</b>　${esc(n.previousExample)}</p>
        <blockquote data-tex-skip>${esc(draft.working)}</blockquote>
      </details>`
      : ''
  return `<article class="surface class-example" id="worked" tabindex="-1">
    <h2>${pixelArt('pencil', 27)}例题讲解</h2>
    <p class="class-stem">${esc(n.example)}</p>
    ${previous}
    <details class="attempt-steps"><summary>${icon('pen', 15)}${previous ? '写本题的思路' : '先写下思路'}${icon('down', 15)}</summary>
      <label><span class="muted">从哪条条件入手？写好后，再对照下面的解题步骤。</span>
        <textarea id="working" maxlength="600" rows="2" placeholder="草稿自动保存在本机"></textarea></label>
      <div class="save-draft">${btn(icon('note', 15) + '存入笔记', 'keepExample:' + s.id, 'text')}
      ${btn('看解题步骤' + icon('down', 15), 'showModel', 'btn')}</div></details>
    <div id="classModel">
      <ol class="class-steps">${n.classroom.steps.map(([title, body], i) => `<li><span aria-hidden="true">${i + 1}</span><h3>${esc(title)}</h3><p>${esc(body)}</p></li>`).join('')}</ol>
      <div class="class-line">
        ${btn('试一试' + icon('arrow', 16), 'readPart:tryIt', 'text class-forward')}</div>
    </div>
  </article>`
}
handlers.showModel = () => {
  $('working').closest('details').open = false
  handlers.readPart('worked')
}

// The in-lesson check gives immediate feedback, with no marks or changes
// to the answer order, hint record, or review schedule of graded exercises.
// Only the current browser entry remembers a response. A fresh visit has
// neither feedback nor a selected answer. Reload never submits it again.
function classAttempt(id) {
  const a = history.state?.classAnswer
  return a?.id === id &&
    [0, 1].includes(a.index) &&
    typeof a.ok === 'boolean' &&
    a.question === classQuestion(id)
    ? a
    : null
}
function classQuestion(id) {
  return JSON.stringify(notes[id].classroom.quiz.slice(0, 3))
}
function tryInClass(s, n, path) {
  const [prompt, a, b] = n.classroom.quiz
  const saved = classAttempt(s.id)
  const answers = saved ? (saved.ok === (saved.index === 0) ? [a, b] : [b, a]) : shuffle([a, b])
  return `<section id="tryIt" class="surface class-try" tabindex="-1">
    <h2>${pixelArt('idea', 26)}试一试<small>不计分</small>${path.quick ? btn('直接练 ' + s.qs.length + ' 题' + icon('right', 14), path.act, 'text skip-check') : ''}</h2>
    <p id="classPrompt">${esc(prompt)}</p>
    <div class="class-picks" role="group" aria-labelledby="classPrompt">${answers.map((text, i) => btn(`<b>${'AB'[i]}</b><span>${esc(text)}</span>`, 'classPick:' + s.id + ':' + Number(text === a), 'class-choice', 'aria-pressed="false"')).join('')}</div>
    <div role="status" id="classReply"></div>
    <div class="class-proceed">${action(path.label, path.act)}</div>
  </section>`
}
function clearClassReview() {
  $('backToQuiz')?.remove()
  document.querySelector('.class-focus')?.classList.remove('class-focus')
}
function resetClassQuiz() {
  markClassPart('tryIt', null)
  clearClassReview()
  const reply = $('classReply')
  reply.replaceChildren()
  reply.className = ''
  for (const choice of $('tryIt').querySelectorAll('.class-choice')) {
    choice.classList.remove('class-hit', 'class-miss')
    choice.setAttribute('aria-pressed', false)
    choice.disabled = false
  }
}
function revisitClass(s) {
  const c = notes[s.id].classroom
  const place = c.quiz[4]
  const target =
    place === '板书'
      ? document.querySelector('.class-board')
      : place === '例题'
        ? $('worked')
        : document.querySelectorAll('.class-term')[c.concepts.findIndex(([title]) => title === place)]
  if (!target) return
  if (target === $('worked')) target.querySelector('.attempt-steps').open = false
  target.classList.add('class-focus')
  target.tabIndex = -1
  if (!$('backToQuiz'))
    target.insertAdjacentHTML(
      'beforeend',
      btn('回到随堂题' + icon('arrow', 16), 'retryClass', 'text', 'id="backToQuiz"')
    )
  showClassPart(target)
}
handlers.revisitClass = () => {
  markClassPart('revisit')
  revisitClass(bySkill[args[0]])
}
handlers.retryClass = () => {
  resetClassQuiz()
  rememberClass(bySkill[args[0]], 'tryIt')
  const first = $('tryIt').querySelector('.class-choice')
  first.focus({ preventScroll: true })
  $('tryIt').scrollIntoView({ block: 'start' })
}
function showClassReply(id, ok, el) {
  const [, correct, , why, place] = notes[id].classroom.quiz
  for (const b of el.parentElement.children) {
    b.setAttribute('aria-pressed', b === el)
    b.classList.toggle('class-hit', b.dataset.act.endsWith(':1'))
    b.classList.toggle('class-miss', b === el && !ok)
    b.disabled = true
  }
  const reply = $('classReply')
  reply.className = ok ? 'class-right' : 'class-wrong'
  reply.innerHTML = `<strong>${ok ? icon('check', 18) + '答对了' : '正确的是「' + esc(correct) + '」'}</strong>
    <p>${esc(why)}</p>${!ok ? '<div class="actions">' + btn(icon('back', 15) + '回看' + (['板书', '例题'].includes(place) ? place : '「' + esc(place) + '」'), 'revisitClass', 'btn primary') + btn('再试一次', 'retryClass', 'text') + '</div>' : ''}`
  islandMath.typeset(reply)
  return reply
}
handlers.classPick = (id, right, el) => {
  if (route !== 'lesson' || args[0] !== id || !$('classReply') || el.disabled) return
  clearClassReview()
  const ok = right === '1'
  const reply = showClassReply(id, ok, el)
  markClassPart('tryIt', {
    id,
    ok,
    question: classQuestion(id),
    index: el === el.parentElement.firstElementChild ? 0 : 1,
  })
  const plan = dayPlan()
  if (ok && !flowOrigin() && plan?.rows.some((row) => row.kind === 'lecture' && row.s.id === id)) {
    ;(db.scratch[id] ??= {}).classDay = today()
    save()
  }
  rememberClass(bySkill[id], ok ? 'practice' : 'revisit')
  const end = ok ? reply.nextElementSibling : reply
  // Keep the question in view. Centering the explanation hides the first
  // lines under the sticky index on short screens.
  const overflow = end.getBoundingClientRect().bottom + 20 - innerHeight
  if (overflow > 0) window.scrollBy(0, Math.ceil(overflow))
}

function afterClass(s, n) {
  const stats = topicStats[s.id]
  const id = s.id
  return `<details class="class-after">
    <summary>${icon('book', 18)}本课资料与拓展${icon('down', 16)}</summary>
    ${
      changes[id]
        ? `<details class="class-fold" id="trial" tabindex="-1">
      <summary data-act="readPart:trial">${pixelArt('idea', 24)}<b>换个条件</b><small>动手验证</small>${icon('down', 15)}</summary>
      <div id="probeBody"></div></details>`
        : ''
    }
    ${labFor(s) || labTopics.some((list) => list.includes(id)) ? `<details class="class-fold"><summary>${pixelArt('flask', 24)}<b>配套实验</b>${icon('down', 15)}</summary><div class="related lab-links">${labButtons(s)}</div></details>` : ''}
    ${guideDoor(s)}
    <details class="class-fold" id="paperPiece" tabindex="-1">
      <summary data-act="readPart:paperPiece">${pixelArt('chart', 24)}<b>高考真题</b><small>考频与题解</small>${icon('down', 15)}</summary>
      <div class="paper-piece"><div class="frequency">${stats.hits} / ${stats.total} 份样卷涉及　·　主考点卷均 ${rankFmt(stats.average)} 分
      ${btn('统计口径', 'examMethod', 'text muted')}</div>${pairDoor(s)}${featuredQuestions(s)}</div>
    </details>
    <details class="class-fold"><summary>${pixelArt(s.code, 24)}<b>同章课程与练习</b><small>${esc(s.ch.title)}</small>${icon('down', 15)}</summary>${readMore(s)}</details>
    <div class="class-topics">
      ${btn(icon('repeat', 16) + '遮住讲解自测', 'flipStudy:' + id, 'text', 'id="unmask" aria-pressed="false"')}
      ${abilityButton(s)}${btn(icon('map', 17) + '海岛探索', 'go:' + tripRoute(s), 'text')}
    </div>
  </details>`
}
pages.lesson = (id) => {
  const s = bySkill[id],
    n = notes[id]
  if (!s || !n?.classroom) return jump('course', true)
  const origin = flowOrigin()
  const source = lessonMaterial(id)
  const path = lessonPath(s)
  const back =
    origin && origin.kind !== 'lesson'
      ? flowReturn(origin)
      : source && { label: source.label, act: 'backToMaterial' }
  $('app').innerHTML = `
    <div class="lessontrail">
      ${btn(icon('back', 16) + esc(back?.label || s.ch.book + ' · ' + s.ch.title), back?.act || 'go:course/' + s.code, 'text muted', 'id="readerBack"')}
      <span class="muted" id="recallBack" hidden>${subjects[s.sub]}　/　自测</span>
      <span id="lessonJournal">${journalButton(s.id)}</span>
    </div>
    ${recallCard(s, n, path)}
    <div id="preview">
      <div class="reader-head">
        ${pixelArt(s.code, 43)}
        <div><h1>${esc(s.name)}</h1>${readingExercise(s, origin) ? exerciseLead(s, origin) : ''}</div>
      </div>
      <div id="noteSlot">${journalText(id)}</div>
      ${readingBar(s, path)}
      ${classNotes(s, n)}
      ${workedExample(s, n)}
      ${tryInClass(s, n, path)}
      ${afterClass(s, n)}
    </div>`
  lessonScratch(s)
  const saved = classAttempt(id)
  if (saved) showClassReply(id, saved.ok, $('tryIt').querySelectorAll('.class-choice')[saved.index])
  restoreReasoning(s, args[1])
  const mark = history.state?.lessonPart
  const focus = ['insight', 'worked', 'tryIt', 'revisit'].includes(mark) ? mark : args[1]
  if (focus === 'revisit') {
    const root = $('preview')
    requestAnimationFrame(() => {
      if (root.isConnected) revisitClass(s)
    })
  }
  if (focus === 'peer') {
    readReasoning(s, 0, false)
    const el = document.querySelector('.peer-question')
    el.open = true
    requestAnimationFrame(() => {
      if (el.isConnected) el.scrollIntoView({ block: 'center' })
    })
  }
  if (focus === 'recall') $('unmask').click()
  const entry = focus === 'insight' && db.scratch[id]?.step ? 'classProof' : focus
  if (['insight', 'trial', 'worked', 'tryIt', 'paperPiece', 'classProof'].includes(entry)) {
    const node = $(entry)
    requestAnimationFrame(() => {
      if (node?.isConnected) showClassPart(node)
    })
  }
}
// Keep the page marker with the text, including keyboard and touch scrolling.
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
  $('classProof').hidden = false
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
handlers.foldProof = (id) => {
  readReasoning(bySkill[id], 0, true)
  $('classProof').hidden = true
  $('reasonStart').focus()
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
