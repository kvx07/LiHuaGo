'use strict'
// The same diagram is used by a fresh attempt, the paper worksheet, and
// every locked view. Only the locked view can request steps 1…n.
const workedScenes = Object.create(null)
const examScenes = Object.create(null)
function workFigure(key, title, draw, steps, h = 180) {
  if (!questions[key] || workedScenes[key] || !title || !steps?.length) throw Error('闯关题图 ' + key)
  workedScenes[key] = makeStepDiagram(key, title, draw, steps, h)
}
function examFigure(key, title, draw, steps, h = 186) {
  if (!/^[PC]20\d\d-.+-\d+$/.test(key) || examScenes[key] || !steps?.length) throw Error('真题图解 ' + key)
  examScenes[key] = makeStepDiagram(key, '教学示意 · ' + title, draw, steps, h)
}
function makeStepDiagram(key, title, draw, steps, h) {
  return {
    key,
    steps: [['题图', ''], ...steps],
    plate(i = 0) {
      const stage = this.steps[i]
      const name = i ? title + ' · ' + stage[0] + '。' + plainMath(stage[1]) : title
      return fieldPlate(name, draw(i), h)
    },
  }
}
function solvedGraphic(q, locked, first = 1) {
  const scene = workedScenes[q.key]
  if (!locked || !scene) return figureFrame(diagram(q), '放大题图与标注')
  return stepDiagram(scene, first)
}
function examPreview(it, art = paperDiagram(it)) {
  if (!art) return ''
  return (
    '<figure class="exam-preview">' +
    figureFrame(art, '放大教学示意图') +
    '<figcaption>教学示意 · 题设与数据以原卷为准</figcaption></figure>'
  )
}
function examWalk(it, zoom = true) {
  const scene = examScenes[it.key]
  return scene ? stepDiagram(scene, 1, zoom) : paperShelf.slot(it, zoom ? 'steps' : 'flat')
}
function stepDiagram(scene, first = 1, zoom = true) {
  const controls = scene.steps
    .map(([name], i) => btn(esc(name), 'workView:' + i, '', `aria-pressed="${i === first}"`))
    .join('')
  return `<div class="worked-figure" data-figure-key="${esc(scene.key)}"${zoom ? '' : ' data-flat="1"'}>
   <div class="worked-plate">${zoom ? figureFrame(scene.plate(first), '放大图解与标注') : pixelFigures.transform(scene.plate(first))}</div>
   <div class="field-switch" role="group" aria-label="逐步读图">${controls}</div>
   <div class="worked-caption" aria-live="polite">${esc(scene.steps[first][1])}</div></div>`
}
handlers.workView = (i, el) => {
  const host = el.closest('.worked-figure')
  const key = host?.dataset.figureKey
  const scene = workedScenes[key] || examScenes[key]
  if (!scene?.steps[i] || el.getAttribute('aria-pressed') === 'true') return
  host.querySelector('.worked-plate').innerHTML = host.hasAttribute('data-flat')
    ? pixelFigures.transform(scene.plate(+i))
    : figureFrame(scene.plate(+i), +i ? '放大图解与标注' : '放大题图与标注')
  for (const b of host.querySelectorAll(':scope > .field-switch button'))
    b.setAttribute('aria-pressed', String(b === el))
  host.querySelector('.worked-caption').textContent = scene.steps[i][1]
}
handlers.showWork = (el) => {
  const block = el.closest('article')?.querySelector('.worked-figure')
  if (!block) return
  block.scrollIntoView({ block: 'center' })
  block.querySelector(':scope > .field-switch [aria-pressed=true]').focus({ preventScroll: true })
}
