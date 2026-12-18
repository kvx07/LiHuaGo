'use strict'
// Browsers paginate normal elements reliably. Never print a scrollable dialog or the hidden app behind it.
function paperPreview(label, topic, body, extra = '') {
  const sheet = `<article class="paper-sheet"><header><b>${pixelArt('book', 26)}理化岛　/　${esc(topic)}</b><span>${esc(new Date().toLocaleDateString('zh-CN'))}</span></header>${body}</article>`
  pop(
    label,
    `<div class="paper-bar">${extra}<button type="button" id="printHandout" class="btn primary">${icon('sheet', 16)}打印或存为 PDF</button></div><div class="paper-preview">${sheet}</div>`
  )
  $('modal').classList.add('preview-modal')
  $('printHandout').onclick = () => {
    const copy = document.createElement('div')
    $('paperCopy')?.remove()
    copy.id = 'paperCopy'
    copy.innerHTML = sheet
    document.body.append(copy)
    // window.print() runs in this task, before the observer's microtask.
    // Typeset the print copy synchronously so formulas never print as raw TeX.
    if (typeof typesetMath === 'function') typesetMath(copy)
    const remove = () => copy.remove()
    window.addEventListener('afterprint', remove, { once: true })
    $('modal').addEventListener('close', remove, { once: true })
    window.print()
  }
}
function labReport(index) {
  index = +index
  const [, name, test, principle, trap] = experimentsList[index]
  const { rows = [], test: challenge } = db.benches[index] || {}
  const check = benchChecks[index]
  const note = db.journal[labMemoKey(index)]
  const prompt = challenge
    ? `<h3>考场追问</h3><p>${esc(check.prompt)}</p><p>我的选择　${esc(check.options[challenge.choice])}</p>
    <p>参考　${esc(check.options[check.key])}。${esc(check.explanation)}</p>`
    : ''
  paperPreview(
    '实验报告',
    subjects[ss()] + ' · 模拟实验',
    `
    <h2>${esc(name)}</h2>
    <p>${esc(test)}</p>
    <h3>数据与现象</h3>
    ${rows.length ? labRowList(rows, false) : '<div class="writing-area"></div>'}
    ${recordedPlot(index, rows, true)}
    <h3>我的结论</h3>
    ${note ? `<p class="written">${esc(note.text)}</p>` : '<div class="writing-area"></div>'}
    <h3>原理与易错点</h3>
    <p>${esc(principle)}</p><p>${esc(trap)}</p>${prompt}
    <footer>本页基于教学模型。真实实验请在教师指导下完成。</footer>`
  )
}
handlers.labReport = labReport
