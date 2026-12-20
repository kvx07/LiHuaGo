'use strict'
// One stable order per worksheet. Re-opening the key can never reshuffle the letters.
function choiceList(q, order) {
  if (q.type !== 'pick') return ''
  return `<ol class="sheet-options" type="A">${order.map((i) => `<li>${esc(q.ans[i])}</li>`).join('')}</ol>`
}
function sheetOrder(q, r) {
  if (q.type !== 'pick') return []
  const choices = r?.order?.[q.key]
  if (
    Array.isArray(choices) &&
    choices.length === q.ans.length &&
    new Set(choices).size === choices.length &&
    choices.every((n) => Number.isInteger(n) && q.ans[n] !== undefined)
  )
    return choices
  const indices = q.ans.map((_, j) => j)
  if (!r) return shuffle(indices)
  // Earlier releases stored the answer text but no permutation. Rebuild a stable order for that report.
  let seed = r.date % 2147483647
  for (const c of q.key) seed = (seed * 31 + c.charCodeAt(0)) % 2147483647
  for (let i = indices.length - 1; i > 0; i--) {
    seed = (seed * 48271) % 2147483647
    const j = Math.abs(seed) % (i + 1)
    ;[indices[i], indices[j]] = [indices[j], indices[i]]
  }
  return indices
}
function worksheet(questions, title, includeAnswers = false, r = null) {
  const list = questions.filter(Boolean).map((q, i) => ({ q, n: i + 1, order: sheetOrder(q, r) }))
  if (!list.length) {
    toast('先选择题目。')
    return
  }
  const problems = list
    .map(
      ({ q, n, order }) => `<section class="sheet-item" data-number="${n}">
   <h3><b>${n}.</b> ${esc(q.text)}</h3>
   ${diagram(q)}
   ${q.type === 'pick' ? choiceList(q, order) : q.type === 'number' ? `<p class="number-gap">结果　________________　${esc(q.unit)}</p>` : '<div class="writing-area"></div>'}
   </section>`
    )
    .join('')
  const solutions = list
    .map(
      ({ q, n, order }) => `<section class="sheet-solution">
     <h3>${n}.　${esc(q.s.name)}</h3>
     <div class="sheet-answer">${q.type === 'pick' ? 'ABCD'[order.indexOf(0)] + '　' : ''}${answerText(q)}</div>
     <p>${esc(q.solution)}</p>
     <small>再检查　${esc(q.s.trap)}</small></section>`
    )
    .join('')
  const topic = subjects[ss()] + ' · ' + list.length + ' 题'
  function preview() {
    paperPreview(
      '纸笔练习',
      topic,
      `
      <h2>${esc(title)}</h2><p class="sheet-student">姓名　__________　　　　用时　__________　　　　独立完成　__________ 题</p>
      ${problems}
      ${includeAnswers ? `<div class="sheet-answers"><h2>参考答案与解析</h2>${solutions}</div>` : ''}`,
      `<label class="toggle"><input type="checkbox" id="includeKey" ${includeAnswers ? 'checked' : ''}>另附解析页</label>`
    )
    $('includeKey').onchange = (e) => {
      includeAnswers = e.target.checked
      preview()
      $('includeKey').focus({ preventScroll: true })
    }
  }
  preview()
}
handlers.printReport = (date, subset) => {
  const r = db.reports.find((x) => x.date == date && x.sub === ss())
  if (!r) return
  const selected =
    subset === 'gaps'
      ? reportGaps(r)
      : r.keys.filter((k) =>
          subset === 'marked' ? r.flags?.includes(k) : subset !== 'weak' || !reportGood(r.results[k])
        )
  if (subset === 'duration') selected.sort((a, b) => r.results[b].time - r.results[a].time)
  const suffix = { gaps: ' · 待补练', weak: ' · 订正练习', marked: ' · 标记题' }
  worksheet(
    selected.map((k) => questions[k]),
    r.name + (suffix[subset] || ''),
    false,
    r
  )
}
