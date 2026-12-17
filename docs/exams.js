'use strict'
const difficulty = ['', '基础判断', '多步变式', '跨章综合']
let examView = { sub: '', region: '', year: '', mode: 'rank', search: '', sort: 'score', page: '' }
function paperDiagram(item) {
  return item.p.sub === 'P' ? examVisualP(item) : examVisualC(item)
}
function examSource(item) {
  const p = item.p
  const line = typeof paperLines === 'undefined' ? null : paperLines[p.id]?.[item.num - 1]
  return (
    '<a class="text" href="' +
    esc(p.url + (line ? '#L' + line : p.url.endsWith('题目.md') ? '#第' + item.num + '题' : '')) +
    '" target="_blank" rel="noopener noreferrer" title="' +
    esc(p.source) +
    '">' +
    (p.url.endsWith('.docx') ? '查原卷 DOCX' : p.url.includes('.tex') ? '原题定位' : '查原卷') +
    icon('external', 15) +
    '</a>'
  )
}
function examLabel(item) {
  const { p, num } = item
  return p.year + ' ' + p.region + ' · 第 ' + num + ' 题'
}
function questionCard(item, topic = '') {
  const { p, ids, task, method, points, level, weight, key, split } = item
  const seen = db.examStudy[key]
  const primary = ids[0]
  const owner = bySkill[topic || primary]
  return `<article class="examitem" data-paper="${esc(key)}">
   <div class="examinfo"><b>${esc(examLabel(item))}</b><small>${weight < 1 ? '选考 · ' : ''}${split ? '约 ' : ''}${points} 分${split ? '（均摊）' : ''}　${difficulty[level]}${p.extra ? ' · 补充例题' : topic && topic !== primary ? ' · 关联考点' : ''}</small></div>
   <p>${esc(task)}</p>${paperDiagram(item)}
   <details class="solution"><summary>${icon('bolt', 16)}快速解题思路${icon('down', 14)}</summary>
   <p>${esc(method)}</p>
   <div class="studyvote"><small>这道题的切入点能独立想出吗？</small>${selfRate('exam', key, seen)}</div>
   <div class="related">${ids.map((id) => btn(icon('book', 15) + esc(bySkill[id].name), 'go:lesson/' + id, 'text')).join('')}</div></details>
   <div class="sourcebar">${examSource(item)}<small>${esc(p.source)}</small>${btn('练同类题' + icon('arrow', 15), 'learn:' + owner.id, 'text')}</div>
  </article>`
}
function selfRate(kind, key, seen) {
  return (
    '<div class="actions">' +
    ['再想一遍', '能独立说出']
      .map((v, i) =>
        btn(
          icon(i ? 'check' : 'repeat', 15) + v,
          'rate:' + kind + ':' + key + ':' + (i + 1),
          'btn mini',
          'aria-pressed="' + (seen === i + 1) + '"'
        )
      )
      .join('') +
    '</div>'
  )
}
handlers.rate = (kind, key, value, el) => {
  const store = kind === 'exam' ? db.examStudy : db.seen
  store[key] = Number(value)
  save()
  el.parentElement.outerHTML = selfRate(kind, key, store[key])
  if (kind === 'exam') {
    const count = $('retryCount')
    if (count) count.textContent = selectedItems().filter((it) => db.examStudy[it.key] === 1).length
    for (const card of document.querySelectorAll('[data-paper]'))
      if (card.dataset.paper === key)
        card.querySelector('.studyvote .actions').outerHTML = selfRate('exam', key, +value)
    if (route === 'exams' && examView.mode === 'saved' && +value === 2) examIndex()
  }
  toast(+value === 1 ? '已标记，稍后再回忆。' : '记录好了。下次试着不看提示作答。')
}
function sampleFor() {
  const { sub, year, region } = examView
  return papers
    .filter((p) => p.sub === sub && (!year || +year === p.year) && (!region || region === p.region))
    .sort((a, b) => b.year - a.year || a.region.localeCompare(b.region, 'zh'))
}
function selectedExtras() {
  return fieldExamples.filter(
    ({ p }) =>
      p.sub === ss() &&
      (!examView.region || p.region === examView.region) &&
      (!examView.year || p.year === +examView.year)
  )
}
function selectedItems() {
  return [...sampleFor().flatMap((p) => p.items), ...selectedExtras()]
}
function examMethod() {
  pop(
    '统计与排序方法',
    `<div class="method"><p>收录 2022 至 2026 年部分新高考省卷。样本只含下方可逐题查阅的整卷，每套折算满分 100 分。各地考查范围不同，小样本可能波动较大。未收录不代表未考过。</p>
  <h3>怎样读这一行数据</h3><p>卷频 = 含该考点的卷数 ÷ 所选卷数。一卷内出现多次仍只计一卷。题量按题号计，同题可以关联多个考点。</p>
  <p>卷均分值 = 作为主考点归入的分值之和 ÷ 所选卷数。综合题整题分值只记在第一个考点下。其他关联只记频次，不重复加分。二选一的题目均列出，分值各按一半计入。标为均摊的题按题组总分等分估算。</p>
  <p>难度按解题步骤与知识跨度估计。基础判断为 1，多步变式为 2，跨章综合为 3，取关联各题的平均值。没有使用考生成绩数据。</p>
  <h3>如何决定先学什么</h3><p>综合分 = 50 × 卷频 + 35 × min(卷均分值 ÷ 8, 1) + 15 × (4 − 平均难度) ÷ 3。没有命中时记 0。考查稳定、分值高、易于上手的考点排在前面。</p>
  <p>主攻取全样本中除选修拓展外排名靠前的考点，名额为本科目考点总数的三分之一，向上取整。学习台优先续学上次章节，复习优先错题和到期题。筛选省卷与年份只影响此页。</p>
  <p>题意与速解均为教学整理，原文、选项和原图以链接所示原卷为准。部分链接为公开整理的试卷源码。补充例题仅用于教学，不进入统计。</p></div>`
  )
}
handlers.examMethod = examMethod
const rankFmt = (n) => Number(n.toFixed(2)).toString()
function modelSummary(a) {
  const ratio = Math.round((100 * a.hits) / a.total)
  return `<span class="ranktitle"><b>${esc(a.s.name)}</b><small>${a.items.length} 题 · ${a.hits}/${a.total} 卷<span class="compactlevel">${a.hits ? ' · 难度 ' + a.level.toFixed(1) : ''}</span></small></span>
  <span class="freqbar"><b>${ratio}%</b><i style="--share:${ratio}%"></i></span>
  <span>${rankFmt(a.average)}<small> 分</small></span><span class="ranklevel">${a.hits ? a.level.toFixed(1) : '—'}</span>`
}
function topicExamples(s, items) {
  const extra = selectedExtras().filter((it) => it.ids.includes(s.id))
  const list = [...items, ...extra]
  return (
    annualBreakdown(s, sampleFor()) +
    '<div class="rowhead topiclinks">' +
    btn(icon('book') + '知识讲解', 'go:lesson/' + s.id, 'text') +
    btn('开始闯关' + icon('arrow', 16), 'learn:' + s.id, 'text') +
    '</div>' +
    (list.length
      ? list.map((it) => questionCard(it, s.id)).join('')
      : '<p class="muted">当前整卷样本未单独记录这一考点。</p>')
  )
}
function examIndex(id = '') {
  const v = examView,
    sample = sampleFor(),
    area = $('examList'),
    query = v.search.toLowerCase()
  const matches = (...parts) => parts.join(' ').toLowerCase().includes(query)
  if (v.mode === 'rank') {
    const table = examStats(ss(), sample)
    if (v.sort !== 'score') table.sort((a, b) => b[v.sort] - a[v.sort])
    const rows = table
      .map((a, i) => [a, i])
      .filter(([a]) => matches(a.s.name, a.s.ch.title, a.s.lead, a.s.rule))
    if (!rows.length) {
      area.innerHTML = emptyExams()
      return
    }
    area.innerHTML = `<div class="surface ranklist"><div class="rankhead"><span>考点与题量</span><span>卷频</span><span>卷均分值</span><span class="ranklevel">难度</span></div>${rows
      .map(
        ([a, i]) =>
          `<details class="model" id="rank-${a.s.id}"><summary><span class="ranknum">${String(i + 1).padStart(2, '0')}</span>${modelSummary(a)}${icon('down', 15)}</summary><div class="matchbody"></div></details>`
      )
      .join('')}</div>`
    for (const [a] of rows) {
      const d = $('rank-' + a.s.id)
      d.ontoggle = () => {
        if (d.open && !d.lastElementChild.childElementCount)
          d.lastElementChild.innerHTML = topicExamples(a.s, a.items)
      }
      if (id === a.s.id) {
        d.open = true
        d.ontoggle()
        requestAnimationFrame(() => d.scrollIntoView({ block: 'start' }))
      }
    }
  } else if (v.mode === 'papers') {
    const focus = sample.find((p) => p.id === v.page) || sample[0]
    const collection = query ? sample : [focus]
    area.innerHTML =
      '<div class="papergrid"><aside>' +
      sample
        .map((p) =>
          btn(
            p.year + '　' + esc(p.region) + icon('right', 14),
            'examPaper:' + p.id,
            'book' + (!query && focus === p ? ' active' : '')
          )
        )
        .join('') +
      '</aside><div>' +
      (collection
        .map((p) => {
          const rows = p.items.filter((it) =>
            matches(examLabel(it), it.task, it.method, ...it.ids.map((id) => bySkill[id].name))
          )
          return rows.length
            ? `<section class="surface paperbody"><div class="rowhead"><h2>${p.year} 年${esc(p.region)}卷</h2><small>${query ? '匹配 ' + rows.length + ' 题' : p.items.length + ' 题 · 100 分'}</small></div>${rows.map((x) => questionCard(x)).join('')}</section>`
            : ''
        })
        .join('') || emptyExams()) +
      '</div></div>'
  } else {
    const rows = selectedItems().filter((it) => db.examStudy[it.key] === 1)
    area.innerHTML = rows.length
      ? '<section class="surface paperbody">' + rows.map((x) => questionCard(x)).join('') + '</section>'
      : blank(
          '暂无待回想的真题',
          '打开真题速解，选择“再想一遍”后，就会收在这里。',
          '浏览整卷',
          'examMode:papers'
        )
  }
}
function emptyExams() {
  return blank('未找到相关内容', '换个关键词，或回到完整样本。', '清除筛选', 'go:exams/' + ss() + '/all')
}
handlers.examMode = (mode) => {
  examView.mode = mode
  examView.search = ''
  if (args[1]) history.replaceState(null, '', '#/exams/' + ss())
  pages.exams()
}
handlers.examPaper = (id) => {
  examView.page = id
  examView.search = ''
  $('examQuery').value = ''
  examIndex()
  $('examList').scrollIntoView({ block: 'start' })
}
pages.exams = (sub, id) => {
  if (examView.sub !== ss() || id)
    examView = { sub: ss(), region: '', year: '', mode: 'rank', search: '', sort: 'score', page: '' }
  const v = examView,
    collection = papers.filter((p) => p.sub === ss()),
    sample = sampleFor(),
    n = sample.reduce((a, p) => a + p.items.length, 0)
  const school = ss() === 'P' ? '模型' : '题型'
  function pick(prop, name, options) {
    return (
      '<select id="exam-' +
      prop +
      '" aria-label="' +
      name +
      '"><option value="">' +
      name +
      '</option>' +
      options
        .map(
          ([value, label]) =>
            '<option value="' +
            esc(value) +
            '" ' +
            (v[prop] == value ? 'selected' : '') +
            '>' +
            esc(label) +
            '</option>'
        )
        .join('') +
      '</select>'
    )
  }
  const values = (prop, list) =>
    [...new Set(list.map((p) => p[prop]))]
      .sort()
      .reverse()
      .map((v) => [v, v])
  $('app').innerHTML =
    title(
      subjects[ss()] + '真题库',
      '2022 – 2026 新高考样本　 /　' + sample.length + ' 份整卷 · ' + n + ' 道题。逐题查出处、看速解。',
      '<div class="actions">' +
        btn(icon('chart') + '统计口径', 'examMethod', 'text') +
        btn(icon('bolt') + '真题速练', 'sprint:exam', 'btn') +
        '</div>'
    ) +
    '<div class="exambars"><div class="segments">' +
    [
      ['rank', school + '排序'],
      ['papers', '逐卷查题'],
      [
        'saved',
        '待回想 <span id="retryCount">' +
          selectedItems().filter((it) => db.examStudy[it.key] === 1).length +
          '</span>',
      ],
    ]
      .map(([mode, label]) => btn(label, 'examMode:' + mode, mode === v.mode ? 'active' : ''))
      .join('') +
    '</div><div class="actions">' +
    pick('region', '全部地区', values('region', collection)) +
    pick(
      'year',
      '五年合计',
      values(
        'year',
        collection.filter((p) => !v.region || v.region === p.region)
      )
    ) +
    '</div></div>' +
    (v.mode === 'saved'
      ? ''
      : '<div class="tools"><label class="search">' +
        icon('search') +
        '<input type="search" id="examQuery" aria-label="搜索真题库" placeholder="' +
        (v.mode === 'rank' ? '搜索' + school + '、章节或公式' : '搜索题意、题号或解法') +
        '"></label>' +
        (v.mode === 'rank'
          ? pick('sort', '综合优先', [
              ['hits', '卷频优先'],
              ['average', '分值优先'],
              ['level', '难题优先'],
            ])
          : '') +
        '</div>') +
    (v.mode === 'rank'
      ? '<div class="exportrow"><small>难度为教学估计，部分题组分值均摊。点开考点可看各年分布。</small>' +
        btn('导出考频 CSV' + icon('cloud', 16), 'csv', 'text') +
        '</div>'
      : '<p class="examfoot">题意为摘要，原图与完整条件见原卷。难度为教学估计。</p>') +
    '<div id="examList"></div>'
  if ($('examQuery')) {
    $('examQuery').value = v.search
    $('examQuery').oninput = (e) => {
      v.search = e.target.value.trim()
      examIndex()
    }
  }
  for (const prop of ['region', 'year', 'sort']) {
    const el = $('exam-' + prop)
    if (el)
      el.onchange = () => {
        v[prop] = el.value || (prop === 'sort' ? 'score' : '')
        if (prop === 'region' && !sampleFor().length) v.year = ''
        if (args[1]) history.replaceState(null, '', '#/exams/' + ss())
        pages.exams()
      }
  }
  examIndex(id)
}

