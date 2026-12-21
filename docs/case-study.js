'use strict'
function caseReview(file, r) {
  const score = caseScore(file, r),
    alone = caseScore(file, r, true),
    pairs = file.tasks.map((q, i) => ({ q, i, points: partScore(q, r) }))
  const improve = pairs.find(({ q, i, points }) => points !== q.marks || r.help & (1 << i))
  const next = caseFiles[file.code + (file.alt ? 'a' : 'b')]
  const other = db.cases[next.id]
  const reviewed = other?.rounds
    ? `另一题最高 ${other.best} 分`
    : `另一题${r.completed + 3 > today() ? '将于 ' + dayStamp(r.completed + 3) + ' 提醒' : '已到复习日'}`
  return `<section class="case-outcome surface" id="caseReport" tabindex="-1">
     <div class="case-summary"><div><small>本次得分</small><div><strong>${score}</strong> / 12</div></div>
     <div><h2>${improve ? '再看第 ' + (improve.i + 1) + ' 问 · ' + esc(improve.q.s.name) : '四问都独立完成了'}</h2>
     <p>未用提示得 ${alone} 分　·　用时 ${caseElapsed(r)}　·　最高 ${r.best} 分${reviewed ? '　·　' + reviewed : ''}</p></div></div>
     <div class="case-scores">${pairs.map(({ q, i, points }) => btn(`<span>${i + 1}　${caseSteps[i]}${r.flags & (1 << i) ? ' ' + icon('flag', 13) : ''}</span><b>${points} / ${q.marks}</b><small>${r.help & (1 << i) ? '用过提示　' : ''}${elapsed(r.times[i] / 1000)}</small>`, 'caseGo:' + i, (q.marks === points && !(r.help & (1 << i)) ? 'good' : 'lost') + (r.pos === i ? ' current' : ''), 'aria-label="回看第 ' + (i + 1) + ' 问，得 ' + points + ' 分"')).join('')}</div>
     <div class="case-end"><div><div class="case-row"><small>解题顺序</small>${btn(icon('sheet', 16) + '四问连看', 'caseTrace', 'text case-trace-open')}</div><p>${esc(caseTrail(file))}</p></div>
       <div class="actions">${btn(icon('repeat', 16) + '重做', 'caseAgain', 'text')}${r.weak ? btn('去辨析', 'go:errors/checks/' + ss(), 'btn') : ''}${action(other?.status === 'done' ? '对照另一题' : hasCaseWork(other) ? '继续另一题' : file.alt ? '分步跟练' : '换条件再练', casePath(next))}</div></div>
    </section>`
}
// 参考结果按题设保留末尾的零，原始答案仍用于评分，作答记录保留学生的写法。
function caseAnswerText(q) {
  if (q.type !== 'number' || !Number.isInteger(q.decimals)) return answerText(q)
  return answerText({ ...q, ans: q.ans.toFixed(q.decimals) })
}
function caseResponse(q, r) {
  const v = r.draft[q.key]
  return q.type === 'pick'
    ? q.ans[v] || '未选'
    : q.type === 'number'
      ? v?.trim()
        ? v.trim() + (q.unit && !v.trim().endsWith(q.unit) ? ' ' + q.unit : '')
        : '未填'
      : v?.trim() || (r.paper ? '纸上作答' : '未作答')
}
function caseMenu(file, r) {
  return file.tasks
    .map((q, i) => {
      const checked = r.checked & (1 << i),
        flagged = r.flags & (1 << i)
      // 跳问确认后，分数、颜色和读屏标签都要等前问确认后再揭示。
      let level = '',
        label = `${q.marks} 分`
      if (caseStudyOpen(r, i)) {
        const marks = partScore(q, r)
        level = marks === q.marks ? 'good' : 'lost'
        label = `${marks} / ${q.marks} 分`
      } else if (checked) label = '已确认'
      else if (caseAnswered(q, r)) {
        level = 'filled'
        label = '已答'
      }
      return btn(
        `<b>${i + 1}　${caseSteps[i]}</b><small>${flagged ? icon('flag', 12) : ''}${label}</small>`,
        'caseGo:' + i,
        level + (i === r.pos ? ' current' : ''),
        `aria-label="第 ${i + 1} 问，${caseSteps[i]}，${label}${flagged ? '，已标记' : ''}" ${i === r.pos ? 'aria-current="step"' : ''}`
      )
    })
    .join('')
}
function caseBacklog(file, r) {
  if (!r.pos) return ''
  const rows = file.tasks
    .slice(0, r.pos)
    .map((q, i) => {
      const spot = caseStudyOpen(r, i),
        answer = caseResponse(q, r)
      return `<div><span>${i + 1}</span><p><b>${esc(spot ? caseThreads[file.code][i] : caseSteps[i])}</b>　${esc(answer)}</p>${spot && partScore(q, r) !== q.marks ? `<small>核对后　${caseAnswerText(q)}</small>` : ''}</div>`
    })
    .join('')
  return `<details class="case-recall"${r.pos >= 2 ? ' open' : ''}><summary>前面写了什么${icon('down', 15)}</summary>${rows}</details>`
}
function caseFeedback(file, r) {
  const i = r.pos
  if (!caseStudyOpen(r)) {
    const pending = file.tasks.findIndex((_, j) => j < i && !(r.checked & (1 << j)))
    return `<div id="caseReply" tabindex="-1" class="case-pending">
      <b>已确认本问</b>
      <p>请先完成第 ${pending + 1} 问。前面各问都确认后，即可查看本问得分和解析。</p></div>`
  }
  const q = file.tasks[i],
    marks = partScore(q, r),
    full = marks === q.marks
  return `<div id="caseReply" tabindex="-1" class="${full ? 'hit' : 'revise'}">
    <div class="case-row"><b>${icon(full ? 'check' : 'pen', 17)}${full ? '这一步正确' : q.type === 'written' ? '对照评分点' : '回看这一步'}</b>
    <small>${marks} / ${q.marks} 分${r.help & (1 << i) ? '　·　用过提示' : ''}</small></div>
    ${q.type === 'number' ? `<div class="case-result">参考结果　<b>${caseAnswerText(q)}</b></div>` : ''}
    <p>${esc(q.solution)}</p>${btn(icon('sheet', 16) + '看本问推导图', 'caseProof', 'text case-proof')}</div>
    <div class="case-links">${btn(icon('book', 16) + esc(q.s.name), 'go:lesson/' + q.s.id, 'text')}${pairDoorSmall(q)}${journalButton(file.id)}</div>`
}
function pairDoorSmall(q) {
  return comparisons[q.s.id]
    ? btn('真题对读' + icon('right', 15), 'go:pairs/' + q.s.sub + '/' + q.s.id, 'text')
    : ''
}
function caseMode(file, r) {
  if (r.status === 'done') return ''
  if (r.status === 'mark')
    return `<div class="case-state"><span>${icon('pen', 17)}自评</span>作答已锁定，按第四问的 4 个得分点核对。</div>`
  const coached = r.mode === 'coach'
  const desc = coached ? '每问可以看提示，按顺序确认后查看解析。' : '四问都能改答，整题提交后再看解析。'
  const buttons = [
    ['coach', '分步练'],
    ['exam', '独立练'],
  ]
    .map(([k, label]) =>
      btn(label, 'caseMode:' + k, k === r.mode ? 'active' : '', `aria-pressed="${k === r.mode}"`)
    )
    .join('')
  const fixed = r.checked || r.help
  return `<div class="case-state">${fixed ? '<span>' + icon('book', 15) + '分步练</span>' : `<div class="segments">${buttons}</div>`}<small>${desc}</small>
   <span class="case-clock">${icon('time', 16)}<span id="caseClock">${caseElapsed(r)}</span></span></div>`
}
function caseActions(file, r) {
  const i = r.pos,
    q = file.tasks[i],
    mark = r.status === 'mark'
  if (mark)
    return `<div class="case-actions">${btn('确认自评' + icon('check', 16), 'caseConfirmMark', 'btn primary')}</div>`
  const locked = r.checked & (1 << i),
    done = r.status === 'done'
  const prev = i > 0 ? btn(icon('back', 16) + '上一问', 'caseGo:' + (i - 1), 'text muted') : ''
  const next = btn('下一问' + icon('arrow', 16), 'caseGo:' + (i + 1), 'btn')
  if (done)
    return `<div class="case-actions">${prev}${btn('查看总分', 'caseTop', 'text')}${i < 3 ? next : ''}</div>`
  if (locked) {
    const pending = file.tasks.findIndex((_, j) => j < i && !(r.checked & (1 << j)))
    const onward =
      pending < 0
        ? action('继续作答', 'caseNext')
        : action('去第 ' + (pending + 1) + ' 问', 'caseGo:' + pending)
    return `<div class="case-actions">${prev}${onward}</div>`
  }
  if (r.mode === 'exam')
    return `<div class="case-actions">${prev}${i < 3 ? btn('检查交卷', 'caseSubmit', 'text') + action('下一问', 'caseGo:' + (i + 1)) : action('检查交卷', 'caseSubmit')}</div>`
  return `<div class="case-actions">${r.help & (1 << i) ? '' : btn(icon('bulb', 17) + '给点提示', 'caseClue', 'text')}${action(q.type === 'written' ? '核对得分点' : '确认答案', 'caseLock')}</div>`
}
function caseClueText(file, r) {
  // 跳问时，先保留对前问的判断，避免从后续提示反推出功的正负或缩合产物。
  if (file.code === 'P05' && r.pos === 1 && !(r.checked & 1))
    return '把入射前的加速区单独画出。先判断电场做功的正负，再用题给比荷联系电压和速率。'
  if (file.code === 'C09' && r.pos === 2 && !(r.checked & 1))
    return '先用第一问判断缩合时脱去什么，再按第二问的连接次数核算质量。'
  return file.tasks[r.pos].hint
}
function casePrompt(file, r) {
  const i = r.pos,
    q = file.tasks[i],
    locked = !!(r.checked & (1 << i)),
    mask = 1 << i
  const mark = r.status === 'mark'
  const editable = r.status === 'solve' && !locked
  const waiting = locked && !caseStudyOpen(r)
  const answer =
    q.type === 'written' && waiting
      ? '<div class="written"><label for="answer">你的作答</label><textarea id="answer" readonly>' +
        esc(r.draft[q.key] || '') +
        '</textarea></div>'
      : q.type === 'pick'
        ? probeOptions({ options: q.ans }, pairOrders[r.seed])
        : entry({ ...r, revealed: { [q.key]: mark } }, q, locked ? { points: r.marked[q.key] || [] } : null)
  return `<div class="case-current">
    ${r.status === 'solve' ? `<div id="caseMenu" class="case-menu">${caseMenu(file, r)}</div>` : ''}
    <section class="surface case-work" id="caseQuestion" tabindex="-1">
     <div class="case-row"><b>第 ${i + 1} 问 · ${label(q)}</b>${btn(icon('sheet', 15) + '材料', 'casePeek', 'text case-peek')}
      ${editable ? btn(icon('flag', 15) + (r.flags & mask ? '已标记' : '标记'), 'caseFlag', 'text case-flag', `aria-pressed="${!!(r.flags & mask)}"`) : waiting ? '' : `<small>${q.marks} 分</small>`}
     </div>
     <h2>${esc(q.text)}</h2>
     ${!locked && r.help & mask ? `<div class="case-hint" role="status">${icon('bulb', 18)}<p>${esc(caseClueText(file, r))}</p></div>` : ''}
     ${answer}
     ${q.type === 'written' && editable ? `<label class="toggle case-paper"><input type="checkbox" id="caseOnPaper" ${r.paper ? 'checked' : ''}>已在纸上或草稿区作答</label>` : ''}
     ${locked ? caseFeedback(file, r) : ''}
     ${caseActions(file, r)}
    </section>
    </div>`
}
function caseLayout(file, r) {
  return `<div class="lessontrail">${btn(icon('back', 16) + '全部综合题', 'go:cases/' + file.sub, 'text muted')}${btn(icon('sheet', 16) + '纸笔练习', 'printCase', 'text')}</div>
    <div class="case-title">${pixelArt(file.tasks[0].s.code, 43)}<div><small>${esc(links[file.i].name)}　/　${file.code.slice(1)}${file.alt ? 'B' : 'A'}</small><h1>${esc(caseReadingTitle(file))}</h1></div></div>
    ${caseMode(file, r)}${r.status === 'done' ? caseReview(file, r) : ''}
    <div class="case-desk">
     <section class="surface case-reference" id="caseRef">
      <div class="case-row"><h2>共用材料</h2>${btn(icon('pen', 16) + '草稿纸', 'caseScratch', 'text')}</div>
      <p>${esc(file.setup)}</p>
      ${caseStudyPanel(file, r)}
      ${caseBacklog(file, r)}
     </section>${casePrompt(file, r)}
    </div>`
}
function focusCase(id, force = false) {
  const el = $(id)
  if (!el) return
  const box = el.getBoundingClientRect()
  el.focus({ preventScroll: true })
  if (force || box.top < 75 || box.bottom > innerHeight - 12) el.scrollIntoView({ block: 'start' })
}
function paintCase(focus = '') {
  if (!liveCase) return
  const { file, r } = liveCase,
    q = file.tasks[r.pos]
  $('app').innerHTML = caseLayout(file, r)
  keepStudyMeasures($('app'))
  function update() {
    saveCase()
    if ($('caseMenu')) $('caseMenu').innerHTML = caseMenu(file, r)
  }
  if (q.type === 'pick') {
    const group = $('caseQuestion')
    const buttons = Array.from(group.querySelectorAll('[data-forecast]'))
    const select = () =>
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.forecast === r.draft[q.key])))
    select()
    if (r.checked & 1) markForecast(group, { options: q.ans, key: 0 }, r.draft[q.key])
    else
      for (const button of buttons)
        button.onclick = () => {
          r.draft[q.key] = +button.dataset.forecast
          select()
          update()
        }
  } else if (!(r.checked & (1 << r.pos))) {
    wireAnswers(r, q, update)
    if ($('caseOnPaper'))
      $('caseOnPaper').onchange = (e) => {
        r.paper = e.target.checked
        update()
      }
  }
  casePlay()
  if (focus) focusCase(focus)
}
function showCase(file) {
  document.title = plainMath(caseReadingTitle(file)) + ' · 跨章综合题 · 理化岛'
  const r = db.cases[file.id] || blankCase(file)
  // 旧版允许跳到第四问直接自评。恢复时保留草稿，先完成前三问再显示评分点。
  if (r.status === 'mark' && !caseStudyOpen(r, 2)) r.status = 'solve'
  liveCase = { file, r, at: 0 }
  paintCase()
}
function caseMove(i, focus = true, stage) {
  if (!liveCase || ![0, 1, 2, 3].includes(i) || liveCase.r.status === 'mark') return
  casePause()
  liveCase.r.pos = i
  if (liveCase.r.status === 'done' && [1, 2, 3].includes(stage)) rememberCaseView(liveCase.r, stage)
  saveCase()
  paintCase(focus ? 'caseQuestion' : '')
}
handlers.caseGo = (k) => caseMove(+k)
handlers.caseNext = () => {
  const r = liveCase.r
  for (let step = 1; step <= 4; step++) {
    const j = (r.pos + step) % 4
    if (!(r.checked & (1 << j))) return caseMove(j)
  }
}
handlers.caseTop = () => focusCase('caseReport', true)
handlers.caseMode = (k) => {
  const { r } = liveCase
  if (r.status !== 'solve' || r.checked || r.help || k === r.mode) return
  r.mode = k
  saveCase()
  paintCase()
}
handlers.caseFlag = () => {
  const { r } = liveCase
  r.flags ^= 1 << r.pos
  saveCase()
  paintCase()
  document.querySelector('.case-flag')?.focus({ preventScroll: true })
}
handlers.caseClue = () => {
  const { r } = liveCase
  if (r.mode !== 'coach' || r.status !== 'solve') return
  r.help |= 1 << r.pos
  saveCase()
  paintCase('caseQuestion')
}
handlers.caseProof = () => {
  if (!liveCase || !caseStudyOpen(liveCase.r)) return
  const plate = $('caseRef').querySelector('.study-plate')
  const proof = plate.querySelector('[data-act="studyLayer:3"]')
  if (!proof) return
  proof.click()
  if (matchMedia('(max-width:820px)').matches) {
    handlers.casePeek()
    const current = $('modal').querySelector('.study-plate')
    current.scrollIntoView({ block: 'center' })
    current.querySelector('[aria-current="step"]').focus({ preventScroll: true })
    return
  }
  plate.scrollIntoView({ block: 'center' })
  plate.querySelector('[aria-current="step"]').focus({ preventScroll: true })
}
handlers.casePeek = () => {
  if (!liveCase) return
  const { file, r } = liveCase
  pop(
    '第 ' + (r.pos + 1) + ' 问 · 共用材料',
    `<section class="case-reference case-peek-ref"><p>${esc(file.setup)}</p>${caseStudyPanel(file, r)}${caseBacklog(file, r)}<div class="case-actions">${btn('草稿纸', 'caseScratch', 'text')}${btn('返回本问', 'close', 'btn primary')}</div></section>`
  )
  keepStudyMeasures($('modal'))
  carrySites($('caseRef'), $('modal'))
}
handlers.caseScratch = () =>
  showDrawing(
    document.querySelector('#modal[open] .case-peek-ref .artboard svg') ||
      document.querySelector('#caseRef .artboard svg'),
    'grid'
  )
