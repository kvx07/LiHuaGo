'use strict'
function caseCount() {
  return Object.keys(caseFiles).filter((id) => id[0] === ss() && db.cases[id]?.rounds).length
}
function caseNeeds(path) {
  const files = ['a', 'b'].map((s) => caseFiles[caseCode(path.i) + s])
  return [
    ...new Set(
      [...path.ids.map((id) => bySkill[id]), ...files.flatMap((f) => f.tasks.map((t) => t.s))]
        .filter(mainline)
        .map((s) => s.code)
    ),
  ]
}
function caseInScope(path) {
  const codes = new Set(schoolChapters().map((c) => c.code))
  const topics = caseNeeds(path)
  return topics.length > 0 && topics.every((code) => codes.has(code))
}
function chooseCase(path) {
  const code = caseCode(path.i),
    a = caseFiles[code + 'a'],
    b = caseFiles[code + 'b']
  const r = recentCase()
  if (r?.code === code) return r
  return db.cases[a.id]?.rounds && !db.cases[b.id]?.rounds ? b : a
}
function caseDoor(current) {
  const pending = recentCase()
  const active = pending && current.includes(links[pending.i]) ? pending : null
  const next = active ? '继续综合题 · ' + caseReadingTitle(active) : '跨章综合题'
  const hint = active
    ? caseProgress(active) + ' · 作答和草稿已保存'
    : current.length
      ? `在学范围内有 ${current.length} 个专题。先分步练 A 题，再独立练 B 题。`
      : '当前范围还没覆盖完整专题。可以提前浏览，或先做本章练习。'
  return btn(
    `${pixelArt(active?.tasks[0].s.code || 'map', 34)}<span><b>${esc(next)}</b><small>${esc(hint)}</small></span><small>${active ? '继续' : current.length ? '在学专题' : '看全部'}</small>${icon('right', 18)}`,
    active ? casePath(active) : 'openCases:' + (current.length ? 'range' : 'all'),
    'case-door'
  )
}
handlers.openCases = (filter) => {
  const sub = ss()
  caseQuery[sub] = ''
  caseSelection[sub] = filter
  jump('cases/' + sub)
}
function relatedCase(s) {
  const match =
    links.find((l) => l.ids.includes(s.id)) ||
    links.find((l) => caseFiles[caseCode(l.i) + 'a'].tasks.some((q) => q.s === s))
  if (!match) return ''
  const file = chooseCase(match)
  return `<div class="case-related">${btn(`<span><small>跨章综合题　·　${caseProgress(file)}</small><b>${esc(caseReadingTitle(file))}</b></span>${icon('right', 18)}`, casePath(file), 'text')}</div>`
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
    ['range', '在学范围 ' + scope.length],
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
        `<span class="case-letter">${f.alt ? 'B' : 'A'}</span><b>${esc(caseReadingTitle(f))}</b>
      <span class="case-go${r?.weak ? ' miss' : ''}">${r?.weak && r.status === 'done' ? '待辨析' : r?.status === 'done' || hasCaseWork(r) ? caseProgress(f) : f.alt ? '独立练' : '分步练'}${icon('right', 15)}</span>`,
        casePath(f),
        'case-start'
      )
    }
    return `<section class="surface case-card">
      <div class="case-row">${pixelArt(file.tasks[0].s.code, 39)}<div><small>专题 ${code.slice(1)}${scope.includes(path) ? '　·　在学范围' : '　·　跨章拓展'}</small><h2>${esc(path.name)}</h2></div></div>
      <p>${esc(path.how)}</p>
      <div class="case-points">${caseNeeds(path)
        .map((code) => btn(esc(chapters[code].title), 'atlas:' + code, 'case-topic', 'title="查看相关关卡"'))
        .join('<span aria-hidden="true">·</span>')}</div>
      <div>${line(file)}${line(other)}</div>
      </section>`
  }
  $('app').innerHTML = `
   <div class="lessontrail">${btn(icon('back', 16) + '返回复习', 'go:review', 'text muted')}<small>已完成 ${caseCount()} / 20 题</small></div>
   ${title(subjects[sub] + '跨章综合题', '同一份材料连做四问。A 题分步练，B 题换条件独立做。每题 12 分，最后一问按步骤自评。', active ? action('继续上次作答', casePath(active)) : weak.length ? action('去辨析', 'go:errors/checks/' + sub) : '')}
   <div class="tools case-tools"><div class="segments">${options.map(([k, label]) => btn(label, 'filterCases:' + k, k === caseSelection[sub] ? 'active' : '')).join('')}</div>
     <label class="search">${icon('search', 18)}<input type="search" id="caseQuery" value="${esc(caseQuery[sub])}" maxlength="100" placeholder="题目、考点或条件" aria-label="搜索综合题"></label></div>
   <div class="case-range">
      ${btn(icon('map', 16) + '<span>' + esc(rangeName(sub, currentScope())) + '</span>' + icon('down', 14), 'range', 'text')}
      <small role="status" id="caseCount"></small>
   </div><div id="caseList"></div>`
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
      if (!terms[0]) return true
      const row = searchKey(
        [
          path.name,
          path.how,
          ...path.ids.map((id) => bySkill[id].name),
          ...[f, other].flatMap((file) => [
            caseReadingTitle(file),
            file.setup,
            ...file.tasks.flatMap((q) => [q.text, q.s.name]),
          ]),
        ].join(' ')
      )
      return terms.every((x) => row.includes(x))
    })
    visible.sort((a, b) => Number(scope.includes(b)) - Number(scope.includes(a)) || a.i - b.i)
    $('caseCount').textContent = visible.length + ' 个专题'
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
  const solutions = () =>
    file.tasks
      .map(
        (q, j) => `
   <section class="sheet-solution case-print-model">
    ${caseImage(file, j, 3)}
    <div><h3>（${j + 1}）${esc(q.s.name)}　${q.marks} 分</h3>
    <div class="sheet-answer">${j === 0 ? 'ABC'[order.indexOf(0)] + '　' : ''}${caseAnswerText(q)}</div>
    <p>${esc(q.solution)}</p></div></section>`
      )
      .join('')
  const show = () => {
    paperPreview(
      '综合题 · 纸笔练习',
      subjects[file.sub] + '综合题 · ' + file.code.slice(1) + (file.alt ? 'B' : 'A'),
      `<div class="case-print"><h2>${esc(caseReadingTitle(file))}</h2><p class="sheet-student">姓名　____________　　　　用时　________　　　　得分　______ / 12</p>
    <p>${esc(file.setup)}</p>${caseImage(file)}${prompts}
    ${key ? `<div class="sheet-answers"><h2>参考答案与评分要点 <small>${subjects[file.sub]} · ${file.id.slice(1).toUpperCase()}　${esc(caseReadingTitle(file))}</small></h2>${solutions()}<div class="case-print-trail"><b>串起四问</b><p>${esc(caseTrail(file))}</p></div><footer>前 3 问按结果核对，第 4 问每个要点 1 分，等效推理也可计分。分值仅供本次练习使用。</footer></div>` : ''}</div>`,
      r.status === 'done'
        ? `<label class="toggle"><input type="checkbox" id="includeKey" ${key ? 'checked' : ''}>另附解析页</label>`
        : '<small>交卷并完成自评后可另附解析。</small>'
    )
    keepStudyMeasures($('modal').querySelector('.case-print'))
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
