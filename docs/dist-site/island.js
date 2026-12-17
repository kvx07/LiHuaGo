'use strict'
;
// app.js
'use strict'
const $ = (id) => document.getElementById(id)
const glyphs = {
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
  ['course', '关卡地图'],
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
  chartRoutes.clear()
  islandMotion.reset()
  viewToken++
  closePop()
  const parts = location.hash.replace(/^#\/?/, '').split('/')
  route = Object.hasOwn(pages, parts[0]) ? parts[0] : 'home'
  args = parts.slice(1)
  const [target, detail] = args
  let deep
  if (route === 'lesson') deep = bySkill[target]?.sub
  if (route === 'result') deep = db.reports.find((r) => String(r.date) === target)?.sub
  if (route === 'lab')
    deep =
      target === 'experiments'
        ? detail
        : target === 'experiment'
          ? experimentsList[Number(detail)]?.[0]?.[0]
          : stations[target]?.[0]
  if (route === 'exams' || route === 'expedition' || route === 'pairs') deep = target
  if (route === 'errors') deep = detail
  if (route === 'course') deep = chapters[target]?.sub
  if (['P', 'C'].includes(deep) && deep !== db.subject) {
    db.subject = deep
    save()
  }
  const playing = route === 'run'
  const current =
    navs.find((v) => v[0] === route) ||
    (route === 'expedition' ? ['expedition', '灯塔挑战'] : route === 'pairs' ? ['pairs', '真题对读'] : null)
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
      : '<nav aria-label="主要功能">' +
        navs
          .map(
            ([k, label]) =>
              '<a href="#/' +
              k +
              '" ' +
              (route === k ||
              (route === 'lesson' && k === 'course') ||
              (route === 'pairs' && k === 'exams') ||
              (route === 'expedition' && k === 'home')
                ? 'aria-current="page"'
                : '') +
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
    btn('', 'offlineInfo', 'text', 'id="networkHint" hidden') +
    btn(storageOK ? '进度保存在本机' : '未能保存，点此导出', 'settings', 'text', 'id="storageLink"') +
    '</div>'
  offline.indicate()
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
          : route === 'lesson'
            ? 'course'
            : route === 'expedition' || route === 'pairs'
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
function skillLine(s, i, showchapter = false) {
  const ok = complete(s)
  return (
    '<div class="studyrow">' +
    btn(
      (showchapter
        ? '<span class="chapter-symbol">' + pixelArt(s.code, 35) + '</span>'
        : '<span class="idx">' + (ok ? icon('check') : (i + 1 + '').padStart(2, '0')) + '</span>') +
        '<span class="skillmain"><b>' +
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
        else if (name === 'reports') merged.reports = mergeReports(value, db.reports, other.reports)
        else if (value && typeof value === 'object' && !Array.isArray(value))
          merged[name] = mergeMap(name, value, db[name] || {}, other[name] || {})
        else merged[name] = mergeEntry(value, db[name], other[name])
        if (name !== 'motion') notice = true
      }
      if (other.motion !== base.motion) merged.motion = mergeEntry(base.motion, db.motion, other.motion)
      Object.assign(db, merged)
      snapshot = raw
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
        ${blocked === 'broken' ? btn('导出原文件', 'damagedData', 'text') : ''}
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
          if (snapshot !== raw) localStorage.setItem(keyName, raw)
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
    updateStatus()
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
  P: 'P01-2 P02-2 P03-2 P04-1',
  C: 'C01-2 C02-3 C03-1 C04-2',
}
function mainChapters(sub) {
  return Object.values(chapters).filter((ch) => ch.sub === sub && ch.i < books[sub].length - 2)
}
function validScope(sub, scope) {
  return (
    ['P', 'C'].includes(sub) &&
    typeof scope === 'string' &&
    (['first', 'comp', 'main'].includes(scope) || mainChapters(sub).some((ch) => ch.code === scope))
  )
}
function rangeEnd(sub, scope) {
  const all = mainChapters(sub)
  if (scope === 'main') return all.at(-1).code
  if (scope === 'comp') return all.filter((ch) => ch.book.startsWith('必修')).at(-1).code
  if (scope === 'first' || !validScope(sub, scope)) return all.filter((ch) => ch.i === 0).at(-1).code
  return scope
}
function rangeName(sub, scope) {
  if (scope === 'main') return '必修与选择性必修'
  if (scope === 'comp') return '全部必修'
  if (scope === 'first') return '必修第一册'
  const ch = chapters[rangeEnd(sub, scope)]
  return '至「' + ch.title + '」'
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
  const through = rangeEnd(sub, scope)
  return skills
    .filter((s) => s.sub === sub && mainline(s) && s.code <= through)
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
    const recent = !result.length && s.code === pool.at(-1).code ? 90 : 0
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
    ['main', '必修 + 选择性必修'],
  ]
  const option = ([key, label]) =>
    '<option value="' + key + '" ' + (scope === key ? 'selected' : '') + '>' + esc(label) + '</option>'
  const exact = books[sub]
    .slice(0, -2)
    .map(
      ([book], i) =>
        '<optgroup label="' +
        esc(book) +
        ' · 学至">' +
        mainChapters(sub)
          .filter((ch) => ch.i === i)
          .map((ch) => option([ch.code, '至第 ' + ch.num + ' 章 · ' + ch.title]))
          .join('') +
        '</optgroup>'
    )
    .join('')
  return (
    '<label class="field">已经学到哪里？<select id="diagScope" data-sub="' +
    sub +
    '">' +
    choices.map(option).join('') +
    exact +
    '</select></label><div id="rangePreview" aria-live="polite"></div>'
  )
}
function scopeDialog(isTest, sub) {
  const scope = currentScope(sub)
  const last = db.reports.find((r) => r.mode === 'diagnostic' && r.sub === sub)
  pop(
    isTest ? '入岛诊断' : '调整学习范围',
    '<div class="diagintro">' +
      pixelArt(isTest ? 'compass' : 'map', 56) +
      '<div><b>' +
      (isTest ? '六道短题，选出你的第一关' : '让推荐跟上学校进度') +
      '</b><p>' +
      (isTest
        ? '独立作答，暂时不会可以跳过。结果只用来安排练习。'
        : '学习路线和推荐关卡会同步更新。所有课程仍可自由进入。') +
      '</p></div></div>' +
      (isTest
        ? '<div class="diag-sub">' +
          ['P', 'C']
            .map((k) =>
              btn(
                pixelArt(k === 'P' ? 'P26' : 'flask', 27) + subjects[k],
                'diagSub:' + k,
                '',
                'aria-pressed="' + (sub === k) + '"'
              )
            )
            .join('') +
          '</div>'
        : '') +
      scopeSelect(sub, scope) +
      '<div class="actions">' +
      (isTest
        ? action('开始诊断', 'diagnose') + btn('直接选关', 'skipDiag', 'text')
        : action('保存范围', 'saveScope') + btn('重新诊断', 'openDiag', 'text')) +
      '</div>' +
      (last && sub === ss()
        ? '<div class="lastdiag">' +
          btn(
            '上次诊断 · 独立完成 ' +
              last.keys.filter((k) => last.results[k].ok).length +
              ' / ' +
              last.keys.length +
              icon('right', 15),
            'go:result/' + last.date,
            'text'
          ) +
          '</div>'
        : '')
  )
  $('modal').classList.add('diag')
  function update() {
    const chosen = $('diagScope').value
    const end = chapters[rangeEnd(sub, chosen)]
    const qs = diagnosticQuestions(sub, chosen)
    const pick = qs.filter((q) => q.type === 'pick').length
    const arr = rangeSkills(sub, chosen)
    $('rangePreview').innerHTML =
      '<div class="diagpath">' +
      pixelArt(end.code, 34) +
      '<div><b>' +
      esc(subjects[sub] + ' · ' + end.book) +
      '</b><small>从第一章到「' +
      esc(end.title) +
      '」，共 ' +
      arr.length +
      ' 关</small></div></div>' +
      (isTest
        ? '<div class="diag-count">' +
          icon('sheet', 15) +
          [pick ? pick + ' 道选择' : '', qs.length > pick ? qs.length - pick + ' 道填空' : '']
            .filter(Boolean)
            .join('，') +
          '　·　不限时</div>'
        : '')
  }
  $('diagScope').onchange = update
  update()
}
handlers.diag = () => scopeDialog(true, ss())
handlers.diagSub = (sub) => {
  if (sub !== $('diagScope').dataset.sub) scopeDialog(true, sub)
}
handlers.openDiag = () => {
  const val = $('diagScope').value
  scopeDialog(true, ss())
  $('diagScope').value = val
  $('diagScope').onchange()
}
handlers.range = () => scopeDialog(false, ss())
handlers.saveScope = () => {
  db.scope[ss()] = $('diagScope').value
  save()
  render(false)
  toast('已按所选范围更新推荐')
}
handlers.skipDiag = () => {
  db.subject = $('diagScope').dataset.sub
  db.scope[ss()] = $('diagScope').value
  save()
  jump('course')
}
handlers.diagnose = () => {
  const scope = $('diagScope').value,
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
    db.focus[sub] ||
    db.history.some(([key]) => key[0] === sub) ||
    Object.keys(db.seen).some((id) => id[0] === sub)
  )
}
function priorityReason(s) {
  if (mastered(s)) return '已通过一周后的迁移题'
  if (complete(s)) return '四阶已通过'
  if (db.focus[ss()]?.includes(s.id)) return '诊断建议补练'
  if (s.qs.some(missed)) return '有题待订正'
  if (s.qs.some((q) => stat(q).attempts)) return '上次未过关'
  if (!hasStudied()) return '起步推荐'
  if (s.ch === bySkill[db.last[ss()]]?.ch) return '接着上一章练'
  if (s.priority === 1) return '主攻考点'
  return '基础考点'
}
function recommended() {
  const list = rangeSkills()
  const last = bySkill[db.last[ss()]]
  const focused = db.focus[ss()] || []
  const trail = firstTrail[ss()].split(' ')
  const early = currentScope() === 'first' && !db.focus[ss()]?.length
  function weight(s) {
    if (complete(s)) return mastered(s) ? -2000 : -1000
    if (focused.includes(s.id)) return 1000
    if (s.qs.some(missed)) return 800
    if (s === last) return 700
    if (last?.ch === s.ch) return 500
    if (early && trail.includes(s.id)) return 400 - 10 * trail.indexOf(s.id)
    if (s.qs.some((q) => stat(q).attempts)) return 300
    return 0
  }
  return list.sort((a, b) => weight(b) - weight(a) || byFocus(a, b))
}
function routePreview() {
  const recs = recommended()
  const remaining = recs.filter((s) => !complete(s))
  return (remaining.length ? remaining : recs).slice(0, 4)
}
function diagnosticBrief(r) {
  const bad = r.keys.filter((k) => !r.results[k].ok)
  const skipped = bad.filter((k) => r.results[k].skip).length
  const focus = [...new Set(bad.map((k) => questions[k].s))].sort(byFocus)
  const first = focus[0] || recommended().find((s) => !complete(s))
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
  return (
    '<section class="placement"><div class="breakdown">' +
    bits +
    '</div><p class="muted">' +
    (skipped ? '跳过 ' + skipped + ' 题。' : '') +
    '仅反映这组题的表现，' +
    (r.scope ? '推荐范围为' + esc(rangeName(ss(), r.scope)) + '。' : '不换算成考试分数。') +
    '</p>' +
    (first
      ? '<div class="first-stop">' +
        pixelArt(first.code, 48) +
        '<div><small>' +
        (focus.length ? '先补这一关' : '下一关建议') +
        '</small><h2>' +
        esc(first.name) +
        '</h2><p>' +
        esc(first.lead) +
        '</p></div></div><div class="actions">' +
        action('看图学这一关', 'go:lesson/' + first.id) +
        btn('直接练习', 'learn:' + first.id, 'btn') +
        btn('看路线', 'go:home', 'text') +
        '</div>'
      : action('去复习', 'go:review')) +
    '</section>'
  )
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
    const palette = seascapes[st.theme % seascapes.length]
    const sparkles = landscape(layer.getContext('2d'), w, h, points, palette, st.theme, cell)
    const player = document.createElement('canvas')
    player.width = player.height = 24
    pixelArt.draw(player.getContext('2d'), 'player', 0, 0)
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
      ctx.drawImage(player, x + offset, y - 14 + (t % 58 < 4 ? 1 : 0), 17, 17)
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
        .map(
          ({ code, name, done }, i) =>
            '<button type="button" class="dock' +
            (done ? ' settled' : '') +
            '" aria-pressed="' +
            (selected === i) +
            '" aria-label="' +
            esc(i + 1 + '. ' + name + (done ? '，已过关' : '')) +
            '"><span class="dock-sprite">' +
            pixelArt(code, 40) +
            (done ? '<i>' + icon('check', 12) + '</i>' : '') +
            '</span><span class="dock-label">' +
            esc(name) +
            '</span></button>'
        )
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
  return { mount, select, clear }
})()
;
// home.js
'use strict'
function hero(s) {
  const sub = ss(),
    run = currentRun(),
    first = !hasStudied() && !run
  const finished = !run && complete(s)
  const heading = run ? run.name : first ? '从哪一关出发？' : finished ? '这一程已通过' : s.name
  const overline = run ? '继续上次训练' : first ? '初次入岛' : finished ? '进度达成' : priorityReason(s)
  const desc = run
    ? '已完成 ' + Object.keys(run.results).length + ' / ' + run.keys.length + ' 题，已保留你的答案和草稿。'
    : first
      ? '先做 6 道短题，按学校进度找出最值得练的考点。'
      : finished
        ? '已独立完成当前范围的四阶训练。回顾旧题，或扩大范围尝试新关卡。'
        : s.lead
  const buttons = run
    ? action('继续训练', 'resume') + btn(icon('map') + '查看地图', 'go:course', 'text')
    : first
      ? action('入岛诊断', 'diag') + btn(icon('map') + '自己选关', 'go:course', 'text')
      : finished
        ? action('查看复习', 'go:review') + btn(icon('settings') + '调整范围', 'range', 'text')
        : action('开始闯关', 'learn:' + s.id) + btn(icon('book') + '看讲解', 'go:lesson/' + s.id, 'text')
  return (
    '<section class="hero"><canvas id="coast" aria-hidden="true"></canvas><div class="story">' +
    '<div class="eyebrow"><span class="signal"></span>' +
    subjects[sub] +
    '<span class="slash">/</span>' +
    esc(overline) +
    '</div>' +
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
function mapCard(s, i) {
  const a = topicStats[s.id]
  return (
    '<div class="destination"><div class="dest-heading"><span class="order">' +
    String(i + 1).padStart(2, '0') +
    '</span><h3>' +
    esc(s.name) +
    '</h3>' +
    progress(s) +
    '</div><p>' +
    esc(s.lead) +
    '</p>' +
    '<div class="dest-foot"><small>' +
    esc(priorityReason(s)) +
    (a?.hits ? '　·　' + a.hits + ' / ' + a.total + ' 份样本卷涉及' : '') +
    '</small><div class="actions">' +
    btn('看讲解' + icon('book', 16), 'go:lesson/' + s.id, 'text') +
    btn('闯关' + icon('arrow', 16), 'learn:' + s.id, 'btn') +
    '</div></div></div>'
  )
}
function activityWeek() {
  const current = today(),
    counts = Array(7).fill(0)
  for (const [key, day] of db.history) {
    const j = day - current + 6
    if (key[0] === ss() && j >= 0 && j < 7) counts[j]++
  }
  return (
    '<div class="week" aria-label="最近七天答题记录">' +
    counts
      .map((count, j) => {
        const day = new Date((current + j - 6) * 86400000)
        const title = day.getUTCMonth() + 1 + ' 月 ' + day.getUTCDate() + ' 日，作答 ' + count + ' 题'
        return (
          '<div class="' +
          (count ? 'has-work ' : '') +
          (j === 6 ? 'this-day' : '') +
          '" title="' +
          title +
          '" aria-label="' +
          title +
          '"><span>' +
          (j === 6 ? '今' : '日一二三四五六'[day.getUTCDay()]) +
          '</span><b>' +
          (count ? icon('check', 15) : '') +
          '</b></div>'
        )
      })
      .join('') +
    '</div>'
  )
}
function homeLog() {
  const sub = ss()
  const wrong = subQuestions().filter(missed).length,
    dueCount = subQuestions().filter(due).length
  const todayCount = db.history.filter(([id, day]) => id[0] === sub && day === today()).length
  const passed = subSkills().filter(complete).length
  return (
    '<aside>' +
    cardsHeader('学习记录', 'report', '详情') +
    '<div class="surface logbook">' +
    '<div class="stats">' +
    [
      ['今日作答', todayCount, 'report'],
      ['已过关', passed, 'go:course'],
      ['待订正', wrong, 'go:errors'],
    ]
      .map(([label, count, act]) =>
        btn('<strong>' + count + '</strong><small>' + label + '</small>', act, 'stat')
      )
      .join('') +
    '</div>' +
    activityWeek() +
    '<div class="daily-links">' +
    [
      [
        'calendar',
        dueCount ? '到期回顾 · ' + dueCount + ' 题' : '复习计划',
        dueCount ? '开始回顾' : '阶段 / 一轮 / 二轮',
        dueCount ? 'due' : 'go:review',
      ],
      ['pencil', '真题起手式', '练习第一步', 'sprint:exam'],
      ['compass', db.focus[sub] ? '重新诊断' : '入岛诊断', '6 道题', 'diag'],
    ]
      .map(([pic, name, b, act]) =>
        btn(
          pixelArt(pic, 31) + '<b>' + name + '</b><small>' + b + '</small>' + icon('right', 15),
          act,
          'daily-link'
        )
      )
      .join('') +
    '</div></div></aside>'
  )
}
function nextExperiment(s) {
  const match = labTopics.findIndex((v, i) => v.includes(s.id) && !db.practicalDone[i])
  if (match !== -1) return match
  const ids = new Set(rangeSkills().map((t) => t.id))
  const next = labTopics.findIndex((v, i) => v.some((id) => ids.has(id)) && !db.practicalDone[i])
  return next !== -1 ? next : labTopics.findIndex((v) => v.includes(s.id))
}
function sideQuest(s) {
  const n = nextExperiment(s)
  const item = topicStats[s.id]?.items[0] || fieldExamples.find((q) => q.ids.includes(s.id))
  return (
    '<div class="paths">' +
    [
      ['beacon', '灯塔挑战', trekLabel(), 'go:expedition/' + ss()],
      [
        'flask',
        n !== -1 ? '配套实验' : '实验室',
        n !== -1 ? experimentsList[n][1] : '查看实验与复盘记录',
        n !== -1 ? 'go:lab/experiment/' + n : 'go:lab/experiments/' + ss(),
      ],
      ['book', '本章速记', s.ch.title, 'memorize:' + s.code],
      ['chart', '真题对照', item ? examLabel(item) : '查看近五年样本', 'go:exams/' + ss() + '/' + s.id],
    ]
      .map(([art, title, desc, act]) =>
        btn(
          pixelArt(art, 37) +
            '<span class="skillmain"><b>' +
            title +
            '</b><small>' +
            esc(desc) +
            '</small></span>' +
            icon('right', 15),
          act,
          'surface shortcut'
        )
      )
      .join('') +
    '</div>'
  )
}
pages.home = () => {
  const lessons = routePreview(),
    s = lessons[0],
    sub = ss()
  $('app').innerHTML =
    hero(s) +
    '<div class="split"><section>' +
    '<div class="rowhead"><h2>学习路线</h2>' +
    btn(
      esc(rangeName(sub, currentScope())) + icon('down', 15),
      'range',
      'text muted choose-range',
      'aria-label="调整推荐范围"'
    ) +
    btn('全部关卡' + icon('right', 15), 'go:course', 'text') +
    '</div>' +
    '<div class="surface journey"><div id="routeMap" class="archipelago" role="group" aria-label="推荐关卡，选择岛屿查看详情"></div>' +
    '<div id="mapDetail" aria-live="polite">' +
    mapCard(s, 0) +
    '</div></div></section>' +
    homeLog() +
    '</div>' +
    '<div id="extraPath">' +
    sideQuest(s) +
    '</div>'
  drawCoast($('coast'), sub === 'C')
  chartRoutes.mount(
    $('routeMap'),
    lessons.map((s) => ({ name: s.name, code: s.code, done: complete(s) })),
    0,
    s.ch.i + (sub === 'C' ? 3 : 0),
    (i) => {
      $('mapDetail').innerHTML = mapCard(lessons[i], i)
      $('extraPath').innerHTML = sideQuest(lessons[i])
    }
  )
}
;
// catalog.js
'use strict'
let courseState = { sub: null, search: '', book: 0, only: false, code: null, map: true }
pages.course = (code) => {
  const ch = chapters[code],
    sub = ss(),
    isDeep = ch?.sub === sub
  if (courseState.sub !== sub || isDeep) {
    const first = isDeep ? ch : recommended()[0].ch
    courseState = { sub, book: first.i, only: false, search: '', code: first.code, map: courseState.map }
  }
  const st = courseState
  const list = subSkills().filter((s) => !s.custom)
  $('app').innerHTML =
    title(
      subjects[sub] + '关卡地图',
      list.length + ' 关，涵盖必修、选择性必修、拓展与综合专题。可自由选关。',
      '<div class="actions">' +
        btn(icon('chart') + '按考频选课', 'go:exams', 'text') +
        btn(icon('target') + '入岛诊断', 'diag', 'btn') +
        '</div>'
    ) +
    '<div class="tools"><label class="search">' +
    icon('search') +
    '<input id="search" type="search" placeholder="搜索所有册次、章节、模型或关键词" aria-label="搜索课程"></label>' +
    '<label class="toggle"><input id="only" type="checkbox">只看主攻</label>' +
    '<div class="view-toggles" aria-label="课程视图"><button type="button" data-act="catalogView:map">' +
    icon('map', 16) +
    '地图</button><button type="button" data-act="catalogView:list">' +
    icon('list', 16) +
    '目录</button></div></div>' +
    '<div class="catalog"><aside><div id="books"></div><label class="mobile-book"><select id="bookPick" aria-label="选择册次">' +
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
    (courseState.search || courseState.book === -1 ? esc(ch.book) + ' · ' : '') +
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
    list.map((s, i) => skillLine(s, i)).join('') +
    '</div>' +
    '<div class="actions unitfoot">' +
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
function matchesCourse(s, terms) {
  if (!terms.length) return true
  const n = notes[s.id]
  const normalize = (text) => String(text).normalize('NFKC').toLowerCase().replaceAll(' ', '')
  const haystack = normalize(
    [
      s.id,
      s.name,
      s.lead,
      s.why,
      s.rule,
      s.trap,
      s.ch.title,
      s.ch.book,
      searchNames[s.code],
      n?.question,
      n?.example,
      n?.steps?.join(' '),
      ...s.qs.map((q) => q.text),
    ].join(' ')
  )
  return terms.every((term) => haystack.includes(normalize(term)))
}
function catalog() {
  chartRoutes.clear()
  const st = courseState
  const terms = st.search.split(/\s+/).filter(Boolean)
  const results = Object.values(chapters)
    .filter((ch) => ch.sub === ss() && (st.search || st.book < 0 || ch.i === st.book))
    .map((ch) => [
      ch,
      ch.list.filter((s) => (!st.only || s.priority === 1) && matchesCourse(s, terms)).sort(byFocus),
    ])
    .filter((a) => a[1].length)
  $('books').innerHTML =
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
      'book' + (st.book < 0 && !st.search ? ' active' : ''),
      'aria-pressed="' + (st.book < 0 && !st.search) + '"'
    )
  $('bookPick').value = st.search ? '-1' : String(st.book)
  const map = st.map && st.book >= 0 && !st.search && results.length > 0
  document
    .querySelectorAll('.view-toggles button')
    .forEach((b, i) => b.setAttribute('aria-pressed', String(i === 0 ? map : !map)))
  $('bookMap').hidden = !map
  $('bookHeader').innerHTML = st.search
    ? '<div class="matching flex between"><small>找到 ' +
      results.reduce((a, [, list]) => a + list.length, 0) +
      ' 个考点</small>' +
      btn('清除搜索', 'clearSearch', 'text') +
      '</div>'
    : ''
  if (!results.length) {
    $('units').innerHTML = blank(
      '没有匹配的考点',
      '换个关键词或取消主攻筛选。',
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
    if (update) history.replaceState(null, '', '#/course/' + ch.code)
    $('units').innerHTML = unitMarkup(ch, list, true, true)
  }
  show(chosen, false)
  chartRoutes.mount(
    $('bookMap'),
    results.map(([ch, list]) => ({ name: ch.title, code: ch.code, done: list.every(complete) })),
    chosen,
    st.book + (ss() === 'C' ? 3 : 0),
    show
  )
}
handlers.book = (i) => {
  const st = courseState
  st.book = +i
  st.search = ''
  st.code = null
  $('search').value = ''
  catalog()
  history.replaceState(null, '', '#/course' + (st.map && st.code ? '/' + st.code : ''))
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
    if (st.book < 0) st.book = chapters[st.code]?.i ?? 0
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
  return `<section class="saved-graph">
 <div>${print ? graph : figureFrame(graph, '放大本次记录的图线')}</div>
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
  if (index < 21) {
    book.draft = draft.slice(0, 96)
    book.solved = solved
  }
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
        entry.test = { choice: k, tries: (entry.test?.tries || 0) + 1, day: today() }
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
  document.title = name + ' · 理化岛实验室'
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
   <div class="actions">${currentRun() ? btn('继续训练', 'resume', 'btn') : btn('练习本考点', 'learn:' + skill, 'btn')}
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
// fig-physics.js
'use strict'
// Static problem statements. All geometry is local to a 330-unit drawing.
function physicsFig(q) {
  const ink = '#1b3536',
    sea = '#106a60',
    fire = '#c45933',
    pale = '#e5f4ef',
    sand = '#fbece2',
    grey = '#728c88'
  const line = (d, c = ink, w = 1.6, dash = '') =>
    `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="${dash || 'none'}"/>`
  const box = (x, y, w, h, fill = pale, c = ink, r = 0) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${c}" stroke-width="1.5"/>`
  const dot = (x, y, r = 3, c = fire, edge = c) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${edge}" stroke-width="1.5"/>`
  const txt = (x, y, label, c = ink, a = 'middle') =>
    `<text x="${x}" y="${y}" fill="${c}" text-anchor="${a}">${label}</text>`
  const guide = (d) => line(d, grey, 1.1, '4 4')
  const arrow = (x, y, a, b, c = ink) => {
    const t = (Math.atan2(b - y, a - x) * 180) / Math.PI
    return (
      line('M' + x + ' ' + y + 'L' + a + ' ' + b, c, 1.8) +
      `<path transform="translate(${a} ${b}) rotate(${t})" d="M-7 -3.5L1 0L-7 3.5Z" fill="${c}"/>`
    )
  }
  const dim = (x, y, u, label) =>
    line('M' + x + ' ' + (y - 4) + 'v8m0 -4H' + u + 'm0 -4v8', grey, 1.2) + txt((x + u) / 2, y + 17, label)
  const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
  const meter = (x, y, k) => dot(x, y, 12, 'white', sea) + txt(x, y + 5, k, sea)
  const res = (x, y, label) => box(x - 20, y - 7, 40, 14, pale, sea) + txt(x, y - 12, label)
  const fig = (label, h, body) =>
    `<div class="physics-fig" style="max-width:480px;width:100%;margin:14px auto;background:#fff;border:1px solid #dbe8e4;border-radius:10px;overflow:hidden"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 ${h}" width="100%" role="img" aria-label="${label}" style="display:block;width:100%;height:auto;font:14px system-ui,sans-serif">${body}</svg></div>`
  switch (q.key) {
    case 'P01-2_3':
      return fig(
        '速度时间图，折线经过 (0,4)、(3,−2) 和 (5,−2)',
        166,
        arrow(49, 152, 49, 10) +
          arrow(22, 100, 311, 100) +
          txt(60, 19, 'v (m/s)', ink, 'start') +
          txt(308, 119, 't (s)') +
          guide('M49 132H269V100M181 100V132') +
          line('M49 36L181 132H269', sea, 2.6) +
          txt(36, 41, 4) +
          txt(34, 137, '−2') +
          txt(37, 116, 0) +
          txt(181, 92, 3) +
          txt(269, 92, 5) +
          dot(49, 36) +
          dot(181, 132) +
          dot(269, 132)
      )
    case 'P02-1_3': {
      const pos = [25, 53, 109, 193, 305]
      return fig(
        '纸带上五个等时间隔的计数点，连续四段长度分别为 2、4、6、8 cm',
        111,
        box(8, 32, 314, 31, '#fbf6e9', '#dfd3b6', 2) +
          pos
            .map(
              (x, i) => dot(x, 48, 3, sea) + txt(x, 23, 'ABCDE'[i]) + (i ? dim(pos[i - 1], 74, x, 2 * i) : '')
            )
            .join('') +
          txt(312, 102, '单位 cm', grey, 'end')
      )
    }
    case 'P03-2_3':
      return fig(
        '固定斜面上的木块受到沿斜面向上的拉力 F',
        163,
        '<path d="M56 142H224V16Z" fill="' +
          pale +
          '" stroke="' +
          ink +
          '" stroke-width="1.7"/>' +
          line('M99 142A43 43 0 0 0 90.4 116.2', sea) +
          txt(113, 128, 'θ', sea) +
          '<g transform="translate(132 85) rotate(-36.8699)">' +
          box(-19, -30, 38, 30, sand) +
          arrow(19, -15, 90, -15, fire) +
          '</g>' +
          txt(201, 20, 'F', fire) +
          txt(70, 54, '木块重 10 N')
      )
    case 'P04-1_3':
      return fig(
        '水平小车通过绕过定滑轮的轻绳连接悬挂物',
        154,
        box(16, 73, 224, 9, pale, ink) +
          line('M240 81V143M238 73L261 62', ink, 3) +
          dot(261, 62, 15, pale, sea) +
          dot(261, 62, 2.5, ink) +
          line('M131 47H261A15 15 0 0 1 276 62V105', ink, 2) +
          box(69, 32, 62, 29, sand, ink, 3) +
          txt(100, 52, 'M') +
          dot(82, 67, 6, 'white', ink) +
          dot(118, 67, 6, 'white', ink) +
          box(259, 105, 34, 31, sand, ink, 2) +
          txt(276, 126, 'm') +
          txt(190, 36, '轻绳', grey) +
          txt(112, 106, '光滑水平轨道', sea)
      )
    case 'P04-3_3':
      return fig(
        '初始时箱子从传送带右端向左进入，带面向右',
        139,
        box(14, 69, 302, 30, pale, ink, 15) +
          dot(29, 84, 10, 'white', sea) +
          dot(301, 84, 10, 'white', sea) +
          repeat(10, (i) => line('M' + (48 + 25 * i) + ' 75l-7 18', grey, 1.2)) +
          box(286, 42, 30, 27, sand, ink, 2) +
          arrow(285, 55, 202, 55, fire) +
          txt(243, 43, '6 m/s', fire) +
          arrow(51, 54, 106, 54, sea) +
          txt(80, 41, '4 m/s', sea) +
          dim(29, 111, 301, '10 m') +
          txt(165, 22, '初始位置')
      )
    case 'P05-2_2':
      return fig(
        '平抛等时摄影 A、B、C 三点，分别给出两段水平和竖直位移',
        176,
        dim(45, 14, 135, '0.30 m') +
          dim(135, 14, 225, '0.30 m') +
          guide('M45 38V43H247M135 38V88H247M225 38V163H247') +
          line('M254 43V163M250 43H258M250 88H258M250 163H258', grey, 1.2) +
          txt(290, 71, '0.15 m') +
          txt(290, 130, '0.25 m') +
          dot(45, 43, 4) +
          dot(135, 88, 4) +
          dot(225, 163, 4) +
          txt(30, 48, 'A') +
          txt(120, 93, 'B') +
          txt(210, 167, 'C')
      )
    case 'P05-2_3':
      return fig(
        '从斜面顶端水平抛出，轨迹与斜面相交于下方一点',
        181,
        '<path d="M39 32L223 170H39Z" fill="' +
          pale +
          '"/>' +
          line('M39 32L223 170', ink, 2) +
          guide('M39 32H269') +
          arrow(39, 32, 124, 32, sea) +
          txt(90, 21, '8 m/s', sea) +
          line('M39 32Q115 32 191 146', fire, 2.2, '5 3') +
          dot(39, 32, 4, ink) +
          dot(191, 146, 3) +
          line('M39 134H175M139 134A36 36 0 0 1 146.2 112.4', grey, 1.2) +
          txt(125, 124, 'θ', sea) +
          txt(235, 150, '落点') +
          txt(270, 26, '水平线', grey)
      )
    case 'P08-2_3':
      return fig(
        '向右拉力随位移的图像，从 6 N 线性减小至零，4 m 后保持零',
        149,
        arrow(42, 127, 42, 12) +
          arrow(26, 113, 313, 113) +
          txt(53, 21, '拉力 F (N)', ink, 'start') +
          txt(305, 135, 'x (m)') +
          line('M42 38L234 113H285', sea, 2.7) +
          dot(42, 38) +
          dot(234, 113) +
          txt(28, 43, 6) +
          txt(29, 132, 0) +
          txt(234, 133, 4)
      )
    case 'P11-2_1':
      return fig(
        '6 Ω 和 3 Ω 电阻并联后与 4 Ω 电阻串联，电源为 12 V',
        170,
        line('M35 140V73H81M81 39H187V104H81ZM187 73H294V140H169M158 140H35M158 123V157M169 131V149') +
          res(134, 39, '6 Ω') +
          res(134, 104, '3 Ω') +
          res(240, 73, '4 Ω') +
          dot(81, 73, 2.5, ink) +
          dot(187, 73, 2.5, ink) +
          txt(144, 137, '+') +
          txt(205, 159, '12 V')
      )
    case 'P11-3_3':
      return fig(
        '左图电流表内接，右图电流表外接，分别表示两种伏安法测量电路',
        147,
        line('M10 90H155M26 90V40H141V90M175 90H320M224 90V40H306V90') +
          dot(26, 90, 2.5, ink) +
          dot(141, 90, 2.5, ink) +
          dot(224, 90, 2.5, ink) +
          dot(306, 90, 2.5, ink) +
          meter(84, 40, 'V') +
          meter(54, 90, 'A') +
          res(104, 90, 'R') +
          meter(265, 40, 'V') +
          meter(199, 90, 'A') +
          res(265, 90, 'R') +
          txt(83, 128, '电流表内接') +
          txt(248, 128, '电流表外接') +
          guide('M165 19V132')
      )
    case 'P16-2_3': {
      const wave = (dx) =>
        repeat(
          273,
          (i) =>
            (i ? 'L' : 'M') +
            (28 + i) +
            ' ' +
            (91 + 30 * Math.sin(((i - 117 - dx) * Math.PI) / 72)).toFixed(2)
        )
      return fig(
        '两帧波形，虚线相对于实线向右平移四分之一波长。初始时 P 向下振动',
        171,
        arrow(21, 91, 314, 91) +
          arrow(28, 133, 28, 41) +
          txt(16, 42, 'y') +
          txt(316, 108, 'x') +
          line('M46 18H70', sea, 2.3) +
          txt(79, 23, '0 s', ink, 'start') +
          line('M146 18H172', fire, 2, '5 4') +
          txt(180, 23, '0.5 s', ink, 'start') +
          line(wave(0), sea, 2.2) +
          line(wave(36), fire, 1.9, '5 4') +
          dot(145, 91, 3, ink) +
          arrow(145, 96, 145, 123) +
          txt(155, 85, 'P') +
          dim(109, 142, 253, '8 m')
      )
    }
    case 'P17-1_2':
      return fig(
        '玻璃内的光线与上表面成 30°，反射后射到右侧面，未画出射光线',
        159,
        box(22, 32, 245, 112, pale, ink) +
          txt(158, 21, '空气') +
          txt(143, 129, '玻璃 n = √2') +
          guide('M146 25V95M221 101.86H307') +
          arrow(40, 93.2, 146, 32, fire) +
          arrow(146, 32, 267, 101.86, fire) +
          line('M113 32A33 33 0 0 0 117.42 48.5', sea) +
          txt(94, 51, '30°', sea) +
          txt(293, 75, '空气') +
          dot(267, 101.86, 2.7, fire)
      )
    case 'P31-1_3':
      return fig(
        '甲向右撞上乙，碰撞处之后有长一米的粗糙段，右端为固定弹簧',
        136,
        line('M11 83H310V30', ink, 2) +
          box(94, 83, 101, 8, sand, fire) +
          repeat(10, (i) => line('M' + (96 + 10 * i) + ' 90l5 -6', fire, 1.1)) +
          box(19, 58, 24, 25, pale) +
          txt(31, 76, '甲') +
          box(82, 53, 24, 30, sand) +
          txt(94, 73, '乙') +
          arrow(31, 46, 76, 46, sea) +
          txt(52, 34, '9 m/s', sea) +
          line('M227 67H236l3 -9' + repeat(5, () => 'l6 18l6 -18') + 'l3 9H310', ink, 1.7) +
          txt(265, 43, '75 N/m') +
          dim(94, 104, 195, '粗糙段 1.0 m') +
          txt(252, 109, '光滑', grey)
      )
    case 'P31-3_3':
      return fig(
        '小球沿左半圆内壁向上运动，最高点水平向右飞出，地面标注接收区两端',
        198,
        line('M119 135A54 54 0 0 1 119 27', sea, 3) +
          line('M37 135H307') +
          guide('M119 27V135M119 81H65M191 135V151M263 135V169') +
          txt(127, 87, 'R = 0.90 m', ink, 'start') +
          dot(119, 81, 2, ink) +
          dot(119, 27, 3) +
          dot(119, 135, 3) +
          arrow(119, 27, 190, 27, fire) +
          txt(167, 17, '水平飞出', fire) +
          arrow(160, 128, 124, 128, sea) +
          box(191, 131, 72, 8, sand, fire) +
          txt(227, 120, '接收区', fire) +
          dim(119, 148, 191, '1.20 m') +
          dim(119, 172, 263, '2.40 m')
      )
    case 'P32-1_3':
      return fig(
        '正离子沿 x 轴正向射入垂直纸面向里的磁场，右侧为沿负 y 轴的电场',
        185,
        box(78, 30, 105, 114, pale, 'none') +
          box(183, 30, 121, 114, sand, 'none') +
          repeat(12, (i) => {
            const x = 98 + 32 * (i % 3),
              y = 44 + 24 * Math.floor(i / 3)
            return line('M' + (x - 4) + ' ' + (y - 4) + 'l8 8m0 -8l-8 8', sea, 1.4)
          }) +
          repeat(3, (i) => arrow(207 + i * 38, 43, 207 + i * 38, 105, fire)) +
          guide('M183 24V153') +
          arrow(78, 148, 78, 11) +
          arrow(19, 130, 316, 130) +
          arrow(19, 130, 74, 130, fire) +
          dot(19, 130, 4, fire) +
          txt(40, 114, '+q', fire) +
          txt(65, 146, 'O') +
          txt(316, 147, 'x') +
          txt(65, 18, 'y') +
          txt(131, 21, '磁场 B', sea) +
          txt(245, 21, '电场 E', fire) +
          dim(78, 156, 183, '0.080 m')
      )
    default:
      return ''
  }
}
;
// fig-chemistry.js
'use strict'

// 题图仅呈现已知条件。每张图的标记均为局部元素，整套练习可重复排印。
function chemistryFig(q) {
  const ink = '#1b3536',
    pine = '#106a60',
    clay = '#c45933',
    pale = '#e8f3ef',
    grid = '#b4c9c3'
  const text = (x, y, label, pigment = ink, align = 'middle', size = 14) =>
    '<text x="' +
    x +
    '" y="' +
    y +
    '" fill="' +
    pigment +
    '" font-size="' +
    size +
    '" text-anchor="' +
    align +
    '">' +
    label +
    '</text>'
  const path = (d, c = ink, w = 1.6, dash = '') =>
    '<path d="' +
    d +
    '" fill="none" stroke="' +
    c +
    '" stroke-width="' +
    w +
    '" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="' +
    (dash || 'none') +
    '"/>'
  const rect = (x, y, w, h, fill, stroke = 'none', r = 0) =>
    '<rect x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '" rx="' +
    r +
    '" fill="' +
    fill +
    '" stroke="' +
    stroke +
    '"/>'
  const dot = (x, y, c = pine, r = 4, edge = 'white') =>
    '<circle cx="' +
    x +
    '" cy="' +
    y +
    '" r="' +
    r +
    '" fill="' +
    c +
    '" stroke="' +
    edge +
    '" stroke-width="1.2"/>'
  const arrow = (x1, y1, x2, y2, c = ink) => {
    const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
    return (
      path('M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2, c) +
      '<path transform="translate(' +
      x2 +
      ' ' +
      y2 +
      ') rotate(' +
      angle +
      ')" fill="' +
      c +
      '" d="M0 0L-7 -3.5V3.5Z"/>'
    )
  }
  const box = (x, y, w, label) => rect(x, y, w, 32, pale, grid, 4) + text(x + w / 2, y + 21, label, pine)
  const frame = (height, alt, svg) =>
    '<div class="chem-figure" style="width:100%;max-width:480px;margin:16px auto;background:#fff;break-inside:avoid">' +
    '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' +
    alt +
    '" width="100%" viewBox="0 0 360 ' +
    height +
    '" style="display:block;width:100%;height:auto;font-family:inherit"><title>' +
    alt +
    '</title>' +
    rect(0, 0, 360, height, '#fff') +
    svg +
    '</svg></div>'
  const cup = (x, solution) =>
    rect(x, 79, 122, 56, pale) +
    path('M' + x + ' 63v72h122V63') +
    path('M' + x + ' 79h122', pine, 1) +
    text(x + 61, 120, solution)
  const wire = (x1, x2) =>
    path('M' + x1 + ' 51V24H' + x2 + 'V51') + dot(180, 24, 'white', 15, ink) + text(180, 29, 'A')
  const electrode = (x, c) => rect(x - 6, 47, 12, 57, c, ink, 1)
  const axes = (x, y, top, right) => arrow(x, y, x, top) + arrow(x, y, right, y)
  function cell(type) {
    // 沿正方形底面的两条边与后退方向做平行投影。
    const proj = (x, y, z) => [34 + 122 * x + 62 * z, 63 + 122 * y - 42 * z]
    const point = (x, y, z) => proj(x, y, z).join(' ')
    let image = '',
      atoms = []
    for (let z = 0; z <= 1; z++) {
      image += path(
        'M' + point(0, 0, z) + 'h122v122H' + (34 + 62 * z) + 'Z',
        z ? grid : ink,
        1.5,
        z ? '5 3' : ''
      )
    }
    for (const x of [0, 1])
      for (const y of [0, 1]) {
        image += path('M' + point(x, y, 0) + 'l62 -42', x || !y ? ink : grid, 1.5, x || !y ? '' : '5 3')
      }
    if (type === 'body') image += path('M' + point(0, 1, 0) + 'L' + point(1, 0, 1), clay, 1.7, '4 3')
    for (const z of [1, 0.5, 0])
      for (const y of [0, 0.5, 1])
        for (const x of [0, 0.5, 1]) {
          const mids = [x, y, z].filter((a) => a === 0.5).length
          let color
          if (type === 'oxide') color = mids === 1 || mids === 3 ? clay : pine
          else if (mids === 0) color = pine
          else if (mids === 3) color = clay
          else if (type === 'mixed' && mids === 2) color = ink
          if (color)
            atoms.push(
              color === ink ? dot(...proj(x, y, z), 'white', 5.5, ink) : dot(...proj(x, y, z), color, 6)
            )
        }
    image += atoms.join('')
    const legend = (y, c, l) =>
      (c === ink ? dot(244, y, 'white', 5.5, ink) : dot(244, y, c, 6)) + text(258, y + 5, l, ink, 'start')
    if (type === 'mixed')
      image += legend(65, pine, 'A · 顶点') + legend(102, clay, 'B · 体心') + legend(139, ink, 'O · 面心')
    if (type === 'oxide')
      image +=
        legend(67, pine, 'O²⁻') + legend(102, clay, 'Fe 位点') + text(237, 143, '理想晶胞', pine, 'start')
    if (type === 'body')
      image +=
        text(96, 207, 'a') +
        text(238, 78, '体心立方', pine, 'start') +
        text(238, 106, '只标球心', ink, 'start')
    return frame(
      215,
      type === 'mixed'
        ? 'A 位于顶点、B 位于体心、O 位于面心的立方晶胞'
        : type === 'oxide'
          ? '氧离子与铁位点在理想晶胞中的分布'
          : '标出一条体对角线的体心立方晶胞，棱长为 a',
      image
    )
  }
  switch (q.key) {
    case 'C01-2_2':
      return frame(
        153,
        '水样与氢氧化钠混合，过滤后得到滤液与沉淀，待分别核算微粒去向',
        rect(7, 12, 130, 62, pale, grid, 4) +
          text(72, 37, '3 mmol MgCl₂') +
          text(72, 59, '2 mmol NaCl') +
          rect(7, 96, 130, 34, pale, grid, 4) +
          text(72, 118, '4 mmol NaOH') +
          path('M137 43h21v70h-21') +
          arrow(158, 78, 178, 78) +
          box(178, 62, 64, '混合') +
          arrow(242, 78, 284, 78) +
          text(263, 62, '过滤') +
          path('M284 42v72') +
          arrow(284, 42, 301, 42) +
          arrow(284, 114, 301, 114) +
          text(327, 47, '滤液', clay) +
          text(327, 119, '沉淀')
      )
    case 'C06-2_1':
      return frame(
        163,
        '锌铜原电池。锌片和铜片经电流表相连，两室由盐桥连接',
        cup(20, 'ZnSO₄') +
          cup(218, 'CuSO₄') +
          wire(49, 311) +
          electrode(49, '#a8c1c5') +
          electrode(311, clay) +
          text(71, 58, 'Zn') +
          text(288, 58, 'Cu') +
          path('M111 95V59H249V95', ink, 12) +
          path('M111 95V59H249V95', '#cce8de', 9) +
          text(180, 88, '盐桥', pine)
      )
    case 'C09-1_3': {
      const levels = [
        [72, 81, 'A'],
        [126, 27, '过渡态 1'],
        [180, 111, 'I'],
        [238, 39, '过渡态 2'],
        [311, 161, 'B'],
      ]
      return frame(
        235,
        '两步反应相对焓曲线。反应物、过渡态一、中间体、过渡态二、产物依次为 0、54、−30、42、−80 kJ/mol',
        text(12, 18, '相对焓 / (kJ·mol⁻¹)', ink, 'start', 13) +
          '<g transform="translate(0 24)">' +
          axes(48, 179, 10, 345) +
          levels
            .map(
              ([x, y]) =>
                path('M48 ' + y + 'H' + x, grid, 1, '4 3') +
                text(
                  40,
                  y + (y === 27 ? 1 : y === 39 ? 9 : 5),
                  String(81 - y).replace('-', '−'),
                  ink,
                  'end',
                  13
                )
            )
            .join('') +
          path('M52 81H72C96 81 101 27 126 27S157 111 180 111S214 39 238 39S280 161 311 161H332', pine, 2.6) +
          levels
            .map(
              ([x, y, v]) => dot(x, y, clay, 3.5) + text(x, y + (v === 'I' ? 22 : -10), v, ink, 'middle', 13)
            )
            .join('') +
          text(343, 201, '反应进程', ink, 'end', 13) +
          '</g>'
      )
    }
    case 'C10-3_2': {
      const cylinder = (x, top, label) =>
        rect(x, top, 97, 133 - top, pale) +
        path('M' + x + ' 14V133h97V14') +
        rect(x + 1, top - 6, 95, 7, ink) +
        path('M' + (x + 49) + ' ' + (top - 6) + 'V8', ink, 5) +
        text(x + 48, 120, label, pine)
      return frame(
        167,
        '加入氩气前后，等截面积活塞下的气体体积由 V 增至 2V，温度和总压不变',
        cylinder(20, 81, 'V') +
          cylinder(243, 29, '2V') +
          arrow(133, 80, 225, 80) +
          text(179, 61, '加入 Ar') +
          text(179, 104, '恒温恒压', pine) +
          text(68, 155, '原平衡') +
          text(292, 155, '充入瞬间')
      )
    }
    case 'C10-4_3': {
      const bar = (x, r, c) =>
        rect(x, 160 - r * 1.6, 22, r * 1.6, c) + text(x + 11, 153 - r * 1.6, r, ink, 'middle', 13)
      return frame(
        194,
        '氮气转化率随温度的分组柱图，比较同一有限时间与充分平衡两组数据',
        text(9, 18, '转化率 / %', ink, 'start', 13) +
          rect(131, 7, 11, 11, pine) +
          text(149, 18, '同一时间', ink, 'start', 13) +
          rect(241, 7, 11, 11, clay) +
          text(259, 18, '充分平衡', ink, 'start', 13) +
          [0, 20, 40, 60]
            .map(
              (v) =>
                path('M35 ' + (160 - v * 1.6) + 'H347', grid, 1) + text(28, 164 - v * 1.6, v, ink, 'end', 12)
            )
            .join('') +
          [
            [18, 70],
            [32, 45],
            [24, 25],
          ]
            .map(
              ([a, b], i) =>
                bar(63 + i * 104, a, pine) +
                bar(88 + i * 104, b, clay) +
                text(87 + i * 104, 182, 350 + i * 100 + ' ℃')
            )
            .join('')
      )
    }
    case 'C11-4_2': {
      // 在与题设近似一致的 Kₐ = 10⁻⁵ 下，按电中性方程求 pH。
      const x = (v) => 35 + 9.4 * v,
        y = (p) => 162 - 10 * p
      const pts = []
      for (let i = 0; i <= 600; i++) {
        const v = i / 20,
          total = (0.1 * 20) / (20 + v),
          na = (0.1 * v) / (20 + v)
        let lo = 0,
          hi = 14
        for (let j = 0; j < 32; j++) {
          const p = (lo + hi) / 2,
            h = 10 ** -p
          if (h + na > 1e-14 / h + (total * 1e-5) / (1e-5 + h)) lo = p
          else hi = p
        }
        pts.push(x(v).toFixed(2) + ' ' + y(lo).toFixed(2))
      }
      return frame(
        213,
        '滴定曲线示意，加入 10 mL 碱液时 pH 为 5，20 mL 附近出现突跃',
        axes(35, 162, 8, 344) +
          text(46, 20, 'pH', ink, 'start', 13) +
          [0, 5, 10, 14]
            .map((v) => text(27, y(v) + 5, v, ink, 'end', 13) + path('M31 ' + y(v) + 'h4'))
            .join('') +
          [0, 10, 20, 30]
            .map((v) => text(x(v), 181, v, ink, 'middle', 13) + path('M' + x(v) + ' 162v4'))
            .join('') +
          path('M35 112H129V162', clay, 1.3, '4 3') +
          path('M' + pts.join('L'), pine, 2.5) +
          dot(129, 112, clay, 4.5) +
          text(129, 87, '(10, 5)', clay) +
          text(340, 203, 'V(NaOH) / mL', ink, 'end', 13)
      )
    }
    case 'C12-2_3':
      return frame(
        159,
        '放电中的锂离子电池，石墨侧与磷酸铁侧由只允许锂离子通过的膜隔开',
        path('M36 80V24H324V80') +
          box(140, 8, 80, '负载') +
          rect(28, 48, 304, 76, pale, ink, 2) +
          rect(28, 48, 18, 76, ink) +
          rect(314, 48, 18, 76, pine) +
          rect(174, 48, 12, 76, 'white', pine) +
          [56, 69, 82, 95, 108].map((y) => path('M176 ' + y + 'h8', pine, 1)).join('') +
          text(109, 76, '石墨侧') +
          text(109, 100, 'LiC₆ → C₆', pine) +
          text(251, 76, '磷酸铁侧') +
          text(251, 100, 'FePO₄ → LiFePO₄', pine) +
          text(180, 148, '隔膜仅允许 Li⁺ 通过')
      )
    case 'C12-3_2':
      return frame(
        172,
        '甲乙两电解槽串联，甲阴极析银，乙阴极析铜，金属析出效率依次为 100% 和 80%',
        cup(23, '甲 · Ag⁺') +
          cup(215, '乙 · Cu²⁺') +
          [42, 125, 235, 318].map((x) => electrode(x, ink)).join('') +
          path('M42 47V19H136M224 19H318V47M125 47V36H235V47') +
          rect(133, 4, 94, 26, pale, grid, 3) +
          text(180, 22, '+  电源  −') +
          text(102, 65, 'Ag', pine) +
          text(293, 65, 'Cu', clay) +
          text(84, 157, '效率 100%') +
          text(276, 157, '效率 80%')
      )
    case 'C13-2_1':
      return frame(
        193,
        '某元素前四级电离能的柱形图，依次为 738、1451、7733、10543 kJ/mol',
        text(12, 18, '电离能 / (kJ·mol⁻¹)', ink, 'start', 13) +
          path('M25 155H338', ink, 1.2) +
          [738, 1451, 7733, 10543]
            .map(
              (v, i) =>
                rect(45 + 78 * i, 155 - v / 95, 37, v / 95, pine) +
                text(63 + 78 * i, 148 - v / 95, v) +
                text(63 + 78 * i, 178, ['I₁', 'I₂', 'I₃', 'I₄'][i])
            )
            .join('')
      )
    case 'C15-2_1':
      return cell('mixed')
    case 'C15-4_3':
      return cell('body')
    case 'C26-1_3':
      return cell('oxide')
    case 'C24-1_3':
      return frame(
        164,
        '含亚铁离子的锌浸出液依次加入过氧化氢和氧化锌，过滤分出滤液与滤渣',
        box(4, 57, 78, '浸出液') +
          box(115, 57, 60, '氧化') +
          box(203, 57, 85, '调节 pH') +
          arrow(82, 73, 115, 73) +
          arrow(175, 73, 203, 73) +
          text(145, 22, 'H₂O₂', pine) +
          text(246, 22, 'ZnO', pine) +
          arrow(145, 29, 145, 57) +
          arrow(246, 29, 246, 57) +
          arrow(288, 73, 320, 73) +
          text(335, 78, '过滤') +
          arrow(335, 57, 335, 36) +
          text(335, 24, '滤液') +
          arrow(335, 88, 335, 122) +
          text(335, 144, '滤渣') +
          text(10, 116, 'Fe²⁺ 0.20 mol', ink, 'start', 13)
      )
    case 'C24-3_2':
      return frame(
        159,
        '每小时新鲜进料 90 mol，分离器回收 75% 产品，余料中 40% 返回入口',
        text(7, 23, '新鲜料', ink, 'start') +
          text(7, 44, '90 mol/h', pine, 'start') +
          arrow(71, 32, 130, 32) +
          box(130, 16, 81, '分离器') +
          arrow(211, 32, 268, 32) +
          text(312, 37, '产品 75%') +
          arrow(170, 48, 170, 84) +
          text(180, 71, '未回收部分', ink, 'start', 13) +
          dot(170, 89, ink, 4) +
          arrow(175, 89, 268, 89) +
          text(312, 94, '排出') +
          path('M170 94v33H96') +
          arrow(96, 127, 96, 33) +
          dot(96, 32, ink, 4) +
          text(135, 149, '余料的 40% 返回', pine)
      )
    case 'C25-1_3': {
      const tube = (x, name, fill) => {
        const glass = 'M' + x + ' 58v33q0 20 20 20t20 -20V58'
        let s = path(glass, ink, 18) + path(glass, fill, 15) + text(x + 20, 140, name)
        for (let j = 0; j < 4; j++) for (const i of [0, 40]) s += dot(x + i, 61 + 11 * j, 'white', 3.9, grid)
        for (const [dx, y] of [
          [5, 104],
          [14, 110],
          [25, 110],
          [35, 104],
        ])
          s += dot(x + dx, y, 'white', 3.9, grid)
        return s + rect(x - 11, 46, 22, 7, ink, ink, 1) + rect(x + 29, 46, 22, 7, ink, ink, 1)
      }
      return frame(
        170,
        '接入称量装置后，气体依次经过反应瓶、干燥管、碱石灰吸收管和防护管',
        text(13, 18, '反应阶段 · 气流从左向右', ink, 'start', 13) +
          arrow(6, 41, 34, 41) +
          path('M34 41V72M53 70V33H108V46M148 46V33H198V46M238 46V33H288V46M328 46V33') +
          path('M28 54V69L12 112H74L58 69V54Z') +
          rect(25, 52, 36, 6, ink) +
          path('M24 87H62', pine, 2) +
          text(43, 140, '反应瓶') +
          tube(108, '干燥管', pale) +
          tube(198, '吸收管', '#f9e9dd') +
          tube(288, '防护管', pale) +
          arrow(328, 33, 355, 33) +
          text(218, 161, '称量', clay, 'middle', 13)
      )
    }
    default:
      return ''
  }
}
;
// practicals-chemistry.js
'use strict'

// 课标实验 22—39。每个实例保存自己的实验条件与观察记录，只在取得指定证据后上报。
function setupChemistryPractical(el, index, saved = labLog(index).live, replacing = false) {
  const ink = '#1b3536',
    green = '#106a60',
    orange = '#c45933',
    gray = '#57716d',
    stroke = '#bbd0cb'
  const clear = '#e4f2f4',
    blue = '#a5d7ee',
    pink = '#f2a8bd',
    gold = '#f4dc93'
  const fixed = (v, n = 2) => Number(v).toFixed(n)
  const join = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('')
  const text = (x, y, label, c = ink, size = 14, align = 'middle') =>
    `<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="${align}">${label}</text>`
  const path = (d, c = ink, w = 1.7, fill = 'none', dash = 'none') =>
    `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="${dash}"/>`
  const rect = (x, y, w, h, fill, edge = 'none', r = 0) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${edge}"/>`
  const circle = (x, y, r, fill, edge = 'none') =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${edge}" stroke-width="1.3"/>`
  const arrow = (x1, y1, x2, y2, c = green) =>
    path(`M${x1} ${y1}L${x2} ${y2}`, c, 1.9) +
    `<path transform="translate(${x2} ${y2}) rotate(${(Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI})" fill="${c}" d="M0 0L-8 -4V4Z"/>`
  const group = (x, y, shape) => `<g transform="translate(${x} ${y})">${shape}</g>`
  const frame = (h, alt, content) =>
    `<svg aria-label="${alt}" role="img" viewBox="0 0 320 ${h}" width="100%" xmlns="http://www.w3.org/2000/svg"><title>${alt}</title>${content}</svg>`
  const bubbles = (x, y, count) =>
    join(count, (i) => circle(x + ((i * 17) % 31) - 15, y - ((i * 23) % 47), 2 + (i % 3), '#fff', '#729ca4'))
  const beaker = (x, name, fill = clear, level = 72, extra = '') =>
    group(
      x,
      0,
      rect(-48, 144 - level, 96, level, fill) +
        path('M-56 43h7v95q0 7 7 7h84q7 0 7-7V43') +
        join(5, (i) => path('M36 ' + (61 + 16 * i) + 'h12', gray, 1)) +
        extra +
        text(0, 169, name)
    )
  const tube = (x, name, fill = clear, solid = '', level = 69, depth = 14, extra = '') => {
    const liquid = (top, c) => path(`M-21 ${top}h42V120a21 21 0 0 1-42 0Z`, 'none', 0, c)
    const sediment = solid
      ? path(
          `M-20 ${122 - depth / 2}Q0 ${128 - depth} 20 ${122 - depth / 2}L20 120a20 20 0 0 1-40 0Z`,
          stroke,
          0.5,
          solid
        ) +
        join(Math.round(depth), (i) =>
          circle(((i * 17) % 35) - 17, 115 - ((i * 23) % Math.max(depth, 1)), 1.9, solid, stroke)
        )
      : ''
    return group(
      x,
      0,
      liquid(141 - level, fill) +
        sediment +
        path('M-22 35V120a22 22 0 0 0 44 0V35M-26 35h52') +
        path('M-16 48V97', '#fff', 2.4) +
        extra +
        text(0, 163, name, ink, 13)
    )
  }
  const tubePair = (a, b, sa, sb, ca, cb, pa = '', pb = '', ea = '', eb = '') =>
    frame(
      196,
      a + '与' + b + '的实验现象',
      tube(82, a, ca, pa, 68, 20, ea) +
        tube(238, b, cb, pb, 68, 20, eb) +
        text(82, 22, '甲', gray) +
        text(238, 22, '乙', gray) +
        text(82, 185, sa, green) +
        text(238, 185, sb, green)
    )
  const splash = (amount, c) =>
    join(amount, (i) => circle(-38 + ((i * 13) % 76), 141 - ((i * 7) % 13), 2 + (i % 2), c, stroke))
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
    function update(action, initial = false) {
      const fields = values()
      snapshot = { fields: { ...fields }, action, vars: capture(), passed }
      const [image, metrics, observation, evidence, guide] = advance(fields, action)
      values()
      local('figure').innerHTML = image
      local('metrics').innerHTML = metrics
      local('findings').textContent = observation
      local('state').innerHTML =
        evidence === true || passed ? '<strong>已完成本次模拟，可继续换条件比较。</strong>' : evidence
      local('explain').querySelector('div').textContent = guide
      const completed = evidence === true && !passed
      if (completed) passed = true
      if (!initial || replacing) saveLabStep(index, snapshot)
      if (completed && !initial) {
        record()
        el.dispatchEvent(new CustomEvent('practical-complete', { bubbles: true, detail: { index } }))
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
        const y = 54 - level * 8,
          vol = (100 + 0.2 * level) * (cool ? 1 : 0.99)
        const c = (((mass * (wash ? 1 : 0.98)) / 58.5) * 1000) / vol
        const run = action === 'finish'
        if (run && !wash) measured = true
        if (run && wash && cool && !level && mass === 0.585) washed = true
        const flask =
          path(
            `M75 ${y - 2}q10 4 20 0V90L138 159Q145 173 130 173H40Q25 173 32 159L75 90Z`,
            'none',
            0,
            '#b8dce5'
          ) +
          path('M69 13H101M75 13V90L32 159Q25 173 40 173H130Q145 173 138 159L95 90V13') +
          path('M69 54H101', orange, 2) +
          text(85, 153, '100 mL') +
          path('M110 54L193 28M110 54L193 130', stroke, 1, 'none', '4 4') +
          rect(193, 28, 103, 102, 'white', stroke, 4) +
          path(`M203 ${y + 11}Q243 ${y + 39} 286 ${y + 11}V122H203Z`, green, 1.4, '#b8dce5') +
          path('M192 79H299', orange, 1.8) +
          text(244, 157, '平视凹液面') +
          text(244, 182, '放大示意', gray, 13)
        return [
          frame(197, '容量瓶与凹液面放大图，当前偏离刻线 ' + level + ' 格', flask),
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
          tubePair(
            'KSCN',
            '酸性 KMnO₄',
            a,
            b,
            k && ferric ? '#b43832' : '#e8eddb',
            m && !ferrous ? '#9f62b8' : '#ebefdf'
          ),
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
          frame(
            194,
            '两份样品，甲' + (barium ? '白色沉淀' : '无沉淀') + '，乙' + b,
            text(83, 23, '甲') +
              text(237, 23, '乙') +
              tube(83, prepared ? '过氧化氢' : '原液', clear, barium ? 'white' : '', 70, 28) +
              tube(237, prepared ? '等量水' : '原液', clear, blank ? 'white' : '', 70, blank) +
              text(83, 185, barium ? '白色沉淀' : '无沉淀', green) +
              text(237, 185, b, green)
          ),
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
          frame(
            184,
            '沉淀杯、滤纸和滤液，液相杂质为' + (ions.join('、') || '无'),
            beaker(
              69,
              f ? '固体已转移' : '反应杯',
              f ? 'white' : clear,
              75,
              !f ? splash(solids.length * 10, 'white') : ''
            ) +
              arrow(129, 85, 177, 85, f ? green : stroke) +
              path('M193 15h105l-46 44v24h-13V59Z', gray, 1.5, 'white') +
              (f ? path('M205 24H286L246 57Z', stroke, 1.4, '#e5e6de') : '') +
              path('M191 74v70h108V74') +
              rect(192, 100, 106, 43, f ? clear : 'white') +
              (a ? bubbles(245, 128, 6) : '') +
              text(245, 169, f ? '滤液' : '接收杯')
          ),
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
        const images =
          mode === 0
            ? frame(
                191,
                '镁片和铝片在稀盐酸中的早期现象',
                beaker(
                  82,
                  '镁片',
                  clear,
                  90,
                  rect(-30, 127, 60, 9, '#8cacae') + (run ? bubbles(0, 118, 13) : '')
                ) +
                  beaker(
                    237,
                    '铝片',
                    clear,
                    90,
                    rect(-30, 127, 60, 9, '#81999c', oxide ? orange : gray) +
                      (run && !oxide ? bubbles(0, 118, 4) : '')
                  ) +
                  text(82, 24, run ? '冒泡较快' : '待反应', green) +
                  text(237, 24, run ? film : '待反应', green)
              )
            : tubePair(
                mode === 1 ? 'NaBr 溶液' : 'KI 溶液',
                '等体积水',
                run ? (mode === 1 ? '橙黄色' : '棕色') : '无色',
                run ? (mode === 1 ? '浅黄绿色' : '橙黄色') : '无色',
                run ? (mode === 1 ? '#e9a547' : '#89512c') : clear,
                run ? (mode === 1 ? '#ebefac' : '#e9a547') : clear
              )
        return [
          images,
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
        const scale = Math.min(
          7.5,
          115 / Math.max(...[cur, ref].filter(Boolean).map((a) => a.cap * (1 - Math.exp(-a.k * tmax))))
        )
        const curve = (a, color, dash = '') => {
          const d = join(
            101,
            (i) =>
              (i ? 'L' : 'M') +
              (45 + 2.4 * i) +
              ' ' +
              (147 - scale * a.cap * (1 - Math.exp((-a.k * tmax * i) / 100)))
          )
          return (
            path(d, color, 2.3, 'none', dash) +
            circle(45 + (240 * a.t) / tmax, 147 - 10 * scale, 4, color, 'white')
          )
        }
        const chart = frame(
          195,
          '氧气体积随时间的曲线，两条曲线在 10 mL 处的横坐标可比较',
          arrow(45, 147, 305, 147, ink) +
            arrow(45, 147, 45, 14, ink) +
            text(7, 15, 'mL', gray, 13, 'start') +
            path('M45 ' + (147 - 10 * scale) + 'H290', gray, 1, 'none', '4 3') +
            text(31, 152 - 10 * scale, '10') +
            text(32, 152, '0') +
            join(3, (i) => text(45 + 120 * i, 166, fixed((tmax * i) / 2, 1), ink, 13)) +
            (ref ? curve(ref, orange, '4 4') : '') +
            curve(cur, green) +
            text(160, 187, '反应时间 / s') +
            text(189, 24, '当前', green) +
            text(261, 24, ref ? '对照' : '', orange)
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
        const circuit = frame(
          200,
          '锌铜电池电路图，电流计' + (!seen ? '无偏转' : reverse ? '左偏' : '右偏'),
          rect(39, 112, 242, 57, clear) +
            path('M39 89V169H281V89') +
            text(160, 156, '稀硫酸') +
            path('M76 84V40H96M120 40H244V84') +
            path(seen ? 'M96 40H120' : 'M96 40L116 24', ink, 2.4) +
            circle(163, 40, 30, 'white', ink) +
            path('M142 40Q163 13 184 40', gray, 1.4) +
            path('M163 58L' + (163 + 16 * sign) + ' ' + (sign ? 35 : 27), orange, 2.5) +
            circle(163, 58, 3, ink) +
            text(126, 64, reverse ? '+' : '−', ink, 16) +
            text(201, 64, reverse ? '−' : '+', ink, 16) +
            rect(67, 84, 18, 68, '#8fa9ae', ink) +
            rect(235, 84, 18, 68, '#c97c56', ink) +
            text(76, 191, 'Zn') +
            text(244, 191, 'Cu') +
            (seen
              ? bubbles(216, 153, 8) +
                (conventional ? arrow(225, 81, 100, 81) : arrow(100, 81, 225, 81)) +
                text(162, 103, conventional ? '约定电流' : '电子方向', green)
              : '')
        )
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
        const shapes = []
        for (const { a, b, two } of links) {
          const A = projected[a],
            B = projected[b]
          const line = (d) =>
            path('M' + A.x + ' ' + (A.y + d) + 'L' + B.x + ' ' + (B.y + d), gray, two ? 3.6 : 5)
          shapes.push({ z: (A.z + B.z) / 2, svg: two ? line(-4) + line(4) : line(0) })
        }
        for (const { x, y, z, carbon } of projected) {
          const r = (carbon ? 13 : 9) * (1 + z / 500)
          shapes.push({
            z: z + 100,
            svg:
              circle(x, y, r, carbon ? green : 'white', carbon ? ink : gray) +
              circle(x - r * 0.3, y - r * 0.3, r * 0.22, carbon ? '#6cbcab' : '#e4f1ef'),
          })
        }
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
          frame(
            214,
            names[model] + '结构模型，整体转角 ' + spin + ' 度',
            shapes
              .sort((a, b) => a.z - b.z)
              .map((x) => x.svg)
              .join('')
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
        const exp =
          test === 0
            ? tubePair(
                '乙醇溶液',
                '乙酸溶液',
                run ? '无明显气泡' : '待加入',
                run ? '有气泡' : '待加入',
                clear,
                clear,
                '',
                '',
                '',
                run ? bubbles(0, 120, 11) : ''
              )
            : test === 1
              ? frame(
                  193,
                  '氧化铜与乙醇反应前后的铜丝颜色对照',
                  tube(83, '反应前', clear) +
                    tube(237, run ? '反应后' : '待反应', clear) +
                    [83, 237]
                      .map((x, i) =>
                        group(
                          x,
                          0,
                          path('M0 10V76', orange, 4) +
                            join(5, (j) =>
                              path(
                                'M-12 ' + (78 + 8 * j) + 'q12 -6 24 0',
                                i && run ? '#b65a36' : '#222d34',
                                6
                              )
                            )
                        )
                      )
                      .join('') +
                    arrow(122, 90, 196, 90) +
                    text(83, 186, '黑色', gray) +
                    text(237, 186, run ? '红色' : '黑色', gray)
                )
              : frame(
                  182,
                  '酯化平衡及产物水洗分层示意',
                  text(89, 46, '乙酸 + 乙醇') +
                    arrow(84, 58, 84, 93) +
                    arrow(94, 93, 94, 58) +
                    text(89, 114, '乙酸乙酯 + 水') +
                    tube(241, '接收液', clear, '', 71, 18, run ? rect(-21, 57, 42, 13, gold) : '') +
                    text(240, 20, run ? '上层油状液体' : '待接收', green)
                )
        return [
          exp,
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
        const svg = frame(
          193,
          '铜电镀槽，左边是待镀件，连接电源' + (cathode ? '负' : '正') + '极',
          rect(43, 89, 234, 64, blue) +
            path('M43 64V153H277V64') +
            path('M88 63V26H232V63') +
            rect(108, 8, 104, 35, 'white', ink, 4) +
            text(160, 31, '直流电源') +
            text(84, 22, cathode ? '−' : '+', green, 18) +
            text(236, 22, cathode ? '+' : '−', green, 18) +
            rect(79, 53, 18, 36, '#cf8756', ink) +
            rect(223, 53, 18, 36, '#cf8756', ink) +
            rect(78 - d, 89, 20 + 2 * d, 47, '#b06039', ink) +
            rect(222 + d, 89, 20 - 2 * d, 47, '#b06039', ink) +
            text(88, 78, '★', ink) +
            text(160, 124, 'CuSO₄') +
            text(88, 177, '待镀片') +
            text(232, 177, '铜片')
        )
        return [
          svg,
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
        const y = (x) => 139 - 104 * u0 * Math.exp(-x / 15)
        const svg = frame(
          197,
          '负载电压随停供时间变化的模拟曲线，当前输出 ' + fixed(u, 3) + ' 伏',
          arrow(37, 139, 301, 139, ink) +
            arrow(37, 139, 37, 10, ink) +
            text(12, 16, 'V') +
            [0, 0.5, 1]
              .map(
                (v) =>
                  text(27, 144 - v * 104, v, ink, 12, 'end') +
                  path('M37 ' + (139 - v * 104) + 'h247', stroke, 1)
              )
              .join('') +
            join(5, (i) => text(39 + i * 60, 158, i * 15, gray, 12)) +
            path(`M39 ${y(0)}H279`, green, 1.6, 'none', '4 3') +
            (!supplying
              ? path(
                  join(time + 1, (i) => (i ? 'L' : 'M') + (39 + 4 * i) + ' ' + y(i)),
                  orange,
                  2.5
                )
              : '') +
            circle(39 + 4 * time, y(time), 4.4, orange, 'white') +
            text(162, 183, '停供时间 / s') +
            text(172, 22, '供给时电压基线', green, 13)
        )
        return [
          svg,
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
        const svg = frame(
          194,
          '甲乙两管溶液以红色深浅表示配离子浓度',
          text(81, 22, '甲 · 加 KSCN') +
            text(239, 22, '乙 · 水对照') +
            tube(81, fixed(10 + volume, 1) + ' mL', tint(A), '', 60 + volume * 6) +
            tube(
              239,
              fixed(10 + (control ? volume : 0), 1) + ' mL',
              tint(B),
              '',
              60 + (control ? volume * 6 : 0)
            ) +
            path('M32 106H287', ink, 1, 'none', '4 4') +
            text(160, 185, '虚线为观察高度', gray, 13)
        )
        return [
          svg,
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
        const px = 18 + burette * 3
        const fig = frame(
          225,
          '滴定管读数 ' +
            fixed(burette) +
            ' mL，锥形瓶内' +
            (ph < 8.2 ? '无色' : slight ? '浅粉红色' : '深粉色'),
          rect(70, px, 20, 109 - px, blue) +
            path('M70 12V109H90V12M68 110H92M80 111V133') +
            join(
              6,
              (i) =>
                path('M60 ' + (18 + 15 * i) + 'h10', gray, 1) + text(53, 22 + 15 * i, i * 5, gray, 12, 'end')
            ) +
            path('M66 ' + px + 'h28', orange, 2) +
            rect(66, 111, 28, 5, green) +
            (bubble && !reading ? circle(80, 124, 4, 'white', orange) : '') +
            path('M67 141V163L35 211H125L93 163V141') +
            path('M55 184H105L121 209H39Z', 'none', 0, color) +
            text(176, 22, '滴定管局部 / mL', ink, 13, 'start') +
            rect(201, 35, 81, 104, 'white', stroke) +
            // 放大图固定在当前读数附近，最小刻度 0.10 mL。
            join(4, (i) => {
              const value = (Math.floor((30 + reading) / 10) + i - 1) / 10
              const pos = 77 + i * 19 - 19 - ((30 + reading) % 10) * 1.9
              return path('M190 ' + pos + 'h34', ink, 1) + text(184, pos + 5, fixed(value, 1), ink, 13, 'end')
            }) +
            path('M226 70Q250 84 280 70V136H226Z', green, 1, clear) +
            path('M201 77H290', orange, 1.8) +
            text(223, 163, fixed(burette) + ' mL', green, 17) +
            text(223, 196, ph < 8.2 ? '无色' : slight ? '浅粉红色' : '粉红色过深', ink)
        )
        return [
          fig,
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
        const strip = (x, name, v) =>
          rect(x - 22, 20, 44, 107, '#fffdf6', stroke, 4) +
          circle(x, 81, 18, run ? tint(v) : '#efece1') +
          text(x, 151, name) +
          text(x, 174, run ? 'pH ≈ ' + fixed(v, 2) : '未点样', green)
        return [
          frame(
            202,
            'pH 试纸对照及模型估计值',
            strip(82, ['NaCl', 'Na₂CO₃', 'NaHCO₃'][salt], p) +
              strip(238, 'NaCl 对照', 7) +
              text(160, 196, '数值来自计算模型', gray, 12)
          ),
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
        const fig = frame(
          195,
          '左管加水对照，右管加入氨水，第 ' + drop + ' 阶段',
          text(80, 21, '加水对照') +
            text(240, 21, '氨水') +
            tube(80, '浅蓝色', '#b4dcee', '', 53 + drop * 5) +
            tube(240, drop > 4 ? '蓝色加深' : '浅蓝色', tint, d ? '#58afe1' : '', 53 + drop * 5, d) +
            text(80, 184, '无沉淀', green) +
            text(240, 184, d ? '浅蓝色沉淀' : '无沉淀', green)
        )
        return [
          fig,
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
        const fig = frame(
          219,
          '接收液与导管位置示意，接收后上方有机层高度为定性示意',
          path('M41 37V77L13 149Q10 157 21 157H99Q110 157 107 149L79 77V37') +
            path('M29 116H91L105 149Q108 155 99 155H20Q12 155 15 149Z', 'none', 0, '#f8e6b3') +
            rect(35, 30, 50, 12, gray) +
            path('M60 57V13H245V' + (dipped ? 125 : 59), ink, 6) +
            path('M60 57V13H245V' + (dipped ? 125 : 59), 'white', 3) +
            text(67, 105, '酯化液') +
            path('M193 61V161H299V61') +
            rect(194, 105, 104, 55, clear) +
            (height ? rect(194, 105 - height, 104, height, gold) : '') +
            (dipped ? path('M245 103V126', orange, 4) : run ? circle(245, 70, 4, green) : '') +
            (run && liquid === 1 ? bubbles(241, 157, 5) : '') +
            arrow(124, 36, 173, 36) +
            text(149, 58, '馏出物', gray, 13) +
            text(57, 184, '反应端') +
            text(246, 184, ['水', '饱和碳酸钠', '强碱处理'][liquid]) +
            text(160, 211, '有机层以淡黄色标示 · 实际为无色', gray, 13)
        )
        return [
          fig,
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
          tubePair(
            added ? '乙醛样品' : '新制试剂',
            added ? '乙醇样品' : '新制试剂',
            a,
            b,
            interfere ? blue : clear,
            interfere ? blue : clear,
            interfere ? '' : heated ? '#b4472d' : '#4fa9e0',
            interfere ? '' : heated ? '#343337' : '#4fa9e0'
          ),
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
        const img = cold
          ? tubePair(
              '检验淀粉',
              '检验还原糖',
              a,
              b,
              i2 ? (starch ? '#233e81' : gold) : clear,
              copper && !neutral ? blue : clear,
              '',
              copper && neutral ? (sugar ? '#bd522d' : '#383e3e') : ''
            )
          : frame(
              193,
              '水解样品冷却后分别检验淀粉和还原糖',
              beaker(68, '酸性水解液', '#e7e8db', 70) +
                path('M119 94H162V44H207M162 94V132H207', gray) +
                text(259, 49, '甲 · 碘液') +
                text(259, 137, '乙 · 铜试剂') +
                text(216, 93, '冷却分样', green)
            )
        return [
          img,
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
  const ink = '#1b3536',
    teal = '#106a60',
    rust = '#c45933',
    gold = '#ffd16f',
    sea = '#7dd0bf',
    paper = '#fffdf4',
    grid = '#c8dad6',
    blue = '#39749c',
    gray = '#516f70',
    light = '#def0e9'
  const { PI, abs, cos, sin, sqrt, min, max, atan2, hypot, round, exp } = Math
  const fmt = (v, n = 2) => String(+v.toFixed(n)),
    rad = (x) => (x * PI) / 180
  const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('')
  const rect = (x, y, w, h, fill = paper, border = ink, r = 3) =>
    '<rect x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '" rx="' +
    r +
    '" fill="' +
    fill +
    '" stroke="' +
    border +
    '" stroke-width="1.5"/>'
  const line = (x, y, X, Y, c = ink, w = 2, d = '') =>
    '<line x1="' +
    x +
    '" y1="' +
    y +
    '" x2="' +
    X +
    '" y2="' +
    Y +
    '" stroke="' +
    c +
    '" stroke-width="' +
    w +
    '" stroke-dasharray="' +
    d +
    '"/>'
  const path = (d, c = ink, w = 2, fill = 'none') =>
    '<path d="' +
    d +
    '" stroke="' +
    c +
    '" stroke-width="' +
    w +
    '" fill="' +
    fill +
    '" stroke-linejoin="round"/>'
  const dot = (x, y, r = 4, c = teal, border = ink) =>
    '<circle cx="' +
    x +
    '" cy="' +
    y +
    '" r="' +
    r +
    '" fill="' +
    c +
    '" stroke="' +
    border +
    '" stroke-width="1.4"/>'
  const text = (x, y, s, c = ink, size = 13, anchor = 'middle') =>
    '<text x="' +
    x +
    '" y="' +
    y +
    '" fill="' +
    c +
    '" font-size="' +
    size +
    '" text-anchor="' +
    anchor +
    '" font-weight="550">' +
    s +
    '</text>'
  const arrow = (x, y, X, Y, c = rust, w = 2.5) => {
    const a = atan2(Y - y, X - x),
      f = (sign) => [X - 8 * cos(a + sign * 0.48), Y - 8 * sin(a + sign * 0.48)].join(' ')
    return line(x, y, X, Y, c, w) + path('M' + f(-1) + 'L' + X + ' ' + Y + 'L' + f(1), c, w)
  }
  const svg = (body, title, h = 190) =>
    '<svg viewBox="0 0 360 ' + h + '" role="img" aria-label="' + title + '">' + body + '</svg>'
  const lcd = (x, y, w, label) =>
    rect(x, y, w, 28, ink, ink, 4) + text(x + w / 2, y + 19, label, '#d4fff3', 14)
  const cart = (x, y, c, label) =>
    rect(x - 22, y - 21, 44, 20, c) +
    dot(x - 13, y, 5, ink) +
    dot(x + 13, y, 5, ink) +
    text(x, y - 6, label, ink, 12)
  const dash = (x, y, X, Y, c = gray) => line(x, y, X, Y, c, 1.4, '4 4')
  const rail = (y = 123) => rect(12, y, 336, 8, '#b3c8c3') + line(21, y + 13, 339, y + 13, gray, 1)
  const weight = (x, y, v) => rect(x - 19, y, 38, 19, gold) + text(x, y + 14, v, ink, 11)
  const railTop = (x, y, w) => rect(x, y, w, 7, ink)
  const zigzag = (x, y, h) =>
    path(
      'M' +
        x +
        ' ' +
        y +
        'v6' +
        times(18, (i) => 'l' + (i ? (i % 2 ? -16 : 16) : 8) + ' ' + (h - 14) / 18) +
        'l8 2v6',
      teal,
      2.4
    )
  function tickBar(x, y, w, n, step = 5) {
    return (
      rect(x, y, w, 21, '#fff5cd', gray, 1) +
      times(n + 1, (i) => line(x + (i * w) / n, y, x + (i * w) / n, y + (i % step === 0 ? 13 : 6), gray, 1))
    )
  }
  function dial(x, y, r, p, labels, unit = '') {
    const pos = (t, l) => [x - l * cos(PI * (0.16 + 0.68 * t)), y - l * sin(PI * (0.16 + 0.68 * t))]
    let g = rect(x - r - 6, y - r - 6, 2 * r + 12, r + 17, paper, ink, 8)
    for (let i = 0; i <= 30; i++)
      g += line(...pos(i / 30, r - 4), ...pos(i / 30, r - (i % 5 ? 9 : 13)), gray, 1.4)
    for (const [t, s] of labels) g += text(...pos(t, r - 25), s, gray, 12)
    g +=
      text(x - r * 0.64, y + 3, unit, teal, 12) + line(x, y, ...pos(p, r - 7), rust, 2.6) + dot(x, y, 4, ink)
    return g
  }
  const chart = (xname, yname, pts, xmax, ymax, neg = false, curve = []) => ({
    xname,
    yname,
    pts,
    xmax,
    ymax,
    neg,
    curve,
  })
  function plot({ xname, yname, pts, xmax, ymax, neg, curve }) {
    const base = neg ? 83 : 134,
      hi = neg ? 55 : 103,
      x = (t) => 48 + (293 * t) / xmax,
      y = (v) => base - (v / ymax) * hi
    const tick = (v) => (abs(v) < 0.01 && v !== 0 ? v.toExponential(1) : fmt(v, 3))
    let g = text(10, 15, yname, teal, 13, 'start') + text(347, 170, xname, teal, 13, 'end')
    for (let i = 0; i <= 4; i++) {
      let xx = x((xmax * i) / 4),
        val = ymax * (neg ? i / 2 - 1 : i / 4),
        yy = y(val)
      g += line(xx, 28, xx, y(neg ? -ymax : 0), grid, 1) + line(48, yy, 341, yy, grid, 1)
      if (i % 2 === 0)
        g += text(40, yy + 4, tick(val), gray, 12, 'end') + text(xx, 153, tick((xmax * i) / 4), gray, 12)
    }
    g += line(48, base, 344, base, gray, 1.5) + line(48, 27, 48, y(neg ? -ymax : 0), gray, 1.5)
    if (curve.length > 1)
      g += path(curve.map(([a, b], i) => (i ? 'L' : 'M') + x(a) + ' ' + y(b)).join(' '), teal, 2)
    for (const [a, b] of pts) g += dot(x(a), y(b), 3.8, rust, paper)
    return svg(g, '实验图像，横轴 ' + xname + '，纵轴 ' + yname, 178)
  }
  const range = (key, title, v, lo, hi, step, unit = '') => ({ key, title, v, lo, hi, step, unit })
  const choice = (key, title, opts, v = 0) => ({ key, title, opts, v })
  const task = (ask, ans, hint, reason, tol = 0.005) => ({ ask, ans, hint, reason, tol })
  const sample = (n, f) => Array.from({ length: n }, (_, i) => f(i))
  const meter = (x, y, name, color = teal) => dot(x, y, 15, paper, color) + text(x, y + 5, name, color, 15)
  const resistor = (x, y, label, c = gold) => rect(x - 23, y - 7, 46, 14, c) + text(x, y - 14, label, ink, 12)
  function circuit(tag, u, i, res, external = false) {
    const j = external ? 67 : 117
    return (
      path('M32 92V49H319V152H32V109') +
      line(18, 92, 46, 92, ink, 3) +
      line(24, 109, 40, 109, ink, 3) +
      text(17, 83, '+', rust) +
      path('M' + j + ' 49V99H272V49', blue, 1.8) +
      dot(j, 49, 3, blue) +
      dot(272, 49, 3, blue) +
      meter(197, 99, 'V', blue) +
      meter(91, 49, 'A') +
      resistor(197, 49, tag) +
      resistor(197, 152, res, sea) +
      arrow(175, 177, 207, 149, gray, 2) +
      lcd(46, 4, 92, i) +
      lcd(225, 84, 81, u)
    )
  }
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
        let g =
          rail(78) +
          cart(89 + (222 * (cx(18 * p) - 23)) / 314, 73, sea, '小车') +
          rect(15, 26, 48, 45, ink) +
          text(39, 53, '50 Hz', paper, 11) +
          rect(11, 105, 338, 35, paper, gray, 1) +
          tickBar(23, 148, scale * 5 * Math.floor(X(18) / 5), Math.floor(X(18) / 5), 2)
        for (let i = 0; i <= 18 * p; i++) g += dot(cx(i), 123, i === n ? 4 : 1.8, i === n ? rust : teal)
        for (const [i, t] of [
          [L, 'A'],
          [n, 'B'],
          [H, 'C'],
        ])
          g += text(cx(i), 102, t, i === n ? rust : teal, 13)
        g += text(180, 184, '纸带放大示意 · 每小格 5 mm', gray, 12)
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
        let g =
          railTop(34, 15, 166) +
          rect(45, 22, 8, 154, gray) +
          railTop(24, 175, 200) +
          zigzag(136, 22, y - 22) +
          rect(235, 22, 31, 140, '#fff4cf', gray) +
          times(
            21,
            (i) =>
              line(235, 22 + i * 7, i % 5 ? 243 : 251, 22 + i * 7, gray, 1) +
              (i % 5 ? '' : text(279, 26 + i * 7, i, gray, 12))
          ) +
          dash(157, 106, 231, 106) +
          text(314, 110, '原长', gray, 12) +
          arrow(136, y, 232, y) +
          text(251, 14, 'cm', gray, 12)
        if (m) g += weight(136, y + 2, m + ' g')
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
      goal: '虚线构成平行四边形。两把测力计共同把结点拉到橙点，单独拉动第三把表，让青色圆环与橙点重合。',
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
          F = hypot(X, Y) / 16,
          x = 105,
          y = 94
        let g =
          rect(22, 78, 10, 32, ink) + path('M32 94Q60 89 105 94', gray, 5) + text(54, 71, '橡皮条', gray, 12)
        for (const [[u, v], [m, n], t] of [
          [A, B, 'F₁'],
          [B, A, 'F₂'],
        ]) {
          g +=
            arrow(x, y, x + u, y + v, blue) +
            dash(x + u, y + v, x + u + m, y + v + n) +
            text(x + u + 11, max(15, min(182, y + v + (t === 'F₁' ? -6 : 16))), t, blue, 13)
        }
        g +=
          arrow(x, y, x + X, y + Y, rust) +
          dot(x + X, y + Y, 4, rust) +
          dot(x + (X * pull) / F, y + (Y * pull) / F, 8, 'none', teal) +
          dot(x, y, 3, ink) +
          text(77, 110, 'O', gray) +
          dash(83, 104, 101, 95) +
          lcd(261, 12, 85, pull.toFixed(1) + ' N') +
          text(303, 54, '单力表', gray, 12)
        return {
          g,
          values: [
            ['力 F₁', a + ' N'],
            ['力 F₂', b + ' N'],
            ['两次拉动', abs(pull - F) <= 0.06 ? '结点重合' : pull > F ? '单力过大' : '单力不足'],
          ],
          note: '两次都沿合力方向比较，在同一比例尺下看端点是否重合。只有两力方向相同，合力大小才等于两个示数之和。',
          q: task(
            '两拉力的合力大小是多少（N，保留一位小数）？',
            F,
            '调节单力表直到结点重合，或按平行四边形求对角线长。',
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
          x = 0.18 * a,
          cx = 45 + 190 * x * p * p
        let g =
          rail(126) +
          cart(cx, 121, sea, fmt(M) + ' kg') +
          arrow(cx + 23, 108, cx + 42 + 22 * F, 108) +
          tickBar(45, 150, 228, 24) +
          lcd(22, 14, 111, fmt(F) + ' N') +
          lcd(217, 14, 117, (0.6 * p).toFixed(2) + ' s') +
          text(45, 183, '0', gray, 12) +
          text(235, 183, '1 m', gray, 12)
        if (drag) g += arrow(cx - 20, 108, cx - 40, 108, blue)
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
          V = (i) => (X(i + 1) - X(i - 1)) / 0.04,
          Y = (i) => 15 + 215 * X(i)
        let g =
          rect(37, 8, 45, 157, paper, gray) +
          times(19, (i) =>
            i <= 18 * p ? dot(59, Y(i), i === a || i === b ? 3.5 : 1.5, i === a || i === b ? rust : ink) : ''
          ) +
          weight(59, Y(18 * p) + 4, '重物') +
          text(219, 26, '前一点　 中心点　 后一点', gray, 13) +
          text(223, 165, '纵向读数 / mm', gray)
        for (const [i, y, c] of [
          [a, 63, 'A'],
          [b, 119, 'B'],
        ]) {
          g +=
            dash(66, Y(i), 108, y) +
            text(115, y + 5, c, rust, 15) +
            times(3, (j) => text(155 + j * 68, y + 5, fmt(1000 * X(i - 1 + j), 3), teal, 13))
        }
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
          Y = (t) => tilt * 0.5 * t + 4.9 * t * t,
          pt = (t) => [38 + 131 * X(t), 23 + 131 * Y(t)]
        let g =
          path('M4 8Q18 23 38 23', gray, 5) +
          line(38, 23, 346, 23, gray, 1) +
          line(38, 23, 38, 179, gray, 1) +
          text(338, 15, 'x', gray) +
          text(23, 175, 'y', gray)
        g += path(
          sample(41, (i) => pt((i * T * p) / 10))
            .map(([x, y], i) => (i ? 'L' : 'M') + x + ' ' + y)
            .join(' '),
          teal,
          2
        )
        for (let i = 0; i <= 4 * p; i++) {
          const [x, y] = pt(i * T)
          g += dash(x, 23, x, y) + dash(38, y, x, y) + dot(x, y, 3, paper)
        }
        g += dot(...pt(4 * T * p), 5, gold) + text(50, 177, '每格时间 ' + ms + ' ms', gray, 12, 'start')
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
          t = 2 * PI * p + 0.58,
          x = 108 + 2.35 * r * cos(t),
          y = 94 + 2.35 * r * sin(t)
        const g =
          dot(108, 94, 83, paper, gray) +
          times(24, (i) =>
            line(
              108 + 76 * cos((i * PI) / 12),
              94 + 76 * sin((i * PI) / 12),
              108 + 82 * cos((i * PI) / 12),
              94 + 82 * sin((i * PI) / 12),
              gray,
              1.3
            )
          ) +
          line(108, 94, x, y, gray, 4) +
          dot(108, 94, 5, blue) +
          dot(x, y, 6 + m / 35, gold) +
          arrow(x, y, 108 + 5 * cos(t), 94 + 5 * sin(t)) +
          text(276, 41, '拉力传感器', gray) +
          lcd(220, 52, 112, fmt(F, 3) + ' N') +
          text(276, 115, '角速度', gray) +
          text(276, 138, fmt(ω, 3) + ' rad/s', teal, 15)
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
        let g =
          path('M35 95V39H107M35 111V154H309V108M309 92V39H161M107 78H77V154') +
          line(19, 95, 51, 95, ink, 3) +
          line(26, 111, 44, 111, ink, 3) +
          text(18, 81, '+', rust) +
          text(18, 132, '6 V', teal, 12) +
          line(161, 39, 107, mode ? 78 : 39, rust, 3) +
          dot(107, 39, 3) +
          dot(107, 78, 3) +
          dot(161, 39, 3) +
          resistor(230, 39, R + ' kΩ') +
          line(288, 92, 330, 92, ink, 4) +
          line(288, 108, 330, 108, ink, 4) +
          meter(180, 154, 'A') +
          text(180, 181, '充电取正', gray, 12) +
          lcd(123, 86, 108, fmt(i(t), 3) + ' mA') +
          text(276, 70, C + ' μF', teal, 13)
        if (abs(i(t)) > 0.001) g += arrow(mode ? 215 : 275, 154, mode ? 275 : 215, 154, teal)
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
          g =
            rect(25, 52, 196, 86, '#e4efed', ink, 2) +
            line(25, 95, 224, 95) +
            line(74, 65, 74, 95) +
            text(74, 48, '0') +
            line(152, 95, 152, 124) +
            text(152, 153, '0.5', gray, 13) +
            path('M205 54L240 28H335V162H240L205 138Z', ink, 2, '#bcd6d1') +
            times(13, (j) => {
              const y = 95 + 9 * (j - 6),
                t = tick + 6 - j
              return (
                line(211, y, t % 5 ? 238 : 262, y, ink, 1.5) + (t % 5 ? '' : text(285, y + 4, t, ink, 13))
              )
            }) +
            line(166, 95, 258, 95, rust, 2) +
            text(122, 25, '固定套筒 / mm', gray, 13) +
            text(276, 182, '每格 0.01 mm', gray, 12)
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
          g =
            rect(14, 32, 332, 58, paper) +
            times(
              14,
              (j) =>
                line(14 + j * 24, 90, 14 + j * 24, 65, gray, 1.4) + text(14 + j * 24, 56, j + 10, ink, 12)
            ) +
            rect(start - 10, 90, 238, 50, light) +
            times(
              11,
              (j) =>
                line(start + j * 21.6, 90, start + j * 21.6, 114, j === n ? rust : gray, 1.5) +
                text(start + j * 21.6, 131, j, ink, 12)
            ) +
            line(start + n * 21.6, 69, start + n * 21.6, 114, rust, 2.2) +
            text(75, 20, '主尺 / mm', gray) +
            text(183, 169, '10 分度游标 · 10 格长 9 mm', teal)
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
          g =
            rect(17, 78, 325, 56, '#fff1c6', gray) +
            times(
              51,
              (j) =>
                line(28 + j * 6, 78, 28 + j * 6, j % 5 ? 89 : 102, gray, 1.1) +
                (j % 5 ? '' : text(28 + j * 6, 123, j, ink, 12))
            ) +
            rect(28 + 6 * a, 49, 6 * 39.5, 11, sea, ink, 2) +
            dash(28 + 6 * a, 60, 28 + 6 * a, 88, rust) +
            dash(28 + 6 * b, 60, 28 + 6 * b, 88, rust) +
            text(180, 169, '最小分度 1 mm', teal)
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
          g: circuit('金属丝', U.toFixed(3) + ' V', I.toFixed(4) + ' A', '变阻器', !!mode),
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
        let g =
          dial(112, 152, 99, p, labels, Ω ? 'Ω' : gear === 3 ? 'V' : 'mA') +
          path('M79 163V180H245V113', rust, 2.5) +
          path('M152 163V172H319V113', ink, 2.5)
        g += text(282, 42, '表笔端', gray) + dot(245, 108, 4, rust) + dot(319, 108, 4, ink)
        if (link === 0) g += line(245, 108, 319, 108, gray, 4) + text(282, 90, '短接', gray)
        else if (link === 1) g += line(245, 108, 319, 108) + resistor(282, 108, '元件' + '甲乙丙'[obj])
        else
          g +=
            text(282, 89, link === 2 ? '并联' : '串联', gray) +
            rect(252, 100, 59, 17, light) +
            text(281, 113, '直流', teal, 11)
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
        const g =
          path('M36 88V38H324V153H36V108') +
          line(18, 88, 54, 88, ink, 3) +
          line(25, 108, 47, 108, ink, 3) +
          text(20, 73, '+', rust) +
          path('M93 38V153', blue) +
          meter(93, 95, 'V', blue) +
          meter(199, 38, 'A') +
          resistor(202, 153, R + ' Ω') +
          arrow(181, 181, 213, 149, teal) +
          lcd(138, 68, 102, U.toFixed(4) + ' V') +
          lcd(138, 101, 102, I.toFixed(4) + ' A') +
          dot(93, 38, 3, blue) +
          dot(93, 153, 3, blue)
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
        const gate = (a) =>
          rect(a - 4, 37, 8, 90, '#acceca') +
          rect(a - 13, 35, 26, 11, ink) +
          line(a - 11, 54, a + 11, 54, rust, 2)
        let g =
          rail(127) +
          gate(106) +
          gate(250) +
          text(106, 26, '光电门 1', gray, 12) +
          text(250, 26, '光电门 2', gray, 12)
        for (const [cx, c, V, label] of [
          [x, gold, t < 0 ? v : u, '甲'],
          [y, sea, t < 0 ? 0 : w, '乙'],
        ]) {
          g += cart(cx, 122, c, label) + rect(cx - 3, 53, 6, 48, gray)
          if (abs(V) > 0.00001)
            g += arrow(cx, 87, cx + Math.sign(V) * min(22, 10 + abs(V) * 9), 87, label === '甲' ? rust : teal)
        }
        const gateTime = (V) => (abs(V) < 1e-6 ? '静止' : fmt(20 / abs(V), 2) + ' ms')
        const before = (m * v) / 1000,
          delta = (m * v * v - m * u * u - M * w * w) / 2000
        return {
          g: g + text(180, 168, '挡光条 20 mm · 向右为正', gray),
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
          a = A * sin(2 * PI * p),
          r = 145 * L
        const x = 128 + r * sin(a),
          y = 20 + r * cos(a),
          g =
            railTop(52, 12, 152) +
            dash(128, 18, 128, 177) +
            path(
              sample(41, (i) => [128 + r * sin(A * (i / 20 - 1)), 20 + r * cos(A * (i / 20 - 1))])
                .map(([u, v], i) => (i ? 'L' : 'M') + u + ' ' + v)
                .join(' '),
              gray,
              1.5
            ) +
            line(128, 20, x, y) +
            dot(x, y, 9, gold) +
            dot(128, 20, 4, ink) +
            lcd(221, 59, 119, t.toFixed(2) + ' s') +
            text(280, 43, '累计秒表', gray) +
            text(280, 113, n + ' 个周期', teal)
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
          x = 142,
          z = x + shift,
          trueZ = x + d,
          ok = abs(d - shift) <= 0.27
        const pin = (a, b, c) => dot(a, b, 4, paper, c) + dot(a, b, 1.5, c, c)
        let g =
          rect(14, 60, 332, 65, '#cbe9ed', blue, 1) +
          text(314, 97, '玻璃', blue, 13) +
          dash(x, 7, x, 125) +
          dash(trueZ, 60, trueZ, 183) +
          line(x - u * 52, 8, x, 60, teal, 2.3) +
          line(x, 60, trueZ, 125, teal, 2.3) +
          dash(trueZ, 125, trueZ + u * 55, 180, teal) +
          line(z, 125, z + u * 55, 180, ok ? teal : rust, 2) +
          dash(x, 60, z, 125, ok ? teal : rust)
        for (const b of [17, 46])
          g += pin(x - u * b, 60 - b, teal) + pin(z + u * b, 125 + b, ok ? teal : rust)
        g +=
          text(36, 96, ok ? '已对齐' : '针像', ok ? teal : rust, 13) +
          text(297, 27, '入射 ' + i + '°', teal) +
          text(59, 164, '出射侧', gray)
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
      goal: '以左侧橙线为第 1 条亮纹，调节右测量线到第 N 条中心。改变缝距和屏距，比较测量头的读数。',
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
        let g = rect(13, 35, 334, 75, '#12272b', ink) + rect(13, 121, 334, 26, '#fff4cf', gray)
        for (let i = 0; i < 331; i++) {
          const s = cos((PI * (i - 16)) / (dx * unit)) ** 2
          g +=
            '<rect x="' +
            (15 + i) +
            '" y="39" width="1.1" height="67" fill="' +
            c +
            '" opacity="' +
            s.toFixed(3) +
            '"/>'
        }
        g += times(
          25,
          (i) =>
            line(31 + i * unit, 121, 31 + i * unit, i % 2 ? 129 : 135, gray, 1) +
            (i % 4 ? '' : text(31 + i * unit, 145, i, gray, 11))
        )
        for (const [i, z] of [
          [1, 31],
          [n, 31 + D * unit],
        ])
          g +=
            line(z, 29, z, 128, gold, 1.8) +
            text(z + (D * unit < 19 ? (i === 1 ? -6 : 6) : 0), 22, i, rust, 13)
        g += text(321, 172, 'mm', gray) + text(131, 173, '测量头分辨率 0.01 mm', gray)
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
          x = move === 1 ? 39 : move === 0 ? 10 + 60 * p : 70 - 60 * p
        let g =
          rect(x, 65, 45, 33, pole ? rust : blue) +
          rect(x + 45, 65, 45, 33, pole ? blue : rust) +
          text(x + 22, 87, pole ? 'N' : 'S', paper, 15) +
          text(x + 57, 87, pole ? 'S' : 'N', paper, 15)
        g +=
          path('M143 114V172H308V131M202 114V154H279V131', gray, 2) +
          times(
            7,
            (j) =>
              '<ellipse cx="' +
              (144 + 10 * j) +
              '" cy="82" rx="10" ry="37" stroke="#a45533" stroke-width="3" fill="none"/>'
          ) +
          dial(
            284,
            120,
            60,
            0.5 + I / 10,
            [
              [0, '−5'],
              [0.5, 0],
              [1, 5],
            ],
            'mA'
          ) +
          text(170, 28, '20 匝', gray) +
          text(280, 40, leads ? '已反接' : '已正接', gray)
        if (move !== 1) g += arrow(move ? 94 : 23, 38, move ? 23 : 94, 38)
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
        let g =
          rect(98, 23, 164, 144, '#99adaa', ink, 10) +
          rect(124, 49, 112, 92, '#f4faf6', ink, 6) +
          path('M99 45H42V144H99M261 45H318V144H261', gray) +
          meter(42, 95, '∿') +
          meter(318, 95, 'V') +
          text(47, 25, U + ' V', teal, 15) +
          text(313, 25, fmt(V, 3) + ' V', rust, 14)
        for (const [x, N, c] of [
          [94, a, teal],
          [232, b, rust],
        ])
          g +=
            times(N / 25, (j) => rect(x, 44 + j * 8, 34, 6, c, ink, 2)) +
            text(x + 17, 185, N + ' 匝', gray, 12)
        g += text(180, 89, '交流', teal) + text(180, 109, '50 Hz', gray)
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
        let g =
          path('M98 17V170M98 94H195M169 131H195') +
          text(98, 14, '+6 V', rust) +
          line(84, 170, 112, 170) +
          line(89, 176, 107, 176) +
          line(94, 182, 102, 182) +
          path('M195 66L263 112L195 158Z', ink, 2, light) +
          text(207, 99, logic ? '−' : '+') +
          text(207, 136, logic ? '+' : '−') +
          line(263, 112, 303, 112) +
          dot(314, 111, 21, on ? gold : '#b5c5c6') +
          text(314, 116, on ? '亮' : '灭', ink) +
          text(315, 151, '灯塔', gray) +
          text(163, 148, fmt(threshold) + ' V', gray) +
          dot(98, 94, 3, teal) +
          text(144, 84, fmt(U) + ' V', teal)
        for (const [y, isLight] of [
          [51, flip],
          [137, !flip],
        ]) {
          g +=
            rect(89, y - 18, 18, 36, isLight ? gold : sea) +
            text(119, y + 3, isLight ? '光敏' : '定值', gray, 12, 'start')
          if (isLight) g += arrow(42, y - 21, 80, y - 6, rust) + arrow(42, y - 4, 80, y + 11, rust)
        }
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
              return (i ? 'L' : 'M') + (180 + u * cos(t)) + ' ' + (94 + u * sin(t))
            }).join(' ') + 'Z'
          )
        }
        let g = rect(30, 4, 300, 180, '#e7f6f9', gray) + path(edge(0), teal, 1.8, '#a6ddd0'),
          count = 0
        for (let i = -9; i <= 9; i++)
          for (let j = -7; j <= 7; j++) {
            let inside = 0
            for (let a = 0; a < 6; a++)
              for (let b = 0; b < 6; b++) {
                const x = i + (a - 2.5) / 6,
                  y = j + (b - 2.5) / 6
                if (hypot(x, y) <= R(atan2(y, x)) + dr) inside++
              }
            if (inside >= 18) {
              count++
              if (!mark) g += dot(180 + i * cell, 94 + j * cell, 1.4, teal, teal)
            }
          }
        g +=
          times(26, (i) => line(30 + i * cell, 4, 30 + i * cell, 184, '#6faaa5', 0.6)) +
          times(16, (i) => line(30, 4 + i * cell, 330, 4 + i * cell, '#6faaa5', 0.6)) +
          path(edge(dr), rust, 1.7)
        const ans = (1e7 * V) / count
        return {
          g,
          values: [
            ['溶液体积', '1/' + N + ' mL'],
            ['方格面积', '1 cm²'],
            ['估算格数', count + ' 格'],
          ],
          note:
            '绿色为实际油膜，橙线为描边。每格覆盖一半及以上记 1 格，其余舍去。' +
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
          P = (4200 * T) / (300 * V),
          x = 279 - v * 5
        let g =
          rect(65, 58, 215, 75, paper, ink) +
          rect(x, 62, 277 - x, 67, T > 305 ? '#ffd8c6' : '#cbeaed', 'none') +
          rect(13, 88, x - 10, 12, '#a1b9b6') +
          rect(x - 8, 58, 10, 75, ink) +
          rect(8, 69, 10, 53, gray) +
          path('M280 95H320V42', teal, 6) +
          lcd(208, 15, 132, fmt(P, 2) + ' kPa') +
          text(312, 121, '2 mL', teal) +
          times(
            21,
            (i) =>
              line(279 - 10 * i, 133, 279 - 10 * i, i % 5 ? 143 : 151, gray, 1.2) +
              (i % 5 ? '' : text(279 - 10 * i, 165, i * 2, gray, 12))
          ) +
          times(25, (i) =>
            dot(
              x + 8 + ((5 * v - 18) * ((i * 29) % 67)) / 67,
              69 + (52 * ((i * 37) % 61)) / 61,
              1.8,
              teal,
              'none'
            )
          ) +
          text(178, 185, '注射器刻度 / mL', gray, 12)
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
      figure.innerHTML = svg(view.g, lab.instrument + ' 仪器示意')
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
      $('.ph-plot').innerHTML = view.chart ? plot(view.chart) : ''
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
// 题号对应 data/papers。仅重绘已知条件，未知量不按图量取。
function examVisualP(item) {
  const k = '#193b3c',
    g = '#09685d',
    o = '#ac4520',
    w = '#fff',
    b = '#dff2ed',
    p = '#fcede4',
    m = '#718a85'
  const l = (d, c = k, z = 1.8, f = 'none', dash = 'none') =>
    `<path d="${d}" stroke="${c}" stroke-width="${z}" stroke-linecap="round" stroke-linejoin="round" fill="${f}" stroke-dasharray="${dash}"/>`
  const t = (x, y, a, c = k) =>
    `<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-size="13">${a}</text>`
  const d = (a) => l(a, m, 1.2, 'none', '4 4')
  const r = (x, y, u, v, c = b, s = g) =>
    `<rect x="${x}" y="${y}" width="${u}" height="${v}" rx="2" stroke="${s}" fill="${c}" stroke-width="1.6"/>`
  const q = (x, y, a = 3, c = o, s = c) =>
    `<circle cx="${x}" cy="${y}" r="${a}" fill="${c}" stroke="${s}" stroke-width="1.7"/>`
  const a = (x, y, X, Y, c = g) =>
    l(`M${x} ${y}L${X} ${Y}`, c, 2.2) +
    `<path transform="translate(${X} ${Y}) rotate(${(Math.atan2(Y - y, X - x) * 180) / Math.PI})" fill="${c}" d="M-8 -4L1 0L-8 4Z"/>`
  const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
  const plus = (x, y, neg = false) =>
    q(x, y, 10, neg ? b : p, neg ? g : o) + t(x, y + 4, neg ? '−' : '+', neg ? g : o)
  const dim = (x, y, X, A) => l(`M${x} ${y - 4}v8m0 -4H${X}m0 -4v8`, m, 1.2) + t((x + X) / 2, y + 17, A)
  const cross = (x, y, n, u, v) =>
    many(2 * n, (i) => l(`M${x + u * (i % n) - 3} ${y + Math.floor(i / n) * v - 3}l6 6m0 -6l-6 6`, m, 1.4))
  const tilt = (x, y, deg, h) => `<g transform="translate(${x} ${y}) rotate(${deg})">${h}</g>`
  const fig = (title, body) =>
    `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="真题示意图，${title}" viewBox="0 0 320 144" style="width:100%;max-width:480px;height:auto;display:block;margin:10px auto;background:#fff;border:1px solid #dceae6;border-radius:9px;box-sizing:border-box;font:normal 13px system-ui,sans-serif"><title>${title}</title>${body}</svg>`
  switch (item.key) {
    case 'P2022-北京-5':
      return fig(
        '质量 m 的物块在倾角为 θ 的斜面上加速下滑',
        l('M37 17V129H278Z', k, 2, b) +
          tilt(
            37,
            17,
            24.92,
            r(85, -28, 47, 28, p, o) + t(108, -10, 'm', o) + a(141, -12, 204, -12) + t(174, -22, '下滑', g)
          ) +
          l('M228 129A50 50 0 0 1 233 108', o) +
          t(213, 121, 'θ', o) +
          t(104, 110, '动摩擦因数 μ')
      )
    case 'P2022-江苏-9':
      return fig(
        '正方形顶点的四个等量正电荷，A 沿 OA 的延长线移远',
        l('M115 40H198V123H115Z') +
          d('M115 40L198 123M115 123L198 40') +
          q(156.5, 81.5, 2, k) +
          t(170, 86, 'O') +
          plus(115, 40) +
          plus(198, 40) +
          plus(198, 123) +
          plus(115, 123) +
          t(95, 45, 'A') +
          t(218, 45, 'B') +
          t(218, 128, 'C') +
          t(95, 128, 'D') +
          a(107, 32, 82, 7, o) +
          t(47, 25, '移远', o) +
          t(258, 86, '等量正电', g)
      )
    case 'P2022-江苏-12':
      return fig(
        '间距 D 的两平行光线入水，反射线与折射线垂直',
        r(1, 74, 318, 69, b, 'none') +
          l('M3 74H317', g) +
          d('M130 7V135') +
          a(40, 6.5, 130, 74) +
          a(104, 6.5, 194, 74) +
          a(130, 74, 210, 14, o) +
          a(194, 74, 250, 32, o) +
          a(130, 74, 175, 134) +
          a(194, 74, 239, 134) +
          l('M142 65l9 12l-12 9', o, 1.4) +
          l('M82 38L105.04 7.28M153.04 104.72L194 74', m, 1.4) +
          l('M108.4 57.8A27 27 0 0 1 130 47', o) +
          t(82, 21, 'D') +
          t(114, 47, 'θ', o) +
          t(178, 104, 'd') +
          t(276, 23, '空气') +
          t(61, 109, '水，n', g) +
          t(268, 62, '反射光', o)
      )
    case 'P2022-山东-3':
      return fig(
        '半径 R 的带电环在 A 和 B 附近各去掉一小段电荷，D 在 OC 延长线上',
        q(128, 73, 55, w, g) +
          d('M100.5 25.37L128 73L100.5 120.63M128 73H238') +
          q(100.5, 25.37, 6, w) +
          q(100.5, 120.63, 6, w) +
          l('M95 28.9L106 22.6M95 117L106 123', o, 2, 'none', '2 3') +
          q(128, 73, 2, k) +
          q(183, 73, 2, g) +
          q(238, 73, 7, p, o) +
          t(128, 92, 'O') +
          t(92, 17, 'A') +
          t(92, 139, 'B') +
          t(186, 63, 'C') +
          t(239, 59, 'D') +
          t(254, 78, 'q', o) +
          t(155, 65, 'R') +
          t(249, 115, 'OD = 2R') +
          t(42, 78, '各去 ΔL', o) +
          many(8, (i) =>
            t(
              128 + 45 * Math.cos(((i + 0.5) * Math.PI) / 4),
              77 + 45 * Math.sin(((i + 0.5) * Math.PI) / 4),
              '+',
              g
            )
          )
      )
    case 'P2022-广东-11':
      return fig(
        '小球下落、反弹时两次经过同一光电门',
        d('M122 16V116') +
          q(122, 20, 8, p, o) +
          r(53, 113, 139, 14, b, g) +
          t(254, 126, '橡胶材料') +
          r(49, 54, 25, 26) +
          r(170, 54, 25, 26) +
          l('M75 67H169', o, 1.6, 'none', '3 3') +
          a(101, 34, 101, 95) +
          a(142, 95, 142, 34, o) +
          t(86, 47, 't₁', g) +
          t(157, 47, 't₂', o) +
          t(214, 23, '静止释放') +
          l('M195 67H218') +
          r(218, 47, 86, 40) +
          t(261, 71, '计时器', g) +
          t(28, 46, '光电门')
      )
    case 'P2023-北京-8':
      return fig(
        '等量正电荷固定在 M、N，负电荷从中垂线上的 E 静止释放',
        d('M39 75H281M160 19V131') +
          plus(39, 75) +
          plus(281, 75) +
          plus(160, 19, true) +
          q(160, 75, 2, k) +
          q(160, 131, 3, g) +
          t(39, 100, 'M') +
          t(281, 100, 'N') +
          t(139, 24, 'E') +
          t(139, 91, 'O') +
          t(139, 136, 'F') +
          t(221, 24, '静止释放', g) +
          t(72, 43, '等量正电', o) +
          t(226, 117, 'EO = OF')
      )
    case 'P2023-北京-9':
      return fig(
        '俯视正方形线框从左侧向右穿越宽于线框的磁场',
        r(133, 12, 125, 104, b, 'none') +
          cross(150, 34, 4, 30, 61) +
          l('M133 12V116M258 12V116', m) +
          l('M20 37H74V91H20Z', o, 2.7) +
          a(76, 63, 122, 63) +
          t(101, 52, 'v₀', g) +
          t(195, 69, 'B 向纸内') +
          t(47, 114, '正方形') +
          dim(133, 121, 258, '磁场宽度')
      )
    case 'P2023-北京-17':
      return fig(
        '小球 A 从距光滑桌面 H 处释放，摆到最低点与等质量静止球 B 正碰粘连',
        l('M129 15H198M163 15L79 70') +
          d('M163 15V115M79 77H34M34 122H91') +
          l('M34 77V122M91 122H296') +
          q(163, 15, 3, k) +
          t(181, 30, 'O') +
          t(113, 34, 'L') +
          q(79, 70, 7, p, o) +
          t(76, 54, 'A', o) +
          q(163, 115, 7, b, g) +
          t(177, 105, 'B', g) +
          t(20, 104, 'H') +
          l('M79 70A100 100 0 0 0 163 115', m, 1.2, 'none', '3 4') +
          a(108, 115, 154, 115, o) +
          t(137, 102, 'v', o) +
          t(256, 56, '两球质量均为 m') +
          t(246, 138, '光滑桌面')
      )
    case 'P2023-山东-15':
      return fig(
        '灭火弹以每秒 50 米、仰角 53 度射向水平距离 60 米的高楼',
        r(205, 8, 48, 103, b, g) +
          many(6, (i) => r(215 + (i % 2) * 18, 17 + Math.floor(i / 2) * 30, 10, 15, w, g)) +
          l('M22 111H264') +
          a(61, 111, 106, 51, o) +
          l('M97 111A36 36 0 0 0 82.6 82.2', o) +
          t(110, 96, '53°', o) +
          t(129, 42, '50 m/s', o) +
          q(61, 111) +
          dim(61, 120, 205, '60 m') +
          t(46, 92, '炮口') +
          t(286, 54, '击中') +
          t(286, 76, '高度 H')
      )
    case 'P2023-广东-8':
      return fig(
        '20 千克货物从四分之一圆弧顶端 P 静止释放，在底端 Q 以每秒 6 米水平运动',
        l('M76 23A96 96 0 0 0 172 119', g, 3) +
          d('M76 23H172V119M41 23H76M41 119H172') +
          l('M45 23V119', m) +
          q(76, 23, 5) +
          q(172, 119, 4) +
          a(176, 119, 263, 119, o) +
          t(66, 16, 'P') +
          t(170, 138, 'Q') +
          t(25, 75, '4 m') +
          t(227, 109, '6 m/s', o) +
          t(235, 31, '质量 20 kg') +
          t(234, 60, '初速为零') +
          t(235, 83, '圆弧滑道', g)
      )
    case 'P2024-北京-7':
      return fig(
        '弹簧在 A 点释放物体，物体经光滑水平轨道由 B 点进入竖直半圆，恰好到达 C',
        l('M23 72V121H218A48 48 0 0 0 218 25', k, 2.5) +
          d('M218 25V121') +
          q(218, 73, 2, k) +
          l('M23 108h6' + many(6, () => 'l2 -7l4 14l2 -7') + 'h6', g) +
          r(83, 95, 27, 26, p, o) +
          q(218, 121, 3, g) +
          q(218, 25, 3, g) +
          t(96, 138, 'A') +
          t(218, 138, 'B') +
          t(202, 25, 'C') +
          t(84, 46, '由静止释放', o) +
          t(170, 110, '光滑轨道', g) +
          t(260, 18, '最高点')
      )
    case 'P2024-北京-10':
      return fig(
        '物体由静止放上水平匀速传送带，最终随带运动',
        l('M43 72H278A20 20 0 0 1 278 112H43A20 20 0 0 1 43 72Z', g, 3, b) +
          q(43, 92, 17, w, m) +
          q(278, 92, 17, w, m) +
          q(43, 92, 3, k) +
          q(278, 92, 3, k) +
          r(60, 45, 52, 27, p, o) +
          t(86, 33, '初速度为零', o) +
          a(156, 56, 254, 56) +
          t(205, 42, '匀速传送', g) +
          t(164, 98, '水平传送带') +
          t(160, 134, '刚放上时')
      )
    case 'P2024-北京-11':
      return fig(
        '等量异号点电荷 M 与 N 之间的 P、Q 对称分布，MP 等于 QN',
        l('M37 65H283', m) +
          plus(37, 65) +
          plus(283, 65, true) +
          q(103, 65, 3, k) +
          q(217, 65, 3, k) +
          t(37, 43, 'M') +
          t(283, 43, 'N') +
          t(103, 49, 'P') +
          t(217, 49, 'Q') +
          dim(37, 90, 103, 'MP') +
          dim(217, 90, 283, 'QN') +
          t(160, 128, 'MP = QN') +
          t(160, 23, '等量异号')
      )
    case 'P2024-北京-16':
      return fig(
        '斜槽碰撞实验，O 是抛出点在地面的投影，P 为小球单独滑落时的平均落点',
        l('M23 18Q41 66 88 66H107', k, 2.5) +
          q(33, 22, 6, p, o) +
          t(51, 19, 'S') +
          q(107, 60, 6, b, g) +
          t(122, 49, 'm₂', g) +
          t(69, 33, 'm₁', o) +
          d('M107 67V116') +
          l('M21 116H305', k, 2) +
          [107, 171, 225, 278]
            .map((x, i) => q(x, 116, 3, i === 2 ? o : k) + t(x, 136, 'OMPN'[i], i === 2 ? o : k))
            .join('') +
          l('M107 60Q166 60 225 116', o, 1.6, 'none', '4 4') +
          t(233, 28, '单独滑落 → P', o) +
          t(233, 51, '碰撞后 → M、N') +
          t(56, 101, '复写纸')
      )
    case 'P2024-广东-10':
      return fig(
        '甲乙同时从光滑斜面上的不同高度释放，乙在粗糙水平面上追及甲',
        l('M28 20L148 110Q164 122 184 122H310', k, 2.4) +
          many(12, (i) => l('M' + (186 + 10 * i) + ' 122l-5 5', m, 1)) +
          q(44, 32, 5, p, o) +
          q(108, 80, 5, b, g) +
          d('M44 32V122H184M108 80V122') +
          t(57, 28, '乙', o) +
          t(124, 77, '甲', g) +
          t(26, 82, 'H乙', o) +
          t(88, 111, 'H甲', g) +
          t(183, 139, 'O') +
          t(240, 47, '等质量，同时释放') +
          t(237, 69, '初速度均为零') +
          t(247, 111, '粗糙，μ', o) +
          t(131, 36, '光滑', g)
      )
    case 'P2024-山东-3':
      return fig(
        '长度分别为 L 与 2L 的木板从同一光滑斜面静止释放，板下端到 A 的初始距离均为 L',
        many(2, (i) =>
          tilt(
            23 + 152 * i,
            34,
            36.87,
            l('M0 0H156V0L56.16 74.88Z', k, 1.5, b) +
              r(i ? 10 : 53, -14, i ? 86 : 43, 14, p, o) +
              t(i ? 53 : 74.5, -23, i ? '2L' : 'L', o) +
              q(139, 0, 3, g) +
              t(139, -11, 'A') +
              dim(96, -29, 139, 'L')
          )
        )
      )
    case 'P2025-广东-4':
      return fig(
        '光垂直射入顶角为 α 的玻璃棱镜，出射光相对原方向偏转 β',
        l('M106 12L106 128H190Z', k, 2, b) +
          d('M148 70H307') +
          a(17, 70, 103, 70) +
          l('M103 70H148', g, 2.2) +
          a(148, 70, 288, 116, o) +
          l('M106 43A31 31 0 0 0 124.2 37.1', k, 1.5) +
          l('M205 70A57 57 0 0 1 202.2 87.8', o, 1.6) +
          l('M97 70V61H106', g, 1.2) +
          t(119, 56, 'α') +
          t(221, 87, 'β', o) +
          t(56, 52, '垂直入射', g) +
          t(140, 116, '玻璃') +
          t(242, 55, '原方向') +
          t(264, 130, '出射光', o)
      )
    case 'P2025-广东-7':
      return fig(
        '小球 M、N 从静止开始在等大反向恒力作用下沿同一直线相向运动',
        l('M17 92H303', k, 2.3) +
          q(61, 78, 14, p, o) +
          q(259, 78, 14, b, g) +
          t(61, 83, 'M', o) +
          t(259, 83, 'N', g) +
          a(76, 78, 140, 78, o) +
          a(244, 78, 180, 78) +
          t(108, 64, 'F₁', o) +
          t(212, 64, 'F₂', g) +
          t(160, 24, '两球初速度均为零') +
          t(160, 44, '恒力等大反向') +
          t(160, 117, '光滑水平面，t₁ 时正碰')
      )
    case 'P2025-广东-8':
      return fig(
        '冰坑中小球沿水平圆运动，半径 0.4 米，过球的切面倾角为 45 度',
        l('M35 12Q160 242 285 12', g, 2.4) +
          d('M160 53V127M92.06 93.03H299') +
          l('M160 93.03H227.94', g, 1.7) +
          l('M213 108L293 28', o, 2) +
          l('M260 93A32 32 0 0 0 250.7 70.4', o) +
          q(227.94, 93.03, 4, o) +
          q(160, 93.03, 3, k) +
          t(275, 79, '45°', o) +
          t(194, 85, '0.4 m') +
          t(160, 20, '冰坑竖直剖面') +
          t(160, 43, '水平圆周运动') +
          t(212, 127, '小球', o)
      )
    case 'P2025-江苏-13':
      return fig(
        '两个相同的正粒子从 O 同速射入竖直向下的匀强电场，初速度分别斜向上和斜向下',
        many(3, (i) => a(210 + 39 * i, 29, 210 + 39 * i, 125, m)) +
          t(251, 19, 'E 向下') +
          d('M37 71H184') +
          a(37, 71, 124, 19, o) +
          a(37, 71, 124, 123) +
          q(37, 71, 4, k) +
          t(19, 76, 'O') +
          l('M77 47A46.65 46.65 0 0 1 77 95', m, 1.3) +
          t(97, 62, 'θ') +
          t(97, 89, 'θ') +
          t(146, 23, 'a，v₀', o) +
          t(146, 128, 'b，v₀', g)
      )
    case 'P2025-北京-7':
      return fig(
        '嫦娥六号在 A 从月球圆轨道 1 变轨至椭圆轨道 2，B 为远月点',
        q(82, 73, 39, w, g) +
          '<ellipse cx="122" cy="73" rx="79" ry="68.12" stroke="#ac4520" fill="none" stroke-width="2"/>' +
          q(82, 73, 17, b, g) +
          t(82, 78, '月球') +
          q(43, 73, 3, k) +
          q(201, 73, 3, k) +
          t(27, 78, 'A') +
          t(216, 78, 'B') +
          t(263, 29, '1 圆轨道', g) +
          t(263, 50, '2 椭圆轨道', o) +
          t(261, 106, 'A 变轨') +
          t(261, 127, 'B 远月点')
      )
    case 'P2025-山东-6':
      return fig(
        '两舱在圆轨道 P 点分开，返回舱沿运动方向向前弹出，质量比为五比一',
        q(80, 81, 48, w, g) +
          q(80, 81, 16, b, g) +
          t(80, 86, 'M') +
          d('M80 33V65') +
          t(68, 58, 'r') +
          q(80, 33, 4, o) +
          t(69, 22, 'P') +
          a(86, 33, 143, 33) +
          t(116, 20, '向前', g) +
          d('M160 13V132') +
          t(238, 23, '分离瞬间') +
          r(174, 55, 65, 31) +
          t(206, 75, '轨道舱', g) +
          r(249, 55, 56, 31, p, o) +
          t(277, 75, '返回舱', o) +
          a(252, 46, 308, 46, o) +
          t(206, 103, '5m') +
          t(277, 103, 'm') +
          t(236, 131, '返回舱 2√(GM/r)', o)
      )
    case 'P2026-江苏-4':
      return fig(
        '俯视排球场，球从同一个 P 点水平击出，落在对侧端线 A、B、C 三点',
        l('M49 14H277V128H49Z', g, 2, b) +
          l('M163 14V128', k, 2.7) +
          q(38, 109, 5, p, o) +
          t(27, 97, 'P', o) +
          many(
            3,
            (i) =>
              d('M38 109L277 ' + (27 + 18 * i)) + q(277, 27 + 18 * i, 3, o) + t(294, 32 + 18 * i, 'ABC'[i])
          ) +
          t(99, 37, '俯视图') +
          t(99, 58, '水平击出', o) +
          t(251, 110, '端线', g) +
          t(180, 114, '网')
      )
    case 'P2026-江苏-11':
      return fig(
        '正方形 efgh 外切于圆，小球沿内接正方形 abcd 在圆壁上弹性反射',
        l('M52 21H154V123H52Z', m, 1.5) +
          q(103, 72, 51, b, g) +
          l('M103 21L154 72L103 123L52 72Z', o, 2.1) +
          [
            [103, 21, 103, 15],
            [154, 72, 167, 76],
            [103, 123, 103, 139],
            [52, 72, 39, 76],
          ]
            .map(([x, y, u, v], i) => q(x, y, 3, o) + t(u, v, 'abcd'[i], o))
            .join('') +
          t(41, 22, 'e') +
          t(165, 22, 'f') +
          t(165, 130, 'g') +
          t(41, 130, 'h') +
          t(243, 41, '圆壁', g) +
          t(243, 67, '轨迹 abcd', o) +
          t(243, 95, '碰撞均有弹性')
      )
    case 'P2026-山东-5':
      return fig(
        '半圆玻璃砖下方是不透光等腰梯形，入射光从左侧水平射到 C，C 高于 AB 两厘米',
        l('M68 111A94 94 0 0 1 256 111Z', g, 2, b) +
          l('M115 111L128.77 77.77H195.23L209 111Z', o, 1.7, p) +
          a(14, 44.53, 95.53, 44.53, o) +
          d('M95.53 44.53V111M30 44.53V111H68') +
          q(95.53, 44.53) +
          q(162, 111, 2.6, k) +
          t(86, 34, 'C') +
          t(60, 126, 'A') +
          t(263, 126, 'B') +
          t(162, 126, 'O') +
          t(52, 82, '2 cm') +
          t(162, 99, '吸光区', o) +
          t(162, 66, '玻璃', g) +
          t(260, 28, '半径 2√2 cm')
      )
    case 'P2026-北京-16':
      return fig(
        '钢球从斜槽离开，多次调整水平挡板，在背板上获得一系列印迹',
        r(67, 10, 232, 124, b, g) +
          r(77, 18, 212, 108, w, m) +
          l('M17 19Q36 57 69 57H94', k, 2.5) +
          q(30, 25, 6, p, o) +
          q(94, 51, 5, b, g) +
          [31, 58, 101, 132, 157].map((x) => q(94 + x, 51 + 56 * (x / 157) ** 2, 2.9, o)).join('') +
          r(211, 111, 77, 8, b, g) +
          t(219, 40, '白纸上的印迹', o) +
          t(219, 60, '多次释放') +
          t(36, 77, '斜槽') +
          t(148, 115, '可移动挡板', g) +
          a(307, 64, 307, 106) +
          a(307, 64, 307, 22)
      )
    case 'P2026-北京-17':
      return fig(
        '俯视水平导轨，磁场指向纸内，导体棒 a 在下、b 在上，以初速度向右运动',
        l('M286 31H56V110H286', k, 2.5) +
          r(46, 49, 20, 43, p, o) +
          t(35, 76, 'R', o) +
          l('M168 19V122', g, 5) +
          t(155, 22, 'b', g) +
          t(155, 133, 'a', g) +
          a(171, 70, 236, 70, o) +
          t(214, 61, 'v₀', o) +
          cross(80, 43, 3, 32, 53) +
          cross(254, 43, 2, 24, 53) +
          t(113, 75, 'B 向纸内') +
          l('M294 31H304M294 110H304M299 31V110', m, 1.2) +
          t(310, 75, 'L') +
          t(241, 131, '导体棒质量 m')
      )
    case 'P2026-北京-18':
      return fig(
        '同一根长为 l 的绳，先从偏角 θ 处静止释放，再以固定偏角 θ 做圆锥摆运动',
        many(2, (i) => {
          const x = 80 + 157 * i
          return (
            l('M' + (x - 40) + ' 15h80M' + x + ' 15l48 78') +
            d('M' + x + ' 15V109') +
            q(x, 15, 3, k) +
            t(x - 14, 31, 'O') +
            l('M' + x + ' 48a33 33 0 0 0 17.29 -4.89', o, 1.4) +
            t(x + 13, 62, 'θ', o) +
            t(x + 37, 54, 'l') +
            (i
              ? '<ellipse cx="237" cy="93" rx="48" ry="12" fill="none" stroke="#09685d" stroke-width="1.8"/>'
              : l('M32 93A91.59 91.59 0 0 0 128 93', g, 1.7, 'none', '3 4')) +
            q(x + 48, 93, 6, p, o) +
            t(x, 132, i ? '水平面内匀速转动' : '由静止释放', g)
          )
        }) + d('M159 10V135')
      )
  }
  return ''
}
;
// exam-draw-c.js
'use strict'

// 由题设重绘局部条件，曲线仅保留原题中已给的数据与走势。
function examVisualC(item) {
  const ink = '#1b3536',
    green = '#106a60',
    red = '#ae4a26',
    pale = '#e8f3ef',
    warm = '#fbece3',
    line = '#b4c9c3'
  const t = (x, y, v, c = ink, z = 14) =>
    v === ''
      ? ''
      : '<text x="' +
        x +
        '" y="' +
        y +
        '" text-anchor="middle" fill="' +
        c +
        '" font-size="' +
        z +
        '">' +
        v +
        '</text>'
  const p = (d, c = ink, w = 1.6, k = 'none') =>
    '<path fill="none" stroke="' +
    c +
    '" stroke-width="' +
    w +
    '" stroke-dasharray="' +
    k +
    '" stroke-linejoin="round" stroke-linecap="round" d="' +
    d +
    '"/>'
  const grid = (d) => p(d, line, 1.2, '4 3')
  const r = (x, y, w, h, b = pale, c = line) =>
    '<rect x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '" fill="' +
    b +
    '" stroke="' +
    c +
    '" rx="2"/>'
  const dot = (x, y, n = 4, c = green) =>
    '<circle cx="' + x + '" cy="' + y + '" r="' + n + '" fill="' + c + '"/>'
  const a = (x, y, u, v, c = ink) =>
    p('M' + x + ' ' + y + 'L' + u + ' ' + v, c) +
    '<path transform="translate(' +
    u +
    ' ' +
    v +
    ')rotate(' +
    (180 * Math.atan2(v - y, u - x)) / Math.PI +
    ')" d="M0 0L-7 -3V3Z" fill="' +
    c +
    '"/>'
  const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
  const tag = (x, y, w, v, active = false) =>
    r(x - w / 2, y - 15, w, 30, active ? warm : pale) + t(x, y + 5, v, active ? red : green)
  const fig = (name, body) =>
    '<div class="chem-figure" style="width:100%;max-width:480px;margin:12px auto;background:#fff;break-inside:avoid"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 350 170" style="width:100%;height:auto;display:block;font-family:inherit" role="img" aria-label="' +
    name +
    '"><title>' +
    name +
    '</title>' +
    t(175, 22, name, green, 13) +
    p('M14 29H336', line, 1) +
    body +
    '</svg></div>'
  const cell = (l, rgt, m) =>
    r(29, 87, 292, 52) +
    p('M28 73V140H322V73M65 104V53H285V104') +
    r(55, 75, 20, 51, line, ink) +
    r(275, 75, 20, 51, line, ink) +
    r(170, 71, 10, 69, warm, red) +
    t(41, 69, 'a') +
    t(309, 69, 'b') +
    t(119, 119, l) +
    t(228, 119, rgt) +
    t(175, 160, m, red)
  const axes = (v, u) => a(43, 136, 331, 136) + a(43, 136, 43, 38) + t(22, 48, v, ink, 12) + t(313, 155, u)
  switch (item.key) {
    case 'C2025-江苏-3':
      return fig(
        '草酸滴定未知浓度的碱液',
        r(81, 36, 16, 48, pale, ink) +
          repeat(6, (i) => p('M81 ' + (41 + i * 7) + 'h7', ink, 1)) +
          p('M89 84V99M80 90H100M76 103V118L57 147Q54 154 63 154H115Q124 154 121 147L102 118V103') +
          dot(89, 110, 2.5, green) +
          p('M68 136H110', green, 2) +
          t(220, 62, '草酸 0.05000 mol/L') +
          t(227, 127, 'NaOH 溶液、酚酞') +
          p('M104 57H135M129 123H153', line)
      )
    case 'C2025-江苏-4':
      return fig(
        '15-冠-5 与 Na⁺ 的相对位置',
        p(
          'M91 49L115 44L134 61L146 86L156 109L144 128L126 143L101 153H81L56 143L38 128L26 109L36 86L48 61L67 44Z',
          ink,
          1.7
        ) +
          [
            [91, 49],
            [146, 86],
            [126, 143],
            [56, 143],
            [36, 86],
          ]
            .map(([x, y]) => dot(x, y, 11, pale) + t(x, y + 5, 'O', green))
            .join('') +
          t(91, 105, 'Na⁺', red, 17) +
          t(240, 73, '苄氯 + NaF') +
          a(193, 97, 286, 97) +
          t(241, 126, '苄氟 + 配合物 X')
      )
    case 'C2025-江苏-8':
      return fig(
        '光解水的电极与外电路',
        cell('稀硫酸', '稀硫酸', '质子交换膜') +
          a(100, 53, 238, 53, red) +
          t(165, 47, 'e⁻', red) +
          a(7, 93, 49, 100, red) +
          t(15, 82, '光', red)
      )
    case 'C2025-江苏-9':
      return fig(
        '合成路线中的原料 Y',
        p('M100 49L144 74V125L100 150L56 125V74Z') +
          p('M64 79L100 58M136 79V119', green, 2.4) +
          t(100, 106, 'Y') +
          t(252, 71, 'X + Y') +
          a(184, 98, 321, 98) +
          t(252, 91, '硝酸铈铵', green) +
          t(252, 123, '0～5 ℃') +
          t(252, 150, '多环产物 Z')
      )
    case 'C2025-江苏-10':
      return fig(
        '电催化制尿素的吸附态中间体',
        tag(86, 56, 140, '*CO₂ + *NO₃⁻') +
          tag(266, 56, 133, '*CO + *NH₂') +
          a(158, 56, 197, 56) +
          t(175, 48, 'Ⅱ') +
          a(266, 76, 266, 110) +
          t(287, 98, 'Ⅲ') +
          tag(266, 130, 134, '*CO(NH₂)₂', true) +
          a(194, 130, 158, 130) +
          t(175, 122, 'Ⅳ') +
          t(85, 135, 'CO(NH₂)₂') +
          t(84, 91, '* 代表吸附态', green, 13)
      )
    case 'C2025-江苏-11':
      return fig(
        '硫酸铜加氨水后，蓝色沉淀分两份',
        tag(57, 94, 90, '蓝色沉淀') +
          a(104, 86, 199, 55) +
          a(104, 103, 199, 137) +
          t(135, 58, '浓氨水') +
          t(135, 140, '稀盐酸') +
          r(206, 40, 126, 32, '#dfebfd') +
          t(269, 62, '深蓝色溶液') +
          r(206, 121, 126, 32, '#e7f5ff') +
          t(269, 142, '蓝色溶液') +
          t(261, 99, '另加铁钉、盐酸', red, 13) +
          a(225, 74, 225, 83, red)
      )
    case 'C2025-江苏-12':
      return fig(
        '铜镍废渣酸浸后的滤液处理',
        t(43, 99, '浸取液') +
          a(72, 94, 101, 94) +
          tag(133, 94, 60, '提铜') +
          a(166, 94, 233, 94) +
          tag(266, 94, 60, '沉镍') +
          t(133, 48, 'NaHSO₃') +
          t(266, 48, '(NH₄)₂C₂O₄') +
          a(133, 54, 133, 76) +
          a(266, 54, 266, 76) +
          a(133, 112, 133, 134) +
          a(266, 112, 266, 134) +
          t(133, 154, 'Cu', red) +
          t(266, 154, 'NiC₂O₄', red)
      )
    case 'C2025-江苏-13':
      return fig(
        '甘油重整 · 550 ℃ 平衡数据截面',
        axes('mol', 'T / ℃') +
          grid('M175 38V136M43 48H175M43 97H175M43 129H175') +
          dot(175, 48) +
          dot(175, 97) +
          dot(175, 129, 5, red) +
          t(175, 155, '550') +
          t(233, 53, '5.0 mol') +
          t(248, 100, 'CO₂  2.2 mol') +
          t(258, 124, '两曲线交于 0.4 mol', red, 13)
      )
    case 'C2025-江苏-14':
      return fig(
        '闪锌矿浸出与分离的局部流程',
        repeat(4, (i) => tag(49 + 84 * i, 94, 64, ['酸浸', '除铁', '除镉', '调 pH'][i])) +
          repeat(3, (i) => a(82 + i * 84, 94, 100 + i * 84, 94)) +
          t(62, 48, 'H₂SO₄、O₂') +
          t(217, 48, 'H₂S') +
          t(301, 48, '氧化物') +
          [49, 217, 301].map((x) => a(x, 55, x, 76) + a(x, 112, x, 131)).join('') +
          t(49, 151, 'S', red) +
          t(217, 151, 'CdS', red) +
          t(301, 151, '沉锌', red)
      )
    case 'C2025-江苏-16':
      return fig(
        '含盐液滴下的铁表面',
        r(22, 113, 306, 41, line, ink) +
          p('M34 113Q175 -19 316 113', green, 2) +
          t(175, 143, '生铁片') +
          t(175, 103, 'Fe²⁺', red) +
          a(150, 124, 65, 124) +
          a(200, 124, 285, 124) +
          t(102, 143, 'e⁻') +
          t(248, 143, 'e⁻') +
          t(49, 71, 'O₂') +
          t(301, 71, 'O₂') +
          a(52, 77, 61, 106) +
          a(298, 77, 289, 106) +
          t(101, 102, 'OH⁻', green) +
          t(249, 102, 'OH⁻', green)
      )
    case 'C2025-江苏-17':
      return fig(
        '铁铈载氧体分步制气',
        tag(94, 97, 134, 'Ⅰ   850 ℃') +
          tag(256, 97, 134, 'Ⅱ   400 ℃') +
          p('M94 80V57H256V80M256 114V139H94V114', line) +
          a(126, 57, 224, 57, green) +
          a(224, 139, 126, 139, green) +
          t(175, 49, '载氧体') +
          t(175, 158, '循环') +
          t(63, 49, 'CH₄', red) +
          t(289, 49, 'H₂O', red) +
          t(53, 148, 'CO + H₂') +
          t(295, 148, 'H₂')
      )

    case 'C2025-山东-10':
      return fig(
        '恒容热分解的平衡物质的量',
        axes('', 'T') +
          t(82, 46, 'n / mol', ink, 12) +
          grid('M43 53H309M43 94H309M251 53V136') +
          p('M43 136H107C169 136 167 53 251 53H316', green, 2) +
          p('M43 136H107C169 136 167 94 251 94H316', red, 2) +
          p('M43 94H107C169 94 167 136 251 136H316') +
          t(27, 58, '2') +
          t(27, 99, '1') +
          t(281, 47, 'a', green) +
          t(281, 86, 'b', red) +
          t(281, 128, 'c') +
          t(251, 157, 'T₂')
      )
    case 'C2025-山东-12':
      return fig(
        '全铁液流电池的两个电极室',
        cell('Fe²⁺', 'Fe³⁺/Fe²⁺', '隔膜') + r(130, 40, 90, 26, 'white', 'white') + t(175, 58, '外电路')
      )
    case 'C2025-山东-13':
      return fig(
        '钢渣酸浸后的两条物料路径',
        tag(55, 96, 82, '盐酸浸取') +
          a(100, 88, 175, 59) +
          a(100, 104, 175, 134) +
          t(119, 58, '滤液Ⅰ') +
          t(119, 141, '滤渣Ⅰ') +
          tag(213, 58, 70, '分离') +
          tag(213, 134, 70, '碱浸') +
          t(299, 63, 'X、草酸') +
          t(299, 139, 'NaOH') +
          a(296, 74, 252, 64, red) +
          a(296, 146, 252, 137, red)
      )
    case 'C2025-山东-14':
      return fig(
        '合成内酯路线中的中间体 N',
        t(70, 104, 'HOCH₂', green, 18) +
          t(166, 104, 'C', ink, 18) +
          t(262, 104, 'CHO', red, 18) +
          t(166, 58, 'CH₃') +
          t(166, 151, 'CH₃') +
          p('M104 98H152M180 98H239M166 65V83M166 112V132')
      )
    case 'C2025-山东-15':
      return fig(
        '含碳物种摩尔分数的两个交点',
        axes('分数', 'pH') +
          grid('M43 90H266V136M43 129H98V136') +
          p('M43 123Q70 125 98 129Q135 134 201 136M43 110Q66 120 98 129Q123 136 144 136', green, 1.6) +
          p(
            'M43 69Q64 44 140 44H238C261 44 264 69 266 90S271 136 286 136M217 136C251 136 264 111 266 90S271 44 291 44H324',
            red,
            1.8
          ) +
          dot(98, 129, 4, ink) +
          dot(266, 90, 4, ink) +
          t(113, 111, '(a, 0.08)') +
          t(213, 83, '(b, 0.50)') +
          t(98, 155, 'a') +
          t(266, 155, 'b')
      )
    case 'C2025-山东-16':
      return fig(
        '体心立方铁的两个截面',
        repeat(2, (i) => {
          const x = 31 + 176 * i
          return (
            '<g transform="translate(' +
            x +
            ' 66)">' +
            (i
              ? '<path d="M0 0L106 -21V53L0 74Z" fill="' + warm + '"/>'
              : '<path d="M0 0H74L106 -21H32Z" fill="' + pale + '"/>') +
            p('M0 0H74V74H0ZM0 0L32 -21H106V53L74 74M74 0L106 -21') +
            grid('M32 -21V53H106M32 53L0 74') +
            (i ? p('M0 0L106 -21M0 74L106 53', red) : p('M0 0H74L106 -21H32Z', green)) +
            repeat(8, (j) => dot(74 * (j % 2) + 32 * (j >> 2), 74 * ((j >> 1) % 2) - 21 * (j >> 2), 4, ink)) +
            dot(53, 26.5, 5, i ? red : ink) +
            t(53, 95, i ? 'n 面' : 'm 面') +
            '</g>'
          )
        })
      )
    case 'C2025-山东-17':
      return fig(
        '浸取液经萃取后分离三种金属',
        tag(53, 58, 80, '水浸液') +
          a(96, 58, 135, 58) +
          tag(176, 58, 76, '萃取') +
          t(255, 52, '水相') +
          a(217, 58, 297, 58) +
          a(299, 60, 299, 86) +
          tag(299, 104, 69, '沉钴') +
          a(262, 104, 214, 104) +
          tag(176, 104, 74, '沉锰') +
          p('M144 76L96 104') +
          t(68, 111, '有机相') +
          a(68, 116, 68, 131) +
          tag(68, 148, 80, '反萃取') +
          t(299, 142, 'CoS', red) +
          t(176, 142, 'MnCO₃', red)
      )
    case 'C2025-山东-18':
      return fig(
        '测酸值 · 滴定管原始读数 / mL',
        r(11, 43, 328, 28) +
          repeat(3, (j) => t(53, 62 + j * 35, ['实验次序', '初读数', '末读数'][j])) +
          repeat(
            5,
            (i) =>
              t(119 + 49 * i, 62, i + 1) +
              t(119 + 49 * i, 97, ['0.00', '24.98', '0.00', '0.00', '0.00'][i]) +
              t(119 + 49 * i, 132, ['24.98', '49.78', '24.10', '25.00', '25.02'][i])
          ) +
          p('M11 110H339M11 148H339', line, 1)
      )
    case 'C2023-北京-15':
      return fig(
        '硫原子的同位素示踪路径',
        tag(67, 100, 103, 'Na₂³²SO₃') +
          a(121, 100, 195, 100) +
          t(158, 83, '³⁵S', red) +
          t(231, 105, 'S₂O₃²⁻') +
          a(252, 91, 298, 61) +
          a(252, 109, 298, 139) +
          t(313, 53, 'Ag₂S') +
          t(313, 156, 'SO₄²⁻') +
          t(301, 101, 'Ag⁺', green)
      )
    case 'C2023-北京-16':
      return fig(
        '二氧化碳与硝酸根电解制尿素',
        cell('NO₃⁻', 'H₂O', '质子交换膜') +
          r(130, 39, 90, 27, 'white', 'white') +
          t(175, 57, '电源') +
          t(18, 58, 'CO₂', green, 13) +
          a(17, 65, 43, 103, green) +
          t(328, 56, 'O₂', red) +
          a(305, 110, 329, 66, red) +
          a(217, 93, 131, 93) +
          t(195, 84, 'H⁺')
      )
    case 'C2023-北京-17':
      return fig(
        '由两条合成支路汇合到 J',
        tag(67, 57, 97, 'A 含羧基') +
          a(119, 57, 204, 57) +
          t(161, 48, 'C₂H₅OH') +
          t(223, 62, 'B') +
          a(239, 57, 293, 93) +
          t(262, 51, 'Zn') +
          tag(67, 136, 97, 'D  C₇H₆O') +
          a(119, 136, 204, 136) +
          t(161, 125, '经 E、F') +
          t(223, 141, 'G') +
          a(239, 136, 293, 101) +
          t(320, 101, 'J', red, 18)
      )
    default:
      return ''
  }
}
;
// exams.js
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
;
// recall.js
'use strict'
// A statement of confidence is evidence about recall only. It never awards a scored exercise.
const recallItems = () => [...papers.flatMap((p) => p.items), ...fieldExamples]
const memorySteps = [0, 1, 3, 7, 14, 30]
function validRecall(memory) {
  if (memory === undefined) return true
  const valid = new Set([...Object.keys(notes), ...recallItems().map((t) => t.key)])
  return (
    !!memory &&
    typeof memory === 'object' &&
    !Array.isArray(memory) &&
    Object.entries(memory).every(
      ([key, v]) =>
        valid.has(key) &&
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
  const level =
    value === 1 ? 0 : was?.day === day && was?.level ? was.level : Math.min(5, (was?.level || 0) + 1)
  db.memory[key] = { day, due: day + memorySteps[level], level }
  marks[key] = value
  save()
}
function recallSchedule() {
  const group = new Map()
  for (const kind of ['lesson', 'exam']) {
    for (const item of recallPool(kind)) {
      const due = recallDate(kind, item.key || item.id)
      if (!Number.isFinite(due)) continue
      const day = Math.max(0, due - today())
      if (!group.has(day)) group.set(day, { lesson: [], exam: [] })
      group.get(day)[kind].push(item)
    }
  }
  return group
}
function recallCount(kind) {
  return recallPool(kind).filter((it) => recallDate(kind, it.key || it.id) <= today()).length
}
function selectRecall(kind, scope = 'normal') {
  const exam = kind === 'exam',
    marked = recallMarks(kind)
  let source = route === 'exams' && exam ? selectedItems() : recallPool(kind)
  if (route === 'home' || route === 'review') {
    const topics = new Set(rangeSkills().map((s) => s.id))
    source = source.filter(
      (it) => marked[it.key || it.id] || (exam ? it.ids.every((id) => topics.has(id)) : topics.has(it.id))
    )
  }
  const when = (it) => recallDate(kind, it.key || it.id)
  const key = (it) => it.key || it.id
  if (scope === 'due') source = source.filter((it) => when(it) <= today())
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
     <div class="related">${missed.map((it) => btn(icon('book', 15) + esc(exam ? examLabel(it) : it.name), 'go:lesson/' + (exam ? it.ids[0] : it.id), 'text')).join('')}</div>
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
  return `<section class="recall-shortcuts">
   ${cardsHeader('快速回忆')}
   <div class="surface">
   ${[
     ['lesson', '遮住原理自测', 'book'],
     ['exam', '真题起手式', 'pencil'],
   ]
     .map(([k, name, sprite]) => {
       const count = recallCount(k)
       return btn(
         `${pixelArt(sprite, 30)}<span>${name}<small>${count ? count + ' 项到期' : '口述或写下第一步'}</small></span>${icon('right', 16)}`,
         'sprint:' + k,
         'retrieval-link'
       )
     })
     .join('')}
   <p>每组最多 5 题。优先复习到期项，其余从当前范围和学过的内容中选。</p></div>
 </section>`
}
;
// journal.js
'use strict'
function validJournal(x, ids) {
  return (
    Object.entries(x.journal || {}).every(
      ([key, n]) =>
        (ids.has(key) || Object.hasOwn(notes, key) || !!labNotes(key)) &&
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
    'data-journal="' + esc(key) + '"'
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
  if ($('noteSlot') && route === 'lesson' && args[0] === key) $('noteSlot').innerHTML = journalText(key)
}
function editJournal(key, extra = '') {
  const q = questions[key],
    lab = labNotes(key),
    s = q?.s || bySkill[key]
  if (!s && !lab) return
  const value = [db.journal[key]?.text || '', extra.trim()].filter(Boolean).join('\n')
  const clue = lab ? lab[2] : q ? q.text : s.lead
  pop(
    lab ? lab[1] + ' · 实验结论' : s.name + (q ? ' · 解题笔记' : ' · 课堂笔记'),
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
  return s.sub === 'P' ? conceptPhysics(s) : conceptChemistry(s)
}
function hintLesson(s) {
  const n = notes[s.id]
  return n
    ? `<div class="hintlesson"><b>${esc(n.question)}</b>${teachingVisual(s)}<p>${n.steps.map(esc).join('</p><p>')}</p></div>`
    : ''
}
function lessonActions(s) {
  const run = currentRun()
  return (
    '<div class="actions">' +
    (run ? action('继续上一组', 'resume') : '') +
    (run?.mode === 'lesson' && run.keys.includes(s.qs[0].key)
      ? ''
      : btn('开始闯关' + icon('arrow'), 'learn:' + s.id, run ? 'btn' : 'btn primary')) +
    '</div>'
  )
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
  const first = all.find((it) => it.ids[0] === s.id) || all[0]
  return (
    questionCard(first, s.id) +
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
  $('check').open = false
  el.innerHTML = icon(showRecall ? 'eye' : 'repeat', 16) + (showRecall ? '返回讲解' : '遮住讲解自测')
  el.setAttribute('aria-pressed', showRecall)
  document.title = (showRecall ? '自测' : bySkill[id].name) + ' · 理化岛'
  if (showRecall) {
    $('flash').innerHTML = flashQuestion(bySkill[id])
    $('recallWrite').value = ''
  }
  window.scrollTo(0, 0)
}
handlers.readPart = (part, el) => {
  const target = $(part)
  if (!target) return
  const section = el.closest('.reading-nav')
  for (const b of section.querySelectorAll('.read-link')) {
    b.classList.toggle('active', b === el)
    if (b === el) b.setAttribute('aria-current', 'location')
    else b.removeAttribute('aria-current')
  }
  target.focus({ preventScroll: true })
  target.scrollIntoView({ block: 'start' })
}
handlers.keepExample = (id) => {
  const field = $('working')
  if (field.value.trim()) editJournal(id, field.value)
  else field.focus()
}
function readMore(s) {
  const labs = labButtons(s)
  return `<section class="surface pagepiece bridge">
    ${labs ? `<h2>${pixelArt('flask', 25)}配套实验</h2><div class="related lab-links">${labs}</div>` : ''}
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
  </section>`
}
function recallCard(s, n) {
  return `<details class="surface pagepiece recall recall-only" id="recall" hidden>
    <summary>${pixelArt('idea', 28)}辨认模型与回忆原理${icon('down')}</summary>
    <div id="flash"></div>
    <label for="recallWrite">${esc(n.recall)}</label><textarea id="recallWrite" rows="2" placeholder="口头回答，或在这里试着写一下"></textarea>
    <details class="solution" id="check"><summary>核对要点${icon('down', 15)}</summary>
        <p>${esc(n.check)}</p>${selfRate('lesson', s.id, db.seen[s.id])}</details>
    <div class="actions">${btn(icon('eye', 16) + '返回讲解', 'unmask', 'text')}${lessonActions(s)}</div>
  </details>`
}
handlers.unmask = () => $('unmask').click()
function readingBar(s) {
  const parts = [
    ['insight', '图解'],
    ...(changes[s.id] ? [['trial', '变式']] : []),
    ['worked', '例题'],
    ['paperPiece', '真题'],
  ]
  const act =
    currentRun()?.mode === 'lesson' && currentRun().keys.includes(s.qs[0].key) ? 'resume' : 'learn:' + s.id
  return `<div class="reading-nav" role="group" aria-label="本节导航">
     ${parts.map(([part, label], i) => btn(label, 'readPart:' + part, 'read-link' + (i === 0 ? ' active' : ''), i === 0 ? 'aria-current="location"' : '')).join('')}
     <div class="spacer"></div>${progress(s)}
     ${btn((act === 'resume' ? '继续' : '闯关') + icon('arrow', 16), act, 'btn primary launch')}</div>`
}
function workedExample(s, n) {
  return `<article class="surface pagepiece example-page" id="worked" tabindex="-1">
      <div class="rowhead"><h2>${pixelArt('pencil', 26)}例题推演</h2></div>
      <p>${esc(n.example)}</p>
      <details class="attempt-steps"><summary>${icon('pen', 15)}写下第一步${icon('down', 15)}</summary>
        <label><span class="muted">先找已知条件，试着写出第一条关系。</span>
        <textarea id="working" maxlength="600" rows="2" placeholder="在这里试算，离开本页前可存入笔记"></textarea></label>
        <div class="save-draft">${btn(icon('note', 15) + '存入笔记', 'keepExample:' + s.id, 'text')}</div></details>
      <details class="solution"><summary>${icon('eye', 16)}核对解题过程${icon('down', 15)}</summary>
        <p>${esc(n.solution)}</p></details>
      <div class="actions">${lessonActions(s)}${progress(s)}</div>
    </article>`
}
pages.lesson = (id) => {
  const s = bySkill[id],
    n = notes[id]
  if (!s || !n) return jump('course', true)
  const a = topicStats[id]
  $('app').innerHTML = `
    <div class="lessontrail">
      ${btn(icon('back', 16) + esc(s.ch.book + ' · ' + s.ch.title), 'go:course/' + s.code, 'text muted', 'id="readerBack"')}
      <span class="muted" id="recallBack" hidden>${subjects[s.sub]}　/　自测</span>
      ${btn(icon('repeat', 16) + '遮住讲解自测', 'flipStudy:' + id, 'text', 'id="unmask" aria-pressed="false"')}
    </div>
    ${recallCard(s, n)}
    <div id="preview">
      <div class="reader-head">
        ${pixelArt(s.code, 52)}
        <div><h1>${esc(s.name)}</h1><p>${esc(s.lead)}</p></div>${journalButton(s.id)}
      </div>
      <div id="noteSlot">${journalText(id)}</div>
      ${readingBar(s)}
      <article class="surface reading" id="insight" tabindex="-1">
        <h2 class="inquiry">${esc(n.question)}</h2>
        <div class="insight-grid">
          <div class="teachingfig">${figureFrame(teachingVisual(s), '放大图解并标注')}</div>
          <div class="reasoning"><ol class="derivation">${n.steps.map((v) => '<li>' + esc(v) + '</li>').join('')}</ol></div>
        </div>
        <div class="method-strip"><div><b>${icon('bolt', 17)}解题依据</b><strong>${esc(s.rule)}</strong></div>
        <div><b>${icon('target', 17)}易错条件</b><span>${esc(s.trap)}</span></div></div>
      </article>
      <div class="studygrid">
        <section>
          ${
            changes[id]
              ? `<article class="surface pagepiece change-piece" id="trial" tabindex="-1">
          <div class="rowhead"><h2>${pixelArt('idea', 27)}换个条件</h2><small>${changes[id].kind === 'curve' ? '先判断，再动手验证' : '对比不同情形'}</small></div><div id="probeBody"></div></article>`
              : ''
          }
          ${workedExample(s, n)}
        </section>
        <aside>
          <section class="surface pagepiece paper-piece" id="paperPiece" tabindex="-1">
            <div class="rowhead"><h2>${pixelArt('chart', 26)}真题怎么考</h2>${btn('统计口径', 'examMethod', 'text muted')}</div>
            <div class="frequency">${a.hits} / ${a.total} 份样卷涉及　·　主考点卷均 ${rankFmt(a.average)} 分</div>
            ${pairDoor(s)}${featuredQuestions(s)}
          </section>
          ${readMore(s)}
        </aside>
      </div>
    </div>`
  if (changes[id]) mountProbe($('probeBody'), id)
  const focus = args[1]
  if (focus === 'recall') $('unmask').click()
  if (['trial', 'worked', 'paperPiece'].includes(focus)) {
    const el = document.querySelector('[data-act="readPart:' + focus + '"]')
    requestAnimationFrame(() => {
      if (el?.isConnected) el.click()
    })
  }
}

// In a wide layout the prediction and example paper start side by side.
// Keep the explicit selection on a tie and follow the next block as the reader scrolls.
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
;
// diagram-kit.js
'use strict'
// Small geometry library for original figures. All labels report givens, never option positions.
const plateKit = (() => {
  const ink = '#193d40',
    teal = '#147368',
    gold = '#e9a441',
    rust = '#ba4a22',
    gray = '#698887',
    pale = '#e6f4ef',
    warm = '#fff0dd',
    blue = '#3377a1',
    sky = '#e2f1f8',
    white = '#fff'
  const t = (x, y, s, c = ink, n = 14, a = 'middle') =>
    '<text x="' +
    x +
    '" y="' +
    y +
    '" fill="' +
    c +
    '" font-size="' +
    n +
    '" text-anchor="' +
    a +
    '">' +
    esc(s) +
    '</text>'
  const p = (d, c = ink, w = 1.7, f = 'none', dash = 'none') =>
    '<path d="' +
    d +
    '" stroke="' +
    c +
    '" stroke-width="' +
    w +
    '" fill="' +
    f +
    '" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="' +
    dash +
    '"/>'
  const l = (x, y, u, v, c = ink, w = 1.7, dash = 'none') =>
    p('M' + x + ' ' + y + 'L' + u + ' ' + v, c, w, 'none', dash)
  const b = (x, y, w, h, f = pale, c = ink, r = 4) =>
    '<rect x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '" fill="' +
    f +
    '" stroke="' +
    c +
    '" stroke-width="1.4" rx="' +
    r +
    '"/>'
  const o = (x, y, r = 4, f = teal, c = ink, w = 1.4) =>
    '<circle cx="' +
    x +
    '" cy="' +
    y +
    '" r="' +
    r +
    '" fill="' +
    f +
    '" stroke="' +
    c +
    '" stroke-width="' +
    w +
    '"/>'
  const ellipse = (x, y, rx, ry, f = pale, c = ink) =>
    '<ellipse cx="' +
    x +
    '" cy="' +
    y +
    '" rx="' +
    rx +
    '" ry="' +
    ry +
    '" fill="' +
    f +
    '" stroke="' +
    c +
    '" stroke-width="1.4"/>'
  const rep = (num, fn) => Array.from({ length: num }, (_, i) => fn(i)).join('')
  const g = (x, y, body, ang = 0, scale = 1) =>
    '<g transform="translate(' + x + ' ' + y + ') rotate(' + ang + ') scale(' + scale + ')">' + body + '</g>'
  const arrow = (x, y, u, v, c = teal, w = 1.8) =>
    l(x, y, u, v, c, w) + g(u, v, p('M0 0L-7 -3V3Z', c, 1, c), (Math.atan2(v - y, u - x) * 180) / Math.PI)
  const dim = (x, y, u, label, c = gray) =>
    p('M' + x + ' ' + (y - 5) + 'v10m0 -5H' + u + 'm0 -5v10', c, 1.2) + t((x + u) / 2, y + 18, label, ink, 13)
  const lab = (x, y, text, width = 110, alt = false, n = 14) =>
    b(x - width / 2, y - 15, width, 30, alt ? warm : pale, 'none', 6) +
    t(x, y + 5, text, alt ? rust : teal, n)
  const graph = (fn, a, z, color = teal, width = 2) =>
    p('M' + rep(Math.ceil(z - a) + 1, (i) => [a + i, fn(a + i).toFixed(2)].join(' ') + ' '), color, width)
  const pic = (title, body, h = 150) =>
    '<div class="island-fig"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 ' +
    h +
    '" role="img" aria-label="' +
    esc(title) +
    '" style="display:block;width:100%;height:auto;font:14px system-ui,sans-serif"><title>' +
    esc(title) +
    '</title>' +
    body +
    '</svg></div>'
  const grid = (x, y, w, h, dx, dy) =>
    rep(Math.floor(w / dx) + 1, (i) => l(x + i * dx, y, x + i * dx, y + h, pale, 1)) +
    rep(Math.floor(h / dy) + 1, (i) => l(x, y + i * dy, x + w, y + i * dy, pale, 1))
  const wave = (x, y, len, period, a = 12, color = teal, phase = 0) =>
    graph((i) => y - a * Math.sin(((i - x) * 2 * Math.PI) / period + phase), x, x + len, color)
  const cup = (x, y, w = 55, h = 60, ratio = 0.65, f = sky) =>
    g(
      x,
      y,
      b(1, h * (1 - ratio), w - 2, h * ratio - 1, f, 'none', 0) +
        p('M-4 0H0V' + (h - 3) + 'q0 3 3 3h' + (w - 6) + 'q3 0 3 -3V0h4', ink) +
        l(2, h * (1 - ratio), w - 2, h * (1 - ratio), teal, 1.2) +
        rep(4, (i) => l(2, (h * (i + 1)) / 5, 6 + (i % 2) * 3, (h * (i + 1)) / 5, gray, 1))
    )
  const drop = (x, y, c = blue) =>
    g(x, y, p('M0 -8C0 -6 -5 0 -5 3a5 5 0 1 0 10 0C5 0 0 -6 0 -8Z', c, 1.4, sky))
  const split = (x = 180) => l(x, 20, x, 132, '#d2e5df', 1.2, '3 4')
  const particle = (x, y, sign, r = 12) =>
    o(x, y, r, sign === '+' ? warm : sky, sign === '+' ? rust : blue) +
    t(x, y + 5, sign, sign === '+' ? rust : blue)
  // Process and comparison figures use a common colour key, read left-to-right or top-to-bottom.
  const flow = (title, nodes, over = [], under = []) => {
    const n = nodes.length,
      d = n === 2 ? 194 : 118
    const width = n === 2 ? 124 : 90
    return pic(
      title,
      nodes
        .map((node, i) => {
          const x = 180 + (i - (n - 1) / 2) * d
          return (
            lab(x, 65, node, width, i === n - 1, 13) +
            (i < n - 1 ? arrow(x + width / 2 + 4, 65, x + d - width / 2 - 4, 65, gray) : '') +
            (over[i] ? t(x, 29, over[i], gray, 13) : '') +
            (under[i] ? t(x, 106, under[i], ink, 13) : '')
          )
        })
        .join(''),
      128
    )
  }
  const compare = (title, top, rows) => {
    const h = 49 + rows.length * 35,
      cols = top.length,
      w = 336 / cols
    return pic(
      title,
      [top, ...rows]
        .map(
          (row, i) =>
            b(12, 8 + i * 35, 336, 33, i === 0 ? pale : i % 2 ? white : '#f5f8f6', 'none', 4) +
            row
              .map((cell, j) =>
                t(12 + w * (j + 0.5), 30 + 35 * i, cell, i === 0 ? teal : cell === '？' ? rust : ink, 13)
              )
              .join('')
        )
        .join(''),
      h
    )
  }
  return {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    flow,
    compare,
  }
})()
;
// probes.js
'use strict'
// Conditional prompts run on the same model in a lesson and on an expedition.
// A probe is feedback for the learner. It never marks a four-question lesson complete.
function probeRecord(m, i, key) {
  const bit = 1 << i
  const r = (db.probes[m.id] ??= { tries: 0, seen: 0, weak: 0 })
  r.tries++
  r.seen |= bit
  r.day = today()
  if (key === (i === 5 ? grounds[m.id] : changeTask(m, i)).key) r.weak &= ~bit
  else r.weak |= bit
  save()
}
function probeOptions(task, order) {
  return `<div class="forecast-options${task.options.every((o) => o.length <= 8) ? ' short' : ''}" role="group" aria-label="选择你的判断">${order.map((k, i) => `<button type="button" data-forecast="${k}"><span class="forecast-key">${'ABCDEF'[i]}</span><span>${esc(task.options[k])}</span><span class="forecast-state"></span></button>`).join('')}</div>`
}
function markForecast(container, task, k) {
  for (const el of container.querySelectorAll('[data-forecast]')) {
    const i = +el.dataset.forecast
    el.disabled = true
    if (i === task.key || i === k) {
      const right = i === task.key
      el.classList.add(right ? 'valid' : 'invalid')
      el.querySelector('.forecast-state').innerHTML = icon(right ? 'check' : 'x', 17)
      el.setAttribute(
        'aria-label',
        task.options[i] + (i === k ? '，你的选择' : '') + (right ? '，正确' : '，错误')
      )
    }
  }
  return `<div class="change-response ${task.key === k ? '' : 'revise'}" role="status">
      <strong>${task.key === k ? '判断正确' : '再看这一步'}</strong><p>${esc(task.explanation)}</p></div>`
}
function mountProbe(el, id) {
  const m = changes[id]
  if (!m || !el) return
  const history = new Map()
  const order = shuffle(m.options.map((_, j) => j))
  const total = m.cases?.length || 1
  const find = (s) => el.querySelector(s)
  function answer(i, k, fresh) {
    const task = changeTask(m, i)
    if (fresh) probeRecord(m, i, k)
    history.set(i, k)
    const area = find('.forecast-reveal')
    area.innerHTML = markForecast(el, task, k)
    if (m.kind === 'curve') {
      const canvas = document.createElement('div')
      area.append(canvas)
      mountCurve(canvas, m)
    } else if (history.size >= total) {
      area.innerHTML += `<details class="solution comparenotes"><summary>并排看 ${total} 种情况${icon('down', 15)}</summary>
        <ol>${m.cases.map((c) => `<li><span>${esc(c.prompt)}</span><strong>${esc(m.options[c.key])}</strong></li>`).join('')}</ol></details>`
    }
    if (total > 1) {
      const pip = el.querySelector(`[data-probe-page="${i}"]`)
      pip.innerHTML = icon(k === task.key ? 'check' : 'x', 15)
      pip.classList.add(k === task.key ? 'solved' : 'unsolved')
      pip.setAttribute('aria-label', `第 ${i + 1} 种情况，${k === task.key ? '正确' : '需复习'}`)
    }
    const next = m.cases?.findIndex((_, j) => !history.has(j))
    const again = next >= 0
    const actions = document.createElement('div')
    actions.className = 'probe-tools'
    actions.innerHTML =
      `<button type="button" class="text retry">${icon('repeat', 16)}再试一次</button>` +
      (again
        ? `<button type="button" class="btn advance">下一种情况${icon('arrow', 16)}</button>`
        : btn('再辨一道' + icon('right', 16), 'ground:' + id, 'btn extra-check'))
    area.append(actions)
    actions.querySelector('.retry').onclick = () => {
      history.delete(i)
      display(i, true)
    }
    if (again) actions.querySelector('.advance').onclick = () => display(next, true)
    if (fresh) {
      const lead = area.querySelector('.change-response')
      lead.tabIndex = -1
      lead.focus({ preventScroll: true })
      if (lead.getBoundingClientRect().bottom > innerHeight - 30) lead.scrollIntoView({ block: 'center' })
    }
  }
  function display(i, focus = false) {
    const task = changeTask(m, i)
    el.innerHTML = `<div class="foreword">${
      total > 1
        ? `<div class="probe-tabs" aria-label="切换情况">${m.cases
            .map((c, j) => {
              const attempted = history.has(j),
                ok = history.get(j) === c.key
              return `<button type="button" data-probe-page="${j}" aria-label="第 ${j + 1} 种情况${attempted ? (ok ? '，正确' : '，需复习') : ''}" aria-pressed="${i === j}" class="${attempted ? (ok ? 'solved' : 'unsolved') : ''}">${attempted ? icon(ok ? 'check' : 'x', 15) : j + 1}</button>`
            })
            .join('')}</div>`
        : ''
    }<p>${esc(task.setup)}</p></div>
      <h3 class="probe-prompt" tabindex="-1">${esc(task.prompt)}</h3>
      ${probeOptions(task, order)}<div class="forecast-reveal"></div>`
    for (const b of el.querySelectorAll('[data-probe-page]'))
      b.onclick = () => display(+b.dataset.probePage, true)
    for (const b of el.querySelectorAll('[data-forecast]'))
      b.onclick = () => answer(i, +b.dataset.forecast, true)
    if (history.has(i)) answer(i, history.get(i), false)
    if (focus) {
      find('.probe-prompt').focus({ preventScroll: true })
      if (el.getBoundingClientRect().top < 15) el.scrollIntoView({ block: 'start' })
    }
  }
  display(0)
}
// A single fixed scale per experiment. The discontinuity of static/sliding friction is
// rendered with open and closed endpoints. Quantum numbers and wave orders stay discrete.
function chartGrid(m) {
  const { t, l, o, p, pic, teal, gray, rust, ink, white } = plateKit
  const vals = m.points.map((x) => m.fn(x))
  const minY = Math.min(...vals, 0),
    maxY = Math.max(...vals, 0)
  const span = maxY - minY
  const factor = 10 ** Math.floor(Math.log10(span / 4))
  const chunk =
    ([1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((x) => x * factor >= span / 4 - 1e-12) || 10) * factor
  const bottom = Math.floor(minY / chunk + 1e-10),
    top = Math.ceil(maxY / chunk - 1e-10)
  const xVal = (x) => 50 + (290 * (x - m.min)) / (m.max - m.min)
  const yVal = (y) => 30 + (126 * (top - y / chunk)) / (top - bottom)
  const title = (name, unit) => name + (unit ? ' (' + unit + ')' : '')
  let base = t(10, 17, title(m.y, m.yu), ink, 13, 'start') + t(349, 197, title(m.x, m.xu), ink, 13, 'end')
  for (let n = bottom; n <= top; n++) {
    const y = yVal(n * chunk)
    base +=
      l(50, y, 340, y, n === 0 ? gray : '#dfeae6', n === 0 ? 1.35 : 1) +
      t(43, y + 4, changeFmt(n * chunk), gray, 12, 'end')
  }
  let ticks = m.discrete
    ? m.points
    : Array.from({ length: 5 }, (_, i) => m.points[Math.round((m.count * i) / 4)])
  if (ticks.length > 8) {
    const stride = Math.ceil((ticks.length - 1) / 5)
    ticks = ticks.filter((_, i) => i % stride === 0 || i === m.count)
  }
  for (const x of [...new Set(ticks)]) {
    const xx = xVal(x)
    base +=
      l(xx, 30, xx, 156, x === 0 ? gray : '#dfeae6', x === 0 ? 1.3 : 1) + t(xx, 174, changeFmt(x), gray, 12)
  }
  const point = (x) => xVal(x).toFixed(2) + ' ' + yVal(m.fn(x)).toFixed(2)
  if (m.discrete) {
    base += m.points.map((x) => o(xVal(x), yVal(m.fn(x)), 3.5, teal, white, 1)).join('')
  } else {
    // Interpolate the underlying law, not screen positions. Include exact endpoints, vertices,
    // phase boundaries and instrument marks even on a 320 px-wide phone.
    const count = Math.max(192, m.count)
    const list = [
      ...new Set(
        m.points.concat(Array.from({ length: count + 1 }, (_, i) => m.min + (i * (m.max - m.min)) / count))
      ),
    ].sort((a, b) => a - b)
    if (m.jumpAt != null) {
      const a = m.jumpAt,
        b = list.filter((x) => x > a)
      const limit = m.fn(a + 1e-8)
      base +=
        p(
          'M' +
            list
              .filter((x) => x <= a)
              .map(point)
              .join('L'),
          teal,
          2.4
        ) + p('M' + xVal(a) + ' ' + yVal(limit) + 'L' + b.map(point).join('L'), teal, 2.4)
      base += o(xVal(a), yVal(m.fn(a)), 3, teal, teal) + o(xVal(a), yVal(limit), 3, white, teal)
    } else base += p('M' + list.map(point).join('L'), teal, 2.4)
  }
  return (x) => {
    const a = xVal(x),
      b = yVal(m.fn(x))
    const focus =
      l(a, b, a, 156, rust, 1.1, '4 3') +
      l(50, b, a, b, rust, 1.1, '4 3') +
      o(xVal(m.from), yVal(m.fn(m.from)), 4.1, white, teal, 1.8) +
      o(a, b, 5.6, rust, white, 1.9)
    return pic(
      m.x +
        '与' +
        m.y +
        '的关系，' +
        m.x +
        changeFmt(x, m.xu) +
        '时，' +
        m.y +
        '为' +
        changeFmt(m.fn(x), m.yu),
      base + focus,
      205
    )
  }
}

const probeScenes = Object.create(null)
function mountCurve(root, m) {
  let pos = m.points.indexOf(m.to)
  const slider = (id, k, label) =>
    `<button type="button" data-knob="${id}" class="ico" aria-label="${label}">${icon(k, 18)}</button>`
  const alt = probeScenes[m.id]
  const graph = chartGrid(m)
  let inScene = !!alt
  let time = alt?.at ?? 1,
    request = null
  const valueX = (x) => changeFmt(x, m.xu)
  const valueY = (x) => changeFmt(m.fn(x), m.yu)
  const seekPoints = m.points.filter((x) => valueY(x) !== valueY(m.from) && valueY(x) !== valueY(m.to))
  root.className = 'probe-board'
  root.innerHTML = `<div class="probe-rows">${
    alt
      ? `<div class="segments">
      <button type="button" class="active" data-chart="scene" aria-pressed="true">${esc(alt.title || '示意图')}</button>
      <button type="button" data-chart="graph" aria-pressed="false">关系图</button></div>`
      : '<strong>拖动滑杆，验证关系</strong>'
  }
    <div class="chart-tools"><button type="button" class="text" data-knob="from">原条件</button>
    <button type="button" class="text" data-knob="to">新条件</button></div></div>
    <div class="probe-canvas"></div>
    <div class="caption-row"><span class="scene-note"></span>
    <button type="button" data-knob="play" class="text">${icon('play', 16)}演示</button></div>
    <div class="probe-values"><div><span>${esc(m.x)}</span><b></b></div><div><span>${esc(m.y)}</span><b></b></div></div>
    <div class="probe-slider">${slider('minus', 'minus', '调小' + m.x)}
        <input type="range" aria-label="${esc(m.x)}" min="0" step="1" max="${m.count}" value="${pos}">
        ${slider('plus', 'next', '调大' + m.x)}</div>
    <div class="seek-row"><span></span><button class="text" type="button" data-knob="target">换个目标${icon('repeat', 15)}</button></div>`
  const find = (s) => root.querySelector(s)
  const knob = (s) => find('[data-knob="' + s + '"]')
  const range = find('input')
  const canvas = find('.probe-canvas')
  const [xOut, yOut] = root.querySelectorAll('.probe-values b')
  let target = null
  function checkTarget(x) {
    const row = find('.seek-row')
    row.hidden = target === null
    if (target == null) return
    const ok = valueY(x) === valueY(target)
    row.querySelector('span').innerHTML =
      (ok ? icon('check', 18) + '已找到　' : '试着调到　') + esc(m.y) + ' <b>' + esc(valueY(target)) + '</b>'
    row.classList.toggle('found', ok)
    row.setAttribute('role', 'status')
  }
  function setTarget() {
    const options = seekPoints.filter(
      (x) => valueY(x) !== valueY(m.points[pos]) && (target == null || valueY(target) !== valueY(x))
    )
    if (!options.length) return
    // Prioritise readable reading targets so the inverse challenge rewards reasoning.
    const score = (x) => {
      const y = m.fn(x),
        simple = (n) => [1, 2, 4, 10, 20, 100].findIndex((i) => Math.abs(n * i - Math.round(n * i)) < 1e-8)
      const cost = (n) => (simple(n) < 0 ? 7 : simple(n))
      return 2 * cost(y) + cost(x) - (Math.abs(y) < 1e-9 ? 5 : 0)
    }
    const best = Math.min(...options.map(score))
    const easy = options.filter((x) => score(x) <= best + 1)
    target = easy[Math.floor(Math.random() * easy.length)]
    checkTarget(m.points[pos])
  }
  function redraw(x) {
    canvas.innerHTML = inScene ? alt.draw(x, time) : graph(x)
    find('.scene-note').textContent = inScene
      ? typeof alt.note === 'function'
        ? alt.note(x, time)
        : alt.note || ''
      : '空心点为原条件，实心橙点为当前值。'
  }
  function update() {
    const x = m.points[pos]
    range.value = pos
    range.setAttribute('aria-valuetext', valueX(x) + '，' + m.y + valueY(x))
    xOut.textContent = valueX(x)
    yOut.textContent = valueY(x)
    knob('plus').disabled = pos >= m.count
    knob('minus').disabled = pos === 0
    knob('from').setAttribute('aria-pressed', x === m.from)
    knob('to').setAttribute('aria-pressed', x === m.to)
    knob('play').hidden = !inScene || !alt?.duration
    redraw(x)
    checkTarget(x)
  }
  function stop() {
    if (request !== null) cancelAnimationFrame(request)
    request = null
    knob('play').innerHTML = icon('play', 15) + (time >= 1 ? '再演示' : '演示')
  }
  function change(i) {
    pos = Math.max(0, Math.min(i, m.count))
    if (inScene && alt.duration) {
      stop()
      time = alt.at ?? 1
    }
    update()
  }
  knob('play').onclick = () => {
    if (request !== null) {
      stop()
      return
    }
    if (time >= 1) time = 0
    const start = performance.now() - time * alt.duration
    knob('play').innerHTML = icon('pause', 15) + '暂停'
    let last = 0
    function frame(now) {
      if (!root.isConnected || document.hidden || !root.clientHeight) {
        stop()
        return
      }
      time = Math.max(0, Math.min((now - start) / alt.duration, 1))
      if (time === 1 || now - last >= 1000 / 30) {
        last = now
        redraw(m.points[pos])
      }
      if (time === 1) stop()
      else request = requestAnimationFrame(frame)
    }
    request = requestAnimationFrame(frame)
  }
  for (const tab of root.querySelectorAll('[data-chart]'))
    tab.onclick = () => {
      stop()
      inScene = tab.dataset.chart === 'scene'
      for (const b of root.querySelectorAll('[data-chart]')) {
        b.setAttribute('aria-pressed', b === tab)
        b.classList.toggle('active', b === tab)
      }
      update()
    }
  knob('from').onclick = () => change(m.points.indexOf(m.from))
  knob('to').onclick = () => change(m.points.indexOf(m.to))
  knob('minus').onclick = () => change(pos - 1)
  knob('plus').onclick = () => change(pos + 1)
  knob('target').onclick = setTarget
  knob('target').hidden = new Set(seekPoints.map(valueY)).size < 2
  range.oninput = () => change(+range.value)
  let pointer = null
  const locate = (e) => {
    const a = canvas.querySelector('svg').getBoundingClientRect()
    change(Math.round(((((e.clientX - a.left) * 360) / a.width - 50) * m.count) / 290))
  }
  canvas.onpointerdown = (e) => {
    if (inScene || e.button !== 0 || pointer !== null) return
    canvas.setPointerCapture(e.pointerId)
    pointer = e.pointerId
    locate(e)
  }
  canvas.onpointermove = (e) => {
    if (e.pointerId === pointer) locate(e)
  }
  canvas.onpointerup =
    canvas.onpointercancel =
    canvas.onlostpointercapture =
      () => {
        pointer = null
      }
  setTarget()
  update()
}
handlers.ground = (id) => {
  const task = grounds[id]
  pop(
    '再辨一道 · ' + bySkill[id].name,
    `<div id="extraGround"><p class="probe-prompt">${esc(task.prompt)}</p>
       ${probeOptions(task, shuffle([0, 1, 2]))}<div class="ground-result"></div></div>`
  )
  const el = $('extraGround')
  for (const b of el.querySelectorAll('[data-forecast]'))
    b.onclick = () => {
      const k = +b.dataset.forecast
      probeRecord(changes[id], 5, k)
      const result = el.querySelector('.ground-result')
      result.innerHTML =
        markForecast(el, task, k) +
        `<div class="actions">${k !== task.key ? btn(icon('repeat', 16) + '再试一次', 'ground:' + id, 'text') : ''}${btn('返回讲解', 'close', 'btn')}</div>`
      result.tabIndex = -1
      result.focus()
    }
}
;
// comparison-art.js
'use strict'
const comparisonArt = Object.create(null)
function pairedFigure(pair, i) {
  if (i === 2 || !comparisonArt[pair.id]) return ''
  return comparisonArt[pair.id](i)
}
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
  } = plateKit
  const plot = (name, body, y = 'U', x = 'I') =>
    pic(
      name,
      grid(67, 15, 228, 84, 38, 21) +
        arrow(67, 99, 311, 99, gray) +
        arrow(67, 99, 67, 6, gray) +
        t(44, 17, y) +
        t(324, 104, x) +
        t(56, 114, 'O', gray, 13) +
        body,
      121
    )
  comparisonArt['P12-3'] = (i) =>
    i
      ? plot(
          '两张图上的截距。图Ⅰ的纵轴读数为 1.80 V，图Ⅱ的横轴读数为 0.40 A。',
          l(67, 17, 272.2, 99, teal, 2.6) +
            l(67, 21.56, 295, 99, rust, 2.6) +
            o(67, 17, 3, teal, teal) +
            t(54, 38, '1.80', teal, 13, 'end') +
            o(295, 99, 3, rust, rust) +
            t(295, 116, '0.40', rust) +
            t(135, 78, '图Ⅰ', teal) +
            t(226, 52, '图Ⅱ', rust),
          'U/V',
          'I/A'
        )
      : plot(
          '修正横坐标，在同一电压下横坐标增加 U 除以电压表内阻。',
          l(67, 30, 260, 99, ink, 2) +
            o(130, 52.5, 4, teal, teal) +
            arrow(138, 52.5, 209, 52.5, rust) +
            o(214, 52.5, 4, white, rust) +
            t(181, 37, '＋U/Rᵥ', rust, 15) +
            t(120, 75, 'I', ink) +
            t(236, 76, 'I＋U/Rᵥ', rust)
        )
  comparisonArt['P15-2'] = (i) =>
    i
      ? pic(
          '纵轴为线长 l，横轴为周期平方。画直线时没有要求经过原点。',
          grid(62, 12, 238, 91, 34, 22.75) +
            arrow(62, 84, 314, 84, gray) +
            arrow(62, 108, 62, 6, gray) +
            t(43, 15, 'l') +
            t(331, 90, 'T²') +
            t(48, 99, 'O', gray) +
            l(62, 103, 296, 13, teal, 2) +
            rep(5, (i) => o(127 + 39 * i, 78 - 15 * i, 4, white, teal, 2)) +
            l(62, 103, 35, 103, rust, 1.5, '3 3') +
            t(25, 109, '?', rust, 16),
          121
        )
      : pic(
          '悬点到球顶之间是线长 l。球顶到球心还隔着半径 r。',
          p('M89 14H245', ink, 3) +
            rep(15, (j) => l(96 + 10 * j, 14, 103 + 10 * j, 7, gray, 1)) +
            o(157, 14, 3, ink) +
            l(157, 14, 157, 73) +
            o(157, 93, 20, warm, rust, 2) +
            o(157, 93, 3, rust, rust) +
            l(157, 73, 157, 93, rust) +
            l(157, 73, 214, 73, gray, 1, '4 4') +
            l(157, 93, 214, 93, gray, 1, '4 4') +
            p('M210 14v59m-5 0h10', teal, 1.6) +
            l(210, 73, 210, 93, rust, 1.6) +
            t(226, 49, 'l', teal, 16) +
            t(226, 87, 'r', rust, 16) +
            t(118, 99, '球心', rust, 14, 'end') +
            t(135, 41, '悬点', teal, 14, 'end'),
          121
        )
})()
;
// contrasts-motion.js
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const axes = (y, x, h = 97) =>
    arrow(48, h, 318, h, gray) +
    arrow(48, h, 48, 7, gray) +
    t(332, h + 5, x) +
    (y === 'v' ? t(44, 50, 'v/(m/s)', ink, 12, 'end') : t(24, 18, y)) +
    t(36, h + 15, 'O', gray, 13)
  A['P01-1'] = (i) =>
    i
      ? pic(
          '沿弯曲道路从甲地到乙地。道路长 7500 km，直线距离 2000 km。',
          p('M34 66 C72 -46 103 138 153 66 S220 8 237 55 S274 128 326 66', teal, 3) +
            l(34, 66, 326, 66, rust, 1.6, '5 4') +
            t(177, 92, '2,000 km', rust) +
            t(123, 20, '7,500 km', teal) +
            o(34, 66, 4) +
            o(326, 66, 4) +
            t(34, 90, '甲') +
            t(326, 45, '乙'),
          121
        )
      : pic(
          '哑铃由下向上移动 0.50 m 后放回。',
          rep(2, (j) =>
            g(
              158,
              j ? 94 : 28,
              b(-39, -3, 78, 6, gray, ink, 1) +
                rep(
                  2,
                  (k) =>
                    b(k ? 28 : -37, -15, 9, 30, j ? pale : warm, ink, 2) +
                    b(k ? 37 : -44, -10, 7, 20, ink, ink, 1)
                )
            )
          ) +
            arrow(94, 94, 94, 28, teal) +
            arrow(222, 28, 222, 94, rust) +
            t(55, 67, '0.50 m') +
            t(284, 66, '× 10 组', teal),
          121
        )
  A['P01-2'] = (i) =>
    pic(
      i ? '时间 t 对树编号 N 的折线，先陡后缓。' : '位置 x 对时间 t 的折线，先陡后缓。',
      grid(48, 13, 244, 84, 61, 21) +
        axes(i ? 't' : 'x', i ? 'N' : 't') +
        p('M48 97 170 34 292 13', i ? rust : teal, 2.6) +
        l(170, 34, 170, 97, gray, 1.2, '3 3') +
        rep(5, (k) =>
          o(48 + 61 * k, 97 - 31.5 * Math.min(k, 2) - 10.5 * Math.max(0, k - 2), 3, white, i ? rust : teal)
        ) +
        t(170, 114, i ? '2' : '10') +
        t(292, 114, i ? '4' : '20') +
        t(134, 24, '前段', teal) +
        t(241, 49, '后段', rust),
      121
    )
  A['P02-1'] = (i) =>
    pic(
      i ? '速度起止均为零，在 2 秒时达峰。' : '速度从 60 线性减至 50 米每秒。',
      axes('v', 't/s') +
        (i
          ? p('M48 97L168 24L288 97Z', teal, 2, pale) +
            l(168, 24, 168, 97, gray, 1.4, '4 4') +
            t(168, 17, 'vₘ', rust) +
            t(168, 114, '2') +
            t(288, 114, '4')
          : p('M48 19L288 32V97H48Z', teal, 2, pale) +
            t(30, 24, '60', ink, 13) +
            t(288, 24, '50') +
            t(288, 114, '200') +
            t(169, 67, '匀减速', teal)),
      121
    )
  A['P02-2'] = (i) =>
    pic(
      i ? '从 30 米每秒开始制动，2 秒时仍在制动。' : '速度降到零后保持静止。',
      axes('v', 't/s') +
        (i
          ? p('M48 97V19L208 71V97Z', 'none', 0, pale) +
            l(48, 19, 272, 91, teal, 2.5) +
            l(208, 71, 208, 97, rust, 1.4, '3 3') +
            t(208, 58, '?', rust, 17) +
            t(24, 24, '30') +
            t(226, 25, 'F＝2×10⁴ N', rust)
          : p('M48 97V19L208 97Z', 'none', 0, pale) +
            p('M48 19L208 97H288', teal, 2.5) +
            t(24, 24, '10') +
            t(249, 71, '停车', rust) +
            t(288, 114, '3')) +
        t(208, 114, '2'),
      121
    )
  A['P02-3'] = (i) =>
    i
      ? pic(
          '原子团竖直上升后又回落。',
          l(162, 18, 162, 110, gray, 1, '4 4') +
            rep(3, (k) =>
              g(
                162,
                20 + 21 * k * k,
                rep(7, (a) =>
                  o(
                    Math.cos(a * 0.9) * 8,
                    Math.sin(a * 0.9) * 8,
                    2,
                    k === 0 ? warm : pale,
                    k === 0 ? rust : teal
                  )
                )
              )
            ) +
            arrow(123, 98, 123, 43) +
            t(93, 75, '上行', teal) +
            arrow(202, 43, 202, 98, rust) +
            t(235, 75, '下行', rust) +
            t(222, 24, '最高点', rust),
          121
        )
      : pic(
          '一块石头单独下落，另两块从同一高度绑在一起下落。',
          l(46, 18, 312, 18, gray, 1, '4 4') +
            o(92, 37, 18, pale, teal) +
            o(234, 37, 18, pale, teal) +
            o(268, 37, 16, warm, rust) +
            b(214, 33, 73, 8, gold, ink, 3) +
            rep(2, (j) => arrow(92 + 159 * j, 61, 92 + 159 * j, 92, gray)) +
            t(92, 112, '单独') +
            t(251, 112, '绑成整体'),
          121
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const floor = (x, y, w) =>
    p(`M${x} ${y}h${w}`, ink, 2) +
    rep(Math.floor(w / 12), (j) => l(x + 12 * j + 5, y + 1, x + 12 * j - 1, y + 7, gray, 1))
  A['P03-1'] = (i) =>
    i
      ? pic(
          '雪车在斜面上滑行，斜面对车的支持力垂直斜面向上。',
          g(
            174,
            66,
            floor(-130, 12, 260) +
              p('M-40 -17H29Q53 -17 57 4H-27Z', teal, 1.8, pale) +
              p('M-23 4v8h50l9 -8') +
              arrow(1, 7, 1, -49, rust, 2),
            18
          ) +
            t(225, 26, '支持力', rust) +
            arrow(230, 58, 282, 75) +
            t(268, 49, '下滑', teal),
          121
        )
      : pic(
          '接力时甲推乙，接触处产生相互作用。',
          floor(36, 94, 288) +
            rep(2, (j) =>
              g(
                135 + 80 * j,
                55,
                o(4, -21, 10, j ? warm : pale, j ? rust : teal) +
                  p('M4 -11L-7 13 3 21 -16 35M-7 13L22 33M0 -3L20 3 39 -2', j ? rust : teal, 5) +
                  l(-25, 36, -9, 36, ink, 2) +
                  l(16, 35, 32, 35, ink, 2)
              )
            ) +
            l(174, 53, 210, 60, teal, 4) +
            t(93, 58, '甲', teal, 16) +
            t(275, 58, '乙', rust, 16) +
            arrow(206, 14, 266, 14),
          121
        )
  A['P03-2'] = (i) =>
    i
      ? pic(
          '墨条相对砚台向左滑动，砚台保持静止。',
          floor(37, 94, 286) +
            b(93, 69, 174, 25, pale, teal, 9) +
            b(104, 66, 152, 6, teal, teal, 3) +
            g(164, 66, b(-8, -55, 16, 53, ink, ink, 2), 20) +
            t(183, 87, '砚台', teal) +
            arrow(151, 28, 83, 28, rust) +
            t(118, 20, '研磨', rust) +
            t(220, 32, '墨条'),
          121
        )
      : pic(
          '钢管斜靠在地面，上端悬挂的绳子竖直。',
          floor(46, 100, 272) +
            l(222, 11, 285, 11, ink, 3) +
            l(254, 11, 254, 44, teal, 2) +
            g(110, 95, b(0, -5, 153, 10, warm, rust, 4), -20) +
            t(279, 35, '绳', teal) +
            t(174, 46, '钢管', rust) +
            t(76, 88, '粗糙面', gray),
          121
        )
  A['P03-3'] = (i) =>
    i
      ? pic(
          '水平风力向右，重力竖直向下。',
          floor(60, 77, 240) +
            p('M139 77L118 50L155 22L205 18L234 43L221 77Z', ink, 1.8, pale) +
            arrow(40, 47, 110, 47, teal, 2.5) +
            t(74, 36, '75 N', teal) +
            o(175, 47, 3) +
            arrow(175, 47, 175, 110, rust, 2.5) +
            t(209, 109, '100 N', rust),
          121
        )
      : pic(
          '两股绳对称悬吊钢管，各自与中线成 60 度角。',
          p('M61 82L180 13L299 82', teal, 2) +
            b(30, 82, 300, 18, pale, ink, 4) +
            l(180, 13, 180, 76, gray, 1, '4 3') +
            p('M149 31Q159 48 180 49Q201 48 211 31', rust, 1.2) +
            t(148, 61, '60°', rust) +
            t(212, 61, '60°', rust) +
            o(180, 13, 4) +
            t(180, 96, '100 N'),
          121
        )
  A['P04-1'] = (i) =>
    i
      ? pic(
          '撤去动力后列车向右滑行，阻力向左。',
          floor(31, 87, 299) +
            p('M95 40H198Q228 43 267 75Q272 82 264 82H95Z', ink, 2, pale) +
            p('M205 46L221 59H237Q215 46 205 46', teal, 1.4, teal) +
            rep(4, (j) => b(104 + 24 * j, 48, 15, 10, sky, teal, 2)) +
            arrow(93, 61, 31, 61, rust) +
            t(63, 49, '阻力', rust) +
            arrow(207, 25, 278, 25) +
            t(295, 30, 'v', teal),
          121
        )
      : pic(
          '火箭推力向上，重力向下。',
          p('M154 25L166 7L178 25V83H154Z', ink, 1.8, pale) +
            b(146, 51, 8, 34, sky, teal) +
            b(178, 51, 8, 34, sky, teal) +
            o(166, 32, 6, white, teal) +
            p('M158 87L166 111L174 87', rust, 1.6, gold) +
            arrow(124, 71, 124, 10, teal, 2.5) +
            t(72, 33, '推力 F', teal) +
            arrow(207, 50, 207, 101, rust, 2.5) +
            t(254, 84, '重力 mg', rust),
          121
        )
  A['P04-2'] = (i) =>
    i
      ? pic(
          '伞下的返回舱下降，前后的速度箭头都向下，后一个更短。',
          p('M101 42C121 -4 195 -4 215 42Q196 32 177 42Q158 32 139 42Q120 32 101 42Z', rust, 2, warm) +
            p('M101 42L147 86L139 42M215 42L169 86L177 42', gray, 1.4) +
            p('M145 84H171L184 106H132Z', teal, 2, pale) +
            arrow(66, 20, 66, 90, teal, 2.5) +
            arrow(271, 20, 271, 55, teal, 2.5) +
            t(66, 111, '开伞前', teal) +
            t(271, 80, '减速中', teal),
          121
        )
      : pic(
          '秤在上行电梯内，向上的速度箭头越来越长。',
          b(122, 9, 100, 100, pale, ink, 2) +
            b(145, 94, 52, 9, white, ink, 3) +
            o(171, 33, 9, warm, rust) +
            p('M171 44V68L159 91M171 68L184 91M150 60L171 49L191 60', teal, 4) +
            arrow(74, 93, 74, 60) +
            t(74, 47, '起初', teal) +
            arrow(277, 93, 277, 18) +
            t(310, 49, '稍后', teal),
          121
        )
  const belt = (alt) =>
    g(
      183,
      alt ? 73 : 77,
      b(-115, -8, 230, 28, pale, teal, 14) +
        rep(2, (j) => o(j ? 101 : -101, 6, 10, white, teal)) +
        rep(10, (j) => l(j * 20 - 92, 1, j * 20 - 85, 11, teal)) +
        b(-30, -41, 60, 32, warm, rust) +
        arrow(44, -21, 106, -21) +
        t(75, -31, '带速', teal),
      alt ? -17 : 0
    )
  A['P04-3'] = (i) =>
    pic(
      i ? '倾斜传送带向上，物块随带匀速。' : '水平传送带向右，物块随带匀速。',
      belt(i) +
        (i
          ? p('M142 106H242', gray, 1, 'none', '4 3') +
            p('M199 89Q203 96 203 106', ink, 1) +
            t(216, 101, 'θ') +
            t(65, 33, '匀速上行', teal)
          : t(96, 39, '匀速', teal)),
      121
    )
  A['P04-4'] = (i) =>
    pic(
      i ? '板向右压缩弹簧。' : '牵引力与地面摩擦力方向相反。',
      floor(38, 96, 277) +
        b(98, 72, 150, 22, pale, teal) +
        b(132, 37, 63, 34, warm, rust) +
        t(164, 59, 'm', rust) +
        arrow(122, 20, 202, 20) +
        t(229, 25, '共速', teal) +
        (i
          ? p('M248 83h6l4 -10 6 20 6 -20 6 20 6 -20 6 20 6 -20 6 10h9', teal) + l(309, 52, 309, 96, ink, 3)
          : arrow(249, 83, 322, 83, teal, 2) +
            arrow(97, 94, 24, 94, rust, 2) +
            t(283, 68, '牵引力', teal) +
            t(55, 78, '摩擦力', rust)),
      121
    )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  A['P05-1'] = (i) =>
    i
      ? pic(
          '两颗行星在太阳两侧，两者均沿逆时针方向公转。',
          o(173, 61, 27, 'none', gray) +
            o(173, 61, 52, 'none', gray) +
            o(173, 61, 11, gold, rust) +
            o(146, 61, 6, sky, blue) +
            o(225, 61, 5, warm, rust) +
            arrow(146, 67, 146, 107, blue) +
            arrow(225, 56, 225, 26, rust) +
            t(94, 61, '地球', blue) +
            t(272, 61, '火星', rust) +
            t(173, 23, '日', rust, 13),
          121
        )
      : pic(
          '桥架向东平移 8 米，小车相对桥架向北走 6 米。',
          grid(70, 12, 204, 84, 17, 14) +
            arrow(101, 96, 213, 96) +
            arrow(213, 96, 213, 12, rust) +
            l(101, 96, 213, 12, blue, 2, '5 4') +
            o(101, 96, 3) +
            o(213, 12, 3, warm, rust) +
            t(157, 114, '8 m', teal) +
            t(244, 59, '6 m', rust) +
            t(114, 40, '对地？', blue) +
            arrow(302, 60, 302, 21, gray) +
            t(323, 26, '北'),
          121
        )
  A['P05-2'] = (i) =>
    i
      ? pic(
          '甲落点的水平距离和落差为 1 米与 0.2 米，乙为 2 米与 0.8 米。',
          ellipse(50, 21, 30, 5, pale, teal) +
            o(58, 13, 5, teal) +
            l(58, 14, 314, 14, gray, 1, '4 4') +
            arrow(64, 14, 104, 14, blue, 2) +
            rep(2, (j) =>
              g(
                163 + 105 * j,
                35 + 63 * j,
                ellipse(0, 4, 25, 5, pale, teal) +
                  l(0, 0, 0, -21 - j * 63, rust, 1.2, '4 3') +
                  t(j ? 39 : 0, j ? 9 : 24, j ? '乙' : '甲', teal)
              )
            ) +
            t(293, 65, '0.8 m', rust),
          121
        )
      : pic(
          '同一击球点的俯视图，两条水平位移一长一短。',
          b(34, 14, 290, 92, pale, teal, 2) +
            l(182, 15, 182, 105, teal, 1, '3 3') +
            o(69, 61, 5) +
            arrow(69, 61, 281, 32) +
            arrow(69, 61, 227, 90, rust) +
            t(144, 32, '甲 12 m', teal) +
            t(138, 99, '乙 9 m', rust) +
            t(294, 94, '俯视', gray, 13),
          121
        )
  A['P05-3'] = (i) =>
    i
      ? pic(
          '同一出发点与落点，甲水平飞出，乙斜向上飞出。',
          p('M24 54H57V102H329', ink, 2) +
            p('M57 54Q182 54 307 102', teal, 2.2) +
            p('M57 54Q182 -30 307 102', rust, 2.2) +
            o(57, 54, 4) +
            o(307, 102, 3) +
            t(157, 89, '甲', teal) +
            t(226, 22, '乙', rust),
          121
        )
      : pic(
          '两个初速度矢量的竖直分量相同，水平分量不同。',
          l(50, 100, 309, 100, gray) +
            arrow(74, 100, 74, 21, blue) +
            arrow(74, 100, 173, 21, teal) +
            arrow(74, 100, 279, 21, rust) +
            l(74, 21, 279, 21, gray, 1, '4 3') +
            t(48, 66, 'vᵧ₀', blue) +
            t(176, 46, '甲', teal) +
            t(285, 49, '乙', rust),
          121
        )
  A['P06-1'] = (i) =>
    i
      ? pic(
          '两点固定在同一块手绢上，到中心距离不同。',
          g(
            177,
            61,
            b(-58, -38, 116, 76, pale, teal, 2) +
              o(0, 0, 3) +
              l(0, 0, 45, 0, rust, 1.7) +
              o(26, 0, 4, white, teal) +
              o(45, 0, 4, warm, rust),
            -18
          ) +
            t(82, 43, '近点 d', teal) +
            l(110, 46, 198, 53, teal, 1, '4 3') +
            t(270, 34, '远点 √3d', rust) +
            l(222, 46, 254, 39, rust, 1, '4 3'),
          121
        )
      : pic(
          '外啮合的两个齿轮，节圆在切点接触。',
          o(124, 58, 45, pale, teal) +
            o(184, 58, 15, warm, rust) +
            rep(24, (j) => g(124, 58, b(42, -3, 5, 6, pale, teal, 1), j * 15 + 7.5)) +
            rep(8, (j) => g(184, 58, b(12, -3, 5, 6, warm, rust, 1), j * 45)) +
            o(124, 58, 3) +
            o(184, 58, 3, rust, rust) +
            l(124, 58, 184, 58) +
            t(143, 48, '3r', teal) +
            t(218, 46, 'r', rust) +
            l(177, 57, 211, 48, rust, 1, '4 3') +
            arrow(169, 76, 169, 94, gray) +
            t(211, 95, '接触点'),
          121
        )
  A['P06-2'] = (i) =>
    pic(
      i ? '球在圆弧顶点的内侧。' : '车在圆弧顶点的外侧。',
      p('M95 109 A85 85 0 0 1 265 109', ink, 2.2) +
        l(180, 24, 180, 109, gray, 1, '4 4') +
        o(180, 109, 3) +
        t(207, 114, '圆心', gray) +
        t(162, 75, 'R') +
        (i
          ? o(180, 35, 11, warm, rust) + arrow(198, 37, 252, 37, teal) + t(301, 40, '内侧', rust)
          : b(163, 7, 34, 11, pale, teal, 2) +
            o(172, 21, 3, ink) +
            o(188, 21, 3, ink) +
            arrow(204, 14, 261, 14, teal) +
            t(298, 21, '外侧', teal)),
      121
    )
  A['P07-1'] = (i) =>
    i
      ? pic(
          '钩码在月面静止，弹簧秤读数 W。',
          p('M53 111Q180 86 307 111', gray, 2) +
            l(182, 10, 182, 24) +
            l(157, 10, 207, 10, ink, 3) +
            b(162, 24, 40, 39, pale, teal) +
            t(182, 49, 'W', teal) +
            l(182, 63, 182, 73) +
            b(171, 73, 22, 18, warm, rust) +
            t(232, 88, '钩码', rust) +
            t(107, 96, '月面', gray),
          121
        )
      : pic(
          '探测器围绕行星作匀速圆周运动。',
          o(177, 60, 50, 'none', gray) +
            o(177, 60, 18, pale, teal) +
            t(177, 65, 'M') +
            l(195, 60, 227, 60, gray, 1.5, '4 4') +
            o(227, 60, 5, warm, rust) +
            t(207, 50, 'r') +
            t(262, 65, 'm', rust) +
            arrow(227, 48, 227, 17, teal) +
            t(97, 65, '周期 T'),
          121
        )
  A['P07-2'] = (i) =>
    i
      ? pic(
          '两圆轨道半径为 r 和 4r。',
          o(164, 60, 52, 'none', gray) +
            o(164, 60, 13, 'none', gray) +
            o(164, 60, 6, sky, blue) +
            o(177, 60, 3, teal, teal) +
            o(112, 60, 4, warm, rust) +
            t(193, 65, 'r', teal) +
            l(112, 60, 157, 60, gray, 1.6, '4 4') +
            t(137, 51, '4r', rust),
          121
        )
      : pic(
          '低轨道在点 P 处与一条转移椭圆相切。',
          ellipse(177, 62, 72, 54, 'none', teal) +
            o(129.38, 62, 24.38, 'none', gray) +
            o(129.38, 62, 8, sky, blue) +
            o(105, 62, 4, warm, rust) +
            t(83, 67, 'P', rust) +
            t(189, 67, '转移轨道', teal) +
            arrow(105, 53, 105, 18, teal),
          121
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  A['P08-1'] = (i) =>
    i
      ? pic(
          '箱子向上加速，起重绳也向上拉箱子。',
          l(122, 13, 235, 13, ink, 3) +
            l(180, 13, 180, 70) +
            b(142, 69, 76, 39, warm, rust) +
            t(180, 94, 'm', rust) +
            arrow(170, 67, 170, 23) +
            t(146, 39, 'F', teal) +
            arrow(245, 84, 245, 38, rust) +
            t(270, 58, 'a', rust) +
            arrow(115, 86, 115, 41) +
            t(93, 64, 'v', teal),
          121
        )
      : pic(
          '恒功率向右牵引，阻力向左。',
          l(42, 97, 317, 97) +
            b(125, 45, 88, 34, pale, teal) +
            o(143, 88, 9, sky, ink) +
            o(195, 88, 9, sky, ink) +
            t(169, 67, 'P 恒定', teal) +
            arrow(126, 62, 63, 62, rust) +
            arrow(213, 62, 290, 62, teal) +
            t(91, 49, '阻力', rust) +
            t(258, 49, '牵引力', teal) +
            arrow(140, 23, 206, 23, teal) +
            t(223, 27, 'v', teal),
          121
        )
  A['P08-2'] = (i) =>
    i
      ? pic(
          '沿粗糙斜坡从静止滑下，落差 5 米。',
          p('M72 28L237 99H315', ink, 2) +
            l(72, 28, 72, 99, teal, 1.5, '4 3') +
            l(72, 99, 237, 99, gray, 1.2, '4 3') +
            g(93, 36, b(-18, -19, 36, 18, warm, rust), 23.3) +
            t(44, 67, '5 m', teal) +
            arrow(240, 89, 303, 89, rust) +
            t(273, 75, '8 m/s', rust) +
            t(175, 29, '从静止开始'),
          121
        )
      : pic(
          '学生在水平列车内随座位加速。',
          b(46, 36, 252, 63, sky, ink, 6) +
            rep(4, (j) => b(59 + 62 * j, 45, 41, 34, white, gray, 3)) +
            p('M131 52V70H149', gray, 4) +
            o(138, 54, 4, warm, rust) +
            p('M138 60V66H150L154 76', teal, 4) +
            l(36, 106, 324, 106) +
            arrow(121, 26, 240, 26) +
            t(196, 19, '144 km/h', teal),
          121
        )
  A['P08-3'] = (i) =>
    i
      ? pic(
          '三个碎片在同一点飞出，初速率相同，方向不同。',
          l(43, 110, 327, 110, gray, 2) +
            o(138, 54, 5, ink) +
            rep(3, (j) => g(138, 54, arrow(6, 0, 65, 0, [teal, blue, rust][j]), j * 40 - 40)) +
            t(103, 59, 'v₀') +
            t(280, 60, '仅受重力', teal) +
            l(73, 54, 73, 110, gray, 1, '4 4') +
            t(55, 89, 'h', gray),
          121
        )
      : pic(
          '球在空气阻力作用下回到同一水平面。',
          b(29, 91, 302, 9, pale, teal) +
            p('M57 86C130 -18 200 -2 289 86', teal, 2, 'none', '4 4') +
            o(57, 85, 6, warm, rust) +
            o(289, 85, 6, warm, rust) +
            arrow(108, 54, 78, 82, rust) +
            arrow(249, 77, 215, 49, rust) +
            t(164, 69, '空气阻力', rust),
          121
        )
  A['P08-4'] = (i) =>
    i
      ? pic(
          '沿斜道上滑再滑回，上滑摩擦力 4 牛，下滑 2 牛。',
          g(
            175,
            75,
            l(-126, 0, 126, 0, ink, 2) +
              b(-102, -23, 36, 22, pale, teal) +
              arrow(-54, -15, 91, -15, teal) +
              arrow(91, 14, -62, 14, rust),
            -16
          ) +
            t(165, 28, '上滑 3 m', teal) +
            t(248, 96, '下滑 3 m', rust),
          121
        )
      : pic(
          '地面参考系内块走了 5 米，板走了 3 米。',
          b(40, 74, 190, 23, pale, teal) +
            b(40, 48, 40, 26, warm, rust) +
            arrow(86, 61, 306, 61, rust) +
            arrow(86, 85, 218, 85, teal) +
            t(200, 46, '块 5 m', rust) +
            t(278, 91, '板 3 m', teal) +
            l(86, 60, 86, 110, gray, 1, '3 3'),
          121
        )
})()
;
// contrasts-fields.js
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  A['P09-1'] = (i) =>
    i
      ? pic(
          '初始电荷量分别是正 4、0、负 10 微库仑。乙先碰甲再碰丙。',
          rep(3, (j) =>
            g(
              72 + j * 108,
              60,
              o(0, 0, 25, [warm, pale, sky][j], [rust, teal, blue][j]) +
                t(0, 5, ['＋4', '0', '−10'][j]) +
                t(0, 49, ['甲', '乙', '丙'][j])
            )
          ) +
            arrow(145, 60, 110, 60, teal) +
            arrow(213, 60, 248, 60, rust) +
            t(125, 48, '①', teal) +
            t(231, 48, '②', rust) +
            t(315, 21, 'μC'),
          121
        )
      : pic(
          '正电球靠近验电器上端，二者没有碰到。',
          particle(119, 27, '+', 19) +
            arrow(144, 27, 181, 27, rust) +
            o(210, 27, 17, pale, ink) +
            l(210, 44, 210, 78, ink, 3) +
            b(195, 51, 30, 9, warm, rust) +
            p('M195 56H170V110H250V56H225', gray) +
            p('M191 100L210 78L229 100', teal, 3) +
            t(286, 97, '箔片', teal) +
            t(102, 70, '不接触', rust),
          121
        )
  A['P09-2'] = (i) =>
    i
      ? pic(
          '两个电荷沿着小球与电荷的连线向外移动，距离从 r 变为 2r。',
          p('M60 96L180 16L300 96', gray, 1.5, 'none', '4 4') +
            particle(180, 16, '+', 11) +
            rep(2, (j) =>
              g(
                180,
                16,
                particle(j ? 60 : -60, 40, '+', 10) +
                  o(j ? 120 : -120, 80, 10, white, gray) +
                  arrow(j ? 74 : -74, 49, j ? 105 : -105, 70, teal) +
                  t(j ? 91 : -91, 41, 'r', teal)
              )
            ) +
            t(183, 104, '虚线方向不变', gray, 13),
          121
        )
      : pic(
          '两块水平带电板之间有一静止的油滴，板距保持不变。',
          b(81, 15, 198, 9, warm, rust) +
            b(81, 96, 198, 9, sky, blue) +
            rep(5, (j) => arrow(104 + 38 * j, 33, 104 + 38 * j, 87, gray, 1.2)) +
            o(180, 58, 10, gold, rust) +
            t(59, 65, 'd') +
            p('M69 23V96m-5 0h10M64 23h10', gray) +
            t(312, 64, 'U→2U', rust),
          121
        )
  A['P09-3'] = (i) =>
    i
      ? pic(
          '等差等势线在 a 附近较密，在 b 附近稀疏。',
          rep(5, (j) =>
            g(
              [43, 81, 134, 218, 328][j],
              0,
              p('M0 9Q16 56 0 111', j === 0 ? teal : gray, 1.7) +
                t(0, 68, [8, 6, 4, 2, 0][j] + ' V', teal, 12, 'end')
            )
          ) +
            o(67, 30, 3, rust, rust) +
            t(67, 23, 'a', rust) +
            o(261, 30, 3, rust, rust) +
            t(261, 23, 'b', rust),
          121
        )
      : pic(
          'F 对 q 的两条直线，a 斜率是 b 的三倍。',
          grid(64, 14, 198, 84, 33, 14) +
            arrow(64, 98, 315, 98, gray) +
            arrow(64, 98, 64, 6, gray) +
            t(329, 103, 'q') +
            t(47, 22, 'F') +
            l(64, 98, 262, 14, teal, 2.2) +
            l(64, 98, 262, 70, rust, 2.2) +
            t(282, 20, 'a', teal) +
            t(282, 74, 'b', rust) +
            t(47, 111, 'O'),
          121
        )
  A['P10-1'] = (i) =>
    i
      ? pic(
          '电子从 6 伏的等势线 a 点移到 2 伏的等势线 b 点。',
          rep(
            3,
            (j) =>
              l(81 + 99 * j, 30, 81 + 99 * j, 109, gray, 1.5, '5 4') +
              t(81 + 99 * j, 20, [6, 4, 2][j] + ' V', teal)
          ) +
            particle(81, 66, '−', 10) +
            arrow(97, 66, 273, 66, blue) +
            o(279, 66, 4) +
            t(101, 92, 'a') +
            t(298, 92, 'b'),
          121
        )
      : pic(
          '两个端点在同一条曲线等势线上，连接它们的线段离开等势线。',
          ellipse(165, 60, 105, 50, pale, teal) +
            o(81, 30, 4) +
            o(249, 90, 4) +
            t(62, 30, 'A') +
            t(265, 102, 'B') +
            arrow(88, 32, 242, 87, rust, 2) +
            t(280, 26, '同一等势面', teal),
          121
        )
  A['P10-2'] = (i) =>
    i
      ? pic(
          '两只相同的电容器，上板相连、下板相连，中间开关即将闭合。',
          p('M83 51V20H158M202 20H277V51M83 69V98H277V69') +
            rep(
              2,
              (j) =>
                l(49 + j * 194, 51, 117 + j * 194, 51, teal, 4) +
                l(49 + j * 194, 69, 117 + j * 194, 69, teal, 4) +
                t(136 + j * 194, 66, 'C', teal)
            ) +
            l(158, 20, 196, 8, rust, 2) +
            o(158, 20, 3) +
            o(202, 20, 3) +
            t(46, 39, '＋', rust) +
            t(46, 92, '−', blue) +
            t(180, 84, '初始', gray, 13) +
            t(64, 65, 'U', rust) +
            t(256, 65, '0', gray),
          121
        )
      : pic(
          '恒压源接在两个平行极板之间，材料充满板间。',
          p('M77 52V22H221V34M77 68V101H221V87') +
            l(59, 52, 95, 52, ink, 1.8) +
            l(67, 68, 87, 68, ink, 4) +
            t(34, 63, 'U', teal) +
            b(143, 35, 155, 51, pale, teal, 0) +
            l(138, 34, 303, 34, ink, 4) +
            l(138, 87, 303, 87, ink, 4) +
            t(220, 66, '绝缘材料', teal) +
            p('M315 35v51m-6 0h12M309 35h12', gray) +
            t(339, 66, 'd'),
          121
        )
  A['P10-3'] = (i) =>
    i
      ? pic(
          '水平射入，竖直电场使带正电离子向下偏转。',
          l(92, 20, 292, 20, ink, 4) +
            l(92, 105, 292, 105, ink, 4) +
            rep(6, (j) => arrow(106 + 34 * j, 29, 106 + 34 * j, 97, gray, 1.1)) +
            particle(52, 50, '+', 10) +
            arrow(64, 50, 90, 50, teal) +
            t(75, 40, 'v₀', teal) +
            p('M92 50Q192 50 292 88', rust, 2.5) +
            p('M292 50H322V88H292', blue, 1.4, 'none', '3 3') +
            t(336, 74, 'y', blue),
          121
        )
      : pic(
          '从静止开始，带正电离子沿电场方向加速。',
          l(77, 22, 77, 91, ink, 4) +
            l(276, 22, 276, 91, ink, 4) +
            rep(3, (j) => arrow(92, 30 + j * 27, 261, 30 + j * 27, gray, 1.2)) +
            particle(97, 57, '+', 10) +
            t(177, 18, '电压 U 固定', teal) +
            dim(77, 97, 276, '加速区') +
            arrow(238, 57, 314, 57, rust, 2.3) +
            t(322, 44, 'v', rust),
          121
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  A['P11-1'] = (i) =>
    i
      ? pic(
          '长度和宽度相同，厚度不同，电流均沿长边。',
          rep(2, (j) =>
            g(
              180,
              j ? 86 : 32,
              p(`M-77 0h140v${j ? 8 : 16}h-140Z`, teal, 1.4, pale) +
                p(`M63 0L88 -14v${j ? 8 : 16}l-25 14Z`, teal, 1.4, sky) +
                p('M-77 0L-52 -14H88L63 0Z', teal, 1.4, pale) +
                arrow(-60, -7, 46, -7) +
                t(-109, 6, j ? '乙' : '甲', teal) +
                t(131, 9, j ? 'R' : 'R/2', rust)
            )
          ),
          121
        )
      : pic(
          '两支铅笔芯等长，圆截面直径之比为 1 比 2。',
          rep(2, (j) =>
            g(
              178,
              j ? 86 : 29,
              b(-86, j ? -21 : -10.5, 172, j ? 42 : 21, pale, 'none', 0) +
                rep(2, (k) =>
                  l(-86, (k ? 1 : -1) * (j ? 21 : 10.5), 86, (k ? 1 : -1) * (j ? 21 : 10.5), teal)
                ) +
                ellipse(-86, 0, j ? 8 : 4, j ? 21 : 10.5, pale, teal) +
                ellipse(86, 0, j ? 8 : 4, j ? 21 : 10.5, warm, rust) +
                l(86, j ? -21 : -10.5, 86, j ? 21 : 10.5, rust) +
                t(116, 5, j ? '2d' : 'd', rust) +
                arrow(-50, 0, 48, 0)
            )
          ),
          121
        )
  const meter = (x, y, m) => o(x, y, 16, white, ink) + t(x, y + 5, m)
  const resistor = (x, y, name) => b(x - 25, y - 10, 50, 20, pale, teal, 1) + t(x, y + 5, name, teal)
  const ends = () => o(47, 62, 4, white) + o(313, 62, 4, white)
  A['P11-2'] = (i) =>
    i
      ? pic(
          '电流表的量程目标为 1 毫安，已知表头参数，确定电阻连接方法。',
          l(120, 49, 237, 49) +
            meter(180, 49, 'G') +
            t(180, 89, '50 μA　·　190 Ω') +
            t(180, 111, '目标 1 mA', rust) +
            arrow(45, 49, 108, 49, teal) +
            arrow(251, 49, 314, 49, teal),
          121
        )
      : pic(
          '电压表的量程目标为 1 伏，已知表头参数，确定电阻连接方法。',
          l(120, 49, 237, 49) +
            meter(180, 49, 'G') +
            t(180, 89, '500 μA　·　200 Ω') +
            t(180, 111, '目标 1 V', rust) +
            o(66, 49, 5, white, teal) +
            o(289, 49, 5, white, rust) +
            l(66, 49, 114, 49, gray, 1.5, '4 4') +
            l(243, 49, 289, 49, gray, 1.5, '4 4') +
            t(67, 37, '＋', teal) +
            t(289, 37, '−', rust),
          121
        )
  A['P11-3'] = (i) =>
    pic(
      i ? '电压表跨接电流表与电阻的串联部分。' : '电流表在分流点之前，电压表跨在电阻两端。',
      l(47, 62, 313, 62) +
        ends() +
        p(`M${i ? 78 : 158} 62V99H276V62`, blue) +
        o(i ? 78 : 158, 62, 3) +
        o(276, 62, 3) +
        meter(i ? 177 : 217, 99, 'V') +
        meter(115, 62, 'A') +
        resistor(217, 62, 'Rₓ') +
        arrow(56, 26, 132, 26) +
        t(149, 32, 'I', teal),
      121
    )
  A['P12-1'] = (i) =>
    i
      ? pic(
          '电动机一边向水泵输出机械功，一边发热。',
          lab(60, 63, '100 V · 5 A', 101) +
            arrow(113, 63, 143, 63) +
            o(171, 63, 25, pale, teal) +
            t(171, 69, 'M', teal, 19) +
            p('M197 63H228V31M228 63V95', gray) +
            arrow(228, 31, 248, 31) +
            arrow(228, 95, 248, 95, rust) +
            lab(301, 31, '水泵', 95) +
            lab(301, 95, '发热', 95, true),
          121
        )
      : pic(
          '电池容量 200 安时，电压 48 伏，连接一只 60 瓦的灯。',
          b(48, 34, 115, 54, pale, teal) +
            b(163, 50, 6, 21, teal, teal) +
            t(106, 54, '48 V', teal) +
            t(106, 74, '200 A·h', teal) +
            arrow(177, 61, 223, 61) +
            o(261, 56, 23, warm, rust) +
            p('M247 41L275 71M247 71L275 41', rust) +
            t(261, 102, '60 W', rust),
          121
        )
  const cell = (x, y) =>
    l(x - 5, y - 16, x - 5, y + 16, teal, 2) +
    l(x + 5, y - 9, x + 5, y + 9, ink, 4) +
    t(x - 16, y - 10, '＋', teal, 12)
  A['P12-2'] = (i) =>
    i
      ? pic(
          '一个电池组与两个电池组串联的电流分别为 1.0 和 1.5 安。',
          rep(2, (j) =>
            g(
              89 + 182 * j,
              0,
              p(`M-16 34H-61V89H61V34H${j ? 31 : -6}`) +
                cell(-11, 34) +
                (j ? l(-6, 34, 21, 34) + cell(26, 34) : '') +
                resistor(0, 89, '10 Ω') +
                t(0, 68, j ? '1.5 A' : '1.0 A', rust)
            )
          ),
          121
        )
      : pic(
          '开路电压 1.50 伏，接 10 欧姆负载后端电压变为 1.20 伏。',
          rep(2, (j) =>
            g(
              89 + 182 * j,
              0,
              p('M-5 32H-57V65H57V32H5') +
                cell(0, 32) +
                meter(0, 65, 'V') +
                (j
                  ? p('M-57 65V104H57V65') + o(-57, 65, 3) + o(57, 65, 3) + resistor(0, 104, '10 Ω')
                  : t(0, 108, '开路', gray)) +
                t(32, 55, j ? '1.20' : '1.50', rust, 12)
            )
          ),
          121
        )
  A['P13-1'] = (i) =>
    i
      ? pic(
          '转轴穿过圆心并平行直径。初始环面与磁场垂直，转过 90 度后环面平行磁场。',
          rep(2, (k) =>
            g(
              96 + 170 * k,
              0,
              rep(5, (j) => arrow(-64, 24 + 16 * j, 62, 24 + 16 * j, gray, 1.2)) +
                (k ? ellipse(0, 55, 52, 15, 'none', teal) : ellipse(0, 55, 11, 44, 'none', teal)) +
                o(0, 55, 3, rust, rust) +
                t(0, 115, k ? '转过 90°' : '初始', teal)
            )
          ),
          121
        )
      : pic(
          '垂直纸面的恒定磁场，圆环在纸面内平移。',
          rep(18, (j) =>
            g(45 + (j % 6) * 52, 22 + Math.floor(j / 6) * 37, p('M-5 -5L5 5M5 -5L-5 5', gray, 1.6))
          ) +
            o(123, 60, 41, 'none', teal, 2) +
            arrow(178, 43, 290, 43, rust) +
            t(211, 35, 'v', rust),
          121
        )
  A['P13-2'] = (i) =>
    i
      ? pic(
          '单个光子被吸收，引起原子核跃迁，能级差 1.3 乘 10 的负十八次方焦耳。',
          l(174, 94, 322, 94, ink, 2) +
            l(174, 26, 322, 26, ink, 2) +
            arrow(205, 92, 205, 29, rust) +
            t(268, 65, '1.3×10⁻¹⁸ J', rust) +
            wave(25, 60, 114, 28.5, 12) +
            arrow(139, 60, 174, 60) +
            t(85, 32, 'hν', teal),
          121
        )
      : pic(
          '同一空间尺度内，波长 3 厘米与 3 毫米。',
          wave(45, 32, 207, 207, 18) +
            wave(45, 88, 207, 20.7, 17, rust) +
            t(299, 37, '3 cm', teal) +
            t(299, 93, '3 mm', rust),
          121
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const crosses = (x, y, n, m, step = 30) =>
    rep(n * m, (j) =>
      g(x + (j % n) * step, y + Math.floor(j / n) * step, p('M-4 -4L4 4M4 -4L-4 4', gray, 1.35))
    )
  A['P17-1'] = (i) =>
    i
      ? pic(
          '在同样的空气中，从两种折射率不同的液体向界面入射。',
          rep(2, (j) =>
            g(
              95 + 170 * j,
              0,
              b(-76, 51, 152, 59, j ? sky : pale, 'none', 0) +
                l(-76, 51, 76, 51, gray) +
                l(0, 24, 0, 107, gray, 1.2, '4 3') +
                arrow(-48, 95, 0, 51, j ? blue : teal) +
                t(39, 87, j ? '液体乙' : '液体甲') +
                t(4, 18, '空气', gray)
            )
          ),
          121
        )
      : pic(
          '光斜穿平行的树脂砖，两条法线平行。',
          b(37, 33, 286, 55, sky, blue, 1) +
            l(136, 11, 136, 105, gray, 1.2, '4 3') +
            l(168, 11, 168, 111, gray, 1.2, '4 3') +
            arrow(71, 7, 136, 33) +
            arrow(136, 33, 168, 88) +
            t(248, 66, '树脂', blue) +
            t(213, 110, '？', rust, 17) +
            t(279, 20, '空气', gray),
          121
        )
  A['P17-2'] = (i) =>
    i
      ? pic(
          '两片偏振片都置于双缝之前。',
          arrow(37, 63, 296, 63, gold, 2) +
            rep(2, (j) =>
              g(
                86 + 65 * j,
                63,
                ellipse(0, 0, 14, 32, j ? warm : pale, j ? rust : teal) +
                  l(j ? -7 : 0, -24, j ? 7 : 0, 24, j ? rust : teal, 2)
              )
            ) +
            p('M225 24V46M225 55V71M225 80V98', ink, 5) +
            l(304, 24, 304, 98, ink, 4) +
            t(118, 114, '偏振片') +
            t(224, 114, '双缝') +
            t(304, 114, '屏'),
          121
        )
      : pic(
          '双缝间距 d，双缝到屏距离 L。',
          p('M86 10V30M86 40V64M86 74V91', ink, 5) +
            l(284, 10, 284, 91, ink, 5) +
            rep(2, (j) => rep(5, (k) => l(86, 35 + j * 34, 284, 15 + 18 * k, j ? rust : teal, 1))) +
            p('M65 35V69m-4 0h8M61 35h8', gray, 1.4) +
            t(49, 56, 'd') +
            dim(86, 96, 284, 'L'),
          121
        )
  A['P18-1'] = (i) =>
    i
      ? pic(
          '安培力随电流变化的正比例图线。',
          grid(65, 15, 216, 81, 36, 27) +
            arrow(65, 96, 310, 96, gray) +
            arrow(65, 96, 65, 9, gray) +
            t(48, 20, 'F') +
            t(322, 102, 'I') +
            t(51, 109, 'O') +
            l(65, 96, 281, 15, teal, 2.5) +
            t(137, 33, 'L 不变', teal),
          121
        )
      : pic(
          'ab 竖直向上，bc 水平向右，与磁场平行。',
          rep(4, (j) => arrow(48, 18 + j * 28, 310, 18 + j * 28, gray, 1.3)) +
            p('M145 106V22H187', teal, 4) +
            arrow(145, 85, 145, 58, teal, 3) +
            arrow(157, 22, 186, 22, teal, 2.6) +
            t(120, 114, 'a', teal) +
            t(125, 35, 'b', teal) +
            t(203, 34, 'c', teal) +
            t(167, 66, '2l', rust) +
            t(166, 17, 'l', rust) +
            t(329, 52, 'B', gray),
          121
        )
  A['P18-2'] = (i) =>
    pic(
      i ? '电子以竖直向下的速度进入向里的磁场。' : '正电小球竖直向下进入向里的磁场。',
      crosses(56, 57, 8, 3, 32) +
        particle(168, 20, i ? '−' : '+', 13) +
        arrow(168, 34, 168, 79, i ? blue : rust, 2.4) +
        t(194, 48, 'v') +
        t(269, 21, 'B 向里', gray),
      126
    )
  A['P18-3'] = (i) =>
    pic(
      i ? '同一电压加速后，离子进入匀强磁场。' : '同速离子进入匀强磁场。',
      crosses(179, 16, 6, 4) +
        l(159, 10, 159, 112, gray, 1, '4 3') +
        rep(2, (j) =>
          g(
            0,
            j ? 78 : 36,
            particle(92, 0, '+', 11) +
              arrow(109, 0, 161, 0, j ? rust : teal) +
              t(51, 5, i ? (j ? '¹³C' : '¹²C') : j ? '²⁰Ne' : '²²Ne', j ? rust : teal)
          )
        ) +
        t(93, 115, i ? '同加速电压' : '同速入场', gray, 13),
      124
    )
  A['P19-1'] = (i) =>
    i
      ? pic(
          '线圈由小变大，磁场方向垂直纸面向里。',
          crosses(46, 19, 9, 3, 33) +
            ellipse(178, 54, 70, 39, 'none', teal) +
            p('M69 54A109 48 0 1 0 287 54A109 48 0 1 0 69 54', rust, 2, 'none', '5 4') +
            arrow(251, 54, 283, 54, rust) +
            t(179, 117, '每匝面积增加 S', rust),
          124
        )
      : pic(
          '方形回路的中央圆盘内才有磁场，框外及圆外没有。',
          b(129, 11, 99, 99, white, ink, 1) +
            o(178.5, 60.5, 33, pale, teal) +
            crosses(161, 43, 3, 3, 17.5) +
            l(178, 60, 211, 60, rust, 1.5) +
            t(201, 55, 'r', rust) +
            p('M113 11V110m-4 0h8M109 11h8', gray, 1.2) +
            t(92, 65, '3r') +
            t(276, 65, 'B 增大', teal),
          121
        )
  A['P19-2'] = (i) =>
    pic(
      i ? '金属棒在磁场中向右运动，两端开路。' : '一根长于轨距的金属棒与两条导轨接触，导轨左端相连。',
      crosses(94, 18, 6, 4, 27) +
        (i
          ? ''
          : p('M267 28H76V93H267', ink, 2.2) +
            p('M60 28V93m-4 0h8M56 28h8', gray, 1.2) +
            t(34, 65, '0.5 m')) +
        b(189, 9, 9, 103, warm, rust, 1) +
        arrow(200, 60, 287, 60, rust, 2) +
        t(300, 65, 'v', rust),
      121
    )
  const coil = (x, y) => g(x, y, p('M-42 0H-30' + 'a7.5 12 0 0 1 15 0'.repeat(4) + 'H42', teal, 2.6))
  A['P19-3'] = (i) =>
    i
      ? pic(
          '原线圈对着副线圈，用共同的铁芯传递磁通变化。',
          b(50, 43, 258, 20, sky, gray, 1) +
            rep(2, (j) =>
              g(
                107 + 146 * j,
                53,
                rep(5, (k) => ellipse(-32 + 16 * k, 0, 6, 20, 'none', teal)) +
                  p('M-32 20V44H32V20', ink) +
                  (j
                    ? o(0, 44, 14, white) + t(0, 49, 'G')
                    : l(-29, 44, 18, 44, white, 5) +
                      l(-25, 34, -25, 54, teal, 2) +
                      l(-16, 38, -16, 50, ink, 4) +
                      l(-30, 44, -25, 44) +
                      l(-16, 44, -8, 44) +
                      l(-8, 44, 14, 30, ink) +
                      o(18, 44, 3) +
                      o(-8, 44, 2)) +
                  t(0, -30, j ? '副线圈' : '原线圈')
              )
            ),
          121
        )
      : pic(
          '电源断开后，灯和线圈仍构成闭合回路。',
          p('M138 41H91V94H269V41H222') +
            coil(180, 41) +
            o(180, 94, 17, white) +
            p('M169 82L191 106M169 106L191 82', rust) +
            t(180, 20, '线圈', teal) +
            t(216, 99, '灯', rust),
          121
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  A['P20-1'] = (i) =>
    pic(
      i ? '正弦电压峰值为 100 伏。' : '相邻正峰分别位于 5 ms 与 25 ms。',
      grid(62, 18, 257, 80, 32, 20) +
        arrow(62, 58, 326, 58, gray) +
        arrow(62, 106, 62, 6, gray) +
        t(39, 17, 'u/V') +
        t(i ? 341 : 323, 79, i ? 't' : 't/ms') +
        wave(62, 58, 239, 129, 40) +
        (i
          ? l(62, 18, 94, 18, rust, 1.2, '3 3') + t(39, 37, '100', rust)
          : rep(2, (k) =>
              g(
                94.25 + 129 * k,
                18,
                l(0, 0, 0, 40, rust, 1.2, '3 3') + o(0, 0, 3, warm, rust) + t(0, 59, k ? '25' : '5', rust)
              )
            )),
      121
    )
  A['P20-2'] = (i) =>
    i
      ? pic(
          '直流电功率固定，输电线有电阻。',
          b(17, 31, 69, 61, pale, teal) +
            t(51, 67, '送端', teal) +
            b(274, 31, 69, 61, sky, blue) +
            t(309, 67, '受端', blue) +
            p('M87 43H275M87 80H275') +
            b(151, 34, 58, 18, warm, rust, 1) +
            t(180, 48, 'R线', rust) +
            arrow(150, 16, 210, 16) +
            t(225, 22, 'I', teal) +
            t(180, 109, 'P 不变', teal),
          121
        )
      : pic(
          '理想变压器原边为 220 伏，副边为 15400 伏。',
          p('M32 29H125V89H32M326 29H235V89H326') +
            b(125, 19, 110, 80, sky, teal, 3) +
            b(144, 34, 72, 49, white, teal, 2) +
            rep(3, (j) => ellipse(134, 45 + 14 * j, 18, 5, 'none', rust)) +
            rep(6, (j) => ellipse(225, 36 + 9 * j, 18, 4, 'none', rust)) +
            t(78, 64, '220 V') +
            t(286, 64, '15400 V') +
            t(287, 110, '10 mA', rust),
          121
        )
  A['P21-1'] = (i) =>
    pic(
      i ? '改变电容，线圈电感不变。' : '开关接通后，充电的电容器通过线圈放电。',
      p('M89 47V22H157M202 22H265V29M89 72V99H265V91') +
        l(65, 47, 113, 47, rust, 3) +
        l(65, 72, 113, 72, blue, 3) +
        p('M265 29' + 'a14 7.75 0 0 1 0 15.5'.repeat(4), teal, 2.4) +
        l(157, 22, 202, i ? 22 : 9, rust, 1.8) +
        o(157, 22, 3) +
        o(202, 22, 3) +
        t(36, 64, i ? 'C/4' : 'C') +
        t(304, 65, 'L') +
        t(174, 65, i ? '电感固定' : '初始已充电', teal),
      121
    )
  A['P21-2'] = (i) =>
    i
      ? pic(
          '光从前表面进入玻璃，在背面反射再返回。',
          b(124, 11, 141, 79, sky, blue, 2) +
            l(265, 8, 265, 95, ink, 4) +
            arrow(43, 29, 260, 29, teal) +
            arrow(260, 66, 43, 66, rust) +
            t(195, 52, 'n＝1.5', blue) +
            t(82, 22, '去', teal) +
            t(82, 86, '回', rust) +
            dim(124, 99, 265, 'd'),
          121
        )
      : pic(
          '真空中每传播一个周期的距离为一个波长。',
          l(36, 56, 320, 56, gray) +
            wave(36, 56, 276, 118, 25, teal) +
            dim(65.5, 91, 183.5, 'λ') +
            rep(2, (k) => l(65.5 + 118 * k, 31, 65.5 + 118 * k, 86, blue, 1.2, '4 4')) +
            t(159, 19, '1 THz', teal),
          121
        )
  A['P22-1'] = (i) =>
    pic(
      i ? '两次电压读数相差 40 毫伏，标定直线有截距。' : '标定直线从零牛处 0.4 伏升至 8 牛处 2 伏。',
      grid(79, 17, 180, 80, 30, 16) +
        arrow(79, 97, 314, 97, gray) +
        arrow(79, 97, 79, 7, gray) +
        t(39, 19, i ? 'U/mV' : 'U/V') +
        t(319, 113, i ? 'x/mm' : 'F/N') +
        (i
          ? l(79, 87, 274, 9, teal, 2) +
            p('M104 97V77H79M204 97V37H79', rust, 1.3, 'none', '4 4') +
            t(59, 80, '20') +
            t(59, 42, '60') +
            t(157, 113, 'Δx ？', rust)
          : l(79, 81, 259, 17, teal, 2) +
            p('M259 97V17H79', gray, 1.3, 'none', '4 4') +
            t(49, 41, '2.00') +
            t(49, 87, '0.40') +
            t(259, 114, '8.0') +
            o(259, 17, 4, warm, rust)) +
        t(69, 112, 'O'),
      121
    )
  A['P22-2'] = (i) =>
    pic(
      i ? '电阻串联，测定值电阻两端的电压。' : '两个电阻串联，选择控制器的取样位置。',
      p('M78 52V22H282V99H78V69') +
        l(60, 52, 96, 52, ink, 1.7) +
        l(67, 69, 89, 69, ink, 3) +
        b(170, 12, 56, 20, warm, rust, 1) +
        t(198, 27, 'Rₛ', rust) +
        b(170, 89, 56, 20, pale, teal, 1) +
        t(198, 104, 'R₀', teal) +
        t(43, 65, 'E') +
        (i
          ? p('M140 99V61H255V99', blue) +
            o(198, 61, 16, white) +
            t(198, 66, 'V') +
            o(140, 99, 3) +
            o(255, 99, 3)
          : t(198, 65, '取样？', gray)),
      121
    )
})()
;
// contrasts-momentum.js
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  A['P14-1'] = (i) =>
    i
      ? pic(
          '椰子落地前速度向下，接触地面后停住。',
          l(38, 100, 314, 100) +
            o(100, 41, 19, warm, rust) +
            o(244, 81, 19, warm, rust) +
            arrow(133, 27, 133, 79) +
            t(178, 50, '10 m/s', teal) +
            t(244, 48, 'v＝0') +
            t(98, 88, '碰前', gray),
          121
        )
      : pic(
          '沿直斜面匀速向下，重力竖直向下。',
          p('M52 24L284 100H328', ink, 2) +
            g(140, 53, b(-24, -30, 48, 29, pale, teal, 2), 18) +
            arrow(144, 40, 144, 104, rust) +
            t(181, 95, '10 N', rust) +
            arrow(180, 37, 258, 63) +
            t(254, 42, '匀速', teal),
          121
        )
  A['P14-2'] = (i) =>
    pic(
      i ? '重球正碰静止的轻球。' : '两物块质量相同，甲以 4 米每秒正碰静止的乙。',
      l(34, 93, 326, 93, gray, 2) +
        (i
          ? o(97, 61, 32, pale, teal) +
            t(97, 66, 'M', teal, 16) +
            o(262, 80, 13, warm, rust) +
            t(262, 85, 'm', rust)
          : rep(
              2,
              (j) =>
                b(70 + 165 * j, 53, 56, 39, j ? warm : pale, j ? rust : teal) +
                t(98 + 165 * j, 78, j ? '乙' : '甲', j ? rust : teal)
            )) +
        arrow(134, 60, 205, 60) +
        t(172, 46, i ? 'v' : '4 m/s', teal) +
        t(264, 39, '静止', rust) +
        t(180, 112, i ? 'M ≫ m' : '等质量', gray, 13),
      121
    )
  A['P14-3'] = (i) =>
    i
      ? pic(
          '两舱同向飞行，分离前共速。',
          b(50, 47, 102, 40, pale, teal) +
            p('M152 47H195L220 67L195 87H152Z', rust, 2, warm) +
            t(102, 72, '5m', teal) +
            t(177, 72, 'm', rust) +
            arrow(231, 66, 311, 66) +
            t(268, 52, 'v', teal) +
            t(138, 31, '分离前'),
          121
        )
      : pic(
          '竖直上抛到最高点后炸成两块，轻块向右。',
          arrow(153, 109, 153, 60, gray) +
            t(107, 96, '上抛', gray) +
            b(102, 19, 38, 34, pale, teal) +
            b(173, 23, 28, 26, warm, rust) +
            t(121, 41, '2m', teal) +
            t(187, 41, 'm', rust) +
            p('M151 14L166 26L150 38L164 54', gold, 3) +
            arrow(206, 36, 287, 36, rust) +
            t(251, 25, '6 m/s', rust),
          121
        )
  A['P15-1'] = (i) =>
    i
      ? pic(
          '纵向位移的振动图，质点从负最大位移出发。',
          arrow(48, 62, 316, 62, gray) +
            arrow(48, 108, 48, 10, gray) +
            wave(48, 62, 248, 132, 35, teal, -Math.PI / 2) +
            t(331, 67, 't') +
            t(30, 21, 'y') +
            t(180, 114, 'T') +
            o(48, 97, 4, warm, rust) +
            l(180, 62, 180, 97, rust, 1, '3 3') +
            l(246, 62, 246, 27, rust, 1, '3 3') +
            t(246, 19, '1.5T', rust),
          121
        )
      : pic(
          '微粒从正向最大位移处向平衡点运动。',
          arrow(32, 65, 319, 65, gray) +
            t(334, 70, 'x') +
            l(180, 22, 180, 95, teal, 1.4, '4 3') +
            o(282, 65, 13, warm, rust) +
            arrow(260, 44, 190, 44, teal) +
            t(280, 102, '＋A', rust) +
            t(179, 111, '平衡位置', teal) +
            t(96, 33, 'F＝−kx', teal),
          121
        )
  A['P16-1'] = (i) =>
    pic(
      i ? '波形向右传播，P 在位移从负到正的过零点。' : '单点的振动图，t 等于零时正弦曲线向上穿过横轴。',
      arrow(30, 67, 325, 67, gray) +
        arrow(i ? 34 : 64, 106, i ? 34 : 64, 12, gray) +
        t(i ? 19 : 42, 20, 'y') +
        t(339, 72, i ? 'x' : 't') +
        wave(64, 67, 243, 160, 31, teal, i ? -Math.PI / 2 : 0) +
        (i
          ? o(264, 67, 4, warm, rust) +
            t(280, 88, 'P', rust) +
            arrow(239, 20, 305, 20, rust) +
            t(224, 24, 'v', rust)
          : o(64, 67, 4, warm, rust) + t(48, 83, 'O')),
      121
    )
  A['P16-2'] = (i) =>
    pic(
      '绿线在先，橙线在后，沿正向的同形位置相距四分之一波长。',
      arrow(25, 67, 326, 67, gray) +
        t(340, 72, 'x') +
        wave(40, 67, 270, 144, 30, teal) +
        wave(40, 67, 270, 144, 30, rust, -Math.PI / 2) +
        l(76, 32, 76, 12, gray, 1, '3 3') +
        l(112, 32, 112, 12, gray, 1, '3 3') +
        t(94, 21, 'λ/4') +
        arrow(i ? 290 : 222, 21, i ? 222 : 290, 21, blue) +
        t(100, 115, '初始', teal) +
        t(231, 115, i ? '0.25 s 后' : '0.50 s 后', rust),
      121
    )
  A['P16-3'] = (i) =>
    i
      ? pic(
          '两个同相点波源到 P 点的路程差为 1.5 倍波长。',
          o(68, 26, 8, pale, teal) +
            o(129, 92, 8, warm, rust) +
            l(76, 26, 293, 26, teal) +
            l(137, 89, 293, 26, rust) +
            o(293, 26, 4) +
            t(317, 32, 'P') +
            t(40, 31, 'S₁', teal) +
            t(98, 97, 'S₂', rust) +
            t(167, 18, 'A₁＝3 cm', teal) +
            t(242, 73, 'A₂＝2 cm', rust) +
            t(249, 104, 'Δr＝1.5λ', gray),
          121
        )
      : pic(
          '接收位置的噪声振动图，一条正弦曲线。',
          arrow(42, 62, 319, 62, gray) +
            arrow(42, 105, 42, 10, gray) +
            wave(42, 62, 254, 126, 31, teal) +
            t(334, 67, 't') +
            t(27, 22, 'y') +
            t(73, 22, 'A', teal) +
            t(142, 115, '噪声', teal),
          121
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  A['P31-1'] = (i) =>
    i
      ? pic(
          '滑下后粘住，接着在粗糙面滑停。',
          p('M30 20Q41 86 123 86H323') +
            b(113, 54, 45, 31, pale, teal) +
            b(199, 54, 45, 31, warm, rust) +
            t(136, 75, 'm', teal) +
            t(222, 75, 'm', rust) +
            arrow(146, 37, 191, 37) +
            t(171, 26, '4 m/s', teal) +
            rep(10, (j) => l(215 + 10 * j, 87, 209 + j * 10, 94, gray, 1)) +
            t(265, 111, '粗糙面', gray),
          121
        )
      : pic(
          '两摆球在最低点相切，线长不同。',
          l(162, 10, 109, 76, teal, 2) +
            l(162, 10, 162, 95, gray, 1, '4 4') +
            l(188, 32, 188, 95, teal, 2) +
            rep(2, (j) => l(151 + 26 * j, 10 + 22 * j, 173 + 26 * j, 10 + 22 * j, ink, 3)) +
            o(109, 76, 13, pale, teal) +
            o(162, 95, 13, white, gray) +
            o(188, 95, 13, warm, rust) +
            l(82, 76, 82, 95, rust) +
            t(67, 90, 'h', rust) +
            t(221, 101, '乙', rust) +
            t(108, 55, '甲', teal) +
            l(79, 95, 147, 95, gray, 1, '3 3') +
            l(79, 76, 93, 76, gray, 1, '3 3'),
          121
        )
  A['P31-2'] = (i) =>
    pic(
      i ? '板、块的加速度相反，求到达共速时的相对位移。' : '木块和小物体初末位置，两者均向右移动。',
      b(72, 69, 221, 23, pale, teal) +
        b(73, 39, 47, 29, warm, rust) +
        t(97, 60, 'm', rust) +
        arrow(127, 52, 196, 52) +
        t(155, 43, i ? '6 m/s' : '4 m/s', teal) +
        l(33, 93, 329, 93) +
        (i
          ? arrow(107, 24, 47, 24, rust) +
            t(145, 21, '6 m/s²', rust) +
            arrow(171, 80, 211, 80, teal) +
            t(250, 86, '4 m/s²', teal)
          : dim(96, 100, 244, '相对板 2 m') + b(221, 39, 47, 29, white, gray) + t(244, 59, '共速', gray, 12)),
      124
    )
  A['P31-3'] = (i) =>
    pic(
      i ? '球从钉下方的最低点水平飞出。' : '球从圆周最高点水平飞出。',
      l(31, 106, 328, 106) +
        o(122, i ? 34 : 56, i ? 29 : 40, 'none', gray) +
        o(122, i ? 34 : 56, 4) +
        l(122, i ? 34 : 56, 122, i ? 63 : 16) +
        o(122, i ? 63 : 16, 7, warm, rust) +
        arrow(131, i ? 63 : 16, 201, i ? 63 : 16, rust) +
        t(238, i ? 67 : 21, i ? '5 m/s' : '4 m/s', rust) +
        p(i ? 'M122 63Q201 63 280 106' : 'M122 16Q201 16 280 106', teal, 1.6, 'none', '4 4') +
        l(55, i ? 34 : 16, 55, 106, ink, 1.2) +
        l(55, i ? 34 : 16, 115, i ? 34 : 16, gray, 1, '3 3') +
        t(29, 68, i ? '3 m' : '5 m') +
        (i ? t(197, 45, 'R＝1.2 m', gray) : ''),
      121
    )
  A['P32-1'] = (i) =>
    i
      ? pic(
          '半径与弦长相等的劣弧轨迹。',
          p('M106 102A85 85 0 0 1 148.5 28.39', teal, 3) +
            p('M106 102H191L148.5 28.39Z', gray, 1.5, 'none', '4 4') +
            o(191, 102, 3) +
            o(106, 102, 4, warm, rust) +
            o(148.5, 28.39, 4, warm, rust) +
            t(214, 108, 'O') +
            t(148, 117, 'r') +
            t(145, 71, 'r', rust) +
            t(190, 55, 'r') +
            arrow(106, 114, 106, 85, rust) +
            arrow(149, 28, 182, 9, rust) +
            t(275, 63, '磁场 B', teal),
          121
        )
      : pic(
          '离子多次经过同一加速区，磁场使它再次转回。',
          p('M159 20H96A40 40 0 0 0 96 100H263A40 40 0 0 0 263 20H206', teal, 2) +
            b(158, 10, 48, 20, warm, rust) +
            t(182, 25, 'U', rust) +
            arrow(223, 20, 208, 20, rust) +
            arrow(160, 100, 207, 100) +
            t(180, 70, '固定半径 R', teal) +
            l(96, 60, 56, 60, gray, 1.4, '4 3') +
            o(96, 60, 3, teal),
          121
        )
  A['P32-2'] = (i) =>
    pic(
      i ? '金属棒以不同速率沿同一轨道相向运动。' : '导体框向右移动，右侧金属棒运动更快。',
      p('M64 28H313M64 98H313', ink, 2) +
        (i ? b(88, 17, 10, 90, pale, teal, 1) : l(65, 29, 65, 97, teal, 4)) +
        b(238, 17, 10, 90, warm, rust, 1) +
        rep(8, (j) =>
          g(126 + 31 * (j % 4), 41 + 44 * Math.floor(j / 4), p('M-4 -4L4 4M4 -4L-4 4', gray, 1.2))
        ) +
        arrow(i ? 99 : 67, 62, i ? 131 : 99, 62) +
        t(i ? 128 : 109, 20, '2 m/s', teal) +
        arrow(i ? 238 : 248, 62, i ? 162 : 324, 62, rust) +
        t(i ? 211 : 274, 17, '5 m/s', rust),
      121
    )
  const xy = (y, x, start, line, other) =>
    pic(
      '纵轴 ' + y + '，横轴 ' + x + '，直线关系。',
      grid(74, 18, 202, 76, 40.4, 19) +
        arrow(74, 94, 308, 94, gray) +
        arrow(74, 94, 74, 9, gray) +
        t(38, 23, y) +
        t(317, 114, x) +
        l(74, start, 276, line, teal, 2.3) +
        t(60, 111, 'O') +
        other,
      121
    )
  A['P33-1'] = (i) =>
    i
      ? xy(
          '1/a',
          'm',
          94,
          18,
          l(74, 94, 276, 62, rust, 2.3) + t(286, 23, '甲', teal) + t(286, 70, '乙', rust)
        )
      : xy('a', '1/m', 94, 18, t(142, 31, 'k ？', teal))
  A['P33-2'] = (i) =>
    i
      ? xy('1/I', 'R', 73, 19, o(74, 73, 3, teal, teal) + t(150, 30, 'k＝0.25 V⁻¹', teal))
      : xy(
          '1/I',
          'R',
          63,
          19,
          t(40, 67, '1.50', rust) + o(74, 63, 4, warm, rust) + t(135, 25, 'k＝0.50 V⁻¹', teal)
        )
})()
;
// contrasts-thermal.js
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  const axes = (y, x) =>
    arrow(55, 97, 311, 97, gray) +
    arrow(55, 103, 55, 7, gray) +
    t(328, 103, x) +
    t(34, 22, y) +
    t(42, 112, 'O', gray)
  A['P23-1'] = (i) =>
    i
      ? pic(
          '势能曲线最低点在 r₀ 处，势能取零。',
          axes('Eₚ', 'r') +
            p('M78 10C94 65 109 97 146 97S210 38 294 38', teal, 2.5) +
            o(146, 97, 4, warm, rust) +
            t(146, 115, 'r₀', rust) +
            t(178, 25, '分子势能'),
          121
        )
      : pic(
          '气温升高后速率分布曲线的峰右移且变低。',
          axes('f', 'v') +
            graph((x) => 97 - 74 * ((x - 55) / 62) ** 2 * Math.exp(1 - ((x - 55) / 62) ** 2), 55, 298, teal) +
            graph(
              (x) => 97 - 46 * ((x - 55) / 100) ** 2 * Math.exp(1 - ((x - 55) / 100) ** 2),
              55,
              298,
              rust
            ) +
            t(205, 22, '升温前', teal) +
            t(240, 52, '升温后', rust),
          121
        )
  A['P23-2'] = (i) =>
    i
      ? pic(
          '油膜先描边面积小，稳定后覆盖范围更大。',
          grid(54, 12, 252, 96, 12, 12) +
            ellipse(157, 62, 87, 39, pale, teal) +
            ellipse(157, 62, 78, 35, warm, rust) +
            t(159, 66, '0.80 S', rust) +
            t(269, 47, '稳定', teal) +
            t(267, 72, 'S', teal),
          121
        )
      : pic(
          '溶液里只有少量油酸，铺成单分子层。',
          drop(71, 33) +
            t(71, 65, '1 滴溶液', blue) +
            t(71, 88, '体积 V') +
            arrow(121, 64, 165, 64) +
            b(179, 66, 142, 36, sky, 'none') +
            rep(10, (j) => o(187 + j * 14, 59, 6, warm, rust)) +
            t(247, 37, '纯油酸', rust) +
            t(249, 90, '水面', blue),
          121
        )
  const chamber = (x, y, w, h, label, stop = false) =>
    g(
      x,
      y,
      b(0, -h, w, h, sky, 'none', 0) +
        p(`M0 -78V0H${w}V-78`, ink, 2.4) +
        b(-1, -h - 7, w + 2, 7, pale, teal, 1) +
        t(w / 2, -h / 2 + 5, label, teal) +
        (stop ? l(-5, -h - 9, 8, -h - 9, rust, 4) + l(w - 8, -h - 9, w + 5, -h - 9, rust, 4) : '')
    )
  A['P24-1'] = (i) =>
    pic(
      i ? '体积变为一半，压强变为三倍。' : '体积加倍，温度不变。',
      chamber(40, 95, 95, i ? 64 : 32, 'p') +
        chamber(224, 95, 95, i ? 32 : 64, i ? '3p' : '？') +
        arrow(148, 62, 209, 62, rust) +
        t(178, 45, i ? 'T ？' : '等温', rust) +
        t(88, 114, 'V') +
        t(270, 114, i ? 'V/2' : '2V'),
      121
    )
  A['P24-2'] = (i) =>
    i
      ? pic(
          '活塞被静摩擦力卡住，体积固定。',
          chamber(113, 101, 127, 44, '降温') +
            rep(2, (j) => rep(7, (k) => l(j ? 242 : 111, 32 + 8 * k, j ? 249 : 104, 37 + 8 * k, gray, 1.4))) +
            p('M54 49H109M245 49H307', rust, 1.4, 'none', '3 3') +
            t(173, 33, '静止', rust),
          121
        )
      : pic(
          '活塞从刚碰到挡板开始，继续加热。',
          chamber(40, 101, 95, 56, '330 K', true) +
            chamber(224, 101, 95, 56, '396 K', true) +
            arrow(149, 72, 208, 72, rust) +
            t(177, 55, '加热', rust) +
            t(179, 19, '限位挡板', rust),
          121
        )
  A['P24-3'] = (i) =>
    i
      ? pic(
          '肥皂膜拉着水平金属丝，薄膜有前后两个表面。',
          b(98, 15, 170, 68, sky, teal, 0) +
            p('M98 106V15H268V106', ink, 3.4) +
            l(98, 83, 268, 83, rust, 5) +
            t(181, 54, '肥皂膜', blue) +
            dim(108, 96, 258, 'L') +
            t(308, 90, '丝', rust),
          121
        )
      : pic(
          '俯视水平液面，虚线为分界线。',
          b(54, 15, 252, 90, sky, 'none') +
            l(180, 10, 180, 110, rust, 2, '4 4') +
            t(243, 52, '分界线', rust) +
            arrow(214, 40, 185, 40, rust) +
            t(111, 65, '水面', blue),
          121
        )
  A['P25-1'] = (i) =>
    i
      ? pic(
          '外界向气体做功 80 焦，气体回到原温度。',
          chamber(107, 102, 135, 42, '气体') +
            arrow(172, 13, 172, 50, rust, 2.5) +
            t(213, 37, '80 J', rust) +
            t(287, 90, 'Q ？', teal),
          121
        )
      : pic(
          '绝热气体向外做功，活塞上升。',
          chamber(107, 105, 135, 54, '绝热气体') +
            arrow(172, 44, 172, 7, rust, 2.5) +
            t(216, 30, '80 J', rust) +
            t(287, 90, 'Q＝0', teal),
          121
        )
  A['P25-2'] = (i) =>
    i
      ? pic(
          '两条等温线由两段竖直等容线连接。',
          axes('p', 'V') +
            rep(2, (j) => graph((x) => 97 - (j ? 3750 : 6696) / x, 96, 252, j ? rust : teal, 2.3)) +
            l(96, 27.25, 96, 57.94, ink, 2) +
            l(252, 70.43, 252, 82.12, ink, 2) +
            t(173, 24, '等温线', teal) +
            t(259, 49, '等容段'),
          121
        )
      : pic(
          '高压时膨胀、低压时压缩的顺时针矩形循环。',
          axes('p', 'V') +
            b(118, 22, 126, 50, pale, teal, 0) +
            arrow(150, 22, 205, 22) +
            arrow(205, 72, 150, 72) +
            arrow(118, 65, 118, 32) +
            arrow(244, 32, 244, 65) +
            t(87, 28, '300', teal) +
            t(87, 78, '100', teal) +
            t(118, 115, '1 L') +
            t(244, 115, '3 L') +
            t(280, 52, 'kPa', gray),
          121
        )
})()
;(() => {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    compare,
    flow,
  } = plateKit
  const A = comparisonArt
  A['P26-1'] = (i) =>
    i
      ? pic(
          '能级从基态起 40.8、48.4、51.0 电子伏。只标示能量值。',
          rep(
            4,
            (j) =>
              l(139, 103 - 28 * j, 239, 103 - 28 * j, teal) +
              t(276, 108 - 28 * j, [0, 40.8, 48.4, '51.0'][j] + ' eV', teal)
          ) +
            t(127, 109, '基态', gray, 12, 'end') +
            particle(39, 64, '−', 11) +
            arrow(53, 64, 125, 64, blue) +
            t(79, 47, '50 eV', blue),
          121
        )
      : pic(
          '从较低能级 E₁ 跃迁到较高能级 E₂。',
          l(163, 27, 298, 27) +
            l(163, 94, 298, 94) +
            t(315, 32, 'E₂') +
            t(315, 99, 'E₁') +
            arrow(231, 93, 231, 29, rust) +
            t(266, 67, 'ΔE', rust) +
            wave(27, 62, 104, 26, 12, teal) +
            arrow(131, 62, 186, 62) +
            t(79, 35, 'hν', teal),
          121
        )
  A['P26-2'] = (i) =>
    i
      ? pic(
          '单色光 a 频率低，单色光 b 频率高，照同一种金属。',
          rep(2, (j) =>
            g(
              0,
              34 + 54 * j,
              t(28, 4, j ? 'b' : 'a') +
                wave(49, 0, 144, j ? 24 : 48, 13, j ? blue : rust) +
                arrow(193, 0, 241, 0, j ? blue : rust)
            )
          ) +
            b(246, 11, 21, 98, pale, teal, 1) +
            t(298, 67, '金属'),
          121
        )
      : pic(
          '两束光子能量均为 4.30 eV，照在不同金属表面。',
          rep(2, (j) =>
            g(
              0,
              36 + 52 * j,
              wave(28, 0, 93, 31, 9, teal) +
                arrow(122, 0, 151, 0) +
                b(157, -18, 175, 37, j ? sky : warm, j ? blue : rust) +
                t(242, 5, j ? '铟　4.09 eV' : '锡　4.42 eV', j ? blue : rust)
            )
          ) + t(75, 19, '4.30 eV', teal, 13),
          121
        )
  A['P26-3'] = (i) =>
    i
      ? pic(
          '同种电子经前后两种电压加速。',
          rep(2, (k) =>
            g(
              0,
              35 + 53 * k,
              particle(44, 0, '−', 11) +
                arrow(62, 0, 101, 0) +
                b(108, -20, 105, 40, sky, blue, 3) +
                t(160, 5, k ? '10 kV' : '100 V', blue) +
                arrow(219, 0, 258, 0) +
                t(300, 6, 'λ ？', rust)
            )
          ),
          121
        )
      : pic(
          '已知电子质量和动能，要求物质波长。',
          b(20, 39, 94, 43, sky, blue) +
            t(67, 65, 'm，Eₖ', blue) +
            arrow(124, 60, 150, 60) +
            o(181, 60, 22, warm, rust) +
            t(181, 66, 'p', rust) +
            arrow(211, 60, 235, 60) +
            wave(240, 60, 100, 40, 20) +
            t(297, 102, 'λ', teal, 16),
          121
        )
  A['P27-1'] = (i) =>
    i
      ? pic(
          '观察一个母核在半衰期 T 后的状态。',
          o(86, 60, 33, warm, rust) +
            t(86, 65, '母核', rust) +
            arrow(130, 60, 221, 60) +
            t(178, 44, '时间 T', teal) +
            o(270, 60, 33, white, gray) +
            t(270, 68, '？', ink, 20),
          121
        )
      : pic(
          '从 0 到 48 天，经历两个相同的 24 天间隔。',
          l(52, 62, 308, 62, gray) +
            rep(
              3,
              (i) =>
                o(52 + 128 * i, 62, 6, i === 0 ? teal : white, teal) +
                t(52 + i * 128, 92, i * 24 + ' 天') +
                t(52 + i * 128, 42, i === 0 ? '1.00 g' : '？', i ? rust : teal)
            ),
          121
        )
  A['P27-2'] = (i) =>
    i
      ? pic(
          '比较反应前后静质量之和。',
          b(39, 21, 171, 26, pale, teal) +
            b(39, 74, 119, 26, sky, blue) +
            b(158, 74, 52, 26, warm, rust) +
            t(94, 39, '反应前', teal) +
            t(94, 92, '反应后', blue) +
            t(184, 92, 'Δm', rust) +
            t(278, 91, '1.0 g', rust) +
            arrow(244, 86, 218, 86, rust),
          121
        )
      : pic(
          '氩与金两核反应，放出两个中子。',
          o(44, 61, 22, sky, blue) +
            t(44, 66, '⁴⁰Ar', blue) +
            t(83, 67, '＋') +
            o(132, 61, 35, pale, teal) +
            t(132, 66, '¹⁹⁷Au', teal) +
            arrow(175, 60, 211, 60) +
            o(255, 60, 36, warm, rust) +
            t(255, 66, '？', rust) +
            t(323, 66, '＋2n'),
          121
        )
  A['P28-1'] = (i) =>
    i
      ? pic(
          '充电桩一段时间的能量读数。',
          b(130, 11, 102, 104, pale, teal, 5) +
            b(139, 22, 84, 37, white, ink, 2) +
            t(181, 46, '20 kW·h', teal) +
            t(181, 86, '1 min') +
            p('M232 38H260V89Q260 109 286 97V53H297', ink, 3) +
            b(287, 30, 18, 28, warm, rust),
          121
        )
      : pic(
          '风吹向三叶片风机，输出电功率为 3.14 兆瓦。',
          l(149, 51, 149, 111, ink, 4) +
            rep(3, (k) => g(149, 52, p('M0 0Q22 -15 51 0L19 3Z', teal, 1.5, pale), 30 + 120 * k)) +
            o(149, 52, 6, warm, rust) +
            rep(3, (k) => arrow(27, 31 + k * 22, 80, 31 + k * 22, gray)) +
            arrow(207, 58, 240, 58, teal) +
            t(284, 64, '3.14 MW', teal) +
            t(267, 90, 'η＝20%', rust),
          121
        )
  A['P29-1'] = (i) =>
    pic(
      i ? '从空气中掠入介质，折射光线与法线成 60 度。' : '从玻璃射向真空，临界时折射光沿界面前进。',
      b(25, 46, 310, 68, sky, 'none', 1) +
        l(25, 46, 335, 46, ink) +
        l(176, 10, 176, 114, gray, 1.2, '3 4') +
        (i
          ? arrow(38, 45, 176, 45, rust) + arrow(176, 46, 281, 107, teal) + t(213, 100, '60°', teal)
          : arrow(71, 107, 176, 46, teal) + arrow(176, 45, 315, 45, rust) + t(145, 100, 'C', teal)) +
        t(84, 27, i ? '空气' : '真空') +
        t(i ? 86 : 260, 93, i ? 'n ？' : 'n＝2/√3', blue),
      121
    )
  A['P30-1'] = (i) =>
    i
      ? pic(
          '飞船向右飞行，向前方发出一束光。',
          p('M43 54H130L164 73L130 92H43L54 73Z', teal, 2, pale) +
            o(121, 73, 11, white, teal) +
            arrow(66, 33, 154, 33) +
            t(110, 23, '0.6c', teal) +
            wave(169, 73, 128, 32, 12, rust) +
            arrow(297, 73, 330, 73, rust) +
            t(244, 44, '光脉冲', rust),
          121
        )
      : pic(
          '粒子自身的钟与实验室中的钟，记录产生和衰变事件。',
          rep(2, (j) =>
            g(
              89 + 182 * j,
              45,
              o(0, 0, 31, j ? sky : pale, j ? blue : teal) +
                p('M0 -23V0L17 11', ink, 2) +
                t(0, 59, j ? '实验室 ？' : '粒子系 2 μs')
            )
          ) + t(180, 51, 'γ＝3', rust),
          121
        )
})()
;
// pairs.js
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
    ? action(active ? '继续对读' : weak ? '复习易错组' : '开始对读', 'go:pairs/' + ss() + '/' + lead.id)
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
 <label class="search">${icon('search')}<input type="search" id="pairSearch" placeholder="搜索考点或省卷" aria-label="搜索考点或省卷"></label>
 </div><section id="pairList"></section>`
  const refresh = () => {
    const q = searchKey($('pairSearch').value)
    const list = all.filter(({ s, id, tasks, title }) => {
      const pass =
        compareFilter === 'weak' ? db.pairs[id]?.weak : compareFilter === 'new' ? !db.pairs[id]?.rounds : true
      return (
        pass &&
        searchKey(
          [
            s.name,
            s.ch.title,
            title,
            ...tasks.slice(0, 2).map((t) => examLabel(t.item) + t.caption + t.prompt),
          ].join(' ')
        ).includes(q)
      )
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
        .join('') || blank('没有匹配的题组', '换个关键词或查看全部对读。', '全部对读', 'compareFilter:all')
  }
  $('pairSearch').oninput = refresh
  refresh()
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
 ${task.item ? `<div class="pair-refs">${examSource(task.item)}</div>` : ''}</section>`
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
    if (ready()) {
      const start = i === 2 ? 2 : 0
      for (let j = start; j <= (i === 2 ? 2 : 1); j++) {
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
;
// expedition.js
'use strict'
// An independent, short trip. First answers are immutable. Correcting a mistake lights a lamp
// without converting the first answer or granting a training star.
function trekScope(sub, scope) {
  if (validScope(sub, scope)) return { name: rangeName(sub, scope), skills: rangeSkills(sub, scope) }
  if (typeof scope !== 'string' || !/^book\d+$/.test(scope)) return null
  const index = Number(scope.slice(4)),
    name = books[sub]?.[index]?.[0]
  if (name) return { name, skills: skills.filter((s) => s.sub === sub && !s.custom && s.ch.i === index) }
  return null
}
const trekRight = (item) => item.answer === changeTask(changes[item.id], item.i).key
const trekLit = (item) => trekRight(item) || item.correction === grounds[item.id].key
const trekCount = (trip) => trip.items.filter(trekLit).length
function validTreks(trips) {
  if (trips === undefined) return true
  if (!trips || Array.isArray(trips) || typeof trips !== 'object') return false
  return Object.entries(trips).every(([sub, t]) => {
    if (
      !['P', 'C'].includes(sub) ||
      !t ||
      !Array.isArray(t.items) ||
      !Number.isSafeInteger(t.pos) ||
      t.pos < 0 ||
      t.pos > t.items.length ||
      !Number.isSafeInteger(t.times) ||
      t.times < 0 ||
      !Number.isSafeInteger(t.day)
    )
      return false
    const pool = trekScope(sub, t.scope)
    if (
      !pool ||
      t.items.length < 2 ||
      t.items.length > 5 ||
      new Set(t.items.map((q) => q?.id)).size !== t.items.length
    )
      return false
    return t.items.every((item, j) => {
      if (!item || !pool.skills.some((s) => s.id === item.id)) return false
      const m = changes[item.id]
      if (!Number.isSafeInteger(item.i) || item.i < 0 || item.i >= (m.cases?.length || 1)) return false
      const base = changeTask(m, item.i),
        proof = grounds[item.id]
      const fits = (task, k) => Number.isInteger(k) && k >= 0 && k < task.options.length
      if (typeof item.repair !== 'boolean' || !Number.isInteger(item.mistakes) || item.mistakes < 0)
        return false
      if (
        (item.answer !== undefined && !fits(base, item.answer)) ||
        (item.correction !== undefined && !fits(proof, item.correction))
      )
        return false
      if (
        item.repair
          ? item.answer === undefined || trekRight(item)
          : item.correction !== undefined || item.mistakes > 0
      )
        return false
      if ((j < t.pos && !trekLit(item)) || (j > t.pos && item.answer !== undefined)) return false
      const task = item.repair ? proof : base
      return (
        Array.isArray(item.order) &&
        item.order.length === task.options.length &&
        new Set(item.order).size === item.order.length &&
        item.order.every((k) => fits(task, k))
      )
    })
  })
}
function pickTrip(sub, scope) {
  const pool = trekScope(sub, scope),
    yesterday = db.treks[sub],
    now = today()
  if (!pool || pool.skills.length < 2) throw Error('挑战范围无效')
  const candidates = shuffle(pool.skills).map((s) => {
    const m = changes[s.id],
      past = db.probes[s.id]
    const indices = shuffle(Array.from({ length: m.cases?.length || 1 }, (_, i) => i))
    const priority = (i) => (past?.weak & (1 << i) ? 2 : past?.seen & (1 << i) ? 0 : 1)
    const i = indices.sort((a, b) => priority(b) - priority(a))[0]
    const recent = yesterday?.items.some((it) => it.id === s.id && it.i === i)
    const score =
      (priority(i) === 2
        ? 600
        : past?.weak
          ? 410
          : priority(i) === 1
            ? 190
            : Math.min(150, (now - past.day) * 30)) +
      (s.qs.some(missed) ? 80 : 0) +
      (db.focus[sub]?.includes(s.id) ? 55 : 0) +
      (recent ? -135 : 0) +
      examScore(s) +
      Math.random() * 45
    return { s, i, score }
  })
  const items = []
  const rating = (x) => x.score - 96 * items.filter((item) => bySkill[item.id].code === x.s.code).length
  while (candidates.length && items.length < 5) {
    candidates.sort((a, b) => rating(b) - rating(a))
    const { s, i } = candidates.shift()
    items.push({
      id: s.id,
      i,
      order: shuffle(changes[s.id].options.map((_, i) => i)),
      repair: false,
      mistakes: 0,
    })
  }
  // Introduce earlier books first, keeping the varied order within a book.
  return {
    scope,
    items: items.sort((a, b) => bySkill[a.id].ch.i - bySkill[b.id].ch.i),
    pos: 0,
    times: yesterday?.times || 0,
    day: now,
  }
}
function trekLabel() {
  const trip = db.treks[ss()]
  if (!trip) return '判断条件 · ' + Math.min(rangeSkills().length, 5) + ' 关'
  return trip.pos === trip.items.length
    ? '已点亮 · 查看回顾'
    : '接着走 · ' + trekCount(trip) + ' / ' + trip.items.length
}
function tripQuestion(item) {
  return item.repair ? grounds[item.id] : changeTask(changes[item.id], item.i)
}
function trekSettings() {
  const sub = ss(),
    trip = db.treks[sub],
    previous = trip.scope
  const active = trip.items.some((i) => i.answer !== undefined) && trekCount(trip) < trip.items.length
  const scopes = [
    ...new Set([currentScope(), 'first', 'comp', 'main', previous, ...books[sub].map((_, i) => 'book' + i)]),
  ].filter((scope) => scope !== 'book0')
  const old = previous === 'book0' ? 'first' : previous
  pop(
    '选择挑战范围',
    `<label class="field">这一次想练什么？<select id="trekPool">
       ${scopes
         .map((v) => {
           const p = trekScope(sub, v)
           return `<option value="${esc(v)}"${v === old ? ' selected' : ''}>${v === currentScope() ? '当前范围 · ' : v.startsWith('book') ? '分册 · ' : ''}${esc(p.name)}（${p.skills.length} 个考点）</option>`
         })
         .join('')}</select></label>
       <p id="trekPreview" role="status"></p>
       ${active ? '<p class="trip-alert">换组会结束当前挑战，已提交的判断记录会保留。</p>' : ''}
       <div class="actions">${btn('返回', 'close', 'btn')}${btn('开始新一组' + icon('arrow', 16), 'newTrip', 'btn primary')}</div>`
  )
  const select = $('trekPool')
  select.onchange = () => {
    const { skills } = trekScope(sub, select.value)
    const n = skills.filter((s) => db.probes[s.id]?.weak).length
    $('trekPreview').textContent =
      `本组 ${Math.min(skills.length, 5)} 关。` +
      (n ? `优先抽取 ${n} 个待复习考点中的变式。` : '优先选还没做过的变式。') +
      '这项选择只影响灯塔挑战。'
  }
  select.onchange()
}
handlers.trekSettings = trekSettings
handlers.newTrip = () => {
  const sub = ss()
  const scope =
    $('modal').open && $('trekPool') ? $('trekPool').value : db.treks[sub]?.scope || currentScope()
  db.treks[sub] = pickTrip(sub, scope)
  save()
  render()
}
handlers.trekReview = (n) => {
  const item = db.treks[ss()].items[+n]
  if (!item || item.answer === undefined) return
  const s = bySkill[item.id],
    m = changes[item.id]
  const review = (task, k) => `<div class="walk-record">${task.setup ? `<p>${esc(task.setup)}</p>` : ''}
        <strong>${esc(task.prompt)}</strong>
        <p class="trip-mark ${k === task.key ? 'correct' : ''}">${icon(k === task.key ? 'check' : 'x', 17)}你选了「${esc(task.options[k])}」</p>
        ${k !== task.key ? '<p class="trip-mark correct">' + icon('check', 17) + esc(task.options[task.key]) + '</p>' : ''}
        <p>${esc(task.explanation)}</p></div>`
  pop(
    s.name,
    review(changeTask(m, item.i), item.answer) +
      (item.correction !== undefined ? review(grounds[item.id], item.correction) : '') +
      (m.kind === 'curve' ? '<div id="walkCurve"></div>' : '') +
      `<div class="actions">${btn('知识讲解' + icon('book', 16), 'go:lesson/' + item.id, 'text')}${journalButton(item.id)}${btn('返回挑战', 'close')}</div>`
  )
  if ($('walkCurve')) mountCurve($('walkCurve'), m)
}

function trekResult(trip) {
  const first = trip.items.filter(trekRight).length,
    n = trip.items.length
  const weak = trip.items
    .filter((it) => !trekRight(it))
    .map((it) => bySkill[it.id])
    .sort(byFocus)
  const goal =
    weak[0] ||
    trip.items
      .map((it) => bySkill[it.id])
      .sort(byFocus)
      .find((s) => !complete(s)) ||
    bySkill[trip.items[0].id]
  return `<div class="walk-recap">
       <h2 id="taskStem" tabindex="-1">灯塔已点亮</h2>
       <p>首次答对 <strong>${first} / ${n}</strong> 关。${weak.length ? `${weak.length} 关经过纠偏。建议再练「${esc(goal.name)}」。` : '这组判断全部通过。可以进入四阶训练，试试独立列式。'}</p>
       <div class="trek-list">${trip.items
         .map((item, i) => {
           const s = bySkill[item.id],
             ok = trekRight(item)
           return btn(
             pixelArt(s.code, 28) +
               `<b>${esc(s.name)}</b><span class="${ok ? '' : 'repaired'}">${ok ? '一次答对' : '已纠偏'}</span>${icon('right', 15)}`,
             'trekReview:' + i,
             'walk-row'
           )
         })
         .join('')}</div>
       <div class="actions">${action(weak.length ? '去补练' : '进入四阶训练', 'learn:' + goal.id)}${btn('再挑战一组', 'newTrip', 'btn')}</div></div>`
}
pages.expedition = () => {
  const sub = ss(),
    scope = currentScope()
  let trip = db.treks[sub]
  if (!trip || !validTreks({ [sub]: trip })) {
    trip = db.treks[sub] = pickTrip(sub, scope)
    save()
  }
  const items = trip.items,
    n = items.length,
    area = trekScope(sub, trip.scope)
  $('app').innerHTML = `<div class="walk-head">
       <h1>${pixelArt('beacon', 35)}灯塔挑战</h1>
       ${btn(esc(area.name) + icon('down', 16), 'trekSettings', 'text choose-trek', 'aria-label="挑战范围，' + esc(area.name) + '"')}
       ${btn(icon('back', 16) + '学习台', 'go:home', 'text muted walk-back')}</div>
       <div class="trek-layout">
        <div class="walk-panel surface">
          <div class="trail-scene"><canvas aria-hidden="true" id="walkView"></canvas>${islandMotion.control()}</div>
          <div class="trip-state" id="walkScore"></div>
          <div class="trail-foot" id="walkFoot"></div>
        </div>
        <section class="surface next-station" id="walkTask"></section>
       </div>`
  const taskArea = $('walkTask')
  const move = lightWalk($('walkView'), n, trekCount(trip), sub === 'C')
  function progress() {
    const count = trekCount(trip)
    move(count)
    $('walkScore').innerHTML = `<div class="walk-status" role="status">已点亮 <b>${count} / ${n}</b></div>
        <div class="trip-pips" role="group" aria-label="查看已经作答的关卡">
          ${items
            .map((it, j) => {
              const state = trekLit(it) ? (trekRight(it) ? 'lit' : 'fixed') : j === trip.pos ? 'on' : ''
              return btn(
                state === 'lit' ? icon('check', 16) : state === 'fixed' ? icon('repeat', 16) : j + 1,
                'trekReview:' + j,
                'step-light ' + state,
                `aria-label="第 ${j + 1} 关，${trekLit(it) ? (trekRight(it) ? '首次答对' : '纠偏通过') : j === trip.pos ? '正在挑战' : '未到达'}"${it.answer === undefined ? ' disabled' : ''}`
              )
            })
            .join('')}
        </div>`
    $('walkFoot').innerHTML =
      count === n
        ? `${pixelArt('badge', 23)}<span>已完成 ${trip.times} 次${subjects[sub]}灯塔挑战</span>`
        : `${icon('bulb', 18)}<span>每关判断一次。答错就换道题，找对依据再出发。</span>`
  }
  function station(aim = false) {
    progress()
    const j = trip.pos,
      item = items[j]
    if (!item) taskArea.innerHTML = trekResult(trip)
    else {
      const task = tripQuestion(item)
      const picked = item.repair ? item.correction : item.answer
      taskArea.innerHTML = `<div class="trail-caption">
          <span>第 ${j + 1} 关 <i></i> ${item.repair ? '辨别依据' : task.setup ? '条件判断' : '模型判断'}</span>
          ${item.repair ? btn('回看原题', 'trekReview:' + j, 'text muted') : `<small>${subjects[sub]}</small>`}</div>
          ${task.setup ? `<p class="walk-given">${esc(task.setup)}</p>` : ''}
          <h2 id="taskStem" tabindex="-1">${esc(task.prompt)}</h2>
          ${probeOptions(task, item.order)}
          <div id="trailAnswer"></div>`
      const feedback = (k, fresh) => {
        const ok = task.key === k
        const label = ok ? (j === n - 1 ? '查看回顾' : '下一关') : item.repair ? '重新判断' : '换题纠偏'
        const reply = $('trailAnswer')
        reply.innerHTML =
          markForecast(taskArea, task, k) +
          `<div class="actions">
             ${btn(icon(changes[item.id].fn ? 'graph' : 'eye', 17) + (changes[item.id].fn ? '图中验证' : '回看题意'), 'trekReview:' + j, 'text')}
             <div class="spacer"></div><button type="button" class="btn primary" id="walkAdvance">${label}${icon('arrow', 17)}</button></div>`
        $('walkAdvance').onclick = () => {
          if (ok) trip.pos++
          else {
            item.repair = true
            delete item.correction
            item.order = shuffle([0, 1, 2])
          }
          save()
          station(true)
        }
        if (fresh) {
          reply.tabIndex = -1
          reply.focus({ preventScroll: true })
          if (reply.getBoundingClientRect().bottom > innerHeight - 12) reply.scrollIntoView({ block: 'end' })
        }
      }
      if (picked !== undefined) feedback(picked, false)
      else
        for (const b of taskArea.querySelectorAll('[data-forecast]')) {
          b.onclick = () => {
            if (!b.isConnected || b.disabled) return
            const k = Number(b.dataset.forecast)
            if (item.repair) {
              item.correction = k
              if (k !== task.key) item.mistakes++
            } else item.answer = k
            trip.day = today()
            if (trekCount(trip) === n) trip.times++
            probeRecord(changes[item.id], item.repair ? 5 : item.i, k)
            progress()
            feedback(k, true)
          }
        }
    }
    if (aim) {
      $('taskStem').focus({ preventScroll: true })
      const box = $('walkScore').getBoundingClientRect()
      if (
        box.top < 10 ||
        taskArea.getBoundingClientRect().top < 8 ||
        ($('walkView').getBoundingClientRect().top < 0 && matchMedia('(max-width:760px)').matches)
      ) {
        const target = matchMedia('(max-width:760px)').matches
          ? innerHeight >= 655 || !item
            ? $('walkView')
            : $('walkScore')
          : taskArea
        target.scrollIntoView({ block: 'start' })
      }
    }
  }
  station()
}
document.addEventListener('keydown', (e) => {
  if (
    route !== 'expedition' ||
    $('modal').open ||
    e.isComposing ||
    e.metaKey ||
    e.ctrlKey ||
    e.altKey ||
    e.repeat ||
    e.target.closest('input,textarea,select,summary,a')
  )
    return
  const k = e.key.toUpperCase()
  if (/^[1-4A-D]$/.test(k)) {
    const i = 'ABCD'.includes(k) ? 'ABCD'.indexOf(k) : Number(k) - 1
    const button = $('walkTask')?.querySelectorAll('[data-forecast]')[i]
    if (button && !button.disabled) {
      e.preventDefault()
      button.click()
    }
  } else if (e.key === 'Enter' && !e.target.closest('button') && $('walkAdvance')) {
    e.preventDefault()
    $('walkAdvance').click()
  }
})
;
// scenes.js
'use strict'
// Scientific situations shown alongside the same numerical curve in a lesson.
// x is always the control value in the stated units. u is an optional playback fraction.
const modelArt = (() => {
  const { ink, teal, gold, rust, gray, pale, warm, blue, sky, white, t, p, l, b, o, rep, g, arrow, pic } =
    plateKit
  const fmt = changeFmt,
    rad = (deg) => (Math.PI * deg) / 180
  const bg = '#f5f8f6',
    ground = '#c9dcd5',
    dim = '#58726d'
  const values = (s1, s2, y = 178) =>
    b(10, y - 16, 165, 32, pale, 'none', 7) +
    b(185, y - 16, 165, 32, warm, 'none', 7) +
    t(92.5, y + 5, s1, teal, 13) +
    t(267.5, y + 5, s2, rust, 13)
  const title = (name, extra = '') =>
    t(13, 21, name, dim, 13, 'start') + (extra ? t(347, 21, extra, dim, 13, 'end') : '')
  function floor(x, y, w) {
    return (
      b(x, y, w, 6, bg, 'none', 1) +
      rep(Math.floor(w / 10), (i) => l(x + 10 * i + 2, y + 5, x + 10 * i + 7, y, ground, 1.4)) +
      l(x, y, x + w, y, ink, 1.6)
    )
  }
  function segment(x, y, u, v, c = teal, w = 2.4) {
    const len = Math.hypot(x - u, y - v)
    if (len < 0.02) return ''
    return len > 8 ? arrow(x, y, u, v, c, w) : l(x, y, u, v, c, w)
  }
  function east(x, y, s, c = teal) {
    return segment(x, y, x + s, y, c)
  }
  function north(x, y, s, c = teal) {
    return segment(x, y, x, y - s, c)
  }
  function ball(x, y, col = teal, r = 7) {
    return (
      o(x, y, r, col, ink, 1.2) + o(x - r * 0.33, y - r * 0.37, Math.max(1, r * 0.25), '#ffffff9c', 'none')
    )
  }
  const wheel = (x, y, r = 5) => o(x, y, r, ink, ink) + o(x, y, r * 0.42, '#b8d2d1', 'none')
  function cart(x, y, label, alt = false, w = 40) {
    const c = alt ? rust : teal
    return g(
      x,
      y,
      b(-w / 2, -31, w, 25, alt ? warm : pale, c, 4) +
        wheel(-w * 0.31, -5, 4.6) +
        wheel(w * 0.31, -5, 4.6) +
        t(0, -13, label, c, 14)
    )
  }
  function spring(x, y, u, n = 10) {
    const d = (u - x - 16) / (4 * n)
    return p('M' + x + ' ' + y + 'h8' + rep(n, () => `l${d} -7l${d * 2} 14l${d} -7`) + 'h8', teal, 1.7)
  }
  function bar(x, y, w, f, c) {
    return b(x, y, w, 9, '#e9efec', 'none', 4) + b(x, y, Math.max(0, Math.min(w, w * f)), 9, c, 'none', 4)
  }
  function row(y, label, f, v, c = teal, w = 98) {
    return (
      t(14, y + 4, label, ink, 13, 'start') + bar(w, y - 5, 256 - w, f, c) + t(345, y + 4, v, c, 14, 'end')
    )
  }
  const dots = (x, y, n, step = 13, c = teal, cap = 12) =>
    rep(n, (i) => o(x + (i % cap) * step, y + Math.floor(i / cap) * step, step * 0.29, c, 'none'))
  const graph = (fn, n = 100, c = teal, w = 2, dash = 'none') =>
    p(
      'M' +
        rep(
          n + 1,
          (i) =>
            fn(i / n)
              .map((v) => Number(v.toFixed(2)))
              .join(' ') + ' '
        ),
      c,
      w,
      'none',
      dash
    )
  const dash = (x, y, u, v, c = gray) => l(x, y, u, v, c, 1.2, '4 4')
  function scene(id, name, note, fn, duration = 0) {
    if (probeScenes[id] || !changes[id]?.fn) throw Error('Invalid scene ' + id)
    const m = changes[id]
    probeScenes[id] = {
      title: name,
      note,
      duration,
      draw: (x, u = 1) => {
        const v = m.fn(x)
        return pic(
          name +
            '。' +
            m.x +
            fmt(x, m.xu) +
            '，' +
            m.y +
            fmt(v, m.yu) +
            '。' +
            (typeof note === 'function' ? note(x, u) : note),
          fn(x, v, u),
          205
        )
      },
    }
  }
  return {
    ...plateKit,
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    values,
    title,
    floor,
    segment,
    east,
    north,
    ball,
    wheel,
    cart,
    spring,
    bar,
    row,
    dots,
    graph,
    dash,
  }
})()
;
// scenes-motion.js
'use strict'
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    wheel,
    cart,
    spring,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    ellipse,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  // Relative motion, graphs, falling motion
  scene(
    'P01-1',
    '参考系',
    '两车初始平齐。橙色箭头给出乙车眼中甲的运动方向。',
    (v, rel, u) => {
      const a = 50 + 16 * 8 * u,
        e = 50 + 16 * v * u
      return (
        title('地面观察 · 向东为正', fmt(u * 2, 's')) +
        floor(15, 70, 330) +
        floor(15, 121, 330) +
        cart(a, 70, '甲') +
        cart(e, 121, '乙', true) +
        dash(a, 72, a, 147) +
        dash(e, 124, e, 147, rust) +
        east(e, 141, a - e, rust) +
        values('甲对地位移 ' + fmt(16 * u, 'm'), '乙对地位移 ' + fmt(2 * v * u, 'm'))
      )
    },
    2600
  )
  scene('P01-2', '有向面积', '从 0 s 累加面积。比较第 2、4 秒末，位移读数相同，路程增加 2 m。', (v, vel) => {
    const x = 42 + 45 * v,
      y = 86 - vel * 9,
      dis = v * v - 6 * v
    const area =
      p(`M42 86V140L${min(x, 177)} ${max(y, 86)}V86Z`, 'none', 0, warm) +
      (v > 3 ? p(`M177 86L${x} ${y}V86Z`, 'none', 0, pale) : '')
    return (
      title('速度 / (m·s⁻¹)', '时间 / s') +
      area +
      arrow(32, 86, 333, 86, ink, 1.4) +
      l(42, 26, 42, 148, ink, 1.4) +
      t(32, 37, '6', dim, 12, 'end') +
      t(32, 144, '−6', dim, 12, 'end') +
      t(174, 103, '3', dim, 12) +
      t(311, 103, '6', dim, 12) +
      l(42, 140, 312, 32, teal, 2.3) +
      dash(x, 86, x, y) +
      o(x, y, 5, rust, white) +
      values('累计位移 ' + fmt(dis, 'm'), '路程 ' + fmt(v <= 3 ? -dis : dis + 18, 'm'))
    )
  })
  scene('P02-1', '计数点', '每条纸带从静止开始计时。只标三个计数点，纸带随间隔等比缩放。', (v, d) => {
    const first = 100 * v * v
    return (
      title('计数点 A、B、C', '相邻时间均为 ' + fmt(v, 's')) +
      b(16, 61, 328, 48, '#fcf7e9', '#dfd2b6', 2) +
      [36, 108, 324]
        .map(
          (x, i) =>
            o(x, 85, 3.5, ink) +
            t(x, 50, 'ABC'[i]) +
            dash(x, 92, x, 133) +
            t(x, 150, fmt(v * i, 's'), dim, 12)
        )
        .join('') +
      l(36, 126, 108, 126, teal, 2.7) +
      l(108, 126, 324, 126, rust, 2.7) +
      values('AB ' + fmt(first, 'cm'), 'BC ' + fmt(first + d, 'cm'))
    )
  })
  scene('P02-2', '追及', '两条平行线用同一把尺。第 6 秒后，后车停住。', (v, d) => {
    const front = 32 + 4.85 * (12 + 6 * v),
      behind = front - 4.85 * d,
      vs = max(12 - 2 * v, 0)
    return (
      title('竖虚线表示两车位置', '后车速度 ' + fmt(vs, 'm/s')) +
      floor(14, 71, 332) +
      floor(14, 125, 332) +
      cart(front, 71, '前', false, 32) +
      cart(behind, 125, '后', true, 32) +
      dash(front, 71, front, 148) +
      dash(behind, 125, behind, 148, rust) +
      p(`M${behind} 144v-8m0 4H${front}m0 -4v8`, ink, 1.5) +
      values(
        v < 3 ? '后车更快' : v === 3 ? '此时同速' : '前车更快',
        v === 3 ? '距离最小 3 m' : '相距 ' + fmt(d, 'm')
      )
    )
  })
  scene(
    'P02-3',
    '竖直上抛',
    '上下行轨迹分开画，实际运动沿同一直线。箭头表示速度。',
    (v, h, u) => {
      const sec = v * u,
        height = 20 * sec - 5 * sec * sec,
        speed = 20 - 10 * sec
      const x = sec <= 2 ? 113 : 247,
        y = 142 - 5.25 * height
      return (
        title('上升', '下降') +
        floor(32, 149, 296) +
        dash(113, 37, 113, 142) +
        dash(247, 37, 247, 142) +
        dash(80, 37, 280, 37) +
        t(180, 30, '20 m', dim, 12) +
        l(113, 142, 113, sec < 2 ? y : 37, teal, 2.7) +
        (sec > 2 ? l(247, 37, 247, y, rust, 2.7) : '') +
        north(x + 18, y + min(0, speed * 1.8), speed * 1.8, blue) +
        ball(x, y, sec <= 2 ? teal : rust, 7) +
        values('t = ' + fmt(sec, 's'), 'v = ' + fmt(speed, 'm/s'))
      )
    },
    2600
  )
  // Forces. Arrow directions follow the force on the object named in the caption.
  scene('P03-1', '弹簧', '右端弹力指向原长位置。弹簧恢复原长时，弹力为零。', (len, f) => {
    const x = 33 + len * 18,
      at = 33 + 12 * 18
    return (
      title('固定端', '右侧为自由端') +
      b(20, 44, 13, 92, ground, gray, 2) +
      dash(at, 34, at, 137) +
      t(at, 150, '原长位置', dim, 12) +
      spring(33, 91, x - 4, 13) +
      b(x - 4, 68, 8, 46, warm, rust, 2) +
      east(x, 58, at - x, rust) +
      values(
        (len < 12 ? '压缩 ' : len === 12 ? '未形变' : '拉伸 ') + (len !== 12 ? fmt(abs(len - 12), 'cm') : ''),
        '弹力 ' + fmt(f, 'N')
      )
    )
  })
  scene('P03-2', '受力图', '只画水平力，箭头按同一比例绘制。', (force, f) => {
    return (
      title(force <= 6 ? (force === 6 ? '刚好达到静摩擦上限' : '静止') : '开始相对滑动', '向右为正') +
      floor(22, 136, 316) +
      b(140, 68, 80, 68, pale, teal) +
      east(140, 101, -11 * f, rust) +
      east(220, 101, 11 * force, teal) +
      t(180, 107, '木块') +
      t(90, 78, 'f = ' + fmt(f, 'N'), rust, 13) +
      t(276, 78, 'F = ' + fmt(force, 'N'), teal, 13) +
      values('合力 ' + fmt(force - f, 'N'), force <= 6 ? '静摩擦' : '滑动摩擦')
    )
  })
  scene('P03-3', '吊灯', '绳的倾角变化时，两边拉力的竖直分量都保持 30 N。', (angle, force) => {
    const theta = rad(angle),
      len = 101,
      dx = len * sin(theta),
      dy = len * cos(theta)
    const y = 40 + dy
    return (
      title('两绳等长', '与竖直夹角 ' + fmt(angle, '°')) +
      floor(48, 31, 264) +
      l(180, 40, 180, y, ground, 1.4, '3 2') +
      [-1, 1]
        .map(
          (k) =>
            l(180 + k * dx, 40, 180, y, gray, 2) +
            o(180 + k * dx, 40, 3, ink) +
            segment(
              180,
              y,
              180 + k * min(88, force * 0.74) * sin(theta),
              y - min(88, force * 0.74) * cos(theta),
              teal,
              2.2
            )
        )
        .join('') +
      ball(180, y, gold, 10) +
      values('单绳 ' + fmt(force, 'N'), '竖直分量 30 N')
    )
  })
  scene('P04-1', '小车受力', '速度始终向右，合力向左时小车减速。', (force, a) => {
    return (
      title('小车质量 2 kg', '合力 ' + fmt(2 * a, 'N')) +
      floor(24, 133, 312) +
      cart(166, 133, '车', false, 62) +
      east(135, 114, -26, rust) +
      east(197, 114, force * 13) +
      t(86, 94, '阻力 2 N', rust, 13) +
      t(273, 94, '拉力 ' + fmt(force, 'N'), teal, 13) +
      east(166, 63, 26, blue) +
      t(166, 51, '速度方向', blue, 13) +
      values('加速度 ' + fmt(a, 'm/s²'), a > 0 ? '向右加速' : a < 0 ? '向右减速' : '匀速向右')
    )
  })
  scene('P04-2', '电梯秤', '以乘客为研究对象。绿色是秤的支持力，橙色是重力。', (a, n) => {
    return (
      title('加速度 ' + fmt(a, 'm/s²'), a > 0 ? '超重' : n === 0 ? '完全失重' : a < 0 ? '失重' : '平衡') +
      p('M104 37V143H256V37M104 37H256', gray, 2, bg) +
      b(135, 133, 90, 9, pale, teal, 2) +
      o(180, 69, 10, sky, dim) +
      p('M180 79V108M162 92L180 84L198 92M165 132L180 108L195 132', dim, 4.8) +
      north(130, 98, 0.068 * n, teal) +
      north(226, 98, -0.068 * 500, rust) +
      t(80, 93, 'N', teal) +
      t(282, 93, 'mg', rust) +
      values('支持力 ' + fmt(n, 'N'), '重力 500 N')
    )
  })
  scene('P04-3', '传送带', '点划线标出共速位置。带面标记与箱子间的距离反映相对滑动。', (sec, v) => {
    const x = sec < 2 ? sec ** 2 : 4 + 4 * (sec - 2)
    const shift = sec * 17 * 4
    return (
      title('带速 4 m/s', sec < 2 ? '加速' : '与带共速') +
      b(14, 104, 332, 32, '#dce7e3', ink, 16) +
      wheel(30, 120, 13) +
      wheel(330, 120, 13) +
      rep(11, (i) => b(26 + ((i * 28 + shift) % 308), 105, 8, 4, teal, 'none', 0)) +
      dash(104, 39, 104, 143) +
      b(19 + 17 * x, 72, 34, 31, warm, rust, 4) +
      east(36 + 17 * x, 59, 9 * v, rust) +
      t(104, 155, '4 m', dim, 12) +
      values('箱子位移 ' + fmt(x, 'm'), '相对滑动 ' + fmt(sec * 4 - x, 'm'))
    )
  })
  scene('P04-4', '板与物块', '只画各自的水平力。上下两支橙箭头是相互作用力。', (force, a) => {
    return (
      title('木板 3 kg，物块 1 kg', force <= 12 ? '相对静止' : '发生相对滑动') +
      floor(24, 141, 312) +
      b(58, 107, 162, 34, pale, teal) +
      b(108, 62, 52, 44, warm, rust) +
      t(134, 90, '块', rust) +
      east(160, 84, 6 * a, rust) +
      east(134, 122, -6 * a, rust) +
      east(220, 122, 6 * force) +
      t(268, 102, '拉力 ' + fmt(force, 'N'), teal, 13) +
      t(180, 50, '摩擦力 ' + fmt(a, 'N'), rust, 13) +
      values('板加速度 ' + fmt((force - a) / 3, 'm/s²'), '块加速度 ' + fmt(a, 'm/s²'))
    )
  })
})()
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    wheel,
    cart,
    spring,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    ellipse,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  scene(
    'P05-1',
    '船与水流',
    '船头指向相对水的速度方向。虚线表示船对岸的航线。',
    (v, dt, u) => {
      const a = (Math.asin(v / 5) * 180) / PI,
        dx = (3 - v) * dt
      const boat = g(
        170 + dx * 0.86 * u,
        143 - 103 * u,
        p('M0 -14Q-10 -6 -7 10H7Q10 -6 0 -14Z', ink, 1.3, warm) + b(-3, -3, 6, 9, teal, 'none', 1),
        -a
      )
      return (
        title('向左偏 ' + fmt(a, '°'), '水流向右 3 m/s') +
        b(15, 29, 330, 126, pale, 'none', 4) +
        b(15, 40, 330, 103, sky, 'none', 1) +
        rep(4, (i) => east(38 + (i % 2) * 235, 71 + 41 * Math.floor(i / 2), 38, blue)) +
        l(170, 40, 170, 143, gray, 1, '2 3') +
        dash(170, 143, 170 + 0.86 * dx, 40, rust) +
        o(170, 40, 3, teal, white) +
        boat +
        values('渡河用时 ' + fmt(dt, 's'), '漂移 ' + fmt(dx, 'm'))
      )
    },
    3100
  )
  scene(
    'P05-2',
    '落点',
    '同一时刻比较平抛与自由落体。两球的竖直位移相等。',
    (h, d, u) => {
      const sec = Math.sqrt(h / 5)
      const path = (q) => [76 + d * q * 5.35, 39 + h * q * q * 5.35]
      const [x, y] = path(u)
      return (
        title('橙色 · 自由落体', '绿色 · 水平抛出') +
        floor(27, 47 + h * 5.35, 180) +
        dash(44, 39, 44, 39 + h * 5.35) +
        graph(path, 40, teal, 1.6, '3 3') +
        dash(44, y, x, y, gray) +
        ball(44, y, rust) +
        ball(x, y) +
        t(281, 64, '已过时间', dim, 13) +
        t(281, 87, fmt(sec * u, 's'), ink, 16) +
        t(281, 119, '水平位移 ' + fmt(d * u, 'm'), dim, 13) +
        values('到地面用时 ' + fmt(sec, 's'), '射程 ' + fmt(d, 'm'))
      )
    },
    2600
  )
  scene(
    'P05-3',
    '抛物线',
    '绿色实线随当前角度变化。灰色虚线是 45° 的参考轨迹。',
    (a, d, u) => {
      const vy = 10 * sin(rad(a)),
        sec = vy / 5
      const trajectory = (r) => [60 + 24 * d * r, 148 - 24 * (vy * sec * r - 5 * (sec * r) ** 2)]
      const [x, y] = trajectory(u)
      return (
        title('抛射角 ' + fmt(a, '°'), '飞行时间 ' + fmt(sec, 's')) +
        floor(30, 155, 300) +
        graph((r) => [60 + 240 * r, 148 - 240 * r * (1 - r)], 50, gray, 1.4, '4 4') +
        graph(trajectory, 50, teal) +
        ball(x, y, gold) +
        values('最高 ' + fmt((vy * vy) / 20, 'm'), '射程 ' + fmt(d, 'm'))
      )
    },
    2400
  )
  scene(
    'P06-1',
    '圆周',
    '慢放 1 s 的运动。圆点切向速度为绿色，向心加速度为橙色，箭头只示方向。',
    (n, a, u) => {
      const q = 2 * PI * n * u,
        x = 159 + 51 * cos(q),
        y = 91 - 51 * sin(q)
      return (
        title('转盘俯视', '慢放 · ' + fmt(u, 's')) +
        o(159, 91, 51, bg, gray, 1.3) +
        l(x, y, 159, 91, gray, 1) +
        o(159, 91, 3, ink) +
        (n > 0
          ? segment(x, y, x - 27 * sin(q), y - 27 * cos(q), teal) +
            segment(x, y, x - 32 * cos(q), y + 32 * sin(q), rust)
          : '') +
        ball(x, y, gold, 6) +
        values('转过 ' + fmt(n * u) + ' 转', '线速度 ' + fmt(PI * n, 'm/s'))
      )
    },
    5000
  )
  scene('P06-2', '顶点受力', '仅画小球的受力。杆力向上时为推力，向下时为拉力。', (v, f) => {
    return (
      title('顶点截面', '向下为正') +
      p('M53 140a69 69 0 0 1 138 0', gray, 1.2, 'none', '4 4') +
      l(122, 71, 122, 140, gray, 4) +
      o(122, 140, 3, ink) +
      north(107, 72, -24, rust) +
      north(137, 72, -2.4 * f, teal) +
      ball(122, 71, gold, 9) +
      t(33, 85, '重力', rust, 13) +
      t(270, 72, f < 0 ? '杆推小球' : f === 0 ? '杆力为零' : '杆拉小球', teal) +
      t(270, 99, '竖直合力向下', ink, 13) +
      values('重力 10 N', '径向合力 ' + fmt((v * v) / 0.9, 'N'))
    )
  })
  scene('P07-1', '距球心', '引力公式的距离从球心量起。绿色标半径，橙色标表面以上高度。', (x, ratio) => {
    const end = 70 + 49 * (1 + x)
    return (
      title('球心 O 到探测器', '以半径 R 为单位') +
      o(70, 94, 49, sky, blue) +
      p('M37 58l12 8 -2 14 21 8 7 23 -12 20 -11 -16 -10 -7 -5 -20 -13 -7', teal, 1.1, pale) +
      o(70, 94, 3, ink) +
      t(70, 113, 'O') +
      l(70, 94, 119, 94, teal, 2.4) +
      l(119, 94, end, 94, rust, 2.4) +
      t(95, 83, 'R', teal) +
      dash(119, 38, 119, 144) +
      b(end - 8, 86, 16, 16, warm, rust, 3) +
      b(end - 5, 69, 10, 14, blue, ink, 1) +
      b(end - 5, 105, 10, 14, blue, ink, 1) +
      values('球心距 ' + fmt(1 + x) + 'R', 'g/g₀ = ' + fmt(ratio))
    )
  })
  scene(
    'P07-2',
    '椭圆轨道',
    '近地点固定在 a₀。等时间内扫过的面积相等，靠近中心天体时运动更快。',
    (a, T, u) => {
      const rx = 15 * a,
        e = 1 - 1 / a,
        ry = rx * sqrt(1 - e ** 2),
        cx = 240 - 15 * (a - 1)
      // Newton iteration for Kepler's equation E - e sin E = M, 0 ≤ e ≤ 0.8.
      const M = 2 * PI * u
      let E = M
      for (let i = 0; i < 10; i++) E -= (E - e * sin(E) - M) / (1 - e * cos(E))
      const x = cx + rx * cos(E),
        y = 90 - ry * sin(E)
      return (
        title('一周轨道示意', '半长轴 ' + fmt(a) + 'a₀') +
        ellipse(cx, 90, rx, ry, bg, teal) +
        dash(cx - rx, 90, cx + rx, 90) +
        l(240, 90, x, y, rust, 1.4) +
        ball(240, 90, gold, 8) +
        ball(x, y, teal, 4) +
        t(240, 151, '中心天体在焦点', dim, 12) +
        values('近地点距离 a₀', '远地点距离 ' + fmt(2 * a - 1) + 'a₀')
      )
    },
    4900
  )
  scene('P08-1', '功率与力', '绿条表示牵引力，橙条表示阻力。在 20 m/s 处两者等长。', (v, f) => {
    return (
      title('恒功率行驶', '牵引功率 40 kW') +
      row(61, '牵引力', (f + 2) / 8, fmt(f + 2, 'kN')) +
      row(102, '阻力', 2 / 8, '2 kN', rust) +
      t(180, 142, v === 20 ? '牵引力刚好抵消阻力' : v < 20 ? '合力向前' : '合力向后', dim) +
      values('车速 ' + fmt(v, 'm/s'), '合力 ' + fmt(f, 'kN'))
    )
  })
  scene('P08-2', '功与面积', '从原点累加有符号面积。负功会抵消此前做的正功。', (s, E) => {
    const x = 46 + 39 * s,
      y = 83 - (6 - 2 * s) * 8
    return (
      title('合力 / N', '位移 / m') +
      p(`M46 83V35L${min(x, 163)} ${min(y, 83)}V83Z`, 'none', 0, pale) +
      (s > 3 ? p(`M163 83L${x} ${y}V83Z`, 'none', 0, warm) : '') +
      arrow(42, 83, 331, 83, ink, 1.3) +
      l(46, 28, 46, 151, ink, 1.3) +
      t(34, 39, '6', dim, 12, 'end') +
      t(34, 135, '−6', dim, 12, 'end') +
      t(154, 99, '3', dim, 12) +
      t(280, 75, '6', dim, 12) +
      l(46, 35, 319, 147, teal, 2) +
      dash(x, 83, x, y) +
      o(x, y, 5, rust, white) +
      values('合力功 ' + fmt(E - 12, 'J'), '动能 ' + fmt(E, 'J'))
    )
  })
  scene('P08-3', '能量转换', '取出发点下方 8 m 为零势能面。右边显示每千克物体的能量。', (h, v) => {
    return (
      title('沿固定斜面下滑', '机械能 80 J/kg') +
      l(25, 39, 179, 145, ink, 2.6) +
      dash(25, 145, 179, 145) +
      ball(31 + 18 * h, 33 + (18 * h * 106) / 154, gold, 7) +
      b(210, 45, 45, 92, pale, 'none', 0) +
      b(210, 45 + 11.5 * h, 45, 11.5 * (8 - h), teal, 'none', 0) +
      b(277, 45, 45, 92, warm, 'none', 0) +
      b(277, 45 + 11.5 * (8 - h), 45, 11.5 * h, rust, 'none', 0) +
      t(232, 154, '势能', teal, 13) +
      t(300, 154, '动能', rust, 13) +
      values('势能 ' + fmt(80 - 10 * h, 'J/kg'), '动能 ' + fmt(10 * h, 'J/kg'))
    )
  })
  scene('P08-4', '相对位移', '同一地面参考系下，从板的位移终点指向箱的位移终点。', (s, q) => {
    const end = 145 + 28 * s
    return (
      title('同一起点比较位移', '正方向向右') +
      dash(145, 32, 145, 128) +
      t(132, 46, '0', dim, 12) +
      east(145, 58, 168, teal) +
      east(145, 91, end - 145, rust) +
      t(224, 47, '箱子 6 m', teal, 13) +
      t(219, 84, '木板 ' + fmt(s, 'm'), rust, 13) +
      dash(end, 91, end, 139) +
      dash(313, 62, 313, 140) +
      east(end, 127, 313 - end, ink) +
      values('相对滑动 ' + fmt(6 - s, 'm'), '生热 ' + fmt(q, 'J'))
    )
  })
})()
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    wheel,
    cart,
    spring,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    ellipse,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  scene(
    'P14-1',
    '碰墙',
    '同一时间尺度比较碰前与碰后的速度。向左的速度取负。',
    (s, I, u) => {
      const incoming = u < 0.5,
        vx = incoming ? 6 : -s
      const x = 285 + (u - 0.5) * vx * 82
      return (
        title(incoming ? '碰前' : '碰后', '墙对球的冲量 ' + fmt(I, 'N·s')) +
        b(298, 35, 13, 107, ground, gray, 1) +
        rep(9, (i) => l(299, 45 + i * 11, 310, 34 + i * 11, gray, 1.1)) +
        dash(32, 100, 286, 100) +
        ball(x, 100, gold, 12) +
        east(x, 71, vx * 18, incoming ? teal : rust) +
        values('初动量 3 kg·m/s', '末动量 ' + fmt(-0.5 * s, 'kg·m/s'))
      )
    },
    2200
  )
  scene(
    'P14-2',
    '碰撞回放',
    '两车等质量。分离速率是乙车速度减甲车速度。绿色条表示动能，橙色表示损失。',
    (dv, loss, u) => {
      const tau = (u - 0.5) * 2
      const arrived = tau >= 0
      const v1 = arrived ? 2 - dv / 2 : 4,
        v2 = arrived ? 2 + dv / 2 : 0
      const x1 = 160 + 29 * v1 * tau,
        x2 = 200 + 29 * v2 * tau
      const condition = dv === 0 ? '粘连' : dv === 4 ? '完全弹性' : '部分动能转化'
      const left = 330 * (1 - (arrived ? loss : 0) / 8)
      return (
        title((arrived ? '碰后' : '碰前') + ' · ' + condition, '总动量 4 kg·m/s') +
        floor(14, 102, 332) +
        cart(x1, 102, '甲') +
        cart(x2, 102, '乙', true) +
        east(x1 - 8, 60, 8 * v1) +
        east(x2 - 8, 60, 8 * v2, rust) +
        b(15, 120, left, 9, teal, 'none', 2) +
        b(15 + left, 120, 330 - left, 9, rust, 'none', 2) +
        t(15, 150, '动能 ' + fmt(8 - (arrived ? loss : 0), 'J'), teal, 13, 'start') +
        t(345, 150, '损失 ' + fmt(arrived ? loss : 0, 'J'), rust, 13, 'end') +
        values('甲 ' + fmt(v1, 'm/s'), '乙 ' + fmt(v2, 'm/s'))
      )
    },
    3100
  )
  scene(
    'P14-3',
    '人船位移',
    '岸边标线不动。人和船整体的水平质心位置始终不变。',
    (mass, shift, u) => {
      const boat = shift * 30 * u,
        man = boat + 180 * u
      const cm = 120 + (90 * mass) / (mass + 50)
      const x = 120 + man
      return (
        title('相对船行走 ' + fmt(6 * u, 'm'), '岸上视角') +
        b(10, 111, 340, 41, sky, 'none', 3) +
        rep(9, (i) => l(21 + 39 * i, 138 + (i % 2) * 6, 35 + 39 * i, 138 + (i % 2) * 6, '#acd4e1', 2)) +
        dash(120, 38, 120, 150) +
        dash(300, 38, 300, 150) +
        g(
          boat,
          0,
          p('M103 102H317L297 123H123Z', teal, 1.5, pale) +
            l(120, 102, 120, 110, teal) +
            l(300, 102, 300, 110, teal)
        ) +
        o(x, 58, 8, warm, rust) +
        p('M' + x + ' 67v20m0 -12l12 4m-12 -4l-11 3m11 9l-8 14m8 -14l10 14', rust, 3.3) +
        dash(cm, 33, cm, 143, teal) +
        o(cm, 134, 4, teal, white) +
        t(cm, 41, '质心', teal, 12) +
        values('人对岸 ' + fmt(man / 30, 'm'), '船对岸 ' + fmt(boat / 30, 'm'))
      )
    },
    2700
  )
  scene('P15-1', '弹簧振子', '绿色箭头表示回复力方向。此处位移可正可负，动能和势能都非负。', (x, kinetic) => {
    const at = 182 + 10 * x
    return (
      title('平衡位置为 0', '振幅 10 cm') +
      floor(18, 115, 324) +
      b(16, 52, 9, 68, ground, gray, 1) +
      [82, 182, 282]
        .map((a, i) => dash(a, 44, a, 122) + t(a, 144, ['−10 cm', '0', '+10 cm'][i], dim, 13))
        .join('') +
      spring(25, 94, at - 20) +
      b(at - 20, 75, 40, 39, warm, rust, 4) +
      east(at, 59, -x * 6, teal) +
      values('动能 ' + fmt(kinetic, '%'), '势能 ' + fmt(100 - kinetic, '%'))
    )
  })
  scene(
    'P15-2',
    '节拍对比',
    '两摆同时从小角度位置静止释放。演示的物理时间为 2 s。',
    (L, T, u) => {
      const pendulum = (x, len, period, c) => {
        const q = 0.14 * cos((2 * PI * 2 * u) / period)
        const xx = x + len * 63 * sin(q),
          yy = 38 + len * 63 * cos(q)
        return dash(x, 38, x, 147) + l(x, 38, xx, yy, c, 2) + o(x, 38, 3, ink) + ball(xx, yy, c, 8)
      }
      return (
        title('参考摆 0.25 m', '调节摆 ' + fmt(L, 'm')) +
        floor(30, 31, 300) +
        pendulum(94, 0.25, 1, teal) +
        pendulum(264, L, T, rust) +
        t(179, 83, fmt(2 * u, 's'), dim, 13) +
        values('周期 1 s', '周期 ' + fmt(T, 's'))
      )
    },
    3900
  )
  scene(
    'P16-1',
    '波形传播',
    '橙点固定在同一横坐标，黑色空心标记随同一波峰移动。',
    (sec, y, u) => {
      const time = u * sec
      const curve = (x) => [18 + 324 * x, 90 - 41 * cos((PI * ((324 * x - 30) / 34 - 2 * time)) / 2)]
      return (
        title('沿 x 正方向传播', '横向传播 ' + fmt(time * 2, 'm')) +
        arrow(15, 90, 346, 90, gray, 1.2) +
        dash(48, 32, 48, 148) +
        graph(curve, 240, teal, 2.1) +
        ball(48, 90 - 41 * cos(PI * time), rust, 6) +
        o(48 + 68 * time, 49, 9, 'none', ink, 1.4) +
        values('t = ' + fmt(time, 's'), '质点位移 ' + fmt(3 * cos(PI * time), 'cm'))
      )
    },
    3900
  )
  scene(
    'P16-2',
    '波列平移',
    '灰色是初始波形。绿点追踪同一个波峰，终态波形每隔一整个波长重合。',
    (n, speed, u) => {
      const d = (1 + 4 * n) * u
      const wave = (offset) => (x) => [17 + 326 * x, 92 - 34 * cos((PI * ((326 * x - 7) / 12 - offset)) / 2)]
      return (
        title('λ = 4 m', '已过 ' + fmt(0.5 * u, 's')) +
        l(13, 92, 347, 92, ground, 1.2) +
        graph(wave(0), 320, gray, 1.4, '4 4') +
        graph(wave(d), 320, teal, 2) +
        o(24 + 12 * d, 58, 5.5, teal, white, 1.5) +
        values('平移 ' + fmt(d, 'm'), '波速 ' + fmt(speed, 'm/s'))
      )
    },
    3900
  )
  scene('P16-3', '叠加', '上方两条曲线是同一点的两个分振动。下方曲线是同一时间轴上的合振动。', (d, A) => {
    const r = (x) => 2 * PI * 1.5 * x
    return (
      title('同频分振动', '合振幅 ' + fmt(A) + 'A') +
      l(24, 55, 336, 55, ground, 1.2) +
      l(24, 121, 336, 121, ground, 1.2) +
      graph((x) => [24 + x * 312, 55 - 18 * sin(r(x))], 100, teal) +
      graph((x) => [24 + x * 312, 55 - 18 * sin(r(x) + d * PI)], 100, rust, 2, '4 3') +
      graph((x) => [24 + x * 312, 121 - 16 * (sin(r(x)) + sin(r(x) + d * PI))], 100, blue, 2.4) +
      values('路程差 ' + fmt(d, 'm'), A < 0.001 ? '完全抵消' : A > 1.999 ? '完全加强' : '部分叠加')
    )
  })
  scene('P17-1', '光路', '实线为光路。把 45° 入射角与上方所示临界角比较，箭头不表示光强。', (n, C) => {
    const sine = n * sin(PI / 4),
      angle = Math.asin(min(sine, 1))
    return (
      b(15, 90, 330, 65, sky, 'none', 0) +
      l(15, 90, 345, 90, blue) +
      title('空气 n ≈ 1', '临界角 ' + fmt(C, '°')) +
      dash(180, 22, 180, 155) +
      t(29, 134, '介质 n = ' + fmt(n), blue, 13, 'start') +
      arrow(125, 145, 180, 90, teal, 2.3) +
      arrow(180, 90, 235, 145, rust, 2.3) +
      p('M180 114A24 24 0 0 1 163 107', teal, 1.3) +
      (sine <= 1 ? arrow(180, 90, 180 + 83 * sin(angle), 90 - 83 * cos(angle), teal, 2.4) : '') +
      t(192, 38, '法线', gray, 12, 'start') +
      values('入射角 45°', sine > 1 ? '全反射' : '折射角 ' + fmt((angle * 180) / PI, '°'))
    )
  })
  scene('P17-2', '条纹', '明纹之间的间距随屏距增大。括弧跨过五条亮纹，恰好覆盖四个间隔。', (L, step) => {
    const gap = step * 11
    const n = Math.ceil(152 / gap)
    return (
      title('屏上条纹 · 局部', '600 nm 单色光示意') +
      b(15, 40, 330, 67, '#322822', 'none', 4) +
      rep(2 * n + 1, (i) => {
        const x = 180 + gap * (i - n)
        if (abs(x - 180) + gap * 0.25 > 162) return ''
        return (
          b(x - gap * 0.23, 41, gap * 0.46, 65, '#995432', 'none', 0) +
          b(x - gap * 0.12, 41, gap * 0.24, 65, '#ffa247', 'none', 0)
        )
      }) +
      l(180 - 2 * gap, 123, 180 + 2 * gap, 123, ink) +
      rep(5, (i) => l(180 + (i - 2) * gap, 110, 180 + (i - 2) * gap, 128, ink, 1.3)) +
      t(180, 147, fmt(4 * step, 'mm'), ink, 14) +
      values('屏距 ' + fmt(L, 'm'), '条纹间距 ' + fmt(step, 'mm'))
    )
  })
})()
;
// scenes-fields.js
'use strict'
;(() => {
  const {
    scene,
    fmt,
    rad,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    particle,
    lab,
    ellipse,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  const metal = (x, y, charge) =>
    o(
      x,
      y,
      27,
      charge < 0 ? sky : charge === 0 ? '#f1f4f1' : warm,
      charge < 0 ? blue : charge === 0 ? gray : rust
    ) + t(x, y + 5, (charge > 0 ? '+' : '') + fmt(charge), ink, 15)
  scene('P09-1', '接触分电', '先相加再平分。符号随电荷量变化，灰球为电中性。', (q, z) => {
    return (
      title('接触前 / nC', '分开后 / nC') +
      metal(50, 87, 6) +
      metal(121, 87, q) +
      arrow(166, 87, 194, 87, dim) +
      metal(235, 87, z) +
      metal(306, 87, z) +
      [50, 121, 235, 306].map((x, i) => t(x, 138, i % 2 ? '乙' : '甲', dim, 13)).join('') +
      values('电荷总量 ' + fmt(q + 6, 'nC'), '每球 ' + fmt(z, 'nC'))
    )
  })
  scene('P09-2', '距离与力', '以同号电荷为例，箭头只表示方向。下方标出距离和力与初值的比。', (r, F) => {
    const a = 180 - 2 * r,
      z = 180 + 2 * r
    return (
      title('排斥 · 等大反向', '两点电荷相距 ' + fmt(r, 'cm')) +
      particle(a, 80, '+', 12) +
      particle(z, 80, '+', 12) +
      east(a - 17, 80, -32, rust) +
      east(z + 17, 80, 32, rust) +
      l(a, 122, z, 122, teal) +
      l(a, 117, a, 127, teal) +
      l(z, 117, z, 127, teal) +
      t(180, 145, fmt(r, 'cm'), ink, 13) +
      values('r/r₀ = ' + fmt(r / 20), 'F/F₀ = ' + fmt(F / 9))
    )
  })
  scene(
    'P09-3',
    '场强合成',
    '观察点上方是左电荷的场，下方是右电荷的场。两分量各按数值标出，箭头只示方向。',
    (x, E) => {
      const xx = 48 + 44 * x
      return (
        title('两个正电荷', E === 0 ? '合场为零' : E > 0 ? '合场向右' : '合场向左') +
        dash(48, 89, 312, 89) +
        particle(48, 89, '+') +
        particle(312, 89, '+') +
        t(48, 120, '1 nC', rust, 13) +
        t(312, 120, '4 nC', rust, 13) +
        o(xx, 89, 5, ink) +
        dash(xx, 49, xx, 129) +
        east(xx, 57, 35, teal) +
        east(xx, 123, -35, blue) +
        t(xx, 146, 'P', ink, 13) +
        values('向右 ' + fmt(9 / x ** 2, 'N/C'), '向左 ' + fmt(36 / (6 - x) ** 2, 'N/C'))
      )
    }
  )
  scene('P10-1', '电势能', '取电势为零处的电势能为零。一个电子的电势能以 eV 计，数值与电势相反。', (v, w) => {
    const y = 92 - 5.3 * v,
      h = 92 + 5.3 * v
    return (
      title('电势 / V', '电势能 / eV') +
      dash(15, 92, 170, 92) +
      dash(190, 92, 345, 92) +
      l(34, 76.1, 81, 76.1, teal, 3) +
      l(108, y, 155, y, teal, 3) +
      l(206, 107.9, 253, 107.9, rust, 3) +
      l(280, h, 327, h, rust, 3) +
      t(57, 67, 'A', teal, 13) +
      t(132, y > 85 ? y + 19 : y - 9, 'B', teal, 13) +
      t(230, 127, 'A', rust, 13) +
      t(303, h > 80 ? h + 19 : h - 9, 'B', rust, 13) +
      values('UAB = ' + fmt(3 - v, 'V'), 'ΔEₚ = ' + fmt(-w, 'eV'))
    )
  })
  scene('P10-2', '平行板', '相同面积内的箭头疏密示意电场强弱。电源保持接通，板间电压不变。', (d, E) => {
    const top = 89 - 8 * d,
      bottom = 89 + 8 * d,
      count = Math.round(E * 2)
    return (
      title('连接理想电源', '12 V') +
      p('M63 ' + top + 'H36V79M36 98V' + bottom + 'H63', gray, 1.8) +
      l(23, 79, 49, 79, ink, 2.6) +
      l(29, 98, 43, 98, ink, 2.6) +
      t(16, 77, '+', rust, 13) +
      t(16, 103, '−', blue, 13) +
      b(63, top - 5, 221, 5, warm, rust, 1) +
      b(63, bottom, 221, 5, sky, blue, 1) +
      rep(count, (i) => north(68 + (211 * (i + 0.5)) / count, top + 2, top - bottom + 5, teal)) +
      l(306, top, 306, bottom, ink, 1.4) +
      l(300, top, 312, top, ink) +
      l(300, bottom, 312, bottom, ink) +
      t(328, 94, 'd', dim, 14) +
      values('板距 ' + fmt(d, 'mm'), '场强 ' + fmt(E, 'kV/m'))
    )
  })
  scene(
    'P10-3',
    '偏转轨迹',
    '以正电荷为例，沿电场方向弯曲。灰色虚线是加速电压为 50 V 时的参考轨迹。',
    (voltage, y, u) => {
      const curve = (shift) => (q) => [94 + 149 * q, 78 + shift * 3.725 * q * q]
      const [x, yy] = curve(y)(u)
      return (
        title('正电荷向右入射', '偏转区长 4 cm') +
        b(94, 33, 149, 5, warm, rust, 2) +
        b(94, 147, 149, 5, sky, blue, 2) +
        t(81, 39, '+', rust, 15) +
        t(81, 153, '−', blue, 15) +
        rep(4, (i) => north(112 + 37 * i, 44, -96, ground)) +
        dash(94, 78, 243, 78) +
        east(36, 78, 52, teal) +
        graph(curve(8), 45, gray, 1.4, '4 4') +
        graph(curve(y), 45, teal, 2.1) +
        ball(x, yy, gold, 6) +
        p('M255 78h9m-4 0v' + 3.725 * y + 'm-5 0h9', rust, 1.5) +
        t(297, 85 + y * 1.8625, 'y', rust) +
        values('电压 ' + fmt(voltage, 'V'), '偏移 ' + fmt(y, 'mm'))
      )
    },
    2400
  )
  scene('P11-1', '拉伸导线', '线长变成原来的 n 倍，直径变成原来的 1/√n，横截面积变成原来的 1/n。', (n, R) => {
    const wire = (y, len, r, c, f) =>
      b(36, y - r, len, 2 * r, f, c, 0) + ellipse(36, y, 6, r, f, c) + ellipse(36 + len, y, 6, r, f, c)
    return (
      title('金属丝体积不变', '电阻率不变') +
      wire(59, 92, 17, teal, pale) +
      wire(119, 92 * n, 17 / sqrt(n), rust, warm) +
      t(152, 64, '原长 L₀', teal, 13, 'start') +
      values('长度比 ' + fmt(n), '横截面积比 ' + fmt(1 / n))
    )
  })
  const meter = (x, y, k) => o(x, y, 15, white, ink, 1.7) + t(x, y + 5, k, ink)
  const resistor = (x, y, text, c = teal) =>
    b(x - 28, y - 11, 56, 22, c === teal ? pale : warm, c, 1) + t(x, y + 5, text, c, 13)
  scene('P11-2', '分流', '上支路是表头。满偏时两支路电压都为 0.1 V。', (i, r) => {
    return (
      title('表头满偏 1 mA', '总电流 ' + fmt(i, 'mA')) +
      p('M14 90H83V53H277V128H83V90M277 90H345') +
      o(83, 90, 3) +
      o(277, 90, 3) +
      meter(180, 53, 'G') +
      resistor(180, 128, 'R', rust) +
      east(26, 90, 32, ink) +
      east(95, 53, 44) +
      east(95, 128, 44, rust) +
      t(180, 90, '两端电压相等', dim, 13) +
      values('分流 ' + fmt(i - 1, 'mA'), 'R = ' + fmt(r, 'Ω'))
    )
  })
  scene('P11-3', '电表外接', '安培表在分支节点以外，读数包含电压表分流。量程和电源没有画出。', (r, R) => {
    return (
      title('外接法', 'Rx = 100 Ω') +
      p('M15 72H345M107 72V132H279V72') +
      meter(58, 72, 'A') +
      resistor(190, 72, 'Rx') +
      meter(190, 132, 'V') +
      o(107, 72, 3) +
      o(279, 72, 3) +
      east(118, 72, 31) +
      east(118, 132, 31, rust) +
      t(188, 47, '待测支路', teal, 13) +
      values('U/I = ' + fmt(R, 'Ω'), '低估 ' + fmt(100 - R, '%'))
    )
  })
  scene('P12-1', '能量分配', '输入功率等于机械功率与铜损之和。线圈电流越大，发热增长越快。', (i, P) => {
    return (
      title('输入与输出', '各条使用同一标尺') +
      row(54, '输入', i / 6, fmt(12 * i, 'W'), blue) +
      row(94, '机械输出', P / 72, fmt(P, 'W')) +
      row(134, '铜损', (i * i) / 36, fmt(2 * i * i, 'W'), rust) +
      values('工作电流 ' + fmt(i, 'A'), '效率 ' + fmt((100 * P) / (12 * i), '%'))
    )
  })
  scene(
    'P12-2',
    '内外电阻',
    '电流相同时，两个串联电阻分得的电压与电阻成正比。外电阻为零只作理论比较。',
    (r, P) => {
      const current = 6 / (2 + r)
      return (
        title('电动势 6 V', '内阻 2 Ω') +
        row(55, '内电压', current / 3, fmt(2 * current, 'V'), rust) +
        row(92, '外电压', (r * current) / 6, fmt(r * current, 'V')) +
        row(131, '输出功率', P / 4.5, fmt(P, 'W'), blue) +
        values('电流 ' + fmt(current, 'A'), '输出效率 ' + fmt((100 * r) / (r + 2), '%'))
      )
    }
  )
  scene('P12-3', '电压分配', '端电压与内阻两端电压的和始终等于电动势。', (i, v) => {
    return (
      title('电动势 = 端电压 + 内电压', 'E = 3 V') +
      b(30, 61, 100 * v, 39, teal, 'none', 3) +
      b(30 + 100 * v, 61, 100 * i, 39, rust, 'none', 3) +
      rep(
        7,
        (j) => l(30 + 50 * j, 105, 30 + 50 * j, 113, ink, 1.4) + t(30 + 50 * j, 134, fmt(j / 2), dim, 13)
      ) +
      values('端电压 ' + fmt(v, 'V'), '内电压 ' + fmt(i, 'V'))
    )
  })
  scene(
    'P13-1',
    '线圈转动',
    '绿线是线圈的侧视投影，橙箭头是选定的正法线方向，蓝箭头是磁场。',
    (angle, phi) => {
      const a = rad(angle)
      return (
        title('侧视图', '法线转角 ' + fmt(angle, '°')) +
        rep(3, (i) => east(53, 49 + 42 * i, 253, sky)) +
        east(50, 91, 265, blue) +
        t(325, 96, 'B', blue) +
        l(180 - 55 * sin(a), 91 + 55 * cos(a), 180 + 55 * sin(a), 91 - 55 * cos(a), teal, 4.4) +
        segment(180, 91, 180 + 59 * cos(a), 91 + 59 * sin(a), rust, 2.6) +
        ball(180, 91, gold, 4) +
        values(
          '磁通量 ' + fmt(phi, 'mWb'),
          abs(phi) < 1e-6 ? '磁场平行线圈面' : phi > 0 ? '正向穿过' : '反向穿过'
        )
      )
    }
  )
  scene('P13-2', '波长', '同一水平距离内，波长越短，波峰越密。竖直高度不代表单个光子能量。', (lambda, E) => {
    const waves = (y, w, c) => graph((x) => [24 + 312 * x, y - 18 * sin((2 * PI * x * 1600) / w)], 250, c, 2)
    return (
      title('参考光 620 nm', '观察光 ' + fmt(lambda, 'nm')) +
      dash(24, 62, 336, 62) +
      waves(62, 620, teal) +
      dash(24, 122, 336, 122) +
      waves(122, lambda, rust) +
      values('单个光子 ' + fmt(E, 'eV'), '光子数率比 ' + fmt(lambda / 620))
    )
  })
})()
;(() => {
  const {
    scene,
    fmt,
    rad,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    particle,
    lab,
    ellipse,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  function crosses(x, y, n, m, dx, dy) {
    return rep(n * m, (i) =>
      p(
        'M' + (x + dx * (i % n) - 3) + ' ' + (y + dy * Math.floor(i / n) - 3) + 'l6 6m0 -6l-6 6',
        '#abc6c2',
        1.35
      )
    )
  }
  scene('P18-1', '有效长度', '绿色为电流方向。橙色标出导线垂直于磁场的长度分量。', (angle, f) => {
    const q = rad(angle),
      x = 180 - 57 * cos(q),
      y = 94 + 57 * sin(q)
    return (
      title('B 水平向右', '电流夹角 ' + fmt(angle, '°')) +
      rep(3, (i) => east(45, 52 + 42 * i, 262, sky)) +
      segment(x, y, 360 - x, 188 - y, teal, 3.3) +
      dash(x, y, 68, y) +
      dash(360 - x, 188 - y, 68, 188 - y) +
      l(68, y, 68, 188 - y, rust, 2.5) +
      t(29, 98, 'L⊥', rust) +
      values('L⊥ = ' + fmt(f * 0.5, 'm'), '安培力 ' + fmt(f, 'N'))
    )
  })
  scene(
    'P18-2',
    '轨迹',
    '以正粒子、磁场垂直纸面向里为例。每次演示用同样的时间转过半圈。',
    (v, d, u) => {
      const r = 28.5 * d,
        x0 = 130,
        y = 93
      const curve = (s) => [x0 + r * sin(PI * s), y + r * cos(PI * s)]
      const [x, yy] = curve(u)
      return (
        title('沿右方进入', '× 磁场向里') +
        b(x0, 30, 208, 126, '#f1f8f5', 'none', 1) +
        crosses(153, 46, 6, 4, 34, 31) +
        l(x0, 30, x0, 156, blue, 1.8) +
        east(x0 - 49, y + r, 47, teal) +
        east(x0 - 2, y - r, -47, rust) +
        graph(curve, 90, teal, 2) +
        l(x0, y, x, yy, rust, 1.35) +
        ball(x, yy, gold, 5) +
        values('半径 ' + fmt(d / 2, 'm'), '过界间距 ' + fmt(d, 'm'))
      )
    },
    2500
  )
  scene(
    'P18-3',
    '两段磁场',
    '以正离子为例。选速区的电场力与磁场力平衡，分析区只受磁场力。',
    (B, r, u) => {
      const radius = r * 2.1,
        theta = PI * u
      return (
        title('Ⅰ　匀速直线', 'Ⅱ　匀速圆周') +
        b(15, 34, 155, 5, warm, rust, 2) +
        b(15, 149, 155, 5, sky, blue, 2) +
        crosses(26, 59, 5, 3, 31, 32) +
        east(25, 121, 146) +
        north(80, 120, 24, teal) +
        north(80, 120, -24, rust) +
        o(80, 120, 4, gold) +
        b(187, 30, 156, 123, '#f2f8f6', 'none', 1) +
        crosses(206, 44, 4, 4, 38, 32) +
        l(187, 30, 187, 153, gray, 1.6) +
        graph((q) => [187 + radius * sin(q * PI), 121 - radius + radius * cos(q * PI)], 90, teal, 2.3) +
        ball(187 + radius * sin(theta), 121 - radius + radius * cos(theta), gold, 5) +
        values('选出 ' + fmt(4 / B, 'km/s'), '半径 ' + fmt(r, 'cm'))
      )
    },
    2300
  )
  scene('P19-1', '电量与面积', '矩形面积为通过的电荷量。同一张图中虚线一直表示原来的条件。', (sec, I) => {
    const width = 278 * sec,
      h = 51 * I
    return (
      title('感应电流 / A', '时间 / s') +
      p('M41 142h' + width + 'v-' + h + 'H41Z', teal, 1.8, pale) +
      p('M41 91H96.6V142', rust, 1.7, 'none', '4 4') +
      arrow(41, 142, 338, 142, gray, 1.1) +
      arrow(41, 142, 41, 31, gray, 1.1) +
      t(30, 43, '2', dim, 12) +
      t(30, 95, '1', dim, 12) +
      t(95, 157, '0.2', dim, 12) +
      t(319, 157, '1', dim, 12) +
      values('电流 ' + fmt(I, 'A'), '通过电量 0.2 C')
    )
  })
  scene(
    'P19-2',
    '导轨与棒',
    '磁场向里，棒向右运动。棒中电流向上，安培力向左，两水平力用同一标尺。',
    (v, F) => {
      return (
        title('垂直纸面向里', '速度 ' + fmt(v, 'm/s')) +
        crosses(62, 59, 9, 4, 32, 22) +
        p('M335 42H25V142H335', ink, 2.5) +
        b(16, 66, 18, 50, white, ink, 0) +
        t(25, 97, 'R', ink, 12) +
        b(172, 35, 12, 113, pale, teal, 1) +
        east(184, 91, 78, teal) +
        east(172, 91, -39 * (2 - F), rust) +
        (v > 0 ? north(178, 121, 49, blue) : '') +
        t(290, 96, '牵引力', teal, 13) +
        values('安培力 ' + fmt(2 - F, 'N'), F === 0 ? '合力为零' : F > 0 ? '合力向右' : '合力向左')
      )
    }
  )
  scene('P19-3', '电流斜率', '橙线是原条件。相同的电流降幅在更短时间内完成，图线更陡。', (ms, V) => {
    return (
      title('线圈电流 / A', '时间 / ms') +
      arrow(40, 137, 335, 137, gray, 1.3) +
      arrow(40, 137, 40, 30, gray, 1.3) +
      t(25, 49, '4', dim, 12) +
      rep(5, (i) => t(40 + i * 70, 155, i * 10, dim, 12)) +
      l(40, 45, 180, 137, rust, 1.7, '4 3') +
      l(40, 45, 40 + 7 * ms, 137, teal, 2.5) +
      o(40 + 7 * ms, 137, 4, teal, white) +
      values('|ΔI/Δt| ' + fmt(4000 / ms, 'A/s'), '电动势 ' + fmt(V, 'V'))
    )
  })
  scene('P20-1', '等效发热', '画的是电流的平方。绿色区域面积与橙色虚线下的矩形面积相等。', (pct, I) => {
    const x = 44 + 2.72 * pct,
      y = 139 - 0.95 * pct
    return (
      title('电流平方 / A²', '一个周期') +
      b(44, 44, x - 44, 95, pale, teal, 0) +
      arrow(44, 139, 332, 139, gray, 1.4) +
      arrow(44, 139, 44, 30, gray, 1.4) +
      l(44, y, 316, y, rust, 2, '4 3') +
      t(32, 48, '16', dim, 12, 'end') +
      t(44, 155, '0', dim, 12) +
      t(316, 155, 'T', dim, 12) +
      values('通电 ' + fmt(pct, '%'), '均方值 ' + fmt(I ** 2, 'A²'))
    )
  })
  scene(
    'P20-2',
    '输电损耗',
    '在送端功率固定时观察电流和导线压降。横条按各自标出的量程绘制。',
    (voltage, power) => {
      const i = 100 / voltage
      return (
        title('输电线总电阻 4 Ω', '送端 100 kW') +
        row(54, '电流 / 50 A', i / 50, fmt(i, 'A'), blue, 113) +
        row(92, '压降 / 200 V', i / 50, fmt(4 * i, 'V'), teal, 113) +
        row(130, '线损 / 10 kW', power / 10, fmt(power, 'kW'), rust, 113) +
        values('线损占比 ' + fmt(power, '%'), '收到 ' + fmt(100 - power, 'kW'))
      )
    }
  )
  scene('P21-1', '电荷与场能', '极板符号随电压反向。磁场能与电场能相互转化，总和不变。', (sec, elec) => {
    const c = cos((PI * sec) / 4),
      sgn = c > 0 ? ['+', '−'] : ['−', '+']
    return (
      title('LC 回路', 't = ' + fmt(sec, 'μs')) +
      p('M68 80V44H156V60M68 106V148H156V134', gray, 1.9) +
      l(40, 80, 96, 80, ink, 3) +
      l(40, 106, 96, 106, ink, 3) +
      p('M156 60' + rep(5, () => 'a7.4 7.4 0 0 1 0 14.8'), teal, 2.2) +
      (abs(c) > 1e-9
        ? rep(
            3,
            (i) =>
              t(48 + 20 * i, 72, sgn[0], c > 0 ? rust : blue, 14) +
              t(48 + 20 * i, 127, sgn[1], c > 0 ? blue : rust, 14)
          )
        : '') +
      t(269, 65, abs(c) < 1e-9 ? '极板不带电' : c > 0 ? '上正下负' : '上负下正', dim, 13) +
      b(205, 83, 128, 17, pale, 'none', 4) +
      b(205, 83, 1.28 * elec, 17, teal, 'none', 3) +
      b(205 + 1.28 * elec, 83, 1.28 * (100 - elec), 17, rust, 'none', 3) +
      t(269, 126, '能量总量不变', dim, 13) +
      values('电场能 ' + fmt(elec, '%'), '磁场能 ' + fmt(100 - elec, '%'))
    )
  })
  scene(
    'P21-2',
    '雷达回波',
    '这里只演示波的往返，计时器需另计 2 μs 的固定延迟。',
    (sec, d, u) => {
      const target = 39 + d * 0.091
      const x = 39 + 2 * min(u, 1 - u) * (target - 39),
        y = u < 0.5 ? 72 : 116
      return (
        title('回波往返', '扣除延迟 ' + fmt(sec - 2, 'μs')) +
        b(22, 52, 17, 85, sky, blue) +
        b(target, 52, 16, 85, warm, rust) +
        east(39, 72, target - 39, teal) +
        east(target, 116, 39 - target, rust) +
        ball(x, y, gold, 6) +
        values('传播路程 ' + fmt(d * 2, 'm'), '目标距离 ' + fmt(d, 'm'))
      )
    },
    3000
  )
  scene('P22-1', '零点校正', '深绿色是与压力成正比的净输出，橙色是零点偏置。', (x, U) => {
    return (
      title('空载仍有输出', '灵敏度 0.05 V/N') +
      b(34, 58, 288, 33, ground, 'none', 3) +
      b(34, 58, 48, 33, rust, 'none', 3) +
      b(82, 58, x * 6, 33, teal, 'none', 3) +
      rep(
        7,
        (i) => l(34 + 48 * i, 97, 34 + 48 * i, 105, ink, 1.3) + t(34 + 48 * i, 126, fmt(0.4 * i), dim, 12)
      ) +
      t(180, 148, '输出电压 / V', dim, 12) +
      values('净信号 ' + fmt(U - 0.4, 'V'), '零点 0.4 V')
    )
  })
  scene('P22-2', '光敏开关', '电压表接在 3 kΩ 电阻两端。超过或达到阈值时开关闭合。', (r, v) => {
    return (
      title('光敏电阻串联分压', '触发电压 4 V') +
      p('M36 39V60M36 92V104M36 136V148M36 98H164V148H36', ink, 1.8) +
      b(27, 60, 18, 32, warm, rust, 0) +
      b(27, 104, 18, 32, pale, teal, 0) +
      arrow(73, 43, 52, 57, rust, 1.5) +
      arrow(81, 50, 60, 64, rust, 1.5) +
      t(71, 81, fmt(r, 'kΩ'), rust, 13, 'start') +
      t(78, 126, '3 kΩ', teal, 13) +
      o(164, 122, 15, white, ink) +
      t(164, 127, 'V') +
      o(265, 78, 23, v >= 4 ? '#ffdfa1' : '#edf1f0', v >= 4 ? rust : gray, 2) +
      p('M253 66l24 24m-24 0l24 -24', v >= 4 ? rust : gray, 1.8) +
      t(265, 134, v >= 4 ? '开关闭合' : '开关断开', v >= 4 ? rust : dim, 14) +
      values('读数 ' + fmt(v, 'V'), '阈值 4 V')
    )
  })
})()
;
// scenes-thermal.js
'use strict'
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    wheel,
    cart,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    ellipse,
    cup,
    lab,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  scene(
    'P23-2',
    '油膜测量',
    '左边是同一块油膜的面积估计，右边示意由它反推的厚度。两个方向的比例尺不同。',
    (area, d) => {
      const radius = 52 * sqrt(area / 600)
      return (
        title('俯视 · 估算面积', '侧视 · 推算厚度') +
        b(16, 32, 148, 120, sky, 'none', 3) +
        o(90, 92, radius, warm, rust) +
        rep(11, (i) => l(20 + 14 * i, 32, 20 + 14 * i, 152, '#50757d3a', 1)) +
        rep(9, (i) => l(16, 36 + 14 * i, 164, 36 + 14 * i, '#50757d3a', 1)) +
        b(193, 118, 150, 34, sky, 'none', 2) +
        b(193, 118 - d * 35, 150, d * 35, warm, rust, 1) +
        t(267, 141, '水面', blue, 12) +
        values('面积 ' + fmt(area, 'cm²'), '厚度 ' + fmt(d, 'nm'))
      )
    }
  )
  scene(
    'P24-1',
    '定容气体',
    '同一容器、相同粒子数。箭头长度按方均根速率的相对大小示意，并非所有分子等速。',
    (temp, pressure) => {
      const ratio = sqrt(pressure / 100)
      return (
        title('体积不变', '温度 ' + fmt(temp + 273, 'K')) +
        b(27, 42, 174, 103, sky, blue, 5) +
        rep(12, (i) => {
          const angle = i * 1.934
          const x = 50 + (i % 4) * 42,
            y = 61 + Math.floor(i / 4) * 32
          return (
            segment(x, y, x + 13 * ratio * cos(angle), y + 13 * ratio * sin(angle), teal, 1.4) +
            o(x, y, 4, teal, white)
          )
        }) +
        o(276, 88, 42, bg, ink) +
        rep(9, (i) => {
          const q = rad(150 + 30 * i)
          return l(276 + 32 * cos(q), 88 + 32 * sin(q), 276 + 37 * cos(q), 88 + 37 * sin(q), gray, 1.5)
        }) +
        segment(
          276,
          88,
          276 + 30 * cos(rad(150 + 1.2 * pressure)),
          88 + 30 * sin(rad(150 + 1.2 * pressure)),
          rust,
          2.7
        ) +
        o(276, 88, 3, rust) +
        t(276, 113, 'p', dim) +
        values('温度 ' + fmt(temp + 273, 'K'), '压强 ' + fmt(pressure, 'kPa'))
      )
    }
  )
  scene(
    'P24-2',
    '限位活塞',
    '活塞先上升，碰到挡板后体积固定。此时继续升温，压强才会上升。',
    (T, pressure) => {
      const v = min(1.5, T / 300)
      const y = 148 - 60 * v
      return (
        title('挡板在 1.5 L 处', T < 450 ? '等压膨胀' : T === 450 ? '刚好触挡板' : '等容升压') +
        b(49, y, 132, 148 - y, pale, 'none', 0) +
        p('M48 33V149H182V33', ink, 2.5) +
        b(49, y - 9, 132, 9, warm, rust, 1) +
        l(115, y - 9, 115, 32, rust, 5) +
        b(48, 42, 17, 7, ink, 'none', 0) +
        b(165, 42, 17, 7, ink, 'none', 0) +
        dash(48, 88, 182, 88) +
        rep(12, (i) =>
          o(64 + (i % 4) * 34, y + (146 - y) * (0.22 + 0.29 * Math.floor(i / 4)), 3.7, teal, 'none')
        ) +
        t(267, 69, '临界温度', dim, 13) +
        t(267, 94, '450 K', ink, 17) +
        t(267, 129, T <= 450 ? 'p 不变' : 'p/T 不变', teal, 14) +
        values('体积 ' + fmt(v, 'L'), '压强 ' + fmt(pressure, 'kPa'))
      )
    }
  )
  scene('P24-3', '双面薄膜', '肥皂膜有前、后两个表面，每个表面都沿整条活动边施加拉力。', (cm, F) => {
    const width = cm * 8,
      left = 180 - width / 2
    return (
      title('固定边框', '两面拉力同向') +
      b(left, 45, width, 83, sky, 'none', 0) +
      p(`M${left} 148V43h${width}V148`, ink, 3) +
      b(left - 9, 124, width + 18, 8, warm, rust, 1) +
      (cm > 0
        ? north(180 - width * 0.2, 119, cm * 2, teal) + north(180 + width * 0.2, 119, cm * 2, blue)
        : '') +
      t(180, 153, '活动边 ' + fmt(cm, 'cm'), rust, 13) +
      values('单面 ' + fmt(F / 2, 'mN'), '总拉力 ' + fmt(F, 'mN'))
    )
  })
  scene('P25-1', '能量收支', '箭头指向气体就增加内能，指向外界就减少内能。', (w, dU) => {
    return (
      title('取气体为系统', w > 0 ? '膨胀做功' : w < 0 ? '外界压缩气体' : '无功交换') +
      b(121, 48, 118, 94, pale, teal, 10) +
      t(180, 87, '气体') +
      t(180, 112, 'ΔU = ' + fmt(dU, 'J'), teal, 14) +
      east(29, 95, 81, rust) +
      t(66, 75, '吸热 60 J', rust, 13) +
      (w ? east(w > 0 ? 248 : 332, 95, w > 0 ? 84 : -84, blue) : '') +
      t(292, 75, '功 ' + fmt(abs(w), 'J'), blue, 13) +
      values('Q = 60 J', 'W外 = ' + fmt(-w, 'J'))
    )
  })
  scene('P25-2', '热机一周', '热机回到初态，吸热的一部分转化为净输出功，其余排给冷源。', (heat, eff) => {
    return (
      title('热源供热 1000 J', '内能改变量为 0') +
      b(20, 64, 114, 34, warm, 'none', 0) +
      o(155, 81, 34, pale, teal, 1.8) +
      t(155, 86, '热机', teal) +
      p('M189 81H214V53H326', teal, (34 * eff) / 100) +
      p('M189 81H214V121H326', rust, 34 * (1 - eff / 100)) +
      t(270, 87, '输出功', teal, 13) +
      t(270, 153, '向冷源放热', rust, 13) +
      values('输出 ' + fmt(1000 - heat, 'J'), '放热 ' + fmt(heat, 'J'))
    )
  })
  scene(
    'P26-1',
    '能级跃迁',
    '纵轴表示能量，能级越高，相邻两层的间隔越小。只画 n = 2 到 10。',
    (n, E, u) => {
      const y = (k) => 31 + (13.6 / k ** 2) * 34
      const start = y(n),
        end = y(2)
      return (
        title('氢原子能级', 'n = ' + n + ' → 2') +
        rep(9, (i) =>
          l(
            36,
            y(i + 2),
            171,
            y(i + 2),
            [2, n].includes(i + 2) ? teal : '#b4c6c1',
            [2, n].includes(i + 2) ? 2 : 1
          )
        ) +
        t(28, y(2) + 5, '2', dim, 12, 'end') +
        t(28, y(3) + 5, '3', dim, 12, 'end') +
        t(28, y(4) + 5, '4', dim, 12, 'end') +
        north(117, start, start - end, rust) +
        o(117, u < 0.5 ? start : end, 5.5, blue, white) +
        graph((q) => [192 + 142 * q, 93 + 10 * sin(2 * PI * (q * E - 2 * u))], 100, rust, 1.9) +
        t(265, 67, '发射光子', rust, 13) +
        t(265, 132, fmt(1240 / E, 'nm'), dim, 13) +
        values('初态 ' + fmt(-13.6 / n ** 2, 'eV'), '末态 −3.4 eV')
      )
    },
    1500
  )
  scene(
    'P26-2',
    '能量去向',
    '单个光子能量先用于克服逸出功。剩下部分是光电子可能获得的最大初动能。',
    (E, U) => {
      return (
        title('入射光子', '逸出功固定 2 eV') +
        row(52, '光子能量', E / 6, fmt(E, 'eV'), blue) +
        b(21, 84, 318, 29, bg, 'none', 3) +
        b(21, 84, 106, 29, rust, 'none', 3) +
        b(127, 84, 53 * U, 29, teal, 'none', 3) +
        t(75, 142, '逸出功', rust, 13) +
        t(227, 142, '最大初动能', teal, 13) +
        values('最大动能 ' + fmt(U, 'eV'), '遏止电压 ' + fmt(U, 'V'))
      )
    }
  )
  scene(
    'P26-3',
    '物质波',
    '用相同的水平标尺比较波长。波形表示相位变化，并非电子飞行的路径。',
    (volt, ratio) => {
      return (
        title('参考 100 V', '当前 ' + fmt(volt, 'V')) +
        dash(22, 60, 338, 60) +
        dash(22, 124, 338, 124) +
        graph((x) => [22 + x * 316, 60 - 19 * sin(8 * PI * x)], 160, teal) +
        graph((x) => [22 + x * 316, 124 - 19 * sin((8 * PI * x) / ratio)], 250, rust) +
        values('动量比 ' + fmt(1 / ratio), '波长比 ' + fmt(ratio))
      )
    }
  )
  scene(
    'P27-1',
    '母核剩余',
    '每条竖线代表一次减半后留下的份额。色带显示剩余比例，适用于大量原子核。',
    (h, remain) => {
      return (
        title('初始母核总数为 100%', '半衰期 6 h') +
        b(22, 71, 316, 33, warm, 'none', 1) +
        b(22, 71, 3.16 * remain, 33, teal, 'none', 1) +
        rep(5, (i) => {
          const x = 22 + 316 / 2 ** i
          return l(x, 66, x, 109, ink, 1.1) + t(x, 56 - 18 * (i % 2), i * 6 + ' h', dim, 12)
        }) +
        t(180, 137, '每隔 6 h，绿色区域减半', dim, 13) +
        values('剩余 ' + fmt(remain, '%'), '已衰变 ' + fmt(100 - remain, '%'))
      )
    }
  )
  scene('P27-2', '结合能', '核子总数没有改变。总结合能越大，相应的总静质量就越小。', (e, q) => {
    return (
      title('总核子数 20', '结合能比较') +
      row(56, '反应前', 140 / 180, '140 MeV') +
      row(95, '反应后', (q + 140) / 180, fmt(q + 140, 'MeV'), rust) +
      t(180, 141, q > 0 ? '反应放能，静质量减少' : q < 0 ? '反应吸能，静质量增加' : '静质量总和不变', dim) +
      values('反应后 ' + fmt(q + 140, 'MeV'), 'Q = ' + fmt(q, 'MeV'))
    )
  })
  scene('P28-1', '电能去向', '每一步只把上一步实际获得的能量传给下一环节。', (eff, e) => {
    return (
      title('能量逐级传递', '储能往返效率 80%') +
      row(53, '日照输入', 1, '40 kW·h', blue, 88) +
      row(93, '光伏发电', eff / 100, fmt(e / 0.8, 'kW·h'), teal, 88) +
      row(133, '储能输出', e / 40, fmt(e, 'kW·h'), rust, 88) +
      values('光电效率 ' + fmt(eff, '%'), '总效率 ' + fmt(e * 2.5, '%'))
    )
  })
  scene(
    'P29-1',
    '断点定位',
    '去程、回程分开画，实际在同一条光纤里。图示为传播路程，不画内部光路细节。',
    (us, d, u) => {
      const len = 27 * d
      return (
        title('同一端收发', '光速约为真空中 2/3') +
        b(22, 56, 316, 62, sky, 'none', 3) +
        b(27, 63, len, 48, pale, 'none', 0) +
        p('M' + (27 + len) + ' 48l-5 20l8 20l-8 20l5 19', rust, 2.3) +
        east(27, 76, len, teal) +
        east(27 + len, 98, -len, teal) +
        ball(27 + len * 2 * min(u, 1 - u), u < 0.5 ? 76 : 98, gold, 6) +
        t(180, 146, '回波传播总路程 ' + fmt(2 * d, 'km'), dim, 13) +
        values('单程 ' + fmt(us / 2, 'μs'), '断点距离 ' + fmt(d, 'km'))
      )
    },
    2600
  )
  scene(
    'P30-1',
    '两只钟',
    '两只钟都计量同一对事件的时间间隔。按各自参考系的时钟画出平均读数。',
    (v, T, u) => {
      const clock = (x, time, c) =>
        o(x, 85, 43, bg, dim, 1.3) +
        rep(12, (i) => {
          const a = (PI * i) / 6
          return l(x + 34 * cos(a), 85 + 34 * sin(a), x + 40 * cos(a), 85 + 40 * sin(a), gray, 1.35)
        }) +
        segment(x, 85, x + 29 * sin((PI * time * u) / 6), 85 - 29 * cos((PI * time * u) / 6), c, 2.7) +
        o(x, 85, 3, c)
      return (
        title('粒子静止系', '实验室参考系') +
        clock(89, 3, teal) +
        clock(269, T, rust) +
        t(180, 150, '一圈代表 12 μs', dim, 12) +
        values('固有 ' + fmt(3 * u, 'μs'), '实验室 ' + fmt(T * u, 'μs'))
      )
    },
    3600
  )
  scene(
    'P31-1',
    '两段过程',
    '小车先粘连再上坡，图中比较的是三个状态的能量。把坡底作为重力势能零点。',
    (m, h) => {
      const E = 10 * (1 + m) * h
      return (
        title('碰撞 → 上坡', '最高点速度为零') +
        row(52, '碰前动能', 1, '32 J', blue) +
        row(94, '碰后动能', E / 32, fmt(E, 'J'), teal) +
        row(136, '末态势能', E / 32, fmt(E, 'J'), teal) +
        values('粘连速度 ' + fmt(8 / (1 + m), 'm/s'), '损失 ' + fmt(32 - E, 'J'))
      )
    }
  )
  scene('P31-2', '相对速度', '末端同速时相对速度变为零，三角形的面积正好对应最短板长。', (speed, len) => {
    const xx = 48 + (130 * speed) / 4,
      yy = 139 - 13 * speed
    return (
      title('相对速度 / (m·s⁻¹)', '时间 / s') +
      p(`M48 139V${yy}L${xx} 139Z`, teal, 2, pale) +
      arrow(48, 139, 333, 139, dim, 1.2) +
      arrow(48, 139, 48, 29, dim, 1.2) +
      t(32, 39, '8', dim, 12) +
      t(32, 91, '4', dim, 12) +
      t(48, 156, '0', dim, 12) +
      t(178, 156, '1', dim, 12) +
      t(308, 156, '2', dim, 12) +
      o(xx, 139, 4, rust, white) +
      values('共速用时 ' + fmt(speed / 4, 's'), '面积 ' + fmt(len, 'm'))
    )
  })
  scene(
    'P31-3',
    '离轨平抛',
    '只画到最高点的最后一段圆弧和飞出后的轨迹，接收平面在轨道之外。',
    (r, d, u) => {
      const R = 48 * r,
        end = 129 + 48 * d
      const curve = (q) => [129 + 48 * d * q, 45 + 96 * q * q]
      return (
        title('末段圆弧', '水平飞出，落差 2 m') +
        p(`M${129 - R} ${45 + R} A${R} ${R} 0 0 1 129 45`, gray, 3) +
        dash(129, 45, 129, 45 + R) +
        o(129, 45 + R, 2, gray) +
        east(129, 45, sqrt(10 * r) * 15, teal) +
        graph(curve, 80, rust, 1.8, '3 3') +
        ball(...curve(u), gold, 6) +
        floor(155, 147, 161) +
        dash(129, 141, end, 141) +
        values('临界速度 ' + fmt(sqrt(10 * r), 'm/s'), '射程 ' + fmt(d, 'm'))
      )
    },
    2800
  )
  scene('P32-1', '出射切线', '橙色半径与绿色速度垂直。淡色虚线延伸到完整的四分之一圆。', (d, theta) => {
    const a = rad(theta),
      x = 106 + 103 * sin(a),
      y = 43 + 103 * cos(a)
    return (
      title('相同入射速率', '磁场带宽 ' + fmt(d, 'cm')) +
      b(106, 34, x - 106, 122, pale, 'none', 1) +
      l(106, 32, 106, 156, gray, 1.4) +
      l(x, 32, x, 156, gray, 1.4) +
      graph((q) => [106 + 103 * sin((PI * q) / 2), 43 + 103 * cos((PI * q) / 2)], 70, gray, 1.2, '3 3') +
      graph((q) => [106 + 103 * sin(a * q), 43 + 103 * cos(a * q)], 60, teal, 2.6) +
      east(47, 146, 55, teal) +
      l(106, 43, x, y, rust, 2) +
      o(106, 43, 3, rust) +
      ball(x, y, gold, 5) +
      segment(x, y, x + 36 * cos(a), y - 36 * sin(a), teal, 2.3) +
      values('偏转 ' + fmt(theta, '°'), '原方向比例 ' + fmt(100 * cos(a), '%'))
    )
  })
  scene(
    'P32-2',
    '双棒趋同',
    '示意两棒的速度随时间接近。以初速度平均值 5 m/s 作比较，横轴为归一化时间。',
    (dv, heat) => {
      const y = (q) => 92 - dv * 6.4 * Math.exp(-5 * q)
      return (
        title('速度 / (m·s⁻¹)', '无限长光滑导轨') +
        arrow(48, 148, 333, 148, dim, 1.2) +
        arrow(48, 148, 48, 29, dim, 1.2) +
        dash(48, 92, 323, 92) +
        t(35, 96, '5', dim, 12) +
        graph((q) => [48 + 270 * q, y(q)], 80, teal) +
        graph((q) => [48 + 270 * q, 184 - y(q)], 80, rust) +
        values('前棒初速 ' + fmt(5 + dv / 2, 'm/s'), '后棒初速 ' + fmt(5 - dv / 2, 'm/s'))
      )
    }
  )
  scene('P33-1', '交换坐标', '两图画同一份数据。对调坐标后，还要把斜率的单位一并取倒数。', (h, x2) => {
    return (
      title('纵轴 x² / m²', '纵轴 h / m') +
      [30, 209]
        .map(
          (x, i) =>
            arrow(x, 128, x + 123, 128, dim, 1.2) +
            arrow(x, 128, x, 36, dim, 1.2) +
            l(x, 128, x + 108, 50, teal, 2.1) +
            o(x + 27 * h, 128 - 19.5 * h, 5, rust, white) +
            t(x + 105, 41, i ? '4' : '20', dim, 11) +
            t(x + 60, 150, i ? '横轴 x² / m²' : '横轴 h / m', dim, 12) +
            t(x + 111, 142, i ? '20' : '4', dim, 11)
        )
        .join('') +
      values('斜率 5 m', '斜率 0.2 m⁻¹')
    )
  })
  scene('P33-2', '读图扣除', '把纵截距对应的总电阻分解。橙色是外部已知固定电阻，蓝色是电源内阻。', (R, Y) => {
    return (
      title('E/I = R + 2 + r', '固定部分共 3 Ω') +
      b(30, 64, 300, 28, bg, 'none', 2) +
      b(30, 64, 20, 28, blue, 'none', 1) +
      b(50, 64, 40, 28, rust, 'none', 1) +
      b(90, 64, 20 * R, 28, teal, 'none', 1) +
      rep(6, (i) => l(30 + 60 * i, 99, 30 + 60 * i, 106, dim, 1.5) + t(30 + 60 * i, 124, i * 3, dim, 12)) +
      t(181, 148, '回路总电阻 / Ω', ink, 13) +
      values('可变电阻 ' + fmt(R, 'Ω'), '外部固定电阻 2 Ω')
    )
  })
})()
;
// scenes-chemistry.js
'use strict'
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    ellipse,
    cup,
    drop,
    lab,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  const amt = (v, u = 'mmol') => fmt(v, u)
  function partition(y, parts) {
    let x = 22
    return parts
      .map(([k, c]) => {
        const w = k * 316
        const box = b(x, y, Math.max(0, w), 23, c, 'none', 0)
        x += w
        return box
      })
      .join('')
  }
  function halfReaction(y, a, z, change, c) {
    return (
      lab(58, y, a, 90, c === rust) +
      east(112, y, 126, c) +
      t(176, y - 9, change, c, 13) +
      lab(299, y, z, 92, c === rust)
    )
  }
  scene(
    'C01-4',
    '转移电子',
    '上下两行转移同样数目的电子。标注只追踪变价中心，配平还需补齐 O 与 H。',
    (x, y) => {
      return (
        title('变价的原子', '得失电子量相等') +
        halfReaction(66, 'Mn(+7)', 'Mn(+2)', '每个得到 5e⁻', teal) +
        halfReaction(129, 'Fe(+2)', 'Fe(+3)', '每个失去 1e⁻', rust) +
        values('得电子 ' + amt(5 * x), '失电子 ' + amt(y))
      )
    }
  )
  scene('C02-1', '碳的去向', '三条横条合计始终为 10 mmol。碳先进入 HCO₃⁻，再进入 CO₂。', (x, y) => {
    const carbonate = max(0, 10 - x),
      bicarbonate = 10 - carbonate - y
    return (
      title('10 mmol 碳', '过量 H⁺ ' + amt(max(0, x - 20))) +
      row(54, 'CO₃²⁻', carbonate / 10, amt(carbonate), blue, 78) +
      row(94, 'HCO₃⁻', bicarbonate / 10, amt(bicarbonate), teal, 78) +
      row(134, 'CO₂', y / 10, amt(y), rust, 78) +
      values(
        '已消耗 H⁺ ' + amt(min(x, 20)),
        x < 10 ? '第一步' : x === 10 ? '第一步恰好完成' : x < 20 ? '第二步' : '碳酸盐耗尽'
      )
    )
  })
  scene(
    'C02-4',
    '混合气体',
    '以总量 1 mol 为基准，按体积分数换算各自的物质的量，再分别计算质量。',
    (percent, M) => {
      const part = percent / 100
      return (
        title('He + O₂ 共 1 mol', '同温同压') +
        partition(53, [
          [1 - part, teal],
          [part, rust],
        ]) +
        t(21, 105, 'He　' + fmt(1 - part, 'mol'), teal, 13, 'start') +
        t(339, 105, 'O₂　' + fmt(part, 'mol'), rust, 13, 'end') +
        t(180, 139, '总质量 ' + fmt(M, 'g'), ink, 14) +
        values('He ' + fmt(4 * (1 - part), 'g'), 'O₂ ' + fmt(32 * part, 'g'))
      )
    }
  )
  scene('C03-1', '反应限量', '按 Fe + 2Fe³⁺ → 3Fe²⁺ 核算。横条展示反应结束后的铁元素去向。', (n, y) => {
    const solid = max(0, n - 6),
      trivalent = max(12 - 2 * n, 0)
    return (
      title('铁元素守恒', '铁总量 ' + amt(12 + n)) +
      row(54, 'Fe 固体', solid / 18, amt(solid), gray, 85) +
      row(94, 'Fe³⁺', trivalent / 18, amt(trivalent), rust, 85) +
      row(134, 'Fe²⁺', y / 18, amt(y), teal, 85) +
      values('反应掉 ' + amt(min(n, 6)) + ' 铁', n === 6 ? '恰好反应' : n > 6 ? '铁粉过量' : 'Fe³⁺ 过量')
    )
  })
  scene(
    'C03-2',
    '分开计量',
    '上条按合金质量分配，下条按贡献的电子量分配。每摩尔 Al 失去 3 mol 电子，每摩尔 Mg 失去 2 mol 电子。',
    (x, h2) => {
      const mg = (100 - x) * 0.06,
        al = x * 0.06
      return (
        title('镁 ' + amt(mg, 'g'), '铝 ' + amt(al, 'g')) +
        partition(40, [
          [mg / 6, teal],
          [al / 6, rust],
        ]) +
        t(22, 96, '镁失 ' + amt(mg / 12, 'mol') + ' e⁻', teal, 13, 'start') +
        t(338, 96, '铝失 ' + amt(al / 9, 'mol') + ' e⁻', rust, 13, 'end') +
        partition(114, [
          [mg / (24 * h2), teal],
          [al / (18 * h2), rust],
        ]) +
        values('电子总量 ' + amt(2 * h2, 'mol'), 'H₂ ' + amt(h2, 'mol'))
      )
    }
  )
  scene('C05-2', '氮的变价', '每摩尔 NO 的得电子量是每摩尔 NO₂ 的 3 倍。两者得电子总量固定。', (x, total) => {
    const no = (total * x) / 100,
      no2 = total - no
    return (
      title('铜给出 0.60 mol 电子', '分配给两种产物') +
      partition(47, [
        [(3 * no) / 0.6, teal],
        [no2 / 0.6, rust],
      ]) +
      t(22, 98, 'NO 得 ' + fmt(3 * no, 'mol') + ' e⁻', teal, 13, 'start') +
      t(338, 98, 'NO₂ 得 ' + fmt(no2, 'mol') + ' e⁻', rust, 13, 'end') +
      t(180, 137, '还原产物共 ' + fmt(total, 'mol'), dim, 14) +
      values('NO ' + amt(no, 'mol'), 'NO₂ ' + amt(no2, 'mol'))
    )
  })
  scene(
    'C06-1',
    '断键成键',
    '按键能计算能量收支。上行表示断键吸热，下行表示成键放热，中间是假想的气态原子。',
    (q, dH) => {
      const end = 120 - dH * 0.1
      return (
        title('气态原子', '每摩尔反应') +
        l(21, 120, 91, 120, teal, 2.5) +
        l(143, 40, 217, 40, dim, 2.5) +
        l(269, end, 339, end, rust, 2.5) +
        segment(91, 120, 143, 40, teal) +
        segment(217, 40, 269, end, rust) +
        t(55, 142, '反应物', teal, 13) +
        t(305, end - 12, '产物', rust, 13) +
        t(26, 69, '+800 kJ', teal, 13, 'start') +
        t(333, 59, '−' + q + ' kJ', rust, 13, 'end') +
        values('ΔH = ' + fmt(dH, 'kJ/mol'), dH < 0 ? '放热' : dH > 0 ? '吸热' : '焓变为零')
      )
    }
  )
  scene(
    'C06-3',
    '速率对照',
    '同一条反应中，A 的消耗速率数值为 B 的生成速率数值的两倍。图中用浓度变化量的绝对值。',
    (sec, v) => {
      return (
        title('2A → B', '单位 mmol/(L·s)') +
        row(56, '消耗 A', v / 40, fmt(v)) +
        row(98, '生成 B', v / 80, fmt(v / 2), rust) +
        t(180, 140, '观测时长 ' + fmt(sec, 's'), ink, 13) +
        values('|Δc(A)| 200 mmol/L', '|Δc(B)| 100 mmol/L')
      )
    }
  )
  scene(
    'C08-2',
    '金属回收',
    '浸出、分离各会损失一部分金属。算下一段的产量时，基数取上一段的产出。',
    (pct, amount) => {
      return (
        title('只追踪目标金属', '原料总质量 100 kg') +
        row(52, '原料中', 1, '20 kg', blue) +
        row(92, '已浸出', 0.8, '16 kg', teal) +
        row(132, '已回收', amount / 20, fmt(amount, 'kg'), rust) +
        values('分离损失 ' + fmt(16 - amount, 'kg'), '总回收率 ' + fmt(0.8 * pct, '%'))
      )
    }
  )
  scene(
    'C09-1',
    '能量路径',
    '两端的高度差固定，路径的最高点改变。图中只比较正、逆能垒与焓变。',
    (E, back) => {
      const y = 121 - E * 0.56,
        end = 149
      return (
        title('相对焓 / (kJ·mol⁻¹)', 'ΔH = −50 kJ/mol') +
        l(26, 121, 79, 121, teal, 2.6) +
        l(273, end, 334, end, rust, 2.6) +
        dash(67, y, 292, y) +
        p(`M79 121C129 121 136 ${y} 180 ${y}S222 ${end} 273 ${end}`, ink, 2.1) +
        north(68, 121, 121 - y, teal) +
        north(292, end, end - y, rust) +
        t(85, 145, '反应物', teal, 12) +
        t(322, 136, '产物', rust, 12) +
        values('正向 ' + fmt(E, 'kJ/mol'), '逆向 ' + fmt(back, 'kJ/mol'))
      )
    }
  )
  scene('C09-3', '量热校正', '把计量的热量分给溶液与量热器两部分，再除以本次生成水的量。', (C, H) => {
    return (
      title('共同升温 6 ℃', '水 0.050 mol') +
      partition(49, [
        [420 / (420 + C), teal],
        [C / (420 + C), rust],
      ]) +
      t(23, 101, '溶液吸热 2520 J', teal, 13, 'start') +
      t(338, 101, '量热器吸热 ' + fmt(C * 6, 'J'), rust, 13, 'end') +
      t(180, 141, '反应放热共 ' + fmt(2520 + C * 6, 'J'), dim, 14) +
      values('溶液热容 420 J/℃', '量热器 ' + fmt(C, 'J/℃'))
    )
  })
  scene('C10-2', '三段式', '表内为 2 L 容器中的物质的量。代入平衡常数前还要除以体积。', (n, pct) => {
    const rows = [
      ['量 / mol', 'A', 'B'],
      ['起始', '2', '0.20'],
      ['变化', '−' + fmt(pct / 50), '+' + fmt(n - 0.2)],
      ['平衡', fmt(2 - pct / 50), fmt(n)],
    ]
    return (
      rows
        .map(
          (fields, i) =>
            b(14, 11 + i * 36, 332, 34, [pale, bg, white, warm][i], 'none', 3) +
            fields
              .map((s, j) => t(68 + 111 * j, 33 + i * 36, s, i === 0 ? teal : i === 3 ? rust : ink, 14))
              .join('')
        )
        .join('') + values('A 净消耗 ' + fmt(pct / 50, 'mol'), 'B 净增加 ' + fmt(n - 0.2, 'mol'))
    )
  })
  scene('C10-3', '体积改变', '粒子的种类和数量暂时不变。容积越小，各组分的分压就越大。', (v, ratio) => {
    const w = 94 * v
    return (
      title('各分压同时改变', '温度保持不变') +
      b(24, 43, 302, 91, bg, gray, 1) +
      b(25, 44, w, 89, sky, 'none', 1) +
      b(25 + w, 39, 9, 99, warm, rust, 1) +
      l(34 + w, 89, 344, 89, rust, 4) +
      rep(10, (i) =>
        o(
          25 + w * (0.25 + 0.5 * (i % 2)),
          54 + 17 * Math.floor(i / 2),
          4.5,
          [teal, rust, blue][i % 3],
          white,
          1
        )
      ) +
      values('分压比 ' + fmt(1 / v), ratio === 1 ? '不移动' : ratio > 1 ? '逆向移动' : '正向移动')
    )
  })
  scene(
    'C10-4',
    '焓与熵',
    '同一标尺比较 ΔH° 和 TΔS°。横条相等时 ΔG° 为零，不能由此得出反应速率。',
    (T, G) => {
      return (
        title('反应商为 1', '单位 kJ/mol') +
        row(57, 'ΔH°', 0.5, '60') +
        row(99, 'TΔS°', T / 800, fmt(T * 0.15), rust) +
        t(180, 139, 'ΔH° − TΔS° = ' + fmt(G, 'kJ/mol'), ink, 14) +
        values('温度 ' + fmt(T, 'K'), G < 0 ? '正向有利' : G === 0 ? '处于平衡' : '逆向有利')
      )
    }
  )
})()
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    ellipse,
    cup,
    drop,
    lab,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  scene(
    'C11-1',
    '稀释前后',
    '烧杯示意总体积。HA 的总量仍为 1 mmol，电离的份额上升，但单位体积内 H⁺ 变少。',
    (V, alpha) => {
      const H = (10 * alpha) / V
      return (
        title('稀释前 10 mL', '稀释后 ' + fmt(V, 'mL')) +
        cup(33, 42, 90, 102, 0.05) +
        cup(238, 42, 90, 102, V / 200) +
        east(140, 97, 77, dim) +
        t(179, 83, '加水', blue) +
        values('电离度 ' + fmt(alpha, '%'), 'H⁺ ' + fmt(H, 'mmol/L'))
      )
    }
  )
  scene(
    'C11-4',
    '滴定读数',
    '以计量点为界，先找过量的 H⁺ 或 OH⁻。色条标记 pH 区间，未向溶液添加指示剂。',
    (V, pH) => {
      const diff = 2 - 0.1 * V
      const x = 33 + (294 * pH) / 14
      return (
        title('HCl 2.00 mmol', 'NaOH ' + fmt(0.1 * V, 'mmol')) +
        b(33, 55, 147, 13, '#f2bea1', 'none', 1) +
        b(180, 55, 147, 13, '#a9cde4', 'none', 1) +
        rep(15, (i) => l(33 + i * 21, 70, 33 + i * 21, 75 + (i % 7 === 0 ? 6 : 0), gray, 1.15)) +
        t(33, 100, '0', dim, 13) +
        t(180, 100, '7', dim, 13) +
        t(327, 100, '14', dim, 13) +
        p(`M${x - 7} 37h14l-7 13Z`, teal, 1.6, teal) +
        l(x, 55, x, 68, ink, 2.6) +
        t(
          180,
          138,
          diff === 0 ? '恰好中和' : (diff > 0 ? 'H⁺' : 'OH⁻') + ' 理论过量 ' + fmt(abs(diff), 'mmol'),
          ink,
          14
        ) +
        values('总体积 ' + fmt(20 + V, 'mL'), 'pH = ' + fmt(pH))
      )
    }
  )
  scene(
    'C11-5',
    '浓度换算',
    'pM 每升高 1，残余金属离子浓度就降为原来的十分之一。下方两种离子的浓度单位均为 mol/L。',
    (x, y) => {
      return (
        title('Kₛₚ = 10⁻¹⁶', 'M(OH)₂ 固液平衡') +
        lab(78, 68, 'pOH = ' + fmt(14 - x), 121) +
        east(151, 68, 50, gray) +
        lab(276, 68, 'pM = ' + fmt(y), 126, true) +
        t(180, 119, 'pM + 2pOH = 16', ink, 16) +
        t(180, 145, fmt(y) + ' + 2 × ' + fmt(14 - x) + ' = 16', dim, 13) +
        values('OH⁻  ' + fmt(10 ** (x - 14)), 'M²⁺  ' + fmt(10 ** -y))
      )
    }
  )
  scene(
    'C12-3',
    '电流分配',
    '用电流效率把通过的总电量分给主反应与其他反应。析铜消耗的电子数是铜原子数的两倍。',
    (n, gCu) => {
      return (
        title('通过 100 mmol 电子', '阴极') +
        b(23, 48, 3.14 * n, 26, teal, 'none', 2) +
        b(23 + 3.14 * n, 48, 3.14 * (100 - n), 26, rust, 'none', 2) +
        t(22, 102, '析铜 ' + fmt(n, 'mmol') + ' e⁻', teal, 13, 'start') +
        t(338, 102, '其他 ' + fmt(100 - n, 'mmol') + ' e⁻', rust, 13, 'end') +
        t(180, 140, 'Cu²⁺ + 2e⁻ → Cu', ink, 16) +
        values('铜 ' + fmt(n / 2, 'mmol'), '质量 ' + fmt(gCu, 'g'))
      )
    }
  )
  scene(
    'C13-1',
    '轨道排布',
    '每格一个轨道。单占电子的自旋平行，同一轨道的一对电子自旋相反。',
    (n, single) => {
      return (
        title('3d 的五个轨道', '电子数 ' + n) +
        rep(5, (i) => {
          const x = 52 + 64 * i,
            paired = n > i + 5,
            occupies = n > i
          return (
            b(
              x - 26,
              53,
              52,
              52,
              occupies ? (paired ? warm : pale) : bg,
              occupies ? (paired ? rust : teal) : gray,
              3
            ) +
            (occupies ? north(paired ? x - 9 : x, 96, 34, teal) : '') +
            (paired ? north(x + 9, 62, -34, rust) : '') +
            t(x, 134, paired ? '成对' : occupies ? '单占' : '空', dim, 12)
          )
        }) +
        values('成对 ' + fmt((n - single) / 2) + ' 对', '未成对 ' + single + ' 个')
      )
    }
  )
  // A dashed outline marks a site, and the radial sector gives its occupancy probability.
  function site(x, y, portion) {
    const a = PI * 2 * portion - PI / 2
    const mark =
      portion === 1
        ? o(x, y, 8.8, rust, 'none')
        : portion === 0
          ? ''
          : p(
              `M${x} ${y}v-9A9 9 0 ${portion > 0.5 ? 1 : 0} 1 ${x + 9 * cos(a)} ${y + 9 * sin(a)}Z`,
              'none',
              0,
              rust
            )
    return o(x, y, 9, white, rust, 1.2) + mark
  }
  function cell(x, y, l0, d, drawSites = false, portion = 1) {
    return (
      b(x + d, y - d, l0, l0, 'none', gray, 0) +
      b(x, y, l0, l0, 'none', teal, 0) +
      [
        [x, y],
        [x + l0, y],
        [x + l0, y + l0],
        [x, y + l0],
      ]
        .map(([a, b]) => l(a, b, a + d, b - d, dim, 1.2) + ball(a, b, teal, 4) + ball(a + d, b - d, teal, 4))
        .join('') +
      (drawSites
        ? [
            [x + l0 / 2, y + l0 / 2],
            [x + l0 / 2 + d, y + l0 / 2 - d],
            [x + d / 2, y + l0 / 2 - d / 2],
            [x + d / 2 + l0, y + l0 / 2 - d / 2],
            [x + l0 / 2 + d / 2, y - d / 2],
            [x + l0 / 2 + d / 2, y + l0 - d / 2],
          ]
            .map((q) => site(q[0], q[1], portion))
            .join('')
        : '')
    )
  }
  scene('C15-2', '晶胞占位', '橙色扇形表示面心的平均占位率。每个面心由两个相邻晶胞共享。', (pct, n) => {
    return (
      title('A 在顶点', 'B 在面心') +
      cell(36, 73, 78, 32, true, pct / 100) +
      t(254, 72, 'A　8 × ⅛ = 1', teal, 14) +
      t(254, 106, 'B　6 × ½ × ' + fmt(pct, '%'), rust, 14) +
      t(254, 134, '= ' + fmt(n), rust, 14) +
      values('顶点 A 共 1 个', '面心 B 平均 ' + fmt(n) + ' 个')
    )
  })
  scene(
    'C15-3',
    '晶胞膨胀',
    '左右晶胞的化学式单位数相同。图中只用顶点定位边界，未展开内部结构。',
    (a, rho) => {
      return (
        title('原晶胞', '均匀膨胀后') +
        cell(33, 71, 72, 28) +
        cell(223, 71, 72 * a, 28 * a) +
        east(150, 90, 47, gray) +
        values('体积比 ' + fmt(a ** 3), '密度比 ' + fmt(rho))
      )
    }
  )
})()
;(() => {
  const {
    scene,
    fmt,
    rad,
    bg,
    ground,
    dim,
    title,
    values,
    floor,
    segment,
    east,
    north,
    ball,
    bar,
    row,
    graph,
    dash,
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    rep,
    g,
    arrow,
    ellipse,
    cup,
    drop,
    lab,
  } = modelArt
  const { sin, cos, PI, sqrt, min, max, abs } = Math
  scene(
    'C16-1',
    '缺氢计数',
    '把 14 个位置两两分组，每比饱和式少一对 H，就增加一个不饱和度。圆点只用于计数。',
    (h, du) => {
      return (
        title('饱和式氢数 14', '氧不改变饱和氢数') +
        rep(
          7,
          (i) =>
            b(25 + i * 45, 48, 40, 59, i < h / 2 ? pale : warm, 'none', 6) +
            rep(2, (j) =>
              o(45 + i * 45, 66 + 23 * j, 7, i < h / 2 ? teal : white, i < h / 2 ? teal : rust, 1.3)
            )
        ) +
        t(180, 137, '(14 − ' + h + ') ÷ 2 = ' + du, ink, 16) +
        values('现有 ' + h + ' 个 H', '缺少 ' + du * 2 + ' 个 H')
      )
    }
  )
  scene('C16-3', '扣除杂质', '同一标尺下，纯度以实际取得的粗产品为分母，产率以理论纯产品为分母。', (p, y) => {
    return (
      title('质量 / g', '理论产量 10 g') +
      row(50, '理论产量', 1, '10 g', blue) +
      row(91, '粗产品', 0.8, '8 g', rust) +
      row(132, '纯产品', y / 100, fmt(0.1 * y, 'g'), teal) +
      values('杂质 ' + fmt(8 - 0.1 * y, 'g'), '产率 ' + fmt(y, '%'))
    )
  })
  scene('C18-3', '银镜折算', '在约定的计量关系中，先把不同物质折为普通醛基，再统一换算成银。', (n, gAg) => {
    return (
      title('二元醛 10 mmol', '一元醛 ' + fmt(n, 'mmol')) +
      lab(77, 64, '20 mmol —CHO', 140) +
      lab(282, 64, fmt(n, 'mmol') + ' —CHO', 140, true) +
      t(180, 69, '+', ink, 18) +
      p('M77 84V99H282V84', dim, 1.35) +
      north(180, 99, -17, dim) +
      t(180, 143, '析出 ' + fmt(40 + 2 * n, 'mmol') + ' Ag', ink, 15) +
      values('醛基 ' + fmt(n + 20, 'mmol'), '银 ' + fmt(gAg, 'g'))
    )
  })
  scene(
    'C19-2',
    '拆分肽链',
    '每个点代表一个残基，连线代表肽键。橙点是每条独立开放链的起点。示意一种分法。',
    (n, bonds) => {
      const begin = new Set(Array.from({ length: n }, (_, i) => Math.floor((i * 24) / n)))
      const point = (i) => [32 + 27 * (i < 12 ? i : 23 - i), i < 12 ? 64 : 118]
      return (
        title('沿折线共 24 个残基', '起点 ' + n + ' 个') +
        rep(23, (i) => (begin.has(i + 1) ? '' : l(...point(i), ...point(i + 1), dim, 3))) +
        rep(24, (i) => ball(...point(i), begin.has(i) ? rust : teal, 7)) +
        values('主链肽键 ' + bonds + ' 个', '水解需 ' + bonds + ' 个 H₂O')
      )
    }
  )
  scene(
    'C19-3',
    '互补配对',
    '两条链合计 500 对碱基。每对 G—C 贡献一个 G，每对 A—T 贡献一个 A。',
    (gPct, A) => {
      const GC = 500 - A
      const pair = (x, left, right, col, n) =>
        o(x, 66, 16, white, col) +
        o(x + 84, 66, 16, white, col) +
        t(x, 71, left, col) +
        t(x + 84, 71, right, col) +
        rep(n, (i) => dash(x + 18, 66 + 6 * (i - (n - 1) / 2), x + 66, 66 + 6 * (i - (n - 1) / 2), col))
      return (
        title('A—T 配对', 'G—C 配对') +
        pair(47, 'A', 'T', teal, 2) +
        pair(228, 'G', 'C', rust, 3) +
        b(22, 111, A * 0.632, 21, teal, 'none', 1) +
        b(22 + A * 0.632, 111, GC * 0.632, 21, rust, 'none', 1) +
        values('A—T ' + A + ' 对', 'G—C ' + GC + ' 对')
      )
    }
  )
  scene(
    'C20-2',
    '链与端基',
    '每个圆点表示一个单体形成的残基。相邻两点之间形成一个酯键，两端各保留一个官能团。',
    (n, M) => {
      const x = (i) => 180 + (i - (n - 1) / 2) * 13
      return (
        title('直链缩合', '相对分子质量') +
        l(x(0), 72, x(n - 1), 72, gray, 2.8) +
        rep(n, (i) => o(x(i), 72, 4.8, teal, teal)) +
        t(x(0) - 10, 77, 'HO', rust, 12, 'end') +
        t(x(n - 1) + 10, 77, 'COOH', rust, 12, 'start') +
        t(180, 131, '90 × ' + n + ' − 18 × ' + (n - 1) + ' = ' + M, ink, 15) +
        values('酯键 ' + (n - 1) + ' 个', '脱水 ' + (n - 1) + ' 个分子')
      )
    }
  )
  scene(
    'C21-1',
    '盐的来源',
    '绿色为产品中原料自带的 NaCl，橙色为除杂时新生成的 NaCl，灰色补至 18 g 参考线。',
    (x, y) => {
      return (
        title('原有目标物 18 g', '实际取得 17.1 g') +
        b(22, 56, 315, 26, ground, 'none', 1) +
        b(22, 56, 17.5 * (17.1 - x), 26, teal, 'none', 1) +
        b(22 + 17.5 * (17.1 - x), 56, 17.5 * x, 26, rust, 'none', 1) +
        t(22, 111, '来自原料 ' + fmt(17.1 - x, 'g'), teal, 13, 'start') +
        t(338, 111, '新生成 ' + fmt(x, 'g'), rust, 13, 'end') +
        t(180, 142, '原料中未回收 ' + fmt(0.9 + x, 'g'), dim, 13) +
        values('原有量 18 g', '回收率 ' + fmt(y, '%'))
      )
    }
  )
  scene('C22-1', '排放对比', '交点只代表排放相等。要严格低于另一方案，还要再多使用一次。', (n, y) => {
    const path = (x) => 48 + 14 * x
    const yAt = (g) => 143 - g * 0.21
    const x = path(n),
      fixed = yAt(180 + 5 * n),
      once = yAt(25 * n)
    return (
      title('总排放 / g', '使用次数') +
      arrow(48, 143, 344, 143, gray, 1.25) +
      arrow(48, 143, 48, 27, gray, 1.25) +
      l(48, 143, path(20), yAt(500), teal, 2.2) +
      l(48, yAt(180), path(20), yAt(280), rust, 2.2) +
      dash(x, 143, x, min(fixed, once)) +
      o(x, fixed, 4, rust, white) +
      o(x, once, 4, teal, white) +
      o(path(9), yAt(225), 6, 'none', ink) +
      t(36, yAt(180) + 4, '180', dim, 12, 'end') +
      t(48, 157, '0', dim, 12) +
      t(path(9), 157, '9', dim, 12) +
      t(path(20), 157, '20', dim, 12) +
      values('一次性 ' + fmt(25 * n, 'g'), '复用 ' + fmt(180 + 5 * n, 'g'))
    )
  })
  scene(
    'C23-1',
    '溶质去向',
    '起始 20 mg 溶质分成水中残留和材料吸附两部分。底部读数是总量，换算单位质量时再除以 0.50 g。',
    (c, q) => {
      const fixed = 20 - 0.25 * c
      return (
        title('只发生吸附', '质量守恒') +
        b(22, 46, (20 - fixed) * 15.8, 25, blue, 'none', 1) +
        b(22 + (20 - fixed) * 15.8, 46, fixed * 15.8, 25, rust, 'none', 1) +
        t(22, 101, '溶液残留', blue, 14, 'start') +
        t(336, 101, '材料吸附', rust, 14, 'end') +
        t(180, 139, '吸附量 ' + fmt(fixed, 'mg') + ' ÷ 0.50 g', dim, 14) +
        values('剩余 ' + fmt(20 - fixed, 'mg'), '吸附 ' + fmt(fixed, 'mg'))
      )
    }
  )
  scene('C24-3', '母液守恒', '左侧用液面高度表示水量。晶体不带结晶水，母液里的水只受蒸发影响。', (x, y) => {
    const water = 100 - x
    return (
      title('先蒸发再降温', '终温溶解度 20 g / 100 g 水') +
      cup(34, 39, 92, 111, water / 110) +
      t(246, 65, '母液中水 ' + fmt(water, 'g'), blue, 14) +
      t(246, 99, '溶解量 = ' + fmt(water, 'g') + ' × 0.2', dim, 13) +
      t(246, 133, '原有无水盐 60 g', ink, 14) +
      values('仍溶解 ' + fmt(60 - y, 'g'), '析晶 ' + fmt(y, 'g'))
    )
  })
  scene('C25-2', '计量与取样', '一个 MnO₄⁻ 氧化五个 Fe²⁺。箭头末端再按取样体积分数折回整份。', (v, n) => {
    return (
      title('样品定容 100.0 mL', '移取 25.00 mL') +
      rep(
        4,
        (i) =>
          b(24 + 79 * i, 57, 75, 37, i === 0 ? teal : pale, teal, 3) +
          t(61 + 79 * i, 80, '¼', i === 0 ? white : teal, 16)
      ) +
      t(62, 47, '滴定这份', teal, 12) +
      t(180, 133, fmt(0.02 * v, 'mmol') + ' × 5 × 4 = ' + fmt(n, 'mmol'), ink, 15) +
      values('移取部分 ' + fmt(n / 4, 'mmol'), '整份 ' + fmt(n, 'mmol'))
    )
  })
  scene(
    'C26-1',
    '缺陷示意',
    '100 个金属位点中，空框为空位，实心橙点为三价，实心绿点为二价。排列仅用于计数。',
    (n, t3) => {
      return (
        title('金属离子位点', '100 个 O²⁻') +
        rep(100, (i) => {
          const x = 32 + (i % 20) * 15.5,
            y = 47 + Math.floor(i / 20) * 18
          return i < n
            ? b(x - 4.5, y - 4.5, 9, 9, white, gray, 2)
            : o(x, y, 5, i < n + t3 ? rust : teal, 'none')
        }) +
        t(180, 147, '2 × ' + (100 - n - t3) + ' + 3 × ' + t3 + ' = 200', ink, 14) +
        values('M²⁺ ' + (100 - n - t3) + ' 个', 'M³⁺ ' + t3 + ' 个')
      )
    }
  )
  scene('C26-2', '反应方向', '同温下比较 Q 与 K。Q 增至 K 为止，或从更大的值降回 K。', (x, r) => {
    return (
      title('A(g) ⇌ 2B(g)', '起始 c(A) = 1 mol/L') +
      row(58, 'Q', (x * x) / 16, fmt(x * x), teal) +
      row(98, 'K', 0.25, '4', rust) +
      t(180, 141, r > 1 ? 'Q > K，B 净消耗' : r < 1 ? 'Q < K，B 净生成' : 'Q = K，无净变化', dim, 14) +
      values('c(B) ' + fmt(x, 'mol/L'), 'Q/K = ' + fmt(r))
    )
  })
})()
;
// concepts-chemistry.js
'use strict'

// 图中数据为独立示例。每个图解均带可访问标题与文字说明。
function conceptChemistry(s) {
  const ink = '#1b3536',
    green = '#106a60',
    red = '#b44b25',
    pale = '#e8f3ef',
    warm = '#fbece3',
    line = '#b4c9c3',
    white = '#fff'
  const esc = (v) => String(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  const t = (x, y, v, c = ink, size = 14, align = 'middle') =>
    v === ''
      ? ''
      : '<text x="' +
        x +
        '" y="' +
        y +
        '" fill="' +
        c +
        '" font-size="' +
        size +
        '" text-anchor="' +
        align +
        '">' +
        esc(v) +
        '</text>'
  const p = (d, c = ink, w = 1.6, dash = 'none') =>
    '<path d="' +
    d +
    '" fill="none" stroke="' +
    c +
    '" stroke-width="' +
    w +
    '" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="' +
    dash +
    '"/>'
  const rect = (x, y, w, h, c = pale, edge = 'none', r = 2) =>
    '<rect x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '" fill="' +
    c +
    '" stroke="' +
    edge +
    '" rx="' +
    r +
    '"/>'
  const dot = (x, y, r = 4, c = green, edge = 'none') =>
    '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + edge + '"/>'
  const a = (x, y, u, v, c = ink) =>
    p('M' + x + ' ' + y + 'L' + u + ' ' + v, c) +
    '<path transform="translate(' +
    u +
    ' ' +
    v +
    ') rotate(' +
    (Math.atan2(v - y, u - x) * 180) / Math.PI +
    ')" d="M0 0L-7 -3V3Z" fill="' +
    c +
    '"/>'
  const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
  const bottom = (v) => t(180, 145, v, green)
  const guide = (d) => p(d, line, 1.2, '4 4')
  const axes = (x, y, u, v) => a(x, y, u, y) + a(x, y, x, v)
  const shift = (x, y, body) => '<g transform="translate(' + x + ' ' + y + ')">' + body + '</g>'
  const frame = (name, body) =>
    '<div class="chem-figure concept-chemistry" style="width:100%;max-width:480px;margin:16px auto;background:white;break-inside:avoid"><svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="知识图解，' +
    esc(name) +
    '" viewBox="0 0 360 192" style="display:block;width:100%;height:auto;font-family:inherit"><title>知识图解 · ' +
    esc(name) +
    '</title>' +
    rect(0, 0, 360, 192, white) +
    t(12, 21, '知识图解', green, 13, 'start') +
    p('M78 10V23', line, 1) +
    t(90, 21, name, ink, 14, 'start') +
    p('M12 31H348', line, 1) +
    shift(0, 35, body) +
    '</svg></div>'
  const bead = (x, y, label, c = green, r = 16) =>
    dot(x, y, r, c === green ? pale : warm, c) + t(x, y + 5, label, c)
  const cup = (x, y, w, h, fill = pale) =>
    rect(x + 1, y + 12, w - 2, h - 13, fill) +
    shift(x, y, p('M0 0V' + h + 'H' + w + 'V0') + p('M0 12H' + w, line, 1))
  const split = guide('M180 10V119')
  const flask = (x, y, c) =>
    shift(
      x,
      y,
      p('M-10 0V36L-36 82Q-38 90-30 90H30Q38 90 36 82L10 36V0') +
        '<path d="M-9 19Q0 25 9 19V36L35 82Q37 89 30 89H-30Q-37 89-35 82L-9 36Z" fill="' +
        c +
        '"/>' +
        p('M-16 22H16', green, 1)
    )
  const benzene = (x, y) => shift(x, y, p('M-24 0L-12 -21H12L24 0L12 21H-12Z') + dot(0, 0, 14, 'none', green))
  const atomRow = (x, y, n, c) => many(n, (i) => dot(x + 15 * i, y, 5, c))
  const cube = (body = '') =>
    shift(
      42,
      40,
      p('M0 0L38 -24H117V55L79 79M79 0L117 -24') +
        guide('M0 79L38 55V-24M38 55H117') +
        p('M0 0H79V79H0Z') +
        body
    )
  const corners = () =>
    many(8, (i) => dot(79 * (i % 2) + 38 * (i >> 2), 79 * ((i >> 1) % 2) - 24 * (i >> 2), 5, green, white))
  switch (s.id) {
    case 'C01-1':
      return frame(
        '按粒子直径区分分散系',
        many(
          3,
          (i) =>
            t(75 + i * 105, 23, ['溶液', '胶体', '浊液'][i]) +
            many([10, 4, 2][i], (j) =>
              dot(
                56 + 105 * i + (j % [5, 2, 2][i]) * [10, 31, 34][i],
                i === 2 ? 57 : 47 + 20 * Math.floor(j / [5, 2, 2][i]),
                [1.7, 6, 14][i],
                i === 1 ? red : green
              )
            )
        ) +
          a(22, 91, 341, 91) +
          p('M126 82V99M233 82V99', red, 2) +
          t(126, 117, '1 nm', red) +
          t(233, 117, '100 nm', red) +
          bottom('直径从左向右增大，图中大小为示意')
      )
    case 'C01-2':
      return frame(
        '从离子变化找净反应',
        cup(16, 8, 131, 105) +
          cup(213, 8, 131, 105) +
          a(158, 63, 202, 63) +
          many(2, (i) => t(48 + 197 * i, 43, 'K⁺', green) + t(109 + 197 * i, 43, 'NO₃⁻', green)) +
          bead(49, 81, 'Ag⁺', red, 19) +
          bead(109, 81, 'Cl⁻', red, 19) +
          rect(215, 89, 127, 22, white, line) +
          t(278, 105, 'AgCl ↓', red) +
          bottom('K⁺ 和 NO₃⁻ 留在水中，书写时可约去')
      )
    case 'C01-3':
      return frame(
        '强酸性溶液里还要考虑 H⁺',
        bead(46, 64, 'H⁺', red, 23) +
          a(72, 50, 111, 27, red) +
          a(75, 64, 111, 64, red) +
          a(72, 78, 111, 103, red) +
          ['OH⁻', 'HCO₃⁻', 'CH₃COO⁻']
            .map(
              (v, i) =>
                t(165, 31 + 38 * i, v) +
                a(213, 26 + 38 * i, 247, 26 + 38 * i) +
                t(299, 31 + 38 * i, ['H₂O', 'CO₂ ↑ + H₂O', 'CH₃COOH'][i], green)
            )
            .join('') +
          bottom('生成水、气体或弱酸，原离子难以大量保留')
      )
    case 'C01-4':
      return frame(
        '两种元素之间的电子转移',
        bead(45, 37, '2Al', green, 23) +
          bead(308, 37, '2Al³⁺', red, 27) +
          bead(45, 102, '3Cu²⁺', red, 27) +
          bead(308, 102, '3Cu', green, 23) +
          a(86, 37, 267, 37, red) +
          a(86, 102, 267, 102, green) +
          t(177, 23, '2 × 3 = 6  失电子', red) +
          t(177, 122, '3 × 2 = 6  得电子', green) +
          many(6, (i) => a(115 + 25 * i, 45, 115 + 25 * i, 94, red) + dot(115 + 25 * i, 65, 3, red)) +
          bottom('上下两行转移的是同一批电子')
      )
    case 'C02-1':
      return frame(
        '向碳酸钠溶液缓慢滴酸',
        axes(45, 102, 331, 12) +
          t(53, 18, 'n(CO₂)', ink, 13, 'start') +
          t(341, 120, 'n(H⁺)', ink, 13, 'end') +
          guide('M154 31V111M261 111V31H45') +
          p('M45 102H154L261 31H315', green, 3) +
          t(154, 120, 'n') +
          t(261, 120, '2n') +
          t(29, 36, 'n') +
          t(102, 86, '生成 HCO₃⁻', green, 13) +
          t(190, 42, '放出 CO₂', red, 13) +
          bottom('设原有 n mol 碳酸钠，按两步完全反应计算')
      )
    case 'C02-2':
      return frame(
        '氯水中的价态分流',
        bead(56, 63, 'Cl₂', green, 27) +
          t(56, 109, '0 价') +
          a(88, 55, 159, 29) +
          a(88, 72, 159, 99) +
          t(198, 33, 'HClO', red, 17) +
          t(198, 105, 'Cl⁻', ink, 17) +
          t(290, 33, '+1 价', red) +
          t(290, 105, '−1 价') +
          a(199, 42, 199, 85, red) +
          t(275, 69, '光照分解', red) +
          bottom('Cl₂ + H₂O ⇌ H⁺ + Cl⁻ + HClO')
      )
    case 'C02-3':
      return frame(
        '从样品质量数到原子',
        t(65, 24, '质量 m') +
          t(180, 24, '物质的量 n') +
          t(294, 24, '分子数 N') +
          t(65, 64, '18 g 水', green, 16) +
          a(102, 59, 140, 59) +
          t(121, 47, '÷ M') +
          t(180, 64, '1 mol', green, 16) +
          a(219, 59, 256, 59) +
          t(238, 47, '× Nᴀ') +
          dot(294, 59, 14, red) +
          dot(276, 71, 9, pale, green) +
          dot(312, 71, 9, pale, green) +
          t(294, 64, 'O', white) +
          t(276, 75, 'H', green, 11) +
          t(312, 75, 'H', green, 11) +
          t(180, 109, '每个 H₂O 有两个 H 和一个 O') +
          bottom('1 mol 水含 2 mol 氢原子和 1 mol 氧原子')
      )
    case 'C02-4':
      return frame(
        '同温同压下比较气体体积',
        many(5, (i) => {
          const x = [12, 65, 140, 242, 295][i]
          return (
            rect(x, 25, 52, 65, i === 2 ? warm : pale, line) +
            many(3, (j) => dot(x + 14 + j * 11, 43 + 14 * j, 4, i === 2 ? red : green))
          )
        }) +
          t(129, 63, '+') +
          a(201, 57, 232, 57) +
          t(64, 113, '2 体积 CO') +
          t(166, 113, '1 体积 O₂') +
          t(294, 113, '2 体积 CO₂') +
          bottom('每格代表等量气体，按完全反应计算')
      )
    case 'C02-5':
      return frame(
        '定容时视线与凹液面最低点齐平',
        flask(70, 15, pale) +
          p('M80 37L163 21M80 37L163 101', line, 1) +
          rect(167, 14, 94, 95, white, line) +
          '<path d="M179 38Q214 82 249 38V108H179Z" fill="' +
          pale +
          '"/>' +
          p('M179 16V107M249 16V107') +
          p('M179 38Q214 82 249 38', green, 2) +
          p('M170 60H258', red) +
          guide('M219 60H329') +
          p('M284 60Q305 40 326 60Q305 80 284 60Z') +
          dot(305, 60, 6, ink) +
          t(302, 95, '平视') +
          bottom('溶质不变时，体积偏大使浓度偏低')
      )
    case 'C03-1':
      return frame(
        '铁离子检验的先后顺序',
        many(2, (i) =>
          shift(
            64 + i * 225,
            9,
            p('M-15 0V78A15 15 0 0 0 15 78V0') +
              '<path d="M-14 37H14V78A14 14 0 0 1 -14 78Z" fill="' +
              (i ? '#d07858' : pale) +
              '"/>'
          )
        ) +
          t(64, 24, 'Fe²⁺', green) +
          t(289, 24, 'Fe³⁺', red) +
          a(102, 55, 251, 55, red) +
          t(176, 42, '氧化，失去 e⁻', red) +
          t(64, 121, '加 SCN⁻ 不显红') +
          t(289, 121, '加 SCN⁻ 显红', red) +
          bottom('先检验原液，再观察氧化前后的变化')
      )
    case 'C03-2':
      return frame(
        '用气体量拆分二元合金',
        rect(21, 20, 81, 82, pale, line) +
          many(16, (i) => dot(34 + 18 * (i % 4), 34 + 18 * (i >> 2), 7, i % 3 === 0 ? red : green)) +
          t(61, 122, '镁铜合金') +
          a(114, 60, 197, 60) +
          t(155, 45, '稀盐酸') +
          cup(212, 17, 124, 86) +
          atomRow(233, 94, 6, red) +
          t(274, 76, 'Mg²⁺', green) +
          dot(228, 47, 5, white, green) +
          dot(253, 28, 4, white, green) +
          dot(238, 15, 3, white, green) +
          t(286, 20, 'H₂ ↑') +
          t(274, 122, '铜留在残渣中', red) +
          bottom('镁与氢气的物质的量之比为 1∶1')
      )
    case 'C04-1':
      return frame(
        '从核素符号读出粒子数',
        t(170, 86, 'X', ink, 53) +
          t(138, 51, 'A', green, 23) +
          t(138, 91, 'Z', red, 23) +
          t(209, 50, 'n+', ink, 20) +
          p('M123 44H89M123 84H89M227 44H262', line, 2) +
          t(56, 49, '质量数', green) +
          t(56, 89, '质子数', red) +
          t(300, 49, '离子电荷') +
          t(180, 120, '中子数 = A − Z', green) +
          bottom('带 n 个单位正电荷时，电子数 = Z − n')
      )
    case 'C04-2':
      return frame(
        '同电子层结构的离子半径变化',
        many(3, (i) => {
          const x = 75 + i * 105
          return (
            dot(x, 58, 40 - i * 7, pale, green) +
            dot(x, 58, 19, white, line) +
            t(x, 63, '+' + (11 + i), red) +
            t(x, 119, ['Na⁺', 'Mg²⁺', 'Al³⁺'][i])
          )
        }) + bottom('均含 10 个电子，核电荷越大，半径越小')
      )
    case 'C04-3':
      return frame(
        '氢氧化钠晶体中的两类作用',
        bead(66, 60, 'Na⁺', red, 27) +
          bead(226, 60, 'O', green, 21) +
          bead(294, 60, 'H', green, 17) +
          p('M247 60H277', green, 3) +
          p('M200 26H191V94H200M317 26H326V94H317') +
          t(335, 31, '−', ink, 18) +
          guide('M96 60H186') +
          t(141, 42, '离子键', red) +
          t(262, 119, '内部为共价键', green) +
          bottom('熔化使离子可以移动，OH⁻ 内的键仍在')
      )

    case 'C05-1':
      return frame(
        'SO₂ 中间价态的两种去向',
        a(24, 87, 338, 87) +
          many(4, (i) => {
            const x = 41 + i * 92
            return (
              t(x, 70, ['H₂S', 'S', 'SO₂', 'SO₄²⁻'][i], i === 2 ? red : ink, 16) +
              dot(x, 87, 4) +
              t(x, 111, ['−2', '0', '+4', '+6'][i])
            )
          }) +
          a(221, 39, 136, 39, green) +
          t(159, 25, '得 4e⁻', green) +
          a(229, 39, 315, 39, red) +
          t(268, 25, '失 2e⁻', red) +
          bottom('硫从 +4 价降低时，SO₂ 作氧化剂')
      )
    case 'C05-2':
      return frame(
        '铜与稀硝酸反应中的氮守恒',
        atomRow(22, 64, 8, green) +
          t(75, 42, '8HNO₃') +
          a(143, 60, 207, 28) +
          a(143, 68, 207, 101) +
          atomRow(223, 28, 6, green) +
          atomRow(223, 101, 2, red) +
          t(271, 52, '3Cu(NO₃)₂') +
          t(288, 106, '2NO', red) +
          bottom('8 个氮中 6 个价态不变，2 个被还原')
      )
    case 'C05-3':
      return frame(
        '铵根与氨的相互转化',
        bead(55, 62, 'NH₄⁺', green, 29) +
          bead(303, 62, 'NH₃', red, 29) +
          a(95, 41, 263, 41, red) +
          t(180, 27, '加浓碱、加热', red) +
          a(263, 83, 95, 83, green) +
          t(180, 108, '吸收 H⁺', green) +
          bottom('用湿润的红色石蕊试纸检验，遇氨变蓝')
      )
    case 'C05-4':
      return frame(
        '单质硅与二氧化硅的局部连接',
        split +
          many(2, (i) => {
            const x = 90 + i * 180
            return shift(
              x,
              61,
              p('M-52 0H52M0 -39V39') +
                bead(0, 0, 'Si') +
                [
                  [-52, 0],
                  [52, 0],
                  [0, -39],
                  [0, 39],
                ]
                  .map(([u, v]) => bead(u, v, i ? 'O' : 'Si', i ? red : green, 13))
                  .join('')
            )
          }) +
          t(90, 143, '晶体硅中 Si 连 4 个 Si') +
          t(267, 143, '石英中 Si 连 4 个 O')
      )
    case 'C06-1':
      return frame(
        '气相反应的断键和成键',
        p('M28 79H108M135 22H225M252 109H332') +
          a(90, 75, 146, 25, red) +
          a(214, 25, 268, 105, green) +
          t(69, 40, '断键吸热', red) +
          t(282, 42, '成键放热', green) +
          t(180, 15, '分散的原子') +
          t(68, 101, '反应物') +
          t(292, 124, '生成物') +
          guide('M111 79H241M111 109H247') +
          a(184, 80, 184, 108, green) +
          t(151, 99, 'ΔH') +
          bottom('成键放热多于断键吸热，反应放热')
      )
    case 'C06-2':
      return frame(
        '锌铜原电池的两条通路',
        cup(23, 43, 314, 77) +
          p('M59 48V22H301V48') +
          a(122, 22, 238, 22, red) +
          t(180, 15, '电子', red) +
          rect(49, 37, 20, 67, line, ink) +
          rect(291, 37, 20, 67, warm, red) +
          t(94, 48, 'Zn') +
          t(267, 48, 'Cu') +
          t(106, 79, 'Zn²⁺') +
          t(251, 79, 'Cu²⁺') +
          a(70, 74, 84, 74) +
          a(273, 74, 289, 74) +
          a(219, 101, 139, 101, green) +
          t(180, 89, 'SO₄²⁻', green) +
          bottom('以 CuSO₄ 为电解质，负极锌失电子')
      )
    case 'C06-3':
      return frame(
        '速率不同，终点相同',
        axes(45, 113, 336, 10) +
          t(29, 17, '量') +
          t(320, 126, '时间') +
          guide('M45 37H321') +
          p('M45 113Q75 37 143 37H320', green, 2.5) +
          p('M45 113Q153 37 277 37H320', red, 2, '6 3') +
          t(96, 28, '较快', green) +
          t(210, 78, '较慢', red) +
          bottom('同样投料，两组最终生成量相同')
      )
    case 'C07-1':
      return frame(
        '乙烯与溴的加成位置',
        t(37, 70, 'CH₂') +
          t(106, 70, 'CH₂') +
          p('M55 62H87M55 70H87', red, 2.5) +
          t(70, 29, 'Br—Br', red) +
          a(70, 35, 70, 54, red) +
          a(143, 65, 212, 65) +
          t(246, 70, 'CH₂') +
          t(315, 70, 'CH₂') +
          p('M264 65H297') +
          p('M246 52V32M315 52V32', red, 2) +
          t(246, 25, 'Br', red) +
          t(315, 25, 'Br', red) +
          t(180, 110, '双键变为单键，两个碳各接一个溴原子') +
          bottom('反应物的原子全部进入同一个产物')
      )
    case 'C07-2':
      return frame(
        '乙酸和乙醇酯化时氧的去向',
        t(57, 41, 'CH₃CO', ink, 17) +
          rect(89, 21, 36, 29, warm) +
          t(107, 41, 'OH', red, 17) +
          t(151, 41, '+') +
          rect(179, 21, 24, 29, warm) +
          t(191, 41, 'H', red, 17) +
          t(215, 41, 'O', green, 17) +
          t(249, 41, 'C₂H₅', ink, 17) +
          a(180, 57, 180, 80) +
          t(94, 105, 'CH₃CO', ink, 17) +
          t(134, 105, 'O', green, 17) +
          t(169, 105, 'C₂H₅', ink, 17) +
          t(217, 105, '+') +
          t(257, 105, 'H₂O', red, 17) +
          bottom('按常规酯化机理，醇的氧留在酯中')
      )
    case 'C07-3':
      return frame(
        '分样检验淀粉及其水解产物',
        t(180, 21, '水解后的样品') +
          a(144, 27, 91, 50) +
          a(216, 27, 269, 50) +
          t(90, 69, '冷却，加碘液') +
          t(270, 69, '中和余酸，检验还原糖') +
          dot(90, 94, 13, '#39467b') +
          dot(270, 94, 13, '#aa461c') +
          t(90, 125, '蓝色提示淀粉残留') +
          t(269, 125, '碱性铜试剂加热后') +
          t(269, 145, '砖红色沉淀为阳性', red)
      )
    case 'C08-1':
      return frame(
        '海盐提纯中的试剂顺序',
        many(3, (i) => {
          const x = 62 + 117 * i
          return (
            t(x, 22, ['BaCl₂', 'Na₂CO₃', '盐酸'][i], green) +
            a(x, 29, x, 52, green) +
            t(x, 71, ['除 SO₄²⁻', '除 Ca²⁺、Ba²⁺', '除 CO₃²⁻'][i]) +
            t(x, 110, ['BaSO₄ ↓', '碳酸盐 ↓', '放出 CO₂'][i], red)
          )
        }) +
          guide('M124 14V119M238 14V119') +
          bottom('本例不含镁，先过滤除沉淀，再加酸')
      )
    case 'C08-2':
      return frame(
        '跟踪每一步的目标元素',
        many(3, (i) => {
          const y = 15 + 39 * i,
            w = [200, 160, 120][i]
          return (
            t(43, y + 18, ['原矿', '浸出液', '成品'][i]) +
            rect(81, y, 200, 24, pale) +
            rect(81, y, w, 24, green) +
            t(313, y + 18, ['100 g', '80 g', '60 g'][i])
          )
        }) + bottom('总回收率 = 80% × 75% = 60%')
      )
    case 'C08-3':
      return frame(
        '按反应式追踪原子的利用',
        rect(40, 17, 280, 32, pale, line) +
          t(180, 39, '反应物总质量 100 份') +
          a(180, 56, 180, 72) +
          rect(40, 80, 196, 32, green) +
          rect(236, 80, 84, 32, warm) +
          t(138, 102, '目标产物 70 份', white) +
          t(278, 102, '副产物 30', red) +
          bottom('原子利用率 70%，按理论反应量计算')
      )
    case 'C09-1':
      return frame(
        '活化能与反应焓变',
        axes(38, 118, 337, 12) +
          t(17, 20, 'H') +
          guide('M46 70H310M46 100H310M46 22H310') +
          p('M42 70H100C138 70 132 22 175 22S221 100 260 100H310', green, 2.4) +
          a(83, 68, 83, 23, red) +
          t(116, 43, '正向', red) +
          a(279, 99, 279, 23, red) +
          t(246, 43, '逆向', red) +
          a(172, 70, 172, 100) +
          t(151, 91, 'ΔH') +
          bottom('正向活化能 − 逆向活化能 = ΔH')
      )
    case 'C09-2':
      return frame(
        '盖斯定律中的两条路径',
        bead(54, 95, 'A') +
          bead(180, 22, 'B') +
          bead(306, 95, 'C') +
          a(72, 84, 160, 32) +
          a(200, 32, 288, 84) +
          a(78, 95, 282, 95, green) +
          t(94, 45, 'ΔH₁') +
          t(266, 45, 'ΔH₂') +
          t(180, 83, 'ΔH₃', green) +
          bottom('ΔH₃ = ΔH₁ + ΔH₂，物态须一致')
      )
    case 'C09-3':
      return frame(
        '放热反应的热量流向',
        rect(18, 13, 123, 104, pale, line, 5) +
          cup(26, 19, 107, 90) +
          rect(77, 7, 6, 77, white, ink) +
          dot(80, 85, 6, red) +
          p('M80 84V35', red, 2) +
          a(57, 94, 57, 54, red) +
          a(104, 94, 104, 54, red) +
          t(241, 32, '溶液吸热', red) +
          t(241, 57, 'q = mcΔT', red, 17) +
          p('M161 72H321', line, 1) +
          t(241, 100, '反应放热量为 q') +
          bottom('忽略容器吸热与散热，反应的 ΔH 为负')
      )

    case 'C10-1':
      return frame(
        '用曲线起点的切线比较初速',
        axes(40, 113, 328, 12) +
          t(28, 22, 'c') +
          t(336, 119, 't') +
          p('M40 113Q80 22 216 22H301', green, 2.4) +
          p('M40 113Q155 39 301 39', red, 2.4) +
          p('M40 113L84 13', green, 1.2, '3 3') +
          p('M40 113L201 10', red, 1.2, '3 3') +
          t(240, 72, '产物浓度') +
          bottom('比较起始斜率时，先检查其他条件是否一致')
      )
    case 'C10-2':
      return frame(
        '三段式示例 · 2A ⇌ B',
        rect(18, 60, 324, 30, pale) +
          ['', '起始量', '变化量', '平衡量']
            .map(
              (q, i) =>
                t(64, 22 + 28 * i, q) +
                t(170, 22 + 28 * i, ['A', 'a', '−2x', 'a − 2x'][i], green) +
                t(282, 22 + 28 * i, ['B', '0', '+x', 'x'][i], red)
            )
            .join('') +
          p('M18 31H342M18 89H342', line, 1) +
          bottom('单位为 mol，A 的转化率为 2x/a')
      )
    case 'C10-3':
      return frame(
        '恒温压缩与恒容加惰性气体',
        split +
          many(2, (i) => {
            const x = 40 + 180 * i
            return (
              shift(x, 9, p('M0 0V85H100V0')) +
              rect(x + 1, 19 + (1 - i) * 29, 98, 9, line, ink) +
              many(6, (j) => dot(x + 20 + 29 * (j % 3), 67 + 16 * (j >= 3 ? 1 : 0), 5)) +
              (i ? atomRow(x + 20, 44, 5, red) : a(x + 50, 10, x + 50, 42, red))
            )
          }) +
          t(90, 118, '压缩后分压升高') +
          t(270, 118, '恒容时原气体分压不变') +
          bottom('比较的是原有气体在瞬间的分压')
      )
    case 'C10-4':
      return frame(
        '放热反应的温度与平衡常数',
        axes(40, 111, 329, 10) +
          t(25, 19, 'K') +
          t(332, 126, 'T') +
          p('M59 20C91 69 157 91 302 99', green, 2.5) +
          dot(96, 57, 4, red) +
          dot(232, 93, 4, red) +
          guide('M96 111V57H40M232 111V93H40') +
          t(96, 125, 'T₁') +
          t(232, 125, 'T₂') +
          t(233, 33, 'ΔH < 0', green, 16) +
          bottom('在图示温度范围内，升温使 K 减小')
      )
    case 'C11-1':
      return frame(
        '稀释弱酸时的两种变化',
        cup(50, 67, 60, 52) +
          cup(219, 2, 113, 117) +
          a(148, 74, 208, 74) +
          t(178, 60, '加水') +
          many(
            2,
            (i) =>
              t(80 + 195 * i, 110, i ? '4HA' : '5HA', ink, 13) +
              t(80 + 195 * i, i ? 54 : 92, i ? '2H⁺ + 2A⁻' : 'H⁺ + A⁻', red, 13)
          ) +
          t(80, 52, '体积 V') +
          t(276, 33, '体积 5V') +
          bottom('示意中 H⁺ 总数加倍，浓度变为原来的 2/5')
      )
    case 'C11-2':
      return frame(
        '醋酸钠水溶液为何显碱性',
        t(180, 26, 'CH₃COONa  →  Na⁺ + CH₃COO⁻') +
          a(258, 36, 91, 62, green) +
          t(97, 84, 'CH₃COO⁻ + H₂O') +
          t(180, 84, '⇌', green, 17) +
          t(240, 84, 'CH₃COOH') +
          t(292, 84, '+') +
          t(320, 84, 'OH⁻', red) +
          p('M303 93H338', red, 2) +
          t(180, 117, '醋酸根从水中结合 H⁺') +
          bottom('水解后 c(OH⁻) > c(H⁺)')
      )
    case 'C11-3':
      return frame(
        'NaA 溶液的两种守恒',
        t(180, 22, '含 A 的微粒总量保持不变') +
          rect(42, 35, 276, 22, pale, line) +
          t(180, 51, 'Na⁺', green) +
          rect(42, 61, 209, 22, pale, line) +
          rect(251, 61, 67, 22, warm, line) +
          t(147, 77, 'A⁻', green) +
          t(285, 77, 'HA', red) +
          t(180, 110, '正电荷总量等于负电荷总量') +
          bottom('c(Na⁺) + c(H⁺) = c(A⁻) + c(OH⁻)')
      )
    case 'C11-4':
      return frame(
        '强碱滴定一元弱酸 · 25 ℃',
        axes(43, 110, 327, 9) +
          t(24, 18, 'pH') +
          t(26, 72, '7') +
          t(302, 125, '碱体积') +
          guide('M43 67H324M206 110V50H43') +
          p('M44 100Q65 86 125 84C201 81 204 74 206 50S224 25 305 21', green, 2.4) +
          dot(206, 50, 4, red) +
          t(265, 54, '计量点', red) +
          t(205, 125, 'V') +
          bottom('计量点溶液呈碱性，选突跃范围内的指示剂')
      )
    case 'C11-5':
      return frame(
        '调 pH 时要同时满足两个限制',
        rect(120, 25, 117, 86, pale) +
          a(26, 91, 331, 91) +
          t(327, 113, 'pH') +
          p('M120 25V100M237 25V100', green, 1.5) +
          dot(120, 91, 4) +
          dot(237, 91, 4, white, green) +
          t(65, 42, '杂质残留') +
          t(66, 65, '过多') +
          t(178, 63, '可选范围', green) +
          t(292, 42, '目标离子') +
          t(292, 65, '开始沉淀') +
          t(120, 119, '下限') +
          t(237, 119, '上限') +
          bottom('下限看杂质残留量，上限看目标离子开始沉淀')
      )
    case 'C12-1':
      return frame(
        '碱性氢氧燃料电池',
        rect(77, 37, 206, 70, pale, line) +
          rect(78, 37, 14, 70, line, ink) +
          rect(268, 37, 14, 70, line, ink) +
          p('M85 36V14H275V36') +
          a(113, 14, 211, 14, red) +
          rect(222, 4, 24, 21, white) +
          t(234, 19, 'e⁻', red) +
          a(22, 71, 74, 71) +
          a(338, 71, 286, 71) +
          t(43, 60, 'H₂') +
          t(317, 60, 'O₂') +
          a(239, 78, 121, 78, green) +
          t(180, 65, 'OH⁻', green) +
          t(85, 124, '负极') +
          t(275, 124, '正极') +
          bottom('负极消耗 OH⁻，正极生成 OH⁻')
      )
    case 'C12-2':
      return frame(
        '锂离子电池内部的迁移方向',
        rect(38, 22, 60, 83, pale, line) +
          rect(262, 22, 60, 83, warm, line) +
          many(4, (i) => p('M47 ' + (34 + 19 * i) + 'h41M272 ' + (34 + 19 * i) + 'h41', line, 3)) +
          a(105, 46, 255, 46, green) +
          a(255, 81, 105, 81, red) +
          t(180, 34, '放电 Li⁺', green) +
          t(180, 105, '充电 Li⁺', red) +
          t(68, 125, '石墨电极') +
          t(292, 125, '正极材料') +
          bottom('充放电时离子在电解质中的迁移方向相反')
      )
    case 'C12-3':
      return frame(
        '通电量分给主反应和副反应',
        t(61, 38, '电量 It') +
          rect(23, 51, 77, 36, pale, line) +
          t(61, 74, 'It / F') +
          a(107, 59, 184, 30, green) +
          a(107, 80, 184, 106, red) +
          t(150, 31, '× η', green) +
          t(265, 35, '析出金属的电子量', green) +
          t(265, 111, '副反应的电子量', red) +
          guide('M186 71H341') +
          bottom('每个金属离子得 z 个电子，n = ηIt / (zF)')
      )
    case 'C12-4':
      return frame(
        '破损镀层与牺牲阳极保护',
        rect(36, 75, 288, 43, line, ink) +
          rect(36, 58, 108, 17, pale, green) +
          rect(216, 58, 108, 17, pale, green) +
          p('M37 49Q168 -13 323 49', line, 2) +
          t(86, 72, 'Zn', green, 13) +
          t(274, 72, 'Zn', green, 13) +
          t(179, 71, 'Fe') +
          a(91, 94, 178, 94, red) +
          t(130, 111, '电子', red) +
          a(91, 56, 91, 36, green) +
          t(133, 43, 'Zn²⁺', green) +
          t(241, 42, '水膜') +
          bottom('锌先被氧化，电子流向裸露的铁')
      )
    case 'C13-1':
      return frame(
        '铁原子与铁离子的轨道排布',
        t(162, 20, '3d') +
          t(295, 20, '4s') +
          ['Fe', 'Fe²⁺', 'Fe³⁺']
            .map(
              (q, i) =>
                t(41, 45 + i * 31, q) +
                many(6, (j) => {
                  const x = 84 + j * 33 + (j === 5 ? 31 : 0)
                  return (
                    rect(x, 27 + 31 * i, 30, 24, j === 5 ? warm : pale, line) +
                    t(
                      x + 15,
                      45 + i * 31,
                      j === 5 ? (i === 0 ? '↑↓' : '') : j === 0 && i < 2 ? '↑↓' : '↑',
                      j === 5 ? red : green,
                      16
                    )
                  )
                })
            )
            .join('') +
          bottom('形成阳离子时，先失去 4s 电子')
      )
    case 'C13-2':
      return frame(
        '由连续电离能的突跃找价电子',
        axes(46, 106, 316, 13) +
          t(57, 17, 'kJ/mol', ink, 12, 'start') +
          [738, 1451, 7733]
            .map(
              (v, i) =>
                rect(77 + 91 * i, 106 - v / 100, 34, v / 100, i === 2 ? red : green) +
                t(94 + 91 * i, 99 - v / 100, v) +
                t(94 + 91 * i, 123, '第' + '一二三'[i] + '次')
            )
            .join('') +
          bottom('Mg 移走两个价电子后，再失电子非常困难')
      )
    case 'C14-1':
      return frame(
        '四个电子域，三种分子形状',
        many(3, (i) =>
          shift(
            61 + i * 119,
            62,
            many(4, (j) => {
              const x = (i === 2 ? [-12, 12, 33, -33] : [0, -36, 36, 4])[j],
                y = (i === 2 ? [-30, -30, 25, 25] : [-38, 17, 17, 31])[j]
              return j < i
                ? dot(x - 3, y, 2.5, red) + dot(x + 4, y, 2.5, red)
                : p('M0 0L' + x + ' ' + y, green, j === 3 ? 4 : 1.6, j === 1 ? '3 3' : 'none') +
                    bead(x, y, 'H', green, 11)
            }) +
              bead(0, 0, ['C', 'N', 'O'][i], green, 13) +
              t(0, 64, ['正四面体', '三角锥形', 'V 形'][i])
          )
        ) + bottom('橙色点对表示孤电子对，构型看原子位置')
      )
    case 'C14-2':
      return frame(
        '乙烯中碳碳双键的两种成键方式',
        many(2, (i) =>
          shift(
            141 + i * 78,
            63,
            '<ellipse cx="0" cy="-25" rx="22" ry="23" fill="' +
              pale +
              '"/><ellipse cx="0" cy="25" rx="22" ry="23" fill="' +
              warm +
              '"/>' +
              t(0, 5, 'C', ink, 17)
          )
        ) +
          p('M152 63H208', ink, 3) +
          p('M141 35H219M141 91H219', green, 4) +
          t(78, 38, 'π 键', green) +
          t(78, 95, 'π 键', green) +
          p('M102 33H135M102 90H135M186 57L255 31', line, 1) +
          t(282, 35, 'σ 键') +
          bottom('轴上一个 σ 键，轴上下共同组成一个 π 键')
      )
    case 'C14-3':
      return frame(
        '键偶极的方向与分子极性',
        split +
          bead(90, 54, 'C') +
          bead(31, 54, 'O', red) +
          bead(149, 54, 'O', red) +
          a(72, 54, 49, 54, red) +
          a(108, 54, 131, 54, red) +
          bead(270, 40, 'O', red) +
          bead(223, 78, 'H') +
          bead(317, 78, 'H') +
          a(236, 66, 256, 50, red) +
          a(304, 66, 284, 50, red) +
          t(90, 118, 'CO₂ 方向相反') +
          t(270, 118, 'H₂O 形成夹角') +
          bottom('箭头指向偏负端，合成后看能否抵消')
      )

    case 'C15-1':
      return frame(
        '氯化钠晶体与熔体的离子运动',
        split +
          many(2, (i) =>
            many(12, (j) => {
              const x = 39 + 180 * i + (j % 4) * 34 + (i ? Math.sin(j) * 9 : 0),
                y = 26 + (j >> 2) * 32 + (i ? Math.cos(j) * 5 : 0)
              return bead(x, y, (j + (j >> 2)) % 2 ? '−' : '+', (j + (j >> 2)) % 2 ? red : green, 10)
            })
          ) +
          t(90, 123, '固态 · 位置受限') +
          t(270, 123, '熔融 · 可以迁移') +
          bottom('离子能否定向移动决定能否导电')
      )
    case 'C15-2':
      return frame(
        '立方晶胞的位置与分摊系数',
        cube(corners() + dot(39.5, 39.5, 6, red) + dot(79, 39.5, 5, ink) + dot(58.5, 27.5, 5, white, green)) +
          ['顶点', '棱上', '面上', '体内']
            .map(
              (v, i) =>
                dot(210, 26 + 29 * i, 5, [green, ink, red, white][i], i === 3 ? green : 'none') +
                t(247, 31 + 29 * i, v) +
                t(309, 31 + 29 * i, ['1/8', '1/4', '1/2', '1'][i])
            )
            .join('') +
          bottom('先数图中有几个，再乘所占份额')
      )
    case 'C15-3':
      return frame(
        '晶胞密度与空位的关系',
        cube(corners() + dot(58, 27, 10, white, red) + p('M52 21L64 33M52 33L64 21', red)) +
          p('M125 65L196 40', red, 1) +
          t(239, 43, '未占位', red) +
          t(257, 78, 'ρ = m / a³', ink, 18) +
          t(257, 106, 'a 为晶胞边长') +
          bottom('在边长不变时，出现空位会降低晶胞质量')
      )
    case 'C15-4':
      return frame(
        '面心立方晶胞的一个面',
        rect(33, 14, 105, 105, white, ink, 0) +
          many(4, (i) => dot(33 + 105 * (i % 2), 14 + 105 * (i >> 1), 4, green)) +
          dot(85.5, 66.5, 37.12, pale, green) +
          p(
            'M33 51A37 37 0 0 0 70 14M101 119A37 37 0 0 1 138 82M101 14A37 37 0 0 0 138 51M33 82A37 37 0 0 1 70 119',
            green
          ) +
          p('M33 14L138 119', red, 2) +
          t(17, 72, 'a') +
          t(87, 137, 'a') +
          t(252, 39, '面对角线', red) +
          t(252, 68, '√2 a = 4r', ink, 18) +
          t(252, 101, '最近邻距离为 2r')
      )
    case 'C15-5':
      return frame(
        '银氨配离子的内界与外界',
        p('M40 27H28V89H40M232 27H244V89H232') +
          t(254, 30, '+', ink, 18) +
          t(64, 63, 'H₃N', green, 18) +
          t(136, 63, 'Ag', ink, 18) +
          t(208, 63, 'NH₃', green, 18) +
          a(86, 58, 118, 58, green) +
          a(187, 58, 154, 58, green) +
          t(304, 63, 'NO₃⁻', red, 18) +
          t(136, 113, '内部两个 N 提供孤电子对') +
          t(304, 113, '外界离子', red) +
          bottom('Ag⁺ 的配位数为 2，配离子呈直线形')
      )
    case 'C16-1':
      return frame(
        '完全燃烧后的元素追踪',
        bead(51, 29, 'C') +
          bead(51, 73, 'H') +
          bead(51, 117, 'O', red) +
          a(73, 29, 154, 29, green) +
          a(73, 73, 154, 73, green) +
          t(189, 34, 'CO₂') +
          t(189, 78, 'H₂O') +
          t(279, 34, 'n(C) = n(CO₂)') +
          t(279, 78, 'n(H) = 2n(H₂O)') +
          t(208, 121, 'm(O) = m(样品) − m(C) − m(H)', red) +
          bottom('仅适用于样品中只有碳、氢、氧的情况')
      )
    case 'C16-2':
      return frame(
        '等效氢与核磁共振氢谱示例',
        t(58, 30, 'CH₃', green, 18) +
          t(119, 30, 'O', ink, 18) +
          t(181, 30, 'CH₃', green, 18) +
          p('M79 24H105M132 24H160') +
          t(277, 28, '两组甲基等效') +
          a(329, 109, 28, 109) +
          p('M32 108H156L161 49L166 108H326', green, 2) +
          t(207, 63, '一组峰', green) +
          t(62, 125, 'δ / ppm') +
          bottom('二甲醚中六个氢处于同一化学环境')
      )
    case 'C16-3':
      return frame(
        '分液时先分清哪一层是目标层',
        shift(
          82,
          10,
          '<path d="M-40 34H40L21 68H-21Z" fill="' +
            warm +
            '"/><path d="M-21 68H21L4 91H-4Z" fill="' +
            pale +
            '"/>' +
            p('M-12 0V13Q-55 20 -32 51L-4 91V113M12 0V13Q55 20 32 51L4 91V113M-13 98H13') +
            p('M-20 68H20', green)
        ) +
          p('M101 47H165M89 85H165', line) +
          t(249, 51, '上层从上口倒出', red) +
          t(249, 89, '下层从下口放出', green) +
          bottom('先按密度或加水试验确定水层位置')
      )
    case 'C17-1':
      return frame(
        '2-甲基丙烷的一氯代物计数',
        t(83, 80, 'CH') +
          t(27, 80, 'CH₃', green) +
          t(139, 80, 'CH₃', green) +
          t(83, 25, 'CH₃', green) +
          p('M45 75H69M98 75H121M83 34V61') +
          dot(89, 89, 3, red) +
          t(259, 36, '三组甲基等效', green) +
          t(259, 65, '甲基氢共 9 个') +
          t(259, 94, '中心碳上另有 1 个氢', red) +
          bottom('分成两类氢，得到两种连接方式')
      )
    case 'C17-2':
      return frame(
        '由羰基片段还原碳碳双键',
        t(86, 34, 'R₂C', ink, 18) +
          t(131, 34, 'O', red, 18) +
          t(230, 34, 'O', red, 18) +
          t(279, 34, 'CR′₂', ink, 18) +
          p('M105 25H120M105 32H120M241 25H258M241 32H258', red) +
          t(180, 34, '+') +
          a(86, 46, 144, 84) +
          a(279, 46, 216, 84) +
          t(139, 106, 'R₂C', ink, 18) +
          t(224, 106, 'CR′₂', ink, 18) +
          p('M159 96H201M159 103H201', green, 2.3) +
          bottom('题设断裂得到酮时，保留两侧原有基团')
      )
    case 'C17-3':
      return frame(
        '甲苯溴代的两种位置',
        benzene(90, 54) +
          benzene(269, 54) +
          split +
          p('M114 54H128M293 54H307') +
          t(147, 59, 'CH₃') +
          t(326, 59, 'CH₃', red) +
          dot(102, 33, 4, red) +
          dot(66, 54, 4, red) +
          dot(102, 75, 4, red) +
          t(90, 111, 'Br₂、铁催化') +
          t(270, 111, 'Br₂、光照') +
          t(90, 140, '环上以邻、对位为主', red) +
          t(270, 140, '取代侧链氢', red)
      )
    case 'C18-1':
      return frame(
        '溴乙烷与 NaOH 的反应分支',
        t(80, 67, 'CH₃CH₂Br', ink, 18) +
          a(139, 53, 239, 26, green) +
          a(139, 72, 239, 102, red) +
          t(164, 24, '水溶液', green) +
          t(164, 107, '醇溶液', red) +
          t(293, 31, 'CH₃CH₂OH', green, 16) +
          t(293, 107, 'CH₂=CH₂', red, 16) +
          bottom('均需加热，消去时相邻碳必须有氢')
      )
    case 'C18-2':
      return frame(
        '看羟基是否直接连接苯环',
        split +
          benzene(54, 53) +
          p('M78 53H107') +
          t(126, 58, 'OH', red, 17) +
          benzene(224, 53) +
          p('M248 53H264M298 53H314') +
          t(281, 58, 'CH₂', green) +
          t(330, 58, 'OH', red, 17) +
          t(90, 105, '苯酚') +
          t(270, 105, '苯甲醇') +
          t(90, 137, '可与 NaOH 反应', green) +
          t(270, 137, '通常不与 NaOH 反应')
      )
    case 'C18-3':
      return frame(
        '普通醛基氧化到羧酸盐',
        t(60, 45, 'R—CHO', ink, 18) +
          a(108, 40, 244, 40) +
          t(298, 45, 'R—COO⁻', ink, 18) +
          t(180, 25, '失 2e⁻', red) +
          a(180, 47, 180, 87, red) +
          t(59, 107, '2Ag⁺', green, 18) +
          a(108, 102, 244, 102, green) +
          t(297, 107, '2Ag', green, 18) +
          bottom('只计一个普通醛基，甲醛的进一步氧化另算')
      )
    case 'C18-4':
      return frame(
        '乙酸苯酯水解后的两次耗碱',
        t(113, 35, 'CH₃CO', ink, 17) +
          t(174, 35, 'O', red, 17) +
          p('M143 29H162M186 29H205') +
          benzene(229, 29) +
          p('M153 10V48', red, 1.5, '3 3') +
          a(137, 52, 91, 80) +
          a(190, 52, 269, 80) +
          t(90, 102, 'CH₃COO⁻') +
          t(269, 102, 'C₆H₅OH → C₆H₅O⁻', red) +
          t(90, 134, '酯水解耗 1 份碱', green) +
          t(269, 134, '酚再耗 1 份碱', red)
      )
    case 'C18-5':
      return frame(
        '逆推酯的两种原料',
        rect(90, 15, 86, 31, pale) +
          rect(178, 15, 88, 31, warm) +
          t(133, 36, 'CH₃CO', green, 17) +
          t(222, 36, 'OCH₃', red, 17) +
          p('M164 30H193') +
          p('M177 7V55', ink, 1.2, '3 3') +
          a(129, 51, 85, 83, green) +
          a(227, 51, 271, 83, red) +
          t(84, 107, 'CH₃COOH', green, 17) +
          t(270, 107, 'HOCH₃', red, 17) +
          bottom('沿酰氧键逆切，左端补 OH，右端补 H')
      )

    case 'C19-1':
      return frame(
        '淀粉水解为什么会增重',
        rect(30, 19, 270, 32, pale, line) +
          rect(300, 19, 30, 32, warm, line) +
          t(165, 40, '链节 C₆H₁₀O₅ · 162 g', green) +
          t(315, 40, '18', red) +
          t(314, 71, '水 / g', red) +
          a(180, 58, 180, 80) +
          rect(30, 87, 300, 32, green) +
          t(180, 109, '葡萄糖 C₆H₁₂O₆ · 180 g', white) +
          bottom('按链节计算，每 162 g 淀粉结合 18 g 水')
      )
    case 'C19-2':
      return frame(
        '肽链首尾相连时增加一个肽键',
        split +
          p('M27 56H153M233 26H301V91H233Z', green, 3) +
          p('M233 26V91', red, 3) +
          many(
            4,
            (i) =>
              bead(27 + 42 * i, 56, i + 1) + bead(233 + 68 * (i % 2), 26 + 65 * (i >> 1), [1, 2, 4, 3][i])
          ) +
          t(90, 131, '直链四肽 · 3 个键') +
          t(269, 131, '环状四肽 · 4 个键')
      )
    case 'C19-3':
      return frame(
        '双链 DNA 中的互补配对',
        p('M32 19H328M32 111H328', ink, 2) +
          many(6, (i) => {
            const x = 55 + i * 50,
              b = 'ACTGCA'[i],
              c = 'TGACGT'[i],
              color = 'AT'.includes(b) ? green : red
            return (
              p('M' + x + ' 19v10M' + x + ' 101v10') +
              many(color === green ? 2 : 3, (j) => p('M' + (x + (j - 1) * 5) + ' 56v18', color, 1.1, '3 3')) +
              bead(x, 41, b, color, 13) +
              bead(x, 89, c, color, 13)
            )
          }) +
          bottom('A 与 T 形成两个氢键，G 与 C 形成三个氢键')
      )
    case 'C20-1':
      return frame(
        '从聚丙烯链节找回丙烯',
        t(69, 54, 'CH₂') +
          t(128, 54, 'CH') +
          p('M24 49H51M87 49H113M142 49H168M128 62V83') +
          t(128, 103, 'CH₃', green) +
          p('M47 23H39V115H47M144 23H152V115H144') +
          t(162, 119, 'n') +
          a(177, 49, 220, 49, red) +
          t(246, 54, 'CH₂') +
          t(312, 54, 'CH') +
          p('M264 46H296M264 53H296', red, 2) +
          p('M312 62V83') +
          t(312, 103, 'CH₃', green) +
          bottom('甲基留在原碳上，两个主链碳恢复双键')
      )
    case 'C20-2':
      return frame(
        '羟基酸缩聚形成一条直链',
        many(4, (i) => rect(38 + i * 80, 22, 43, 40, pale, line) + t(59 + i * 80, 48, 'R', green, 17)) +
          many(
            3,
            (i) =>
              p('M' + (81 + 80 * i) + ' 42h37', red, 3) +
              a(99 + i * 80, 52, 99 + i * 80, 78, red) +
              t(99 + i * 80, 101, 'H₂O', red)
          ) +
          t(22, 47, 'H') +
          t(337, 47, 'OH') +
          bottom('示意每块为一个残基，4 个单体脱 3 个水')
      )
    case 'C21-1':
      return frame(
        '区分原盐回收量与产品总量',
        t(58, 32, '原 NaCl') +
          rect(110, 12, 200, 29, pale, line) +
          t(210, 32, '20 g', green) +
          t(58, 83, '所得 NaCl') +
          rect(110, 63, 170, 29, green) +
          rect(280, 63, 30, 29, warm, red) +
          t(195, 83, '原有 17 g', white) +
          t(295, 83, '3 g', red) +
          t(272, 114, '除杂反应新生成', red) +
          bottom('原 NaCl 回收率为 17/20 = 85%')
      )
    case 'C22-1':
      return frame(
        '复用次数与累计排放',
        axes(38, 112, 332, 9) +
          t(61, 18, '排放量', ink, 13, 'start') +
          t(316, 125, '次数') +
          p('M38 112L308 13', red, 2.2) +
          p('M38 64L308 46', green, 2.2) +
          dot(198, 53.33, 4, ink) +
          guide('M198 54V112') +
          t(225, 26, '一次性', red) +
          t(273, 77, '复用', green) +
          t(198, 125, '持平') +
          bottom('复用方案有固定排放，但每次增加量较少')
      )
    case 'C23-1':
      return frame(
        '吸附前后的质量去向',
        cup(24, 12, 107, 103) +
          cup(229, 12, 107, 103) +
          many(9, (i) => dot(51 + (i % 3) * 26, 42 + Math.floor(i / 3) * 23, 4, red)) +
          a(144, 55, 216, 55) +
          t(180, 43, '吸附') +
          rect(238, 83, 89, 24, line, ink) +
          atomRow(245, 82, 6, red) +
          dot(251, 53, 4, red) +
          dot(285, 42, 4, red) +
          dot(314, 61, 4, red) +
          bottom('溶液少了六个粒子，吸附材料上多了六个')
      )
    case 'C24-1':
      return frame(
        '浸出率只跟踪目标元素',
        rect(18, 20, 97, 87, pale, line) +
          many(12, (i) => dot(36 + 20 * (i % 4), 39 + 23 * (i >> 2), 6, i < 8 ? green : line)) +
          a(130, 49, 216, 30) +
          a(130, 78, 216, 98) +
          t(175, 67, '浸出过滤') +
          atomRow(236, 29, 6, green) +
          t(280, 54, '液相') +
          atomRow(236, 95, 2, green) +
          atomRow(266, 95, 4, line) +
          t(280, 118, '固相') +
          bottom('绿色为目标元素，浸出率为 6/8 = 75%')
      )
    case 'C24-2':
      return frame(
        '两种检验应分别从哪里取样',
        split +
          cup(19, 8, 100, 83) +
          atomRow(28, 84, 6, red) +
          a(69, 41, 142, 41, green) +
          t(95, 111, '取澄清上层液') +
          p('M221 11L260 53V69M305 11L268 53V69') +
          p('M233 23H293L264 47Z', red, 1.7) +
          cup(223, 80, 82, 25) +
          dot(264, 77, 4) +
          t(90, 138, '判断沉淀是否完全', green) +
          t(267, 123, '取末次洗液') +
          t(267, 144, '判断是否洗净', green)
      )
    case 'C24-3':
      return frame(
        '水合盐析晶时两部分都减少',
        t(73, 24, '溶液中的盐') +
          t(280, 24, '溶液中的水') +
          rect(26, 35, 95, 20, pale, line) +
          rect(211, 35, 138, 20, pale, line) +
          rect(82, 35, 39, 20, warm, red) +
          rect(211, 35, 33, 20, warm, red) +
          a(102, 61, 142, 88, red) +
          a(228, 61, 203, 88, red) +
          t(174, 107, 'CuSO₄·5H₂O', red, 17) +
          bottom('每析出 1 mol 晶体，盐减少 1 mol，水减少 5 mol')
      )
    case 'C25-1':
      return frame(
        '增重法测 CO₂ 的气路功能',
        a(14, 62, 342, 62, green) +
          many(3, (i) => {
            const x = 74 + 106 * i
            return (
              rect(x - 33, 30, 66, 64, i === 1 ? warm : pale, i === 1 ? red : green) +
              t(x, 66, ['干燥', '吸收', '防护'][i], i === 1 ? red : green) +
              t(x, 116, ['除水', '记录增重', '隔离空气'][i])
            )
          }) +
          t(180, 20, '只称中间一段', red) +
          bottom('干燥剂应能吸水，且不消耗 CO₂')
      )
    case 'C25-2':
      return frame(
        '滴定后从一小份换算到全样',
        flask(62, 9, pale) +
          t(62, 120, '总量 100 mL') +
          a(112, 44, 243, 44, green) +
          t(177, 31, '移取 25 mL', green) +
          a(243, 80, 112, 80, red) +
          t(177, 105, '结果乘 4', red) +
          p('M279 20V40L250 87Q243 100 256 100H326Q339 100 332 87L303 40V20') +
          p('M261 73H322', green) +
          t(291, 121, '滴定小份') +
          bottom('定容后需混匀，各份浓度才能相同')
      )
    case 'C25-3':
      return frame(
        '比较达到同一产量所需的时间',
        axes(39, 111, 332, 10) +
          t(58, 16, '气体体积', ink, 13, 'start') +
          t(321, 125, '时间') +
          p('M39 111L161 24', green, 2.4) +
          p('M39 111L318 26', red, 2.4) +
          guide('M39 53H301M120 53V111M229 53V111') +
          dot(120, 53, 4, green) +
          dot(229, 53, 4, red) +
          t(120, 125, 't₁', green) +
          t(229, 125, 't₂', red) +
          t(22, 58, 'V') +
          bottom('气体测量条件相同时，平均产气速率之比为 t₂/t₁')
      )
    case 'C26-1':
      return frame(
        '阳离子空位与电荷补偿示意',
        many(2, (i) => many(4, (j) => bead(35 + j * 44, 34 + i * 63, i ? '2−' : '2+', i ? green : red, 17))) +
          a(194, 65, 222, 65) +
          t(274, 26, '移走 1 个二价') +
          t(274, 46, '阳离子', red) +
          p('M235 60H326', line) +
          t(274, 86, '另有 2 个阳离子') +
          t(274, 108, '从 +2 升至 +3', red) +
          bottom('负电荷不变，缺少的两份正电荷由变价补足')
      )
    case 'C26-2':
      return frame(
        '催化剂改变速率与达到平衡的时间',
        axes(41, 110, 331, 14) +
          t(57, 19, '转化率', ink, 13, 'start') +
          t(320, 125, '时间') +
          guide('M41 35H327') +
          p('M41 110Q68 35 145 35H317', green, 2.3) +
          p('M41 110Q184 35 283 35H317', red, 2.2, '5 4') +
          t(130, 25, '催化', green) +
          t(237, 83, '未催化', red) +
          t(257, 24, '同一平衡值') +
          bottom('在同温、同投料和相同容器中比较')
      )
    default:
      return ''
  }
}
;
// concepts-physics.js
'use strict'
// Skill-level diagrams are independent of the numbers and labels used in exercises.
function conceptPhysics(s) {
  const ink = '#1b3536',
    teal = '#106a60',
    rust = '#a84625',
    soft = '#e5f4ef',
    warm = '#fbece2',
    gray = '#69847f',
    white = '#fff'
  const path = (d, c = ink, w = 1.6, f = 'none', dash = 'none') =>
    `<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${dash}"/>`
  const grid = (d) => path(d, gray, 1.1, 'none', '4 4')
  const rect = (x, y, w, h, f = soft, c = teal, r = 2) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${c}" stroke-width="1.4" rx="${r}"/>`
  const ball = (x, y, r = 3, f = rust, c = f) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${c}" stroke-width="1.5"/>`
  const txt = (x, y, l, c = ink, z = 13, a = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${z}" fill="${c}">${l}</text>`
  const rep = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
  const arr = (x, y, u, v, c = ink, w = 1.8) =>
    path(`M${x} ${y}L${u} ${v}`, c, w) +
    `<path transform="translate(${u} ${v}) rotate(${(Math.atan2(v - y, u - x) * 180) / Math.PI})" d="M-7 -3.5L1 0L-7 3.5Z" fill="${c}"/>`
  const vec = (x, y, u, v, label, tx, ty, c = teal) => arr(x, y, u, v, c, 2.3) + txt(tx, ty, label, c)
  const dim = (x, y, u, l) =>
    path(`M${x} ${y - 4}v8m0 -4H${u}m0 -4v8`, gray, 1.2) + txt((x + u) / 2, y + 17, l)
  const axes = (a, b, x = 43, y = 107) =>
    arr(x, 121, x, 11) + arr(15, y, 309, y) + txt(x - 12, 17, a) + txt(315, y + 6, b)
  const base = (x, y, u) =>
    path(`M${x} ${y}H${u}`) +
    rep(Math.floor((u - x) / 10), (i) => path(`M${x + 9 + 10 * i} ${y}l-5 5`, gray, 1))
  const coil = (x, y, u) =>
    path(
      'M' + x + ' ' + y + rep(8, (i) => `l${(u - x) / 32} -7l${(u - x) / 16} 14l${(u - x) / 32} -7`),
      ink,
      1.5
    )
  const charge = (x, y, sign = '+') =>
    ball(x, y, 11, sign === '+' ? warm : soft, sign === '+' ? rust : teal) +
    txt(x, y + 5, sign, sign === '+' ? rust : teal, 16)
  const crosses = (x, y, n, m = 3, dx = 35, dy = 33) =>
    rep(n * m, (i) =>
      path(`M${x + dx * (i % n) - 3} ${y + Math.floor(i / n) * dy - 3}l6 6m-6 0l6 -6`, gray, 1.1)
    )
  const meter = (x, y, l) => ball(x, y, 12, white, teal) + txt(x, y + 5, l, teal)
  const res = (x, y, l) => rect(x - 23, y - 8, 46, 16) + txt(x, y - 15, l, teal)
  const plot = (x, u, fn, c = teal) =>
    path(
      'M' + x + ' ' + fn(x) + rep(u - x, (i) => 'L' + (x + i + 1) + ' ' + fn(x + i + 1).toFixed(2)),
      c,
      2.3
    )
  const box = (x, y, w, h, l, f = soft, c = teal) =>
    rect(x, y, w, h, f, c, 4) + txt(x + w / 2, y + h / 2 + 4, l, c)
  const fig = (title, body, note) =>
    `<figure class="physics-fig concept-physics" style="width:100%;max-width:480px;margin:14px auto;border:1px solid #dbe8e4;border-radius:10px;overflow:hidden;background:#fff;color:${ink};box-sizing:border-box"><figcaption style="padding:9px 12px 3px;font:600 13px/1.5 system-ui,sans-serif;text-align:left"><span style="color:${teal}">知识图解</span> · ${title}</figcaption><svg role="img" aria-label="${title}。${note}" viewBox="0 0 330 136" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:auto;font-family:system-ui,sans-serif">${body}</svg><div style="padding:7px 12px;background:#f2f8f6;font:normal 13px/1.6 system-ui,sans-serif;text-align:left">${note}</div></figure>`
  switch (s.id) {
    case 'P01-1':
      return fig(
        '路径与位移',
        path('M38 91L111 26H234L279 91', teal, 3) +
          arr(74, 59, 94, 41, teal) +
          arr(149, 26, 189, 26, teal) +
          arr(255, 56, 269, 77, teal) +
          txt(174, 16, '走过的路径', teal) +
          vec(38, 91, 279, 91, '位移', 158, 82, rust) +
          ball(38, 91) +
          ball(279, 91) +
          txt(38, 115, '起点') +
          txt(279, 115, '终点'),
        '路程沿实际路径累加。位移只连起点和终点，箭头给出方向。'
      )
    case 'P01-2':
      return fig(
        '同一条速度图的两种读法',
        path('M43 107V84L253 26V107Z', 'none', 0, soft) +
          axes('v', 't') +
          grid('M43 84H253V26') +
          path('M43 84L253 26', teal, 2.6) +
          txt(136, 32, '斜率给加速度', teal) +
          txt(160, 100, '面积给位移', teal) +
          txt(277, 60, 'Δv', rust) +
          txt(148, 124, 'Δt') +
          path('M253 84V26', rust, 2),
        '速度图向上倾斜，说明加速度为正。本图速度也为正，物体越来越快。'
      )
    case 'P02-1':
      return fig(
        '等时纸带与中间速度',
        rect(13, 48, 303, 29, soft, gray) +
          [26, 55, 98, 155, 226, 311].map((x, i) => ball(x, 62, 3, i === 3 ? rust : teal)).join('') +
          txt(98, 39, 'A') +
          txt(155, 39, 'B', rust) +
          txt(226, 39, 'C') +
          dim(98, 90, 155, 'T') +
          dim(155, 90, 226, 'T') +
          txt(155, 127, 'vB = AC / (2T)', rust),
        '匀变速运动中，B 是时间中点。即使 AB 与 BC 不等长，也能由 AC 求出 B 点的速度。'
      )
    case 'P02-2':
      return fig(
        '何时两车最接近',
        path('M43 17L182 68H43Z', 'none', 0, warm) +
          axes('v', 't') +
          path('M43 68H294', teal, 2.5) +
          path('M43 17L275 102', rust, 2.5) +
          grid('M182 68V107') +
          ball(182, 68) +
          txt(225, 42, '后车减速', rust) +
          txt(264, 61, '前车匀速', teal) +
          txt(83, 58, '缩短量', rust) +
          txt(182, 123, '同速时刻'),
        '若此前一直未追上，后车速度降到与前车相等的瞬间，两车间距最小。橙色面积是此前缩短的间距。'
      )
    case 'P02-3':
      return fig(
        '竖直上抛的速度过零',
        axes('v', 't', 40, 65) +
          path('M40 14L280 116', teal, 2.6) +
          ball(160, 65) +
          txt(159, 27, '最高点', rust) +
          grid('M160 34V59') +
          txt(68, 55, '上升', teal) +
          txt(255, 86, '下降', teal) +
          txt(91, 108, '斜率 = −g', rust),
        '直线过零表示速度换向。斜率始终相同，重力加速度也始终向下。'
      )
    case 'P03-1':
      return fig(
        '一对力作用在不同物体上',
        rect(77, 47, 167, 30) +
          txt(104, 67, '书', teal) +
          rect(46, 77, 230, 13, warm, rust) +
          path('M62 90V126M260 90V126', ink, 4) +
          vec(150, 77, 150, 28, '桌对书', 110, 30) +
          vec(180, 77, 180, 126, '书对桌', 218, 122, rust) +
          ball(150, 77, 2, teal) +
          ball(180, 77, 2),
        '以接触面为起点，两个箭头分开画以便辨认。研究书时只计入向上的支持力和书自身的重力。'
      )
    case 'P03-2':
      return fig(
        '静摩擦怎样过渡到滑动摩擦',
        axes('f', '') +
          txt(285, 127, '推力') +
          path('M43 107L159 29', teal, 2.7) +
          ball(159, 29) +
          grid('M159 29V58M43 29H159M43 58H159') +
          ball(159, 58, 3, white, teal) +
          path('M163 58H289', rust, 2.7) +
          txt(92, 21, '最大静摩擦', teal) +
          txt(94, 99, '静止', teal) +
          txt(229, 49, '滑动后', rust),
        '示例取最大静摩擦力大于滑动摩擦力。水平推力缓慢增大，滑动后按 μN 计算。'
      )
    case 'P03-3':
      return fig(
        '对称悬绳怎样承重',
        path('M36 15L164 79L292 15', gray, 2) +
          vec(164, 79, 116, 55, 'T', 95, 63) +
          vec(164, 79, 212, 55, 'T', 233, 63) +
          grid('M116 55H212M164 79V22') +
          vec(164, 79, 164, 127, '重力', 194, 120, rust) +
          ball(164, 79, 5) +
          txt(164, 15, '水平分量抵消', teal),
        '每根绳只能用张力的竖直分量托住重物。绳越平，要产生相同竖直分量所需的张力越大。'
      )
    case 'P04-1':
      return fig(
        '把力合成后再求加速度',
        base(26, 92, 305) +
          box(123, 47, 75, 45, 'm') +
          vec(123, 68, 79, 68, '阻力 f', 85, 56, rust) +
          vec(198, 68, 288, 68, '拉力 F', 247, 56) +
          vec(140, 26, 186, 26, 'a', 204, 30) +
          txt(166, 121, '水平合力 F − f = ma'),
        '只画水平方向。左右两个力都作用在车上，加速度由它们的合力决定。'
      )
    case 'P04-2':
      return fig(
        '秤测出的是支持力',
        rect(59, 15, 120, 101, white, gray) +
          rect(81, 101, 75, 13, soft, teal) +
          ball(118, 101, 5) +
          vec(118, 101, 118, 24, 'N', 136, 34) +
          vec(118, 101, 118, 131, 'mg', 143, 128, rust) +
          vec(217, 91, 217, 32, 'a 向上', 254, 44) +
          txt(254, 106, 'N > mg', teal),
        '示意电梯加速度向上。此时无论电梯在上升还是下降，秤受到的压力都大于人的重力。'
      )
    case 'P04-3':
      return fig(
        '匀速传送带上的慢箱子',
        axes('v', 't') +
          path('M43 36H286', gray, 2) +
          path('M43 107L157 36H286', teal, 2.8) +
          grid('M157 36V107') +
          ball(157, 36) +
          txt(88, 26, '带速') +
          txt(224, 25, '与带同速', teal) +
          txt(97, 92, '加速', teal) +
          txt(157, 123, '临界时刻', rust),
        '箱子由静止放上足够长的水平带。速度图下的面积给箱子对地的位移，两图之间的面积给相对滑动距离。'
      )
    case 'P04-4':
      return fig(
        '先看整体，再看上层',
        base(21, 99, 301) +
          box(50, 68, 181, 31, '木板 M') +
          box(112, 33, 61, 35, 'm') +
          vec(231, 84, 297, 84, '拉力 F', 263, 72) +
          vec(173, 50, 211, 50, '静摩擦', 215, 37, rust) +
          vec(118, 16, 167, 16, '共同 a', 202, 20) +
          txt(163, 124, '上层所需摩擦力 = ma', rust),
        '地面光滑，图中橙色箭头只表示上层受力。若所需摩擦超过上限，两个物体就要分开算加速度。'
      )
    case 'P05-1':
      return fig(
        '船对岸的速度怎样合成',
        rect(15, 17, 301, 102, soft, 'none') +
          path('M15 17H316M15 119H316', gray, 2) +
          vec(105, 112, 105, 30, '船对水', 72, 74) +
          vec(105, 30, 187, 30, '水对岸', 225, 35, rust) +
          vec(105, 112, 187, 30, '船对岸', 218, 84, ink) +
          grid('M187 30V112H105') +
          ball(105, 112),
        '首尾相接的两支箭头表示分速度。合速度指向下游，过河时间则由垂直河岸的分量决定。'
      )
    case 'P05-2':
      return fig(
        '同一时刻看两个方向',
        path('M15 24H46V117H306', ink) +
          plot(46, 286, (x) => 24 + 93 * ((x - 46) / 240) ** 2) +
          rep(
            5,
            (i) =>
              grid(`M${46 + i * 60} 24V${24 + (93 * i * i) / 16}H46`) +
              ball(46 + i * 60, 24 + (93 * i * i) / 16)
          ) +
          vec(46, 24, 114, 24, 'v₀', 87, 15) +
          txt(205, 19, '每隔 T 标一点') +
          txt(147, 103, '竖直落差逐段增大', teal),
        '忽略空气阻力。相同时间内水平方向走过相同距离，竖直方向按自由落体规律下落。'
      )
    case 'P05-3':
      return fig(
        '斜抛全过程的速度分量',
        plot(37, 293, (x) => 110 - 76 * (1 - ((x - 165) / 128) ** 2)) +
          base(20, 110, 306) +
          [85, 165, 245]
            .map((x, i) => {
              const y = 34 + 76 * (((i - 1) * 80) / 128) ** 2,
                d = (i - 1) * 23.75
              return (
                ball(x, y) +
                arr(x, y, x + 32, y, teal) +
                (!d ? '' : arr(x + 32, y, x + 32, y + d, rust) + arr(x, y, x + 32, y + d))
              )
            })
            .join('') +
          txt(177, 20, '顶点只有水平速度', teal) +
          txt(161, 127, '竖直分速度由正变负', rust),
        '绿色水平分量大小相同。橙色竖直分量每秒减少 g，黑色箭头表示合速度。'
      )
    case 'P06-1':
      return fig(
        '皮带连接两轮的共同量',
        ball(79, 69, 25, soft, teal) +
          ball(242, 69, 48, soft, teal) +
          path('M75.5 44.3L235.2 21.5M75.5 93.7L235.2 116.5', ink, 2.5) +
          ball(79, 69) +
          ball(242, 69) +
          vec(75.5, 44.3, 127, 37, 'v', 113, 26) +
          vec(235, 21.5, 286.5, 14.2, 'v', 303, 19) +
          txt(78, 112, '小轮角速度大') +
          txt(242, 87, '大轮', teal),
        '皮带不打滑，两处轮缘的线速度大小相同。由 v = ωr 可知半径越小，单位时间转过的角度越大。'
      )
    case 'P06-2':
      return fig(
        '内侧最高点的径向合力',
        ball(104, 69, 57, white, gray) +
          ball(104, 69, 2, ink) +
          ball(104, 18, 6) +
          vec(100, 25, 100, 66, 'mg', 77, 50, rust) +
          vec(109, 25, 109, 49, 'N', 127, 42) +
          vec(104, 18, 161, 18, 'v', 174, 22) +
          txt(103, 88, '圆心') +
          txt(240, 57, '向心方向向下') +
          txt(240, 82, 'mg + N = mv²/R', teal) +
          txt(240, 109, '临界时 N = 0', rust),
        '图示单面轨道内侧的一般情况。最高点的速率继续减小，支持力会先降到零。'
      )
    case 'P07-1':
      return fig(
        '分清半径和离地高度',
        ball(94, 68, 58, white, gray) +
          ball(94, 68, 30, soft, teal) +
          ball(94, 68, 2, ink) +
          ball(152, 68, 5) +
          path('M94 68H152', ink) +
          txt(107, 58, 'R') +
          txt(139, 58, 'h', rust) +
          vec(152, 68, 152, 21, 'v', 166, 26) +
          txt(232, 43, '轨道半径 r = R + h') +
          txt(232, 70, 'GMm/r² = mv²/r', teal) +
          txt(232, 99, '两侧约去 m'),
        '引力距离从行星中心量到卫星。圆轨道半径和周期足以反推行星质量。'
      )
    case 'P07-2':
      return fig(
        '从低圆轨道升到高圆轨道',
        ball(112, 68, 59, white, teal) +
          ball(112, 68, 27, white, gray) +
          ball(112, 68, 11, soft, teal) +
          '<ellipse cx="128" cy="68" rx="43" ry="39.91" stroke="#a84625" stroke-width="2" fill="none"/>' +
          ball(85, 68) +
          ball(171, 68) +
          arr(85, 68, 85, 25, rust) +
          arr(171, 68, 171, 101, rust) +
          txt(43, 22, '加速', rust) +
          txt(196, 116, '加速', rust) +
          txt(245, 34, '高轨道', teal) +
          txt(245, 57, '过渡椭圆', rust) +
          txt(245, 80, '低轨道', gray),
        '橙色轨道在两端分别与内、外圆相切。进入椭圆与接入高圆轨道时，都需要顺向增加速度。'
      )
    case 'P08-1':
      return fig(
        '先匀加速，再保持额定功率',
        axes('v', 't') +
          path('M43 107L113 57', teal, 2.5) +
          plot(
            113,
            295,
            (x) => {
              let lo = 50,
                hi = 87
              for (let i = 0; i < 20; i++) {
                const v = (lo + hi) / 2,
                  t = ((87 * Math.log(37 / (87 - v)) + 50 - v) * 259) / 250
                if (t < x - 113) lo = v
                else hi = v
              }
              return 107 - lo
            },
            rust
          ) +
          grid('M43 20H298M113 57V107') +
          txt(82, 42, '恒牵引力', teal) +
          txt(207, 64, '恒功率', rust) +
          txt(247, 15, '极限速率') +
          txt(114, 124, '切换'),
        '图线斜率代表加速度。阻力恒定时，恒功率阶段的速度逐渐接近 P额/f，示意图不按比例。'
      )
    case 'P08-2':
      return fig(
        '力对位移的有向面积',
        path('M43 76V24H100L196 76Z', 'none', 0, soft) +
          path('M196 76L260 111H289V76Z', 'none', 0, warm) +
          axes('F', 'x', 43, 76) +
          path('M43 24H100L260 111H289', ink, 2.1) +
          txt(97, 61, '正功', teal) +
          txt(271, 100, '负功', rust) +
          txt(126, 117, '合功 = 动能变化'),
        '图中物体始终向右运动。力与位移同向时做正功，反向时做负功，两个色块的面积要相减。'
      )
    case 'P08-3':
      return fig(
        '同一落差，不同下滑路径',
        path('M36 19Q56 111 193 111', teal, 3) +
          path('M36 19C127 30 146 111 193 111', rust, 3) +
          ball(36, 19, 5) +
          grid('M36 19H212M36 111H212') +
          path('M210 19V111M205 19H215M205 111H215') +
          txt(223, 68, 'h') +
          arr(193, 111, 246, 111, teal) +
          txt(272, 42, '从静止') +
          txt(272, 64, '无摩擦') +
          txt(274, 98, 'v = √(2gh)', teal),
        '固定光滑轨道上，只有重力做功。初位置和末位置相同，落底速率相同，所用时间未必相同。'
      )
    case 'P08-4':
      return fig(
        '相对滑动的距离',
        grid('M37 12V116M155 16V109M275 12V110') +
          vec(37, 31, 275, 31, '物块对地 s₁', 154, 20) +
          vec(37, 72, 155, 72, '木板对地 s₂', 95, 61) +
          dim(155, 94, 275, '相对距离 s₁ − s₂') +
          txt(89, 109, '同向滑动', teal),
        '物块始终比木板快。两者各自位移用于求各自的摩擦力功，位移差才用来求总热量。'
      )
    case 'P09-1':
      return fig(
        '中性导体的静电感应',
        rect(22, 28, 36, 79, soft, teal) +
          rep(3, (i) => txt(40, 48 + i * 23, '−', teal, 18)) +
          ball(197, 67, 57, white, gray) +
          rep(
            3,
            (i) =>
              charge(152 + (i - 1) ** 2 * 11, 38 + 29 * i) + charge(242 - (i - 1) ** 2 * 11, 38 + 29 * i, '−')
          ) +
          txt(117, 73, '近端', rust) +
          txt(197, 72, 'E = 0') +
          txt(285, 73, '远端', teal) +
          txt(40, 124, '负电棒', teal),
        '电子向远端移动，近端显正电。达到静电平衡时感应电荷分布在表面，导体内部场强为零。未接地且没有接触带电棒，导体净电荷仍为零。'
      )
    case 'P09-2':
      return fig(
        '库仑力的大小与方向',
        charge(101, 63) +
          charge(229, 63) +
          vec(88, 63, 22, 63, 'F', 53, 51) +
          vec(242, 63, 308, 63, 'F', 276, 51) +
          dim(101, 86, 229, '距离 r') +
          txt(165, 29, '同号相斥') +
          txt(164, 125, 'F = k|q₁q₂| / r²', rust),
        '两力大小相等、方向相反，各作用在一个电荷上。图示正电荷，计算大小时取电荷量乘积的绝对值。'
      )
    case 'P09-3':
      return fig(
        '同号电荷的零场点',
        charge(49, 67) +
          charge(280, 67) +
          txt(49, 37, '+Q', rust) +
          txt(280, 37, '+4Q', rust) +
          ball(126, 67, 3, ink) +
          vec(126, 67, 180, 67, 'E₁', 157, 54) +
          vec(126, 67, 72, 67, 'E₂', 98, 54, rust) +
          txt(126, 24, '合场为零') +
          dim(49, 93, 126, 'r') +
          dim(126, 93, 280, '2r'),
        '零场点离较小的电荷更近。图中电荷量之比为 1∶4，距离之比为 1∶2，两个场强恰好抵消。'
      )
    case 'P10-1':
      return fig(
        '沿场线电势降低',
        rep(5, (i) => grid(`M${45 + 60 * i} 26V108`) + txt(45 + 60 * i, 125, 8 - 2 * i + ' V')) +
          rep(3, (i) => arr(26, 35 + 28 * i, 304, 35 + 28 * i, teal)) +
          txt(165, 17, '匀强电场向右', teal) +
          charge(165, 63, '−') +
          vec(151, 63, 73, 63, '电场力', 112, 53, rust),
        '虚线为等势面。场强指向低电势，负电荷受力朝高电势一侧。'
      )
    case 'P10-2':
      return fig(
        '孤立平行板增大间距',
        rep(2, (i) => {
          const x = 23 + 164 * i,
            y = 41 - 13 * i,
            h = 42 + 26 * i
          return (
            path(`M${x} ${y}h119M${x} ${y + h}h119`, ink, 3) +
            rep(
              4,
              (j) =>
                txt(x + 15 + 29 * j, y - 5, '+', rust, 15) +
                txt(x + 15 + 29 * j, y + h + 13, '−', teal, 15) +
                arr(x + 15 + 29 * j, y + 6, x + 15 + 29 * j, y + h - 6, teal)
            ) +
            txt(x + 59, 126, i ? '板距增大，U 增大' : '断电，Q 固定')
          )
        }),
        '同种介质、正对面积不变且忽略边缘效应。电场线疏密不变，板距增大时电压也随之增大。'
      )
    case 'P10-3':
      return fig(
        '先加速，再偏转，最后直飞',
        path('M25 35V107M78 35V69M78 103V108', ink, 3) +
          txt(26, 27, '+', rust) +
          txt(78, 27, '−', teal) +
          charge(42, 87) +
          arr(54, 87, 107, 87) +
          path('M109 37H220M109 114H220', ink, 3) +
          rep(4, (i) => txt(122 + i * 29, 30, '−', teal) + txt(122 + i * 29, 128, '+', rust)) +
          grid('M109 87H303M220 37V114') +
          plot(109, 220, (x) => 87 - 23 * ((x - 109) / 111) ** 2) +
          arr(220, 64, 300, 31, teal) +
          path('M303 12V112', gray, 3) +
          txt(54, 126, '加速区') +
          txt(166, 59, '正电荷') +
          txt(262, 104, '无场区'),
        '正粒子向上偏转。虚线标出原入射方向，离开极板后沿轨迹切线继续飞行。'
      )
    case 'P11-1':
      return fig(
        '同一电流穿过不同截面',
        path('M20 36H150V52H307V82H150V98H20Z', teal, 1.5, soft) +
          rep(4, (i) => arr(41, 45 + i * 15, 66, 45 + i * 15, teal)) +
          rep(2, (i) => arr(178, 60 + i * 14, 278, 60 + i * 14, teal)) +
          txt(88, 23, '截面积大') +
          txt(231, 38, '截面积小') +
          txt(90, 120, '漂移慢', teal) +
          txt(230, 105, '漂移快', teal),
        '同种金属串联，电流大小相同。箭头表示电子定向运动的快慢，实际电流方向与之相反。'
      )
    case 'P11-2':
      return fig(
        '表头怎样扩大电流量程',
        path('M28 69H78V38H249V69H302M78 69V104H249V69') +
          meter(164, 38, 'G') +
          res(164, 104, '分流电阻') +
          arr(30, 69, 65, 69) +
          arr(94, 38, 130, 38, teal) +
          arr(94, 104, 130, 104, rust) +
          ball(78, 69, 3, ink) +
          ball(249, 69, 3, ink) +
          txt(51, 56, 'I') +
          txt(110, 28, 'I表', teal) +
          txt(106, 126, 'I − I表', rust) +
          txt(230, 22, '表头'),
        '分流电阻与表头并联，端电压相同。量程越大，越多电流需要从分流支路通过。'
      )
    case 'P11-3':
      return fig(
        '伏安法中电流表的位置',
        rep(2, (i) => {
          const x = 12 + 165 * i,
            k = x + (i ? 55 : 11)
          return (
            path(`M${x} 79h141M${k} 79V32H${x + 132}V79`) +
            meter(x + 33, 79, 'A') +
            meter((k + x + 132) / 2, 32, 'V') +
            res(x + 93, 79, 'Rₓ') +
            ball(k, 79, 2, ink) +
            ball(x + 132, 79, 2, ink) +
            txt(x + 72, 116, i ? '外接，阻值偏小' : '内接，阻值偏大', i ? teal : rust)
          )
        }),
        '左图电压表多测了电流表分压。右图电流表多测了电压表分流。横线两端接入测量电路。'
      )
    case 'P12-1':
      return fig(
        '电动机输入功率的去向',
        box(17, 49, 68, 36, '电功率') +
          arr(85, 67, 113, 67) +
          box(114, 49, 71, 36, '电动机') +
          arr(186, 60, 231, 31, teal) +
          arr(186, 75, 231, 103, rust) +
          box(233, 13, 80, 34, '机械功率') +
          box(233, 87, 80, 34, '热功率', warm, rust) +
          txt(52, 105, 'UI') +
          txt(273, 75, 'I²r', rust),
        '图中只考虑线圈发热这一种损耗。正常转动时，输入电功率中的一部分成为机械功率。'
      )
    case 'P12-2':
      return fig(
        '电源输出功率的峰值',
        axes('P', 'I') +
          plot(43, 289, (x) => 107 - 80 * (1 - ((x - 166) / 123) ** 2)) +
          grid('M43 27H166V107') +
          ball(166, 27) +
          txt(166, 17, 'R = r', rust) +
          txt(97, 94, '开路') +
          txt(235, 94, '短路') +
          txt(166, 125, 'E / (2r)'),
        '电源输出 P = EI − rI²。两端分别对应开路和短路，实际电路要避开短路并检查允许的电流范围。'
      )
    case 'P12-3':
      return fig(
        '从端电压读电源内阻',
        axes('U', 'I') +
          path('M43 24L285 99', teal, 2.4) +
          ball(43, 24) +
          txt(29, 33, 'E', rust) +
          grid('M95 40H241V85') +
          ball(95, 40) +
          ball(241, 85) +
          txt(165, 33, 'ΔI') +
          txt(271, 64, '电压降', rust) +
          txt(121, 91, '斜率为 −r', teal),
        '电压 U 是纵轴，电流 I 是横轴。拟合直线与纵轴的交点给出电动势，斜率的绝对值给出内阻。'
      )
    case 'P13-1':
      return fig(
        '磁通量看法线夹角',
        path('M35 96L73 66H245L207 96Z', teal, 1.7, soft) +
          grid('M141 108V12') +
          arr(141, 81, 141, 13) +
          vec(141, 81, 235, 21, 'B', 252, 22) +
          path('M141 52A29 29 0 0 1 165.5 65.4', rust, 1.7) +
          txt(157, 48, 'θ', rust) +
          txt(109, 20, '法线') +
          txt(165, 123, 'Φ = BS cosθ', teal),
        '角度从法线量起。磁场平行于线圈平面时穿过面的磁通量为零。'
      )
    case 'P13-2':
      return fig(
        '同一段空间里的不同波长',
        grid('M78 37H302M78 99H302') +
          plot(78, 302, (x) => 37 - 21 * Math.sin(((x - 78) * Math.PI) / 56), rust) +
          plot(78, 302, (x) => 99 - 21 * Math.sin(((x - 78) * Math.PI) / 28)) +
          txt(42, 39, '长波 λ₁', rust) +
          txt(42, 102, '短波 λ₂', teal) +
          txt(42, 69, 'λ₁ = 2λ₂', ink, 12),
        '真空中两列波的传播速率相同。下方波长为上方的一半，频率和单个光子能量都是上方的两倍。'
      )
    case 'P14-1':
      return fig(
        '冲量看力随时间的面积',
        path('M60 107L119 18H174L252 107Z', 'none', 0, soft) +
          axes('F', 't') +
          path('M60 107L119 18H174L252 107', teal, 2.3) +
          txt(151, 64, '冲量 I', teal) +
          txt(151, 84, '= Δp', teal) +
          txt(263, 37, '合外力') +
          dim(60, 112, 252, '接触时间'),
        '若动量变化相同，延长接触时间可以减小平均冲击力。图中所画为正向合力。'
      )
    case 'P14-2':
      return fig(
        '碰撞前后分别记录速度',
        base(22, 53, 305) +
          base(22, 119, 305) +
          box(80, 26, 46, 27, '甲') +
          box(236, 26, 46, 27, '乙', warm, rust) +
          arr(127, 39, 199, 39, teal) +
          arr(235, 39, 211, 39, rust) +
          txt(43, 40, '碰前') +
          txt(43, 106, '粘连后') +
          box(120, 92, 46, 27, '甲') +
          box(166, 92, 46, 27, '乙', warm, rust) +
          vec(213, 105, 237, 105, 'u', 248, 108) +
          txt(169, 78, '碰撞时间极短'),
        '图中两物体等质量，向右为正。外力冲量可忽略时，粘连后共同速度等于碰前两个带正负号的速度之和的一半。'
      )
    case 'P14-3':
      return fig(
        '人在船上走，船向反方向退',
        path('M62 75H275L253 99H85Z', teal, 1.7, soft) +
          path('M19 100H311', gray) +
          ball(143, 27, 8, soft, teal) +
          path('M143 35V58M129 44H157M131 75L143 58L155 75', teal, 2.6) +
          vec(170, 46, 269, 46, '人向右', 219, 33) +
          vec(143, 86, 95, 86, '船向左', 38, 89, rust) +
          txt(163, 123, 'mΔx人 + MΔx船 = 0'),
        '人船初始静止，忽略水的水平阻力。两者对岸位移反向，相对船的位移由两个对岸位移相减得到。'
      )
    case 'P15-1':
      return fig(
        '弹簧振子的回复力',
        base(21, 88, 304) +
          path('M25 31V88M25 68H37') +
          coil(37, 68, 216) +
          box(216, 48, 39, 40, 'm') +
          grid('M151 31V105') +
          vec(235, 30, 151, 30, '回复力', 193, 18, rust) +
          dim(151, 103, 235, 'x') +
          txt(106, 40, '平衡位置'),
        '物块在平衡位置右侧，回复力向左。距平衡位置越远，回复力越大，跟此刻向哪边运动无关。'
      )
    case 'P15-2':
      return fig(
        '单摆的摆长量到球心',
        base(29, 10, 118) +
          ball(73, 11, 2, ink) +
          grid('M73 15V110M26 96Q73 120 120 96') +
          path('M73 11L120 96') +
          ball(120, 96, 9, soft, teal) +
          ball(120, 96, 2, ink) +
          path('M73 48A37 37 0 0 0 91 43', rust) +
          txt(83, 66, 'θ', rust) +
          txt(116, 48, 'L') +
          txt(74, 126, '最低点') +
          txt(234, 43, '小摆角近似') +
          txt(234, 71, 'T = 2π√(L/g)', teal) +
          txt(234, 97, 'T² 与 L 成正比'),
        '角度为便于观察而放大。实际测量采用小摆角，摆长要从悬点量到球心。'
      )
    case 'P16-1':
      return fig(
        '向右传播，质点如何振动',
        grid('M21 67H309') +
          plot(21, 309, (x) => 67 - 33 * Math.sin(((x - 21) * Math.PI) / 72)) +
          ball(93, 67) +
          vec(93, 67, 93, 28, '质点上移', 124, 20, rust) +
          vec(236, 22, 296, 22, '波向右', 202, 25) +
          dim(57, 110, 201, '波长 λ'),
        '橙点所在的波形从左向右下降。整幅波形向右平移一点，橙点位置将出现左邻较高的位移。'
      )
    case 'P16-2':
      return fig(
        '两帧只显示余下的平移量',
        grid('M21 39H309M21 97H309M57 18V110M93 18V110') +
          plot(21, 309, (x) => 39 - 17 * Math.sin(((x - 21) * Math.PI) / 72)) +
          plot(21, 309, (x) => 97 - 17 * Math.sin(((x - 57) * Math.PI) / 72), rust) +
          vec(57, 67, 93, 67, 'd', 75, 59) +
          arr(93, 67, 237, 67, rust) +
          txt(193, 62, 'λ', rust) +
          txt(283, 19, '时刻一', teal) +
          txt(283, 129, '时刻二', rust),
        '同一列右行波的两帧。下图可由上图向右平移 d 得到，也可以多移一个或多个波长。'
      )
    case 'P16-3':
      return fig(
        '比较两列波的叠加',
        rep(2, (i) => {
          const x = 16 + 159 * i
          return (
            txt(x + 68, 17, i ? '反相相消' : '同相加强') +
            plot(x, x + 136, (t) => 39 - 9 * Math.sin(((t - x) * Math.PI) / 34)) +
            plot(x, x + 136, (t) => 66 - (i ? -9 : 9) * Math.sin(((t - x) * Math.PI) / 34), rust) +
            grid(`M${x} 102h136`) +
            plot(x, x + 136, (t) => 102 - (i ? 0 : 18) * Math.sin(((t - x) * Math.PI) / 34), ink)
          )
        }),
        '同频、同振幅的两个振动逐时刻相加。上两行是分振动，黑线表示合振动。'
      )
    case 'P17-1':
      return fig(
        '全反射的临界状态',
        rect(0, 62, 330, 74, soft, 'none', 0) +
          path('M0 62H330', gray) +
          grid('M137 10V129') +
          arr(81, 124, 137, 62, teal, 2.6) +
          arr(137, 62, 290, 62, rust, 2.8) +
          arr(137, 62, 193, 124, teal) +
          path('M117 84A30 30 0 0 0 137 92', rust) +
          txt(122, 105, 'C', rust) +
          txt(112, 18, '法线') +
          txt(236, 51, '折射角 90°', rust) +
          txt(249, 24, '光疏介质') +
          txt(250, 93, '光密介质') +
          txt(48, 103, '入射', teal),
        '光从光密介质射向光疏介质。入射角增大到 C，折射光沿界面传播。再增大才会发生全反射。'
      )
    case 'P17-2':
      return fig(
        '双缝到同一亮点的两条路',
        path('M50 10V44M50 50V82M50 88V122M264 9V123', ink, 3) +
          path('M50 47L264 29', teal, 2) +
          path('M50 85L264 29', rust, 2) +
          grid('M50 66H264') +
          txt(24, 51, 'S₁', teal) +
          txt(24, 89, 'S₂', rust) +
          txt(132, 29, 'r₁', teal) +
          txt(133, 82, 'r₂', rust) +
          rep(5, (i) => rect(269, 26 + 19 * i, 15, 6, soft, teal)) +
          txt(301, 34, 'P') +
          dim(50, 111, 264, '屏距 L'),
        '同相双缝到 P 的路程差为整数个波长时出现亮纹。测间距要在亮纹中心之间计数。'
      )
    case 'P18-1':
      return fig(
        '安培力垂直于导线与磁场',
        crosses(41, 22, 4, 4, 48, 30) +
          path('M23 76H205', ink, 4) +
          vec(64, 76, 172, 76, 'I', 185, 68, teal) +
          vec(114, 76, 114, 14, 'F', 128, 24, rust) +
          txt(260, 49, '× 指向纸内') +
          txt(260, 74, '电流向右', teal) +
          txt(260, 99, '受力向上', rust),
        '伸开左手，让磁场穿入掌心，四指沿电流方向，拇指就给出安培力的方向。'
      )
    case 'P18-2':
      return fig(
        '从入射点找到轨迹圆心',
        rect(110, 1, 219, 134, soft, 'none') +
          crosses(135, 16, 5, 2, 42, 103) +
          path('M110 3V132', gray) +
          path('M110 116A48 48 0 0 0 110 20', teal, 2.8) +
          ball(110, 68, 3, ink) +
          grid('M110 68H158') +
          txt(134, 59, 'r') +
          txt(83, 71, '圆心') +
          vec(44, 116, 109, 116, '+q 入射', 69, 106) +
          arr(111, 116, 111, 76, rust) +
          vec(110, 20, 44, 20, '出射', 70, 44) +
          txt(233, 65, '磁场向里') +
          txt(232, 86, '圆弧为半周', teal),
        '沿初始受力方向取一个半径找到圆心。示例为正电荷垂直左边界射入，并从同一边界离开。'
      )
    case 'P18-3':
      return fig(
        '速度选择器的两个横向力',
        rect(16, 12, 193, 110, soft, 'none') +
          crosses(30, 24, 4, 2, 50, 88) +
          charge(113, 67) +
          vec(113, 55, 113, 15, '磁场力', 139, 32) +
          vec(113, 79, 113, 119, '电场力', 143, 110, rust) +
          vec(126, 67, 201, 67, 'v', 192, 57, ink) +
          txt(265, 37, '磁场向里') +
          txt(265, 63, '电场向下') +
          txt(265, 96, 'v = E/B', teal),
        '正电荷向右运动，两个横向力恰好平衡时做匀速直线运动。换成负电荷，两力会同时反向。'
      )
    case 'P19-1':
      return fig(
        '同向磁场，变化趋势相反',
        rep(2, (i) => {
          const x = 83 + 164 * i
          return (
            txt(x, 18, i ? '向里减弱' : '向里增强') +
            ball(x, 74, 40, white, teal) +
            crosses(x - 17, 55, 3, 3, 17, 18) +
            arr(x + (i ? -13 : 13), 34, x + (i ? 13 : -13), 34, rust, 2.6) +
            txt(x, 131, i ? '顺时针' : '逆时针', rust)
          )
        }),
        '从纸面正面看，叉号表示原磁场指向纸内。感应电流产生的磁场要阻碍原磁通量的变化。'
      )
    case 'P19-2':
      return fig(
        '滑动导体棒的电磁阻力',
        crosses(75, 39, 4, 2, 68, 57) +
          path('M291 21H45V116H291', ink, 2.6) +
          rect(34, 50, 22, 38) +
          txt(45, 74, 'R') +
          path('M196 14V123', teal, 6) +
          vec(200, 68, 289, 68, 'v', 249, 59) +
          vec(191, 68, 103, 68, '安培力', 148, 55, rust) +
          arr(196, 94, 196, 39, ink) +
          txt(235, 42, 'I'),
        '俯视图中磁场向里。棒向右滑动，回路面积增加，棒中感应电流向上，安培力向左。'
      )
    case 'P19-3':
      return fig(
        '断开电源后，线圈电流延续',
        path('M62 45V22H114M218 22H269V112H62V91') +
          rect(48, 43, 28, 49, warm, rust) +
          txt(62, 72, 'R', rust) +
          path('M114 22' + rep(8, () => 'a6.5 6.5 0 0 1 13 0')) +
          txt(165, 48, '线圈 L') +
          vec(131, 112, 201, 112, '电流仍沿回路流动', 165, 98) +
          arr(267, 92, 267, 51, teal) +
          arr(62, 28, 62, 41, teal) +
          txt(165, 73, '磁场能 → 焦耳热', rust),
        '示意切断电源后保留的闭合通路。线圈电流不能突变，储存的磁场能逐步转化为热。'
      )
    case 'P20-1':
      return fig(
        '正弦交流的峰值与有效值',
        axes('i', 't', 34, 70) +
          plot(34, 294, (x) => 70 - 50 * Math.sin(((x - 34) * Math.PI) / 130)) +
          grid('M34 20H113M34 35H286') +
          txt(57, 16, '峰值') +
          ball(99, 20) +
          txt(226, 28, '有效值 = 峰值 / √2', rust) +
          txt(95, 110, '一个周期', teal),
        '绿色曲线是一周期的瞬时电流。有效值是一条正的参考线，表示等效直流电流的大小。'
      )
    case 'P20-2':
      return fig(
        '输电线上的压降与损耗',
        box(16, 46, 63, 44, '升压') +
          box(249, 46, 63, 44, '降压') +
          path('M79 56H249M79 80H249') +
          res(164, 56, '线路总电阻') +
          arr(85, 56, 128, 56, teal) +
          arr(128, 80, 85, 80, teal) +
          arr(196, 56, 239, 56, teal) +
          txt(107, 49, 'I', teal) +
          txt(164, 107, '线路压降 IR', rust) +
          txt(164, 128, '损耗功率 I²R', rust),
        '把往返线路总电阻等效画在上方。升压可降低输电电流，计算降压比前还要扣除线路压降。'
      )
    case 'P21-1':
      return fig(
        'LC 回路中的能量交替',
        axes('W', 't', 46, 102) +
          plot(46, 286, (x) => 102 - 65 * Math.cos(((x - 46) * Math.PI) / 120) ** 2) +
          plot(46, 286, (x) => 102 - 65 * Math.sin(((x - 46) * Math.PI) / 120) ** 2, rust) +
          txt(111, 21, '磁场能', rust) +
          txt(189, 21, '电场能', teal) +
          rep(5, (i) => txt(i ? 46 + 60 * i : 34, 121, ['0', 'T/4', 'T/2', '3T/4', 'T'][i])),
        '横轴跨过一个电流周期。两个峰交替出现，各自每半周期重复一次，两种能量之和保持不变。'
      )
    case 'P21-2':
      return fig(
        '回波计时需要走两段路',
        path('M39 106V58Q70 58 70 29M22 34Q22 58 39 58M17 106H62', ink, 2.2) +
          ball(56, 43) +
          rect(276, 21, 27, 79, warm, rust) +
          vec(80, 40, 273, 40, '发射', 169, 28) +
          vec(273, 79, 80, 79, '回波', 169, 68, rust) +
          dim(56, 111, 276, '单程距离 d') +
          txt(289, 119, '目标'),
        '接收器与发射器在同一处。扣除设备处理时间后，传播时间对应往返距离 2d。'
      )
    case 'P22-1':
      return fig(
        '先扣零点，再用斜率',
        axes('U', 'x') +
          path('M43 83L278 19', teal, 2.6) +
          ball(43, 83) +
          txt(24, 87, 'U₀', rust) +
          grid('M100 67.5H237V30') +
          ball(100, 67.5) +
          ball(237, 30) +
          txt(166, 83, 'Δx') +
          txt(253, 54, 'ΔU') +
          txt(116, 30, 'k = ΔU/Δx', teal),
        '线性标定时输出电压 U = U₀ + kx。空载电压不为零时，直接用 U/k 会把偏置也当成输入。'
      )
    case 'P22-2':
      return fig(
        '光敏电阻接在分压器下端',
        path('M88 12V123M88 68H189') +
          rect(77, 21, 22, 33) +
          rect(77, 82, 22, 33, warm, rust) +
          txt(62, 15, '+U') +
          txt(62, 127, '0 V') +
          txt(135, 41, '定值电阻', teal) +
          txt(141, 105, '光敏电阻', rust) +
          ball(88, 68, 3, ink) +
          box(188, 50, 65, 35, '比较器') +
          arr(253, 68, 277, 68, teal) +
          ball(291, 68, 13, warm, rust) +
          path('M282 59L300 77M300 59L282 77', rust) +
          txt(227, 36, '取中点电压'),
        '以底端为零电势。下方光敏电阻在暗处变大，中点电压随之升高。若交换两电阻，变化方向反转。'
      )
    case 'P23-1':
      return fig(
        '分子势能的最低点',
        axes('Eₚ', 'r', 37, 59) +
          plot(127, 298, (x) => 59 - 40 * (Math.pow(104 / (x - 37), 12) - 2 * Math.pow(104 / (x - 37), 6))) +
          ball(141, 99) +
          grid('M141 99V117') +
          txt(141, 130, 'r₀', rust) +
          txt(84, 89, '斥力占优', rust) +
          txt(213, 92, '引力占优', teal) +
          txt(215, 35, '取无穷远势能为零'),
        '两分子从远处靠近到 r₀ 时，势能降低。继续压近要克服斥力，势能反而升高。'
      )
    case 'P23-2':
      return fig(
        '把单分子层看作一张薄膜',
        rect(22, 77, 284, 46, soft, 'none') +
          path('M22 77H306', teal, 2) +
          rep(12, (i) => ball(45 + 19 * i, 68, 9, warm, rust)) +
          dim(35, 23, 263, '铺展出的薄膜') +
          path('M276 59H291M276 77H291M283 59V77', gray) +
          txt(300, 73, 'd') +
          txt(165, 106, '水面上的薄层，厚度 d ≈ V纯 / S', teal),
        '把油酸分子近似画成紧密排列的一层。分子的真实形状和排列比图中复杂，所得尺寸是估计值。'
      )
    case 'P24-1':
      return fig(
        '等温压缩时，压强怎样变',
        axes('p', 'V', 39, 114) +
          plot(65, 293, (x) => 114 - 2500 / (x - 39)) +
          grid('M39 64H89V114M39 89H139V114') +
          ball(89, 64) +
          ball(139, 89) +
          txt(21, 68, '2p') +
          txt(21, 94, 'p') +
          txt(89, 130, 'V') +
          txt(139, 130, '2V') +
          txt(203, 36, '一定量理想气体') +
          txt(203, 61, 'pV 为常量', teal),
        '同温下从右侧橙点压缩到左侧橙点，气体体积减半，单位面积上平均撞击更频繁，压强加倍。'
      )
    case 'P24-2':
      return fig(
        '活塞碰到挡板前后',
        rep(2, (i) => {
          const x = 39 + 159 * i,
            y = i ? 34 : 62
          return (
            rect(x, y + 8, 95, 94 - y, soft, 'none') +
            path(`M${x} 13V102H${x + 95}V13`, ink, 2) +
            rect(x, y, 95, 8, warm, rust) +
            path(`M${x} 31h12M${x + 95} 31h-12`, ink, 5) +
            txt(x + 48, 95, i ? 'V 固定' : 'p 固定', teal) +
            txt(x + 48, 125, i ? '触顶后继续加热' : '活塞缓慢上升') +
            (!i ? arr(x + 48, 56, x + 48, 23, rust) : arr(x + 48, 13, x + 48, 33, rust))
          )
        }),
        '左图外载固定，活塞缓慢移动。右图挡板阻止活塞继续上升，额外提供向下的力。'
      )
    case 'P24-3':
      return fig(
        '浸润液体在细管中上升',
        rect(18, 89, 295, 37, soft, 'none') +
          path('M18 89H75M115 89H313', teal) +
          path('M75 30Q95 62 115 30V90H75Z', 'none', 0, soft) +
          path('M75 30Q95 62 115 30', teal, 1.8) +
          path('M75 11V112M115 11V112', ink, 2.3) +
          arr(80, 34, 80, 10, rust) +
          arr(110, 34, 110, 10, rust) +
          grid('M95 46H155M95 89H155') +
          path('M148 46V89', gray) +
          txt(160, 72, 'h') +
          txt(239, 31, '管壁附近较高') +
          txt(239, 55, '张力的向上分量', rust) +
          txt(233, 111, '外液面', teal),
        '液体润湿管壁，弯月面的边缘上翘。表面张力的竖直分量托住高出外液面的液柱。'
      )
    case 'P25-1':
      return fig(
        '以气体为系统清点能量',
        box(107, 30, 116, 71, '内能变化 ΔU') +
          vec(17, 67, 104, 67, '吸热 Q', 59, 53, rust) +
          vec(226, 67, 314, 67, '做功 W出', 270, 53) +
          txt(165, 125, 'ΔU = Q − W出'),
        '图中取吸热和气体对外做功为正。若对外做功超过吸热量，内能就会下降。'
      )
    case 'P25-2':
      return fig(
        '顺时针循环的净输出功',
        axes('p', 'V', 38, 115) +
          rect(78, 26, 133, 65) +
          arr(108, 26, 165, 26, teal) +
          arr(211, 42, 211, 74, teal) +
          arr(176, 91, 122, 91, teal) +
          arr(78, 74, 78, 43, teal) +
          txt(144, 63, '净输出功', teal) +
          txt(267, 31, '高压膨胀') +
          txt(267, 94, '低压压缩') +
          txt(142, 108, '体积变化相等', gray, 12),
        '上边膨胀的对外功较大，下边压缩时外界做的功较小。差值恰好等于矩形的面积。'
      )
    case 'P26-1':
      return fig(
        '光谱中每一条线都对应一次跃迁',
        arr(38, 126, 38, 12) +
          txt(22, 22, 'E') +
          path('M59 23H229M59 46H229M59 114H229', ink, 2) +
          arr(88, 23, 88, 114, rust, 2.5) +
          arr(150, 23, 150, 46, teal, 2.5) +
          arr(204, 46, 204, 114, teal, 2.5) +
          txt(268, 28, 'n = 3') +
          txt(268, 51, 'n = 2') +
          txt(268, 119, 'n = 1') +
          txt(145, 83, 'hν = |ΔE|'),
        '能级示意，间距未按比例。橙色表示直接跃迁，绿色表示经中间能级分两步跃迁，释放的总能量相同。'
      )
    case 'P26-2':
      return fig(
        '遏止电压与截止频率',
        axes('', 'ν', 49, 109) +
          txt(22, 21, 'U遏') +
          path('M110 109L285 21', teal, 2.8) +
          ball(110, 109) +
          txt(110, 127, 'ν₀', rust) +
          grid('M152 88H256V36') +
          txt(207, 105, 'Δν') +
          txt(279, 66, 'ΔU') +
          txt(125, 37, '斜率 h/e', teal) +
          txt(125, 60, 'U遏 = hν/e − W₀/e', teal),
        '横轴交点为截止频率。频率低于阈值时没有通常的单光子光电效应，不能把直线向左延伸来读取负的遏止电压。'
      )
    case 'P26-3':
      return fig(
        '动量与物质波波长',
        rep(2, (i) => {
          const y = 33 + i * 68
          return (
            arr(19, y, 49 + 30 * i, y, ink) +
            txt(39, y - 12, i ? '2p' : 'p') +
            grid(`M100 ${y}H308`) +
            plot(100, 308, (x) => y - 18 * Math.sin(((x - 100) * Math.PI * (1 + i)) / 52), i ? teal : rust)
          )
        }) + txt(204, 71, 'λ = h / p'),
        '示意两束粒子的物质波。下方动量是上方的两倍，波长减半，波形不表示粒子的实际运动路线。'
      )
    case 'P27-1':
      return fig(
        '每经过一个半衰期，剩余量再减半',
        axes('N', 't', 51, 111) +
          plot(51, 288, (x) => 111 - 88 * Math.pow(0.5, (x - 51) / 70)) +
          rep(4, (i) => {
            const x = 51 + i * 70,
              y = 111 - 88 / 2 ** i
            return i
              ? grid(`M${x} ${y}V111`) +
                  ball(x, y) +
                  txt(x, 129, i === 1 ? 'T' : i + 'T') +
                  txt(x + 10, y - 9, '1/' + 2 ** i, rust)
              : ball(x, y) + txt(25, 38, 'N₀', rust)
          }),
        '曲线表示大量同种母核的剩余数量。图中标注的是相对初始数量的比例，子核和背景计数未包括在内。'
      )
    case 'P27-2':
      return fig(
        '比结合能与轻、重核的变化趋势',
        axes('ε', 'A', 33, 115) +
          path('M41 106Q62 22 121 20Q192 20 293 44', teal, 2.7) +
          ball(121, 20) +
          vec(61, 74, 102, 36, '轻核聚变', 119, 77, rust) +
          vec(271, 61, 199, 40, '重核裂变', 239, 84, rust) +
          txt(180, 16, '中等质量核') +
          txt(167, 107, '质量数增加 →', gray, 12),
        '定性趋势图，纵轴 ε 是平均每个核子的结合能。两类反应都可能使核子结合更紧密并释放能量。'
      )
    case 'P28-1':
      return fig(
        '实际发电量看功率随时间的面积',
        path('M41 115V25H119V97H249V115Z', 'none', 0, soft) +
          axes('P', 't', 41, 115) +
          path('M41 25H119V97H249V115', teal, 2.5) +
          grid('M41 97H119M119 97V115M41 25H266') +
          txt(78, 70, '15', teal) +
          txt(185, 111, '5', teal) +
          txt(20, 30, '5') +
          txt(20, 101, '1') +
          txt(119, 131, '3 h') +
          txt(249, 131, '8 h') +
          txt(210, 18, '额定功率 5 kW') +
          txt(202, 63, '面积单位 kW·h'),
        '示例中先以 5 kW 工作 3 小时，再以 1 kW 工作 5 小时。总发电量 15 + 5 = 20 kW·h。'
      )
    case 'P29-1':
      return fig(
        '超声回波的两段延迟',
        box(20, 35, 47, 58, '探头') +
          path('M171 14V113M279 14V113', ink, 3) +
          arr(68, 44, 169, 44, teal) +
          arr(169, 56, 68, 56, teal) +
          arr(68, 78, 277, 78, rust) +
          arr(277, 90, 68, 90, rust) +
          txt(168, 128, '浅界面') +
          txt(278, 128, '深界面') +
          txt(114, 32, '先返回', teal) +
          txt(229, 67, '后返回', rust),
        '声速相同、垂直入射且设备延迟相同，界面间距等于声速乘两次回波时间差的一半。往返路径错开画以便辨认。'
      )
    case 'P30-1':
      return fig(
        '在各自参考系测量同一段航程',
        path('M40 37H290M40 99H190', gray, 2) +
          [40, 290].map((x) => ball(x, 37, 6, warm, rust)).join('') +
          ball(40, 99, 6, soft, teal) +
          ball(190, 99, 6, soft, teal) +
          grid('M40 47V89M190 47V89M290 47V89') +
          txt(165, 22, '地球系，原长 L₀', rust) +
          txt(115, 84, '飞船系，L₀ / γ', teal) +
          txt(243, 105, 'γ > 1') +
          txt(166, 128, '沿运动方向测量长度'),
        '上下两图分别在两个惯性系中同时标记地球和目标星的位置。地球系记录的用时也比船上固有时间长。'
      )
    case 'P31-1':
      return fig(
        '粘连与爬坡分段列式',
        base(14, 98, 183) +
          path('M183 98Q256 98 300 20', ink, 2.3) +
          box(19, 73, 32, 25, '甲') +
          arr(52, 86, 80, 86, teal) +
          box(84, 73, 32, 25, '乙', warm, rust) +
          grid('M129 18V117') +
          box(141, 76, 29, 22, '甲') +
          box(170, 76, 29, 22, '乙', warm, rust) +
          vec(158, 67, 206, 67, 'u', 154, 57) +
          txt(68, 31, '短时碰撞') +
          txt(69, 53, '动量守恒', teal) +
          txt(212, 25, '光滑上坡') +
          txt(212, 43, '机械能守恒', rust) +
          txt(188, 124, '共同速度传给下一段'),
        '虚线区分前后两个时刻。碰前动能通常不能全部用于爬坡，应先用动量守恒算出碰后的共同速度。'
      )
    case 'P31-2':
      return fig(
        '同速前最多能相对滑多远',
        path('M43 25L204 69L43 96Z', 'none', 0, warm) +
          axes('v', 't') +
          path('M43 25L204 69H291', teal, 2.4) +
          path('M43 96L204 69', rust, 2.4) +
          grid('M204 69V107') +
          ball(204, 69) +
          txt(85, 22, '物块', teal) +
          txt(116, 103, '木板', rust) +
          txt(88, 66, '相对位移', rust) +
          txt(243, 54, '共同速度') +
          txt(204, 124, '同速时刻'),
        '图示木板足够长的假设。两条速度线之间的面积等于同速前相对位移。若可用板长更短，物块会提前滑出。'
      )
    case 'P31-3':
      return fig(
        '先检查接触，再接平抛',
        path('M98 116A48 48 0 0 1 98 20', ink, 3) +
          grid('M98 20V116M98 20H283') +
          ball(98, 68, 2, ink) +
          txt(79, 52, 'R') +
          base(79, 116, 307) +
          plot(98, 282, (x) => 20 + 96 * ((x - 98) / 184) ** 2) +
          vec(98, 20, 164, 20, 'v顶', 186, 15) +
          ball(98, 20) +
          ball(282, 116) +
          txt(164, 99, '落差 2R', teal) +
          arr(138, 116, 98, 116, rust) +
          txt(68, 131, '入轨', rust),
        '球沿左侧单面圆弧内侧上滑。顶点接触条件 v顶² ≥ gR 与离轨后的落点条件必须同时满足。'
      )
    case 'P32-1':
      return fig(
        '磁场出口就是电场入口',
        rect(46, 8, 96, 119, soft, 'none') +
          rect(142, 8, 171, 119, warm, 'none') +
          crosses(61, 20, 3, 3, 30, 26) +
          rep(4, (i) => arr(177 + 40 * i, 21, 177 + 40 * i, 102, gray, 1.2)) +
          path('M46 111A120 120 0 0 0 142 63', teal, 2.5) +
          plot(142, 245, (x) => 63 - (4 / 3) * (x - 142) + (x - 142) ** 2 / 60, rust) +
          arr(9, 111, 46, 111, teal) +
          ball(142, 63) +
          grid('M142 63L166 31') +
          txt(115, 120, '磁场', teal) +
          txt(233, 121, '电场向下', rust) +
          txt(238, 19, '正电荷'),
        '绿色圆弧转动速度方向，橙色轨迹在向下的电场中弯折。交界处位置、速度大小和方向都连续。'
      )
    case 'P32-2':
      return fig(
        '双棒回路看两棒间距的变化',
        rect(95, 32, 127, 64, soft, 'none') +
          crosses(38, 50, 7, 2, 42, 28) +
          path('M18 32H308M18 96H308', ink, 2) +
          path('M95 23V105M222 23V105', teal, 5) +
          arr(95, 16, 127, 16, teal) +
          arr(222, 16, 294, 16, teal) +
          vec(99, 64, 143, 64, 'F', 148, 69, rust) +
          vec(218, 64, 174, 64, 'F', 167, 69, rust) +
          dim(95, 112, 222, '间距 x'),
        '俯视光滑水平导轨，右棒更快，回路面积增大。两支橙色安培力等大反向，减小速度差。'
      )
    case 'P33-1':
      return fig(
        '把速率平方放在纵轴',
        axes('v²', 'x') +
          path('M43 86L283 19', teal, 2.3) +
          ball(43, 86) +
          txt(25, 90, 'v₀²', rust) +
          rep(5, (i) =>
            ball(76 + 44 * i, 86 - ((33 + 44 * i) * 67) / 240 + [1, -2, 2, 0, -1][i], 2.5, white, rust)
          ) +
          txt(112, 29, '斜率 = 2a', teal) +
          txt(191, 90, 'v² = v₀² + 2ax'),
        '散点为示例测量值，直线为拟合结果。纵截距是初速度的平方，求斜率时选直线上相距较远的两点。'
      )
    case 'P33-2':
      return fig(
        '将闭合电路方程线性化',
        axes('1/I', 'R', 48, 111) +
          path('M48 82L281 19', teal, 2.5) +
          ball(48, 82) +
          txt(32, 86, 'b', rust) +
          grid('M89 71H224V34') +
          txt(158, 88, 'ΔR') +
          txt(262, 60, 'Δ(1/I)') +
          txt(117, 31, '斜率 k = 1/E', teal) +
          txt(174, 130, '固定总电阻 = b/k'),
        '以可调电阻箱读数为横轴。由截距和斜率求出的固定总电阻包含电源内阻、保护电阻和电流表内阻。'
      )
  }
  return ''
}
;
// plates-physics.js
'use strict'
function physicsSupplement(q) {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    flow,
    compare,
  } = plateKit
  const k = q.key
  const ball = (x, y, r = 7) => o(x, y, r, warm, rust)
  const springBall = (x, y, len, angle) =>
    g(x, y, l(0, 0, 0, len, ink, 1.4) + ball(0, len, 7) + o(0, 0, 3, ink), angle)
  const axis = (x, y) => arrow(x, y, 320, y, gray, 1.3) + arrow(x, y, x, 16, gray, 1.3)
  const mass = (x, y) => b(x, y, 36, 23, pale, teal)
  const lightBeam = (y, lambda, s) => wave(40, y, 220, lambda, 12, teal) + t(302, y + 5, s, rust, 13)
  const field = (x, y, cols, rows) =>
    rep(rows, (j) => rep(cols, (i) => g(x + i * 21, y + j * 21, p('M-4 -4L4 4M4 -4L-4 4', '#7ca5a4', 1.2))))
  switch (k) {
    case 'P01-1_0':
      return pic(
        '一列火车及其长度与沿途位置',
        l(19, 94, 342, 94, gray, 3) +
          rep(22, (i) => l(23 + i * 15, 98, 30 + i * 15, 98, gray, 2)) +
          rep(3, (i) =>
            g(
              31 + i * 60,
              57,
              b(0, 0, 57, 26, pale, ink) +
                rep(3, (j) => b(6 + j * 16, 5, 11, 10, white, teal, 1)) +
                o(11, 30, 5, ink) +
                o(45, 30, 5, ink)
            )
          ) +
          p('M211 57H255L282 79V83H211Z', ink, 1.6, warm) +
          o(228, 87, 5, ink) +
          o(263, 87, 5, ink) +
          b(225, 62, 27, 10, sky, teal, 1) +
          arrow(228, 35, 306, 35, rust) +
          dim(31, 110, 282, '车长') +
          t(318, 70, '前方', gray, 13)
      )
    case 'P03-3_0':
      return pic(
        '两个共点力，夹角可调',
        arrow(94, 109, 290, 109) +
          arrow(94, 109, 173, 30, rust) +
          p('M139 109A45 45 0 0 0 126 77', gray, 1.2) +
          o(94, 109, 3, ink) +
          t(207, 131, '7 N', teal) +
          t(110, 51, '4 N', rust) +
          t(194, 86, '夹角可变', gray, 13)
      )
    case 'P04-1_0':
      return pic(
        '石块仍在向右运动的瞬间',
        b(18, 92, 324, 23, sky, 'none') +
          l(18, 92, 342, 92) +
          p('M110 91l-3 -12 12 -20 28 -4 16 14 5 22Z', ink, 1.8, '#a7bcb8') +
          p('M54 69h31M72 78h21', gray, 1.5) +
          arrow(174, 72, 261, 72, rust) +
          t(216, 55, 'v', rust, 16) +
          t(180, 29, '水平外力撤去的瞬间', teal) +
          t(277, 108, '冰面', blue, 13),
        134
      )
    case 'P06-1_1':
      return pic(
        '同一小球改变转动半径和角速度',
        split() +
          [0, 1]
            .map((i) => {
              const x = 91 + i * 174,
                r = 23 * (i + 1)
              return (
                o(x, 71, r, 'none', gray) +
                l(x, 71, x + r, 71, teal) +
                o(x, 71, 2, ink) +
                ball(x + r, 71) +
                t(x + r / 2, 63, i ? '2r' : 'r', teal) +
                t(x, 141, i ? '角速度 ω/2' : '角速度 ω', ink, 13)
              )
            })
            .join(''),
        159
      )
    case 'P06-2_0':
      return pic(
        '竖直圆周的最高点位置',
        o(180, 81, 50, 'none', teal) +
          o(180, 81, 3, ink) +
          l(180, 38, 180, 80, gray, 1.5, '4 4') +
          ball(180, 31, 9) +
          t(128, 27, '最高点', rust) +
          t(165, 87, 'O') +
          arrow(264, 49, 264, 97) +
          t(281, 78, 'g', teal, 16)
      )
    case 'P07-2_0':
      return pic(
        '卫星与地面观测点的相对位置',
        o(143, 78, 49, sky, blue) +
          p('M111 54l10 -4 8 12-6 15 15 11-6 19', blue, 1.5, pale) +
          o(192, 78, 4, rust) +
          l(198, 78, 271, 78, gray, 1.4, '3 4') +
          g(
            277,
            78,
            b(-10, -10, 20, 20, warm, rust) + b(-5, -32, 10, 21, pale, teal) + b(-5, 11, 10, 21, pale, teal),
            -14
          ) +
          t(226, 103, '观测点', rust, 13) +
          t(291, 133, '卫星', teal, 13) +
          t(61, 83, '地球', blue)
      )
    case 'P08-2_0':
      return pic(
        '一段直线运动与合力所做的功',
        l(31, 89, 329, 89, gray) +
          mass(44, 65) +
          mass(280, 65) +
          arrow(99, 76, 256, 76) +
          lab(179, 35, '合力功 −12 J', 140, true) +
          t(62, 111, '起点') +
          t(298, 111, '终点'),
        131
      )
    case 'P09-1_1':
      return pic(
        '小球电荷状态变化',
        o(75, 62, 34, sky, blue) +
          t(75, 67, '中性', blue) +
          arrow(124, 62, 234, 62, gray) +
          t(180, 44, '电子转移', teal) +
          particle(281, 62, '+', 34) +
          t(281, 120, '+4.8×10⁻¹⁵ C', rust),
        139
      )
    case 'P09-2_0':
      return pic(
        '点电荷电荷量与间距同时改变',
        [0, 1]
          .map((i) => {
            const y = 28 + i * 73,
              r = 57 * (i + 1)
            return (
              o(180 - r, y, 9, pale, teal) +
              o(180 + r, y, 9, warm, rust) +
              t(180 - r - 25, y + 4, i ? '2q₁' : 'q₁') +
              t(180 + r + 25, y + 4, i ? '2q₂' : 'q₂') +
              dim(180 - r, y + 15, 180 + r, i ? '2r' : 'r')
            )
          })
          .join(''),
        152
      )
    case 'P10-3_0':
      return pic(
        '等量正电荷通过同一加速电压',
        b(65, 22, 7, 91, warm, rust, 1) +
          b(285, 22, 7, 91, sky, blue, 1) +
          rep(
            2,
            (i) =>
              particle(94, 46 + 44 * i, '+') +
              arrow(118, 46 + 44 * i, 264, 46 + 44 * i, gray) +
              t(37, 51 + 44 * i, i ? 'm₂' : 'm₁')
          ) +
          dim(69, 122, 289, '同一电压 U') +
          t(94, 20, '静止', teal, 12),
        155
      )
    case 'P12-1_1':
      return pic(
        '电热器铭牌和工作时间',
        b(32, 31, 135, 81, pale, ink, 7) +
          b(45, 44, 109, 28, white, gray) +
          t(99, 64, '1200 W', ink, 17) +
          rep(3, (i) => p('M' + (63 + 35 * i) + ' 102q-8 -7 0 -12t0 -10', rust, 2)) +
          o(260, 72, 39, white, ink) +
          p('M260 33A39 39 0 0 1 299 72H260Z', rust, 1.5, warm) +
          t(261, 136, '15 min', rust)
      )
    case 'P12-3_4':
      return pic(
        '同一电池低温和常温下的电流电压拟合线',
        grid(53, 25, 248, 100, 62, 20) +
          axis(53, 125) +
          l(53, 45, 301, 125, blue, 2) +
          l(53, 25, 301, 125, rust, 2) +
          t(20, 16, 'I / A', ink, 13) +
          t(307, 147, 'U / V', ink, 13) +
          t(218, 36, '常温', rust) +
          t(119, 89, '低温', blue) +
          t(39, 30, 5, ink, 12) +
          t(39, 50, 4, ink, 12) +
          t(43, 139, 0, ink, 12) +
          t(177, 140, 1, ink, 12) +
          t(301, 120, 2, ink, 12),
        160
      )
    case 'P13-2_0':
      return pic(
        '两束光在相同空间尺度的波形',
        lightBeam(42, 110, '甲 2λ') + lightBeam(104, 55, '乙 λ') + l(40, 74, 260, 74, gray, 1, '3 4'),
        142
      )
    case 'P13-2_1':
      return pic(
        '电台发射电磁波',
        p('M22 112H91M34 112L58 37L82 112M44 81H71M40 94L67 71M76 94L48 71') +
          ball(58, 34) +
          p('M70 22q12 12 0 24M78 15q19 19 0 38', teal) +
          wave(94, 70, 232, 77, 17) +
          t(210, 29, '75 MHz', teal, 16) +
          dim(171, 107, 248, 'λ = ？')
      )
    case 'P13-2_2':
      return pic(
        '单位时间通过截面的光子',
        b(24, 42, 47, 57, pale, ink) +
          b(71, 56, 11, 28, warm, rust) +
          rep(15, (i) => o(104 + (i % 5) * 40, 47 + Math.floor(i / 5) * 21, 4, gold, rust, 1)) +
          arrow(93, 107, 323, 107) +
          l(282, 32, 282, 117, gray, 1.5, '4 4') +
          t(172, 21, '5×10¹⁴ Hz', teal) +
          t(185, 137, '每秒 2×10¹⁶ 个光子', ink)
      )
    case 'P13-2_3':
      return pic(
        '两光源输入功率相同，效率与波长不同',
        rep(2, (i) => {
          const y = 41 + i * 65
          return (
            lab(70, y, i ? '乙 10 W' : '甲 10 W', 93) +
            arrow(130, y, 199, y, gray) +
            t(163, y - 12, i ? '20%' : '30%', rust) +
            wave(218, y, 114, i ? 57 : 38, 9, i ? rust : blue) +
            t(274, y + 25, i ? '600 nm' : '400 nm')
          )
        }),
        147
      )
    case 'P13-2_4':
      return pic(
        '脉冲激光与其中的光子',
        l(22, 69, 336, 69, gray, 1) +
          graph(
            (x) => 69 - 36 * Math.exp(-((x - 180) ** 2) / 2300) * Math.sin((x - 180) / 4),
            37,
            323,
            rust
          ) +
          t(180, 18, '660 nm', rust) +
          dim(90, 118, 270, '每脉冲 6×10¹² 个光子'),
        151
      )
    case 'P14-1_0':
      return pic(
        '相同来速，分别落在软垫和硬板上',
        split() +
          rep(2, (i) =>
            g(
              91 + 175 * i,
              0,
              ball(0, 30, 10) +
                arrow(0, 43, 0, 77, rust) +
                t(19, 64, 'v', rust) +
                b(-52, 88, 104, i ? 7 : 24, i ? '#d7dfdf' : pale, ink) +
                (i ? '' : p('M-46 100q11 -12 23 0t23 0t23 0t23 0', teal, 1.4)) +
                t(0, 136, i ? '硬板' : '软垫')
            )
          ),
        154
      )
    case 'P15-1_1':
      return pic(
        '质点的振动范围与初始位置',
        l(42, 77, 318, 77, gray) +
          rep(3, (i) => l(65 + i * 115, 71, 65 + i * 115, 83) + t(65 + i * 115, 104, ['−4', '0', '4'][i])) +
          ball(295, 77, 8) +
          t(295, 52, 't = 0', rust) +
          t(330, 105, 'x/cm', gray, 12) +
          t(156, 27, 'x = 4cos(5πt) cm', teal, 15),
        127
      )
    case 'P15-2_2':
      return pic(
        '不同摆长的单摆受同一周期驱动',
        l(27, 34, 329, 34, ink, 3) +
          rep(5, (i) => springBall(49 + i * 62, 34, [47, 85, 59, 74, 43][i], 8)) +
          t(179, 19, '驱动频率 0.50 Hz', rust) +
          t(180, 147, '稳定振动', teal, 13),
        162
      )
    case 'P15-2_4':
      return pic(
        '向上加速的升降平台内的单摆钟',
        b(85, 20, 142, 110, pale, teal) +
          l(75, 131, 237, 131, ink, 4) +
          springBall(156, 30, 74, 8) +
          l(156, 30, 156, 116, gray, 1, '3 4') +
          arrow(252, 112, 252, 29, rust, 2.6) +
          t(296, 79, '2.1 m/s²', rust, 13) +
          arrow(60, 33, 60, 112) +
          t(44, 79, 'g', teal, 16)
      )
    case 'P16-1_2':
      return pic(
        '横波传播方向和两个质点的位置',
        arrow(34, 86, 324, 86, gray) +
          arrow(60, 113, 60, 22, gray) +
          p('M40 46Q60 32 80 46', teal, 2.3) +
          ball(60, 39, 5) +
          l(60, 44, 60, 86, gray, 1, '3 3') +
          l(262, 47, 262, 112, rust, 1.6, '4 4') +
          t(262, 41, '？', rust, 17) +
          t(48, 103, '0') +
          t(262, 131, 'x = 3 m') +
          t(60, 15, '波峰', teal, 12) +
          arrow(113, 40, 207, 40) +
          t(160, 26, '4 m/s', teal) +
          t(331, 91, 'x')
      )
    case 'P16-3_0':
      return pic(
        '接收者向固定声源靠近',
        b(27, 50, 20, 42, pale, teal) +
          p('M47 54L70 35V107L47 88Z', teal, 1.8, pale) +
          rep(4, (i) => g(84 + i * 26, 0, p('M0 37q20 34 0 68', blue, 1.7))) +
          arrow(258, 72, 193, 72, rust) +
          g(282, 68, o(0, -26, 11, warm, ink) + p('M0 -15v33l-15 24M0 18L16 42M-15 9L0 -7L17 5', ink, 4)) +
          t(56, 133, '固定声源', teal) +
          t(282, 133, '接收者')
      )
    case 'P19-1_2':
      return pic(
        '磁场不变，线圈法线翻转半周',
        rep(3, (i) => arrow(25, 36 + i * 32, 335, 36 + i * 32, blue, 1.2)) +
          ellipse(95, 68, 9, 49, 'none', ink) +
          ellipse(264, 68, 9, 49, 'none', ink) +
          arrow(95, 68, 149, 68, rust, 2.7) +
          arrow(264, 68, 210, 68, rust, 2.7) +
          t(145, 56, 'n', rust) +
          t(215, 56, 'n', rust) +
          t(311, 25, 'B', blue) +
          t(181, 21, '翻转 180°', teal) +
          t(96, 139, '初态') +
          t(264, 139, '末态'),
        156
      )
    case 'P19-1_4':
      return pic(
        '磁场垂直线圈平面，大小逐渐变为零',
        field(40, 33, 6, 5) +
          rep(3, (i) => o(92, 75, 43 + i * 3, 'none', ink, 1.5)) +
          t(92, 144, '40 匝', teal) +
          lab(258, 40, 'B₀ → 0', 113, true) +
          t(258, 85, 'R = 8 Ω') +
          t(258, 113, 'q = 15 mC'),
        159
      )
    case 'P20-1_0':
    case 'P20-1_2': {
      const first = k.endsWith('_0')
      return pic(
        '匀强磁场中的矩形线圈和面内转轴',
        field(31, 28, 8, 5) +
          b(44, 38, 119, 66, 'none', ink, 0) +
          l(103, 13, 103, 133, rust, 1.6, '5 3') +
          t(145, 132, '转轴', rust, 13) +
          t(189, 38, 'B', blue) +
          (first
            ? lab(263, 70, '此刻线圈面 ⊥ B', 146)
            : t(269, 44, '50 匝 · 0.40 T') + t(269, 77, '100 rad/s', teal) + t(269, 108, '外接 8 Ω', rust))
      )
    }
    case 'P20-1_1':
      return pic(
        '正弦电压随时间变化',
        arrow(16, 77, 332, 77, gray, 1.3) +
          arrow(36, 131, 36, 15, gray, 1.3) +
          wave(36, 77, 276, 138, 37) +
          l(36, 40, 71, 40, gray, 1.2, '3 3') +
          t(20, 25, 'u', teal) +
          t(330, 97, 't') +
          t(204, 22, 'u = 220√2 sin(100πt) V', ink, 14) +
          dim(71, 129, 209, 'T = ？'),
        161
      )
    case 'P21-2_0':
      return pic(
        '调幅信号及待恢复的音频信号',
        graph((x) => 66 - (18 + 12 * Math.sin(x * 0.067)) * Math.sin(x * 0.94), 20, 172, teal, 1.3) +
          lab(207, 66, '？', 40, true, 18) +
          wave(240, 66, 100, 90, 19, blue) +
          t(95, 122, '已选出的高频信号') +
          t(290, 122, '音频信号'),
        144
      )
    case 'P22-1_0':
      return pic(
        '力传感器输出电压与加载力的线性关系',
        grid(66, 23, 231, 98, 33, 14) +
          axis(66, 121) +
          l(66, 94, 293, 25, teal, 2.6) +
          o(66, 94, 4, rust, rust) +
          t(31, 99, '0.20', rust, 13) +
          t(47, 135, '0') +
          t(35, 22, 'U / V') +
          t(310, 142, 'F / N'),
        154
      )
    case 'P23-1_0':
      return pic(
        '显微镜下连续记录的一个颗粒的位置',
        o(102, 77, 62, sky, blue) +
          p('M58 81L72 54L91 67L109 49L121 76L99 95L115 114L147 88', teal, 1.4, 'none', '3 3') +
          [
            [58, 81],
            [72, 54],
            [91, 67],
            [109, 49],
            [121, 76],
            [99, 95],
            [115, 114],
            [147, 88],
          ]
            .map(([x, y]) => ball(x, y, 4))
            .join('') +
          t(251, 61, '花粉颗粒', teal, 16) +
          t(251, 88, '等时间间隔取样', gray, 13) +
          t(251, 111, '虚线连接记录点', gray, 13)
      )
    case 'P23-1_1':
      return pic(
        '气体初末温度',
        rep(2, (i) => {
          const x = 72 + i * 216
          return (
            b(x - 8, 23, 16, 78, white, ink, 8) +
            o(x, 105, 13, warm, ink) +
            b(x - 4, 77 - i * 44, 8, 29 + i * 44, i ? rust : teal, 'none', 2) +
            o(x, 105, 9, i ? rust : teal, 'none') +
            rep(6, (j) => l(x + 11, 30 + j * 11, x + 17, 30 + j * 11, gray, 1)) +
            t(x, 140, i ? '127 ℃' : '27 ℃')
          )
        }) +
          arrow(128, 76, 234, 76, rust) +
          t(180, 57, '升温', rust),
        155
      )
    case 'P23-1_2':
      return pic(
        '两段靠近过程中分别给出的功',
        rep(3, (i) => {
          const x = 66 + 114 * i,
            r = [39, 21, 13][i]
          return (
            ball(x - r, 44, 8) +
            o(x + r, 44, 8, pale, teal) +
            dim(x - r, 63, x + r, ['无穷远', 'r₀', '更近'][i])
          )
        }) +
          arrow(112, 44, 145, 44, gray) +
          arrow(216, 44, 258, 44, gray) +
          t(97, 114, '分子力做功', teal) +
          t(97, 136, '5×10⁻²¹ J', teal) +
          t(261, 114, '外力克服分子力做功', rust, 13) +
          t(261, 136, '3×10⁻²¹ J', rust),
        154
      )
    case 'P23-1_3':
      return pic(
        '随分子间距变化的势能曲线，最低处对应平衡距离',
        arrow(28, 60, 329, 60, gray) +
          arrow(47, 135, 47, 13, gray) +
          p('M75 15C84 86 104 122 132 122S176 66 312 64', teal, 2.5) +
          l(132, 60, 132, 122, gray, 1, '3 3') +
          ball(132, 122, 3) +
          t(133, 48, 'r₀', teal) +
          t(20, 27, 'Eₚ') +
          t(333, 80, 'r') +
          arrow(289, 28, 215, 28, rust) +
          t(256, 48, '靠近', rust, 13)
      )
    case 'P23-1_4':
      return pic(
        '同温度下对照两组颗粒的大小',
        split() +
          rep(2, (i) => {
            const x = 43 + 175 * i
            return (
              cup(x, 20, 98, 89, 0.7) +
              [
                [20, 44],
                [73, 65],
                [44, 70],
                [62, 38],
              ]
                .map(([a, y]) => ball(x + a, y + 20, i ? 3 : 8))
                .join('') +
              t(x + 49, 135, i ? '乙 · 颗粒较小' : '甲 · 颗粒较大')
            )
          })
      )
    case 'P23-2_1':
      return pic(
        '稀油酸的滴数与量筒读数',
        b(57, 12, 18, 47, pale, ink) +
          p('M57 59l6 14h6l6 -14', ink, 1.5, pale) +
          drop(66, 87) +
          drop(66, 112) +
          arrow(104, 72, 188, 72) +
          t(147, 55, '50 滴') +
          cup(213, 28, 48, 87, 0.6) +
          t(301, 68, '1.0 mL', teal) +
          l(259, 63, 270, 63, teal, 1.5) +
          t(180, 139, '油酸体积分数 0.10%', rust)
      )
    case 'P23-2_3':
      return pic(
        '紧密排列的小立方体和稀疏分子示意',
        split() +
          rep(3, (j) => rep(4, (i) => b(44 + i * 23, 29 + j * 23, 23, 23, pale, teal, 0))) +
          [
            [215, 43],
            [281, 77],
            [236, 94],
            [314, 33],
            [310, 100],
          ]
            .map(([x, y]) => o(x, y, 5, sky, blue))
            .join('') +
          t(90, 130, '液态模型') +
          t(267, 130, '低压气态')
      )
    case 'P23-2_4':
      return pic(
        '同样大小的油滴铺展成面积不同的油膜',
        split() +
          rep(2, (i) => {
            const x = 90 + i * 177
            return (
              drop(x - i * 10, 28) +
              (i ? drop(x + 10, 28) : '') +
              ellipse(x, 80, i ? 68 : 52, i ? 29 : 23, pale, teal) +
              t(x, 85, i ? '400 cm²' : '240 cm²', teal) +
              t(x, 135, i ? '两滴' : '一滴')
            )
          })
      )
    case 'P24-3_0':
      return pic(
        '在同一样品的不同方向测量导热性能',
        b(37, 21, 106, 106, pale, teal, 2) +
          o(90, 74, 7, warm, rust) +
          rep(8, (i) => g(90, 74, arrow(10, 0, 40, 0, rust, 1.5), i * 45)) +
          t(250, 64, '不同方向', ink) +
          t(250, 91, '导热性能相同', teal, 16)
      )
    case 'P24-3_1':
      return pic(
        '细玻璃管插入水中，管内水面待确定',
        cup(75, 60, 205, 75, 0.72) +
          b(162, 15, 30, 110, white, 'none', 0) +
          l(162, 16, 162, 121) +
          l(192, 16, 192, 121) +
          t(177, 80, '？', rust, 20) +
          t(254, 37, '玻璃细管') +
          l(193, 34, 215, 34, gray, 1) +
          t(113, 111, '水', blue)
      )
    case 'P25-2_0':
      return pic(
        '待审查的周期装置能量流向',
        lab(60, 75, '海水', 76) +
          arrow(100, 75, 138, 75, rust) +
          t(119, 55, '吸热', rust, 13) +
          o(180, 75, 37, warm, rust) +
          t(180, 80, '装置') +
          arrow(221, 75, 260, 75, teal) +
          t(241, 55, '全部', teal, 13) +
          lab(304, 75, '机械功', 78) +
          t(180, 137, '声称没有其他影响', gray, 13)
      )
    case 'P25-2_2':
      return pic(
        '开门冰箱和密闭房间之间的热量交换',
        b(87, 13, 251, 126, 'none', ink, 6) +
          b(110, 34, 68, 84, sky, blue) +
          t(144, 83, '冰箱', blue) +
          arrow(30, 77, 109, 77, gray) +
          t(49, 57, '100 W') +
          arrow(178, 58, 294, 58, rust) +
          t(235, 44, '放热量？', rust) +
          arrow(298, 93, 178, 93, teal) +
          t(238, 115, '12 kJ / min', teal) +
          t(304, 30, '房间', gray, 12)
      )

    case 'P26-1_3':
      return pic(
        '基态氢原子吸收光子，终态待定',
        l(48, 117, 309, 117) +
          l(48, 28, 308, 28, gray, 1.5, '4 4') +
          t(27, 33, '？', rust) +
          t(25, 123, '1') +
          arrow(187, 114, 187, 32) +
          wave(72, 74, 83, 21, 9, rust) +
          t(112, 59, '12.75 eV', rust) +
          t(263, 82, 'Eₙ = −13.6/n²', teal, 13) +
          t(189, 140, '基态')
      )
    case 'P26-2_0':
    case 'P26-2_1': {
      const intro = k.endsWith('_0')
      return pic(
        '光照光电管阴极的示意',
        b(110, 28, 196, 92, white, gray, 44) +
          p('M163 44Q110 74 163 104', teal, 5) +
          l(253, 49, 253, 99, ink, 4) +
          l(137, 74, 97, 74) +
          l(253, 74, 320, 74) +
          g(56, 20, wave(0, 0, 81, 20, 5, rust) + arrow(81, 0, 101, 0, rust), 24) +
          t(95, 15, intro ? '同频率' : '4.5 eV', rust, 13) +
          t(152, 140, intro ? '光强增大' : '逸出功 2.2 eV') +
          t(271, 140, intro ? '条件相同' : '遏止电压？', teal, 13)
      )
    }
    case 'P26-2_4':
      return pic(
        '同一光源照射不同金属',
        lab(180, 22, '频率 ν → 0.8ν', 137, true) +
          rep(2, (i) => g(180, 35, arrow(0, 0, 75, 0, rust), i ? 32 : 148)) +
          b(40, 82, 115, 15, pale, teal) +
          b(205, 82, 115, 15, sky, blue) +
          t(97, 121, '甲 2.2 eV') +
          t(262, 121, '乙 3.0 eV'),
        140
      )
    case 'P26-3_1':
      return pic(
        '电子的动量与物质波',
        particle(62, 45, '−') +
          arrow(82, 45, 157, 45) +
          t(241, 50, '3.3×10⁻²⁴ kg·m/s') +
          wave(39, 93, 282, 94, 15) +
          dim(133, 119, 227, '波长 λ = ？')
      )
    case 'P26-3_2':
      return pic(
        '电子从静止经过不同加速电压',
        rep(2, (i) => {
          const y = 42 + i * 67
          return (
            particle(41, y, '−') +
            arrow(56, y, 94, y, gray) +
            lab(153, y, i ? '900 V' : '100 V', 102) +
            arrow(217, y, 251, y, gray) +
            t(292, y + 5, i ? 'λ′ = ？' : 'λ', i ? rust : teal, 16)
          )
        })
      )
    case 'P26-3_3':
      return pic(
        '电子和质子分别加速后垂直进入相同磁场',
        field(250, 35, 5, 5) +
          t(289, 20, 'B', blue) +
          rep(2, (i) => {
            const y = 49 + i * 54
            return (
              particle(36, y, i ? '+' : '−') +
              arrow(57, y, 90, y) +
              lab(147, y, '|ΔU| 相同', 102) +
              arrow(205, y, 242, y)
            )
          }) +
          t(150, 146, '质子与电子的质量比为 1836', ink, 13),
        162
      )
    case 'P26-3_4':
      return pic(
        '两束中子的波长示意',
        wave(38, 44, 207, 46, 15) +
          wave(38, 107, 207, 69, 15, blue) +
          t(294, 48, '甲 45 meV', teal, 13) +
          t(294, 111, '乙 ？', blue) +
          t(177, 145, 'λ甲 ∶ λ乙 = 2 ∶ 3'),
        160
      )
    case 'P27-1_0':
      return pic(
        '母核质量数与原子序数已知',
        t(64, 66, 'C', teal, 29) +
          t(46, 46, '14', teal) +
          t(46, 72, '6', teal) +
          arrow(98, 56, 215, 56) +
          t(157, 39, 'β⁻ 衰变', rust) +
          t(279, 66, 'X', ink, 29) +
          t(261, 46, 'A', ink) +
          t(261, 72, 'Z', ink) +
          t(180, 109, '子核的 A 和 Z 分别是多少？', gray, 14),
        128
      )
    case 'P27-1_1':
      return pic(
        '未衰变核素质量的时间记录',
        arrow(36, 79, 331, 79, gray) +
          rep(4, (i) => o(51 + i * 82, 79, 4, i ? teal : rust) + t(51 + i * 82, 105, i * 6 + ' h')) +
          t(51, 55, '80 mg', rust) +
          t(297, 55, '？', rust) +
          dim(51, 22, 133, '6 h'),
        129
      )
    case 'P27-1_2':
      return flow(
        '多次衰变前后的两种核素',
        ['A = 238', 'α 与 β⁻', 'A = 206'],
        ['母核', '多次衰变', '子核'],
        ['Z = 92', '', 'Z = 82']
      )
    case 'P27-1_3':
      return compare(
        '计数器读数与本底',
        ['时间', '总计数率', '本底'],
        [
          ['0 h', '420 次/分', '20 次/分'],
          ['12 h', '120 次/分', '20 次/分'],
          ['24 h', '？', '20 次/分'],
        ]
      )
    case 'P27-1_4':
      return pic(
        '现有母核子核数量比',
        rep(8, (i) => o(47 + i * 38, 60, 12, i ? pale : warm, i ? teal : rust)) +
          t(47, 102, '母核 1', rust) +
          t(197, 102, '子核 7', teal) +
          t(179, 23, '矿物当前的核数比', ink),
        127
      )
    case 'P27-2_0':
    case 'P27-2_1':
    case 'P27-2_2':
    case 'P27-2_3':
    case 'P27-2_4': {
      const nucleus = (x, y, n) =>
        g(
          x,
          y,
          rep(n, (i) =>
            o(
              Math.round((i % 4) * 11 - (Math.min(n, 4) - 1) * 5.5),
              Math.floor(i / 4) * 10 - 5 * (Math.ceil(n / 4) - 1),
              7,
              i % 2 ? sky : warm,
              i % 2 ? blue : rust
            )
          )
        )
      if (k.endsWith('_0'))
        return pic(
          '裂变与聚变的核数示意，圆的大小仅示意',
          split() +
            ball(90, 36, 22) +
            arrow(90, 63, 90, 96) +
            ball(70, 110, 13) +
            ball(110, 110, 13) +
            t(90, 145, '重核裂变') +
            ball(249, 32, 9) +
            ball(285, 32, 9) +
            arrow(267, 50, 267, 85) +
            ball(267, 108, 16) +
            t(267, 145, '轻核聚变'),
          161
        )
      if (k.endsWith('_1'))
        return pic(
          '核反应的总静质量差',
          l(36, 38, 166, 38, teal, 3) +
            l(193, 101, 323, 101, blue, 3) +
            l(166, 38, 300, 38, gray, 1, '3 3') +
            arrow(234, 39, 234, 99, rust) +
            t(98, 66, '反应前') +
            t(258, 126, '反应后') +
            t(286, 76, '0.020 u', rust),
          145
        )
      if (k.endsWith('_3'))
        return pic(
          '静止母核衰变后的两个产物',
          o(180, 65, 18, warm, rust) +
            arrow(146, 65, 87, 65) +
            arrow(214, 65, 264, 65) +
            nucleus(53, 65, 4) +
            o(299, 65, 16, pale, teal) +
            t(53, 111, 'α 粒子') +
            t(180, 111, '静止母核') +
            t(299, 111, '子核') +
            t(180, 137, '释放 5.10 MeV', rust)
        )
      if (k.endsWith('_2'))
        return pic(
          '两个氘核聚变，核子数示意',
          nucleus(45, 67, 2) +
            t(81, 71, '+') +
            nucleus(117, 67, 2) +
            arrow(147, 67, 212, 67) +
            nucleus(246, 67, 3) +
            t(283, 71, '+') +
            o(310, 67, 7, sky, blue) +
            t(81, 109, '两个氘核') +
            t(246, 109, '氦 3') +
            t(310, 109, '中子') +
            t(180, 27, '聚变', teal),
          135
        )
      return pic(
        '氦核拆成两个氘核',
        nucleus(70, 66, 4) +
          arrow(120, 66, 203, 66) +
          nucleus(240, 66, 2) +
          t(271, 70, '+') +
          nucleus(301, 66, 2) +
          t(70, 113, '氦 4') +
          t(272, 113, '两个氘核') +
          t(180, 24, '外界供能', rust),
        137
      )
    }
    case 'P28-1_0':
      return pic(
        '木星与卫星位置的望远镜观测示意',
        o(176, 75, 39, warm, rust) +
          rep(3, (i) => p('M142 ' + (55 + i * 17) + 'q35 9 68 0', '#b17d56', 3.5)) +
          [
            [38, 70],
            [109, 80],
            [246, 74],
            [325, 65],
          ]
            .map(([x, y]) => o(x, y, 5, pale, teal))
            .join('') +
          t(176, 138, '木星') +
          t(73, 43, '卫星', teal)
      )
    case 'P28-1_2':
      return pic(
        '同亮度下两种灯的功率比较',
        rep(2, (i) =>
          g(
            79 + 202 * i,
            45,
            o(0, 0, 22, '#fff3b8', '#976012') +
              b(-9, 20, 18, 13, sky, ink) +
              t(0, 62, i ? '10 W' : '60 W', rust)
          )
        ) +
          arrow(125, 47, 235, 47, teal) +
          t(180, 30, '换灯', teal) +
          t(180, 138, '100 盏 · 每天点亮 5 h')
      )
    case 'P28-1_3':
      return pic(
        '白天发电与夜间用电时段',
        grid(40, 23, 280, 96, 70, 16) +
          b(41, 23, 136, 96, warm, 'none', 0) +
          b(50, 87, 120, 32, pale, teal, 1) +
          b(188, 55, 120, 64, pale, teal, 1) +
          t(110, 45, '光伏 6 kW', rust) +
          t(110, 108, '用电 2 kW', teal) +
          t(248, 89, '用电 4 kW', teal) +
          t(110, 140, '白天 6 h') +
          t(248, 140, '夜间 6 h'),
        156
      )
    case 'P29-1_0':
      return pic(
        '超声探头、组织界面与流动的血液',
        b(26, 44, 48, 58, pale, teal) +
          p('M74 44L180 24V122L74 102Z', blue, 1.3, sky) +
          wave(79, 73, 92, 19, 8) +
          l(180, 15, 180, 128, ink, 2.4) +
          rep(3, (i) => ellipse(215 + i * 42, 80 + (i % 2) * 12, 12, 5, warm, rust)) +
          arrow(210, 42, 320, 42, rust) +
          t(268, 27, '血流', rust) +
          t(50, 130, '探头') +
          t(180, 144, '组织界面'),
        161
      )
    case 'P30-1_0':
      return pic(
        '地球、向右飞行的飞船及光束',
        o(47, 75, 24, sky, blue) +
          p('M104 62L158 62L183 75L158 88H104L114 75Z', ink, 1.8, pale) +
          o(145, 74, 6, white, teal) +
          arrow(110, 40, 178, 40) +
          t(144, 27, '0.6c', teal) +
          wave(190, 75, 114, 23, 8, rust) +
          arrow(305, 75, 329, 75, rust) +
          t(261, 51, '光束', rust) +
          t(47, 125, '地球') +
          t(144, 125, '飞船'),
        145
      )
    case 'P30-1_1':
    case 'P30-1_4': {
      const ship = k.endsWith('_4')
      return pic(
        '两套参考系对同一对事件的计时',
        rep(2, (i) => {
          const y = 32 + i * 69
          return (
            t(58, y + 6, (i ? (ship ? '空间站' : '实验室') : ship ? '飞船' : '粒子') + '系') +
            l(121, y, 315, y, gray) +
            o(121, y, 5, teal) +
            o(315, y, 5, teal) +
            t(215, y + 25, i ? (ship ? '5 s' : '？') : ship ? '4 s' : '3 μs', rust, 15)
          )
        }) + t(215, 80, ship ? '两次发光事件' : '相对速率 0.8c', gray, 13)
      )
    }
    case 'P33-1_0':
      return pic(
        '从同一点发车，在多个位置测量车速',
        l(27, 92, 331, 92, gray, 2) +
          b(25, 65, 47, 17, pale, teal) +
          o(36, 87, 5, gray) +
          o(61, 87, 5, gray) +
          arrow(49, 48, 105, 48, rust) +
          t(77, 34, 'v₀ ≠ 0', rust) +
          rep(3, (i) => {
            const x = 138 + i * 81
            return (
              l(x, 80, x, 101, ink) + t(x, 122, ['x₁', 'x₂', 'x₃'][i]) + t(x, 65, ['v₁', 'v₂', 'v₃'][i], teal)
            )
          }) +
          t(48, 122, 'O')
      )
    default:
      return ''
  }
}
;
// plates-chemistry.js
'use strict'
function chemistrySupplement(q) {
  const {
    ink,
    teal,
    gold,
    rust,
    gray,
    pale,
    warm,
    blue,
    sky,
    white,
    t,
    p,
    l,
    b,
    o,
    ellipse,
    rep,
    g,
    arrow,
    dim,
    lab,
    graph,
    pic,
    grid,
    wave,
    cup,
    drop,
    split,
    particle,
    flow,
    compare,
  } = plateKit
  const k = q.key
  const tube = (x, y, solution = sky) =>
    g(
      x,
      y,
      p('M-12 27H12V75A12 12 0 0 1 -12 75Z', 'none', 0, solution) +
        p('M-16 0H-12V75A12 12 0 0 0 12 75V0H16', ink, 1.6) +
        l(-11, 27, 11, 27, gray, 1)
    )
  const flask = (x, y, z) =>
    g(
      x,
      y,
      p('M-21 6Q-30 23 -17 29H17Q30 23 21 6Z', 'none', 0, sky) +
        p('M-10 -45H-7V-18C-7 -12 -31 -7 -24 19Q-21 29 -16 29H16Q21 29 24 19C31 -7 7 -12 7 -18V-45H10', ink) +
        l(-8, -30, 8, -30, rust, 1.5) +
        l(-20, 6, 20, 6, blue, 1),
      0,
      z
    )
  const bottle = (x, y, open = false) =>
    g(
      x,
      y,
      b(-25, -10, 50, 44, '#eaf2b9', 'none') +
        p('M-14 -37H-11V-25L-25 -14V35H25V-14L11 -25V-37H14', ink) +
        (open ? '' : b(-12, -46, 24, 14, warm, ink, 2)) +
        l(-24, -10, 24, -10, teal, 1.2)
    )
  const sun = (x, y) =>
    g(
      x,
      y,
      o(0, 0, 9, '#fff3b8', '#b18321') + rep(8, (i) => g(0, 0, l(13, 0, 18, 0, '#b18321', 1.6), i * 45))
    )
  const circle = (x, y, s, f = pale, c = teal, r = 22) => o(x, y, r, f, c) + t(x, y + 5, s, c, 14)
  const salt = (x, y, n = 3) =>
    g(
      x,
      y,
      rep(n, (j) => rep(n, (i) => particle(i * 23, j * 23, (i + j) % 2 ? '+' : '−', 10)))
    )
  const pair = (x, y, a, c) =>
    g(x, y, l(-23, 0, 23, 0, ink, 2) + circle(-23, 0, a, pale, teal, 16) + circle(23, 0, c, warm, rust, 16))
  const atoms = (x, y, units) =>
    g(
      x,
      y,
      rep(units.length - 1, (i) => l(42 * i, 0, 42 * (i + 1), 0, gray, 2.8)) +
        units
          .map((symbol, i) => circle(42 * i, 0, symbol, i % 2 ? sky : pale, i % 2 ? blue : teal, 16))
          .join('')
    )
  const triangle = (x, y, a, c, d) =>
    g(
      x,
      y,
      p('M-26 12L0 -10L26 12', gray, 2.6) +
        circle(-28, 13, a, sky, blue, 12) +
        circle(0, -10, c, warm, rust, 16) +
        circle(28, 13, d, sky, blue, 12)
    )
  const process = (title, labels) =>
    pic(
      title,
      rep(4, (i) => {
        const x = 51 + i * 86
        return (
          b(x - 37, 36, 74, 55, i === 3 ? warm : pale, 'none', 5) +
          t(x, 68, labels[i], i === 3 ? rust : teal, 13) +
          (i < 3 ? arrow(x + 38, 63, x + 48, 63, gray, 1.2) : '')
        )
      }),
      125
    )
  const gas = (left, right, formula = '气体') =>
    pic(
      '气体容器及给定数据',
      b(32, 26, 112, 90, 'none', ink, 9) +
        rep(12, (i) =>
          o(46 + (i % 4) * 26 + (i % 3) * 3, 38 + Math.floor(i / 4) * 28 + (i % 3) * 4, 4, sky, blue)
        ) +
        t(88, 138, formula, teal) +
        lab(249, 45, left, 160) +
        lab(249, 93, right, 160, true)
    )
  const nuclide = (x, y, s, m, z, charge = '') =>
    g(
      x,
      y,
      t(0, 8, s, teal, 28) +
        t(-21, -9, m, ink, 14, 'end') +
        t(-21, 15, z, ink, 14, 'end') +
        (charge ? t(19, -10, charge, rust, 15, 'start') : '')
    )
  const sampleList = (title, labels) =>
    pic(
      title,
      rep(labels.length, (i) => {
        const x = 180 + (i - (labels.length - 1) / 2) * (340 / labels.length)
        return tube(x, 19, [pale, sky, warm, '#f0eefb'][i]) + t(x, 131, labels[i], ink, 13)
      }),
      150
    )
  const choiceGrid = (title, values) =>
    pic(
      title,
      rep(4, (i) => lab(95 + (i % 2) * 170, 35 + Math.floor(i / 2) * 51, values[i], 145, false, 14)),
      122
    )
  const carbonRing = (x, y, r = 26) =>
    g(x, y, p('M0 -30L26 -15V15L0 30L-26 15V-15Z', ink, 1.8) + o(0, 0, 16, 'none', teal), 0, r / 30)
  switch (k) {
    case 'C01-1_0':
      return pic(
        '待分类的四份样品',
        cup(14, 39, 61, 57, 0.7, '#f2f9fc') +
          b(108, 39, 55, 57, sky, ink) +
          rep(5, (i) => o(118 + (i % 3) * 16, 52 + Math.floor(i / 3) * 23 + (i % 2) * 6, 3, pale, teal)) +
          cup(197, 39, 59, 57, 0.67) +
          b(205, 48, 17, 20, white, blue, 2) +
          b(226, 53, 20, 19, '#e4f4ff', blue, 2) +
          ellipse(313, 92, 33, 6, pale, gray) +
          rep(12, (i) =>
            o(295 + 8 * (i % 6), 78 + Math.floor(i / 6) * 9 - 3 * (i % 2), 5, i % 3 ? gray : rust, ink, 1)
          ) +
          ['石灰水', '空气', '冰和水', '铁粉与铁锈']
            .map((s, i) => t([44, 135, 227, 313][i], 125, s, ink, 13))
            .join(''),
        146
      )
    case 'C01-1_1':
      return process('按要求一步转化', ['单质', '碱性氧化物', '碱', '盐'])
    case 'C01-1_3':
      return pic(
        '含水溶性盐的氢氧化铁胶体',
        cup(36, 16, 118, 113, 0.85, '#fce2cd') +
          rep(8, (i) =>
            o(55 + (i % 3) * 36, 48 + Math.floor(i / 3) * 29 + 4 * (i % 2), 6, '#cf713f', '#95401f')
          ) +
          rep(8, (i) =>
            o(70 + (i % 3) * 30, 62 + Math.floor(i / 3) * 23 + 2 * (i % 2), 2, i % 2 ? teal : blue, 'none')
          ) +
          lab(251, 42, 'Fe(OH)₃ 胶粒', 145, true) +
          t(252, 82, '混有少量 NaCl') +
          t(252, 113, '目标 · 除盐留胶', teal, 13)
      )
    case 'C01-2_0':
      return pic(
        '四种常温下的样品示意',
        rep(4, (i) => ellipse(50 + 87 * i, 97, 37, 8, white, gray)) +
          p('M29 83l8 -18 23 -4 9 15 -4 13h-32Z', blue, 1.5, sky) +
          rep(3, (i) => ellipse(137, 80 - i * 6, 20, 8, 'none', rust)) +
          p('M157 68q7 -12 -4 -25', rust, 2) +
          rep(5, (i) => b(205 + 12 * (i % 3), 68 + Math.floor(i / 3) * 12, 11, 11, pale, teal, 1)) +
          g(309, 72, b(-16, -17, 33, 36, sky, blue, 3), -15) +
          ['蔗糖', '铜丝', 'NaCl', '干冰'].map((s, i) => t(50 + 87 * i, 126, s)).join(''),
        145
      )
    case 'C01-2_1':
      return pic(
        '两种试剂混合，目标净离子方程式',
        g(78, 13, tube(0, 0, pale), -24, 0.73) +
          g(276, 13, tube(0, 0, warm), 24, 0.73) +
          arrow(112, 75, 145, 89) +
          arrow(244, 75, 214, 89) +
          cup(149, 38, 61, 66, 0.65) +
          t(180, 134, 'H⁺ + OH⁻ → H₂O', teal, 16)
      )
    case 'C01-3_0':
      return pic(
        '无色透明溶液的题设限制',
        cup(49, 25, 87, 94, 0.77, '#f4fafb') +
          t(93, 87, '？', teal, 22) +
          lab(243, 44, '无色透明', 121) +
          lab(243, 96, '大量共存', 121, true),
        143
      )
    case 'C01-3_1':
      return pic(
        '紫色石蕊在待测液中的颜色变化',
        tube(84, 13, '#cfc0e4') +
          tube(276, 13, '#efa09b') +
          arrow(123, 58, 236, 58, gray) +
          t(180, 40, '加入待测液', teal, 13) +
          t(84, 129, '紫色石蕊') +
          t(276, 129, '变红', rust)
      )
    case 'C02-1_0':
      return pic(
        '钠与硫酸铜水溶液接触之前',
        cup(95, 52, 112, 78, 0.74, '#b3dff6') +
          b(141, 14, 18, 16, '#e4edef', ink, 2) +
          arrow(150, 35, 150, 64, gray) +
          t(180, 26, 'Na', teal) +
          t(150, 109, 'CuSO₄(aq)', blue, 15) +
          t(271, 94, '现象？', rust)
      )
    case 'C02-2_0':
      return pic(
        '新制氯水作用于布条前后',
        bottle(61, 74) +
          p('M110 42h67v53h-67Z', rust, 1.6, '#e98868') +
          arrow(194, 67, 235, 67) +
          p('M250 42h67v53h-67Z', gray, 1.5, '#fffaf4') +
          t(60, 134, '新制氯水') +
          t(143, 124, '有色布条', rust) +
          t(283, 124, '褪色', gray)
      )
    case 'C02-2_1':
      return pic(
        '避光密闭与敞口光照的两瓶氯水',
        split() +
          b(31, 11, 113, 99, '#e6e9e6', 'none', 5) +
          bottle(87, 69) +
          bottle(257, 69, true) +
          sun(309, 28) +
          t(86, 133, '密闭避光 · 新制', ink, 13) +
          t(268, 133, '敞口 · 长期光照', ink, 13)
      )
    case 'C02-3_0':
      return pic(
        '按化学式追踪氧原子',
        lab(70, 66, '0.20 mol', 106) +
          t(190, 74, 'Al₂(SO₄)₃', ink, 23) +
          arrow(255, 66, 287, 66, gray) +
          circle(316, 66, 'O', warm, rust, 19) +
          t(316, 112, '？ mol', rust),
        133
      )
    case 'C02-3_1':
      return pic(
        '水分子的元素组成与给定原子序数',
        triangle(83, 64, 'H', 'O', 'H') +
          t(83, 128, '9.0 g H₂O') +
          t(247, 41, '原子序数', teal) +
          t(247, 72, 'H  1　　O  8') +
          lab(247, 113, '电子 ？ mol', 122, true)
      )
    case 'C02-3_2':
      return pic(
        '混合气体中两种分子的构成示意',
        atoms(42, 42, ['O', 'O']) +
          triangle(67, 98, 'O', 'O', 'O') +
          lab(231, 42, '质量合计 16.0 g', 174) +
          lab(231, 100, '分子总数 0.40Nₐ', 174, true)
      )
    case 'C02-4_0':
      return pic(
        '比较取样条件和物质状态',
        b(31, 26, 303, 85, 'none', ink, 6) +
          rep(4, (i) => l(66 + i * 75, 29, 66 + i * 75, 42, gray, 1.4)) +
          rep(4, (i) => t(66 + i * 75, 76, ['温度', '压强', '体积', '物态'][i], teal)) +
          t(180, 136, '目标 · 约 1 mol 分子', rust)
      )
    case 'C02-4_1':
      return gas('3.6 g · 2.4 L', 'Vₘ = 24.0 L/mol', '待求摩尔质量')
    case 'C02-4_2':
      return pic(
        '混合气体中 CO 和 CO₂ 的总体积与总质量',
        atoms(63, 45, ['C', 'O']) +
          atoms(43, 108, ['O', 'C', 'O']) +
          lab(251, 46, '合计 6.72 L', 145) +
          lab(251, 106, '合计 10.0 g', 145, true)
      )
    case 'C02-5_0':
      return pic(
        '用固体配制溶液所需的器材',
        flask(62, 76, 1.2) +
          cup(155, 44, 54, 65) +
          p('M260 95h78v14h-78ZM271 82h56v13h-56Z', ink, 1.4, pale) +
          b(272, 98, 33, 8, white, teal, 1) +
          t(62, 135, '容量瓶') +
          t(181, 135, '烧杯') +
          t(296, 135, '天平')
      )
    case 'C02-5_1':
      return pic(
        '可选的三种容量瓶',
        rep(
          3,
          (i) => flask(65 + i * 115, 75, [0.78, 1, 1.2][i]) + t(65 + i * 115, 137, [100, 250, 500][i] + ' mL')
        )
      )
    case 'C03-1_1':
      return pic(
        '氯化亚铁中混有少量氯化铁',
        cup(36, 30, 97, 90, 0.78, pale) +
          t(85, 84, '待提纯', teal) +
          lab(242, 50, 'FeCl₂ 溶液', 134) +
          lab(242, 98, '少量 FeCl₃', 134, true)
      )
    case 'C03-1_3':
      return pic(
        '待检验的铁盐溶液和可选试剂，位置不代表加入顺序',
        tube(66, 24, pale) +
          t(66, 136, '待测液') +
          bottle(196, 76) +
          t(196, 136, '新制氯水') +
          tube(302, 24, '#f2faf8') +
          t(302, 136, 'KSCN')
      )
    case 'C03-2_0':
      return compare(
        '支架两项性能要求',
        ['指标', '最低要求', '最高限值'],
        [
          ['抗拉强度', '400 MPa', '—'],
          ['年腐蚀深度', '—', '0.05 mm'],
        ]
      )
    case 'C04-1_0':
      return choiceGrid('四组比较对象', ['Na 与 Na⁺', 'O₂ 与 O₃', '金刚石与石墨', '¹²C 与 ¹⁴C'])
    case 'C04-1_1':
      return pic(
        '核素符号与离子所带电荷',
        nuclide(94, 67, 'Cl', 37, 17, '−') +
          lab(243, 68, '中子数 + 电子数', 154, true) +
          t(245, 108, '？', rust, 17),
        127
      )
    case 'C04-1_4':
      return compare(
        '两种核素的微粒信息',
        ['对象', '电子数', '中子数'],
        [
          ['X²⁺', '18', '质子数 + 2'],
          ['另一核素', '未给出', '比前者少 2'],
        ]
      )
    case 'C04-3_0':
      return pic(
        '分别检验离子键和共价键',
        ellipse(141, 66, 85, 46, pale, teal) +
          ellipse(220, 66, 85, 46, '#fbe3c466', rust) +
          t(105, 72, '离子键', teal) +
          t(256, 72, '共价键', rust) +
          t(180, 72, '？', ink, 21),
        135
      )
    case 'C04-3_1':
      return pic(
        '液态水沸腾，水蒸气逸出',
        cup(37, 26, 107, 98, 0.58) +
          rep(8, (i) => o(55 + (i % 4) * 23, 87 + 19 * Math.floor(i / 4), 3 + (i % 3), white, blue, 1)) +
          rep(3, (i) => p('M' + (62 + i * 28) + ' 50q-8 -8 0 -16t0 -16', blue, 1.7)) +
          t(254, 47, 'H₂O (l)', teal, 17) +
          arrow(254, 58, 254, 85) +
          t(254, 111, 'H₂O (g)', teal, 17)
      )
    case 'C04-3_2':
      return pic(
        '氯化铵化学式及样品物质的量',
        t(90, 65, 'NH₄Cl', teal, 25) +
          t(90, 97, '0.20 mol') +
          arrow(157, 73, 201, 73, gray) +
          lab(269, 46, 'N—H 键', 120) +
          t(269, 93, '共用电子数？', rust),
        130
      )
    case 'C04-3_3':
      return pic(
        '两种钠的含氧化合物和微粒总量',
        lab(79, 35, 'Na₂O₂', 105) +
          lab(79, 97, 'Na₂O', 105) +
          p('M138 35H153V97H138M153 66H180', gray, 1.5) +
          lab(264, 35, 'Na⁺  0.60 mol', 134, true) +
          lab(264, 97, 'O 原子 0.50 mol', 134, true),
        136
      )
    case 'C04-3_4':
      return pic(
        '需同时满足的两种结构变化',
        salt(56, 28) +
          pair(267, 53, 'X', 'Y') +
          split() +
          t(81, 124, '离子晶格破坏') +
          t(267, 124, '新共价键形成')
      )
    case 'C05-1_0':
      return pic(
        '向不同体系通入二氧化硫，比较反应性质',
        lab(180, 23, 'SO₂', 86, true) +
          rep(4, (i) => {
            const x = 53 + i * 85
            return (
              arrow(180, 42, x, 68, gray, 1.3) +
              lab(x, 96, ['品红', '酸性 KMnO₄', 'NaOH', '石蕊'][i], 80, false, 12)
            )
          }),
        132
      )
    case 'C05-3_0':
      return pic(
        '铵盐与碱共热，生成气体的检验',
        g(
          54,
          68,
          p('M0 -14H139M139 14H0A14 14 0 0 1 0 -14', ink, 1.8) + p('M-8 3q32 -13 66 7H-5Z', gray, 1, pale),
          6
        ) +
          arrow(204, 84, 249, 84, gray) +
          t(289, 88, '检验？', rust) +
          t(76, 28, '铵盐与碱') +
          l(77, 36, 81, 67, gray, 1.2) +
          t(82, 113, '加热', rust)
      )
    case 'C05-4_0':
      return pic(
        '光伏电池片与石英光纤的用途',
        split() +
          g(
            32,
            43,
            p('M0 63L17 0H125L108 63Z', blue, 2, sky) +
              rep(5, (i) => l(17 + 18 * i, 61, 34 + 18 * i, 2, blue, 1)) +
              rep(2, (i) => l(12 - i * 6, 21 + i * 21, 119 - i * 6, 21 + i * 21, blue, 1))
          ) +
          sun(47, 21) +
          p('M211 95C239 97 268 38 316 53', ink, 18) +
          p('M211 95C239 97 268 38 316 53', pale, 14) +
          p('M211 95C239 97 268 38 316 53', teal, 4) +
          ellipse(317, 53, 5, 8, sky, blue) +
          t(90, 133, '光伏电池') +
          t(266, 133, '石英光纤')
      )
    case 'C05-4_1':
      return pic(
        '氢氧化钠溶液瓶的磨口处',
        b(59, 63, 85, 65, pale, ink) +
          b(82, 33, 39, 30, white, ink, 0) +
          p('M74 18H129V34H119L113 51H91L85 34H74Z', ink, 1.6, sky) +
          t(102, 102, 'NaOH') +
          l(123, 42, 196, 42, rust) +
          t(249, 47, '磨口玻璃塞', rust) +
          t(246, 104, '长期存放', teal)
      )
    case 'C05-4_2':
      return pic(
        '硅酸盐组分与氧化物形式',
        lab(180, 28, 'Ca₂Al₂SiO₇', 149, false, 17) +
          rep(3, (i) => {
            const x = 71 + i * 109
            return arrow(180, 48, x, 77, gray) + lab(x, 102, ['CaO', 'Al₂O₃', 'SiO₂'][i], 78, true)
          }),
        137
      )
    case 'C06-3_0':
      return pic(
        '恒温恒容密闭容器中的可逆反应',
        b(32, 24, 296, 99, 'none', ink, 7) +
          lab(102, 73, '反应物', 100) +
          lab(258, 73, '生成物', 100, true) +
          arrow(162, 63, 198, 63, teal) +
          arrow(198, 83, 162, 83, rust) +
          t(180, 144, '达到平衡后', gray, 13),
        159
      )
    case 'C06-3_4':
      return pic(
        '恒温恒容下两种气体共存',
        b(35, 24, 290, 91, '#ffefdf', ink, 6) +
          rep(7, (i) => o(54 + i * 42, 39 + (i % 2) * 55, 4, '#ce754d', rust)) +
          b(76, 55, 206, 29, white, 'none', 3) +
          t(179, 76, '2NO₂(g) ⇌ N₂O₄(g)', ink, 17) +
          t(181, 139, '只有 NO₂ 显色', rust)
      )
    case 'C07-1_1':
      return pic(
        '分子式和四个待连接的碳原子',
        t(180, 36, 'C₄H₁₀', teal, 22) +
          rep(4, (i) => circle(69 + 74 * i, 84, 'C', pale, teal, 18)) +
          t(180, 134, '碳骨架怎样连接？', gray)
      )
    case 'C07-1_4':
      return pic(
        '未知烷烃的组成和取代信息',
        lab(87, 67, 'CₓH₁₂', 110, false, 17) +
          arrow(153, 67, 203, 67) +
          lab(271, 67, '一种一氯代物', 124, true) +
          t(177, 40, '取代', gray, 13),
        121
      )
    case 'C07-2_0':
      return pic(
        '用同一种试剂检验两份样品',
        tube(70, 23, '#f8fcfa') +
          tube(290, 23, '#f8fcfa') +
          lab(180, 33, '同一试剂', 96) +
          arrow(150, 55, 102, 75) +
          arrow(210, 55, 258, 75) +
          t(69, 134, '乙醇水溶液') +
          t(290, 134, '乙酸水溶液')
      )
    case 'C07-3_0':
      return pic(
        '判断不同物质能否水解及其产物',
        rep(4, (i) =>
          lab(80 + (i % 2) * 87, 41 + Math.floor(i / 2) * 53, ['淀粉', '油脂', '蛋白质', '葡萄糖'][i], 75)
        ) +
          arrow(213, 68, 273, 68) +
          t(243, 48, '完全水解', teal, 13) +
          circle(307, 68, '？', warm, rust),
        131
      )
    case 'C07-3_1':
      return pic(
        '油脂与蛋白质性质辨析',
        split() +
          drop(90, 43, '#b78320') +
          ellipse(90, 83, 48, 14, '#fff2b2', '#b78320') +
          ellipse(272, 63, 37, 48, warm, ink) +
          ellipse(272, 69, 29, 36, white, gray) +
          o(271, 76, 15, gold, '#ba761b') +
          t(90, 135, '油脂') +
          t(273, 135, '鸡蛋清中的蛋白质')
      )
    case 'C08-1_3':
      return pic(
        '从含四种杂质的粗盐到较纯的晶体',
        b(17, 14, 143, 117, pale, 'none', 6) +
          t(88, 39, '粗盐中的杂质', teal) +
          t(88, 64, '泥沙 · MgCl₂') +
          t(88, 90, 'CaCl₂ · Na₂SO₄') +
          arrow(171, 74, 233, 74, gray) +
          t(202, 55, '除杂', rust) +
          rep(7, (i) =>
            g(261 + (i % 4) * 19, 59 + 17 * Math.floor(i / 4), b(-8, -8, 16, 16, sky, blue, 1), i * 12)
          ) +
          t(292, 115, 'NaCl 晶体'),
        145
      )
    case 'C08-2_0':
      return pic(
        '两种石油加工过程',
        b(22, 38, 81, 65, '#f0e5cd', ink) +
          ellipse(62, 37, 40, 8, '#e6d9bc', ink) +
          t(62, 78, '石油') +
          arrow(112, 70, 206, 39, gray) +
          arrow(112, 70, 206, 104, gray) +
          lab(269, 39, '分馏', 107) +
          lab(269, 104, '裂化', 107, true)
      )
    case 'C08-2_1':
      return pic(
        '从氧化铝到金属铝',
        rep(7, (i) => o(40 + (i % 4) * 18, 56 + 17 * Math.floor(i / 4), 10, pale, teal)) +
          arrow(128, 64, 224, 64, gray) +
          t(176, 46, '工业制取', rust) +
          p('M245 78l10 -34h59l10 34Z', ink, 1.8, '#b8cdcf') +
          l(255, 52, 315, 52, white, 3) +
          t(68, 116, 'Al₂O₃') +
          t(283, 116, 'Al'),
        139
      )
    case 'C08-3_0':
      return pic(
        '农田、地表径流和附近水体',
        p('M16 82H154L220 123H16Z', teal, 1.3, pale) +
          rep(5, (i) => g(32 + i * 25, 80, p('M0 0v-33M0 -9L-8 -23M0 -16L9 -31', teal, 2))) +
          rep(3, (i) => wave(225, 94 + i * 12, 116, 29, 2, blue)) +
          arrow(151, 53, 226, 82, gray) +
          t(78, 27, '施用氮肥', teal) +
          t(285, 65, '水体', blue),
        143
      )
    case 'C09-1_0':
      return pic(
        '保持物态不变的同一放热反应',
        lab(72, 68, '反应物', 106) +
          lab(289, 68, '产物', 106, true) +
          arrow(135, 51, 225, 51, teal) +
          arrow(135, 89, 225, 89, rust) +
          t(180, 36, '未加催化剂', teal, 13) +
          t(180, 115, '使用催化剂', rust, 13),
        139
      )
    case 'C09-2_0':
      return pic(
        '给定正反应焓变，求逆向分解的热量',
        t(180, 34, '2CO(g) + O₂(g) → 2CO₂(g)', teal, 17) +
          lab(180, 67, 'ΔH = −566 kJ/mol', 179) +
          arrow(280, 105, 75, 105, rust) +
          t(180, 133, '分解 1 mol CO₂(g)', rust)
      )
    case 'C10-1_0':
      return pic(
        '同一时间内不同物质表示的反应速率',
        t(180, 44, 'N₂ + 3H₂ ⇌ 2NH₃', teal, 20) +
          lab(93, 83, 'v(H₂) = 0.12', 134) +
          lab(264, 83, 'v(NH₃) = ？', 134, true) +
          t(180, 130, '单位 mol/(L·min)', gray, 13)
      )
    case 'C10-2_0':
      return pic(
        '两种固体与气态二氧化碳共存',
        b(42, 15, 276, 119, white, ink) +
          rep(9, (i) => o(63 + 29 * i, 28 + 23 * (i % 2) + (i % 3) * 7, 4, sky, blue)) +
          t(180, 79, 'CO₂(g)', blue) +
          b(44, 92, 136, 40, pale, 'none', 0) +
          b(180, 92, 136, 40, warm, 'none', 0) +
          t(113, 118, 'CaCO₃(s)', teal) +
          t(244, 118, 'CaO(s)', rust)
      )
    case 'C10-3_1':
      return pic(
        '两气体摩尔分数组成及总压',
        o(89, 71, 48, pale, teal) +
          p('M89 71V23A48 48 0 1 1 47.43 95Z', rust, 1.5, warm) +
          t(106, 76, 'B', rust, 16) +
          t(66, 59, 'A', teal, 16) +
          t(242, 35, 'A(g) ⇌ 2B(g)', ink, 16) +
          lab(245, 75, '总压 9 bar', 127) +
          t(243, 119, 'x(B) = 2/3', rust)
      )
    case 'C10-4_0':
      return pic(
        '已达平衡的放热反应升温',
        lab(75, 67, '初始平衡', 114) +
          arrow(148, 67, 212, 67, rust) +
          t(180, 48, '升温', rust) +
          lab(286, 67, 'K 如何变？', 113, true) +
          t(180, 117, '正反应放热', teal),
        138
      )
    case 'C10-4_1':
      return pic(
        '求指定自由能变化对应的温度',
        lab(103, 40, 'ΔH = 60 kJ/mol', 174) +
          lab(103, 102, 'ΔS = 150 J/(mol·K)', 174) +
          p('M197 40H214V102H197M214 71H235', gray, 1.4) +
          t(288, 59, 'ΔG = 0', rust) +
          t(288, 92, 'T = ？', teal, 17)
      )
    case 'C11-1_0':
      return pic(
        '醋酸溶液中加入少量水',
        cup(48, 28, 93, 89, 0.63) +
          cup(229, 28, 93, 89, 0.72) +
          drop(183, 43) +
          arrow(156, 73, 213, 73) +
          t(183, 27, '加水', blue) +
          t(97, 139, '醋酸 0.1 mol/L') +
          t(274, 139, '恒温稀释', teal),
        156
      )
    case 'C11-1_1':
      return pic(
        '弱酸 HA 的分析浓度和测得的酸度',
        cup(46, 36, 100, 89, 0.78) +
          t(96, 92, 'HA', teal, 18) +
          lab(247, 44, '0.010 mol/L', 143) +
          lab(247, 95, 'pH = 3', 143, true)
      )
    case 'C11-2_0':
      return pic(
        '指定温度下的中性溶液',
        cup(43, 25, 102, 96, 0.71, '#f2f9fd') +
          t(94, 90, '中性', blue, 16) +
          lab(247, 50, 'Kw = 10⁻¹²', 127) +
          t(247, 100, 'pH = ？', rust, 17)
      )
    case 'C11-2_1':
      return pic(
        '弱酸与对应阴离子的常数',
        lab(79, 58, 'HA', 102) +
          lab(281, 58, 'A⁻', 102, true) +
          t(180, 42, '25 ℃', gray) +
          t(180, 74, 'Kw = 10⁻¹⁴') +
          t(79, 110, 'Kₐ = 2×10⁻⁵', teal) +
          t(281, 110, '水解常数？', rust),
        136
      )
    case 'C11-2_3':
      return pic(
        '二元弱酸的两级常数与酸式盐',
        t(180, 28, '25 ℃ · H₂A', teal) +
          lab(93, 64, 'Kₐ₁ = 10⁻³', 124) +
          lab(266, 64, 'Kₐ₂ = 10⁻⁸', 124) +
          t(180, 117, 'NaHA 溶液 0.1 mol/L', rust, 16),
        140
      )
    case 'C11-2_4':
      return pic(
        '弱酸钠盐的已知浓度与酸度',
        cup(51, 20, 94, 103, 0.75) +
          t(98, 89, 'NaA', teal, 17) +
          lab(244, 47, '0.100 mol/L', 142) +
          lab(244, 101, 'pH = 9.00', 142, true)
      )
    case 'C11-3_0':
      return pic(
        '碳酸钠溶液正负电荷的收支',
        lab(180, 31, 'Na₂CO₃(aq)', 139) +
          particle(79, 89, '+', 17) +
          particle(278, 89, '−', 17) +
          l(113, 89, 249, 89, gray, 1.3, '3 3') +
          t(79, 133, '正电荷总量') +
          t(278, 133, '负电荷总量')
      )
    case 'C11-3_1':
      return pic(
        '密闭体系中只加入碳酸氢钠和水',
        cup(44, 31, 110, 90, 0.8) +
          b(39, 24, 120, 9, warm, ink) +
          t(99, 88, 'NaHCO₃(aq)', teal) +
          t(249, 43, '密闭 · 无气体逸出', gray, 13) +
          lab(246, 86, 'c(Na⁺) = ？', 132, true)
      )
    case 'C11-3_2':
      return pic(
        '弱酸与盐的分析浓度相同',
        lab(80, 39, 'HA', 107) +
          lab(280, 39, 'NaA', 107) +
          t(180, 44, '等浓度', gray, 13) +
          arrow(80, 60, 130, 92) +
          arrow(280, 60, 230, 92) +
          lab(180, 113, '溶液呈酸性', 150, true)
      )
    case 'C11-3_3':
      return pic(
        '只用一种盐与水配制溶液',
        lab(88, 42, 'Na₂A', 111) +
          lab(88, 100, 'H₂O', 111) +
          arrow(156, 42, 214, 71, teal) +
          arrow(156, 100, 214, 71, teal) +
          cup(235, 23, 86, 101, 0.7) +
          t(278, 88, '溶液', blue)
      )
    case 'C11-5_0':
      return pic(
        '氯化银体系混合瞬间的离子浓度',
        rep(2, (i) =>
          g(
            89 + i * 180,
            0,
            cup(-44, 14, 88, 78, 0.78) + t(0, 63, i ? 'Cl⁻' : 'Ag⁺', blue, 17) + t(0, 115, '10⁻⁵ mol/L')
          )
        ) + t(180, 145, 'Kₛₚ(AgCl) = 1.8×10⁻¹⁰', teal),
        162
      )
    case 'C11-5_1':
      return pic(
        '氢氧化物在纯水中的溶解平衡',
        cup(35, 23, 114, 103, 0.83) +
          rep(13, (i) => o(44 + i * 8, 117 + (i % 2) * 4, 4, warm, rust, 1)) +
          t(94, 82, 's = ？', teal, 16) +
          lab(248, 51, 'M(OH)₂', 136, true) +
          t(248, 97, 'Kₛₚ = 4×10⁻¹²', teal)
      )

    case 'C13-2_0':
      return pic(
        '同一主族自上而下比较第一电离能',
        rep(4, (i) => b(47, 13 + i * 32, 61, 29, pale, teal, 2) + t(78, 33 + i * 32, '金属', teal, 12)) +
          arrow(126, 22, 126, 131, rust) +
          t(227, 58, '同一主族', teal, 15) +
          t(229, 92, '第一电离能 I₁ ？', rust)
      )
    case 'C13-2_4':
      return pic(
        '元素在第三周期的相邻关系',
        rep(
          3,
          (i) =>
            b(55 + 84 * i, 44, 80, 54, i === 1 ? warm : pale, i === 1 ? rust : teal) +
            t(95 + 84 * i, 76, ['左邻', 'X', '右邻'][i])
        ) +
          t(179, 28, '第三周期') +
          t(179, 129, 'X 的最高正化合价为 +5', rust)
      )
    case 'C14-1_1':
      return compare(
        '由电子域数判断分子空间结构',
        ['分子', '中心原子电子域', '空间结构'],
        [
          ['NH₃', '4', '？'],
          ['H₂O', '4', '？'],
        ]
      )
    case 'C14-1_2':
      return compare(
        '两种微粒中硫都连接三个氧',
        ['微粒', '连接氧原子数', '空间结构'],
        [
          ['SO₃²⁻', '3', '？'],
          ['SO₃', '3', '？'],
        ]
      )
    case 'C14-1_3':
      return pic(
        '氨与氢离子反应',
        lab(70, 52, 'NH₃', 92, false, 19) +
          t(135, 59, '+', gray, 20) +
          particle(170, 52, '+', 17) +
          t(170, 91, 'H⁺') +
          arrow(201, 52, 244, 52) +
          lab(296, 52, 'NH₄⁺', 88, true, 18) +
          t(179, 130, '比较杂化方式、构型与键角', gray, 13)
      )
    case 'C14-2_2':
      return pic(
        '比较一个碳原子周围的四个连接位置',
        rep(4, (i) => g(178, 75, l(16, 0, 39, 0, gray), 45 + 90 * i)) +
          circle(178, 75, 'C', pale, teal, 16) +
          rep(4, (i) => lab(178 + (i % 2 ? 60 : -60), 75 + (i < 2 ? -42 : 42), '？', 44, true)) +
          t(299, 81, '连接基团', gray, 13)
      )
    case 'C14-3_0':
      return choiceGrid('待判断极性的四个分子', ['NH₃', 'HCl', 'CO₂', 'H₂O'])
    case 'C14-3_1':
      return pic(
        '两种氢化物的相对沸点',
        split() +
          triangle(87, 64, 'H', 'O', 'H') +
          triangle(272, 64, 'H', 'S', 'H') +
          t(87, 119, 'H₂O · 较高', rust) +
          t(272, 119, 'H₂S · 较低', blue),
        141
      )
    case 'C15-1_0':
      return pic(
        '干冰从固态直接转为气态',
        rep(3, (i) => g(51 + i * 29, 81 - i * 9, b(-19, -19, 38, 38, sky, blue, 2), -15)) +
          arrow(142, 71, 217, 71, teal) +
          t(181, 48, '升华', teal) +
          [
            [254, 36],
            [315, 61],
            [262, 98],
          ]
            .map(([x, y]) => t(x, y, 'CO₂', blue, 14))
            .join('') +
          t(83, 135, '干冰') +
          t(277, 135, '气体')
      )
    case 'C15-1_1':
      return pic(
        '纯净物熔融前后导电性发生变化',
        lab(76, 50, '固态', 102) +
          arrow(141, 50, 218, 50, rust) +
          t(180, 31, '熔融', rust) +
          lab(282, 50, '液态', 102, true) +
          t(76, 102, '几乎不导电') +
          t(282, 102, '离子移动导电'),
        129
      )
    case 'C15-1_4':
      return pic(
        '两种碳单质在相同条件下的导电性',
        split() +
          rep(4, (i) => g(89, 42 + i * 13, p('M-55 4L-22 -7H55L22 4Z', ink, 1.5, '#cadada'))) +
          p('M217 51L238 28H304L325 51L271 103Z', blue, 1.5, sky) +
          p('M217 51H325M271 103L248 51L260 28M271 103L296 51L282 28', blue, 1.1) +
          t(91, 135, '石墨 · 沿层面导电', teal, 13) +
          t(270, 135, '金刚石 · 几乎不导电', teal, 13)
      )
    case 'C15-3_1':
      return pic(
        '单质晶胞与晶胞中原子总数',
        p('M41 51L75 24H147V95L113 122H41Z', teal, 1.6, pale) +
          p('M41 51H113V122M113 51L147 24', teal, 1.6) +
          p('M41 122L75 95H147M75 95V24', gray, 1.1, 'none', '3 4') +
          lab(251, 40, '每胞 4 个原子', 139) +
          t(250, 85, 'M = 60 g/mol') +
          t(250, 117, '晶胞质量？', rust)
      )
    case 'C15-3_3':
      return pic(
        '理想与实际晶体的质量和体积比较',
        b(32, 24, 104, 77, pale, teal) +
          b(224, 24, 104, 77, warm, rust) +
          t(84, 57, '理想 MO', teal) +
          t(84, 83, 'ρ') +
          t(276, 57, 'M 位有空缺', rust) +
          t(276, 83, '0.96ρ') +
          arrow(147, 61, 213, 61, gray) +
          t(180, 134, '晶胞体积不变')
      )
    case 'C15-5_1':
      return pic(
        '配合物化学式中待求价态的钴',
        t(180, 64, '[Co(NH₃)₅Cl]Cl₂', ink, 25) +
          arrow(126, 100, 126, 73, rust) +
          t(114, 124, 'Co 的化合价？', rust),
        144
      )
    case 'C16-1_2':
      return pic(
        '已知的两种结构单元，未给出连接方式',
        carbonRing(85, 78, 31) +
          t(180, 30, 'C₉H₁₀O₂', teal, 19) +
          t(269, 85, '—COOH', ink, 19) +
          t(85, 134, '一个苯环') +
          t(267, 134, '一个羧基')
      )
    case 'C16-3_0':
      return pic(
        '两种互溶液体的给定性质',
        cup(43, 16, 101, 108, 0.79) +
          t(94, 79, '混合液', blue) +
          lab(245, 32, '沸点相差大', 153) +
          lab(245, 75, '受热稳定', 153) +
          lab(245, 118, '不形成共沸物', 153)
      )
    case 'C17-1_3':
      return pic(
        '由烷烃碳骨架枚举一氯代物',
        lab(72, 36, 'C₅H₁₂', 104, false, 17) +
          arrow(137, 36, 212, 36) +
          lab(281, 36, 'C₅H₁₁Cl', 117, true, 17) +
          rep(5, (i) => circle(60 + i * 60, 98, 'C', pale, teal, 16)) +
          t(180, 140, '先列不重复的碳骨架', gray, 13),
        155
      )
    case 'C17-2_0':
      return pic(
        '从双键两端分别比较连接的基团',
        t(180, 80, 'C = C', ink, 23) +
          rep(4, (i) => {
            const d = i % 2 ? 1 : -1,
              h = i < 2 ? -1 : 1
            return (
              l(180 + d * 30, 73 + h * 8, 180 + d * 76, 73 + h * 33, gray) +
              lab(180 + d * 103, 73 + h * 39, '？', 46)
            )
          })
      )
    case 'C17-3_1':
      return pic(
        '烷基苯与给定的氧化条件',
        carbonRing(54, 76, 31) +
          l(80, 61, 102, 49) +
          t(117, 52, 'R', ink, 18) +
          arrow(139, 71, 221, 71) +
          t(180, 42, '酸性 KMnO₄', teal, 13) +
          t(180, 98, '加热', rust) +
          carbonRing(265, 76, 31) +
          l(291, 61, 304, 52) +
          t(327, 50, 'COOH', ink, 13) +
          t(181, 135, '比较各侧链的反应条件', gray, 13)
      )
    case 'C17-3_4':
      return pic(
        '二甲苯 A 的环上取代位置待定',
        carbonRing(83, 85, 32) +
          l(83, 53, 83, 33) +
          t(83, 23, 'CH₃', ink, 15) +
          rep(6, (i) =>
            t(
              83 + 46 * Math.sin((i * Math.PI) / 3) + (i === 0 ? 16 : 0),
              90 - 45 * Math.cos((i * Math.PI) / 3),
              i + 1,
              teal,
              12
            )
          ) +
          t(252, 32, '环上一氯代物种数') +
          lab(251, 73, 'A · 3 种', 116) +
          lab(251, 116, 'B · 2 种', 116, true)
      )
    case 'C18-1_1':
      return pic(
        '检查卤素所在碳与相邻碳上的取代基',
        atoms(139, 76, ['C', 'C']) +
          l(197, 76, 237, 76) +
          t(254, 81, 'Br', rust, 18) +
          p('M139 59V32M139 93V121M122 76H92M181 59V32M181 93V121', gray, 1.5) +
          t(51, 81, '相邻碳', teal, 13) +
          arrow(70, 89, 121, 86, teal)
      )
    case 'C18-2_0':
      return pic(
        '同一待测物分别进行两项检验',
        lab(70, 71, '待测物', 95) +
          arrow(129, 71, 195, 37) +
          arrow(129, 71, 195, 106) +
          t(269, 31, 'NaOH 溶液') +
          t(269, 53, '酸碱反应', teal) +
          t(269, 99, 'FeCl₃ 溶液') +
          t(269, 121, '显紫色', '#73579b')
      )
    case 'C18-2_1':
      return pic(
        '在给定氧化条件下判断能否生成酮',
        lab(65, 67, '醇', 83) +
          arrow(119, 67, 225, 67) +
          t(172, 46, 'Cu、O₂', teal) +
          t(172, 94, '保持碳骨架', gray, 13) +
          t(285, 73, '酮 ？', rust, 20),
        130
      )
    case 'C18-2_4':
      return pic(
        '有机物中的结构单元与碱消耗量',
        carbonRing(65, 56, 27) +
          t(165, 60, '—COOH', ink, 18) +
          t(279, 60, '2 × —OH', ink, 18) +
          lab(103, 116, '样品 0.10 mol', 144) +
          lab(262, 116, 'NaOH 0.20 mol', 145, true)
      )
    case 'C18-4_0':
      return pic(
        '等物质的量的酯比较耗碱量',
        lab(69, 60, '1 mol 酯', 104) +
          arrow(130, 60, 218, 60) +
          t(173, 40, '充分加热', teal, 13) +
          lab(284, 60, '2 mol NaOH', 122, true) +
          t(180, 112, '比较不同酯的耗碱量', gray, 13),
        132
      )
    case 'C18-4_1':
      return pic(
        '链状饱和一元羧酸酯的结构骨架',
        t(180, 29, 'C₄H₈O₂', teal, 18) +
          t(180, 92, 'R — C — O — R′', ink, 19) +
          p('M151 73V58M157 73V58', ink) +
          t(154, 53, 'O', ink, 17) +
          t(180, 130, '共 4 个碳原子，R 也可以是 H', gray, 13),
        149
      )
    case 'C19-1_0':
      return compare(
        '等物质的量的两种二糖分别完全水解',
        ['起始糖', '处理', '所得葡萄糖'],
        [
          ['蔗糖 n mol', '完全水解', '？'],
          ['麦芽糖 n mol', '完全水解', '？'],
        ]
      )
    case 'C19-1_4':
      return compare(
        '等质量样品的两种处理方式',
        ['样品', '处理', '摩尔质量'],
        [
          ['葡萄糖 m g', '配成溶液', '180 g/mol'],
          ['淀粉 m g', '完全水解', '链节 162 g/mol'],
        ]
      )
    case 'C19-2_4':
      return pic(
        '两种氨基酸残基数相同的开链多肽',
        lab(92, 32, '甘氨酸 · 75', 135) +
          lab(268, 32, '丙氨酸 · 89', 135, true) +
          arrow(92, 53, 139, 82) +
          arrow(268, 53, 221, 82) +
          t(180, 70, '等数目', gray, 13) +
          lab(180, 111, '开链多肽 · 658', 165)
      )
    case 'C19-3_1':
      return pic(
        '核苷酸组成与检测到的糖和碱基',
        circle(54, 55, '磷酸', pale, teal, 25) +
          l(80, 55, 121, 55) +
          p('M121 46L155 22L188 46L175 83H133Z', blue, 1.7, sky) +
          t(155, 60, '五碳糖', blue, 13) +
          l(188, 55, 220, 55) +
          lab(278, 55, '含氮碱基', 116, true) +
          t(180, 125, '检出核糖与尿嘧啶', teal),
        143
      )
    case 'C21-1_0':
      return pic(
        '碳酸钠除钙后需要检验的盐水',
        cup(36, 40, 110, 83, 0.77) +
          t(92, 90, '粗盐水') +
          drop(90, 27) +
          arrow(153, 80, 204, 80, gray) +
          lab(264, 43, 'Na₂CO₃', 111) +
          t(269, 103, 'Ca²⁺ 除尽？', rust)
      )
    case 'C21-1_1':
      return pic(
        '用碳酸钠溶液沉淀给定物质的量的钙离子',
        cup(32, 31, 106, 91, 0.77) +
          t(83, 78, 'Ca²⁺', blue, 16) +
          t(83, 104, '0.020 mol') +
          arrow(211, 77, 152, 77, gray) +
          t(272, 43, 'Na₂CO₃', teal, 17) +
          t(272, 72, '0.50 mol/L') +
          t(272, 108, '？ mL', rust)
      )
    case 'C21-1_2':
      return flow(
        '干盐样与称得的沉淀',
        ['干盐样', '加 Na₂CO₃', '干沉淀'],
        ['10.00 g', '足量', '1.00 g'],
        ['NaCl、CaCl₂', '溶于水后', '洗涤、干燥']
      )
    case 'C21-1_3':
      return pic(
        '盐样经除钙和蒸发后得到氯化钠晶体',
        lab(85, 39, 'NaCl  5.85 g', 131) +
          lab(85, 99, 'CaCl₂  1.11 g', 131) +
          arrow(159, 70, 229, 70, gray) +
          t(195, 48, '除钙', teal) +
          t(195, 96, '蒸发', teal) +
          t(286, 60, 'NaCl', rust, 17) +
          t(286, 88, '6.318 g'),
        137
      )
    case 'C21-1_4':
      return pic(
        '检验提前加酸的提议',
        lab(81, 30, '过量 BaCl₂', 129) +
          arrow(159, 30, 204, 30) +
          lab(278, 30, '过量 Na₂CO₃', 129) +
          arrow(278, 51, 278, 83) +
          lab(278, 107, '提出先加酸', 129, true) +
          arrow(204, 107, 159, 107, rust) +
          lab(81, 107, '再过滤？', 129, true),
        144
      )
    case 'C22-1_0':
      return pic(
        '餐盒上标注的降解条件',
        p('M35 54H162L149 108H47Z', ink, 1.8, warm) +
          b(26, 42, 143, 16, pale, teal, 5) +
          b(61, 69, 75, 27, white, teal) +
          t(98, 88, '可降解', teal, 13) +
          l(136, 81, 208, 81, gray) +
          t(268, 60, '标称条件') +
          lab(268, 90, '工业堆肥', 119, true)
      )
    case 'C22-1_1':
      return pic(
        '重复使用容器的一次生产与多次清洗',
        b(22, 34, 109, 64, pale, teal) +
          b(16, 25, 120, 14, white, teal) +
          t(76, 73, '生产 900 g') +
          arrow(149, 61, 214, 61) +
          drop(280, 35) +
          ellipse(280, 65, 49, 10, sky, blue) +
          t(279, 101, '清洗 8 g/次', blue) +
          t(181, 135, '服务 30 次 · 二氧化碳当量', gray, 13)
      )
    case 'C22-1_2':
      return pic(
        '总用料与运输排放',
        b(28, 40, 304, 46, pale, teal) +
          b(210, 40, 122, 46, warm, rust) +
          t(119, 68, '原生料', teal) +
          t(271, 68, '再生料 40%', rust) +
          t(180, 24, '包装材料 1000 kg') +
          t(180, 118, '额外运输排放 90 kg 二氧化碳当量', gray, 13),
        139
      )
    case 'C22-1_3':
      return compare(
        '两种送餐盒排放结构，单位为克二氧化碳当量',
        ['类型', '固定排放', '每次另计'],
        [
          ['一次性盒', '0 g', '45 g'],
          ['周转盒', '900 g', '15 g'],
        ]
      )
    case 'C22-1_4':
      return pic(
        '玻璃瓶周转与新瓶补充',
        rep(4, (i) => g(40 + i * 33, 61, p('M-5 -27H5V-11L11 0V30H-11V0L-5 -11Z', teal, 1.5, pale))) +
          t(91, 121, '补充 4 只', teal) +
          arrow(164, 68, 203, 68, gray) +
          lab(270, 68, '100 瓶次', 122, true) +
          t(270, 113, '每次清洗', gray, 13)
      )
    case 'C23-1_0':
      return pic(
        '已知材料加光照组，需要补充对照',
        sun(91, 27) +
          cup(44, 53, 94, 70, 0.74, '#e7d6ed') +
          rep(6, (i) => o(57 + 13 * i, 115, 3, gray, ink)) +
          t(91, 144, '材料 + 光照') +
          lab(251, 42, '对照一 ？', 113) +
          lab(251, 100, '对照二 ？', 113),
        160
      )
    case 'C23-1_1':
      return pic(
        '等体积处理前后染料浓度',
        cup(37, 22, 94, 87, 0.71, '#b497cc') +
          cup(229, 22, 94, 87, 0.71, '#eee5fa') +
          arrow(146, 74, 213, 74) +
          t(180, 55, '100 mL', teal, 13) +
          t(82, 138, '50 mg/L') +
          t(276, 138, '8 mg/L')
      )
    case 'C23-1_2':
      return compare(
        '相同初始溶液、不同材料用量',
        ['材料', '质量', '平衡浓度'],
        [
          ['甲', '0.20 g', '20 mg/L'],
          ['乙', '0.50 g', '10 mg/L'],
        ]
      )
    case 'C23-1_3':
      return pic(
        '一小时后测得的染料浓度，单位毫克每升',
        l(40, 117, 332, 117, gray) +
          l(40, 27, 332, 27, gray, 1.2, '3 3') +
          t(24, 31, '100', ink, 12) +
          rep(3, (i) => {
            const x = 94 + i * 92,
              v = [90, 70, 10][i],
              h = 0.9 * v
            return (
              b(x - 23, 117 - h, 46, h, i === 2 ? warm : pale, i === 2 ? rust : teal, 1) +
              t(x, i === 0 ? 56 : 111 - h, v) +
              t(x, 140, ['无材料光照', '有材料避光', '有材料光照'][i], ink, 12)
            )
          }) +
          t(180, 16, '1 h 后浓度 / (mg·L⁻¹)', gray, 13),
        156
      )
    case 'C23-1_4':
      return pic(
        '同一浓度区间的两组实测用时',
        t(180, 24, '100 mg/L → 20 mg/L', teal) +
          rep(
            2,
            (i) =>
              t(53, 62 + i * 49, i ? '对照' : '新材料') +
              b(96, 41 + 49 * i, i ? 175 : 87.5, 28, i ? pale : warm, i ? teal : rust) +
              t(i ? 307 : 219, 61 + i * 49, i ? '20 min' : '10 min')
          ),
        139
      )
    case 'C24-3_0':
      return pic(
        '目标物溶解度随温度上升明显增大，曲线为定性示意',
        arrow(42, 118, 326, 118, gray) +
          arrow(42, 118, 42, 18, gray) +
          p('M64 104Q211 101 295 24', teal, 2.5) +
          t(84, 27, '溶解度') +
          t(294, 140, '温度') +
          t(182, 62, '目标盐', teal),
        156
      )
    case 'C26-1_1':
      return pic(
        '化学式和两个可能的金属离子价态',
        lab(180, 31, 'M₃O₄', 106, false, 19) +
          rep(3, (i) =>
            circle(
              84 + i * 96,
              100,
              ['M²⁺', 'M³⁺', 'O²⁻'][i],
              i === 2 ? sky : warm,
              i === 2 ? blue : rust,
              24
            )
          ),
        145
      )
    case 'C26-1_2':
      return pic(
        '氧化物的平均组成与待求的三价铁',
        t(180, 31, '平均组成 Fe₀.₉₀O', teal, 16) +
          lab(95, 76, '1 mol O²⁻', 131) +
          lab(265, 76, '？ mol Fe³⁺', 131, true) +
          t(180, 125, '铁只以 +2、+3 价存在', gray, 13),
        144
      )
    default:
      return ''
  }
}
;
// draw-chemistry.js
'use strict'

// 只画题干给出的信息。按题号绑定，重排选项或重新组卷均不改变图。
function drawChemistry(q) {
  const key = q?.key || ''
  if (!/^C\d\d-\d+_[0-4]$/.test(key)) return ''
  const ink = '#1b3536',
    green = '#106a60',
    clay = '#b44c28',
    gray = '#66807c',
    pale = '#e6f4ee',
    orange = '#fce9d8',
    metal = '#b2c5cc',
    white = '#fff'
  const svg = (title, content, height = 150) =>
    `<div class="chem-figure" style="max-width:480px;width:100%;margin:14px auto;background:white;border:1px solid #dbe8e4;border-radius:10px;overflow:hidden;break-inside:avoid"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 ${height}" role="img" aria-label="${title}" style="display:block;width:100%;height:auto;font:14px system-ui,sans-serif"><title>${title}</title>${content}</svg></div>`
  const text = (x, y, s, c = ink, size = 14, a = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${size}" fill="${c}">${s}</text>`
  const line = (d, c = ink, w = 1.7, fill = 'none', dash = 'none') =>
    `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${dash}"/>`
  const box = (x, y, w, h, c = pale, b = 'none', r = 3) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${b}" rx="${r}"/>`
  const dot = (x, y, r = 3, c = green, b = white) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${b}" stroke-width="1.3"/>`
  const move = (x, y, s, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})">${s}</g>`
  const arrow = (x, y, u, v, c = ink) =>
    line(`M${x} ${y}L${u} ${v}`, c) +
    `<path transform="translate(${u} ${v}) rotate(${(Math.atan2(v - y, u - x) * 180) / Math.PI})" fill="${c}" d="M0 0L-7 -3.4V3.4Z"/>`
  const rep = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
  const label = (x, y, s, w = 90, v = false) =>
    box(x - w / 2, y - 15, w, 30, v ? orange : pale, 'none', 5) + text(x, y + 5, s, v ? clay : green)
  const notes = (x, y, lines, spacing = 23) =>
    lines.map((s, i) => text(x, y + i * spacing, s, i === 0 ? green : ink)).join('')
  const cards = (title, lines) =>
    svg(
      title,
      lines
        .map(
          (row, i) =>
            label(82, 27 + i * 41, row[0], 146) +
            arrow(163, 27 + i * 41, 194, 27 + i * 41) +
            label(278, 27 + i * 41, row[1], 146, true)
        )
        .join(''),
      13 + 41 * lines.length
    )
  const cup = (x, y, w, h, level = 0.68) =>
    move(
      x,
      y,
      box(1, h * (1 - level), w - 2, h * level, pale, 'none', 0) +
        line(`M1 ${h * (1 - level)}h${w - 2}`, green, 1) +
        line(`M0 0v${h}h${w}V0`)
    )
  const flask = (x, y) =>
    move(x, y, line('M-24 32H24L36 54H-36Z', green, 1, pale) + line('M-12 0v13L-37 55H37L12 13V0M-16 0h32'))
  function circuit(left, right, bridge, caption, load = '负载', detail = '') {
    const split = bridge !== null
    return svg(
      '电路与电极条件示意',
      line('M40 57V22H320V57') +
        label(180, 22, load, 118) +
        cup(19, 55, 322, 80, 0.84) +
        box(33, 45, 14, 72, metal, ink, 1) +
        box(313, 45, 14, 72, metal, ink, 1) +
        (split
          ? box(174, 49, 12, 86, white, green, 0) +
            rep(6, (i) => line('M176 ' + (57 + i * 14) + 'h8', green, 1))
          : '') +
        notes(110, 62, left, 25) +
        notes(250, 62, right, 25) +
        detail +
        text(180, 157, caption, green, 13),
      169
    )
  }
  // 极性、电子和跨膜方向仅在题目已给出时标明。
  const circuits = {
    'C06-2_0': [
      ['Zn'],
      ['Cu'],
      null,
      '稀硫酸 · 铜片表面有气泡',
      '导线',
      rep(4, (i) => dot(300 + 6 * (i % 2), 79 + 10 * i, 3, white, green)),
    ],
    'C06-2_2': [['Zn', '锌极'], ['Cu', 'Cu²⁺ → Cu'], true, '外电路通过电子 0.30 mol'],
    'C06-2_3': [
      ['Zn', '损失 6.50 g', '另与 H⁺ 反应'],
      ['Cu', '析出 5.12 g'],
      true,
      '部分锌直接与溶液中的 H⁺ 反应',
    ],
    'C06-2_4': [['Zn', 'Zn → Zn²⁺'], ['石墨', 'Fe³⁺ → Fe²⁺', '0.080 mol'], true, '隔膜只允许 Cl⁻ 通过'],
    'C12-1_0': [['Zn', 'Zn → Zn²⁺'], ['Cu', 'Cu²⁺ → Cu'], true, '放电时电子的外电路方向？'],
    'C12-1_1': [['氢气极', 'H₂'], ['氧气极', 'O₂'], null, '碱性电解质 · 放电'],
    'C12-1_2': [['甲醇极', 'CH₃OH → CO₂', '0.20 mol'], ['氧气极', 'O₂ → H₂O'], true, '放电 · 求氧气消耗量'],
    'C12-1_3': [['锌极', 'Zn → ZnO', '13.0 g Zn'], ['空气极', 'O₂'], null, 'KOH 溶液 · 放电'],
    'C12-1_4': [
      ['惰性导体', 'Ce⁴⁺ → Ce³⁺'],
      ['惰性导体', 'Fe²⁺ → Fe³⁺'],
      true,
      '酸性介质 · 外电路转移 0.25 mol 电子',
    ],
    'C12-2_0': [['X 极', '放电时还原'], ['另一极'], true, '充电时 X 极与电源哪端相连？', '？ 电源 ？'],
    'C12-2_1': [['一室'], ['另一室'], true, '仅 Ca²⁺ 通过 · 外电路转移 0.60 mol 电子', '电源'],
    'C12-2_2': [['氢气极', '0.15 mol H₂'], ['氧气极', 'O₂'], true, '质子交换膜 · 酸性介质 · 放电'],
    'C12-2_4': [['锌极', 'Zn → Zn²⁺', '消耗 6.50 g'], ['另一极'], true, '仅 SO₄²⁻ 通过 · 忽略水迁移'],
    'C12-3_0': [['铜片', '阳极'], ['铁片', '阴极'], null, 'CuSO₄ 溶液 · 铁片镀铜', '＋ 电源 −'],
    'C12-3_1': [['阳极'], ['阴极', '析铜 3.2 g'], null, '足量 CuSO₄ 溶液 · 电流效率 100%', '＋ 电源 −'],
    'C12-3_3': [
      ['惰性阳极', 'O₂'],
      ['惰性阴极', '5.12 g Cu', 'H₂'],
      null,
      '酸性 CuSO₄ 溶液 · 通过 19300 C',
      '＋ 电源 −',
    ],
    'C12-3_4': [
      ['阳极'],
      ['阴极', '目标 2.95 g Ni'],
      null,
      '含 Ni²⁺ 的溶液 · 析镍电流效率 80.0%',
      '＋ 5.00 A −',
    ],
    'C12-4_0': [['Fe'], ['Cu'], null, '中性含氧盐水 · 铁与铜导通', '金属接触'],
    'C12-4_1': [['铁管'], ['辅助电极'], null, '外加电流保护 · 电源极性待定', '？ 直流电源 ？'],
  }
  if (circuits[key]) return circuit(...circuits[key])
  if (key === 'C12-4_3') {
    return svg(
      '两种镀层的相同划痕截面',
      rep(2, (i) =>
        move(
          10 + i * 176,
          12,
          text(82, 15, i ? '镀锡铁' : '镀锌铁') +
            box(3, 31, 158, 55, pale) +
            text(82, 53, '含氧盐水', green) +
            box(3, 63, 68, 22, metal, ink, 0) +
            box(93, 63, 68, 22, metal, ink, 0) +
            text(37, 79, i ? 'Sn' : 'Zn') +
            text(127, 79, i ? 'Sn' : 'Zn') +
            box(3, 85, 158, 34, orange, ink, 0) +
            text(82, 107, 'Fe')
        )
      ) + text(180, 155, '活动性  Zn > Fe > Sn', clay),
      166
    )
  }
  if (key === 'C12-4_4' || key === 'C12-4_2') {
    const isDrop = key.endsWith('_4')
    return svg(
      '铁表面吸氧腐蚀示意',
      line('M30 91Q180 -14 330 91Z', green, 1.5, pale) +
        box(8, 91, 344, 38, metal, ink) +
        text(180, 116, isDrop ? '纯铁' : 'Fe → Fe²⁺  ·  1.12 g') +
        text(180, 73, isDrop ? '中心缺氧' : '氧气被还原', green) +
        [60, 300].map((x) => text(x, 23, 'O₂') + arrow(x, 32, x, 80, clay)).join(''),
      143
    )
  }
  const titrations = {
    'C05-3_3': ['NaOH · 0.10 mol/L', '耗 40.0 mL', '50.0 mL 盐酸', '0.50 mol/L', '吸收 NH₃ 后滴定剩余的酸'],
    'C11-3_4': [
      'NaOH · 0.10 mol/L',
      '加入 30.00 mL',
      '20.00 mL H₂A',
      '0.10 mol/L',
      '求 HA⁻ 浓度及溶液酸碱性',
    ],
    'C11-4_0': ['NaOH · 0.10 mol/L', '恰好完全反应', '醋酸', '0.10 mol/L', '25 ℃ · 计量点'],
    'C11-4_1': [
      'NaOH · 0.1000 mol/L',
      '三次读数见下',
      '20.00 mL',
      '一元酸',
      '耗碱量 / mL    18.60    18.62    20.12',
    ],
    'C11-4_3': [
      'NaOH · 0.100 mol/L',
      '实际流入 30.00 mL',
      '20.00 mL HCl',
      '0.100 mol/L',
      '另一次滴定中，尖嘴气泡在终点前消失',
    ],
    'C11-4_4': [
      'NaOH · 0.1000 mol/L',
      '两计量点相隔 12.40 mL',
      '20.00 mL H₂A',
      '浓度待求',
      '逐级中和 · 两次明显突跃',
    ],
    'C11-5_4': [
      'AgNO₃ 溶液',
      '逐滴加入',
      'Cl⁻ 与 Br⁻',
      '各 0.010 mol/L',
      'AgCl 刚好饱和时，求 Br⁻ 的残余浓度',
    ],
    'C25-2_0': ['KMnO₄ 标准液', 'MnO₄⁻ → Mn²⁺', '酸性溶液', 'Fe²⁺ → Fe³⁺', '求两种反应物的物质的量比'],
    'C25-2_1': ['KMnO₄ 标准液', '首个微过量为终点', '酸化的 Fe²⁺', '待测液', '操作误差对测定值有何影响？'],
    'C25-2_2': [
      'KMnO₄ · 0.0200 mol/L',
      '消耗 20.00 mL',
      'Fe²⁺ · 25.00 mL',
      '加足量稀硫酸',
      '从定容至 250.0 mL 的溶液中移取试样',
    ],
    'C25-2_3': [
      'KMnO₄ · 0.0200 mol/L',
      '消耗 16.00 mL',
      'H₂O₂ · 20.00 mL',
      '用稀硫酸酸化',
      '5.00 g 样品稀释定容至 100.0 mL 后取样',
    ],
    'C25-2_4': [
      'Na₂S₂O₃ · 0.0500 mol/L',
      '消耗 16.40 mL',
      '25.00 mL 水样',
      '加入过量 I⁻',
      '同条件空白消耗 0.40 mL',
    ],
  }
  if (titrations[key]) {
    const [a, b, c, d, e] = titrations[key],
      perm = a.startsWith('KMn')
    return svg(
      '滴定装置和取样信息',
      box(71, 21, 10, 46, perm ? '#925a91' : '#c4ece2', 'none', 0) +
        line('M70 9V67L75 72V86M82 9V67L77 72V86') +
        rep(10, (i) => line('M70 ' + (14 + 5 * i) + 'h' + (i % 5 ? 4 : 7), ink, 1)) +
        box(64, 72, 24, 5, gray) +
        dot(76, 95, 2.5, perm ? '#925a91' : green) +
        flask(76, 104) +
        line('M88 47H130M120 147H149', gray, 1.2) +
        notes(238, 36, [a, b]) +
        notes(238, 119, [c, d]) +
        text(180, 184, e, green, 13),
      196
    )
  }
  if (key === 'C05-3_4')
    return svg(
      '启动前的氨气喷泉装置',
      dot(149, 60, 49, white, ink) +
        box(132, 105, 34, 13, metal, ink, 0) +
        cup(86, 154, 126, 50, 0.72) +
        line('M144 74V184M150 74V184M158 87V132M162 87V132') +
        dot(160, 136, 8, pale, ink) +
        text(149, 49, '干燥 NH₃') +
        line('M166 136H227M212 177H227', gray) +
        text(277, 140, '少量水') +
        text(280, 182, '酚酞水溶液'),
      220
    )
  // 量热杯剖面不标未给出的温度。
  const heat = {
    'C06-1_2': ['0.050 mol 酸与足量碱', '混合液 150 g', '升温 4.5 ℃'],
    'C06-1_3': ['每种溶液各 50 mL', '甲升温 6.5 ℃', '乙升温 5.8 ℃', '乙敞口且较晚读数'],
    'C09-3_0': ['稀盐酸与 NaOH', '量热杯明显散热', '测得焓变如何偏移？'],
    'C09-3_1': ['总质量 100 g', '升温 6 ℃', '忽略容器吸热'],
    'C09-3_2': ['盐酸 0.50 mol/L', 'NaOH 0.60 mol/L', '等体积，各 50 mL', '升温 3.4 ℃'],
    'C09-3_3': ['溶液 100 g', '量热杯 30 J/℃', '生成水 0.050 mol', '升温 6.3 ℃'],
    'C09-3_4': ['同一绝热杯', '① 输入 940 J，升 2 ℃', '② 溶盐 5.0 g，降 4 ℃', '两次水均为 100 g'],
  }
  if (heat[key])
    return svg(
      '量热杯与温度计',
      box(18, 48, 119, 83, metal, ink, 6) +
        cup(28, 48, 99, 74) +
        box(65, 10, 10, 96, white, ink, 4) +
        line('M70 44V104', clay, 3) +
        dot(70, 104, 5, clay, ink) +
        rep(9, (i) => line('M72 ' + (17 + 5 * i) + 'h4', ink, 1)) +
        (key === 'C09-3_0' ? arrow(125, 70, 151, 54, clay) + arrow(125, 104, 151, 121, clay) : '') +
        notes(256, heat[key].length === 3 ? 46 : 36, heat[key]),
      148
    )

  if (key.startsWith('C25-1_')) {
    const setup = {
      0: ['CO₂、H₂O、N₂', '待选装置', '碱石灰', '称量管前需要接什么？'],
      1: ['2.50 g 样品', '足量酸', '吸收管', '定量吸收 CO₂ 后增重 0.88 g'],
      2: ['潮湿气流', '甲 · 碱石灰', '乙 · CaCl₂', '按图示顺序检验，分析误差'],
      4: ['CO₂ 气流', '干燥管失效', '碱石灰', '部分 CO₂ 滞留，水蒸气进入称量管'],
    }[Number(key.at(-1))]
    if (!setup) return ''
    const tube = (x, label, unknown) =>
      move(
        x,
        28,
        line('M-32 15V58Q-32 82 0 82T32 58V15', ink, 20) +
          line('M-32 15V58Q-32 82 0 82T32 58V15', pale, 17) +
          (unknown
            ? text(0, 54, '?', clay, 24)
            : rep(10, (i) => dot(i % 2 ? 32 : -32, 24 + 10 * Math.floor(i / 2), 3.6, white, green)) +
              rep(5, (i) => dot(10 * i - 20, 81 - 1.2 * (i - 2) ** 2, 3.6, white, green))) +
          box(-43, 7, 22, 9, ink) +
          box(21, 7, 22, 9, ink) +
          text(0, 111, label)
      )
    const acid = key.endsWith('_1')
    return svg(
      '气流由左向右通过实验装置',
      (acid
        ? flask(57, 61) +
          box(40, 57, 34, 7, ink) +
          text(57, 137, setup[0]) +
          text(27, 41, setup[1], green, 12) +
          line('M63 58V21H160') +
          text(154, 81, 'CO₂', green)
        : text(57, 60, setup[0], ink, 13) + line('M6 21H122V35') + tube(154, setup[1], key.endsWith('_0'))) +
        line((acid ? 'M160 21' : 'M186 35V21') + 'H259V35M323 35V21H338') +
        arrow(198, 21, 234, 21) +
        arrow(338, 21, 353, 21) +
        tube(291, setup[2], false) +
        text(180, 165, setup[3], clay, 13),
      179
    )
  }
  if (key === 'C25-3_3')
    return svg(
      '铁片浸入三组水样的实验条件',
      rep(3, (i) =>
        move(
          12 + 115 * i,
          11,
          cup(7, 29, 89, 79) +
            box(42, 62, 18, 41, metal, ink) +
            text(51, 18, ['甲 · 敞口', '乙 · 油封', '丙 · 敞口'][i]) +
            (i === 1 ? box(8, 46, 87, 8, '#e7bc74', 'none', 0) : '') +
            text(51, 132, ['蒸馏水', '煮沸后冷却', '3% NaCl'][i], green, 13)
        )
      ),
      158
    )
  if (key === 'C06-3_2' || key === 'C25-3_0') {
    return svg(
      '等质量的块状与粉末状固体',
      rep(2, (i) =>
        move(
          26 + 173 * i,
          9,
          cup(0, 9, 134, 72) +
            text(67, 49, key === 'C06-3_2' ? '足量盐酸' : '酸液', green) +
            (i
              ? rep(25, (j) => dot(13 + 9 * (j % 13), j > 12 ? 67 : 76, 3.8, orange, clay))
              : line('M39 79L35 64L63 56L88 63L98 79Z', clay, 1.4, orange)) +
            text(67, 106, i ? '粉末状' : '块状')
        )
      ),
      132
    )
  }
  if (key === 'C25-3_2' || key === 'C25-3_4' || key === 'C10-1_3') {
    const data = {
      'C10-1_3': [
        ['原液 20 mL', '水 10 mL', '催化剂 0.1 g'],
        ['原液 20 mL', '未加水', '催化剂 0.2 g'],
      ],
      'C25-3_2': [
        ['加 FeCl₃ 溶液', '产气较快'],
        ['加等体积的水', '产气较慢'],
      ],
      'C25-3_4': [
        ['20 ℃', '无催化剂'],
        ['40 ℃', '加 0.10 g MnO₂'],
      ],
    }[key]
    return svg(
      '两组过氧化氢分解实验',
      rep(2, (i) =>
        move(
          20 + i * 172,
          7,
          text(74, 16, (i ? '乙' : '甲') + ' · H₂O₂') + flask(74, 32) + notes(74, 110, data[i], 21)
        )
      ),
      data[0].length * 21 + 111
    )
  }
  if (key === 'C02-5_3')
    return svg(
      '未洗涤的烧杯与俯视容量瓶刻度的视线',
      cup(24, 34, 99, 76, 0.06) +
        dot(34, 81, 3, pale, green) +
        dot(118, 63, 3, pale, green) +
        text(74, 137, '甲 · 未洗涤') +
        line('M240 12V82L213 111H298L270 82V12') +
        line('M240 55Q255 67 270 55V82L298 111H213L240 82Z', green, 1, pale) +
        line('M235 52H275', clay, 1.5) +
        line('M322 21L255 61', gray, 1.3, 'none', '4 3') +
        line('M311 19q11 -10 22 0q-11 10 -22 0Z') +
        dot(322, 19, 4, ink) +
        text(255, 137, '乙 · 俯视刻度'),
      151
    )
  if (key === 'C08-2_3')
    return svg(
      '同一批含铜原料的循环回收',
      label(58, 31, '铜 100 kg', 96) +
        arrow(107, 31, 147, 31) +
        label(182, 31, '提取', 70) +
        arrow(218, 31, 252, 31) +
        label(301, 31, '产品 80%', 96, true) +
        arrow(182, 46, 182, 78) +
        dot(182, 81, 4) +
        text(215, 70, '余铜') +
        arrow(187, 81, 260, 81) +
        text(302, 86, '一半损失') +
        line('M182 84V110H126') +
        arrow(126, 110, 126, 31) +
        text(176, 135, '另一半返回下一次处理', green),
      149
    )
  if (key === 'C08-1_4')
    return svg(
      '两次过滤后合并滤渣并加酸',
      label(45, 34, '盐水', 73) +
        arrow(82, 34, 132, 34) +
        label(173, 34, '过滤', 82) +
        arrow(214, 34, 258, 34) +
        label(300, 34, '过滤', 84) +
        text(108, 21, 'NaOH', green, 13) +
        text(238, 21, 'Na₂CO₃', green, 12) +
        line('M173 49V96H300V49') +
        text(173, 79, '滤渣', ink, 13, 'end') +
        text(304, 79, '滤渣', ink, 13, 'start') +
        arrow(236, 96, 236, 119) +
        label(236, 134, '合并后溶解', 110, true) +
        text(85, 139, 'HCl 30 mmol') +
        arrow(136, 134, 180, 134) +
        text(236, 169, '放出 6 mmol CO₂', clay),
      180
    )
  if (key === 'C24-2_1') {
    const loc = (p) => 26 + 75 * (p - 3)
    return svg(
      '三种金属离子沉淀的不同阈值',
      arrow(19, 128, 341, 128) +
        text(330, 150, 'pH') +
        [3.2, 5.0, 6.2]
          .map(
            (p, i) =>
              line(`M${loc(p)} 127V${29 + i * 32}`, gray, 1, 'none', '4 4') +
              dot(loc(p), 128, 4, clay) +
              text(loc(p), 148, p.toFixed(1)) +
              text(
                loc(p) + 7,
                33 + i * 32,
                ['Fe³⁺ 沉淀完全', 'Cu²⁺ 开始沉淀', 'Fe²⁺ 开始沉淀'][i],
                green,
                13,
                i === 2 ? 'end' : 'start'
              )
          )
          .join(''),
      164
    )
  }
  // 一组原料分样、沉淀分离或两个不同去向。各分支只给出原有读数。
  const branches = {
    'C01-4_2': [['Cl₂', '0.60 mol'], ['Cl⁻'], ['ClO₃⁻']],
    'C01-4_4': [['H₂O₂', '氧为 −1 价'], ['H₂O'], ['O₂ · 0.18 mol']],
    'C02-1_3': [
      ['两种钠盐', '19.0 g'],
      ['加热全部原样', '固体减轻 3.1 g'],
      ['另取等量原样加酸', '求 CO₂ 物质的量'],
    ],
    'C02-2_3': [
      ['消毒液', 'NaCl、NaClO'],
      ['20.0 mL 还原', 'Cl⁻ 共 8.0 mmol'],
      ['10.0 mL 测定', '接受电子 3.0 mmol'],
    ],
    'C03-2_3': [
      ['Fe、Al、Cu', '每份 10.0 g'],
      ['过量盐酸', '0.25 mol H₂'],
      ['过量 NaOH', '0.15 mol H₂'],
    ],
    'C07-3_2': [
      ['淀粉水解液', '已冷却'],
      ['加碘液', '显蓝色'],
      ['加碱、Cu(OH)₂ 加热', '生成砖红色沉淀'],
    ],
    'C08-1_0': [['含镁盐水', '加石灰乳', '过滤'], ['滤液'], ['滤渣']],
    'C08-3_2': [
      ['制生石灰', '56 t CaO'],
      ['反应生成 CO₂', '捕集 75%'],
      ['燃料排放 CO₂', '12 t，不捕集'],
    ],
    'C18-2_2': [['HO—C₆H₄—CH₂OH', '每份 0.10 mol'], ['与足量钠反应'], ['与足量 NaOH 反应']],
    'C24-1_0': [['矿粉酸浸', 'ZnO、Fe₂O₃', '及 SiO₂'], ['过滤 · 浸出液'], ['过滤 · 滤渣']],
    'C24-1_2': [
      ['浸出原矿', '10.0 kg', '锌占 32.5%'],
      ['干滤渣 2.50 kg', '锌占 13.0%'],
      ['浸出液', '其余的锌'],
    ],
    'C24-2_2': [['CaCl₂ 0.100 mol', 'Na₂CO₃ 0.080 mol'], ['合并滤液和洗液'], ['洗净的沉淀']],
    'C24-2_3': [
      ['CaCl₂', '稍过量 Na₂CO₃', '沉淀、洗涤'],
      ['末次洗液', '检验 Cl⁻'],
      ['滤饼', '目标 CaCO₃'],
    ],
    'C24-3_3': [
      ['原液 250 g', '含 CuSO₄ 94 g', '冷却'],
      ['CuSO₄·5H₂O', '析出质量待求'],
      ['饱和母液', '25 g 盐 / 100 g 水'],
    ],
  }
  if (branches[key]) {
    const [src, top, low] = branches[key]
    return svg(
      '题设中两路物质与读数',
      box(6, 26, 144, 90, pale) +
        notes(78, 76 - 11 * (src.length - 1), src, 22) +
        line('M150 71H169M169 36V106') +
        rep(2, (i) => {
          const arr = i ? low : top,
            cy = 36 + 70 * i
          return (
            arrow(169, cy, 190, cy) +
            box(190, cy - 28, 165, 56, orange) +
            notes(272, cy + 5 - 11 * (arr.length - 1), arr, 22)
          )
        }),
      143
    )
  }
  const pairs = {
    'C01-4_0': [
      ['Zn', 'Zn²⁺'],
      ['Cu²⁺', 'Cu'],
    ],
    'C01-4_1': [
      ['MnO₄⁻ 0.02 mol', 'Mn²⁺'],
      ['Fe²⁺', 'Fe³⁺'],
    ],
    'C01-4_3': [
      ['Cr₂O₇²⁻ 0.040 mol', 'Cr³⁺'],
      ['Fe²⁺', 'Fe³⁺'],
      ['杂质消耗', '投入 Fe²⁺ 的 20%'],
    ],
    'C02-2_2': [
      ['10.0 mL 中的 ClO⁻', 'Cl⁻'],
      ['过量 I⁻', '1.20 mmol I₂'],
    ],
    'C02-3_4': [
      ['H₂O 样品', '18.0 g'],
      ['D₂O 样品', '18.0 g'],
    ],
    'C03-1_4': [
      ['Fe²⁺ 与 Fe³⁺ 总量', '15 mmol'],
      ['氧化全部 Fe²⁺', '转移电子 5 mmol'],
    ],
    'C04-2_1': [
      ['O²⁻ · 10 个电子', '核电荷数 8'],
      ['F⁻ · 10 个电子', '核电荷数 9'],
      ['Na⁺ · 10 个电子', '核电荷数 11'],
      ['Mg²⁺ · 10 个电子', '核电荷数 12'],
    ],
    'C05-2_1': [
      ['铜 0.30 mol', 'Cu²⁺'],
      ['稀硝酸中被还原的氮', 'NO'],
    ],
    'C05-2_2': [
      ['铜', 'Cu(NO₃)₂'],
      ['还原产物之一', 'NO · 0.10 mol'],
      ['另一还原产物', 'NO₂ · 0.10 mol'],
    ],
    'C07-3_4': [
      ['原样加碘液', '不显蓝色'],
      ['原样检验还原性', '无砖红色沉淀'],
      ['水解后再检验', '出现砖红色沉淀'],
    ],
    'C08-3_1': [
      ['C₂H₄ + H₂O', 'C₂H₅OH'],
      ['C₆H₁₂O₆', '2C₂H₅OH + 2CO₂'],
    ],
    'C11-1_3': [
      ['HCl · pH = 3', 'V 稀释到 10V'],
      ['HA · pH = 3', 'V 稀释到 10V'],
    ],
    'C11-1_4': [
      ['稀释前 · V', 'pH = 3.00'],
      ['稀释后 · 55V', 'pH = 4.00'],
    ],
    'C11-5_3': [
      ['Fe³⁺ 0.10 mol/L', '降到 10⁻⁵ 或以下'],
      ['Cu²⁺ 0.010 mol/L', '氢氧化物未饱和'],
    ],
    'C19-3_3': [
      ['样品 X', '脱氧核糖'],
      ['样品 Y', '多种 α-氨基酸'],
    ],
    'C24-1_1': [
      ['MnO₂ 0.25 mol', 'Mn²⁺'],
      ['Fe²⁺', 'Fe³⁺'],
    ],
    'C24-1_4': [
      ['MnO₂ 0.10 mol', 'Mn²⁺'],
      ['作反应物的 H₂O₂', 'O₂'],
      ['另有 H₂O₂ 0.040 mol', '自行分解'],
    ],
  }
  if (pairs[key]) return cards('题给的物质与数量关系', pairs[key])

  // 过程图的方框只写实际投料、题目给出的中间物或待测量。
  const flows = {
    'C01-1_2': ['粒径 / nm', '滤膜一', '滤膜二', '0.6、30、500', '孔径 200 nm', '孔径 2 nm'],
    'C01-1_4': ['水样', '过滤', '滤液', '泥沙和胶粒', '分离泥沙', '肉眼澄清'],
    'C01-2_3': ['Ba(OH)₂', 'NaHSO₄', '混合后', '2 mmol', '3 mmol', '还剩哪些离子？', '+'],
    'C01-2_4': ['Ca(OH)₂', 'NaHCO₃', '混合后', '稀溶液', '等物质的量', '按沉淀完全算', '+'],
    'C01-3_2': ['水样', '加 BaCl₂', 'BaSO₄', '100 mL', '足量', '沉淀多少？'],
    'C01-3_3': ['加盐酸', '加 BaCl₂', '加 AgNO₃', '原方案第一步', '第二步', '检验原有 Cl⁻'],
    'C01-3_4': ['加稀盐酸', '放气结束', '加 BaCl₂', '出现气泡', '保留溶液', '出现白色沉淀'],
    'C02-1_1': ['CO₂', 'Na₂O₂', 'O₂', '0.30 mol', '足量', '产生多少？'],
    'C02-1_2': [
      'Na₂CO₃',
      'NaHCO₃',
      'CO₂',
      '原有 30 mmol',
      '原有 20 mmol',
      '放出多少？',
      '',
      '逐滴加入 65 mmol HCl',
    ],
    'C02-1_4': ['NaOH', '吸收 CO₂', '蒸干加热', '0.45 mol', '0.30 mol', '放出 CO₂'],
    'C02-2_4': ['ClO⁻', '放置后', '余液氧化', '12 mmol', '得 3 mmol O₂', 'Fe²⁺ → Fe³⁺'],
    'C02-3_3': ['两种铜盐', '加热', '剩余固体', '20.5 g', '脱去结晶水', '16.0 g'],
    'C02-4_3': ['CH₄ 和 H₂', 'O₂', '除水后干气', '10.0 mL', '25.0 mL', '16.0 mL', '+', '完全燃烧 · 同温同压'],
    'C02-4_4': ['O₂ 和 N₂', '除去 O₂', '剩余气体', '20 L', '温压复原', '体积待求'],
    'C02-5_2': ['NaOH 原液', '稀释', '最终溶液', '20.0%', '定容 250 mL', '0.60 mol/L'],
    'C02-5_4': [
      'NaCl 稀液',
      'NaCl 浓液',
      '目标溶液',
      '0.20 mol/L',
      '0.80 mol/L',
      '0.50 mol/L',
      '+',
      '浓液仅余 120 mL · 不再加水',
    ],
    'C03-1_0': ['新制 FeSO₄', '加入 NaOH', '空气中', '溶液', '生成沉淀', '最终红褐色'],
    'C03-1_2': ['FeCl₃', 'FeCl₂', '加入铁粉', '20 mmol', '10 mmol', '6 mmol', '+'],
    'C03-2_1': ['铁铜合金', '足量盐酸', '干燥残渣', '10.0 g', '充分反应', '3.0 g'],
    'C03-2_2': ['镁铝合金', '足量盐酸', 'H₂', '5.1 g', '反应完全', '0.25 mol'],
    'C03-2_4': ['铜银合金', '铜转为 CuO', '所得固体', '15.6 g', '银保持不变', '增重 1.6 g'],
    'C04-2_4': ['X', 'Y', 'Z', 'X₂O', 'YO', '待推断', '', '第三周期 · 原子序数连续增大'],
    'C05-1_1': ['SO₂', 'SO₃', 'H₂SO₄', '0.12 mol', '转化率 80%', '全部吸收'],
    'C05-1_2': ['烟气 SO₂', 'CaSO₃', 'CaSO₄', '遇 CaCO₃', '空气氧化', '68 kg'],
    'C05-1_3': ['Na₂SO₃ 溶液', '加稀硝酸', '加 BaCl₂', '可能变质', '过量', '检验硫酸根'],
    'C05-1_4': ['烟气', '石灰水', '现象', '三种气体', '直接通入', '能否证明 CO₂？'],
    'C05-2_0': ['无色气体', '遇氧气', '红棕色气体', 'N 为 +2 价', '发生反应', 'N 为 +4 价'],
    'C05-2_3': ['NO、NO₂', '吸收塔', 'HNO₃', '30 L、50 L', '补 O₂ 和水', '氮全部转入'],
    'C05-2_4': ['NO₂ 和 N₂', '通入水中', '再补 O₂', '90 和 10 mL', '充分反应', '5 mL'],
    'C05-3_1': ['铵盐和碱', '干燥 NH₃', '收集 NH₃', '共热', '选何种试剂？', '选哪种方法？'],
    'C05-3_2': ['氮肥', '加足量强碱', '收集 NH₃', '13.2 g', '共热', '标况 3.36 L'],
    'C05-4_3': ['石英砂', '还原制粗硅', '提纯', '100 kg', '硅转入 80%', '再损失 10%', '', '原料含 90% SiO₂'],
    'C05-4_4': ['碳酸盐', 'SiO₂', '玻璃', '钠盐和钙盐', '高温熔融', '239 kg', '+', '碳全部转为 CO₂ 逸出'],
    'C07-1_2': ['乙烯', '加聚', '聚乙烯', '140 kg', '转化率 80%', '平均 Mᵣ 56000'],
    'C07-1_3': ['CH₄ 和 C₂H₄', '加 O₂', 'CO₂', '30 mL', '完全燃烧', '45 mL'],
    'C07-2_1': ['乙醇', '氧气', '乙醛和水', '0.40 mol', '铜催化', '部分氧化', '+'],
    'C07-2_2': ['乙酸乙酯', '饱和 Na₂CO₃', '分液', '混有酸和醇', '洗涤', '分离两相'],
    'C07-2_3': ['乙酸', '酯化', '分离酯', '12.0 g', '转化率 75%', '损失 10%', '', '乙醇投入 13.8 g'],
    'C07-2_4': ['乙醇和乙酸', '加 NaHCO₃', '收集气体', '10.6 g', '足量溶液', '标况 1.12 L'],
    'C07-3_3': ['含淀粉原料', '完全水解', '回收葡萄糖', '200 g', '淀粉占 81%', '回收率 85%'],
    'C08-1_1': ['加 BaCl₂', '加 Na₂CO₃', '过滤', '过量', '过量', '收集滤液', '', '原盐水混有 CaCl₂、Na₂SO₄'],
    'C08-1_2': [
      '加 BaCl₂',
      '加 Na₂CO₃',
      '过滤',
      '5 mmol',
      '8 mmol',
      '滤液加盐酸',
      '',
      '原盐水含 3 mmol SO₄²⁻、4 mmol Ca²⁺',
    ],
    'C08-2_2': ['铁矿石', '冶炼', '生铁', '1.00 t', '铁转入 90%', '铁占 96%', '', '原矿含 80% Fe₂O₃'],
    'C08-2_4': [
      '矿石',
      '浸出液',
      '纯铜',
      '铜占 4.0%',
      '铜转入 80%',
      '再回收 90%',
      '',
      '目标 90 kg 纯铜 · 现有矿石 3000 kg',
    ],
    'C11-5_2': [
      'AgNO₃',
      'NaCl',
      '混合后',
      '0.020 mol/L',
      '0.040 mol/L',
      '求 c(Ag⁺)',
      '+',
      '等体积 · 忽略络合',
    ],
    'C16-3_1': ['水相', '第一次萃取', '第二次萃取', '溶质 2.0 g', '提走 60%', '再提走 60%'],
    'C16-3_2': ['粗品', '热溶', '冷却', '9.0 g 目标物', '50 g 水', '求回收率', '', '杂质 1.0 g 始终可溶'],
    'C16-3_4': ['乙酸乙酯', '过量 NaOH', '洗涤结果', '8.8 g', '长时间加热', '酯损失严重'],
    'C17-2_2': ['乙烯和乙炔', '加 H₂', '加氢产物', '0.30 mol', '0.42 mol', '反应完全', '+'],
    'C17-2_4': ['未知烃', '断裂 C=C', '唯一产物', '1 mol', '形成羰基', '1 mol', '', '产物为 OHC—(CH₂)₄—CHO'],
    'C17-3_3': ['芳香烃 A', '侧链氧化', '对苯二甲酸', 'C₉H₁₂', '充分氧化', '据此逆推'],
    'C18-1_3': [
      '一溴代烷',
      '完全水解',
      'AgBr',
      '2.46 g',
      '再加稀硝酸',
      '干燥 3.76 g',
      '',
      '酸化后加过量 AgNO₃',
    ],
    'C18-3_2': ['链状 C₄H₈O', '催化加氢', '消去', '无银镜反应', '生成醇', '几种烯烃？'],
    'C18-4_3': ['芳香酯', '碱性水解', '完全成盐', '银镜阳性', '1 mol 原酯', '耗 2 mol 碱'],
    'C18-5_1': ['R—Br', 'R—CN', '羧酸', '起始物', '引入腈基', '腈基水解'],
    'C19-1_1': ['淀粉', '水解', '葡萄糖', '81 g', '完全', '质量待求'],
    'C19-1_2': ['两种二糖', '全部水解', '测葡萄糖', '共 0.10 mol', '产物混合', '0.14 mol'],
    'C19-1_3': ['酸性水解液', '加 Cu(OH)₂', '检验结果', '热溶液', '直接加入', '如何评价？'],
    'C19-3_0': ['核糖', '替换基团', '脱氧核糖', 'C₅H₁₀O₅', '—OH 换为 —H', '分子式待求'],
    'C20-1_3': ['共聚物', '侧基水解', '消耗 NaOH', '14.2 g', '反应完全', '0.10 mol'],
    'C20-1_4': ['原聚合物', '完全水解', '新聚合物', '单元 86 g/mol', '原料 17.2 g', '单元 44 g/mol'],
    'C24-2_0': ['含 SO₄²⁻', '加 BaCl₂', '检验', '原液', '出现沉淀', '沉淀完全？'],
    'C24-2_4': ['湿滤饼', '加水洗涤', '过滤', '滞留 10 mL', '每次 10 mL', '仍留 10 mL', '', '相同操作共三次'],
    'C24-3_1': ['浸出', '净化', '结晶', '浸出率 90%', '损失 10%', '回收率 80%', '', '原矿含目标元素 200 kg'],
    'C24-3_4': ['湿晶体', '去表面水', '算回收率', '75 kg', '水占 4%', '理论 80 kg'],
  }
  if (flows[key]) {
    const [a, b, c, x, y, z, op, extra] = flows[key]
    const stages = [a, b, c]
      .map((s, i) => label(55 + i * 125, 32, s, 100, i === 2) + text(55 + i * 125, 74, [x, y, z][i], ink, 13))
      .join('')
    return svg(
      [a, b, c].join('、') + '的题设关系',
      stages +
        (op ? text(117, 38, op, green, 19) : arrow(107, 32, 128, 32)) +
        arrow(232, 32, 253, 32) +
        (extra ? text(180, 107, extra, green, 13) : ''),
      extra ? 123 : 91
    )
  }

  // 只有离散观测时不连接成假定的反应曲线。
  const observations = {
    'C06-3_1': ['H₂ 浓度 / (mol·L⁻¹)', ['0 s', '20 s'], [1.2, 0.6]],
    'C06-3_3': ['气体物质的量 / mol', ['初始 N₂', '初始 H₂', '5 min 总量'], [1, 3, 3.2]],
    'C10-1_1': ['SO₂ 的物质的量 / mol', ['起始', '10 s'], [0.8, 0.5]],
    'C10-1_2': ['相对初速率', ['原条件', '仅 A 加倍', '仅 B 加倍'], [1, 4, 2]],
    'C10-1_4': ['总压与初始压强之比', ['起始', '20 s'], [1, 1.3]],
    'C10-4_2': ['转化率 / %', ['甲 · 1 min', '乙 · 1 min', '平衡 · 两组'], [30, 46, 60]],
    'C10-4_4': ['平衡常数 K', ['400 K', '500 K'], [6, 2]],
    'C25-3_1': ['收集 30 mL 气体所用时间 / s', ['第一组', '第二组'], [40, 25]],
    'C26-2_2': ['转化率 / %', ['甲 · 2 min', '乙 · 2 min', '平衡 · 两组'], [60, 40, 70]],
    'C26-2_3': ['CO₂ 平衡转化率 / %', ['T₁ · 较低温', 'T₂ · 较高温'], [40, 60]],
  }
  if (observations[key]) {
    const [title, labels, values] = observations[key]
    return svg(
      title,
      text(16, 22, title, ink, 13, 'start') +
        line('M17 140H343') +
        values
          .map((v, i) => {
            const h = (85 * v) / Math.max(...values),
              x = 18 + ((i + 0.5) * 324) / values.length
            return (
              box(x - 25, 140 - h, 50, h, i === 1 ? clay : green, 'none', 0) +
              text(x, 134 - h, v) +
              text(x, 163, labels[i], ink, 13)
            )
          })
          .join(''),
      178
    )
  }
  const tables = {
    'C08-3_3': [
      ['每批', '产品 / t', '废水 / t', '电 / kW·h'],
      ['甲', '2', '10', '1200'],
      ['乙', '3', '12', '2100'],
    ],
    'C08-3_4': [
      ['每吨产品', '废水 / m³', '浓度 / (mg/L)'],
      ['改造前', '8.0', '150'],
      ['改造后', '5.0', '210'],
    ],
    'C10-2_1': [
      ['mol', 'A', 'B', 'C'],
      ['起始', '2', '2', '0'],
      ['平衡', '?', '?', '1'],
    ],
    'C10-2_2': [
      ['mol', 'N₂O₄', 'NO₂'],
      ['起始', '2', '0'],
      ['平衡', '转化 50%', '?'],
    ],
    'C10-2_3': [
      ['mol', 'H₂', 'I₂', 'HI'],
      ['起始', '1', '2', '0'],
      ['平衡', '?', '?', '?'],
    ],
    'C10-2_4': [
      ['mol', 'CO', 'H₂O', 'CO₂', 'H₂'],
      ['起始', '1', '1', '1', '5'],
      ['平衡', '?', '?', '?', '?'],
    ],
    'C10-3_3': [
      ['A ⇌ 2B', '总压 / bar', 'A 转化率'],
      ['首次平衡', '3', '1/2'],
      ['同温新平衡', '?', '1/3'],
    ],
    'C26-2_1': [
      ['mol', 'CO₂', 'H₂', 'CO', 'H₂O'],
      ['起始', '2', '2', '0', '0'],
      ['平衡', '?', '?', '1.2', '?'],
    ],
    'C26-2_4': [
      ['mol', 'H₂', 'I₂', 'HI'],
      ['起始', '1.00', '1.00', '1.00'],
      ['平衡', '?', '?', '?'],
    ],
  }
  if (tables[key])
    return svg(
      '初始条件与待求数据',
      tables[key]
        .map(
          (row, i) =>
            box(9, 9 + 34 * i, 342, 32, i === 0 ? pale : i === 1 ? '#f2f6f6' : orange) +
            row
              .map((s, j) => text(9 + (342 * (j + 0.5)) / row.length, 30 + i * 34, s, i ? ink : green, 13))
              .join('')
        )
        .join(''),
      119
    )
  if (['C10-3_0', 'C10-3_4', 'C26-2_0'].includes(key)) {
    const ar = key.endsWith('3_0'),
      so = key.endsWith('3_4')
    const vessel = (x, v) =>
      move(
        x,
        12,
        box(1, v, 95, 109 - v, pale) +
          line('M0 9V109H97V9') +
          box(0, v - 7, 97, 8, ink) +
          line('M48 3V' + (v - 5), ink, 5)
      )
    return svg(
      '左侧为原平衡，右侧为改变条件的瞬间',
      vessel(12, 21) +
        vessel(251, ar ? 21 : 65) +
        text(60, 91, 'V') +
        text(300, 106, ar ? 'V' : 'V/2') +
        arrow(120, 65, 240, 65) +
        text(180, 52, ar ? '恒容充 Ar' : '恒温压缩', clay) +
        text(180, 92, so ? '同时加 SO₃' : '温度不变', green) +
        text(
          180,
          145,
          so ? '瞬间 SO₃ 的物质的量变为原来的 2 倍' : ar ? '2A(g) ⇌ B(g)' : 'CO₂(g) + H₂(g) ⇌ CO(g) + H₂O(g)'
        ),
      157
    )
  }
  if (key === 'C06-1_0' || key === 'C09-1_1') {
    const ea = key === 'C09-1_1'
    return svg(
      '反应物、过渡态和产物的相对能量',
      arrow(30, 173, 30, 11) +
        arrow(30, 173, 343, 173) +
        text(64, 23, '能量') +
        line('M39 105H88C130 105 130 30 180 30S231 145 278 145H320', green, 2.7) +
        text(66, 124, '反应物') +
        text(304, 134, '产物') +
        text(298, 194, '反应进程', gray, 13) +
        (ea
          ? line('M88 30H272', gray, 1, 'none', '4 3') +
            arrow(88, 104, 88, 30, clay) +
            arrow(272, 144, 272, 30, clay) +
            text(61, 68, '75', clay) +
            text(298, 85, '115', clay) +
            text(180, 18, 'kJ/mol', green, 13)
          : text(180, 18, '需点燃', clay)),
      206
    )
  }
  const bonds = {
    'C06-1_1': [
      ['N', 'N', 3, 945],
      ['H', 'H', 1, 436],
      ['N', 'H', 1, 391],
    ],
    'C06-1_4': [
      ['H', 'H', 1, 436],
      ['Br', 'Br', 1, 193],
      ['H', 'Br', 1, '?'],
    ],
    'C09-1_2': [
      ['H', 'H', 1, 436],
      ['Cl', 'Cl', 1, 243],
      ['H', 'Cl', 1, 431],
    ],
    'C09-1_4': [
      ['N', 'N', 3, 946],
      ['H', 'H', 1, 436],
      ['N', 'H', 1, '?'],
    ],
  }
  if (bonds[key])
    return svg(
      '每摩尔化学键的键能',
      text(180, 21, '键能 / (kJ·mol⁻¹)') +
        bonds[key]
          .map(([a, b, n, v], i) =>
            move(
              62 + 118 * i,
              51,
              rep(n, (j) => line('M-18 ' + (j * 5 - (n - 1) * 2.5) + 'h36')) +
                dot(-33, 0, 15, pale, green) +
                dot(33, 0, 15, orange, clay) +
                text(-33, 5, a) +
                text(33, 5, b) +
                text(0, 40, v, green, 16)
            )
          )
          .join(''),
      107
    )
  if (key === 'C09-2_1')
    return svg(
      '两步生成气态水的焓变',
      label(85, 31, 'H₂(g) + ½O₂(g)', 148) +
        label(278, 31, 'H₂O(g)', 117) +
        arrow(160, 31, 217, 31) +
        text(189, 20, '?', clay) +
        arrow(86, 48, 86, 111) +
        text(97, 85, '−286', green, 13, 'start') +
        label(86, 127, 'H₂O(l)', 126) +
        line('M150 127H278') +
        arrow(278, 127, 278, 48) +
        text(301, 85, '+44', green) +
        text(282, 155, 'ΔH / (kJ·mol⁻¹)', gray, 12),
      167
    )
  if (key === 'C09-2_4' || key === 'C09-2_2') {
    const diamond = key.endsWith('_4')
    return svg(
      '不同起点与共同燃烧终点',
      label(88, 28, '石墨 + O₂', 150) +
        label(272, 28, diamond ? '金刚石 + O₂' : 'CO + ½O₂', 150) +
        line('M88 44V97H272V44') +
        arrow(180, 97, 180, 116) +
        label(180, 131, 'CO₂(g)', 101, true) +
        text(135, 74, diamond ? '−393.5' : '−394', green) +
        text(229, 74, diamond ? '−395.4' : '−283', green) +
        text(180, 169, 'ΔH / (kJ·mol⁻¹)', gray, 13),
      180
    )
  }
  if (key === 'C09-2_3')
    return svg(
      '已知完全燃烧热量与水的汽化焓',
      [
        ['CH₄', 890],
        ['CO', 283],
        ['H₂', 286],
      ]
        .map(([s, v], i) =>
          move(60 + 120 * i, 18, label(0, 14, s) + arrow(0, 32, 0, 57) + text(0, 78, v + ' kJ', clay))
        )
        .join('') +
        text(180, 123, '各燃烧 1 mol，水为液态') +
        text(180, 148, 'H₂O(l) → H₂O(g)   +44 kJ/mol', green),
      162
    )
  // 空轨道格供手填，不提前排入电子。
  const orbitals = {
    'C13-1_0': ['基态氮 · 1s² 2s² 2p³', ['N'], [1, 1, 3], ['1s', '2s', '2p']],
    'C13-1_1': ['铁的原子序数为 26', ['Fe', 'Fe²⁺'], [5, 1], ['3d', '4s']],
    'C13-1_2': ['基态原子 · 原子序数 24 和 29', ['Cr', 'Cu'], [5, 1], ['3d', '4s']],
    'C13-1_3': ['X³⁺ 的基态排布为 [Ar]3d⁵', ['X', 'X²⁺', 'X³⁺'], [5, 1], ['3d', '4s']],
    'C13-1_4': ['第四周期 · 最外层 2、次外层 13', ['X', 'X²⁺'], [5, 1], ['3d', '4s']],
    'C13-2_2': ['第三周期原子的价层轨道', ['Mg', 'Al', 'Si'], [1, 3], ['3s', '3p']],
    'C13-2_3': ['X 的 2p 半充满 · 序数连续递增', ['X', 'Y', 'Z'], [1, 3], ['2s', '2p']],
  }
  if (orbitals[key]) {
    const [heading, rows, counts, names] = orbitals[key]
    let x = 83,
      art = text(180, 21, heading, green, 14)
    rows.forEach((s, i) => {
      art += text(47, 79 + 37 * i, s)
    })
    counts.forEach((n, j) => {
      art +=
        text(x + 16 * n, 48, names[j]) +
        rep(rows.length, (i) => rep(n, (k) => box(x + 32 * k, 57 + i * 37, 32, 31, pale, gray, 0)))
      x += 32 * n + 16
    })
    return svg(
      '待填的轨道示意格',
      art + text(180, 77 + 37 * rows.length, '在空格中试排基态电子', gray, 13),
      92 + 37 * rows.length
    )
  }
  // 立方晶胞用平行投影，未规定坐标的内部位点只列数量。
  const cubes = {
    'C15-2_0': ['face', '同种原子', '顶点与面心', '无其他原子'],
    'C15-2_2': ['salt', 'X · 顶点和面心', 'Y · 棱心和体心', '另有内部 Z 位点', '8 个 · 占有率 25%'],
    'C15-2_3': ['face', 'O²⁻ · 顶点和面心', '另有内部金属位点', '8 个 · 占有率 3/8'],
    'C15-2_4': ['mixed', 'A · 全部顶点', 'B · 占四个面心', '另有内部 C 位点', '共 8 个，待求占比'],
    'C15-3_0': ['empty', '立方晶胞', 'a = 400 pm', '体积以 cm³ 表示'],
    'C15-3_2': ['empty', 'a = 0.50 nm', '4 个化学式单元', 'M = 75 g/mol'],
    'C15-4_0': ['body', '体心立方', '标记原子球心'],
    'C15-4_1': ['face', '面心立方', '沿面对角线相切', '棱长 a'],
    'C15-4_2': ['salt', 'Cl⁻ · 顶点和面心', 'Na⁺ · 棱心和体心', 'a = 564 pm'],
    'C15-4_4': ['body', 'A · 顶点球', 'B · 体心球', '仅标球心位置'],
    'C26-1_0': ['salt', 'O²⁻ · 顶点和面心', 'M · 棱心和体心', '位点均占满'],
  }
  function cube(type) {
    const xy = (a, b, c) => [20 + 120 * a + 46 * c, 52 + 120 * b - 36 * c]
    let body =
      line('M66 16V136H186M20 172L66 136', gray, 1.4, 'none', '5 3') +
      line('M20 52H140V172H20ZM20 52L66 16H186V136L140 172M186 16L140 52')
    if (key === 'C15-4_1') body += line('M20 52L140 172', clay, 1.8, 'none', '5 3')
    if (type === 'empty') return body + text(80, 192, 'a', green)
    for (let z of [1, 0.5, 0])
      for (let y of [0, 0.5, 1])
        for (let x of [0, 0.5, 1]) {
          const m = [x, y, z].filter((a) => a === 0.5).length
          if (m === 0 || (m === 2 && ['face', 'salt'].includes(type))) body += dot(...xy(x, y, z), 6, green)
          if (
            (type === 'body' && m === 3) ||
            (type === 'salt' && m % 2) ||
            (type === 'mixed' && m === 2 && y === 0.5)
          )
            body += dot(...xy(x, y, z), 6, clay)
        }
    return body
  }
  if (cubes[key]) {
    const [type, ...lines] = cubes[key]
    const start = 103 - (lines.length - 1) * 15
    return svg(
      '立方晶胞与位点分布示意',
      cube(type) +
        lines
          .map(
            (s, i) =>
              (i === 0 && type !== 'empty'
                ? dot(209, start + i * 30 - 5, 5, green)
                : i === 1 && ['salt', 'mixed', 'body'].includes(type) && key !== 'C15-4_0'
                  ? dot(209, start + i * 30 - 5, 5, clay)
                  : '') + text(221, start + i * 30, s, ink, 13, 'start')
          )
          .join(''),
      204
    )
  }
  if (key === 'C15-3_4')
    return svg(
      '甲乙两种晶型的边长之比为四比五',
      move(17, 34, cube('body'), 0.68) +
        move(187, 9, cube('face'), 0.85) +
        text(88, 184, '甲 · 每胞 2 个原子') +
        text(272, 184, '乙 · 每胞 4 个原子'),
      199
    )
  if (key === 'C15-5_3' || key === 'C15-5_4') {
    const arms = [
      [0, -69],
      [0, 69],
      [-63, -27],
      [63, 27],
      [-57, 26],
      [57, -26],
    ]
    return svg(
      '八面体配合物待填配位位置',
      move(
        101,
        89,
        arms.map(([x, y]) => line('M0 0L' + x + ' ' + y) + dot(x, y, 11, pale, green)).join('') +
          dot(0, 0, 18, orange, clay) +
          text(0, 5, key.endsWith('_3') ? 'Co' : 'M')
      ) +
        notes(
          270,
          64,
          key.endsWith('_3')
            ? ['CoCl₃·4NH₃', '配位数为 6', '所有 NH₃ 配位']
            : ['金属为 +3 价', '草酸根双齿配位', '水为单齿配体']
        ),
      181
    )
  }

  // 核磁图只显示给定的积分比，不臆测位移或裂分。
  const spectra = {
    'C16-2_1': ['C₃H₆O · 红外有羰基', [1]],
    'C16-2_2': ['C₈H₁₀ · 芳香烃', [3, 2]],
    'C16-2_3': ['C₄H₈O₂ · 链状酯', [3, 3, 2]],
    'C16-2_4': ['C₆H₁₂O₂ · 酯', [3, 1]],
  }
  if (spectra[key]) {
    const [formula, v] = spectra[key]
    return svg(
      '氢谱相对积分示意，无化学位移信息',
      text(180, 23, formula) +
        line('M25 115H335') +
        v
          .map((a, i) => {
            const x = 26 + ((i + 0.5) * 308) / v.length,
              h = (61 * a) / Math.max(...v)
            return (
              line(`M${x - 21} 115Q${x - 3} 115 ${x} ${115 - h}Q${x + 3} 115 ${x + 21} 115`, green, 2, pale) +
              text(x, 108 - h, v.length === 1 ? '一组峰' : a, clay)
            )
          })
          .join('') +
        text(180, 139, '仅示峰组与相对积分，不表示实际位移', gray, 12),
      152
    )
  }
  const oxidation = {
    'C16-1_0': ['有机物', '含 C、H、O', '8.8 g', '5.4 g'],
    'C16-1_1': ['6.0 g 样品', '含 C、H、O', '8.8 g', '3.6 g'],
    'C16-1_3': ['4.4 g 样品', 'Mᵣ = 88', '8.8 g', '3.6 g'],
    'C16-1_4': ['0.10 mol 样品', '耗 O₂ 0.40 mol', '0.30 mol', '0.30 mol'],
    'C17-1_2': ['烷烃', '产物之比', '5 mol', '6 mol'],
  }
  if (oxidation[key]) {
    const [a, b, d, e] = oxidation[key]
    return svg(
      '完全燃烧与产物数据',
      label(71, 47, a, 120) +
        text(71, 86, b) +
        arrow(135, 60, 198, 60) +
        text(167, 47, '燃烧', green) +
        line('M199 27V93') +
        arrow(199, 27, 223, 27) +
        arrow(199, 93, 223, 93) +
        label(287, 27, 'CO₂  ' + d, 123, true) +
        label(287, 93, 'H₂O  ' + e, 123, true),
      121
    )
  }
  // 结构简式按连接关系展开，省去的氢以原子团标出。
  const carbon = {
    'C14-1_0': ['O=C=O', '碳原子无孤电子对'],
    'C14-2_0': ['H—C≡C—H', '乙炔'],
    'C14-2_1': ['CH₂=CH—C≡N', '按各键的键级分析'],
    'C14-2_3': [
      'CH₃—CH—C—OH',
      '乳酸',
      [
        [1, 'OH', 1],
        [2, 'O', -1, 2],
      ],
    ],
    'C14-2_4': ['CH₃—C—CH₂—CH₃', '羰基加氢前', [[1, 'O', -1, 2]]],
    'C16-2_0': ['CH₃—O—CH₂—CH₃', '按化学环境给氢分组'],
    'C17-1_0': ['CH₃—CH—CH₂—CH₃', '碳骨架与支链', [[1, 'CH₃', -1]]],
    'C17-1_1': ['CH₃—CH—CH₂—CH₃', '2-甲基丁烷', [[1, 'CH₃', -1]]],
    'C17-1_4': [
      'CH₃—C—CH₃',
      '新戊烷',
      [
        [1, 'CH₃', -1],
        [1, 'CH₃', 1],
      ],
    ],
    'C17-2_1': ['CH₂=CH—C≡CH', '完全加氢前 · 0.20 mol'],
    'C17-2_4': ['O=CH—(CH₂)₄—CH=O', '断裂后唯一产物'],
    'C18-1_2': ['CH₃—CH—CH₂—CH₃', 'NaOH 醇溶液 · 加热', [[1, 'Br', -1]]],
    'C18-3_1': [
      'H—C—C—H',
      '乙二醛 · 0.015 mol',
      [
        [1, 'O', -1, 2],
        [2, 'O', -1, 2],
      ],
    ],
    'C18-5_0': ['CH₃—C—NH—CH₂—CH₃', '目标产物', [[1, 'O', -1, 2]]],
    'C20-1_0': ['CH₂—CH', '聚合物重复单元', [[1, 'CH₃', -1]], true],
    'C20-1_1': [
      'CH₂—C',
      '聚合物重复单元',
      [
        [1, 'CH₃', -1],
        [1, 'COOCH₃', 1],
      ],
      true,
    ],
    'C20-1_2': ['CH₂—CH=CH—CH₂', '聚丁二烯 · 1,4-加聚', [], true],
    'C20-2_0': [
      'NH—(CH₂)₆—NH—C—(CH₂)₄—C',
      '聚合物主链片段',
      [
        [3, 'O', -1, 2],
        [5, 'O', -1, 2],
      ],
      true,
    ],
    'C20-2_1': [
      'HO—CH—C—OH',
      '乳酸 · 200 个分子',
      [
        [1, 'CH₃', 1],
        [2, 'O', -1, 2],
      ],
    ],
    'C20-2_4': [
      'O—CH₂CH₂—O—C—CH₂CH₂—C',
      '聚酯重复单元',
      [
        [3, 'O', -1, 2],
        [5, 'O', -1, 2],
      ],
      true,
    ],
  }
  function molecule(formula, branches = [], poly = false) {
    const parts = formula.split(/[—=≡]/),
      edges = formula.match(/[—=≡]/g) || []
    const half = parts.map((s) => (s.length === 1 ? 7 : s.length === 2 ? 12 : s.length === 3 ? 17 : 25))
    const gap = parts.length > 5 ? 21 : 32
    const xs = [0]
    for (let i = 1; i < parts.length; i++) xs[i] = xs[i - 1] + half[i - 1] + gap + half[i]
    const width = xs.at(-1) + half[0] + half.at(-1)
    let s = parts.map((v, i) => text(xs[i], 5, v, ink, 16)).join('')
    edges.forEach((t, i) => {
      const n = '—=≡'.indexOf(t) + 1
      s += rep(n, (j) => line(`M${xs[i] + half[i]} ${5 * (j - (n - 1) / 2)}h${gap}`))
    })
    branches.forEach(([i, v, d, n = 1]) => {
      s +=
        rep(n, (j) => line(`M${xs[i] + 5 * (j - (n - 1) / 2)} ${d * 11}v${25 * d}`)) +
        text(xs[i], d * 51 + 5, v, ink, 16)
    })
    if (poly) s += line('M' + (-half[0] - 20) + ' 0h20M' + (width - half[0]) + ' 0h20', green, 2)
    return move(180 - width / 2 + half[0], 0, s)
  }
  if (carbon[key]) {
    const [s, title, br = [], pol] = carbon[key]
    const y = br.some((b) => b[2] === -1) ? 79 : 31,
      h = y + (br.some((b) => b[2] === 1) ? 101 : 52)
    return svg(title + '结构简式', move(0, y, molecule(s, br, pol)) + text(180, h - 15, title, green), h)
  }
  if (key === 'C14-3_4') {
    const dichloro = (trans) =>
      line('M-18 -3H18M-18 3H18M-38 -8l-21 -21M-38 8l-21 21M38 -8l21 -21M38 8l21 21') +
      text(-28, 5, 'C') +
      text(28, 5, 'C') +
      text(-67, -28, 'Cl', green) +
      text(-67, 42, 'H') +
      text(67, -28, trans ? 'H' : 'Cl', trans ? ink : green) +
      text(67, 42, trans ? 'Cl' : 'H', trans ? green : ink)
    return svg(
      '顺式和反式 1,2-二氯乙烯的结构',
      move(90, 56, dichloro(false)) +
        move(270, 56, dichloro(true)) +
        text(90, 127, '顺式') +
        text(270, 127, '反式'),
      142
    )
  }
  const ring = () => line('M0 -32L28 -16V16L0 32L-28 16V-16Z') + dot(0, 0, 18, 'none', ink)
  if (key === 'C14-3_3' || key === 'C18-4_2') {
    const aspirin = key === 'C18-4_2'
    const nitro = (ortho) =>
      ring() +
      line('M0 -32V-54') +
      text(0, -61, aspirin ? 'O—C(=O)—CH₃' : 'OH') +
      (ortho
        ? line('M28 -16L48 -28') + text(51, -25, aspirin ? 'COOH' : 'NO₂', green, 14, 'start')
        : line('M0 32V54') + text(0, 70, 'NO₂', green))
    return aspirin
      ? svg(
          '阿司匹林的两个邻位取代基',
          move(135, 90, nitro(true)) + text(180, 151, '阿司匹林 · 0.020 mol', green),
          166
        )
      : svg(
          '邻硝基苯酚和对硝基苯酚',
          move(71, 90, nitro(true)) +
            move(268, 90, nitro(false)) +
            text(71, 188, '邻位') +
            text(268, 188, '对位'),
          202
        )
  }
  if (key === 'C17-3_0' || key === 'C17-3_2') {
    const vinyl = key.endsWith('_2')
    return svg(
      '苯环和侧链',
      move(67, 61, ring() + line('M28 -16L62 -16')) +
        (vinyl
          ? text(152, 50, 'CH') +
            line('M167 42H206M167 48H206') +
            text(227, 50, 'CH₂') +
            text(180, 114, '苯乙烯 · 示意连接关系，不限定构象', green, 13)
          : text(152, 50, 'CH₃') +
            text(258, 50, '甲苯') +
            text(180, 114, '比较不同条件下一溴取代的位置', green)),
      130
    )
  }
  const structures = {
    'C07-1_0': [['CH₂=CH₂ + Br₂', 'CH₂Br—CH₂Br']],
    'C14-1_4': [['甲醛 · H₂C=O', '甲醇 · CH₃OH']],
    'C14-3_2': [
      ['乙醇', 'CH₃—CH₂—OH'],
      ['二甲醚', 'CH₃—O—CH₃'],
    ],
    'C17-2_3': [
      ['断裂产物一', 'CH₃CHO'],
      ['断裂产物二', 'CH₃COCH₃'],
    ],
    'C18-1_0': [['CH₃CH₂Br', 'CH₃CH₂OH']],
    'C18-1_4': [
      ['水解后氧化', '醛'],
      ['直接消去', '2-甲基丙烯'],
    ],
    'C18-3_0': [
      ['丙醛', 'CH₃CH₂CHO'],
      ['丙酮', 'CH₃COCH₃'],
    ],
    'C18-3_3': [
      ['5.24 g 样品 · 银镜', '析银 8.64 g'],
      ['同量样品 · 加氢', '需 H₂ 多少？'],
    ],
    'C18-3_4': [
      ['0.10 mol · 银镜', '析银 0.20 mol'],
      ['0.10 mol · 加氢', '耗 H₂ 0.20 mol'],
    ],
    'C18-4_4': [
      ['乙酸苯酯', 'CH₃COO—C₆H₅'],
      ['苯甲酸甲酯', 'C₆H₅—COOCH₃'],
    ],
    'C18-5_2': [
      ['RCHO + CH₃CHO', 'RCH=CHCHO + H₂O'],
      ['本题使用的 RCHO', 'C₆H₅CHO'],
    ],
    'C18-5_3': [
      ['条件甲 · 芳香醛', 'ArCH=CHCHO'],
      ['试剂乙 · —CHO', '—COOH'],
    ],
    'C18-5_4': [
      ['所得酰胺', 'CH₃CH₂CONH₂'],
      ['所得醇进一步氧化', '丙酮'],
    ],
    'C19-2_1': [
      ['甘氨酸', 'H₂NCH₂COOH'],
      ['丙氨酸', 'H₂NCH(CH₃)COOH'],
    ],
    'C19-2_3': [
      ['甘氨酸', '4 个分子'],
      ['丙氨酸', '2 个分子'],
    ],
    'C20-2_3': [
      ['对苯二甲酸', '100 个分子'],
      ['乙二醇', '100 个分子'],
    ],
    'C26-1_4': [
      ['理想 MO₂ 中 M', '全部 +4 价'],
      ['形成氧空位后', '20% 变为 +3 价'],
    ],
  }
  if (structures[key]) return cards('题给的结构或反应条件', structures[key])
  if (key === 'C19-3_2' || key === 'C19-3_4') {
    const h = key.endsWith('_4')
    return svg(
      'DNA 中两种配对示意，不代表实际比例',
      rep(2, (i) =>
        move(
          72,
          34 + i * 59,
          dot(0, 0, 19, pale, green) +
            dot(99, 0, 19, orange, clay) +
            text(0, 5, i ? 'G' : 'A') +
            text(99, 5, i ? 'C' : 'T') +
            (h
              ? rep(2 + i, (j) => line('M22 ' + (7 * j - 3.5 * (1 + i)) + 'h55', gray, 1.6, 'none', '4 4'))
              : line('M22 0h55', gray)) +
            text(265 - 72, 5, h ? (i ? '3 个氢键' : '2 个氢键') : '互补配对')
        )
      ) + text(180, 145, h ? '100 对碱基 · 合计 246 个氢键' : '共 240 个碱基 · A 占总数的 30%', green),
      160
    )
  }
  if (key === 'C20-2_2') {
    const mesh = (v) =>
      rep(4, (i) => move(0, i * 23, line('M0 0q17 -14 34 0t34 0t34 0t34 0', green, 2.4))) +
      (v
        ? rep(3, (j) =>
            rep(3, (i) => line('M' + (17 + 44 * i) + ' ' + (23 * j + [-7, 5, 2][i]) + 'v23', clay, 2.2))
          )
        : '')
    return svg(
      '链间交联前后示意',
      move(14, 27, mesh(false)) +
        arrow(157, 61, 202, 61) +
        move(211, 27, mesh(true)) +
        text(82, 135, '线型高分子') +
        text(278, 135, '链间交联后'),
      150
    )
  }

  if (key === 'C04-1_2')
    return svg(
      '两种核素的质量数及平均相对原子质量',
      arrow(26, 72, 338, 72) +
        [35, 35.5, 36, 36.5, 37]
          .map((v, i) => {
            const x = 47 + 65 * i
            return (
              line('M' + x + ' 68v8') +
              text(x, 97, v) +
              (i === 1 ? arrow(x, 40, x, 65, clay) + text(x, 29, '平均值', clay) : '')
            )
          })
          .join('') +
        text(180, 122, '只有质量数 35、37 两种核素', green),
      137
    )
  if (key === 'C04-1_3')
    return svg(
      '氮气分子中的三种核素组合',
      ['0.49 mol', '?', '0.09 mol']
        .map((v, i) =>
          move(
            60 + 120 * i,
            62,
            line('M-11 -4H11M-11 0H11M-11 4H11') +
              rep(
                2,
                (j) =>
                  dot(-25 + 50 * j, 0, 18, i + j > 1 ? orange : pale, gray) +
                  text(-25 + 50 * j, 5, i + j > 1 ? '¹⁵N' : '¹⁴N')
              ) +
              text(0, 47, v)
          )
        )
        .join('') + text(180, 21, '共 1.00 mol N₂', green),
      126
    )
  if (key === 'C04-2_3')
    return svg(
      '已知的周期和电子数关系，框的位置不表示实际族号',
      label(75, 28, 'X²⁻') +
        label(282, 28, 'Y⁺') +
        text(179, 33, '均有 10 个电子', green, 13) +
        line('M75 43V91', gray, 1.4, 'none', '4 3') +
        label(75, 106, 'Z') +
        text(109, 72, '同主族', ink, 13) +
        text(246, 87, '原子序数递增') +
        text(246, 111, 'X → Y → Z', clay),
      137
    )
  if (key === 'C04-2_0' || key === 'C04-2_2')
    return svg(
      '第三周期部分主族元素相对位置',
      (key.endsWith('_0') ? ['Na', 'Mg', 'Al'] : ['P', 'S', 'Cl'])
        .map((s, i) =>
          move(
            82 + 98 * i,
            59,
            box(-40, -38, 80, 76, pale, green) +
              text(0, 6, s, green, 22) +
              text(
                0,
                28,
                '第 ' + (key.endsWith('_0') ? ['Ⅰ', 'Ⅱ', 'Ⅲ'] : ['Ⅴ', 'Ⅵ', 'Ⅶ'])[i] + 'A 族',
                ink,
                12
              )
          )
        )
        .join(''),
      118
    )
  if (key === 'C11-1_2')
    return svg(
      '平衡时两种微粒的浓度比',
      text(38, 37, 'HA') +
        text(38, 79, 'A⁻') +
        dot(75, 32, 10, pale, green) +
        rep(10, (i) => dot(75 + 28 * i, 74, 10, orange, clay)) +
        text(180, 115, '每个圆代表相同浓度 · 25 ℃', gray, 13),
      130
    )
  if (key === 'C11-2_2')
    return svg(
      '相同分析浓度下的两种弱酸盐',
      rep(2, (i) =>
        move(
          25 + i * 170,
          10,
          cup(0, 4, 138, 76) +
            text(69, 56, i ? 'NaB' : 'NaA') +
            text(69, 106, i ? 'Kₐ(HB) = 10⁻⁸' : 'Kₐ(HA) = 10⁻⁵', green)
        )
      ),
      130
    )
  if (key === 'C15-1_2')
    return svg(
      '相邻离子间距示意，离子圆点只标位置',
      rep(2, (i) =>
        move(
          92 + 176 * i,
          56,
          line('M-48 0H48', gray, 1.2, 'none', '3 4') +
            rep(2, (j) => {
              const x = (j ? 1 : -1) * (i ? 55 : 36)
              return (
                dot(x, 0, 21, j ? orange : pale, j ? clay : green) +
                text(
                  x,
                  5,
                  [
                    ['Mg²⁺', 'O²⁻'],
                    ['Na⁺', 'Cl⁻'],
                  ][i][j]
                )
              )
            }) +
            text(0, 51, i ? 'NaCl' : 'MgO')
        )
      ) + text(180, 137, '比较相邻离子的间距，圆点大小无含义', gray, 12),
      150
    )
  if (key === 'C15-1_3')
    return svg(
      '石英局部连接关系与干冰分子，投影不表示键角',
      move(
        95,
        85,
        rep(4, (i) => {
          const u = i % 2 ? -1 : 1,
            v = i < 2 ? -1 : 1
          return (
            line('M0 0L' + 62 * u + ' ' + 52 * v) +
            dot(62 * u, 52 * v, 13, pale, green) +
            text(62 * u, 52 * v + 5, 'Si') +
            dot(31 * u, 26 * v, 11, orange, clay) +
            text(31 * u, 26 * v + 5, 'O')
          )
        }) +
          dot(0, 0, 14, pale, green) +
          text(0, 5, 'Si')
      ) +
        rep(3, (i) => text(264, 47 + 43 * i, 'O = C = O', ink, 16)) +
        text(95, 177, '石英局部连接', green) +
        text(264, 177, '干冰中的分子', green),
      192
    )
  if (key === 'C15-5_0')
    return svg(
      '铜氨配离子的连接关系，不表示键角',
      move(
        180,
        85,
        line('M-84 0H84M0 -55V55') +
          dot(0, 0, 20, pale, green) +
          text(0, 5, 'Cu') +
          [
            [0, -55],
            [0, 55],
            [-84, 0],
            [84, 0],
          ]
            .map(([x, y]) => box(x - 25, y - 13, 50, 26, orange) + text(x, y + 5, x < 0 ? 'H₃N' : 'NH₃'))
            .join('')
      ) + text(180, 180, '配位键 Cu—N 的电子对来自哪一方？', green, 13),
      193
    )
  if (key === 'C15-5_2')
    return svg(
      '一个 en 配体与中心钴离子的连接片段',
      line('M66 63L122 29H192V97H122Z') +
        dot(66, 63, 19, pale, green) +
        text(66, 68, 'Co') +
        rep(
          2,
          (i) =>
            dot(122, 29 + i * 68, 18, orange, clay) +
            text(122, 34 + i * 68, 'NH₂', ink, 13) +
            box(169, 17 + i * 68, 46, 24, pale) +
            text(192, 34 + i * 68, 'CH₂')
        ) +
        text(286, 54, '单个配体') +
        text(286, 80, '连接示意') +
        text(180, 138, '完整配合物 [Co(en)₂Cl₂]Cl', green),
      153
    )
  if (key === 'C19-2_0')
    return svg(
      '由五个氨基酸残基组成的开链肽',
      line('M40 58H320', gray, 3) +
        rep(5, (i) => dot(40 + i * 70, 58, 21, pale, green) + text(40 + i * 70, 63, i + 1)) +
        text(180, 112, '圆点代表残基 · 只示连接关系', green),
      128
    )
  if (key === 'C19-2_2')
    return svg(
      '两条开链多肽，省略号不表示链等长',
      rep(2, (i) =>
        move(
          0,
          34 + 53 * i,
          text(55, 5, '链 ' + (i + 1)) +
            line('M100 0H162M220 0H308', gray, 2) +
            text(192, 4, '⋯⋯') +
            rep(6, (j) => dot([100, 131, 162, 220, 263, 308][j], 0, 11, pale, green))
        )
      ) + text(180, 134, '两条链共 80 个残基 · 彼此无交联', green),
      151
    )
  if (key === 'C18-2_3')
    return svg(
      '同分异构体 A 和 B 的不同反应',
      label(89, 28, 'A · 与 NaOH 反应', 164) +
        label(271, 28, 'B · 不与 NaOH 反应', 164, true) +
        text(89, 76, '芳环有两种氢') +
        text(271, 76, '与 Na 放出 H₂'),
      98
    )
  if (key === 'C16-3_3')
    return svg(
      '两种溶剂与题给溶质的亲和性，不标明上下层',
      rep(2, (i) =>
        move(
          25 + i * 170,
          8,
          cup(0, 6, 138, 82) +
            text(69, 54, i ? '水' : '有机溶剂') +
            text(69, 114, i ? '苯甲酸钠易溶' : '中性杂质可溶', green)
        )
      ) + text(180, 150, '两种溶剂互不相溶', gray, 13),
      164
    )

  return ''
}
;
// draw-physics.js
'use strict'
// Original diagrams for the curriculum items. Only givens and reference axes are marked.
function drawPhysics(q) {
  const K = q?.key || ''
  if (!/^P\d\d-\d+_[0-4]$/.test(K)) return ''
  const ink = '#1b3536',
    sea = '#106a60',
    fire = '#c45933',
    guide = '#718d89',
    pale = '#e4f3ee',
    sand = '#fbece2',
    white = '#fff'
  const pic = (title, body, h = 154) =>
    '<div class="physics-fig" style="max-width:480px;width:100%;margin:14px auto;background:#fff;border:1px solid #dbe8e4;border-radius:10px;overflow:hidden"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 ' +
    h +
    '" role="img" aria-label="' +
    title +
    '" style="display:block;width:100%;height:auto;font:14px system-ui,sans-serif">' +
    body +
    '</svg></div>'
  const line = (x, y, u, v, c = ink, w = 1.8, d = '') =>
    '<line x1="' +
    x +
    '" y1="' +
    y +
    '" x2="' +
    u +
    '" y2="' +
    v +
    '" stroke="' +
    c +
    '" stroke-width="' +
    w +
    '" stroke-linecap="round" stroke-dasharray="' +
    d +
    '"/>'
  const dot = (x, y, r = 3, c = sea, border = c) =>
    '<circle cx="' +
    x +
    '" cy="' +
    y +
    '" r="' +
    r +
    '" fill="' +
    c +
    '" stroke="' +
    border +
    '" stroke-width="1.5"/>'
  const txt = (x, y, s, c = ink, size = 14, anchor = 'middle') =>
    '<text x="' +
    x +
    '" y="' +
    y +
    '" fill="' +
    c +
    '" font-size="' +
    size +
    '" text-anchor="' +
    anchor +
    '">' +
    s +
    '</text>'
  const path = (d, c = ink, w = 1.8, fill = 'none', dash = 'none') =>
    '<path d="' +
    d +
    '" stroke="' +
    c +
    '" stroke-width="' +
    w +
    '" fill="' +
    fill +
    '" stroke-dasharray="' +
    dash +
    '" stroke-linecap="round" stroke-linejoin="round"/>'
  const box = (x, y, w, h, c = pale, b = ink, r = 2) =>
    '<rect x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '" rx="' +
    r +
    '" fill="' +
    c +
    '" stroke="' +
    b +
    '" stroke-width="1.6"/>'
  const arr = (x, y, u, v, c = fire) =>
    line(x, y, u, v, c, 2.1) +
    '<path transform="translate(' +
    u +
    ' ' +
    v +
    ') rotate(' +
    (Math.atan2(v - y, u - x) * 180) / Math.PI +
    ')" fill="' +
    c +
    '" d="M0 0L-8 -4V4Z"/>'
  const dash = (x, y, u, v, c = guide) => line(x, y, u, v, c, 1.2, '4 4')
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('')
  const dim = (x, y, u, s) =>
    line(x, y, u, y, guide, 1.2) +
    line(x, y - 4, x, y + 4, guide) +
    line(u, y - 4, u, y + 4, guide) +
    txt((x + u) / 2, y + 18, s, ink, 13)
  const ht = (x, y, v, s, a = 1) =>
    line(x, y, x, v, guide, 1.2) +
    line(x - 4, y, x + 4, y, guide) +
    line(x - 4, v, x + 4, v, guide) +
    txt(x + 7 * a, (y + v) / 2 + 5, s, ink, 13, a === 1 ? 'start' : 'end')
  const floor = (y, x = 16, u = 324) =>
    line(x, y, u, y, ink, 2.4) +
    rep(Math.floor((u - x) / 12), (i) => line(x + 9 + 12 * i, y + 2, x + 4 + 12 * i, y + 8, guide, 1))
  const labelbox = (x, y, w, h, t, c = sand) => box(x, y, w, h, c) + txt(x + w / 2, y + h / 2 + 5, t, ink, 13)
  const car = (x, y, t, c = pale, w = 60) =>
    labelbox(x - w / 2, y - 35, w, 25, t, c) +
    dot(x - w / 4, y - 5, 5, white, ink) +
    dot(x + w / 4, y - 5, 5, white, ink)
  const ball = (x, y, r = 7, c = sand) => dot(x, y, r, c, ink)
  const veloc = (x, y, u, t, c = fire) => arr(x, y, u, y, c) + txt((x + u) / 2, y - 8, t, c, 13)
  const zig = (x, y, h) =>
    path(
      'M' +
        x +
        ' ' +
        y +
        'v5' +
        rep(14, (i) => 'l' + (i ? (i % 2 ? -14 : 14) : 7) + ' ' + (h - 11) / 14) +
        'l7 1v5',
      sea,
      1.8
    )
  const coil = (x, y, w) =>
    '<g transform="translate(' + x + ' ' + y + ') rotate(-90)">' + zig(0, 0, w) + '</g>'
  const figCar = (v1, v2, d, t1, t2) =>
    pic(
      '后车与前车的初始位置',
      floor(99) +
        car(59, 99, '后车', sand) +
        car(247, 99, '前车') +
        veloc(59, 49, 131, v1) +
        veloc(247, 49, 315, v2, sea) +
        dim(89, 114, 217, d) +
        txt(75, 17, t1, guide, 12) +
        txt(253, 17, t2, guide, 12),
      143
    )
  function belt(v, b, len, dir = 1, extra = '') {
    const x = dir > 0 ? 56 : 281
    return pic(
      '水平传送带与物体的初始状态',
      box(17, 75, 306, 34, pale, ink, 17) +
        dot(34, 92, 11, white, sea) +
        dot(306, 92, 11, white, sea) +
        rep(11, (i) => line(54 + 23 * i, 83, 62 + 23 * i, 101, guide, 1.4)) +
        labelbox(x - 24, 43, 48, 32, extra || '物块') +
        (v ? veloc(x, 33, x + dir * 80, v) : '') +
        veloc(165, 65, 250, b, sea) +
        (len ? dim(34, 121, 306, len) : ''),
      len ? 151 : 122
    )
  }
  function plank(a, b, top, bottom, side = 1, label = '光滑地面') {
    const x = side > 0 ? 83 : 242
    return pic(
      '物块和木板的相对位置',
      floor(119) +
        labelbox(42, 91, 244, 28, b, pale) +
        labelbox(x - 27, 58, 54, 33, a) +
        (top ? veloc(x, 43, x + side * 74, top) : '') +
        (bottom
          ? bottom === '←F'
            ? veloc(42, 106, 5, 'F', sea)
            : bottom[0] === '←'
              ? veloc(105, 113, 46, bottom.slice(1), sea)
              : veloc(283, 106, 326, bottom, sea)
          : '') +
        txt(166, 145, label, guide, 13)
    )
  }
  function twoGate(s, t, u) {
    return pic(
      '两个光电门与挡光片',
      floor(104) +
        car(60, 104, '小车') +
        box(54, 38, 9, 31, sea) +
        arr(71, 52, 106, 52) +
        rep(
          2,
          (i) =>
            box(128 + 148 * i, 49, 8, 54, pale) +
            box(120 + 148 * i, 40, 24, 11, sand) +
            txt(132 + 148 * i, 30, [t, u][i], sea, 13)
        ) +
        dim(132, 121, 280, s)
    )
  }
  function graph(title, xlabel, ylabel, X, Y, points, join = true) {
    const X0 = 51,
      X1 = 302,
      Y0 = 132,
      Y1 = 31
    const x = (v) => X0 + ((v - X[0]) / (X[1] - X[0])) * (X1 - X0),
      y = (v) => Y0 - ((v - Y[0]) / (Y[1] - Y[0])) * (Y0 - Y1)
    let s =
      arr(X0, 139, X0, 16, ink) +
      arr(X0 - 6, Y0, 324, Y0, ink) +
      txt(61, 16, ylabel, sea, 13, 'start') +
      txt(326, 170, xlabel, sea, 13, 'end')
    const xs = new Set([X[0]]),
      ys = new Set([Y[0]])
    for (const [a, b] of points) {
      xs.add(a)
      ys.add(b)
      s += dash(x(a), Y0, x(a), y(b)) + dash(X0, y(b), x(a), y(b))
    }
    for (const a of xs) s += txt(x(a), 149, a, guide, 12)
    for (const b of ys) if (b !== Y[0] || b !== X[0]) s += txt(44, y(b) + 4, b, guide, 12, 'end')
    if (join) s += path(points.map(([a, b], i) => (i ? 'L' : 'M') + x(a) + ' ' + y(b)).join(' '), sea, 2.3)
    return pic(title, s + points.map(([a, b]) => dot(x(a), y(b), 3.7, fire)).join(''), 177)
  }
  switch (K) {
    case 'P01-1_1':
      return pic(
        '东为正方向，快递车先东行后西行',
        arr(20, 100, 323, 100, ink) +
          txt(317, 92, '东') +
          arr(37, 36, 285, 36) +
          arr(285, 66, 143, 66, sea) +
          [
            [37, '−12'],
            [108, 0],
            [143, 6],
            [285, 30],
          ]
            .map(([x, t]) => dash(x, 74, x, 100) + txt(x, 120, t))
            .join('') +
          txt(321, 120, 'm', guide),
        132
      )
    case 'P01-1_2':
      return pic(
        '快车头与慢车尾对齐的初始时刻',
        line(15, 61, 324, 61) +
          line(15, 126, 324, 126) +
          car(97, 126, '160 m', sand, 144) +
          car(223, 61, '120 m', pale, 108) +
          dash(169, 20, 169, 136) +
          veloc(228, 107, 307, '30 m/s') +
          veloc(62, 46, 134, '20 m/s', sea),
        144
      )
    case 'P01-1_3':
      return pic(
        '车头刚到达站台西端',
        car(79, 68, '120 m', sand, 122) +
          floor(68) +
          labelbox(140, 80, 173, 23, '站台', pale) +
          dash(140, 18, 140, 103) +
          veloc(153, 43, 217, 'v') +
          txt(140, 125, '西端') +
          txt(313, 125, '东端'),
        136
      )
    case 'P01-1_4':
      return pic(
        '步道向东，旅客相对步道往返',
        box(30, 81, 279, 20, pale, ink, 9) +
          veloc(63, 74, 128, '1 m/s', sea) +
          veloc(50, 33, 147, '去 2 m/s') +
          veloc(290, 33, 197, '返 2 m/s') +
          dim(30, 113, 309, '36 m') +
          txt(43, 131, '西') +
          txt(297, 131, '东'),
        143
      )
    case 'P01-2_1':
      return pic(
        '小球碰墙前后',
        box(264, 18, 16, 108, pale) +
          ball(225, 44) +
          ball(225, 96) +
          veloc(102, 44, 212, '+8 m/s') +
          veloc(212, 96, 102, '−6 m/s', sea) +
          txt(299, 77, '墙'),
        135
      )
    case 'P01-2_2':
    case 'P02-1_1':
    case 'P02-1_4': {
      const [u, a, b, c, e] = {
        'P01-2_2': [133, '0 s', '0.2 s', '0.4 s', ['0.12 m', '0.20 m']],
        'P02-1_1': [128, '0 s', '0.2 s', '0.4 s', ['10 cm', '18 cm']],
        'P02-1_4': [100, 'A', 'B', 'C', ['1 m · 1 s', '3 m · 1.5 s']],
      }[K]
      return pic(
        '直线运动三次取样',
        box(21, 49, 298, 24, '#fff8e8', guide) +
          [35, u, 305].map((x, i) => dot(x, 61, 4) + txt(x, 35, [a, b, c][i])).join('') +
          dim(35, 87, u, e[0]) +
          dim(u, 87, 305, e[1]),
        119
      )
    }
    case 'P02-1_0':
      return pic(
        '纸带上两个计数点和四个原始点',
        box(18, 47, 304, 34, '#fff8e8', guide) +
          rep(6, (i) => dot(36 + 53 * i, 64, i === 0 || i === 5 ? 5 : 2.6, i === 0 || i === 5 ? fire : sea)) +
          txt(36, 32, 'A') +
          txt(301, 32, 'B') +
          txt(170, 107, '50 Hz', guide),
        119
      )
    case 'P02-1_2':
      return twoGate('1.2 m', '0.010 s', '0.005 s')
    case 'P02-2_1':
      return pic(
        '反应和制动两个阶段的时间顺序',
        arr(25, 77, 319, 77, ink) +
          [38, 123, 287].map((x, i) => dot(x, 77, 4) + txt(x, 106, ['发现', '制动', '停车'][i])).join('') +
          txt(78, 48, '0.5 s') +
          txt(211, 48, '匀减速', fire) +
          txt(170, 20, '时间顺序示意', guide, 12),
        121
      )
    case 'P02-2_2':
      return figCar('22 m/s', '12 m/s', '32 m', '匀减速', '匀速')
    case 'P02-2_3':
      return figCar('20 m/s', '12 m/s', '25 m', '1 s 后制动', '立即制动')
    case 'P02-2_4':
      return pic(
        '甲从静止起跑，乙在前面同向匀速跑',
        floor(82) +
          ball(63, 74) +
          ball(211, 74) +
          veloc(210, 48, 286, '6 m/s', sea) +
          txt(63, 50, '甲 · 静止') +
          txt(253, 77, '乙') +
          dim(63, 100, 211, '8 m'),
        132
      )
    case 'P02-3_1':
      return pic(
        '下落最后一秒的已知高度',
        floor(137) +
          ball(144, 18) +
          dash(86, 76, 205, 76) +
          arr(144, 45, 144, 121) +
          ht(210, 76, 137, '25 m') +
          txt(68, 109, '最后 1 s')
      )
    case 'P02-3_2':
      return pic(
        '气球向上，沙袋刚释放',
        floor(137) +
          ball(129, 35, 21) +
          path('M115 51L124 70H134L143 51') +
          box(120, 70, 18, 11, sand) +
          arr(172, 57, 172, 13) +
          txt(201, 39, '5 m/s', fire) +
          ht(210, 81, 137, '30 m')
      )
    case 'P02-3_3':
      return pic(
        '甲乙从同一高度先后释放',
        floor(36, 18, 74) +
          floor(36, 210, 322) +
          line(74, 36, 74, 145) +
          line(210, 36, 210, 145) +
          ball(106, 36) +
          ball(173, 36) +
          txt(104, 19, '甲') +
          txt(173, 19, '乙') +
          arr(173, 56, 173, 90) +
          dash(74, 133, 210, 133) +
          ht(235, 36, 133, '45 m') +
          txt(142, 126, '相遇高度', sea, 12)
      )
    case 'P02-3_4':
      return pic(
        '同一窗沿的两次通过方向',
        floor(137) +
          box(203, 25, 84, 57, pale) +
          line(192, 82, 302, 82) +
          line(245, 25, 245, 82) +
          dash(60, 82, 192, 82) +
          arr(93, 106, 93, 55) +
          arr(153, 55, 153, 106, sea) +
          ht(228, 82, 137, '15 m') +
          txt(121, 29, '相隔 2 s')
      )
    case 'P03-1_0':
    case 'P03-2_1':
      return pic(
        '木箱静止在水平面上',
        floor(96) + labelbox(109, 48, 80, 48, '木箱') + (K === 'P03-2_1' ? veloc(189, 72, 275, '12 N') : ''),
        114
      )
    case 'P03-1_1':
      return pic(
        '同一轻弹簧在两种状态下的长度',
        box(44, 16, 11, 118, pale) +
          coil(55, 42, 150) +
          coil(55, 100, 180) +
          txt(130, 24, '原长 15 cm') +
          txt(144, 128, '拉长至 18 cm') +
          veloc(235, 100, 302, '6 N') +
          dash(205, 51, 205, 88),
        143
      )
    case 'P03-1_2':
      return pic(
        '不同砝码下的弹簧总长度',
        floor(15, 45, 288) +
          zig(96, 15, 75) +
          zig(230, 15, 100) +
          labelbox(75, 90, 42, 21, '1 N') +
          labelbox(209, 115, 42, 21, '3 N') +
          ht(118, 15, 90, '12 cm') +
          ht(250, 15, 115, '16 cm'),
        147
      )
    case 'P03-1_3':
      return pic(
        '从弹簧原长开始提升上端的初态',
        floor(137) +
          labelbox(120, 102, 70, 35, '2 kg') +
          zig(155, 42, 60) +
          line(134, 42, 176, 42) +
          arr(203, 42, 203, 10) +
          txt(241, 31, '8 cm', fire) +
          txt(240, 81, '400 N/m', sea)
      )
    case 'P03-1_4':
      return pic(
        '两轻弹簧竖直串联',
        floor(15, 90, 221) +
          zig(155, 15, 49) +
          zig(155, 64, 49) +
          dot(155, 64, 2.6) +
          labelbox(128, 113, 54, 25, '重物') +
          txt(218, 47, '100 N/m') +
          txt(218, 91, '200 N/m')
      )
    case 'P03-2_0':
      return belt('较慢', '较快')
    case 'P03-2_2':
    case 'P08-1_1': {
      const a = K === 'P03-2_2',
        x = a ? 251 : 214,
        y = a ? 35 : 14
      return pic(
        '用斜向上的力拉动木箱',
        floor(122) +
          labelbox(91, 80, 85, 42, a ? '重 50 N' : '木箱') +
          dash(176, 90, 293, 90) +
          arr(176, 90, x, y) +
          txt(x + 29, y + 6, a ? '20 N' : '50 N', fire) +
          txt(216, 81, a ? 'θ' : '60°') +
          (a ? '' : veloc(54, 64, 119, '2 m/s', sea)),
        141
      )
    }
    case 'P03-2_4':
      return pic(
        '两块竖直夹板对称夹书',
        box(116, 20, 17, 109, pale) +
          box(207, 20, 17, 109, pale) +
          labelbox(133, 33, 74, 84, '书 12 N') +
          arr(47, 76, 116, 76) +
          arr(293, 76, 224, 76),
        142
      )
    case 'P03-3_1':
      return pic(
        '两根轻绳对称悬挂灯具',
        floor(17, 31, 309) +
          path('M66 17L170 77L274 17') +
          dash(170, 17, 170, 77) +
          txt(192, 56, '60°', sea) +
          line(170, 77, 170, 96) +
          path('M149 96H191L202 120H138Z', ink, 1.8, sand) +
          txt(170, 141, '60 N')
      )
    case 'P03-3_2':
      return pic(
        '测力计沿互相垂直的两条细绳拉结点',
        path('M29 73H151', sea, 4) +
          dot(151, 73, 4) +
          arr(151, 73, 196, 13) +
          arr(151, 73, 231, 133) +
          path('M160 61L172 70L163 82', guide, 1.3) +
          txt(217, 23, '3 N') +
          txt(258, 118, '4 N') +
          txt(87, 96, '橡皮条', sea),
        151
      )
    case 'P03-3_3':
      return pic(
        '水平向右拉动悬球',
        floor(15, 54, 208) +
          dash(110, 15, 110, 129) +
          line(110, 15, 218, 96) +
          ball(218, 96, 11) +
          txt(126, 61, 'θ', sea) +
          veloc(229, 96, 307, 'F') +
          txt(218, 128, '重 12 N'),
        144
      )
    case 'P04-1_1':
      return pic(
        '小车受到两个相反的拉力',
        floor(105) +
          car(169, 105, '2 kg') +
          veloc(139, 82, 44, '9 N') +
          veloc(199, 82, 251, '3 N') +
          veloc(166, 43, 246, 'v', sea),
        126
      )
    case 'P04-1_2':
      return graph(
        '测得的两组力与加速度',
        'F / N',
        'a / (m/s²)',
        [0, 3.2],
        [0, 5.4],
        [
          [1, 1],
          [3, 5],
        ],
        false
      )
    case 'P04-1_4':
      return pic(
        '同一小车两次拉力方向不同',
        car(148, 69, '2 kg') +
          car(148, 141, '2 kg') +
          veloc(179, 48, 251, 'F') +
          veloc(117, 120, 45, 'F') +
          veloc(49, 48, 103, 'v', sea) +
          veloc(197, 120, 251, 'v', sea) +
          floor(69) +
          floor(141),
        158
      )
    case 'P04-2_1':
      return pic(
        '水平面上相靠的甲乙两箱',
        floor(105) +
          labelbox(129, 55, 71, 50, '甲 2 kg') +
          labelbox(200, 55, 74, 50, '乙 3 kg', pale) +
          veloc(42, 78, 129, '15 N'),
        125
      )
    case 'P04-2_2':
      return pic(
        '相连的甲乙两球，上拉甲球',
        ball(152, 64, 15) +
          ball(152, 128, 15, pale) +
          line(152, 79, 152, 113) +
          arr(152, 49, 152, 11) +
          txt(194, 33, '60 N', fire) +
          txt(208, 69, '甲 2 kg') +
          txt(208, 133, '乙 3 kg')
      )
    case 'P04-2_4':
      return pic(
        '电梯中叠放的两箱',
        path('M73 20V140H267V20') +
          labelbox(98, 118, 144, 22, '传感器 65 N', pale) +
          labelbox(117, 74, 106, 44, '大箱 2 kg') +
          labelbox(137, 37, 66, 37, '3 kg')
      )
    case 'P04-3_0':
      return belt('较快', '较慢')
    case 'P04-3_1':
      return belt('', '4 m/s', '', 1, 'v₀ = 0')
    case 'P04-3_2':
      return belt('2 m/s', '6 m/s', '9 m')
    case 'P04-3_4':
      return belt('8 m/s', '4 m/s', '带长待求')
    case 'P04-4_0':
      return plank('块', '板', '', 'F')
    case 'P04-4_1':
      return plank('1 kg', '3 kg', '', 'F')
    case 'P04-4_2':
      return plank('1 kg', '3 kg', '8 N', '')
    case 'P04-4_3':
      return plank('1 kg', '3 kg', '4 m/s', '', 1, '板初始静止')
    case 'P04-4_4':
      return plank('1 kg', '2 kg', '共同速度', '←F', 1)
    case 'P08-4_0':
      return belt('', '带速 v', '', 1, '静止')
    case 'P08-4_1':
      return plank('小块', '木板', '位移 6 m', '2 m', 1, '两者均向右运动')
    case 'P08-4_2':
      return belt('', '4 m/s', '', 1, '2 kg')
    case 'P08-4_3':
      return belt('6 m/s', '2 m/s', '', -1, '1 kg')
    case 'P08-4_4':
      return plank('1 kg', '2 kg', '6 m/s', '', 1, '板初始静止')
  }
  function river(depth, speed, layer = false) {
    const top = layer ? 94 : 130
    let g =
      box(20, 27, 298, 103, '#edf8f5', guide) +
      ht(56, 27, 130, depth) +
      txt(305, 20, '对岸', guide, 13) +
      txt(305, 147, '此岸', guide, 13)
    if (layer)
      g +=
        dash(20, 94, 317, 94) +
        veloc(214, 122, 251, '1 m/s', sea) +
        ht(305, 94, 130, '40 m', -1) +
        arr(137, 118, 137, 59)
    g += veloc(191, (top + 28) / 2, 274, speed, sea) + dot(137, 124, 5, fire) + txt(137, 148, '出发')
    return pic('河流速度和出发位置', g, 159)
  }
  function projectile(x, y, vx, vy, h, ext = '') {
    const launchY = h ? 90 : 125
    let g =
      floor(133) +
      ball(x, launchY) +
      (h ? box(18, launchY + 8, x - 18, 133 - launchY - 8, pale) + ht(x + 4, launchY + 8, 133, h) : '')
    g +=
      arr(x + 10, launchY, x + 83, launchY) +
      arr(x, launchY - 10, x, launchY - 78, sea) +
      txt(x + 95, launchY - 7, vx, fire) +
      txt(x - 13, launchY - 56, vy, sea, 13, 'end')
    return pic('抛出点与初速度分量', g + ext)
  }
  function loop(t, v = '') {
    return pic(
      '竖直圆周位置示意',
      dot(160, 79, 58, 'none', guide) +
        dot(160, 79, 3) +
        line(160, 79, 160, 137) +
        ball(160, 137) +
        txt(130, 104, t) +
        txt(219, 24, '最高点', guide, 12) +
        txt(220, 141, '最低点', guide, 12) +
        (v ? veloc(175, 126, 253, v) : ''),
      158
    )
  }
  function orbit(label = 'R', caption = 'h = R') {
    return pic(
      '行星表面与卫星轨道',
      dot(166, 83, 68, 'none', guide) +
        dot(166, 83, 34, pale, sea) +
        dot(166, 83, 3, ink) +
        line(166, 83, 234, 83) +
        dot(234, 83, 6, fire) +
        txt(181, 75, label) +
        txt(266, 105, caption, sea) +
        dash(201, 83, 221, 103) +
        txt(166, 106, '行星', sea, 12),
      165
    )
  }
  function arcTrack(r) {
    return pic(
      '小球沿光滑半圆内侧由最低点运动至最高点',
      path('M169 134A55 55 0 0 0 169 24', ink, 3) +
        dot(169, 79, 3) +
        dash(169, 79, 224, 79) +
        txt(200, 71, r, sea, 13) +
        ball(169, 126) +
        veloc(179, 122, 264, '初速度') +
        txt(124, 136, '最低点', guide) +
        txt(124, 30, '最高点', guide)
    )
  }
  switch (K) {
    case 'P05-1_0':
      return river('河宽', '水流')
    case 'P05-1_1':
      return river('80 m', '3 m/s')
    case 'P05-1_2':
      return river('120 m', '3 m/s', true)
    case 'P05-1_3':
      return river('24 m', '5 m/s')
    case 'P05-1_4':
      return pic(
        '无人机目标在正北，风向东',
        dash(133, 26, 133, 121) +
          dot(133, 121, 5) +
          dot(133, 26, 5, fire) +
          txt(133, 145, '出发') +
          txt(173, 29, '目标') +
          ht(99, 26, 121, '160 m', -1) +
          veloc(191, 91, 282, '向东 6 m/s', sea) +
          arr(293, 60, 293, 18, ink) +
          txt(309, 33, '北')
      )
    case 'P05-2_0':
      return pic(
        '甲乙在同一高度同时出发',
        floor(137) +
          dash(52, 42, 271, 42) +
          ball(77, 42) +
          ball(253, 42) +
          veloc(87, 42, 151, 'v₀') +
          txt(77, 70, '甲') +
          txt(253, 70, '乙 · 静止')
      )
    case 'P05-2_1':
      return pic(
        '补给箱由平台水平飞出',
        floor(137) +
          box(22, 48, 89, 89, pale) +
          box(83, 23, 28, 25, sand) +
          veloc(117, 35, 209, '6 m/s') +
          ht(139, 48, 137, '20 m')
      )
    case 'P05-2_4':
      return pic(
        '释放补给包时的无人机与地面小车',
        floor(115) +
          box(55, 43, 30, 20, sand) +
          line(34, 35, 106, 35, ink, 4) +
          veloc(114, 35, 177, 'v') +
          dash(70, 65, 70, 115) +
          car(207, 115, '小车') +
          veloc(239, 90, 311, '4 m/s', sea) +
          ht(28, 53, 115, '45 m') +
          dim(70, 130, 207, '12 m'),
        158
      )
    case 'P05-3_1':
      return projectile(125, 0, '6 m/s', '10 m/s')
    case 'P05-3_2':
      return projectile(119, 0, '4 m/s', '10 m/s', '15 m')
    case 'P05-3_3':
      return projectile(
        101,
        0,
        '12 m/s',
        '10 m/s',
        '',
        ball(283, 48) + ht(295, 48, 132, 'h') + txt(258, 49, '乙') + dim(101, 147, 283, '18 m')
      ).replace('340 154', '340 176')
    case 'P05-3_4':
      return projectile(121, 0, '6 m/s', '8 m/s', '高台')
    case 'P06-1_0':
      return pic(
        '绷紧的传动带与大小轮',
        dot(92, 76, 56, pale, sea) +
          dot(250, 76, 28, sand, fire) +
          dot(92, 76) +
          dot(250, 76) +
          line(102, 21, 255, 48) +
          line(102, 131, 255, 104) +
          txt(92, 100, '甲') +
          txt(250, 96, '乙')
      )
    case 'P06-1_2':
      return pic(
        '水平转盘俯视图',
        dot(170, 85, 72, pale, sea) +
          dot(170, 85, 4) +
          line(170, 85, 222, 85) +
          dot(222, 85, 8, sand, fire) +
          txt(196, 69, '0.4 m') +
          txt(149, 105, '轴') +
          txt(265, 92, '硬币', fire),
        171
      )
    case 'P06-1_3':
      return pic(
        '弯道横截面，外侧较高',
        path('M35 118H305V64Z', ink, 2, pale) +
          txt(53, 140, '内侧') +
          txt(285, 140, '外侧') +
          txt(124, 111, 'θ', sea) +
          '<g transform="translate(202 84.6) rotate(-11.31)">' +
          car(0, 0, '汽车', sand) +
          '</g>' +
          txt(147, 24, '转弯半径 80 m', guide)
      )
    case 'P06-1_4':
      return pic(
        '圆锥摆及水平轨道',
        line(141, 16, 246, 77) +
          dot(141, 16, 4) +
          dash(141, 16, 141, 77) +
          txt(160, 53, '60°') +
          txt(215, 40, '1 m', sea) +
          '<ellipse cx="141" cy="77" rx="105" ry="21" fill="none" stroke="' +
          guide +
          '" stroke-dasharray="4 3"/>' +
          ball(246, 77) +
          txt(141, 126, '水平面', guide),
        140
      )
    case 'P06-2_1':
      return loop('0.8 m', '4 m/s')
    case 'P06-2_2':
      return pic(
        '汽车经过凸形桥顶',
        path('M22 118 Q170 -6 318 118', ink, 3) +
          car(170, 56, '汽车', sand) +
          veloc(208, 38, 292, '15 m/s') +
          dash(170, 58, 170, 138) +
          txt(217, 104, 'R = 45 m', sea)
      )
    case 'P06-2_3':
      return pic(
        '下降轨道与竖直圆环相切',
        path('M24 20Q45 133 153 133H207', ink, 2.8) +
          dot(207, 79, 54, 'none', ink) +
          ball(26, 16) +
          dot(207, 79, 3) +
          dash(207, 79, 260, 79) +
          txt(232, 68, '2 m', sea) +
          txt(115, 124, '入口', guide)
      )
    case 'P06-2_4':
      return loop('绳长')
    case 'P07-1_1':
    case 'P07-1_3':
      return orbit()
    case 'P07-2_1':
      return pic(
        '同一行星的两条圆轨道',
        dot(157, 84, 71, 'none', guide) +
          dot(157, 84, 17.75, 'none', sea) +
          dot(157, 84, 8, pale, ink) +
          dot(157, 66.25, 3, sea) +
          dot(228, 84, 4, fire) +
          dash(157, 84, 228, 84) +
          txt(191, 77, '4r', fire) +
          txt(137, 65, 'r', sea),
        166
      )
    case 'P07-2_2':
    case 'P07-2_3': {
      const longer = K === 'P07-2_3',
        r = longer ? 29 : 39,
        c = longer ? 3 : 1.3,
        R = (1 + c) * r,
        f = Math.sqrt(R ** 2 - (c * r) ** 2),
        x = 168 - c * r
      return pic(
        '圆形和椭圆形卫星轨道，行星位于椭圆焦点',
        '<ellipse cx="168" cy="84" rx="' +
          R +
          '" ry="' +
          f +
          '" fill="none" stroke="' +
          sea +
          '" stroke-width="1.8"/>' +
          dot(x, 84, r, 'none', guide) +
          dot(x, 84, 8, pale, ink) +
          dot(x - r, 84, 4, fire) +
          txt(x - r - 14, 88, 'A') +
          dash(x, 84, 168 + R, 84) +
          txt((x + 168 + R) / 2, 74, longer ? '7r' : '远心距') +
          txt(x - r / 2, 109, 'r'),
        175
      )
    }
    case 'P07-2_4':
      return pic(
        '两颗卫星最初在地心的同一方向',
        dot(157, 86, 70, 'none', guide) +
          dot(157, 86, 53, 'none', guide) +
          dot(157, 86, 17, pale, ink) +
          line(157, 86, 227, 86, guide) +
          dot(210, 86, 4, sea) +
          dot(227, 86, 4, fire) +
          txt(190, 72, '4 h', sea) +
          txt(251, 89, '6 h', fire) +
          txt(157, 91, '地', ink, 12),
        171
      )
    case 'P08-1_0':
      return pic(
        '悬挂的重物水平移动',
        line(39, 23, 306, 23, guide, 6) +
          line(134, 23, 134, 81) +
          labelbox(103, 81, 62, 44, '重物') +
          veloc(171, 102, 271, '移动方向'),
        140
      )
    case 'P08-1_2':
      return pic(
        '汽车沿水平道路行驶',
        floor(104) +
          car(163, 104, '汽车', pale, 78) +
          veloc(124, 82, 42, '1000 N') +
          veloc(182, 45, 262, '20 m/s', sea),
        124
      )
    case 'P08-2_2':
      return graph(
        '合力随位置线性减小',
        'x / m',
        'F / N',
        [0, 3.2],
        [0, 8],
        [
          [0, 8],
          [3, 0],
        ]
      )
    case 'P08-2_4':
      return pic(
        '小球落入沙层的两段位移',
        box(45, 104, 253, 39, sand, guide) +
          ball(145, 17) +
          ball(145, 131) +
          arr(145, 37, 145, 95) +
          ht(179, 17, 104, '1.8 m') +
          ht(179, 104, 131, '0.2 m') +
          txt(76, 131, '沙层', fire)
      )
    case 'P08-3_1':
      return pic(
        '滑块沿曲面下滑',
        path('M71 31Q129 127 234 127H312', ink, 3) +
          ball(77, 24) +
          dash(78, 31, 241, 31) +
          ht(242, 31, 127, '1.8 m')
      )
    case 'P08-3_3':
      return pic(
        '小球在弹簧上方释放',
        floor(143) +
          zig(145, 78, 65) +
          ball(145, 20) +
          dash(144, 27, 206, 27) +
          dash(144, 78, 206, 78) +
          ht(206, 27, 78, '0.6 m') +
          txt(89, 110, '原长', sea),
        160
      )
    case 'P08-3_4':
      return pic(
        '从相同起点到达地面的两条轨道',
        path('M35 24Q46 127 300 127', sea, 2.4) +
          path('M35 24Q282 24 300 127', fire, 2.4) +
          ball(35, 24) +
          floor(128) +
          txt(152, 92, '先陡后缓', sea) +
          txt(234, 40, '先缓后陡', fire)
      )
  }
  const charge = (x, y, positive = true) =>
    dot(x, y, 10, positive ? sand : pale, positive ? fire : sea) +
    txt(x, y + 5, positive ? '+' : '−', positive ? fire : sea, 16)
  const meter = (x, y, s) => dot(x, y, 14, white, sea) + txt(x, y + 5, s, sea, 15)
  const rbox = (x, y, s, by = -15) => box(x - 26, y - 8, 52, 16, pale, sea, 0) + txt(x, y + by, s, ink, 13)
  const battery = (x, y, t) =>
    line(x - 17, y - 5, x + 17, y - 5, ink, 2.5) +
    line(x - 9, y + 5, x + 9, y + 5, ink, 2.5) +
    txt(x - 20, y - 11, '+', fire, 13) +
    txt(x, y + 24, t, sea, 12)
  const terminal = (x, y) => dot(x, y, 3, ink)
  const capacitor = (x, y) =>
    line(x - 19, y - 5, x + 19, y - 5, ink, 3) + line(x - 19, y + 5, x + 19, y + 5, ink, 3)
  const coilWire = (x, y) => path('M' + x + ' ' + y + rep(5, () => 'a8 8 0 0 1 16 0'), sea, 2.2)
  function pairs(a, b, d, axis = false) {
    const g = axis ? arr(25, 73, 315, 73, ink) + txt(319, 64, 'x') + txt(59, 89, 'O') : ''
    return pic(
      '两个电荷的位置与间距',
      g +
        charge(79, 73) +
        charge(257, 73, !b.startsWith('−')) +
        txt(79, 41, a) +
        txt(257, 41, b) +
        dim(79, 103, 257, d),
      134
    )
  }
  function capacitorSetup(label, d, after, ball = false, off = false) {
    const g =
      path('M47 70V27H235V44M47 80V124H235V106') +
      battery(47, 75, '') +
      txt(103, 80, label, sea, 13) +
      line(170, 44, 288, 44, sea, 5) +
      line(170, 106, 288, 106, sea, 5) +
      ht(304, 44, 106, d, -1) +
      txt(172, 147, after, guide, 13)
    return pic(
      '平行板电容器初始状态',
      g +
        (ball ? dot(215, 75, 5, fire) : '') +
        (off
          ? box(101, 17, 43, 18, white, 'none') +
            terminal(102, 27) +
            terminal(144, 27) +
            line(102, 27, 138, 10)
          : ''),
      161
    )
  }
  function deflector(length, space, from, to, sub) {
    const x = to ? 83 : 112,
      z = to ? 199 : 260
    return pic(
      '平行板与入射位置',
      line(x, 39, z, 39, sea, 4.5) +
        line(x, 109, z, 109, sea, 4.5) +
        dash(x, 74, to ? z + 8 : z, 74) +
        (to ? dash(z + 52, 74, 304, 74) : '') +
        ht(z + 18, 39, 109, space) +
        ball(28, 74, 5) +
        arr(37, 74, x - 6, 74) +
        txt((x + 20) / 2, 56, from, fire, 12) +
        dim(x, 124, z, length) +
        txt((x + z) / 2, 22, sub, sea, 12) +
        (to ? line(304, 16, 304, 121, ink, 4) + dim(z, 124, 304, to) + txt(321, 75, '屏') : '')
    )
  }
  function series(E, r, label, second = '', adjust = false) {
    return pic(
      '电源内阻与外接负载',
      path('M50 72V36H299V120H50V82') +
        battery(50, 77, '') +
        txt(85, 82, E, sea, 13) +
        rbox(166, 36, '内阻 ' + r) +
        rbox(second ? 125 : 172, 120, label) +
        (second ? rbox(237, 120, second) : '') +
        (adjust ? arr(156, 143, 179, 116, fire) : '')
    )
  }
  function voltmeter(isOuter, a, u) {
    const x = isOuter ? 145 : 58
    return pic(
      '电流表与电压表的测量范围',
      line(17, 58, 320, 58) +
        meter(97, 58, 'A') +
        rbox(220, 58, 'Rₓ') +
        path('M' + x + ' 58V111H280V58', sea) +
        meter(208, 111, 'V') +
        terminal(x, 58) +
        terminal(280, 58) +
        txt(97, 29, a, guide, 13) +
        txt(208, 145, u, guide, 13),
      159
    )
  }
  function cellExperiment(switchOpen) {
    const sw = switchOpen
      ? path('M40 75V34H139M183 34H303V128H40V85') +
        terminal(139, 34) +
        terminal(183, 34) +
        line(139, 34, 179, 15)
      : path('M40 75V34H303V128H40V85')
    return pic(
      '电压表跨接电源，电流表串联在变阻器支路',
      sw +
        battery(40, 80, '') +
        txt(70, 86, 'E, r', sea, 13) +
        line(110, 34, 110, 128) +
        terminal(110, 34) +
        terminal(110, 128) +
        meter(110, 80, 'V') +
        meter(232, 34, 'A') +
        rbox(232, 128, 'R') +
        arr(215, 148, 239, 122, fire),
      159
    )
  }
  function bfield(x, y, w, h, n, m, out = false) {
    return rep(m, (j) =>
      rep(n, (i) => {
        const a = x + (w * (i + 0.5)) / n,
          b = y + (h * (j + 0.5)) / m
        return out
          ? dot(a, b, 4.8, 'none', guide) + dot(a, b, 0.9, guide)
          : line(a - 3, b - 3, a + 3, b + 3, guide, 1.25) + line(a - 3, b + 3, a + 3, b - 3, guide, 1.25)
      })
    )
  }
  function divider(U, top, bottom, sense, mid = '检测电压') {
    const y = sense === 0 ? 26 : 124
    return pic(
      '分压电路与测量端',
      path('M43 70V26H226V124H43V80') +
        battery(43, 75, '') +
        txt(79, 81, U, sea) +
        box(216, 36, 20, 29, pale, sea, 0) +
        box(216, 85, 20, 29, sand, fire, 0) +
        txt(207, 55, top, ink, 13, 'end') +
        txt(207, 104, bottom, ink, 13, 'end') +
        (sense === null
          ? txt(164, 146, '选择检测位置', guide, 12)
          : line(226, 75, 295, 75) +
            terminal(226, 75) +
            dot(295, 75, 3, white, ink) +
            line(226, y, 295, y) +
            dot(295, y, 3, white, ink) +
            txt(282, (y + 75) / 2 + 5, mid, sea, 12))
    )
  }
  switch (K) {
    case 'P09-1_0':
    case 'P09-1_3': {
      const shell = K === 'P09-1_3'
      return pic(
        '带电棒靠近导体的初始情形',
        labelbox(21, 49, 105, 28, shell ? '+  +  +  +' : '−  −  −  −') +
          ball(177, 63, 37, pale) +
          (shell
            ? dot(177, 63, 29, white, ink) +
              path('M215 63H278V106M259 106H297M266 112H290M272 118H284') +
              txt(174, 134, '接地时', sea)
            : box(170, 100, 14, 29, white) + floor(129, 134, 221) + txt(259, 64, '金属球', sea))
      )
    }
    case 'P09-1_2':
      return pic(
        '三只小球接触前的带电量',
        charge(64, 64) +
          charge(170, 64, false) +
          ball(276, 64, 10, white) +
          ['甲  +8 nC', '乙  −2 nC', '丙  0 nC'].map((t, i) => txt(64 + i * 106, 100, t)).join('') +
          txt(170, 26, '先甲乙接触，再乙丙接触', guide, 13),
        119
      )
    case 'P09-1_4':
      return pairs('+6 nC', '−2 nC', '连接前')
    case 'P09-2_1':
      return pairs('+2 μC', '−3 μC', '0.30 m')
    case 'P09-2_2':
      return pairs('+6 nC', '−2 nC', '接触前')
    case 'P09-2_3':
      return pic(
        '平衡时两正电荷等高',
        floor(15, 80, 245) +
          line(158, 15, 230, 111) +
          dash(158, 15, 158, 111) +
          txt(176, 67, '37°', sea) +
          charge(65, 111) +
          charge(230, 111) +
          txt(63, 87, '固定') +
          txt(276, 116, '+1 μC') +
          dim(65, 137, 230, '0.30 m'),
        168
      )
    case 'P09-2_4':
      return pic(
        '上下两球在同一竖直线上',
        dash(153, 25, 153, 133) +
          charge(153, 33, false) +
          ball(153, 121, 10) +
          txt(216, 38, '−1.0 μC') +
          txt(197, 126, '9.0 g') +
          ht(118, 33, 121, 'r', -1)
      )
    case 'P09-3_0':
    case 'P10-1_0':
      return pic(
        '负电荷所在位置和电场线切向',
        arr(41, 68, 297, 68, sea) + charge(145, 68, false) + txt(253, 52, 'E', sea),
        112
      )
    case 'P09-3_1':
    case 'P01-2_4': {
      const field = K.startsWith('P09')
      return pic(
        '向东和向北的两个已知矢量',
        arr(124, 124, 124, 20, sea) +
          arr(124, 124, 202, 124) +
          dot(124, 124, 3, ink) +
          txt(106, 77, field ? '400 N/C' : '8 m/s', sea, 14, 'end') +
          txt(210, 128, field ? '300 N/C' : '6 m/s', fire, 14, 'start') +
          txt(142, 28, '北') +
          txt(307, 128, '东') +
          txt(110, 141, field ? 'P' : '')
      )
    }
    case 'P09-3_2':
      return pairs('+Q', '+4Q', '30 cm')
    case 'P09-3_3':
      return pairs('+Q', '−4Q', '0.30 m', true)
    case 'P09-3_4':
      return pic(
        '正方形三个顶点各有一枚正点电荷',
        box(119, 25, 102, 102, white, guide, 0) +
          charge(119, 25) +
          charge(119, 127) +
          charge(221, 127) +
          dot(170, 76) +
          txt(187, 79, 'O')
      )
    case 'P10-1_2':
      return pic(
        'A、B、C 位置及电势',
        path('M103 25V121H175Z', guide, 1.6) +
          path('M103 108H116V121') +
          [
            [103, 25],
            [103, 121],
            [175, 121],
          ]
            .map(([x, y]) => dot(x, y, 4))
            .join('') +
          txt(103, 16, 'C  −6 V') +
          txt(78, 79, '4 cm') +
          txt(139, 140, '3 cm') +
          txt(65, 125, 'A  10 V') +
          txt(207, 125, 'B  1 V')
      )
    case 'P10-1_3':
      return graph(
        '沿 x 轴的电势变化',
        'x / cm',
        'φ / V',
        [0, 6.25],
        [0, 13],
        [
          [0, 4],
          [2, 1],
          [6, 13],
        ]
      )
    case 'P10-2_0':
      return capacitorSetup('恒压源', 'd', '初态 · 随后板距变为 2d')
    case 'P10-2_1':
      return capacitorSetup('断开', 'd', '断开后 · 插入介质前', false, true)
    case 'P10-2_2':
      return capacitorSetup('恒压源', 'd', '初态 · 油滴静止', true)
    case 'P10-2_3':
      return capacitorSetup('12 V', '3 mm', '初态 · 增距前')
    case 'P10-2_4':
      return pic(
        '电容式位移传感器的极板错位示意',
        box(34, 35, 172, 16, sand) +
          box(115, 92, 172, 16, pale) +
          dash(115, 51, 115, 92) +
          dash(206, 51, 206, 92) +
          txt(161, 78, '正对部分', sea, 13) +
          arr(292, 100, 328, 100) +
          txt(170, 133, '接 5 V 恒压源', guide),
        145
      )
    case 'P10-3_1':
      return pic(
        '平行极板及水平入射方向',
        line(109, 24, 302, 24, sea, 5) +
          line(109, 108, 302, 108, sea, 5) +
          veloc(22, 72, 96, '2000 m/s') +
          dim(109, 122, 302, '8 cm')
      )
    case 'P10-3_2':
      return deflector('8 cm', '2 cm', '正粒子', null, '经 200 V 加速后入射')
    case 'P10-3_3':
      return deflector('10 cm', '4 cm', '正离子', '15 cm', '上板电势低 20 V')
    case 'P10-3_4':
      return deflector('L', 'd', '电子', '无场区', '偏转区')
    case 'P11-1_0':
      return pic(
        '正负离子通过同一截面',
        box(22, 21, 296, 100, pale, guide) +
          dash(170, 14, 170, 132) +
          charge(89, 45) +
          arr(107, 45, 245, 45) +
          charge(253, 97, false) +
          arr(235, 97, 94, 97, sea) +
          txt(60, 50, '+2 C') +
          txt(287, 102, '−3 C') +
          txt(170, 145, '截面', guide, 12)
      )
    case 'P11-1_1':
      return pic(
        '两根圆导线的长度与直径',
        box(50, 23, 75, 14, sand) +
          box(50, 78, 225, 28, pale) +
          txt(32, 35, '甲') +
          txt(32, 96, '乙') +
          dim(50, 48, 125, 'L') +
          dim(50, 117, 275, '3L') +
          ht(148, 23, 37, 'd') +
          ht(290, 78, 106, '2d'),
        146
      )
    case 'P11-1_2':
      return pic(
        '同种金属的粗细两段串联',
        box(24, 48, 152, 40, pale) +
          box(176, 58, 135, 20, sand) +
          ht(55, 48, 88, '2d') +
          ht(220, 58, 78, 'd') +
          txt(97, 119, '粗段') +
          txt(244, 119, '细段'),
        132
      )
    case 'P11-1_3':
      return graph(
        '接入长度与实测总电阻',
        'L / m',
        'R总 / Ω',
        [0, 1.6],
        [0, 6.6],
        [
          [0.5, 2.2],
          [1.5, 6.2],
        ],
        false
      )
    case 'P11-2_0':
    case 'P12-2_0': {
      const sw = K === 'P12-2_0'
      return pic(
        '两只电阻并联',
        path('M49 75V36H285V123H49V85M111 36V123') +
          battery(49, 80, '') +
          (sw ? txt(76, 86, 'E, r', sea, 12) : '') +
          box(101, 58, 20, 45, pale, sea) +
          box(275, 58, 20, 45, pale, sea) +
          txt(150, 85, sw ? 'R₁' : '6 Ω') +
          txt(246, 85, sw ? 'R₂' : '3 Ω') +
          (sw
            ? box(175, 26, 45, 19, white, white) +
              line(175, 36, 214, 17) +
              terminal(175, 36) +
              terminal(221, 36)
            : '') +
          terminal(111, 36) +
          terminal(111, 123),
        143
      )
    }
    case 'P11-2_2':
      return pic(
        '表头与分压电阻串联',
        line(40, 69, 300, 69) +
          meter(115, 69, 'G') +
          rbox(230, 69, 'R') +
          terminal(40, 69) +
          terminal(300, 69) +
          txt(115, 41, '100 Ω') +
          dim(40, 102, 300, '3 V'),
        134
      )
    case 'P11-2_3':
      return pic(
        '改装后的电流表串联负载',
        path('M31 68V39H304V128H31V78M91 39V87H215V39') +
          battery(31, 73, '') +
          meter(153, 39, 'G') +
          txt(153, 17, '90 Ω') +
          rbox(153, 87, '分流电阻', 27) +
          rbox(271, 128, '111 Ω') +
          txt(66, 80, '1.2 V', sea) +
          terminal(91, 39) +
          terminal(215, 39)
      )
    case 'P11-2_4':
      return pic(
        '原电压表与电阻串联测试',
        path('M49 63V36H287V114H49V73') +
          battery(49, 68, '') +
          txt(82, 73, '9 V', sea) +
          rbox(171, 36, '6 kΩ') +
          meter(171, 114, 'V') +
          txt(171, 89, '满偏 3 V', sea),
        141
      )
    case 'P11-3_0':
      return pic(
        '欧姆挡指针靠近无穷大端',
        box(49, 13, 242, 121, pale, guide, 8) +
          path('M81 85Q170 -9 259 85', ink, 2) +
          arr(170, 115, 92, 83) +
          dot(170, 115, 4, ink) +
          txt(73, 103, '∞') +
          txt(266, 103, '0') +
          txt(170, 78, 'Ω ×100', sea),
        148
      )
    case 'P11-3_1':
      return voltmeter(false, '0.20 A', '2.4 V')
    case 'P11-3_2':
      return voltmeter(true, '4.0 mA', '3.0 V')
    case 'P12-2_1':
      return series('6 V', '1 Ω', '2 Ω', '3 Ω')
    case 'P12-2_2':
      return series('12 V', '2 Ω', '4 至 10 Ω', '', true)
    case 'P12-2_3':
      return series('10 V', '2 Ω', 'R', '', true)
    case 'P12-2_4':
      return series('E', 'r', '2 Ω 或 8 Ω')
    case 'P12-3_0':
      return cellExperiment(true)
    case 'P12-3_1':
      return graph(
        '拟合线上的两个工作点',
        'I / A',
        'U / V',
        [0, 0.44],
        [1.2, 1.5],
        [
          [0.1, 1.44],
          [0.4, 1.26],
        ]
      )
    case 'P12-3_3':
      return cellExperiment(false)
    case 'P13-1_0':
      return pic(
        '电流垂直纸面向外，P 在导线右侧',
        dot(109, 72, 13, white, ink) +
          dot(109, 72, 4, fire) +
          dot(239, 72) +
          txt(109, 44, 'I') +
          txt(239, 52, 'P') +
          dash(125, 72, 233, 72),
        125
      )
    case 'P13-1_1':
    case 'P18-1_1':
      return pic(
        '磁场与' + (K === 'P13-1_1' ? '线圈平面' : '导线') + '间夹角',
        rep(3, (j) => arr(23, 37 + 41 * j, 298, 37 + 41 * j, sea)) +
          line(75, 132, 272, 18, ink, 3) +
          (K === 'P18-1_1' ? arr(123, 104.2, 221, 47.5) : '') +
          txt(230, 72, '30°') +
          txt(311, 43, 'B', sea) +
          txt(83, 23, K === 'P13-1_1' ? '侧视图' : '直导线', guide, 12)
      )
    case 'P13-1_2':
      return pic(
        '俯视，线圈向右靠近磁场边界',
        box(143, 14, 174, 117, pale, guide) +
          bfield(143, 14, 174, 117, 7, 4) +
          box(31, 47, 63, 50, 'none', ink, 0) +
          arr(94, 72, 135, 72),
        143
      )
    case 'P13-1_4':
      return pic(
        '俯视，两侧磁场方向相反',
        box(42, 36, 256, 91, 'none', ink, 0) +
          bfield(42, 36, 64, 91, 2, 3, true) +
          bfield(106, 36, 192, 91, 6, 3) +
          dash(106, 36, 106, 127) +
          txt(74, 23, '0.60 T') +
          txt(197, 23, '0.20 T'),
        142
      )
    case 'P22-1_1':
      return graph(
        '温度与输出电压标定线',
        '温度 / ℃',
        'U / V',
        [0, 52],
        [0, 1.6],
        [
          [0, 0.5],
          [50, 1.5],
        ]
      )
    case 'P22-1_3':
      return twoGate('1.5 m', '20 ms', '10 ms')
    case 'P22-2_0':
      return divider('U', '热敏', '定值', 1, '定值端')
    case 'P22-2_1':
      return divider('6 V', '3 kΩ', '光敏', 1, '4 V')
    case 'P22-2_2':
      return divider('9 V', '热敏', '定值', 1, '3 V 启动')
    case 'P22-2_3':
      return divider('6 V', '6 kΩ', '光敏', null)
    case 'P22-2_4':
      return divider('12 V', '定值', '压敏', null)
  }
  function collision(a, b, v, kind) {
    let g = line(18, 123, kind === 2 ? 209 : 322, 123, ink, 2.6)
    if (kind === 2) g += path('M209 123Q280 123 314 33', ink, 2.6)
    g += car(62, 123, a, sand) + car(189, 123, b, pale) + veloc(50, 65, 119, v)
    if (kind === 1) g += veloc(202, 65, 133, 'v₂', sea)
    else g += txt(189, 60, '静止', sea)
    return pic('碰撞前的运动状态', g, 140)
  }
  const osc = (x, t, more = '') =>
    pic(
      '水平弹簧振子',
      box(31, 22, 10, 91, pale) + floor(114) + coil(41, 93, x - 68) + labelbox(x - 27, 72, 54, 42, t) + more,
      144
    )
  function wave(y0, period, shift = 0, c = sea, d = 'none') {
    return path(
      rep(
        151,
        (i) =>
          (i ? 'L' : 'M') +
          (20 + 2 * i) +
          ' ' +
          (y0 - 33 * Math.sin((2 * Math.PI * (20 + 2 * i - shift)) / period))
      ),
      c,
      2.1,
      'none',
      d
    )
  }
  function shifted(w, d) {
    const x = 60,
      y = x + (d * 140) / w
    return pic(
      '两次观测到的波形，虚线为前一帧',
      arr(15, 92, 326, 92, ink) +
        wave(92, 140, 25, guide, '5 4') +
        wave(92, 140, 25 + y - x) +
        dash(x, 57, x, 35) +
        dash(y, 57, y, 35) +
        dim(x, 27, y, d + ' m') +
        txt(240, 31, 'λ = ' + w + ' m', sea) +
        txt(172, 149, '虚线为前一帧，实线为后一帧', guide, 12),
      159
    )
  }
  function slit(label, length, wavelength) {
    return pic(
      '双缝装置侧视示意',
      line(105, 17, 105, 49, ink, 4) +
        line(105, 58, 105, 77, ink, 4) +
        line(105, 86, 105, 119, ink, 4) +
        line(289, 17, 289, 119, ink, 5) +
        ht(132, 54, 81, label) +
        arr(18, 67, 83, 67) +
        txt(51, 50, '入射光', fire, 12) +
        txt(194, 31, wavelength, sea, 12) +
        txt(311, 76, '屏') +
        dim(105, 130, 289, length),
      162
    )
  }
  switch (K) {
    case 'P14-1_1':
      return pic(
        '取向右为正，碰墙前后速度',
        box(263, 16, 17, 112, pale) +
          ball(227, 40) +
          ball(227, 100) +
          veloc(89, 40, 212, '10 m/s') +
          veloc(212, 100, 89, '6 m/s', sea),
        144
      )
    case 'P14-1_2':
      return graph(
        '合力随时间变化',
        't / s',
        'F / N',
        [0, 3.2],
        [0, 8],
        [
          [0, 0],
          [2, 8],
          [3, 0],
        ]
      )
    case 'P14-1_3':
      return pic(
        '接触前后的两个最大高度',
        floor(136) +
          ball(128, 22) +
          ball(212, 85) +
          arr(128, 42, 128, 117) +
          arr(212, 123, 212, 98, sea) +
          ht(82, 22, 136, '1.8 m', -1) +
          ht(249, 85, 136, '0.8 m')
      )
    case 'P14-1_4':
      return pic(
        '水平水流撞击竖直挡板',
        box(257, 9, 18, 127, pale) +
          path('M65 64H214Q247 64 247 26M65 84H214Q247 84 247 122', sea, 3) +
          veloc(80, 52, 182, '8 m/s') +
          txt(134, 113, '每秒 5 kg', guide),
        146
      )
    case 'P14-2_0':
      return collision('甲', '乙', 'v₁', 1)
    case 'P14-2_1':
      return collision('2 kg', '1 kg', '6 m/s')
    case 'P14-2_2':
      return pic(
        '落点水平距离都从抛出点正下方量起',
        box(20, 36, 79, 77, pale) +
          floor(113) +
          ball(98, 28) +
          arr(111, 28, 184, 28) +
          dash(99, 36, 99, 132) +
          dot(155, 113, 4, sea) +
          dot(267, 113, 4, fire) +
          txt(153, 95, '碰后甲', sea) +
          txt(266, 95, '甲单独', fire) +
          dim(99, 55, 155, '20 cm') +
          dim(99, 128, 267, '60 cm'),
        157
      )
    case 'P14-2_3':
      return collision('甲 1 kg', '乙 2 kg', '6 m/s', 2)
    case 'P14-2_4':
      return pic(
        '沙袋在车上方自由落下',
        floor(128) +
          car(157, 128, '4 kg', pale, 103) +
          labelbox(131, 13, 52, 27, '1 kg') +
          arr(157, 46, 157, 80) +
          veloc(222, 104, 291, '5 m/s', sea)
      )
    case 'P14-3_0':
      return pic(
        '解除束缚前两车夹着压缩弹簧',
        floor(103) +
          car(89, 103, '甲', sand, 66) +
          car(245, 103, '乙', pale, 82) +
          coil(122, 81, 82) +
          txt(163, 51, '压缩弹簧', sea),
        123
      )
    case 'P14-3_2':
      return pic(
        '人在船上从左端走向右端',
        path('M43 76H297L271 104H69Z', ink, 2, pale) +
          labelbox(43, 38, 50, 38, '50 kg') +
          veloc(99, 54, 225, '相对船向右') +
          txt(170, 95, '150 kg') +
          dim(43, 117, 297, '4 m'),
        149
      )
    case 'P14-3_3':
      return pic(
        '抛包方向相对车向后',
        floor(129) +
          car(172, 129, '车与人共 80 kg', pale, 152) +
          labelbox(126, 38, 57, 29, '20 kg') +
          veloc(126, 53, 46, '相对车 5 m/s') +
          veloc(213, 63, 289, '原速 3 m/s', sea)
      )
    case 'P14-3_4':
      return pic(
        '两名滑冰者借轻绳接近',
        labelbox(40, 39, 60, 48, '40 kg') +
          labelbox(240, 39, 60, 48, '60 kg', pale) +
          line(100, 63, 240, 63) +
          txt(170, 51, '轻绳', sea) +
          floor(88) +
          dim(70, 108, 270, '10 m'),
        139
      )
    case 'P15-1_0':
      return osc(
        137,
        '振子',
        dash(230, 31, 230, 114) + txt(230, 24, '平衡位置', sea) + veloc(138, 60, 201, 'v')
      )
    case 'P15-1_2':
      return osc(
        236,
        '0.2 kg',
        dash(176, 60, 176, 114) + dim(176, 33, 236, '6 cm') + txt(177, 137, 'O') + txt(98, 68, '100 N/m', sea)
      )
    case 'P15-1_3':
      return osc(
        194,
        'm',
        labelbox(167, 8, 54, 24, 'm', pale) + arr(194, 36, 194, 66) + txt(194, 138, '平衡位置', sea)
      )
    case 'P15-2_0':
      return pic(
        '单摆在最低点通过光电门',
        line(131, 15, 211, 15, ink, 3) +
          line(171, 15, 171, 117) +
          path('M121 104Q171 130 221 104', guide, 1.3, 'none', '4 4') +
          ball(171, 117) +
          veloc(187, 117, 243, 'v') +
          txt(104, 132, '光电门', guide, 13)
      )
    case 'P15-2_1':
      return pic(
        '两次不同的单摆摆长',
        line(40, 20, 298, 20, ink, 3) +
          line(87, 20, 87, 68) +
          line(215, 20, 215, 128) +
          ball(87, 68) +
          ball(215, 128) +
          ht(107, 20, 68, '36 cm') +
          ht(235, 20, 128, '81 cm')
      )
    case 'P15-2_3':
      return pic(
        '线长只测到球顶',
        line(93, 17, 248, 17, ink, 3) +
          line(164, 17, 164, 92) +
          ball(164, 112, 20) +
          dot(164, 112, 2, ink) +
          ht(120, 17, 92, 'l', -1) +
          dash(120, 92, 216, 92) +
          dash(164, 112, 216, 112) +
          ht(216, 92, 112, 'r')
      )
    case 'P16-1_0':
      return pic(
        '简谐横波的波形和传播方向',
        arr(14, 82, 328, 82, ink) +
          wave(82, 168, 145) +
          dot(145, 82, 4, fire) +
          txt(134, 74, 'P', fire) +
          veloc(217, 36, 297, '传播方向', sea) +
          txt(327, 101, 'x'),
        134
      )
    case 'P16-1_1':
      return pic(
        '相邻波峰间距',
        line(14, 93, 326, 93, guide) +
          wave(93, 153, 32) +
          dim(70.25, 29, 223.25, '3.6 m') +
          dash(70.25, 31, 70.25, 59) +
          dash(223.25, 31, 223.25, 59),
        141
      )
    case 'P16-1_3':
    case 'P16-1_4': {
      const up = K.endsWith('3')
      return pic(
        '波从左侧起振点传向右侧观察点',
        line(40, 74, 306, 74) +
          dot(64, 74, 4) +
          dot(272, 74, 4) +
          txt(46, 65, up ? 'O' : 'A') +
          txt(289, 65, up ? 'P' : 'B') +
          dim(64, 117, 272, '6 m') +
          arr(64, 74, 64, up ? 26 : 106) +
          veloc(129, 47, 211, '传播方向', sea),
        147
      )
    }
    case 'P16-2_0':
      return shifted(6, 2)
    case 'P16-2_1':
      return shifted(5, 2)
    case 'P16-2_2':
      return shifted(4, 1)
    case 'P16-3_1':
      return pic(
        '水波从深水区进入浅水区后遇到狭缝',
        box(14, 22, 119, 107, '#cde8e5', guide) +
          box(133, 22, 193, 107, pale, guide) +
          txt(72, 48, '深水区') +
          txt(192, 48, '浅水区') +
          veloc(32, 92, 107, '2 m/s') +
          veloc(152, 92, 228, '1 m/s') +
          line(256, 23, 256, 61, ink, 4) +
          line(256, 89, 256, 128, ink, 4) +
          txt(292, 81, '0.25 m')
      )
    case 'P16-3_2':
    case 'P16-3_4': {
      const water = K.endsWith('2'),
        x = water ? 145 : 254
      return pic(
        '两个同相波源与观察点 P',
        dot(57, 29, 6) +
          dot(57, 123, 6) +
          dot(x, 29, 4, fire) +
          dash(57, 29, x, 29) +
          dash(57, 123, x, 29) +
          txt(34, 35, 'S₁') +
          txt(34, 129, 'S₂') +
          txt(x + 18, 34, 'P') +
          (water
            ? txt(100, 21, '1.3 m') + txt(151, 87, '1.9 m') + txt(246, 84, 'λ = 0.4 m', sea)
            : txt(207, 124, '路程差 0.85 m'))
      )
    }
    case 'P16-3_3':
      return pic(
        '两个点波源的连线',
        dash(47, 59, 290, 59) +
          dot(47, 59, 6) +
          dot(290, 59, 6) +
          txt(47, 37, 'S₁') +
          txt(290, 37, 'S₂') +
          dim(47, 81, 290, '3.0 m'),
        114
      )
    case 'P17-1_0':
    case 'P17-1_1':
      return pic(
        '光线从空气入射玻璃，角度相对法线',
        box(16, 75, 307, 70, pale, guide) +
          dash(170, 8, 170, 146) +
          arr(102, 15, 170, 75) +
          txt(283, 46, '空气') +
          txt(283, 115, '玻璃') +
          txt(153, 49, 'i', fire) +
          (K.endsWith('1')
            ? arr(170, 75, 207, 140, sea) + txt(181, 124, 'r', sea) + dot(121, 32, 3) + dot(151, 58, 3)
            : '')
      )
    case 'P17-1_3':
      return pic(
        '水下光源和水面位置',
        box(14, 49, 312, 98, pale, guide) +
          txt(277, 32, '空气') +
          txt(279, 117, '水') +
          dot(170, 127, 6, fire) +
          txt(196, 133, 'S') +
          dash(170, 49, 170, 126) +
          ht(114, 49, 127, '1.2 m', -1) +
          line(92, 49, 248, 49, sea, 4) +
          txt(170, 34, '圆片', sea, 13),
        159
      )
    case 'P17-1_4':
      return pic(
        '玻璃内的入射光线与法线',
        box(15, 72, 310, 72, pale, guide) +
          dash(168, 11, 168, 143) +
          arr(82, 136, 168, 72) +
          txt(147, 108, 'i', fire) +
          txt(172, 36, '空气或液体') +
          txt(264, 119, '玻璃 1.50')
      )
    case 'P17-2_0':
      return pic(
        '自然光依次通过两片偏振片',
        arr(29, 78, 105, 78) +
          txt(66, 63, '自然光') +
          rep(
            2,
            (j) =>
              box(118 + 106 * j, 19, 31, 116, pale, sea) +
              txt(133 + 106 * j, 150, j ? '第二片' : '第一片', guide, 13)
          ) +
          arr(159, 78, 211, 78, sea),
        167
      )
    case 'P17-2_1':
      return pic(
        '第 2 条到第 8 条亮纹的位置',
        box(17, 34, 306, 66, ink) +
          rep(9, (j) => box(31 + 33 * j, 39, 8, 56, '#ffdf9c', 'none')) +
          txt(68, 24, '第 2 条', sea) +
          txt(266, 24, '第 8 条', sea) +
          txt(68, 123, '1.20 mm') +
          txt(266, 123, '10.80 mm'),
        138
      )
    case 'P17-2_2':
      return slit('0.30 mm', '1.5 m', '')
    case 'P17-2_3':
      return slit('0.30 mm', '1.2 m', '600 nm 与 450 nm')
    case 'P17-2_4':
      return slit('d', 'L', '空气或液体')
  }
  function strip(title, w = '', electron = false, half = false) {
    const X = 99,
      U = half ? 316 : 245
    return pic(
      '有界磁场与粒子的入射方向',
      box(X, 23, U - X, 97, '#f5faf8', 'none', 0) +
        bfield(X, 23, U - X, 97, half ? 7 : 5, 3) +
        arr(X, 129, X, 11, ink) +
        arr(29, 104, 320, 104, ink) +
        (half ? '' : line(U, 23, U, 120, guide, 1.2)) +
        charge(48, 104, !electron) +
        arr(63, 104, 99, 104) +
        txt(111, 125, 'O') +
        txt(311, 124, 'x') +
        txt(84, 20, 'y') +
        txt(177, 16, title, sea, 12) +
        (w ? dim(X, 137, U, w) : ''),
      w ? 166 : 139
    )
  }
  function selectV(e, b) {
    return pic(
      '相互垂直的电场、磁场与粒子束示意',
      line(98, 31, 308, 31, ink, 4) +
        line(98, 119, 308, 119, ink, 4) +
        bfield(99, 32, 210, 86, 6, 4) +
        veloc(18, 75, 94, 'v') +
        arr(204, 44, 204, 104, sea) +
        txt(199, 19, e, sea, 13) +
        txt(201, 143, b, guide, 13)
    )
  }
  function rods(left, right, distance, B = '') {
    return pic(
      '俯视图，两棒横跨导轨',
      line(19, 40, 316, 40) +
        line(19, 118, 316, 118) +
        box(77, 28, 9, 101, pale, sea) +
        box(224, 28, 9, 101, sand, fire) +
        (left === '静止' ? txt(64, 20, left, sea) : veloc(57, 29, 117, left, sea)) +
        veloc(210, 29, 277, right) +
        (B ? txt(157, 84, B, guide) : '') +
        (distance ? ht(303, 40, 118, distance, -1) : ''),
      143
    )
  }
  function singleRod(v, label, r, off = false) {
    const link = off
      ? path('M69 58L42 91') + terminal(69, 58) + terminal(69, 94)
      : line(69, 58, 69, 94) + box(60, 53, 18, 48, pale) + txt(33, 82, r)
    return pic(
      '导体棒跨在水平导轨上，俯视',
      path('M312 27H69V58M69 94V129H312') +
        link +
        box(223, 15, 10, 126, sand, fire) +
        veloc(233, 79, 308, v) +
        txt(153, 80, label, sea, 13)
    )
  }
  function LC(L, C) {
    return pic(
      'LC 振荡电路',
      path('M75 69V43H131M211 43H274V118H75V79') +
        coilWire(131, 43) +
        capacitor(75, 74) +
        txt(171, 23, L, sea) +
        txt(119, 80, C, sea),
      132
    )
  }
  function transformer(input, ratio, load) {
    return pic(
      '变压器原副线圈与负载',
      box(115, 38, 112, 79, pale, ink, 8) +
        box(133, 55, 76, 45, white, ink, 5) +
        rep(5, (i) => box(109, 47 + 13 * i, 30, 6, sea, ink) + box(203, 47 + 13 * i, 30, 6, sand, ink)) +
        path('M109 50H50V102H109M233 50H297V102H233') +
        meter(50, 76, '∿') +
        (load === '4 V' ? meter(297, 76, 'V') : box(289, 61, 16, 30, pale)) +
        txt(50, 34, input) +
        txt(297, 34, load) +
        txt(170, 143, ratio, sea, 13)
    )
  }
  function radar(t) {
    return pic(
      '雷达发射与反射回波',
      labelbox(20, 49, 56, 52, '雷达') +
        labelbox(260, 49, 60, 52, '目标', pale) +
        arr(77, 61, 260, 61) +
        arr(260, 94, 77, 94, sea) +
        txt(169, 43, '发射', fire) +
        txt(169, 119, '回波', sea) +
        txt(169, 146, t, guide, 13),
      159
    )
  }
  switch (K) {
    case 'P18-1_0':
      return pic(
        '匀强磁场向里，电流向右',
        bfield(38, 13, 266, 118, 7, 4) +
          line(25, 72, 315, 72, ink, 4) +
          arr(121, 72, 205, 72) +
          txt(188, 59, 'I', fire),
        143
      )
    case 'P18-1_2':
      return pic(
        '半圆弧通电导线，磁场垂直弧面',
        path('M73 123A97 97 0 0 1 267 123', sea, 4) +
          dot(170, 123) +
          dash(170, 123, 170, 26) +
          txt(207, 81, '10 cm') +
          txt(60, 81, '5 A', fire),
        144
      )
    case 'P18-1_3':
      return pic(
        '导轨侧视图，棒垂直纸面',
        path('M65 135H270V17Z', ink, 2, pale) +
          txt(138, 120, '30°') +
          ball(169, 67, 8) +
          arr(180, 61, 250, 21) +
          txt(128, 36, '安培力', fire)
      )
    case 'P18-2_0':
      return strip('磁场垂直纸面向里', '', true, true)
    case 'P18-2_2':
      return strip('磁场垂直纸面向里', '', false, true)
    case 'P18-2_3':
      return strip('磁场垂直纸面向里', '0.30 m')
    case 'P18-2_4':
      return pic(
        '有界磁场中圆弧轨迹的入射和出射切线示意',
        path('M102 105A68 68 0 0 1 136 46.11', sea, 2.4) +
          dash(102, 105, 136, 46.11) +
          arr(102, 137, 102, 105) +
          arr(136, 46.11, 189, 15.5) +
          dot(102, 105) +
          dot(136, 46.11) +
          txt(67, 102, '入口') +
          txt(170, 58, '出口') +
          txt(206, 98, '弦长 12 cm', sea)
      )
    case 'P18-3_0':
      return selectV('E 向下', 'B 向里 · 一种放置方式')
    case 'P18-3_1':
      return selectV('E = 6 × 10⁴ V/m', 'B = 0.30 T · 一种放置方式')
    case 'P18-3_2':
      return pic(
        '两种正离子的半圆轨迹',
        path('M53 127A78 78 0 0 1 209 127', sea, 2.6) +
          path('M53 127A117 117 0 0 1 287 127', fire, 2.6) +
          line(41, 127, 309, 127) +
          arr(53, 145, 53, 127) +
          txt(132, 105, '20 cm', sea) +
          txt(293, 36, '30 cm', fire),
        157
      )
    case 'P18-3_3':
      return pic(
        '回旋加速器的两个 D 形盒',
        path('M162 16A61 61 0 0 0 162 138Z', sea, 2, pale) +
          path('M178 16A61 61 0 0 1 178 138Z', fire, 2, sand) +
          dash(178, 77, 239, 77) +
          txt(210, 64, '0.50 m', guide, 12) +
          txt(277, 81, '狭缝', guide, 13) +
          dash(170, 85, 273, 84)
      )
    case 'P18-3_4':
      return pic(
        '依次经过选速和磁分析区域',
        box(33, 86, 117, 43, pale, sea) +
          box(169, 12, 146, 117, sand, fire) +
          arr(14, 108, 169, 108) +
          path('M169 108A40 40 0 0 0 169 28', ink, 2.4) +
          ht(153, 28, 108, '16 cm', -1) +
          txt(68, 75, '选速器', sea) +
          txt(264, 72, '0.50 T', fire)
      )
    case 'P19-1_0':
      return pic(
        '闭合线圈，向里的磁场减弱',
        dot(157, 79, 65, 'none', ink) + bfield(108, 31, 98, 96, 4, 4) + txt(263, 84, 'B 减弱', fire)
      )
    case 'P19-1_1':
      return graph(
        '磁感应强度随时间均匀增加',
        't / s',
        'B / T',
        [0, 0.22],
        [0, 0.55],
        [
          [0, 0.1],
          [0.2, 0.5],
        ]
      )
    case 'P19-1_3':
      return graph(
        '单匝磁通量的变化',
        't / s',
        'Φ / mWb',
        [0, 0.32],
        [0, 4],
        [
          [0, 0],
          [0.1, 4],
          [0.3, 0],
        ]
      )
    case 'P19-2_0':
      return singleRod('v', 'B 竖直向下', '', true)
    case 'P19-2_1':
      return singleRod('8 m/s', 'B = 0.40 T', 'R')
    case 'P19-2_2':
      return singleRod('4 m/s', 'B = 2 T', '3 Ω')
    case 'P19-2_3':
      return pic(
        '固定电阻接在竖直导轨上端',
        path('M87 144V36H250V144') +
          rbox(169, 36, 'R') +
          box(73, 84, 190, 11, sand, fire) +
          arr(169, 99, 169, 140) +
          dim(87, 52, 250, '0.50 m') +
          txt(290, 79, 'B = 2 T', sea)
      )
    case 'P19-2_4':
      return pic(
        '矩形线框的长边沿运动方向',
        box(208, 14, 119, 122, pale, guide) +
          box(30, 52, 126, 42, 'none', ink, 0) +
          veloc(123, 40, 198, '4 m/s') +
          dim(30, 109, 156, '0.60 m') +
          txt(93, 78, '宽 0.20 m', guide, 12) +
          txt(268, 69, '0.50 T', sea)
      )
    case 'P19-3_0':
      return pic(
        '同一铁芯上的两只线圈',
        box(94, 36, 148, 84, pale) +
          box(117, 54, 102, 48, white) +
          rep(5, (i) => box(87, 47 + 14 * i, 37, 6, sea) + box(213, 47 + 14 * i, 36, 6, sand)) +
          path('M87 50H36V72M36 82V103H87M249 50H303V103H249') +
          battery(36, 77, '') +
          meter(303, 77, 'G') +
          txt(105, 22, '甲') +
          txt(230, 22, '乙') +
          txt(170, 143, '开关闭合后', guide, 12)
      )
    case 'P19-3_1':
      return graph(
        '线圈电流随时间均匀减小',
        't / s',
        'I / A',
        [0, 0.022],
        [0, 3],
        [
          [0, 3],
          [0.02, 1],
        ]
      )
    case 'P19-3_2':
      return pic(
        '整片铜摆片和纵向开缝铜摆片',
        rep(
          2,
          (i) =>
            line(98 + 140 * i, 19, 98 + 140 * i, 54) +
            dot(98 + 140 * i, 19, 4) +
            box(58 + 140 * i, 54, 80, 70, sand, fire) +
            (i ? rep(4, (j) => line(213 + j * 16, 72, 213 + j * 16, 124, white, 4)) : '') +
            txt(98 + 140 * i, 145, i ? '开缝片' : '实心片', guide, 13)
        ),
        159
      )
    case 'P19-3_3':
      return pic(
        '切断电源后仍闭合的线圈与电阻支路',
        path('M42 73V30H82M122 30H297V69M297 125V127H42V83M136 30V127') +
          terminal(82, 30) +
          terminal(122, 30) +
          line(82, 30, 116, 12) +
          battery(42, 78, '') +
          txt(74, 84, '6 V') +
          box(126, 58, 20, 40, pale, sea) +
          txt(166, 84, '6 Ω') +
          box(287, 38, 20, 30, pale, sea) +
          txt(261, 56, '2 Ω') +
          path('M297 69' + rep(4, () => 'a7 7 0 0 0 0 14'), sea, 2.2) +
          txt(248, 106, '0.40 H'),
        144
      )
    case 'P19-3_4':
      return pic(
        '完整管和开缝管的纵向对照',
        rep(
          2,
          (i) =>
            box(59 + 150 * i, 50, 67, 76, sand, fire) +
            box(81 + 150 * i, 9, 23, 29, pale) +
            arr(117 + 150 * i, 14, 117 + 150 * i, 36) +
            txt(93 + 150 * i, 145, i ? '纵向开缝' : '完整铜管', guide, 13)
        ) + line(242, 51, 242, 125, white, 5),
        159
      )
    case 'P20-1_3':
      return pic(
        '一个周期内的分段恒定电流',
        arr(50, 136, 50, 16, ink) +
          arr(29, 100, 320, 100, ink) +
          line(50, 32, 100, 32, sea, 3) +
          line(100, 117, 300, 117, sea, 3) +
          dash(100, 32, 100, 117) +
          dash(300, 100, 300, 117) +
          dash(50, 117, 100, 117) +
          txt(38, 37, 6) +
          txt(27, 122, '−1.5') +
          txt(76, 19, 'I / A') +
          txt(103, 138, '0.02') +
          txt(293, 138, '0.10') +
          txt(313, 86, 't / s', guide, 12)
      )
    case 'P20-1_4':
      return pic(
        '脉冲电压的一个周期',
        arr(48, 131, 48, 12, ink) +
          arr(20, 114, 319, 114, ink) +
          line(48, 34, 110, 34, sea, 3) +
          dash(110, 34, 110, 114) +
          line(110, 114, 296, 114, sea, 3) +
          txt(29, 38, '24') +
          txt(78, 21, 'U / V') +
          txt(110, 136, 'T/4') +
          txt(296, 136, 'T') +
          txt(319, 105, 't')
      )
    case 'P20-2_0':
      return transformer('交流电源', 'n₁ ∶ n₂', 'R')
    case 'P20-2_1':
      return transformer('12 V', '原线圈 600 匝', '4 V')
    case 'P20-2_4':
      return transformer('交流电源', 'n₁ ∶ n₂ = 5 ∶ 1', '8 Ω')
    case 'P20-2_3':
      return pic(
        '输电线路与末端变压器',
        labelbox(15, 52, 67, 48, '送端') +
          line(82, 65, 248, 65) +
          line(82, 90, 248, 90) +
          rbox(165, 65, '线路 10 Ω') +
          labelbox(248, 52, 74, 48, '降压', pale) +
          txt(51, 37, '10 kV', sea) +
          txt(287, 126, '220 V', sea) +
          txt(51, 126, '200 kW'),
        143
      )
    case 'P21-1_0':
    case 'P21-1_1':
    case 'P21-1_3':
    case 'P21-1_4':
      return LC('L', 'C')
    case 'P21-1_2':
      return LC('1 mH', '4 μF')
    case 'P21-2_1':
      return radar('收发间隔 60 μs')
    case 'P21-2_3':
      return pic(
        '相邻两次发射的起点和脉冲宽度示意',
        arr(19, 92, 327, 92, ink) +
          path('M47 92V37H72V92M263 92V37H288V92', sea, 2.5) +
          txt(59, 24, '2 μs') +
          txt(277, 24, '2 μs') +
          dim(47, 108, 263, '100 μs') +
          txt(214, 54, '脉宽放大示意', guide, 12),
        141
      )
    case 'P32-1_0':
      return strip('磁场垂直纸面向里', 'd')
    case 'P32-1_2':
      return pic(
        '带电粒子垂直左边界进入条形磁场',
        box(114, 17, 146, 104, pale, guide) +
          arr(28, 70, 114, 70) +
          txt(69, 56, 'v', fire) +
          txt(187, 65, 'B ⊥ 纸面', sea) +
          dim(114, 130, 260, '12 cm'),
        162
      )
    case 'P32-1_4':
      return pic(
        '水平分界线上方为向下电场，下方右侧为磁场',
        box(88, 68, 223, 81, pale, guide) +
          bfield(88, 68, 223, 81, 7, 3) +
          arr(88, 154, 88, 10, ink) +
          arr(26, 134, 326, 134, ink) +
          rep(6, (i) => arr(117 + i * 36, 16, 117 + i * 36, 56, sea)) +
          txt(71, 25, 'y') +
          txt(319, 125, 'x') +
          txt(75, 153, 'O') +
          txt(46, 71, '0.20 m') +
          arr(32, 134, 87, 134) +
          txt(54, 119, 'v', fire) +
          txt(312, 34, 'E', sea),
        164
      )
    case 'P32-2_0':
      return rods('3 m/s', '3 m/s', '')
    case 'P32-2_1':
      return rods('5 m/s', '2 m/s', '0.50 m', 'B = 0.80 T')
    case 'P32-2_2':
      return rods('静止', '6 m/s', '', '各 0.50 kg')
    case 'P32-2_3':
      return rods('静止', '10 m/s', '0.80 m', 'B = 0.50 T')
    case 'P32-2_4':
      return rods('静止', '6 m/s', '1 m', 'B = 0.50 T')
  }
  function piston(label, gas, stop = '', bottom = false) {
    const y = bottom ? 42 : 62,
      z = bottom ? 76 : 35
    return pic(
      '活塞与密封气体的初始位置',
      box(97, y + 10, 137, 127 - y, pale, 'none') +
        path('M96 16V138H235V16', ink, 3) +
        box(98, y, 135, 12, sand) +
        txt(166, y - 7, label, guide, 13) +
        txt(166, 110, gas, sea, 13) +
        (stop
          ? box(96, z - 4, 16, 7, ink) +
            box(220, z - 4, 16, 7, ink) +
            dash(234, z, 251, z) +
            txt(258, z + 5, stop, guide, 12, 'start')
          : '')
    )
  }
  function film(len) {
    return pic(
      '薄膜与下方可移动横杆',
      box(99, 25, 145, 68, pale, 'none') +
        path('M99 126V25H244V126', ink, 3) +
        line(92, 94, 251, 94, fire, 5) +
        txt(171, 64, '肥皂膜', sea) +
        txt(282, 98, '活动边', fire, 12) +
        dim(99, 121, 244, len)
    )
  }
  function thermal(a, b, c, reverse) {
    return pic(
      '热量和功的交换方向',
      labelbox(127, 49, 86, 51, reverse ? '热泵' : '热机', pale) +
        arr(17, 73, 127, 73, sea) +
        arr(213, 73, 323, 73, sea) +
        txt(70, 56, a, sea, 12) +
        txt(269, 56, b, sea, 12) +
        (reverse ? arr(170, 144, 170, 101) : arr(170, 101, 170, 144)) +
        txt(184, 129, c, fire, 12, 'start')
    )
  }
  function ballistic(caption, coilSpring = false) {
    return pic(
      '碰撞发生前',
      (!coilSpring
        ? floor(17, 103, 285) + line(155, 17, 155, 83) + line(223, 17, 223, 83)
        : floor(123) + box(317, 55, 10, 68, pale) + coil(245, 101, 72)) +
        labelbox(140, 83, 98, 40, caption) +
        ball(49, 103) +
        arr(62, 103, 132, 103) +
        txt(82, 83, coilSpring ? '入射' : '20 m/s', fire) +
        (coilSpring ? txt(275, 75, '90 N/m', sea) : '')
    )
  }
  function seriesMeter(extra, r, t) {
    return pic(
      '电池、电阻箱与电流表串联',
      path('M41 71V41H299V123H41V81') +
        battery(41, 76, '') +
        txt(79, 82, t, sea, 13) +
        meter(234, 41, 'A') +
        rbox(125, 41, '内阻 ' + r) +
        rbox(extra ? 224 : 170, 123, '电阻箱 R') +
        (extra ? rbox(119, 123, extra) : '')
    )
  }
  switch (K) {
    case 'P23-2_0':
    case 'P23-2_2': {
      const outer = K.endsWith('0')
      return pic(
        '方格纸上的油膜轮廓示意，格数以题干为准',
        path(
          'M84 83C77 25 150 29 178 37C217 18 270 55 251 95C241 127 197 115 179 122C126 130 83 120 84 83Z',
          sea,
          1.6,
          pale
        ) +
          rep(19, (i) => line(35 + 15 * i, 14, 35 + 15 * i, 134, guide, 0.55)) +
          rep(9, (i) => line(35, 14 + 15 * i, 305, 14 + 15 * i, guide, 0.55)) +
          (outer
            ? path(
                'M68 83C65 12 130 7 177 18C260 7 283 55 267 110C244 143 212 129 169 136C89 144 67 115 68 83Z',
                fire,
                1.6,
                'none',
                '4 3'
              ) + txt(170, 156, '虚线为实际描边', fire, 13)
            : txt(170, 155, '方格示意 · 每格边长 5 mm', guide, 13)),
        168
      )
    }
    case 'P24-1_0':
      return piston('缓慢压缩', '恒温气体')
    case 'P24-1_1':
      return pic(
        '刚性容器和压力表',
        box(85, 63, 170, 72, pale, ink, 7) +
          line(170, 62, 170, 46) +
          meter(170, 32, 'P') +
          txt(227, 39, '50 kPa') +
          txt(170, 104, '气体 300 K', sea) +
          txt(64, 33, '外界 100 kPa', guide, 12)
      )
    case 'P24-1_2':
      return pic(
        '气泡在水下的初始位置',
        box(17, 36, 306, 104, pale, guide) +
          ball(173, 119, 13, white) +
          ht(114, 36, 119, '10 m', -1) +
          txt(217, 124, '3 cm³') +
          txt(179, 25, '水面', sea)
      )
    case 'P24-1_4':
      return pic(
        '两个刚性罐连通前',
        box(14, 28, 142, 99, pale) +
          box(227, 43, 96, 69, white) +
          line(156, 77, 227, 77, ink, 4) +
          line(191, 55, 191, 77) +
          line(178, 55, 204, 55, fire, 4) +
          txt(86, 65, '3 L') +
          txt(86, 91, '200 kPa，300 K', sea, 12) +
          txt(275, 67, '1 L') +
          txt(275, 91, '真空', guide, 12),
        143
      )
    case 'P24-2_0':
      return piston('活塞', '密封气体', '挡板')
    case 'P24-2_1':
      return piston('4 kg', 'S = 20 cm²')
    case 'P24-2_2':
      return piston('', '2 L', '3 L 限位')
    case 'P24-2_3':
      return piston('10 kg', '20 cm', '24 cm 限位')
    case 'P24-2_4':
      return piston('', '初始 5 L', '4 L 支架', true)
    case 'P24-3_2':
      return film('8 cm')
    case 'P24-3_3':
      return film('10 cm')
    case 'P24-3_4':
      return pic(
        '毛细管与槽内液面',
        box(49, 88, 241, 49, pale, 'none') +
          path('M49 53V137H290V53', ink, 2.4) +
          path('M146 37Q168 59 190 37V89H146Z', sea, 1.5, pale) +
          line(146, 15, 146, 111) +
          line(190, 15, 190, 111) +
          line(49, 88, 146, 88, sea) +
          line(190, 88, 290, 88, sea) +
          dash(190, 48, 244, 48) +
          ht(244, 48, 88, 'h')
      )
    case 'P25-1_0':
      return piston('快速压缩', '绝热汽缸')
    case 'P25-1_1':
      return pic(
        '外界与气体的能量交换',
        labelbox(119, 46, 102, 59, '气体') +
          veloc(16, 74, 119, '做功 120 J') +
          veloc(221, 74, 324, '放热 80 J', sea),
        128
      )
    case 'P25-1_2':
      return graph(
        '等压膨胀时的体积变化',
        'V / L',
        'p / kPa',
        [0, 5.5],
        [0, 180],
        [
          [2, 150],
          [5, 150],
        ]
      )
    case 'P25-1_3':
      return graph(
        '气体沿 A 到 B 再到 C 的路径',
        'V / L',
        'p / kPa',
        [0, 3.3],
        [0, 330],
        [
          [1, 300],
          [1, 100],
          [3, 100],
        ]
      ).replace(
        '</svg>',
        txt(144, 39, 'A') + txt(112, 88, 'B') + txt(293, 94, 'C') + dash(127, 40, 279, 101) + '</svg>'
      )
    case 'P25-2_1':
      return thermal('吸热 2.4 kJ', '放热 1.5 kJ', '输出功', false)
    case 'P25-2_3':
      return graph(
        '顺时针矩形循环',
        'V / L',
        'p / kPa',
        [0, 4.4],
        [0, 330],
        [
          [1, 300],
          [4, 300],
          [4, 100],
          [1, 100],
          [1, 300],
        ]
      ).replace('</svg>', arr(163, 40.2, 225, 40.2, sea) + arr(226, 101.4, 164, 101.4, sea) + '</svg>')
    case 'P25-2_4':
      return thermal('室外吸热', '室内 12.6 MJ', '耗电 1 kW·h', true)
    case 'P26-1_0':
      return pic(
        '金箔散射实验，少量粒子偏转',
        box(158, 16, 11, 92, sand, fire) +
          rep(3, (i) => arr(23, 44 + i * 25, 311, 44 + i * 25, sea)) +
          line(23, 56, 163, 56, fire, 2) +
          arr(163, 56, 96, 10) +
          txt(164, 132, '金箔', guide, 12),
        143
      )
    case 'P26-1_1':
      return pic(
        '氢原子从第二能级跃迁至基态',
        line(115, 30, 289, 30, sea) +
          line(115, 116, 289, 116, sea) +
          txt(67, 35, '−3.4 eV') +
          txt(67, 121, '−13.6 eV') +
          arr(181, 33, 181, 114) +
          txt(250, 23, 'n = 2') +
          txt(250, 109, 'n = 1'),
        138
      )
    case 'P26-1_2':
      return pic(
        '氢原子前四个能级示意',
        rep(
          4,
          (i) =>
            line(95, [135, 77, 42, 17][i], 284, [135, 77, 42, 17][i], sea) +
            txt(61, [140, 82, 47, 22][i], 'n = ' + (i + 1))
        ) + dot(127, 17, 4, fire)
      )
    case 'P26-1_4':
      return pic(
        '第二能级与电离零点',
        line(122, 31, 290, 31, sea) +
          line(122, 113, 290, 113, sea) +
          dot(204, 113, 4, fire) +
          txt(67, 36, '0 eV') +
          txt(67, 118, '−3.40 eV') +
          txt(195, 22, '电离零点') +
          txt(256, 105, 'n = 2'),
        133
      )
    case 'P26-2_2':
      return pic(
        '光照阴极后光电子在电场中加速',
        box(75, 25, 13, 95, pale) +
          box(250, 25, 13, 95, sand) +
          arr(156, 10, 89, 50) +
          txt(181, 24, '310 nm', fire) +
          txt(51, 79, '阴极') +
          txt(287, 79, '阳极') +
          dim(89, 129, 250, '3 V'),
        158
      )
    case 'P26-2_3':
      return graph(
        '两次光电效应实验的测量点',
        'ν / (10¹⁴ Hz)',
        'U / V',
        [0, 8.5],
        [0, 1.3],
        [
          [6, 0.4],
          [8, 1.2],
        ],
        false
      )
    case 'P31-1_0':
      return collision('甲', '乙', 'v', 2)
    case 'P31-1_1':
      return collision('1 kg', '3 kg', '8 m/s')
    case 'P31-1_2':
      return ballistic('0.90 kg')
    case 'P31-1_4':
      return ballistic('0.90 kg', true)
    case 'P31-2_0':
      return plank('小块', '木板', '较快', '较慢', 1, '两者同向')
    case 'P31-2_1':
      return plank('2 kg', '4 kg', '6 m/s', '', 1, '板初始静止')
    case 'P31-2_2':
      return plank('1 kg', '3 kg', '6 m/s', '2 m/s', 1, '初速均相对地面')
    case 'P31-2_3':
      return plank('1 kg', '3 kg', '8 m/s', '', 1, '板长 6 m')
    case 'P31-2_4':
      return plank('2 kg', '2 kg', '4 m/s', '←2 m/s', 1, '板长 4 m')
    case 'P31-3_0':
      return arcTrack('R')
    case 'P31-3_1':
      return arcTrack('0.8 m')
    case 'P31-3_2':
      return arcTrack('0.5 m')
    case 'P31-3_4':
      return pic(
        '半圆轨道和地面落点',
        path('M209 88A30 30 0 0 0 209 28', ink, 3) +
          floor(136) +
          dash(209, 28, 209, 136) +
          dot(101, 136, 4, fire) +
          txt(101, 121, '落点') +
          ht(260, 88, 136, '0.80 m') +
          dim(101, 148, 209, '1.80 m') +
          dash(209, 88, 261, 88) +
          veloc(208, 28, 141, '水平飞出', sea) +
          dash(209, 58, 239, 58) +
          txt(163, 63, 'R = 0.50 m', guide, 13),
        177
      )
    case 'P33-1_1':
      return graph(
        '位移与速率平方的拟合线',
        'x / m',
        'v² / (m²/s²)',
        [0, 1.1],
        [0, 5.5],
        [
          [0.2, 1.8],
          [1, 5],
        ]
      )
    case 'P33-1_2':
      return twoGate('改变门间距', '光电门 1', '光电门 2')
    case 'P33-1_3':
      return graph(
        '标尺读数与水平距离平方',
        'h / m',
        'x² / m²',
        [0, 0.75],
        [0, 2.8],
        [
          [0.2, 0.96],
          [0.7, 2.56],
        ]
      )
    case 'P33-1_4':
      return graph(
        '拉力与末速平方的拟合线',
        'F / N',
        'v² / (m²/s²)',
        [0, 2.2],
        [0, 6],
        [
          [1, 2.4],
          [2, 5.6],
        ]
      )
    case 'P33-2_0':
    case 'P33-2_1':
      return seriesMeter('', 'r', 'E')
    case 'P33-2_2':
      return seriesMeter('保护电阻', '1 Ω', '3.0 V')
    case 'P33-2_3':
      return seriesMeter('5.0 Ω', 'r', 'E')
    case 'P33-2_4':
      return pic(
        '定值电阻与带电压表的电阻箱串联',
        path('M39 73V32H302V125H39V83M185 32V125') +
          rbox(112, 32, '6.0 kΩ') +
          battery(39, 78, '') +
          txt(69, 83, 'E', sea) +
          meter(302, 78, 'V') +
          box(174, 55, 22, 46, pale, sea) +
          terminal(185, 32) +
          terminal(185, 125) +
          txt(151, 83, 'R')
      )
  }
  function elevator(man, load, readout) {
    return pic(
      '电梯内的乘客与测量装置',
      path('M71 15V135H266V15', ink, 3) +
        labelbox(95, 110, 145, 24, readout, pale) +
        ball(144, 35, 12) +
        path('M144 48V79L128 109M144 79L160 109M144 52L170 66H211', ink, 4) +
        (load ? labelbox(172, 34, 58, 30, load) : '') +
        txt(198, 92, man, sea) +
        (!man ? arr(43, 34, 43, 103) + txt(33, 77, 'v', fire) : '')
    )
  }
  function reservoir(h, top, bottom, down = false) {
    return pic(
      '上下两处水面高度差',
      path('M26 95V136H119V95M223 15V57H316V15', ink, 2) +
        box(27, 106, 91, 29, pale, sea) +
        box(224, 27, 91, 29, pale, sea) +
        dash(27, 106, 14, 106) +
        dash(224, 27, 14, 27) +
        ht(15, 27, 106, h) +
        txt(72, 126, '低处', sea, 13) +
        txt(269, 47, '高处', sea, 13) +
        (down ? arr(240, 61, 98, 100) : arr(98, 100, 240, 61)) +
        txt(147, 48, top, fire, 13) +
        txt(220, 117, bottom, guide, 13)
    )
  }
  function transition(start, end, above, left = '', right = '') {
    return pic(
      '初末状态对照',
      labelbox(14, 55, 104, 37, start, pale) +
        labelbox(222, 55, 104, 37, end, sand) +
        arr(122, 74, 218, 74) +
        txt(170, 46, above, sea) +
        txt(66, 119, left, guide, 13) +
        txt(274, 119, right, guide, 13),
      136
    )
  }
  function parallelTest() {
    return pic(
      '测量同一只电阻的两种接法',
      rep(2, (i) => {
        const x = i ? 26 : 93,
          y = i ? 132 : 43
        return (
          line(14, y, 216, y) +
          meter(61, y, 'A') +
          rbox(140, y, 'Rₓ') +
          path('M' + x + ' ' + y + 'v39H194v-39', sea) +
          meter(140, y + 39, 'V') +
          terminal(x, y) +
          terminal(194, y) +
          txt(270, y + 5, i ? '电流表内接' : '电压表测 Rₓ') +
          txt(270, y + 37, i ? 'U/I = 102 Ω' : 'U/I = 90 Ω', sea, 13)
        )
      }),
      199
    )
  }
  function signal(send, receive, there, back, note) {
    return pic(
      '信号的往返路径',
      labelbox(13, 45, 64, 50, send, pale) +
        labelbox(263, 45, 64, 50, receive) +
        veloc(79, 55, 261, there) +
        arr(261, 85, 79, 85, sea) +
        txt(170, 108, back, sea, 13) +
        txt(170, 136, note, guide, 13),
      149
    )
  }
  function eAcceleration(s, t) {
    return pic(
      '粒子沿初速度方向进入垂直于速度的匀强磁场',
      box(189, 16, 128, 118, pale, guide) +
        txt(253, 68, 'B ⟂ 纸面') +
        txt(253, 95, t, sea) +
        ball(35, 78, 6) +
        arr(45, 78, 188, 78) +
        txt(104, 57, s, fire, 13)
    )
  }
  switch (K) {
    case 'P01-2_0':
      return pic(
        '速度和加速度的正负方向',
        arr(27, 92, 318, 92, ink) +
          txt(312, 119, '+x') +
          dot(169, 92, 6) +
          veloc(165, 55, 62, 'v') +
          veloc(175, 55, 278, 'a', sea),
        133
      )
    case 'P02-2_0':
      return pic(
        '自行车开始减速的瞬间',
        floor(122) +
          ball(119, 102, 20, pale) +
          ball(200, 102, 20, pale) +
          path(
            'M119 102L144 73L159 102H119M159 102L190 73H144L137 60M127 60H147M200 102L187 61H201',
            ink,
            2.5
          ) +
          veloc(193, 40, 281, '8 m/s') +
          veloc(125, 40, 37, '2 m/s²', sea)
      )
    case 'P02-3_0':
      return pic(
        '真空管内两球的释放位置',
        box(86, 15, 167, 122, pale, ink, 18) +
          dash(39, 48, 300, 48) +
          ball(127, 48, 10) +
          ball(212, 48, 10) +
          txt(127, 81, 'm₁') +
          txt(212, 81, 'm₂') +
          txt(171, 118, '真空', sea)
      )
    case 'P03-3_4':
      return pic(
        '上方滑轮与两侧导向装置',
        floor(12, 99, 241) +
          line(170, 12, 170, 37) +
          ball(170, 37, 12, pale) +
          path(
            'M58 103V91.3Q58 86.7 62 84.7L164 26.6A12 12 0 0 1 176 26.6L278 84.7Q282 86.7 282 91.3V103',
            ink,
            2
          ) +
          ball(66, 91.3, 8, pale) +
          ball(274, 91.3, 8, pale) +
          txt(170, 74, '120°', sea) +
          labelbox(30, 103, 56, 32, '50 N') +
          labelbox(254, 103, 56, 32, '50 N') +
          txt(170, 122, '两侧光滑导向', guide, 12)
      )
    case 'P04-2_0':
      return elevator('', '', '秤')
    case 'P04-2_3':
      return elevator('50 kg', '10 kg', '480 N')
    case 'P05-3_0':
      return pic(
        '斜抛初速度和最高点位置',
        floor(132) +
          path('M47 124Q168 -66 289 124', sea, 1.7, 'none', '5 4') +
          ball(47, 124) +
          arr(50, 119, 88, 60) +
          txt(57, 71, 'v₀', fire) +
          dot(168, 29, 4) +
          txt(202, 24, '最高点', guide, 13)
      )
    case 'P07-1_0':
      return pic(
        '两颗卫星共享同一圆轨道',
        dot(170, 77, 62, 'none', guide) +
          ball(170, 77, 23, pale) +
          ball(108, 77) +
          ball(232, 77) +
          txt(83, 81, 'm₁') +
          txt(257, 81, 'm₂')
      )
    case 'P07-1_2':
    case 'P07-1_4': {
      const small = K.endsWith('2')
      return pic(
        '行星与各自卫星的轨道半径示意',
        rep(2, (i) => {
          const x = i ? 254 : 86
          const r = small ? 40 : i ? 11 : 33,
            z = small ? r + 7 : r * 2
          return (
            dot(x, 79, z, 'none', guide) +
            ball(x, 79, r, pale) +
            ball(x + z, 79, 5) +
            txt(x, 84, i ? '乙' : '甲') +
            dash(x, 79 - r, x, 79 - z) +
            txt(x, 164, small ? (i ? '3 h' : '2 h') : i ? 'R乙，h乙 = R乙' : 'R甲，h甲 = R甲', sea, 13)
          )
        }),
        177
      )
    }
    case 'P08-1_3':
      return pic(
        '汽车在水平路面上加速',
        floor(118) +
          car(168, 118, '1000 kg', sand, 88) +
          arr(122, 91, 85, 91, sea) +
          txt(80, 83, '1000 N', sea, 13) +
          veloc(214, 91, 325, '牵引力') +
          veloc(168, 44, 254, 'a = 2 m/s²')
      )
    case 'P08-1_4':
      return reservoir('8 m', '2 kW', '效率 80%')
    case 'P08-2_1':
      return transition('3 m/s', '5 m/s', '2 kg')
    case 'P08-3_0':
    case 'P08-3_2': {
      const tape = K.endsWith('0')
      return pic(
        '纸带上记录的下落距离',
        box(137, 10, 55, 133, pale, guide) +
          rep(6, (i) => dot(164, 22 + 10.5 * i + 2.1 * i * i, 2.3)) +
          txt(123, 27, 'A') +
          txt(123, 132, 'B') +
          ht(222, 22, 127, tape ? 'h' : '0.43 m') +
          (!tape ? txt(77, 27, '1 m/s', sea) + txt(77, 132, '3 m/s', sea) : '')
      )
    }
    case 'P10-1_1':
      return transition('A  −3 V', 'B  5 V', '−2 μC')
    case 'P10-1_4':
      return transition('M  2 V', 'N  ? V', '−5 μC', '动能 30 μJ', '动能 45 μJ')
    case 'P11-1_4':
      return pic(
        '等体积金属丝拉伸前后',
        box(40, 24, 134, 25, pale) +
          box(40, 99, 210, 20, sand) +
          txt(215, 41, '4 Ω') +
          txt(289, 114, '9 Ω') +
          txt(162, 79, '体积和电阻率均不变', guide, 13),
        139
      )
    case 'P11-3_4':
      return parallelTest()
    case 'P12-1_0':
    case 'P12-1_2': {
      const val = K.endsWith('2')
      return pic(
        '电动机的输入和输出',
        labelbox(127, 52, 86, 48, '电动机', pale) +
          veloc(14, 77, 127, val ? '24 V，3 A' : 'U，I') +
          veloc(213, 77, 326, '机械功率', sea) +
          arr(170, 100, 170, 141) +
          txt(186, 128, val ? '线圈 2 Ω' : '线圈 r', fire, 13, 'start')
      )
    }
    case 'P12-1_3':
      return pic(
        '电动机匀速提升重物',
        labelbox(55, 24, 95, 34, '提升机', pale) +
          txt(102, 85, '48 V，5 A', sea) +
          line(150, 41, 204, 41) +
          dot(204, 53, 12, white, ink) +
          line(216, 53, 216, 105) +
          labelbox(181, 105, 70, 32, '30 kg') +
          arr(159, 129, 159, 64) +
          ht(270, 55, 137, '6 m')
      )
    case 'P12-1_4':
      return reservoir('10 m', '1 kW', '5 min 抽 1.8 m³')
    case 'P12-3_2':
      return series('E', 'r', '2.5 Ω')
    case 'P13-1_3':
      return pic(
        '条形磁铁、线圈与灵敏电流计',
        box(23, 64, 61, 28, sand) +
          box(84, 64, 61, 28, pale) +
          txt(53, 83, 'N', fire) +
          txt(114, 83, 'S', sea) +
          rep(6, (i) => box(194 + 13 * i, 51, 8, 55, pale, sea, 3)) +
          path('M198 51V26H305V132H263V106') +
          meter(305, 79, 'G')
      )
    case 'P14-3_1':
      return pic(
        '人向右抛出小球的瞬间',
        floor(131) +
          ball(110, 40, 12) +
          path('M110 53V91L95 129M110 91L125 129M110 56L148 65H165', ink, 4) +
          txt(65, 83, '60 kg') +
          ball(184, 65) +
          veloc(199, 65, 293, '8 m/s') +
          txt(184, 92, '3 kg')
      )
    case 'P15-1_4':
      return pic(
        '振子偏离平衡位置',
        floor(110) +
          box(37, 28, 11, 82, pale) +
          coil(48, 90, 155) +
          labelbox(203, 70, 57, 40, '振子') +
          dash(142, 37, 142, 121) +
          txt(142, 25, '平衡位置', guide, 13) +
          txt(231, 54, '0.30 m/s', fire) +
          dim(142, 127, 231, '12 mm'),
        157
      )
    case 'P16-2_4':
      return pic(
        '造波池中的两个水位计',
        box(24, 68, 292, 57, pale, sea) +
          rep(2, (i) => box(61 + 210 * i, 41, 8, 73, sand) + txt(65 + 210 * i, 32, i ? '乙' : '甲')) +
          veloc(103, 47, 237, '波传播方向') +
          dim(65, 93, 275, '9 m'),
        141
      )
    case 'P18-1_4':
      return pic(
        '电子秤上磁铁所在位置与横向导线截面',
        labelbox(65, 113, 210, 31, '示数增加 12 g') +
          path('M86 113V47H117V92H223V47H254V113Z', ink, 2, pale) +
          dot(170, 67, 8, white, ink) +
          txt(170, 32, '直导线横截面') +
          dash(170, 40, 170, 59)
      )
    case 'P18-2_1':
      return eAcceleration('2×10⁶ m/s', '0.20 T')
    case 'P20-2_2':
      return pic(
        '输电线合并成等效串联电阻',
        path('M55 35H290V121H55Z') +
          meter(55, 78, '∿') +
          rbox(173, 35, '线路 4 Ω') +
          box(280, 53, 20, 50, pale) +
          txt(249, 83, '负载') +
          txt(115, 70, '100 kW', sea) +
          txt(135, 94, '2 kV → 10 kV', sea),
        135
      )
    case 'P21-2_2':
      return LC('L 不变', '180 pF')
    case 'P21-2_4':
      return pic(
        '两艘静止船的回波时间差',
        arr(19, 119, 321, 119, ink) +
          path('M50 119V34H56V119M165 119V48H171V119M265 119V48H271V119', sea, 3) +
          txt(53, 22, '发射') +
          txt(168, 36, '首个回波') +
          txt(268, 36, '第二回波') +
          dim(171, 70, 265, '8.0 μs') +
          txt(314, 140, 't')
      )
    case 'P22-1_2':
      return elevator('50 kg', '', '传感器 2.90 V')
    case 'P22-1_4':
      return pic(
        '敞口罐底部的压强传感器',
        box(67, 49, 145, 79, pale, sea) +
          path('M67 18V128H212V18', ink, 3) +
          ht(41, 49, 128, 'h', -1) +
          labelbox(115, 110, 48, 18, '探头') +
          line(163, 119, 244, 119) +
          labelbox(244, 103, 70, 32, '3.20 V', pale) +
          txt(139, 37, '水面') +
          txt(139, 81, '水', sea)
      )
    case 'P24-1_3':
      return transition('300 kPa', '180 kPa', '放气前后', '2 L，300 K', '2 L，360 K')
    case 'P25-1_4':
      return pic(
        '电机带动搅拌轴在刚性容器内转动',
        box(141, 27, 167, 100, pale, ink, 7) +
          labelbox(14, 58, 73, 39, '电动机') +
          line(87, 78, 216, 78, ink, 4) +
          line(216, 55, 216, 101, sea, 5) +
          txt(247, 49, 'ΔU = 280 J', sea, 13) +
          txt(110, 49, '450 J', fire, 13)
      )
    case 'P26-3_0':
      return pic(
        '电子束、双缝与接收屏',
        arr(40, 75, 146, 75) +
          charge(29, 75, false) +
          path('M155 17V47M155 60V90M155 103V133', ink, 5) +
          line(295, 17, 295, 133, ink, 4) +
          txt(84, 57, '电子束', fire) +
          txt(187, 80, '双缝') +
          txt(267, 80, '屏')
      )
    case 'P28-1_1':
      return thermal('450 MJ/h', '放热', '25 kW', false)
    case 'P28-1_4':
      return reservoir('50 m', '发电', '效率 80%', true)
    case 'P29-1_1':
      return signal('探头', '界面', '发射', '回波', '往返 80 μs')
    case 'P29-1_2':
      return pic(
        '沿纤芯入射的光线与轴线夹角',
        box(14, 13, 312, 117, pale, guide) +
          box(14, 38, 312, 67, white, sea) +
          dash(14, 72, 326, 72) +
          arr(36, 72, 94.89, 38) +
          txt(85, 68, '30°') +
          txt(175, 29, '包层 1.2', sea, 13) +
          txt(226, 95, '纤芯 1.5') +
          dim(14, 145, 326, '300 m'),
        176
      )
    case 'P29-1_3':
      return signal('救援站', '对端', '发射', '回复', '总时延 180 μs，对端处理 30 μs')
    case 'P29-1_4':
      return pic(
        '平行金属板内的超声脉冲回波',
        box(62, 52, 215, 83, pale, sea) +
          labelbox(130, 20, 80, 32, '探头') +
          arr(151, 53, 151, 134) +
          arr(188, 134, 188, 53, sea) +
          ht(40, 52, 135, 'd', -1) +
          txt(233, 95, '金属板', sea)
      )
    case 'P30-1_2':
      return pic(
        '空间站同时记录船尾及船首',
        path('M46 58H225Q260 58 294 80Q260 102 225 102H46Z', ink, 2, pale) +
          veloc(95, 42, 189, '0.6c') +
          dash(46, 103, 46, 129) +
          dash(294, 81, 294, 129) +
          dim(46, 121, 294, '120 m')
      )
    case 'P30-1_3':
      return pic(
        '地球系中的出发地和目的地',
        ball(48, 76, 19, pale) +
          ball(289, 76, 23) +
          txt(48, 41, '地球') +
          txt(289, 41, '目标星') +
          veloc(83, 77, 249, '0.8c') +
          dim(48, 114, 289, '8 光年')
      )
    case 'P32-1_1':
      return eAcceleration('经 5000 V 加速', '0.20 T')
  }
  return ''
}
;
// notepad.js
'use strict'
// All drawing coordinates are normalised to the diagram, not the current window or pixel ratio.
function figureFrame(raw, caption = '放大图示') {
  if (!raw || !raw.includes('<svg')) return raw
  return (
    '<div class="artboard">' +
    raw +
    btn(
      icon('expand', 15),
      'inspect',
      'enlarge',
      'aria-label="' + esc(caption) + '" title="' + esc(caption) + '"'
    ) +
    '</div>'
  )
}
function workingDrawing() {
  if (route !== 'run') return null
  const r = currentRun()
  if (!r) return null
  const key = currentQ().key
  r.scratch ??= {}
  r.scratch[key] ??= { grid: [], figure: [] }
  return r.scratch[key]
}
function padButton(q) {
  const paper = currentRun()?.scratch?.[q.key]
  return btn(
    icon('pen', 16) + (paper && (paper.figure.length || paper.grid.length) ? '查看草稿' : '草稿纸'),
    'scratch',
    'text pad-open'
  )
}
handlers.scratch = () => showDrawing(document.querySelector('.prompt-side .artboard svg'), 'grid')
handlers.inspect = (el) => showDrawing(el.closest('.artboard').querySelector('svg'), 'figure')
const penColours = ['#c44921', '#1b64b1', '#142f39']
function showDrawing(original, initial) {
  const record = workingDrawing()
  let mode = initial,
    zoom = 1,
    pen = initial === 'grid' ? 0 : -1
  const sheets = record || { grid: [], figure: [] },
    undone = { grid: [], figure: [] }
  let stroke = null,
    pointer = null,
    origin = null
  const tool = (name, label, svg) =>
    '<button type="button" data-tool="' +
    name +
    '" aria-label="' +
    label +
    '" title="' +
    label +
    '">' +
    (svg ? icon(svg, 18) : label) +
    '</button>'
  const penButtons = penColours
    .map(
      (color, i) =>
        '<button type="button" data-tool="ink' +
        i +
        '" style="--pen:' +
        color +
        '" aria-label="' +
        ['橙色笔', '蓝色笔', '黑色笔'][i] +
        '"><span></span></button>'
    )
    .join('')
  pop(
    record ? '题图与草稿' : '查看图示',
    (record && original
      ? '<div class="sheet-toggle">' + tool('figure', '题图标注') + tool('grid', '空白演算') + '</div>'
      : '') +
      '<div class="paper-tools">' +
      tool('out', '缩小', 'minus') +
      '<button type="button" data-tool="fit" id="zoomText" aria-label="适应窗口"></button>' +
      tool('in', '放大', 'next') +
      '<span class="divider"></span>' +
      tool('move', '拖动图纸', 'hand') +
      penButtons +
      '<span class="divider"></span>' +
      tool('undo', '撤销', 'undo') +
      tool('redo', '重做', 'redo') +
      tool('clear', '清空') +
      '</div>' +
      '<div id="paperScroll"><div id="paperViewport"><div id="paperSheet"></div></div></div>' +
      '<div class="sheet-tip"><small id="paperHint" role="status"></small>' +
      btn(record ? '完成' : '关闭', 'close', 'btn primary') +
      '</div>'
  )
  const modal = $('modal'),
    paper = $('paperSheet'),
    scroll = $('paperScroll'),
    viewport = $('paperViewport')
  modal.classList.add('paper-dialog')
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  const view = original?.viewBox?.baseVal
  const ratio = () => (mode === 'figure' && view?.height ? view.width / view.height : 1.27)
  svg.setAttribute('aria-label', '手绘标注')
  const button = (name) => modal.querySelector('[data-tool="' + name + '"]')
  function renderMarks() {
    svg.replaceChildren()
    const group = document.createElementNS(svg.namespaceURI, 'g')
    const h = 1000 / ratio()
    for (const [i, coords] of sheets[mode]) {
      const path = document.createElementNS(svg.namespaceURI, 'path')
      path.setAttribute('stroke', penColours[i])
      path.setAttribute('stroke-linecap', 'round')
      path.setAttribute('stroke-linejoin', 'round')
      path.setAttribute('stroke-width', '3.3')
      path.setAttribute('fill', 'none')
      let d = 'M' + coords[0] + ' ' + (coords[1] * h) / 1000 + 'l0.1 0'
      for (let j = 2; j < coords.length; j += 2) d += 'L' + coords[j] + ' ' + (coords[j + 1] * h) / 1000
      path.setAttribute('d', d)
      group.append(path)
    }
    svg.append(group)
    button('undo').disabled = button('clear').disabled = !sheets[mode].length
    button('redo').disabled = !undone[mode].length
  }
  function layout() {
    const w = Math.max(scroll.clientWidth - 20, 240)
    const pw = Math.min(w, (scroll.clientHeight - 18) * ratio()) * zoom
    viewport.style.width = Math.max(w, pw) + 'px'
    viewport.style.height = Math.max(scroll.clientHeight - 20, pw / ratio()) + 'px'
    paper.style.width = pw + 'px'
    paper.style.height = pw / ratio() + 'px'
    $('zoomText').textContent = Math.round(zoom * 100) + '%'
    button('in').disabled = zoom >= 4
    button('out').disabled = zoom <= 1
  }
  function toolState() {
    paper.style.cursor = pen < 0 ? 'grab' : 'crosshair'
    for (const b of modal.querySelectorAll('[data-tool]')) {
      const id = b.dataset.tool
      if (['move', 'grid', 'figure', 'ink0', 'ink1', 'ink2'].includes(id)) {
        b.setAttribute('aria-pressed', String(id === mode || (pen < 0 ? id === 'move' : id === 'ink' + pen)))
      }
    }
    $('paperHint').textContent =
      (pen < 0 ? '点 + 放大，拖动查看。选彩笔后可在图上标注。' : '用手指、手写笔或鼠标书写。') +
      (record ? '本组交卷前保留草稿。' : '关闭后清除标注。')
  }
  function display() {
    zoom = 1
    paper.replaceChildren()
    paper.classList.toggle('grid-sheet', mode === 'grid')
    if (mode === 'figure' && original) {
      const graphic = original.cloneNode(true)
      graphic.classList.add('source-img')
      graphic.style.width = graphic.style.height = '100%'
      graphic.style.maxWidth = 'none'
      graphic.style.margin = '0'
      paper.append(graphic)
    }
    svg.setAttribute('viewBox', '0 0 1000 ' + 1000 / ratio())
    paper.append(svg)
    renderMarks()
    layout()
    toolState()
    scroll.scrollLeft = scroll.scrollTop = 0
  }
  function savePad() {
    if (!record) return
    save()
    const toggle = document.querySelector('.pad-open')
    if (toggle) toggle.outerHTML = padButton(currentQ())
  }
  function changeZoom(value) {
    const x = (scroll.scrollLeft + scroll.clientWidth / 2 - 10) / viewport.clientWidth
    const y = (scroll.scrollTop + scroll.clientHeight / 2 - 10) / viewport.clientHeight
    zoom = Math.max(1, Math.min(4, value))
    layout()
    scroll.scrollLeft = viewport.clientWidth * x - scroll.clientWidth / 2 + 10
    scroll.scrollTop = viewport.clientHeight * y - scroll.clientHeight / 2 + 10
  }
  for (const b of modal.querySelectorAll('[data-tool]'))
    b.onclick = () => {
      const action = b.dataset.tool
      const strokes = sheets[mode],
        history = undone[mode]
      if (action === 'grid' || action === 'figure') {
        mode = action
        pen = 0
        display()
        return
      }
      if (action === 'fit') changeZoom(1)
      if (action === 'in') changeZoom(zoom + 0.5)
      if (action === 'out') changeZoom(zoom - 0.5)
      if (action === 'move') pen = -1
      if (action.startsWith('ink')) pen = +action.slice(-1)
      if (action === 'undo' || action === 'redo' || action === 'clear') {
        if (action === 'clear') history.push(strokes.splice(0))
        if (action === 'undo' && strokes.length) history.push([strokes.pop()])
        if (action === 'redo' && history.length) strokes.push(...history.pop())
        renderMarks()
        savePad()
      }
      toolState()
    }
  const toPoint = (e) => {
    const box = paper.getBoundingClientRect()
    return [
      Math.round((1000 * (e.clientX - box.left)) / box.width),
      Math.round((1000 * (e.clientY - box.top)) / box.height),
    ].map((n) => Math.min(1000, Math.max(0, n)))
  }
  paper.onpointerdown = (e) => {
    if (pointer !== null || e.button !== 0) return
    if (pen >= 0 && sheets[mode].length >= 120) {
      $('paperHint').textContent = '这页草稿已满，撤销或清空后可继续。'
      return
    }
    e.preventDefault()
    paper.setPointerCapture(e.pointerId)
    pointer = e.pointerId
    if (pen < 0) {
      origin = [e.clientX + scroll.scrollLeft, e.clientY + scroll.scrollTop]
      return
    }
    stroke = toPoint(e)
    sheets[mode].push([pen, stroke])
    undone[mode] = []
    renderMarks()
  }
  paper.onpointermove = (e) => {
    if (pointer !== e.pointerId) return
    if (origin) {
      scroll.scrollLeft = origin[0] - e.clientX
      scroll.scrollTop = origin[1] - e.clientY
      return
    }
    if (!stroke || stroke.length >= 1600) return
    const [x, y] = toPoint(e)
    if (Math.hypot(x - stroke.at(-2), y - stroke.at(-1)) < 2) return
    stroke.push(x, y)
    const path = svg.lastElementChild.lastElementChild
    path.setAttribute('d', path.getAttribute('d') + 'L' + x + ' ' + y / ratio())
  }
  function finish(e) {
    if (pointer === null || pointer !== e.pointerId) return
    if (stroke) savePad()
    origin = stroke = pointer = null
  }
  paper.onpointerup = paper.onpointercancel = paper.onlostpointercapture = finish
  display()
  const resize = () => {
    if (paper.isConnected && modal.open) layout()
  }
  window.addEventListener('resize', resize)
  modal.addEventListener('close', () => window.removeEventListener('resize', resize), { once: true })
}
;
// inputs.js
'use strict'
function entry(run, q, out) {
  const draft = run.draft[q.key],
    saved = out ? ' disabled' : ''
  if (q.type === 'pick') {
    const strokes = run.ruledOut?.[q.key] || []
    return (
      '<div class="answer-intro"><b>' +
      (out ? '选项对照' : '选出一项') +
      '</b>' +
      (out ? '' : '<small>' + icon('strike', 15) + ' 可划去干扰项</small>') +
      '</div>' +
      '<div class="options" role="group" aria-label="选项">' +
      run.order[q.key]
        .map((a, i) => {
          const active = draft === a && !out?.skip,
            letter = 'ABCD'[i]
          const tone = out ? (a === 0 ? 'right' : active ? 'bad' : '') : active ? 'selected' : ''
          const excluded = !out && strokes.includes(a)
          return (
            '<div class="choice' +
            (excluded ? ' excluded' : '') +
            '">' +
            btn(
              '<span>' +
                letter +
                '</span><div>' +
                esc(q.ans[a]) +
                '</div>' +
                (tone === 'right' ? icon('check') : tone === 'bad' ? icon('x') : ''),
              'pick:' + a,
              'option ' + tone,
              'aria-pressed="' + active + '" aria-keyshortcuts="' + letter + ' ' + (i + 1) + '"' + saved
            ) +
            (!out
              ? btn(
                  icon('strike', 17),
                  'exclude:' + a,
                  'exclude',
                  'aria-pressed="' +
                    excluded +
                    '" aria-label="排除或恢复选项 ' +
                    letter +
                    '" title="排除或恢复选项 ' +
                    letter +
                    '"'
                )
              : '') +
            '</div>'
          )
        })
        .join('') +
      '</div>'
    )
  }
  if (q.type === 'number') {
    return (
      '<div class="numeric"><div class="answer-intro"><label for="answer"><b>填写数值</b></label><small>' +
      esc(
        q.rounding ||
          (q.unit === '%'
            ? '填百分号前的数'
            : q.unit?.startsWith('×')
              ? '只填系数'
              : q.unit
                ? '单位已标出'
                : '直接填数')
      ) +
      '</small></div><div class="value-slot"><input id="answer" type="text" autocapitalize="none" autocomplete="off" inputmode="decimal" maxlength="64" aria-describedby="numberHelp" placeholder="输入答案" value="' +
      esc(draft) +
      '" ' +
      saved +
      '>' +
      (q.unit ? '<span class="answer-unit">' + esc(q.unit) + '</span>' : '') +
      '</div>' +
      (!out
        ? '<div class="mathpad">' +
          btn('±', 'numkey:sign', '', 'aria-label="切换正负号"') +
          btn('a / b', 'numkey:fraction', '', 'aria-label="输入分数线"') +
          btn('×10<sup>n</sup>', 'numkey:power', '', 'aria-label="输入科学计数法"') +
          btn('清空', 'numkey:empty', 'clear-number') +
          '</div>'
        : '') +
      '<div id="numberHelp" aria-live="polite"></div></div>'
    )
  }
  const locked = run.revealed[q.key] || out
  let html =
    '<div class="written"><div class="answer-intro"><label for="answer"><b>' +
    (locked ? '你的作答' : '写下关键步骤') +
    '</b></label><small>' +
    (locked ? '已锁定' : '也可在纸上完成') +
    '</small></div>' +
    '<textarea id="answer" maxlength="1600" placeholder="' +
    (locked
      ? out?.skip
        ? '本题已跳过'
        : '请对照纸上的作答核对要点'
      : '写出依据、列式和结论，完成后逐点核对。') +
    '" ' +
    (locked ? 'readonly' : '') +
    '>' +
    esc(draft) +
    '</textarea>' +
    (!locked
      ? '<div class="writing-tip"><small id="charCount">' +
        (draft?.length || 0) +
        ' / 1600</small><small>提交后按得分点自评</small></div>'
      : '') +
    '</div>'
  if (locked) {
    const points = out?.points ?? run.marked?.[q.key] ?? []
    html +=
      '<div class="rubric"><div class="answer-intro"><strong>按得分点自评</strong><small id="pointCount">' +
      points.length +
      ' / ' +
      q.ans.points.length +
      '</small></div>' +
      '<p class="muted">只勾选已独立写出的步骤，等价解法也可计入。</p>' +
      q.ans.points
        .map(
          (p, i) =>
            '<label><input type="checkbox" name="point" value="' +
            i +
            '" ' +
            (points.includes(i) ? 'checked' : '') +
            saved +
            '><span>' +
            esc(p) +
            '</span></label>'
        )
        .join('') +
      '</div>'
  }
  return html
}
function updateChoices() {
  const r = currentRun(),
    q = currentQ()
  if (!r || r.results[q.key]) return
  for (const b of document.querySelectorAll('.options .choice')) {
    const opt = b.querySelector('.option'),
      off = b.querySelector('.exclude')
    const index = +opt.dataset.act.split(':')[1]
    const active = r.draft[q.key] === index
    const excluded = !!r.ruledOut?.[q.key]?.includes(index)
    opt.classList.toggle('selected', active)
    opt.setAttribute('aria-pressed', String(active))
    b.classList.toggle('excluded', excluded)
    off.setAttribute('aria-pressed', String(excluded))
  }
  save()
  if (r.deferred) refreshPaper()
}
handlers.pick = (a) => {
  const run = currentRun(),
    q = currentQ()
  if (run.results[q.key]) return
  if (run.ruledOut?.[q.key]) run.ruledOut[q.key] = run.ruledOut[q.key].filter((i) => i !== +a)
  run.draft[q.key] = +a
  updateChoices()
}
handlers.exclude = (a) => {
  const r = currentRun(),
    q = currentQ()
  if (r.results[q.key]) return
  r.ruledOut ??= {}
  const old = r.ruledOut[q.key] || []
  if (r.draft[q.key] === +a) delete r.draft[q.key]
  r.ruledOut[q.key] = old.includes(+a) ? old.filter((i) => i !== +a) : [...old, +a]
  updateChoices()
}
function numberMessage(q, submit = false) {
  const input = $('answer'),
    state = $('numberHelp')
  const text = input.value.trim(),
    n = parseNumber(text, q.unit)
  const showError = !Number.isFinite(n) && submit
  input.setAttribute('aria-invalid', String(showError))
  state.classList.toggle('input-error', showError)
  if (showError) state.textContent = '请输入有效数值，例如 0.25、1/4 或 2.5×10^-1。'
  else if (Number.isFinite(n) && q.rounding && Number.isFinite(reportedValue(q, n)))
    state.textContent = '按题意计为 ' + reportedValue(q, n).toFixed(q.decimals) + (q.unit ? ' ' + q.unit : '')
  else if (Number.isFinite(n) && /[\/⁄×*xX^eE]/.test(text))
    state.textContent = '读作 ' + Number(n.toPrecision(10)) + (q.unit ? ' ' + q.unit : '')
  else state.textContent = input.disabled ? '' : '支持小数、分数和科学计数法'
  return Number.isFinite(n)
}
handlers.numkey = (op) => {
  const input = $('answer')
  if (!input || input.disabled) return
  const before = input.value
  const a = input.selectionStart ?? before.length
  const b = input.selectionEnd ?? a
  if (op === 'empty') input.value = ''
  else if (op === 'sign') {
    const caret = Math.max(a, b)
    const prefix = before.slice(0, caret)
    const pos =
      Math.max(prefix.lastIndexOf('^'), prefix.toLowerCase().lastIndexOf('e'), prefix.lastIndexOf('/')) + 1
    const sign = before[pos]
    input.setRangeText(
      sign === '-' || sign === '−' ? '' : '-',
      pos,
      pos + (['+', '-', '−'].includes(sign) ? 1 : 0),
      'preserve'
    )
    if (caret === pos) input.setSelectionRange(pos + 1, pos + 1)
  } else {
    const text = op === 'fraction' ? '/' : '×10^'
    if (before.length - (b - a) + text.length > 64) return
    input.setRangeText(text, a, b, 'end')
  }
  input.focus({ preventScroll: true })
  input.dispatchEvent(new Event('input', { bubbles: true }))
}
function wireAnswers(run, q) {
  const key = q.key
  document.querySelectorAll('[name=point]').forEach(
    (box) =>
      (box.onchange = () => {
        run.marked ??= {}
        run.marked[key] = Array.from(document.querySelectorAll('[name=point]:checked'), (el) => +el.value)
        $('pointCount').textContent = run.marked[key].length + ' / ' + q.ans.points.length
        save()
      })
  )
  const input = $('answer')
  if (!input) return
  if (q.type === 'number') numberMessage(q)
  input.oninput = () => {
    run.draft[key] = input.value
    if (q.type === 'number') numberMessage(q)
    if ($('charCount')) $('charCount').textContent = input.value.length + ' / 1600'
    if (run.deferred) refreshPaper()
    save()
  }
}
document.addEventListener('keydown', (e) => {
  if (route !== 'run' || $('modal').open || e.isComposing || e.metaKey || e.ctrlKey || e.altKey || e.repeat)
    return
  if (e.target === $('answer') && e.target.tagName === 'INPUT' && e.key === 'Enter') {
    e.preventDefault()
    submit(false)
    return
  }
  if (e.target.closest('input,textarea,summary,select,a')) return
  const key = e.key.toUpperCase()
  if (/^[1-4A-D]$/.test(key)) {
    const i = 'ABCD'.includes(key) ? 'ABCD'.indexOf(key) : Number(key) - 1
    const row = document.querySelectorAll('.choice')[i]
    if (!row) return
    e.preventDefault()
    row.querySelector(e.shiftKey ? '.exclude' : '.option')?.click()
    return
  }
  if (e.key === 'Enter' && (!e.target.closest('button') || e.target.closest('.option.selected'))) {
    e.preventDefault()
    document.querySelector('.answerbar .primary')?.click()
  }
})
;
// practice.js
'use strict'
const modeNames = {
  chain: '跨章串联',
  lesson: '分阶训练',
  diagnostic: '入岛诊断',
  chapter: '章节测试',
  stage: '阶段复习',
  one: '一轮复习',
  two: '二轮复习',
  wrong: '错题订正',
  due: '到期回顾',
  favorite: '收藏训练',
  custom: '教师练习',
}
const errTypes = ['审题遗漏', '知识遗忘', '选错方法', '条件判断', '计算或单位', '表达不全']
let pendingStart = null,
  activeClock = null
const elapsed = (n) => Math.floor(n / 60) + ':' + String(Math.floor(n % 60)).padStart(2, '0')
function start(qs, mode, name, limit = 0, scope = null, delayed = mode === 'two') {
  if (!qs.length) {
    toast('当前范围没有题目，请换一个范围。')
    return
  }
  const keys = [...new Set(qs.map((q) => q.key))]
  const run = currentRun()
  if (
    run?.mode === mode &&
    !!run.deferred === !!delayed &&
    (run.limit || 0) === limit &&
    JSON.stringify(run.keys) === JSON.stringify(keys)
  ) {
    jump('run')
    return
  }
  pendingStart = { keys, mode, name: name || modeNames[mode], limit, scope }
  if (delayed) pendingStart.deferred = { flagged: {}, onPaper: {}, assessed: {}, duration: null }
  if (run) {
    pop(
      '还有一组训练未完成',
      '<p>正在进行「' +
        esc(run.name) +
        '」。开始新训练将替换本组进度，已提交的答题记录会保留。</p><div class="actions">' +
        action('继续上一组', 'resume') +
        btn('开始新训练', 'replace', 'btn') +
        '</div>'
    )
  } else handlers.replace()
}
handlers.replace = () => {
  if (!pendingStart) return
  const run = (db.runs[ss()] = {
    ...pendingStart,
    index: 0,
    results: {},
    help: {},
    draft: {},
    order: {},
    time: {},
    revealed: {},
    start: Date.now(),
  })
  pendingStart = null
  if (run.mode === 'diagnostic' && run.scope) db.scope[ss()] = run.scope
  run.keys.forEach((k) => {
    const q = questions[k]
    if (q.type === 'pick') run.order[k] = shuffle(q.ans.map((a, i) => i))
  })
  if (run.mode === 'lesson') db.last[ss()] = questions[run.keys[0]].s.id
  save()
  jump('run')
}
handlers.resume = () => jump('run')
handlers.learn = (id) => {
  const s = bySkill[id]
  if (s) start(s.qs, s.custom ? 'custom' : 'lesson', s.name)
}
handlers.leave = () => {
  pauseTime()
  save()
  jump('home')
}
function pauseTime() {
  if (!activeClock) return
  const { run, key, at } = activeClock
  run.time[key] = (run.time[key] || 0) + (Date.now() - at) / 1000
  activeClock = null
}
function startClock() {
  const run = currentRun()
  if (!run || route !== 'run' || document.hidden || freezeRun(run)) return
  const key = run.keys[run.index]
  if (!run.results[key] && !activeClock) activeClock = { run, key, at: Date.now() }
}
function showTime() {
  const run = currentRun(),
    clock = $('clock')
  if (!clock || !run) return
  const key = run.keys[run.index],
    sec = (run.time[key] || 0) + (activeClock ? (Date.now() - activeClock.at) / 1000 : 0)
  if (freezeRun(run)) {
    clock.textContent = '用时 ' + elapsed(run.deferred.duration)
    return
  }
  let text = elapsed(sec)
  if (run.limit) {
    const total = Math.floor((Date.now() - run.start) / 1000)
    text = total > run.limit ? '超时 ' + elapsed(total - run.limit) : '剩余 ' + elapsed(run.limit - total)
  }
  clock.textContent = text
}
setInterval(showTime, 500)
window.addEventListener('pagehide', () => {
  if (route === 'run') {
    pauseTime()
    save()
  }
})
window.addEventListener('pageshow', startClock)
document.addEventListener('visibilitychange', () => {
  if (route !== 'run') return
  if (document.hidden) {
    pauseTime()
    save()
  } else startClock()
})
function currentQ() {
  const run = currentRun()
  return questions[run.keys[run.index]]
}
function correction(q) {
  return (
    '<div class="reason"><p>记录这次卡住的原因</p><div class="actions">' +
    errTypes
      .map((t, i) =>
        btn(
          t,
          'error:' + q.key + ':' + i,
          stat(q).error === t ? 'selected' : '',
          'aria-pressed="' + (stat(q).error === t) + '"'
        )
      )
      .join('') +
    '</div></div>'
  )
}
handlers.error = (key, i, el) => {
  const reason = stat(questions[key]).error === errTypes[i] ? '' : errTypes[i]
  db.answers[key].error = reason
  const pending = currentRun()?.results[key]
  if (pending) pending.reason = reason
  save()
  el.closest('.reason').outerHTML = correction(questions[key])
  if (route === 'errors') updateNotebookReason(questions[key])
}
function answerText(q) {
  if (q.type === 'pick') return esc(q.ans[0])
  if (q.type === 'written')
    return '<ol>' + q.ans.points.map((p) => '<li>' + esc(p) + '</li>').join('') + '</ol>'
  return esc(q.ans) + (q.unit ? ' ' + esc(q.unit) : '')
}
function diagram(q) {
  return q.s.sub === 'P'
    ? physicsFig(q) || drawPhysics(q) || physicsSupplement(q)
    : chemistryFig(q) || drawChemistry(q) || chemistrySupplement(q)
}
function label(q) {
  return { pick: '单项选择', number: '数值填空', written: '纸笔作答' }[q.type]
}
function journeySteps(run) {
  const lesson = run.mode === 'lesson'
  return (
    '<div class="steps ' +
    (lesson ? 'ladder' : '') +
    '" role="group" aria-label="题目导航">' +
    run.keys
      .map((k, j) => {
        const completed = run.results[k],
          active = j === run.index
        const result = completed ? (completed.ok && !completed.help ? 'pass' : 'retry') : ''
        const label =
          '第 ' +
          (j + 1) +
          ' 题' +
          (lesson ? '，' + stages[j] : '') +
          (result === 'pass' ? '，独立完成' : result ? '，待补练' : '，未作答')
        const picture =
          result === 'pass'
            ? icon('check', 16)
            : result === 'retry'
              ? icon('repeat', 15)
              : lesson && active
                ? pixelArt('player', 30)
                : j + 1
        return btn(
          '<span>' + picture + '</span>' + (lesson ? stages[j] : ''),
          'item:' + j,
          (active ? 'active ' : '') + result,
          'aria-label="' + label + '"' + (active ? ' aria-current="step"' : '')
        )
      })
      .join('') +
    '</div>'
  )
}
function workHeading(run, q, blind) {
  const s = q.s,
    lesson = run.mode === 'lesson'
  const topic = lesson ? s.ch.title : blind ? '独立作答' : s.name
  return (
    '<div class="worktop"><div class="work-title">' +
    pixelArt(blind ? (run.mode === 'diagnostic' ? 'compass' : 'pencil') : s.code, 48) +
    '<div><small>' +
    subjects[ss()] +
    '　/　' +
    esc(topic) +
    '</small><h1>' +
    esc(run.name) +
    '</h1></div></div>' +
    '<div class="timer">' +
    icon('time', 17) +
    '<span id="clock"></span></div></div>'
  )
}
function promptView(run, q) {
  const index = run.index
  return (
    '<div class="prompt-side"><div class="between flex"><div class="eyebrow">' +
    String(index + 1).padStart(2, '0') +
    ' / ' +
    run.keys.length +
    '　' +
    label(q) +
    '</div>' +
    '<div class="flex marking">' +
    padButton(q) +
    star(q) +
    '</div></div><h2 class="stem">' +
    esc(q.text) +
    '</h2>' +
    figureFrame(diagram(q), '放大题图与标注') +
    '</div>'
  )
}
function readyToSubmit(run, q, blind) {
  const key = q.key,
    view = run.revealed[key],
    help = run.help[key] || 0
  const available = !blind && !view
  return (
    (help
      ? '<aside class="help"><b>第一步</b>　' +
        esc(q.hint) +
        (help === 2 ? hintLesson(q.s) + principle(q.s) : '') +
        '</aside>'
      : '') +
    '<div class="answerbar"><div class="actions">' +
    (available && help < 2 ? btn(icon('bulb') + (help ? '看图解与原理' : '给个提示'), 'help', 'text') : '') +
    (!view ? btn('暂时不会', 'skip', 'text muted') : '') +
    '</div>' +
    action(q.type === 'written' ? (view ? '确认自评' : '核对步骤') : '提交答案', 'submit') +
    '</div>' +
    (available && !help
      ? '<small class="hintnote">使用提示后，本题会安排独立复测。</small>'
      : run.mode === 'diagnostic'
        ? '<small class="hintnote">跳过的题会进入补练，先按自己的思路作答。</small>'
        : '')
  )
}
function afterAnswer(run, q, out) {
  const s = q.s
  const isEnd = Object.keys(run.results).length === run.keys.length
  const feedback = out.ok
    ? out.help
      ? '在提示下完成'
      : '独立完成'
    : out.skip
      ? '已跳过，来看看思路'
      : '需要再练一次'
  return (
    '<section class="feedback ' +
    (!out.ok ? 'retry' : out.help ? 'assisted' : '') +
    '" id="feedback" role="status"><h3>' +
    pixelArt(out.ok && !out.help ? 'badge' : 'idea', 29) +
    feedback +
    '<small>' +
    elapsed(out.time) +
    '</small></h3>' +
    (q.type === 'number' ? '<p><b>正确数值</b>　' + answerText(q) + '</p>' : '') +
    '<p>' +
    esc(q.solution) +
    '</p></section>' +
    correctionGuide(q, out) +
    (!out.ok ? correction(q) : '') +
    '<details class="memo" ' +
    (!out.ok || q.level === 0 ? 'open' : '') +
    '><summary>原理与适用条件' +
    icon('down') +
    '</summary>' +
    principle(s) +
    (s.custom
      ? ''
      : '<details class="solution"><summary>' +
        icon('book', 16) +
        '展开知识图解' +
        icon('down', 15) +
        '</summary>' +
        hintLesson(s) +
        '</details>') +
    '</details><div class="answerbar"><div class="actions">' +
    journalButton(q.key) +
    (s.custom ? '' : btn(icon('book', 16) + '讲解与真题', 'go:lesson/' + s.id, 'text')) +
    (labFor(s) ? btn(icon('flask') + '去实验室', 'go:lab/' + labFor(s), 'text') : '') +
    '</div>' +
    action(isEnd ? '查看结果' : '下一题', isEnd ? 'finish' : 'next') +
    '</div>'
  )
}
pages.run = () => {
  const run = currentRun()
  if (!run || run.keys.some((k) => !questions[k])) {
    delete db.runs[ss()]
    jump('home', true)
    return
  }
  const q = currentQ(),
    out = run.results[q.key]
  if (run.deferred) return timedSession(run, q)
  const blind = ['two', 'diagnostic', 'chapter', 'stage'].includes(run.mode)
  const keyboard =
    q.type === 'pick' && !out
      ? '<div class="keys-tip"><kbd>A</kbd> – <kbd>' +
        'ABCD'[q.ans.length - 1] +
        '</kbd> 选答　 <kbd>Shift</kbd> + 字母排除　 <kbd>Enter</kbd> 提交</div>'
      : ''
  $('app').innerHTML =
    '<div class="work">' +
    workHeading(run, q, blind && !out) +
    journeySteps(run) +
    '<article class="surface question"><div class="solve-grid">' +
    promptView(run, q) +
    '<div class="answer-side">' +
    entry(run, q, out) +
    (!out ? readyToSubmit(run, q, blind) : '') +
    '</div></div>' +
    (out ? afterAnswer(run, q, out) : '') +
    '</article>' +
    keyboard +
    '</div>'
  wireAnswers(run, q)
  startClock()
  showTime()
}
handlers.item = (i) => {
  pauseTime()
  currentRun().index = +i
  save()
  render()
}
handlers.next = () => {
  const run = currentRun()
  let i = run.index
  for (let n = 0; n < run.keys.length; n++) {
    i = (i + 1) % run.keys.length
    if (!run.results[run.keys[i]]) return handlers.item(i)
  }
  handlers.finish()
}
handlers.help = () => {
  const r = currentRun(),
    k = currentQ().key
  r.help[k] = (r.help[k] || 0) + 1
  save()
  render(false)
  document.querySelector('.help').scrollIntoView({ block: 'nearest' })
}
handlers.skip = () => submit(true)
handlers.submit = () => submit(false)
function submit(skipped) {
  const run = currentRun(),
    q = currentQ(),
    key = q.key
  if (run.results[key]) return
  if (run.deferred) return handlers.paperNext()
  let a = run.draft[key]
  if (!skipped) {
    if (q.type === 'pick' && a == null) {
      toast('请先选择一个答案')
      return
    }
    if (q.type === 'number' && !numberMessage(q, true)) {
      $('answer').focus()
      return
    }
    if (q.type === 'written') {
      if (!run.revealed[key]) {
        run.revealed[key] = true
        save()
        render(false)
        document.querySelector('.rubric').scrollIntoView({ block: 'nearest' })
        return
      }
      a = Array.from(document.querySelectorAll('[name=point]:checked'), (e) => +e.value)
    }
  }
  pauseTime()
  storeAnswer(run, q, skipped, a)
  save()
  render(false)
  $('feedback').scrollIntoView({ block: 'nearest' })
}
function storeAnswer(run, q, skipped, a) {
  const key = q.key
  if (run.results[key]) return
  const help = !!run.help[key],
    ok = !skipped && grade(q, a),
    time = Math.round(run.time[key] || 0)
  run.results[key] = {
    attempt: (stat(q).attempts || 0) + 1,
    ok,
    help,
    time,
    points: q.type === 'written' && !skipped ? a : [],
    skip: skipped,
    response: skipped ? '' : String(q.type === 'pick' ? q.ans[a] : run.draft[key] || '').slice(0, 1600),
  }
  record(q, ok, help, time, run.mode, run.results[key])
}
handlers.finish = () => {
  const r = currentRun()
  if (Object.keys(r.results).length !== r.keys.length) return
  const weak = [
    ...new Set(r.keys.filter((k) => !r.results[k].ok || r.results[k].help).map((k) => questions[k].s.id)),
  ]
  if (r.mode === 'diagnostic') {
    db.focus ??= {}
    db.focus[ss()] = weak
  }
  let date = Date.now()
  while (db.reports.some((report) => report.date === date)) date++
  db.reports.unshift({
    name: r.name,
    sub: ss(),
    mode: r.mode,
    keys: r.keys,
    results: r.results,
    date,
    order: r.order,
    weak,
    limit: r.limit,
    scope: r.scope,
    duration: r.deferred?.duration ?? Math.round((Date.now() - r.start) / 1000),
    flags: r.deferred ? Object.keys(r.deferred.flagged).filter((k) => r.deferred.flagged[k]) : [],
    delayed: !!r.deferred,
  })
  db.reports = db.reports.slice(0, 50)
  delete db.runs[ss()]
  save()
  jump('result/' + db.reports[0].date, true)
}
handlers.redo = (id) => {
  const r = db.reports.find((v) => v.date == id)
  start(
    r.keys
      .filter((k) => !r.results[k].ok || r.results[k].help)
      .map((k) => questions[k])
      .filter(Boolean),
    'wrong'
  )
}
function correctionGuide(q, out) {
  const guide = repairView(q, out)
  if (!guide) return ''
  const [first, ...rest] = guide.rows.filter((row) => row.focus)
  const other = [...rest, ...guide.rows.filter((row) => !row.focus)]
  const header = first
    ? `<div class="answer-guidance"><b>${esc(guide.match)}${q.type === 'written' ? ' · ' + esc(first.label) : ''}</b><p>${esc(first.text)}</p></div>`
    : ''
  if (!other.length) return header
  const title = q.type === 'pick' && first ? '看看其他干扰项' : guide.title
  return (
    header +
    `<details class="other-errors"><summary>${icon('search', 15)}${esc(title)}${icon('down', 14)}</summary>
     <dl>${other.map((row) => `<div class="${row.focus ? 'missed' : ''}"><dt>${esc(row.label)}${row.focus ? ' · 需补充' : ''}</dt><dd>${esc(row.text)}</dd></div>`).join('')}</dl>
   </details>`
  )
}
;
// timed.js
'use strict'
// In a timed run there is no grading event until the whole paper is locked.
// Written work is then compared to a rubric, with the examination clock stopped.
function validDeferred(run) {
  const d = run.deferred
  if (!d) return true
  if (!['two', 'stage', 'chapter'].includes(run.mode)) return false
  const flags = (x) =>
    x &&
    typeof x === 'object' &&
    !Array.isArray(x) &&
    Object.keys(x).every((k) => run.keys.includes(k) && typeof x[k] === 'boolean')
  return (
    flags(d.flagged) &&
    flags(d.onPaper) &&
    flags(d.assessed) &&
    (d.duration === null || (Number.isSafeInteger(d.duration) && d.duration >= 0))
  )
}
function paperState(run, key) {
  const q = questions[key],
    v = run.draft[key]
  if (q.type === 'pick') return q.ans[v] !== undefined ? 'answered' : 'blank'
  if (q.type === 'written') return String(v ?? '').trim() || run.deferred.onPaper[key] ? 'answered' : 'blank'
  if (!String(v ?? '').trim()) return 'blank'
  return Number.isFinite(parseNumber(v, q.unit)) ? 'answered' : 'invalid'
}
function paperOverview(run) {
  const rows = run.keys.map((key, i) => ({
    key,
    i,
    state: paperState(run, key),
    flagged: !!run.deferred.flagged[key],
  }))
  const count = (state) => rows.filter((r) => r.state === state).length
  const flags = rows.filter((r) => r.flagged).length
  const total = rows.length
  return { rows, answered: count('answered'), blank: count('blank'), invalid: count('invalid'), flags, total }
}
function timedNav(run, inside = false) {
  const summary = paperOverview(run)
  const full = inside || run.deferred.duration === null
  const rows = summary.rows.filter(
    ({ key }) => full || (questions[key].type === 'written' && paperState(run, key) === 'answered')
  )
  const labels = { blank: '未答', invalid: '格式待检查', answered: '已作答' }
  return `<div class="timed-steps" role="group" aria-label="${full ? '试卷' : '自评'}题目导航">${rows
    .map(({ key, i, state, flagged }) => {
      const active = i === run.index
      const caption = full
        ? labels[state] + (flagged ? '，已标记' : '')
        : run.deferred.assessed[key]
          ? '已自评'
          : '待自评'
      return btn(
        `${i + 1}${full && flagged ? '<i></i>' : ''}`,
        'paperItem:' + i,
        (full ? state : run.deferred.assessed[key] ? 'answered' : 'blank') +
          (active && !inside ? ' active' : ''),
        `aria-label="第 ${i + 1} 题，${caption}" ${active && !inside ? 'aria-current="step"' : ''}`
      )
    })
    .join('')}</div>`
}
function refreshPaper() {
  const run = currentRun(),
    bar = $('timedBar')
  if (!bar || !run?.deferred) return
  const d = run.deferred
  bar.innerHTML = timedNav(run)
  if (d.duration !== null) return
  const summary = paperOverview(run)
  $('examProgress').textContent =
    `已答 ${summary.answered} / ${summary.total}${summary.invalid ? '　格式待查 ' + summary.invalid : ''}${summary.flags ? '　标记 ' + summary.flags : ''}`
  const mark = $('flagCurrent')
  mark.setAttribute('aria-pressed', d.flagged[currentQ().key] ? 'true' : 'false')
  mark.innerHTML = icon('flag', 16) + (d.flagged[currentQ().key] ? '已标记' : '标记')
}
function freezeRun(run) {
  return run?.deferred && run.deferred.duration !== null
}
function timedSession(run, q) {
  const { index, keys, deferred: d } = run
  const review = freezeRun(run),
    key = q.key
  const last = index === keys.length - 1
  const waiting = review
    ? keys.filter(
        (k) => questions[k].type === 'written' && paperState(run, k) === 'answered' && !d.assessed[k]
      )
    : []
  const lastMark = waiting.every((k) => k === key)
  const onPaper =
    q.type === 'written' && !review
      ? `<label class="toggle on-paper"><input id="onPaper" type="checkbox" ${d.onPaper[key] ? 'checked' : ''}>这题已在纸上完成</label>`
      : ''
  const actions = review
    ? `<div class="answerbar">
   <span class="muted">剩 ${waiting.length} 题待核对</span>
   ${action(lastMark ? '确认并看结果' : '确认，核对下一题', 'scoreWritten')}</div>`
    : `<div class="answerbar timed-controls">
    <div class="actions"><button type="button" class="text" id="flagCurrent" data-act="paperFlag"></button>
     ${index ? btn('上一题', 'paperItem:' + (index - 1), 'text') : ''}
    </div>
    ${action(last ? '检查并交卷' : '下一题', 'paperNext')}</div>`
  $('app').innerHTML = `<div class="work">
   ${workHeading(run, q, true)}
   <div class="timed-head">
    <div><b>${review ? '核对纸笔题' : '整卷作答'}</b><span id="examProgress">${review ? '答题已结束，计时已停止' : ''}</span></div>
    ${!review ? btn(icon('sheet', 16) + '检查与交卷', 'paperCheck', 'text') : ''}
   </div>
   <div id="timedBar"></div>
   <article class="surface question"><div class="solve-grid">
     ${promptView(run, q)}
     <div class="answer-side">${entry(run, q)}${onPaper}${actions}</div>
   </div></article>
   <p class="paper-tip">${review ? '已锁定交卷时的答案。按自己实际写出的步骤勾选，全部核对后查看解析。' : '点题号可返回修改，橙色角标表示待检查。交卷前不显示答案。' + (run.limit ? '保存退出后仍会计时，超时可以继续。' : '')}</p></div>`
  wireAnswers(run, q)
  const checkbox = $('onPaper')
  if (checkbox)
    checkbox.onchange = () => {
      d.onPaper[key] = checkbox.checked
      save()
      refreshPaper()
    }
  refreshPaper()
  if (!review) startClock()
  showTime()
}
handlers.paperItem = (n) => {
  const run = currentRun(),
    key = run?.keys[n]
  if (!run?.deferred || !key) return
  if (freezeRun(run) && (questions[key].type !== 'written' || paperState(run, key) !== 'answered')) return
  handlers.item(n)
  if (paperState(run, key) === 'invalid') numberMessage(currentQ(), true)
}
handlers.paperFlag = () => {
  const r = currentRun(),
    k = currentQ().key
  if (freezeRun(r)) return
  r.deferred.flagged[k] = !r.deferred.flagged[k]
  save()
  refreshPaper()
}
handlers.paperNext = () => {
  const run = currentRun(),
    q = currentQ()
  if (freezeRun(run)) return
  if (paperState(run, q.key) === 'invalid') {
    numberMessage(q, true)
    $('answer').focus()
    return
  }
  if (run.index < run.keys.length - 1) handlers.paperItem(run.index + 1)
  else handlers.paperCheck()
}
handlers.paperCheck = () => {
  const run = currentRun()
  if (!run?.deferred || freezeRun(run)) return
  const { rows, invalid, blank, flags, answered, total } = paperOverview(run)
  const problems = rows.filter((r) => r.state === 'invalid')
  const check = problems[0] || rows.find((r) => r.state === 'blank') || rows.find((r) => r.flagged)
  const summary = invalid
    ? '第 ' + problems.map((r) => r.i + 1).join('、') + ' 题的数值格式有误。请先修改或清空。'
    : (blank ? `还有 ${blank} 题未答，交卷后按跳过记录。` : '已填写全部题目。') +
      (flags ? `另有 ${flags} 题带标记。` : '')
  pop(
    '检查与交卷',
    `<div class="handover">
   <div class="delivery-score"><b>${answered} / ${total}</b><span>已作答</span></div>
   ${timedNav(run, true)}
   <p>${summary}</p>
   <small>点击题号返回对应题目。交卷后答案锁定，纸笔题按得分点自评，自评不占答题时间。</small>
   <div class="actions">${check ? btn('回到第 ' + (check.i + 1) + ' 题', 'paperItem:' + check.i, 'btn') : btn('再检查一下', 'close', 'btn')}
   ${invalid ? '' : action('确认交卷', 'paperSubmit', 'check')}</div>
 </div>`
  )
}
handlers.paperSubmit = () => {
  const run = currentRun()
  if (!run?.deferred || freezeRun(run)) return
  const { rows, invalid } = paperOverview(run)
  if (invalid) return handlers.paperCheck()
  pauseTime()
  const d = run.deferred
  d.duration = Math.max(0, Math.round((Date.now() - run.start) / 1000))
  const mark = rows.filter((r) => questions[r.key].type === 'written' && r.state === 'answered')
  if (!mark.length) return finishPaper(run)
  for (const r of mark) run.revealed[r.key] = true
  run.index = mark[0].i
  save()
  render()
}
handlers.scoreWritten = () => {
  const run = currentRun(),
    q = currentQ()
  if (!freezeRun(run) || q.type !== 'written') return
  run.deferred.assessed[q.key] = true
  const next = run.keys.findIndex((k) => run.revealed[k] && !run.deferred.assessed[k])
  if (next < 0) return finishPaper(run)
  handlers.paperItem(next)
}
function finishPaper(run) {
  if (!freezeRun(run)) return
  for (const key of run.keys) {
    const q = questions[key],
      skipped = paperState(run, key) !== 'answered'
    const value = q.type === 'written' ? run.marked?.[key] || [] : run.draft[key]
    storeAnswer(run, q, skipped, value)
  }
  handlers.finish()
}
;
// links.js
'use strict'
// Each sequence crosses a chapter boundary. Select one multi-step problem for each decision.
const links = [
  [
    '从受力到分段运动',
    '摩擦方向看相对滑动，过程终点比较同速位置与物体边界。最后核对系统的热量。',
    'P03-2 P04-3 P04-4 P08-4',
  ],
  [
    '从刹车到碰撞后滑行',
    '先确定相遇前的速度。短暂碰撞看外力冲量，后续滑行看合力做功。',
    'P02-2 P14-1 P14-2 P31-1',
  ],
  [
    '滑道、圆弧与落点',
    '先用功能关系算速度，沿半径找离轨条件，最后用两个方向共用的时间求落点。',
    'P08-3 P06-2 P05-2 P31-3',
  ],
  ['万有引力与能量', '先分清匀速圆周和变轨过程，比较不同轨道的速度、周期与能量。', 'P06-1 P07-1 P07-2 P08-2'],
  [
    '电场加速与有界磁场',
    '电场做功改速率，磁场改变方向。在交界处把同一速度交给下一段。',
    'P10-1 P10-3 P18-2 P32-1',
  ],
  [
    '切割磁感线的导体棒',
    '依次追踪磁通量、回路电流、安培力和能量。双棒要分别画受力图。',
    'P13-1 P18-1 P19-2 P32-2',
  ],
  [
    '电学读图与测量',
    '还原真实电路，看清电表测了谁的电压，再判断斜率、截距的物理意义。',
    'P11-3 P12-3 P22-1 P33-2',
  ],
  [
    '振动、传播与波形',
    '先看横轴是时刻还是位置。用质点运动判断传播方向，再排查整周期多解。',
    'P15-1 P16-1 P16-2',
  ],
  [
    '活塞与热力学',
    '受力决定压强，几何关系给体积。分段列状态方程后，用内能变化核对做功和热量。',
    'P03-3 P24-1 P24-2 P25-1',
  ],
  [
    '光、电与微观能量',
    '区分能级差、单个光子的能量和电子最大初动能，最后用电压检验。',
    'P13-2 P26-1 P26-2 P10-1',
  ],
  [
    '从离子反应到流程除杂',
    '先列出杂质和目标离子。用溶度积圈出可用条件，再检查滤液中带入的杂质。',
    'C01-2 C08-1 C11-5 C24-2',
  ],
  [
    '氧化还原与滴定换算',
    '标变价元素，沿电子转移关系追溯待测量，最后处理分取比例和误差。',
    'C01-4 C03-1 C02-5 C25-2',
  ],
  [
    '反应原理与生产条件',
    '先分清热效应、反应速率和平衡限度，再判断改变温压是否真的改善目标。',
    'C09-2 C10-2 C10-3 C26-2',
  ],
  [
    '滴定曲线与微粒守恒',
    '找出反应前、恰好反应和过量区。先定性列物种，再用电荷和物料关系定量。',
    'C01-3 C11-1 C11-3 C11-4',
  ],
  [
    '电化学装置与离子膜',
    '从价态变化定电极，外电路追电子，内电路查电荷平衡，计算时核对效率。',
    'C01-4 C06-2 C12-2 C12-3',
  ],
  [
    '从元素位置到分子性质',
    '先排电子，再看成键和孤电子对。空间构型决定偶极能否抵消。',
    'C04-2 C13-1 C14-1 C14-3',
  ],
  [
    '晶胞、密度与缺陷',
    '先用边界均摊计数，把密度换成晶胞质量，再用电中性检查离子价态。',
    'C02-3 C15-2 C15-3 C26-1',
  ],
  [
    '从谱图到合成路线',
    '先确定分子式与等效氢，再判断官能团和反应位置，最后用碳数排除错误路线。',
    'C16-1 C16-2 C18-3 C18-5',
  ],
  ['酯、聚合物与水解', '先找能水解的键，再看产物能否继续耗碱。聚合物还要检查端基。', 'C07-2 C18-4 C20-2'],
  ['气体定量与实验误差', '从气体的量追到反应物，再检验净化、吸收和称量的偏差方向。', 'C02-4 C05-2 C25-1'],
].map(([name, how, ids], i) => ({ name, how, ids: ids.split(' '), i, sub: ids[0] }))
function bridge(s) {
  const path =
    links.find((l) => l.ids.includes(s.id)) ||
    links.find((l) => l.ids.some((k) => k.startsWith(s.code + '-')))
  if (!path) return ''
  return (
    '<div class="surface pane sect"><div class="eyebrow">跨章串联</div><h3>' +
    path.name +
    '</h3><p class="muted ruletext">' +
    path.how +
    '</p>' +
    btn('串起来练 ' + path.ids.length + ' 题' + icon('arrow'), 'chain:' + path.i, 'text') +
    '</div>'
  )
}
function pathsPane() {
  return (
    '<section class="sect">' +
    cardsHeader('跨章串联') +
    links
      .filter((l) => l.sub === ss())
      .map(
        (l) =>
          '<details class="surface recap"><summary><span>' +
          l.name +
          '</span><small>' +
          l.ids.length +
          ' 题</small>' +
          icon('down', 16) +
          '</summary><p>' +
          l.how +
          '</p><ol>' +
          l.ids.map((k) => '<li>' + esc(bySkill[k].name) + '</li>').join('') +
          '</ol>' +
          btn('开始串联' + icon('arrow'), 'chain:' + l.i, 'text') +
          '</details>'
      )
      .join('') +
    '</section>'
  )
}
handlers.chain = (i) => {
  const l = links[i]
  const qs = l.ids.map((id, j) => {
    const s = bySkill[id],
      a = s.qs[j === l.ids.length - 1 ? 3 : 2]
    return won(a) ? s.qs[a.level === 3 ? 2 : 3] : a
  })
  start(qs, 'chain', l.name)
}
;
// worksheets.js
'use strict'
// One stable order per worksheet. Re-opening the key can never reshuffle the letters.
function choiceList(q, order) {
  if (q.type !== 'pick') return ''
  return `<ol class="sheet-options" type="A">${order.map((i) => `<li>${esc(q.ans[i])}</li>`).join('')}</ol>`
}
function sheetOrder(q, r) {
  if (q.type !== 'pick') return []
  const choices = r?.order?.[q.key]
  if (
    Array.isArray(choices) &&
    choices.length === q.ans.length &&
    new Set(choices).size === choices.length &&
    choices.every((n) => Number.isInteger(n) && q.ans[n] !== undefined)
  )
    return choices
  const indices = q.ans.map((_, j) => j)
  if (!r) return shuffle(indices)
  // Earlier releases stored the answer text but no permutation. Rebuild a stable order for that report.
  let seed = r.date % 2147483647
  for (const c of q.key) seed = (seed * 31 + c.charCodeAt(0)) % 2147483647
  for (let i = indices.length - 1; i > 0; i--) {
    seed = (seed * 48271) % 2147483647
    const j = Math.abs(seed) % (i + 1)
    ;[indices[i], indices[j]] = [indices[j], indices[i]]
  }
  return indices
}
function worksheet(questions, title, includeAnswers = false, r = null) {
  const list = questions.filter(Boolean).map((q, i) => ({ q, n: i + 1, order: sheetOrder(q, r) }))
  if (!list.length) {
    toast('先选择题目。')
    return
  }
  const problems = list
    .map(
      ({ q, n, order }) => `<section class="sheet-item" data-number="${n}">
   <h3><b>${n}.</b> ${esc(q.text)}</h3>
   ${diagram(q)}
   ${q.type === 'pick' ? choiceList(q, order) : q.type === 'number' ? `<p class="number-gap">结果　________________　${esc(q.unit)}</p>` : '<div class="writing-area"></div>'}
   </section>`
    )
    .join('')
  const solutions = list
    .map(
      ({ q, n, order }) => `<section class="sheet-solution">
     <h3>${n}.　${esc(q.s.name)}</h3>
     <div class="sheet-answer">${q.type === 'pick' ? 'ABCD'[order.indexOf(0)] + '　' : ''}${answerText(q)}</div>
     <p>${esc(q.solution)}</p>
     <small>再检查　${esc(q.s.trap)}</small></section>`
    )
    .join('')
  const topic = subjects[ss()] + ' · ' + list.length + ' 题'
  function preview() {
    paperPreview(
      '纸笔练习',
      topic,
      `
      <h2>${esc(title)}</h2><p class="sheet-student">姓名　__________　　　　用时　__________　　　　独立完成　__________ 题</p>
      ${problems}
      ${includeAnswers ? `<div class="sheet-answers"><h2>参考答案与解析</h2>${solutions}</div>` : ''}`,
      `<label class="toggle"><input type="checkbox" id="includeKey" ${includeAnswers ? 'checked' : ''}>另附解析页</label>`
    )
    $('includeKey').onchange = (e) => {
      includeAnswers = e.target.checked
      preview()
      $('includeKey').focus({ preventScroll: true })
    }
  }
  preview()
}
handlers.printReport = (date, subset) => {
  const r = db.reports.find((x) => x.date == date && x.sub === ss())
  if (!r) return
  const selected = r.keys.filter((k) =>
    subset === 'marked' ? r.flags?.includes(k) : subset !== 'weak' || !r.results[k].ok || r.results[k].help
  )
  if (subset === 'duration') selected.sort((a, b) => r.results[b].time - r.results[a].time)
  worksheet(
    selected.map((k) => questions[k]),
    r.name + (subset === 'weak' ? ' · 订正练习' : subset === 'marked' ? ' · 标记题' : ''),
    false,
    r
  )
}
;
// notebook.js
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
  '来自变式、真题对读、灯塔和实验追问。重新判断正确后移出这里，四阶成绩单独计算。',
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
  String(text ?? '')
    .normalize('NFKC')
    .toLowerCase()
    .replace(/\s+/g, '')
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
      s = q?.s || bySkill[key]
    const code = lab?.[0] || s?.code
    if (!code || code[0] !== ss()) continue
    const kind = lab ? '实验结论' : q ? '解题笔记' : '课堂笔记'
    list.push({
      key,
      code,
      day,
      kind,
      text,
      title: lab ? lab[1] : s.name,
      clue: lab ? lab[2] : q ? q.text : s.lead,
      q,
      s,
      lab,
    })
  }
  return list.sort((a, b) => b.day - a.day)
}
function pendingChecks() {
  const list = pendingComparisons()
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
  const { chapter, filter, search } = notebook
  const needle = searchKey(search)
  return cards.filter((item) => {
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
        item.task?.setup,
        db.journal[item.key]?.text,
        item.q?.type === 'pick' ? item.q.ans.join(' ') : '',
      ].join(' ')
    ).includes(needle)
  })
}
const errList = () => (errorTab < 4 ? visibleCards().map((e) => e.q) : [])
function returnToSource(entry) {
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
   ${inNotes ? '' : `<div class="question-go">${action('重新作答', 'retry:' + q.key)}${journalButton(q.key)}</div>${quote}`}
   <details class="folio-check"><summary>${icon('eye', 16)}${focus ? '回看作答与解析' : '核对解析'}${icon('down', 16)}</summary>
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
     ${entry.lab ? btn('实验报告' + icon('sheet', 16), 'labReport:' + entry.key.split('-')[1], 'text') : btn('开始闯关' + icon('arrow', 16), 'learn:' + entry.key, 'text')}</div>`
   }`
    )
  return (
    head +
    `<div id="checkAgain">
   ${entry.task.setup ? `<p>${esc(entry.task.setup)}</p>` : ''}
   ${entry.pair ? pairedFigure(entry.pair, entry.i) : ''}<h3 class="probe-prompt">${esc(entry.task.prompt)}</h3>${probeOptions(entry.task, shuffle(entry.task.options.map((a, i) => i)))}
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
  if (errorTab !== 4) return
  const box = $('checkAgain')
  for (const b of box.querySelectorAll('[data-forecast]'))
    b.onclick = () => {
      const choice = +b.dataset.forecast
      if (item.pair) correctComparison(item.pair, item.i, choice)
      else if (item.index !== undefined) {
        const log = labLog(item.index)
        log.test = { choice, day: today(), tries: (log.test?.tries || 0) + 1 }
        save()
      } else probeRecord(changes[item.s.id], item.i, choice)
      const win = choice === item.task.key
      const reveal = box.querySelector('.forecast-reveal')
      const nextList = visibleCards()
      reveal.innerHTML =
        markForecast(box, item.task, choice) +
        `<div class="actions"><button class="btn" type="button">${win ? (nextList.length ? '下一道判断' : '完成辨析') : '再答一次'}${icon(win ? 'arrow' : 'repeat', 16)}</button></div>`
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
  if (!codes.has(st.chapter)) st.chapter = ''
  if (!categories.includes(st.filter)) st.filter = ''
  $('app').innerHTML = `${title('错题本', bookTips[errorTab])}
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
  <div id="library"></div>`
  showNotebookTabs()
  const apply = (key, value) => {
    st[key] = value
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
handlers.retry = (k) => start([questions[k]], 'wrong')
handlers.retryGroup = () => start(markedQuestions(), errorTab === 2 ? 'favorite' : 'wrong')
handlers.printBook = () => worksheet(markedQuestions(), bookTabs[errorTab][1] + ' · 重做题单')
;
// selection.js
'use strict'
const modeInfo = {
  stage: ['阶段复习', '按学校进度，混合概念、计算和变式。可以逐题核对，也可以交卷后再看答案。', 'calendar'],
  one: ['一轮复习', '同一考点先做基础题，再做进阶题。对照两题，找出仍能使用原方法的条件。', 'book'],
  two: ['二轮复习', '混排跨章和深入题，限时独立作答。交卷前可改答案，交卷后再核对纸笔题。', 'flag'],
}
function priorityFor(q, focus = 'balance') {
  const a = stat(q),
    s = q.s
  const wrong = missed(q),
    postponed = due(q),
    isTransfer = q.level === 4 && !a.attempts
  const obstacle = wrong ? 130 : a.help ? 75 : 0
  const overdue = postponed ? 48 + Math.min(32, Math.max(0, today() - (a.due ?? firstSeen(s) + 7))) : 0
  const evidence =
    (db.probes[s.id]?.weak ? 20 : 0) +
    (db.seen[s.id] === 1 ? 12 : 0) +
    (db.focus[ss()]?.includes(s.id) && !complete(s) ? 10 : 0)
  const fresh = !a.attempts ? (focus === 'fresh' ? 160 : 17) : a.day === today() && won(q) ? -20 : 0
  const exam = (focus === 'key' ? 0.84 : 0.32) * examScore(s)
  const base = obstacle + overdue + evidence + fresh + exam + (isTransfer && postponed ? 42 : 0)
  return base
}
function smart(qs, n, focus = 'balance') {
  const list = shuffle(qs).sort((a, b) => priorityFor(b, focus) - priorityFor(a, focus))
  const selected = [],
    covered = new Set()
  for (const q of list)
    if (!covered.has(q.s)) {
      covered.add(q.s)
      selected.push(q)
    }
  return [...selected, ...list.filter((q) => !selected.includes(q))].slice(0, n)
}
// Scope is a list of chapter objects. Never reach outside it to fill a paper.
function selectionPool(k, chs, focus = 'balance') {
  const all = chs.flatMap((c) => c.list).filter((s) => !s.custom)
  const list = all.filter((s) => focus !== 'key' || s.priority === 1)
  const filtered =
    focus === 'weak'
      ? list.filter(
          (s) =>
            s.qs.some((q) => missed(q) || stat(q).help) ||
            (s.transfer && (missed(s.transfer) || stat(s.transfer).help)) ||
            db.seen[s.id] === 1 ||
            db.probes[s.id]?.weak
        )
      : list
  const pool = filtered.flatMap((s) => s.qs)
  if (k === 'stage') return pool.filter((q) => q.level <= 2)
  if (k === 'one') return pool
  // Save the first encounter with the delayed problem until a whole week has passed.
  const transfer = filtered.map((s) => s.transfer).filter((q) => q && firstSeen(q.s) + 7 <= today())
  return [...pool.filter((q) => q.level >= 2), ...transfer]
}
function buildSelection(k, pool, limit, focus = 'balance', avoid = new Set()) {
  if (!pool.length) return []
  const count = Math.min(pool.length, limit)
  const priority = new Map(
    shuffle(pool).map((q) => [q, priorityFor(q, focus) + Math.random() * 6 - (avoid.has(q.key) ? 36 : 0)])
  )
  const top = (a, b) => priority.get(b) - priority.get(a)
  const unique = [...new Set(pool.map((q) => q.s))]
  if (k === 'one') {
    // Pair foundations and applications of the same idea. If there is only one model,
    // form its second non-overlapping pair before leaving any spaces empty.
    const batches = []
    for (const s of unique) {
      const low = pool.filter((t) => t.s === s && t.level <= 1).sort(top)
      const high = pool.filter((t) => t.s === s && t.level >= 2).sort(top)
      for (let j = 0; j < Math.min(low.length, high.length); j++) {
        const pair = [low[j], high[j]]
        batches.push({
          s,
          j,
          pair,
          score:
            Math.max(...pair.map((q) => priority.get(q))) +
            Math.min(...pair.map((q) => priority.get(q))) * 0.25,
        })
      }
    }
    return batches
      .sort((a, b) => a.j - b.j || b.score - a.score)
      .flatMap((e) => e.pair)
      .slice(0, count)
  }
  const result = [],
    byBook = new Map(),
    byChapter = new Map(),
    bySkill = new Map(),
    byType = new Map()
  const countOf = (map, key) => map.get(key) || 0
  const add = (map, key) => map.set(key, countOf(map, key) + 1)
  const used = new Set()
  for (let i = 0; i < count; i++) {
    const target = k === 'stage' ? [0, 1, 2, 1][i % 4] : [2, 3][i % 2]
    const merit = (q) => {
      const match = q.level === target || (target === 2 && q.level === 4)
      return (
        priority.get(q) +
        (match ? 37 : 0) -
        18 * countOf(byBook, q.s.ch.i) -
        39 * countOf(byChapter, q.s.code) -
        110 * countOf(bySkill, q.s.id) -
        12 * countOf(byType, q.type)
      )
    }
    const candidates = pool.filter((q) => !used.has(q))
    const next = candidates.reduce((a, b) => (merit(b) > merit(a) ? b : a))
    used.add(next)
    result.push(next)
    add(bySkill, next.s.id)
    add(byChapter, next.s.code)
    add(byBook, next.s.ch.i)
    add(byType, next.type)
  }
  return k === 'two' ? shuffle(result) : result
}
const courseChapters = () => Object.values(chapters).filter((ch) => ch.sub === ss())
function plannedChapters() {
  const scope = $('scope').value,
    available = courseChapters()
  if (scope === 'specific')
    return Array.from(
      $('chapterChoice').querySelectorAll('[data-select-chapter]:checked'),
      (el) => chapters[el.value]
    )
  if (scope === 'current') {
    const last = rangeEnd(ss(), currentScope())
    return available.filter((c) => c.code <= last)
  }
  if (scope === 'main') return mainChapters(ss())
  if (scope === 'comp') return available.filter((c) => c.book.startsWith('必修'))
  const code = $('pickChapter')?.value
  return available.filter((c) => c.i === +scope && (!code || c.code === code))
}
function poolFor(k) {
  return selectionPool(k, plannedChapters(), $('intent').value)
}
function selectionHome() {
  const available = courseChapters()
  const ch = available.filter((c) => String(c.i) === $('scope').value)
  if ($('scope').value === 'specific') {
    const learned = rangeEnd(ss(), currentScope())
    $('chapterChoice').innerHTML =
      `<details class="select-chapters" open><summary><span id="chapterLabel">勾选章节</span>${icon('down', 15)}</summary>
      <div class="chapter-shelf">${books[ss()]
        .map(
          ([title], i) => `<div><b>${esc(title)}</b>
       ${available
         .filter((c) => c.i === i)
         .map(
           (c) =>
             `<label class="toggle"><input type="checkbox" value="${c.code}" data-select-chapter ${learned === c.code ? 'checked' : ''}>${esc(c.title)}</label>`
         )
         .join('')}</div>`
        )
        .join('')}</div></details>`
  } else
    $('chapterChoice').innerHTML = ch.length
      ? `<label class="field">指定章节<select id="pickChapter">
      <option value="">整册</option>${ch.map((c) => `<option value="${c.code}">${esc(c.title)}</option>`).join('')}</select></label>`
      : ''
}
let previewPlan
function selectionSummary(k, qs) {
  if (!qs.length)
    return `<p role="status">${!plannedChapters().length ? '请至少勾选一章。' : '所选范围内没有匹配的考点。试试按薄弱与考频组卷。'}</p>`
  const models = new Set(qs.map((q) => q.s.id))
  const chapterCount = new Set(qs.map((q) => q.s.code)).size
  const types = ['pick', 'number', 'written']
    .map((type) => qs.filter((q) => q.type === type))
    .filter((group) => group.length)
  const need = qs.filter((q) => missed(q) || stat(q).help).length
  let note =
    k === 'one'
      ? `共 ${qs.length / 2} 对题，每对都从同一考点的基础题过渡到进阶题。`
      : k === 'two'
        ? '作答时隐藏考点，退出后继续计时，超时仍可完成。'
        : '交卷模式可在作答时标记和改答。'
  if (qs.length < +$('quantity').value) note = '已选入范围内全部可用题。' + note
  return `<div class="selection-head"><b>${qs.length} 题　·　${chapterCount} 章　·　${models.size} 个考点</b>
    ${btn(icon('repeat', 15) + '换一组', 'reshuffle:' + k, 'text')}</div>
    <p class="selection-types">${types.map((group) => `${label(group[0])} ${group.length}`).join('　')}${need ? '　需补练 ' + need : ''}</p>
    <p class="muted">${esc(note)}</p>`
}
function planSelection(mode, replace = false) {
  const ch = plannedChapters()
  if ($('chapterLabel')) $('chapterLabel').textContent = '已选 ' + ch.length + ' 章'
  const focus = $('intent').value
  const pool = selectionPool(mode, ch, focus)
  const last = replace ? previewPlan.qs : []
  const qs = buildSelection(mode, pool, +$('quantity').value, focus, new Set(last.map((q) => q.key)))
  if (replace && qs.length > 1 && qs.every((q, i) => q === last[i]))
    qs.push(...qs.splice(0, mode === 'one' ? 2 : 1))
  previewPlan = { mode, sub: ss(), qs }
  $('count').innerHTML = selectionSummary(mode, qs)
  for (const b of $('planActions').querySelectorAll('button')) b.disabled = !qs.length
}
handlers.reshuffle = (mode) => planSelection(mode, true)
handlers.config = (k) => {
  const [name, desc] = modeInfo[k]
  const range = rangeName(ss(), currentScope())
  const opts = [
    ['current', '当前进度 · ' + range],
    ['main', '全部主线'],
    ['comp', '全部必修'],
    ['specific', '自行勾选章节'],
    ...books[ss()].map(([b], i) => [String(i), b]),
  ]
  pop(
    name,
    `<div class="paper-config">
    <p>${esc(desc)}</p>
    <label class="field">复习范围<select id="scope">${opts.map(([v, b]) => `<option value="${v}" ${v === (k === 'stage' ? 'current' : 'main') ? 'selected' : ''}>${esc(b)}</option>`).join('')}</select></label>
    <div id="chapterChoice"></div>
    <label class="field">优先练什么<select id="intent">
      <option value="balance">按薄弱与考频</option>
      <option value="weak">只练薄弱考点</option>
      <option value="key">只练主攻考点</option>
      <option value="fresh">优先做没练过的题</option>
    </select></label>
    <div class="selection-amount">
      <label class="field">组卷数量<select id="quantity">${[4, 8, 12, 16, 20].map((n) => `<option value="${n}" ${n === 8 ? 'selected' : ''}>${n} 题</option>`).join('')}</select></label>
      ${
        k === 'two'
          ? `<label class="field">建议用时<select id="target">${[10, 20, 30, 40, 60, 75, 90].map((n) => `<option value="${60 * n}" ${n === 20 ? 'selected' : ''}>${n} 分钟</option>`).join('')}</select></label>`
          : k === 'stage'
            ? `<label class="field">反馈方式<select id="feedbackMode"><option value="step">逐题核对</option><option value="paper">整卷交卷</option></select></label>`
            : ''
      }
    </div>
    <div id="count" aria-live="polite"></div>
    <div class="actions" id="planActions">${btn(icon('sheet', 16) + '纸笔版', 'paperPlan:' + k, 'btn')}${action('开始复习', 'assemble:' + k)}</div>
   </div>`
  )
  $('modal').classList.add('plan-dialog')
  $('modal').querySelector('.paper-config').onchange = (e) => {
    if (e.target === $('scope')) selectionHome()
    if (e.target.id !== 'target' && e.target.id !== 'feedbackMode') planSelection(k)
  }
  planSelection(k)
}
handlers.assemble = (k) => {
  const qs = previewPlan?.sub === ss() && previewPlan?.mode === k ? previewPlan.qs : []
  if (!qs.length) return
  const delayed = k === 'two' || $('feedbackMode')?.value === 'paper'
  start(qs, k, modeNames[k], k === 'two' ? +$('target').value : 0, null, delayed)
}
handlers.paperPlan = (k) => {
  if (previewPlan?.mode === k && previewPlan?.sub === ss()) worksheet(previewPlan.qs, modeNames[k])
}
;
// review.js
'use strict'
function upcoming() {
  const qs = subQuestions(),
    group = new Map()
  for (const q of qs) {
    const d = stat(q).due ?? (q.level === 4 ? firstSeen(q.s) + 7 : Infinity)
    if (!Number.isFinite(d)) continue
    const days = Math.max(0, d - today())
    if (!group.has(days)) group.set(days, [])
    group.get(days).push(q)
  }
  return [...group.entries()].sort((a, b) => a[0] - b[0])
}
function weekQueue() {
  const solve = new Map(upcoming()),
    memory = recallSchedule()
  const result = []
  for (let d = 0; d <= 30; d++) {
    const qs = solve.get(d) || [],
      lesson = memory.get(d)?.lesson || [],
      exam = memory.get(d)?.exam || []
    const total = qs.length + lesson.length + exam.length
    const date = new Date((today() + d) * 86400000)
    result.push({ d, qs, lesson, exam, total, date })
  }
  return result
}
function weekDayLabel(day) {
  if (!day) return '今天'
  if (day === 1) return '明天'
  return '周' + '日一二三四五六'[new Date((today() + day) * 86400000).getUTCDay()]
}
function dayBar(queue) {
  const days = queue.slice(0, 7)
  const max = Math.max(1, ...days.map((d) => d.total))
  return `<div class="due-days" role="group" aria-label="未来七天复习安排">
  ${days
    .map(({ d, qs, lesson, exam, total, date }) => {
      const title = `${dayStamp(today() + d)}　练习 ${qs.length} 题，原理 ${lesson.length} 项，真题 ${exam.length} 项`
      return btn(
        `<small>${weekDayLabel(d)}</small>
    <span class="due-count">${total || '—'}</span>
    <div class="day-chart"><span style="height:${total ? Math.max(12, (total / max) * 100) : 0}%"><i style="height:${total ? ((lesson.length + exam.length) / total) * 100 : 0}%"></i></span></div>
    <small>${date.getUTCMonth() + 1}/${date.getUTCDate()}</small>`,
        'dayQueue:' + d,
        d === 0 ? 'today' : '',
        `title="${esc(title)}" aria-label="${esc(title)}"`
      )
    })
    .join('')}</div>
  <div class="chart-label"><span>练习题</span><span>口述回忆</span><small>数字为到期项数</small></div>`
}
function upcomingPanel(queue) {
  return `<section class="revision-calendar"><div class="rowhead">
   <h2>未来 7 天</h2>${btn('全部日程' + icon('right', 15), 'calendar', 'text')}</div>
   ${dayBar(queue)}</section>`
}
function todayReview(queue) {
  const run = currentRun()
  const { qs, lesson, exam } = queue[0],
    wrong = subQuestions().filter(missed)
  const checks = pendingChecks().length
  const transfer = qs.filter((q) => q.level === 4 && !stat(q).attempts).length
  const studied = hasStudied(),
    recall = lesson.length + exam.length
  let name = '',
    desc = '',
    call = ''
  if (run) {
    const count = run.deferred ? paperOverview(run).answered : Object.keys(run.results).length
    name = run.name
    desc = freezeRun(run)
      ? '交卷后的纸笔自评尚未完成。'
      : `已作答 ${count} / ${run.keys.length} 题。接着上次的进度完成本组。`
    call = action(freezeRun(run) ? '继续自评' : '继续训练', 'resume')
  } else if (qs.length) {
    name = `${qs.length} 题待回顾`
    desc =
      (transfer ? `含 ${transfer} 道一周后的迁移题。` : '') + '每组最多 8 题，先做曾经出错和用过提示的题。'
    call = action('开始回顾', 'due')
  } else if (recall) {
    name = `${recall} 项待回忆`
    desc =
      [lesson.length && `${lesson.length} 个原理`, exam.length && `${exam.length} 道真题的第一步`]
        .filter(Boolean)
        .join('、') + '。先遮住答案，独立复述依据。'
    call = action('开始回忆', 'sprintDue:' + (lesson.length ? 'lesson' : 'exam'))
  } else if (wrong.length) {
    name = `${wrong.length} 题待订正`
    desc = '今天的到期任务已清空。可以回看做错的题目，先检查最容易漏掉的条件。'
    call = action('去订正', 'go:errors')
  } else if (checks) {
    name = `${checks} 个判断待辨析`
    desc = '回到没判断对的变式或实验追问，找出条件改变后的关键差别。'
    call = action('继续辨析', 'go:errors/checks')
  } else if (studied) {
    name = '今天没有到期任务'
    const next = queue.find((t) => t.total)
    desc = next
      ? `下次回顾在 ${dayStamp(today() + next.d)}，预计 ${next.total} 项。现在可以继续学新课。`
      : '可以继续学新课，或按学校进度安排一次阶段复习。'
    call = action('继续学习', 'go:home')
  } else {
    name = '从一次短测开始'
    desc = '先确定学到哪里。完成 6 道短题后，根据作答情况安排第一组复习。'
    call = action('入岛诊断', 'diag')
  }
  const side =
    run && qs.length + recall
      ? btn('查看到期任务', 'dayQueue:0', 'text')
      : qs.length && recall
        ? btn('另有 ' + recall + ' 项回忆', 'dayQueue:0', 'text')
        : btn('如何排期', 'intervals', 'text')
  return `<section class="revision-priority"><div class="priority-label">${pixelArt('calendar', 27)}今天　·　${dayStamp(today())}</div>
     <h2>${esc(name)}</h2><p>${esc(desc)}</p>
     <div class="actions">${call}${side}</div></section>`
}
handlers.intervals = () =>
  pop(
    '复习怎么排',
    `
 <div class="interval-rule"><p>答题和回忆分开安排。每次复习后都会按最新结果更新时间。当天反复做对，间隔最多增加一次。</p>
 <div class="interval-sequence" aria-label="逐步拉开复习间隔">${[1, 3, 7, 14, 30].map((n, i) => `${i ? icon('right', 14) : ''}<b>${n} 天</b>`).join('')}</div>
 <h3>答题</h3><p>独立答对后，按上面的间隔回顾。做错、跳过或使用提示，次日再练。首次做过某关的训练题满 7 天后，会有一道新情境迁移题。</p>
 <h3>口述回忆</h3><p>能独立说出第一步或原理，也会按上面的间隔复习。选择“再想一遍”会留在当日。回忆自评不影响闯关成绩。</p>
 <h3>误区辨析</h3><p>“换个条件”、灯塔挑战、实验追问中答错的判断，集中在错题本的“易混判断”。答对后移出。</p></div>`
  )
handlers.calendar = () => {
  const days = weekQueue().filter((day) => day.total)
  pop(
    '全部日程',
    `<p>今天包含逾期项。计划随作答更新，点开日期可查看具体内容。</p>` +
      (days
        .map(({ d, qs, lesson, exam, total }) =>
          btn(
            `<div><b>${dayStamp(today() + d)}　${weekDayLabel(d)}</b>
       <small>练习 ${qs.length}　·　原理 ${lesson.length}　·　真题 ${exam.length}</small></div>
       <span>${total} 项</span>${icon('right', 16)}`,
            'dayQueue:' + d,
            'reportrow'
          )
        )
        .join('') || '<p class="no-date">还没有到期任务。先做一组训练，再来查看复习计划。</p>') +
      `<div class="actions">${btn('如何排期' + icon('right', 15), 'intervals', 'text')}</div>`
  )
}
handlers.dayQueue = (value) => {
  const d = +value
  const { qs, lesson, exam, total } = weekQueue()[d]
  const section = (name, list, what, target) => {
    if (!list.length) return ''
    const data = [...new Set(list.map(what))]
    return `<section><div class="rowhead"><h3>${name} · ${list.length}</h3>${d ? '' : btn('现在开始' + icon('right', 16), target, 'text')}</div>
   <ul>${data.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></section>`
  }
  pop(
    `${dayStamp(today() + d)}　${weekDayLabel(d)}`,
    `<div class="day-detail">
   ${!total ? '<p>这一天暂时没有安排。</p>' : `<p>${d ? '这是当前预计的任务。每次作答后，日程会跟着更新。' : '包含从前几天顺延的任务，分组完成即可。'}</p>`}
   ${section('练习题', qs, (q) => q.s.name + (q.level === 4 ? ' · 迁移' : ''), 'due')}
   ${section('原理回忆', lesson, (s) => s.name, 'sprintDue:lesson')}
   ${section('真题起手式', exam, (it) => examLabel(it), 'sprintDue:exam')}
   <div class="actions">${btn(icon('time', 16) + '全部日程', 'calendar', 'text')}${btn('如何排期', 'intervals', 'text')}</div></div>`
  )
}

function weakLinks() {
  const tasks = []
  for (const s of subSkills().filter((s) => !s.custom)) {
    const questions = [...s.qs, s.transfer].filter(Boolean)
    const recent = questions.filter((q) => missed(q) || stat(q).help)
    const count = recent.length
    const probe = db.probes[s.id]?.weak,
      concept = db.seen[s.id] === 1
    if (!count && !probe && !concept) continue
    const score =
      (recent.length ? Math.max(...recent.map((q) => priorityFor(q))) : 0) +
      examScore(s) / 4 +
      (probe ? 45 : 0) +
      (concept ? 18 : 0) +
      10 * count
    tasks.push({ score, s, recent, probe, concept })
  }
  return tasks.sort((a, b) => b.score - a.score)
}
function weakChapterPanel() {
  const tasks = weakLinks()
  const short = tasks.slice(0, 4)
  const list = short.length
    ? `<div class="surface issue-list">
   ${short
     .map(({ s, recent, probe, concept }) => {
       const evidence = [
         recent.length && recent.length + ' 题需重做',
         probe && '判断易混',
         concept && '原理待回想',
       ]
         .filter(Boolean)
         .join(' · ')
       return btn(
         `${pixelArt(s.code, 32)}<span><b>${esc(s.name)}</b><small>${evidence}</small></span>${icon('right', 16)}`,
         'targeted:' + s.id,
         'retrieval-link'
       )
     })
     .join('')}</div>`
    : ''
  const wrong = pendingChecks().length
  const useful = wrong
    ? btn('辨清 ' + wrong + ' 个判断' + icon('right', 16), 'go:errors/checks', 'text')
    : btn('去错题本' + icon('right', 16), 'go:errors', 'text')
  return tasks.length || wrong
    ? `<section class="target-links">
    <div class="rowhead"><h2>优先补练</h2>${useful}</div>${list}</section>`
    : ''
}
handlers.targeted = (id) => {
  const task = weakLinks().find((t) => t.s.id === id)
  if (!task) return
  const { s, recent, probe, concept } = task
  const reasons = [...new Set(recent.map((q) => stat(q).error).filter(Boolean))]
  pop(
    s.name,
    `<div class="target-plan">
  <p>${esc(s.lead)}</p>
  <div class="formula">${esc(s.rule)}</div>
  ${reasons.map((r) => `<p><b>${esc(r)}</b>　${esc(obstacleTips[r])}</p>`).join('')}
  ${probe ? btn('重辨条件' + icon('right', 15), 'targetCheck:' + id, 'text') : ''}
  ${recent.map((q) => btn(`<div><b>${stages[q.level] || '迁移'}　·　${label(q)}</b><small>${missed(q) ? '待订正' : '用过提示'}</small></div><span>重做</span>${icon('right', 16)}`, 'retry:' + q.key, 'reportrow')).join('')}
  <div class="actions">${action(concept ? '回忆原理' : '重看讲解', 'go:lesson/' + s.id + (concept ? '/recall' : ''))}
  ${recent.length > 1 ? btn('重练 ' + recent.length + ' 题', 'retryTopic:' + id, 'btn') : btn('四阶训练', 'learn:' + s.id, 'btn')}</div>
 </div>`
  )
}
handlers.retryTopic = (id) => {
  const task = weakLinks().find((t) => t.s.id === id)
  if (task?.recent?.length) start(task.recent, 'wrong', task.s.name + ' · 补练')
}
handlers.targetCheck = (id) => {
  const list = pendingChecks()
  const j = list.findIndex((item) => item.s?.id === id)
  jump('errors/checks')
  if (j < 0) return
  resetNotebook()
  notebook.key = list[j].key
  notebook.page = Math.floor(j / notebookSize)
  render(false)
  $('bookEntry')?.scrollIntoView({ block: 'start' })
}
function chapterAtlas() {
  const chs = mainChapters(ss()),
    all = mainS()
  const progress = chs.map((c) => {
    const list = c.list.filter((s) => !s.custom)
    const done = list.filter(complete).length
    const stable = list.filter(mastered).length
    const studied = list.some((s) => s.qs.some((q) => stat(q).attempts))
    const cls =
      stable === list.length ? 'verified' : done === list.length ? 'cleared' : studied ? 'started' : ''
    const desc = `第 ${parseInt(c.code.slice(1))} 章 ${c.title} · 通过 ${done}/${list.length} 关，其中 ${stable} 关稳定`
    return btn(
      String(+c.code.slice(1)),
      'atlas:' + c.code,
      cls,
      `aria-label="${esc(desc)}" title="${esc(desc)}"`
    )
  })
  return `<section class="mastery-atlas">${cardsHeader('主线掌握情况', 'courseInfo', '判定方法')}
  <div class="surface atlas-body"><div class="atlas-score">
    <span><b>${all.filter(complete).length}</b> / ${all.length} 关通过</span><span><b>${all.filter(mastered).length}</b> 关稳定</span>
  </div><div class="chapter-boxes" aria-label="按教材先后查看章节">${progress.join('')}</div>
  <div class="atlas-legend">${[
    ['', '未练'],
    ['started', '已练'],
    ['cleared', '通过'],
    ['verified', '稳定'],
  ]
    .map(([k, name]) => `<span><i class="${k}"></i>${name}</span>`)
    .join('')}</div>
  <small>按教材章节顺序排列，点击数字查看。</small></div></section>`
}
handlers.courseInfo = () =>
  pop(
    '主线掌握情况',
    `<p>统计必修和选择性必修课程。数字是连续的章节编号，可点开看每一关。</p>
  <div class="interval-rule"><h3>通过</h3><p>在理解、巩固、串联和深入四阶题中各自独立答对。用过提示的题需要重新独立完成。</p>
  <h3>稳定</h3><p>四阶通过，且在首次练习至少 7 天后独立通过新的迁移题。后续再做错，会回到待巩固状态。</p></div>`
  )
handlers.atlas = (code) => {
  const ch = chapters[code],
    set = ch.list.filter((s) => !s.custom)
  pop(
    ch.title,
    `<p>${esc(ch.book)}　·　${set.length} 关</p><div class="atlas-list">
 ${set
   .map((s) => {
     const status = mastered(s) ? '稳定' : complete(s) ? '已通过' : done(s) + ' / 4'
     const dueText = stat(s.transfer).attempts
       ? won(s.transfer)
         ? '已通过迁移题'
         : '迁移题需重练'
       : Number.isFinite(firstSeen(s))
         ? firstSeen(s) + 7 <= today()
           ? '迁移题已到期'
           : `${dayStamp(firstSeen(s) + 7)} 开放迁移题`
         : '尚未安排迁移题'
     return btn(
       `<div><b>${esc(s.name)}</b><small>${dueText}</small></div><span>${status}</span>${icon('right', 15)}`,
       'go:lesson/' + s.id,
       'reportrow'
     )
   })
   .join(
     ''
   )}</div><div class="actions">${action('本章测试', 'chapter:' + code)}${btn('本章速记', 'memorize:' + code, 'btn')}</div>`
  )
}
pages.review = () => {
  const queue = weekQueue()
  $('app').innerHTML = `
   ${title('复习计划', '', `<div class="actions">${btn('范围 · ' + esc(rangeName(ss(), currentScope())) + icon('down', 14), 'range', 'text muted')}${btn(icon('time', 16) + '训练记录', 'report', 'btn')}</div>`)}
   <div class="surface revision-head">${todayReview(queue)}${upcomingPanel(queue)}</div>
   <div class="revision-columns"><div>
   <section class="paper-picker">${cardsHeader('自主组卷')}
     <div class="surface">${Object.entries(modeInfo)
       .map(([k, [name, desc, sprite]]) =>
         btn(
           `${pixelArt(sprite, 40)}<span><b>${name}</b><small>${desc}</small></span>${icon('right', 18)}`,
           'config:' + k,
           'choose-paper'
         )
       )
       .join('')}</div></section>
    ${pathsPane()}</div>
    <aside>${weakChapterPanel()}${recallPanel()}${chapterAtlas()}</aside>
   </div>`
}

handlers.due = () => {
  const qs = subQuestions().filter(due)
  if (!qs.length) {
    pop(
      '还没有到期任务',
      '<p>独立完成练习后，明天会安排第一次回想。你也可以现在按章节组一份练习。</p><div class="actions">' +
        action('选择复习范围', 'config:stage') +
        btn('查看日程', 'go:review', 'btn') +
        '</div>'
    )
    return
  }
  start(smart(qs, 8), 'due')
}
handlers.chapter = (code) =>
  start(
    smart(
      chapters[code].list.flatMap((s) => s.qs),
      6
    ),
    'chapter',
    chapters[code].title + ' · 章测'
  )
;
// reports.js
'use strict'
const reportStatus = (out) => (out.skip ? '已跳过' : !out.ok ? '需订正' : out.help ? '有提示' : '独立完成')
const reportGood = (out) => out.ok && !out.help
function reviewSummary(report) {
  const { keys, results } = report
  const weak = keys.filter((k) => !reportGood(results[k]))
  const assisted = keys.filter((k) => results[k].ok && results[k].help).length
  const skipped = keys.filter((k) => results[k].skip).length
  const flags = keys.filter((k) => report.flags?.includes(k))
  const done = keys.length - weak.length
  const total = keys.reduce((a, k) => a + results[k].time, 0)
  const timed = keys
    .filter((k) => !results[k].skip && results[k].time > 0)
    .sort((a, b) => results[b].time - results[a].time)
  const first = weak
    .slice()
    .sort(
      (a, b) =>
        Number(results[a].ok) - Number(results[b].ok) || examScore(questions[b].s) - examScore(questions[a].s)
    )[0]
  return { weak, assisted, skipped, flags, done, total, timed, first }
}
function reportNumbers(report, summary) {
  const { duration, keys, delayed, limit } = report
  const { weak, total, done, assisted, skipped } = summary
  const wall = limit || delayed
  return `<div class="resultstats">
    <div><strong>${done} / ${keys.length}</strong><small>独立完成</small></div>
    <div><strong>${elapsed(wall ? duration : total)}</strong><small>${wall ? '交卷用时' : '答题用时'}</small></div>
    <div><strong>${weak.length}</strong><small>待巩固</small></div></div>
    ${limit ? `<div class="time-cap"><progress max="${limit}" value="${Math.min(duration, limit)}" aria-label="使用的建议时间"></progress><span>建议 ${elapsed(limit)} · ${duration > limit ? '超时 ' : '剩余 '}${elapsed(Math.abs(duration - limit))}</span></div>` : ''}
    ${weak.length && report.mode !== 'diagnostic' ? `<div class="review-captions">${[weak.length - skipped - assisted > 0 && '未答对 ' + (weak.length - skipped - assisted), skipped && '跳过 ' + skipped, assisted && '提示后完成 ' + assisted].filter(Boolean).join('　·　')}</div>` : ''}`
}
function reportTarget(r, { weak, first, timed }) {
  if (r.mode === 'diagnostic') return diagnosticBrief(r)
  const s = first ? questions[first].s : recommended().find((s) => !complete(s))
  const firstQ = questions[first]
  let head,
    advice,
    guide = '',
    act
  if (first) {
    const n = r.keys.indexOf(first) + 1
    head = `第 ${n} 题　·　${s.name}`
    advice = firstQ.hint
    guide = r.mode === 'one' && firstQ.level >= 2 ? '再看这个方法能否迁移' : '订正时先看'
    act = s.custom ? action('重新作答', 'retry:' + first) : action('重看图解', 'go:lesson/' + s.id)
  } else if (s) {
    head = s.name
    advice = s.lead
    guide = '下一关建议'
    act = action('进入下一关', 'go:lesson/' + s.id)
  } else {
    head = '当前范围已全部过关'
    advice = '隔一周后，用新情境再检查能否把方法迁移过去。'
    act = action('查看复习安排', 'go:review')
  }
  const iconCode = first ? s.code : 'badge'
  return `<div class="target-hint">
   ${pixelArt(iconCode, 45)}<div>${guide ? `<small>${guide}</small>` : ''}<h2>${esc(head)}</h2><p>${esc(advice)}</p></div></div>
   <div class="actions">${act}
    ${weak.length ? btn(`重练 ${weak.length} 题`, 'redo:' + r.date, 'btn') : btn('回学习台', 'go:home', 'btn')}
    ${btn('看日程' + icon('right', 15), 'go:review', 'text')}</div>`
}
function reportBar(r, key, i, max) {
  const out = r.results[key],
    ok = reportGood(out)
  const label = reportStatus(out)
  const flag = r.flags?.includes(key)
  return btn(
    `<span style="height:${Math.max(5, (out.time / max) * 70)}px">${flag ? '<i></i>' : ''}</span><small>${i + 1}</small>`,
    'resultItem:' + key,
    'timing-column' + (ok ? '' : out.skip ? ' skipped' : ' pending'),
    `aria-label="第 ${i + 1} 题，${label}，用时 ${elapsed(out.time)}${flag ? '，已标记' : ''}" title="${esc(label + '　' + elapsed(out.time))}"`
  )
}
function questionPace(r, summary) {
  const { keys, results } = r
  if (keys.length < 2) return ''
  const k = summary.timed[0],
    q = questions[k]
  const max = Math.max(1, ...keys.map((k) => results[k].time))
  return `<div class="surface result-pace">
   <div class="rowhead"><h2>${pixelArt('P02', 26)}每题用时</h2><small>点题号回看</small></div>
   <div class="time-bars" role="group" aria-label="按用时高低对照各题">${keys.map((key, i) => reportBar(r, key, i, max)).join('')}</div>
   <div class="time-legend"><span>独立</span><span>待巩固</span><span>跳过</span>${summary.flags.length ? `<span>标记 ${summary.flags.length}</span>` : ''}</div>
   ${q ? `<div class="pace-task"><b>第 ${keys.indexOf(k) + 1} 题用时最长　${elapsed(results[k].time)}</b><p>${esc(q.hint)}</p></div>` : '<small>还没有计入用时的已答题目。</small>'}
   ${r.limit || r.delayed ? '<small>分题用时只计答题页。交卷用时包含退出时间，不含交卷后的自评。</small>' : ''}
 </div>`
}
function pairReport(r) {
  if (r.mode !== 'one') return ''
  const pairs = []
  for (let i = 0; i < r.keys.length; i += 2) {
    const [a, b] = r.keys.slice(i, i + 2),
      s = questions[a].s
    if (!b || questions[b].s !== s || questions[a].level > 1 || questions[b].level < 2) continue
    const x = reportGood(r.results[a]),
      y = reportGood(r.results[b])
    const cause = x ? (y ? '两步都能独立完成' : '换情境后卡住了') : y ? '回看基础条件' : '先补基础依据'
    pairs.push(`<details class="pair-answer">
     <summary><div><b>${esc(s.name)}</b><small>${cause}</small></div>
     <div class="pair-lights">${[x, y].map((on, j) => `<span class="${on ? 'ok' : 'retry'}">${icon(on ? 'check' : 'repeat', 13)}${j ? '进阶' : '基础'}</span>`).join('')}</div>${icon('down', 15)}</summary>
     <div class="pair-next"><div>${btn('第 ' + (i + 1) + ' 题' + icon('right', 14), 'resultItem:' + a, 'text')}<p>${esc(questions[a].text)}</p></div>
     <div>${btn('第 ' + (i + 2) + ' 题' + icon('right', 14), 'resultItem:' + b, 'text')}<p>${esc(questions[b].text)}</p></div></div>
     <p><b>共同依据</b>　${esc(s.rule)}</p><p><b>换题要看</b>　${esc(s.trap)}</p>
   </details>`)
  }
  return pairs.length
    ? `<section class="report-section">${cardsHeader('基础与进阶对照')}<div class="surface pair-panel">${pairs.join('')}</div></section>`
    : ''
}

function reportReason(r, q) {
  const reason = r.results[q.key].reason || ''
  return `<div class="reason report-reason"><p>这次卡在哪里？</p><div class="actions">${errTypes.map((t, i) => btn(t, 'reportCause:' + r.date + ':' + q.key + ':' + i, t === reason ? 'selected' : '', `aria-pressed="${t === reason}"`)).join('')}</div>
 ${obstacleTips[reason] ? `<p class="fix-tip">${esc(obstacleTips[reason])}</p>` : ''}</div>`
}
handlers.reportCause = (date, key, i, el) => {
  const r = db.reports.find((t) => t.date == date)
  if (!r || !r.results[key]) return
  const out = r.results[key]
  out.reason = out.reason === errTypes[i] ? '' : errTypes[i]
  const latest = db.reports.find((t) => t.results[key] && !reportGood(t.results[key]))
  const a = db.answers[key]
  if (
    latest === r &&
    a &&
    (!a.obstacle?.attempt || a.obstacle.attempt === out.attempt) &&
    !currentRun()?.results[key]
  )
    a.error = out.reason
  save()
  el.closest('.report-reason').outerHTML = reportReason(r, questions[key])
}
function reportQuestion(r, key) {
  const q = questions[key],
    s = q.s,
    out = r.results[key],
    weak = !reportGood(out)
  const order = sheetOrder(q, r)
  return `<div class="answer-grid">
   <div class="recap-task"><p class="folio-stem">${esc(q.text)}</p>
    ${figureFrame(diagram(q), '放大与标注原题图')}${choiceList(q, order)}${order.length && !r.order?.[key] ? '<small>旧记录未保存选项顺序，按选项内容核对。</small>' : ''}</div>
   <div>${correctionSheet(q, out)}</div>
  </div>
   ${weak ? reportReason(r, q) : ''}
   <div class="answer-links">
    <div class="actions">${star(q)}${journalButton(q.key)}${s.custom ? '' : btn('看讲解' + icon('right', 15), 'go:lesson/' + s.id, 'text')}</div>
    ${btn('重做本题' + icon('arrow', 16), 'retry:' + q.key, 'btn')}
   </div>`
}
function reportList(r, summary) {
  return `<section class="report-section by-item">
   <div class="rowhead"><h2>分题回看</h2><div class="actions">
    <select id="resultFilter" aria-label="筛选作答结果">
     <option value="all">全部 ${r.keys.length} 题</option>
     ${summary.weak.length ? `<option value="weak">待巩固 ${summary.weak.length} 题</option>` : ''}
     ${summary.flags.length ? `<option value="marked">已标记 ${summary.flags.length} 题</option>` : ''}
     <option value="duration">按用时排序</option>
    </select>
    ${btn(icon('sheet', 16) + '打印题单', 'printReport:' + r.date + ':all', 'text', 'id="printReportSet"')}
   </div></div>
   <div class="surface question-review">${r.keys
     .map((k, i) => {
       const q = questions[k],
         res = r.results[k],
         ok = reportGood(res)
       const name = r.mode === 'lesson' ? stages[q.level] : q.s.name
       return `<details data-result-key="${esc(k)}">
        <summary>
          <span class="result-ordinal">${i + 1}</span>
          <span class="result-topic">${esc(name)}${r.flags?.includes(k) ? icon('flag', 14) : ''}</span>
          <small>${elapsed(res.time)}</small>
          <span class="result-mark ${ok ? 'ok' : 'retry'}">${reportStatus(res)}</span>${icon('down', 16)}
        </summary>
        <div class="answer-content"></div></details>`
     })
     .join('')}</div></section>`
}
function mountReport(r, summary) {
  const entries = new Map(
    Array.from(document.querySelectorAll('[data-result-key]'), (el) => [el.dataset.resultKey, el])
  )
  for (const [k, el] of entries) {
    el.ontoggle = () => {
      if (!el.open || !el.isConnected) return
      const body = el.querySelector('.answer-content')
      if (!body.children.length) body.innerHTML = reportQuestion(r, k)
    }
  }
  const filter = $('resultFilter')
  filter.onchange = () => {
    const mode = filter.value
    const order = r.keys.slice()
    if (mode === 'duration') order.sort((a, b) => r.results[b].time - r.results[a].time)
    const container = document.querySelector('.question-review')
    for (const k of order) {
      const node = entries.get(k)
      node.hidden =
        (mode === 'weak' && !summary.weak.includes(k)) || (mode === 'marked' && !summary.flags.includes(k))
      container.append(node)
    }
    $('printReportSet').dataset.act = 'printReport:' + r.date + ':' + mode
  }
}
handlers.resultItem = (k) => {
  const dest = document.querySelector(`[data-result-key="${k}"]`)
  if (!dest) return
  const filter = $('resultFilter')
  if (dest.hidden) {
    filter.value = 'all'
    filter.onchange()
  }
  dest.open = true
  dest.querySelector('summary').focus({ preventScroll: true })
  dest.scrollIntoView({ block: 'start' })
}
pages.result = (id) => {
  const r = db.reports.find((v) => v.date == id && v.sub === ss())
  if (!r || !r.keys.length || r.keys.some((k) => !questions[k])) return jump('review', true)
  const summary = reviewSummary(r),
    weak = summary.weak.length
  const header =
    r.mode === 'lesson'
      ? pixelArt(questions[r.keys[0]].s.code, 49)
      : pixelArt(r.mode === 'diagnostic' ? 'compass' : weak ? 'pencil' : 'badge', 49)
  document.title = r.name + ' · 训练结果 · 理化岛'
  $('app').innerHTML = `<div class="lessontrail report-trail">
   ${btn(icon('back', 16) + '复习计划', 'go:review', 'text muted')}
   ${btn(icon('time', 16) + '训练记录', 'report', 'text')}</div>
   <div class="reader-head">${header}<div><h1>${esc(r.name)}</h1>
    <p>${new Date(r.date).toLocaleDateString('zh-CN')}　·　${subjects[ss()]}　·　${weak ? '本次有 ' + weak + ' 题需巩固' : '本组全部独立完成'}</p></div></div>
   <div class="result-summary${r.keys.length < 2 ? ' single' : ''}">
    <section class="surface result-key">${reportNumbers(r, summary)}${reportTarget(r, summary)}</section>
    ${questionPace(r, summary)}
   </div>
   ${pairReport(r)}
   ${r.mode === 'lesson' ? bridge(questions[r.keys[0]].s) : ''}
   ${reportList(r, summary)}
   <div class="report-end">
    <small>纸笔题由你对照得分点自评。练习结果不折算成高考分数。</small>
    ${weak ? btn('去错题本' + icon('right', 15), 'go:errors', 'text') : btn('看学习路线' + icon('right', 15), 'go:home', 'text')}
   </div>`
  mountReport(r, summary)
}
handlers.report = () => {
  const list = db.reports.filter((r) => r.sub === ss())
  const taken = db.history.filter(([key]) => key[0] === ss())
  const seven = taken.filter(([, day]) => day >= today() - 6 && day <= today())
  const independent = (rows) => rows.filter((r) => r[2]).length
  const minutes = (rows) => Math.round(rows.reduce((n, r) => n + r[3], 0) / 60)
  pop(
    subjects[ss()] + '训练记录',
    `<div class="report-history">
   <div class="recent-stats"><span>近 7 天</span><b>${independent(seven)} / ${seven.length} 次独立</b>
    <span>约 ${minutes(seven)} 分钟</span></div>
   ${
     list.length
       ? `<label class="history-filter">查看报告
    <select id="reportMode"><option value="">全部训练</option>${[...new Set(list.map((r) => r.mode))].map((t) => `<option value="${t}">${esc(modeNames[t])}</option>`).join('')}</select>
   </label>`
       : '<p>完成一组训练后，可以查看每题用时、得分点和需要补练的内容。</p>'
   }
   <div id="pastReports">${list
     .map((r) => {
       const { done } = reviewSummary(r)
       return btn(
         `<div><b>${esc(r.name)}</b><small>${new Date(r.date).toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })} · ${esc(modeNames[r.mode])}</small></div>
       <span>${done} / ${r.keys.length}</span>${icon('right', 15)}`,
         'go:result/' + r.date,
         'reportrow',
         'data-mode="' + r.mode + '"'
       )
     })
     .join('')}</div>
   <p class="caption">共记录 ${taken.length} 次作答，独立完成 ${independent(taken)} 次。时间只计答题页。本机保留最近 50 组报告和 4,500 次答题记录。</p></div>`
  )
  if ($('reportMode'))
    $('reportMode').onchange = (e) => {
      for (const row of $('pastReports').children)
        row.hidden = !!e.target.value && row.dataset.mode !== e.target.value
    }
}
;
// settings.js
'use strict'
function customValid(c) {
  if (
    !c ||
    !Object.hasOwn(chapters, c.code) ||
    !/^([PC])\d\d$/.test(c.code) ||
    ![c.name, c.text, c.hint, c.solution].every((x) => typeof x === 'string' && x.trim() && x.length < 4000)
  )
    return false
  let a = c.answer
  const texts = (t) =>
    Array.isArray(t) && t.every((x) => typeof x === 'string' && x.trim() && x.length < 1000)
  return (
    Number.isFinite(a) ||
    (texts(a) && [3, 4].includes(a.length) && new Set(a).size === a.length) ||
    (texts(a?.points) && a.points.length > 0 && a.points.length <= 12)
  )
}
function loadCustom() {
  db.custom.filter(customValid).forEach((c, i) => {
    skill(c.code, c.name, 2, c.hint, c.solution, c.name, '注意题设条件和单位。', [
      [c.text, c.answer, c.hint, c.solution],
    ])
    const s = skills.at(-1)
    s.custom = true
  })
}
function download(data, filename) {
  const obj = URL.createObjectURL(
    new Blob([JSON.stringify(data, null, data?.app === 'LiHuaGo' ? 0 : 2)], { type: 'application/json' })
  )
  const a = document.createElement('a')
  a.href = obj
  a.download = filename + '.json'
  a.click()
  setTimeout(() => URL.revokeObjectURL(obj), 3000)
}
handlers.settings = () => {
  const count = skills.filter((s) => !s.custom).length
  pop(
    '学习设置',
    '<h3>本机进度</h3><p>学习记录保存在当前浏览器。清理站点数据或切换设备前，请先导出。恢复备份将替换本机记录。</p><div class="actions">' +
      btn('导出进度', 'backup') +
      btn('恢复备份', 'restore') +
      '</div>' +
      '<section id="offlineSettings">' +
      offline.panel() +
      '</section>' +
      '<h3>教师题库 · ' +
      db.custom.length +
      ' 题</h3><p>导入原创练习，放入指定章节。选择题的第一项设为正确答案，展示时自动打乱。数值题不写单位，主观题按得分点自评。</p><div class="actions">' +
      btn('下载模板', 'template') +
      btn('导入题目', 'upload') +
      (db.custom.some((c) => c.code[0] === ss()) ? btn('练习自编题', 'teacher', 'btn primary') : '') +
      '</div><p role="status" class="importstatus" id="message"></p>' +
      '<h3>关于理化岛</h3><p>按人教版高中教材组织 ' +
      count +
      ' 个考点和专题，覆盖 47 章主线及选修拓展。闯关题为原创训练。真题库单独标明原卷出处、题号、教学难度和统计方法。主攻标签依据整卷样本排序。实验模拟参照 2017 年版 2020 年修订课标，考试范围以当地当届要求为准。</p><a href="https://github.com/kvx07/LiHuaGo" target="_blank" rel="noopener" class="text">项目仓库与问题反馈 ' +
      icon('arrow', 16) +
      '</a>'
  )
}
handlers.teacher = () =>
  start(
    subSkills()
      .filter((s) => s.custom)
      .flatMap((s) => s.qs),
    'custom'
  )
handlers.backup = () =>
  download({ app: 'LiHuaGo', version: 1, data: db }, 'LiHuaGo-' + new Date().toISOString().slice(0, 10))
handlers.template = () => {
  const code = ss() === 'P' ? 'P05' : 'C01'
  download(
    chapters[code].list[1].qs.map((q) => ({
      code,
      name: '自编 · ' + q.s.name,
      text: q.text,
      answer: q.ans,
      hint: q.hint,
      solution: q.solution,
    })),
    'LiHuaGo-questions'
  )
}
function selectJSON(callback) {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = '.json,application/json'
  input.onchange = async () => {
    const file = input.files[0]
    if (!file) return
    try {
      if (file.size > 16000000) throw Error()
      const data = JSON.parse(await file.text())
      callback(data)
    } catch {
      $('message').textContent = '无法读取文件。请检查 JSON 格式、章节和答案，文件应小于 16 MB。'
    }
  }
  input.click()
}
function replaceData(next) {
  pauseTime()
  if (!replaceProgress(next)) {
    closePop()
    toast('导入未完成，当前存档已保留。')
    return
  }
  location.reload()
}
handlers.upload = () =>
  selectJSON((list) => {
    if (
      !Array.isArray(list) ||
      !list.length ||
      !list.every(customValid) ||
      db.custom.length + list.length > 500
    )
      throw Error()
    const extra = list.filter(
      (c, i) => list.findIndex((t) => t.text === c.text) === i && !db.custom.some((t) => t.text === c.text)
    )
    if (!extra.length) {
      $('message').textContent = '题目已存在。'
      return
    }
    replaceData({ ...db, custom: [...db.custom, ...extra] })
  })
// Drawing files contain arrays of [palette index, x0 y0 ...] in a fixed 0–1000 space.
function validInk(run) {
  const ink = run.scratch || {}
  return Object.keys(ink).every((key) => {
    if (!run.keys.includes(key)) return false
    const sheet = ink[key]
    return ['figure', 'grid'].every((name) => {
      const list = sheet?.[name]
      return (
        Array.isArray(list) &&
        list.length <= 120 &&
        list.every((pair) => {
          if (!Array.isArray(pair) || pair.length !== 2 || ![0, 1, 2].includes(pair[0])) return false
          const path = pair[1]
          return (
            Array.isArray(path) &&
            path.length >= 2 &&
            path.length <= 1600 &&
            path.length % 2 === 0 &&
            path.every((n) => Number.isInteger(n) && n >= 0 && n <= 1000)
          )
        })
      )
    })
  })
}
function validAnswerTools(run) {
  if (run.scope != null && !validScope(run.keys[0]?.[0], run.scope)) return false
  if (!validInk(run) || !validDeferred(run)) return false
  return [run.ruledOut, run.marked].every((map) =>
    Object.entries(map || {}).every(
      ([k, values]) =>
        run.keys.includes(k) &&
        Array.isArray(values) &&
        values.every((n) => Number.isInteger(n) && n >= 0 && n < 12)
    )
  )
}
let backup
handlers.restore = () =>
  selectJSON((obj) => {
    const x = obj?.data
    if (
      obj?.app !== 'LiHuaGo' ||
      obj.version !== 1 ||
      !x ||
      !['P', 'C'].includes(x.subject) ||
      !Array.isArray(x.custom) ||
      x.custom.length > 500 ||
      !x.custom.every(customValid)
    )
      throw Error()
    const arrays = ['history', 'reports'],
      maps = [
        'answers',
        'experiments',
        'star',
        'last',
        'runs',
        ...[
          'benches',
          'practicalDone',
          'examStudy',
          'seen',
          'memory',
          'scope',
          'focus',
          'journal',
          'probes',
          'treks',
          'pairs',
        ].filter((k) => Object.hasOwn(x, k)),
      ]
    if (
      !arrays.every((k) => Array.isArray(x[k])) ||
      !maps.every((k) => x[k] && typeof x[k] === 'object' && !Array.isArray(x[k]))
    )
      throw Error()
    const validId = (k) => typeof k === 'string' && /^[PC]\d{2}-\d{1,3}_[0-4]$/.test(k)
    if (
      !Object.keys(x.answers).every(
        (k) =>
          validId(k) &&
          x.answers[k] &&
          Number.isInteger(x.answers[k].day) &&
          typeof x.answers[k].error === 'string' &&
          (!x.answers[k].obstacle || validObstacle(x.answers[k].obstacle))
      ) ||
      !x.history.every((t) => Array.isArray(t) && validId(t[0])) ||
      !x.reports.every(
        (r) =>
          Array.isArray(r.keys) &&
          r.keys.length > 0 &&
          new Set(r.keys).size === r.keys.length &&
          r.keys.every((k) => validId(k) && r.results[k] && Number.isFinite(r.results[k].time)) &&
          (!r.flags || (Array.isArray(r.flags) && r.flags.every((k) => r.keys.includes(k)))) &&
          Number.isSafeInteger(r.date) &&
          Array.isArray(r.weak)
      ) ||
      Object.values(x.runs).some(
        (r) =>
          !Array.isArray(r.keys) ||
          !r.keys.every(validId) ||
          !Number.isInteger(r.index) ||
          !r.keys[r.index] ||
          !r.results ||
          !r.order ||
          !r.draft ||
          !r.time
      ) ||
      Object.entries(x.scope || {}).some(([sub, scope]) => !validScope(sub, scope)) ||
      (x.motion != null && !['play', 'pause'].includes(x.motion)) ||
      Object.values(x.focus || {}).some(
        (list) => !Array.isArray(list) || list.some((id) => !/^([PC])\d\d-\d+$/.test(id))
      ) ||
      Object.values(x.last).some((id) => !/^([PC])\d\d-\d+$/.test(id))
    )
      throw Error()
    const ids = new Set(Object.keys(questions).filter((k) => !questions[k].s.custom))
    const counts = Object.fromEntries(
      Object.values(chapters).map((ch) => [ch.code, ch.list.filter((s) => !s.custom).length])
    )
    for (const c of x.custom) ids.add(c.code + '-' + ++counts[c.code] + '_0')
    const modes = (r) => Object.hasOwn(modeNames, r.mode) && ['P', 'C'].includes(r.sub ?? x.subject)
    if (
      !validJournal(x, ids) ||
      !validRecall(x.memory) ||
      !validTreks(x.treks) ||
      !validPairs(x.pairs) ||
      !validBenches(x.benches) ||
      x.reports.some(
        (r) =>
          !modes(r) ||
          r.keys.some((k) => !ids.has(k)) ||
          !r.weak.every((id) => typeof id === 'string' && ids.has(id + '_0')) ||
          !Number.isFinite(r.duration)
      ) ||
      Object.values(x.runs).some(
        (r) =>
          !modes(r) ||
          !r.help ||
          !r.revealed ||
          !validAnswerTools(r) ||
          !Number.isFinite(r.start) ||
          r.keys.some(
            (k) =>
              !ids.has(k) ||
              (r.order[k] && (!Array.isArray(r.order[k]) || !r.order[k].every(Number.isInteger)))
          )
      )
    )
      throw Error()
    backup = x
    pop(
      '恢复本机记录',
      '<p>备份中有 ' +
        Object.keys(x.answers).length +
        ' 道题的学习记录和 ' +
        x.custom.length +
        ' 道自编题。恢复后，本机现有记录将被替换。</p><div class="actions">' +
        btn('取消', 'close') +
        btn('确认恢复', 'applyBackup', 'btn primary') +
        '</div>'
    )
  })
handlers.applyBackup = () => {
  if (backup) replaceData(backup)
}

;if (!window.islandBootFailed) init()
