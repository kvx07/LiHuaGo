'use strict'
const $ = (id) => document.getElementById(id)
const glyphs = {
  chart: 'M4 3v18h17M8 16v-4m5 4V5m5 11V9',
  path: 'M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM9 6h8a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h8',
  external: 'M13 4h7v7M20 4 10 14M9 5H4v15h15v-5',
  lens: 'M9 4h6v5l5 9-2 2H6l-2-2 5-9ZM8 14h8M10 17h.1',
  eye: 'M2 12Q12-3 22 12 12 27 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  sheet: 'M5 3h10l4 4v14H5ZM14 3v5h5M9 12h6m-6 4h5',
  bolt: 'M14 2 4 14h7l-1 8 10-13h-7Z',
  home: 'M3 10 12 3l9 7v11h-6v-7H9v7H3Z',
  book: 'M12 6c-3-2-6-2-10-2v15c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2v15',
  flask: 'M9 3h6m-5 0v6L4 19q-1 2 1 2h14q2 0 1-2L14 9V3M7 15h10',
  layers: 'm12 3 10 5-10 5L2 8Zm-10 9 10 5 10-5M2 16l10 5 10-5',
  note: 'M5 3h12a2 2 0 0 1 2 2v16H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm0 14h14M8 8h7m-7 4h4',
  settings: 'M4 7h4m4 0h8M4 17h9m4 0h3M8 5v4h4V5ZM13 15v4h4v-4Z',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  right: 'm9 5 7 7-7 7',
  back: 'M20 12H4m7-7-7 7 7 7',
  down: 'm5 9 7 7 7-7',
  check: 'm4 12 5 5L20 6',
  x: 'M6 6l12 12M6 18 18 6',
  time: 'M12 7v5l4 2M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z',
  target: 'M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 9-9m-1 1h-4m4 0v4',
  search: 'M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0Z',
  bookmark: 'M5 4q0-1 1-1h12q1 0 1 1v17l-7-5-7 5Z',
  repeat: 'M4 9a8 8 0 1 1 1 9M4 4v5h5',
  pen: 'M4 16 16 4l4 4L8 20l-5 1Zm10-10 4 4',
  bulb: 'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM10 21h4',
  graph: 'M3 3v18h18M6 16l5-6 4 3 6-9',
  flag: 'M5 21V4c5-4 9 4 15 0v10c-6 4-10-4-15 0',
  next: 'M12 3v18m-9-9h18',
  map: 'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16m6-14v16',
  cloud: 'M7 18a5 5 0 1 1-1-10 7 7 0 0 1 13 2 4 4 0 0 1-2 8m-5-6v9m-3-3 3 3 3-3',
}
function icon(k, size = 18) {
  return (
    '<svg aria-hidden="true" width="' +
    size +
    '" height="' +
    size +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    glyphs[k] +
    '"/></svg>'
  )
}
function esc(s) {
  return String(s ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  )
}
function btn(label, act, cls = 'btn', attrs = '') {
  return (
    '<button type="button" class="' +
    cls +
    '" data-act="' +
    esc(act) +
    '" ' +
    attrs +
    '>' +
    label +
    '</button>'
  )
}
const action = (label, act, k = 'arrow') => btn(label + icon(k, 17), act, 'btn primary')
const navs = [
  ['home', '学习台'],
  ['course', '全部课程'],
  ['exams', '真题库'],
  ['lab', '实验室'],
  ['review', '复习'],
  ['errors', '错题本'],
]
const pages = {},
  handlers = {}
let route = '',
  args = [],
  viewToken = 0
