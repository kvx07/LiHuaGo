'use strict'
// The private state stores only drafts and results. Geometry, explanations,
// keyboard labels and error diagnoses all derive from the same draft.
const physicsHands = (() => {
  const labs = Object.create(null)
  const K = 'var(--hp-ink)',
    S = 'var(--hp-quiet)',
    B = 'var(--hp-blue)',
    T = 'var(--hp-jade)',
    R = 'var(--hp-rust)',
    P = 'var(--hp-purple)',
    W = 'var(--hp-paper)',
    L = 'var(--hp-rule)'
  const pi = Math.PI,
    rad = (d) => (d * pi) / 180,
    cos = (d) => Math.cos(rad(d)),
    sin = (d) => Math.sin(rad(d))
  const clip = (n, a, b) => Math.max(a, Math.min(n, b)),
    round = (v, d = 2) => Number(v.toFixed(d))
  const num = (v, d = 2) => String(round(v, d)).replace('-', '−')
  const sign = (v, d = 2) => (v > 0 ? '+' + num(v, d) : num(v, d))
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('')
  const path = (d, c = K, w = 1.6, fill = 'none', attr = '') =>
    '<path d="' +
    d +
    '" stroke="' +
    c +
    '" stroke-width="' +
    w +
    '" fill="' +
    fill +
    '" stroke-linecap="round" stroke-linejoin="round" ' +
    attr +
    '/>'
  const line = (x, y, u, v, c = K, w = 1.6, dash = '') =>
    path('M' + [x, y] + 'L' + [u, v], c, w, 'none', dash ? 'stroke-dasharray="' + dash + '"' : '')
  const box = (x, y, w, h, c = W, stroke = 'none', r = 0) =>
    '<rect x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '" rx="' +
    r +
    '" fill="' +
    c +
    '" stroke="' +
    stroke +
    '" stroke-width="1.5"/>'
  const dot = (x, y, r = 3, c = K, b = 'none', w = 1.6) =>
    '<circle cx="' +
    x +
    '" cy="' +
    y +
    '" r="' +
    r +
    '" fill="' +
    c +
    '" stroke="' +
    b +
    '" stroke-width="' +
    w +
    '"/>'
  const label = (x, y, t, c = K, size = 13, a = 'middle') =>
    '<text x="' +
    x +
    '" y="' +
    y +
    '" text-anchor="' +
    a +
    '" fill="' +
    c +
    '" font-size="' +
    size +
    '" dy=".33em">' +
    esc(t) +
    '</text>'
  const left = (x, y, t, c = K, n = 13) => label(x, y, t, c, n, 'start')
  const right = (x, y, t, c = K, n = 13) => label(x, y, t, c, n, 'end')
  const group = (s, transform = '', opacity = 1, attrs = '') =>
    '<g transform="' + transform + '" opacity="' + opacity + '" ' + attrs + '>' + s + '</g>'
  const fade = (s, o = 0.3) => group(s, '', o)
  const arrow = (x, y, u, v, c = K, w = 2.4) => {
    const d = Math.hypot(u - x, v - y)
    if (d < 0.75) return dot(x, y, 2, c)
    const a = Math.min(6 + w, d * 0.48) / d,
      dx = (u - x) * a,
      dy = (v - y) * a
    return (
      line(x, y, u - 0.8 * dx, v - 0.8 * dy, c, w) +
      path(
        'M' +
          [u, v] +
          'L' +
          [u - dx + dy * 0.5, v - dy - dx * 0.5] +
          'L' +
          [u - dx - dy * 0.5, v - dy + dx * 0.5] +
          'Z',
        c,
        1,
        c
      )
    )
  }
  const arc = (x, y, r, a, b, c = R, w = 2.2) =>
    path(
      'M' +
        [x + r * cos(a), y + r * sin(a)] +
        'A' +
        [r, r, 0, Math.abs(b - a) > 180 ? 1 : 0, b > a ? 1 : 0, x + r * cos(b), y + r * sin(b)],
      c,
      w
    )
  const plot = (n, fn, c = K, w = 2) =>
    path('M' + Array.from({ length: n + 1 }, (_, i) => fn(i / n)).join('L'), c, w)
  const grid = (x, y, w, h, dx = 20, dy = 20) =>
    fade(
      rep(Math.floor(w / dx) + 1, (i) => line(x + i * dx, y, x + i * dx, y + h, L, 0.8)) +
        rep(Math.floor(h / dy) + 1, (i) => line(x, y + i * dy, x + w, y + i * dy, L, 0.8)),
      0.75
    )
  const field = (x, y, w, h, into = true) =>
    box(x, y, w, h, 'none', L) +
    fade(
      rep(Math.floor(w / 24), (i) =>
        rep(Math.floor(h / 24), (j) => {
          const a = x + ((i + 0.5) * w) / Math.floor(w / 24),
            b = y + ((j + 0.5) * h) / Math.floor(h / 24)
          return into
            ? line(a - 3, b - 3, a + 3, b + 3, B, 1.3) + line(a - 3, b + 3, a + 3, b - 3, B, 1.3)
            : dot(a, b, 2.5, B)
        })
      ),
      0.55
    )
  const axis = (x, y, u, v, text, c = K) =>
    arrow(x, y, u, v, c, 1.8) + (u > x ? right(u + 1, v + 16, text, c) : left(u + 8, v + 1, text, c))
  const dash = (x, y, u, v, c = S) => line(x, y, u, v, c, 1.4, '4 4')
  const soft = (x, y, w, h, c) => fade(box(x, y, w, h, c), 0.12)
  const point = (x, y, r, a) => [x + r * cos(a), y + r * sin(a)]
  const vec = (x, y, r, a, c = K, w = 2.6) => arrow(x, y, ...point(x, y, r, a), c, w)

  function dial(name, min, max, start, format = '', color = B) {
    return {
      name,
      min,
      max,
      start,
      color,
      show: typeof format === 'function' ? format : (v) => num(v) + format,
    }
  }
  function pick(name, q, fig, options, target, why, hints, extra = {}) {
    return {
      name,
      q,
      fig,
      options,
      dials: [dial('', -1, options.length - 1, -1)],
      check: ([i]) => (i === target ? '' : why[i]),
      good: why[target],
      hints,
      ...extra,
    }
  }
  function lab(id, title, ...steps) {
    labs[id] = { title, steps }
  }
  const button = (label, act, cl = '', attrs = '') => btn(label, 'hPhysics:' + act, 'hp-btn ' + cl, attrs)
  function draft(s, lab) {
    const d = handsState(s)
    if (!Number.isInteger(d.i) || d.i < 0 || d.i >= lab.steps.length || !Array.isArray(d.rows))
      Object.assign(d, { i: 0, rows: [] })
    const step = lab.steps[d.i]
    let r = d.rows[d.i]
    if (
      !r ||
      !Array.isArray(r.v) ||
      r.v.length !== step.dials.length ||
      step.dials.some(({ min, max }, j) => !Number.isInteger(r.v[j]) || r.v[j] < min || r.v[j] > max) ||
      ![null, true, false].includes(r.ok) ||
      !Number.isInteger(r.h) ||
      r.h < 0 ||
      r.h > step.hints.length
    ) {
      r = d.rows[d.i] = { v: step.dials.map((f) => f.start), ok: null, h: 0 }
    }
    if (r.ok !== null && (r.ok !== !step.check(r.v) || (step.options && r.v[0] === -1))) r.ok = null
    return { s, lab, d, step, r }
  }
  function current() {
    const id = $('handsLab')?.dataset.id
    return id && labs[id] && $('modal')?.open ? draft(bySkill[id], labs[id]) : null
  }
  const textFor = (fn, v) => (typeof fn === 'function' ? fn(v) : fn)
  const values = ({ step, r }) => step.dials.map((f, i) => f.name + ' ' + f.show(r.v[i])).join('，')
  function figure({ step, r }) {
    const drawing = step.fig(r.v, r.ok, r.flip === true)
    if (!step.at || r.ok) return drawing
    return (
      drawing +
      step
        .at(r.v)
        .map(([x, y], i) => {
          const c = step.dials[i].color
          return (
            '<g data-hpd="' +
            i +
            '">' +
            dot(x, y, 10, 'none', W, 5) +
            dot(x, y, 9, 'none', c, 2) +
            dot(x, y, 19, 'transparent') +
            '</g>'
          )
        })
        .join('')
    )
  }
  function controls({ step, r }) {
    if (step.options)
      return step.options
        .map((txt, i) =>
          button(
            '<span>' + String.fromCharCode(65 + i) + '</span>' + esc(txt),
            'pick:' + i,
            'hp-option',
            'aria-pressed="' + (r.v[0] === i) + '"' + (r.ok ? ' disabled' : '')
          )
        )
        .join('')
    return step.dials
      .map((f, i) => {
        const n = r.v[i],
          value = esc(f.show(n)),
          disabled = r.ok ? ' disabled' : ''
        const tick = (by, icon) =>
          button(
            icon,
            'tick:' + i + ':' + by,
            'hp-tick',
            'aria-label="' +
              (by > 0 ? '增加' : '减少') +
              esc(f.name) +
              '"' +
              (n + by < f.min || n + by > f.max ? ' disabled' : '')
          )
        return (
          '<div class="hp-dial" style="--hp-c:' +
          f.color +
          '"><label for="hp-v' +
          i +
          '">' +
          esc(f.name) +
          '<output>' +
          value +
          '</output></label>' +
          (r.ok
            ? ''
            : '<div>' +
              tick(-1, '−') +
              '<input id="hp-v' +
              i +
              '" type="range" aria-label="' +
              esc(f.name) +
              '" aria-valuetext="' +
              value +
              '" data-hpr="' +
              i +
              '" min="' +
              f.min +
              '" max="' +
              f.max +
              '" step="1" value="' +
              n +
              '"' +
              disabled +
              '>' +
              tick(1, '+') +
              '</div>') +
          '</div>'
        )
      })
      .join('')
  }
  function feedback({ step, r }) {
    const msg = r.ok === null ? '' : r.ok ? textFor(step.good, r.v) : step.check(r.v)
    return (
      (msg
        ? '<div class="hp-result ' +
          (r.ok ? 'hp-good' : 'hp-bad') +
          '"><b>' +
          (r.ok
            ? '✓ ' + (step.options ? '判断正确' : '校验通过')
            : step.predict
              ? '先记下你的判断'
              : '再看一眼') +
          '</b>　' +
          esc(msg) +
          '</div>'
        : '') +
      (!r.ok && r.h
        ? '<div class="hp-guide">' +
          step.hints
            .slice(0, r.h)
            .map((t, i) => '<div><b>提示 ' + (i + 1) + '</b>　' + esc(t) + '</div>')
            .join('') +
          '</div>'
        : '')
    )
  }
  function actions({ step, r, d, lab }) {
    const canAdvance = r.ok || (r.ok === false && step.predict),
      last = d.i === lab.steps.length - 1
    const check = canAdvance
      ? last
        ? btn('完成', 'close', 'hp-btn hp-primary')
        : button(step.next || '下一步', 'next', 'hp-primary')
      : button(
          step.options ? '确认判断' : '检查操作',
          'check',
          'hp-primary',
          r.ok === false || (step.options && r.v[0] === -1) ? 'disabled' : ''
        )
    return (
      (d.i ? button('上一步', 'prev', 'hp-sub') : '') +
      (!canAdvance && r.h < step.hints.length
        ? button(r.h ? '再给一点提示' : '看提示', 'hint', 'hp-sub')
        : '') +
      (r.ok && last
        ? button('重新演练', 'reset', 'hp-sub')
        : r.ok
          ? button('重试本步', 'again', 'hp-sub')
          : '') +
      check
    )
  }
  function readout({ step, r }) {
    return esc(textFor(step.read, r.v) || '')
  }
  function desc(ctx) {
    return [textFor(ctx.step.desc, ctx.r.v) || ctx.step.name, ctx.step.options ? '' : values(ctx)]
      .filter(Boolean)
      .join('。')
  }
  function html(ctx) {
    const { lab, d, step, r } = ctx
    return (
      '<section class="hp"><div class="hp-steps"><strong>' +
      (d.i + 1) +
      ' / ' +
      lab.steps.length +
      '　' +
      esc(step.name) +
      '</strong><span>' +
      lab.steps
        .map((_, i) => '<i class="' + (i === d.i ? 'hp-current' : d.rows[i]?.ok ? 'hp-past' : '') + '"></i>')
        .join('') +
      '</span>' +
      (step.flip ? button(r.flip ? step.flip[1] : step.flip[0], 'flip', 'hp-sub') : '') +
      '</div>' +
      '<h3 id="hp-q" tabindex="-1">' +
      esc(step.q) +
      '</h3><div class="hp-layout"><figure class="hp-view"><svg class="' +
      (step.at && !r.ok ? 'hp-drag' : '') +
      '" viewBox="0 0 360 200" role="img" aria-label="' +
      esc(desc(ctx)) +
      '">' +
      figure(ctx) +
      '</svg>' +
      '<figcaption>' +
      readout(ctx) +
      '</figcaption></figure><div class="hp-controls">' +
      (step.at && !r.ok
        ? '<div class="hp-help">' + esc(step.touch || '拖动图中圆环，或用滑杆与方向键调整。') + '</div>'
        : '') +
      controls(ctx) +
      '</div></div>' +
      '<div class="hp-feedback" role="status" tabindex="-1">' +
      feedback(ctx) +
      '</div><footer>' +
      actions(ctx) +
      '</footer></section>'
    )
  }
  function focusOn(sel) {
    const el = $('handsLab')?.querySelector(sel)
    if (!el) return
    el.focus({ preventScroll: true })
    const rect = el.getBoundingClientRect(),
      dlg = $('modal').getBoundingClientRect()
    if (rect.bottom > dlg.bottom - 12 || rect.top < dlg.top + 55) el.scrollIntoView({ block: 'center' })
  }
  function paint(ctx, reset = false) {
    repaintHands(ctx.s)
    if (reset) {
      $('handsLab')?.querySelector('.hp')?.classList.add('hp-reveal')
      $('modal').scrollTop = 0
      focusOn('#hp-q')
    }
  }
  // Keep the input and SVG root alive. A pointer may cross labels or the
  // diagram edge, and repeated arrow-key input must keep the same focus.
  function refresh(ctx) {
    const { step, r } = ctx,
      root = $('handsLab'),
      svg = root.querySelector('.hp-view svg')
    svg.innerHTML = figure(ctx)
    svg.setAttribute('aria-label', desc(ctx))
    root.querySelector('figcaption').innerHTML = readout(ctx)
    root.querySelectorAll('.hp-dial').forEach((el, i) => {
      const f = step.dials[i],
        v = r.v[i],
        a = el.querySelector('input'),
        buttons = el.querySelectorAll('button')
      a.value = v
      a.setAttribute('aria-valuetext', f.show(v))
      el.querySelector('output').textContent = f.show(v)
      buttons[0].disabled = v === f.min
      buttons[1].disabled = v === f.max
    })
    root.querySelector('.hp-feedback').innerHTML = feedback(ctx)
    root.querySelector('footer').innerHTML = actions(ctx)
  }
  handlers.hPhysics = (op, i, by) => {
    const ctx = current()
    if (!ctx) return
    const { s, r, step, d, lab } = ctx,
      j = Number(i)
    if ((op !== 'check' && !r.ok) || op === 'again' || op === 'reset') handsTouched(s)
    if (op === 'pick' && !r.ok && step.options && Number.isInteger(j) && j >= 0 && j < step.options.length) {
      if (j !== r.v[0]) r.ok = null
      r.v[0] = j
      paint(ctx)
    } else if (op === 'tick' && !r.ok && step.dials[j] && Math.abs(+by) === 1) {
      const f = step.dials[j]
      r.v[j] = clip(r.v[j] + Number(by), f.min, f.max)
      r.ok = null
      refresh(ctx)
      save()
    } else if (op === 'hint' && !r.ok && r.h < step.hints.length) {
      r.h++
      paint(ctx)
      focusOn('.hp-feedback')
    } else if (op === 'check' && r.ok === null && (!step.options || r.v[0] !== -1)) {
      r.ok = !step.check(r.v)
      const diagnosis = !r.ok && step.diagnose ? textFor(step.diagnose, r.v) : ''
      if (diagnosis) r.issue = diagnosis
      // A prediction can be repaired by the later construction and re-test.
      // Only the last successful check can finish this entire activity.
      const finished =
        r.ok &&
        d.i === lab.steps.length - 1 &&
        lab.steps.every((phase, n) => {
          const status = d.rows[n]?.ok
          return status === true || (phase.predict && status === false)
        })
      handsRecord(s, r.ok, step.name + (diagnosis ? ' · ' + diagnosis : ''), finished)
      paint(ctx)
      focusOn('.hp-feedback')
    } else if (op === 'flip' && step.flip) {
      r.flip = !r.flip
      paint(ctx)
    } else if (op === 'prev' && d.i > 0) {
      d.i--
      paint(ctx, true)
    } else if (op === 'next' && d.i < lab.steps.length - 1 && (r.ok || (r.ok === false && step.predict))) {
      d.i++
      paint(ctx, true)
    } else if (op === 'again' && r.ok) {
      d.rows.splice(d.i)
      paint(ctx, true)
    } else if (op === 'reset' && d.i === lab.steps.length - 1 && r.ok) {
      d.rows = []
      d.i = 0
      paint(ctx, true)
    }
  }
  document.addEventListener('input', (e) => {
    if (!e.target.matches?.('#handsLab .hp input[data-hpr]')) return
    const ctx = current(),
      i = Number(e.target.dataset.hpr)
    if (!ctx || ctx.r.ok) return
    const f = ctx.step.dials[i]
    ctx.r.v[i] = clip(Math.round(Number(e.target.value)), f.min, f.max)
    ctx.r.ok = null
    handsTouched(ctx.s)
    refresh(ctx)
    save()
  })
  let drag = null
  document.addEventListener('pointerdown', (e) => {
    const ring = e.target.closest?.('#handsLab [data-hpd]')
    if (!ring || !e.isPrimary || e.button !== 0) return
    const svg = ring.ownerSVGElement,
      ctx = current()
    if (!ctx?.step.at || ctx.r.ok) return
    e.preventDefault()
    svg.setPointerCapture(e.pointerId)
    drag = { id: e.pointerId, svg, i: Number(ring.dataset.hpd), ctx, x: e.clientX, y: e.clientY }
  })
  function movePointer(e) {
    if (!drag || drag.id !== e.pointerId || !drag.svg.isConnected) return
    if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 2) return
    drag.moved = true
    const { svg, i, ctx } = drag,
      { r, step } = ctx
    const m = svg.getScreenCTM()
    if (!m) return
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse())
    const v = r.v.slice(),
      f = step.dials[i]
    if (step.snap) step.snap(p, i, v)
    else {
      let best = Infinity,
        value = v[i]
      for (let n = f.min; n <= f.max; n++) {
        v[i] = n
        const [x, y] = step.at(v)[i],
          dist = Math.hypot(p.x - x, p.y - y)
        if (dist < best) {
          best = dist
          value = n
        }
      }
      v[i] = value
    }
    if (v.some((x, j) => x !== r.v[j])) {
      handsTouched(ctx.s)
      r.v = v
      r.ok = null
      refresh(ctx)
    }
  }
  document.addEventListener('pointermove', movePointer)
  function drop(e) {
    if (drag && drag.id === e.pointerId) {
      // The final touch sample can arrive together with pointerup.
      if (e.type === 'pointerup') movePointer(e)
      drag = null
      save()
    }
  }
  document.addEventListener('pointercancel', drop)
  document.addEventListener('pointerup', drop)
  document.addEventListener('lostpointercapture', drop)

  // Dawn at the quay and the incline above it share a 180 × 100 pixel strip.
  const pixel = (s, x = 0, y = 0, z = 1) =>
    group(s, 'translate(' + x + ' ' + y + ') scale(' + z + ')', 1, 'shape-rendering="crispEdges"')
  function tile(rows, paint) {
    return rows
      .map((row, j) =>
        Array.from(row.matchAll(/(.)\1*/g), (m) =>
          paint[m[1]] ? box(m.index, j, m[0].length, 1, paint[m[1]]) : ''
        ).join('')
      )
      .join('')
  }
  const pine = tile(
    [
      '....e....',
      '...ee....',
      '...feh...',
      '..hfffh..',
      '...ffh...',
      '..hffhh..',
      '.hhfffeh.',
      '..hffhh..',
      '.hhfffeh.',
      'hhffffeeh',
      '...dd....',
      '...dd....',
    ],
    { e: '#77af69', f: '#276866', h: '#1b4956', d: '#503541' }
  )
  const cloud = tile(
    [
      '......aa............',
      '...aaaaaab..aa......',
      '..aaaaaaaabaaaab....',
      'aaaaaaaaaaaaaaaabba.',
      '..bbbbbbbbbbbbbbbbbb',
      '........bbbbbb......',
    ],
    { a: '#fff2cb', b: '#ffd8aa' }
  )
  const mill = tile(
    [
      '.........r.........',
      '........rrr........',
      '.......rryrr.......',
      '......rrryrrr......',
      '.....rrryyrrrr.....',
      '....rrryyyyrrrr....',
      '.....kyyyywwwk.....',
      '.....kyywwwwwk.....',
      '.....kyykkwwwk.....',
      '.....kyykkwwwk.....',
      '.....kyywwwwwk.....',
      '....kyyywwwwwwk....',
      '....kyyywwwkkwk....',
      '....kyyywwwkkwk....',
      '....kyyywwwwwwk....',
      '....kyyywwwwwwk....',
      '...kyyyywwwwwwwk...',
      '...kyyyywwwwwwwk...',
      '...kyyykddkwwwwk...',
      '...kyyykddkwwwwk...',
      '...kyyykddkwwwwk...',
      '..kkkkkkkkkkkkkkk..',
    ],
    { r: '#af4f3f', y: '#e89c63', w: '#fff2c4', k: '#693e42', d: '#b55b3f' }
  )
  const vane = tile(
    [
      '...k...',
      '...k...',
      '...kyww',
      '...kyww',
      '...kyww',
      '...kyww',
      '...kyww',
      '...kyww',
      '...kyww',
      '...kyww',
      '...kyww',
      '...k...',
      '...k...',
      '...k...',
      '...k...',
    ],
    { k: '#7b4e3c', y: '#e58d50', w: '#fff7d1' }
  )
  const car = tile(
    [
      '.........kkkkkkkkk........',
      '.......kkyyttttyhhk.......',
      '......kytbbbhhcbbyyk......',
      '.....kytbbbhhhcbbbyyk.....',
      '..kkkyykkkkkkkkkkkkkyykk..',
      '.kyyyyyyyyyyyyyyyyyyyyyyk.',
      'kywrhhhhhhhhhyyyyyyyhwwyk.',
      'kyrhkkkkhhhhhhyykkkkhhhykk',
      'khhkwddwkhhhhhhhkwddwkhhhk',
      '.kkkdddddkkkkkkkddddddkkk.',
      '....kdddk........kdddk....',
      '.....kkk..........kkk.....',
    ],
    {
      k: '#223143',
      d: '#3d5064',
      w: '#ffedc2',
      r: '#e25737',
      y: '#ffba49',
      h: '#cb6034',
      b: '#74c3d8',
      t: '#ffdc75',
      c: '#284554',
    }
  )
  const wagon = tile(
    [
      '.......yyy.............yyyy........',
      '.......yrry............yrrry.......',
      '...kkkkrrrrkkkkkkkkkkkkrrrrrkkk....',
      '..kfffffrrrfffffffffffffrrrffffk...',
      '..kfaaaarrraaaaaaaaaaaaarrrraaak...',
      '..kkkrrrkkkhhhhhhhhhhhhkkrrrkkk....',
      '...khrrihkhhhiihhhhiihhkhrrhhk.....',
      '...khrrhhkhhhiihhhhiihhkhrrhhk.....',
      '....krrihkhhhiihhhhiihhkhrrik......',
      '....krrhhkhhhiihhhhiihhkhrrik......',
      '....krrhhkhhhiihhhhiihhkhrrik......',
      '.....krhhkhhhiihhhhiihhkhrik.......',
      '.....krrrkkkkkkkkkkkkkkkrrrk.......',
      '....kkkkkkkddddddddddddkkkkkk......',
      '....kdfakkdddddddddddddkafadk......',
      '...kkkkkkkkkkkkkkkkkkkkkkkkkkk.....',
      '....kkdddkk.............kkdddkk....',
      '...kkdfafdk............kkdfafdk....',
      '...kddfkfdk............kddfkfdk....',
      '...kkdfafdk............kkdfafdk....',
      '....kkdddkk.............kkdddkk....',
      '.....kkkkk...............kkkkk.....',
    ],
    {
      k: '#233342',
      d: '#5a6171',
      f: '#ffe392',
      a: '#e6a451',
      r: '#bc532c',
      i: '#608690',
      h: '#335965',
      y: '#ffd061',
    }
  )
  function landscape(hill) {
    let bg = rep(9, (i) =>
      box(
        0,
        i * 7,
        180,
        7,
        ['#619cc3', '#77b6ce', '#93c8d2', '#b0d6d0', '#d2e1cc', '#f2dbb0', '#ffd19b', '#ffb883', '#ee9370'][i]
      )
    )
    bg +=
      rep(22, (j) => {
        const w = Math.round(Math.sqrt(121 - (j - 10.5) ** 2))
        return box(120 - w, 22 + j, 2 * w, 1, '#fff5c0')
      }) +
      pixel(cloud, 6, 18, 1.35) +
      pixel(cloud, 74, 10, 0.9) +
      pixel(cloud, 126, 30, 1.2) +
      pixel(cloud, 159, 13)
    bg +=
      rep(4, (i) => box(103 + i * 3, 48 - i * 3, 16 - 2 * i, 1, '#ffecad')) +
      rep(2, (j) =>
        rep(90, (i) => {
          const y = Math.round(
            45 +
              8 * j +
              Math.sin(i * 0.15 + 3 * j) * 5 +
              Math.sin(i * 0.44) * 1.5 -
              Math.max(0, 20 - i) * 0.36
          )
          return box(i * 2, y, 2, 62 - y, ['#a694a0', '#777f93'][j])
        })
      )
    bg +=
      box(0, 58, 180, 42, '#378d9e') +
      box(0, 58, 180, 4, '#6eb6b5') +
      rep(49, (i) =>
        box((7 * i * i + 23 * i) % 176, 58 + ((19 * i) % 35), 2 + (i % 7), 1, i % 3 ? '#5fadae' : '#a1d5c5')
      ) +
      rep(15, (i) => box(114 + Math.round(5 * Math.sin(i)), 58 + i * 2, 5 + (i % 8), 1, '#ffd090'))
    if (hill) {
      bg += rep(57, (i) => {
        const y = Math.round(82 - 21 * Math.sin(i * 0.03) + 2 * Math.sin(i * 0.15))
        return box(123 + i, y, 1, 100 - y, '#356363') + box(123 + i, y, 1, 3, '#82ae66')
      })
      bg +=
        pixel(mill, 141, 42) +
        rep(4, (i) => group(vane, 'translate(150 48) rotate(' + (i * 90 + 28) + ') translate(-3 -15)')) +
        box(149, 47, 3, 3, '#743f36')
      bg += rep(8, (i) => pixel(pine, 120 + i * 8, 71 - i * 2 + (i % 3) * 2, 0.9 + (i % 4) * 0.18))
      bg +=
        rep(157, (i) => {
          const y = Math.round(-12.75 + i * 0.75)
          return (
            box(i, y, 1, Math.max(1, 100 - y), '#37525b') +
            box(i, y, 1, 20 + (i % 29 < 15 ? 9 : 0), '#586062') +
            box(i, y + 7, 1, 8 + Math.floor(4 * Math.sin(i * 0.7)), '#568457') +
            box(i, y + 7, 1, 5, '#99b557')
          )
        }) + rep(22, (i) => pixel(pine, (i * 17) % 111, 68 + ((i * 7) % 27), (i % 5) * 0.23 + 0.85))
    } else {
      bg +=
        pixel(mill, 141, 37) +
        rep(4, (i) => group(vane, 'translate(150 41) rotate(' + (i * 90 + 22) + ') translate(-3 -15)')) +
        box(149, 40, 3, 3, '#743f36')
      bg +=
        box(133, 58, 47, 4, '#4a6970') +
        box(133, 57, 47, 2, '#699764') +
        rep(4, (i) => pixel(pine, 155 + 6 * i, 44 + (i % 3) * 2))
      bg +=
        rep(
          6,
          (i) =>
            box(8 + 33 * i, 74, 7, 26, '#364955') +
            box(8 + 33 * i, 74, 2, 26, '#956159') +
            box(6 + 33 * i, 75, 11, 5, '#543d43')
        ) +
        box(0, 66, 180, 10, '#263d4d') +
        box(0, 66, 180, 2, '#fbc281') +
        box(0, 69, 180, 2, '#ab6152') +
        rep(28, (i) => box(7 * i, 70, 2, 1, '#ffdb93')) +
        box(0, 64, 180, 1, '#596058') +
        rep(15, (i) => box(12 * i, 62, 1, 4, '#414d52'))
    }
    return bg
  }
  const bay = pixel(landscape(false), 0, 0, 2),
    hills = pixel(landscape(true), 0, 0, 2)
  const scene = (s) => '<g class="hp-scene">' + s + '</g>'
  const onSlope = (s) => group(s, 'translate(180 82) matrix(.8 .6 -.6 .8 0 0)')
  const slope = onSlope(
    pixel(
      box(-230, 22, 460, 10, '#363f4c') +
        box(-230, 22, 460, 2, '#ffd18a') +
        box(-230, 25, 460, 3, '#9b6045') +
        rep(23, (i) => box(-225 + 20 * i, 29, 13, 6, '#453f44') + box(-225 + 20 * i, 29, 4, 2, '#b67953'))
    )
  )
  const cart = onSlope(pixel(wagon, -34, -22, 2))
  const incline = onSlope(
    line(-190, 22, 198, 22, K, 2) + rep(35, (i) => line(-185 + 11 * i, 22, -190 + 11 * i, 30, S, 1.3))
  )
  const block = onSlope(box(-31, -21, 62, 42, W, K, 2))
  function coastRoad() {
    return (
      scene(bay + pixel(car, 34, 96, 3) + pixel(car, 226, 96, 3)) +
      label(70, 24, '起初', K, 14) +
      label(268, 24, '2 s 后', K, 14) +
      arrow(23, 58, 143, 58, B, 4) +
      arrow(224, 58, 296, 58, T, 4) +
      label(82, 80, '10 m/s', B, 15) +
      label(264, 80, '6 m/s', T, 15)
    )
  }

  // Velocity addition. Both velocities use the same origin, unit and scale.
  const velocityFig = ([dv], ok) => {
    const x = 60 + 18 * (10 + dv)
    return (
      grid(60, 38, 252, 113, 18, 113) +
      axis(50, 156, 327, 156, 'v / (m·s⁻¹)') +
      rep(
        15,
        (i) =>
          line(60 + 18 * i, 156, 60 + 18 * i, 161, K, 1.5) +
          (i % 2 === 0 && i <= 10 ? label(60 + 18 * i, 173, i) : '')
      ) +
      left(12, 19, '向右为正　·　每格 1 m/s', K) +
      right(49, 51, '初速', B) +
      arrow(60, 51, 240, 51, B, 3.5) +
      right(49, 96, 'Δv', R, 15) +
      dash(240, 51, 240, 156, B) +
      dash(168, 91, 168, 156, T) +
      right(49, 135, '末速', T) +
      arrow(60, 135, 168, 135, T, 3.5) +
      dash(x, 96, x, 156, R) +
      arrow(240, 96, x, 96, R, 3.5) +
      dot(240, 96, 3.5, R) +
      (ok ? label((x + 240) / 2, 78, '−4 m/s', R) : '')
    )
  }
  lab(
    'P01-2',
    '画出汽车的速度变化量',
    pick(
      '先猜方向',
      '汽车始终向右，沿直路匀减速。2 s 内车速从 10 m/s 降到 6 m/s，加速度朝哪边？',
      coastRoad,
      ['向右', '为零', '向左'],
      2,
      [
        '你抓住了汽车向右行驶。加速度描述速度怎样变。少掉的 4 m/s 对应哪边的箭头？动手补一笔。',
        '方向没变，速度的大小却变了。把两个速度画在同一根轴上试试。',
        '车还在向右，速度却在变小。亲手补出缺的箭头，再用它检验方向。',
      ],
      ['想象再过 1 s，车头仍朝哪边，速度箭头会变长还是变短？'],
      {
        desc: '两张测速照片。向右的速度箭头由长变短。',
        predict: true,
        next: '画一笔验证',
        diagnose: ([i]) => (i === 0 ? '混淆速度方向与加速度方向' : '只看方向忽略大小'),
      }
    ),
    {
      name: '首尾相接',
      q: '把橙色箭头接在初速度的末端。怎样拖动圆环，能使初速度加上这支箭头恰等于末速度？',
      dials: [dial('速度变化量', -10, 4, 2, (v) => sign(v) + ' m/s', R)],
      at: ([dv]) => [[240 + 18 * dv, 96]],
      fig: velocityFig,
      read: ([dv]) =>
        '沿水平轴合成　10 ' + (dv < 0 ? '−' : '+') + ' ' + Math.abs(dv) + ' = ' + (10 + dv) + ' m/s',
      check: ([dv]) =>
        dv === -4
          ? ''
          : dv >= 0
            ? '向右接会使车速增加或不变。看看末速度的箭头比初速度短了几格。'
            : '现在合成后是 ' +
              (10 + dv) +
              ' m/s，与末速还差 ' +
              Math.abs(4 + dv) +
              ' 格。' +
              (dv < -4 ? '向右回一点。' : '再向左一些。'),
      good: '起点在 10，终点在 6，所以 Δv = 6 − 10 = −4 m/s。负号给出向左，箭头的长度给出大小。',
      hints: [
        '两支速度箭头已经共用零点。把它们的箭头尖投到橙色那一行。',
        '从初速度尖端的正下方，向末速度尖端所在的竖线画。',
      ],
      diagnose: ([v]) => (v >= 0 ? '矢量减法方向反了' : '速度变化量读格'),
    },
    pick(
      '再判加速度',
      '刚才的车在 2 s 内由向右 10 m/s 匀减到向右 6 m/s。哪一项是它的加速度？',
      () => velocityFig([-4], true),
      ['向左 4 m/s²', '向左 2 m/s²', '向右 2 m/s²'],
      1,
      [
        '4 m/s 是两秒合计的变化量。加速度要算每秒平均改变多少。',
        'a = Δv / Δt = −4 / 2 = −2 m/s²。时间为正，加速度与速度变化量同向。',
        '速率的变化值算对了。保留 Δv 的负号再除以正的时间。',
      ],
      ['写出带正负号的速度变化量，再除以经历的时间。']
    ),
    pick(
      '把车头掉转',
      '另一辆车向左开，2 s 内由 10 m/s 匀减到 6 m/s。仍取向右为正，加速度为多少？',
      () =>
        axis(34, 157, 330, 157, '') +
        label(236, 177, '向右为正') +
        dash(288, 22, 288, 161) +
        label(288, 176, '0') +
        left(21, 25, '初速', B) +
        arrow(288, 54, 88, 54, B, 3.5) +
        label(184, 32, '−10 m/s', B, 15) +
        left(21, 95, '末速', T) +
        arrow(288, 122, 168, 122, T, 3.5) +
        label(228, 99, '−6 m/s', T, 15),
      ['+2 m/s²', '−2 m/s²', '+8 m/s²'],
      0,
      [
        'Δv = −6 − (−10) = +4 m/s，除以 2 s 得 +2 m/s²。考场先定正方向，再用末速度减初速度。',
        '减速只说明 a 与 v 反向。车头朝左，变化量会指向哪边？',
        '初、末速度都得带负号。相减时要把初速度整个放进括号。',
      ],
      ['在纸上标出 −10 和 −6，从前者指向后者。']
    )
  )

  const directions = [0, 37, 53, 90, 127, 143, 180, 217, 233, 270, 307, 323]
  const compass = [
    '水平向右',
    '右下 37°',
    '右下 53°',
    '竖直向下',
    '左下 53°',
    '左下 37°',
    '水平向左',
    '左上 37°',
    '左上 53°',
    '竖直向上',
    '右上 53°',
    '右上 37°',
  ]
  const exact = (d) =>
    [0, 90, 180, 270].includes(d)
      ? [cos(d), sin(d)]
      : [Math.round(cos(d) * 10) / 10, Math.round(sin(d) * 10) / 10]
  const tip = (x, y, l, i) => {
    const [a, b] = exact(directions[i])
    return [x + l * a, y + l * b]
  }
  const turn = (name, i, c) => dial(name, 0, 11, i, (j) => compass[j], c)
  const cartSketch = () => incline + block + dot(180, 82, 3, K)
  const triplet = () => [turn('重力 G', 2, R), turn('支持力 N', 9, B), turn('摩擦力 f', 6, T)]
  const forcePos = (v) => v.map((j, i) => tip(180, 82, [70, 56, 42][i], j))
  const forceFig = (v, ok, flip) =>
    (flip ? fade(hills + slope, 0.26) + cart : cartSketch()) +
    forcePos(v)
      .map(([x, y], j) => arrow(180, 82, x, y, [R, B, T][j], 3))
      .join('') +
    dot(180, 82, 3, K) +
    (ok ? label(180, 166, 'G', R, 16) + label(225, 24, 'N', B, 16) + label(130, 53, 'f', T, 16) : '')
  const forceGood = [3, 10, 7]
  const inclineArt = () =>
    scene(hills + slope + cart) +
    arrow(215, 76, 258, 108, '#173d48', 4) +
    label(247, 65, '匀速下滑', K, 14) +
    label(66, 137, '车轮锁死', R, 15)
  function massModel(_v, _ok, flip) {
    return (
      (flip ? inclineArt() : scene(group(hills, '', 0.16, 'class="hp-isolate"') + slope + cart)) +
      (!flip
        ? onSlope(box(-40, -29, 80, 53, 'none', R, 7)) +
          left(12, 28, '圈出整辆车', R, 14) +
          line(155, 65, 80, 41, R, 1.6) +
          arrow(228, 74, 277, 110, T, 3) +
          label(262, 63, '相对斜面滑动', T)
        : '')
    )
  }
  function projection([u, n]) {
    const x = 180,
      y = 82,
      a = x + 1.2 * u,
      b = y + 0.9 * u,
      c = x - 0.9 * n,
      d = y + 1.2 * n
    return (
      fade(incline, 0.4) +
      dash(105, 26, 286, 161) +
      dash(227, 19, 104, 183) +
      label(288, 145, '沿坡', R) +
      label(90, 178, '入坡', B) +
      arrow(x, y, x, 157, K, 3) +
      label(x, 173, '50 N', K) +
      dash(a, b, a + c - x, b + d - y, B) +
      dash(c, d, a + c - x, b + d - y, R) +
      arrow(x, y, a, b, R, 3.2) +
      arrow(x, y, c, d, B, 3.2) +
      dot(a + c - x, b + d - y, 4.5, W, K, 2) +
      dot(x, y, 3, K) +
      left(15, 22, '竖直向下为重力', K)
    )
  }
  lab(
    'P03-2',
    '从矿车画到受力图',
    pick(
      '选择研究对象',
      '风车坡上，一辆锁死车轮的矿车沿固定直坡匀速下滑。忽略空气阻力。想求坡面对车的摩擦力，先圈出谁？',
      inclineArt,
      ['矿车和斜坡', '整辆矿车', '只圈车上的矿石'],
      1,
      [
        '把坡也圈进来，车坡间的摩擦变成内力，不能直接从整体的平衡式中读出。',
        '只圈整辆车，坡对车的接触力就是外力。下一步让周围景物淡出。',
        '矿石没有直接接触斜坡。要让坡的作用出现在图上，得圈进与坡接触的车轮。',
      ],
      ['想求的力需要穿过你圈出的边界。'],
      { next: '淡化山坡', desc: '车轮锁死，矿车向右下方滑动。' }
    ),
    pick(
      '画图前查施力物体',
      '车轮锁死，整车相对斜坡向右下滑。没有绳拉或推力。整车所受的外力有哪些？',
      massModel,
      ['重力、支持力', '重力、支持力、向下的冲力', '重力、支持力、滑动摩擦力'],
      2,
      [
        '车轮在粗糙坡面上滑动，接触处沿坡也有作用。只有重力与支持力，车会加速下滑。',
        '谁持续给车向下的冲力？已经在运动不需要额外的力维持。检查车轮与坡的接触。',
        '地球给重力，粗糙坡面给支持力和摩擦力。把整车缩成一点，保留三支力的方向。',
      ],
      ['先查重力，再逐个看接触面。'],
      { flip: ['看原景', '圈出车'], next: '画三支箭头' }
    ),
    {
      name: '画力的方向',
      q: '斜坡向右下倾约 37°。整车相对坡面匀速下滑。把三支力的箭头转到正确位置，长度已给好。',
      dials: triplet(),
      at: forcePos,
      fig: forceFig,
      flip: ['叠上矿车', '只看草图'],
      read: '沿坡向右下为运动方向，角度从水平线量起。',
      check: ([g, n, f]) =>
        g !== 3
          ? '把山坡转一转，地球吸引车的方向会跟着转吗？先找竖直向下。'
          : n !== 10
            ? '坡面只能把车顶离接触面。沿着与坡面成直角、指向坡外的方向画。'
            : f !== 7
              ? '车轮锁死后相对坡面向右下滑。摩擦沿接触面，阻碍这种相对滑动。'
              : '',
      good: '重力竖直向下，支持力垂直坡面向外，滑动摩擦力沿坡向上。三力的矢量和为零，符合匀速直线运动。',
      hints: [
        '判断方向只问两个问题。谁施力？接触处相对谁滑动？',
        '支持力斜向右上，与水平成 53°。摩擦力和沿坡下滑方向相反。',
      ],
      diagnose: ([g, n]) => (g !== 3 ? '重力随斜面转动' : n !== 10 ? '支持力与法线' : '摩擦与相对滑动'),
    },
    {
      name: '分解重力',
      q: '车质量为 5 kg，g 取 10 m/s²，坡角 θ 满足 sin θ = 0.6，cos θ = 0.8。调两分量，让虚线交点与重力箭头尖重合。',
      dials: [dial('沿坡向下', 0, 50, 40, ' N', R), dial('垂直压向坡面', 0, 50, 20, ' N', B)],
      at: ([u, n]) => [
        [180 + 1.2 * u, 82 + 0.9 * u],
        [180 - 0.9 * n, 82 + 1.2 * n],
      ],
      fig: projection,
      touch: '拖圆环按 5 N 调整，滑杆和方向键可微调。',
      snap: (p, i, v) => {
        const x = p.x - 180,
          y = p.y - 82
        v[i] = clip(Math.round((i ? -0.6 * x + 0.8 * y : 0.8 * x + 0.6 * y) / 7.5) * 5, 0, 50)
      },
      read: ([u, n]) => '两分量的合力大小为 ' + num(Math.hypot(u, n), 1) + ' N。还要核对方向。',
      check: ([u, n]) =>
        u === 30 && n === 40
          ? ''
          : u === 40 && n === 30
            ? '两个数对调了。坡角很小时，重力几乎全压向坡面，哪一项该更大？'
            : u !== 30
              ? '沿坡方向取重力在坡面上的投影。想象坡面放平，这个分量要趋于零。'
              : '沿坡分量已经对了。找重力与指向坡内的法线之间的夹角。',
      good: '沿坡有 50 sin θ = 30 N，垂直坡面有 50 cos θ = 40 N。匀速时，摩擦力和支持力分别与这两个分量平衡。分量用来替换原力，列式时只计一次。',
      hints: ['先作过研究对象的坡面平行线和垂线。', '重力和指向坡内的法线也夹 θ 角。法向分量是邻边。'],
    },
    pick(
      '回到考卷',
      '图中是刚才匀速下滑的受力图。若同一辆车保持车轮锁死，改为沿同一坡向上滑，离手后还在上滑时，哪支力反向？',
      () => forceFig(forceGood, true, false),
      ['只有摩擦力 f', '支持力 N 和摩擦力 f', '没有力反向'],
      0,
      [
        '相对滑动方向变了，f 改为沿坡向下。重力与支持力仍按原方向。上滑阶段有沿坡向下的合力，速度减小。',
        '坡没有翻面，支持力依然指向坡外。重新检查哪个力受相对滑动控制。',
        '车轮相对坡面改为向上滑。摩擦力还应该指向坡顶吗？',
      ],
      ['先在图边添一支新的速度箭头。'],
      { read: '原图　G = 50 N，N = 40 N，f = 30 N。' }
    )
  )

  // The two velocity triangles are exact 3:4:5 triangles. One grid step is
  // 10 viewBox units. Positive y in the question points up, away from row 152.
  const A = [103, 122],
    C = [243, 102],
    O = [163, 42],
    normals = [10, 7]
  function flightFrame() {
    return (
      field(103, 12, 140, 140) +
      left(12, 24, '⊗ B', B, 16) +
      arrow(47, 80, ...A, T, 3) +
      arrow(...C, 285, 46, T, 3) +
      label(42, 61, '入射 v₁', T) +
      label(305, 34, '出射 v₂', T) +
      right(74, 136, 'A') +
      left(252, 116, 'B') +
      dot(...A, 3.7) +
      dot(...C, 3.7)
    )
  }
  const normalPos = (v) => v.map((i, j) => tip(...(j ? C : A), 55, i))
  function normalFig(v, ok) {
    const ends = v.map((i, j) => tip(...(j ? C : A), 112, i))
    return (
      flightFrame() +
      ends.map((p, j) => dash(...(j ? C : A), ...p, j ? P : R)).join('') +
      normalPos(v)
        .map((p, j) => arrow(...(j ? C : A), ...p, j ? P : R, 3))
        .join('') +
      (ok ? dot(...O, 4, W, K) : '') +
      label(180, 184, '两支速度均沿轨迹的切线', S)
    )
  }
  const centerPos = ([x, y]) => [[103 + 10 * x, 152 - 10 * y]]
  function centerFig(v, ok) {
    const [u, w] = centerPos(v)[0]
    return (
      grid(103, 12, 140, 140, 10, 10) +
      flightFrame() +
      dash(...A, 175, 26, R) +
      dash(...C, 147, 30, P) +
      axis(103, 152, 269, 152, 'x') +
      axis(103, 152, 103, 6, '') +
      label(65, 18, 'y') +
      rep(
        8,
        (i) =>
          label(103 + 20 * i, 168, 2 * i, S, 12) + (i && i !== 2 ? right(94, 152 - 20 * i, i * 2, S, 12) : '')
      ) +
      dash(u, w, u, 152, B) +
      dash(u, w, 103, w, B) +
      dot(u, w, 3, B) +
      (ok
        ? line(...A, ...O, R, 2) +
          line(...C, ...O, P, 2) +
          label(176, 30, 'O', K, 16) +
          arc(...O, 100, 126.87, 36.87, T, 3)
        : '')
    )
  }
  function turnFig([n]) {
    const x = 176,
      y = 96,
      r = 70,
      a = 126.87,
      b = a - 15 * n
    const p = [134, 152],
      q = [232, 138]
    return (
      field(134, 75, 98, 98) +
      dot(x, y, r, 'none', L) +
      dot(x, y, 3) +
      label(176, 80, 'O') +
      line(...p, x, y, R, 2) +
      line(...q, x, y, P, 2) +
      arrow(78, 110, ...p, T, 3) +
      arrow(...q, 274, 82, T, 3) +
      dot(...p, 3) +
      dot(...q, 3) +
      label(115, 166, 'A') +
      label(252, 148, 'B') +
      left(15, 19, '⊗ B', B, 15) +
      arc(x, y, r, a, b, T, 3) +
      vec(...point(x, y, r, b + 12), 14, b - 84, T, 2.5) +
      right(345, 18, '转过 ' + n * 15 + '°', R, 15)
    )
  }
  lab(
    'P18-2',
    '作辅助线找轨道圆心',
    pick(
      '先判弯向',
      '正粒子从 A 斜向右下射入垂直纸面向里的匀强磁场，只受磁场力，从右边界 B 飞出。刚进入时受力朝哪边？',
      flightFrame,
      ['右下，沿 v₁', '右上，与 v₁ 垂直', '左下，与 v₁ 垂直'],
      1,
      [
        '如果沿速度受力，速率将增加。磁场力对运动电荷不做功，先排除沿速度的方向。',
        '沿速度看，正电荷在向里的磁场中向左偏。此处速度斜向右下，受力斜向右上。',
        '垂直关系找对了。磁感线穿过左手掌，四指沿正电荷的运动方向，检查拇指指向。',
      ],
      ['⊗ 表示磁场指入纸内。把速度暂时转到向右，想想正电荷会朝哪边偏。'],
      { read: '入射速度向右 4 份、向下 3 份。出射速度向右 3 份、向上 4 份。', next: '画两条半径' }
    ),
    {
      name: '补两条法线',
      q: '转动 A、B 处的短箭头，让它们都从切点指向圆心。角度相对水平线，37°、53° 分别代表 3∶4、4∶3 的直角边比。',
      dials: [turn('从 A 画', 0, R), turn('从 B 画', 9, P)],
      fig: normalFig,
      at: normalPos,
      read: 'A 处速度朝右下约 37°，B 处速度朝右上约 53°。',
      check: ([a, b]) =>
        a !== 10
          ? a === 4
            ? 'A 处垂直了，箭头指到了圆心的反侧。回想正电荷受力方向。'
            : 'A 处速度斜向右下，半径必须与速度成 90°，先把橙色箭头转到受力方向。'
          : b !== 7
            ? b === 1
              ? 'B 处垂直关系成立。沿出射速度看，圆心应在左侧，把紫色箭头倒过来。'
              : 'B 处速度斜向右上，圆心在出射方向的左侧。两条垂线的正向延长线应相交。'
            : '',
      good: '磁场力提供向心力，力沿半径向内。两条垂线相交，圆心有了唯一的位置。',
      hints: [
        '速度总是切线方向。把直角尺的一条边贴住速度箭头。',
        '从 A 往右上画，从 B 往左上画，半径与水平夹角分别约为 53°、37°。',
      ],
      diagnose: ([a]) => (a !== 10 ? '入射切线与半径' : '出射切线与半径'),
    },
    {
      name: '定位圆心',
      q: '把蓝色点拖到圆心。以磁场左下角为原点，向右、向上为正，A 在 (0, 3)，B 在 (14, 5)。每格 1 cm。',
      dials: [dial('横坐标 x', 0, 14, 10, ' cm'), dial('纵坐标 y', 0, 14, 8, ' cm')],
      fig: centerFig,
      at: centerPos,
      snap: (p, i, v) => {
        v[0] = clip(Math.round((p.x - 103) / 10), 0, 14)
        v[1] = clip(Math.round((152 - p.y) / 10), 0, 14)
      },
      read: ([x, y]) =>
        '到 A 为 ' +
        num(Math.hypot(x, y - 3), 1) +
        ' cm，到 B 为 ' +
        num(Math.hypot(x - 14, y - 5), 1) +
        ' cm。',
      check: ([x, y]) =>
        x === 6 && y === 11
          ? ''
          : x === 6
            ? '横坐标已经对齐。纵坐标要从左下角向上数。'
            : 3 * (y - 3) === 4 * x
              ? '点在 A 的法线上。沿这条线移到另一条法线的交点。'
              : '先把蓝点移到两条虚线相交处，再查两段半径是否等长。',
      good: '圆心 O(6, 11)，OA、OB 都长 10 cm。OA 的两直角边是 6 cm 和 8 cm，OB 的是 8 cm 和 6 cm。',
      hints: [
        '圆心既在 A 处速度的垂线上，也在 B 处速度的垂线上。',
        '从 A 出发，每向右数 3 格就向上数 4 格。',
      ],
    },
    {
      name: '截取场内圆弧',
      q: '沿正确的转向拖出场内轨迹。第一次飞出磁场时，半径一共转过多大的角？图已缩放。',
      dials: [dial('转角', 1, 23, 2, (n) => n * 15 + '°', T)],
      at: ([n]) => [point(176, 96, 70, 126.87 - n * 15)],
      fig: turnFig,
      read: ([n]) => '按匀速圆周运动，所选圆弧用时为 ' + n + ' / 24 个周期。',
      check: ([n]) =>
        n === 6
          ? ''
          : n < 6
            ? '还没有碰到右边界。顺着入射速度方向，继续沿圆弧前进。'
            : '已经越过 B 点。场外磁场力为零，粒子不再沿圆弧走。把终点退到第一次出界处。',
      good: '两速度垂直，半径也垂直。顺着入射方向到 B 只走 90°，所以 t = T / 4。出界后沿 B 点切线做匀速直线运动。',
      hints: ['转角可以由两条切线的夹角推断。', '按真实运动方向，出现第一次出界就停。'],
    },
    pick(
      '换成负电荷',
      '若换成等质量、等电荷量绝对值的负粒子，以同一速度从 A 射入。图中虚线是原来的半径方向，新的圆心在哪一侧？',
      () =>
        field(112, 16, 126, 155) +
        dot(112, 105, 4) +
        label(94, 120, 'A') +
        left(18, 20, '⊗ B', B, 15) +
        arrow(56, 63, 112, 105, T, 3) +
        dash(58, 177, 166, 33, R) +
        dot(58, 177, 4, R) +
        dot(166, 33, 4, R) +
        label(37, 177, '乙') +
        label(187, 32, '甲') +
        label(290, 103, '磁场区', B),
      ['甲侧，仍在场内', '无法有圆心', '乙侧，可以在场外'],
      2,
      [
        '速率与磁场没变，半径长度不变，但电性翻转会改变受力方向。',
        '场内那一小段仍是圆弧。只要能画出圆弧，就能讨论它所在圆的圆心。',
        '电荷变号，力反向。半径长度由质量、速率、电荷量绝对值和磁感应强度决定，圆心移到乙侧。只有实际圆弧需要在磁场内。',
      ],
      ['负电荷所受磁场力与同速度正电荷相反。']
    )
  )

  // A short construction can stand alone, or sit between a prediction and
  // a transfer problem. Each point's locus is also its pointer snap path.
  function move(name, q, f, at, fig, read, target, wrong, h1, h2, good, extras = {}) {
    const wrap = (fn) =>
      typeof fn === 'function' && !Array.isArray(f) ? (v, ...rest) => fn(v[0], ...rest) : fn
    return {
      name,
      q,
      dials: Array.isArray(f) ? f : [f],
      at: !at ? null : Array.isArray(f) ? at : ([n]) => [at(n)],
      fig: wrap(fig),
      read: wrap(read),
      check: (v) => {
        const hit =
          typeof target === 'function'
            ? wrap(target)(v)
            : v.every((n, i) => n === (Array.isArray(target) ? target[i] : target))
        return hit ? '' : textFor(wrap(wrong), v)
      },
      hints: [h1, h2],
      good: wrap(good),
      ...extras,
    }
  }
  function work(id, title, ...parameters) {
    lab(id, title, move(...parameters))
  }
  const rail = (x, y, w) =>
    line(x, y, x + w, y, K, 2) +
    rep(Math.floor(w / 12), (i) => line(x + 12 * i, y, x + 12 * i - 6, y + 7, S, 1))
  const ticks = (x, y, w, n, format = (i) => i, c = S) =>
    line(x, y, x + w, y, c, 1.4) +
    rep(
      n + 1,
      (i) =>
        line(x + (w * i) / n, y, x + (w * i) / n, y + 5, c, 1.4) +
        label(x + (w * i) / n, y + 18, format(i), c, 12)
    )
  const row = (x, y, w, h, c) => soft(x, y, w, h, c) + box(x, y, w, h, 'none', c, 2)
  const mass = (x, y, text, c = B, w = 48, h = 30) =>
    row(x - w / 2, y - h, w, h, c) + label(x, y - h / 2, text, c)
  const reel = (x, y, r, a, c) =>
    dot(x, y, r, W, c, 2) +
    rep(4, (i) => line(x, y, ...point(x, y, r - 3, a + i * 90), c, 1.8)) +
    dot(x, y, 4, c) +
    dot(...point(x, y, r, a), 3.5, c)
  const battery = (x, y, c = K) =>
    line(x - 5, y - 16, x - 5, y + 16, c, 2.2) +
    line(x + 5, y - 9, x + 5, y + 9, c, 3) +
    label(x - 19, y - 14, '+', R, 15)
  const spring = (x, y, w, c = K, n = 10) =>
    path(
      'M' +
        [x, y] +
        'h7' +
        rep(
          n,
          (i) => 'l' + [(w - 14) / n / 4, -9] + 'l' + [(w - 14) / n / 2, 18] + 'l' + [(w - 14) / n / 4, -9]
        ) +
        'h7',
      c,
      1.9
    )
  const meter = (x, y, t, c = B) => dot(x, y, 17, W, c, 2) + label(x, y, t, c, 15)
  const energyBars = (a, b, n, scale = 1, unit = ' J') =>
    left(13, 63, a[0], B) +
    left(13, 127, b[0], R) +
    row(96, 51, n * scale, 25, L) +
    row(96, 115, n * scale, 25, L) +
    box(96, 52, a[1] * scale, 23, B) +
    box(96, 116, b[1] * scale, 23, R) +
    right(347, 63, num(a[1]) + unit, B) +
    right(347, 127, num(b[1]) + unit, R)
  const gauge = (x, y, w, v, c = B) =>
    line(x, y, x + w, y, S, 3) + line(x, y, x + w * v, y, c, 4) + dot(x + w * v, y, 4, c)
  const axisFrame = (xName, yName, x = 48, y = 154) => axis(x, y, 334, y, xName) + axis(x, y, x, 17, yName)
  const along = (x, y, d, n, c) => arrow(x, y, x + d * n, y, c, 3)

  work(
    'P01-1',
    '标出整车出隧道的瞬间',
    '车头还是车尾',
    '车长 6 m，隧道长 30 m。车头刚到入口时开始计程。向右拖动车头，停在整车刚离开隧道的一刻。',
    dial('车头位移', 0, 40, 15, ' m'),
    (n) => [64 + 7 * n, 110],
    (n) =>
      row(64, 44, 210, 94, L) +
      line(64, 44, 274, 44, K, 5) +
      label(169, 26, '隧道长 30 m') +
      rep(2, (i) => dash(64 + i * 210, 44, 64 + i * 210, 156, T)) +
      rail(14, 130, 329) +
      pixel(car, 22 + 7 * n, 110, 42 / 26) +
      ticks(64, 156, 280, 8, (i) => 5 * i) +
      arrow(22 + 7 * n, 85, 64 + 7 * n, 85, B) +
      label(43 + 7 * n, 68, '6 m', B),
    (n) => '车尾相对出口的坐标为 ' + sign(n - 36) + ' m，向右为正。',
    36,
    (n) =>
      n === 30
        ? '现在只有车头抵达出口，车尾还在洞里。'
        : n < 36
          ? '看左侧车尾，它还没有到出口。'
          : '车尾已经越过出口了，往回退一点。',
    '车不能缩成一个点。分别标记车头和车尾。',
    '出洞那一刻，车头已经超过出口一整辆车长。',
    '盯住同一个点。车尾从入口后 6 m 到出口，向右移动 30 + 6 = 36 m。'
  )

  const tape = [0, 4, 10, 18, 28, 40],
    tapeX = (i) => 35 + 7 * tape[i]
  work(
    'P02-1',
    '在纸带上夹出瞬时速度',
    '找时间中点',
    '小车匀加速运动。打点频率 50 Hz，相邻字母之间另有 4 个点未画。拖两端夹子，选出以 C 为时间中点的最短计数点区间。',
    [dial('左夹子', 0, 1, 0, (n) => 'AB'[n], R), dial('右夹子', 3, 5, 5, (n) => 'ABCDEF'[n], B)],
    ([i, j]) => [
      [tapeX(i), 47],
      [tapeX(j), 47],
    ],
    ([i, j]) =>
      row(14, 74, 331, 54, L) +
      row(tapeX(i), 81, tapeX(j) - tapeX(i), 40, T) +
      line(tapeX(i), 47, tapeX(j), 47, T, 3) +
      rep(2, (k) => line(tapeX(k ? j : i), 47, tapeX(k ? j : i), 97, k ? B : R, 2)) +
      rep(
        6,
        (k) => dot(tapeX(k), 101, 3) + label(tapeX(k), 149, 'ABCDEF'[k]) + label(tapeX(k), 174, tape[k], S)
      ) +
      left(14, 18, '刻度单位为 cm'),
    ([i, j]) =>
      '跨 ' +
      (j - i) +
      ' 段，历时 ' +
      num(0.1 * (j - i)) +
      ' s，平均速度 ' +
      num((tape[j] - tape[i]) / (10 * (j - i))) +
      ' m/s。',
    [1, 3],
    ([i, j]) =>
      i + j === 4
        ? '时间中点对了。再把两边各缩短一段，找最短区间。'
        : '看 C 左右各有几段。匀加速时，等时的两段长度通常不同。',
    '两个计数点相隔 5 个周期，即 0.10 s。',
    '紧贴 C，向左、向右各取一个计数间隔。',
    'BD 之间经过 0.20 s，位移 14 cm。匀变速直线运动的平均速度等于时间中点的瞬时速度，所以 C 处为 0.70 m/s。'
  )

  const brake = (t) => Math.max(0, 12 - 3 * t)
  const gain = (t) => 12 * Math.min(4, t) - 1.5 * Math.min(t, 4) ** 2 - 6 * t
  work(
    'P02-2',
    '在速度图上截取最小车距',
    '同速时刻',
    '前车以 6 m/s 匀速行驶。后车起初落后 9 m，速度 12 m/s，立即以 3 m/s² 匀减速至停下。拖动时间线，找出车距最小的瞬间。',
    dial('经过时间', 0, 12, 7, (n) => num(n / 2) + ' s'),
    (n) => [48 + n * 21, 96],
    (n) =>
      grid(48, 38, 252, 120, 42, 30) +
      axisFrame('t / s', 'v / (m·s⁻¹)', 48, 158) +
      fade(
        path(
          'M48 98V38L' + [48 + 21 * Math.min(n, 4), 158 - 10 * brake(Math.min(n, 4) / 2)] + 'V98Z',
          T,
          1,
          T
        ),
        0.18
      ) +
      (n > 4
        ? fade(
            path(
              'M132 98L' +
                [48 + 21 * Math.min(n, 8), 158 - 10 * brake(n / 2)] +
                (n > 8 ? 'H' + (48 + n * 21) : '') +
                'V98Z',
              R,
              1,
              R
            ),
            0.18
          )
        : '') +
      line(48, 38, 216, 158, B, 3) +
      line(216, 158, 300, 158, B, 3) +
      line(48, 98, 300, 98, T, 3) +
      line(48 + n * 21, 34, 48 + 21 * n, 158, R, 2) +
      label(31, 38, '12') +
      label(31, 98, '6') +
      rep(7, (i) => label(48 + i * 42, 176, i, S)) +
      label(253, 81, '前车', T) +
      label(130, 51, '后车', B),
    (n) => '后车速度 ' + num(brake(n / 2)) + ' m/s，当前车距 ' + num(9 - gain(n / 2), 3) + ' m。',
    4,
    (n) =>
      n < 4
        ? '后车还比较快，车距仍在缩小。'
        : n >= 8
          ? '后车已经停下。不能把后车的速度延长到负值。'
          : '此时前车更快，车距已经转为增大。',
    '先看两条速度线谁高，比较两车的快慢。',
    '车距由减转增的分界点在两条速度线的交点。',
    '2 s 时两车同速。后车多走的距离等于两线夹出的三角形面积，6 × 2 ÷ 2 = 6 m。最小车距 3 m，没有相遇。'
  )

  work(
    'P02-3',
    '追踪松手后的上升段',
    '保留初速度',
    '升降台以 20 m/s 匀速上升时松开小球。忽略空气阻力，g 取 10 m/s²。沿时间线找到球第一次到达最高点的时刻。',
    dial('松手后', 0, 8, 1, (n) => num(n / 2) + ' s'),
    (n) => [48 + 31 * n, 165],
    (n) =>
      axis(61, 145, 61, 20, 'h / m') +
      dash(61, 145, 315, 145, S) +
      label(41, 145, '0') +
      rep(4, (i) => label(40, 145 - 25 * (i + 1), 5 * (i + 1), S)) +
      rep(9, (i) => dot(149, 145 - 5 * (10 * i - 1.25 * i * i), 4, L)) +
      dot(149, 145 - 5 * (10 * n - 1.25 * n * n), 8, T) +
      arrow(199, 88, 199, 88 - 2.9 * (20 - 5 * n), B, 3) +
      label(274, 87, '竖直速度', B) +
      ticks(48, 165, 248, 4, (i) => i + ' s'),
    (n) => '向上为正。高度变化 ' + num(10 * n - 1.25 * n * n) + ' m，速度 ' + sign(20 - 5 * n) + ' m/s。',
    4,
    (n) =>
      n < 4 ? '松开时，球跟着平台向上运动。现在速度仍为正。' : '现在球已开始下落。回到速度刚由正转负的时刻。',
    '松手只撤去了平台的作用。',
    '设向上为正，速度随时间按 v = 20 − 10t 变化。',
    '2 s 后速度为零，球已继续上升 20 m。这一瞬间仍受重力，加速度依然竖直向下。'
  )

  work(
    'P03-1',
    '复原弹簧的自然长度',
    '量形变量',
    '在弹性限度内，弹簧被拉到 18 cm 时拉力为 6 N，拉到 21 cm 时为 12 N。拖动自由端，复原不受拉力时的长度。',
    dial('假设原长', 10, 20, 13, ' cm'),
    (n) => [41 + 13 * n, 132],
    (n) =>
      line(41, 25, 41, 156, K, 4) +
      rep(3, (i) => spring(41, 39 + i * 46, 13 * [18, 21, n][i], [R, T, B][i])) +
      label(272, 19, '6 N', R) +
      label(313, 65, '12 N', T) +
      left(53, 15, '左端固定') +
      ticks(41, 158, 286, 11, (i) => i * 2),
    (n) => '长度刻度为 cm。相对假设原长，两次伸长分别为 ' + num(18 - n) + ' cm 和 ' + num(21 - n) + ' cm。',
    15,
    (n) => (n >= 18 ? '受拉时要比原长更长。' : '拉力加倍时，两个伸长量也应为 1∶2。检查刚刚读出的差值。'),
    '两次拉力相差 6 N，两次长度相差 3 cm。',
    '把拉力再减小 6 N，弹簧应从 18 cm 再缩短 3 cm。',
    'k = 6 / 0.03 = 200 N/m。拉力为 6 N 时伸长 3 cm，所以原长是 15 cm。胡克定律从自然长度起算。'
  )

  work(
    'P03-3',
    '张开双绳找临界角',
    '分解张力',
    '两条相同轻绳对称悬挂 100 N 的灯箱。每条绳最多承受 100 N。向外拖支点，找出仍能静止的最大夹角。',
    dial('两绳夹角', 0, 14, 6, (n) => n * 10 + '°'),
    (n) => point(180, 126, 112, -90 + n * 5),
    (n) =>
      rep(2, (i) => {
        const a = -90 + (i ? 1 : -1) * n * 5,
          p = point(180, 126, 112, a)
        return line(180, 126, ...p, K, 3) + dot(...p, 5, T) + dash(...p, p[0], 126, B)
      }) +
      dash(180, 14, 180, 126) +
      arc(180, 126, 30, -90 - n * 5, -90 + n * 5, R) +
      line(180, 126, 180, 142, K, 2) +
      mass(180, 174, '100 N', T, 73, 32) +
      left(12, 19, '左右对称'),
    (n) => '若要平衡，每条绳需提供 ' + num(50 / cos(n * 5), 1) + ' N 的拉力。',
    12,
    (n) => (n < 12 ? '绳还没到承重上限，可以继续张开。' : '所需张力已超过每条绳的上限。缩小夹角。'),
    '两支张力的水平分量互相抵消。',
    '每边承担 50 N 的竖直分量。设一条绳与竖直方向的夹角为 α，单绳有 T cos α = 50 N。',
    'T 达到 100 N 时，α 为 60°。题目问两绳之间的夹角，需取 2α = 120°。图形越平，所需张力越大。'
  )

  work(
    'P04-1',
    '给加速的砝码配张力',
    '隔离再校验',
    '4 kg 小车与 1 kg 砝码用轻绳跨过光滑轻滑轮，桌面光滑，g 取 10 m/s²。拖动张力箭头，使两者沿绳方向的加速度大小一致。',
    dial('绳的张力', 0, 10, 5, ' N'),
    (n) => [111 + 10 * n, 61],
    (n) =>
      rail(14, 78, 235) +
      mass(81, 78, '4 kg', B, 60, 34) +
      line(111, 61, 253, 61) +
      dot(253, 72, 11, W, K) +
      line(264, 72, 264, 115) +
      mass(264, 146, '1 kg', R, 50, 31) +
      arrow(111, 61, 111 + 10 * n, 61, B, 3.2) +
      arrow(306, 133, 306, 133 - 10 * n, B, 3) +
      arrow(318, 86, 318, 186, R, 3) +
      label(131, 28, '两处拉力等大', B) +
      label(106, 143, '砝码重力 10 N', R),
    (n) => '小车向右加速度 ' + num(n / 4) + ' m/s²，砝码向下加速度 ' + num(10 - n) + ' m/s²。',
    8,
    (n) =>
      n === 10
        ? '若张力与砝码重力相等，砝码就没有加速度，两端不能同步。'
        : n < 8
          ? '砝码算出的加速度较大。增加张力会使它减小，同时让小车加快。'
          : '小车算出的加速度较大，试着减小张力。',
    '分别给小车、砝码列出沿绳方向的合力。',
    '小车有 T = 4a，砝码有 10 − T = a。',
    '联立得 a = 2 m/s²，T = 8 N。加速下落的砝码重力大于张力，不能直接把 10 N 代作小车的拉力。'
  )

  work(
    'P04-2',
    '让电梯秤显示真实读数',
    '下降减速',
    '电梯向下运动，匀减速，速率每秒减小 2 m/s。50 kg 乘客站在秤上，g 取 10 m/s²。拖动支持力箭头，使受力图与运动相符。',
    dial('支持力', 0, 8, 4, (n) => 100 * n + ' N'),
    (n) => [213, 109 - 11 * n],
    (n) =>
      row(23, 22, 93, 151, L) +
      dot(69, 79, 11, T) +
      line(69, 91, 69, 124, T, 9) +
      line(69, 120, 56, 148, T, 6) +
      line(69, 120, 82, 148, T, 6) +
      box(44, 152, 51, 9, B) +
      arrow(133, 60, 133, 132, T, 3) +
      label(137, 44, 'v', T, 16) +
      dot(213, 109, 5) +
      arrow(213, 109, 213, 109 - 11 * n, B, 3) +
      arrow(213, 109, 213, 164, R, 3) +
      label(276, 157, '500 N', R) +
      label(280, 34, '秤的支持力', B),
    (n) => '向上为正。合力 ' + sign(100 * n - 500) + ' N，对应加速度 ' + sign(2 * n - 10) + ' m/s²。',
    6,
    (n) =>
      n === 5
        ? '若两力平衡，乘客会匀速下降。'
        : n < 5
          ? '重力更大时，向下运动会越来越快。'
          : '支持力方向对了，再算质量乘加速度应是多少牛。',
    '在纸上画一长一短两支向下的速度箭头。变化量指向哪边？',
    '向上取正，N − mg = ma。这里 a = +2 m/s²。',
    '合力向上 100 N，秤对人支持力为 600 N。人对秤的压力同样大。下降减速也会出现超重。'
  )

  function belt(x, v, b) {
    const sx = 32 + 29 * x
    return (
      row(32, 111, 290, 30, L) +
      reel(32, 126, 15, 0, T) +
      reel(322, 126, 15, 0, T) +
      rep(13, (i) => path('M' + [49 + 21 * i, 119] + 'l5 5 -5 5', T, 2)) +
      mass(sx, 111, '箱', R, 34, 32) +
      arrow(179, 41, 179 + v * 16, 41, R, 3) +
      arrow(179, 68, 179 + b * 16, 68, T, 3) +
      left(14, 27, '箱速', R) +
      left(14, 60, '带速', T) +
      dash(179, 12, 179, 80, S) +
      ticks(32, 153, 290, 5, (i) => 2 * i + ' m')
    )
  }
  function beltStage(i) {
    const t = i / 4,
      u = Math.min(3, t)
    return { x: 4 - 2 * u + u * u + 4 * (t - u), v: -2 + 2 * u }
  }
  lab(
    'P04-3',
    '换带速，找共速时刻',
    move(
      '先试相对运动',
      '水平带向右，箱子所受的唯一水平力是带的滑动摩擦力或静摩擦力。调两支速度，让箱子向右运动且正在减速，初始滑动速率恰为 2 m/s。',
      [dial('箱初速度', -4, 8, 2, (n) => sign(n) + ' m/s', R), dial('带速', 1, 6, 4, ' m/s', T)],
      ([v, b]) => [
        [179 + 16 * v, 41],
        [179 + 16 * b, 68],
      ],
      ([v, b]) => belt(4, v, b),
      ([v, b]) =>
        '向右为正。箱相对带的速度为 ' +
        sign(v - b) +
        ' m/s。' +
        (v === b ? '无滑动。' : '摩擦对箱向' + (v < b ? '右。' : '左。')),
      ([v, b]) => v - b === 2,
      ([v, b]) =>
        v <= 0
          ? '先让箱子向右运动。'
          : v === b
            ? '已经共速，水平面上没有维持匀速所需的摩擦。'
            : v < b
              ? '带比箱快，摩擦正在帮助箱子向右加速。'
              : '减速方向对了。再把两支速度箭头的长度差调到 2 m/s。',
      '箱子相对带的速度等于箱速减带速。',
      '沿带向右滑得更快，摩擦才会对箱向左。',
      '即使两者都向右，只要箱比带跑得快，摩擦就使箱减速。若带更快，摩擦又能让箱加速。'
    ),
    move(
      '给过程分段',
      '现在带速固定为向右 4 m/s，箱从 4 m 刻度以 2 m/s 向左滑入，滑动时加速度向右 2 m/s²。拖动刻度下的时间线，找到首次共速时刻。',
      dial('计时', 0, 15, 2, (n) => num(n / 4) + ' s', R),
      (i) => [32 + 19.3 * i, 188],
      (i) => {
        const { x, v } = beltStage(i)
        return belt(x, v, 4) + gauge(32, 188, 289.5, i / 15, R)
      },
      (i) => {
        const { x, v } = beltStage(i)
        return '箱速 ' + sign(v) + ' m/s，箱中心位于 ' + num(x) + ' m 刻度。以中心到达端点作为离带。'
      },
      12,
      (i) =>
        i === 4
          ? '箱刚停下，带仍在向右传动。摩擦还会继续把它往右拉。'
          : i > 12
            ? '已经一起向右匀速了。退到刚达到带速的瞬间。'
            : '检查箱速与带速是否相同，尤其留意箱速的正负号。',
      '从 −2 m/s 开始，每秒增加 2 m/s。',
      '同时检查带长。共速前若先到达端点，就要提前结束这一段。',
      '−2 + 2t = 4 得 t = 3 s。箱先退到 3 m 刻度，再前进到 7 m 刻度，全程在带上。随后再匀速运动 0.75 s 即离开。'
    ),
    pick(
      '缩短传送带',
      '保持入带条件，把右端从 10 m 刻度缩到 6 m。以箱中心到端点为离带，离开时箱速怎样？',
      () => belt(4, -2, 4) + line(206, 82, 206, 156, R, 3) + left(219, 96, '新端点', R),
      ['小于 4 m/s', '恰好 4 m/s', '大于 4 m/s'],
      0,
      [
        '理论共速点在 7 m 刻度，实际先到 6 m 离带。列式要先截断加速段。',
        '共速需要空间。把端点位置与上一幅图的共速位置比较。',
        '只有摩擦提供水平合力。达到带速后，摩擦没有继续加速它的理由。',
      ],
      ['把理论共速位置和实际带长画在同一条轴上。']
    )
  )

  work(
    'P04-4',
    '跟着木板量滑动距离',
    '分离两种位移',
    '等质量滑块和长板在光滑水平地面上滑动。从滑块位于板左端到共速，滑块对地向右移 3 m，木板向右移 1 m。把尺的两端分别放在随板移动的原起点和此时的滑块下方。',
    [dial('尺的左端', 0, 4, 0, ' m', B), dial('尺的右端', 1, 6, 5, ' m', R)],
    ([i, j]) => [
      [45 + 45 * i, 139],
      [45 + 45 * j, 139],
    ],
    ([i, j]) =>
      fade(row(45, 51, 180, 15, B) + mass(45, 51, '初', R, 30, 25), 0.58) +
      row(90, 106, 180, 15, B) +
      mass(180, 106, '末', R, 30, 25) +
      arrow(53, 18, 174, 18, R, 2) +
      dash(90, 107, 90, 167, B) +
      dash(180, 107, 180, 167, R) +
      line(45 + 45 * i, 139, 45 + 45 * j, 139, T, 4) +
      ticks(45, 162, 270, 6) +
      label(294, 42, '初始', S) +
      label(307, 105, '共速', K),
    ([i, j]) => '刻度单位为 m。两端的有向坐标差为 ' + sign(j - i) + ' m。',
    [1, 3],
    ([i, j]) =>
      i === 0
        ? '用地面上的旧刻度作起点，量到的是对地位移。板的左端也在移动。'
        : i !== 1
          ? '尺的零点要跟随木板左端。'
          : '滑块最终所在的位置是右端，读它在地面坐标上的刻度。',
    '把木板看成一把会平移的尺。',
    '共速时板左端已到 1 m，滑块到了 3 m。',
    '相对位移 = 3 − 1 = 2 m。若滑块一直相对板向右滑，这也是两表面间的相对路程。板长至少要覆盖这段距离。'
  )

  const cross = (n) => Math.sqrt(25 - n * n)
  work(
    'P05-1',
    '把船头转向上游',
    '合成船速',
    '河水向右流，流速 3 m/s。船相对水的速率为 5 m/s。转动船头，让船正好到达正对岸。',
    dial('船相对水的水平分量', -4, 4, 1, (n) => sign(n) + ' m/s'),
    (n) => [150 + 24 * n, 160 - 24 * cross(n)],
    (n) => {
      const a = 150 + 24 * n,
        b = 160 - 24 * cross(n)
      return (
        soft(0, 25, 360, 135, B) +
        line(0, 25, 360, 25, T, 3) +
        line(0, 160, 360, 160, T, 3) +
        dash(150, 25, 150, 160) +
        dot(150, 25, 4, R) +
        label(150, 13, '正对岸', R) +
        arrow(150, 160, a, b, B, 3) +
        arrow(a, b, a + 72, b, T, 3) +
        arrow(150, 160, a + 72, b, R, 3) +
        left(10, 181, '船对水', B) +
        label(162, 181, '水对岸', T) +
        right(344, 181, '船对岸', R)
      )
    },
    (n) => '船对岸的水平速度 ' + sign(3 + n) + ' m/s，横渡速度 ' + num(cross(n)) + ' m/s。',
    -3,
    (n) =>
      n === 0
        ? '正对河岸开，横渡用时最短，仍会随水漂向下游。'
        : n > -3
          ? '合速度偏向下游，让船头再向左一些。'
          : '抵消水流后还在向上游偏，稍微向右转。',
    '红色的合速度箭头应竖直。',
    '让蓝色速度在水平方向的分量与水流速度等大反向。',
    '船对水的水平分量取 −3 m/s，合速度正对河岸，大小为 4 m/s。若只求最短时间，要把 5 m/s 全用于横渡。'
  )

  const packagePoint = (n, t) => [50 + 8 * n * t, 23 + 40 * t * t]
  work(
    'P05-2',
    '用频闪点倒推平抛初速',
    '重合两串点',
    '小包从 20 m 高处水平飞出，每隔 0.5 s 留下一个实心点。忽略阻力，g 取 10 m/s²。拖动蓝色初速度箭头，让试算的空心点与记录吻合。',
    dial('水平初速度', 4, 18, 7, ' m/s'),
    (n) => [50 + 12 * n, 23],
    (n) =>
      grid(50, 23, 288, 160, 48, 40) +
      line(50, 22, 50, 183, K, 3) +
      line(12, 183, 348, 183, K, 2) +
      rep(5, (i) => right(39, 23 + 40 * i, i * 5, S, 12)) +
      plot(50, (t) => packagePoint(n, 2 * t), B, 1.6) +
      rep(
        5,
        (i) => dot(...packagePoint(12, i / 2), 3.7, R) + dot(...packagePoint(n, i / 2), 6, 'none', B, 2)
      ) +
      arrow(50, 23, 50 + 12 * n, 23, B, 3) +
      label(306, 15, '格宽 6 m') +
      label(302, 47, '落差 / m', S),
    (n) => '0.5 s 内水平移动 ' + num(n * 0.5) + ' m。落地用时 2 s，射程 ' + 2 * n + ' m。',
    12,
    (n) =>
      n < 12
        ? '竖直坐标已经一致。看同一行的两点，试算点在实测点左侧。'
        : '计算点越过实测点了。只需缩短每段水平间隔。',
    '平抛的水平方向每段时间位移相等。',
    '相邻实心点沿水平方向相隔 6 m，历时 0.5 s。',
    '由水平匀速运动，初速为 6 ÷ 0.5 = 12 m/s。再由 20 = 5t² 得 t = 2 s，反查射程 24 m。'
  )

  const shot = (t) => [36 + 36 * t, 164 - 84 * t + 21 * t * t]
  work(
    'P05-3',
    '在斜抛顶点补速度',
    '拆开两个分量',
    '球以水平向右 6 m/s、竖直向上 20 m/s 起飞，g 取 10 m/s²，不计阻力。拖动两个分量，拼出最高点的速度。',
    [dial('向右分量', 0, 12, 2, ' m/s', B), dial('向上分量', -10, 10, -5, (n) => sign(n) + ' m/s', T)],
    ([u, v]) => [
      [108 + 7 * u, 80],
      [108, 80 - 7 * v],
    ],
    ([u, v]) =>
      plot(60, (t) => shot(t * 4), S, 1.7) +
      rep(9, (i) => dot(...shot(i / 2), 3, S)) +
      line(20, 164, 220, 164, K, 2) +
      arrow(108, 80, 108 + 7 * u, 80, B, 3) +
      arrow(108, 80, 108, 80 - 7 * v, T, 3) +
      arrow(263, 55, 263, 113, R, 3) +
      label(290, 85, 'g', R) +
      label(287, 149, '重力向下', R) +
      label(119, 181, '每 0.5 s 留一点', S),
    ([u, v]) => '合速率为 ' + num(Math.hypot(u, v)) + ' m/s。',
    [6, 0],
    ([u, v]) =>
      u !== 6
        ? '横向没有力，水平方向的速度从起飞到落地都不变。'
        : v < 0
          ? '竖直分量为负，球已经越过顶点。'
          : '竖直分量还向上，球仍在上升。',
    '最高点是从上升转入下降的分界。',
    '只有竖直分量经过零，水平速度仍然保留。',
    '最高点仍以 6 m/s 水平向右运动。经过此点的瞬间，加速度仍为竖直向下的 g。'
  )

  const pulleys = (n) => {
    const d = 25 / 160,
      h = Math.sqrt(1 - d * d)
    return (
      rep(2, (i) =>
        line(90 + 50 * d, 100 + 50 * h * (2 * i - 1), 250 + 25 * d, 100 + 25 * h * (2 * i - 1), K, 3)
      ) +
      reel(90, 100, 50, -30, B) +
      reel(250, 100, 25, -90 + 10 * n, T) +
      label(90, 24, '大轮 2R', B) +
      label(251, 24, '小轮 R', T) +
      label(90, 175, '顺时针 60°', B) +
      label(250, 175, '顺时针 ' + n * 10 + '°', T)
    )
  }
  work(
    'P06-1',
    '给双轮同步标记',
    '跟踪带面',
    '同一条张紧的皮带带动两轮，无打滑。两个标记最初都在轮顶。大轮已顺时针转 60°，请把小轮的标记拖到对应位置。',
    dial('小轮转角', 0, 24, 6, (n) => 10 * n + '°', T),
    (n) => point(250, 100, 25, -90 + 10 * n),
    pulleys,
    (n) => '小轮轮缘走过的弧长是大轮的 ' + num(n / 12, 2) + ' 倍。',
    12,
    (n) =>
      n === 6
        ? '相同角度适用于同轴刚性连接。这里两个轮子用带连接。'
        : n < 12
          ? '小轮轮缘走得还不够远。'
          : '小轮轮缘走得太远，会发生打滑。',
    '不打滑时，两轮轮缘在同一段时间通过的路程相等。',
    '沿圆周走同样的长度，半径减半，转角加倍。',
    '两轮轮缘通过相等的弧长，半径之比为 2∶1，转角之比为 1∶2。小轮角速度是大轮的两倍，轮缘线速度大小相等。'
  )

  work(
    'P06-2',
    '把绳张力调到临界',
    '辨认单向约束',
    '小球质量 1 kg，用轻绳系住在竖直面内做圆周运动。绳长 2.5 m，g 取 10 m/s²。调最高点速率，恰使绳的张力为零。',
    dial('最高点速率', 1, 9, 3, ' m/s'),
    (n) => [145 + n * 19, 42],
    (n) =>
      dot(145, 112, 70, 'none', L, 2) +
      dot(145, 112, 4) +
      dash(145, 42, 145, 112) +
      dot(145, 42, 7, K) +
      arrow(145, 42, 145 + 19 * n, 42, B, 3) +
      arrow(145, 49, 145, 101, R, 3) +
      label(115, 72, 'mg', R) +
      label(144, 18, '最高点') +
      left(239, 112, '圆心在下方', S),
    (n) => {
      const t = (n * n) / 2.5 - 10
      return (
        '按圆周运动反推，' +
        (t < 0 ? '需绳向外推 ' + num(-t) + ' N，轻绳做不到。' : '所需张力为 ' + num(t) + ' N。')
      )
    },
    5,
    (n) =>
      n < 5 ? '重力大于所需向心力。绳不能推，无法保持这条圆轨道。' : '所需向心力超过重力，绳仍须向下拉。',
    '最高点沿半径方向列式，mg + T = mv² / r。',
    '绳拉力最小为零，令重力恰好独自提供向心力。',
    'v² = gr = 25，临界速率为 5 m/s。若把轻绳换成轻杆，杆还能推，临界条件就改变了。'
  )

  work(
    'P07-1',
    '从星心量出轨道半径',
    '辨认半径',
    '卫星在离均匀球形星球表面 2R 的高度绕行，R 是星球半径。拖动尺的两端，量出万有引力公式中应代入的距离。',
    [dial('左端', 0, 2, 1, (n) => n + 'R', T), dial('右端', 2, 4, 4, (n) => n + 'R', B)],
    ([i, j]) => [
      [89 + i * 57, 161],
      [89 + j * 57, 161],
    ],
    ([i, j]) =>
      dot(89, 84, 57, 'none', T, 2) +
      fade(dot(89, 84, 56, T), 0.12) +
      dot(89, 84, 4) +
      label(89, 60, '星心') +
      arc(89, 84, 171, -24, 22, S, 1.8) +
      dot(260, 84, 7, B) +
      label(269, 64, '卫星', B) +
      dash(89, 84, 260, 84) +
      rep(3, (k) => dash(89 + k * 57, 84, 89 + k * 57, 161)) +
      dash(260, 84, 260, 161, B) +
      line(89 + i * 57, 161, 89 + j * 57, 161, T, 4) +
      ticks(89, 161, 228, 4, (i) => i + 'R'),
    ([i, j]) => '两个端点相距 ' + Math.abs(j - i) + 'R。',
    [0, 3],
    ([i, j]) =>
      i !== 0
        ? '从表面开始只能量到高度。均匀球体对外的引力可看作集中在球心。'
        : '卫星距表面 2R，距离的右端要放在卫星处。',
    '用引力计算的是两物体质心之间的距离。',
    '从星心先到表面，再前进 2R。',
    'r = R + 2R = 3R。忽略星球自转，此处引力加速度为表面值的 1/9。'
  )

  const transferFig = (n) =>
    dot(106, 99, 19, T) +
    dot(106, 99, 36, 'none', B, 1.8) +
    dot(106, 99, 90, 'none', L, 1.8) +
    '<ellipse cx="133" cy="99" rx="63" ry="' +
    Math.sqrt(3240) +
    '" fill="none" stroke="' +
    R +
    '" stroke-width="2.3"/>' +
    dot(70, 99, 4, R) +
    dot(196, 99, 4, R) +
    label(54, 82, 'A') +
    label(216, 99, 'B') +
    arrow(70, 99, 70, 42, B, 3) +
    arrow(34, 99, 34, 99 - 35 * n, T, 3) +
    left(240, 56, '内圆轨道', B) +
    left(240, 95, '转移轨道', R) +
    left(240, 134, '点火增量', T)
  work(
    'P07-2',
    '在近地点补点火方向',
    '升轨点火',
    '卫星在内圆轨道顺时针运动，经过左侧 A 点时速度向上。要在 A 点切入图中椭圆转移轨道，把点火造成的速度增量画成向上 1 格或向下 1 格。',
    dial('切向增量', -1, 1, 0, (n) => ['向下 1 格', '不点火', '向上 1 格'][n + 1], T),
    (n) => [34, 99 - 35 * n],
    transferFig,
    (n) => (n > 0 ? '卫星切向速度增大。' : n < 0 ? '卫星切向速度减小。' : '仍保持原来的切向速度。'),
    1,
    (n) =>
      n === 0
        ? '现有引力与做内圆运动的需要恰好匹配，无法自行升轨。'
        : '减速后，现有引力相对偏大，轨道会向内弯。',
    '切入外侧椭圆后，A 是椭圆的近地点。',
    '增大同一位置的切向速率，原有引力不足以维持原来的小圆。',
    '点火应使速度增加。高处圆轨道速率更小，和在同一点切入转移轨道时需要加速是两个条件。图中一格只表示方向。'
  )

  work(
    'P08-1',
    '标出恒牵引力启动的终点',
    '功率上限',
    '机车在平路上从静止启动，先以 4 kN 恒牵引力行驶，达到 48 kW 后改为恒功率。阻力恒为 2 kN。沿曲线拖动，找出两段的分界。',
    dial('速度', 0, 24, 6, ' m/s'),
    (v) => [46 + 10 * v, 160 - 29 * (v <= 12 ? 4 : 48 / v)],
    (v) =>
      grid(46, 44, 240, 116, 40, 29) +
      axisFrame('', 'F / kN', 46, 160) +
      label(302, 142, 'v / (m·s⁻¹)') +
      line(46, 44, 166, 44, B, 3) +
      plot(32, (t) => [166 + 120 * t, 160 - (29 * 48) / (12 + 12 * t)], B, 3) +
      dash(46, 102, 286, 102, R) +
      label(308, 102, '阻力', R) +
      dash(46 + 10 * v, 160, 46 + 10 * v, 160 - 29 * (v <= 12 ? 4 : 48 / v), T) +
      rep(7, (i) => label(46 + 40 * i, 180, i * 4, S, 12)) +
      label(29, 44, '4') +
      label(29, 102, '2'),
    (v) => '当前牵引力 ' + num(v <= 12 ? 4 : 48 / v) + ' kN，牵引功率 ' + Math.min(48, 4 * v) + ' kW。',
    12,
    (v) =>
      v < 12
        ? '功率还没达到上限，牵引力仍可保持不变。'
        : '这时已在恒功率段。回到牵引力刚要从 4 kN 减小的位置。',
    '恒牵引力阶段，牵引功率与车速成正比。',
    '用 48 kW 除以 4 kN，得到刚切换时的车速。',
    '在 12 m/s 处切换。此时牵引力还大于阻力，车继续加速。最大车速由牵引力等于阻力决定，为 24 m/s。'
  )

  work(
    'P08-2',
    '用正负面积找回初动能',
    '截取变力功',
    '物体沿 x 轴正向运动，初动能 20 J，图中给出合力。拖动竖线，找出离开原点后动能第一次恢复到 20 J 的位置。',
    dial('位移', 1, 9, 3, ' m'),
    (n) => [42 + 30 * n, 95],
    (n) =>
      grid(42, 31, 270, 144, 30, 16) +
      axisFrame('x / m', 'F / N', 42, 95) +
      fade(path('M42 95V31L' + [42 + 30 * Math.min(n, 4), 31 + 16 * Math.min(n, 4)] + 'V95Z', T, 1, T), 0.3) +
      (n > 4 ? fade(path('M162 95L' + [42 + 30 * n, 31 + 16 * n] + 'V95Z', R, 1, R), 0.25) : '') +
      line(42, 31, 312, 175, B, 2.5) +
      line(42 + 30 * n, 25, 42 + 30 * n, 181, B, 2) +
      label(25, 31, '8') +
      label(21, 159, '−8') +
      rep(5, (i) => label(42 + 60 * i, 112, i * 2)),
    (n) => '合力做功 ' + sign(8 * n - n * n) + ' J，动能 ' + (20 + 8 * n - n * n) + ' J。',
    8,
    (n) =>
      n <= 4
        ? '现在只有正功，动能还没有降回来。'
        : n < 8
          ? '力已经变成负值，可负面积尚小于正面积。'
          : '负面积已经超过正面积。物体正比出发时慢。',
    '用动能定理，动能恢复要求合力总功为零。',
    '横轴两侧的三角形面积相等，符号相反。',
    '0 到 4 m 做正功 16 J，4 到 8 m 做负功 16 J，合功为零。到 4 m 时动能最大，物体还在运动。'
  )

  work(
    'P08-3',
    '选门宽验证机械能',
    '独立测速度',
    '滑块从静止下降 0.20 m，g 取 10 m/s²。光电门记录遮光时间 0.010 s。校验记录中哪块窄挡片与机械能守恒的预期吻合。用挡片宽度除以遮光时间近似瞬时速度。',
    dial('挡片宽度', 5, 35, 10, ' mm'),
    (n) => [110 + 5 * n, 89],
    (n) =>
      line(14, 133, 346, 133, K, 2) +
      row(110, 60, 5 * n, 73, B) +
      line(110, 35, 110, 146, T, 2) +
      line(110 + 5 * n, 35, 110 + 5 * n, 146, T, 2) +
      arrow(26, 96, 89, 96, R, 3) +
      label(182, 20, '遮光 0.010 s') +
      ticks(110, 155, 175, 7, (i) => i * 5),
    (n) => '由挡片读得 ' + num(n / 10) + ' m/s，单位质量的动能增加 ' + num((n * n) / 200, 3) + ' J/kg。',
    20,
    (n) =>
      n < 20
        ? '算出的动能增量小于重力势能减少量，看看能否由更宽的挡片得到吻合值。'
        : '用该宽度算出的动能增量超过重力做功，检查宽度单位。',
    '把两边能量同时除以质量。比较 gh 和 v² / 2。',
    '先把宽度换成 m，再除以 0.010 s。',
    '20 mm 对应 2 m/s，v² / 2 与 gh 都为 2 J/kg。实际验证要用已知挡片宽度独立测速，不能用守恒关系反算速度再证明守恒。'
  )

  work(
    'P08-4',
    '把摩擦功分给箱子和热',
    '追踪相对路程',
    '水平传送带把箱子向右加速。箱子只受摩擦力的水平作用。滑动阶段带面走了 8 m，箱子走了 3 m，摩擦力 4 N。把输入的 32 J 分给箱子动能与界面发热。',
    dial('分给箱子', 0, 8, 5, (n) => 4 * n + ' J'),
    (n) => [36 + 36 * n, 147],
    (n) =>
      left(16, 26, '带面', T) +
      arrow(74, 26, 314, 26, T, 3) +
      label(190, 44, '8 m', T) +
      left(16, 77, '箱子', B) +
      arrow(74, 77, 164, 77, B, 3) +
      label(117, 96, '3 m', B) +
      box(36, 134, 36 * n, 26, B) +
      box(36 + 36 * n, 134, 36 * (8 - n), 26, R) +
      label(94, 179, '动能', B) +
      label(270, 179, '热量', R),
    (n) => '动能增加 ' + 4 * n + ' J，界面发热 ' + 4 * (8 - n) + ' J。',
    3,
    (n) =>
      n === 5
        ? '5 m 是相对滑动的距离，用来算热量。箱子动能要用箱子对地的位移。'
        : '箱子受的摩擦力向右，对箱子做正功。乘以箱子自身对地位移再试。',
    '对箱子单独用动能定理。',
    '热量则用摩擦力大小乘以相对滑动路程。',
    '摩擦力对箱子做功 4 × 3 = 12 J，产生热量 4 × (8 − 3) = 20 J。两部分相加等于带面为此付出的 32 J。'
  )

  work(
    'P14-1',
    '补回接触过程的重力冲量',
    '区分合力与支持力',
    '1 kg 球以 3 m/s 向下撞地，0.20 s 后以 1 m/s 向上弹离。g 取 10 m/s²。向上取正，拖动地面平均支持力箭头，使合冲量与动量变化匹配。',
    dial('平均支持力', 0, 8, 4, (n) => 5 * n + ' N'),
    (n) => [211, 148 - 15 * n],
    (n) =>
      dot(57, 55, 11, B) +
      arrow(57, 73, 57, 148, B, 3) +
      label(58, 27, '碰前') +
      dot(126, 106, 11, T) +
      arrow(126, 89, 126, 64, T, 3) +
      label(126, 27, '碰后') +
      rail(23, 166, 300) +
      dot(211, 148, 12, S) +
      arrow(211, 148, 211, 148 - 15 * n, B, 3) +
      arrow(277, 86, 277, 116, R, 3) +
      label(283, 62, '重力', R),
    (n) => '支持力的冲量 ' + n + ' N·s，重力的冲量 −2 N·s，合冲量 ' + sign(n - 2) + ' N·s。',
    6,
    (n) =>
      n === 4
        ? '4 N·s 是合冲量。地面对球的冲量还要抵消向下的重力冲量。'
        : '初动量是 −3 kg·m/s，末动量是 +1 kg·m/s。比一比它们的差与合冲量。',
    '反弹时速度反向，初末动量要带符号。',
    '(平均支持力 − 重力) × 0.20 s = 动量变化量。',
    'Δp = 1 − (−3) = 4 kg·m/s，合力平均值为 20 N，地面的平均支持力为 30 N。'
  )

  work(
    'P14-2',
    '筛掉不可能的碰后速度',
    '先守恒再查分离',
    '两球各 1 kg。A 以 6 m/s 从左追上静止的 B，发生一维碰撞，外力冲量忽略，损失动能 8 J。调碰后速度，使总动量、能量和分离条件同时满足。',
    [
      dial('左球 A', -2, 8, 5, (n) => sign(n) + ' m/s', B),
      dial('右球 B', -2, 8, 1, (n) => sign(n) + ' m/s', T),
    ],
    ([a, b]) => [
      [91 + 14 * a, 59],
      [207 + 14 * b, 129],
    ],
    ([a, b]) =>
      dot(91, 59, 15, W, B, 2) +
      dot(207, 129, 15, W, T, 2) +
      label(91, 23, 'A', B, 16) +
      label(207, 166, 'B', T, 16) +
      arrow(91, 59, 91 + 14 * a, 59, B, 3) +
      arrow(207, 129, 207 + 14 * b, 129, T, 3) +
      dash(91, 81, 207, 104, L) +
      left(12, 183, '分行画出，向右为正'),
    ([a, b]) => '总动量 ' + sign(a + b) + ' kg·m/s，总动能 ' + num((a * a + b * b) / 2) + ' J。',
    [2, 4],
    ([a, b]) =>
      a + b !== 6
        ? '碰前总动量为 +6 kg·m/s。先调整到两速度之和为 6 m/s。'
        : a * a + b * b !== 20
          ? '动量已经守恒。碰前动能 18 J，损失 8 J 后应剩多少？'
          : '两项守恒检查都通过了，但左球比右球更快，刚碰完就会继续挤入对方。',
    '先使速度和等于 6，再查两速度的平方和。',
    '满足两条等式的两组解中，只能留下右球速度不小于左球的一组。',
    'A 为 2 m/s，B 为 4 m/s。碰后两球可以分开，动能为 10 J。动量和动能只给候选，最后还要查运动条件。'
  )

  work(
    'P14-3',
    '把船移回质心约束的位置',
    '人船反冲',
    '人 50 kg，均匀船 100 kg，均从静止开始，忽略水平方向外力。人从左端走到右端，相对船向右 6 m。向左拖船，让系统质心留在原处。',
    dial('船向左位移', 0, 6, 1, ' m'),
    (n) => [165 - 21 * n, 144],
    (n) =>
      fade(row(165, 55, 126, 18, B) + dot(165, 42, 10, R), 0.55) +
      dash(207, 12, 207, 187, K) +
      dot(207, 62, 4, T) +
      row(165 - 21 * n, 135, 126, 18, B) +
      dot(291 - 21 * n, 122, 10, R) +
      dot(249 - 21 * n, 144, 5, T) +
      left(14, 65, '初始', S) +
      left(14, 175, '绿色点为系统质心', T),
    (n) => '人相对岸向右 ' + (6 - n) + ' m，系统质心相对初始位置的位移为 ' + sign(2 - n) + ' m。',
    2,
    (n) => (n < 2 ? '绿色点偏右，船应再向左退。' : '船退得过多，系统质心向左偏了。'),
    '船的质心在船中央。系统初动量为零，质心保持静止。',
    '设船向左退 x，人对地向右移动 6 − x。用 50(6 − x) = 100x。',
    '船相对岸向左 2 m，人相对岸向右 4 m。两者的对地位移大小相加才是人走过的船长。'
  )

  function charged(x, y, n, r = 29) {
    const c = n > 0 ? R : n < 0 ? B : S
    return dot(x, y, r, W, c, 2) + label(x, y, sign(n) + 'e', c, 15)
  }
  work(
    'P09-1',
    '把电子转到等势平衡',
    '负电荷迁移',
    '两个完全相同的孤立金属小球，甲带 +6e，乙带 −2e，远离外电场。让它们接触再分开。把电子从乙移到甲，复原最终状态。',
    dial('转移电子数', 0, 8, 1, ' 个'),
    (n) => [279 - 24 * n, 164],
    (n) =>
      charged(78, 90, 6 - n) +
      charged(279, 90, n - 2) +
      label(78, 33, '甲', K, 15) +
      label(279, 33, '乙', K, 15) +
      arrow(235, 90, 123, 90, B, 2.7) +
      label(179, 64, '电子', B) +
      rep(9, (i) => dot(279 - 24 * i, 164, 3, i < n ? B : L)) +
      left(13, 165, '迁移量', B),
    (n) => '甲 ' + sign(6 - n) + 'e，乙 ' + sign(n - 2) + 'e，总电量 +4e。',
    4,
    (n) =>
      n === 2
        ? '乙失去两个电子后刚好中性，此时甲仍带正电。两球还没有平衡。'
        : n < 4
          ? '甲仍比乙更缺电子。'
          : '电子移得太多，乙反而比甲更缺电子。',
    '同样大小的球在对称、无外场条件下分到相同净电荷。',
    '先把正负电荷代数相加，除以二，再对照甲的电荷变化。',
    '两球各为 +2e。甲的净电荷从 +6e 降到 +2e，共得到 4 个电子。这里按带符号的电荷量求和，电子由乙移向甲。'
  )

  work(
    'P09-2',
    '移动电荷恢复原力',
    '平方反比',
    '两点电荷最初相距 3 cm。现在只把右侧的正电荷的电荷量增为 4 倍。移动它，使排斥力大小恢复到原值。',
    dial('间距', 2, 9, 4, ' cm'),
    (n) => [46 + 30 * n, 100],
    (n) =>
      dash(136, 30, 136, 155) +
      label(136, 17, '原位置') +
      dot(46, 100, 17, W, R, 2) +
      label(46, 100, '+q', R) +
      dot(46 + 30 * n, 100, 17, W, B, 2) +
      label(46 + 30 * n, 65, '+4Q', B) +
      arrow(45, 130, 45 - Math.min(32, 500 / (n * n)), 130, R, 3) +
      arrow(46 + 30 * n, 130, 46 + 30 * n + Math.min(32, 500 / (n * n)), 130, B, 3) +
      ticks(46, 154, 270, 9),
    (n) => '当前力为原来的 ' + num(36 / (n * n)) + ' 倍。横轴刻度为 cm，箭头只标方向。',
    6,
    (n) => (n < 6 ? '斥力仍偏大，试着把两点拉得更远。' : '斥力已小于原值。距离的影响按平方计算。'),
    '只改变一个电荷的电荷量，分子放大 4 倍。',
    '要让分母也放大 4 倍，距离应乘以多少？',
    'r² 增为原来的 4 倍，r 增为 2 倍，所以相距 6 cm。若换成相距很近的金属球，先检查点电荷近似是否合适。'
  )

  work(
    'P09-3',
    '沿连线找零场点',
    '叠加场强',
    '相距 9 cm 的两个点电荷分别为 +Q 和 +4Q。把探针移到它们之间场强为零的位置。',
    dial('距 +Q', 1, 8, 5, ' cm'),
    (n) => [45 + 30 * n, 95],
    (n) =>
      dot(45, 95, 14, W, R, 2) +
      label(45, 55, '+Q', R) +
      dot(315, 95, 14, W, T, 2) +
      label(315, 55, '+4Q', T) +
      line(59, 95, 301, 95, L) +
      dash(45 + 30 * n, 39, 45 + 30 * n, 150, B) +
      arrow(45 + 30 * n, 65, 45 + 30 * n + Math.min(95, 405 / n ** 2), 65, R, 3) +
      arrow(45 + 30 * n, 125, 45 + 30 * n - Math.min(95, 1620 / (9 - n) ** 2), 125, T, 3) +
      label(180, 16, '两场强的方向分行表示') +
      ticks(45, 158, 270, 9),
    (n) => '右侧电荷在此产生的场强大小是左侧的 ' + num((4 * n * n) / (9 - n) ** 2, 3) + ' 倍。',
    3,
    (n) => (n > 3 ? '右侧电荷的场强较大。探针应离它远一些。' : '左侧电荷的场强较大。向右调一点。'),
    '这里两个场强方向相反，只需比较它们的大小。',
    '要抵消 4 倍电荷量的影响，到 +4Q 的距离应是到 +Q 的 2 倍。',
    '两段距离为 3 cm 和 6 cm。场强矢量和为零，此处电势仍为正，取无穷远处电势为零。'
  )

  work(
    'P10-1',
    '把位移投影到电场方向',
    '有向投影',
    '匀强电场水平向右，场强 100 V/m。电荷从 A 向右 4 cm、向上 3 cm 到 B。拖动橙色箭头，画出计算 A 到 B 电势差要用的位移。',
    dial('沿场位移', -4, 6, 5, (n) => sign(n) + ' cm', R),
    (n) => [151 + 29 * n, 153],
    (n) =>
      rep(4, (i) => arrow(21, 25 + 31 * i, 337, 25 + 31 * i, L, 2)) +
      grid(35, 27, 290, 87, 29, 29) +
      arrow(151, 114, 267, 27, B, 3) +
      dot(151, 114, 4, B) +
      label(137, 116, 'A', B) +
      label(278, 23, 'B', B) +
      dash(151, 114, 151, 165) +
      dash(267, 27, 267, 165) +
      arrow(151, 153, 151 + 29 * n, 153, R, 3) +
      left(17, 15, '电场方向', K) +
      arrow(82, 15, 133, 15, T, 2.2) +
      ticks(35, 162, 290, 10, (i) => i - 4),
    (n) => '刻度单位为 cm。按此有向位移算得 UAB = ' + sign(n) + ' V。',
    4,
    (n) =>
      n === 5
        ? '5 cm 是整段位移的大小。竖直分量与场强垂直，不贡献电场力的功。'
        : n < 0
          ? '从 A 到 B 是顺着电场的方向，位移投影应取正。'
          : '把 B 点沿虚线投到下方刻度上。',
    '用匀强电场中的关系 U = Ed，d 是两点连线在场强方向的投影。',
    '向右的 4 cm 才沿电场方向。',
    'UAB = 100 × 0.04 = 4 V。此处沿电场方向电势降低。若移送负电荷，电场力做负功。'
  )

  const plates = (n, live) =>
    rep(2, (i) => box(180 + (i - 0.5) * 28 * n - 4, 35, 8, 111, i ? B : R)) +
    rep(4, (i) => arrow(180 - 14 * n + 7, 47 + 29 * i, 180 + 14 * n - 7, 47 + 29 * i, T, 1.6)) +
    label(180 - 14 * n, 18, '+', R, 16) +
    label(180 + 14 * n, 18, '−', B, 16) +
    ticks(180 - 14 * n, 163, 28 * n, n) +
    left(10, 56, live ? '接电源' : '已断开', S)
  lab(
    'P10-2',
    '拉动极板比较断开前后',
    move(
      '保持电压',
      '平行板电容器始终接在 12 V 电源上，初始板间距 2 mm。忽略边缘效应。拖动右侧圆环，让两块板对称移动，让场强减半。',
      dial('板间距', 1, 6, 2, ' mm'),
      (n) => [180 + 14 * n, 92],
      (n) => plates(n, true),
      (n) => '电压 12 V。场强 ' + num(12 / n) + ' kV/m，电容为初始值的 ' + num(2 / n, 3) + ' 倍。',
      4,
      (n) => (n < 4 ? '间距还不够。电压固定时，场强与间距成反比。' : '此时场强已经低于原来的一半。'),
      '先锁定电源维持的量。',
      '初始场强 6 kV/m，要降到 3 kV/m。',
      '间距从 2 mm 增至 4 mm，电压不变，场强与电容均减半，极板电荷量随之减半。'
    ),
    pick(
      '先断开电源',
      '恢复到最初的 12 V、2 mm，先断开电源，再拉开到 4 mm。极板面积与介质不变，忽略漏电。场强如何变化？',
      () => plates(4, false),
      ['减半', '不变', '增为两倍'],
      1,
      [
        '电源已断开，不能再假定电压恒定。先问极板还能不能和电源交换电荷。',
        '电荷量固定，电容减半，电压加倍。U 与 d 同时加倍，场强保持 6 kV/m。',
        '加倍的是电压。板间距也加倍了，检验 E = U / d。',
      ],
      ['先用 Q = CU 判断电压，再除以间距。']
    )
  )

  work(
    'P10-3',
    '追到粒子第一次撞板',
    '先截断偏转时间',
    '粒子从两板正中水平射入。板长 8 cm，上下板距中线各 2 cm。水平速度 2 cm/ms，竖直向下的恒加速度为 1 cm/ms²。沿虚线找粒子首次抵达边界的位置。',
    dial('经过时间', 0, 12, 3, (n) => num(n / 4) + ' ms'),
    (n) => [50 + 12 * n, 70 + 0.75 * n * n],
    (n) =>
      box(50, 14, 192, 8, R) +
      box(50, 118, 192, 8, B) +
      dash(50, 70, 242, 70) +
      rep(25, (i) => dot(50 + 6 * i, 70 + (0.75 * i * i) / 4, 1.6, S)) +
      plot(30, (t) => [50 + 12 * t * Math.min(8, n), 70 + 0.75 * (t * Math.min(8, n)) ** 2], T, 3) +
      arrow(12, 70, 50, 70, K, 2.5) +
      left(71, 46, '下偏 2 cm 即撞板') +
      (n > 8 ? label(286, 150, '板外为假想延长', R) : label(168, 179, '板长 8 cm')),
    (n) => '若不截断，水平位移 ' + num(n / 2) + ' cm，下偏 ' + num((n * n) / 32, 3) + ' cm。',
    8,
    (n) =>
      n < 8 ? '粒子还在两板之间，继续往前追。' : '下偏已超过半间距。粒子早已撞板，延长线不再代表真实运动。',
    '若走完整个水平板长，需要 4 ms。另算向下运动 2 cm 需要多久。',
    '用竖直位移等于加速度乘时间平方的一半来找撞板时刻。',
    '2 ms 时首次到达下板，只前进了 4 cm。撞板在先，不能直接用 8 cm 的板长求整个偏转过程。'
  )

  work(
    'P11-1',
    '给四倍长的导线配直径',
    '面积随直径平方变化',
    '相同材料、相同温度下，新导线长度为原来的 4 倍。拖动截面边缘，选出与原电阻相同的直径。原线直径为 1.0 mm。',
    dial('新线直径', 1, 7, 3, (n) => num(n / 2) + ' mm'),
    (n) => [251 + 10 * n, 88],
    (n) =>
      dot(81, 88, 20, 'none', T, 2) +
      dot(251, 88, 10 * n, 'none', B, 2) +
      line(61, 88, 101, 88, T, 2) +
      line(251 - 10 * n, 88, 251 + 10 * n, 88, B, 2) +
      label(81, 174, '原截面', T) +
      label(251, 174, '新截面', B),
    (n) => '横截面积比为 ' + num((n * n) / 4) + '，新电阻为原来的 ' + num(16 / n ** 2, 3) + ' 倍。',
    4,
    (n) =>
      n < 4
        ? '截面还不够大，不能抵消长度带来的电阻增加。'
        : '截面增大得过多。直径增为 2 倍时，半径也增为 2 倍。',
    '电阻与长度成正比，与横截面积成反比。',
    '横截面积要变为 4 倍，圆面积正比于直径的平方。',
    '直径取 2.0 mm，截面积是原来的 4 倍。与长度的 4 倍正好抵消。'
  )

  const shunt = (n) =>
    path('M22 93H77V45H277V140H77V93 M277 93H340') +
    meter(177, 45, 'G') +
    dot(77, 93, 4) +
    dot(277, 93, 4) +
    box(137, 126, 80, 28, W, T) +
    label(177, 140, num(n / 2) + ' Ω', T) +
    arrow(84, 45, 128, 45, B, 2.6) +
    arrow(84, 140, 128, 140, T, 2.6) +
    label(177, 14, '表头 99 Ω', B) +
    label(177, 83, '并联分流', T) +
    gauge(77, 177, 200, (n - 1) / 9, T)
  work(
    'P11-2',
    '给小量程表头接分流器',
    '分配并联电流',
    '表头满偏电流 1 mA，内阻 99 Ω。并联分流电阻，改装成 100 mA 电流表。仅做计算模拟，调整阻值，让表头恰好满偏。',
    dial('分流电阻', 1, 10, 6, (n) => num(n / 2) + ' Ω', T),
    (n) => [77 + (200 * (n - 1)) / 9, 177],
    shunt,
    (n) =>
      '若总电流为 100 mA，表头分得 ' +
      num((100 * n) / (198 + n), 3) +
      ' mA。' +
      (n > 2 ? '超过量程，请勿实接。' : ''),
    2,
    (n) => (n > 2 ? '通过表头的电流太大，要让旁路更容易导电。' : '旁路分走的电流过多，试着增大分流电阻。'),
    '满偏时通过分流电阻的是 99 mA。',
    '并联两支路电压相等，表头两端为 1 mA × 99 Ω。',
    '分流电阻应为 0.099 V ÷ 0.099 A = 1 Ω。量程扩大到 100 倍，分流支路电流是表头电流的 99 倍。'
  )

  const terminals = [49, 149, 294]
  function voltLead(n) {
    const x = terminals[n]
    return (
      path('M49 97V164H169 M179 164H233 M273 164H310V97H49') +
      battery(174, 164) +
      dot(233, 164, 3) +
      dot(273, 164, 3) +
      line(233, 164, 267, 143, K, 2) +
      meter(99, 97, 'A', T) +
      box(186, 83, 66, 28, W, K) +
      label(219, 97, 'Rx') +
      path('M205 36H294V97', B, 2.7) +
      path('M171 36H151V64H' + x + 'V97', R, 2.7) +
      meter(188, 36, 'V', B) +
      rep(3, (i) => dot(terminals[i], 97, 4, i === n ? R : K) + label(terminals[i], 121, '甲乙丙'[i])) +
      label(147, 17, '+', R, 15) +
      label(228, 17, '−', B, 15) +
      left(12, 188, '开关断开，导线交叉无点处不连接', S)
    )
  }
  lab(
    'P11-3',
    '把电压表接到待测电阻两端',
    move(
      '移动红表笔',
      '测小电阻 Rx，希望电压表只跨接 Rx。负端已接丙。拖动红色圆环，把正端接到合适的接线柱。',
      dial('正端接到', 0, 2, 0, (n) => '甲乙丙'[n], R),
      (n) => [terminals[n], 97],
      voltLead,
      (n) => ['现在跨接电流表与 Rx。', '现在只跨接 Rx。', '两端接在同一点。'][n],
      1,
      (n) => (n === 0 ? '电流表有内阻，这样测得的电压含电流表的分压。' : '两表笔处于同一电势，示数将为零。'),
      '先沿 Rx 左右两端找中间没有其他元件的两根导线。',
      '红表笔应接在电流表之后、Rx 之前。',
      '电流表位于电压表支路之外。电压表只测 Rx 两端，电流表会把两支路的电流一起计入。'
    ),
    pick(
      '判断系统误差',
      '保持图中接法，闭合开关。考虑电压表的分流，直接用 U / I 算出的电阻和 Rx 谁大？',
      () => voltLead(1),
      ['测量值偏大', '测量值偏小', '恰好相等'],
      1,
      [
        '电压是 Rx 两端的电压，真正偏大的是分母中的电流。',
        '电流表还计入电压表的电流，分母偏大，所以 U / I 偏小。小电阻满足 Rx 远小于电压表内阻时，这种误差较小。',
        '真实电压表有有限内阻，接上后会有一小股电流通过。',
      ],
      ['顺着电流表往后追，电流在乙处分成两路。'],
      { read: '图示为接线时的断开状态，判断闭合后的读数。' }
    )
  )

  work(
    'P12-1',
    '把电动机输入功率分流',
    '电热与机械功率',
    '电动机正常匀速转动，端电压 12 V，电流 2 A，线圈电阻 1 Ω。忽略其他损耗。拖动分界点，让红段代表线圈发热功率。',
    dial('线圈发热', 0, 12, 7, (n) => 2 * n + ' W', R),
    (n) => [36 + n * 24, 98],
    (n) =>
      box(36, 76, 24 * n, 44, R) +
      box(36 + 24 * n, 76, (12 - n) * 24, 44, T) +
      label(180, 34, '输入 24 W') +
      label(83, 143, '电热', R) +
      label(260, 143, '机械输出', T) +
      ticks(36, 163, 288, 6, (i) => 4 * i + ' W'),
    (n) =>
      '用于发热 ' + n * 2 + ' W，输出 ' + (24 - n * 2) + ' W，效率 ' + num((100 * (12 - n)) / 12, 1) + '%。',
    2,
    (n) =>
      n === 12
        ? '转动时还有机械输出，电能并未全变成热。'
        : '从线圈的电流和电阻算焦耳热。端电压不能全部当作线圈的电阻压降。',
    '先用 UI 求输入功率。',
    '热功率用 I²R。输入中扣除热功率，剩下的是机械输出。',
    '热功率为 2² × 1 = 4 W，机械输出 20 W。效率约 83.3%。只有转子被卡住等特殊条件下，才可近似按纯电阻处理。'
  )

  const powerLoad = (r) => (144 * r) / (r + 4) ** 2
  work(
    'P12-2',
    '把负载移到功率峰值',
    '匹配内外电阻',
    '电源电动势 12 V，内阻 4 Ω，接可调纯电阻。仅作理论模拟，拖动负载工作点，让外电阻获得的功率最大。',
    dial('负载电阻', 1, 12, 8, ' Ω'),
    (r) => [45 + 22 * r, 159 - 13 * powerLoad(r)],
    (r) =>
      grid(45, 42, 264, 117, 44, 39) +
      axisFrame('', 'P / W', 45, 159) +
      label(312, 143, 'R / Ω') +
      plot(80, (t) => [45 + 264 * t, 159 - 13 * powerLoad(12 * t)], B, 2.8) +
      dash(45 + 22 * r, 159, 45 + 22 * r, 159 - 13 * powerLoad(r), R) +
      rep(7, (i) => label(45 + 44 * i, 180, 2 * i, S, 12)) +
      rep(3, (i) => right(33, 120 - 39 * i, (i + 1) * 3)),
    (r) => '外电阻功率 ' + num(powerLoad(r)) + ' W，供电效率 ' + num((100 * r) / (r + 4), 1) + '%。',
    4,
    (r) =>
      r < 4
        ? '减小外电阻虽然使电流增大，电源内部的热损耗也随之增大。'
        : '增大负载电阻会提高效率，输出功率却已经越过峰顶。',
    '把路端功率写为 I²R，电流用闭合电路欧姆定律表示。',
    '看峰顶处横坐标与内阻的关系。',
    'R 与内阻同为 4 Ω 时，输出功率达到 9 W，效率为 50%。实际电源还要遵守允许电流与散热限制。'
  )

  function sourceFit([a, b]) {
    return (
      grid(55, 34, 232, 120, 58, 20) +
      axisFrame('I / A', 'U / V', 55, 154) +
      line(55, 154 - 10 * a, 287, 154 - 10 * b, B, 2.5) +
      rep(3, (i) => dot(113 + 58 * i, 54 + 20 * i, 4.5, R)) +
      rep(5, (i) => label(55 + 58 * i, 175, num(i / 4), S, 12)) +
      rep(7, (i) => right(43, 154 - 20 * i, num(1.8 + i * 0.2), S, 12))
    )
  }
  work(
    'P12-3',
    '过实测点拟合电源图线',
    '截距与负斜率',
    '电源电动势和内阻恒定。三次理想测量的路端电压标在图上。调直线两端，使它通过三点。注意纵轴从 1.8 V 起画。',
    [
      dial('I = 0 时', 0, 12, 10, (n) => num(1.8 + n * 0.1) + ' V'),
      dial('I = 1 A 时', 0, 12, 8, (n) => num(1.8 + n * 0.1) + ' V', T),
    ],
    ([a, b]) => [
      [55, 154 - 10 * a],
      [287, 154 - 10 * b],
    ],
    sourceFit,
    ([a, b]) => '纵截距 ' + num(1.8 + a * 0.1) + ' V，斜率 ' + sign((b - a) * 0.1) + ' V/A。',
    [12, 4],
    ([a, b]) =>
      a - b !== 8
        ? '读两个相隔较远的测量点。电流每增加 0.50 A，电压降低了多少？'
        : '斜率与测量点一致，再把直线平移到穿过三点。',
    '从红点读出两组电流与电压。',
    'I 从 0.25 A 到 0.75 A，U 由 2.8 V 降至 2.4 V。',
    'U = E − Ir。斜率 −0.8 V/A 对应内阻 0.8 Ω。纵截距为 3.0 V，是电动势。截距可用图线外推得到。'
  )

  work(
    'P13-1',
    '把线圈推入匀强磁场',
    '圈出有效面积',
    '单匝矩形线圈宽 4 cm、高 6 cm，垂直纸面向里的磁场 B = 0.50 T。向右推动线圈，直到磁通量第一次达到 0.90 mWb。向里为正。',
    dial('向右移动', 0, 9, 1, ' cm'),
    (n) => [145 + 20 * n, 96],
    (n) =>
      field(145, 16, 196, 160) +
      soft(145 + 20 * Math.max(0, n - 4), 36, 20 * Math.min(n, 4), 120, T) +
      box(65 + 20 * n, 36, 80, 120, 'none', B) +
      line(145 + 20 * n, 36, 145 + 20 * n, 156, B, 3) +
      left(15, 18, '右侧有磁场', K) +
      label(74, 185, '尺上每格 1 cm') +
      ticks(145, 167, 180, 9),
    (n) => '场内面积 ' + 6 * Math.min(4, n) + ' cm²，磁通量 ' + num(0.3 * Math.min(4, n)) + ' mWb。',
    3,
    (n) => (n < 3 ? '场内面积还偏小，再向右推一些。' : '线圈已经全部入场，继续平移不改变有效面积。'),
    '只有矩形与磁场重叠的部分对磁通量有贡献。',
    '每移入 1 cm，增加 6 cm² 的有效面积，磁通量增加 0.30 mWb。',
    '移入 3 cm 时，有效面积 18 cm²，磁通量为 0.90 mWb。完全入场后保持方向平移，磁通量不再变化。'
  )

  work(
    'P13-2',
    '调波长改变单个光子的能量',
    '固定光束总功率',
    '真空中的单色光从 600 nm 开始调节，光束功率保持不变。拖动第一处波峰，使每个光子的能量变为原来的 1.5 倍。',
    dial('波长', 3, 9, 6, (n) => 100 * n + ' nm'),
    (n) => [27 + 10 * n, 48],
    (n) =>
      line(27, 78, 336, 78, L) +
      plot(205, (t) => [27 + 300 * t, 78 - 30 * cos((360 * 300 * t) / (10 * n))], B, 2.4) +
      dot(27, 48, 4, B) +
      dash(27, 25, 27, 53) +
      dash(27 + 10 * n, 25, 27 + 10 * n, 53) +
      line(27, 24, 27 + 10 * n, 24, T, 2.5) +
      left(139, 23, '相邻波峰间距为 λ', T) +
      label(181, 135, '相同时间内发出的光子数示意', S) +
      rep(n, (i) => dot(84 + 24 * i, 169, 7, T)),
    (n) => '光子能量为原来的 ' + num(6 / n) + ' 倍，每秒光子数为原来的 ' + num(n / 6) + ' 倍。',
    4,
    (n) =>
      n > 4
        ? '想增加单个光子的能量，需要提高频率、缩短波长。'
        : '单个光子的能量已经超过所需值。增大波长试试。',
    '光子的能量与频率成正比。',
    '真空中频率与波长成反比，能量乘以 1.5 时波长要除以 1.5。',
    '波长应调到 400 nm。总功率固定，同一时间内发出的光子数变为原来的 2/3。'
  )

  work(
    'P18-1',
    '给弯导线画等效长度',
    '连接电流首尾',
    '一条弯导线完全位于垂直纸面向里的匀强磁场中，电流从 A 经折点流向 C。拖动箭头的终点，画出用来计算合安培力的等效直导线。',
    dial('从 A 连到', 0, 3, 1, (n) => 'BDEC'[n], R),
    (n) =>
      [
        [95, 49],
        [187, 85],
        [221, 31],
        [300, 137],
      ][n],
    (n) =>
      field(28, 14, 306, 157) +
      path('M52 137L95 49L187 85L221 31L300 137', B, 3) +
      arrow(113, 56, 155, 72, B, 2.5) +
      arrow(239, 55, 263, 87, B, 2.5) +
      rep(5, (i) => {
        const x = [52, 95, 187, 221, 300][i],
          y = [137, 49, 85, 31, 137][i]
        return dot(x, y, 3) + label(x + [0, -16, 8, 18, 0][i], y + [20, -9, 18, -6, 19][i], 'ABDEC'[i])
      }) +
      arrow(
        52,
        137,
        [
          [95, 49],
          [187, 85],
          [221, 31],
          [300, 137],
        ][n][0],
        [
          [95, 49],
          [187, 85],
          [221, 31],
          [300, 137],
        ][n][1],
        R,
        3
      ) +
      label(176, 186, '电流从 A 流入，从 C 流出', B),
    (n) => '当前连接 A 与 ' + ['B', 'D', 'E', 'C'][n] + '。',
    3,
    '导线在磁场中还没有结束。再沿电流追到下一个折点，检查终点。',
    '逐段画出同方向的电流长度矢量。',
    '各段首尾相接，合矢量起于整条导线的起点，终于整条导线的终点。',
    '用 A 指向 C 的有向线段，长度取 AC。电流等效向右，磁场向里，合安培力向上。此法要求整段所处磁场均匀。'
  )

  work(
    'P18-3',
    '调电场让正粒子直穿',
    '交叉场选速',
    '正粒子以 2.0 × 10³ m/s 水平向右进入选速器。磁场向纸内，B = 0.50 T。重力可忽略。调整竖直向下的电场，使粒子沿原直线穿过。',
    dial('电场强度', 0, 10, 7, (n) => n * 200 + ' V/m', R),
    (n) => [189, 92 + n * 8],
    (n) =>
      field(52, 20, 252, 151) +
      box(52, 15, 252, 7, R) +
      box(52, 170, 252, 7, B) +
      arrow(21, 92, 116, 92, T, 3) +
      label(54, 72, 'v', T, 16) +
      dash(112, 92, 330, 92, S) +
      dot(189, 92, 6, K) +
      arrow(189, 92, 189, 52, B, 3) +
      arrow(189, 92, 189, 92 + n * 8, R, 3) +
      left(204, 48, '磁场力', B) +
      left(204, 131, '电场力', R) +
      label(34, 19, '+', R, 16) +
      label(34, 174, '−', B, 16),
    (n) =>
      '单位正电荷所受合力为 ' +
      Math.abs(1000 - 200 * n) +
      ' N/C' +
      (n === 5 ? '。' : '，向' + (n < 5 ? '上。' : '下。')),
    5,
    (n) => (n < 5 ? '向上的磁场力占优，粒子刚进入便会向上偏。' : '向下的电场力占优。减弱电场试试。'),
    '两力垂直速度且方向相反。',
    '直穿要求 qE = qvB，两边约去 q。',
    'E = vB = 1000 V/m。若入射速度不变，改成负粒子时两力一起反向，仍会直穿。'
  )

  function loop(n) {
    const p = 135 + 25 * n
    return (
      field(135, 19, 194, 145) +
      box(p - 100, 39, 100, 100, 'none', B) +
      arrow(41, 17, 97, 17, T, 2.5) +
      label(100, 180, '右移进入磁场', T) +
      (n < 4 ? arrow(p - 100, 63, p - 100, 115, R, 2.7) + arrow(p, 115, p, 63, R, 2.7) : '')
    )
  }
  lab(
    'P19-1',
    '沿线圈追感应电流',
    pick(
      '先判磁通量变化',
      '闭合线圈正在从左向右进入向纸内的匀强磁场。忽略自感。在线圈的入场阶段，左侧竖边的感应电流指向哪边？',
      () =>
        field(135, 19, 194, 145) +
        box(85, 39, 100, 100, 'none', B) +
        arrow(42, 17, 101, 17, T, 3) +
        arrow(59, 85, 59, 42, R, 3) +
        arrow(59, 99, 59, 142, B, 3) +
        label(36, 43, '甲', R) +
        label(36, 144, '乙', B),
      ['向上，甲方向', '向下，乙方向', '没有电流'],
      1,
      [
        '左边向上对应顺时针，产生的磁场向里，会使原来的向里磁通量增加得更快。',
        '向里磁通量增加，线圈产生向外的磁场，电流逆时针，左侧竖边向下。',
        '线圈总面积不变，处在磁场里的那部分面积却在增加。',
      ],
      ['先判线圈需要产生的磁场方向，再用右手螺旋定则。']
    ),
    move(
      '截取电量',
      '单匝线圈从刚入场起移动，每进入一格，磁通量增加 2 mWb。线圈总电阻 2 Ω。拖动线圈，直到通过截面的电荷量达到 3 mC。',
      dial('已进入', 0, 4, 1, ' 格'),
      (n) => [135 + 25 * n, 88],
      loop,
      (n) => '磁通量增加 ' + 2 * n + ' mWb，通过电荷量 ' + n + ' mC。',
      3,
      (n) =>
        n < 3 ? '变化的磁通量还不够。再向右推进。' : '线圈已经全部入场。回推到累计电荷量恰为 3 mC 的位置。',
      '电量可由平均电流乘时间求得。',
      '用法拉第电磁感应定律消去时间，单匝线圈有 q = |ΔΦ| / R。',
      '进入 3 格，磁通量改变 6 mWb，电量 3 mC。若入场速度加倍，同一路段电流增大，历时缩短，总电量不变。'
    )
  )

  work(
    'P19-2',
    '调导体棒速度平衡拉力',
    '检验电磁阻尼',
    '光滑平行导轨间距 1 m，左端接电阻，总电阻 2 Ω。棒受向右恒力 2 N，磁场垂直导轨平面向里，B = 1 T。调棒速让安培力恰好平衡拉力。',
    dial('向右棒速', 0, 8, 2, ' m/s'),
    (n) => [180 + 19 * n, 23],
    (n) =>
      field(39, 43, 287, 123) +
      path('M326 50H51V162H326') +
      box(40, 83, 22, 44, W, K) +
      box(175, 38, 10, 136, B) +
      arrow(180, 23, 180 + 19 * n, 23, B, 3) +
      label(148, 23, 'v', B, 16) +
      arrow(180, 111, 180 - 16 * n, 111, R, 3) +
      arrow(180, 111, 244, 111, T, 3) +
      label(101, 186, '安培力向左', R) +
      label(243, 186, '恒力向右', T),
    (n) => '电动势 ' + n + ' V，电流 ' + num(n / 2) + ' A，安培力大小 ' + num(n / 2) + ' N。',
    4,
    (n) => (n < 4 ? '阻力还不足以平衡恒力，棒会继续加速。' : '阻力超过恒力，棒会减速。'),
    '先算动生电动势 BLv，再求回路电流。',
    '安培力 BIL 与 v 成正比，调到 2 N。',
    'v = 4 m/s 时电流为 2 A，安培力为 2 N。恒力功率 8 W，电阻发热功率也为 8 W。'
  )

  work(
    'P19-3',
    '给断电线圈接续流方向',
    '重画断开后的回路',
    '开关已断开。断开前线圈电流从左向右，线圈与电阻 R 一直并联。忽略寄生电容。拖动电阻支路的箭头，表示断开瞬间之后的电流。',
    dial('通过 R', -1, 1, 1, (n) => ['向左', '为零', '向右'][n + 1], R),
    (n) => [180 + n * 86, 111],
    (n) =>
      path('M70 139V47H110 M250 47H290V139H70') +
      spring(110, 47, 140, B, 9) +
      box(151, 127, 58, 24, W, K) +
      label(180, 139, 'R') +
      arrow(112, 21, 248, 21, B, 3) +
      label(176, 81, '线圈原电流向右', B) +
      arrow(180, 111, 180 + n * 86, 111, R, 3) +
      label(180, 179, '断开后只剩这个闭合回路', S),
    (n) => (n === 0 ? '暂定电阻中无电流。' : '暂定电流从' + (n < 0 ? '右向左。' : '左向右。')),
    -1,
    (n) =>
      n === 0
        ? '电源断开，线圈和电阻仍组成回路。线圈原电流不会突变到零。'
        : '若两支路同时向右，右端电流将流向哪里？从线圈的右端沿导线追踪。',
    '自感会阻碍原电流的改变。',
    '线圈电流先保持向右，在右端绕回电阻。',
    '线圈电流瞬间仍向右，通过 R 从右向左。随后线圈磁场能转化为热，电流逐渐衰减。'
  )

  work(
    'P15-1',
    '找到同一位置的另一次经过',
    '用速度分辨阶段',
    '弹簧振子从最右端静止释放，振幅 10 cm。沿时间线追踪一周，找出它位于平衡位置右侧 5 cm 且正在减速的时刻。',
    dial('振动时间', 0, 12, 2, (n) => n + 'T / 12'),
    (n) => [36 + 24 * n, 181],
    (n) => {
      const x = 179 + 100 * cos(30 * n)
      return (
        rail(21, 113, 315) +
        line(18, 68, 18, 113, K, 3) +
        spring(18, 95, x - 36, S, 8) +
        mass(x, 113, '球', B, 36, 36) +
        dash(179, 43, 179, 122) +
        ticks(79, 123, 200, 4, (i) => i * 5 - 10) +
        arrow(x, 29, x - 52 * sin(30 * n), 29, T, 3) +
        arrow(x, 57, x - 52 * cos(30 * n), 57, R, 3) +
        left(18, 27, '速度', T) +
        left(18, 55, '加速度', R) +
        gauge(36, 181, 288, n / 12)
      )
    },
    (n) =>
      '位移 ' +
      sign(10 * cos(30 * n)) +
      ' cm。' +
      (n % 6 === 0 ? '此时速度为零。' : '速度向' + (n < 6 ? '左。' : '右。')),
    10,
    (n) =>
      n === 2
        ? '位置对了。现在向左运动，加速度也向左，速率在增加。找下一次经过。'
        : '先沿位置刻度找 +5 cm。减速时速度应与指向平衡位置的加速度反向。',
    '在平衡位置右侧，加速度始终向左。',
    '第二次经过 +5 cm 时速度向右，振子正奔向右端。',
    '时刻为 10T / 12，即 5T / 6。同一位移对应相同的加速度，速度却可能相反。'
  )

  work(
    'P15-2',
    '把单摆的尺量到球心',
    '选对摆长终点',
    '小摆角单摆。轻线从悬点到均匀摆球顶部的长度为 90 cm，球直径为 2 cm。图中放大了球。拖动标尺下端，选出计入周期公式的摆长。',
    dial('标尺终点', 0, 2, 0, (n) => ['球顶', '球心', '球底'][n]),
    (n) => [227, 99 + 38 * n],
    (n) =>
      line(85, 22, 209, 22, K, 4) +
      line(148, 22, 148, 99, K, 2) +
      dot(148, 137, 38, W, T, 2) +
      dot(148, 137, 4, T) +
      dash(148, 22, 227, 22) +
      dash(148, 99 + 38 * n, 227, 99 + 38 * n) +
      line(227, 22, 227, 99 + 38 * n, B, 3) +
      label(91, 63, '90 cm') +
      label(70, 139, '直径 2 cm') +
      left(258, 60, '标尺', B),
    (n) => '按当前终点，摆长取 ' + (90 + n) + ' cm。',
    1,
    (n) => (n === 0 ? '只量到球顶，漏掉了球心到球顶的一段。' : '量到球底多算了一段半径。'),
    '小球近似为质点，质点位置取在球心。',
    '从悬点量到球顶，再加一个半径。',
    '摆长约为 90 + 1 = 91 cm。代入周期公式前先换成 0.91 m。摆球要足够小，偏角也要足够小。'
  )

  function waveFrame(n) {
    const y = 99 + 51 * sin(22.5 * n)
    return (
      grid(27, 48, 306, 102, 51, 51) +
      line(18, 99, 340, 99, S) +
      fade(
        plot(120, (t) => [27 + 306 * t, 99 - 51 * sin(540 * t - 180)], S, 2),
        0.44
      ) +
      plot(145, (t) => [27 + 306 * t, 99 - 51 * sin(540 * t - 180 - 22.5 * n)], B, 2.5) +
      dash(129, 32, 129, 170) +
      dot(129, y, 6, R) +
      label(129, 18, 'P', R, 15) +
      arrow(202, 20, 299, 20, B, 2.7) +
      gauge(27, 182, 306, n / 16)
    )
  }
  work(
    'P16-1',
    '平移波形追踪一个质点',
    '从传播看振动',
    '蓝色横波向右传播，灰线保留初始波形。P 最初正在平衡位置。向右拖动底部时间点，找到 P 第一次抵达波谷的时刻。',
    dial('经过时间', 0, 16, 0, (n) => n + 'T / 16'),
    (n) => [27 + (306 * n) / 16, 182],
    waveFrame,
    (n) => 'P 的横坐标固定，竖直位移为 ' + sign(-sin(22.5 * n)) + ' 倍振幅。',
    4,
    (n) => (n < 4 ? 'P 正在向下，尚未到达波谷。' : '波谷已向右移过 P。退回到蓝色波谷刚对准 P 的位置。'),
    'P 只上下振动。波向右，P 接下来重复左邻质点的状态。',
    '波形前进四分之一波长，需要四分之一周期。',
    '初始波形的左邻点低于 P，所以 P 先向下振动。T / 4 时第一次到波谷。波速向右，P 的振动方向却竖直。'
  )

  work(
    'P16-2',
    '标出两种可能的波峰去向',
    '补齐整波长',
    '波沿正方向传播，波长 4 m。图中蓝线到橙线相隔 0.5 s，波速大于 0 且小于 18 m/s。把两个标记按从近到远排好，标出蓝线在 0 m 处的波峰可能到达的两个位置。',
    [dial('近处', 0, 9, 2, ' m', B), dial('远处', 0, 9, 8, ' m', T)],
    ([i, j]) => [
      [42 + 30 * i, 28],
      [42 + 30 * j, 136],
    ],
    ([i, j]) =>
      grid(42, 45, 270, 78, 30, 39) +
      plot(120, (t) => [42 + 270 * t, 84 - 39 * cos(810 * t)], B, 2.5) +
      plot(120, (t) => [42 + 270 * t, 84 - 39 * cos(810 * t - 90)], R, 2.5) +
      dot(42, 45, 5, B) +
      line(42 + 30 * i, 28, 42 + 30 * i, 123, B, 1.8) +
      line(42 + 30 * j, 45, 42 + 30 * j, 136, T, 1.8) +
      ticks(42, 151, 270, 9),
    ([i, j]) => '两种位移对应波速 ' + 2 * i + ' m/s 和 ' + 2 * j + ' m/s。',
    [1, 5],
    ([i, j]) =>
      i >= j
        ? '请把较近的位置给上方的蓝色圆环。'
        : j === 9
          ? '9 m 对应 18 m/s，恰好被速度上限排除。'
          : '每支标记都要对准橙线的波峰。相邻两个波峰相隔整整一个波长。',
    '只看两幅波形，无法判断中间有没有多传播整波长。',
    '正向平移量为 1 m 加若干个 4 m，严格小于 9 m。',
    '波峰可到达 1 m 或 5 m 处，波速分别为 2 m/s、10 m/s。速度范围用于筛选出这两种可能。'
  )

  work(
    'P16-3',
    '移动探针找第一个减弱点',
    '比较两段波程',
    '两个同频同相波源相距 10 m，波长均为 4 m，两列波在考察区振幅相等。沿连线从中点向右移动，找到第一个始终静止的点。',
    dial('距左波源', 10, 19, 10, (n) => num(n / 2) + ' m'),
    (n) => [35 + 14.5 * n, 93],
    (n) =>
      dot(35, 93, 10, B) +
      dot(325, 93, 10, T) +
      label(35, 55, 'S₁', B, 16) +
      label(325, 55, 'S₂', T, 16) +
      line(35, 93, 325, 93, L, 2) +
      dash(180, 27, 180, 149) +
      arrow(35, 71, 35 + 14.5 * n, 71, B, 2.6) +
      arrow(325, 116, 35 + 14.5 * n, 116, T, 2.6) +
      line(35 + 14.5 * n, 67, 35 + 14.5 * n, 120, R, 2.5) +
      ticks(35, 153, 290, 10) +
      label(180, 17, '中点'),
    (n) => '两段波程为 ' + num(n / 2) + ' m 和 ' + num(10 - n / 2) + ' m，差 ' + (n - 10) + ' m。',
    12,
    (n) =>
      n === 16
        ? '这也是减弱点，但中点与这里之间还有一个。'
        : n < 12
          ? '两段距离之差还不够半个波长。'
          : '回到第一次相差半个波长的位置。',
    '同相波源的两列波相差半波长的奇数倍时振动减弱。',
    '每向右移动 1 m，一段增加 1 m，另一段减少 1 m。',
    '距左波源 6 m、距右波源 4 m，波程差为 2 m。相位相反且振幅相等，因而完全抵消。'
  )

  const glassRay = (n) => {
    const a = n * 5,
      s = Math.SQRT2 * sin(a),
      angle = (Math.asin(Math.min(1, s)) * 180) / pi
    return (
      soft(0, 94, 360, 106, B) +
      line(8, 94, 352, 94, K, 2) +
      dash(180, 10, 180, 190, S) +
      arrow(...point(180, 94, 88, 90 + a), 180, 94, R, 3) +
      vec(180, 94, 88, 90 - a, T, 2.4) +
      (n <= 9 ? vec(180, 94, n === 9 ? 135 : 81, -90 + angle, B, 3) : '') +
      left(12, 23, '空气', S) +
      left(12, 177, '玻璃', B) +
      right(349, 178, '反射光', T) +
      right(349, 24, n <= 9 ? '折射光' : '无折射光', B)
    )
  }
  lab(
    'P17-1',
    '追踪折射光与反射光',
    move(
      '寻找临界角',
      '光从折射率为 √2 的玻璃射向空气，空气折射率取 1。拖动红色入射光线，找到折射光刚好沿界面射出的瞬间。',
      dial('入射角', 1, 16, 6, (n) => 5 * n + '°', R),
      (n) => point(180, 94, 88, 90 + 5 * n),
      glassRay,
      (n) =>
        n <= 9
          ? '折射角 ' +
            num((Math.asin(Math.min(1, Math.SQRT2 * sin(5 * n))) * 180) / pi, 1) +
            '°，角度从法线量起。'
          : '已进入全反射区。',
      9,
      (n) =>
        n < 9
          ? '折射光仍向空气一侧斜着射出。让它再远离法线一些。'
          : '现在已经没有折射光。向回调到两种情况的边界。',
      '临界角对应折射角 90°。',
      '根据折射定律，临界角的正弦等于 1 / √2。',
      '入射角为 45° 时折射光沿界面传播。入射角严格大于临界角，才不再有折射光。'
    ),
    move(
      '改用一面镜子',
      '让光从左侧水平射入。绕中心转动平面镜，把反射光准确送进正上方的接收器。',
      dial('镜面与水平夹角', 1, 17, 5, (n) => 5 * n + '°', B),
      (n) => point(180, 110, 80, -5 * n),
      (n) =>
        line(...point(180, 110, 80, 180 - 5 * n), ...point(180, 110, 80, -5 * n), B, 5) +
        dash(...point(180, 110, 68, 90 - 5 * n), ...point(180, 110, 68, -90 - 5 * n)) +
        arrow(25, 110, 180, 110, R, 3) +
        vec(180, 110, 93, -10 * n, T, 3) +
        box(166, 8, 28, 9, T) +
        left(17, 88, '入射光', R) +
        left(210, 16, '接收器', T),
      (n) => '镜面转过 5°，反射方向转过 10°。当前光线转向 ' + 10 * n + '°。',
      9,
      (n) => (n < 9 ? '反射光偏向右边，让镜面再陡一些。' : '反射光已经偏左，减小镜面倾角。'),
      '用虚线法线检查两边的角度。',
      '光要转过直角，镜面与入射光线应成 45°。',
      '镜面斜向右上 45°，入射角和反射角都是 45°。镜面转动时法线跟着转，反射方向的变化量是镜面转角的两倍。'
    )
  )

  work(
    'P17-2',
    '跨多条亮纹量间距',
    '先数间隔',
    '双缝干涉条纹中心均匀分布。把两支游标放在从左数第 2 和第 7 条亮纹中心，读出总间距。',
    [
      dial('左游标', 0, 16, 0, (n) => num(n * 0.5) + ' mm', T),
      dial('右游标', 0, 16, 16, (n) => num(n * 0.5) + ' mm', R),
    ],
    ([a, b]) => [
      [43 + 17 * a, 28],
      [43 + 17 * b, 136],
    ],
    ([a, b]) =>
      box(21, 42, 318, 80, '#16293d') +
      rep(9, (i) =>
        rep(7, (j) =>
          group(box(43 + 34 * i - (7 - j) * 1.7, 42, (7 - j) * 3.4, 80, '#8cebe5'), '', 0.12 + 0.07 * j)
        )
      ) +
      line(43 + 17 * a, 28, 43 + 17 * a, 123, T, 2) +
      line(43 + 17 * b, 41, 43 + 17 * b, 136, R, 2) +
      ticks(43, 152, 272, 8),
    ([a, b]) => '两游标读数差为 ' + sign((b - a) / 2) + ' mm。',
    [2, 12],
    ([a, b]) =>
      a % 2 || b % 2
        ? '有游标停在暗纹。先对准最亮的中心。'
        : '左侧第一条亮纹对准 0 mm，这个起点也要计入条纹序号。',
    '从第一条亮纹往后数，第二条亮纹与第一条相邻。',
    '第 2 条到第 7 条之间共有 5 个亮纹间隔。',
    '读数分别为 1.0 mm 和 6.0 mm，总长 5.0 mm。除以 5 个间隔，平均间距 1.0 mm。用它和双缝间距、屏距可求波长。'
  )

  work(
    'P20-1',
    '用直流的热效应匹配交流',
    '按整周期等热',
    '矩形交变电流通过 1 Ω 电阻。每周期的前 5 s 为 +1 A，后 3 s 为 −3 A。拖动直流参照线，使同一电阻在相同时间产生相同热量。',
    dial('参照直流', 0, 8, 2, (n) => num(n / 2) + ' A', T),
    (n) => [260, 105 - 11 * n],
    (n) =>
      grid(51, 17, 240, 154, 30, 22) +
      axisFrame('t / s', 'i / A', 51, 105) +
      path('M51 83H201V171H291', B, 3) +
      dash(51, 105 - 11 * n, 291, 105 - 11 * n, T) +
      rep(3, (i) => label(51 + 30 * [0, 5, 8][i], 122, [0, 5, 8][i], S)) +
      right(39, 83, '+1', B) +
      right(39, 171, '−3', B) +
      left(111, 17, '绿色虚线为直流参照', T),
    (n) => '同样经过 8 s，参照直流产生 ' + num(2 * n * n) + ' J 的热量。',
    4,
    (n) =>
      n < 4
        ? '热量偏小。负向的 3 A 同样产生热，不能把两段相减。'
        : '热量过多。最大电流只持续了 3 s，不能把它用满整周期。',
    '分两段用电流的平方乘电阻与时间。',
    '一个周期内发热为 1² × 5 + 3² × 3 = 32 J。用直流在 8 s 内匹配。',
    '8I² = 32，等效直流为 2 A。非正弦电流按热效应求有效值，峰值除以根号二不适用于这列矩形波。'
  )

  work(
    'P20-2',
    '调整匝数压低线损',
    '先求线路电流',
    '理想升压变压器的原线圈接 1 kV 交流电源，原线圈 100 匝。送端功率恒为 100 kW，线路总电阻 2 Ω，功率因数为 1。拖动副线圈末端，使线损降到 800 W。',
    dial('副线圈', 1, 8, 2, (n) => 100 * n + ' 匝'),
    (n) => [218, 29 + 17 * n],
    (n) =>
      box(111, 23, 96, 157, 'none', S, 8) +
      box(126, 37, 66, 128, 'none', S, 5) +
      plot(48, (t) => [116 + 13 * sin(360 * t), 73 + 34 * t], R, 3) +
      plot(160, (t) => [200 + 18 * cos(n * 360 * t), 29 + 17 * n * t], B, 3) +
      left(22, 77, '1 kV', R) +
      left(22, 105, '100 匝', R) +
      left(250, 29, '升压侧', B) +
      left(250, 61, n + ' kV', B) +
      left(250, 93, num(100 / n, 1) + ' A', B),
    (n) => '线路发热功率 ' + num(20000 / n ** 2, 1) + ' W。匝数按比例示意。',
    5,
    (n) =>
      n < 5 ? '线损仍过大。提高送端电压可降低输电电流。' : '已经低于 800 W，回退到恰好达到目标的电压。',
    '先用线损功率等于线路电流的平方乘电阻。',
    '目标电流为 20 A。用送端功率除以电流，求副线圈电压。',
    '送端电压须为 5 kV，副原线圈匝数比为 5，所以副线圈 500 匝。计算线损要用线上的电流。'
  )

  work(
    'P21-1',
    '截取第一次磁场能最大时刻',
    '追踪电磁振荡',
    '理想 LC 回路从电容器带电量最大、线圈电流为零开始自由振荡。沿电荷曲线移动，找出线圈磁场能第一次达到最大值的时刻。',
    dial('经过周期数', 0, 16, 6, (n) => n + ' / 16'),
    (n) => [50 + 16 * n, 80 - 42 * cos(22.5 * n)],
    (n) =>
      grid(50, 38, 256, 84, 64, 42) +
      axisFrame('t', 'q', 50, 80) +
      plot(64, (t) => [50 + 256 * t, 80 - 42 * cos(360 * t)], B, 2.5) +
      dash(50 + n * 16, 26, 50 + n * 16, 132, T) +
      label(306, 104, 'T') +
      box(50, 147, 256 * cos(22.5 * n) ** 2, 17, B) +
      box(50 + 256 * cos(22.5 * n) ** 2, 147, 256 * sin(22.5 * n) ** 2, 17, R) +
      left(50, 182, '电场能', B) +
      right(306, 182, '磁场能', R),
    (n) =>
      '电场能占 ' +
      num(100 * cos(22.5 * n) ** 2, 1) +
      '%，磁场能占 ' +
      num(100 * sin(22.5 * n) ** 2, 1) +
      '%。',
    4,
    (n) =>
      n === 12
        ? '此时磁场能也最大，但已是第二次。'
        : n < 4
          ? '电容器上还有净电荷，能量尚未全部转入磁场。'
          : '检查更早的电荷曲线过零时刻。',
    '理想回路总电磁能保持不变。',
    '电容器的电场能与电荷量的平方成正比。',
    '第一次 q = 0 在 T / 4，此时电流大小最大，能量全在线圈磁场中。下一次在 3T / 4，电流反向。'
  )

  work(
    'P21-2',
    '把雷达回波折成往返路程',
    '区分往返时间',
    '雷达发出脉冲后 60 μs 收到静止目标的回波，忽略处理延迟。电磁波每微秒传播 300 m。移动反射目标，让两段路程对应的总用时与记录一致。',
    dial('目标距离', 3, 18, 13, ' km'),
    (n) => [44 + 16 * n, 96],
    (n) =>
      line(44, 48, 44, 127, K, 4) +
      arrow(44, 59, 44 + 16 * n, 59, B, 2.8) +
      arrow(44 + 16 * n, 120, 44, 120, T, 2.8) +
      box(40 + 16 * n, 44, 8, 91, R) +
      left(18, 22, '雷达') +
      label(44 + 16 * n, 22, '目标', R) +
      ticks(44, 156, 288, 6, (i) => i * 3),
    (n) => '去程与回程各 ' + num((n * 10) / 3) + ' μs，共 ' + num((n * 20) / 3) + ' μs。横轴单位 km。',
    9,
    (n) =>
      n === 18
        ? '18 km 是去程加回程的距离，把路程平分给两个方向。'
        : n < 9
          ? '回波来得太早，目标应更远。'
          : '回波晚于 60 μs，目标要再靠近雷达。',
    '从发射到接收，波经过两段路。',
    '60 μs 中有一半用于去程。单程 30 μs。',
    '目标距雷达 300 × 30 = 9000 m，即 9 km。若有处理延迟，要先扣除，再对传播时间折半。'
  )

  work(
    'P22-1',
    '用标定线反查压力',
    '扣除零点偏置',
    '压力传感器线性标定时，0 kPa 输出 0.50 V，80 kPa 输出 2.10 V。把读数游标沿直线移到 1.50 V，再读出压力。',
    dial('压力', 0, 16, 15, (n) => 5 * n + ' kPa'),
    (n) => [48 + 15 * n, 149 - 7 * n],
    (n) =>
      grid(48, 37, 240, 112, 30, 14) +
      axisFrame('', 'U / V', 48, 149) +
      label(315, 131, 'p / kPa') +
      line(48, 149, 288, 37, B, 3) +
      dash(48, 79, 315, 79, R) +
      right(39, 79, '1.5', R) +
      right(39, 149, '0.5') +
      right(39, 37, '2.1') +
      dash(48 + 15 * n, 149 - 7 * n, 48 + 15 * n, 149, T) +
      rep(5, (i) => label(48 + 60 * i, 167, 20 * i)),
    (n) => '此时输出 ' + num(0.5 + 0.1 * n) + ' V，扣除零点后的净信号为 ' + num(0.1 * n) + ' V。',
    10,
    (n) =>
      n === 15
        ? '若按 1.50 V 直接除以斜率，会得到 75 kPa。看纵轴起点，零压力也有信号。'
        : '让蓝线上的圆环与橙色等电压线相交，再向下读横坐标。',
    '标定线的斜率要用输出变化量除以压力变化量。',
    '每 1 kPa 对应 0.020 V，待测压力产生的净电压是 1.00 V。',
    '压力为 (1.50 − 0.50) ÷ 0.020 = 50 kPa。这个线性关系只在已标定范围内有依据。'
  )

  work(
    'P22-2',
    '给光控开关设定阈值',
    '选择分压输出',
    '光敏电阻随天暗增大，与定值电阻串联接 6 V 电源。控制端跨接光敏电阻，不分流，电压达到 4 V 时开灯。调整定值电阻，使灯在光敏电阻增至 8 kΩ 时刚好开启。',
    dial('定值电阻', 1, 10, 7, ' kΩ'),
    (n) => [51 + n * 23, 176],
    (n) =>
      path('M52 80V30H176V141H52V90') +
      line(36, 80, 68, 80, K, 2) +
      line(43, 90, 61, 90, K, 3) +
      label(66, 66, '+', R, 15) +
      box(162, 43, 28, 32, W, B) +
      box(162, 94, 28, 32, W, T) +
      label(123, 56, n + ' kΩ', B) +
      label(119, 109, '8 kΩ', T) +
      label(25, 120, '6 V') +
      path('M176 85H268V141H176', S, 1.6) +
      dot(176, 85, 3) +
      dot(176, 141, 3) +
      meter(268, 112, 'V', T) +
      label(267, 52, n <= 4 ? '灯亮' : '灯灭', n <= 4 ? R : S, 16) +
      gauge(74, 176, 207, (n - 1) / 9, B),
    (n) =>
      '光敏电阻两端 ' +
      num(48 / (8 + n)) +
      ' V。' +
      (n === 4 ? '刚好达到阈值。' : n < 4 ? '超过阈值。' : '未达到阈值。'),
    4,
    (n) =>
      n < 4
        ? '电压已经高于 4 V，灯会亮得太早。增加串联的定值电阻。'
        : '下方的光敏电阻分得太少，试着减小上方的定值电阻。',
    '串联两电阻电压比等于电阻比。',
    '总电压为 6 V，光敏电阻分得 4 V，定值电阻分得 2 V。',
    '定值电阻为 8 × 2 ÷ 4 = 4 kΩ。天再暗些，光敏电阻增大，分得电压更高，灯保持开启。'
  )

  const moleculeU = (z) => (20 / z) ** 12 - 2 * (20 / z) ** 6
  const moleculePoint = (n) => [46 + 12 * (n - 17), 101 - 50 * moleculeU(n)]
  work(
    'P23-1',
    '在势能曲线上找平衡距离',
    '从势能判断作用力',
    '图示一对分子的势能随距离变化，取相距无穷远时势能为零。沿曲线移动，找出附近微小偏离会受到恢复作用的平衡位置。',
    dial('间距', 17, 40, 28, (n) => num(n / 20) + ' 倍参考长度'),
    moleculePoint,
    (n) =>
      axisFrame('r', '', 28, 101) +
      label(13, 21, 'U') +
      plot(160, (t) => moleculePoint(17 + 23 * t), B, 2.7) +
      dash(...moleculePoint(n), moleculePoint(n)[0], 176) +
      left(142, 23, '横向箭头示意分子受力', S) +
      dot(178, 59, 8, T) +
      dot(282, 59, 8, R) +
      (n === 20
        ? ''
        : arrow(178, 59, 178 + (n > 20 ? 33 : -33), 59, T, 3) +
          arrow(282, 59, 282 + (n > 20 ? -33 : 33), 59, R, 3)),
    (n) =>
      '按图中势能单位，U = ' +
      num(moleculeU(n), 3) +
      '。' +
      (n === 20 ? '合力为零。' : n < 20 ? '表现为斥力。' : '表现为引力。'),
    20,
    (n) =>
      n > 20
        ? '这里距离减小时势能会降低，两分子相吸。试着靠近势能谷底。'
        : '这里距离增大时势能会降低，两分子互斥。稍微拉开。',
    '稳定平衡时，向两边移动都会使势能升高。',
    '沿曲线找斜率为零的最低点。',
    '谷底左右两侧的作用都指向平衡距离。平衡时势能最低，选择无穷远为零后，这个最低值为负。'
  )

  work(
    'P23-2',
    '铺开油膜估算分子直径',
    '先量面积',
    '一滴 0.020 mL 溶液中纯油酸体积分数为 1/5000。为练习读图，把单分子油膜近似为菱形。每格 1 cm，拖动两支尺，量出两条完整对角线。',
    [dial('水平长度', 5, 12, 7, ' cm', B), dial('竖直长度', 3, 8, 5, ' cm', T)],
    ([u, v]) => [
      [78 + 20 * u, 98],
      [178, 18 + 20 * v],
    ],
    ([u, v]) =>
      grid(38, 18, 280, 160, 20, 20) +
      fade(path('M78 98L178 18L278 98L178 178Z', R, 2, R), 0.22) +
      path('M78 98L178 18L278 98L178 178Z', R, 2) +
      arrow(78, 98, 78 + 20 * u, 98, B, 3) +
      arrow(178, 18, 178, 18 + 20 * v, T, 3) +
      left(15, 16, '俯视图'),
    ([u, v]) =>
      '依当前两段长度，估算面积 ' + num((u * v) / 2) + ' cm²，油膜厚度约 ' + num(80 / (u * v), 3) + ' nm。',
    [10, 8],
    ([u, v]) =>
      u !== 10
        ? '从最左端量到最右端。留意格线根数比间隔数多一。'
        : '找出菱形上下两个顶点，再数两点间的完整格数。',
    '菱形面积等于两条对角线长度乘积的一半。',
    '只有纯油酸构成油膜。用 0.020 mL 除以 5000，得到纯油酸体积。',
    '面积 40 cm²，即 0.004 m²。纯油酸体积为 4 × 10⁻¹² m³，除以面积得约 1 nm。用单分子层厚度估算分子直径。'
  )

  const piston = (v, p, stop = false) => {
    const x = 46 + v * 39
    return (
      soft(46, 46, v * 39, 99, B) +
      path('M328 43H45V149H328', K, 3) +
      box(x - 4, 43, 8, 106, S) +
      line(x + 4, 95, 338, 95, K, 3) +
      rep(18, (i) =>
        dot(46 + (v * 39 * (((i * 7) % 18) + 0.5)) / 18, 58 + ((i * i * 13 + i * 11) % 79), 2.8, B)
      ) +
      (stop ? box(246, 43, 16, 14, R) + box(246, 135, 16, 14, R) + label(295, 122, '限位', R) : '') +
      left(17, 19, '气压 ' + num(p) + ' kPa', B) +
      ticks(46, 162, 273, 7, (i) => i + ' L')
    )
  }
  work(
    'P24-1',
    '压缩气体读表压',
    '还原绝对压强',
    '封闭气体初始体积 6 L，表压 50 kPa，外界大气压 100 kPa。缓慢等温压缩，拖动活塞，直到表压为 200 kPa。',
    dial('气体体积', 2, 6, 5, ' L'),
    (v) => [46 + 39 * v, 95],
    (v) => piston(v, 900 / v),
    (v) => '气体绝对压强 ' + num(900 / v) + ' kPa，表压 ' + num(900 / v - 100) + ' kPa。',
    3,
    (v) => (v > 3 ? '目标说的是表压，气体的实际压强要再加 100 kPa。' : '已经压得过多，适当向右移活塞。'),
    '温度和气体质量不变，绝对压强与体积之积恒定。',
    '初始绝对压强为 150 kPa，目标绝对压强为 300 kPa。',
    '绝对压强变为 2 倍，体积从 6 L 减至 3 L。若直接把两次表压代入，会错判为体积缩至四分之一。'
  )

  const warm = (v) => piston(Math.min(5, v / 100), Math.max(100, v / 5), true)
  lab(
    'P24-2',
    '找到活塞撞限位的温度',
    move(
      '从等压到等容',
      '一定量理想气体初温 300 K、体积 3 L。水平轻活塞无摩擦，外界压强恒为 100 kPa。慢慢加热，找出体积首次达到 5 L 限位的温度。',
      dial('气体温度', 6, 14, 8, (n) => 50 * n + ' K'),
      (n) => [120 + 26 * (n - 6), 21],
      (n) => warm(50 * n) + gauge(120, 21, 208, (n - 6) / 8, B),
      (n) => '体积 ' + num(Math.min(5, n / 2)) + ' L，压强 ' + Math.max(100, 10 * n) + ' kPa。',
      10,
      (n) => (n < 10 ? '尚未到限位，活塞还能向右移动。' : '活塞已经顶住了。退回到压强刚要开始升高的时候。'),
      '活塞能自由移动的阶段，气体压强由外界压强决定。',
      '等压时体积除以热力学温度不变。',
      'T = 300 × 5 ÷ 3 = 500 K。随后继续加热，活塞不再移动，转为等容升温。'
    ),
    pick(
      '检查下一段',
      '仍接着加热到 600 K。气体最终压强是多少？图中停在刚达到限位的一刻。',
      () => warm(500),
      ['100 kPa', '120 kPa', '200 kPa'],
      1,
      [
        '限位能提供额外作用，外界大气压不再独自决定内部压强。',
        '500 K 时开始等容，此后 p 与 T 成正比，终压 100 × 600 ÷ 500 = 120 kPa。',
        '从 300 K 到 500 K 体积一直在增大，不能把全过程当作等容。',
      ],
      ['以刚到限位的状态为第二段的起点。']
    )
  )

  work(
    'P24-3',
    '拉动双面液膜的滑杆',
    '数清两层表面',
    '矩形框内有肥皂膜，滑杆长 0.10 m，每一面的表面张力系数为 0.030 N/m。忽略重力和摩擦。拖动拉力，使滑杆恰好平衡。',
    dial('水平拉力', 0, 10, 3, ' mN'),
    (n) => [187 + 15 * n, 98],
    (n) =>
      soft(53, 36, 134, 123, B) +
      path('M281 36H53V159H281', S, 3) +
      box(182, 28, 10, 140, T) +
      arrow(187, 98, 187 + 15 * n, 98, B, 3.3) +
      arrow(181, 64, 136, 64, R, 2.7) +
      arrow(181, 132, 136, 132, R, 2.7) +
      label(115, 97, '前后两面', R) +
      label(118, 182, '滑杆长 0.10 m') +
      label(284, 79, '拉力', B),
    (n) => '向右拉力为 ' + n + ' mN。每一面向左拉滑杆 3 mN。',
    6,
    (n) =>
      n === 3
        ? '只算了朝向你的一面。肥皂膜还有背面。'
        : n < 6
          ? '向左的表面张力合力较大。'
          : '施加的拉力超过了两面的总作用。',
    '液膜总想收缩，滑杆同时接触两层液面。',
    '每面给滑杆的力等于张力系数乘滑杆长度。',
    'F = 2 × 0.030 × 0.10 N = 0.006 N，即 6 mN。若是单个自由表面，不能沿用因子 2。'
  )

  work(
    'P25-1',
    '给压缩过程画热流方向',
    '统一功和热的符号',
    '外界对气体做功 80 J，气体内能只增加 30 J。拖动热流箭头补足能量收支，规定吸热为正。',
    dial('气体吸热', -8, 8, 4, (n) => sign(10 * n) + ' J', R),
    (n) => [223 - 14 * n, 111],
    (n) =>
      row(136, 43, 87, 117, T) +
      arrow(24, 77, 136, 77, B, 3) +
      label(77, 50, '做功 80 J', B) +
      label(179, 70, '气体') +
      label(178, 145, '+30 J', T) +
      arrow(223, 111, 223 - 14 * n, 111, R, 3) +
      label(281, 82, '热流', R) +
      label(174, 183, '以气体为研究对象'),
    (n) =>
      '两项收支相加为 ' +
      sign(80 + 10 * n) +
      ' J，' +
      (n === 0 ? '无热交换。' : n > 0 ? '热量流入。' : '热量流出。'),
    -5,
    (n) =>
      n >= 0
        ? '仅外界做功就已超过内能增量。多余的能量必须流出。'
        : '放热方向找对了，再比较 80 J 与 30 J 的差。',
    '把流入系统的功和热都记为正。',
    'ΔU = W + Q。这里 W 为 +80 J，ΔU 为 +30 J。',
    'Q = 30 − 80 = −50 J。气体放热 50 J，同时内能增加 30 J。仅看内能是否增加不能判定吸热还是放热。'
  )

  work(
    'P25-2',
    '圈出热机一周的净功',
    '读取压强体积图',
    '气体沿矩形顺时针循环。低压 100 kPa，体积从 1 L 变到 3 L。拖动上边，使气体一周对外做净功 400 J。',
    dial('高压', 3, 8, 4, (n) => 50 * n + ' kPa'),
    (n) => [176, 178 - 18 * n],
    (n) =>
      grid(56, 34, 240, 144, 80, 18) +
      axisFrame('', 'p / kPa', 56, 178) +
      label(330, 163, 'V / L') +
      row(136, 178 - 18 * n, 160, 18 * (n - 2), B) +
      arrow(165, 178 - 18 * n, 232, 178 - 18 * n, B, 2.5) +
      arrow(234, 142, 171, 142, B, 2.5) +
      rep(4, (i) => label(56 + 80 * i, 190, i, S, 12)) +
      rep(4, (i) => right(45, 142 - 36 * i, 100 * (i + 1), S, 12)),
    (n) => '膨胀做功 ' + n * 100 + ' J，压缩阶段外界做功 200 J，净输出 ' + (n * 100 - 200) + ' J。',
    6,
    (n) =>
      n === 4
        ? '400 J 只是膨胀阶段对外做的功。压缩又要收回一部分。'
        : '闭合曲线的面积只取高低压之差。每 1 kPa·L 对应 1 J。',
    '等容段没有体积变化，边界功为零。',
    '净功 = (高压 − 低压) × (最大体积 − 最小体积)。',
    '高压 300 kPa，净功为 (300 − 100) × 2 = 400 J。一个循环后内能回到原值，净吸热量同样为 400 J。'
  )

  const levels = [-8, -5, -2, -1],
    levelY = (n) => 14 - 20 * levels[n]
  work(
    'P26-1',
    '画一支能级跃迁箭头',
    '用能差匹配谱线',
    '某原子有图示四个能级，单位为 eV。移动跃迁箭头的起点和终点，画出能发射 4 eV 光子的一次跃迁。只考虑能量条件。',
    [
      dial('初态', 0, 3, 1, (n) => num(levels[n]) + ' eV', B),
      dial('末态', 0, 3, 2, (n) => num(levels[n]) + ' eV', R),
    ],
    ([i, j]) => [
      [133, levelY(i)],
      [230, levelY(j)],
    ],
    ([i, j]) =>
      rep(4, (k) => line(73, levelY(k), 323, levelY(k), K, 1.7) + right(58, levelY(k), num(levels[k]))) +
      label(133, 14, '初态', B) +
      label(230, 14, '末态', R) +
      arrow(133, levelY(i), 230, levelY(j), R, 3) +
      dot(133, levelY(i), 4, B),
    ([i, j]) =>
      i === j
        ? '处于同一能级。'
        : (i > j ? '发射' : '吸收') + '光子的能量为 ' + Math.abs(levels[i] - levels[j]) + ' eV。',
    [3, 1],
    ([i, j]) =>
      i <= j
        ? '发射时原子的能量必须降低，箭头应从上指向下。'
        : '方向已正确，检查初、末能级的差值是否为 4 eV。',
    '纵坐标数值越大，能量越高。负数也这样比较。',
    '从初态能量减去 4 eV，所得数还要落在图中的某条能级线上。',
    '从 −1 eV 向 −5 eV 跃迁，原子少了 4 eV，光子恰好带走这部分能量。一次跃迁只对应一条谱线。'
  )

  work(
    'P26-2',
    '给光电子加反向电压',
    '截住最快电子',
    '入射光子能量 3.4 eV，金属逸出功 2.0 eV。忽略接触电势。拖动反向电压，让最快的光电子恰好耗尽初动能。',
    dial('反向电压大小', 0, 10, 3, (n) => num(n * 0.2) + ' V', R),
    (n) => [62 + 24 * n, 166],
    (n) =>
      box(39, 27, 11, 104, B) +
      box(303, 27, 11, 104, S) +
      label(45, 14, '+', B, 16) +
      label(308, 14, '−', R, 16) +
      label(106, 23, '发射极', B) +
      label(254, 23, '收集极', S) +
      box(77, 72, Math.max(0, 7 - n) * 27, 16, T) +
      line(77, 67, 77, 93, T, 2) +
      arrow(275, 116, 275 - 16 * n, 116, R, 3) +
      label(179, 55, '剩余动能示意', T) +
      gauge(62, 166, 240, n / 10, R),
    (n) =>
      n > 7 ? '最快电子也到不了收集极。' : '若到达收集极，最大剩余动能为 ' + num(1.4 - 0.2 * n) + ' eV。',
    7,
    (n) =>
      n < 7 ? '最快电子仍有剩余动能，可以再提高阻挡电压。' : '已经完全截止。找刚好截止所需的最小反向电压。',
    '单个光子先支付逸出功，剩余部分成为最大初动能。',
    '反向电场对电子做负功。电压每增加 1 V，电子需要多克服 1 eV。',
    '最大初动能为 1.4 eV，遏止电压大小为 1.4 V。提高同频光的强度，不会提高最快电子的初动能。'
  )

  work(
    'P26-3',
    '缩短电子的物质波波长',
    '用加速电压调动量',
    '初速为零的电子通过加速电压后做低速运动。开始为 100 V。沿电压刻度拖动，使德布罗意波长缩短到原来的一半。',
    dial('加速电压', 1, 9, 2, (n) => 100 * n + ' V'),
    (n) => [30 + 37.5 * (n - 1), 173],
    (n) =>
      plot(120, (t) => [30 + 300 * t, 52 + 23 * sin(720 * t)], S, 1.8) +
      plot(160, (t) => [30 + 300 * t, 120 + 23 * sin(720 * t * Math.sqrt(n))], B, 2.6) +
      left(15, 16, '原波形', S) +
      left(15, 90, '调整后', B) +
      gauge(30, 173, 300, (n - 1) / 8),
    (n) =>
      '同一长度内画出的周期数为原来的 ' +
      num(Math.sqrt(n), 3) +
      ' 倍，波长为原来的 ' +
      num(1 / Math.sqrt(n), 3) +
      ' 倍。',
    4,
    (n) =>
      n === 2
        ? '电压加倍使动能加倍，动量只增加到原来的根号二倍。'
        : n < 4
          ? '波长仍偏长，继续增大动量。'
          : '波长已经短于目标。退到下方刚好有四个周期的位置。',
    '物质波波长与动量成反比。',
    '低速下动能为动量平方除以两倍质量。动量加倍需要四倍的动能。',
    '电压调到 400 V。由 eU 等于动能，动量正比于电压的平方根，所以波长减半。'
  )

  work(
    'P27-1',
    '从衰变计数中扣掉本底',
    '追踪净计数率',
    '保持探测器位置和效率不变，测量同一放射源，本底稳定为每分钟 20 次。起初总计数率为每分钟 180 次。图示期望值，忽略随机涨落。把时间点移到放射源活度首次减为原来四分之一的时刻。',
    dial('经过时间', 0, 16, 5, (n) => n + ' h'),
    (n) => [49 + 16 * n, 153 - 104 * 2 ** (-n / 4)],
    (n) =>
      grid(49, 49, 256, 117, 32, 13) +
      axisFrame('', '总计数率 / (次·min⁻¹)', 49, 166) +
      label(334, 144, 't / h') +
      plot(90, (t) => [49 + 256 * t, 153 - 104 * 2 ** (-4 * t)], B, 2.6) +
      dash(49, 153, 302, 153, R) +
      label(266, 105, '本底', R) +
      line(266, 117, 266, 150, R, 1.3) +
      rep(4, (i) => right(39, 153 - 26 * i, 20 + 40 * i, S, 12)) +
      right(39, 49, '180', S, 12) +
      rep(5, (i) => label(49 + 64 * i, 183, i * 4, S, 12)),
    (n) =>
      '总计数率约 ' +
      num(20 + 160 * 2 ** (-n / 4), 1) +
      ' 次/分，净计数率约 ' +
      num(160 * 2 ** (-n / 4), 1) +
      ' 次/分。',
    8,
    (n) => (n < 8 ? '净计数率还大于初始值的四分之一。' : '先扣除 20 次/分。稳定的本底不随放射源一起衰减。'),
    '初始净计数率为 160 次/分。',
    '目标净计数率为 40 次/分，此时测到的总计数率应为 60 次/分。',
    '8 h 时满足要求。活度减为四分之一经历了两个半衰期，所以半衰期为 4 h。'
  )

  lab(
    'P27-2',
    '补齐核反应前后的粒子',
    move(
      '同时守恒两个数',
      '氘核与氚核聚变，产物为一个氦核和一个未知粒子 X。拖动 X 的质量数与电荷数，补齐反应。',
      [dial('X 的质量数', 0, 3, 2, '', B), dial('X 的电荷数', -1, 2, 1, (n) => sign(n), R)],
      ([a, z]) => [
        [238 + 29 * a, 44],
        [238 + 29 * (z + 1), 147],
      ],
      ([a, z]) =>
        label(133, 93, '²₁H + ³₁H → ⁴₂He +', K, 19) +
        label(278, 93, 'X', K, 26) +
        right(260, 80, a, B, 16) +
        right(260, 107, sign(z), R, 16) +
        gauge(238, 44, 87, a / 3, B) +
        gauge(238, 147, 87, (z + 1) / 3, R) +
        left(17, 44, '质量数', B) +
        left(17, 147, '电荷数', R),
      ([a, z]) =>
        '反应前质量数之和为 5，电荷数之和为 2。当前产物两项分别为 ' + (4 + a) + ' 和 ' + (2 + z) + '。',
      [1, 0],
      ([a, z]) =>
        a !== 1
          ? '先平衡上标。左边核子总数为 2 + 3，氦核已有 4 个。'
          : '上标平衡了。再看下标，两边的总电荷数要相等。',
      '质量数数核子，电荷数用元电荷为单位。',
      '氦核带走全部两个单位的正电荷。',
      'X 质量数为 1，电荷数为 0，是中子。质量数守恒不妨碍反应释放能量。'
    ),
    pick(
      '质量亏损',
      '同一聚变过程释放能量。比较反应前后各粒子的静质量之和，应有什么关系？',
      () => label(180, 78, '²₁H + ³₁H → ⁴₂He + ¹₀n', K, 21) + label(180, 132, '前后各有 5 个核子', T, 15),
      ['反应后更小', '相等', '反应后更大'],
      0,
      [
        '释放的能量来自静质量之和的减小。反应的质量数仍为 5。',
        '核子总数守恒，核子在不同结合状态下的体系静质量却会变化。',
        '若反应后静质量之和更大，通常需要外界为增加的静能提供能量。',
      ],
      ['释放能量等于静质量亏损乘以光速的平方。']
    )
  )

  work(
    'P28-1',
    '按发电曲线核定储能容量',
    '用面积算电量',
    '海岛救援站 8 小时内负载恒为 2 kW。发电功率前 4 小时为 5 kW，后 4 小时为 0。电池起初空，充电效率 80%，放电效率 100%，忽略功率限制，允许弃电。选出刚好不断电的最小可用容量。',
    dial('可用容量', 0, 12, 4, ' kW·h'),
    (n) => [59 + 20 * n, 175],
    (n) =>
      row(58, 29, 120, 60, T) +
      row(178, 89, 120, 40, R) +
      path('M58 29H178V129H298', T, 3) +
      line(58, 89, 298, 89, R, 2.6) +
      label(118, 54, '富余', T) +
      label(238, 109, '缺口', R) +
      right(47, 29, '5 kW', T) +
      right(47, 89, '2 kW', R) +
      rep(3, (i) => label(58 + 120 * i, 145, 4 * i + ' h')) +
      gauge(59, 175, 240, n / 12),
    (n) =>
      '第 4 小时末电池储能 ' +
      num(Math.min(n, 9.6)) +
      ' kW·h，最多支撑后半段 ' +
      num(Math.min(n, 9.6) / 2) +
      ' h。',
    8,
    (n) =>
      n < 8
        ? '后半段连续 4 小时没有发电。容量需要覆盖整个缺口。'
        : '已能覆盖缺口，还可以减小容量。多余的电允许弃用。',
    '先用功率乘以时间得到后半段需要的电能。',
    '再查前半段能否充够。富余 3 kW 持续 4 h，经充电后可存入 9.6 kW·h。',
    '后半段需 8 kW·h，前半段最多可存入 9.6 kW·h，所以可用容量取 8 kW·h 即可。额定功率不能替代分时电量。'
  )

  function fibre(n) {
    const span = 100 / Math.tan(rad(5 * n)),
      pts = [[40, 96]]
    let x = 40 + span / 2,
      y = 46
    while (x < 321) {
      pts.push([x, y])
      if (n >= 8) break
      x += span
      y = 192 - y
    }
    if (n < 8) {
      const [a, b] = pts[pts.length - 1]
      pts.push([321, b + (y > b ? 1 : -1) * (321 - a) * Math.tan(rad(5 * n))])
    }
    return (
      soft(40, 46, 281, 100, B) +
      line(40, 46, 321, 46, B, 2) +
      line(40, 146, 321, 146, B, 2) +
      dash(25, 96, 337, 96) +
      path('M' + pts.join('L'), R, 2.7) +
      vec(40, 96, 42, -5 * n, R, 2.5) +
      left(20, 19, '包层 n = 1.20', S) +
      right(335, 175, '纤芯 n = 1.50', B)
    )
  }
  work(
    'P29-1',
    '找光纤内可全反射的最大档',
    '追踪侧壁光路',
    '光在直光纤的轴截面内传播，纤芯折射率为 1.50，包层为 1.20。角度每档 5°。转动光线，找出在侧面仍满足全反射条件的最大轴向夹角档。图中未画透射光。',
    dial('光与轴线夹角', 1, 11, 4, (n) => 5 * n + '°', R),
    (n) => point(40, 96, 42, -5 * n),
    fibre,
    (n) => '光相对侧壁法线的入射角为 ' + (90 - 5 * n) + '°。' + (n < 8 ? '满足全反射条件。' : '存在透射光。'),
    7,
    (n) => (n < 7 ? '还能把轴向夹角增大一档。' : '入射角已小于临界角。减小与轴线的夹角。'),
    '侧壁法线垂直轴线。临界角满足 sin C = 1.20 / 1.50。',
    '临界角约 53.1°，侧壁入射角须大于这个值。',
    '35° 档对应侧壁入射角 55°，仍可全反射。40° 档只剩 50°，会漏光。实际光程长于沿轴量得的光纤长度。'
  )

  work(
    'P30-1',
    '给飞船上的两次事件对时',
    '选取固有时',
    '飞船相对空间站以 0.6c 匀速飞行。舱内同一只钟先后发出两个脉冲，空间站系测得两事件相隔 10 s。调飞船钟的走时，使两系读数相符。',
    dial('船钟走时', 5, 14, 10, ' s'),
    (n) => [47 + 19 * n, 137],
    (n) =>
      left(21, 19, '空间站系记录两次发射', B) +
      gauge(47, 51, 266, 10 / 14, B) +
      label(237, 71, '10 s', B) +
      left(21, 105, '舱内原地钟', T) +
      gauge(47, 137, 266, n / 14, T) +
      label(47 + n * 19, 161, n + ' s', T) +
      left(21, 184, '比较的是发射时刻，已扣除传播时延。', S),
    (n) => '按船钟的走时换算，空间站系的时间间隔为 ' + num(1.25 * n) + ' s。',
    8,
    (n) =>
      n >= 10
        ? '两个脉冲在飞船系的同一地点发出。原地钟的时间间隔较短。'
        : '固有时应等于空间站系的时间间隔乘以根号下 1 减速度比的平方。',
    '先指出哪一系中的两次发射发生在同一地点。',
    '相对速度为 0.6c，洛伦兹因子为 1.25。空间站系间隔 = 1.25 × 船钟间隔。',
    '船钟是原地钟，记录固有时 8 s。题目比较的是两次发射，不能把接收脉冲的传播延迟混进来。'
  )

  const collision = (n) =>
    rail(13, 140, 331) +
    line(330, 51, 330, 140, K, 4) +
    (n < 0
      ? mass(67, 140, '1 kg', B) +
        mass(159, 140, '2 kg', T) +
        arrow(67, 87, 128, 87, B, 3) +
        label(100, 65, '6 m/s', B)
      : mass(163 + 4 * n, 140, '3 kg', T, 68)) +
    spring(197 + 4 * Math.max(0, n), 124, 133 - 4 * Math.max(0, n), R, 7) +
    label(250, 84, '固定端弹簧', R) +
    (n < 0 ? label(173, 171, '碰撞时尚未接触弹簧', S) : gauge(55, 174, 250, n / 8, B))
  lab(
    'P31-1',
    '把碰撞与压簧拆成两段',
    pick(
      '给守恒律划边界',
      '光滑水平面上，1 kg 小车以 6 m/s 撞上静止的 2 kg 小车，粘在一起，再压缩墙上的轻弹簧。哪个过程可对两车直接用动量守恒？',
      () => collision(-1),
      ['碰撞前到最大压缩', '仅压缩弹簧的过程', '两车粘合的短暂碰撞'],
      2,
      [
        '压缩阶段，固定在墙上的弹簧会给两车外力冲量。把过程切在刚碰完处。',
        '压缩时两车整体会慢下来，说明车的总动量正在变化。',
        '碰撞时弹簧还没参与。两车水平总动量是 6 kg·m/s，粘合后总质量 3 kg，因此共同速度为 2 m/s。',
      ],
      ['给两车画个圈，检查各阶段谁能跨过边界给它们水平冲量。']
    ),
    move(
      '匹配最大压缩量',
      '两车粘合后总质量 3 kg，正以 2 m/s 接触轻弹簧。劲度系数 300 N/m。拖动下方刻度，找到两车刚好停下时的压缩量。',
      dial('压缩量', 0, 8, 2, (n) => 5 * n + ' cm'),
      (n) => [55 + (250 * n) / 8, 174],
      collision,
      (n) => '弹性势能 ' + num(0.375 * n * n, 3) + ' J，可用的碰后动能为 6 J。',
      4,
      (n) =>
        n > 4
          ? '所需弹性势能已经超过碰后动能。粘合时损失的能量不能再用于压簧。'
          : '弹簧只接收了一部分碰后动能，小车还在运动。',
      '从刚接触弹簧到最大压缩，车与弹簧的机械能守恒。',
      '令弹性势能 kx² / 2 等于碰后的动能 6 J。',
      '最大压缩量为 0.20 m。两车粘合时损失了 12 J 机械能，所以压簧只从 6 J 算起。'
    )
  )

  const boardFig = (t, l = 7) => {
    const a = 32 + 27 * (4 * t - (t * t) / 2),
      b = 32 + 13.5 * t * t
    return (
      rail(16, 139, 323) +
      row(b, 111, 27 * l, 27, T) +
      mass(a, 111, '块', B, 32) +
      dash(a, 46, a, 153, B) +
      dash(b, 54, b, 153, T) +
      arrow(b, 61, a, 61, R, 2.5) +
      label(180, 25, '蓝线跟块，绿线跟板左端') +
      ticks(32, 162, 270, 10)
    )
  }
  lab(
    'P31-2',
    '在共速前截出临界板长',
    move(
      '确定最后滑动时刻',
      '光滑地面上一块长板静止，滑块从板左端向右滑入，初速 4 m/s。滑动时，块的加速度向左，板的加速度向右，大小均为 1 m/s²。先设板足够长，拖动滑块到刚共速的位置。',
      dial('经过时间', 0, 8, 3, (n) => num(n / 4) + ' s'),
      (n) => [32 + 27 * (n - (n * n) / 32), 95],
      (n) => boardFig(n / 4),
      (n) => '块速 ' + num(4 - n / 4) + ' m/s，板速 ' + num(n / 4) + ' m/s。下方刻度单位为 m。',
      8,
      '块还比板快，板上滑过的相对距离仍在增加。',
      '两边的速度都在变。',
      '块速 4 − t 与板速 t 相等时停止相对滑动。',
      '2 s 刚共速。滑块对地向右 6 m，板左端向右 2 m，两者的距离在此刻达到最大值。'
    ),
    move(
      '量最短板长',
      '保留刚刚求出的共速位置。把板的右端缩到恰好接住滑块的临界长度，滑块视作质点。',
      dial('木板长度', 1, 8, 6, ' m', T),
      (n) => [86 + 27 * n, 124],
      (n) => boardFig(2, n),
      (n) => (n < 4 ? '这种长度会提前滑出，图示共速状态无法实现。' : '共速时板面还余 ' + (n - 4) + ' m。'),
      4,
      (n) =>
        n === 6
          ? '6 m 是块对地位移，左端也跟着往右走了。'
          : n < 4
            ? '滑块在共速前就会掉落，板需要更长。'
            : '仍有多余板面。继续缩短到右端与滑块位置重合。',
      '共速之前，相对滑动一直朝右。',
      '从滑块对地位移中减去板的对地位移。',
      '最短板长为 6 − 2 = 4 m。共速后两者无需摩擦力就能一起匀速前进，不再增加相对位移。'
    )
  )

  const roundExit = (n) => {
    const valid = n >= 5
    return (
      arc(133, 107, 60, 90, 270, K, 3) +
      rail(24, 167, 317) +
      dash(133, 47, 133, 167) +
      dot(133, 107, 3) +
      label(152, 105, 'O') +
      dot(133, 47, 5, B) +
      arrow(133, 47, 133 + 20 * n, 47, B, 3) +
      (valid
        ? plot(50, (t) => [133 + 24 * n * t, 47 + 120 * t * t], T, 2.6) + dot(133 + 24 * n, 167, 5, T)
        : label(243, 98, '不能贴轨到顶', R)) +
      label(152, 20, '顶端离轨') +
      label(67, 186, '地面') +
      label(226, 186, '半径 2.5 m', S)
    )
  }
  work(
    'P31-3',
    '让小球恰好贴轨到顶再平抛',
    '先验约束再算落点',
    '小球沿竖直光滑半圆轨道内侧上行，到最高点轨道终止。最低点与地面齐平，半径 2.5 m，g 取 10 m/s²。调最高点速率，恰好贴轨到顶并水平飞出。',
    dial('顶部速率', 1, 8, 3, ' m/s'),
    (n) => [133 + 20 * n, 47],
    roundExit,
    (n) => (n < 5 ? '假定顶点支持力将小于零。' : '从顶点平抛 1 s 后落地，水平射程 ' + n + ' m。'),
    5,
    (n) =>
      n < 5
        ? '若按这个速率到达顶点，轨道需要拉住球。单面轨道只能推，不能保证贴轨。'
        : '轨道仍须向下推球。题目要的是支持力刚好为零的临界速率。',
    '到顶前与飞出后用不同模型。最高点先查重力能否恰好提供向心力。',
    '临界条件为 v² = gr。飞出位置离地高 2r。',
    '临界顶速为 5 m/s。离轨后只受重力，从 5 m 高处平抛，1 s 后落地，水平射程 5 m。'
  )

  const exitAngle = (n) => (n === 7 ? (Math.asin(0.6) * 180) / pi : 5 * n)
  const crossField = (n) => {
    const a = exitAngle(n)
    return (
      field(51, 23, 75, 157) +
      arrow(12, 157, 51, 157, K, 2.5) +
      dot(51, 157, 3) +
      dash(51, 32, 51, 157) +
      dot(51, 32, 4) +
      label(31, 31, 'O') +
      arc(51, 32, 125, 90, 90 - a, B, 2.7) +
      line(51, 32, ...point(51, 32, 125, 90 - a), T, 1.8) +
      vec(...point(51, 32, 125, 90 - a), 39, -a, T, 2.7) +
      left(216, 57, '宽 3 cm', B) +
      left(216, 89, '半径 5 cm', T) +
      left(216, 121, '右侧无磁场', S)
    )
  }
  work(
    'P32-1',
    '在磁场边界切出速度方向',
    '先定位出射点',
    '正粒子水平向右进入宽 3 cm 的带状匀强磁场，磁场向纸内，轨道半径 5 cm。拖动圆弧到第一次到达右边界的位置，判断出射方向。',
    dial('转过角度', 1, 15, 4, (n) => (n === 7 ? '约 37°' : 5 * n + '°')),
    (n) => point(51, 32, 125, 90 - exitAngle(n)),
    crossField,
    (n) => '按试画圆弧，横向前进 ' + num(5 * sin(exitAngle(n)), 2) + ' cm，出射速度须沿切线。',
    7,
    (n) =>
      n < 7 ? '圆弧还在场内，没到达右边界。' : '假想圆弧越过了右边界，粒子已经离场。回退到首次接触右边界处。',
    '先从入射点向上作半径，圆心 O 在入射点正上方。',
    '转角 θ 满足 r sin θ = 3 cm，所以 sin θ = 3/5。',
    '由 3∶4∶5 三角形，偏角约 37°，出射速度向右上。离开磁场后若无其他力，沿该切线匀速前进。'
  )

  work(
    'P32-2',
    '让双棒间的磁通量停止变化',
    '求最终共同速度',
    '相同的两根导体棒跨在光滑平行导轨上组成闭合回路，每根质量 1 kg。匀强磁场向纸内，忽略自感。左棒初速向右 6 m/s，右棒静止，初距足够大不会相撞。拖动两棒速度，复原最终稳定状态。',
    [dial('左棒速度', 0, 6, 5, ' m/s', B), dial('右棒速度', 0, 6, 0, ' m/s', T)],
    ([i, j]) => [
      [67 + 18 * i, 74],
      [212 + 18 * j, 125],
    ],
    ([i, j]) =>
      field(21, 29, 315, 138) +
      line(21, 43, 336, 43, K, 2.5) +
      line(21, 153, 336, 153, K, 2.5) +
      box(62, 34, 10, 128, B) +
      box(207, 34, 10, 128, T) +
      arrow(67, 74, 67 + 18 * i, 74, B, 3) +
      arrow(212, 125, 212 + 18 * j, 125, T, 3) +
      label(178, 184, '图中棒距不按比例', S),
    ([i, j]) => '总动量 ' + (i + j) + ' kg·m/s，两棒速度差的大小 ' + Math.abs(i - j) + ' m/s。',
    [3, 3],
    ([i, j]) =>
      i + j !== 6
        ? '两根棒所受安培力等大反向，沿轨总动量应保持初值。'
        : '动量对了，但棒距还在变化，回路仍有感应电流。',
    '达到稳定后，线圈有效面积不再变化。',
    '两棒同速，同时保持总动量为 6 kg·m/s。',
    '最终共同速度为 3 m/s。动能从 18 J 降至 9 J，减少的 9 J 转为回路的焦耳热。'
  )

  const fallFit = (n) =>
    grid(45, 32, 240, 132, 48, 12) +
    axisFrame('', 'x / m', 45, 164) +
    label(318, 152, ['', 't / s', 't² / s²', 't³ / s³'][n], S, 12) +
    line(45, 152, 285, 32, T, 1.7) +
    rep(6, (i) => dot(45 + 240 * (i / 5) ** n, 152 - 120 * (i / 5) ** 2, 4, B)) +
    rep(6, (i) => label(45 + 48 * i, 182, num(i / 5), S, 12)) +
    rep(3, (i) => right(35, 152 - 60 * i, num(0.1 + i * 0.5), S, 12))
  lab(
    'P33-1',
    '把位移数据变成直线',
    move(
      '选择横轴',
      '物体从静止开始做匀加速直线运动，尺上初始读数 0.10 m。纵轴取尺上位置 x。切换横轴的时间幂次，使所有点落在首尾两点的连线上。',
      dial('横轴取', 1, 3, 1, (n) => ['', 't', 't²', 't³'][n]),
      null,
      fallFit,
      (n) => '横轴依次可选时间、时间平方和时间立方。当前取 ' + ['', 't', 't²', 't³'][n] + '。',
      2,
      (n) =>
        n === 1
          ? '图线向上弯。相等时间内位移越来越大，x 对 t 不呈直线。'
          : '现在中间的数据点在首尾连线上方，幂次取得太大。',
      '从静止出发，位移与时间的平方成正比。',
      '位置表达式为 x = x₀ + at² / 2。横轴应取 t²。',
      '横轴为时间平方时，截距是初始位置，斜率是加速度的一半。'
    ),
    pick(
      '再读斜率',
      '用图线两端点 (0, 0.10) 和 (1.00, 1.10) 算加速度，单位采用国际单位制。',
      () => fallFit(2),
      ['1.0 m/s²', '2.0 m/s²', '2.2 m/s²'],
      1,
      [
        '你算出了斜率。对照位置表达式，斜率只对应一半加速度。',
        '斜率为 (1.10 − 0.10) ÷ 1.00 = 1.00 m/s²，加速度为 2.00 m/s²。',
        '要扣掉尺上的初始读数，直线不能强行通过原点。',
      ],
      ['先写出包含初始位置的运动学方程。']
    )
  )

  work(
    'P33-2',
    '从倒数坐标读出电源参数',
    '重排电路方程',
    '把外电阻 R 对电流倒数 1/I 作图，理想测量点如图。拖动两端拟合直线，确定电动势和内阻。虚线下方是外推区域。',
    [dial('纵截距', -3, 1, 0, ' Ω', B), dial('横轴为 3 时', 5, 10, 6, ' Ω', T)],
    ([a, b]) => [
      [58, 138 - a * 11],
      [283, 138 - b * 11],
    ],
    ([a, b]) =>
      grid(58, 28, 225, 143, 37.5, 11) +
      axisFrame('', 'R / Ω', 58, 138) +
      soft(58, 138, 225, 33, R) +
      dash(58, 138, 283, 138, R) +
      label(303, 186, '(1/I) / A⁻¹') +
      line(58, 138 - 11 * a, 283, 138 - 11 * b, B, 2.5) +
      rep(5, (i) => dot(133 + 37.5 * i, 116 - 16.5 * i, 4, R)) +
      rep(4, (i) => label(58 + 75 * i, 154, i, S, 12)) +
      rep(6, (i) => right(45, 160 - 22 * i, 2 * i - 2, S, 12)),
    ([a, b]) => '直线斜率 ' + num((b - a) / 3) + ' V，纵截距 ' + sign(a) + ' Ω。',
    [-1, 8],
    ([a, b]) =>
      b - a !== 9
        ? '横轴为电流倒数。用横坐标 1 和 3 对应的两个点算斜率。'
        : '斜率正确，平移直线到覆盖红色数据点。注意截距可能为负。',
    '将 E = I(R + r) 两边同除以 I，再把 R 单独移到一侧。',
    'R = E × (1/I) − r。斜率为 E，纵截距为 −r。',
    '由 (1, 2) 和 (3, 8)，斜率为 3 V，纵截距为 −1 Ω。电动势 3 V，内阻 1 Ω。外推直线即可，无需短接电源。'
  )

  return (s) => {
    const task = labs[s?.id]
    return task ? { title: task.title, html: () => html(draft(s, task)) } : null
  }
})()
