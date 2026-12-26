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
