'use strict'
// Shared treatment for labels, light material edges and the drawing surface.
// Never infer the contents of a vessel, a dial, or a charge from its shape.
// Coords are data. Pixel sprites are drawn separately by the source functions.
;(() => {
  const FAM = {
    ink: { main: '#19393f', light: '#325963', dark: '#0e242a', text: '#19393f' },
    teal: { main: '#1b8b7e', light: '#5ec7a4', dark: '#0f645e', text: '#0f6a60' },
    mint: { main: '#5ec7a4', light: '#abe5ab', dark: '#1c8d80', text: '#0f6a60' },
    glass: { main: '#e3f3e9', light: '#f7fcf3', dark: '#bfdccf', text: '#0f6a60' },
    paleBlue: { main: '#d8eef2', light: '#f2fcfc', dark: '#add0cc', text: '#26618d' },
    blue: { main: '#3585ae', light: '#8adae9', dark: '#26618d', text: '#26618d' },
    warm: { main: '#ffeed6', light: '#fff9ea', dark: '#efd2a9', text: '#8a5422' },
    gold: { main: '#efad3e', light: '#ffe38a', dark: '#a9682f', text: '#8a5422' },
    coral: { main: '#cf5636', light: '#ffa16c', dark: '#ac4030', text: '#a33f27' },
    peach: { main: '#ffa16c', light: '#ffcfa6', dark: '#cf5636', text: '#a33f27' },
    steel: { main: '#68989d', light: '#add0cc', dark: '#325963', text: '#325963' },
    muted: { main: '#5d807c', light: '#92b1aa', dark: '#325963', text: '#4b6662' },
    purple: { main: '#7765a4', light: '#baaddd', dark: '#573e79', text: '#573e79' },
    white: { main: '#fffdf4', light: '#ffffff', dark: '#e8dfc8', text: '#19393f' },
  }

  const aliases = {
    teal: '#147368 #106a60 #09685d #1c8d80 #0f645e #198577',
    ink: '#193d40 #1b3536 #193b3c #142f39 #19393f #0e242a #142f36 #102f36 #0f2c2d',
    muted: '#698887 #718d89 #69847f #66807c #728c88 #718a85 #56716d #45615f',
    steel: '#b4c9c3 #d2e4df #d2e5df #b2c5cc #7ca5a4 #68989d #add0cc',
    coral:
      '#ba4a22 #c45933 #b44c28 #a84625 #b44b25 #ac4520 #ae4a26 #95401f #a33f27 #ac4030 #ba4b27 #b44c24 #be502b #c0502c #a84624',
    peach: '#ce754d #cf713f #ffa16c #f0a071',
    blue: '#3377a1 #1b64b1 #3585ae #2e76a0 #1e6a9e #246a96 #347fa8 #28689c #26618d',
    paleBlue: '#e2f1f8 #d2eefa #b5e3f7 #bce6f0 #d9eff7',
    glass:
      '#dcf2e8 #e6f4ef #e4f3ee #e5f4ef #e6f4ee #e8f3ef #dff2ed #dff2e8 #e8f5ee #e0f2ea #e4f2ec #def2ea #ddf2ee #daf3ec #eaf5ef #e3f2ed #eef8f1 #e2f1ec #e4f3ef #e3f3ed #e7f3ec #e5f3ef #e9f4ef #eef6f2 #e4f4eb #e9f6ee #eaf6ef',
    mint: '#abdeda #c4ece2 #ceede3 #b8dac7 #abe5ab #5ec7a4',
    warm: '#fff0dd #fce9d8 #fbece2 #fbece3 #fcede4 #fcf0e4 #fff0de #fdf0e4 #fff3e4 #fbf0e4 #ffefdd #fdf0e1 #fff0e0 #fef1e4 #fff1e2 #fff1e6 #fae8d7 #fce8d6 #fbf1e3 #fef3df #fdf0d9 #fff3d9 #ffefd9 #fff6dc #f8edd2',
    gold: '#e9a441 #b18321 #ebcd99 #ffdf9c #ffdb89 #ffd599 #efad3e #ffe38a #a9682f',
    purple: '#925a91 #8c5f8b #7765a4 #baaddd #573e79',
    white: '#fff #ffffff white #fffdf4 #fffef9 #fffdf7',
  }
  const EXACT = Object.create(null)
  for (const [k, list] of Object.entries(aliases)) for (const color of list.split(' ')) EXACT[color] = k
  const NS = 'http://www.w3.org/2000/svg'
  function family(value) {
    if (!value) return
    const v = value.toLowerCase().trim()
    return FAM[EXACT[v]] || FAM[v === 'black' || v === 'currentcolor' ? 'ink' : '']
  }
  const cache = new Map()
  const limit = 260
  function pixelizeSvg(svg) {
    if (!svg || svg.hasAttribute('data-pxf') || svg.getAttribute('aria-hidden') === 'true') return svg
    svg.setAttribute('data-pxf', '1')
    if (svg.hasAttribute('data-ink')) return svg
    const draw = (name, attributes) => {
      const el = svg.ownerDocument.createElementNS(NS, name)
      for (const [key, v] of Object.entries(attributes)) el.setAttribute(key, v)
      return el
    }
    const vb = (svg.getAttribute('viewBox') || '')
      .trim()
      .split(/[\s,]+/)
      .map(Number)
    // Plain, lightly tinted paper. No decorative dots near the actual data.
    const base = '#f6faf6'
    if (vb.length === 4 && vb.every(Number.isFinite)) {
      const [x, y, width, height] = vb
      const ground = draw('rect', { x, y, width, height, fill: base, 'data-pxf-ground': 1 })
      svg.insertBefore(ground, svg.firstChild)
    }
    for (const el of svg.querySelectorAll('path,line,rect,circle,ellipse,text,polygon,polyline')) {
      if (el.closest('[data-material],defs')) continue
      const tag = el.tagName.toLowerCase()
      const fill = el.getAttribute('fill')
      const edge = el.getAttribute('stroke')
      const fam = family(fill),
        pen = family(edge)
      if (tag === 'text') {
        const fs = parseFloat(el.getAttribute('font-size') || '14')
        const bits = /^(?:[0-9]{1,3}|[一-龥]{1,3})$/.test(el.textContent)
        if (fam) el.setAttribute('fill', fam === FAM.white ? FAM.white.main : fam.text)
        else if (!fill) el.setAttribute('fill', FAM.ink.text)
        el.setAttribute(
          'font-size',
          bits && fs < 20 ? (fs >= 13.5 ? 14 : 12) : fs >= 20 ? fs : fs >= 13.5 ? 13.65 : 12.45
        )
        el.setAttribute(
          'font-family',
          bits ? "'Fusion Pixel',system-ui,sans-serif" : "system-ui,'Noto Sans CJK SC',sans-serif"
        )
        el.setAttribute('font-weight', bits ? '400' : '550')
        el.style.letterSpacing = '0'
        continue
      }
      // A thin, subpixel axis may disappear with crispEdges. Only the
      // strictly decorative insets below use the pixel rasterizer.
      if (pen && ['ink', 'teal', 'coral', 'blue', 'muted'].some((k) => FAM[k] === pen))
        el.setAttribute('stroke', pen === FAM.teal ? '#0b7e72' : pen.main)
      if (tag !== 'rect') continue
      const [x, y, w, h] = ['x', 'y', 'width', 'height'].map((k) => Number(el.getAttribute(k)))
      if (![x, y, w, h].every(Number.isFinite)) continue
      if (fam === FAM.white && x === vb[0] && y === vb[1] && w === vb[2] && h === vb[3] && !pen)
        el.setAttribute('fill', base)
      if (
        !fam ||
        !edge ||
        edge === 'none' ||
        [FAM.white, FAM.ink].includes(fam) ||
        w < 11 ||
        h < 7 ||
        el.hasAttribute('transform')
      )
        continue
      // Bevels stay entirely within the original rectangle. No new text
      // or numbers. The process does not recolour a liquid or move a tick.
      const inset = Math.min(w / 5, h / 5, 2.5)
      const x1 = x + inset,
        y1 = y + inset,
        x2 = x + w - inset,
        y2 = y + h - inset
      const bevel = draw('g', { 'data-pxf-bevel': 1, 'shape-rendering': 'crispEdges' })
      const high = draw('path', {
        d: `M${x1} ${y2}V${y1}H${x2}`,
        fill: 'none',
        stroke: fam.light,
        'stroke-width': 1.5,
      })
      const shadow = draw('path', {
        d: `M${x1} ${y2}H${x2}V${y1}`,
        fill: 'none',
        stroke: fam.dark,
        'stroke-width': 1.5,
        opacity: 0.7,
      })
      bevel.append(high, shadow)
      el.parentNode.insertBefore(bevel, el.nextSibling)
      el.removeAttribute('rx')
      el.removeAttribute('ry')
    }
    return svg
  }
  function transformHTML(raw) {
    if (!raw || !raw.includes('<svg') || typeof DOMParser === 'undefined') return raw
    if (!/<svg\b(?![^>]*\b(?:data-pxf="1"|aria-hidden="true"))/.test(raw)) return raw
    if (raw.includes('data-ink="scene"') && raw.indexOf('<svg') === raw.lastIndexOf('<svg'))
      return raw.replace('<svg ', '<svg data-pxf="1" ')
    if (cache.has(raw)) return cache.get(raw)
    const doc = new DOMParser().parseFromString('<div id="pxf-root">' + raw + '</div>', 'text/html')
    const root = doc.getElementById('pxf-root')
    if (!root) return raw
    for (const svg of root.querySelectorAll('svg')) pixelizeSvg(svg)
    const out = root.innerHTML
    if (cache.size >= limit) cache.delete(cache.keys().next().value)
    cache.set(raw, out)
    return out
  }
  window.pixelFigures = { transform: transformHTML, pixelizeSvg, version: 2 }
})()
