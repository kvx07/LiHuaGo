'use strict'
// All drawing coordinates are normalised to the diagram, not the current window or pixel ratio.
function figureFrame(raw, caption = '放大图示') {
  if (!raw || !raw.includes('<svg')) return raw
  if (typeof pixelFigures !== 'undefined') raw = pixelFigures.transform(raw)
  return (
    '<div class="artboard">' +
    raw +
    crystalControls(raw) +
    btn(
      icon('expand', 15),
      'inspect',
      'enlarge',
      'aria-label="' + esc(caption) + '" title="' + esc(caption) + '"'
    ) +
    '</div>'
  )
}
function workingDrawing() {
  if (route === 'review' && args[1] === 'story' && typeof episodeDrawing === 'function')
    return episodeDrawing()
  if (route === 'cases') return caseDrawing()
  if (route === 'recite' && $('recitalPrompt')) return recitalDrawing()
  if (route === 'quest') {
    const row = flowRow()
    return row ? (row.pad ??= { grid: [], figure: [] }) : null
  }
  if (route !== 'run') return null
  const r = currentRun()
  if (!r) return null
  const key = currentQ().key
  r.scratch ??= {}
  r.scratch[key] ??= { grid: [], figure: [] }
  return r.scratch[key]
}
function padButton(q) {
  const paper = currentRun()?.scratch?.[q.key]
  return btn(
    icon('pen', 16) + (paper && (paper.figure.length || paper.grid.length) ? '查看草稿' : '草稿纸'),
    'scratch',
    'text pad-open'
  )
}
handlers.scratch = () =>
  showDrawing(document.querySelector('.prompt-side .artboard svg, .quest-illustration .artboard svg'), 'grid')
