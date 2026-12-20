'use strict'
// Read the published, pinned typesetting in the browser only on explicit request.
// A session belongs to one study page or answer sheet, never to the saved draft.
const physicsReader = (() => {
  const revision = '212a753852ebf4ea02a70f8b2f1d6c7c6d511197'
  const root = 'https://raw.githubusercontent.com/YLXDXX/gaokao-physics-archive/' + revision + '/'
  function address(item) {
    const { p } = item,
      area = p.region.replace(/^浙江（([16]月)）$/, '$1浙江')
    if (!Object.hasOwn(physicsFileDigests, p.id)) throw Error('Unknown paper')
    return root + encodeURI(`试卷/${p.year}/${area}/`) + encodeURIComponent(area) + '.tex'
  }
  function reset(active) {
    if (!active?.remote) return
    const state = active.remote
    active.remote = null
    state.stop.abort()
    for (const url of state.urls) URL.revokeObjectURL(url)
    state.urls.clear()
  }
  function close(active) {
    if (!active) return
    reset(active)
    active.archive = null
    active.worker?.destroy()
    active.worker = null
    active.online = false
  }
  async function read(url, cap, signal) {
    const controller = new AbortController()
    const stop = () => controller.abort()
    if (signal.aborted) throw Error('Page changed')
    signal.addEventListener('abort', stop, { once: true })
    const clock = setTimeout(stop, 15000)
    try {
      const response = await fetch(url, {
        referrerPolicy: 'no-referrer',
        credentials: 'omit',
        redirect: 'error',
        signal: controller.signal,
      })
      if (!response.ok || Number(response.headers.get('Content-Length')) > cap)
        throw Error('Source unavailable')
      const bytes = await response.arrayBuffer()
      if (bytes.byteLength > cap || !bytes.byteLength) throw Error('Empty source')
      return bytes
    } finally {
      clearTimeout(clock)
      signal.removeEventListener('abort', stop)
    }
  }
  async function paper(active, item, url, signal) {
    if (active.archive?.url === url) return active.archive.text
    const bytes = await read(url, 80000, signal)
    const sha = await crypto.subtle.digest('SHA-256', bytes)
    const hex = Array.from(new Uint8Array(sha), (b) => b.toString(16).padStart(2, '0')).join('')
    if (hex !== physicsFileDigests[item.p.id] || signal.aborted) throw Error('Unverified source')
    const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes)
    active.archive = { url, text }
    return text
  }
  async function pdfImage(active, bytes, signal) {
    const base = new URL('optional/pdfjs-6.5.438/', document.baseURI)
    const pdf = await import(new URL('pdf.min.mjs', base).href)
    pdf.GlobalWorkerOptions.workerSrc = new URL('pdf.worker.min.mjs', base).href
    if (signal.aborted) throw Error('View closed')
    const worker = active.worker || (active.worker = new pdf.PDFWorker())
    await worker.promise
    if (signal.aborted) throw Error('View closed')
    const load = pdf.getDocument({
      worker,
      data: bytes,
      isEvalSupported: false,
      enableXfa: false,
      useWasm: false,
      maxImageSize: 12000000,
    })
    let page, render
    const abort = () => render?.cancel()
    signal.addEventListener('abort', abort, { once: true })
    try {
      const doc = await load.promise
      page = await doc.getPage(1)
      if (doc.numPages !== 1 || signal.aborted) throw Error('Not one figure')
      const { width, height } = page.getViewport({ scale: 1 })
      const viewport = page.getViewport({ scale: Math.min(1600 / width, 1450 / height) })
      const canvas = document.createElement('canvas')
      canvas.width = Math.ceil(viewport.width)
      canvas.height = Math.ceil(viewport.height)
      render = page.render({ canvas, viewport, background: 'white' })
      await render.promise
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'))
      canvas.width = canvas.height = 0
      if (!blob) throw Error('Figure not available')
      return blob
    } finally {
      signal.removeEventListener('abort', abort)
      page?.cleanup()
      await load.destroy()
    }
  }
  // The archive contains only TikZ source for 2026 Hubei Q4, with vertices
  // (0,0),(2,2),(3,2),(4,0). Redraw exactly, keeping the v_m and time guides.
  function hubei() {
    return new Blob(
      [
        `<svg xmlns="http://www.w3.org/2000/svg" width="382" height="244" viewBox="0 0 382 244">
     <rect width="382" height="244" fill="white"/>
     <path d="M43 20V211H357" stroke="#17221f" fill="none" stroke-width="2"/>
     <path d="M43 13l-4.5 14h9z M365 211l-14 -4.5v9z" fill="#17221f"/>
     <path d="M43 91H163V211M223 211V91" stroke="#414942" fill="none" stroke-width="1.3" stroke-dasharray="7 5"/>
     <path d="M43 211L163 91H223L283 211" stroke="#17221f" fill="none" stroke-width="2.7"/>
     <g font-family="Georgia,serif" font-size="22" font-style="italic" text-anchor="middle" fill="#17221f">
     <text x="57" y="30">v</text><text x="353" y="232">t</text><text x="27" y="233">O</text>
     <text x="21" y="96">v<tspan dy="6" font-size="15" font-style="normal">m</tspan></text>
     ${[2, 3, 4].map((x) => `<text x="${43 + 60 * x}" y="232"><tspan font-style="normal">${x}</tspan>t<tspan dy="6" font-size="15" font-style="normal">0</tspan></text>`).join('')}
     </g></svg>`,
      ],
      { type: 'image/svg+xml' }
    )
  }
  // These five figures have four answer diagrams in a single horizontal strip.
  // The gap between B and C spans the exact midline in each source. Keep the
  // full strip for zoom, and reflow the two halves without cutting any labels.
  const strips = {
    'P2023-北京-4': '04.svg',
    'P2023-福建-4': '04b.svg',
    'P2023-辽宁-1': '01b.svg',
    'P2023-辽宁-4': '04b.svg',
    'P2023-辽宁-5': '05b.svg',
  }
  async function figure(active, url, file, state, n) {
    const { path } = file,
      signal = state.stop.signal
    let blob
    if (path === 'TikZ/01.pdf') blob = hubei()
    else {
      const bytes = await read(new URL(path, url), 1800000, signal)
      if (path.endsWith('.pdf')) blob = await pdfImage(active, bytes, signal)
      else {
        const svg = path.endsWith('.svg')
        if (svg && /<(?:script|foreignObject)\b|\son\w+\s*=/i.test(new TextDecoder().decode(bytes)))
          throw Error('Embedded code')
        blob = new Blob([bytes], { type: svg ? 'image/svg+xml' : 'image/png' })
      }
    }
    if (signal.aborted) return
    const img = new Image()
    img.alt =
      file.inline ||
      (file.choice ? '选项 ' + file.choice : file.caption ? '图 ' + file.caption : '题图 ' + (n + 1))
    const src = URL.createObjectURL(blob)
    state.urls.add(src)
    img.src = src
    await img.decode()
    if (signal.aborted) return
    const box = state.area.querySelector(`[data-plate="${n}"]`)
    if (file.inline) box.replaceChildren(img)
    else {
      const zoom = document.createElement('button')
      zoom.type = 'button'
      zoom.className = 'source-detail'
      zoom.setAttribute('aria-label', '放大' + img.alt)
      if (path === 'figs/' + strips[state.key]) {
        zoom.classList.add('source-strip')
        zoom.setAttribute('aria-label', '查看选项图 A 至 D 的完整原图')
        img.alt = '选项图 A 至 D'
        const row = document.createElement('span')
        row.append(img)
        const other = row.cloneNode(true)
        other.setAttribute('aria-hidden', 'true')
        zoom.append(row, other)
      } else zoom.append(img)
      if (img.naturalWidth / img.naturalHeight > 2.35) box.closest('figure').classList.add('wide')
      if (img.naturalWidth / img.naturalHeight < 0.74) box.closest('figure').classList.add('tall')
      box.replaceChildren(zoom)
      if (path === 'TikZ/01.pdf')
        box.insertAdjacentHTML('afterend', '<figcaption>依归档坐标重绘</figcaption>')
    }
  }
  function paintSelection() {
    if (!liveSheet) return
    const r = liveSheet.r,
      value = r.answers[r.index]
    for (const b of document.querySelectorAll('.source-letter'))
      b.setAttribute('aria-pressed', String(value.includes(b.textContent)))
    for (const b of document.querySelectorAll('.reader-pick button'))
      b.setAttribute('aria-pressed', String(value.includes(b.textContent)))
  }
  function setupOptions(area) {
    const letters = area.querySelectorAll('.source-option > b')
    if (!liveSheet || letters.length !== 4) return
    for (const letter of letters) {
      const button = document.createElement('button')
      button.type = 'button'
      button.className = 'source-letter'
      button.textContent = letter.textContent
      button.setAttribute('aria-label', '选择 ' + button.textContent)
      letter.replaceWith(button)
    }
    paintSelection()
  }
  function interact(area, item) {
    area.onclick = (e) => {
      const retry = e.target.closest('.source-failed button')
      if (retry && area.id === 'readerPhoto') {
        closePop()
        setupPaperReader(item)
        return
      }
      const pick = e.target.closest('.source-letter')
      if (pick && liveSheet) handlers.sheetPick(pick.textContent)
      const detail = e.target.closest('.source-detail')
      if (detail) openReader(item, detail.closest('figure'))
    }
  }
  function mount(active, item, book, host) {
    const state = { key: item.key, urls: new Set(), stop: new AbortController() }
    const signal = state.stop.signal
    active.remote = state
    host.innerHTML = `<div class="chem-read physics-read">
     <div class="reader-tools">
     <button type="button" class="text" id="growPhoto" disabled>${icon('expand', 16)}全屏读题</button>
     <small>点图可放大</small>
     <button type="button" class="text muted" id="cutPhoto">收起原题</button></div>
     <div id="examImages" tabindex="0" aria-label="物理原题与图表" aria-busy="true"><div class="loading-source" role="status">正在校验原题版本…</div></div>
     <small>高考物理真题档案 · 公开整理版　${examLink(fixedSource(item), '查看含解析的来源', '归档源码', '')}</small>
   </div>`
    const area = (state.area = $('examImages'))
    $('cutPhoto').onclick = () => {
      close(active)
      setupPaperReader(item)
    }
    $('growPhoto').onclick = () => openReader(item)
    interact(area, item)
    const problem = (box, whole) => {
      box.innerHTML = `<div class="source-failed" role="alert">${whole ? '原题暂时无法读取或版本校验未通过。' : '这幅图暂时无法读取。'}<button type="button" class="text">重试</button>${examLink(book.url, '打开学生卷', '核对原题', 'text')}</div>`
      box.querySelector('button').onclick = () => setupPaperReader(item)
    }
    async function load() {
      try {
        const url = address(item)
        const text = await paper(active, item, url, signal)
        if (signal.aborted) return
        const { html, files } = physicsText.typeset(text, item)
        if (!files.length) host.querySelector('.reader-tools small').remove()
        area.innerHTML = `<article class="source-paper">${html}</article>`
        setupOptions(area)
        islandMath.typeset(area)
        $('growPhoto').disabled = false
        let i = 0
        async function next() {
          while (i < files.length && !signal.aborted) {
            const n = i++
            try {
              await figure(active, url, files[n], state, n)
            } catch {
              if (!signal.aborted) problem(area.querySelector(`[data-plate="${n}"]`), false)
            }
            if (!signal.aborted && $('modal').open && $('readerPhoto')?.querySelector('.source-paper'))
              refreshReader()
          }
        }
        await Promise.all([next(), next()])
      } catch {
        if (!signal.aborted) problem(area, true)
      } finally {
        if (!signal.aborted) area.setAttribute('aria-busy', 'false')
      }
    }
    load()
  }
  return { mount, close, reset, interact, paintSelection }
})()
