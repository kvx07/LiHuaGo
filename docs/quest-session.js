'use strict'
// The answer sheet is local to one task. Navigation, a new tab and a page
// reload must never reshuffle an unfinished choice or erase use of a hint.
function questSession(s, n, block, i) {
  const v = tripState(s),
    node = $('questPage'),
    step = block.steps[i],
    q = step.q
  const key = tripQuestionKey(n, i, block.key)
  const old = v.tasks[key]
  // Ordinary practice and the island record the same question. A new
  // due date or a more recent ordinary attempt closes the previous review
  // without losing work that is still being edited or self-marked.
  if (
    q &&
    old?.result &&
    old.result !== 'grading' &&
    (old.attempt !== stat(q).attempts || (old.day < today() && due(q)))
  )
    delete v.tasks[key]
  const row = (v.tasks[key] ??= {})
  const written = q?.type === 'written',
    options = step.options,
    unit = step.unit || ''
  const numeric = !options && !written
  const hints = step.hints || []
  const mode = tripMode()
  const gradeKey = step.key ?? 0
  const final = () => ['correct', 'shown'].includes(row.result)
  const reviewing = () => final() || row.result === 'grading'
  const editable = () => !row.result
  const canRevise = () => editable() || row.result === 'wrong'
  const answered = () =>
    options
      ? Number.isInteger(row.value) && row.value >= 0 && row.value < options.length
      : written
        ? true
        : !!String(row.value ?? '').trim()
  const canPass = () => (n !== 7 ? tripTally(s, n, block, i) === 2 : row.solo)
  const cmd = (name, label, cls = 'btn', attr = '') =>
    `<button type="button" class="${cls}" data-quest="${name}" ${attr}>${label}</button>`
  function arrange() {
    if (
      options &&
      (!Array.isArray(row.order) ||
        row.order.length !== options.length ||
        new Set(row.order).size !== options.length ||
        row.order.some((a) => !Number.isInteger(a) || a < 0 || a >= options.length))
    )
      row.order = shuffle(options.map((_, j) => j))
  }
  arrange()
  save()
  const shape = () => (written ? '纸笔自评' : options ? '单项选择' : '数值填空')
  let clockId,
    started,
    milestone = ''
  function seconds() {
    return Math.max(
      0,
      Math.min(86400, (Number(row.time) || 0) + (started == null ? 0 : (performance.now() - started) / 1000))
    )
  }
  function timeLabel() {
    const display = $('questClock')
    if (display) display.textContent = elapsed(seconds())
  }
  function pause() {
    if (started != null) {
      row.time = Math.round(seconds() * 10) / 10
      started = null
    }
    clearInterval(clockId)
  }
  function start() {
    if (!editable() || document.hidden || started != null) return
    started = performance.now()
    if (mode === 'sprint') clockId = setInterval(timeLabel, 1000)
  }
  function visibility() {
    if (document.hidden) {
      pause()
      save()
    } else start()
  }
  function drawing() {
    if (q || n === 7) return block.figure(i, reviewing())
    const raw = typeof block.figure === 'function' ? block.figure(i, reviewing()) : block.figure
    return figureFrame(raw || '')
  }
  function input() {
    if (options)
      return `<div class="quest-choices" role="group" aria-label="选择答案">${row.order
        .map((a, j) => {
          const chosen = row.value === a,
            letter = 'ABCDEFGH'[j]
          const ok = reviewing() && a === gradeKey,
            err = row.result && chosen && a !== gradeKey
          const tone = ok ? 'right' : err ? 'wrong' : chosen ? 'selected' : ''
          const pick = cmd(
            'pick' + j,
            `<b>${letter}</b><span>${esc(options[a])}</span>${ok ? icon('check', 18) : err ? icon('x', 17) : ''}`,
            'quest-choice ' + tone,
            `aria-pressed="${chosen}" aria-keyshortcuts="${letter} ${j + 1}"${!canRevise() ? ' disabled' : ''}`
          )
          if (!editable() || n < 5) return pick
          const excluded = !!row.excluded?.includes(a)
          return `<div class="quest-option${excluded ? ' ruled' : ''}">${pick}${cmd('omit' + j, icon('strike', 17), 'quest-strike', `aria-label="划去或恢复选项 ${letter}" aria-pressed="${excluded}" aria-keyshortcuts="Shift+${letter}" title="排除选项 · Shift+${letter}"`)}</div>`
        })
        .join('')}</div>`
    if (written) {
      if (reviewing())
        return `<div class="quest-rubric">
          ${row.value ? `<div class="quest-script"><small>你的作答</small><p data-tex-skip>${esc(row.value)}</p></div>` : ''}
          <b>${final() ? '得分点核对' : '逐项核对，勾选自己写出的得分点'}</b>
          ${q.ans.points
            .map(
              (text, j) => `<label>
            <input type="checkbox" value="${j}" ${row.points?.includes(j) ? 'checked' : ''} ${final() ? 'disabled' : ''}>
            <span>${esc(text)}</span></label>`
            )
            .join('')}
          </div>`
      return `<label class="quest-written">
          <textarea id="questField" aria-label="写下推理过程" rows="5" maxlength="1600" placeholder="写下你的推理，也可以在纸上完成。">${esc(row.value)}</textarea>
          <small>下一步对照得分点自评，确认后再记录成绩。</small></label>`
    }
    return `<div class="quest-number"><input id="questField" aria-label="填写数值${unit ? '，单位为 ' + esc(unit) : ''}" inputmode="text" type="text" autocomplete="off" spellcheck="false" maxlength="96"
            placeholder="输入数值或分数" value="${esc(row.value)}" ${!canRevise() ? 'readonly' : ''}>${unit ? `<span>${esc(unit)}</span>` : ''}</div>`
  }
  const breakdown = () =>
    q && workedScenes[q.key] ? cmd('breakdown', icon('layers', 16) + '拆解这道题', 'text question-help') : ''
  function readAhead() {
    if (!row.hints || reviewing()) return ''
    return `<div class="quest-hints" id="questHints" tabindex="-1">
       ${hints
         .slice(0, row.hints)
         .map((text, j) => `<p><b>${['提示一', '提示二', '提示三'][j] || '提示'}</b>${esc(text)}</p>`)
         .join('')}${row.result === 'wrong' ? '' : breakdown()}</div>`
  }
  function hintButton() {
    if (!(hints.length > (row.hints || 0))) return ''
    const text = row.hints ? '再给一步' : '提示'
    return cmd(
      'hint',
      icon('bulb', 17) + `${text}${hints.length > 1 ? ` ${row.hints || 0}/${hints.length}` : ''}`,
      'text'
    )
  }
  function feedback() {
    if (!row.result || row.result === 'grading') return ''
    const correct = row.result === 'correct'
    const explain =
      row.result === 'wrong'
        ? options
          ? step.feedback?.[row.value]
          : step.feedback
        : options
          ? step.feedback?.[gradeKey]
          : null
    const explanation = step.why || step.explanation
    const success = reviewing() && correct
    const verdict = success
      ? row.help
        ? row.hints || row.reference
          ? '借助提示完成'
          : '订正正确'
        : written
          ? '自评已达标'
          : '独立答对'
      : row.result === 'shown'
        ? '对照解法'
        : written
          ? '还有遗漏'
          : row.result === 'wrong'
            ? '再检查一步'
            : '对照答案'
    const support = row.result === 'wrong' ? breakdown() : ''
    const fixed =
      reviewing() && numeric && (!success || String(row.value).trim() !== String(step.answer))
        ? `<div class="quest-number-key">参考值　<b>${esc(step.answer)} ${esc(unit)}</b></div>`
        : ''
    const correction = q && row.result === 'wrong' ? answerGuide(q, row) : ''
    const reason =
      correction ||
      (typeof explain === 'string' && explain !== explanation
        ? explain
        : !reviewing()
          ? numeric
            ? '核对题目要求的单位，检查是否把中间量当成了结果。'
            : '先回到题干，核对你用到的条件。'
          : '')
    return `<div role="status" class="quest-feedback ${success ? 'success' : 'rethink'}" id="questFeedback" tabindex="-1">
        <b>${icon(success ? 'check' : 'bulb', 17)}${verdict}</b>${fixed}
        ${reason ? `<p>${esc(reason)}</p>` : ''}
        ${reviewing() && explanation ? `<p>${esc(explanation)}</p>` : ''}
        ${support}
      </div>${q && reviewing() ? answerGuide(q, row) : ''}`
  }
  function footer() {
    const verified = final() && checkFooter(s, n, i, row)
    const reflect = () =>
      q && !won(q)
        ? `<details class="quest-reflect"><summary>${icon('pen', 15)}记录错因${icon('down', 14)}</summary>${correction(q)}</details>`
        : ''
    if (verified) return verified + reflect()
    const back = cmd('retry', icon('repeat', 15) + '独立重做', 'text')
    const reveal = cmd('show', '看解法', 'text muted')
    if (row.result === 'wrong')
      return `<div class="quest-response">${cmd('adjust', '再试一次' + icon('undo', 16), 'btn primary')}${hintButton()}${reveal}</div>`
    if (row.result === 'grading')
      return `<div class="quest-response">${cmd('assess', '确认自评' + icon('check', 17), 'btn primary')}${cmd('show', '未作答，看解法', 'text muted')}</div>`
    if (!final())
      return `<div class="quest-response">${cmd('answer', written ? '写完了，核对得分点' : '检查答案', 'btn primary', answered() ? '' : 'disabled')}${hintButton()}${!written ? reveal : ''}</div>`
    const remaining = block.steps.map((_, j) => j).filter((j) => tripTally(s, n, block, j) !== 2)
    const ahead = remaining.find((j) => j > i)
    const next = ahead ?? remaining.find((j) => j !== i)
    const later =
      n < 7
        ? btn('先到' + tripSteps[n + 1] + icon('right', 14), tripWhere(s, n + 1), 'text')
        : btn('返回现场', 'go:' + tripRoute(s), 'text')
    // Do not show the marked answer when the student asks to retry a gap.
    function destination(j) {
      if (n === 6 && stat(block.steps[j].q).attempts && !won(block.steps[j].q))
        return 'retry:' + block.steps[j].q.key
      if (n === 7 && tripTask(s, 7, j, block.key)?.weak)
        return 'tripRecover:' + s.id + ':' + tripQuestionKey(7, j, block.key)
      return 'go:' + tripRoute(s, n, j, block.key)
    }
    if ((n >= 6 && row.help) || row.result === 'shown') {
      const retry = cmd('retry', icon('repeat', 16) + '遮住解法重做', 'btn primary')
      const skip =
        next == null ? later : btn('稍后重做，先到下一题' + icon('right', 15), destination(next), 'text')
      return `<div class="quest-response">${retry}${skip}</div>` + reflect()
    }
    if (n === 7 && paperDone(s, block.key)) return examDebrief(s, block.match, back)
    if (q && won(q)) {
      const repair = afterReportRepair(q)
      if (repair) return repair
      const planned = plannedFollowup(s, q)
      if (planned)
        return `<p class="quest-next-note">${esc(planned.note)}</p>
        <div class="quest-response">${action(planned.label, planned.act)}</div>`
      if (i !== 4 && complete(s) && paperDone(s, v.paper?.key) && (!s.transfer || !due(s.transfer))) {
        const match = examMatches(s, { playable: true, items: [pastItems[v.paper.key]] })[0]
        if (match) return examDebrief(s, match, back)
      }
      if (complete(s) && next == null) return classFinish(s, i === 4)
      if (mode === 'sprint' && i === 3 && sprintReady(s) && !complete(s) && !placementStatus(s)) {
        const count = s.qs.length - done(s)
        return `<p class="quest-next-note">深入题已独立完成。可以换个情境检验方法，另有 ${count} 道未做的分阶题可选练。</p>
          <div class="quest-response">${stationAction(s, 6)}${btn('选练第 ' + (next + 1) + ' 题', destination(next), 'text')}${back}</div>`
      }
    }
    const label = next < i ? '补练第 ' + (next + 1) + ' 题' : n === 7 ? '变式迁移' : '下一题'
    const primary = next == null ? stationAction(s, n) : action(label, destination(next))
    return `<div class="quest-response">${primary}${q ? '' : back}</div>`
  }
  function showError(text) {
    const el = $('questError')
    el.textContent = text
    $('questField')?.focus()
  }
  function responseHTML() {
    const extra = questionKitButton() + (n >= 5 ? flowPadButton() : '') + (q ? star(q) : '')
    const assisted =
      row.help && !row.result && n >= 5
        ? '<p class="quest-aid">' +
          (row.reference ? '已查阅讲解' : row.hints ? '已用提示' : '订正中') +
          '，本次记为辅助练习。答完后可独立重做。</p>'
        : ''
    const name = n === 7 ? (mode === 'sprint' && !reviewing() ? '真题改编' : step.caption) : shape()
    return `<div class="quest-type"><small>${esc(name)}</small><span class="spacer"></span>
       ${mode === 'sprint' ? `<span class="quest-timer">${icon('time', 15)}<span id="questClock">${elapsed(seconds())}</span></span>` : ''}${extra}</div>
       <h3 tabindex="-1" id="questPrompt">${esc(step.prompt)}</h3>
       ${input()}${assisted}<p role="alert" id="questError"></p>
       ${readAhead()}${feedback()}${milestone}${footer()}${coachAction(s, n, i, row)}${final() ? sessionCue(s) : ''}`
  }
  function revealFocus(id) {
    const target = $(id)
    if (!target) return
    target.focus({ preventScroll: true })
    // Wait for the math observer. Explanations, self-marking and a newly
    // earned badge can all move the next action after the question redraw.
    requestAnimationFrame(() => {
      if (!target.isConnected || document.activeElement !== target) return
      const { top, bottom } = target.getBoundingClientRect()
      const button = id === 'questFeedback' && node.querySelector('.quest-response .primary')
      const end = button ? button.getBoundingClientRect().bottom : bottom
      if (top >= 12 && end <= innerHeight - 12) return
      const offset = top < 12 || end - top >= innerHeight - 36 ? top - 16 : end - innerHeight + 16
      window.scrollBy({ top: offset, behavior: 'instant' })
    })
  }
  function draw(focus) {
    const art = drawing()
    const intro =
      n === 7 && mode === 'sprint' && !reviewing()
        ? {
            title: i ? '变式迁移' : '真题挑战',
            lead: i
              ? '这次换了条件，独立判断原来的方法还能不能用。'
              : '两问均为教学改编。先自己选方法，原卷成绩单独记录。',
          }
        : block
    node.innerHTML = `
        ${checkBanner(s, n, i) || (n === 7 && paperDone(s, block.key) ? '' : tripStop(s, n, intro))}${missionOrigin(s, block)}
        ${tripIndex(s, n, block, i)}
        <div class="quest-columns${art ? '' : ' text-only'}">
         ${art ? `<div class="quest-illustration">${art}${missionTip(s, n, i)}</div>` : ''}
         <div class="quest-tutor">${responseHTML()}</div>
        </div>`
    markQuestSteps(s, n)
    if (focus) revealFocus(focus)
    start()
  }
  function note(ok, skipped, assess = false) {
    if (final() || (row.result === 'grading' && !assess && !skipped)) return
    pause()
    const help = !!row.help
    const solo = ok && !help
    const logged = row.result === 'wrong'
    const before = n >= 6 && solo && !logged ? achievementBefore() : null
    const result = ok ? 'correct' : skipped || assess ? 'shown' : 'wrong'
    row.result = result
    if (!logged) {
      row.day = today()
      row.tries = (row.tries || 0) + 1
      row.solo = !!row.solo || solo
      row.passed = !!row.passed || ok
      row.weak = !solo
      if (q) {
        const response = skipped ? '' : options ? String(options[row.value]) : String(row.value || '')
        row.attempt = (stat(q).attempts || 0) + 1
        record(q, ok, help, seconds(), 'mission', {
          attempt: row.attempt,
          skip: skipped,
          response: response.slice(0, 1600),
          points: written && !skipped ? row.points || [] : [],
        })
      } else logStudy('mission', solo, 1, s.sub)
      if (n === 7) {
        v.paper.started = true
        v.paper[i ? 'variant' : 'drill'] = solo
        if (paperDone(s, block.key)) v.passedPaper = block.key
      }
    }
    milestone = studyAchievement(before, s, n === 6 || n === 7)
    if (skipped) row.revealed = true
    save()
    if (!logged)
      harborSound.play(ok ? (canPass() && i === block.steps.length - 1 ? 'finish' : 'good') : 'bad')
    draw('questFeedback')
  }
  function answer() {
    if (!editable() || !answered()) return
    if (written) {
      pause()
      row.result = 'grading'
      row.points = []
      save()
      draw()
      const rubric = node.querySelector('.quest-rubric b')
      rubric.tabIndex = -1
      rubric.focus({ preventScroll: true })
      rubric.scrollIntoView({ block: 'start' })
      return
    }
    if (numeric && !Number.isFinite(parseNumber(row.value, unit)))
      return showError(
        '请检查数值，可写 1.5、3/2、√2 或 1.5×10^3。' +
          (unit ? '按题目标注的单位填数，或从单位栏选用其他可换算的单位。' : '本题只填数值。')
      )
    const ok = options
      ? row.value === gradeKey
      : grade({ type: 'number', ans: step.answer, unit, decimals: step.decimals }, row.value)
    note(ok, false)
  }
  function beginCorrection() {
    pause()
    milestone = ''
    delete row.result
    delete row.points
    row.time = 0
    row.help = true
  }
  function retry(adjust) {
    beginCorrection()
    if (!adjust) {
      row.help = false
      row.hints = 0
      delete row.reference
      delete row.excluded
      delete row.pad
      delete row.revealed
      delete row.order
      arrange()
    }
    if (!adjust || options) delete row.value
    save()
    draw('questPrompt')
    if (numeric) $('questField')?.select()
  }
  function hint() {
    if (reviewing() || !(hints.length > (row.hints || 0))) return
    row.hints = (row.hints || 0) + 1
    row.help = true
    save()
    draw('questHints')
  }
  function choose(j) {
    if (!canRevise() || !options || row.order[j] == null) return
    const a = row.order[j]
    const revising = row.result === 'wrong'
    if (revising) {
      if (a === row.value) return
      beginCorrection()
    }
    if (row.excluded) row.excluded = row.excluded.filter((index) => index !== a)
    row.value = a
    save()
    if (revising) {
      draw()
      node.querySelector('[data-quest="pick' + j + '"]').focus({ preventScroll: true })
      harborSound.play('tap')
      return
    }
    node.querySelectorAll('.quest-choice').forEach((el, k) => {
      if (k === j && el.parentElement.classList.contains('quest-option')) {
        el.parentElement.classList.remove('ruled')
        el.nextElementSibling.setAttribute('aria-pressed', 'false')
      }
      el.classList.toggle('selected', k === j)
      el.setAttribute('aria-pressed', String(k === j))
    })
    node.querySelector('[data-quest="answer"]').disabled = false
    harborSound.play('tap')
  }
  function omit(j) {
    if (n < 5 || !editable() || !options || row.order[j] == null) return
    const a = row.order[j]
    const old = row.excluded || []
    if (row.value === a) delete row.value
    row.excluded = old.includes(a) ? old.filter((index) => index !== a) : [...old, a]
    const target = node.querySelectorAll('.quest-option')[j]
    target.classList.toggle('ruled', row.excluded.includes(a))
    target.firstElementChild.setAttribute('aria-pressed', 'false')
    target.firstElementChild.classList.remove('selected')
    target.lastElementChild.setAttribute('aria-pressed', String(row.excluded.includes(a)))
    node.querySelector('[data-quest="answer"]').disabled = !answered()
    save()
  }
  function click(e) {
    const b = e.target.closest('[data-quest]')
    if (!b || b.disabled) return
    const name = b.dataset.quest
    if (name.startsWith('pick')) choose(+name.slice(4))
    else if (name.startsWith('omit')) omit(+name.slice(4))
    else if (name === 'answer') answer()
    else if (name === 'assess' && row.result === 'grading') note(grade(q, row.points), false, true)
    else if (name === 'retry') retry(false)
    else if (name === 'adjust') retry(true)
    else if (name === 'breakdown' && q && !reviewing()) {
      row.help = row.reference = true
      save()
      questionSteps(q, row.result === 'wrong' ? '回到原题订正' : '继续作答', () => {
        if (!node.isConnected) return
        if (row.result === 'wrong') retry(true)
        else {
          draw('questPrompt')
          $('questField')?.focus({ preventScroll: true })
        }
      })
    } else if (name === 'hint') hint()
    else if (name === 'show') note(false, true)
  }
  function change(e) {
    if (e.target.id === 'questField' && canRevise()) {
      // Keep the actual field, caret and IME in place as the student edits.
      if (row.result === 'wrong') {
        beginCorrection()
        const adjust = node.querySelector('[data-quest="adjust"]')
        adjust.dataset.quest = 'answer'
        adjust.textContent = '检查答案'
        $('questFeedback').querySelector('b').textContent = '订正中 · 这次按辅助练习记录'
        start()
      }
      row.value = e.target.value
      node.querySelector('[data-quest="answer"]').disabled = !answered()
      $('questError').textContent = ''
      save()
    } else if (e.target.type === 'checkbox' && row.result === 'grading') {
      row.points = [...node.querySelectorAll('.quest-rubric input:checked')].map((el) => +el.value)
      save()
    }
  }
  function shortcut(e) {
    if (
      e.defaultPrevented ||
      e.isComposing ||
      e.repeat ||
      $('modal').open ||
      e.ctrlKey ||
      e.metaKey ||
      e.altKey
    )
      return
    const typing = e.target.closest?.('input,textarea,select,[contenteditable]')
    if (e.key === 'Enter' && numeric && typing?.id === 'questField') {
      e.preventDefault()
      answer()
    } else if (!typing && options && canRevise() && /^[1-8a-h]$/i.test(e.key)) {
      e.preventDefault()
      const changeSelection = e.shiftKey && n >= 5 ? omit : choose
      changeSelection(
        'ABCDEFGH'.indexOf(e.key.toUpperCase()) < 0 ? +e.key - 1 : 'ABCDEFGH'.indexOf(e.key.toUpperCase())
      )
    } else if (
      e.key === 'Enter' &&
      !typing &&
      editable() &&
      answered() &&
      !e.target.closest?.('button,a,summary')
    ) {
      e.preventDefault()
      answer()
    }
  }
  node.addEventListener('click', click)
  node.addEventListener('input', change)
  document.addEventListener('visibilitychange', visibility)
  document.addEventListener('keydown', shortcut)
  window.addEventListener('pagehide', visibility)
  closeHarbor = () => {
    pause()
    if (db.voyages[s.id] === v && !row.result) save()
    node.removeEventListener('click', click)
    node.removeEventListener('input', change)
    document.removeEventListener('visibilitychange', visibility)
    document.removeEventListener('keydown', shortcut)
    window.removeEventListener('pagehide', visibility)
  }
  draw()
}
// Closing a set does not assign an unattempted challenge. Plans and
// report repairs have their own exits and take precedence over this one.
function classFinish(s, transfer) {
  const result = transfer
    ? '隔周迁移题已通过。'
    : s.qs.some((q) => q.type === 'written')
      ? '本课 4 题已通过，含纸笔自评。'
      : '本课 4 题已独立答对。'
  const outside = !scopeContains(s.code, s.sub)
  const challenge = tripWhere(s, 7)
  const early = ['school', 'preview', 'round1'].includes(goalPhase(s.sub))
  if (outside || !early || tripMode() === 'sprint') {
    const detail = outside ? '学习范围不变，可以接着做真题改编题。' : '接着用真题改编题检验方法。'
    return `<p class="quest-next-note">${result}${detail}</p>
      <div class="quest-response">${action('真题挑战', challenge)}${btn('回学习台', 'go:home', 'text')}</div>`
  }
  const step = deskOffer(lessonPlan()[0], activeStudy(), dayPlan())
  const label = step.lecture ? '学下一课' : step.label
  const continuing = step.act === challenge || step.act.startsWith(challenge + '/')
  const next = step.lecture
    ? '下一课是「' + step.name + '」。'
    : continuing
      ? step.desc
      : step.act === 'go:review'
        ? '可以先歇一歇。'
        : '接着完成「' + step.name + '」。'
  return `<p class="quest-next-note">${result}${esc(next)}</p>
    <div class="quest-response">${action(label, step.act)}
      ${continuing ? '' : btn('真题挑战' + icon('right', 14), challenge, 'text')}</div>`
}
// Finishing the two adapted questions and grading the actual original
// are separate events. Use the exact source that earned this result.
function examDebrief(s, match, retry) {
  const gap = exerciseGap(s)
  const { item } = match
  const other = examMatches(s, { playable: true }).find((a) => a.item !== item && !paperDone(s, a.item.key))
  const part = other && paperPart(s, other.item.key)
  const change = other && 'go:' + tripRoute(s, 7, part, other.item.key)
  const original = itemAct(item)
  const stretch =
    other && ((tripMode() === 'sprint' && other.level > match.level) || db.originals[item.key]?.correct)
  const note = gap
    ? '独立训练第 ' + (gap.level + 1) + ' 题「' + partName(gap) + '」还需独立完成。已通过的两问会保留。'
    : stretch
      ? '换到' + examLabel(other.item) + (part ? '，接着完成第二问。' : '，从第一问开始。')
      : '回到' + examLabel(item) + '，试着独立写出关键步骤。原卷成绩单独记录。'
  const primary = gap
    ? action('独立重做第 ' + (gap.level + 1) + ' 题', 'retry:' + gap.key)
    : stretch
      ? action(other.level > match.level ? '挑战进阶题' : '换一份材料', change)
      : action('研读原题', original)
  return `<div class="quest-followup">
      <b>两道改编题已通过</b>
      <p>${esc(note)}</p>
      <div class="quest-response">${primary}
        ${
          gap || stretch
            ? btn('研读原题' + icon('right', 14), original, 'text')
            : change
              ? btn('换一份材料' + icon('repeat', 15), change, 'text')
              : ''
        }
      </div>
    </div><div class="quest-response">
      ${btn('返回现场', 'go:' + tripRoute(s), 'text')}${retry}
    </div>`
}
