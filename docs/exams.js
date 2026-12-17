'use strict'
const difficulty = ['', '基础判断', '多步变式', '跨章综合']
let examView = { sub: '', region: '', year: '', mode: 'rank', search: '', sort: 'score', page: '' }
function paperDiagram(item) {
  return item.p.sub === 'P' ? examVisualP(item) : examVisualC(item)
}
function examLink(href, label, origin, role) {
  return `<a class="text ${role}" href="${esc(href)}" target="_blank" rel="noopener noreferrer" title="${esc(origin)}">${esc(label)}${icon('external', 15)}</a>`
}
function examSource(item) {
  const image = chemistrySource(item)
  if (image)
    return (
      (image.context ? examLink(image.context, '共用材料', '题组所需的前文', 'prior-paper') : '') +
      examLink(
        image.url,
        image.hasCrop ? '看原题图' : '原卷第 ' + image.page + ' 页',
        '化学真题地图 · 公开题面，含图与选项',
        'student-paper chemical-paper'
      )
    )
  const booklet = studentBooklet(item)
  if (booklet) {
    const label = `学生卷第 ${booklet.location} 页${booklet.label === String(item.num) ? '' : ` · 第 ${booklet.label} 题`}`
    return examLink(booklet.url, label, '打开高考物理真题档案学生版 PDF，含题图和选项', 'student-paper')
  }
  const p = item.p
  return examLink(
    fixedSource(item),
    p.url.endsWith('.docx') ? '查原卷 DOCX' : p.url.includes('.tex') ? '原题定位' : '查原卷',
    p.source,
    'original-paper'
  )
}
function sourceCredit(item) {
  const note = sourceNote(item)
  const chem = chemistrySource(item)
  const hasCloud = item.p.url.includes('my.feishu.cn')
  const other = chem
    ? [
        chem.hasCrop ? examLink(chem.full, '题面第 ' + chem.page + ' 页', '查看上下文', 'whole-page') : '',
        chem.analysis ? examLink(chem.analysis, '参考解析', '外部整理版本，以题设为准', 'chem-explain') : '',
      ].join('')
    : ''
  const fallback =
    studentBooklet(item) || chem
      ? examLink(
          fixedSource(item),
          hasCloud ? '原卷存档' : '查题源',
          hasCloud ? '飞书文件可能要求登录' : item.p.source,
          'original-paper'
        )
      : ''
  const reference = note?.[1] ? examLink(note[1], '对照卷 · ' + note[2], '核对卷面分值', 'proof-paper') : ''
  const credit =
    fallback || note
      ? `<div class="examcredits">${other}${fallback}<small>${esc(item.p.source)}${hasCloud ? ' · 存档可能需登录' : ''}</small>${note ? `<p>${esc(note[0])}${reference}</p>` : ''}</div>`
      : ''
  return credit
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
   <div class="examinfo"><b>${esc(examLabel(item))}</b><small>${weight < 1 ? '选考 · ' : ''}${points == null ? '题分未标注' : (split ? '约 ' : '') + points + ' 分' + (split ? '（均摊）' : '')}　${difficulty[level]}${p.extra ? ' · 补充例题' : topic && topic !== primary ? ' · 关联考点' : ''}</small></div>
   <p>${esc(task)}</p>${paperDiagram(item)}
   <details class="solution"><summary>${icon('bolt', 16)}快速解题思路${icon('down', 14)}</summary>
   <p>${esc(method)}</p>${sourceCredit(item)}
   <div class="studyvote"><small>这道题的切入点能独立想出吗？</small>${selfRate('exam', key, seen)}</div>
   <div class="related">${ids.map((id) => btn(icon('book', 15) + esc(bySkill[id].name), 'go:lesson/' + id, 'text')).join('')}</div></details>
   <div class="sourcebar">${examSource(item)}${chemistrySource(item)?.choice && !answerLetters(item) && !p.extra ? '<small>仅研读</small>' : ''}${btn('练同类题' + icon('arrow', 15), 'learn:' + owner.id, 'text')}</div>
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
  saveRecall(kind, key, +value)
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
  <p>题意与速解均为教学整理，原文、选项和原图以链接所示原卷为准。部分链接为公开整理的试卷源码。补充例题仅用于教学，不进入统计。</p><p>物理学生卷来自高考物理真题档案。化学题图由波波老师、让潘叔先来整理的<a href="https://github.com/tanzhiping01/gkchem-exam-map" target="_blank" rel="noopener noreferrer">化学真题地图</a>提供公开链接。题图、配套解析及原卷存档均在点击时联网打开，个别整理版有缺字或公式缺失。核对说明随解题思路显示。</p></div>`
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
    pairDoor(s) +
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
        (comparisonList().length ? btn(icon('layers') + '真题对读', 'go:pairs/' + ss(), 'btn') : '') +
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
