'use strict'
// An independent, short trip. First answers are immutable. Correcting a mistake lights a lamp
// without converting the first answer or granting a training star.
function trekScope(sub, scope) {
  if (validScope(sub, scope)) return { name: rangeName(sub, scope), skills: rangeSkills(sub, scope) }
  if (typeof scope !== 'string' || !/^book\d+$/.test(scope)) return null
  const index = Number(scope.slice(4)),
    name = books[sub]?.[index]?.[0]
  if (name) return { name, skills: skills.filter((s) => s.sub === sub && !s.custom && s.ch.i === index) }
  return null
}
const trekRight = (item) => item.answer === changeTask(changes[item.id], item.i).key
const trekLit = (item) => trekRight(item) || item.correction === grounds[item.id].key
const trekCount = (trip) => trip.items.filter(trekLit).length
function validTreks(trips) {
  if (trips === undefined) return true
  if (!trips || Array.isArray(trips) || typeof trips !== 'object') return false
  return Object.entries(trips).every(([sub, t]) => {
    if (
      !['P', 'C'].includes(sub) ||
      !t ||
      !Array.isArray(t.items) ||
      !Number.isSafeInteger(t.pos) ||
      t.pos < 0 ||
      t.pos > t.items.length ||
      !Number.isSafeInteger(t.times) ||
      t.times < 0 ||
      !Number.isSafeInteger(t.day)
    )
      return false
    const pool = trekScope(sub, t.scope)
    if (
      !pool ||
      t.items.length < 2 ||
      t.items.length > 5 ||
      new Set(t.items.map((q) => q?.id)).size !== t.items.length
    )
      return false
    return t.items.every((item, j) => {
      if (!item || !pool.skills.some((s) => s.id === item.id)) return false
      const m = changes[item.id]
      if (!Number.isSafeInteger(item.i) || item.i < 0 || item.i >= (m.cases?.length || 1)) return false
      const base = changeTask(m, item.i),
        proof = grounds[item.id]
      const fits = (task, k) => Number.isInteger(k) && k >= 0 && k < task.options.length
      if (typeof item.repair !== 'boolean' || !Number.isInteger(item.mistakes) || item.mistakes < 0)
        return false
      if (
        (item.answer !== undefined && !fits(base, item.answer)) ||
        (item.correction !== undefined && !fits(proof, item.correction))
      )
        return false
      if (
        item.repair
          ? item.answer === undefined || trekRight(item)
          : item.correction !== undefined || item.mistakes > 0
      )
        return false
      if ((j < t.pos && !trekLit(item)) || (j > t.pos && item.answer !== undefined)) return false
      const task = item.repair ? proof : base
      return (
        Array.isArray(item.order) &&
        item.order.length === task.options.length &&
        new Set(item.order).size === item.order.length &&
        item.order.every((k) => fits(task, k))
      )
    })
  })
}
function pickTrip(sub, scope) {
  const pool = trekScope(sub, scope),
    yesterday = db.treks[sub],
    now = today()
  if (!pool || pool.skills.length < 2) throw Error('挑战范围无效')
  const candidates = shuffle(pool.skills).map((s) => {
    const m = changes[s.id],
      past = db.probes[s.id]
    const indices = shuffle(Array.from({ length: m.cases?.length || 1 }, (_, i) => i))
    const priority = (i) => (past?.weak & (1 << i) ? 2 : past?.seen & (1 << i) ? 0 : 1)
    const i = indices.sort((a, b) => priority(b) - priority(a))[0]
    const recent = yesterday?.items.some((it) => it.id === s.id && it.i === i)
    const score =
      (priority(i) === 2
        ? 600
        : past?.weak
          ? 410
          : priority(i) === 1
            ? 190
            : Math.min(150, (now - past.day) * 30)) +
      (s.qs.some(missed) ? 80 : 0) +
      (diagnosisOpen(s) ? 55 : 0) +
      (scope === bySkill[s.id].code ? 105 : 0) +
      (recent ? -135 : 0) +
      examScore(s) +
      Math.random() * 45
    return { s, i, score }
  })
  const items = []
  const rating = (x) => x.score - 96 * items.filter((item) => bySkill[item.id].code === x.s.code).length
  while (candidates.length && items.length < 5) {
    candidates.sort((a, b) => rating(b) - rating(a))
    const { s, i } = candidates.shift()
    items.push({
      id: s.id,
      i,
      order: shuffle(changes[s.id].options.map((_, i) => i)),
      repair: false,
      mistakes: 0,
    })
  }
  // Introduce earlier books first, keeping the varied order within a book.
  return {
    scope,
    items: items.sort((a, b) => bySkill[a.id].ch.i - bySkill[b.id].ch.i),
    pos: 0,
    times: yesterday?.times || 0,
    day: now,
  }
}
function otherTrip(trip) {
  return (
    trip &&
    db.scope[ss()] &&
    trip.scope !== currentScope() &&
    trip.items.some((item) => !scopeContains(bySkill[item.id].code))
  )
}
function trekLabel() {
  const trip = db.treks[ss()]
  if (otherTrip(trip)) return '原范围 · ' + trekCount(trip) + ' / ' + trip.items.length + ' 关'
  if (!trip) return '判断条件 · ' + Math.min(rangeSkills().length, 5) + ' 关'
  return trip.pos === trip.items.length
    ? '已点亮 · 查看回顾'
    : '接着走 · ' + trekCount(trip) + ' / ' + trip.items.length
}
function tripQuestion(item) {
  return item.repair ? grounds[item.id] : changeTask(changes[item.id], item.i)
}
function trekSettings(useCurrent = false) {
  const sub = ss(),
    trip = db.treks[sub],
    previous = trip.scope
  const active = trip.items.some((i) => i.answer !== undefined) && trekCount(trip) < trip.items.length
  const scopes = [
    ...new Set([currentScope(), 'first', 'comp', 'main', previous, ...books[sub].map((_, i) => 'book' + i)]),
  ].filter((scope) => scope !== 'book0')
  const old = useCurrent ? currentScope() : previous === 'book0' ? 'first' : previous
  pop(
    '选择挑战范围',
    `<label class="field">这一次想练什么？<select id="trekPool">
       ${scopes
         .map((v) => {
           const p = trekScope(sub, v)
           return `<option value="${esc(v)}"${v === old ? ' selected' : ''}>${v === currentScope() ? '当前范围 · ' : v.startsWith('book') ? '分册 · ' : ''}${esc(p.name)}（${p.skills.length} 个考点）</option>`
         })
         .join('')}</select></label>
       <p id="trekPreview" role="status"></p>
       ${active ? '<p class="trip-alert">换组会结束当前挑战，已提交的判断记录会保留。</p>' : ''}
       <div class="actions">${btn('返回', 'close', 'btn')}${btn('开始新一组' + icon('arrow', 16), 'newTrip', 'btn primary')}</div>`
  )
  const select = $('trekPool')
  select.onchange = () => {
    const { skills } = trekScope(sub, select.value)
    const n = skills.filter((s) => db.probes[s.id]?.weak).length
    $('trekPreview').textContent =
      `本组 ${Math.min(skills.length, 5)} 关。` +
      (n ? `优先抽取 ${n} 个待复习考点中的变式。` : '优先选还没做过的变式。') +
      '这项选择只影响灯塔挑战。'
  }
  select.onchange()
}
handlers.trekSettings = () => trekSettings()
handlers.tripCurrent = () => trekSettings(true)
handlers.newTrip = () => {
  const sub = ss()
  const scope =
    $('modal').open && $('trekPool') ? $('trekPool').value : db.treks[sub]?.scope || currentScope()
  db.treks[sub] = pickTrip(sub, scope)
  save()
  render()
}
handlers.trekReview = (n) => {
  const item = db.treks[ss()].items[+n]
  if (!item || item.answer === undefined) return
  const s = bySkill[item.id],
    m = changes[item.id]
  const review = (task, k) => `<div class="walk-record">${task.setup ? `<p>${esc(task.setup)}</p>` : ''}
        <strong>${esc(task.prompt)}</strong>
        <p class="trip-mark ${k === task.key ? 'correct' : ''}">${icon(k === task.key ? 'check' : 'x', 17)}你选了「${esc(task.options[k])}」</p>
        ${k !== task.key ? '<p class="trip-mark correct">' + icon('check', 17) + esc(task.options[task.key]) + '</p>' : ''}
        <p>${esc(task.explanation)}</p></div>`
  pop(
    s.name,
    review(changeTask(m, item.i), item.answer) +
      (item.correction !== undefined ? review(grounds[item.id], item.correction) : '') +
      (m.kind === 'curve' ? '<div id="walkCurve"></div>' : '') +
      `<div class="actions">${btn('知识讲解' + icon('book', 16), 'go:lesson/' + item.id, 'text')}${journalButton(item.id)}${btn('返回挑战', 'close')}</div>`
  )
  if ($('walkCurve')) mountCurve($('walkCurve'), m)
}

