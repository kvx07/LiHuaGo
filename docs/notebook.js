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