// 只练如何开题，给出原始题号和作者整理的切入点。计时不影响练习得分。
let quickSet
function recallPool(kind) {
  if (kind === 'exam')
    return [...papers.flatMap((p) => p.items), ...fieldExamples].filter((it) => it.p.sub === ss())
  return subSkills().filter((s) => notes[s.id])
}
function recallMarks(kind) {
  return kind === 'exam' ? db.examStudy : db.seen
}
function recallCount(kind) {
  return recallPool(kind).filter((it) => recallMarks(kind)[it.key || it.id] === 1).length
}
function recallPanel() {
  return (
    '<div class="sect">' +
    cardsHeader('快速回忆') +
    '<div class="surface pane">' +
    [
      ['exam', '真题起手式', 'bolt'],
      ['lesson', '遮住原理自测', 'eye'],
    ]
      .map(
        ([kind, title, g]) =>
          '<div class="schedule">' +
          btn(icon(g, 16) + title, 'sprint:' + kind, 'text') +
          '<small>' +
          recallCount(kind) +
          ' 项待回想</small></div>'
      )
      .join('') +
    '<p class="muted ruletext">每组 5 题。先自己说出第一步，再对照解法。优先抽取标过“再想一遍”的内容，回忆自评单独保存。</p></div></div>'
  )
}
handlers.sprint = (kind) => {
  const marked = recallMarks(kind)
  let source = route === 'exams' && kind === 'exam' ? selectedItems() : recallPool(kind)
  if (route === 'home') {
    const topics = new Set(rangeSkills().map((s) => s.id))
    source = source.filter((it) =>
      kind === 'exam' ? it.ids.every((id) => topics.has(id)) : topics.has(it.id)
    )
    if (!source.length) {
      pop(
        '当前范围没有整题',
        '<p>有些真题跨越了几个章节。可以先练这一阶段的模型辨认。</p>' + action('试试回忆', 'sprint:lesson')
      )
      return
    }
  }
  const score = (it) => (marked[it.key || it.id] === 1 ? 2 : marked[it.key || it.id] === 2 ? 0 : 1)
  const list = shuffle(source)
    .sort((a, b) => score(b) - score(a))
    .slice(0, 5)
  if (!list.length) return
  quickSet = { kind, list, i: 0, missed: [], time: 0 }
  showQuick()
}
function showQuick() {
  const { kind, list, i, missed, time } = quickSet,
    exam = kind === 'exam',
    item = list[i]
  if (!item) {
    pop(
      '完成本组回忆',
      `<h3>独立想出 ${list.length - missed.length} / ${list.length}　·　共用 ${elapsed(time)}</h3>
    <p>${missed.length ? '下次回忆优先复习以下内容。点开可回看讲解。' : '能说明依据后，试试在闯关题中独立完成计算。'}</p>
    <div class="related">${missed.map((it) => btn(icon('book', 15) + esc(exam ? examLabel(it) : it.name), 'go:lesson/' + (exam ? it.ids[0] : it.id), 'text')).join('')}</div>
    <div class="actions">${btn('返回', 'close', 'btn')}${action('再来一组', 'sprint:' + kind)}</div>`
    )
    return
  }
  const title = exam ? '真题起手式' : '遮住原理自测'
  pop(
    title + '　' + (i + 1) + ' / ' + list.length,
    `<div class="quick">
    <div class="exambars"><small>${esc(exam ? examLabel(item) : item.ch.title)}</small><span class="timer" id="quickclock">0:00</span></div>
    <h3>${esc(exam ? item.task : notes[item.id].recall)}</h3>${exam ? paperDiagram(item) : ''}
    <p>${exam ? '用 30 秒想一想，先用哪个条件，第一步怎么列式或判断？' : '先闭卷说出理由，再对照讲解。'}</p>
    <div class="actions">${action('核对思路', 'quickReveal', 'eye')}${exam ? examSource(item) : ''}</div></div>`
  )
  quickSet.start = Date.now()
  const timer = $('quickclock')
  const tick = setInterval(() => {
    if (!timer.isConnected || !$('modal').open || quickSet.shown) {
      clearInterval(tick)
      return
    }
    timer.textContent = elapsed(Math.round((Date.now() - quickSet.start) / 1000))
  }, 300)
}
handlers.quickReveal = () => {
  const { list, i, kind } = quickSet,
    it = list[i],
    exam = kind === 'exam',
    s = exam ? bySkill[it.ids[0]] : it
  const t = Math.round((Date.now() - quickSet.start) / 1000)
  quickSet.time += t
  quickSet.shown = true
  $('quickclock').textContent = elapsed(t)
  document.querySelector('.quick>.actions').outerHTML = `<div class="formula">${esc(s.name)}</div>
    <p>${esc(exam ? it.method : notes[s.id].check)}</p>
    <details class="solution"><summary>展开图解与适用条件${icon('down')}</summary>${teachingVisual(s)}<p>${esc(s.trap)}</p></details>
    <div class="actions">${btn('再想一遍', 'quickRate:1', 'btn')}${btn(icon('check') + '能独立说出', 'quickRate:2', 'btn primary')}</div>`
}
handlers.quickRate = (value) => {
  const { kind, list, i } = quickSet,
    it = list[i]
  recallMarks(kind)[it.key || it.id] = +value
  if (+value === 1) quickSet.missed.push(it)
  quickSet.i++
  quickSet.shown = false
  save()
  if (route === 'review') pages.review()
  else if (route === 'exams') {
    $('retryCount').textContent = selectedItems().filter((it) => db.examStudy[it.key] === 1).length
    if (examView.mode === 'saved') examIndex()
    for (const el of document.querySelectorAll('[data-paper]'))
      if (el.dataset.paper === it.key)
        el.querySelector('.studyvote .actions').outerHTML = selfRate('exam', it.key, +value)
  }
  showQuick()
}

