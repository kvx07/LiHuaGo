'use strict'
// Best-effort device recovery, separate from the synchronous primary save.
// Only the three most recent study days and the last pre-import copy are
// retained. These copies never silently overwrite a student's active work.
const safetyCopies = (() => {
  const offKey = 'lihuago:no-copies'
  const downloaded = 'lihuago:last-export'
  const archive = 'lihuago:recovery'
  let pending, timer, connection
  function local(key) {
    try {
      return localStorage.getItem(key)
    } catch {
      return null
    }
  }
  const enabled = () => local(offKey) !== '1'
  function access() {
    if (connection) return connection
    connection = new Promise((resolve, reject) => {
      const req = indexedDB.open(archive, 1)
      req.onupgradeneeded = () => req.result.createObjectStore('copies', { keyPath: 'id' })
      req.onsuccess = () => {
        const h = req.result
        h.onversionchange = () => {
          h.close()
          connection = null
        }
        resolve(h)
      }
      req.onerror = req.onblocked = () => reject(new Error('storage'))
    })
    connection.catch(() => {
      connection = null
    })
    return connection
  }
  async function transact(mode, work) {
    const h = await access()
    return new Promise((resolve, reject) => {
      const tx = h.transaction('copies', mode)
      const query = work(tx.objectStore('copies'))
      tx.oncomplete = () => resolve(query?.result)
      tx.onerror = tx.onabort = () => reject(new Error('storage'))
    })
  }
  async function store(raw, prior = false) {
    if (!enabled() || !raw) return false
    try {
      const data = JSON.parse(raw)
      if (!data || !['P', 'C'].includes(data.subject)) return false
      if (
        ![
          'answers',
          'activity',
          'runs',
          'reports',
          'voyages',
          'journal',
          'examWork',
          'guideLog',
          'practicalDone',
          'sheets',
          'benches',
          'custom',
          'scratch',
          'episodes',
          'hands',
          'insights',
          'star',
        ].some((k) => Object.keys(data[k] || {}).length)
      )
        return false
      const time = Date.now()
      const entry = {
        time,
        id: prior ? 'prior' : 'd' + today(),
        raw,
        count: Object.keys(data.answers || {}).length,
      }
      await transact('readwrite', (rows) => {
        if (!enabled()) return
        if (!prior && raw !== local(keyName)) return
        rows.put(entry)
        const keys = rows.getAllKeys()
        keys.onsuccess = () => {
          const days = keys.result
            .filter((k) => k.startsWith('d'))
            .sort((a, b) => Number(b.slice(1)) - Number(a.slice(1)))
          for (const k of days.slice(3)) rows.delete(k)
        }
      })
      return true
    } catch {
      return false
    }
  }
  function flush() {
    clearTimeout(timer)
    timer = undefined
    const raw = pending
    pending = null
    return store(raw)
  }
  function propose(raw) {
    pending = raw
    if (!timer) timer = setTimeout(flush, 8000)
  }
  function begin() {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && pending) flush()
    })
    window.addEventListener('pagehide', () => {
      if (pending) flush()
    })
  }
  function status() {
    const exported = Number(local(downloaded))
    if (!Number.isSafeInteger(exported) || !exported) return '尚未导出进度'
    return '上次导出 ' + dayStamp(evidenceDay(exported), true)
  }
  function remind() {
    if (db.history.length < 12) return ''
    const days = new Set(db.history.map((row) => row[1])).size
    if (days < 3 || Date.now() - (Number(local(downloaded)) || 0) < 7 * 86400000) return ''
    return btn(icon('cloud', 15) + '备份进度', 'copies', 'text backup-reminder')
  }
  function mark() {
    try {
      localStorage.setItem(downloaded, String(Date.now()))
    } catch {}
  }
  function manager() {
    return `<div class="copy-entry">${btn(icon('layers', 15) + '本机恢复点', 'copies', 'text')}<small>${esc(status())}</small></div>`
  }
  async function display() {
    pop(
      '本机恢复点',
      `<section class="copy-list">
      <p>自动保留最近 3 个学习日的进度，以及上次恢复备份前的记录。可用来找回误操作前的作答。</p>
      <div class="copy-notice"><b>清理站点数据也会删除恢复点。</b> 换设备或清理浏览器前，请导出文件并妥善保管。</div>
      <div class="actions">${btn('导出到文件', 'backup', 'btn primary')}${btn('从文件恢复', 'restore', 'btn')}</div>
      <small id="lastCopy">${esc(status())}</small>
      <div id="copyPicker" role="status">正在读取本机记录…</div>
      <p role="status" id="message" class="importstatus"></p>
      <div class="actions">${btn(enabled() ? '停止并清除恢复点' : '开启本机恢复点', 'copiesToggle', 'text muted')}${btn('返回设置', 'settings', 'text')}</div>
      </section>`
    )
    const box = $('copyPicker')
    if (!enabled()) {
      box.textContent = '已关闭自动恢复点。日常作答仍保存在当前浏览器。'
      return
    }
    try {
      if (pending) await flush()
      const rows = await transact('readonly', (store) => store.getAll())
      if (!box.isConnected) return
      box.innerHTML =
        rows
          .sort((a, b) => b.time - a.time)
          .map((row) => {
            const time = new Date(row.time)
            const date = time.toLocaleString('zh-CN', {
              year: 'numeric',
              month: 'numeric',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
              hour12: false,
            })
            return btn(
              `<span>${row.id === 'prior' ? '恢复前 · ' : ''}${esc(date)}<small>${esc(row.count)} 道训练题有记录</small></span>查看${icon('right', 15)}`,
              'openCopy:' + row.id,
              'copy-item'
            )
          })
          .join('') || '学习并保存进度后，这里会显示可选的恢复点。'
    } catch {
      box.textContent = '浏览器暂不支持本机恢复点。可以导出文件备份。'
    }
  }
  async function openCopy(key) {
    try {
      if (!/^d\d+$|^prior$/.test(key)) return
      const box = $('copyPicker')
      const row = await transact('readonly', (store) => store.get(key))
      if (!box?.isConnected) return
      reviewBackup({ app: 'LiHuaGo', version: 1, data: JSON.parse(row.raw) })
    } catch {
      toast('该恢复点未通过检查，请换一个或从文件恢复。')
    }
  }
  async function change(on) {
    try {
      if (on) {
        localStorage.removeItem(offKey)
        await store(local(keyName))
      } else {
        localStorage.setItem(offKey, '1')
        pending = null
        clearTimeout(timer)
        timer = undefined
        await transact('readwrite', (store) => store.clear())
      }
      display()
    } catch {
      if (!on) {
        try {
          localStorage.removeItem(offKey)
        } catch {}
      }
      toast('未能改变本机恢复点设置，原有记录保留。')
    }
  }
  function toggle() {
    if (!enabled()) return change(true)
    pop(
      '清除本机恢复点？',
      `<p>将停止自动创建恢复点，并删除已有的本机副本。当前学习进度和已导出的文件不会受影响。</p>
      <div class="actions">${btn('保留恢复点', 'copies')}${btn('停止并清除', 'clearCopies', 'btn')}</div>`
    )
  }
  async function prior() {
    const raw = local(keyName)
    if (!raw || !enabled()) return false
    if (pending === raw) pending = null
    return store(raw, true)
  }
  return {
    propose,
    begin,
    manager,
    display,
    openCopy,
    toggle,
    flush,
    remind,
    status,
    mark,
    prior,
    clear: () => change(false),
  }
})()
handlers.copies = safetyCopies.display
handlers.openCopy = safetyCopies.openCopy
handlers.copiesToggle = safetyCopies.toggle
handlers.clearCopies = safetyCopies.clear
