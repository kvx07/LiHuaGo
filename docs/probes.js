'use strict'
// Conditional prompts run on the same model in a lesson and on an expedition.
// A probe is feedback for the learner. It never marks a four-question lesson complete.
function probeRecord(m, i, key) {
  const bit = 1 << i
  const r = (db.probes[m.id] ??= { tries: 0, seen: 0, weak: 0 })
  r.tries++
  r.seen |= bit
  r.day = today()
  const right = key === (i === 5 ? grounds[m.id] : changeTask(m, i)).key
  logStudy(route === 'errors' ? 'check' : 'probe', right, 1, m.id[0])
  if (right) r.weak &= ~bit
  else r.weak |= bit
  save()
}
function probeOptions(task, order) {
  return `<div class="forecast-options${task.options.every((o) => o.length <= 8) ? ' short' : ''}" role="group" aria-label="选择你的判断">${order.map((k, i) => `<button type="button" data-forecast="${k}"><span class="forecast-key">${'ABCDEF'[i]}</span><span>${esc(task.options[k])}</span><span class="forecast-state"></span></button>`).join('')}</div>`
}
function markForecast(container, task, k) {
  for (const el of container.querySelectorAll('[data-forecast]')) {
    const i = +el.dataset.forecast
    el.disabled = true
    if (i === task.key || i === k) {
      const right = i === task.key
      el.classList.add(right ? 'valid' : 'invalid')
      el.querySelector('.forecast-state').innerHTML = icon(right ? 'check' : 'x', 17)
      el.setAttribute(
        'aria-label',
        plainMath(task.options[i]) + (i === k ? '，你的选择' : '') + (right ? '，正确' : '，错误')
      )
    }
  }
  return `<div class="change-response ${task.key === k ? '' : 'revise'}" role="status">
      <strong>${task.key === k ? '判断正确' : '再看这一步'}</strong><p>${esc(task.explanation)}</p></div>`
}
function mountProbe(el, id) {
  const m = changes[id]
  if (!m || !el) return
  const history = new Map()
  const order = shuffle(m.options.map((_, j) => j))
  const total = m.cases?.length || 1
  const find = (s) => el.querySelector(s)
  function answer(i, k, fresh) {
    const task = changeTask(m, i)
    if (fresh) probeRecord(m, i, k)
    history.set(i, k)
    const area = find('.forecast-reveal')
    area.innerHTML = markForecast(el, task, k)
    if (m.kind === 'curve') {
      const canvas = document.createElement('div')
      area.append(canvas)
      mountCurve(canvas, m)
    } else if (history.size >= total) {
      area.innerHTML += `<details class="solution comparenotes"><summary>并排看 ${total} 种情况${icon('down', 15)}</summary>
        <ol>${m.cases.map((c) => `<li><span>${esc(c.prompt)}</span><strong>${esc(m.options[c.key])}</strong></li>`).join('')}</ol></details>`
    }
    if (total > 1) {
      const pip = el.querySelector(`[data-probe-page="${i}"]`)
      pip.innerHTML = icon(k === task.key ? 'check' : 'x', 15)
      pip.classList.add(k === task.key ? 'solved' : 'unsolved')
      pip.setAttribute('aria-label', `第 ${i + 1} 种情况，${k === task.key ? '正确' : '需复习'}`)
    }
    const next = m.cases?.findIndex((_, j) => !history.has(j))
    const again = next >= 0
    const actions = document.createElement('div')
    actions.className = 'probe-tools'
    actions.innerHTML =
      `<button type="button" class="text retry">${icon('repeat', 16)}再试一次</button>` +
      (again
        ? `<button type="button" class="btn advance">下一种情况${icon('arrow', 16)}</button>`
        : btn('再辨一道' + icon('right', 16), 'ground:' + id, 'btn extra-check'))
    area.append(actions)
    actions.querySelector('.retry').onclick = () => {
      history.delete(i)
      display(i, true)
    }
    if (again) actions.querySelector('.advance').onclick = () => display(next, true)
    if (fresh) {
      const lead = area.querySelector('.change-response')
      lead.tabIndex = -1
      lead.focus({ preventScroll: true })
      if (lead.getBoundingClientRect().bottom > innerHeight - 30) lead.scrollIntoView({ block: 'center' })
    }
  }
  function display(i, focus = false) {
    const task = changeTask(m, i)
    el.innerHTML = `<div class="foreword">${
      total > 1
        ? `<div class="probe-tabs" aria-label="切换情况">${m.cases
            .map((c, j) => {
              const attempted = history.has(j),
                ok = history.get(j) === c.key
              return `<button type="button" data-probe-page="${j}" aria-label="第 ${j + 1} 种情况${attempted ? (ok ? '，正确' : '，需复习') : ''}" aria-pressed="${i === j}" class="${attempted ? (ok ? 'solved' : 'unsolved') : ''}">${attempted ? icon(ok ? 'check' : 'x', 15) : j + 1}</button>`
            })
            .join('')}</div>`
        : ''
    }<p>${esc(task.setup)}</p></div>
      <h3 class="probe-prompt" tabindex="-1">${esc(task.prompt)}</h3>
      ${probeOptions(task, order)}<div class="forecast-reveal"></div>`
    for (const b of el.querySelectorAll('[data-probe-page]'))
      b.onclick = () => display(+b.dataset.probePage, true)
    for (const b of el.querySelectorAll('[data-forecast]'))
      b.onclick = () => answer(i, +b.dataset.forecast, true)
    if (history.has(i)) answer(i, history.get(i), false)
    if (focus) {
      find('.probe-prompt').focus({ preventScroll: true })
      if (el.getBoundingClientRect().top < 15) el.scrollIntoView({ block: 'start' })
    }
  }
  display(0)
}
// A single fixed scale per experiment. The discontinuity of static/sliding friction is
// rendered with open and closed endpoints. Quantum numbers and wave orders stay discrete.
function chartGrid(m) {
  const { t, l, o, p, pic, teal, gray, rust, ink, white } = plateKit
  const vals = m.points.map((x) => m.fn(x))
  const minY = Math.min(...vals, 0),
    maxY = Math.max(...vals, 0)
  const span = maxY - minY
  const factor = 10 ** Math.floor(Math.log10(span / 4))
  const chunk =
    ([1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((x) => x * factor >= span / 4 - 1e-12) || 10) * factor
  const bottom = Math.floor(minY / chunk + 1e-10),
    top = Math.ceil(maxY / chunk - 1e-10)
  const xVal = (x) => 50 + (290 * (x - m.min)) / (m.max - m.min)
  const yVal = (y) => 30 + (126 * (top - y / chunk)) / (top - bottom)
  const title = (name, unit) => name + (unit ? ' (' + unit + ')' : '')
  let base = t(10, 17, title(m.y, m.yu), ink, 13, 'start') + t(349, 197, title(m.x, m.xu), ink, 13, 'end')
  for (let n = bottom; n <= top; n++) {
    const y = yVal(n * chunk)
    base +=
      l(50, y, 340, y, n === 0 ? gray : '#dfeae6', n === 0 ? 1.35 : 1) +
      t(43, y + 4, changeFmt(n * chunk), gray, 12, 'end')
  }
  let ticks = m.discrete
    ? m.points
    : Array.from({ length: 5 }, (_, i) => m.points[Math.round((m.count * i) / 4)])
  if (ticks.length > 8) {
    const stride = Math.ceil((ticks.length - 1) / 5)
    ticks = ticks.filter((_, i) => i % stride === 0 || i === m.count)
  }
  for (const x of [...new Set(ticks)]) {
    const xx = xVal(x)
    base +=
      l(xx, 30, xx, 156, x === 0 ? gray : '#dfeae6', x === 0 ? 1.3 : 1) + t(xx, 178, changeFmt(x), gray, 12)
  }
  const point = (x) => xVal(x).toFixed(2) + ' ' + yVal(m.fn(x)).toFixed(2)
  if (m.discrete) {
    base += m.points.map((x) => o(xVal(x), yVal(m.fn(x)), 3.5, teal, white, 1)).join('')
  } else {
    // Interpolate the underlying law, not screen positions. Include exact endpoints, vertices,
    // phase boundaries and instrument marks even on a 320 px-wide phone.
    const count = Math.max(192, m.count)
    const list = [
      ...new Set(
        m.points.concat(Array.from({ length: count + 1 }, (_, i) => m.min + (i * (m.max - m.min)) / count))
      ),
    ].sort((a, b) => a - b)
    if (m.jumpAt != null) {
      const a = m.jumpAt,
        b = list.filter((x) => x > a)
      const limit = m.fn(a + 1e-8)
      base +=
        p(
          'M' +
            list
              .filter((x) => x <= a)
              .map(point)
              .join('L'),
          teal,
          2.4
        ) + p('M' + xVal(a) + ' ' + yVal(limit) + 'L' + b.map(point).join('L'), teal, 2.4)
      base += o(xVal(a), yVal(m.fn(a)), 3, teal, teal) + o(xVal(a), yVal(limit), 3, white, teal)
    } else base += p('M' + list.map(point).join('L'), teal, 2.4)
  }
  return (x) => {
    const a = xVal(x),
      b = yVal(m.fn(x))
    const focus =
      l(a, b, a, 156, rust, 1.1, '4 3') +
      l(50, b, a, b, rust, 1.1, '4 3') +
      o(xVal(m.from), yVal(m.fn(m.from)), 4.1, white, teal, 1.8) +
      o(a, b, 5.6, rust, white, 1.9)
    return pic(
      m.x +
        '与' +
        m.y +
        '的关系，' +
        m.x +
        changeFmt(x, m.xu) +
        '时，' +
        m.y +
        '为' +
        changeFmt(m.fn(x), m.yu),
      base + focus,
      205
    )
  }
}

const probeScenes = Object.create(null)
function mountCurve(root, m) {
  let pos = m.points.indexOf(m.to)
  const slider = (id, k, label) =>
    `<button type="button" data-knob="${id}" class="ico" aria-label="${label}">${icon(k, 18)}</button>`
  const alt = probeScenes[m.id]
  const graph = chartGrid(m)
  let inScene = !!alt
  let time = alt?.at ?? 1,
    request = null
  const valueX = (x) => changeFmt(x, m.xu)
  const valueY = (x) => changeFmt(m.fn(x), m.yu)
  const seekPoints = m.points.filter((x) => valueY(x) !== valueY(m.from) && valueY(x) !== valueY(m.to))
  root.className = 'probe-board'
  root.innerHTML = `<div class="probe-rows">${
    alt
      ? `<div class="segments">
      <button type="button" class="active" data-chart="scene" aria-pressed="true">${esc(alt.title || '示意图')}</button>
      <button type="button" data-chart="graph" aria-pressed="false">关系图</button></div>`
      : '<strong>拖动滑杆，验证关系</strong>'
  }
    <div class="chart-tools"><button type="button" class="text" data-knob="from">原条件</button>
    <button type="button" class="text" data-knob="to">新条件</button></div></div>
    <div class="probe-canvas"></div>
    <div class="caption-row"><span class="scene-note"></span>
    <button type="button" data-knob="play" class="text">${icon('play', 16)}演示</button></div>
    <div class="probe-values"><div><span>${esc(m.x)}</span><b></b></div><div><span>${esc(m.y)}</span><b></b></div></div>
    <div class="probe-slider">${slider('minus', 'minus', '调小' + m.x)}
        <input type="range" aria-label="${esc(m.x)}" min="0" step="1" max="${m.count}" value="${pos}">
        ${slider('plus', 'next', '调大' + m.x)}</div>
    <div class="seek-row"><span></span><button class="text" type="button" data-knob="target">换个目标${icon('repeat', 15)}</button></div>`
  const find = (s) => root.querySelector(s)
  const knob = (s) => find('[data-knob="' + s + '"]')
  const range = find('input')
  const canvas = find('.probe-canvas')
  const [xOut, yOut] = root.querySelectorAll('.probe-values b')
  let target = null
  function checkTarget(x) {
    const row = find('.seek-row')
    row.hidden = target === null
    if (target == null) return
    const ok = valueY(x) === valueY(target)
    row.querySelector('span').innerHTML =
      (ok ? icon('check', 18) + '已找到　' : '试着调到　') + esc(m.y) + ' <b>' + esc(valueY(target)) + '</b>'
    row.classList.toggle('found', ok)
    row.setAttribute('role', 'status')
  }
  function setTarget() {
    const options = seekPoints.filter(
      (x) => valueY(x) !== valueY(m.points[pos]) && (target == null || valueY(target) !== valueY(x))
    )
    if (!options.length) return
    // Prioritise readable reading targets so the inverse challenge rewards reasoning.
    const score = (x) => {
      const y = m.fn(x),
        simple = (n) => [1, 2, 4, 10, 20, 100].findIndex((i) => Math.abs(n * i - Math.round(n * i)) < 1e-8)
      const cost = (n) => (simple(n) < 0 ? 7 : simple(n))
      return 2 * cost(y) + cost(x) - (Math.abs(y) < 1e-9 ? 5 : 0)
    }
    const best = Math.min(...options.map(score))
    const easy = options.filter((x) => score(x) <= best + 1)
    target = easy[Math.floor(Math.random() * easy.length)]
    checkTarget(m.points[pos])
  }
  function redraw(x) {
    const markup = inScene ? alt.draw(x, time) : graph(x)
    canvas.innerHTML = markup && typeof pixelFigures !== 'undefined' ? pixelFigures.transform(markup) : markup
    find('.scene-note').textContent = inScene
      ? typeof alt.note === 'function'
        ? alt.note(x, time)
        : alt.note || ''
      : '空心点为原条件，实心橙点为当前值。'
  }
  function update() {
    const x = m.points[pos]
    range.value = pos
    range.setAttribute('aria-valuetext', valueX(x) + '，' + m.y + valueY(x))
    xOut.textContent = valueX(x)
    yOut.textContent = valueY(x)
    knob('plus').disabled = pos >= m.count
    knob('minus').disabled = pos === 0
    knob('from').setAttribute('aria-pressed', x === m.from)
    knob('to').setAttribute('aria-pressed', x === m.to)
    knob('play').hidden = !inScene || !alt?.duration
    redraw(x)
    checkTarget(x)
  }
  function stop() {
    if (request !== null) cancelAnimationFrame(request)
    request = null
    knob('play').innerHTML = icon('play', 15) + (time >= 1 ? '再演示' : '演示')
  }
  function change(i) {
    pos = Math.max(0, Math.min(i, m.count))
    if (inScene && alt.duration) {
      stop()
      time = alt.at ?? 1
    }
    update()
  }
  knob('play').onclick = () => {
    if (request !== null) {
      stop()
      return
    }
    if (time >= 1) time = 0
    const start = performance.now() - time * alt.duration
    knob('play').innerHTML = icon('pause', 15) + '暂停'
    let last = 0
    function frame(now) {
      if (!root.isConnected || document.hidden || !root.clientHeight) {
        stop()
        return
      }
      time = Math.max(0, Math.min((now - start) / alt.duration, 1))
      if (time === 1 || now - last >= 1000 / 30) {
        last = now
        redraw(m.points[pos])
      }
      if (time === 1) stop()
      else request = requestAnimationFrame(frame)
    }
    request = requestAnimationFrame(frame)
  }
  for (const tab of root.querySelectorAll('[data-chart]'))
    tab.onclick = () => {
      stop()
      inScene = tab.dataset.chart === 'scene'
      for (const b of root.querySelectorAll('[data-chart]')) {
        b.setAttribute('aria-pressed', b === tab)
        b.classList.toggle('active', b === tab)
      }
      update()
    }
  knob('from').onclick = () => change(m.points.indexOf(m.from))
  knob('to').onclick = () => change(m.points.indexOf(m.to))
  knob('minus').onclick = () => change(pos - 1)
  knob('plus').onclick = () => change(pos + 1)
  knob('target').onclick = setTarget
  knob('target').hidden = new Set(seekPoints.map(valueY)).size < 2
  range.oninput = () => change(+range.value)
  let pointer = null
  const locate = (e) => {
    const a = canvas.querySelector('svg').getBoundingClientRect()
    change(Math.round(((((e.clientX - a.left) * 360) / a.width - 50) * m.count) / 290))
  }
  canvas.onpointerdown = (e) => {
    if (inScene || e.button !== 0 || pointer !== null) return
    canvas.setPointerCapture(e.pointerId)
    pointer = e.pointerId
    locate(e)
  }
  canvas.onpointermove = (e) => {
    if (e.pointerId === pointer) locate(e)
  }
  canvas.onpointerup =
    canvas.onpointercancel =
    canvas.onlostpointercapture =
      () => {
        pointer = null
      }
  setTarget()
  update()
}
handlers.ground = (id) => {
  const task = grounds[id]
  pop(
    '再辨一道 · ' + bySkill[id].name,
    `<div id="extraGround"><p class="probe-prompt">${esc(task.prompt)}</p>
       ${probeOptions(task, shuffle([0, 1, 2]))}<div class="ground-result"></div></div>`
  )
  const el = $('extraGround')
  for (const b of el.querySelectorAll('[data-forecast]'))
    b.onclick = () => {
      const k = +b.dataset.forecast
      probeRecord(changes[id], 5, k)
      const result = el.querySelector('.ground-result')
      result.innerHTML =
        markForecast(el, task, k) +
        `<div class="actions">${k !== task.key ? btn(icon('repeat', 16) + '再试一次', 'ground:' + id, 'text') : ''}${btn('返回讲解', 'close', 'btn')}</div>`
      result.tabIndex = -1
      result.focus()
    }
}
