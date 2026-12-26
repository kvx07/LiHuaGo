'use strict'
;
// handbook.js
'use strict'
// The index can follow a curriculum clause, a lesson or a chapter. An exam rank
// belongs to the linked lesson; it is never inferred for a smaller entry.
let guideBrowse
const guideFacets = { all: '全部', due: '到期', wrong: '待辨析', flag: '书签', new: '未测' }
const guideUrl = (sub = ss(), list = '', filter = '') =>
  'handbook/' + sub + (list ? '/' + list : '') + (filter ? '/' + filter : '')
const guidePage = (sub, params = {}) => guideUrl(sub, 'find', new URLSearchParams(params).toString())
const guideModuleKey = (l) =>
  l.code === 'CB' ? 'CB' : ['CA', 'CS', 'CO'].includes(l.code) ? l.code : l.code + l.id[2]
function guideModulesFor(sub) {
  const groups = new Map()
  const labels = {
    PB1: '必修一',
    PB2: '必修二',
    PB3: '必修三',
    PS1: '选择性必修一',
    PS2: '选择性必修二',
    PS3: '选择性必修三',
    PX1: '选修一 · 物理学与社会发展',
    PX2: '选修二 · 物理学与技术应用',
    PX3: '选修三 · 近代物理学初步',
    CB: '化学必修',
    CX1: '选修一 · 实验化学',
    CX2: '选修二 · 化学与社会',
    CX3: '选修三 · 发展中的化学科学',
  }
  for (const l of guidePool(sub)) {
    const key = guideModuleKey(l)
    if (!groups.has(key)) groups.set(key, labels[key] || l.tag)
  }
  return groups
}
function guideParams(sub, raw = '') {
  const q = new URLSearchParams(raw),
    book = q.get('b') || '',
    target = q.get('x') || '',
    facet = q.get('f')
  return {
    scope: guideModulesFor(sub).has(book) || book === 'current' ? book : '',
    target:
      (bySkill[target]?.sub === sub && !bySkill[target].custom) ||
      chapters[target]?.sub === sub ||
      curriculumGuide[target]?.ref?.[0] === sub
        ? target
        : '',
    term: (q.get('q') || '').slice(0, 90),
    facet: Object.hasOwn(guideFacets, facet) ? facet : 'all',
    page: /^[0-9]{1,3}$/.test(q.get('p')) ? +q.get('p') : 0,
  }
}
function guideQuery(st) {
  const q = new URLSearchParams()
  if (st.scope) q.set('b', st.scope)
  if (st.target) q.set('x', st.target)
  if (st.term.trim()) q.set('q', st.term.trim())
  if (st.facet !== 'all') q.set('f', st.facet)
  if (st.page) q.set('p', st.page)
  return q.toString()
}
function guideNormal(s) {
  return searchKey(s)
    .replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (d) => '₀₁₂₃₄₅₆₇₈₉'.indexOf(d))
    .replace(/[−–—]/g, '-')
    .replace(/[*×·_^{}]/g, '')
    .replaceAll('μ', 'u')
    .replaceAll('ω', 'omega')
    .replaceAll('λ', 'lambda')
    .replaceAll('π', 'pi')
    .replaceAll('σ', 'sigma')
}
const guideIndex = new Map()
function guideHits(l, terms) {
  if (!terms.length) return 1
  if (!guideIndex.has(l))
    guideIndex.set(
      l,
      [
        l.name + ' ' + l.id,
        l.statement,
        l.why + ' ' + l.limit,
        l.task.prompt + ' ' + l.task.explanation,
        l.s.name +
          ' ' +
          l.s.id +
          ' ' +
          l.s.ch.title +
          ' ' +
          l.s.ch.book +
          ' ' +
          l.ref.heading +
          ' ' +
          l.ref.ref +
          ' ' +
          l.tag,
        [searchNames[l.s.code], modelAliases[l.s.id]].filter(Boolean).join(' '),
      ].map(guideNormal)
    )
  const strings = guideIndex.get(l)
  let v = 0
  for (const term of terms) {
    const i = strings.findIndex((s) => s.includes(term))
    if (i < 0) return 0
    v += [15, 10, 7, 5, 3, 1][i]
  }
  return v
}
function guideResults(st, sub = ss()) {
  const allowed = st.scope === 'current' ? new Set(guidePracticeSet(sub)) : null
  const terms = st.term.trim().split(/\s+/).filter(Boolean).map(guideNormal).filter(Boolean)
  const hits = new Map()
  const base = guidePool(sub).filter((l) => {
    if (st.target && ![l.s.id, l.s.code, l.ref.ref].includes(st.target)) return false
    if (allowed ? !allowed.has(l) : st.scope && guideModuleKey(l) !== st.scope) return false
    hits.set(l, guideHits(l, terms))
    return hits.get(l) > 0
  })
  const groups = {
    all: base,
    wrong: base.filter(leafFailed),
    due: base.filter(leafDue),
    flag: base.filter((l) => leafLog(l).flag),
    new: base.filter((l) => !leafLog(l).tries),
  }
  const list = groups[st.facet]
  list.sort(
    (a, b) =>
      hits.get(b) - hits.get(a) ||
      (st.facet === 'due' ? leafLog(a).due - leafLog(b).due : 0) ||
      (st.scope === 'current' ? byFocus(a.s, b.s) : 0) ||
      a.ref.page - b.ref.page ||
      a.id.localeCompare(b.id)
  )
  // Alphabetical module keys do not follow the printed chemistry sequence.
  return { list, groups }
}
function leafBanner(l, clock = false) {
  const r = leafLog(l)
  if (leafFailed(l)) return `<span class="rust">${icon('repeat', 14)}待辨析</span>`
  if (leafDue(l)) return `<span class="rust">${icon('time', 14)}到期</span>`
  if (r.tries) return `<span>${icon('check', 14)}${clock ? dayStamp(r.due) + ' 回顾' : '已答对'}</span>`
  return `<small>${r.read ? '已读' : '未测'}</small>`
}
function leafSave(l) {
  const on = !!leafLog(l).flag
  return btn(
    icon('bookmark', 18),
    'leafSave:' + l.id,
    'ico leaf-save' + (on ? ' starred' : ''),
    `aria-pressed="${on}" aria-label="${on ? '移除' : '添加'}书签 · ${esc(plainMath(l.name))}" title="${on ? '移除' : '添加'}书签"`
  )
}
handlers.leafSave = (id, el) => {
  const rec = (db.guideLog[id] ??= {})
  rec.flag = !rec.flag
  save()
  if ($('guideHits')) updateGuide()
  else el.outerHTML = leafSave(handbook[id])
  toast(rec.flag ? '已加入知识手册的书签。' : '已移除这条书签。')
}
const guideTitle = (st) => {
  const t = st.target
  if (t) return bySkill[t]?.name || chapters[t]?.title || curriculumGuide[t].heading
  if (st.scope === 'current') return rangeName(ss(), currentScope())
  return guideModulesFor(ss()).get(st.scope) || '全部模块'
}
function guideCaption(st) {
  return [guideTitle(st), st.term.trim(), st.facet === 'all' ? '' : guideFacets[st.facet]]
    .filter(Boolean)
    .join(' · ')
    .slice(0, 96)
}
function guideTime(sub = ss()) {
  const recent = guidePool(sub)
    .filter((l) => leafLog(l).read)
    .sort((a, b) => leafLog(b).read - leafLog(a).read)[0]
  return recent
    ? btn(
        `上次读到　${esc(recent.name)}${icon('right', 14)}`,
        'go:' + guideUrl(sub, recent.id),
        'text guide-resume'
      )
    : ''
}
function guideSelect(st, sub) {
  const option = (val, label) =>
    `<option value="${esc(val)}" ${st.scope === val ? 'selected' : ''}>${esc(label)}</option>`
  const rows = guideModulesFor(sub)
  return `<select id="guideScope" aria-label="按学习范围或课标模块筛选">${option('', '全部模块')}${option('current', '在学范围 · ' + rangeName(sub, currentScope()))}${Array.from(rows, ([id, label]) => option(id, label)).join('')}</select>`
}
function guideFilter(st) {
  const x = st.target
  if (!x) return ''
  const label = guideTitle(st)
  return `<div class="guide-target" id="guideTarget">${pixelArt(bySkill[x]?.code || chapters[x]?.code || 'book', 29)}
         <b>${esc(label)}</b><div class="spacer"></div>${btn('清除限定' + icon('x', 15), 'guideUnlink', 'text')}</div>`
}
function guideHub(sub, raw = '') {
  const st = (guideBrowse = guideParams(sub, raw))
  const bank = guidePool(sub)
  const n = bank.filter((l) => leafLog(l).tries).length
  $('app').innerHTML = `${title(
    subjects[sub] + '知识手册',
    '共 ' + bank.length + ' 条　·　已自测 ' + n + ' 条',
    `<div class="actions">${btn(icon('map', 16) + '关卡地图', 'go:course', 'text')}${btn(icon('book', 16) + '课标索引', 'guideContents', 'btn')}</div>`
  )}
    <div class="guide-search">
      <label class="search">${icon('search')}<input type="search" id="guideInput" maxlength="90" autocomplete="off" aria-label="搜索知识手册" placeholder="${sub === 'P' ? '搜概念或公式，如 动量 反弹、BLv' : '搜物质或题型，如 Fe3+、酯 水解'}"></label>
      ${guideSelect(st, sub)}
    </div>
    ${guideFilter(st)}
    <div class="guide-index"><aside>
      <div class="surface guide-lens">
        <div id="guideTabs" role="group" aria-label="按自测状态筛选"></div>
        <div id="guideTry"></div>
      </div>
      ${guideTime(sub)}
      <details class="guide-cred"><summary>内容与排期说明${icon('down', 14)}</summary>${guideMethod(sub)}</details>
    </aside>
    <section class="surface" id="guideHits" aria-label="知识点检索"></section></div>`
  const input = $('guideInput')
  input.value = st.term
  input.oninput = () => {
    st.term = input.value
    st.page = 0
    updateGuide()
  }
  input.onkeydown = (e) => {
    if (e.key === 'Enter' && !e.isComposing) $('guideHits').querySelector('a')?.focus()
  }
  $('guideScope').onchange = (e) => {
    st.page = 0
    st.scope = e.target.value
    st.target = ''
    $('guideTarget')?.remove()
    updateGuide()
  }
  updateGuide(false)
}
function guideMethod(sub) {
  return `<p>按《普通高中${subjects[sub]}课程标准（2017 年版 2020 年修订）》的${sub === 'P' ? '内容要求' : '主题与二级条目'}编排，用原创短题检查易错条件。选修供拓展，考试范围以当地要求为准。课标模块与教材册次可能不同。</p>
    <p>“在学范围”按题目需要的知识筛选必修与选择性必修，参照近五年样卷中的关卡考频、分值和估计难度排序。单条知识点不另计考频。</p>
    <p>答错后进入“易混判断”。先读再做的随堂题答对后，次日再测。合上讲解独立答对，间隔逐步增至 1、3、7、14、30 天。提前重做或当天重做都不会延长间隔。每科保留最近一组自测结果。</p>
    <a target="_blank" rel="noopener noreferrer" href="https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html">查看教育部课标原文 ${icon('external', 14)}</a>`
}
function guidePager(page, count) {
  if (count < 2) return ''
  return `<div class="browse-pages">
      ${btn(icon('back', 16), 'guideTurn:-1', '', 'aria-label="上一页"' + (page ? '' : ' disabled'))}
      <label><select class="guide-pages" aria-label="选择页码">${Array.from({ length: count }, (_, i) => `<option value="${i}"${i === page ? ' selected' : ''}>${i + 1} / ${count}</option>`).join('')}</select></label>
      ${btn(icon('arrow', 16), 'guideTurn:1', '', 'aria-label="下一页"' + (page === count - 1 ? ' disabled' : ''))}
    </div>`
}
function guideRows(st, list, raw) {
  return list
    .map((l) => {
      const extended = ['PX', 'CX'].includes(l.code)
      return `<article class="guide-row">
      <a href="#/${esc(guideUrl(l.sub, l.id, raw || 'p=0'))}">${pixelArt(l.s.code, 34)}
      <span class="guide-item"><small>${esc(extended ? l.tag + ' · ' + l.ref.heading : l.s.ch.title + ' · ' + l.s.name)}</small><b>${esc(l.name)}</b></span>
      <span class="guide-status">${leafBanner(l)}</span></a>
      ${leafSave(l)}</article>`
    })
    .join('')
}
function updateGuide(replace = true) {
  const st = guideBrowse
  const { list, groups } = guideResults(st)
  const n = list.length,
    pageCount = Math.ceil(n / guidePerPage)
  st.page = Math.max(0, Math.min(st.page, pageCount - 1))
  const raw = guideQuery(st)
  if (replace) history.replaceState(history.state, '', '#/' + guideUrl(ss(), 'find', raw))
  const page = list.slice(guidePerPage * st.page, guidePerPage * (st.page + 1))
  st.visible = page
  st.list = list
  $('guideTabs').innerHTML = Object.entries(guideFacets)
    .map(([k, label]) =>
      btn(
        `${icon({ all: 'layers', wrong: 'repeat', due: 'time', flag: 'bookmark', new: 'eye' }[k], 16)}<span>${label}</span><small>${groups[k].length}</small>`,
        'guideFacet:' + k,
        '',
        `aria-pressed="${st.facet === k}"`
      )
    )
    .join('')
  const run = db.recitals[ss()],
    last = db.guideRecaps[ss()]
  const [pool, , current] = guideQuickPool(st)
  const label = (run ? '另选' : current ? '在学抽测' : '抽测') + ' ' + Math.min(pool.length, 8) + ' 题'
  $('guideTry').innerHTML = `
      ${run ? btn(`继续自测　${run.picks.length} / ${run.keys.length}${icon('arrow', 15)}`, 'go:recite/' + ss(), 'btn primary') : ''}
      ${pool.length ? btn(label + icon('play', 15), 'guideQuick', run ? 'btn' : 'btn primary') : ''}
      ${n > 1 ? btn('自选题量与范围' + icon('down', 14), 'guideChoose', 'text') : ''}
      ${last ? btn('上次自测　' + last.picks.filter((k, i) => handbook[last.keys[i]].task.key === k).length + ' / ' + last.keys.length + icon('right', 14), 'go:recite/' + ss() + '/last', 'text') : ''}
    `
  const heading = `<div class="guide-caption"><div aria-live="polite"><b>${esc(st.target ? '关联内容' : guideTitle(st))}</b>　<small>${n} 条</small></div>${guidePager(st.page, pageCount)}</div>`
  $('guideHits').innerHTML =
    heading +
    (n
      ? `
      <div class="guide-lines">${guideRows(st, page, raw)}</div>
      <div class="guide-print">${btn(icon('sheet', 16) + '打印本页 ' + page.length + ' 题', 'guidePrint', 'text')}
      ${btn('自测本页' + icon('right', 14), 'guidePageTest', 'text')}</div>`
      : blank('这个范围内没有匹配项', '可换个关键词，或清除当前筛选。', '重置筛选', 'go:handbook/' + ss()))
  for (const el of $('guideHits').querySelectorAll('.guide-pages')) el.onchange = () => guideToPage(+el.value)
}
handlers.guideUnlink = () => {
  guideBrowse.target = ''
  guideBrowse.page = 0
  $('guideTarget')?.remove()
  updateGuide()
}
function guideToPage(p) {
  guideBrowse.page = p
  updateGuide()
  $('guideHits').scrollIntoView({ block: 'start' })
  $('guideHits').querySelector('a')?.focus({ preventScroll: true })
}
handlers.guideTurn = (k) => guideToPage(guideBrowse.page + Number(k))
handlers.guideFacet = (k) => {
  guideBrowse.facet = k
  guideBrowse.page = 0
  updateGuide()
  $('guideTabs').querySelector('[aria-pressed=true]')?.focus({ preventScroll: true })
}
handlers.guideContents = () => {
  const bank = guidePool()
  const row = (l) =>
    `<div><p>${esc(l.ref.heading)}　·　第 ${l.ref.page} 页</p>${[...l.ref.items]
      .sort()
      .map((id) =>
        btn(esc(handbook[id].name) + icon('right', 14), 'go:' + guideUrl(ss(), id, 'x=' + l.ref.ref), 'text')
      )
      .join('')}</div>`
  const content = Array.from(guideModulesFor(ss()), ([key, name]) => {
    const entries = bank.filter((l) => guideModuleKey(l) === key).sort((a, b) => a.id.localeCompare(b.id))
    return `<details><summary>${esc(name)}　<small>${entries.length} 条</small>${icon('down', 15)}</summary>
        <div class="guide-chapter">${btn('查看本模块' + icon('arrow', 15), 'go:' + guidePage(ss(), { b: key }), 'text')}
        ${entries
          .filter((l) => l.ref.items[0] === l.id)
          .map((l) => row(l).replace('<p>', '<p>' + l.ref.ref.slice(2) + '　'))
          .join('')}</div></details>`
  }).join('')
  pop(
    subjects[ss()] + '课标索引',
    `<div class="guide-contents"><p>按课标目录查找。页码对应内容要求或主题起始页。</p>${content}
      <div class="guide-cred">${guideMethod(ss())}</div></div>`
  )
}
function bookReference(l) {
  return `<small class="guide-source">${l.sub === 'P' ? '物理' : '化学'}课标　${esc(l.label)}　${esc(l.ref.heading)}</small>`
}
function leafNotebook(l) {
  return `<div id="guideNote" data-key="${l.id}">${journalText(l.id)}</div>`
}
function guideLessonCard(l) {
  const s = l.s,
    lab = labButtons(s),
    a = topicStats[s.id]
  const matches = a?.items?.length || fieldExamples.some((it) => it.ids.includes(s.id))
  const extended = ['PX', 'CX'].includes(l.code)
  return `<section class="guide-path">
      <h3>${pixelArt(s.code, 29)}关联关卡</h3>
      <a href="#/lesson/${s.id}"><span><small>${esc(s.ch.title)}</small><b>${esc(s.name)}</b></span>${icon('right', 16)}</a>
      <div class="guide-onward">
        ${btn('开始闯关' + icon('play', 15), 'learn:' + s.id, 'btn')}
        ${!extended && matches ? btn(icon('sheet', 15) + '关卡真题', 'go:exams/' + s.sub + '/' + s.id, 'text') : ''}
        ${!extended && comparisons[s.id] ? btn(icon('layers', 16) + '真题对读', 'go:pairs/' + s.sub + '/' + s.id, 'text') : ''}
      </div>
      ${lab && !extended ? `<div class="guide-experiments">${lab}</div>` : ''}
    </section>`
}
function leafKnowledge(l) {
  return `<div class="knowledge-body">
       <p class="guide-statement">${esc(l.statement)}</p>
       <div><b>${icon('path', 16)}为什么</b><p>${esc(l.why)}</p></div>
       <div class="guide-caution"><b>${icon('target', 16)}容易忽略的条件</b><p>${esc(l.limit)}</p></div>
    </div>`
}
function leafPrompt(l, order, blind) {
  return `<h2 class="guide-problem">${esc(l.task.prompt)}</h2>
    ${guideFrame(l)}
    <div class="guide-options">${probeOptions(l.task, order)}</div>
    <div id="leafBeneath" tabindex="-1">${blind ? btn('想不起来，看解析', 'guideSkip', 'text muted') : ''}</div>`
}
function leafResponse(l, box, pick) {
  const over = markForecast(box, l.task, pick)
  explainDiagram(l, box)
  const r = leafLog(l)
  const now = leafFailed(l)
    ? '已列入错题本的「易混判断」'
    : leafDue(l)
      ? '已到回顾日'
      : r.due
        ? dayStamp(r.due) + ' 再测'
        : ''
  return over + (now ? `<p class="leaf-due">${icon(leafFailed(l) ? 'repeat' : 'time', 16)}${now}</p>` : '')
}
function leafRevealFocus() {
  const node = $('leafBeneath')
  node.focus({ preventScroll: true })
  if (node.getBoundingClientRect().bottom > innerHeight - 8) node.scrollIntoView({ block: 'nearest' })
}
function leafReader(l, raw) {
  const { s } = l
  const st = (guideBrowse = guideParams(l.sub, raw))
  // A direct link groups the entry with other points in the same lesson.
  if (!raw) st.target = s.id
  let { list } = guideResults(st)
  if (!list.includes(l)) list = guideByLesson(s.id)
  const at = list.indexOf(l)
  const turn = (i, next) => {
    const target = list[i]
    return target
      ? btn(
          next ? '下一条' + icon('arrow', 16) : icon('back', 16) + '上一条',
          'guideLeaf:' + target.id,
          next ? 'btn' : 'text'
        )
      : ''
  }
  st.list = list
  const related = guideByLesson(s.id)
  const neighbors = related.length > 1 ? related : guidePool().filter((t) => t.s.ch === s.ch)
  const test = l.through ? 'guideLesson:' + s.id : 'guideExtra:' + s.id
  const prev = turn(at - 1, false),
    next = turn(at + 1, true)
  const back = guideUrl(l.sub, 'find', guideQuery(st))
  readLeaf(l)
  $('app').innerHTML = `
    <div class="guide-bar">
      <a href="#/${esc(back)}" class="text muted">${icon('back', 17)}知识手册</a>
      <div class="spacer"></div>
      ${journalButton(l.id)}${leafSave(l)}
    </div>
    <div class="guide-fold">
      <section class="surface guide-reading">
       <header><div class="guide-kicker">${pixelArt(s.code, 32)}${esc(l.ref.heading)}<span>${esc(l.tag)}</span></div>
       <h1>${esc(l.name)}</h1></header>
       ${leafNotebook(l)}${leafKnowledge(l)}${bookReference(l)}
      </section>
      <section class="surface guide-assess" id="guideAssess">
       <div class="guide-kicker">${pixelArt('pencil', 26)}随堂一题 <span class="guide-status" id="leafStatus">${leafBanner(l, true)}</span></div>
       ${leafPrompt(l, shuffle([0, 1, 2]), false)}
      </section>
      <div class="guide-edge">${prev}<span>${at + 1} / ${list.length}</span>${next || btn('返回目录' + icon('list', 16), 'go:' + back, 'btn')}</div>
      <div class="guide-related surface">
        ${guideLessonCard(l)}
        <section class="guide-neighbors">
         <div class="rowhead"><h3>${pixelArt('book', 27)}${related.length > 1 ? '这关还用到' : '本章还用到'}</h3>${btn((l.through ? '合上讲解自测' : '拓展自测') + icon('play', 14), test, 'text')}</div>
         <div>${
           neighbors
             .filter((t) => t !== l)
             .slice(0, 8)
             .map((t) =>
               btn(
                 esc((t.through ? '' : '拓展 · ') + t.name) + icon('right', 14),
                 'go:' + guideUrl(l.sub, t.id),
                 'text'
               )
             )
             .join('') || btn('本章练习' + icon('right', 14), 'chapter:' + s.code, 'text')
         }</div>
         ${neighbors.length > 9 ? btn('查看全部 ' + neighbors.length + ' 条', 'go:' + guidePage(ss(), { x: related.length > 1 ? s.id : s.code }), 'text') : ''}
        </section>
      </div>
    </div>`
  const box = $('guideAssess')
  for (const el of box.querySelectorAll('[data-forecast]'))
    el.onclick = () => {
      if (el.disabled || !box.isConnected) return
      const pick = Number(el.dataset.forecast)
      markLeaf(l, pick, false)
      save()
      $('leafStatus').innerHTML = leafBanner(l, true)
      $('leafBeneath').innerHTML =
        leafResponse(l, box, pick) +
        `<div class="guide-actions">${pick === l.task.key ? btn('试试本关' + icon('right', 15), 'learn:' + s.id, 'text') : journalButton(l.id)}
        ${next || btn(l.through ? '再练同关' : '拓展自测', test, 'btn')}</div>`
      leafRevealFocus()
    }
}
handlers.guideLeaf = (id) => {
  const st = guideBrowse
  st.page = Math.floor(
    Math.max(
      0,
      st.list.findIndex((l) => l.id === id)
    ) / guidePerPage
  )
  jump(guideUrl(ss(), id, guideQuery(st) || 'p=0'), true)
}
pages.handbook = (sub, what, raw) => {
  const l = handbook[what]
  if (l?.sub === ss()) return leafReader(l, raw)
  if (what && what !== 'find') return jump(guideUrl(ss()), true)
  guideHub(ss(), raw)
}
function guideDoor(s) {
  const standard = guideLessonSet(s.id),
    extended = guideLessonSet(s.id, true),
    items = [...standard, ...extended]
  if (!items.length) return ''
  return `<details class="guide-at-lesson class-fold">
      <summary>${pixelArt('book', 24)}<b>知识手册</b><small>本关 ${items.length} 条</small>${icon('down', 15)}</summary>
      <div>${items.map((l) => btn(`<span>${l.through ? '' : '<small>拓展</small>'}${esc(l.name)}</span>${icon('right', 15)}`, 'go:' + guideUrl(s.sub, l.id), 'text')).join('')}</div>
      <div class="actions">${standard.length ? btn('本关自测' + icon('play', 15), 'guideLesson:' + s.id, 'btn') : ''}${extended.length ? btn('拓展自测' + icon('play', 15), 'guideExtra:' + s.id, 'btn') : ''}${btn('查全部知识点', 'go:' + guideUrl(s.sub), 'text')}</div>
    </details>`
}
function guideReviewDoor() {
  const sub = ss(),
    run = db.recitals[sub]?.keys.every((k) => scopeContains(handbook[k]?.through)) ? db.recitals[sub] : null,
    list = guidePracticeSet(),
    due = list.filter(leafDue).length
  return `<section class="guide-return">
      ${cardsHeader('知识手册', 'go:' + guideUrl(sub), '查知识点')}
      <div class="surface"><div>${pixelArt('book', 35)}
        <div><b>${run ? '继续手册自测' : due ? due + ' 条待回顾' : '合上讲解自测'}</b>
        <p>${run ? '上次已答 ' + run.picks.length + ' / ' + run.keys.length + ' 题' : due ? '做完再回看原理和易错条件。' : '从在学范围抽题，优先做薄弱考点。'}</p></div>
      </div>${btn((run ? '继续' : due ? '开始回顾' : '抽测 ' + Math.min(8, guidePracticeSet().length) + ' 题') + icon('arrow', 15), run ? 'go:recite/' + sub : due ? 'guideScopedDue' : 'guideScopeTest', 'btn')}</div>
    </section>`
}
function explainDiagram(l, box) {
  const host = box.querySelector('.guide-sketch')
  if (!host || !guideSolutions[l.id]) return
  const switchTo = (show) => {
    host.innerHTML = figureFrame(
      show ? guideSolutions[l.id]() : guideIllustration(l),
      '放大' + (show ? '解析' : '题图') + '并标注'
    )
    const bar = document.createElement('div')
    bar.className = 'field-switch explain-switch'
    bar.setAttribute('role', 'group')
    bar.setAttribute('aria-label', '对照题图和解析')
    for (const [which, name] of [
      [false, '题图'],
      [true, '图解'],
    ]) {
      const b = document.createElement('button')
      b.type = 'button'
      b.className = 'explain-view'
      b.setAttribute('aria-pressed', String(which === show))
      b.textContent = name
      b.onclick = () => {
        if (show !== which) {
          switchTo(which)
          host.querySelector('.explain-view[aria-pressed=true]').focus({ preventScroll: true })
        }
      }
      bar.append(b)
    }
    host.append(bar)
  }
  switchTo(true)
}
;
// recital.js
'use strict'
// A short set has stable prompts, option orders, and answers. The learner can leave
// between picking an option and moving on without being asked to answer twice.
function openRecital(pool, label, limit = 8, random = true) {
  const list = random ? guideRound(pool, limit) : pool.slice(0, 12)
  if (!list.length) {
    toast('这个范围暂时没有自测题。')
    return
  }
  const sub = ss()
  const submit = () => {
    db.recitals[sub] = {
      keys: list.map((l) => l.id),
      order: list.map(() => shuffle([0, 1, 2])),
      index: 0,
      picks: [],
      start: Date.now(),
      title: label.slice(0, 96),
    }
    save()
    jump('recite/' + sub)
  }
  const prev = db.recitals[sub]
  if (prev) {
    pop(
      '有一组自测还没结束',
      `<p>${esc(prev.title)}，已答 ${prev.picks.length} / ${prev.keys.length} 题。另开一组会结束上次自测，已做题的回顾日期和错题记录都会保留。</p>
       <div class="actions">${btn('继续上次自测', 'go:recite/' + sub, 'btn primary')}<button type="button" class="btn" id="confirmRecital">另开 ${list.length} 题</button></div>`
    )
    $('confirmRecital').onclick = submit
  } else submit()
}
handlers.guideLesson = (id) => openRecital(guideLessonSet(id), bySkill[id].name)
handlers.guideExtra = (id) => openRecital(guideLessonSet(id, true), '拓展 · ' + bySkill[id].name)
handlers.guideDue = () => openRecital(guidePool().filter(leafDue), '手册到期回顾')
const guideInScope = () => [guidePracticeSet(), '在学范围 · ' + rangeName(ss(), currentScope())]
const guideQuickPool = (st) =>
  !st.scope && !st.target && !st.term.trim() && st.facet === 'all'
    ? [...guideInScope(), true]
    : [st.list, guideCaption(st), st.scope === 'current' && !st.term.trim() && st.facet === 'all']
