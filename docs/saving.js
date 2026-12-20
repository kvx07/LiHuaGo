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
