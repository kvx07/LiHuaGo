'use strict'
function entry(run, q, out) {
  const draft = run.draft[q.key],
    saved = out ? ' disabled' : ''
  if (q.type === 'pick') {
    const strokes = run.ruledOut?.[q.key] || []
    return (
      '<div class="answer-intro"><b>' +
      (out ? '选项对照' : '选出一项') +
      '</b>' +
      (out ? '' : '<small>' + icon('strike', 15) + ' 可划去干扰项</small>') +
      '</div>' +
      '<div class="options" role="group" aria-label="选项">' +
      run.order[q.key]
        .map((a, i) => {
          const active = draft === a && !out?.skip,
            letter = 'ABCD'[i]
          const tone = out ? (a === 0 ? 'right' : active ? 'bad' : '') : active ? 'selected' : ''
          const excluded = !out && strokes.includes(a)
          return (
            '<div class="choice' +
            (excluded ? ' excluded' : '') +
            '">' +
            btn(
              '<span>' +
                letter +
                '</span><div>' +
                esc(q.ans[a]) +
                '</div>' +
                (tone === 'right' ? icon('check') : tone === 'bad' ? icon('x') : ''),
              'pick:' + a,
              'option ' + tone,
              'aria-pressed="' + active + '" aria-keyshortcuts="' + letter + ' ' + (i + 1) + '"' + saved
            ) +
            (!out
              ? btn(
                  icon('strike', 17),
                  'exclude:' + a,
                  'exclude',
                  'aria-pressed="' +
                    excluded +
                    '" aria-label="排除或恢复选项 ' +
                    letter +
                    '" title="排除或恢复选项 ' +
                    letter +
                    '"'
                )
              : '') +
            '</div>'
          )
        })
        .join('') +
      '</div>'
    )
  }
  if (q.type === 'number') {
    return (
      '<div class="numeric"><div class="answer-intro"><label for="answer"><b>填写数值</b></label><small>' +
      esc(
        q.rounding ||
          (q.unit === '%'
            ? '填百分号前的数'
            : q.unit?.startsWith('×')
              ? '只填系数'
              : q.unit
                ? '单位已标出'
                : '直接填数')
      ) +
      '</small></div><div class="value-slot"><input id="answer" type="text" autocapitalize="none" autocomplete="off" inputmode="decimal" maxlength="64" aria-describedby="numberHelp" placeholder="输入答案" value="' +
      esc(draft) +
      '" ' +
      saved +
      '>' +
      (q.unit ? '<span class="answer-unit">' + esc(q.unit) + '</span>' : '') +
      '</div>' +
      (!out
        ? '<div class="mathpad">' +
          btn('±', 'numkey:sign', '', 'aria-label="切换正负号"') +
          btn('a / b', 'numkey:fraction', '', 'aria-label="输入分数线"') +
          btn('×10<sup>n</sup>', 'numkey:power', '', 'aria-label="输入科学计数法"') +
          btn('清空', 'numkey:empty', 'clear-number') +
          '</div>'
        : '') +
      '<div id="numberHelp" aria-live="polite"></div></div>'
    )
  }
  const locked = run.revealed[q.key] || out
  let html =
    '<div class="written"><div class="answer-intro"><label for="answer"><b>' +
    (locked ? '你的作答' : '写下关键步骤') +
    '</b></label><small>' +
    (locked ? '已锁定' : '也可在纸上完成') +
    '</small></div>' +
    '<textarea id="answer" maxlength="1600" placeholder="' +
    (locked
      ? out?.skip
        ? '本题已跳过'
        : '请对照纸上的作答核对要点'
      : '写出依据、列式和结论，完成后逐点核对。') +
    '" ' +
    (locked ? 'readonly' : '') +
    '>' +
    esc(draft) +
    '</textarea>' +
    (!locked
      ? '<div class="writing-tip"><small id="charCount">' +
        (draft?.length || 0) +
        ' / 1600</small><small>提交后按得分点自评</small></div>'
      : '') +
    '</div>'
  if (locked) {
    const points = out?.points ?? run.marked?.[q.key] ?? []
    html +=
      '<div class="rubric"><div class="answer-intro"><strong>按得分点自评</strong><small id="pointCount">' +
      points.length +
      ' / ' +
      q.ans.points.length +
      '</small></div>' +
      '<p class="muted">只勾选已独立写出的步骤，等价解法也可计入。</p>' +
      q.ans.points
        .map(
          (p, i) =>
            '<label><input type="checkbox" name="point" value="' +
            i +
            '" ' +
            (points.includes(i) ? 'checked' : '') +
            saved +
            '><span>' +
            esc(p) +
            '</span></label>'
        )
        .join('') +
      '</div>'
  }
  return html
}
function updateChoices() {
  const r = currentRun(),
    q = currentQ()
  if (!r || r.results[q.key]) return
  for (const b of document.querySelectorAll('.options .choice')) {
    const opt = b.querySelector('.option'),
      off = b.querySelector('.exclude')
    const index = +opt.dataset.act.split(':')[1]
    const active = r.draft[q.key] === index
    const excluded = !!r.ruledOut?.[q.key]?.includes(index)
    opt.classList.toggle('selected', active)
    opt.setAttribute('aria-pressed', String(active))
    b.classList.toggle('excluded', excluded)
    off.setAttribute('aria-pressed', String(excluded))
  }
  save()
  if (r.deferred) refreshPaper()
}
handlers.pick = (a) => {
  const run = currentRun(),
    q = currentQ()
  if (run.results[q.key]) return
  if (run.ruledOut?.[q.key]) run.ruledOut[q.key] = run.ruledOut[q.key].filter((i) => i !== +a)
  run.draft[q.key] = +a
  updateChoices()
}
handlers.exclude = (a) => {
  const r = currentRun(),
    q = currentQ()
  if (r.results[q.key]) return
  r.ruledOut ??= {}
  const old = r.ruledOut[q.key] || []
  if (r.draft[q.key] === +a) delete r.draft[q.key]
  r.ruledOut[q.key] = old.includes(+a) ? old.filter((i) => i !== +a) : [...old, +a]
  updateChoices()
}
function numberMessage(q, submit = false) {
  const input = $('answer'),
    state = $('numberHelp')
  const text = input.value.trim(),
    n = parseNumber(text, q.unit)
  const showError = !Number.isFinite(n) && submit
  input.setAttribute('aria-invalid', String(showError))
  state.classList.toggle('input-error', showError)
  if (showError)
    state.textContent =
      '请检查数值，可写 0.25、1/4、√2 或 2.5×10^-1。' +
      (q.unit ? '按题目标注的单位填数，或从单位栏选用其他可换算的单位。' : '本题只填数值。')
  else if (Number.isFinite(n) && q.rounding && Number.isFinite(reportedValue(q, n)))
    state.textContent = '按题意计为 ' + reportedValue(q, n).toFixed(q.decimals) + (q.unit ? ' ' + q.unit : '')
  else if (Number.isFinite(n) && (/[eE]/.test(text) || Number(text) !== n))
    state.textContent = '读作 ' + Number(n.toPrecision(10)) + (q.unit ? ' ' + q.unit : '')
  else state.textContent = input.disabled ? '' : '支持小数、分数、根号和科学计数法'
  return Number.isFinite(n)
}
handlers.numkey = (op) => {
  const input = $('answer')
  if (!input || input.disabled) return
  const before = input.value
  const a = input.selectionStart ?? before.length
  const b = input.selectionEnd ?? a
  if (op === 'empty') input.value = ''
  else if (op === 'sign') {
    const caret = Math.max(a, b)
    const prefix = before.slice(0, caret)
    const pos =
      Math.max(prefix.lastIndexOf('^'), prefix.toLowerCase().lastIndexOf('e'), prefix.lastIndexOf('/')) + 1
    const sign = before[pos]
    input.setRangeText(
      sign === '-' || sign === '−' ? '' : '-',
      pos,
      pos + (['+', '-', '−'].includes(sign) ? 1 : 0),
      'preserve'
    )
    if (caret === pos) input.setSelectionRange(pos + 1, pos + 1)
  } else {
    const text = op === 'fraction' ? '/' : '×10^'
    if (before.length - (b - a) + text.length > 64) return
    input.setRangeText(text, a, b, 'end')
  }
  input.focus({ preventScroll: true })
  input.dispatchEvent(new Event('input', { bubbles: true }))
}
function wireAnswers(run, q, commit = save) {
  const key = q.key
  document.querySelectorAll('[name=point]').forEach(
    (box) =>
      (box.onchange = () => {
        run.marked ??= {}
        run.marked[key] = Array.from(document.querySelectorAll('[name=point]:checked'), (el) => +el.value)
        $('pointCount').textContent = run.marked[key].length + ' / ' + q.ans.points.length
        commit()
      })
  )
  const input = $('answer')
  if (!input) return
  if (q.type === 'number') numberMessage(q)
  input.oninput = () => {
    run.draft[key] = input.value
    if (q.type === 'number') numberMessage(q)
    if ($('charCount')) $('charCount').textContent = input.value.length + ' / 1600'
    if (run.deferred) refreshPaper()
    commit()
  }
}
document.addEventListener('keydown', (e) => {
  if (route !== 'run' || $('modal').open || e.isComposing || e.metaKey || e.ctrlKey || e.altKey || e.repeat)
    return
  if (e.target === $('answer') && e.target.tagName === 'INPUT' && e.key === 'Enter') {
    e.preventDefault()
    submit(false)
    return
  }
  if (e.target.closest('input,textarea,summary,select,a')) return
  const key = e.key.toUpperCase()
  if (/^[1-4A-D]$/.test(key)) {
    const i = 'ABCD'.includes(key) ? 'ABCD'.indexOf(key) : Number(key) - 1
    const row = document.querySelectorAll('.choice')[i]
    if (!row) return
    e.preventDefault()
    row.querySelector(e.shiftKey ? '.exclude' : '.option')?.click()
    return
  }
  if (e.key === 'Enter' && (!e.target.closest('button') || e.target.closest('.option.selected'))) {
    e.preventDefault()
    document.querySelector('#feedback .primary, .answerbar .primary')?.click()
  }
})