handlers.guideScopeTest = () => openRecital(...guideInScope())
handlers.guideQuick = () => {
  const [pool, label] = guideQuickPool(guideBrowse)
  openRecital(pool, label)
}
handlers.guidePageTest = () =>
  openRecital(guideBrowse.visible, '本页自测 · ' + guideTitle(guideBrowse), 12, false)
handlers.guideChoose = () => {
  const st = guideBrowse
  const useCurrent = guideQuickPool(st)[2]
  const other = [
    st.list,
    guideCaption(st) + (st.scope || st.term || st.target || st.facet !== 'all' ? '' : '（含选修）'),
  ]
  const pools = [
    ...(useCurrent ? [guideInScope(), ...(st.scope === 'current' ? [] : [other])] : [other, guideInScope()]),
    [st.visible, '本页'],
    [guidePool().filter(leafDue), '所有到期项'],
    [guidePool().filter(leafFailed), '等待辨析的手册题'],
    [guidePool().filter((l) => leafLog(l).flag), '手册书签'],
  ].filter(([p]) => p.length)
  pop(
    '手册自测',
    `<div class="guide-choose">
      <label for="reciteFrom">范围</label>
      <select id="reciteFrom">${pools.map(([p, t], i) => `<option value="${i}">${esc(t)} · ${p.length} 条</option>`).join('')}</select>
      <label for="reciteCount">本组题数</label><select id="reciteCount"></select>
      <p>先看题，答完再看讲解。优先抽取待辨析与到期题，余下的按关卡薄弱点和真题统计挑选。</p>
      <button type="button" class="btn primary" id="reciteStart">开始自测${icon('arrow', 16)}</button></div>`
  )
  const from = $('reciteFrom'),
    count = $('reciteCount')
  from.onchange = () => {
    const max = Math.min(12, pools[+from.value][0].length)
    count.innerHTML = Array.from(
      { length: max },
      (_, i) => `<option value="${i + 1}">${i + 1} 题</option>`
    ).join('')
    count.value = Math.min(max, 8)
  }
  from.onchange()
  $('reciteStart').onclick = () => openRecital(...pools[+from.value], +count.value)
}
function recitalProgress(r, done = false) {
  const total = r.keys.length
  return `<div class="recital-track">
      <b>第 ${r.index + 1} / ${total} 题</b>
      <div>${r.keys
        .map((id, i) => {
          const label =
            i < r.picks.length
              ? r.picks[i] === handbook[id].task.key
                ? '已答对'
                : '需巩固'
              : i === r.index && !done
                ? '正在作答'
                : '未作答'
          return `<span title="第 ${i + 1} 题，${label}" aria-label="第 ${i + 1} 题，${label}" class="${i < r.picks.length ? (r.picks[i] === handbook[id].task.key ? 'hit' : 'miss') : i === r.index && !done ? 'now' : ''}"></span>`
        })
        .join('')}</div>
    </div>`
}
function recitalPad(r) {
  const saved = r.scratch?.[r.keys[r.index]]
  return btn(
    icon('pen', 16) + (saved && (saved.grid.length || saved.figure.length) ? '查看草稿' : '草稿纸'),
    'reciteScratch',
    'text pad-open'
  )
}
handlers.reciteScratch = () => showDrawing(document.querySelector('#guideAssess .artboard svg'), 'grid')
function recitalDrawing() {
  const r = db.recitals[ss()]
  if (!r) return null
  r.scratch ??= {}
  return (r.scratch[r.keys[r.index]] ??= { figure: [], grid: [] })
}
function paintRecital(r) {
  const sub = ss(),
    i = r.index,
    l = handbook[r.keys[i]],
    picked = r.picks.length > i
  const exit = btn('保存并退出', 'go:' + guideUrl(sub), 'btn quiet')
  $('app').innerHTML = `
    <div class="guide-bar"><a class="text muted" href="#/${guideUrl(sub)}">${icon('back', 16)}知识手册</a><div class="spacer"></div>${exit}</div>
    <article class="surface recital-desk">
      <header><h1>${pixelArt('pencil', 30)}${subjects[sub]}自测</h1>${recitalProgress(r)}</header>
      <div id="guideAssess">
         <div class="recital-body">
           <div>
            <h2 class="guide-problem" tabindex="-1" id="recitalPrompt">${esc(l.task.prompt)}</h2>
            ${guideFrame(l)}
           </div>
           <div class="recital-options">
             <div class="guide-kicker">选出一个答案<small>A / B / C</small>${recitalPad(r)}</div>
             ${probeOptions(l.task, r.order[i])}
             <div id="leafBeneath" tabindex="-1">${btn('想不起来，看解析', 'guideSkip', 'text muted')}</div>
           </div>
         </div>
         <div id="readAfter"></div>
      </div>
    </article>`
  if (picked) return showRecitalAnswer(r, false)
  for (const el of $('guideAssess').querySelectorAll('[data-forecast]'))
    el.onclick = () => {
      if (!el.disabled && el.isConnected) submitRecital(+el.dataset.forecast)
    }
}
function submitRecital(pick) {
  const r = db.recitals[ss()]
  if (!r || r.index !== r.picks.length || route !== 'recite' || !$('recitalPrompt')) return
  const l = handbook[r.keys[r.index]]
  r.picks.push(pick)
  r.when = Date.now()
  markLeaf(l, pick, true)
  save()
  showRecitalAnswer(r, true)
}
function showRecitalAnswer(r, focus) {
  const l = handbook[r.keys[r.index]],
    pick = r.picks[r.index],
    win = pick === l.task.key
  const box = $('guideAssess')
  const progress = document.querySelector('.recital-track')
  if (progress) progress.outerHTML = recitalProgress(r)
  $('leafBeneath').innerHTML =
    leafResponse(l, box, pick) +
    `<div class="guide-actions">${btn('看原理' + icon('down', 15), 'readBelow', 'text')}${action(r.index + 1 === r.keys.length ? '查看结果' : '下一题', 'reciteNext')}</div>`
  $('readAfter').innerHTML = `<details class="after-reason" ${win ? '' : 'open'}><summary>
      ${pixelArt(l.s.code, 31)}<span>${esc(l.name)}</span>${icon('down', 16)}</summary>
      <div class="after-body">${leafKnowledge(l)}
       <div>${leafNotebook(l)}<div class="guide-bar">${journalButton(l.id)}${leafSave(l)}</div>
       ${guideLessonCard(l)}${bookReference(l)}</div></div></details>`
  if (focus) leafRevealFocus()
}
handlers.readBelow = () => {
  const block = $('readAfter').querySelector('details')
  block.open = true
  block.querySelector('summary').focus({ preventScroll: true })
  block.scrollIntoView({ block: 'start' })
}
handlers.guideSkip = () => submitRecital(-1)
handlers.reciteNext = () => {
  const sub = ss(),
    r = db.recitals[sub]
  if (!r || r.index >= r.picks.length) return
  if (r.index + 1 === r.keys.length) {
    const { scratch, ...result } = r
    db.guideRecaps[sub] = { ...result, finished: today() }
    delete db.recitals[sub]
    save()
    jump('recite/' + sub + '/last', true)
    return
  }
  r.index++
  save()
  paintRecital(r)
  window.scrollTo(0, 0)
  $('recitalPrompt').focus({ preventScroll: true })
}
function recapRecital(r) {
  const misses = r.keys.filter((id, i) => handbook[id].task.key !== r.picks[i])
  const sorted = [...misses, ...r.keys.filter((id) => !misses.includes(id))]
  const row = (id) => {
    const l = handbook[id],
      pick = r.picks[r.keys.indexOf(id)],
      win = pick === l.task.key
    return `<details class="recap-leaf">
        <summary><span class="${win ? '' : 'rust'}">${icon(win ? 'check' : 'repeat', 17)}</span>
          <b>${esc(l.name)}</b>${icon('down', 16)}</summary>
        <p>${esc(l.task.prompt)}</p>${guideFrame(l)}${win ? '' : `<p class="rust">${pick < 0 ? '这道题没有作答' : '你的选择　' + esc(l.task.options[pick])}</p>`}
        <p><strong>参考答案　${esc(l.task.options[l.task.key])}</strong></p>
        <p>${esc(l.task.explanation)}</p>
        <div class="guide-actions">${btn('回到手册' + icon('arrow', 16), 'go:' + guideUrl(l.sub, id), 'text')}${journalButton(id)}</div></details>`
  }
  $('app').innerHTML = `<article class="surface recital-finish">
      <header>${pixelArt(misses.length ? 'idea' : 'badge', 50)}
       <div><small>${dayLabel(r.finished)}　·　${esc(r.title)}</small><h1>答对 ${r.keys.length - misses.length} / ${r.keys.length} 题</h1></div>
      </header>
      <p>${misses.length ? '先看需要巩固的题。换一下选项顺序，再试一次。' : '答对的知识点已安排间隔回顾。下一步可以把原理放回关卡里练。'}</p>
      <div class="actions">${misses.length ? btn('再测这 ' + misses.length + ' 题' + icon('repeat', 16), '', 'btn primary', 'id="recallMisses"') : action('去关卡地图', 'go:course')}
       ${btn('知识手册', 'go:' + guideUrl(), 'btn')}${btn('查看日程', 'calendar', 'text')}${btn('打印本组', '', 'text', 'id="recitePaper"')}</div>
      ${sorted.map(row).join('')}</article>`
  if ($('recallMisses'))
    $('recallMisses').onclick = () =>
      openRecital(
        misses.map((k) => handbook[k]),
        '重测 · ' + r.title.replace(/^重测 · /, ''),
        12
      )
  $('recitePaper').onclick = () =>
    printGuide(
      r.keys.map((k) => handbook[k]),
      r.order
    )
  window.scrollTo(0, 0)
  $('app').focus({ preventScroll: true })
}
pages.recite = (sub, mode) => {
  if (mode === 'last' && db.guideRecaps[ss()]) return recapRecital(db.guideRecaps[ss()])
  const r = db.recitals[ss()]
  if (!r) return jump(guideUrl(), true)
  paintRecital(r)
}
document.addEventListener('keydown', (e) => {
  if (
    !['recite', 'handbook'].includes(route) ||
    e.ctrlKey ||
    e.altKey ||
    e.metaKey ||
    e.isComposing ||
    e.repeat ||
    $('modal').open ||
    !$('guideAssess')
  )
    return
  const k = e.key.toLowerCase()
  if (k === 'enter' && route === 'recite' && e.target === $('leafBeneath')) {
    e.preventDefault()
    handlers.reciteNext()
  }
  const i = ['a', 'b', 'c'].indexOf(k)
  if (i < 0) return
  const opt = $('guideAssess').querySelectorAll('[data-forecast]')[i]
  if (opt && !opt.disabled) {
    e.preventDefault()
    opt.click()
  }
})
function printGuide(list, orders = list.map(() => shuffle([0, 1, 2])), withKeys = false) {
  const question = (l, i) => {
    const t = l.task
    return `<section class="leaf-print">
        <div><b>${i + 1}．${esc(t.prompt)}</b><ol type="A">${orders[i].map((k) => `<li>${esc(t.options[k])}</li>`).join('')}</ol></div>
        ${guideIllustration(l)}</section>`
  }
  const answer = (
    l,
    i
  ) => `<section class="leaf-key"><b>${i + 1}．${'ABC'[orders[i].indexOf(l.task.key)]}　${esc(l.name)}</b>
      <p>${esc(l.task.explanation)}</p><p>注意　${esc(l.limit)}</p></section>`
  paperPreview(
    '手册自测题单',
    subjects[ss()] + ' · 知识手册',
    `<h2>自测　${list.length} 题</h2><p>姓名　　　　　　　　　日期　　　　　　　每题选出一个答案。</p>
        ${list.map(question).join('')}
        ${withKeys ? `<div class="guide-answer-print"><h2>参考答案与解析</h2>${list.map(answer).join('')}</div>` : ''}`,
    btn((withKeys ? '隐藏答案' : '附答案与解析') + icon('sheet', 16), '', 'btn', 'id="guidePaperToggle"')
  )
  $('guidePaperToggle').onclick = () => printGuide(list, orders, !withKeys)
}
handlers.guidePrint = () => printGuide(guideBrowse.visible)
handlers.guideScopedDue = () => openRecital(guidePracticeSet().filter(leafDue), '在学范围 · 到期回顾')
;
// notebook.js
'use strict'
const bookTabs = [
  ['open', '待订正', 'pen'],
  ['done', '已订正', 'check'],
  ['star', '收藏', 'bookmark'],
  ['hint', '用过提示', 'bulb'],
  ['checks', '易混判断', 'repeat'],
  ['notes', '我的笔记', 'note'],
]
const bookTips = [
  '先独立重做。答对且没用提示，这道题就会移到「已订正」。',
  '还记得上次错在哪里吗？隔几天再试一次，看看能不能独立完成。',
  '收藏的题可以自由组卷。取消收藏不会清除答题记录。',
  '这些题上次用过提示。合上讲解，试试自己找出第一步。',
  '来自探索、变式、真题对读、综合题、灯塔、手册和实验追问。重新判断正确后移出这里，四阶成绩单独计算。',
  '记录课堂上的想法、做题时的提醒和实验结论。点开一条就能回到原处。',
]
const bookBlanks = [
  ['还没有待订正的题', '试试看入岛诊断，做完后会根据结果建议复习内容。', '入岛诊断', 'diag', 'pencil'],
  [
    '还没有订正记录',
    '重新独立做对一道错题后，可以在这里看到订正前的作答。',
    '查看待订正',
    'errtab:0',
    'badge',
  ],
  ['还没有收藏题目', '在练习题右上角点书签，就能把它留在这里。', '选一关', 'go:course', 'book'],
  [
    '暂时没有用过提示的题',
    '有疑惑时可以在答题区查看第一步，再回到这里重做。',
    '查看关卡',
    'go:course',
    'idea',
  ],
  [
    '暂时没有待辨析的情况',
    '进入灯塔挑战，试试条件改变后还能不能判断正确。',
    '灯塔挑战',
    'go:expedition',
    'beacon',
  ],
  [
    '从一句提醒开始',
    '讲解页、答题反馈和实验复盘都能记笔记。例如，碰后是否同速要看能否分开。',
    '查看课程',
    'go:course',
    'book',
  ],
]
const obstacleTips = {
  审题遗漏: '圈出设问、限定词和隐含条件，再用自己的话复述目标。',
  知识遗忘: '先不看书写出依据，补齐它的适用条件后再代入。',
  选错方法: '想一想哪条已知条件能直接联系目标量，先写关系再算数值。',
  条件判断: '列出方法成立所需的条件，逐条回到题干找证据。',
  计算或单位: '先带单位列式，最后再代数值。用量纲、符号或数量级反查一次。',
  表达不全: '把过程拆成依据、推理和结论。检查每一步是否有题目中的证据。',
}
let errorTab = 0
const notebook = {
  sub: '',
  tab: -1,
  page: 0,
  key: null,
  search: '',
  filter: '',
  chapter: '',
  marked: new Set(),
  orders: new Map(),
}
const notebookSize = 8
const dayStamp = (day, year = false) => {
  if (!Number.isFinite(day)) return ''
  const d = new Date(day * 86400000)
  return (year ? d.getUTCFullYear() + ' 年 ' : '') + (d.getUTCMonth() + 1) + ' 月 ' + d.getUTCDate() + ' 日'
}
const dayLabel = (day) => (day === today() ? '今天' : day === today() - 1 ? '昨天' : dayStamp(day))
const searchKey = (text) =>
  (typeof plainMath === 'function' ? plainMath(text) : String(text ?? ''))
    .normalize('NFKC')
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/[−–—‐‑]/g, '-')
    .replace(/[∶﹕]/g, ':')
    .replace(/[′’]/g, "'")
