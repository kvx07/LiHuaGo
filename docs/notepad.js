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
// 演算纸在同一小问内共享。题图坐标随视图变化，各层分别保存，避免笔迹错贴。
const comparisonInk = new Map()
function studyDrawing(original) {
  const stage = original?.dataset.studyView
  const side = original?.closest('[data-side][data-duet]')
  if (stage !== undefined && side && route === 'pairs') {
    const { duet, side: index } = side.dataset
    if (!comparisonInk.has(duet))
      comparisonInk.set(duet, [
        { grid: [], views: [] },
        { grid: [], views: [] },
      ])
    const page = comparisonInk.get(duet)[index]
    return { grid: page.grid, figure: (page.views[stage] ??= []), temporary: true }
  }
  const card = original?.closest('.trace-grid [data-trace-part]')
  const page = card && route === 'cases' ? caseDrawing(Number(card.dataset.tracePart)) : workingDrawing()
  // 保留旧版的 figure 数组。四层新图的坐标系都与旧版不同。
  if (!page || route !== 'cases' || stage === undefined) return page
  page.views ??= {}
  return { grid: page.grid, figure: (page.views[stage] ??= []) }
}
function showDrawing(original, initial, archive = null) {
  const record = archive ? null : studyDrawing(original)
  const study = original?.dataset.studyView
  const slide = original?.closest('[data-side][data-duet]')
  const trace = original?.closest('.trace-grid [data-trace-part]')
  const backLabel = trace
    ? '返回四问'
    : (archive?.trigger || original)?.closest('.case-peek-ref')
      ? '返回材料'
      : original?.closest('.study-compare')
        ? '返回对照'
        : ''
  // 从合看进入标注时，暂存原窗口节点。返回时保留读图层、位点选择、滚动位置和键盘焦点。
  const parent = $('modal')
  const prior =
    backLabel && parent.open
      ? {
          nodes: Array.from(parent.childNodes),
          className: parent.className,
          top: parent.scrollTop,
          focus:
            parent.contains(document.activeElement) && document.activeElement !== parent
              ? document.activeElement
              : archive?.trigger || original?.closest('.artboard')?.querySelector('.enlarge'),
        }
      : null
  const heading = archive
    ? archive.title
    : study !== undefined && record && ((route === 'pairs' && slide) || (route === 'cases' && liveCase))
      ? (slide
          ? slide.dataset.side === '0'
            ? '甲题'
            : '乙题'
          : '第 ' + (Number(trace?.dataset.tracePart ?? liveCase.r.pos) + 1) + ' 问') +
        ' · ' +
        studyViews[study] +
        '图'
      : ''
  const paperName = heading || (record ? '题图与草稿' : '查看图示')
  const caption = heading && original.closest('.artboard')?.nextElementSibling
  const reading = caption?.matches?.('.study-reading') ? caption.textContent : ''
  let mode = initial,
    zoom = 1,
    pen = initial === 'grid' ? 0 : -1
  const sheets = record || { grid: [], figure: archive?.lines || [] },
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
    paperName,
    (record && original
      ? '<div class="sheet-toggle">' + tool('figure', '题图标注') + tool('grid', '空白演算') + '</div>'
      : '') +
      '<div class="paper-tools">' +
      tool('out', '缩小', 'minus') +
      '<button type="button" data-tool="fit" id="zoomText" aria-label="适应窗口"></button>' +
      tool('in', '放大', 'next') +
      (archive
        ? ''
        : '<span class="divider"></span>' +
          tool('move', '拖动图纸', 'hand') +
          penButtons +
          '<span class="divider"></span>' +
          tool('undo', '撤销', 'undo') +
          tool('redo', '重做', 'redo') +
          tool('clear', '清空')) +
      '</div>' +
      '<div id="paperScroll"><div id="paperViewport"><div id="paperSheet"></div></div></div>' +
      (reading ? '<p class="study-zoom-reading">' + esc(reading) + '</p>' : '') +
      '<div class="sheet-tip"><small id="paperHint" role="status"></small>' +
      btn(prior ? backLabel : record ? '完成' : '关闭', 'close', 'btn primary') +
      '</div>'
  )
  const modal = $('modal'),
    paper = $('paperSheet'),
    scroll = $('paperScroll'),
    viewport = $('paperViewport')
  modal.classList.add('paper-dialog')
  if (heading) modal.classList.add('study-paper')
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
    if (archive) return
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
    if (archive) {
      $('paperHint').textContent = '原图和笔迹仅供回看。可以缩放和拖动。'
      return
    }
    for (const b of modal.querySelectorAll('[data-tool]')) {
      const id = b.dataset.tool
      if (['move', 'grid', 'figure', 'ink0', 'ink1', 'ink2'].includes(id)) {
        b.setAttribute('aria-pressed', String(id === mode || (pen < 0 ? id === 'move' : id === 'ink' + pen)))
      }
    }
    $('paperHint').textContent =
      (pen < 0
        ? heading
          ? '双击或双指缩放，拖动查看。选笔可标注。'
          : '点 + 放大，拖动查看。选彩笔后可在图上标注。'
        : '用手指、手写笔或鼠标书写。') +
      (record?.temporary
        ? '本页内分图保留，刷新或重做后清除。'
        : heading
          ? (mode === 'grid' ? '本问共用演算纸。' : '标注只保留在本层。') + '重做本题时清除。'
          : record
            ? ['cases', 'quest'].includes(route) || (route === 'review' && args[1] === 'story')
              ? '草稿保留至本题重做。'
              : '本组交卷前保留草稿。'
            : '关闭后清除标注。')
  }
  function display() {
    zoom = 1
    if (reading) modal.querySelector('.study-zoom-reading').hidden = mode !== 'figure'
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
    if (!record || record.temporary) return
    if (route === 'cases') return saveCase()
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
  // 读图时按两指中点缩放。画笔模式下不接管第二个触点，避免误画或意外缩放。
  let zoomKey
  if (heading) {
    const fingers = new Map()
    let gesture = null
    const distance = (a, b) => Math.max(1, Math.hypot(a.x - b.x, a.y - b.y))
    const locate = (x, y) => {
      const box = paper.getBoundingClientRect()
      return { u: (x - box.left) / box.width, v: (y - box.top) / box.height }
    }
    const magnify = (scale, x, y, { u, v }) => {
      zoom = Math.min(4, Math.max(1, scale))
      layout()
      const box = paper.getBoundingClientRect()
      scroll.scrollLeft += box.left + box.width * u - x
      scroll.scrollTop += box.top + box.height * v - y
    }
    paper.addEventListener('dblclick', (e) => {
      if (pen >= 0 || pointer !== null) return
      e.preventDefault()
      magnify(zoom === 1 ? 2 : 1, e.clientX, e.clientY, locate(e.clientX, e.clientY))
    })
    paper.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'touch' || pen >= 0 || fingers.size >= 2) return
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY })
      if (fingers.size === 2) {
        paper.setPointerCapture(e.pointerId)
        const [a, b] = fingers.values()
        gesture = { ...locate((a.x + b.x) / 2, (a.y + b.y) / 2), base: zoom / distance(a, b) }
        pointer = origin = null
        e.stopImmediatePropagation()
      }
    })
    paper.addEventListener('pointermove', (e) => {
      if (!fingers.has(e.pointerId)) return
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY })
      if (!gesture) return
      const [a, b] = fingers.values()
      magnify(gesture.base * distance(a, b), (a.x + b.x) / 2, (a.y + b.y) / 2, gesture)
      e.stopImmediatePropagation()
    })
    const dropFinger = (e) => {
      if (!fingers.delete(e.pointerId) || !gesture) return
      gesture = null
      if (fingers.size === 1) {
        const [id, a] = fingers.entries().next().value
        pointer = id
        origin = [a.x + scroll.scrollLeft, a.y + scroll.scrollTop]
      }
    }
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
      paper.addEventListener(type, dropFinger)
    zoomKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing || !paper.isConnected) return
      if (!['+', '=', '-', '0'].includes(e.key)) return
      e.preventDefault()
      changeZoom(e.key === '0' ? 1 : zoom + (e.key === '-' ? -0.5 : 0.5))
    }
    modal.addEventListener('keydown', zoomKey)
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
  // 从材料或甲乙合看切进来时，同一个对话框已打开，浏览器不会自动把焦点移回新图纸。
  if (heading) {
    scroll.tabIndex = 0
    scroll.setAttribute('aria-label', heading + '，按加减键缩放，按 0 复位')
    scroll.setAttribute('aria-keyshortcuts', '+ - 0')
    scroll.focus({ preventScroll: true })
  }
  const resize = () => {
    if (paper.isConnected && modal.open) layout()
  }
  window.addEventListener('resize', resize)
  const stopLayout = () => {
    window.removeEventListener('resize', resize)
    if (zoomKey) modal.removeEventListener('keydown', zoomKey)
    modal.removeEventListener('cancel', restoreStudy)
    modal.removeEventListener('close', stopLayout)
  }
  function restoreStudy(event) {
    if (!prior || !paper.isConnected) return
    event.preventDefault()
    event.stopPropagation()
    stopLayout()
    modal.className = prior.className
    modal.replaceChildren(...prior.nodes)
    modal.scrollTop = prior.top
    prior.focus?.focus({ preventScroll: true })
  }
  modal.addEventListener('close', stopLayout, { once: true })
  if (prior) {
    modal.addEventListener('cancel', restoreStudy)
    modal.querySelector('.modalbar .ico').setAttribute('aria-label', backLabel)
    for (const el of modal.querySelectorAll('[data-act="close"]'))
      el.addEventListener('click', restoreStudy, { once: true })
  }
}
// The figure retains its scale while non-selected positions are subdued.
// Never expose a count, occupancy or answer through the layer controls.
function crystalControls(raw) {
  if (!raw.includes('data-crystal="cell"')) return ''
  const active = inkCrystal.positions.map((s, i) => (raw.includes(`data-site="${i}"`) ? s : ''))
  if (active[2] && raw.includes('data-face-sites="interior"')) active[2] = '面内'
  if (active.filter(Boolean).length < 2) return ''
  const choose = (s, k) => btn(s, 'sites:' + k, '', `aria-pressed="${k === 'all'}"`)
  return `<div class="site-tools field-switch" role="group" aria-label="突出晶胞位点">${choose('全部', 'all')}${active.map((s, k) => (s ? choose(s, k) : '')).join('')}</div>`
}
function highlightSites(type, el) {
  const box = el.closest('.artboard')
  if (!box) return
  for (const b of box.querySelectorAll('.site-tools button')) b.setAttribute('aria-pressed', String(el === b))
  for (const atom of box.querySelectorAll('[data-site]')) {
    atom.setAttribute('opacity', type === 'all' || type === atom.dataset.site ? '1' : '.11')
  }
}

handlers.sites = (type, el) => {
  highlightSites(type, el)
  // 合看和材料窗口复用正文的选择。甲乙彼此独立，关闭窗口后也能接着数。
  const pair = el.closest('.compare-plates [data-side]')
  const other = pair
    ? document.querySelector('.pair-side [data-side="' + pair.dataset.side + '"]')
    : el.closest('.case-peek-ref')
      ? $('caseRef')
      : null
  const button =
    other &&
    Array.from(other.querySelectorAll('.site-tools button')).find((b) => b.dataset.act === 'sites:' + type)
  if (button) highlightSites(type, button)
}
