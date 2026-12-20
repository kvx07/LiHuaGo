'use strict'
// One shared clock for visible game art. Instructional experiments own their scientific time.
const islandMotion = (() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
  // Reading the listener's .matches during a frame can consume a pending
  // media change in Chromium. Keep one published value for every scene.
  let systemReduced = reduce.matches
  const scenes = new Map()
  let frame = 0,
    request = null,
    last = 0,
    timer = null
  const enabled = () => db.motion === 'play' || (db.motion !== 'pause' && !systemReduced)
  function active() {
    return enabled() && !document.hidden && Array.from(scenes.values()).some((s) => s.visible)
  }
  function update() {
    if (!active()) {
      if (request !== null) cancelAnimationFrame(request)
      if (timer !== null) clearTimeout(timer)
      request = timer = null
      return
    }
    if (request !== null) return
    // Only the moving traveller needs intermediate frames. Never advance
    // the sea, lights or other canvases at the character's frame rate.
    if (Array.from(scenes.values()).some((s) => s.visible && s.walking)) {
      if (timer !== null) clearTimeout(timer)
      timer = null
      request = requestAnimationFrame(tick)
      return
    }
    if (timer !== null) return
    // Skip the idle frames between actual draws, without changing simulation clocks.
    const lapse = 1000 / (db.lite ? 6 : 12)
    const delay = lapse - (performance.now() - last)
    if (delay > 16)
      timer = setTimeout(() => {
        timer = null
        update()
      }, delay - 10)
    else request = requestAnimationFrame(tick)
  }
  function paint(scene, now = performance.now()) {
    scene.walking = scene.draw(frame, now) === true
    scene.painted = now
  }
  function tick(now) {
    request = null
    const ambient = now - last >= 1000 / (db.lite ? 6 : 12) - 1
    if (ambient) {
      last = now
      frame += db.lite ? 2 : 1
    }
    for (const [el, scene] of scenes) {
      if (!el.isConnected) drop(el)
      else if (
        scene.visible &&
        (ambient || (scene.walking && now - scene.painted >= 1000 / (db.lite ? 18 : 60) - 1))
      )
        paint(scene, now)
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
    // Theme and width changes can replace the painter on a visible canvas.
    // Observing the same element again won't trigger an initial callback.
    const scene = { draw, visible: scenes.get(el)?.visible ?? !observer }
    paint(scene)
    scenes.set(el, scene)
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
    document.body.classList.toggle('lite', !!db.lite)
    document.body.classList.toggle('still', !enabled() || !!db.lite)
    for (const scene of scenes.values()) paint(scene)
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
  function preferenceChanged(event) {
    systemReduced = event.matches
    refresh()
  }
  if (reduce.addEventListener) reduce.addEventListener('change', preferenceChanged)
  else reduce.addListener?.(preferenceChanged)
  refresh()
  function redraw(el) {
    const scene = scenes.get(el)
    if (scene) paint(scene)
    update()
  }
  return { reset, register, control, toggle, drop, enabled, redraw, refresh }
})()
