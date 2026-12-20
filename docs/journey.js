'use strict'
// Six short placement probes for each common point in the curriculum.
// The first three tracks deliberately mix reading, judgement and calculation.
const firstSoundings = {
  P: {
    first: 'P01-2_0 P02-2_0 P03-2_0 P03-3_1 P04-1_1 P04-2_0',
    comp: 'P03-2_0 P04-1_1 P05-2_1 P08-2_0 P10-1_0 P12-2_1',
    main: 'P04-2_0 P08-2_1 P12-2_1 P14-2_0 P19-1_0 P24-1_1',
  },
  C: {
    first: 'C01-2_1 C01-4_0 C02-3_0 C02-5_0 C03-1_1 C04-2_1',
    comp: 'C01-4_1 C02-5_0 C04-2_1 C05-3_0 C06-2_0 C07-2_1',
    main: 'C01-4_1 C05-3_1 C10-2_1 C12-1_0 C15-2_0 C18-4_0',
  },
}
const firstTrail = {
  P: 'P01-1 P01-2 P02-1 P03-1',
  C: 'C01-1 C01-2 C01-4 C02-3',
}
function mainChapters(sub) {
  return Object.values(chapters).filter((ch) => ch.sub === sub && ch.i < books[sub].length - 2)
}
// Persist the choice on the run as well as the subject. Old backups using
// 'first', 'comp', 'main' or just a chapter code retain their old boundary.
const oneChapter = (scope) => typeof scope === 'string' && scope.startsWith('only-')
function validScope(sub, scope) {
  if (!['P', 'C'].includes(sub) || typeof scope !== 'string') return false
  if (['first', 'comp', 'main'].includes(scope)) return true
  const code = oneChapter(scope) ? scope.slice(5) : scope
  return mainChapters(sub).some((ch) => ch.code === code)
}
function rangeEnd(sub, scope) {
  const all = mainChapters(sub)
  if (scope === 'main') return all.at(-1).code
  if (scope === 'comp') return all.filter((ch) => ch.book.startsWith('必修')).at(-1).code
  if (scope === 'first' || !validScope(sub, scope)) return all.filter((ch) => ch.i === 0).at(-1).code
  return oneChapter(scope) ? scope.slice(5) : scope
}
function scopeContains(code, sub = ss(), scope = currentScope(sub)) {
  if (!code || code[0] !== sub) return false
  const end = rangeEnd(sub, scope)
  return oneChapter(scope) ? code === end : code <= end
}
function schoolChapters(sub = ss(), scope = currentScope(sub)) {
  const end = rangeEnd(sub, scope)
  return mainChapters(sub).filter((ch) => (oneChapter(scope) ? ch.code === end : ch.code <= end))
}
function rangeName(sub, scope) {
  if (scope === 'main') return '必修与选择性必修'
  if (scope === 'comp') return '全部必修'
  if (scope === 'first') return '必修第一册'
  const ch = chapters[rangeEnd(sub, scope)]
  return (oneChapter(scope) ? '仅' : '至') + '「' + ch.title + '」'
}
function schoolFocus(sub = ss(), scope = currentScope(sub)) {
  const code = rangeEnd(sub, scope)
  return oneChapter(scope) || scope === code ? code : null
}
function scopeTopics(sub = ss(), scope = currentScope(sub)) {
  return new Set(rangeSkills(sub, scope).map((s) => s.id))
}
function currentScope(sub = ss()) {
  const scope = db.scope?.[sub]
  if (validScope(sub, scope)) return scope
  // Migrate older learners according to recorded activity instead of resetting them to book one.
  const learned = skills.filter(
    (s) =>
      s.sub === sub &&
      mainline(s) &&
      (s.id === db.last[sub] || db.seen[s.id] || s.qs.some((q) => stat(q).attempts))
  )
  if (!learned.length || learned.every((s) => s.ch.i === 0)) return 'first'
  if (learned.every((s) => s.ch.book.startsWith('必修'))) return 'comp'
  return 'main'
}
function rangeSkills(sub = ss(), scope = currentScope(sub)) {
  return schoolChapters(sub, scope)
    .flatMap((ch) => ch.list.filter((s) => !s.custom))
    .sort((a, b) => a.id.localeCompare(b.id))
}
function diagnosticQuestions(sub, scope) {
  const pool = rangeSkills(sub, scope)
  const last = db.reports.find((r) => r.mode === 'diagnostic' && r.sub === sub)
  const standard = Object.hasOwn(firstSoundings[sub], scope) ? scope : null
  if (standard && !last) return firstSoundings[sub][standard].split(' ').map((k) => questions[k])
  // Distribute the six places across books (or chapters within one book), revisiting
  // the most recent chapter without turning the test into six variations of a single model.
  const group = (s) => (pool.at(-1).ch.i === 0 ? s.code : s.ch.i)
  const result = [],
    usage = new Map()
  const count = (k) => usage.get(k) || 0
  const short = pool.flatMap((s) => s.qs).filter((q) => q.type !== 'written' && q.level < 3)
  function cost(q) {
    const s = q.s
    const typePenalty = (result.length % 2 === 0 ? 'pick' : 'number') === q.type ? 0 : 12
    const repeat = last?.keys.includes(q.key) ? 36 : stat(q).attempts ? 8 : 0
    const recent = s.code === pool.at(-1).code && result.length < (schoolFocus(sub, scope) ? 2 : 1) ? 265 : 0
    return (
      500 * count(s.id) +
      135 * count(group(s)) +
      36 * count('ch' + s.code) +
      28 * (q.level === 2) +
      typePenalty +
      repeat -
      examScore(s) / 5 -
      recent
    )
  }
  while (result.length < 6) {
    const q = short
      .filter((q) => !result.includes(q))
      .sort((a, b) => cost(a) - cost(b) || a.key.localeCompare(b.key))[0]
    if (!q) break
    result.push(q)
    for (const key of [q.s.id, group(q.s), 'ch' + q.s.code]) usage.set(key, count(key) + 1)
  }
  return result.sort((a, b) => a.key.localeCompare(b.key))
}
function scopeSelect(sub, scope) {
  const choices = [
    ['first', '必修第一册'],
    ['comp', '全部必修'],
    ['main', '必修与选择性必修'],
  ]
  const selected = oneChapter(scope) ? rangeEnd(sub, scope) : scope
  const option = ([key, label]) =>
    `<option value="${key}"${key === selected ? ' selected' : ''}>${esc(label)}</option>`
  const exact = books[sub]
    .slice(0, -2)
    .map(
      ([book], i) => `<optgroup label="${esc(book)}">
      ${mainChapters(sub)
        .filter((ch) => ch.i === i)
        .map((ch) => option([ch.code, '第 ' + ch.num + ' 章 · ' + ch.title]))
        .join('')}</optgroup>`
    )
    .join('')
  return `<label class="field">学校学到哪里了？<select id="diagScope" data-sub="${sub}">
      <optgroup label="按教材范围">${choices.map(option).join('')}</optgroup>${exact}</select></label>
      <div class="scope-style" id="scopeStyle" hidden role="group" aria-label="选题范围">
       <label><input type="radio" name="scopeMode" value="through" ${!oneChapter(scope) ? 'checked' : ''}>从第一章到这里</label>
       <label><input type="radio" name="scopeMode" value="only" ${oneChapter(scope) ? 'checked' : ''}>只练本章</label>
      </div>`
}
function chosenScope() {
  const selected = $('diagScope').value
  return chapters[selected] && $('scopeStyle').querySelector('input:checked')?.value === 'only'
    ? 'only-' + selected
    : selected
}
function scopeDialog(isTest, sub, draft = {}) {
  const scope = draft[sub] || currentScope(sub)
  const last = db.reports.find((r) => r.mode === 'diagnostic' && r.sub === sub)
  pop(
    isTest ? '入岛诊断' : '调整' + subjects[sub] + '学习路线',
    `${
      isTest
        ? `<div class="diagintro">${pixelArt('compass', 51)}
        <div><b>用 6 道短题找准第一关</b>
        <p>不限时，不熟悉可以跳过。做完会告诉你先补哪一步。</p></div>
       </div>
       <div class="diag-sub">${['P', 'C'].map((k) => btn(pixelArt(k === 'P' ? 'P26' : 'flask', 27) + subjects[k], 'diagSub:' + k, '', `aria-pressed="${sub === k}"`)).join('')}</div>`
        : ''
    }
       ${scopeSelect(sub, scope)}
       ${isTest ? '' : studyOptions(sub)}
       <div id="rangePreview" aria-live="polite"></div>
       ${last && sub === ss() ? `<div class="lastdiag">${btn('上次诊断 · 独立完成 ' + last.keys.filter((k) => last.results[k].ok).length + ' / ' + last.keys.length + icon('right', 15), 'go:result/' + last.date, 'text')}</div>` : ''}
       <div class="actions scope-actions">${
         isTest
           ? action('开始诊断', 'diagnose') + btn('直接选关', 'skipDiag', 'text')
           : action('保存路线', 'saveScope') + btn('按此范围诊断', 'openDiag', 'text')
       }
       </div>`
  )
  $('modal').classList.add('diag', isTest ? 'diagnosis-config' : 'scope-config')
  $('diagScope').scopeDraft = draft
  function update() {
    const chosen = chosenScope()
    draft[sub] = chosen
    const end = chapters[rangeEnd(sub, chosen)],
      exact = schoolFocus(sub, chosen)
    $('scopeStyle').hidden = !exact
    const list = rangeSkills(sub, chosen)
    const n = list.filter(complete).length
    const info = oneChapter(chosen)
      ? '本次只选这一章'
      : exact
        ? '优先练本章，也会复习前面的内容'
        : '从第一章到「' + end.title + '」'
    if (isTest) {
      const qs = diagnosticQuestions(sub, chosen)
      const pick = qs.filter((q) => q.type === 'pick').length
      const label = [pick ? `${pick} 道选择` : '', qs.length > pick ? `${qs.length - pick} 道填空` : '']
        .filter(Boolean)
        .join('，')
      $('rangePreview').innerHTML = `<div class="diagpath">${pixelArt(end.code, 40)}
        <div><b>${esc(exact ? end.title : subjects[sub] + ' · ' + rangeName(sub, chosen))}</b>
        <small>${esc(info)}</small></div></div>
        <div class="diag-count">${icon('sheet', 16)}${label} · 覆盖 ${new Set(qs.map((q) => q.s.id)).size} 个考点</div>`
      return
    }
    const phase = $('studyPhase').value
    const minutes = Number($('studyMinutes').value)
    $('studySummary').textContent = [
      phase === 'school' ? '' : studyPhases[phase][0],
      minutes ? minutes + ' 分钟' : '',
    ]
      .filter(Boolean)
      .join(' · ')
    $('phaseInfo').textContent = studyPhases[phase][1]
    const plan = lessonPlan(sub, chosen, { phase, minutes })
    const session =
      minutes && (unchangedPlan(chosen, phase, minutes) || sessionProgress(newSession(plan, minutes, chosen)))
    const next = session?.next
    const target = next ? plan.find((t) => t.s === next.s) : plan[0]
    const count = `共 ${list.length} 关，已通过 ${n} 关`
    const summary = session ? `本次 ${session.rows.length} 项 · 约 ${session.total} 分钟` : count
    let intro = ''
    if (session && !next) intro = '<p>本次安排已完成。</p>'
    else if (next || target?.tier < 20) {
      const guide = next ? next.title + '，约 ' + next.cost + ' 分钟' : studyOffer(target, minutes)
      const detail = next ? sessionReason(next) : target.detail
      intro = `<div class="scope-start">${pixelArt(target.s.code, 36)}
        <div><b>${esc(target.s.name)}</b><small>${esc(guide)}</small></div></div>
        <p class="range-reason">${esc(detail)}</p>`
    }
    $('rangePreview').innerHTML = intro + `<div class="diag-count">${icon('flag', 16)}${summary}</div>`
  }
  $('diagScope').onchange = update
  $('scopeStyle').onchange = update
  if (!isTest) $('studyPhase').onchange = $('studyMinutes').onchange = update
  update()
}
handlers.diag = () => scopeDialog(true, ss())
handlers.diagSub = (sub) => {
  if (sub !== $('diagScope').dataset.sub) scopeDialog(true, sub, $('diagScope').scopeDraft)
}
handlers.openDiag = () => scopeDialog(true, ss(), { [ss()]: chosenScope() })
handlers.range = () => scopeDialog(false, ss())
handlers.saveScope = () => {
  const scope = chosenScope()
  const phase = $('studyPhase').value
  const minutes = Number($('studyMinutes').value)
  const keep = unchangedPlan(scope, phase, minutes)
  db.scope[ss()] = scope
  if (!keep) assignStudyPlan(phase, minutes)
  courseState.sub = null
  save()
  if (route === 'world') jump('world/' + ss(), true)
  else render(route === 'home')
  toast('学习路线已保存')
}
handlers.skipDiag = () => {
  db.subject = $('diagScope').dataset.sub
  db.scope[ss()] = chosenScope()
  courseState.sub = null
  save()
  jump('course')
}
handlers.diagnose = () => {
  const scope = chosenScope(),
    sub = $('diagScope').dataset.sub
  if (sub !== ss()) {
    db.subject = sub
    save()
    jump('home', true)
  }
  start(diagnosticQuestions(sub, scope), 'diagnostic', modeNames.diagnostic, 0, scope)
}
function hasStudied(sub = ss()) {
  return !!(
    db.scope[sub] ||
    db.last[sub] ||
    Object.keys(db.activity).some((k) => k[0] === sub) ||
    Object.keys(db.originals).some((k) => k[0] === sub) ||
    db.focus[sub] ||
    Object.entries(db.cases).some(([key, r]) => key[0] === sub && r.rounds) ||
    Object.entries(db.guideLog).some(([key, r]) => key[0] === sub && r.tries) ||
    db.history.some(([key]) => key[0] === sub) ||
    Object.keys(db.seen).some((id) => id[0] === sub)
  )
}

