'use strict'
// No remote document is loaded on page entry. Local PDFs stay in the current
// document, and only the student's answers are added to the backup.
function closePaperReader(view = liveSheet) {
  physicsReader.close(view)
  if (view?.pdf) URL.revokeObjectURL(view.pdf.url)
}
function setupPaperReader(item) {
  const active = liveSheet || readingOriginal,
    host = $('sheetSource')
  const book = studentBooklet(item),
    chem = chemistrySource(item)
  const credit = chem ? '高考化学真题考点分布 · 波波老师、让潘叔先来' : '高考物理真题档案 · 学生版'
  const locate = `<div class="sheet-locate"><small>题意索引</small><p>${esc(item.task)}</p></div>`
  physicsReader.reset(active)
  const local = active.pdf
  const attach = `<input type="file" hidden id="localPaper" accept="application/pdf,.pdf">`
  function prepare() {
    const input = $('localPaper')
    if (!input) return
    $('loadPaper').onclick = () => input.click()
    input.onchange = async () => {
      const file = input.files[0]
      if (!file) return
      try {
        if (
          !file.name.toLowerCase().endsWith('.pdf') ||
          !file.size ||
          file.size > 90 * 1024 * 1024 ||
          (await file.slice(0, 5).text()) !== '%PDF-'
        )
          throw Error()
        if (
          (liveSheet || readingOriginal) !== active ||
          host !== $('sheetSource') ||
          $('localPaper') !== input
        )
          return
        closePaperReader(active)
        active.pdf = {
          url: URL.createObjectURL(new Blob([file], { type: 'application/pdf' })),
          paper: item.p.id,
          name: file.name,
        }
        setupPaperReader(item)
      } catch {
        toast('请选择可读取的 PDF，文件大小不超过 90 MB。')
      }
    }
  }
  function mountChem() {
    host.innerHTML = `<div class="chem-read">
    <div class="reader-tools">
    ${chem.hasCrop && !chem.bounds ? `<button type="button" class="text" id="readWhole">${icon('layers', 16)}${active.whole ? '只看本题' : '查看整页'}</button>` : ''}
    <button type="button" class="text" id="growPhoto">${icon('expand', 16)}全屏读题</button>
    <button type="button" class="text muted" id="cutPhoto">收起题图</button></div>
    <div id="examImages" tabindex="0" aria-label="题面与必要材料"></div>
    <small>${esc(credit)}　${examLink(chem.full, chem.bounds ? '在外站查看含解析的原页' : '在新页打开', '原卷题面', '')}${followingPages(chem)}</small>
    </div>`
    $('growPhoto').onclick = () => openReader(item)
    $('cutPhoto').onclick = () => {
      active.photos = false
      setupPaperReader(item)
    }
    if ($('readWhole'))
      $('readWhole').onclick = () => {
        active.whole = !active.whole
        mountChem()
      }
    const image = (src, caption, fallback = chem.full, bounds = null) => {
      const box = document.createElement('div')
      let retried = false
      $('examImages').append(box)
      // Retry only the failed picture, never the other half of a shared stem
      // or a page the student has already closed. Keep the answer sheet intact.
      const mirror = () => {
        if (box.isConnected && $('modal').open && $('modal').classList.contains('big-picture'))
          refreshReader()
      }
      const request = () => {
        if (!box.isConnected) return
        box.className = 'loading-source'
        box.textContent = '正在读取' + caption + '…'
        mirror()
        // WebKit can replay an error without making a second request when
        // assigning the same URL to the image that failed.
        const img = new Image()
        img.referrerPolicy = 'no-referrer'
        img.alt = caption + '，' + examLabel(item)
        img.onload = () => show(img)
        img.onerror = failed
        img.src = src
      }
      const show = (img) => {
        if (!box.isConnected) return
        box.className = 'photo-loaded'
        if (bounds) {
          if (bounds[0] !== img.naturalWidth || bounds[1] !== img.naturalHeight) {
            box.className = 'photo-error'
            box.textContent = '原图版式有变化，暂不展示，避免提前露出答案。'
            return mirror()
          }
          const frame = document.createElement('div')
          frame.className = 'only-stem'
          frame.style.aspectRatio = bounds[0] + ' / ' + bounds[2]
          frame.append(img)
          box.replaceChildren(frame)
        } else box.replaceChildren(img)
        mirror()
      }
      const failed = () => {
        if (!box.isConnected) return
        if (!retried && navigator.onLine) {
          retried = true
          setTimeout(request, 900)
          return
        }
        box.className = 'photo-error'
        box.innerHTML = `<span role="status">${esc(caption)}暂时打不开。</span>
          <div class="actions"><button type="button" class="btn mini photo-retry">${icon('repeat', 16)}重试</button>
            ${examLink(fallback, bounds ? '含解析的原页' : '原卷页', '原题上下文', '')}</div>`
        box.querySelector('.photo-retry').onclick = request
        mirror()
      }
      request()
    }
    if (chem.lead) {
      const material = document.createElement('p')
      material.className = 'reader-context'
      const text = /^(?:据图练习|题图说明)　/.test(chem.lead) ? chem.lead : '共用材料　' + chem.lead
      // Keep missing statements separate from the explanations. In the
      // enlarged reader these lines must travel with the original image.
      material.textContent = text.replace(/　(?=[ABCD]　|[①②③□] )/gu, '\n')
      $('examImages').append(material)
    }
    if (chem.context) image(chem.context, '共用材料', chem.context, chem.contextBounds)
    const pageMode = (active.whole && !chem.bounds) || !chem.hasCrop
    image(
      pageMode ? chem.full : chem.url,
      pageMode ? '第 ' + chem.page + ' 页' : '题图',
      chem.full,
      chem.bounds
    )
    if (pageMode) chem.next.forEach((url, i) => image(url, '第 ' + (chem.page + i + 1) + ' 页', url))
  }
  if (chem && active.photos) return mountChem()
  if (book && local?.paper === item.p.id) {
    const fileView = $('localViewer')
    if (fileView && fileView.dataset.page === String(book.page)) {
      $('localNumber').textContent = book.label
      return
    }
    host.innerHTML = `<div class="reader-tools"><small>本机文件　${esc(local.name)}</small><button type="button" class="text" id="unloadPaper">关闭文件</button></div>
    <iframe class="sheet-pdf" id="localViewer" data-page="${book.page}" referrerpolicy="no-referrer" title="本机选择的学生卷第 ${book.location} 页" src="${esc(local.url)}#page=${book.page}&view=FitH&navpanes=0&pagemode=none&toolbar=0"></iframe>
    <small>请确认是同一版本，当前作答第 <b id="localNumber">${esc(book.label)}</b> 题。若浏览器无法显示，请在其他阅读器中打开。</small>`
    $('unloadPaper').onclick = () => {
      closePaperReader(active)
      active.pdf = null
      setupPaperReader(item)
    }
    return
  }
  if (book && active.online) return physicsReader.mount(active, item, book, host)
  const hint = chem
    ? chem.bounds
      ? '点击后从外站读取题图，先遮住下方解析。'
      : '点击后从外站读取题图，可随时收起。'
    : book
      ? '从公开归档联网读取题干、选项与原配图。图中细节可以单独放大。'
      : '在来源页核对题目与配图。'
  const open = chem
    ? `<button class="btn primary" type="button" id="readHere">${icon('eye', 17)}在这里看原题</button>`
    : book
      ? `<button class="btn primary" type="button" id="readHere">${icon('eye', 17)}在这里看原题</button>
    ${navigator.pdfViewerEnabled !== false ? `<button type="button" class="btn" id="loadPaper">${icon('sheet', 16)}读本机 PDF</button>${attach}` : ''}`
      : examLink(fixedSource(item), '打开原题', '原题定位', '')
  host.innerHTML = `<div class="sheet-source-card">${pixelArt('book', 42)}<div>
  <h3>对照${chem ? '题图' : '学生卷'}作答</h3><p>${esc(hint)}</p>
  <div class="actions">${open}</div>
  <small>${esc(credit)}${chem || !book || navigator.pdfViewerEnabled === false ? '' : '　·　本机文件不会上传'}</small></div></div>${liveSheet ? locate : ''}`
  if (chem)
    $('readHere').onclick = () => {
      active.photos = true
      mountChem()
    }
  else if (book) {
    $('readHere').onclick = () => {
      active.online = true
      physicsReader.mount(active, item, book, host)
    }
    prepare()
  }
}
function refreshReader() {
  const area = $('readerPhoto')
  if (!area || !$('examImages')) return
  area.replaceChildren(
    ...Array.from($('examImages').children, (source) => {
      const copy = source.cloneNode(true)
      const retry = copy.querySelector('.photo-retry')
      if (retry) retry.onclick = () => source.querySelector('.photo-retry')?.click()
      return copy
    })
  )
}
function openReader(item, detail = null) {
  const r = liveSheet?.r
  pop(
    examLabel(item),
    `<div id="readerPhoto" role="region" aria-label="原卷题图，放大后可滑动" tabindex="0"></div>
 <div class="reader-bottom"><button type="button" class="text" id="readerLarger" aria-pressed="false">${icon('expand', 16)}放大</button>
 <span>${choiceFormat(item)}</span><div class="reader-pick" ${r ? '' : 'hidden'}>${sheetChoices.map((k) => `<button type="button">${k}</button>`).join('')}</div>
 <button type="button" class="btn primary" data-act="close">返回</button></div>`
  )
  const dialog = $('modal')
  dialog.classList.add('big-picture')
  dialog.addEventListener(
    'close',
    () => {
      if (!dialog.open && dialog.classList.contains('big-picture')) dialog.replaceChildren()
    },
    { once: true }
  )
  if (detail) {
    const copy = detail.cloneNode(true)
    const trigger = copy.querySelector('button')
    trigger.replaceWith(trigger.querySelector('img'))
    $('readerPhoto').replaceChildren(copy)
    $('readerPhoto').classList.add('isolated')
    $('modal').classList.add('typeset-view')
    const all = document.createElement('button')
    all.type = 'button'
    all.className = 'text show-paper'
    all.textContent = '全题'
    all.onclick = () => openReader(item)
    $('readerLarger').after(all)
  } else {
    refreshReader()
    if (item.p.sub === 'P') {
      $('modal').classList.add('typeset-view')
      physicsReader.interact($('readerPhoto'), item)
      islandMath.fit()
    }
  }
  const paint = () => {
    for (const b of document.querySelectorAll('.reader-pick button'))
      b.setAttribute('aria-pressed', String(r.answers[r.index].includes(b.textContent)))
  }
  if (r)
    for (const b of document.querySelectorAll('.reader-pick button'))
      b.onclick = () => {
        handlers.sheetPick(b.textContent)
        paint()
      }
  if (r) paint()
  $('readerLarger').onclick = (e) => {
    const area = $('readerPhoto'),
      p = (area.scrollTop + area.clientHeight / 2) / Math.max(1, area.scrollHeight)
    const big = area.classList.toggle('read-large')
    e.currentTarget.innerHTML = icon('expand', 16) + (big ? '缩小' : '放大')
    e.currentTarget.setAttribute('aria-pressed', String(big))
    area.scrollLeft = big
      ? detail
        ? (area.scrollWidth - area.clientWidth) / 2
        : item.p.sub === 'P'
          ? 0
          : Math.round(0.068 * area.scrollWidth)
      : 0
    area.scrollTop = p * area.scrollHeight - area.clientHeight / 2
  }
}