handlers.caseLock = () => {
  const { file, r } = liveCase,
    q = file.tasks[r.pos]
  if (r.mode !== 'coach' || r.status !== 'solve' || r.checked & (1 << r.pos)) return
  // 末问的评分点常直接包含前问的数值。允许跳问写草稿，确认前面三问后再核分。
  if (r.pos === 3 && !caseStudyOpen(r, 2)) {
    const pending = file.tasks.findIndex((_, j) => !(r.checked & (1 << j)))
    pop(
      '先核对前面的作答',
      `<p>第四问的评分点会用到前面的结果。已写下的内容会保留，确认前三问后再回来核分。</p>
      <div class="actions">${btn('继续写', 'close', 'text')}${action('去第 ' + (pending + 1) + ' 问', 'caseEdit:' + pending)}</div>`
    )
    return
  }
  if (q.type === 'number' && r.draft[q.key]?.trim() && !numberMessage(q, true)) {
    $('answer').focus()
    return
  }
  if (!caseAnswered(q, r)) {
    const skip = r.pos && !caseStudyOpen(r, r.pos - 1) ? '确认跳过' : '跳过并看解析'
    pop(
      '还没写下答案',
      `<p>${q.type === 'written' ? '如果已在纸上推导，勾选「已在纸上或草稿区作答」后按步骤自评。' : '可以先看提示，或把这一步留到最后再做。'}</p><div class="actions">${btn(skip, 'caseSkip', 'btn')}${action('继续作答', 'close')}</div>`
    )
    return
  }
  casePause()
  if (r.pos === 3) r.status = 'mark'
  else caseLock(file, r, r.pos)
  saveCase()
  paintCase(r.status === 'done' ? 'caseReport' : r.status === 'mark' ? 'caseQuestion' : 'caseReply')
}
handlers.caseSkip = () => {
  const { file, r } = liveCase
  if (r.status !== 'solve' || r.mode !== 'coach' || r.checked & (1 << r.pos)) return
  closePop()
  casePause()
  caseLock(file, r, r.pos)
  saveCase()
  paintCase(r.status === 'done' ? 'caseReport' : 'caseReply')
}
handlers.caseSubmit = () => {
  const { file, r } = liveCase
  if (r.status !== 'solve' || r.mode !== 'exam') return
  const invalid = file.tasks.findIndex(
    (q) => q.type === 'number' && r.draft[q.key]?.trim() && !caseAnswered(q, r)
  )
  if (invalid !== -1) {
    caseMove(invalid)
    numberMessage(file.tasks[invalid], true)
    $('answer').focus()
    return
  }
  const missing = file.tasks.filter((q) => !caseAnswered(q, r))
  pop(
    '检查四问',
    `<p>${missing.length ? '还有 ' + missing.length + ' 问未作答，空白按零分计。' : '四问均已作答。'}确认后锁定答案，第四问按得分点自评。</p>
    <div class="case-prefinal">${file.tasks.map((q, j) => btn(`<span>${j + 1}</span><span>${esc(caseResponse(q, r))}</span>${r.flags & (1 << j) ? icon('flag', 16) : ''}${icon('right', 16)}`, 'caseEdit:' + j, 'case-line')).join('')}</div>
   <div class="actions">${btn('返回修改', 'close', 'text')}${action('确认交卷', 'caseFinish')}</div>`
  )
}
handlers.caseEdit = (i) => {
  closePop()
  caseMove(+i)
}
handlers.caseFinish = () => {
  const { file, r } = liveCase
  if (r.status !== 'solve' || r.mode !== 'exam') return
  casePause()
  closePop()
  for (let i = 0; i < 3; i++) caseLock(file, r, i)
  r.pos = 3
  if (caseAnswered(file.tasks[3], r)) r.status = 'mark'
  else caseLock(file, r, 3)
  saveCase()
  paintCase(r.status === 'mark' ? 'caseQuestion' : 'caseReport')
}
handlers.caseConfirmMark = () => {
  const { file, r } = liveCase
  if (r.status !== 'mark') return
  if (!r.marked[file.tasks[3].key]?.length) {
    pop(
      '第四问计 0 分',
      `<p>还没有勾选要点。等价推导同样可以计分。</p><div class="actions">${btn('再核对一下', 'close', 'text')}${action('确认 0 分', 'caseSaveMark')}</div>`
    )
    return
  }
  handlers.caseSaveMark()
}
handlers.caseSaveMark = () => {
  const { file, r } = liveCase
  if (r.status !== 'mark') return
  closePop()
  r.status = 'solve'
  caseLock(file, r, 3)
  saveCase()
  paintCase(r.status === 'done' ? 'caseReport' : 'caseReply')
}
handlers.caseAgain = () => {
  pop(
    '重做这道综合题',
    `<p>本次作答和草稿会被替换。保留最高分、完成次数、笔记和待订正项。</p><div class="actions">${btn('返回复盘', 'close', 'text')}${btn('分步练', 'resetCase:coach', 'btn')}${action('独立练', 'resetCase:exam')}</div>`
  )
}
handlers.resetCase = (mode) => {
  if (!liveCase || liveCase.r.status !== 'done') return
  closePop()
  const { file, r } = liveCase
  liveCase.r = blankCase(file, r)
  liveCase.r.mode = mode
  saveCase()
  paintCase()
  window.scrollTo(0, 0)
}
document.addEventListener('keydown', (e) => {
  if (
    !liveCase ||
    $('modal').open ||
    e.repeat ||
    e.isComposing ||
    e.metaKey ||
    e.ctrlKey ||
    e.altKey ||
    e.shiftKey
  )
    return
  const { r } = liveCase
  if (r.status !== 'solve' || r.checked & (1 << r.pos)) return
  if (e.target === $('answer') && e.target.tagName === 'INPUT' && e.key === 'Enter') {
    e.preventDefault()
    if (r.mode === 'coach') handlers.caseLock()
    else if (numberMessage(liveCase.file.tasks[r.pos], true)) caseMove(r.pos + 1)
    return
  }
  if (e.target.closest('input,textarea,select,a,summary')) return
  const k = e.key.toUpperCase()
  if (!r.pos && /^[ABC123]$/.test(k)) {
    e.preventDefault()
    const i = 'ABC'.includes(k) ? 'ABC'.indexOf(k) : Number(k) - 1
    $('caseQuestion').querySelectorAll('[data-forecast]')[i].click()
  }
})