function diagnosticBrief(r) {
  const bad = r.keys.filter((k) => !r.results[k].ok)
  const skipped = bad.filter((k) => r.results[k].skip).length
  const remaining = reportGaps(r).map((k) => questions[k])
  const focus = new Set(remaining.map((q) => q.s))
  const plan = lessonPlan(r.sub || ss(), r.scope || currentScope())
  const first =
    plan.find((entry) => focus.has(entry.s) && !entry.finished)?.s || plan.find((entry) => !entry.finished)?.s
  const target = remaining.find((q) => q.s === first)
  const bits = ['pick', 'number']
    .map((type) => {
      const qs = r.keys.filter((k) => questions[k].type === type)
      if (!qs.length) return ''
      const good = qs.filter((k) => r.results[k].ok).length
      return (
        '<div><span>' +
        (type === 'pick' ? '概念判断' : '定量计算') +
        '</span><b>' +
        good +
        ' / ' +
        qs.length +
        '</b><progress aria-label="' +
        (type === 'pick' ? '选择题答对' : '填空题答对') +
        '" value="' +
        good +
        '" max="' +
        qs.length +
        '"></progress></div>'
      )
    })
    .join('')
  const heading = target
    ? '第 ' +
      (r.keys.indexOf(target.key) + 1) +
      ' 题' +
      (r.results[target.key].skip ? '跳过了' : '未答对') +
      ' · 先补「' +
      partName(target) +
      '」'
    : bad.length
      ? '已补完诊断中的难点'
      : '下一关建议'
  const primary = target
    ? repairAction(r, target.key) +
      btn('独立重做', 'reportRetry:' + target.key + ':' + r.date, 'text') +
      btn('探索这一关', 'go:' + tripRoute(first), 'text')
    : first
      ? action(tripLabel(first), 'go:' + tripEntry(first)) +
        btn('看图学这一关', 'go:lesson/' + first.id, 'text')
      : action('去复习', 'go:review')
  return `<section class="placement">
    ${
      first
        ? `<div class="first-stop">${pixelArt(first.code, 44)}
      <div><small>${esc(heading)}</small><h2>${esc(first.name)}</h2>
      <p>${esc(target ? learningHints(target)[0] : first.lead)}</p></div></div>`
        : ''
    }
    <div class="actions">${primary}</div>
    <div class="breakdown">${bits}</div>
    <p class="muted">${skipped ? '跳过 ' + skipped + ' 题。' : ''}${r.scope ? '范围为' + esc(rangeName(r.sub || ss(), r.scope)) + '。' : ''}这组题只用来选起点。</p>
    ${btn('看学习路线' + icon('right', 14), 'go:home', 'text')}
    </section>`
}
