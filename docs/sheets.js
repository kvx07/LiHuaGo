'use strict'
// 原题作答单独核对选项。口述过解法、做对改编题或短期内重复交卷均不替代原题复习。
const sheetPapers = new Map(papers.map((p) => [p.id, p]))
const sheetChoices = ['A', 'B', 'C', 'D']
const sheetModes = ['wrong', 'due', 'mix']
const sheetLimit = 32
let liveSheet = null
const sheetState = { sub: '', year: '', query: '', mode: 'papers' }
function choiceItems(p) {
  return p.items.filter((it) => !!answerLetters(it))
}
function sheetLabel(id) {
  if (sheetPapers.has(id)) {
    const p = sheetPapers.get(id)
    return p.year + ' 年' + p.region + '卷'
  }
  const [kind, ...rest] = id.split('-'),
    key = rest.join('-')
  if (kind === 'one') return examLabel(pastItems[key])
  if (kind === 'topic') return bySkill[key].name
  if (kind === 'miss') return '重做错题与标记题'
  if (kind === 'again') return '整组重做'
  return { wrong: '原题订正', due: '原题回顾', mix: '综合选练' }[kind]
}
// Preserve work that used to have a mark scheme. Once a paper is limited
// to discussion, it cannot enter new tests or affect new scores.
const pastChoices = new Set([
  'C2026-河北-11',
  'C2026-河北-3',
  'P2022-河北-3',
  'C2023-江苏-3',
  'C2026-福建-5',
  'C2023-山东-4',
  'C2024-湖南-3',
  'C2025-浙江（1月）-5',
  'C2026-海南-2',
])
const knownChoice = (k) => answerLetters(pastItems[k]) || pastChoices.has(k)
const stillScored = (k) => !!answerLetters(pastItems[k])
function useCurrentKeys(r) {
  if (!r || r.keys.every(stillScored)) return r
  const keep = [],
    notes = [...(r.withdrawn || [])]
  r.keys.forEach((key, i) => {
    if (stillScored(key)) keep.push(i)
    else if (pastChoices.has(key)) notes.push({ key, answer: r.answers[i], work: r.work[i], mark: r.mark[i] })
  })
  const active = {
    ...r,
    withdrawn: notes,
    index: Math.min(keep.length - 1, keep.filter((i) => i < r.index).length),
  }
  for (const name of ['keys', 'answers', 'work', 'mark']) active[name] = keep.map((i) => r[name][i])
  return active
}
function withdrawnNotes(r) {
  return (r.withdrawn || [])
    .map(({ key, answer, work, mark }) => {
      const it = pastItems[key]
      return `<details class="surface sheet-scratch">
       <summary>${esc(examLabel(it))} 已改为研读题，保留原草稿${icon('down', 15)}</summary>
       <p>本次不计分。原选项 ${esc(answer || '未选')}${mark ? '，已标记' : ''}。</p>
       ${work ? `<p class="sheet-written">${esc(work)}</p>` : ''}
       ${btn('查阅原题与说明', itemAct(it), 'text')}</details>`
    })
    .join('')
}
function sheetKeys(id, sub) {
  const p = sheetPapers.get(id)
  if (p?.sub === sub) return choiceItems(p)
  const [kind, ...rest] = id.split('-'),
    key = rest.join('-')
  if (kind === 'one' && pastItems[key]?.p?.sub === sub && answerLetters(pastItems[key]))
    return [pastItems[key]]
  if (kind === 'topic' && bySkill[key]?.sub === sub)
    return Object.values(pastItems).filter((it) => it.ids.includes(key) && answerLetters(it))
  if ((kind === 'miss' || kind === 'again') && new RegExp('^' + sub + '[0-9]{1,16}$').test(key)) {
    const rep = db.sheetLog[key.slice(1)]
    if (!rep || rep.sub !== sub) return []
    if (kind === 'again') return rep.keys.filter(stillScored).map((k) => pastItems[k])
    return rep.keys
      .map((k) => pastItems[k])
      .filter((it, i) => answerLetters(it) && (rep.mark[i] || rep.answers[i] !== rep.expected[i]))
  }
  if (key !== sub || !sheetModes.includes(kind)) return []
  if (kind === 'wrong') return originalErrors(sub)
  if (kind === 'due') return originalDue(sub)
  return papers.filter((p) => p.sub === sub).flatMap(choiceItems)
}
function validAnswerSheets(x) {
  const nn = (n) => Number.isSafeInteger(n) && n >= 0
  const str = (s, max) => typeof s === 'string' && s.length <= max
  const letters = (s) => str(s, 4) && /^A?B?C?D?$/.test(s)
  function validId(id, sub, keys) {
    if (!str(id, 90) || !['P', 'C'].includes(sub)) return false
    if (sheetPapers.has(id)) return keys.every((k) => pastItems[k].p.id === id)
    const [kind, ...parts] = id.split('-'),
      key = parts.join('-')
    if (kind === 'one') return keys.length === 1 && key === keys[0]
    if (kind === 'topic')
      return bySkill[key]?.sub === sub && keys.every((k) => pastItems[k].ids.includes(key))
    if (kind === 'miss' || kind === 'again') return new RegExp('^' + sub + '[0-9]{1,16}$').test(key)
    return sheetModes.includes(kind) && key === sub
  }
  function validSheet(o, final) {
    if (!o || !nn(o.day) || !nn(o.stamp) || !nn(o.elapsed) || !nn(o.index)) return false
    const { keys, id, sub } = o
    if (
      !Array.isArray(keys) ||
      keys.length > 40 ||
      o.index >= keys.length ||
      new Set(keys).size !== keys.length ||
      !keys.every((k) => str(k, 80) && pastItems[k]?.p?.sub === sub && knownChoice(k)) ||
      (o.withdrawn !== undefined &&
        (!Array.isArray(o.withdrawn) ||
          o.withdrawn.length + keys.length > 40 ||
          !o.withdrawn.every(
            (v) =>
              v &&
              pastChoices.has(v.key) &&
              pastItems[v.key]?.p?.sub === sub &&
              str(v.work, 360) &&
              letters(v.answer) &&
              typeof v.mark === 'boolean'
          ) ||
          new Set([...keys, ...o.withdrawn.map((v) => v.key)]).size !== keys.length + o.withdrawn.length))
    )
      return false
    const list = (name, test) =>
      Array.isArray(o[name]) && o[name].length === keys.length && o[name].every(test)
    return (
      validId(id, sub, keys) &&
      list('work', (v) => str(v, 360)) &&
      list('answers', letters) &&
      list('mark', (v) => typeof v === 'boolean') &&
      (!final || list('expected', (s) => letters(s) && s))
    )
  }
  return (
    Object.entries(x.originals || {}).every(
      ([k, r]) =>
        knownChoice(k) &&
        r &&
        nn(r.attempts) &&
        r.attempts > 0 &&
        nn(r.day) &&
        nn(r.due) &&
        nn(r.level) &&
        r.level <= 5 &&
        nn(r.miss) &&
        r.miss <= r.attempts &&
        letters(r.last) &&
        letters(r.lastBad) &&
        typeof r.correct === 'boolean' &&
        (!r.reason || errTypes.includes(r.reason))
    ) &&
    Object.entries(x.sheets || {}).every(([id, d]) => validSheet(d, false) && d.id === id) &&
    Object.entries(x.sheetLog || {}).every(([stamp, d]) => validSheet(d, true) && String(d.stamp) === stamp)
  )
}
function sheetRecall(sub = ss()) {
  return Object.keys(db.originals)
    .map((k) => pastItems[k])
    .filter((it) => it?.p.sub === sub && answerLetters(it))
}
function originalErrors(sub = ss()) {
  return sheetRecall(sub)
    .filter((it) => !db.originals[it.key].correct)
    .sort((a, b) => db.originals[a.key].day - db.originals[b.key].day)
}
function originalDue(sub = ss(), d = 0) {
  return sheetRecall(sub).filter((it) => Math.max(0, db.originals[it.key].due - today()) === d)
}
function selectOriginals(id, sub) {
  const pool = sheetKeys(id, sub)
  if (!/^(?:mix|topic|due|wrong)-/.test(id)) return pool
  const rank = (it) => {
    const a = db.originals[it.key]
    return !a ? 3 : a.due <= today() ? (a.correct ? 4 : 5) : a.correct ? 1 : 2
  }
  const seen = new Set(),
    take = []
  const rest = shuffle(pool).sort(
    (a, b) => rank(b) - rank(a) || (db.originals[a.key]?.due || 0) - (db.originals[b.key]?.due || 0)
  )
  const limit = id.startsWith('topic-') ? 5 : 8
  for (const it of rest) {
    const key = it.ids[0]
    if (seen.has(key) && id.startsWith('mix-')) continue
    seen.add(key)
    take.push(it)
    if (take.length >= limit) return take
  }
  return [...take, ...rest.filter((it) => !take.includes(it))].slice(0, limit)
}
function newSheet(id, sub) {
  const items = selectOriginals(id, sub)
  if (!items.length) return null
  const blank = () => items.map(() => '')
  return {
    id,
    sub,
    keys: items.map((it) => it.key),
    answers: blank(),
    work: blank(),
    mark: items.map(() => false),
    index: 0,
    day: today(),
    stamp: Date.now(),
    elapsed: 0,
  }
}
function countSheet(r) {
  let right = 0,
    blank = 0,
    marks = 0,
    care = 0
  r.answers.forEach((v, i) => {
    const ok = !!r.expected && v === r.expected[i]
    right += Number(ok)
    blank += Number(!v)
    marks += Number(r.mark[i])
    care += Number(!ok || r.mark[i])
  })
  return {
    right,
    blank,
    marks,
    answered: r.keys.length - blank,
    care,
    wrong: r.keys.length - right - blank,
    total: r.keys.length,
  }
}
function gradeSheet(r) {
  if (!r || r.expected) return
  const day = today()
  let stamp = Date.now()
  while (db.sheetLog[stamp]) stamp++
  r.stamp = stamp
  r.day = day
  r.expected = r.keys.map((k) => answerLetters(pastItems[k]))
  logStudy('sheet', countSheet(r).right, r.keys.length, r.sub)
  r.keys.forEach((key, i) => {
    const old = db.originals[key],
      last = r.answers[i],
      correct = r.expected[i] === last
    const { level, due } = nextReview(old, correct, day)
    db.originals[key] = {
      attempts: (old?.attempts || 0) + 1,
      miss: (old?.miss || 0) + Number(!correct),
      correct,
      day,
      level,
      due,
      last,
      lastBad: correct ? old?.lastBad || '' : last,
      reason: correct ? old?.reason || '' : '',
    }
  })
  delete db.sheets[r.id]
  db.sheetLog[stamp] = r
  const old = Object.keys(db.sheetLog)
    .sort((a, b) => b - a)
    .slice(sheetLimit)
  for (const key of old) delete db.sheetLog[key]
  save()
  return stamp
}
const sheetUrl = (id) => 'sheet/' + ss() + (id ? '/' + encodeURIComponent(id) : '')
const sheetAct = (id) => 'go:' + sheetUrl(id)
function originalDoor(item) {
  const recorded = db.originals[item.key]
  if (!answerLetters(item)) return ''
  return btn(
    icon('pen', 15) + (recorded ? (recorded.correct ? '再答一次' : '订正原题') : '答原题'),
    sheetAct('one-' + item.key),
    'btn mini'
  )
}
function sheetDoor(search = '') {
  const wrong = originalErrors().length
  const drafts = currentSheets()
  const due = originalDue().length
  if (search === 'errors' && !wrong) return ''
  const text =
    search === 'errors'
      ? '原卷选择题还有 ' + wrong + ' 题待订正'
      : [
          drafts.length && drafts.length + ' 份答题卡未交',
          wrong && wrong + ' 题待订正',
          due && due + ' 题到期',
        ]
          .filter(Boolean)
          .join('　·　')
  return text
    ? btn(
        `${pixelArt('pencil', 29)}<span>${esc(text)}</span><b>${search === 'errors' ? '查看原题' : '真题实战'}${icon('right', 14)}</b>`,
        sheetAct(search === 'errors' ? 'errors' : ''),
        'original-door'
      )
    : ''
}
function currentSheets() {
  return Object.values(db.sheets)
    .filter((d) => d.sub === ss() && d.keys.some(stillScored))
    .map(useCurrentKeys)
    .sort((a, b) => b.stamp - a.stamp)
}
function sheetHistory() {
  return Object.values(db.sheetLog)
    .filter((d) => d.sub === ss())
    .sort((a, b) => b.stamp - a.stamp)
}
function sheetButton(p) {
  const n = choiceItems(p).length
  return n
    ? btn(
        icon('pen', 16) + (db.sheets[p.id] ? '继续答题' : '做选择题') + ' · ' + n,
        sheetAct(p.id),
        'btn primary'
      )
    : ''
}
function sheetClock(ms) {
  const sec = Math.floor(ms / 1000)
  return [Math.floor(sec / 3600) || null, Math.floor((sec % 3600) / 60), sec % 60]
    .filter((n) => n != null)
    .map((n) => String(n).padStart(2, '0'))
    .join(':')
}
function sheetHub() {
  const state = sheetState
  if (state.sub !== ss()) Object.assign(state, { sub: ss(), query: '', year: '', mode: 'papers' })
  if (['errors', 'history'].includes(args[1])) state.mode = args[1]
  const collection = papers
    .filter((p) => p.sub === ss() && choiceItems(p).length)
    .sort((a, b) => b.year - a.year || a.region.localeCompare(b.region, 'zh'))
  const mastered = sheetRecall(),
    errors = originalErrors(),
    due = originalDue(),
    total = collection.reduce((a, p) => a + choiceItems(p).length, 0)
  const active = currentSheets(),
    reports = sheetHistory()
  const started = active[0]
  const heading = started
    ? '接着做 ' + sheetLabel(started.id)
    : due.length
      ? `${due.length} 道原题到期`
      : '从 8 道选择题开始'
  const lead = started
    ? `已答 ${countSheet(started).answered} / ${started.keys.length} 题，停在第 ${started.index + 1} 题。`
    : due.length
      ? '合上解题思路，按题号重新作答。'
      : '每组尽量覆盖不同模型。也可以在下方挑一张卷子。'
  const cta = started
    ? ['继续作答', started.id]
    : due.length
      ? ['开始回顾', 'due-' + ss()]
      : ['综合选练', 'mix-' + ss()]
  const draftRow = (d) =>
    btn(
      `<div><b>${esc(sheetLabel(d.id))}</b><small>${esc(dayLabel(d.day))}　已答 ${countSheet(d).answered} / ${d.keys.length}</small></div>${icon('right')}`,
      sheetAct(d.id),
      'reportrow'
    )
  $('app').innerHTML = `
 <div class="lessontrail">${btn(icon('back', 16) + '真题库', 'go:exams/' + ss(), 'text muted')}${btn('答题说明' + icon('book', 16), 'sheetIntro', 'text')}</div>
 ${title(subjects[ss()] + '真题实战', `${collection.length} 份试卷有可核对的选择题，已做 ${mastered.length} / ${total} 题。`)}
 <section class="sheet-banner">${pixelArt('pencil', 50)}
 <div><h2>${esc(heading)}</h2><p>${esc(lead)}</p></div>
 <div class="actions">${action(cta[0], sheetAct(cta[1]))}${started || due.length ? btn('综合选练', sheetAct('mix-' + ss()), 'btn') : ''}</div>
 </section>
 ${active.length > 1 ? `<details class="surface sheet-drafts"><summary>其他未交答题卡 · ${active.length - 1}${icon('down')}</summary>${active.slice(1).map(draftRow).join('')}</details>` : ''}
 <div class="sheet-tools"><div id="sheetTabs" class="segments" role="group" aria-label="实战记录">
 ${[
   ['papers', '按卷选题'],
   ['errors', '待订正 ' + errors.length],
   ['history', '记录 ' + reports.length],
 ]
   .map(([k, label]) =>
     btn(label, 'sheetMode:' + k, k === state.mode ? 'active' : '', `aria-pressed="${k === state.mode}"`)
   )
   .join('')}</div>
 <div class="actions" id="sheetFilter" ${state.mode === 'papers' ? '' : 'hidden'}>
  <label class="search">${icon('search')}<input type="search" id="sheetSearch" aria-label="查找省卷" placeholder="搜索地区或年份" value="${esc(state.query)}"></label>
  <select id="sheetYear" aria-label="原卷年份"><option value="">全部年份</option>${[...new Set(collection.map((p) => p.year))].map((y) => `<option ${state.year == y ? 'selected' : ''}>${y}</option>`).join('')}</select>
 </div></div>
 <div id="sheetEntries"></div>`
  function renderList() {
    const el = $('sheetEntries')
    if (state.mode === 'history') {
      const retired = Object.values(db.sheets)
        .filter((d) => d.sub === ss() && !d.keys.some(stillScored))
        .map((d) => withdrawnNotes(useCurrentKeys(d)))
        .join('')
      el.innerHTML =
        retired +
        (reports.length
          ? `<p class="sheet-hint">两科共保留最近 ${sheetLimit} 张已交答题卡。单题作答次数和复习安排长期保留。</p><div class="surface sheet-lines">${reports
              .map((r) => {
                const count = countSheet(r)
                return btn(
                  `<div><b>${esc(sheetLabel(r.id))}</b><small>${esc(dayStamp(r.day))}　${r.elapsed ? sheetClock(r.elapsed) + '　' : ''}错 ${count.wrong}　空 ${count.blank}</small></div><span>对 ${count.right} / ${count.total}</span>${icon('right')}`,
                  sheetAct('r' + r.stamp),
                  'reportrow'
                )
              })
              .join('')}</div>`
          : blank(
              '还没有交过答题卡',
              '交卷后，这里会保留每次的作答、标记和演算。',
              '按卷选题',
              'sheetMode:papers'
            ))
      return
    }
    if (state.mode === 'errors') {
      el.innerHTML = errors.length
        ? `<div class="rowhead sheet-fixes"><small>只看解法不会消除错题，独立答对后移出。</small>${action('重练错题', sheetAct('wrong-' + ss()))}</div><div class="surface sheet-lines">${errors
            .map((it) => {
              const r = db.originals[it.key]
              return btn(
                `<div><b>${esc(examLabel(it))}</b><small>${esc(it.task)}</small><small>${esc(dayLabel(r.day))}　${r.last ? '上次选 ' + r.last : '未作答'}　${esc(r.reason || '')}</small></div><span>重做</span>${icon('right')}`,
                sheetAct('one-' + it.key),
                'reportrow'
              )
            })
            .join('')}</div>`
        : blank('没有待订正的原题', '选错或留空的题会收在这里。', '按卷选题', 'sheetMode:papers')
      return
    }
    const q = searchKey(state.query)
    const list = collection.filter(
      (p) =>
        (!state.year || state.year == p.year) &&
        searchKey(p.region + p.year + '年' + p.region + '卷').includes(q)
    )
    el.innerHTML = list.length
      ? [...new Set(list.map((p) => p.year))]
          .map((year) => {
            const rows = list.filter((p) => p.year === year)
            return `<section class="sheet-year"><h2>${year}<small>${rows.length} 卷</small></h2><div>${rows
              .map((p) => {
                const items = choiceItems(p),
                  draft = db.sheets[p.id]
                const n = items.filter((it) => db.originals[it.key]).length
                const missed = items.filter(
                  (it) => db.originals[it.key] && !db.originals[it.key].correct
                ).length
                const state = draft
                  ? '续答 ' + countSheet(draft).answered + '/' + items.length
                  : missed
                    ? missed + ' 道错题'
                    : n === items.length
                      ? '已全部答对'
                      : n
                        ? '做过 ' + n + ' 题'
                        : ''
                return btn(
                  `<div><b>${esc(p.region)}</b><small>${items.length} 道选择题</small></div><small class="${missed && !draft ? 'lost' : ''}">${esc(state)}</small>${icon('right', 15)}`,
                  sheetAct(p.id),
                  'surface sheet-paper'
                )
              })
              .join('')}</div></section>`
          })
          .join('')
      : blank('没有匹配的试卷', '换一个年份或地区。', '清除筛选', 'sheetReset')
  }
  $('sheetYear').onchange = (e) => {
    state.year = e.target.value
    renderList()
  }
  $('sheetSearch').oninput = (e) => {
    state.query = e.target.value
    renderList()
  }
  renderList()
}
handlers.sheetMode = (k) => {
  sheetState.mode = k
  jump(sheetUrl(k === 'papers' ? '' : k), true)
}
handlers.sheetReset = () => {
  Object.assign(sheetState, { query: '', year: '' })
  sheetHub()
}
handlers.sheetIntro = () =>
  pop(
    '怎样用原卷作答',
    `<div class="method">
<h3>对照原卷</h3><p>请看完整题干、图和全部选项，再按原卷要求作答。单选会自动替换上一项。多选逐个点亮，标注“可多选”时也可能只有一个选项正确。再次点击可取消。原卷与题图由外站提供，点击后联网打开。</p>
<h3>交卷后核对</h3><p>按题计数，所有选项完全一致才计对。少选、多选、选错或空题都需要订正。各省卷少选给分规则不同，这里只统计正确题数。</p>
<h3>单独安排复习</h3><p>错项和空题会进入错题本。重做正确后，按 1、3、7、14、30 天拉开间隔。原题实战、速练口述和四阶闯关分开记录。</p>
<h3>哪些题会入选</h3><p>只收录有对应题面和可核对字母答案的整卷选择题。部分卷面缺字、答案存疑、复合题及补充材料仅供研读，可在真题库查看。页面展示的题号以库内编号为准，学生版另有编号时按链接上的号码找。</p></div>`
  )