function validObstacle(t) {
  return (
    Number.isSafeInteger(t.day) &&
    typeof t.help === 'boolean' &&
    typeof t.skip === 'boolean' &&
    typeof t.response === 'string' &&
    t.response.length <= 1600 &&
    Array.isArray(t.points) &&
    t.points.every((j) => Number.isInteger(j) && j >= 0 && j < 12)
  )
}
function latestObstacle(q) {
  const last = stat(q).obstacle
  if (last) return last
  const attempts = [currentRun(), ...db.reports].filter(Boolean)
  for (const r of attempts) {
    const res = r.results[q.key]
    if (res && (!res.ok || res.help)) return res
  }
}
function savedNotices() {
  const list = []
  for (const [key, { day, text }] of Object.entries(db.journal)) {
    if (!text) continue
    const lab = labNotes(key),
      q = questions[key],
      paper = pastItems[key],
      caseFile = caseFiles[key],
      leaf = handbook[key],
      s = leaf?.s || q?.s || bySkill[key] || bySkill[paper?.ids[0]] || caseFile?.tasks[0].s
    const code = lab?.[0] || s?.code
    if (!code || code[0] !== ss()) continue
    const kind = leaf
      ? '手册笔记'
      : caseFile
        ? '综合题笔记'
        : paper
          ? '真题笔记'
          : lab
            ? '实验结论'
            : q
              ? '解题笔记'
              : '课堂笔记'
    list.push({
      key,
      code,
      day,
      kind,
      text,
      caseFile,
      leaf,
      title: leaf ? leaf.name : caseFile ? caseFile.title : paper ? examLabel(paper) : lab ? lab[1] : s.name,
      paper,
      clue: leaf
        ? leaf.task.prompt
        : caseFile
          ? caseFile.tasks[3].text
          : paper
            ? paper.task
            : lab
              ? lab[2]
              : q
                ? q.text
                : s.lead,
      q,
      s,
      lab,
    })
  }
  return list.sort((a, b) => b.day - a.day)
}
function pendingChecks() {
  const list = [
    ...pendingComparisons(),
    ...pendingCaseChecks(),
    ...pendingLeaves(),
    ...tripCases(),
    ...decisionErrors(),
  ]
  for (const s of subSkills()) {
    const past = db.probes[s.id],
      m = changes[s.id]
    if (!past?.weak || !m) continue
    for (const i of [...Array.from({ length: m.cases?.length || 1 }, (_, i) => i), 5]) {
      if (!(past.weak & (1 << i))) continue
      const task = i === 5 ? grounds[s.id] : changeTask(m, i)
      if (task)
        list.push({
          key: s.id + '~' + i,
          code: s.code,
          day: past.day,
          kind: i === 5 ? '再辨一道' : '换个条件',
          title: s.name,
          text: task.prompt,
          s,
          task,
          i,
        })
    }
  }
  for (const [index, b] of Object.entries(db.benches)) {
    const [code, title] = experimentsList[index] || []
    const task = benchChecks[index]
    if (code?.[0] === ss() && task && b.test && b.test.choice !== task.key)
      list.push({
        key: labMemoKey(index),
        code,
        day: b.test.day,
        kind: '实验追问',
        title,
        text: task.prompt,
        task,
        index: +index,
      })
  }
  return list.sort((a, b) => b.day - a.day)
}
function errorGroup(q, tab) {
  const status = stat(q)
  return [missed(q), status.miss > 0 && won(q), !!db.star[q.key], !!status.help][tab]
}
function errorCards(tab) {
  if (tab === 4) return pendingChecks()
  if (tab === 5) return savedNotices()
  return subQuestions()
    .filter((q) => errorGroup(q, tab))
    .map((q) => {
      const a = stat(q)
      return {
        key: q.key,
        q,
        code: q.s.code,
        title: q.s.name,
        kind: label(q),
        text: q.text,
        day: a.day,
        tag: a.error,
      }
    })
    .sort(
      (a, b) =>
        (b.day || 0) - (a.day || 0) ||
        (stat(b.q).miss || 0) - (stat(a.q).miss || 0) ||
        examScore(b.q.s) - examScore(a.q.s)
    )
}
function visibleCards(cards = errorCards(errorTab)) {
  const { chapter, filter, search, group } = notebook
  const needle = searchKey(search)
  return cards.filter((item) => {
    if (group && item.q?.s?.id !== group) return false
    if (chapter && item.code !== chapter) return false
    if (filter && (errorTab < 4 ? item.tag : item.kind) !== filter) return false
    if (!needle) return true
    return searchKey(
      [
        item.title,
        chapters[item.code]?.title,
        item.text,
        item.kind,
        item.tag,
        item.clue,
        item.q ? partName(item.q) : '',
        item.task?.setup,
        db.journal[item.key]?.text,
        item.q?.type === 'pick' ? item.q.ans.join(' ') : '',
      ].join(' ')
    ).includes(needle)
  })
}
const errList = () => (errorTab < 4 ? visibleCards().map((e) => e.q) : [])
function returnToSource(entry) {
  if (entry.leaf)
    return btn('回到手册' + icon('right', 16), 'go:handbook/' + ss() + '/' + entry.leaf.id, 'text')
  if (entry.paper) return btn('回看原题' + icon('right', 16), itemAct(entry.paper), 'text')
  if (entry.caseFile) return btn('回看综合题' + icon('right', 16), casePath(entry.caseFile), 'text')
  if (entry.pair) return btn('回看对读' + icon('right', 16), 'go:pairs/' + ss() + '/' + entry.pair.id, 'text')
  if (entry.index !== undefined || entry.lab)
    return btn(
      '回到实验' + icon('right', 16),
      'go:lab/experiment/' + (entry.index ?? entry.key.split('-')[1]),
      'text'
    )
  const s = entry.s || entry.q.s
  return s.custom
    ? btn('重做此题' + icon('right', 16), 'retry:' + entry.q.key, 'text')
    : btn('查看讲解' + icon('right', 16), 'go:lesson/' + s.id, 'text')
}
function discloseAttempt(q, out) {
  if (!out) return ''
  const response = out.skip ? '当时跳过了这道题' : out.response || '本次在纸上作答'
  return `<div class="last-attempt"><strong>${out.day ? dayLabel(out.day) + ' · ' : ''}${out.help ? '用过提示' : '当时的作答'}</strong>
   <p>${esc(response)}</p>
   ${!out.skip && q.type === 'written' ? `<small>自评达到 ${out.points?.length || 0} / ${q.ans.points.length} 个要点</small>` : ''}</div>`
}
function correctionSheet(q, out) {
  const mark = q.type === 'written' && out && !out.skip && Array.isArray(out.points)
  const rubric = mark
    ? '<ol class="point-comparison">' +
      q.ans.points
        .map(
          (p, i) =>
            `<li><span class="${out.points.includes(i) ? 'earned' : 'missed'}">${out.points.includes(i) ? '已写出' : '需补充'}</span>${esc(p)}</li>`
        )
        .join('') +
      '</ol>'
    : answerText(q)
  return `<div class="answer-review">${discloseAttempt(q, out)}
   <div class="ideal-solution"><h4>${q.type === 'written' ? '作答要点' : '参考答案'}</h4>
   <div>${rubric}</div><p>${esc(q.solution)}</p></div>
   ${correctionGuide(q, out)}
   ${q.s.custom ? '' : `<div class="fix-first"><b>下次先想</b>　${esc(q.hint)}</div>`}
 </div>`
}
function folioQuestion(item, inNotes = false) {
  const { q } = item,
    a = stat(q),
    note = db.journal[q.key]
  if (!notebook.orders.has(q.key) && q.type === 'pick')
    notebook.orders.set(q.key, shuffle(q.ans.map((_, i) => i)))
  const ordered = notebook.orders.get(q.key)
  const focus = latestObstacle(q)
  const quote = inNotes ? '' : note ? journalText(q.key) : ''
  return `<div class="folio-question">
   <p class="folio-stem">${esc(q.text)}</p>
   ${figureFrame(diagram(q), '放大与标注题图')}
   ${choiceList(q, ordered)}
   ${inNotes ? '' : `<div class="question-go">${action('重新作答', 'retry:' + q.key)}${journalButton(q.key)}${abilityButton(q.s)}</div>${quote}`}
   <details class="folio-check"><summary>${icon('eye', 16)}${focus ? '回看作答与解析' : '核对解析'}${icon('down', 16)}</summary>
      ${workedScenes[q.key] ? solvedGraphic(q, true) : ''}
      ${correctionSheet(q, focus)}
      ${focus && !inNotes ? correction(q) : ''}
      <p class="fix-tip" ${obstacleTips[a.error] ? '' : 'hidden'}>${esc(obstacleTips[a.error])}</p>
   </details>
   <div class="folio-end">${returnToSource(item)}
   ${inNotes && !q.s.custom ? btn('重做此题' + icon('right', 16), 'retry:' + q.key, 'text') : a.attempts ? `<small>作答 ${a.attempts} 次　·　上次用时 ${elapsed(a.time || 0)}</small>` : ''}</div>
 </div>`
}
function notebookPanel(entry) {
  const head = `<div class="folio-top">${pixelArt(entry.lab || entry.index !== undefined ? 'lab' + (entry.index ?? entry.key.split('-')[1]) : entry.code, 36)}
   <div><small>${esc(entry.kind)}${entry.q && !entry.q.s.custom ? ' · ' + (stages[entry.q.level] || '迁移') : ''}${entry.tag ? ' · ' + esc(entry.tag) : ''}</small>
   <h2>${esc(entry.title)}</h2></div>${entry.q ? star(entry.q) : ''}</div>`
  if (entry.quest) return head + tripReminder(entry)
  if (errorTab < 4) return head + folioQuestion(entry)
  if (errorTab === 5)
    return (
      head +
      `<div class="page-note">
   <p>${esc(entry.text)}</p><div class="flex between"><small>${dayStamp(entry.day, true)}</small>${journalButton(entry.key)}</div></div>
   ${
     entry.q
       ? folioQuestion(entry, true)
       : `<p class="folio-stem">${esc(entry.clue)}</p><div class="folio-end">${returnToSource(entry)}
     ${entry.lab ? btn('实验报告' + icon('sheet', 16), 'labReport:' + entry.key.split('-')[1], 'text') : btn('开始闯关' + icon('arrow', 16), 'learn:' + (entry.paper?.ids[0] || entry.caseFile?.tasks[0].s.id || entry.leaf?.s.id || entry.key), 'text')}</div>`
   }`
    )
  return (
    head +
    `<div id="checkAgain">
   ${entry.task.setup ? `<p>${esc(entry.task.setup)}</p>` : ''}
   ${entry.leaf ? guideFrame(entry.leaf) : ''}${entry.pair ? pairedFigure(entry.pair, entry.i) : ''}<h3 class="probe-prompt">${esc(entry.task.prompt)}</h3>${probeOptions(entry.task, shuffle(entry.task.options.map((a, i) => i)))}
   <div class="forecast-reveal"></div></div><div class="folio-end">${returnToSource(entry)}</div>`
  )
}

