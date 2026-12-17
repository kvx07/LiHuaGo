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
