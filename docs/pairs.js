'use strict'
const pairOrders = [
  [1, 0, 2],
  [0, 1, 2],
  [2, 0, 1],
  [0, 2, 1],
  [2, 1, 0],
  [1, 2, 0],
]
function blankPair(previous = {}) {
  return {
    answers: [-1, -1, -1],
    weak: previous.weak || 0,
    rounds: previous.rounds || 0,
    best: previous.best || 0,
    day: today(),
    seed: Math.floor(Math.random() * 216),
  }
}
function validPairs(entries) {
  if (entries === undefined) return true
  if (!entries || typeof entries !== 'object' || Array.isArray(entries)) return false
  return Object.entries(entries).every(
    ([id, x]) =>
      comparisons[id] &&
      x &&
      ['weak', 'best', 'rounds', 'day', 'seed'].every((k) => Number.isSafeInteger(x[k]) && x[k] >= 0) &&
      x.weak < 8 &&
      x.best <= 3 &&
      x.seed < 216 &&
      Array.isArray(x.answers) &&
      x.answers.length === 3 &&
      x.answers.every((n) => [-1, 0, 1, 2].includes(n)) &&
      (x.answers[2] === -1 || (x.answers.every((n) => n !== -1) && x.rounds > 0))
  )
}
function pendingComparisons() {
  const list = []
  for (const [id, rec] of Object.entries(db.pairs)) {
    const pair = comparisons[id],
      s = pair?.s
    if (s?.sub !== ss() || !rec.weak) continue
    pair.tasks.forEach((task, i) => {
      if (rec.weak & (1 << i))
        list.push({
          key: id + '~pair' + i,
          code: s.code,
          day: rec.day,
          kind: '真题对读',
          title: task.caption,
          text: task.prompt,
          s,
          task,
          i,
          pair,
        })
    })
  }
  return list
}
// Notebook attempts clear a misconception independently. Never rewrite an earlier score.
function correctComparison(pair, i, k) {
  const rec = db.pairs[pair.id]
  if (!rec) return
  logStudy('check', k === pair.tasks[i].key, 1, pair.s.sub)
  if (k === pair.tasks[i].key) rec.weak &= ~(1 << i)
  rec.day = today()
  save()
}
function pairProgress(id) {
  const rec = db.pairs[id]
  const read = rec?.answers.filter((n) => n !== -1).length || 0
  return rec?.weak
    ? '待辨析'
    : read > 0 && read < 3
      ? '继续 ' + read + '/3'
      : rec?.rounds
        ? '已完成'
        : '未开始'
}
function pairDoor(s) {
  const pair = comparisons[s.id]
  if (!pair) return ''
  return btn(
    `<span><small>真题对读　·　${pairProgress(s.id)}</small><b>${esc(pair.title)}</b></span>${icon('arrow', 18)}`,
    'go:pairs/' + s.sub + '/' + s.id,
    'pair-door'
  )
}
function comparisonList() {
  return Object.values(comparisons)
    .filter((p) => p.s.sub === ss())
    .sort((a, b) => byFocus(a.s, b.s))
}
let compareFilter = 'all'
const compareSearch = { P: '', C: '' }
function pairsIndex() {
  const all = comparisonList()
  const done = all.filter((p) => db.pairs[p.id]?.rounds).length,
    weak = all.filter((p) => db.pairs[p.id]?.weak).length
  if (!weak && compareFilter === 'weak') compareFilter = 'all'
  const active = all
    .filter((p) => db.pairs[p.id]?.answers[2] === -1 && db.pairs[p.id].answers.some((k) => k !== -1))
    .sort((a, b) => db.pairs[b.id].day - db.pairs[a.id].day)[0]
  const lead =
    active || all.find((p) => db.pairs[p.id]?.weak) || all.find((p) => !db.pairs[p.id]?.rounds) || all[0]
  const start = lead
    ? action(
        active ? '继续对读' : weak ? '订正判断' : done === all.length ? '回看对读' : '开始对读',
        !active && weak ? 'go:errors/checks/' + ss() : 'go:pairs/' + ss() + '/' + lead.id
      )
    : ''
  $('app').innerHTML = `
 <div class="lessontrail">${btn(icon('back', 16) + '返回真题库', 'go:exams/' + ss(), 'text muted')}<small>完成 ${done} / ${all.length} 组</small></div>
 ${title(subjects[ss()] + '真题对读', '两道真题提炼出的条件判断，最后做一道迁移题。', start)}
 <div class="tools pair-tools"><div class="segments">${[
   ['all', '全部'],
   ['new', '未完成'],
   ['weak', '待辨析 ' + weak],
 ]
   .map(([id, text]) => btn(text, 'compareFilter:' + id, id === compareFilter ? 'active' : ''))
   .join('')}</div>
 <label class="search">${icon('search')}<input type="search" id="pairSearch" value="${esc(compareSearch[ss()])}" placeholder="考点、题干、年份、地区" aria-label="搜索考点、题干、年份与地区"></label>
 </div><section id="pairList"></section>`
  const refresh = () => {
    compareSearch[ss()] = $('pairSearch').value.slice(0, 120)
    const terms = compareSearch[ss()].trim().split(/\s+/).map(searchKey)
    const list = all.filter(({ s, id, tasks, title }) => {
      const pass =
        compareFilter === 'weak' ? db.pairs[id]?.weak : compareFilter === 'new' ? !db.pairs[id]?.rounds : true
      if (!pass) return false
      const data = searchKey(
        [
          s.id,
          s.name,
          s.ch.title,
          title,
          ...tasks.map((t) => (t.item ? examLabel(t.item) : '') + t.caption + t.prompt),
        ].join(' ')
      )
      return terms.every((term) => data.includes(term))
    })
    $('pairList').className = list.length ? 'pair-list' : ''
    $('pairList').innerHTML =
      list
        .map(({ s, id, tasks, title }) => {
          const refs = tasks.slice(0, 2).map(({ item }) => item.p.year + ' ' + item.p.region)
          const status = pairProgress(id)
          return btn(
            `${pixelArt(s.code, 37)}<span><small>${esc(s.name)}</small><b>${esc(title)}</b><small>${esc(refs.join('　/　'))}</small></span><span class="pair-state ${db.pairs[id]?.weak ? 'rust' : ''}">${status === '未开始' ? '' : status}${icon('right', 16)}</span>`,
            'go:pairs/' + ss() + '/' + id,
            'surface pair-tile'
          )
        })
        .join('') || blank('没有匹配的题组', '换个关键词或查看全部对读。', '全部对读', 'resetCompare')
  }
  $('pairSearch').oninput = refresh
  refresh()
}
handlers.resetCompare = () => {
  compareSearch[ss()] = ''
  handlers.compareFilter('all')
}
handlers.compareFilter = (mode) => {
  compareFilter = mode
  pairsIndex()
}
handlers.restartPair = (id) => {
  if (!comparisons[id]) return
  db.pairs[id] = blankPair(db.pairs[id])
  save()
  render()
}
function showPair(pair) {
  const { id, s, tasks, rule } = pair
  document.title = plainMath(pair.title) + ' · 真题对读 · 理化岛'
  const rec = db.pairs[id] || blankPair()
  const { answers, seed } = rec
  const order = (i) => pairOrders[Math.floor(seed / 6 ** i) % 6]
  const ready = () => answers[0] !== -1 && answers[1] !== -1
  const done = () => answers[2] !== -1
  const step = (task, i) => `<section tabindex="-1" id="choice${i}" class="surface pair-step">
 <div class="pair-line"><span><i>${['甲', '乙', '丙'][i]}</i>${esc(task.caption)}</span>${task.item ? `<small>${esc(examLabel(task.item))}</small>` : ''}</div>
 ${pairedFigure(pair, i)}
 <h2>${esc(task.prompt)}</h2>
 ${probeOptions(task, order(i))}<div class="pair-reveal"></div>
 ${task.item ? `<div class="pair-refs">${examSource(task.item)}${workLink(task.item)}${answerLetters(task.item) ? originalDoor(task.item) : task.item.p.extra ? '<small>补充材料</small>' : chemistrySource(task.item)?.choice ? '<small>原题仅研读</small>' : ''}</div>` : ''}</section>`
  $('app').innerHTML = `
 <div class="lessontrail">${btn(icon('back', 16) + '全部真题对读', 'go:pairs/' + ss(), 'text muted')}${btn(icon('book', 16) + esc(s.name), 'go:lesson/' + id, 'text')}</div>
 <div class="pair-heading">${pixelArt(s.code, 48)}<div><h1>${esc(pair.title)}</h1><p>按真题条件改编。两题都选好后，自动展开思路。</p></div><div id="pairSteps" role="status"></div></div>
 <div class="pair-side">${step(tasks[0], 0)}${step(tasks[1], 1)}</div>
 <div id="pairWait" role="status"></div><div id="pairLast" hidden>
 <div class="pair-takeaway" tabindex="-1">${pixelArt('idea', 32)}<div><h2>两题差在哪</h2><p>${esc(rule)}</p></div></div>
 ${step(tasks[2], 2)}
 <div id="pairOutcome" tabindex="-1"></div></div>`
  function select(i, k) {
    if ((i !== 2 && ready()) || (i === 2 && (!ready() || done()))) return
    answers[i] = k
    db.pairs[id] = rec
    rec.day = today()
    rec.when = Date.now()
    if (ready()) {
      const start = i === 2 ? 2 : 0
      for (let j = start; j <= (i === 2 ? 2 : 1); j++) {
        logStudy('pair', tasks[j].key === answers[j])
        if (tasks[j].key === answers[j]) rec.weak &= ~(1 << j)
        else rec.weak |= 1 << j
      }
      if (done()) {
        rec.rounds++
        rec.best = Math.max(rec.best, answers.filter((a, j) => tasks[j].key === a).length)
      }
    }
    save()
    paint(i)
  }
  function focus(node) {
    node.tabIndex = -1
    node.focus({ preventScroll: true })
    const box = node.getBoundingClientRect()
    if (box.top < 95 || box.bottom > innerHeight - 6)
      node.scrollIntoView({ block: box.height > innerHeight * 0.5 ? 'start' : 'center' })
  }
  function outcome() {
    const n = answers.filter((a, i) => a === tasks[i].key).length
    const all = comparisonList().filter((p) => p !== pair)
    const next =
      all.find((p) => p.s.code === s.code && !db.pairs[p.id]?.rounds) ||
      all.find((p) => !db.pairs[p.id]?.rounds) ||
      all[0]
    $('pairOutcome').innerHTML =
      `<div class="rowhead"><h2>${pixelArt(n === 3 ? 'flag' : 'pencil', 28)}本组答对 ${n} / 3</h2><small>完成 ${rec.rounds} 次　·　最好 ${rec.best} / 3</small></div>
   ${rec.weak ? `<p>答错的判断已存入错题本，可逐题重做。</p>` : ''}
   <div class="actions">${btn(icon('repeat', 16) + '重做本组', 'restartPair:' + id, 'text')}${rec.weak ? btn('去辨析', 'go:errors/checks/' + ss(), 'btn') : btn('练同类题', 'learn:' + id, 'btn')}${next ? action('下一组', 'go:pairs/' + ss() + '/' + next.id) : ''}</div>`
  }
  function paint(i = -1) {
    $('pairSteps').innerHTML =
      `<span>${answers.filter((n) => n !== -1).length} / 3</span>` +
      answers
        .map(
          (a, j) => `<i class="${a === -1 ? '' : ready() && a !== tasks[j].key ? 'miss' : 'progressed'}"></i>`
        )
        .join('')
    $('pairWait').hidden = ready()
    $('pairLast').hidden = !ready()
    tasks.forEach((task, j) => {
      const el = $('choice' + j)
      if (j === 2 ? done() : ready()) {
        if (!el.querySelector('[data-forecast]:disabled')) {
          for (const button of el.querySelectorAll('[data-forecast]')) button.removeAttribute('aria-pressed')
          el.querySelector('.pair-reveal').innerHTML = markForecast(el, task, answers[j])
        }
      } else
        for (const button of el.querySelectorAll('[data-forecast]')) {
          const k = +button.dataset.forecast
          button.setAttribute('aria-pressed', String(answers[j] === k))
          button.onclick = () => select(j, k)
        }
    })
    if (!ready()) {
      const first = answers.findIndex((a) => a === -1)
      const wait = $('pairWait')
      wait.innerHTML = answers.some((n) => n !== -1)
        ? '<button class="text" type="button">已选好一题，继续答' +
          ['甲', '乙'][first] +
          '题' +
          icon('arrow', 15) +
          '</button>'
        : ''
      if (wait.firstChild) wait.firstChild.onclick = () => focus($('choice' + first))
      if (i >= 0 && matchMedia('(max-width:800px)').matches) focus($('choice' + first))
    } else {
      if (done()) outcome()
      if (i === 2) focus($('choice2').querySelector('.pair-reveal'))
      else if (i >= 0) focus($('choice0').querySelector('.pair-reveal'))
    }
  }
  paint()
}
pages.pairs = (sub, id) => {
  const pair = comparisons[id]
  if (pair?.s.sub === ss()) showPair(pair)
  else pairsIndex()
}