function notebookIndexRow(item, i) {
  const st = notebook
  const picked = item.key === st.key
  const num = String(st.page * notebookSize + i + 1).padStart(2, '0')
  return `<div class="notebook-row${picked ? ' picked' : ''}">
   ${errorTab < 4 ? `<label title="勾选组卷"><input type="checkbox" data-mark="${item.key}" aria-label="选取第 ${num} 题" ${st.marked.has(item.key) ? 'checked' : ''}></label>` : ''}
   <button type="button" data-page-key="${item.key}" aria-pressed="${picked}">
    <span class="index-meta">${num}　${esc(item.tag || item.kind)}<small>${dayLabel(item.day)}</small></span>
    <b>${esc(item.title)}</b><span class="index-clue">${esc(item.text)}</span>
   </button></div>`
}
function markedQuestions() {
  const list = errList()
  return notebook.marked.size
    ? list.filter((q) => notebook.marked.has(q.key))
    : list.slice(notebook.page * notebookSize, (notebook.page + 1) * notebookSize)
}
function showNotebookTabs(counts = bookTabs.map((_, i) => errorCards(i).length)) {
  $('bookTabs').innerHTML = bookTabs
    .map(([k, name, g], i) =>
      btn(
        icon(g, 16) + name + `<span>${counts[i]}</span>`,
        'errtab:' + i,
        'book-tab',
        'aria-pressed="' + (i === errorTab) + '"'
      )
    )
    .join('')
}
function practiceButtons(list) {
  const st = notebook
  $('bookActions').innerHTML =
    errorTab >= 4 || !list.length
      ? ''
      : `
 <div class="book-batch">
 <button type="button" class="text" id="selectPage">${st.marked.size ? '取消已选 ' + st.marked.size : '勾选本页'}</button>
 <div>${btn(icon('sheet', 16) + '打印题单', 'printBook', 'btn')}
 ${action(st.marked.size ? '重练所选' : '重练 ' + Math.min(list.length - st.page * notebookSize, notebookSize) + ' 题', 'retryGroup')}</div></div>`
  if ($('selectPage'))
    $('selectPage').onclick = () => {
      if (st.marked.size) st.marked.clear()
      else
        for (const item of list.slice(st.page * notebookSize, (st.page + 1) * notebookSize))
          st.marked.add(item.key)
      paintNotebook()
    }
}
function viewNotebookPage(item) {
  const node = $('bookEntry')
  node.innerHTML = notebookPanel(item)
  if (errorTab !== 4 || item.quest) return
  const box = $('checkAgain')
  for (const b of box.querySelectorAll('[data-forecast]'))
    b.onclick = () => {
      const choice = +b.dataset.forecast
      if (item.leaf) {
        markLeaf(item.leaf, choice, true)
        save()
      } else if (item.caseFile) correctCaseCheck(item, choice)
      else if (item.pair) correctComparison(item.pair, item.i, choice)
      else if (item.index !== undefined) {
        const log = labLog(item.index)
        logStudy('check', choice === item.task.key)
        log.test = labAnswer(log, item.task, choice)
        save()
      } else if (item.method) {
        markDecision(item.s, item.method, choice)
        item.task = decisionTask(item.s, item.method, choice)
      } else probeRecord(changes[item.s.id], item.i, choice)
      const win = choice === item.task.key
      const reveal = box.querySelector('.forecast-reveal')
      const nextList = visibleCards()
      reveal.innerHTML =
        markForecast(box, item.task, choice) +
        `<div class="actions"><button class="btn" type="button">${win ? (nextList.length ? '下一道判断' : '完成辨析') : '再答一次'}${icon(win ? 'arrow' : 'repeat', 16)}</button></div>`
      if (item.leaf) explainDiagram(item.leaf, box)
      reveal.querySelector('button').onclick = () => {
        if (win) {
          paintNotebook()
          $('bookEntry')?.focus({ preventScroll: true })
          if (!nextList.length) $('bookTabs').scrollIntoView({ block: 'start' })
        } else viewNotebookPage(item)
      }
      if (win) {
        showNotebookTabs()
        const button = document.querySelector('.notebook-row.picked .index-meta')
        if (button) button.innerHTML = icon('check', 16) + ' 已辨清'
      }
      reveal.tabIndex = -1
      reveal.focus({ preventScroll: true })
      if (reveal.getBoundingClientRect().bottom > innerHeight - 20) reveal.scrollIntoView({ block: 'center' })
    }
}
function paintNotebook() {
  const st = notebook,
    all = errorCards(errorTab),
    list = visibleCards(all)
  const nPages = Math.ceil(list.length / notebookSize)
  st.page = Math.min(st.page, Math.max(nPages - 1, 0))
  const page = list.slice(st.page * notebookSize, (st.page + 1) * notebookSize)
  const selected = page.find((item) => item.key === st.key) || page[0]
  st.key = selected?.key
  const ids = new Set(list.map((i) => i.key))
  for (const k of st.marked) if (!ids.has(k)) st.marked.delete(k)
  groupNotebook(list)
  practiceButtons(list)
  const container = $('library')
  if (!list.length) {
    const [title, desc, label, act, sprite] = all.length
      ? ['没有匹配的记录', '可以换个关键词或调整筛选范围。', '清除筛选', 'bookReset', 'compass']
      : bookBlanks[errorTab]
    container.innerHTML = `<section class="surface blank notebook-blank">${pixelArt(sprite, 65)}<h2>${title}</h2><p>${desc}</p>${btn(label + icon('arrow', 16), act, 'btn')}</section>`
    return
  }
  container.innerHTML = `<div class="notebook-spread"><section class="surface book-list"><div class="book-list-head"><b>${errorTab < 4 ? '题目' : errorTab === 4 ? '易混判断' : '笔记'} · ${list.length}</b>
   ${
     nPages > 1
       ? `<div class="browse-pages"><button type="button" aria-label="上一页" data-sheet-turn="-1" ${st.page === 0 ? 'disabled' : ''}>${icon('back', 16)}</button>
    ${st.page + 1} / ${nPages}
    <button type="button" aria-label="下一页" data-sheet-turn="1" ${st.page === nPages - 1 ? 'disabled' : ''}>${icon('arrow', 16)}</button></div>`
       : ''
   }</div>
   <div id="entryList">${page.map(notebookIndexRow).join('')}</div>
  </section>
  <article class="surface book-folio">
    <div class="mini-folio-nav"><button type="button" class="text" id="goIndex">${icon('list', 16)}查看列表</button><div class="browse-pages">
    <button type="button" aria-label="前一条" data-entry-turn="-1" ${selected === list[0] ? 'disabled' : ''}>${icon('back', 16)}</button>
    <span>${list.indexOf(selected) + 1} / ${list.length}</span>
    <button type="button" aria-label="后一条" data-entry-turn="1" ${selected === list.at(-1) ? 'disabled' : ''}>${icon('arrow', 16)}</button>
    </div></div>
    <div id="bookEntry" tabindex="-1"></div>
  </article></div>`
  function move(item, scroll = true) {
    st.key = item.key
    st.page = Math.floor(list.indexOf(item) / notebookSize)
    paintNotebook()
    const target = $('bookEntry')
    target.focus({ preventScroll: true })
    const mobile = $('goIndex').offsetWidth > 0
    if (scroll && (mobile || target.getBoundingClientRect().top < 0))
      target.parentElement.scrollIntoView({ block: 'start' })
  }
  for (const b of container.querySelectorAll('[data-page-key]'))
    b.onclick = () => move(page.find((item) => item.key === b.dataset.pageKey))
  for (const b of container.querySelectorAll('[data-mark]'))
    b.onchange = () => {
      if (b.checked) st.marked.add(b.dataset.mark)
      else st.marked.delete(b.dataset.mark)
      practiceButtons(list)
    }
  for (const b of container.querySelectorAll('[data-sheet-turn]'))
    b.onclick = () => {
      st.page += +b.dataset.sheetTurn
      paintNotebook()
      const target = document.querySelector('.book-list')
      if (target.getBoundingClientRect().top < 0) target.scrollIntoView({ block: 'start' })
      target.querySelector('[data-page-key]').focus({ preventScroll: true })
    }
  for (const b of container.querySelectorAll('[data-entry-turn]'))
    b.onclick = () => move(list[list.indexOf(selected) + +b.dataset.entryTurn])
  $('goIndex').onclick = () => {
    const target = document.querySelector('.book-list')
    target.scrollIntoView({ block: 'start' })
    target.querySelector('.picked button').focus({ preventScroll: true })
  }
  viewNotebookPage(selected)
}
function resetNotebook() {
  Object.assign(notebook, {
    sub: ss(),
    tab: errorTab,
    page: 0,
    key: null,
    filter: '',
    search: '',
    chapter: '',
    group: '',
  })
  notebook.marked.clear()
}
pages.errors = (slug) => {
  const st = notebook
  const idx = bookTabs.findIndex(([k]) => k === slug)
  errorTab = idx < 0 ? 0 : idx
  if (st.sub !== ss() || st.tab !== errorTab) resetNotebook()
  const entries = errorCards(errorTab),
    codes = new Set(entries.map((t) => t.code))
  const categories = errorTab < 4 ? errTypes : [...new Set(entries.map((v) => v.kind))]
  const options = (list, selected) =>
    list
      .map(
        ([key, name]) =>
          `<option value="${esc(key)}" ${selected === key ? 'selected' : ''}>${esc(name)}</option>`
      )
      .join('')
  if (st.group && !entries.some((i) => i.q?.s?.id === st.group)) st.group = ''
  if (!codes.has(st.chapter)) st.chapter = ''
  if (!categories.includes(st.filter)) st.filter = ''
  $('app').innerHTML = `${title('错题本', bookTips[errorTab])}
 ${errorTab === 0 ? sheetDoor('errors') : ''}
 <div id="bookTabs" role="group" aria-label="错题与笔记分类"></div>
 <div class="book-tools" ${entries.length ? '' : 'hidden'}>
  <div class="book-query"><label class="search">${icon('search', 17)}
   <input type="search" aria-label="搜索题目与笔记" placeholder="${errorTab === 5 ? '搜索笔记内容或出处' : '搜索题干、章节或笔记'}" id="bookSearch" value="${esc(st.search)}"></label>
   <select aria-label="筛选章节" id="errChapter"><option value="">全部章节</option>${options(
     Object.values(chapters)
       .filter((c) => codes.has(c.code))
       .map((c) => [c.code, c.title]),
     st.chapter
   )}</select>
   <select aria-label="筛选${errorTab < 4 ? '错因' : '来源'}" id="errReason"><option value="">全部${errorTab < 4 ? '错因' : '来源'}</option>${options(
     categories.map((v) => [v, v]),
     st.filter
   )}</select>
  </div><div id="bookActions"></div></div>
  <div id="queueFilter" hidden></div><div id="library"></div>`
  showNotebookTabs()
  const apply = (key, value) => {
    st[key] = value
    st.group = ''
    st.page = 0
    st.key = null
    st.marked.clear()
    paintNotebook()
  }
  $('bookSearch').oninput = (e) => apply('search', e.target.value)
  $('errReason').onchange = (e) => apply('filter', e.target.value)
  $('errChapter').onchange = (e) => apply('chapter', e.target.value)
  paintNotebook()
}
function updateNotebookReason(q) {
  const reason = stat(q).error
  const tip = document.querySelector('.folio-check .fix-tip')
  if (tip) {
    tip.textContent = obstacleTips[reason] || ''
    tip.hidden = !tip.textContent
  }
  const item = errorCards(errorTab).find((t) => t.key === q.key)
  if (!item) return
  const row = document.querySelector('.notebook-row.picked .index-meta')
  if (row)
    row.innerHTML =
      row.textContent.slice(0, 2) +
      '　' +
      esc(reason || item.kind) +
      '<small>' +
      dayLabel(item.day) +
      '</small>'
  const meta = document.querySelector('.folio-top small')
  if (meta)
    meta.textContent =
      label(q) + (q.s.custom ? '' : ' · ' + (stages[q.level] || '迁移')) + (reason ? ' · ' + reason : '')
  if (notebook.filter && notebook.filter !== reason) paintNotebook()
}
handlers.bookReset = () => {
  resetNotebook()
  render(false)
}
handlers.errtab = (i) => jump(+i === 0 ? 'errors' : 'errors/' + bookTabs[i][0], true)
handlers.retry = (k) => repeatQuestion(questions[k])
handlers.retryGroup = () => start(markedQuestions(), errorTab === 2 ? 'favorite' : 'wrong')
handlers.printBook = () => worksheet(markedQuestions(), bookTabs[errorTab][1] + ' · 重做题单')
;
// selection.js
'use strict'
const modeInfo = {
  stage: ['阶段复习', '按学校进度，混合概念、计算和变式。可以逐题核对，也可以交卷后再看答案。', 'calendar'],
  one: ['一轮复习', '同一考点先做基础题，再做进阶题。对照两题，找出仍能使用原方法的条件。', 'book'],
  two: ['二轮复习', '混排跨章和深入题，限时独立作答。交卷前可改答案，交卷后再核对纸笔题。', 'flag'],
}
function weakTopic(s, evidence) {
  return (
    s.qs.some((q) => missed(q) || stat(q).help) ||
    (s.transfer && (missed(s.transfer) || stat(s.transfer).help)) ||
    db.seen[s.id] === 1 ||
    !!db.probes[s.id]?.weak ||
    evidence.checks.has(s.id) ||
    evidence.mistakes.has(s.id)
  )
}
function priorityFor(q, focus = 'balance', evidence, focusCode = null) {
  const a = stat(q),
    s = q.s
  const obstacle = missed(q) ? 155 : a.help ? 105 : 0
  const overdue = due(q) ? 52 + Math.min(32, Math.max(0, today() - (a.due ?? firstSeen(s) + 7))) : 0
  const related = evidence?.checks.has(s.id) || evidence?.mistakes.has(s.id) || db.probes[s.id]?.weak ? 52 : 0
  const recall = db.seen[s.id] === 1 ? 38 : 0
  const placement = diagnosisOpen(s) ? 24 : 0
  const fresh = !a.attempts ? (focus === 'fresh' ? 580 : 17) : a.day === today() && won(q) ? -52 : 0
  const exam = (focus === 'key' ? 0.84 : 0.32) * examScore(s)
  const classroom = s.code === focusCode ? 48 : 0
  const transfer = q.level === 4 && !a.attempts && due(q) ? 42 : 0
  return obstacle + overdue + Math.max(related, recall, placement) + fresh + exam + transfer + classroom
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
  const evidence = focus === 'weak' ? topicEvidence(all) : null
  const filtered = focus === 'weak' ? list.filter((s) => weakTopic(s, evidence)) : list
  const pool = filtered.flatMap((s) => s.qs)
  if (k === 'stage') return pool.filter((q) => q.level <= 2)
  if (k === 'one') return pool
  // Save the first encounter with the delayed problem until a whole week has passed.
  const transfer = filtered.map((s) => s.transfer).filter((q) => q && firstSeen(q.s) + 7 <= today())
  return [...pool.filter((q) => q.level >= 2), ...transfer]
}
function buildSelection(k, pool, limit, focus = 'balance', avoid = new Set(), focusCode = null) {
  if (!pool.length) return []
  const count = Math.min(pool.length, limit)
  const unique = [...new Set(pool.map((q) => q.s))]
  const evidence = topicEvidence(unique)
  // The preview remains stable when the student changes time or feedback
  // options. Only an explicit request for another set displaces old items.
  const priorities = new Map(
    unique.map((s) => {
      const introductory = k !== 'two' && focus !== 'key' && !s.qs.some((q) => stat(q).attempts)
      return [s, introductory ? 33 * foundations(s).depth : 0]
    })
  )
  const priority = new Map(
    pool.map((q) => [
      q,
      priorityFor(q, focus, evidence, focusCode) - priorities.get(q.s) - (avoid.has(q.key) ? 2000 : 0),
    ])
  )
  const top = (a, b) => priority.get(b) - priority.get(a) || a.level - b.level || a.key.localeCompare(b.key)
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
  return k === 'two'
    ? result
        .filter((_, i) => i % 3 === 0)
        .concat(
          result.filter((_, i) => i % 3 === 2),
          result.filter((_, i) => i % 3 === 1)
        )
    : result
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
  if (scope === 'current') return schoolChapters()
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
function selectionSummary(k, qs, pool, focus, changes) {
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
  if (qs.length === pool.length) note = '已用上范围内全部符合条件的题。' + note
  const unique = [...new Set(pool.map((q) => q.s))]
  const evidence = topicEvidence(unique)
  const weak = new Set(qs.filter((q) => weakTopic(q.s, evidence)).map((q) => q.s)).size
  const fresh = qs.filter((q) => !stat(q).attempts).length
  const guide = {
    balance: '优先选错题、用过提示的题和到期题。初学先巩固基础，再兼顾考频与章节覆盖。',
    weak: '只选近期仍有错题、依赖提示、判断易混或原理没想起来的考点。',
    key: '只选本科样本卷综合排序前约三分之一的主攻考点。',
    fresh: '优先选未做过的题。题量不足时，补入学过的内容。',
  }[focus]
  const info = [weak && '薄弱考点 ' + weak + ' 个', fresh && '未做过 ' + fresh + ' 题'].filter(Boolean)
  const topics =
    k === 'two'
      ? ''
      : Array.from(models)
          .map((id) => {
            const s = bySkill[id]
            return '<li>' + esc(s.name) + '<small>' + qs.filter((q) => q.s === s).length + ' 题</small></li>'
          })
          .join('')
  return `<div class="selection-head"><b>${qs.length} 题　·　${chapterCount} 章　·　${models.size} 个考点</b>
    ${pool.length > qs.length ? btn(icon('repeat', 15) + '换一组', 'reshuffle:' + k, 'text') : ''}</div>
    <p class="selection-types">${types.map((group) => `${label(group[0])} ${group.length}`).join('　')}${need ? '　需补练 ' + need : ''}</p>
    <p class="muted">${changes ? '已更换 ' + changes + ' 题。' : ''}${esc(note)}</p>
    <details class="selection-why"><summary>${k === 'two' ? '查看选题依据' : '查看考点与选题依据'}${icon('down', 15)}</summary>
      <p>${esc(guide)}${info.length ? info.join('，') + '。' : ''}</p>
      ${topics ? '<ul>' + topics + '</ul>' : ''}
    </details>`
}
function planSelection(mode, replace = false) {
  const ch = plannedChapters()
  if ($('chapterLabel')) $('chapterLabel').textContent = '已选 ' + ch.length + ' 章'
  const focus = $('intent').value
  const pool = selectionPool(mode, ch, focus)
  const last = replace ? previewPlan.qs : []
  const prior = new Set(last.map((q) => q.key))
  const focusCode = $('scope').value === 'current' ? schoolFocus() : null
  const qs = buildSelection(mode, pool, +$('quantity').value, focus, prior, focusCode)
  const changes = replace ? qs.filter((q) => !prior.has(q.key)).length : 0
  previewPlan = { mode, sub: ss(), qs }
  $('count').innerHTML = selectionSummary(mode, qs, pool, focus, changes)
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
    <label class="field">复习范围<select id="scope">${opts.map(([v, b]) => `<option value="${v}" ${v === 'current' ? 'selected' : ''}>${esc(b)}</option>`).join('')}</select></label>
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
;
// review.js
'use strict'
function upcoming() {
  const qs = subQuestions(),
    group = new Map()
  for (const q of qs) {
    const d = stat(q).due ?? (q.level === 4 ? firstSeen(q.s) + 7 : Infinity)
    if (!Number.isFinite(d)) continue
    const days = Math.max(0, d - today())
    if (!group.has(days)) group.set(days, [])
    group.get(days).push(q)
  }
  return [...group.entries()].sort((a, b) => a[0] - b[0])
}
function weekQueue() {
  const solve = new Map(upcoming()),
    memory = recallSchedule(),
    apply = caseSchedule(),
    handbookPlan = guideSchedule(),
    originals = new Map()
  for (const it of sheetRecall()) {
    const d = Math.max(0, db.originals[it.key].due - today())
    if (!originals.has(d)) originals.set(d, [])
    originals.get(d).push(it)
  }
  const result = []
  for (let d = 0; d <= 30; d++) {
    const qs = solve.get(d) || [],
      lesson = memory.get(d)?.lesson || [],
      exam = memory.get(d)?.exam || []
    const original = originals.get(d) || []
    const scenarios = apply.get(d) || []
    const leaves = handbookPlan.get(d) || []
    const total = qs.length + lesson.length + exam.length + original.length + scenarios.length + leaves.length
    const date = new Date((today() + d) * 86400000)
    result.push({ d, qs, lesson, exam, original, scenarios, leaves, total, date })
  }
  return result
}
function weekDayLabel(day) {
  if (!day) return '今天'
  if (day === 1) return '明天'
  return '周' + '日一二三四五六'[new Date((today() + day) * 86400000).getUTCDay()]
}
function dayBar(queue) {
  const days = queue.slice(0, 7)
  const max = Math.max(...days.map((d) => d.total))
  const sum = days.reduce((n, d) => n + d.total, 0)
  const first = queue.find((d) => d.total)
  const hint = first ? `下次复习在 ${dayStamp(today() + first.d)}。` : '完成练习后，这里会显示下次复习日期。'
  return `<div class="due-days${sum ? '' : ' empty-week'}" role="group" aria-label="未来七天复习安排">
   ${days
     .map(({ d, qs, lesson, exam, original, scenarios, leaves, total, date }) => {
       const parts = [
         [qs.length, '道练习'],
         [lesson.length, '项原理'],
         [exam.length, '道真题回忆'],
         [original.length, '道原卷选择题'],
         [scenarios.length, '道综合题'],
         [leaves.length, '条手册自测'],
       ].filter((x) => x[0])
       const title =
         dayStamp(today() + d) +
         '，' +
         (parts.length ? parts.map(([n, label]) => n + label).join('、') : '暂无复习任务')
       const chart = sum
         ? `<div class="day-chart" aria-hidden="true">${total ? `<span style="height:${Math.max(9, (total / max) * 100)}%"><i style="height:${(100 * (lesson.length + exam.length)) / total}%"></i></span>` : ''}</div><span class="due-count">${total || '–'}</span>`
         : ''
       return btn(
         `<small>${weekDayLabel(d)}</small><b>${date.getUTCDate()}</b>${chart}`,
         'dayQueue:' + d,
         (d === 0 ? 'today ' : '') + (total ? 'booked' : 'free'),
         `title="${esc(title)}" aria-label="${esc(title)}"${!d ? ' aria-current="date"' : ''}`
       )
     })
     .join('')}${!sum ? calendarCove() : ''}</div>
   ${sum ? `<div class="chart-label"><span>练习与自测</span><span>口述回忆</span><small>共 ${sum} 项</small></div>` : `<p class="week-rest">${hint}</p>`}`
}
function upcomingPanel(queue) {
  const next = queue[6].date,
    now = queue[0].date
  const dateLabel = (a) => a.getUTCMonth() + 1 + '/' + a.getUTCDate()
  return `<section class="revision-calendar"><div class="rowhead">
   <h2>未来 7 天 <small>${dateLabel(now)} – ${dateLabel(next)}</small></h2>
   ${btn('全部日程' + icon('right', 15), 'calendar', 'text')}</div>${dayBar(queue)}</section>`
}
function todayReview(queue) {
  const active = currentRun()
  const ids = scopeTopics()
  const run =
    active && (!db.scope[ss()] || active.keys.every((k) => ids.has(questions[k]?.s.id))) ? active : null
  const { qs, lesson, exam, original, scenarios, leaves } = queue[0],
    wrong = subQuestions().filter(missed)
  const checks = pendingChecks().length
  const transfer = qs.filter((q) => q.level === 4 && !stat(q).attempts).length
  const studied = hasStudied(),
    recall = lesson.length + exam.length
  let name = '',
    desc = '',
    call = ''
  if (run) {
    const count = run.deferred ? paperOverview(run).answered : Object.keys(run.results).length
    name = run.name
    desc = freezeRun(run)
      ? '交卷后的纸笔自评尚未完成。'
      : `已作答 ${count} / ${run.keys.length} 题。接着上次的进度完成本组。`
    call = action(freezeRun(run) ? '继续自评' : '继续训练', 'resume')
  } else if (qs.length) {
    name = `${qs.length} 题待回顾`
    desc =
      (transfer ? `含 ${transfer} 道一周后的迁移题。` : '') + '每组最多 8 题，先做曾经出错和用过提示的题。'
    call = action('开始回顾', 'due')
  } else if (original.length) {
    name = `${original.length} 道原题到期`
    desc = '对照原卷再做一次。每组最多 8 题，练完后查看错项和思路。'
    call = action('重做原题', sheetAct('due-' + ss()))
  } else if (scenarios.length) {
    name = scenarios.length + ' 道综合变式到期'
    desc = '上次做过同专题的另一题。试试换一组条件还能否独立完成。'
    call = action('练习变式', casePath(scenarios[0]))
  } else if (recall) {
    name = `${recall} 项待回忆`
    desc =
      [lesson.length && `${lesson.length} 个原理`, exam.length && `${exam.length} 道真题的第一步`]
        .filter(Boolean)
        .join('、') + '。先遮住答案，独立复述依据。'
    call = action('开始回忆', 'sprintDue:' + (lesson.length ? 'lesson' : 'exam'))
  } else if (leaves.length) {
    name = leaves.length + ' 条手册自测到期'
    desc = '合上讲解再判断，答完后回到易错条件核对。'
    call = action('自测回顾', 'guideDue')
  } else if (wrong.length) {
    name = `${wrong.length} 题待订正`
    desc = '今天的到期任务已清空。可以回看做错的题目，先检查最容易漏掉的条件。'
    call = action('去订正', 'go:errors')
  } else if (checks) {
    name = `${checks} 个判断待辨析`
    desc = '用新题再看一次易错条件，找出哪一步需要换思路。'
    call = action('继续辨析', 'go:errors/checks')
  } else if (studied) {
    name = '今天没有到期任务'
    const next = queue.find((t) => t.total)
    desc = next
      ? `下次回顾在 ${dayStamp(today() + next.d)}，预计 ${next.total} 项。现在可以继续学新课。`
      : '可以继续学新课，或按学校进度安排一次阶段复习。'
    call = action('继续学习', 'go:home')
  } else {
    const next = recommended()[0]
    name = '还没有需要复习的题'
    desc = '完成一次练习后，做错的题会记在错题本里。独立答对的题，明天再来试一次。'
    call = action('学「' + esc(next.name) + '」', 'go:lesson/' + next.id)
  }
  const side =
    (run && queue[0].total) ||
    ((qs.length || recall) && original.length) ||
    (scenarios.length && qs.length + original.length + recall) ||
    (leaves.length && queue[0].total > leaves.length)
      ? btn('查看到期任务', 'dayQueue:0', 'text')
      : active && !run
        ? btn('接着上次', 'go:log/' + ss(), 'text')
        : qs.length && recall
          ? btn('另有 ' + recall + ' 项回忆', 'dayQueue:0', 'text')
          : btn('如何排期', 'intervals', 'text')
  return `<section class="revision-priority"><div class="priority-label">${pixelArt('calendar', 27)}今天　·　${dayStamp(today())}</div>
     <h2>${esc(name)}</h2><p>${esc(desc)}</p>
     <div class="actions">${call}${side}</div></section>`
}
handlers.intervals = () =>
  pop(
    '复习怎么排',
    `
 <div class="interval-rule"><p>答题和回忆分开安排。每次复习后都会按最新结果更新时间。提前做对保留原日期，当天重复做对也不延长间隔。</p>
 <div class="interval-sequence" aria-label="逐步拉开复习间隔">${[1, 3, 7, 14, 30].map((n, i) => `${i ? icon('right', 14) : ''}<b>${n} 天</b>`).join('')}</div>
 <h3>答题</h3><p>独立答对后，按上面的间隔回顾。做错、跳过或使用提示，次日再练。首次做过某关的训练题满 7 天后，会有一道新情境迁移题。</p>
 <h3>原卷作答</h3><p>与练习题采用同样的间隔，单独按正确选项核对。改正一道原题后，次日再复习。</p><h3>口述回忆</h3><p>能独立说出第一步或原理，也会按上面的间隔复习。选择“再想一遍”会留在当日。回忆自评不影响闯关成绩。</p>
 <h3>综合变式</h3><p>完成同专题的第一题后，隔 3 天提醒练另一题。可以提前练完，已完成就不再提醒。</p><h3>手册自测</h3><p>答错或跳过先留在今天。看过讲解再答对，次日独立重测。隔日合上讲解答对，会逐步拉开间隔。</p><h3>误区辨析</h3><p>课堂变式、灯塔挑战、实验追问、真题对读和综合题暴露的易错点，集中在错题本的“易混判断”。答对后移出。</p></div>`
  )
handlers.calendar = () => {
  const days = weekQueue().filter((day) => day.total)
  pop(
    '全部日程',
    `<p>今天包含逾期项。调整范围后，之前学过的内容仍按原计划复习。点日期查看详情。</p>` +
      (days
        .map(({ d, qs, lesson, exam, original, scenarios, leaves, total }) =>
          btn(
            `<div><b>${dayStamp(today() + d)}　${weekDayLabel(d)}</b>
       <small>练习 ${qs.length}　·　原理 ${lesson.length}　·　真题口述 ${exam.length}　·　原卷 ${original.length}${scenarios.length ? '　·　综合 ' + scenarios.length : ''}${leaves.length ? '　·　手册 ' + leaves.length : ''}</small></div>
       <span>${total} 项</span>${icon('right', 16)}`,
            'dayQueue:' + d,
            'reportrow'
          )
        )
        .join('') || '<p class="no-date">还没有到期任务。先做一组训练，再来查看复习计划。</p>') +
      `<div class="actions">${btn('如何排期' + icon('right', 15), 'intervals', 'text')}</div>`
  )
}
handlers.dayQueue = (value) => {
  const d = +value
  const { qs, lesson, exam, original, scenarios, leaves, total } = weekQueue()[d]
  const section = (name, list, what, target) => {
    if (!list.length) return ''
    const data = [...new Set(list.map(what))]
    return `<section><div class="rowhead"><h3>${name} · ${list.length}</h3>${d ? '' : btn('现在开始' + icon('right', 16), target, 'text')}</div>
   <ul>${data.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></section>`
  }
  pop(
    `${dayStamp(today() + d)}　${weekDayLabel(d)}`,
    `<div class="day-detail">
   ${!total ? '<p>这一天暂时没有安排。</p>' : `<p>${d ? '这是当前预计的任务。每次作答后，日程会跟着更新。' : '包含逾期项和此前范围内的任务。可分组完成。'}</p>`}
   ${section('练习题', qs, (q) => q.s.name + (q.level === 4 ? ' · 迁移' : ''), 'due')}
   ${section('原卷选择题', original, (it) => examLabel(it), sheetAct('due-' + ss()))}
   ${section('综合变式', scenarios, caseReadingTitle, scenarios.length ? casePath(scenarios[0]) : '')}
   ${section('手册自测', leaves, (l) => l.name, 'guideDue')}
   ${section('原理回忆', lesson, (s) => s.name, 'sprintDue:lesson')}
   ${section('真题起手式', exam, (it) => examLabel(it), 'sprintDue:exam')}
   <div class="actions">${btn(icon('time', 16) + '全部日程', 'calendar', 'text')}${btn('如何排期', 'intervals', 'text')}</div></div>`
  )
}

function weakLinks() {
  const tasks = []
  const base = rangeSkills()
  const { checks, mistakes } = topicEvidence(base, ss(), currentScope())
  for (const s of base) {
    const questions = [...s.qs, s.transfer].filter(Boolean)
    const recent = questions.filter((q) => missed(q) || stat(q).help)
    const count = recent.length
    const item = mistakes.get(s.id),
      probe = checks.get(s.id),
      concept = db.seen[s.id] === 1
    if (!count && !probe && !concept && !item) continue
    const score =
      (recent.length ? Math.max(...recent.map((q) => priorityFor(q))) : 0) +
      examScore(s) / 4 +
      (probe ? 45 : 0) +
      (item ? 52 : 0) +
      (concept ? 18 : 0) +
      10 * count
    tasks.push({ score, s, recent, probe, concept, item })
  }
  return tasks.sort((a, b) => b.score - a.score)
}
function weakChapterPanel() {
  const tasks = weakLinks()
  const short = tasks.slice(0, 4)
  const list = short.length
    ? `<div class="surface issue-list">
   ${short
     .map(({ s, recent, probe, concept, item }) => {
       const evidence = [
         recent.length && recent.length + ' 题需重做',
         item && '真题待订正',
         probe && '判断易混',
         concept && '原理待回想',
       ]
         .filter(Boolean)
         .join(' · ')
       return btn(
         `${pixelArt(s.code, 32)}<span><b>${esc(s.name)}</b><small>${evidence}</small></span>${icon('right', 16)}`,
         'targeted:' + s.id,
         'retrieval-link'
       )
     })
     .join('')}</div>`
    : ''
  const wrong = pendingChecks().length
  const useful = wrong
    ? btn('辨清 ' + wrong + ' 个判断' + icon('right', 16), 'go:errors/checks', 'text')
    : btn('去错题本' + icon('right', 16), 'go:errors', 'text')
  return tasks.length
    ? `<section class="target-links">
    <div class="rowhead"><h2>优先补练</h2>${useful}</div>${list}</section>`
    : ''
}
handlers.targeted = (id) => {
  const task = weakLinks().find((t) => t.s.id === id)
  if (!task) return
  const { s, recent, probe, concept, item } = task
  const reasons = [...new Set(recent.map((q) => stat(q).error).filter(Boolean))]
  pop(
    s.name,
    `<div class="target-plan">
  <p>${esc(s.lead)}</p>
  <div class="formula">${esc(s.rule)}</div>
  ${reasons.map((r) => `<p><b>${esc(r)}</b>　${esc(obstacleTips[r])}</p>`).join('')}
  ${item ? btn('回看真题 · ' + esc(examLabel(item)) + icon('right', 15), itemAct(item), 'text') : ''}
  ${probe ? btn('重辨条件' + icon('right', 15), 'targetCheck:' + id, 'text') : ''}
  ${recent.map((q) => btn(`<div><b>${stages[q.level] || '迁移'}　·　${label(q)}</b><small>${missed(q) ? '待订正' : '用过提示'}</small></div><span>重做</span>${icon('right', 16)}`, 'retry:' + q.key, 'reportrow')).join('')}
  <div class="actions">${action(concept ? '回忆原理' : '重看讲解', 'go:lesson/' + s.id + (concept ? '/recall' : ''))}
  ${recent.length > 1 ? btn('重练 ' + recent.length + ' 题', 'retryTopic:' + id, 'btn') : btn('四阶训练', 'learn:' + s.id, 'btn')}${abilityButton(s)}</div>
 </div>`
  )
}
handlers.retryTopic = (id) => {
  const task = weakLinks().find((t) => t.s.id === id)
  if (task?.recent?.length) start(task.recent, 'wrong', task.s.name + ' · 补练')
}
handlers.targetCheck = (id) => {
  const list = pendingChecks()
  const entry = topicEvidence(rangeSkills(), ss(), currentScope()).checks.get(id)
  const j = list.findIndex((item) => item.key === entry?.key)
  jump('errors/checks')
  if (j < 0) return
  resetNotebook()
  notebook.key = list[j].key
  notebook.page = Math.floor(j / notebookSize)
  render(false)
  $('bookEntry')?.scrollIntoView({ block: 'start' })
}
function chapterAtlas() {
  const chs = mainChapters(ss()),
    all = mainS()
  const focus = schoolFocus()
  const progress = books[ss()].slice(0, -2).map(([title], i) => {
    const group = chs.filter((c) => c.i === i)
    const buttons = group.map((c) => {
      const list = c.list.filter((s) => !s.custom)
      const cleared = list.filter(complete).length
      const stable = list.filter(mastered).length
      const studied = list.some((s) => s.qs.some((q) => stat(q).attempts))
      const cls =
        stable === list.length ? 'verified' : cleared === list.length ? 'cleared' : studied ? 'started' : ''
      const desc = `${title} 第 ${c.num} 章 ${c.title} · 通过 ${cleared}/${list.length} 关，其中 ${stable} 关稳定`
      return btn(
        String(c.num),
        'atlas:' + c.code,
        cls,
        `aria-label="${esc(desc)}" title="${esc(desc)}"` + (c.code === focus ? ' aria-current="step"' : '')
      )
    })
    return `<div class="atlas-volume"><b>${esc(title)}</b>
     <div class="chapter-boxes" role="group" aria-label="${esc(title)}">${buttons.join('')}</div></div>`
  })
  return `<section class="mastery-atlas">${cardsHeader('主线掌握情况', 'courseInfo', '判定方法')}
  <div class="surface atlas-body"><div class="atlas-score">
    <span><b>${all.filter(complete).length}</b> / ${all.length} 关通过</span><span><b>${all.filter(mastered).length}</b> 关稳定</span>
  </div><div class="atlas-volumes">${progress.join('')}</div>
  <div class="atlas-legend">${[
    ['', '未练'],
    ['started', '已练'],
    ['cleared', '通过'],
    ['verified', '稳定'],
  ]
    .map(([k, name]) => `<span><i class="${k}"></i>${name}</span>`)
    .join('')}</div>
  <small>按教材章号排列。点章号查看每一关。</small></div></section>`
}
handlers.courseInfo = () =>
  pop(
    '主线掌握情况',
    `<p>统计必修和选择性必修课程。数字与教材章号对应，点开可查看各关进度。</p>
  <div class="interval-rule"><h3>通过</h3><p>在理解、巩固、串联和深入四阶题中各自独立答对。用过提示的题需要重新独立完成。</p>
  <h3>稳定</h3><p>四阶通过，且在首次练习至少 7 天后独立通过新的迁移题。后续再做错，会回到待巩固状态。</p></div>`
  )
handlers.atlas = (code) => {
  const ch = chapters[code],
    set = ch.list.filter((s) => !s.custom)
  pop(
    ch.title,
    `<p>${esc(ch.book)}　·　${set.length} 关</p><div class="atlas-list">
 ${set
   .map((s) => {
     const status = mastered(s) ? '稳定' : complete(s) ? '已通过' : done(s) + ' / 4'
     const dueText = stat(s.transfer).attempts
       ? won(s.transfer)
         ? '已通过迁移题'
         : '迁移题需重练'
       : Number.isFinite(firstSeen(s))
         ? firstSeen(s) + 7 <= today()
           ? '迁移题已到期'
           : `${dayStamp(firstSeen(s) + 7)} 开放迁移题`
         : '尚未安排迁移题'
     return btn(
       `<div><b>${esc(s.name)}</b><small>${dueText}</small></div><span>${status}</span>${icon('right', 15)}`,
       'go:lesson/' + s.id,
       'reportrow'
     )
   })
   .join(
     ''
   )}</div><div class="actions">${action('本章测试', 'chapter:' + code)}${btn('本章速记', 'memorize:' + code, 'btn')}</div>`
  )
}
pages.review = (sub, detail, key) => {
  if (detail === 'story' && sub === ss() && key) return episodePage(key)
  const queue = weekQueue()
  const wrong = correctionCount()
  $('app').innerHTML = `
   ${title('复习', '', `<div class="actions">${btn(esc(rangeName(ss(), currentScope())) + icon('down', 14), 'range', 'text muted')}${btn(waymark('errors', 22) + '错题本' + (wrong ? ' ' + wrong : ''), 'go:errors', 'text notebook-door')}</div>`)}
   <div class="surface revision-head">${todayReview(queue)}${upcomingPanel(queue)}</div>
   ${sheetDoor()}${weakChapterPanel()}
   <section class="paper-picker">${cardsHeader('按进度组卷', 'report', '训练记录')}
     <div class="surface">${Object.entries(modeInfo)
       .map(([k, [name, desc, sprite]]) =>
         btn(
           `${pixelArt(sprite, 36)}<span><b>${name}</b><small>${desc}</small></span>${icon('right', 18)}`,
           'config:' + k,
           'choose-paper'
         )
       )
       .join('')}</div></section>
   <div class="review-options">
    <details class="class-fold" id="reviewRecall"><summary>${pixelArt('book', 24)}<b>背知识点</b><small>原理与手册自测</small>${icon('down', 15)}</summary>
      <div class="revision-columns">${recallPanel()}${guideReviewDoor()}</div>
    </details>
    <details class="class-fold" id="reviewTopics"><summary>${pixelArt('map', 24)}<b>跨章复习</b><small>综合题与专题</small>${icon('down', 15)}</summary>
      ${pathsPane()}${episodeShelf(ss())}
    </details>
    <details class="class-fold"><summary>${pixelArt('chart', 24)}<b>各章进度</b>${icon('down', 15)}</summary>
      ${chapterAtlas()}
    </details>
   </div>`
}

handlers.due = () => {
  const qs = subQuestions().filter(due)
  if (!qs.length) {
    pop(
      '还没有到期任务',
      '<p>独立完成练习后，明天会安排第一次回想。你也可以现在按章节组一份练习。</p><div class="actions">' +
        action('选择复习范围', 'config:stage') +
        btn('查看日程', 'go:review', 'btn') +
        '</div>'
    )
    return
  }
  start(smart(qs, 8), 'due')
}
handlers.chapter = (code) =>
  start(
    smart(
      chapters[code].list.flatMap((s) => s.qs),
      6
    ),
    'chapter',
    chapters[code].title + ' · 章测'
  )
;
// reports.js
'use strict'
const reportStatus = (out) => (out.skip ? '已跳过' : !out.ok ? '需订正' : out.help ? '有提示' : '独立完成')
const reportGood = (out) => out.ok && !out.help
function reviewSummary(report) {
  const { keys, results } = report
  const weak = keys.filter((k) => !reportGood(results[k]))
  const assisted = keys.filter((k) => results[k].ok && results[k].help).length
  const skipped = keys.filter((k) => results[k].skip).length
  const flags = keys.filter((k) => report.flags?.includes(k))
  const done = keys.length - weak.length
  const total = keys.reduce((a, k) => a + results[k].time, 0)
  const timed = keys
    .filter((k) => !results[k].skip && results[k].time > 0)
    .sort((a, b) => results[b].time - results[a].time)
  const first = weak
    .slice()
    .sort(
      (a, b) =>
        Number(results[a].ok) - Number(results[b].ok) || examScore(questions[b].s) - examScore(questions[a].s)
    )[0]
  const gaps = weak.length && supportsReportRepair(report) ? reportGaps(report, weak) : weak
  return { weak, gaps, assisted, skipped, flags, done, total, timed, first }
}
function reportNumbers(report, summary) {
  const { duration, keys, delayed, limit } = report
  const { weak, total, done, assisted, skipped, gaps } = summary
  const revised = gaps.length < weak.length
  const wall = limit || delayed
  return `<div class="resultstats">
    <div><strong>${done} / ${keys.length}</strong><small>${revised ? '交卷时独立完成' : '独立完成'}</small></div>
    <div><strong>${elapsed(wall ? duration : total)}</strong><small>${wall ? '交卷用时' : '答题用时'}</small></div>
    <div><strong>${gaps.length}</strong><small>${revised ? '仍需补练' : '待巩固'}</small></div></div>
    ${limit ? `<div class="time-cap"><progress max="${limit}" value="${Math.min(duration, limit)}" aria-label="使用的建议时间"></progress><span>建议 ${elapsed(limit)} · ${duration > limit ? '超时 ' : '剩余 '}${elapsed(Math.abs(duration - limit))}</span></div>` : ''}
    ${weak.length && report.mode !== 'diagnostic' ? `<div class="review-captions">${revised ? '交卷时　' : ''}${[weak.length - skipped - assisted > 0 && '未答对 ' + (weak.length - skipped - assisted), skipped && '跳过 ' + skipped, assisted && '提示后完成 ' + assisted].filter(Boolean).join('　·　')}</div>` : ''}`
}
// A report is historical. Recompute only the next action, using the latest
// independent attempts. Preserve the original order for group retries.
function reportGaps(r, keys = r.keys) {
  return keys.filter((k) => questions[k] && !reportGood(r.results[k]) && !won(questions[k]))
}
function reportFocus(r, gaps) {
  if (!gaps.length) return
  if (r.mode === 'diagnostic') {
    const plan = lessonPlan(r.sub, r.scope || currentScope())
    const s = plan.find((topic) => gaps.some((k) => questions[k].s === topic.s))?.s
    return gaps.find((k) => questions[k].s === s) || gaps[0]
  }
  // Attempted errors before omissions and aided successes. Start with
  // simpler conditions before asking for a derivation in the same group.
  const priority = (k) => (r.results[k].ok ? 2 : r.results[k].skip ? 1 : 0)
  return gaps
    .slice()
    .sort(
      (a, b) =>
        priority(a) - priority(b) ||
        questions[a].level - questions[b].level ||
        examScore(questions[b].s) - examScore(questions[a].s)
    )[0]
}
function repairAction(r, key) {
  return action('拆解第 ' + (r.keys.indexOf(key) + 1) + ' 题', 'questionSteps:' + key + ':' + r.date)
}
function supportsReportRepair(r) {
  return r.mode !== 'chain' && r.mode !== 'custom' && r.keys.every((k) => workedScenes[k])
}
// Store the report link in this history entry only. Other tabs, in-progress
// tests and the saved syllabus must not change when revisiting an old report.
handlers.reportRetry = (key, date) => {
  const q = questions[key]
  if (!q) return
  const report = db.reports.find((r) => r.date === +date && r.sub === ss() && r.keys.includes(key))
  repeatQuestion(q)
  if (report && route === 'quest' && args[0] === q.s.id && +args[1] === 6 && +args[2] === q.level + 1)
    history.replaceState({ ...history.state, repair: report.date }, '')
}
function afterReportRepair(q) {
  const date = history.state?.repair
  if (!date || !won(q)) return ''
  const r = db.reports.find((item) => item.date === date && item.sub === ss())
  if (!r?.keys.includes(q.key) || reportGood(r.results[q.key])) return ''
  const left = reportGaps(r)
  const key = reportFocus(r, left)
  const diag = r.mode === 'diagnostic'
  const offer = key ? repairAction(r, key) : action('回到学习台', 'go:home')
  const note = key
    ? '还有 ' +
      left.length +
      (diag ? ' 道诊断题' : ' 道题') +
      '待补。接着看「' +
      partName(questions[key]) +
      '」。'
    : '这组题中卡住的地方都已独立做对。原报告保留首次作答记录。'
  return `<p class="quest-next-note">${esc(note)}</p><div class="quest-response">${offer}${btn(diag ? '回看诊断' : '回看报告', 'go:result/' + date, 'text')}</div>`
}
function reportTarget(r, { weak, first, gaps }) {
  if (r.mode === 'diagnostic') return diagnosticBrief(r)
  const repair = weak.length && supportsReportRepair(r)
  if (repair) {
    weak = gaps
    first = reportFocus(r, gaps)
  }
  const s = first ? questions[first].s : recommended().find((s) => !complete(s))
  const firstQ = questions[first]
  let head,
    advice,
    guide = '',
    act
  if (first) {
    const n = r.keys.indexOf(first) + 1
    head = `第 ${n} 题　·　${repair ? partName(firstQ) : s.name}`
    advice = firstQ.hint
    guide = r.mode === 'one' && firstQ.level >= 2 ? '再看这个方法能否迁移' : '订正时先看'
    act = repair
      ? repairAction(r, first)
      : s.custom
        ? action('重新作答', 'retry:' + first)
        : action('重看图解', 'go:lesson/' + s.id)
  } else if (s) {
    head = s.name
    advice = s.lead
    guide = repair ? '已独立补完本组错题' : '下一关建议'
    act = action('进入下一关', 'go:lesson/' + s.id)
  } else {
    head = '当前范围已全部过关'
    advice = '隔一周后，用新情境再检查能否把方法迁移过去。'
    act = action('查看复习安排', 'go:review')
  }
  const iconCode = first ? s.code : 'badge'
  return `<div class="target-hint">
   ${pixelArt(iconCode, 45)}<div>${guide ? `<small>${guide}</small>` : ''}<h2>${esc(head)}</h2><p>${esc(advice)}</p></div></div>
   <div class="actions">${act}
    ${weak.length ? btn(`重练 ${weak.length} 题`, 'redo:' + r.date, 'btn') : btn('回学习台', 'go:home', 'btn')}
    ${btn('看日程' + icon('right', 15), 'go:review', 'text')}</div>`
}
function reportBar(r, key, i, max) {
  const out = r.results[key],
    ok = reportGood(out)
  const label = reportStatus(out)
  const flag = r.flags?.includes(key)
  return btn(
    `<span style="height:${Math.max(5, (out.time / max) * 70)}px">${flag ? '<i></i>' : ''}</span><small>${i + 1}</small>`,
    'resultItem:' + key,
    'timing-column' + (ok ? '' : out.skip ? ' skipped' : ' pending'),
    `aria-label="第 ${i + 1} 题，${label}，用时 ${elapsed(out.time)}${flag ? '，已标记' : ''}" title="${esc(label + '　' + elapsed(out.time))}"`
  )
}
function questionPace(r, summary) {
  const { keys, results } = r
  if (keys.length < 2) return ''
  const k = summary.timed[0],
    q = questions[k]
  const max = Math.max(1, ...keys.map((k) => results[k].time))
  return `<div class="surface result-pace">
   <div class="rowhead"><h2>${pixelArt('P02', 26)}每题用时</h2><small>点题号回看</small></div>
   <div class="time-bars" role="group" aria-label="按用时高低对照各题">${keys.map((key, i) => reportBar(r, key, i, max)).join('')}</div>
   <div class="time-legend"><span>独立</span><span>${summary.weak.length > summary.gaps.length ? '当时未独立完成' : '待巩固'}</span><span>跳过</span>${summary.flags.length ? `<span>标记 ${summary.flags.length}</span>` : ''}</div>
   ${q ? `<div class="pace-task"><b>第 ${keys.indexOf(k) + 1} 题用时最长　${elapsed(results[k].time)}</b><p>${esc(q.hint)}</p></div>` : '<small>还没有计入用时的已答题目。</small>'}
   ${r.limit || r.delayed ? '<small>分题用时只计答题页。交卷用时包含退出时间，不含交卷后的自评。</small>' : ''}
 </div>`
}
function pairReport(r) {
  if (r.mode !== 'one') return ''
  const pairs = []
  for (let i = 0; i < r.keys.length; i += 2) {
    const [a, b] = r.keys.slice(i, i + 2),
      s = questions[a].s
    if (!b || questions[b].s !== s || questions[a].level > 1 || questions[b].level < 2) continue
    const x = reportGood(r.results[a]),
      y = reportGood(r.results[b])
    const cause = x ? (y ? '两步都能独立完成' : '换情境后卡住了') : y ? '回看基础条件' : '先补基础依据'
    pairs.push(`<details class="pair-answer">
     <summary><div><b>${esc(s.name)}</b><small>${cause}</small></div>
     <div class="pair-lights">${[x, y].map((on, j) => `<span class="${on ? 'ok' : 'retry'}">${icon(on ? 'check' : 'repeat', 13)}${j ? '进阶' : '基础'}</span>`).join('')}</div>${icon('down', 15)}</summary>
     <div class="pair-next"><div>${btn('第 ' + (i + 1) + ' 题' + icon('right', 14), 'resultItem:' + a, 'text')}<p>${esc(questions[a].text)}</p></div>
     <div>${btn('第 ' + (i + 2) + ' 题' + icon('right', 14), 'resultItem:' + b, 'text')}<p>${esc(questions[b].text)}</p></div></div>
     <p><b>共同依据</b>　${esc(s.rule)}</p><p><b>换题要看</b>　${esc(s.trap)}</p>
   </details>`)
  }
  return pairs.length
    ? `<section class="report-section">${cardsHeader('基础与进阶对照')}<div class="surface pair-panel">${pairs.join('')}</div></section>`
    : ''
}

function reportReason(r, q) {
  const reason = r.results[q.key].reason || ''
  return `<div class="reason report-reason"><p>这次卡在哪里？</p><div class="actions">${errTypes.map((t, i) => btn(t, 'reportCause:' + r.date + ':' + q.key + ':' + i, t === reason ? 'selected' : '', `aria-pressed="${t === reason}"`)).join('')}</div>
 ${obstacleTips[reason] ? `<p class="fix-tip">${esc(obstacleTips[reason])}</p>` : ''}</div>`
}
handlers.reportCause = (date, key, i, el) => {
  const r = db.reports.find((t) => t.date == date)
  if (!r || !r.results[key]) return
  const out = r.results[key]
  out.reason = out.reason === errTypes[i] ? '' : errTypes[i]
  const latest = db.reports.find((t) => t.results[key] && !reportGood(t.results[key]))
  const a = db.answers[key]
  if (
    latest === r &&
    a &&
    (!a.obstacle?.attempt || a.obstacle.attempt === out.attempt) &&
    !currentRun()?.results[key]
  )
    a.error = out.reason
  save()
  el.closest('.report-reason').outerHTML = reportReason(r, questions[key])
}
function reportQuestion(r, key) {
  const q = questions[key],
    s = q.s,
    out = r.results[key],
    weak = !reportGood(out)
  const order = sheetOrder(q, r)
  return `<div class="answer-grid">
   <div class="recap-task"><p class="folio-stem">${esc(q.text)}</p>
    ${solvedGraphic(q, true)}${choiceList(q, order)}${order.length && !r.order?.[key] ? '<small>旧记录未保存选项顺序，按选项内容核对。</small>' : ''}</div>
   <div>${correctionSheet(q, out)}</div>
  </div>
   ${weak ? reportReason(r, q) : ''}
   <div class="answer-links">
    <div class="actions">${star(q)}${journalButton(q.key)}${s.custom ? '' : btn('看讲解' + icon('right', 15), 'go:lesson/' + s.id, 'text')}</div>
    ${btn('重做本题' + icon('arrow', 16), weak && supportsReportRepair(r) ? 'reportRetry:' + q.key + ':' + r.date : 'retry:' + q.key, 'btn')}
   </div>`
}
function reportList(r, summary) {
  const revised = summary.weak.length > summary.gaps.length
  return `<section class="report-section by-item">
   <div class="rowhead"><h2>分题回看</h2><div class="actions">
    <select id="resultFilter" aria-label="筛选作答结果">
     <option value="all">全部 ${r.keys.length} 题</option>
     ${revised && summary.gaps.length ? `<option value="gaps">仍需补练 ${summary.gaps.length} 题</option>` : ''}
     ${summary.weak.length ? `<option value="weak">${revised ? '原需巩固' : '待巩固'} ${summary.weak.length} 题</option>` : ''}
     ${summary.flags.length ? `<option value="marked">已标记 ${summary.flags.length} 题</option>` : ''}
     <option value="duration">按用时排序</option>
    </select>
    ${btn(icon('sheet', 16) + '打印题单', 'printReport:' + r.date + ':all', 'text', 'id="printReportSet"')}
   </div></div>
   <div class="surface question-review">${r.keys
     .map((k, i) => {
       const q = questions[k],
         res = r.results[k],
         ok = reportGood(res),
         fixed = revised && !ok && !summary.gaps.includes(k)
       const name = r.mode === 'lesson' ? stages[q.level] : q.s.name
       return `<details data-result-key="${esc(k)}">
        <summary>
          <span class="result-ordinal">${i + 1}</span>
          <span class="result-topic">${esc(name)}${r.flags?.includes(k) ? icon('flag', 14) : ''}</span>
          <small>${elapsed(res.time)}</small>
          <span class="result-mark ${ok || fixed ? 'ok' : 'retry'}">${fixed ? '已补完' : reportStatus(res)}</span>${icon('down', 16)}
        </summary>
        <div class="answer-content"></div></details>`
     })
     .join('')}</div></section>`
}
function mountReport(r, summary) {
  const entries = new Map(
    Array.from(document.querySelectorAll('[data-result-key]'), (el) => [el.dataset.resultKey, el])
  )
  for (const [k, el] of entries) {
    el.ontoggle = () => {
      if (!el.open || !el.isConnected) return
      const body = el.querySelector('.answer-content')
      if (!body.children.length) body.innerHTML = reportQuestion(r, k)
    }
  }
  const filter = $('resultFilter')
  filter.onchange = () => {
    const mode = filter.value
    const order = r.keys.slice()
    if (mode === 'duration') order.sort((a, b) => r.results[b].time - r.results[a].time)
    const container = document.querySelector('.question-review')
    for (const k of order) {
      const node = entries.get(k)
      node.hidden =
        (mode === 'gaps' && !summary.gaps.includes(k)) ||
        (mode === 'weak' && !summary.weak.includes(k)) ||
        (mode === 'marked' && !summary.flags.includes(k))
      container.append(node)
    }
    $('printReportSet').dataset.act = 'printReport:' + r.date + ':' + mode
  }
}
handlers.resultItem = (k) => {
  const dest = document.querySelector(`[data-result-key="${k}"]`)
  if (!dest) return
  const filter = $('resultFilter')
  if (dest.hidden) {
    filter.value = 'all'
    filter.onchange()
  }
  dest.open = true
  dest.querySelector('summary').focus({ preventScroll: true })
  dest.scrollIntoView({ block: 'start' })
}
pages.result = (id) => {
  const r = db.reports.find((v) => v.date == id && v.sub === ss())
  if (!r || !r.keys.length || r.keys.some((k) => !questions[k])) return jump('review', true)
  const summary = reviewSummary(r)
  const weak = summary.weak.length
  const remaining = summary.gaps.length
  const progress = !weak
    ? '本组全部独立完成'
    : remaining === weak
      ? '本次有 ' + weak + ' 题需巩固'
      : remaining
        ? '已补完 ' + (weak - remaining) + ' / ' + weak + ' 题'
        : weak + ' 题已全部补完'
  const header =
    r.mode === 'lesson'
      ? pixelArt(questions[r.keys[0]].s.code, 49)
      : pixelArt(r.mode === 'diagnostic' ? 'compass' : remaining ? 'pencil' : 'badge', 49)
  document.title = plainMath(r.name) + ' · 训练结果 · 理化岛'
  $('app').innerHTML = `<div class="lessontrail report-trail">
   ${btn(icon('back', 16) + '复习计划', 'go:review', 'text muted')}
   ${btn(icon('time', 16) + '训练记录', 'report', 'text')}</div>
   <div class="reader-head">${header}<div><h1>${esc(r.name)}</h1>
    <p>${new Date(r.date).toLocaleDateString('zh-CN')}　·　${subjects[ss()]}　·　${progress}</p></div></div>
   <div class="result-summary${r.keys.length < 2 ? ' single' : ''}">
    <section class="surface result-key">${reportNumbers(r, summary)}${reportTarget(r, summary)}</section>
    ${questionPace(r, summary)}
   </div>
   ${pairReport(r)}
   ${r.mode === 'lesson' ? bridge(questions[r.keys[0]].s) : ''}
   ${reportList(r, summary)}
   <div class="report-end">
    <small>纸笔题由你对照得分点自评。练习结果不折算成高考分数。</small>
    ${remaining ? btn('去错题本' + icon('right', 15), 'go:errors', 'text') : btn('看学习路线' + icon('right', 15), 'go:home', 'text')}
   </div>`
  mountReport(r, summary)
}
handlers.report = () => {
  const list = db.reports.filter((r) => r.sub === ss())
  const taken = db.history.filter(([key]) => key[0] === ss())
  const seven = taken.filter(([, day]) => day >= today() - 6 && day <= today())
  const independent = (rows) => rows.filter((r) => r[2]).length
  const minutes = (rows) => Math.round(rows.reduce((n, r) => n + r[3], 0) / 60)
  pop(
    subjects[ss()] + '训练记录',
    `<div class="report-history">
   <div class="recent-stats"><span>近 7 天</span><b>${independent(seven)} / ${seven.length} 次独立</b>
    <span>约 ${minutes(seven)} 分钟</span></div>
   ${
     list.length
       ? `<label class="history-filter">查看报告
    <select id="reportMode"><option value="">全部训练</option>${[...new Set(list.map((r) => r.mode))].map((t) => `<option value="${t}">${esc(modeNames[t])}</option>`).join('')}</select>
   </label>`
       : '<p>完成一组训练后，可以查看每题用时、得分点和需要补练的内容。</p>'
   }
   <div id="pastReports">${list
     .map((r) => {
       const { done } = reviewSummary(r)
       return btn(
         `<div><b>${esc(r.name)}</b><small>${new Date(r.date).toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })} · ${esc(modeNames[r.mode])}</small></div>
       <span>${done} / ${r.keys.length}</span>${icon('right', 15)}`,
         'go:result/' + r.date,
         'reportrow',
         'data-mode="' + r.mode + '"'
       )
     })
     .join('')}</div>
   <p class="caption">共记录 ${taken.length} 次作答，独立完成 ${independent(taken)} 次。时间只计答题页。本机保留最近 50 组报告和 4,500 次答题记录。</p></div>`
  )
  if ($('reportMode'))
    $('reportMode').onchange = (e) => {
      for (const row of $('pastReports').children)
        row.hidden = !!e.target.value && row.dataset.mode !== e.target.value
    }
}
;
// settings.js
'use strict'
function customValid(c) {
  if (
    !c ||
    !Object.hasOwn(chapters, c.code) ||
    !/^([PC])\d\d$/.test(c.code) ||
    ![c.name, c.text, c.hint, c.solution].every((x) => typeof x === 'string' && x.trim() && x.length < 4000)
  )
    return false
  let a = c.answer
  const texts = (t) =>
    Array.isArray(t) && t.every((x) => typeof x === 'string' && x.trim() && x.length < 1000)
  return (
    Number.isFinite(a) ||
    (texts(a) && [3, 4].includes(a.length) && new Set(a).size === a.length) ||
    (texts(a?.points) && a.points.length > 0 && a.points.length <= 12)
  )
}
function loadCustom() {
  db.custom.filter(customValid).forEach((c, i) => {
    skill(c.code, c.name, 2, c.hint, c.solution, c.name, '注意题设条件和单位。', [
      [c.text, c.answer, c.hint, c.solution],
    ])
    const s = skills.at(-1)
    s.custom = true
  })
}
function download(data, filename) {
  const obj = URL.createObjectURL(
    new Blob([JSON.stringify(data, null, data?.app === 'LiHuaGo' ? 0 : 2)], { type: 'application/json' })
  )
  const a = document.createElement('a')
  a.href = obj
  a.download = filename + '.json'
  a.click()
  setTimeout(() => URL.revokeObjectURL(obj), 3000)
}
function motionPanel() {
  const options = [
    ['auto', '跟随系统'],
    ['play', '播放'],
    ['pause', '静止'],
  ]
  const pick = db.motion || 'auto'
  return `<section class="motion-panel"><h3>场景动画</h3>
  <div class="actions" role="group" aria-label="海岛场景动画">
    ${options.map(([key, label]) => btn(label, 'sceneMode:' + key, 'btn', 'aria-pressed="' + (pick === key) + '"')).join('')}
  </div><label><input type="checkbox" id="liteMode" ${db.lite ? 'checked' : ''}>轻量画质</label>
  <p>降低海岛动画帧率，保留实验和模型演示。</p></section>`
}
handlers.sceneMode = (mode) => {
  if (!['auto', 'play', 'pause'].includes(mode)) return
  if (mode === 'auto') delete db.motion
  else db.motion = mode
  document
    .querySelectorAll('.motion-panel button')
    .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.act === 'sceneMode:' + mode)))
  islandMotion.refresh()
  save()
}
handlers.settings = () => {
  const count = skills.filter((s) => !s.custom).length
  pop(
    '学习设置',
    '<div class="settings-help">' +
      btn(pixelArt('compass', 25) + '使用指南', 'tour', 'text') +
      btn(icon('map', 17) + '范围、阶段与时长', 'range', 'text') +
      '</div>' +
      shorePicker() +
      motionPanel() +
      '<h3>本机进度</h3><p>学习记录保存在当前浏览器。清理站点数据或切换设备前，请先导出。恢复备份将替换本机记录。</p><div class="actions">' +
      btn('导出进度', 'backup') +
      btn('恢复备份', 'restore') +
      '</div>' +
      safetyCopies.manager() +
      '<section id="offlineSettings">' +
      offline.panel() +
      '</section>' +
      '<h3>教师题库 · ' +
      db.custom.length +
      ' 题</h3><p>导入原创练习，放入指定章节。选择题的第一项设为正确答案，展示时自动打乱。数值题不写单位，主观题按得分点自评。</p><div class="actions">' +
      btn('下载模板', 'template') +
      btn('导入题目', 'upload') +
      (db.custom.some((c) => c.code[0] === ss()) ? btn('练习自编题', 'teacher', 'btn primary') : '') +
      '</div><p role="status" class="importstatus" id="message"></p>' +
      '<h3>关于理化岛</h3><p>按人教版高中教材组织 ' +
      count +
      ' 个考点和专题，覆盖 47 章主线及选修拓展。闯关题为原创训练。真题库单独标明原卷出处、题号、教学难度和统计方法。主攻标签依据整卷样本排序。实验模拟参照 2017 年版 2020 年修订课标，考试范围以当地当届要求为准。</p><a href="https://github.com/kvx07/LiHuaGo" target="_blank" rel="noopener" class="text">项目仓库与问题反馈 ' +
      icon('arrow', 16) +
      '</a>'
  )
  $('liteMode').onchange = (e) => {
    db.lite = e.target.checked
    islandMotion.refresh()
    save()
  }
}
handlers.teacher = () =>
  start(
    subSkills()
      .filter((s) => s.custom)
      .flatMap((s) => s.qs),
    'custom'
  )