function syncSheetClock() {
  const live = liveSheet
  if (!live) return
  if (live.start) {
    const now = Date.now()
    live.r.elapsed += Math.max(0, now - live.start)
    live.start = now
  }
  if ($('sheetClock'))
    $('sheetClock').textContent = live.r.elapsed || live.start ? sheetClock(live.r.elapsed) : '计时'
}
function idleSheet() {
  const active = liveSheet
  if (!active?.start) return
  syncSheetClock()
  clearInterval(active.timer)
  active.start = 0
  if (db.sheets[active.id] === active.r) save()
  sheetClockButton()
}
function sheetClockButton() {
  if (!$('sheetClockButton')) return
  $('sheetClockButton').setAttribute('aria-pressed', String(!!liveSheet?.start))
  $('sheetClockButton').setAttribute('aria-label', liveSheet?.start ? '暂停计时' : '开始计时')
  $('sheetClockButton').innerHTML =
    icon(liveSheet?.start ? 'pause' : 'time', 16) + '<span id="sheetClock"></span>'
  syncSheetClock()
}
handlers.sheetTime = () => {
  const live = liveSheet
  if (!live) return
  if (live.start) idleSheet()
  else {
    live.start = Date.now()
    stashSheet()
    live.timer = setInterval(syncSheetClock, 500)
    sheetClockButton()
  }
}
function leaveSheet() {
  if (!liveSheet) return
  idleSheet()
  closePaperReader()
  liveSheet = null
}
window.addEventListener('pagehide', idleSheet)
function stashSheet() {
  const s = liveSheet
  if (!s || s.r.expected) return
  syncSheetClock()
  s.r.day = today()
  s.r.stamp = Date.now()
  db.sheets[s.id] = s.r
  save()
}
function sheetHead(r) {
  return `<div class="lessontrail sheet-trail">${btn(icon('back', 16) + '真题实战', sheetAct(''), 'text muted')}<div class="actions">
  ${btn(icon('sheet', 15) + '打印答题卡', 'sheetPrint', 'text')}${btn('规则', 'sheetIntro', 'text muted')}</div></div>
  <div class="rowhead sheet-title"><h1>${esc(sheetLabel(r.id))}</h1>
  ${btn('计时', 'sheetTime', 'text', 'id="sheetClockButton"')}</div>`
}
function sheetNumberGrid(r) {
  const p = sheetPapers.has(r.id)
  return `<div class="bubble-grid" role="group" aria-label="跳转题号">${r.keys
    .map((k, i) => {
      const v = r.answers[i],
        n = p ? pastItems[k].num : i + 1
      return btn(
        `<span>${n}</span><small>${v || '·'}</small>${r.mark[i] ? icon('flag', 12) : ''}`,
        'sheetGo:' + i,
        (v ? 'filled ' : '') + (r.mark[i] ? 'uncertain' : ''),
        `aria-current="${i === r.index}" aria-label="第 ${n} 题，${v ? '已选 ' + v : '未答'}${r.mark[i] ? '，已标记' : ''}"`
      )
    })
    .join('')}</div>`
}
// A single original has no neighbouring questions or answer grid to navigate.
// A full paper that happens to contain only one scored item keeps its context.
function singleOriginal(r) {
  return r.keys.length === 1 && r.id === 'one-' + r.keys[0]
}
function sheetExit(r) {
  return `<div class="sheet-exit">${btn(icon('pause', 15) + '保存退出', 'sheetLeave', 'text muted')}${btn(singleOriginal(r) ? '放弃本题' : '放弃本组', 'sheetDrop', 'text muted')}</div>`
}
function paintSheetTools() {
  const r = liveSheet.r
  if (singleOriginal(r)) return
  const { answered, total, marks } = countSheet(r)
  $('sheetMap').innerHTML =
    `<div class="rowhead"><h2>答题卡</h2><small role="status">已答 <b>${answered} / ${total}</b></small></div>
  <div class="sheet-meter"><i style="width:${(100 * answered) / total}%"></i></div>
  ${sheetNumberGrid(r)}
  <div class="sheet-nav">${btn('找空题 · ' + (total - answered), 'sheetJump:blank', 'text', answered === total ? 'disabled' : '')}${btn(icon('flag', 14) + '标记题 · ' + marks, 'sheetJump:flag', 'text', marks ? '' : 'disabled')}</div>
  ${btn('检查并交卷' + icon('arrow', 16), 'sheetEnd', 'btn primary')}
  ${sheetExit(r)}`
  $('sheetProgress').textContent = `${r.index + 1} / ${total}`
}
function paintBubbles() {
  const r = liveSheet.r,
    i = r.index
  const choices = r.answers[i]
  const mark = r.mark[i]
  $('sheetFlag').setAttribute('aria-pressed', String(mark))
  $('sheetFlag').innerHTML = icon('flag', 16) + (mark ? '已标记' : '标记')
  for (const b of $('sheetBubbles').children)
    b.setAttribute('aria-pressed', String(choices.includes(b.textContent)))
  physicsReader.paintSelection()
  $('sheetClear').disabled = !choices
  $('sheetPicked').textContent = choices ? '已选 ' + choices : '未选'
  paintSheetTools()
}
function sheetQuestion(focus = false) {
  const r = liveSheet.r,
    i = r.index,
    it = pastItems[r.keys[i]]
  const label = studentBooklet(it)?.label
  const single = singleOriginal(r)
  const tools = btn('标记', 'sheetFlag', 'text', 'id="sheetFlag"') + questionKitButton()
  const source = `<div class="sheet-from">${examSource(it)}${label && label !== String(it.num) ? '<small>按学生卷第 ' + label + ' 题作答</small>' : ''}</div>`
  if (!$('sheetTaskHead'))
    $('sheetTask').innerHTML = '<div id="sheetTaskHead"></div><div id="sheetSource"></div>'
  $('sheetTaskHead').innerHTML = single
    ? `<div class="single-source">${source}<div class="sheet-heading">${tools}</div></div>`
    : `<div class="sheet-heading"><span id="sheetProgress"></span><h2 tabindex="-1">${esc(examLabel(it))}</h2>${tools}</div>${source}`
  setupPaperReader(it)
  $('sheetAnswer').innerHTML = `
   <div class="bubble-head"><span id="sheetPicked" role="status"></span><small>${choiceFormat(it)} · 再点取消</small>${btn('清空', 'sheetClear', 'text muted', 'id="sheetClear"')}</div>
   <div id="sheetBubbles" role="group" aria-label="按原卷选择，再点一次取消">${sheetChoices.map((k) => btn(k, 'sheetPick:' + k, '')).join('')}</div>
   <div class="sheet-move">${single ? '' : btn(icon('back', 16) + '上一题', 'sheetGo:' + (i - 1), 'btn', i ? '' : 'disabled')}${i < r.keys.length - 1 ? action('下一题', 'sheetGo:' + (i + 1)) : action('检查并交卷', 'sheetEnd')}</div>
   <details class="sheet-scratch" ${r.work[i] ? 'open' : ''}><summary>${icon('pen', 16)}演算与思路${icon('down', 15)}</summary>
   <textarea id="sheetWork" rows="3" maxlength="360" aria-label="演算与思路" placeholder="记录关键关系或不确定的地方，交卷后可以回看。">${esc(r.work[i])}</textarea></details>
   ${single ? sheetExit(r) : ''}`
  $('sheetWork').oninput = (e) => {
    r.work[i] = e.target.value
    stashSheet()
  }
  paintBubbles()
  if (focus) {
    const el = $('sheetTask')
    el.querySelector('h2')?.focus({ preventScroll: true })
    if (el.getBoundingClientRect().top < 0 || innerWidth <= 800) el.scrollIntoView({ block: 'start' })
  }
}
function showSheet(r) {
  liveSheet = { r, id: r.id, timer: null, start: 0 }
  if (singleOriginal(r) && history.state?.sourceOpen === r.keys[0]) {
    const item = pastItems[r.keys[0]]
    if (chemistrySource(item)) liveSheet.photos = true
    else if (studentBooklet(item)) liveSheet.online = true
    // A later reload should not make a new external request.
    const { sourceOpen, ...rest } = history.state
    history.replaceState(rest, '')
  }
  $('app').innerHTML =
    sheetHead(r) +
    withdrawnNotes(r) +
    `
 <div class="sheet-layout">
 <section class="surface sheet-task" id="sheetTask"></section>
 <aside><section class="surface sheet-answer" id="sheetAnswer"></section>
 ${singleOriginal(r) ? '' : '<div class="surface sheet-map" id="sheetMap"></div><p class="sheet-hint">按 A – D 涂选，左右键换题。开启计时后，在其他标签页读原卷也会计时。</p>'}</aside></div>`
  sheetClockButton()
  sheetQuestion()
}
handlers.sheetGo = (index) => {
  const r = liveSheet?.r
  if (!r?.keys[+index]) return
  closePop()
  if (r.index === +index) {
    $('sheetTask').scrollIntoView({ block: 'start' })
    return
  }
  r.index = +index
  stashSheet()
  sheetQuestion(true)
}
handlers.sheetJump = (mode) => {
  const r = liveSheet?.r
  if (!r) return
  for (let j = 1; j <= r.keys.length; j++) {
    const i = (r.index + j) % r.keys.length
    if (mode === 'blank' ? !r.answers[i] : r.mark[i]) {
      closePop()
      if (i === r.index) $('sheetTask').scrollIntoView({ block: 'start' })
      else handlers.sheetGo(i)
      break
    }
  }
}
handlers.sheetPick = (k) => {
  const r = liveSheet?.r
  if (!r || !sheetChoices.includes(k)) return
  const v = r.answers[r.index]
  r.answers[r.index] = v.includes(k)
    ? v.replace(k, '')
    : choiceFormat(pastItems[r.keys[r.index]]) === '单选'
      ? k
      : [...v, k].sort().join('')
  stashSheet()
  paintBubbles()
}
handlers.sheetClear = () => {
  const r = liveSheet.r
  r.answers[r.index] = ''
  stashSheet()
  paintBubbles()
}
handlers.sheetFlag = () => {
  const r = liveSheet.r
  r.mark[r.index] = !r.mark[r.index]
  stashSheet()
  paintBubbles()
}
handlers.sheetLeave = () => {
  stashSheet()
  jump(sheetUrl(''))
}
handlers.sheetDrop = () => {
  const group = singleOriginal(liveSheet.r) ? '本题' : '本组'
  pop(
    '放弃' + group + '？',
    `<p>将清除${group}尚未提交的选项、标记和演算。已交卷的记录会保留。</p><div class="actions">${btn('继续作答', 'close', 'btn primary')}${btn('放弃' + group, 'dropNow', 'btn')}</div>`
  )
}
handlers.dropNow = () => {
  if (!liveSheet) return
  idleSheet()
  delete db.sheets[liveSheet.id]
  save()
  jump(sheetUrl(''), true)
}
handlers.sheetEnd = () => {
  const r = liveSheet?.r
  if (!r) return
  if (singleOriginal(r)) {
    const answer = r.answers[0]
    return pop(
      '确认交卷',
      `<p>${answer ? '你选了 ' + esc(answer) + '。交卷后无法改选。' : '这题还没作答。现在交卷会计入待订正。'}</p>
       <div class="actions">${btn(answer ? '返回修改' : '返回作答', 'close', 'btn')}${action('提交核对', 'sheetSubmit')}</div>`
    )
  }
  const { answered, total, blank, marks } = countSheet(r)
  pop(
    '确认交卷',
    `<p>已作答 ${answered} / ${total} 题。${blank ? `还有 ${blank} 道空题，提交后会计入待订正。` : ''}${marks ? `有 ${marks} 处标记。` : ''}</p>
 ${sheetNumberGrid(r)}<p class="sheet-hint">选择完全一致才计对，按题数核对。交卷后保留原作答，无法改选。</p>
 <div class="actions">${blank ? btn('回到空题', 'sheetJump:blank', 'btn') : ''}${marks ? btn('检查标记', 'sheetJump:flag', 'btn') : ''}${action('提交核对', 'sheetSubmit')}</div>`
  )
}
handlers.sheetSubmit = () => {
  if (!liveSheet || liveSheet.r.expected) return
  idleSheet()
  const stamp = gradeSheet(liveSheet.r)
  jump(sheetUrl('r' + stamp), true)
}
document.addEventListener('keydown', (e) => {
  if (
    !liveSheet ||
    e.isComposing ||
    e.repeat ||
    e.altKey ||
    e.shiftKey ||
    e.metaKey ||
    e.ctrlKey ||
    $('modal').open ||
    e.target.closest?.('input,textarea,select,[contenteditable],.source-grid,.math-scroll')
  )
    return
  if (/^[abcd]$/i.test(e.key)) handlers.sheetPick(e.key.toUpperCase())
  else if (['ArrowLeft', 'ArrowRight'].includes(e.key))
    handlers.sheetGo(liveSheet.r.index + (e.key === 'ArrowRight' ? 1 : -1))
  else return
  e.preventDefault()
})
function showSheetReport(r) {
  const { total, right, wrong, blank, marks, care } = countSheet(r)
  const rows = r.keys
    .map((key, i) => {
      const it = pastItems[key]
      const correct = r.answers[i] === r.expected[i]
      const status = correct
        ? '答对'
        : !r.answers[i]
          ? '未答'
          : [...r.answers[i]].every((k) => r.expected[i].includes(k))
            ? '少选'
            : [...r.expected[i]].every((k) => r.answers[i].includes(k))
              ? '多选'
              : '选错'
      const actual = db.originals[key]
      const related = it.ids.map((id) => bySkill[id])
      const plan = actual?.due ? (actual.due <= today() ? '今天到期' : dayStamp(actual.due) + ' 回顾') : ''
      const reason =
        stillScored(key) &&
        !correct &&
        actual &&
        !actual.correct &&
        actual.day === r.day &&
        actual.last === r.answers[i]
          ? `
     <div class="original-reason"><label>记下错因 <select data-mistake="${i}" aria-label="${esc(examLabel(it))}错因"><option value="">选择错因</option>
      ${errTypes.map((t) => `<option ${actual.reason === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>
      <p>${esc(obstacleTips[actual.reason] || '')}</p></div>`
          : ''
      return `<details class="sheet-record ${correct ? 'good' : 'bad'} ${r.mark[i] ? 'flagged' : ''}" ${total === 1 ? 'open' : ''}>
    <summary><span class="sheet-verdict">${status}</span>
    <span class="sheet-key"><b>${esc(examLabel(it))} ${r.mark[i] ? icon('flag', 14) : ''}</b><small>${esc(bySkill[it.ids[0]].name)}</small></span>
    <span class="sheet-mine"><small>作答</small>${esc(r.answers[i] || '—')}</span>
    <span class="sheet-correct"><small>参考</small>${esc(r.expected[i])}</span>${icon('down', 15)}</summary>
    <div class="sheet-details">
    <h3>${esc(it.task)}</h3>
    <div class="sheet-from">${examSource(it)}${stillScored(key) ? btn('再做这题', sheetAct('one-' + key), 'btn mini') : btn('读题与说明', itemAct(it), 'btn mini')}</div>
    ${r.work[i] ? `<div class="sheet-written"><small>我的演算与思路</small><p>${esc(r.work[i])}</p></div>` : ''}
    ${!stillScored(key) ? '<p>本题已改为研读题。上方保留当时的参考答案和成绩，不再安排计分重做。</p>' : answerLetters(it) !== r.expected[i] ? `<p>题库现已校订为 ${esc(answerLetters(it))}。上方保留原交卷时的参考答案。</p>` : ''}
    <div class="sheet-method">${examWalk(it) || paperDiagram(it)}<p>${esc(it.method)}</p></div>
    ${sourceCredit(it)}
    ${reason}
    <div class="sheet-after"><small>${esc(plan)}</small><div class="actions">${related.map((s) => btn(icon('book', 15) + esc(s.name), 'go:lesson/' + s.id, 'text')).join('')}${btn('练同类题' + icon('arrow', 15), 'learn:' + it.ids[0], 'text')}</div></div>
    </div></details>`
    })
    .join('')
  const retry = r.keys.some((key, i) => stillScored(key) && (r.mark[i] || r.answers[i] !== r.expected[i]))
  const subline = [
    dayLabel(r.day),
    r.elapsed ? '计时 ' + sheetClock(r.elapsed) : '',
    `错 ${wrong}　空 ${blank}　标记 ${marks}`,
  ]
    .filter(Boolean)
    .join('　·　')
  $('app').innerHTML = `
  <div class="lessontrail">${btn(icon('back', 16) + '真题实战', sheetAct(''), 'text muted')}<div class="actions">${btn(icon('sheet', 16) + '打印复盘', 'sheetPrint', 'text')}${btn('交卷记录', sheetAct('history'), 'text')}</div></div>
  <div class="sheet-banner sheet-result"><div class="sheet-accuracy"><b>${right}</b> / ${total}<small>完全答对</small></div><div><h1>${esc(sheetLabel(r.id))}</h1><p>${esc(subline)}</p></div>
  <div class="actions">${action(retry ? '重做错题与标记题' : r.id.startsWith('one-') ? '同类真题' : '综合选练', sheetAct(retry ? 'miss-' + r.sub + r.stamp : r.id.startsWith('one-') ? 'topic-' + pastItems[r.keys[0]].ids[0] : 'mix-' + r.sub))}</div></div>
  <div class="sheet-tools"><small>按题核对，不折算卷面分。点开每一题查看原卷、演算和速解。</small>
   ${
     total > 1
       ? `<div class="segments" id="resultTabs">${[
           ['all', '全部'],
           ['bad', '错题 ' + (wrong + blank)],
           ['flagged', '标记 ' + marks],
         ]
           .map(([k, name], i) =>
             btn(
               name,
               '',
               '',
               `data-filter="${k}" aria-pressed="${!i}" ${(i === 1 && !wrong && !blank) || (i === 2 && !marks) ? 'disabled' : ''}`
             )
           )
           .join('')}</div>`
       : ''
   }
  </div>
  ${withdrawnNotes(r)}<section class="surface sheet-records">${rows}</section>
  <div class="actions sheet-bottom">${r.keys.some(stillScored) ? btn('再做本组', sheetAct(sheetPapers.has(r.id) || r.id.startsWith('one-') ? r.id : 'again-' + r.sub + r.stamp), 'btn') : ''}${btn('查看待订正', sheetAct('errors'), 'btn')}${btn('复习计划' + icon('arrow', 15), 'go:review', 'text')}</div>`
  const records = [...document.querySelectorAll('.sheet-record')]
  if (total > 1 && care > 0)
    records.find((e) => e.classList.contains('bad') || e.classList.contains('flagged')).open = true
  for (const b of document.querySelectorAll('#resultTabs button')) {
    b.removeAttribute('data-act')
    b.classList.toggle('active', b.dataset.filter === 'all')
    b.onclick = () => {
      for (const e of $('resultTabs').children) {
        e.classList.toggle('active', e === b)
        e.setAttribute('aria-pressed', String(e === b))
      }
      for (const el of records)
        el.hidden = b.dataset.filter !== 'all' && !el.classList.contains(b.dataset.filter)
    }
  }
  for (const el of document.querySelectorAll('select[data-mistake]')) {
    const key = r.keys[+el.dataset.mistake]
    el.onchange = () => {
      const a = db.originals[key]
      if (!a || a.correct || a.day !== r.day || a.last !== r.answers[+el.dataset.mistake]) {
        toast('此题已有新的作答，请在最新记录中标注。')
        return
      }
      a.reason = el.value
      el.closest('.original-reason').querySelector('p').textContent = obstacleTips[el.value] || ''
      save()
    }
  }
}
handlers.sheetPrint = () => {
  const r = liveSheet?.r || db.sheetLog[args[1]?.slice(1)]
  if (!r) return
  const review = !!r.expected
  const label = review ? '原题复盘' : '原卷答题卡'
  const form = r.keys
    .map((k, i) => {
      const it = pastItems[k],
        book = studentBooklet(it)
      const locate = book
        ? `学生版第 ${book.location} 页 · ${book.label} 题`
        : `题面第 ${chemistrySource(it).page} 页`
      return `<div class="answer-print"><div><b>${i + 1}　${esc(examLabel(it))} · ${choiceFormat(it)}</b><br><small>${esc(locate)}</small></div>
   ${review ? `<b>作答 ${r.answers[i] || '—'}　参考 ${r.expected[i]}</b>` : '<span>▢ A　▢ B　▢ C　▢ D</span>　<small>□ 存疑</small>'}
   ${review ? `<div><p>${esc(it.task)}</p>${r.work[i] ? `<p>我的思路　${esc(r.work[i])}</p>` : ''}<p>速解　${esc(it.method)}</p></div>` : ''}</div>`
    })
    .join('')
  paperPreview(
    label,
    subjects[r.sub] + ' · ' + label,
    `<h2>${esc(sheetLabel(r.id))}</h2>
 <p>${review ? `完全答对 ${countSheet(r).right} / ${r.keys.length} 题　${esc(dayStamp(r.day, true))}` : '姓名　　　　　　　　用时　　　　请配合原卷，按单选或多选要求填涂。'}</p>${form}
 <footer>题号与学生版不同时，按小字中的页码和题号查找。${review ? '选项以交卷时的参考答案为准。' : '题目与选项见原卷。'}</footer>`
  )
}
pages.sheet = (sub, input) => {
  let id = ''
  try {
    id = decodeURIComponent(input || '')
  } catch {}
  if (!id || ['history', 'errors'].includes(id)) {
    if (!id) sheetState.mode = 'papers'
    if (sheetState.sub !== ss())
      Object.assign(sheetState, { sub: ss(), query: '', year: '', mode: id || 'papers' })
    return sheetHub()
  }
  if (/^r\d+$/.test(id)) {
    const r = db.sheetLog[id.slice(1)]
    if (r?.sub === ss()) return showSheetReport(r)
  } else {
    const d = Object.hasOwn(db.sheets, id) ? db.sheets[id] : newSheet(id, ss())
    if (d && d.sub === ss() && d.keys.every(knownChoice)) {
      const active = useCurrentKeys(d)
      if (active.keys.length) return showSheet(active)
      $('app').innerHTML =
        title('已改为研读题', '当前题组没有可计分题，演算和选项仍可在交卷记录中查看。') +
        withdrawnNotes(active) +
        btn('返回真题实战', sheetAct(''), 'btn')
      return
    }
  }
  $('app').innerHTML = blank(
    '这组题目前不可用',
    '当前可能没有待练题，或本机没有对应的历史记录。',
    '返回真题实战',
    sheetAct('')
  )
}
