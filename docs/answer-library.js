'use strict'
// The development entry loads each source file in order. The release entry
// provides an integrity hash for each independent set of original-paper diagrams.
// Never rebuild a lesson or a live answer form when the pictures arrive.
const paperShelf = (() => {
  const packs = JSON.parse(document.getElementById('paper-assets')?.textContent || '[]')
  const index = new Map()
  for (const pack of packs) {
    for (const id of pack.keys) index.set(id, pack)
    pack.state = 'new'
  }
  const includes = (key) => !!examScenes[key] || index.has(key)
  function label(pack) {
    return pack.state === 'failed'
      ? `这组图解暂未载入。${btn('重新载入图解', 'retryPaper:' + pack.name, 'text')}`
      : '图解载入中…'
  }
  function slot(item, kind) {
    const pack = index.get(item.key)
    if (!pack) return ''
    if (pack.state === 'new') load(pack, true)
    return `<div class="paper-wait" role="status" data-plate="${esc(item.key)}" data-show="${kind}" data-pack="${pack.name}"><span>${label(pack)}</span></div>`
  }
  function refresh(pack) {
    for (const el of document.querySelectorAll(`.paper-wait[data-pack="${pack.name}"]`)) {
      const { plate, show } = el.dataset
      const item = pastItems[plate]
      if (!item || !examScenes[plate]) {
        el.firstElementChild.innerHTML = label(pack)
        continue
      }
      if (show === 'question') {
        const raw = paperDiagram(item)
        el.outerHTML = el.closest('.exam-preview') ? figureFrame(raw, '放大教学示意图') : raw
      } else {
        el.outerHTML = examWalk(item, show !== 'flat', show.startsWith('guide') ? +show.slice(5) : undefined)
      }
    }
  }
  function load(pack, urgent = false) {
    if (pack.state === 'loading' || pack.state === 'ready') return
    const retry = pack.state === 'failed'
    pack.state = 'loading'
    const node = document.createElement('script')
    // A successful HTTP response with stale bytes can fail integrity but
    // remain in the browser's resource cache for the lifetime of the page.
    node.src = retry ? pack.url + '&retry=' + Date.now() : pack.url
    node.integrity = pack.sri
    node.fetchPriority = urgent ? 'high' : 'low'
    node.async = true
    node.onload = node.onerror = () => {
      pack.state = pack.keys.every((key) => examScenes[key]) ? 'ready' : 'failed'
      refresh(pack)
    }
    document.head.append(node)
  }
  function start() {
    const needed = new Set(Array.from(document.querySelectorAll('.paper-wait'), (e) => e.dataset.pack))
    for (const pack of packs) if (needed.has(pack.name)) load(pack, true)
    // The service worker caches all scripts offline. Parse a set of
    // diagrams only once an exercise, lesson or archive view asks for it.
  }
  handlers.retryPaper = (name) => {
    const pack = packs.find((x) => x.name === name)
    if (!pack || pack.state !== 'failed') return
    load(pack, true)
    refresh(pack)
  }
  return { includes, slot, start }
})()