function annualBreakdown(s, sample) {
  const years = [2022, 2023, 2024, 2025, 2026].map((year) => {
    const subset = sample.filter((p) => p.year === year)
    const hits = subset.filter((p) => p.items.some((it) => it.ids.includes(s.id))).length
    return { year, hits, count: subset.length }
  })
  if (years.filter((y) => y.count).length < 2) return ''
  return (
    '<div class="annual" aria-label="各年命中卷数与样本卷数">' +
    years
      .map(
        ({ year, hits, count }) =>
          '<div><small>' +
          year +
          '</small><b>' +
          (count ? hits + ' / ' + count : '—') +
          '</b><i style="--share:' +
          (count ? (hits / count) * 100 : 0) +
          '%"></i></div>'
      )
      .join('') +
    '</div>'
  )
}
function frequencyCSV() {
  const selected = sampleFor()
  const rows = [
    [
      '科目',
      '年份',
      '地区',
      '考点编号',
      '考点',
      '样本卷数',
      '命中卷数',
      '卷频',
      '关联题数',
      '主考点折算总分',
      '含均摊的主考题数',
      '卷均分值',
      '教学难度',
      '综合分',
      '整卷题目索引',
    ],
  ]
  for (const a of examStats(ss(), selected)) {
    rows.push([
      subjects[ss()],
      examView.year || '2022-2026',
      examView.region || '全部样本',
      a.s.id,
      a.s.name,
      a.total,
      a.hits,
      ((100 * a.hits) / a.total).toFixed(1) + '%',
      a.items.length,
      rankFmt(a.points),
      a.items.filter((it) => it.split && it.ids[0] === a.s.id).length,
      rankFmt(a.average),
      a.hits ? rankFmt(a.level) : '',
      rankFmt(a.score),
      a.items.map(examLabel).join(' / '),
    ])
  }
  return (
    '\uFEFF' +
    rows.map((row) => row.map((v) => '"' + String(v).replaceAll('"', '""') + '"').join(',')).join('\r\n')
  )
}
handlers.csv = () => {
  const file = URL.createObjectURL(new Blob([frequencyCSV()], { type: 'text/csv;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = file
  a.download = [
    '理化岛',
    subjects[ss()],
    examView.region || '全部样本',
    examView.year || '2022-2026',
    '考频.csv',
  ].join('-')
  a.click()
  setTimeout(() => URL.revokeObjectURL(file), 3000)
}