let toastTimer
function toast(msg) {
  $('toast').textContent = msg
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => ($('toast').textContent = ''), 3300)
}
function jump(p, replace = false) {
  const hash = '#/' + p
  if (replace) history.replaceState(null, '', hash)
  else if (location.hash !== hash) history.pushState(null, '', hash)
  render()
}
function pop(title, body) {
  const m = $('modal')
  m.innerHTML =
    '<div class="modalbar"><h2>' +
    esc(title) +
    '</h2>' +
    btn(icon('x', 21), 'close', 'ico', 'aria-label="关闭"') +
    '</div>' +
    body
  if (!m.open) m.showModal()
  m.scrollTop = 0
}
function closePop() {
  $('modal').close()
}
function render(scroll = true) {
  pauseTime()
  viewToken++
  closePop()
  const parts = location.hash.replace(/^#\/?/, '').split('/')
  route = Object.hasOwn(pages, parts[0]) ? parts[0] : 'home'
  args = parts.slice(1)
  const [target, detail] = args
  let deep
  if (route === 'lesson') deep = bySkill[target]?.sub
  if (route === 'lab')
    deep =
      target === 'experiments'
        ? detail
        : target === 'experiment'
          ? experimentsList[Number(detail)]?.[0]?.[0]
          : stations[target]?.[0]
  if (route === 'exams') deep = target
  if (route === 'course') deep = chapters[target]?.sub
  if (['P', 'C'].includes(deep) && deep !== db.subject) {
    db.subject = deep
    save()
  }
  const playing = route === 'run'
  const current = navs.find((v) => v[0] === route)
  document.title =
    (route === 'lesson'
      ? bySkill[args[0]]?.name || '知识讲解'
      : current
        ? current[1]
        : playing
          ? '答题'
          : '训练结果') + ' · 理化岛'
  $('mast').innerHTML =
    '<div class="wrap top"><a href="#/home" class="logo"><img src="mark.svg" width="36" height="36" alt="">理化岛</a>' +
    (playing
      ? '<span class="subtle"> /　' +
        esc(subjects[db.subject]) +
        '训练</span><div class="spacer"></div>' +
        btn('保存并退出', 'leave', 'btn quiet')
      : '<nav>' +
        navs
          .map(
            ([k, label]) =>
              '<a href="#/' +
              k +
              '" ' +
              (route === k || (route === 'lesson' && k === 'course') ? 'aria-current="page"' : '') +
              '>' +
              label +
              '</a>'
          )
          .join('') +
        '</nav><div class="spacer"></div><div class="subjects">' +
        Object.keys(subjects)
          .map((k) => btn(subjects[k], 'sub:' + k, '', 'aria-pressed="' + (k === db.subject) + '"'))
          .join('') +
        '</div>' +
        btn(icon('settings', 22), 'settings', 'ico', 'aria-label="学习设置" title="学习设置"')) +
    '</div>'
  $('foot').innerHTML =
    '<div class="wrap"><span>理化岛　 /　' +
    subjects[db.subject] +
    '　·　原创高考题型训练</span>' +
    btn(storageOK ? '进度保存在本机' : '未能保存，点此导出', 'settings', 'text') +
    '</div>'
  $('app').className = 'wrap ' + route
  pages[route](...args)
  if (scroll) {
    window.scrollTo(0, 0)
    $('app').focus({ preventScroll: true })
  }
}
function dispatch(act, el) {
  const [id, ...vals] = act.split(':')
  if (handlers[id]) handlers[id](...vals, el)
}
function init() {
  indexExams()
  loadCustom()
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-act]')
    if (a && !a.disabled) {
      e.preventDefault()
      dispatch(a.dataset.act, a)
      return
    }
    const l = e.target.closest('a[href^="#/"]')
    if (l && !e.ctrlKey && !e.metaKey) {
      e.preventDefault()
      jump(l.hash.slice(2))
    }
  })
  window.addEventListener('popstate', () => render())
  $('modal').addEventListener('click', (e) => {
    if (e.target === $('modal')) {
      const b = e.target.getBoundingClientRect()
      if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) closePop()
    }
  })
  window.addEventListener('storage', (e) => {
    if (e.key === keyName && e.newValue) toast('另一窗口已更新进度，请刷新后继续。')
  })
  render()
}
handlers.close = closePop
handlers.go = (p) => jump(p)
handlers.sub = (k) => {
  if (db.subject !== k) {
    db.subject = k
    save()
    const keepLab = route === 'lab' && ['experiment', 'experiments'].includes(args[0])
    jump(
      keepLab
        ? 'lab/experiments/' + k
        : route === 'lesson'
          ? 'course'
          : navs.some((a) => a[0] === route)
            ? route
            : 'home',
      true
    )
  }
}
function title(t, desc = '', extra = '') {
  return (
    '<div class="pagehead"><div><h1>' +
    esc(t) +
    '</h1>' +
    (desc ? '<p>' + esc(desc) + '</p>' : '') +
    '</div>' +
    extra +
    '</div>'
  )
}
function blank(head, desc, linkText = '去选课', link = 'go:course') {
  return (
    '<div class="blank"><h2>' +
    esc(head) +
    '</h2><p>' +
    esc(desc) +
    '</p>' +
    btn(esc(linkText) + icon('arrow'), link, 'btn') +
    '</div>'
  )
}
function cardsHeader(t, act = '', label = '') {
  return (
    '<div class="rowhead"><h2>' +
    t +
    '</h2>' +
    (act ? btn(label + icon('right', 14), act, 'text muted') : '') +
    '</div>'
  )
}
function progress(s) {
  return (
    '<span class="dots" aria-label="已独立完成 ' +
    done(s) +
    ' 题">' +
    s.qs.map((q) => '<i class="' + (won(q) ? 'green' : stat(q).attempts ? 'warm' : '') + '"></i>').join('') +
    '</span>'
  )
}
function skillLine(s, i, showchapter = false) {
  const ok = complete(s)
  return (
    '<div class="studyrow">' +
    btn(
      '<span class="idx">' +
        (ok ? icon('check') : (i + 1 + '').padStart(2, '0')) +
        '</span><span class="skillmain"><b>' +
        esc(s.name) +
        '</b><small>' +
        esc(showchapter ? s.ch.title : s.lead) +
        '</small></span><span class="prio p' +
        s.priority +
        '">' +
        (s.custom ? '自编' : priorities[s.priority]) +
        '</span>' +
        progress(s) +
        icon('right', 16),
      (s.custom ? 'learn:' : 'go:lesson/') + s.id,
      'skillrow' + (ok ? ' cleared' : '')
    ) +
    (s.custom
      ? ''
      : btn(
          '闯关' + icon('arrow', 15),
          'learn:' + s.id,
          'text faststart',
          'aria-label="直接闯关 · ' + esc(s.name) + '"'
        )) +
    '</div>'
  )
}
function star(q) {
  let st = !!db.star[q.key]
  return btn(
    icon('bookmark', 19),
    'star:' + q.key,
    'ico' + (st ? ' starred' : ''),
    'aria-label="' +
      (st ? '取消收藏' : '收藏本题') +
      '" aria-pressed="' +
      st +
      '" title="' +
      (st ? '取消收藏' : '收藏本题') +
      '"'
  )
}
handlers.star = (key, el) => {
  db.star[key] = !db.star[key]
  save()
  if (route === 'errors') render(false)
  else el.outerHTML = star(questions[key])
  toast(db.star[key] ? '已收藏，可在错题本查看' : '已取消收藏')
}
function currentRun() {
  return db.runs[db.subject]
}
function recommended() {
  const list = subSkills()
    .filter((s) => !s.custom && s.priority < 3)
    .sort(byFocus)
  const last = bySkill[db.last[ss()]]
  const next = last?.ch.list.filter((s) => !s.custom && !complete(s)).sort(byFocus)[0]
  return [...new Set([next, ...list].filter(Boolean))]
}
const mainS = () => subSkills().filter(mainline)
const ss = () => db.subject
function hero(s) {
  const run = currentRun(),
    link = run ? 'resume' : 'learn:' + s.id
  const name = run ? run.name : s.name,
    desc = run
      ? '已完成 ' + Object.keys(run.results).length + ' / ' + run.keys.length + ' 题，继续上次的进度。'
      : s.lead
  return (
    '<section class="hero"><canvas id="coast" aria-hidden="true"></canvas><div class="story"><div class="eyebrow"><span class="signal"></span>' +
    (run ? '继续上次训练' : db.last[ss()] ? '下一关' : '今日推荐') +
    '<span class="slash">/</span>' +
    esc(run ? subjects[ss()] : s.ch.title) +
    '</div><h1 class="' +
    (name.length > 9 ? 'long' : '') +
    '">' +
    esc(name) +
    '</h1><p>' +
    esc(desc) +
    '</p><div class="actions">' +
    action(run ? '继续训练' : '开始闯关', link) +
    (run
      ? btn(icon('target') + '入岛诊断', 'diag', 'text')
      : btn(icon('book') + '看讲解', 'go:lesson/' + s.id, 'text')) +
    '</div></div></section>'
  )
}
pages.home = () => {
  const sub = ss(),
    recs = recommended(),
    s = recs.find((s) => !complete(s)) || recs[0]
  const pending = subQuestions().filter(due),
    wrong = subQuestions().filter(missed)
  const todo = db.focus?.[sub]?.map((id) => bySkill[id]).filter((s) => s && !complete(s)) || []
  const spotlight = todo[0] || s
  const chosen = [...new Set([...todo, ...recs.filter((a) => !complete(a)), ...recs])]
    .filter((t) => t !== spotlight || currentRun())
    .slice(0, 5)
  const total = subQuestions().filter(won).length
  $('app').innerHTML =
    hero(spotlight) +
    '<div class="split"><section>' +
    cardsHeader(todo.length ? '诊断后建议补练' : '重点训练', 'go:exams', '查看考频') +
    '<div class="surface list">' +
    chosen.map((a, i) => skillLine(a, i, true)).join('') +
    '</div></section>' +
    '<aside>' +
    cardsHeader('复习计划', 'go:review', '查看计划') +
    '<div class="surface reviewlist">' +
    [
      ['target', '入岛诊断', '六题定位薄弱考点', 'diag'],
      ['repeat', '到期回顾', pending.length ? pending.length + ' 题待复习' : '完成练习后自动安排', 'due'],
      ['layers', '阶段复习', '按章节查漏补缺', 'config:stage'],
      ['book', '一轮复习', sub === 'P' ? '梳理模型与适用条件' : '梳理题型和解题方法', 'config:one'],
      ['time', '二轮复习', '跨章节限时综合', 'config:two'],
    ]
      .map(([ic, t, d, a]) =>
        btn(
          '<span class="sq">' +
            icon(ic, 21) +
            '</span><span class="skillmain"><b>' +
            t +
            '</b><small>' +
            d +
            '</small></span>' +
            icon('right', 15),
          a,
          'shortcut'
        )
      )
      .join('') +
    '</div><div class="rowhead"><h2>学习记录</h2>' +
    btn('详细记录' + icon('right', 14), 'report', 'text muted') +
    '</div><div class="surface stats">' +
    [
      ['已独立完成', total, 'report'],
      ['待订正', wrong.length, 'go:errors'],
      ['已过关', subSkills().filter(complete).length, 'go:course'],
    ]
      .map(([t, n, a]) => btn('<strong>' + n + '</strong><small>' + t + '</small>', a, 'stat'))
      .join('') +
    '</div></aside></div>'
  drawCoast($('coast'), sub === 'C')
}
let courseState = { sub: null, search: '', book: 0, only: false }
pages.course = (code) => {
  const ch = chapters[code],
    sub = ss(),
    isDeep = ch && ch.sub === sub
  if (courseState.sub !== sub || isDeep)
    courseState = { sub, book: isDeep ? ch.i : 0, only: false, search: '' }
  const st = courseState
  $('app').innerHTML =
    title(
      sub === 'P' ? '物理模型与方法' : '化学题型与方法',
      mainS().length + ' 个主线考点，另含选修与综合专题。点考点看讲解，或直接闯关。',
      '<div class="actions">' +
        btn(icon('chart') + '按考频选课', 'go:exams', 'text') +
        btn(icon('target') + '入岛诊断', 'diag', 'btn') +
        '</div>'
    ) +
    '<div class="tools"><label class="search">' +
    icon('search') +
    '<input id="search" type="search" placeholder="搜索章节、题型或知识点" aria-label="搜索课程"></label><label class="toggle"><input id="only" type="checkbox">只看主攻</label></div><div class="catalog"><div id="books"></div><div id="units"></div></div>'
  $('search').value = st.search
  $('only').checked = st.only
  $('search').oninput = (e) => {
    st.search = e.target.value.trim()
    catalog()
  }
  $('only').onchange = (e) => {
    st.only = e.target.checked
    catalog()
  }
  catalog(code)
}
function catalog(code) {
  const st = courseState
  $('books').innerHTML =
    books[ss()]
      .map(([b], i) =>
        btn(esc(b) + icon('right', 14), 'book:' + i, (!st.search && i === st.book ? 'active' : '') + ' book')
      )
      .join('') + btn('全部册次', 'book:-1', 'book' + (st.book < 0 && !st.search ? ' active' : ''))
  const results = Object.values(chapters)
    .filter((ch) => ch.sub === ss() && (st.search || st.book < 0 || ch.i === st.book))
    .map((ch) => [
      ch,
      ch.list
        .filter(
          (s) =>
            (!st.only || s.priority === 1) &&
            (!st.search ||
              [s.name, s.lead, s.why, s.rule, s.trap, ch.title, ch.book]
                .join('')
                .toLowerCase()
                .includes(st.search.toLowerCase()))
        )
        .sort(byFocus),
    ])
    .filter((a) => a[1].length)
  $('units').innerHTML =
    results
      .map(
        ([ch, list], j) =>
          '<details class="surface unit" ' +
          (code ? (code === ch.code ? 'open' : '') : j === 0 || st.search ? 'open' : '') +
          '><summary><small>' +
          (st.search || st.book === -1 ? esc(ch.book) + ' · ' : '') +
          '第 ' +
          ch.num +
          ' 章</small><strong>' +
          esc(ch.title) +
          '</strong><span>' +
          list.filter(complete).length +
          ' / ' +
          list.length +
          '</span>' +
          icon('down', 16) +
          '</summary><div class="list">' +
          list.map((s, i) => skillLine(s, i)).join('') +
          '</div><div class="actions unitfoot">' +
          btn('本章速记' + icon('book', 16), 'memorize:' + ch.code, 'text') +
          btn('章节测试' + icon('arrow', 16), 'chapter:' + ch.code, 'text') +
          '</div></details>'
      )
      .join('') || blank('没有匹配的考点', '换个关键词或取消主攻筛选。', '恢复全部课程', 'resetcourse')
}
handlers.book = (i) => {
  courseState.book = +i
  courseState.search = ''
  $('search').value = ''
  catalog()
}
handlers.resetcourse = () => {
  courseState = { sub: ss(), book: -1, search: '', only: false }
  pages.course()
}
function principle(s) {
  return (
    '<div class="concept"><strong>' +
    esc(s.lead) +
    '</strong><p>' +
    esc(s.why) +
    '</p><div class="formula">' +
    esc(s.rule) +
    '</div><p><b>适用边界</b>　' +
    esc(s.trap) +
    '</p></div>'
  )
}
handlers.memorize = (code) => {
  const ch = chapters[code]
  pop(
    ch.title + ' · 速记',
    '<p class="muted">先试着回忆解题切入点，再展开核对。</p>' +
      ch.list
        .map(
          (s) =>
            '<details class="memo"><summary>' +
            esc(s.name) +
            icon('down') +
            '</summary>' +
            principle(s) +
            (s.custom ? '' : btn('看讲解' + icon('book'), 'go:lesson/' + s.id, 'text') + '　') +
            btn('进入练习' + icon('arrow'), 'learn:' + s.id, 'text') +
            '</details>'
        )
        .join('')
  )
}
