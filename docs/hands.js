'use strict'
// Collect a separate observation about a drawing or manipulation. An operation
// can help a learner, but cannot earn credit for an independent paper answer.
function handsModule(s) {
  if (!s || s.custom) return null
  if (s.sub === 'P' && typeof physicsHands === 'function') return physicsHands(s)
  if (s.sub === 'C' && typeof chemistryHands === 'function') return chemistryHands(s)
  return null
}
function handsState(s) {
  return (db.hands[s.id] ??= { data: {} }).data
}
function handsComplete(s) {
  const a = db.hands[s.id]?.last
  return !!(a?.ok && a.finished !== false && a.day === today())
}
// A handout opened from a question is part of that question. Only give a
// standalone activity its own place on the desk after an explicit change.
function handsTouched(s) {
  if (['quest', 'run', 'item', 'sheet'].includes(route) || flowOrigin()) return
  handsState(s)
  db.hands[s.id].touched = Date.now()
}
function validCursorTime(t) {
  return t === undefined || (Number.isSafeInteger(t) && t >= 0)
}
function handsRecord(s, ok, step, finished = ok) {
  if (typeof ok !== 'boolean' || typeof step !== 'string' || !step.trim()) return
  handsState(s)
  const e = db.hands[s.id]
  e.last = {
    ok,
    finished: !!(ok && finished),
    step: step.slice(0, 80),
    day: today(),
    count: (e.last?.count || 0) + 1,
    miss: (e.last?.miss || 0) + Number(!ok),
  }
  if (e.last.finished) delete e.touched
  else handsTouched(s)
  logStudy('hands', ok, 1, s.sub)
  save()
}
function validHands(table) {
  const plain = (x) => x !== null && typeof x === 'object' && !Array.isArray(x)
  function safe(x, depth = 0) {
    if (depth > 8) return false
    if (x === null || typeof x === 'boolean' || Number.isFinite(x)) return true
    if (typeof x === 'string') return x.length <= 256 && !/[<>]/.test(x)
    if (Array.isArray(x)) return x.length <= 100 && x.every((e) => safe(e, depth + 1))
    return (
      plain(x) &&
      Object.entries(x).every(
        ([k, v]) =>
          !['__proto__', 'constructor', 'prototype'].includes(k) &&
          /^[\w\u4e00-\u9fa5:+.-]{1,64}$/u.test(k) &&
          safe(v, depth + 1)
      )
    )
  }
  const n = (x) => Number.isSafeInteger(x) && x >= 0 && x < 1e8
  return (
    table === undefined ||
    (plain(table) &&
      Object.entries(table).every(([key, entry]) => {
        const { data, last } = entry || {}
        return (
          Object.hasOwn(modelDecisions, key) &&
          validCursorTime(entry?.touched) &&
          plain(data) &&
          safe(data) &&
          (!last ||
            (plain(last) &&
              n(last.day) &&
              n(last.count) &&
              n(last.miss) &&
              last.miss <= last.count &&
              typeof last.ok === 'boolean' &&
              (last.finished === undefined ||
                last.finished === false ||
                (last.finished === true && last.ok)) &&
              typeof last.step === 'string' &&
              last.step.length <= 80))
        )
      }))
  )
}
function handsButton(s) {
  const mod = handsModule(s)
  return mod ? btn(icon('compass', 16) + esc(mod.title), 'hands:' + s.id, 'text hand-button') : ''
}
function repaintHands(s) {
  const lab = $('handsLab')
  if (!lab || lab.dataset.id !== s.id) return
  const mod = handsModule(s)
  if (!mod) return
  const restore = document.activeElement?.dataset?.act
  const cue = handsComplete(s) ? sessionCue(s) : ''
  const completed = !!cue && !lab.querySelector('.session-cue') && !!lab.childElementCount
  lab.innerHTML = mod.html() + cue
  islandMath.typeset(lab)
  if (completed) lab.querySelector('.session-cue').scrollIntoView({ block: 'nearest' })
  if (restore)
    Array.from(lab.querySelectorAll('[data-act]'))
      .find((b) => b.dataset.act === restore)
      ?.focus({ preventScroll: true })
  save()
}
handlers.hands = (id) => {
  const s = bySkill[id],
    mod = handsModule(s)
  if (!mod) return
  const ctx = kitContext()
  if (ctx?.s === s) markAid(ctx, '已打开动手推演')
  pop(mod.title, `<div id="handsLab" data-id="${esc(id)}"></div>`)
  $('modal').classList.add('hands-panel')
  repaintHands(s)
  const tracked =
    route === 'home' ||
    (studyBudget() &&
      ((route === 'quest' && ['shown', 'correct'].includes(flowRow()?.result)) ||
        (route === 'exams' && args[1] === 'first')))
  if (tracked) {
    const token = viewToken,
      start = JSON.stringify(db.hands[id])
    $('modal').addEventListener(
      'close',
      () => {
        if (token === viewToken && !$('modal').open && JSON.stringify(db.hands[id]) !== start) render(false)
      },
      { once: true }
    )
  }
}
function validScratch(entries) {
  const map = (x) => !!x && typeof x === 'object' && !Array.isArray(x)
  return (
    entries === undefined ||
    (map(entries) &&
      Object.entries(entries).every(
        ([id, v]) =>
          Object.hasOwn(modelDecisions, id) &&
          map(v) &&
          (v.reading === undefined
            ? v.touched === undefined
            : typeof v.reading === 'string' &&
              v.touched !== undefined &&
              !!v[{ insight: 'step', worked: 'working', recall: 'recallWrite' }[v.reading]]) &&
          Object.entries(v).every(([k, x]) => {
            if (k === 'touched') return validCursorTime(x)
            if (k === 'reading') return ['insight', 'worked', 'recall'].includes(x)
            if (k === 'step') return Number.isInteger(x) && x > 0 && x <= notes[id].steps.length
            if (k === 'view') return Number.isInteger(x) && x >= 0 && x < fieldFigures[id].views.length
            return ['working', 'recallWrite'].includes(k) && typeof x === 'string' && x.length <= 1200
          })
      ))
  )
}
function readDraft(s, k, x) {
  const data = (db.scratch[s.id] ??= {})
  if (x) data[k] = x
  else delete data[k]
  if (k !== 'view') {
    const reading = { working: 'worked', recallWrite: 'recall', step: 'insight' }[k]
    if (x && !flowOrigin()) {
      data.reading = reading
      data.touched = Date.now()
    } else if (!x && data.reading === reading) {
      delete data.reading
      delete data.touched
    }
  }
  if (!Object.keys(data).length) delete db.scratch[s.id]
  save()
}
function lessonScratch(s) {
  for (const [selector, part] of [
    ['#worked .solution', 'worked'],
    ['#check', 'recall'],
  ]) {
    const node = document.querySelector(selector)
    node?.addEventListener('toggle', () => {
      const state = db.scratch[s.id]
      if (node.isConnected && node.open && state?.reading === part) {
        delete state.reading
        delete state.touched
        save()
      }
    })
  }
  for (const id of ['working', 'recallWrite']) {
    const el = $(id)
    if (!el) continue
    el.maxLength = id === 'working' ? 600 : 1200
    el.value = db.scratch[s.id]?.[id] || ''
    if (el.value && id === 'working') el.closest('details').open = true
    el.addEventListener('input', () => readDraft(s, id, el.value))
  }
}