handlers.inspect = (el) => showDrawing(el.closest('.artboard').querySelector('svg'), 'figure')
const penColours = ['#c44921', '#1b64b1', '#142f39']
function showDrawing(original, initial) {
  const record = workingDrawing()
  let mode = initial,
    zoom = 1,
    pen = initial === 'grid' ? 0 : -1
  const sheets = record || { grid: [], figure: [] },
    undone = { grid: [], figure: [] }
  let stroke = null,
    pointer = null,
    origin = null
  const tool = (name, label, svg) =>
    '<button type="button" data-tool="' +
    name +
    '" aria-label="' +
    label +
    '" title="' +
    label +
    '">' +
    (svg ? icon(svg, 18) : label) +
    '</button>'
  const penButtons = penColours
    .map(
      (color, i) =>
        '<button type="button" data-tool="ink' +
        i +
        '" style="--pen:' +
        color +
        '" aria-label="' +
        ['橙色笔', '蓝色笔', '黑色笔'][i] +
        '"><span></span></button>'
    )
    .join('')
  pop(
    record ? '题图与草稿' : '查看图示',
    (record && original
      ? '<div class="sheet-toggle">' + tool('figure', '题图标注') + tool('grid', '空白演算') + '</div>'
      : '') +
      '<div class="paper-tools">' +
      tool('out', '缩小', 'minus') +
      '<button type="button" data-tool="fit" id="zoomText" aria-label="适应窗口"></button>' +
      tool('in', '放大', 'next') +
      '<span class="divider"></span>' +
      tool('move', '拖动图纸', 'hand') +
      penButtons +
      '<span class="divider"></span>' +
      tool('undo', '撤销', 'undo') +
      tool('redo', '重做', 'redo') +
      tool('clear', '清空') +
      '</div>' +
      '<div id="paperScroll"><div id="paperViewport"><div id="paperSheet"></div></div></div>' +
      '<div class="sheet-tip"><small id="paperHint" role="status"></small>' +
      btn(record ? '完成' : '关闭', 'close', 'btn primary') +
      '</div>'
  )
  const modal = $('modal'),
    paper = $('paperSheet'),
    scroll = $('paperScroll'),
    viewport = $('paperViewport')
  modal.classList.add('paper-dialog')
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  const view = original?.viewBox?.baseVal
  const ratio = () => (mode === 'figure' && view?.height ? view.width / view.height : 1.27)
  svg.setAttribute('aria-label', '手绘标注')
  const button = (name) => modal.querySelector('[data-tool="' + name + '"]')
  function renderMarks() {
    svg.replaceChildren()
    const group = document.createElementNS(svg.namespaceURI, 'g')
    const h = 1000 / ratio()
    for (const [i, coords] of sheets[mode]) {
      const path = document.createElementNS(svg.namespaceURI, 'path')
      path.setAttribute('stroke', penColours[i])
      path.setAttribute('stroke-linecap', 'round')
      path.setAttribute('stroke-linejoin', 'round')
      path.setAttribute('stroke-width', '3.3')
      path.setAttribute('fill', 'none')
      let d = 'M' + coords[0] + ' ' + (coords[1] * h) / 1000 + 'l0.1 0'
      for (let j = 2; j < coords.length; j += 2) d += 'L' + coords[j] + ' ' + (coords[j + 1] * h) / 1000
      path.setAttribute('d', d)
      group.append(path)
    }
    svg.append(group)
    button('undo').disabled = button('clear').disabled = !sheets[mode].length
    button('redo').disabled = !undone[mode].length
  }
  function layout() {
    const w = Math.max(scroll.clientWidth - 20, 240)
    const pw = Math.min(w, (scroll.clientHeight - 18) * ratio()) * zoom
    viewport.style.width = Math.max(w, pw) + 'px'
    viewport.style.height = Math.max(scroll.clientHeight - 20, pw / ratio()) + 'px'
    paper.style.width = pw + 'px'
    paper.style.height = pw / ratio() + 'px'
    $('zoomText').textContent = Math.round(zoom * 100) + '%'
    button('in').disabled = zoom >= 4
    button('out').disabled = zoom <= 1
  }
  function toolState() {
    paper.style.cursor = pen < 0 ? 'grab' : 'crosshair'
    for (const b of modal.querySelectorAll('[data-tool]')) {
      const id = b.dataset.tool
      if (['move', 'grid', 'figure', 'ink0', 'ink1', 'ink2'].includes(id)) {
        b.setAttribute('aria-pressed', String(id === mode || (pen < 0 ? id === 'move' : id === 'ink' + pen)))
      }
    }
    $('paperHint').textContent =
      (pen < 0 ? '点 + 放大，拖动查看。选彩笔后可在图上标注。' : '用手指、手写笔或鼠标书写。') +
      (record
        ? ['cases', 'quest'].includes(route) || (route === 'review' && args[1] === 'story')
          ? '草稿保留至本题重做。'
          : '本组交卷前保留草稿。'
        : '关闭后清除标注。')
  }
  function display() {
    zoom = 1
    paper.replaceChildren()
    paper.classList.toggle('grid-sheet', mode === 'grid')
    if (mode === 'figure' && original) {
      const graphic = original.cloneNode(true)
      graphic.classList.add('source-img')
      graphic.style.width = graphic.style.height = '100%'
      graphic.style.maxWidth = 'none'
      graphic.style.margin = '0'
      paper.append(graphic)
    }
    svg.setAttribute('viewBox', '0 0 1000 ' + 1000 / ratio())
    paper.append(svg)
    renderMarks()
    layout()
    toolState()
    scroll.scrollLeft = scroll.scrollTop = 0
  }
  function savePad() {
    if (!record) return
    save()
    const toggle = document.querySelector('.pad-open')
    if (toggle && route === 'quest') toggle.outerHTML = flowPadButton()
    if (toggle && route === 'run') toggle.outerHTML = padButton(currentQ())
    if (toggle && route === 'recite') toggle.outerHTML = recitalPad(db.recitals[ss()])
  }
  function changeZoom(value) {
    const x = (scroll.scrollLeft + scroll.clientWidth / 2 - 10) / viewport.clientWidth
    const y = (scroll.scrollTop + scroll.clientHeight / 2 - 10) / viewport.clientHeight
    zoom = Math.max(1, Math.min(4, value))
    layout()
    scroll.scrollLeft = viewport.clientWidth * x - scroll.clientWidth / 2 + 10
    scroll.scrollTop = viewport.clientHeight * y - scroll.clientHeight / 2 + 10
  }
  for (const b of modal.querySelectorAll('[data-tool]'))
    b.onclick = () => {
      const action = b.dataset.tool
      const strokes = sheets[mode],
        history = undone[mode]
      if (action === 'grid' || action === 'figure') {
        mode = action
        pen = 0
        display()
        return
      }
      if (action === 'fit') changeZoom(1)
      if (action === 'in') changeZoom(zoom + 0.5)
      if (action === 'out') changeZoom(zoom - 0.5)
      if (action === 'move') pen = -1
      if (action.startsWith('ink')) pen = +action.slice(-1)
      if (action === 'undo' || action === 'redo' || action === 'clear') {
        if (action === 'clear') history.push(strokes.splice(0))
        if (action === 'undo' && strokes.length) history.push([strokes.pop()])
        if (action === 'redo' && history.length) strokes.push(...history.pop())
        renderMarks()
        savePad()
      }
      toolState()
    }
  const toPoint = (e) => {
    const box = paper.getBoundingClientRect()
    return [
      Math.round((1000 * (e.clientX - box.left)) / box.width),
      Math.round((1000 * (e.clientY - box.top)) / box.height),
    ].map((n) => Math.min(1000, Math.max(0, n)))
  }
  paper.onpointerdown = (e) => {
    if (pointer !== null || e.button !== 0) return
    if (pen >= 0 && sheets[mode].length >= 120) {
      $('paperHint').textContent = '这页草稿已满，撤销或清空后可继续。'
      return
    }
    e.preventDefault()
    paper.setPointerCapture(e.pointerId)
    pointer = e.pointerId
    if (pen < 0) {
      origin = [e.clientX + scroll.scrollLeft, e.clientY + scroll.scrollTop]
      return
    }
    stroke = toPoint(e)
    sheets[mode].push([pen, stroke])
    undone[mode] = []
    renderMarks()
  }
  paper.onpointermove = (e) => {
    if (pointer !== e.pointerId) return
    if (origin) {
      scroll.scrollLeft = origin[0] - e.clientX
      scroll.scrollTop = origin[1] - e.clientY
      return
    }
    if (!stroke || stroke.length >= 1600) return
    const [x, y] = toPoint(e)
    if (Math.hypot(x - stroke.at(-2), y - stroke.at(-1)) < 2) return
    stroke.push(x, y)
    const path = svg.lastElementChild.lastElementChild
    path.setAttribute('d', path.getAttribute('d') + 'L' + x + ' ' + y / ratio())
  }
  function finish(e) {
    if (pointer === null || pointer !== e.pointerId) return
    if (stroke) savePad()
    origin = stroke = pointer = null
  }
  paper.onpointerup = paper.onpointercancel = paper.onlostpointercapture = finish
  display()
  const resize = () => {
    if (paper.isConnected && modal.open) layout()
  }
  window.addEventListener('resize', resize)
  modal.addEventListener('close', () => window.removeEventListener('resize', resize), { once: true })
}
// The figure retains its scale while non-selected positions are subdued.
// Never expose a count, occupancy or answer through the layer controls.
function crystalControls(raw) {
  if (!raw.includes('data-crystal="cell"')) return ''
  const active = inkCrystal.positions.map((s, i) => (raw.includes(`data-site="${i}"`) ? s : ''))
  if (active.filter(Boolean).length < 2) return ''
  const choose = (s, k) => btn(s, 'sites:' + k, '', `aria-pressed="${k === 'all'}"`)
  return `<div class="site-tools field-switch" role="group" aria-label="突出晶胞位点">${choose('全部', 'all')}${active.map((s, k) => (s ? choose(s, k) : '')).join('')}</div>`
}
handlers.sites = (type, el) => {
  const box = el.closest('.artboard')
  if (!box) return
  for (const b of box.querySelectorAll('.site-tools button')) b.setAttribute('aria-pressed', String(el === b))
  for (const atom of box.querySelectorAll('[data-site]')) {
    atom.setAttribute('opacity', type === 'all' || type === atom.dataset.site ? '1' : '.11')
  }
}
