'use strict'
// Tools never navigate away from the active form. There is no automatic
// submission or analytics. The issue link uses only known public identifiers.
function kitContext() {
  if (route === 'quest') {
    const at = flowFromURL(...args)
    if (!at) return
    const s = bySkill[at.id]
    const q = at.stage === 6 ? [...s.qs, s.transfer][at.spot] : null
    const code =
      q?.key || `${s.id} · ${tripSteps[at.stage]} ${at.spot + 1}${at.paper ? ' · ' + at.paper : ''}`
    return { code, title: s.name, s, from: at, stem: $('questPrompt'), aid: at.stage >= 5 }
  }
  if (route === 'run' && currentRun()) {
    const r = currentRun(),
      q = currentQ()
    const blind = r.deferred || ['two', 'diagnostic', 'chapter', 'stage', 'daily'].includes(r.mode)
    return {
      code: q.key,
      title: q.s.custom ? '自编练习' : blind ? '独立练习' : q.s.name,
      s: q.s,
      from: { kind: 'run', id: q.s.id, key: q.key, start: r.start },
      stem: document.querySelector('.solve-grid .prompt-side'),
      aid: !blind && !q.s.custom,
    }
  }
  if (route === 'sheet' || route === 'item') {
    const r = liveSheet?.r
    const it = route === 'sheet' && r ? pastItems[r.keys[r.index]] : readingOriginal?.item
    if (!it) return
    return {
      code: it.key,
      title: examLabel(it),
      s: bySkill[it.ids[0]],
      from: flowOrigin(),
      stem: document.querySelector('.sheet-task'),
      aid: route === 'item',
    }
  }
  if (route === 'exams' && args[1] === 'first') {
    const d = db.drills[drillKey(args[2] || ss())]
    const s = bySkill[d?.ids?.[d.pos]]
    if (s) return { code: s.id + ' · 解题第一步', title: s.name, s, stem: $('decisionPrompt'), aid: false }
  }
}
function questionKitButton() {
  return btn(
    icon('layers', 17) + '<span>工具</span>',
    'studyKit',
    'text kit-entry',
    'aria-label="题目工具" title="题目工具"'
  )
}
function kitIssue(code) {
  const release = document.querySelector('meta[name="island-release"]')?.content || '开发版'
  const safe = String(code).slice(0, 115)
  const params = new URLSearchParams({
    title: '题目反馈 · ' + safe,
    body: `题目编号　${safe}\n网站版本　${release}\n\n问题出在哪里？\n\n我认为应当怎样修改？\n`,
  })
  return `<a class="text issue-link" target="_blank" rel="noopener noreferrer" href="https://github.com/kvx07/LiHuaGo/issues/new?${esc(params.toString())}">${icon('flag', 16)}反馈题目问题${icon('arrow', 14)}</a>`
}
handlers.studyKit = () => {
  const view = kitContext()
  if (!view?.stem) return
  const pinned = view.stem.classList.contains('stem-pinned')
  const label = pinned ? '取消固定' : '固定题干'
  const note = pinned ? '恢复随页面滚动。' : '保留题目，边看条件边作答。'
  const helped =
    view.from?.kind === 'run'
      ? currentRun().help[view.code] || currentRun().results[view.code]
      : view.from?.kind === 'quest' && (flowRow()?.result || flowRow()?.help)
  const coaching = view.from && !helped && view.from.kind !== 'lesson'
  const reviewed =
    view.from?.kind === 'quest' && view.from.stage === 6 && flowRow()?.result === 'correct' && !flowRow().help
  const mod = view.aid && handsModule(view.s)
  const model = mod
    ? `<button type="button" class="kit-option" data-act="hands:${view.s.id}">${icon('compass', 20)}
    <span><b>${esc(mod.title)}</b><small>${coaching ? '动手推演会计为辅助。作答草稿会保留。' : '动手验证条件，关闭后回到这里。'}</small></span>${icon('right', 16)}</button>`
    : ''
  const aid = view.aid
    ? `<button type="button" class="kit-option" data-act="quickStudy">${icon('book', 20)}
    <span><b>速查原理与公式</b><small>${coaching ? '打开后，本次计为辅助练习。' : '核对适用条件，不会清空作答。'}</small></span>${icon('right', 16)}</button>`
    : ''
  pop(
    '题目工具',
    `<section class="kit-menu">
   <small>${esc(view.title)}</small>
   ${reviewed ? `<div class="actions">${journalButton(view.code)}${btn(icon('repeat', 16) + '独立重做', 'retry:' + view.code, 'text')}</div>` : ''}
   ${aid}${model}
   <button type="button" class="kit-option" data-act="pinQuestion">${icon('layers', 20)}<span><b>${label}</b><small>${note}</small></span>${icon('right', 16)}</button>
   ${view.s.custom ? '' : `<div class="kit-report">${kitIssue(view.code)}<small>会在 GitHub 打开带题号和版本的草稿。提交后公开，请勿填写个人信息。</small></div>`}
  </section>`
  )
}
handlers.pinQuestion = () => {
  const el = kitContext()?.stem
  if (!el) return
  const pinned = el.classList.toggle('stem-pinned')
  if (pinned) {
    el.setAttribute('tabindex', '0')
    el.insertAdjacentHTML(
      'afterbegin',
      btn(icon('x', 15) + '取消固定', 'pinQuestion', 'text release-pin', 'aria-label="取消固定题干"')
    )
    el.scrollTop = 0
  } else {
    el.querySelector('.release-pin')?.remove()
    if (el.id === 'questPrompt' || el.id === 'decisionPrompt') el.tabIndex = -1
    else el.removeAttribute('tabindex')
  }
  closePop()
  if (pinned) el.scrollIntoView({ block: 'start' })
  el.focus({ preventScroll: true })
}
function markAid(ctx, label = '已查阅原理') {
  if (!ctx?.aid) return
  flowHelp(ctx.from)
  const inputRow = flowRow()
  if (inputRow?.help && !inputRow?.result && !document.querySelector('.quest-aid')) {
    $('questError')?.insertAdjacentHTML(
      'beforebegin',
      `<p class="quest-aid">${label}，本次计为辅助练习。</p>`
    )
  }
  if (route === 'run' && currentRun().help[ctx.code]) {
    const note = document.querySelector('.hintnote')
    if (note) note.textContent = label + '，本次计为辅助练习。'
  }
}
handlers.quickStudy = () => {
  const ctx = kitContext()
  if (!ctx?.aid) return
  markAid(ctx)
  const { s } = ctx
  const related = learningLinks(s)
  pop(
    '速查原理与公式',
    `<article class="quick-study">
    <h3>${pixelArt(s.code, 32)}${esc(s.name)}</h3>
    ${principle(s)}
    ${related.length ? `<div class="quick-before"><small>还会用到</small>${related.map((a) => `<details><summary>${esc(a.name)}${icon('down', 16)}</summary>${principle(a)}</details>`).join('')}</div>` : ''}
    <div class="actions">${action('收起，接着作答', 'close')}</div></article>`
  )
  islandMath.typeset($('modal'))
}
