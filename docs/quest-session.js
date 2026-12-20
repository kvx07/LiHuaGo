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
            `aria-pressed="${chosen}" aria-keyshortcuts="${letter} ${j + 1}"${!editable() ? ' disabled' : ''}`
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
            placeholder="输入数值或分数" value="${esc(row.value)}" ${!editable() ? 'readonly' : ''}>${unit ? `<span>${esc(unit)}</span>` : ''}</div>`
  }
  function readAhead() {
    if (!row.hints || reviewing()) return ''
    return `<div class="quest-hints" id="questHints" tabindex="-1">
       ${hints
         .slice(0, row.hints)
         .map((text, j) => `<p><b>${['提示一', '提示二', '提示三'][j] || '提示'}</b>${esc(text)}</p>`)
         .join('')}</div>`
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
        ? '在提示下答对了'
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
    const fixed =
      reviewing() && numeric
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
      </div>${q && reviewing() ? answerGuide(q, row) : ''}`
  }
  function footer() {
    const verified = checkFooter(s, n, i, row)
    if (verified && final()) return verified + (q && !won(q) ? correction(q) : '')
    const back = cmd('retry', icon('repeat', 15) + '独立重做', 'text')
    const reveal = cmd('show', '看解法', 'text muted')
    if (row.result === 'wrong')
      return `<div class="quest-response">${cmd('adjust', '再试一次' + icon('undo', 16), 'btn primary')}${hintButton()}${reveal}</div>${verified}`
    if (row.result === 'grading')
      return `<div class="quest-response">${cmd('assess', '确认自评' + icon('check', 17), 'btn primary')}${cmd('show', '未作答，看解法', 'text muted')}</div>`
    if (!final())
      return `<div class="quest-response">${cmd('answer', written ? '写完了，核对得分点' : '检查答案', 'btn primary', answered() ? '' : 'disabled')}${hintButton()}${!written ? reveal : ''}</div>`
    const tail = i === block.steps.length - 1
    const remedial = block.steps.findIndex((_, j) => tripTally(s, n, block, j) !== 2)
    const next =
      tail && remedial < 0
        ? stationAction(s, n)
        : tail && remedial === i
          ? cmd('retry', icon('repeat', 16) + '遮住解法重做', 'btn primary')
          : action(
              tail ? '补练第 ' + (remedial + 1) + ' 题' : n === 7 ? '变式迁移' : '下一题',
              'go:' + tripRoute(s, n, tail ? remedial : i + 1, block.key)
            )
    if (n >= 6 && (row.help || row.result === 'shown') && !(tail && remedial === i)) {
      const nextIndex = tail ? remedial : i + 1
      const skip =
        nextIndex >= 0
          ? btn(
              '稍后重做，先到下一题' + icon('right', 15),
              'go:' + tripRoute(s, n, nextIndex, block.key),
              'text'
            )
          : stationAction(s, n)
      return (
        `<div class="quest-response">${cmd('retry', icon('repeat', 16) + '遮住解法重做', 'btn primary')}${skip}</div>` +
        (q && !won(q) ? correction(q) : '') +
        (n === 7 && tail ? examDebrief(s, block) : '')
      )
    }
    const alternative =
      tail && remedial === i
        ? n < 7
          ? btn('先到' + tripSteps[n + 1] + icon('right', 14), tripWhere(s, n + 1), 'text')
          : btn('返回现场', 'go:' + tripRoute(s), 'text')
        : back
    return (
      `<div class="quest-response">${next}${alternative}${q ? journalButton(q.key) : ''}</div>` +
      (q && !won(q) ? correction(q) : '') +
      (n === 7 && tail ? examDebrief(s, block) : '')
    )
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
    const name = n === 7 ? step.caption : shape()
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
    const rect = target.getBoundingClientRect()
    if (rect.bottom > innerHeight - 82 || rect.top < 0) target.scrollIntoView({ block: 'center' })
  }
  function draw(focus) {
    const art = drawing()
    node.innerHTML = `
        ${checkBanner(s, n, i) || tripStop(s, n, block)}${missionOrigin(s, block)}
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
        v.paper[i ? 'variant' : 'drill'] = row.solo
        if (v.paper.drill && v.paper.variant) v.passedPaper = block.key
      }
    }
    milestone = studyAchievement(before, s)
    row.result = result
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
      draw('questPrompt')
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
  function retry(adjust) {
    pause()
    milestone = ''
    delete row.result
    row.time = 0
    if (adjust) row.help = true
    else {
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
    delete row.points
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
    if (!editable() || !options || row.order[j] == null) return
    const a = row.order[j]
    if (row.excluded) row.excluded = row.excluded.filter((index) => index !== a)
    row.value = a
    save()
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
    else if (name === 'hint') hint()
    else if (name === 'show') note(false, true)
  }
  function change(e) {
    if (e.target.id === 'questField' && editable()) {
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
    } else if (!typing && options && editable() && /^[1-8a-h]$/i.test(e.key)) {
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
function examDebrief(s, block) {
  const v = tripState(s)
  const match = block.match
  const ready = v.paper?.drill && v.paper?.variant
  const next = examMatches(s, { playable: true }).find((a) => a.item !== match.item)
  return `<div class="quest-followup">
      <b>${ready ? '两问都已独立通过' : '还需脱离提示再做一次'}</b>
      <p>${ready ? '回到卷面，试着把刚才的判断写成完整的得分步骤。' : '把刚才用到的条件说给自己听，想想少了哪一句就不能这样做。'}</p>
      ${btn('研读原题' + icon('right', 16), itemAct(match.item), 'text')}
      ${next && ready ? btn('换一份材料' + icon('repeat', 16), 'go:' + tripRoute(s, 7, 0, next.item.key), 'text') : ''}
    </div>`
}
