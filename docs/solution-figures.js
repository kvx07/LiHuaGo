'use strict'
// The same diagram is used by a fresh attempt, the paper worksheet, and
// every locked view. Only the locked view can request steps 1…n.
const workedScenes = Object.create(null)
const examScenes = Object.create(null)
function workFigure(key, title, draw, steps, h = 180) {
  if (!questions[key] || workedScenes[key] || !title || !steps?.length) throw Error('闯关题图 ' + key)
  workedScenes[key] = makeStepDiagram(key, title, draw, steps, h)
}
// Only the first bar is a delimiter. Further bars can be absolute values
// (e.g. |Δv|), vector norms or conditional probabilities inside a caption.
function examStep(text) {
  const pivot = text.indexOf('|')
  if (pivot < 1 || pivot === text.length - 1) throw Error('分步图注缺少标题或正文')
  return [text.slice(0, pivot), text.slice(pivot + 1)]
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
function examWalk(it, zoom = true, part) {
  const scene = examScenes[it.key]
  const guided = Number.isInteger(part) && part >= 0
  if (!scene) return paperShelf.slot(it, guided ? 'guide' + part : zoom ? 'steps' : 'flat')
  return guided ? guidedPlate(scene, scene.steps[part] ? part : 1) : stepDiagram(scene, 1, zoom)
}
// Render only the requested stage. Future step labels can themselves contain
// a result and must stay out of the accessibility tree as well as off screen.
function guidedPlate(scene, i) {
  const count = scene.steps.length - 1
  const [title, caption] = scene.steps[i]
  return `<div class="worked-figure guide-plate" data-figure-key="${esc(scene.key)}" data-part="${i}">
    <div class="rowhead"><b tabindex="-1">${esc(title)}</b><small>${i} / ${count}</small></div>
    <div class="worked-plate">${figureFrame(scene.plate(i), '放大图解与标注')}</div>
    <div class="worked-caption" aria-live="polite">${esc(caption)}</div>
    <div class="actions">
      ${i ? btn(i === 1 ? '回题图' : '上一步', 'paperPart:' + (i - 1), 'text') : ''}
      ${i < count ? btn('看下一步' + icon('right', 15), 'paperPart:' + (i + 1), 'btn') : ''}
    </div></div>`
}
handlers.paperPart = (which, el) => {
  const host = el.closest('.guide-plate')
  const scene = examScenes[host?.dataset.figureKey]
  if (!scene?.steps[+which]) return
  if (readingOriginal?.key === scene.key) readingOriginal.changePart?.(+which)
  const container = host.parentElement
  host.outerHTML = guidedPlate(scene, +which)
  const updated = container.querySelector('.guide-plate')
  islandMath.typeset(updated)
  updated.querySelector('b').focus({ preventScroll: true })
  updated.scrollIntoView({ block: 'nearest' })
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
