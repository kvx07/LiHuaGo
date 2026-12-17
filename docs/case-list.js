'use strict'
function caseCount() {
  return Object.keys(caseFiles).filter((id) => id[0] === ss() && db.cases[id]?.rounds).length
}
function caseInScope(path) {
  const end = rangeEnd(ss(), currentScope())
  return path.ids.every((id) => !mainline(bySkill[id]) || bySkill[id].code <= end)
}
function chooseCase(path) {
  const code = caseCode(path.i),
    a = caseFiles[code + 'a'],
    b = caseFiles[code + 'b']
  const r = recentCase()
  if (r?.code === code) return r
  return db.cases[a.id]?.rounds && !db.cases[b.id]?.rounds ? b : a
}
function caseDoor() {
  const active = recentCase()
  return btn(
    `${pixelArt(active?.tasks[0].s.code || 'map', 34)}<span><b>${active ? '继续综合题 · ' + esc(active.title) : '跨章综合题'}</b><small>${active ? caseProgress(active) + '　·　自动保留作答与草稿' : '同一道大题分四问，先跟练，再换条件独立完成。'}</small></span><small>${caseCount()} / 20</small>${icon('right', 18)}`,
    active ? casePath(active) : 'go:cases/' + ss(),
    'case-door'
  )
}
function relatedCase(s) {
  const match =
    links.find((l) => l.ids.includes(s.id)) ||
    links.find((l) => caseFiles[caseCode(l.i) + 'a'].tasks.some((q) => q.s === s))
  if (!match) return ''
  const file = chooseCase(match)
  return `<div class="case-related">${btn(`<span><small>跨章综合题　·　${caseProgress(file)}</small><b>${esc(file.title)}</b></span>${icon('right', 18)}`, casePath(file), 'text')}</div>`
}
const caseSelection = { P: 'all', C: 'all' },
  caseQuery = { P: '', C: '' }
