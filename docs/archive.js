'use strict'
// A joint paper contributes once to the whole collection. Under a region filter
// it contributes once if that province is named in its title.
function provinceNames(region) {
  if (region.startsWith('浙江')) return ['浙江']
  if (region.startsWith('黑吉辽'))
    return ['黑龙江', '吉林', '辽宁', ...(/[蒙内]/.test(region) ? ['内蒙古'] : [])]
  if (region.startsWith('陕晋')) return ['陕西', '山西', '宁夏', '青海']
  return [region]
}
function inRegion(p, region) {
  return (
    !region ||
    (region.startsWith('@') ? provinceNames(p.region).includes(region.slice(1)) : region === p.region)
  )
}
function areaChoices(collection) {
  const names = [...new Set(collection.map((p) => p.region))].sort((a, b) => a.localeCompare(b, 'zh'))
  const combined = [...new Set(names.flatMap(provinceNames))]
    .sort((a, b) => a.localeCompare(b, 'zh'))
    .filter((t) => names.some((r) => r !== t && provinceNames(r).includes(t)))
  return [...combined.map((t) => ['@' + t, t + ' · 合计']), ...names.map((n) => [n, n])]
}
function paperSearch(it, query) {
  const fields = [
    examLabel(it),
    it.p.year + it.p.region + '卷' + it.num,
    it.key,
    ...provinceNames(it.p.region),
    it.task,
    it.method,
    ...it.ids.map((id) => bySkill[id].name),
  ]
  const scan = searchKey(fields.join(' '))
  return query.split(/\s+/).every((token) => scan.includes(searchKey(token)))
}
function supplementGroups() {
  const rows = fieldExamples.filter((it) => it.p.sub === ss())
  return [...new Set(rows.map((it) => it.p.id))]
    .map((key) => ({
      ...rows.find((it) => it.p.id === key).p,
      items: rows.filter((it) => it.p.id === key),
    }))
    .sort((a, b) => b.year - a.year || a.region.localeCompare(b.region, 'zh'))
}
function examViews() {
  const all = examView.mode === 'extra' ? supplementGroups() : papers.filter((p) => p.sub === ss())
  return all
}
function pager(n, index, size, code, label = '') {
  const pages = Math.ceil(n / size)
  if (pages <= 1) return label ? `<small>${esc(label)}</small>` : ''
  return `<div class="browse-pages">
 ${btn(icon('back', 16), code + ':' + (index - 1), '', `aria-label="上一页" ${index === 0 ? 'disabled' : ''}`)}
 <select data-pager="${esc(code)}" aria-label="跳到第几页">${Array.from({ length: pages }, (_, i) => `<option value="${i}" ${index === i ? 'selected' : ''}>${i + 1} / ${pages}</option>`).join('')}</select>
 ${btn(icon('arrow', 16), code + ':' + (index + 1), '', `aria-label="下一页" ${index >= pages - 1 ? 'disabled' : ''}`)}</div>`
}
document.addEventListener('change', (e) => {
  const el = e.target.closest?.('#examList [data-pager]')
  if (el) dispatch(el.dataset.pager + ':' + el.value, el)
})
const examTopicCache = new Map()
function topicBatch(s, index) {
  const sample = examTopicCache.get(s.id)
  if (!sample?.length) return '<p class="muted">当前筛选范围未单独记录这个考点。</p>'
  const { how, rows } = classifyTopic(sample, s.id)
  const count = rows.length,
    size = 5
  index = Math.max(0, Math.min(+index, Math.ceil(count / size) - 1))
  const controls = pager(count, index, size, 'topicTurn:' + s.id)
  const row = (value, label, selector) =>
    `<option value="${value}" ${selector === value ? 'selected' : ''}>${esc(label)}</option>`
  return `<div class="example-window" tabindex="-1"><div class="rowhead batch-head">
 <select aria-label="筛选本考点真题" data-range="${s.id}">${how.map(([k, label, list]) => row(k, label + ' · ' + list.length, examView.topicFilters[s.id] || 'all')).join('')}</select>
 ${controls}</div>
 ${rows
   .slice(index * size, (index + 1) * size)
   .map((it) => questionCard(it, s.id))
   .join('')}
 ${controls ? `<div class="rowhead batch-end">${btn('收起本考点' + icon('down', 15), 'foldTopic:' + s.id, 'text muted')}${controls}</div>` : ''}
 </div>`
}
function classifyTopic(list, id) {
  const how = [
    ['all', '全部关联', list],
    ['main', '主考点', list.filter((it) => !it.p.extra && it.ids[0] === id)],
    ['choice', '可实战', list.filter(answerLetters)],
    ['long', '综合题', list.filter((it) => it.level === 3)],
    [
      'lab',
      '实验相关',
      list.filter(
        (it) =>
          /实验|测定|测量|验证|仪器|滴定|装置|读数/.test(it.task) ||
          it.ids.some((t) => labTopics.some((l) => l.includes(t)))
      ),
    ],
    ['extra', '补充材料', list.filter((it) => it.p.extra)],
  ].filter(([key, _, arr]) => key === 'all' || arr.length)
  const option = how.find(([k]) => k === examView.topicFilters[id]) || how[0]
  examView.topicFilters[id] = option[0]
  return { how, rows: option[2] }
}
function bindTopicFilter(d) {
  const pick = d.querySelector('[data-range]')
  if (pick)
    pick.onchange = () => {
      examView.topicFilters[pick.dataset.range] = pick.value
      handlers.topicTurn(pick.dataset.range, '0')
    }
}
handlers.topicTurn = (id, n) => {
  const d = $('rank-' + id),
    from = d.querySelector('.example-window')
  if (!from) return
  from.outerHTML = topicBatch(bySkill[id], n)
  bindTopicFilter(d)
  const fresh = d.querySelector('.example-window')
  fresh.focus({ preventScroll: true })
  fresh.scrollIntoView({ block: 'start' })
}
handlers.foldTopic = (id) => {
  const el = $('rank-' + id)
  el.open = false
  el.firstElementChild.focus({ preventScroll: true })
  el.scrollIntoView({ block: 'start' })
}
function examPagePath(p) {
  history.replaceState(null, '', '#/' + itemPath(p))
  args = [p.sub, 'paper', encodeURIComponent(p.id)]
}
function listPapers(sample, query) {
  const v = examView,
    area = $('examList')
  if (!sample.length) {
    area.innerHTML = emptyExams()
    return
  }
  const focus = sample.find((p) => p.id === v.page) || sample[0]
  const chosen = !query
  const side = (p) =>
    btn(
      p.year + '　' + esc(p.region) + icon('right', 14),
      'examPaper:' + p.id,
      'book' + (chosen && focus === p ? ' active' : ''),
      `aria-pressed="${chosen && focus === p}"`
    )
  const menu = `<aside aria-label="试卷列表">${sample.map(side).join('')}</aside>`
  const whole = (p) => {
    const n = p.items.length
    const date = `${p.year} 年${esc(p.region)}${p.extra ? ' · 补充' : '卷'}`
    const kinds = [1, 2, 3].map((level) => p.items.filter((it) => it.level === level).length)
    return `<section class="surface paperbody"><div class="rowhead archive-title"><div><h2>${date}</h2>
   <small>${n} 题 · ${p.extra ? '不计入整卷统计' : '100 分'}${p.items.some((it) => it.split) ? ' · 部分题分均摊' : ''}</small></div>${!p.extra ? sheetButton(p) : ''}</div>
   <div class="paper-strip"><div>${kinds.map((num, i) => (num ? `<i class="difficulty${i}" style="flex:${num}"></i>` : '')).join('')}</div>
   <div>${kinds.map((num, i) => (num ? `<small><i class="difficulty${i}"></i>${difficulty[i + 1]} ${num}</small>` : '')).join('')}</div></div>
   <div class="paper-jumps" role="group" aria-label="跳到题号">${p.items.map((it, i) => btn(it.num, 'itemJump:' + i, '', `aria-label="第 ${it.num} 题"`)).join('')}</div>
   ${p.items.map((x) => questionCard(x)).join('')}
   <div class="rowhead paper-foot">${btn(icon('list', 15) + '回到题号', 'paperTop', 'text')}${sample.indexOf(p) < sample.length - 1 ? btn('下一卷' + icon('arrow', 15), 'examPaper:' + sample[sample.indexOf(p) + 1].id, 'text') : ''}</div></section>`
  }
  const matches = () => {
    const list = sample.flatMap((p) => p.items).filter((it) => paperSearch(it, query))
    if (!list.length) return emptyExams()
    const n = 10
    const page = Math.min(v.cursor, Math.ceil(list.length / n) - 1),
      controls = pager(list.length, page, n, 'searchPage')
    return `<section class="surface paperbody"><div class="rowhead"><h2>匹配 ${list.length} 题</h2>${controls}</div>
   ${list
     .slice(page * n, (page + 1) * n)
     .map((x) => questionCard(x))
     .join('')}
   ${controls ? `<div class="batch-end">${controls}</div>` : ''}</section>`
  }
  const previous = area.querySelector('aside')
  const position = previous ? [previous.scrollLeft, previous.scrollTop] : [0, 0]
  area.innerHTML = `<div class="papergrid">${menu}<div>${chosen ? whole(focus) : matches()}</div></div>`
  const nav = area.querySelector('aside')
  const current = nav.querySelector('.active')
  nav.scrollLeft = position[0]
  nav.scrollTop = position[1]
  if (current) {
    const a = nav.getBoundingClientRect(),
      b = current.getBoundingClientRect()
    if (b.left < a.left || b.right > a.right) nav.scrollLeft += b.left - a.left - (a.width - b.width) / 2
    if (b.top < a.top || b.bottom > a.bottom) nav.scrollTop += b.top - a.top - (a.height - b.height) / 2
  }
}
handlers.itemJump = (i) => {
  const entry = document.querySelectorAll('.paperbody [data-paper]')[+i]
  if (!entry) return
  entry.tabIndex = -1
  entry.focus({ preventScroll: true })
  entry.scrollIntoView({ block: 'start' })
}
handlers.paperTop = () => $('examList').scrollIntoView({ block: 'start' })
handlers.searchPage = (i) => {
  examView.cursor = +i
  examIndex()
  handlers.paperTop()
}
function savedPapers(query) {
  const list = selectedItems().filter((it) => db.examStudy[it.key] === 1)
  const drafts = unfinishedOriginals()
  const matches = list.filter((it) => paperSearch(it, query))
  const n = 8,
    index = Math.max(0, Math.min(examView.cursor, Math.ceil(matches.length / n) - 1))
  const controls = pager(matches.length, index, n, 'searchPage')
  const recent = drafts.length
    ? `<details class="surface sheet-drafts study-drafts"><summary>未核对的第一步 · ${drafts.length}${icon('down', 15)}</summary>${drafts.map((it) => btn(`<div><b>${esc(examLabel(it))}</b><small>${esc(it.task)}</small></div>${icon('right', 15)}`, itemAct(it), 'reportrow')).join('')}</details>`
    : ''
  return (
    recent +
    (matches.length
      ? `<section class="surface paperbody">${controls ? `<div class="rowhead"><small>待回想 · ${matches.length} 题</small>${controls}</div>` : ''}${matches
          .slice(index * n, (index + 1) * n)
          .map((it) => questionCard(it))
          .join('')}${controls ? `<div class="batch-end">${controls}</div>` : ''}</section>`
      : list.length
        ? emptyExams()
        : blank(
            '暂无待回想的真题',
            '打开真题速解，选择“再想一遍”后，就会收在这里。',
            '浏览整卷',
            'examMode:papers'
          ))
  )
}
