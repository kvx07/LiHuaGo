'use strict'
// Pixel-art figure layer. Existing figure generators keep their own geometry,
// labels and wrappers (same viewBox / same display slot); this layer redraws
// their SVG primitives with the island palette, hard edges, bevels, dither
// fills and the Fusion Pixel font. It never adds captions, frames or numbers.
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
  const TEXT_URI = /^url\(/i
  const EXACT = {
    '#147368': 'teal', '#106a60': 'teal', '#09685d': 'teal', '#1c8d80': 'teal', '#0f645e': 'teal', '#198577': 'teal',
    '#193d40': 'ink', '#1b3536': 'ink', '#193b3c': 'ink', '#142f39': 'ink', '#19393f': 'ink', '#0e242a': 'ink', '#142f36': 'ink', '#102f36': 'ink', '#0f2c2d': 'ink',
    '#698887': 'muted', '#718d89': 'muted', '#69847f': 'muted', '#66807c': 'muted', '#728c88': 'muted', '#718a85': 'muted', '#56716d': 'muted', '#45615f': 'muted', '#698887': 'muted',
    '#b4c9c3': 'steel', '#d2e4df': 'steel', '#d2e5df': 'steel', '#b2c5cc': 'steel', '#7ca5a4': 'steel', '#68989d': 'steel', '#add0cc': 'steel',
    '#ba4a22': 'coral', '#c45933': 'coral', '#b44c28': 'coral', '#a84625': 'coral', '#b44b25': 'coral', '#ac4520': 'coral', '#ae4a26': 'coral', '#95401f': 'coral', '#a33f27': 'coral', '#ac4030': 'coral', '#ba4b27': 'coral', '#b44c24': 'coral', '#be502b': 'coral', '#c0502c': 'coral', '#a84624': 'coral',
    '#ce754d': 'peach', '#cf713f': 'peach', '#ffa16c': 'peach', '#f0a071': 'peach',
    '#3377a1': 'blue', '#1b64b1': 'blue', '#3585ae': 'blue', '#2e76a0': 'blue', '#1e6a9e': 'blue', '#246a96': 'blue', '#347fa8': 'blue', '#28689c': 'blue', '#26618d': 'blue',
    '#e2f1f8': 'paleBlue', '#d2eefa': 'paleBlue', '#b5e3f7': 'paleBlue', '#d2eefa': 'paleBlue', '#bce6f0': 'paleBlue', '#d9eff7': 'paleBlue', '#dcf2e8': 'glass',
    '#e6f4ef': 'glass', '#e4f3ee': 'glass', '#e5f4ef': 'glass', '#e6f4ee': 'glass', '#e8f3ef': 'glass', '#dff2ed': 'glass', '#dff2e8': 'glass', '#e8f5ee': 'glass', '#e0f2ea': 'glass', '#e6f4ef': 'glass', '#e4f2ec': 'glass', '#def2ea': 'glass', '#ddf2ee': 'glass', '#daf3ec': 'glass', '#eaf5ef': 'glass', '#e3f2ed': 'glass', '#eef8f1': 'glass', '#e2f1ec': 'glass', '#e8f3ef': 'glass', '#e4f3ef': 'glass', '#e3f3ed': 'glass', '#e7f3ec': 'glass', '#e5f3ef': 'glass', '#e9f4ef': 'glass', '#eef6f2': 'glass', '#e4f4eb': 'glass', '#e9f6ee': 'glass', '#eaf6ef': 'glass',
    '#abdeda': 'mint', '#c4ece2': 'mint', '#ceede3': 'mint', '#b8dac7': 'mint', '#abe5ab': 'mint', '#5ec7a4': 'mint',
    '#fff0dd': 'warm', '#fce9d8': 'warm', '#fbece2': 'warm', '#fbece3': 'warm', '#fcede4': 'warm', '#fcf0e4': 'warm', '#fff0de': 'warm', '#fdf0e4': 'warm', '#fff3e4': 'warm', '#fbf0e4': 'warm', '#ffefdd': 'warm', '#fdf0e1': 'warm', '#fff0e0': 'warm', '#fef1e4': 'warm', '#fff1e2': 'warm', '#fff1e6': 'warm', '#fae8d7': 'warm', '#fce8d6': 'warm', '#fbf1e3': 'warm', '#fef3df': 'warm', '#fdf0d9': 'warm', '#fff3d9': 'warm', '#ffefd9': 'warm', '#fff6dc': 'warm', '#f8edd2': 'warm',
    '#e9a441': 'gold', '#b18321': 'gold', '#ebcd99': 'gold', '#ffdf9c': 'gold', '#ffdb89': 'gold', '#ffd599': 'gold', '#efad3e': 'gold', '#ffe38a': 'gold', '#a9682f': 'gold',
    '#925a91': 'purple', '#8c5f8b': 'purple', '#7765a4': 'purple', '#baaddd': 'purple', '#573e79': 'purple',
    '#fff': 'white', '#ffffff': 'white', 'white': 'white', '#fffdf4': 'white', '#fffef9': 'white', '#fffdf7': 'white',
  }
  function parseColor(input) {
    if (!input) return null
    let v = input.trim().toLowerCase()
    if (v === 'none' || v === 'transparent' || v === 'currentcolor' || TEXT_URI.test(v)) return null
    if (v === 'black') return [25, 57, 63]
    if (v === 'red') return [207, 86, 54]
    if (v === 'blue') return [53, 133, 174]
    if (v === 'green') return [27, 139, 126]
    if (v === 'gray' || v === 'grey') return [93, 128, 124]
    if (v[0] === '#') {
      if (v.length === 4) v = '#' + v[1] + v[1] + v[2] + v[2] + v[3] + v[3]
      if (v.length === 7) return [parseInt(v.slice(1, 3), 16), parseInt(v.slice(3, 5), 16), parseInt(v.slice(5, 7), 16)]
      return null
    }
    const m = /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/.exec(v)
    if (m) return [Math.round(+m[1]), Math.round(+m[2]), Math.round(+m[3])]
    return null
  }
  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b)
    let h = 0, s = 0
    const l = (mx + mn) / 2
    if (mx !== mn) {
      const d = mx - mn
      s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn)
      if (mx === r) h = (g - b) / d + (g < b ? 6 : 0)
      else if (mx === g) h = (b - r) / d + 2
      else h = (r - g) / d + 4
      h *= 60
    }
    return [h, s, l]
  }
  function familyForHex(hex) {
    if (EXACT[hex]) return EXACT[hex]
    const rgb = parseColor(hex)
    if (!rgb) return 'muted'
    return familyForRgb(rgb)
  }
  function familyForRgb(rgb) {
    const [r, g, b] = rgb
    const [h, s, l] = rgbToHsl(r, g, b)
    if (s < 0.12) {
      if (l > 0.92) return 'white'
      if (l > 0.78) return 'steel'
      if (l > 0.5) return 'muted'
      return 'ink'
    }
    if (h >= 140 && h < 205) {
      if (l > 0.84) return 'glass'
      if (l > 0.62) return 'mint'
      if (l < 0.2) return 'ink'
      return 'teal'
    }
    if (h >= 205 && h < 260) {
      if (l > 0.82) return 'paleBlue'
      if (l < 0.3) return 'ink'
      return 'blue'
    }
    if (h >= 60 && h < 140) {
      if (l > 0.84) return 'glass'
      if (l > 0.52) return 'mint'
      return 'teal'
    }
    if (h >= 42 && h < 60) {
      if (l > 0.82) return 'warm'
      return 'gold'
    }
    if (h >= 18 && h < 42) {
      if (l > 0.82) return 'warm'
      if (l > 0.66 || s < 0.42) return 'peach'
      return 'coral'
    }
    if (h < 18 || h >= 335) {
      if (l > 0.82) return 'warm'
      if (l < 0.26) return 'ink'
      return 'coral'
    }
    if (h >= 260 && h < 335) {
      if (l > 0.8) return 'warm'
      return 'purple'
    }
    return 'muted'
  }
  function mapped(value, forText) {
    if (!value) return null
    const v = value.trim().toLowerCase()
    if (v === 'none' || v === 'transparent' || TEXT_URI.test(v)) return value
    if (v === 'currentcolor') return forText ? FAM.ink.text : FAM.ink.main
    let key = EXACT[v]
    if (!key) {
      const rgb = parseColor(v)
      if (!rgb) return value
      key = familyForRgb(rgb)
    }
    const f = FAM[key]
    return forText ? f.text : f.main
  }
  function familyOf(value, forText) {
    if (!value) return null
    const v = value.trim().toLowerCase()
    if (v === 'none' || v === 'transparent' || TEXT_URI.test(v)) return null
    let key = EXACT[v]
    if (!key) {
      const rgb = parseColor(v)
      if (!rgb) return null
      key = familyForRgb(rgb)
    }
    return { key, ...FAM[key] }
  }
  const snap = (v) => Math.round(v)
  const strokeW = (w) => {
    const n = parseFloat(w)
    if (!Number.isFinite(n)) return null
    if (n <= 1.2) return 1
    if (n <= 1.95) return 2
    if (n <= 2.8) return 3
    return 4
  }
  const geometryAttrs = ['x', 'y', 'x1', 'y1', 'x2', 'y2', 'cx', 'cy', 'width', 'height', 'r', 'rx', 'ry']
  const opts = { bevel: true, circleHighlight: true }
  let svgSeq = 0
  const cache = new Map()
  function pixelizeSvg(svg) {
    if (!svg || svg.getAttribute('data-pxf') === '1') return svg
    svg.setAttribute('data-pxf', '1')
    svg.setAttribute('shape-rendering', 'crispEdges')
    if (!svg.hasAttribute('fill')) svg.setAttribute('fill', '#19393f')
    let style = svg.getAttribute('style') || ''
    style = style.replace(/font\s*:[^;]*;?/gi, '').replace(/font-family\s*:[^;]*;?/gi, '')
    style += ";font-family:'Fusion Pixel',monospace;font-weight:400;letter-spacing:0"
    svg.setAttribute('style', style)
    const elements = Array.from(svg.querySelectorAll('g,path,line,rect,circle,ellipse,text,polygon,polyline'))
    const families = new WeakMap()
    const patternUsed = new Set()
    const prefix = 'pxf' + (++svgSeq)
    const NS = 'http://www.w3.org/2000/svg'
    for (const el of elements) {
      const tag = el.tagName.toLowerCase()
      // transform colours first
      for (const a of ['fill', 'stroke', 'stop-color', 'color']) {
        if (!el.hasAttribute(a)) continue
        const val = el.getAttribute(a)
        if (a === 'fill') families.set(el, familyOf(val, false))
        el.setAttribute(a, mapped(val, false))
      }
      if (el.hasAttribute('style')) {
        let st = el.getAttribute('style')
        st = st.replace(/(fill|stroke)\s*:\s*([^;]+)/gi, (m, k, v) => k + ':' + mapped(v, false))
        el.setAttribute('style', st)
      }
      if (tag === 'text') {
        const fam = families.get(el)
        // colour was mapped for shapes; for text use the darker accessible variant
        if (fam) el.setAttribute('fill', fam.text)
        const fs = parseFloat(el.getAttribute('font-size') || '14')
        el.setAttribute('font-size', fs >= 24 ? '24' : fs >= 13.5 ? '14' : '12')
        el.setAttribute('font-family', "'Fusion Pixel',monospace")
        el.removeAttribute('font-weight')
        el.style.fontFamily = "'Fusion Pixel',monospace"
        el.style.fontWeight = '400'
        // snap baseline coordinates
        const x = el.getAttribute('x'), y = el.getAttribute('y')
        if (x !== null) el.setAttribute('x', Math.round(parseFloat(x)))
        if (y !== null) el.setAttribute('y', Math.round(parseFloat(y)))
        continue
      }
      // snap primitive geometry to the integer grid
      for (const a of geometryAttrs) {
        if (!el.hasAttribute(a)) continue
        const val = parseFloat(el.getAttribute(a))
        if (Number.isFinite(val)) el.setAttribute(a, Math.max(a === 'r' || a === 'rx' || a === 'ry' || a === 'width' || a === 'height' ? 0 : -9999, snap(val)))
      }
      if (tag === 'rect') {
        if (el.hasAttribute('rx')) el.removeAttribute('rx')
        if (el.hasAttribute('ry')) el.removeAttribute('ry')
      }
      if (el.hasAttribute('stroke-width')) {
        const sw = strokeW(el.getAttribute('stroke-width'))
        if (sw) el.setAttribute('stroke-width', sw)
      }
      if (el.hasAttribute('stroke-linecap')) el.setAttribute('stroke-linecap', 'butt')
      if (el.hasAttribute('stroke-linejoin')) el.setAttribute('stroke-linejoin', 'miter')
      if (el.hasAttribute('points')) {
        const pts = el.getAttribute('points').trim().split(/[\s,]+/).map((v) => Math.round(parseFloat(v)))
        if (pts.every(Number.isFinite)) el.setAttribute('points', pts.join(' '))
      }
      if (tag === 'g') continue
      // crisp cap/join even when original omitted them
      if (tag === 'line' || tag === 'path') {
        el.setAttribute('stroke-linecap', 'butt')
        el.setAttribute('stroke-linejoin', 'miter')
      }
      // bevels on filled rectangles with a stroke: a tiny material hint
      if (tag === 'rect' && opts.bevel) {
        const fillVal = el.getAttribute('fill')
        const fam = familyOf(fillVal, false)
        const w = parseFloat(el.getAttribute('width') || '0'), h = parseFloat(el.getAttribute('height') || '0')
        const x = parseFloat(el.getAttribute('x') || '0'), y = parseFloat(el.getAttribute('y') || '0')
        const hasStroke = el.getAttribute('stroke') && el.getAttribute('stroke') !== 'none'
        if (fam && w >= 16 && h >= 10 && hasStroke && fam.key !== 'white' && fam.key !== 'ink') {
          const NS = 'http://www.w3.org/2000/svg'
          const t = w >= 30 && h >= 18 ? 2 : 1
          // draw subtle inner highlight / shade; put them after the rect, before following siblings
          const add = (rx, ry, rw, rh, c) => {
            if (rw <= 0 || rh <= 0) return
            const r = svg.ownerDocument.createElementNS(NS, 'rect')
            r.setAttribute('x', rx); r.setAttribute('y', ry); r.setAttribute('width', rw); r.setAttribute('height', rh); r.setAttribute('fill', c)
            r.setAttribute('data-pxf-bevel', '1')
            el.parentNode.insertBefore(r, el.nextSibling)
          }
          add(x + 2, y + 2, w - 4, t, fam.light)
          add(x + 2, y + 2, t, h - 4, fam.light)
          add(x + 2, y + h - 2 - t, w - 4, t, fam.dark)
          add(x + w - 2 - t, y + 2, t, h - 4, fam.dark)
          // glass / liquid sheen on larger translucent panels
          if ((fam.key === 'glass' || fam.key === 'paleBlue') && w >= 36 && h >= 22) {
            add(x + 6, y + 5, Math.max(3, Math.floor(w * 0.12)), 1, '#fffdf4')
            add(x + 8, y + 7, Math.max(2, Math.floor(w * 0.06)), 1, fam.light)
          }
        } else if (fam && w >= 10 && h >= 8 && hasStroke && fam.key === 'white') {
          // subtle inner shadow on white cards already framed by stroke
          const add = (rx, ry, rw, rh, c) => {
            const r = svg.ownerDocument.createElementNS('http://www.w3.org/2000/svg', 'rect')
            r.setAttribute('x', rx); r.setAttribute('y', ry); r.setAttribute('width', rw); r.setAttribute('height', rh); r.setAttribute('fill', c); r.setAttribute('data-pxf-bevel', '1')
            el.parentNode.insertBefore(r, el.nextSibling)
          }
          add(x + 2, y + h - 3, w - 4, 1, fam.dark)
          add(x + w - 3, y + 2, 1, h - 4, fam.dark)
        } else if (fam && hasStroke && fam.key !== 'white' && fam.key !== 'ink' && w >= 14 && h >= 3 && h <= 9) {
          // thin filled bars (plates, rails, links) get a crisp top-light / bottom-dark edge
          const add = (rx, ry, rw, rh, c) => {
            const r = svg.ownerDocument.createElementNS('http://www.w3.org/2000/svg', 'rect')
            r.setAttribute('x', rx); r.setAttribute('y', ry); r.setAttribute('width', rw); r.setAttribute('height', rh); r.setAttribute('fill', c); r.setAttribute('data-pxf-bevel', '1')
            el.parentNode.insertBefore(r, el.nextSibling)
          }
          add(x + 1, y + 1, w - 2, 1, fam.light)
          add(x + 1, y + h - 2, w - 2, 1, fam.dark)
        } else if (fam && hasStroke && fam.key !== 'white' && fam.key !== 'ink' && h >= 14 && w >= 3 && w <= 9) {
          const add = (rx, ry, rw, rh, c) => {
            const r = svg.ownerDocument.createElementNS('http://www.w3.org/2000/svg', 'rect')
            r.setAttribute('x', rx); r.setAttribute('y', ry); r.setAttribute('width', rw); r.setAttribute('height', rh); r.setAttribute('fill', c); r.setAttribute('data-pxf-bevel', '1')
            el.parentNode.insertBefore(r, el.nextSibling)
          }
          add(x + 1, y + 1, 1, h - 2, fam.light)
          add(x + w - 2, y + 1, 1, h - 2, fam.dark)
        }
      }
      // gentle bezel ticks / glints on pale round instruments and glass circles
      if (tag === 'circle' || tag === 'ellipse') {
        const fam = familyOf(el.getAttribute('fill'), false)
        if (fam && ['white', 'glass', 'paleBlue', 'warm'].includes(fam.key)) {
          let cx, cy, rx, ry
          if (tag === 'circle') {
            cx = parseFloat(el.getAttribute('cx') || '0'); cy = parseFloat(el.getAttribute('cy') || '0'); rx = ry = parseFloat(el.getAttribute('r') || '0')
          } else {
            cx = parseFloat(el.getAttribute('cx') || '0'); cy = parseFloat(el.getAttribute('cy') || '0'); rx = parseFloat(el.getAttribute('rx') || '0'); ry = parseFloat(el.getAttribute('ry') || '0')
          }
          if (rx >= 7 && ry >= 7) {
            const NS = 'http://www.w3.org/2000/svg'
            const grp = svg.ownerDocument.createElementNS(NS, 'g')
            grp.setAttribute('data-pxf-dial', '1')
            const mk = (px, py, w, h, c) => {
              const q = svg.ownerDocument.createElementNS(NS, 'rect')
              q.setAttribute('x', Math.round(px)); q.setAttribute('y', Math.round(py)); q.setAttribute('width', w); q.setAttribute('height', h); q.setAttribute('fill', c)
              return q
            }
            if (rx >= 10 && ry >= 10) {
              const ticks = rx >= 18 ? 12 : 8
              for (let k = 0; k < ticks; k++) {
                const a = (k * Math.PI * 2) / ticks
                grp.appendChild(mk(cx + Math.cos(a) * (rx - 2.6), cy + Math.sin(a) * (ry - 2.6), 1, 1, k % 2 ? '#8aa8a0' : '#b6cfc6'))
              }
            }
            // bottom-right inner shadow arc
            for (let a = 0.28; a <= 1.32; a += 0.26) grp.appendChild(mk(cx + Math.cos(a) * (rx - 1.2), cy + Math.sin(a) * (ry - 1.2), 1, 1, fam.dark))
            // top-left glint
            grp.appendChild(mk(cx - rx * 0.52, cy - ry * 0.57, rx >= 12 ? 2 : 1, 1, '#fffdf4'))
            grp.appendChild(mk(cx - rx * 0.34, cy - ry * 0.68, 1, 1, '#fffdf4'))
            el.parentNode.insertBefore(grp, el.nextSibling)
          }
        }
      }
      // dithered fills on large solid shapes give a hand-pixelled texture
      if (tag === 'rect' || tag === 'circle' || tag === 'ellipse') {
        const fam = families.get(el)
        if (fam && fam.key !== 'white' || (fam && fam.key === 'white' && tag === 'rect')) {
          let big = false
          if (tag === 'rect') big = parseFloat(el.getAttribute('width') || '0') >= 22 && parseFloat(el.getAttribute('height') || '0') >= 12
          else if (tag === 'circle') big = parseFloat(el.getAttribute('r') || '0') >= 9
          else big = parseFloat(el.getAttribute('rx') || '0') >= 12
          // keep the presentation attribute a plain hex colour (tests/readers read it),
          // and apply the dither pattern as inline CSS fill so it draws on top.
          if (big && el.getAttribute('fill') && el.getAttribute('fill') !== 'none') {
            el.style.fill = `url(#${prefix}-${fam.key})`
            patternUsed.add(fam.key)
          }
        }
      }
      // larger closed paths (beakers, plates, leaves, blocks) get the same grain
      if (tag === 'path') {
        const fam = families.get(el)
        const fill = el.getAttribute('fill')
        const d = el.getAttribute('d') || ''
        if (fam && fill && fill !== 'none' && fam.key !== 'white' && d.length >= 26) {
          el.style.fill = `url(#${prefix}-${fam.key})`
          patternUsed.add(fam.key)
        }
      }
      // shaded pixel sphere on filled medium circles / ellipses
      if ((tag === 'circle' || tag === 'ellipse') && opts.circleHighlight) {
        const fam = familyOf(el.getAttribute('fill'), false)
        if (fam && !['white', 'glass', 'paleBlue', 'warm'].includes(fam.key)) {
          let cx, cy, rx, ry
          if (tag === 'circle') {
            cx = parseFloat(el.getAttribute('cx') || '0'); cy = parseFloat(el.getAttribute('cy') || '0'); rx = ry = parseFloat(el.getAttribute('r') || '0')
          } else {
            cx = parseFloat(el.getAttribute('cx') || '0'); cy = parseFloat(el.getAttribute('cy') || '0'); rx = parseFloat(el.getAttribute('rx') || '0'); ry = parseFloat(el.getAttribute('ry') || '0')
          }
          if (rx >= 4 && ry >= 4) {
            const NS = 'http://www.w3.org/2000/svg'
            const grp = svg.ownerDocument.createElementNS(NS, 'g')
            grp.setAttribute('data-pxf-shade', '1')
            const mkShape = (fill, ox, oy, kx, ky) => {
              const s = svg.ownerDocument.createElementNS(NS, tag)
              s.setAttribute('cx', cx + ox); s.setAttribute('cy', cy + oy)
              if (tag === 'circle') s.setAttribute('r', rx * kx)
              else { s.setAttribute('rx', rx * kx); s.setAttribute('ry', ry * ky) }
              s.setAttribute('fill', fill)
              return s
            }
            grp.appendChild(mkShape(fam.dark, 0, 0, 1, 1))
            const inset = rx >= 8 ? 0.26 : 0.2
            grp.appendChild(mkShape(fam.main, -rx * inset, -ry * inset, rx >= 8 ? 0.9 : 0.88, ry >= 8 ? 0.9 : 0.88))
            const hi = svg.ownerDocument.createElementNS(NS, 'rect')
            const hs = rx >= 9 ? 2 : 1
            hi.setAttribute('x', Math.round(cx - rx * 0.5)); hi.setAttribute('y', Math.round(cy - ry * 0.56)); hi.setAttribute('width', hs); hi.setAttribute('height', hs); hi.setAttribute('fill', fam.light); hi.setAttribute('data-pxf-hi', '1')
            grp.appendChild(hi)
            el.parentNode.insertBefore(grp, el.nextSibling)
          }
        }
      }
    }
    // colour-family dither patterns (one unique set per SVG)
    const defs = svg.ownerDocument.createElementNS(NS, 'defs')
    defs.setAttribute('data-pxf-defs', '1')
    const patternDots = {
      ink: [[1, 1, 'light'], [5, 5, 'dark'], [2, 6, 'light']],
      teal: [[0, 0, 'light'], [4, 4, 'light'], [2, 6, 'dark'], [6, 2, 'dark'], [1, 4, 'dark'], [5, 1, 'light']],
      mint: [[0, 0, 'light'], [4, 4, 'light'], [2, 6, 'dark'], [6, 2, 'dark']],
      glass: [[1, 1, 'light'], [2, 1, 'light'], [1, 2, 'light'], [5, 5, 'dark'], [6, 6, 'dark'], [3, 6, 'light'], [7, 2, 'dark']],
      paleBlue: [[0, 1, 'light'], [1, 0, 'light'], [2, 1, 'light'], [4, 4, 'dark'], [5, 3, 'dark'], [6, 4, 'light'], [1, 6, 'light']],
      blue: [[0, 0, 'light'], [3, 3, 'light'], [6, 6, 'dark'], [5, 1, 'dark'], [1, 5, 'dark']],
      warm: [[0, 0, 'light'], [3, 3, 'dark'], [6, 6, 'light'], [1, 5, 'dark'], [5, 2, 'light']],
      gold: [[0, 0, 'light'], [2, 2, 'light'], [4, 4, 'dark'], [6, 6, 'dark'], [1, 4, 'light'], [5, 0, 'dark']],
      coral: [[0, 0, 'light'], [3, 3, 'light'], [6, 2, 'dark'], [2, 6, 'dark'], [4, 5, 'dark']],
      peach: [[0, 0, 'light'], [3, 3, 'light'], [6, 6, 'dark'], [2, 5, 'dark']],
      steel: [[0, 0, 'light'], [2, 2, 'light'], [4, 4, 'dark'], [6, 6, 'dark'], [3, 6, 'light']],
      muted: [[0, 0, 'light'], [4, 4, 'dark'], [2, 6, 'light'], [6, 2, 'dark']],
      purple: [[0, 0, 'light'], [4, 4, 'light'], [2, 6, 'dark'], [6, 2, 'dark']],
      white: [[1, 1, 'light'], [5, 5, 'dark'], [3, 6, 'light']],
    }
    for (const key of patternUsed) {
      const f = FAM[key]
      const pat = svg.ownerDocument.createElementNS(NS, 'pattern')
      pat.setAttribute('id', prefix + '-' + key)
      pat.setAttribute('width', '8'); pat.setAttribute('height', '8'); pat.setAttribute('patternUnits', 'userSpaceOnUse')
      const bg = svg.ownerDocument.createElementNS(NS, 'rect')
      bg.setAttribute('width', '8'); bg.setAttribute('height', '8'); bg.setAttribute('fill', f.main)
      pat.appendChild(bg)
      for (const [dx, dy, tone] of patternDots[key] || [[1, 1, 'light'], [5, 5, 'dark']]) {
        const q = svg.ownerDocument.createElementNS(NS, 'rect')
        q.setAttribute('x', dx); q.setAttribute('y', dy); q.setAttribute('width', '1'); q.setAttribute('height', '1'); q.setAttribute('fill', tone === 'light' ? f.light : f.dark)
        pat.appendChild(q)
      }
      defs.appendChild(pat)
    }
    // warm field-note paper as the drawing ground (no border, no caption)
    const paper = svg.ownerDocument.createElementNS(NS, 'pattern')
    paper.setAttribute('id', prefix + '-paper')
    paper.setAttribute('width', '48'); paper.setAttribute('height', '48'); paper.setAttribute('patternUnits', 'userSpaceOnUse')
    const paperBg = svg.ownerDocument.createElementNS(NS, 'rect')
    paperBg.setAttribute('width', '48'); paperBg.setAttribute('height', '48'); paperBg.setAttribute('fill', '#f9f0de')
    const mkDot = (x, y, w, h, c) => {
      const r = svg.ownerDocument.createElementNS(NS, 'rect')
      r.setAttribute('x', x); r.setAttribute('y', y); r.setAttribute('width', w); r.setAttribute('height', h); r.setAttribute('fill', c)
      return r
    }
    paper.append(
      paperBg,
      // small field-sheet cross
      mkDot(15, 14, 1, 5, '#ead8b2'), mkDot(13, 16, 5, 1, '#ead8b2'),
      // faint contour dashes and dots, kept low-contrast so labels stay dominant
      mkDot(31, 8, 3, 1, '#eddcc0'), mkDot(35, 10, 2, 1, '#eddcc0'), mkDot(38, 13, 4, 1, '#ead8b2'), mkDot(40, 15, 2, 1, '#eddcc0'),
      mkDot(27, 34, 3, 1, '#eddcc0'), mkDot(31, 32, 2, 1, '#eddcc0'), mkDot(34, 35, 4, 1, '#ead8b2'),
      mkDot(8, 37, 2, 1, '#ead8b2'), mkDot(22, 42, 1, 1, '#e5cfa6'), mkDot(43, 28, 1, 1, '#e5cfa6'), mkDot(5, 9, 1, 1, '#e5cfa6'),
      mkDot(42, 43, 2, 2, '#ead8b2'), mkDot(43, 42, 2, 2, '#eddcc0')
    )
    defs.appendChild(paper)
    svg.insertBefore(defs, svg.firstChild)
    const vb = (svg.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(Number)
    if (vb.length === 4 && vb.every(Number.isFinite)) {
      const ground = svg.ownerDocument.createElementNS(NS, 'rect')
      ground.setAttribute('x', vb[0]); ground.setAttribute('y', vb[1]); ground.setAttribute('width', vb[2]); ground.setAttribute('height', vb[3]); ground.setAttribute('fill', '#f9f0de'); ground.style.fill = `url(#${prefix}-paper)`; ground.setAttribute('data-pxf-ground', '1')
      svg.insertBefore(ground, svg.firstChild)
    }
    return svg
  }
  function showpieceHTML(raw, key) {
    if (typeof pixelShowpieces === 'undefined' || !pixelShowpieces[key]) return null
    const item = pixelShowpieces[key]
    const doc = new DOMParser().parseFromString('<div id="pxf-root">' + raw + '</div>', 'text/html')
    const root = doc.getElementById('pxf-root')
    const svg = root && root.querySelector('svg')
    if (!svg) return null
    const vb = (svg.getAttribute('viewBox') || '0 0 360 ' + item.h).trim().split(/[\s,]+/).map(Number)
    if (vb.length !== 4 || !vb.every(Number.isFinite)) return null
    const title = svg.querySelector('title')
    if (item.alt) {
      svg.setAttribute('aria-label', item.alt)
      if (title) title.textContent = item.alt
    }
    const NS = 'http://www.w3.org/2000/svg'
    const ground = doc.createElementNS(NS, 'rect')
    ground.setAttribute('x', vb[0]); ground.setAttribute('y', vb[1]); ground.setAttribute('width', vb[2]); ground.setAttribute('height', vb[3]); ground.setAttribute('fill', '#f8edd2'); ground.setAttribute('data-pxf-ground', '1')
    const img = doc.createElementNS(NS, 'image')
    img.setAttribute('href', item.href)
    img.setAttribute('x', vb[0]); img.setAttribute('y', vb[1]); img.setAttribute('width', vb[2]); img.setAttribute('height', vb[3])
    img.setAttribute('preserveAspectRatio', 'xMidYMid meet')
    img.setAttribute('image-rendering', 'pixelated')
    img.setAttribute('style', 'image-rendering:pixelated')
    img.setAttribute('data-showpiece-plate', key)
    svg.replaceChildren(...(title ? [title.cloneNode(true)] : []), ground, img)
    svg.setAttribute('data-pxf', '1')
    svg.setAttribute('data-pxf-showpiece', key)
    svg.setAttribute('shape-rendering', 'crispEdges')
    return root.innerHTML
  }
  function transformHTML(raw, key) {
    if (!raw || raw.indexOf('<svg') < 0 || typeof DOMParser === 'undefined') return raw
    if (raw.indexOf('data-pxf="1"') >= 0) return raw
    if (cache.has(raw)) return cache.get(raw)
    if (key) {
      const special = showpieceHTML(raw, key)
      if (special) {
        if (cache.size < 4000) cache.set(raw, special)
        return special
      }
    }
    const doc = new DOMParser().parseFromString('<div id="pxf-root">' + raw + '</div>', 'text/html')
    const root = doc.getElementById('pxf-root')
    if (!root) return raw
    for (const svg of Array.from(root.querySelectorAll('svg'))) pixelizeSvg(svg)
    const out = root.innerHTML
    if (cache.size < 4000) cache.set(raw, out)
    return out
  }
  window.pixelFigures = { transform: transformHTML, pixelizeSvg, version: 1 }
})()
