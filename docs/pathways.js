'use strict'
// This store only contains the learner's decisions that predate a full question.
// The two placement items, time, reviews and mistakes stay in the ordinary log.
const insight = (s) => (db.insights[s.id] ??= {})
const evidence = (s) => db.insights[s.id]
function validInsights(entries) {
  const map = (v) => !!v && typeof v === 'object' && !Array.isArray(v)
  const count = (n) => Number.isSafeInteger(n) && n >= 0 && n < 1e8
  if (entries === undefined) return true
  return (
    map(entries) &&
    Object.entries(entries).every(([id, log]) => {
      if (!Object.hasOwn(modelCoaches, id) || !map(log)) return false
      const { peer, placement, decision } = log
      if (
        decision !== undefined &&
        (!map(decision) ||
          !count(decision.day) ||
          !count(decision.pick) ||
          decision.pick > 2 ||
          !count(decision.tries) ||
          decision.tries < 1 ||
          !count(decision.miss) ||
          decision.miss > decision.tries ||
          (decision.lastMiss !== undefined && ![1, 2].includes(decision.lastMiss)))
      )
        return false
      if (
        peer !== undefined &&
        (!map(peer) ||
          !count(peer.day) ||
          typeof peer.pick !== 'boolean' ||
          !count(peer.tries) ||
          peer.tries < 1 ||
          !count(peer.miss) ||
          peer.miss > peer.tries)
      )
        return false
      if (
        placement !== undefined &&
        (!map(placement) ||
          !count(placement.day) ||
          !Array.isArray(placement.base) ||
          placement.base.length !== 2 ||
          !placement.base.every(count))
      )
        return false
      return true
    })
  )
}
function peerCard(s, pick) {
  const { check, boundary } = modelCoaches[s.id]
  const past = evidence(s)?.peer
  const ok = pick === check.right
  const message =
    pick === undefined
      ? past && past.pick !== check.right
        ? '上次在这里有分歧，再想一想。'
        : '帮小岬检查这句话。'
      : ok
        ? '判断正确'
        : '再核对条件'
  return `<div class="peer-dialogue">
    ${dockArt.face('classmate', 46, true)}
    <div><small>${message}</small><p>${esc(check.claim)}</p>
    ${
      pick === undefined
        ? `<div class="actions">${btn('成立', 'peer:' + s.id + ':1', 'btn')}${btn('不成立', 'peer:' + s.id + ':0', 'btn')}</div>`
        : `<div class="peer-reply ${ok ? 'right' : 'wrong'}" role="status" tabindex="-1">
      <b>${icon(ok ? 'check' : 'bulb', 16)}${check.right ? '这句话成立' : '这句话不成立'}</b>
      <p>${esc(check.reason)}</p>${boundary ? `<p>${esc(boundary)}</p>` : ''}
      <div class="actions">${btn('动手验证' + icon('right', 15), tripWhere(s, 2), 'text')}
        ${btn('重新判断', 'peer:' + s.id + ':reset', 'text muted')}</div>
    </div>`
    }</div></div>`
}
handlers.peer = (id, answer, el) => {
  const root = el.closest('.peer-dialogue')
  const s = bySkill[id]
  if (!root || !s || !modelCoaches[id]) return
  const pick = answer === 'reset' ? undefined : answer === '1'
  if (pick !== undefined) {
    const ok = markDecision(s, 'peer', pick ? 0 : 1)
    harborSound.play(ok ? 'good' : 'bad')
  }
  const box = root.parentElement
  root.outerHTML = peerCard(s, pick)
  box.querySelector('.peer-reply, .peer-dialogue button')?.focus({ preventScroll: true })
}
// Require one fresh attempt on each target. Re-reading either solution, an old
// passing flag or returning from a hint cannot turn an assisted result into a pass.
const checkLevels = [0, 2]
function placementStatus(s) {
  const check = evidence(s)?.placement
  if (!check || !Array.isArray(check.base)) return null
  const flags = checkLevels.map((level, i) => {
    const a = stat(s.qs[level])
    return a.attempts > check.base[i] ? (a.independent ? 1 : -1) : 0
  })
  const next = flags.indexOf(0)
  const at = next < 0 ? flags.indexOf(-1) : next
  return { flags, at, passed: at < 0, target: checkLevels[at], pending: next >= 0 }
}
// A fresh independent base question and a changed situation establish
// readiness. They do not award credit for the two exercises still untried.
// An actual unresolved basic mistake takes precedence over the shortcut.
function placementReady(s) {
  if (!placementStatus(s)?.passed) return false
  const q = s.qs[1]
  return !q || won(q) || !(missed(q) || stat(q).help || stat(q).obstacle?.skip)
}
function basicsReady(s) {
  return s.qs.slice(0, 2).every(won) || placementReady(s)
}
function checkEntrance(s) {
  const check = placementStatus(s)
  if (check?.passed) return btn('两题已通过 · 真题挑战' + icon('right', 15), tripWhere(s, 7), 'text')
  const text = check ? (check.pending ? '继续两题验证' : '补上未通过的一题') : '已学过？用两题验证'
  return btn(text + icon('right', 15), 'checkStart:' + s.id, 'text')
}
handlers.checkStart = (id) => {
  const s = bySkill[id]
  if (!s || !modelCoaches[id]) return
  if (!placementStatus(s)) {
    insight(s).placement = { day: today(), base: checkLevels.map((i) => stat(s.qs[i]).attempts || 0) }
    save()
  }
  const check = placementStatus(s)
  if (check.passed) return jump(tripRoute(s, 7))
  openCheckItem(s, check.target)
}
function openCheckItem(s, level) {
  // Clear just a closed review. Live drafts including annotations, an open
  // self-marking rubric and hints always travel with their original item.
  const r = tripTask(s, 6, level)
  if (r?.result && r.result !== 'grading') delete tripState(s).tasks[tripQuestionKey(6, level)]
  save()
  jump(tripRoute(s, 6, level))
}
handlers.checkNext = (id, level) => {
  const s = bySkill[id]
  if (s && checkLevels.includes(+level)) openCheckItem(s, +level)
}
handlers.leaveCheck = (id) => {
  if (!modelCoaches[id]) return
  delete insight(bySkill[id]).placement
  save()
  render(false)
}
function checkBanner(s, n, i) {
  if (n !== 6 || !checkLevels.includes(i)) return ''
  const check = placementStatus(s)
  if (!check) return ''
  if (check.passed)
    return `<div class="check-band passed">${icon('check', 18)}<span>两题独立通过，可以直接挑战真题。其余练习与一周后的迁移题仍单独记录。</span></div>`
  const note = !check.pending
    ? '只补未通过的判断，已独立完成的题保留。'
    : '两题独立答对即可跳到真题，提示后需重做。'
  return `<div class="check-band"><span><b>两题验证</b>　${note}</span>${btn('转为自练', 'leaveCheck:' + s.id, 'text muted')}</div>`
}
function checkFooter(s, n, i, row) {
  if (n !== 6 || !checkLevels.includes(i) || !row.result || row.result === 'grading') return ''
  const check = placementStatus(s)
  if (!check || !check.flags[checkLevels.indexOf(i)]) return ''
  if (check.passed)
    return `<div class="quest-response">${action('直接挑战真题', tripWhere(s, 7))}${btn('继续本关练习', tripWhere(s, 6, s.qs.find((q) => !won(q))?.level ?? 3), 'text')}</div>`
  const level = check.target
  const next = 'checkNext:' + s.id + ':' + level
  if (check.pending) {
    return `<div class="quest-response">${action(level === 2 ? '验证第二题' : '验证基础判断', next)}${!won(s.qs[i]) ? btn('先补这一步', tripWhere(s, i ? 5 : 3, 0), 'text') : ''}</div>`
  }
  const fix = level ? '跟做模型变式' : '回看基础判断'
  return `<div class="quest-response">${action(fix, tripWhere(s, level ? 5 : 3, 0))}${btn('独立重做' + (level ? '变式' : '基础题'), next, 'text')}</div>`
}
