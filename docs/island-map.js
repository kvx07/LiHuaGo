'use strict'
// A book is an archipelago. Keep names and controls in the DOM, the land and water on the integer grid.
const seascapes = [
  // Open water, shallow water, shore, meadow, light, shade, dark trees, pale trees.
  ['#acdeda', '#86ccc5', '#f4db98', '#8dbc68', '#c9db79', '#5e955b', '#26655a', '#499567'],
  ['#a2d7e3', '#83ccd3', '#f7d9a0', '#cb9c5c', '#e9cb74', '#ae7950', '#86543f', '#c6733d'],
  ['#b3d8df', '#94c7d4', '#e6f3ea', '#8dbab4', '#e5f1e8', '#739e9a', '#305c64', '#5a938c'],
  ['#b3e1d4', '#90caba', '#f4d9a6', '#a9bb60', '#e7da7d', '#89974e', '#496d58', '#7e9a59'],
  ['#afcfdc', '#93bfd4', '#f3d1a5', '#b298b0', '#e4b7b3', '#977d9a', '#574867', '#927290'],
  ['#bedde6', '#9bced5', '#f1dfa6', '#86ba7e', '#bddc90', '#549271', '#246658', '#469d76'],
  ['#a6d2d1', '#8cc8c1', '#eedaa3', '#c2ae75', '#e8d18b', '#977b55', '#43695f', '#769764'],
  ['#a3d2dd', '#92c9cb', '#ffda91', '#83b283', '#c1cf72', '#618563', '#345260', '#698679'],
]
const chartRoutes = (() => {
  const maps = new Map()
  function positions(width, n) {
    const columns = width >= n * 135 || n === 1 ? n : width >= 445 || (n === 5 && width >= 310) ? 3 : 2
    const rows = Math.ceil(n / columns)
    const tall = rows === 1 && n >= 3
    const height = rows === 1 ? (tall ? 218 : 170) : rows * 139 + 12
    const points = Array.from({ length: n }, (_, i) => {
      const row = Math.floor(i / columns)
      const count = Math.min(columns, n - row * columns)
      const column = row % 2 === 0 ? i % columns : count - 1 - (i % columns)
      // Odd last rows are centred on the return leg of the trail.
      const x = (width * (column + 0.5)) / count
      const y = rows === 1 ? (tall ? (i % 2 ? 65 : 125) : 66) : 63 + 139 * row + (column % 2 ? 8 : -3)
      return [Math.round(x / 2), Math.round(y / 2)]
    })
    return { points, height, cell: Math.floor(width / columns) }
  }
  function trace(a, b, f) {
    const [x1, y1] = a,
      [x2, y2] = b
    const lift = y1 === y2 ? -4 : y1 < y2 ? -3 : 4
    return [
      Math.round(x1 + (x2 - x1) * f + Math.sin(f * 3.14) * 4),
      Math.round(y1 + (y2 - y1) * f + Math.sin(f * 6.28) * lift),
    ]
  }
  function landscape(ctx, w, h, points, colors, seed, cell) {
    let n = seed * 1293 + 7001
    const random = (m) => Math.floor(((n = (1664525 * n + 1013904223) >>> 0) / 4294967296) * m)
    const [sea, shoal, sand, grass, sun, grove, bark, leaf] = colors
    function px(x, y, width, height, c) {
      ctx.fillStyle = c
      ctx.fillRect(Math.round(x), Math.round(y), Math.round(width), Math.round(height))
    }
    function oval(x, y, rx, ry, c) {
      for (let j = -ry; j <= ry; j++) {
        const size = Math.round(rx * Math.sqrt(1 - (j / (ry + 0.3)) ** 2))
        px(x - size, y + j, size * 2 + 1, 1, c)
      }
    }
    function pine(x, y, z) {
      px(x - 1, y - 6, 2, 6, '#6d503e')
      for (let k = 0; k < 3; k++) {
        const top = y - z + k * 3
        for (let j = 0; j < z / 2; j++) {
          const a = Math.floor(j * 0.48 + k * 0.38)
          px(x - a, top + j, a * 2 + 1, 1, bark)
          if (j < z / 2 - 1) px(x - a, top + j, a + ((j + k) % 2), 1, leaf)
          if (j < 2) px(x - a, top + j, a + 1, 1, seed === 2 ? '#fdf8ef' : sun)
        }
      }
    }
    function stone(x, y, z) {
      px(x - z, y - 1, z * 2 + 1, 2, '#416e73')
      px(x - z + 1, y - z, z * 2 - 1, z, '#638788')
      px(x, y - z + 1, z, z - 1, '#43646e')
      px(x - z + 1, y - z, z, 1, '#e1ddba')
    }
    function beach(x, y, rx, ry, variant) {
      const contour = (dy, a, b, c, lift = 0) => {
        for (let j = -b; j <= b; j++) {
          const delta = (j + variant * 6) * 0.51
          const m = Math.sqrt(1 - (j / (b + 0.25)) ** 2)
          const left = Math.round((a + 2 * Math.sin(delta) + Math.cos(1.7 * delta)) * m)
          const right = Math.round((a + 1.8 * Math.cos(delta) + Math.sin(2.2 * delta)) * m)
          px(x - left, y + dy + j, left + right + 1, lift + 1, c)
        }
      }
      contour(5, rx + 6, ry + 4, shoal)
      contour(4, rx + 4, ry + 3, '#d8f4dd')
      contour(4, rx + 3, ry + 2, '#f8f7df')
      contour(4, rx + 2, ry + 1, '#c2a171')
      contour(2, rx + 2, ry + 2, sand)
      contour(0, rx, ry, '#806848', 3)
      contour(0, rx, ry, '#ad8851', 1)
      contour(-1, rx, ry, '#5e854c', 1)
      contour(-2, rx, ry, grass)
      for (let j = 0; j < rx; j++) {
        const a = random(rx * 2) - rx,
          b = random(ry * 2) - ry
        if ((a * a) / (rx * rx) + (b * b) / (ry * ry) > 0.82) continue
        px(x + a, y + b - 2, random(4) + 1, 1, j % 3 ? sun : grove)
      }
      for (let k = 0; k < 3; k++) {
        const side = (k + variant) % 2 ? 1 : -1
        const xx = x + side * (rx - 6 - random(4)),
          yy = y - random(6) - 2
        if (rx >= 17) pine(xx, yy, 10 + random(7))
        else stone(xx, yy, 2 + random(2))
      }
      if (rx >= 18) {
        for (const side of [-1, 1]) {
          const xx = x + side * (rx - 4)
          stone(xx, y + 3, 2 + random(2))
          px(xx - 3, y + 4, 2, 1, '#fff8d6')
          px(xx - 4, y + 3, 1, 1, '#eb714e')
        }
      }
    }
    px(0, 0, w, h, sea)
    for (let i = 0; i < (w * h) / 87; i++) {
      const x = random(w),
        y = random(h)
      px(x, y, random(3) + 2, 1, ['#ffffff59', shoal, '#ffffff63', '#ffffff35'][random(4)])
      if (i % 4 === 1) px(x - 3, y + 1, 2, 1, '#ffffff63')
    }
    // The corners hint at a larger world.
    for (const [x, y] of [
      [-4, 0],
      [w + 1, h + 1],
      [Math.round(w * 0.6), -12],
    ])
      beach(x, y, 14, 8, seed)
    if (h < 130)
      for (const [x, y] of [
        [Math.round(w * 0.31), h - 3],
        [w - 13, 12],
        [15, h - 13],
      ]) {
        oval(x, y, 8, 2, shoal)
        stone(x, y, 3)
        stone(x + 4, y + 1, 2)
      }
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1],
        b = points[i]
      const dist = Math.hypot(a[0] - b[0], a[1] - b[1])
      for (let j = 2; j < dist; j += 5) {
        const [x, y] = trace(a, b, j / dist)
        px(x - 1, y + 4, 3, 2, '#438f8b')
        px(x - 1, y + 3, 3, 2, '#fff9cc')
      }
    }
    const radius = Math.min(26, Math.floor(cell / 6))
    points.forEach(([x, y], i) => {
      beach(x, y, radius, 10 + (i % 3), i + seed)
      oval(x, y - 1, 10, 4, grove)
      oval(x, y - 2, 10, 4, sand)
    })
    return Array.from({ length: Math.round((w * h) / 1840) }, () => [
      random(w),
      random(h),
      random(80),
    ]).filter(([x, y]) => points.every(([u, v]) => Math.abs(x - u) > 32 || Math.abs(y - v) > 26))
  }
  function draw(el, initial = false) {
    const st = maps.get(el)
    if (!st || el.clientWidth <= 0) return
    const width = el.clientWidth
    if (!initial && width === st.width) return
    st.width = width
    const { points, height, cell } = positions(width, st.nodes.length)
    el.style.height = height + 'px'
    el.style.setProperty('--dockwidth', Math.min(cell - 8, 180) + 'px')
    st.buttons.forEach((b, i) => {
      b.style.left = points[i][0] * 2 + 'px'
      b.style.top = points[i][1] * 2 + 'px'
    })
    const layer = document.createElement('canvas')
    const ctx = st.canvas.getContext('2d')
    const w = (layer.width = st.canvas.width = Math.ceil(width / 2))
    const h = (layer.height = st.canvas.height = Math.ceil(height / 2))
    const { palette, markers } = districtAtlas.scenery(seascapes[st.theme % seascapes.length], st.nodes, cell)
    const sparkles = landscape(layer.getContext('2d'), w, h, points, palette, st.theme, cell)
    const player = dockArt.mini(tripLook(), 14)
    ctx.imageSmoothingEnabled = false
    st.drawFrame = (t) => {
      st.time = t
      ctx.drawImage(layer, 0, 0)
      ctx.fillStyle = '#fffee3'
      for (const [x, y, k] of sparkles) {
        const d = (k + t) % 75
        if (d < 23) ctx.fillRect(x + Math.floor(d / 7), y, 1 + Math.round(3 * Math.sin(d / 7)), 1)
        if (d === 11 || d === 12) ctx.fillRect(x + 3, y - 1, 1, 3)
      }
      // A small explorer stands on the selected island. Position always follows keyboard or tap.
      const [x, y] = points[st.selected]
      const offset = x < 32 ? 11 : -28
      const landmark = markers[st.selected]
      if (landmark) {
        const left = offset < 0 ? x + 13 : x - 13 - landmark.width
        ctx.drawImage(landmark, left, y - landmark.height + 7)
      }
      ctx.drawImage(player, x + offset, y - 17)
    }
    islandMotion.register(st.canvas, st.drawFrame)
  }
  const observer =
    'ResizeObserver' in window
      ? new ResizeObserver((entries) => {
          for (const e of entries) draw(e.target)
        })
      : null
  function drop(el) {
    if (!maps.has(el)) return
    islandMotion.drop(maps.get(el).canvas)
    observer?.unobserve(el)
    maps.delete(el)
  }
  function clear() {
    for (const el of maps.keys()) drop(el)
  }
  function select(el, index) {
    const st = maps.get(el)
    if (!st || !st.nodes[index]) return
    st.selected = index
    st.buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === index)))
    st.drawFrame?.(st.time || 0)
  }
  function mount(el, nodes, selected, theme, callback) {
    if (!nodes.length || !el) return
    drop(el)
    el.innerHTML =
      '<canvas aria-hidden="true"></canvas>' +
      nodes
        .map(({ code, name, done }, i) => {
          const district = districtOf(code)
          const place = district ? '，' + district.name : ''
          const label = esc(i + 1 + '. ' + name + (done ? '，已过关' : '') + place)
          const tick = done ? '<i>' + icon('check', 12) + '</i>' : ''
          return `<button type="button" class="dock${done ? ' settled' : ''}"
            aria-pressed="${selected === i}" aria-label="${label}" title="${esc(name + place)}">
            <span class="dock-sprite">${pixelArt(code, 40)}${tick}</span>
            <span class="dock-label">${esc(name)}</span></button>`
        })
        .join('')
    const buttons = Array.from(el.querySelectorAll('.dock'))
    const canvas = el.querySelector('canvas')
    buttons.forEach((button, i) => {
      button.onclick = () => {
        if (!el.isConnected) return
        select(el, i)
        callback(i)
        const info = el.nextElementSibling
        if (info && innerWidth <= 730) {
          const shift = info.getBoundingClientRect().top + 178 - innerHeight
          if (shift > 0)
            window.scrollBy(0, Math.min(shift, Math.max(0, button.getBoundingClientRect().top - 12)))
        }
      }
      button.onkeydown = (e) => {
        if (!['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp'].includes(e.key)) return
        e.preventDefault()
        const other =
          (i + (['ArrowLeft', 'ArrowUp'].includes(e.key) ? -1 : 1) + buttons.length) % buttons.length
        buttons[other].focus({ preventScroll: true })
        buttons[other].click()
      }
    })
    maps.set(el, { canvas, buttons, nodes, selected, theme })
    draw(el, true)
    observer?.observe(el)
  }
  function repaint() {
    for (const el of maps.keys()) draw(el, true)
  }
  return { mount, select, clear, repaint }
})()
