'use strict'
// Short decisions share evidence with the notebook, but never award credit for a
// numerical answer. Order and current choice survive a refresh on the same URL.
function decisionTask(s, method, pick) {
  if (method === 'peer') {
    const c = modelCoaches[s.id].check
    return { prompt: c.claim, options: ['成立', '不成立'], key: c.right ? 0 : 1, explanation: c.reason }
  }
  const d = modelDecisions[s.id]
  return {
    prompt: d.prompt,
    options: d.choices,
    key: 0,
    explanation: pick ? d.reasons[pick] + ' ' + d.reasons[0] : d.reasons[0],
  }
}
function markDecision(s, method, k) {
  const prev = evidence(s)?.[method]
  const ok = k === decisionTask(s, method).key
  insight(s)[method] = {
    day: today(),
    pick: method === 'peer' ? k === 0 : k,
    tries: (prev?.tries || 0) + 1,
    miss: (prev?.miss || 0) + Number(!ok),
    ...(method === 'decision' ? { lastMiss: ok ? prev?.lastMiss : k } : {}),
  }
  logStudy(route === 'errors' ? 'check' : 'decision', ok, 1, s.sub)
  save()
  return ok
}
function decisionErrors() {
  const rows = []
  for (const [id, entry] of Object.entries(db.insights)) {
    const s = bySkill[id]
    if (!s || s.sub !== ss() || !modelDecisions[id]) continue
    for (const method of ['decision', 'peer']) {
      const d = entry[method]
      if (!d || (method === 'peer' ? d.pick === modelCoaches[id].check.right : !d.pick)) continue
      const task = decisionTask(s, method)
      rows.push({
        key: id + '-' + method,
        day: d.day,
        s,
        code: s.code,
        title: s.name,
        kind: method === 'peer' ? '同伴快判' : '解题第一步',
        task,
        text: task.prompt,
        method,
      })
    }
  }
  return rows
}
function drillKey(key) {
  return key.length === 1 ? key + '~' + currentScope(key) : key
}
function validDrills(entries) {
  const option = (k) => Number.isInteger(k) && k >= 0 && k <= 2
  if (entries === undefined) return true
  return (
    entries &&
    typeof entries === 'object' &&
    !Array.isArray(entries) &&
    Object.entries(entries).every(([key, d]) => {
      const { ids, order, pos, pick, answers, when } = d || {}
      const [sub, scope] = key.split('~')
      const batch = key === sub + '~' + scope && validScope(sub, scope)
      return (
        Array.isArray(ids) &&
        ids.length > 0 &&
        ids.length <= 5 &&
        new Set(ids).size === ids.length &&
        ids.every(
          (id) =>
            typeof id === 'string' &&
            Object.hasOwn(modelDecisions, id) &&
            (key === id[0] || key === id || (batch && scopeContains(bySkill[id].code, sub, scope)))
        ) &&
        Array.isArray(order) &&
        order.length === 3 &&
        new Set(order).size === 3 &&
        order.every(option) &&
        Number.isInteger(pos) &&
        pos >= 0 &&
        pos <= ids.length &&
        Array.isArray(answers) &&
        answers.length === pos &&
        answers.every(option) &&
        (pick === undefined || (pos < ids.length && option(pick))) &&
        Number.isSafeInteger(when) &&
        when >= 0
      )
    })
  )
}
function firstIDs(sub) {
  const list = lessonPlan(sub)
  const high = list.map(({ s, direct, tier }, i) => {
    const past = evidence(s)?.decision
    // Do not make one recent slip monopolise a short mixed practice session.
    const score =
      (past?.pick ? 180 : !past ? 100 : Math.min(80, Math.max(0, today() - past.day) * 7)) +
      Number(direct) * 54 +
      Number(tier <= 4) * 27 -
      Math.min(i, 60) / 2
    return { s, score }
  })
  const ids = []
  const count = studyBudget() === 5 ? 3 : 5
  while (high.length && ids.length < count) {
    high.sort((a, b) => b.score - a.score)
    const chosen = high.shift().s
    ids.push(chosen.id)
    for (const candidate of high) if (candidate.s.ch === chosen.ch) candidate.score -= 40
  }
  return ids
}
function startDecisions(key) {
  const ids = key.length === 1 ? firstIDs(key) : [key]
  return { ids, pos: 0, answers: [], order: shuffle([0, 1, 2]), when: Date.now() }
}
function decisionRoute(id) {
  return 'exams/' + id[0] + '/first' + (id.length === 1 ? '' : '/' + id)
}
function firstSteps(which) {
  const sub = ss()
  if (which && (!Object.hasOwn(modelDecisions, which) || which[0] !== sub)) return jump('exams/' + sub, true)
  const target = which || sub
  const key = drillKey(target)
  if (!db.drills[key]) {
    db.drills[key] = startDecisions(target)
    save()
  }
  const d = db.drills[key]
  if (d.pos === d.ids.length) return decisionSummary(d, target)
  const s = bySkill[d.ids[d.pos]]
  const task = decisionTask(s, 'decision', d.pick)
  const solved = d.pick != null
  const back = which ? 'go:lesson/' + s.id : 'go:exams/' + sub
  const history = d.ids
    .map(
      (_, i) =>
        `<i class="${i === d.pos ? 'now' : i < d.pos ? (d.answers[i] === 0 ? 'ok' : 'miss') : ''}"></i>`
    )
    .join('')
  $('app').innerHTML = `<section class="first-set">
    <div class="decision-head">${btn(icon('back', 16) + (which ? '回到讲解' : '练习与真题'), back, 'text muted')}
    <span>解题第一步</span><span class="decision-counter">${d.pos + 1} / ${d.ids.length}</span></div>
    <div class="decision-track" aria-hidden="true">${history}</div>
    <article class="surface decision-question">
      <div class="decision-lesson">${pixelArt(s.code, 38)}
      <div><small>${subjects[sub]} · ${esc(s.ch.title)}</small><strong>先选思路，暂时不用算</strong></div>${questionKitButton()}</div>
      <h1 id="decisionPrompt" tabindex="-1">${esc(task.prompt)}</h1>
      ${probeOptions(task, d.order)}
      <div id="decisionAnswer" tabindex="-1"></div>
    </article></section>`
  const box = document.querySelector('.decision-question')
  const feedback = $('decisionAnswer')
  function show() {
    const task = decisionTask(s, 'decision', d.pick)
    const last = d.pos + 1 === d.ids.length
    feedback.innerHTML =
      markForecast(box, task, d.pick) +
      `<div class="actions">${action(last ? '看结果与下一题' : '下个情境', 'decisionNext:' + key)}
        ${btn('看原理图' + icon('down', 14), 'decisionDiagram', 'text', 'aria-expanded="false" aria-controls="decisionDiagram"')}</div>
        <section id="decisionDiagram" hidden><b>${esc(s.name)} · 同类情境示例</b>
        ${figureFrame(teachingVisual(s), '放大原理图')}<p>${esc(modelCoaches[s.id].first)}</p>
        ${btn('回看推导', 'go:lesson/' + s.id, 'text')}${handsButton(s)}</section>${which ? sessionCue(s) : ''}`
  }
  if (solved) show()
  else
    for (const button of box.querySelectorAll('[data-forecast]'))
      button.onclick = () => {
        if (d.pick != null || !box.isConnected) return
        d.pick = +button.dataset.forecast
        d.when = Date.now()
        const right = markDecision(s, 'decision', d.pick)
        show()
        harborSound.play(right ? 'good' : 'bad')
        feedback.focus({ preventScroll: true })
        if (feedback.getBoundingClientRect().bottom > innerHeight - 56)
          feedback.scrollIntoView({ block: 'center' })
      }
}
handlers.decisionDiagram = (el) => {
  const part = $('decisionDiagram')
  part.hidden = !part.hidden
  el.setAttribute('aria-expanded', String(!part.hidden))
  if (!part.hidden) part.scrollIntoView({ block: 'nearest' })
}
handlers.decisionNext = (key) => {
  const d = db.drills[key]
  if (!d || d.pick == null || d.pos === d.ids.length) return
  d.answers.push(d.pick)
  delete d.pick
  d.pos++
  d.when = Date.now()
  d.order = shuffle([0, 1, 2])
  save()
  render()
}
handlers.newDecision = (key) => {
  if (!['P', 'C'].includes(key) && !Object.hasOwn(modelDecisions, key)) return
  db.drills[drillKey(key)] = startDecisions(key)
  save()
  jump(decisionRoute(key))
}
// Follow the condition the student just considered. Never unlock a delayed
// transfer just because they recognised the method in a multiple-choice prompt.
function afterDecision(s, missedStart) {
  const [recover, apply, extend] = modelDecisions[s.id].launch
  const items = [...s.qs, s.transfer]
  const order = missedStart ? [recover, apply, extend] : [apply, extend, recover]
  const targets = [...new Set(order)].map((i) => items[i]).filter((q) => q && canTarget(s, q))
  const q = targets.find((q) => !won(q) || due(q)) || targets[0]
  const reason = missedStart
    ? '先补刚才漏掉的条件'
    : missed(q)
      ? '把上次卡住的步骤独立做完'
      : q.level === 4
        ? '隔一周，换个情境检验'
        : stat(q).help
          ? '这次试着不用提示'
          : targets[0] !== q && q.level > targets[0].level
            ? '条件变了，再独立判断一次'
            : '把刚选的思路用到完整题里'
  return { q, reason }
}
function decisionSummary(d, key) {
  const misses = d.answers.filter(Boolean)
  const ranked = d.ids.map((id, i) => {
    const s = bySkill[id]
    const { q, reason } = afterDecision(s, !!d.answers[i])
    const weight = Number(!!d.answers[i]) * 10 + Number(missed(q)) * 4 + Number(!won(q)) * 2 + Number(due(q))
    return { s, q, reason, weight }
  })
  const { s, q, reason } = ranked.sort((a, b) => b.weight - a.weight)[0]
  const follow = key.length > 1 && !misses.length && plannedFollowup(s)
  const offer = follow
    ? `<p>${esc(follow.note)}</p><div class="actions">${action(follow.label, follow.act)}${planLink()}</div>`
    : `<p>${esc(reason)}。</p>
      <div class="decision-recommend">${pixelArt(s.code, 40)}<div><small>${esc(s.name)} · 约 ${questionMinutes(q)} 分钟</small><b>${esc(modelDecisions[s.id].labels[q.level])}</b></div>
      ${action('独立解题', 'retry:' + q.key)}</div>`
  $('app').innerHTML = `<section class="first-set">
    <div class="decision-head">${btn(icon('back', 16) + '回到练习', 'go:exams/' + s.sub, 'text muted')}<span>解题第一步</span></div>
    <article class="surface decision-question">
      <h1>独立判断正确 ${d.ids.length - misses.length} / ${d.ids.length}</h1>
      ${offer}
      ${misses.length ? handsButton(s) : ''}
      ${d.ids
        .map(
          (
            id,
            i
          ) => `<details><summary>${icon(d.answers[i] ? 'repeat' : 'check', 16)}${esc(bySkill[id].name)}${icon('down', 15)}</summary><p>${esc(modelDecisions[id].prompt)}</p>
        <p><b>你的选择</b>　${esc(modelDecisions[id].choices[d.answers[i]])}</p>
        <p>${esc(decisionTask(bySkill[id], 'decision', d.answers[i]).explanation)}</p>
        ${btn('看本关讲解', 'go:lesson/' + id, 'text')}</details>`
        )
        .join('')}
      <div class="actions">${btn(key.length === 1 ? '再来一组' : '再练一次', 'newDecision:' + key, 'btn')}${misses.length ? btn('错题辨析', 'go:errors/checks/' + s.sub, 'text') : ''}</div>
    </article></section>`
}
