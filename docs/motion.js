'use strict'
// One shared clock for visible game art. Instructional experiments own their scientific time.
const islandMotion = (() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
  const scenes = new Map()
  let frame = 0,
    request = null,
    last = 0
  const enabled = () => db.motion === 'play' || (db.motion !== 'pause' && !reduce.matches)
  function active() {
    return enabled() && !document.hidden && Array.from(scenes.values()).some((s) => s.visible)
  }
  function update() {
    if (active() && !request) request = requestAnimationFrame(tick)
    if (!active() && request) {
      cancelAnimationFrame(request)
      request = null
    }
  }
  function tick(now) {
    request = null
    if (now - last >= 1000 / 12) {
      last = now
      frame++
      for (const [el, scene] of scenes) {
        if (!el.isConnected) drop(el)
        else if (scene.visible) scene.draw(frame)
      }
    }
    update()
  }
  const observer =
    'IntersectionObserver' in window
      ? new IntersectionObserver((entries) => {
          for (const e of entries) {
            const scene = scenes.get(e.target)
            if (scene) scene.visible = e.isIntersecting
          }
          update()
        })
      : null
  function drop(el) {
    observer?.unobserve(el)
    scenes.delete(el)
  }
  function reset() {
    for (const el of scenes.keys()) drop(el)
    update()
  }
  function register(el, draw) {
    draw(frame)
    scenes.set(el, { draw, visible: !observer })
    observer?.observe(el)
    update()
  }
  function control() {
    const moving = enabled(),
      name = moving ? '暂停场景动画' : '播放场景动画'
    return btn(
      icon(moving ? 'pause' : 'play', 16),
      'motion',
      'motion-switch',
      'aria-label="' + name + '" title="' + name + '"'
    )
  }
  function refresh() {
    document.querySelectorAll('.motion-switch').forEach((b) => (b.outerHTML = control()))
    document.body.classList.toggle('still', !enabled())
    for (const scene of scenes.values()) scene.draw(frame)
    update()
  }
  function toggle() {
    db.motion = enabled() ? 'pause' : 'play'
    save()
    const focus = document.activeElement?.classList.contains('motion-switch')
    refresh()
    if (focus) document.querySelector('.motion-switch')?.focus({ preventScroll: true })
  }
  document.addEventListener('visibilitychange', update)
  reduce.addEventListener?.('change', refresh)
  refresh()
  function redraw(el) {
    scenes.get(el)?.draw(frame)
  }
  return { reset, register, control, toggle, drop, enabled, redraw }
})()
