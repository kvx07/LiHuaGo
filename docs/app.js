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