function caseCatalogue() {
  const sub = ss(),
    paths = links.filter((l) => l.sub === sub),
    active = recentCase()
  const weak = paths.filter((l) => ['a', 'b'].some((k) => db.cases[caseCode(l.i) + k]?.weak))
  if (caseSelection[sub] === 'weak' && !weak.length) caseSelection[sub] = 'all'
  const scope = paths.filter(caseInScope)
  const options = [
    ['all', '全部'],
    ['range', '已学范围 ' + scope.length],
    ['pending', '未完成'],
    ['weak', '待辨析 ' + weak.length],
  ]
  const card = (path) => {
    const code = caseCode(path.i),
      file = caseFiles[code + 'a'],
      other = caseFiles[code + 'b']
    const line = (f) => {
      const r = db.cases[f.id]
      return btn(
        `<span class="case-letter">${f.alt ? 'B' : 'A'}</span><b>${esc(f.title)}</b>
      <span class="case-go${r?.weak ? ' miss' : ''}">${r?.weak && r.status === 'done' ? '待辨析' : r?.status === 'done' || hasCaseWork(r) ? caseProgress(f) : f.alt ? '独立练' : '分步练'}${icon('right', 15)}</span>`,
        casePath(f),
        'case-start'
      )
    }
    return `<section class="surface case-card">
      <div class="case-row">${pixelArt(file.tasks[0].s.code, 39)}<div><small>专题 ${code.slice(1)}${scope.includes(path) ? '　·　已学范围' : ''}</small><h2>${esc(path.name)}</h2></div></div>
      <p>${esc(path.how)}</p>
      <div>${line(file)}${line(other)}</div>
      </section>`
  }
  $('app').innerHTML = `
   <div class="lessontrail">${btn(icon('back', 16) + '返回复习', 'go:review', 'text muted')}<small>已完成 ${caseCount()} / 20 题</small></div>
   ${title(subjects[sub] + '跨章综合题', '每题 12 分。四问共用一份材料，数值自动核对，最后一问按步骤自评。', active ? action('继续上次作答', casePath(active)) : weak.length ? action('去辨析', 'go:errors/checks/' + sub) : '')}
   <div class="tools case-tools"><div class="segments">${options.map(([k, label]) => btn(label, 'filterCases:' + k, k === caseSelection[sub] ? 'active' : '')).join('')}</div>
     <label class="search">${icon('search', 18)}<input type="search" id="caseQuery" value="${esc(caseQuery[sub])}" maxlength="100" placeholder="题目、考点或条件" aria-label="搜索综合题"></label></div>
   <div id="caseList"></div>`
  const draw = () => {
    caseQuery[sub] = $('caseQuery').value
    const terms = caseQuery[sub].trim().split(/\s+/).map(searchKey)
    const visible = paths.filter((path) => {
      const f = caseFiles[caseCode(path.i) + 'a'],
        other = caseFiles[f.code + 'b']
      if (caseSelection[sub] === 'weak' && !weak.includes(path)) return false
      if (caseSelection[sub] === 'pending' && db.cases[f.id]?.rounds && db.cases[other.id]?.rounds)
        return false
      if (caseSelection[sub] === 'range' && !scope.includes(path)) return false
      const row = searchKey(
        [
          path.name,
          path.how,
          ...path.ids.map((id) => bySkill[id].name),
          ...[f, other].flatMap((file) => [
            file.title,
            file.setup,
            ...file.tasks.flatMap((q) => [q.text, q.s.name]),
          ]),
        ].join(' ')
      )
      return terms.every((x) => row.includes(x))
    })
    $('caseList').innerHTML = visible.length
      ? `<div class="case-grid">${visible.map(card).join('')}</div>`
      : caseSelection[sub] === 'range' && !scope.length
        ? blank(
            '当前进度还没覆盖完整专题',
            `学习范围为${rangeName(sub, currentScope())}。也可提前浏览全部综合题。`,
            '查看全部',
            'filterCases:reset'
          )
        : blank('没有符合条件的专题', '试试其他关键词或放宽筛选条件。', '查看全部', 'filterCases:reset')
  }
  $('caseQuery').oninput = draw
  draw()
}
handlers.filterCases = (key) => {
  if (key === 'reset') caseQuery[ss()] = ''
  caseSelection[ss()] = key === 'reset' ? 'all' : key
  caseCatalogue()
}
function caseHandout(file, r) {
  let key = false
  const order = pairOrders[r.seed]
  const prompts = file.tasks
    .map(
      (q, j) => `
   <section class="case-print-q"><h3>（${j + 1}）${esc(q.text)} <small>（${q.marks} 分${q.rounding ? '，' + esc(q.rounding) : ''}）</small></h3>
    ${!j ? choiceList(q, order) : j === 3 ? '<div class="writing-area"></div>' : `<p>___________________　${esc(q.unit)}</p>`}
    </section>`
    )
    .join('')
  const solutions = file.tasks
    .map(
      (q, j) => `
   <section class="sheet-solution">
    <h3>（${j + 1}）${esc(q.s.name)}　${q.marks} 分</h3>
    <div class="sheet-answer">${j === 0 ? 'ABC'[order.indexOf(0)] + '　' : ''}${answerText(q)}</div>
    <p>${esc(q.solution)}</p></section>`
    )
    .join('')
  const show = () => {
    paperPreview(
      '综合题 · 纸笔练习',
      subjects[file.sub] + '综合题 · ' + file.code.slice(1) + (file.alt ? 'B' : 'A'),
      `<div class="case-print"><h2>${esc(file.title)}</h2><p class="sheet-student">姓名　____________　　　　用时　________　　　　得分　______ / 12</p>
    <p>${esc(file.setup)}</p>${caseImage(file)}${prompts}
    ${key ? `<div class="sheet-answers"><h2>参考答案与评分要点</h2>${solutions}<footer>前 3 问按结果核对，第 4 问每个要点 1 分，等效推理也可计分。分值仅供本次练习使用。</footer></div>` : ''}</div>`,
      r.status === 'done'
        ? `<label class="toggle"><input type="checkbox" id="includeKey" ${key ? 'checked' : ''}>另附解析页</label>`
        : '<small>交卷并完成自评后可另附解析。</small>'
    )
    if ($('includeKey'))
      $('includeKey').onchange = (e) => {
        key = e.target.checked
        show()
        $('includeKey').focus({ preventScroll: true })
      }
  }
  show()
}
handlers.printCase = () => {
  if (liveCase) caseHandout(liveCase.file, liveCase.r)
}
pages.cases = (sub, id) => {
  const file = caseFiles[id]
  if (file?.sub === ss()) showCase(file)
  else caseCatalogue()
}