handlers.backup = () => {
  download({ app: 'LiHuaGo', version: 1, data: db }, 'LiHuaGo-' + new Date().toISOString().slice(0, 10))
  safetyCopies.mark()
  const label = $('lastCopy') || document.querySelector('.copy-entry small')
  if (label) label.textContent = safetyCopies.status()
}
handlers.template = () => {
  const code = ss() === 'P' ? 'P05' : 'C01'
  download(
    chapters[code].list[1].qs.map((q) => ({
      code,
      name: '自编 · ' + q.s.name,
      text: q.text,
      answer: q.ans,
      hint: q.hint,
      solution: q.solution,
    })),
    'LiHuaGo-questions'
  )
}
function selectJSON(callback) {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = '.json,application/json'
  input.onchange = async () => {
    const file = input.files[0]
    if (!file) return
    try {
      if (file.size > 16000000) throw Error()
      const data = JSON.parse(await file.text())
      callback(data)
    } catch {
      if ($('message'))
        $('message').textContent = '无法读取文件。请检查 JSON 格式、章节和答案，文件应小于 16 MB。'
      else toast('文件未通过检查，当前进度已保留。')
    }
  }
  input.click()
}
function replaceData(next) {
  pauseTime()
  if (!replaceProgress(next)) {
    closePop()
    toast('导入未完成，当前存档已保留。')
    return
  }
  location.reload()
}
handlers.upload = () =>
  selectJSON((list) => {
    if (
      !Array.isArray(list) ||
      !list.length ||
      !list.every(customValid) ||
      db.custom.length + list.length > 500
    )
      throw Error()
    const extra = list.filter(
      (c, i) => list.findIndex((t) => t.text === c.text) === i && !db.custom.some((t) => t.text === c.text)
    )
    if (!extra.length) {
      $('message').textContent = '题目已存在。'
      return
    }
    replaceData({ ...db, custom: [...db.custom, ...extra] })
  })
