'use strict'

// 课标实验 22—39。每个实例保存自己的实验条件与观察记录，只在取得指定证据后上报。

// Scene-level pixel bench for experiment 22 (iron test). Native SVG on the same
// 320×196 viewBox; all state-dependent colours and labels stay live DOM text.
function pixelTubePairPx(a, b, sa, sb, ca, cb) {
  const seq = (pixelTubePairPx.seq = (pixelTubePairPx.seq || 0) + 1)
  const pid = 'c22p' + seq
  const pal = {
    '#e8eddb': ['#e8eddb', '#b9c6aa', '#f8fbef'],
    '#ebefdf': ['#ebefdf', '#bccbb4', '#fbfdf4'],
    '#b43832': ['#b43832', '#7d1f22', '#ef8a73'],
    '#9f62b8': ['#9f62b8', '#6e3f89', '#d6aee6'],
  }[ca] || ['#dfe9e2', '#8fa8a0', '#ffffff']
  const palB = {
    '#e8eddb': ['#e8eddb', '#b9c6aa', '#f8fbef'],
    '#ebefdf': ['#ebefdf', '#bccbb4', '#fbfdf4'],
    '#b43832': ['#b43832', '#7d1f22', '#ef8a73'],
    '#9f62b8': ['#9f62b8', '#6e3f89', '#d6aee6'],
  }[cb] || ['#dfe9e2', '#8fa8a0', '#ffffff']
  const font = "font-family=\"'Fusion Pixel',monospace\""
  const tube = (cx, tag, name, result, p) => `<g transform="translate(${cx} 6)">
    <path d="M-22 32H22V112H21V124H18V131H14V136H8V140H-8V136H-14V131H-18V124H-21V112H-22Z" fill="#e9f5ef" stroke="#19393f" stroke-width="2" stroke-linejoin="miter"/>
    <path d="M-18 85H18V120H16V128H13V132H9V136H-9V136H-13V132H-16V128H-18Z" fill="${p[0]}"/>
    <path d="M-18 85H18V120H16V128H13V132H9V136H-9V136H-13V132H-16V128H-18Z" fill="url(#${pid}lin)"/>
    <rect x="-18" y="84" width="36" height="2" fill="${p[2]}"/><rect x="-18" y="86" width="36" height="1" fill="${p[1]}"/>
    <rect x="-16" y="38" width="3" height="38" fill="#fffdf4"/><rect x="-16" y="80" width="2" height="20" fill="#dcf2e8"/><rect x="9" y="66" width="6" height="1" fill="#fffdf4"/>
    <rect x="-15" y="30" width="30" height="1" fill="#19393f"/><rect x="-18" y="35" width="36" height="1" fill="#bfe3df"/>
    <rect x="22" y="50" width="7" height="1" fill="#68989d"/><rect x="22" y="60" width="5" height="1" fill="#68989d"/><rect x="22" y="70" width="7" height="1" fill="#68989d"/><rect x="22" y="80" width="5" height="1" fill="#68989d"/><rect x="22" y="90" width="7" height="1" fill="#68989d"/><rect x="22" y="100" width="5" height="1" fill="#68989d"/>
    <circle cx="-8" cy="120" r="2" fill="#fffdf4"/><circle cx="7" cy="112" r="1.5" fill="#e9f5ef"/><circle cx="1" cy="128" r="1" fill="#fffdf4"/>
    <rect x="-27" y="25" width="54" height="6" fill="#dcf2e8" stroke="#19393f" stroke-width="2"/>
    <rect x="-24" y="24" width="48" height="2" fill="#add0cc"/><rect x="-20" y="28" width="40" height="1" fill="#19393f"/>
    <text x="0" y="18" text-anchor="middle" font-size="14" fill="#57716d" ${font}>${tag}</text>
  </g>
  <text x="${cx}" y="171" text-anchor="middle" font-size="14" fill="#19393f" ${font}>${name}</text>
  <text x="${cx}" y="188" text-anchor="middle" font-size="14" fill="#106a60" ${font}>${result}</text>`
  const alt = a + '与' + b + '的实验现象'
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 196" width="100%" role="img" aria-label="${alt}" data-pxf="1" shape-rendering="crispEdges" style="display:block;width:100%;height:auto;${font}">
  <title>${alt}</title>
  <defs>
    <pattern id="${pid}paper" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#f8edd2"/><rect x="11" y="9" width="1" height="5" fill="#eadfc6"/><rect x="9" y="11" width="5" height="1" fill="#eadfc6"/><rect x="20" y="20" width="1" height="1" fill="#dcc8a3"/></pattern>
    <pattern id="${pid}lin" width="6" height="6" patternUnits="userSpaceOnUse"><rect x="0" y="0" width="1" height="1" fill="#fffdf4"/><rect x="3" y="3" width="1" height="1" fill="#19393f"/><rect x="1" y="4" width="1" height="1" fill="#fffdf4"/></pattern>
  </defs>
  <rect width="320" height="196" fill="url(#${pid}paper)"/>
  <rect y="157" width="320" height="39" fill="#f1e3c5"/>
  <rect y="157" width="320" height="1" fill="#ead8b2"/>
  <!-- wooden shelf -->
  <rect x="0" y="146" width="320" height="8" fill="#b97a3f"/><rect x="0" y="146" width="320" height="1" fill="#d9a05a"/><rect x="0" y="152" width="320" height="2" fill="#7a4a26"/><rect x="0" y="154" width="320" height="3" fill="#ead8b2"/>
  <rect x="7" y="149" width="14" height="1" fill="#a9682f"/><rect x="34" y="150" width="10" height="1" fill="#7a4a26"/><rect x="112" y="149" width="18" height="1" fill="#a9682f"/><rect x="140" y="150" width="12" height="1" fill="#7a4a26"/><rect x="182" y="149" width="14" height="1" fill="#a9682f"/><rect x="278" y="150" width="18" height="1" fill="#a9682f"/>
  <rect x="56" y="147" width="52" height="2" fill="#7a4a26"/><rect x="212" y="147" width="52" height="2" fill="#7a4a26"/>
  <!-- reagent bottle left: amber -->
  <rect x="8" y="114" width="24" height="32" fill="#b97a3f" stroke="#19393f" stroke-width="2"/><rect x="13" y="108" width="14" height="8" fill="#d9a05a" stroke="#19393f" stroke-width="1"/><rect x="10" y="102" width="20" height="6" fill="#19393f"/>
  <rect x="13" y="116" width="3" height="24" fill="#d9a05a"/><rect x="15" y="121" width="15" height="13" fill="#fff6dc" stroke="#a9682f" stroke-width="1"/><rect x="21" y="124" width="2" height="7" fill="#eb6644"/><rect x="19" y="126" width="6" height="2" fill="#eb6644"/><rect x="10" y="146" width="20" height="2" fill="#7a4a26"/>
  <!-- reagent bottle right: blue -->
  <rect x="288" y="116" width="26" height="30" fill="#3585ae" stroke="#19393f" stroke-width="2"/><rect x="294" y="109" width="14" height="8" fill="#8adae9" stroke="#19393f" stroke-width="1"/><rect x="292" y="104" width="18" height="6" fill="#19393f"/>
  <rect x="292" y="119" width="3" height="23" fill="#8adae9"/><rect x="294" y="123" width="15" height="11" fill="#fff6dc" stroke="#68989d" stroke-width="1"/><rect x="299" y="126" width="4" height="4" fill="#5ec7a4"/><rect x="301" y="128" width="4" height="1" fill="#3585ae"/><rect x="290" y="146" width="22" height="2" fill="#1b4f6d"/>
  ${tube(82, '甲', a, sa, pal)}
  ${tube(238, '乙', b, sb, palB)}
  </svg>`
}


// Scene-level pixel bench for experiment 23 (sulfate / sulfite test): white precipitates appear only when BaCl2 is added and acid is used; all labels and depths are live.
function pixelSulfatePair(alt, nameL, nameR, resultL, resultR, precipL, precipR, depthL, depthR) {
  const seq = (pixelSulfatePair.seq = (pixelSulfatePair.seq || 0) + 1)
  const pid = 'c23p' + seq
  const font = "font-family=\"'Fusion Pixel',monospace\""
  const tube = (cx, tag, name, result, precip, depth, clipId) => {
    const liquidPath = 'M-18 86H18V120H16V128H13V132H9V136H-9V136H-13V132H-16V128H-18Z'
    const precipSvg = precip && depth > 0
      ? `<g clip-path="url(#${clipId})"><rect x="-22" y="${138 - depth}" width="44" height="${depth + 4}" fill="#fffdf4"/><rect x="-22" y="${138 - depth}" width="44" height="${depth + 4}" fill="url(#${pid}prec)"/><circle cx="-13" cy="${138 - depth}" r="3" fill="#fffdf4"/><circle cx="-4" cy="${137 - depth}" r="3" fill="#fffdf4"/><circle cx="6" cy="${138 - depth}" r="3" fill="#fffdf4"/><circle cx="14" cy="${139 - depth}" r="2" fill="#fffdf4"/><circle cx="0" cy="${140 - depth}" r="2" fill="#e3ece2"/><circle cx="-8" cy="${134 - depth}" r="1" fill="#d8e2d8"/><circle cx="7" cy="${132 - depth}" r="1" fill="#d8e2d8"/><circle cx="14" cy="${132}" r="2" fill="#fffdf4"/><circle cx="-11" cy="${139}" r="2" fill="#e3ece2"/></g>`
      : ''
    const bubbles = name === '过氧化氢'
      ? `<circle cx="-8" cy="124" r="2" fill="#fffdf4"/><circle cx="8" cy="112" r="1.5" fill="#fffdf4"/><circle cx="2" cy="102" r="1.5" fill="#fffdf4"/><circle cx="-11" cy="112" r="1" fill="#fffdf4"/><circle cx="11" cy="98" r="1" fill="#fffdf4"/>`
      : `<circle cx="-9" cy="120" r="1.5" fill="#fffdf4"/><circle cx="7" cy="108" r="1" fill="#fffdf4"/>`
    return `<g transform="translate(${cx} 6)">
      <path d="M-22 32H22V112H21V124H18V131H14V136H8V140H-8V136H-14V131H-18V124H-21V112H-22Z" fill="#e9f5ef" stroke="#19393f" stroke-width="2" stroke-linejoin="miter"/>
      <path d="${liquidPath}" fill="#dceff2"/>
      <path d="${liquidPath}" fill="url(#${pid}lin)"/>
      <rect x="-18" y="84" width="36" height="2" fill="#fffdf4"/><rect x="-18" y="86" width="36" height="1" fill="#68989d"/>
      ${bubbles}
      ${precipSvg}
      <rect x="-16" y="38" width="3" height="38" fill="#fffdf4"/><rect x="-16" y="80" width="2" height="20" fill="#dcf2e8"/><rect x="9" y="66" width="6" height="1" fill="#fffdf4"/>
      <rect x="-15" y="30" width="30" height="1" fill="#19393f"/><rect x="-18" y="35" width="36" height="1" fill="#bfe3df"/>
      <rect x="22" y="50" width="7" height="1" fill="#68989d"/><rect x="22" y="60" width="5" height="1" fill="#68989d"/><rect x="22" y="70" width="7" height="1" fill="#68989d"/><rect x="22" y="80" width="5" height="1" fill="#68989d"/><rect x="22" y="90" width="7" height="1" fill="#68989d"/><rect x="22" y="100" width="5" height="1" fill="#68989d"/>
      <rect x="-27" y="25" width="54" height="6" fill="#dcf2e8" stroke="#19393f" stroke-width="2"/>
      <rect x="-24" y="24" width="48" height="2" fill="#add0cc"/><rect x="-20" y="28" width="40" height="1" fill="#19393f"/>
      <text x="0" y="18" text-anchor="middle" font-size="14" fill="#57716d" ${font}>${tag}</text>
    </g>
    <text x="${cx}" y="169" text-anchor="middle" font-size="14" fill="#19393f" ${font}>${name}</text>
    <text x="${cx}" y="186" text-anchor="middle" font-size="14" fill="#106a60" ${font}>${result}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 194" width="100%" role="img" aria-label="${alt}" data-pxf="1" shape-rendering="crispEdges" style="display:block;width:100%;height:auto;${font}">
  <title>${alt}</title>
  <defs>
    <pattern id="${pid}paper" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#f8edd2"/><rect x="11" y="9" width="1" height="5" fill="#eadfc6"/><rect x="9" y="11" width="5" height="1" fill="#eadfc6"/><rect x="20" y="20" width="1" height="1" fill="#dcc8a3"/></pattern>
    <pattern id="${pid}lin" width="6" height="6" patternUnits="userSpaceOnUse"><rect x="0" y="0" width="1" height="1" fill="#fffdf4"/><rect x="3" y="3" width="1" height="1" fill="#3585ae"/><rect x="1" y="4" width="1" height="1" fill="#8adae9"/></pattern>
    <pattern id="${pid}prec" width="4" height="4" patternUnits="userSpaceOnUse"><rect x="0" y="0" width="1" height="1" fill="#fffdf4"/><rect x="2" y="1" width="1" height="1" fill="#e3ece2"/><rect x="1" y="3" width="1" height="1" fill="#d8e2d8"/><rect x="3" y="2" width="1" height="1" fill="#f6fbf4"/></pattern>
    <clipPath id="${pid}c1"><path d="M-18 86H18V120H16V128H13V132H9V136H-9V136H-13V132H-16V128H-18Z"/></clipPath>
    <clipPath id="${pid}c2"><path d="M-18 86H18V120H16V128H13V132H9V136H-9V136H-13V132H-16V128H-18Z"/></clipPath>
  </defs>
  <rect width="320" height="194" fill="url(#${pid}paper)"/>
  <rect y="157" width="320" height="37" fill="#f1e3c5"/><rect y="157" width="320" height="1" fill="#ead8b2"/>
  <!-- wooden shelf -->
  <rect x="0" y="146" width="320" height="8" fill="#b97a3f"/><rect x="0" y="146" width="320" height="1" fill="#d9a05a"/><rect x="0" y="152" width="320" height="2" fill="#7a4a26"/><rect x="0" y="154" width="320" height="3" fill="#ead8b2"/>
  <rect x="7" y="149" width="14" height="1" fill="#a9682f"/><rect x="34" y="150" width="10" height="1" fill="#7a4a26"/><rect x="112" y="149" width="18" height="1" fill="#a9682f"/><rect x="140" y="150" width="12" height="1" fill="#7a4a26"/><rect x="182" y="149" width="14" height="1" fill="#a9682f"/><rect x="278" y="150" width="18" height="1" fill="#a9682f"/>
  <rect x="56" y="147" width="52" height="2" fill="#7a4a26"/><rect x="212" y="147" width="52" height="2" fill="#7a4a26"/>
  <!-- reagent bottle left: amber with droplet mark -->
  <rect x="8" y="114" width="24" height="32" fill="#b97a3f" stroke="#19393f" stroke-width="2"/><rect x="13" y="108" width="14" height="8" fill="#d9a05a" stroke="#19393f" stroke-width="1"/><rect x="10" y="102" width="20" height="6" fill="#19393f"/>
  <rect x="13" y="116" width="3" height="24" fill="#d9a05a"/><rect x="15" y="121" width="15" height="13" fill="#fff6dc" stroke="#a9682f" stroke-width="1"/><path d="M22 123c-3 4-3 6 0 8 3-2 3-4 0-8z" fill="#eb6644"/><rect x="10" y="146" width="20" height="2" fill="#7a4a26"/>
  <!-- reagent bottle right: violet BaCl2 look, no added words -->
  <rect x="288" y="116" width="26" height="30" fill="#7765a4" stroke="#19393f" stroke-width="2"/><rect x="294" y="109" width="14" height="8" fill="#baaddd" stroke="#19393f" stroke-width="1"/><rect x="292" y="104" width="18" height="6" fill="#19393f"/>
  <rect x="292" y="119" width="3" height="23" fill="#baaddd"/><rect x="294" y="123" width="15" height="11" fill="#fff6dc" stroke="#68989d" stroke-width="1"/><rect x="299" y="126" width="4" height="4" fill="#baaddd"/><rect x="300" y="128" width="5" height="1" fill="#573e79"/><rect x="290" y="146" width="22" height="2" fill="#573e79"/>
  ${tube(82, '甲', nameL, resultL, precipL, depthL, pid + 'c1')}
  ${tube(238, '乙', nameR, resultR, precipR, depthR, pid + 'c2')}
  </svg>`
}

function setupChemistryPractical(el, index, saved = labLog(index).live, replacing = false) {
  const ink = '#1b3536',
    green = '#106a60',
    orange = '#c45933',
    gray = '#57716d',
    stroke = '#bbd0cb'
  const clear = '#e4f2f4',
    blue = '#a5d7ee',
    pink = '#f2a8bd',
    gold = '#f4dc93'
  const fixed = (v, n = 2) => Number(v).toFixed(n)
  const join = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('')
  const text = (x, y, label, c = ink, size = 14, align = 'middle') =>
    `<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="${align}">${label}</text>`
  const path = (d, c = ink, w = 1.7, fill = 'none', dash = 'none') =>
    `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="${dash}"/>`
  const rect = (x, y, w, h, fill, edge = 'none', r = 0) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${edge}"/>`
  const circle = (x, y, r, fill, edge = 'none') =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${edge}" stroke-width="1.3"/>`
  const arrow = (x1, y1, x2, y2, c = green) =>
    path(`M${x1} ${y1}L${x2} ${y2}`, c, 1.9) +
    `<path transform="translate(${x2} ${y2}) rotate(${(Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI})" fill="${c}" d="M0 0L-8 -4V4Z"/>`
  const group = (x, y, shape) => `<g transform="translate(${x} ${y})">${shape}</g>`
  const frame = (h, alt, content) =>
    `<svg aria-label="${alt}" role="img" viewBox="0 0 320 ${h}" width="100%" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title>${content}</svg>`
  const bubbles = (x, y, count) =>
    join(count, (i) => circle(x + ((i * 17) % 31) - 15, y - ((i * 23) % 47), 2 + (i % 3), '#fff', '#729ca4'))
  const beaker = (x, name, fill = clear, level = 72, extra = '') =>
    group(
      x,
      0,
      rect(-48, 144 - level, 96, level, fill) +
        path('M-56 43h7v95q0 7 7 7h84q7 0 7-7V43') +
        join(5, (i) => path('M36 ' + (61 + 16 * i) + 'h12', gray, 1)) +
        extra +
        text(0, 169, name)
    )
  const tube = (x, name, fill = clear, solid = '', level = 69, depth = 14, extra = '') => {
    const liquid = (top, c) => path(`M-21 ${top}h42V120a21 21 0 0 1-42 0Z`, 'none', 0, c)
    const sediment = solid
      ? path(
          `M-20 ${122 - depth / 2}Q0 ${128 - depth} 20 ${122 - depth / 2}L20 120a20 20 0 0 1-40 0Z`,
          stroke,
          0.5,
          solid
        ) +
        join(Math.round(depth), (i) =>
          circle(((i * 17) % 35) - 17, 115 - ((i * 23) % Math.max(depth, 1)), 1.9, solid, stroke)
        )
      : ''
    return group(
      x,
      0,
      liquid(141 - level, fill) +
        sediment +
        path('M-22 35V120a22 22 0 0 0 44 0V35M-26 35h52') +
        path('M-16 48V97', '#fff', 2.4) +
        extra +
        text(0, 163, name, ink, 13)
    )
  }
  const tubePair = (a, b, sa, sb, ca, cb, pa = '', pb = '', ea = '', eb = '') =>
    frame(
      196,
      a + '与' + b + '的实验现象',
      tube(82, a, ca, pa, 68, 20, ea) +
        tube(238, b, cb, pb, 68, 20, eb) +
        text(82, 22, '甲', gray) +
        text(238, 22, '乙', gray) +
        text(82, 185, sa, green) +
        text(238, 185, sb, green)
    )
  const splash = (amount, c) =>
    join(amount, (i) => circle(-38 + ((i * 13) % 76), 141 - ((i * 7) % 13), 2 + (i % 2), c, stroke))
  const label = (k, v) => `<div><span>${k}</span><strong>${v}</strong></div>`
  const range = (id, name, min, max, step, value, unit = '', digits = 0) =>
    `<label class="cp-range"><span>${name}<output></output></span><input data-cp="${id}" type="range" aria-label="${name}" min="${min}" max="${max}" step="${step}" value="${value}" data-unit="${unit}" data-digits="${digits}"></label>`
  const select = (id, name, items, start = 0) =>
    `<label class="cp-select"><span>${name}</span><select data-cp="${id}">${items.map((t, i) => `<option value="${i}" ${start === i ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`
  const check = (id, name, checked = false) =>
    `<label class="cp-check"><input type="checkbox" data-cp="${id}" ${checked ? 'checked' : ''}>${name}</label>`
  const buttons = (items) =>
    '<div class="cp-buttons">' +
    items
      .map(
        ([id, t, accent]) =>
          `<button type="button" class="btn${accent ? ' primary' : ''}" data-op="${id}">${t}</button>`
      )
      .join('') +
    '</div>'
  const tip = (t) => '<div class="cp-tip">' + t + '</div>'
  const field = (name) => el.querySelector('[data-cp="' + name + '"]')
  const op = (name) => el.querySelector('[data-op="' + name + '"]')
  const disabled = (id, condition) => {
    op(id).disabled = condition
  }
  const set = (id, val) => {
    field(id).value = val
  }
  // Snapshot variables before the most recent action. Restore that one transition to
  // reproduce a reading, including intermediate operations such as adding a single drop.
  let capture = () => [],
    passed = false
  function memory(defaults, read) {
    capture = () => read().map((v) => (v instanceof Set ? [...v] : Array.isArray(v) ? v.slice() : v))
    return defaults.map((d, j) => {
      const v = saved?.vars?.[j]
      if (d instanceof Set)
        return new Set(
          Array.isArray(v)
            ? v.filter((x) => typeof x === 'boolean' || (Number.isInteger(x) && x >= 0 && x < 6))
            : []
        )
      if (Array.isArray(d))
        return Array.isArray(v)
          ? v.filter((t) => ['氯化钡', '氢氧化钠', '碳酸钠', '过滤', '盐酸'].includes(t)).slice(0, 5)
          : []
      if (d === null)
        return v && [0, 1, 2].includes(v.conc) && [0, 1, 2].includes(v.temp) && typeof v.cat === 'boolean'
          ? { conc: v.conc, temp: v.temp, cat: v.cat }
          : null
      if (typeof d === 'number')
        return Number.isInteger(v) && v >= 0 && v <= (index === 33 ? 2470 : 8) ? v : d
      return typeof v === 'boolean' ? v : d
    })
  }
  function activity(goal, controls, advance) {
    el.classList.add('chem-pract')
    el.innerHTML = `
    <div class="cp-head"><span class="cp-note">模拟实验 · 课堂实操需教师指导</span><button type="button" data-op="reset">重置实验</button></div>
    <div class="cp-goal">${goal}</div>
    <div class="cp-body">
      <div><div class="cp-figure"></div><div class="bench-lens">${btn(icon('expand', 15) + '仪器图', 'instrument:picture', 'text')}</div><div class="cp-metrics"></div></div>
      <div class="cp-controls">${controls}<div class="cp-save"><button type="button" class="btn" data-observe>记录现象</button></div></div>
    </div>
    <div class="cp-findings" aria-live="polite"></div>
    <div class="cp-state" role="status"></div>
    <details class="cp-explain"><summary>怎么从现象写出结论</summary><div></div></details><div class="saved-readings" id="measurements"></div>`
    const local = (key) => el.querySelector('.cp-' + key)
    const inputs = Array.from(el.querySelectorAll('[data-cp]'))
    function values() {
      const s = {}
      for (const input of inputs) {
        const x = input.type === 'checkbox' ? input.checked : Number(input.value)
        s[input.dataset.cp] = x
        if (input.type === 'range') {
          const v = fixed(x, +input.dataset.digits) + input.dataset.unit
          input.previousElementSibling.querySelector('output').textContent = v
          input.setAttribute('aria-valuetext', v)
        }
      }
      return s
    }

    const operations = Array.from(el.querySelectorAll('[data-op]')).filter((o) => o.dataset.op !== 'reset')
    let snapshot = null
    function showRows() {
      labRows(el.querySelector('#measurements'), index, (frame) =>
        setupChemistryPractical(el, index, frame, true)
      )
    }
    function record() {
      const config = inputs.map((input) => {
        const label = input.closest('label')
        const title = input.getAttribute('aria-label') || label.textContent.trim()
        return [
          title,
          input.type === 'checkbox'
            ? input.checked
              ? '是'
              : '否'
            : input.type === 'range'
              ? label.querySelector('output').textContent
              : input.selectedOptions[0].textContent,
        ]
      })
      const last = operations.find((o) => o.dataset.op === snapshot.action)
      if (last) config.push(['刚才操作', last.textContent])
      const metrics = Array.from(local('metrics').querySelectorAll('div'), (row) => [
        row.querySelector('span').textContent,
        row.querySelector('strong').textContent,
      ])
      const msg = recordLabRow(index, config, metrics, local('findings').textContent, snapshot)
      showRows()
      return msg
    }
    function update(action, initial = false) {
      const fields = values()
      snapshot = { fields: { ...fields }, action, vars: capture(), passed }
      const [image, metrics, observation, evidence, guide] = advance(fields, action)
      values()
      local('figure').innerHTML = typeof pixelFigures !== 'undefined' ? pixelFigures.transform(image) : image
      local('metrics').innerHTML = metrics
      local('findings').textContent = observation
      local('state').innerHTML =
        evidence === true || passed ? '<strong>已完成本次模拟，可继续换条件比较。</strong>' : evidence
      local('explain').querySelector('div').textContent = guide
      const completed = evidence === true && !passed
      if (completed) passed = true
      if (!initial || replacing) saveLabStep(index, snapshot, '', passed)
      if (completed && !initial) {
        record()
        el.dispatchEvent(new CustomEvent('practical-complete', { bubbles: true, detail: { index } }))
      }
    }
    el.querySelector('[data-observe]').onclick = () => toast(record())
    for (const input of inputs) {
      const handler = () => update(input.dataset.cp)
      if (input.type === 'range') input.oninput = handler
      else input.onchange = handler
    }
    for (const btn of el.querySelectorAll('[data-op]')) {
      btn.onclick = () =>
        btn.dataset.op === 'reset' ? setupChemistryPractical(el, index, null, true) : update(btn.dataset.op)
    }
    if (saved) {
      for (const input of inputs) {
        const val = saved.fields[input.dataset.cp]
        if (input.type === 'checkbox') input.checked = val === true
        else if (input.type === 'range') {
          if (Number.isFinite(val) && val >= +input.min && val <= +input.max) input.value = val
        } else if (Number.isInteger(val) && input.options[val]) input.value = val
      }
      passed = saved.passed === true
    }
    const known =
      inputs.some((o) => o.dataset.cp === saved?.action) ||
      operations.some((o) => o.dataset.op === saved?.action)
    update(known ? saved.action : 'start', true)
    showRows()
  }

  // 容量瓶和放大的弯月面使用同一液面偏移量。
  if (index === 21) {
    let [measured, washed] = memory([false, false], () => [measured, washed])
    activity(
      '用 NaCl 配制 100 mL、0.100 mol/L 的溶液。先比较一次转移误差，再配准浓度。',
      range('mass', '称取 NaCl', 0.485, 0.685, 0.005, 0.575, ' g', 3) +
        check('wash', '洗涤烧杯，洗液全部转入') +
        check('cool', '冷却至室温后定容', true) +
        range('level', '液面相对刻线', -2, 2, 1, -1, ' 格') +
        buttons([['finish', '定容并核算', 1]]) +
        tip(
          'NaCl 为 58.5 g/mol。误差模型中，未洗涤损失溶质 2%，热定容后体积收缩 1%。示意图每格对应 0.2 mL，实际容量瓶仅有一条标线。'
        ),
      ({ mass, wash, cool, level }, action) => {
        const y = 54 - level * 8,
          vol = (100 + 0.2 * level) * (cool ? 1 : 0.99)
        const c = (((mass * (wash ? 1 : 0.98)) / 58.5) * 1000) / vol
        const run = action === 'finish'
        if (run && !wash) measured = true
        if (run && wash && cool && !level && mass === 0.585) washed = true
        const flask =
          path(
            `M75 ${y - 2}q10 4 20 0V90L138 159Q145 173 130 173H40Q25 173 32 159L75 90Z`,
            'none',
            0,
            '#b8dce5'
          ) +
          path('M69 13H101M75 13V90L32 159Q25 173 40 173H130Q145 173 138 159L95 90V13') +
          path('M69 54H101', orange, 2) +
          text(85, 153, '100 mL') +
          path('M110 54L193 28M110 54L193 130', stroke, 1, 'none', '4 4') +
          rect(193, 28, 103, 102, 'white', stroke, 4) +
          path(`M203 ${y + 11}Q243 ${y + 39} 286 ${y + 11}V122H203Z`, green, 1.4, '#b8dce5') +
          path('M192 79H299', orange, 1.8) +
          text(244, 157, '平视凹液面') +
          text(244, 182, '放大示意', gray, 13)
        return [
          frame(197, '容量瓶与凹液面放大图，当前偏离刻线 ' + level + ' 格', flask),
          label('定容后浓度', run ? fixed(c, 5) + ' mol/L' : '待核算') +
            label('室温下体积', run ? fixed(vol, 2) + ' mL' : '待核算'),
          !run
            ? '调节质量与液面后核算。比较洗涤与不洗涤对溶质总量的影响。'
            : level > 0
              ? '定容过线，不能靠吸出一部分溶液补救。需重新配制。'
              : !wash
                ? '有溶质留在烧杯里。保持其他条件，改为洗涤转移再核算。'
                : !cool
                  ? '热溶液定容后冷却，体积变小。请在室温下重做。'
                  : level < 0
                    ? '液面偏低，溶液体积偏小。'
                    : mass === 0.585
                      ? '凹液面贴合刻线，溶质全部转移，浓度符合目标。'
                      : '液面已对齐，再按目标浓度复核称量值。',
          (measured && washed) ||
            (!measured ? '对照任务 · 不洗涤时核算一次。' : '配制任务 · 完成洗涤、冷却，调整称量值和液面。'),
          'm = cVM = 0.100 × 0.100 × 58.5 = 0.585 g。漏洗改变 n，热定容或看错刻线改变 V。找误差时分别看这两个量，再用 c = n/V 判断方向。',
        ]
      }
    )
  }

  if (index === 22) {
    let [k, m, reveal] = memory([false, false, false], () => [k, m, reveal])
    const samples = [
      [true, true],
      [false, true],
      [true, false],
    ]
    activity(
      '取同一水样的两份试液，分别查找 Fe²⁺、Fe³⁺。除铁离子外无其他干扰。',
      select('sample', '未知样品', ['样品 A', '样品 B', '样品 C']) +
        buttons([
          ['k', '甲加入 KSCN', 1],
          ['m', '乙加入酸性 KMnO₄', 1],
        ]) +
        select('guess', '原液含有', ['请选择', '只有 Fe²⁺', '只有 Fe³⁺', '两者都有']) +
        buttons([['verify', '核对推断']]) +
        tip('乙使用少量稀高锰酸钾溶液。观察加入后紫色是否消退，避免氧化剂过量。'),
      ({ sample, guess }, action) => {
        if (action === 'sample') {
          k = m = false
          set('guess', 0)
        }
        if (action === 'k') k = true
        if (action === 'm') m = true
        disabled('k', k)
        disabled('m', m)
        const [ferrous, ferric] = samples[sample],
          tested = m && k
        const a = k ? (ferric ? '红色' : '未见红色') : '待检验',
          b = m ? (ferrous ? '紫色褪去' : '仍显紫色') : '待检验'
        reveal = action === 'verify' && tested && guess !== 0
        const right = reveal && guess === [3, 2, 1][sample]
        return [
          pixelTubePairPx(
            'KSCN',
            '酸性 KMnO₄',
            a,
            b,
            k && ferric ? '#b43832' : '#e8eddb',
            m && !ferrous ? '#9f62b8' : '#ebefdf'
          ),
          label('甲 · 显色检验', a) + label('乙 · 氧化还原检验', b),
          right
            ? '证据吻合。换一个样品，观察哪项检验发生变化。'
            : reveal
              ? '再检查两份证据。使高锰酸钾褪色的离子在检验中被氧化。'
              : !tested
                ? '两份试液分别检验。不要把乙试管反应后产生的离子当作原液成分。'
                : '记录两组现象，判断原液中含有哪些价态的铁。',
          right || '完成两组检验，选择判断并核对。',
          '甲出现红色表明原液有 Fe³⁺。乙的紫色消退表明原液有 Fe²⁺，反应为 5Fe²⁺ + MnO₄⁻ + 8H⁺ → 5Fe³⁺ + Mn²⁺ + 4H₂O。若先氧化再验三价铁，就不能追溯原样了。',
        ]
      }
    )
  }

  if (index === 23) {
    let [acid, barium, prepared] = memory([false, false, false], () => [acid, barium, prepared])
    activity(
      '比较两份亚硫酸钠样品，判断处理后是否生成了更多硫酸根。',
      check('aged', '改用部分氧化的旧样品') +
        buttons([
          ['prep', '甲加过氧化氢，乙加等量水', 1],
          ['acid', '两份均用稀盐酸酸化'],
          ['ba', '两份均加入氯化钡'],
        ]) +
        tip('只比较相同取样量下的现象。实操涉及刺激性气体和含钡废液，需由教师在符合防护要求的环境中组织。'),
      ({ aged }, action) => {
        if (action === 'aged') acid = barium = prepared = false
        if (action === 'prep') prepared = true
        if (action === 'acid') acid = true
        if (action === 'ba') barium = true
        disabled('prep', prepared)
        disabled('acid', !prepared || acid)
        disabled('ba', !prepared || barium)
        const yes = barium && acid,
          blank = barium ? (acid ? (aged ? 8 : 0) : 28) : 0
        const b = !barium ? '无沉淀' : !acid ? '白色沉淀' : aged ? '少量白色沉淀' : '无沉淀'
        const altSulfate = '两份样品，甲' + (barium ? '白色沉淀' : '无沉淀') + '，乙' + b
        return [
          pixelSulfatePair(
            altSulfate,
            prepared ? '过氧化氢' : '原液',
            prepared ? '等量水' : '原液',
            barium ? '白色沉淀' : '无沉淀',
            b,
            barium,
            barium && blank > 0,
            barium ? 28 : 0,
            blank
          ),
          label('取样', aged ? '部分氧化' : '新配制') + label('酸化处理', acid ? '已完成' : '尚未酸化'),
          !prepared
            ? '同一份样品分两支试管，先建立对照。'
            : !acid && barium
              ? '两管都可能有白色沉淀。亚硫酸钡也呈白色，继续酸化并比较。'
              : !barium
                ? '处理后仅凭无色不能判断价态。需要检查酸化后能否产生白色沉淀。'
                : aged
                  ? '乙仍有少量沉淀，说明原样含有硫酸根。甲沉淀更多，支持过氧化氢进一步氧化亚硫酸根。'
                  : '仅甲有耐酸白色沉淀，支持亚硫酸根转化为硫酸根。',
          yes || '比较任务 · 完成两份样品的处理、酸化和检验。',
          'SO₃²⁻ + H₂O₂ → SO₄²⁻ + H₂O。稀盐酸排除亚硫酸根干扰，不能改用硫酸引入待检离子。旧样品中若对照也有沉淀，只能据两组差异作判断。',
        ]
      }
    )
  }

  if (index === 24) {
    let [b, h, c, f, a, seq] = memory([false, false, false, false, false, []], () => [b, h, c, f, a, seq])
    activity(
      '盐水含 SO₄²⁻、Mg²⁺、Ca²⁺。用过量试剂除杂，再消除新引入的杂质离子。',
      buttons([
        ['ba', '加入 BaCl₂'],
        ['oh', '加入 NaOH'],
        ['co', '加入 Na₂CO₃'],
        ['filter', '过滤', 1],
        ['acid', '滤液加适量盐酸'],
      ]) +
        tip(
          '按完全沉淀的简化模型操作。系统会拦下导致目标路线失效的步骤，并保留当前样品。含钡废物需专门回收，所得盐不可食用。'
        ),
      (_, action) => {
        let msg = '先处理硫酸根或镁离子。每加一种试剂，都要检查过量部分去了哪里。'
        if (action === 'ba') {
          b = true
          seq.push('氯化钡')
          msg = 'Ba²⁺ 与 SO₄²⁻ 生成白色沉淀。新引入的过量 Ba²⁺ 还在水中。'
        }
        if (action === 'oh') {
          h = true
          seq.push('氢氧化钠')
          msg = 'Mg²⁺ 与 OH⁻ 生成 Mg(OH)₂。过量的 OH⁻ 留在液相。'
        }
        if (action === 'co') {
          if (!b) msg = '若先加碳酸钠，后加的钡盐过量时会留下 Ba²⁺。先处理硫酸根。'
          else if (!h) msg = '镁离子还在，碳酸根也会参与镁的沉淀。先按本路线用 OH⁻ 除镁。'
          else {
            c = true
            seq.push('碳酸钠')
            msg = 'Ca²⁺ 和过量的 Ba²⁺ 被沉淀，再检查上清液里的两种过量阴离子。'
          }
        }
        if (action === 'filter') {
          if (!c) msg = '还有需要沉淀的杂质。本流程只过滤一次，先完成所有沉淀步骤。'
          else {
            f = true
            seq.push('过滤')
            msg = '滤液仍含多余的 OH⁻ 和 CO₃²⁻，要将它们转化为水或逸出的气体。'
          }
        }
        if (action === 'acid') {
          if (!f) msg = '过早加酸会消耗碱或把碳酸盐沉淀重新溶解。先分离固体。'
          else {
            a = true
            seq.push('盐酸')
            msg = '适量 HCl 除去多余 OH⁻ 和 CO₃²⁻。按本模型，滤液中主要含 Na⁺ 和 Cl⁻。'
          }
        }
        for (const [id, used] of [
          ['ba', b],
          ['oh', h],
          ['co', c],
          ['filter', f],
          ['acid', a],
        ])
          disabled(id, used)
        const ions = [
          !b && 'SO₄²⁻',
          !h && 'Mg²⁺',
          !c && 'Ca²⁺',
          b && !c && 'Ba²⁺',
          h && !a && 'OH⁻',
          c && !a && 'CO₃²⁻',
        ].filter(Boolean)
        const solids = [b && 'BaSO₄', h && 'Mg(OH)₂', c && 'CaCO₃', c && 'BaCO₃'].filter(Boolean)
        return [
          frame(
            184,
            '沉淀杯、滤纸和滤液，液相杂质为' + (ions.join('、') || '无'),
            beaker(
              69,
              f ? '固体已转移' : '反应杯',
              f ? 'white' : clear,
              75,
              !f ? splash(solids.length * 10, 'white') : ''
            ) +
              arrow(129, 85, 177, 85, f ? green : stroke) +
              path('M193 15h105l-46 44v24h-13V59Z', gray, 1.5, 'white') +
              (f ? path('M205 24H286L246 57Z', stroke, 1.4, '#e5e6de') : '') +
              path('M191 74v70h108V74') +
              rect(192, 100, 106, 43, f ? clear : 'white') +
              (a ? bubbles(245, 128, 6) : '') +
              text(245, 169, f ? '滤液' : '接收杯')
          ),
          label('液相杂质', ions.join('、') || '已除去') +
            label(f ? '滤渣' : '沉淀', solids.join('、') || '暂无'),
          msg,
          a || '当前路径 · ' + (seq.join(' → ') || '原盐水'),
          'BaCl₂ 要先于 Na₂CO₃，让 CO₃²⁻ 一并除去过量的 Ba²⁺。滤渣中的 CaCO₃、BaCO₃ 和 Mg(OH)₂ 会被酸溶解，必须先过滤后加酸。',
        ]
      }
    )
  }

  if (index === 25) {
    let [metals, chlorine, bromine] = memory([false, false, false], () => [metals, chlorine, bromine])
    activity(
      '完成一组同周期金属对照，再完成两组同主族卤素置换。',
      select('mode', '比较项目', ['Mg、Al 与稀盐酸', '氯水与溴化物', '溴水与碘化物']) +
        check('oxide', '保留铝表面的氧化膜') +
        buttons([['run', '进行对照', 1]]) +
        tip(
          '金属片有效面积、酸量、温度相同。卤素实验用等量卤素水，甲中卤化物过量，乙加等体积水。颜色和气泡为定性示意。'
        ),
      ({ mode, oxide }, action) => {
        const run = action === 'run'
        field('oxide').closest('label').hidden = mode !== 0
        if (run) {
          if (!mode && !oxide) metals = true
          if (mode === 1) chlorine = true
          if (mode === 2) bromine = true
        }
        const film = oxide ? '氧化膜滞后' : '冒泡较慢'
        const images =
          mode === 0
            ? frame(
                191,
                '镁片和铝片在稀盐酸中的早期现象',
                beaker(
                  82,
                  '镁片',
                  clear,
                  90,
                  rect(-30, 127, 60, 9, '#8cacae') + (run ? bubbles(0, 118, 13) : '')
                ) +
                  beaker(
                    237,
                    '铝片',
                    clear,
                    90,
                    rect(-30, 127, 60, 9, '#81999c', oxide ? orange : gray) +
                      (run && !oxide ? bubbles(0, 118, 4) : '')
                  ) +
                  text(82, 24, run ? '冒泡较快' : '待反应', green) +
                  text(237, 24, run ? film : '待反应', green)
              )
            : tubePair(
                mode === 1 ? 'NaBr 溶液' : 'KI 溶液',
                '等体积水',
                run ? (mode === 1 ? '橙黄色' : '棕色') : '无色',
                run ? (mode === 1 ? '浅黄绿色' : '橙黄色') : '无色',
                run ? (mode === 1 ? '#e9a547' : '#89512c') : clear,
                run ? (mode === 1 ? '#ebefac' : '#e9a547') : clear
              )
        return [
          images,
          label('同周期对照', metals ? '已控制表面条件' : '待验证') +
            label('同主族对照', Number(chlorine) + Number(bromine) + ' / 2'),
          !run
            ? '点击进行对照，比较相同时间或相同光程下的两组现象。'
            : !mode
              ? oxide
                ? '氧化铝先与酸反应，可能暂时看不到气泡。去膜后重新对照。'
                : '这组条件下镁表面气泡更密。仅凭一次快慢还不能概括所有金属性质。'
              : mode === 1
                ? '甲中出现溴的橙黄色，乙保留氯水的浅黄绿色。Cl₂ 将 Br⁻ 氧化。'
                : '甲中生成的碘与过量 I⁻ 形成棕色溶液。Br₂ 将 I⁻ 氧化。',
          (metals && chlorine && bromine) || '在比较项目中切换。金属试验要排除氧化膜干扰。',
          '同周期 Mg、Al 的活动性比较需控制表面积和氧化膜。同主族中，Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂，Br₂ + 2I⁻ → 2Br⁻ + I₂，说明这些条件下单质氧化性 Cl₂ > Br₂ > I₂。',
        ]
      }
    )
  }

  if (index === 26) {
    let [reference] = memory([null], () => [reference])
    activity(
      '收集 10 mL 氧气。先记录一组，再只改一个因素，比较平均产气速率。',
      select('conc', 'H₂O₂ 初始浓度', ['0.10 mol/L', '0.20 mol/L', '0.30 mol/L'], 1) +
        select('temp', '反应温度', ['20 ℃', '30 ℃', '40 ℃']) +
        check('cat', '加入固定量催化剂') +
        buttons([['record', '记录为对照', 1]]) +
        tip(
          '各取 20 mL 溶液，气体体积统一折算到 24 L/mol。示例采用一级动力学，升温 10 ℃ 令 k 加倍，加催化剂令 k 变为 3 倍。'
        ),
      (s, action) => {
        function rate({ conc, temp, cat }) {
          const cap = 24 * (conc + 1),
            k = 0.01 * 2 ** temp * (cat ? 3 : 1)
          return { cap, k, t: -Math.log(1 - 10 / cap) / k }
        }
        if (action === 'record') reference = s
        const cur = rate(s),
          ref = reference && rate(reference)
        const changes = reference ? Object.keys(s).filter((k) => s[k] !== reference[k]) : []
        const tmax = 1.35 * Math.max(cur.t, ref?.t || 0)
        const scale = Math.min(
          7.5,
          115 / Math.max(...[cur, ref].filter(Boolean).map((a) => a.cap * (1 - Math.exp(-a.k * tmax))))
        )
        const curve = (a, color, dash = '') => {
          const d = join(
            101,
            (i) =>
              (i ? 'L' : 'M') +
              (45 + 2.4 * i) +
              ' ' +
              (147 - scale * a.cap * (1 - Math.exp((-a.k * tmax * i) / 100)))
          )
          return (
            path(d, color, 2.3, 'none', dash) +
            circle(45 + (240 * a.t) / tmax, 147 - 10 * scale, 4, color, 'white')
          )
        }
        const chart = frame(
          195,
          '氧气体积随时间的曲线，两条曲线在 10 mL 处的横坐标可比较',
          arrow(45, 147, 305, 147, ink) +
            arrow(45, 147, 45, 14, ink) +
            text(7, 15, 'mL', gray, 13, 'start') +
            path('M45 ' + (147 - 10 * scale) + 'H290', gray, 1, 'none', '4 3') +
            text(31, 152 - 10 * scale, '10') +
            text(32, 152, '0') +
            join(3, (i) => text(45 + 120 * i, 166, fixed((tmax * i) / 2, 1), ink, 13)) +
            (ref ? curve(ref, orange, '4 4') : '') +
            curve(cur, green) +
            text(160, 187, '反应时间 / s') +
            text(189, 24, '当前', green) +
            text(261, 24, ref ? '对照' : '', orange)
        )
        const changed = { conc: '初始浓度', temp: '反应温度', cat: '催化剂' }[changes[0]]
        return [
          chart,
          label('当前用时', fixed(cur.t, 2) + ' s') +
            label('对照用时', ref ? fixed(ref.t, 2) + ' s' : '待记录') +
            label('当前速率 / 对照速率', ref ? fixed(ref.t / cur.t) : '—'),
          !ref
            ? '曲线上 10 mL 处的点就是比较基准。记录一次，然后改变条件。'
            : !changes.length
              ? '对照曲线已保存。改变一个参数，无需再次记录。'
              : changes.length === 1
                ? '只改变了' +
                  changed +
                  '。按 10 mL 除以用时，当前平均产气速率是对照的 ' +
                  fixed(ref.t / cur.t) +
                  ' 倍。'
                : '同时改变多个条件，速率差异不能归因给单一因素。恢复其中一些条件再比较。',
          changes.length === 1 || '对照任务 · 保持另外两个变量相同。',
          '相同气体体积和相同温压下，平均产气速率之比等于用时的反比。这里只控制了比较的进度，不能把平均速率比当作全程任意时刻的瞬时速率比。',
        ]
      }
    )
  }

  if (index === 27) {
    let [seen, views] = memory([false, new Set()], () => [seen, views])
    activity(
      '比较断路与闭路，用指针和气泡判断电子定向移动的方向。',
      buttons([
        ['close', '闭合电路', 1],
        ['open', '断开电路'],
      ]) +
        check('reverse', '对调电流计接线') +
        check('conventional', '观察约定电流方向') +
        tip('稀硫酸中放入锌片和铜片，两极不接触。忽略锌表面局部反应，仪表只示意偏转方向。'),
      ({ reverse, conventional }, action) => {
        if (action === 'close') seen = true
        if (action === 'open') seen = false
        disabled('close', seen)
        disabled('open', !seen)
        if (seen) views.add(conventional)
        const sign = seen ? (reverse ? -1 : 1) : 0
        const circuit = frame(
          200,
          '锌铜电池电路图，电流计' + (!seen ? '无偏转' : reverse ? '左偏' : '右偏'),
          rect(39, 112, 242, 57, clear) +
            path('M39 89V169H281V89') +
            text(160, 156, '稀硫酸') +
            path('M76 84V40H96M120 40H244V84') +
            path(seen ? 'M96 40H120' : 'M96 40L116 24', ink, 2.4) +
            circle(163, 40, 30, 'white', ink) +
            path('M142 40Q163 13 184 40', gray, 1.4) +
            path('M163 58L' + (163 + 16 * sign) + ' ' + (sign ? 35 : 27), orange, 2.5) +
            circle(163, 58, 3, ink) +
            text(126, 64, reverse ? '+' : '−', ink, 16) +
            text(201, 64, reverse ? '−' : '+', ink, 16) +
            rect(67, 84, 18, 68, '#8fa9ae', ink) +
            rect(235, 84, 18, 68, '#c97c56', ink) +
            text(76, 191, 'Zn') +
            text(244, 191, 'Cu') +
            (seen
              ? bubbles(216, 153, 8) +
                (conventional ? arrow(225, 81, 100, 81) : arrow(100, 81, 225, 81)) +
                text(162, 103, conventional ? '约定电流' : '电子方向', green)
              : '')
        )
        return [
          circuit,
          label('铜片表面', seen ? '出现气泡' : '无明显气泡') +
            label('电流计', seen ? (reverse ? '左偏' : '右偏') : '零位'),
          !seen
            ? '外电路断开，没有持续通过电流计的电流。'
            : '锌被氧化。铜片上 H⁺ 得电子生成 H₂。' +
              (reverse ? '接线对调改变偏转方向，不改变电极反应。' : '切换方向，比较约定电流与电子运动。'),
          views.size === 2 || '闭合电路后对比电子运动与约定电流方向。',
          '负极 Zn → Zn²⁺ + 2e⁻，正极 2H⁺ + 2e⁻ → H₂↑。电子经导线从锌到铜，约定电流从铜到锌。溶液内由离子迁移导电。',
        ]
      }
    )
  }

  if (index === 28) {
    let [seen] = memory([new Set()], () => [seen])
    const names = ['甲烷', '乙烷', '乙烯', '正丁烷', '异丁烷']
    activity(
      '转动模型，先比较乙烷和乙烯，再数两种丁烷骨架中每个碳的相邻碳数。',
      select('model', '模型', names) +
        range('spin', '整体转角', 0, 360, 5, 20, '°') +
        range('twist', '绕中间单键转动', 0, 360, 5, 60, '°') +
        tip('深色球代表碳，白球代表氢。两种丁烷只画碳骨架。大小与键长为示意，空间位置按理想键角生成。'),
      ({ model, spin, twist }) => {
        const free = model === 1 || model === 3
        field('twist').disabled = !free
        field('twist').closest('label').hidden = !free
        const nodes = [],
          links = []
        function atom(x, y, z, carbon = true) {
          return nodes.push({ x, y, z, carbon }) - 1
        }
        function bond(a, b, two = false) {
          links.push({ a, b, two })
        }
        const rad = Math.PI / 180,
          tau = 2 * Math.PI
        const tetra = [
          [1, 1, 1],
          [1, -1, -1],
          [-1, 1, -1],
          [-1, -1, 1],
        ]
        if (model === 0 || model === 4) {
          const center = atom(0, 0, 0),
            size = model === 0 ? 36 : 43
          for (const [x, y, z] of tetra.slice(0, model === 4 ? 3 : 4))
            bond(center, atom(size * x, size * y, size * z, model === 4))
        } else {
          const spacing = model === 2 ? 37 : 35
          const left = atom(-spacing, 0, 0),
            right = atom(spacing, 0, 0)
          bond(left, right, model === 2)
          for (const side of [-1, 1]) {
            const count = model === 1 ? 3 : model === 2 ? 2 : 1
            const r = model === 3 ? 70 : 52,
              cos = model === 2 ? 0.5 : 1 / 3
            for (let k = 0; k < count; k++) {
              const angle = (tau * k) / count + (side > 0 && free ? twist * rad : 0)
              const y = r * Math.sqrt(1 - cos * cos)
              bond(
                side < 0 ? left : right,
                atom(side * (spacing + r * cos), y * Math.cos(angle), y * Math.sin(angle), model === 3)
              )
            }
          }
        }
        // 先绕碳碳键转动，再变换相机方向，避免把投影中的交叠误作新键。
        const projected = nodes.map((p) => {
          const a = spin * rad,
            b = 26 * rad,
            c = Math.cos(a),
            s = Math.sin(a)
          const z = p.z * c - p.x * s
          return {
            x: 160 + p.x * c + p.z * s,
            y: 106 + p.y * Math.cos(b) - z * Math.sin(b),
            z: p.y * Math.sin(b) + z * Math.cos(b),
            carbon: p.carbon,
          }
        })
        const shapes = []
        for (const { a, b, two } of links) {
          const A = projected[a],
            B = projected[b]
          const line = (d) =>
            path('M' + A.x + ' ' + (A.y + d) + 'L' + B.x + ' ' + (B.y + d), gray, two ? 3.6 : 5)
          shapes.push({ z: (A.z + B.z) / 2, svg: two ? line(-4) + line(4) : line(0) })
        }
        for (const { x, y, z, carbon } of projected) {
          const r = (carbon ? 13 : 9) * (1 + z / 500)
          shapes.push({
            z: z + 100,
            svg:
              circle(x, y, r, carbon ? green : 'white', carbon ? ink : gray) +
              circle(x - r * 0.3, y - r * 0.3, r * 0.22, carbon ? '#6cbcab' : '#e4f1ef'),
          })
        }
        seen.add(model)
        const info = [
          '四个 C—H 键指向四面体的顶点。',
          '两碳之间仅有一个 σ 键。绕单键旋转，氢原子相对位置改变。',
          '双键限制转动，两个碳和四个氢共面。整体转动可看到平面的侧视图。',
          '中间两个碳各连两个碳。转动中间单键后，仍是同一种连接方式。',
          '中心碳连接三个碳，支链无法靠正丁烷简单旋转得到。',
        ][model]
        const compare = [1, 2, 3, 4].filter((i) => !seen.has(i))
        return [
          frame(
            214,
            names[model] + '结构模型，整体转角 ' + spin + ' 度',
            shapes
              .sort((a, b) => a.z - b.z)
              .map((x) => x.svg)
              .join('')
          ),
          label('分子式', ['CH₄', 'C₂H₆', 'C₂H₄', 'C₄H₁₀', 'C₄H₁₀'][model]) +
            label('相邻碳数 · 从少到多', ['0', '1，1', '1，1', '1，1，2，2', '1，1，1，3'][model]),
          info,
          !compare.length || '继续对比 · ' + compare.map((i) => names[i]).join('、'),
          '判断构造异构，先核对分子式，再比较原子连接。乙烷和乙烯分子式不同。正丁烷和异丁烷分子式相同，碳骨架的连接不同。',
        ]
      }
    )
  }

  if (index === 29) {
    let [tested] = memory([new Set()], () => [tested])
    activity(
      '分取乙醇、乙酸两份试液。用碳酸氢钠区分，再查看乙醇的氧化证据。',
      select('test', '实验项目', ['NaHCO₃ 鉴别', '乙醇与热 CuO', '乙酸与乙醇酯化']) +
        buttons([['run', '观察现象', 1]]) +
        tip('各实验使用新样品。反应条件为课堂演示设定，不可直接闻试剂，也不要在家加热有机物。'),
      ({ test }, action) => {
        const run = action === 'run'
        if (run) tested.add(test)
        const exp =
          test === 0
            ? tubePair(
                '乙醇溶液',
                '乙酸溶液',
                run ? '无明显气泡' : '待加入',
                run ? '有气泡' : '待加入',
                clear,
                clear,
                '',
                '',
                '',
                run ? bubbles(0, 120, 11) : ''
              )
            : test === 1
              ? frame(
                  193,
                  '氧化铜与乙醇反应前后的铜丝颜色对照',
                  tube(83, '反应前', clear) +
                    tube(237, run ? '反应后' : '待反应', clear) +
                    [83, 237]
                      .map((x, i) =>
                        group(
                          x,
                          0,
                          path('M0 10V76', orange, 4) +
                            join(5, (j) =>
                              path(
                                'M-12 ' + (78 + 8 * j) + 'q12 -6 24 0',
                                i && run ? '#b65a36' : '#222d34',
                                6
                              )
                            )
                        )
                      )
                      .join('') +
                    arrow(122, 90, 196, 90) +
                    text(83, 186, '黑色', gray) +
                    text(237, 186, run ? '红色' : '黑色', gray)
                )
              : frame(
                  182,
                  '酯化平衡及产物水洗分层示意',
                  text(89, 46, '乙酸 + 乙醇') +
                    arrow(84, 58, 84, 93) +
                    arrow(94, 93, 94, 58) +
                    text(89, 114, '乙酸乙酯 + 水') +
                    tube(241, '接收液', clear, '', 71, 18, run ? rect(-21, 57, 42, 13, gold) : '') +
                    text(240, 20, run ? '上层油状液体' : '待接收', green)
                )
        return [
          exp,
          label('已观察', tested.size + ' / 3'),
          !run
            ? '切换项目后点击观察，先描述现象，再判断反应类型。'
            : [
                '乙酸试管出现气泡。CH₃COOH + HCO₃⁻ → CH₃COO⁻ + CO₂↑ + H₂O。乙醇不发生这一反应。',
                '黑色氧化铜转为红色铜。CH₃CH₂OH + CuO → CH₃CHO + Cu + H₂O。乙醇被氧化。',
                '适宜条件下乙酸与乙醇可逆生成乙酸乙酯与水。接收液分层只提示有难溶液体，不能仅凭外观证明纯度。',
              ][test],
          tested.size === 3 || '轮换三个项目，记录气体、颜色和液体分层。',
          '同样含有 —OH，羧基表现出能与 HCO₃⁻ 反应的酸性，普通醇羟基没有这种表现。两种水溶液都不能用活泼金属可靠区分。',
        ]
      }
    )
  }

  if (index === 30) {
    let [reversed, plated] = memory([false, false], () => [reversed, plated])
    activity(
      '给标有星号的铜片镀铜。换一次接线，比较待镀片质量的增减。',
      range('amps', '电流', 0.1, 1, 0.1, 0.5, ' A', 1) +
        range('time', '通电时间', 1, 10, 1, 5, ' min') +
        check('cathode', '待镀片接负极') +
        check('wet', '称量时带有 10 mg 残液') +
        buttons([['run', '通电并称量', 1]]) +
        tip(
          '两极均为纯铜，待镀片初始干重 5.000 g。溶液为 CuSO₄，取 Cu 为 64 g/mol、F = 96500 C/mol，忽略副反应。'
        ),
      ({ amps, time, cathode, wet }, action) => {
        const run = action === 'run'
        if (run && cathode && !wet) plated = true
        if (run && !cathode) reversed = true
        const charge = amps * time * 60,
          delta = run ? ((32 * charge) / 96500) * (cathode ? 1 : -1) : 0
        const d = Math.sign(delta) * Math.sqrt(Math.abs(delta)) * 18
        const svg = frame(
          193,
          '铜电镀槽，左边是待镀件，连接电源' + (cathode ? '负' : '正') + '极',
          rect(43, 89, 234, 64, blue) +
            path('M43 64V153H277V64') +
            path('M88 63V26H232V63') +
            rect(108, 8, 104, 35, 'white', ink, 4) +
            text(160, 31, '直流电源') +
            text(84, 22, cathode ? '−' : '+', green, 18) +
            text(236, 22, cathode ? '+' : '−', green, 18) +
            rect(79, 53, 18, 36, '#cf8756', ink) +
            rect(223, 53, 18, 36, '#cf8756', ink) +
            rect(78 - d, 89, 20 + 2 * d, 47, '#b06039', ink) +
            rect(222 + d, 89, 20 - 2 * d, 47, '#b06039', ink) +
            text(88, 78, '★', ink) +
            text(160, 124, 'CuSO₄') +
            text(88, 177, '待镀片') +
            text(232, 177, '铜片')
        )
        return [
          svg,
          label('通过电量', run ? fixed(charge, 0) + ' C' : '—') +
            label('待镀片示数', run ? fixed(5 + delta + (wet ? 0.01 : 0), 4) + ' g' : '—') +
            label('待镀片铜的变化', run ? (delta > 0 ? '+' : '') + fixed(delta * 1000, 1) + ' mg' : '—'),
          !run
            ? '先选接线和称量条件，再通电。每次计算均使用原始样片。'
            : cathode
              ? '待镀片作阴极，Cu²⁺ + 2e⁻ → Cu，质量增加。' +
                (wet ? '未干燥的残液使天平读数偏大。' : '铜阳极同时失去等量铜。')
              : '待镀片接正极，Cu → Cu²⁺ + 2e⁻，自身溶解，质量反而减小。',
          (reversed && plated) ||
            (!reversed ? '对照任务 · 观察接正极时的结果。' : '将待镀片接负极，干燥后称量。'),
          '电极由电源连接决定。理论镀层质量 m = MIt/(2F)，t 用秒。天平增重仅在洗净干燥且无镀层损失时才等于析出铜的质量。',
        ]
      }
    )
  }

  if (index === 31) {
    let [supplying, baseline] = memory([true, false], () => [supplying, baseline])
    activity(
      '比较开路、带载和停止供给反应物后的输出。检查电源是否能持续做功。',
      select('load', '外电路', ['开路', '10 Ω 电阻', '20 Ω 电阻', '40 Ω 电阻']) +
        buttons([
          ['stop', '停供反应物', 1],
          ['supply', '恢复供给'],
        ]) +
        range('time', '停供后经过', 0, 60, 5, 0, ' s') +
        tip(
          '教学套件示例曲线。稳态电动势取 0.90 V、等效内阻 2 Ω，停供后按 15 s 的时间常数衰减。实际读数由套件和负载决定。'
        ),
      ({ load, time }, action) => {
        if (action === 'stop') {
          supplying = false
          set('time', 0)
          time = 0
        }
        if (action === 'supply' || action === 'load') {
          supplying = true
          set('time', 0)
          time = 0
        }
        disabled('stop', !supplying)
        disabled('supply', supplying)
        field('time').disabled = supplying
        const resistance = [0, 10, 20, 40][load],
          u0 = load ? (0.9 * resistance) / (resistance + 2) : 0.9
        const u = u0 * Math.exp(-time / 15),
          power = load ? (1000 * u * u) / resistance : 0
        if (supplying && load) baseline = true
        const y = (x) => 139 - 104 * u0 * Math.exp(-x / 15)
        const svg = frame(
          197,
          '负载电压随停供时间变化的模拟曲线，当前输出 ' + fixed(u, 3) + ' 伏',
          arrow(37, 139, 301, 139, ink) +
            arrow(37, 139, 37, 10, ink) +
            text(12, 16, 'V') +
            [0, 0.5, 1]
              .map(
                (v) =>
                  text(27, 144 - v * 104, v, ink, 12, 'end') +
                  path('M37 ' + (139 - v * 104) + 'h247', stroke, 1)
              )
              .join('') +
            join(5, (i) => text(39 + i * 60, 158, i * 15, gray, 12)) +
            path(`M39 ${y(0)}H279`, green, 1.6, 'none', '4 3') +
            (!supplying
              ? path(
                  join(time + 1, (i) => (i ? 'L' : 'M') + (39 + 4 * i) + ' ' + y(i)),
                  orange,
                  2.5
                )
              : '') +
            circle(39 + 4 * time, y(time), 4.4, orange, 'white') +
            text(162, 183, '停供时间 / s') +
            text(172, 22, '供给时电压基线', green, 13)
        )
        return [
          svg,
          label('端电压', fixed(u, 3) + ' V') + label('负载功率', fixed(power, 2) + ' mW'),
          !load
            ? '开路时电压表有示数，外电路电流为零，负载没有得到功率。'
            : supplying
              ? '供给时，虚线表示稳定的带载电压。停供后向右拖动时间，观察输出衰减。'
              : time < 15
                ? '电极上仍有残余反应物，不能把刚刚停供的读数当作零。'
                : '电压随残余反应物消耗而下降。切回供给条件，比较稳态输出和停供读数。',
          (baseline && !supplying && time >= 30 && load > 0) ||
            '先接入电阻，再停供，查看 30 s 或更久后的读数。',
          '带载时 P = U²/R，单位为 W。相同电阻下比较稳态与停供后的电压，排除仅凭开路电压判断功率的错误。切换负载时自动恢复稳态。',
        ]
      }
    )
  }

  if (index === 32) {
    let [seen] = memory([false], () => [seen])
    activity(
      '用等体积水作对照，判断加 KSCN 后的红色变化是否只由稀释造成。',
      range('volume', '甲加 5 mmol/L KSCN', 0, 5, 0.5, 0, ' mL', 1) +
        check('control', '乙加等体积水') +
        tip(
          '两管各 10 mL，Fe³⁺ 与 SCN⁻ 的初始分析浓度均为 1 mmol/L。固定温度，采用 K = 1000 L/mol 的单配合物模型。等光程横向观察。'
        ),
      ({ volume, control }) => {
        // mmol/L 作数值单位，K = 1 L/mmol。取二次方程较小根以满足物料守恒。
        function sample(vol, added) {
          const a = 10 / (10 + vol),
            b = (10 + added * 5) / (10 + vol)
          return (2 * a * b) / (1 + a + b + Math.sqrt((1 + a + b) ** 2 - 4 * a * b))
        }
        const A = sample(volume, volume),
          B = sample(control ? volume : 0, 0)
        const tint = (x) =>
          'rgb(' + [255 - 133 * x, 245 - 357 * x, 238 - 340 * x].map(Math.round).join(',') + ')'
        if (volume && !control) seen = true
        const svg = frame(
          194,
          '甲乙两管溶液以红色深浅表示配离子浓度',
          text(81, 22, '甲 · 加 KSCN') +
            text(239, 22, '乙 · 水对照') +
            tube(81, fixed(10 + volume, 1) + ' mL', tint(A), '', 60 + volume * 6) +
            tube(
              239,
              fixed(10 + (control ? volume : 0), 1) + ' mL',
              tint(B),
              '',
              60 + (control ? volume * 6 : 0)
            ) +
            path('M32 106H287', ink, 1, 'none', '4 4') +
            text(160, 185, '虚线为观察高度', gray, 13)
        )
        return [
          svg,
          label('甲 · 配离子浓度', fixed(A, 3) + ' mmol/L') +
            label('乙 · 配离子浓度', fixed(B, 3) + ' mmol/L'),
          !volume
            ? '起始两管颜色相同。增加甲的 KSCN 加入量。'
            : !control
              ? '甲的体积也变了。给乙补入等体积水，才能把稀释效应单独分离出来。'
              : '等体积对照下，甲比乙红。SCN⁻ 浓度增大促进红色配离子生成。比较的是甲与乙同一时刻的浓度。',
          (seen && control && volume > 0) ||
            (!seen ? '比较任务 · 先只向甲加入 KSCN。' : '让乙补入等体积水，比较红色深浅。'),
          'Fe³⁺ + SCN⁻ ⇌ [FeSCN]²⁺。加入试剂引起的浓度变化与加水稀释同时发生。甲、乙稀释程度一致时，颜色差异支持增加反应物促进生成配离子。',
        ]
      }
    )
  }

  if (index === 33) {
    let [reading, stable, bubble] = memory([0, false, false], () => [reading, stable, bubble])
    activity(
      '用 0.0500 mol/L NaOH 滴定 20.00 mL 盐酸。找到浅粉红终点，读数并比较尖嘴气泡的影响。',
      check('air', '初始尖嘴有气泡 · 占 0.10 mL') +
        buttons([
          ['near', '快滴至读数差 19.50 mL'],
          ['tenth', '加 0.10 mL'],
          ['drop', '加 0.02 mL', 1],
          ['wait', '振荡并观察 30 s'],
          ['again', '换一份样品'],
        ]) +
        tip('25 ℃、指示剂为酚酞。模拟滴定管初读数 0.30 mL，快滴按读数差控制。改变气泡设置将换用新样。'),
      ({ air }, action) => {
        if (action === 'air' || action === 'again') {
          reading = 0
          stable = false
        }
        if (action === 'near') reading = 1950
        if (action === 'tenth') reading += 10
        if (action === 'drop') reading += 2
        if (['near', 'tenth', 'drop'].includes(action)) stable = false
        bubble = air ? 10 : 0
        const delivered = Math.max(0, reading - bubble) / 100
        const total = 20 + delivered
        const delta = (0.05 * (delivered - 20)) / total
        const ph =
          delta === 0
            ? 7
            : delta > 0
              ? 14 + Math.log10((delta + Math.sqrt(delta ** 2 + 4e-14)) / 2)
              : -Math.log10((-delta + Math.sqrt(delta ** 2 + 4e-14)) / 2)
        const slight = ph >= 8.2 && ph <= 9.6
        if (action === 'wait') stable = true
        disabled('near', reading >= 1950)
        disabled('tenth', reading > 2460)
        disabled('drop', reading >= 2470)
        const color = ph < 8.2 ? clear : slight ? '#f8dce6' : ph < 10.5 ? '#e580a7' : '#c23779'
        const burette = (30 + reading) / 100
        const px = 18 + burette * 3
        const fig = frame(
          225,
          '滴定管读数 ' +
            fixed(burette) +
            ' mL，锥形瓶内' +
            (ph < 8.2 ? '无色' : slight ? '浅粉红色' : '深粉色'),
          rect(70, px, 20, 109 - px, blue) +
            path('M70 12V109H90V12M68 110H92M80 111V133') +
            join(
              6,
              (i) =>
                path('M60 ' + (18 + 15 * i) + 'h10', gray, 1) + text(53, 22 + 15 * i, i * 5, gray, 12, 'end')
            ) +
            path('M66 ' + px + 'h28', orange, 2) +
            rect(66, 111, 28, 5, green) +
            (bubble && !reading ? circle(80, 124, 4, 'white', orange) : '') +
            path('M67 141V163L35 211H125L93 163V141') +
            path('M55 184H105L121 209H39Z', 'none', 0, color) +
            text(176, 22, '滴定管局部 / mL', ink, 13, 'start') +
            rect(201, 35, 81, 104, 'white', stroke) +
            // 放大图固定在当前读数附近，最小刻度 0.10 mL。
            join(4, (i) => {
              const value = (Math.floor((30 + reading) / 10) + i - 1) / 10
              const pos = 77 + i * 19 - 19 - ((30 + reading) % 10) * 1.9
              return path('M190 ' + pos + 'h34', ink, 1) + text(184, pos + 5, fixed(value, 1), ink, 13, 'end')
            }) +
            path('M226 70Q250 84 280 70V136H226Z', green, 1, clear) +
            path('M201 77H290', orange, 1.8) +
            text(223, 163, fixed(burette) + ' mL', green, 17) +
            text(223, 196, ph < 8.2 ? '无色' : slight ? '浅粉红色' : '粉红色过深', ink)
        )
        return [
          fig,
          label('读数差', fixed(reading / 100) + ' mL') +
            label('实际进入瓶中', fixed(delivered) + ' mL') +
            label(
              '按读数计算的盐酸浓度',
              stable && slight ? fixed((0.05 * reading) / 100 / 20, 5) + ' mol/L' : '待判断终点'
            ),
          stable && slight
            ? air
              ? '颜色保持，但尖嘴原有气泡使读数差偏大。排除气泡后再测。'
              : '浅粉红色保持 30 s。终点比恰好中和略晚，计算时保留实际读数。'
            : ph < 8.2
              ? '溶液仍无色，接近终点时改用 0.02 mL 小步加入。'
              : slight
                ? '已出现浅粉红色。暂停滴加，检查振荡后颜色能否保持。'
                : '颜色过深，已明显过量。换一份样品重试，不能倒回滴定液。',
          (stable && slight && !air) || '在无气泡条件下找到浅粉红色终点并观察 30 s。',
          'c酸 = c碱 × (末读数 − 初读数) / V酸。恰好中和时消耗 20.00 mL 碱液，酚酞显色需极少量碱过量。若尖嘴气泡消失，读数差还包括填充尖嘴的液体，结果偏高。',
        ]
      }
    )
  }

  if (index === 34) {
    let [compare] = memory([false], () => [compare])
    activity(
      '同温同浓度下对比碳酸钠与氯化钠的 pH，再模拟试纸预先沾水。',
      select('salt', '样品', ['NaCl', 'Na₂CO₃', 'NaHCO₃'], 1) +
        select('conc', '分析浓度', ['0.001 mol/L', '0.010 mol/L', '0.100 mol/L'], 1) +
        check('wet', '试纸预先沾水 · 局部稀释为一半') +
        buttons([['test', '点样测 pH', 1]]) +
        tip(
          '右边是相同初始浓度的 NaCl 对照。25 ℃，忽略空气中的 CO₂，以平衡模型估算 pH。试纸色块只用于粗略比较。'
        ),
      ({ salt, conc, wet }, action) => {
        const run = action === 'test',
          C = [0.001, 0.01, 0.1][conc] * (wet ? 0.5 : 1)
        function solve() {
          if (!salt) return 7
          const na = (salt === 1 ? 2 : 1) * C,
            k1 = 4.3e-7,
            k2 = 4.7e-11
          let lo = 0,
            hi = 14
          for (let i = 0; i < 56; i++) {
            const p = (lo + hi) / 2,
              H = 10 ** -p
            const A = (C * (k1 * H + 2 * k1 * k2)) / (H * H + k1 * H + k1 * k2)
            if (H + na > A + 1e-14 / H) lo = p
            else hi = p
          }
          return (lo + hi) / 2
        }
        const p = solve()
        if (run && salt === 1 && !wet) compare = true
        const tint = (v) => (v < 7.5 ? '#6eae79' : v < 9 ? '#469c98' : v < 11 ? '#3e73b5' : '#6655a8')
        const strip = (x, name, v) =>
          rect(x - 22, 20, 44, 107, '#fffdf6', stroke, 4) +
          circle(x, 81, 18, run ? tint(v) : '#efece1') +
          text(x, 151, name) +
          text(x, 174, run ? 'pH ≈ ' + fixed(v, 2) : '未点样', green)
        return [
          frame(
            202,
            'pH 试纸对照及模型估计值',
            strip(82, ['NaCl', 'Na₂CO₃', 'NaHCO₃'][salt], p) +
              strip(238, 'NaCl 对照', 7) +
              text(160, 196, '数值来自计算模型', gray, 12)
          ),
          label('试纸处样品浓度', Number(C.toPrecision(3)) + ' mol/L'),
          !run
            ? '点样观察。变换浓度或试纸条件后需要重新点样。'
            : !salt
              ? '两边均为 NaCl，等温条件下溶液近中性。'
              : wet
                ? '预先润湿使局部样液变稀，测得的碱性比原溶液弱。'
                : salt === 1
                  ? '碳酸钠溶液显碱性。CO₃²⁻ 的水解产生 OH⁻，NaCl 对照近中性。'
                  : 'HCO₃⁻ 能电离也能水解，本模型中水解趋势更强。',
          (compare && wet && run && salt === 1) ||
            (!compare ? '用未沾水试纸比较 Na₂CO₃ 与 NaCl。' : '保持 Na₂CO₃ 条件，改用预先沾水的试纸点样。'),
          'CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻。稀释可提高水解程度，却会降低 OH⁻ 浓度。用 pH 解释碱性洗涤作用需排除温度等其他因素。',
        ]
      }
    )
  }

  if (index === 35) {
    let [drop, solidSeen] = memory([0, false], () => [drop, solidSeen])
    activity(
      '向硫酸铜溶液逐步加入氨水，找出沉淀生成和重新溶解的两个阶段。',
      buttons([
        ['add', '增加一份氨水', 1],
        ['less', '回看上一步'],
        ['extra', '调至过量'],
      ]) + tip('左管为等体积加水对照。每份表示一个相对加样量，颜色和沉淀高度仅示意趋势。含铜废液须回收。'),
      (_, action) => {
        if (action === 'add') drop++
        if (action === 'less') drop--
        if (action === 'extra') drop = 8
        disabled('add', drop >= 8)
        disabled('less', !drop)
        disabled('extra', drop >= 8)
        const d = [0, 12, 21, 31, 27, 19, 11, 5, 0][drop]
        if (d) solidSeen = true
        const tint = [
          blue,
          '#a6d4ec',
          '#b2dcee',
          '#b6dcf0',
          '#749fdd',
          '#4a71cc',
          '#3056ba',
          '#1943a8',
          '#113797',
        ][drop]
        const fig = frame(
          195,
          '左管加水对照，右管加入氨水，第 ' + drop + ' 阶段',
          text(80, 21, '加水对照') +
            text(240, 21, '氨水') +
            tube(80, '浅蓝色', '#b4dcee', '', 53 + drop * 5) +
            tube(240, drop > 4 ? '蓝色加深' : '浅蓝色', tint, d ? '#58afe1' : '', 53 + drop * 5, d) +
            text(80, 184, '无沉淀', green) +
            text(240, 184, d ? '浅蓝色沉淀' : '无沉淀', green)
        )
        return [
          fig,
          label('氨水相对用量', drop + ' / 8') + label('铜的化合价', '+2'),
          !drop
            ? '起始两份均为硫酸铜溶液。先少量加入，再逐渐过量。'
            : drop < 4
              ? '少量氨水提供 OH⁻，出现浅蓝色 Cu(OH)₂ 沉淀。'
              : drop < 8
                ? '随着 NH₃ 增多，沉淀逐渐溶解，溶液颜色加深。'
                : '沉淀已溶解，溶液呈深蓝色。对照管加水后没有出现相同的颜色变化。',
          (solidSeen && drop === 8) ||
            (!solidSeen ? '先观察少量氨水引起的沉淀。' : '继续加至过量，观察沉淀是否消失。'),
          '先有 Cu²⁺ + 2OH⁻ → Cu(OH)₂↓。随后 Cu(OH)₂ + 4NH₃ ⇌ [Cu(NH₃)₄]²⁺ + 2OH⁻。过量氨促使铜形成配离子，属于配位平衡变化，铜的价态保持不变。',
        ]
      }
    )
  }

  if (index === 36) {
    let [water, salt] = memory([false, false], () => [water, salt])
    activity(
      '比较同一批酯化馏出物在不同接收液中的表现，找到保留目标酯并除去酸的方案。',
      select('liquid', '接收液', ['水', '饱和 Na₂CO₃ 溶液', 'NaOH 溶液并长时间加热']) +
        check('dipped', '导管末端浸入接收液') +
        buttons([['collect', '模拟接收并静置', 1]]) +
        tip(
          '左侧代表教师已完成的酯化装置，省略热源与固定件。右侧比较分离条件，仅为模拟，不能据此自行搭建或加热。'
        ),
      ({ liquid, dipped }, action) => {
        const run = action === 'collect' && !dipped
        if (run && !liquid) water = true
        if (run && liquid === 1) salt = true
        const height = !run || liquid === 2 ? 0 : liquid ? 22 : 10
        const fig = frame(
          219,
          '接收液与导管位置示意，接收后上方有机层高度为定性示意',
          path('M41 37V77L13 149Q10 157 21 157H99Q110 157 107 149L79 77V37') +
            path('M29 116H91L105 149Q108 155 99 155H20Q12 155 15 149Z', 'none', 0, '#f8e6b3') +
            rect(35, 30, 50, 12, gray) +
            path('M60 57V13H245V' + (dipped ? 125 : 59), ink, 6) +
            path('M60 57V13H245V' + (dipped ? 125 : 59), 'white', 3) +
            text(67, 105, '酯化液') +
            path('M193 61V161H299V61') +
            rect(194, 105, 104, 55, clear) +
            (height ? rect(194, 105 - height, 104, height, gold) : '') +
            (dipped ? path('M245 103V126', orange, 4) : run ? circle(245, 70, 4, green) : '') +
            (run && liquid === 1 ? bubbles(241, 157, 5) : '') +
            arrow(124, 36, 173, 36) +
            text(149, 58, '馏出物', gray, 13) +
            text(57, 184, '反应端') +
            text(246, 184, ['水', '饱和碳酸钠', '强碱处理'][liquid]) +
            text(160, 211, '有机层以淡黄色标示 · 实际为无色', gray, 13)
        )
        return [
          fig,
          label('管口位置', dipped ? '低于液面，有倒吸风险' : '液面上方') +
            label('上层油状液体', !run ? '待观察' : ['可见', '较多', '明显减少或消失'][liquid]),
          dipped
            ? '当前管口浸入液面。冷却时可能倒吸，模拟已暂停。'
            : !run
              ? '馏出物含乙酸乙酯及少量乙酸、乙醇。分别选择接收液，比较处理后有机层。'
              : [
                  '水可溶解乙醇和部分乙酸，少量酯也溶于水。',
                  '碳酸钠中和乙酸，乙醇进入水层，酯在盐溶液中的溶解度较低，分层更明显。',
                  '强碱长时间加热会使目标酯水解，分离过程中损失产物。',
                ][liquid],
          (water && salt) || (!water ? '以水作接收液，观察一次。' : '换成饱和碳酸钠溶液，对比有机层。'),
          '乙酸 + 乙醇 ⇌ 乙酸乙酯 + 水。分离要看三点，除去酸，洗去醇，尽量保留酯。层的位置取决于密度，不能仅凭气味或分层认定纯度。',
        ]
      }
    )
  }

  if (index === 37) {
    let [added, heated, positive, negative] = memory([false, false, false, false], () => [
      added,
      heated,
      positive,
      negative,
    ])
    activity(
      '用新制氢氧化铜检验乙醛，乙醇作对照。再检查酸性杂质是否干扰判断。',
      check('acid', '两份样品均含足以消耗试剂的余酸') +
        buttons([
          ['mix', '加入两份样品', 1],
          ['heat', '模拟加热', 1],
        ]) +
        tip('更改样品条件会重新取样。采用课堂新制碱性 Cu(OH)₂ 悬浊液的定性模型，含铜废液应回收。'),
      ({ acid }, action) => {
        if (action === 'acid') added = heated = false
        if (action === 'mix') added = true
        if (action === 'heat') heated = true
        disabled('mix', added)
        disabled('heat', !added || heated)
        const interfere = added && acid
        const a = interfere ? '澄清浅蓝色' : heated ? '砖红色沉淀' : '蓝色悬浊液'
        const b = interfere ? '澄清浅蓝色' : heated ? '无砖红色沉淀' : '蓝色悬浊液'
        if (heated && !acid) positive = true
        if (heated && acid) negative = true
        return [
          tubePair(
            added ? '乙醛样品' : '新制试剂',
            added ? '乙醇样品' : '新制试剂',
            a,
            b,
            interfere ? blue : clear,
            interfere ? blue : clear,
            interfere ? '' : heated ? '#b4472d' : '#4fa9e0',
            interfere ? '' : heated ? '#343337' : '#4fa9e0'
          ),
          label('反应环境', interfere ? '酸过量' : '碱性') + label('条件', heated ? '已加热' : '未加热'),
          !added
            ? '初始两管均为蓝色悬浊液，分开比较乙醛与乙醇。'
            : !heated
              ? interfere
                ? '余酸溶解了 Cu(OH)₂。观察后续加热是否还能检出乙醛。'
                : '已经加样。比较同样加热条件下有无砖红色沉淀。'
              : interfere
                ? '两管均无砖红色沉淀。碱性条件被破坏，不能据此断定甲中不存在醛基。'
                : '甲产生砖红色 Cu₂O。乙醇对照没有砖红色沉淀，Cu(OH)₂ 受热可分解为黑色 CuO。',
          (positive && negative) ||
            (!positive ? '在碱性条件下完成两份样品的对照。' : '再勾选含余酸条件，重新加样并加热。'),
          '乙醛的醛基有还原性，Cu²⁺ 被还原为 +1 价。试剂、碱性环境和加热条件必须满足。未知样品还需排除其他还原性物质。',
        ]
      }
    )
  }

  if (index === 38) {
    let [cold, i2, neutral, copper, seen] = memory([false, false, false, false, new Set()], () => [
      cold,
      i2,
      neutral,
      copper,
      seen,
    ])
    activity(
      '从不同时刻的淀粉水解液取样。用两项检验判断哪些证据支持部分水解。',
      select('time', '取样时刻', ['加酸初期', '反应一段时间后', '充分水解后'], 1) +
        buttons([
          ['split', '冷却并分成两份', 1],
          ['iodine', '甲滴加碘液'],
          ['base', '乙中和并调成碱性'],
          ['cu', '乙加新制 Cu(OH)₂ 并加热'],
          ['retry', '重新取样'],
        ]) +
        tip('同一时刻可重复取样。默认原料为纯淀粉，采用淀粉与还原糖的简化检验模型。'),
      ({ time }, action) => {
        if (action === 'time' || action === 'retry') cold = i2 = neutral = copper = false
        if (action === 'split') cold = true
        if (action === 'iodine') i2 = true
        if (action === 'base') neutral = true
        if (action === 'cu') copper = true
        disabled('split', cold)
        disabled('iodine', !cold || i2)
        disabled('base', !cold || copper || neutral)
        disabled('cu', !cold || copper)
        const starch = time < 2,
          sugar = time > 0
        const a = !i2 ? '待检验' : starch ? '显蓝色' : '不显蓝色'
        const b = !copper ? '待检验' : !neutral ? '余酸干扰' : sugar ? '砖红色沉淀' : '无砖红色沉淀'
        if (cold && i2 && neutral && copper) seen.add(time)
        const img = cold
          ? tubePair(
              '检验淀粉',
              '检验还原糖',
              a,
              b,
              i2 ? (starch ? '#233e81' : gold) : clear,
              copper && !neutral ? blue : clear,
              '',
              copper && neutral ? (sugar ? '#bd522d' : '#383e3e') : ''
            )
          : frame(
              193,
              '水解样品冷却后分别检验淀粉和还原糖',
              beaker(68, '酸性水解液', '#e7e8db', 70) +
                path('M119 94H162V44H207M162 94V132H207', gray) +
                text(259, 49, '甲 · 碘液') +
                text(259, 137, '乙 · 铜试剂') +
                text(216, 93, '冷却分样', green)
            )
        return [
          img,
          label('乙的酸碱条件', !cold ? '未分样' : neutral ? '已调至碱性' : '酸性') +
            label('有效对照时刻', seen.size + ' / 3'),
          !cold
            ? '先冷却，避免温度影响碘与淀粉的显色。'
            : copper && !neutral
              ? '余酸会消耗 Cu(OH)₂，乙的结果无效。重新取样，在加铜试剂前调成碱性。'
              : !i2 || !copper
                ? '甲、乙各回答一个问题，保留两项证据再下结论。'
                : [
                    '检测到淀粉，未检出还原糖。此时没有足够证据说明水解已发生。',
                    '甲显蓝，说明仍有淀粉。乙出现砖红色沉淀，说明产生了还原糖。两者共同支持部分水解。',
                    '未检出淀粉，检出还原糖。与充分水解相符，但碘液不显蓝本身不能证明全部转为葡萄糖。',
                  ][time],
          (seen.has(1) && seen.size > 1) ||
            (!seen.has(1) ? '先在反应中途取得两项有效证据。' : '再选另一个取样时刻完成相同检验。'),
          '仅有碘液显蓝，无法区分尚未水解和部分水解。仅有还原糖检验阳性，也无法判断是否仍有淀粉。两份样品必须来自同一时刻。',
        ]
      }
    )
  }
}
