'use strict'
;
// app.js
'use strict'
const $ = (id) => document.getElementById(id)
const glyphs = {
  compass:
    'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM16.5 7.5 13.6 13.6 7.5 16.5 10.4 10.4ZM10.4 10.4l3.2 3.2',
  play: 'M7 4v16l13-8Z',
  strike: 'M3 12h18M16 6c-3-4-11-3-10 1 .2 2 2.4 2.7 5 3.2m3 3.7c7 2.2 1.6 9-6 5.2L6 18',
  undo: 'M3 10l6-6M3 10l6 6M3 10h11q7 0 7 6v3',
  redo: 'M21 10l-6-6m6 6-6 6m6-6H10q-7 0-7 6v3',
  minus: 'M4 12h16',
  hand: 'M6 13V7a2 2 0 0 1 4 0V5a2 2 0 0 1 4 0v2a2 2 0 0 1 4 0v4a2 2 0 0 1 4 0v3q0 7-7 7h-3q-3 0-5-2l-5-6q-1-4 2-2l2 2Z',
  pause: 'M8 4v16M16 4v16',
  expand: 'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
  pin: 'M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 0 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',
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
  ['course', '课程'],
  ['exams', '练习'],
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
  else if (location.hash !== hash) history.pushState(flowHistory(p), '', hash)
  render()
}
function pop(title, body) {
  const m = $('modal')
  m.setAttribute('aria-labelledby', 'modalTitle')
  m.className = ''
  m.innerHTML =
    '<div class="modalbar"><h2 id="modalTitle">' +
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
  leaveHarbor()
  leaveCase()
  leaveSheet()
  leaveReading()
  chartRoutes.clear()
  islandMotion.reset()
  viewToken++
  closePop()
  const parts = location.hash.replace(/^#\/?/, '').split('/')
  route = Object.hasOwn(pages, parts[0]) ? parts[0] : 'home'
  args = parts.slice(1)
  const [target, detail] = args
  // Only a bookmarked lesson restores its own location. Keep browser
  // restoration for an ordinary long read or a list of search results.
  if ('scrollRestoration' in history) {
    const anchored =
      route === 'lesson' &&
      (history.state?.lessonPart || ['insight', 'worked', 'tryIt', 'revisit'].includes(detail))
    history.scrollRestoration = anchored ? 'manual' : 'auto'
  }
  let deep
  if (route === 'world') deep = target
  if (route === 'arrival' || route === 'tailor') deep = detail
  if (route === 'lesson' || route === 'quest') deep = bySkill[target]?.sub
  if (route === 'result') deep = db.reports.find((r) => String(r.date) === target)?.sub
  if (route === 'lab')
    deep =
      target === 'experiments'
        ? detail
        : target === 'experiment'
          ? experimentsList[Number(detail)]?.[0]?.[0]
          : stations[target]?.[0]
  if (['exams', 'expedition', 'pairs', 'sheet', 'item', 'cases', 'handbook', 'recite', 'log'].includes(route))
    deep = target
  if (route === 'review' && detail === 'story') deep = target
  if (route === 'errors') deep = detail
  if (route === 'course') deep = chapters[target]?.sub
  if (['P', 'C'].includes(deep) && deep !== db.subject) {
    db.subject = deep
    save()
  }
  const playing = route === 'run'
  const current =
    navs.find((v) => v[0] === route) ||
    harborTitle(route, args) ||
    (route === 'log'
      ? ['log', '学习记录']
      : route === 'handbook'
        ? ['handbook', handbook[args[1]]?.name || '知识手册']
        : route === 'recite'
          ? ['recite', '手册自测']
          : route === 'item'
            ? ['item', '真题研读']
            : route === 'sheet'
              ? ['sheet', '真题实战']
              : route === 'expedition'
                ? ['expedition', '灯塔挑战']
                : route === 'pairs'
                  ? ['pairs', '真题对读']
                  : route === 'cases'
                    ? ['cases', '跨章综合题']
                    : null)
  document.title =
    plainMath(
      route === 'lesson'
        ? bySkill[args[0]]?.name || '知识讲解'
        : current
          ? current[1]
          : playing
            ? '答题'
            : '训练结果'
    ) + ' · 理化岛'
  const logo =
    '<a href="#/home" class="logo" aria-label="理化岛"><span class="port-light" aria-hidden="true"><img src="mark.svg" width="36" height="36" alt=""><i></i></span><span>理化岛</span></a>'
  setShore()
  $('mast').innerHTML =
    route === 'quest' && islandMissions[target]
      ? tripMast(logo, bySkill[target])
      : '<div class="wrap top">' +
        logo +
        (playing
          ? '<span class="subtle"> /　' +
            esc(subjects[db.subject]) +
            '训练</span><div class="spacer"></div>' +
            btn('保存并退出', 'leave', 'btn quiet')
          : '<nav aria-label="主要功能">' +
            navs
              .filter(([k]) => k !== 'lab' && k !== 'errors')
              .map(
                ([k, label]) =>
                  '<a href="#/' +
                  k +
                  '" ' +
                  (route === k ||
                  (['lesson', 'handbook', 'recite', 'quest', 'world', 'lab'].includes(route) &&
                    k === 'course') ||
                  (['pairs', 'sheet', 'item'].includes(route) && k === 'exams') ||
                  (['cases', 'errors'].includes(route) && k === 'review') ||
                  (['expedition', 'log', 'arrival', 'tailor', 'honors'].includes(route) && k === 'home')
                    ? 'aria-current="page"'
                    : '') +
                  '>' +
                  waymark(k) +
                  '<span>' +
                  label +
                  '</span></a>'
              )
              .join('') +
            '</nav><div class="spacer"></div><div class="subjects">' +
            Object.keys(subjects)
              .map((k) => btn(subjects[k], 'sub:' + k, '', 'aria-pressed="' + (k === db.subject) + '"'))
              .join('') +
            '</div>' +
            btn(icon('settings', 22), 'settings', 'ico', 'aria-label="学习设置" title="学习设置"')) +
        '</div>'
  lightEmblem(route === 'home')
  $('foot').innerHTML =
    '<div class="wrap">' +
    safetyCopies.remind() +
    btn('', 'offlineInfo', 'text', 'id="networkHint" hidden') +
    btn(storageOK ? '进度保存在本机' : '未能保存，点此导出', 'settings', 'text', 'id="storageLink"') +
    '</div>'
  offline.indicate()
  $('app').className = 'wrap ' + route
  const token = viewToken
  pages[route](...args)
  if (token !== viewToken) return
  flowAttach()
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
  listenToStorage()
  render()
}
handlers.motion = islandMotion.toggle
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
        : route === 'errors' && args[0]
          ? 'errors/' + args[0] + '/' + k
          : route === 'arrival' && args[0] === 'inspect'
            ? 'arrival/inspect/' + k
            : route === 'quest' || route === 'world'
              ? 'world/' + k
              : route === 'lesson'
                ? 'course'
                : route === 'item' || (route === 'exams' && args[0])
                  ? 'exams/' + k
                  : ['expedition', 'pairs', 'sheet', 'cases', 'handbook', 'recite', 'log'].includes(route)
                    ? route + '/' + k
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
function skillLine(s, i, map = false) {
  const ok = complete(s)
  const lecture = notes[s.id]?.classroom
  const title = esc(s.name)
  const diagram = (map || courseState.search) && islandMissions[s.id]
  return (
    '<div class="studyrow' +
    (diagram ? ' with-scene' : '') +
    '">' +
    btn(
      '<span class="idx">' +
        (ok ? icon('check') : String(i + 1).padStart(2, '0')) +
        '</span>' +
        '<span class="skillmain"><b>' +
        title +
        '</b></span>' +
        '<span class="prio p' +
        s.priority +
        '">' +
        (s.custom ? '自编' : priorities[s.priority]) +
        '</span>' +
        progress(s) +
        (lecture ? '<span class="lesson-link">讲解' + icon('right', 14) + '</span>' : icon('right', 16)),
      (s.custom ? 'learn:' : 'go:lesson/') + s.id,
      'skillrow' + (ok ? ' cleared' : ''),
      'aria-label="' +
        (s.custom ? '练习' : '讲解') +
        ' · ' +
        title +
        '" aria-describedby="topic-' +
        esc(s.id) +
        '"'
    ) +
    (s.custom
      ? ''
      : '<div class="row-launch">' +
        (diagram
          ? btn(
              tripModes[tripMode()][0] + icon('right', 15),
              'go:' + tripEntry(s),
              'text faststart',
              'aria-label="' + tripModes[tripMode()][0] + ' · ' + title + '"'
            )
          : '') +
        btn(
          '练习' + icon('right', 14),
          'learn:' + s.id,
          'text faststart',
          'aria-label="练习 · ' + title + '"'
        ) +
        '</div>') +
    '<p class="course-abstract" id="topic-' +
    esc(s.id) +
    '">' +
    esc(lecture?.headline || s.lead) +
    '</p></div>'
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
const mainS = () => subSkills().filter(mainline)
const ss = () => db.subject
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
;
// saving.js
'use strict'
// Each open tab owns its active interactions. Merge changes to distinct entries only.
// localStorage emits storage events after a change. A second check immediately before
// every write also catches a background tab that has not received its event yet.
const progressStore = (() => {
  let snapshot = null,
    blocked = '',
    failed = false,
    changed = false
  const same = (x, y) => x === y || JSON.stringify(x) === JSON.stringify(y)
  const conflict = () => {
    throw new Error('overlap')
  }
  const mergeEntry = (base, here, other) => {
    if (same(other, base) || same(other, here)) return here
    if (same(here, base)) return other
    conflict()
  }
  function unpack(raw) {
    if (!raw) return initial()
    const read = JSON.parse(raw),
      fresh = initial()
    if (!read || !['P', 'C'].includes(read.subject)) conflict()
    for (const [field, value] of Object.entries(fresh)) {
      if (!(field in read) || typeof value !== 'object') continue
      if (
        !read[field] ||
        typeof read[field] !== 'object' ||
        Array.isArray(value) !== Array.isArray(read[field])
      )
        conflict()
    }
    return { ...fresh, ...read }
  }
  try {
    snapshot = localStorage.getItem(keyName)
    db = unpack(snapshot)
  } catch {
    if (snapshot) blocked = 'broken'
    else failed = true
    storageOK = false
  }
  function protectedEntry(name, key) {
    return (
      (name === 'voyages' && route === 'quest' && args[0] === key) ||
      (name === 'drills' && route === 'exams' && args[1] === 'first' && drillKey(args[2] || ss()) === key) ||
      (name === 'traveler' && key !== 'season' && ['tailor', 'arrival'].includes(route)) ||
      (name === 'examWork' && route === 'item' && readingOriginal?.key === key) ||
      (name === 'sheets' && route === 'sheet' && liveSheet?.id === key) ||
      (name === 'cases' && route === 'cases' && args[1] === key) ||
      (name === 'episodes' && route === 'review' && args[1] === 'story' && args[2] === key) ||
      (name === 'hands' && $('modal')?.open && $('handsLab')?.dataset.id === key) ||
      (name === 'scratch' && route === 'lesson' && args[0] === key) ||
      (name === 'recitals' && route === 'recite' && ss() === key) ||
      (name === 'pairs' && route === 'pairs' && args[1] === key) ||
      (name === 'runs' && route === 'run' && key === ss()) ||
      (name === 'treks' && route === 'expedition' && key === ss()) ||
      (name === 'benches' && route === 'lab' && args[0] === 'experiment' && args[1] === key) ||
      (name === 'journal' && $('modal')?.open && $('jotField')?.dataset.key === key)
    )
  }
  function mergeMap(name, base, here, other) {
    if (same(base, other)) return here
    const merged = { ...here }
    for (const key of new Set([...Object.keys(base), ...Object.keys(other)])) {
      if (same(base[key], other[key])) continue
      if (protectedEntry(name, key) && !same(here[key], other[key])) conflict()
      const item = mergeEntry(base[key], here[key], other[key])
      if (item == null) delete merged[key]
      else
        Object.defineProperty(merged, key, {
          value: item,
          writable: true,
          enumerable: true,
          configurable: true,
        })
    }
    return merged
  }
  function mergeActivity(base, here, other) {
    // Deltas are additive, even if two students' tabs happened to have the same
    // number of attempts. A first entry can already include older saved answers.
    const merged = { ...here }
    for (const key of new Set([...Object.keys(base.activity), ...Object.keys(other)])) {
      const a = base.activity[key],
        b = here[key],
        c = other[key]
      if (same(a, c)) continue
      if (!b || !c) {
        if (c) merged[key] = c
        else if (same(b, a)) delete merged[key]
        continue
      }
      const [d, type] = key.slice(1).split('-')
      const origin = a || legacyDay(type, key[0], +d, base)
      merged[key] = b.map((n, i) => n + c[i] - origin[i])
    }
    if (!validActivity(merged)) conflict()
    return merged
  }
  function mergeReports(base, here, other) {
    const asMap = (arr) => Object.fromEntries(arr.map((report) => [report.date, report]))
    return Object.values(mergeMap('reports', asMap(base), asMap(here), asMap(other)))
      .sort((a, b) => b.date - a.date)
      .slice(0, 50)
  }
  function mergeHistory(base, here, other) {
    // The log is newest first. If both tabs appended, keep both additions
    // and only one copy of the common tail, also when the log reached its cap.
    if (same(base, here)) return other
    if (same(base, other) || same(here, other)) return here
    function additions(list) {
      if (!base.length) return list
      for (let i = Math.max(0, list.length - base.length); i < list.length; i++) {
        if (same(list[i], base[0]) && same(list.slice(i), base.slice(0, list.length - i)))
          return list.slice(0, i)
      }
      conflict()
    }
    return [...additions(here), ...additions(other), ...base].slice(0, 4500)
  }
  function reconcile(raw) {
    if (raw === snapshot) return true
    if (!raw) {
      blocked = 'cleared'
      return false
    }
    try {
      const base = unpack(snapshot),
        other = unpack(raw)
      if (other.generation !== base.generation || !same(base.custom, other.custom)) {
        blocked = 'imported'
        return false
      }
      const merged = { ...db }
      let notice = false
      for (const [name, value] of Object.entries(base)) {
        if (name === 'subject' || name === 'custom' || name === 'generation' || same(value, other[name]))
          continue
        if (name === 'history') merged.history = mergeHistory(value, db.history, other.history)
        else if (name === 'activity') merged.activity = mergeActivity(base, db.activity, other.activity)
        else if (name === 'reports') merged.reports = mergeReports(value, db.reports, other.reports)
        else if (value && typeof value === 'object' && !Array.isArray(value))
          merged[name] = mergeMap(name, value, db[name] || {}, other[name] || {})
        else merged[name] = mergeEntry(value, db[name], other[name])
        const justTheme =
          name === 'traveler' && same({ ...other.traveler, season: base.traveler.season }, base.traveler)
        if (!justTheme && !['motion', 'lite'].includes(name)) notice = true
      }
      if (other.motion !== base.motion) merged.motion = mergeEntry(base.motion, db.motion, other.motion)
      const visualChange = merged.lite !== db.lite || merged.motion !== db.motion
      const themeChange = merged.traveler.season !== db.traveler.season
      Object.assign(db, merged)
      snapshot = raw
      if (themeChange) refreshShore()
      if (visualChange) islandMotion.refresh()
      changed ||= notice
      return true
    } catch {
      blocked = 'overlap'
      return false
    }
  }
  function updateStatus() {
    storageOK = !blocked && !failed
    const link = $('storageLink')
    if (link) link.textContent = storageOK ? '进度保存在本机' : '未能保存，点此导出'
    const bar = $('storageNotice')
    if (!bar) return
    if (storageOK) {
      bar.hidden = true
      if (changed) toast('另一页的学习记录已合并。切换页面后可查看。')
      changed = false
      return
    }
    const warning =
      {
        cleared: '另一页清除了本机存档。已暂停保存，避免写回旧记录。',
        overlap: '另一页正在修改同一份记录。本页已暂停保存，请先导出需要保留的作答。',
        imported: '另一页已更换存档或题库。本页已暂停保存，请载入新记录。',
        broken: '本机记录无法读取，原文件已保留。先导出原文件，或在设置中恢复备份。',
      }[blocked] || '浏览器无法保存进度。本页仍可使用，离开之前请导出备份。'
    if (bar.dataset.status !== (blocked || 'failed')) {
      bar.dataset.status = blocked || 'failed'
      toast(warning)
      bar.innerHTML = `<div>${icon('cloud', 22)}<p>${esc(warning)}</p><div class="actions">
        ${blocked === 'broken' ? btn('导出原文件', 'damagedData', 'text') + btn('查找恢复点', 'copies', 'text') : ''}
        ${btn('导出本页', 'backup', 'text')}
        ${blocked ? btn('载入本机记录', 'reloadProgress', 'btn') : btn('重试保存', 'retrySave', 'btn')}</div></div>`
    }
    bar.hidden = false
  }
  function sync(write) {
    if (!blocked) {
      try {
        if (reconcile(localStorage.getItem(keyName)) && write) {
          const raw = JSON.stringify(db)
          if (snapshot !== raw) {
            localStorage.setItem(keyName, raw)
            safetyCopies.propose(raw)
          }
          snapshot = raw
          failed = false
        }
      } catch {
        failed = true
      }
    }
    if (blocked || failed || !storageOK || changed) updateStatus()
    return storageOK
  }
  function replace(next) {
    if (blocked && blocked !== 'broken') {
      updateStatus()
      return false
    }
    try {
      if (localStorage.getItem(keyName) !== snapshot) {
        blocked = 'overlap'
        updateStatus()
        return false
      }
      const state = {
        ...initial(),
        ...next,
        generation: String(Date.now()) + '-' + Math.random().toString(36).slice(2),
      }
      const raw = JSON.stringify(state)
      localStorage.setItem(keyName, raw)
      db = state
      snapshot = raw
      blocked = ''
      failed = false
      return true
    } catch {
      return false
    }
  }
  function listen() {
    islandMotion.refresh()
    updateStatus()
    safetyCopies.begin()
    window.addEventListener('storage', (e) => {
      if (e.key === keyName || e.key == null) sync(false)
    })
    window.addEventListener('pageshow', (e) => {
      if (e.persisted) sync(false)
    })
  }
  function damaged() {
    if (blocked !== 'broken') return
    const url = URL.createObjectURL(new Blob([snapshot], { type: 'text/plain' }))
    const a = document.createElement('a')
    a.href = url
    a.download = 'LiHuaGo-原存档.txt'
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 3000)
  }
  return { sync, replace, listen, damaged }
})()
function save() {
  return progressStore.sync(true)
}
const replaceProgress = progressStore.replace
const listenToStorage = progressStore.listen
handlers.damagedData = progressStore.damaged
handlers.retrySave = () => toast(save() ? '已保存本页记录。' : '仍无法写入，请先导出备份。')
handlers.reloadProgress = () => {
  pop(
    '载入本机记录',
    `<p>会放弃本页尚未保存的输入，打开本机最新记录。需要保留本页作答时，请先导出。</p>
    <div class="actions">${btn('取消', 'close')}${btn('导出本页', 'backup')}${btn('重新载入', 'acceptReload', 'btn primary')}</div>`
  )
}
handlers.acceptReload = () => location.reload()
;
// offline.js
'use strict'
const offline = (() => {
  const version = document.querySelector('meta[name="island-release"]')?.content
  let mode = 'unavailable',
    registration = null,
    installer = null
  const offlineLabel = {
    saving: '正在准备离线课程',
    failed: '本次未能更新离线课程，联网后可重试',
    active: '课程与练习已下载，可离线使用',
    pending: '有新版课程，刷新后可用',
    unavailable: '请在支持离线缓存的浏览器中联网访问正式站点',
  }
  const hint = () =>
    mode === 'active' || mode === 'pending' ? '离线可用 · 原卷链接需联网' : '网络已断开 · 离开前可导出进度'
  const installed = () => window.matchMedia('(display-mode:standalone)').matches || navigator.standalone
  function panel() {
    return `<div class="offline-card">
    ${pixelArt('beacon', 35)}
    <div><h3>${!navigator.onLine ? '当前离线' : installed() ? '已添加到设备' : '离线学习'}</h3>
    <p>${offlineLabel[mode]}。查看外部原卷需要联网。</p></div>
    <div class="actions">
    ${mode === 'pending' ? btn('刷新版本', 'newCourses', 'btn primary') : mode === 'failed' || mode === 'active' ? btn('检查更新', 'refreshCache', 'btn mini') : ''}
    ${installed() ? '' : btn(installer ? '安装到设备' : '添加到主屏幕', 'installApp', 'text')}</div>
   </div>`
  }
  function indicate() {
    if ($('offlineSettings')) $('offlineSettings').innerHTML = panel()
    const target = $('networkHint')
    if (target) {
      target.hidden = navigator.onLine && mode !== 'pending'
      target.textContent = navigator.onLine ? '有新版课程，点此查看' : hint()
    }
  }
  function change(next) {
    if (mode === next) return
    mode = next
    indicate()
    if (mode === 'pending') toast('新版已准备好。本页可继续使用，刷新后更新。')
  }
  async function check(reg) {
    const worker=reg?.active
    if(!worker)return
    if(worker.state==='activating'){
      worker.addEventListener('statechange',()=>check(reg),{once:true})
      return
    }
    if(worker.state!=='activated')return
    const channel = new MessageChannel()
    channel.port1.onmessage = (event) => {
      if(reg.active===worker)change(version === event.data ? 'active' : 'pending')
      channel.port1.close()
    }
    worker.postMessage('version', [channel.port2])
  }
  function watch(sw) {
    if (!sw) return
    sw.addEventListener('statechange', () => {
      if (sw.state === 'activated') check(registration)
      if (sw.state === 'redundant' && !registration.active) change('failed')
    })
  }
  async function connect() {
    if (
      !version ||
      !window.isSecureContext ||
      !('serviceWorker' in navigator) ||
      !/^https?:$/.test(location.protocol)
    )
      return
    if (!registration) change('saving')
    try {
      registration = await navigator.serviceWorker.register('./sw.js', {
        scope: './',
        updateViaCache: 'none',
      })
      watch(registration.installing)
      registration.addEventListener('updatefound', () => watch(registration.installing))
      navigator.serviceWorker.addEventListener('controllerchange', () => check(registration))
      navigator.serviceWorker.ready.then(check).catch(() => change('failed'))
      if (!registration.active && !registration.installing && !registration.waiting) change('failed')
    } catch {
      change('failed')
    }
  }
  handlers.refreshCache = async () => {
    try {
      if (!registration) {
        await connect()
        return
      }
      await registration.update()
      if (registration.installing) toast('正在下载新版本，可继续学习。')
      else if (mode === 'active') toast('已是当前版本。')
      else if (registration.active) await check(registration)
      else change('failed')
    } catch {
      toast('暂时无法更新，请检查网络后再试。')
    }
  }
  handlers.newCourses = () => {
    if (!storageOK) {
      toast('当前有未保存的内容，请先导出进度。')
      return
    }
    if (route === 'run') pauseTime()
    if (save()) location.reload()
  }
  handlers.installApp = async () => {
    if (installer) {
      const request = installer
      installer = null
      try {
        await request.prompt()
      } catch {
        toast('可以从浏览器菜单添加到主屏幕。')
      }
      indicate()
    } else {
      pop(
        '添加到主屏幕',
        `<p>在 iPhone 或 iPad 上，用 Safari 打开本站，点分享按钮，再选择“添加到主屏幕”。</p>
     <p>在安卓手机或电脑上，打开浏览器菜单，选择“安装应用”或“添加到主屏幕”。具体名称随浏览器而异。</p>
     <p>安装后如果没有原来的进度，请回到这个浏览器导出备份，再到新应用的学习设置中恢复。</p>
     <div class="actions">${btn('回到设置', 'settings', 'btn')}${btn('导出进度', 'backup', 'text')}</div>`
      )
    }
  }
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    installer = e
    indicate()
  })
  window.addEventListener('appinstalled', () => {
    installer = null
    indicate()
  })
  window.addEventListener('online', () => {
    indicate()
    if (mode === 'failed') handlers.refreshCache()
  })
  window.addEventListener('offline', () => {
    indicate()
    toast(hint())
  })
  window.addEventListener('load', connect, { once: true })
  return { panel, indicate, state: () => mode }
})()
handlers.offlineInfo = () => {
  handlers.settings()
  $('offlineSettings').scrollIntoView({ block: 'center' })
}
;
// journey.js
'use strict'
// Six short placement probes for each common point in the curriculum.
// The first three tracks deliberately mix reading, judgement and calculation.
const firstSoundings = {
  P: {
    first: 'P01-2_0 P02-2_0 P03-2_0 P03-3_1 P04-1_1 P04-2_0',
    comp: 'P03-2_0 P04-1_1 P05-2_1 P08-2_0 P10-1_0 P12-2_1',
    main: 'P04-2_0 P08-2_1 P12-2_1 P14-2_0 P19-1_0 P24-1_1',
  },
  C: {
    first: 'C01-2_1 C01-4_0 C02-3_0 C02-5_0 C03-1_1 C04-2_1',
    comp: 'C01-4_1 C02-5_0 C04-2_1 C05-3_0 C06-2_0 C07-2_1',
    main: 'C01-4_1 C05-3_1 C10-2_1 C12-1_0 C15-2_0 C18-4_0',
  },
}
const firstTrail = {
  P: 'P01-1 P01-2 P02-1 P03-1',
  C: 'C01-1 C01-2 C01-4 C02-3',
}
function mainChapters(sub) {
  return Object.values(chapters).filter((ch) => ch.sub === sub && ch.i < books[sub].length - 2)
}
// Persist the choice on the run as well as the subject. Old backups using
// 'first', 'comp', 'main' or just a chapter code retain their old boundary.
const oneChapter = (scope) => typeof scope === 'string' && scope.startsWith('only-')
function validScope(sub, scope) {
  if (!['P', 'C'].includes(sub) || typeof scope !== 'string') return false
  if (['first', 'comp', 'main'].includes(scope)) return true
  const code = oneChapter(scope) ? scope.slice(5) : scope
  return mainChapters(sub).some((ch) => ch.code === code)
}
function rangeEnd(sub, scope) {
  const all = mainChapters(sub)
  if (scope === 'main') return all.at(-1).code
  if (scope === 'comp') return all.filter((ch) => ch.book.startsWith('必修')).at(-1).code
  if (scope === 'first' || !validScope(sub, scope)) return all.filter((ch) => ch.i === 0).at(-1).code
  return oneChapter(scope) ? scope.slice(5) : scope
}
function scopeContains(code, sub = ss(), scope = currentScope(sub)) {
  if (!code || code[0] !== sub) return false
  const end = rangeEnd(sub, scope)
  return oneChapter(scope) ? code === end : code <= end
}
function schoolChapters(sub = ss(), scope = currentScope(sub)) {
  const end = rangeEnd(sub, scope)
  return mainChapters(sub).filter((ch) => (oneChapter(scope) ? ch.code === end : ch.code <= end))
}
function rangeName(sub, scope) {
  if (scope === 'main') return '必修与选择性必修'
  if (scope === 'comp') return '全部必修'
  if (scope === 'first') return '必修第一册'
  const ch = chapters[rangeEnd(sub, scope)]
  return (oneChapter(scope) ? '仅' : '至') + '「' + ch.title + '」'
}
function schoolFocus(sub = ss(), scope = currentScope(sub)) {
  const code = rangeEnd(sub, scope)
  return oneChapter(scope) || scope === code ? code : null
}
function scopeTopics(sub = ss(), scope = currentScope(sub)) {
  return new Set(rangeSkills(sub, scope).map((s) => s.id))
}
function currentScope(sub = ss()) {
  const scope = db.scope?.[sub]
  if (validScope(sub, scope)) return scope
  // Migrate older learners according to recorded activity instead of resetting them to book one.
  const learned = skills.filter(
    (s) =>
      s.sub === sub &&
      mainline(s) &&
      (s.id === db.last[sub] || db.seen[s.id] || s.qs.some((q) => stat(q).attempts))
  )
  if (!learned.length || learned.every((s) => s.ch.i === 0)) return 'first'
  if (learned.every((s) => s.ch.book.startsWith('必修'))) return 'comp'
  return 'main'
}
function rangeSkills(sub = ss(), scope = currentScope(sub)) {
  return schoolChapters(sub, scope)
    .flatMap((ch) => ch.list.filter((s) => !s.custom))
    .sort((a, b) => a.id.localeCompare(b.id))
}
function diagnosticQuestions(sub, scope) {
  const pool = rangeSkills(sub, scope)
  const last = db.reports.find((r) => r.mode === 'diagnostic' && r.sub === sub)
  const standard = Object.hasOwn(firstSoundings[sub], scope) ? scope : null
  if (standard && !last) return firstSoundings[sub][standard].split(' ').map((k) => questions[k])
  // Distribute the six places across books (or chapters within one book), revisiting
  // the most recent chapter without turning the test into six variations of a single model.
  const group = (s) => (pool.at(-1).ch.i === 0 ? s.code : s.ch.i)
  const result = [],
    usage = new Map()
  const count = (k) => usage.get(k) || 0
  const short = pool.flatMap((s) => s.qs).filter((q) => q.type !== 'written' && q.level < 3)
  function cost(q) {
    const s = q.s
    const typePenalty = (result.length % 2 === 0 ? 'pick' : 'number') === q.type ? 0 : 12
    const repeat = last?.keys.includes(q.key) ? 36 : stat(q).attempts ? 8 : 0
    const recent = s.code === pool.at(-1).code && result.length < (schoolFocus(sub, scope) ? 2 : 1) ? 265 : 0
    return (
      500 * count(s.id) +
      135 * count(group(s)) +
      36 * count('ch' + s.code) +
      28 * (q.level === 2) +
      typePenalty +
      repeat -
      examScore(s) / 5 -
      recent
    )
  }
  while (result.length < 6) {
    const q = short
      .filter((q) => !result.includes(q))
      .sort((a, b) => cost(a) - cost(b) || a.key.localeCompare(b.key))[0]
    if (!q) break
    result.push(q)
    for (const key of [q.s.id, group(q.s), 'ch' + q.s.code]) usage.set(key, count(key) + 1)
  }
  return result.sort((a, b) => a.key.localeCompare(b.key))
}
function scopeSelect(sub, scope) {
  const choices = [
    ['first', '必修第一册'],
    ['comp', '全部必修'],
    ['main', '必修与选择性必修'],
  ]
  const selected = oneChapter(scope) ? rangeEnd(sub, scope) : scope
  const option = ([key, label]) =>
    `<option value="${key}"${key === selected ? ' selected' : ''}>${esc(label)}</option>`
  const exact = books[sub]
    .slice(0, -2)
    .map(
      ([book], i) => `<optgroup label="${esc(book)}">
      ${mainChapters(sub)
        .filter((ch) => ch.i === i)
        .map((ch) => option([ch.code, '第 ' + ch.num + ' 章 · ' + ch.title]))
        .join('')}</optgroup>`
    )
    .join('')
  return `<label class="field">学校学到哪里了？<select id="diagScope" data-sub="${sub}">
      <optgroup label="按教材范围">${choices.map(option).join('')}</optgroup>${exact}</select></label>
      <div class="scope-style" id="scopeStyle" hidden role="group" aria-label="选题范围">
       <label><input type="radio" name="scopeMode" value="through" ${!oneChapter(scope) ? 'checked' : ''}>从第一章到这里</label>
       <label><input type="radio" name="scopeMode" value="only" ${oneChapter(scope) ? 'checked' : ''}>只练本章</label>
      </div>`
}
function chosenScope() {
  const selected = $('diagScope').value
  return chapters[selected] && $('scopeStyle').querySelector('input:checked')?.value === 'only'
    ? 'only-' + selected
    : selected
}
function scopeDialog(isTest, sub, draft = {}) {
  const scope = draft[sub] || currentScope(sub)
  const last = db.reports.find((r) => r.mode === 'diagnostic' && r.sub === sub)
  pop(
    isTest ? '入岛诊断' : '调整' + subjects[sub] + '学习路线',
    `${
      isTest
        ? `<div class="diagintro">${pixelArt('compass', 51)}
        <div><b>用 6 道短题找准第一关</b>
        <p>不限时，不熟悉可以跳过。做完会告诉你先补哪一步。</p></div>
       </div>
       <div class="diag-sub">${['P', 'C'].map((k) => btn(pixelArt(k === 'P' ? 'P26' : 'flask', 27) + subjects[k], 'diagSub:' + k, '', `aria-pressed="${sub === k}"`)).join('')}</div>`
        : ''
    }
       ${scopeSelect(sub, scope)}
       ${isTest ? '' : studyOptions(sub)}
       <div id="rangePreview" aria-live="polite"></div>
       ${last && sub === ss() ? `<div class="lastdiag">${btn('上次诊断 · 独立完成 ' + last.keys.filter((k) => last.results[k].ok).length + ' / ' + last.keys.length + icon('right', 15), 'go:result/' + last.date, 'text')}</div>` : ''}
       <div class="actions scope-actions">${
         isTest
           ? action('开始诊断', 'diagnose') + btn('直接选关', 'skipDiag', 'text')
           : action('保存路线', 'saveScope') + btn('按此范围诊断', 'openDiag', 'text')
       }
       </div>`
  )
  $('modal').classList.add('diag', isTest ? 'diagnosis-config' : 'scope-config')
  $('diagScope').scopeDraft = draft
  function update() {
    const chosen = chosenScope()
    draft[sub] = chosen
    const end = chapters[rangeEnd(sub, chosen)],
      exact = schoolFocus(sub, chosen)
    $('scopeStyle').hidden = !exact
    const list = rangeSkills(sub, chosen)
    const n = list.filter(complete).length
    const info = oneChapter(chosen)
      ? '本次只选这一章'
      : exact
        ? '优先练本章，也会复习前面的内容'
        : '从第一章到「' + end.title + '」'
    if (isTest) {
      const qs = diagnosticQuestions(sub, chosen)
      const pick = qs.filter((q) => q.type === 'pick').length
      const label = [pick ? `${pick} 道选择` : '', qs.length > pick ? `${qs.length - pick} 道填空` : '']
        .filter(Boolean)
        .join('，')
      $('rangePreview').innerHTML = `<div class="diagpath">${pixelArt(end.code, 40)}
        <div><b>${esc(exact ? end.title : subjects[sub] + ' · ' + rangeName(sub, chosen))}</b>
        <small>${esc(info)}</small></div></div>
        <div class="diag-count">${icon('sheet', 16)}${label} · 覆盖 ${new Set(qs.map((q) => q.s.id)).size} 个考点</div>`
      return
    }
    const phase = $('studyPhase').value
    const minutes = Number($('studyMinutes').value)
    $('studySummary').textContent = [
      phase === 'school' ? '' : studyPhases[phase][0],
      minutes ? minutes + ' 分钟' : '',
    ]
      .filter(Boolean)
      .join(' · ')
    $('phaseInfo').textContent = studyPhases[phase][1]
    const plan = lessonPlan(sub, chosen, { phase, minutes })
    const session =
      minutes && (unchangedPlan(chosen, phase, minutes) || sessionProgress(newSession(plan, minutes, chosen)))
    const next = session?.next
    const target = next ? plan.find((t) => t.s === next.s) : plan[0]
    const count = `共 ${list.length} 关，已通过 ${n} 关`
    const summary = session ? `本次 ${session.rows.length} 项 · 约 ${session.total} 分钟` : count
    let intro = ''
    if (session && !next) intro = '<p>本次安排已完成。</p>'
    else if (next || target?.tier < 20) {
      const guide = next ? next.title + '，约 ' + next.cost + ' 分钟' : studyOffer(target, minutes)
      const detail = next ? sessionReason(next) : target.detail
      intro = `<div class="scope-start">${pixelArt(target.s.code, 36)}
        <div><b>${esc(target.s.name)}</b><small>${esc(guide)}</small></div></div>
        <p class="range-reason">${esc(detail)}</p>`
    }
    $('rangePreview').innerHTML = intro + `<div class="diag-count">${icon('flag', 16)}${summary}</div>`
  }
  $('diagScope').onchange = update
  $('scopeStyle').onchange = update
  if (!isTest) $('studyPhase').onchange = $('studyMinutes').onchange = update
  update()
}
handlers.diag = () => scopeDialog(true, ss())
handlers.diagSub = (sub) => {
  if (sub !== $('diagScope').dataset.sub) scopeDialog(true, sub, $('diagScope').scopeDraft)
}
handlers.openDiag = () => scopeDialog(true, ss(), { [ss()]: chosenScope() })
handlers.range = () => scopeDialog(false, ss())
handlers.saveScope = () => {
  const scope = chosenScope()
  const phase = $('studyPhase').value
  const minutes = Number($('studyMinutes').value)
  const keep = unchangedPlan(scope, phase, minutes)
  db.scope[ss()] = scope
  if (!keep) assignStudyPlan(phase, minutes)
  courseState.sub = null
  save()
  if (route === 'world') jump('world/' + ss(), true)
  else render(route === 'home')
  toast('学习路线已保存')
}
handlers.skipDiag = () => {
  db.subject = $('diagScope').dataset.sub
  db.scope[ss()] = chosenScope()
  courseState.sub = null
  save()
  jump('course')
}
handlers.diagnose = () => {
  const scope = chosenScope(),
    sub = $('diagScope').dataset.sub
  if (sub !== ss()) {
    db.subject = sub
    save()
    jump('home', true)
  }
  start(diagnosticQuestions(sub, scope), 'diagnostic', modeNames.diagnostic, 0, scope)
}
function hasStudied(sub = ss()) {
  return !!(
    db.scope[sub] ||
    db.last[sub] ||
    Object.keys(db.activity).some((k) => k[0] === sub) ||
    Object.keys(db.originals).some((k) => k[0] === sub) ||
    db.focus[sub] ||
    Object.entries(db.cases).some(([key, r]) => key[0] === sub && r.rounds) ||
    Object.entries(db.guideLog).some(([key, r]) => key[0] === sub && r.tries) ||
    db.history.some(([key]) => key[0] === sub) ||
    Object.keys(db.seen).some((id) => id[0] === sub)
  )
}

function diagnosticBrief(r) {
  const bad = r.keys.filter((k) => !r.results[k].ok)
  const skipped = bad.filter((k) => r.results[k].skip).length
  const remaining = reportGaps(r).map((k) => questions[k])
  const focus = new Set(remaining.map((q) => q.s))
  const plan = lessonPlan(r.sub || ss(), r.scope || currentScope())
  const first =
    plan.find((entry) => focus.has(entry.s) && !entry.finished)?.s || plan.find((entry) => !entry.finished)?.s
  const target = remaining.find((q) => q.s === first)
  const bits = ['pick', 'number']
    .map((type) => {
      const qs = r.keys.filter((k) => questions[k].type === type)
      if (!qs.length) return ''
      const good = qs.filter((k) => r.results[k].ok).length
      return (
        '<div><span>' +
        (type === 'pick' ? '概念判断' : '定量计算') +
        '</span><b>' +
        good +
        ' / ' +
        qs.length +
        '</b><progress aria-label="' +
        (type === 'pick' ? '选择题答对' : '填空题答对') +
        '" value="' +
        good +
        '" max="' +
        qs.length +
        '"></progress></div>'
      )
    })
    .join('')
  const heading = target
    ? '第 ' +
      (r.keys.indexOf(target.key) + 1) +
      ' 题' +
      (r.results[target.key].skip ? '跳过了' : '未答对') +
      ' · 先补「' +
      partName(target) +
      '」'
    : bad.length
      ? '已补完诊断中的难点'
      : '下一关建议'
  const primary = target
    ? repairAction(r, target.key) +
      btn('独立重做', 'reportRetry:' + target.key + ':' + r.date, 'text') +
      btn('探索这一关', 'go:' + tripRoute(first), 'text')
    : first
      ? action(tripLabel(first), 'go:' + tripEntry(first)) +
        btn('看图学这一关', 'go:lesson/' + first.id, 'text')
      : action('去复习', 'go:review')
  return `<section class="placement">
    ${
      first
        ? `<div class="first-stop">${pixelArt(first.code, 44)}
      <div><small>${esc(heading)}</small><h2>${esc(first.name)}</h2>
      <p>${esc(target ? learningHints(target)[0] : first.lead)}</p></div></div>`
        : ''
    }
    <div class="actions">${primary}</div>
    <div class="breakdown">${bits}</div>
    <p class="muted">${skipped ? '跳过 ' + skipped + ' 题。' : ''}${r.scope ? '范围为' + esc(rangeName(r.sub || ss(), r.scope)) + '。' : ''}这组题只用来选起点。</p>
    ${btn('看学习路线' + icon('right', 14), 'go:home', 'text')}
    </section>`
}
;
// route-planner.js
'use strict'
// A later model borrows a method taught earlier. These edges guide an
// introduction within a chapter; they never lock content or cross a boundary.
const lessonBefore = Object.freeze({
  'P01-2': 'P01-1',
  'P02-2': 'P02-1',
  'P02-3': 'P02-1',
  'P03-3': 'P03-1',
  'P04-2': 'P04-1',
  'P04-3': 'P04-1',
  'P04-4': 'P04-2',
  'P05-2': 'P05-1',
  'P05-3': 'P05-2',
  'P06-2': 'P06-1',
  'P07-2': 'P07-1',
  'P08-3': 'P08-2',
  'P08-4': 'P08-2',
  'P09-3': 'P09-2',
  'P10-2': 'P10-1',
  'P10-3': 'P10-1',
  'P11-3': 'P11-2',
  'P12-3': 'P12-2',
  'P14-2': 'P14-1',
  'P14-3': 'P14-2',
  'P15-2': 'P15-1',
  'P16-2': 'P16-1',
  'P16-3': 'P16-1',
  'P18-3': 'P18-2',
  'P19-2': 'P19-1',
  'P19-3': 'P19-1',
  'P20-2': 'P20-1',
  'P21-2': 'P21-1',
  'P22-2': 'P22-1',
  'P24-2': 'P24-1',
  'P25-2': 'P25-1',
  'P27-2': 'P27-1',
  'C01-2': 'C01-1',
  'C01-3': 'C01-2',
  'C02-4': 'C02-3',
  'C02-5': 'C02-3',
  'C03-2': 'C03-1',
  'C04-2': 'C04-1',
  'C04-3': 'C04-2',
  'C05-3': 'C05-2',
  'C07-2': 'C07-1',
  'C07-3': 'C07-2',
  'C09-2': 'C09-1',
  'C09-3': 'C09-1',
  'C10-2': 'C10-1',
  'C10-3': 'C10-2',
  'C10-4': 'C10-2',
  'C11-2': 'C11-1',
  'C11-3': 'C11-2',
  'C11-4': 'C11-3',
  'C11-5': 'C11-1',
  'C12-2': 'C12-1',
  'C12-3': 'C12-1',
  'C12-4': 'C12-1',
  'C13-2': 'C13-1',
  'C14-3': 'C14-1',
  'C15-2': 'C15-1',
  'C15-3': 'C15-2',
  'C15-4': 'C15-2',
  'C15-5': 'C15-1',
  'C16-2': 'C16-1',
  'C17-2': 'C17-1',
  'C17-3': 'C17-1',
  'C18-2': 'C18-1',
  'C18-3': 'C18-2',
  'C18-4': 'C18-2',
  'C18-5': 'C18-4',
  'C20-2': 'C20-1',
})
function diagnosisOpen(s) {
  return s.qs.some((q) => stat(q).mode === 'diagnostic' && (missed(q) || stat(q).help))
}
function visibleExam(it, ids) {
  return it.ids.length > 0 && it.ids.every((id) => ids.has(id))
}
function foundations(s) {
  let parent = bySkill[lessonBefore[s.id]],
    depth = 0,
    first
  while (parent && !basicsReady(parent)) {
    first = parent
    depth++
    parent = bySkill[lessonBefore[parent.id]]
  }
  return { depth, first }
}
function topicEvidence(list, sub = ss(), scope) {
  const ids = new Set(list.map((s) => s.id))
  const checks = new Map()
  if (sub === ss())
    for (const entry of pendingChecks()) {
      if (!entry.s || !ids.has(entry.s.id)) continue
      if (scope && entry.leaf && !scopeContains(entry.leaf.through, sub, scope)) continue
      const old = checks.get(entry.s.id)
      if (!old || old.day < entry.day) checks.set(entry.s.id, entry)
    }
  // A composite question is evidence about the main method only. Do not mark
  // all the secondary tags as failed, or recommend an out-of-scope paper.
  const mistakes = new Map()
  for (const item of originalErrors(sub))
    if (visibleExam(item, ids) && !mistakes.has(item.ids[0])) mistakes.set(item.ids[0], item)
  return { checks, mistakes }
}
function lessonPlan(
  sub = ss(),
  scope = currentScope(sub),
  { phase = goalPhase(sub), minutes = studyBudget(sub) } = {}
) {
  const list = rangeSkills(sub, scope)
  const ids = new Set(list.map((s) => s.id))
  const context = planFactors(sub, ids, phase, minutes)
  const selected = schoolFocus(sub, scope)
  const { checks, mistakes } = topicEvidence(list, sub, scope)
  // Both the classroom and the older exercise runner use this history.
  // A free visit beyond the chosen range must not move the school cursor.
  const recent = db.history.find(
    ([key, , , , mode]) => (mode === 'lesson' || mode === 'mission') && ids.has(questions[key]?.s.id)
  )
  const last = (recent && questions[recent[0]].s) || bySkill[db.last[sub]]
  const lastPassed =
    last &&
    ids.has(last.id) &&
    (complete(last) || (placementReady(last) && tripDone(last, 7) && !exerciseGap(last)))
  const following = lastPassed && ['school', 'preview'].includes(phase) ? list[list.indexOf(last) + 1] : null
  const trail = firstTrail[sub].split(' ')
  const start =
    scope === 'first' &&
    !list.some((s) => s.qs.some((q) => stat(q).attempts)) &&
    !checks.size &&
    !mistakes.size
  const now = today()
  const entries = list.map((s) => {
    const direct = s.code === selected
    const finished = complete(s)
    const { first: related, depth } = foundations(s)
    const needs = !!related && !done(s)
    const transfer = s.transfer && firstSeen(s) + 7 <= now ? s.transfer : null
    const tried = [...s.qs, ...(transfer ? [transfer] : [])].filter((q) => stat(q).attempts)
    const missedHere = tried.filter((q) => !won(q) && missed(q) && stat(q).mode !== 'diagnostic')
    const recall = tried.filter((q) => !won(q) && stat(q).help)
    const diagnosis = diagnosisOpen(s)
    const group = checks.get(s.id)
    const test = mistakes.get(s.id)
    const dueCount = tried.filter(due).length
    const activity = tried.some((q) => stat(q).mode !== 'diagnostic')
    const when = Math.max(-1, ...tried.map((q) => stat(q).day))
    const rank = topicStats[s.id]
    const model = (tier, badge, detail, extra = {}) => ({
      s,
      tier,
      badge,
      detail,
      direct,
      finished,
      diagnosis,
      group,
      test,
      rank,
      when,
      dueCount,
      needs: needs ? related : null,
      steps: needs ? depth : 0,
      ...extra,
    })
    if (missedHere.length) {
      const target = missedHere
        .slice()
        .sort((a, b) => Number(due(b)) - Number(due(a)) || a.level - b.level)[0]
      const note = stat(target).error
      const count = missedHere.length
      return model(
        due(target) ? 0 : 1,
        due(target) ? '错题已到期' : '订正错题',
        `本关还有 ${count} 道错题。${note ? '你上次标记了「' + note + '」。' : ''}先试着独立重做第 ${target.level + 1} 题。`,
        { target }
      )
    }
    if (recall.length)
      return model(
        2,
        '试着不用提示',
        `第 ${recall[0].level + 1} 题上次用过提示。合上解析，自己从题目条件推到第一步。`,
        { target: recall[0] }
      )
    if (diagnosis) {
      const target = s.qs.find((q) => stat(q).mode === 'diagnostic' && !won(q))
      return model(
        3,
        '诊断建议补练',
        `入岛诊断中，你${stat(target).obstacle?.skip ? '跳过了' : '没有答对'}「${partName(target)}」。${learningHints(target)[0]}`,
        { target }
      )
    }
    if (group)
      return model(4, '再辨易错条件', `你在「${group.kind}」中有一个判断需要复核。先找出结论成立的条件。`)
    if (test)
      return model(
        4,
        '从真题补基础',
        `你做错的${examLabel(test)}主要考查这一模型。学完后回到原题，检验能否独立作答。`
      )
    if (transfer && due(transfer) && !stat(transfer).attempts)
      return model(5, '隔周迁移', '距初练已满一周，换个情境检验你能否自己选出方法。', {
        target: transfer,
        transfer: true,
      })
    if (db.seen[s.id] === 1)
      return model(5, '再想一次原理', '你上次选择了再回忆。先试着说出公式的适用条件，再看例题。', {
        recall: true,
      })
    if (dueCount) {
      const target = tried.filter(due).sort((a, b) => stat(a).due - stat(b).due || a.level - b.level)[0]
      return model(
        6,
        '间隔复习',
        `上次答对的第 ${target.level + 1} 题到了复习日。先不看原解，重新写出第一步。`,
        { target, review: true }
      )
    }
    if (finished)
      return mastered(s)
        ? model(21, '迁移题已通过', '隔周换一个情境，你仍能独立解答。')
        : model(20, '本关已通过', '四道分阶题已独立答对，可以按日程巩固。')
    if (placementReady(s) && tripDone(s, 7) && !exerciseGap(s))
      return model(19, '选练', '两题验证和真题变式都已通过。剩余分阶题可以按需练习。', { optional: true })
    if (activity && s === last && (!selected || direct))
      return model(
        6,
        '继续本关',
        `已独立完成 ${done(s)} 道。接下来试一试第 ${s.qs.findIndex((q) => !won(q)) + 1} 题。`
      )
    if (following === s && !needs && (!selected || direct))
      return model(
        direct ? 7 : 11,
        last.ch === s.ch ? '本章下一课' : '下一章',
        `接着「${last.name}」往下学。`
      )
    if (direct) {
      if (needs)
        return model(9, '本章进阶', `这一关会用到「${related.name}」的知识。可以先做那一关的基础题。`)
      if (activity) return model(7, '继续本章', `这一关已独立完成 ${done(s)} 道。可以接着练余下的题。`)
      return model(
        8,
        '跟上课堂进度',
        `你选了「${s.ch.title}」。${rank?.hits ? '在本章可以先学的内容中，优先安排高考常考的解法。' : '先用基础题理解这一章的概念。'}`
      )
    }
    if (activity) return model(10, '继续练习', `本关已独立完成 ${done(s)} 道。先做没通过的题，检查解题步骤。`)
    if (start && trail.includes(s.id))
      return model(11, '入门路线', '先练基础判断和读图，再逐步过渡到计算题。', { order: trail.indexOf(s.id) })
    if (!needs && last?.ch === s.ch && ids.has(last.id) && s !== last)
      return model(12, '同章巩固', `你刚练过同一章的「${last.name}」。换一个问题试试。`)
    if (needs) return model(14, '进阶应用', `先看「${related.name}」会更容易理解这一关。`)
    return model(
      13,
      s.priority === 1 ? '高考常考' : '打好基础',
      rank?.hits
        ? '在可选的基础关中，综合参考近五年样本卷的出现次数、分值和题目难度。'
        : '从本章的概念和基本方法开始。'
    )
  })
  for (const row of entries) personalizePlan(row, context)
  entries.sort(
    (a, b) =>
      a.tier - b.tier ||
      Number(b.direct) - Number(a.direct) ||
      (a.order ?? 0) - (b.order ?? 0) ||
      b.dueCount - a.dueCount ||
      a.steps - b.steps ||
      b.gain - a.gain ||
      b.when - a.when ||
      byFocus(a.s, b.s) ||
      a.s.id.localeCompare(b.s.id)
  )
  // Keep space for a new class beside older errors so a change of progress
  // has an immediate visible effect even with a long correction list.
  if (selected) {
    const idx = entries.findIndex((e) => e.direct && !e.finished)
    if (idx > 1) entries.splice(1, 0, ...entries.splice(idx, 1))
  }
  return entries
}
function recommended() {
  return lessonPlan().map((row) => row.s)
}
function routePreview(plan = lessonPlan()) {
  const remaining = plan.filter((row) => row.tier < 20)
  return (remaining.length ? remaining : plan).slice(0, 4).map((row) => row.s)
}
function whyLesson(id) {
  const tip = lessonPlan().find((row) => row.s.id === id)
  if (!tip) return
  const { rank, s } = tip
  const sample = rank?.hits
    ? `
     <div class="model-stat">
       <b>${rank.hits} / ${rank.total} 份</b>
       <span>近五年样本卷涉及本考点，主考点平均每卷 ${rank.average.toFixed(1)} 分</span>
       <progress value="${rank.hits}" max="${rank.total}" aria-label="出现此考点的样本卷比例"></progress>
     </div>
     <details class="route-notes">
       <summary>考频怎样影响顺序？${icon('down', 15)}</summary>
       <p>先看你选的章节、最近的错题和用过的提示。学习情况相近时，再比较真题数据。综合题只把分值计入主考点，其他相关考点只计出现次数。</p>
       <p>样本中出现的比例占 50 分，每卷平均分值占 35 分（平均 8 分及以上得满分），容易上手的程度占 15 分。这个指标只用于安排练习顺序。</p>
       ${btn('查看对应试卷' + icon('right', 15), 'go:exams/' + ss() + '/' + s.id, 'text')}
     </details>`
    : ''
  pop(
    '为什么推荐这一关',
    `<div class="plan-why">
     <div class="why-heading">${pixelArt(s.code, 41)}<div><small>${esc(tip.badge)} · ${done(s)} / 4 已通过</small><h3>${esc(s.name)}</h3></div></div>
     <p>${esc(tip.detail)}</p>
     <small>${esc(studyOffer(tip))}。时间按题型和最近的独立作答估算，可随时保存进度。</small>
     ${tip.needs ? btn(icon('book', 16) + '先看「' + esc(tip.needs.name) + '」', 'go:lesson/' + tip.needs.id, 'text') : ''}
     ${abilityButton(s)}${sample}
     <div class="why-range">
       <small>学习范围</small>
       ${btn(esc(rangeName(ss(), currentScope())) + icon('down', 15), 'range', 'text')}
     </div>
     <div class="actions">${action(nextStudy(tip).label, nextStudy(tip).act)}${nextStudy(tip).act === 'go:lesson/' + s.id ? '' : btn('看讲解', 'go:lesson/' + s.id, 'btn')}</div>
     </div>`
  )
}
handlers.routeWhy = whyLesson
// A route chooser, available without a forced walkthrough or additional storage.
handlers.tour = () => {
  const sub = ss(),
    studied = hasStudied(),
    remaining = correctionCount(),
    target = lessonPlan()[0]
  const paths = [
    ['map', '跟着学校学新课', '选教材和章节。只复习这一章时，勾选“只练本章”。', 'range'],
    [
      'compass',
      studied ? '检查还有哪一步没懂' : '不知道从哪一关开始',
      '做 6 道诊断题。没学过的可以跳过，结果不换算成考试分数。',
      'diag',
    ],
    [
      'pencil',
      studied ? '想用几分钟巩固' : '想先学一个例题',
      studied
        ? '今日短练可以选 3、6 或 10 题，优先复习到期内容。'
        : '从「' + target.s.name + '」开始。先读讲解，看一道例题，再试着自己做。',
      studied ? 'go:log/' + sub + '/daily' : 'go:lesson/' + target.s.id,
    ],
    ['calendar', '周测前做一组题', '按已学范围组卷。可以逐题核对，也可以整卷做完再看解析。', 'config:stage'],
    remaining
      ? [
          'idea',
          '弄懂上次的错题',
          '还有 ' + remaining + ' 项待订正。先找出看漏的条件，再独立重做。',
          'corrections',
        ]
      : [
          'book',
          '想查一个知识点',
          '到知识手册搜关键词，读完讲解后合上页面试答一道题。',
          'go:handbook/' + sub,
        ],
  ]
  pop(
    '今天想学什么？',
    `<div class="guide-start">
       <div class="guide-range">${waymark('home', 23)}
       <span>${subjects[sub]} · ${esc(rangeName(sub, currentScope()))}</span></div>
       ${paths.map(([sprite, title, desc, act]) => btn(`${pixelArt(sprite, 36)}<span><b>${esc(title)}</b><small>${esc(desc)}</small></span>${icon('right', 16)}`, act, 'guide-choice')).join('')}
       <details class="trip-tour">
        <summary>${icon('map', 17)}探索、专注、冲刺怎么选？${icon('down', 15)}</summary>
        ${Object.entries(tripModes)
          .map(([k, [name, desc, svg]]) => `<p><b>${icon(svg, 16)} ${name}</b>　${desc}</p>`)
          .join('')}
        <p>从课程就能直接看讲解。想动手探索，在学习台下方进入海岛。三种模式共用进度，练习中可以在右上角切换。</p>
        <div class="actions">${action('进入海岛', 'go:world/' + sub)}${btn('重看序章', 'go:arrival', 'text')}</div></details>
       <p>进度按学科保存在这个浏览器。换设备前，请先到学习设置导出进度。</p>
       </div>`
  )
}
;
// exam-matching.js
'use strict'
// The paper ledger stays in publication order for archival views. A teaching
// recommendation is a separate view, rebuilt from current evidence each time.
function examMatches(s, { items, scope, strict = false, playable = false, limit } = {}) {
  if (typeof s === 'string') s = bySkill[s]
  if (!s || s.custom || bySkill[s.id] !== s) return []
  const links = examLinks[s.id] || {}
  const pool =
    items ??
    (playable
      ? Object.values(links).map((x) => x.item)
      : [...topicStats[s.id].items, ...fieldExamples.filter((it) => it.ids.includes(s.id))])
  const allowed = scope instanceof Set ? scope : scopeTopics(s.sub, scope ?? currentScope(s.sub))
  const pair = comparisons[s.id]
  const voyage = db.voyages?.[s.id]
  const previous = voyage?.paper
  const last = links[previous?.key]
  // Orders and progress belong to a particular pair of questions, including
  // after a manual switch. Historical stars don't erase a recent mistake.
  const attempts = (key) => [voyage?.tasks?.['7.0@' + key], voyage?.tasks?.['7.1@' + key]]
  const passed = !!(
    last &&
    previous.drill &&
    previous.variant &&
    !attempts(previous.key).some((row) => row?.weak)
  )
  const now = today()

  // A correct answer after a hint, seeing a solution, and oral recall are
  // deliberately weaker evidence than making the decision independently.
  const basics = basicsReady
  const gap = (q) => !won(q) && (missed(q) || stat(q).help || stat(q).obstacle?.skip)
  const struggling = (skill) => skill.qs.slice(0, 2).some(gap)
  const unresolved = db.probes[s.id]?.weak || db.pairs[s.id]?.weak
  const advancedGap = s.qs.slice(2).some(gap) || (s.transfer && gap(s.transfer))
  const solved = topicStats[s.id].items.some(
    (item) =>
      item.ids[0] === s.id &&
      !pastChoices.has(item.key) &&
      db.originals[item.key]?.correct &&
      visibleExam(item, allowed)
  )
  const independent = done(s)
  let target = 1
  let evidence = '从一个关键判断开始，先练会自己找条件。'
  if (struggling(s)) {
    evidence = '前两道基础题还有一步没能独立完成，先换个情境练这一步。'
  } else if (unresolved) {
    evidence = '上次辨析还有错项，先重新判断适用条件。'
  } else if (advancedGap) {
    target = basics(s) ? 2 : 1
    evidence = '进阶练习还有一步需要订正，先把关键条件理清。'
  } else if (complete(s)) {
    target = 3
    evidence = mastered(s)
      ? '隔周换题也能独立答对，试试在陌生情境中自己选方法。'
      : '四道分阶题都已独立答对，这次把几个条件连起来用。'
  } else if (basics(s)) {
    target = 2
    evidence = placementReady(s)
      ? '基础判断和变式已独立通过，这次用真题检验能否自己认出模型。'
      : '前两道分阶题已独立答对，这次再多走一步。'
  } else if (playable && tripMode() === 'sprint' && sprintReady(s)) {
    target = 2
    evidence = '已独立完成深入题，换一个情境试试。未作答的基础题仍保留。'
  } else if (solved) {
    target = 2
    evidence = '你已答对同一主考点的原卷题，换一份材料检验方法。'
  } else if (independent) {
    evidence = '已独立答对本关 ' + independent + ' 道分阶题，先补齐基础判断。'
  }
  const repairing = struggling(s) || unresolved || advancedGap
  if (passed && !repairing && last.level >= target) {
    target = Math.min(3, last.level + 1)
    evidence = '上次两问都已独立完成，换份材料再验证一次。'
  }

  const results = []
  const seen = new Set()
  for (const item of pool) {
    if (!item?.ids?.includes(s.id) || seen.has(item.key)) continue
    seen.add(item.key)
    const link = links[item.key]
    if (playable && !link) continue
    const outside = item.ids.filter((id) => !allowed.has(id)).map((id) => bySkill[id])
    if (strict && outside.length) continue

    // For a complete paper all co-tags count. The isolated task may require
    // fewer skills. Never infer failure on every tag of a composite question.
    const primary = item.ids[0] === s.id
    const paired = pair?.tasks.find((task) => task.item === item)
    const goal =
      link?.goal ||
      (paired ? '从「' + paired.caption + '」中辨认本关条件' : '判断题中哪些条件适合用「' + s.name + '」')
    const role = primary ? '主考点' : '关联考点'
    const before = link?.prerequisites ?? [bySkill[lessonBefore[s.id]]].filter(Boolean)
    const prerequisites = playable
      ? before
      : [...new Set([...before, ...item.ids.filter((id) => id !== s.id).map((id) => bySkill[id])])]
    const needs = prerequisites.filter((skill) => !basics(skill))
    const blocked = needs.some(struggling)
    const level = playable ? link.level : item.level
    // A multi-part question sometimes contains a self-contained early step.
    // Respect the boundary of the actual exercise first. An intact paper
    // within that boundary is still preferred to an extract at the same level.
    const later = before.find((skill) => !allowed.has(skill.id) && skill.code > s.code)
    if (strict && playable && before.some((skill) => !allowed.has(skill.id))) continue
    const beyond = playable ? !allowed.has(s.id) || !!later : outside.length > 0

    const record = pastChoices.has(item.key) ? null : db.originals[item.key]
    const error = primary && record?.correct === false
    const due = primary && record?.due <= now
    const repeat = playable && previous?.key === item.key
    const rows = playable ? attempts(item.key) : []
    const recentError = rows.some((row) => row?.weak)
    const passedHere = repeat ? passed : playable && !recentError && rows.every((row) => row?.solo)
    const active = repeat && !passed
    const review = (error || recentError) && !passedHere && level <= target && !blocked
    const familiar = !!record?.correct || db.examStudy[item.key] === 2
    // Prefer a precise, scoped objective and a manageable step before
    // optimizing variety. Difficult past mistakes can wait for prerequisites.
    const priority = [
      Number(!active),
      Number(beyond),
      Number(!review),
      Number(!primary && !link),
      Number(blocked && level > 1),
      Number(!repairing && passedHere),
      Math.abs(level - target),
      Number(level > target),
      Number(outside.length > 0),
      Number(familiar && !due),
      link ? 0 : paired ? 1 : 2,
      link ? Math.abs(link.level - target) : 0,
      Number(!primary),
      Number(!!item.p.extra),
      Number(!due && db.examStudy[item.key] !== 1),
      needs.length,
      outside.length,
      item.ids.length,
    ]

    let reason = evidence
    if (recentError && (review || active)) {
      reason = rows[0]?.weak
        ? '上次第一问还需要帮助，先把选用方法的条件找全。'
        : '上次换了条件后还没能独立完成，重点比较两问的差别。'
    } else if (active && previous.started !== false) {
      reason = '上次这两问还没有全部独立答对，先接着练。'
    } else if (review) {
      reason = '原卷作答中这道题还待订正，先重做它最关键的一步。'
    }
    if (!playable && level > target) reason += '整题难度较高，先读与本关有关的条件。'
    if (!primary)
      reason += '原题主考「' + bySkill[item.ids[0]].name + '」，本关关注其中的「' + s.name + '」。'
    if (needs.length) {
      const need = needs.find(struggling) || needs[0]
      reason += blocked
        ? '「' + need.name + '」还有基础题待订正。'
        : '不熟悉「' + need.name + '」时可以先复习。'
    }
    if (playable && later) reason += '这两问还会用到所选范围以后的「' + later.name + '」。'
    if (outside.length) {
      reason += playable ? '整题超出在学范围，这里只练独立改编的两问。' : '整题超出在学范围，仅供研读。'
    }
    results.push({
      item,
      primary,
      role,
      goal,
      target,
      level,
      ready: !needs.length && !beyond,
      prerequisites,
      needs,
      outside,
      reason,
      drill: link?.drill || null,
      variant: link?.variant || null,
      priority,
    })
  }

  // Same result if the caller reverses the input list or hands us the
  // year-sorted archive. Region and number are stable content identifiers.
  results.sort((a, b) => {
    for (let i = 0; i < a.priority.length; i++) {
      const delta = a.priority[i] - b.priority[i]
      if (delta) return delta
    }
    return (
      a.item.p.region.localeCompare(b.item.p.region, 'zh') ||
      a.item.num - b.item.num ||
      a.item.key.localeCompare(b.item.key)
    )
  })
  return results.slice(0, limit == null ? results.length : Math.max(0, limit))
}
;
// island-map.js
'use strict'
// A book is an archipelago. Keep names and controls in the DOM, the land and water on the integer grid.
const seascapes = [
  // Open water, shallow water, shore, meadow, light, shade, dark trees, pale trees.
  ['#acdeda', '#86ccc5', '#f4db98', '#8dbc68', '#c9db79', '#5e955b', '#26655a', '#499567'],
  ['#a2d7e3', '#83ccd3', '#f7d9a0', '#cb9c5c', '#e9cb74', '#ae7950', '#86543f', '#c6733d'],
  ['#b3d8df', '#94c7d4', '#e6f3ea', '#8dbab4', '#e5f1e8', '#739e9a', '#305c64', '#5a938c'],
  ['#b3e1d4', '#90caba', '#f4d9a6', '#a9bb60', '#e7da7d', '#89974e', '#496d58', '#7e9a59'],
  ['#afcfdc', '#93bfd4', '#f3d1a5', '#b298b0', '#e4b7b3', '#977d9a', '#574867', '#927290'],
  ['#bedde6', '#9bced5', '#f1dfa6', '#86ba7e', '#bddc90', '#549271', '#246658', '#469d76'],
  ['#a6d2d1', '#8cc8c1', '#eedaa3', '#c2ae75', '#e8d18b', '#977b55', '#43695f', '#769764'],
  ['#a3d2dd', '#92c9cb', '#ffda91', '#83b283', '#c1cf72', '#618563', '#345260', '#698679'],
]
const chartRoutes = (() => {
  const maps = new Map()
  function positions(width, n) {
    const columns = width >= n * 135 || n === 1 ? n : width >= 445 || (n === 5 && width >= 310) ? 3 : 2
    const rows = Math.ceil(n / columns)
    const tall = rows === 1 && n >= 3
    const height = rows === 1 ? (tall ? 218 : 170) : rows * 139 + 12
    const points = Array.from({ length: n }, (_, i) => {
      const row = Math.floor(i / columns)
      const count = Math.min(columns, n - row * columns)
      const column = row % 2 === 0 ? i % columns : count - 1 - (i % columns)
      // Odd last rows are centred on the return leg of the trail.
      const x = (width * (column + 0.5)) / count
      const y = rows === 1 ? (tall ? (i % 2 ? 65 : 125) : 66) : 63 + 139 * row + (column % 2 ? 8 : -3)
      return [Math.round(x / 2), Math.round(y / 2)]
    })
    return { points, height, cell: Math.floor(width / columns) }
  }
  function trace(a, b, f) {
    const [x1, y1] = a,
      [x2, y2] = b
    const lift = y1 === y2 ? -4 : y1 < y2 ? -3 : 4
    return [
      Math.round(x1 + (x2 - x1) * f + Math.sin(f * 3.14) * 4),
      Math.round(y1 + (y2 - y1) * f + Math.sin(f * 6.28) * lift),
    ]
  }
  function landscape(ctx, w, h, points, colors, seed, cell) {
    let n = seed * 1293 + 7001
    const random = (m) => Math.floor(((n = (1664525 * n + 1013904223) >>> 0) / 4294967296) * m)
    const [sea, shoal, sand, grass, sun, grove, bark, leaf] = colors
    function px(x, y, width, height, c) {
      ctx.fillStyle = c
      ctx.fillRect(Math.round(x), Math.round(y), Math.round(width), Math.round(height))
    }
    function oval(x, y, rx, ry, c) {
      for (let j = -ry; j <= ry; j++) {
        const size = Math.round(rx * Math.sqrt(1 - (j / (ry + 0.3)) ** 2))
        px(x - size, y + j, size * 2 + 1, 1, c)
      }
    }
    function pine(x, y, z) {
      px(x - 1, y - 6, 2, 6, '#6d503e')
      for (let k = 0; k < 3; k++) {
        const top = y - z + k * 3
        for (let j = 0; j < z / 2; j++) {
          const a = Math.floor(j * 0.48 + k * 0.38)
          px(x - a, top + j, a * 2 + 1, 1, bark)
          if (j < z / 2 - 1) px(x - a, top + j, a + ((j + k) % 2), 1, leaf)
          if (j < 2) px(x - a, top + j, a + 1, 1, seed === 2 ? '#fdf8ef' : sun)
        }
      }
    }
    function stone(x, y, z) {
      px(x - z, y - 1, z * 2 + 1, 2, '#416e73')
      px(x - z + 1, y - z, z * 2 - 1, z, '#638788')
      px(x, y - z + 1, z, z - 1, '#43646e')
      px(x - z + 1, y - z, z, 1, '#e1ddba')
    }
    function beach(x, y, rx, ry, variant) {
      const contour = (dy, a, b, c, lift = 0) => {
        for (let j = -b; j <= b; j++) {
          const delta = (j + variant * 6) * 0.51
          const m = Math.sqrt(1 - (j / (b + 0.25)) ** 2)
          const left = Math.round((a + 2 * Math.sin(delta) + Math.cos(1.7 * delta)) * m)
          const right = Math.round((a + 1.8 * Math.cos(delta) + Math.sin(2.2 * delta)) * m)
          px(x - left, y + dy + j, left + right + 1, lift + 1, c)
        }
      }
      contour(5, rx + 6, ry + 4, shoal)
      contour(4, rx + 4, ry + 3, '#d8f4dd')
      contour(4, rx + 3, ry + 2, '#f8f7df')
      contour(4, rx + 2, ry + 1, '#c2a171')
      contour(2, rx + 2, ry + 2, sand)
      contour(0, rx, ry, '#806848', 3)
      contour(0, rx, ry, '#ad8851', 1)
      contour(-1, rx, ry, '#5e854c', 1)
      contour(-2, rx, ry, grass)
      for (let j = 0; j < rx; j++) {
        const a = random(rx * 2) - rx,
          b = random(ry * 2) - ry
        if ((a * a) / (rx * rx) + (b * b) / (ry * ry) > 0.82) continue
        px(x + a, y + b - 2, random(4) + 1, 1, j % 3 ? sun : grove)
      }
      for (let k = 0; k < 3; k++) {
        const side = (k + variant) % 2 ? 1 : -1
        const xx = x + side * (rx - 6 - random(4)),
          yy = y - random(6) - 2
        if (rx >= 17) pine(xx, yy, 10 + random(7))
        else stone(xx, yy, 2 + random(2))
      }
      if (rx >= 18) {
        for (const side of [-1, 1]) {
          const xx = x + side * (rx - 4)
          stone(xx, y + 3, 2 + random(2))
          px(xx - 3, y + 4, 2, 1, '#fff8d6')
          px(xx - 4, y + 3, 1, 1, '#eb714e')
        }
      }
    }
    px(0, 0, w, h, sea)
    for (let i = 0; i < (w * h) / 87; i++) {
      const x = random(w),
        y = random(h)
      px(x, y, random(3) + 2, 1, ['#ffffff59', shoal, '#ffffff63', '#ffffff35'][random(4)])
      if (i % 4 === 1) px(x - 3, y + 1, 2, 1, '#ffffff63')
    }
    // The corners hint at a larger world.
    for (const [x, y] of [
      [-4, 0],
      [w + 1, h + 1],
      [Math.round(w * 0.6), -12],
    ])
      beach(x, y, 14, 8, seed)
    if (h < 130)
      for (const [x, y] of [
        [Math.round(w * 0.31), h - 3],
        [w - 13, 12],
        [15, h - 13],
      ]) {
        oval(x, y, 8, 2, shoal)
        stone(x, y, 3)
        stone(x + 4, y + 1, 2)
      }
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1],
        b = points[i]
      const dist = Math.hypot(a[0] - b[0], a[1] - b[1])
      for (let j = 2; j < dist; j += 5) {
        const [x, y] = trace(a, b, j / dist)
        px(x - 1, y + 4, 3, 2, '#438f8b')
        px(x - 1, y + 3, 3, 2, '#fff9cc')
      }
    }
    const radius = Math.min(26, Math.floor(cell / 6))
    points.forEach(([x, y], i) => {
      beach(x, y, radius, 10 + (i % 3), i + seed)
      oval(x, y - 1, 10, 4, grove)
      oval(x, y - 2, 10, 4, sand)
    })
    return Array.from({ length: Math.round((w * h) / 1840) }, () => [
      random(w),
      random(h),
      random(80),
    ]).filter(([x, y]) => points.every(([u, v]) => Math.abs(x - u) > 32 || Math.abs(y - v) > 26))
  }
  function draw(el, initial = false) {
    const st = maps.get(el)
    if (!st || el.clientWidth <= 0) return
    const width = el.clientWidth
    if (!initial && width === st.width) return
    st.width = width
    const { points, height, cell } = positions(width, st.nodes.length)
    el.style.height = height + 'px'
    el.style.setProperty('--dockwidth', Math.min(cell - 8, 180) + 'px')
    st.buttons.forEach((b, i) => {
      b.style.left = points[i][0] * 2 + 'px'
      b.style.top = points[i][1] * 2 + 'px'
    })
    const layer = document.createElement('canvas')
    const ctx = st.canvas.getContext('2d')
    const w = (layer.width = st.canvas.width = Math.ceil(width / 2))
    const h = (layer.height = st.canvas.height = Math.ceil(height / 2))
    const { palette, markers } = districtAtlas.scenery(seascapes[st.theme % seascapes.length], st.nodes, cell)
    const sparkles = landscape(layer.getContext('2d'), w, h, points, palette, st.theme, cell)
    const player = dockArt.mini(tripLook(), 14)
    ctx.imageSmoothingEnabled = false
    st.drawFrame = (t) => {
      st.time = t
      ctx.drawImage(layer, 0, 0)
      ctx.fillStyle = '#fffee3'
      for (const [x, y, k] of sparkles) {
        const d = (k + t) % 75
        if (d < 23) ctx.fillRect(x + Math.floor(d / 7), y, 1 + Math.round(3 * Math.sin(d / 7)), 1)
        if (d === 11 || d === 12) ctx.fillRect(x + 3, y - 1, 1, 3)
      }
      // A small explorer stands on the selected island. Position always follows keyboard or tap.
      const [x, y] = points[st.selected]
      const offset = x < 32 ? 11 : -28
      const landmark = markers[st.selected]
      if (landmark) {
        const left = offset < 0 ? x + 13 : x - 13 - landmark.width
        ctx.drawImage(landmark, left, y - landmark.height + 7)
      }
      ctx.drawImage(player, x + offset, y - 17)
    }
    islandMotion.register(st.canvas, st.drawFrame)
  }
  const observer =
    'ResizeObserver' in window
      ? new ResizeObserver((entries) => {
          for (const e of entries) draw(e.target)
        })
      : null
  function drop(el) {
    if (!maps.has(el)) return
    islandMotion.drop(maps.get(el).canvas)
    observer?.unobserve(el)
    maps.delete(el)
  }
  function clear() {
    for (const el of maps.keys()) drop(el)
  }
  function select(el, index) {
    const st = maps.get(el)
    if (!st || !st.nodes[index]) return
    st.selected = index
    st.buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === index)))
    st.drawFrame?.(st.time || 0)
  }
  function mount(el, nodes, selected, theme, callback) {
    if (!nodes.length || !el) return
    drop(el)
    el.innerHTML =
      '<canvas aria-hidden="true"></canvas>' +
      nodes
        .map(({ code, name, done }, i) => {
          const district = districtOf(code)
          const place = district ? '，' + district.name : ''
          const label = esc(i + 1 + '. ' + name + (done ? '，已过关' : '') + place)
          const tick = done ? '<i>' + icon('check', 12) + '</i>' : ''
          return `<button type="button" class="dock${done ? ' settled' : ''}"
            aria-pressed="${selected === i}" aria-label="${label}" title="${esc(name + place)}">
            <span class="dock-sprite">${pixelArt(code, 40)}${tick}</span>
            <span class="dock-label">${esc(name)}</span></button>`
        })
        .join('')
    const buttons = Array.from(el.querySelectorAll('.dock'))
    const canvas = el.querySelector('canvas')
    buttons.forEach((button, i) => {
      button.onclick = () => {
        if (!el.isConnected) return
        select(el, i)
        callback(i)
        const info = el.nextElementSibling
        if (info && innerWidth <= 730) {
          const shift = info.getBoundingClientRect().top + 178 - innerHeight
          if (shift > 0)
            window.scrollBy(0, Math.min(shift, Math.max(0, button.getBoundingClientRect().top - 12)))
        }
      }
      button.onkeydown = (e) => {
        if (!['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp'].includes(e.key)) return
        e.preventDefault()
        const other =
          (i + (['ArrowLeft', 'ArrowUp'].includes(e.key) ? -1 : 1) + buttons.length) % buttons.length
        buttons[other].focus({ preventScroll: true })
        buttons[other].click()
      }
    })
    maps.set(el, { canvas, buttons, nodes, selected, theme })
    draw(el, true)
    observer?.observe(el)
  }
  function repaint() {
    for (const el of maps.keys()) draw(el, true)
  }
  return { mount, select, clear, repaint }
})()
;
// activity.js
'use strict'
// The rolling register holds only aggregate counts. Primary exercises already
// have a dated log, so they are read directly and never mirrored here.
const activityTypes = {
  exercise: ['分阶与组卷', '独立答对', 'pencil'],
  decision: ['思路与判断', '答对', 'idea'],
  hands: ['动手建模', '通过', 'compass'],
  mission: ['探索任务', '独立完成', 'compass'],
  sheet: ['原卷选择题', '完全答对', 'pencil'],
  guide: ['手册自测', '答对', 'book'],
  probe: ['条件判断与灯塔', '答对', 'beacon'],
  pair: ['真题对读', '答对', 'chart'],
  scenario: ['跨章综合小问', '独立满分', 'map'],
  check: ['错题辨析', '答对', 'idea'],
  lab: ['实验追问', '答对', 'flask'],
  recall: ['口述回忆', '自评想起', 'compass'],
}
function validActivity(records) {
  if (records === undefined) return true
  if (!records || typeof records !== 'object' || Array.isArray(records)) return false
  return Object.entries(records).every(([id, row]) => {
    const match = /^([PC])(\d{1,7})-([a-z]+)$/.exec(id)
    return (
      match &&
      match[3] !== 'exercise' &&
      Object.hasOwn(activityTypes, match[3]) &&
      Array.isArray(row) &&
      row.length === 2 &&
      row.every((v) => Number.isSafeInteger(v) && v >= 0) &&
      row[0] > 0 &&
      row[0] <= 1e7 &&
      row[0] >= row[1]
    )
  })
}
function legacyDay(type, sub, day, records = db) {
  let total = 0,
    ok = 0
  // Older versions have no attempt log for these activities. Use the known
  // retained submissions and the last recorded choice where available.
  if (type === 'sheet') {
    for (const r of Object.values(records.sheetLog))
      if (r.day === day && r.sub === sub) {
        total += r.keys.length
        ok += countSheet(r).right
      }
  } else if (type === 'guide') {
    for (const [id, r] of Object.entries(records.guideLog))
      if (id[0] === sub && r.day === day && r.tries && handbook[id]) {
        total++
        ok += Number(handbook[id].task.key === r.pick)
      }
  }
  return [total, ok]
}
function logStudy(kind, correct, count = 1, sub = ss()) {
  const day = today(),
    id = sub + day + '-' + kind
  const entry = db.activity[id]
  if (!entry) {
    for (const key of Object.keys(db.activity))
      if (+key.slice(1, key.indexOf('-')) < day - 34) delete db.activity[key]
  }
  const [n, hits] = entry || legacyDay(kind, sub, day)
  db.activity[id] = [n + count, hits + Number(correct)]
}
function activitySummary(sub = ss(), days = 7) {
  const now = today()
  const rows = Array.from({ length: days }, (_, i) => ({
    day: now - days + 1 + i,
    total: 0,
    voice: 0,
    kinds: {},
  }))
  const at = (day) => rows[day - now + days - 1]
  function add(day, kind, n, good) {
    const row = at(day)
    if (!row || !n) return
    const v = (row.kinds[kind] ??= [0, 0])
    v[0] += n
    v[1] += good
    if (kind === 'recall') row.voice += n
    else row.total += n
  }
  for (const [key, day, independent] of db.history)
    if (key[0] === sub) add(day, 'exercise', 1, +!!independent)
  for (const [id, [n, ok]] of Object.entries(db.activity)) {
    if (id[0] !== sub) continue
    const [d, type] = id.slice(1).split('-')
    add(+d, type, n, ok)
  }
  for (const r of Object.values(db.sheetLog))
    if (r.sub === sub && !db.activity[sub + r.day + '-sheet'] && at(r.day))
      add(r.day, 'sheet', r.keys.length, countSheet(r).right)
  for (const [id, r] of Object.entries(db.guideLog))
    if (id[0] === sub && r.tries && handbook[id] && at(r.day) && !db.activity[sub + r.day + '-guide'])
      add(r.day, 'guide', 1, Number(handbook[id].task.key === r.pick))
  return rows
}
function correctionGroups() {
  const other = pendingChecks()
  return [
    ['pencil', '分阶与组卷', subQuestions().filter(missed).length, 'go:errors/open/' + ss()],
    ['idea', '易混判断', other.length, 'go:errors/checks/' + ss()],
    ['chart', '原卷选择题', originalErrors().length, sheetAct('errors')],
  ].filter((row) => row[2])
}
function correctionCount(list = correctionGroups()) {
  return list.reduce((n, row) => n + row[2], 0)
}
function activeStudy() {
  const sub = ss(),
    run = currentRun(),
    trip = db.treks[sub],
    r = db.recitals[sub],
    tasks = []
  const topics = scopeTopics(sub)
  const offer = (art, kind, name, desc, act, when, button = '继续', fits = true) => {
    tasks.push({
      art,
      kind,
      name,
      desc,
      act,
      when: Number.isSafeInteger(when) ? when : 0,
      button,
      within: !db.scope[sub] || fits,
    })
  }
  const progress = (n, m) => '已作答 ' + n + ' / ' + m + ' 题'
  const story = episodeActive(sub)
  if (story)
    offer(
      'map',
      '综合任务',
      story.name,
      story.desc,
      story.act,
      story.when,
      '继续任务',
      story.within !== false
    )
  for (const [id, row] of Object.entries(db.scratch)) {
    const s = bySkill[id]
    if (!row.touched || !row.reading || !s || s.sub !== sub) continue
    // A fully revealed derivation is a reading preference, not homework.
    // Keep its position for the next visit, including for older saves.
    if (row.reading === 'insight' && row.step === notes[id]?.steps.length) continue
    // A student may go straight from the open example editor into a set.
    // Keep the draft and its cursor in the lesson, but let subsequent work
    // on the same topic take precedence. A newer draft still resumes.
    if (
      (row.reading === 'worked' || row.reading === 'insight') &&
      tripSaved(s)?.visited >= row.touched &&
      (complete(s) || placementReady(s) || flowResume(s))
    )
      continue
    if (row.reading === 'class') {
      if (complete(s) || placementReady(s) || flowResume(s) || currentRun() || dayPlan()) continue
      const exercise = row.page === 'practice'
      const revisit = row.page === 'revisit'
      offer(
        s.code,
        '课堂',
        s.name,
        exercise
          ? '随堂题已答对，可以独立做题了。'
          : revisit
            ? '再看一遍「' + notes[id].classroom.quiz[4] + '」，然后重试随堂题。'
            : row.page === 'worked'
              ? '接着看例题的解题步骤。'
              : '换一个条件，试试能不能自己判断。',
        exercise ? 'learn:' + id : 'go:lesson/' + id + '/' + row.page,
        row.touched,
        exercise ? '开始练习' : revisit ? '回看讲解' : row.page === 'worked' ? '继续看例题' : '试一试',
        topics.has(id)
      )
      tasks.at(-1).practice = exercise
      tasks.at(-1).hide = 'shelveDraft:scratch:' + id
      continue
    }
    const summary = {
      worked: '例题的第一步',
      recall: '遮住讲解的自测',
      insight: '图解第 ' + row.step + ' 步',
    }[row.reading]
    if (!summary) continue
    offer(
      s.code,
      '课程讲解',
      s.name,
      summary + '已保存，可接着读。',
      'go:lesson/' + id + '/' + row.reading,
      row.touched,
      '继续讲解',
      topics.has(id)
    )
    tasks.at(-1).hide = 'shelveDraft:scratch:' + id
  }
  for (const [id, row] of Object.entries(db.hands)) {
    const s = bySkill[id]
    if (!row.touched || !s || s.sub !== sub || !handsModule(s)) continue
    offer(
      s.code,
      '动手建模',
      s.name,
      handsModule(s).title + '，上次的操作已保留。',
      'hands:' + id,
      row.touched,
      '继续操作',
      topics.has(id)
    )
    tasks.at(-1).hide = 'shelveDraft:hands:' + id
  }
  const sprint = db.drills[drillKey(sub)]
  if (sprint && sprint.pos < sprint.ids.length && (sprint.pos || sprint.pick != null)) {
    offer(
      'idea',
      '解题第一步',
      bySkill[sprint.ids[sprint.pos]].name,
      '已判断 ' +
        (sprint.pos + Number(sprint.pick != null)) +
        ' / ' +
        sprint.ids.length +
        ' 个情境，接着辨认解法。',
      'go:exams/' + sub + '/first',
      sprint.when,
      '继续专项',
      sprint.ids.every((id) => topics.has(id))
    )
  }
  if (run) {
    const n = run.deferred ? paperOverview(run).answered : Object.keys(run.results).length
    const mark = freezeRun(run)
    const done = !mark && !run.deferred && n === run.keys.length
    const key = run.keys[run.index]
    const draft = !run.results[key] && String(run.draft?.[key] ?? '').trim()
    const position = '第 ' + (run.index + 1) + ' 题'
    const prompt = draft
      ? position + '有未提交的答案'
      : run.results[key]
        ? '回看' + position
        : '从' + position + '继续'
    offer(
      'pencil',
      modeNames[run.mode] || '训练',
      run.name,
      mark
        ? '已交卷，纸笔题还需要逐项自评。'
        : done
          ? '本组已答完，查看结果后完成本次训练。'
          : !n && !draft && !run.index
            ? '从第 1 题开始，共 ' + run.keys.length + ' 题。'
            : (n ? progress(n, run.keys.length) : '共 ' + run.keys.length + ' 题') + '，' + prompt + '。',
      'resume',
      run.touched || run.start,
      mark ? '继续自评' : done ? '回到答题页' : '继续训练',
      run.keys.every((k) => topics.has(questions[k]?.s.id))
    )
    tasks.at(-1).practice = true
  }
  for (const [id, voyage] of Object.entries(db.voyages)) {
    const s = bySkill[id],
      mission = islandMissions[id]
    if (!s || !mission || s.sub !== sub || !voyage.stage || !voyage.visited || voyage.shelved) continue
    const cleared = tripCleared(s)
    const place = voyage.stage,
      key = place === 7 ? voyage.paper?.key : undefined
    const record = tripTask(s, place, voyage.spot, key)
    const pending = flowResume(s)
    const check = placementStatus(s)
    // Count work left in the set actually started. A suggested challenge
    // or an optional island visit is never a new unfinished assignment.
    const openPaper =
      (place === 7 || (place === 6 && (complete(s) || placementReady(s)))) &&
      voyage.paper?.started &&
      !paperDone(s, voyage.paper.key)
    if (!pending && !openPaper) {
      if (place === 7 && (voyage.passedPaper || complete(s) || placementReady(s))) continue
      if (place === 6 && (complete(s) || (check?.passed && !exerciseGap(s)))) continue
      if (cleared.length === 7 || (complete(s) && voyage.passedPaper)) continue
    }
    // An accidental look at a map should not replace an existing study plan.
    if (!pending && !cleared.length && !voyage.controls && !record?.tries && !check) continue
    const n = pending?.stage || (openPaper ? 7 : tripNext(s))
    offer(
      s.code,
      n === 6 ? (check && !check.passed ? '两题验证' : '独立训练') : n === 7 ? '真题挑战' : '海岛探索',
      s.name,
      pending
        ? (pending.stage === 7
            ? pending.spot
              ? '变式迁移'
              : '关键一步'
            : tripSteps[n] + ' · 第 ' + (pending.spot + 1) + ' 题') + '，已保留作答进度。'
        : n === 6 && check && !check.passed
          ? '已独立答对 ' +
            check.flags.filter((f) => f === 1).length +
            ' / 2 题，接着做' +
            (check.target ? '模型变式。' : '基础判断。')
          : openPaper
            ? paperPart(s, voyage.paper.key) === 1
              ? '第一道改编题已通过，接着做第二题。'
              : '回到上次的真题材料，继续做第一道改编题。'
            : n === 7 && check?.passed && !voyage.passedPaper
              ? '两题独立通过，换道真题检验思路。'
              : n === 6
                ? '已独立完成 ' +
                  done(s) +
                  ' / ' +
                  s.qs.length +
                  ' 题，接着练「' +
                  partName(s.qs.find((q) => !won(q)) || s.transfer || s.qs[0]) +
                  '」。'
                : n === 7
                  ? '试着把这一课的方法用到真题中。'
                  : mission.title + ' · ' + tripSteps[n] + '，已完成 ' + cleared.length + ' / 7 步。',
      'go:' + (pending ? flowTaskPath(pending) : tripRoute(s, n)),
      voyage.visited,
      pending
        ? '回到本题'
        : openPaper
          ? '继续挑战'
          : n === 6
            ? '继续练习'
            : n === 7
              ? '真题挑战'
              : '继续学习',
      topics.has(id)
    )
    tasks.at(-1).voyage = id
    tasks.at(-1).practice = n >= 6 && (!!pending || place >= 6)
    tasks.at(-1).hide = 'shelveTrip:' + id
    tasks.at(-1).draft = !!pending
  }
  if (r)
    offer(
      'book',
      '手册自测',
      r.title,
      progress(r.picks.length, r.keys.length) + '，上次的选项顺序和演算已保留。',
      'go:recite/' + sub,
      r.when || r.start,
      '继续自测',
      r.keys.every((k) => scopeContains(handbook[k]?.through))
    )
  for (const item of unfinishedOriginals(sub)) {
    const work = db.examWork[item.key]
    offer(
      'chart',
      '真题研读',
      examLabel(item),
      bySkill[item.ids[0]].name +
        (work.walk !== undefined
          ? ' · 已保存读图位置，继续核对推导。'
          : ' · 第一步已保存，继续写或对照解题思路。'),
      itemAct(item),
      draftTime(work),
      '继续研读',
      visibleExam(item, topics)
    )
  }
  for (const d of currentSheets()) {
    const n = countSheet(d)
    if (!n.answered && !n.marks && !d.work.some(Boolean) && !d.index) continue
    offer(
      'chart',
      '原卷选择题',
      sheetLabel(d.id),
      progress(n.answered, d.keys.length) + '，标记 ' + n.marks + ' 题。交卷后再核对答案。',
      sheetAct(d.id),
      d.stamp,
      '继续作答',
      d.keys.every((k) => pastItems[k] && visibleExam(pastItems[k], topics))
    )
  }
  for (const [id, d] of Object.entries(db.cases)) {
    const f = caseFiles[id]
    if (f?.sub === sub && d.status !== 'done' && hasCaseWork(d))
      offer(
        'map',
        '跨章综合题',
        caseReadingTitle(f),
        caseProgress(f) + '　·　' + caseSteps[d.pos],
        casePath(f),
        d.when,
        d.status === 'mark' ? '继续自评' : '接着解题',
        caseInScope(links[f.i])
      )
  }
  if (
    trip &&
    trip.pos < trip.items.length &&
    trip.items.some((a) => a.answer !== undefined) &&
    trekCount(trip) < trip.items.length
  )
    offer(
      'beacon',
      '灯塔挑战',
      '点亮山路上的灯',
      `已点亮 ${trekCount(trip)} / ${trip.items.length} 盏。`,
      'go:expedition/' + sub,
      trip.when || trip.day * 86400000,
      '继续挑战',
      trip.items.every((item) => topics.has(item.id))
    )
  for (const [id, pair] of Object.entries(db.pairs)) {
    if (id[0] !== sub || pair.answers[2] !== -1 || pair.answers.every((k) => k === -1)) continue
    offer(
      bySkill[id].code,
      '真题对读',
      pairHeading(comparisons[id]),
      progress(pair.answers.filter((k) => k !== -1).length, 3) + '，比较两种条件再解变式。',
      'go:pairs/' + sub + '/' + id,
      pair.when || pair.day * 86400000,
      '继续对读',
      topics.has(id)
    )
  }
  for (const [id, b] of Object.entries(db.benches)) {
    const [code, name] = experimentsList[id]
    if (code[0] !== sub || !b.live || b.live.passed || (b.solved ?? db.practicalDone[id]) || !b.touched)
      continue
    offer(
      'lab' + id,
      '实验模拟',
      name,
      '仪器状态已保存。' + (b.rows.length ? '已有 ' + b.rows.length + ' 组记录。' : ''),
      'go:lab/experiment/' + id,
      b.touched,
      '继续实验',
      scopeContains(code)
    )
  }
  return tasks.sort((a, b) => b.when - a.when || Number(!!b.draft) - Number(!!a.draft))
}
function studyRows(list) {
  return list
    .map((a) => {
      const body = btn(
        `${pixelArt(a.art, 36)}<span><small>${esc(a.kind)}${a.within ? '' : ' · 原范围的进度'}</small><b>${esc(a.name)}</b>
      <small>${esc(a.desc)}</small></span>${icon('right', 16)}`,
        a.act,
        'log-action'
      )
      return a.hide
        ? `<div class="log-outing">${body}${btn(icon('x', 18), a.hide, 'ico muted', `title="从接着上次中收起，保留学习记录" aria-label="收起${esc(a.name)}，保留学习记录"`)}</div>`
        : body
    })
    .join('')
}
handlers.shelveDraft = (area, id) => {
  if (!['scratch', 'hands'].includes(area) || !Object.hasOwn(modelDecisions, id)) return
  const d = db[area][id]
  if (!d) return
  delete d.touched
  if (area === 'scratch') delete d.reading
  save()
  render(false)
  toast('已从学习台收起。草稿和步骤仍留在原处。')
}
handlers.shelveTrip = (id) => {
  if (!db.voyages[id] || !islandMissions[id]) return
  db.voyages[id].shelved = true
  save()
  render(false)
  toast('已收起。进度还在，可从关卡地图继续。')
}
function correctionLinks(list) {
  return list
    .map(([art, t, n, op]) =>
      btn(`${pixelArt(art, 29)}<b>${esc(t)}</b><span>${n} 项</span>${icon('right', 15)}`, op, 'log-action')
    )
    .join('')
}
handlers.corrections = () => {
  const list = correctionGroups()
  if (!list.length) return jump('errors')
  if (list.length === 1) return dispatch(list[0][3])
  pop('待订正　' + correctionCount(list) + ' 项', `<div class="log-actions">${correctionLinks(list)}</div>`)
}
;
// daily.js
'use strict'
// One concrete, reproducible practice suggestion, bounded by the learner's
// chosen chapter. A transfer question stays hidden until at least a week later.
function dailyPractice(limit = 6) {
  const now = today(),
    plan = lessonPlan(),
    options = []
  const only = oneChapter(currentScope())
  const names = [...stages, '隔周换题']
  // Order by what happened, then spread the short set across topics.
  // Within a group the same lesson order shown on the home map breaks ties.
  for (const [index, row] of plan.entries()) {
    const { s } = row
    const bundle = s.qs.slice()
    if (s.transfer && firstSeen(s) + 7 <= now) bundle.push(s.transfer)
    const first = s.qs.findIndex((q) => !won(q))
    for (const q of bundle) {
      const status = stat(q)
      const fresh = !status.attempts
      const transfer = fresh && q === s.transfer
      const add = (tier, reason, order = 0) =>
        options.push({ q, tier, reason, index, order, stage: names[q.level] })
      if (won(q) && status.day === now) continue
      if (due(q)) {
        const when = status.due ?? firstSeen(s) + 7
        if (missed(q)) add(0, '错题已到期', when)
        else if (status.help) add(0, '去掉提示再做', when)
        else if (transfer) add(1, '隔周换题', when)
        else add(2, '到期回顾', when)
      } else if (missed(q) || status.help) {
        if (status.mode === 'diagnostic') add(4, '诊断建议')
        else add(3, missed(q) ? '错题订正' : '去掉提示再做')
      } else if (fresh && q.level < 4) {
        if (first < 0 || q.level > first + 1 || (q.level === 3 && first < 3)) continue
        const reason =
          row.group || row.test
            ? '易错点再练'
            : done(s)
              ? '继续练习'
              : row.direct
                ? '跟上课堂进度'
                : row.tier >= 7
                  ? row.badge
                  : '巩固基础'
        // Both basics of a prerequisite come before an unseen dependent
        // topic when the learner has explicitly selected a single chapter.
        const delay = only ? row.steps * 2 : 0
        add(5 + (q.level === first ? 0 : 1) + delay, reason)
      } else if (won(q) && status.day !== now) {
        if (db.star[q.key] && now - status.day >= 3) add(8, '回看收藏', status.due || Infinity)
        else add(90, '提前巩固', status.due || Infinity)
      }
    }
  }
  const result = [],
    used = new Map()
  const uses = (item) => used.get(item.q.s.id) || 0
  while (options.length && result.length < limit) {
    options.sort(
      (a, b) =>
        a.tier - b.tier ||
        uses(a) - uses(b) ||
        a.order - b.order ||
        a.index - b.index ||
        a.q.level - b.q.level
    )
    const next = options.shift()
    if (next.tier === 90 && result.length && result[0].tier !== 90) break
    result.push(next)
    used.set(next.q.s.id, uses(next) + 1)
  }
  return result
}
const dailyLimits = [3, 6, 10]
function dailyForm() {
  return `<section class="surface log-block daily-form">
    <header><h2>${pixelArt('pencil', 29)}今日短练</h2>${btn(esc(rangeName(ss(), currentScope())) + icon('down', 14), 'range', 'text muted')}</header>
    <div class="daily-quantity" role="group" aria-label="最多抽取的题数">
      ${studyBudget() ? btn(studyBudget() + ' 分钟', 'dailyCount:0', '', 'aria-pressed="true"') : ''}
      ${dailyLimits.map((k) => btn(k + ' 题', 'dailyCount:' + k, '', `aria-pressed="${k === 6 && !studyBudget()}"`)).join('')}
    </div><div id="dailyPool"></div>
  </section>`
}
let dailyChoices = []
function paintPractice(limit) {
  const minutes = !limit && studyBudget()
  const rows = (dailyChoices = dailyPractice(limit || (minutes ? 10 : 6)))
  // Keep the order of due and remedial work, including one longer item
  // when that is the student's first priority. A manual size overrides it.
  let expected = 0
  for (const [i, { q }] of rows.entries()) {
    const cost = questionMinutes(q)
    if (minutes && i && expected + cost > minutes) {
      rows.length = i
      break
    }
    expected += cost
  }
  limit ??= minutes ? 0 : 6
  for (const button of document.querySelectorAll('[data-act^="dailyCount:"]'))
    button.setAttribute('aria-pressed', button.dataset.act === 'dailyCount:' + limit)
  const n = rows.length
  if (!n) {
    $('dailyPool').innerHTML = `<p>这个范围内今天没有合适的新题。稍后可看下一次复习日期，或试试手册自测。</p>
    <div class="actions">${btn('复习日程', 'calendar', 'btn')}${btn('知识手册', 'go:handbook/' + ss(), 'text')}</div>`
    return
  }
  const dueCount = rows.filter(({ q }) => due(q)).length,
    correction = rows.filter(({ q }) => !due(q) && (missed(q) || stat(q).help)).length,
    topics = new Set(rows.map((t) => t.q.s.id)).size,
    count = (key) => rows.filter(({ q }) => q.type === key).length
  const info = [
    dueCount && '到期 ' + dueCount + ' 题',
    correction && '订正 ' + correction + ' 题',
    count('written') && '含纸笔题 ' + count('written') + ' 道',
  ].filter(Boolean)
  const intro =
    rows[0].reason === '提前巩固'
      ? '没有到期或未学题，以下为提前巩固。'
      : `${n} 道题，涉及 ${topics} 个考点。${info.length ? info.join('，') + '。' : '按你的进度选取，先练最值得补的地方。'}`
  $('dailyPool').innerHTML =
    `<p>${intro} 预计约 ${expected} 分钟${minutes && expected > minutes ? '，这道题可以分两次完成' : ''}。</p>
    <div class="daily-types">${[
      ['pick', '选择'],
      ['number', '填空'],
      ['written', '纸笔'],
    ]
      .map(([key, name]) => {
        const m = count(key)
        return m ? `<span class="${key}" style="flex:${m}">${name} ${m}</span>` : ''
      })
      .join('')}</div>
    <details class="log-details"><summary>查看考点与选题依据${icon('down', 15)}</summary>
    ${rows.map(({ q, reason, stage }) => `<div class="daily-focus"><b>${esc(partName(q))}</b><small>${esc(reason)}　·　${stage}</small></div>`).join('')}
    <p>限在学范围。先处理到期任务和错题，再参考原卷、易混判断、诊断结果和同关训练表现。已答对的题当天不再加入。</p></details>
    <label class="daily-mode"><input type="checkbox" id="dailyDelayed">交卷后一起核对</label>
    <div class="actions">${action('开始 ' + n + ' 题', 'dailyStart')}${btn(icon('sheet', 16) + '打印题单', 'dailyPrint', 'text')}</div>`
}
handlers.dailyCount = (n) => paintPractice(+n)
handlers.dailyPrint = () =>
  worksheet(
    dailyChoices.map((x) => x.q),
    '今日短练 · ' + dayStamp(today())
  )
handlers.dailyStart = () =>
  start(
    dailyChoices.map((x) => x.q),
    'daily',
    '今日短练 · ' + dailyChoices.length + ' 题',
    0,
    null,
    $('dailyDelayed').checked
  )
function activityDescription(row) {
  return `${dayStamp(row.day)}，作答 ${row.total} 次${row.voice ? '，口述回忆 ' + row.voice + ' 次' : ''}`
}
function daysGrid(rows, chosen) {
  return `<div class="log-calendar" role="group" aria-label="最近四周，选一天查看记录">
    ${rows
      .slice(-7)
      .map(({ day }) => `<small>${'日一二三四五六'[new Date(day * 86400000).getUTCDay()]}</small>`)
      .join('')}
    ${rows
      .map((row, i) => {
        const count = row.total + row.voice
        const strength = count === 0 ? 0 : count < 4 ? 1 : count < 8 ? 2 : count < 15 ? 3 : 4
        const stamp = new Date(row.day * 86400000)
        const text =
          row.day === today()
            ? '今'
            : stamp.getUTCDate() === 1
              ? stamp.getUTCMonth() + 1 + '月'
              : stamp.getUTCDate()
        return btn(
          `<span>${text}</span>${count ? waymark('stamp', 16) : ''}`,
          'chooseDay:' + row.day,
          'day-cell tone' + strength,
          `aria-pressed="${chosen === row.day}" title="${activityDescription(row)}" aria-label="${activityDescription(row)}"`
        )
      })
      .join('')}
  </div><p class="day-scale"><small>活动少</small>${[0, 1, 2, 3, 4].map((i) => `<span class="tone${i}"></span>`).join('')}<small>多</small></p>`
}
function dayActivity(row) {
  const kinds = Object.keys(activityTypes).filter((k) => row.kinds[k])
  const files = db.reports.filter((r) => r.sub === ss() && readToday({ read: r.date }, row.day))
  const sheets = sheetHistory().filter((r) => r.day === row.day)
  const last = db.guideRecaps[ss()]
  const submissions = [
    ...files.map((r) => [r.date, r.name, 'go:result/' + r.date]),
    ...sheets.map((r) => [r.stamp, sheetLabel(r.id), sheetAct('r' + r.stamp)]),
    ...(last?.finished === row.day
      ? [[last.start, '手册自测 · ' + last.title, 'go:recite/' + ss() + '/last']]
      : []),
  ].sort((a, b) => b[0] - a[0])
  return `<div class="log-balance">
    <h3>${dayLabel(row.day)}</h3>
    <div><b>${row.total} 次作答</b>${row.voice ? `<small>另有 ${row.voice} 次口述</small>` : ''}</div>
  </div>
  ${
    kinds.length
      ? `<div class="log-kinds">${kinds
          .map((k) => {
            const [n, h] = row.kinds[k],
              [name, label, art] = activityTypes[k]
            return `<div>${pixelArt(art, 25)}<span>${name}</span><small>${label} ${h} / ${n}</small></div>`
          })
          .join('')}</div>`
      : `<p class="log-empty">${row.day === today() ? '还没有提交作答。今天可以从一组短练开始。' : '这一天没有作答记录。'}</p>`
  }
  ${
    submissions.length
      ? `<details class="log-details" open><summary>可回看的报告　${submissions.length}${icon('down', 15)}</summary>
   ${submissions.map(([date, name, link]) => btn(esc(name) + icon('right', 15), link, 'text')).join('')}</details>`
      : ''
  }`
}
handlers.chooseDay = (d) => {
  const day = +d,
    row = activitySummary(ss(), 28).find((r) => r.day === day)
  if (!row) return jump('log/' + ss(), true)
  for (const cell of document.querySelectorAll('.day-cell'))
    cell.setAttribute('aria-pressed', cell.dataset.act === 'chooseDay:' + d)
  history.replaceState(null, '', '#/log/' + ss() + '/' + d)
  $('logDay').innerHTML = dayActivity(row)
}
function workList(list) {
  if (!list.length) return ''
  return `<section class="surface log-block log-tasks"><header><h2>${pixelArt('compass', 27)}接着上次</h2><small>${list.length} 项</small></header>
    <div class="log-actions">${studyRows(list.slice(0, 3))}
    ${list.length > 3 ? `<details class="log-details"><summary>其余 ${list.length - 3} 项${icon('down', 14)}</summary>${studyRows(list.slice(3))}</details>` : ''}</div></section>`
}
pages.log = (s, d) => {
  const sub = ss()
  const rows = activitySummary(sub, 28),
    now = today(),
    sel = rows.find((r) => r.day === +d) || rows.at(-1)
  const list = activeStudy(),
    corrections = correctionGroups(),
    due = weekQueue()[0]
  const days = rows.filter((r) => r.total + r.voice > 0).length
  const active = rangeSkills(sub),
    n = active.filter(complete).length,
    stable = active.filter(mastered).length
  $('app').innerHTML =
    `${title(subjects[sub] + '学习记录', `近 28 天已学习 ${days} 天。提交作答或口述回忆后自动打卡。`, `<div class="actions">${btn('训练报告' + icon('chart', 15), 'report', 'btn')}${btn('复习日程' + icon('right', 15), 'go:review', 'text')}</div>`)}
  <div class="log-layout">
    <section class="surface log-block log-days">
      <header><h2>${pixelArt('calendar', 30)}近四周打卡</h2>
      ${btn('回到今天', 'chooseDay:' + now, 'text')}</header>
      ${daysGrid(rows, sel.day)}
      <div id="logDay" aria-live="polite">${dayActivity(sel)}</div>
      <details class="log-details"><summary>记录说明${icon('down', 15)}</summary>
      <p>按本机日期累计提交次数。空题、重练和订正都会计入。交卷前的试卷草稿、单纯阅读和调节仪器不计入。口述回忆单独统计。</p>
      <p>分阶训练与组卷需要独立答对。综合题按每个小问计，用过提示就不算独立满分。原卷选择题需全部选对且没有错选。纸笔题包含自评。</p>
      <p>以前的版本没有记录全部分项。旧记录按本机留存的训练、原卷和手册作答统计。最近的 50 组训练、32 张原卷答题卡及每科上一组手册自测可以回看。</p>
      </details>
    </section>
    <div class="log-focus">
     ${workList(list)}
     ${dailyForm()}
     <section class="surface log-block">
       <header><h2>${pixelArt('idea', 27)}复习与订正</h2>${btn('错题本' + icon('right', 15), 'go:errors', 'text')}</header>
       <div class="log-actions">
        ${due.total ? btn(`${pixelArt('calendar', 29)}<b>今日到期</b><span>${due.total} 项</span>${icon('right', 15)}`, 'dayQueue:0', 'log-action') : ''}
        ${correctionLinks(corrections)}
       </div>
       <p>${!due.total && !corrections.length ? '暂时没有到期或待订正的题。' : due.total && corrections.length ? '待订正的题也可能在到期任务里。' : ''}</p>
       ${profileIndex(active)}<div class="log-completion"><small>在学范围　${active.length} 关</small><b>${n} 关通过，${stable} 关稳定</b></div>
       <div class="log-meter" role="img" aria-label="已过关 ${n}，其中稳定 ${stable}"><div style="width:${(n / active.length) * 100}%"></div><span style="width:${(stable / active.length) * 100}%"></span></div>
       <p>通过四阶，且在第一次作答满一周后独立解出迁移题，才会标记稳定。</p>
     </section>
    </div>
  </div>`
  paintPractice()
  if (d === 'daily')
    requestAnimationFrame(() => {
      if (route === 'log') document.querySelector('.daily-form')?.scrollIntoView({ block: 'start' })
    })
}
;
// home.js
'use strict'
// The classroom exit and the desk must agree on the very next tap.
function deskOffer(tip, tasks, plan) {
  const s = tip.s
  const run = tasks.find(
    (a) =>
      a.within &&
      !(plan && a.voyage && !a.draft && plan.rows.some((step) => step.s.id === a.voyage && step.done))
  )
  if (run)
    return {
      name: run.name.length > 18 ? run.name.slice(0, 17) + '…' : run.name,
      desc: run.desc,
      label: run.button,
      act: run.act,
      resume: true,
    }
  if (plan) {
    const next = plan.next
    return next
      ? { name: next.s.name, desc: sessionReason(next), label: sessionAction(next), act: next.act }
      : {
          name: '本次安排已完成',
          desc: '下次合上笔记，试着说出「' + plan.rows.at(-1).s.name + '」的解题依据。',
          label: '查看复习',
          act: 'go:review',
        }
  }
  if (tip.tier >= 20)
    return {
      name: '这一程已通过',
      desc: '当前范围的分阶练习已全部独立完成。可以回顾旧题，或扩大范围。',
      label: '查看复习',
      act: 'go:review',
    }
  const step = nextStudy(tip)
  const lecture = step.act === 'go:lesson/' + s.id
  return {
    name: s.name,
    desc: lecture ? notes[s.id]?.classroom?.headline || s.lead : tip.detail,
    ...step,
    lecture,
  }
}
function hero(s, tip, tasks) {
  const sub = ss()
  const plan = dayPlan()
  const step = deskOffer(tip, tasks, plan)
  const fresh = !db.traveler.arrived && !hasStudied() && !db.scope[sub]
  const secondary = () => {
    if (plan) return planLink()
    if (step.resume) return btn(icon('list') + '全部记录', 'go:log/' + sub, 'text')
    if (tip.tier >= 20) return btn(icon('settings') + '调整范围', 'range', 'text')
    if (studyBudget()) return planLink()
    if (fresh) return btn(icon('target') + '入岛诊断', 'diag', 'text')
    return step.lecture ? '' : btn(icon('book') + '看讲解', 'go:lesson/' + s.id, 'text')
  }
  return heroPanel(step.name, step.desc, action(step.label, step.act) + secondary())
}
function heroPanel(heading, desc, buttons) {
  return (
    '<section class="hero"><canvas id="coast" aria-hidden="true"></canvas><div class="story">' +
    '<h1 class="' +
    (heading.length > 9 ? 'long' : '') +
    '">' +
    esc(heading) +
    '</h1><p>' +
    esc(desc) +
    '</p><div class="actions">' +
    buttons +
    '</div></div>' +
    islandMotion.control() +
    '</section>'
  )
}
function mapCard(s, i, tip) {
  const next = nextStudy(tip)
  const lesson = 'go:lesson/' + s.id
  return (
    '<div class="destination"><div class="dest-heading"><span class="order">' +
    String(i + 1).padStart(2, '0') +
    '</span><h3>' +
    esc(s.name) +
    '</h3>' +
    progress(s) +
    '</div>' +
    (i ? '<p>' + esc(notes[s.id]?.classroom?.headline || s.lead) + '</p>' : '') +
    '<div class="dest-foot">' +
    btn(
      icon('target', 16) + esc(tip.badge) + icon('right', 15),
      'routeWhy:' + s.id,
      'text route-why',
      'aria-label="为什么推荐' + esc(s.name) + '"'
    ) +
    '<div class="actions">' +
    (next.act === lesson ? '' : btn('看讲解', lesson, 'text')) +
    btn((next.act === lesson ? '学这一课' : next.label) + icon('arrow', 16), next.act, 'btn') +
    '</div></div></div>'
  )
}
function activityWeek(rows) {
  const count = rows.filter((row) => row.total + row.voice > 0).length,
    earned = rows.at(-1).total + rows.at(-1).voice > 0
  const state = earned ? '今日已打卡' : '作答后自动点亮'
  return `<div class="checkin"><div class="stamp-head"><b>近 7 天打卡 ${count} 天</b><span>${state}</span></div><div class="week" role="group" aria-label="近七天学习打卡，点日期查看明细">${rows
    .map((row, j) => {
      const title = activityDescription(row),
        worked = row.total + row.voice > 0
      const name = j === 6 ? '今' : '日一二三四五六'[new Date(row.day * 86400000).getUTCDay()]
      return btn(
        `<span>${name}</span><b aria-hidden="true">${worked ? waymark('stamp', 20) : j === 6 ? waymark('pennant', 21) : ''}</b>`,
        'go:log/' + ss() + '/' + row.day,
        (worked ? 'has-work ' : '') + (j === 6 ? 'this-day' : ''),
        `title="${esc(title)}" aria-label="${esc(title)}${worked ? '，已打卡' : ''}"` +
          (j === 6 ? ' aria-current="date"' : '')
      )
    })
    .join('')}</div></div>`
}
function homeLog(tasks) {
  const sub = ss()
  const wrong = correctionCount(),
    dueCount = weekQueue()[0].total
  const rowData = activitySummary(sub)
  const todayCount = rowData.at(-1).total
  const logAct = 'go:log/' + sub
  const passed = rangeSkills().filter(complete).length
  return (
    '<aside>' +
    cardsHeader('学习记录', logAct, tasks.length ? tasks.length + ' 项未完成' : '详情') +
    '<div class="surface logbook">' +
    '<div class="stats">' +
    [
      ['今日作答', todayCount, logAct],
      ['范围内过关', passed, 'go:course/current'],
      ['待订正', wrong, 'corrections'],
    ]
      .map(([label, count, act]) =>
        btn('<strong>' + count + '</strong><small>' + label + '</small>', act, 'stat')
      )
      .join('') +
    '</div>' +
    activityWeek(rowData) +
    (dueCount
      ? btn(
          pixelArt('calendar', 26) +
            '<b>今天要复习</b><small>' +
            dueCount +
            ' 项</small>' +
            icon('right', 15),
          'dayQueue:0',
          'daily-link'
        )
      : '') +
    '</div></aside>'
  )
}
function nextExperiment(s) {
  const list = labTopics
    .map((tags, i) => ({ tags, i, code: experimentsList[i][0] }))
    .filter((entry) => scopeContains(entry.code))
  const match = (entry) => entry.tags.includes(s.id)
  const fresh = (entry) => !db.practicalDone[entry.i]
  return (
    (
      list.find((entry) => match(entry) && fresh(entry)) ||
      list.find(match) ||
      list.find((entry) => entry.code === s.code && fresh(entry)) ||
      list.find(fresh)
    )?.i ?? -1
  )
}
function modelExample(s) {
  return examMatches(s, { strict: true, limit: 1 })[0]?.item
}
// Keep the plan focused on the selected range while leaving a one-tap
// way back to a more recent task from a different chapter.
function outOfRangeResume(task) {
  if (!task || task.within) return ''
  const resume = btn(
    `${pixelArt(task.art, 32)}<span><small>范围外 · ${esc(task.kind)}</small><b>${esc(task.name)}</b></span>
    <strong>${esc(task.button)}${icon('right', 15)}</strong>`,
    task.act,
    'side-resume',
    `title="${esc(task.desc)}"`
  )
  const hide = task.hide
    ? btn(icon('x', 16), task.hide, 'ico muted', `aria-label="收起${esc(task.name)}，保留学习记录"`)
    : ''
  return `<div class="outside-study">${resume}${hide}</div>`
}
pages.home = () => {
  const plan = lessonPlan(),
    tasks = activeStudy(),
    lessons = routePreview(plan),
    s = lessons[0],
    sub = ss()
  $('app').innerHTML =
    hero(
      s,
      plan.find((t) => t.s === s),
      tasks
    ) +
    outOfRangeResume(tasks[0]) +
    '<div class="split"><section>' +
    '<div class="rowhead"><h2>学习路线</h2>' +
    btn(
      icon('settings', 16) + '<span>' + esc(rangeName(sub, currentScope())) + '</span>' + icon('down', 15),
      'range',
      'text muted choose-range',
      `title="调整学习范围、阶段和时长" aria-haspopup="dialog" aria-label="调整学习范围、阶段和时长，当前为${esc(rangeName(sub, currentScope()))}"`
    ) +
    btn('全部课程' + icon('right', 15), 'go:course/all', 'text') +
    '</div>' +
    '<div class="surface journey"><div id="routeMap" class="archipelago" role="group" aria-label="推荐关卡，选择岛屿查看详情"></div>' +
    '<div id="mapDetail" aria-live="polite">' +
    mapCard(
      s,
      0,
      plan.find((t) => t.s === s)
    ) +
    '</div></div></section>' +
    homeLog(tasks) +
    '</div>' +
    harborLinks()
  drawCoast($('coast'), sub === 'C')
  chartRoutes.mount(
    $('routeMap'),
    lessons.map((s) => ({ name: s.name, code: s.code, done: complete(s) })),
    0,
    s.ch.i + (sub === 'C' ? 3 : 0),
    (i) => {
      $('mapDetail').innerHTML = mapCard(
        lessons[i],
        i,
        plan.find((t) => t.s === lessons[i])
      )
    }
  )
}
function harborLinks() {
  const registered = !!db.traveler.arrived,
    stats = honorStats()
  const sites = skills.filter((s) => s.sub === ss() && islandMissions[s.id])
  const lit = sites.filter((s) => portLevel(s)).length
  return `<div class="harbor-links">
      ${btn(`${dockArt.face(tripLook(), 34)}<span data-tex-skip>${esc(registered ? tripName() : '角色装扮')}</span>${stats.pin === undefined ? icon('pen', 14) : honorCrest(stats.pin, true, 21)}`, 'go:tailor/home/' + ss(), 'text harbor-owner', 'aria-label="编辑角色和称呼"')}
      <span class="spacer"></span>
      ${!registered ? btn(icon('flag', 17) + '入岛故事', 'go:arrival', 'text island-story') : ''}
      ${btn(`${pixelArt('map', 26)}<b>海岛探索</b>${lit ? `<small>${lit} / ${sites.length}</small>` : ''}`, 'go:world/' + ss(), 'text')}
      ${btn(icon('medal', 19) + '成就' + (stats.earned ? '<small>' + stats.earned + '</small>' : ''), 'go:honors', 'text')}
    </div>`
}
;
// catalog.js
'use strict'
let courseState = { sub: null, search: '', book: 0, only: false, code: null, map: false }
pages.course = (code) => {
  const ch = chapters[code],
    sub = ss(),
    isDeep = ch?.sub === sub
  if (courseState.sub !== sub || isDeep || code === 'current' || code === 'all') {
    const first = isDeep ? ch : recommended()[0].ch
    const preferred = !isDeep && (code === 'current' || (code !== 'all' && oneChapter(currentScope())))
    courseState = {
      sub,
      book: code === 'all' ? -1 : preferred ? -2 : first.i,
      only: false,
      search: '',
      code: first.code,
      map: courseState.map,
    }
  }
  const st = courseState
  $('app').innerHTML =
    title(
      subjects[sub] + '课程',
      '',
      '<div class="actions">' +
        btn(waymark('lab', 21) + '实验室', 'go:lab', 'text') +
        btn(pixelArt('book', 21) + '知识手册', 'go:handbook/' + sub, 'text') +
        '</div>'
    ) +
    '<div class="tools"><label class="search">' +
    icon('search') +
    '<input id="search" type="search" placeholder="搜教材册次、题型或实验" aria-label="搜索课程"></label>' +
    '<label class="toggle"><input id="only" type="checkbox">只看重点</label>' +
    '<div class="view-toggles" aria-label="课程视图"><button type="button" data-act="catalogView:map">' +
    icon('map', 16) +
    '地图</button><button type="button" data-act="catalogView:list">' +
    icon('list', 16) +
    '目录</button></div></div>' +
    '<div class="catalog"><aside><div id="books"></div><label class="mobile-book"><select id="bookPick" aria-label="选择册次">' +
    '<option value="-2">在学范围</option>' +
    books[sub].map(([b], i) => '<option value="' + i + '">' + esc(b) + '</option>').join('') +
    '<option value="-1">全部册次</option></select></label></aside><section class="lands"><div id="bookHeader"></div><div id="bookMap" class="archipelago" role="group" aria-label="选择章节"></div><div id="units"></div></section></div>'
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
  $('bookPick').onchange = (e) => handlers.book(e.target.value)
  catalog()
}
function unitMarkup(ch, list, isOpen, asPanel = false) {
  const parts =
    '<div class="unit-title">' +
    pixelArt(ch.code, 38) +
    '<div>' +
    '<small>' +
    (courseState.search || courseState.book < 0 ? esc(ch.book) + ' · ' : '') +
    '第 ' +
    ch.num +
    ' 章</small><strong>' +
    esc(ch.title) +
    '</strong></div><span class="unit-count">' +
    (list.every(complete)
      ? icon('check', 15) + ' 已通过'
      : list.filter(complete).length + ' / ' + list.length) +
    '</span></div>'
  const inside =
    '<div class="list">' +
    list.map((s, i) => skillLine(s, i, asPanel)).join('') +
    '</div>' +
    '<div class="actions unitfoot">' +
    btn('查知识点' + icon('search', 16), 'go:' + guidePage(ch.sub, { x: ch.code }), 'text') +
    btn('本章速记' + icon('book', 16), 'memorize:' + ch.code, 'text') +
    btn('章节测试' + icon('arrow', 16), 'chapter:' + ch.code, 'text') +
    '</div>'
  if (asPanel)
    return (
      '<div class="surface unit chapter-panel" data-chapter="' + ch.code + '">' + parts + inside + '</div>'
    )
  return (
    '<details class="surface unit" data-chapter="' +
    ch.code +
    '" ' +
    (isOpen ? 'open' : '') +
    '><summary>' +
    parts +
    icon('down', 16) +
    '</summary>' +
    inside +
    '</details>'
  )
}
const searchNames = {
  P04: '牛二 受力分析 隔离法',
  P05: '曲线运动 渡河问题',
  P06: '向心力 轻绳 轻杆',
  P07: '天体 双星 椭圆',
  P08: '功能关系',
  P10: '匀强电场',
  P11: '电路分析 电阻',
  P18: '带电粒子 磁场 圆心',
  P19: '电磁感应 法拉第',
  P31: '板块模型 动能定理',
  C01: '电解质 离子反应',
  C02: '阿伏加德罗常数 NA',
  C10: '勒夏特列原理',
  C11: '酸碱 滴定 pH Ksp 水解',
  C12: '电化学 放电 电极',
  C14: 'VSEPR 杂化',
  C16: '波谱 核磁共振',
  C18: '官能团 合成 推断',
  C24: '工艺流程 除杂',
}
const modelAliases = {
  'P01-1': '参考物 质点 时间间隔 路程和位移',
  'P01-2': 'vt图 xt图 速度时间图像 加速度方向 运动图像',
  'P02-1': '打点计时器 逐差法 运动学公式 匀加速直线运动',
  'P02-2': '刹车陷阱 追击 追及相遇 追上',
  'P03-2': '动摩擦因数 摩擦力方向',
  'P03-3': '三力平衡 正交分解 绳结 活结',
  'P04-1': '牛顿第二定律 探究加速度与力质量的关系',
  'P04-2': '连接体 电梯 整体法 超重失重',
  'P04-3': '传送带模型 传输带 皮带输送机 水平传送带 共速时间',
  'P04-4': '滑块滑板 长木板 板块模型 叠块',
  'P05-1': '小船过河 最短时间 最短航程',
  'P05-2': '平抛运动 研究平抛运动 空投 水平抛出 斜面平抛',
  'P06-1': '皮带轮 自行车 圆锥摆 火车转弯',
  'P06-2': '绳球 杆球 最高点 过山车',
  'P07-2': '同步卫星 宇宙速度 航天器 轨道转移',
  'P08-1': '汽车启动 恒功率启动 匀加速启动',
  'P08-4': '相对滑动距离 摩擦热',
  'P10-2': '平行板电容器 动态分析',
  'P10-3': '带电粒子在电场中的运动 加速和偏转 类平抛 示波管 电子束',
  'P11-1': '测金属丝电阻率 游标卡尺 螺旋测微器',
  'P11-3': '内接外接 伏安法测电阻 万用表 欧姆表',
  'P12-2': '闭合电路欧姆定律 全电路 最大功率',
  'P12-3': '测电动势和内阻 路端电压',
  'P14-2': '动量守恒定律 弹性碰撞 完全非弹性碰撞',
  'P14-3': '人船问题 反冲 火箭',
  'P15-2': '单摆测重力加速度 周期',
  'P16-1': '振动图像 波动图像 波形图 波速',
  'P17-1': '测玻璃的折射率 光的折射',
  'P18-2': '带电粒子在磁场中的运动 磁偏转 圆形磁场 找圆心',
  'P18-3': '复合场 速度选择器 质谱仪 回旋加速器',
  'P19-1': '右手定则 增反减同 反抗变化',
  'P19-2': '切割磁感线 单棒模型 导轨模型',
  'P24-1': '理想气体状态方程 玻意耳定律 查理定律 盖吕萨克定律',
  'P31-2': '滑板木块模型 木板滑块 滑块滑板 长木板',
  'P32-1': '带电粒子 组合场 电场磁场 串联场',
  'C01-1': '胶体 丁达尔效应 树状分类法',
  'C01-4': '双线桥 单线桥 氧化剂 还原剂 氧还反应',
  'C02-3': '阿伏伽德罗常数 阿伏加德罗 摩尔 物质的量',
  'C02-5': '配制一定物质的量浓度的溶液 容量瓶',
  'C03-1': '亚铁离子 三价铁 检验铁离子',
  'C04-2': '元素周期表 位构性 半径比较',
  'C05-3': '喷泉实验 氨气的制备',
  'C06-2': '锌铜原电池 铜锌原电池 伏打电池 电子流向 盐桥 电能',
  'C06-3': '化学反应速率 化学平衡状态 反应限度',
  'C09-1': '焓变 热化学方程式 键能 能量变化',
  'C10-2': '化学平衡 平衡常数 反应商 三段式 平衡转化率',
  'C10-3': '化学平衡移动 Q与K 浓度商 勒夏特列 平衡图像',
  'C11-3': '电荷守恒 物料守恒 质子守恒 三大守恒 离子浓度排序',
  'C11-4': '酸碱中和滴定 滴定终点 指示剂',
  'C11-5': '难溶电解质 溶度积 沉淀溶解平衡',
  'C12-1': '盐桥 锌铜原电池 丹尼尔电池 电极反应式 燃料电池',
  'C12-2': '锂离子电池 充电电池 交换膜 充放电',
  'C12-3': '电解池 电解原理 电镀 电解精炼',
  'C13-1': '轨道表示式 电子排布式 基态原子',
  'C14-1': '价层电子对互斥模型 杂化轨道 分子空间结构',
  'C15-2': '晶胞计算 均摊法',
  'C16-2': '氢谱 核磁共振氢谱 有机推断',
  'C17-1': '同分异构体 等效氢 一氯代物',
  'C18-3': '有机推断 银氨溶液 银镜反应 醛基',
  'C18-4': '有机推断 酯的水解 耗NaOH',
  'C18-5': '有机合成路线 有机推断 有机物推断 有机合成与推断 逆合成法 逆推法',
  'C20-1': '高分子 单体 加聚反应',
  'C24-1': '工业流程 工艺流程题 浸取',
  'C25-2': '氧化还原滴定 滴定分析 高锰酸钾',
}
const courseIndex = new WeakMap()
function cleanCourseName(value) {
  return String(value)
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\s·、—_⁻,，]+/g, '')
    .replaceAll('图象', '图像')
}
function courseKeywords(s) {
  if (courseIndex.has(s)) return courseIndex.get(s)
  const n = notes[s.id]
  const labNames = labTopics.flatMap((list, i) => (list.includes(s.id) ? [experimentsList[i][1]] : []))
  const head = cleanCourseName(
    [
      s.id,
      s.name,
      modelAliases[s.id] || '',
      ...(modelDecisions[s.id]?.labels || []),
      ...labNames,
      ...guideByLesson(s.id).map((l) => l.name),
    ].join(' ')
  )
  const body = cleanCourseName(
    [
      s.lead,
      s.why,
      s.rule,
      s.trap,
      s.ch.title,
      s.ch.book,
      searchNames[s.code],
      n?.question,
      n?.classroom?.headline,
      n?.classroom?.concepts?.flat().join(' '),
      n?.classroom?.board?.join(' '),
      modelCoaches[s.id]?.first,
      modelDecisions[s.id]?.prompt,
      n?.example,
      n?.steps?.join(' '),
      ...s.qs.map((q) => q.text),
    ].join(' ')
  )
  const index = { head, body }
  courseIndex.set(s, index)
  return index
}
function courseQuery(value) {
  let book = ''
  const raw = String(value)
    .normalize('NFKC')
    .replace(/人教(?:版|社)|普通高中(?:教科书|课程标准实验教科书)?|高中(?=物理|化学)/g, '')
    .replace(/(选择性必修|选择必修|选必|选修|必修)\s*第?\s*([一二三123])\s*册?/g, (_, type, k) => {
      const digit = Number(k) || '一二三'.indexOf(k) + 1
      book = (type === '必修' ? '必修' : '选择性必修') + '一二三'[digit - 1]
      return ' '
    })
    .trim()
    .replace(new RegExp('^' + subjects[ss()] + '(?=\\s|$)'), '')
  return {
    book,
    terms: raw
      .split(/[\s,，、]+/)
      .filter(Boolean)
      .map(cleanCourseName),
  }
}
function courseMatch(s, query) {
  const { head, body } = courseKeywords(s)
  if (query.book && !s.ch.book.replace(/第|册/g, '').startsWith(query.book)) return 0
  if (!query.terms.length) return 1
  if (query.terms.every((t) => head.includes(t))) return 3
  if (query.terms.every((t) => head.includes(t) || body.includes(t))) return 2
  return 0
}
function matchesCourse(s, terms) {
  return !!courseMatch(s, courseQuery(terms.join(' ')))
}
function catalog() {
  chartRoutes.clear()
  const st = courseState
  const query = courseQuery(st.search)
  const viewing = st.book === -2 && !st.search
  const allowed = schoolChapters()
  const chapterList = viewing
    ? allowed
    : Object.values(chapters).filter(
        (ch) => ch.sub === ss() && (st.search || st.book < 0 || ch.i === st.book)
      )
  const plan = lessonPlan()
  // Keep textbook order in the directory. Personalized order belongs to the home map.
  const order = (a, b) => (st.search ? courseMatch(b, query) - courseMatch(a, query) : 0)
  const results = chapterList
    .map((ch) => [
      ch,
      ch.list
        .filter(
          (s) =>
            (!viewing || !s.custom) && (!st.only || s.priority === 1) && (!st.search || courseMatch(s, query))
        )
        .sort(order),
    ])
    .filter(([, list]) => list.length)
  if (st.search) results.sort((a, b) => courseMatch(b[1][0], query) - courseMatch(a[1][0], query))
  const currentBtn = btn(
    `<div>在学范围<small>${plan.filter((t) => t.finished).length} / ${plan.length} 关</small></div>${icon('right', 14)}`,
    'book:-2',
    'book' + (viewing ? ' active' : ''),
    `aria-pressed="${viewing}"`
  )
  $('books').innerHTML =
    currentBtn +
    books[ss()]
      .map(([b], i) => {
        const list = subSkills().filter((s) => s.ch.i === i)
        const n = list.filter(complete).length
        return btn(
          '<div>' +
            esc(b) +
            '<small>' +
            n +
            ' / ' +
            list.length +
            ' 关</small></div>' +
            (n === list.length ? icon('check', 15) : icon('right', 14)),
          'book:' + i,
          (!st.search && i === st.book ? 'active ' : '') + 'book',
          'aria-pressed="' + (!st.search && i === st.book) + '"'
        )
      })
      .join('') +
    btn(
      '全部册次' + icon('right', 14),
      'book:-1',
      'book' + (st.book === -1 && !st.search ? ' active' : ''),
      'aria-pressed="' + (st.book === -1 && !st.search) + '"'
    )
  $('bookPick').value = st.search ? '-1' : String(st.book)
  const map =
    st.map &&
    (st.book >= 0 || (viewing && results.length > 1 && results.length <= 5)) &&
    !st.search &&
    results.length > 0
  document
    .querySelectorAll('.view-toggles button')
    .forEach((b, i) => b.setAttribute('aria-pressed', String(i === 0 ? map : !map)))
  $('bookMap').hidden = !map
  const handouts = st.search
    ? guideResults({ scope: '', target: '', term: st.search, facet: 'all' }).list.length
    : 0
  $('bookHeader').innerHTML = st.search
    ? '<div class="matching flex between"><small>找到 ' +
      results.reduce((a, [, list]) => a + list.length, 0) +
      ' 个考点</small>' +
      (handouts
        ? btn(
            icon('book', 15) + '手册 ' + handouts + ' 条',
            'go:' + guidePage(ss(), { q: st.search.slice(0, 90) }),
            'text'
          )
        : '') +
      btn('清除搜索', 'clearSearch', 'text') +
      '</div>'
    : viewing
      ? '<div class="matching flex between range-matching"><small>在学范围 · ' +
        esc(rangeName(ss(), currentScope())) +
        '</small>' +
        btn(icon('settings', 15) + '调整', 'range', 'text') +
        '</div>'
      : ''
  if (!results.length) {
    $('units').innerHTML = blank(
      '没有匹配的考点',
      '换个关键词或取消重点筛选。',
      '恢复全部课程',
      'resetcourse'
    )
    return
  }
  if (!map) {
    const choose = results.some(([ch]) => ch.code === st.code)
    $('units').innerHTML = results
      .map(([ch, list], j) => unitMarkup(ch, list, st.search || (choose ? ch.code === st.code : j === 0)))
      .join('')
    return
  }
  const chosen = Math.max(
    0,
    results.findIndex(([ch]) => ch.code === st.code)
  )
  const show = (i, update = true) => {
    const [ch, list] = results[i]
    st.code = ch.code
    if (update && !viewing) history.replaceState(null, '', '#/course/' + ch.code)
    $('units').innerHTML = unitMarkup(ch, list, true, true)
  }
  show(chosen, false)
  chartRoutes.mount(
    $('bookMap'),
    results.map(([ch, list]) => ({ name: ch.title, code: ch.code, done: list.every(complete) })),
    chosen,
    Math.max(st.book, 0) + (ss() === 'C' ? 3 : 0),
    show
  )
}
handlers.book = (i) => {
  const st = courseState
  st.book = +i
  st.search = ''
  st.code = st.book === -2 ? recommended()[0].code : null
  $('search').value = ''
  catalog()
  history.replaceState(
    null,
    '',
    '#/course' +
      (st.book === -2 ? '/current' : st.book === -1 ? '/all' : st.map && st.code ? '/' + st.code : '')
  )
}
handlers.clearSearch = () => {
  $('search').value = courseState.search = ''
  catalog()
  $('search').focus()
}
handlers.catalogView = (k) => {
  const st = courseState
  st.map = k === 'map'
  if (st.map) {
    if (st.search) {
      const code = document.querySelector('.unit')?.dataset.chapter
      st.code = code || st.code
      st.book = chapters[st.code]?.i ?? 0
      $('search').value = st.search = ''
    }
    if (st.book === -1 || (st.book === -2 && (schoolChapters().length < 2 || schoolChapters().length > 5)))
      st.book = chapters[st.code]?.i ?? 0
  }
  catalog()
}
handlers.resetcourse = () => {
  courseState = { sub: ss(), book: -1, search: '', only: false, code: null, map: false }
  pages.course()
}
;
// graph-paper.js
'use strict'
// Use the readings saved by the learner. Never draw a nominal model in the fitted data layer.
function fitFmt(v) {
  if (!Number.isFinite(v)) return '—'
  return Math.abs(v) < 1e-9 ? '0' : String(+v.toPrecision(4)).replace(/^-/, '−')
}
function benchAxes(i, s) {
  const spec = (horizontal, vertical, fixed, change, unit, interpret, xy) => ({
    horizontal,
    vertical,
    fixed: fixed.split(' '),
    change,
    unit,
    interpret,
    xy,
  })
  switch (i) {
    case 0:
      return spec(
        't / s',
        'v / (m·s⁻¹)',
        'gap a',
        '移动中心点 B',
        'm/s²',
        '用 AC 长度除以两段总时间估计 v。匀变速运动中，v–t 斜率给出加速度，截距给出初速度。',
        (s, [a, b, c]) => [0.02 * s.n, (c - a) / 1000 / (0.04 * s.gap)]
      )
    case 1:
      return spec(
        s.axis ? '总长 L / m' : '伸长 x / m',
        'F / N',
        'spring',
        '改变砝码质量',
        'N/m',
        s.axis
          ? 'F = kL − kL₀，斜率给出 k。直线与横轴的交点表示此弹簧的自然长度。'
          : '横坐标先减原长，再把厘米换算成米。F = kx 的斜率是劲度系数。',
        (_, [f, l0, l]) => [(l - (s.axis ? 0 : l0)) / 100, f]
      )
    case 3:
      return spec(
        s.axis ? '1/m / kg⁻¹' : '拉力 / N',
        'a / (m·s⁻²)',
        s.axis ? 'F drag' : 'M drag',
        s.axis ? '改变小车质量' : '改变传感器拉力',
        s.axis ? 'N' : 'kg⁻¹',
        s.axis
          ? '加速度对质量倒数的斜率是合力。若仍有阻力，合力比传感器拉力小。'
          : '由位移和时间求出 a = 2x/t²。斜率是质量的倒数，横轴截距可估计剩余阻力。',
        (v, [x]) => [s.axis ? 1 / v.M : v.F, (2 * x) / 100 / 0.36]
      )
    case 4:
      return spec(
        '落差 h / m',
        'ΔEk / m  (J/kg)',
        'a f',
        '改变 B 点位置',
        'm/s²',
        '用 (vB² − vA²)/2 算单位质量的动能增加量。若只有重力做功，斜率应接近 g。阻力耗能会使斜率减小。',
        (_, [h, a, b]) => [h, (b * b - a * a) / 2]
      )
    case 5:
      return spec(
        '间隔 T² / s²',
        '相邻位移差 / m',
        'vx tilt',
        '改变曝光间隔',
        'm/s²',
        '相邻两段竖直位移相减，初速度项消去。位移差与 T² 的比值给出重力加速度。',
        (s, [x, a, b]) => [(s.ms / 1000) ** 2, (b - a) / 100]
      )
    case 6:
      return spec(
        s.mode ? '1/r / m⁻¹' : 'r / m',
        '向心力 / N',
        s.mode ? 'm mode' : 'm w mode',
        '改变转动半径',
        s.mode ? 'N·m' : 'N/m',
        s.mode
          ? '线速度固定。把横轴换成半径倒数，F = mv²/r 就成为线性关系，斜率是 mv²。'
          : '角速度固定时，F = mω²r，斜率是 mω²。力的大小由记录的线速度和半径反算。',
        (s, [r, v]) => [s.mode ? 100 / r : r / 100, ((s.m / 1000) * v * v) / (r / 100)]
      )
    case 7:
      return spec(
        '电压变化量绝对值 / V',
        '转移电量 / mC',
        'mode R C',
        '改变计时器位置',
        'mF',
        '由 Q = C|ΔU| 得斜率为电容，1 mC/V = 1 mF。若多个时刻电压已接近同一极限，改在前段取点。',
        (s, [v, t, q]) => [s.mode ? 6 - v : v, q]
      )
    case 9:
      return spec(
        'I / A',
        'U / V',
        'L wire mode',
        '改变端电压',
        'Ω',
        s.mode
          ? '内接时电压表量到金属丝和电流表总电压。斜率比金属丝电阻大。'
          : '外接时电流表示数包括电压表支路。斜率给出并联电阻，比金属丝电阻小。',
        (_, [v, i]) => [i, v]
      )
    case 11:
      return spec(
        'I / A',
        'U / V',
        'leak cell',
        '改变负载电阻',
        'Ω',
        '从 U = E − Ir 读出斜率为 −r，截距为 E。若电压表有分流，读出的是表观值。尽量选相距较远的点。',
        (_, [i, v]) => [i, v]
      )
    case 13:
      return spec(
        '摆长 L / m',
        'T² / s²',
        'n angle delay',
        '改变悬点到球顶的距离',
        's²/m',
        '摆长要加球半径。用总时间除以完整周期数，再平方。小角度时可由 g ≈ 4π²/斜率 求 g，计时误差和过大摆角会影响结果。',
        (s, [l, n, t]) => [(l + 2) / 100, (t / s.n) ** 2]
      )
    case 14:
      return spec(
        'sin r',
        'sin i',
        'glass',
        '改变入射角，每次先移动至重合',
        '',
        '取角度的正弦值后再作图。空气折射率近似为 1，斜率估计玻璃折射率。针位取整会带来误差。',
        (_, [a, r], row) =>
          row.values[2]?.[1] === '已对齐'
            ? [Math.sin((r * Math.PI) / 180), Math.sin((a * Math.PI) / 180)]
            : null
      )
    case 15:
      return spec(
        '屏距 L / m',
        '亮纹间距 / mm',
        'd light n',
        '改变双缝到屏的距离',
        'mm/m',
        'Δx = λL/d，先将测微目镜读数差除以 N − 1。此图斜率的数值乘缝距的毫米数，再乘 1000，得到波长的纳米数。',
        (s, [a, b]) => [s.L, (b - a) / (s.n - 1)]
      )
    case 17:
      return spec(
        'n₂ / n₁',
        'U₂ / U₁',
        'a U loss',
        '改变副线圈抽头',
        '',
        '理想情况下两组比值相等，斜率约为 1。漏磁会使副线圈获得的磁通量变化减小。',
        (s, [u, v]) => [s.b / s.a, v / u]
      )
    case 20:
      return spec(
        '1/V / mL⁻¹',
        'p / kPa',
        'speed',
        '缓慢压缩改变体积，或快压后等待热平衡',
        'kPa·mL',
        '总体积包括气管内的 2 mL。对同一份气体，等温时 pV 为常量，斜率给出 pV。未恢复室温的数据不纳入此图。',
        (s, [v, p, t]) => (!s.speed || s.t >= 60 || s.v === 40 ? [1 / v, p] : null)
      )
    case 30:
      return spec(
        '电量 Q / C',
        '示数变化 / mg',
        'cathode wet amps',
        '只改通电时间，再通电称量',
        'mg/C',
        '纵轴为示数减去 5.000 g 后的毫克数。析出与溶解对应相反的斜率。恒定的残液质量会抬高截距。',
        (s, [q, m]) => [q, 1000 * (m - 5)]
      )
  }
}
function benchFit(index, rows) {
  if (!rows.length) return
  const ref = rows[0].snapshot.fields
  const axes = benchAxes(index, ref)
  if (!axes) return
  const points = []
  for (const [i, row] of rows.entries()) {
    const s = row.snapshot.fields
    if (!axes.fixed.every((k) => s[k] === ref[k])) continue
    const vector = axes.xy(
      s,
      row.values.map((pair) => parseFloat(pair[1])),
      row
    )
    if (!vector || !vector.every((v) => Number.isFinite(v) && Math.abs(v) < 1e8)) continue
    const [x, y] = vector
    if (!points.some((p) => Math.abs(p.x - x) < 1e-10)) points.push({ x, y, n: rows.length - i })
  }
  // Distinct, eligible observations. The newest reading defines control variables.
  points.sort((a, b) => a.x - b.x)
  const n = points.length
  if (n < 2) return { axes, points }
  const mean = (key) => points.reduce((v, p) => v + p[key], 0) / n
  const x0 = mean('x'),
    y0 = mean('y')
  const sum = (fn) => points.reduce((v, p) => v + fn(p.x, p.y), 0)
  const slope = sum((x, y) => (x - x0) * (y - y0)) / sum((x) => (x - x0) ** 2)
  const intercept = y0 - slope * x0
  if (!Number.isFinite(slope) || !Number.isFinite(intercept)) return
  return { axes, points, slope, intercept }
}

function dataPlot({ points, axes, slope, intercept }) {
  const { t, l, o, pic, teal, ink, gray, rust, white } = plateKit
  const x1 = points[0].x,
    x2 = points.at(-1).x
  const yvals = [...points.map((p) => p.y), ...[x1, x2].map((x) => slope * x + intercept)]
  const y1 = Math.min(...yvals),
    y2 = Math.max(...yvals)
  const pad = Math.max(Math.abs(y1) * 1e-7, (y2 - y1) * 0.05, 1e-6)
  const bottom = y1 === 0 ? 0 : y1 - pad,
    top = y2 + pad
  const X = (x) => 67 + (252 * (x - x1)) / (x2 - x1)
  const Y = (y) => 160 - (129 * (y - bottom)) / (top - bottom)
  const short = (v) => (Math.abs(v) > 0 && Math.abs(v) < 1e-3 ? v.toExponential(1) : fitFmt(v))
  let g = t(9, 17, axes.vertical, ink, 13, 'start') + t(348, 203, axes.horizontal, ink, 13, 'end')
  for (let j = 0; j < 5; j++) {
    const x = x1 + ((x2 - x1) * j) / 4
    const v = bottom + ((top - bottom) * j) / 4
    g += l(X(x), 29, X(x), 160, '#d6e7e2', 1) + l(54, Y(v), 339, Y(v), '#d6e7e2', 1)
    if (j % 2 === 0) g += t(X(x), 179, short(x), gray, 12) + t(48, Y(v) + 4, short(v), gray, 12, 'end')
  }
  g += l(54, 29, 54, 160, gray, 1.3) + l(54, 160, 339, 160, gray, 1.3)
  g += l(X(x1), Y(slope * x1 + intercept), X(x2), Y(slope * x2 + intercept), teal, 2)
  for (const { x, y } of points) g += o(X(x), Y(y), 4.5, rust, white)
  return pic(
    `实测点与直线。横坐标 ${axes.horizontal}，纵坐标 ${axes.vertical}。${points.map(({ x, y, n }) => `第 ${n} 组 (${fitFmt(x)}, ${fitFmt(y)})`).join('，')}`,
    g,
    211
  )
}
function recordedPlot(index, rows, print = false) {
  const fit = benchFit(index, rows)
  if (!fit) return ''
  const { axes, slope, intercept, points } = fit
  const hint = `${axes.change}，其他条件不变。`
  if (points.length < 2)
    return print
      ? ''
      : `<p class="data-reminder">${icon('graph', 16)}<span>${esc(hint)}记录两组不同的横坐标后，在这里查看自己的图线。</span></p>`
  const reading = `<b>斜率约为 ${fitFmt(slope)} ${esc(axes.unit)}</b><span>纵截距约为 ${fitFmt(intercept)}</span>
   <p>${esc(axes.interpret)}</p>`
  const graph = dataPlot(fit)
  const summary = `取第 ${points
    .map((p) => p.n)
    .sort((a, b) => a - b)
    .join(
      '、'
    )} 组${points.length === 2 ? '两点连线' : '做最小二乘直线拟合'}。${points.length === 2 ? '增加取点能检查是否接近直线。' : '图线仅覆盖取点范围。'}`
  const shownGraph = typeof pixelFigures !== 'undefined' ? pixelFigures.transform(graph) : graph
  return `<section class="saved-graph">
 <div>${print ? shownGraph : figureFrame(shownGraph, '放大本次记录的图线')}</div>
 <div><h3>我的数据图</h3>
 <p>${esc(summary)}</p>
 ${points.length < rows.length ? '<p class="data-limit">按最新一组的条件筛选，排除条件不符、读数未就绪或横坐标重复的组。</p>' : ''}
 ${print ? `<div class="fit-solution">${reading}</div>` : `<details class="fit-steps"><summary>试算斜率后核对${icon('down', 16)}</summary><div class="fit-solution">${reading}</div></details>`}
 </div></section>`
}
;
// lab-records.js
'use strict'
// A saved measurement contains text and typed controls only. No imported HTML.
const labNotes = (key) => (/^lab-\d{1,2}$/.test(key) ? experimentsList[Number(key.split('-')[1])] : null)
const labMemoKey = (index) => 'lab-' + index
function labAnswer(entry, task, choice) {
  const old = entry.test
  return {
    choice,
    tries: (old?.tries || 0) + 1,
    day: today(),
    passed: !!old?.passed || old?.choice === task.key || choice === task.key,
  }
}
function validBenches(benches) {
  if (benches === undefined) return true
  const map = (o) => o && typeof o === 'object' && !Array.isArray(o)
  const line = (t) => typeof t === 'string' && t.length <= 580
  const pairs = (a) =>
    Array.isArray(a) && a.length <= 14 && a.every((p) => Array.isArray(p) && p.length === 2 && p.every(line))
  const small = (x) => typeof x === 'boolean' || (Number.isFinite(x) && Math.abs(x) < 1e5)
  const state = (o) => map(o) && Object.keys(o).length <= 12 && Object.values(o).every(small)
  const variable = (v) =>
    small(v) ||
    v === null ||
    state(v) ||
    (Array.isArray(v) &&
      v.length <= 10 &&
      v.every((t) => small(t) || ['氯化钡', '氢氧化钠', '碳酸钠', '过滤', '盐酸'].includes(t)))
  return (
    map(benches) &&
    Object.entries(benches).every(([id, b]) => {
      if (!experimentsList[id] || !/^\d{1,2}$/.test(id) || !map(b)) return false
      const frame = (f) =>
        map(f) &&
        state(f.fields) &&
        (+id < 21 ||
          (typeof f.action === 'string' &&
            /^[A-Za-z0-9]+$/.test(f.action) &&
            Array.isArray(f.vars) &&
            f.vars.every(variable) &&
            typeof f.passed === 'boolean'))
      return (
        (!b.live || frame(b.live)) &&
        (b.draft === undefined || (typeof b.draft === 'string' && b.draft.length <= 96)) &&
        (b.solved === undefined || typeof b.solved === 'boolean') &&
        (b.touched === undefined || Number.isSafeInteger(b.touched)) &&
        (b.test === undefined ||
          (map(b.test) &&
            [0, 1, 2].includes(b.test.choice) &&
            (b.test.passed === undefined || typeof b.test.passed === 'boolean') &&
            Number.isSafeInteger(b.test.day) &&
            Number.isSafeInteger(b.test.tries))) &&
        Array.isArray(b.rows) &&
        b.rows.length <= 6 &&
        b.rows.every(
          (r) =>
            map(r) &&
            pairs(r.controls) &&
            pairs(r.values) &&
            line(r.note) &&
            frame(r.snapshot) &&
            Number.isSafeInteger(r.day)
        )
      )
    })
  )
}
function labLog(index) {
  return (db.benches[index] ??= { rows: [] })
}
function saveLabStep(index, live, draft = '', solved = false) {
  const book = labLog(index)
  book.touched = Date.now()
  book.live = live
  if (index < 21) book.draft = draft.slice(0, 96)
  book.solved = solved
  save()
}
function recordLabRow(index, controls, values, note, snapshot) {
  const book = labLog(index)
  const row = {
    controls: controls.map((p) => p.map(String)),
    values: values.map((p) => p.map(String)),
    note: String(note || ''),
    snapshot,
    day: today(),
  }
  const key = (r) => JSON.stringify([r.controls, r.values, r.note])
  const duplicate = book.rows.findIndex((r) => key(r) === key(row))
  if (duplicate > -1) book.rows.splice(duplicate, 1)
  book.rows.unshift(row)
  book.rows.length = Math.min(book.rows.length, 6)
  book.touched = Date.now()
  save()
  return duplicate === 0 ? '这组读数已记录' : '已将这组读数存入实验记录'
}
function compareReadings(rows, against) {
  const baseline = rows[against],
    current = rows[0]
  // Metrics from different apparatus modes need not have the same meaning. Join by name.
  function cells(name) {
    const newest = new Map(current[name]),
      older = new Map(baseline[name])
    return [...new Set([...newest.keys(), ...older.keys()])].map((k) => [k, newest.get(k), older.get(k)])
  }
  const differences = cells('controls').filter(([, a, b]) => a !== b)
  const readings = cells('values')
  const print = (lines) =>
    lines
      .map(
        ([k, a, b]) => `<tr><th scope="row">${esc(k)}</th>
      <td ${a !== b ? 'class="different"' : ''}>${esc(a ?? '—')}</td><td>${esc(b ?? '—')}</td></tr>`
      )
      .join('')
  return `<div class="measurement-comparison">
      <div class="compare-choices"><b>数据对照</b>
       <label>用最新一组对比 <select id="compareAgainst">${rows
         .slice(1)
         .map(
           (_, j) =>
             `<option value="${j + 1}" ${j + 1 === against ? 'selected' : ''}>第 ${rows.length - j - 1} 组</option>`
         )
         .join('')}</select></label></div>
       <table><thead><tr><th scope="col">比较项</th><th scope="col">第 ${rows.length} 组</th><th scope="col">第 ${rows.length - against} 组</th></tr></thead><tbody>
        ${print(differences)}${print(readings)}</tbody></table>
       <p>${differences.length > 1 ? '有多项设置发生变化，解释原因前先检查控制变量。' : differences.length ? '比较时留意「' + esc(differences[0][0]) + '」的变化，并核对两次操作过程。' : '两次设置相同。检查操作先后、样品状态和读数是否不同。'}</p></div>`
}
function labRowList(rows, allowRestore = true) {
  return rows
    .map(
      (r, i) => `<div class="ph-item reading-entry">
      <div><b>第 ${rows.length - i} 组</b> ${esc(r.controls.map(([k, v]) => k + ' ' + v).join(' · '))}
      <strong>${esc(r.values.map(([k, v]) => k + ' ' + v).join('　'))}</strong><span>${esc(r.note)}</span></div>
      ${allowRestore ? `<button type="button" class="btn" data-restore-row="${i}" data-ph-op="return${i}">恢复</button>` : ''}</div>`
    )
    .join('')
}
function labRows(el, index, restore, against = 1) {
  const rows = labLog(index).rows
  const count = $('readingsCount')
  if (count) count.textContent = rows.length ? '实验记录 · ' + rows.length : '实验记录'
  if (!rows.length) {
    el.innerHTML = ''
    return
  }
  el.innerHTML = `<div class="rowhead"><h3>${pixelArt('pencil', 24)}实验记录</h3><small>本机保留最近 6 组</small></div>
      ${rows.length > 1 ? compareReadings(rows, against) : ''}
      ${recordedPlot(index, rows)}
      <div class="all-observations">${labRowList(rows)}</div>`
  const select = el.querySelector('#compareAgainst')
  if (select)
    select.onchange = () => {
      labRows(el, index, restore, +select.value)
      el.querySelector('#compareAgainst').focus({ preventScroll: true })
    }
  for (const b of el.querySelectorAll('[data-restore-row]'))
    b.onclick = () => {
      const i = +b.dataset.restoreRow
      restore(rows[i].snapshot)
      if ($('practical').isConnected) $('practical').scrollIntoView({ block: 'start' })
      toast('已恢复第 ' + (rows.length - i) + ' 组的实验条件。')
    }
}
;
// handout.js
'use strict'
// Browsers paginate normal elements reliably. Never print a scrollable dialog or the hidden app behind it.
function paperPreview(label, topic, body, extra = '') {
  const sheet = `<article class="paper-sheet"><header><b>${pixelArt('book', 26)}理化岛　/　${esc(topic)}</b><span>${esc(new Date().toLocaleDateString('zh-CN'))}</span></header>${body}</article>`
  pop(
    label,
    `<div class="paper-bar">${extra}<button type="button" id="printHandout" class="btn primary">${icon('sheet', 16)}打印或存为 PDF</button></div><div class="paper-preview">${sheet}</div>`
  )
  $('modal').classList.add('preview-modal')
  $('printHandout').onclick = () => {
    const copy = document.createElement('div')
    $('paperCopy')?.remove()
    copy.id = 'paperCopy'
    copy.innerHTML = sheet
    document.body.append(copy)
    // window.print() runs in this task, before the observer's microtask.
    // Typeset the print copy synchronously so formulas never print as raw TeX.
    if (typeof typesetMath === 'function') typesetMath(copy)
    const remove = () => copy.remove()
    window.addEventListener('afterprint', remove, { once: true })
    $('modal').addEventListener('close', remove, { once: true })
    window.print()
  }
}
function labReport(index) {
  index = +index
  const [, name, test, principle, trap] = experimentsList[index]
  const { rows = [], test: challenge } = db.benches[index] || {}
  const check = benchChecks[index]
  const note = db.journal[labMemoKey(index)]
  const prompt = challenge
    ? `<h3>考场追问</h3><p>${esc(check.prompt)}</p><p>我的选择　${esc(check.options[challenge.choice])}</p>
    <p>参考　${esc(check.options[check.key])}。${esc(check.explanation)}</p>`
    : ''
  paperPreview(
    '实验报告',
    subjects[ss()] + ' · 模拟实验',
    `
    <h2>${esc(name)}</h2>
    <p>${esc(test)}</p>
    <h3>数据与现象</h3>
    ${rows.length ? labRowList(rows, false) : '<div class="writing-area"></div>'}
    ${recordedPlot(index, rows, true)}
    <h3>我的结论</h3>
    ${note ? `<p class="written">${esc(note.text)}</p>` : '<div class="writing-area"></div>'}
    <h3>原理与易错点</h3>
    <p>${esc(principle)}</p><p>${esc(trap)}</p>${prompt}
    <footer>本页基于教学模型。真实实验请在教师指导下完成。</footer>`
  )
}
handlers.labReport = labReport
;
// labs.js
'use strict'
const stations = {
  drop: ['P', '断桥空投', 'P05', /平抛/],
  conveyor: ['P', '传送带临界', 'P04', /传送带/],
  tank: ['C', '除镁与过量', 'C01', /离子方程/],
  balance: ['C', '沉淀与平衡', 'C11', /沉淀/],
}
function labFor(s) {
  if (s.code === 'C10') return 'balance'
  return Object.keys(stations).find((k) => stations[k][2] === s.code && stations[k][3].test(s.name))
}
function labLinks(k) {
  const [, n, code, re] = stations[k],
    s = chapters[code].list.find((s) => re.test(s.name))
  return (
    (s ? btn('练习 · ' + esc(s.name) + icon('arrow'), 'learn:' + s.id, 'text') : '') +
    (k === 'balance' ? btn('练习 · 平衡移动' + icon('arrow'), 'learn:C10-3', 'text') : '')
  )
}
const labInfo = {
  drop: '调初速度，让包裹落在桥对岸',
  conveyor: '比较皮带速度，找到摩擦反向的条件',
  tank: '滴加碱液，找出恰好除尽镁离子的用量',
  balance: '控制 pH 除铁，或压缩气体观察平衡',
}
// Small, original cross-sections of each puzzle. The simulation uses its own labelled axes.
function stationScene(k) {
  const r = (x, y, w, h, color) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}"/>`
  const ink = '#234553',
    wood = '#ac6247',
    sun = '#ffc65a',
    shell = '#fff6d9',
    coral = '#e26948',
    teal = '#287973',
    mint = '#7ccd9d',
    foam = '#ddf7ec'
  const bar = (x, y, w, h, c) => r(x, y, w, h, ink) + r(x + 1, y + 1, w - 2, h - 2, c)
  const box = (x, y) =>
    bar(x, y, 10, 9, sun) +
    r(x + 1, y + 7, 8, 1, wood) +
    r(x + 4, y + 1, 2, 3, shell) +
    r(x + 2, y + 5, 3, 1, wood)
  let picture =
    r(0, 0, 72, 36, '#d5eeef') +
    r(48, 4, 18, 2, '#f4fff3') +
    r(55, 2, 6, 2, '#f4fff3') +
    r(10, 9, 11, 2, '#f4fff3')
  if (k === 'drop') {
    picture +=
      r(0, 28, 72, 8, '#64b5bd') +
      r(0, 26, 72, 2, '#b1e6df') +
      r(0, 16, 19, 20, teal) +
      r(0, 14, 22, 4, ink) +
      r(0, 12, 22, 3, mint) +
      r(53, 27, 19, 9, teal) +
      r(50, 26, 22, 3, ink) +
      r(50, 24, 22, 2, mint) +
      r(41, 29, 6, 1, shell) +
      r(24, 33, 8, 1, shell) +
      r(61, 10, 1, 14, ink) +
      r(62, 10, 7, 4, coral) +
      r(62, 14, 5, 1, coral)
    for (let j = 0; j < 8; j++) picture += r(22 + 4 * j, 6 + Math.floor(j * j * 0.32), 2, 2, ink)
    picture += box(29, 4)
  } else if (k === 'conveyor') {
    picture +=
      r(0, 28, 72, 8, '#a9cebb') +
      r(0, 28, 72, 2, '#83b291') +
      r(8, 23, 3, 8, ink) +
      r(59, 23, 3, 8, ink) +
      bar(5, 17, 61, 9, teal)
    for (let j = 0; j < 6; j++) picture += bar(7 + j * 10, 18, 7, 7, foam) + r(10 + j * 10, 20, 1, 3, ink)
    picture +=
      box(19, 8) + box(31, 8) + r(45, 11, 12, 2, coral) + r(55, 9, 2, 6, coral) + r(57, 10, 2, 4, coral)
  } else {
    picture =
      r(0, 0, 72, 36, '#f7e8c8') +
      r(0, 29, 72, 7, '#c18561') +
      r(0, 30, 72, 1, '#e8b875') +
      r(12, 0, 1, 20, '#efdebc') +
      r(50, 0, 1, 20, '#efdebc')
    for (const [x, y, c] of [
      [6, 14, mint],
      [49, 8, coral],
    ]) {
      picture +=
        bar(x, y, 12, 29 - y, foam) +
        r(x + 2, y + 5, 8, 21 - y, c) +
        r(x + 3, y + 6, 1, 3, shell) +
        r(x - 1, y, 14, 2, ink) +
        r(x + 3, y - 4, 6, 4, ink) +
        r(x + 4, y - 3, 4, 2, wood)
    }
    if (k === 'tank') {
      picture +=
        bar(24, 10, 19, 19, foam) +
        r(25, 10, 17, 2, foam) +
        r(26, 20, 15, 7, '#5cbbc6') +
        r(29, 0, 8, 6, ink) +
        r(30, 0, 6, 5, '#768fd2') +
        r(32, 5, 2, 3, ink) +
        r(32, 13, 2, 3, teal) +
        r(31, 15, 4, 2, teal)
      for (let j = 0; j < 5; j++) picture += r(27 + j * 3, 25 - (j % 2), 2, 2, shell)
    } else {
      picture +=
        bar(21, 7, 24, 22, foam) +
        r(30, 0, 5, 8, ink) +
        r(23, 8, 20, 6, '#c3e2dc') +
        r(23, 14, 20, 3, ink) +
        r(23, 17, 20, 10, '#f69850')
      for (let j = 0; j < 5; j++) picture += r(25 + j * 3, 19 + (j % 2) * 4, 2, 2, wood)
    }
  }
  return `<svg viewBox="0 0 72 36" shape-rendering="crispEdges" aria-hidden="true">${picture}</svg>`
}
const labFilters = {}
pages.lab = (k, index) => {
  if (k === 'experiment' && Number.isInteger(+index) && experimentsList[+index]) return practicalPage(+index)
  const labs = Object.keys(stations).filter((i) => stations[i][0] === ss())
  if (labs.includes(k)) {
    $('app').innerHTML =
      `<div class="lessontrail">${btn(icon('back', 16) + '实验室', 'go:lab', 'text muted')}${btn(stations[labs.find((i) => i !== k)][1] + icon('arrow', 16), 'go:lab/' + labs.find((i) => i !== k), 'text')}</div>` +
      title(stations[k][1], labInfo[k]) +
      `<div class="surface labcard"><div id="station"></div><div class="actions lablinks">${labLinks(k)}</div></div>` +
      (currentRun() ? `<div class="actions sect">${action('继续上次训练', 'resume')}</div>` : '')
    if (k === 'conveyor') setupConveyor($('station'))
    else if (k === 'balance') setupBalance($('station'))
    else setupIsland($('station'), k === 'tank')
    return
  }
  labCollection(labs)
}
function labCollection(labs) {
  const sub = ss(),
    st = (labFilters[sub] ??= { search: '', state: 'all', family: '' })
  const list = experimentsList
    .map(([code, name, test, desc, trap], i) => ({ code, name, test, desc, trap, i, ...benchChecks[i] }))
    .filter((t) => t.code[0] === sub)
  const done = (l) => !!db.practicalDone[l.i],
    checked = (l) => !!db.experiments[l.i],
    answered = (l) => db.benches[l.i]?.test?.choice === l.key
  const pending = list.filter((l) => !done(l)),
    resume = pending
      .filter((l) => db.benches[l.i]?.live)
      .sort((a, b) => db.benches[b.i].touched - db.benches[a.i].touched)[0]
  const next = resume || pending[0] || list.find((l) => !answered(l) || !checked(l))
  const families = [...new Set(list.map((l) => l.family))]
  $('app').innerHTML =
    title(
      subjects[sub] + '实验室',
      '',
      next
        ? btn(
            pixelArt('lab' + next.i, 34) +
              `<span>${resume ? '接着做' : done(next) ? '去复盘' : '下一项实验'}<b>${esc(next.name)}</b></span>` +
              icon('arrow'),
            'go:lab/experiment/' + next.i,
            'bench-resume'
          )
        : ''
    ) +
    `<div id="labStats"></div>
   <div class="station-links">${labs.map((k) => btn(stationScene(k) + `<div><b>${esc(stations[k][1])}${icon('right', 16)}</b><span>${labInfo[k]}</span></div>`, 'go:lab/' + k, 'station-link')).join('')}</div>
   <section class="bench-directory">
    <div class="rowhead"><h2>必做实验 <small id="labTotal" aria-live="polite"></small></h2>
    <div class="lab-find"><label class="search">${icon('search')}<input type="search" id="labSearch" aria-label="搜索实验" placeholder="搜实验、仪器或方法" value="${esc(st.search)}"></label>
    <select id="labFilter" aria-label="筛选实验进度">
      ${Object.entries({
        all: '全部进度',
        start: '待模拟',
        test: '待答对追问',
        check: '待复盘',
        notes: '有记录',
      })
        .map(([v, title]) => `<option value="${v}" ${v === st.state ? 'selected' : ''}>${title}</option>`)
        .join('')}
    </select></div></div>
    <div class="bench-layout"><aside><div class="lab-families">${['', ...families].map((f, i) => `<button type="button" data-family="${f}" aria-pressed="${st.family === f}">${esc(f || '全部实验')}<span>${f ? list.filter((l) => l.family === f).length : list.length}</span></button>`).join('')}</div></aside>
    <div id="labList" class="surface"></div></div></section>
    <p class="examfoot">实验中的数值和现象来自教学模型。真实实验请在学校实验室按教师指导完成。</p>
    ${currentRun() ? `<div class="actions sect">${action('继续上次训练', 'resume')}</div>` : ''}`
  const status = (l) =>
    [
      done(l) && '已模拟',
      answered(l) ? '追问正确' : db.benches[l.i]?.test && '待订正',
      checked(l) && '已复盘',
    ]
      .filter(Boolean)
      .join(' · ')
  function stats() {
    $('labStats').innerHTML = [
      ['已模拟', done],
      ['追问正确', answered],
      ['已复盘', checked],
    ]
      .map(([label, test]) => `<span>${label} <b>${list.filter(test).length}</b> / ${list.length}</span>`)
      .join('')
  }
  function row(l) {
    return `<div class="bench-item"><details class="recap"><summary>${pixelArt('lab' + l.i, 40)}
      <div><strong>${esc(l.name)}</strong><small>${esc(l.method)}<em id="labtag${l.i}">${status(l)}</em></small></div>${icon('down', 16)}</summary>
      <p>${esc(l.test)}</p>
      <details class="memo"><summary>核对实验思路${icon('down', 16)}</summary><p>${esc(l.desc)}</p><div class="formula">${esc(l.trap)}</div>
        <div class="flex between"><label class="toggle"><input type="checkbox" class="labcheck" value="${l.i}" ${checked(l) ? 'checked' : ''}>已复盘</label>
        ${btn('知识讲解' + icon('book', 16), 'go:lesson/' + labTopics[l.i][0], 'text')}</div>
      </details></details>
      ${btn((done(l) ? '重做' : db.benches[l.i]?.live ? '继续' : '进入') + icon('right', 16), 'go:lab/experiment/' + l.i, 'text', `aria-label="${esc('进入实验 · ' + l.name)}"`)}</div>`
  }
  const normalize = (word) => word.normalize('NFKC').toLowerCase().replace(/\s+/g, '')
  function show() {
    const query = normalize(st.search),
      visible = list.filter(
        (l) =>
          (!st.family || st.family === l.family) &&
          (!query ||
            normalize([l.name, l.method, l.test, l.desc, l.trap, l.prompt, l.family].join(' ')).includes(
              query
            )) &&
          (st.state === 'all' ||
            (st.state === 'start' && !done(l)) ||
            (st.state === 'test' && !answered(l)) ||
            (st.state === 'check' && !checked(l)) ||
            (st.state === 'notes' && (db.benches[l.i]?.rows.length || db.journal[labMemoKey(l.i)])))
      )
    $('labTotal').textContent = visible.length + ' 项'
    $('labList').innerHTML = visible.length
      ? visible.map(row).join('')
      : `<div class="blank"><h3>没有符合条件的实验</h3><button type="button" class="text" id="resetLabs">查看全部实验${icon('arrow')}</button></div>`
    if ($('resetLabs'))
      $('resetLabs').onclick = () => {
        delete labFilters[sub]
        labCollection(labs)
        $('labSearch').focus()
      }
    for (const el of document.querySelectorAll('.labcheck')) {
      el.onchange = () => {
        db.experiments[el.value] = el.checked
        save()
        $('labtag' + el.value).textContent = status(list.find((l) => l.i === +el.value))
        stats()
      }
    }
    for (const el of document.querySelectorAll('[data-family]'))
      el.setAttribute('aria-pressed', el.dataset.family === st.family)
  }
  $('labSearch').oninput = (e) => {
    st.search = e.target.value
    show()
  }
  $('labFilter').onchange = (e) => {
    st.state = e.target.value
    show()
  }
  for (const b of document.querySelectorAll('[data-family]'))
    b.onclick = () => {
      st.family = b.dataset.family
      show()
    }
  stats()
  show()
}

function setupIsland(el, chem) {
  const conf = chem
    ? {
        title: '恰好除去 3 mmol 镁离子',
        given:
          '已知氢氧化镁难溶。向氯化镁溶液中加 NaOH，按完全沉淀计算，忽略其他反应。黄圆与绿方依次表示 1 mmol 镁离子、1 mmol 氢氧根。',
        predict: '加入 4 mmol NaOH，哪种离子会剩余？',
        opts: ['Mg²⁺', 'OH⁻', '都不剩'],
        right: 0,
        lab: '加入 NaOH',
        unit: 'mmol',
        min: 2,
        max: 10,
        step: 2,
        initial: 4,
        play: '混合',
        why: 'Mg²⁺ + 2OH⁻ → Mg(OH)₂↓。每消耗 2 mmol 氢氧根才能沉淀 1 mmol 镁离子。沉淀量达到上限后，继续加碱只会增加剩余的氢氧根。',
      }
    : {
        title: '把补给箱送上接收台',
        given:
          '补给箱从平台水平飞出，落差 20 m，目标中心在水平前方 30 m。箱子看作质点，忽略空气阻力，g 取 10 m/s²。',
        predict: '只增大水平初速度，飞到接收面高度需要的时间怎样变？',
        opts: ['变长', '不变', '变短'],
        right: 1,
        lab: '水平初速度',
        unit: 'm/s',
        min: 5,
        max: 22,
        step: 1,
        initial: 10,
        play: '投放',
        why: '竖直初速度为零，下落 20 m 所需时间 t = √(2h/g) = 2 s，与水平初速度无关。水平方向无加速度，射程 x = v₀t。',
      }
  el.innerHTML =
    '<div class="scene"><div><canvas width="320" height="140" id="island" aria-label="' +
    conf.title +
    '"></canvas><p>' +
    conf.given +
    '</p><div id="observations"></div></div><div><h2>' +
    conf.title +
    '</h2><p>' +
    conf.predict +
    '</p><div class="actions opts">' +
    conf.opts.map((a, i) => '<button class="btn" data-pred="' + i + '">' + a + '</button>').join('') +
    '</div><p id="prediction" role="status"></p><label class="flex between" for="variable">' +
    conf.lab +
    '<b id="vval"></b></label><input id="variable" type="range" min="' +
    conf.min +
    '" max="' +
    conf.max +
    '" step="' +
    conf.step +
    '" value="' +
    conf.initial +
    '"><div class="actions"><button class="btn primary" id="trial">' +
    conf.play +
    '</button><span class="muted" id="readout" role="status">先预测，后验证。</span></div><div id="insight"></div></div></div>'
  const can = $('island'),
    g = can.getContext('2d')
  const ink = '#19354b',
    navy = '#25526a',
    gold = '#ffd46c',
    cream = '#fff5cf',
    teal = '#188e87',
    mint = '#72e6bb',
    ruby = '#f55548',
    brown = '#81413e',
    rust = '#bd623e'
  let seed
  function rand(n) {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return Math.floor((n * seed) / 4294967296)
  }
  function box(x, y, w, h, c) {
    g.fillStyle = c
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h))
  }
  function line(x, y, ex, ey, c, w = 1) {
    let n = Math.ceil(Math.max(Math.abs(ex - x), Math.abs(ey - y), 1))
    for (let i = 0; i <= n; i++) box(x + ((ex - x) * i) / n, y + ((ey - y) * i) / n, w, w, c)
  }
  function dot(x, y, r, c) {
    for (let i = -r; i <= r; i++) {
      let a = Math.round(Math.sqrt(r * r - i * i))
      box(x - a, y + i, 2 * a + 1, 1, c)
    }
  }
  function cloud(x, y, k) {
    for (let [a, b, w, h] of [
      [0, 0, 32, 2],
      [5, -3, 24, 4],
      [8, -6, 9, 4],
      [11, -8, 4, 3],
      [16, -4, 7, 4],
      [24, -2, 5, 4],
      [34, 1, 5, 1],
    ])
      box(x + a * k, y + b * k, w * k, h * k, '#fff6d8')
    box(x + 3 * k, y + 2 * k, 23 * k, k, '#ffe4ba')
  }
  function blade(x, y, s) {
    box(x - 1, y, 3, s + 10, '#e6f7ed')
    box(x + 1, y, 1, s + 10, '#82b5b5')
    for (let i = 0; i < 3; i++) {
      let a = 2.094 * i + 0.3
      line(x, y, x + s * Math.cos(a), y + s * Math.sin(a), cream, 2)
      line(x, y, x + s * 0.58 * Math.cos(a), y + s * 0.58 * Math.sin(a), '#cae3de', 1)
    }
    dot(x, y, 2, navy)
    box(x, y, 1, 1, cream)
  }
  function sky() {
    seed = 76
    for (let [h, c] of [
      [140, '#66c6e6'],
      [14, '#76d3ea'],
      [25, '#8adbed'],
      [36, '#a2e4eb'],
      [45, '#bcebe6'],
      [54, '#ffe7bf'],
      [71, '#fdd29e'],
    ])
      box(0, h === 140 ? 0 : h, 320, 140, c)
    dot(253, 30, 17, '#ffedaa')
    dot(253, 30, 14, '#fff9cd')
    cloud(86, 22, 1)
    cloud(149, 47, 2)
    cloud(218, 42, 1)
    cloud(279, 27, 1)
    cloud(-16, 26, 2)
    cloud(58, 55, 1)
    for (let l = 0; l < 3; l++)
      for (let x = 0; x < 320; x += 2) {
        let y =
          [71, 82, 91][l] +
          Math.round(
            6 * Math.sin(x * 0.047 + l * 3) + 3 * Math.sin(x * 0.095 + 0.1) + 2 * Math.sin(x * 0.16 + 9 * l)
          )
        y -= Math.floor(Math.max(0, 1 - Math.abs(x - 121) / 33) * (29 - 8 * l))
        box(x, y, 2, 105 - y, ['#8db9cf', '#609fb7', '#427e92'][l])
        if (l === 2) {
          box(x, y - rand(5), 2, 8, '#427e92')
          box(x, y, 2, 3, '#4c92a0')
        }
      }
    blade(158, 65, 12)
    blade(286, 54, 18)
    blade(305, 68, 10)
    for (let i = 0; i < 14; i++) {
      let x = 225 + rand(95),
        y = 84 - rand(12)
      box(x, y, 7, 92 - y, '#327285')
      box(x, y, 7, 2, '#73b2b0')
      box(x + 2, y + 3, 1, 2, cream)
    }
    for (let [x, y] of [
      [143, 17],
      [149, 13],
      [223, 24],
      [211, 27],
    ]) {
      box(x, y, 2, 1, navy)
      box(x + 2, y + 1, 1, 1, navy)
      box(x + 3, y, 2, 1, navy)
    }
    box(0, 96, 320, 44, '#39b1bf')
    box(0, 96, 320, 2, '#9ce5d9')
    box(0, 105, 320, 35, '#239aac')
    box(0, 117, 320, 23, '#197b97')
    box(0, 131, 320, 9, '#146588')
    for (let i = 0; i < 192; i++) {
      let x = rand(320),
        y = 97 + rand(43)
      box(x, y, rand(13) + 1, 1, Math.abs(x - 250) < rand(25) ? '#ffe295' : rand(2) ? '#72d7d1' : '#40b3c2')
    }
  }
  function pine(x, y, h) {
    box(x - 1, y - h / 2, 2, h / 2, brown)
    for (let j = 0; j < 3; j++) {
      for (let i = 0; i < h * 0.4; i += 2) {
        let a = Math.floor(i * 0.55)
        box(x - a, y - h + i + j * h * 0.19, 2 * a + 1, 2, j === 0 ? '#248674' : '#176662')
        box(x - a, y - h + i + j * h * 0.19, a + 1, 2, j === 0 ? '#89cf6b' : '#44ab69')
      }
    }
  }
  function crate(x, y) {
    box(x - 6, y - 11, 13, 12, ink)
    box(x - 5, y - 10, 11, 9, rust)
    box(x - 4, y - 9, 9, 7, '#ed9442')
    box(x - 5, y - 10, 11, 2, gold)
    box(x - 2, y - 10, 4, 4, cream)
    box(x - 4, y - 4, 3, 1, cream)
    box(x - 5, y - 1, 11, 1, brown)
  }
  function cliffs() {
    box(0, 24, 57, 116, ink)
    box(0, 26, 54, 114, '#40516a')
    box(0, 26, 49, 114, '#725963')
    for (let i = 0; i < 100; i++) {
      let x = rand(50),
        y = 29 + rand(111)
      box(x, y, 2 + rand(6), 4 + rand(13), ['#3c5065', '#564f68', '#92675d', '#bc8159'][rand(4)])
    }
    for (let i = 0; i < 19; i++) {
      let x = rand(54)
      box(x, 26, 4, rand(15) + 3, '#146155')
      box(x, 26, 4, rand(9) + 2, '#50974c')
    }
    box(0, 23, 58, 5, '#469553')
    box(0, 22, 58, 3, '#b2da63')
    pine(5, 23, 22)
    pine(13, 23, 15)
    pine(23, 23, 20)
    box(30, 22, 34, 4, ink)
    box(30, 22, 34, 1, cream)
    for (let i = 0; i < 5; i++) {
      box(32 + i * 6, 24, 3, 1, '#6694a5')
    }
    box(34, 15, 7, 7, ink)
    box(35, 16, 5, 4, teal)
    box(36, 16, 3, 2, mint)
    for (let j = 0; j < 3; j++) {
      let x = 180 + j * 16
      box(x, 115, 5, 20, ink)
      box(x + 1, 116, 2, 17, '#96776b')
      box(x, 129, 5, 1, teal)
      box(x - 2, 135, 10, 1, '#48b9bf')
    }
    box(174, 112, 46, 6, ink)
    box(175, 113, 44, 2, '#d48a4a')
    box(175, 112, 44, 1, gold)
    box(188, 110, 17, 2, cream)
    box(192, 110, 9, 2, ruby)
    box(214, 83, 2, 29, ink)
    box(215, 84, 1, 26, cream)
    box(216, 85, 12, 7, ruby)
    box(228, 86, 4, 6, '#bb393a')
    box(217, 85, 10, 1, '#ffac55')
    box(219, 87, 3, 3, cream)
    dot(215, 82, 1, gold)
    for (let i = 0; i < 3; i++) {
      box(194 + i, 95 + i, 5 - 2 * i, 1, cream)
    }
    box(62, 33, 1, 80, '#d8faf3')
    box(59, 32, 7, 1, cream)
    box(59, 112, 7, 1, cream)
    for (let x = 68; x < 185; x += 6) box(x, 112, 3, 1, '#d8faf3')
    box(277, 101, 43, 39, ink)
    box(279, 103, 42, 37, navy)
    box(276, 98, 44, 4, '#71b955')
    box(274, 98, 46, 2, '#c4df66')
    pine(311, 99, 27)
    pine(300, 99, 21)
    box(283, 82, 13, 16, cream)
    box(285, 85, 6, 6, navy)
    box(283, 94, 14, 4, rust)
    box(281, 80, 17, 3, ink)
    box(284, 73, 11, 7, navy)
    box(286, 74, 7, 5, gold)
    box(288, 74, 3, 5, cream)
    box(281, 71, 17, 3, ruby)
    box(285, 68, 9, 3, ruby)
    box(289, 64, 1, 5, ink)
  }
  function drop(v, p) {
    sky()
    cliffs()
    const x = 61 + 9 * v * p,
      y = 22 + 90 * p * p
    if (p > 0) {
      for (let i = 0; i <= p * 20; i++) {
        let t = i / 20
        box(60 + 9 * v * t, 21 + 90 * t * t, 3, 3, navy)
        box(60 + 9 * v * t, 21 + 90 * t * t, 2, 2, cream)
      }
    }
    if (!p) {
      line(71, 17, 71 + 1.7 * v, 17, navy, 2)
      line(67 + 1.7 * v, 13, 71 + 1.7 * v, 17, navy, 2)
      line(67 + 1.7 * v, 21, 71 + 1.7 * v, 17, navy, 2)
    }
    crate(x, y)
    if (p === 1 && v === 15) {
      for (let i = 0; i < 12; i++) box(172 + rand(44), 83 + rand(19), 2, 2, i % 2 ? gold : cream)
    }
  }
  function lab(v, p) {
    sky()
    for (let x of [0, 78, 158, 238, 315]) {
      box(x, 0, 6, 101, navy)
      box(x + 1, 0, 2, 101, '#588798')
    }
    box(0, 47, 320, 4, navy)
    box(0, 94, 320, 25, ink)
    box(0, 98, 320, 19, '#427888')
    box(0, 109, 320, 31, ink)
    box(0, 111, 320, 8, '#ecae67')
    box(0, 119, 320, 3, '#995842')
    for (let i = 0; i < 5; i++) {
      box(i * 65 + 1, 125, 62, 15, '#30566c')
      box(i * 65 + 1, 125, 62, 1, '#548590')
      box(i * 65 + 23, 129, 17, 4, ink)
      box(i * 65 + 24, 129, 15, 2, '#8bd0ce')
    }
    box(0, 0, 320, 6, ink)
    box(98, 6, 116, 4, navy)
    box(103, 10, 106, 2, cream)
    for (let i = 0; i < 2; i++) {
      box(0, 36 + i * 41, 64, 5, ink)
      box(0, 36 + i * 41, 64, 2, gold)
      for (let j = 0; j < 3; j++) {
        let x = 8 + j * 18,
          y = 36 + i * 41,
          h = 11 + rand(8)
        box(x, y - h, 13, h, navy)
        box(x + 4, y - h - 6, 5, 6, navy)
        box(x + 2, y - h - 7, 9, 3, ink)
        box(x + 1, y - h + 1, 11, h - 2, '#bef5e6')
        box(x + 1, y - h + 6, 11, h - 7, [ruby, teal, '#786ab8', teal, gold, ruby][i * 3 + j])
        box(x + 2, y - h + 2, 2, 6, cream)
        box(x + 4, y - 6, 6, 3, cream)
      }
    }
    for (let [x, y, w, h] of [
      [243, 65, 63, 43],
      [251, 29, 46, 36],
      [6, 94, 58, 15],
    ]) {
      box(x, y, w, h, ink)
      box(x + 2, y + 2, w - 4, h - 4, '#487787')
      box(x + 2, y + 2, w - 4, 2, '#83b9be')
    }
    box(258, 36, 32, 21, ink)
    box(260, 38, 28, 17, '#28545c')
    for (let i = 0; i < 5; i++) {
      let h = i < Math.min(5, v / 2) ? i * 2 + 4 : 1
      box(262 + 5 * i, 53 - h, 3, h, mint)
    }
    dot(261, 86, 12, ink)
    dot(261, 86, 10, cream)
    line(261, 86, 254 + v, 79, ruby, 2)
    dot(261, 86, 2, ink)
    for (let j = 0; j < 3; j++) {
      box(282, 76 + j * 8, 16, 5, ink)
      box(283, 77 + j * 8, 14, 3, j === 0 && p === 1 && v === 6 ? mint : j === 2 ? gold : teal)
    }
    for (let i = 0; i < 5; i++) {
      let x = 12 + i * 10
      box(x, 84, 7, 18, ink)
      box(x + 1, 85, 5, 16, '#ccf4eb')
      box(x + 1, 89 + rand(3), 5, 8, [ruby, '#7767cd', mint, gold, teal][i])
      box(x - 1, 83, 9, 2, navy)
    }
    box(76, 28, 157, 80, ink)
    box(79, 32, 151, 72, '#d1f7ed')
    box(80, 48, 149, 54, '#41b9c8')
    box(80, 52, 149, 48, '#259db0')
    box(80, 88, 149, 13, '#1b839e')
    box(85, 33, 3, 58, cream)
    box(218, 33, 3, 54, '#abf8e9')
    box(71, 26, 167, 7, ink)
    box(74, 27, 161, 2, '#93cabf')
    box(71, 104, 167, 6, ink)
    box(76, 105, 158, 2, '#568697')
    for (let i = 0; i < 28; i++) box(92 + rand(121), 50 + rand(41), 2, 2, '#68d9d2')
    const pairs = Math.min(3, v / 2)
    for (let j = 0; j < 3; j++) {
      let x = 111 + j * 43,
        t = Math.min(1, Math.max(0, (p - 0.2) * 1.25)),
        y = 69 + (pairs > j ? t * 20 : 0)
      if (j < pairs && p > 0.2) {
        box(x - 16, y - 10, 33, 20, '#aee9e2')
        box(x - 14, y - 12, 29, 24, '#d8fff3')
      }
      dot(x, y, 8, ink)
      dot(x, y, 6, '#ffc553')
      box(x - 2, y - 4, 3, 2, cream)
      if (j < pairs && p > 0)
        for (let d of [-1, 1]) {
          let yy = 16 + Math.min(p * 4, 1) * (y - 16)
          box(x + d * 11 - 4, yy - 4, 9, 9, ink)
          box(x + d * 11 - 3, yy - 3, 7, 7, mint)
          box(x + d * 11 - 2, yy - 2, 4, 1, cream)
        }
    }
    if (p > 0)
      for (let j = 0; j < v - 6; j++) {
        let x = 124 + j * 19
        box(x, 57, 9, 9, ink)
        box(x + 1, 58, 7, 7, mint)
      }
  }
  const input = $('variable'),
    trial = $('trial'),
    historyList = []
  let prediction,
    anim,
    last = 0
  function drawFrame(p) {
    ;(chem ? lab : drop)(+input.value, p)
  }
  function reset() {
    cancelAnimationFrame(anim)
    drawFrame(0)
    $('vval').textContent = input.value + ' ' + conf.unit
    trial.disabled = prediction === undefined
    $('readout').textContent = trial.disabled ? '先预测，后验证。' : '试一次，观察结果。'
  }
  input.oninput = reset
  reset()
  el.querySelectorAll('[data-pred]').forEach(
    (b) =>
      (b.onclick = () => {
        prediction = +b.dataset.pred
        $('prediction').textContent = ''
        el.querySelectorAll('[data-pred]').forEach((c) => {
          c.classList.toggle('primary', c === b)
          c.setAttribute('aria-pressed', c === b ? 'true' : 'false')
        })
        reset()
      })
  )
  trial.onclick = () => {
    const v = +input.value,
      start = performance.now(),
      dur = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : chem ? 850 : 2000
    trial.disabled = true
    $('readout').textContent = '进行中…'
    function run(now) {
      if (!can.isConnected) return
      let p = Math.min(1, Math.max(0, (now - start) / dur))
      drawFrame(p)
      if (p < 1) {
        anim = requestAnimationFrame(run)
        return
      }
      trial.disabled = false
      let diff = v * 2 - 30,
        got = Math.min(3, v / 2)
      const info = chem
        ? '沉淀 ' +
          got +
          ' mmol，' +
          (v === 6 ? '恰好反应' : v < 6 ? '余 ' + (3 - got) + ' mmol Mg²⁺' : '余 ' + (v - 6) + ' mmol OH⁻')
        : '2 s 飞行 ' +
          v * 2 +
          ' m，' +
          (diff === 0 ? '正中目标' : diff < 0 ? '差 ' + -diff + ' m' : '超过 ' + diff + ' m')
      $('prediction').textContent =
        (prediction === conf.right ? '预测正确。' : '再想一想。') +
        (chem ? '加 4 mmol 碱时，还剩下 1 mmol 镁离子。' : '保持落差不变，对比两次落地时间。')
      $('readout').textContent = info
      if (last !== v) {
        historyList.unshift([v, info])
        last = v
      }
      $('observations').innerHTML = historyList
        .slice(0, 3)
        .map(
          ([x, t]) => '<div class="schedule"><b>' + x + ' ' + conf.unit + '</b><span>' + t + '</span></div>'
        )
        .join('')
      $('insight').innerHTML =
        '<details class="memo" ' +
        (last === (chem ? 6 : 15) ? 'open' : '') +
        '><summary>推导过程' +
        icon('down') +
        '</summary><p>' +
        conf.why +
        '</p></details>'
    }
    anim = requestAnimationFrame(run)
  }
}

function labExit(index) {
  const task = benchChecks[index],
    entry = labLog(index)
  const container = $('benchChallenge')
  function renderExit(choice) {
    const order = shuffle([0, 1, 2])
    container.innerHTML = `<div class="rowhead"><h2>${pixelArt('idea', 24)}考场追问</h2><small>${esc(task.method)}</small></div>
   <h3 class="probe-prompt" tabindex="-1">${esc(task.prompt)}</h3>${probeOptions(task, order)}<div class="forecast-reveal"></div>`
    const prompt = container.querySelector('h3')
    function answer(k, first) {
      if (first) {
        logStudy('lab', k === task.key)
        entry.test = labAnswer(entry, task, k)
        save()
      }
      const out = container.querySelector('.forecast-reveal')
      out.innerHTML =
        markForecast(container, task, k) +
        `<button type="button" class="text">${icon('repeat', 16)}再答一次</button>`
      out.querySelector('button').onclick = () => renderExit()
      if (!first) return
      const lead = out.querySelector('[role=status]')
      lead.tabIndex = -1
      lead.focus({ preventScroll: true })
      if (lead.getBoundingClientRect().bottom > innerHeight - 10) lead.scrollIntoView({ block: 'center' })
    }
    for (const b of container.querySelectorAll('[data-forecast]'))
      b.onclick = () => answer(+b.dataset.forecast, true)
    if (choice !== undefined) answer(choice, false)
    else if (entry.test) prompt.focus({ preventScroll: true })
  }
  renderExit(entry.test?.choice)
}
handlers.benchScroll = (part) => {
  const dst = $(
    part === 'notes' && !$('measurements').children.length
      ? 'labSummary'
      : part === 'notes'
        ? 'measurements'
        : part
  )
  if (!dst) return
  if (part === 'notes' && dst.id === 'labSummary') toast('先在操作区记录一组读数或现象。')
  dst.tabIndex = -1
  dst.focus({ preventScroll: true })
  dst.scrollIntoView({ block: 'start' })
}
handlers.instrument = (where) => {
  const selector = where === 'graph' ? '.ph-plot' : '.ph-apparatus,.cp-figure'
  const svg = $('practical').querySelector(selector)?.querySelector('svg')
  if (svg) showDrawing(svg, 'figure')
}
function practicalPage(index) {
  const [code, name, test, desc, trap] = experimentsList[index]
  const id = labMemoKey(index),
    skill = labTopics[index][0]
  const next = experimentsList[index + 1]?.[0]?.[0] === ss()
  const reference = labTopics[index].find((k) => topicStats[k]?.items?.length) || skill
  document.title = plainMath(name) + ' · 理化岛实验室'
  $('app').innerHTML = `
  <div class="lessontrail bench-trail">${btn(icon('back', 16) + '实验室', 'go:lab/experiments/' + ss(), 'text muted')}
    <span id="practicalState" role="status">${db.practicalDone[index] ? '已完成模拟' : db.benches[index]?.live ? '已恢复上次操作' : '模拟中'}</span>
  </div>
  <div class="reader-head bench-title">${pixelArt('lab' + index, 52)}
   <div><h1>${esc(name)}</h1><p>${esc(test)}</p></div>
   ${btn(icon('sheet', 16) + '实验报告', 'labReport:' + index, 'btn')}</div>
  <div class="bench-nav" role="group" aria-label="实验步骤">${btn('操作台', 'benchScroll:practical', 'text')}
    ${btn('实验记录', 'benchScroll:notes', 'text', 'id="readingsCount"')}
    ${btn('考场追问', 'benchScroll:benchChallenge', 'text')}
    ${btn('原理与误差', 'benchScroll:labSummary', 'text')}
  </div>
  <section class="surface bench"><div id="practical"></div></section>
  <section class="bench-footer">
   <article class="surface pagepiece change-piece" id="benchChallenge"></article>
   <article class="surface pagepiece" id="labSummary">
      <div class="rowhead"><h2>${pixelArt('book', 24)}原理与误差</h2>${journalButton(id)}</div>
      <div id="labNoteSlot">${journalText(id)}</div>
      <p>${esc(desc)}</p><p class="lab-trap">${esc(trap)}</p>
      <div class="flex between"><label class="toggle"><input id="checkedLab" type="checkbox" ${db.experiments[index] ? 'checked' : ''}>已复盘</label>
        ${btn('查看报告' + icon('sheet', 16), 'labReport:' + index, 'text')}</div>
   </article>
  </section>
  <div class="bench-next">
   <div class="actions">${labTopics[index].map((id) => btn(icon('book', 16) + esc(bySkill[id].name), 'go:lesson/' + id, 'text')).join('')}
    ${topicStats[reference]?.items?.length ? btn('关联真题' + icon('arrow', 16), 'go:exams/' + ss() + '/' + reference, 'text') : ''}</div>
   <div class="actions">${btn('练习本考点', 'learn:' + skill, 'btn')}
    ${next ? action('下一项实验', 'go:lab/experiment/' + (index + 1)) : action('返回实验室', 'go:lab/experiments/' + ss())}</div>
  </div>
  <p class="examfoot">模拟中的数据按教学模型生成。真实实验请在学校实验室按教师指导完成。</p>`
  $('checkedLab').onchange = (e) => {
    db.experiments[index] = e.target.checked
    save()
  }
  const bench = $('practical')
  bench.addEventListener('practical-complete', (e) => {
    if (e.detail.index !== index) return
    db.practicalDone[index] = true
    save()
    $('practicalState').textContent = '已完成模拟'
    toast('模拟完成。可以比较实验记录，或试试考场追问。')
  })
  bench.onclick = (e) => {
    const img = e.target.closest('.ph-apparatus,.ph-plot,.cp-figure')
    if (img) handlers.instrument(img.matches('.ph-plot') ? 'graph' : 'instrument')
  }
  const startLab = ss() === 'P' ? setupPhysicsPractical : setupChemistryPractical
  startLab(bench, index)
  labExit(index)
}
;
// practicals-chemistry.js
'use strict'

// 课标实验 22—39。每个实例保存自己的实验条件与观察记录，只在取得指定证据后上报。
function setupChemistryPractical(el, index, saved = labLog(index).live, replacing = false) {
  const clear = '#e4f2f4',
    blue = '#a5d7ee'
  const scene = (title, data) => labDiagram(index, title, labPlates[index].draw(data))
  const fixed = (v, n = 2) => Number(v).toFixed(n)

  const label = (k, v) => `<div><span>${k}</span><strong>${v}</strong></div>`
  const range = (id, name, min, max, step, value, unit = '', digits = 0) =>
    `<label class="cp-range"><span>${name}<output></output></span><input data-cp="${id}" type="range" aria-label="${name}" min="${min}" max="${max}" step="${step}" value="${value}" data-unit="${unit}" data-digits="${digits}"></label>`
  const select = (id, name, items, start = 0) =>
    `<label class="cp-select"><span>${name}</span><select data-cp="${id}">${items.map((t, i) => `<option value="${i}" ${start === i ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`
  const check = (id, name, checked = false) =>
    `<label class="cp-check"><input type="checkbox" data-cp="${id}" ${checked ? 'checked' : ''}>${name}</label>`
  const buttons = (items) =>
    '<div class="cp-buttons">' +
    items
      .map(
        ([id, t, accent]) =>
          `<button type="button" class="btn${accent ? ' primary' : ''}" data-op="${id}">${t}</button>`
      )
      .join('') +
    '</div>'
  const tip = (t) => '<div class="cp-tip">' + t + '</div>'
  const field = (name) => el.querySelector('[data-cp="' + name + '"]')
  const op = (name) => el.querySelector('[data-op="' + name + '"]')
  const disabled = (id, condition) => {
    op(id).disabled = condition
  }
  const set = (id, val) => {
    field(id).value = val
  }
  // Snapshot variables before the most recent action. Restore that one transition to
  // reproduce a reading, including intermediate operations such as adding a single drop.
  let capture = () => [],
    passed = false
  function memory(defaults, read) {
    capture = () => read().map((v) => (v instanceof Set ? [...v] : Array.isArray(v) ? v.slice() : v))
    return defaults.map((d, j) => {
      const v = saved?.vars?.[j]
      if (d instanceof Set)
        return new Set(
          Array.isArray(v)
            ? v.filter((x) => typeof x === 'boolean' || (Number.isInteger(x) && x >= 0 && x < 6))
            : []
        )
      if (Array.isArray(d))
        return Array.isArray(v)
          ? v.filter((t) => ['氯化钡', '氢氧化钠', '碳酸钠', '过滤', '盐酸'].includes(t)).slice(0, 5)
          : []
      if (d === null)
        return v && [0, 1, 2].includes(v.conc) && [0, 1, 2].includes(v.temp) && typeof v.cat === 'boolean'
          ? { conc: v.conc, temp: v.temp, cat: v.cat }
          : null
      if (typeof d === 'number')
        return Number.isInteger(v) && v >= 0 && v <= (index === 33 ? 2470 : 8) ? v : d
      return typeof v === 'boolean' ? v : d
    })
  }
  function activity(goal, controls, advance) {
    el.classList.add('chem-pract')
    el.innerHTML = `
    <div class="cp-head"><span class="cp-note">模拟实验 · 课堂实操需教师指导</span><button type="button" data-op="reset">重置实验</button></div>
    <div class="cp-goal">${goal}</div>
    <div class="cp-body">
      <div><div class="cp-figure"></div><div class="bench-lens">${btn(icon('expand', 15) + '仪器图', 'instrument:picture', 'text')}</div><div class="cp-metrics"></div></div>
      <div class="cp-controls">${controls}<div class="cp-save"><button type="button" class="btn" data-observe>记录现象</button></div></div>
    </div>
    <div class="cp-findings" aria-live="polite"></div>
    <div class="cp-state" role="status"></div>
    <details class="cp-explain"><summary>怎么从现象写出结论</summary><div></div></details><div class="saved-readings" id="measurements"></div>`
    const local = (key) => el.querySelector('.cp-' + key)
    const inputs = Array.from(el.querySelectorAll('[data-cp]'))
    function values() {
      const s = {}
      for (const input of inputs) {
        const x = input.type === 'checkbox' ? input.checked : Number(input.value)
        s[input.dataset.cp] = x
        if (input.type === 'range') {
          const v = fixed(x, +input.dataset.digits) + input.dataset.unit
          input.previousElementSibling.querySelector('output').textContent = v
          input.setAttribute('aria-valuetext', v)
        }
      }
      return s
    }

    const operations = Array.from(el.querySelectorAll('[data-op]')).filter((o) => o.dataset.op !== 'reset')
    let snapshot = null
    function showRows() {
      labRows(el.querySelector('#measurements'), index, (frame) =>
        setupChemistryPractical(el, index, frame, true)
      )
    }
    function record() {
      const config = inputs.map((input) => {
        const label = input.closest('label')
        const title = input.getAttribute('aria-label') || label.textContent.trim()
        return [
          title,
          input.type === 'checkbox'
            ? input.checked
              ? '是'
              : '否'
            : input.type === 'range'
              ? label.querySelector('output').textContent
              : input.selectedOptions[0].textContent,
        ]
      })
      const last = operations.find((o) => o.dataset.op === snapshot.action)
      if (last) config.push(['刚才操作', last.textContent])
      const metrics = Array.from(local('metrics').querySelectorAll('div'), (row) => [
        row.querySelector('span').textContent,
        row.querySelector('strong').textContent,
      ])
      const msg = recordLabRow(index, config, metrics, local('findings').textContent, snapshot)
      showRows()
      return msg
    }
    function update(action, initial = false, preview = false) {
      const fields = values()
      snapshot = { fields: { ...fields }, action, vars: capture(), passed }
      const [image, metrics, observation, evidence, guide] = advance(fields, action)
      values()
      local('figure').innerHTML = typeof pixelFigures !== 'undefined' ? pixelFigures.transform(image) : image
      local('metrics').innerHTML = metrics
      local('findings').textContent = observation
      local('state').innerHTML =
        evidence === true || passed ? '<strong>已完成本次模拟，可继续换条件比较。</strong>' : evidence
      local('explain').querySelector('div').textContent = guide
      const completed = evidence === true && !passed
      if (completed) passed = true
      if (!preview && (!initial || replacing)) saveLabStep(index, snapshot, '', passed)
      if (completed && !initial) {
        record()
        el.dispatchEvent(new CustomEvent('practical-complete', { bubbles: true, detail: { index } }))
      }
    }

    if (index === 28) {
      const board = local('figure'),
        spin = field('spin')
      board.dataset.rotate = ''
      let gesture,
        blockTap = false,
        pending = 0
      board.onpointerdown = (e) => {
        if (!e.isPrimary || e.button !== 0) return
        blockTap = false
        gesture = {
          id: e.pointerId,
          x: e.clientX,
          initial: +spin.value,
          width: board.getBoundingClientRect().width,
        }
        board.setPointerCapture(e.pointerId)
      }
      const rotate = () => {
        pending = 0
        if (gesture && board.isConnected && gesture.next != null && gesture.next !== +spin.value) {
          spin.value = gesture.next
          update('spin', false, true)
        }
      }
      board.onpointermove = (e) => {
        if (gesture?.id !== e.pointerId) return
        const dx = e.clientX - gesture.x
        if (!blockTap && Math.abs(dx) < 5) return
        blockTap = true
        gesture.next = (gesture.initial + ((5 * Math.round((dx * 72) / gesture.width)) % 360) + 360) % 360
        if (!pending) pending = requestAnimationFrame(rotate)
      }
      board.onpointerup =
        board.onpointercancel =
        board.onlostpointercapture =
          (e) => {
            if (gesture?.id !== e.pointerId) return
            cancelAnimationFrame(pending)
            rotate()
            gesture = null
            if (blockTap && board.isConnected) update('spin')
          }
      board.onclick = (e) => {
        if (blockTap) e.stopPropagation()
        blockTap = false
      }
    }

    el.querySelector('[data-observe]').onclick = () => toast(record())
    for (const input of inputs) {
      const handler = () => update(input.dataset.cp)
      if (input.type === 'range') input.oninput = handler
      else input.onchange = handler
    }
    for (const btn of el.querySelectorAll('[data-op]')) {
      btn.onclick = () =>
        btn.dataset.op === 'reset' ? setupChemistryPractical(el, index, null, true) : update(btn.dataset.op)
    }
    if (saved) {
      for (const input of inputs) {
        const val = saved.fields[input.dataset.cp]
        if (input.type === 'checkbox') input.checked = val === true
        else if (input.type === 'range') {
          if (Number.isFinite(val) && val >= +input.min && val <= +input.max) input.value = val
        } else if (Number.isInteger(val) && input.options[val]) input.value = val
      }
      passed = saved.passed === true
    }
    const known =
      inputs.some((o) => o.dataset.cp === saved?.action) ||
      operations.some((o) => o.dataset.op === saved?.action)
    update(known ? saved.action : 'start', true)
    showRows()
  }

  // 容量瓶和放大的弯月面使用同一液面偏移量。
  if (index === 21) {
    let [measured, washed] = memory([false, false], () => [measured, washed])
    activity(
      '用 NaCl 配制 100 mL、0.100 mol/L 的溶液。先比较一次转移误差，再配准浓度。',
      range('mass', '称取 NaCl', 0.485, 0.685, 0.005, 0.575, ' g', 3) +
        check('wash', '洗涤烧杯，洗液全部转入') +
        check('cool', '冷却至室温后定容', true) +
        range('level', '液面相对刻线', -2, 2, 1, -1, ' 格') +
        buttons([['finish', '定容并核算', 1]]) +
        tip(
          'NaCl 为 58.5 g/mol。误差模型中，未洗涤损失溶质 2%，热定容后体积收缩 1%。示意图每格对应 0.2 mL，实际容量瓶仅有一条标线。'
        ),
      ({ mass, wash, cool, level }, action) => {
        const vol = (100 + 0.2 * level) * (cool ? 1 : 0.99)
        const c = (((mass * (wash ? 1 : 0.98)) / 58.5) * 1000) / vol
        const run = action === 'finish'
        if (run && !wash) measured = true
        if (run && wash && cool && !level && mass === 0.585) washed = true
        return [
          scene('容量瓶与凹液面放大图，当前偏离刻线 ' + level + ' 格', { mass, level, wash, cool }),
          label('定容后浓度', run ? fixed(c, 5) + ' mol/L' : '待核算') +
            label('室温下体积', run ? fixed(vol, 2) + ' mL' : '待核算'),
          !run
            ? '调节质量与液面后核算。比较洗涤与不洗涤对溶质总量的影响。'
            : level > 0
              ? '定容过线，不能靠吸出一部分溶液补救。需重新配制。'
              : !wash
                ? '有溶质留在烧杯里。保持其他条件，改为洗涤转移再核算。'
                : !cool
                  ? '热溶液定容后冷却，体积变小。请在室温下重做。'
                  : level < 0
                    ? '液面偏低，溶液体积偏小。'
                    : mass === 0.585
                      ? '凹液面贴合刻线，溶质全部转移，浓度符合目标。'
                      : '液面已对齐，再按目标浓度复核称量值。',
          (measured && washed) ||
            (!measured ? '对照任务 · 不洗涤时核算一次。' : '配制任务 · 完成洗涤、冷却，调整称量值和液面。'),
          'm = cVM = 0.100 × 0.100 × 58.5 = 0.585 g。漏洗改变 n，热定容或看错刻线改变 V。找误差时分别看这两个量，再用 c = n/V 判断方向。',
        ]
      }
    )
  }

  if (index === 22) {
    let [k, m, reveal] = memory([false, false, false], () => [k, m, reveal])
    const samples = [
      [true, true],
      [false, true],
      [true, false],
    ]
    activity(
      '取同一水样的两份试液，分别查找 Fe²⁺、Fe³⁺。除铁离子外无其他干扰。',
      select('sample', '未知样品', ['样品 A', '样品 B', '样品 C']) +
        buttons([
          ['k', '甲加入 KSCN', 1],
          ['m', '乙加入酸性 KMnO₄', 1],
        ]) +
        select('guess', '原液含有', ['请选择', '只有 Fe²⁺', '只有 Fe³⁺', '两者都有']) +
        buttons([['verify', '核对推断']]) +
        tip('乙使用少量稀高锰酸钾溶液。观察加入后紫色是否消退，避免氧化剂过量。'),
      ({ sample, guess }, action) => {
        if (action === 'sample') {
          k = m = false
          set('guess', 0)
        }
        if (action === 'k') k = true
        if (action === 'm') m = true
        disabled('k', k)
        disabled('m', m)
        const [ferrous, ferric] = samples[sample],
          tested = m && k
        const a = k ? (ferric ? '红色' : '未见红色') : '待检验',
          b = m ? (ferrous ? '紫色褪去' : '仍显紫色') : '待检验'
        reveal = action === 'verify' && tested && guess !== 0
        const right = reveal && guess === [3, 2, 1][sample]
        return [
          scene('分开检验同一原液，甲 ' + a + '，乙 ' + b, { k, m, a, b, ferric, ferrous, sample }),
          label('甲 · 显色检验', a) + label('乙 · 氧化还原检验', b),
          right
            ? '证据吻合。换一个样品，观察哪项检验发生变化。'
            : reveal
              ? '再检查两份证据。使高锰酸钾褪色的离子在检验中被氧化。'
              : !tested
                ? '两份试液分别检验。不要把乙试管反应后产生的离子当作原液成分。'
                : '记录两组现象，判断原液中含有哪些价态的铁。',
          right || '完成两组检验，选择判断并核对。',
          '甲出现红色表明原液有 Fe³⁺。乙的紫色消退表明原液有 Fe²⁺，反应为 5Fe²⁺ + MnO₄⁻ + 8H⁺ → 5Fe³⁺ + Mn²⁺ + 4H₂O。若先氧化再验三价铁，就不能追溯原样了。',
        ]
      }
    )
  }

  if (index === 23) {
    let [acid, barium, prepared] = memory([false, false, false], () => [acid, barium, prepared])
    activity(
      '比较两份亚硫酸钠样品，判断处理后是否生成了更多硫酸根。',
      check('aged', '改用部分氧化的旧样品') +
        buttons([
          ['prep', '甲加过氧化氢，乙加等量水', 1],
          ['acid', '两份均用稀盐酸酸化'],
          ['ba', '两份均加入氯化钡'],
        ]) +
        tip('只比较相同取样量下的现象。实操涉及刺激性气体和含钡废液，需由教师在符合防护要求的环境中组织。'),
      ({ aged }, action) => {
        if (action === 'aged') acid = barium = prepared = false
        if (action === 'prep') prepared = true
        if (action === 'acid') acid = true
        if (action === 'ba') barium = true
        disabled('prep', prepared)
        disabled('acid', !prepared || acid)
        disabled('ba', !prepared || barium)
        const yes = barium && acid,
          blank = barium ? (acid ? (aged ? 8 : 0) : 28) : 0
        const b = !barium ? '无沉淀' : !acid ? '白色沉淀' : aged ? '少量白色沉淀' : '无沉淀'
        return [
          scene('两份样品，甲' + (barium ? '白色沉淀' : '无沉淀') + '，乙' + b, {
            prepared,
            aged,
            barium,
            acid,
            blank,
            b,
          }),
          label('取样', aged ? '部分氧化' : '新配制') + label('酸化处理', acid ? '已完成' : '尚未酸化'),
          !prepared
            ? '同一份样品分两支试管，先建立对照。'
            : !acid && barium
              ? '两管都可能有白色沉淀。亚硫酸钡也呈白色，继续酸化并比较。'
              : !barium
                ? '处理后仅凭无色不能判断价态。需要检查酸化后能否产生白色沉淀。'
                : aged
                  ? '乙仍有少量沉淀，说明原样含有硫酸根。甲沉淀更多，支持过氧化氢进一步氧化亚硫酸根。'
                  : '仅甲有耐酸白色沉淀，支持亚硫酸根转化为硫酸根。',
          yes || '比较任务 · 完成两份样品的处理、酸化和检验。',
          'SO₃²⁻ + H₂O₂ → SO₄²⁻ + H₂O。稀盐酸排除亚硫酸根干扰，不能改用硫酸引入待检离子。旧样品中若对照也有沉淀，只能据两组差异作判断。',
        ]
      }
    )
  }

  if (index === 24) {
    let [b, h, c, f, a, seq] = memory([false, false, false, false, false, []], () => [b, h, c, f, a, seq])
    activity(
      '盐水含 SO₄²⁻、Mg²⁺、Ca²⁺。用过量试剂除杂，再消除新引入的杂质离子。',
      buttons([
        ['ba', '加入 BaCl₂'],
        ['oh', '加入 NaOH'],
        ['co', '加入 Na₂CO₃'],
        ['filter', '过滤', 1],
        ['acid', '滤液加适量盐酸'],
      ]) +
        tip(
          '按完全沉淀的简化模型操作。系统会拦下导致目标路线失效的步骤，并保留当前样品。含钡废物需专门回收，所得盐不可食用。'
        ),
      (_, action) => {
        let msg = '先处理硫酸根或镁离子。每加一种试剂，都要检查过量部分去了哪里。'
        if (action === 'ba') {
          b = true
          seq.push('氯化钡')
          msg = 'Ba²⁺ 与 SO₄²⁻ 生成白色沉淀。新引入的过量 Ba²⁺ 还在水中。'
        }
        if (action === 'oh') {
          h = true
          seq.push('氢氧化钠')
          msg = 'Mg²⁺ 与 OH⁻ 生成 Mg(OH)₂。过量的 OH⁻ 留在液相。'
        }
        if (action === 'co') {
          if (!b) msg = '若先加碳酸钠，后加的钡盐过量时会留下 Ba²⁺。先处理硫酸根。'
          else if (!h) msg = '镁离子还在，碳酸根也会参与镁的沉淀。先按本路线用 OH⁻ 除镁。'
          else {
            c = true
            seq.push('碳酸钠')
            msg = 'Ca²⁺ 和过量的 Ba²⁺ 被沉淀，再检查上清液里的两种过量阴离子。'
          }
        }
        if (action === 'filter') {
          if (!c) msg = '还有需要沉淀的杂质。本流程只过滤一次，先完成所有沉淀步骤。'
          else {
            f = true
            seq.push('过滤')
            msg = '滤液仍含多余的 OH⁻ 和 CO₃²⁻，要将它们转化为水或逸出的气体。'
          }
        }
        if (action === 'acid') {
          if (!f) msg = '过早加酸会消耗碱或把碳酸盐沉淀重新溶解。先分离固体。'
          else {
            a = true
            seq.push('盐酸')
            msg = '适量 HCl 除去多余 OH⁻ 和 CO₃²⁻。按本模型，滤液中主要含 Na⁺ 和 Cl⁻。'
          }
        }
        for (const [id, used] of [
          ['ba', b],
          ['oh', h],
          ['co', c],
          ['filter', f],
          ['acid', a],
        ])
          disabled(id, used)
        const ions = [
          !b && 'SO₄²⁻',
          !h && 'Mg²⁺',
          !c && 'Ca²⁺',
          b && !c && 'Ba²⁺',
          h && !a && 'OH⁻',
          c && !a && 'CO₃²⁻',
        ].filter(Boolean)
        const solids = [b && 'BaSO₄', h && 'Mg(OH)₂', c && 'CaCO₃', c && 'BaCO₃'].filter(Boolean)
        return [
          scene('沉淀杯、滤纸和滤液，液相杂质为' + (ions.join('、') || '无'), { ions, solids, f, a }),
          label('液相杂质', ions.join('、') || '已除去') +
            label(f ? '滤渣' : '沉淀', solids.join('、') || '暂无'),
          msg,
          a || '当前路径 · ' + (seq.join(' → ') || '原盐水'),
          'BaCl₂ 要先于 Na₂CO₃，让 CO₃²⁻ 一并除去过量的 Ba²⁺。滤渣中的 CaCO₃、BaCO₃ 和 Mg(OH)₂ 会被酸溶解，必须先过滤后加酸。',
        ]
      }
    )
  }

  if (index === 25) {
    let [metals, chlorine, bromine] = memory([false, false, false], () => [metals, chlorine, bromine])
    activity(
      '完成一组同周期金属对照，再完成两组同主族卤素置换。',
      select('mode', '比较项目', ['Mg、Al 与稀盐酸', '氯水与溴化物', '溴水与碘化物']) +
        check('oxide', '保留铝表面的氧化膜') +
        buttons([['run', '进行对照', 1]]) +
        tip(
          '金属片有效面积、酸量、温度相同。卤素实验用等量卤素水，甲中卤化物过量，乙加等体积水。颜色和气泡为定性示意。'
        ),
      ({ mode, oxide }, action) => {
        const run = action === 'run'
        field('oxide').closest('label').hidden = mode !== 0
        if (run) {
          if (!mode && !oxide) metals = true
          if (mode === 1) chlorine = true
          if (mode === 2) bromine = true
        }
        const film = oxide ? '氧化膜滞后' : '冒泡较慢'
        const a = run ? (mode === 1 ? '橙黄色' : '棕色') : '无色',
          b = run ? (mode === 1 ? '浅黄绿色' : '橙黄色') : '无色',
          c1 = run ? (mode === 1 ? '#edb552' : '#8c552d') : clear,
          c2 = run ? (mode === 1 ? '#e4ecab' : '#edb552') : clear
        return [
          scene(
            mode
              ? '卤素与卤化物，甲' + a + '，乙' + b
              : '镁片和铝片与稀盐酸的对照，' + (run ? '镁冒泡较快，铝' + film : '待反应'),
            { mode, run, oxide, film, a, b, c1, c2 }
          ),
          label('同周期对照', metals ? '已控制表面条件' : '待验证') +
            label('同主族对照', Number(chlorine) + Number(bromine) + ' / 2'),
          !run
            ? '点击进行对照，比较相同时间或相同光程下的两组现象。'
            : !mode
              ? oxide
                ? '氧化铝先与酸反应，可能暂时看不到气泡。去膜后重新对照。'
                : '这组条件下镁表面气泡更密。仅凭一次快慢还不能概括所有金属性质。'
              : mode === 1
                ? '甲中出现溴的橙黄色，乙保留氯水的浅黄绿色。Cl₂ 将 Br⁻ 氧化。'
                : '甲中生成的碘与过量 I⁻ 形成棕色溶液。Br₂ 将 I⁻ 氧化。',
          (metals && chlorine && bromine) || '在比较项目中切换。金属试验要排除氧化膜干扰。',
          '同周期 Mg、Al 的活动性比较需控制表面积和氧化膜。同主族中，Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂，Br₂ + 2I⁻ → 2Br⁻ + I₂，说明这些条件下单质氧化性 Cl₂ > Br₂ > I₂。',
        ]
      }
    )
  }

  if (index === 26) {
    let [reference] = memory([null], () => [reference])
    activity(
      '收集 10 mL 氧气。先记录一组，再只改一个因素，比较平均产气速率。',
      select('conc', 'H₂O₂ 初始浓度', ['0.10 mol/L', '0.20 mol/L', '0.30 mol/L'], 1) +
        select('temp', '反应温度', ['20 ℃', '30 ℃', '40 ℃']) +
        check('cat', '加入固定量催化剂') +
        buttons([['record', '记录为对照', 1]]) +
        tip(
          '各取 20 mL 溶液，气体体积统一折算到 24 L/mol。示例采用一级动力学，升温 10 ℃ 令 k 加倍，加催化剂令 k 变为 3 倍。'
        ),
      (s, action) => {
        function rate({ conc, temp, cat }) {
          const cap = 24 * (conc + 1),
            k = 0.01 * 2 ** temp * (cat ? 3 : 1)
          return { cap, k, t: -Math.log(1 - 10 / cap) / k }
        }
        if (action === 'record') reference = s
        const cur = rate(s),
          ref = reference && rate(reference)
        const changes = reference ? Object.keys(s).filter((k) => s[k] !== reference[k]) : []
        const tmax = 1.35 * Math.max(cur.t, ref?.t || 0)
        const chart = scene(
          '氧气体积随时间的曲线，收集 10 mL 用时 ' +
            fixed(cur.t, 2) +
            ' s' +
            (ref ? '，对照 ' + fixed(ref.t, 2) + ' s' : ''),
          { cur, ref, tmax, s }
        )
        const changed = { conc: '初始浓度', temp: '反应温度', cat: '催化剂' }[changes[0]]
        return [
          chart,
          label('当前用时', fixed(cur.t, 2) + ' s') +
            label('对照用时', ref ? fixed(ref.t, 2) + ' s' : '待记录') +
            label('当前速率 / 对照速率', ref ? fixed(ref.t / cur.t) : '—'),
          !ref
            ? '曲线上 10 mL 处的点就是比较基准。记录一次，然后改变条件。'
            : !changes.length
              ? '对照曲线已保存。改变一个参数，无需再次记录。'
              : changes.length === 1
                ? '只改变了' +
                  changed +
                  '。按 10 mL 除以用时，当前平均产气速率是对照的 ' +
                  fixed(ref.t / cur.t) +
                  ' 倍。'
                : '同时改变多个条件，速率差异不能归因给单一因素。恢复其中一些条件再比较。',
          changes.length === 1 || '对照任务 · 保持另外两个变量相同。',
          '相同气体体积和相同温压下，平均产气速率之比等于用时的反比。这里只控制了比较的进度，不能把平均速率比当作全程任意时刻的瞬时速率比。',
        ]
      }
    )
  }

  if (index === 27) {
    let [seen, views] = memory([false, new Set()], () => [seen, views])
    activity(
      '比较断路与闭路，用指针和气泡判断电子定向移动的方向。',
      buttons([
        ['close', '闭合电路', 1],
        ['open', '断开电路'],
      ]) +
        check('reverse', '对调电流计接线') +
        check('conventional', '观察约定电流方向') +
        tip('稀硫酸中放入锌片和铜片，两极不接触。忽略锌表面局部反应，仪表只示意偏转方向。'),
      ({ reverse, conventional }, action) => {
        if (action === 'close') seen = true
        if (action === 'open') seen = false
        disabled('close', seen)
        disabled('open', !seen)
        if (seen) views.add(conventional)
        const sign = seen ? (reverse ? -1 : 1) : 0
        const circuit = scene('锌铜电池电路图，电流计' + (!seen ? '无偏转' : reverse ? '左偏' : '右偏'), {
          reverse,
          seen,
          sign,
          conventional,
        })
        return [
          circuit,
          label('铜片表面', seen ? '出现气泡' : '无明显气泡') +
            label('电流计', seen ? (reverse ? '左偏' : '右偏') : '零位'),
          !seen
            ? '外电路断开，没有持续通过电流计的电流。'
            : '锌被氧化。铜片上 H⁺ 得电子生成 H₂。' +
              (reverse ? '接线对调改变偏转方向，不改变电极反应。' : '切换方向，比较约定电流与电子运动。'),
          views.size === 2 || '闭合电路后对比电子运动与约定电流方向。',
          '负极 Zn → Zn²⁺ + 2e⁻，正极 2H⁺ + 2e⁻ → H₂↑。电子经导线从锌到铜，约定电流从铜到锌。溶液内由离子迁移导电。',
        ]
      }
    )
  }

  if (index === 28) {
    let [seen] = memory([new Set()], () => [seen])
    const names = ['甲烷', '乙烷', '乙烯', '正丁烷', '异丁烷']
    activity(
      '转动模型，先比较乙烷和乙烯，再数两种丁烷骨架中每个碳的相邻碳数。',
      select('model', '模型', names) +
        range('spin', '整体转角', 0, 360, 5, 20, '°') +
        range('twist', '绕中间单键转动', 0, 360, 5, 60, '°') +
        tip('深色球代表碳，白球代表氢。两种丁烷只画碳骨架。大小与键长为示意，空间位置按理想键角生成。'),
      ({ model, spin, twist }) => {
        const free = model === 1 || model === 3
        field('twist').disabled = !free
        field('twist').closest('label').hidden = !free
        const nodes = [],
          links = []
        function atom(x, y, z, carbon = true) {
          return nodes.push({ x, y, z, carbon }) - 1
        }
        function bond(a, b, two = false) {
          links.push({ a, b, two })
        }
        const rad = Math.PI / 180,
          tau = 2 * Math.PI
        const tetra = [
          [1, 1, 1],
          [1, -1, -1],
          [-1, 1, -1],
          [-1, -1, 1],
        ]
        if (model === 0 || model === 4) {
          const center = atom(0, 0, 0),
            size = model === 0 ? 36 : 43
          for (const [x, y, z] of tetra.slice(0, model === 4 ? 3 : 4))
            bond(center, atom(size * x, size * y, size * z, model === 4))
        } else {
          const spacing = model === 2 ? 37 : 35
          const left = atom(-spacing, 0, 0),
            right = atom(spacing, 0, 0)
          bond(left, right, model === 2)
          for (const side of [-1, 1]) {
            const count = model === 1 ? 3 : model === 2 ? 2 : 1
            const r = model === 3 ? 70 : 52,
              cos = model === 2 ? 0.5 : 1 / 3
            for (let k = 0; k < count; k++) {
              const angle = (tau * k) / count + (side > 0 && free ? twist * rad : 0)
              const y = r * Math.sqrt(1 - cos * cos)
              bond(
                side < 0 ? left : right,
                atom(side * (spacing + r * cos), y * Math.cos(angle), y * Math.sin(angle), model === 3)
              )
            }
          }
        }
        // 先绕碳碳键转动，再变换相机方向，避免把投影中的交叠误作新键。
        const projected = nodes.map((p) => {
          const a = spin * rad,
            b = 26 * rad,
            c = Math.cos(a),
            s = Math.sin(a)
          const z = p.z * c - p.x * s
          return {
            x: 160 + p.x * c + p.z * s,
            y: 106 + p.y * Math.cos(b) - z * Math.sin(b),
            z: p.y * Math.sin(b) + z * Math.cos(b),
            carbon: p.carbon,
          }
        })

        seen.add(model)
        const info = [
          '四个 C—H 键指向四面体的顶点。',
          '两碳之间仅有一个 σ 键。绕单键旋转，氢原子相对位置改变。',
          '双键限制转动，两个碳和四个氢共面。整体转动可看到平面的侧视图。',
          '中间两个碳各连两个碳。转动中间单键后，仍是同一种连接方式。',
          '中心碳连接三个碳，支链无法靠正丁烷简单旋转得到。',
        ][model]
        const compare = [1, 2, 3, 4].filter((i) => !seen.has(i))
        return [
          scene(
            names[model] + '结构模型，整体转角 ' + spin + ' 度' + (free ? '，单键转角 ' + twist + ' 度' : ''),
            { projected, links, spin, twist, model, name: names[model], free }
          ),
          label('分子式', ['CH₄', 'C₂H₆', 'C₂H₄', 'C₄H₁₀', 'C₄H₁₀'][model]) +
            label('相邻碳数 · 从少到多', ['0', '1，1', '1，1', '1，1，2，2', '1，1，1，3'][model]),
          info,
          !compare.length || '继续对比 · ' + compare.map((i) => names[i]).join('、'),
          '判断构造异构，先核对分子式，再比较原子连接。乙烷和乙烯分子式不同。正丁烷和异丁烷分子式相同，碳骨架的连接不同。',
        ]
      }
    )
  }

  if (index === 29) {
    let [tested] = memory([new Set()], () => [tested])
    activity(
      '分取乙醇、乙酸两份试液。用碳酸氢钠区分，再查看乙醇的氧化证据。',
      select('test', '实验项目', ['NaHCO₃ 鉴别', '乙醇与热 CuO', '乙酸与乙醇酯化']) +
        buttons([['run', '观察现象', 1]]) +
        tip('各实验使用新样品。反应条件为课堂演示设定，不可直接闻试剂，也不要在家加热有机物。'),
      ({ test }, action) => {
        const run = action === 'run'
        if (run) tested.add(test)
        return [
          scene(
            ['乙醇、乙酸与碳酸氢钠溶液', '热氧化铜与乙醇反应的铜丝颜色对照', '酯化产物接收液分层'][test] +
              (run ? '，已反应' : '，待反应'),
            { test, run }
          ),
          label('已观察', tested.size + ' / 3'),
          !run
            ? '切换项目后点击观察，先描述现象，再判断反应类型。'
            : [
                '乙酸试管出现气泡。CH₃COOH + HCO₃⁻ → CH₃COO⁻ + CO₂↑ + H₂O。乙醇不发生这一反应。',
                '黑色氧化铜转为红色铜。CH₃CH₂OH + CuO → CH₃CHO + Cu + H₂O。乙醇被氧化。',
                '适宜条件下乙酸与乙醇可逆生成乙酸乙酯与水。接收液分层只提示有难溶液体，不能仅凭外观证明纯度。',
              ][test],
          tested.size === 3 || '轮换三个项目，记录气体、颜色和液体分层。',
          '同样含有 —OH，羧基表现出能与 HCO₃⁻ 反应的酸性，普通醇羟基没有这种表现。两种水溶液都不能用活泼金属可靠区分。',
        ]
      }
    )
  }

  if (index === 30) {
    let [reversed, plated] = memory([false, false], () => [reversed, plated])
    activity(
      '给标有星号的铜片镀铜。换一次接线，比较待镀片质量的增减。',
      range('amps', '电流', 0.1, 1, 0.1, 0.5, ' A', 1) +
        range('time', '通电时间', 1, 10, 1, 5, ' min') +
        check('cathode', '待镀片接负极') +
        check('wet', '称量时带有 10 mg 残液') +
        buttons([['run', '通电并称量', 1]]) +
        tip(
          '两极均为纯铜，待镀片初始干重 5.000 g。溶液为 CuSO₄，取 Cu 为 64 g/mol、F = 96500 C/mol，忽略副反应。'
        ),
      ({ amps, time, cathode, wet }, action) => {
        const run = action === 'run'
        if (run && cathode && !wet) plated = true
        if (run && !cathode) reversed = true
        const charge = amps * time * 60,
          delta = run ? ((32 * charge) / 96500) * (cathode ? 1 : -1) : 0
        const d = Math.sign(delta) * Math.sqrt(Math.abs(delta)) * 18
        return [
          scene(
            '铜电镀槽，左边是待镀件，连接电源' +
              (cathode ? '负' : '正') +
              '极' +
              (run ? (cathode ? '，质量增加' : '，质量减少') : ''),
            { amps, time, cathode, wet, d, run }
          ),
          label('通过电量', run ? fixed(charge, 0) + ' C' : '—') +
            label('待镀片示数', run ? fixed(5 + delta + (wet ? 0.01 : 0), 4) + ' g' : '—') +
            label('待镀片铜的变化', run ? (delta > 0 ? '+' : '') + fixed(delta * 1000, 1) + ' mg' : '—'),
          !run
            ? '先选接线和称量条件，再通电。每次计算均使用原始样片。'
            : cathode
              ? '待镀片作阴极，Cu²⁺ + 2e⁻ → Cu，质量增加。' +
                (wet ? '未干燥的残液使天平读数偏大。' : '铜阳极同时失去等量铜。')
              : '待镀片接正极，Cu → Cu²⁺ + 2e⁻，自身溶解，质量反而减小。',
          (reversed && plated) ||
            (!reversed ? '对照任务 · 观察接正极时的结果。' : '将待镀片接负极，干燥后称量。'),
          '电极由电源连接决定。理论镀层质量 m = MIt/(2F)，t 用秒。天平增重仅在洗净干燥且无镀层损失时才等于析出铜的质量。',
        ]
      }
    )
  }

  if (index === 31) {
    let [supplying, baseline] = memory([true, false], () => [supplying, baseline])
    activity(
      '比较开路、带载和停止供给反应物后的输出。检查电源是否能持续做功。',
      select('load', '外电路', ['开路', '10 Ω 电阻', '20 Ω 电阻', '40 Ω 电阻']) +
        buttons([
          ['stop', '停供反应物', 1],
          ['supply', '恢复供给'],
        ]) +
        range('time', '停供后经过', 0, 60, 5, 0, ' s') +
        tip(
          '教学套件示例曲线。稳态电动势取 0.90 V、等效内阻 2 Ω，停供后按 15 s 的时间常数衰减。实际读数由套件和负载决定。'
        ),
      ({ load, time }, action) => {
        if (action === 'stop') {
          supplying = false
          set('time', 0)
          time = 0
        }
        if (action === 'supply' || action === 'load') {
          supplying = true
          set('time', 0)
          time = 0
        }
        disabled('stop', !supplying)
        disabled('supply', supplying)
        field('time').disabled = supplying
        const resistance = [0, 10, 20, 40][load],
          u0 = load ? (0.9 * resistance) / (resistance + 2) : 0.9
        const u = u0 * Math.exp(-time / 15),
          power = load ? (1000 * u * u) / resistance : 0
        if (supplying && load) baseline = true
        return [
          scene('停供后端电压的模拟曲线，当前输出 ' + fixed(u, 3) + ' 伏', {
            time,
            u0,
            u,
            supplying,
            resistance,
          }),
          label('端电压', fixed(u, 3) + ' V') + label('负载功率', fixed(power, 2) + ' mW'),
          !load
            ? '开路时电压表有示数，外电路电流为零，负载没有得到功率。'
            : supplying
              ? '供给时，虚线表示稳定的带载电压。停供后向右拖动时间，观察输出衰减。'
              : time < 15
                ? '电极上仍有残余反应物，不能把刚刚停供的读数当作零。'
                : '电压随残余反应物消耗而下降。切回供给条件，比较稳态输出和停供读数。',
          (baseline && !supplying && time >= 30 && load > 0) ||
            '先接入电阻，再停供，查看 30 s 或更久后的读数。',
          '带载时 P = U²/R，单位为 W。相同电阻下比较稳态与停供后的电压，排除仅凭开路电压判断功率的错误。切换负载时自动恢复稳态。',
        ]
      }
    )
  }

  if (index === 32) {
    let [seen] = memory([false], () => [seen])
    activity(
      '用等体积水作对照，判断加 KSCN 后的红色变化是否只由稀释造成。',
      range('volume', '甲加 5 mmol/L KSCN', 0, 5, 0.5, 0, ' mL', 1) +
        check('control', '乙加等体积水') +
        tip(
          '两管各 10 mL，Fe³⁺ 与 SCN⁻ 的初始分析浓度均为 1 mmol/L。固定温度，采用 K = 1000 L/mol 的单配合物模型。等光程横向观察。'
        ),
      ({ volume, control }) => {
        // mmol/L 作数值单位，K = 1 L/mmol。取二次方程较小根以满足物料守恒。
        function sample(vol, added) {
          const a = 10 / (10 + vol),
            b = (10 + added * 5) / (10 + vol)
          return (2 * a * b) / (1 + a + b + Math.sqrt((1 + a + b) ** 2 - 4 * a * b))
        }
        const A = sample(volume, volume),
          B = sample(control ? volume : 0, 0)
        const tint = (x) =>
          'rgb(' + [255 - 133 * x, 245 - 357 * x, 238 - 340 * x].map(Math.round).join(',') + ')'
        if (volume && !control) seen = true
        return [
          scene('甲乙两管等光程观察，配离子浓度分别为 ' + fixed(A, 3) + ' 和 ' + fixed(B, 3) + ' mmol/L', {
            volume,
            control,
            A,
            B,
            ca: tint(A),
            cb: tint(B),
          }),
          label('甲 · 配离子浓度', fixed(A, 3) + ' mmol/L') +
            label('乙 · 配离子浓度', fixed(B, 3) + ' mmol/L'),
          !volume
            ? '起始两管颜色相同。增加甲的 KSCN 加入量。'
            : !control
              ? '甲的体积也变了。给乙补入等体积水，才能把稀释效应单独分离出来。'
              : '等体积对照下，甲比乙红。SCN⁻ 浓度增大促进红色配离子生成。比较的是甲与乙同一时刻的浓度。',
          (seen && control && volume > 0) ||
            (!seen ? '比较任务 · 先只向甲加入 KSCN。' : '让乙补入等体积水，比较红色深浅。'),
          'Fe³⁺ + SCN⁻ ⇌ [FeSCN]²⁺。加入试剂引起的浓度变化与加水稀释同时发生。甲、乙稀释程度一致时，颜色差异支持增加反应物促进生成配离子。',
        ]
      }
    )
  }

  if (index === 33) {
    let [reading, stable, bubble] = memory([0, false, false], () => [reading, stable, bubble])
    activity(
      '用 0.0500 mol/L NaOH 滴定 20.00 mL 盐酸。找到浅粉红终点，读数并比较尖嘴气泡的影响。',
      check('air', '初始尖嘴有气泡 · 占 0.10 mL') +
        buttons([
          ['near', '快滴至读数差 19.50 mL'],
          ['tenth', '加 0.10 mL'],
          ['drop', '加 0.02 mL', 1],
          ['wait', '振荡并观察 30 s'],
          ['again', '换一份样品'],
        ]) +
        tip('25 ℃、指示剂为酚酞。模拟滴定管初读数 0.30 mL，快滴按读数差控制。改变气泡设置将换用新样。'),
      ({ air }, action) => {
        if (action === 'air' || action === 'again') {
          reading = 0
          stable = false
        }
        if (action === 'near') reading = 1950
        if (action === 'tenth') reading += 10
        if (action === 'drop') reading += 2
        if (['near', 'tenth', 'drop'].includes(action)) stable = false
        bubble = air ? 10 : 0
        const delivered = Math.max(0, reading - bubble) / 100
        const total = 20 + delivered
        const delta = (0.05 * (delivered - 20)) / total
        const ph =
          delta === 0
            ? 7
            : delta > 0
              ? 14 + Math.log10((delta + Math.sqrt(delta ** 2 + 4e-14)) / 2)
              : -Math.log10((-delta + Math.sqrt(delta ** 2 + 4e-14)) / 2)
        const slight = ph >= 8.2 && ph <= 9.6
        if (action === 'wait') stable = true
        disabled('near', reading >= 1950)
        disabled('tenth', reading > 2460)
        disabled('drop', reading >= 2470)
        const color = ph < 8.2 ? clear : slight ? '#f8dce6' : ph < 10.5 ? '#e580a7' : '#c23779'
        const burette = (30 + reading) / 100
        const shadeName = ph < 8.2 ? '无色' : slight ? '浅粉红色' : '粉红色过深'
        return [
          scene('滴定管读数 ' + fixed(burette) + ' mL，锥形瓶内' + shadeName, {
            reading,
            level: burette,
            stable,
            color,
            bubble,
            shadeName,
          }),
          label('读数差', fixed(reading / 100) + ' mL') +
            label('实际进入瓶中', fixed(delivered) + ' mL') +
            label(
              '按读数计算的盐酸浓度',
              stable && slight ? fixed((0.05 * reading) / 100 / 20, 5) + ' mol/L' : '待判断终点'
            ),
          stable && slight
            ? air
              ? '颜色保持，但尖嘴原有气泡使读数差偏大。排除气泡后再测。'
              : '浅粉红色保持 30 s。终点比恰好中和略晚，计算时保留实际读数。'
            : ph < 8.2
              ? '溶液仍无色，接近终点时改用 0.02 mL 小步加入。'
              : slight
                ? '已出现浅粉红色。暂停滴加，检查振荡后颜色能否保持。'
                : '颜色过深，已明显过量。换一份样品重试，不能倒回滴定液。',
          (stable && slight && !air) || '在无气泡条件下找到浅粉红色终点并观察 30 s。',
          'c酸 = c碱 × (末读数 − 初读数) / V酸。恰好中和时消耗 20.00 mL 碱液，酚酞显色需极少量碱过量。若尖嘴气泡消失，读数差还包括填充尖嘴的液体，结果偏高。',
        ]
      }
    )
  }

  if (index === 34) {
    let [compare] = memory([false], () => [compare])
    activity(
      '同温同浓度下对比碳酸钠与氯化钠的 pH，再模拟试纸预先沾水。',
      select('salt', '样品', ['NaCl', 'Na₂CO₃', 'NaHCO₃'], 1) +
        select('conc', '分析浓度', ['0.001 mol/L', '0.010 mol/L', '0.100 mol/L'], 1) +
        check('wet', '试纸预先沾水 · 局部稀释为一半') +
        buttons([['test', '点样测 pH', 1]]) +
        tip(
          '右边是相同初始浓度的 NaCl 对照。25 ℃，忽略空气中的 CO₂，以平衡模型估算 pH。试纸色块只用于粗略比较。'
        ),
      ({ salt, conc, wet }, action) => {
        const run = action === 'test',
          C = [0.001, 0.01, 0.1][conc] * (wet ? 0.5 : 1)
        function solve() {
          if (!salt) return 7
          const na = (salt === 1 ? 2 : 1) * C,
            k1 = 4.3e-7,
            k2 = 4.7e-11
          let lo = 0,
            hi = 14
          for (let i = 0; i < 56; i++) {
            const p = (lo + hi) / 2,
              H = 10 ** -p
            const A = (C * (k1 * H + 2 * k1 * k2)) / (H * H + k1 * H + k1 * k2)
            if (H + na > A + 1e-14 / H) lo = p
            else hi = p
          }
          return (lo + hi) / 2
        }
        const p = solve()
        if (run && salt === 1 && !wet) compare = true
        const tint = (v) => (v < 7.5 ? '#6eae79' : v < 9 ? '#469c98' : v < 11 ? '#3e73b5' : '#6655a8')
        return [
          scene('pH 试纸对照，' + (run ? '模型计算值 ' + fixed(p, 2) + '，对照 7.00' : '待点样'), {
            salt,
            run,
            wet,
            ph: p,
            c1: tint(p),
            c2: tint(7),
          }),
          label('试纸处样品浓度', Number(C.toPrecision(3)) + ' mol/L'),
          !run
            ? '点样观察。变换浓度或试纸条件后需要重新点样。'
            : !salt
              ? '两边均为 NaCl，等温条件下溶液近中性。'
              : wet
                ? '预先润湿使局部样液变稀，测得的碱性比原溶液弱。'
                : salt === 1
                  ? '碳酸钠溶液显碱性。CO₃²⁻ 的水解产生 OH⁻，NaCl 对照近中性。'
                  : 'HCO₃⁻ 能电离也能水解，本模型中水解趋势更强。',
          (compare && wet && run && salt === 1) ||
            (!compare ? '用未沾水试纸比较 Na₂CO₃ 与 NaCl。' : '保持 Na₂CO₃ 条件，改用预先沾水的试纸点样。'),
          'CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻。稀释可提高水解程度，却会降低 OH⁻ 浓度。用 pH 解释碱性洗涤作用需排除温度等其他因素。',
        ]
      }
    )
  }

  if (index === 35) {
    let [drop, solidSeen] = memory([0, false], () => [drop, solidSeen])
    activity(
      '向硫酸铜溶液逐步加入氨水，找出沉淀生成和重新溶解的两个阶段。',
      buttons([
        ['add', '增加一份氨水', 1],
        ['less', '回看上一步'],
        ['extra', '调至过量'],
      ]) + tip('左管为等体积加水对照。每份表示一个相对加样量，颜色和沉淀高度仅示意趋势。含铜废液须回收。'),
      (_, action) => {
        if (action === 'add') drop++
        if (action === 'less') drop--
        if (action === 'extra') drop = 8
        disabled('add', drop >= 8)
        disabled('less', !drop)
        disabled('extra', drop >= 8)
        const d = [0, 12, 21, 31, 27, 19, 11, 5, 0][drop]
        if (d) solidSeen = true
        const tint = [
          blue,
          '#a6d4ec',
          '#b2dcee',
          '#b6dcf0',
          '#749fdd',
          '#4a71cc',
          '#3056ba',
          '#1943a8',
          '#113797',
        ][drop]
        return [
          scene('左管加水对照，右管加入氨水，第 ' + drop + ' 阶段，' + (d ? '浅蓝色沉淀' : '无沉淀'), {
            drop,
            d,
            tint,
          }),
          label('氨水相对用量', drop + ' / 8') + label('铜的化合价', '+2'),
          !drop
            ? '起始两份均为硫酸铜溶液。先少量加入，再逐渐过量。'
            : drop < 4
              ? '少量氨水提供 OH⁻，出现浅蓝色 Cu(OH)₂ 沉淀。'
              : drop < 8
                ? '随着 NH₃ 增多，沉淀逐渐溶解，溶液颜色加深。'
                : '沉淀已溶解，溶液呈深蓝色。对照管加水后没有出现相同的颜色变化。',
          (solidSeen && drop === 8) ||
            (!solidSeen ? '先观察少量氨水引起的沉淀。' : '继续加至过量，观察沉淀是否消失。'),
          '先有 Cu²⁺ + 2OH⁻ → Cu(OH)₂↓。随后 Cu(OH)₂ + 4NH₃ ⇌ [Cu(NH₃)₄]²⁺ + 2OH⁻。过量氨促使铜形成配离子，属于配位平衡变化，铜的价态保持不变。',
        ]
      }
    )
  }

  if (index === 36) {
    let [water, salt] = memory([false, false], () => [water, salt])
    activity(
      '比较同一批酯化馏出物在不同接收液中的表现，找到保留目标酯并除去酸的方案。',
      select('liquid', '接收液', ['水', '饱和 Na₂CO₃ 溶液', 'NaOH 溶液并长时间加热']) +
        check('dipped', '导管末端浸入接收液') +
        buttons([['collect', '模拟接收并静置', 1]]) +
        tip(
          '左侧代表教师已完成的酯化装置，省略热源与固定件。右侧比较分离条件，仅为模拟，不能据此自行搭建或加热。'
        ),
      ({ liquid, dipped }, action) => {
        const run = action === 'collect' && !dipped
        if (run && !liquid) water = true
        if (run && liquid === 1) salt = true
        const height = !run || liquid === 2 ? 0 : liquid ? 22 : 10
        return [
          scene(
            '接收装置，导管末端' +
              (dipped ? '浸入液体' : '高于液面') +
              (height ? '，上方有机层高度为定性示意' : ''),
            { liquid, dipped, height, run }
          ),
          label('管口位置', dipped ? '低于液面，有倒吸风险' : '液面上方') +
            label('上层油状液体', !run ? '待观察' : ['可见', '较多', '明显减少或消失'][liquid]),
          dipped
            ? '当前管口浸入液面。冷却时可能倒吸，模拟已暂停。'
            : !run
              ? '馏出物含乙酸乙酯及少量乙酸、乙醇。分别选择接收液，比较处理后有机层。'
              : [
                  '水可溶解乙醇和部分乙酸，少量酯也溶于水。',
                  '碳酸钠中和乙酸，乙醇进入水层，酯在盐溶液中的溶解度较低，分层更明显。',
                  '强碱长时间加热会使目标酯水解，分离过程中损失产物。',
                ][liquid],
          (water && salt) || (!water ? '以水作接收液，观察一次。' : '换成饱和碳酸钠溶液，对比有机层。'),
          '乙酸 + 乙醇 ⇌ 乙酸乙酯 + 水。分离要看三点，除去酸，洗去醇，尽量保留酯。层的位置取决于密度，不能仅凭气味或分层认定纯度。',
        ]
      }
    )
  }

  if (index === 37) {
    let [added, heated, positive, negative] = memory([false, false, false, false], () => [
      added,
      heated,
      positive,
      negative,
    ])
    activity(
      '用新制氢氧化铜检验乙醛，乙醇作对照。再检查酸性杂质是否干扰判断。',
      check('acid', '两份样品均含足以消耗试剂的余酸') +
        buttons([
          ['mix', '加入两份样品', 1],
          ['heat', '模拟加热', 1],
        ]) +
        tip('更改样品条件会重新取样。采用课堂新制碱性 Cu(OH)₂ 悬浊液的定性模型，含铜废液应回收。'),
      ({ acid }, action) => {
        if (action === 'acid') added = heated = false
        if (action === 'mix') added = true
        if (action === 'heat') heated = true
        disabled('mix', added)
        disabled('heat', !added || heated)
        const interfere = added && acid
        const a = interfere ? '澄清浅蓝色' : heated ? '砖红色沉淀' : '蓝色悬浊液'
        const b = interfere ? '澄清浅蓝色' : heated ? '无砖红色沉淀' : '蓝色悬浊液'
        if (heated && !acid) positive = true
        if (heated && acid) negative = true
        return [
          scene('新制氢氧化铜，甲' + a + '，乙' + b, { added, heated, interfere, a, b }),
          label('反应环境', interfere ? '酸过量' : '碱性') + label('条件', heated ? '已加热' : '未加热'),
          !added
            ? '初始两管均为蓝色悬浊液，分开比较乙醛与乙醇。'
            : !heated
              ? interfere
                ? '余酸溶解了 Cu(OH)₂。观察后续加热是否还能检出乙醛。'
                : '已经加样。比较同样加热条件下有无砖红色沉淀。'
              : interfere
                ? '两管均无砖红色沉淀。碱性条件被破坏，不能据此断定甲中不存在醛基。'
                : '甲产生砖红色 Cu₂O。乙醇对照没有砖红色沉淀，Cu(OH)₂ 受热可分解为黑色 CuO。',
          (positive && negative) ||
            (!positive ? '在碱性条件下完成两份样品的对照。' : '再勾选含余酸条件，重新加样并加热。'),
          '乙醛的醛基有还原性，Cu²⁺ 被还原为 +1 价。试剂、碱性环境和加热条件必须满足。未知样品还需排除其他还原性物质。',
        ]
      }
    )
  }

  if (index === 38) {
    let [cold, i2, neutral, copper, seen] = memory([false, false, false, false, new Set()], () => [
      cold,
      i2,
      neutral,
      copper,
      seen,
    ])
    activity(
      '从不同时刻的淀粉水解液取样。用两项检验判断哪些证据支持部分水解。',
      select('time', '取样时刻', ['加酸初期', '反应一段时间后', '充分水解后'], 1) +
        buttons([
          ['split', '冷却并分成两份', 1],
          ['iodine', '甲滴加碘液'],
          ['base', '乙中和并调成碱性'],
          ['cu', '乙加新制 Cu(OH)₂ 并加热'],
          ['retry', '重新取样'],
        ]) +
        tip('同一时刻可重复取样。默认原料为纯淀粉，采用淀粉与还原糖的简化检验模型。'),
      ({ time }, action) => {
        if (action === 'time' || action === 'retry') cold = i2 = neutral = copper = false
        if (action === 'split') cold = true
        if (action === 'iodine') i2 = true
        if (action === 'base') neutral = true
        if (action === 'cu') copper = true
        disabled('split', cold)
        disabled('iodine', !cold || i2)
        disabled('base', !cold || copper || neutral)
        disabled('cu', !cold || copper)
        const starch = time < 2,
          sugar = time > 0
        const a = !i2 ? '待检验' : starch ? '显蓝色' : '不显蓝色'
        const b = !copper ? '待检验' : !neutral ? '余酸干扰' : sugar ? '砖红色沉淀' : '无砖红色沉淀'
        if (cold && i2 && neutral && copper) seen.add(time)
        return [
          scene(cold ? '水解液，甲' + a + '，乙' + b : '水解样品冷却后分成两份检验', {
            time,
            cold,
            i2,
            neutral,
            copper,
            starch,
            sugar,
            a,
            b,
          }),
          label('乙的酸碱条件', !cold ? '未分样' : neutral ? '已调至碱性' : '酸性') +
            label('有效对照时刻', seen.size + ' / 3'),
          !cold
            ? '先冷却，避免温度影响碘与淀粉的显色。'
            : copper && !neutral
              ? '余酸会消耗 Cu(OH)₂，乙的结果无效。重新取样，在加铜试剂前调成碱性。'
              : !i2 || !copper
                ? '甲、乙各回答一个问题，保留两项证据再下结论。'
                : [
                    '检测到淀粉，未检出还原糖。此时没有足够证据说明水解已发生。',
                    '甲显蓝，说明仍有淀粉。乙出现砖红色沉淀，说明产生了还原糖。两者共同支持部分水解。',
                    '未检出淀粉，检出还原糖。与充分水解相符，但碘液不显蓝本身不能证明全部转为葡萄糖。',
                  ][time],
          (seen.has(1) && seen.size > 1) ||
            (!seen.has(1) ? '先在反应中途取得两项有效证据。' : '再选另一个取样时刻完成相同检验。'),
          '仅有碘液显蓝，无法区分尚未水解和部分水解。仅有还原糖检验阳性，也无法判断是否仍有淀粉。两份样品必须来自同一时刻。',
        ]
      }
    )
  }
}
;
// practicals-physics.js
'use strict'

// The order follows data/experiments.js. Each bench owns its instruments and readings.
;(() => {
  const { PI, abs, cos, sin, sqrt, min, max, atan2, hypot, round, exp } = Math
  const fmt = (v, n = 2) => String(+v.toFixed(n)),
    rad = (x) => (x * PI) / 180

  const chart = (xname, yname, pts, xmax, ymax, neg = false, curve = []) => ({
    xname,
    yname,
    pts,
    xmax,
    ymax,
    neg,
    curve,
  })
  const plot = (chart) => benchInk.graph(chart)
  const range = (key, title, v, lo, hi, step, unit = '') => ({ key, title, v, lo, hi, step, unit })
  const choice = (key, title, opts, v = 0) => ({ key, title, opts, v })
  const task = (ask, ans, hint, reason, tol = 0.005) => ({ ask, ans, hint, reason, tol })
  const sample = (n, f) => Array.from({ length: n }, (_, i) => f(i))

  // Each drawing has its own geometric scale. Timelines are normalized to [0, 1].
  const labs = [
    {
      instrument: '打点计时器 · 50 Hz',
      goal: '通电后释放小车。移动取样点 B，观察前后两段纸带间距的变化。每个小点间隔 0.020 s。',
      controls: [
        range('n', '中心点序号', 9, 6, 13, 1),
        range('gap', '单侧打点间隔数', 4, 2, 5, 1),
        range('a', '小车加速度', 1.5, 0.5, 2.5, 0.5, 'm/s²'),
      ],
      play: '释放小车',
      read({ n, gap, a }, p) {
        const X = (i) => 1000 * (0.25 * i * 0.02 + 0.5 * a * (i * 0.02) ** 2),
          L = n - gap,
          H = n + gap,
          scale = 314 / X(18),
          cx = (i) => 23 + X(i) * scale
        const g = labPlates[0].draw({ n, a, L, H, X, cx, scale, time: p })
        const v = (X(H) - X(L)) / (2 * gap * 0.02) / 1000
        return {
          g,
          values: [
            ['A 的位置', fmt(X(L)) + ' mm'],
            ['B 的位置', fmt(X(n)) + ' mm'],
            ['C 的位置', fmt(X(H)) + ' mm'],
          ],
          note:
            'A 到 C 跨 ' +
            2 * gap +
            ' 个间隔，历时 ' +
            fmt(2 * gap * 0.02) +
            ' s。注意计数点的个数比间隔数多 1。',
          q: task(
            '估计 B 点速度（m/s，保留三位小数）',
            v,
            '用 C、A 的位置差除以两点间的时间，先把 mm 化为 m。',
            'v = (' +
              fmt(X(H)) +
              ' − ' +
              fmt(X(L)) +
              ') ÷ 1000 ÷ ' +
              fmt(0.04 * gap) +
              ' = ' +
              fmt(v, 3) +
              ' m/s。匀变速时这正是中间时刻的速度，若加速度在变，需缩短取样时间。',
            0.0006
          ),
        }
      },
    },
    {
      instrument: '弹簧测力架 · g 取 10 m/s²',
      goal: '先移去全部砝码读取原长，再逐次加砝码。比较相同弹簧的至少两组数据，切换横轴观察截距。',
      controls: [
        range('m', '砝码总质量', 150, 0, 300, 25, 'g'),
        choice('spring', '弹簧', ['甲', '乙']),
        choice('axis', '横轴', ['伸长量', '总长度']),
      ],
      read({ m, spring, axis }) {
        const k = spring ? 75 : 50,
          F = m / 100,
          x = (100 * F) / k,
          L = 12 + x,
          y = 22 + 7 * L
        const g = labPlates[1].draw({ m, spring, axis, y })
        const X = (t) => (axis ? t + 12 : t)
        return {
          g,
          values: [
            ['砝码重力', fmt(F) + ' N'],
            ['自然长度', '12.0 cm'],
            ['当前长度', fmt(L, 3) + ' cm'],
          ],
          chart: chart(axis ? 'L / cm' : 'x / cm', 'F / N', [[X(x), F]], axis ? 20 : 6, 3, false, [
            [X(0), 0],
            [X(300 / k), 3],
          ]),
          note: axis
            ? '用总长度作横轴，零拉力点落在 12 cm 处，直线斜率没有改变。'
            : '在弹性限度内，力与伸长量成正比。读数时视线与刻度尺垂直。',
          q: m
            ? task(
                '求所选弹簧的劲度系数（N/m）',
                k,
                '用重力除以伸长量，伸长量换成 m。',
                '模拟伸长量约为 ' +
                  fmt(x, 3) +
                  ' cm。k = ' +
                  fmt(F) +
                  ' ÷ ' +
                  fmt(x / 100, 5) +
                  ' ≈ ' +
                  k +
                  ' N/m。直接用总长会低估劲度系数。',
                0.5
              )
            : null,
          hold: '原长已读出。加上砝码，再测劲度系数。',
        }
      },
    },
    {
      instrument: '双测力计 · 等效替代',
      goal: '两把测力计把橡皮条的结点拉到 O。换用一把，沿合力方向拉到同一位置，需要多大拉力？调节读数，使青色圆环的中心与橙点重合。',
      controls: [
        range('a', '拉力 F₁', 3, 1, 5, 0.5, 'N'),
        range('b', '拉力 F₂', 4, 1, 5, 0.5, 'N'),
        range('angle', '两拉力夹角', 90, 30, 150, 15, '°'),
        range('pull', '单力表读数', 3, 0, 10, 0.1, 'N'),
      ],
      read({ a, b, angle, pull }) {
        const h = rad(angle),
          α = atan2(b * sin(h), a + b * cos(h)),
          A = [16 * a * cos(α), -16 * a * sin(α)],
          B = [16 * b * cos(h - α), 16 * b * sin(h - α)],
          X = A[0] + B[0],
          Y = A[1] + B[1],
          F = hypot(X, Y) / 16
        const g = labPlates[2].draw({ A, B, X, Y, F, pull })
        return {
          g,
          values: [
            ['力 F₁', a + ' N'],
            ['力 F₂', b + ' N'],
            ['两次拉动', abs(pull - F) <= 0.06 ? '端点重合' : pull > F ? '单力过大' : '单力不足'],
          ],
          note: '两次都沿合力方向比较，在同一比例尺下看端点是否重合。只有两力方向相同，合力大小才等于两个示数之和。',
          q: task(
            '两拉力的合力大小是多少（N，保留一位小数）？',
            F,
            '调节单力表直到图示的环心与橙点重合，或按平行四边形求对角线长。',
            'F = √(F₁²+F₂²+2F₁F₂cosθ) ≈ ' + F.toFixed(1) + ' N。保持结点位置相同，橡皮条的形变和受力才相同。',
            0.051
          ),
        }
      },
    },
    {
      instrument: '小车 · 力传感器与位移计',
      goal: '从静止拉车 0.60 s。切换研究量，固定另外的量再调节滑块。试试补偿不完全时，图线还过原点吗？',
      controls: [
        range('F', '传感器拉力', 1, 0.4, 1.6, 0.2, 'N'),
        range('M', '小车总质量', 0.5, 0.25, 1, 0.05, 'kg'),
        choice('drag', '阻力补偿', ['已补偿', '仍有 0.2 N 阻力']),
        choice('axis', '研究量', ['拉力 F', '质量倒数 1/m']),
      ],
      play: '牵引小车',
      read({ F, M, drag, axis }, p) {
        const f = 0.2 * drag,
          a = (F - f) / M,
          x = 0.18 * a
        const g = labPlates[3].draw({ M, F, x, drag, time: p })
        return {
          g,
          values: [
            ['位移', fmt(x * 100, 3) + ' cm'],
            ['末速', fmt(0.6 * a, 3) + ' m/s'],
            ['剩余阻力', fmt(f) + ' N'],
          ],
          chart: chart(
            axis ? '1/m · kg⁻¹' : '拉力 / N',
            'a / (m/s²)',
            [[axis ? 1 / M : F, a]],
            axis ? 4 : 1.6,
            6.4,
            false,
            axis
              ? [
                  [0, 0],
                  [4, 4 * (F - f)],
                ]
              : [
                  [f, 0],
                  [1.6, (1.6 - f) / M],
                ]
          ),
          note: axis
            ? '固定合力后，加速度对质量倒数的斜率等于合力。'
            : '固定总质量。若有阻力，图线与横轴相交的拉力等于未补偿的阻力。',
          q: task(
            '由位移估算加速度（m/s²，保留两位小数）',
            a,
            '初速度为零，用 2x/t² 独立求加速度。',
            'a = 2x/0.60² ≈ ' +
              a.toFixed(2) +
              ' m/s²。用传感器复核，合力为 ' +
              fmt(F - f) +
              ' N，除以总质量得到相同数值。',
            0.006
          ),
        }
      },
    },
    {
      instrument: '重物下落 · 50 Hz 纸带',
      goal: '比较 A、B 两点的单位质量机械能。用两侧打点读数独立求速度，改变阻力再看差值。g 取 9.8 m/s²。',
      controls: [
        range('a', 'A 点序号', 5, 3, 8, 1),
        range('b', 'B 点序号', 13, 10, 17, 1),
        choice('f', '纸带阻力', ['可忽略', '约为重力的 5%', '约为重力的 10%']),
      ],
      play: '释放重物',
      read({ a, b, f }, p) {
        const g0 = 9.8,
          acc = g0 * (1 - f * 0.05),
          X = (i) => 0.5 * acc * (0.02 * i) ** 2,
          V = (i) => (X(i + 1) - X(i - 1)) / 0.04
        const g = labPlates[4].draw({ a, b, X, time: p })
        const dh = X(b) - X(a),
          dK = (V(b) ** 2 - V(a) ** 2) / 2,
          dU = g0 * dh
        return {
          g,
          values: [
            ['落差', fmt(dh, 5) + ' m'],
            ['A 点速度', fmt(V(a), 4) + ' m/s'],
            ['B 点速度', fmt(V(b), 4) + ' m/s'],
          ],
          note:
            '前、后两点间隔 0.040 s。单位质量重力势能减少 ' +
            fmt(dU, 4) +
            ' J/kg。若用落差反推速度，就无法独立检验守恒。',
          q: task(
            '单位质量动能增加多少（J/kg，保留三位小数）？',
            dK,
            '用两次速度平方的差除以 2。',
            'ΔEₖ/m = (vB²−vA²)/2 ≈ ' +
              dK.toFixed(3) +
              ' J/kg。' +
              (f ? '这比重力势能的减少量小，差额来自纸带阻力做功。' : '这与 gΔh 相同，机械能守恒。'),
            0.0007
          ),
        }
      },
    },
    {
      instrument: '频闪相机 · 平抛轨迹',
      goal: '水平发射，记录四个等时区间的落点。把槽口改为向下倾斜，检查相邻竖直位移差是否仍相同。',
      controls: [
        range('vx', '水平速度', 3, 1, 5, 0.5, 'm/s'),
        range('ms', '曝光间隔', 80, 50, 100, 10, 'ms'),
        choice('tilt', '出口状态', ['水平', '竖直初速向下 0.5 m/s']),
      ],
      play: '频闪拍摄',
      read({ vx, ms, tilt }, p) {
        const T = ms / 1000,
          X = (t) => vx * t,
          Y = (t) => tilt * 0.5 * t + 4.9 * t * t
        const g = labPlates[5].draw({ vx, ms, T, X, Y, tilt, time: p })
        const D = (i) => 100 * (Y(i * T) - Y((i - 1) * T))
        return {
          g,
          values: [
            ['每段水平位移', fmt(100 * vx * T) + ' cm'],
            ['第 1 段下落', fmt(D(1), 3) + ' cm'],
            ['第 2 段下落', fmt(D(2), 3) + ' cm'],
            ['第 3 段下落', fmt(D(3), 3) + ' cm'],
            ['第 4 段下落', fmt(D(4), 3) + ' cm'],
          ],
          note: tilt
            ? '槽口倾斜使第一段下落增大，位移比不再是 1∶3∶5。仍可用相邻位移之差检验加速度。'
            : '小球从同一位置释放，分段水平位移相等，前三段竖直位移约为 1∶3∶5。',
          q: task(
            '从数据反推竖直加速度大小（m/s²，保留一位小数）',
            9.8,
            '向下为正，取相邻两段竖直位移之差除以曝光间隔的平方。',
            '相邻位移差为 ' +
              fmt((D(2) - D(1)) / 100, 6) +
              ' m。用 Δy/T² 得 9.8 m/s²，水平速度不影响这个结果。',
            0.05
          ),
        }
      },
    },
    {
      instrument: '水平转台 · 向心力演示器',
      goal: '蓝点是转轴。改变球到轴的距离，对比定角速度和定线速度两组测量。力箭头指向圆心。',
      controls: [
        range('m', '小球质量', 100, 50, 200, 25, 'g'),
        range('r', '转动半径', 20, 10, 30, 5, 'cm'),
        range('w', '角速度设定值', 5, 2, 8, 1, 'rad/s'),
        choice('mode', '电机模式', ['按设定角速度', '固定线速度 1 m/s']),
      ],
      play: '转动一周',
      read({ m, r, w, mode }, p) {
        const R = r / 100,
          ω = mode ? 1 / R : w,
          F = (m / 1000) * R * ω ** 2,
          t = 2 * PI * p + 0.58
        const g = labPlates[6].draw({ r, m, t, F, ω, mode })
        return {
          g,
          values: [
            ['半径', r + ' cm'],
            ['线速度', fmt(ω * R) + ' m/s'],
            ['转一周用时', fmt((2 * PI) / ω, 3) + ' s'],
          ],
          disabled: mode ? ['w'] : [],
          chart: chart(
            '半径 / cm',
            '向心力 / N',
            [[r, F]],
            30,
            mode ? 0.01 * m : (m / 1000) * 0.3 * w * w,
            false,
            sample(21, (i) => [i + 10, mode ? m / 10 / (i + 10) : (((m / 1000) * (i + 10)) / 100) * w * w])
          ),
          note: mode
            ? '线速度保持 1 m/s。半径增加，角速度减小，此时向心力和半径成反比。'
            : '保持质量和角速度不变，半径增大时拉力增大。研究角速度时应比较 F 和 ω²。',
          q: task(
            '半径和电机模式不变，若换成质量为原来两倍的球，向心力是多少 N？保留三位小数。',
            2 * F,
            '检查质量是否改变了半径、角速度或线速度。',
            'F = mrω² = mv²/r。只把质量加倍，力也加倍，变为 ' + fmt(2 * F, 3) + ' N。',
            0.0011
          ),
        }
      },
    },
    {
      instrument: '充放电回路 · 数字电流计',
      goal: '切换到充电或放电支路，拖动计时器观察电流曲线。两次实验各从空电容或充满至 6 V 开始。',
      controls: [
        choice('mode', '开关位置', ['接电源充电', '断电源放电']),
        range('R', '串联电阻', 2, 1, 5, 0.5, 'kΩ'),
        range('C', '电容量', 500, 200, 1000, 100, 'μF'),
        range('t', '计时器', 1, 0, 10, 0.1, 's'),
      ],
      read({ mode, R, C, t }) {
        const τ = (R * C) / 1000,
          i = (x) => (((mode ? -1 : 1) * 6) / R) * exp(-x / τ),
          U = 6 * (mode ? exp(-t / τ) : 1 - exp(-t / τ)),
          delta = (C * 6 * (1 - exp(-t / τ))) / 1000
        const g = labPlates[7].draw({ mode, R, C, time: t, current: i(t), U })
        return {
          g,
          values: [
            ['电容电压', fmt(U, 3) + ' V'],
            ['时间常数', fmt(τ, 3) + ' s'],
            ['已转移电量', fmt(delta, 3) + ' mC'],
          ],
          chart: chart(
            't / s',
            'I / mA',
            [[t, i(t)]],
            10,
            6 / R,
            true,
            sample(161, (j) => [j / 16, i(j / 16)])
          ),
          note: '橙点对应计时器读数。电流曲线与时间轴之间的面积大小给出转移电荷量。放电电流的参考方向与充电相同。',
          q: task(
            '本次' + (mode ? '放电' : '充电') + '充分完成后，总转移电量的大小是多少 mC？',
            C * 0.006,
            '电容两端总电压变化 6 V。1 μF × 1 V = 1 μC。',
            'Q = C|ΔU| = ' + C + ' × 6 μC = ' + fmt(C * 0.006) + ' mC。增大电阻会延长充放电时间，总电量不变。'
          ),
        }
      },
    },
    {
      instrument: '长度计量台 · 放大读数',
      goal: '选择工具与测量位置。先看量程和分度，测微器要扣除带符号的零误差。图中长度按对应工具局部放大。',
      controls: [
        choice('tool', '测量工具', ['螺旋测微器', '游标卡尺', '毫米刻度尺']),
        choice('point', '取样位置', ['甲', '乙', '丙']),
        choice('zero', '测微器零误差', ['+0.020 mm', '已校零', '−0.010 mm']),
      ],
      read({ tool, point, zero }) {
        let g, values, note, q
        if (!tool) {
          const z = [0.02, 0, -0.01][zero],
            real = [0.73, 0.72, 0.74][point],
            d = real + z,
            tick = round((d - 0.5) * 100)
          g = labPlates[8].draw({ tool, tick, d })
          values = [
            ['固定刻度', '0.50 mm'],
            ['对齐格数', tick + ' 格'],
            ['零误差', (z > 0 ? '+' : '') + z.toFixed(3) + ' mm'],
          ]
          note = '用棘轮轻轻夹住金属丝，换位置测量。固定套筒下方的半毫米线已经露出。'
          q = task(
            '校正后的金属丝直径是多少 mm？保留三位小数。',
            real,
            '总示数 = 0.50 mm + 对齐格数 × 0.01 mm，减去零误差。',
            '示数 ' +
              d.toFixed(3) +
              ' mm，减去零误差 ' +
              z.toFixed(3) +
              ' mm，得 ' +
              real.toFixed(3) +
              ' mm。负零误差也要连同符号代入。',
            0.00051
          )
        } else if (tool === 1) {
          const n = [6, 3, 8][point],
            start = 62 + 2.4 * n
          g = labPlates[8].draw({ tool, n, start })
          values = [
            ['整毫米数', '12 mm'],
            ['游标对齐', '第 ' + n + ' 格'],
            ['分度值', '0.1 mm'],
          ]
          note = '测圆柱外径。先读游标零线左侧最近的主尺整毫米数，再找两尺对齐的刻线。'
          q = task(
            '当前圆柱直径是多少 mm？',
            12 + n / 10,
            '主尺读数加上游标对齐格数乘分度值。',
            '读数为 12 + ' + n + ' × 0.1 = ' + fmt(12 + n / 10) + ' mm。游标读数不需要再估一位。'
          )
        } else {
          const a = [3, 6, 8][point],
            b = a + 39.5
          g = labPlates[8].draw({ tool, a, b })
          values = [
            ['左端', a.toFixed(1) + ' mm'],
            ['右端', b.toFixed(1) + ' mm'],
          ]
          note = '零刻度磨损时，移动起始位置并取两端读数之差。图中模拟同一导线平移后的读数。'
          q = task(
            '导线长度是多少 mm？估读到 0.1 mm。',
            39.5,
            '左端未对准零线，不能直接报右端读数。',
            b.toFixed(1) + ' − ' + a.toFixed(1) + ' = 39.5 mm。测量位置改变后长度应保持一致。'
          )
        }
        return { g, values, note, q, disabled: tool ? ['zero'] : [] }
      },
    },
    {
      instrument: '金属丝 · 伏安法',
      goal: '保持导线温度稳定，改变端电压。切换电流表接法，对照同一根丝的 U-I 图像，再测不同长度。',
      controls: [
        range('L', '有效长度', 80, 40, 100, 10, 'cm'),
        range('V', '丝两端电压', 0.6, 0.2, 1, 0.1, 'V'),
        choice('wire', '导线直径', ['0.40 mm', '0.50 mm']),
        choice('mode', '电流表接法', ['外接', '内接']),
      ],
      read({ L, V, wire, mode }) {
        const d = wire ? 0.5 : 0.4,
          S = PI * (d / 2) ** 2,
          R = (1.2 * (L / 100)) / S,
          Rs = mode ? R + 0.4 : 1 / (1 / R + 1 / 150),
          I = V / R + (mode ? 0 : V / 150),
          U = V + (mode ? I * 0.4 : 0),
          ρ = ((+U.toFixed(3) / +I.toFixed(4)) * S) / (L / 100)
        return {
          g: labPlates[9].draw({ mode, L, d, U, I }),
          values: [
            ['电压表示数', U.toFixed(3) + ' V'],
            ['电流表示数', I.toFixed(4) + ' A'],
            ['有效长度', fmt(L / 100) + ' m'],
          ],
          chart: chart('I / A', 'U / V', [[I, U]], 1.2 / Rs, 1.2, false, [
            [0, 0],
            [1.2 / Rs, 1.2],
          ]),
          note: mode
            ? '电流表内阻为 0.40 Ω，电压表同时量到电流表上的压降。比较斜率，看内接如何影响结果。'
            : '电压表内阻为 150 Ω。电压表也分走一部分电流，所以图线斜率略小于金属丝的真实电阻。',
          q: task(
            '不校正电表，求电阻率测量值（单位 10⁻⁶ Ω·m，保留两位小数）',
            ρ,
            '电阻取电表示数之比，用 ρ = (U/I)πd²/(4L)。直径用 mm，长度用 m 时，结果正好以 10⁻⁶ Ω·m 计。',
            'U/I ≈ ' +
              fmt(Rs, 3) +
              ' Ω，对应 ρ ≈ ' +
              ρ.toFixed(2) +
              ' × 10⁻⁶ Ω·m。与模型真值 1.20 × 10⁻⁶ Ω·m 相比，结果偏' +
              (mode ? '大。' : '小。'),
            0.011
          ),
        }
      },
    },
    {
      instrument: '指针式多用电表 · 安全接线训练',
      goal: '欧姆挡先断电并隔离元件，再短接表笔调零，最后改接待测电阻。也可以换挡测一条 3 V、150 Ω 的直流支路。',
      controls: [
        choice('gear', '量程与倍率', ['Ω ×1', 'Ω ×10', 'Ω ×100', '直流 10 V', '直流 50 mA'], 1),
        choice('link', '表笔连接', ['短接表笔', '接独立电阻', '并联测电压', '串联测电流']),
        choice('obj', '待测电阻', ['元件甲', '元件乙', '元件丙']),
      ],
      actions: [
        [
          'zero',
          '调欧姆零点',
          (s) => {
            if (s.gear < 3 && s.link === 0) s.zeroed = 1
          },
        ],
      ],
      changed(s, key) {
        if (key === 'gear') s.zeroed = 0
      },
      read({ gear, link, obj, zeroed }) {
        const Ω = gear < 3,
          m = 10 ** gear,
          R = [120, 300, 1500][obj],
          t = R / m,
          valid = Ω ? link < 2 : link === (gear === 3 ? 2 : 3)
        const p = !valid ? 0 : Ω ? (zeroed ? 1 : 0.9) * (link ? 15 / (15 + t) : 1) : gear === 3 ? 0.3 : 0.4
        const labels = Ω
          ? [
              [0, '∞'],
              [0.2, 60],
              [0.5, 15],
              [0.75, 5],
              [1, 0],
            ]
          : sample(6, (i) => [i / 5, i * (gear === 3 ? 2 : 10)])
        const g = labPlates[10].draw({ Ω, m, gear, link, obj, valid, ratio: p, labels })
        let note,
          hold,
          q = null
        if (!valid) hold = '模拟保护已断开。电流挡只能串联，电压挡应并联。测电阻必须先断电、隔离元件。'
        else if (Ω && !zeroed)
          hold = link ? '先切回短接表笔，按“调欧姆零点”。' : '请按“调欧姆零点”，让指针指向右侧零刻线。'
        else if (Ω && !link) hold = '欧姆零点已校好，将表笔改接独立电阻。'
        else if (Ω)
          q = task(
            '元件的电阻是多少 Ω？',
            R,
            '欧姆刻度从右向左增大。按刻度读数乘当前倍率。',
            fmt(t) +
              ' × ' +
              m +
              ' = ' +
              R +
              ' Ω。' +
              (p > 0.2 && p < 0.8
                ? '指针位于中间区域，便于读数。'
                : '换倍率让指针靠近表盘中部。换挡后应重新短接调零。')
          )
        else if (gear === 3)
          q = task(
            '根据电压表示数和支路电阻，求支路电流（mA）',
            20,
            '忽略电表影响，将电压除以支路电阻。',
            'I = 3/150 A = 20 mA。测电流时应将电流表串联进支路。'
          )
        else
          q = task(
            '根据电流表示数和支路电阻，求支路电压（V）',
            3,
            '忽略电表影响，将电流换算成安培。',
            'U = 0.020 × 150 = 3.0 V。电压表应并联在待测支路两端。'
          )
        note =
          hold ||
          (Ω
            ? '右端是零，刻度不均匀。接近两端时换一个倍率再测。'
            : '直流挡从左向右读线性刻度，本模拟忽略电压挡与电流挡对支路的影响。')
        return {
          g,
          values: [
            [
              '指针读数',
              !valid
                ? '保护断开'
                : Ω
                  ? !zeroed
                    ? '未校零'
                    : link
                      ? fmt(t)
                      : '0'
                  : gear === 3
                    ? '3.0 V'
                    : '20 mA',
            ],
            ['当前挡位', Ω ? 'Ω ×' + m : gear === 3 ? '10 V' : '50 mA'],
          ],
          note,
          q,
          hold,
          disabled: Ω ? [] : ['obj'],
          block: Ω && link === 0 ? [] : ['zero'],
        }
      },
    },
    {
      instrument: '电池测试台 · 端电压与电流',
      goal: '从大阻值调向小阻值，记录两组不同负载下的读数。切换电压表内阻，观察拟合直线的变化。',
      controls: [
        range('R', '负载电阻', 10, 4, 20, 1, 'Ω'),
        choice('leak', '电压表', ['理想表', '内阻 60 Ω']),
        choice('cell', '电池', ['甲', '乙']),
      ],
      read({ R, leak, cell }) {
        const E = cell ? 2.4 : 3,
          r = cell ? 1.2 : 2,
          b = 1 + (r * leak) / 60,
          A = E / b,
          k = r / b,
          I = A / (R + k),
          U = I * R
        const g = labPlates[11].draw({ R, leak, cell, U, I })
        return {
          g,
          values: [
            ['负载电流', I.toFixed(4) + ' A'],
            ['端电压', U.toFixed(4) + ' V'],
            ['外推截距', A.toFixed(3) + ' V'],
          ],
          chart: chart('I / A', 'U / V', [[I, U]], 0.6, 3, false, [
            [0, A],
            [0.6, A - k * 0.6],
          ]),
          note:
            '电压表直接跨接电源。' +
            (leak
              ? '电流表没有计入电压表分流，比较另一组测量的截距和斜率。'
              : '理想电压表无分流，拟合直线的纵截距就是电动势。') +
            '截距用外推确定，不能短接电源。',
          q: task(
            '从图线斜率求表观内阻（Ω，保留两位小数）',
            k,
            '取两个工作点，用电压差的绝对值除以电流差的绝对值。也可以把外推截距作为一个点。',
            '|ΔU/ΔI| ≈ ' +
              k.toFixed(2) +
              ' Ω。' +
              (leak
                ? '真实内阻为 ' + r + ' Ω。有限表内阻使截距和斜率绝对值都缩小到原来的 1/(1+r/Rᵥ)。'
                : '理想电压表下，斜率绝对值等于电池内阻。'),
            0.011
          ),
        }
      },
    },
    {
      instrument: '气垫导轨 · 两车碰撞',
      goal: '调平导轨，取向右为正。甲车向静止的乙车运动。观察挡光条通过光电门的时间，再比较碰前和碰后的动量。',
      controls: [
        range('m', '甲车质量', 200, 100, 400, 50, 'g'),
        range('M', '乙车质量', 300, 100, 400, 50, 'g'),
        range('v', '甲车入射速度', 1, 0.5, 2, 0.25, 'm/s'),
        choice('kind', '碰撞方式', ['弹性碰撞', '碰后粘连']),
      ],
      play: '回放碰撞',
      read({ m, M, v, kind }, p) {
        const e = kind ? 0 : 1,
          u = ((m - e * M) * v) / (m + M),
          w = ((1 + e) * m * v) / (m + M),
          t = 2 * p - 1
        const x = 155 + min(t, 0) * 81 + ((max(t, 0) * u) / v) * 81,
          y = 201 + ((max(t, 0) * w) / v) * 81
        const g = labPlates[12].draw({ x, y, u, w, v, m, M, kind, time: t })
        const gateTime = (V) => (abs(V) < 1e-6 ? '静止' : fmt(20 / abs(V), 2) + ' ms')
        const before = (m * v) / 1000,
          delta = (m * v * v - m * u * u - M * w * w) / 2000
        return {
          g,
          values: [
            ['甲碰后挡光', gateTime(u)],
            ['乙碰后挡光', gateTime(w)],
            ['甲碰后速度', fmt(u, 4) + ' m/s'],
            ['乙碰后速度', fmt(w, 4) + ' m/s'],
          ],
          note:
            '速度大小 = 挡光条宽度 ÷ 挡光时间。' +
            (u < 0
              ? '甲车反弹，计算动量时一定要保留负号。'
              : kind
                ? '两车粘连，挡光条先后通过右侧门，速度相同。'
                : '图示为同一段运动的慢放，表中为完整经过光电门的读数。'),
          q: task(
            '碰后总动量是多少 kg·m/s？保留三位小数。',
            before,
            '质量化为 kg。把两车质量分别乘各自带正负号的速度后相加。',
            '碰后总动量约为 ' +
              before.toFixed(3) +
              ' kg·m/s，与碰前相等。动能减少 ' +
              fmt(max(0, delta), 4) +
              ' J。动量守恒取决于外力冲量，动能是否守恒还取决于碰撞方式。',
            0.0006
          ),
        }
      },
    },
    {
      instrument: '单摆 · 秒表与摆长尺',
      goal: '从同向通过最低点开始计时。试着增加计时周期数，再改变摆长和初始摆角。摆球半径 2 cm。',
      controls: [
        range('l', '悬点到球顶', 78, 38, 98, 5, 'cm'),
        range('n', '完整周期数', 20, 5, 30, 5),
        choice('angle', '初始摆角', ['4°', '12°', '30°']),
        choice('delay', '计时误差', ['理想计时', '停表晚 0.20 s']),
      ],
      play: '观察一个周期',
      read({ l, n, angle, delay }, p) {
        const L = (l + 2) / 100,
          A = rad([4, 12, 30][angle]),
          T = 2 * PI * sqrt(L / 9.8) * (1 + (A * A) / 16 + (11 * A ** 4) / 3072),
          t = +(T * n + 0.2 * delay).toFixed(2),
          a = A * sin(2 * PI * p)
        const g = labPlates[13].draw({ L, n, degree: [4, 12, 30][angle], A, a, duration: t, delay })
        const calculated = (4 * PI ** 2 * L) / (t / n) ** 2
        return {
          g,
          values: [
            ['线长', l + ' cm'],
            ['同向过中点', n + 1 + ' 次'],
            ['累计时间', t.toFixed(2) + ' s'],
          ],
          chart: chart('L / m', 'T² / s²', [[L, (t / n) ** 2]], 1, 4.5, false, [
            [0, 0],
            [1, (4 * PI ** 2) / 9.8],
          ]),
          note:
            '绿线是小角度参考，橙点来自测量。' +
            (angle ? '较大摆角使周期变长，用小角度公式反推的 g 会偏小。' : '以球心到悬点的距离为摆长。') +
            (delay ? '延迟停表的误差可通过测多个周期减小。' : '秒表保留至 0.01 s。'),
          q: task(
            '由本次读数估算 g（m/s²，保留两位小数）',
            calculated,
            'L = (线长 + 半径) ÷ 100，T = 总时间 ÷ 周期数，再用 4π²L/T²。',
            'L = ' +
              fmt(L) +
              ' m，T = ' +
              fmt(t / n, 5) +
              ' s，计算得 g ≈ ' +
              calculated.toFixed(2) +
              ' m/s²。模型当地 g 为 9.80 m/s²，计时误差和大摆角都会影响测量。',
            0.011
          ),
        }
      },
    },
    {
      instrument: '平行玻璃砖 · 插针法',
      goal: '使出射侧两枚针与入射针像对齐。移动下方针列，让橙色偏移标记归零。比较不同入射角时的两角正弦比。',
      controls: [
        range('i', '入射角（相对法线）', 40, 20, 55, 5, '°'),
        choice('glass', '玻璃砖', ['甲', '乙']),
        range('shift', '出射针列横移', 0, 0, 45, 0.5, '格'),
      ],
      actions: [
        [
          'align',
          '移动至重合',
          (s) => {
            s.shift = round(2 * 65 * Math.tan(Math.asin(sin(rad(s.i)) / (s.glass ? 1.6 : 1.5)))) / 2
          },
        ],
      ],
      read({ i, glass, shift }) {
        const n = glass ? 1.6 : 1.5,
          r = Math.asin(sin(rad(i)) / n),
          d = 65 * Math.tan(r),
          u = Math.tan(rad(i)),
          ok = abs(d - shift) <= 0.27
        const g = labPlates[14].draw({ i, glass, ok, u, shift, d })
        const angle = (Math.atan(shift / 65) * 180) / PI
        return {
          g,
          values: [
            ['入射角', i + '°'],
            ['拟测折射角', fmt(angle, 2) + '°'],
            ['偏移', ok ? '已对齐' : fmt(abs(shift - d), 1) + ' 格'],
          ],
          note: ok
            ? '出射光与入射光平行，内部光路连接两个界面上的交点。角度都从法线量起。'
            : (shift < d ? '针列向右移动。' : '针列向左移动。') +
              '虚线为针像方向，针间距尽量拉开以减小作图误差。',
          q: ok
            ? task(
                '由已对齐的光路计算折射率，保留两位小数。',
                sin(rad(i)) / sin(rad(angle)),
                '空气折射率近似为 1，按 sin i / sin r 计算，角度用度数。',
                'n = sin' +
                  i +
                  '° / sin' +
                  fmt(angle, 2) +
                  '° ≈ ' +
                  (sin(rad(i)) / sin(rad(angle))).toFixed(2) +
                  '。模型真值 ' +
                  n.toFixed(2) +
                  '，差异来自 0.5 格的位置分辨率。',
                0.011
              )
            : null,
          hold: '先移动出射针列使针像重合，再读折射角。',
        }
      },
    },
    {
      instrument: '双缝干涉仪 · 测量头',
      goal: '以左侧橙线为第 1 条亮纹，用亮纹序号 N 将右测量线移到第 N 条中心。改变缝距和屏距，比较测量头的读数。',
      controls: [
        choice('light', '单色光', ['红光', '绿光', '蓝光']),
        range('d', '双缝间距', 0.3, 0.2, 0.5, 0.05, 'mm'),
        range('L', '双缝到屏距离', 1, 0.6, 1.2, 0.1, 'm'),
        range('n', '第 N 条亮纹', 5, 2, 7, 1),
      ],
      read({ light, d, L, n }) {
        const λ = [650, 530, 460][light],
          dx = (λ * L) / (1000 * d),
          D = round(dx * (n - 1) * 100) / 100,
          ans = (1000 * d * D) / ((n - 1) * L),
          unit = 12.5,
          c = ['#ff7776', '#8effa4', '#77b9ff'][light]
        const g = labPlates[15].draw({ d, L, dx, D, n, unit, c })
        return {
          g,
          values: [
            ['左测量线', '0.00 mm'],
            ['右测量线', D.toFixed(2) + ' mm'],
            ['亮纹序号', '1 至 ' + n],
          ],
          note:
            '两测量线对准亮纹中心。测量线跨越 ' +
            (n - 1) +
            ' 个间距，测多条再平均能减少定位误差。图中忽略单缝衍射包络。',
          q: task(
            '由本次读数计算波长（nm，取整数）',
            ans,
            'Δx = 两线距离 ÷ (N−1)。若缝距和条纹间距用 mm、屏距用 m，λ 的 nm 数值为 1000dΔx/L。',
            '平均间距为 ' +
              fmt(D / (n - 1), 4) +
              ' mm，λ = dΔx/L ≈ ' +
              round(ans) +
              ' nm。光源设定为 ' +
              λ +
              ' nm，测量差别来自读数取整。',
            0.51
          ),
        }
      },
    },
    {
      instrument: '条形磁铁 · 灵敏电流计',
      goal: '先固定接线，比较不同磁极靠近、静止、离开时的指针。再对调表笔，分清电流反向和仪表反接。',
      controls: [
        choice('pole', '朝向线圈的磁极', ['N 极', 'S 极']),
        choice('move', '磁铁运动', ['插入', '静止', '拔出']),
        choice('speed', '磁通量变化率', ['每匝 2 mWb/s', '每匝 4 mWb/s']),
        choice('leads', '接线', ['正接', '反接']),
      ],
      play: '移动磁铁',
      read({ pole, move, speed, leads }, p) {
        const sign = (pole ? -1 : 1) * (move - 1),
          I = sign * (leads ? -1 : 1) * (speed + 1) * 2,
          x = move === 1 ? 34 : move === 0 ? 10 + 46 * p : 56 - 46 * p
        const g = labPlates[16].draw({ pole, move, leads, I, x })
        return {
          g,
          values: [
            ['电表读数', I + ' mA'],
            ['回路总电阻', '20 Ω'],
            ['线圈近端', sign ? (sign < 0 ? 'N 极' : 'S 极') : '无感应磁极'],
          ],
          note:
            '正接时，从磁铁端看，顺时针电流使表针向右偏。' +
            (move === 1 ? '磁场仍存在，但磁通量不变。' : '保持匀速变化的测量片段，指针显示运动期间的读数。') +
            (leads ? '反接只改变读数的符号。' : ''),
          q: task(
            '若仅把当前接线对调一次，电流计读数是多少 mA？请带正负号。',
            -I,
            '换接线时磁铁运动与线圈内电流不变，改变的是读数方向。',
            '磁通量变化率决定感应电动势，回路电流大小为 ' +
              abs(I) +
              ' mA。仅对调表笔，读数变成 ' +
              -I +
              ' mA。' +
              (sign ? '同时换磁极和运动方向，电流方向会保持不变。' : '磁铁静止时换接线仍无电流。')
          ),
        }
      },
    },
    {
      instrument: '低压交流变压器 · 空载测量',
      goal: '固定原线圈匝数和输入电压，改变副线圈抽头。比较实测电压比和匝数比，全部电压均为交流有效值。',
      controls: [
        range('a', '原线圈匝数', 200, 150, 300, 50, '匝'),
        range('b', '副线圈抽头', 100, 50, 300, 50, '匝'),
        range('U', '输入电压', 4, 2, 6, 1, 'V'),
        choice('loss', '铁芯耦合', ['理想', '模拟漏磁 4%']),
      ],
      read({ a, b, U, loss }) {
        const K = loss ? 0.96 : 1,
          V = ((U * b) / a) * K
        const g = labPlates[17].draw({ a, b, U, V, loss })
        return {
          g,
          values: [
            ['原线圈', U + ' V'],
            ['副线圈', fmt(V, 3) + ' V'],
            ['匝数比 n₂/n₁', fmt(b / a, 3)],
          ],
          chart: chart('n₂ / n₁', 'U₂ / U₁', [[b / a, V / U]], 2, 2, false, [
            [0, 0],
            [2, 2],
          ]),
          note:
            '绿线表示理想电压比。' +
            (loss ? '橙点落在线下，因为副线圈没有链接全部交变磁通。' : '两侧每匝感应电动势相同。') +
            '实际操作须先断开低压交流电源再改接抽头。',
          q: task(
            '若仅把副线圈改接到 150 匝，输出电压为多少 V？保留两位小数。',
            ((150 * U) / a) * K,
            '固定原线圈与耦合条件，把实测副线圈电压按抽头匝数成比例缩放。',
            'U₂′ = U₂ × 150/' +
              b +
              ' ≈ ' +
              (((150 * U) / a) * K).toFixed(2) +
              ' V。稳恒直流不能使磁通量持续变化，不能替代交流电源。',
            0.011
          ),
        }
      },
    },
    {
      instrument: '光敏电阻 · 灯塔控制板',
      goal: '调节照度，让灯在变暗时自动亮起。把光敏电阻换到上端，检查控制逻辑是否也要反转。比较器输入电流忽略不计。',
      controls: [
        range('lux', '环境照度', 100, 10, 200, 10, 'lx'),
        range('R', '定值电阻', 5, 2, 10, 1, 'kΩ'),
        range('threshold', '启动阈值', 3, 1, 5, 0.5, 'V'),
        choice('flip', '光敏电阻', ['接地端', '接正极端']),
        choice('logic', '开灯条件', ['电压不低于阈值', '电压不高于阈值']),
      ],
      read({ lux, R, threshold, flip, logic }) {
        const P = 500 / lux,
          U = (6 * (flip ? R : P)) / (R + P),
          on = logic ? U <= threshold : U >= threshold,
          good = flip === logic
        const g = labPlates[18].draw({ flip, logic, on, lux, P, U, R, threshold })
        return {
          g,
          values: [
            ['光敏阻值', fmt(P, 3) + ' kΩ'],
            ['检测电压', fmt(U, 3) + ' V'],
            ['灯塔状态', on ? '亮灯' : '熄灭'],
          ],
          note:
            '示例标定 R光（kΩ）= 500 ÷ 照度（lx）。' +
            (good
              ? '当前方向适合天暗开灯，调节阈值并扫过照度范围测试切换点。'
              : '当前方向会倾向亮时开灯，尝试反转比较器或交换电阻位置。'),
          q: task(
            '保持电路不变，照度为 50 lx 时的检测电压是多少 V？保留两位小数。',
            (6 * (flip ? R : 10)) / (R + 10),
            '先求 50 lx 下的光敏阻值，再找哪个电阻在分压器的下端。',
            '50 lx 对应 10 kΩ。下端电阻是 ' +
              (flip ? R : 10) +
              ' kΩ，故检测电压为 6 × ' +
              (flip ? R : 10) +
              ' / ' +
              (R + 10) +
              ' ≈ ' +
              ((6 * (flip ? R : 10)) / (R + 10)).toFixed(2) +
              ' V。',
            0.006
          ),
        }
      },
    },
    {
      instrument: '油膜描边 · 1 cm 方格纸',
      goal: '按每毫升的滴数与浓度换算一滴中的纯油酸体积。移动描边，比较覆盖方格数和分子大小的估算结果。',
      controls: [
        range('N', '每毫升溶液滴数', 50, 40, 60, 5, '滴'),
        choice('mix', '油酸体积分数', ['1/2000', '1/2500', '1/3000']),
        choice('offset', '描边位置', ['沿轮廓', '偏大 0.5 cm', '偏小 0.5 cm']),
        choice('mark', '计数辅助', ['显示半格取舍', '只看轮廓']),
      ],
      read({ N, mix, offset, mark }) {
        const dilution = [2000, 2500, 3000][mix],
          V = 1 / (N * dilution),
          r = sqrt((V * 1e7) / (PI * 1.00625)),
          dr = [0, 0.5, -0.5][offset],
          cell = 12
        const R = (t) => r * (1 + 0.1 * cos(3 * t) + 0.05 * sin(5 * t))
        function edge(d) {
          return (
            sample(181, (i) => {
              const t = (i * PI) / 90,
                u = cell * (R(t) + d)
              return (i ? 'L' : 'M') + (138 + u * cos(t)) + ' ' + (119 + u * sin(t))
            }).join(' ') + 'Z'
          )
        }
        const inside = []
        let accepted,
          rejected,
          over = 37,
          under = -1
        for (let i = -9; i <= 9; i++) {
          for (let j = -8; j <= 8; j++) {
            let hits = 0
            const mask = []
            for (let a = 0; a < 6; a++)
              for (let b = 0; b < 6; b++) {
                const x = i + (a - 2.5) / 6,
                  y = j + (b - 2.5) / 6
                const included = hypot(x, y) <= R(atan2(y, x)) + dr
                if (included) hits++
                mask.push(included)
              }
            if (hits >= 18) {
              inside.push([i, j])
              if (i <= -2 && hits < over) {
                accepted = [i, j, mask]
                over = hits
              }
            } else if (i >= 2 && hits > under) {
              rejected = [i, j, mask]
              under = hits
            }
          }
        }
        const count = inside.length
        const g = labPlates[19].draw({ edge, dr, mark, inside, accepted, rejected, N, dilution })
        const ans = (1e7 * V) / count
        return {
          g,
          values: [
            ['溶液体积', '1/' + N + ' mL'],
            ['方格面积', '1 cm²'],
            ['估算格数', count + ' 格'],
          ],
          note:
            '绿色为实际油膜，橙线为描边。每格覆盖一半及以上记 1 格，其余舍去。模拟计数时，每格均匀取 36 个点，至少 18 个点在描边内就计入。' +
            (offset === 1
              ? '描边扩大，估计的分子直径会偏小。'
              : offset === 2
                ? '描边缩小，估计的分子直径会偏大。'
                : '单分子层近似下，膜厚可估计分子直径。'),
          q: task(
            '估算油酸分子直径（nm，保留两位小数）',
            ans,
            '1 mL = 1 cm³。先将一滴溶液体积除以稀释倍数，再除以面积，最后用 1 cm = 10⁷ nm。',
            '纯油酸体积为 1/(' +
              N +
              ' × ' +
              dilution +
              ') cm³。厚度约为 10⁷/(' +
              N +
              ' × ' +
              dilution +
              ' × ' +
              count +
              ') nm ≈ ' +
              ans.toFixed(2) +
              ' nm。',
            0.006
          ),
        }
      },
    },
    {
      instrument: '封闭注射器 · 压力传感器',
      goal: '从 40 mL 刻度开始压缩，切换慢压和快压，比较等待之后的绝对压强。不要遗漏气管内的 2 mL 气体。',
      controls: [
        range('v', '注射器读数', 28, 16, 40, 2, 'mL'),
        choice('speed', '压缩过程', ['缓慢等温', '迅速压缩']),
        range('t', '压后等待', 0, 0, 60, 5, 's'),
        choice('axis', '作图横轴', ['体积倒数', '体积']),
      ],
      actions: [
        [
          'wait',
          '等待热平衡',
          (s) => {
            s.t = 60
          },
        ],
      ],
      read({ v, speed, t, axis }) {
        const V = v + 2,
          T = 300 * (1 + speed * ((42 / V) ** 0.4 - 1) * exp(-t / 8)),
          P = (4200 * T) / (300 * V)
        const g = labPlates[20].draw({ v, T, P, time: t, speed })
        return {
          g,
          values: [
            ['气体总体积', V + ' mL'],
            ['绝对压强', fmt(P, 2) + ' kPa'],
            ['气体温度', fmt(T, 1) + ' K'],
          ],
          disabled: speed ? [] : ['t'],
          block: speed ? [] : ['wait'],
          chart: chart(
            axis ? 'V / mL' : '1/V · mL⁻¹',
            'p / kPa',
            [[axis ? V : 1 / V, P]],
            axis ? 45 : 0.06,
            350,
            false,
            axis
              ? sample(61, (i) => [14 + i / 2, 4200 / (14 + i / 2)])
              : [
                  [0, 0],
                  [0.06, 252],
                ]
          ),
          note:
            '绿线为 300 K 的理论关系。' +
            (T > 301
              ? '快压使气体升温，当前测点在等温线上方。继续等待，观察它是否回落。'
              : '气体接近室温。改变体积后比较各组 pV 乘积，注意应使用绝对压强。'),
          q: task(
            '若维持当前体积直到恢复 300 K，最终压强是多少 kPa？保留一位小数。',
            4200 / V,
            '初始气体 300 K、100 kPa，占据 40 + 2 mL。初末两态温度相同。',
            '初始与末态满足 p₁V₁ = p₂V₂，故 p₂ = 100 × 42 ÷ ' +
              V +
              ' ≈ ' +
              (4200 / V).toFixed(1) +
              ' kPa。快压后的瞬时值不能直接用作等温数据。',
            0.051
          ),
        }
      },
    },
  ]
  function button(id, t, primary = false) {
    return (
      '<button type="button" class="btn' +
      (primary ? ' primary' : '') +
      '" data-ph-op="' +
      id +
      '">' +
      t +
      '</button>'
    )
  }
  function control(c) {
    const key = 'data-ph-key="' + c.key + '" aria-label="' + c.title + '"'
    return (
      '<label><span>' +
      c.title +
      '<output></output></span>' +
      (c.opts
        ? '<select ' +
          key +
          '>' +
          c.opts.map((s, i) => '<option value="' + i + '">' + s + '</option>').join('') +
          '</select>'
        : '<input type="range" ' + key + ' min="' + c.lo + '" max="' + c.hi + '" step="' + c.step + '">') +
      '</label>'
    )
  }
  window.setupPhysicsPractical = function setupPhysicsPractical(el, index) {
    const lab = labs[index]
    if (!lab) return
    const defaults = () => Object.fromEntries(lab.controls.map((c) => [c.key, c.v]))
    const book = labLog(index)
    let s = defaults(),
      view,
      anim,
      passed = false
    el.classList.add('phy-pract')
    el.innerHTML =
      '<div class="ph-cap">' +
      lab.instrument +
      '</div><div class="ph-goal">' +
      lab.goal +
      '</div>' +
      '<div class="ph-body"><div><div class="ph-figure"><div class="ph-apparatus"></div><div class="ph-plot"></div></div>' +
      '<div class="bench-lens">' +
      btn(icon('expand', 15) + '仪器图', 'instrument:picture', 'text') +
      btn(icon('graph', 15) + '图线', 'instrument:graph', 'text graph-lens') +
      '</div><div class="ph-keys"></div><div class="ph-note"></div></div>' +
      '<div><div class="ph-ops">' +
      lab.controls.map(control).join('') +
      '</div><div class="ph-actions">' +
      (lab.play ? button('play', lab.play, true) : '') +
      (lab.actions || []).map(([id, label]) => button(id, label, true)).join('') +
      button('save', '记录读数') +
      button('reset', '复位') +
      '</div>' +
      '<div class="ph-ask"><label><span></span><input type="text" inputmode="' +
      (index === 16 ? 'text' : 'decimal') +
      '" maxlength="96" placeholder="填数值，支持小数或分数" autocomplete="off"></label>' +
      '<div class="ph-actions">' +
      button('check', '核对结果', true) +
      button('hint', '看提示') +
      '</div><div class="ph-reply" role="status"></div></div></div></div>' +
      '<div class="ph-records saved-readings" id="measurements"></div>'
    const $ = (sel) => el.querySelector(sel),
      field = (k) => $('[data-ph-key="' + k + '"]'),
      op = (k) => $('[data-ph-op="' + k + '"]')
    const figure = $('.ph-apparatus'),
      reply = $('.ph-reply'),
      answer = $('.ph-ask input')
    function draw(p) {
      view = lab.read(s, p)
      const title = lab.instrument + '。' + view.values.map(([name, value]) => name + ' ' + value).join('，')
      const raw = labDiagram(index, title, view.g)
      figure.innerHTML = typeof pixelFigures !== 'undefined' ? pixelFigures.transform(raw) : raw
    }
    function stop() {
      cancelAnimationFrame(anim)
      if (lab.play) op('play').disabled = false
    }
    function refresh() {
      stop()
      draw(1)
      for (const c of lab.controls) {
        const input = field(c.key)
        input.value = s[c.key]
        input.disabled = !!view.disabled?.includes(c.key)
        input.closest('label').classList.toggle('ph-dim', input.disabled)
        if (!c.opts) input.setAttribute('aria-valuetext', fmt(s[c.key], 4) + ' ' + c.unit)
        input.closest('label').querySelector('output').textContent = c.opts
          ? ''
          : fmt(s[c.key], 4) + (c.unit ? ' ' + c.unit : '')
      }
      for (const [id] of lab.actions || []) op(id).disabled = !!view.block?.includes(id)
      $('.graph-lens').hidden = !view.chart
      const chart = view.chart ? plot(view.chart) : ''
      $('.ph-plot').innerHTML =
        chart && typeof pixelFigures !== 'undefined' ? pixelFigures.transform(chart) : chart
      $('.ph-keys').innerHTML = view.values
        .map(([k, v]) => '<div><span>' + k + '</span><strong>' + v + '</strong></div>')
        .join('')
      $('.ph-note').textContent = view.q ? view.note : view.hold || view.note
      $('.ph-ask').hidden = !view.q
      $('.ph-ask span').textContent = view.q?.ask || ''
      answer.value = ''
      reply.className = 'ph-reply'
      reply.textContent = ''
    }

    function snapshot() {
      return { fields: { ...s } }
    }
    function keep() {
      saveLabStep(index, snapshot(), answer.value, reply.classList.contains('good'))
    }
    function restore(data, remember = true) {
      s = defaults()
      const state = data?.fields
      if (state) {
        for (const c of lab.controls) {
          const v = state[c.key]
          if (
            c.opts
              ? Number.isInteger(v) && v >= 0 && v < c.opts.length
              : Number.isFinite(v) &&
                v >= c.lo &&
                v <= c.hi &&
                abs((v - c.lo) / c.step - round((v - c.lo) / c.step)) < 0.00001
          )
            s[c.key] = v
        }
        if (index === 10 && state.zeroed === 1 && s.gear < 3) s.zeroed = 1
      }
      refresh()
      if (remember) keep()
    }
    function showRows() {
      labRows($('.ph-records'), index, restore)
    }
    function record() {
      const config = lab.controls
        .filter((c) => !view.disabled?.includes(c.key))
        .map((c) => [c.title, c.opts ? c.opts[s[c.key]] : fmt(s[c.key], 4) + ' ' + c.unit])
      const msg = recordLabRow(index, config, view.values, view.q ? view.note : view.hold, snapshot())
      showRows()
      return msg
    }
    for (const c of lab.controls) {
      const change = () => {
        s[c.key] = +field(c.key).value
        lab.changed?.(s, c.key)
        refresh()
        keep()
      }
      field(c.key)[c.opts ? 'onchange' : 'oninput'] = change
    }
    for (const [id, , action] of lab.actions || [])
      op(id).onclick = () => {
        action(s)
        refresh()
        keep()
      }
    if (lab.play)
      op('play').onclick = () => {
        stop()
        const start = performance.now(),
          duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 1650
        op('play').disabled = true
        function frame(now) {
          if (!figure.isConnected) return
          const p = min(1, max(0, (now - start) / duration))
          draw(p)
          if (p < 1) anim = requestAnimationFrame(frame)
          else stop()
        }
        anim = requestAnimationFrame(frame)
      }
    op('reset').onclick = () => {
      restore()
    }
    op('save').onclick = () => {
      toast(record())
    }
    op('hint').onclick = () => {
      reply.className = 'ph-reply'
      reply.textContent = view.q.hint
    }

    answer.oninput = () => {
      reply.className = 'ph-reply'
      reply.textContent = ''
      keep()
    }
    function showResult() {
      reply.classList.add('good')
      reply.textContent = '核对正确，读数已记录。' + view.q.reason
    }
    const matches = () => view.q && abs(parseNumber(answer.value) - view.q.ans) <= view.q.tol + 1e-9
    op('check').onclick = () => {
      const q = view.q
      if (!q) return
      reply.className = 'ph-reply'
      if (!Number.isFinite(parseNumber(answer.value))) {
        reply.textContent = '请填写数值或分数，单位已写在题目中。'
        return
      }
      if (!matches()) {
        reply.textContent = '再核对一次。' + q.hint
        keep()
        return
      }
      record()
      showResult()
      keep()
      if (!passed) {
        passed = true
        el.dispatchEvent(new CustomEvent('practical-complete', { bubbles: true, detail: { index } }))
      }
    }
    answer.onkeydown = (e) => {
      if (e.key === 'Enter' && !e.isComposing) {
        e.preventDefault()
        op('check').click()
      }
    }
    restore(book.live, false)
    answer.value = book.draft || ''
    if (book.solved && matches()) showResult()
    showRows()
  }
})()
;
// exam-draw-p.js
'use strict'
function examVisualP(item) {
  return examScenes[item.key]?.plate(0) || ''
}
function passageAtA() {
  const {
    g,
    p,
    f,
    rep,
    l,
    dim,
    label,
    t,
    dot,
    ink,
    edge,
    teal,
    rust,
    brick,
    gray,
    warm,
    mint,
    light,
    layer,
  } = islandInk
  const { rail } = inkMachines
  // One board, two possible upper ends. The common downhill end stays
  // exactly one L uphill from A in both cases.
  const a = Math.atan(0.4),
    L = 60,
    at = 3.4 * L,
    x = 18,
    y = 44
  const px = (s) => x + Math.cos(a) * s
  const py = (s) => y + Math.sin(a) * s
  const onTrack = (s, v, picture) =>
    g(px(s) - Math.sin(a) * v, py(s) + Math.cos(a) * v, picture, (a * 180) / Math.PI)
  const z = px(5.6 * L)
  return (
    p('M18 44V' + py(5.6 * L) + 'H' + z + 'Z', ink, 1.6, '#deeee8') +
    rep(6, (i) => l(34 + i * 38, 65 + i * 15.2, 34 + i * 38, py(5.6 * L) - 4, light, 1.4)) +
    onTrack(0, 0, rail(0, 0, 5.6 * L - 11, 5)) +
    layer('extension', onTrack(0.4 * L, -19, p('M0 19V0H60V19', teal, 1.7, '#e0f3e7', '5 3'))) +
    layer('board', onTrack(1.4 * L, -19, shelfPart())) +
    onTrack(0.4 * L, -29, dim(0, 0, 120, 0, teal)) +
    label(119, 30, '长板 2L', teal, 14) +
    onTrack(1.4 * L, -1, dim(0, 12, 60, 12, rust)) +
    label(116, 118, '短板 L', brick) +
    layer(
      'gap',
      onTrack(
        2.4 * L,
        -22,
        dim(0, 0, L, 0, ink) + l(0, 1, 0, 18, gray, 1, '3 3') + l(L, 1, L, 18, gray, 1, '3 3')
      )
    ) +
    label(191, 78, 'L', ink, 15) +
    dot(px(at), py(at), 4, ink) +
    label(px(at) + 14, py(at) - 9, 'A', ink, 16) +
    t(54, 152, '光滑斜面', edge, 13) +
    t(268, 29, '下端起点相同', ink, 14) +
    t(268, 50, '比较通过 A 的时长', gray, 13)
  )
  function shelfPart() {
    return (
      p('M0 0H60V18H0Z', brick, 1.5, warm) +
      l(2, 3, L - 2, 3, '#fffefa', 2) +
      l(3, 14, L - 2, 14, '#ebb980', 2) +
      l(7, 6, 22, 6, '#ebb980', 1.5) +
      l(32, 10, 54, 10, '#ebb980', 1.5)
    )
  }
}
;
// exam-draw-c.js
'use strict'
function examVisualC(item) {
  return examScenes[item.key]?.plate(0) || ''
}
;
// exams.js
'use strict'
const difficulty = ['', '基础判断', '多步变式', '跨章综合']
function blankExamView(sub) {
  return {
    sub,
    region: '',
    year: '',
    mode: 'rank',
    search: '',
    sort: 'score',
    page: '',
    cursor: 0,
    topicFilters: {},
  }
}
let examView = blankExamView('')
function paperDiagram(item) {
  const raw = item.p.sub === 'P' ? examVisualP(item) : examVisualC(item)
  if (!raw) return paperShelf.slot(item, 'question')
  return typeof pixelFigures !== 'undefined' ? pixelFigures.transform(raw) : raw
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
        image.bounds ? '外站原题与解析' : image.hasCrop ? '看原题图' : '原卷第 ' + image.page + ' 页',
        '化学真题地图 · 公开题面，含图与选项',
        'student-paper chemical-paper'
      ) +
      (image.hasCrop ? '' : followingPages(image))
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
function followingPages(image) {
  return image.next
    .map((url, i) => examLink(url, '续页 ' + (image.page + i + 1), '接上页的题图或选项', 'next-paper'))
    .join('')
}
function sourceCredit(item) {
  const note = sourceNote(item)
  const chem = chemistrySource(item)
  const hasCloud = item.p.url.includes('my.feishu.cn')
  const other = chem
    ? [
        chem.hasCrop ? examLink(chem.full, '题面第 ' + chem.page + ' 页', '查看上下文', 'whole-page') : '',
        chem.hasCrop ? followingPages(chem) : '',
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
  const seen = db.examStudy[key],
    figure = paperDiagram(item)
  const primary = ids[0]
  const owner = bySkill[topic || primary]
  return `<article class="examitem" data-paper="${esc(key)}">
   <div class="examinfo"><b>${esc(examLabel(item))}</b><small>${weight < 1 ? '选考 · ' : ''}${points == null ? '题分未标注' : (split ? '约 ' : '') + points + ' 分' + (split ? '（均摊）' : '')}　${difficulty[level]}${p.extra ? ' · 补充例题' : topic && topic !== primary ? ' · 关联考点' : ''}</small></div>
   <p>${esc(task)}</p>${examPreview(item, figure)}
   <details class="solution"><summary>${icon('bolt', 16)}快速解题思路${icon('down', 14)}</summary>
   <p>${esc(method)}</p>${!figure ? companionArt(item) : ''}${sourceCredit(item)}
   <div class="studyvote"><small>这道题的切入点能独立想出吗？</small>${selfRate('exam', key, seen)}</div>
   <div class="related">${ids.map((id) => btn(icon('book', 15) + esc(bySkill[id].name), 'go:lesson/' + id, 'text')).join('')}</div></details>
   <div class="sourcebar">${examSource(item)}${workLink(item)}${originalDoor(item)}${sourceChoice(item) && !answerLetters(item) && !p.extra ? '<small>仅研读</small>' : ''}${btn('练同类题' + icon('arrow', 15), 'learn:' + owner.id, 'text')}</div>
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
    updateMoveReview(key)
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
    .filter((p) => p.sub === sub && (!year || +year === p.year) && inRegion(p, region))
    .sort((a, b) => b.year - a.year || a.region.localeCompare(b.region, 'zh'))
}
function selectedExtras() {
  return fieldExamples.filter(
    ({ p }) => p.sub === ss() && inRegion(p, examView.region) && (!examView.year || p.year === +examView.year)
  )
}
function selectedItems() {
  return [...sampleFor().flatMap((p) => p.items), ...selectedExtras()]
}
function examMethod() {
  pop(
    '统计与排序方法',
    `<div class="method"><p>收录 2022 至 2026 年部分新高考省卷。样本只含下方可逐题查阅的整卷，每套折算满分 100 分。各地考查范围不同，小样本可能波动较大。未收录不代表未考过。地区合计纳入样本卷名中列明该省份的合卷。浙江合计包括 1 月和 6 月，每份卷只计一次。</p>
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
  examTopicCache.set(s.id, list)
  return (
    annualBreakdown(s, sampleFor()) +
    pairDoor(s) +
    '<div class="rowhead topiclinks">' +
    btn(icon('book') + '知识讲解', 'go:lesson/' + s.id, 'text') +
    btn('开始闯关' + icon('arrow', 16), 'learn:' + s.id, 'text') +
    (sheetKeys('topic-' + s.id, s.sub).length
      ? btn(
          icon('pen', 15) + '全库同考点选练',
          'go:' + sheetUrl('topic-' + s.id),
          'text',
          'title="从全部整卷中选取，最多五题"'
        )
      : '') +
    '</div>' +
    topicBatch(s, 0)
  )
}

function examIndex(id = '') {
  const v = examView,
    sample = sampleFor(),
    area = $('examList'),
    query = v.search.toLowerCase()
  examTopicCache.clear()
  const matches = (...parts) =>
    query.split(/\s+/).every((t) => searchKey(parts.join(' ')).includes(searchKey(t)))
  if (v.mode === 'rank') {
    const table = examStats(ss(), sample)
    if (v.sort !== 'score') table.sort((a, b) => b[v.sort] - a[v.sort])
    const rows = table
      .map((a, i) => [a, i])
      .filter(([a]) => matches(a.s.id, a.s.name, a.s.ch.title, a.s.lead, a.s.rule))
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
        if (d.open && !d.lastElementChild.childElementCount) {
          d.lastElementChild.innerHTML = topicExamples(a.s, a.items)
          bindTopicFilter(d)
        }
      }
      if (id === a.s.id) {
        d.open = true
        d.ontoggle()
        requestAnimationFrame(() => d.scrollIntoView({ block: 'start' }))
      }
    }
  } else if (v.mode === 'saved') {
    area.innerHTML = savedPapers(query)
  } else
    listPapers(
      v.mode === 'extra'
        ? supplementGroups().filter((p) => inRegion(p, v.region) && (!v.year || +v.year === p.year))
        : sample,
      query
    )
}

function emptyExams() {
  return blank('未找到相关内容', '换个关键词，或回到完整样本。', '清除筛选', 'go:exams/' + ss() + '/all')
}
function cleanExamPath() {
  if (args[1]) {
    history.replaceState(null, '', '#/exams/' + ss())
    args = [ss()]
  }
}
handlers.examMode = (mode) => {
  if ((examView.mode === 'extra') !== (mode === 'extra')) {
    examView.year = ''
    examView.region = ''
  }
  Object.assign(examView, { mode, search: '', cursor: 0 })
  cleanExamPath()
  pages.exams()
}
handlers.examPaper = (id) => {
  const p = examViews().find((p) => p.id === id)
  if (!p) return
  examView.page = id
  examView.search = ''
  $('examQuery').value = ''
  examPagePath(p)
  examIndex()
  handlers.paperTop()
}
// The practice tab starts a short set without a form. The full paper index,
// with its filters, still has a stable address for links to a chapter or exam.
function practiceDesk() {
  const sub = ss()
  const active = activeStudy().find((item) => item.within && item.practice)
  const rows = active ? [] : dailyPractice(3)
  const topics = [...new Set(rows.map(({ q }) => q.s.name))]
  const minutes = rows.reduce((sum, { q }) => sum + questionMinutes(q), 0)
  const text = active
    ? active.desc
    : rows.length
      ? topics.join('、') + '。约 ' + minutes + ' 分钟。'
      : '今天的题做完了，下一次到期时再来回顾。'
  const titleLine = active ? active.name : '今日短练'
  const first = active
    ? action(active.button, active.act)
    : rows.length
      ? action('开始 ' + rows.length + ' 题', 'quickSetStart')
      : action('查看复习计划', 'go:review')
  const choices = [
    ['book', '按课练习', '选一课，从基础题练起', 'go:course/current'],
    ['compass', '解题第一步', '只判断用哪种方法', 'go:exams/' + sub + '/first'],
    ['chart', '高考真题库', '按考点或试卷找题', 'go:exams/' + sub + '/all'],
    ['pencil', '原卷实战', '整卷答题与订正', sheetAct('')],
  ]
  const more = [
    ['map', '跨章综合题', '用同一份材料解几问', 'go:cases/' + sub],
    ...(comparisonList().length ? [['book', '真题对读', '对比两道题的条件', 'go:pairs/' + sub]] : []),
    ['beacon', '灯塔挑战', trekLabel(), 'go:expedition/' + sub],
    ['compass', '入岛诊断', '用 6 道题找薄弱处', 'diag'],
  ]
  const links = (list) =>
    list
      .map(([sprite, name, description, act]) =>
        btn(
          `${pixelArt(sprite, 30)}<b>${name}</b><small>${esc(description)}</small>${icon('right', 16)}`,
          act,
          'daily-link'
        )
      )
      .join('')
  $('app').innerHTML = `<div class="practice-desk">
    ${title('练习', '', btn(esc(rangeName(sub, currentScope())) + icon('down', 15), 'range', 'text muted'))}
    <section class="surface practice-set">
      <h2>${esc(titleLine)}</h2><p>${esc(text)}</p>
      <div class="actions">${first}${btn(active ? '今日短练' : '自选题量', 'go:log/' + sub + '/daily', 'text')}</div>
    </section>
    ${sheetDoor()}
    <div class="practice-choices surface">${links(choices)}</div>
    <details class="class-fold"><summary><b>专项练习与诊断</b>${icon('down', 16)}</summary>
      <div class="practice-choices surface">${links(more)}</div>
    </details>
    </div>`
}
handlers.quickSetStart = () => {
  const rows = dailyPractice(3)
  if (!rows.length) return practiceDesk()
  start(
    rows.map(({ q }) => q),
    'daily',
    '今日短练 · ' + rows.length + ' 题'
  )
}
pages.exams = (sub, id, which) => {
  if (!sub && !args[0]) return practiceDesk()
  if (id === 'first') return firstSteps(which)
  if (examView.sub !== ss() || id) examView = blankExamView(ss())
  const v = examView
  if (id === 'paper') {
    let paper
    try {
      paper = [...papers, ...supplementGroups()].find(
        (p) => p.sub === ss() && p.id === decodeURIComponent(which || '')
      )
    } catch {}
    if (paper) {
      v.mode = paper.extra ? 'extra' : 'papers'
      v.page = paper.id
    }
  }
  const collection = examViews(),
    sample = sampleFor(),
    n = sample.reduce((a, p) => a + p.items.length, 0)
  const school = ss() === 'P' ? '模型' : '题型'
  const pick = (prop, name, options) => `<select id="exam-${prop}" aria-label="${name}">
   <option value="">${name}</option>${options.map(([k, t]) => `<option value="${esc(k)}" ${v[prop] == k ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>`
  const times = [...new Set(collection.filter((p) => inRegion(p, v.region)).map((p) => p.year))].sort(
    (a, b) => b - a
  )
  const rank = v.mode === 'rank',
    extra = v.mode === 'extra'
  const marked = selectedItems().filter((it) => db.examStudy[it.key] === 1).length
  const firstDraft = unfinishedOriginals()[0]
  const group = extra
    ? `补充材料 · ${selectedExtras().length} 题。仅用于研读，不计入考频。`
    : `2022 – 2026 新高考样本　/　${sample.length} 份整卷 · ${n} 道题`
  $('app').innerHTML = `
   ${title(subjects[ss()] + '真题库', group, '<div class="actions">' + btn(icon('back', 16) + '练习', 'go:exams', 'text') + btn('抽题回忆', 'sprint:exam', 'text') + btn(icon('chart', 16) + '统计口径', 'examMethod', 'text') + '</div>')}
   ${sheetDoor()}
   ${firstDraft && v.mode !== 'saved' ? btn(`${icon('pen', 14)}继续研读　${esc(examLabel(firstDraft))}${icon('right', 15)}`, itemAct(firstDraft), 'text continue-work') : ''}
   <div class="exambars"><div class="segments" role="group" aria-label="真题浏览方式">
   ${[
     ['rank', school + '排序'],
     ['papers', '逐卷查题'],
     ['extra', '补充题'],
     ['saved', '待回想 <span id="retryCount">' + marked + '</span>'],
   ]
     .map(([mode, name]) =>
       btn(name, 'examMode:' + mode, mode === v.mode ? 'active' : '', `aria-pressed="${mode === v.mode}"`)
     )
     .join('')}</div>
   <div class="actions">${pick('region', '全部地区', areaChoices(collection))}
    ${pick(
      'year',
      extra ? '全部年份' : '五年合计',
      times.map((y) => [y, y])
    )}
    ${v.region || v.year ? btn(icon('undo', 15) + '清除', 'examReset', 'text muted') : ''}</div></div>
   <div class="tools"><label class="search">${icon('search')}<input type="search" id="examQuery" aria-label="搜索真题库" placeholder="${rank ? '搜索' + school + '、章节或公式' : '搜索地区、题号、题意或解法'}"></label>
   ${
     rank
       ? pick('sort', '综合优先', [
           ['hits', '卷频优先'],
           ['average', '分值优先'],
           ['level', '难题优先'],
         ])
       : ''
   }</div>
   ${rank ? `<div class="exportrow"><small>点开考点查看各年命中卷数。难度为教学估计，部分题组分值均摊。</small>${btn('导出考频 CSV' + icon('cloud', 16), 'csv', 'text')}</div>` : `<p class="examfoot">${extra ? '补充题的题号、条件可能不完整。' : '难度为教学估计。'}题意为摘要，完整条件与选项见原卷。</p>`}
   <div id="examList"></div>`
  $('examQuery').value = v.search
  $('examQuery').oninput = (e) => {
    v.search = e.target.value.trim()
    v.cursor = 0
    cleanExamPath()
    examIndex()
  }
  for (const prop of ['region', 'year', 'sort']) {
    const el = $('exam-' + prop)
    if (el)
      el.onchange = () => {
        v[prop] = el.value || (prop === 'sort' ? 'score' : '')
        v.cursor = 0
        if (
          prop === 'region' &&
          !collection.some((p) => inRegion(p, v.region) && (!v.year || p.year === +v.year))
        )
          v.year = ''
        cleanExamPath()
        pages.exams()
      }
  }
  examIndex(id)
}
handlers.examReset = () => {
  Object.assign(examView, { year: '', region: '', search: '', cursor: 0 })
  cleanExamPath()
  pages.exams()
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
      examView.region.replace(/^@/, '') || '全部样本',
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
    examView.region.replace(/^@/, '') || '全部样本',
    examView.year || '2022-2026',
    '考频.csv',
  ].join('-')
  a.click()
  setTimeout(() => URL.revokeObjectURL(file), 3000)
}
// Keep answer graphics and their accessible text out of the closed card.
document.addEventListener(
  'toggle',
  (e) => {
    const target = e.target
    if (!target.matches('.examitem details.solution')) return
    const existing = target.querySelector('.worked-figure, .paper-wait')
    if (!target.open) {
      existing?.remove()
      return
    }
    if (existing) return
    const item = pastItems[target.closest('.examitem')?.dataset.paper]
    if (item && paperShelf.includes(item.key))
      target.querySelector('summary').insertAdjacentHTML('afterend', examWalk(item))
  },
  true
)
;
// sheets.js
'use strict'
// 原题作答单独核对选项。口述过解法、做对改编题或短期内重复交卷均不替代原题复习。
const sheetPapers = new Map(papers.map((p) => [p.id, p]))
const sheetChoices = ['A', 'B', 'C', 'D']
const sheetModes = ['wrong', 'due', 'mix']
const sheetLimit = 32
let liveSheet = null
const sheetState = { sub: '', year: '', query: '', mode: 'papers' }
function choiceItems(p) {
  return p.items.filter((it) => !!answerLetters(it))
}
function sheetLabel(id) {
  if (sheetPapers.has(id)) {
    const p = sheetPapers.get(id)
    return p.year + ' 年' + p.region + '卷'
  }
  const [kind, ...rest] = id.split('-'),
    key = rest.join('-')
  if (kind === 'one') return examLabel(pastItems[key])
  if (kind === 'topic') return bySkill[key].name
  if (kind === 'miss') return '重做错题与标记题'
  if (kind === 'again') return '整组重做'
  return { wrong: '原题订正', due: '原题回顾', mix: '综合选练' }[kind]
}
// Preserve work that used to have a mark scheme. Once a paper is limited
// to discussion, it cannot enter new tests or affect new scores.
const pastChoices = new Set([
  'C2026-河北-11',
  'C2026-河北-3',
  'P2022-河北-3',
  'C2023-江苏-3',
  'C2026-福建-5',
  'C2023-山东-4',
  'C2024-湖南-3',
  'C2025-浙江（1月）-5',
  'C2026-海南-2',
])
const knownChoice = (k) => answerLetters(pastItems[k]) || pastChoices.has(k)
const stillScored = (k) => !!answerLetters(pastItems[k])
function useCurrentKeys(r) {
  if (!r || r.keys.every(stillScored)) return r
  const keep = [],
    notes = [...(r.withdrawn || [])]
  r.keys.forEach((key, i) => {
    if (stillScored(key)) keep.push(i)
    else if (pastChoices.has(key)) notes.push({ key, answer: r.answers[i], work: r.work[i], mark: r.mark[i] })
  })
  const active = {
    ...r,
    withdrawn: notes,
    index: Math.min(keep.length - 1, keep.filter((i) => i < r.index).length),
  }
  for (const name of ['keys', 'answers', 'work', 'mark']) active[name] = keep.map((i) => r[name][i])
  return active
}
function withdrawnNotes(r) {
  return (r.withdrawn || [])
    .map(({ key, answer, work, mark }) => {
      const it = pastItems[key]
      return `<details class="surface sheet-scratch">
       <summary>${esc(examLabel(it))} 已改为研读题，保留原草稿${icon('down', 15)}</summary>
       <p>本次不计分。原选项 ${esc(answer || '未选')}${mark ? '，已标记' : ''}。</p>
       ${work ? `<p class="sheet-written">${esc(work)}</p>` : ''}
       ${btn('查阅原题与说明', itemAct(it), 'text')}</details>`
    })
    .join('')
}
function sheetKeys(id, sub) {
  const p = sheetPapers.get(id)
  if (p?.sub === sub) return choiceItems(p)
  const [kind, ...rest] = id.split('-'),
    key = rest.join('-')
  if (kind === 'one' && pastItems[key]?.p?.sub === sub && answerLetters(pastItems[key]))
    return [pastItems[key]]
  if (kind === 'topic' && bySkill[key]?.sub === sub)
    return Object.values(pastItems).filter((it) => it.ids.includes(key) && answerLetters(it))
  if ((kind === 'miss' || kind === 'again') && new RegExp('^' + sub + '[0-9]{1,16}$').test(key)) {
    const rep = db.sheetLog[key.slice(1)]
    if (!rep || rep.sub !== sub) return []
    if (kind === 'again') return rep.keys.filter(stillScored).map((k) => pastItems[k])
    return rep.keys
      .map((k) => pastItems[k])
      .filter((it, i) => answerLetters(it) && (rep.mark[i] || rep.answers[i] !== rep.expected[i]))
  }
  if (key !== sub || !sheetModes.includes(kind)) return []
  if (kind === 'wrong') return originalErrors(sub)
  if (kind === 'due') return originalDue(sub)
  return papers.filter((p) => p.sub === sub).flatMap(choiceItems)
}
function validAnswerSheets(x) {
  const nn = (n) => Number.isSafeInteger(n) && n >= 0
  const str = (s, max) => typeof s === 'string' && s.length <= max
  const letters = (s) => str(s, 4) && /^A?B?C?D?$/.test(s)
  function validId(id, sub, keys) {
    if (!str(id, 90) || !['P', 'C'].includes(sub)) return false
    if (sheetPapers.has(id)) return keys.every((k) => pastItems[k].p.id === id)
    const [kind, ...parts] = id.split('-'),
      key = parts.join('-')
    if (kind === 'one') return keys.length === 1 && key === keys[0]
    if (kind === 'topic')
      return bySkill[key]?.sub === sub && keys.every((k) => pastItems[k].ids.includes(key))
    if (kind === 'miss' || kind === 'again') return new RegExp('^' + sub + '[0-9]{1,16}$').test(key)
    return sheetModes.includes(kind) && key === sub
  }
  function validSheet(o, final) {
    if (!o || !nn(o.day) || !nn(o.stamp) || !nn(o.elapsed) || !nn(o.index)) return false
    const { keys, id, sub } = o
    if (
      !Array.isArray(keys) ||
      keys.length > 40 ||
      o.index >= keys.length ||
      new Set(keys).size !== keys.length ||
      !keys.every((k) => str(k, 80) && pastItems[k]?.p?.sub === sub && knownChoice(k)) ||
      (o.withdrawn !== undefined &&
        (!Array.isArray(o.withdrawn) ||
          o.withdrawn.length + keys.length > 40 ||
          !o.withdrawn.every(
            (v) =>
              v &&
              pastChoices.has(v.key) &&
              pastItems[v.key]?.p?.sub === sub &&
              str(v.work, 360) &&
              letters(v.answer) &&
              typeof v.mark === 'boolean'
          ) ||
          new Set([...keys, ...o.withdrawn.map((v) => v.key)]).size !== keys.length + o.withdrawn.length))
    )
      return false
    const list = (name, test) =>
      Array.isArray(o[name]) && o[name].length === keys.length && o[name].every(test)
    return (
      validId(id, sub, keys) &&
      list('work', (v) => str(v, 360)) &&
      list('answers', letters) &&
      list('mark', (v) => typeof v === 'boolean') &&
      (!final || list('expected', (s) => letters(s) && s))
    )
  }
  return (
    Object.entries(x.originals || {}).every(
      ([k, r]) =>
        knownChoice(k) &&
        r &&
        nn(r.attempts) &&
        r.attempts > 0 &&
        nn(r.day) &&
        nn(r.due) &&
        nn(r.level) &&
        r.level <= 5 &&
        nn(r.miss) &&
        r.miss <= r.attempts &&
        letters(r.last) &&
        letters(r.lastBad) &&
        typeof r.correct === 'boolean' &&
        (!r.reason || errTypes.includes(r.reason))
    ) &&
    Object.entries(x.sheets || {}).every(([id, d]) => validSheet(d, false) && d.id === id) &&
    Object.entries(x.sheetLog || {}).every(([stamp, d]) => validSheet(d, true) && String(d.stamp) === stamp)
  )
}
function sheetRecall(sub = ss()) {
  return Object.keys(db.originals)
    .map((k) => pastItems[k])
    .filter((it) => it?.p.sub === sub && answerLetters(it))
}
function originalErrors(sub = ss()) {
  return sheetRecall(sub)
    .filter((it) => !db.originals[it.key].correct)
    .sort((a, b) => db.originals[a.key].day - db.originals[b.key].day)
}
function originalDue(sub = ss(), d = 0) {
  return sheetRecall(sub).filter((it) => Math.max(0, db.originals[it.key].due - today()) === d)
}
function selectOriginals(id, sub) {
  const pool = sheetKeys(id, sub)
  if (!/^(?:mix|topic|due|wrong)-/.test(id)) return pool
  const rank = (it) => {
    const a = db.originals[it.key]
    return !a ? 3 : a.due <= today() ? (a.correct ? 4 : 5) : a.correct ? 1 : 2
  }
  const seen = new Set(),
    take = []
  const rest = shuffle(pool).sort(
    (a, b) => rank(b) - rank(a) || (db.originals[a.key]?.due || 0) - (db.originals[b.key]?.due || 0)
  )
  const limit = id.startsWith('topic-') ? 5 : 8
  for (const it of rest) {
    const key = it.ids[0]
    if (seen.has(key) && id.startsWith('mix-')) continue
    seen.add(key)
    take.push(it)
    if (take.length >= limit) return take
  }
  return [...take, ...rest.filter((it) => !take.includes(it))].slice(0, limit)
}
function newSheet(id, sub) {
  const items = selectOriginals(id, sub)
  if (!items.length) return null
  const blank = () => items.map(() => '')
  return {
    id,
    sub,
    keys: items.map((it) => it.key),
    answers: blank(),
    work: blank(),
    mark: items.map(() => false),
    index: 0,
    day: today(),
    stamp: Date.now(),
    elapsed: 0,
  }
}
function countSheet(r) {
  let right = 0,
    blank = 0,
    marks = 0,
    care = 0
  r.answers.forEach((v, i) => {
    const ok = !!r.expected && v === r.expected[i]
    right += Number(ok)
    blank += Number(!v)
    marks += Number(r.mark[i])
    care += Number(!ok || r.mark[i])
  })
  return {
    right,
    blank,
    marks,
    answered: r.keys.length - blank,
    care,
    wrong: r.keys.length - right - blank,
    total: r.keys.length,
  }
}
function gradeSheet(r) {
  if (!r || r.expected) return
  const day = today()
  let stamp = Date.now()
  while (db.sheetLog[stamp]) stamp++
  r.stamp = stamp
  r.day = day
  r.expected = r.keys.map((k) => answerLetters(pastItems[k]))
  logStudy('sheet', countSheet(r).right, r.keys.length, r.sub)
  r.keys.forEach((key, i) => {
    const old = db.originals[key],
      last = r.answers[i],
      correct = r.expected[i] === last
    const { level, due } = nextReview(old, correct, day)
    db.originals[key] = {
      attempts: (old?.attempts || 0) + 1,
      miss: (old?.miss || 0) + Number(!correct),
      correct,
      day,
      level,
      due,
      last,
      lastBad: correct ? old?.lastBad || '' : last,
      reason: correct ? old?.reason || '' : '',
    }
  })
  delete db.sheets[r.id]
  db.sheetLog[stamp] = r
  const old = Object.keys(db.sheetLog)
    .sort((a, b) => b - a)
    .slice(sheetLimit)
  for (const key of old) delete db.sheetLog[key]
  save()
  return stamp
}
const sheetUrl = (id) => 'sheet/' + ss() + (id ? '/' + encodeURIComponent(id) : '')
const sheetAct = (id) => 'go:' + sheetUrl(id)
function originalDoor(item) {
  const recorded = db.originals[item.key]
  if (!answerLetters(item)) return ''
  return btn(
    icon('pen', 15) + (recorded ? (recorded.correct ? '再答一次' : '订正原题') : '答原题'),
    sheetAct('one-' + item.key),
    'btn mini'
  )
}
function sheetDoor(search = '') {
  const wrong = originalErrors().length
  const drafts = currentSheets()
  const due = originalDue().length
  if (search === 'errors' && !wrong) return ''
  const text =
    search === 'errors'
      ? '原卷选择题还有 ' + wrong + ' 题待订正'
      : [
          drafts.length && drafts.length + ' 份答题卡未交',
          wrong && wrong + ' 题待订正',
          due && due + ' 题到期',
        ]
          .filter(Boolean)
          .join('　·　')
  return text
    ? btn(
        `${pixelArt('pencil', 29)}<span>${esc(text)}</span><b>${search === 'errors' ? '查看原题' : '真题实战'}${icon('right', 14)}</b>`,
        sheetAct(search === 'errors' ? 'errors' : ''),
        'original-door'
      )
    : ''
}
function currentSheets() {
  return Object.values(db.sheets)
    .filter((d) => d.sub === ss() && d.keys.some(stillScored))
    .map(useCurrentKeys)
    .sort((a, b) => b.stamp - a.stamp)
}
function sheetHistory() {
  return Object.values(db.sheetLog)
    .filter((d) => d.sub === ss())
    .sort((a, b) => b.stamp - a.stamp)
}
function sheetButton(p) {
  const n = choiceItems(p).length
  return n
    ? btn(
        icon('pen', 16) + (db.sheets[p.id] ? '继续答题' : '做选择题') + ' · ' + n,
        sheetAct(p.id),
        'btn primary'
      )
    : ''
}
function sheetClock(ms) {
  const sec = Math.floor(ms / 1000)
  return [Math.floor(sec / 3600) || null, Math.floor((sec % 3600) / 60), sec % 60]
    .filter((n) => n != null)
    .map((n) => String(n).padStart(2, '0'))
    .join(':')
}
function sheetHub() {
  const state = sheetState
  if (state.sub !== ss()) Object.assign(state, { sub: ss(), query: '', year: '', mode: 'papers' })
  if (['errors', 'history'].includes(args[1])) state.mode = args[1]
  const collection = papers
    .filter((p) => p.sub === ss() && choiceItems(p).length)
    .sort((a, b) => b.year - a.year || a.region.localeCompare(b.region, 'zh'))
  const mastered = sheetRecall(),
    errors = originalErrors(),
    due = originalDue(),
    total = collection.reduce((a, p) => a + choiceItems(p).length, 0)
  const active = currentSheets(),
    reports = sheetHistory()
  const started = active[0]
  const heading = started
    ? '接着做 ' + sheetLabel(started.id)
    : due.length
      ? `${due.length} 道原题到期`
      : '从 8 道选择题开始'
  const lead = started
    ? `已答 ${countSheet(started).answered} / ${started.keys.length} 题，停在第 ${started.index + 1} 题。`
    : due.length
      ? '合上解题思路，按题号重新作答。'
      : '每组尽量覆盖不同模型。也可以在下方挑一张卷子。'
  const cta = started
    ? ['继续作答', started.id]
    : due.length
      ? ['开始回顾', 'due-' + ss()]
      : ['综合选练', 'mix-' + ss()]
  const draftRow = (d) =>
    btn(
      `<div><b>${esc(sheetLabel(d.id))}</b><small>${esc(dayLabel(d.day))}　已答 ${countSheet(d).answered} / ${d.keys.length}</small></div>${icon('right')}`,
      sheetAct(d.id),
      'reportrow'
    )
  $('app').innerHTML = `
 <div class="lessontrail">${btn(icon('back', 16) + '真题库', 'go:exams/' + ss(), 'text muted')}${btn('答题说明' + icon('book', 16), 'sheetIntro', 'text')}</div>
 ${title(subjects[ss()] + '真题实战', `${collection.length} 份试卷有可核对的选择题，已做 ${mastered.length} / ${total} 题。`)}
 <section class="sheet-banner">${pixelArt('pencil', 50)}
 <div><h2>${esc(heading)}</h2><p>${esc(lead)}</p></div>
 <div class="actions">${action(cta[0], sheetAct(cta[1]))}${started || due.length ? btn('综合选练', sheetAct('mix-' + ss()), 'btn') : ''}</div>
 </section>
 ${active.length > 1 ? `<details class="surface sheet-drafts"><summary>其他未交答题卡 · ${active.length - 1}${icon('down')}</summary>${active.slice(1).map(draftRow).join('')}</details>` : ''}
 <div class="sheet-tools"><div id="sheetTabs" class="segments" role="group" aria-label="实战记录">
 ${[
   ['papers', '按卷选题'],
   ['errors', '待订正 ' + errors.length],
   ['history', '记录 ' + reports.length],
 ]
   .map(([k, label]) =>
     btn(label, 'sheetMode:' + k, k === state.mode ? 'active' : '', `aria-pressed="${k === state.mode}"`)
   )
   .join('')}</div>
 <div class="actions" id="sheetFilter" ${state.mode === 'papers' ? '' : 'hidden'}>
  <label class="search">${icon('search')}<input type="search" id="sheetSearch" aria-label="查找省卷" placeholder="搜索地区或年份" value="${esc(state.query)}"></label>
  <select id="sheetYear" aria-label="原卷年份"><option value="">全部年份</option>${[...new Set(collection.map((p) => p.year))].map((y) => `<option ${state.year == y ? 'selected' : ''}>${y}</option>`).join('')}</select>
 </div></div>
 <div id="sheetEntries"></div>`
  function renderList() {
    const el = $('sheetEntries')
    if (state.mode === 'history') {
      const retired = Object.values(db.sheets)
        .filter((d) => d.sub === ss() && !d.keys.some(stillScored))
        .map((d) => withdrawnNotes(useCurrentKeys(d)))
        .join('')
      el.innerHTML =
        retired +
        (reports.length
          ? `<p class="sheet-hint">两科共保留最近 ${sheetLimit} 张已交答题卡。单题作答次数和复习安排长期保留。</p><div class="surface sheet-lines">${reports
              .map((r) => {
                const count = countSheet(r)
                return btn(
                  `<div><b>${esc(sheetLabel(r.id))}</b><small>${esc(dayStamp(r.day))}　${r.elapsed ? sheetClock(r.elapsed) + '　' : ''}错 ${count.wrong}　空 ${count.blank}</small></div><span>对 ${count.right} / ${count.total}</span>${icon('right')}`,
                  sheetAct('r' + r.stamp),
                  'reportrow'
                )
              })
              .join('')}</div>`
          : blank(
              '还没有交过答题卡',
              '交卷后，这里会保留每次的作答、标记和演算。',
              '按卷选题',
              'sheetMode:papers'
            ))
      return
    }
    if (state.mode === 'errors') {
      el.innerHTML = errors.length
        ? `<div class="rowhead sheet-fixes"><small>只看解法不会消除错题，独立答对后移出。</small>${action('重练错题', sheetAct('wrong-' + ss()))}</div><div class="surface sheet-lines">${errors
            .map((it) => {
              const r = db.originals[it.key]
              return btn(
                `<div><b>${esc(examLabel(it))}</b><small>${esc(it.task)}</small><small>${esc(dayLabel(r.day))}　${r.last ? '上次选 ' + r.last : '未作答'}　${esc(r.reason || '')}</small></div><span>重做</span>${icon('right')}`,
                sheetAct('one-' + it.key),
                'reportrow'
              )
            })
            .join('')}</div>`
        : blank('没有待订正的原题', '选错或留空的题会收在这里。', '按卷选题', 'sheetMode:papers')
      return
    }
    const q = searchKey(state.query)
    const list = collection.filter(
      (p) =>
        (!state.year || state.year == p.year) &&
        searchKey(p.region + p.year + '年' + p.region + '卷').includes(q)
    )
    el.innerHTML = list.length
      ? [...new Set(list.map((p) => p.year))]
          .map((year) => {
            const rows = list.filter((p) => p.year === year)
            return `<section class="sheet-year"><h2>${year}<small>${rows.length} 卷</small></h2><div>${rows
              .map((p) => {
                const items = choiceItems(p),
                  draft = db.sheets[p.id]
                const n = items.filter((it) => db.originals[it.key]).length
                const missed = items.filter(
                  (it) => db.originals[it.key] && !db.originals[it.key].correct
                ).length
                const state = draft
                  ? '续答 ' + countSheet(draft).answered + '/' + items.length
                  : missed
                    ? missed + ' 道错题'
                    : n === items.length
                      ? '已全部答对'
                      : n
                        ? '做过 ' + n + ' 题'
                        : ''
                return btn(
                  `<div><b>${esc(p.region)}</b><small>${items.length} 道选择题</small></div><small class="${missed && !draft ? 'lost' : ''}">${esc(state)}</small>${icon('right', 15)}`,
                  sheetAct(p.id),
                  'surface sheet-paper'
                )
              })
              .join('')}</div></section>`
          })
          .join('')
      : blank('没有匹配的试卷', '换一个年份或地区。', '清除筛选', 'sheetReset')
  }
  $('sheetYear').onchange = (e) => {
    state.year = e.target.value
    renderList()
  }
  $('sheetSearch').oninput = (e) => {
    state.query = e.target.value
    renderList()
  }
  renderList()
}
handlers.sheetMode = (k) => {
  sheetState.mode = k
  jump(sheetUrl(k === 'papers' ? '' : k), true)
}
handlers.sheetReset = () => {
  Object.assign(sheetState, { query: '', year: '' })
  sheetHub()
}
handlers.sheetIntro = () =>
  pop(
    '怎样用原卷作答',
    `<div class="method">
<h3>对照原卷</h3><p>请看完整题干、图和全部选项，再按原卷要求作答。单选会自动替换上一项。多选逐个点亮，标注“可多选”时也可能只有一个选项正确。再次点击可取消。原卷与题图由外站提供，点击后联网打开。</p>
<h3>交卷后核对</h3><p>按题计数，所有选项完全一致才计对。少选、多选、选错或空题都需要订正。各省卷少选给分规则不同，这里只统计正确题数。</p>
<h3>单独安排复习</h3><p>错项和空题会进入错题本。重做正确后，按 1、3、7、14、30 天拉开间隔。原题实战、速练口述和四阶闯关分开记录。</p>
<h3>哪些题会入选</h3><p>只收录有对应题面和可核对字母答案的整卷选择题。部分卷面缺字、答案存疑、复合题及补充材料仅供研读，可在真题库查看。页面展示的题号以库内编号为准，学生版另有编号时按链接上的号码找。</p></div>`
  )
function syncSheetClock() {
  const live = liveSheet
  if (!live) return
  if (live.start) {
    const now = Date.now()
    live.r.elapsed += Math.max(0, now - live.start)
    live.start = now
  }
  if ($('sheetClock'))
    $('sheetClock').textContent = live.r.elapsed || live.start ? sheetClock(live.r.elapsed) : '计时'
}
function idleSheet() {
  const active = liveSheet
  if (!active?.start) return
  syncSheetClock()
  clearInterval(active.timer)
  active.start = 0
  if (db.sheets[active.id] === active.r) save()
  sheetClockButton()
}
function sheetClockButton() {
  if (!$('sheetClockButton')) return
  $('sheetClockButton').setAttribute('aria-pressed', String(!!liveSheet?.start))
  $('sheetClockButton').setAttribute('aria-label', liveSheet?.start ? '暂停计时' : '开始计时')
  $('sheetClockButton').innerHTML =
    icon(liveSheet?.start ? 'pause' : 'time', 16) + '<span id="sheetClock"></span>'
  syncSheetClock()
}
handlers.sheetTime = () => {
  const live = liveSheet
  if (!live) return
  if (live.start) idleSheet()
  else {
    live.start = Date.now()
    stashSheet()
    live.timer = setInterval(syncSheetClock, 500)
    sheetClockButton()
  }
}
function leaveSheet() {
  if (!liveSheet) return
  idleSheet()
  closePaperReader()
  liveSheet = null
}
window.addEventListener('pagehide', idleSheet)
function stashSheet() {
  const s = liveSheet
  if (!s || s.r.expected) return
  syncSheetClock()
  s.r.day = today()
  s.r.stamp = Date.now()
  db.sheets[s.id] = s.r
  save()
}
function sheetHead(r) {
  return `<div class="lessontrail sheet-trail">${btn(icon('back', 16) + '真题实战', sheetAct(''), 'text muted')}<div class="actions">
  ${btn(icon('sheet', 15) + '打印答题卡', 'sheetPrint', 'text')}${btn('规则', 'sheetIntro', 'text muted')}</div></div>
  <div class="rowhead sheet-title"><h1>${esc(sheetLabel(r.id))}</h1>
  ${btn('计时', 'sheetTime', 'text', 'id="sheetClockButton"')}</div>`
}
function sheetNumberGrid(r) {
  const p = sheetPapers.has(r.id)
  return `<div class="bubble-grid" role="group" aria-label="跳转题号">${r.keys
    .map((k, i) => {
      const v = r.answers[i],
        n = p ? pastItems[k].num : i + 1
      return btn(
        `<span>${n}</span><small>${v || '·'}</small>${r.mark[i] ? icon('flag', 12) : ''}`,
        'sheetGo:' + i,
        (v ? 'filled ' : '') + (r.mark[i] ? 'uncertain' : ''),
        `aria-current="${i === r.index}" aria-label="第 ${n} 题，${v ? '已选 ' + v : '未答'}${r.mark[i] ? '，已标记' : ''}"`
      )
    })
    .join('')}</div>`
}
// A single original has no neighbouring questions or answer grid to navigate.
// A full paper that happens to contain only one scored item keeps its context.
function singleOriginal(r) {
  return r.keys.length === 1 && r.id === 'one-' + r.keys[0]
}
function sheetExit(r) {
  return `<div class="sheet-exit">${btn(icon('pause', 15) + '保存退出', 'sheetLeave', 'text muted')}${btn(singleOriginal(r) ? '放弃本题' : '放弃本组', 'sheetDrop', 'text muted')}</div>`
}
function paintSheetTools() {
  const r = liveSheet.r
  if (singleOriginal(r)) return
  const { answered, total, marks } = countSheet(r)
  $('sheetMap').innerHTML =
    `<div class="rowhead"><h2>答题卡</h2><small role="status">已答 <b>${answered} / ${total}</b></small></div>
  <div class="sheet-meter"><i style="width:${(100 * answered) / total}%"></i></div>
  ${sheetNumberGrid(r)}
  <div class="sheet-nav">${btn('找空题 · ' + (total - answered), 'sheetJump:blank', 'text', answered === total ? 'disabled' : '')}${btn(icon('flag', 14) + '标记题 · ' + marks, 'sheetJump:flag', 'text', marks ? '' : 'disabled')}</div>
  ${btn('检查并交卷' + icon('arrow', 16), 'sheetEnd', 'btn primary')}
  ${sheetExit(r)}`
  $('sheetProgress').textContent = `${r.index + 1} / ${total}`
}
function paintBubbles() {
  const r = liveSheet.r,
    i = r.index
  const choices = r.answers[i]
  const mark = r.mark[i]
  $('sheetFlag').setAttribute('aria-pressed', String(mark))
  $('sheetFlag').innerHTML = icon('flag', 16) + (mark ? '已标记' : '标记')
  for (const b of $('sheetBubbles').children)
    b.setAttribute('aria-pressed', String(choices.includes(b.textContent)))
  physicsReader.paintSelection()
  $('sheetClear').disabled = !choices
  $('sheetPicked').textContent = choices ? '已选 ' + choices : '未选'
  paintSheetTools()
}
function sheetQuestion(focus = false) {
  const r = liveSheet.r,
    i = r.index,
    it = pastItems[r.keys[i]]
  const label = studentBooklet(it)?.label
  const single = singleOriginal(r)
  const tools = btn('标记', 'sheetFlag', 'text', 'id="sheetFlag"') + questionKitButton()
  const source = `<div class="sheet-from">${examSource(it)}${label && label !== String(it.num) ? '<small>按学生卷第 ' + label + ' 题作答</small>' : ''}</div>`
  if (!$('sheetTaskHead'))
    $('sheetTask').innerHTML = '<div id="sheetTaskHead"></div><div id="sheetSource"></div>'
  $('sheetTaskHead').innerHTML = single
    ? `<div class="single-source">${source}<div class="sheet-heading">${tools}</div></div>`
    : `<div class="sheet-heading"><span id="sheetProgress"></span><h2 tabindex="-1">${esc(examLabel(it))}</h2>${tools}</div>${source}`
  setupPaperReader(it)
  $('sheetAnswer').innerHTML = `
   <div class="bubble-head"><span id="sheetPicked" role="status"></span><small>${choiceFormat(it)} · 再点取消</small>${btn('清空', 'sheetClear', 'text muted', 'id="sheetClear"')}</div>
   <div id="sheetBubbles" role="group" aria-label="按原卷选择，再点一次取消">${sheetChoices.map((k) => btn(k, 'sheetPick:' + k, '')).join('')}</div>
   <div class="sheet-move">${single ? '' : btn(icon('back', 16) + '上一题', 'sheetGo:' + (i - 1), 'btn', i ? '' : 'disabled')}${i < r.keys.length - 1 ? action('下一题', 'sheetGo:' + (i + 1)) : action('检查并交卷', 'sheetEnd')}</div>
   <details class="sheet-scratch" ${r.work[i] ? 'open' : ''}><summary>${icon('pen', 16)}演算与思路${icon('down', 15)}</summary>
   <textarea id="sheetWork" rows="3" maxlength="360" aria-label="演算与思路" placeholder="记录关键关系或不确定的地方，交卷后可以回看。">${esc(r.work[i])}</textarea></details>
   ${single ? sheetExit(r) : ''}`
  $('sheetWork').oninput = (e) => {
    r.work[i] = e.target.value
    stashSheet()
  }
  paintBubbles()
  if (focus) {
    const el = $('sheetTask')
    el.querySelector('h2')?.focus({ preventScroll: true })
    if (el.getBoundingClientRect().top < 0 || innerWidth <= 800) el.scrollIntoView({ block: 'start' })
  }
}
function showSheet(r) {
  liveSheet = { r, id: r.id, timer: null, start: 0 }
  if (singleOriginal(r) && history.state?.sourceOpen === r.keys[0]) {
    const item = pastItems[r.keys[0]]
    if (chemistrySource(item)) liveSheet.photos = true
    else if (studentBooklet(item)) liveSheet.online = true
    // A later reload should not make a new external request.
    const { sourceOpen, ...rest } = history.state
    history.replaceState(rest, '')
  }
  $('app').innerHTML =
    sheetHead(r) +
    withdrawnNotes(r) +
    `
 <div class="sheet-layout">
 <section class="surface sheet-task" id="sheetTask"></section>
 <aside><section class="surface sheet-answer" id="sheetAnswer"></section>
 ${singleOriginal(r) ? '' : '<div class="surface sheet-map" id="sheetMap"></div><p class="sheet-hint">按 A – D 涂选，左右键换题。开启计时后，在其他标签页读原卷也会计时。</p>'}</aside></div>`
  sheetClockButton()
  sheetQuestion()
}
handlers.sheetGo = (index) => {
  const r = liveSheet?.r
  if (!r?.keys[+index]) return
  closePop()
  if (r.index === +index) {
    $('sheetTask').scrollIntoView({ block: 'start' })
    return
  }
  r.index = +index
  stashSheet()
  sheetQuestion(true)
}
handlers.sheetJump = (mode) => {
  const r = liveSheet?.r
  if (!r) return
  for (let j = 1; j <= r.keys.length; j++) {
    const i = (r.index + j) % r.keys.length
    if (mode === 'blank' ? !r.answers[i] : r.mark[i]) {
      closePop()
      if (i === r.index) $('sheetTask').scrollIntoView({ block: 'start' })
      else handlers.sheetGo(i)
      break
    }
  }
}
handlers.sheetPick = (k) => {
  const r = liveSheet?.r
  if (!r || !sheetChoices.includes(k)) return
  const v = r.answers[r.index]
  r.answers[r.index] = v.includes(k)
    ? v.replace(k, '')
    : choiceFormat(pastItems[r.keys[r.index]]) === '单选'
      ? k
      : [...v, k].sort().join('')
  stashSheet()
  paintBubbles()
}
handlers.sheetClear = () => {
  const r = liveSheet.r
  r.answers[r.index] = ''
  stashSheet()
  paintBubbles()
}
handlers.sheetFlag = () => {
  const r = liveSheet.r
  r.mark[r.index] = !r.mark[r.index]
  stashSheet()
  paintBubbles()
}
handlers.sheetLeave = () => {
  stashSheet()
  jump(sheetUrl(''))
}
handlers.sheetDrop = () => {
  const group = singleOriginal(liveSheet.r) ? '本题' : '本组'
  pop(
    '放弃' + group + '？',
    `<p>将清除${group}尚未提交的选项、标记和演算。已交卷的记录会保留。</p><div class="actions">${btn('继续作答', 'close', 'btn primary')}${btn('放弃' + group, 'dropNow', 'btn')}</div>`
  )
}
handlers.dropNow = () => {
  if (!liveSheet) return
  idleSheet()
  delete db.sheets[liveSheet.id]
  save()
  jump(sheetUrl(''), true)
}
handlers.sheetEnd = () => {
  const r = liveSheet?.r
  if (!r) return
  if (singleOriginal(r)) {
    const answer = r.answers[0]
    return pop(
      '确认交卷',
      `<p>${answer ? '你选了 ' + esc(answer) + '。交卷后无法改选。' : '这题还没作答。现在交卷会计入待订正。'}</p>
       <div class="actions">${btn(answer ? '返回修改' : '返回作答', 'close', 'btn')}${action('提交核对', 'sheetSubmit')}</div>`
    )
  }
  const { answered, total, blank, marks } = countSheet(r)
  pop(
    '确认交卷',
    `<p>已作答 ${answered} / ${total} 题。${blank ? `还有 ${blank} 道空题，提交后会计入待订正。` : ''}${marks ? `有 ${marks} 处标记。` : ''}</p>
 ${sheetNumberGrid(r)}<p class="sheet-hint">选择完全一致才计对，按题数核对。交卷后保留原作答，无法改选。</p>
 <div class="actions">${blank ? btn('回到空题', 'sheetJump:blank', 'btn') : ''}${marks ? btn('检查标记', 'sheetJump:flag', 'btn') : ''}${action('提交核对', 'sheetSubmit')}</div>`
  )
}
handlers.sheetSubmit = () => {
  if (!liveSheet || liveSheet.r.expected) return
  idleSheet()
  const stamp = gradeSheet(liveSheet.r)
  jump(sheetUrl('r' + stamp), true)
}
document.addEventListener('keydown', (e) => {
  if (
    !liveSheet ||
    e.isComposing ||
    e.repeat ||
    e.altKey ||
    e.shiftKey ||
    e.metaKey ||
    e.ctrlKey ||
    $('modal').open ||
    e.target.closest?.('input,textarea,select,[contenteditable],.source-grid,.math-scroll')
  )
    return
  if (/^[abcd]$/i.test(e.key)) handlers.sheetPick(e.key.toUpperCase())
  else if (['ArrowLeft', 'ArrowRight'].includes(e.key))
    handlers.sheetGo(liveSheet.r.index + (e.key === 'ArrowRight' ? 1 : -1))
  else return
  e.preventDefault()
})
function showSheetReport(r) {
  const { total, right, wrong, blank, marks, care } = countSheet(r)
  const rows = r.keys
    .map((key, i) => {
      const it = pastItems[key]
      const correct = r.answers[i] === r.expected[i]
      const status = correct
        ? '答对'
        : !r.answers[i]
          ? '未答'
          : [...r.answers[i]].every((k) => r.expected[i].includes(k))
            ? '少选'
            : [...r.expected[i]].every((k) => r.answers[i].includes(k))
              ? '多选'
              : '选错'
      const actual = db.originals[key]
      const related = it.ids.map((id) => bySkill[id])
      const plan = actual?.due ? (actual.due <= today() ? '今天到期' : dayStamp(actual.due) + ' 回顾') : ''
      const reason =
        stillScored(key) &&
        !correct &&
        actual &&
        !actual.correct &&
        actual.day === r.day &&
        actual.last === r.answers[i]
          ? `
     <div class="original-reason"><label>记下错因 <select data-mistake="${i}" aria-label="${esc(examLabel(it))}错因"><option value="">选择错因</option>
      ${errTypes.map((t) => `<option ${actual.reason === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>
      <p>${esc(obstacleTips[actual.reason] || '')}</p></div>`
          : ''
      return `<details class="sheet-record ${correct ? 'good' : 'bad'} ${r.mark[i] ? 'flagged' : ''}" ${total === 1 ? 'open' : ''}>
    <summary><span class="sheet-verdict">${status}</span>
    <span class="sheet-key"><b>${esc(examLabel(it))} ${r.mark[i] ? icon('flag', 14) : ''}</b><small>${esc(bySkill[it.ids[0]].name)}</small></span>
    <span class="sheet-mine"><small>作答</small>${esc(r.answers[i] || '—')}</span>
    <span class="sheet-correct"><small>参考</small>${esc(r.expected[i])}</span>${icon('down', 15)}</summary>
    <div class="sheet-details">
    <h3>${esc(it.task)}</h3>
    <div class="sheet-from">${examSource(it)}${stillScored(key) ? btn('再做这题', sheetAct('one-' + key), 'btn mini') : btn('读题与说明', itemAct(it), 'btn mini')}</div>
    ${r.work[i] ? `<div class="sheet-written"><small>我的演算与思路</small><p>${esc(r.work[i])}</p></div>` : ''}
    ${!stillScored(key) ? '<p>本题已改为研读题。上方保留当时的参考答案和成绩，不再安排计分重做。</p>' : answerLetters(it) !== r.expected[i] ? `<p>题库现已校订为 ${esc(answerLetters(it))}。上方保留原交卷时的参考答案。</p>` : ''}
    <div class="sheet-method">${examWalk(it) || paperDiagram(it)}<p>${esc(it.method)}</p></div>
    ${sourceCredit(it)}
    ${reason}
    <div class="sheet-after"><small>${esc(plan)}</small><div class="actions">${related.map((s) => btn(icon('book', 15) + esc(s.name), 'go:lesson/' + s.id, 'text')).join('')}${btn('练同类题' + icon('arrow', 15), 'learn:' + it.ids[0], 'text')}</div></div>
    </div></details>`
    })
    .join('')
  const retry = r.keys.some((key, i) => stillScored(key) && (r.mark[i] || r.answers[i] !== r.expected[i]))
  const subline = [
    dayLabel(r.day),
    r.elapsed ? '计时 ' + sheetClock(r.elapsed) : '',
    `错 ${wrong}　空 ${blank}　标记 ${marks}`,
  ]
    .filter(Boolean)
    .join('　·　')
  $('app').innerHTML = `
  <div class="lessontrail">${btn(icon('back', 16) + '真题实战', sheetAct(''), 'text muted')}<div class="actions">${btn(icon('sheet', 16) + '打印复盘', 'sheetPrint', 'text')}${btn('交卷记录', sheetAct('history'), 'text')}</div></div>
  <div class="sheet-banner sheet-result"><div class="sheet-accuracy"><b>${right}</b> / ${total}<small>完全答对</small></div><div><h1>${esc(sheetLabel(r.id))}</h1><p>${esc(subline)}</p></div>
  <div class="actions">${action(retry ? '重做错题与标记题' : r.id.startsWith('one-') ? '同类真题' : '综合选练', sheetAct(retry ? 'miss-' + r.sub + r.stamp : r.id.startsWith('one-') ? 'topic-' + pastItems[r.keys[0]].ids[0] : 'mix-' + r.sub))}</div></div>
  <div class="sheet-tools"><small>按题核对，不折算卷面分。点开每一题查看原卷、演算和速解。</small>
   ${
     total > 1
       ? `<div class="segments" id="resultTabs">${[
           ['all', '全部'],
           ['bad', '错题 ' + (wrong + blank)],
           ['flagged', '标记 ' + marks],
         ]
           .map(([k, name], i) =>
             btn(
               name,
               '',
               '',
               `data-filter="${k}" aria-pressed="${!i}" ${(i === 1 && !wrong && !blank) || (i === 2 && !marks) ? 'disabled' : ''}`
             )
           )
           .join('')}</div>`
       : ''
   }
  </div>
  ${withdrawnNotes(r)}<section class="surface sheet-records">${rows}</section>
  <div class="actions sheet-bottom">${r.keys.some(stillScored) ? btn('再做本组', sheetAct(sheetPapers.has(r.id) || r.id.startsWith('one-') ? r.id : 'again-' + r.sub + r.stamp), 'btn') : ''}${btn('查看待订正', sheetAct('errors'), 'btn')}${btn('复习计划' + icon('arrow', 15), 'go:review', 'text')}</div>`
  const records = [...document.querySelectorAll('.sheet-record')]
  if (total > 1 && care > 0)
    records.find((e) => e.classList.contains('bad') || e.classList.contains('flagged')).open = true
  for (const b of document.querySelectorAll('#resultTabs button')) {
    b.removeAttribute('data-act')
    b.classList.toggle('active', b.dataset.filter === 'all')
    b.onclick = () => {
      for (const e of $('resultTabs').children) {
        e.classList.toggle('active', e === b)
        e.setAttribute('aria-pressed', String(e === b))
      }
      for (const el of records)
        el.hidden = b.dataset.filter !== 'all' && !el.classList.contains(b.dataset.filter)
    }
  }
  for (const el of document.querySelectorAll('select[data-mistake]')) {
    const key = r.keys[+el.dataset.mistake]
    el.onchange = () => {
      const a = db.originals[key]
      if (!a || a.correct || a.day !== r.day || a.last !== r.answers[+el.dataset.mistake]) {
        toast('此题已有新的作答，请在最新记录中标注。')
        return
      }
      a.reason = el.value
      el.closest('.original-reason').querySelector('p').textContent = obstacleTips[el.value] || ''
      save()
    }
  }
}
handlers.sheetPrint = () => {
  const r = liveSheet?.r || db.sheetLog[args[1]?.slice(1)]
  if (!r) return
  const review = !!r.expected
  const label = review ? '原题复盘' : '原卷答题卡'
  const form = r.keys
    .map((k, i) => {
      const it = pastItems[k],
        book = studentBooklet(it)
      const locate = book
        ? `学生版第 ${book.location} 页 · ${book.label} 题`
        : `题面第 ${chemistrySource(it).page} 页`
      return `<div class="answer-print"><div><b>${i + 1}　${esc(examLabel(it))} · ${choiceFormat(it)}</b><br><small>${esc(locate)}</small></div>
   ${review ? `<b>作答 ${r.answers[i] || '—'}　参考 ${r.expected[i]}</b>` : '<span>▢ A　▢ B　▢ C　▢ D</span>　<small>□ 存疑</small>'}
   ${review ? `<div><p>${esc(it.task)}</p>${r.work[i] ? `<p>我的思路　${esc(r.work[i])}</p>` : ''}<p>速解　${esc(it.method)}</p></div>` : ''}</div>`
    })
    .join('')
  paperPreview(
    label,
    subjects[r.sub] + ' · ' + label,
    `<h2>${esc(sheetLabel(r.id))}</h2>
 <p>${review ? `完全答对 ${countSheet(r).right} / ${r.keys.length} 题　${esc(dayStamp(r.day, true))}` : '姓名　　　　　　　　用时　　　　请配合原卷，按单选或多选要求填涂。'}</p>${form}
 <footer>题号与学生版不同时，按小字中的页码和题号查找。${review ? '选项以交卷时的参考答案为准。' : '题目与选项见原卷。'}</footer>`
  )
}
pages.sheet = (sub, input) => {
  let id = ''
  try {
    id = decodeURIComponent(input || '')
  } catch {}
  if (!id || ['history', 'errors'].includes(id)) {
    if (!id) sheetState.mode = 'papers'
    if (sheetState.sub !== ss())
      Object.assign(sheetState, { sub: ss(), query: '', year: '', mode: id || 'papers' })
    return sheetHub()
  }
  if (/^r\d+$/.test(id)) {
    const r = db.sheetLog[id.slice(1)]
    if (r?.sub === ss()) return showSheetReport(r)
  } else {
    const d = Object.hasOwn(db.sheets, id) ? db.sheets[id] : newSheet(id, ss())
    if (d && d.sub === ss() && d.keys.every(knownChoice)) {
      const active = useCurrentKeys(d)
      if (active.keys.length) return showSheet(active)
      $('app').innerHTML =
        title('已改为研读题', '当前题组没有可计分题，演算和选项仍可在交卷记录中查看。') +
        withdrawnNotes(active) +
        btn('返回真题实战', sheetAct(''), 'btn')
      return
    }
  }
  $('app').innerHTML = blank(
    '这组题目前不可用',
    '当前可能没有待练题，或本机没有对应的历史记录。',
    '返回真题实战',
    sheetAct('')
  )
}
;
// tex-integrity.js
'use strict'
// Generated by tools/check_typeset.mjs --write from data/physics-sources.csv.
const physicsFileDigests = {
  'P2022-上海': '3ac7368bd5815e7a13af84398dcfef28888299cbc115cee3d196f0fad0eb678e',
  'P2022-北京': '6afda4c6e684ac805183b299c1ad0c321d3d42cd5e50a5054c8177296201ef84',
  'P2022-天津': 'eaac2336b0c681bb532a9c7568afd13d434727b35292592b0ab8da4569576c7f',
  'P2022-山东': '25be095b848a19e5d7f09d3bb2573c32e45c710cfb72c33788fe75fdd7917d02',
  'P2022-广东': 'b0acdcd83df4b4da288bfaa653ec29755a6ebd41b9b237c13e89aee5ed50a9ca',
  'P2022-江苏': '165060097700e633ba01a9af565104d32d8ff6a36b0a4d376f2dea8561be31a4',
  'P2022-河北': '34699ba6f2b4c1a98ed3a97be0419074cc6e8862bebd59500c98df769a0d354d',
  'P2022-浙江（1月）': '094d4d5419299b9add61ba415b3b08b1f317cc1f26ab5939ed7933cb5b57530b',
  'P2022-浙江（6月）': '57cbe5067dae760c23b73871876251013accb265acb57dd7bcf1fa999d444dd8',
  'P2022-海南': 'b6c7b86ff53a1bd155a57db33f0301f7d9bb1e2118a73284f09b45a7834948f8',
  'P2022-湖北': 'c6f768f51e02b2671034a384543648343b1855d67129ba653e33b3d7a238085b',
  'P2022-湖南': 'ec3398d0fb65e368168776d997bb03c4ac350e8b0c23fbd039be61a809df3e0d',
  'P2022-福建': '150a846fcc685a6976fccb4890896db675a0313e321c275978abc4cb9212544b',
  'P2022-辽宁': '79cc670492f85d25f6c09ad02f28ce52f0e8433e1a6eb466db0b230e883c9897',
  'P2022-重庆': '22c51b5dd6ea07df783787bf7218e3239be8bf5eebc061807b3cbcea1f42532d',
  'P2023-上海': 'a2869f14b661dd230434cb4c327c8cd5d83a9fcdbd437f556ea4df45967d9029',
  'P2023-北京': 'd654066348ff69049d0be141fc1e85846d2b6a0fa817fb59941cb61339335df0',
  'P2023-天津': '56eb1555a3c5b653e2a0fce10d0b06c539a27245266aadd0df5d25fb4e18bee3',
  'P2023-山东': '5db9063088d7f135a715f2f02844415a1d8bff9879681fdf92652a9aba7be046',
  'P2023-广东': 'd0068a02202a55fd269ee8bb5f0cb9203d30be282844cc8196063101ef2b80ab',
  'P2023-江苏': '76ef47d93b8eb522efb156ad41c5372babcaaf15397afd7ed4bd94918c6baedf',
  'P2023-河北': '8372c8bfbdcf5f03cc30b0a7b10ff66fc9909f2e872823c9d585c2523630b2ec',
  'P2023-浙江（1月）': 'ec3738dc352b2a860f01081c54fb39da66b2f4452f2e6d94645f69b02be1a117',
  'P2023-浙江（6月）': '78b709fba6ada5a380afc3fe77b4f6d4eddd8df0c3bf0c6282f277b760c4fa47',
  'P2023-海南': '8d8f4baf4404c8e35cf9e520de097e04737a0d564753efd25065ac6435e8e6c9',
  'P2023-湖北': '5d5dbf14ea140c376f3bb5b8bd3c85fed93eb1629bc92290cc7747dd6ab433e2',
  'P2023-湖南': 'c6b99b3bd86f8065e72e7be227548608a15a78d55265e30d1cc5d2c402bbc2e7',
  'P2023-福建': '8a8e0265210b4bc46f1e74b8bc3005a09a181a8dd7e63fd3bc320dcf5d331cea',
  'P2023-辽宁': 'ad4d60c21133112459064e30a7f1de900fea9bdc37b6e6ecdafaad29748fb6bc',
  'P2023-重庆': '1f3a40db1deea4831125a00c062f59bfb6569f399c3deee33f2cbe58d8d98ede',
  'P2024-上海': '48c2271005f948d44cd5e047a2cc1de90fe82a3b300c3f833a87fba1c915e250',
  'P2024-北京': '8cb72fa88fc5d4c332200bbaf51689569242dce8f87433ef9148df25fe861cf8',
  'P2024-天津': 'ed3300daa5be5cb8dc84ba7a1d3515a1b5435a1b79ac399d9b23d6733158badb',
  'P2024-安徽': 'be53ace0f9313fb28fab7bf97436a6f33fc234e793dc4828760a030baa9df1ca',
  'P2024-山东': '6f0d34bd5c62d1e7f81595236501a17a895034cd84feddd932bd73691066906d',
  'P2024-广东': '5f6dce07bbd2d6635f52bbdd0106b5c206105b868ea5ea7197ff7696adf1cab3',
  'P2024-广西': '383d8421b59fcdb3e48de90f5ee887ad1fdad24f10c5da9eb2e283f875389e9d',
  'P2024-江苏': '1795143f03390befe6ae29da01fd04a72e673f747ee3428f08aafa85e03478d4',
  'P2024-江西': 'daffd4af9ec75e175235a66efcfc5fd6b067a6825c7f2fd8e355a450eaf7370e',
  'P2024-河北': 'fbb12d2101a1a70ea1c8ac7fd201c9d73f741a01d9a667b34bb263fc48ae113e',
  'P2024-浙江（1月）': '9f5454abfb481b413015673bf6580c3561393815a55b08620635fb7a7847d0aa',
  'P2024-浙江（6月）': '5454f6e82646bb016a932fab09148eebcffda6d7eef4232ae86b9ce942a71c5e',
  'P2024-海南': '863b14f4773d052737be3f2cf0911ce4b78e4ff96a94f7a41d8e07bd01c30326',
  'P2024-湖北': '1d944c7e2d6f98cc0064774c9dc88aeee6590303cebfb5819454a0c8bba80aff',
  'P2024-湖南': '0e7eee542a2bb1b34aea627ef6f277d275d9e1232b7d4a444a1ed94772a4288e',
  'P2024-甘肃': '6e771b7189e857f1bf3adc06d81201835221566952eb0e2ea5dbe057b076a09f',
  'P2024-福建': '55851d6719c755c8526fa9d7873d1e158ecdba544747cb4106e85bc9d01e98d7',
  'P2024-贵州': '538c17125eb68906dcc2f60bcc2288efdc9dd81b92bcf1b4ae4c5cce5374523c',
  'P2024-辽宁': 'e45a81e4a0dbc3bea66d27aa4d31f37df811b8c65a10ec8a908e8b3e229f116d',
  'P2024-重庆': 'ee914f850c8460af679d8a1f74affd74c0612f9f8f48c68bdeb62a131bbbf51b',
  'P2025-上海': '8afa51e7cb9bf3c684f9e8a051fae1b9b5f51b3a695daf07ef29a612c0b9c8a1',
  'P2025-云南': '25f78c631a554cf518dff5b4df013045179f4807785db6ee7bad61b843ecd788',
  'P2025-北京': 'e7c12abdfc388eb927f1e31df3f1ce5c95223e2ae373117306c749ecbd8ae0e9',
  'P2025-四川': '62c0dcdaa4ee21bc00a53d0313db5e01be632ce049b1e2e562d315ac1861b138',
  'P2025-天津': 'c1c4a3aea7d9739176219e961221abdf2da30c3325db1eb7912c764628bb49f8',
  'P2025-安徽': '4cbfdc5d343c26965a6dfdab452b4ad85b8289e62e8aa395517846a98ebf9007',
  'P2025-山东': 'b2985f9da97dc1f4cd14c0f7d0481f0977f2512997d0a55718c7f7daa40fd17f',
  'P2025-广东': 'aa2d21fd47c75d2deeaa0393f05caa2a09aea5187968afd2ece1c0571e3efd03',
  'P2025-广西': '6a9dc4cf55d59153ddfa8e59b4e0d42388d46857ffd3647f6a968a5f19dd78a8',
  'P2025-江苏': '805d88a4a1cea1d5279e78e4e4f9e3ce7d4564ed4cc0f07190b8bab011d3e3c3',
  'P2025-江西': '9baefdedda019fee3d79a2f0c74158dea5cb6d4d5e5412c74eea160f01b0d507',
  'P2025-河北': '73daec68880ba3edc40a34ca0f8b2e2fd9dfaa9baf46f256e02f6d6b7604327a',
  'P2025-河南': '4c04aaa813b21c7acf174e7c015dbc2a4daa41c9a8bfae3a66e454a5167962b0',
  'P2025-浙江（1月）': '9e19f4c2b4213e428d47db8de3749b3b1506850488c50e16cf8eb7dce207dd27',
  'P2025-浙江（6月）': 'ed785b9bbe32abb85fdf812219cdf7779e79fdcd8618d0d422f774ea2b9fa08f',
  'P2025-海南': 'd20077e1fd33e96b25905fcc64a6a843e65b8bb318cb5b965e1d5e4db726db65',
  'P2025-湖北': '6be239ebd067a959a5e6f82b2d94dcf5d3dc809ecd9928e1ab0e1b0b5899f172',
  'P2025-湖南': '648ede81f6106ffcc0553da5bc44d70134e8ae34790c56eed7a5fd8dada11b0e',
  'P2025-甘肃': '8cbc60d5ce63b64c47d7a7ecb00fc965561275f5476694c45a127b4f8866a155',
  'P2025-福建': '08d057e6a1c35489b774190cd8aeea629cd9d5d8e34c6797f9b2bff78a7c7e03',
  'P2025-贵州': 'b4fd2e2dd3e1b26f5db21111ebd726e8eaf03edd6083778a3d920425c7d2491f',
  'P2025-重庆': '45f3778d4403205ceacc9959f15cea9eb8ecdc09fc97ca712ce46aee0e96621f',
  'P2025-陕晋宁青': '3f45d26002d9c15ac236c63bd246f531722c2b0694933dedfd52509b0dd1a793',
  'P2025-黑吉辽内': '24b5da303bb29cf2f52236613b771d537c5459c9da169ed4d4102c16a785068e',
  'P2026-上海': 'd3112b87ae9cc5df0227635241fd64bbc622fa6e39b327bc530ffdf2ef53e01f',
  'P2026-云南': '63b3bba2411c2582dbdd20a2e539aa8049827a7e36c2e595474b592c51f9f5a2',
  'P2026-北京': '44416045ae30eea2c8761aa686d411b0b9c897b3c0d267dd5117f639185d3ded',
  'P2026-四川': '4b48deaf2664737408c084ad207490bee3484b7b353087d4b6e6f9fe3476806f',
  'P2026-天津': 'fde588b6bb948c2f9f474fd0515c720ad7661d236ef9de2f9d1ecfbe4da6731a',
  'P2026-山东': 'd4c53d05853249e6ffa8cc789b8f0736fd7977a9b9d8314ba4caabaf1aad59e9',
  'P2026-广东': '5af26869dcff09386bb46984cc22354dbbf422b80523b6d5bdc2d3266d936598',
  'P2026-广西': 'f29114922e57f63d8ce0206090d17a3092a1a42344f3042d8dcf450e5617a413',
  'P2026-江苏': '8403de1022395a7213e1ed1ea8ecf93dc0d6ef933ae5f7af0ed29576864be0fc',
  'P2026-江西': 'a0d459d8c9cad2acc88b8079c29a9a3a43d415bba8e1d52c2f373543195198b6',
  'P2026-河北': '0e1f90b265ca73e053770926a7c37a944d5535897fcb3c63c66106f0908b1a96',
  'P2026-河南': '72aee6823a61c5062ae7d6cb06099eb93567d523550f53c17f39b00134b83ddd',
  'P2026-浙江（1月）': '0a3f9894ee498327b3d17304095e2c19ebbeacc882e481bf490188f9c9e1305c',
  'P2026-浙江（6月）': '8b5f0e9404456e222a1f1cc651c42572373bb5590cd4777096c29c3743857256',
  'P2026-海南': 'a77d91a052cf5ec23d7feba9554482641fc53e42e843b818fee55afa8d29e718',
  'P2026-湖北': '493623862c90f37ceaad24fe73831a58bfa2ed7b6234c52450957064adffc7f8',
  'P2026-湖南': 'cfbf9c5ebbaeeada4f13ab6e24d93486324b93ef0fc82b72ebe78efcf931d8f4',
  'P2026-甘肃': '39fa12cb559ef2712db4e95292e271c0bea2487836e37b3f370148e7dde260d7',
  'P2026-福建': 'd219f819f67ea610ba9e412866f4bf2cfe5775ef61fa25fd3094b8bf4f88ed0b',
  'P2026-贵州': '344fe2d47e329d96e86e7f3af8613fe66ec6075352204043591e2f07c7226d1b',
  'P2026-重庆': 'b9b34b67e6f9030591669990c1edd501fc9643fdf3aa53918a38de38b73dc88a',
  'P2026-陕晋青宁': '5ec9d03c99abcbaa1c59f04b4f80f6c524a60f6a00b99c5f20ce349369933582',
  'P2026-黑吉辽': 'd0d1add8c8fe025051aca4415861cfb9f1ccd2879671da9b98ad775836983f6f',
}
;
// tex-reader.js
'use strict'
// Parser for the student layer of one pinned gaokao-physics-archive revision.
// No TeX engine, input, URLs or raw HTML from the archive. Only its small set of
// structural macros is accepted. The source hashes are checked before parsing.
const physicsText = (() => {
  const units = {
    Ah: 'A\\cdot h',
    Ckg: 'C/kg',
    GeVcSq: 'GeV/\\mathit{c}^{2}',
    Jcdots: 'J\\cdot s',
    JkgdC: 'J/(kg\\cdot{}^{\\circ}C)',
    Jm: 'J/m',
    Js: 'J\\cdot s',
    MO: 'M\\Omega',
    MeVcSq: 'MeV/\\mathit{c}^{2}',
    NC: 'N/C',
    Nm: 'N/m',
    Nmm: 'N/mm',
    NmqCq: 'N\\cdot m^{2}/C^{2}',
    Nmqkgq: 'N\\cdot m^{2}/kg^{2}',
    Ns: 'N\\cdot s',
    Nsqmq: 'N\\cdot s^{2}/m^{2}',
    O: '\\Omega',
    Om: '\\Omega\\cdot m',
    TA: 'T/A',
    THZ: 'THz',
    Ts: 'T/s',
    Vm: 'V/m',
    Wh: 'W\\cdot h',
    cmc: 'cm^{3}',
    cmq: 'cm^{2}',
    cms: 'cm/s',
    dC: '{}^{\\circ}C',
    duC: '{}^{\\circ}C',
    gmol: 'g/mol',
    kO: 'k\\Omega',
    kWh: 'kW\\cdot h',
    kgm: 'kg/m',
    kgmc: 'kg/m^{3}',
    kgmcmsqAq: 'kg\\cdot m^{3}/(s^{4}\\cdot A^{2})',
    kgms: 'kg\\cdot m/s',
    kgmsq: 'kg\\cdot m/s^{2}',
    kgs: 'kg/s',
    kmh: 'km/h',
    kms: 'km/s',
    mAh: 'mA\\cdot h',
    mc: 'm^{3}',
    mcs: 'm^{3}/s',
    mmq: 'mm^{2}',
    mms: 'mm/s',
    mnc: 'm^{-3}',
    mnq: 'm^{-2}',
    moln: 'mol^{-1}',
    mq: 'm^{2}',
    ms: 'm/s',
    msT: 'ms',
    msq: 'm/s^{2}',
    muA: '\\mu A',
    muF: '\\mu F',
    rads: 'rad/s',
    rmin: 'r/min',
    sq: 's^{2}',
    uA: '\\mu A',
    uC: '\\mu C',
    uF: '\\mu F',
    uWb: '\\mu Wb',
    um: '\\mu m',
  }
  for (const name of 'A AU C F Hz J K L MPa MW MeV N Pa T V W Wb cm cmHg eV g h kV kW keV kg km lx m mA mL mN mT mV mg min mm mol nm ns pF s t u'.split(
    ' '
  ))
    units[name] = name
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const size = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6 }
  const picture = /^figs\/[A-Za-z0-9_-]+\.(pdf|png|svg)$/
  function requireSyntax(yes, where) {
    if (!yes) throw new Error('Unrecognized archive layout: ' + where)
  }
  // A cursor only reads brace groups. In particular, nested fractions or
  // \ce{...} inside a blank can never spill the rest of the answer into a stem.
  function argumentsAt(s, offset) {
    let i = offset
    const space = () => {
      while (/\s/.test(s[i] || '')) i++
    }
    function arg() {
      space()
      requireSyntax(s[i] === '{', 'argument')
      const from = ++i
      let depth = 1
      for (; i < s.length; i++) {
        if (s[i] === '\\') {
          i++
          continue
        }
        if (s[i] === '{') depth++
        if (s[i] === '}' && !--depth) return s.slice(from, i++)
      }
      throw Error('Incomplete source group')
    }
    function optional() {
      space()
      if (s[i] !== '[') return ''
      const j = s.indexOf(']', ++i)
      requireSyntax(j >= 0, 'option')
      const raw = s.slice(i, j)
      i = j + 1
      return raw
    }
    return {
      arg,
      optional,
      get end() {
        return i
      },
    }
  }
  function replaceGroups(s, pattern, format) {
    let start = 0,
      result = '',
      match
    while ((match = pattern.exec(s))) {
      const cursor = argumentsAt(s, pattern.lastIndex)
      result += s.slice(start, match.index) + format(cursor, match)
      start = pattern.lastIndex = cursor.end
    }
    return result + s.slice(start)
  }
  function blankAnswers(s) {
    s = replaceGroups(s, /\\drawpicanswer\b/g, (c) => {
      const stem = c.arg()
      c.arg()
      return stem
    })
    return replaceGroups(s, /\\(xzanswer|tkanswer)\b/g, (c, m) => {
      c.optional()
      c.arg()
      return m[1] === 'xzanswer' ? '（　　）' : '\uE000'
    })
  }
  function studentBodies(source, item) {
    const result = []
    for (const block of source
      .replace(/\r/g, '')
      .split(/^%% number:\s*/m)
      .slice(1)) {
      let n = parseInt(block, 10)
      if (item.p.id === 'P2022-北京' && n === 22) n = 20
      if (n !== item.num) continue
      const text = block
        .split('%% body:')[1]
        ?.split(/%% (?:answer|memo):/)[0]
        ?.trim()
      requireSyntax(text, 'body')
      result.push(blankAnswers(text))
    }
    requireSyntax(result.length === (printedPairs[item.p.id] === item.num ? 2 : 1), 'number')
    return result
  }
  function formula(raw) {
    const value = raw
      .trim()
      .replace(/\s+/g, ' ')
      .replace(/\\U([a-zA-Z]+)(\[a\])?/g, (_, unit, noSpace, offset) => {
        if (unit === 'du') return '{}^{\\circ}'
        requireSyntax(Object.hasOwn(units, unit), 'unit ' + unit)
        const left = raw.trim().replace(/\s+/g, ' ').slice(0, offset).trimEnd()
        return (noSpace || !left || /[(/=,{]$/.test(left) ? '' : '\\,') + '\\mathrm{' + units[unit] + '}'
      })
      .replace(/\uE000/g, '\\underline{\\qquad\\quad}')
    requireSyntax(
      value && !/\\(?:[a-z]+answer|input|include|href|url|html|newcommand|def|style)\b|[<$]{2}/.test(value),
      'math'
    )
    return '\\(' + esc(value) + '\\)'
  }
  function inline(s, refs) {
    let result = '',
      i = 0
    const text = (v) => esc(v.replace(/~/g, ' ').replace(/\s+/g, ' '))
    const commands =
      /\uE003(\d+)\uE004|\$|\\(ce|textbf|ronum|ref|textasciitilde|qquad|quad|%|\\)|\uE000|(?:\\_)+/g
    let m
    while ((m = commands.exec(s))) {
      const before = s.slice(i, m.index)
      requireSyntax(!/[\\{}]/.test(before), 'text ' + before.slice(-42))
      result += text(before)
      i = commands.lastIndex
      if (m[1] != null) result += `<span class="source-symbol" data-plate="${m[1]}"></span>`
      else if (m[0] === '$') {
        const end = s.indexOf('$', i)
        requireSyntax(end > i, 'math span')
        result += formula(s.slice(i, end))
        i = end + 1
      } else if (!m[2]) result += '<span class="source-blank" role="img" aria-label="待填空"></span>'
      else if (m[2] === '%') result += '%'
      else if (m[2] === '\\') result += '<br>'
      else if (m[2] === 'quad' || m[2] === 'qquad') result += '　'
      else {
        const c = argumentsAt(s, i),
          arg = c.arg()
        switch (m[2]) {
          case 'ref':
            requireSyntax(refs.has(arg), 'picture reference')
            result += esc(refs.get(arg))
            break
          case 'textbf':
            result += '<strong>' + text(arg) + '</strong>'
            break
          case 'textasciitilde':
            result += '～'
            break
          case 'ronum':
            result += esc(['', 'ⅰ', 'ⅱ', 'ⅲ', 'ⅳ', 'ⅴ', 'ⅵ'][+arg])
            break
          case 'ce':
            result += formula('\\ce{' + arg + '}')
            break
        }
        i = c.end
      }
      commands.lastIndex = i
    }
    requireSyntax(!/[\\{}$]/.test(s.slice(i)), 'tail ' + s.slice(i, i + 44))
    return result + text(s.slice(i))
  }
  function renderTable(source, refs) {
    const s = source.replace(/\\(?:hline|toprule|midrule|bottomrule)\b/g, '')
    const rows = s
      .split('\\\\')
      .map((row) => row.trim())
      .filter(Boolean)
    const cells = rows
      .map((row, i) => {
        const tag = i ? 'td' : 'th'
        return (
          '<tr>' +
          row
            .split('&')
            .map((cell) => {
              let content = cell.trim(),
                span = ''
              if (content.startsWith('\\multicolumn')) {
                const c = argumentsAt(content, '\\multicolumn'.length),
                  n = Number(c.arg())
                requireSyntax(n >= 1 && n <= 15, 'colspan')
                c.arg()
                content = c.arg()
                span = ` colspan="${n}"`
              }
              return `<${tag}${span}>${inline(content, refs)}</${tag}>`
            })
            .join('') +
          '</tr>'
        )
      })
      .join('')
    return `<div class="source-grid" role="region" tabindex="0" aria-label="题目表格，可横向滚动"><table>${cells}</table></div>`
  }
  function pictureInfo(opts, index, n) {
    const suffix = n === 1 ? '' : letters[index]
    const settings = Object.fromEntries(opts.split(',').map((a) => a.split('=').map((b) => b.trim())))
    const explicit = settings['num' + suffix] || settings['fig' + suffix]
    const defaultName =
      settings.numstyle === 'chinese'
        ? '甲乙丙丁'[index]
        : settings.numstyle === 'arabic'
          ? String(index + 1)
          : letters[index].toLowerCase()
    const label = settings['label' + suffix]
    const number = explicit ? explicit.replace(/[{}]/g, '') : n > 1 ? defaultName : ''
    return { label, number, caption: settings.showlabel === 'false' ? '' : number }
  }
  function layout(s, item, files) {
    const refs = new Map(),
      groups = []
    s = s
      .replace('\\Ums$$^{2}', '\\Umsq')
      .replace('{\\footnotesize', '\\footnotesize')
      .replace('\\end{tabular}}', '\\end{tabular}')
      .replace(
        /\\(?:begin|end)\{(?:center|table)\}(?:\[htbp\])?|\\(?:gknewpage|centering|small|footnotesize)\b|\\setlength\{\\tabcolsep\}\{3pt\}/g,
        '\n'
      )
    // Freeze groups before replacing \ref so even forward references resolve.
    s = replaceGroups(s, /\\(one|two|three|four|five|six)(choices|picture)\b/g, (c, m) => {
      const n = size[m[1]],
        options = c.optional()
      const answers = m[2] === 'choices'
      const parts = Array.from({ length: n }, (_, i) => {
        const arg = c.arg().trim()
        const pic = pictureInfo(options, i, n)
        if (!answers && pic.label) refs.set(pic.label, pic.number)
        let path = '',
          text = ''
        if (arg.startsWith('figs/') || arg === 'TikZ/01.pdf') path = arg
        else if (/^\\include(?:graphics|svg)\b/.test(arg)) {
          const svg = arg.startsWith('\\includesvg')
          const a = argumentsAt(arg, svg ? '\\includesvg'.length : '\\includegraphics'.length)
          a.optional()
          path = a.arg() + (svg ? '.svg' : '')
          text = arg.slice(a.end).replace(/^\\\\/, '')
        } else text = arg
        const caption = answers ? '' : pic.caption
        if (path) {
          requireSyntax(
            (picture.test(path) && !/_an\d*\./i.test(path)) ||
              (item.key === 'P2026-湖北-4' && path === 'TikZ/01.pdf'),
            'file'
          )
          const slot = files.push({ path, caption, choice: answers ? letters[i] : '' }) - 1
          return { slot, caption, text }
        }
        requireSyntax(answers && text, 'nonempty choice')
        return { text }
      })
      return '\n\uE001' + (groups.push({ parts, answers }) - 1) + '\uE002\n'
    })
    // A single resistor-box symbol appears inside a sentence, not on a plate.
    s = s.replace(/\\includesvg\[height=1\.1em\]\{figs\/11a\}/g, () => {
      requireSyntax(item.key === 'P2026-江西-11', 'embedded figure')
      return '\uE003' + (files.push({ path: 'figs/11a.svg', inline: '电阻箱' }) - 1) + '\uE004'
    })
    const blocks = [],
      lists = []
    let previous = 0
    const addGroup = (index) => {
      const { parts, answers } = groups[index]
      const isArt = parts.some((p) => p.slot != null)
      const body = parts
        .map(({ slot, caption, text }, i) => {
          const figure =
            slot != null
              ? `<figure class="source-figure"><div data-plate="${slot}" class="source-ink">正在读取题图…</div>${caption ? `<figcaption>图 ${esc(caption)}</figcaption>` : ''}</figure>`
              : ''
          const content = figure + (text ? `<span>${inline(text, refs)}</span>` : '')
          return answers
            ? `<div class="source-option"><b>${letters[i]}</b><div>${content}</div></div>`
            : figure
        })
        .join('')
      blocks.push(
        answers
          ? `<div class="source-choices${isArt ? ' by-picture' : ''}">${body}</div>`
          : `<div class="source-pictures">${body}</div>`
      )
    }
    const push = (value) => {
      for (const part of value.split(/\n\s*\n/)) {
        if (!part.trim()) continue
        const marks = lists
          .filter((list) => list.mark)
          .map((list) => `<b class="part-mark">${list.mark}</b>`)
          .join('')
        for (const list of lists) list.mark = ''
        blocks.push(`<p${marks ? ' class="source-part"' : ''}>${marks}${inline(part.trim(), refs)}</p>`)
      }
    }
    let start = 0,
      m
    const pattern =
      /\uE001(\d+)\uE002|\\begin\{(tabular|tblr)\}\{[lc|]+\}([\s\S]*?)\\end\{\2\}|\\(begin|end)\{(enumerate|steps|itemize)\}(?:\[([^\]]+)\])?|\\item\b/g
    while ((m = pattern.exec(s))) {
      push(s.slice(start, m.index))
      start = pattern.lastIndex
      if (m[1] != null) addGroup(+m[1])
      else if (m[2]) blocks.push(renderTable(m[3], refs))
      else if (m[4] === 'begin')
        lists.push({
          kind: m[5],
          style: m[6] || '',
          num: m[6] === 'resume' ? previous : m[6] === 'start=3' ? 2 : 0,
        })
      else if (m[4] === 'end') previous = lists.pop().num
      else {
        const list = lists.at(-1)
        const n = ++list.num
        list.mark =
          list.kind === 'steps'
            ? String.fromCharCode(0x245f + n)
            : list.kind === 'itemize'
              ? '•'
              : list.style.includes('roman')
                ? `(${['', 'i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x'][n]})`
                : list.style.includes('Alph')
                  ? letters[n - 1] + '.'
                  : `(${n})`
      }
    }
    push(s.slice(start))
    requireSyntax(!lists.length && blocks.length, 'question')
    return blocks.join('')
  }
  function typeset(source, item) {
    const files = []
    const bodies = studentBodies(source, item)
    const html = bodies
      .map((s, i) => (bodies.length > 1 ? `<h4>第 ${i + 1} 部分</h4>` : '') + layout(s, item, files))
      .join('')
    return { html, files }
  }
  return { typeset }
})()
;
// physics-reader.js
'use strict'
// Read the published, pinned typesetting in the browser only on explicit request.
// A session belongs to one study page or answer sheet, never to the saved draft.
const physicsReader = (() => {
  const revision = '212a753852ebf4ea02a70f8b2f1d6c7c6d511197'
  const root = 'https://raw.githubusercontent.com/YLXDXX/gaokao-physics-archive/' + revision + '/'
  function address(item) {
    const { p } = item,
      area = p.region.replace(/^浙江（([16]月)）$/, '$1浙江')
    if (!Object.hasOwn(physicsFileDigests, p.id)) throw Error('Unknown paper')
    return root + encodeURI(`试卷/${p.year}/${area}/`) + encodeURIComponent(area) + '.tex'
  }
  function reset(active) {
    if (!active?.remote) return
    const state = active.remote
    active.remote = null
    state.stop.abort()
    for (const url of state.urls) URL.revokeObjectURL(url)
    state.urls.clear()
  }
  function close(active) {
    if (!active) return
    reset(active)
    active.archive = null
    active.worker?.destroy()
    active.worker = null
    active.online = false
  }
  async function read(url, cap, signal) {
    const controller = new AbortController()
    const stop = () => controller.abort()
    if (signal.aborted) throw Error('Page changed')
    signal.addEventListener('abort', stop, { once: true })
    const clock = setTimeout(stop, 15000)
    try {
      const response = await fetch(url, {
        referrerPolicy: 'no-referrer',
        credentials: 'omit',
        redirect: 'error',
        signal: controller.signal,
      })
      if (!response.ok || Number(response.headers.get('Content-Length')) > cap)
        throw Error('Source unavailable')
      const bytes = await response.arrayBuffer()
      if (bytes.byteLength > cap || !bytes.byteLength) throw Error('Empty source')
      return bytes
    } finally {
      clearTimeout(clock)
      signal.removeEventListener('abort', stop)
    }
  }
  async function paper(active, item, url, signal) {
    if (active.archive?.url === url) return active.archive.text
    const bytes = await read(url, 80000, signal)
    const sha = await crypto.subtle.digest('SHA-256', bytes)
    const hex = Array.from(new Uint8Array(sha), (b) => b.toString(16).padStart(2, '0')).join('')
    if (hex !== physicsFileDigests[item.p.id] || signal.aborted) throw Error('Unverified source')
    const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes)
    active.archive = { url, text }
    return text
  }
  async function pdfImage(active, bytes, signal) {
    const base = new URL('optional/pdfjs-6.5.438/', document.baseURI)
    const pdf = await import(new URL('pdf.min.mjs', base).href)
    pdf.GlobalWorkerOptions.workerSrc = new URL('pdf.worker.min.mjs', base).href
    if (signal.aborted) throw Error('View closed')
    const worker = active.worker || (active.worker = new pdf.PDFWorker())
    await worker.promise
    if (signal.aborted) throw Error('View closed')
    const load = pdf.getDocument({
      worker,
      data: bytes,
      isEvalSupported: false,
      enableXfa: false,
      useWasm: false,
      maxImageSize: 12000000,
    })
    let page, render
    const abort = () => render?.cancel()
    signal.addEventListener('abort', abort, { once: true })
    try {
      const doc = await load.promise
      page = await doc.getPage(1)
      if (doc.numPages !== 1 || signal.aborted) throw Error('Not one figure')
      const { width, height } = page.getViewport({ scale: 1 })
      const viewport = page.getViewport({ scale: Math.min(1600 / width, 1450 / height) })
      const canvas = document.createElement('canvas')
      canvas.width = Math.ceil(viewport.width)
      canvas.height = Math.ceil(viewport.height)
      render = page.render({ canvas, viewport, background: 'white' })
      await render.promise
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'))
      canvas.width = canvas.height = 0
      if (!blob) throw Error('Figure not available')
      return blob
    } finally {
      signal.removeEventListener('abort', abort)
      page?.cleanup()
      await load.destroy()
    }
  }
  // The archive contains only TikZ source for 2026 Hubei Q4, with vertices
  // (0,0),(2,2),(3,2),(4,0). Redraw exactly, keeping the v_m and time guides.
  function hubei() {
    return new Blob(
      [
        `<svg xmlns="http://www.w3.org/2000/svg" width="382" height="244" viewBox="0 0 382 244">
     <rect width="382" height="244" fill="white"/>
     <path d="M43 20V211H357" stroke="#17221f" fill="none" stroke-width="2"/>
     <path d="M43 13l-4.5 14h9z M365 211l-14 -4.5v9z" fill="#17221f"/>
     <path d="M43 91H163V211M223 211V91" stroke="#414942" fill="none" stroke-width="1.3" stroke-dasharray="7 5"/>
     <path d="M43 211L163 91H223L283 211" stroke="#17221f" fill="none" stroke-width="2.7"/>
     <g font-family="Georgia,serif" font-size="22" font-style="italic" text-anchor="middle" fill="#17221f">
     <text x="57" y="30">v</text><text x="353" y="232">t</text><text x="27" y="233">O</text>
     <text x="21" y="96">v<tspan dy="6" font-size="15" font-style="normal">m</tspan></text>
     ${[2, 3, 4].map((x) => `<text x="${43 + 60 * x}" y="232"><tspan font-style="normal">${x}</tspan>t<tspan dy="6" font-size="15" font-style="normal">0</tspan></text>`).join('')}
     </g></svg>`,
      ],
      { type: 'image/svg+xml' }
    )
  }
  // These five figures have four answer diagrams in a single horizontal strip.
  // The gap between B and C spans the exact midline in each source. Keep the
  // full strip for zoom, and reflow the two halves without cutting any labels.
  const strips = {
    'P2023-北京-4': '04.svg',
    'P2023-福建-4': '04b.svg',
    'P2023-辽宁-1': '01b.svg',
    'P2023-辽宁-4': '04b.svg',
    'P2023-辽宁-5': '05b.svg',
  }
  async function figure(active, url, file, state, n) {
    const { path } = file,
      signal = state.stop.signal
    let blob
    if (path === 'TikZ/01.pdf') blob = hubei()
    else {
      const bytes = await read(new URL(path, url), 1800000, signal)
      if (path.endsWith('.pdf')) blob = await pdfImage(active, bytes, signal)
      else {
        const svg = path.endsWith('.svg')
        if (svg && /<(?:script|foreignObject)\b|\son\w+\s*=/i.test(new TextDecoder().decode(bytes)))
          throw Error('Embedded code')
        blob = new Blob([bytes], { type: svg ? 'image/svg+xml' : 'image/png' })
      }
    }
    if (signal.aborted) return
    const img = new Image()
    img.alt =
      file.inline ||
      (file.choice ? '选项 ' + file.choice : file.caption ? '图 ' + file.caption : '题图 ' + (n + 1))
    const src = URL.createObjectURL(blob)
    state.urls.add(src)
    img.src = src
    await img.decode()
    if (signal.aborted) return
    const box = state.area.querySelector(`[data-plate="${n}"]`)
    if (file.inline) box.replaceChildren(img)
    else {
      const zoom = document.createElement('button')
      zoom.type = 'button'
      zoom.className = 'source-detail'
      zoom.setAttribute('aria-label', '放大' + img.alt)
      if (path === 'figs/' + strips[state.key]) {
        zoom.classList.add('source-strip')
        zoom.setAttribute('aria-label', '查看选项图 A 至 D 的完整原图')
        img.alt = '选项图 A 至 D'
        const row = document.createElement('span')
        row.append(img)
        const other = row.cloneNode(true)
        other.setAttribute('aria-hidden', 'true')
        zoom.append(row, other)
      } else zoom.append(img)
      if (img.naturalWidth / img.naturalHeight > 2.35) box.closest('figure').classList.add('wide')
      if (img.naturalWidth / img.naturalHeight < 0.74) box.closest('figure').classList.add('tall')
      box.replaceChildren(zoom)
      if (path === 'TikZ/01.pdf')
        box.insertAdjacentHTML('afterend', '<figcaption>依归档坐标重绘</figcaption>')
    }
  }
  function paintSelection() {
    if (!liveSheet) return
    const r = liveSheet.r,
      value = r.answers[r.index]
    for (const b of document.querySelectorAll('.source-letter'))
      b.setAttribute('aria-pressed', String(value.includes(b.textContent)))
    for (const b of document.querySelectorAll('.reader-pick button'))
      b.setAttribute('aria-pressed', String(value.includes(b.textContent)))
  }
  function setupOptions(area) {
    const letters = area.querySelectorAll('.source-option > b')
    if (!liveSheet || letters.length !== 4) return
    for (const letter of letters) {
      const button = document.createElement('button')
      button.type = 'button'
      button.className = 'source-letter'
      button.textContent = letter.textContent
      button.setAttribute('aria-label', '选择 ' + button.textContent)
      letter.replaceWith(button)
    }
    paintSelection()
  }
  function interact(area, item) {
    area.onclick = (e) => {
      const retry = e.target.closest('.source-failed button')
      if (retry && area.id === 'readerPhoto') {
        closePop()
        setupPaperReader(item)
        return
      }
      const pick = e.target.closest('.source-letter')
      if (pick && liveSheet) handlers.sheetPick(pick.textContent)
      const detail = e.target.closest('.source-detail')
      if (detail) openReader(item, detail.closest('figure'))
    }
  }
  function mount(active, item, book, host) {
    const state = { key: item.key, urls: new Set(), stop: new AbortController() }
    const signal = state.stop.signal
    active.remote = state
    host.innerHTML = `<div class="chem-read physics-read">
     <div class="reader-tools">
     <button type="button" class="text" id="growPhoto" disabled>${icon('expand', 16)}全屏读题</button>
     <small>点图可放大</small>
     <button type="button" class="text muted" id="cutPhoto">收起原题</button></div>
     <div id="examImages" tabindex="0" aria-label="物理原题与图表" aria-busy="true"><div class="loading-source" role="status">正在校验原题版本…</div></div>
     <small>高考物理真题档案 · 公开整理版　${examLink(fixedSource(item), '查看含解析的来源', '归档源码', '')}</small>
   </div>`
    const area = (state.area = $('examImages'))
    $('cutPhoto').onclick = () => {
      close(active)
      setupPaperReader(item)
    }
    $('growPhoto').onclick = () => openReader(item)
    interact(area, item)
    const problem = (box, whole) => {
      box.innerHTML = `<div class="source-failed" role="alert">${whole ? '原题暂时无法读取或版本校验未通过。' : '这幅图暂时无法读取。'}<button type="button" class="text">重试</button>${examLink(book.url, '打开学生卷', '核对原题', 'text')}</div>`
      box.querySelector('button').onclick = () => setupPaperReader(item)
    }
    async function load() {
      try {
        const url = address(item)
        const text = await paper(active, item, url, signal)
        if (signal.aborted) return
        const { html, files } = physicsText.typeset(text, item)
        if (!files.length) host.querySelector('.reader-tools small').remove()
        area.innerHTML = `<article class="source-paper">${html}</article>`
        setupOptions(area)
        islandMath.typeset(area)
        $('growPhoto').disabled = false
        let i = 0
        async function next() {
          while (i < files.length && !signal.aborted) {
            const n = i++
            try {
              await figure(active, url, files[n], state, n)
            } catch {
              if (!signal.aborted) problem(area.querySelector(`[data-plate="${n}"]`), false)
            }
            if (!signal.aborted && $('modal').open && $('readerPhoto')?.querySelector('.source-paper'))
              refreshReader()
          }
        }
        await Promise.all([next(), next()])
      } catch {
        if (!signal.aborted) problem(area, true)
      } finally {
        if (!signal.aborted) area.setAttribute('aria-busy', 'false')
      }
    }
    load()
  }
  return { mount, close, reset, interact, paintSelection }
})()
;
// source-reader.js
'use strict'
// No remote document is loaded on page entry. Local PDFs stay in the current
// document, and only the student's answers are added to the backup.
function closePaperReader(view = liveSheet) {
  physicsReader.close(view)
  if (view?.pdf) URL.revokeObjectURL(view.pdf.url)
}
function setupPaperReader(item) {
  const active = liveSheet || readingOriginal,
    host = $('sheetSource')
  const book = studentBooklet(item),
    chem = chemistrySource(item)
  const credit = chem ? '高考化学真题考点分布 · 波波老师、让潘叔先来' : '高考物理真题档案 · 学生版'
  const locate = `<div class="sheet-locate"><small>题意索引</small><p>${esc(item.task)}</p></div>`
  physicsReader.reset(active)
  const local = active.pdf
  const attach = `<input type="file" hidden id="localPaper" accept="application/pdf,.pdf">`
  function prepare() {
    const input = $('localPaper')
    if (!input) return
    $('loadPaper').onclick = () => input.click()
    input.onchange = async () => {
      const file = input.files[0]
      if (!file) return
      try {
        if (
          !file.name.toLowerCase().endsWith('.pdf') ||
          !file.size ||
          file.size > 90 * 1024 * 1024 ||
          (await file.slice(0, 5).text()) !== '%PDF-'
        )
          throw Error()
        if (
          (liveSheet || readingOriginal) !== active ||
          host !== $('sheetSource') ||
          $('localPaper') !== input
        )
          return
        closePaperReader(active)
        active.pdf = {
          url: URL.createObjectURL(new Blob([file], { type: 'application/pdf' })),
          paper: item.p.id,
          name: file.name,
        }
        setupPaperReader(item)
      } catch {
        toast('请选择可读取的 PDF，文件大小不超过 90 MB。')
      }
    }
  }
  function mountChem() {
    host.innerHTML = `<div class="chem-read">
    <div class="reader-tools">
    ${chem.hasCrop && !chem.bounds ? `<button type="button" class="text" id="readWhole">${icon('layers', 16)}${active.whole ? '只看本题' : '查看整页'}</button>` : ''}
    <button type="button" class="text" id="growPhoto">${icon('expand', 16)}全屏读题</button>
    <button type="button" class="text muted" id="cutPhoto">收起题图</button></div>
    <div id="examImages" tabindex="0" aria-label="题面与必要材料"></div>
    <small>${esc(credit)}　${examLink(chem.full, chem.bounds ? '在外站查看含解析的原页' : '在新页打开', '原卷题面', '')}${followingPages(chem)}</small>
    </div>`
    $('growPhoto').onclick = () => openReader(item)
    $('cutPhoto').onclick = () => {
      active.photos = false
      setupPaperReader(item)
    }
    if ($('readWhole'))
      $('readWhole').onclick = () => {
        active.whole = !active.whole
        mountChem()
      }
    const image = (src, caption, fallback = chem.full, bounds = null) => {
      const box = document.createElement('div')
      let retried = false
      $('examImages').append(box)
      // Retry only the failed picture, never the other half of a shared stem
      // or a page the student has already closed. Keep the answer sheet intact.
      const mirror = () => {
        if (box.isConnected && $('modal').open && $('modal').classList.contains('big-picture'))
          refreshReader()
      }
      const request = () => {
        if (!box.isConnected) return
        box.className = 'loading-source'
        box.textContent = '正在读取' + caption + '…'
        mirror()
        // WebKit can replay an error without making a second request when
        // assigning the same URL to the image that failed.
        const img = new Image()
        img.referrerPolicy = 'no-referrer'
        img.alt = caption + '，' + examLabel(item)
        img.onload = () => show(img)
        img.onerror = failed
        img.src = src
      }
      const show = (img) => {
        if (!box.isConnected) return
        box.className = 'photo-loaded'
        if (bounds) {
          if (bounds[0] !== img.naturalWidth || bounds[1] !== img.naturalHeight) {
            box.className = 'photo-error'
            box.textContent = '原图版式有变化，暂不展示，避免提前露出答案。'
            return mirror()
          }
          const frame = document.createElement('div')
          frame.className = 'only-stem'
          frame.style.aspectRatio = bounds[0] + ' / ' + bounds[2]
          frame.append(img)
          box.replaceChildren(frame)
        } else box.replaceChildren(img)
        mirror()
      }
      const failed = () => {
        if (!box.isConnected) return
        if (!retried && navigator.onLine) {
          retried = true
          setTimeout(request, 900)
          return
        }
        box.className = 'photo-error'
        box.innerHTML = `<span role="status">${esc(caption)}暂时打不开。</span>
          <div class="actions"><button type="button" class="btn mini photo-retry">${icon('repeat', 16)}重试</button>
            ${examLink(fallback, bounds ? '含解析的原页' : '原卷页', '原题上下文', '')}</div>`
        box.querySelector('.photo-retry').onclick = request
        mirror()
      }
      request()
    }
    if (chem.lead) {
      const material = document.createElement('p')
      material.className = 'reader-context'
      const text = /^(?:据图练习|题图说明)　/.test(chem.lead) ? chem.lead : '共用材料　' + chem.lead
      // Keep missing statements separate from the explanations. In the
      // enlarged reader these lines must travel with the original image.
      material.textContent = text.replace(/　(?=[ABCD]　|[①②③□] )/gu, '\n')
      $('examImages').append(material)
    }
    if (chem.context) image(chem.context, '共用材料', chem.context, chem.contextBounds)
    const pageMode = (active.whole && !chem.bounds) || !chem.hasCrop
    image(
      pageMode ? chem.full : chem.url,
      pageMode ? '第 ' + chem.page + ' 页' : '题图',
      chem.full,
      chem.bounds
    )
    if (pageMode) chem.next.forEach((url, i) => image(url, '第 ' + (chem.page + i + 1) + ' 页', url))
  }
  if (chem && active.photos) return mountChem()
  if (book && local?.paper === item.p.id) {
    const fileView = $('localViewer')
    if (fileView && fileView.dataset.page === String(book.page)) {
      $('localNumber').textContent = book.label
      return
    }
    host.innerHTML = `<div class="reader-tools"><small>本机文件　${esc(local.name)}</small><button type="button" class="text" id="unloadPaper">关闭文件</button></div>
    <iframe class="sheet-pdf" id="localViewer" data-page="${book.page}" referrerpolicy="no-referrer" title="本机选择的学生卷第 ${book.location} 页" src="${esc(local.url)}#page=${book.page}&view=FitH&navpanes=0&pagemode=none&toolbar=0"></iframe>
    <small>请确认是同一版本，当前作答第 <b id="localNumber">${esc(book.label)}</b> 题。若浏览器无法显示，请在其他阅读器中打开。</small>`
    $('unloadPaper').onclick = () => {
      closePaperReader(active)
      active.pdf = null
      setupPaperReader(item)
    }
    return
  }
  if (book && active.online) return physicsReader.mount(active, item, book, host)
  const hint = chem
    ? chem.bounds
      ? '点击后从外站读取题图，先遮住下方解析。'
      : '点击后从外站读取题图，可随时收起。'
    : book
      ? '从公开归档联网读取题干、选项与原配图。图中细节可以单独放大。'
      : '在来源页核对题目与配图。'
  const open = chem
    ? `<button class="btn primary" type="button" id="readHere">${icon('eye', 17)}在这里看原题</button>`
    : book
      ? `<button class="btn primary" type="button" id="readHere">${icon('eye', 17)}在这里看原题</button>
    ${navigator.pdfViewerEnabled !== false ? `<button type="button" class="btn" id="loadPaper">${icon('sheet', 16)}读本机 PDF</button>${attach}` : ''}`
      : examLink(fixedSource(item), '打开原题', '原题定位', '')
  host.innerHTML = `<div class="sheet-source-card">${pixelArt('book', 42)}<div>
  <h3>对照${chem ? '题图' : '学生卷'}作答</h3><p>${esc(hint)}</p>
  <div class="actions">${open}</div>
  <small>${esc(credit)}${chem || !book || navigator.pdfViewerEnabled === false ? '' : '　·　本机文件不会上传'}</small></div></div>${liveSheet ? locate : ''}`
  if (chem)
    $('readHere').onclick = () => {
      active.photos = true
      mountChem()
    }
  else if (book) {
    $('readHere').onclick = () => {
      active.online = true
      physicsReader.mount(active, item, book, host)
    }
    prepare()
  }
}
function refreshReader() {
  const area = $('readerPhoto')
  if (!area || !$('examImages')) return
  area.replaceChildren(
    ...Array.from($('examImages').children, (source) => {
      const copy = source.cloneNode(true)
      const retry = copy.querySelector('.photo-retry')
      if (retry) retry.onclick = () => source.querySelector('.photo-retry')?.click()
      return copy
    })
  )
}
function openReader(item, detail = null) {
  const r = liveSheet?.r
  pop(
    examLabel(item),
    `<div id="readerPhoto" role="region" aria-label="原卷题图，放大后可滑动" tabindex="0"></div>
 <div class="reader-bottom"><button type="button" class="text" id="readerLarger" aria-pressed="false">${icon('expand', 16)}放大</button>
 <span>${choiceFormat(item)}</span><div class="reader-pick" ${r ? '' : 'hidden'}>${sheetChoices.map((k) => `<button type="button">${k}</button>`).join('')}</div>
 <button type="button" class="btn primary" data-act="close">返回</button></div>`
  )
  const dialog = $('modal')
  dialog.classList.add('big-picture')
  dialog.addEventListener(
    'close',
    () => {
      if (!dialog.open && dialog.classList.contains('big-picture')) dialog.replaceChildren()
    },
    { once: true }
  )
  if (detail) {
    const copy = detail.cloneNode(true)
    const trigger = copy.querySelector('button')
    trigger.replaceWith(trigger.querySelector('img'))
    $('readerPhoto').replaceChildren(copy)
    $('readerPhoto').classList.add('isolated')
    $('modal').classList.add('typeset-view')
    const all = document.createElement('button')
    all.type = 'button'
    all.className = 'text show-paper'
    all.textContent = '全题'
    all.onclick = () => openReader(item)
    $('readerLarger').after(all)
  } else {
    refreshReader()
    if (item.p.sub === 'P') {
      $('modal').classList.add('typeset-view')
      physicsReader.interact($('readerPhoto'), item)
      islandMath.fit()
    }
  }
  const paint = () => {
    for (const b of document.querySelectorAll('.reader-pick button'))
      b.setAttribute('aria-pressed', String(r.answers[r.index].includes(b.textContent)))
  }
  if (r)
    for (const b of document.querySelectorAll('.reader-pick button'))
      b.onclick = () => {
        handlers.sheetPick(b.textContent)
        paint()
      }
  if (r) paint()
  $('readerLarger').onclick = (e) => {
    const area = $('readerPhoto'),
      p = (area.scrollTop + area.clientHeight / 2) / Math.max(1, area.scrollHeight)
    const big = area.classList.toggle('read-large')
    e.currentTarget.innerHTML = icon('expand', 16) + (big ? '缩小' : '放大')
    e.currentTarget.setAttribute('aria-pressed', String(big))
    area.scrollLeft = big
      ? detail
        ? (area.scrollWidth - area.clientWidth) / 2
        : item.p.sub === 'P'
          ? 0
          : Math.round(0.068 * area.scrollWidth)
      : 0
    area.scrollTop = p * area.scrollHeight - area.clientHeight / 2
  }
}
;
// paper-study.js
'use strict'
// 一题一页。只让学生判断能否独立起笔，不给主观题估算分数。
let readingOriginal = null
function leaveReading() {
  if (readingOriginal) closePaperReader(readingOriginal)
  readingOriginal = null
}
function validReading(work) {
  return Object.entries(work || {}).every(
    ([key, r]) =>
      Object.hasOwn(pastItems, key) &&
      r &&
      Number.isSafeInteger(r.day) &&
      (r.walk === undefined || (Number.isInteger(r.walk) && r.walk >= 0 && r.walk <= 30)) &&
      (r.touched === undefined || (Number.isSafeInteger(r.touched) && r.touched >= 0)) &&
      (r.from === undefined ||
        (r.from &&
          typeof r.from.id === 'string' &&
          [0, 1].includes(r.from.spot) &&
          !!examLinks[r.from.id]?.[key])) &&
      typeof r.draft === 'string' &&
      r.draft.length <= 720 &&
      typeof r.prior === 'string' &&
      r.prior.length <= 720
  )
}
const itemAct = (it) => 'go:item/' + it.p.sub + '/' + encodeURIComponent(it.key)
function itemPath(p) {
  return 'exams/' + p.sub + '/paper/' + encodeURIComponent(p.id)
}
function itemGroup(p) {
  return p.extra ? fieldExamples.filter((it) => it.p.id === p.id) : p.items
}
function studyCompanion(item) {
  for (const id of item.ids) {
    const pair = comparisons[id]
    if (!pair) continue
    const i = pair.tasks.findIndex((t) => t.item === item)
    if (i !== -1) return { pair, i }
  }
}
function companionArt(item) {
  const match = studyCompanion(item)
  if (!match) return ''
  const { pair, i } = match
  return `<figure class="associate-art">${pairedFigure(pair, i)}<figcaption>对读示意 · 条件按教学需要简化，数值请看原卷</figcaption></figure>`
}
function nextExercise(item) {
  const id = item.ids[0]
  const items = topicStats[id].items.filter((it) => it.p.id !== item.p.id)
  return examMatches(id, { items, limit: 1 })[0]
}
// The exercise is pinned to the paper being read, even if a newer paper
// or a different level would normally come first in the chapter.
function originalChallenge(item) {
  const from = flowOrigin()
  if (from?.stage === 7 && from.paper === item.key) return ''
  const id = item.ids.find((id) => examLinks[id]?.[item.key])
  if (!id) return ''
  const s = bySkill[id]
  const task = examLinks[id][item.key]
  const rows = [0, 1].map((j) => tripTask(s, 7, j, item.key))
  const draft = rows.findIndex(flowHasDraft)
  const done = rows.every((row) => row?.solo && !row.weak)
  const spot = draft >= 0 ? draft : !done && rows[0]?.solo && !rows[0].weak ? 1 : 0
  const label = draft >= 0 ? '继续作答' : done ? '回看两问' : spot ? '练变式' : '做两问'
  return btn(
    `<span><small>本题改编 · 与原卷分开记录</small><b>${esc(task.goal)}</b></span><strong>${label}${icon('right', 15)}</strong>`,
    'go:' + tripRoute(s, 7, spot, item.key),
    'pair-door paper-practice'
  )
}
function draftTime(work) {
  return work.touched ?? work.day * 86400000
}
function resumePaperDraft(item) {
  if (history.state?.learning) return
  const work = db.examWork[item.key]
  if (!work?.draft?.trim() || !work.from) return
  const { id, spot } = work.from
  const from = flowTask(id, 7, spot, item.key)
  if (from && tripTask(bySkill[id], 7, spot, item.key)) {
    history.replaceState({ ...history.state, learning: from }, '', location.href)
  }
}
function workLink(item, here) {
  const label = here ? '回到第一步' : db.examWork[item.key]?.draft ? '继续研读' : '研读'
  return btn(icon('note', 15) + label, itemAct(item), 'text')
}
function unfinishedOriginals(sub = ss()) {
  return Object.entries(db.examWork)
    .filter(([k, val]) => (val.draft?.trim() || val.walk !== undefined) && k[0] === sub && pastItems[k])
    .sort((a, b) => draftTime(b[1]) - draftTime(a[1]))
    .map(([key]) => pastItems[key])
}
function itemSummary(item) {
  const { points, split, weight } = item
  return [
    item.p.extra ? '补充材料' : weight < 1 ? '选考' : '',
    points == null
      ? '题分未标注'
      : (split ? '约 ' + Number(points.toFixed(2)) : points) + ' 分' + (split ? '（均摊）' : ''),
    difficulty[item.level],
    choiceFormat(item),
  ]
    .filter(Boolean)
    .join('　·　')
}
function drawItemPage(item) {
  const { p, ids, key, method, task } = item,
    base = bySkill[ids[0]]
  const col = itemGroup(p),
    pos = col.indexOf(item)
  const previous = col[pos - 1],
    next = col[pos + 1],
    follow = nextExercise(item),
    extend = follow?.item
  const companion = studyCompanion(item)
  const state = db.examWork[key] || { day: today(), draft: '', prior: '' }
  const art = paperDiagram(item)
  const unscored = !!sourceChoice(item) && !answerLetters(item)
  const sideLink = (v, label, go) =>
    v ? btn((go ? '' : icon('back', 15)) + label + (go ? icon('arrow', 15) : ''), itemAct(v), 'text') : ''
  readingOriginal = { key, item }
  document.title = subjects[p.sub] + ' ' + plainMath(examLabel(item)) + ' · 理化岛'
  $('app').innerHTML = `
  <div class="lessontrail">
   ${btn(icon('back', 15) + (p.extra ? '补充材料' : '整卷目录'), 'go:' + itemPath(p), 'text muted')}
   <div class="actions">${sideLink(previous, '上一题', false)}<small>${pos + 1} / ${col.length}</small>${sideLink(next, '下一题', true)}</div></div>
  ${title(examLabel(item), itemSummary(item), `<div class="actions">${journalButton(key)}${originalDoor(item)}</div>`)}
  <div class="read-original">
   <section class="surface sheet-task">
   <div class="kit-stem-head"><small>题意摘要</small>${questionKitButton()}</div>
   <h2>${esc(task)}</h2>${examPreview(item, art)}
   ${unscored ? `<p class="sheet-hint">本题仅供研读。${p.extra ? '补充材料不计入考频。' : '题面或参考答案有疑问，核对时请查看下方说明。'}</p>` : ''}
   <div class="sheet-from">${examSource(item)}</div><div id="sheetSource"></div>
   </section>
   <div class="paper-thinking">
    <article class="surface">
     <h2>${pixelArt('pencil', 30)}写出第一步</h2>
     <label for="firstMove">${p.sub === 'P' ? '选哪个对象和过程？用题干里的条件列出关键关系。' : '找出设问和限制条件，写出反应、守恒关系或判断依据。'}</label>
     <textarea id="firstMove" rows="4" maxlength="720" placeholder="可以只写关键式，也可以先在纸上做。">${esc(state.draft)}</textarea>
     <div class="work-control"><small id="moveCount" role="status"></small>
      <button type="button" class="text" id="seePrompt" aria-expanded="false" aria-controls="moveHint">${icon('bulb', 15)}看切入提示</button></div>
     <div id="moveHint" hidden><small>从这一步想起</small>
       <p id="paperCue">${esc(paperCues[key])}</p>
     <details id="methodCue"><summary>再看一条模型提示 ${icon('down', 15)}</summary><small>${esc(base.name)} · 同类问题的常用思路</small>
       <p>${esc(modelCoaches[base.id].first)}</p>
       <p class="cue-limit">${esc(modelCoaches[base.id].boundary || base.lead)}</p></details></div>
     <div class="actions" id="moveCheck">
     ${paperShelf.includes(key) ? '<button type="button" id="startWalk" class="btn primary">' + walkLabel() + icon('right', 16) + '</button>' : ''}
     <button type="button" id="openMethod" class="btn">对照速解${icon('eye', 16)}</button>
     ${state.prior ? '<button type="button" class="text" id="pastMove">看上次作答</button>' : ''}</div>
     <div id="itemNoteSlot">${journalText(key)}</div>
    </article>
    <article class="surface reasoning" id="methodCard" tabindex="-1" hidden>
     <h2>${pixelArt('idea', 29)}对照解题思路</h2>
     <button type="button" id="finishWalk" class="btn primary" hidden>展开完整速解${icon('eye', 16)}</button>
     <div id="fullReasoning">
     <p class="reason-method">${esc(method)}</p>
     ${art ? '' : companionArt(item)}
     ${sourceCredit(item)}
     <div class="reason-points">${ids
       .map((id, i) => {
         const s = bySkill[id]
         return `<details ${i ? '' : 'open'}><summary>${esc(s.name)}${icon('down', 16)}</summary><p>${esc(s.rule)}</p><p><b>检查条件</b>　${esc(s.trap)}</p>
       <div class="actions">${btn('图解原理' + icon('right', 15), 'go:lesson/' + id, 'text')}${btn('练同类题' + icon('right', 15), 'learn:' + id, 'text')}</div></details>`
       })
       .join('')}</div>
     </div><div class="move-assess"><p>能独立写出第一步吗？</p>${selfRate('exam', key, db.examStudy[key])}
     <small id="moveReview"></small></div>
     <div class="actions">
     ${btn(icon('book', 15) + '回看原理', 'go:lesson/' + base.id, 'text', 'id="walkLesson" hidden')}
     <button type="button" id="noteMove" class="text">${icon('pen', 15)}整理成笔记</button>
     <button type="button" id="writeAgain" class="text muted">${icon('repeat', 15)}合上再写</button></div>
    </article>
   </div>
  </div>
  ${originalChallenge(item)}
  <section class="paper-outlets" hidden>
   ${companion ? pairDoor(companion.pair.s) : ''}
   ${extend ? btn(`<span><small>换一份卷，试试同一考点</small><b>${esc(examLabel(extend))}</b>${esc(extend.task)}<small>${esc(follow.reason)}</small></span>${icon('arrow')}`, itemAct(extend), 'pair-door next-original') : ''}
  </section>
  <div class="rowhead read-next">${sideLink(previous, '上一题', false)}${btn('同考点真题', 'go:exams/' + p.sub + '/' + base.id, 'text')}${sideLink(next, '下一题', true)}</div>`
  setupPaperReader(item)
  const field = $('firstMove'),
    check = $('methodCard'),
    extra = document.querySelector('.paper-outlets')
  const update = () => {
    $('moveCount').textContent =
      field.value.length + ' / 720' + (state.draft && storageOK ? '　已存本机' : '')
  }
  function walkLabel() {
    return state.walk === undefined ? '分步核对' : state.walk ? '继续第 ' + state.walk + ' 步' : '继续读图'
  }
  function saveWalk(i) {
    if (i === undefined && state.walk === undefined) return
    if (i === undefined) delete state.walk
    else state.walk = i
    state.day = today()
    state.touched = Date.now()
    if (!state.draft && !state.prior && state.walk === undefined) delete db.examWork[key]
    else db.examWork[key] = state
    save()
  }
  readingOriginal.changePart = (i) => {
    if ($('fullReasoning').hidden) saveWalk(i)
  }
  function writeDraft() {
    if (state.walk !== undefined) {
      delete state.walk
      if ($('startWalk')) $('startWalk').innerHTML = walkLabel() + icon('right', 16)
    }
    state.day = today()
    state.draft = field.value
    state.touched = Date.now()
    const from = flowOrigin()
    if (state.draft.trim() && from?.stage === 7 && from.paper === key)
      state.from = { id: from.id, spot: from.spot }
    else delete state.from
    if (!state.prior && !state.draft) delete db.examWork[key]
    else db.examWork[key] = state
    save()
    update()
  }
  update()
  field.oninput = writeDraft
  $('seePrompt').onclick = (e) => {
    const hint = $('moveHint')
    hint.hidden = !hint.hidden
    if (hint.hidden) $('methodCue').open = false
    else flowHelp()
    e.currentTarget.setAttribute('aria-expanded', String(!hint.hidden))
    e.currentTarget.innerHTML = icon('bulb', 15) + (hint.hidden ? '看切入提示' : '收起提示')
  }
  if ($('startWalk')) $('startWalk').onclick = () => compareAnswer(true)
  $('openMethod').onclick = () => compareAnswer(false)
  $('finishWalk').onclick = () => {
    saveWalk()
    $('finishWalk').hidden = $('walkLesson').hidden = true
    $('fullReasoning').hidden = false
    extra.hidden = false
    check.querySelector('.move-assess').hidden = false
    $('fullReasoning').querySelector('.reason-method').setAttribute('tabindex', '-1')
    $('fullReasoning').querySelector('.reason-method').focus({ preventScroll: true })
    $('fullReasoning').scrollIntoView({ block: 'nearest' })
  }
  function compareAnswer(guided) {
    flowHelp()
    if (guided && state.walk !== undefined && !field.value) field.value = state.prior
    if (field.value.trim()) {
      state.prior = field.value
      state.draft = ''
      delete state.from
      state.day = today()
      db.examWork[key] = state
      if (!guided) save()
    }
    saveWalk(guided ? (state.walk ?? 1) : undefined)
    showMethod(guided)
  }
  // Returning from a lesson may redisplay an already opened solution.
  // Never resubmit it or overwrite a more recent draft from another tab.
  readingOriginal.reopen = () => {
    if (state.draft || flowOrigin()) return
    field.value = state.prior
    showMethod(state.walk !== undefined)
    if (field.value) $('moveCount').textContent = '上次作答'
  }
  function showMethod(guided = false) {
    $('moveHint').hidden = true
    $('finishWalk').hidden = !guided
    $('walkLesson').hidden = !guided || !!flowOrigin()
    $('fullReasoning').hidden = guided
    check.querySelector('.move-assess').hidden = guided
    $('moveCount').textContent = field.value.trim() ? '本次作答' : '纸上或口头作答'
    $('moveCheck').hidden = true
    $('seePrompt').hidden = true
    field.readOnly = true
    field.hidden = !field.value
    if (paperShelf.includes(key) && !check.querySelector('.worked-figure, .paper-wait'))
      $('finishWalk').insertAdjacentHTML('beforebegin', examWalk(item, true, guided ? state.walk : undefined))
    extra.hidden = guided
    check.hidden = false
    check.focus({ preventScroll: true })
    check.scrollIntoView({ block: 'nearest' })
    updateMoveReview(key)
  }
  $('noteMove').onclick = () =>
    editJournal(
      key,
      field.value.trim() && field.value.trim() !== db.journal[key]?.text ? field.value.trim() : ''
    )
  $('writeAgain').onclick = () => {
    field.value = ''
    check.querySelector('.worked-figure, .paper-wait')?.remove()
    if ($('startWalk')) $('startWalk').innerHTML = '分步核对' + icon('right', 16)
    $('methodCue').open = false
    $('moveHint').hidden = check.hidden = extra.hidden = true
    $('moveCheck').hidden = $('seePrompt').hidden = field.readOnly = field.hidden = false
    $('seePrompt').innerHTML = icon('bulb', 15) + '看切入提示'
    $('seePrompt').setAttribute('aria-expanded', 'false')
    writeDraft()
    if (state.prior && !$('pastMove')) {
      const b = document.createElement('button')
      b.id = 'pastMove'
      b.className = 'text'
      b.textContent = '看上次作答'
      $('moveCheck').append(b)
    }
    past()
    field.focus()
  }
  function past() {
    if ($('pastMove'))
      $('pastMove').onclick = () => {
        flowHelp()
        pop('上次写下的第一步', `<p class="last-write">${esc(state.prior)}</p>`)
      }
  }
  past()
}
function updateMoveReview(key) {
  const due = recallDate('exam', key)
  if (route === 'item' && $('moveReview'))
    $('moveReview').textContent = Number.isFinite(due)
      ? due <= today()
        ? '已加入今天的真题回忆。'
        : '下次回忆在 ' + dayStamp(due) + '。'
      : '自评只安排回忆，不计入实战成绩。'
}
pages.item = (sub, key = '') => {
  let item
  try {
    item = pastItems[decodeURIComponent(key)]
  } catch {}
  if (!item?.p || item.p.sub !== ss()) {
    $('app').innerHTML = blank(
      '未找到这道题',
      '请回到题库查找年份、地区和题号。',
      '返回题库',
      'go:exams/' + ss()
    )
    return
  }
  resumePaperDraft(item)
  drawItemPage(item)
}
;
// archive.js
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
    ? `<details class="surface sheet-drafts study-drafts"><summary>继续研读 · ${drafts.length}${icon('down', 15)}</summary>${drafts.map((it) => btn(`<div><b>${esc(examLabel(it))}</b><small>${esc(it.task)}</small></div>${icon('right', 15)}`, itemAct(it), 'reportrow')).join('')}</details>`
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
;
// recall.js
'use strict'
// A statement of confidence is evidence about recall only. It never awards a scored exercise.
const recallItems = () => Object.values(pastItems)
function validRecall(memory) {
  if (memory === undefined) return true
  return (
    !!memory &&
    typeof memory === 'object' &&
    !Array.isArray(memory) &&
    Object.entries(memory).every(
      ([key, v]) =>
        (Object.hasOwn(notes, key) || Object.hasOwn(pastItems, key)) &&
        v &&
        Number.isSafeInteger(v.day) &&
        Number.isSafeInteger(v.due) &&
        Number.isInteger(v.level) &&
        v.level >= 0 &&
        v.level <= 5
    )
  )
}
function recallPool(kind) {
  return kind === 'exam'
    ? recallItems().filter((it) => it.p.sub === ss())
    : subSkills().filter((s) => notes[s.id])
}
function recallMarks(kind) {
  return kind === 'exam' ? db.examStudy : db.seen
}
function recallDate(kind, key) {
  const saved = db.memory[key]
  if (saved) return saved.due
  return recallMarks(kind)[key] === 1 ? today() : Infinity
}
function saveRecall(kind, key, value) {
  const marks = recallMarks(kind),
    was = db.memory[key],
    day = today()
  db.memory[key] = { day, ...nextReview(was, value !== 1, day, true) }
  logStudy('recall', value !== 1)
  marks[key] = value
  save()
}
// Read only saved dates rather than scanning every paper on each render.
function recallSchedule() {
  const group = new Map(),
    day = today()
  const entries = new Set([...Object.keys(db.memory), ...Object.keys(db.seen), ...Object.keys(db.examStudy)])
  for (const key of entries) {
    if (key[0] !== ss()) continue
    const kind = Object.hasOwn(pastItems, key) ? 'exam' : 'lesson'
    const item = kind === 'exam' ? pastItems[key] : notes[key] && bySkill[key]
    if (!item) continue
    const due = recallDate(kind, key)
    if (!Number.isFinite(due)) continue
    const d = Math.max(0, due - day)
    if (!group.has(d)) group.set(d, { lesson: [], exam: [] })
    group.get(d)[kind].push(item)
  }
  return group
}
function recallCount(kind) {
  return recallSchedule().get(0)?.[kind].length || 0
}
function selectRecall(kind, scope = 'normal') {
  const exam = kind === 'exam',
    marked = recallMarks(kind)
  const key = (it) => it.key || it.id
  const when = (it) => recallDate(kind, key(it))
  let source
  if (scope === 'due') source = recallSchedule().get(0)?.[kind] || []
  else if (route === 'exams' && exam) source = examView.mode === 'extra' ? selectedExtras() : selectedItems()
  else {
    const topics = scopeTopics()
    source = exam
      ? recallPool(kind).filter((it) => visibleExam(it, topics))
      : rangeSkills().filter((s) => notes[s.id])
  }
  const rank = (it) => {
    if (marked[key(it)] === 1) return 300
    if (when(it) <= today()) return 220 + Math.min(today() - when(it), 60)
    const s = exam ? bySkill[it.ids[0]] : it
    return (marked[key(it)] ? 0 : 90) + (db.probes[s.id]?.weak ? 24 : 0) + examScore(s) / 5
  }
  const pool = shuffle(source).sort((a, b) => rank(b) - rank(a))
  // Different problems before repeating a model of the same urgency.
  const used = new Set(),
    take = []
  for (const it of pool) {
    const id = exam ? it.ids[0] : it.id
    if (!used.has(id) || when(it) <= today()) {
      take.push(it)
      used.add(id)
      if (take.length === 5) return take
    }
  }
  return [...take, ...pool.filter((it) => !take.includes(it))].slice(0, 5)
}
let quickSet
handlers.sprint = (kind) => beginRecall(kind)
handlers.sprintDue = (kind) => beginRecall(kind, 'due')
function beginRecall(kind, scope = 'normal') {
  const list = selectRecall(kind, scope)
  if (!list.length) {
    pop(
      '本次范围内没有可用的回忆题',
      `<p>${scope === 'due' ? '本类回忆已清空，可以明天再来。' : '有些真题跨越了几个章节。可以先练当前阶段的模型辨认。'}</p>
   <div class="actions">${action('回忆原理', 'sprint:lesson')}${btn('返回', 'close', 'btn')}</div>`
    )
    return
  }
  quickSet = { kind, list, scope, i: 0, missed: [], time: 0, shown: false }
  showQuick()
}

function showQuick() {
  const { kind, list, i, missed, time } = quickSet,
    exam = kind === 'exam',
    item = list[i]
  if (!item) {
    const again = missed.length
      ? btn('再想这 ' + missed.length + ' 题', 'reviewMisses', 'btn')
      : btn('返回', 'close', 'btn')
    pop(
      '本组回忆完成',
      `<div class="quick-result"><h3>独立想出 ${list.length - missed.length} / ${list.length}　·　${elapsed(time)}</h3>
     <p>${missed.length ? '点开回看讲解，也可以先把没想起来的几题再练一次。' : '已经排好下次回忆。试着独立做一道同模型的题。'}</p>
     <div class="related">${missed.map((it) => btn(icon('book', 15) + esc(exam ? examLabel(it) : it.name), exam ? itemAct(it) : 'go:lesson/' + it.id, 'text')).join('')}</div>
     <div class="actions">${again}${action('再来一组', 'sprint:' + kind)}</div></div>`
    )
    return
  }
  const heading = exam ? '真题起手式' : '遮住原理自测'
  pop(
    `${heading}　${i + 1} / ${list.length}`,
    `<div class="quick">
   <div class="exambars"><small>${esc(exam ? examLabel(item) : item.ch.title)}</small><span class="timer" id="quickclock">0:00</span></div>
   <h3>${esc(exam ? item.task : notes[item.id].recall)}</h3>${exam ? paperDiagram(item) : ''}
   <label for="retrievalWrite">${exam ? '先列哪条关系？题干给了什么条件？' : '闭卷说出理由，或写下关键词。'}</label>
   <textarea id="retrievalWrite" maxlength="720" rows="2" placeholder="口头作答也可以"></textarea>
   <div class="actions">${action('核对思路', 'quickReveal', 'eye')}${exam ? examSource(item) : ''}</div></div>`
  )
  quickSet.start = Date.now()
  const timer = $('quickclock')
  const tick = setInterval(() => {
    if (!timer.isConnected || !$('modal').open || quickSet.shown) {
      clearInterval(tick)
      return
    }
    timer.textContent = elapsed(Math.max(0, Math.floor((Date.now() - quickSet.start) / 1000)))
  }, 400)
}
handlers.reviewMisses = () => {
  if (!quickSet?.missed.length) return
  quickSet = { ...quickSet, list: quickSet.missed, i: 0, missed: [], time: 0, shown: false }
  showQuick()
}
handlers.quickReveal = () => {
  if (!quickSet || quickSet.shown) return
  const { list, i, kind } = quickSet,
    it = list[i],
    exam = kind === 'exam',
    s = exam ? bySkill[it.ids[0]] : it
  const time = Math.max(0, Math.round((Date.now() - quickSet.start) / 1000))
  quickSet.time += time
  quickSet.shown = true
  $('quickclock').textContent = elapsed(time)
  const draft = $('retrievalWrite').value.trim()
  const box = document.querySelector('.quick')
  if (exam && paperShelf.includes(it.key)) {
    const preview = box.querySelector('.island-fig, .paper-wait')
    if (preview) preview.outerHTML = examWalk(it, false)
  }
  box.querySelector('label').remove()
  $('retrievalWrite').remove()
  box.querySelector(':scope > .actions').outerHTML = `
  ${draft ? `<div class="last-attempt"><strong>我的思路</strong><p>${esc(draft)}</p></div>` : ''}
  <div class="quick-evidence"><h4>${esc(s.name)}</h4>
  <p>${esc(exam ? it.method : notes[s.id].check)}</p></div>
  <details class="solution"><summary>展开图解与适用条件${icon('down', 15)}</summary>${teachingVisual(s)}<p>${esc(s.trap)}</p></details>
  <div class="actions">${btn('再想一遍', 'quickRate:1', 'btn')}${btn(icon('check') + '能独立说出', 'quickRate:2', 'btn primary')}</div>`
  box.querySelector('.quick-evidence').scrollIntoView({ block: 'nearest' })
}
handlers.quickRate = (value) => {
  if (!quickSet?.shown) return
  const { kind, list, i } = quickSet,
    it = list[i]
  saveRecall(kind, it.key || it.id, +value)
  if (+value === 1) quickSet.missed.push(it)
  quickSet.i++
  quickSet.shown = false
  if (route === 'review') pages.review()
  else if (route === 'exams') {
    if ($('retryCount'))
      $('retryCount').textContent = selectedItems().filter((it) => db.examStudy[it.key] === 1).length
    if (examView.mode === 'saved') examIndex()
    for (const el of document.querySelectorAll('[data-paper]'))
      if (el.dataset.paper === it.key)
        el.querySelector('.studyvote .actions').outerHTML = selfRate('exam', it.key, +value)
  }
  showQuick()
}
function recallPanel() {
  const todayDue = recallSchedule().get(0),
    topics = scopeTopics()
  return `<section class="recall-shortcuts">
   ${cardsHeader('快速回忆')}
   <div class="surface">
   ${[
     ['lesson', '遮住原理自测', 'book'],
     ['exam', '真题起手式', 'pencil'],
   ]
     .map(([k, name, sprite]) => {
       const count =
         todayDue?.[k].filter((it) => (k === 'exam' ? visibleExam(it, topics) : topics.has(it.id))).length ||
         0
       return btn(
         `${pixelArt(sprite, 30)}<span>${name}<small>${count ? count + ' 项到期' : '口述或写下第一步'}</small></span>${icon('right', 16)}`,
         'sprint:' + k,
         'retrieval-link'
       )
     })
     .join('')}
   <p>每组最多 5 题。只选当前范围，优先复习到期项。</p></div>
 </section>`
}
;
// journal.js
'use strict'
function validJournal(x, ids) {
  return (
    Object.entries(x.journal || {}).every(
      ([key, n]) =>
        (ids.has(key) ||
          Object.hasOwn(notes, key) ||
          !!labNotes(key) ||
          Object.hasOwn(pastItems, key) ||
          !!caseFiles[key] ||
          !!handbook[key]) &&
        n &&
        typeof n.text === 'string' &&
        n.text.length <= 720 &&
        Number.isSafeInteger(n.day)
    ) &&
    Object.entries(x.probes || {}).every(
      ([id, r]) =>
        Object.hasOwn(changes, id) &&
        r &&
        Number.isSafeInteger(r.day) &&
        Number.isSafeInteger(r.tries) &&
        r.tries >= 0 &&
        [r.weak, r.seen].every((n) => Number.isInteger(n) && n >= 0 && n < 64)
    )
  )
}
function journalButton(key) {
  const has = !!db.journal[key]
  return btn(
    icon('pen', 16) +
      (has ? '我的笔记' : questions[key] ? '记下思路' : labNotes(key) ? '写下结论' : '写笔记'),
    'jot:' + key,
    'text journal-button' + (has ? ' noted' : ''),
    'data-journal="' +
      esc(key) +
      '" aria-label="' +
      (has ? '我的笔记' : questions[key] ? '记下思路' : labNotes(key) ? '写下结论' : '写笔记') +
      '"'
  )
}
function journalText(key) {
  const note = db.journal[key]
  return note
    ? `<button type="button" data-act="jot:${esc(key)}" class="note-strip">${icon('note', 18)}<span>${esc(note.text)}</span>${icon('pen', 16)}</button>`
    : ''
}
function writeToJournal(key, value) {
  const text = value.trim()
  if (text) db.journal[key] = { text: text.slice(0, 720), day: today() }
  else delete db.journal[key]
  save()
  for (const b of document.querySelectorAll('[data-journal]'))
    if (b.dataset.journal === key) b.outerHTML = journalButton(key)
  if ($('labNoteSlot') && route === 'lab' && key === labMemoKey(args[1]))
    $('labNoteSlot').innerHTML = journalText(key)
  if ($('itemNoteSlot') && route === 'item' && readingOriginal?.key === key)
    $('itemNoteSlot').innerHTML = journalText(key)
  if ($('guideNote') && $('guideNote').dataset.key === key) $('guideNote').innerHTML = journalText(key)
  if ($('roomMemo') && route === 'quest' && args[0] === key) $('roomMemo').innerHTML = roomMemo(bySkill[key])
  if ($('noteSlot') && route === 'lesson' && args[0] === key) $('noteSlot').innerHTML = journalText(key)
}
function editJournal(key, extra = '') {
  const q = questions[key],
    lab = labNotes(key),
    paper = pastItems[key],
    combined = caseFiles[key],
    leaf = handbook[key],
    s = leaf?.s || q?.s || bySkill[key] || bySkill[paper?.ids[0]]
  if (!s && !lab && !combined) return
  const value = [db.journal[key]?.text || '', extra.trim()].filter(Boolean).join('\n')
  const clue = leaf
    ? leaf.task.prompt
    : combined
      ? combined.tasks[3].text
      : paper
        ? paper.task
        : lab
          ? lab[2]
          : q
            ? q.text
            : s.lead
  pop(
    leaf
      ? leaf.name + ' · 手册笔记'
      : combined
        ? combined.title + ' · 综合题笔记'
        : paper
          ? examLabel(paper) + ' · 真题笔记'
          : lab
            ? lab[1] + ' · 实验结论'
            : s.name + (q ? ' · 解题笔记' : ' · 课堂笔记'),
    `<div class="jot-dialog"><p>${esc(clue)}</p>
    <label for="jotField">${lab ? '用哪组观察或读数支持你的结论？' : q ? '哪条条件最容易忽略？' : '再遇到这种题，准备先做什么？'}</label>
    <textarea id="jotField" data-key="${esc(key)}" rows="5" maxlength="720" placeholder="${lab ? '控制……不变，我观察到……。据此判断……。还可能受……影响。' : q ? '下次先检查……' : '用自己的话写下判断依据或第一步……'}">${esc(value)}</textarea>
    <div class="actions"><small id="jotLimit"></small><div class="spacer"></div>${btn('取消', 'close', 'text muted')}
    <button type="button" id="saveJot" class="btn primary">保存笔记</button></div></div>`
  )
  const field = $('jotField'),
    button = $('saveJot')
  field.oninput = () => {
    $('jotLimit').textContent = field.value.length + ' / 720'
    const clear = !field.value.trim()
    button.disabled = field.value.length > 720 || (clear && !db.journal[key])
    button.textContent = clear && db.journal[key] ? '删除笔记' : '保存笔记'
  }
  field.oninput()
  button.onclick = () => {
    const clear = !field.value.trim()
    if (clear && button.textContent !== '确认删除') {
      button.textContent = '确认删除'
      return
    }
    writeToJournal(key, field.value)
    closePop()
    if (route === 'journal' || route === 'errors') render(false)
    toast(
      storageOK
        ? clear
          ? '已删除这条笔记。'
          : '笔记已保存在本机，可在错题本查看。'
        : '暂时无法保存，请导出进度。'
    )
  }
  field.onkeydown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault()
      button.click()
    }
  }
  field.focus()
  field.setSelectionRange(value.length, value.length)
}
handlers.jot = (key) => editJournal(key)
;
// lesson.js
'use strict'
// 对应实验与真正考查的方法，检索时可跨教材章节。
const labTopics = [
  'P02-1 P01-2',
  'P03-1 P33-1',
  'P03-3',
  'P04-1 P33-1',
  'P08-3',
  'P05-2',
  'P06-1',
  'P10-2',
  'P11-1',
  'P11-1 P11-3',
  'P11-3 P11-2',
  'P12-3 P33-2',
  'P14-2',
  'P15-2',
  'P17-1',
  'P17-2',
  'P19-1 P13-1',
  'P20-2',
  'P22-2 P22-1',
  'P23-2',
  'P24-1 P33-1',
  'C02-5',
  'C03-1 C01-4',
  'C05-1',
  'C08-1 C01-3 C21-1',
  'C04-2',
  'C06-3 C10-1 C25-3',
  'C06-2 C12-1',
  'C07-1 C14-1 C17-1',
  'C07-2 C18-2',
  'C12-3',
  'C12-1 C06-2',
  'C10-3 C10-4 C26-2',
  'C11-4 C11-3',
  'C11-2',
  'C15-5',
  'C07-2 C18-4 C16-3',
  'C18-2 C18-3',
  'C19-1 C07-3',
].map((s) => s.split(' '))
function labButtons(s) {
  const station = labFor(s)
  return (
    (station ? btn(icon('flask') + stations[station][1], 'go:lab/' + station, 'text') : '') +
    labTopics
      .map((list, i) =>
        list.includes(s.id)
          ? btn(
              icon(db.practicalDone[i] ? 'check' : 'lens', 17) + esc(experimentsList[i][1]),
              'go:lab/experiment/' + i,
              'text'
            )
          : ''
      )
      .join('')
  )
}
function teachingVisual(s) {
  if (s.custom) return ''
  const raw = fieldFigures[s.id] ? fieldLesson(s) : ''
  return raw && typeof pixelFigures !== 'undefined' ? pixelFigures.transform(raw) : raw
}
function hintLesson(s) {
  const lesson = notes[s.id]?.classroom
  if (!lesson) return ''
  const [name, explanation] = lesson.concepts[lesson.figureAfter - 1]
  return `<div class="hintlesson">
      <b>${esc(name)}</b><p>${esc(explanation)}</p>
      ${teachingVisual(s)}
      <p class="class-reminder">${esc(lesson.board[0])}</p>
    </div>`
}
// A reference opened during a question always leads back to that question.
// A new class can go straight from the demonstration to the four graded items.
function lessonPath(s) {
  const from = flowOrigin()
  if (from && from.kind !== 'lesson') return flowReturn(from)
  const run = currentRun()
  if (run?.mode === 'lesson' && run.keys.includes(s.qs[0].key)) return { act: 'resume', label: '继续练习' }
  const pending = flowResume(s)
  if (pending) return { act: 'go:' + flowTaskPath(pending), label: '继续上次' }
  if (complete(s) && tripNext(s) === 7) return { act: tripWhere(s, 7), label: '真题挑战' }
  const started = done(s)
  return {
    act: 'learn:' + s.id,
    label: started ? '继续练习' : '练习 ' + s.qs.length + ' 题',
    quick: !started && !from && !dayPlan(),
  }
}
function flashQuestion(s) {
  const alternatives = shuffle(
    [
      ...new Set([
        ...shuffle(s.ch.list),
        ...shuffle(mainS().filter((t) => t.ch.i === s.ch.i)),
        ...shuffle(mainS()),
      ]),
    ]
      .filter((t) => !t.custom && t !== s)
      .slice(0, 2)
      .concat(s)
  )
  return (
    '<p>看到下面的条件，优先调用哪一个模型或方法？</p><p class="formula">' +
    esc(s.lead) +
    '</p><div class="recalloptions">' +
    alternatives.map((t) => btn(esc(t.name), 'recognize:' + s.id + ':' + t.id, 'btn')).join('') +
    '</div><p role="status" class="matchresult"></p>'
  )
}
handlers.recognize = (id, pick, el) => {
  const ok = id === pick,
    target = el.parentElement.nextElementSibling
  target.textContent = ok
    ? '找到了。' + bySkill[id].rule
    : '再对比一下。选择“' + bySkill[pick].name + '”时的提示是“' + bySkill[pick].lead + '”'
  el.classList.add(ok ? 'matched' : 'mismatch')
  if (ok) for (const b of el.parentElement.children) b.disabled = true
}
function featuredQuestions(s) {
  const a = topicStats[s.id],
    all = [...a.items, ...fieldExamples.filter((it) => it.ids.includes(s.id))]
  if (!all.length) return '<p class="muted">当前样本未记录这一考点，可先做上方例题和闯关练习。</p>'
  const pick = examMatches(s, { items: all, limit: 1 })[0]
  const first = pick.item
  return (
    questionCard(first, s.id) +
    `<details class="lesson-reason"><summary>${icon('target', 15)} 为什么练这题</summary><p>${esc(pick.goal)}。${esc(pick.reason)}</p></details>` +
    (all.length > 1
      ? btn(
          '查看全部 ' + all.length + ' 道关联真题' + icon('right', 15),
          'go:exams/' + s.sub + '/' + s.id,
          'text'
        )
      : '')
  )
}
handlers.flipStudy = (id, el) => {
  const showRecall = !$('preview').hidden
  $('preview').hidden = showRecall
  $('recall').hidden = !showRecall
  $('recall').open = showRecall
  $('readerBack').hidden = showRecall
  $('recallBack').hidden = !showRecall
  $('lessonJournal').hidden = showRecall
  if (showRecall) $('recallBack').after(el)
  else document.querySelector('.class-topics').prepend(el)
  $('check').open = false
  el.innerHTML = icon(showRecall ? 'eye' : 'repeat', 16) + (showRecall ? '返回讲解' : '遮住讲解自测')
  el.setAttribute('aria-pressed', showRecall)
  document.title = (showRecall ? '自测' : plainMath(bySkill[id].name)) + ' · 理化岛'
  if (showRecall) {
    $('flash').innerHTML = flashQuestion(bySkill[id])
    $('recallWrite').value = db.scratch[id]?.recallWrite || ''
  }
  window.scrollTo(0, 0)
}
// A concept or example is a stable bookmark across font loads, rotations
// and tabs. Restoring a stale pixel offset would jump back to the old quiz.
function markClassPart(part, classAnswer = history.state?.classAnswer) {
  history.replaceState({ ...history.state, lessonPart: part, classAnswer }, '')
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
}
function showClassPart(target) {
  const group = target.closest('.class-after')
  if (group) group.open = true
  if (target.matches('details')) target.open = true
  if (target.id === 'trial' && !$('probeBody').childElementCount) mountProbe($('probeBody'), args[0])
  target.focus({ preventScroll: true })
  target.scrollIntoView({ block: 'start' })
}
handlers.readPart = (part, el) => {
  const target = $(part)
  if (!target) return
  if (target.matches('details') && target.open && target.contains(el)) {
    target.open = false
    return
  }
  if (['insight', 'worked', 'tryIt'].includes(part)) {
    markClassPart(part)
    if (part === 'tryIt' && ($('backToQuiz') || $('classReply')?.classList.contains('class-wrong')))
      resetClassQuiz()
  }
  showClassPart(target)
  if (part === 'worked' || part === 'tryIt') rememberClass(bySkill[args[0]], part)
}
handlers.keepExample = (id) => {
  const field = $('working')
  if (field.value.trim()) editJournal(id, field.value)
  else field.focus()
}
function readMore(s) {
  return `<section class="surface pagepiece bridge">
    <h2>${pixelArt('map', 25)}同章串联</h2>
    <div class="nearby">${s.ch.list
      .filter((t) => !t.custom)
      .map((t) => {
        const here = t === s
        return here
          ? `<span aria-current="step">${pixelArt('player', 22)}${esc(s.name)}</span>`
          : btn(icon(complete(t) ? 'check' : 'right', 17) + esc(t.name), 'go:lesson/' + t.id, 'text')
      })
      .join('')}</div>
    <div class="actions">${btn(icon('layers', 16) + '本章速记', 'memorize:' + s.code, 'text')}${btn(icon('pen', 16) + '章节测试', 'chapter:' + s.code, 'text')}</div>
    ${relatedCase(s)}
  </section>`
}
function recallCard(s, n, path) {
  return `<details class="surface pagepiece recall recall-only" id="recall" hidden>
    <summary>${pixelArt('idea', 28)}辨认模型与回忆原理${icon('down')}</summary>
    <div id="flash"></div>
    <label for="recallWrite">${esc(n.recall)}</label><textarea id="recallWrite" rows="2" placeholder="口头回答，或在这里试着写一下"></textarea>
    <details class="solution" id="check"><summary>核对要点${icon('down', 15)}</summary>
        <p>${esc(n.check)}</p>${selfRate('lesson', s.id, db.seen[s.id])}</details>
    <div class="actions">${btn(icon('eye', 16) + '返回讲解', 'unmask', 'text')}${action(path.label, path.act)}</div>
  </details>`
}
handlers.unmask = () => $('unmask').click()
function readingBar(s, { act, label, quick }) {
  const parts = [
    ['insight', '讲解'],
    ['worked', '例题'],
    ['tryIt', '试一试'],
  ]
  // Only one shortcut beside the reading index. Resume a question in
  // progress before offering the two-item placement check.
  const shortcut = quick ? checkEntrance(s) : btn(label + icon('arrow', 16), act, 'text launch')
  return `<div class="reading-nav" role="group" aria-label="本节导航">
    ${parts.map(([part, name], i) => btn(name, 'readPart:' + part, 'read-link' + (i ? '' : ' active'), i ? '' : 'aria-current="location"')).join('')}
    <span class="spacer"></span><span class="class-skip${quick ? ' quick' : ''}">${shortcut}</span></div>`
}

function classNotes(s, n) {
  const { headline, scene, figureAfter, concepts, board } = n.classroom
  const explain = ([title, text]) =>
    `<section class="class-term"><h3>${esc(title)}</h3><p>${esc(text)}</p></section>`
  return `<article id="insight" tabindex="-1" class="surface class-intro">
    <div class="class-layout">
      <div class="class-copy">
        <header><h2>${esc(headline)}</h2><p>${esc(scene)}</p></header>
        ${concepts.slice(0, figureAfter).map(explain).join('')}
        <div class="class-rest">${concepts.slice(figureAfter).map(explain).join('')}</div>
      </div>
      <div class="class-visual">
        <div class="teachingfig">${figureFrame(teachingVisual(s), '放大图解并标注')}
          ${handsButton(s)}</div>
        <div class="class-board">
          <strong>${esc(board[0])}</strong><p>${esc(board[1])}</p>
        </div>
      </div>
    </div>
    <div class="class-line">${readingTools(s)}
      ${btn('看例题' + icon('arrow', 16), 'readPart:worked', 'text class-forward')}</div>
    <section id="classProof" class="class-proof" hidden>
      <h3>${esc(n.question)}</h3>
      <ol class="derivation" id="proofLines">${n.steps.map((v) => '<li>' + esc(v) + '</li>').join('')}</ol>${reasonControls(s)}
      <div id="afterProof">${lessonMethod(s)}</div>
      ${btn('收起推导' + icon('minus', 16), 'foldProof:' + s.id, 'text')}
    </section>
  </article>`
}

function workedExample(s, n) {
  const draft = db.scratch[s.id]
  const previous =
    n.previousExample && draft?.working
      ? `<details class="former-draft" ${draft.reading === 'worked' && !draft.classWorking ? 'open' : ''}>
        <summary>${icon('note', 16)}先前保存的草稿${icon('down', 15)}</summary>
        <p><b>上版例题</b>　${esc(n.previousExample)}</p>
        <blockquote data-tex-skip>${esc(draft.working)}</blockquote>
      </details>`
      : ''
  return `<article class="surface class-example" id="worked" tabindex="-1">
    <h2>${pixelArt('pencil', 27)}例题讲解</h2>
    <p class="class-stem">${esc(n.example)}</p>
    ${previous}
    <details class="attempt-steps"><summary>${icon('pen', 15)}${previous ? '写本题的思路' : '先写下思路'}${icon('down', 15)}</summary>
      <label><span class="muted">从哪条条件入手？写好后，再对照下面的解题步骤。</span>
        <textarea id="working" maxlength="600" rows="2" placeholder="草稿自动保存在本机"></textarea></label>
      <div class="save-draft">${btn(icon('note', 15) + '存入笔记', 'keepExample:' + s.id, 'text')}
      ${btn('看解题步骤' + icon('down', 15), 'showModel', 'btn')}</div></details>
    <div id="classModel">
      <ol class="class-steps">${n.classroom.steps.map(([title, body], i) => `<li><span aria-hidden="true">${i + 1}</span><h3>${esc(title)}</h3><p>${esc(body)}</p></li>`).join('')}</ol>
      <div class="class-line">
        ${btn('试一试' + icon('arrow', 16), 'readPart:tryIt', 'text class-forward')}</div>
    </div>
  </article>`
}
handlers.showModel = () => {
  $('working').closest('details').open = false
  handlers.readPart('worked')
}

// The in-lesson check gives immediate feedback, with no marks or changes
// to the answer order, hint record, or review schedule of graded exercises.
// Only the current browser entry remembers a response. A fresh visit has
// neither feedback nor a selected answer. Reload never submits it again.
function classAttempt(id) {
  const a = history.state?.classAnswer
  return a?.id === id &&
    [0, 1].includes(a.index) &&
    typeof a.ok === 'boolean' &&
    a.question === classQuestion(id)
    ? a
    : null
}
function classQuestion(id) {
  return JSON.stringify(notes[id].classroom.quiz.slice(0, 3))
}
function tryInClass(s, n, path) {
  const [prompt, a, b] = n.classroom.quiz
  const saved = classAttempt(s.id)
  const answers = saved ? (saved.ok === (saved.index === 0) ? [a, b] : [b, a]) : shuffle([a, b])
  return `<section id="tryIt" class="surface class-try" tabindex="-1">
    <h2>${pixelArt('idea', 26)}试一试<small>不计分</small>${path.quick ? btn('直接练 ' + s.qs.length + ' 题' + icon('right', 14), path.act, 'text skip-check') : ''}</h2>
    <p id="classPrompt">${esc(prompt)}</p>
    <div class="class-picks" role="group" aria-labelledby="classPrompt">${answers.map((text, i) => btn(`<b>${'AB'[i]}</b><span>${esc(text)}</span>`, 'classPick:' + s.id + ':' + Number(text === a), 'class-choice', 'aria-pressed="false"')).join('')}</div>
    <div role="status" id="classReply"></div>
    <div class="class-proceed">${action(path.label, path.act)}</div>
  </section>`
}
function clearClassReview() {
  $('backToQuiz')?.remove()
  document.querySelector('.class-focus')?.classList.remove('class-focus')
}
function resetClassQuiz() {
  markClassPart('tryIt', null)
  clearClassReview()
  const reply = $('classReply')
  reply.replaceChildren()
  reply.className = ''
  for (const choice of $('tryIt').querySelectorAll('.class-choice')) {
    choice.classList.remove('class-hit', 'class-miss')
    choice.setAttribute('aria-pressed', false)
    choice.disabled = false
  }
}
function revisitClass(s) {
  const c = notes[s.id].classroom
  const place = c.quiz[4]
  const target =
    place === '板书'
      ? document.querySelector('.class-board')
      : place === '例题'
        ? $('worked')
        : document.querySelectorAll('.class-term')[c.concepts.findIndex(([title]) => title === place)]
  if (!target) return
  if (target === $('worked')) target.querySelector('.attempt-steps').open = false
  target.classList.add('class-focus')
  target.tabIndex = -1
  if (!$('backToQuiz'))
    target.insertAdjacentHTML(
      'beforeend',
      btn('回到随堂题' + icon('arrow', 16), 'retryClass', 'text', 'id="backToQuiz"')
    )
  showClassPart(target)
}
handlers.revisitClass = () => {
  markClassPart('revisit')
  revisitClass(bySkill[args[0]])
}
handlers.retryClass = () => {
  resetClassQuiz()
  rememberClass(bySkill[args[0]], 'tryIt')
  const first = $('tryIt').querySelector('.class-choice')
  first.focus({ preventScroll: true })
  $('tryIt').scrollIntoView({ block: 'start' })
}
function showClassReply(id, ok, el) {
  const [, correct, , why, place] = notes[id].classroom.quiz
  for (const b of el.parentElement.children) {
    b.setAttribute('aria-pressed', b === el)
    b.classList.toggle('class-hit', b.dataset.act.endsWith(':1'))
    b.classList.toggle('class-miss', b === el && !ok)
    b.disabled = true
  }
  const reply = $('classReply')
  reply.className = ok ? 'class-right' : 'class-wrong'
  reply.innerHTML = `<strong>${ok ? icon('check', 18) + '答对了' : '正确的是「' + esc(correct) + '」'}</strong>
    <p>${esc(why)}</p>${!ok ? '<div class="actions">' + btn(icon('back', 15) + '回看' + (['板书', '例题'].includes(place) ? place : '「' + esc(place) + '」'), 'revisitClass', 'btn primary') + btn('再试一次', 'retryClass', 'text') + '</div>' : ''}`
  islandMath.typeset(reply)
  return reply
}
handlers.classPick = (id, right, el) => {
  if (route !== 'lesson' || args[0] !== id || !$('classReply') || el.disabled) return
  clearClassReview()
  const ok = right === '1'
  const reply = showClassReply(id, ok, el)
  markClassPart('tryIt', {
    id,
    ok,
    question: classQuestion(id),
    index: el === el.parentElement.firstElementChild ? 0 : 1,
  })
  const plan = dayPlan()
  if (ok && !flowOrigin() && plan?.rows.some((row) => row.kind === 'lecture' && row.s.id === id)) {
    ;(db.scratch[id] ??= {}).classDay = today()
    save()
  }
  rememberClass(bySkill[id], ok ? 'practice' : 'revisit')
  const end = ok ? reply.nextElementSibling : reply
  // Keep the question in view. Centering the explanation hides the first
  // lines under the sticky index on short screens.
  const overflow = end.getBoundingClientRect().bottom + 20 - innerHeight
  if (overflow > 0) window.scrollBy(0, Math.ceil(overflow))
}

function afterClass(s, n) {
  const stats = topicStats[s.id]
  const id = s.id
  return `<details class="class-after">
    <summary>${icon('book', 18)}本课资料与拓展${icon('down', 16)}</summary>
    ${
      changes[id]
        ? `<details class="class-fold" id="trial" tabindex="-1">
      <summary data-act="readPart:trial">${pixelArt('idea', 24)}<b>换个条件</b><small>动手验证</small>${icon('down', 15)}</summary>
      <div id="probeBody"></div></details>`
        : ''
    }
    ${labFor(s) || labTopics.some((list) => list.includes(id)) ? `<details class="class-fold"><summary>${pixelArt('flask', 24)}<b>配套实验</b>${icon('down', 15)}</summary><div class="related lab-links">${labButtons(s)}</div></details>` : ''}
    ${guideDoor(s)}
    <details class="class-fold" id="paperPiece" tabindex="-1">
      <summary data-act="readPart:paperPiece">${pixelArt('chart', 24)}<b>高考真题</b><small>考频与题解</small>${icon('down', 15)}</summary>
      <div class="paper-piece"><div class="frequency">${stats.hits} / ${stats.total} 份样卷涉及　·　主考点卷均 ${rankFmt(stats.average)} 分
      ${btn('统计口径', 'examMethod', 'text muted')}</div>${pairDoor(s)}${featuredQuestions(s)}</div>
    </details>
    <details class="class-fold"><summary>${pixelArt(s.code, 24)}<b>同章课程与练习</b><small>${esc(s.ch.title)}</small>${icon('down', 15)}</summary>${readMore(s)}</details>
    <div class="class-topics">
      ${btn(icon('repeat', 16) + '遮住讲解自测', 'flipStudy:' + id, 'text', 'id="unmask" aria-pressed="false"')}
      ${abilityButton(s)}${btn(icon('map', 17) + '海岛探索', 'go:' + tripRoute(s), 'text')}
    </div>
  </details>`
}
pages.lesson = (id) => {
  const s = bySkill[id],
    n = notes[id]
  if (!s || !n?.classroom) return jump('course', true)
  const origin = flowOrigin()
  const source = lessonMaterial(id)
  const path = lessonPath(s)
  const back =
    origin && origin.kind !== 'lesson'
      ? flowReturn(origin)
      : source && { label: source.label, act: 'backToMaterial' }
  $('app').innerHTML = `
    <div class="lessontrail">
      ${btn(icon('back', 16) + esc(back?.label || s.ch.book + ' · ' + s.ch.title), back?.act || 'go:course/' + s.code, 'text muted', 'id="readerBack"')}
      <span class="muted" id="recallBack" hidden>${subjects[s.sub]}　/　自测</span>
      <span id="lessonJournal">${journalButton(s.id)}</span>
    </div>
    ${recallCard(s, n, path)}
    <div id="preview">
      <div class="reader-head">
        ${pixelArt(s.code, 43)}
        <div><h1>${esc(s.name)}</h1>${readingExercise(s, origin) ? exerciseLead(s, origin) : ''}</div>
      </div>
      <div id="noteSlot">${journalText(id)}</div>
      ${readingBar(s, path)}
      ${classNotes(s, n)}
      ${workedExample(s, n)}
      ${tryInClass(s, n, path)}
      ${afterClass(s, n)}
    </div>`
  lessonScratch(s)
  const saved = classAttempt(id)
  if (saved) showClassReply(id, saved.ok, $('tryIt').querySelectorAll('.class-choice')[saved.index])
  restoreReasoning(s, args[1])
  const mark = history.state?.lessonPart
  const focus = ['insight', 'worked', 'tryIt', 'revisit'].includes(mark) ? mark : args[1]
  if (focus === 'revisit') {
    const root = $('preview')
    requestAnimationFrame(() => {
      if (root.isConnected) revisitClass(s)
    })
  }
  if (focus === 'peer') {
    readReasoning(s, 0, false)
    const el = document.querySelector('.peer-question')
    el.open = true
    requestAnimationFrame(() => {
      if (el.isConnected) el.scrollIntoView({ block: 'center' })
    })
  }
  if (focus === 'recall') $('unmask').click()
  const entry = focus === 'insight' && db.scratch[id]?.step ? 'classProof' : focus
  if (['insight', 'trial', 'worked', 'tryIt', 'paperPiece', 'classProof'].includes(entry)) {
    const node = $(entry)
    requestAnimationFrame(() => {
      if (node?.isConnected) showClassPart(node)
    })
  }
}
// Keep the page marker with the text, including keyboard and touch scrolling.
;(() => {
  let pending = false
  function sync() {
    pending = false
    if (route !== 'lesson' || !$('preview') || $('preview').hidden) return
    const bar = $('preview').querySelector('.reading-nav')
    const offset = Math.max(90, Math.round(innerHeight * 0.23))
    const candidates = Array.from(bar.querySelectorAll('.read-link'), (button) => {
      const el = $(button.dataset.act.split(':')[1])
      return {
        button,
        y: Math.round(el.getBoundingClientRect().top),
        chosen: button.classList.contains('active'),
      }
    })
    const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
    let selected = candidates[0]
    for (const part of candidates) {
      if ((bottom || part.y <= offset) && (part.y > selected.y || (part.y === selected.y && part.chosen)))
        selected = part
    }
    for (const { button } of candidates) {
      button.classList.toggle('active', button === selected.button)
      if (button === selected.button) button.setAttribute('aria-current', 'location')
      else button.removeAttribute('aria-current')
    }
  }
  function queue() {
    if (route === 'lesson' && !pending) {
      pending = true
      requestAnimationFrame(sync)
    }
  }
  addEventListener('scroll', queue, { passive: true })
  addEventListener('resize', queue)
})()
// The illustration stays independent: many views contrast two cases or
// conditions, so their indices need not correspond to the lines of the proof.
function readingTools(s) {
  const review = learningLinks(s)
  return `<div class="read-tools">
    ${btn(icon('layers', 16) + '逐步推导', 'reasonStart:' + s.id, 'text', 'id="reasonStart" aria-controls="proofLines afterProof" aria-pressed="false"')}
    ${review.length || entryFoundations[s.id] ? btn(icon('book', 16) + '回顾基础', 'priorMethod:' + s.id, 'text') : ''}
  </div>`
}
function reasonControls(s) {
  return `<div id="reasonControls" class="reason-controls" hidden>
   ${btn(icon('back', 15) + '上一步', 'reasonStep:' + s.id + ':-1', 'text', 'id="reasonPrev" aria-controls="proofLines"')}
   <span role="status" id="reasonStatus"></span>
   ${btn('下一步' + icon('arrow', 15), 'reasonStep:' + s.id + ':1', 'btn', 'id="reasonNext" aria-controls="proofLines afterProof"')}
   </div>`
}
function readReasoning(s, count, active) {
  $('classProof').hidden = false
  const lines = $('proofLines').children
  const all = lines.length
  const step = Math.max(0, Math.min(all, count))
  for (let i = 0; i < all; i++) {
    lines[i].hidden = !!step && i >= step
    if (i === step - 1) lines[i].setAttribute('aria-current', 'step')
    else lines[i].removeAttribute('aria-current')
  }
  $('reasonStart').setAttribute('aria-pressed', !!step)
  $('reasonStart').innerHTML = icon('layers', 16) + (step ? '完整推导' : '逐步推导')
  $('reasonControls').hidden = !step
  $('afterProof').hidden = !!step && step !== all
  $('reasonStatus').textContent = step ? `第 ${step} / ${all} 步` : ''
  $('reasonNext').innerHTML = (step === all ? '看方法' : '下一步') + icon('arrow', 15)
  $('reasonPrev').disabled = step < 2
  if (active) {
    readDraft(s, 'step', step)
    if (step) {
      if (document.activeElement === $('reasonPrev') && step === 1)
        $('reasonNext').focus({ preventScroll: true })
      const node = lines[step - 1]
      const rect = node.getBoundingClientRect()
      if (rect.top < 130 || rect.bottom > innerHeight - 50) node.scrollIntoView({ block: 'center' })
    }
  }
}
function restoreReasoning(s, focus) {
  const d = db.scratch[s.id]
  if (d?.view) {
    const holder = $('insight').querySelector('.field-lesson')
    const b = holder?.querySelectorAll('.field-switch button')[d.view]
    if (b) handlers.field(s.id, d.view, b)
  }
  if (focus === 'peer' && d?.step) readDraft(s, 'step', 0)
  else if (d?.step) readReasoning(s, d.step, false)
}
handlers.foldProof = (id) => {
  readReasoning(bySkill[id], 0, true)
  $('classProof').hidden = true
  $('reasonStart').focus()
}
handlers.reasonStart = (id) => readReasoning(bySkill[id], $('reasonControls').hidden ? 1 : 0, true)
handlers.reasonStep = (id, delta) => {
  const s = bySkill[id]
  const next = (db.scratch[id]?.step || 0) + Number(delta)
  if (next < 1) return
  if (next > notes[id].steps.length) {
    readReasoning(s, 0, true)
    const method = $('afterProof')
    method.tabIndex = -1
    method.focus({ preventScroll: true })
    method.scrollIntoView({ block: 'start' })
  } else readReasoning(s, next, true)
}
handlers.priorMethod = (id) => {
  const links = learningLinks(bySkill[id]).sort((a, b) => Number(!!coreGap(b)) - Number(!!coreGap(a)))
  const link = (a) => `<details class="prior-card"${a === links[0] ? ' open' : ''}><summary>
      ${pixelArt(a.code, 26)}<span>${esc(a.name)}${coreGap(a) ? '<small>建议先复习</small>' : ''}</span>${icon('down', 16)}
    </summary><p>${esc(a.why)}</p><strong>${esc(a.rule)}</strong><p>${esc(a.trap)}</p>
    ${btn('完整讲解' + icon('right', 15), 'go:lesson/' + a.id, 'text')}</details>`
  const intro = entryFoundations[id]
  const basics = intro
    ? `<article class="prior-intro"><h3>${esc(intro[0])}</h3><p>${esc(intro[1])}</p><div><b>试着想一想</b><p>${esc(intro[2])}</p>
  <details><summary>${icon('eye', 16)}核对想法</summary><p>${esc(intro[3])}</p></details></div></article>`
    : ''
  pop(
    '回顾基础',
    basics +
      links.map(link).join('') +
      `<div class="actions">${btn('继续推导', 'close', 'btn primary')}</div>`
  )
  islandMath.typeset($('modal'))
}