// Drawing files contain arrays of [palette index, x0 y0 ...] in a fixed 0–1000 space.
function validInk(run) {
  const ink = run.scratch || {}
  return Object.keys(ink).every((key) => {
    if (!run.keys.includes(key)) return false
    const sheet = ink[key]
    return ['figure', 'grid'].every((name) => {
      const list = sheet?.[name]
      return (
        Array.isArray(list) &&
        list.length <= 120 &&
        list.every((pair) => {
          if (!Array.isArray(pair) || pair.length !== 2 || ![0, 1, 2].includes(pair[0])) return false
          const path = pair[1]
          return (
            Array.isArray(path) &&
            path.length >= 2 &&
            path.length <= 1600 &&
            path.length % 2 === 0 &&
            path.every((n) => Number.isInteger(n) && n >= 0 && n <= 1000)
          )
        })
      )
    })
  })
}
function validAnswerTools(run) {
  if (run.scope != null && !validScope(run.keys[0]?.[0], run.scope)) return false
  if (!validInk(run) || !validDeferred(run)) return false
  return [run.ruledOut, run.marked].every((map) =>
    Object.entries(map || {}).every(
      ([k, values]) =>
        run.keys.includes(k) &&
        Array.isArray(values) &&
        values.every((n) => Number.isInteger(n) && n >= 0 && n < 12)
    )
  )
}
let backup
handlers.restore = () => selectJSON(reviewBackup)
function reviewBackup(obj) {
  const x = obj?.data
  if (
    obj?.app !== 'LiHuaGo' ||
    obj.version !== 1 ||
    !x ||
    !['P', 'C'].includes(x.subject) ||
    !Array.isArray(x.custom) ||
    x.custom.length > 500 ||
    !x.custom.every(customValid)
  )
    throw Error()
  const arrays = ['history', 'reports'],
    maps = [
      'answers',
      'experiments',
      'star',
      'last',
      'runs',
      ...[
        'insights',
        'drills',
        'hands',
        'episodes',
        'scratch',
        'direction',
        'benches',
        'practicalDone',
        'examStudy',
        'seen',
        'memory',
        'scope',
        'focus',
        'journal',
        'probes',
        'treks',
        'pairs',
        'cases',
        'guideLog',
        'recitals',
        'guideRecaps',
        'activity',
        'originals',
        'examWork',
        'sheets',
        'sheetLog',
      ].filter((k) => Object.hasOwn(x, k)),
    ]
  if (
    !arrays.every((k) => Array.isArray(x[k])) ||
    !maps.every((k) => x[k] && typeof x[k] === 'object' && !Array.isArray(x[k]))
  )
    throw Error()
  const validId = (k) => typeof k === 'string' && /^[PC]\d{2}-\d{1,3}_[0-4]$/.test(k)
  if (
    !Object.keys(x.answers).every(
      (k) =>
        validId(k) &&
        x.answers[k] &&
        Number.isInteger(x.answers[k].day) &&
        typeof x.answers[k].error === 'string' &&
        (!x.answers[k].obstacle || validObstacle(x.answers[k].obstacle))
    ) ||
    !x.history.every((t) => Array.isArray(t) && validId(t[0])) ||
    !x.reports.every(
      (r) =>
        Array.isArray(r.keys) &&
        r.keys.length > 0 &&
        new Set(r.keys).size === r.keys.length &&
        r.keys.every((k) => validId(k) && r.results[k] && Number.isFinite(r.results[k].time)) &&
        (!r.flags || (Array.isArray(r.flags) && r.flags.every((k) => r.keys.includes(k)))) &&
        Number.isSafeInteger(r.date) &&
        Array.isArray(r.weak)
    ) ||
    Object.values(x.runs).some(
      (r) =>
        !Array.isArray(r.keys) ||
        !r.keys.every(validId) ||
        !Number.isInteger(r.index) ||
        !r.keys[r.index] ||
        !r.results ||
        !r.order ||
        !r.draft ||
        !r.time
    ) ||
    Object.entries(x.scope || {}).some(([sub, scope]) => !validScope(sub, scope)) ||
    (x.lite !== undefined && typeof x.lite !== 'boolean') ||
    (x.motion != null && !['play', 'pause'].includes(x.motion)) ||
    Object.values(x.focus || {}).some(
      (list) => !Array.isArray(list) || list.some((id) => !/^([PC])\d\d-\d+$/.test(id))
    ) ||
    Object.values(x.last).some((id) => !/^([PC])\d\d-\d+$/.test(id))
  )
    throw Error()
  const ids = new Set(Object.keys(questions).filter((k) => !questions[k].s.custom))
  const counts = Object.fromEntries(
    Object.values(chapters).map((ch) => [ch.code, ch.list.filter((s) => !s.custom).length])
  )
  for (const c of x.custom) ids.add(c.code + '-' + ++counts[c.code] + '_0')
  const modes = (r) => Object.hasOwn(modeNames, r.mode) && ['P', 'C'].includes(r.sub ?? x.subject)
  if (
    !validVoyages(x) ||
    !validInsights(x.insights) ||
    !validDrills(x.drills) ||
    !validEpisodes(x.episodes) ||
    !validHands(x.hands) ||
    !validScratch(x.scratch) ||
    !validDirection(x.direction) ||
    !validJournal(x, ids) ||
    !validRecall(x.memory) ||
    !validTreks(x.treks) ||
    !validPairs(x.pairs) ||
    !validCases(x.cases) ||
    !validHandbook(x) ||
    !validActivity(x.activity) ||
    !validAnswerSheets(x) ||
    !validReading(x.examWork) ||
    !validBenches(x.benches) ||
    x.reports.some(
      (r) =>
        !modes(r) ||
        r.keys.some((k) => !ids.has(k)) ||
        !r.weak.every((id) => typeof id === 'string' && ids.has(id + '_0')) ||
        !Number.isFinite(r.duration)
    ) ||
    Object.values(x.runs).some(
      (r) =>
        !modes(r) ||
        !r.help ||
        !r.revealed ||
        !validAnswerTools(r) ||
        !Number.isFinite(r.start) ||
        r.keys.some(
          (k) =>
            !ids.has(k) || (r.order[k] && (!Array.isArray(r.order[k]) || !r.order[k].every(Number.isInteger)))
        )
    )
  )
    throw Error()
  backup = x
  pop(
    '恢复本机记录',
    '<p>备份中有 ' +
      Object.keys(x.answers).length +
      ' 道训练题的记录、' +
      Object.values(x.guideLog || {}).filter((log) => log.tries).length +
      ' 条手册自测记录和 ' +
      x.custom.length +
      ' 道自编题。恢复后，本机现有记录将被替换。</p><div class="actions">' +
      btn('取消', 'close') +
      btn('确认恢复', 'applyBackup', 'btn primary') +
      '</div>'
  )
}
handlers.applyBackup = async (el) => {
  if (!backup || el?.disabled) return
  if (el) el.disabled = true
  const before = backup
  await safetyCopies.prior()
  if (!el || (el.isConnected && $('modal').open && backup === before)) replaceData(before)
}
;
// math.js
'use strict'
// Offline LaTeX typesetting for authored learning content.
// Inline math uses $...$ (or \(...\)); display math uses $$...$$ (or \[...\]).
// The observer also catches content injected after the initial render, such as
// answer feedback, dialogs, notebooks and printable sheets.
;(function () {
  const rootSelector = [
    'script',
    'style',
    'noscript',
    'textarea',
    'input',
    'select',
    'option',
    'code',
    'pre',
    'svg',
    'math',
    '.katex',
    '.katex-display',
    '.math-inline',
    '.math-display',
    '[data-tex-skip]',
  ].join(',')
  const errors = []
  const pendingFit = []
  let observer = null
  let visibilityObserver = null
  let observerRoot = null
  let scheduled = false
  let fitTimer = 0

  function katexReady() {
    return typeof window.katex === 'object' && typeof window.katex.renderToString === 'function'
  }

  function ignored(node) {
    const el = node?.nodeType === 1 ? node : node?.parentElement
    if (!el) return true
    if (el.isContentEditable) return true
    return typeof el.closest === 'function' && Boolean(el.closest(rootSelector))
  }

  function braceArgument(text, start) {
    let depth = 0
    for (let i = start; i < text.length; i++) {
      const ch = text[i]
      if (ch === '\\') {
        i++
        continue
      }
      if (ch === '{') depth++
      else if (ch === '}' && --depth === 0) return { value: text.slice(start + 1, i), end: i + 1 }
    }
    return null
  }

  function texArgument(text, start) {
    let i = start
    while (/\s/.test(text[i] || '')) i++
    if (text[i] === '{') return braceArgument(text, i)
    if (text[i] === '\\') {
      const match = /^\\(?:[A-Za-z]+|.)/.exec(text.slice(i))
      if (match) return { value: match[0], end: i + match[0].length }
    }
    return i < text.length ? { value: text[i], end: i + 1 } : null
  }

  const texSymbols = {
    cdot: '·',
    times: '×',
    div: '÷',
    pm: '±',
    mp: '∓',
    le: '≤',
    leq: '≤',
    leqslant: '≤',
    lt: '<',
    ge: '≥',
    geq: '≥',
    geqslant: '≥',
    gt: '>',
    ne: '≠',
    neq: '≠',
    approx: '≈',
    equiv: '≡',
    propto: '∝',
    to: '→',
    rightarrow: '→',
    longrightarrow: '→',
    leftarrow: '←',
    leftrightarrow: '↔',
    rightleftharpoons: '⇌',
    leftrightharpoons: '⇌',
    Rightarrow: '⇒',
    Leftarrow: '⇐',
    infty: '∞',
    degree: '°',
    circ: '°',
    Alpha: 'Α',
    Beta: 'Β',
    Gamma: 'Γ',
    Delta: 'Δ',
    Epsilon: 'Ε',
    Zeta: 'Ζ',
    Eta: 'Η',
    Theta: 'Θ',
    Iota: 'Ι',
    Kappa: 'Κ',
    Lambda: 'Λ',
    Mu: 'Μ',
    Nu: 'Ν',
    Xi: 'Ξ',
    Omicron: 'Ο',
    Pi: 'Π',
    Rho: 'Ρ',
    Sigma: 'Σ',
    Tau: 'Τ',
    Upsilon: 'Υ',
    Phi: 'Φ',
    Chi: 'Χ',
    Psi: 'Ψ',
    Omega: 'Ω',
    alpha: 'α',
    beta: 'β',
    gamma: 'γ',
    delta: 'δ',
    epsilon: 'ε',
    varepsilon: 'ε',
    zeta: 'ζ',
    eta: 'η',
    theta: 'θ',
    vartheta: 'ϑ',
    iota: 'ι',
    kappa: 'κ',
    lambda: 'λ',
    mu: 'μ',
    nu: 'ν',
    xi: 'ξ',
    omicron: 'ο',
    pi: 'π',
    varpi: 'ϖ',
    rho: 'ρ',
    varrho: 'ϱ',
    sigma: 'σ',
    varsigma: 'ς',
    tau: 'τ',
    upsilon: 'υ',
    phi: 'φ',
    varphi: 'φ',
    chi: 'χ',
    psi: 'ψ',
    omega: 'ω',
    sum: '∑',
    prod: '∏',
    int: '∫',
    partial: '∂',
    nabla: '∇',
    angle: '∠',
    perp: '⊥',
    parallel: '∥',
    sim: '∼',
    surd: '√',
    ell: 'ℓ',
    hbar: 'ħ',
    hslash: 'ℏ',
    ll: '≪',
    gg: '≫',
    because: '∵',
    therefore: '∴',
    cdots: '⋯',
    ldots: '…',
    dots: '…',
    sin: 'sin',
    cos: 'cos',
    tan: 'tan',
    cot: 'cot',
    sec: 'sec',
    csc: 'csc',
    arcsin: 'arcsin',
    arccos: 'arccos',
    arctan: 'arctan',
    sinh: 'sinh',
    cosh: 'cosh',
    tanh: 'tanh',
    lg: 'lg',
    ln: 'ln',
    log: 'log',
    exp: 'exp',
    lim: 'lim',
    max: 'max',
    min: 'min',
    det: 'det',
    gcd: 'gcd',
  }
  const texCommands = new Set(
    'text textrm textbf textit mathrm mathbf mathit mathsf mathtt mathcal mathbb mathfrak operatorname ce pu rm it bf boldsymbol'.split(
      ' '
    )
  )
  function expandTexArguments(input) {
    let s = String(input)
    for (let pass = 0; pass < 10; pass++) {
      let out = ''
      let i = 0
      let changed = false
      while (i < s.length) {
        if (s[i] === '\\') {
          const match = /^\\([A-Za-z]+)/.exec(s.slice(i))
          if (match) {
            const name = match[1]
            let j = i + 1 + name.length
            while (/\s/.test(s[j] || '')) j++
            if (['frac', 'dfrac', 'tfrac'].includes(name)) {
              const first = texArgument(s, j)
              if (first) {
                const second = texArgument(s, first.end)
                if (second) {
                  out += ' ' + first.value + '/' + second.value + ' '
                  i = second.end
                  changed = true
                  continue
                }
              }
            } else if (texCommands.has(name) && s[j] === '{') {
              const arg = braceArgument(s, j)
              if (arg) {
                out += ' ' + arg.value + ' '
                i = arg.end
                changed = true
                continue
              }
            }
          }
        }
        out += s[i++]
      }
      s = out
      if (!changed) break
    }
    return s
  }

  // Turn TeX into searchable/accessible plain text without relying on the DOM.
  function texToPlain(source) {
    let s = String(source ?? '')
    s = s.replace(/\\ce\{([^{}]*)\}/g, (_, body) =>
      body
        .replace(/<\s*=\s*>/g, '⇌')
        .replace(/->/g, '→')
        .replace(/#/g, '≡')
        .replace(/(^|\s)v(?=\s*(?:$|[+),.;]))/g, '$1↓')
        .replace(/(^|\s)\^(?=\s*(?:$|[+),.;]))/g, '$1↑')
    )
    // Unwrap nested arguments first so \text{..} inside fractions survives.
    s = expandTexArguments(s)
    s = s
      .replace(/\\sqrt\s*\[([^\]]*)\]\s*\{([^{}]*)\}/g, '$1√$2')
      .replace(/\\sqrt\s*\{([^{}]*)\}/g, '√$1')
      .replace(/\\sqrt\s*([0-9A-Za-z])/g, '√$1')
    s = s
      .replace(/\\(?:left|right|big|Big|bigg|Bigg|middle|displaystyle|textstyle|limits|nolimits)\b/g, '')
      .replace(/\\(?:,|;|:|!|quad|qquad)/g, ' ')
      .replace(/\\([A-Za-z]+)/g, (m, name) => texSymbols[name] ?? (name.length === 1 ? name : ' '))
    // \ce{Fe^2+} / H_2O / x^{2} -> readable plain notation for search and labels.
    s = s
      .replace(/\\\{/g, '{')
      .replace(/\\\}/g, '}')
      .replace(/\\[,;:!]/g, ' ')
      .replace(/\\\s+/g, ' ')
      .replace(/\^\{?\\circ\}?/g, '°')
      .replace(/\^\{?\\prime\}?/g, '′')
      .replace(/\\%/g, '%')
      .replace(/\\&/g, '&')
      .replace(/\\_/g, '_')
      .replace(/\\#/g, '#')
      .replace(/[{}]/g, '')
      .replace(/_/g, '')
      .replace(/\^/g, '')
      .replace(/\\([^A-Za-z\s])/g, '$1')
      .replace(/\\/g, '')
    s = s.replace(/[ \t]{2,}/g, ' ')
    return s
  }

  function plainMath(text) {
    return String(text ?? '')
      .replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => ' ' + texToPlain(tex) + ' ')
      .replace(/\\\[([\s\S]+?)\\\]/g, (_, tex) => ' ' + texToPlain(tex) + ' ')
      .replace(/\\\(([\s\S]+?)\\\)/g, (_, tex) => texToPlain(tex))
      .replace(/(^|[^\\])\$([^$\n]+?)\$/g, (_, lead, tex) => lead + texToPlain(tex))
      .replace(/\\\$/g, '$')
      .replace(/[ \t]{2,}/g, ' ')
  }

  // Recover the authored string (with its $ delimiters) from rendered content.
  // UI tests and accessible fallbacks use this instead of KaTeX's duplicate
  // visual + MathML text nodes.
  function sourceText(node) {
    if (!node) return ''
    if (node.nodeType === 3) return node.nodeValue || ''
    if (![1, 9, 11].includes(node.nodeType)) return ''
    if (node.nodeType === 1) {
      if (node.matches('svg, script, style, noscript, template')) return ''
      if (node.classList.contains('math-inline') || node.classList.contains('math-display')) {
        const display = node.classList.contains('math-display')
        const rendered =
          Boolean(node.querySelector('.katex, .katex-display')) &&
          !node.querySelector('.katex-error') &&
          !node.classList.contains('math-error')
        // Before typesetting (sync UI tests) the source text is still intact.
        // Only rebuild delimiters for a successful KaTeX render; a failed or
        // missing render must stay distinguishable from authored markup.
        if (rendered) return (display ? '$$' : '$') + (node.dataset.tex || '') + (display ? '$$' : '$')
        return node.textContent || ''
      }
      if (node.classList.contains('katex') || node.classList.contains('katex-display')) return ''
    }
    let out = ''
    for (const child of node.childNodes) out += sourceText(child)
    return out
  }

  // Split a text node into plain text and math segments. Rules follow common
  // Markdown/LaTeX usage: an inline $ must hug its content and may not end
  // immediately before a digit, so prices such as "$5, $6" stay prose.
  function splitMath(text) {
    const parts = []
    let plain = 0
    let i = 0
    const addPlain = (from, to) => {
      if (to > from) parts.push({ text: text.slice(from, to).replace(/\\\$/g, '$') })
    }
    while (i < text.length) {
      let display = false
      let contentStart = -1
      let close = ''
      const backslashes = (pos) => {
        let n = 0
        while (pos - n - 1 >= 0 && text[pos - n - 1] === '\\') n++
        return n
      }
      if (text.startsWith('$$', i) && backslashes(i) % 2 === 0) {
        display = true
        contentStart = i + 2
        close = '$$'
      } else if (text[i] === '$' && backslashes(i) % 2 === 0) {
        const next = text[i + 1] || ''
        if (next && !/\s/.test(next) && next !== '$') {
          contentStart = i + 1
          close = '$'
        }
      } else if (text[i] === '\\' && backslashes(i) % 2 === 0 && text[i + 1] === '(') {
        contentStart = i + 2
        close = '\\)'
      } else if (text[i] === '\\' && backslashes(i) % 2 === 0 && text[i + 1] === '[') {
        display = true
        contentStart = i + 2
        close = '\\]'
      }
      if (contentStart < 0) {
        i++
        continue
      }
      let end = -1
      for (let j = contentStart; j < text.length; j++) {
        if (close === '$$') {
          if (text.startsWith('$$', j) && backslashes(j) % 2 === 0) {
            end = j
            break
          }
        } else if (close === '$') {
          if (text[j] === '$' && backslashes(j) % 2 === 0) {
            const prev = text[j - 1] || ''
            const next = text[j + 1] || ''
            if (j > contentStart && !/\s/.test(prev) && !/\d/.test(next)) {
              end = j
              break
            }
          }
        } else {
          const endAt = close === '\\)' ? ')' : ']'
          if (text[j] === '\\' && text[j + 1] === endAt && backslashes(j) % 2 === 0) {
            end = j
            break
          }
          if (text[j] === '\\') {
            j++
            continue
          }
        }
      }
      if (end < 0) {
        i++
        continue
      }
      const tex = text.slice(contentStart, end).trim()
      if (!tex) {
        i = end + close.length
        continue
      }
      addPlain(plain, i)
      parts.push({ tex, display })
      i = end + close.length
      plain = i
    }
    addPlain(plain, text.length)
    return parts
  }

  function mathNode(tex, display) {
    const holder = document.createElement('span')
    holder.className = display ? 'math-display' : 'math-inline'
    holder.dataset.tex = tex
    if (!katexReady()) {
      holder.textContent = (display ? '$$' : '$') + tex + (display ? '$$' : '$')
      return holder
    }
    try {
      holder.innerHTML = window.katex.renderToString(tex, {
        displayMode: display,
        throwOnError: false,
        strict: 'ignore',
        trust: false,
        output: 'htmlAndMathml',
        errorColor: '#9d3c2d',
      })
      if (holder.querySelector('.katex-error')) {
        errors.push({
          tex,
          display,
          message: holder.querySelector('.katex-error')?.getAttribute('title') || '',
        })
        holder.dataset.texError = '1'
      }
      if (!display) pendingFit.push(holder)
    } catch (error) {
      errors.push({ tex, display, message: String(error?.message || error) })
      holder.dataset.texError = '1'
      holder.className += ' math-error'
      holder.textContent = (display ? '$$' : '$') + tex + (display ? '$$' : '$')
    }
    return holder
  }

  // Expose only safe boundaries in the visual layer. KaTeX already divides
  // arithmetic into bases. mhchem instead groups a whole equation into one
  // base, so keep each ion, including its subscripts and charge, together.
  function wrapEquation(holder) {
    if (!holder.closest('.quest-tutor, .class-layout, .class-example, .class-try')) return false
    const html = holder.querySelector('.katex-html')
    if (!html) return false
    if (html.children.length === 1 && holder.dataset.tex.startsWith('\\ce{')) {
      const base = html.firstElementChild
      const body = base.lastElementChild
      if (!body?.matches('.mord') || base.children.length !== 2) return false
      const children = Array.from(body.children)
      const breaks = children.filter(
        (el) => el.classList.contains('x-arrow') || (el.classList.contains('mbin') && el.textContent === '+')
      )
      if (!breaks.length) return false
      const strut = base.firstElementChild
      let line = body
      for (const token of children) {
        if (breaks.includes(token)) {
          const part = base.cloneNode(false)
          line = body.cloneNode(false)
          part.append(strut.cloneNode(true), line)
          html.append(part)
        }
        if (line !== body) line.append(token)
      }
    }
    if (html.children.length < 2) return false
    holder.classList.add('math-wrap')
    return true
  }

  // Use normal-sized wrapped lines before resorting to shrink-to-fit or
  // horizontal scrolling for an indivisible expression.
  function fitHolders(holders, reset = false) {
    const marks = []
    const scales = []
    const wrapped = []
    if (reset) {
      for (const holder of holders) {
        if (!holder.classList.contains('math-inline')) continue
        holder.classList.remove('math-scroll', 'math-wrap')
        holder.style.fontSize = ''
      }
    }
    for (const holder of holders) {
      if (!holder.isConnected) continue
      if (!holder.classList.contains('math-inline')) continue
      let block = holder.parentElement
      while (block && block !== document.body && getComputedStyle(block).display === 'inline')
        block = block.parentElement
      if (!block || block === document.body)
        block = holder.closest('p, li, div, button, h1, h2, h3, h4, dt, dd, td, th, label')
      if (!block) continue
      const style = getComputedStyle(block)
      const available =
        block.clientWidth - (parseFloat(style.paddingLeft) || 0) - (parseFloat(style.paddingRight) || 0)
      if (available <= 0) continue
      const width = holder.getBoundingClientRect().width
      if (width <= available + 1) continue
      const ratio = (available - 2) / width
      if (ratio < 0.91 && wrapEquation(holder)) wrapped.push([holder, available])
      else if (ratio >= 0.72) scales.push([holder, ratio, available])
      else marks.push(holder)
    }
    for (const [holder, available] of wrapped) {
      const width = holder.getBoundingClientRect().width
      if (width <= available + 1) continue
      const ratio = (available - 2) / width
      if (ratio >= 0.72) scales.push([holder, ratio, available])
      else marks.push(holder)
    }
    for (const [holder, ratio] of scales) holder.style.fontSize = (ratio * 0.99).toFixed(3) + 'em'
    // Some CJK fallback glyphs have fixed minimum sizes. A proportional
    // font-size change alone cannot guarantee a fit on narrow screens.
    // Measure only the scaled formulas, in a separate read pass.
    for (const [holder, , available] of scales) {
      if (Math.max(holder.scrollWidth, holder.getBoundingClientRect().width) > available + 1)
        marks.push(holder)
    }
    for (const holder of marks) {
      holder.classList.remove('math-wrap')
      holder.classList.add('math-scroll')
    }
  }

  function flushFit() {
    if (!pendingFit.length) return
    const holders = pendingFit.splice(0)
    fitHolders(holders)
  }

  function scheduleFitAll() {
    if (fitTimer) return
    fitTimer = setTimeout(() => {
      fitTimer = 0
      fitHolders(Array.from(document.querySelectorAll('.math-inline')), true)
    }, 80)
  }

  function fitAll() {
    fitHolders(Array.from(document.querySelectorAll('.math-inline')), true)
  }

  function processTextNode(node) {
    if (!katexReady() || !node || node.nodeType !== 3 || !node.nodeValue || ignored(node)) return false
    const text = node.nodeValue
    if (!text.includes('$') && !text.includes('\\(') && !text.includes('\\[')) return false
    const parts = splitMath(text)
    if (!parts.some((p) => p.tex !== undefined)) {
      if (text.includes('\\$')) node.nodeValue = text.replace(/\\\$/g, '$')
      return false
    }
    const frag = document.createDocumentFragment()
    let changed = false
    for (const part of parts) {
      if (part.tex !== undefined) {
        frag.appendChild(mathNode(part.tex, part.display))
        changed = true
      } else if (part.text) frag.appendChild(document.createTextNode(part.text))
    }
    if (changed && node.parentNode) node.parentNode.replaceChild(frag, node)
    return changed
  }

  function walk(root) {
    if (!root) return 0
    if (root.nodeType === 3) return processTextNode(root) ? 1 : 0
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return 0
    if (root.nodeType === 1 && ignored(root)) return 0
    const scope = root.nodeType === 9 ? root.body || root.documentElement : root
    if (!scope) return 0
    const doc = scope.ownerDocument || document
    const walker = doc.createTreeWalker(scope, 4)
    const nodes = []
    for (let n = walker.nextNode(); n; n = walker.nextNode()) nodes.push(n)
    let count = 0
    for (const node of nodes) if (processTextNode(node)) count++
    return count
  }

  function observe() {
    if (observer || !observerRoot || !window.MutationObserver) return
    observer = new MutationObserver((records) => {
      if (scheduled) return
      scheduled = true
      // Reconnect after typesetting so KaTeX's own nodes do not re-trigger the observer.
      observer.disconnect()
      observer = null
      try {
        for (const record of records) {
          if (record.type === 'childList') {
            // A redraw may replace an entire card in this very same tick.
            // Only the final, connected nodes need layout and typesetting.
            for (const added of record.addedNodes) if (added.isConnected) walk(added)
          } else if (record.type === 'characterData' && record.target.isConnected)
            processTextNode(record.target)
        }
      } finally {
        scheduled = false
        flushFit()
        observe()
      }
    })
    observer.observe(observerRoot, { childList: true, subtree: true, characterData: true })
  }

  function typeset(root) {
    const count = walk(root || document.body)
    flushFit()
    return count
  }

  function start() {
    if (observerRoot) return
    observerRoot = document.body || document.documentElement
    typeset(observerRoot)
    observe()
    if (window.MutationObserver) {
      // `hidden` is an attribute, not a child-list edit: reveal paths such as
      // the archived-question method card must be re-fit before the next paint.
      visibilityObserver = new MutationObserver(fitAll)
      visibilityObserver.observe(observerRoot, {
        attributes: true,
        attributeFilter: ['hidden'],
        subtree: true,
      })
    }
    window.addEventListener('resize', scheduleFitAll, { passive: true })
    window.addEventListener('load', scheduleFitAll, { once: true })
    document.addEventListener('toggle', scheduleFitAll, true)
    // KaTeX web fonts change glyph widths after the first layout; re-fit once
    // they arrive (and whenever a new font face finishes loading).
    document.fonts?.ready?.then(scheduleFitAll)
    document.fonts?.addEventListener?.('loadingdone', scheduleFitAll)
  }

  window.plainMath = plainMath
  window.texToPlain = texToPlain
  window.typesetMath = typeset
  window.islandMath = {
    typeset,
    fit: fitAll,
    plain: plainMath,
    source: sourceText,
    errors,
    splitMath,
    get active() {
      return Boolean(observer)
    },
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true })
  else start()
})()
;
// pixel-art.js
'use strict'
// Shared treatment for labels, light material edges and the drawing surface.
// Never infer the contents of a vessel, a dial, or a charge from its shape.
// Coords are data. Pixel sprites are drawn separately by the source functions.
;(() => {
  const FAM = {
    ink: { main: '#19393f', light: '#325963', dark: '#0e242a', text: '#19393f' },
    teal: { main: '#1b8b7e', light: '#5ec7a4', dark: '#0f645e', text: '#0f6a60' },
    mint: { main: '#5ec7a4', light: '#abe5ab', dark: '#1c8d80', text: '#0f6a60' },
    glass: { main: '#e3f3e9', light: '#f7fcf3', dark: '#bfdccf', text: '#0f6a60' },
    paleBlue: { main: '#d8eef2', light: '#f2fcfc', dark: '#add0cc', text: '#26618d' },
    blue: { main: '#3585ae', light: '#8adae9', dark: '#26618d', text: '#26618d' },
    warm: { main: '#ffeed6', light: '#fff9ea', dark: '#efd2a9', text: '#8a5422' },
    gold: { main: '#efad3e', light: '#ffe38a', dark: '#a9682f', text: '#8a5422' },
    coral: { main: '#cf5636', light: '#ffa16c', dark: '#ac4030', text: '#a33f27' },
    peach: { main: '#ffa16c', light: '#ffcfa6', dark: '#cf5636', text: '#a33f27' },
    steel: { main: '#68989d', light: '#add0cc', dark: '#325963', text: '#325963' },
    muted: { main: '#5d807c', light: '#92b1aa', dark: '#325963', text: '#4b6662' },
    purple: { main: '#7765a4', light: '#baaddd', dark: '#573e79', text: '#573e79' },
    white: { main: '#fffdf4', light: '#ffffff', dark: '#e8dfc8', text: '#19393f' },
  }

  const aliases = {
    teal: '#147368 #106a60 #09685d #1c8d80 #0f645e #198577',
    ink: '#193d40 #1b3536 #193b3c #142f39 #19393f #0e242a #142f36 #102f36 #0f2c2d',
    muted: '#698887 #718d89 #69847f #66807c #728c88 #718a85 #56716d #45615f',
    steel: '#b4c9c3 #d2e4df #d2e5df #b2c5cc #7ca5a4 #68989d #add0cc',
    coral:
      '#ba4a22 #c45933 #b44c28 #a84625 #b44b25 #ac4520 #ae4a26 #95401f #a33f27 #ac4030 #ba4b27 #b44c24 #be502b #c0502c #a84624',
    peach: '#ce754d #cf713f #ffa16c #f0a071',
    blue: '#3377a1 #1b64b1 #3585ae #2e76a0 #1e6a9e #246a96 #347fa8 #28689c #26618d',
    paleBlue: '#e2f1f8 #d2eefa #b5e3f7 #bce6f0 #d9eff7',
    glass:
      '#dcf2e8 #e6f4ef #e4f3ee #e5f4ef #e6f4ee #e8f3ef #dff2ed #dff2e8 #e8f5ee #e0f2ea #e4f2ec #def2ea #ddf2ee #daf3ec #eaf5ef #e3f2ed #eef8f1 #e2f1ec #e4f3ef #e3f3ed #e7f3ec #e5f3ef #e9f4ef #eef6f2 #e4f4eb #e9f6ee #eaf6ef',
    mint: '#abdeda #c4ece2 #ceede3 #b8dac7 #abe5ab #5ec7a4',
    warm: '#fff0dd #fce9d8 #fbece2 #fbece3 #fcede4 #fcf0e4 #fff0de #fdf0e4 #fff3e4 #fbf0e4 #ffefdd #fdf0e1 #fff0e0 #fef1e4 #fff1e2 #fff1e6 #fae8d7 #fce8d6 #fbf1e3 #fef3df #fdf0d9 #fff3d9 #ffefd9 #fff6dc #f8edd2',
    gold: '#e9a441 #b18321 #ebcd99 #ffdf9c #ffdb89 #ffd599 #efad3e #ffe38a #a9682f',
    purple: '#925a91 #8c5f8b #7765a4 #baaddd #573e79',
    white: '#fff #ffffff white #fffdf4 #fffef9 #fffdf7',
  }
  const EXACT = Object.create(null)
  for (const [k, list] of Object.entries(aliases)) for (const color of list.split(' ')) EXACT[color] = k
  const NS = 'http://www.w3.org/2000/svg'
  function family(value) {
    if (!value) return
    const v = value.toLowerCase().trim()
    return FAM[EXACT[v]] || FAM[v === 'black' || v === 'currentcolor' ? 'ink' : '']
  }
  const cache = new Map()
  const limit = 260
  function pixelizeSvg(svg) {
    if (!svg || svg.hasAttribute('data-pxf') || svg.getAttribute('aria-hidden') === 'true') return svg
    svg.setAttribute('data-pxf', '1')
    if (svg.hasAttribute('data-ink')) return svg
    const draw = (name, attributes) => {
      const el = svg.ownerDocument.createElementNS(NS, name)
      for (const [key, v] of Object.entries(attributes)) el.setAttribute(key, v)
      return el
    }
    const vb = (svg.getAttribute('viewBox') || '')
      .trim()
      .split(/[\s,]+/)
      .map(Number)
    // Plain, lightly tinted paper. No decorative dots near the actual data.
    const base = '#f6faf6'
    if (vb.length === 4 && vb.every(Number.isFinite)) {
      const [x, y, width, height] = vb
      const ground = draw('rect', { x, y, width, height, fill: base, 'data-pxf-ground': 1 })
      svg.insertBefore(ground, svg.firstChild)
    }
    for (const el of svg.querySelectorAll('path,line,rect,circle,ellipse,text,polygon,polyline')) {
      if (el.closest('[data-material],defs')) continue
      const tag = el.tagName.toLowerCase()
      const fill = el.getAttribute('fill')
      const edge = el.getAttribute('stroke')
      const fam = family(fill),
        pen = family(edge)
      if (tag === 'text') {
        const fs = parseFloat(el.getAttribute('font-size') || '14')
        const bits = /^(?:[0-9]{1,3}|[一-龥]{1,3})$/.test(el.textContent)
        if (fam) el.setAttribute('fill', fam === FAM.white ? FAM.white.main : fam.text)
        else if (!fill) el.setAttribute('fill', FAM.ink.text)
        el.setAttribute(
          'font-size',
          bits && fs < 20 ? (fs >= 13.5 ? 14 : 12) : fs >= 20 ? fs : fs >= 13.5 ? 13.65 : 12.45
        )
        el.setAttribute(
          'font-family',
          bits ? "'Fusion Pixel',system-ui,sans-serif" : "system-ui,'Noto Sans CJK SC',sans-serif"
        )
        el.setAttribute('font-weight', bits ? '400' : '550')
        el.style.letterSpacing = '0'
        continue
      }
      // A thin, subpixel axis may disappear with crispEdges. Only the
      // strictly decorative insets below use the pixel rasterizer.
      if (pen && ['ink', 'teal', 'coral', 'blue', 'muted'].some((k) => FAM[k] === pen))
        el.setAttribute('stroke', pen === FAM.teal ? '#0b7e72' : pen.main)
      if (tag !== 'rect') continue
      const [x, y, w, h] = ['x', 'y', 'width', 'height'].map((k) => Number(el.getAttribute(k)))
      if (![x, y, w, h].every(Number.isFinite)) continue
      if (fam === FAM.white && x === vb[0] && y === vb[1] && w === vb[2] && h === vb[3] && !pen)
        el.setAttribute('fill', base)
      if (
        !fam ||
        !edge ||
        edge === 'none' ||
        [FAM.white, FAM.ink].includes(fam) ||
        w < 11 ||
        h < 7 ||
        el.hasAttribute('transform')
      )
        continue
      // Bevels stay entirely within the original rectangle. No new text
      // or numbers. The process does not recolour a liquid or move a tick.
      const inset = Math.min(w / 5, h / 5, 2.5)
      const x1 = x + inset,
        y1 = y + inset,
        x2 = x + w - inset,
        y2 = y + h - inset
      const bevel = draw('g', { 'data-pxf-bevel': 1, 'shape-rendering': 'crispEdges' })
      const high = draw('path', {
        d: `M${x1} ${y2}V${y1}H${x2}`,
        fill: 'none',
        stroke: fam.light,
        'stroke-width': 1.5,
      })
      const shadow = draw('path', {
        d: `M${x1} ${y2}H${x2}V${y1}`,
        fill: 'none',
        stroke: fam.dark,
        'stroke-width': 1.5,
        opacity: 0.7,
      })
      bevel.append(high, shadow)
      el.parentNode.insertBefore(bevel, el.nextSibling)
      el.removeAttribute('rx')
      el.removeAttribute('ry')
    }
    return svg
  }
  function transformHTML(raw) {
    if (!raw || !raw.includes('<svg') || typeof DOMParser === 'undefined') return raw
    if (!/<svg\b(?![^>]*\b(?:data-pxf="1"|aria-hidden="true"))/.test(raw)) return raw
    if (raw.includes('data-ink="scene"') && raw.indexOf('<svg') === raw.lastIndexOf('<svg'))
      return raw.replace('<svg ', '<svg data-pxf="1" ')
    if (cache.has(raw)) return cache.get(raw)
    const doc = new DOMParser().parseFromString('<div id="pxf-root">' + raw + '</div>', 'text/html')
    const root = doc.getElementById('pxf-root')
    if (!root) return raw
    for (const svg of root.querySelectorAll('svg')) pixelizeSvg(svg)
    const out = root.innerHTML
    if (cache.size >= limit) cache.delete(cache.keys().next().value)
    cache.set(raw, out)
    return out
  }
  window.pixelFigures = { transform: transformHTML, pixelizeSvg, version: 2 }
})()
