'use strict'
const modeInfo = {
  stage: ['阶段复习', '按学校进度，混合概念、计算和变式。可以逐题核对，也可以交卷后再看答案。', 'calendar'],
  one: ['一轮复习', '同一考点先做基础题，再做进阶题。对照两题，找出仍能使用原方法的条件。', 'book'],
  two: ['二轮复习', '混排跨章和深入题，限时独立作答。交卷前可改答案，交卷后再核对纸笔题。', 'flag'],
}
function priorityFor(q, focus = 'balance') {
  const a = stat(q),
    s = q.s
  const wrong = missed(q),
    postponed = due(q),
    isTransfer = q.level === 4 && !a.attempts
  const obstacle = wrong ? 130 : a.help ? 75 : 0
  const overdue = postponed ? 48 + Math.min(32, Math.max(0, today() - (a.due ?? firstSeen(s) + 7))) : 0
  const evidence =
    (db.probes[s.id]?.weak ? 20 : 0) +
    (db.seen[s.id] === 1 ? 12 : 0) +
    (db.focus[ss()]?.includes(s.id) && !complete(s) ? 10 : 0)
  const fresh = !a.attempts ? (focus === 'fresh' ? 160 : 17) : a.day === today() && won(q) ? -20 : 0
  const exam = (focus === 'key' ? 0.84 : 0.32) * examScore(s)
  const base = obstacle + overdue + evidence + fresh + exam + (isTransfer && postponed ? 42 : 0)
  return base
}
function smart(qs, n, focus = 'balance') {
  const list = shuffle(qs).sort((a, b) => priorityFor(b, focus) - priorityFor(a, focus))
  const selected = [],
    covered = new Set()
  for (const q of list)
    if (!covered.has(q.s)) {
      covered.add(q.s)
      selected.push(q)
    }
  return [...selected, ...list.filter((q) => !selected.includes(q))].slice(0, n)
}
// Scope is a list of chapter objects. Never reach outside it to fill a paper.
function selectionPool(k, chs, focus = 'balance') {
  const all = chs.flatMap((c) => c.list).filter((s) => !s.custom)
  const list = all.filter((s) => focus !== 'key' || s.priority === 1)
  const filtered =
    focus === 'weak'
      ? list.filter(
          (s) =>
            s.qs.some((q) => missed(q) || stat(q).help) ||
            (s.transfer && (missed(s.transfer) || stat(s.transfer).help)) ||
            db.seen[s.id] === 1 ||
            db.probes[s.id]?.weak
        )
      : list
  const pool = filtered.flatMap((s) => s.qs)
  if (k === 'stage') return pool.filter((q) => q.level <= 2)
  if (k === 'one') return pool
  // Save the first encounter with the delayed problem until a whole week has passed.
  const transfer = filtered.map((s) => s.transfer).filter((q) => q && firstSeen(q.s) + 7 <= today())
  return [...pool.filter((q) => q.level >= 2), ...transfer]
}
function buildSelection(k, pool, limit, focus = 'balance', avoid = new Set()) {
  if (!pool.length) return []
  const count = Math.min(pool.length, limit)
  const priority = new Map(
    shuffle(pool).map((q) => [q, priorityFor(q, focus) + Math.random() * 6 - (avoid.has(q.key) ? 36 : 0)])
  )
  const top = (a, b) => priority.get(b) - priority.get(a)
  const unique = [...new Set(pool.map((q) => q.s))]
  if (k === 'one') {
    // Pair foundations and applications of the same idea. If there is only one model,
    // form its second non-overlapping pair before leaving any spaces empty.
    const batches = []
    for (const s of unique) {
      const low = pool.filter((t) => t.s === s && t.level <= 1).sort(top)
      const high = pool.filter((t) => t.s === s && t.level >= 2).sort(top)
      for (let j = 0; j < Math.min(low.length, high.length); j++) {
        const pair = [low[j], high[j]]
        batches.push({
          s,
          j,
          pair,
          score:
            Math.max(...pair.map((q) => priority.get(q))) +
            Math.min(...pair.map((q) => priority.get(q))) * 0.25,
        })
      }
    }
    return batches
      .sort((a, b) => a.j - b.j || b.score - a.score)
      .flatMap((e) => e.pair)
      .slice(0, count)
  }
  const result = [],
    byBook = new Map(),
    byChapter = new Map(),
    bySkill = new Map(),
    byType = new Map()
  const countOf = (map, key) => map.get(key) || 0
  const add = (map, key) => map.set(key, countOf(map, key) + 1)
  const used = new Set()
  for (let i = 0; i < count; i++) {
    const target = k === 'stage' ? [0, 1, 2, 1][i % 4] : [2, 3][i % 2]
    const merit = (q) => {
      const match = q.level === target || (target === 2 && q.level === 4)
      return (
        priority.get(q) +
        (match ? 37 : 0) -
        18 * countOf(byBook, q.s.ch.i) -
        39 * countOf(byChapter, q.s.code) -
        110 * countOf(bySkill, q.s.id) -
        12 * countOf(byType, q.type)
      )
    }
    const candidates = pool.filter((q) => !used.has(q))
    const next = candidates.reduce((a, b) => (merit(b) > merit(a) ? b : a))
    used.add(next)
    result.push(next)
    add(bySkill, next.s.id)
    add(byChapter, next.s.code)
    add(byBook, next.s.ch.i)
    add(byType, next.type)
  }
  return k === 'two' ? shuffle(result) : result
}
const courseChapters = () => Object.values(chapters).filter((ch) => ch.sub === ss())
function plannedChapters() {
  const scope = $('scope').value,
    available = courseChapters()
  if (scope === 'specific')
    return Array.from(
      $('chapterChoice').querySelectorAll('[data-select-chapter]:checked'),
      (el) => chapters[el.value]
    )
  if (scope === 'current') {
    const last = rangeEnd(ss(), currentScope())
    return available.filter((c) => c.code <= last)
  }
  if (scope === 'main') return mainChapters(ss())
  if (scope === 'comp') return available.filter((c) => c.book.startsWith('必修'))
  const code = $('pickChapter')?.value
  return available.filter((c) => c.i === +scope && (!code || c.code === code))
}
function poolFor(k) {
  return selectionPool(k, plannedChapters(), $('intent').value)
}
function selectionHome() {
  const available = courseChapters()
  const ch = available.filter((c) => String(c.i) === $('scope').value)
  if ($('scope').value === 'specific') {
    const learned = rangeEnd(ss(), currentScope())
    $('chapterChoice').innerHTML =
      `<details class="select-chapters" open><summary><span id="chapterLabel">勾选章节</span>${icon('down', 15)}</summary>
      <div class="chapter-shelf">${books[ss()]
        .map(
          ([title], i) => `<div><b>${esc(title)}</b>
       ${available
         .filter((c) => c.i === i)
         .map(
           (c) =>
             `<label class="toggle"><input type="checkbox" value="${c.code}" data-select-chapter ${learned === c.code ? 'checked' : ''}>${esc(c.title)}</label>`
         )
         .join('')}</div>`
        )
        .join('')}</div></details>`
  } else
    $('chapterChoice').innerHTML = ch.length
      ? `<label class="field">指定章节<select id="pickChapter">
      <option value="">整册</option>${ch.map((c) => `<option value="${c.code}">${esc(c.title)}</option>`).join('')}</select></label>`
      : ''
}
let previewPlan
function selectionSummary(k, qs) {
  if (!qs.length)
    return `<p role="status">${!plannedChapters().length ? '请至少勾选一章。' : '所选范围内没有匹配的考点。试试按薄弱与考频组卷。'}</p>`
  const models = new Set(qs.map((q) => q.s.id))
  const chapterCount = new Set(qs.map((q) => q.s.code)).size
  const types = ['pick', 'number', 'written']
    .map((type) => qs.filter((q) => q.type === type))
    .filter((group) => group.length)
  const need = qs.filter((q) => missed(q) || stat(q).help).length
  let note =
    k === 'one'
      ? `共 ${qs.length / 2} 对题，每对都从同一考点的基础题过渡到进阶题。`
      : k === 'two'
        ? '作答时隐藏考点，退出后继续计时，超时仍可完成。'
        : '交卷模式可在作答时标记和改答。'
  if (qs.length < +$('quantity').value) note = '已选入范围内全部可用题。' + note
  return `<div class="selection-head"><b>${qs.length} 题　·　${chapterCount} 章　·　${models.size} 个考点</b>
    ${btn(icon('repeat', 15) + '换一组', 'reshuffle:' + k, 'text')}</div>
    <p class="selection-types">${types.map((group) => `${label(group[0])} ${group.length}`).join('　')}${need ? '　需补练 ' + need : ''}</p>
    <p class="muted">${esc(note)}</p>`
}
function planSelection(mode, replace = false) {
  const ch = plannedChapters()
  if ($('chapterLabel')) $('chapterLabel').textContent = '已选 ' + ch.length + ' 章'
  const focus = $('intent').value
  const pool = selectionPool(mode, ch, focus)
  const last = replace ? previewPlan.qs : []
  const qs = buildSelection(mode, pool, +$('quantity').value, focus, new Set(last.map((q) => q.key)))
  if (replace && qs.length > 1 && qs.every((q, i) => q === last[i]))
    qs.push(...qs.splice(0, mode === 'one' ? 2 : 1))
  previewPlan = { mode, sub: ss(), qs }
  $('count').innerHTML = selectionSummary(mode, qs)
  for (const b of $('planActions').querySelectorAll('button')) b.disabled = !qs.length
}
handlers.reshuffle = (mode) => planSelection(mode, true)
handlers.config = (k) => {
  const [name, desc] = modeInfo[k]
  const range = rangeName(ss(), currentScope())
  const opts = [
    ['current', '当前进度 · ' + range],
    ['main', '全部主线'],
    ['comp', '全部必修'],
    ['specific', '自行勾选章节'],
    ...books[ss()].map(([b], i) => [String(i), b]),
  ]
  pop(
    name,
    `<div class="paper-config">
    <p>${esc(desc)}</p>
    <label class="field">复习范围<select id="scope">${opts.map(([v, b]) => `<option value="${v}" ${v === (k === 'stage' ? 'current' : 'main') ? 'selected' : ''}>${esc(b)}</option>`).join('')}</select></label>
    <div id="chapterChoice"></div>
    <label class="field">优先练什么<select id="intent">
      <option value="balance">按薄弱与考频</option>
      <option value="weak">只练薄弱考点</option>
      <option value="key">只练主攻考点</option>
      <option value="fresh">优先做没练过的题</option>
    </select></label>
    <div class="selection-amount">
      <label class="field">组卷数量<select id="quantity">${[4, 8, 12, 16, 20].map((n) => `<option value="${n}" ${n === 8 ? 'selected' : ''}>${n} 题</option>`).join('')}</select></label>
      ${
        k === 'two'
          ? `<label class="field">建议用时<select id="target">${[10, 20, 30, 40, 60, 75, 90].map((n) => `<option value="${60 * n}" ${n === 20 ? 'selected' : ''}>${n} 分钟</option>`).join('')}</select></label>`
          : k === 'stage'
            ? `<label class="field">反馈方式<select id="feedbackMode"><option value="step">逐题核对</option><option value="paper">整卷交卷</option></select></label>`
            : ''
      }
    </div>
    <div id="count" aria-live="polite"></div>
    <div class="actions" id="planActions">${btn(icon('sheet', 16) + '纸笔版', 'paperPlan:' + k, 'btn')}${action('开始复习', 'assemble:' + k)}</div>
   </div>`
  )
  $('modal').classList.add('plan-dialog')
  $('modal').querySelector('.paper-config').onchange = (e) => {
    if (e.target === $('scope')) selectionHome()
    if (e.target.id !== 'target' && e.target.id !== 'feedbackMode') planSelection(k)
  }
  planSelection(k)
}
handlers.assemble = (k) => {
  const qs = previewPlan?.sub === ss() && previewPlan?.mode === k ? previewPlan.qs : []
  if (!qs.length) return
  const delayed = k === 'two' || $('feedbackMode')?.value === 'paper'
  start(qs, k, modeNames[k], k === 'two' ? +$('target').value : 0, null, delayed)
}
handlers.paperPlan = (k) => {
  if (previewPlan?.mode === k && previewPlan?.sub === ss()) worksheet(previewPlan.qs, modeNames[k])
}
