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
  P: 'P01-2 P02-2 P03-2 P04-1',
  C: 'C01-2 C02-3 C03-1 C04-2',
}
function mainChapters(sub) {
  return Object.values(chapters).filter((ch) => ch.sub === sub && ch.i < books[sub].length - 2)
}
function validScope(sub, scope) {
  return (
    ['P', 'C'].includes(sub) &&
    typeof scope === 'string' &&
    (['first', 'comp', 'main'].includes(scope) || mainChapters(sub).some((ch) => ch.code === scope))
  )
}
function rangeEnd(sub, scope) {
  const all = mainChapters(sub)
  if (scope === 'main') return all.at(-1).code
  if (scope === 'comp') return all.filter((ch) => ch.book.startsWith('必修')).at(-1).code
  if (scope === 'first' || !validScope(sub, scope)) return all.filter((ch) => ch.i === 0).at(-1).code
  return scope
}
function rangeName(sub, scope) {
  if (scope === 'main') return '必修与选择性必修'
  if (scope === 'comp') return '全部必修'
  if (scope === 'first') return '必修第一册'
  const ch = chapters[rangeEnd(sub, scope)]
  return '至「' + ch.title + '」'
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
  const through = rangeEnd(sub, scope)
  return skills
    .filter((s) => s.sub === sub && mainline(s) && s.code <= through)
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
    const recent = !result.length && s.code === pool.at(-1).code ? 90 : 0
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
    ['main', '必修 + 选择性必修'],
  ]
  const option = ([key, label]) =>
    '<option value="' + key + '" ' + (scope === key ? 'selected' : '') + '>' + esc(label) + '</option>'
  const exact = books[sub]
    .slice(0, -2)
    .map(
      ([book], i) =>
        '<optgroup label="' +
        esc(book) +
        ' · 学至">' +
        mainChapters(sub)
          .filter((ch) => ch.i === i)
          .map((ch) => option([ch.code, '至第 ' + ch.num + ' 章 · ' + ch.title]))
          .join('') +
        '</optgroup>'
    )
    .join('')
  return (
    '<label class="field">已经学到哪里？<select id="diagScope" data-sub="' +
    sub +
    '">' +
    choices.map(option).join('') +
    exact +
    '</select></label><div id="rangePreview" aria-live="polite"></div>'
  )
}
function scopeDialog(isTest, sub) {
  const scope = currentScope(sub)
  const last = db.reports.find((r) => r.mode === 'diagnostic' && r.sub === sub)
  pop(
    isTest ? '入岛诊断' : '调整学习范围',
    '<div class="diagintro">' +
      pixelArt(isTest ? 'compass' : 'map', 56) +
      '<div><b>' +
      (isTest ? '六道短题，选出你的第一关' : '让推荐跟上学校进度') +
      '</b><p>' +
      (isTest
        ? '独立作答，暂时不会可以跳过。结果只用来安排练习。'
        : '学习路线和推荐关卡会同步更新。所有课程仍可自由进入。') +
      '</p></div></div>' +
      (isTest
        ? '<div class="diag-sub">' +
          ['P', 'C']
            .map((k) =>
              btn(
                pixelArt(k === 'P' ? 'P26' : 'flask', 27) + subjects[k],
                'diagSub:' + k,
                '',
                'aria-pressed="' + (sub === k) + '"'
              )
            )
            .join('') +
          '</div>'
        : '') +
      scopeSelect(sub, scope) +
      '<div class="actions">' +
      (isTest
        ? action('开始诊断', 'diagnose') + btn('直接选关', 'skipDiag', 'text')
        : action('保存范围', 'saveScope') + btn('重新诊断', 'openDiag', 'text')) +
      '</div>' +
      (last && sub === ss()
        ? '<div class="lastdiag">' +
          btn(
            '上次诊断 · 独立完成 ' +
              last.keys.filter((k) => last.results[k].ok).length +
              ' / ' +
              last.keys.length +
              icon('right', 15),
            'go:result/' + last.date,
            'text'
          ) +
          '</div>'
        : '')
  )
  $('modal').classList.add('diag')
  function update() {
    const chosen = $('diagScope').value
    const end = chapters[rangeEnd(sub, chosen)]
    const qs = diagnosticQuestions(sub, chosen)
    const pick = qs.filter((q) => q.type === 'pick').length
    const arr = rangeSkills(sub, chosen)
    $('rangePreview').innerHTML =
      '<div class="diagpath">' +
      pixelArt(end.code, 34) +
      '<div><b>' +
      esc(subjects[sub] + ' · ' + end.book) +
      '</b><small>从第一章到「' +
      esc(end.title) +
      '」，共 ' +
      arr.length +
      ' 关</small></div></div>' +
      (isTest
        ? '<div class="diag-count">' +
          icon('sheet', 15) +
          [pick ? pick + ' 道选择' : '', qs.length > pick ? qs.length - pick + ' 道填空' : '']
            .filter(Boolean)
            .join('，') +
          '　·　不限时</div>'
        : '')
  }
  $('diagScope').onchange = update
  update()
}
handlers.diag = () => scopeDialog(true, ss())
handlers.diagSub = (sub) => {
  if (sub !== $('diagScope').dataset.sub) scopeDialog(true, sub)
}
handlers.openDiag = () => {
  const val = $('diagScope').value
  scopeDialog(true, ss())
  $('diagScope').value = val
  $('diagScope').onchange()
}
handlers.range = () => scopeDialog(false, ss())
handlers.saveScope = () => {
  db.scope[ss()] = $('diagScope').value
  save()
  render(false)
  toast('已按所选范围更新推荐')
}
handlers.skipDiag = () => {
  db.subject = $('diagScope').dataset.sub
  db.scope[ss()] = $('diagScope').value
  save()
  jump('course')
}
handlers.diagnose = () => {
  const scope = $('diagScope').value,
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
function priorityReason(s) {
  if (mastered(s)) return '已通过一周后的迁移题'
  if (complete(s)) return '四阶已通过'
  if (db.focus[ss()]?.includes(s.id)) return '诊断建议补练'
  if (s.qs.some(missed)) return '有题待订正'
  if (s.qs.some((q) => stat(q).attempts)) return '上次未过关'
  if (!hasStudied()) return '起步推荐'
  if (s.ch === bySkill[db.last[ss()]]?.ch) return '接着上一章练'
  if (s.priority === 1) return '主攻考点'
  return '基础考点'
}
function recommended() {
  const list = rangeSkills()
  const last = bySkill[db.last[ss()]]
  const focused = db.focus[ss()] || []
  const trail = firstTrail[ss()].split(' ')
  const early = currentScope() === 'first' && !db.focus[ss()]?.length
  function weight(s) {
    if (complete(s)) return mastered(s) ? -2000 : -1000
    if (focused.includes(s.id)) return 1000
    if (s.qs.some(missed)) return 800
    if (s === last) return 700
    if (last?.ch === s.ch) return 500
    if (early && trail.includes(s.id)) return 400 - 10 * trail.indexOf(s.id)
    if (s.qs.some((q) => stat(q).attempts)) return 300
    return 0
  }
  return list.sort((a, b) => weight(b) - weight(a) || byFocus(a, b))
}
function routePreview() {
  const recs = recommended()
  const remaining = recs.filter((s) => !complete(s))
  return (remaining.length ? remaining : recs).slice(0, 4)
}
function diagnosticBrief(r) {
  const bad = r.keys.filter((k) => !r.results[k].ok)
  const skipped = bad.filter((k) => r.results[k].skip).length
  const focus = [...new Set(bad.map((k) => questions[k].s))].sort(byFocus)
  const first = focus[0] || recommended().find((s) => !complete(s))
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
  return (
    '<section class="placement"><div class="breakdown">' +
    bits +
    '</div><p class="muted">' +
    (skipped ? '跳过 ' + skipped + ' 题。' : '') +
    '仅反映这组题的表现，' +
    (r.scope ? '推荐范围为' + esc(rangeName(ss(), r.scope)) + '。' : '不换算成考试分数。') +
    '</p>' +
    (first
      ? '<div class="first-stop">' +
        pixelArt(first.code, 48) +
        '<div><small>' +
        (focus.length ? '先补这一关' : '下一关建议') +
        '</small><h2>' +
        esc(first.name) +
        '</h2><p>' +
        esc(first.lead) +
        '</p></div></div><div class="actions">' +
        action('看图学这一关', 'go:lesson/' + first.id) +
        btn('直接练习', 'learn:' + first.id, 'btn') +
        btn('看路线', 'go:home', 'text') +
        '</div>'
      : action('去复习', 'go:review')) +
    '</section>'
  )
}