function trekResult(trip) {
  const first = trip.items.filter(trekRight).length,
    n = trip.items.length
  const weak = trip.items
    .filter((it) => !trekRight(it))
    .map((it) => bySkill[it.id])
    .sort(byFocus)
  const goal =
    weak[0] ||
    trip.items
      .map((it) => bySkill[it.id])
      .sort(byFocus)
      .find((s) => !complete(s)) ||
    bySkill[trip.items[0].id]
  return `<div class="walk-recap">
       <h2 id="taskStem" tabindex="-1">灯塔已点亮</h2>
       <p>首次答对 <strong>${first} / ${n}</strong> 关。${weak.length ? `${weak.length} 关经过纠偏。建议再练「${esc(goal.name)}」。` : '这组判断全部通过。可以进入四阶训练，试试独立列式。'}</p>
       <div class="trek-list">${trip.items
         .map((item, i) => {
           const s = bySkill[item.id],
             ok = trekRight(item)
           return btn(
             pixelArt(s.code, 28) +
               `<b>${esc(s.name)}</b><span class="${ok ? '' : 'repaired'}">${ok ? '一次答对' : '已纠偏'}</span>${icon('right', 15)}`,
             'trekReview:' + i,
             'walk-row'
           )
         })
         .join('')}</div>
       <div class="actions">${action(weak.length ? '去补练' : '进入四阶训练', 'learn:' + goal.id)}${btn('再挑战一组', 'newTrip', 'btn')}</div></div>`
}
pages.expedition = () => {
  const sub = ss(),
    scope = currentScope()
  let trip = db.treks[sub]
  if (!trip || !validTreks({ [sub]: trip })) {
    trip = db.treks[sub] = pickTrip(sub, scope)
    save()
  }
  const items = trip.items,
    n = items.length,
    area = trekScope(sub, trip.scope)
  $('app').innerHTML = `<div class="walk-head">
       <h1>${pixelArt('beacon', 35)}灯塔挑战</h1>
       ${btn(esc(area.name) + icon('down', 16), 'trekSettings', 'text choose-trek', 'aria-label="挑战范围，' + esc(area.name) + '"')}
       ${btn(icon('back', 16) + '学习台', 'go:home', 'text muted walk-back')}</div>
       ${otherTrip(trip) ? '<div class="trip-note">这组挑战沿用之前的范围。可以继续，也可以按新的学习进度另开一组。' + btn('按当前范围选题' + icon('right', 15), 'tripCurrent', 'text') + '</div>' : ''}
       <div class="trek-layout">
        <div class="walk-panel surface">
          <div class="trail-scene"><canvas aria-hidden="true" id="walkView"></canvas>${islandMotion.control()}</div>
          <div class="trip-state" id="walkScore"></div>
          <div class="trail-foot" id="walkFoot"></div>
        </div>
        <section class="surface next-station" id="walkTask"></section>
       </div>`
  const taskArea = $('walkTask')
  const move = lightWalk($('walkView'), n, trekCount(trip), sub === 'C')
  function progress() {
    const count = trekCount(trip)
    move(count)
    $('walkScore').innerHTML = `<div class="walk-status" role="status">已点亮 <b>${count} / ${n}</b></div>
        <div class="trip-pips" role="group" aria-label="查看已经作答的关卡">
          ${items
            .map((it, j) => {
              const state = trekLit(it) ? (trekRight(it) ? 'lit' : 'fixed') : j === trip.pos ? 'on' : ''
              return btn(
                state === 'lit' ? icon('check', 16) : state === 'fixed' ? icon('repeat', 16) : j + 1,
                'trekReview:' + j,
                'step-light ' + state,
                `aria-label="第 ${j + 1} 关，${trekLit(it) ? (trekRight(it) ? '首次答对' : '纠偏通过') : j === trip.pos ? '正在挑战' : '未到达'}"${it.answer === undefined ? ' disabled' : ''}`
              )
            })
            .join('')}
        </div>`
    $('walkFoot').innerHTML =
      count === n
        ? `${pixelArt('badge', 23)}<span>已完成 ${trip.times} 次${subjects[sub]}灯塔挑战</span>`
        : `${icon('bulb', 18)}<span>每关判断一次。答错就换道题，找对依据再出发。</span>`
  }
  function station(aim = false) {
    progress()
    const j = trip.pos,
      item = items[j]
    if (!item) taskArea.innerHTML = trekResult(trip)
    else {
      const task = tripQuestion(item)
      const picked = item.repair ? item.correction : item.answer
      taskArea.innerHTML = `<div class="trail-caption">
          <span>第 ${j + 1} 关 <i></i> ${item.repair ? '辨别依据' : task.setup ? '条件判断' : '模型判断'}</span>
          ${item.repair ? btn('回看原题', 'trekReview:' + j, 'text muted') : `<small>${subjects[sub]}</small>`}</div>
          ${task.setup ? `<p class="walk-given">${esc(task.setup)}</p>` : ''}
          <h2 id="taskStem" tabindex="-1">${esc(task.prompt)}</h2>
          ${probeOptions(task, item.order)}
          <div id="trailAnswer"></div>`
      const feedback = (k, fresh) => {
        const ok = task.key === k
        const label = ok ? (j === n - 1 ? '查看回顾' : '下一关') : item.repair ? '重新判断' : '换题纠偏'
        const reply = $('trailAnswer')
        reply.innerHTML =
          markForecast(taskArea, task, k) +
          `<div class="actions">
             ${btn(icon(changes[item.id].fn ? 'graph' : 'eye', 17) + (changes[item.id].fn ? '图中验证' : '回看题意'), 'trekReview:' + j, 'text')}
             <div class="spacer"></div><button type="button" class="btn primary" id="walkAdvance">${label}${icon('arrow', 17)}</button></div>`
        $('walkAdvance').onclick = () => {
          if (ok) trip.pos++
          else {
            item.repair = true
            delete item.correction
            item.order = shuffle([0, 1, 2])
          }
          save()
          station(true)
        }
        if (fresh) {
          reply.tabIndex = -1
          reply.focus({ preventScroll: true })
          if (reply.getBoundingClientRect().bottom > innerHeight - 12) reply.scrollIntoView({ block: 'end' })
        }
      }
      if (picked !== undefined) feedback(picked, false)
      else
        for (const b of taskArea.querySelectorAll('[data-forecast]')) {
          b.onclick = () => {
            if (!b.isConnected || b.disabled) return
            const k = Number(b.dataset.forecast)
            if (item.repair) {
              item.correction = k
              if (k !== task.key) item.mistakes++
            } else item.answer = k
            trip.day = today()
            trip.when = Date.now()
            if (trekCount(trip) === n) trip.times++
            probeRecord(changes[item.id], item.repair ? 5 : item.i, k)
            progress()
            feedback(k, true)
          }
        }
    }
    if (aim) {
      $('taskStem').focus({ preventScroll: true })
      const box = $('walkScore').getBoundingClientRect()
      if (
        box.top < 10 ||
        taskArea.getBoundingClientRect().top < 8 ||
        ($('walkView').getBoundingClientRect().top < 0 && matchMedia('(max-width:760px)').matches)
      ) {
        const target = matchMedia('(max-width:760px)').matches
          ? innerHeight >= 655 || !item
            ? $('walkView')
            : $('walkScore')
          : taskArea
        target.scrollIntoView({ block: 'start' })
      }
    }
  }
  station()
}
document.addEventListener('keydown', (e) => {
  if (
    route !== 'expedition' ||
    $('modal').open ||
    e.isComposing ||
    e.metaKey ||
    e.ctrlKey ||
    e.altKey ||
    e.repeat ||
    e.target.closest('input,textarea,select,summary,a')
  )
    return
  const k = e.key.toUpperCase()
  if (/^[1-4A-D]$/.test(k)) {
    const i = 'ABCD'.includes(k) ? 'ABCD'.indexOf(k) : Number(k) - 1
    const button = $('walkTask')?.querySelectorAll('[data-forecast]')[i]
    if (button && !button.disabled) {
      e.preventDefault()
      button.click()
    }
  } else if (e.key === 'Enter' && !e.target.closest('button') && $('walkAdvance')) {
    e.preventDefault()
    $('walkAdvance').click()
  }
})
