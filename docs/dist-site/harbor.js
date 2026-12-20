'use strict'
;
// voyage.js
'use strict'
// A voyage belongs to a topic, never to a view mode. The four graded
// questions and the delayed transfer still use the ordinary exercise log.
const islandMissions = Object.create(null)
const islandCrew = {
  pilot: ['领航员', '闻潮'],
  belt: ['机械师', '岑舟'],
  flight: ['测绘员', '云岫'],
  cell: ['电气师', '林澈'],
  tower: ['研究员', '陶宁'],
}
const islandSites = {
  'P04-3': 'belt',
  'P05-2': 'flight',
  'C06-2': 'cell',
  'C10-2': 'tower',
}
const tripModes = {
  explore: ['探索', '走进现场，跟着同伴观察、动手、推导。', 'map'],
  focus: ['专注', '收起剧情，直接接着上次的学习步骤。', 'book'],
  sprint: ['冲刺', '先独立解题，再从卡住的地方回看原理。', 'bolt'],
}
const tripSteps = ['', '观察', '操作', '发现', '推导', '引导', '独立', '真题']
const tripKeys = ['', 'observe', 'operate', 'discover', 'derive', 'guide', 'practice', 'challenge']
const tripName = () => db.traveler.name || '见习员'
const tripLook = () => (dockArt.validLook(db.traveler.look) ? db.traveler.look : dockArt.defaultLook)
const tripMode = () => (Object.hasOwn(tripModes, db.traveler.mode) ? db.traveler.mode : 'explore')
const tripNPC = (s) => islandSites[s.id] || islandMissions[s.id]?.crew || (s.sub === 'P' ? 'belt' : 'cell')
const tripHint = (s) => islandCrew[tripNPC(s)][1]
const tripSaved = (s) => db.voyages[s.id]
const tripState = (s) => (db.voyages[s.id] ??= { tasks: {} })
const tripQuestionKey = (n, i, paper = '') => n + '.' + i + (paper ? '@' + paper : '')
const tripPapers = (s) => examLinks[s.id] || {}
const tripTask = (s, n, i, paper) => tripSaved(s)?.tasks?.[tripQuestionKey(n, i, paper)]
const tripCount = (s, n) =>
  n === 6 ? s.qs.length : n === 7 ? 2 : islandMissions[s.id]?.[tripKeys[n]]?.steps?.length || 0
function tripDone(s, n) {
  const state = tripSaved(s)
  if (n === 6) return complete(s)
  if (!state) return false
  if (n === 2) return !!state.operation
  if (n === 7) return !!state.passedPaper
  const count = tripCount(s, n)
  return count > 0 && Array.from({ length: count }, (_, i) => tripTask(s, n, i)).every((t) => !!t?.passed)
}
function tripCleared(s) {
  return Array.from({ length: 7 }, (_, i) => i + 1).filter((n) => tripDone(s, n))
}
function tripRepaired(s) {
  // The operation repairs the physical site. Independent work proves the
  // repair is reliable. Historical evidence survives a later revision.
  return !!tripSaved(s)?.operation && s.qs.every((q) => stat(q).best)
}
function tripNext(s, mode = tripMode()) {
  const v = tripSaved(s)
  if (mode === 'sprint') return (s.transfer && due(s.transfer)) || !complete(s) ? 6 : 7
  const pending = flowResume(s)
  if (pending) return pending.stage
  if (complete(s)) return s.transfer && due(s.transfer) ? 6 : 7
  if (v?.stage && !tripDone(s, v.stage)) return v.stage
  for (let n = 1; n <= 7; n++) if (!tripDone(s, n)) return n
  return s.transfer && due(s.transfer) ? 6 : 7
}
function tripRoute(s, n, step, challenge) {
  return (
    'quest/' +
    s.id +
    (n
      ? '/' +
        n +
        (Number.isInteger(step)
          ? '/' + (step + 1) + (challenge ? '/' + encodeURIComponent(challenge) : '')
          : '')
      : '')
  )
}
function tripEntry(s) {
  return tripRoute(s, tripMode() === 'explore' ? 0 : tripNext(s))
}
function tripLabel(s) {
  if (tripMode() === 'sprint') return tripNext(s) === 7 ? '真题挑战' : '独立训练'
  if (tripMode() === 'focus') return tripSaved(s)?.stage ? '继续学习' : '专注学习'
  return tripSaved(s)?.stage ? '继续探索' : '探索闯关'
}
function harborTitle(route, args) {
  if (route === 'quest') return [route, bySkill[args[0]]?.name || '探索闯关']
  const label = { world: '海岛探索', arrival: '初次入岛', tailor: '航行档案', honors: '能力成就' }[route]
  return label ? [route, label] : null
}
let closeHarbor
function leaveHarbor() {
  const drop = closeHarbor
  closeHarbor = null
  drop?.()
}
function tripNickname(raw) {
  const clean = String(raw ?? '')
    .normalize('NFC')
    .replace(/[\u0000-\u001f\u007f-\u009f\u200b\u200e\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  const chars =
    typeof Intl.Segmenter === 'function'
      ? Array.from(new Intl.Segmenter('zh', { granularity: 'grapheme' }).segment(clean), (g) => g.segment)
      : Array.from(clean)
  let name = ''
  for (const ch of chars.slice(0, 10)) {
    if (name.length + ch.length > 40) break
    name += ch
  }
  return name.trim()
}
function validVoyages(x) {
  const map = (v) => !!v && typeof v === 'object' && !Array.isArray(v)
  const natural = (v, n = 1e8) => Number.isSafeInteger(v) && v >= 0 && v <= n
  const flag = (v) => v === undefined || typeof v === 'boolean'
  const text = (v, n = 150) => typeof v === 'string' && v.length <= n
  const a = x.traveler === undefined ? {} : x.traveler
  if (
    !map(a) ||
    (a.name !== undefined && (!text(a.name, 40) || !a.name.trim() || tripNickname(a.name) !== a.name)) ||
    (a.look !== undefined && !dockArt.validLook(a.look)) ||
    (a.mode !== undefined && !Object.hasOwn(tripModes, a.mode)) ||
    (a.season !== undefined && (typeof a.season !== 'string' || !Object.hasOwn(shoreSeasons, a.season))) ||
    (a.minutes !== undefined && !studyBudgets.includes(a.minutes)) ||
    !flag(a.sound) ||
    !flag(a.arrived) ||
    (a.badge !== undefined && !natural(a.badge, 11)) ||
    (a.reply !== undefined && !natural(a.reply, 2)) ||
    (a.introSub !== undefined && !['P', 'C'].includes(a.introSub))
  )
    return false
  if (x.voyages === undefined) return true
  if (!map(x.voyages)) return false
  return Object.entries(x.voyages).every(([id, v]) => {
    if (
      !Object.hasOwn(bySkill, id) ||
      bySkill[id].custom ||
      !Object.hasOwn(islandMissions, id) ||
      !map(v) ||
      !map(v.tasks) ||
      !natural(v.stage ?? 0, 7) ||
      !flag(v.shelved) ||
      (v.spots !== undefined &&
        (!map(v.spots) || !Object.entries(v.spots).every(([k, i]) => /^[1-7]$/.test(k) && natural(i, 15)))) ||
      !natural(v.visited ?? 0, 1e15) ||
      !natural(v.spot ?? 0, 15) ||
      (v.controls !== undefined && (!map(v.controls) || JSON.stringify(v.controls).length > 1536))
    )
      return false
    const op = v.operation
    if (op !== undefined && (!map(op) || !natural(op.day) || !text(op.note) || !flag(op.solo))) return false
    if (v.passedPaper !== undefined && !Object.hasOwn(examLinks[id] || {}, v.passedPaper)) return false
    if (
      v.paper !== undefined &&
      (!map(v.paper) ||
        !Object.hasOwn(examLinks[id] || {}, v.paper.key) ||
        !flag(v.paper.started) ||
        !flag(v.paper.drill) ||
        !flag(v.paper.variant))
    )
      return false
    return Object.entries(v.tasks).every(([key, r]) => {
      const row = /^([134567])\.(\d{1,2})(?:@(.+))?$/.exec(key)
      if (
        !row ||
        !map(r) ||
        !natural(r.tries ?? 0) ||
        !natural(r.attempt ?? 0) ||
        !natural(r.day ?? 0) ||
        !natural(r.hints ?? 0, 5) ||
        (r.time !== undefined && (!Number.isFinite(r.time) || r.time < 0 || r.time > 86400)) ||
        ![r.weak, r.passed, r.help, r.solo, r.revealed, r.reference].every(flag) ||
        (r.result !== undefined && !['wrong', 'correct', 'shown', 'grading'].includes(r.result)) ||
        (r.value !== undefined && !text(r.value, 1600) && !natural(r.value, 12)) ||
        (r.points !== undefined && (!Array.isArray(r.points) || !r.points.every((i) => natural(i, 12)))) ||
        (r.order !== undefined &&
          (!Array.isArray(r.order) || !r.order.every((i) => natural(i, 12)) || r.order.length > 12))
      )
        return false
      const stage = +row[1],
        spot = +row[2],
        paper = row[3]
      if (key !== tripQuestionKey(stage, spot, paper)) return false
      if (stage === 7 ? !Object.hasOwn(examLinks[id] || {}, paper) || spot > 1 : !!paper) return false
      const q = stage === 6 ? questions[id + '_' + spot] : undefined
      const task =
        stage === 7
          ? examLinks[id][paper][spot ? 'variant' : 'drill']
          : stage === 6
            ? q
            : islandMissions[id]?.[tripKeys[stage]]?.steps?.[spot]
      if (!task) return false
      const opts = q?.type === 'pick' ? q.ans : task.options
      if (
        r.order &&
        (!opts ||
          r.order.length !== opts.length ||
          new Set(r.order).size !== opts.length ||
          r.order.some((j) => j >= opts.length))
      )
        return false
      if (
        r.value !== undefined &&
        (opts ? !natural(r.value, opts.length - 1) : !text(r.value, q?.type === 'written' ? 1600 : 96))
      )
        return false
      if (r.reference && !r.help) return false
      if (r.pad !== undefined && (!map(r.pad) || !validInk({ keys: [key], scratch: { [key]: r.pad } })))
        return false
      if (
        r.excluded !== undefined &&
        (!opts ||
          !Array.isArray(r.excluded) ||
          r.excluded.length > opts.length ||
          new Set(r.excluded).size !== r.excluded.length ||
          !r.excluded.every((j) => natural(j, opts.length - 1)))
      )
        return false
      if (r.result === 'grading' && (!r.points || q?.type !== 'written')) return false
      if (
        r.points &&
        (q?.type !== 'written' ||
          r.points.some((j) => j >= q.ans.points.length) ||
          new Set(r.points).size !== r.points.length)
      )
        return false
      return true
    })
  })
}
// No network, samples or background track. Create the audio graph only
// after the first voluntary interaction and keep the envelope short.
const harborSound = (() => {
  let audio, bus
  const motifs = {
    tap: [[0, 880, 0.055]],
    start: [
      [0, 392, 0.16],
      [0.105, 587.33, 0.17],
      [0.21, 783.99, 0.24],
    ],
    good: [
      [0, 587.33, 0.13],
      [0.085, 783.99, 0.21],
    ],
    bad: [
      [0, 392, 0.11],
      [0.09, 329.63, 0.19],
    ],
    finish: [
      [0, 392, 0.2],
      [0.105, 493.88, 0.18],
      [0.21, 587.33, 0.24],
      [0.365, 880, 0.33],
      [0.365, 783.99, 0.3],
    ],
  }
  function mute() {
    if (bus) bus.gain.setTargetAtTime(0, audio.currentTime, 0.01)
  }
  function play(name) {
    if (!db.traveler.sound || !Object.hasOwn(motifs, name) || document.hidden) return
    try {
      const Context = window.AudioContext || window.webkitAudioContext
      if (!Context) return
      if (!audio) {
        audio = new Context()
        bus = audio.createGain()
        bus.gain.value = 0.072
        bus.connect(audio.destination)
      }
      if (audio.state === 'suspended') audio.resume().catch(() => {})
      const now = audio.currentTime + 0.01
      bus.gain.setTargetAtTime(0.072, now, 0.01)
      for (const [at, hz, duration] of motifs[name]) {
        const t = now + at,
          osc = audio.createOscillator(),
          amp = audio.createGain()
        osc.type = 'triangle'
        osc.frequency.value = hz
        amp.gain.setValueAtTime(0.001, t)
        amp.gain.linearRampToValueAtTime(0.82, t + 0.006)
        amp.gain.exponentialRampToValueAtTime(0.001, t + duration)
        osc.connect(amp).connect(bus)
        osc.start(t)
        osc.stop(t + duration + 0.01)
      }
    } catch {
      /* A locked-down school browser can still run every activity. */
    }
  }
  return { mute, play }
})()
glyphs.speaker = 'M3 9h4l5-4v14l-5-4H3z M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14'
glyphs.silent = 'M3 9h4l5-4v14l-5-4H3z M16 10l5 5m-5 0 5-5'
glyphs.medal = 'M6 14 4 22l5-2 3 2 3-2 5 2-2-8M19 9a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM10 9l1.5 1.5L15 7'
function tripSound() {
  const active = !!db.traveler.sound,
    label = active ? '关闭音效' : '开启音效'
  return btn(
    icon(active ? 'speaker' : 'silent', 18),
    'tripSound',
    'trip-sound',
    `title="${label}" aria-label="${label}" aria-pressed="${active}"`
  )
}
handlers.tripSound = () => {
  if (!window.AudioContext && !window.webkitAudioContext) return toast('当前浏览器不支持音效')
  db.traveler.sound = !db.traveler.sound
  if (db.traveler.sound) harborSound.play('start')
  else harborSound.mute()
  save()
  for (const el of document.querySelectorAll('.trip-sound')) {
    const focus = el === document.activeElement
    const parent = el.parentElement
    el.outerHTML = tripSound()
    if (focus) parent.querySelector('.trip-sound')?.focus({ preventScroll: true })
  }
}
function modeTabs() {
  return `<div class="trip-modes" role="group" aria-label="学习模式，三种模式共用进度">${Object.entries(
    tripModes
  )
    .map(([k, [name, desc, svg]]) =>
      btn(
        icon(svg, 16) + name,
        'tripMode:' + k,
        '',
        `title="${esc(desc)}" aria-pressed="${tripMode() === k}"`
      )
    )
    .join('')}</div>`
}
handlers.tripMode = (name) => {
  if (!Object.hasOwn(tripModes, name) || name === tripMode()) return
  db.traveler.mode = name
  save()
  harborSound.play('tap')
  const s = bySkill[args[0]]
  if (route === 'quest' && s && name === 'sprint' && !(+args[1] >= 6)) jump(tripRoute(s, tripNext(s)), true)
  else if (route === 'quest' && s && !/^[1-7]$/.test(args[1]) && name === 'focus')
    jump(tripRoute(s, tripNext(s)), true)
  else render(false)
  toast(tripModes[name][1])
  document.querySelector(`[data-act="tripMode:${name}"]`)?.focus({ preventScroll: true })
}
function tripSpeak(npc, text, tail = '', extra = '') {
  const [job, name] = islandCrew[npc]
  return `<div class="trip-speech ${extra}"><div class="trip-face">${dockArt.face(npc, 58)}</div><div><div class="trip-from">${esc(name)}<small>${esc(job)}</small></div><p>${esc(text)}</p>${tail}</div></div>`
}
function tripToolbar(s) {
  const target = s ? 'world/' + s.sub + '/' + s.id : 'home'
  return `<div class="trip-tools">
       ${btn(icon('back', 17) + (s ? '海岛' : '学习台'), 'go:' + target, 'text trip-back')}
       ${s ? `<span class="trip-loc">${esc(islandMissions[s.id].title)}</span>` : ''}
       <span class="spacer"></span>${modeTabs()}${tripSound()}
       </div>`
}
function tripMast(logo, s) {
  const back = btn(icon('back', 16) + '海岛', 'go:world/' + s.sub + '/' + s.id, 'text trip-back')
  return `<div class="wrap top quest-mast">${logo}${back}<span class="trip-loc">${esc(islandMissions[s.id].title)}</span><span class="spacer"></span>${modeTabs()}${tripSound()}</div>`
}
;
// harbor-landmarks.js
'use strict'
const islandPanorama = (() => {
  const {
    sheet,
    paint,
    random,
    round,
    mix,
    range,
    pineTree,
    coast,
    night,
    outline,
    slate,
    silver,
    beam,
    surf,
    mint,
    foam,
    orange,
    red,
    dark,
    edge,
    ivory,
    copper,
    cider,
    shadow,
    steel,
    pine,
    jade,
    leaf,
  } = shoreInk
  const { lamp, wire, platform, dock, crate, rocks, bush, cottage, lighthouse, beacon, trawler, gulls } =
    harborProps
  const { sin, cos, PI, abs, floor, max, min } = Math
  const copperLight = '#f8aa60',
    deep = '#111c30',
    salt = '#a8cab7',
    ink = '#102036',
    teal = '#31656e'
  const keys = Object.keys(islandSites)
  function crane(b, x, y, z, work) {
    const { r, line, poly, pt } = b
    function bar(x1, y1, x2, y2, n = 3) {
      line(x1, y1, x2, y2, dark, n)
      line(x1 + 0.5, y1, x2 + 0.5, y2, copper, n - 1)
      line(x1, y1, x2, y2, copperLight)
    }
    for (const j of [-12, 11]) bar(x + j, y - 4, x + j * 0.34, y - z + 9, 4)
    bar(x - 10, y - 29, x + 8, y - 29, 4)
    line(x - 8, y - 4, x + 7, y - 28, edge, 2)
    line(x + 8, y - 4, x - 7, y - 28, edge, 2)
    for (let j = 0; j < 7; j++) {
      r(x - 4, y - 9 - 4 * j, 7, 1, shadow)
      pt(x - 4, y - 9 - 4 * j, cider)
    }
    bar(x - 5, y - 30, x - 4, y - z, 4)
    bar(x + 3, y - 29, x + 3, y - z, 3)
    r(x - 19, y - z + 3, 34, 9, night)
    r(x - 19, y - z + 3, 34, 2, orange)
    r(x - 18, y - z + 6, 18, 4, red)
    r(x - 16, y - z + 6, 11, 1, cider)
    r(x + 5, y - z - 3, 10, 13, night)
    r(x + 5, y - z - 2, 9, 10, cider)
    r(x + 6, y - z - 1, 7, 5, teal)
    r(x + 7, y - z - 1, 4, 3, work ? ivory : silver)
    r(x + 9, y - z - 1, 1, 5, edge)
    r(x - 7, y - z - 15, 5, 19, dark)
    r(x - 6, y - z - 15, 2, 17, cider)
    line(x - 4, y - z - 13, x - 22, y - z + 4, shadow)
    const reach = z - 1
    wire(b, x - 5, y - z - 14, x + reach, y - z - 27, 2)
    wire(b, x - 4, y - z - 15, x + 20, y - z - 12, 1)
    const slope = (u) => y - z - round((u * 24) / reach)
    for (let j = 0; j < reach; j += 5) {
      const high = slope(j) - 4,
        low = slope(j) + 1
      const end = min(j + 5, reach)
      line(x + j, j % 10 === 0 ? low : high, x + end, slope(end) + (j % 10 ? -0 : -4), copper, 2)
    }
    bar(x, y - z + 1, x + reach, slope(reach), 3)
    bar(x - 1, y - z - 6, x + reach, slope(reach) - 6, 3)
    r(x + reach - 2, slope(reach) - 7, 6, 10, dark)
    r(x + reach - 1, slope(reach) - 6, 4, 6, orange)
    pt(x + reach, slope(reach) - 4, ivory)
    r(x - 10, y - z + 14, 21, 3, shadow)
    r(x - 9, y - z + 14, 19, 1, cider)
    for (let i = 0; i < 8; i++) r(x - 24 + i * 3, y - 3, 3, 3, i % 2 ? dark : beam)
    lamp(b, x - 4, y - z - 20, work, 10)
  }
  function freight(b, x, y, z, work, t) {
    const { r, line } = b
    const sy = y - z - 21
    const drop = work ? round(sin(t * 0.038) * 6) : 6
    r(x - 2, sy, 1, z - 19 + drop, night)
    r(x + 1, sy + 2, 1, z - 20 + drop, night)
    r(x - 3, y - 45 + drop, 6, 5, dark)
    r(x - 2, y - 45 + drop, 4, 3, work ? beam : cider)
    line(x, y - 40 + drop, x - 6, y - 34 + drop, edge)
    line(x, y - 40 + drop, x + 5, y - 34 + drop, edge)
    crate(b, x - 7, y - 20 + drop, 14, work ? 'teal' : 'wood')
  }
  function flightBridge(b, x, y, s, work) {
    const { line, r, poly } = b
    const start = x - s,
      end = x + s,
      gap = round(s * 0.32)
    for (const side of [-1, 1]) {
      const a = x + s * side
      r(a - 4, y, 9, 20, night)
      r(a - 2, y, 3, 20, teal)
      r(a - 5, y + 19, 11, 3, steel)
      r(a - 3, y - 43, 6, 45, shadow)
      r(a - 2, y - 43, 2, 41, copper)
      r(a, y - 43, 1, 42, cider)
      r(a - 4, y - 41, 8, 3, edge)
      r(a - 4, y - 22, 8, 3, edge)
      wire(b, a, y - 42, a + s * side, y - 2, 5, edge)
      if (work) {
        wire(b, a, y - 43, x, y - 12, 7, outline)
        wire(b, a, y - 42, x, y - 11, 7, copperLight)
        for (let j = 8; j < s; j += 7) {
          const k = j / s
          const sy = y - 41 + 31 * k + 28 * k * (1 - k)
          r(a - side * j, sy, 1, y - sy, edge)
        }
      } else {
        const reach = s * 0.48
        wire(b, a, y - 43, a - reach * side, y + 4, 6, outline)
        wire(b, a + 1, y - 44, a - reach * side + 1, y + 4, 6, copper)
        r(a - 10 * side, y - 16, 1, 16, shadow)
      }
      lamp(b, a, y - 48, work, 9)
    }
    const span = (x, w) => {
      platform(b, x, y, w, true)
      for (let i = 2; i < w; i += 9) r(x + i, y - 5, 1, 6, edge)
      r(x, y - 5, w, 1, edge)
      r(x, y - 5, w - 1, 1, steel)
      for (let i = 3; i < w; i += 4) r(x + i, y + 1, 2, 1, salt)
    }
    span(start - 15, s + 15 - gap)
    span(x + gap, s + 15 - gap)
    if (work) span(x - gap, 2 * gap)
    else
      for (const d of [-1, 1]) {
        line(x + gap * d, y + 4, x + (gap - 6) * d, y + 9, shadow, 2)
        line(x + gap * d, y + 5, x + (gap - 2) * d, y + 15, copper, 2)
        r(x + (gap + 1) * d - 1, y - 7, 3, 7, red)
        r(x + (gap + 1) * d - 1, y - 5, 3, 2, ivory)
      }
    r(x + s - 18, y - 9, 17, 9, outline)
    r(x + s - 17, y - 8, 15, 4, teal)
    r(x + s - 17, y - 7, 14, 2, surf)
    for (const v of [x + s - 15, x + s - 6]) r(v, y - 2, 4, 4, night)
    if (work) crate(b, x + s - 15, y - 8, 10)
  }
  function drone(b, x, y, t, work) {
    const { r, line, pt } = b
    if (work) x += round(sin(t * 0.024) * 14)
    y += round(sin(t * 0.17))
    r(x - 14, y, 29, 2, dark)
    r(x - 5, y - 3, 11, 8, dark)
    r(x - 4, y - 2, 9, 4, silver)
    r(x - 3, y - 2, 7, 1, ivory)
    r(x - 3, y, 7, 3, teal)
    r(x - 1, y, 3, 2, work ? surf : beam)
    for (const side of [-1, 1]) {
      const u = x + 13 * side
      r(u - 2, y - 3, 5, 5, outline)
      r(u - 1, y - 2, 3, 2, side === 1 ? orange : surf)
      r(u, y - 6, 1, 3, night)
      const k = t % 3 === 0 ? 3 : 7
      r(u - k, y - 6, k * 2, 1, shadow)
      r(u + k - 2, y - 6, 2, 1, mint)
      r(x + 4 * side, y + 2, 1, 4, shadow)
    }
    if (!work) {
      r(x, y + 5, 1, 2, outline)
      crate(b, x - 5, y + 17, 10, 'red')
    }
  }
  function dome(b, x, y, z, work) {
    const { r, line, oval, poly, pt, glow, clip } = b
    const t = y - z
    function pipe(x, y, n, h, c) {
      r(x - 1, y - 1, n + 3, 6, outline)
      r(x - 1, y - 1, 6, h + 1, outline)
      r(x, y, n, 3, c)
      r(x, y, 4, h, c)
      r(x + 1, y + 1, 1, h - 1, copperLight)
      r(x + 1, y + 1, n, 1, beam)
      for (let j = 5; j < h; j += 11) {
        r(x - 2, y + j, 7, 3, night)
        r(x - 1, y + j, 6, 1, salt)
      }
    }
    for (const dx of [-17, -9, 15]) {
      const k = dx % 3 ? 10 : 4
      r(x + dx, t - k, 6, z + k, dark)
      r(x + dx + 1, t - k, 4, z + k, steel)
      r(x + dx + 2, t - k, 2, z + k, silver)
      r(x + dx - 1, t - k - 3, 8, 4, shadow)
      r(x + dx - 1, t - k - 3, 8, 1, reed)
      for (let j = 0; j < 3; j++) r(x + dx + 1, t - k + 3 + j * 8, 4, 3, red)
    }
    r(x - 4, t - 21, 2, 25, night)
    r(x - 7, t - 17, 8, 2, shadow)
    r(x - 10, t - 13, 14, 2, shadow)
    r(x - 6, t - 9, 6, 6, dark)
    lamp(b, x - 3, t - 26, work, 12)
    pipe(x - 28, t + 27, 35, z - 24, copper)
    r(x - 21, t + 10, 42, z - 10, dark)
    r(x - 20, t + 11, 39, z - 12, steel)
    r(x - 16, t + 12, 25, z - 13, teal)
    r(x - 13, t + 13, 19, z - 15, outline)
    for (let i = 0; i < 4; i++) {
      r(x - 12 + i * 4, t + 15, 3, z - 23, work ? jade : '#506f80')
      r(x - 12 + i * 4, t + 18, 2, z - 31, work ? mint : silver)
    }
    for (const c of [-18, 8, 15]) {
      r(x + c, t + 10, 3, z - 12, shadow)
      r(x + c, t + 10, 1, z - 12, reed)
    }
    const dome = t + 15
    clip(x - 23, t - 8, 46, 24, () => {
      oval(x, dome, 21, 21, dark)
      oval(x, dome, 20, 20, '#2f5d6d')
      oval(x - 4, dome, 15, 19, work ? '#3c978b' : '#487c80')
      oval(x - 9, dome - 10, 7, 5, work ? surf : salt)
      r(x - 11, t + 1, 6, 2, ivory)
      r(x - 14, t + 4, 4, 1, mint)
      for (let j = -20; j < 20; j += 10) line(x - 2, t - 4, x + j, dome, '#1e4957')
      r(x - 19, t + 9, 38, 1, teal)
      r(x - 17, t + 5, 33, 1, salt)
      r(x - 8, t - 4, 15, 3, copper)
      r(x - 6, t - 4, 12, 1, copperLight)
    })
    r(x - 23, dome, 46, 5, night)
    r(x - 22, dome + 1, 44, 1, reed)
    for (let i = 0; i < 11; i++) r(x - 21 + i * 4, dome + 3, 2, 1, i % 2 ? shadow : steel)
    r(x - 23, y - 9, 46, 3, edge)
    r(x - 22, y - 9, 44, 1, reed)
    for (let i = 0; i < 4; i++) {
      r(x - 8 + i * 5, y - 5, 3, 3, work ? beam : silver)
      if (work) glow(x - 8 + i * 5, y - 4, 5, '#fa9e53', 0.26)
    }
    r(x - 22, y - 1, 44, 2, dark)
    if (work) glow(x - 4, t + 28, 21, '#67e0b1', 0.22)
  }
  const reed = '#ce8a64'
  function rush(b, x, y, height, t) {
    const { r, pt, alpha } = b
    alpha(0.8, () => {
      for (let j = 0; j < 4; j++) {
        const u = (t + j * 15) % 60
        const offset = round(u * 0.106 + 1.5 * sin(u * 0.09))
        const n = round(u * 0.049) + 1
        alpha(0.8 * (1 - u / 60), () => {
          r(x + offset, y - round(u * 0.41), n * 2, n + 1, '#f6e6ce')
          r(x + offset - 1, y - round(u * 0.41) + 1, n + 1, n, ivory)
        })
      }
    })
  }
  function headland(b, pal, x, y, w, h, seed = 789) {
    const rand = random(seed)
    rocks(b, x, y, w, h, pal, seed, x > b.w / 2 ? -1 : 1)
    for (let j = 0; j < w * 0.18; j++) {
      const offset = round((rand() - 0.5) * w)
      const top = y + round(h * 0.59 * ((abs(offset) / w) * 2) ** 4)
      const len = round(9 + rand() * max(6, h * 0.47))
      if (j < w * 0.09) pineTree(b, x + offset, top, len, pal.trees[1], pal.trees[2], rand() * 2)
      if (j % 2 === 0) bush(b, x + offset, top + 1, round(2 + rand() * 6), rand, pal)
    }
    for (let a = 0; a < w / 3; a++) {
      const u = x - w * 0.46 + rand() * w * 0.91,
        v = y + h + round(rand() ** 2 * h * 0.46)
      b.r(u, v, 2 + rand() * 6, 1, pal.trees[0])
    }
  }
  function frameQuay(b, pal, y, wide) {
    const { r, line, poly, pt } = b
    const w = wide ? b.w : b.w * 0.58,
      rand = random(338)
    for (let j = 0; j < w; j += 12) {
      r(j, y, 12, b.h - y, shadow)
      poly([j, y, j + 11, y, j + 9, b.h, j - 2, b.h], j % 36 === 0 ? '#704855' : '#5a3f4a')
      r(j, y + 1, 11, 1, '#ba7555')
      r(j + 2, y + 4, 1, 5, '#483245')
      r(j + 7, y + 2, 2, 1, '#bf8262')
    }
    for (let i = -8; i < w; i += 44) {
      if (i > 94 && i < w * 0.64) continue
      const a = i + 44
      if (a < w && !(a > 94 && a < w * 0.64)) wire(b, i, y - 13, a, y - 13, 6, copperLight)
      r(i - 3, y - 18, 7, 19, dark)
      r(i - 2, y - 17, 3, 17, shadow)
      r(i - 2, y - 16, 1, 13, copper)
      r(i - 4, y - 18, 9, 3, night)
      r(i - 3, y - 19, 7, 1, reed)
      for (const j of [-13, -11]) r(i - 4, y + j, 9, 1, reed)
    }
    platform(b, -3, y + 6, w + 5, true)
    r(0, y + 12, w, 20, night)
    for (const end of [0, 1]) {
      if (!wide && end) break
      const u = end ? b.w - 26 : 5
      for (let j = 0; j < 5; j++) {
        const n = 5 + round(rand() * 6)
        bush(b, u + rand() * 25, y + round(rand() * 14), n, rand, pal)
      }
      if (!end) lamp(b, 36, y - 22, true, 14)
    }
  }
  function layout(w, h) {
    return [
      [round(w * 0.128), round(h * 0.727)],
      [round(w * 0.351), round(h * 0.605)],
      [round(w * 0.628), round(h * 0.476)],
      [round(w * 0.865), round(h * 0.683)],
    ]
  }
  function build(w, h, state = {}) {
    const conditions = state.flags || [0, 0, 0, 0]
    const [crateOk, planeOk, lightOk, towerOk] = conditions
    const total = conditions.reduce((a, b) => a + b, 0)
    const tone = state.theme || (total >= 9 ? 'day' : total >= 2 ? 'amber' : 'storm')
    const small = w < 470,
      piers = layout(w, h)
    const [[cargo, base], [bay, level], [lens, rock], [tank, pad]] = piers
    const film = paint(sheet(w, h))
    const p = coast(film, {
      theme: tone,
      seed: 17542,
      horizon: round(h * 0.512),
      sunX: 0.461,
      sunY: small ? 0.49 : 0.56,
      sunR: small ? 16 : round(h / 10),
      city: false,
    })
    const { pal, sun } = p
    const cliffs = paint(sheet(w, h)),
      deck = paint(sheet(w, h))
    const { r, line, poly, pt } = cliffs

    const rand = random(490)
    for (let i = 0; i < 17; i++) {
      const x = rand() * w
      if (abs(x - sun) < 26) continue
      const t = 4 + rand() * 14
      r(x, p.horizon - t, 2 + floor(rand() * 5), t, pal.ridge[4])
      r(x + 1, p.horizon - 3, 1, 1, pal.flash)
      if (i % 4 === 1) r(x + 1, p.horizon - t - 4, 1, t, pal.ridge[4])
    }
    const bridgeSize = round(w * 0.118)
    headland(cliffs, pal, bay - bridgeSize - 8, level - 2, round(w * 0.092), 34, 221)
    headland(cliffs, pal, bay + bridgeSize + 8, level + 1, round(w * 0.072), 21, 544)
    flightBridge(cliffs, bay, level, bridgeSize, planeOk)
    headland(cliffs, pal, lens, rock + 2, w * 0.172, round(h * 0.25), 120)
    headland(cliffs, pal, lens + round(w * 0.076), rock + 16, round(w * 0.085), round(h * 0.22), 281)
    const hut = lens - (small ? 16 : 32)
    if (!small) cottage(cliffs, hut, rock, 23, 18, lightOk)
    for (let i = 0; i < 4; i++) {
      const top = rock + 6 + i * 6
      line(lens + 1 + i * 6, top, lens + 9 + i * 6, top + 5, dark, 2)
      r(lens + 8 + i * 6, top + 5, 5, 1, silver)
      if (i === 2) lamp(cliffs, lens + 22, top, lightOk)
    }
    lighthouse(cliffs, lens + 4, rock, !!lightOk)
    const end = round(w * 0.988)
    headland(cliffs, pal, end, pad - 15, round(w * 0.24), round(h * 0.277), 707)
    headland(cliffs, pal, tank, pad, round(w * 0.164), round(h * 0.2), 758)
    const z = small ? 40 : 48
    r(lens + 19, rock + 6, 3, 20, outline)
    r(lens + 20, rock + 7, 1, 18, steel)
    r(lens + 16, rock + 9, 9, 2, shadow)
    r(lens + 19, rock + 9, 3, 1, ivory)
    wire(cliffs, lens + 20, rock + 12, tank - 19, pad - z * 0.5, lightOk ? 8 : 15)
    wire(cliffs, lens + 20, rock + 10, tank - 19, pad - z * 0.5 - 4, lightOk ? 6 : 12, steel)
    for (let j = 0; j < 6; j++) {
      const x = tank + round(w * 0.083) + round(rand() * w * 0.08)
      pineTree(cliffs, x, pad - 6, 23 + round(rand() * 58), pal.trees[j % 2], pal.trees[2], -2)
    }
    if (!small) {
      cottage(cliffs, tank + 23, pad - 4, 34, 24, !!towerOk, 1)
      cottage(cliffs, tank - 46, pad + 6, 30, 20, !!towerOk, 2)
    }
    dome(cliffs, tank, pad, z, !!towerOk)
    dock(cliffs, tank - round(w * 0.112), pad, round(w * 0.247), round(h * 0.21), true)
    let m = 0
    while (m < w * 0.2) {
      const u = tank - round(w * 0.1) + m
      r(u, pad - 6, 1, 6, night)
      r(u, pad - 6, 8, 1, steel)
      if (m % 24 === 0) lamp(cliffs, u, pad - 11, towerOk, 6)
      m += 8
    }
    headland(cliffs, pal, round(w * 0.039), base - 16, round(w * 0.214), round(h * 0.254), 723)
    const zc = small ? 42 : 55,
      gear = cargo - (small ? 21 : 25)
    for (let i = 0; i < 6; i++)
      pineTree(cliffs, round(w * 0.04 * rand()), base - 12, 31 + rand() * 56, pal.trees[0], pal.trees[2], 2)
    dock(cliffs, -3, base, round(w * 0.24), round(h * 0.15))
    crane(cliffs, gear, base, zc, crateOk)
    if (!small) {
      cottage(cliffs, cargo - 63, base - 4, 42, 24, !!crateOk, 2)
      cottage(cliffs, cargo - 83, base - 2, 38, 18, !!crateOk)
    }
    for (let j = 0; j < (small ? 2 : 4); j++)
      crate(cliffs, gear - 24 + j * 14, base, 14, ['red', 'wood', 'teal', 'wood'][j])
    crate(cliffs, gear - 24, base - 14, 12, 'teal')
    for (let j = 0; j < 6; j++) {
      const x = cargo - 11 + j * 6
      r(x, base - 6, 8, 5, night)
      r(x, base - 6, 7, 1, silver)
      r(x + 2, base - 4, 2, 2, steel)
    }
    lamp(cliffs, cargo + round(w * 0.098), base - 6, crateOk, 10)
    lamp(cliffs, cargo - 25, base - 15, crateOk, 12)
    const prow = h - (state.arrival ? 16 : 8)
    const ax = round(w * 0.39),
      bx = round(w * 0.585)
    if (state.arrival) frameQuay(deck, pal, prow, true)
    for (const side of [0, 1]) {
      const x = side ? w - 4 : 0
      if (!small)
        for (let j = 0; j < 4; j++) {
          const sx = x + (side ? -1 : 1) * round(rand() * 21)
          pineTree(deck, sx, h + 5, 41 + rand() * 47, deep, pal.trees[(j % 2) + 1])
        }
      for (let i = 0; i < (small ? 6 : 13); i++) {
        const u = x + (side ? -1 : 1) * rand() * w * 0.083
        const y = h + 2 - round((1 - (abs(x - u) / w) * 11) * 25)
        bush(deck, u, y, 3 + floor(rand() * 7), rand, pal)
      }
    }
    const faces = state.arrival
      ? [
          dockArt.player(state.look),
          dockArt.player(state.look, 0, true),
          dockArt.player('pilot'),
          dockArt.player('pilot', 0, true),
          dockArt.player('pilot', 0, false, 1),
        ]
      : null
    const flies = Array.from({ length: 14 }, () => [
      round(rand() * w),
      h - round(rand() * h * 0.23),
      round(rand() * 70),
    ])
    function scene(b, t) {
      b.layer(film.cv)
      p.shimmer(b, t)
      gulls(b, t, sun - (small ? 29 : 51), p.cy - 14, 0.86, shadow)
      b.layer(cliffs.cv)
      beacon(b, lens + 4, rock - 60, t, lightOk)
      freight(b, gear + zc, base, zc, crateOk, t)
      drone(b, bay, level - 46, t, planeOk)
      if (towerOk) rush(b, tank - 16, pad - z - 15, 16, t)
      if (crateOk)
        for (let j = 0; j < 6; j++) b.r(cargo - 11 + j * 6 + (floor(t / 2) % 6), base - 6, 2, 1, beam)
      trawler(
        b,
        round(w * 0.442 + sin(t * 0.009) * w * 0.066),
        round(h * (state.arrival ? 0.748 : 0.835) + sin(t * 0.16)),
        1,
        lightOk
      )
      if (!state.arrival && total >= 5) {
        b.alpha(0.65, () => gulls(b, t + 40, w * 0.76, p.cy * 0.75, 0.65, pal.ridge[2]))
      }
      b.layer(deck.cv)
      if (state.arrival) {
        b.layer(faces[t % 73 < 2 ? 1 : 0], ax - 14, prow - 40)
        b.layer(faces[t % 61 < 2 ? 3 : state.call ? 4 : 2], bx + 14, prow - 40, -1)
      }
      for (const [x, y, phase] of flies) {
        const progress = (phase + t) % 95
        if (progress > 45) continue
        const u = round(x + sin(progress * 0.1) * 6),
          v = y - floor(progress * 0.45)
        if (x < w * 0.23 || x > w * 0.77) {
          b.pt(u, v, progress > 8 && progress < 33 ? beam : copperLight)
          if (progress > 14 && progress < 21) b.glow(u, v, 4, '#ffbe68', 0.34)
        }
      }
    }
    return { scene, piers, tone }
  }
  return { keys, build, layout }
})()
;
// harbor-pier.js
'use strict'
function portLevel(s) {
  const v = tripSaved(s)
  if (!v?.operation) return 0
  if (!tripRepaired(s)) return 1
  return v.passedPaper ? 3 : 2
}
function portFlags() {
  return islandPanorama.keys.map((id) => portLevel(bySkill[id]))
}
function portScene({ arrival = false, pins = false, label = '', caption = '', control = true } = {}) {
  const desc = arrival
    ? '薄暮中的码头。返航船停在港口，栈桥中间断开，山顶灯塔的窗户暗着。'
    : '从左向右是货站、断桥、灯塔和反应塔。选择地点查看现场。'
  return `<div class="port-scene${arrival ? ' prologue' : ''}">
      <canvas id="dockView" width="560" height="222" role="img" aria-label="${esc(label || desc)}"></canvas>
      ${caption ? `<div class="port-title">${caption}</div>` : ''}
      ${pins ? '<div class="port-sites" id="portSites" role="group" aria-label="选择现场，可用左右方向键"></div>' : ''}
      ${control ? islandMotion.control() : ''}
    </div>`
}
function mountPort(options = {}) {
  const cv = $('dockView'),
    media = window.matchMedia('(max-width: 640px)')
  let painter, panorama
  function mount() {
    const compact = media.matches
    cv.width = compact ? 316 : 560
    cv.height = compact ? (options.region ? 234 : 223) : 222
    painter = dockArt.paint(cv)
    panorama = (options.region ? islandOverlook : islandPanorama).build(cv.width, cv.height, options)
    islandMotion.drop(cv)
    islandMotion.register(cv, (t) => panorama.scene(painter, t))
    options.resize?.(panorama.piers, cv.width, cv.height)
  }
  mount()
  media.addEventListener?.('change', mount)
  return () => {
    islandMotion.drop(cv)
    media.removeEventListener?.('change', mount)
  }
}
// The cabin and the miniature on its pass use exactly the same sprite.
function buildCabin(cv) {
  const {
    sheet,
    paint,
    random,
    coast,
    night,
    slate,
    ivory,
    red,
    shadow,
    beam,
    cider,
    copper,
    pine,
    silver,
    dark,
    edge,
    foam,
  } = shoreInk
  const { lamp, wire, crate, platform, gulls } = harborProps
  const { w, h, r, line, pt, oval, poly, layer, glow, alpha, clip, fade } = paint(cv)
  const rand = random(3052)
  const ocean = paint(sheet(172, 112))
  coast(ocean, {
    theme: 'amber',
    city: false,
    horizon: 69,
    sunX: 0.34,
    sunY: 0.48,
    sunR: 10,
    seed: 1922,
    peaks: 2,
  })
  const frame = '#19283c',
    wood = '#815444',
    light = '#bf8058',
    casing = '#355566',
    brass = '#cea362',
    blue = '#375160',
    glaze = '#6b8985'
  r(0, 0, w, h, frame)
  for (let i = 0; i < w; i += 16) {
    r(i + 2, 0, 14, h, casing)
    r(i + 3, 0, 1, h, glaze)
    r(i + 5, 0, 10, h, '#2b4354')
    for (let j = 0; j < 20; j++) r(i + 5 + rand() * 8, rand() * h, 1, rand() * 12, blue)
    for (const y of [18, 123]) r(i + 9, y, 1, 1, brass)
  }
  const x = 114,
    y = 73
  oval(x, y, 67, 67, frame)
  oval(x, y, 65, 65, wood)
  oval(x, y, 64, 64, light)
  oval(x, y, 62, 62, '#485f68')
  oval(x, y, 59, 59, dark)
  const radius = 57
  for (let j = -radius; j <= radius; j++) {
    const dx = Math.round(Math.sqrt(radius * radius - j * j))
    clip(x - dx, y + j, dx * 2 + 1, 1, () => layer(ocean.cv, x - 86, y - 55))
  }
  for (let j = 0; j < 20; j++) {
    const px = x + Math.cos((j * Math.PI) / 10) * 62,
      py = y + Math.sin((j * Math.PI) / 10) * 62
    r(px - 1, py - 1, 3, 3, shadow)
    r(px - 1, py - 1, 2, 2, brass)
    pt(px - 1, py - 1, ivory)
  }
  for (const u of [-31, 31]) {
    const v = x + u
    r(v - 2, y - 48, 4, 97, frame)
    r(v - 2, y - 48, 1, 97, wood)
    r(v + 1, y - 48, 1, 97, casing)
  }
  r(x - 58, y - 7, 116, 4, frame)
  r(x - 58, y - 7, 116, 1, wood)
  alpha(0.2, () => {
    poly([69, 45, 76, 38, 78, 38, 63, 60, 60, 61], ivory)
    line(77, 45, 63, 64, ivory)
    poly([161, 40, 166, 49, 150, 67, 150, 57], ivory)
  })
  for (let i = 0; i < 5; i++) {
    const u = 4 + i * 14
    if (i < 3) {
      r(u, 93, 11, 31, frame)
      r(u + 1, 94, 8, 30, wood)
      r(u + 1, 95, 6, 21, copper)
    }
    r(u, 119, 14, 13, frame)
  }
  platform(paint(cv), -2, 125, w + 4)
  for (let j = 0; j < 6; j++) {
    const y = 133 + j * 7
    r(0, y, w, 6, j < 2 ? '#865044' : '#523c42')
    r(0, y, w, 1, j < 2 ? '#daa36b' : wood)
    for (let k = 0; k < 8; k++) {
      const u = rand() * w
      r(u, y + 2, rand() * 16 + 2, 1, wood)
      r(u, y, 1, 6, night)
    }
  }
  const props = { r, line, pt, oval, glow, poly, alpha }
  const lampX = 32
  wire(props, -1, 1, 85, -1, 15, night)
  wire(props, 154, -4, 240, 4, 18, night)
  wire(props, 155, -4, 229, 1, 8, brass)
  r(lampX, 3, 2, 31, night)
  r(lampX - 4, 29, 10, 5, night)
  poly([lampX - 12, 41, lampX - 4, 31, lampX + 6, 31, lampX + 14, 41], frame)
  poly([lampX - 10, 39, lampX - 3, 32, lampX + 4, 32, lampX + 11, 39], copper)
  r(lampX - 12, 40, 26, 2, wood)
  r(lampX - 9, 42, 20, 1, brass)
  r(lampX - 4, 43, 10, 6, beam)
  r(lampX - 2, 43, 6, 5, ivory)
  glow(lampX, 45, 31, '#ffb34b', 0.5)
  alpha(0.14, () => poly([22, 43, 44, 43, 75, 125, -12, 125], beam))
  platform(paint(cv), -3, 85, 56)
  for (let i = 0; i < 7; i++) {
    const sy = 77 - rand() * 9
    r(i * 4 + 3, sy, 4, 84 - sy, [wood, '#2f7b78', red][i % 3])
    r(i * 4 + 3, sy + 2, 3, 1, i % 2 ? ivory : beam)
    r(i * 4 + 4, 82, 1, 1, silver)
  }
  r(36, 67, 9, 15, night)
  r(37, 68, 7, 12, glaze)
  r(38, 69, 2, 7, silver)
  r(33, 73, 15, 12, night)
  r(34, 74, 13, 10, casing)
  r(34, 78, 13, 6, '#3e9b8b')
  r(35, 75, 3, 5, '#cde8d6')
  r(35, 65, 11, 3, wood)
  crate(props, 7, 138, 24, 'teal')
  crate(props, 24, 148, 21, 'wood')
  crate(props, 186, 140, 23, 'red')
  crate(props, 202, 146, 27, 'wood')
  crate(props, 204, 119, 15, 'teal')
  r(186, 33, 36, 45, frame)
  r(188, 35, 32, 41, wood)
  r(190, 37, 28, 37, light)
  r(191, 38, 26, 35, '#e6bf82')
  r(192, 40, 24, 26, '#d7d298')
  oval(203, 51, 8, 10, '#7fa682')
  oval(208, 58, 6, 3, '#7fa682')
  for (let i = 0; i < 6; i++) pt(197 + i * 2, 44 + i * 3, wood)
  r(203, 36, 3, 3, red)
  r(192, 69, 16, 1, wood)
  r(210, 69, 4, 1, wood)
  r(178, 92, 50, 5, night)
  r(178, 92, 50, 1, brass)
  lamp(props, 193, 87, true, 12)
  glow(101, 89, 57, '#ffe1a3', 0.15)
  oval(x, 140, 33, 4, '#42303c')
  return cv
}
function animateCostume(canvas, getLook) {
  const b = dockArt.paint(canvas)
  const scene = buildCabin(dockArt.sheet(b.w, b.h))
  let look, poses, stamp
  function update() {
    look = getLook()
    poses = [dockArt.player(look), dockArt.player(look, 0, true)]
    stamp = -1
  }
  update()
  function frame(t) {
    const i = islandMotion.enabled() && t % 66 === 51 ? 1 : 0
    if (stamp === i) return
    stamp = i
    b.layer(scene)
    b.layer(poses[i], 72, 20, 1, 3)
  }
  islandMotion.register(canvas, frame)
  return () => {
    update()
    frame(0)
  }
}
;
// island-chart.js
'use strict'
// Map labels are intentionally short. The active stop always presents the
// complete syllabus name and a route to its lesson, even without a canvas.
const islandChart = (() => {
  const regions = Object.create(null)
  const stops = Object.create(null)
  function coast(code, theme, terrain, sites) {
    const keys = sites.split(' ').map((pair, i) => {
      const [name, device] = pair.split('/')
      const id = code + '-' + (i + 1)
      stops[id] = { name, device }
      return id
    })
    regions[code] = { theme, terrain, keys }
  }
  coast('P01', 'day', 'harbour', '参考系/boat 速度图/lift')
  coast('P02', 'amber', 'track', '纸带/reader 追及/tram 落体/lift')
  coast('P03', 'day', 'crag', '弹力/spring 摩擦/rail 合力/cables')
  coast('P04', 'amber', 'track', '牛顿/rail 超重/lift 传送带/belt 板块/tram')
  coast('P05', 'storm', 'harbour', '渡河/boat 平抛/bridge 斜抛/net')
  coast('P06', 'day', 'crag', '传动/rotor 竖直圆环/loop')
  coast('P07', 'moon', 'summit', '引力/scope 变轨/sat')
  coast('P08', 'amber', 'track', '功率/tram 做功/rail 机械能/spring 生热/wheel')
  coast('P09', 'storm', 'summit', '电荷/spheres 库仑力/rail 场强/meter')
  coast('P10', 'moon', 'crag', '电势/lamp 电容/cap 偏转/prism')
  coast('P11', 'amber', 'town', '电阻率/spool 改装表/meter 伏安法/bench')
  coast('P12', 'day', 'wind', '电动机/rotor 输出功率/cell 电源/meter')
  coast('P13', 'moon', 'summit', '磁通量/dynamo 光子/lamp')
  coast('P14', 'amber', 'track', '冲量/lift 碰撞/tram 反冲/boat')
  coast('P15', 'storm', 'wood', '简谐运动/spring 单摆/clock')
  coast('P16', 'moon', 'harbour', '横波/cables 波形/reader 干涉/wave')
  coast('P17', 'amber', 'crystal', '折射/prism 干涉/diffraction')
  coast('P18', 'day', 'crag', '安培力/cables 磁偏转/loop 选速/prism')
  coast('P19', 'storm', 'town', '感应/coil 阻尼/rail 互感/dynamo')
  coast('P20', 'amber', 'wind', '交流电/dynamo 输电/pylon')
  coast('P21', 'moon', 'summit', '电磁振荡/coil 测距/dish')
  coast('P22', 'day', 'wood', '标定/lift 自动控制/garden')
  coast('P23', 'moon', 'crystal', '分子力/spheres 油膜法/pool')
  coast('P24', 'day', 'harbour', '气体/buoy 活塞/piston 表面张力/fountain')
  coast('P25', 'amber', 'wind', '内能/crane 热机/boiler')
  coast('P26', 'moon', 'crystal', '能级/scope 光电效应/lamp 物质波/diffraction')
  coast('P27', 'storm', 'summit', '衰变/clock 核反应/scope')
  coast('P28', 'day', 'wind', '能源决策/wheel')
  coast('P29', 'amber', 'harbour', '成像与传输/boat')
  coast('P30', 'moon', 'summit', '高速运动/sat')
  coast('P31', 'day', 'track', '碰撞/tram 木板/belt 离轨/loop')
  coast('P32', 'storm', 'crag', '跨场偏转/prism 双棒感应/rail')
  coast('P33', 'amber', 'town', '力学实验/reader 电学实验/meter')

  coast('C01', 'day', 'harbour', '分散系/filter 离子式/pool 检验/flask 氧化还原/bench')
  coast('C02', 'amber', 'salt', '钠/retort 氯水/prism 计数/counter 气体/tank 配制/flask')
  coast('C03', 'day', 'crag', '铁的价态/springhead 合金/foundry')
  coast('C04', 'moon', 'crystal', '核素/archive 周期律/lamp 化学键/molecule')
  coast('C05', 'storm', 'town', '硫/tower 氮/foundry 氨/fountain 硅/spool')
  coast('C06', 'amber', 'crag', '反应热/boiler 原电池/beacon 速率/buoy')
  coast('C07', 'day', 'wood', '烃/spool 酯化/retort 营养物质/scale')
  coast('C08', 'day', 'salt', '海盐/pool 回收/belt 评价/filter')
  coast('C09', 'amber', 'wind', '能量图/boiler 盖斯定律/archive 量热/flask')
  coast('C10', 'storm', 'town', '速率/prism 平衡/tower 分压/piston 温度/springhead')
  coast('C11', 'day', 'wood', '电离/fountain 水解/springhead 守恒/reader 滴定/burette 沉淀/pool')
  coast('C12', 'moon', 'harbour', '电极/oven 充放电/cell 电解/bench 防腐/boat')
  coast('C13', 'moon', 'summit', '电子排布/scope 电离能/coil')
  coast('C14', 'day', 'crystal', '构型/prism 手性/molecule 氢键/garden')
  coast('C15', 'moon', 'crystal', '晶体/lamp 均摊/lattice 密度/rail 距离/spheres 配位/molecule')
  coast('C16', 'amber', 'salt', '分子式/oven 谱图/reader 分离/filter')
  coast('C17', 'storm', 'crystal', '取代/archive 加成/molecule 芳香烃/prism')
  coast('C18', 'amber', 'town', '卤代烃/rail 醇酚/flask 羰基/diffraction 酯/wheel 合成/molecule')
  coast('C19', 'day', 'wood', '糖类/scale 肽键/spool 核酸/archive')
  coast('C20', 'moon', 'town', '加聚/piston 缩聚/net')
  coast('C21', 'day', 'salt', '盐样检验/pool')
  coast('C22', 'amber', 'track', '环境核算/belt')
  coast('C23', 'moon', 'harbour', '研究证据/reader')
  coast('C24', 'amber', 'crag', '浸出/tank 洗涤/filter 结晶/lattice')
  coast('C25', 'day', 'salt', '称量/scale 滴定/burette 对照/reader')
  coast('C26', 'storm', 'wind', '晶体缺陷/lattice 平衡优化/retort')
  return { regions, stops }
})()
;
// island-machines.js
'use strict'
// Each destination lives on a 56 px pier. Machinery is painted from its
// foot, so the terrain, the moving figure and the focus target coincide.
const portMachines = (() => {
  const {
    night,
    edge,
    dark,
    steel,
    shadow,
    orange,
    silver,
    beam,
    ivory,
    mint,
    red,
    surf,
    copper,
    cider,
    jade,
  } = shoreInk
  const { crate, lamp, wire } = harborProps
  const { PI, sin, cos, floor, round, abs, max, min } = Math
  const tau = 2 * PI
  const navy = '#0c1e31',
    ink = '#173245',
    tail = '#26506a',
    blue = '#347d92',
    aqua = '#4fc3bd',
    green = '#2c957a',
    pale = '#e5efda',
    ice = '#b7dce3',
    iron = '#41657a',
    sky = '#75afc6',
    amber = '#ffbd65',
    rust = '#9d4f40',
    brick = '#c74639',
    tile = '#69414d',
    gold = '#d49449'
  const devices = Object.create(null)
  function group(names, paint) {
    for (const k of names.split(' ')) devices[k] = paint
  }
  function machine(b, x, y, device, flag, time, seed = 0) {
    const { r, line, oval, pt, c, poly, glow, alpha } = b
    const on = flag > 0,
      t = on ? time + seed : 0,
      vary = seed % 4,
      signal = on ? beam : sky
    const casing = vary === 0 ? blue : vary === 1 ? copper : vary === 2 ? green : iron
    const trim = [aqua, amber, mint, ice][vary]
    function box(x, y, w, h, color = iron, rim = silver) {
      r(x, y, w, h, navy)
      r(x + 1, y + 1, w - 2, h - 2, color)
      r(x + 1, y + 1, w - 2, 1, rim)
      r(x + 1, y + 2, 1, h - 4, rim)
      if (w > 6 && h > 6) {
        r(x + w - 4, y + 2, 3, h - 3, tail)
        r(x + 1, y + h - 3, w - 2, 2, ink)
        pt(x + 2, y + 2, pale)
        pt(x + w - 3, y + 3, steel)
      }
    }
    function pipe(x, y, u, v, color = iron, light = steel) {
      line(x - 2, y - 2, u - 2, v - 2, navy, 5)
      line(x - 1, y - 1, u - 1, v - 1, color, 3)
      line(x - 1, y - 1, u - 1, v - 1, light)
    }
    function axle(x, y, R = 6, phase = 0, spokes = 5, color = casing) {
      oval(x, y, R + 1, R + 1, navy)
      oval(x, y, R, R, steel)
      oval(x, y + 1, R - 1, R - 1, color)
      oval(x, y, R - 2, R - 2, ink)
      for (let j = 0; j < spokes; j++) {
        const a = (tau * j) / spokes + phase
        line(x, y, x + cos(a) * (R - 1), y + sin(a) * (R - 1), j === 0 ? amber : silver)
      }
      oval(x, y, 2, 2, navy)
      pt(x, y, ivory)
    }
    function hood(x, y, w, h, cap = trim) {
      poly([x, y, x + 5, y - h, x + w - 5, y - h, x + w, y], navy)
      poly([x + 2, y - 1, x + 6, y - h + 1, x + w - 6, y - h + 1, x + w - 2, y - 1], casing)
      line(x + 4, y - 3, x + w - 5, y - 3, cap)
      for (let j = 8; j < w - 4; j += 5) line(x + j, y - 1, x + j + 1, y - h + 2, iron)
      r(x - 1, y, w + 2, 2, navy)
      r(x + 2, y, w - 4, 1, cap)
    }
    function plinth(width = 32) {
      const u = -floor(width / 2)
      box(u + 2, -10, width - 4, 10, casing, trim)
      box(u, -13, width, 5)
      for (let i = 5; i < width - 7; i += 5) r(u + i, -7, 3, 4, i === 5 ? signal : navy)
      box(u + width - 10, -7, 7, 4, flag > 1 ? beam : green, flag > 1 ? ivory : mint)
    }
    function rack(x, y, w, h) {
      for (const i of [x, x + w - 4]) box(i, y, 4, h)
      for (let i = 0; i < h - 6; i += 10) {
        line(x + 4, y + i, x + w - 4, y + i + 9, ink, 2)
        line(x + 4, y + i + 9, x + w - 4, y + i, steel)
      }
    }
    function lens(x, y, R = 6, clr = on ? aqua : steel) {
      oval(x, y, R + 1, R + 1, navy)
      oval(x, y, R, R, tail)
      oval(x - 1, y - 1, R - 1, R - 1, clr)
      r(x - 2, y - 3, 3, 2, pale)
      pt(x - 3, y - 1, ice)
      if (on) glow(x, y, 2 * R + 3, clr, 0.3)
    }
    function display(x, y, w, h, color = surf) {
      box(x, y, w, h, tail, ice)
      r(x + 3, y + 3, w - 6, h - 6, navy)
      for (let j = 4; j < w - 5; j += 3) {
        const n = 2 + floor((h - 9) * (0.5 + 0.43 * sin(j * 0.43 + t * 0.17)))
        r(x + j, y + h - 4 - n, 2, n, on ? color : iron)
      }
    }
    function pole(x, y, h) {
      box(x - 2, y, 5, h, casing, trim)
      lamp(b, x, y - 2, on, 11)
    }
    function bubbles(x, y, w, h, color = ice) {
      if (!on) return
      for (let j = 0; j < 6; j++) {
        const a = (t * j * 0.05 + t * 0.5 + j * 4) % h
        const u = x + ((j * 13) % w) + sin(a * 0.3)
        if (a < h * 0.85) r(u, y - a, j % 3 === 0 ? 2 : 1, 1, color)
      }
    }
    function smoke(x, y) {
      if (!on) return
      for (let j = 0; j < 6; j++) {
        const a = (time * 0.42 + j * 5) % 30
        const w = 1 + a * 0.15
        alpha(0.59 - 0.019 * a, () => oval(x + a * 0.52 + sin(a * 0.7) * 2, y - a, w, w * 0.75, pale))
      }
    }
    c.save()
    c.translate(round(x), round(y))
    devices[device]({
      b,
      r,
      pt,
      line,
      oval,
      poly,
      glow,
      alpha,
      t,
      on,
      flag,
      time,
      seed,
      device,
      signal,
      vary,
      casing,
      trim,
      box,
      pipe,
      axle,
      hood,
      plinth,
      rack,
      lens,
      display,
      pole,
      bubbles,
      smoke,
    })
    c.restore()
  }

  group('tram rail belt bridge', ({ b, device, pipe, r, line, box, axle, t, on, casing, trim, pole }) => {
    const belt = device === 'belt',
      train = device === 'tram',
      bridge = device === 'bridge'
    const y = belt ? -19 : bridge ? -17 : -14
    if (bridge) {
      for (const d of [-1, 1]) {
        pole(d * 18, -45, 44)
        wire(b, d * 18, -42, 0, -31, 4)
        for (let j = 0; j < 3; j++) line(d * (6 * j), -31 - j * 3, d * (6 * j), -16, navy)
      }
      box(-24, -22, 49, 5, copper, amber)
      box(-7, -24, 15, 7, on ? casing : iron, on ? trim : steel)
      if (on) for (let j = 0; j < 3; j++) line(-6 + j * 5, -21, -4 + j * 5, -19, amber)
    } else {
      pole(-21, -39, 38)
      box(-27, -36, 13, 8, navy, trim)
      r(-25, -34, 3, 3, on ? mint : orange)
      r(-19, -34, 3, 3, on ? amber : steel)
      box(-22, y + 4, 44, -y - 4, casing, trim)
      for (let j = 0; j < 4; j++) axle(-15 + 10 * j, y + 9, 4, t * 0.14, 4)
      box(-26, y, 52, 5, belt ? tail : iron, ice)
      if (belt) {
        for (let j = 0; j < 5; j++) r(-25 + ((j * 10 + floor(t * 0.7)) % 48), y + 1, 2, 2, gold)
        for (let j = 0; j < 2; j++)
          crate(b, -24 + ((j * 22 + floor(t * 0.7)) % 38), y, 13, j ? 'red' : 'teal')
      } else {
        const dx = round(7 * sin(t * 0.09))
        box(dx - 13, y - 11, 27, 9, casing, trim)
        if (train) {
          box(dx - 12, y - 23, 16, 14, brick, amber)
          r(dx - 10, y - 20, 11, 6, ink)
          r(dx - 9, y - 19, 4, 4, ice)
          r(dx - 4, y - 19, 4, 4, sky)
          r(dx - 14, y - 25, 20, 4, navy)
          r(dx - 12, y - 24, 17, 1, amber)
          box(dx + 7, y - 17, 5, 7, copper, amber)
        } else box(dx - 9, y - 15, 19, 6, orange, beam)
        for (const j of [-8, 8]) axle(dx + j, y - 3, 3, t * 0.08, 3)
      }
    }
  })
  group(
    'lift spring piston',
    ({ b, r, line, box, pipe, axle, device, t, on, casing, trim, plinth, pole }) => {
      const lift = device === 'lift',
        spr = device === 'spring'
      const tall = lift ? 57 : 49
      const base = round((lift ? 10 : 6) * sin(t * 0.105) - 21)
      for (const x of [-16, 12]) box(x, -tall, 5, tall)
      if (lift) for (let j = 0; j < 11; j++) r(-13, -50 + j * 4, 4, 1, amber)
      box(-19, -tall, 39, 6, casing, trim)
      if (spr) {
        let u = 0,
          v = -tall + 5
        for (let j = 0; j <= 9; j++) {
          const a = j % 2 ? 7 : -7,
            z = -tall + 6 + ((base + tall - 8) * j) / 9
          line(u - 1, v - 1, a - 1, z - 1, navy, 3)
          line(u, v, a, z, j % 2 ? amber : silver)
          u = a
          v = z
        }
      } else {
        box(-3, -tall + 4, 7, tall + base - 3, copper, silver)
        if (lift) axle(0, -tall + 1, 7, t * 0.07)
        else box(-10, -tall + 5, 20, 11, blue, ice)
      }
      box(-11, base, 23, 6, iron, silver)
      if (lift) {
        box(-9, base - 14, 19, 14, casing, trim)
        r(-7, base - 11, 13, 7, navy)
        r(-6, base - 10, 5, 5, on ? beam : steel)
        r(1, base - 10, 4, 5, sky)
      } else box(-7, base + 4, 14, 10, copper, amber)
      plinth(40)
    }
  )
  group('cables crane net', ({ b, r, pt, line, poly, pipe, box, axle, pole, t, on, device, vary }) => {
    const crane = device === 'crane',
      net = device === 'net'
    if (crane) {
      pipe(-10, -9, 9, -55, copper, amber)
      pipe(-10, -33, 23, -47, copper, amber)
      pipe(-10, -40, -10, -4)
      wire(b, 8, -54, 23, -47, 1)
      wire(b, -18, -34, 8, -54, 0)
      box(-20, -28, 21, 16, copper, amber)
      box(-18, -24, 14, 8, ink, sky)
      axle(-8, -9, 8, t * 0.06)
      const h = -28 + round(8 * sin(t * 0.08))
      line(18, -46, 18, h, navy)
      crate(b, 11, h + 14, 14, 'teal')
    } else {
      for (const j of [-1, 1]) {
        pole(20 * j, -48, 47)
        axle(j * 20, -43, 5, t * 0.1)
        if (net && j === 1)
          for (let k = 0; k < 4; k++) {
            wire(b, -18, -40 + k * 7, 18, -40 + k * 7, 5, iron)
            wire(b, -14 + k * 9, -40, 6 + k * 4, -14, 9, j < 0 ? navy : steel)
          }
      }
      const x = round(5 * sin(0.09 * t)),
        y = round(-24 + 3 * cos(0.08 * t))
      for (const j of [-1, 1]) wire(b, j * 20, -43, x, y, 0)
      if (net) {
        box(-23, -13, 46, 8, iron, silver)
        axle(x, -23, 6, t * 0.13)
      } else {
        box(x - 7, y, 15, 13, iron, steel)
        for (let j = 0; j < 3; j++) r(x - 5 + j * 4, y + 3, 3, 6, on ? beam : sky)
        r(x - 8, y - 2, 17, 3, navy)
        if (on) b.glow(x, y + 7, 22, beam, 0.44)
      }
    }
  })
  group(
    'wheel rotor loop dynamo coil',
    ({ b, r, pt, line, oval, poly, axle, box, pipe, on, t, plinth, device, trim, casing }) => {
      const wind = device === 'rotor',
        hoop = device === 'loop',
        coil = device === 'coil' || device === 'dynamo'
      const h = wind ? -43 : hoop ? -26 : -24
      if (wind) {
        poly([-6, 0, -2, h, 2, h, 7, 0], navy)
        poly([-4, 0, -1, h, 1, h, 4, 0], ice)
        for (let j = 0; j < 3; j++) {
          const angle = t * 0.08 + (j * tau) / 3 + 0.15
          const reach = (rad, v = 0) => [
            rad * cos(angle) + v * sin(angle),
            h + rad * sin(angle) - v * cos(angle),
          ]
          poly([...reach(1), ...reach(8, -3), ...reach(26), ...reach(11, 1)], navy)
          poly([...reach(3), ...reach(9, -2), ...reach(25), ...reach(13, 1)], pale)
          line(...reach(19), ...reach(22), orange, 2)
        }
        axle(0, h, 5, t * 0.08, 3)
      } else if (hoop) {
        for (let j = 0; j < 2; j++) pipe(j ? 18 : -18, -3, j ? 13 : -13, -13)
        for (const [R, clr] of [
          [21, navy],
          [20, amber],
          [18, tail],
          [17, navy],
        ]) {
          for (let k = 0; k < 116; k++) {
            const a = (k * tau) / 116
            r(cos(a) * R, sin(a) * R + h, 1.7, 1.7, clr)
          }
        }
        const a = t * 0.13 + 0.9
        axle(cos(a) * 13, h + sin(a) * 13, 4, a, 3)
        box(-21, -6, 42, 6, casing, trim)
      } else if (coil) {
        for (const d of [-17, 17]) {
          box(d - 5, -41, 10, 34, copper, amber)
          for (let j = 0; j < 5; j++) box(d - 7, -37 + j * 5, 14, 4, rust, orange)
        }
        if (device === 'dynamo') axle(0, h, 10, t * 0.14, 5, casing)
        else {
          pipe(-15, -38, 15, -38)
          for (let j = 0; j < 4; j++) box(-8, -34 + 5 * j, 17, 4, blue, trim)
        }
        plinth(44)
      } else {
        for (const d of [-1, 1]) pipe(18 * d, 0, 0, h)
        axle(0, h, 19, t * 0.055, 10)
        for (let j = 0; j < 10; j++) {
          const a = (j * tau) / 10 + t * 0.055
          box(cos(a) * 19 - 2, sin(a) * 19 - 2 + h, 5, 5, iron, amber)
        }
        axle(0, h, 5, t * 0.09, 4, copper)
      }
    }
  )
  // The optical bench, radio telescope and orbital relay share a pedestal.
  group(
    'scope sat dish',
    ({ r, line, oval, pt, box, pipe, plinth, device, t, on, trim, casing, glow, lens }) => {
      const a = -0.7 + 0.16 * sin(t * 0.036),
        cosA = cos(a),
        sinA = sin(a)
      const point = (d, h = 0) => [cosA * d - sinA * h, sinA * d + cosA * h - 35]
      pipe(-11, -5, 0, -33)
      pipe(11, -5, 0, -33)
      plinth(35)
      if (device === 'scope') {
        line(...point(-14, -3), ...point(16, -3), navy, 9)
        line(...point(-13, -2), ...point(16, -2), iron, 7)
        line(...point(-10, -1), ...point(14, -1), ice, 2)
        for (const k of [-10, 4, 15]) line(...point(k, -5), ...point(k, 6), navy, 3)
        line(...point(17, -4), ...point(17, 6), trim, 2)
        lens(...point(-13, 2), 4)
      } else if (device === 'sat') {
        for (const d of [-1, 1]) {
          pipe(0, -34, 18 * d, -37)
          box(14 * d - 8, -45, 16, 17, blue, ice)
          for (let j = 0; j < 3; j++) r(14 * d - 6 + 4 * j, -42, 3, 11, tail)
          r(14 * d - 6, -37, 12, 1, sky)
        }
        box(-6, -45, 12, 21, casing, trim)
        r(-1, -52, 2, 10, navy)
        lens(0, -53, 4)
      } else {
        for (let j = -22; j <= 22; j++) {
          const u = (j * j) / 38
          line(...point(u - 4, j), ...point(u - 1, j), navy, 3)
          line(...point(u - 2, j), ...point(u, j), silver, 2)
        }
        for (const j of [-17, 17]) line(...point((j * j) / 38, j), ...point(16, 0), navy)
        lens(...point(17, 0), 3)
        if (on) for (let k = 0; k < 3; k++) pt(...point(22 + ((t / 3 + 4 * k) % 13)), ivory)
      }
      lens(0, -31, 6, on ? amber : sky)
    }
  )

  group(
    'boat buoy beacon',
    ({ b, r, pt, line, oval, box, pole, plinth, lens, device, on, t, time, casing, trim }) => {
      if (device === 'beacon') {
        harborProps.lighthouse(b, 0, 0, on)
        harborProps.beacon(b, 0, -60, time, on)
        return
      }
      const h = -8 + round(1.5 * sin(time * 0.16))
      if (device === 'boat') {
        // A launch on a pair of travel-lift rails.
        for (const d of [-20, 20]) box(d - 2, -41, 4, 41)
        box(-24, -46, 48, 6, casing, trim)
        for (const d of [-13, 13]) line(d, -40, d, h - 6, navy, 2)
        lamp(b, 19, -48, on)
        harborProps.trawler(b, 0, h, 1, on)
        box(-23, -4, 46, 4, iron, ice)
      } else {
        const y = h - 7
        box(-18, y, 36, 9, rust, amber)
        box(-13, y - 9, 26, 9, blue, ice)
        pole(0, y - 31, 24)
        line(-13, y - 6, 0, y - 27, ink, 2)
        line(13, y - 6, 0, y - 27, ink, 2)
        lens(0, y - 18, 5, on ? beam : steel)
        for (let i = 0; i < 6; i++) r(-17 + i * 6, y + 1, 4, 4, i % 2 ? orange : ivory)
        plinth(23)
      }
    }
  )
  group(
    'clock meter scale counter',
    ({
      b,
      r,
      line,
      pt,
      pipe,
      oval,
      display,
      plinth,
      rack,
      box,
      hood,
      axle,
      pole,
      lens,
      on,
      device,
      t,
      trim,
      casing,
    }) => {
      const meter = device === 'meter'
      if (device === 'scale') {
        const rise = round(4 * sin(t * 0.1))
        pipe(0, -9, 0, -46)
        pipe(-20, -38 - rise, 20, -38 + rise, copper, amber)
        for (const d of [-1, 1]) {
          line(20 * d, -37 + rise * d, 20 * d - 7, -19 + rise * d, navy)
          line(20 * d, -37 + rise * d, 20 * d + 7, -19 + rise * d, navy)
          box(20 * d - 8, -20 + rise * d, 16, 5, iron, amber)
          oval(d * 20, -23 + rise * d, 4, 3, d > 0 ? iron : silver)
        }
        axle(0, -38, 5, t * 0.1, 4)
        plinth(35)
        return
      }
      if (device === 'counter') {
        box(-21, -32, 42, 31, casing, trim)
        display(-18, -30, 36, 21)
        for (let k = 0; k < 3; k++) {
          box(-18 + k * 13, -46, 10, 14, iron, ice)
          r(-16 + 13 * k, -44, 5, 9, navy)
          r(-16 + 13 * k, -42 + round(2 * sin(t * 0.2 + k)), 5, 3, on ? mint : orange)
        }
        plinth(42)
        return
      }
      const y = meter ? -26 : -43,
        w = meter ? 16 : 14
      if (!meter) {
        box(-13, -45, 26, 45, casing, trim)
        hood(-19, -56, 38, 13, amber)
        r(-9, -28, 17, 25, navy)
        const dx = round(4 * sin(t * 0.22))
        line(0, -34, dx, -10, gold, 2)
        lens(dx, -10, 4, on ? amber : sky)
      } else plinth(39)
      oval(0, y, w + 3, w + 3, navy)
      oval(0, y - 1, w + 2, w + 1, casing)
      oval(0, y, w, w, on ? ivory : ice)
      oval(0, y, w - 2, w - 2, on ? '#efcd92' : '#97b3bb')
      for (let j = 0; j < 12; j++) {
        const a = (j * PI) / 6
        r(cos(a) * (w - 2) - 1, y + sin(a) * (w - 2) - 1, j % 3 ? 1 : 2, 2, ink)
      }
      const a = meter ? -1.9 + sin(t * 0.067) * 0.54 : -1.56 + t * 0.005
      line(0, y, cos(a) * (w - 4), y + sin(a) * (w - 4), rust, 2)
      if (!meter) line(0, y, cos(0.33 + t * 0.00045) * 7, y + sin(0.33 + t * 0.00045) * 7, ink, 2)
      oval(0, y, 2, 2, navy)
      pt(0, y, beam)
    }
  )
  group(
    'molecule spheres lattice cap',
    ({ r, line, oval, lens, pipe, box, plinth, on, t, device, casing, trim }) => {
      const y = -32
      if (device === 'cap') {
        const width = 10 + round(3 * sin(0.08 * t))
        for (const d of [-1, 1]) {
          pipe(d * 17, -12, d * 17, -28)
          pipe(d * 17, -28, d * width, -28)
          box(d * width - 3, -47, 6, 33, d > 0 ? blue : copper, d > 0 ? ice : amber)
          for (let j = 0; j < 4; j++) r(d * width - 2, -44 + j * 8, 4, 3, on ? ivory : steel)
        }
      } else if (device === 'spheres') {
        for (const d of [-1, 1]) {
          pipe(d * 12, -10, d * 12, -30)
          lens(d * 12, y, 10, d > 0 ? blue : copper)
        }
        if (on && t % 42 < 7) for (let k = -3; k < 4; k++) r(k, y + 3 * sin(k + t), 2, 1, beam)
      } else if (device === 'molecule') {
        const bonds = [
          [-15, -16],
          [16, -12],
          [12, 14],
          [-13, 12],
        ]
        pipe(0, -7, 0, y)
        for (const [i, [x, h]] of bonds.entries()) {
          const u = x + (on ? round(2 * sin(0.1 * t + i)) : 0)
          pipe(0, y, u, y + h)
          lens(u, y + h, 5, [orange, sky, green, gold][i])
        }
        lens(0, y, 9, on ? mint : aqua)
      } else {
        for (let j = 0; j < 2; j++) {
          const x = j * 11 - 17,
            h = j * -10 - 18
          for (let k = 0; k < 2; k++) {
            line(x + k * 23, h, x + k * 23, h - 23, ink, 2)
            line(x, h - k * 23, x + 23, h - k * 23, ink, 2)
            for (let m = 0; m < 2; m++)
              if (j === 0) line(x + 23 * m, h - k * 23, x + 23 * m + 11, h - k * 23 - 10, navy, 2)
          }
        }
        for (let j = 7; j >= 0; j--) {
          const x = -17 + (j & 1) * 23 + (j > 3 ? 11 : 0),
            h = -18 - ((j >> 1) & 1) * 23 - (j > 3 ? 10 : 0)
          lens(x, h, 4, j % 3 === 1 ? orange : on ? mint : aqua)
        }
      }
      plinth(41)
    }
  )
  group(
    'lamp prism diffraction wave',
    ({
      b,
      r,
      pt,
      line,
      oval,
      poly,
      pipe,
      box,
      hood,
      plinth,
      pole,
      lens,
      t,
      on,
      trim,
      casing,
      device,
      alpha,
      glow,
    }) => {
      if (device === 'lamp') {
        pipe(0, -32, 0, -8)
        for (const j of [-1, 1]) pipe(j * 13, -13, j * 7, -31)
        box(-13, -44, 26, 18, tail, amber)
        r(-10, -41, 20, 12, on ? beam : blue)
        for (let j = 0; j < 4; j++) r(-9 + 5 * j, -41, 3, 11, j === 1 && on ? ivory : iron)
        hood(-15, -47, 30, 10, amber)
        if (on) harborProps.beacon(b, 0, -36, t + 18, true)
      } else if (device === 'wave') {
        for (const d of [-17, 17]) {
          pole(d, -40, 37)
          lens(d, -31, 6, on ? mint : blue)
        }
        for (let j = -11; j <= 11; j++) {
          r(j, -32 + round(6 * sin(j * 0.55 + t * 0.3)), 1, 3, on ? beam : steel)
          r(j, -23 + round(4 * cos(j * 0.7 - t * 0.22)), 1, 2, on ? aqua : tail)
        }
      } else {
        for (const d of [-21, 21]) box(d - 3, -39, 6, 28, iron, ice)
        lens(-21, -31, 4, on ? ivory : ice)
        pipe(0, -9, 0, -21)
        if (device === 'prism') {
          poly([-14, -17, 0, -46, 15, -17], navy)
          poly([-11, -19, 0, -42, 11, -19], blue)
          poly([-9, -20, 0, -40, 0, -20], sky)
          line(-8, -25, 0, -40, ice)
          pointLight()
        } else {
          for (const d of [-1, 1]) box(d * 6 - 2, -44, 5, 31, iron, ice)
          if (on) for (let j = 0; j < 3; j++) r(-21, -36 + 5 * j, 38, 1, j === 1 ? beam : orange)
        }
        function pointLight() {
          if (!on) return
          r(-21, -31, 20, 2, ivory)
          for (let i = 0; i < 3; i++) line(0, -31, 22, -37 + i * 6, [orange, beam, surf][i])
          glow(1, -30, 15, beam, 0.38)
        }
      }
      plinth(44)
    }
  )
  group(
    'reader bench spool cell archive',
    ({ b, r, pt, line, oval, display, pipe, box, hood, pole, axle, plinth, trim, casing, on, t, device }) => {
      if (device === 'archive') {
        box(-19, -44, 38, 42, casing, trim)
        hood(-22, -44, 44, 11, trim)
        for (let j = 0; j < 3; j++)
          for (let k = 0; k < 4; k++) {
            box(-17 + 9 * k, -38 + 11 * j, 8, 10, (j + k) % 2 ? blue : iron, silver)
            r(-15 + 9 * k, -35 + 11 * j, 4, 3, on && k === j ? beam : tail)
          }
      } else if (device === 'cell') {
        for (let j = 0; j < 3; j++) {
          const x = -21 + j * 15,
            h = j === 1 ? 47 : 39
          box(x + 3, -h - 4, 7, 6, copper, beam)
          box(x, -h, 13, h - 9, iron, ice)
          r(x + 3, -h + 4, 6, h - 18, navy)
          for (let k = 0; k < 5; k++)
            r(
              x + 4,
              -19 - k * 4,
              4,
              3,
              on && k + 1 <= 4 + 0.96 * sin(t * 0.11 + j) ? mint : k === 0 ? orange : tail
            )
        }
      } else if (device === 'spool') {
        box(-18, -34, 36, 22, blue, trim)
        for (let j = -12; j <= 12; j += 4) line(j, -32, j + 3, -16, on ? amber : copper, 2)
        for (const x of [-17, 17]) {
          box(x - 5, -39, 10, 27, casing, trim)
          axle(x, -26, 6, t * 0.11)
        }
        pipe(-16, -44, 18, -44)
      } else {
        box(-20, -40, 40, 30, casing, trim)
        display(-18, -38, device === 'reader' ? 36 : 25, 24, on ? mint : sky)
        if (device === 'bench') {
          axle(12, -30, 4, t * 0.055)
          r(10, -22, 5, 4, on ? ivory : orange)
          wire(b, -19, -41, 3, -48, 3, navy)
          box(1, -55, 5, 15, copper, amber)
        } else {
          box(-12, -49, 24, 10, iron, trim)
          for (let j = 0; j < 4; j++) r(-8 + j * 4, -47, 2, 5, j === floor(t * 0.15) % 4 ? amber : navy)
        }
      }
      plinth(44)
    }
  )

  group('pylon', ({ line, box, pipe, pole, plinth, b, t, on }) => {
    for (const side of [-1, 1]) {
      pipe(side * 16, -4, side * 2, -55)
      for (let j = 0; j < 3; j++) {
        const y = -18 - j * 11,
          k = side * (13 - j * 3)
        line(k, y, -k * 0.76, y - 11, ink, 2)
        const x = side * (22 - j * 3)
        box(min(x, 0), y - 13, abs(x) + 1, 4, iron, silver)
        for (let i = 1; i < 4; i++) box(x - 2, y - 12 + 3 * i, 5, 3, i === 2 ? steel : blue, ice)
        wire(b, x, y - 4, side * 29, y + 1, 4)
      }
    }
    plinth(40)
    lamp(b, 0, -58, on)
  })
  group(
    'tower boiler foundry oven tank',
    ({
      b,
      r,
      line,
      pt,
      oval,
      glow,
      pipe,
      box,
      hood,
      axle,
      plinth,
      smoke,
      bubbles,
      pole,
      lens,
      t,
      on,
      device,
      casing,
      trim,
    }) => {
      const closed = device === 'oven' || device === 'foundry',
        tower = device === 'tower'
      const h = tower ? 55 : device === 'tank' ? 39 : 34
      pipe(13, -9, 21, -9)
      pipe(21, -9, 21, -36)
      pipe(21, -36, 8, -36)
      if (device !== 'tank') {
        box(-19, -51, 8, 38, iron, steel)
        for (const y of [-49, -42, -29]) box(-21, y, 12, 4, copper, amber)
        if (device !== 'tower') smoke(-16, -53)
      }
      if (!closed) {
        oval(0, -h, 15, 8, navy)
        oval(0, -h, 14, 7, iron)
        oval(-3, -h, 9, 7, casing)
        r(-5, -h - 6, 4, 7, trim)
        box(-16, -h, 32, h - 5, blue, trim)
        r(-13, -h + 4, 21, h - 10, tail)
        for (let i = -h + 6; i < -10; i += 9) {
          r(-12, i, 18, 5, on ? green : iron)
          r(-12, i, 17, 1, on ? mint : sky)
          r(-6, i, 1, 6, navy)
          r(9, i - 2, 4, 8, silver)
        }
        if (tower) {
          box(-5, -h - 11, 10, 6, copper, amber)
          lamp(b, 0, -h - 14, on, 13)
          bubbles(-9, -9, 12, h - 14)
        } else {
          lens(-2, -23, 7, on ? amber : ice)
          r(8, -h + 3, 3, h - 9, silver)
        }
      } else {
        box(-17, -34, 35, 30, rust, orange)
        hood(-19, -33, 39, 9, amber)
        oval(1, -21, 11, 8, navy)
        r(-10, -22, 23, 13, navy)
        for (let j = -7; j < 9; j += 2) {
          const h = round(4 + abs(6 * sin(t * 0.15 + j * 0.4) + sin(j + t * 0.4)))
          r(j, -11 - h, 2, h, on ? orange : iron)
          r(j, -9 - h * 0.6, 2, h * 0.65, on ? beam : tail)
        }
        if (on) glow(0, -15, 20, orange, 0.52)
      }
      plinth(45)
    }
  )
  group(
    'filter burette flask retort',
    ({
      r,
      line,
      oval,
      pt,
      poly,
      glow,
      alpha,
      pipe,
      plinth,
      box,
      hood,
      axle,
      on,
      t,
      trim,
      casing,
      device,
      bubbles,
    }) => {
      const flask = device === 'flask',
        burette = device === 'burette',
        filter = device === 'filter'
      const liquid = on ? green : blue
      box(-22, -51, 5, 44, casing, trim)
      pipe(-19, -46, 6, -46)
      if (burette || filter) {
        if (filter) {
          poly([-14, -42, 22, -42, 5, -23, 5, -18, 1, -18, 1, -23], navy)
          poly([-10, -40, 17, -40, 3, -25], silver)
          poly([-7, -38, 14, -38, 4, -30], liquid)
          r(-15, -43, 38, 3, iron)
        } else {
          box(-1, -61, 9, 32, tail, ice)
          r(1, -60, 2, 29, ice)
          r(3, -52, 3, 21, liquid)
          for (let j = -59; j < -33; j += 4) r(4, j, 3, 1, silver)
          box(1, -31, 5, 8, iron, ice)
          box(-4, -31, 16, 5, gold, amber)
          box(10, -34, 4, 11, copper, amber)
        }
        if (on) oval(3, -23 + (t % 10), 1, 2, mint)
        box(-9, -17, 25, 10, blue, ice)
        r(-7, -14, 19, 3, on ? mint : sky)
        plinth(46)
      } else {
        const x = flask ? 1 : -3
        box(x - 6, -52, 12, 26, tail, ice)
        r(x - 4, -49, 7, 20, sky)
        if (!flask) {
          pipe(x, -48, 19, -40)
          pipe(19, -40, 19, -15)
          for (let j = 0; j < 4; j++) box(15, -37 + 5 * j, 10, 4, copper, amber)
        }
        if (flask) {
          poly([x - 17, -12, x - 5, -38, x + 5, -38, x + 17, -12, x + 16, -8, x - 16, -8], navy)
          poly([x - 15, -11, x - 4, -37, x + 4, -37, x + 15, -11], ice)
          poly([x - 14, -11, x - 9, -24, x + 9, -24, x + 14, -11], liquid)
          line(x - 9, -16, x - 4, -30, pale, 2)
        } else {
          oval(x, -20, 15, 14, navy)
          oval(x, -21, 14, 13, ice)
          oval(x, -19, 13, 10, liquid)
          r(x - 12, -24, 24, 3, on ? mint : sky)
          r(x - 6, -30, 3, 5, pale)
        }
        box(x - 8, -54, 16, 5, copper, amber)
        bubbles(x - 5, -12, 10, 13, pale)
        plinth(44)
      }
    }
  )
  group(
    'pool springhead fountain garden',
    ({ b, r, pt, line, oval, poly, box, pipe, axle, plinth, pole, bubbles, smoke, t, on, device, vary }) => {
      const garden = device === 'garden'
      if (garden) {
        box(-22, -38, 44, 31, blue, ice)
        poly([-24, -37, -10, -51, 12, -51, 24, -37], edge)
        poly([-20, -39, -9, -50, 11, -50, 20, -39], sky)
        for (let j = 0; j < 4; j++) line(-18 + j * 12, -38, -10 + j * 7, -49, navy)
        for (let k = 0; k < 3; k++) {
          const x = -20 + k * 14
          r(x, -36, 11, 25, tail)
          r(x + 1, -35, 9, 19, sky)
          const y = -26 + (k % 2) * 3
          line(x + 5, -12, x + 5, y, navy, 2)
          for (let j = 0; j < 4; j++)
            oval(x + (j % 2 ? 8 : 3), y + j * 3, 3, 2, j % 2 ? jade : on ? mint : aqua)
        }
      } else {
        if (device === 'pool') {
          pipe(-21, -17, -21, -40)
          pipe(-21, -40, -5, -40)
          box(-11, -40, 9, 9, iron, silver)
          if (on) r(-8, -31, 4, 17, ice)
        } else if (device === 'fountain') {
          box(-4, -37, 8, 25, iron, silver)
          if (on)
            for (const d of [-1, 1])
              for (let i = 0; i < 21; i++) {
                const y = -38 + (0.155 * i * i - 2.3 * i)
                r(d * i, y, 2, 2, (t + i) % 5 ? surf : ivory)
              }
        } else {
          for (let i = 0; i < 3; i++) oval((i - 1) * 14, -17, 9, 13 + (i % 2) * 5, i % 2 ? tail : steel)
          smoke(2, -31)
        }
        oval(0, -16, 24, 8, navy)
        oval(0, -17, 22, 6, silver)
        oval(0, -17, 19, 4, on ? aqua : iron)
        r(-17 + ((t * 0.7) % 21), -17, 12, 1, ice)
        bubbles(-11, -16, 23, 10)
      }
      plinth(48)
    }
  )

  return { machine, devices, group }
})()
;
// island-overlook.js
'use strict'
// Far shore and quays are separate cached cels. Only a few pixels of
// machinery, rail traffic, foam and the traveller move on each frame.
const islandOverlook = (() => {
  const {
    sheet,
    paint,
    random,
    coast,
    pineTree,
    night,
    dark,
    edge,
    slate,
    ivory,
    copper,
    cider,
    red,
    beam,
    silver,
    steel,
    mint,
    leaf,
    shadow,
  } = shoreInk
  const { dock, bush, rocks, wire, crate, lamp, cottage, gulls, trawler } = harborProps
  const { min, max, abs, round, ceil, floor, sin, cos, PI } = Math
  const teal = '#47b2a3',
    reflection = '#edc181',
    dusk = '#273750'
  function hinterland(b, water, code, terrain, rand, restored, seed) {
    const { horizon: y, pal } = water,
      { w, h, r, pt, glow, line, poly, oval, alpha } = b
    const [deep, ink, mid, light] = pal.trees,
      [, far, stone, wall, tower] = pal.ridge
    const moving = []
    const span = (v) => floor(rand() * v)
    const cliff = (x, floor, w, h, d) => {
      rocks(b, x, floor, w, h, pal, seed + abs(x) + floor, d)
      const n = ceil(w / 12)
      for (let j = 0; j < n; j++) {
        const u = x + (j / n - 0.5) * w * 0.76
        pineTree(b, u, floor + 3, 11 + rand() * 17, deep, mid, 3 * d)
      }
    }
    function waterway(x, top, to) {
      const gap = 7 + span(6)
      r(x, top, gap, to - top, wall)
      r(x, top, gap - 2, to - top, pal.waves[3])
      r(x + 2, top, 3, to - top, pal.waves[2])
      r(x + 1, top, gap - 2, 2, pal.waves[0])
      oval(x + gap * 0.5, to, gap + 5, 3, pal.waves[3])
      oval(x + gap * 0.5, to - 1, gap, 2, pal.waves[1])
      moving.push(({ r, pt }, t) => {
        for (let i = 0; i < 6; i++) {
          const u = x + 1 + ((i * 9) % (gap - 3))
          r(u, top + ((t * 2 + i * 19) % (to - top - 2)), 1, 3, i % 2 ? pal.waves[1] : pal.waves[0])
          r(x - 10 + ((t + i * 17) % 31), to + ((i + t) % 3) - 1, 3, 1, pal.waves[0])
        }
      })
    }
    function prisms(x, y, k, side) {
      for (let i = 0; i < k; i++) {
        const u = x + i * 11 * side,
          f = y + sin(i * 2.1) * 5
        const tall = 14 + span(24),
          dx = side * (span(20) - 14)
        const sky = i % 2 ? '#80d5c1' : '#aad6ec'
        poly([u - 7, f, u - 6 + dx, f - tall + 8, u + dx, f - tall, u + 7 + dx, f - tall + 8, u + 8, f], wall)
        poly(
          [u - 5, f, u - 5 + dx, f - tall + 9, u + dx, f - tall + 2, u + dx + 1, f - tall + 11, u + 3, f],
          i % 2 ? teal : '#688fc3'
        )
        poly(
          [u + 4, f, u + 2 + dx, f - tall + 11, u + 6 + dx, f - tall + 9, u + 6, f],
          i % 2 ? mid : '#485582'
        )
        line(u + dx, f - tall + 1, u + dx - 5, f - tall + 9, ivory)
        line(u - 4 + dx, f - tall + 10, u - 1, f, sky)
        line(u + dx - 4, f - tall + 9, u + dx + 5, f - tall + 9, sky)
        pt(u + dx - 3, f - tall + 4, ivory)
        if (restored) glow(u + dx, f - tall + 7, 12, sky, 0.4)
      }
    }
    function signal(x, level, n, colour) {
      r(x - 2, level - n, 4, n, colour)
      for (const d of [-1, 1]) {
        line(x, level - n, x + d * 8, level, colour, 2)
        line(x, level - n + 6, x + d * 5, level - 3, colour)
        r(x - 8, level - n, 17, 2, colour)
        pt(x + d * 7, level - n - 1, ivory)
      }
      r(x, level - n - 9, 1, 10, colour)
      pt(x, level - n - 10, restored ? beam : red)
    }
    switch (terrain) {
      case 'track': {
        const sky = y - 40 - span(15),
          arch = 41,
          ofs = -span(arch)
        for (let x = ofs; x < w; x += arch) {
          r(x - 3, sky, 6, y - sky + 2, wall)
          r(x - 2, sky, 2, y - sky, stone)
          r(x - 5, sky + 6, 10, 3, tower)
          r(x - 6, y - 2, 12, 4, wall)
          for (const d of [-1, 1]) {
            line(x, sky + 19, x + d * 16, sky + 3, wall, 3)
            line(x, sky + 16, x + d * 14, sky + 3, stone)
            line(x, sky + 8, x + d * 6, sky + 4, wall, 4)
          }
          r(x - 6, y + 3, 15, 1, pal.waves[2])
          if ((x - ofs) % (arch * 2) === 0) {
            r(x, sky - 21, 2, 22, wall)
            r(x - 4, sky - 20, 9, 1, wall)
            wire(b, x, sky - 20, x + arch * 2, sky - 20, 4, wall)
          }
        }
        r(0, sky, w, 6, wall)
        r(0, sky + 1, w, 2, stone)
        r(0, sky - 1, w, 1, far)
        moving.push(({ r, line, pt, glow }, t) => {
          const head = (floor(t * (restored ? 1.9 : 1.25)) + floor(w * 0.63)) % (w + 124)
          for (let i = 0; i < 4; i++) {
            const x = head - i * 25
            r(x - 24, sky - 11, 23, 10, tower)
            r(x - 24, sky - 11, 22, 1, pal.flash)
            r(x - 24, sky - 5, 21, 2, i % 2 ? stone : copper)
            for (let j = 0; j < 4; j++) r(x - 22 + 5 * j, sky - 9, 3, 3, restored ? beam : pal.cloud[1])
            r(x - 22, sky - 2, 3, 2, dark)
            r(x - 7, sky - 2, 3, 2, dark)
            if (!i) {
              r(x - 1, sky - 7, 3, 5, tower)
              r(x + 1, sky - 6, 2, 2, ivory)
              r(x - 23, sky - 14, 6, 3, tower)
              line(x - 17, sky - 12, x - 11, sky - 16, tower)
              glow(x + 2, sky - 5, 6, beam, 0.36)
            }
          }
        })
        for (const x of [4, w - 5]) cliff(x, sky + 5, 66, y - sky, x < 10 ? 1 : -1)
        break
      }
      case 'summit': {
        const x = round((water.sun > w / 2 ? 0.22 : 0.78) * w),
          level = y - 44 - span(12)
        cliff(x, level, 109, y - level + 3, 1)
        const top = level - 15
        oval(x, top, 21, 21, tower)
        oval(x - 1, top, 19, 20, stone)
        oval(x - 6, top, 12, 19, far)
        r(x - 22, top, 45, 16, tower)
        r(x - 16, top + 1, 26, 14, wall)
        r(x - 24, top, 48, 2, pal.waves[2])
        r(x - 22, top + 8, 44, 1, stone)
        for (let i = 0; i < 6; i++) r(x - 17 + i * 6, top + 4, 3, 2, restored ? beam : pal.cloud[1])
        const d = x > w / 2 ? -1 : 1
        line(x, top - 1, x + d * 12, top - 16, tower, 4)
        line(x, top - 8, x + d * 23, top - 27, tower, 6)
        line(x + 1, top - 8, x + d * 23, top - 27, pal.waves[2], 2)
        line(x + 20 * d, top - 29, x + 26 * d, top - 23, tower, 3)
        signal(x - 32 * d, level, 31, wall)
        const angle = rand() * 0.55 + 0.3
        for (let i = 0; i < 10; i++) {
          const u = round(w * 0.28 + i * w * 0.05),
            v = round(y * 0.24 - 7 * sin(i * angle))
          if (abs(u - water.sun) < 31 || abs(u - x) < 27) continue
          pt(u, v, ivory)
          if (i % 4 === 0) {
            r(u - 2, v, 5, 1, silver)
            r(u, v - 2, 1, 5, silver)
            pt(u, v, ivory)
          }
        }
        if (restored)
          moving.push(({ r, pt }, t) => {
            const a = (t + seed) % 233
            if (a > 41) return
            const u = round(w * 0.65) - a * 3,
              v = 18 + a
            for (let i = 0; i < 11; i++) r(u + 3 * i, v - i, 3, 1, i > 4 ? stone : ivory)
            pt(u, v + 1, ivory)
          })
        break
      }
      case 'crag':
      case 'wood': {
        const cols = terrain === 'wood' ? 7 : 3
        for (let j = 0; j < cols; j++) {
          const x = round((j / (cols - 1)) * w),
            k = abs(x / w - 0.5)
          const level = y - 12 - round(98 * k) - span(13)
          cliff(x, level, ceil(w / cols) + 21, y - level + 3, j % 2 ? 1 : -1)
          if (terrain === 'wood') {
            for (let i = 0; i < 9; i++)
              pineTree(b, x - 40 + span(80), level + 5 + span(20), 13 + span(31), ink, mid, 1)
            if (j === 2 || j === 5) cottage(b, x - 20, level + 2, 32, 19, restored, 1)
          }
          if (terrain === 'crag' || j === 3)
            waterway(x + round((j === 0 ? 1 : -1) * w * 0.077), level + 1, y + 6)
        }
        break
      }
      case 'crystal': {
        for (const d of [-1, 1]) {
          const x = round(w * (d === 1 ? 0.15 : 0.85)),
            level = y - 21 - span(21)
          prisms(x, level + 6, 5, d)
          rocks(b, x + d * 20, level, 104, y - level + 4, pal, seed * x, d)
          for (let i = 0; i < w * 0.21; i += 5) {
            const n = round((1 - i / (w * 0.21)) ** 2 * (58 + span(50))) + 2,
              x = d > 0 ? i : w - i - 5
            r(x, 0, 5, n, tower)
            r(x, 2, 2, n, wall)
            if (n > 8) r(x, n - 3, 4, 3, mid)
          }
        }
        break
      }
      case 'wind':
      case 'salt': {
        const salt = terrain === 'salt'
        if (salt) {
          for (let j = 0; j < 6; j++) {
            const v = y + 6 + j * 5
            for (let k = -1; k < 7; k++) {
              const x = (w / 6) * k - j * 4
              r(x, v, w / 6 - 4, 4, [pal.waves[2], pal.sea[2], pal.waves[1]][span(3)])
              r(x + 2, v, w / 6 - 6, 1, pal.waves[0])
            }
          }
          for (let i = 0; i < w; i += 30) {
            const x = i + span(16),
              level = y + 4 + span(10),
              dy = 6 + span(9)
            poly([x - 17, level, x - 2, level - dy, x + 19, level], pal.cloud[1])
            poly([x - 16, level, x - 2, level - dy, x + 4, level], ivory)
            r(x - 18, level, 39, 1, stone)
          }
        }
        const total = salt ? 3 : 6,
          off = rand() * 0.5
        for (let i = 0; i < total; i++) {
          const x = round(((i + 0.22 + off) * w) / total),
            ht = 25 + span(36),
            sy = y - ht
          if (abs(x - water.sun) < 23) continue
          const size = round(ht * 0.36)
          if (salt) {
            poly([x - 8, y, x - 4, sy, x + 5, sy, x + 10, y], tower)
            poly([x - 7, y - 1, x - 3, sy, x, sy, x + 4, y - 1], far)
            poly([x - 6, sy, x, sy - 8, x + 6, sy], copper)
            r(x - 3, y - 9, 5, 9, ink)
            pt(x - 2, y - 17, beam)
          } else {
            r(x - 2, sy, 4, ht, wall)
            r(x - 1, sy, 1, ht, pal.cloud[1])
            r(x - 6, y - 3, 12, 5, wall)
            r(x - 7, y + 2, 17, 1, pal.waves[1])
          }
          moving.push(({ line, pt, oval }, t) => {
            for (let j = 0; j < (salt ? 4 : 3); j++) {
              const a = t * (restored ? 0.051 : 0.025) + i * 5 + (j * PI * 2) / (salt ? 4 : 3),
                dx = cos(a) * size,
                dy = sin(a) * size
              line(x, y - ht, x + dx, sy + dy, wall, 2)
              line(x + dx * 0.33, sy + dy * 0.33, x + dx, sy + dy, salt ? far : pal.cloud[1], salt ? 3 : 1)
            }
            oval(x, sy, 2, 2, tower)
            pt(x, sy, ivory)
          })
        }
        break
      }
      case 'town': {
        for (let k = 0; k < w + 40; k += 32) {
          const sy = y - 16 - span(20)
          r(k - 2, sy, 27, y - sy + 1, wall)
          r(k, sy + 1, 15, y - sy, stone)
          poly([k - 5, sy + 1, k + 10, sy - 13, k + 27, sy + 1], tower)
          r(k + 17, sy - 16, 4, 15, tower)
          r(k + 16, sy - 16, 6, 1, stone)
          if (k % 128 === 0) signal(k + 4, sy - 2, 33, wall)
          for (let i = 0; i < 4; i++)
            for (let j = 0; j < 3; j++)
              if (sy + 6 + j * 8 < y)
                r(k + 1 + i * 6, sy + 4 + j * 8, 3, 4, rand() < (restored ? 0.77 : 0.21) ? pal.flash : tower)
        }
        for (const x of [0, w - 35]) cottage(b, x, y + 3, 39, 28, restored, 2)
        r(0, y, w, 3, tower)
        r(0, y + 1, w, 1, stone)
        break
      }
      default: {
        const u = water.sun > w / 2 ? 0.16 : 0.84
        for (let i = 0; i < 3; i++) {
          const x = round(w * u + 38 * (i - 1)),
            n = 25 + span(30),
            level = y - n
          signal(x, y, n, tower)
          line(x - 9, level + 2, x + 28, level - 12, wall, 3)
          line(x, level - 8, x + 27, level - 12, wall)
          r(x + 25, level - 11, 1, 23, wall)
          r(x + 23, level + 11, 5, 3, tower)
        }
        r(w * u - 67, y - 2, 142, 6, wall)
        r(w * u - 64, y - 1, 142, 1, far)
        moving.push((b, t) =>
          trawler(
            b,
            round(w * (1 - u) + sin(t * 0.015) * w * 0.09),
            y + round(sin(t * 0.12)) + 12,
            1,
            restored
          )
        )
      }
    }
    return (screen, t) => {
      for (const f of moving) f(screen, t)
    }
  }
  function layout(w, h, n, seed) {
    const small = w < 500
    // Narrowest display fits five 44px targets. Alternate elevations leave
    // room to read each label and see the next part of the cliff.
    const step = min(w / n, small ? 118 : 192)
    const d = small ? 11 : 9
    const row = round(h * (small ? 0.621 : 0.645))
    return Array.from({ length: n }, (_, i) => {
      const x = round(w * 0.5 + (i - (n - 1) / 2) * step)
      const y = row + (n === 1 ? 0 : ((seed + i) % 2 === 0 ? -d : d) + (i % 3 === 2 ? 3 : 0))
      return [x, y]
    })
  }
  function build(w, h, { region, flags, getTarget, look }) {
    const { terrain, theme, keys } = islandChart.regions[region]
    const seed = (region.charCodeAt(0) * 131 + Number(region.slice(1)) * 53) * 7 + 11
    const rand = random(seed + 255)
    const small = w < 500,
      n = keys.length,
      piers = layout(w, h, n, seed)
    const ground = paint(sheet(w, h)),
      hill = paint(sheet(w, h)),
      quay = paint(sheet(w, h)),
      hedge = paint(sheet(w, h))
    const score = flags.filter(Boolean).length,
      restored = score === n,
      iron = ['track', 'crystal', 'wind', 'summit'].includes(terrain)
    const sky = coast(ground, {
      theme,
      seed,
      horizon: round(h * (small ? 0.456 : 0.47)),
      sunX: 0.32 + rand() * 0.39,
      sunY: 0.25 + 0.19 * rand(),
      sunR: small ? 15 : 17,
      city: false,
      peaks: 2 + (seed % 3),
    })
    const { pal } = sky
    const weather = hinterland(hill, sky, region, terrain, rand, restored, seed)
    const berths = piers.map(([x, y], i) => {
      const narrow = small && n === 5
      const span = narrow ? 29 : small && n === 4 ? 33 : small ? 39 : n === 5 ? 42 : 46
      const to = i < n - 1 || x < w * 0.5 ? 1 : -1
      return {
        x,
        y,
        i,
        span,
        stop: x + to * (span - 7),
        device: islandChart.stops[keys[i]].device,
        on: flags[i],
      }
    })
    // The avatar's ground contact follows the same piecewise ramp as the
    // pixel tread. It can change direction in the middle of a crossing.
    const path = [[-6, berths[0].y + 11]]
    for (const { x, y, span } of berths) path.push([x - span + 7, y + 4], [x + span - 7, y + 4])
    path.push([w + 6, berths[n - 1].y + 11])
    function height(u) {
      const i = max(
        1,
        path.findIndex(([x]) => x >= u)
      )
      const [x, y] = path[i - 1],
        [p, q] = path[i]
      return round(y + ((u - x) * (q - y)) / (p - x))
    }
    const { r, pt, oval, line } = quay
    const bottom = h - 16
    for (const d of [-1, 1]) {
      const x = d === -1 ? w : 0
      const m = (small ? 17 : 35) + rand() * 12
      const floor = round(h * 0.56 + rand() * 15)
      if (small && n === 5) continue
      rocks(quay, x, floor, m * 2, h - floor + 2, pal, round(m * 80), d)
      for (let i = 0; i < 6; i++)
        pineTree(
          quay,
          x + rand() * m * 0.7 * d,
          floor + 4,
          20 + rand() * 38,
          pal.trees[0],
          pal.trees[2],
          d * 2
        )
      if (n <= 2) {
        const offset = round((w / 2 - berths[0].span - (n - 1) * (small ? 59 : 96)) * 0.38)
        const centre = x + offset * d
        const floor = height(centre)
        const extension = offset + (small ? 16 : 24)
        rocks(
          quay,
          x + extension * d * 0.5,
          floor - 2,
          extension + 8,
          h - floor + 2,
          pal,
          seed + extension,
          d
        )
        for (let j = 0; j < 5; j++) bush(quay, centre - d * (11 + j * 4), floor - 2, 4 + (j % 3), rand, pal)
        dock(quay, centre - 21, floor - 2, 42, 12, iron)
        cottage(quay, centre - 18, floor - 2, 35, 24, !!score, d === 1 ? 1 : 2)
      }
    }
    for (let i = 1; i < path.length; i += 2) {
      const [x, y] = path[i - 1],
        [u, v] = path[i]
      const cross = u - x
      if (cross <= 0) continue
      const length = max(4, min(22, cross / 7))
      wire(quay, x, y - 13, u, v - 13, length, dark)
      for (let a = x; a < u; a += 12) {
        const py = height(a)
        const sy = py - 13 + round((4 * length * (a - x) * (u - a)) / (cross * cross))
        if (sy < py) r(a, sy, 1, py - sy, shadow)
        else r(a, py, 1, sy - py, shadow)
        if (a % 2 === 1) pt(a, sy, score ? beam : silver)
      }
      for (let a = x; a < u; a += 3) {
        const py = height(a)
        r(a, py, 3, 5, edge)
        r(a, py, 3, 2, iron ? steel : copper)
        r(a, py - 1, 3, 1, iron ? silver : reflection)
        pt(a, py - 1, night)
        if ((a - x) % 21 === 0 && cross > 50) {
          const down = ceil((bottom - py) * 0.64)
          r(a, py + 4, 3, down, dark)
          r(a, py + 5, 1, down, iron ? steel : copper)
          r(a - 5, py + down + 4, 13, 1, pal.waves[3])
        }
      }
    }
    for (const { x, y, i, span, device, on } of berths) {
      const block = terrain !== 'track' && terrain !== 'harbour'
      if (block)
        rocks(quay, x, y + 7, span * 1.9, round(h * 0.19 + rand() * 11), pal, seed + 11 * i, i % 2 ? 1 : -1)
      dock(quay, x - span, y, span * 2, block ? 14 : round(h * 0.21), iron)
      if (!small || n <= 3) {
        const d = i === n - 1 ? -1 : 1
        const p = x - d * (span - 5)
        r(p - 1, y - 28, 3, 28, night)
        r(p, y - 27, 1, 26, steel)
        r(p - 2, y - 29, 5, 3, shadow)
        r(p - 2, y - 29, 4, 1, ivory)
        r(p - 2, y - 20, 5, 3, edge)
        lamp(quay, p, y - 31, !!on, 10)
        if (on > 1) {
          const dx = on === 3 ? beam : mint
          r(p - 1, y - 43, 2, 14, night)
          r(p, y - 43, 1, 9, silver)
          for (let j = 0; j < 10; j++) r(p - d * (j + 1), y - 42 + floor(j / 5), 1, 6 - floor(j / 4), dx)
        }
        if (span > 38 && i % 2 === 1) crate(quay, p - 3, y, 10, i % 3 ? 'wood' : 'teal')
      }
      if (on) quay.glow(x, y - 17, 42, on > 1 ? '#f9cd76' : '#b0f1b8', 0.13)
      else portMachines.machine(quay, x, y, device, 0, 0, seed + i)
    }
    for (const side of [-1, 1]) {
      const corner = side === 1 ? 0 : w
      const breadth = small ? 33 : 68
      for (let i = 0; i < (small ? 8 : 16); i++) {
        const u = rand() * breadth
        const level = h + 5 - round((1 - u / breadth) * (small ? 13 : 27))
        if (i < 3 && !small)
          pineTree(
            hedge,
            corner + side * u * 0.28,
            h + 5,
            40 + rand() * 30,
            pal.trees[0],
            pal.trees[1],
            2 * side
          )
        bush(hedge, corner + side * u, level, 3 + floor(rand() * 9), rand, pal)
      }
    }
    const sprites = [0, 1, 2, 3].map((i) => dockArt.player(look, i))
    const blink = dockArt.player(look, 0, true)
    const target = () => berths[max(0, keys.indexOf(getTarget()))]
    let position = target().stop,
      from = position,
      goal = position,
      begin = -20,
      duration = 1
    function scene(b, t) {
      const current = target()
      b.layer(ground.cv)
      sky.shimmer(b, t)
      gulls(b, t, sky.sun - (small ? 35 : 61), sky.cy - 12, 0.73, theme === 'moon' ? pal.cloud[3] : shadow)
      b.layer(hill.cv)
      weather(b, t)
      b.layer(quay.cv)
      for (const { x, y, i, on, device } of berths)
        if (on) portMachines.machine(b, x, y, device, on, t, seed + i)
      if (goal !== current.stop) {
        from = position
        goal = current.stop
        begin = t
        duration = max(4, min(11, ceil(abs(goal - position) / 15)))
      }
      const dt = t - begin
      const f = islandMotion.enabled() ? min(1, max(0, dt / duration)) : 1
      position = round(from + (goal - from) * f)
      const v = height(position)
      const facing = position === goal ? Math.sign(current.x - position) : Math.sign(goal - position)
      const avatar = f === 1 ? (t % 66 === 43 ? blink : sprites[0]) : sprites[(dt + 1) % 4]
      b.oval(position, v - 1, 10, 2, dark)
      b.layer(avatar, position - facing * 14, v - 40, facing)
      b.layer(hedge.cv)
    }
    return { scene, piers }
  }
  return { layout, build }
})()
;
// island-nav.js
'use strict'
// Opening a place explicitly can be a preview. Neither navigation nor the
// scene picker writes a student's study range or awards learning credit.
function islandTopics(sub = ss()) {
  return Object.keys(islandChart.regions)
    .filter((code) => code[0] === sub)
    .map((code) => chapters[code])
}
function islandDefault(plan, code) {
  const entry = plan.find(({ s }) => (!code || s.code === code) && islandMissions[s.id])
  if (entry) return entry.s.id
  const ids = islandChart.regions[code]?.keys || islandChart.regions[ss() + '01'].keys
  return ids.find((id) => !tripRepaired(bySkill[id])) || ids[0]
}
function islandCaption(region, progress, plan) {
  const sub = ss(),
    ch = chapters[region]
  const title = ch ? ch.title : '归航港'
  const choose = btn(
    `<span>${esc(title)}</span>${icon('down', 16)}`,
    'seaAtlas',
    'atlas-open',
    `aria-haspopup="dialog" aria-label="${esc(title)}，切换章节" title="${esc(title)} · 切换章节"`
  )
  const inCourse = !!ch && scopeContains(region, sub)
  const range = inCourse ? schoolChapters() : islandTopics()
  const links =
    ch && range.length > 1
      ? [-1, 1]
          .map((d) => {
            const pos = range.indexOf(ch)
            const dest = range[(pos + d + range.length) % range.length]
            const text = (d === -1 ? '上一章' : '下一章') + ' · ' + dest.title
            return btn(
              icon('right', 17),
              'go:world/' + sub + '/' + islandDefault(plan, dest.code),
              'atlas-side',
              `title="${esc(text)}" aria-label="${esc(text)}"`
            )
          })
          .join('')
      : ''
  return `<h1>${choose}</h1><span class="atlas-lit">${progress}</span>${links ? `<div class="atlas-arrows">${links}</div>` : ''}`
}
function islandPickerRow(ch, plan, selected, topics, query) {
  const region = islandChart.regions[ch.code]
  const can = scopeContains(ch.code)
  const current = region.keys.includes(selected)
  const active = region.keys.filter((id) => portLevel(bySkill[id])).length
  const destination = current ? selected : islandDefault(plan, ch.code)
  const status = active === region.keys.length ? '已全部运转' : `运转 ${active} / ${region.keys.length}`
  if (query)
    return topics
      .map((id) => {
        const s = bySkill[id],
          label = islandMissions[id].title
        return btn(
          `${pixelArt(s.code, 38)}
    <span><b>${esc(s.name)}</b><small>${esc(ch.title)} · ${esc(label)}${can ? '' : ' · 范围外'}</small></span>
    ${id === selected ? icon('pin', 16) : icon('right', 16)}`,
          'go:world/' + s.sub + '/' + id,
          'atlas-row',
          id === selected ? 'aria-current="location"' : ''
        )
      })
      .join('')
  return btn(
    `${pixelArt(ch.code, 41)}<span><b>${esc(ch.title)}</b>
   <small>${esc(region.keys.map((k) => islandChart.stops[k].name).join(' · '))}</small></span>
    <span class="atlas-number" aria-label="${status}">${current ? icon('pin', 15) : ''}${active} / ${region.keys.length}</span>`,
    'go:world/' + ch.sub + '/' + destination,
    'atlas-row',
    current ? 'aria-current="location"' : ''
  )
}
handlers.seaAtlas = () => {
  const sub = ss(),
    plan = lessonPlan(),
    all = islandTopics()
  const harbor = args[1] === 'port'
  const selected = harbor ? '' : $('portSites')?.querySelector('[aria-pressed=true]')?.dataset.site
  const initial = bySkill[selected]?.code
  const first = islandDefault(plan)
  const inside = initial ? scopeContains(initial) : true
  const booksHere = Array.from(new Set(all.map((ch) => ch.book)))
  const short = (name) =>
    name.split(' · ')[0].replace('选择性必修', '选必').replace('第', '').replace('册', '')
  const options = booksHere
    .map((name, i) => `<option value="${i}" title="${esc(name)}">${esc(short(name))}</option>`)
    .join('')
  pop(
    '切换章节',
    `<div class="atlas-filters">
    <label class="atlas-find">${icon('search', 17)}<input type="search" id="atlasFind" placeholder="搜考点、章节或地点" aria-label="在本科目所有章节中搜索" autocomplete="off" /></label>
    <select aria-label="筛选课本" id="atlasFilter">
      <option value="scope">所选范围</option><option value="all">全部章节</option>${options}
    </select>
  </div>
  <div class="atlas-jumps">
   ${btn(icon('path', 17) + '推荐起点', 'go:world/' + sub + '/' + first, 'text')}
   ${btn(icon('map', 17) + '归航港', 'go:world/' + sub + '/port', 'text')}
   ${btn('调整范围' + icon('right', 14), 'range', 'text muted')}
  </div>
  <div id="atlasList" tabindex="-1"></div><span role="status" class="atlas-info" id="atlasInfo"></span>`
  )
  $('modal').classList.add('sea-atlas')
  const search = $('atlasFind'),
    filter = $('atlasFilter'),
    list = $('atlasList')
  filter.value = inside ? 'scope' : String(booksHere.indexOf(chapters[initial].book))
  const clean = (s) =>
    s
      .normalize('NFKC')
      .replace(/[\s·、,，。-]/gu, '')
      .toLowerCase()
  let mode = filter.value
  const filterNames = () => {
    const needle = clean(search.value)
    const range = filter.value
    const rows = all.filter(
      (ch) => range === 'all' || (range === 'scope' ? scopeContains(ch.code) : ch.book === booksHere[+range])
    )
    let book = '',
      html = '',
      n = 0
    for (const ch of rows) {
      const keys = islandChart.regions[ch.code].keys.filter(
        (id) =>
          !needle ||
          clean(
            [id, ch.title, bySkill[id].name, islandMissions[id].title, islandChart.stops[id].name].join(' ')
          ).includes(needle)
      )
      if (!keys.length) continue
      if (book !== ch.book) {
        book = ch.book
        html += `<h3>${esc(book)}</h3>`
      }
      n += needle ? keys.length : 1
      html += islandPickerRow(ch, plan, selected, keys, needle)
    }
    list.innerHTML =
      html ||
      `<p>没有找到相符的地点。可以试试“${sub === 'P' ? '摩擦' : '电离'}”或“${sub === 'P' ? '平抛' : '原电池'}”。</p>`
    list.scrollTop = 0
    $('atlasInfo').textContent = `${n}${needle ? ' 个地点' : ' 章'} · 浏览范围外的地点不会更改推荐`
  }
  filter.onchange = () => {
    mode = filter.value
    filterNames()
  }
  search.oninput = () => {
    if (!clean(search.value)) filter.value = mode
    else if (!search.dataset.active) filter.value = 'all'
    search.dataset.active = clean(search.value) ? 'yes' : ''
    filterNames()
  }
  search.onkeydown = (e) => {
    if (e.isComposing) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      list.querySelector('button')?.focus()
    }
    if (e.key === 'Enter') {
      e.preventDefault()
      list.querySelector('button')?.click()
    }
  }
  filterNames()
  const locationRow = list.querySelector('[aria-current]')
  if (locationRow) list.scrollTop = maxOffset(locationRow, list)
  function maxOffset(node, parent) {
    return Math.max(0, node.getBoundingClientRect().top - parent.getBoundingClientRect().top - 66)
  }
}
;
// arrival.js
'use strict'
const portCalls = {
  P: {
    id: 'P05-2',
    name: '断桥',
    intro:
      '栈桥断了，补给箱得从空中送过去。先做次试投。飞行器沿水平方向匀速飞行，松开吊钩时，地面上的人会看到箱子怎么走？不计空气阻力。',
    choices: ['一边向前飞，一边下落', '松手后就竖直下落', '沿水平方向一直飞'],
    words: [
      '对。松钩时箱子已经有水平速度，水平方向上没有力改变它。重力竖直向下，箱子下落得越来越快。',
      '松钩只撤掉了吊力，箱子原有的水平速度还在。重力向下，箱子会向前落。',
      '水平方向没有阻力，速度保持不变。竖直方向仍有重力，箱子会向前落。',
    ],
    follow: '试投点已标好。要把补给送上行驶的小车，还要把小车在这段时间里走的距离算进去。',
  },
  C: {
    id: 'C06-2',
    name: '灯塔',
    intro:
      '发信号的小灯没亮。我把锌片放进硫酸铜溶液，锌片上很快有了红色的铜。要把这个反应用来供电，先找出谁能提供电子。',
    choices: ['锌原子', '铜离子', '硫酸根离子'],
    words: [
      '对。一个锌原子失去两个电子，变成锌离子。铜离子得到电子，成为金属铜。',
      '红色的铜来自溶液中的铜离子。它需要得到电子，提供电子的是变成锌离子的锌原子。',
      '硫酸根离子在这里没有得失电子。锌原子变成锌离子时失去电子，铜离子得到电子。',
    ],
    follow: '备用电源有了。下一步要让电子经过信号器，还得让两边溶液中的电荷保持平衡。',
  },
}
function arrivalHead(sub) {
  return `<div class="trip-tools arrival-tools">
     ${btn(icon('back', 16) + '学习台', 'go:home', 'text trip-back')}
     <span class="trip-loc">归航前夜</span><span class="spacer"></span>
     ${tripSound()}${btn('跳过序章' + icon('right', 16), 'portSkip:' + sub, 'text')}</div>`
}
function introduceTraveler(sub) {
  const a = db.traveler
  if (!a.name) a.name = '见习员'
  if (!a.look) a.look = { ...dockArt.defaultLook }
  a.arrived = true
  if (['P', 'C'].includes(sub)) db.subject = sub
  save()
}
handlers.portSkip = (sub) => {
  introduceTraveler(sub)
  jump('world/' + ss() + '/port')
}
pages.arrival = (act, k) => {
  const sub = Object.hasOwn(portCalls, k) ? k : ss()
  const message = portCalls[sub]
  const s = bySkill[message.id]
  const ready = act === 'ready',
    inspect = act === 'inspect'
  const actions = ['P', 'C'].map((subject) => {
    const { id, name } = portCalls[subject]
    return btn(
      `${dockArt.face(islandSites[id], 36)}<span>去${name}<small>${subjects[subject]}</small></span>${icon('right', 16)}`,
      'go:arrival/inspect/' + subject,
      'port-path'
    )
  })
  const caption = inspect ? '现场通话 · ' + message.name : ready ? '航行档案 · 已登记' : '序章 · 归航前夜'
  const lead = inspect
    ? message.intro
    : ready
      ? `${tripName()}，${message.follow}`
      : '我是闻潮，今晚带你进港。暴风刚过，桥面断了，岸灯也不亮。补给船还在等我们的信号。你想先去哪里看看？'
  const role = inspect ? islandSites[s.id] : 'pilot'
  $('app').innerHTML =
    arrivalHead(sub) +
    `<section class="port-book">
       ${portScene({ arrival: true, caption: `<h1>${esc(caption)}</h1>` })}
       <div class="port-dialog">
         ${tripSpeak(role, lead)}
         <div id="pierChoices">
          ${
            inspect
              ? `<div class="port-answers" role="group" aria-label="先预测，再看同伴的回应">
            ${shuffle([0, 1, 2])
              .map((j) => btn(esc(message.choices[j]), 'pierReply:' + sub + ':' + j, 'btn'))
              .join('')}
           </div><div id="pierFeedback" role="status"></div>`
              : ready
                ? `<div class="actions">${action('6 题入岛诊断', 'pierDiag:' + sub)}
             ${btn('直接去' + message.name, 'go:' + tripEntry(s))}${btn('打开海岛地图', 'go:world/' + sub, 'text')}</div>`
                : `<div class="port-answers">${actions.join('')}</div>`
          }
         </div>
       </div></section>
       <div class="port-skip"><small>${ready ? '可按学校进度选择诊断范围。示范关可自由体验。' : inspect ? '这次预测只用于对话，不计入成绩。' : '可以随时跳过剧情，所有学习记录通用。'}</small>
          ${
            ready
              ? btn(icon('pen', 15) + '修改角色', 'go:tailor/first/' + sub, 'text')
              : inspect
                ? btn('直接登记角色' + icon('right', 15), 'go:tailor/first/' + sub, 'text')
                : btn('直接做入岛诊断' + icon('right', 15), 'diag', 'text')
          }</div>`
  closeHarbor = mountPort({ arrival: true, call: !inspect, look: tripLook(), flags: [0, 0, 0, 0] })
}
handlers.pierReply = (sub, key, el) => {
  if (!Object.hasOwn(portCalls, sub) || el.disabled) return
  const item = portCalls[sub],
    ok = +key === 0
  db.traveler.reply = +key
  db.traveler.introSub = sub
  save()
  for (const b of el.parentElement.children) {
    b.disabled = true
    if (b === el) b.classList.add('chosen')
    if (b.dataset.act.endsWith(':0')) b.classList.add('right')
  }
  $('pierFeedback').innerHTML =
    `<p>${icon(ok ? 'check' : 'bulb', 18)}<span>${esc(item.words[key])}</span></p>${action('登记角色', 'go:tailor/first/' + sub)}`
  harborSound.play(ok ? 'good' : 'tap')
  const target = $('pierFeedback').querySelector('button')
  target.focus({ preventScroll: true })
  target.scrollIntoView({ block: 'nearest' })
}
handlers.pierDiag = (sub) => {
  introduceTraveler(sub)
  scopeDialog(true, sub)
}
pages.tailor = (mode, k) => {
  const first = mode === 'first',
    sub = ['P', 'C'].includes(k) ? k : ss()
  const show = first ? 'arrival/ready/' + sub : mode === 'home' ? 'home' : 'world/' + sub
  let season = shoreSeason()
  const look = { ...tripLook() }
  const names = { style: '发型', gear: '配饰', hair: '发色', skin: '肤色', coat: '外套' }
  const swatch = {
    hair: dockArt.hair.map((a) => a[2]),
    skin: dockArt.skin.map((a) => a[2]),
    coat: dockArt.coats.map((a) => a[2]),
  }
  $('app').innerHTML =
    (first
      ? arrivalHead(sub)
      : `<div class="trip-tools">
       ${btn(icon('back', 17) + (mode === 'home' ? '学习台' : '返回海岛'), 'go:' + show, 'text trip-back')}
       <span class="spacer"></span>${tripSound()}</div>`) +
    `<div class="stylist">
        <div class="stylist-stage"><canvas id="tailorStage" width="228" height="166" role="img" aria-label="你的角色站在船舱的圆窗前"></canvas>
        <div><span data-tex-skip id="sailorTag">${esc(tripName())}</span>${btn(icon('repeat', 16) + '随机搭配', 'mixLook', 'text')}</div>
        </div>
        <form id="styleForm">
         <h1>${first ? '上船登记' : '航行档案'}</h1>
         <label class="trip-name" for="captain">称呼 <small>最多 10 个字，留空用“见习员”</small></label>
         <input name="captain" id="captain" maxlength="40" value="${db.traveler.name === '见习员' ? '' : esc(db.traveler.name || '')}" placeholder="见习员" autocomplete="off" spellcheck="false">
         ${Object.entries(names)
           .map(
             ([key, title]) =>
               `<fieldset class="${swatch[key] ? 'swatches' : 'style-choices'}">
           <legend>${title}</legend><div>
             ${dockArt.wardrobe[key]
               .map(
                 (label, j) => `<button type="button" data-palette="${key}" data-tone="${j}"
                title="${esc(label)}" aria-label="${esc(label)}" aria-pressed="${look[key] === j}">${
                  swatch[key]
                    ? `<span style="--cloth:${swatch[key][j]}">${icon('check', 16)}</span>`
                    : esc(label)
                }</button>`
               )
               .join('')}
           </div></fieldset>`
           )
           .join('')}
${shorePicker()}
         <p class="style-note">${icon('note', 16)}可以随时修改。角色和进度保存在当前浏览器。</p>
         <div class="actions">
           <button class="btn primary" type="submit">${first ? '登记并出发' : '保存角色'}${icon('arrow', 17)}</button>
           ${first ? btn('沿用默认角色', 'portDefault:' + sub, 'text') : btn('取消', 'go:' + show, 'text')}
         </div>
       </form></div>`
  const paint = animateCostume($('tailorStage'), () => look)
  const form = $('styleForm'),
    name = $('captain')
  for (const button of form.querySelectorAll('[data-shore]'))
    button.onclick = () => {
      season = button.dataset.shore
      setShore(season)
      for (const b of form.querySelectorAll('[data-shore]'))
        b.setAttribute('aria-pressed', String(b === button))
    }
  name.oninput = () => ($('sailorTag').textContent = tripNickname(name.value) || '见习员')
  const update = () => {
    for (const b of form.querySelectorAll('[data-palette]'))
      b.setAttribute('aria-pressed', String(look[b.dataset.palette] === +b.dataset.tone))
    $('tailorStage').setAttribute(
      'aria-label',
      Object.keys(names)
        .map((k) => names[k] + '为' + dockArt.wardrobe[k][look[k]])
        .join('，')
    )
    paint()
    harborSound.play('tap')
  }
  for (const el of form.querySelectorAll('[data-palette]'))
    el.onclick = () => {
      look[el.dataset.palette] = Number(el.dataset.tone)
      update()
    }
  $('app').querySelector('[data-act="mixLook"]').onclick = () => {
    for (const [k, list] of Object.entries(dockArt.wardrobe))
      look[k] = Math.floor(Math.random() * list.length)
    update()
  }
  form.onsubmit = (event) => {
    event.preventDefault()
    db.traveler.name = tripNickname(name.value) || '见习员'
    db.traveler.look = { ...look }
    db.traveler.season = season
    introduceTraveler(sub)
    harborSound.play('start')
    jump(show)
  }
}
handlers.portDefault = (sub) => {
  introduceTraveler(sub)
  jump('arrival/ready/' + sub)
}
;
// world.js
'use strict'
// The four landmarks are free destinations. The itinerary is computed
// separately from the subject, selected chapters and active study evidence.
const portNames = ['货站', '断桥', '灯塔', '反应塔']
const portScience = ['传送带', '平抛运动', '原电池', '化学平衡']
const portWorks = [
  '货站的零件箱已经能平稳地交给下一条生产线了。',
  '接收车拿到了补给，桥头的运送线重新开通了。',
  '电源接通了。岸边的信号灯正在给小艇指路。',
  '校准气样配好了。监测仪又能给船队报信了。',
]
function portMemory(s) {
  const v = tripSaved(s),
    site = islandMissions[s.id],
    place = islandPanorama.keys.indexOf(s.id)
  const first = () => {
    if (db.traveler.introSub === s.sub && s.id === portCalls[s.sub]?.id && db.traveler.reply != null) {
      if (s.sub === 'C')
        return db.traveler.reply
          ? '刚才我们发现锌原子能提供电子。怎样让电子绕道经过信号灯，点亮它？'
          : '你在码头就认出了提供电子的锌。现在想办法让电子经过信号灯，再到另一极。'
      return db.traveler.reply
        ? '在码头试投时，箱子松开后还在向前飞。这里有一辆接收车也在动，你准备在哪里松钩？'
        : '你在码头猜中了箱子的运动方向。这次接收车也在动，得提前多远松钩？'
    }
    return site.intro
  }
  if (!v) return first()
  const open = tripCases(s.sub).find((e) => e.s === s)
  if (open)
    return `上次你在「${tripSteps[open.stage]}」这一步需要帮助。回到第 ${open.spot + 1} 问，独立答对就能完成我的委托。`
  if (s.transfer && firstSeen(s) + 7 <= today() && !stat(s.transfer).attempts)
    return '距离第一次练习已经过了一周。我带来一道新情境题，试试看，还能找出当时解题的关键吗？'
  if (tripRepaired(s))
    return (
      (place >= 0 ? portWorks[place] : '设备已经恢复工作，独立训练也通过了。') +
      (v.passedPaper
        ? '你还独立做出了真题中的关键一步和变式。可以回到原卷，看这一步放在整题中的位置。'
        : complete(s)
          ? '四道题都能独立完成了。换到真实考场的题目里，试试能否认出同一个模型。'
          : '还有一道题需要回头再看，先把容易混淆的条件分清。')
    )
  if (v.operation)
    return (
      (place >= 0 ? portWorks[place] : '设备已经恢复工作。') +
      (done(s)
        ? `四道训练题，你独立答对了 ${done(s)} 道。试试不看提示做完余下的题。`
        : '现在想一想，操作时改变了什么，哪些量在这个过程中保持不变？')
    )
  if (Object.keys(v.controls || {}).length)
    return '上次你调过的参数我保留着。换一个设置，比较两次读数有什么不同。'
  if (v.stage && tripCleared(s).length) return `我们已经走过 ${tripCleared(s).length} 步。${site.brief}`
  return first()
}
function portSelect(sub, requested, plan) {
  if (Object.hasOwn(islandSites, requested)) return requested
  const sites = islandPanorama.keys.filter((id) => bySkill[id].sub === sub)
  const list = plan.map((r) => r.s.id).filter((id) => sites.includes(id))
  const candidates = list.length ? list : sites
  const recent = candidates
    .filter((id) => db.voyages[id]?.visited && !tripRepaired(bySkill[id]))
    .sort((a, b) => db.voyages[b].visited - db.voyages[a].visited)
  const call = db.traveler.introSub === sub && portCalls[sub].id
  return (
    recent[0] ||
    (candidates.includes(call) && !tripRepaired(bySkill[call]) && call) ||
    candidates.find((id) => !tripRepaired(bySkill[id])) ||
    candidates[0]
  )
}
function portStatus(s) {
  const f = portLevel(s)
  return ['待修复', '已运转', '已独立掌握', '已完成迁移'][f]
}
function portBrief(s, suggestion) {
  const site = islandMissions[s.id],
    mode = tripMode()
  const same = s.sub === ss() && scopeContains(s.code, s.sub),
    n = tripNext(s)
  const tier = tripCleared(s).length
  const name =
    mode === 'explore'
      ? '进入' + site.title
      : mode === 'sprint'
        ? n === 7
          ? '真题挑战'
          : '独立训练'
        : '进入' + tripSteps[n]
  const side = mode === 'explore' ? action(name, 'go:' + tripEntry(s)) : action(name, 'go:' + tripRoute(s, n))
  const npc = tripNPC(s)
  const dialogue = mode === 'explore'
  const tag = dialogue ? `<span>${islandCrew[npc][1]}</span>` : ''
  const mission = dialogue
    ? portMemory(s)
    : mode === 'sprint'
      ? n === 7
        ? '找出原题中的关键条件，再做一道变式。用时会显示在题目旁。'
        : '先遮住提示，独立判断条件并计时。卡住时可随时回看推导。'
      : `${site.brief.replace(/[。！]$/u, '')}。${s.lead}`
  return `
    <div class="port-call">
     ${dialogue ? `<div class="trip-face">${dockArt.face(npc, 58)}</div>` : ''}
     <div>
      <div class="port-code">${tag}<span>${subjects[s.sub]} · ${esc(site.title)}</span>
        <span>${tier ? tier + ' / 7 步' : portStatus(s)}</span>
        ${same ? '' : '<small title="不改变推荐范围">范围外体验</small>'}
      </div>
      <h2>${esc(s.name)}</h2><p>${esc(mission)}</p>
     </div>
    </div>
    <div class="port-do">${side}
      ${btn(icon('book', 16) + '看知识讲解', 'go:lesson/' + s.id, 'text muted')}
      ${same && suggestion ? btn('推荐理由', 'routeWhy:' + s.id, 'text muted atlas-reason') : ''}
    </div>`
}
function portItinerary(plan) {
  const list = plan.filter(({ s }) => islandMissions[s.id])
  const available = list.filter(({ finished }) => !finished)
  const choices = (available.length ? available : list).slice(0, 3)
  const stops = choices
    .map(({ s, badge }) => {
      const mission = islandMissions[s.id],
        v = tripSaved(s)
      const f = tripCleared(s).length
      return btn(
        `${pixelArt(s.code, 42)}<span class="itinerary-label">
       <b>${esc(s.name)}</b><small>${esc(mission.title)} · ${v?.stage && f ? f + ' / 7 步' : esc(badge)}</small>
       </span>${icon('right', 16)}`,
        'go:' + tripEntry(s),
        'port-course'
      )
    })
    .join('')
  return `<section class="port-itinerary">
     <div class="rowhead"><h2>${subjects[ss()]}航线</h2>
      ${btn(esc(rangeName(ss(), currentScope())) + icon('down', 16), 'range', 'text')}
     </div>
     ${
       stops
         ? `<div class="port-courses">${stops}</div>`
         : `<p>上方四处现场可自由探索。已选范围内的知识讲解和训练请从关卡地图进入。</p>`
     }
     <div class="port-skip">
       ${btn('全部关卡' + icon('right', 15), 'go:course', 'text')}
       ${btn(icon('target', 16) + '重新选起点', 'diag', 'text muted')}
     </div>
    </section>`
}
function portRepairs() {
  const jobs = tripCases().filter((e) => scopeContains(e.code))
  if (!jobs.length) return ''
  return `<section class="port-jobs">
      <div class="rowhead"><h2>错题委托 · ${jobs.length}</h2>
       ${btn('查看错题本' + icon('right', 14), 'go:errors/checks/' + ss(), 'text muted')}
      </div>
      ${jobs
        .slice(0, 2)
        .map((e) =>
          btn(
            `${dockArt.face(tripNPC(e.s), 37)}
      <span class="itinerary-label"><b>${esc(e.s.name)}</b>
      <small>${tripHint(e.s)} · ${tripSteps[e.stage]}，第 ${e.spot + 1} 问</small></span>去重做${icon('arrow', 16)}`,
            e.act,
            'port-job'
          )
        )
        .join('')}
     </section>`
}
function portProfile(harbor) {
  return `<div class="port-profile">
      ${btn(`${dockArt.face(tripLook(), 38)}<b data-tex-skip>${esc(tripName())}</b>${icon('pen', 15)}`, 'go:tailor', 'text', 'title="修改角色"')}
      <span class="spacer"></span>
      ${btn(icon('map', 16) + (harbor ? '推荐章节' : '归航港'), 'go:world/' + ss() + (harbor ? '' : '/port'), 'text')}
      ${btn(icon('play', 15) + '序章', 'go:arrival', 'text muted')}
      ${btn(icon('medal', 18) + '成就', 'go:honors', 'text')}
    </div>`
}

pages.world = (sub, requested, freeSite) => {
  const plan = lessonPlan()
  const harbor =
    requested === 'port' || (Object.hasOwn(islandSites, requested) && bySkill[requested]?.sub !== ss())
  const candidate =
    Object.hasOwn(islandChart.stops, requested) && bySkill[requested]?.sub === ss() ? requested : undefined
  let selected = harbor ? portSelect(ss(), freeSite || requested, plan) : candidate || islandDefault(plan)
  const region = harbor ? null : bySkill[selected].code
  const keys = harbor ? islandPanorama.keys : islandChart.regions[region].keys
  const flags = keys.map((id) => portLevel(bySkill[id]))
  const progress = `运转 ${flags.filter(Boolean).length} / ${keys.length}`
  const caption = islandCaption(region, progress, plan)
  const summary = () =>
    portBrief(
      bySkill[selected],
      plan.some((e) => e.s.id === selected)
    )
  const label = harbor
    ? ''
    : `${chapters[region].title}。从左向右是${keys.map((k) => islandMissions[k].title).join('、')}。选择地点查看现场。`
  $('app').innerHTML =
    tripToolbar() +
    `
  <section class="port-book ${harbor ? 'free-port' : 'island-region'}">
    ${portScene({ pins: true, caption, label })}
    <div class="port-brief" id="portBrief" aria-live="polite">${summary()}</div>
  </section>
  ${portProfile(harbor)}
  ${portRepairs()}
  ${portItinerary(plan)}`
  const area = $('portSites')
  area.dataset.count = String(keys.length)
  function choose(id, focus = false) {
    const changed = id !== selected
    selected = id
    const buttons = area.querySelectorAll('[data-site]')
    for (const el of buttons) {
      const current = el.dataset.site === id
      el.setAttribute('aria-pressed', String(current))
      el.tabIndex = current ? 0 : -1
      if (focus && current) el.focus({ preventScroll: true })
    }
    if (changed) {
      $('portBrief').innerHTML = summary()
      islandMath.typeset($('portBrief'))
      harborSound.play('tap')
      args = harbor ? [ss(), 'port', id] : [ss(), id]
      history.replaceState(null, '', '#/world/' + args.join('/'))
      if (!islandMotion.enabled()) islandMotion.redraw($('dockView'))
    }
  }
  function resize(piers, w, h) {
    const on = area.contains(document.activeElement)
    area.innerHTML = piers
      .map(([x, y], j) => {
        const id = keys[j],
          s = bySkill[id]
        const name = harbor ? portNames[j] : islandChart.stops[id].name
        const desc = `${islandMissions[id].title}，${s.name}，${portStatus(s)}`
        const offset = harbor ? (w < 500 ? 15 : 9) : w < 500 ? 18 : 13
        return `<button type="button" data-site="${id}" data-progress="${flags[j]}" class="port-locus ${flags[j] ? 'lit' : ''}"
         aria-controls="portBrief" aria-label="${esc(desc)}" title="${esc(desc)}"
         style="left:${(x / w) * 100}%;top:${((y + offset) / h) * 100}%">
          <span>${flags[j] ? icon('check', 14) : ''}${esc(name)}${harbor ? `<small>${portScience[j]}</small>` : ''}</span>
         </button>`
      })
      .join('')
    choose(selected, on)
  }
  area.onclick = (e) => {
    const el = e.target.closest('[data-site]')
    if (el) choose(el.dataset.site)
  }
  area.onkeydown = (e) => {
    if (e.metaKey || e.altKey || e.ctrlKey || e.isComposing) return
    const steps = { ArrowLeft: -1, ArrowRight: 1, a: -1, d: 1, A: -1, D: 1 }
    const pos = keys.indexOf(selected)
    if (e.key === 'Enter') {
      e.preventDefault()
      if (!e.repeat) jump(tripEntry(bySkill[selected]))
      return
    }
    const i =
      e.key === 'Home'
        ? 0
        : e.key === 'End'
          ? keys.length - 1
          : steps[e.key]
            ? (pos + steps[e.key] + keys.length) % keys.length
            : -1
    if (i >= 0) {
      e.preventDefault()
      choose(keys[i], true)
    }
  }
  closeHarbor = mountPort({ flags, resize, region, getTarget: () => selected, look: tripLook() })
}
;
// cavern.js
'use strict'
// A native 560-pixel stage with a shallower background scroll for small screens.
const cavernArt = (() => {
  const {
    sheet,
    paint,
    random,
    round,
    mix,
    coast,
    palette,
    pineTree,
    night,
    edge,
    slate,
    silver,
    beam,
    surf,
    mint,
    foam,
    orange,
    red,
    dark,
    ivory,
    copper,
    cider,
    shadow,
    steel,
    pine,
    jade,
    leaf,
  } = shoreInk
  const { lamp, wire, crate, rocks, bush, platform, gulls, trawler } = harborProps
  const { sin, cos, round: rnd, abs, floor, max, min, PI } = Math
  const W = 560,
    H = 188,
    Y = 147
  const ink = '#111c30',
    taupe = '#83514a',
    nut = '#5d393c',
    gold = '#f6bf69',
    aqua = '#66cfbb',
    tin = '#48768a',
    lead = '#36536b',
    blue = '#20364c',
    reed = '#879b87',
    algae = '#1d5357'
  const board = (w = W, h = H) => paint(sheet(w, h))
  const numberOf = (id) =>
    Number(id.slice(1, 3)) * 293 + Number(id.split('-')[1]) * 53 + (id[0] === 'P' ? 1 : 229)
  const scenes = {
    quarry: 'P03 P04 P06 P08 P14 P31 C03 C05 C24',
    span: 'P01 P02 P05 P15 P16 P28 P33 C02 C22',
    lens: 'P09 P10 P11 P12 P17 P18 P19 P20 P32 C06 C12',
    glass: 'P23 P24 P25 C01 C09 C10 C11 C21 C25',
    grove: 'C07 C08 C16 C17 C18 C19 C20',
    stars: 'P07 P13 P21 P22 P26 P27 P29 P30 C04 C13 C14 C15 C23 C26',
  }
  function kind(s) {
    return Object.keys(scenes).find((k) => scenes[k].split(' ').includes(s.code)) || 'span'
  }
  function disk(b, x, y, d, light = gold, mid = copper, border = ink) {
    b.oval(x, y, d, d, border)
    b.oval(x, y, d - 1, d - 1, mid)
    b.oval(x, y - 1, d - 2, d - 2, light)
    b.oval(x, y, d - 2, d - 2, border)
    b.oval(x, y, round(d * 0.42), round(d * 0.42), mid)
    b.pt(x - 1, y - 1, light)
  }
  function girder(b, x, y, u, v, g, light = tin, base = blue, lip = ink) {
    const { line, r } = b
    const h = abs(u - x) >= abs(v - y)
    for (let i = 0; i < g; i++)
      line(
        x + (h ? 0 : i),
        y + (h ? i : 0),
        u + (h ? 0 : i),
        v + (h ? i : 0),
        !i ? light : i === g - 1 ? lip : base
      )
    for (const [a, b] of [
      [x, y],
      [u, v],
    ]) {
      r(a + (h ? 1 : 1), b + 1, 1, g > 4 ? 2 : 1, lip)
    }
  }
  function pipe(b, x, y, u, v, d = 7, warm = true) {
    const { r } = b
    const h = y === v,
      swatch = warm
        ? [ink, taupe, cider, gold, cider, copper, taupe, nut, ink]
        : [ink, lead, steel, silver, tin, steel, blue, slate, ink]
    const stripe = (p, i, len, w, color) =>
      h ? r(x + p, y + i, len, w, color) : r(x + i, y + p, w, len, color)
    const len = h ? u - x : v - y
    for (let i = 0; i < d; i++) stripe(0, i, len, 1, swatch[round((i * 8) / (d - 1))])
    for (let j = 2; j < len - 1; j += 48) {
      stripe(j, -1, 5, d + 2, ink)
      for (let i = 0; i < d; i++) stripe(j + 1, i, 3, 1, swatch[round((i * 8) / (d - 1))])
      stripe(j + 1, 1, 1, d - 3, warm ? cider : tin)
      stripe(j + 3, 1, 1, d - 4, warm ? taupe : lead)
    }
  }
  function chain(b, x, a, y, first = ink, second = tin) {
    const { r, pt } = b
    for (let j = a; j < y; j += 5) {
      r(x, j, 1, 6, first)
      r(x - 1, j, 3, 4, first)
      pt(x - 1, j + 3, second)
      pt(x - 1, j, second)
    }
  }
  function shade(b, x, y, lit, color = gold) {
    const { r, poly, pt, glow, alpha } = b
    r(x - 2, y - 7, 5, 8, ink)
    r(x - 3, y - 6, 7, 3, taupe)
    poly([x - 9, y, x - 3, y - 4, x + 4, y - 4, x + 10, y], ink)
    poly([x - 7, y, x - 3, y - 3, x + 3, y - 3, x + 7, y], copper)
    r(x - 9, y, 19, 2, edge)
    r(x - 7, y + 1, 15, 1, lit ? color : reed)
    r(x - 4, y + 2, 9, 1, lit ? gold : steel)
    if (lit) {
      r(x - 2, y + 2, 5, 2, ivory)
      glow(x, y + 2, 22, '#ffb557', 0.53)
      alpha(0.07, () => poly([x - 7, y + 2, x + 7, y + 2, x + 40, 144, x - 40, 144], color))
    }
    pt(x - 2, y - 5, gold)
  }
  function railing(b, x, y, w, gap = 16, light = tin, base = slate) {
    const { r, pt } = b
    for (let v = x; v < x + w; v += gap) {
      r(v, y - 14, 3, 17, base)
      r(v, y - 14, 1, 15, light)
      r(v - 1, y - 15, 5, 2, base)
      pt(v, y - 15, silver)
    }
    r(x, y - 14, w, 2, base)
    r(x, y - 14, w, 1, light)
    r(x, y - 6, w, 1, base)
  }
  function lattice(b, x, y, w, h, n, c1 = shadow, c2 = slate) {
    for (let k = 0; k < n; k++) {
      const i = x + round((k * w) / n),
        j = x + round(((k + 1) * w) / n)
      girder(b, i, y, j, y + h, 2, c1, c2, c2)
      girder(b, i, y + h, j, y, 2, c1, c2, c2)
    }
    b.r(x, y - 1, w + 2, 3, c2)
    b.r(x, y + h, w + 2, 2, c2)
    b.r(x, y - 1, w + 2, 1, c1)
  }
  function cog(b, cx, cy, d, a, color, edge) {
    const { r, line, oval } = b
    const teeth = round(d * 1.13)
    for (let j = 0; j < teeth; j++) {
      const rad = (j * 2 * PI) / teeth + a
      const x = cos(rad),
        y = sin(rad)
      line(cx - 1 + x * (d - 1), cy - 1 + y * (d - 1), cx - 1 + x * (d + 1), cy - 1 + y * (d + 1), color, 3)
      if (j % 3 === 0) line(cx - 1, cy - 1, cx - 1 + x * d, cy - 1 + y * d, color, 3)
    }
    oval(cx, cy, d, d, color)
    oval(cx, cy, d - 4, d - 4, edge)
    for (let j = 0; j < 6; j++) {
      const rad = (j * PI) / 3 + a
      line(cx - 1, cy - 1, cx - 1 + cos(rad) * (d - 3), cy - 1 + sin(rad) * (d - 3), color, 3)
    }
    oval(cx, cy, 4, 4, color)
    r(cx - 1, cy - 1, 3, 3, edge)
  }
  function mineMouth(b, rand, x, y, scale, dir, color, pale) {
    const { r, poly, pt } = b
    const p = [x, y]
    let u = x
    for (let k = 0; k < 9; k++) {
      const v = round((k * 0.09 + rand() * 0.24) * scale)
      u = x + round((dir * scale * (k + 0.35 * Math.sin(k * 0.52))) / 8)
      p.push(u, y + v)
      if (rand() < 0.55) {
        const h = round(rand() * 17) + 5
        r(u, y + v - 5, 3 + rand() * 6, h, color)
        r(u + 1, y + v - 3, 2, h, pale)
        r(u + 1, y + v, 1, h * 1.2, color)
      }
    }
    poly([...p, u, y - 5, x, y - 5], color)
    for (let i = 2; i < p.length; i += 2) {
      const v = p[i],
        level = p[i + 1]
      r(v - 2, level - 6, 3 + rand() * 3, 4, pale)
      pt(v + 1, level - 1, pale)
    }
  }
  function quarry(scene) {
    const { sky, bg, fg, rand, lit, seed, back } = scene
    const { r, line, pt, poly, glow, alpha, oval } = sky
    const glowWindow = lit ? '#ffbd72' : '#ed8f5d'
    sky.fade(0, 0, W, 85, '#162840', '#416276', 3)
    sky.fade(0, 84, W, 80, '#416276', '#1f2d42', 4)
    glow(280, 106, 155, glowWindow, 0.44)
    // Recessed banks of furnaces and their water-powered drive wheels.
    for (let x = -10; x < W; ) {
      const h = 21 + floor(rand() * 69),
        w = 9 + floor(rand() * 21)
      r(x, 123 - h, w, h + 50, '#344759')
      r(x + 1, 121 - h, w, 3, '#455f6a')
      if (rand() < 0.6) {
        r(x + 4, 113 - h, 4, h, '#3b5362')
        r(x + 4, 115 - h, 4, 2, '#5b6f74')
      }
      for (let k = 0; k < 3; k++)
        for (let j = 0; j < w - 4; j += 4)
          if (rand() > 0.5) r(x + 2 + j, 127 - h + k * 8, 2, 4, k % 2 ? '#577586' : '#96a29b')
      x += w + 1
    }
    alpha(0.33, () => {
      for (let i = 0; i < 8; i++) {
        const x = rand() * W
        wire(sky, x, 36, x + 89, 9, 32)
        wire(sky, x - 2, 39, x + 80, 6, 24)
      }
    })
    for (let j = 0; j < 4; j++) {
      const x = j * 150 + 58
      oval(x, 87, 41, 34, '#23364b')
      r(x - 41, 87, 83, 52, '#23364b')
      oval(x, 91, 35, 31, '#465867')
      oval(x, 95, 31, 31, '#603f42')
      oval(x, 98, 30, 32, '#a25042')
      r(x - 30, 98, 60, 29, '#a25042')
      sky.clip(x - 29, 96, 58, 32, () => sky.fade(x - 29, 96, 58, 32, '#a25042', glowWindow, 3))
      for (let i = -3; i <= 3; i++) r(x + i * 8, 63, 2, 66, '#513941')
      r(x - 30, 90, 60, 3, '#513941')
      for (let i = 0; i < 10; i++) {
        const a = (PI * (i + 0.5)) / 10
        line(x + cos(a) * 33, 91 - sin(a) * 31, x + cos(a) * 40, 91 - sin(a) * 37, '#273b4b', 3)
      }
      glow(x, 113, 53, glowWindow, 0.65)
    }
    const wheel = board(71, 71)
    cog(wheel, 35, 35, 29, 0.45, '#24384b', '#774842')
    for (const x of [145, 419]) {
      r(x - 8, 38, 16, 110, '#284052')
      r(x - 8, 39, 4, 110, tin)
      r(x - 11, 48, 22, 2, '#1c344a')
      back.push((b, t) => {
        if (!lit) b.layer(wheel.cv, x - 35, 59)
        else cog(b, x, 94, 29, t * 0.017, '#24384b', '#774842')
      })
    }
    lattice(sky, 0, 44, W, 9, 25, '#556a73', '#243e52')
    for (let x = 4; x < W; x += 32) {
      r(x, 33, 2, 12, shadow)
      pt(x + 1, 33, gold)
    }
    r(0, 36, W, 1, shadow)
    const lip = lit ? '#526f7c' : '#36526a'
    for (let j = 0; j < 3; j++) {
      const depth = 18 - j * 9,
        g = j === 0 ? 67 : j === 1 ? 64 : 61
      mineMouth(bg, rand, 67 - j * 27, depth, g, -1, j === 0 ? blue : ink, lip)
      mineMouth(bg, rand, 493 + j * 24, depth, g, 1, j === 0 ? blue : ink, lip)
    }
    bg.r(0, 0, W, 13, ink)
    pipe(bg, 0, 3, 560, 3, 7, false)
    for (const x of [-7, 108, 451, W - 13]) {
      const a = x > 280 ? -1 : 1
      girder(bg, x, 72, x + 74 * a, 4, 8, tin, blue)
      girder(bg, x - 3, 0, x - 3, 150, 15, tin, blue)
      girder(bg, x + 3, 3, x + 3, 150, 6, ink, lead, blue)
      for (let j = 15; j < 147; j += 45) {
        bg.r(x - 6, j, 20, 6, ink)
        bg.r(x - 5, j + 1, 18, 2, tin)
        bg.pt(x - 3, j + 1, silver)
        bg.r(x + 9, j + 2, 3, 2, slate)
      }
    }
    for (let i = 0; i < 3; i++) {
      const x = 192 + i * 88
      wire(bg, x, 12, x + 87, 9, 10 + i * 3, i === 1 ? copper : lead)
    }
    lattice(bg, 7, 23, W - 14, 9, 39, steel, blue)
    bg.r(0, 32, W, 3, ink)
    bg.r(0, 34, W, 1, copper)
    for (const x of [43, 162, 397, 516]) {
      const h = x < 80 || x > 480 ? 66 : 49
      chain(bg, x, 33, h)
      shade(bg, x, h, lit || x < 100 || x > 470)
    }
    // Move the hoist only when the learner has aligned both speeds.
    const hook = board(58, 35)
    for (const x of [8, 43]) disk(hook, x, 6, 5, silver, tin)
    hook.r(2, 8, 49, 8, ink)
    hook.r(3, 9, 47, 5, copper)
    hook.r(4, 9, 46, 2, cider)
    for (let j = 5; j < 49; j += 7) hook.line(j, 14, j + 3, 11, ink, 2)
    hook.r(18, 13, 19, 12, ink)
    hook.r(19, 14, 17, 9, taupe)
    hook.r(19, 14, 8, 7, cider)
    hook.r(21, 15, 3, 4, gold)
    hook.r(22, 24, 12, 3, lead)
    const box = board(36, 46)
    box.r(15, 0, 6, 7, ink)
    box.line(15, 5, 6, 15, ink, 2)
    box.line(20, 5, 28, 15, ink, 2)
    crate(box, 3, 45, 30, 'red')
    box.r(11, 20, 14, 10, ivory)
    box.r(12, 22, 4, 6, copper)
    for (let i = 0; i < 3; i++) box.r(18, 22 + i * 2, 6, 1, nut)
    const shift = seed % 7
    scene.actors.push((b, t) => {
      const x = lit ? round(279 - sin(t * 0.024) * 54) : 282 + shift
      const y = lit ? round(65 - 8 * cos(t * 0.048)) : 68
      b.r(x - 3, 38, 2, y - 38, ink)
      b.r(x + 2, 38, 2, y - 38, ink)
      b.layer(hook.cv, x - 27, 24)
      b.layer(box.cv, x - 18, y)
    })
    for (const x of [0, 430]) {
      pipe(bg, x, 101, x + 130, 101, 6)
      pipe(bg, x, 108, x + 130, 108, 4, false)
    }
    // Dust catches the light without covering the learner's station.
    const flecks = Array.from({ length: 46 }, () => [
      round(rand() * W),
      round(rand() * 96),
      round(rand() * 80),
    ])
    back.push((b, t) => {
      for (const [x, y, k] of flecks) {
        const n = (t + k) % 109
        if (n < 49) b.pt(x + sin(n * 0.16) * 3, 126 - y / 2 - floor(n * 0.6), n < 19 ? gold : cider)
      }
    })
    railing(fg, 0, 131, W, 18, taupe, ink)
    return scene
  }

  function flightRail({ bg, actors, lit }) {
    const x0 = 229,
      rail = 106,
      rest = 21
    const load = board(19, 19),
      body = board(65, 24),
      cart = board(47, 14)
    crate(load, 0, 19, 19, 'red')
    load.r(5, 4, 9, 11, '#f6dcad')
    load.r(8, 5, 3, 8, red)
    load.r(6, 8, 7, 3, red)
    const { r, pt, line, poly } = body
    r(7, 9, 52, 4, ink)
    r(9, 10, 47, 1, silver)
    for (const x of [9, 55]) {
      r(x - 4, 7, 10, 7, ink)
      r(x - 2, 5, 6, 2, edge)
      r(x - 1, 2, 3, 4, blue)
      r(x - 3, 8, 7, 2, orange)
      r(x - 2, 8, 3, 1, beam)
      r(x - 3, 11, 8, 2, tin)
      r(x - 1, 11, 3, 1, silver)
      const a = x < 30 ? 23 : 41
      line(a, 13, a + (a < 30 ? -2 : 2), 20, ink, 2)
      r(a + (a < 30 ? -5 : 0), 20, 7, 2, edge)
      pt(a, 14, ivory)
    }
    poly([19, 8, 24, 4, 41, 4, 47, 10, 44, 16, 38, 19, 23, 18, 20, 15], ink)
    poly([21, 9, 25, 5, 40, 5, 45, 10, 43, 14, 23, 14], steel)
    r(26, 5, 13, 8, silver)
    r(23, 9, 20, 3, silver)
    r(26, 5, 13, 2, ivory)
    r(35, 8, 8, 5, ink)
    r(36, 9, 6, 3, algae)
    r(36, 9, 4, 2, mint)
    r(24, 14, 15, 3, taupe)
    r(24, 14, 15, 1, orange)
    r(27, 14, 3, 1, beam)
    r(27, 17, 3, 1, steel)
    r(31, 18, 3, 3, ink)
    r(30, 21, 5, 2, steel)
    for (const x of [8, 37]) disk(cart, x, 10, 3, silver, tin)
    cart.r(1, 1, 44, 8, ink)
    cart.r(2, 2, 40, 4, jade)
    cart.r(2, 1, 41, 1, surf)
    cart.r(27, 4, 11, 1, beam)
    cart.r(4, 2, 5, 3, orange)
    cart.r(0, 0, 46, 2, edge)
    cart.r(2, 0, 41, 1, silver)
    cart.r(17, 2, 4, 4, silver)
    cart.r(18, 3, 2, 2, mint)
    for (let x = 126; x <= 434; x += 8) bg.r(x, rail + 1, 6, 3, ink)
    bg.r(126, rail, 314, 2, lead)
    bg.r(126, rail, 314, 1, silver)
    lattice(bg, 129, rail + 4, 308, 10, 18, tin, blue)
    actors.push((b, t) => {
      // Same release, 0.4 s wait and intercept as the second practice run.
      const sec = lit ? (((t + 76) % 205) - 92) / 25 : 0
      const x = x0 + 60 * sec,
        car = x0 + 4 * (28.8 - 4 * max(0, sec - 0.4))
      const finalY = rest + 23 + 4 * 12.8
      const u = sec < 1.6 ? x : car,
        y = rest + 23 + 20 * min(1.6, max(0, sec)) ** 2
      b.layer(cart.cv, car - 23, finalY)
      b.layer(body.cv, x - 32, rest - 18)
      b.layer(load.cv, u - 9, y - 19)
      for (const dx of [-23, 23]) {
        const span = round(7 + 6 * cos(t * 1.3))
        b.r(x + dx - span, rest - 16, 2 * span + 1, 1, edge)
        b.r(x + dx - span, rest - 16, 3, 1, ivory)
        b.r(x + dx + span - 3, rest - 16, 3, 1, silver)
      }
    })
  }
  function span(scene) {
    const { sky, bg, back, actors, fg, rand, lit, seed, s } = scene
    const { r, pt, line, poly } = bg
    const mission = s.id === 'P05-2'
    const theme = lit ? 'day' : mission ? 'amber' : seed % 3 ? 'storm' : 'moon'
    const { pal, shimmer, sun, cy } = coast(sky, {
      seed,
      theme,
      sunX: 0.64,
      sunR: 15,
      sunY: 0.365,
      horizon: 84,
      city: false,
    })
    back.push(shimmer, (b, t) => {
      gulls(b, t, sun - 74, cy + 4, 0.85, pal.ridge[3])
      if (!mission) trawler(b, round(260 + cos(t * 0.015) * 78), 100, 1, lit)
    })
    for (const [x, y, w, h] of [
      [61, 68, 139, 48],
      [488, 64, 172, 58],
      [115, 87, 120, 48],
      [466, 79, 123, 69],
    ]) {
      rocks(bg, x, y, w, h, pal, round(rand() * 238))
      for (let i = 0; i < 6; i++)
        pineTree(bg, x + (rand() - 0.5) * w * 0.64, y + 3, 12 + rand() * 23, pal.trees[1], pal.trees[2], -4)
    }
    for (const sign of [-1, 1]) {
      const x = 280 + sign * 158,
        x0 = sign === -1 ? -10 : 425,
        deck = 82
      girder(bg, x - 4, 16, x - 4, 141, 11, silver, blue)
      girder(bg, x, 16, x, 140, 6, cider, taupe, nut)
      girder(bg, x - 4, 105, x + sign * 45, deck, 7, tin, lead)
      r(x - 7, 14, 17, 3, edge)
      r(x - 6, 14, 15, 1, silver)
      for (const j of [21, 43, 68, 96]) {
        r(x - 6, j, 14, 4, ink)
        r(x - 5, j + 1, 12, 1, tin)
        pt(x - 2, j + 1, ivory)
      }
      line(x + 1, 13, x + 1, 4, blue)
      lamp(bg, x + 1, 9, lit)
      for (let j = 0; j < 6; j++) {
        const dx = 16 + j * 17
        const dd = dx / 150
        const sy = 19 + dd * 63 + dd * (1 - dd) * 71
        line(x + sign * dx, sy, x + sign * dx, deck, blue)
      }
      wire(bg, x, 19, x + 150 * sign, deck, 18, ink)
      wire(bg, x, 20, x + 150 * sign, deck + 1, 18, taupe)
      wire(bg, x - 3, 18, x + 153 * sign, deck + 8, 20, lead)
      const end = x - 42 * sign
      wire(bg, x + 3, 18, end, deck + 3, 12, blue)
      wire(bg, x + 4, 20, end + 1, deck + 3, 11, copper)
      wire(bg, x + 2, 21, end - 7 * sign, deck + 25, 25, blue)
      railing(bg, x0, deck, 147, 13, silver, shadow)
      platform(bg, x0, deck, 145, true)
      lattice(bg, x0, deck + 7, 144, 8, 13, steel, shadow)
      r(end - 2, deck - 12, 5, 13, ink)
      r(end - 1, deck - 11, 3, 10, red)
      r(end - 1, deck - 8, 3, 3, ivory)
      r(end - 1, deck + 2, 2, 4, orange)
      for (let j = 1; j < 6; j++) {
        const u = end + sign * round(rand() * 16)
        line(u, deck + 5, u - 3 * sign, deck + 10 + rand() * 8, shadow, 2)
      }
      const xx = 280 + sign * 239
      girder(bg, xx - 3, 7, xx - 3, 151, 8, taupe, nut)
      girder(bg, xx - 3, 20, xx - 3 + sign * 42, 0, 5, cider, copper)
      r(xx - 6, 7, 13, 2, gold)
      for (let y = 9; y < 142; y += 23) {
        r(xx - 5, y, 12, 5, ink)
        r(xx - 4, y + 1, 10, 2, steel)
        pt(xx - 1, y + 1, foam)
      }
      for (let i = 0; i < 8; i++)
        bush(fg, xx + rand() * 69 - 34, 122 + rand() * 12, 6 + rand() * 12, rand, pal)
      wire(bg, xx, 13, x, 27, 20, ink)
      wire(bg, xx, 13, x, 26, 19, cider)
      for (let i = 1; i < 6; i++) {
        const k = i / 6,
          u = round(xx + (x - xx) * k),
          v = round(13 + k * 14 + 80 * k * (1 - k))
        const cloth = i % 2 ? red : '#418b96'
        poly([u - 5, v - 1, u + 5, v, u + 3, v + 8, u - 1, v + 11, u - 4, v + 7], cloth)
        r(u - 3, v + 2, 6, 1, i % 2 ? beam : mint)
      }
    }
    if (mission) flightRail(scene)
    else {
      wire(bg, 120, 19, 438, 19, 53, shadow)
      wire(bg, 120, 20, 438, 20, 53, cider)
      for (let i = 0; i < 25; i++) {
        const k = i / 24,
          x = round(120 + 318 * k),
          y = round(19 + 212 * k * (1 - k))
        r(x, y + 2, 1, 80 - y, blue)
        pt(x, y, ivory)
      }
      platform(bg, 134, 82, 294, true)
      railing(bg, 132, 82, 301, 14, silver, slate)
      lattice(bg, 131, 89, 302, 9, 21, tin, blue)
      const tram = board(71, 30)
      for (let x of [10, 22, 52, 62]) disk(tram, x, 27, 3, silver, steel)
      tram.r(2, 6, 66, 20, ink)
      tram.r(3, 9, 64, 15, copper)
      tram.r(3, 8, 63, 9, ivory)
      tram.r(3, 19, 63, 1, cider)
      tram.r(8, 4, 50, 3, ink)
      for (let k = 0; k < 7; k++) {
        const x = k * 9 + 5
        tram.r(x, 9, 7, 7, blue)
        tram.r(x + 1, 10, 4, 5, lit ? gold : steel)
        tram.pt(x + 1, 10, ivory)
      }
      tram.r(63, 19, 4, 3, beam)
      tram.r(16, 2, 12, 3, slate)
      actors.push((b, t) => b.layer(tram.cv, 246 + (lit ? ((t % 188) - 94) * 3 : 12), 52))
    }
    for (const x of [0, W - 41]) bush(fg, x + 20, 127, 20, rand, pal)
    railing(fg, 2, 142, W, 22, silver, blue)
    return scene
  }

  function portholes({ bg, sky, fg, back, seed, lit, rand }, aquaHall = false) {
    const skyway = coast(sky, {
      theme: aquaHall ? (lit ? 'amber' : 'moon') : lit ? 'amber' : 'storm',
      seed,
      horizon: 87,
      sunR: 14,
      sunX: aquaHall ? 0.287 : 0.715,
      sunY: 0.36,
      city: false,
    })
    back.push(skyway.shimmer, (b, t) => gulls(b, t, 196, 49, 0.59, skyway.pal.ridge[4]))
    const { r, line, oval, clip, poly, pt, alpha } = bg
    const outside = aquaHall ? '#315566' : '#5b4252',
      wood = aquaHall ? '#386775' : '#805049'
    r(0, 0, W, 12, ink)
    for (let i = 0; i < 5; i++) {
      const x = 56 + 112 * i,
        y = 53
      for (let j = 0; j < 112; j++) {
        const a = abs(j - 56)
        const v = y - Math.sqrt(max(0, 50 * 50 - a * a)) + (a >= 50 ? y : 5)
        r(i * 112 + j, -2, 1, round(v), ink)
        if (a < 50) {
          r(i * 112 + j, v - 7, 1, 2, outside)
          r(i * 112 + j, v - 4, 1, 1, wood)
          r(i * 112 + j, v - 2, 1, 2, lead)
        }
      }
      for (const u of [-32, 32]) {
        r(x + u, 23, 3, 99, blue)
        r(x + u, 23, 1, 89, tin)
      }
      r(x - 50, 43, 100, 3, blue)
      r(x - 50, 43, 100, 1, steel)
      for (let j = 0; j < 5; j++) {
        const t = ((j + 0.5) * PI) / 5
        line(x + cos(t) * 30, y - sin(t) * 30, x + cos(t) * 52, y - sin(t) * 50, blue, 2)
      }
      for (let j = 0; j < 58; j++) {
        const a = (PI * j) / 57
        r(x + 30 * cos(a), y - 30 * sin(a), 2, 2, blue)
      }
      girder(bg, x - 57, 0, x - 57, 146, 10, tin, blue)
      r(x - 49, 0, 2, 118, steel)
      for (let k = 0; k < 4; k++) {
        const v = 13 + k * 28
        r(x - 59, v, 14, 6, ink)
        r(x - 58, v + 1, 12, 2, lead)
        pt(x - 56, v + 1, silver)
        r(x - 58, v + 4, 12, 1, copper)
      }
      for (let y = 63; y < 114; y += 16) {
        r(x - 51, y, 102, 2, blue)
        r(x - 51, y, 101, 1, tin)
      }
      alpha(0.085, () => {
        poly([x - 42, 51, x - 24, 33, x - 17, 33, x - 42, 59], foam)
        poly([x - 10, 93, x + 44, 37, x + 44, 45, x - 2, 93], foam)
        line(x + 5, 94, x + 42, 56, mint, 2)
      })
    }
    bg.r(0, 102, W, 36, blue)
    for (let i = 0; i < 55; i++) bg.r(i * 11, 105, 8, 25, rand() < 0.6 ? slate : lead)
    pipe(bg, 0, 99, W, 99, 6, !aquaHall)
    pipe(bg, 0, 106, W, 106, 5, aquaHall)
    for (const sign of [-1, 1]) {
      const x = 280 + sign * 209
      chain(bg, x, 0, 34)
      shade(bg, x, 40, lit || sign === -1)
      wire(bg, x, 4, x - sign * 70, -14, 22, ink)
      wire(bg, x - 4, 4, x - sign * 70, 0, 26, copper)
      pipe(bg, x + 34 * sign, -11, x + 34 * sign, 140, 12, !aquaHall)
      disk(bg, x + 34 * sign + 6, 80, 10)
      disk(bg, x + 34 * sign + 6, 80, 5, silver, steel)
      const u = x + sign * 50
      bg.r(u - 7, 63, 15, 64, ink)
      bg.r(u - 6, 63, 11, 64, tin)
      for (let i = 0; i < 6; i++) bg.r(u - 4, 69 + i * 5, 7, 3, i < 4 ? blue : gold)
    }
    railing(fg, 0, 137, W, 19, tin, blue)
    return skyway.pal
  }
  function tank(b, x, y, w, h, c1, c2, liquid = true) {
    const { r, pt, oval, line, poly, alpha } = b
    const x0 = x - w / 2,
      y0 = y - h
    r(x0, y0, w, h, ink)
    oval(x, y - 1, w / 2 - 1, 4, ink)
    r(x0 + 1, y0, w - 3, h, steel)
    r(x0 + 3, y0, w - 6, h, c1)
    r(x0 + 4, y0 + 1, w - 12, h - 2, c2)
    oval(x, y - 1, w / 2 - 3, 3, c1)
    r(x0 + 2, y0, w - 4, liquid ? 7 : 2, tin)
    if (liquid) {
      r(x0 + 3, y0 + 4, w - 6, 1, silver)
      r(x0 + 2, y0 + 6, w - 4, 1, foam)
    }
    oval(x, y0, w / 2, 3, ink)
    oval(x, y0, w / 2 - 1, 2, silver)
    oval(x, y0, w / 2 - 3, 1, lead)
    r(x0 + 1, y0 + 2, 1, h - 3, silver)
    r(x0 + w - 3, y0 + 1, 1, h - 3, reed)
    alpha(0.38, () => {
      r(x0 + 5, y0 + 3, 3, h - 6, foam)
      r(x0 + 9, y0 + 3, 1, h * 0.6, foam)
      poly([x0 + 6, y - 4, x0 + w - 9, y0 + 5, x0 + w - 5, y0 + 12, x0 + 12, y - 3], foam)
    })
    r(x0 + 4, y0 + 8, 1, 9, ivory)
    r(x0 + 6, y0 + 9, 1, 4, foam)
    line(x0 + 3, y - 2, x0 + 6, y + 1, foam)
  }
  function signal(scene) {
    const { bg, lit, actors } = scene
    const { r, pt, oval, line, glow, poly } = bg
    // Separate colourless ZnSO4 and blue CuSO4 compartments. The bridge
    // carries ions under the external circuit, never the signal current in the wire.
    for (const sign of [-1, 1]) {
      const x = 280 + sign * 44,
        anode = sign < 0,
        u = x + sign * 5,
        leadX = 280 + sign * 9
      tank(bg, x, 95, 50, 33, anode ? '#6596aa' : '#18668b', anode ? '#84b6b9' : '#329bc0')
      r(u - 5, 48, 10, 39, ink)
      r(u - 4, 49, 8, 37, anode ? steel : copper)
      r(u - 4, 49, 5, 36, anode ? silver : cider)
      r(u - 3, 50, 1, 25, anode ? foam : gold)
      r(u - 6, 56, 12, 3, ink)
      r(u - 5, 56, 9, 1, anode ? lead : red)
      bg.alpha(0.45, () => r(u - 5, 68, 10, 22, anode ? surf : '#1b87b2'))
      r(u - 2, 43, 4, 8, ink)
      r(u - 1, 44, 2, 5, anode ? tin : orange)
      const left = min(u, leadX),
        d = abs(leadX - u)
      r(left - 1, 35, d + 3, 3, ink)
      r(left, 36, d + 1, 1, anode ? tin : orange)
      r(u - 1, 35, 3, lit || !anode ? 11 : 4, ink)
      r(u, 36, 1, lit || !anode ? 9 : 2, anode ? tin : orange)
      if (anode && !lit) {
        r(u - 2, 38, 5, 2, copper)
        r(u - 1, 38, 3, 1, gold)
      }
      r(leadX - 1, 26, 3, 12, ink)
      r(leadX, 27, 1, 10, anode ? tin : orange)
      r(leadX - 2, 34, 5, 5, edge)
      r(leadX - 1, 35, 3, 3, cider)
    }
    for (let i = 0; i < 7; i++) {
      const c = [ink, tin, aqua, foam, mint, steel, ink][i]
      const left = 249 + i,
        v = 49 + i,
        right = 311 - i
      r(left, v + 4, 1, 29 - i, c)
      r(right, v + 4, 1, 29 - i, c)
      r(left + 4, v, right - left - 7, 1, c)
      line(left, v + 4, left + 4, v, c)
      line(right - 4, v, right, v + 4, c)
    }
    const lens = lit ? gold : steel
    chain(bg, 280, -3, 9)
    oval(280, 21, 15, 14, ink)
    oval(280, 20, 13, 12, taupe)
    oval(280, 21, 12, 11, gold)
    oval(280, 21, 11, 10, blue)
    oval(280, 21, 9, 8, lens)
    oval(280, 21, 7, 7, lit ? ivory : tin)
    oval(278, 18, 2, 2, lit ? foam : silver)
    r(270, 11, 18, 2, ink)
    r(272, 11, 14, 1, cider)
    r(266, 29, 29, 3, ink)
    r(268, 29, 24, 1, cider)
    for (const x of [271, 289]) r(x, 14, 1, 14, nut)
    for (const y of [17, 24]) r(271, y, 19, 1, lit ? '#dd9650' : steel)
    if (lit) {
      glow(280, 21, 32, '#ffe191', 0.53)
      actors.push((b, t) => {
        const k = 0.55 + 0.15 * sin(t * 0.07)
        b.glow(280, 21, 25, '#ffc667', k)
      })
    }
  }
  function lens(scene) {
    const { bg, actors, lit, s } = scene
    portholes(scene, true)
    const { r, line, oval, pt, glow } = bg
    // Bronze winding drums remain behind the teaching apparatus.
    for (const sign of [-1, 1]) {
      const x = 280 + sign * 127
      pipe(bg, x - 7, 2, x - 7, 118, 14, false)
      for (let j = 0; j < 10; j++) {
        const y = 52 + j * 5
        r(x - 18, y, 36, 5, ink)
        r(x - 16, y, 32, 4, nut)
        r(x - 16, y, 28, 3, copper)
        r(x - 14, y, 22, 1, cider)
        r(x - 5, y, 10, 2, gold)
        r(x - 14, y + 1, 4, 1, orange)
      }
      r(x - 20, 43, 40, 9, ink)
      r(x - 17, 45, 34, 4, steel)
      r(x - 17, 45, 34, 1, silver)
      r(x - 19, 100, 39, 8, ink)
      r(x - 18, 101, 36, 2, lead)
      oval(x, 31, 16, 16, ink)
      oval(x, 31, 14, 14, steel)
      oval(x, 31, 13, 13, slate)
      oval(x, 31, 11, 11, '#e2d7ad')
      for (let j = 0; j < 9; j++) {
        const a = (j * PI) / 8
        r(x + cos(a) * 9, 31 - sin(a) * 9, 1, 2, j < 2 ? red : nut)
      }
      line(x, 34, x + sign * (lit ? 4 : -6), 25, red, 2)
      oval(x, 34, 2, 2, lead)
      wire(bg, x - 4, 10, 280 + sign * 71, -8, 22, blue)
      wire(bg, x + 4, 10, 280 + sign * 67, -8, 26, ink)
    }
    if (s.id === 'C06-2') signal(scene)
    else {
      const x = 280,
        y = 53
      for (const v of [12, 65]) {
        r(215, v, 130, 16, ink)
        r(217, v + 2, 126, 10, tin)
        for (let j = 0; j < 17; j++) {
          r(223 + j * 7, v - 5, 3, 27, blue)
          r(224 + j * 7, v - 4, 2, 26, cider)
          r(224 + j * 7, v + 4, 1, 6, gold)
        }
      }
      oval(x, y, 45, 45, ink)
      oval(x, y, 43, 43, taupe)
      oval(x, y, 41, 41, lead)
      for (let j = 0; j < 15; j++) {
        const t = (j * PI) / 7.5
        r(x + 42 * cos(t), y + 42 * sin(t), 2, 2, ivory)
      }
      oval(x, y, 38, 38, ink)
      oval(x, y, 36, 36, algae)
      for (let j = 34; j > 6; j -= 5) {
        oval(x, y, j, j, j < 14 ? mint : steel)
        oval(x, y, j - 2, j - 2, lit ? jade : blue)
      }
      oval(x, y, 6, 6, lit ? beam : surf)
      glow(x, y, 27, lit ? '#ffba49' : '#8dded1', 0.66)
      actors.push((b, t) => {
        const a = lit ? t * 0.035 : 0.38,
          u = 34 * cos(a),
          v = 34 * sin(a)
        b.line(x - u, y - v, x + u, y + v, copper, 2)
        b.oval(x, y, 4, 4, lit ? ivory : silver)
        b.r(x - u - 2, y - v - 2, 5, 5, red)
        b.r(x + u - 2, y + v - 2, 5, 5, steel)
      })
    }
    return scene
  }

  function valve(b, x, y, d) {
    const { r, oval, line } = b
    oval(x, y, d, d, ink)
    oval(x, y, d - 1, d - 1, copper)
    oval(x, y, d - 2, d - 2, cider)
    oval(x, y, d - 3, d - 3, ink)
    for (let j = 0; j < 5; j++) {
      const a = (j * 2 * PI) / 5
      line(x - 1, y - 1, x - 1 + cos(a) * (d - 2), y - 1 + sin(a) * (d - 2), copper, 2)
    }
    oval(x, y, 3, 3, nut)
    r(x - 1, y - 1, 3, 3, gold)
  }
  function vine(b, x, y, h, rand, cast = jade) {
    const { r, pt } = b
    for (let i = 0; i < h; i++) {
      const u = x + sin(i * 0.22) * 1.4
      r(u, y + i, 1, 1, pine)
      if (i % 4 === 0) {
        const side = rand() > 0.5 ? 1 : -1
        r(u + side, y + i, 2, 2, cast)
        pt(u + 2 * side, y + i - 1, rand() < 0.5 ? leaf : steel)
        pt(u + side, y + i + 2, algae)
      }
    }
    if (rand() > 0.68) {
      r(x - 1, y + h - 3, 4, 4, copper)
      r(x - 1, y + h - 3, 3, 3, cider)
      pt(x, y + h - 3, gold)
    }
  }
  function glass(scene) {
    const { bg, fg, actors, lit, rand, s } = scene
    const { r, pt, oval, poly, line, glow } = bg
    const pal = portholes(scene, false)
    const near = s.id === 'C10-2',
      copperCase = near || s.sub === 'P'
    for (const sign of [-1, 1]) {
      const x = 280 + sign * 140
      const v = sign === -1 ? 0 : 409
      pipe(bg, v, 4, v + 151, 4, 7, true)
      pipe(bg, v, 16, v + 151, 16, 5, false)
      for (let j = 0; j < 10; j++) vine(bg, x + sign * round(rand() * 130), 0, 5 + rand() * 42, rand)
      for (let j = 0; j < 12; j++) {
        const u = x + sign * round(rand() * 127)
        bush(fg, u, 121 + rand() * 15, round(rand() * 7 + 5), rand, pal)
      }
      pipe(bg, x - 5, 0, x - 5, 114, 10)
      r(x - 15, 29, 31, 8, ink)
      r(x - 14, 30, 28, 5, copper)
      r(x - 12, 31, 17, 2, cider)
      r(x - 9, 31, 7, 1, gold)
      tank(bg, x, 94, 28, 57, '#376577', sign === 1 ? '#57ae9b' : '#6b97b7')
      valve(bg, x, 25, 10)
      const a = board(6, 6)
      a.oval(3, 3, 2, 2, tin)
      a.oval(3, 3, 1, 1, mint)
      actors.push((b, t) => {
        if (lit)
          for (let i = 0; i < 6; i++) {
            const phase = (i * 9 + t) % 69
            if (phase < 43) b.layer(a.cv, x - 9 + ((i * 7) % 14) + sin(phase * 0.22), 86 - phase)
          }
      })
      for (let j = 0; j < 3; j++) {
        const y = 62 + j * 8,
          u = 280 + sign * 74
        pipe(bg, min(u, x) - 4, y, max(u, x) + 5, y, 4, j === 0)
      }
      const u = 280 + sign * 70
      r(u - 11, 50, 23, 47, ink)
      r(u - 9, 52, 19, 43, blue)
      r(u - 9, 53, 17, 33, steel)
      r(u - 8, 54, 15, 31, lead)
      r(u - 5, 55, 10, 20, ink)
      for (let j = 0; j < 4; j++) r(u - 4, 58 + j * 4, 7, 2, (lit ? j > 0 : j > 2) ? aqua : tin)
      disk(bg, u, 82, 7, cider, steel)
      pt(u + 1, 80, ivory)
      chain(bg, u, 0, 39)
      shade(bg, u, 41, lit)
    }
    if (copperCase) {
      // At constant temperature, 4.0 to 2.4 L. The cylinder has a fixed
      // cross-section. Light travels horizontally beneath both piston positions.
      const piston = near && lit ? 53 : 29
      pipe(bg, 276, 0, 276, 88, 11, false)
      r(234, 20, 92, 81, ink)
      r(236, 20, 88, 76, steel)
      r(238, 21, 83, 75, lead)
      r(242, 23, 76, 71, blue)
      const c1 = near ? (lit ? '#793131' : '#964634') : '#3a8796'
      const c2 = near ? (lit ? '#c3633a' : '#df8951') : '#74b9b9'
      const y = piston + 6
      bg.fade(244, y, 72, 95 - y, c1, c2, 2)
      // The gas tint is uniform in the chamber. Highlights indicate the glass.
      r(250, y, 56, 95 - y, c2)
      r(265, y, 32, 95 - y, mix(c2, c1, 0.16))
      r(277, 19, 8, piston - 15, steel)
      r(277, 20, 3, piston - 15, silver)
      r(246, piston - 2, 69, 8, ink)
      r(247, piston, 66, 3, silver)
      r(251, piston + 2, 32, 1, steel)
      for (let j = 0; j < 9; j++) r(310, 29 + j * 8, 7 - (j % 2) * 3, 1, ivory)
      bg.alpha(0.3, () => {
        poly([253, 88, 298, 29, 307, 29, 260, 88], foam)
        poly([265, 88, 308, 31, 310, 31, 268, 88], foam)
        r(246, 27, 4, 61, mint)
      })
      for (const v of [15, 95]) {
        r(230, v, 100, 9, ink)
        r(232, v + 1, 96, 6, taupe)
        r(232, v + 1, 94, 3, cider)
        r(242, v + 1, 58, 1, gold)
        for (let k = 0; k < 7; k++) {
          r(236 + k * 14, v + 2, 4, 4, nut)
          r(237 + k * 14, v + 2, 2, 2, ivory)
        }
      }
      for (const x of [225, 318]) {
        r(x, 76, 19, 13, ink)
        r(x + 1, 78, 17, 9, steel)
        r(x + 1, 78, 17, 1, silver)
        r(x + 3, 82, 9, 2, lead)
        if (lit) glow(x + 8, 82, 11, '#ffdd77', 0.28)
      }
      if (lit) {
        r(242, 82, 77, 1, ivory)
        r(240, 81, 4, 3, gold)
        r(318, 81, 4, 3, gold)
      }
    } else {
      const x = 280
      chain(bg, x, 0, 24)
      tank(bg, x, 94, 67, 55, '#236673', '#58b5b2')
      r(241, 26, 78, 14, ink)
      r(242, 27, 75, 8, steel)
      r(244, 28, 69, 3, silver)
      valve(bg, x, 27, 14)
      for (let i = 0; i < 8; i++) r(300, 51 + i * 5, 7 - (i % 2) * 3, 1, foam)
      for (let i = 0; i < 5; i++) bush(fg, x - 32 + rand() * 66, 105, 6, rand, pal)
    }
    return scene
  }

  function grove(scene) {
    const { sky, bg, fg, rand, back, actors, lit, seed } = scene
    const { pal, shimmer, sun, cy } = coast(sky, {
      seed,
      theme: lit ? 'day' : 'amber',
      horizon: 94,
      sunX: 0.409,
      sunY: 0.47,
      sunR: 19,
      city: false,
    })
    back.push(shimmer, (b, t) => gulls(b, t, sun + 43, cy - 30, 0.71, pal.ridge[3]))
    const { r, pt, poly, line, alpha } = bg
    const canopy = {
      ...pal,
      trees: lit
        ? ['#113549', '#195859', '#338767', '#92cc63']
        : ['#123343', '#1a5055', '#347463', '#aca657'],
    }
    const far = { ...pal, trees: ['#1d4751', '#2a6262', '#447563', '#839767'] }
    for (let i = 0; i < 23; i++) {
      const x = rand() * W
      pineTree(bg, x, 135, 15 + rand() * 54, far.trees[1], far.trees[2], rand() < 0.5 ? 3 : -5)
      bush(bg, x, 116 + rand() * 19, 8 + rand() * 15, rand, far)
    }
    for (let j = 0; j < 2; j++) {
      const x = 93 + j * 355,
        d = j ? -1 : 1
      // Ribbed canopy trees bracket a wide gap in the roof.
      for (let k = 0; k < (j ? 4 : 6); k++) {
        const u = x - 58 + rand() * 116
        line(x, 77, u, rand() * 16 + 9, ink, 7)
        line(x - 2, 74, u - 1, rand() * 10 + 6, taupe, 3)
        line(u, 33, u + round(rand() * 30) * d, 0, blue, 4)
      }
      for (let y = 22; y < 154; y++) {
        const u = x + round(sin(y * 0.04) * 5) * d
        const radius = round(12 + (y / 150) ** 3 * 15)
        r(u - radius, y, radius * 2, 1, ink)
        r(u - radius + 4, y, radius * 0.94, 1, '#443043')
        r(u - radius + 7, y, radius * 0.43, 1, nut)
        if (y % 13 < 8) pt(u - radius + 6, y, lit ? cider : copper)
        if (y % 23 === 0) r(u - 18, y, 14, 4, algae)
      }
      line(x - 4, 61, x + 74 * d, 18, ink, 8)
      line(x - 2, 61, x + 79 * d, 16, nut, 4)
      for (let k = 0; k < 35; k++) {
        const u = x + (rand() - 0.5) * 180
        const v = 17 + rand() * 21
        bush(bg, u, v, 8 + rand() * 14, rand, canopy)
        if (rand() < 0.33) vine(bg, u, v + 3, rand() * 50 + 12, rand)
      }
      for (let i = 0; i < 9; i++)
        bush(bg, x + round(d * (i * 8 + 22)), 44 - round(i * 2), 5 + rand() * 4, rand, canopy)
      lattice(bg, x - 70, 77, 140, 8, 14, copper, nut)
      railing(bg, x - 70, 76, 140, 13, cider, nut)
      for (let i = 0; i < 11; i++) bush(bg, x + 75 - rand() * 140, 89, 5 + rand() * 10, rand, canopy)
      for (const u of [-32, 51]) {
        const v = x + u
        chain(bg, v, 41, 61)
        shade(bg, v, 62, !lit)
      }
    }
    for (let x = 0; x < W; ) {
      bush(bg, x, 1, 9 + rand() * 14, rand, canopy)
      if (rand() < 0.52) vine(bg, x, 8, rand() * 31 + 6, rand)
      x += 10 + rand() * 9
    }
    const labX = 325
    // A botanical archive on an old pneumatic lift.
    for (const sign of [-1, 1]) {
      chain(bg, labX + sign * 43, 0, 98)
      girder(bg, labX + sign * 43, 21, labX + sign * 25, 40, 5, cider, copper)
    }
    platform(bg, labX - 53, 95, 106)
    r(labX - 31, 38, 62, 57, ink)
    r(labX - 30, 38, 60, 55, copper)
    r(labX - 27, 42, 54, 51, algae)
    r(labX - 25, 43, 50, 49, lit ? '#74af72' : '#467469')
    r(labX, 21, 2, 69, blue)
    for (let i = 0; i < 5; i++) {
      const y = 88 - i * 8,
        x = labX - 1 - i * 2
      r(x, y - 6, 3, 10, algae)
      const s = i % 2 ? -1 : 1
      poly([x, y, x + 7 * s, y - 9, x + 15 * s, y - 12, x + 13 * s, y - 4], algae)
      line(x, y, x + 13 * s, y - 11, leaf)
      pt(x + 6 * s, y - 4, gold)
    }
    alpha(0.38, () => poly([labX - 23, 83, labX + 4, 42, labX + 10, 42, labX - 19, 86], foam))
    for (const x of [labX - 28, labX + 27]) r(x, 40, 3, 52, steel)
    for (let i = 0; i < 4; i++) {
      const k = i * 3
      r(labX - 34 + k, 37 - k, 68 - 2 * k, 4, i % 2 ? copper : taupe)
      r(labX - 34 + k, 37 - k, 67 - 2 * k, 1, cider)
    }
    vine(bg, labX - 24, 36, 25, rand)
    lamp(bg, labX + 20, 36, lit)
    const specks = Array.from({ length: 39 }, () => [rand() * W, 42 + rand() * 85, rand() * 100])
    actors.push((b, t) => {
      for (const [x0, y, k] of specks) {
        const u = sin((t + k) * 0.05)
        if (u > 0.2) {
          const x = x0 + sin(y + t * 0.021) * 8,
            v = y + cos(t * 0.034 + k) * 8
          b.r(x, v, 1, 2, ivory)
          if (u > 0.7) b.glow(x, v, 5, '#fff799', 0.53)
        }
      }
    })
    for (let i = 0; i < 47; i++) bush(fg, rand() * W, 141, 7 + rand() * 12, rand, canopy)
    return scene
  }

  function stars(scene) {
    const { sky, bg, fg, rand, lit, s, seed, back, actors } = scene
    const { shimmer, sun } = coast(sky, {
      seed,
      theme: 'moon',
      horizon: 108,
      sunX: 0.365 + rand() * 0.3,
      sunY: 0.62,
      sunR: 16,
      city: false,
    })
    back.push(shimmer)
    const { r, line, oval, poly, glow } = bg
    const isAstronomy = ['P07', 'P21', 'P22', 'P28', 'P29'].includes(s.code)
    for (let j = 0; j < 300; j++) {
      const x = rand() * W,
        y = rand() * 97
      if (abs(x - sun) > 17 || y < 48) sky.pt(x, y, j % 5 > 1 ? '#7c8db2' : foam)
    }
    for (let i = -3; i <= 3; i++) {
      const x = 280 + i * 85
      girder(bg, x - 47, -5, x - 47, 121, 5, steel, blue)
      girder(bg, x - 44, 37, x, 0, 4, tin, slate)
      girder(bg, x + 38, 37, x - 5, -2, 4, tin, slate)
      r(x - 42, 17, 81, 1, ink)
      bg.alpha(0.1, () => poly([x - 32, 82, x + 17, 23, x + 26, 23, x - 28, 91], silver))
    }
    r(0, 0, W, 5, ink)
    r(0, 4, W, 1, steel)
    for (const side of [-1, 1]) {
      const x = 280 + side * 198
      lattice(bg, x - 92, 72, 172, 10, 12, tin, blue)
      for (let j = 0; j < 5; j++) {
        const u = x - 69 + j * 29
        r(u, 102, 18, 22, edge)
        r(u + 2, 104, 14, 17, blue)
        for (let i = 0; i < 12; i++) {
          const v = u + 3 + (i % 4) * 3,
            w = 106 + floor(i / 4) * 5
          r(v, w, 2, 2, rand() < 0.32 ? (lit ? mint : cider) : tin)
        }
      }
      girder(bg, x - 9, 0, x - 9, 151, 19, tin, slate)
      for (let j = 0; j < 8; j++) {
        const y = 12 * j + 12
        r(x - 10, y, 21, 5, ink)
        r(x - 9, y + 1, 17, 1, steel)
        bg.pt(x, y + 3, silver)
      }
      const u = x - side * 32
      chain(bg, u, 0, 45)
      shade(bg, u, 45, lit)
      line(u, 87, u - 14, 112, ink, 3)
      line(u, 86, u + 14, 112, ink, 3)
      const tube = board(68, 33)
      for (let j = 0; j < 42; j++) {
        const x = j + 11,
          y = round(24 - j * 0.42),
          h = j < 8 ? 8 : j < 34 ? 12 : 17
        tube.r(x, y - h / 2, 1, h, ink)
        tube.r(x, y - h / 2 + 2, 1, h - 4, steel)
        tube.r(x, y - h / 2 + 2, 1, 2, silver)
        tube.r(x, y - h / 2 + 6, 1, 2, tin)
        if (j === 8 || j === 33 || j === 34 || j === 39 || j === 40)
          tube.r(x, y - h / 2, 1, h, j % 2 ? gold : taupe)
      }
      tube.r(10, 20, 5, 9, ink)
      tube.r(11, 21, 2, 7, cider)
      tube.oval(52, 7, 3, 8, ink)
      tube.oval(52, 7, 2, 6, aqua)
      disk(tube, 28, 24, 6)
      bg.layer(tube.cv, u + side * 28, 61, -side)
    }
    const x = 280,
      y = 53
    for (const span of [42, 35]) {
      line(x - span, y + 36, x - 8, y + 46, blue, 3)
      line(x + span, y + 36, x + 8, y + 46, blue, 3)
    }
    r(x - 7, y + 32, 15, 73, blue)
    r(x - 4, y + 32, 3, 72, copper)
    r(x - 29, y + 51, 56, 9, edge)
    const orbit = board(128, 104)
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 380; j++) {
        const angle = (i * PI) / 3 + 0.2,
          u = cos(j * 0.017) * 50,
          v = sin(j * 0.017) * (isAstronomy ? 24 : 14)
        const dx = cos(angle) * u + sin(angle) * v,
          dy = sin(angle) * u - cos(angle) * v
        orbit.r(64 + dx - 1, 52 + dy - 1, 3, 3, nut)
        orbit.pt(65 + dx, 51 + dy, j % 5 ? gold : ivory)
      }
    }
    bg.layer(orbit.cv, x - 64, y - 52)
    const radius = isAstronomy ? 24 : 13
    oval(x, y, radius + 2, radius + 2, blue)
    oval(x, y, radius, radius, lit ? jade : tin)
    oval(x + 2, y + 2, radius - 3, radius - 3, lit ? surf : steel)
    if (isAstronomy) {
      poly(
        [x - 21, y, x - 10, y - 8, x + 1, y - 6, x - 5, y + 4, x - 5, y + 12, x - 18, y + 5],
        lit ? leaf : algae
      )
      poly(
        [x + 10, y - 17, x + 21, y - 7, x + 12, y, x + 6, y + 12, x + 2, y + 3, x + 8, y - 5],
        lit ? leaf : algae
      )
      line(x - 16, y - 13, x - 8, y - 18, mint, 2)
    } else {
      oval(x + 3, y - 2, 5, 5, lit ? foam : gold)
      oval(x - 3, y + 5, 4, 4, lit ? cider : red)
      oval(x - 6, y - 3, 3, 3, ivory)
    }
    glow(x, y, 42, lit ? '#92f1db' : '#70abcf', 0.3)
    actors.push((b, t) => {
      for (let i = 0; i < 3; i++) {
        const a = (i * PI) / 3 + 0.2,
          p = i * 4.2 + t * (lit ? 0.041 : 0.012)
        const u = cos(p) * 50,
          v = sin(p) * (isAstronomy ? 24 : 14)
        const px = x + cos(a) * u + sin(a) * v,
          py = y + sin(a) * u - cos(a) * v
        b.oval(px, py, 4, 4, ink)
        b.oval(px, py, 3, 3, i === 0 ? orange : i === 1 ? surf : gold)
        b.pt(px - 1, py - 1, ivory)
      }
    })
    railing(fg, 0, 132, W, 16, steel, blue)
    return scene
  }

  function build(s, lit = false) {
    const type = kind(s),
      seed = numberOf(s.id)
    const sky = board(),
      bg = board(),
      fg = board(),
      back = [],
      actors = []
    const scene = { sky, bg, fg, rand: random(seed), back, actors, lit, type, seed, s }
    const methods = { quarry, span, lens, glass, grove, stars }
    methods[type](scene)
    function draw(b, t, pan = 0) {
      // The back wall always stays in sight, even from the very first landing.
      const dist = W - b.w,
        bias = round((pan - dist * 0.5) * 0.5 + dist * 0.5)
      b.layer(sky.cv, -bias)
      if (back.length) {
        b.c.save()
        b.c.translate(-bias, 0)
        for (const fn of back) fn(b, t)
        b.c.restore()
      }
      b.layer(bg.cv, -pan)
      if (actors.length) {
        b.c.save()
        b.c.translate(-pan, 0)
        for (const fn of actors) fn(b, t)
        b.c.restore()
      }
      b.layer(fg.cv, -pan)
    }
    return { draw, type, seed }
  }
  return { build, kind, W, H, Y, disk, girder, pipe, chain, shade, cog, railing, lattice, board }
})()
;
// cavern-props.js
'use strict'
const stationWalk = (() => {
  const { board, disk, girder, pipe, railing, W, H, Y } = cavernArt
  const {
    random,
    round,
    mix,
    night,
    edge,
    slate,
    silver,
    beam,
    surf,
    mint,
    foam,
    orange,
    red,
    dark,
    ivory,
    copper,
    cider,
    shadow,
    steel,
    pine,
    jade,
    leaf,
  } = shoreInk
  const { lamp, wire, bush, crate, platform } = harborProps
  const { abs, min, max, sin, cos, floor, ceil } = Math
  const ink = '#0e1a2b',
    blue = '#233951',
    lead = '#36536b',
    brass = '#e49955',
    gold = '#ffd375',
    felt = '#1d6b70',
    umber = '#553340',
    wood = '#884c42',
    sea = '#113944',
    peacock = '#328681',
    jadeLight = '#71c99e'
  const u = (i) => i * 80 - 40
  function table(b, x, y, w = 34, iron = false) {
    const { r, pt } = b
    for (const k of [-1, 1]) {
      const a = x + k * floor(w * 0.43)
      r(a - 2, y, 5, 17, ink)
      r(a - 1, y, 2, 16, iron ? steel : wood)
      pt(a - 1, y + 10, iron ? silver : gold)
      r(a - 3, y + 13, 7, 3, ink)
    }
    const a = x - w / 2
    r(a, y, w, 6, ink)
    r(a + 1, y + 1, w - 2, 2, iron ? steel : copper)
    r(a + 1, y + 1, w - 2, 1, iron ? surf : gold)
    r(a + 3, y + 4, w - 6, 1, iron ? slate : wood)
  }
  function book(b, x, y, spread = false) {
    const { r, pt, line, poly } = b
    if (!spread) {
      r(x - 8, y - 5, 16, 5, ink)
      r(x - 7, y - 4, 14, 3, copper)
      r(x - 4, y - 3, 11, 2, ivory)
      r(x - 5, y - 4, 2, 3, gold)
      return
    }
    for (const sign of [-1, 1]) {
      const a = x + sign * 9
      poly([a, y - 8, x, y - 6, x, y, a, y - 1], ink)
      poly([a + sign, y - 7, x, y - 6, x, y - 1, a + sign, y - 2], cider)
      line(a, y - 7, x, y - 5, ivory, 4)
      for (let j = 0; j < 2; j++) line(a - sign * 2, y - 7 + j * 2, x + sign * 2, y - 6 + j * 2, '#bb8452')
    }
    r(x, y - 5, 1, 5, wood)
    pt(x + 1, y - 4, beam)
  }
  function observation(b, x, y) {
    const { r, line, oval } = b
    for (let j = -1; j <= 1; j++) {
      line(x - 2, y - 16, x + j * 12, y - 3, ink, 3)
      line(x - 1, y - 15, x + j * 12 + 1, y - 3, j === 0 ? brass : silver)
      r(x + j * 12 - 2, y - 2, 5, 2, ink)
    }
    for (let i = 0; i < 28; i++) {
      const z = x - 13 + i,
        v = round(y - 18 - i * 0.36),
        w = i < 7 ? 5 : i < 21 ? 9 : 11
      r(z, v - w / 2, 1, w, ink)
      r(z, v - w / 2 + 1, 1, w - 2, i < 7 ? steel : wood)
      r(z, v - w / 2 + 2, 1, 2, i < 7 ? silver : gold)
      if ([7, 8, 20, 22, 25].includes(i)) r(z, v - w / 2, 1, w, i === 8 ? cider : ink)
    }
    disk(b, x, y - 16, 4)
    r(x - 15, y - 21, 4, 7, ink)
    r(x - 14, y - 20, 1, 5, silver)
    oval(x + 14, y - 28, 3, 6, ink)
    oval(x + 14, y - 28, 2, 4, peacock)
    oval(x + 15, y - 29, 1, 2, mint)
  }
  function panel(b, x, y, lit, s) {
    const { r, line, pt, poly, glow } = b
    const paint = lit ? jadeLight : gold
    r(x - 16, y - 5, 34, 5, ink)
    r(x - 14, y - 10, 30, 8, shadow)
    r(x - 17, y - 16, 36, 12, ink)
    r(x - 15, y - 15, 31, 10, steel)
    for (let j = 0; j < 6; j++) r(x - 12 + j * 3, y - 13, 1, 6, slate)
    r(x + 7, y - 13, 7, 6, blue)
    r(x + 8, y - 11, 5, 2, paint)
    r(x - 20, y - 19, 41, 4, ink)
    r(x - 18, y - 18, 37, 1, brass)
    r(x - 14, y - 32, 23, 14, ink)
    r(x - 13, y - 31, 21, 12, steel)
    r(x - 12, y - 30, 16, 10, sea)
    for (let i = 0; i < 13; i++) pt(x - 11 + i, y - 25 - round(2 * sin(i * 0.6)), paint)
    r(x + 5, y - 28, 2, 2, paint)
    r(x + 5, y - 24, 2, 3, ink)
    r(x + 11, y - 21, 10, 3, ink)
    const u = lit ? x + 19 : x + 13
    line(x + 15, y - 20, u, y - 28, ink, 3)
    line(x + 16, y - 20, u + 1, y - 27, silver)
    r(u - 1, y - 29, 5, 5, ink)
    r(u, y - 28, 3, 3, lit ? jadeLight : red)
    pt(u + 1, y - 28, ivory)
    if (lit) glow(x - 4, y - 25, 13, '#59f2cd', 0.43)
  }
  function lightTable(b, x, y, lit) {
    const { r, line, pt, oval, poly, glow } = b
    table(b, x, y - 16, 32, true)
    r(x - 11, y - 20, 21, 4, ink)
    r(x - 9, y - 19, 17, 2, steel)
    r(x - 7, y - 23, 15, 4, ink)
    r(x - 6, y - 22, 13, 2, cider)
    oval(x, y - 31, 10, 9, ink)
    oval(x, y - 31, 9, 8, lit ? gold : steel)
    oval(x, y - 31, 7, 7, lit ? ivory : felt)
    r(x - 6, y - 38, 5, 3, lit ? ivory : surf)
    pt(x - 7, y - 35, ivory)
    line(x - 2, y - 31, x - 1, y - 23, wood)
    line(x + 3, y - 31, x + 1, y - 23, wood)
    r(x - 2, y - 31, 6, 1, lit ? cider : gold)
    if (lit) glow(x, y - 32, 22, '#ffc969', 0.47)
    else glow(x, y - 32, 15, '#64e2dc', 0.24)
  }
  function chalkboard(b, x, y, sub, seed) {
    const { r, line, pt } = b
    for (const d of [-1, 1]) {
      line(x + d * 9, y - 22, x + d * 14, y - 3, ink, 4)
      line(x + d * 9 + 1, y - 18, x + d * 14 + 1, y - 2, brass)
    }
    r(x - 20, y - 38, 41, 30, ink)
    r(x - 19, y - 37, 39, 28, copper)
    r(x - 19, y - 37, 39, 1, gold)
    r(x - 17, y - 35, 35, 23, sea)
    r(x - 16, y - 34, 33, 21, '#185354')
    r(x - 20, y - 11, 41, 3, ink)
    r(x - 19, y - 11, 39, 1, brass)
    r(x + 8, y - 13, 6, 2, ivory)
    if (sub === 'C') {
      for (let i = 0; i < 5; i++) {
        r(x - 13, y - 31 + i * 4, 27, 1, steel)
        r(x - 10, y - 29 + i * 4, 6, 1, i % 2 ? gold : ivory)
        r(x + 3, y - 29 + i * 4, 4, 1, i % 2 ? ivory : gold)
      }
      r(x, y - 31, 1, 16, steel)
    } else {
      line(x - 12, y - 16, x + 13, y - 16, ivory)
      line(x - 12, y - 31, x - 12, y - 15, ivory)
      for (let j = 0; j < 5; j++) pt(x - 12 + j * 5, y - 15, ivory)
      line(x - 10, y - 18, x - 2, y - 28, beam)
      line(x - 2, y - 28, x + 6, y - 28, beam)
      line(x + 6, y - 28, x + 12, y - 19, beam)
      r(x - 3, y - 29, 3, 3, ivory)
    }
  }
  function author(b, x, y) {
    const { r, line, pt, oval } = b
    table(b, x, y - 16, 36)
    book(b, x - 5, y - 16, true)
    r(x + 8, y - 22, 8, 6, ink)
    r(x + 9, y - 21, 6, 2, steel)
    r(x + 9, y - 18, 6, 1, silver)
    oval(x + 18, y - 33, 4, 7, ink)
    oval(x + 18, y - 33, 3, 6, surf)
    line(x + 13, y - 23, x + 20, y - 38, ivory)
    line(x + 17, y - 29, x + 21, y - 31, jade)
    pt(x + 18, y - 34, foam)
  }
  function vault(b, x, y, lit) {
    const { r, line, pt, oval, glow, poly } = b
    oval(x, y - 26, 21, 22, ink)
    oval(x, y - 26, 20, 21, wood)
    oval(x, y - 26, 16, 19, brass)
    oval(x, y - 26, 15, 17, ink)
    r(x - 22, y - 27, 44, 27, ink)
    if (lit) {
      oval(x, y - 25, 14, 16, pine)
      r(x - 14, y - 28, 29, 24, pine)
      poly([x - 14, y - 9, x + 8, y - 36, x + 11, y - 33, x - 9, y - 6], jade)
      r(x - 9, y - 7, 18, 2, surf)
      glow(x, y - 15, 21, '#6de7b5', 0.55)
    } else {
      oval(x, y - 26, 14, 16, blue)
      r(x - 14, y - 26, 29, 24, blue)
      for (let i = -12; i < 14; i += 4) {
        const h = 38 - abs(i / 2)
        r(x + i, y - h, 2, h - 3, slate)
      }
      for (const h of [28, 10]) {
        r(x - 14, y - h, 28, 3, ink)
        r(x - 12, y - h, 24, 1, lead)
      }
    }
    for (const d of [-1, 1]) {
      const u = x + d * 19
      r(u - 3, y - 29, 7, 27, wood)
      r(u - 2, y - 28, 2, 26, brass)
      for (const h of [31, 8]) {
        r(u - 4, y - h, 10, 6, ink)
        r(u - 3, y - h + 1, 8, 4, copper)
        r(u - 3, y - h + 1, 8, 1, gold)
      }
      lamp(b, u, y - 22, lit)
    }
    disk(b, x, y - 43, 6, lit ? mint : gold, lit ? jade : copper)
    r(x - 15, y - 3, 31, 2, steel)
    r(x - 10, y - 3, 19, 1, silver)
    poly([x, y - 28, x + 8, y - 20, x, y - 12, x - 8, y - 20], ink)
    poly([x, y - 26, x + 6, y - 20, x, y - 14, x - 6, y - 20], lit ? jadeLight : cider)
    line(x - 3, y - 20, x, y - 24, foam)
    if (lit) glow(x, y - 20, 12, '#82efaf', 0.7)
  }

  function landing(b, wooden, rand, cleared) {
    const { r, pt, line, glow, oval, poly } = b
    r(0, Y, W, H - Y, ink)
    for (let j = 0; j < 7; j++) {
      const start = j * 80,
        x = start + 40,
        up = cleared.includes(j + 1)
      for (let y = Y + 11; y < H; y += 7) {
        const shade = wooden ? '#392c3a' : '#1c2b3d'
        r(start, y, 79, 6, shade)
        for (let i = 0; i < 6; i++)
          r(start + rand() * 70, y + rand() * 5, 2 + rand() * 8, 1, i % 2 ? ink : wooden ? '#54373f' : blue)
      }
      for (const d of [-1, 1]) {
        const v = x + d * 36
        girder(b, v, Y + 7, v - d * 21, Y + 30, 4, wooden ? wood : slate, ink)
        r(v - 2, Y + 8, 6, H - Y, ink)
        r(v, Y + 8, 2, H - Y, wooden ? wood : slate)
        r(v - 3, Y + 15, 8, 5, ink)
        pt(v - 1, Y + 16, steel)
      }
      // Each inspection lamp is wired to the result of one actual activity.
      const y = Y + 19
      r(x - 23, y - 7, 46, 14, ink)
      r(x - 23, y - 7, 46, 1, slate)
      r(x - 26, y - 3, 52, 6, ink)
      for (const sign of [-1, 1]) {
        for (let k = 0; k < 3; k++) {
          const v = x + sign * (12 + k * 4)
          r(v - 1, y - 3, 2, 6, up ? jade : slate)
          r(v - 1, y - 2, 1, 3, up ? surf : steel)
        }
      }
      poly([x, y - 9, x + 10, y, x, y + 10, x - 10, y], up ? jade : slate)
      poly([x, y - 7, x + 8, y, x, y + 8, x - 8, y], ink)
      if (up) {
        poly([x, y - 4, x + 5, y, x, y + 5, x - 5, y], jadeLight)
        pt(x, y - 3, ivory)
        glow(x, y, 14, '#6fffbf', 0.53)
      } else r(x - 1, y - 2, 3, 4, steel)
    }
    platform(b, 0, Y, W, !wooden)
    for (let j = 0; j < 128; j++) {
      const x = round(rand() * W),
        y = H - 4 + round(rand() * 6)
      oval(x, y, rand() * 7, rand() * 4, ink)
      if (j % 4 === 1) pt(x, y - 4, slate)
    }
  }
  function build(s, { cleared = tripCleared(s), look = tripLook(), npc = tripNPC(s) } = {}) {
    const { draw: scenery, type, seed } = cavernArt.build(s, cleared.includes(2))
    const area = board()
    const rand = random(seed + 1351)
    const wooden = type === 'grove' || type === 'span'
    landing(area, wooden, rand, cleared)
    const place = (n) => u(n) + 11
    const visitor = (n) => u(n) - (n === 7 ? 18 : 14)
    const { oval, r, alpha, pt } = area
    alpha(0.14, () => area.fade(0, 95, W, 52, '#102437', night, 4))
    for (let j = 1; j <= 7; j++) oval(place(j), Y, 20, 2, ink)
    observation(area, place(1), Y)
    panel(area, place(2), Y, cleared.includes(2), s)
    lightTable(area, place(3), Y, cleared.includes(3))
    chalkboard(area, place(4), Y, s.sub, seed)
    author(area, place(6), Y)
    vault(area, place(7), Y, cleared.includes(7))
    if (type === 'quarry') {
      crate(area, 0, Y, 12, 'wood')
      crate(area, 164, Y, 13, 'teal')
      crate(area, 157, Y, 9, 'red')
    }
    const foliage = { trees: ['#14293b', '#234656', '#307064', '#a7b773'] }
    if (type === 'span' || type === 'grove') {
      for (const x of [1, 157, 159, 238, 400, 554]) bush(area, x, Y - 4, 7 + round(rand() * 3), rand, foliage)
    }
    for (let j = 1; j < 7; j++) {
      const x = j * 80
      r(x - 3, Y - 5, 6, 5, ink)
      r(x - 2, Y - 5, 4, 1, steel)
      pt(x - 1, Y - 3, ivory)
    }
    const human = [0, 1, 2, 3].map((i) => dockArt.player(look, i))
    human.push(dockArt.player(look, 0, true))
    const guide = [dockArt.player(npc), dockArt.player(npc, 0, true), dockArt.player(npc, 0, false, 1)]
    const pointer = board(18, 14)
    pointer.sprite(
      1,
      0,
      [
        '................',
        '..NNNNNNNNNNNN..',
        '..NYYYYYYYYYYN..',
        '..NYWWWWWWWWYN..',
        '...NNYYYYYYNN...',
        '.....NYYYYN.....',
        '......NYYN......',
        '.......NN.......',
      ],
      { N: night, Y: gold, W: ivory }
    )
    function draw(b, t, x, n, pose = 0, dir = 1) {
      const pan = round(max(0, min(W - b.w, x + 13 - b.w / 2)))
      const center = (W - b.w) * 0.5
      scenery(b, t, round(center + (pan - center) * 0.29))
      b.layer(area.cv, -pan)
      const guideX = place(5) - pan
      const gx = guideX + 14
      const poseGuide = n === 5 && !pose ? 2 : t % 56 === 1 ? 1 : 0
      b.layer(guide[poseGuide], gx, Y - 40, -1)
      if (cleared.includes(7)) {
        for (let j = 0; j < 6; j++) {
          const tick = (j * 11 + t) % 53
          b.pt(place(7) - pan + round(cos(j * 12 + tick * 0.1) * 9), Y - tick, j % 2 ? mint : ivory)
        }
      }
      const cx = round(x - pan)
      b.oval(cx, Y, 12, 2, ink)
      b.layer(human[pose || (t % 77 === 2 ? 4 : 0)], cx - 14 * dir, Y - 40, dir)
      const target = u(n) - pan,
        lampY = Y + 19
      if (!cleared.includes(n)) b.r(target - 2, lampY - 2, 5, 5, gold)
      b.glow(target, lampY, 15, cleared.includes(n) ? '#a4facd' : '#ffbe5d', 0.28)
      b.r(target - 25, Y + 6, 50, 1, cleared.includes(n) ? surf : gold)
      b.layer(pointer.cv, cx - 8, Y - 53 + round(sin(0.23 * t)))
      return pan
    }
    return { draw, visitor }
  }
  return { build }
})()
;
// dungeon.js
'use strict'
// Student-facing previews contain a question to investigate. They never
// depend on a correct answer and don't affect scores or consume a hint.
const roomNames = ['', '观察现场', '动手试验', '发现规律', '推导原理', '跟着做题', '独立训练', '真题挑战']
const roomObjects = ['', '望远镜', '操作台', '信号灯', '黑板', '同伴', '书桌', '档案门']
const roomVoices = {
  'P04-3': [
    '盯住箱底的白尖和带面上的黄标。两者碰到一起的那一刻，它们相对地面各往哪儿走？',
    '交接时不能让零件箱打滑。你来定带速，试试能不能让箱子恰好在出口和带面一样快。',
    '我留下了三次试送记录。把带速调高，出口处的箱速也会一直跟着提高吗？',
    '先把皮带停在脑海里。木箱受到哪些力？再让皮带运动，看看哪一个力决定木箱速度的变化。',
    '有人把皮带装反了。这次我们先找木箱会在哪里停下，再判断它能不能回到入口。',
    '这次由你来分段。写清每段的起点、终点和受力，再决定用哪个公式。',
    '考卷上未必会直接问“什么时候共速”。读题时先圈出决定运动分段的事件。',
  ],
  'P05-2': [
    '飞行器要松钩了。你盯住补给箱，我盯住同一高度静止释放的蓝球，再比一比谁先落下。',
    '接收车会在松钩后启动。把它的出发时刻也记在同一条时间轴上，再来调飞行速度。',
    '这几张照片的拍摄间隔相同。分别比较水平方向和竖直方向的间距，能看出什么不同？',
    '假如只能量出落差和初速度，怎样一步步得到着地点？先分清两个方向各自的受力。',
    '开头几张照片丢了。用剩下的三帧，你能倒推出最初的抛出点吗？',
    '画一条水平线作基准。留意题目给的是坐标、相邻位移，还是一段时间内的总位移。',
    '原题换了飞行物和接收面。先辨认哪些运动仍满足平抛条件，再把方法移过去。',
  ],
  'C06-2': [
    '把锌片放进硫酸铜溶液，锌片上却出现了红色固体。你能追到这些铜原子的来处吗？',
    '把一次直接反应拆到两边去。让电子经过岸灯的信号器，还得让溶液里的电荷有路可走。',
    '我把两支电极接上了电流表。你只改变两杯溶液之间的连接，看看指针能不能一直偏转。',
    '一边金属变轻，一边变重。我们把两边的反应式并排写出，找一把共同的尺子。',
    '备用电源换成了锌和银，电极位置也换了。试试看，哪条判断依据仍然管用？',
    '别急着看金属的名字。先在草稿上标出发生氧化、还原的地方，再画电子和离子的路径。',
    '陌生电池的反应会写在题干里。把总反应拆到两极，再读图找出载流粒子的去向。',
  ],
  'C10-2': [
    '上一班记录说“颜色不变”。他们看到的是宏观现象，我们还要查清分子之间发生了什么。',
    '把活塞调到合适的位置，等读数稳定，再送出校准气样。刚压缩完时的颜色会骗人。',
    '两个探头记录的物质不同。直接比较屏幕上的数值，足够判断是否达到平衡吗？',
    '表里只留了一项读数。你来列出起始量、变化量和平衡量，看看还能补齐哪些空格。',
    '甲醇塔换了进料，起始时就有产物。先列清各物质的量，再让总压帮我们求反应进度。',
    '先分清“起始量”“转化量”和“剩余量”。写分数前，看看题目把谁当成了分母。',
    '卷面可能只给压强或浓度图。找出稳定的一段，再判断能从哪个读数推回物质的量。',
  ],
}
function roomMark(s, n) {
  if (n === 2) return tripDone(s, 2) ? '已调试' : '待操作'
  const c = tripCount(s, n)
  if (n === 6) return `${done(s)} / ${s.qs.length} 题`
  if (n === 7) {
    const v = tripSaved(s)
    return v?.passedPaper
      ? '已独立通过'
      : v?.paper?.started
        ? `${Number(!!v.paper.drill) + Number(!!v.paper.variant)} / 2 题`
        : '换情境'
  }
  const ok = Array.from({ length: c }, (_, i) => !!tripTask(s, n, i)?.passed).filter(Boolean).length
  return ok === c ? '已完成' : ok ? `${ok} / ${c} 问` : `共 ${c} 问`
}
function roomText(s, n, mission, issues) {
  const v = tripSaved(s)
  const level = mission[tripKeys[n]]
  const proper = typeof level?.title === 'function' ? level.title() : level?.title
  const status = roomMark(s, n),
    title = n === 6 ? '自己把解法写出来' : n === 7 ? '从关键一步到陌生变式' : proper
  const issue = issues.find((e) => e.stage === n)
  const special = roomVoices[s.id]?.[n - 1]
  const reminder = tripMode() === 'explore'
  const standard = level?.lead || s.lead
  const target = n === 7 && (tripPapers(s)[v?.paper?.key] || examMatches(s, { playable: true, limit: 1 })[0])
  const actions =
    n === 7 && target
      ? btn(esc(examLabel(target.item)) + icon('right', 14), itemAct(target.item), 'text muted')
      : ''
  let voice = reminder
    ? special ||
      (n === 1
        ? mission.intro
        : n === 2
          ? mission.brief
          : n === 6
            ? '我先把提示收起来。从识别条件到综合应用，共四道题。需要时可以随时回看讲解。'
            : n === 7
              ? '先在真题材料里找出决定解法的条件，再独立完成一个变式。最后回到原卷验证。'
              : standard)
    : n === 7
      ? target?.goal || '找出原题条件，检验模型。'
      : n === 2
        ? mission.brief
        : standard
  if (reminder) {
    if (issue)
      voice = `上次这一步的第 ${issue.spot + 1} 问还需要独立重做。${special || '合上解法，先抓住一个能用的条件。'}`
    else if (n === 2 && v?.operation)
      voice = v.operation.note || '这套设备已经恢复工作了。想换一组参数再对照一次吗？'
    else if (n === 6 && s.transfer && due(s.transfer) && !stat(s.transfer).attempts)
      voice = '距离初次练习已过一周。我把新情境放在了第 5 题。先不翻笔记，看看能否把学过的方法用到这里。'
    else if (n === 7 && v?.passedPaper) voice = portMemory(s)
    else if (n === 1 && portCalls[s.sub]?.id === s.id && db.traveler.introSub === s.sub && !v?.stage)
      voice = portMemory(s)
  }
  const lead = reminder ? tripSpeak(tripNPC(s), voice) : `<p>${esc(voice)}</p>`
  const enter = issue
    ? `重做第 ${issue.spot + 1} 问`
    : tripDone(s, n)
      ? n === 2
        ? '再次操作'
        : '回看' + tripSteps[n]
      : ['', '观察现场', '动手试验', '找出规律', '开始推导', '跟着做题', '独立训练', '真题挑战'][n]
  const subjectLine = title || roomNames[n]
  const linked = issue ? issue.act : 'go:' + tripRoute(s, n)
  return `<div class="room-prompt">
      <div class="room-label"><span>第 ${n} 步　${roomNames[n]}</span><span>${status}</span></div>
      <h2>${esc(subjectLine)}</h2>
      ${lead}
      </div>
      <div class="room-launch">${action(enter, linked)}
       ${actions || (n < 6 ? btn('直接做题' + icon('right', 16), 'go:' + tripRoute(s, 6), 'text muted') : btn(icon('back', 16) + '回看推导', 'go:' + tripRoute(s, 4), 'text muted'))}</div>`
}
function roomSummary(s, mission, cleared, issues) {
  const issue = issues[0]
  const v = tripSaved(s)
  const week = s.transfer && due(s.transfer) && !stat(s.transfer).attempts
  const note = db.journal[s.id]
  const exam = v?.passedPaper && pastItems[v.passedPaper]
  const pass = cleared.length === 7
  const extra = issue
    ? btn(icon('flag', 17) + `错题委托 · ${issues.length}` + icon('right', 14), issue.act, 'text')
    : week
      ? btn(icon('time', 17) + '隔周迁移题' + icon('right', 14), 'go:' + tripRoute(s, 6, 4), 'text')
      : pass && exam
        ? btn('检验原题' + icon('right', 14), itemAct(exam), 'text')
        : ''
  const name = pass ? '七步已走完' : cleared.includes(2) ? '设备已恢复' : '现场任务'
  const site = islandPanorama.keys.indexOf(s.id)
  const summary = pass
    ? '你已完成本关七步。回到原题，在整道题中找出这些步骤。'
    : cleared.includes(2)
      ? (site >= 0 ? portWorks[site] : '已完成这次操作。') +
        (complete(s) ? '四道独立训练已通过。' : '接着用独立训练检验方法。')
      : mission.brief
  return `<section class="room-summary">
      <div><small>${icon(pass ? 'medal' : 'flag', 16)}${name}</small><p>${esc(summary)}</p></div>
      ${extra || btn(icon('map', 17) + '回到关卡地图', 'go:course/' + s.code, 'text muted')}
      </section>
      <div id="roomMemo">${note ? roomMemo(s) : ''}</div>`
}
function roomMemo(s) {
  const note = db.journal[s.id]
  if (!note) return ''
  return `<div class="room-note">
      <small>${icon('note', 16)}${note.day < today() ? esc(dayStamp(note.day)) + ' 的你留下了一条提醒' : '刚才写下的笔记'}</small>
      ${journalText(s.id)}</div>`
}
function questRoom(s, mission, selected) {
  const cleared = tripCleared(s),
    issues = tripCases(s.sub).filter((e) => e.s === s)
  const visits = tripSaved(s)
  let n = selected || tripNext(s),
    pan = 0
  if (!selected && issues.length && tripMode() === 'explore' && visits?.stage === issues[0].stage)
    n = issues[0].stage
  const controls = tripSteps
    .slice(1)
    .map((name, j) => {
      const good = cleared.includes(j + 1)
      return `<button type="button" role="tab" id="room${j + 1}" data-landing="${j + 1}" aria-controls="roomMessage"
        aria-selected="${n === j + 1}" tabindex="${n === j + 1 ? 0 : -1}"
        aria-label="${j + 1}，${roomObjects[j + 1]}，${roomNames[j + 1]}，${roomMark(s, j + 1)}"
        class="${good ? 'cleared' : ''}"><i>${good ? icon('check', 14) : j + 1}</i><span>${name}</span></button>`
    })
    .join('')
  $('app').innerHTML = `
      <div class="quest-heading room-heading"><h1>${esc(s.name)}<small class="room-name"><span>${esc(mission.title)}</span>${cleared.length} / 7 步</small></h1>
      <div>${islandMotion.control()}${journalButton(s.id)}${btn(icon('book', 16) + '<span>知识讲解</span>', 'go:lesson/' + s.id, 'text', 'aria-label="知识讲解"')}</div></div>
      <section class="port-book room-book">
        <div class="room-scene">
          <canvas id="roomStage" role="img" aria-label="${esc(mission.title)}。从左到右依次为${roomObjects.slice(1).join('、')}。可用下方按钮选择。" width="560" height="188"></canvas>
        </div>
        <div class="room-tabs" role="tablist" aria-label="选择一步，回车进入">${controls}</div>
        <div class="room-body" id="roomMessage" role="tabpanel" aria-live="polite" aria-labelledby="room${n}">${roomText(s, n, mission, issues)}</div>
      </section>
      <div class="room-keys">${icon('hand', 15)}<span>点选地点或左右滑动换站</span><span>方向键或 A / D 移动，回车进入。也可以直接点选地点。</span>
       <span>所有步骤都能直接进入</span></div>
      ${roomSummary(s, mission, cleared, issues)}`
  const cv = $('roomStage'),
    panel = $('roomMessage')
  const tabs = [...document.querySelectorAll('[data-landing]')]
  const scene = stationWalk.build(s, { cleared })
  let target = scene.visitor(n),
    x = target,
    ctx,
    last = -1,
    move = 0,
    dir = 1
  function draw(t) {
    const still = !islandMotion.enabled()
    if (still) {
      x = target
      dir = 1
    }
    const dx = target - x
    if (dx && t !== last) {
      dir = dx < 0 ? -1 : 1
      x += dir * min(abs(dx), max(13, ceil(abs(dx) * 0.235)))
      move++
      if (target === x) dir = 1
    }
    last = t
    pan = scene.draw(ctx, t, x, n, target === x ? 0 : move % 4, dir)
  }
  function resize() {
    const w = cv.getBoundingClientRect().width
    const width = w < 460 ? 276 : w < 640 ? 336 : w < 780 ? 430 : 560
    if (ctx && cv.width === width) return
    cv.width = width
    ctx = dockArt.paint(cv)
    islandMotion.drop(cv)
    islandMotion.register(cv, draw)
  }
  function enter() {
    const start = panel.querySelector('.room-launch button')
    if (start) start.click()
  }
  function select(k, focus = false) {
    const j = Math.max(1, Math.min(7, k))
    if (j !== n) {
      n = j
      target = scene.visitor(n)
      move = 0
      for (const [i, tab] of tabs.entries()) {
        tab.setAttribute('aria-selected', String(i === n - 1))
        tab.tabIndex = i === n - 1 ? 0 : -1
      }
      if (!islandMotion.enabled()) draw(last)
      panel.setAttribute('aria-labelledby', 'room' + n)
      panel.innerHTML = roomText(s, n, mission, issues)
      history.replaceState(null, '', '#/' + tripRoute(s) + '/room/' + n)
      harborSound.play('tap')
    }
    if (focus) tabs[n - 1].focus({ preventScroll: true })
  }
  function key(event) {
    if (event.altKey || event.metaKey || event.ctrlKey || $('modal').open || event.defaultPrevented) return
    if (
      event.target.closest?.('input,select,textarea,button:not([data-landing]),a,summary,[contenteditable]')
    )
      return
    const k = event.key
    if (['ArrowRight', 'd', 'D'].includes(k)) select(n + 1, true)
    else if (['ArrowLeft', 'a', 'A'].includes(k)) select(n - 1, true)
    else if (k === 'Home') select(1, true)
    else if (k === 'End') select(7, true)
    else if (k === 'Enter' || k === ' ') {
      if (!event.repeat) enter()
    } else return
    event.preventDefault()
  }
  for (const [i, tab] of tabs.entries())
    tab.onclick = () => {
      if (n === i + 1) enter()
      else select(i + 1, true)
    }
  let tap
  cv.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return
    tap = { x: e.clientX, y: e.clientY, id: e.pointerId }
    cv.setPointerCapture?.(e.pointerId)
  }
  cv.onpointercancel = () => {
    tap = null
  }
  cv.onpointerup = (e) => {
    if (!tap || tap.id !== e.pointerId) return
    const dx = e.clientX - tap.x,
      dy = e.clientY - tap.y
    tap = null
    if (Math.abs(dy) > Math.max(26, Math.abs(dx))) return
    if (Math.abs(dx) > 28) {
      select(n + (dx < 0 ? 1 : -1))
      return
    }
    const bounds = cv.getBoundingClientRect()
    const x = pan + (cv.width * (e.clientX - bounds.left)) / bounds.width
    const k = Math.floor(x / 80) + 1
    if (k === n) enter()
    else select(k)
  }
  resize()
  const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null
  observer?.observe(cv)
  if (!observer) window.addEventListener('resize', resize)
  document.addEventListener('keydown', key)
  closeHarbor = () => {
    islandMotion.drop(cv)
    document.removeEventListener('keydown', key)
    window.removeEventListener('resize', resize)
    observer?.disconnect()
  }
}
;
// honor-art.js
'use strict'
// Twelve locally drawn emblems, each earned from a different kind of evidence.
const honorCrest = (() => {
  const { sheet, paint, colors } = dockArt
  const { night, surf, foam, silver, beam, orange, red } = colors
  const slate = '#254054',
    gold = '#ffce74',
    steel = '#548b95'
  const ink = '#15283b',
    sand = '#efbd6b',
    bronze = '#b66941',
    clay = '#7e433d',
    paper = '#fff8d6',
    copper = '#b35537',
    blue = '#316880',
    leaf = '#78d686',
    wine = '#703a43',
    sea = '#247f7c',
    lime = '#94dfbe',
    glass = '#8fd7e6',
    moon = '#e4eddb',
    teal = '#337769'
  const cache = new Map()
  function glyph(b, k) {
    const { r, line, pt, oval, poly } = b
    function cross(x, y, c, d = 2) {
      r(x - d, y, d * 2 + 1, 1, c)
      r(x, y - d, 1, d * 2 + 1, c)
    }
    function flag(x, y, c) {
      r(x, y, 2, 15, sand)
      pt(x, y - 1, paper)
      poly([x + 2, y, x + 13, y + 3, x + 2, y + 7], c)
      r(x + 2, y + 1, 3, 1, paper)
    }
    if (k === 0) {
      oval(16, 15, 9, 9, sand)
      oval(16, 15, 8, 8, ink)
      oval(16, 15, 7, 7, teal)
      for (const d of [-1, 1]) {
        r(16, 15 + 6 * d, 1, 2, moon)
        r(16 + 6 * d, 15, 2, 1, moon)
      }
      poly([10, 21, 13, 12, 22, 9, 18, 18], ink)
      poly([10, 21, 14, 13, 18, 17], paper)
      poly([14, 13, 22, 9, 18, 17], orange)
      r(15, 14, 3, 3, ink)
      pt(16, 15, sand)
    }
    if (k === 1) {
      line(10, 20, 20, 10, ink, 4)
      line(10, 20, 20, 10, glass, 3)
      line(11, 21, 21, 11, paper)
      oval(20, 11, 5, 5, glass)
      oval(22, 9, 3, 3, ink)
      line(21, 9, 23, 6, ink, 2)
      oval(11, 21, 3, 3, blue)
      oval(11, 20, 3, 3, glass)
      r(10, 19, 2, 2, ink)
      cross(10, 10, beam)
      pt(22, 20, moon)
    }
    if (k === 2) {
      flag(15, 6, orange)
      poly([5, 23, 13, 14, 20, 14, 27, 23], glass)
      poly([12, 16, 14, 14, 18, 14, 21, 17, 17, 18, 15, 17], paper)
      poly([6, 23, 13, 18, 15, 20, 18, 17, 26, 23], teal)
      r(6, 23, 21, 2, leaf)
      pt(21, 9, sand)
    }
    if (k === 3) {
      poly([6, 19, 8, 16, 21, 8, 25, 12, 11, 21, 6, 22], paper)
      poly([11, 17, 19, 10, 23, 14, 12, 21], sand)
      line(12, 18, 19, 12, bronze)
      line(20, 10, 23, 13, red, 3)
      r(6, 20, 2, 2, orange)
      line(16, 21, 19, 23, leaf, 2)
      line(19, 23, 24, 17, leaf, 2)
      cross(9, 11, beam)
    }
    if (k === 4) {
      r(15, 7, 2, 16, sand)
      r(11, 22, 10, 2, sand)
      r(6, 10, 20, 2, paper)
      for (const x of [9, 22]) {
        line(x, 11, x - 4, 17, silver)
        line(x, 11, x + 4, 17, silver)
        r(x - 4, 17, 9, 1, paper)
        r(x - 3, 18, 7, 2, x === 9 ? orange : glass)
      }
      oval(16, 10, 2, 2, bronze)
      pt(15, 9, beam)
    }
    if (k === 5) {
      poly([13, 7, 19, 7, 19, 13, 25, 23, 23, 25, 8, 25, 7, 23, 13, 13], paper)
      poly([14, 9, 18, 9, 18, 13, 23, 22, 22, 23, 10, 23, 9, 22, 14, 13], blue)
      poly([10, 22, 13, 17, 20, 17, 23, 22, 22, 23, 11, 23], lime)
      r(12, 7, 8, 2, glass)
      cross(23, 9, beam)
      pt(10, 12, foam)
      pt(14, 19, paper)
      r(16, 14, 2, 2, paper)
    }
    if (k === 6) {
      for (const d of [-3, 0, 3]) {
        const x = 16 + d * 2
        r(x - 3, 13, 7, 9, ink)
        r(x - 2, 14, 5, 7, d === 0 ? orange : surf)
        r(x - 2, 14, 4, 1, foam)
        r(x - 2, 20, 5, 1, steel)
      }
      line(6, 15, 11, 9, paper, 2)
      line(12, 9, 20, 9, paper, 2)
      line(17, 6, 21, 9, paper, 2)
      line(17, 13, 21, 10, paper, 2)
      r(7, 23, 18, 1, gold)
    }
    if (k === 7) {
      r(9, 7, 14, 17, bronze)
      r(9, 7, 12, 16, paper)
      r(8, 6, 14, 3, sand)
      r(8, 6, 12, 1, paper)
      for (let i = 0; i < 3; i++) r(11, 11 + i * 3, i === 2 ? 3 : 7, 1, slate)
      oval(21, 20, 5, 5, sea)
      line(18, 19, 20, 21, paper, 2)
      line(20, 21, 24, 17, paper, 2)
    }
    if (k === 8) {
      r(10, 9, 12, 15, paper)
      for (let j = 0; j < 12; j++) {
        const x = j < 6 ? j : 11 - j
        r(11 + x, 10 + j, 10 - 2 * x, 1, sea)
      }
      r(8, 7, 16, 3, bronze)
      r(8, 7, 15, 2, sand)
      r(8, 22, 16, 3, bronze)
      r(8, 22, 16, 1, beam)
      poly([11, 21, 16, 17, 21, 21], gold)
      poly([13, 12, 19, 12, 16, 15], sand)
      r(16, 15, 1, 5, beam)
      cross(23, 13, moon, 1)
    }
    if (k === 9) {
      for (const [x, y] of [
        [9, 19],
        [22, 19],
        [16, 8],
      ])
        line(16, 15, x, y, moon, 2)
      for (const [x, y, c] of [
        [9, 20, surf],
        [22, 20, orange],
        [16, 8, gold],
        [16, 15, paper],
      ]) {
        oval(x, y, 4, 4, ink)
        oval(x, y, 3, 3, c)
        pt(x - 1, y - 1, paper)
      }
      cross(7, 12, foam, 1)
      cross(23, 11, foam, 1)
    }
    if (k === 10) {
      r(13, 8, 7, 4, gold)
      r(14, 8, 2, 4, paper)
      poly([10, 9, 16, 4, 23, 9], orange)
      r(11, 12, 11, 2, blue)
      r(13, 13, 7, 9, paper)
      r(12, 21, 9, 3, paper)
      r(13, 15, 7, 3, red)
      r(10, 23, 13, 1, blue)
      for (let i = 0; i < 3; i++) {
        r(6 + i * 2, 23 + i, 8, 1, surf)
        r(18 + i, 23 + i, 6, 1, glass)
      }
      r(8, 10, 4, 1, beam)
      r(21, 10, 5, 1, beam)
    }
    if (k === 11) {
      oval(16, 15, 9, 9, surf)
      oval(16, 15, 7, 7, blue)
      poly([10, 11, 15, 9, 18, 10, 15, 13, 14, 17, 9, 14], leaf)
      poly([18, 15, 22, 13, 21, 18, 17, 21], lime)
      line(7, 20, 24, 9, bronze, 2)
      line(7, 20, 24, 9, paper)
      cross(9, 20, beam, 2)
      cross(22, 10, beam, 3)
    }
  }
  function make(k, earned) {
    const cv = sheet(32, 36),
      b = paint(cv)
    const { r, pt, oval, line, poly } = b
    const accent = [teal, blue, wine, copper][k % 4]
    const shape = (x, y, c) => {
      r(x + 6, y, 20, 30, c)
      r(x + 3, y + 2, 26, 26, c)
      r(x + 1, y + 5, 30, 20, c)
    }
    // A stepped brass rim and two stitched fabric tails.
    poly([7, 22, 25, 22, 28, 35, 20, 32, 16, 36, 12, 32, 4, 35], ink)
    poly([8, 25, 24, 25, 26, 33, 20, 30, 16, 34, 12, 30, 6, 33], accent)
    r(9, 29, 2, 2, gold)
    r(22, 29, 2, 2, gold)
    shape(0, 1, ink)
    shape(0, 0, ink)
    for (const [d, c] of [
      [0, bronze],
      [1, sand],
      [2, ink],
    ]) {
      r(7 + d, 1 + d, 18 - d * 2, 28 - d * 2, c)
      r(4 + d, 3 + d, 24 - d * 2, 24 - d * 2, c)
      r(2 + d, 6 + d, 28 - d * 2, 18 - d * 2, c)
    }
    r(10, 1, 11, 1, paper)
    r(4, 3, 6, 1, paper)
    oval(16, 15, 12, 12, accent)
    oval(16, 15, 11, 11, ink)
    oval(16, 16, 10, 10, slate)
    for (const [x, y] of [
      [5, 5],
      [26, 5],
      [5, 24],
      [26, 24],
    ]) {
      pt(x, y, clay)
      pt(x, y - 1, moon)
    }
    glyph(b, k)
    if (!earned) {
      const map = b.c.getImageData(0, 0, 32, 36)
      const p = map.data
      for (let i = 0; i < p.length; i += 4) {
        const gray = p[i] * 0.22 + p[i + 1] * 0.66 + p[i + 2] * 0.12
        p[i] = gray * 0.59 + 68
        p[i + 1] = gray * 0.59 + 83
        p[i + 2] = gray * 0.57 + 82
      }
      b.c.putImageData(map, 0, 0)
    }
    return cv.toDataURL()
  }
  return (k, earned = true, size = 62) => {
    const code = k + (earned ? 0 : 20)
    if (!cache.has(code)) cache.set(code, make(k, earned))
    return `<img class="honor-crest" alt="" width="${size}" height="${Math.round(size * 1.125)}" src="${cache.get(code)}">`
  }
})()
;
// honors.js
'use strict'
// Distinguish the latest performance (used for review) from proof that
// was obtained in a past session. Reopening a question never grants credit.
const honorRanks = [
  [0, '见习员'],
  [1, '勘察员'],
  [4, '测绘员'],
  [12, '领航员'],
  [28, '航线设计师'],
  [60, '远航队长'],
  [110, '首席领航员'],
  [161, '全岛领航员'],
]
function honorStats() {
  const known = skills.filter((s) => !s.custom)
  const passed = known.filter((s) => s.qs.every((q) => stat(q).best))
  const independent = (sub) => passed.filter((s) => s.sub === sub).length
  const route = honorRanks.filter(([n]) => n <= passed.length).length - 1
  const first = known.filter((s) => stat(s.qs[0]).best)
  const ids = Object.keys(islandMissions)
  const work = ids.filter((id) => db.voyages[id]?.operation?.solo)
  const fixed = known
    .flatMap((s) => [...s.qs, s.transfer].filter(Boolean))
    .filter((q) => stat(q).corrected || (stat(q).miss > 0 && stat(q).independent))
  const pairs = Object.keys(db.pairs).filter((id) => db.pairs[id].best === 3 && comparisons[id])
  const labs = experimentsList
    .map((_, i) => i)
    .filter((i) => {
      const test = db.benches[i]?.test
      return db.practicalDone[i] && test && (test.passed || test.choice === benchChecks[i].key)
    })
  const matched = ids.filter((id) => !!db.voyages[id]?.passedPaper)
  const papers = Object.keys(db.originals).filter(
    (k) => pastItems[k] && !pastChoices.has(k) && db.originals[k].attempts > db.originals[k].miss
  )
  const week = known.filter(
    (s) =>
      s.transfer &&
      (stat(s.transfer).spaced || (stat(s.transfer).independent && stat(s.transfer).day >= firstSeen(s) + 7))
  )
  const combined = Object.keys(db.cases).filter((k) => !!caseFiles[k] && db.cases[k].solo === 12)
  const places = islandPanorama.keys.filter((id) => !!db.voyages[id]?.operation)
  const both = Math.min(independent('P'), independent('C'))
  const samples = [
    [4, first, '读懂条件', '在 4 个不同考点，独立答对第 1 题。'],
    [1, work, '独立调试', '不用操作提示，完成 1 处装置的调试。'],
    [1, passed, '独立过关', '同一关的 4 道分阶题都曾独立答对。'],
    [1, fixed, '订正有方', '将一道答错或跳过的训练题独立做对。'],
    [1, pairs, '辨别模型', '在同一轮真题对读里，答对两道判断和最后的变式。'],
    [1, labs, '实验求证', '完成一项实验模拟，并答对该实验的考场追问。'],
    [1, matched, '迁移应用', '独立完成同一真题的关键一步和变式。两问均为教学改编。'],
    [3, papers, '原卷实战', '在真题实战中，完整答对 3 道不同的原卷选择题。'],
    [1, week, '隔周再会', '初练满 7 天后，独立答对同一考点的新情境题。'],
    [1, combined, '跨章贯通', '在一组跨章综合题中，不用提示拿到全部 12 分。'],
    [4, places, '归航港复明', '完成货站、断桥、灯塔和反应塔的 4 项操作。'],
    [2, both, '理化并进', '物理、化学各有 2 个考点的 4 道分阶题都曾独立答对。'],
  ]
  const medals = samples.map(([total, values, title, desc], index) => {
    const count = typeof values === 'number' ? values : values.length
    return { index, total, values, title, desc, count, earned: count >= total }
  })
  const badge = typeof db.traveler.badge === 'number' ? medals[db.traveler.badge] : null
  return {
    medals,
    route,
    rank: honorRanks[route][1],
    passed: passed.length,
    first,
    places,
    independent,
    earned: medals.filter((row) => row.earned).length,
    pin: badge?.earned ? badge.index : undefined,
  }
}
function honorAction(row, plan) {
  const sub = ss(),
    site = plan.map((a) => a.s).find((s) => islandMissions[s.id] && !tripSaved(s)?.operation?.solo)
  const aim = plan.find(({ finished }) => !finished)?.s || plan[0].s
  const learn = (s) => (islandMissions[s.id] ? 'go:' + tripRoute(s, 6) : 'learn:' + s.id)
  const n = row.index
  if (n === 0) {
    const fresh = plan.find(({ s }) => !stat(s.qs[0]).best)?.s
    return fresh ? ['练第一题', 'retry:' + fresh.qs[0].key] : ['选择关卡', 'go:course']
  }
  if (n === 1) return site ? ['去操作', 'go:' + tripRoute(site, 2)] : ['查看现场', 'go:world/' + sub]
  if (n === 2) return ['练习本关', learn(aim)]
  if (n === 3) return ['看错题本', 'go:errors/open/' + sub]
  if (n === 4) return ['真题对读', 'go:pairs/' + sub]
  if (n === 5) return ['进入实验室', 'go:lab/experiments/' + sub]
  if (n === 6) {
    const chosen = plan
      .map((a) => a.s)
      .find((s) => islandMissions[s.id] && Object.keys(tripPapers(s)).length && !tripSaved(s)?.passedPaper)
    return chosen ? ['做变式', 'go:' + tripRoute(chosen, 7)] : ['查看现场', 'go:world/' + sub]
  }
  if (n === 7) return ['原卷选练', sheetAct('')]
  if (n === 8) return ['复习日程', 'go:review']
  if (n === 9) return ['跨章综合', 'go:cases/' + sub]
  if (n === 10) return ['回到港口', 'go:world/' + sub]
  return ['选择关卡', 'go:course']
}
function honorExample(row) {
  const { values, index } = row
  if (!row.count || index === 11) return ''
  const link = (name, act) => btn(`<span>${esc(name)}</span>${icon('right', 14)}`, act, 'text')
  const id = values[0]
  if (index === 0 || index === 2 || index === 8) return link(id.name, 'go:lesson/' + id.id)
  if (index === 1 || index === 10) return link(islandMissions[id].title, 'go:' + tripRoute(bySkill[id]))
  if (index === 3) return link(id.s.name, 'go:lesson/' + id.s.id)
  if (index === 4) return link(comparisons[id].title, 'go:pairs/' + id[0] + '/' + id)
  if (index === 5) return link(experimentsList[id][1], 'go:lab/experiment/' + id)
  if (index === 6) {
    const item = pastItems[db.voyages[id].passedPaper]
    return item ? link(examLabel(item), itemAct(item)) : ''
  }
  if (index === 7) return link(examLabel(pastItems[id]), itemAct(pastItems[id]))
  if (index === 9) return link(caseFiles[id].title, casePath(caseFiles[id]))
  return ''
}
function honorBar(stats) {
  const next = honorRanks[stats.route + 1]
  return `<section class="honor-header">
      <div class="honor-picture"><canvas id="honorDeck" width="300" height="148" role="img" aria-label="你的角色和领航员在海港的栈桥上"></canvas>
      ${islandMotion.control()}</div>
      <div class="honor-stats">
        <div class="honor-id"><span data-tex-skip>${esc(tripName())}</span>
        ${stats.pin !== undefined ? honorCrest(stats.pin, true, 28) : ''}
        ${btn(icon('pen', 16), 'go:tailor', 'text', 'aria-label="更改角色"')}</div>
        <h2>${stats.rank}</h2>
        <p>独立通过 ${stats.passed} 关　·　物理 ${stats.independent('P')}　化学 ${stats.independent('C')}</p>
        <progress value="${stats.passed}" max="${next?.[0] || 161}" aria-label="角色成长"></progress>
        <small>${next ? `再独立通过 ${next[0] - stats.passed} 关，成为${next[1]}` : '两科所有分阶训练都曾独立完成'}</small>
      </div>
    </section>`
}
function paintHonor(stats) {
  const cv = $('honorDeck'),
    b = dockArt.paint(cv)
  const pic = islandPanorama.build(316, 223, {
    arrival: true,
    look: tripLook(),
    call: true,
    flags: portFlags(),
  })
  const film = dockArt.paint(dockArt.sheet(316, 223))
  islandMotion.register(cv, (t) => {
    pic.scene(film, t)
    b.layer(film.cv, -8, -70)
  })
  closeHarbor = () => islandMotion.drop(cv)
}
function honorTile(row, stats, plan) {
  const { index, earned, title, desc, total, count } = row
  const pinned = stats.pin === index
  const cta = earned ? null : honorAction(row, plan)
  const evidence = earned ? honorExample(row) : ''
  const state = earned
    ? index === 11
      ? `物理 ${stats.independent('P')} · 化学 ${stats.independent('C')}`
      : [
          '已达到',
          '已调试',
          '独立通过',
          '已订正',
          '已完成',
          '已完成',
          '已通过',
          '答对',
          '已通过',
          '满分',
          '已修复',
        ][index] +
        ' ' +
        count +
        ' ' +
        ['关', '处', '关', '题', '组', '项', '关', '题', '关', '组', '处'][index]
    : `${count} / ${total}`
  return `<article class="honor-item${earned ? ' unlocked' : ''}${pinned ? ' pinned' : ''}">
      <div class="honor-mark">${honorCrest(index, earned, 52)}
       <div><h3>${esc(title)}${honorLevelText(row) ? ' · ' + honorLevelText(row) : ''}</h3><small>${earned ? icon('check', 14) : ''}${state}</small></div>
      </div>
      <p>${esc(desc)}${honorLevelText(row) && honorLevel(row) < 3 ? ' 再完成 ' + ((honorLevel(row) === 1 ? 5 : 12) - count) + ' 个不同' + (index === 3 ? '题目' : '考点') + '即可升级。' : ''}</p>
      <div class="honor-actions">
       ${
         earned
           ? btn(
               icon('pin', 15) + (pinned ? '已佩戴' : '佩戴'),
               'setCrest:' + index,
               'text',
               `aria-label="${pinned ? '摘下' : '佩戴'}${esc(title)}徽章" aria-pressed="${pinned}"`
             )
           : btn(cta[0] + icon('right', 14), cta[1], 'text muted')
       }
       ${evidence ? `<div class="honor-example">${evidence}</div>` : ''}
      </div>
    </article>`
}
handlers.setCrest = (id) => {
  const stats = honorStats()
  if (!stats.medals[+id]?.earned) return
  if (stats.pin === +id) delete db.traveler.badge
  else db.traveler.badge = +id
  save()
  harborSound.play('good')
  render(false)
  document.querySelector('[data-act="setCrest:' + id + '"]')?.focus({ preventScroll: true })
}
pages.honors = () => {
  const stats = honorStats(),
    plan = lessonPlan()
  $('app').innerHTML = `<div class="lessontrail">
      ${btn(icon('back', 17) + '学习台', 'go:home', 'text muted')}
      ${btn(icon('map', 17) + '海岛探索', 'go:world/' + ss(), 'text')}</div>
      ${honorBar(stats)}
      <div class="honor-title"><h1>能力成就</h1><b>${stats.earned} / ${stats.medals.length}</b>
        <details><summary>${icon('bulb', 16)}如何计算${icon('down', 14)}</summary>
         <p>每关的 4 道分阶题都至少独立答对一次，就计入角色成长。看过提示的那次不算。纸笔题按得分点自评。两科共用一份档案。</p>
         <p>成就保留已经取得的成绩。之后做错，复习日程仍会按最近的表现安排订正。重复刷同一题不会增加题数。</p></details>
      </div>
      <div class="honor-list">${stats.medals.map((r) => honorTile(r, stats, plan)).join('')}</div>`
  paintHonor(stats)
}
// Levels count different tasks. Replaying the same fast question never
// increases one, and a later miss never erases an earlier achievement.
function honorLevel(row) {
  if (!row.earned) return 0
  return [2, 3, 8].includes(row.index) ? 1 + Number(row.count >= 5) + Number(row.count >= 12) : 1
}
function honorLevelText(row) {
  return [2, 3, 8].includes(row.index) && row.earned ? ['', '初阶', '进阶', '精通'][honorLevel(row)] : ''
}
function achievementBefore() {
  const stats = honorStats()
  return { levels: stats.medals.map(honorLevel), rank: stats.rank, light: portLevel(bySkill['C06-2']) }
}
function studyAchievement(previous, topic) {
  if (!previous) return ''
  const stats = honorStats()
  const titles = []
  const level = portLevel(bySkill['C06-2'])
  if (level > previous.light)
    titles.push(
      ['', '电路接通，港口亮起引航灯', '四阶独立通过，灯塔恢复巡航', '完成迁移，灯塔照亮远航线'][level]
    )
  const gained = stats.medals.filter((row) => honorLevel(row) > previous.levels[row.index])
  for (const row of gained) {
    const level = honorLevelText(row)
    titles.push(row.title + (level ? ' · ' + level : ''))
  }
  if (stats.rank !== previous.rank) titles.push('晋升为' + stats.rank)
  if (!titles.length) return ''
  const art = gained.length ? honorCrest(gained[0].index, true, 29) : pixelArt('beacon', 30)
  const info = gained[0]?.desc || (level > previous.light ? '回到学习台查看修复后的海岸。' : topic.name)
  return `<div class="earned-now" role="status">${art}<div><b>${esc(titles.join('　'))}</b><small>${esc(info)}</small></div></div>`
}
;
// quest.js
'use strict'
// Each stage is a deep link. A learner can go straight to practice or a
// past paper and return to a single point of difficulty without losing work.
function voyageNav(s, n) {
  return `<div class="quest-heading"><h1>${esc(s.name)}</h1><div>
      ${btn(icon('map', 16) + '<span>现场地图</span>', 'go:' + tripRoute(s), 'text', 'aria-label="现场地图" title="现场地图"')}
      ${btn(icon('book', 16) + '<span>知识讲解</span>', 'go:lesson/' + s.id + '/quest/' + args.slice(1).join('/'), 'text', 'aria-label="知识讲解" title="知识讲解"')}
      ${journalButton(s.id)}
    </div></div>
    <div class="quest-stops" role="group" aria-label="学习步骤，可直接进入任一步">
    ${tripSteps
      .slice(1)
      .map((name, i) => {
        const step = i + 1,
          done = tripDone(s, step)
        return btn(
          `<span>${done ? icon('check', 14) : step}</span>${name}`,
          'go:' + tripRoute(s, step),
          done ? 'stamped' : '',
          `aria-label="第 ${step} 步，${name}${done ? '，已完成' : ''}" ${n === step ? 'aria-current="step"' : ''}`
        )
      })
      .join('')}</div>`
}
function tripWhere(s, n, i) {
  return `go:${tripRoute(s, n, i)}`
}
function tripStop(s, n, block) {
  const person = tripNPC(s)
  const heading = esc(typeof block.title === 'function' ? block.title() : block.title)
  const lead = esc(block.lead)
  return `<header class="quest-intro">
      ${tripMode() === 'explore' ? `<div class="trip-face" title="${esc(islandCrew[person].join(' · '))}">${dockArt.face(person, 52)}</div>` : ''}
      <div><h2>${heading}</h2>${lead ? `<p>${lead}</p>` : ''}</div>
    </header>`
}
function markQuestSteps(s, n) {
  const nav = document.querySelector('.quest-stops')
  if (!nav) return
  for (const [i, b] of [...nav.children].entries()) {
    if (b.classList.contains('stamped') === tripDone(s, i + 1)) continue
    const marked = b.classList.toggle('stamped')
    b.setAttribute('aria-label', `第 ${i + 1} 步，${tripSteps[i + 1]}${marked ? '，已完成' : ''}`)
    b.firstElementChild.innerHTML = marked ? icon('check', 14) : String(i + 1)
  }
}
function stationAction(s, n) {
  if (n === 7) return action('返回现场', 'go:' + tripRoute(s), 'map')
  const name = n === 5 ? '独立训练' : n === 6 ? '真题挑战' : tripSteps[n + 1]
  return action('下一步 · ' + name, tripWhere(s, n + 1))
}
function questOperation(s, mission) {
  const block = mission.operate,
    v = tripState(s),
    mode = tripMode()
  $('questPage').innerHTML = tripStop(s, 2, block) + `<div id="questDevice"></div><div id="questExit"></div>`
  const el = $('questDevice'),
    exit = $('questExit')
  function end(focus = false) {
    const success = v.operation
    exit.innerHTML = `
         <div class="quest-operation-exit ${success ? 'done' : ''}">
         ${
           success
             ? `<div role="status">${icon('check', 20)}<span><b>${focus ? '任务完成' : '已完成操作'}</b>${success.note && !block.mount.spec ? `<small>${esc(success.note)}</small>` : ''}</span></div>${stationAction(s, 2)}`
             : `<div>${icon('flag', 17)}<span>${esc(mission.brief)}</span></div>${btn('先看规律' + icon('right', 15), tripWhere(s, 3), 'text')}`
         }
         </div>`
  }
  end()
  let alive = true,
    finished = false
  const active = () => alive && el.isConnected
  const ctx = {
    reduced: !islandMotion.enabled(),
    active,
    mode,
    done: !!v.operation,
    sound: (name) => {
      if (active()) harborSound.play(name)
    },
    complete(note = '', help = false) {
      if (!active() || finished) return
      finished = true
      const improved = !v.operation || (!help && !v.operation.solo)
      const before = improved ? achievementBefore() : null
      v.operation = {
        day: today(),
        note: typeof note === 'string' ? note.slice(0, 120) : '',
        solo: !help || !!v.operation?.solo,
      }
      if (improved) logStudy('mission', !help, 1, s.sub)
      save()
      end(true)
      exit.insertAdjacentHTML('beforeend', studyAchievement(before, s))
      markQuestSteps(s, 2)
    },
    saved: v.controls ? JSON.parse(JSON.stringify(v.controls)) : null,
    save(obj) {
      if (!active() || !obj || typeof obj !== 'object' || Array.isArray(obj)) return
      const raw = JSON.stringify(obj)
      if (raw.length > 1536 || raw === JSON.stringify(v.controls)) return
      v.controls = JSON.parse(raw)
      save()
    },
  }
  const cleanup = block.mount(el, ctx)
  closeHarbor = () => {
    alive = false
    if (typeof cleanup === 'function') cleanup()
  }
}
function missionQuestion(q) {
  return {
    q,
    prompt: q.text,
    options: q.type === 'pick' ? q.ans : null,
    answer: q.type === 'number' ? q.ans : undefined,
    unit: q.unit,
    decimals: q.decimals,
    why: q.solution,
    hints: learningHints(q),
    caption: stages[q.level] || '迁移',
  }
}
function missionSet(s, n, request) {
  if (n === 6) {
    const transfer = s.transfer && firstSeen(s) + 7 <= today()
    const qs = transfer ? [...s.qs, s.transfer] : s.qs
    return {
      title: '独立训练',
      steps: qs.map(missionQuestion),
      lead: transfer
        ? '前四题检验本关，第五题是相隔至少一周的新情境。'
        : '先独立尝试。用过提示的题，合上解法后再做一次。',
      figure: (i, done) => solvedGraphic(qs[i], done),
    }
  }
  if (n !== 7) return islandMissions[s.id][tripKeys[n]]
  const v = tripState(s)
  let key = v.paper?.key
  // A pinned source or an unfinished attempt is stable, even if the
  // ranking changes. Starting a new round after two independent answers
  // should offer the best remaining paper.
  if (request && Object.hasOwn(tripPapers(s), request)) key = request
  else if (v.paper?.drill && v.paper.variant && request === undefined)
    key =
      examMatches(s, { playable: true }).find((m) => {
        if (m.item.key === v.paper.key) return false
        return ![0, 1].every((j) => tripTask(s, 7, j, m.item.key)?.solo)
      })?.item.key || key
  const bound = key && Object.hasOwn(tripPapers(s), key)
  const match = examMatches(s, { playable: true, items: bound ? [pastItems[key]] : undefined, limit: 1 })[0]
  if (!match) return null
  const { item, drill, variant } = match
  if (v.paper?.key !== item.key)
    v.paper = {
      key: item.key,
      started: !!(tripTask(s, n, 0, item.key)?.tries || tripTask(s, n, 1, item.key)?.tries),
      drill: !!tripTask(s, n, 0, item.key)?.solo,
      variant: !!tripTask(s, n, 1, item.key)?.solo,
    }
  return {
    title: match.goal,
    lead: '先做原题的关键一步，再换一个条件独立判断。两问为教学改编，原题成绩单独记录。',
    match,
    key: item.key,
    steps: [drill, variant],
    figure: (i, done) => figureFrame(examMissionArt(item, i === 1, done, s.id) || '', '放大挑战图示'),
  }
}
function missionOrigin(s, block) {
  if (!block.match) return ''
  const { item, level, reason, needs, outside } = block.match
  const options = examMatches(s, { playable: true }).filter((match) => match.item !== item)
  return `<div class="quest-origin">
      ${btn(icon('sheet', 16) + esc(examLabel(item)) + ' · 看原题' + icon('right', 14), itemAct(item), 'text')}
      <details><summary>选题依据${options.length ? '与换题' : ''}${icon('down', 14)}</summary>
      <p>${esc(reason)}</p>
      ${needs.length ? `<div class="quest-links">${needs.map((a) => btn(icon('book', 15) + esc(a.name), 'go:lesson/' + a.id, 'text')).join('')}</div>` : ''}
      <small>当前两问 · ${['', '基础判断', '模型应用', '综合迁移'][level]}${outside.length ? '　整题另含 ' + esc(outside.map((a) => a.name).join('、')) : ''}</small>
      ${options.map((other) => btn(`<span>${esc(examLabel(other.item))} · ${['', '基础判断', '模型应用', '综合迁移'][other.level]}<small>${esc(other.goal)}</small></span>${icon('arrow', 16)}`, 'go:' + tripRoute(s, 7, 0, other.item.key), 'quest-swap')).join('')}</details>
    </div>`
}
function tripTally(s, n, block, i) {
  const q = block.steps[i].q
  if (q) return won(q) ? 2 : stat(q).attempts ? 1 : 0
  const row = tripTask(s, n, i, block.key)
  if (!row) return 0
  return (n === 7 ? row.solo : row.passed) ? 2 : row.tries ? 1 : 0
}
function tripResume(s, n, block, pref) {
  const list = block.steps
  if (Number.isInteger(pref) && pref >= 0 && pref < list.length) return pref
  const v = tripState(s)
  const underWay = (i) => tripTally(s, n, block, i) !== 2
  const at = v.stage === n ? v.spot : v.spots?.[n]
  if (at < list.length && flowHasDraft(tripTask(s, n, at, block.key))) return at
  const draft = list.findIndex((_, j) => flowHasDraft(tripTask(s, n, j, block.key)))
  if (draft >= 0) return draft
  if (n === 6 && complete(s) && list.length === 5 && due(s.transfer)) return 4
  if (at < list.length && underWay(at)) return at
  if (n === 6 && tripMode() === 'sprint') {
    const q = list.findIndex(({ q }) => missed(q) || stat(q).help || due(q))
    if (q >= 0) return q
    for (let j = list.length - 1; j >= 0; j--) if (underWay(j)) return j
  }
  return Math.max(
    0,
    list.findIndex((_, j) => underWay(j))
  )
}
function tripIndex(s, n, block, i) {
  if (block.steps.length <= 1) return ''
  return `<div class="quest-index" role="group" aria-label="本步小题">${block.steps
    .map((a, j) => {
      const tally = tripTally(s, n, block, j),
        name = n === 6 ? a.caption : n === 7 ? ['关键一步', '变式迁移'][j] : '第 ' + (j + 1) + ' 问'
      return btn(
        `${tally === 2 ? icon('check', 14) : ''}${esc(name)}`,
        'go:' + tripRoute(s, n, j, block.key),
        tally === 2 ? 'clear' : tally === 1 ? 'retry' : '',
        `aria-label="${esc(name)}${['', '，待独立重试', '，已完成'][tally]}" aria-pressed="${j === i}"`
      )
    })
    .join('')}</div>`
}
function missionTip(s, n, i) {
  const entry = db.journal[s.id]
  if (!entry || entry.day >= today()) return ''
  return `<details class="quest-yesterday"><summary>${icon('note', 16)}${dayStamp(entry.day)} 的你留下了一条提醒${icon('down', 15)}</summary>
      <p data-tex-skip>${esc(entry.text)}</p>${journalButton(s.id)}</details>`
}
function missionEmpty(s) {
  const items = examMatches(s, { limit: 3 })
  return (
    tripStop(s, 7, {
      title: '对照真题，找出解题入口',
      lead: '先从题干里圈出能使用本关方法的条件，再到原卷中验证。',
    }) +
    (items.length
      ? items
          .map(({ item, goal, role }) =>
            btn(
              `<span>${esc(examLabel(item))} · ${role}<small>${esc(goal)}</small></span>${icon('arrow')}`,
              itemAct(item),
              'quest-swap'
            )
          )
          .join('')
      : blank('样本暂无对应原题', '可以先用本关综合题检验方法。', '独立训练', tripWhere(s, 6)))
  )
}
pages.quest = (id, step, part, key) => {
  const s = Object.hasOwn(bySkill, id) ? bySkill[id] : null
  if (!s) return jump('course', true)
  const mission = islandMissions[s.id]
  if (!mission) return jump('lesson/' + id, true)
  const n = /^[1-7]$/.test(step) ? +step : 0
  if (!n) return questRoom(s, mission, step === 'room' && /^[1-7]$/.test(part) ? +part : 0)
  // Choosing a free scene beyond school progress must leave the plan alone.
  if (!db.scope[s.sub] && !scopeContains(s.code, s.sub)) db.scope[s.sub] = currentScope(s.sub)
  const v = tripState(s)
  let preferred
  if (key) {
    try {
      preferred = decodeURIComponent(key)
    } catch {
      /* Use the saved source. */
    }
  }
  const block = n !== 2 ? missionSet(s, n, preferred) : null
  const i = block ? tripResume(s, n, block, Number(part) - 1) : 0
  delete v.shelved
  v.spots ??= {}
  v.spots[n] = i
  Object.assign(v, { stage: n, spot: i, visited: Date.now() })
  // Keep an implicit 'continue' route stable when switching modes or
  // reopening the page. A new visit from the map can choose another paper.
  if (block && (!part || String(i + 1) !== part || (block.key && block.key !== preferred))) {
    const path = tripRoute(s, n, i, block.key)
    history.replaceState(history.state, '', '#/' + path)
    args = path.split('/').slice(1)
  }
  save()
  $('app').innerHTML =
    voyageNav(s, n) + `<section class="quest-paper ${tripMode()} step${n}" id="questPage"></section>`
  if (n === 2) return questOperation(s, mission)
  if (!block) {
    $('questPage').innerHTML = missionEmpty(s)
    return
  }
  questSession(s, n, block, i)
}
function tripCases(sub = ss()) {
  const tasks = []
  for (const [id, v] of Object.entries(db.voyages)) {
    const s = bySkill[id],
      site = islandMissions[id]
    if (!site || s.sub !== sub) continue
    for (const [key, row] of Object.entries(v.tasks)) {
      if (!row.weak) continue
      const [part, paper] = key.split('@')
      const [n, i] = part.split('.').map(Number)
      if (n === 6) continue
      const linked = paper ? tripPapers(s)[paper] : null
      const block = site[tripKeys[n]]
      const task = linked ? linked[i ? 'variant' : 'drill'] : block?.steps?.[i]
      if (!task) continue
      tasks.push({
        key: id + '-' + key,
        code: s.code,
        day: row.day,
        kind: '探索委托',
        title: s.name,
        s,
        task,
        note: linked
          ? examLabel(linked.item) + ' · ' + task.caption
          : typeof block.title === 'function'
            ? block.title()
            : block.title,
        text: task.prompt,
        quest: true,
        stage: n,
        spot: i,
        source: paper,
        act: 'tripRecover:' + id + ':' + key,
      })
    }
  }
  return tasks.sort((a, b) => b.day - a.day)
}
handlers.tripRecover = (id, key) => {
  const s = bySkill[id]
  const row = s && tripSaved(s)?.tasks?.[key]
  if (!row) return
  const [part, paper] = key.split('@'),
    [n, i] = part.split('.').map(Number)
  if (row.result && row.result !== 'grading') {
    delete row.result
    delete row.order
    delete row.value
    row.hints = 0
    row.help = false
    row.time = 0
    save()
  }
  jump(tripRoute(s, n, i, paper))
}
function tripReminder(entry) {
  const npc = tripNPC(entry.s)
  const text = tripMode() === 'explore' ? tripSpeak(npc, entry.note) : `<h3>${esc(entry.note)}</h3>`
  return `<div class="quest-commission">${text}
      <p class="folio-stem">${esc(entry.text)}</p>
      <p class="muted">回到现场看题图，独立答对后移出本页。</p>
      <div class="actions">${action('回到这一步', entry.act)}${returnToSource(entry)}</div>
    </div>`
}
;
// quest-session.js
'use strict'
// The answer sheet is local to one task. Navigation, a new tab and a page
// reload must never reshuffle an unfinished choice or erase use of a hint.
function questSession(s, n, block, i) {
  const v = tripState(s),
    node = $('questPage'),
    step = block.steps[i],
    q = step.q
  const key = tripQuestionKey(n, i, block.key)
  const old = v.tasks[key]
  // Ordinary practice and the island record the same question. A new
  // due date or a more recent ordinary attempt closes the previous review
  // without losing work that is still being edited or self-marked.
  if (
    q &&
    old?.result &&
    old.result !== 'grading' &&
    (old.attempt !== stat(q).attempts || (old.day < today() && due(q)))
  )
    delete v.tasks[key]
  const row = (v.tasks[key] ??= {})
  const written = q?.type === 'written',
    options = step.options,
    unit = step.unit || ''
  const numeric = !options && !written
  const hints = step.hints || []
  const mode = tripMode()
  const gradeKey = step.key ?? 0
  const final = () => ['correct', 'shown'].includes(row.result)
  const reviewing = () => final() || row.result === 'grading'
  const editable = () => !row.result
  const answered = () =>
    options
      ? Number.isInteger(row.value) && row.value >= 0 && row.value < options.length
      : written
        ? true
        : !!String(row.value ?? '').trim()
  const canPass = () => (n !== 7 ? tripTally(s, n, block, i) === 2 : row.solo)
  const cmd = (name, label, cls = 'btn', attr = '') =>
    `<button type="button" class="${cls}" data-quest="${name}" ${attr}>${label}</button>`
  function arrange() {
    if (
      options &&
      (!Array.isArray(row.order) ||
        row.order.length !== options.length ||
        new Set(row.order).size !== options.length ||
        row.order.some((a) => !Number.isInteger(a) || a < 0 || a >= options.length))
    )
      row.order = shuffle(options.map((_, j) => j))
  }
  arrange()
  save()
  const shape = () => (written ? '纸笔自评' : options ? '单项选择' : '数值填空')
  let clockId,
    started,
    milestone = ''
  function seconds() {
    return Math.max(
      0,
      Math.min(86400, (Number(row.time) || 0) + (started == null ? 0 : (performance.now() - started) / 1000))
    )
  }
  function timeLabel() {
    const display = $('questClock')
    if (display) display.textContent = elapsed(seconds())
  }
  function pause() {
    if (started != null) {
      row.time = Math.round(seconds() * 10) / 10
      started = null
    }
    clearInterval(clockId)
  }
  function start() {
    if (!editable() || document.hidden || started != null) return
    started = performance.now()
    if (mode === 'sprint') clockId = setInterval(timeLabel, 1000)
  }
  function visibility() {
    if (document.hidden) {
      pause()
      save()
    } else start()
  }
  function drawing() {
    if (q || n === 7) return block.figure(i, reviewing())
    const raw = typeof block.figure === 'function' ? block.figure(i, reviewing()) : block.figure
    return figureFrame(raw || '')
  }
  function input() {
    if (options)
      return `<div class="quest-choices" role="group" aria-label="选择答案">${row.order
        .map((a, j) => {
          const chosen = row.value === a,
            letter = 'ABCDEFGH'[j]
          const ok = reviewing() && a === gradeKey,
            err = row.result && chosen && a !== gradeKey
          const tone = ok ? 'right' : err ? 'wrong' : chosen ? 'selected' : ''
          const pick = cmd(
            'pick' + j,
            `<b>${letter}</b><span>${esc(options[a])}</span>${ok ? icon('check', 18) : err ? icon('x', 17) : ''}`,
            'quest-choice ' + tone,
            `aria-pressed="${chosen}" aria-keyshortcuts="${letter} ${j + 1}"${!editable() ? ' disabled' : ''}`
          )
          if (!editable() || n < 5) return pick
          const excluded = !!row.excluded?.includes(a)
          return `<div class="quest-option${excluded ? ' ruled' : ''}">${pick}${cmd('omit' + j, icon('strike', 17), 'quest-strike', `aria-label="划去或恢复选项 ${letter}" aria-pressed="${excluded}" aria-keyshortcuts="Shift+${letter}" title="排除选项 · Shift+${letter}"`)}</div>`
        })
        .join('')}</div>`
    if (written) {
      if (reviewing())
        return `<div class="quest-rubric">
          ${row.value ? `<div class="quest-script"><small>你的作答</small><p data-tex-skip>${esc(row.value)}</p></div>` : ''}
          <b>${final() ? '得分点核对' : '逐项核对，勾选自己写出的得分点'}</b>
          ${q.ans.points
            .map(
              (text, j) => `<label>
            <input type="checkbox" value="${j}" ${row.points?.includes(j) ? 'checked' : ''} ${final() ? 'disabled' : ''}>
            <span>${esc(text)}</span></label>`
            )
            .join('')}
          </div>`
      return `<label class="quest-written">
          <textarea id="questField" aria-label="写下推理过程" rows="5" maxlength="1600" placeholder="写下你的推理，也可以在纸上完成。">${esc(row.value)}</textarea>
          <small>下一步对照得分点自评，确认后再记录成绩。</small></label>`
    }
    return `<div class="quest-number"><input id="questField" aria-label="填写数值${unit ? '，单位为 ' + esc(unit) : ''}" inputmode="text" type="text" autocomplete="off" spellcheck="false" maxlength="96"
            placeholder="输入数值或分数" value="${esc(row.value)}" ${!editable() ? 'readonly' : ''}>${unit ? `<span>${esc(unit)}</span>` : ''}</div>`
  }
  function readAhead() {
    if (!row.hints || reviewing()) return ''
    return `<div class="quest-hints" id="questHints" tabindex="-1">
       ${hints
         .slice(0, row.hints)
         .map((text, j) => `<p><b>${['提示一', '提示二', '提示三'][j] || '提示'}</b>${esc(text)}</p>`)
         .join('')}</div>`
  }
  function hintButton() {
    if (!(hints.length > (row.hints || 0))) return ''
    const text = row.hints ? '再给一步' : '提示'
    return cmd(
      'hint',
      icon('bulb', 17) + `${text}${hints.length > 1 ? ` ${row.hints || 0}/${hints.length}` : ''}`,
      'text'
    )
  }
  function feedback() {
    if (!row.result || row.result === 'grading') return ''
    const correct = row.result === 'correct'
    const explain =
      row.result === 'wrong'
        ? options
          ? step.feedback?.[row.value]
          : step.feedback
        : options
          ? step.feedback?.[gradeKey]
          : null
    const explanation = step.why || step.explanation
    const success = reviewing() && correct
    const verdict = success
      ? row.help
        ? '在提示下答对了'
        : written
          ? '自评已达标'
          : '独立答对'
      : row.result === 'shown'
        ? '对照解法'
        : written
          ? '还有遗漏'
          : row.result === 'wrong'
            ? '再检查一步'
            : '对照答案'
    const fixed =
      reviewing() && numeric
        ? `<div class="quest-number-key">参考值　<b>${esc(step.answer)} ${esc(unit)}</b></div>`
        : ''
    const correction = q && row.result === 'wrong' ? answerGuide(q, row) : ''
    const reason =
      correction ||
      (typeof explain === 'string' && explain !== explanation
        ? explain
        : !reviewing()
          ? numeric
            ? '核对题目要求的单位，检查是否把中间量当成了结果。'
            : '先回到题干，核对你用到的条件。'
          : '')
    return `<div role="status" class="quest-feedback ${success ? 'success' : 'rethink'}" id="questFeedback" tabindex="-1">
        <b>${icon(success ? 'check' : 'bulb', 17)}${verdict}</b>${fixed}
        ${reason ? `<p>${esc(reason)}</p>` : ''}
        ${reviewing() && explanation ? `<p>${esc(explanation)}</p>` : ''}
      </div>${q && reviewing() ? answerGuide(q, row) : ''}`
  }
  function footer() {
    const back = cmd('retry', icon('repeat', 15) + '独立重做', 'text')
    const reveal = cmd('show', '看解法', 'text muted')
    if (row.result === 'wrong')
      return `<div class="quest-response">${cmd('adjust', '再试一次' + icon('undo', 16), 'btn primary')}${hintButton()}${reveal}</div>`
    if (row.result === 'grading')
      return `<div class="quest-response">${cmd('assess', '确认自评' + icon('check', 17), 'btn primary')}${cmd('show', '未作答，看解法', 'text muted')}</div>`
    if (!final())
      return `<div class="quest-response">${cmd('answer', written ? '写完了，核对得分点' : '检查答案', 'btn primary', answered() ? '' : 'disabled')}${hintButton()}${!written ? reveal : ''}</div>`
    const tail = i === block.steps.length - 1
    const remedial = block.steps.findIndex((_, j) => tripTally(s, n, block, j) !== 2)
    const next =
      tail && remedial < 0
        ? stationAction(s, n)
        : tail && remedial === i
          ? cmd('retry', icon('repeat', 16) + '遮住解法重做', 'btn primary')
          : action(
              tail ? '补练第 ' + (remedial + 1) + ' 题' : n === 7 ? '变式迁移' : '下一题',
              'go:' + tripRoute(s, n, tail ? remedial : i + 1, block.key)
            )
    if (n >= 6 && (row.help || row.result === 'shown') && !(tail && remedial === i)) {
      const nextIndex = tail ? remedial : i + 1
      const skip =
        nextIndex >= 0
          ? btn(
              '稍后重做，先到下一题' + icon('right', 15),
              'go:' + tripRoute(s, n, nextIndex, block.key),
              'text'
            )
          : stationAction(s, n)
      return (
        `<div class="quest-response">${cmd('retry', icon('repeat', 16) + '遮住解法重做', 'btn primary')}${skip}</div>` +
        (q && !won(q) ? correction(q) : '') +
        (n === 7 && tail ? examDebrief(s, block) : '')
      )
    }
    const alternative =
      tail && remedial === i
        ? n < 7
          ? btn('先到' + tripSteps[n + 1] + icon('right', 14), tripWhere(s, n + 1), 'text')
          : btn('返回现场', 'go:' + tripRoute(s), 'text')
        : back
    return (
      `<div class="quest-response">${next}${alternative}${q ? journalButton(q.key) : ''}</div>` +
      (q && !won(q) ? correction(q) : '') +
      (n === 7 && tail ? examDebrief(s, block) : '')
    )
  }
  function showError(text) {
    const el = $('questError')
    el.textContent = text
    $('questField')?.focus()
  }
  function responseHTML() {
    const extra = (n >= 5 ? flowPadButton() : '') + (q ? star(q) : '')
    const assisted =
      row.help && !row.result && n >= 5
        ? '<p class="quest-aid">' +
          (row.reference ? '已查阅讲解' : row.hints ? '已用提示' : '订正中') +
          '，本次记为辅助练习。答完后可独立重做。</p>'
        : ''
    const name = n === 7 ? step.caption : shape()
    return `<div class="quest-type"><small>${esc(name)}</small><span class="spacer"></span>
       ${mode === 'sprint' ? `<span class="quest-timer">${icon('time', 15)}<span id="questClock">${elapsed(seconds())}</span></span>` : ''}${extra}</div>
       <h3 tabindex="-1" id="questPrompt">${esc(step.prompt)}</h3>
       ${input()}${assisted}<p role="alert" id="questError"></p>
       ${readAhead()}${feedback()}${milestone}${footer()}${coachAction(s, n, i, row)}`
  }
  function revealFocus(id) {
    const target = $(id)
    if (!target) return
    target.focus({ preventScroll: true })
    const rect = target.getBoundingClientRect()
    if (rect.bottom > innerHeight - 82 || rect.top < 0) target.scrollIntoView({ block: 'center' })
  }
  function draw(focus) {
    const art = drawing()
    node.innerHTML = `
        ${tripStop(s, n, block)}${missionOrigin(s, block)}
        ${tripIndex(s, n, block, i)}
        <div class="quest-columns${art ? '' : ' text-only'}">
         ${art ? `<div class="quest-illustration">${art}${missionTip(s, n, i)}</div>` : ''}
         <div class="quest-tutor">${responseHTML()}</div>
        </div>`
    markQuestSteps(s, n)
    if (focus) revealFocus(focus)
    start()
  }
  function note(ok, skipped, assess = false) {
    if (final() || (row.result === 'grading' && !assess && !skipped)) return
    pause()
    const help = !!row.help
    const solo = ok && !help
    const logged = row.result === 'wrong'
    const before = n >= 6 && solo && !logged ? achievementBefore() : null
    const result = ok ? 'correct' : skipped || assess ? 'shown' : 'wrong'
    if (!logged) {
      row.day = today()
      row.tries = (row.tries || 0) + 1
      row.solo = !!row.solo || solo
      row.passed = !!row.passed || ok
      row.weak = !solo
      if (q) {
        const response = skipped ? '' : options ? String(options[row.value]) : String(row.value || '')
        row.attempt = (stat(q).attempts || 0) + 1
        record(q, ok, help, seconds(), 'mission', {
          attempt: row.attempt,
          skip: skipped,
          response: response.slice(0, 1600),
          points: written && !skipped ? row.points || [] : [],
        })
      } else logStudy('mission', solo, 1, s.sub)
      if (n === 7) {
        v.paper.started = true
        v.paper[i ? 'variant' : 'drill'] = row.solo
        if (v.paper.drill && v.paper.variant) v.passedPaper = block.key
      }
    }
    milestone = studyAchievement(before, s)
    row.result = result
    if (skipped) row.revealed = true
    save()
    if (!logged)
      harborSound.play(ok ? (canPass() && i === block.steps.length - 1 ? 'finish' : 'good') : 'bad')
    draw('questFeedback')
  }
  function answer() {
    if (!editable() || !answered()) return
    if (written) {
      pause()
      row.result = 'grading'
      row.points = []
      save()
      draw('questPrompt')
      return
    }
    if (numeric && !Number.isFinite(parseNumber(row.value, unit)))
      return showError('请输入有效数值，如 1.5、3/2 或 1.5×10^3。单位写在框外。')
    const ok = options
      ? row.value === gradeKey
      : grade({ type: 'number', ans: step.answer, unit, decimals: step.decimals }, row.value)
    note(ok, false)
  }
  function retry(adjust) {
    pause()
    milestone = ''
    delete row.result
    row.time = 0
    if (adjust) row.help = true
    else {
      row.help = false
      row.hints = 0
      delete row.reference
      delete row.excluded
      delete row.pad
      delete row.revealed
      delete row.order
      arrange()
    }
    if (!adjust || options) delete row.value
    delete row.points
    save()
    draw('questPrompt')
    if (numeric) $('questField')?.select()
  }
  function hint() {
    if (reviewing() || !(hints.length > (row.hints || 0))) return
    row.hints = (row.hints || 0) + 1
    row.help = true
    save()
    draw('questHints')
  }
  function choose(j) {
    if (!editable() || !options || row.order[j] == null) return
    const a = row.order[j]
    if (row.excluded) row.excluded = row.excluded.filter((index) => index !== a)
    row.value = a
    save()
    node.querySelectorAll('.quest-choice').forEach((el, k) => {
      if (k === j && el.parentElement.classList.contains('quest-option')) {
        el.parentElement.classList.remove('ruled')
        el.nextElementSibling.setAttribute('aria-pressed', 'false')
      }
      el.classList.toggle('selected', k === j)
      el.setAttribute('aria-pressed', String(k === j))
    })
    node.querySelector('[data-quest="answer"]').disabled = false
    harborSound.play('tap')
  }
  function omit(j) {
    if (n < 5 || !editable() || !options || row.order[j] == null) return
    const a = row.order[j]
    const old = row.excluded || []
    if (row.value === a) delete row.value
    row.excluded = old.includes(a) ? old.filter((index) => index !== a) : [...old, a]
    const target = node.querySelectorAll('.quest-option')[j]
    target.classList.toggle('ruled', row.excluded.includes(a))
    target.firstElementChild.setAttribute('aria-pressed', 'false')
    target.firstElementChild.classList.remove('selected')
    target.lastElementChild.setAttribute('aria-pressed', String(row.excluded.includes(a)))
    node.querySelector('[data-quest="answer"]').disabled = !answered()
    save()
  }
  function click(e) {
    const b = e.target.closest('[data-quest]')
    if (!b || b.disabled) return
    const name = b.dataset.quest
    if (name.startsWith('pick')) choose(+name.slice(4))
    else if (name.startsWith('omit')) omit(+name.slice(4))
    else if (name === 'answer') answer()
    else if (name === 'assess' && row.result === 'grading') note(grade(q, row.points), false, true)
    else if (name === 'retry') retry(false)
    else if (name === 'adjust') retry(true)
    else if (name === 'hint') hint()
    else if (name === 'show') note(false, true)
  }
  function change(e) {
    if (e.target.id === 'questField' && editable()) {
      row.value = e.target.value
      node.querySelector('[data-quest="answer"]').disabled = !answered()
      $('questError').textContent = ''
      save()
    } else if (e.target.type === 'checkbox' && row.result === 'grading') {
      row.points = [...node.querySelectorAll('.quest-rubric input:checked')].map((el) => +el.value)
      save()
    }
  }
  function shortcut(e) {
    if (
      e.defaultPrevented ||
      e.isComposing ||
      e.repeat ||
      $('modal').open ||
      e.ctrlKey ||
      e.metaKey ||
      e.altKey
    )
      return
    const typing = e.target.closest?.('input,textarea,select,[contenteditable]')
    if (e.key === 'Enter' && numeric && typing?.id === 'questField') {
      e.preventDefault()
      answer()
    } else if (!typing && options && editable() && /^[1-8a-h]$/i.test(e.key)) {
      e.preventDefault()
      const changeSelection = e.shiftKey && n >= 5 ? omit : choose
      changeSelection(
        'ABCDEFGH'.indexOf(e.key.toUpperCase()) < 0 ? +e.key - 1 : 'ABCDEFGH'.indexOf(e.key.toUpperCase())
      )
    } else if (
      e.key === 'Enter' &&
      !typing &&
      editable() &&
      answered() &&
      !e.target.closest?.('button,a,summary')
    ) {
      e.preventDefault()
      answer()
    }
  }
  node.addEventListener('click', click)
  node.addEventListener('input', change)
  document.addEventListener('visibilitychange', visibility)
  document.addEventListener('keydown', shortcut)
  window.addEventListener('pagehide', visibility)
  closeHarbor = () => {
    pause()
    if (db.voyages[s.id] === v && !row.result) save()
    node.removeEventListener('click', click)
    node.removeEventListener('input', change)
    document.removeEventListener('visibilitychange', visibility)
    document.removeEventListener('keydown', shortcut)
    window.removeEventListener('pagehide', visibility)
  }
  draw()
}
function examDebrief(s, block) {
  const v = tripState(s)
  const match = block.match
  const ready = v.paper?.drill && v.paper?.variant
  const next = examMatches(s, { playable: true }).find((a) => a.item !== match.item)
  return `<div class="quest-followup">
      <b>${ready ? '两问都已独立通过' : '还需脱离提示再做一次'}</b>
      <p>${ready ? '回到卷面，试着把刚才的判断写成完整的得分步骤。' : '把刚才用到的条件说给自己听，想想少了哪一句就不能这样做。'}</p>
      ${btn('研读原题' + icon('right', 16), itemAct(match.item), 'text')}
      ${next && ready ? btn('换一份材料' + icon('repeat', 16), 'go:' + tripRoute(s, 7, 0, next.item.key), 'text') : ''}
    </div>`
}
;
// learning-flow.js
'use strict'
// The URL identifies the task. Only reference pages carry a return address
// in their history entry. Answers, marks and timers stay in the original log.
function flowTask(id, stage, spot = 0, paper) {
  if (!Object.hasOwn(islandMissions, id) || !Number.isInteger(stage) || stage < 1 || stage > 7) return null
  const s = bySkill[id]
  if (stage === 7 && !Object.hasOwn(tripPapers(s), paper)) return null
  const size =
    stage === 2
      ? 1
      : stage === 6
        ? s.qs.length + Number(!!s.transfer && firstSeen(s) + 7 <= today())
        : tripCount(s, stage)
  if (!Number.isInteger(spot) || spot < 0 || spot >= size) return null
  return { kind: 'quest', id, stage, spot, paper: stage === 7 ? paper : undefined }
}
function flowFromURL(id, step, part, key) {
  if (!/^[1-7]$/.test(step)) return null
  try {
    return flowTask(id, +step, part == null ? 0 : Number(part) - 1, key && decodeURIComponent(key))
  } catch {
    return null
  }
}
function flowOrigin() {
  if (route === 'lesson' && args[1] === 'quest' && (args[2] === '2' || !history.state?.learning)) {
    const explicit = flowFromURL(args[0], ...args.slice(2))
    if (explicit) return explicit
  }
  const from = history.state?.learning
  if (!from || typeof from.id !== 'string' || !Object.hasOwn(bySkill, from.id)) return null
  if (from.kind === 'quest') return flowTask(from.id, from.stage, from.spot, from.paper)
  if (from.kind === 'lesson' && notes[from.id]) return { kind: 'lesson', id: from.id }
  if (from.kind === 'run') {
    const r = db.runs[bySkill[from.id].sub]
    if (r && r.start === from.start && questions[from.key]?.s.id === from.id && r.keys.includes(from.key))
      return from
  }
  return null
}
function flowTaskPath(from) {
  return tripRoute(bySkill[from.id], from.stage, from.stage === 2 ? undefined : from.spot, from.paper)
}
function flowReturn(from = flowOrigin()) {
  if (!from) return null
  if (from.kind === 'lesson') return { act: 'go:lesson/' + from.id, label: '返回讲解' }
  if (from.kind === 'run') return { act: 'backToRun', label: '返回本题' }
  return { act: 'go:' + flowTaskPath(from), label: from.stage === 2 ? '返回操作' : '返回本题' }
}
handlers.backToRun = () => {
  const from = flowOrigin()
  if (from?.kind !== 'run') return jump('home')
  db.subject = bySkill[from.id].sub
  const r = currentRun()
  r.index = r.keys.indexOf(from.key)
  save()
  jump('run')
}
// A lesson opened from a reference keeps a short breadcrumb. Store only
// validated catalogue keys, never a copy of a lab report or an answer.
function materialSource() {
  if (route === 'lab' && args[0] === 'experiment') return { kind: 'lab', key: Number(args[1]) }
  if (route === 'handbook') return { kind: 'leaf', key: args[1], filter: args[2] }
  if (route === 'item' && readingOriginal)
    return { kind: 'item', key: readingOriginal.key, method: !$('methodCard')?.hidden }
}
function lessonMaterial(id, source = history.state?.material) {
  if (!source) return null
  const { kind, key, filter } = source
  if (kind === 'lab' && Number.isInteger(key) && labTopics[key]?.includes(id))
    return { label: '返回实验', path: 'lab/experiment/' + key }
  if (kind === 'leaf' && handbook[key]?.s?.id === id) {
    const query = typeof filter === 'string' && !filter.includes('/') && filter.length < 2048 ? filter : ''
    return { label: '返回手册', path: guideUrl(handbook[key].sub, key, query) }
  }
  if (kind === 'item' && pastItems[key]?.ids?.includes(id))
    return { label: '返回原题', path: itemAct(pastItems[key]).slice(3), method: source.method === true }
  return null
}
handlers.backToMaterial = () => {
  const back = lessonMaterial(args[0])
  if (!back) return jump('course')
  jump(back.path)
  if (back.method && route === 'item') readingOriginal?.reopen?.()
}
function flowHistory(destination) {
  const [page, id, step] = destination.split('/')
  const reading = ['lesson', 'item', 'lab', 'handbook', 'pairs'].includes(page)
  const coaching = page === 'quest' && /^[1-5]$/.test(step)
  if (!reading && !coaching) return null
  let from = flowOrigin()
  if (route === 'quest' && !from) from = flowFromURL(...args)
  if (route === 'run') {
    const r = currentRun(),
      key = r?.keys[r.index]
    if (key && !r.deferred) from = { kind: 'run', id: questions[key].s.id, start: r.start, key }
  }
  if (coaching && from?.stage === 2 && step === '2' && from.id === id) {
    // The bench has a state of its own. Restore it before returning from
    // the bench to a numerical problem opened two pages earlier.
    const prior = history.state?.learning
    if (prior?.kind === 'quest') from = flowTask(prior.id, prior.stage, prior.spot, prior.paper)
  }
  if (coaching && !(from?.kind === 'quest' && from.id === id && from.stage >= 6)) return null
  if (route === 'lesson' && !from && page !== 'lesson' && notes[args[0]]) {
    if (lessonMaterial(args[0])?.path === destination) return null
    from = { kind: 'lesson', id: args[0] }
  }
  if (from?.kind === 'lesson') {
    const material = history.state?.material
    if (page === 'lesson' && id === from.id) return material ? { material } : null
    return { learning: from, material }
  }
  if (!from && page === 'lesson') {
    const material = materialSource()
    if (material && lessonMaterial(id, material)) return { material }
  }
  return from ? { learning: from } : null
}
// Reading the exam stem is allowed. Opening an explanation, hint or
// derivation counts as help only on the still ungraded attempt.
function flowHelp(from = flowOrigin()) {
  if (!from || from.kind === 'lesson') return
  if (from.kind === 'run') {
    const r = db.runs[bySkill[from.id].sub]
    if (!r.results[from.key] && !r.help[from.key] && !r.deferred) {
      r.help[from.key] = 1
      save()
    }
    return
  }
  if (from.stage < 5) return
  const row = tripTask(bySkill[from.id], from.stage, from.spot, from.paper)
  if (!row || row.result || row.reference) return
  row.reference = row.help = true
  save()
}
function flowAttach() {
  const from = flowOrigin()
  if (!from) return
  if (
    route === 'lesson' ||
    (route === 'handbook' && handbook[args[1]]) ||
    (route === 'quest' && ['3', '4', '5'].includes(args[1]))
  )
    flowHelp(from)
  if (route === 'lesson' && from.kind !== 'lesson') return
  const back = flowReturn(from)
  const s = bySkill[from.id]
  const detail =
    from.kind === 'quest'
      ? ' · ' +
        tripSteps[from.stage] +
        (from.stage === 7
          ? from.spot
            ? ' · 变式'
            : ' · 关键一步'
          : from.stage === 2
            ? ''
            : ' · 第 ' + (from.spot + 1) + ' 题')
      : ''
  $('app').insertAdjacentHTML(
    'afterbegin',
    `<div class="study-return">${btn(icon('back', 16) + back.label, back.act, 'text')}<span>${esc(s.name + detail)}</span></div>`
  )
}
function flowHasDraft(row) {
  return (
    row?.result === 'grading' ||
    !!(
      row &&
      !row.result &&
      (String(row.value ?? '').trim() ||
        row.help ||
        row.hints ||
        row.excluded?.length ||
        row.pad?.grid.length ||
        row.pad?.figure.length)
    )
  )
}
function flowResume(s) {
  const v = tripSaved(s)
  if (!v) return null
  for (const stage of new Set([v.stage, 6, 7, 5, 4, 3, 1])) {
    if (!stage || stage === 2) continue
    const paper = stage === 7 ? v.paper?.key : undefined
    const at = stage === v.stage ? v.spot : v.spots?.[stage]
    const size =
      stage === 6 ? s.qs.length + Number(!!s.transfer && firstSeen(s) + 7 <= today()) : tripCount(s, stage)
    for (const i of new Set([at, ...Array.from({ length: size }, (_, j) => j)])) {
      if (Number.isInteger(i) && i < size && flowHasDraft(tripTask(s, stage, i, paper)))
        return flowTask(s.id, stage, i, paper)
    }
  }
  return null
}
function flowRow() {
  if (route !== 'quest') return
  const from = flowFromURL(...args)
  if (from) return tripTask(bySkill[from.id], from.stage, from.spot, from.paper)
}
function flowPadButton() {
  const pad = flowRow()?.pad
  return btn(
    icon('pen', 16) + (pad?.grid.length || pad?.figure.length ? '查看草稿' : '草稿纸'),
    'scratch',
    'text pad-open'
  )
}
// The same per-item estimate powers the range preview, the desk and the
// proposed short set. Use recent unassisted work, with a cold-start estimate.
const studyBudgets = [0, 5, 10, 20]
function studyBudget() {
  return studyBudgets.includes(db.traveler.minutes) ? db.traveler.minutes : 0
}
function questionMinutes(q) {
  const base = q.type === 'written' ? 5 : q.type === 'number' || q.level > 1 ? 2 : 1
  const durations = []
  for (const [key, , solo, sec] of db.history) {
    const other = questions[key]
    if (solo && other?.type === q.type && other.s.sub === q.s.sub && sec >= 12 && sec <= 900)
      durations.push(sec)
    if (durations.length >= 9) break
  }
  if (durations.length < 3) return base
  const middle = durations.sort((a, b) => a - b)[Math.floor(durations.length / 2)]
  return Math.max(1, Math.min(base * 2, Math.ceil(middle / 60)))
}
function nextStudy(tip, minutes = studyBudget()) {
  const s = tip.s
  if (tip.target) {
    const label = tip.transfer
      ? '做迁移题'
      : tip.review
        ? '到期回顾'
        : tip.tier === 3
          ? '重做诊断题'
          : '独立重做'
    return { label, act: 'retry:' + tip.target.key, time: questionMinutes(tip.target) }
  }
  if (tip.group) return { label: '辨清条件', act: 'targetCheck:' + s.id, time: 2 }
  if (tip.test)
    return { label: '回到真题', act: itemAct(tip.test), time: Math.ceil(tip.test.points / 2) || 3 }
  if (tip.recall) return { label: '回忆原理', act: 'go:lesson/' + s.id + '/recall', time: 2 }
  if (!islandMissions[s.id])
    return { label: '开始练习', act: 'learn:' + s.id, time: questionMinutes(s.qs[0]) }
  const stage = tripNext(s)
  const question = s.qs.find((q) => !won(q)) || s.qs[0]
  const time = [0, 1, 3, 2, 2, 3, questionMinutes(question), 3][stage]
  const label = ['', '观察现场', '动手验证', '找规律', '推导原理', '跟做例题', '独立训练', '真题挑战'][stage]
  return { label: stage === 1 && minutes === 5 ? '先做一问' : label, act: 'go:' + tripRoute(s, stage), time }
}
function studyOffer(tip, minutes = studyBudget()) {
  const step = nextStudy(tip, minutes)
  return `${step.label}约 ${step.time} 分钟`
}
// A single-topic retry must not displace a different, unfinished paper.
function repeatQuestion(q) {
  if (!q) return
  const s = q.s
  if (!islandMissions[s.id]) return start([q], 'wrong')
  if (q === s.transfer && firstSeen(s) + 7 > today()) return handlers.learn(s.id)
  const r = currentRun()
  if (
    r &&
    r.keys.includes(q.key) &&
    !r.results[q.key] &&
    !r.deferred &&
    ['wrong', 'lesson'].includes(r.mode)
  ) {
    r.index = r.keys.indexOf(q.key)
    save()
    return handlers.resume()
  }
  const row = tripTask(s, 6, q.level)
  if (row?.result && row.result !== 'grading') delete tripState(s).tasks[tripQuestionKey(6, q.level)]
  jump(tripRoute(s, 6, q.level))
}
;
// coaching.js
'use strict'
// The student first decides what to compare. The second prompt narrows
// the comparison to an equation. Neither prompt contains the answer key.
const modelCoaches = {
  'P04-3': {
    first: '在同一条数轴上画出物块和带面的速度箭头。给物块单独画受力图，再在带上标出可能共速的位置。',
    boundary: '共速和离开带端，哪个先发生？若先共速，重新检查保持同速需要怎样的力。',
    clues: [
      [
        '题目问的是两者速度刚好相同之后。此时两接触面之间还在滑动吗？',
        '先不画水平摩擦力。只保留相互平衡的重力和支持力，物块能否保持带速？',
      ],
      [
        '题目要算物块对地走了多远。先分别画出物块和带面的速度随时间变化的图线。',
        String.raw`物块只在水平方向受摩擦力，$a=\mu g$。用 $v^2-v_0^2=2ax$ 算物块的位移。`,
      ],
      [
        '把带长和“从初速加速到带速所需的位移”写在同一张图上。',
        String.raw`令加速段时长为 $t_1$，用 $x_1=(v_0+v_{\rm 带})t_1/2$。只有 $x_1<L$ 时才需另算匀速段。`,
      ],
      [
        '小块从右端向左运动。先标出最左点，判断它会不会从左端滑出去。',
        '如果会折返，分别算出停止、向右加速到带速两个过程的位移。最后一段的路程从共速点量到右端。',
      ],
      [
        '出口给出了箱速。它和两次的带速相比，谁大？',
        '若全程相对滑动方向相同，比较两次摩擦力，再用速度与位移的关系判断末速。',
      ],
    ],
  },
  'C06-2': {
    first: '把两个电极分开画。先写出各自反应的粒子和产物，配平电荷后，再把电子写在正确的一侧。',
    boundary: '同是铜片，浸在稀硫酸和硫酸铜溶液中，能在表面得到电子的粒子相同吗？先看溶液成分。',
    clues: [
      [
        '铜片上有气泡。是铜片本身变成了气体，还是溶液中的粒子在铜片表面反应？',
        String.raw`写出 $\ce{2H+ + 2e- -> H2 ^}$。导线应把电子送到发生这个反应的电极。`,
      ],
      [
        '暂时遮住盐桥，只看反应开始时两杯溶液里的阳离子数量怎样改变。',
        String.raw`生成 $\ce{Zn^2+}$ 的一侧增加了正电荷。问的是哪一种离子迁入后可以抵消它。`,
      ],
      [
        String.raw`从 $\ce{Cu^2+}$ 到金属铜，每个铜离子需要几个电子？`,
        String.raw`先求 $n(\ce{Cu})=n(\ce{e-})/2$，再乘以铜的摩尔质量。`,
      ],
      [
        '画出锌失去电子的两条路径。哪条路径上的电子才能在铜片上留下可称量的证据？',
        String.raw`分别把锌的失重和铜的增重换算成物质的量，二者之差对应直接与 $\ce{H+}$ 反应的锌。`,
      ],
      [
        '先从石墨表面发生的价态变化数电子，再检查隔膜允许哪种离子通过。',
        String.raw`每生成 $1\ \mathrm{mol}$ $\ce{Zn^2+}$，溶液多出 $2\ \mathrm{mol}$ 单位正电荷。用电荷量决定一价阴离子的迁移量。`,
      ],
    ],
  },
  'P05-2': {
    first: '在抛出点画水平初速度和竖直向下的重力。分别写两行运动方程，在两行里用同一个时间。',
    boundary: '落地时间由竖直运动和落点高度共同确定。落在斜面上时，先用斜面把水平位移与落差联系起来。',
    clues: [
      [
        '先遮住水平方向，只比较两球的竖直初速度、加速度和落差。',
        '落地时再把甲的水平速度与竖直速度合成，比较两球的速率。',
      ],
      [
        '离开平台时，补给箱在竖直方向的初速度是多少？',
        String.raw`先用 $h=gt^2/2$ 求正的 $t$，再用 $x=v_0t$。`,
      ],
      [
        '第一帧拍到时，小球已经下落了一段。哪一条公式可以消去未知的竖直初速度？',
        String.raw`设相邻两帧的时间间隔为 $T$。竖直方向 $\Delta y_2-\Delta y_1=gT^2$，水平方向 $\Delta x=v_0T$。`,
      ],
      [
        '从斜面顶端连到碰撞点，把位移三角形与碰前的速度三角形分开画。',
        String.raw`碰撞点满足 $h/x=\tan\theta$，而速度方向由 $v_y/v_x$ 决定。舍去刚抛出时的解。`,
      ],
      [
        '分别标出释放瞬间和接住瞬间小车的位置。落点在两者中的哪一个？',
        String.raw`用落差定时间，再写 $v_0 t=x_{\rm 初距}+v_{\rm 车}t$。`,
      ],
    ],
  },
  'P10-3': {
    first: '给加速区、板间和板外分段标力。加速区算动能变化，板间把运动分解，出板后用出口速度画直线。',
    boundary: '先检查轨迹是否碰到极板。从两板中线平行射入时，允许的偏移量至多为半个板间距。',
    clues: [
      [
        '同一电压对等量同号电荷做的功相同。功会直接改变哪一个物理量？',
        String.raw`从静止出发，按动能定理写 $qU=\tfrac12 mv^2$。再考虑质量不同时速度会怎样。`,
      ],
      [
        '板长限制哪个方向的位移？这个方向上是否有电场力分量？',
        String.raw`先统一成米，用 $t=L/v_0$ 求板内时间。代入 $y=at^2/2$，最后换为毫米。`,
      ],
      [
        '恰好擦过出口时，粒子从中线到一块板的距离是多少？',
        String.raw`板间 $a=qU/(md)$，$t=L/v_0$。由 $v_0^2=2qU_0/m$ 消去比荷。`,
      ],
      [
        '屏上总位移有两部分。出板后已经没有电场力，竖直速度还能增加吗？',
        String.raw`先比较出板偏移量 $y$ 与 $d/2$。能出板时，板外用 $y_{\rm 外}=D\,(v_y/v_0)$。`,
      ],
      [
        '加速电压影响入板速度，偏转电压影响竖直加速度。把两项影响分开。',
        String.raw`若水平速度变为原来的 $k$ 倍，两段飞行时间均变为 $1/k$ 倍。分别比较板内 $at^2/2$ 和板外 $v_y t_{\rm 外}$。`,
      ],
    ],
  },
  'P18-2': {
    first:
      '在入射点画瞬时速度与洛伦兹力。沿力的方向量出一个半径找圆心，再沿运动方向找到第一次穿出边界的位置。',
    boundary: '轨迹半径来自垂直于磁场的速度分量。算时间要量实际走过的圆弧，不能直接拿弦长除以速率。',
    clues: [
      [
        '先按正电荷用左手定则判方向，电子的受力与它有什么关系？',
        '观察受力与速度的夹角。磁场力能否改变动能？',
      ],
      [
        '向心力由哪个力提供？题中给的是电荷量与质量的比值。',
        String.raw`由 $|q|vB=mv^2/r$ 得到半径，以米为单位算完再换算。`,
      ],
      [
        '入口和出口都在纵轴上。圆心也在这条直线上吗？',
        '标出入口处的力，沿它画一个半径。第二个交点与入口之间跨过几个半径？',
      ],
      [
        '同一个圆与右边界有两个交点。沿起始速度方向描一遍轨迹，保留先到的点。',
        String.raw`设偏转角为 $\theta$，宽度 $d=r\sin\theta$。若用角度制，在场时间是周期的 $\theta/360^\circ$。`,
      ],
      [
        '速度方向转过的角等于半径扫过的角。先画圆心与两个端点组成的三角形。',
        String.raw`弦长为 $2r\sin(\theta/2)$，弧长才是 $r\theta$，后式的 $\theta$ 要用弧度。`,
      ],
    ],
  },
  'C10-2': {
    first: '把反应物和生成物排成列。第一行填起始量，第二行按方程式的系数写变化量，相加得到平衡量。',
    boundary: '转化率比较同一种物质的消耗量和起始量。代入浓度平衡常数前要核对物态、体积和指数。',
    clues: [
      [
        '逐个圈出化学式后面的物态符号。反应中哪种物质的浓度可以改变？',
        '在高中常用的浓度平衡常数表达式中，纯固体和纯液体不列入。',
      ],
      [
        '先看生成物的系数。生成物增加的量与每种反应物减少的量相同吗？',
        String.raw`正向反应时，设消耗 $\ce{A}$ 为 $x$，则 $\ce{C}$ 增加 $2x$。转化率的分母取 $\ce{A}$ 的起始量。`,
      ],
      [
        '用给出的转化率确定反应掉多少四氧化二氮，再看能生成多少二氧化氮。',
        String.raw`先把平衡物质的量各自除以体积。按计量数写成 $K=c^2(\ce{NO2})/c(\ce{N2O4})$。`,
      ],
      [
        '令氢气的消耗量为一个未知数，将三种平衡量写在同一行。',
        String.raw`按 $1:1:2$ 写变化量。代入 $K$ 后，用 $0\le x\le 1$ 检验解，最后分别找准两个比值的分母。`,
      ],
      [
        '四种气体开始时都有，不能直接假定反应一定正向进行。',
        String.raw`先比较 $Q$ 与 $K$，再把消耗的一方写成负变化量。检验解是否会让某种物质的量为负。`,
      ],
    ],
  },
  'C18-5': {
    first: '在信息反应的前后两边圈出不变的原子团，找出新形成的键。再到目标结构上标出同一位置，反向拆分。',
    boundary: '总碳数正确仍需检查连接位置。最后正向走一遍，看试剂会不会破坏需要保留的官能团。',
    clues: [
      [
        '酰胺中，氮原子和羰基碳之间的键来自哪一步反应？',
        String.raw`沿 $\ce{C(=O)\bond{-}N}$ 断开，给酰基端补羟基，给含氮端补氢。分别数两段的碳。`,
      ],
      [
        '先圈出溴乙烷已有的两颗碳原子。引入的官能团里还有没有碳？',
        String.raw`把 $\ce{-CN}$ 中的碳标上星号，再追踪水解后星号落在哪个官能团。`,
      ],
      [
        '先把题给信息中的取代基换为苯基。题目限定的加氢范围有多大？',
        '只数侧链。把碳碳双键和醛基分别写一遍加氢前后的结构。',
      ],
      [
        '目标酯中的乙氧基已由乙醇提供。其余部分保留了什么碳骨架？',
        '从不饱和酸倒推不饱和醛，核对氧化剂能否保留碳碳双键，再判断最后一步所需的条件。',
      ],
      [
        '分别把酰胺和丙酮各自向前推一步，确定原酯的两端。',
        '氧化成丙酮的醇，羟基应在中间碳上。核对酯中与氧直接相连的是哪一个碳。',
      ],
    ],
  },
}
function learningHints(q) {
  const s = q.s
  const custom = modelCoaches[s.id]?.clues[q.level]
  const hints = custom || [q.hint, s.rule, s.trap]
  // Reduce the number of steps as the learner takes over. No solution,
  // grading rubric or wrong-answer feedback is sent to the hint panel.
  return [...new Set(hints.filter(Boolean))].slice(0, q.level > 1 ? 2 : 3)
}
function lessonMethod(s) {
  const model = modelCoaches[s.id]
  return `<div class="method-strip"><div><b>${icon('bolt', 17)}解题依据</b><strong>${esc(s.rule)}</strong></div>
      <div><b>${icon('target', 17)}适用条件与易错点</b><span>${esc(s.trap)}</span></div></div>
      ${
        model
          ? `<section class="first-move"><h3>${icon('pen', 17)}考场第一步</h3><p>${esc(model.first)}</p>
        <details><summary>换个条件，还能用吗？${icon('down', 16)}</summary><p>${esc(model.boundary)}</p>
        ${btn('动手验证' + icon('right', 15), 'go:' + tripRoute(s, 2), 'text')}</details></section>`
          : ''
      }`
}
function answerGuide(q, row) {
  const out = {
    ok: row.result === 'correct',
    skip: row.revealed && !row.value && row.value !== 0 && !row.points?.length,
    points: row.points,
    response: q.type === 'pick' ? q.ans[row.value] : row.value,
  }
  if (row.result === 'wrong') {
    const repair = repairView(q, out)?.rows.find((r) => r.focus)
    return repair?.text || ''
  }
  return correctionGuide(q, out)
}
function coachAction(s, n, i, row) {
  if (n === 1 && !i && !row.result && !row.hints && row.value == null && !complete(s)) {
    const task = s.qs.find((q) => q.level >= 2 && !won(q)) || s.qs.find((q) => !won(q))
    return `<div class="challenge-shortcut">${btn('有基础，直接验证' + icon('right', 15), 'go:' + tripRoute(s, 6, task.level), 'text muted')}</div>`
  }
  if (n !== 6 && n !== 7) return ''
  if (!row.result && !row.help && !row.hints) return ''
  if (row.result === 'grading' || (row.result === 'correct' && !row.help)) return ''
  const method = modelCoaches[s.id]
  return `<div class="quest-revisit">
    ${method && row.result ? `<p>${esc(method.first)}</p>` : ''}
    ${btn(icon('book', 16) + '回看推导', 'go:' + tripRoute(s, 4), 'text')}
    ${btn(icon('pen', 16) + '跟做一步', 'go:' + tripRoute(s, 5), 'text')}
    </div>`
}
;
// ambience.js
'use strict'
// Every palette has one shared coast. Diagram colours, axis labels and
// reagent colours are independent of the environment selected here.
const shoreSeasons = {
  island: { name: '海岛', mist: '#e8f1e9', sky: ['#73bfd7', '#d8eded', '#fff2d3'], water: '#418e9b' },
  night: { name: '夜航', mist: '#172e40', sky: ['#132641', '#2e5278', '#aaa1a9'], water: '#294e70' },
  christmas: { name: '圣诞', mist: '#e6f0f3', sky: ['#759ab8', '#c5e0eb', '#f9eddb'], water: '#4c8299' },
  spring: { name: '春节', mist: '#fbecda', sky: ['#d08374', '#ffbd86', '#ffe0a5'], water: '#975c58' },
}
function shoreSeason() {
  const choice = db.traveler.season
  return Object.hasOwn(shoreSeasons, choice) ? choice : 'island'
}
function setShore(choice = shoreSeason()) {
  document.documentElement.dataset.season = choice
}
function shoreEmblem(k) {
  const c = shoreSeasons[k],
    gold = '#ffdb80'
  const tree =
    '<path fill="#16535a" d="M16 4h2v3h2v2h-1v1h3v2h-2v1h4v2H11v-2h3v-1h-2v-2h3V9h-1V7h2z"/><path fill="#fef7d5" d="M16 4h2v3h-2zm-2 5h6v1h-6zm0 3h7v1h-7z"/>'
  const lantern =
    '<path fill="#7b302b" d="M17 0h1v6h-1zm-3 5h7v2h-7zm0 8h7v2h-7zm3 2h1v2h-1z"/><path fill="#bb3c30" d="M13 7h9v6h-9zm-1 1h11v4H12z"/><path fill="#ffc454" d="M16 7h2v6h-2zm0 8h3v2h-3z"/>'
  const moon =
    '<path fill="#ffeaa2" d="M15 3h3v1h-2v2h-1v3h2v1h3V9h1v2h-2v1h-5v-1h-2V9h-1V6h1V4h3z"/><path fill="#fff" d="M4 4h2v1H4zm4 6h1v1H8zm15-7h1v3h-1zm-1 1h3v1h-3z"/>'
  const sun =
    '<path fill="#fff3c9" d="M16 3h4v1h2v2h1v4h-1v1h-8v-1h-1V6h1V4h2z"/><path fill="#f4fbf5" d="M4 7h5v1h2v1H2V8h2zm19 3h5v1h-5z"/>'
  return `<svg viewBox="0 0 32 18" aria-hidden="true" width="40" height="23" shape-rendering="crispEdges">
  <path fill="${c.sky[0]}" d="M0 0h32v18H0z"/>
  <path fill="${c.sky[1]}" d="M0 11h32v6H0z"/>
  <path fill="${c.water}" d="M0 14h32v4H0z"/>
  <path fill="${gold}" d="M6 15h6v1H6zm14 2h6v1h-6z"/>
  ${{ island: sun, night: moon, christmas: tree, spring: lantern }[k]}</svg>`
}
function shorePicker() {
  return `<fieldset class="shore-picker"><legend>主题</legend><div>${Object.entries(shoreSeasons)
    .map(
      ([k, c]) =>
        `<button type="button" data-shore="${k}" aria-pressed="${k === shoreSeason()}">${shoreEmblem(k)}${c.name}</button>`
    )
    .join('')}</div></fieldset>`
}
;
// workshop-kit.js
'use strict'
  // A small apparatus has an integer selector for each independent variable.
  // The topic supplies the model, artwork, readouts and a test of the goal.
  // A pinned reading remains available for a controlled comparison.
  function harborWorkshop(spec){
    const {controls,goal,picture,meters,check,pass,hints=[],submit='检验方案'}=spec
    const initial=()=>controls.map(c=>c.start??0)
    const valid=v=>Array.isArray(v)&&v.length===controls.length&&
      controls.every(({labels},i)=>Number.isInteger(v[i])&&v[i]>=0&&v[i]<labels.length)
    const label=(v,j)=>controls[j].labels[v[j]]
    const button=(key,caption,cls='',extra='')=>
       `<button type="button" class="${cls}" data-station="${key}" ${extra}>${caption}</button>`
    function mount(root,ctx){
      const saved=ctx.saved||{}
      const read=v=>meters?meters(v).map(([name,amount])=>[String(name),String(amount)]):[]
      let v=valid(saved.v)?saved.v.slice():initial()
      let pinned=valid(saved.pinned)?saved.pinned.slice():null
      let level=Number.isInteger(saved.level)&&saved.level>=0&&saved.level<=hints.length?saved.level:0
      let done=!!(ctx.done&&saved.done&&check(v)===true),response=done?true:null
      function persist(){
        ctx.save({v,pinned,level,done})
      }
      function rows(entries,old){
        if(!entries.length)return ''
        return `<dl class="station-meters${entries.length===1?' single':''}">
          ${entries.map(([name,value],i)=>{
            const from=old?.[i]?.[0]===name?old[i][1]:null
            return `<div><dt>${esc(name)}</dt>
            <dd>${from!=null&&from!==value?`<small>${esc(from)} ${icon('arrow',12)}</small>`:''}${esc(value)}</dd></div>`
          }).join('')}
        </dl>`
      }
      root.innerHTML=`<div class="station-grid">
        <div class="station-art">
          <div data-tile="art"></div>
          <div data-tile="meters" aria-live="polite" aria-atomic="true"></div>
          <div class="station-bookmarks">
            ${button('pin',icon('pin',15)+'<span>固定读数</span>','text','aria-pressed="false"')}
            ${button('reset',icon('undo',15)+'恢复初始','text')}
          </div>
          <div data-tile="baseline"></div>
        </div>
        <div class="station-board">
          <h3>${esc(goal)}</h3>
          <div class="station-slots">
            ${controls.map(({name,labels},i)=>`<fieldset><legend>${esc(name)}</legend>
              <div data-axis="${i}">${labels.map((value,j)=>button('set.'+i+'.'+j,esc(value),'','aria-pressed="false"')).join('')}</div></fieldset>`).join('')}
          </div>
          <div class="station-submit">
             ${button('test',esc(submit),'btn primary')}
             ${hints.length?button('cue',icon('bulb',16)+'<span></span>','text'):''}
          </div>
          <div data-tile="result" role="status"></div>
          <div data-tile="hints"></div>
        </div>
      </div>`
      const tile=k=>root.querySelector(`[data-tile="${k}"]`)
      const el=k=>root.querySelector(`[data-station="${k}"]`)
      function feedback(){
        const good=typeof pass==='function'?()=>pass(v):()=>pass
        tile('result').innerHTML=response==null?'':`<div class="quest-feedback ${done?'success':'rethink'}">
           <b>${icon(done?'check':'eye',17)}${done?'方案可行':'再看一次现象'}</b>
           <p>${esc(done?good():response)}</p></div>`
        if(hints.length){
          el('cue').lastElementChild.textContent=`提示 ${level}/${hints.length}`
          el('cue').disabled=level===hints.length||done
          tile('hints').innerHTML=level&&!done?`<div class="quest-hints" role="status">${hints.slice(0,level).map((t,i)=>`<p><b>${i+1}</b>${esc(t)}</p>`).join('')}</div>`:''
        }
        el('test').disabled=done
      }
      function display(){
        for(const [a,c] of controls.entries()){
          for(let j=0;j<c.labels.length;j++)el('set.'+a+'.'+j).setAttribute('aria-pressed',String(v[a]===j))
        }
        tile('art').innerHTML=figureFrame(picture(v,done),'放大装置与读数')
        const current=read(v)
        tile('meters').innerHTML=rows(current,pinned&&read(pinned))
        el('pin').lastElementChild.textContent=pinned?'取消对照':current.length?'固定读数':'记下设置'
        el('pin').setAttribute('aria-pressed',String(!!pinned))
        if(pinned){
          const changed=v.filter((value,j)=>value!==pinned[j]).length
          tile('baseline').innerHTML=`<div class="station-diff"><div>
            <b>对照组</b>${changed?'　改变了 '+changed+' 项':'　再改变一项观察差异'}</div>
            ${controls.map(({name},i)=>`<span class="${pinned[i]===v[i]?'':'changed'}">${esc(name)}　${esc(label(pinned,i))}</span>`).join('')}
            ${button('back','用这组设置'+icon('undo',14),'text')}</div>`
        }else tile('baseline').innerHTML=''
        feedback()
      }
      function handle(event){
        const control=event.target.closest('[data-station]')
        if(!control||control.disabled||!ctx.active())return
        const [key,a,b]=control.dataset.station.split('.')
        if(key==='test'){
          response=check(v)
          done=response===true
          if(done)ctx.complete(typeof pass==='function'?pass(v):pass,level>0)
          ctx.sound(done?'good':'bad')
          display()
          persist()
          const target=tile('result')
          if(target.getBoundingClientRect().bottom>innerHeight)target.scrollIntoView({block:'nearest'})
          return
        }
        if(key==='cue'){
          level=Math.min(level+1,hints.length)
          persist()
          feedback()
          tile('hints').scrollIntoView({block:'nearest'})
          return
        }
        if(key==='pin'){
          pinned=pinned?null:v.slice()
        }else{
          if(key==='set'){
            if(v[+a]===+b)return
            v[+a]=+b
          }else if(key==='back'&&pinned){
            v=pinned.slice()
          }else if(key==='reset'){
            v=initial()
            pinned=null
            if(done||ctx.done)level=0
          }else return
          done=false
          response=null
        }
        ctx.sound('tap')
        display()
        persist()
        if(key==='back')el('pin').focus({preventScroll:true})
      }
      function keydown(event){
        const current=event.target.closest('[data-axis]')
        if(!current||!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return
        const {children}=current
        const i=[...children].indexOf(event.target)
        if(i<0)return
        event.preventDefault()
        const last=children.length-1
        const k=event.key==='Home'?0:event.key==='End'?last:Math.min(last,Math.max(0,i+(event.key==='ArrowLeft'?-1:1)))
        children[k].focus({preventScroll:true})
        children[k].click()
      }
      root.addEventListener('click',handle)
      root.addEventListener('keydown',keydown)
      display()
      return ()=>{
        root.removeEventListener('click',handle)
        root.removeEventListener('keydown',keydown)
      }
    }
    mount.spec=spec
    return mount
  }
;
// quest-belt.js
'use strict'
;(() => {
  const {
    ink,
    gray,
    line,
    teal,
    brick,
    white,
    blue,
    pine,
    rep,
    crisp,
    g,
    p,
    f,
    r,
    t,
    label,
    l,
    dash,
    arrow,
    dot,
    o,
    dim,
  } = islandInk
  const fmt = (n) => String(+n.toFixed(2)).replace('-', '−')
  const svg = (title, body, h, w = 360) =>
    `<svg xmlns="http://www.w3.org/2000/svg" data-pxf="1" data-ink="scene" role="img" aria-label="${esc(title)}" viewBox="0 0 ${w} ${h}"><title>${esc(title)}</title>${body}</svg>`
  const plate = (title, body, h = 188) => `<div class="q-belt q-belt-plate">${svg(title, body, h)}</div>`

  // Along a fixed horizontal belt, with A the origin and right positive.
  // Model the first boundary the box actually hits. In particular a formal
  // solution x(tc) inside [0,L] may lie AFTER the box has already left at B.
  function crossing(v0, u, L = 6, mu = 0.2) {
    const a = Math.sign(u - v0) * mu * 10
    const tc = a ? (u - v0) / a : 0
    const xc = ((v0 + u) * tc) / 2
    const turn = u < 0 && v0 * v0 < -2 * a * L ? -v0 / a : null
    const edge = turn === null ? L : 0
    const first = u > 0 ? xc > L : turn === null || xc < 0
    const end = first
      ? edge === 0
        ? (-2 * v0) / a
        : (2 * L) / (v0 + Math.sqrt(v0 * v0 + 2 * a * L))
      : tc + (edge - xc) / u
    function sample(time) {
      const t = Math.min(end, Math.max(0, time))
      const s = Math.min(t, tc)
      const v = v0 + a * s
      const x = ((v0 + v) * s) / 2 + (t - s) * u
      // Relative velocity has one sign all the way to common speed.
      return { t, v, x, travel: u * t, slip: Math.abs(x - u * t), sliding: t < tc }
    }
    return { v0, u, L, a, tc, xc, turn, end, edge, first, sample }
  }
  const rig = (back, motor) => (back ? crossing(4, -motor) : crossing(1, motor))

  const observe = {
    title: '白尖和黄标，谁会跑在前面',
    lead: String.raw`木箱以 $1\ \mathrm{m/s}$ 向右滑上水平带，带面向右匀速运动，速度为 $3\ \mathrm{m/s}$。刚接触时，箱底的白色尖角正对着带上的黄标。`,
    figure: (i, done) => look(done),
    steps: [
      {
        prompt: '想象自己坐在黄标上。刚接触时，你看见木箱往哪边滑？',
        options: ['向左滑', '向右滑', '与黄标一起走'],
        feedback: [
          '黄标向右跑得更快。白尖落到它左边了。',
          '站在码头上确实看见箱子向右。现在你也在向右走，而且比箱子快。',
          '箱子和黄标只是起点重合。它们起初的速度一样吗？',
        ],
        hints: [
          '盯住带上的黄标。很短的一段时间里，谁向右走得更远？',
          '站在黄标上看，箱相对带的速度等于箱对地的速度减去带对地的速度。',
          String.raw`取向右为正，$v_{\text{箱对带}}=(1-3)\ \mathrm{m/s}$。先看结果的正负。`,
        ],
        why: String.raw`看半秒后的记录，黄标已领先。向右为正，箱相对带的初速度为 $-2\ \mathrm{m/s}$。滑动摩擦力阻碍接触面的相对滑动，所以带给箱子向右的力，能让箱子加速。`,
      },
    ],
  }
  const operate = {
    title: '给货站校准带速',
    lead: '速度的大小和方向都相同，才叫共速。选好带速后再放箱，每次试送中带速保持不变。',
    mount,
  }
  const discover = {
    title: '带跑得更快，箱子就更快吗',
    lead: String.raw`查看同一只箱子的试送记录。水平带长 $6\ \mathrm{m}$，箱子从 A 端以 $1\ \mathrm{m/s}$ 向右滑入。三次只改变向右的带速。`,
    figure: (i, done) => (i ? limitPlot(done) : marks(done)),
    steps: [
      {
        prompt: String.raw`带速为 $3\ \mathrm{m/s}$。第 $1\ \mathrm{s}$ 末，要判断箱子是否到达 B，应拿哪个量和带长比？`,
        options: [
          String.raw`箱子对地走的 $2\ \mathrm{m}$`,
          String.raw`黄标对地走的 $3\ \mathrm{m}$`,
          String.raw`箱子与黄标相距的 $1\ \mathrm{m}$`,
        ],
        feedback: [
          'B 固定在码头上。站在地面看箱子，才能判断它离 B 还有多远。',
          '黄标到了哪里，只能告诉你这段时间带面走了多远。',
          '这是这段时间的相对滑动路程。设想箱子已经跟带同速，间距不再变，箱子却仍在靠近出口。',
        ],
        hints: [
          '先分清谁在动。B 会跟着黄标一起跑吗？',
          '用同一个参照物确定箱子和 B 的位置。',
          '以地面上的 A 为原点，B 的坐标是带长，箱子的坐标看白尖的投影。',
        ],
        why: String.raw`箱子离 B 还差 $(6-2)\,\mathrm{m}=4\,\mathrm{m}$。这次箱子相对带只向一个方向滑，滑动路程等于两者对地位移之差的绝对值。求这段时间的摩擦热，就用这个 $1\,\mathrm{m}$。`,
      },
      {
        prompt: String.raw`带速 $5\ \mathrm{m/s}$ 时，箱子在 B 恰好共速。改为 $7\ \mathrm{m/s}$，箱子到 B 时的速率是多少？`,
        options: [
          String.raw`仍为 $5\ \mathrm{m/s}$`,
          String.raw`增至 $7\ \mathrm{m/s}$`,
          String.raw`大于 $5$，小于 $7\ \mathrm{m/s}$`,
        ],
        feedback: [
          '两次在到 B 之前都没有停止滑动，箱子的加速度和位移相同。',
          '带速是箱子要追上的速度。出口固定，留给箱子加速的距离有限。',
          '想让箱子在同样长的带上加速到更大的末速，需要更大的加速度。调高带速改变了哪一个力？',
        ],
        hints: [
          '两次试送的第一秒，箱速图线的斜率一样。升高带速时，压力变了吗？',
          String.raw`相对滑动时，滑动摩擦力的大小是 $\mu N$，与速度差的大小无关。`,
          String.raw`在 $5\ \mathrm{m/s}$ 那次到 B 之前，箱速始终小于两种带速。比较两次的加速度和起点。`,
        ],
        why: String.raw`两次滑动摩擦力相同，箱子沿同一条速度图线运动，相同时间走到 B。区别在于后一趟到 B 仍落后带面 $2\ \mathrm{m/s}$，这段带上没有共速点。`,
      },
    ],
  }
  const derive = {
    title: '从受力算出共速位置',
    lead: String.raw`换用长 $10\ \mathrm m$、向右匀速 $4\ \mathrm{m/s}$ 的水平带。$2\ \mathrm{kg}$ 木箱从左端以 $2\ \mathrm{m/s}$ 向右滑入，只受重力和带的接触力，动摩擦因数 $\mu=0.10$，$g=10\ \mathrm{m/s^2}$。`,
    figure: (i, done) => [forces, area, branches, slope][i](done),
    steps: [
      {
        prompt: '刚滑上时，箱子加速度的方向和大小是什么？',
        options: [
          String.raw`向右，$1\ \mathrm{m/s^2}$`,
          String.raw`向左，$1\ \mathrm{m/s^2}$`,
          String.raw`向右，$2\ \mathrm{m/s^2}$`,
        ],
        feedback: [
          '箱子比带慢，向右的滑动摩擦力使它加速。',
          '箱子对地向右，对带却向左滑。摩擦力阻碍的是后一种运动。',
          String.raw`$2\ \mathrm N$ 是摩擦力的大小。由牛顿第二定律，合力还要除以质量才得到加速度。`,
        ],
        hints: [
          '只画箱子。竖直方向没有加速度，支持力多大？',
          String.raw`$N=mg$，滑动摩擦力大小 $f=\mu N$。箱子正相对带往哪边滑？`,
          String.raw`水平方向只有摩擦力。用 $|a|=f/m$，再看它指向哪边。`,
        ],
        why: String.raw`取向右为正。竖直方向 $N=mg=20\,\mathrm N$，水平方向 $ma=\mu mg$，两边约去质量得 $a=\mu g=1\,\mathrm{m/s^2}$。如果箱子比带快，摩擦力和加速度都反向。`,
      },
      {
        prompt: '先假设带足够长。箱子从滑上到第一次共速，对地移动了多少米？',
        answer: 6,
        unit: 'm',
        feedback: '看箱速图线与时间轴围成的面积。带速乘时间会把箱子没赶上的那一块也算进去。',
        hints: [
          '先找到箱速线与带速线的交点。交点的横坐标告诉你加速了多久。',
          String.raw`记带速为 $u$。由 $u=v_0+at$ 得 $t_*=(u-v_0)/a$。`,
          String.raw`匀变速阶段的平均速度是 $\dfrac{v_0+u}{2}$，把它乘上 $t_*$。`,
        ],
        why: String.raw`箱速从 $2$ 增到 $4\ \mathrm{m/s}$，用时 $2\ \mathrm s$。梯形面积给出 $x_*=3\times2\,\mathrm m=6\,\mathrm m$。一般地，把 $t_*=(u-v_0)/a$ 代入 $x_*=\dfrac{v_0+u}{2}t_*$，可得 $u^2-v_0^2=2ax_*$。`,
      },
      {
        prompt: String.raw`箱子在 $6\ \mathrm m$ 处与带共速。余下 $4\ \mathrm m$ 怎么走？`,
        options: ['摩擦力为零，随带匀速', '摩擦力仍向右，继续加速', '摩擦力改向左，逐渐减速'],
        feedback: [
          '假设箱子随带匀速，所需水平合力正好为零。',
          '共速后接触面之间已经没有相对滑动，原来的滑动摩擦力不能沿用。',
          '两者此刻同速，带又没有减速。什么力会让箱子有向前滑的趋势？',
        ],
        hints: [
          '带速恒定，如果箱子跟着带走，它的加速度是多少？',
          '共速后要重新画受力图。重力和支持力有没有水平分量？',
          String.raw`先假设随带运动，求出所需静摩擦力 $f_{\text{需}}=ma_{\text{带}}$。`,
        ],
        why: String.raw`匀速只需要零合力，静摩擦力可以为零。余程用时 $\dfrac{4\,\mathrm m}{4\,\mathrm{m/s}}=1\,\mathrm s$，总计 $3\,\mathrm s$。若带长恰为 $6\,\mathrm m$ 就没有匀速段。更短则把实际带长代进匀变速公式求末速。`,
      },
      {
        prompt: '换成匀速上行的斜带，箱子放上时已与带同速。只受重力和带的接触力，能否随带走取决于什么？',
        options: [
          String.raw`最大静摩擦力能否达到 $mg\sin\theta$`,
          '只要共速，之后就不再需要摩擦力',
          String.raw`滑动摩擦力是否恰好等于 $mg\sin\theta$`,
        ],
        feedback: [
          '上行速度恒定时，静摩擦力需要沿带向上平衡重力的下滑分力。',
          '水平带上重力没有沿带分量。把带倾斜后，重力在沿带方向也有分量了。',
          '若能保持共速，接触面之间就没有相对滑动。此时要检查静摩擦力能不能满足需要。',
        ],
        hints: [
          '先假设箱子能跟带匀速上行，沿带合力应为多少？',
          String.raw`重力沿带向下的分量为 $mg\sin\theta$，哪一个力能平衡它？`,
          '所需静摩擦力的大小由运动状态确定，比较它和静摩擦力的上限。',
        ],
        why: String.raw`若 $f_{\mathrm{s,max}}\ge mg\sin\theta$，可随带匀速，实际静摩擦力为 $mg\sin\theta$。若上限不够，箱子会相对带向下滑。共速只是检查下一段受力的时刻。`,
      },
    ],
  }
  const guide = {
    title: '倒行的皮带能把箱子送回来吗',
    lead: String.raw`水平带 AB 长 $10\,\mathrm m$，上表面向左匀速 $2\,\mathrm{m/s}$。箱子从 A 向右以 $6\,\mathrm{m/s}$ 冲入，视为质点，只受重力和带的接触力，动摩擦因数 $\mu=0.20$，$g=10\,\mathrm{m/s^2}$。`,
    figure: (i, done) => [opposed, rest, returnPlot, shortBelt][i](done),
    steps: [
      {
        prompt: '下面哪个判断足以说明，箱子会在到达 B 之前折返？',
        options: [
          String.raw`从冲入到速度为零，箱子只走了 $9\,\mathrm m$`,
          String.raw`假设带足够长，共速时箱子离 A 只有 $8\,\mathrm m$`,
          '带面一直向左，箱子一定能退回来',
        ],
        feedback: [
          '向右走得最远时，箱子对地速度正好为零。此时它还在带上。',
          '这是可能的共速位置。箱子也许早已越过这个位置，在更右边冲出了带端。',
          '摩擦力向左可以减速，还得有足够长的带面才能让它停下来。',
        ],
        hints: [
          '想找最靠右的位置。箱子在哪个瞬间不再向右走？',
          String.raw`用地面作参照，向右为正。相对滑动时 $a=-\mu g$。`,
          String.raw`先用 $0-v_0^2=2ax_{\text{停}}$，再比较 $x_{\text{停}}$ 和 AB 的长度。`,
        ],
        why: String.raw`$a=-2\,\mathrm{m/s^2}$，经过 $3\,\mathrm s$ 箱速降为零，最远位置 $x_{\text{停}}=9\,\mathrm m$。它还差 $1\,\mathrm m$ 才到 B，可以继续分析回程。`,
      },
      {
        prompt: '箱子对地速度刚降到零的瞬间，带对箱子的摩擦力怎样？',
        options: ['仍向左', '瞬间为零', '立即改向右'],
        feedback: [
          '箱子对地静止的一瞬，带面仍在向左运动。',
          '要判断是否还有滑动，应比较箱子的速度和带面的速度。',
          '反向的是箱子对地的速度。箱子相对带面的速度也反向了吗？',
        ],
        hints: [
          '想象箱底刚停下，带上的黄标正在往哪边跑？',
          '用箱对地速度减去带对地速度，两个速度都要带符号。',
          String.raw`$v_{\text{箱对带}}=[0-(-2)]\,\mathrm{m/s}$。摩擦力阻碍相对滑动。`,
        ],
        why: String.raw`箱子仍相对带向右滑。它从向右减速到向左加速，摩擦力始终向左，直到共速。因此可以用同一个 $a=-2\,\mathrm{m/s^2}$ 跨过折返点。`,
      },
      {
        prompt: '从箱子在 A 端滑上带到它回到 A 端，共用多少秒？',
        answer: 8,
        unit: 's',
        feedback: '把每一段的起止速度和位置标出来。特别检查共速时箱子离 A 还有多远。',
        hints: [
          '折返点和共速点是两个位置。先求共速时刻，再算匀速回程。',
          String.raw`从滑上算起，共速前 $v=6-2t$，$x=6t-t^2$。各量用国际单位制。`,
          String.raw`令 $v=-2\,\mathrm{m/s}$，算出共速时刻和位置。剩下的距离除以带速大小，别漏掉前面已经用去的时间。`,
        ],
        why: String.raw`第 $4\,\mathrm s$ 末共速，此时 $x=6\times4-4^2=8$，单位为米。之后匀速返回还要 $8/2=4$ 秒，共用 $8\,\mathrm s$。时间轴上方的面积是去程位移。下方的面积取负，恰好抵消它。`,
      },
      {
        prompt: String.raw`检修把带长缩到 $8.5\,\mathrm m$，其余条件不变。现在箱子离带时的速率是多少？保留两位小数。`,
        answer: 1.41,
        unit: 'm/s',
        decimals: 2,
        feedback: '先判定从哪一端离开。位移公式如果有两个时间根，想想箱子在第二个时刻还在不在带上。',
        hints: [
          '重新比较新带长和原来向右能走的最远距离。',
          '若先到 B 就从 B 离开，之前始终受向左的滑动摩擦力。',
          String.raw`在最后接触的位置用 $v^2-v_0^2=2aL$，先看速度平方的单位。`,
        ],
        why: String.raw`$8.5<9$，箱子先从 B 冲出。$v=\sqrt{6^2-4\times8.5}\,\mathrm{m/s}\approx1.41\,\mathrm{m/s}$。若解位移方程，两根中只取较早的。较晚那根要求箱子越过 B 后仍被带拉回来。`,
      },
    ],
  }
  islandMissions['P04-3'] = {
    title: '潮汐货站',
    brief: '调好带速，让零件箱恰在出口与带共速。',
    intro: '风暴打乱了货站的调速器。第一批灯塔零件还在船上，得先用木箱试送，把交接速度校准。',
    observe,
    operate,
    discover,
    derive,
    guide,
  }

  // A tick at x is the fixed-ground coordinate, never the travel of the belt.
  const snapshots = []
  function look(done) {
    const i = done ? 1 : 0
    const at = rig(false, 3).sample(i / 2)
    if (!snapshots[i]) {
      const canvas = document.createElement('canvas')
      tidePort(canvas)(at.x, at.travel, at.t)
      snapshots[i] = canvas.toDataURL()
    }
    const scene = done ? '半秒后，白尖留在黄标左侧' : '箱底白尖与带上黄标刚好对齐'
    const readings = done
      ? [
          [at.x, '白尖', brick],
          [at.travel, '黄标', teal],
        ]
      : [
          [1, '箱速', brick],
          [3, '带速', teal],
        ]
    const body =
      t(48, 42, done ? '半秒后' : '刚接触', ink, 17) +
      l(95, 9, 95, 61, line, 1.5) +
      readings
        .map(([n, name, color], j) => {
          const y = 22 + 27 * j,
            x = 155,
            to = x + n * (done ? 85 : 43)
          return (
            t(119, y + 6, name, color, 16) +
            (j
              ? r(141, y - 5, 9, 10, '#ffb310') + r(143, y - 5, 5, 6, '#ffda4c')
              : f('M139 16H151L145 28Z', ink) + f('M142 18H148L145 24Z', white)) +
            arrow(x, y, to, y, color, 3, 10) +
            t(293, y + 6, fmt(n) + (done ? ' m' : ' m/s'), color, 17, 'start')
          )
        })
        .join('')
    const description = done
      ? '半秒内白尖向右走了 0.75 米，黄标向右走了 1.50 米'
      : '地面看到木箱向右每秒 1 米，带面向右每秒 3 米'
    const image = `<image href="${snapshots[i]}" width="384" height="154" style="image-rendering:pixelated"/>`
    return `<div class="q-belt q-belt-plate">${svg(scene + '。' + description, image + g(0, 154, body), 226, 384)}</div>`
  }

  let sprite = ''
  function crate(x, y, k = 1) {
    if (!sprite) box((...a) => (sprite += r(...a)), 0, 0)
    return g(x, y, crisp(sprite), 0, k)
  }
  function rail(x, y, w) {
    const n = Math.max(2, Math.round(w / 17))
    return crisp(
      r(x, y, w, 18, ink) +
        r(x, y + 3, w, 11, '#416477') +
        rep(n - 1, (i) => {
          const u = x + ((i + 1) * w) / n
          return inkMachines.wheel(u, y + 9, 5.5) + r(u - 4, y + 1, 8, 2, '#90d0be')
        }) +
        inkMachines.wheel(x, y + 9, 9, 'ochre') +
        inkMachines.wheel(x + w, y + 9, 9, 'ochre')
    )
  }
  function marks(done) {
    const q = rig(false, 3).sample(1)
    const start = 31,
      w = 294,
      k = w / 6,
      x = start + q.x * k,
      u = start + q.travel * k
    const span = (a, b, y, text, color) => dim(a, y, b, y, color) + t(221, y + 5, text, color, 14.5, 'start')
    return plate(
      done
        ? '放箱一秒后，白尖走了 2 米，离 B 还有 4 米。黄标已经向右走了 3 米。'
        : '试送一秒时，箱底白尖在 2 米处，黄标在 3 米处。A 和 B 固定在地面上。',
      rail(start, 64, w) +
        crate(x, 64) +
        t(start, 48, 'A', ink, 17) +
        t(start + w, 48, 'B', ink, 17) +
        t(180, 20, '带速 3 m/s · 放箱 1 s 后', ink, 15) +
        r(u - 4, 64, 8, 5, '#ffc02b') +
        r(u - 2, 64, 4, 3, '#fffbc3') +
        dash(x, 68, x, 157, '#ad674e', 1.5) +
        dash(u, 72, u, 185, teal, 1.5) +
        rep(
          7,
          (i) =>
            l(start + i * k, 83, start + i * k, 89, gray, 1.3) +
            label(start + i * k, 104, i === 6 ? '6 m' : String(i), ink, 14)
        ) +
        span(start, x, 125, '白尖走了 2 m', done ? brick : ink) +
        span(start, u, 152, '黄标走了 3 m', teal) +
        span(x, u, 179, '两者相距 1 m', blue) +
        (done ? dim(x, 28, start + w, 28, brick) + label(234, 49, '还差 4 m', brick, 15) : ''),
      198
    )
  }
  function limitPlot(done) {
    function run(j) {
      const m = rig(false, j ? 7 : 5)
      const x = (t) => 34 + 48 * t,
        y = (v) => 154 - 15 * v
      const b = !j || done ? 2 : 1
      return (
        t(89, 21, `带速 ${m.u} m/s`, teal, 15) +
        rep(3, (i) => {
          const v = 3 + i * 2
          return dash(x(0), y(v), x(2), y(v), line, 1) + t(24, y(v) + 5, String(v), gray, 14, 'end')
        }) +
        t(24, y(1) + 5, '1', gray, 14, 'end') +
        arrow(x(0), y(0), 164, y(0), ink, 1.4, 7) +
        arrow(x(0), y(0), x(0), 29, ink, 1.4, 7) +
        t(26, y(0) + 13, '0', gray, 14, 'end') +
        t(45, 41, 'v (m/s)', ink, 14, 'start') +
        t(173, 174, 't (s)', ink, 14, 'end') +
        dash(x(0), y(m.u), x(2.2), y(m.u), teal, 2.3, '6 3') +
        rep(b, (i) => dash(x(i + 1), y(0), x(i + 1), y(m.sample(i + 1).v), line, 1.5)) +
        rep(2, (i) => t(x(i + 1), 171, String(i + 1), gray, 14)) +
        l(x(0), y(1), x(b), y(m.sample(b).v), brick, 2.8) +
        rep(b + 1, (i) => o(x(i), y(m.sample(i).v), 3.5, brick, white, 1)) +
        t(66, 143, '箱速', brick, 14) +
        (b === 1 ? t(133, 95, '？', brick, 23) : '')
      )
    }
    return plate(
      done
        ? '两次箱速线相同，第 2 秒末都达到 5 米每秒。'
        : '带速为 5 和 7 米每秒时的箱速。第一秒两条箱速线相同。',
      run(0) + l(180, 12, 180, 174, line, 1.4) + g(180, 0, run(1)),
      184
    )
  }

  function forces(done) {
    const cx = 257,
      cy = 94
    return plate(
      done
        ? '箱子竖直方向二力平衡，水平滑动摩擦力向右。力箭头只标方向。'
        : '木箱以每秒 2 米向右滑上每秒 4 米的带面。把木箱单独拿出来分析受力。',
      t(87, 22, '地面看速度', ink, 15) +
        rail(21, 113, 133) +
        crate(49, 113, 1.12) +
        arrow(49, 65, 85, 65, brick, 2.6) +
        t(64, 55, '箱 2 m/s', brick, 15) +
        arrow(49, 145, 121, 145, teal, 2.6) +
        t(82, 165, '带 4 m/s', teal, 15) +
        dash(173, 16, 173, 171, line) +
        t(265, 22, '隔离木箱', ink, 15) +
        (done
          ? arrow(cx, cy, cx, 38, teal) +
            t(cx + 12, 45, 'N', teal, 16, 'start') +
            arrow(cx, cy, cx, 150, ink) +
            t(cx + 12, 151, 'mg', ink, 16, 'start') +
            arrow(cx, cy, 306, cy, brick) +
            t(304, 80, '摩擦力', brick, 15) +
            dot(cx, cy, 4, ink) +
            t(266, 177, '力箭头只标方向', gray, 13.5)
          : crate(cx, 116, 1.55) + t(cx, 144, '2 kg', ink, 16) + t(cx, 167, 'μ = 0.10', gray, 15))
    )
  }

  function area(done) {
    const x = 48,
      b = 285,
      bottom = 150
    return plate(
      done
        ? '箱速与时间轴之间的梯形分成两部分，分别对应四米和二米，位移总计六米。'
        : '箱速从每秒 2 米均匀增加到带速每秒 4 米，求这段时间内的位移。',
      t(13, 21, 'v (m/s)', ink, 15, 'start') +
        (done ? r(x, 100, b - x, 50, '#fbdfa4') + f(`M${x} 100 L${b} 50 V100Z`, '#ffc58a') : '') +
        dash(x, 100, b, 100, gray, 1.2) +
        dash(x, 50, 322, 50, teal, 2.4, '6 4') +
        t(112, 43, '带速', teal, 15) +
        arrow(x, bottom, 334, bottom, ink, 1.6) +
        arrow(x, 155, x, 29, ink, 1.6) +
        t(324, 173, 't (s)', ink, 14) +
        rep(3, (i) => t(32, bottom - i * 50 + 5, String(i * 2), ink, 15)) +
        dash(b, 50, b, bottom, gray, 1.2) +
        l(x, 100, b, 50, brick, 3) +
        dot(b, 50, 4, brick) +
        label(129, 69, '箱速', brick, 15) +
        t(b, 171, done ? '2' : '?', brick, 16) +
        (done
          ? t(162, 131, '4 m', ink, 16) + t(245, 88, '2 m', ink, 15)
          : t(168, 131, '对地位移？', gray, 16))
    )
  }
  function branches(done) {
    const A = 31,
      k = 29.6,
      x = A + 6 * k,
      B = A + 10 * k
    if (!done)
      return plate(
        '木箱在 6 米处共速，剩余 4 米。判断木箱后续的受力和运动。',
        t(A, 79, 'A', ink, 16) +
          t(B, 79, 'B', ink, 16) +
          rail(A, 97, B - A) +
          crate(x, 97, 1.2) +
          t(x, 28, '此刻与带同速', teal, 16) +
          arrow(x + 29, 70, B - 12, 70, teal) +
          t(281, 56, '4 m/s', teal, 15) +
          dim(A, 138, x, 138, brick) +
          dim(x, 138, B, 138, teal) +
          t((x + A) / 2, 162, '已走 6 m', brick, 16) +
          t((x + B) / 2, 162, '还剩 4 m', teal, 16)
      )
    const x0 = 21,
      k0 = 19
    return plate(
      '同样的上带速度、带速和摩擦因数。4 米先到出口，6 米恰好共速，10 米先共速再匀速。',
      t(x0 + 6 * k0, 20, '共速需要 6 m', teal, 15) +
        rep(3, (i) => {
          const y = 54 + i * 58,
            n = [4, 6, 10][i],
            u = x0 + n * k0
          return (
            rail(x0, y, n * k0) +
            crate(u, y, 0.78) +
            label(237, y - 4, `带长 ${n} m`, ink, 14, 'start') +
            t(237, y + 17, ['离带时仍在滑', '恰在出口共速', '先共速再匀速'][i], i ? teal : brick, 15, 'start')
          )
        }) +
        dash(x0 + 6 * k0, 24, x0 + 6 * k0, 193, teal, 1.7, '4 3'),
      202
    )
  }
  function slope(done) {
    const angle = 26,
      k = (angle * Math.PI) / 180,
      z = 57,
      s = Math.sin(k),
      c = Math.cos(k)
    const x = 257,
      y = 93
    const ux = x - z * c * s,
      uy = y - z * c * c,
      vx = x + z * s * c,
      vy = y - z * s * s
    return plate(
      done
        ? '若匀速随带上行，支持力与向上的静摩擦力的合力恰好平衡重力。'
        : '向右上方匀速运动的倾斜传送带，物体初始与带同速。判断保持共速的条件。',
      g(24, 141, rail(0, 0, 155) + crate(56, 0, 1.1) + arrow(86, -14, 149, -14, teal, 2.5), -angle) +
        t(100, 46, '匀速上行', teal, 16) +
        dash(31, 157, 176, 157, gray, 1.4) +
        islandInk.arc(31, 157, 57, -angle, 0) +
        t(106, 147, 'θ', ink, 17) +
        dash(193, 18, 193, 170, line) +
        t(275, 21, '若保持共速', ink, 15) +
        dash(208, y + (49 * s) / c, 326, y - (69 * s) / c, gray, 1.2) +
        arrow(x, y, ux, uy, teal) +
        t(219, 40, 'N', teal, 16) +
        (done
          ? dash(vx, vy, x, y - z, gray, 1.1) +
            dash(ux, uy, x, y - z, gray, 1.1) +
            arrow(x, y, vx, vy, brick) +
            t(311, 59, '静摩擦', brick, 14.5)
          : t(292, 53, '还需什么力？', gray, 14.5)) +
        arrow(x, y, x, y + z, ink) +
        dot(x, y, 4, ink) +
        t(x + 12, y + z, 'mg', ink, 16, 'start')
    )
  }
  const left = 35,
    span = 290
  function opposed(done) {
    const x = done ? left + span * 0.9 : left
    return plate(
      done
        ? '箱子从 A 向右走到 9 米处速度减为零，B 在 10 米处。'
        : '带向左每秒 2 米。箱子从左端以每秒 6 米向右滑入。先判断能否折返。',
      rail(left, 100, span) +
        crate(x, 100, 1.1) +
        (done
          ? dim(left, 44, x, 44, brick) +
            t((x + left) / 2, 32, '向右 9 m', brick, 16) +
            t(x, 32, 'v = 0', brick, 16)
          : arrow(x, 46, 215, 46, brick, 2.7) + t(128, 34, '箱 6 m/s', brick, 16)) +
        arrow(218, 83, 158, 83, teal, 2.6) +
        t(190, 69, '带 2 m/s', teal, 15) +
        dim(left, 141, left + span, 141) +
        t(left, 164, 'A', ink, 16) +
        t(left + span, 164, 'B', ink, 16) +
        t(180, 164, '10 m', ink, 16)
    )
  }
  function rest(done) {
    return plate(
      done ? '箱子相对带面仍向右滑，滑动摩擦力继续向左。' : '折返的一瞬木箱对地静止，皮带仍向左运动。',
      t(180, 22, '折返的一瞬', ink, 16) +
        rail(38, 88, 284) +
        crate(176, 88, 1.25) +
        t(224, 70, '箱速 0', brick, 16, 'start') +
        (done ? arrow(149, 68, 96, 68, brick) + t(113, 56, '摩擦力', brick, 15) : '') +
        arrow(176, 130, 106, 130, teal) +
        t(95, 135, '带对地', teal, 15, 'end') +
        t(189, 135, '−2 m/s', teal, 15, 'start') +
        t(95, 171, '箱对带', blue, 15, 'end') +
        (done
          ? arrow(176, 166, 246, 166, blue) + t(257, 171, '+2 m/s', blue, 15, 'start')
          : t(176, 170, '？', blue, 16))
    )
  }
  function returnPlot(done) {
    const m = crossing(6, -2, 10)
    const x = (t) => 42 + t * 33,
      y = (v) => 129 - v * 15
    const corner = x(m.tc),
      end = x(m.end),
      turn = x(m.turn),
      out = y(m.u)
    return plate(
      done
        ? '箱速在 3 秒时为零，4 秒时达到负 2 米每秒，随后保持匀速至第 8 秒末回到 A。'
        : '前三秒箱速由每秒 6 米减到零，图线到达时间轴。补全之后的图线。',
      (done
        ? f(`M42 39 L${turn} 129 H42Z`, '#ffda9b') +
          f(`M${turn} 129 L${corner} ${out} H${end} V129Z`, '#b4e7db')
        : '') +
        t(13, 20, 'v (m/s)', ink, 15, 'start') +
        arrow(42, 176, 42, 27, ink, 1.5) +
        arrow(37, 129, 338, 129, ink, 1.5) +
        t(28, 44, '6', ink, 15) +
        t(27, 132, '0', ink, 15) +
        t(24, 164, '−2', ink, 15) +
        t(338, 90, 't (s)', ink, 15, 'end') +
        dash(42, out, 326, out, teal, 2.3, '6 3') +
        t(81, 185, '带速', teal, 15) +
        t(137, 70, '箱速', brick, 15) +
        t(turn + 5, 118, '3', ink, 15) +
        (done
          ? dash(corner, 129, corner, out, gray, 1.2) +
            dash(end, 129, end, out, gray, 1.2) +
            p(`M42 39 L${corner} ${out} H${end}`, brick, 3) +
            t(corner, 116, '4', ink, 15) +
            t(end, 116, '8', ink, 15) +
            t(77, 111, '9 m', brick, 15) +
            t(244, 150, '−9 m', pine, 15)
          : l(42, 39, turn, 129, brick, 3) + t(210, 151, '？', brick, 21)),
      195
    )
  }
  function shortBelt(done) {
    const L = 8.5,
      at = left + (span * L) / 10,
      x = left + span * 0.9
    if (!done)
      return plate(
        '只把 B 向左移，带长从 10 米变为 8.5 米。其他条件不变。',
        t(18, 30, '原传送带', gray, 15, 'start') +
          rail(left, 48, span) +
          t(322, 30, '10 m', gray, 15, 'end') +
          dash(x, 68, x, 161, gray) +
          t(333, 108, '9 m', gray, 15, 'end') +
          t(67, 108, '拆短后', ink, 15, 'start') +
          rail(left, 129, at - left) +
          crate(left, 129, 0.86) +
          dim(left, 162, at, 162, teal) +
          t(left, 182, 'A', ink, 15) +
          t(at, 182, 'B', ink, 15) +
          t(161, 182, '8.5 m', teal, 15),
        192
      )
    const m = crossing(6, -2, L),
      X = (t) => 53 + 53 * t,
      y = (x) => 169 - 14 * x
    const a = X(m.end),
      b = X(6 - m.end)
    return plate(
      '短带在第一次达到 8.5 米时结束，虚线为假设带足够长时的延长图线。第二个时间根不适用。',
      t(14, 19, 'x (m)', ink, 15, 'start') +
        arrow(53, 171, 53, 25, ink, 1.6) +
        arrow(48, 169, 336, 169, ink, 1.6) +
        t(332, 190, 't (s)', ink, 14, 'end') +
        dash(53, y(L), 320, y(L), gray, 1.2) +
        t(42, y(L) + 5, '8.5', gray, 15, 'end') +
        t(41, 175, '0', gray, 15, 'end') +
        p(`M53 169 Q${X(2)} ${y(12)} ${X(4)} ${y(8)} l53 28`, gray, 2, 'none', '4 4') +
        p(`M53 169 Q${X(m.end / 2)} ${y(3 * m.end)} ${a} ${y(L)}`, brick, 3) +
        dot(a, y(L), 4, brick) +
        o(b, y(L), 4, white, gray, 1.3) +
        t(a - 22, 32, '实际离带', brick, 15) +
        t(b + 29, 32, '舍去此根', gray, 15) +
        dash(a, y(L) + 6, a, 169, brick) +
        dash(b, y(L) + 6, b, 169, gray) +
        t(a, 189, fmt(m.end), brick, 14) +
        t(b, 189, fmt(6 - m.end), gray, 14) +
        label(210, 127, '虚线假设带足够长', gray, 14),
      199
    )
  }

  function meter() {
    return svg(
      '固定在地面的刻度。A 为零点，B 在 6 米处，白色指针标记箱底中心。',
      r(0, 0, 384, 38, '#14263b') +
        rep(13, (i) => {
          const x = 36 + 26 * i
          return (
            l(x, 1, x, i % 2 ? 4 : 9, '#98bec7', 1.35) +
            (i % 2 ? '' : t(x, 29, i === 0 ? 'A·0 m' : i === 12 ? 'B·6 m' : String(i / 2), '#e9f4eb', 16))
          )
        }) +
        `<path data-qb="pointer" d="M-6 7L0 0L6 7Z" fill="#fffde6"/>`,
      38,
      384
    )
  }

  // Velocity is linear and position quadratic during sliding. A quadratic
  // Bezier whose horizontal control point is at half-time is exact here.
  function plot(m, position) {
    const Y = 156,
      H = 116,
      W = 264
    const X = (t) => 45 + (W * t) / m.end
    const max = position ? m.L : Math.max(m.v0, m.u)
    const min = position ? 0 : Math.min(0, m.u)
    const y = (v) => Y - (H * (v - min)) / (max - min)
    const at = m.sample(Math.min(m.tc, m.end))
    const zero = y(0),
      bend = X(at.t),
      right = X(m.end)
    const path = position
      ? `M45 ${zero} Q${X(at.t / 2)} ${y((m.v0 * at.t) / 2)} ${bend} ${y(at.x)} L${right} ${y(m.edge)}`
      : `M45 ${y(m.v0)} L${bend} ${y(at.v)} H${right}`
    const ticks = position ? [0, 2, 4, 6] : [...new Set([0, m.v0, m.u])]
    const times = Array.from({ length: Math.ceil(m.end) }, (_, i) => i).filter((i) => right - X(i) > 37)
    const section = position ? '' : `<path data-qb="shade" fill="#ffdc8c" opacity=".78"/>`
    const legend = position
      ? t(12, 23, 'x (m)', ink, 16, 'start') + t(329, 23, '箱子离 A 的距离', ink, 15, 'end')
      : t(12, 23, 'v (m/s)', ink, 16, 'start') +
        l(126, 18, 150, 18, brick, 3) +
        t(159, 23, '箱速', brick, 15, 'start') +
        dash(213, 18, 237, 18, teal, 2.6, '6 3') +
        t(246, 23, '带速', teal, 15, 'start')
    return {
      html: svg(
        position
          ? '木箱的位置随时间的变化。横轴为时间，纵轴为到 A 的距离。'
          : '箱速和带速随时间变化的图线。已扫过的两线之间的面积是相对滑动路程。',
        legend +
          ticks
            .map(
              (v) =>
                dash(45, y(v), right, y(v), line, 1.2) +
                t(33, y(v) + (v === 0 && min === 0 ? 17 : 5), fmt(v), ink, 14, 'end')
            )
            .join('') +
          [...times, m.end]
            .map(
              (n) =>
                dash(X(n), Y, X(n), 40, line, 1.2) +
                (n === 0 && min === 0 ? '' : t(X(n), 180, fmt(n), ink, 14))
            )
            .join('') +
          section +
          arrow(45, 160, 45, 29, ink, 1.5) +
          arrow(39, zero, 339, zero, ink, 1.5) +
          t(346, zero + 5, 't (s)', ink, 14, 'start') +
          (position ? '' : dash(45, y(m.u), right, y(m.u), teal, 4.6, '7 4')) +
          p(path, brick, 2.6) +
          `<path data-qb="cursor" stroke="${ink}" stroke-dasharray="3 3" stroke-width="1.5"/><circle data-qb="dot" r="4.5" fill="${brick}" stroke="white" stroke-width="1.6"/>`,
        192,
        384
      ),
      draw(q, state) {
        const x = X(state.t)
        q('cursor').setAttribute('d', `M${x} 40V156`)
        q('dot').setAttribute('cx', x)
        q('dot').setAttribute('cy', y(position ? state.x : state.v))
        if (!position)
          q('shade').setAttribute('d', `M45 ${y(m.u)} H${Math.min(x, bend)} V${y(state.v)} L45 ${y(m.v0)}Z`)
      },
    }
  }

  const tips = [
    [
      '到 B 时若箱子仍比带慢，说明带速太大。若箱子早早跟上了，试着提高带速。',
      String.raw`箱子比带慢时，向右的滑动摩擦力使它加速。$ma=\mu mg$，所以 $a=2\,\mathrm{m/s^2}$。`,
      String.raw`记带速为 $u$。恰在 B 追上，箱子就要一直加速到 B。把 $v_0=1\,\mathrm{m/s}$ 和 $L=6\,\mathrm m$ 代入 $u^2=v_0^2+2aL$。`,
    ],
    [
      '先找最靠右的位置。箱子停下时，带还在向左，所以箱子还能向左加速。',
      String.raw`始终取向右为正。停下前 $a=-2\,\mathrm{m/s^2}$，由 $0-v_0^2=2ax$ 求出最远位置。`,
      String.raw`箱子在距 A 端 $4\,\mathrm m$ 处折返。回程向左加速 $1\,\mathrm m$ 后要与带同速，用 $u^2=2|a|\times1\,\mathrm m$ 求带速大小。`,
    ],
  ]
  function verdict(m) {
    if (m.u > 0) {
      if (m.first)
        return [
          false,
          '到 B 时还在滑',
          String.raw`箱速只有 $${fmt(m.sample(m.end).v)}\,\mathrm{m/s}$，没追上 $${m.u}\,\mathrm{m/s}$ 的带面。带长不变，试着降低带速。`,
        ]
      if (m.tc === m.end)
        return [
          true,
          '交接成功',
          String.raw`用时 $2\,\mathrm s$，箱速刚好从 $1$ 增至 $5\,\mathrm{m/s}$。打开速度图，看看两条线在哪里相遇。`,
        ]
      if (m.tc === 0)
        return [
          false,
          '刚入带就已共速',
          '箱和带从一开始就一样快，全程都没有滑动。提高带速，给箱子留出追赶的过程。',
        ]
      return [
        false,
        '共速太早',
        String.raw`距 A 端 $${fmt(m.xc)}\,\mathrm m$ 就已共速，还剩 $${fmt(m.L - m.xc)}\,\mathrm m$ 匀速路程。调高带速，让箱子多追一段。`,
      ]
    }
    if (m.first)
      return [
        false,
        '回到 A 还在滑',
        String.raw`箱子折返后，回到 A 时速率只有 $4\,\mathrm{m/s}$，比带慢。把向左的带速调小，留出匀速段。`,
      ]
    if (m.tc === m.end)
      return [false, '回到 A 才共速', '回程用完了全部距离才追上带面。降低带速，让箱子更早转为匀速。']
    if (m.xc === 3)
      return [
        true,
        '回收成功',
        String.raw`箱子在 $4\,\mathrm m$ 处折返，在 $3\,\mathrm m$ 处与带共速，再匀速回到 A。折返时摩擦力仍向左。`,
      ]
    return [
      false,
      m.xc > 3 ? '回程共速太早' : '回程共速太晚',
      String.raw`最后 $${fmt(m.xc)}\,\mathrm m$ 匀速。${m.xc > 3 ? '调大' : '调小'}向左的带速，让箱子在折返后${m.xc > 3 ? '多' : '少'}加速一段。`,
    ]
  }
  function mount(root, ctx) {
    const saved = ctx.saved
    const read = (n, max, defaultValue) => (Number.isInteger(n) && n >= 1 && n <= max ? n : defaultValue)
    const motors = [read(saved?.forward, 7, 3), read(saved?.reverse, 7, 4)]
    // A finished calibration can be retried without its previous worked
    // setting or hints. Keep unfinished trials intact across reloads.
    if (ctx.done && motors[0] === 5) motors[0] = 3
    const hints = [ctx.done ? 0 : read(saved?.hint, 3, 0), read(saved?.extraHint, 3, 0)]
    let order = saved?.back === true ? 1 : 0
    let m,
      time = 0,
      frame = 0,
      begun = false,
      finished = false,
      credited = false,
      chart = null
    const btn = (id, label, extra = '') => `<button type="button" data-qb="${id}" ${extra}>${label}</button>`
    root.innerHTML = `<div class="q-belt q-belt-console">
      <div class="qb-layout">
        <div class="qb-main">
          <div data-qb="scene">
            <canvas role="img" aria-label="水平传送带与木箱，按箱底白尖读取位置"></canvas>
            ${meter()}
          </div>
          <div data-qb="plot" hidden></div>
          <div class="qb-readings">
            ${[
              ['t', '时间'],
              ['x', '距 A'],
              ['v', '箱速'],
              ['force', '接触状态'],
            ]
              .map(([k, name]) => `<div><span>${name}</span><b data-qb="${k}"></b></div>`)
              .join('')}
          </div>
        </div>
        <div class="qb-controls">
          <div class="qb-orders" role="group" aria-label="选择试送任务">
            ${btn('forward', '正向交货')}${btn('back', '反向加练')}
          </div>
          <div class="qb-goal" data-qb="goal"></div>
          <div class="qb-drive">
            <div class="qb-speed"><span data-qb="direction"></span><output data-qb="motor"></output></div>
            <div class="qb-line">
              ${btn('less', '−', 'aria-label="减小带速"')}
              <input type="range" aria-label="带速大小" min="1" max="7" step="1" data-qb="setting">
              ${btn('more', '＋', 'aria-label="增大带速"')}
            </div>
          </div>
          <div class="qb-actions">
            ${btn('launch', '放箱')}${btn('skip', '直接验收')}${btn('hint', '看提示')}
          </div>
          <div data-qb="result" role="status"></div>
          <div class="qb-hints" data-qb="hints" aria-live="polite" hidden></div>
        </div>
          <div class="qb-review" data-qb="review" hidden>
            <div class="qb-seek">
              ${btn('zero', '起点')}
              <input type="range" aria-label="回看运动时刻" min="0" max="1000" step="1" value="0" data-qb="seek">
              ${btn('end', '到端')}
            </div>
            <div class="qb-views" data-qb="views" role="group" aria-label="切换记录图" hidden>
              ${btn('port', '货站')}${btn('velocity', '速度图')}${btn('position', '位置图')}
            </div>
            <div class="qb-moments" data-qb="moments" hidden>
              ${btn('turn', '看折返')}${btn('sync', '看共速')}
              <span data-qb="note"></span>
            </div>
            <details class="qb-heat" data-qb="heat" hidden>
              <summary>看懂阴影，算摩擦热</summary>
              <p>${String.raw`看很短的一小段时间。两条线的高度差是相对速率 $|v-u|$，乘以这段时间，就得到这段的相对滑动路程。把这些小块面积加起来，就是阴影面积。`}</p>
              <p data-qb="heat-example"></p>
            </details>
          </div>
      </div>
    </div>`
    const ui = root.querySelector('.q-belt')
    const q = (name) => ui.querySelector(`[data-qb="${name}"]`)
    const write = (name, value) => {
      const el = q(name)
      if (el.textContent !== value) el.textContent = value
    }
    const hide = (name, value) => {
      const el = q(name)
      if (el.hidden !== value) el.hidden = value
    }
    const press = (name, flag) => q(name).setAttribute('aria-pressed', String(flag))
    const paint = tidePort(ui.querySelector('canvas'))
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const reduced = () => ctx.reduced || reduce.matches
    const save = () =>
      ctx.save({ forward: motors[0], reverse: motors[1], back: !!order, hint: hints[0], extraHint: hints[1] })
    function draw() {
      const at = m.sample(time)
      if (chart) chart.draw(q, at)
      else {
        paint(at.x, at.travel, at.t, m.u < 0, at.t === m.end ? verdict(m)[0] : null)
        q('pointer').setAttribute('transform', `translate(${36 + 52 * at.x} 0)`)
      }
      write('t', at.t.toFixed(2) + ' s')
      write('x', at.x.toFixed(2) + ' m')
      write('v', fmt(at.v) + ' m/s')
      write(
        'force',
        at.sliding
          ? m.a > 0
            ? '摩擦向右'
            : '摩擦向左'
          : time === m.end && time === m.tc
            ? '恰共速'
            : '摩擦为零'
      )
      q('seek').value = Math.round((at.t / m.end) * 1000)
      q('seek').setAttribute(
        'aria-valuetext',
        at.t.toFixed(2) +
          ' 秒，距 A 端 ' +
          at.x.toFixed(2) +
          ' 米，箱速 ' +
          fmt(at.v) +
          ' 米每秒，' +
          q('force').textContent
      )
      if (finished)
        write(
          'note',
          chart && q('velocity').getAttribute('aria-pressed') === 'true'
            ? '相对滑动 ' + fmt(at.slip) + ' m'
            : at.t === m.turn
              ? '速度为零，仍有摩擦'
              : at.sliding
                ? '仍有相对滑动'
                : at.t === m.tc
                  ? '刚好共速'
                  : '随带匀速'
        )
    }
    function view(key) {
      for (const name of ['port', 'position', 'velocity']) press(name, key === name)
      chart = key === 'port' ? null : plot(m, key === 'position')
      hide('heat', key !== 'velocity')
      if (key === 'velocity') {
        const slip = m.sample(m.end).slip
        q('heat-example').innerHTML = slip
          ? String.raw`以全程为例，相对滑动路程为 $${fmt(slip)}\,\mathrm m$。若箱子质量为 $1\,\mathrm{kg}$，滑动摩擦力为 $2\,\mathrm N$，所以 $Q=\mu mg s_{\text{相对}}=${fmt(2 * slip)}\,\mathrm J$。`
          : '这次箱子从开始就跟带匀速运动，图线完全重合，没有滑动摩擦生热。'
      }
      hide('scene', !!chart)
      hide('plot', !chart)
      q('plot').innerHTML = chart?.html || ''
      draw()
    }
    function buttons() {
      write(
        'launch',
        reduced()
          ? time === m.end
            ? '重置试送'
            : '放箱验收'
          : frame
            ? '暂停'
            : time === m.end
              ? '重播'
              : begun
                ? '继续'
                : '放箱'
      )
      hide('skip', reduced() || time === m.end)
      write('skip', begun ? '跳到带端' : '直接验收')
      hide('review', !begun)
      hide('views', !finished)
      hide('moments', !finished)
      hide('turn', m.turn === null)
      hide('sync', m.first || m.tc === 0 || m.tc === m.end)
    }
    function stop() {
      cancelAnimationFrame(frame)
      frame = 0
    }
    function feedback() {
      if (finished) return
      finished = true
      const [ok, title, explain] = verdict(m)
      q('result').className = ok ? 'qb-success' : 'qb-again'
      q('result').innerHTML =
        `<b>${title}</b><p>${explain}${ok && order && !credited && !ctx.done ? ' 切回正向交货，完成主任务。' : ''}</p>`
      ctx.sound(ok ? 'good' : 'bad')
      if (ok && !order && !credited) {
        credited = true
        save()
        ctx.complete('正向交货验收通过。木箱第一次与带共速，恰好到达 B 端。', !!hints[0])
      }
    }
    function seek(t) {
      stop()
      time = t
      begun = true
      if (time === m.end) feedback()
      buttons()
      draw()
    }
    function launch() {
      if (frame) {
        ctx.sound('tap')
        stop()
        buttons()
        return
      }
      if (reduced()) {
        if (time !== m.end) return seek(m.end)
        ctx.sound('tap')
        reset()
        return
      }
      if (time === m.end) time = 0
      const start = performance.now(),
        from = time
      begun = true
      function tick(now) {
        if (!ui.isConnected || !ctx.active()) return stop()
        if (document.hidden || reduced()) {
          stop()
          buttons()
          return
        }
        time = from + Math.max(0, now - start) / 1000
        if (time >= m.end) return seek(m.end)
        draw()
        frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
      buttons()
      ctx.sound('start')
    }
    function showHints() {
      const n = hints[order]
      write('hint', ['看提示', '再提示', '看列式', '收起提示'][n])
      q('hints').innerHTML = tips[order]
        .slice(0, n)
        .map((s) => `<p>${s}</p>`)
        .join('')
      hide('hints', !n)
    }
    function reset() {
      stop()
      q('heat').open = false
      time = 0
      begun = finished = false
      const motor = motors[order]
      m = rig(order, motor)
      q('setting').value = motor
      q('setting').setAttribute('aria-valuetext', `向${order ? '左' : '右'} ${motor} 米每秒`)
      write('direction', order ? '带面向左 ←' : '带面向右 →')
      write('motor', motor + ' m/s')
      q('less').disabled = motor === 1
      q('more').disabled = motor === 7
      q('result').className = ''
      q('result').textContent = ''
      view('port')
      buttons()
    }
    function select(n) {
      order = n
      press('forward', !order)
      press('back', !!order)
      q('goal').innerHTML =
        `<b>${order ? '回程恰从中点开始匀速，退回 A 端。' : '让木箱恰在 B 端第一次与带共速。'}</b>
        <p>${String.raw`木箱从 A 端以 $${order ? 4 : 1}\,\mathrm{m/s}$ 向右滑上水平带。带长 $6\,\mathrm m$，动摩擦因数 $\mu=0.20$，$g=10\,\mathrm{m/s^2}$。`}</p>
        <p>向右为正，木箱视为质点。按白尖读位置，忽略空气阻力。</p>`
      showHints()
      reset()
    }
    function adjust(value) {
      motors[order] = value
      reset()
    }
    q('setting').oninput = (e) => adjust(+e.target.value)
    q('setting').onchange = () => {
      save()
      ctx.sound('tap')
    }
    const actions = {
      forward: () => {
        if (order) {
          select(0)
          save()
        }
      },
      back: () => {
        if (!order) {
          select(1)
          save()
        }
      },
      less: () => {
        adjust(motors[order] - 1)
        save()
      },
      more: () => {
        adjust(motors[order] + 1)
        save()
      },
      launch,
      skip: () => {
        const focus = document.activeElement === q('skip')
        seek(m.end)
        if (focus) q('launch').focus({ preventScroll: true })
      },
      zero: () => seek(0),
      end: () => seek(m.end),
      sync: () => seek(m.tc),
      turn: () => seek(m.turn),
      port: () => view('port'),
      velocity: () => view('velocity'),
      position: () => view('position'),
      hint: () => {
        if (hints[order] === 3) {
          hide('hints', !q('hints').hidden)
          write('hint', q('hints').hidden ? '看提示' : '收起提示')
        } else {
          hints[order]++
          showHints()
          save()
        }
      },
    }
    for (const [name, fn] of Object.entries(actions))
      q(name).onclick = () => {
        if (!['launch', 'skip', 'end'].includes(name)) ctx.sound('tap')
        fn()
      }
    q('seek').oninput = (e) => {
      const t = m.end * (+e.target.value / 1000)
      // Snap within a hundredth of a second so that rounded speeds cannot
      // suggest co-motion just before friction actually switches off.
      const at = [m.turn, m.tc, m.end].find((v) => v !== null && v <= m.end && Math.abs(t - v) < 0.01)
      seek(at ?? t)
    }
    q('seek').onkeydown = (e) => {
      const dt = {
        ArrowRight: 0.05,
        ArrowUp: 0.05,
        ArrowLeft: -0.05,
        ArrowDown: -0.05,
        PageUp: 0.5,
        PageDown: -0.5,
      }[e.key]
      if (typeof dt === 'number') {
        e.preventDefault()
        const target = Math.min(m.end, Math.max(0, time + dt))
        seek(Math.abs(target - m.end) < 1e-9 ? m.end : Math.round(target * 1e6) / 1e6)
      }
    }
    function pause() {
      if (reduced() || document.hidden) stop()
      buttons()
    }
    document.addEventListener('visibilitychange', pause)
    reduce.addEventListener?.('change', pause)
    select(order)
    return () => {
      stop()
      reduce.removeEventListener?.('change', pause)
      document.removeEventListener('visibilitychange', pause)
    }
  }

  // The crate is a point mass. Use the same sprite in diagrams and animation.
  function box(r, x, Y) {
    const steel = '#3c5970',
      glint = '#8dc1be',
      ink = '#14263b',
      dark = '#203952',
      shine = '#fffbdb'
    const y = Y - 31
    r(x - 19, y, 38, 31, '#311f2b')
    r(x - 17, y + 2, 34, 28, '#b35a26')
    r(x - 16, y + 2, 32, 21, '#ed882d')
    for (let i = 0; i < 3; i++) {
      r(x - 16, y + 4 + i * 7, 32, 5, '#ffad36')
      r(x - 16, y + 3 + i * 7, 31, 1, '#ffe289')
      r(x - 14 + i * 7, y + 6 + i * 7, 8, 1, '#fa9335')
    }
    for (const u of [-13, 9]) {
      r(x + u - 1, y + 1, 6, 27, '#713528')
      r(x + u, y + 1, 4, 27, '#ce6c2a')
      r(x + u, y + 1, 2, 26, '#ffb845')
      for (const d of [3, 23]) r(x + u + 1, y + d, 2, 2, '#814528')
    }
    r(x - 7, y + 6, 14, 14, '#94372a')
    r(x - 6, y + 6, 12, 13, '#fff1ba')
    for (const u of [-4, 1]) {
      r(x + u + 1, y + 8, 2, 7, ink)
      r(x + u, y + 9, 4, 2, ink)
    }
    r(x - 4, y + 16, 9, 1, ink)
    for (const u of [-18, 11]) {
      r(x + u, y + 1, 7, 3, steel)
      r(x + u, y + 1, 7, 1, glint)
      r(x + u, y + 26, 7, 3, dark)
    }
    r(x - 7, y + 24, 14, 7, ink)
    for (let i = 0; i < 5; i++) r(x - 5 + i, y + 26 + i, 10 - i * 2, 1, shine)
  }
  // Side elevation. One logical pixel is 1/52 m along the calibrated rail.
  // Draw all scenery once. Rollers, belt paint and the load use the same clock.
  function tidePort(canvas) {
    const w = 384,
      h = 154,
      A = 36,
      B = 348,
      Y = 125
    canvas.width = w
    canvas.height = h
    const still = document.createElement('canvas')
    still.width = w
    still.height = h
    let c = still.getContext('2d')
    const r = (x, y, a, b, color) => {
      c.fillStyle = color
      c.fillRect(Math.round(x), Math.round(y), a, b)
    }
    const line = (x, y, x1, y1, col, k = 1) => {
      const n = Math.max(1, Math.abs(x1 - x), Math.abs(y1 - y))
      for (let i = 0; i <= n; i++) r(x + ((x1 - x) * i) / n, y + ((y1 - y) * i) / n, k, k, col)
    }
    const circle = (x, y, z, col) => {
      for (let j = -z; j <= z; j++) {
        const a = Math.floor(Math.sqrt((z + 0.25) ** 2 - j * j))
        r(x - a, y + j, a * 2 + 1, 1, col)
      }
    }
    let seed = 2104
    const rnd = (n) => Math.floor(((seed = (1664525 * seed + 1013904223) >>> 0) / 2 ** 32) * n)
    const ink = '#14263b',
      dark = '#203952',
      steel = '#3c5970',
      glint = '#8dc1be',
      lamp = '#ffeb93'
    const shine = '#fffbdb',
      red = '#bb4941',
      rust = '#903d37',
      fire = '#f28648'
    // Dusk through the sea arch.
    ;['#7e87bd', '#9d93be', '#c7a0bc', '#e4a1ab', '#feae92', '#ffc583', '#ffdb94', '#ffe6ae'].forEach(
      (col, i) => {
        r(0, i * 10, w, 10, col)
        for (let j = 0; j < 14; j++) r(rnd(w), i * 10 - rnd(3), rnd(27) + 3, 1, col)
      }
    )
    const sunX = 173
    circle(sunX, 59, 24, '#ffd174')
    circle(sunX, 59, 21, '#ffe897')
    circle(sunX, 59, 19, '#fff9c4')
    for (const [x, y, d] of [
      [24, 35, 72],
      [115, 28, 46],
      [182, 35, 105],
      [83, 54, 82],
      [170, 58, 45],
      [80, 17, 38],
      [245, 16, 91],
    ]) {
      for (let j = 0; j < d; j += 4) {
        const a = Math.max(
          0,
          Math.round(
            ((Math.sin(j * 0.09) + 0.7 * Math.sin(j * 0.28) + 1.7) * Math.sin((j * Math.PI) / d) * d) / 27
          )
        )
        r(x + j, y - a, 4, a + 1, y < 44 ? '#ffc6a2' : '#ffdc99')
      }
      r(x - 5, y + 1, d + 10, 1, '#fff0b7')
      r(x + 6, y + 3, (d / 2) | 0, 1, '#ffdc99')
    }
    for (let j = 0; j < 3; j++) {
      for (let x = 0; x < w; x += 2) {
        const y =
          79 +
          j * 6 -
          Math.round(
            Math.abs(x - 171) * 0.16 + 6 * Math.sin(x * 0.074 + 1 + j * 2) + 2 * Math.sin(0.3 * x) + rnd(3)
          )
        if (y < 82) r(x, y, 2, 82 - y, ['#e69f8a', '#b57c8a', '#866f8e'][j])
      }
    }
    r(0, 81, w, 35, '#6f95ac')
    r(0, 81, w, 3, '#edb399')
    r(0, 95, w, 19, '#50889e')
    for (let i = 0; i < 195; i++) {
      r(rnd(w), 82 + rnd(28), rnd(14) + 2, 1, ['#ffc69b', '#b9c2c1', '#5e7898'][rnd(3)])
    }
    for (let j = 0; j < 27; j += 2) {
      const d = Math.round((27 - j) * 0.72)
      r(sunX - d + rnd(8), 81 + j, 2 * d + 4, 1, j < 13 ? '#fff7be' : '#ffd08e')
      r(sunX - d - rnd(8), 81 + j, 6, 1, '#ffe39d')
    }
    // Offshore breakwater, lighthouse and mooring details.
    for (let x = 0; x < 139; x += 2) {
      const y =
        66 + Math.floor(x * 0.1 + 3 * Math.sin(0.16 * x) - rnd(3) - Math.max(0, 10 - Math.abs(x - 112) * 0.7))
      r(x, y, 2, 87 - y, '#404969')
      r(x, y, 2, rnd(4) + 1, '#697285')
    }
    r(107, 40, 9, 25, '#ffd9b0')
    r(107, 40, 4, 25, '#b3a3aa')
    for (const y of [41, 52]) {
      r(107, y, 9, 5, '#e3634c')
      r(107, y, 4, 5, '#a9444c')
    }
    r(104, 39, 15, 3, dark)
    r(106, 32, 11, 7, dark)
    r(108, 33, 7, 5, lamp)
    r(110, 33, 2, 5, shine)
    r(105, 30, 13, 2, rust)
    for (let i = 0; i < 4; i++) r(106 + i, 29 - i, 11 - 2 * i, 1, fire)
    r(111, 21, 1, 6, dark)
    r(112, 21, 6, 2, '#da5743')
    r(112, 23, 4, 1, '#da5743')
    r(97, 56, 10, 9, '#dfa48b')
    r(96, 55, 11, 2, red)
    for (const x of [100, 112]) r(x, 59, 2, 5, dark)
    // The tug with a red hull.
    for (let j = 0; j < 5; j++) r(207 + j, 84 + j, 49 - j * 2, 1, j < 2 ? '#cf594a' : '#383e5e')
    r(216, 75, 19, 9, '#fcdeb2')
    r(217, 71, 15, 4, '#f8ccb2')
    r(216, 70, 17, 2, dark)
    r(220, 65, 5, 6, red)
    r(220, 65, 5, 2, dark)
    r(230, 57, 1, 14, dark)
    r(231, 59, 7, 2, red)
    for (let x = 219; x < 232; x += 5) r(x, 73, 3, 3, steel)
    r(216, 82, 19, 2, fire)
    for (const x of [237, 245]) r(x, 78, 7, 6, x === 237 ? '#3b7992' : '#b57157')
    for (let i = 0; i < 8; i++) r(206 + rnd(28), 90 + rnd(8), rnd(20) + 2, 1, '#405979')
    // Lattice port crane and unloaded hook.
    const beam = (x, y, u, v, k = 5) => {
      line(x - 1, y - 1, u - 1, v - 1, dark, k + 2)
      line(x, y, u, v, '#aa5549', k)
      line(x, y, u, v, '#ff9a56', 2)
    }
    for (let i = 0; i < 6; i++) {
      line(290, 56 + i * 8, 310, 64 + i * 8, steel, 2)
      line(310, 56 + i * 8, 290, 64 + i * 8, steel, 2)
    }
    beam(288, 53, 280, 105)
    beam(311, 53, 321, 105)
    beam(284, 78, 318, 78, 3)
    line(236, 15, 299, 2, dark)
    line(332, 34, 299, 2, dark)
    beam(298, 2, 300, 46, 3)
    beam(235, 15, 323, 41, 4)
    beam(232, 24, 292, 47, 4)
    for (let i = 0; i < 6; i++) {
      line(236 + 10 * i, 24 + 4 * i, 242 + 10 * i, 18 + 3 * i, rust, 2)
      line(242 + 10 * i, 18 + 3 * i, 247 + 10 * i, 28 + 4 * i, rust, 2)
    }
    r(276, 38, 18, 15, dark)
    r(278, 40, 13, 12, fire)
    r(279, 40, 10, 7, steel)
    r(279, 40, 8, 2, '#ffc68b')
    r(284, 41, 1, 7, rust)
    r(280, 51, 44, 7, dark)
    r(281, 52, 42, 3, fire)
    r(316, 39, 15, 13, steel)
    for (let i = 0; i < 3; i++) r(318, 41 + 4 * i, 11, 1, dark)
    for (const x of [236, 241]) r(x, 25, 1, 21, dark)
    r(235, 45, 8, 6, dark)
    r(236, 46, 6, 3, fire)
    r(238, 51, 2, 4, dark)
    r(239, 54, 4, 2, dark)
    r(242, 52, 2, 3, dark)
    // Cargo stacks. Narrow metal ridges catch the western light.
    const bin = (x, y, pal) => {
      r(x, y, 31, 15, dark)
      r(x + 1, y + 1, 29, 13, pal[0])
      for (let j = 0; j < 7; j++) {
        r(x + j * 4 + 3, y + 2, 2, 11, pal[1])
        r(x + j * 4 + 2, y + 2, 1, 11, pal[2])
      }
      r(x + 1, y + 1, 29, 1, pal[2])
      r(x + 3, y + 4, 6, 3, '#dcb599')
    }
    const palettes = [
      ['#a24e4a', '#69394c', '#dc7552'],
      ['#2a6372', '#254c65', '#528384'],
      ['#bc7e55', '#7e5156', '#edad71'],
    ]
    for (const [x, y, k] of [
      [20, 94, 0],
      [53, 94, 1],
      [69, 79, 2],
      [86, 94, 0],
      [268, 95, 0],
      [299, 95, 2],
      [330, 95, 1],
      [307, 80, 1],
      [338, 80, 0],
      [334, 65, 2],
    ])
      bin(x, y, palettes[k])
    // Overhanging rock, gantry support, cables and mining lamps.
    for (const side of [0, 1]) {
      c.save()
      if (side) {
        c.translate(w, 0)
        c.scale(-1, 1)
      }
      for (let j = 0; j < 2; j++) {
        const col = j === 0 ? '#3b4562' : '#223550'
        for (let x = 0; x < (side ? 60 : 118); x += 3) {
          const y = Math.floor(
            (side ? 22 : 46) + Math.max(0, 40 - x) * 1.1 - x * 0.55 - j * 12 + rnd(5) + 2 * Math.sin(x * 0.3)
          )
          if (y >= 0) {
            r(x, 0, 3, y, col)
            if (rnd(2)) r(x, y, 3, rnd(8), '#3d5269')
          }
        }
      }
      r(0, 0, 10, 113, dark)
      r(5, 0, 2, 112, steel)
      r(10, 0, 3, 112, ink)
      for (let j = 0; j < 6; j++) {
        r(0, j * 20, 15, 4, ink)
        r(1, j * 20, 12, 1, steel)
        r(9, j * 20 + 2, 2, 2, glint)
      }
      line(13, 54, 56, 11, ink, 5)
      line(16, 54, 59, 11, steel, 2)
      r(8, 8, 61, 6, ink)
      r(9, 9, 59, 1, steel)
      r(58, 10, 2, 18, ink)
      r(54, 25, 10, 3, ink)
      r(56, 28, 6, 5, lamp)
      r(57, 29, 3, 4, shine)
      r(54, 33, 10, 1, ink)
      for (let x = 11; x < 60; x++) r(x, 13 + Math.floor(8 * Math.sin(((x - 11) * Math.PI) / 48)), 1, 1, ink)
      c.restore()
    }
    // Small quartz teeth on the seaward lip of the arch.
    for (const [x, y, h] of [
      [68, 0, 12],
      [73, 0, 17],
      [79, 0, 7],
      [321, 0, 5],
    ]) {
      r(x, y, 4, h - 3, '#25898f')
      r(x, y, 2, h - 4, '#53c0bd')
      r(x + 1, y + h - 3, 2, 3, '#90ebd4')
    }
    // Deck and pedestal.
    r(0, 111, w, 43, dark)
    r(0, 111, w, 3, '#6c697a')
    for (let j = 0; j < 16; j++) {
      r(j * 26, 114, 24, 3, steel)
      r(j * 26, 117, 1, 8, ink)
      r(j * 26 + 5, 121, rnd(15) + 3, 1, steel)
      if (j > 4 && j < 10) r(j * 26, 112, rnd(21), 1, '#f4b480')
    }
    r(0, 124, w, 30, ink)
    for (const x of [0, 358]) {
      r(x, 118, 26, 26, ink)
      r(x + 1, 119, 24, 24, steel)
      r(x + 2, 120, 22, 4, lamp)
      for (let i = 0; i < 3; i++) line(x + 3 + i * 8, 119, x + i * 8, 122, dark, 2)
      for (let i = 0; i < 5; i++) r(x + 6, 127 + 3 * i, 11, 2, dark)
    }
    const midY = Y + 13
    r(A, Y, B - A, 27, ink)
    r(A, Y + 1, B - A, 25, steel)
    r(A, Y + 5, B - A, 17, dark)
    for (const x of [A, B]) {
      circle(x, midY, 14, ink)
      circle(x, midY, 12, steel)
      circle(x, midY, 10, dark)
      circle(x, midY, 9, '#cf6538')
      circle(x, midY, 7, '#ffb450')
      circle(x, midY, 5, ink)
      circle(x, midY, 3, glint)
    }
    for (let j = 0; j < 12; j++) {
      const x = A + 24 + j * 24
      circle(x, midY, 8, ink)
      circle(x, midY, 7, steel)
      circle(x, midY, 5, glint)
      circle(x, midY, 3, dark)
      r(x - 1, midY - 1, 2, 2, ink)
      if (j < 11) r(x + 10, midY - 3, 4, 6, steel)
    }
    c = canvas.getContext('2d', { alpha: false })
    return (x, travel, t, back = false, status = null) => {
      c.drawImage(still, 0, 0)
      // The loading-bay light comes on only when the active test finishes.
      const receiver = back ? 8 : 375
      r(receiver - 6, 91, 13, 28, ink)
      r(receiver - 5, 92, 11, 25, steel)
      for (let i = 0; i < 2; i++) {
        const lit = status !== null && Number(status) === i
        circle(receiver, 98 + i * 12, 5, ink)
        circle(receiver, 98 + i * 12, 3, lit ? (i ? '#45fca9' : '#ffac36') : dark)
        r(receiver - 1, 96 + i * 12, 2, 1, lit ? shine : steel)
      }
      for (let i = 0; i < 3; i++) {
        const u = Math.round(135 + i * 14 + 1.4 * t),
          v = 34 + (i % 2) * 5 - i * 3
        const dy = Math.round(Math.sin(6 * t + i) * 1.5 + 1)
        line(u - 4, v - dy, u, v, steel)
        line(u, v, u + 4, v - dy, steel)
      }
      for (let i = 0; i < 6; i++) {
        const u = Math.round(162 + i * 5 + Math.sin(t * 3 + i) * 4)
        r(u, 84 + 3 * i, 3, 1, shine)
      }
      const d = Math.round(travel * 52)
      const phase = ((d % 24) + 24) % 24
      for (let j = -1; j < 14; j++) {
        const a = A + j * 24 + phase,
          b = B - j * 24 - phase
        for (let col = 0; col < 12; col++) {
          if (a + col >= A && a + col < B) r(a + col, Y + 1, 1, 3, col < 2 ? '#defaf0' : '#80bcb8')
          if (b - col >= A && b - col < B) r(b - col, Y + 23, 1, 3, '#5b848f')
        }
      }
      for (let j = 0; j <= 13; j++) {
        const rad = !j || j === 13 ? 7 : 4,
          theta = d / (rad + 4)
        for (let i = 0; i < 2; i++) {
          const a = theta + i * Math.PI
          r(A + j * 24 + Math.cos(a) * rad - 0.5, midY + Math.sin(a) * rad - 0.5, 2, 2, ink)
        }
      }
      if (d >= 0 && d <= B - A) {
        r(A + d - 5, Y, 10, 6, ink)
        r(A + d - 4, Y, 8, 6, '#ffab17')
        r(A + d - 3, Y, 6, 3, '#fff363')
      }
      box(r, Math.round(A + 52 * x), Y)
    }
  }
})()
;
// quest-flight.js
'use strict'
;(() => {
  // Position is measured from the release point, rightwards and downwards.
  // Both the scene and the worked figures use the same metre and second.
  const g = 10,
    h = 12.8,
    end = Math.sqrt((2 * h) / g),
    period = end / 4
  const throwX = 74,
    throwY = 50,
    scale = 9
  const X = (x) => throwX + scale * x,
    Y = (y) => throwY + scale * y
  const freeFall = (t) => (g * t * t) / 2
  const number = (n, d = 2) => String(+n.toFixed(d))
  const tex = String.raw
  const missions = [
    {
      title: '试投校准',
      task: tex`接收车停在释放点水平前方 $19.2\ \mathrm{m}$ 处。调好飞行器的速度，让箱心对准车心。`,
      initial: 10,
      x: 19.2,
      speed: 0,
      delay: 0,
      hints: [
        '先看蓝球。球和箱都没有向下的初速度，可以用球的下落时间给箱子计时。',
        tex`从落差求时间，$12.8=\dfrac12\times10\times t^2$，取正根。`,
        tex`两者都用 $1.6\ \mathrm{s}$。要水平前进 $19.2\ \mathrm{m}$，每秒得前进多少米？`,
      ],
    },
    {
      title: '接应补给',
      task: tex`松钩时，车在释放点水平前方 $28.8\ \mathrm{m}$ 处。它先停 $0.4\ \mathrm{s}$，随即以 $4\ \mathrm{m/s}$ 向左匀速行驶。让箱心对准车心。`,
      initial: 12,
      x: 28.8,
      speed: -4,
      delay: 0.4,
      hints: [
        '落差没变，先确定箱子何时到达接收面。想一想，车是在这段时间里一直行驶吗？',
        tex`飞行时间为 $1.6\ \mathrm{s}$，车只行驶 $1.6-0.4=1.2\ \mathrm{s}$。车朝释放点靠近，箱子要飞的距离会变短。`,
        tex`向右为正。接收时车和箱的水平位置相同，故 $1.6v_0=28.8-4\times1.2$。`,
      ],
    },
    {
      title: '加练 · 反调发车时间',
      task: tex`锁定飞行器速度为 $14\ \mathrm{m/s}$。车在水平前方 $18.4\ \mathrm{m}$ 处等候，启动后以 $4\ \mathrm{m/s}$ 向右匀速行驶。设定松钩后等多久才发车。`,
      initial: 0.4,
      x: 18.4,
      speed: 4,
      v: 14,
      hints: [
        '车开得越早，接收时它离释放点越远。这次先算箱子能飞多远。',
        tex`箱子在 $1.6\ \mathrm{s}$ 内水平前进 $14\times1.6\ \mathrm{m}$。减去车的起始位置，就知道车需要跑多远。`,
        tex`设等候时间为 $d$，车只开 $1.6-d$ 秒。列式 $14\times1.6=18.4+4(1.6-d)$。`,
      ],
    },
  ]
  const flight = (index, setting, t) => {
    const run = missions[index]
    const v = run.v ?? setting,
      delay = run.delay ?? setting
    const x = v * t,
      y = freeFall(t),
      car = run.x + run.speed * Math.max(t - delay, 0)
    const error = x - car
    return { t, x, y, car, v, delay, error, hit: t === end && Math.abs(error) < 1e-8 }
  }
  const strokePath = (d, color, width = 1.4, dash = '', extra = '') =>
    `<path d="${d}" stroke="${color}" stroke-width="${width}" fill="none" ${dash ? `stroke-dasharray="${dash}"` : ''} ${extra}/>`
  const line = (x, y, u, v, ...style) => strokePath(`M${x},${y}L${u},${v}`, ...style)
  function arrow(x, y, u, v, color, width = 1.7, length = 6) {
    const a = Math.atan2(v - y, u - x)
    const ex = u - length * Math.cos(a),
      ey = v - length * Math.sin(a)
    const half = length * 0.55,
      dx = half * Math.sin(a),
      dy = half * Math.cos(a)
    return (
      line(x, y, ex, ey, color, width) +
      `<path d="M${u},${v} L${ex - dx},${ey + dy} L${ex + dx},${ey - dy} Z" fill="${color}"/>`
    )
  }
  const circle = (x, y, r, fill, color = 'none', width = 1.5) =>
    `<circle cx="${x}" cy="${y}" r="${r}" stroke="${color}" stroke-width="${width}" fill="${fill}"/>`
  const hudInk = '#142e43',
    hudLight = '#fffacb'
  const label = (x, y, s, ink = hudLight) =>
    `<text x="${x}" y="${y + 5}" fill="${ink}" text-anchor="middle" class="q-flight-tag" stroke="${hudInk}" stroke-width="4" stroke-linejoin="round" paint-order="stroke">${s}</text>`
  const outlined = (d, color, dash = '', width = 1.7) =>
    strokePath(d, hudInk, width + 2, dash) + strokePath(d, color, width, dash)
  const svgAttrs = 'data-ink="scene" data-pxf="1"'
  // These are schematic point markers. The Bézier control point gives the exact
  // curve x = vt, y = gt²/2 at every fraction of an interval, including pause.
  function lineOfFlight(s) {
    // Stop just short of the package icon to leave its cross or target visible.
    const u = Math.max(0, 1 - 10 / Math.hypot(scale * s.x, 2 * scale * s.y))
    return `M${throwX},${throwY}Q${X((u * s.x) / 2)},${throwY} ${X(u * s.x)},${Y(u * u * s.y)}`
  }
  function sceneMarks(index, s, observe = false) {
    const { t, x, y, v, car, delay } = s
    const sx = X(x),
      sy = Y(y),
      cx = X(car),
      cy = Y(h)
    const { speed } = missions[index]
    let marks = ''
    if (t === 0) {
      if (observe) {
        marks += label(41, 77, '静止释放', '#b6fbff') + label(139, 36, '水平飞行')
        marks += arrow(87, 50, 146, 50, hudInk, 4, 9)
      } else {
        marks += outlined(`M${throwX},62V${cy}m-5,0h10`, hudLight, '4 3', 1.3)
        marks += label(111, 106, '12.8 m')
        const dx = 3 * v
        marks += arrow(86, 50, 86 + dx, 50, hudInk, 4, 9) + label(129, 33, `${number(v)} m/s`)
      }
      if (speed === 0) marks += label(cx, 137, '接收车', '#9ffbdd')
      else {
        const sign = Math.sign(speed)
        marks += label(cx, 110, delay === 0 ? '立即发车' : `先停 ${number(delay)} s`, '#ffffff')
        marks += label(cx, 131, `向${sign < 0 ? '左' : '右'} ${Math.abs(speed)} m/s`, '#9ffbdd')
        marks +=
          arrow(cx - sign * 20, 146, cx + sign * 20, 146, hudInk, 5, 9) +
          arrow(cx - sign * 20, 146, cx + sign * 20, 146, '#9ffbdd', 2, 5)
      }
      marks += `<path d="M${cx - 6},151h12l-6,8Z" stroke="${hudInk}" stroke-width="2" fill="#9ffbdd"/>`
    } else {
      if (sy - throwY > 7) marks += outlined(`M48,${throwY}V${sy - 7}`, '#acf5ff', '3 3', 1.4)
      marks += outlined(lineOfFlight(s), hudLight, '', 2)
      marks += outlined(`M55,${sy}H${sx - 9}`, '#f5fdf9', '4 3', 1.1)
      for (let i = 0; i * period < t; ++i) {
        const a = i * period,
          py = Y(freeFall(a))
        if (Math.hypot(X(v * a) - sx, py - sy) > 12) marks += circle(X(v * a), py, 3.25, '#ffcc5f', hudInk)
        if (sy - py > 9) marks += circle(48, py, 2.9, '#acf5ff', hudInk)
      }
      if (observe) {
        marks += outlined(`M${sx},45V${sy - 8}`, hudLight, '3 3', 1.3)
        marks += label((sx + 48) / 2, sy + 16, '同一高度', '#b6fbff')
      } else if (t === end) {
        const delta = X(x * Math.sqrt(1 - 31 / scale / h)) - cx
        const shift = s.hit ? 8 : Math.abs(delta) < 32 ? (delta > 0 ? -33 : 33) : 0
        marks += outlined(
          `M${cx},${cy - (s.hit ? 11 : 5)}l${shift * 0.65},${s.hit ? -9 : -15}`,
          '#aeffe5',
          '',
          2
        )
        marks += label(
          cx + shift,
          cy - 31,
          s.hit ? (index ? '已接收' : '已对准') : '车心',
          s.hit ? '#abffcd' : '#aeffe5'
        )
      }
    }
    const d = `M${throwX},192v13 M${throwX},199H${cx} M${cx},192v13`
    if (!observe) marks += outlined(d, hudLight, '', 1.4) + label((throwX + cx) / 2, 199, `${number(car)} m`)
    return marks
  }
  function observation(_, done) {
    const canvas = document.createElement('canvas'),
      scene = flightScene(canvas)
    const s = flight(0, 12, done ? 0.8 : 0)
    scene({ x: X(s.x), y: Y(s.y), goal: X(s.car), deck: Y(h) })
    const alt = done
      ? '松钩后，箱子仍在飞行器正下方，箱心与蓝球球心等高。'
      : '蓝球静止挂在左侧支架上，飞行器带着箱子从同一高度向右平飞，接收车在右下方。'
    // The shared annotation tool clones the SVG, so keep the bay inside it.
    return `<div class="q-flight q-flight-view"><div class="q-flight-screen">
      <svg ${svgAttrs} viewBox="0 0 384 216" role="img" aria-label="${alt}">
        <title>${alt}</title>
        <image class="q-flight-poster" href="${canvas.toDataURL()}" width="384" height="216"/>
        ${sceneMarks(0, s, true)}</svg></div></div>`
  }

  // Static scenery is painted once. Only the instruments, craft and water need a frame clock.
  let bay
  function flightScene(canvas) {
    const W = 384,
      H = 216
    canvas.width = W
    canvas.height = H
    let c,
      seed = 531
    const pick = (n) => Math.floor(((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296) * n)
    const box = (x, y, w, h, color) => {
      c.fillStyle = color
      c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h))
    }
    const stroke = (x, y, u, v, color, w = 1) => {
      const n = Math.max(1, Math.ceil(Math.max(Math.abs(x - u), Math.abs(y - v))))
      for (let i = 0; i <= n; ++i) box(x + ((u - x) * i) / n, y + ((v - y) * i) / n, w, w, color)
    }
    const oval = (x, y, rx, ry, color) => {
      for (let j = -ry; j <= ry; ++j) {
        const a = Math.round(rx * Math.sqrt(1 - (j * j) / (ry + 0.3) ** 2))
        box(x - a, y + j, 2 * a + 1, 1, color)
      }
    }
    // Integer scanlines keep the silhouette crisp when scaled.
    const poly = (color, ...p) => {
      const ys = p.filter((_, i) => i % 2)
      for (let y = Math.min(...ys); y <= Math.max(...ys); ++y) {
        const ends = []
        for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) {
          const a = p[i + 1],
            b = p[j + 1]
          if (a > y !== b > y) ends.push(Math.round(p[i] + ((p[j] - p[i]) * (y - a)) / (b - a)))
        }
        ends.sort((a, b) => a - b)
        for (let k = 0; k + 1 < ends.length; k += 2) box(ends[k], y, ends[k + 1] - ends[k] + 1, 1, color)
      }
    }
    const sky = '#fff6cf',
      cream = '#fffbe2',
      pale = '#ffdf9d',
      pink = '#ffad76',
      russet = '#ba4d3e'
    const dark = '#17283e',
      jet = '#233853',
      blue = '#395371',
      steel = '#5a8596',
      ice = '#adddce',
      white = '#ecf7e8'
    const fern = '#105165',
      pine = '#126864',
      leaf = '#188b6d',
      mint = '#4abb76',
      lime = '#a5db70'
    const sea = 126,
      sun = 222
    const halo = (x, y, r, start, end) => {
      const g = c.createRadialGradient(x, y, 0, x, y, r)
      g.addColorStop(0, start)
      g.addColorStop(1, end)
      box(x - r, y - r, r * 2, r * 2, g)
    }
    if (!bay) {
      bay = document.createElement('canvas')
      bay.width = W
      bay.height = H
      c = bay.getContext('2d', { alpha: false })
      const bands = (y, ...colors) => {
        let from = y
        for (let i = 0; i < colors.length; i += 2) {
          box(0, from, W, colors[i] - from, colors[i + 1])
          from = colors[i]
        }
      }
      bands(
        0,
        9,
        '#4284be',
        18,
        '#4d9cc9',
        28,
        '#63b4d8',
        38,
        '#77c9e3',
        49,
        '#91dbe4',
        60,
        '#b2e4dd',
        73,
        '#d5ebd3',
        91,
        '#ffe4b6',
        109,
        '#ffd4a3',
        sea,
        '#ffc5a1'
      )
      halo(sun, 62, 116, '#fff9cdce', '#fff5aa00')
      oval(sun, 63, 25, 25, '#fff7b958')
      oval(sun, 63, 21, 21, '#fff7b9a0')
      oval(sun, 63, 19, 19, '#fffce0')
      for (const [x, y, w] of [
        [164, 46, 38],
        [177, 44, 11],
        [129, 54, 44],
        [153, 57, 13],
        [240, 57, 34],
        [215, 70, 60],
        [184, 67, 28],
        [166, 78, 63],
      ])
        box(x, y, w, 1, '#fffde1ae')
      function cloud(x, y, puffs, back = false) {
        const shadow = back ? '#ffdaad' : '#b6d7e2',
          light = back ? '#fff4d3' : '#fff8df',
          middle = back ? '#ffe9bd' : '#e6ecdf'
        let left = 0,
          right = 0
        // Build the cloud top once, then break up its underside with shelves.
        for (const [a, b, r] of puffs) {
          oval(x + a, y - b - r * 0.45, r + 2, r, light)
          left = Math.min(left, a - r)
          right = Math.max(right, a + r)
        }
        for (const [a, b, r] of puffs) {
          const above = Math.ceil(r * 0.74),
            side = a < 0 ? 2 : -2
          oval(x + a + side, y - b - r * 0.18, r, above, middle)
          box(x + a - r, y - b, 2 * r, b + 1, middle)
          oval(x + a + side * 2, y - b * 0.54 + r * 0.1, r, Math.ceil(above * 0.66), shadow)
        }
        box(x + left - 2, y, right - left + 6, 2, middle)
        box(x + left, y + 2, right - left, 3, shadow)
        for (let i = 0; i < Math.ceil((right - left) / 7); i++) {
          const w = 4 + pick(22),
            d = pick(7) - 2
          box(x + left + pick(right - left) - 6, y + d, w, 1, d >= 4 ? light : middle)
        }
        box(x + left - 12, y + 1, 23, 1, light)
        box(x + right - 5, y, 18, 1, light)
      }
      cloud(-8, 49, [
        [0, 8, 20],
        [19, 3, 12],
        [15, 12, 11],
        [31, 4, 7],
        [42, 0, 4],
      ])
      cloud(355, 33, [
        [-73, 0, 3],
        [-53, 2, 7],
        [-38, 6, 10],
        [-23, 6, 15],
        [-7, 10, 19],
        [7, 23, 17],
        [30, 16, 24],
      ])
      cloud(
        126,
        74,
        [
          [-24, 1, 4],
          [-12, 4, 7],
          [0, 10, 13],
          [11, 2, 9],
          [24, 2, 6],
          [31, 0, 4],
        ],
        true
      )
      cloud(
        280,
        78,
        [
          [-34, 0, 4],
          [-21, 4, 9],
          [-9, 7, 12],
          [9, 15, 14],
          [31, 12, 20],
          [56, 8, 11],
        ],
        true
      )
      cloud(143, 22, [
        [-14, 0, 3],
        [-5, 2, 5],
        [4, 1, 4],
        [11, 0, 3],
      ])
      box(185, 30, 13, 1, '#d0eaef')
      box(181, 32, 5, 1, '#d0eaef')
      box(215, 30, 40, 1, '#afdfee')
      box(225, 28, 12, 1, '#aeddec')
      box(247, 37, 40, 1, '#d1f4ed')
      box(271, 39, 25, 1, '#d1f4ed')
      box(191, 83, 65, 1, cream)
      box(218, 85, 29, 1, cream)
      box(201, 87, 10, 1, sky)

      const ridge = (base, color, p, rough = 2) => {
        for (let i = 2; i < p.length; i += 2) {
          const [x, y, u, v] = p.slice(i - 2, i + 2)
          let bump = 0
          for (let a = x; a < u; a++) {
            const f = (a - x) / (u - x)
            bump = Math.max(-rough, Math.min(rough, bump + pick(3) - 1))
            const top = Math.round(y + (v - y) * f + bump * Math.sin(Math.PI * f))
            box(a, top, 1, base - top, color)
          }
        }
      }
      ridge(
        sea,
        '#e3b5aa',
        [
          0, 110, 89, 99, 138, 85, 151, 90, 173, 81, 182, 83, 192, 94, 201, 89, 208, 95, 213, 93, 222, 101,
          232, 97, 246, 98, 254, 94, 259, 94, 268, 87, 293, 91, 384, 87,
        ]
      )
      ridge(
        sea,
        '#cfaaab',
        [
          0, 90, 118, 87, 145, 92, 154, 85, 173, 99, 193, 96, 204, 105, 214, 101, 219, 101, 223, 105, 231,
          107, 240, 102, 248, 105, 262, 102, 292, 74, 384, 87,
        ]
      )
      ridge(
        sea,
        '#919ec0',
        [
          0, 60, 88, 76, 119, 90, 127, 100, 134, 91, 144, 90, 162, 105, 174, 99, 185, 109, 195, 109, 201, 112,
          212, 110, 231, 118, 252, 109, 274, 103, 292, 102, 339, 60, 384, 74,
        ]
      )
      // Daylight catches the right face of the west ridge and left face of the east ridge.
      ridge(
        sea,
        '#768dcc',
        [
          0, 79, 49, 49, 65, 64, 71, 61, 79, 76, 95, 65, 102, 73, 111, 80, 114, 85, 128, 95, 133, 100, 152,
          104, 157, 100, 166, 111, 177, 112, 197, 119, 206, 120, 213, 125,
        ]
      )
      poly(
        '#a3b2cd',
        94,
        65,
        101,
        71,
        115,
        83,
        132,
        97,
        149,
        104,
        118,
        99,
        110,
        94,
        105,
        93,
        99,
        84,
        98,
        78,
        93,
        75
      )
      poly(
        '#bdbed5',
        78,
        77,
        96,
        63,
        102,
        71,
        114,
        83,
        123,
        90,
        109,
        84,
        102,
        80,
        99,
        74,
        92,
        79,
        94,
        74,
        84,
        83,
        90,
        73
      )
      poly(
        '#efe2ce',
        80,
        76,
        91,
        66,
        96,
        63,
        103,
        71,
        109,
        75,
        102,
        73,
        100,
        71,
        99,
        72,
        96,
        68,
        90,
        73,
        93,
        68
      )
      poly(
        '#637eb4',
        0,
        67,
        50,
        70,
        63,
        85,
        79,
        86,
        79,
        80,
        89,
        76,
        82,
        90,
        91,
        86,
        93,
        82,
        103,
        100,
        132,
        113,
        145,
        117,
        137,
        104,
        168,
        117,
        167,
        126,
        0,
        126
      )
      ridge(
        sea,
        '#7488ba',
        [
          227, 126, 247, 121, 259, 113, 273, 106, 279, 95, 288, 100, 301, 76, 309, 79, 321, 62, 326, 65, 330,
          57, 339, 52, 355, 68, 363, 65, 384, 79,
        ]
      )
      poly(
        '#9daac9',
        234,
        124,
        259,
        112,
        274,
        105,
        279,
        95,
        288,
        99,
        302,
        75,
        309,
        80,
        321,
        62,
        326,
        64,
        331,
        56,
        339,
        52,
        325,
        77,
        333,
        73,
        326,
        86,
        310,
        96,
        303,
        95,
        308,
        88,
        299,
        91,
        289,
        107,
        274,
        112
      )
      poly(
        '#d0cbcf',
        287,
        102,
        301,
        74,
        309,
        79,
        320,
        62,
        326,
        64,
        332,
        54,
        341,
        52,
        332,
        64,
        329,
        63,
        318,
        82,
        320,
        72,
        307,
        85,
        302,
        81
      )
      poly(
        '#ffe3bb',
        308,
        79,
        321,
        60,
        325,
        63,
        331,
        54,
        339,
        51,
        352,
        62,
        338,
        55,
        326,
        68,
        323,
        66,
        316,
        75,
        320,
        65
      )
      ridge(
        sea,
        '#577aa9',
        [
          200, 126, 219, 125, 246, 122, 256, 115, 285, 108, 296, 101, 312, 94, 324, 91, 341, 69, 366, 78, 384,
          63,
        ]
      )
      for (const [x, y, w] of [
        [129, 105, 34],
        [157, 103, 47],
        [146, 108, 32],
        [189, 111, 36],
        [207, 112, 9],
        [244, 99, 39],
        [255, 102, 42],
        [253, 104, 12],
        [292, 80, 23],
        [70, 85, 32],
      ])
        box(x, y, w, 1, '#ffe4c680')
      bands(
        sea,
        127,
        '#e6d6c0',
        130,
        '#abd4cc',
        136,
        '#75c7ce',
        142,
        '#5cbacf',
        149,
        '#49b4c7',
        155,
        '#39a7c2',
        165,
        '#2d9bb8',
        174,
        '#298eb3',
        183,
        '#2281a5',
        198,
        '#1c7198',
        H,
        '#215a83'
      )
      for (let i = 0; i < 710; i++) {
        const x = pick(W),
          y = sea + pick(H - sea),
          w = 1 + pick(3 + Math.floor((y - sea) / 9))
        box(x, y, w, 1, ['#71e5d73d', '#bffff344', '#09508c31'][pick(3)])
      }
      for (let i = 0; i < 205; i++) {
        const y = sea + pick(H - sea),
          r = Math.floor(14 + (y - sea) * 0.36)
        box(sun + pick(r) - pick(r), y, 1 + pick(12), 1, y < 142 ? '#fff6ce' : '#fff0bbac')
      }
      function sail(x, y, n) {
        box(x - 7 * n, y, 14 * n, n, fern)
        box(x - 5 * n, y + n, 9 * n, n, steel)
        box(x, y - 13 * n, 1, 13 * n, jet)
        poly(cream, x - n, y - 12 * n, x - n, y - 1, x - 6 * n, y - 1)
        poly(pale, x + n, y - 10 * n, x + n, y - 1, x + 6 * n, y - 1)
        box(x - 7 * n, y + 2 * n, 14 * n, 1, white)
        box(x - 3 * n, y + 3 * n, 4 * n, 1, ice)
      }
      sail(199, 146, 1)
      function pineTree(x, y, h, col, lit) {
        box(x, y - h, 1, h, col)
        for (let j = 0; j < 4; j++) {
          const top = y - h + Math.round(h * j * 0.16)
          const span = Math.round(h * (0.32 + 0.025 * j))
          for (let k = 0; k < span; ++k) {
            const a = Math.round((0.24 + j * 0.07) * k) + (k > 1 ? pick(2) : 0)
            box(x - a, top + k, 2 * a + 1, 1, col)
            if (lit && k > 1) box(x + (x < sun ? a - 1 : -a), top + k, 1 + pick(2), 1, lit)
          }
        }
      }
      // Layered cliffs reach into the water at successively lower shorelines.
      ridge(
        137,
        '#4668a0',
        [0, 70, 57, 81, 91, 95, 119, 92, 128, 101, 135, 102, 149, 119, 169, 122, 179, 129, 183, 135]
      )
      ridge(134, '#40769e', [253, 134, 262, 126, 272, 124, 281, 116, 303, 114, 333, 94, 366, 89, 384, 91])
      poly(
        '#5c94b1',
        119,
        92,
        130,
        102,
        144,
        106,
        148,
        115,
        170,
        121,
        182,
        133,
        171,
        129,
        162,
        126,
        162,
        131,
        153,
        126,
        142,
        121,
        134,
        109,
        128,
        106
      )
      poly(
        '#5788ad',
        255,
        132,
        282,
        118,
        303,
        115,
        323,
        104,
        302,
        121,
        290,
        121,
        276,
        132,
        274,
        126,
        265,
        132
      )
      for (let i = 0; i < 40; ++i) {
        const x = 132 + pick(44)
        pineTree(x, Math.round(108 + (x - 132) * 0.56), 4 + pick(5), '#5079a0')
        pineTree(x + 132, Math.round(126 - (x - 132) * 0.34), 3 + pick(6), '#477396')
      }
      for (const [x, y] of [
        [153, 137],
        [249, 134],
        [270, 136],
        [124, 139],
      ]) {
        box(x, y, 31, 1, ice)
        box(x + 7, y + 2, 10, 1, '#94d9cf')
        box(x + 20, y + 1, 6, 1, '#ace9da')
      }

      function bushes(x, y, w, h, dark, light, specks) {
        for (let i = 0; i < w; ++i) {
          const a = x + pick(w),
            b = y - pick(h)
          box(a, b, pick(5) + 1, 3 + pick(3), dark)
          box(a, b, 2 + pick(4), 1, light)
        }
        for (let i = 0; i < w * 0.7; ++i)
          box(x + pick(w), y - h + pick(h), 1 + pick(2), 1, pick(5) ? light : specks)
      }
      seed = 386
      const cobalt = '#315181',
        moss = '#237687',
        seaGrass = '#47aaa0',
        mist = '#70cac0'
      poly(
        '#31558c',
        0,
        91,
        64,
        91,
        78,
        103,
        117,
        108,
        127,
        119,
        127,
        127,
        134,
        135,
        139,
        154,
        150,
        158,
        150,
        164,
        0,
        164
      )
      poly('#3b77a1', 129, 129, 133, 132, 139, 155, 151, 160, 150, 163, 136, 162, 128, 150)
      poly(cobalt, 84, 110, 108, 114, 108, 130, 114, 124, 117, 140, 127, 146, 134, 162, 87, 164)
      poly('#437ba0', 118, 113, 126, 115, 130, 129, 127, 128, 128, 135, 119, 131)
      for (let i = 0; i < 22; ++i) {
        const x = 89 + pick(30),
          y = 112 + pick(45)
        box(x, y, pick(3) + 1, pick(9) + 1, pick(3) ? '#357097' : '#2e5b92')
      }
      for (let i = 0; i < 46; ++i) {
        const x = 60 + pick(67)
        pineTree(
          x,
          Math.round(96 + (x - 60) * 0.32),
          5 + pick(17),
          pick(2) ? '#2b648a' : '#275b80',
          '#438e98'
        )
      }
      pineTree(71, 104, 35, cobalt, moss)
      pineTree(83, 107, 26, cobalt, moss)
      bushes(63, 105, 35, 6, moss, seaGrass, mist)
      bushes(105, 112, 17, 5, moss, seaGrass, mist)
      bushes(124, 133, 8, 2, moss, seaGrass, mist)
      bushes(107, 153, 15, 5, moss, seaGrass, mist)
      // Stream tumbles off the western escarpment.
      poly('#55b8c2', 91, 108, 102, 107, 106, 116, 105, 146, 109, 160, 89, 160, 95, 146, 96, 113)
      box(95, 110, 5, 47, '#7cddd3')
      box(99, 111, 2, 40, '#abead9')
      box(103, 117, 1, 24, '#b9eee4')
      box(95, 114, 1, 8, '#d1f6da')
      box(91, 108, 11, 2, ice)
      box(97, 113, 1, 35, white)
      for (let i = 0; i < 15; ++i)
        box(94 + pick(12), 112 + pick(35), 1, pick(8) + 1, pick(2) ? '#b7ffec' : '#48a8bd')
      for (let i = 0; i < 36; i++) {
        const x = 98 + pick(20) - pick(20),
          y = 158 + pick(4)
        oval(x, y, 2 + pick(6), 2 + pick(4), i % 2 ? '#88d7d3' : '#bbe7d9')
      }
      box(85, 163, 69, 1, ice)
      box(115, 165, 27, 1, mist)
      // A distant outpost on the lee side of the bay.
      poly(
        '#395e88',
        261,
        149,
        274,
        145,
        277,
        138,
        284,
        138,
        291,
        129,
        299,
        128,
        309,
        112,
        316,
        109,
        322,
        102,
        346,
        100,
        384,
        84,
        384,
        150
      )
      for (let i = 0; i < 46; i++) {
        const x = 293 + pick(90)
        pineTree(x, Math.round(136 - (x - 293) * 0.57), 6 + pick(14), '#345e88', '#488ca1')
      }
      for (const [x, y, w, h] of [
        [266, 146, 8, 3],
        [278, 140, 9, 9],
        [289, 134, 13, 10],
        [302, 131, 13, 9],
        [316, 121, 11, 13],
        [332, 118, 11, 7],
      ]) {
        box(x, y, w, h, '#86b8b5')
        box(x + Math.round(w * 0.62), y, Math.ceil(w * 0.4), h, steel)
        poly('#b97e69', x - 1, y, x + 2, y - 3, x + w - 3, y - 3, x + w + 1, y + 1, x - 1, y + 1)
        box(x + 1, y + 2, 2, 3, cobalt)
        if (w > 9) box(x + 5, y + 2, 2, 3, sky)
      }
      box(304, 118, 5, 15, ice)
      box(308, 118, 2, 15, '#87acae')
      box(303, 116, 8, 3, cobalt)
      box(304, 111, 6, 5, pale)
      poly(russet, 302, 111, 307, 106, 311, 111, 311, 112, 302, 112)
      box(306, 104, 1, 3, cobalt)
      bushes(285, 147, 38, 6, moss, seaGrass, mist)
      box(255, 150, 60, 1, ice)
      box(264, 152, 16, 1, '#90e2d1')
      for (let i = 0; i < 22; ++i)
        box(275 + pick(42), 151 + pick(8), 1 + pick(7), 1, pick(4) ? '#5287a4' : '#a2d5c7')
      poly(
        '#294d79',
        312,
        151,
        323,
        129,
        335,
        125,
        337,
        115,
        353,
        113,
        359,
        96,
        384,
        95,
        384,
        176,
        302,
        176,
        306,
        169
      )
      poly(
        '#32749a',
        299,
        170,
        304,
        157,
        310,
        156,
        320,
        130,
        325,
        125,
        324,
        138,
        318,
        139,
        317,
        154,
        322,
        151,
        318,
        165,
        307,
        171
      )
      for (let i = 0; i < 18; ++i) {
        const x = 317 + pick(66)
        pineTree(x, 140 - pick(17), 8 + pick(28), pick(2) ? '#19577b' : '#216683', '#428f92')
      }
      bushes(312, 143, 20, 6, moss, seaGrass, mist)
      bushes(305, 164, 17, 5, moss, seaGrass, mist)

      for (const [x, y, w] of [
        [37, 96, 32],
        [41, 131, 35],
        [51, 146, 27],
      ]) {
        poly('#264a79', x, y, x + w, y + 8, x + w + 5, y + 28, x - 8, y + 30)
        for (let k = 0; k < 11; k++) {
          const a = x + pick(w),
            b = y + pick(18)
          box(a, b, 1 + pick(4), 3 + pick(15), pick(3) ? '#315483' : '#213f70')
        }
        bushes(x - 2, y + 3, w, 4, fern, pine, leaf)
        for (let a = 0; a < 8; a++) box(x + pick(w), y + 5, 1, pick(12), moss)
      }
      // A broken span below the remaining service rail.
      function bridge(end) {
        const timber = '#9d5849',
          amber = '#db894f',
          sand = '#ffc478'
        for (let x = 36; x < end - 18; x += 20) {
          stroke(x, 186, x + 18, 200, dark, 3)
          stroke(x, 200, x + 18, 185, dark, 3)
          stroke(x, 200, x + 18, 185, timber)
          box(x - 2, 183, 5, 17, dark)
          box(x - 1, 184, 2, 13, amber)
          box(x + 1, 184, 1, 13, timber)
        }
        box(12, 198, end - 27, 5, dark)
        box(12, 198, end - 27, 1, timber)
        box(25, 179, end - 21, 10, dark)
        box(31, 181, end - 30, 4, timber)
        box(31, 181, end - 30, 1, sand)
        for (let x = 25; x < end; x += 7) {
          box(x, 178, 6, 3, dark)
          box(x, 178, 5, 2, pick(3) ? sand : amber)
          box(x + 2, 184, 2, 1, dark)
        }
        for (let y = 0; y < 2; ++y) {
          box(27, 164 + y * 6, end - 32, 2, dark)
          box(27, 164 + y * 6, end - 32, 1, amber)
        }
        for (let x = 28; x < end; x += 16) {
          box(x, 161, 4, 19, dark)
          box(x + 1, 161, 2, 16, timber)
          box(x + 2, 161, 1, 16, sand)
          box(x, 161, 4, 2, ice)
        }
        stroke(end - 6, 165, end + 2, 171, dark, 2)
        stroke(end + 3, 172, end, 186, dark)
        stroke(end - 11, 184, end - 3, 207, dark, 5)
        stroke(end - 9, 186, end, 207, timber, 3)
        stroke(end - 7, 186, end + 1, 203, sand)
        for (let i = 0; i < 30; ++i) {
          const x = end + 3 + Math.floor(6 * Math.sin(i / 8))
          box(x, 187 + i, 1, 2, dark)
          if (i % 5 === 2) box(x - 1, 187 + i, 3, 2, jet)
        }
      }
      bridge(102)
      c.save()
      c.translate(W, 0)
      c.scale(-1, 1)
      bridge(74)
      c.restore()
      function bank(tall) {
        const gray = '#365370',
          moss = '#327169'
        const top = tall ? 86 : 142
        poly(jet, 0, top, 27, top, 31, top + 18, 27, top + 49, 36, 148, 36, 186, 49, 184, 54, 216, 0, 216)
        box(10, top, 9, 93, gray)
        for (let i = 0; i < 65; ++i) {
          const x = pick(26),
            y = top + pick(190 - top)
          box(x, y, 2 + pick(4), 2 + pick(18), pick(3) ? jet : dark)
        }
        for (let i = 0; i < 6; i++) {
          const y = top + Math.round(((155 - top) * i) / 6)
          const x = 24 + pick(6)
          box(x, y, 6 + pick(6), 13 + pick(14), dark)
          box(x + 4, y, 3, 8 + pick(6), moss)
          box(x, y, 7, 2, steel)
          bushes(x - 6, y, 11, 4, fern, leaf, lime)
        }
        for (const [x, y, w] of [
          [2, 149, 21],
          [20, 165, 19],
          [4, 178, 19],
          [13, 201, 40],
        ]) {
          box(x, y, w, 24, dark)
          box(x, y, w, 3, gray)
          box(x + 5, y + 1, w - 7, 2, moss)
          bushes(x, y - 2, w, 4, fern, leaf, lime)
          for (let j = 0; j < 7; j++) {
            box(x + pick(w), y, 1, 1 + pick(9), pine)
            box(x + pick(w), y + 5, 1, 1 + pick(6), jet)
          }
        }
      }
      bank(true)
      c.save()
      c.translate(W, 0)
      c.scale(-1, 1)
      bank(false)
      c.restore()
      for (const [x, y, h] of [
        [12, 86, 68],
        [22, 89, 44],
        [15, 96, 33],
        [363, 142, 53],
        [373, 141, 82],
        [352, 144, 54],
      ])
        pineTree(x, y, h, fern, leaf)
      bushes(0, 85, 32, 10, pine, mint, lime)
      bushes(342, 142, 40, 8, pine, mint, lime)
      // The catch rail is distinct from the broken road behind it.
      box(15, 175, 357, 3, dark)
      box(15, 175, 357, 1, steel)
      box(16, 173, 357, 1, white)
      for (let x = 18; x < 369; x += 14) {
        box(x, 173, 4, 6, dark)
        box(x, 173, 3, 1, ice)
        box(x + 2, 175, 1, 3, steel)
      }
      for (const x of [31, 347]) {
        box(x - 6, 157, 12, 29, dark)
        box(x - 4, 159, 8, 25, blue)
        box(x - 2, 157, 3, 23, steel)
        box(x - 7, 156, 14, 5, dark)
        box(x - 5, 157, 10, 2, pale)
        box(x - 3, 161, 6, 4, jet)
        box(x - 2, 162, 4, 2, pink)
        box(x - 2, 178, 4, 4, ice)
        box(x - 1, 179, 2, 2, dark)
      }
      function beacon(x, y) {
        // Tapered signal tower, shelter and a split gallery.
        box(x - 18, y - 6, 40, 10, dark)
        box(x - 16, y - 5, 38, 4, steel)
        poly(dark, x - 6, y - 54, x + 6, y - 54, x + 13, y - 5, x - 13, y - 5)
        poly('#9fbec4', x - 5, y - 49, x + 5, y - 49, x + 11, y - 6, x - 11, y - 6)
        poly('#f6ebcf', x - 5, y - 48, x + 1, y - 48, x + 1, y - 6, x - 10, y - 6)
        poly('#f37843', x - 6, y - 39, x + 6, y - 39, x + 8, y - 29, x - 8, y - 29)
        poly('#b8463e', x + 2, y - 39, x + 6, y - 39, x + 8, y - 29, x + 2, y - 29)
        box(x - 8, y - 51, 17, 5, dark)
        box(x - 9, y - 51, 19, 2, blue)
        box(x - 10, y - 52, 21, 2, dark)
        box(x - 9, y - 52, 19, 1, ice)
        box(x - 6, y - 64, 13, 12, dark)
        box(x - 5, y - 62, 11, 9, blue)
        box(x - 4, y - 62, 8, 7, steel)
        box(x - 4, y - 62, 2, 7, ice)
        box(x - 8, y - 65, 17, 2, dark)
        poly(
          dark,
          x - 8,
          y - 65,
          x - 6,
          y - 69,
          x - 2,
          y - 72,
          x + 2,
          y - 72,
          x + 6,
          y - 69,
          x + 8,
          y - 65,
          x + 8,
          y - 63,
          x - 8,
          y - 63
        )
        poly(russet, x - 6, y - 65, x - 4, y - 69, x, y - 71, x + 5, y - 68, x + 7, y - 64, x - 6, y - 64)
        poly(pink, x - 6, y - 65, x - 4, y - 69, x, y - 70, x - 2, y - 64, x - 6, y - 64)
        box(x, y - 80, 1, 10, dark)
        box(x - 1, y - 78, 3, 2, cream)
        box(x - 9, y - 57, 1, 5, dark)
        box(x + 9, y - 57, 1, 5, dark)
        box(x - 9, y - 58, 19, 1, dark)
        box(x - 4, y - 35, 3, 5, jet)
        box(x - 4, y - 34, 2, 3, pale)
        box(x - 6, y - 22, 4, 7, jet)
        box(x - 5, y - 21, 2, 4, ice)
        box(x + 1, y - 19, 7, 13, dark)
        box(x + 2, y - 18, 5, 12, russet)
        box(x + 2, y - 18, 2, 12, pink)
        box(x + 2, y - 17, 4, 3, sky)
        box(x + 5, y - 12, 1, 1, sky)
        box(x + 8, y - 27, 15, 21, jet)
        box(x + 9, y - 25, 14, 18, '#7398a5')
        box(x + 8, y - 29, 16, 5, dark)
        box(x + 9, y - 28, 16, 2, russet)
        box(x + 9, y - 28, 16, 1, pink)
        for (let a = 0; a < 2; a++) {
          box(x + 11 + 6 * a, y - 20, 5, 6, jet)
          box(x + 12 + 6 * a, y - 19, 3, 4, sky)
        }
      }
      beacon(362, 153)
      // The reference ball drops from a separate arm at the release height.
      stroke(1, 85, 20, 37, dark, 2)
      stroke(18, 77, 32, 53, jet, 2)
      stroke(18, 78, 32, 54, ice)
      box(15, 74, 13, 8, dark)
      box(16, 75, 11, 6, blue)
      for (let i = 0; i < 3; i++) box(18 + 3 * i, 77, 2, 2, sky)
      box(17, 32, 8, 42, dark)
      box(18, 31, 6, 51, steel)
      box(19, 32, 2, 50, blue)
      box(22, 36, 2, 46, ice)
      stroke(22, 60, 43, 36, dark, 3)
      stroke(22, 59, 43, 35, pale, 2)
      box(14, 32, 38, 6, dark)
      box(15, 32, 36, 1, white)
      box(15, 33, 35, 2, steel)
      box(16, 28, 10, 13, jet)
      box(17, 29, 8, 10, dark)
      box(18, 30, 6, 7, pink)
      box(19, 31, 5, 5, sky)
      box(46, 38, 5, 6, dark)
      box(47, 38, 2, 5, white)
      for (const [x, y, h] of [
        [6, 158, 63],
        [1, 157, 78],
        [11, 187, 40],
        [377, 178, 36],
        [382, 185, 58],
        [13, 205, 28],
        [362, 214, 36],
      ])
        pineTree(x, y, h, dark, pine)
      for (const [x, y, w] of [
        [-5, 157, 25],
        [0, 187, 31],
        [367, 168, 22],
        [346, 160, 13],
        [347, 200, 38],
        [4, 211, 49],
        [330, 213, 58],
      ]) {
        bushes(x, y, w, 11, fern, leaf, mint)
        bushes(x, y - 4, w, 6, pine, mint, lime)
        for (let i = 0; i < w / 4; ++i) {
          const a = x + pick(w),
            b = y - 10 + pick(10)
          box(a, b, 2, 2, pink)
          box(a + 1, b - 1, 2, 1, sky)
        }
      }
      for (const x of [5, 30, 41, 335, 361, 377, 6, 37, 360, 379]) {
        const y = 216 - pick(10)
        oval(x, y, 12, 6, dark)
        stroke(x, y, x - 5, y - 9, jet, 2)
      }
    }
    function drone(x, y, frame) {
      x = Math.round(x)
      for (const side of [-1, 1]) {
        const axle = x + side * 17
        stroke(x + side * 4, y - 2, axle - 1, y - 4, dark, 3)
        stroke(x + side * 4, y - 2, axle, y - 4, steel)
        const r = [10, 7, 2, 8][frame % 4]
        box(axle - r, y - 9, 2 * r + 1, 2, dark)
        box(axle - r + 1, y - 9, r - 1, 1, white)
        box(axle - 1, y - 10, 3, 6, jet)
        box(axle - 3, y - 7, 7, 6, dark)
        box(axle - 2, y - 6, 5, 4, steel)
        box(axle - 2, y - 6, 5, 2, white)
        box(axle - 2, y - 3, 5, 1, side === -1 ? pink : '#65fedb')
        stroke(x + side * 6, y + 3, x + side * 10, y + 8, dark, 2)
        box(x + side * 10 - 2, y + 8, 6, 2, jet)
        box(x + side * 10 - 2, y + 8, 5, 1, white)
      }
      oval(x, y, 11, 6, dark)
      box(x - 8, y - 4, 16, 9, blue)
      box(x - 8, y - 4, 16, 7, russet)
      box(x - 7, y - 5, 13, 5, pink)
      box(x - 6, y - 5, 12, 2, pale)
      box(x - 3, y - 6, 8, 1, cream)
      box(x - 9, y - 2, 19, 3, white)
      box(x - 9, y + 1, 18, 1, ice)
      box(x - 8, y - 2, 4, 3, russet)
      box(x - 7, y - 2, 2, 2, pink)
      box(x - 4, y + 3, 10, 2, jet)
      box(x + 1, y - 4, 7, 6, dark)
      box(x + 3, y - 2, 7, 5, dark)
      box(x + 2, y - 3, 4, 4, steel)
      box(x + 3, y - 3, 3, 3, '#6ae4ed')
      box(x + 3, y - 3, 2, 1, white)
      box(x + 7, y - 1, 2, 2, ice)
      box(x - 2, y + 5, 5, 5, dark)
      box(x - 1, y + 6, 3, 3, steel)
      box(x - 4, y + 9, 9, 2, dark)
      box(x - 3, y + 9, 7, 1, pale)
    }
    function cargo(x, y, live) {
      x = Math.round(x)
      y = Math.round(y)
      box(x - 7, y - 7, 15, 15, dark)
      box(x - 8, y - 6, 17, 13, dark)
      box(x - 6, y - 6, 13, 13, russet)
      box(x - 6, y - 6, 12, 11, '#f48335')
      box(x - 6, y - 6, 13, 2, pale)
      box(x - 6, y - 3, 1, 6, pale)
      box(x - 2, y - 6, 5, 13, '#ffc24c')
      box(x - 2, y - 6, 4, 3, cream)
      box(x - 4, y - 4, 9, 9, live ? '#bb4937' : '#e77028')
      if (live) {
        box(x - 1, y - 3, 3, 7, cream)
        box(x - 3, y - 1, 7, 3, cream)
      } else {
        box(x - 2, y - 3, 5, 7, jet)
        box(x - 3, y - 2, 7, 5, jet)
        box(x - 1, y - 1, 3, 3, cream)
      }
      for (const i of [-1, 1]) {
        box(x + i * 6 - 1, y - 6, 3, 2, blue)
        box(x + i * 6 - 1, y + 5, 3, 2, jet)
        box(x + i * 6 - 1, y - 6, 2, 1, ice)
        box(x + i * 6 - 1, y + 5, 2, 1, white)
      }
    }
    function trolley(x, y, lit) {
      x = Math.round(x)
      y = Math.round(y)
      for (const i of [-1, 1]) {
        const z = x + i * 9
        oval(z, y + 10, 5, 5, dark)
        oval(z, y + 10, 3, 3, steel)
        box(z - 1, y + 9, 3, 3, jet)
        box(z - 1, y + 9, 2, 1, white)
        box(x + i * 16 - 2, y - 1, 5, 12, dark)
        box(x + i * 16 - 1, y, 3, 7, leaf)
        box(x + i * 16 - 2, y - 2, 5, 4, dark)
        box(x + i * 16 - 1, y - 1, 3, 2, lit ? '#69ffb5' : pale)
      }
      box(x - 15, y + 6, 31, 5, dark)
      box(x - 13, y + 7, 27, 2, white)
      box(x - 13, y + 9, 27, 1, leaf)
      box(x - 17, y + 12, 35, 9, dark)
      box(x - 16, y + 13, 33, 7, '#0f8c85')
      box(x - 16, y + 13, 33, 1, '#6ce6b3')
      box(x - 14, y + 19, 30, 1, fern)
      box(x - 18, y + 14, 3, 5, blue)
      box(x + 16, y + 14, 3, 5, blue)
      for (const i of [-1, 1]) for (let j = 0; j < 2; ++j) box(x + i * (8 + 4 * j) - 1, y + 15, 2, 3, jet)
      box(x - 5, y + 13, 11, 7, jet)
      box(x - 4, y + 14, 9, 5, dark)
      box(x - 2, y + 15, 5, 3, lit ? '#40ffc5' : pink)
      box(x - 1, y + 15, 3, 1, white)
    }
    const paint = ({
      x = 74,
      y = 50,
      goal = 246.8,
      deck = 165.2,
      live = false,
      lit = false,
      frame = 0,
    } = {}) => {
      c.drawImage(bay, 0, 0)
      for (const [a, b, j] of [
        [171, 37, 0],
        [182, 43, 2],
        [197, 39, 5],
      ]) {
        const cx = a + (Math.floor(frame / 8) % 39),
          cy = b + Math.round(1.5 * Math.sin((frame + j) / 7))
        const dy = [-2, -1, -1, 1, 2, 1, -1, -2][(frame + j) % 8]
        stroke(cx - 3, cy + dy, cx, cy, blue)
        stroke(cx, cy, cx + 3, cy + dy, blue)
        box(cx - 1, cy, 3, 1, blue)
      }
      for (let i = 0; i < 32; i++) {
        const a = 131 + ((83 * i) % 156),
          b = 148 + ((17 * i) % 66)
        const phase = (frame + 7 * i) % 36
        if (phase < 8) box(a + Math.floor(phase / 2), b, 6 - Math.abs(phase - 4), 1, ice)
      }
      for (let i = 0; i < 3; ++i) box(96 + i * 3, 113 + ((i * 9 + frame * 2) % 33), 1, 4, white)
      if (lit) {
        for (let a = 46; a < 345; a += 14) box(a + 1, 174, 3, 2, '#86fdc0')
        halo(362, 95, 32, '#ffd671b7', '#ffc85a00')
        box(357, 91, 11, 8, pale)
        box(358, 92, 9, 5, cream)
      }
      box(363, 74, 1, 1, cream)
      for (let j = 0; j < 13; j++) {
        const offset = Math.round(Math.sin(j / 4 + frame * 0.3))
        box(363 + j, 74 + offset, 1, j < 8 ? 5 : 4, lit ? mint : russet)
        box(363 + j, 74 + offset, 1, 1, lit ? lime : pink)
      }
      trolley(goal, deck, lit)
      drone(x, 32, frame)
      box(40, 170, 17, 4, dark)
      box(41, 170, 15, 2, ice)
      box(42, 172, 12, 1, steel)
      oval(48, Math.round(y), 6, 6, dark)
      oval(48, Math.round(y), 5, 5, '#0d76ae')
      oval(48, Math.round(y) - 1, 4, 3, '#34dbfe')
      box(45, y - 3, 3, 2, white)
      box(45, y + 3, 6, 1, '#1170c5')
      cargo(x, y, live)
    }
    c = canvas.getContext('2d', { alpha: false })
    return paint
  }

  function report(index, s) {
    if (s.hit) {
      return [
        [
          '校准完成',
          tex`球和箱都用 $1.6\ \mathrm{s}$。这段时间里，箱子以 $12\ \mathrm{m/s}$ 向右前进了 $19.2\ \mathrm{m}$。`,
        ],
        [
          '东岸已收到补给',
          tex`车只行驶 $1.2\ \mathrm{s}$，向左走了 $4.8\ \mathrm{m}$。箱子和车都到了释放点前方 $24\ \mathrm{m}$ 处。`,
        ],
        [
          '反向接应成功',
          tex`车先等 $0.6\ \mathrm{s}$，再往右开 $1.0\ \mathrm{s}$。接收时两者的水平位置都是 $22.4\ \mathrm{m}$。`,
        ],
      ][index]
    }
    const short = s.error < 0
    const miss = `箱心偏${short ? '左' : '右'} ${number(Math.abs(s.error))} m`
    if (index === 2)
      return [
        miss,
        short
          ? '车开得太早，已经跑到了箱子前面。延长等候时间试试。'
          : '箱子已经越过车心。早一点发车，车就能向右多走一段。',
      ]
    if (index === 1) {
      if (s.v === 18)
        return [miss, tex`箱子正好落在车的出发处。松钩后车又向左走了 $4.8\ \mathrm{m}$，要把车的位移算进去。`]
      if (s.v === 14)
        return [
          miss,
          tex`车没有开满 $1.6\ \mathrm{s}$。开头 $0.4\ \mathrm{s}$ 在等候，实际向左走的距离更短。`,
        ]
      if (s.v === 12)
        return [miss, '这是试投时的落点。接收车从更远处出发，虽然向左开，接收时仍在试投点右侧。']
    }
    return [
      miss,
      tex`下落都用 $1.6\ \mathrm{s}$。${short ? '加快' : '减慢'}平飞速度，让箱子在同样时间里${short ? '多' : '少'}走 $${number(Math.abs(s.error))}\ \mathrm{m}$。`,
    ]
  }
  const opIcon = {
    start: 'M4 5h14v4H4zm5 5h4v5h4l-6 6-6-6h4zm10-7h2v8h-2z',
    pause: 'M6 4h4v16H6zm8 0h4v16h-4z',
    play: 'M6 3v18l14-9z',
    next: 'M3 10h12l-5-5 2-2 9 9-9 9-2-2 5-5H3z',
  }
  const icon = (name) =>
    `<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="${opIcon[name]}"/></svg>`
  function mount(root, ctx) {
    const previous = ctx.saved || {}
    let calibrated = ctx.done || previous.calibrated === true
    let assisted = previous.assisted === true,
      complete = !!ctx.done
    let index =
      previous.index === 2 && complete ? 2 : calibrated && (previous.index !== 0 || complete) ? 1 : 0
    const bounds = () => (index === 2 ? [0, 1.6, 0.2] : [6, 18, 1])
    function valid(n) {
      const [min, max, step] = bounds()
      return Number.isFinite(n) && min <= n && n <= max && Math.abs(n / step - Math.round(n / step)) < 1e-6
    }
    const restoring = previous.index === index && valid(previous.setting)
    let setting = restoring ? previous.setting : complete && index === 1 ? 15 : missions[index].initial
    let attempted = restoring ? previous.attempted === true : complete && index === 1
    const landedHit = () => attempted && flight(index, setting, end).hit
    if (index === 1 && !complete && landedHit()) attempted = false
    if (index === 0 && landedHit()) calibrated = true
    let current = flight(index, setting, attempted ? end : 0),
      hints = 0
    let running = false,
      playing = false,
      frame = 0,
      raf = null,
      last = 0,
      sceneTime = 0,
      onscreen = true
    const prefer = window.matchMedia('(prefers-reduced-motion: reduce)')
    const reduced = () => ctx.reduced || prefer.matches
    let motion = !reduced() && ctx.mode === 'explore'
    const signal = new AbortController()
    const watch = { signal: signal.signal }
    root.innerHTML = `<div class="q-flight q-flight-operation">
      <div class="q-flight-layout">
        <div class="q-flight-view">
          <div class="q-flight-screen">
            <canvas aria-label="断桥侧视图，蓝球从支架上自由落下，飞行器向右平飞并同步释放箱子。下方显示同一时刻的测量值。" role="img"></canvas>
            <svg ${svgAttrs} viewBox="0 0 384 216" aria-hidden="true"></svg>
            <button class="q-flight-weather" type="button" data-flight="motion"></button>
          </div>
          <div class="q-flight-meter">
            ${['经过时间', '箱子前进', '共同下落', '车的位置'].map((title, i) => `<div>${title}<b data-flight="m${i}"></b></div>`).join('')}
          </div>
          <div class="q-flight-reel" data-flight="reel" hidden>
            <button type="button" data-flight="back" aria-label="退回上一个描点时刻">−</button>
            <label>逐帧回看<input type="range" min="0" max="80" step="1" value="0" data-flight="timeline" aria-label="松钩后经过时间"></label>
            <button type="button" data-flight="forward" aria-label="前进到下一个描点时刻">+</button>
          </div>
          <p class="q-flight-foot">以释放点为原点，向右为正。图标仅标位置，每隔 0.4 s 描点，读数保留两位小数。</p>
        </div>
        <div class="q-flight-controls">
          <div class="q-flight-mast">
            <h3 data-flight="title"></h3>
            <span data-flight="phase"></span>
          </div>
          <p data-flight="task"></p>
          <div class="q-flight-knob">
            <div><label for="flightSetting" data-flight="name"></label><output for="flightSetting" data-flight="value"></output></div>
            <div><button type="button" data-flight="less">−</button>
              <input id="flightSetting" type="range" data-flight="setting">
              <button type="button" data-flight="more">+</button>
            </div>
          </div>
          <div class="q-flight-buttons">
            <button class="q-flight-launch" type="button" data-flight="launch"></button>
            <button type="button" data-flight="skip" hidden>直达落点</button>
            <button type="button" data-flight="hint" aria-controls="flightHint"></button>
          </div>
          <div id="flightHint" class="q-flight-feedback" data-flight="tip" role="status" hidden></div>
          <div class="q-flight-feedback" data-flight="message" role="status" hidden></div>
          <div class="q-flight-secondary">
            <button type="button" data-flight="again" hidden>重看投放</button>
            <button type="button" data-flight="load" hidden>已校准，装载补给箱</button>
            <button type="button" data-flight="swap" hidden></button>
          </div>
        </div>
      </div>
    </div>`
    const body = root.firstElementChild
    const ui = Object.fromEntries(
      Array.from(body.querySelectorAll('[data-flight]'), (n) => [n.dataset.flight, n])
    )
    const scene = flightScene(body.querySelector('canvas'))
    const marks = body.querySelector('.q-flight-screen>svg')
    function save() {
      ctx.save({ index, setting, attempted, calibrated, assisted })
    }
    function art() {
      const { x, y, car, hit } = current
      scene({
        x: X(x),
        y: Y(y),
        goal: X(car),
        deck: Y(h),
        live: index === 1,
        lit: (index === 1 && hit) || index === 2,
        frame,
      })
    }
    function show(t) {
      current = flight(index, setting, t)
      art()
      marks.innerHTML = sceneMarks(index, current)
      const { x, y, car } = current
      for (const [i, n] of [t, x, y, car].entries()) {
        const value = `${n.toFixed(2)} ${i ? 'm' : 's'}`
        if (ui['m' + i].textContent !== value) ui['m' + i].textContent = value
      }
      ui.timeline.value = Math.round(t * 50)
      ui.timeline.setAttribute('aria-valuetext', `${t.toFixed(2)} 秒`)
      ui.back.disabled = t <= 0
      ui.forward.disabled = t >= end
    }
    function toggle(button) {
      const text = motion ? '暂停风景动画' : '开启风景动画'
      button.hidden = reduced() || ctx.mode !== 'explore' || running
      button.innerHTML = icon(motion ? 'pause' : 'play')
      button.setAttribute('aria-label', text)
      button.title = text
    }
    function reflect() {
      const [min, max] = bounds()
      const bonus = index === 2
      const hit = landedHit()
      const launch = running
        ? playing
          ? ['pause', '暂停投放']
          : ['play', '继续投放']
        : hit && index === 0
          ? ['next', '装载补给箱']
          : ['start', attempted ? '重新投放' : index === 0 ? '同步试投' : bonus ? '模拟投放' : '投放补给箱']
      body.dataset.phase = String(index)
      body.dataset.state = running ? (playing ? 'playing' : 'paused') : attempted ? 'landed' : 'ready'
      ui.setting.disabled = running
      ui.less.disabled = running || setting === min
      ui.more.disabled = running || setting === max
      ui.setting.value = setting
      ui.value.textContent = `${number(setting)} ${bonus ? 's' : 'm/s'}`
      ui.setting.setAttribute('aria-valuetext', `${number(setting)} ${bonus ? '秒' : '米每秒'}`)
      ui.launch.innerHTML = icon(launch[0]) + launch[1]
      ui.skip.hidden = !running
      ui.hint.hidden = running || hit
      ui.hint.textContent = hints === 3 ? '收起提示' : hints ? '下一条提示' : '给点提示'
      ui.hint.setAttribute('aria-expanded', String(hints > 0))
      ui.reel.hidden = running || !attempted
      ui.again.hidden = running || reduced() || index !== 0 || !hit
      ui.load.hidden = running || index !== 0 || hit || !calibrated
      ui.swap.hidden = running || !complete
      ui.swap.textContent = bonus ? '返回接应' : '加练发车时刻'
      toggle(ui.motion)
      ui.message.hidden = !attempted || running
      ui.tip.hidden = !hints || running || hit
    }
    function review(s) {
      const [title, explanation] = report(index, s)
      ui.message.dataset.hit = String(s.hit)
      ui.message.innerHTML = `<strong>${title}</strong><p>${explanation}</p>`
    }
    function prepare() {
      const run = missions[index]
      const [min, max, step] = bounds()
      const title = index === 2 ? '发车前等候' : '水平初速度'
      ui.title.textContent = run.title
      ui.phase.textContent = ['1 / 2', '2 / 2', '选做'][index]
      ui.task.textContent = run.task
      ui.name.textContent = title
      ui.less.setAttribute('aria-label', '减少' + title)
      ui.more.setAttribute('aria-label', '增加' + title)
      Object.assign(ui.setting, { min, max, step })
      show(attempted ? end : 0)
      if (attempted) review(current)
      reflect()
    }
    function adjust(n) {
      n = +n.toFixed(2)
      if (running || !valid(n) || n === setting) return
      setting = n
      attempted = false
      show(0)
      reflect()
    }
    function switchTask(next) {
      index = next
      setting = missions[index].initial
      attempted = false
      hints = 0
      prepare()
      save()
      ctx.sound('tap')
      ui.setting.focus({ preventScroll: true })
    }
    function finish() {
      running = false
      playing = false
      show(end)
      const first = !attempted
      attempted = true
      if (current.hit && index === 0) calibrated = true
      review(current)
      save()
      if (first) ctx.sound(current.hit ? (index === 1 ? 'finish' : 'good') : 'bad')
      const won = index === 1 && current.hit && !complete
      if (won) complete = true
      reflect()
      if (won) ctx.complete('完成定点试投，给延迟发车的接收车送达补给。', assisted)
    }
    function pause() {
      playing = false
      reflect()
      refresh()
    }
    function advance(now) {
      raf = null
      if (!ctx.active() || !body.isConnected) return
      if (playing) {
        // Sample absolute elapsed time on the same grid as the replay slider.
        const next = Math.floor((now - last) / 20) / 50
        if (next >= end) finish()
        else if (next > current.t) {
          if (motion) frame++
          show(next)
        }
      } else if (motion && now - sceneTime >= 95) {
        sceneTime = now
        frame++
        art()
      }
      refresh()
    }
    function refresh() {
      if (signal.signal.aborted || document.hidden || !onscreen || (!playing && (!motion || running))) {
        if (raf !== null) cancelAnimationFrame(raf)
        raf = null
      } else if (raf === null) raf = requestAnimationFrame(advance)
    }
    function launch() {
      if (playing) {
        pause()
        return
      }
      if (!running) {
        running = true
        show(0)
        save()
        ctx.sound('start')
      }
      if (reduced()) {
        finish()
        return
      }
      playing = true
      last = performance.now() - 1000 * current.t
      reflect()
      refresh()
    }
    function seek(t) {
      if (running || !attempted) return
      show(Math.max(0, Math.min(end, t)))
    }
    function pressed(which) {
      const [, , step] = bounds()
      if (which === 'motion') {
        motion = !motion
        reflect()
        refresh()
      } else if (which === 'skip' && running) finish()
      else if (which === 'launch' || which === 'load' || which === 'again') {
        if (
          !running &&
          index === 0 &&
          calibrated &&
          (which === 'load' || (which === 'launch' && landedHit()))
        )
          switchTask(1)
        else launch()
      } else if (which === 'swap' && !running && complete) switchTask(index === 2 ? 1 : 2)
      else if (which === 'back') seek((Math.ceil(current.t / period - 1e-7) - 1) * period)
      else if (which === 'forward') seek((Math.floor(current.t / period + 1e-7) + 1) * period)
      else if (which === 'less' || which === 'more') {
        adjust(setting + (which === 'less' ? -step : step))
        save()
      } else if (which === 'hint') {
        ctx.sound('tap')
        hints = (hints + 1) % 4
        assisted = true
        ui.tip.innerHTML = hints
          ? `<strong>提示 ${hints} / 3</strong><p>${missions[index].hints[hints - 1]}</p>`
          : ''
        reflect()
        save()
      }
    }
    body.addEventListener(
      'click',
      (event) => {
        const button = event.target.closest('button[data-flight]')
        if (button && !button.disabled) pressed(button.dataset.flight)
      },
      watch
    )
    ui.setting.addEventListener('input', () => adjust(+ui.setting.value), watch)
    ui.setting.addEventListener('change', save, watch)
    ui.timeline.addEventListener('input', () => seek(+ui.timeline.value / 50), watch)
    document.addEventListener(
      'visibilitychange',
      () => {
        if (document.hidden && playing) pause()
        refresh()
      },
      watch
    )
    prefer.addEventListener?.(
      'change',
      () => {
        if (reduced()) {
          motion = false
          if (running) finish()
        }
        reflect()
        refresh()
      },
      watch
    )
    const observer =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver((entries) => {
            if (signal.signal.aborted) return
            onscreen = entries[0].isIntersecting
            if (!onscreen && playing) pause()
            refresh()
          })
    observer?.observe(body)
    prepare()
    refresh()
    return () => {
      signal.abort()
      observer?.disconnect()
      refresh()
    }
  }

  // The measuring notebook uses the same colours for quantities throughout.
  // A dot or a package marks its centre. All curves and projections are to scale.
  const ink = '#183c49',
    blue = '#066b98',
    red = '#a6451f',
    green = '#056955',
    rule = '#829ea4'
  const ice = '#a2e8fb',
    cream = '#fff2c7',
    mint = '#91fad9',
    chalk = '#e3f0f5',
    steel = '#7095aa'
  const note = (x, y, s, c = ink, anchor = 'middle') =>
    `<text x="${x}" y="${y + 4.5}" fill="${c}" text-anchor="${anchor}">${s}</text>`
  function plate(alt, art, caption, film = false) {
    const bg = film ? '#153248' : '#f0f7f5'
    const marks = film ? strokePath('M11 26V11H26M334 11H349V26M349 188V203H334M26 203H11V188', steel, 2) : ''
    return `<figure class="q-flight q-flight-board">
      <svg ${svgAttrs} class="q-flight-chart" viewBox="0 0 360 214" role="img" aria-label="${alt}">
        <title>${alt}</title>
        <rect width="360" height="214" rx="5" fill="${bg}"/>${marks}${art}</svg>
      <figcaption>${caption}</figcaption></figure>`
  }
  function parcel(x, y, k = 1) {
    return `<g transform="translate(${x},${y}) scale(${k})" shape-rendering="crispEdges">
      <path fill="#172e44" d="M-7 -7h14v1h1v12h-1v1h-14v-1h-1v-12h1z"/>
      <path fill="#b44e31" d="M-6 -6h12v12h-12z"/>
      <path fill="#ff8a33" d="M-6 -6h11v10h-11z"/>
      <path fill="#ffe0a4" d="M-6 -6h12v2h-12zM-6 -3h1v5h-1z"/>
      <path fill="#ffbf4c" d="M-2 -6h4v12h-4z"/>
      <path fill="#9f402e" d="M-4 -4h8v8h-8z"/>
      <path fill="#fff2c7" d="M-1 -3h2v2h2v2h-2v2h-2v-2h-2v-2h2z"/>
      <path fill="#a0d9e8" d="M-7 -6h3v2h-3zM4 -6h3v2h-3zM-7 4h3v2h-3zM4 4h3v2h-3z"/>
    </g>`
  }
  const spanX = (x, u, y, c = rule) => strokePath(`M${x},${y - 4}v8m0,-4H${u}m0,-4v8`, c, 1.25)
  const spanY = (x, y, v, c = rule) => strokePath(`M${x - 4},${y}h8m-4,0V${v}m-4,0h8`, c, 1.25)
  const trace = (x, y, u, v, c, width = 2.1, dash = '', controlY = y) =>
    strokePath(`M${x},${y}Q${(x + u) / 2},${controlY} ${u},${v}`, c, width, dash)
  const arc = (x, y, a, b, r, c) =>
    strokePath(
      `M${x + r * Math.cos(a)},${y + r * Math.sin(a)}A${r},${r} 0 0 1 ${x + r * Math.cos(b)},${y + r * Math.sin(b)}`,
      c,
      1.6
    )
  function calibration(done) {
    const x = 67,
      y = 33,
      k = 10.8,
      v = 12
    const endX = x + v * end * k
    let art = line(45, y, 45, y + k * h, blue, 1.1, '3 2') + spanX(x, endX, 184)
    art += note(36, 15, '蓝球', blue) + note(89, 15, '箱子', red) + note(211, 15, '每隔 0.4 s')
    let dots = ''
    for (let i = 0; i <= 4; i++) {
      const t = period * i,
        px = x + v * t * k,
        py = y + k * freeFall(t)
      art += line(45, py, done ? 292 : px, py, rule, 0.95, '3 2') + line(px, py, px, 184, rule, 1, '3 3')
      dots += circle(45, py, 3.45, '#b9eaff', blue, 1.2) + parcel(px, py, 0.84)
      art += note(px, 199, number(v * t), red)
      if (i === 0) continue
      art += note(23, py, number(freeFall(t)), blue)
      if (done) {
        const prev = freeFall((i - 1) * period),
          y0 = y + k * prev
        art +=
          spanY(292, y0, py, green) +
          note(320, (y0 + py) / 2 - (i === 1 ? 5 : 0), (freeFall(t) - prev).toFixed(1), green)
      }
    }
    if (done) art += trace(x, y, endX, y + k * h, red, 1.75)
    return plate(
      '从松钩开始每隔 0.4 秒拍摄。箱子累计前进 4.8、9.6、14.4、19.2 米。球和箱依次下落 0.8、3.2、7.2、12.8 米。',
      art + dots,
      done
        ? '右侧括号标出每一段的下落距离。图中距离单位为米。'
        : '下方读累计水平距离，左侧读累计下落距离。单位为米。'
    )
  }
  function descent(done) {
    const y = 64,
      k = 9,
      level = y + h * k,
      t = 1.2
    let art =
      line(179, 14, 179, level, rule, 1, '3 3') +
      line(10, level, 350, level, ink, 1.8) +
      note(180, 198, '接收面')
    for (const i of [0, 1]) {
      const x = 26 + 175 * i,
        z = x + 12 * k,
        r = y + i * 2 * k,
        px = x + 12 * t * k,
        dy = freeFall(t) + i * 2 * t
      const c = i ? red : blue
      art += note(91 + 175 * i, 16, i ? '乙 · 下降时松钩' : '甲 · 平飞时松钩', c)
      art += note(x + 58, 46, '12 m/s', ink) + arrow(x, y, z, y, ink)
      if (i) art += arrow(z, y, z, r, red) + note(z, 99, '2 m/s', red)
      if (done) {
        art += trace(x, y, px, y + k * dy, c, 2, '', y + i * t * k)
        art += line(x, y + k * dy, px, y + k * dy, c, 1, '4 3') + parcel(px, y + k * dy)
        art += note(x + 57, y + k * dy + 15, `${number(dy)} m`, c)
      }
      art += parcel(x, y)
    }
    return plate(
      '两次从同一高度松钩，都有向右每秒 12 米的速度。乙还有向下每秒 2 米的速度。' +
        (done ? '经过 1.2 秒，甲下落 7.2 米，乙下落 9.6 米。' : ''),
      art,
      done
        ? '松钩后 1.2 秒的画面。两箱前进的距离相等，乙箱落得更低。'
        : '箭头表示松钩瞬间的速度分量。两次落差均为 12.8 米。'
    )
  }
  function forces(done) {
    const x = 35,
      y = 47,
      u = 246.2,
      v = 187.8,
      px = (x + u) / 2,
      py = y + (v - y) / 4
    let art = trace(x, y, u, v, rule, 1.7, '5 4')
    art += line(15, v, 344, v, ink, 2) + note(299, 171, '接收面')
    art += note(81, 24, '初速度 v₀', blue) + arrow(x, y, 123, y, blue, 2.3) + parcel(x, y, 1.25)
    art +=
      arrow(272, 31, 320, 31, ink) + arrow(272, 31, 272, 79, ink) + note(332, 31, 'x') + note(272, 91, 'y')
    art += note(px + 33, py - 25, '松钩后') + parcel(px, py, 1.85)
    if (done) art += arrow(px, py, px, py + 78, red, 2.4, 8) + note(px - 38, py + 52, 'G = mg', red)
    return plate(
      '箱子向右做平抛运动。坐标正方向向右、向下。' + (done ? '松钩后，仅有重力作用在箱子上。' : ''),
      art,
      done
        ? '空中受力图只画重力。向右的初速度描写松钩时的运动。'
        : '虚线标出箱心的轨迹。只考虑箱子离开挂钩后、接触车之前的运动。'
    )
  }
  function area(done) {
    const x = 54,
      y = 177,
      u = 274,
      v = 45
    let art = done ? `<path d="M${x},${y}H${u}V${v}Z" fill="#c1e8d7"/>` : ''
    art += arrow(x, y, 321, y, ink) + arrow(x, y, x, 15, ink)
    art += line(x, v, u, v, rule, 1.25, '4 3') + line(u, v, u, y, rule, 1.25, '4 3')
    art += line(x, y, u, v, blue, 2.7) + circle(u, v, 4.1, blue)
    art += note(x - 15, y + 10, 'O') + note(x - 18, 22, 'vᵧ') + note(x - 18, v, 'gt', blue)
    art += note(u, y + 18, 't') + note(320, y + 18, '时间') + note(139, 91, '斜率 g', blue)
    if (done) {
      art += line(x, (y + v) / 2, u, (y + v) / 2, green, 1.35, '5 3')
      art +=
        note(97, (y + v) / 2 + 14, '平均值', green) +
        note(28, (y + v) / 2, 'gt/2', green) +
        note(211, 144, '下落距离', green)
    }
    return plate(
      '竖直速度从零开始随时间均匀增加，时刻 t 达到 gt。' + (done ? '速度图线与时间轴围成三角形。' : ''),
      art,
      done
        ? '匀加速运动中，首末速度的平均值等于这段时间的平均速度。'
        : '从松钩开始计时，竖直向下为正。蓝线表示竖直分速度随时间的变化。'
    )
  }
  function inverse(done) {
    const x = 61,
      y = 39,
      k = 9.75,
      u = x + k * 19.2,
      v = y + k * h
    let art = trace(x, y, u, v, blue) + line(x, y, x, 184, rule, 1, '3 3') + line(35, v, 329, v, ink, 1.5)
    art += spanY(35, y, v) + note(20, (y + v) / 2, 'h') + spanX(x, u, 184) + note((x + u) / 2, 199, 'x')
    art += line(u, v, u, 184, rule, 1, '3 3') + note(291, v - 21, '车心')
    art += arrow(x, y, x + 72, y, ink, 2) + note(x + 39, 21, done ? '12 m/s' : 'v₀', blue)
    if (done) {
      for (let i = 1; i <= 4; i++) {
        const t = i * period,
          px = x + k * 12 * t,
          py = y + k * freeFall(t)
        art += line(x, py, px, py, rule, 1, '3 3') + line(px, py, px, 181, rule, 1, '3 3')
        art += circle(x, py, 3.3, '#a2ecff', blue) + circle(px, py, 3.3, '#ffc24c', red)
      }
      art += note(264, 63, '同用 1.6 s', green)
    }
    art += parcel(x, y) + parcel(u, v)
    return plate(
      '从释放点平抛至车心。箱心下落 h，同时水平前进 x。',
      art,
      done
        ? '代回试投数据。下落 12.8 米的时间，正是水平前进 19.2 米的时间。'
        : '接收面水平，车静止。已知落差和水平距离，反推水平初速度。'
    )
  }
  function angles(done) {
    const x = 31,
      y = 32,
      u = 205,
      v = 148,
      m = (u + x) / 2
    const a = Math.atan((v - y) / (u - x)),
      b = Math.atan((2 * (v - y)) / (u - x))
    let art = trace(x, y, u, v, rule, 1.8, '4 3') + line(x, v, 319, v, rule, 1.25)
    art += line(x, y, u, y, rule, 1, '4 3') + line(u, y, u, v, rule, 1, '4 3')
    art += arrow(x, y, u, v, blue, 2.1, 7) + note(87, 89, '位移', blue)
    art += arrow(u, v, u + 36, v + 48, red, 2.3, 7) + note(295, 189, '瞬时速度', red)
    art += arc(u, v, Math.PI, Math.PI + a, 41, blue) + note(146, 130, 'α', blue)
    art += arc(u, v, 0, b, 32, red) + note(249, 169, 'β', red)
    if (done) {
      art += line(m, y, u, v, red, 1.65, '4 2') + circle(m, y, 3.5, red)
      art +=
        line((x + m) / 2, y - 5, (x + m) / 2, y + 5, ink) + line((u + m) / 2, y - 5, (u + m) / 2, y + 5, ink)
      art += note(m, 15, '中点', red)
    }
    art += circle(x, y, 3.6, ink) + note(x - 13, y, 'O') + circle(u, v, 3.4, ink) + note(u + 15, v - 12, 'P')
    return plate(
      'O 为抛出点。位移沿 OP，和水平线夹角为 α。P 点的瞬时速度沿轨迹切线，和水平线夹角为 β。' +
        (done ? '切线反向延长，与过 O 的水平线交于水平距离的中点。' : ''),
      art,
      done
        ? '把速度反向延长到抛出点的水平线。两个直角三角形同高，水平边相差一倍。'
        : '从 O 到 P 看位移，在 P 点沿切线看速度。两个角都相对水平线测量。'
    )
  }

  // A second launch, recorded by a camera whose first few frames are missing.
  // In the cropped view there is deliberately no origin or absolute time.
  const frameTime = 0.2,
    firstTime = 0.4,
    cameraSpeed = 8
  function strobe(i, done) {
    if (i === 2) return velocityTriangle(done)
    if (i === 3 && done) return restoreOrigin()
    const x = 60,
      y = 51,
      k = 48,
      dx = frameTime * cameraSpeed * k
    const points = Array.from({ length: 3 }, (_, j) => [
      x + j * dx,
      y + k * (freeFall(firstTime + j * frameTime) - freeFall(firstTime)),
    ])
    const [[ax, ay], [bx, by], [cx, cy]] = points
    let art = ''
    for (const [j, [px, py]] of points.entries()) {
      art += line(px, py, px, 31, steel, 1, '3 3') + line(px, py, 271, py, steel, 1, '3 3')
      if (!j) continue
      const [prevX, prevY] = points[j - 1]
      art += spanX(prevX, px, 31, ice) + note((prevX + px) / 2, 17, '1.60 m', ice)
      art += spanY(271, prevY, py, cream) + note(307, (prevY + py) / 2, j === 1 ? '1.00 m' : '1.40 m', cream)
    }
    if (i === 1 && done) {
      // The chord AC and the tangent through B have the same slope.
      art += trace(ax, ay, cx, cy, steel, 1.3, '', ay + k * g * firstTime * frameTime)
      art +=
        line(ax, ay, cx, cy, ice, 1.8, '5 3') + line(ax, by - (cy - ay) / 2, cx, by + (cy - ay) / 2, mint, 2)
      art += note(78, 143, 'AC 与 B 点', mint) + note(78, 163, '切线平行', mint)
    }
    if (i === 3) {
      art += note(67, 129, '抛出点', chalk) + note(67, 150, '未拍到', chalk)
    }
    for (const [j, [px, py]] of points.entries()) {
      art += parcel(px, py, 0.9) + note(px + (j === 2 ? 15 : -15), py + (j === 2 ? -12 : 12), 'ABC'[j], cream)
    }
    if (i > 0 || done) art += note(180, 196, '相邻两帧间隔 0.20 s', chalk)
    return plate(
      '相邻三帧 A、B、C。两段水平距离都是 1.60 米，竖直下落距离先为 1.00 米，后为 1.40 米。' +
        (i === 1 && done ? '弦 AC 与 B 点的切线平行。' : ''),
      art,
      i === 1 && done
        ? '连接 A、C。匀变速运动中，这段的平均速度等于中间时刻 B 的瞬时速度。'
        : '相机固定。图中只标出箱心的位置，三次曝光的时间间隔相等。',
      true
    )
  }
  function velocityTriangle(done) {
    const x = 77,
      y = 57,
      k = 18,
      u = x + k * cameraSpeed,
      v = y + k * g * (firstTime + frameTime)
    let art = arrow(x, y, u, y, ice, 2) + arrow(u, y, u, v, cream, 2)
    art += arrow(x, y, u, v, mint, 2.35, 8) + circle(x, y, 4, cream) + note(x - 18, y, 'B', cream)
    art += note((x + u) / 2, 36, done ? '8 m/s' : '水平分速度', ice)
    art += note(u + 43, (y + v) / 2, '6 m/s', cream)
    art += note(101, 124, 'B 点速度', mint)
    art += arc(x, y, 0, Math.atan((v - y) / (u - x)), 43, chalk) + note(x + 57, y + 18, 'β', chalk)
    art += strokePath(`M${u - 9},${y}v9h9`, chalk, 1.2)
    art += note(180, 193, done ? 'tan β = 6 ÷ 8 = 0.75' : '每 0.20 s 水平前进 1.60 m', chalk)
    return plate(
      'B 点的速度按水平和竖直方向分解。向下的分速度为每秒 6 米。' +
        (done ? '向右的分速度为每秒 8 米，速度偏角的正切为 0.75。' : ''),
      art,
      '图中三个箭头都表示速度。速度与水平线的夹角为 β。',
      true
    )
  }
  function restoreOrigin() {
    const x = 38,
      y = 44,
      k = 37
    let art = trace(x, y, x + 4 * frameTime * cameraSpeed * k, y + k * freeFall(4 * frameTime), ice, 1.85)
    art +=
      spanX(x, x + firstTime * cameraSpeed * k, 24, cream) +
      note(x + (firstTime * cameraSpeed * k) / 2, 11, '3.20 m', cream)
    for (let j = 0; j <= 4; j++) {
      const t = j * frameTime,
        px = x + k * cameraSpeed * t,
        py = y + k * freeFall(t)
      if (j === 2) art += line(px, 25, px, py, cream, 1.3, '3 3')
      if (j === 1) {
        art += circle(px, py, 3.5, steel)
        continue
      }
      art += line(px, py, px, 179, steel, 1, '3 3') + parcel(px, py)
      art += note(px + (j ? 15 : -12), py - 15, 'O ABC'[j], cream)
      art += note(px, 192, `${number(t)} s`, ice)
    }
    return plate(
      '补回抛出点 O。A、B、C 对应松钩后 0.4、0.6、0.8 秒。从 O 到 A 水平前进 3.20 米。',
      art,
      '从 O 开始计时，A 已是两个时间间隔之后的画面。',
      true
    )
  }

  const observe = {
    title: '松钩后，箱子往哪儿走',
    lead: '飞行器向右匀速平飞，松钩时不给箱子额外的推力。同一高度的蓝球同时从静止释放，忽略空气阻力。',
    figure: observation,
    steps: [
      {
        prompt: '站在岸上看，接触接收面之前，箱子会怎样运动？',
        options: [
          '向右下方沿曲线运动，始终和蓝球等高',
          '失去牵引就竖直落下，始终和蓝球等高',
          '先水平飞一段再下落，起初比蓝球高',
        ],
        hints: [
          '看松钩前一瞬，箱子相对岸边有没有向右的速度？',
          '松钩只撤去挂钩的拉力。箱子保留原来的速度，同时受到重力。',
          '比较球和箱的竖直初速度与竖直加速度。水平方向又有什么力能把箱子刹停？',
        ],
        feedback: [
          '箱子保留向右的速度，同时和蓝球一起加速下落。',
          '撤掉牵引不能把原有的水平速度突然变成零。设想坐在飞行器上看和站在岸上看的区别。',
          '松钩时竖直速度为零，但重力一直存在。即使时间很短，箱子也已经下落了一小段。',
        ],
        why: '箱子和蓝球在竖直方向的起点、初速度、加速度都相同，每一刻的高度就相同。若飞行器继续原速平飞，箱子还会一直在它的正下方。',
      },
    ],
  }
  const operate = {
    title: '调好速度，接住补给',
    lead: tex`飞行器向右匀速平飞，松钩时同步释放静止的蓝球。从同一高度下落 $12.8\ \mathrm{m}$ 到接收面，忽略空气阻力，取 $g=10\ \mathrm{m/s^2}$。`,
    mount,
  }
  const discover = {
    title: '按相同的时间间隔读图',
    lead: tex`先看一次水平试投。相机在松钩时拍第一帧，以后每隔 $0.4\ \mathrm{s}$ 拍一帧，忽略空气阻力，取 $g=10\ \mathrm{m/s^2}$。`,
    figure: (i, done) => (i ? descent(done) : calibration(done)),
    steps: [
      {
        prompt: '把四段时间逐段比较，箱子在两个方向上分别走了多远？',
        options: [
          tex`水平各走 $4.8\ \mathrm{m}$，下落距离之比为 $1:3:5:7$`,
          tex`水平各走 $4.8\ \mathrm{m}$，下落距离之比为 $1:4:9:16$`,
          tex`水平距离和下落距离都一段比一段长`,
        ],
        feedback: [
          '每段水平距离相等，每段下落距离按相同的差值增加。',
          '这个比例来自每一帧离起点的落差。要看第二段单独落了多少，先减去第一段的落差。',
          '图上相邻箱心间的斜距离在增大。只看它们在水平方向的投影，相邻间距怎样变？',
        ],
        hints: [
          '读图时分两次看。先只看下方的横坐标，再只看左边的下落距离。',
          '相邻两帧的位置读数相减，就得到这一段走的距离。',
          tex`头两段分别下落 $0.8\ \mathrm{m}$ 和 $(3.2-0.8)\ \mathrm{m}$。把每段的结果都除以 $0.8\ \mathrm{m}$。`,
        ],
        why: tex`四段分别下落 $0.8\ \mathrm{m}$、$2.4\ \mathrm{m}$、$4.0\ \mathrm{m}$ 和 $5.6\ \mathrm{m}$，每段比前一段多 $1.6\ \mathrm{m}$。从竖直初速度为零的时刻开始等时取段，才得到这组奇数比。`,
      },
      {
        prompt: tex`甲、乙两箱同时松钩，水平速度相同。乙箱松钩时还以 $2\ \mathrm{m/s}$ 向下运动。谁先到同一接收面？`,
        options: ['乙先到', '同时到', '甲先到'],
        feedback: [
          '乙在竖直方向已有向下的初速度，经过同样的时间会多落一段。',
          '相同的重力加速度保证竖直速度的增加量相同。两箱松钩时的竖直速度相同吗？',
          '比较同一时刻的竖直速度。乙一开始就在向下运动，两者受到的重力加速度又相同。',
        ],
        hints: [
          '只看松钩瞬间箭头的竖直分量。',
          '竖直方向上，甲从静止开始，乙带着向下的速度开始。',
          tex`同样经过 $t$ 秒，两箱因重力多走的距离相同，乙还要加上初速度带来的 $2t$ 米。`,
        ],
        why: tex`向下为正。甲的落差是 $\tfrac12gt^2$，乙的是 $2t+\tfrac12gt^2$。乙做斜抛运动，不能直接套用平抛的下落时间。`,
      },
    ],
  }

  const derive = {
    title: '用同一段时间连接两个方向',
    lead: tex`从水平抛出的一刻计时，水平向右和竖直向下为正。初速度大小为 $v_0$，重力加速度为 $g$，忽略空气阻力。`,
    figure: (i, done) => [forces, area, inverse, angles][i](done),
    steps: [
      {
        prompt: tex`箱子离开挂钩后只受重力。经过 $t$ 时间，两个方向的分速度怎样变？`,
        options: [tex`$v_x=v_0$，$v_y=gt$`, tex`$v_x=0$，$v_y=gt$`, tex`$v_x=v_0$，$v_y=v_0+gt$`],
        feedback: [
          '水平合力为零，水平速度不变。竖直加速度为重力加速度。',
          '水平合力为零，只能说明水平加速度为零。松钩时箱子已经在向右运动。',
          '把初速度投影到两条坐标轴上。水平抛出的箱子，竖直初速度是多少？',
        ],
        hints: [
          '先把向右的速度箭头与重力箭头分开。',
          tex`由 $F=ma$，两个方向的加速度分别是 $0$ 和 $g$。`,
          tex`各自用 $v=v_{\text{初}}+at$。两个方向的初速度分别为 $v_0$ 和 $0$。`,
        ],
        why: tex`水平没有力让箱子变速，所以 $x=v_0t$。竖直方向由 $mg=ma_y$ 得 $a_y=g$，下落的快慢与质量无关。`,
      },
      {
        prompt: tex`到时刻 $t$，竖直分速度从零增至 $gt$。怎样用图线下面的面积求下落距离？`,
        options: [
          tex`按三角形算，$y=\tfrac12gt^2$`,
          tex`用末速度乘时间，$y=gt^2$`,
          tex`用初速度乘时间，$y=0$`,
        ],
        feedback: [
          '把每一小段的竖直速度乘上这段时间，累加起来就是图线下方的面积。',
          '这样相当于从松钩时就一直以末速度下落。图线下方只占这个长方形的一部分。',
          '竖直分速度只有在松钩瞬间为零，随后每一小段时间都有下落。',
        ],
        hints: [
          '看整段图线，从原点到末点，竖直速度一直在增加。',
          '在速度随时间变化的图上，底边是所用时间，高是末速度。',
          tex`也可先取平均速度 $\bar v_y=\dfrac{0+gt}{2}$，再乘以时间。`,
        ],
        why: tex`水平距离用水平匀速运动算。竖直下落距离用平均速度算。合起来就是 $x=v_0t$，$y=\tfrac12gt^2$，两式共用同一个 $t$。`,
      },
      {
        prompt: tex`箱子恰好落到静止的车心。已知落差 $h$ 和水平距离 $x$，怎样反求初速度大小？`,
        options: [
          tex`$v_0=x\sqrt{\dfrac{g}{2h}}$`,
          tex`$v_0=x\sqrt{\dfrac{2g}{h}}$`,
          tex`$v_0=\sqrt{x^2+h^2}\sqrt{\dfrac{g}{2h}}$`,
        ],
        feedback: [
          '落差确定飞行时间，水平距离除以这段时间就得到初速度。',
          tex`查一下从 $h=\tfrac12gt^2$ 解出的 $t^2$。两边同乘 $2$ 时，哪一边出现 $2h$？`,
          '起点到终点的直线距离除以总时间，给出平均速度的大小。这里只要水平方向的速度。',
        ],
        hints: [
          '先把图中竖直那一段距离单独拿出来，能不能只用它求时间？',
          tex`由 $h=\tfrac12gt^2$，取正根 $t=\sqrt{2h/g}$。`,
          tex`把这段时间代入 $v_0=x/t$，注意根号中分子、分母的位置。`,
        ],
        why: tex`反过来，已知初速度时，可以把 $t=x/v_0$ 代入竖直位移公式，得到轨迹 $y=\dfrac{g}{2v_0^2}x^2$。要判断能否越过障碍，就算飞到障碍正上方时已下降多少。`,
      },
      {
        prompt: tex`图中位移与水平线夹角为 $\alpha$，瞬时速度与水平线夹角为 $\beta$。任意空中点 $P$ 都满足哪条关系？`,
        options: [tex`$\tan\beta=2\tan\alpha$`, tex`$\beta=2\alpha$`, tex`$\tan\beta=\tan\alpha$`],
        feedback: [
          '水平方向速度始终相同，竖直方向的末速度是平均速度的两倍。',
          tex`斜率加倍不等于角度加倍。若 $\alpha=45^\circ$，角度加倍会让速度竖直向下，这与水平分速度不变矛盾。`,
          '从抛出点连到 P 是位移方向，P 点的切线才是此刻的速度方向。',
        ],
        hints: [
          '位移看从起点到 P 的直线。瞬时速度看轨迹在 P 的切线。',
          tex`两个角的正切分别是 $y/x$ 和 $v_y/v_x$。`,
          tex`将 $\dfrac{gt^2/2}{v_0t}$ 和 $\dfrac{gt}{v_0}$ 分别约分，再比较两个比值。`,
        ],
        why: tex`$\tan\alpha=\dfrac{gt}{2v_0}$，$\tan\beta=\dfrac{gt}{v_0}$。图上把速度反向延长，交点恰在水平距离的中点。遇到“垂直撞击”，应拿切线去对准接触面的法线。`,
      },
    ],
  }
  const guide = {
    title: '从三帧残片找回抛出点',
    lead: tex`固定相机只留下另一次平抛的连续三帧 $A$、$B$、$C$，其中 $A$ 已在抛出之后。相邻两帧时间间隔相同，忽略空气阻力，取 $g=10\ \mathrm{m/s^2}$。`,
    figure: strobe,
    steps: [
      {
        prompt: tex`设相邻两帧间隔为 $T$。两段下落距离依次为 $1.00\ \mathrm{m}$ 和 $1.40\ \mathrm{m}$，怎样求 $T$？`,
        options: [
          tex`$gT^2=(1.40-1.00)\ \mathrm{m}$`,
          tex`$\tfrac12gT^2=1.00\ \mathrm{m}$`,
          tex`$gT^2=(1.40+1.00)\ \mathrm{m}$`,
        ],
        hints: [
          'A 是相机留下的第一个位置。箱子经过 A 时，竖直速度已经不为零。',
          tex`两段下落距离分别为 $v_{yA}T+\tfrac12gT^2$ 和 $v_{yB}T+\tfrac12gT^2$。`,
          tex`相减可消掉相同的二次项，再用 $v_{yB}-v_{yA}=gT$。`,
        ],
        feedback: [
          '两段的起始竖直速度相差一个时间间隔内的速度增加量。',
          '这个式子要求 A 点的竖直速度为零。真正的抛出点已经在相机画面之外。',
          '两段相加得到从 A 到 C 的总落差，其中仍含 A 点未知的竖直速度。',
        ],
        why: tex`两段落差之差为 $(v_{yB}-v_{yA})T=gT^2$。于是 $T=\sqrt{0.40/10}\ \mathrm{s}=0.20\ \mathrm{s}$。这个方法不需要知道抛出点。`,
      },
      {
        prompt: tex`已知 $T=0.20\ \mathrm{s}$。求经过 $B$ 时竖直分速度的大小。`,
        answer: 6,
        unit: 'm/s',
        hints: [
          '从 A 到 C 一共经历两个时间间隔。B 恰在这段时间的中间。',
          '竖直方向是匀变速运动，中间时刻的速度等于整段的平均速度。',
          tex`用 A 到 C 的总落差 $(1.00+1.40)\ \mathrm{m}$ 除以 $2T$。`,
        ],
        feedback:
          '只取 AB 或 BC 的落差除以一个时间间隔，算到的是那一段的平均速度。请选一段以 B 为中间时刻的过程。',
        why: tex`两端的竖直速度分别比 $v_{yB}$ 小和大 $gT$，平均后正好是 $v_{yB}$。于是 $v_{yB}=\dfrac{2.40}{0.40}\ \mathrm{m/s}=6.0\ \mathrm{m/s}$。`,
      },
      {
        prompt: tex`在 $B$ 点，竖直分速度大小为 $6.0\ \mathrm{m/s}$。求此时速度与水平线夹角的正切值。`,
        answer: 0.75,
        unit: '',
        decimals: 2,
        hints: [
          '只看 B 点的速度。先用相邻两帧的水平距离求水平分速度。',
          tex`$v_x=\dfrac{1.60}{0.20}\ \mathrm{m/s}$，水平方向没有加速度。`,
          tex`求比值 $v_{yB}/v_x$。夹角从水平线量起。`,
        ],
        feedback: 'BC 的斜率代表这段的平均速度方向。请取 B 点的竖直分速度，除以同一时刻的水平分速度。',
        why: tex`$v_x=8.0\ \mathrm{m/s}$，所以 $\tan\beta=6/8=0.75$。还可用弦 $AC$ 的斜率 $2.40/3.20$ 核对。`,
      },
      {
        prompt: tex`水平速度为 $8.0\ \mathrm{m/s}$，$B$ 点向下的速度为 $6.0\ \mathrm{m/s}$。抛出点到 $A$ 的水平距离是多少？`,
        answer: 3.2,
        unit: 'm',
        hints: [
          '在真正的抛出点，哪个方向的速度为零？',
          tex`由 $v_{yB}=gt_B$ 得到从抛出到 B 的时间，A 比 B 早 $0.20\ \mathrm{s}$。`,
          tex`所求距离为 $v_x(t_B-T)$，用初速度找回缺失的水平距离。`,
        ],
        feedback: '先用竖直速度把时钟拨回抛出时刻。注意所得时间到 B 为止，还要退回一帧才到 A。',
        why: tex`从抛出到 $B$ 用时 $6/10=0.60$ 秒，到 $A$ 用时 $0.40$ 秒，所以 $x_A=8.0\times0.40\ \mathrm{m}=3.20\ \mathrm{m}$。检验时把 $A$、$B$ 的落差相减，恰好是 $1.00\ \mathrm{m}$。`,
      },
    ],
  }
  islandMissions['P05-2'] = {
    title: '断桥投送',
    brief: '调好平飞速度，把补给送到断桥下的接收车上。',
    intro: '风暴冲断了东岸的桥面，药箱还停在海湾这侧。先用空箱试投，再让沿桥下轨道驶来的接收车接住药箱。',
    observe,
    operate,
    discover,
    derive,
    guide,
  }
})()
;
// quest-cell.js
'use strict'
// The same displacement reaction, first in one beaker and then in two half-cells.
// All quantities and diagrams below describe discharge. No competing reactions.
;(() => {
  const observe = {
    title: '红色的铜从哪里来',
    lead: '把一小块锌片浸入硫酸铜溶液。过了一会儿，锌片表面析出红色的铜，溶液的蓝色变浅。',
    figure: (i, done) => trialFigure(done),
    steps: [
      {
        prompt: '如果用这个反应供电，哪种粒子要从外电路接收电子？',
        options: [
          String.raw`溶液中的 $\ce{Cu^2+}$`,
          String.raw`锌片中的 $\ce{Zn}$ 原子`,
          String.raw`溶液中的 $\ce{SO4^2-}$`,
        ],
        hints: [
          '盯住新析出的红色固体。反应前，铜元素在哪儿？',
          String.raw`原来溶液中的 $\ce{Cu^2+}$ 变成了电中性的铜原子。`,
          '电子带负电。带两个单位正电荷的离子变成中性原子，需要得到还是失去电子？',
        ],
        feedback: [
          '铜元素的化合价从 +2 降到 0。每个铜离子得到两个电子。',
          String.raw`锌片溶解时，锌原子变为 $\ce{Zn^2+}$。形成带正电的离子时，锌失去了电子。`,
          '蓝色变浅，说明溶液中的铜离子减少。硫酸根离子在这个反应中没有得失电子。',
        ],
        why: String.raw`直接接触时，$\ce{Cu^2+}$ 在锌片表面就能得到电子，电子不必经过用电器。试着把锌和铜离子分开，让电子绕道去做功。`,
      },
    ],
  }

  const operate = {
    title: '让岸边的信号灯闪起来',
    lead: '用锌和铜离子的反应组装一节原电池。信号器能升压、储能，接反时会自动切断电路。',
    mount,
  }

  const discover = {
    title: '有了导线，为什么还要盐桥',
    lead: '两支电极始终通过电流表相连。保持其他条件相同，只改变两杯溶液之间的连接，等指针稳定后再比较。',
    figure: (i, done) => (i ? balanceFigure(done) : testFigure(done)),
    steps: [
      {
        prompt: '玻璃棒和盐桥都能跨过杯沿。为什么只有装上盐桥才能维持电流？',
        options: [
          '盐桥里有能移动的离子，可以补偿两杯溶液中电荷的变化',
          '盐桥把锌片放出的电子直接送进右杯溶液',
          '盐桥提供铜离子，使铜极附近的蓝色保持不变',
        ],
        hints: [
          '三次实验中，金属导线都接好了。缺少的是两杯溶液之间的通路。',
          String.raw`盐桥的凝胶里含有 $\ce{KNO3}$，有能移动的 $\ce{K+}$ 和 $\ce{NO3-}$。`,
          '金属靠自由电子导电。电解质溶液中，哪些带电粒子能定向移动？',
        ],
        feedback: [
          '离子在盐桥中定向移动，构成内电路的一部分。',
          '电子沿金属导线传递。盐桥里没有让自由电子穿过两杯溶液的金属通路。',
          String.raw`盐桥里装的是硝酸钾，不能补充 $\ce{Cu^2+}$。随着放电，右杯的蓝色会变浅。`,
        ],
        why: '若两杯间没有离子通路，电荷稍有积累就会阻碍电子继续转移，电流很快趋近于零。单液原电池中，两极浸在同一份电解质溶液里，可以不用盐桥。',
      },
      {
        prompt: String.raw`放电时，$\ce{KNO3}$ 盐桥里的两种离子主要向哪边迁移？`,
        options: [
          String.raw`$\ce{NO3-}$ 向锌极，$\ce{K+}$ 向铜极`,
          String.raw`$\ce{NO3-}$ 向铜极，$\ce{K+}$ 向锌极`,
          String.raw`两种离子都向 $\ce{Cu^2+}$ 浓度降低的一侧`,
        ],
        hints: [
          '暂时不考虑盐桥。锌片溶解和铜离子消耗，分别使哪杯溶液里的正电荷增加、哪杯减少？',
          String.raw`左杯生成 $\ce{Zn^2+}$，右杯消耗 $\ce{Cu^2+}$。两杯中的硫酸根离子都没有参加电极反应。`,
          '要维持电中性，产生阳离子的一侧需要补入负电荷，消耗阳离子的一侧需要补入正电荷。',
        ],
        feedback: [
          '左侧生成锌离子，阴离子向左迁移。右侧消耗铜离子，阳离子向右迁移。',
          String.raw`若再把 $\ce{K+}$ 送到产生 $\ce{Zn^2+}$ 的一侧，这边溶液的正电荷会更多。`,
          '右杯少的是正电荷。若等量移入两种一价离子，正、负电荷正好相抵，不能补偿这种变化。',
        ],
        why: '判断离子流向，先看电极反应使附近溶液增加或减少哪种电荷。电极的正、负号表示两极电势的相对高低。两杯溶液整体都保持近似电中性。',
      },
    ],
  }

  const derive = {
    title: '从电子守恒推出两极的质量变化',
    lead: '只考虑锌被氧化、铜离子被还原这一对反应。把电极反应式写出来，检查原子数和电荷是否分别守恒。',
    figure: (i, done) => (i < 2 ? electrodeFigure(i, done) : countingFigure(done)),
    steps: [
      {
        prompt: String.raw`锌原子进入溶液成为 $\ce{Zn^2+}$。锌极的反应式和极性应怎样写？`,
        options: [
          String.raw`负极，$\ce{Zn -> Zn^2+ + 2e-}$`,
          String.raw`正极，$\ce{Zn -> Zn^2+ + 2e-}$`,
          String.raw`负极，$\ce{Zn^2+ + 2e- -> Zn}$`,
        ],
        hints: [
          '锌片变薄。反应式左边应是锌原子，还是溶液中的锌离子？',
          String.raw`一个锌原子电中性，生成的 $\ce{Zn^2+}$ 带两个单位正电荷。把失去的电子写在生成物一边。`,
          '放电时，向外电路提供电子的电极是负极。',
        ],
        feedback: [
          '锌失去电子，发生氧化反应。式子右边的总电荷为零，与左边相等。',
          '反应式正确。电子从锌片进入外电路，放电时提供电子的这一极是负极。',
          '你写的是锌离子得到电子、析出锌的过程。这会使锌片增重，与观察相反。',
        ],
        why: String.raw`锌的化合价由 $0$ 升到 $+2$。试题中也常写成 $\ce{Zn - 2e- -> Zn^2+}$。两种写法都表示每个锌原子失去两个电子。`,
      },
      {
        prompt: '电子沿导线到达铜片。铜片增重，铜极上发生了什么反应？',
        options: [
          String.raw`$\ce{Cu^2+ + 2e- -> Cu}$`,
          String.raw`$\ce{Cu -> Cu^2+ + 2e-}$`,
          String.raw`$\ce{Cu^2+ + e- -> Cu}$`,
        ],
        hints: [
          '蓝色变浅说明溶液中的铜离子被消耗。铜片增加的质量来自析出的铜。',
          '在得到电子的反应中，把电子放在反应物一边。',
          String.raw`式子右边的 $\ce{Cu}$ 不带电。左边要用多少个电子抵消 $\ce{Cu^2+}$ 所带的电荷？`,
        ],
        feedback: [
          '铜离子在铜片表面得到两个电子，发生还原反应。铜片是正极。',
          '这个反应会消耗铜片，并使蓝色加深。这里铜片上有新的铜析出。',
          '检查电荷。一个铜离子只得到一个电子，净电荷仍为 +1。',
        ],
        why: String.raw`铜片导电，真正得到电子的是溶液中的 $\ce{Cu^2+}$。两式相加，消去电子，得到总反应 $\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$。原电池把自发氧化还原反应释放的部分化学能转化为电能。`,
      },
      {
        prompt: String.raw`锌铜原电池按 $\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$ 放电，析出的铜全部附着在铜片上。若锌片减轻 $0.65\ \mathrm{g}$，铜片增重多少？取 $M(\ce{Zn})=65\ \mathrm{g/mol}$，$M(\ce{Cu})=64\ \mathrm{g/mol}$。`,
        answer: 0.64,
        unit: 'g',
        hints: [
          '先把锌片减少的质量除以锌的摩尔质量。',
          String.raw`$1\ \mathrm{mol}$ 锌失去 $2\ \mathrm{mol}$ 电子。这些电子能让多少摩尔铜离子变成铜？`,
          String.raw`两式中电子的系数相同。先用 $0.65\div 65$ 求析出铜的物质的量，再乘以铜的摩尔质量。`,
        ],
        feedback: '电子得失数相等，消耗的锌和析出的铜物质的量也相等。注意两种金属的摩尔质量不同。',
        why: String.raw`消耗 $0.010\ \mathrm{mol}$ 锌，转移 $0.020\ \mathrm{mol}$ 电子，析出 $0.010\ \mathrm{mol}$ 铜。铜片增重 $0.010\times64\ \mathrm{g}=0.64\ \mathrm{g}$。若有锌直接与其他物质反应，就要扣除这部分锌。`,
      },
    ],
  }

  const guide = {
    title: '换电极、换位置，判据还成立吗',
    lead: String.raw`前三问研究备用锌银电池，放电时发生 $\ce{Zn + 2Ag+ -> Zn^2+ + 2Ag}$。最后换一种电池，检验判断正负极的方法。`,
    figure: (i, done) => (i === 3 ? alkalineFigure(done) : silverFigure(i, done)),
    steps: [
      {
        prompt: '放电时，金属导线中电子的定向移动方向与电流方向分别怎样？',
        options: ['电子从右向左，电流从左向右', '电子从左向右，电流从右向左', '电子和电流都从右向左'],
        hints: [
          '先从总反应中找化合价升高的元素，再去图中定位它所在的电极。',
          String.raw`$\ce{Zn -> Zn^2+ + 2e-}$。锌片在图的右边。`,
          '电子从负极经外电路移向正极。金属导线中，规定的电流方向与电子定向移动的方向相反。',
        ],
        feedback: [
          '右侧锌极发生氧化，电子沿外电路移向左侧银极。',
          '试着遮住左右位置，先判断谁提供电子。这次锌片在右边。',
          '电子带负电。电流方向按正电荷定向移动的方向规定。',
        ],
        why: '先判断得失电子，再把方向标回图中。左右位置可以交换，放电时负极氧化、正极还原的关系不变。',
      },
      {
        prompt: String.raw`若有 $\ce{KCl}$ 和 $\ce{KNO3}$ 两种盐桥，已知氯化银难溶于水。选哪一种？其中的 $\ce{K+}$ 主要向哪里迁移？`,
        options: [
          String.raw`选 $\ce{KNO3}$，向左侧银极迁移`,
          String.raw`选 $\ce{KCl}$，向左侧银极迁移`,
          String.raw`选 $\ce{KNO3}$，向右侧锌极迁移`,
        ],
        hints: [
          '盐桥两端都浸在溶液里，接触处的离子可以相遇。先检查有没有干扰反应。',
          String.raw`$\ce{Ag+}$ 与 $\ce{Cl-}$ 可能在盐桥口生成沉淀。再看放电时哪侧在消耗阳离子。`,
          String.raw`$\ce{K+}$ 的迁移要能补偿 $\ce{Ag+}$ 得电子析出银带来的电荷变化。`,
        ],
        feedback: [
          '硝酸钾不干扰两极反应。左侧消耗银离子，盐桥阳离子主要向左侧迁移。',
          String.raw`离子流向判断正确。即使 $\ce{Cl-}$ 主要向锌极迁移，盐桥左端的 $\ce{Cl-}$ 仍能与 $\ce{Ag+}$ 接触。`,
          '盐桥选对了。右侧锌片溶解，溶液中正电荷有增多的趋势，再移入钾离子会怎样？',
        ],
        why: String.raw`选盐桥要检查它与两侧溶液接触时是否反应。这里要避开 $\ce{Ag+ + Cl- -> AgCl v}$。选定盐桥后，再由电极反应判断离子迁移的方向。`,
      },
      {
        prompt: String.raw`两极没有副反应，锌片减轻 $1.30\ \mathrm{g}$，析出的银全部附着在银片上。银片增重多少？取 $M(\ce{Zn})=65\ \mathrm{g/mol}$，$M(\ce{Ag})=108\ \mathrm{g/mol}$。`,
        answer: 4.32,
        unit: 'g',
        hints: [
          '把质量换成物质的量，再读总反应中的系数。',
          String.raw`每个锌原子失去两个电子，每个 $\ce{Ag+}$ 只得到一个电子。`,
          String.raw`银片增重的数值为 $(1.30\div 65)\times 2\times 108$。`,
        ],
        feedback: '先算消耗锌的物质的量。原来一个铜离子接收的电子，现在需要几个银离子来接收？',
        why: String.raw`消耗 $0.0200\ \mathrm{mol}$ 锌，转移 $0.0400\ \mathrm{mol}$ 电子，析出 $0.0400\ \mathrm{mol}$ 银。增重 $0.0400\times108\ \mathrm{g}=4.32\ \mathrm{g}$。若题目问溶液质量变化，还要考虑离子的迁入和迁出。`,
      },
      {
        prompt: String.raw`另取镁片、铝片组成原电池，电解质为氢氧化钠溶液。放电时铝溶解生成 $\ce{[Al(OH)4]-}$，镁片表面有氢气逸出。假设镁本身不反应，哪一极是负极？`,
        options: ['铝极，铝元素的化合价升高', '镁极，金属活动性顺序中镁排在铝前', '镁极，气体一定在负极生成'],
        hints: [
          '注意电解质已经换成了碱溶液。',
          String.raw`$\ce{[Al(OH)4]-}$ 中铝元素为 $+3$ 价。铝的化合价怎样变化？`,
          '发生氧化反应的一极才是放电负极。析出氢气时，水中的氢从 +1 价变为 0 价。',
        ],
        feedback: [
          '铝由 0 价变为 +3 价，失去电子。铝极是负极。',
          '金属活动性顺序可以作参考。题设已说明，在这种介质中镁本身没有被氧化。',
          '这里的气泡是水在镁片表面得到电子产生的氢气。这是还原反应。',
        ],
        why: String.raw`在题设条件下，铝失去电子，水在镁片上发生 $\ce{2H2O + 2e- -> H2 ^ + 2OH-}$。电极材料、反应介质和实际现象都要看，不能只按金属活动性顺序判定负极。`,
      },
    ],
  }

  islandMissions['C06-2'] = {
    title: '灯塔电源室',
    brief: '组装锌铜原电池，恢复岸边的低功耗信号灯',
    intro:
      '风暴切断了岸边的电缆，返航的小艇还在等靠岸信号。电源室里留下两种金属和两杯溶液，能不能用它们发出灯光？',
    observe,
    operate,
    discover,
    derive,
    guide,
  }

  // Observation and reasoning plates. Keep the givens layer separate from each
  // solution layer, including the description a screen reader will announce.
  function plate(name, drawing, h = 204) {
    return `<div class="q-cell-plate">${fieldSvg(name, drawing, h, 360, '#fbfaf1')}</div>`
  }
  const silver = ['#2e4057', '#6b7e93', '#a9bbca', '#cddbe4', '#e4eef4', '#fff']
  const zinc = ['#233b4a', '#4a667d', '#7890a2', '#9cb3be', '#cedfe4', '#f5ffff']
  const copper = ['#603432', '#943e28', '#c35e38', '#f08f53', '#ffc383', '#fff0c3']

  function bench(y) {
    const { r, crisp, rep, ink, edge, white, shelf } = islandInk
    return crisp(
      r(17, y - 3, 326, 4, '#e3dfc8') +
        shelf(8, y, 352, 10, 'sand') +
        rep(2, (i) => {
          const x = i ? 317 : 27
          return (
            r(x, y, 16, 10, ink) +
            r(x + 1, y + 1, 14, 7, edge) +
            r(x + 1, y + 1, 14, 2, '#95b8bb') +
            r(x + 7, y + 4, 2, 2, white)
          )
        })
    )
  }
  function metal(x, y, w, h, color) {
    const { r, crisp, tint } = islandInk
    return (
      inkLab.strip(x - w / 2, y, w, h, color) +
      crisp(
        tint(0.58, r(x - w / 2 + 4, y + 3, w / 5, h - 6, color[4]) + r(x + 2, y + 4, 2, h - 9, color[4])) +
          r(x - w / 2 + 1, y + 2, w / 2, 1, color[5])
      )
    )
  }
  function trialFigure(done) {
    const { caption, t, crisp, r, rep, arrow, tag, ink, brick, blue, pine, gray, tint } = islandInk
    return plate(
      '锌片浸入蓝色的硫酸铜溶液，过一段时间，锌片表面析出红色固体，蓝色变浅。' +
        (done ? '铜离子得到电子，生成铜。' : ''),
      caption(89, 22, '刚浸入') +
        caption(271, 22, '静置一段时间') +
        bench(147) +
        rep(2, (k) => {
          const x = k ? 271 : 89
          return (
            inkLab.vessel(x, 147, 117, 86, 0.72, k ? '#b9e3f5' : '#4facdf', '', true) +
            metal(x, 36, 32, 95, zinc) +
            t(x, 55, 'Zn', ink, 15, 'middle', 700) +
            tint(0.16, r(x - 15, 86, 30, 44, '#417ba5')) +
            (k
              ? crisp(
                  rep(17, (i) => {
                    const y = 90 + 2.4 * i
                    const left = x - 15 - ((i * 7) % 5),
                      width = 32 + ((i * 5) % 6)
                    return (
                      r(left, y, width, 3, copper[1]) +
                      r(left + 2, y, width - 5, 3, copper[2]) +
                      rep(5, (j) =>
                        r(
                          left + 1 + ((8 * j + 3 * i) % 26),
                          y + ((i + j) % 2),
                          2 + ((i * j) % 6),
                          2,
                          copper[1 + ((i * 7 + j) % 4)]
                        )
                      )
                    )
                  })
                )
              : '')
          )
        }) +
        arrow(158, 97, 202, 97, gray, 2.8, 10) +
        t(89, 178, '硫酸铜溶液', blue) +
        t(271, 178, '红色固体附着', brick) +
        (done
          ? tag(180, 204, 'Cu²⁺ + 2e⁻ → Cu', pine, 15, 178, '#dcf2e7')
          : t(180, 204, '同一烧杯，溶液的蓝色变浅', ink, 14)),
      218
    )
  }

  function wire(x, u, top, bottom, color) {
    const { p } = islandInk
    const s = `M${x} ${bottom}V${top + 4}l4 -4H${u - 4}l4 4V${bottom}`
    return p(s, '#122e3b', 4) + p(s, color || '#688892', 1.5)
  }

  function meter(x, y, on) {
    const { ink, r, p, rep, panel, crisp, chip, l } = islandInk
    return (
      panel(x - 17, y - 12, 34, 26, 'slate') +
      crisp(chip(x - 13, y - 9, 26, 18, '#fff4ce', 2) + r(x - 3, y + 5, 6, 3, ink)) +
      rep(5, (j) => {
        const a = (j - 2) * 0.48
        return l(
          x + 11 * Math.sin(a),
          y + 5 - 11 * Math.cos(a),
          x + 9 * Math.sin(a),
          y + 5 - 9 * Math.cos(a),
          ink,
          1
        )
      }) +
      p(`M${x} ${y + 5}l${on ? '7 -10' : '-9 -7'}`, '#a33824', 2)
    )
  }

  function testFigure(done) {
    const { ink, edge, rep, p, caption, t, pine, tag, split, fog } = islandInk
    return plate(
      '左杯为锌片和硫酸锌溶液，右杯为铜片和硫酸铜溶液。两杯之间不连接或搭玻璃棒，指针稳定后都不偏转。搭硝酸钾盐桥，指针持续偏转。' +
        (done ? '需要离子通路。' : ''),
      split(120, 8, 147) +
        split(240, 8, 147) +
        rep(3, (i) => {
          const x = 60 + i * 120
          return (
            caption(x, 22, ['不连接', '玻璃棒', '硝酸钾盐桥'][i], i === 2 ? pine : ink) +
            wire(x - 40, x + 40, 48, 78) +
            meter(x, 48, i === 2) +
            inkLab.vessel(x - 30, 128, 40, 47, 0.7, '#edf6f5', '', false) +
            inkLab.vessel(x + 30, 128, 40, 47, 0.7, 'cu', '', false) +
            metal(x - 40, 69, 11, 52, zinc) +
            metal(x + 40, 69, 11, 52, copper) +
            (i === 2
              ? inkLab.salt(x - 21, 108, x + 21, 30)
              : i
                ? p(`M${x - 21} 108V82q0 -4 4 -4h34q4 0 4 4v26`, '#3b6677', 7) +
                  p(`M${x - 21} 108V82q0 -4 4 -4h34q4 0 4 4v26`, '#cadce4', 4)
                : '') +
            t(x, 151, i === 2 ? '持续偏转' : '无偏转', i === 2 ? pine : edge, 14, 'middle', 650)
          )
        }) +
        t(180, 178, '左杯  Zn、ZnSO₄ 溶液　右杯  Cu、CuSO₄ 溶液', ink, 14) +
        (done
          ? tag(180, 202, '盐桥让离子能够迁移', pine, 14, 168, fog)
          : t(180, 202, '三组的外电路相同', edge, 14)),
      217
    )
  }

  function twoCups(ag) {
    const { ink, t, panel, chip, crisp } = islandInk
    const a = ag ? silver : zinc,
      b = ag ? zinc : copper
    return (
      bench(148) +
      wire(54, 306, 30, 64) +
      panel(148, 17, 64, 28, 'slate') +
      crisp(chip(152, 20, 56, 20, '#fff6d5')) +
      t(180, 35, ag ? '用电器' : '电流表', ink, 14) +
      inkLab.vessel(83, 148, 126, 73, 0.75, '#eef7f6', '', false) +
      inkLab.vessel(277, 148, 126, 73, 0.75, ag ? '#eef7f6' : 'cu', '', false) +
      metal(54, 56, 30, 78, a) +
      metal(306, 56, 30, 78, b) +
      inkLab.clamp(54, 49) +
      inkLab.clamp(306, 49) +
      t(54, 81, ag ? 'Ag' : 'Zn', ink, 15, 'middle', 700) +
      t(306, 81, ag ? 'Zn' : 'Cu', ink, 15, 'middle', 700) +
      inkLab.salt(119, 119, 241, 50)
    )
  }

  function balanceFigure(done) {
    const { ink, t, edge, pine, brick, arrow, label } = islandInk
    return plate(
      '硝酸钾盐桥连接两杯。左侧锌片生成锌离子，右侧铜离子被消耗。' +
        (done ? '硝酸根离子向左迁移，钾离子向右迁移。' : ''),
      twoCups(false) +
        t(180, 58, 'KNO₃ 盐桥', ink, 14) +
        t(82, 179, 'Zn²⁺ 增多', pine, 15) +
        t(278, 179, 'Cu²⁺ 减少', brick, 15) +
        arrow(67, 127, 100, 127, pine, 2.3, 8) +
        arrow(259, 127, 291, 127, brick, 2.3, 8) +
        label(88, 116, 'Zn²⁺', pine, 14) +
        label(272, 116, 'Cu²⁺', brick, 14) +
        (done
          ? arrow(173, 69, 120, 69, pine, 2.6) +
            arrow(187, 69, 240, 69, brick, 2.6) +
            label(151, 94, 'NO₃⁻', pine, 15) +
            label(212, 94, 'K⁺', brick, 15)
          : t(180, 101, 'K⁺', edge, 15) + t(180, 128, 'NO₃⁻', edge, 15)) +
        t(180, 204, done ? '补偿正电荷的变化，维持电中性' : '哪一种离子补偿左杯的电荷变化？', edge, 14),
      220
    )
  }

  function electrodeFigure(cu, done) {
    const { t, label, tag, rep, arrow, ball, ink, brick, pine, blue, edge, fog, warm, crisp, chip } =
      islandInk
    const x = cu ? 282 : 78
    const name = cu ? '铜' : '锌'
    const reaction = cu ? 'Cu²⁺ + 2e⁻ → Cu' : 'Zn → Zn²⁺ + 2e⁻'
    return plate(
      (cu ? '铜片表面有铜析出，溶液中的铜离子减少。' : '锌片逐渐溶解，溶液中出现更多锌离子。') +
        (done ? (cu ? '铜离子在正极得到两个电子。' : '锌在负极失去两个电子。') : ''),
      t(x, 23, name + '片 ' + (cu ? 'Cu' : 'Zn'), ink, 16, 'middle', 650) +
        t(360 - x, 23, (cu ? 'CuSO₄' : 'ZnSO₄') + ' 溶液', ink, 15) +
        crisp(
          chip(18, 39, 324, 104, cu ? '#b4e4f9' : '#e3f0ed', 4) +
            chip(cu ? 221 : 18, 39, 121, 104, cu ? '#efd2b9' : '#d2dfe1', 4)
        ) +
        rep(4, (j) =>
          rep(3, (k) => ball(cu ? 242 + 27 * j : 118 - 27 * j, 63 + 27 * k, 13, cu ? copper : zinc))
        ) +
        ball(cu ? 97 : 263, 89, 15, cu ? 'azure' : 'slate') +
        label(cu ? 97 : 263, 63, cu ? 'Cu²⁺' : 'Zn²⁺', blue, 15) +
        arrow(cu ? 119 : 137, 90, cu ? 224 : 239, 90, blue, 2.7, 10) +
        t(180, 117, cu ? '铜析出' : '锌溶解', ink, 14) +
        (done
          ? label(180, 80, cu ? '得到 2e⁻' : '失去 2e⁻', brick, 15) +
            tag(180, 169, reaction, cu ? brick : pine, 16, 189, cu ? warm : fog) +
            t(180, 199, cu ? '正极发生还原反应' : '负极发生氧化反应', ink, 15)
          : t(180, 169, cu ? '铜片增重，蓝色变浅' : '锌片变薄，锌离子增多', ink, 15) +
            t(180, 199, '电极表面局部示意，粒子大小不按比例', edge, 13)),
      216
    )
  }

  function countingFigure(done) {
    const { ink, t, arrow, rep, brick, pine, edge, caption, ball, label } = islandInk
    return plate(
      '左边的锌片减轻 0.65 克。每个锌原子失去两个电子，一个铜离子得到两个电子。' +
        (done ? '铜片增重 0.64 克。' : '求铜片增重。'),
      caption(65, 24, '消耗锌') +
        caption(180, 24, '转移电子') +
        caption(295, 24, '析出铜') +
        ball(65, 67, 23, zinc) +
        label(65, 73, 'Zn', ink, 16) +
        ball(295, 67, 23, copper) +
        label(295, 73, 'Cu', ink, 16) +
        rep(2, (i) => ball(161 + 38 * i, 67, 15, 'ochre') + label(161 + 38 * i, 72, 'e⁻', ink, 15)) +
        t(120, 75, '∼', edge, 28) +
        t(241, 75, '∼', edge, 28) +
        t(65, 115, '1 mol', ink, 16) +
        t(180, 115, '2 mol', ink, 16) +
        t(295, 115, '1 mol', ink, 16) +
        rep(3, (i) => arrow(65 + 115 * i, 127, 65 + 115 * i, 147, edge, 1.8, 6)) +
        t(65, 169, done ? '0.010 mol' : '？', ink, 15) +
        t(180, 169, done ? '0.020 mol' : '？', ink, 15) +
        t(295, 169, done ? '0.010 mol' : '？', ink, 15) +
        t(65, 199, '减 0.65 g', pine, 15, 'middle', 650) +
        t(295, 199, done ? '增 0.64 g' : '增多少克？', brick, 15, 'middle', 650),
      216
    )
  }

  function silverFigure(i, done) {
    const { ink, edge, t, arrow, pine, brick, label } = islandInk
    const reveal = i > 0 || done
    return plate(
      '银片浸在左杯硝酸银溶液中，锌片浸在右杯硝酸锌溶液中，两杯以盐桥连接。' +
        (reveal ? '电子从右向左，电流从左向右。' : '') +
        (i > 1 || (i === 1 && done) ? '硝酸钾盐桥的钾离子向左迁移。' : '') +
        (i === 2 ? (done ? '银片增重 4.32 克。' : '锌片减轻 1.30 克。') : ''),
      twoCups(true) +
        (reveal
          ? arrow(139, 30, 71, 30, pine, 2.7, 9) +
            t(104, 20, 'e⁻', pine, 15) +
            arrow(221, 30, 289, 30, brick, 2.7, 9) +
            t(255, 20, 'I', brick, 15) +
            t(32, 63, '+', brick, 21) +
            t(328, 63, '−', pine, 21)
          : t(105, 20, '？', edge, 16) + t(255, 20, '？', edge, 16)) +
        t(180, 57, i === 1 && !done ? '盐桥待选' : i === 0 ? '盐桥' : 'KNO₃ 盐桥', ink, 14) +
        label(91, 120, 'Ag⁺', edge, 15) +
        label(270, 120, 'Zn²⁺', edge, 15) +
        t(83, 178, 'AgNO₃ 溶液', ink, 15) +
        t(277, 178, 'Zn(NO₃)₂ 溶液', ink, 15) +
        (i > 1 || (i === 1 && done)
          ? arrow(172, 69, 121, 69, pine, 2.5) + label(145, 94, 'K⁺', pine, 15)
          : '') +
        (i === 2
          ? t(83, 204, done ? '增 4.32 g' : '增多少克？', brick, 15) + t(277, 204, '减 1.30 g', pine, 15)
          : t(180, 204, i ? '盐桥两端均与溶液接触' : '放电时的外电路', edge, 14)),
      220
    )
  }

  function alkalineFigure(done) {
    const { t, ink, brick, pine, edge, arrow, label } = islandInk
    return plate(
      '镁片和铝片浸在同一杯氢氧化钠溶液里，镁片表面有氢气，铝片溶解。' + (done ? '铝作负极，镁作正极。' : ''),
      bench(153) +
        wire(82, 278, 33, 60) +
        meter(180, 33, true) +
        inkLab.vessel(180, 153, 290, 76, 0.78, '#e8f5f3', '', false) +
        metal(82, 60, 34, 79, silver) +
        metal(278, 60, 34, 79, zinc) +
        inkLab.clamp(82, 53) +
        inkLab.clamp(278, 53) +
        t(82, 85, 'Mg', ink, 16, 'middle', 650) +
        t(278, 85, 'Al', ink, 16, 'middle', 650) +
        inkLab.bubbles(109, 139, 7) +
        inkLab.bubbles(55, 137, 6) +
        label(136, 113, 'H₂', pine, 15) +
        label(214, 124, '铝溶解', edge, 14) +
        arrow(260, 118, 240, 118, edge, 2, 7) +
        t(180, 183, 'NaOH 溶液', ink, 15) +
        (done
          ? arrow(267, 33, 210, 33, pine, 2.5) +
            t(238, 22, 'e⁻', pine, 15) +
            arrow(151, 33, 94, 33, pine, 2.5) +
            t(123, 22, 'e⁻', pine, 15) +
            t(82, 207, '正极 · 还原', brick, 15) +
            t(278, 207, '负极 · 氧化', pine, 15)
          : t(180, 207, '已知镁本身不参与反应', edge, 14)),
      222
    )
  }

  // The two leads are independent paths; an intact-looking wire alone must
  // never start the indicator. All coordinates on the workbench share this grid.
  const W = 360,
    H = 236
  const X = [0, 62, 298]
  const leadRoute = [
    [62, 72],
    [62, 56],
    [64, 51],
    [70, 46],
    [76, 44],
    [112, 44],
    [126, 48],
    [139, 48],
  ]
  const wireTo = (positive, side) => {
    const normal = positive ? side === 2 : side === 1
    if (positive && !normal)
      return [
        [221, 48],
        [221, 61],
        [215, 75],
        [207, 81],
        [145, 81],
        [132, 78],
        [82, 51],
        [73, 49],
        [67, 51],
        [62, 58],
        [62, 72],
      ]
    const points = normal
      ? leadRoute
      : [
          [298, 72],
          [298, 57],
          [292, 50],
          [283, 48],
          [271, 49],
          [251, 56],
          [213, 72],
          [163, 72],
          [147, 65],
          [139, 55],
          [139, 48],
        ]
    return positive ? points.map(([x, y]) => [W - x, y]).reverse() : points
  }
  const circuit = (s) => {
    const pair = s.z === 1 && s.c === 2
    const wired = pair && s.m === 1 && s.p === 2
    const live = wired && s.b === 2
    return { pair, live, reverse: pair && s.m === 2 && s.p === 1 }
  }

  function paintRoom(canvas) {
    canvas.width = W
    canvas.height = H
    const view = canvas.getContext('2d', { alpha: false })
    const { round, abs, sqrt, sin, cos, max, min } = Math
    const black = '#131e30',
      deep = '#192c40',
      navy = '#243a4c',
      steel = '#365366',
      ivory = '#fff5d3',
      amber = '#efac57',
      ochre = '#b96834',
      brown = '#663c39',
      plum = '#443044'
    let c = view,
      seed = 87101
    const roll = (n) => Math.floor(((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296) * n)
    const layer = (draw) => {
      const out = document.createElement('canvas')
      out.width = W
      out.height = H
      c = out.getContext('2d')
      draw()
      c = view
      return out
    }
    function rect(x, y, w, h, col) {
      c.fillStyle = col
      c.fillRect(round(x), round(y), round(w), round(h))
    }
    function line(x, y, u, v, col, width = 1) {
      const n = max(1, abs(u - x), abs(v - y))
      const a = Math.floor(width / 2)
      for (let i = 0; i <= n; i++)
        rect(x + ((u - x) * i) / n - a, y + ((v - y) * i) / n - a, width, width, col)
    }
    function path(points, col, width = 1) {
      for (let i = 1; i < points.length; i++) line(...points[i - 1], ...points[i], col, width)
    }
    function oval(x, y, w, h, col) {
      for (let j = -h; j <= h; j++) {
        const dx = round(w * sqrt(1 - (j / (h + 0.3)) ** 2))
        rect(x - dx, y + j, 2 * dx + 1, 1, col)
      }
    }
    function stepped(x, y, w, h, col, k = 2) {
      rect(x + k, y, w - 2 * k, h, col)
      rect(x, y + k, w, h - 2 * k, col)
    }
    function halo(x, y, r, col) {
      const fill = c.createRadialGradient(x, y, 0, x, y, r)
      fill.addColorStop(0, col)
      fill.addColorStop(1, col.slice(0, 7) + '00')
      rect(x - r, y - r, 2 * r, 2 * r, fill)
    }
    function shading(y, h, stops) {
      const paint = c.createLinearGradient(0, y, 0, y + h)
      stops.forEach((col, i) => paint.addColorStop(i / (stops.length - 1), col))
      rect(0, y, W, h, paint)
    }
    function bolt(x, y, light = amber) {
      stepped(x - 2, y - 2, 5, 5, black, 1)
      rect(x - 1, y - 1, 3, 3, ochre)
      rect(x - 1, y - 1, 3, 1, light)
      rect(x - 1, y, 1, 1, light)
    }
    function framed(x, y, w, h, face = steel, rim = '#86adad', side = navy) {
      stepped(x, y, w, h, black)
      stepped(x + 1, y + 1, w - 2, h - 2, side)
      stepped(x + 2, y + 2, w - 5, h - 5, face, 1)
      rect(x + 3, y + 1, w - 6, 1, rim)
      rect(x + 1, y + 3, 1, h - 6, rim)
    }

    // Sunset harbour. The tower and the moving boat are unpowered scenery.
    function harbour() {
      shading(0, 68, ['#263966', '#735d8a', '#d58182', '#ffbc76', '#ffe2a7'])
      for (let i = 0; i < 22; i++) {
        const x = roll(W) - 18,
          y = 8 + roll(49),
          w = 10 + roll(39)
        const color = y < 26 ? '#4840698f' : '#99567188'
        rect(x, y, w, 1 + roll(2), color)
        rect(x + 8, y - 2, w * 0.45, 2, color)
        rect(x - 3, y + 2, w * 0.6, 1, '#ffcb9380')
      }
      halo(304, 29, 59, '#ffb362bf')
      oval(304, 29, 12, 12, '#ffdf92')
      oval(304, 28, 11, 11, ivory)
      rect(287, 34, 17, 1, '#ffc480')
      rect(300, 39, 22, 1, '#ffe2ab')
      for (let i = 0; i < 17; i++) {
        const x = roll(W)
        const y = 6 + roll(20)
        rect(x, y, 1, 1, '#ffe4b9ae')
      }
      for (let i = 0; i < 3; i++) {
        for (let x = 0; x < W; x += 2) {
          const y = round(54 + 5 * i - 8 * cos(0.037 * x + 2 * i) - 3 * sin(0.111 * x + 1.4 * i) + roll(3))
          if (y < 68) rect(x, y, 2, 69 - y, ['#b97479', '#845874', '#525070'][i])
        }
      }
      shading(67, 22, ['#c78280', '#715d80', '#345474'])
      rect(0, 67, W, 1, '#ffc597')
      for (let i = 0; i < 370; i++) {
        const x = roll(W),
          y = 68 + roll(18)
        rect(
          x,
          y,
          1 + roll(9),
          1,
          abs(x - 302) < 4 + roll(18) ? '#ffd680' : ['#f4a87c88', '#624c7a91', '#ffe1ac80'][roll(3)]
        )
      }
      for (let x = 0; x < 112; x += 2) {
        const y = round(74 - 17 * max(0, 1 - abs(x - 30) / 48) - 2 * cos(0.22 * x) + roll(3))
        rect(x, y, 2, 76 - y, '#383c58')
        if (roll(3) === 0) rect(x, y, 2, 3, '#5c475e')
      }
      // A masonry lighthouse, with the light in its lantern room still dark.
      for (let i = 0; i < 30; i++) {
        const r = 4 + Math.floor(i / 11)
        rect(30 - r, 30 + i, 2 * r + 1, 1, deep)
        const paint = i >= 9 && i < 17
        rect(31 - r, 30 + i, 2 * r - 1, 1, paint ? '#b74643' : '#c6aca0')
        rect(31, 30 + i, r - 1, 1, paint ? '#f9724b' : '#ffddb1')
      }
      rect(28, 52, 3, 8, navy)
      rect(30, 34, 2, 4, navy)
      rect(30, 48, 2, 2, navy)
      rect(23, 29, 15, 2, deep)
      rect(24, 28, 13, 1, steel)
      rect(26, 21, 9, 7, black)
      rect(27, 22, 3, 5, steel)
      rect(31, 22, 3, 5, '#515a6c')
      rect(24, 20, 13, 2, deep)
      rect(26, 18, 9, 2, '#b34b41')
      rect(28, 16, 5, 2, deep)
      rect(30, 12, 1, 5, deep)
      for (let i = 0; i < 4; i++) {
        const x = 42 + i * 12,
          y = 57 + 2 * i
        rect(x, y, 12, 8, '#343c55')
        rect(x + 8, y + 2, 1, 3, '#f39561')
        rect(x + 2, y - 2, 7, 2, '#593b50')
        rect(x + 4, y - 4, 3, 3, '#593b50')
      }
      for (const [x, y] of [
        [72, 26],
        [82, 22],
        [64, 20],
      ]) {
        path(
          [
            [x - 4, y - 2],
            [x - 2, y - 2],
            [x, y],
            [x + 2, y - 2],
            [x + 4, y - 2],
          ],
          '#54384d'
        )
      }
      halo(303, 73, 29, '#ffb3515b')
    }
    function boat(x, y, on) {
      rect(x - 18, y + 5, 28, 1, '#f5c197aa')
      rect(x - 5, y + 7, 11, 1, '#f5c1976b')
      rect(x - 11, y, 22, 2, deep)
      rect(x - 9, y + 2, 16, 2, plum)
      rect(x - 11, y, 20, 1, '#e66945')
      rect(x - 6, y - 5, 11, 5, navy)
      rect(x - 4, y - 4, 3, 2, on ? '#fff6b1' : steel)
      rect(x + 1, y - 4, 2, 2, on ? '#fff6b1' : steel)
      rect(x - 7, y - 6, 13, 1, ivory)
      rect(x - 1, y - 16, 1, 10, deep)
      rect(x - 1, y - 15, 5, 2, '#ea5745')
      line(x - 1, y - 10, x + 8, y, navy)
      if (on) halo(x - 2, y - 2, 8, '#ffb54899')
    }
    function cabin() {
      rect(0, 86, W, 74, '#1e3246')
      for (const edge of [0, 119, 231, 350]) {
        rect(edge, 0, 10, 88, deep)
        rect(edge + 1, 0, 2, 87, steel)
        rect(edge + 8, 0, 1, 87, brown)
        for (const y of [13, 69]) bolt(edge + 5, y)
      }
      for (const x of [10, 241]) {
        for (let i = 0; i < 6; i++) {
          rect(x, 6 + i * 2, 12 - 2 * i, 2, deep)
          rect(x + 97 + 2 * i, 6 + i * 2, 12 - 2 * i, 2, deep)
        }
        rect(x, 83, 109, 2, '#ffc279')
        rect(x, 85, 109, 2, brown)
        for (const dx of [9, 91]) {
          line(x + dx, 8, x + dx - 9, 29, '#fff4cc18', 4)
          line(x + dx + 4, 9, x + dx - 5, 30, '#fff4cc20')
        }
      }
      rect(0, 0, W, 6, black)
      rect(0, 1, W, 2, '#55434a')
      rect(0, 6, W, 1, '#a3614d')
      rect(0, 87, W, 7, navy)
      rect(0, 87, W, 1, '#7a9091')
      rect(0, 91, W, 2, black)
      for (let x = -12; x < W; x += 32) {
        rect(x, 94, 30, 60, '#284558')
        rect(x + 2, 94, 1, 60, '#3d6070')
        rect(x + 27, 94, 3, 60, '#23394b')
        for (let i = 0; i < 6; i++) rect(x + 3 + roll(23), 98 + roll(38), 1, roll(7), '#46647681')
      }
      for (const x of [0, 333]) {
        framed(x, 99, 27, 54)
        for (let i = 0; i < 7; i++) {
          rect(x + 6, 106 + i * 5, 15, 3, deep)
          rect(x + 6, 109 + i * 5, 15, 1, '#749398')
        }
      }
      rect(0, 149, W, 4, black)
      rect(0, 149, W, 1, '#59747e')
      rect(0, 153, W, 54, '#996049')
      for (let y = 153; y < 205; y += 13) {
        rect(0, y, W, 1, '#d18b54')
        rect(0, y + 11, W, 2, '#653f3b')
        for (let j = 0; j < 34; j++) {
          rect(roll(W), y + 1 + roll(9), 2 + roll(20), 1, roll(2) ? '#a86c51' : '#8a5445')
        }
      }
      rect(0, 206, W, 30, black)
      rect(0, 206, W, 2, '#ebad67')
      rect(0, 208, W, 3, '#75453d')
      rect(0, 212, W, 23, '#4f3540')
      for (let i = 0; i < 130; i++)
        rect(roll(W), 212 + roll(22), 1 + roll(22), 1, roll(2) ? '#603c3e' : '#432e3b')
      for (const x of [87, 273]) {
        oval(x + 3, 190, 79, 13, '#311d3580')
        stepped(x - 73, 174, 146, 28, deep, 5)
        stepped(x - 72, 174, 144, 25, '#547079', 5)
        stepped(x - 67, 177, 134, 20, '#243d50', 4)
        rect(x - 67, 199, 134, 1, '#82a6a7')
        framed(x - 63, 209, 126, 25, '#f9e4b4', '#fff0bf', '#b17c4b')
        for (const dx of [-54, 53]) bolt(x + dx, 221)
      }
      for (const x of [3, 163, 341]) {
        framed(x, 207, 16, 29)
        bolt(x + 8, 216)
        bolt(x + 8, 228)
      }
      framed(182, 207, 16, 29)
      bolt(190, 216)
      bolt(190, 228)
    }
    const background = layer(() => {
      harbour()
      cabin()
    })

    // Low-power signalling module. The dial is qualitative; this isn't a
    // measurement of the cell voltage or a lamp directly across a single cell.
    function moduleBox(live) {
      framed(121, 5, 118, 77, '#3e5865', '#8aabb1', deep)
      framed(124, 8, 112, 70, '#427276', '#93bea7', '#275360')
      for (const x of [130, 229]) for (const y of [14, 71]) bolt(x, y)
      for (const x of [140, 215]) {
        for (let i = 0; i < 4; i++) rect(x, 15 + i * 4, 6, 2, '#254858')
      }
      framed(153, 27, 54, 36, '#bf7b41', '#ffd888', brown)
      stepped(157, 30, 46, 28, '#302d3c')
      stepped(158, 31, 44, 25, '#fbd9a3')
      stepped(159, 33, 42, 23, '#fff1cb', 1)
      for (let i = -5; i <= 5; i++) {
        const a = i * 0.218
        const v = i % 5 ? 16 : 14
        line(
          180 + 18 * sin(a),
          53 - 18 * cos(a),
          180 + v * sin(a),
          53 - v * cos(a),
          i === 5 ? '#b6462b' : navy
        )
      }
      const a = live ? 0.67 : -1.08
      line(180, 53, 180 + 16 * sin(a), 53 - 16 * cos(a), '#ba4231', 2)
      oval(180, 53, 3, 3, deep)
      rect(179, 51, 2, 2, '#69838a')
      rect(160, 65, 40, 7, deep)
      for (const x of [139, 221]) {
        const red = x > 180
        oval(x, 49, 12, 12, deep)
        oval(x, 48, 11, 11, '#794d3d')
        oval(x, 47, 11, 11, '#e6a353')
        oval(x, 47, 9, 9, red ? '#912e2c' : black)
        oval(x, 47, 8, 8, red ? '#c83f2b' : navy)
        rect(x - 4, 40, 7, 1, red ? '#ff9871' : '#668d91')
      }
      // A small caged amber lamp; the cap stays visible when charged.
      framed(162, 20, 36, 7, '#82543e', '#ffc45a', brown)
      stepped(168, 1, 24, 21, deep, 4)
      stepped(170, 2, 20, 18, '#915243', 4)
      stepped(171, 3, 18, 15, '#b06444', 4)
      rect(173, 7, 3, 8, '#e59055')
      rect(175, 5, 5, 2, '#efbd79')
      rect(169, 13, 22, 1, deep)
      rect(179, 2, 2, 18, '#594147')
      rect(167, 18, 26, 3, black)
      rect(169, 18, 22, 1, '#ffe6ad')
    }
    function indicator(on, f) {
      const size = on ? (f === null ? 5 : Math.floor((f % 38) / 6)) : 0
      for (let i = 0; i < 5; i++) rect(162 + 7 * i, 66, 6, 4, i < size ? '#95ffd0' : '#345460')
      if (!on) return
      const glow = f === null ? 1 : max(0, 1 - abs((f % 38) - 32) / 5)
      if (glow <= 0) return
      c.globalAlpha = glow
      halo(180, 12, 49, '#ffd06fdd')
      stepped(170, 3, 20, 15, amber, 3)
      stepped(172, 4, 16, 13, '#fff992', 2)
      stepped(175, 6, 10, 10, '#fffdec')
      rect(170, 13, 20, 1, '#cd8439')
      rect(179, 3, 2, 15, '#e4a447')
      rect(168, 18, 24, 1, '#ffe272')
      for (const x of [-1, 1]) {
        line(180 + 16 * x, 8, 180 + 28 * x, 6, '#ffe7ae')
        line(180 + 16 * x, 13, 180 + 23 * x, 14, ivory)
      }
      c.globalAlpha = 1
    }

    function cable(positive, side) {
      const points = wireTo(positive, side)
      path(points, black, 7)
      path(points, positive ? '#963a37' : '#315267', 5)
      path(
        points.map(([x, y]) => [x, y - 1]),
        positive ? '#ff8654' : '#84b2b4',
        2
      )
      const x = positive ? 221 : 139
      oval(x, 48, 9, 9, positive ? '#861f20' : black)
      oval(x, 47, 8, 8, positive ? '#c44131' : '#1a3646')
      rect(x - 4, 40, 8, 1, positive ? '#fb9467' : '#7ebaba')
    }
    function clip(x, positive) {
      const main = positive ? '#d95335' : '#345968'
      const light = positive ? '#ffad66' : '#87b8b7'
      framed(x - 5, 70, 10, 21, '#a88960', ivory, brown)
      framed(x - 10, 68, 21, 15, main, light, positive ? '#812f34' : black)
      rect(x - 6, 71, 1, 9, light)
      rect(x - 4, 71, 1, 9, light)
      bolt(x + 4, 75)
      rect(x - 2, 84, 3, 4, ivory)
    }

    // A neutral backing makes the zinc sulfate visibly colourless. Only the
    // copper side fades. Surface sheen and glass refraction sit above the solids.
    function jar(x, blue, amount) {
      const azure = `rgb(${81 + amount * 15},${172 + amount * 6},${226 + amount * 2})`
      const liquid = blue ? azure : '#f1f5f2'
      const mid = blue ? '#4478ac' : '#9bbabb'
      const rim = blue ? '#58aee2' : '#c9dddc'
      oval(x, 190, 66, 9, deep)
      oval(x, 189, 64, 8, '#84a8b2')
      oval(x, 187, 62, 8, mid)
      rect(x - 66, 111, 133, 79, deep)
      rect(x - 64, 111, 129, 79, '#8bafba')
      rect(x - 62, 111, 125, 79, '#445d70')
      rect(x - 58, 111, 117, 78, '#396071')
      rect(x - 52, 111, 105, 78, '#39556a')
      oval(x, 111, 67, 8, '#b6dae0')
      oval(x, 112, 65, 7, '#537989')
      oval(x, 112, 61, 6, '#223e51')
      rect(x - 22, 103, 48, 1, '#d4f9ff')
      rect(x - 34, 103, 9, 1, ivory)
      rect(x - 62, 128, 125, 60, mid)
      oval(x, 186, 61, 7, liquid)
      rect(x - 61, 128, 123, 58, liquid)
      rect(x - 60, 130, 6, 57, '#1e537217')
      rect(x + 50, 130, 10, 57, '#1e53721a')
      rect(x + 55, 127, 4, 57, '#1e53722b')
      oval(x, 128, 61, 7, rim)
      oval(x, 128, 59, 6, liquid)
      rect(x - 21, 122, 44, 1, '#efffff85')
      rect(x + 31, 124, 15, 1, ivory)
      rect(x - 57, 126, 9, 1, ivory)
      rect(x - 35, 193, 66, 1, '#ffffff7c')
      rect(x - 31, 194, 27, 1, '#adf4ff93')
    }

    function plateMetal(x, isCu, amount, direct) {
      const [ink, side, body, face, light, glint] = isCu ? copper : zinc
      const top = 79
      stepped(x - 16, top, 33, 104, ink, 2)
      rect(x - 15, top + 1, 30, 101, side)
      rect(x - 15, top + 1, 28, 99, body)
      rect(x - 14, top + 1, 25, 98, face)
      rect(x - 14, top + 2, 3, 97, light)
      rect(x - 14, top + 1, 25, 1, glint)
      rect(x - 10, top + 2, 1, 95, glint)
      rect(x + 8, top + 1, 3, 97, body)
      rect(x + 4, top + 1, 1, 97, light)
      for (let j = 0; j < 5; j++) {
        rect(x - 8, 114 + j * 2, 5 + j * 2, 2, light)
      }
      if (!isCu && amount) {
        // Slightly irregular recession of the *immersed* part of the zinc.
        for (let j = 0; j < 18; j++) {
          const d = round(amount * 0.42) + (j % 3)
          rect(x - 16, 129 + j * 3, d, 3, '#f1f5f2')
          rect(x - 16 + d, 129 + j * 3, 1, 3, side)
          rect(x + 17 - d, 129 + j * 3, d, 3, '#f1f5f2')
          rect(x + 17 - d, 129 + j * 3, 1, 3, side)
        }
      }
      if (direct || (isCu && amount)) {
        const depth = direct ? 4 : amount
        for (let j = 0; j < 18; j++) {
          const w = round(depth * 0.45) + ((j * 5) % 3)
          const y = 130 + j * 3
          rect(x - 15 - w, y, 30 + 2 * w, 3, copper[1])
          rect(x - 13 - w, y, 27 + 2 * w, 3, copper[2])
          for (let k = 0; k < 6; k++)
            rect(
              x - 14 - w + ((3 * j + 7 * k) % 28),
              y + (k % 2),
              2 + ((j + k) % 4),
              2,
              copper[2 + (((j * 5 + k * 3) % 7) % 3)]
            )
        }
        rect(x - 13, 183, 29, 2, copper[1])
        rect(x - 9, 184, 19, 1, copper[3])
      }
      rect(x - 10, 130, 20, 50, isCu || direct ? '#3275ab33' : '#c9eef330')
    }

    function front(x) {
      // The meniscus runs behind the metal at the back and across it at the front.
      for (let i = -64; i <= 64; i++) {
        const arc = sqrt(1 - (i / 64) ** 2)
        const y = 111 + round(8 * arc)
        rect(x + i, y - 1, 1, 3, '#4e748997')
        rect(x + i, y - 1, 1, 1, '#daf9ffc0')
        if (abs(i) < 61) rect(x + i, 128 + 7 * arc, 1, 1, '#dcfdff94')
      }
      rect(x - 64, 112, 1, 75, '#f4fffb')
      rect(x - 61, 116, 2, 67, '#adf3faca')
      rect(x - 57, 120, 4, 36, '#f8ffffa8')
      rect(x - 57, 161, 3, 18, '#f8ffff9c')
      rect(x + 60, 117, 3, 58, '#d3fcff88')
      rect(x + 64, 114, 1, 74, '#bdd9dd')
      rect(x + 57, 120, 1, 11, '#e2fcffb8')
      rect(x + 60, 180, 2, 7, ivory)
      rect(x - 49, 193, 9, 1, '#d8fcff')
      rect(x - 58, 190, 8, 1, '#d8fcff')
      rect(x - 56, 115, 12, 1, ivory)
      rect(x - 31, 117, 7, 1, '#c8eced')
      rect(x + 25, 117, 16, 1, ivory)
      // Spouts face away from the central bridge.
      const sign = x < 180 ? -1 : 1
      for (let i = 0; i < 6; i++) {
        const pos = x + sign * (65 + i)
        rect(pos, 109 - i / 2, 2, 4, '#79a6b2')
        rect(pos, 109 - i / 2, 2, 1, ivory)
      }
      for (let j = 0; j < 7; j++) {
        const w = j % 2 ? 5 : 10
        const pos = x + sign * 52 - (sign > 0 ? w : 0)
        rect(pos, 138 + j * 7, w, 1, '#31536cbe')
        rect(pos, 139 + j * 7, w, 1, '#ffffff90')
      }
    }
    const arch = [
      [119, 159],
      [119, 102],
      [121, 99],
      [126, 95],
      [234, 95],
      [239, 99],
      [241, 102],
      [241, 159],
    ]
    function bridge(filled) {
      const size = filled ? 15 : 9
      path(arch, deep, size + 4)
      path(arch, '#73a0af', size + 1)
      path(arch, filled ? '#e3faf0' : '#82b0bf', size - 3)
      path(
        arch.map(([x, y]) => [x - 1, y - 1]),
        filled ? '#a0dece' : '#9dc8dc',
        size - 6
      )
      path(
        arch.map(([x, y]) => [x - 3, y - 3]),
        '#f3ffff',
        2
      )
      if (!filled) return
      for (const x of [119, 241]) {
        rect(x - 7, 151, 15, 16, '#806349')
        rect(x - 6, 151, 13, 14, '#ead6a6')
        rect(x - 6, 151, 12, 2, ivory)
        rect(x - 3, 153, 1, 2, '#976342')
        rect(x + 3, 155, 2, 2, '#976342')
        rect(x - 4, 159, 3, 2, '#c69571')
        rect(x + 2, 160, 2, 2, '#c69571')
        rect(x - 5, 162, 10, 2, '#be9768')
      }
    }

    const sparks = Array.from({ length: 24 }, () => [245 + roll(100), 68 + roll(15), 1 + roll(6), roll(30)])
    let assembly, state
    function prepare(s) {
      state = s
      assembly = layer(() => {
        moduleBox(s.live)
        for (const side of [1, 2]) {
          const x = side === 1 ? 87 : 273
          const direct = side === 2 && s.z === 2
          jar(x, side === 2, direct ? 5 : s.extent)
          if (s.z === side || s.c === side) plateMetal(X[side], s.c === side, direct ? 0 : s.extent, direct)
        }
        if (s.b) bridge(s.b === 2)
        front(87)
        front(273)
        if (s.m) {
          cable(false, s.m)
          clip(X[s.m], false)
        }
        if (s.p) {
          cable(true, s.p)
          clip(X[s.p], true)
        }
      })
    }

    // Symbols encode direction, not flux or a literal transit through the device.
    function stream(points, t, col, interval = 23, radius = 2) {
      let d = t % interval
      for (let i = 1; i < points.length; i++) {
        const [x, y] = points[i - 1],
          [u, v] = points[i]
        const a = Math.hypot(u - x, v - y)
        while (d < a) {
          const px = x + ((u - x) * d) / a,
            py = y + ((v - y) * d) / a
          oval(px, py, radius + 1, radius + 1, black)
          oval(px, py, radius, radius, col)
          rect(px - 1, py - 1, 2, 1, ivory)
          d += interval
        }
        d -= a
      }
    }
    function draw(frame) {
      const f = frame ?? 17
      view.drawImage(background, 0, 0)
      for (const [x, y, w, phase] of sparks) {
        if ((phase + f) % 30 < 10) rect(x, y, w, 1, ivory)
      }
      boat(318 + round(5 * sin(f / 70)), 74 + round(0.6 * cos(f / 8)), state.live)
      view.drawImage(assembly, 0, 0)
      indicator(state.live, frame)
      if (state.live && state.trace === 1) {
        stream([[62, 65], ...leadRoute.slice(1, -1)], f * 2, '#ffe565')
        stream([...wireTo(true, 2).slice(1, -1), [298, 65]], f * 2, '#ffe565')
        stream(
          [
            [170, 95],
            [126, 95],
            [119, 102],
            [119, 150],
          ],
          f,
          '#54e3c4',
          39,
          3
        )
        stream(
          [
            [190, 95],
            [234, 95],
            [241, 102],
            [241, 150],
          ],
          f,
          '#ff914c',
          43,
          3
        )
        stream(
          [
            [77 - state.extent / 3, 149],
            [106, 149],
          ],
          f,
          '#a8bfd2',
          36,
          3
        )
        stream(
          [
            [253, 149],
            [282 - state.extent / 3, 149],
          ],
          f,
          '#92f0ff',
          36,
          3
        )
      }
    }
    return { prepare, draw }
  }

  function benchLabels(s) {
    const { t, label, chip, arrow } = islandInk
    const ivory = '#fff8d9',
      ink2 = '#1f3245',
      red = '#a73822',
      green = '#0a655d'
    const flow = s.live && s.trace
    const particles = flow === 1
    const current = flow === 2
    let alt = '左杯为无色硫酸锌溶液，右杯为蓝色硫酸铜溶液。'
    let body =
      t(87, 227, 'ZnSO₄ 溶液', ink2, 15, 'middle', 700) +
      t(273, 227, 'CuSO₄ 溶液', ink2, 15, 'middle', 700) +
      t(180, 49, 'A', ink2, 10, 'middle', 600) +
      t(139, 53, '−', ivory, 18, 'middle', 700) +
      t(221, 53, '+', ivory, 18, 'middle', 700)
    for (const side of [1, 2]) {
      const material = s.z === side ? 'Zn' : s.c === side ? 'Cu' : ''
      const pole = s.m === side ? '负端' : s.p === side ? '正端' : ''
      alt +=
        (side === 1 ? '左' : '右') +
        '杯' +
        (material ? (material === 'Zn' ? '装了锌片' : '装了铜片') : '没有电极') +
        (pole ? '，接信号器' + pole : '') +
        '。'
      if (material) body += t(X[side], 106, material, ink2, 15, 'middle', 700)
    }
    alt += ['两杯未跨接。', '搭了玻璃棒。', '硝酸钾盐桥浸入两杯。'][s.b]
    if (s.z === 2) alt += '锌片表面附着红色的铜，蓝色变浅。'
    if (s.live) alt += '电流表持续偏转，信号灯闪烁。'
    else alt += '没有持续电流，信号灯不亮。'
    if (s.extent) alt += '锌片变薄，铜片上析出铜，右杯蓝色变浅。'
    if (s.b && !particles) body += t(180, 147, s.b === 2 ? 'KNO₃' : '玻璃棒', '#ddfffc', 15, 'middle', 650)
    if (flow) {
      const sign = particles ? 'e⁻' : 'I'
      for (const x of [94, 266]) {
        const dx = particles ? 11 : -11
        body +=
          chip(x - 26, 17, 52, 20, ink2, 2) +
          t(x - 13, 32, sign, ivory, 16, 'middle', 700) +
          arrow(x + 10 - dx, 27, x + 10 + dx, 27, '#ffe066', 2.5, 8)
      }
      if (particles) {
        body +=
          chip(128, 106, 46, 31, ivory) +
          chip(186, 106, 46, 31, ivory) +
          arrow(167, 113, 134, 113, green, 2.5, 8) +
          arrow(193, 113, 226, 113, red, 2.5, 8) +
          t(151, 133, 'NO₃⁻', green, 15, 'middle', 650) +
          t(209, 133, 'K⁺', red, 15, 'middle', 650) +
          arrow(79, 158, 107, 158, ink2, 2.5) +
          arrow(253, 158, 278 - s.extent / 2, 158, ink2, 2.5) +
          label(99, 181, 'Zn²⁺', ink2, 15) +
          label(260, 181, 'Cu²⁺', ink2, 15)
        alt +=
          '电子经外电路从锌极移向铜极。锌生成锌离子，铜离子在铜片上还原。盐桥中硝酸根离子向左，钾离子向右。'
      }
      if (current) {
        body += arrow(146, 95, 214, 95, green, 3, 11) + t(180, 123, 'I', ivory, 16, 'middle', 700)
        alt += '外电路电流从铜极流向锌极，盐桥中的电流从锌极一侧流向铜极一侧。'
      }
    }
    return `<svg class="q-cell-labels" data-ink="scene" data-pxf="1" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(alt)}"><title>${esc(alt)}</title>${body}</svg>`
  }

  const tools = {
    z: '锌片',
    c: '铜片',
    m: '负端夹',
    p: '正端夹',
    d: '玻璃棒',
    b: '硝酸钾盐桥',
  }
  const plateKey = (k) => k === 'z' || k === 'c'
  const leadKey = (k) => k === 'm' || k === 'p'
  const partInstalled = (s, k) => (k === 'd' ? s.b === 1 : k === 'b' ? s.b === 2 : !!s[k])
  function toolIcon(k) {
    const { ink, t, p, panel, g } = islandInk
    let img
    if (plateKey(k))
      img =
        metal(16, 2, 25, 29, k === 'c' ? copper : zinc) +
        t(16, 22, k === 'c' ? 'Cu' : 'Zn', ink, 14, 'middle', 700)
    else if (leadKey(k)) {
      const pos = k === 'p'
      img =
        p('M9 1H13L16 4V9', ink, 4) +
        panel(11, 17, 10, 14, 'ochre') +
        panel(4, 6, 24, 18, pos ? 'clay' : 'slate') +
        t(16, 20, pos ? '+' : '−', ink, 16, 'middle', 700)
    } else
      img =
        k === 'b'
          ? g(1, 3, inkLab.salt(9, 34, 34, 28), 0, 0.72)
          : p('M5 27V10L9 6H23L27 10V27', ink, 8) + p('M5 27V10L9 6H23L27 10V27', '#b6cfd6', 5)
    return `<svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" data-pxf="1">${img}</svg>`
  }
  function rack() {
    return [
      ['电极', 'z', 'c'],
      ['导线', 'm', 'p'],
      ['跨接', 'd', 'b'],
    ]
      .map(
        ([name, ...keys]) =>
          `<div class="q-cell-row" role="group" aria-label="${name}"><b>${name}</b>${keys
            .map(
              (k) =>
                `<button type="button" data-part="${k}"><span class="q-cell-sprite">${toolIcon(k)}</span><span>${tools[k]}</span></button>`
            )
            .join('')}</div>`
      )
      .join('')
  }
  function stage() {
    return String.raw`<div class="q-cell">
      <div class="q-cell-space">
        <div class="q-cell-room" role="group" aria-label="信号灯电源装配台">
          <canvas aria-hidden="true"></canvas><div class="q-cell-overlay"></div>
          <button type="button" data-cup="1"></button>
          <button type="button" data-cup="2"></button>
        </div>
        <div class="q-cell-bar">
          <button type="button" data-motion></button>
          <button type="button" data-reset>${icon('repeat', 16)}重新组装</button>
        </div>
      </div>
      <section class="q-cell-panel" aria-label="电源室操作">
        <div class="q-cell-report" role="status" aria-live="polite" aria-atomic="true">
          <h3 tabindex="-1"></h3><p></p>
        </div>
        <div class="q-cell-assembly">
          ${rack()}
          <div class="q-cell-tutor">
            <button type="button" data-tip></button><p role="status" hidden></p>
          </div>
        </div>
        <div class="q-cell-test" hidden>
          <div class="q-cell-trace" role="group" aria-label="观察角度">
            <button type="button" data-trace="0">看实物</button>
            <button type="button" data-trace="1">跟踪粒子</button>
            <button type="button" data-trace="2">标电流</button>
          </div>
          <p class="q-cell-key"></p>
          <div class="q-cell-cuts">
            <button type="button" data-cut="b"></button>
            <button type="button" data-cut="m"></button>
          </div>
          <div class="q-cell-account">
            <div class="q-cell-time">
              <strong>累计转移电子 <output data-total></output></strong>
              <button type="button" data-film></button>
            </div>
            <input type="range" min="0" max="16" step="2" value="0" aria-label="累计转移电子的物质的量">
            <div class="q-cell-masses">
              <span>锌片 <output data-loss></output></span>
              <span>铜片 <output data-gain></output></span>
            </div>
          </div>
        </div>
      </section>
      <details class="q-cell-notes">
        <summary>装置说明与实验条件</summary>
        <p>信号器内有低压升压电路和储能电容，间歇点亮一盏小灯。在 $25\ ^\circ\mathrm{C}$ 时，锌铜原电池的标准电动势约为 $1.10\ \mathrm V$。实际带负载时端电压会降低。表针只表示有无持续电流，电源接反时保护电路断开。</p>
        <p>两杯溶液各 $20\ \mathrm{mL}$，初始浓度均为 $0.50\ \mathrm{mol/L}$。盐桥里装有硝酸钾凝胶。两电极材料和盐桥内的电解质充足，忽略副反应、体积变化和溶液互混。取 $M(\ce{Zn})=65\ \mathrm{g/mol}$，$M(\ce{Cu})=64\ \mathrm{g/mol}$。</p>
        <p>放电演示压缩了时间，$1\ \mathrm{mmol}=10^{-3}\ \mathrm{mol}$。粒子动画表示定向移动的方向，数量和速度不按比例。金属厚度变化经过放大。真实实验须由教师指导，含铜、锌的废液应分类回收。</p>
      </details>
      <div class="q-cell-ghost" aria-hidden="true" hidden></div>
    </div>`
  }

  function restore(raw, done) {
    const blank = { z: 0, c: 0, m: 0, p: 0, b: 0, extent: 0, trace: 1, level: 0, hinted: false, test: false }
    if (!raw || typeof raw !== 'object' || Array.isArray(raw) || raw.v !== 1)
      return done ? { ...blank, z: 1, c: 2, m: 1, p: 2, b: 2, test: true } : blank
    const s = { ...blank }
    for (const k of ['z', 'c', 'm', 'p', 'b', 'extent', 'trace', 'level']) {
      const max = k === 'extent' ? 8 : k === 'level' ? 3 : 2
      if (!Number.isInteger(raw[k]) || raw[k] < 0 || raw[k] > max) return blank
      s[k] = raw[k]
    }
    s.hinted = raw.hinted === true || s.level > 0
    const { pair, live } = circuit(s)
    if ((s.z && s.z === s.c) || (s.m && s.m === s.p) || (!pair && (s.m || s.p))) return blank
    s.test = !!done && (live || (raw.test === true && pair && s.p === 2 && s.m !== 2 && s.b !== 1))
    if (!s.test) s.extent = 0
    if (live && !done) s.b = 0
    return s
  }

  function nextTool(s) {
    if (s.test) return ''
    if (s.z === 2) return 'z'
    if (s.c === 1) return 'c'
    if (!s.z) return 'z'
    if (!s.c) return 'c'
    if (!s.m) return 'm'
    if (!s.p) return 'p'
    return s.m === 2 ? 'm' : ''
  }

  function report(s, selected) {
    const { pair, reverse, live } = circuit(s)
    if (s.test) {
      if (live) return ['信号灯已恢复供电', '小艇亮灯回应了。试着断开一条通路，比较指针稳定后的情况。', 'ok']
      if (!s.b && !s.m) return ['两条通路都断了', '把盐桥插回去，只保留外电路断开。再看电流表的指针。']
      if (!s.b) return ['移走了盐桥', '导线仍接着，但两杯之间的离子通路已断。电流很快趋近于零。']
      return ['松开了负端夹', '盐桥仍在，但电子不能沿导线到达铜片。电流也无法维持。']
    }
    if (s.z === 2)
      return [
        '锌片表面析出了铜',
        '锌直接把电子交给了铜离子。试着把锌片放到另一杯，模拟器会自动换用新的锌片和溶液。',
        'warn',
      ]
    if (s.c === 1)
      return ['这杯里没有铜离子', '铜不能从硫酸锌溶液里置换出锌。试着把铜片移到含铜离子的那一杯。', 'warn']
    if (plateKey(selected)) {
      const title = !s.z && !s.c ? '把两种金属放入合适的溶液' : pair ? '调整金属片' : '接着放入另一块金属片'
      return [title, `已选${tools[selected]}。点杯中的标记放入，或把金属片拖到烧杯上。`]
    }
    if (reverse)
      return [
        '两个线夹接反了',
        '信号器有防反接保护。选中一个线夹，移到另一块金属片，再接回剩下的线夹。',
        'warn',
      ]
    if (leadKey(selected))
      return ['给信号器接线', `已选${tools[selected]}。点电极接上，或把线夹拖到金属片上。`]
    if (s.b === 1)
      return ['玻璃棒架好了，灯却不亮', '玻璃棒不能传导电流。换一种器件，把两杯溶液也连通。', 'warn']
    return ['外电路接好了，灯还没亮', '两杯溶液彼此分离。选一种器件，跨接两杯溶液。']
  }

  // A new task starts without an open hint. A prior request for help still
  // belongs to this attempt even when the learner closes the hint.
  function checkpoint(s) {
    if (!circuit(s).pair) return 0
    return s.m === 1 && s.p === 2 ? 2 : 1
  }
  const clues = [
    [
      '找出含铜离子的那杯溶液。还记得锌片浸进去会怎样吗？',
      '把锌和铜离子分开，避免电子在锌片表面直接转移。',
      '左杯是硫酸锌溶液，插入锌片。右杯含有铜离子，放入铜片。',
    ],
    [
      '先找出哪种金属失去电子，再定正、负极。',
      '锌原子生成锌离子时失去电子。放电时，向外电路提供电子的是负极。',
      '把负端夹接到锌片，把正端夹接到铜片。',
    ],
    [
      '导线连接了两片金属。再看两杯溶液之间能否传递电荷。',
      '电解质靠离子定向移动导电。比较两个跨接件，哪一个含有能移动的离子？',
      '在两杯之间装上硝酸钾盐桥，让凝胶中的离子能够迁移。',
    ],
  ]

  function mount(root, ctx) {
    root.innerHTML = stage()
    const box = root.querySelector('.q-cell')
    const one = (sel) => box.querySelector(sel)
    const all = (sel) => Array.from(box.querySelectorAll(sel))
    const scene = one('.q-cell-room')
    const room = paintRoom(one('canvas'))
    const gauge = one('input[type=range]')
    const ghost = one('.q-cell-ghost')
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    let s = restore(ctx.saved, ctx.done),
      selected = nextTool(s)
    let disposed = false,
      visible = true,
      paused = ctx.reduced,
      cursor = 0,
      frame = 0,
      request = 0,
      last = 0
    let running = false,
      askedHere = false,
      dragging = null,
      swallow = false
    const active = () => !disposed && ctx.active() && box.isConnected
    const saveInput = () => ctx.save({ v: 1, ...s })

    function totals() {
      gauge.value = String(2 * s.extent)
      const total = `${2 * s.extent} mmol`
      gauge.setAttribute('aria-valuetext', total)
      one('[data-total]').textContent = total
      one('[data-loss]').textContent = `${s.extent ? '减 ' : ''}${((65 * s.extent) / 1000).toFixed(3)} g`
      one('[data-gain]').textContent = `${s.extent ? '增 ' : ''}${((64 * s.extent) / 1000).toFixed(3)} g`
    }

    function targets() {
      const valid = !!selected && !s.test
      scene.dataset.action = plateKey(selected) ? 'plate' : leadKey(selected) ? 'lead' : ''
      for (const button of all('[data-cup]')) {
        button.hidden = !valid
        if (!valid) continue
        const side = +button.dataset.cup,
          left = side === 1
        const dest = left ? '左杯硫酸锌溶液' : '右杯硫酸铜溶液'
        const same = s[selected] === side
        const action = plateKey(selected) ? (same ? '取下' : '放入') : same ? '取下' : '接上'
        const label = action + tools[selected]
        button.innerHTML = `<span>${plateKey(selected) ? label : (same ? '取下' : '接') + (selected === 'm' ? '负端夹' : '正端夹')}</span>`
        button.setAttribute(
          'aria-label',
          dest + (plateKey(selected) ? '' : left ? '的锌片' : '的铜片') + '，' + label
        )
      }
    }
    function controls() {
      one('[data-motion]').innerHTML = paused ? icon('play', 16) + '播放动画' : icon('pause', 16) + '暂停动画'
      one('[data-film]').innerHTML = running
        ? icon('arrow', 16) + '跳到最后'
        : paused
          ? icon('eye', 16) + (s.extent === 8 ? '看放电前' : '看放电后')
          : icon('play', 16) + (s.extent ? '重播放电' : '演示放电')
    }

    function draw() {
      const data = { ...s, ...circuit(s) }
      room.prepare(data)
      room.draw(paused ? null : frame)
      one('.q-cell-overlay').innerHTML = benchLabels(data)
    }

    function update() {
      const { pair, live } = circuit(s)
      const [title, text, mode = ''] = report(s, selected)
      one('.q-cell-report').dataset.tone = mode
      one('.q-cell-report h3').innerHTML =
        icon(mode === 'warn' ? 'undo' : mode === 'ok' ? 'bolt' : 'hand', 19) + title
      one('.q-cell-report p').textContent = text
      one('.q-cell-test').hidden = !s.test
      one('.q-cell-assembly').hidden = s.test
      for (const b of all('[data-part]')) {
        const k = b.dataset.part
        const placed = partInstalled(s, k)
        const name = tools[k]
        b.disabled = leadKey(k) && !pair
        b.dataset.fit = placed ? 'yes' : 'no'
        b.setAttribute('aria-pressed', String(selected === k))
        b.setAttribute(
          'aria-label',
          placed
            ? name + (k === 'b' || k === 'd' ? '，点击取下' : s[k] === 1 ? '，已装在左杯' : '，已装在右杯')
            : name
        )
      }
      targets()
      const tip = one('.q-cell-tutor p')
      tip.hidden = !s.level
      tip.textContent = clues[checkpoint(s)][s.level - 1] || ''
      one('[data-tip]').innerHTML = icon('bulb', 16) + (s.level === 3 ? '收起提示' : `提示 ${s.level} / 3`)
      for (const b of all('[data-trace]'))
        b.setAttribute('aria-pressed', String(s.trace === +b.dataset.trace))
      one('.q-cell-key').textContent = live
        ? [
            '拖动下方滑块，比较两极质量和溶液颜色。',
            '电子沿外电路从锌极移向铜极。盐桥中两种离子的迁移方向相反。',
            '箭头表示电流方向。外电路中，电流方向与电子定向移动的方向相反。',
          ][s.trace]
        : '当前没有持续电流，两极的质量不再变化。'
      one('[data-cut=b]').textContent = s.b ? '拔出盐桥' : '插回盐桥'
      one('[data-cut=m]').textContent = s.m ? '断开导线' : '接回导线'
      one('[data-film]').disabled = gauge.disabled = !live
      box.dataset.power = live ? 'on' : 'off'
      controls()
      totals()
      draw()
    }

    function startTest() {
      s.test = true
      selected = ''
      frame = 31
      update()
      saveInput()
      ctx.complete('锌片接负端，铜片接正端，硝酸钾盐桥连通两杯溶液。岸边的信号灯恢复供电。', s.hinted)
      ctx.sound('finish')
      const bounds = scene.getBoundingClientRect()
      if (bounds.top < -40 && bounds.height < innerHeight - 120) scene.scrollIntoView({ block: 'start' })
    }

    function place(k, side, keyboard) {
      if (!active() || s.test) return
      const prior = checkpoint(s)
      if (plateKey(k) || leadKey(k)) {
        if (leadKey(k) && !circuit(s).pair) return
        if (plateKey(k)) s.m = s.p = 0
        const other = { z: 'c', c: 'z', m: 'p', p: 'm' }[k]
        if (s[other] === side) s[other] = 0
        s[k] = s[k] === side ? 0 : side
      } else {
        const bridge = k === 'b' ? 2 : 1
        s.b = s.b === bridge ? 0 : bridge
      }
      if (checkpoint(s) !== prior) s.level = 0
      if (circuit(s).live) {
        startTest()
        if (keyboard && active()) one('.q-cell-report h3').focus({ preventScroll: true })
        return
      }
      selected = nextTool(s)
      update()
      saveInput()
      const warning = one('.q-cell-report').dataset.tone === 'warn'
      ctx.sound(warning ? 'bad' : plateKey(k) && partInstalled(s, k) ? 'good' : 'tap')
      if (keyboard && !selected) one('[data-part=d]').focus({ preventScroll: true })
    }

    function motion() {
      const canRun = active() && visible && !document.hidden && !paused
      if (canRun && !request) request = requestAnimationFrame(tick)
      if (!canRun && request) {
        cancelAnimationFrame(request)
        request = 0
      }
    }
    function tick(time) {
      request = 0
      if (!active()) return
      if (time - last >= 80) {
        last = time
        frame++
        if (running && frame - cursor >= 10) {
          cursor = frame
          s.extent++
          if (s.extent === 8) {
            running = false
            controls()
            saveInput()
          }
          totals()
          draw()
        } else room.draw(frame)
      }
      motion()
    }
    function pause(value) {
      paused = value
      controls()
      motion()
    }
    function reduced(event) {
      if (event.matches) pause(true)
    }
    function slide() {
      if (!active() || !circuit(s).live) return
      running = false
      s.extent = Number(gauge.value) / 2
      controls()
      totals()
      draw()
    }
    function use(event) {
      const button = event.target.closest('button')
      if (!active() || !button || button.disabled) return
      if (swallow && event.detail) return
      const keyboard = event.detail === 0
      const d = button.dataset
      if (d.part) {
        if (d.part === 'b' || d.part === 'd') {
          place(d.part, 0, keyboard)
          return
        }
        selected = d.part
        if (keyboard) {
          targets()
          one('[data-cup="1"]').focus()
        }
      } else if (d.cup && selected) {
        place(selected, +d.cup, keyboard)
        return
      } else if ('motion' in d) {
        pause(!paused)
        ctx.sound('tap')
        return
      } else if ('reset' in d) {
        running = false
        const { level, hinted } = s
        s = restore(null, false)
        if (!ctx.done || askedHere) {
          s.level = level
          s.hinted = hinted
        }
        selected = nextTool(s)
      } else if ('tip' in d) {
        s.level = (s.level + 1) % 4
        askedHere = s.hinted = true
      } else if (d.cut) {
        running = false
        const key = d.cut
        s[key] = s[key] ? 0 : key === 'b' ? 2 : 1
        if (circuit(s).live) frame = 31
      } else if ('trace' in d) {
        s.trace = +d.trace
      } else if ('film' in d && circuit(s).live) {
        if (running || paused) {
          s.extent = s.extent === 8 ? 0 : 8
          running = false
        } else {
          s.extent = 0
          cursor = frame
          running = true
        }
      } else return
      ctx.sound('tap')
      update()
      saveInput()
    }
    function dragStart(event) {
      swallow = false
      if (event.button !== 0 || !event.isPrimary || !active()) return
      const b = event.target.closest('[data-part]')
      if (!b || b.disabled || s.test) return
      if (event.pointerType === 'touch' && !event.target.closest('.q-cell-sprite')) return
      dragging = { id: event.pointerId, k: b.dataset.part, x: event.clientX, y: event.clientY }
      b.setPointerCapture(event.pointerId)
    }
    function hit(event) {
      const b = scene.getBoundingClientRect()
      const x = (event.clientX - b.left) / b.width,
        y = (event.clientY - b.top) / b.height
      if (x < 0 || x > 1 || y < 0 || y > 1) return 0
      if (dragging.k === 'd' || dragging.k === 'b') return 3
      return x < 0.5 ? 1 : 2
    }
    function dragMove(event) {
      if (!dragging || event.pointerId !== dragging.id) return
      const { k, x, y } = dragging
      if (!swallow && Math.hypot(event.clientX - x, event.clientY - y) < 7) return
      if (!swallow) {
        swallow = true
        ghost.hidden = false
        ghost.innerHTML = toolIcon(k)
      }
      ghost.style.transform = `translate(${event.clientX - 24}px,${event.clientY - 43}px)`
      scene.dataset.over = String(hit(event))
    }
    function dragEnd(event) {
      if (!dragging || event.pointerId !== dragging.id) return
      const k = dragging.k
      const where = hit(event)
      dragging = null
      ghost.hidden = true
      delete scene.dataset.over
      if (swallow && where && event.type === 'pointerup') place(k, where, false)
    }
    box.addEventListener('click', use)
    box.addEventListener('pointerdown', dragStart)
    box.addEventListener('pointermove', dragMove)
    box.addEventListener('pointerup', dragEnd)
    box.addEventListener('pointercancel', dragEnd)
    box.addEventListener('lostpointercapture', dragEnd)
    gauge.addEventListener('input', slide)
    gauge.addEventListener('change', saveInput)
    document.addEventListener('visibilitychange', motion)
    media.addEventListener?.('change', reduced)
    const observer =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver((entries) => {
            visible = entries[entries.length - 1].isIntersecting
            motion()
          })
    observer?.observe(scene)
    update()
    motion()
    return () => {
      disposed = true
      observer?.disconnect()
      document.removeEventListener('visibilitychange', motion)
      media.removeEventListener?.('change', reduced)
      motion()
      box.remove()
    }
  }
})()
;
// quest-equilibrium.js
'use strict'
// C10-2 · The light beam crosses the cylinder horizontally. Its path stays
// fixed when the piston moves. Every trace and swatch uses the same gas model.
;(() => {
  const reaction = String.raw`$\ce{2NO2(g) <=> N2O4(g)}$`
  const initial = 0.16,
    chamber = 4,
    K = 150
  const scale = 0.1 // Reverse rate coefficient per unit of model time.
  const endTime = 6
  const crossing = Math.log(4.5) / (7 * scale)

  // Let a = [NO₂], b = [N₂O₄], c = a + 2b. A single gas-phase reaction,
  // no side reactions or condensation. The rate laws are model assumptions.
  // a' = scale · (c − a − 2Ka²); the ratio of distances to its two roots
  // decays exponentially. Use the positive root directly for "充分久".
  function sample(volume, time, fromBalance = false) {
    const c = initial / volume
    const s = Math.sqrt(1 + 8 * K * c)
    const hi = (2 * c) / (1 + s),
      lo = -(1 + s) / (4 * K)
    const start = (fromBalance ? 0.04 : initial) / volume
    const f = ((start - hi) / (start - lo)) * Math.exp(-s * scale * time)
    const a = time === 0 ? start : hi + ((hi - lo) * f) / (1 - f)
    const b = (c - a) / 2
    return {
      volume,
      a,
      b,
      alpha: 100 * (1 - a / c),
      ratio: b / (K * a * a),
      // Both rates refer to N₂O₄, in mmol/(L · τ).
      forward: 1000 * scale * K * a * a,
      reverse: 1000 * scale * b,
    }
  }
  const balanced = sample(chamber, Infinity)
  const gas = (a) => {
    // Monotone illustrative tint, not a quantitative absorbance calibration.
    const opacity = 1 - Math.exp(-79 * a)
    return 'rgb(' + [255 - 136 * opacity, 245 - 219 * opacity, 211 - 204 * opacity].map(Math.round) + ')'
  }
  const figure = (label, body, height, width = 320) =>
    `<svg viewBox="0 0 ${width} ${height}" data-ink="scene" role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg"><title>${esc(label)}</title>${body}</svg>`

  // Original 320 × 156 observatory cutaway. Paint the site and metalwork
  // only once; the operating rig updates a handful of SVG attributes.
  let towerBackdrop
  function observatory() {
    if (towerBackdrop) return towerBackdrop
    const w = 320,
      h = 156
    const dots = Array.from({ length: h }, () => new Array(w))
    let seed = 791
    const rand = (n) => (seed = (seed * 16807) % 2147483647) % n
    const rect = (x, y, dx, dy, c) => {
      x = Math.round(x)
      y = Math.round(y)
      const u = Math.min(w, x + Math.round(dx))
      if (u < 1 || u <= x) return
      for (let i = Math.max(0, y); i < Math.min(h, y + Math.round(dy)); i++)
        dots[i].fill(c, Math.max(0, x), u)
    }
    const line = (x, y, u, v, c, size = 1) => {
      const n = Math.max(1, Math.ceil(Math.max(Math.abs(u - x), Math.abs(v - y))))
      for (let i = 0; i <= n; i++) rect(x + ((u - x) * i) / n, y + ((v - y) * i) / n, size, size, c)
    }
    const oval = (x, y, rx, ry, c) => {
      for (let i = -ry; i <= ry; i++) {
        const d = Math.round(rx * Math.sqrt(1 - (i * i) / (ry * ry)))
        rect(x - d, y + i, 2 * d + 1, 1, c)
      }
    }
    const rim = '#162d40',
      navy = '#254a59'
    const steel = [rim, '#365d68', '#638e93', '#95b7b3', '#d2dfc9', '#fff8d9']
    const enamel = [rim, '#0e5053', '#187275', '#279693', '#71c8ac', '#dbebb8']
    const brass = ['#502f2b', '#965238', '#bd7042', '#e49a50', '#ffc664', '#ffedaa']
    const ceramic = [rim, '#56777a', '#8b9d96', '#c5c6aa', '#f8e5b0', '#fff3cf']
    const cor = '#d55739',
      butter = '#ffe995',
      cream = '#fff2c9'
    const plate = (x, y, dx, dy, p = steel) => {
      rect(x + 2, y, dx - 4, dy, p[0])
      rect(x, y + 2, dx, dy - 4, p[0])
      rect(x + 1, y + 1, dx - 2, dy - 2, p[1])
      rect(x + 1, y + 1, dx - 3, dy - 3, p[2])
      rect(x + 2, y + 1, dx - 5, dy - 4, p[3])
      rect(x + 2, y + 1, dx - 4, 1, p[4])
      rect(x + 3, y + 1, Math.ceil(dx * 0.26), 1, p[5])
      rect(x + 1, y + 2, 1, dy - 5, p[4])
    }
    const column = (x, y, dx, dy, p = steel) => {
      rect(x, y, dx, dy, p[0])
      rect(x + 1, y, dx - 2, dy, p[1])
      rect(x + 1, y, dx - 3, dy, p[2])
      rect(x + 2, y, Math.round(dx * 0.45), dy, p[3])
      rect(x + 2, y, Math.max(1, Math.floor(dx * 0.2)), dy, p[4])
    }
    const pipe = (x, y, u, v, p = brass) => {
      column(x, y + 2, 6, v - y - 2, p)
      column(u, y + 2, 6, v - y - 2, p)
      rect(x + 2, y, u - x + 2, 6, p[0])
      rect(x + 1, y + 1, u - x + 4, 4, p[2])
      rect(x + 2, y + 1, u - x + 2, 1, p[4])
      rect(x + 5, y + 2, u - x - 3, 1, p[3])
      for (const left of [x, u]) plate(left - 1, y + 8, 8, 6, p)
    }
    const bolt = (x, y, c = steel) => {
      rect(x - 1, y - 1, 3, 3, c[0])
      rect(x - 1, y - 1, 2, 2, c[2])
      rect(x - 1, y - 1, 2, 1, c[5])
    }

    // Violet morning sky, sunlit cloud banks and the two headlands.
    ;[
      '#4c729c',
      '#59749e',
      '#6a88ac',
      '#76a0bb',
      '#88abc0',
      '#99abc1',
      '#adb8bd',
      '#c5c1bc',
      '#d6c3ae',
      '#e6c2ac',
      '#ffc6a5',
      '#ffca97',
      '#ffd694',
      '#ffdf9d',
      '#ffe6aa',
      '#ffe6aa',
      '#ffe6aa',
      '#ffe6aa',
    ].forEach((c, i) => rect(0, i * 4, w, 6, c))
    oval(79, 42, 22, 22, '#ffcb89')
    oval(79, 42, 17, 17, '#ffdf89')
    oval(79, 42, 14, 14, '#fff2b4')
    oval(79, 42, 12, 12, '#fff9d4')
    function cloud(x, y, len, shade, lit) {
      for (let i = 0; i < len; i += 2) {
        const k = i / len
        const depth =
          Math.round(
            Math.sin(Math.PI * k) * (len / 9) * (1 + 0.28 * Math.sin(29 * k) + 0.31 * Math.cos(13 * k))
          ) + rand(2)
        rect(x + i, y - depth, 2, depth + 1, lit)
        if (depth > 2) rect(x + i, y - Math.round(depth * 0.64), 2, Math.round(depth * 0.64) + 1, shade)
      }
      for (let i = 0; i < 7; i++) rect(x + rand(len + 10) - 8, y + rand(4), rand(20) + 4, 1, lit)
    }
    cloud(-8, 24, 74, '#c4cad0', '#ffd6ab')
    cloud(95, 17, 54, '#c4cad0', '#ffe1b4')
    cloud(223, 27, 70, '#d8c9bb', '#ffe2b1')
    cloud(281, 37, 64, '#ffd2ab', cream)
    cloud(14, 46, 58, '#ffd0a0', cream)
    cloud(88, 53, 75, '#fed39c', cream)
    for (const [x, y] of [
      [61, 31],
      [53, 34],
      [72, 21],
      [272, 39],
      [266, 36],
    ]) {
      line(x - 3, y - 1, x, y, navy)
      line(x, y, x + 2, y - 2, navy)
    }
    for (let k = 0; k < 2; k++)
      for (let x = 0; x < w; x += 2) {
        const bump = Math.max(0, 1 - Math.abs(x - 78) / 48)
        const y =
          Math.round(58 + k * 6 + 5 * Math.sin(x * 0.095 + k) + 3 * Math.cos(x * 0.26 + k) + bump * 7) +
          rand(2)
        rect(x, y, 2, 74 - y, k ? '#808e9a' : '#bd9993')
      }
    ;['#9cd4cd', '#7fc6c2', '#53aeaf', '#37999e', '#25838f', '#22677c'].forEach((c, i) =>
      rect(0, 74 + i * 9, w, 10, c)
    )
    rect(0, 74, w, 1, '#ffe6b9')
    for (let i = 0; i < 700; i++) {
      const x = rand(w),
        y = 75 + rand(52)
      rect(
        x,
        y,
        rand(10) + 1,
        1,
        Math.abs(x - 78) < 7 + rand(13)
          ? [butter, '#ffcd79', cream][rand(3)]
          : ['#86cac2', '#bbe3cd', '#5eb4b1', '#4f9ca8'][rand(4)]
      )
    }
    for (const left of [true, false]) {
      for (let i = 0; i < 60; i++) {
        const x = left ? i : w - 1 - i
        const top = Math.round((left ? 64 : 71) + 1.35 * Math.max(0, i - 31) + 1.4 * Math.sin(0.37 * i))
        rect(x, top, 1, 95 - top, '#315869')
        if (rand(3) === 0) rect(x, top + 4, 3, rand(12) + 2, '#466e79')
        if ((i > 47 && left) || (i > 43 && !left)) continue
        rect(x, top, 1, 4, '#2e7066')
        if (rand(2)) rect(x, top - rand(5), 2, 4, '#408369')
        rect(x, top, 1, 1, '#a8b86d')
        if (!(i % 3)) rect(x, 94 + rand(4), rand(7) + 2, 1, '#c4e1c0')
      }
    }
    for (let i = 0; i < 40; i++) {
      const x = 15 + rand(26),
        y = 69 + rand(20)
      rect(x, y, rand(4) + 1, rand(6) + 1, ['#346378', '#315869', '#295065'][rand(3)])
      if (i % 3 === 0) rect(x, y, rand(4) + 1, 1, '#58727b')
    }
    // Brass telescope under a segmented dome, across the bay from the lamp.
    rect(10, 51, 30, 15, navy)
    rect(13, 53, 25, 11, '#94a099')
    rect(27, 53, 12, 11, '#ffd897')
    oval(25, 51, 14, 14, navy)
    oval(25, 51, 13, 12, '#39707d')
    oval(30, 49, 8, 10, '#639193')
    line(26, 38, 30, 52, navy, 3)
    line(27, 38, 35, 53, '#f8c576')
    line(26, 47, 42, 33, navy, 4)
    line(26, 47, 41, 34, '#98a392', 2)
    line(40, 32, 46, 39, navy, 2)
    line(42, 32, 47, 38, '#e79858')
    rect(9, 51, 32, 3, navy)
    rect(10, 54, 29, 1, '#f6d495')
    for (let x = 15; x < 39; x += 6) {
      rect(x, 57, 3, 5, navy)
      rect(x + 1, 57, 2, 3, '#ffc566')
    }
    line(26, 40, 21, 50, navy)
    rect(16, 49, 7, 2, navy)
    rect(11, 55, 3, 8, '#78949a')
    for (let x = 0; x < 54; x += 5) rect(x, 63, 1, 4, navy)
    rect(0, 63, 54, 1, navy)
    rect(0, 66, 54, 2, navy)
    for (let i = 0; i < 29; i++) {
      const half = 4 + Math.floor(i / 12),
        red = (i > 4 && i < 12) || i > 19
      rect(291 - half, 45 + i, half * 2, 1, red ? '#b54b42' : '#99a4a6')
      rect(291 - half, 45 + i, half + 1, 1, red ? '#ec6e44' : '#ffebc7')
    }
    rect(283, 43, 16, 3, navy)
    rect(285, 34, 12, 9, navy)
    rect(287, 36, 8, 6, '#ff9946')
    rect(288, 37, 4, 5, cream)
    rect(283, 34, 16, 1, navy)
    for (let i = 0; i < 6; i++) rect(290 - i, 28 + i, 2 * i + 2, 1, '#a14f43')
    rect(289, 50, 2, 4, navy)
    rect(289, 60, 2, 4, navy)
    rect(290, 23, 1, 7, navy)
    rect(290, 24, 6, 2, cor)
    for (let x = 266; x < 320; x += 5) rect(x, 71, 1, 4, navy)
    rect(266, 71, 54, 1, navy)
    rect(266, 75, 54, 2, navy)
    rect(71, 79, 1, 10, navy)
    for (let i = 0; i < 8; i++) rect(70 - Math.floor(0.63 * i), 80 + i, Math.floor(0.63 * i) + 1, 1, cream)
    rect(65, 89, 13, 1, rim)
    rect(67, 90, 9, 1, navy)
    rect(72, 92, 14, 1, cream)

    // Window frame and clockwork on the workbench.
    for (let x = 0; x < 320; x++) {
      const t = x / 320
      const y = 1 + Math.round(7 * Math.sin(Math.PI * t) + 12 * Math.abs(Math.sin(2 * Math.PI * t)))
      rect(x, y, 1, 1, navy)
    }
    for (const x of [0, 310]) {
      column(x, 0, 10, 131)
      for (const y of [33, 83, 116]) plate(x - 1, y, 12, 7)
      plate(x - 3, 3, 16, 18, enamel)
    }
    rect(0, 0, w, 4, rim)
    rect(0, 4, w, 2, '#446875')
    for (const x of [18, 301]) {
      rect(x, 7, 2, 8, navy)
      plate(x - 4, 14, 10, 9, brass)
      rect(x - 2, 16, 6, 5, cream)
      rect(x, 16, 1, 5, '#ffb766')
      rect(x - 5, 13, 12, 2, rim)
    }
    for (const [x, y, dir] of [
      [8, 31, 1],
      [312, 52, -1],
      [6, 81, 1],
      [308, 67, -1],
    ]) {
      line(x, y, x + dir * 3, y + 14, '#214044')
      for (let i = 0; i < 8; i++) {
        const a = x + dir * (i % 2 === 0 ? 1 : 5) + rand(4),
          b = y + 2 * i
        const len = rand(4) + 3
        rect(a, b, len, 3, '#164149')
        rect(a + 1, b + 2, 2, 3, '#164149')
        rect(a + 1, b, len - 2, 3, ['#287568', '#43915d'][rand(2)])
        rect(a + 1, b + 1, 2, 1, '#9abf69')
        if (i === 3) rect(a + 2, b + 1, 2, 2, cor)
      }
    }
    rect(0, 126, w, 30, '#855244')
    rect(0, 126, w, 2, rim)
    for (let i = 0; i < 4; i++) {
      const y = 128 + 7 * i
      rect(0, y, w, 6, '#b77850')
      rect(0, y, w, 1, '#dea264')
      for (let j = 0; j < 18; j++)
        rect(rand(w), y + rand(4) + 1, rand(12) + 3, 1, ['#975d43', '#d88d50'][rand(2)])
    }
    for (const x of [0, 303]) {
      column(x, 96, 18, 37, enamel)
      for (const y of [95, 128]) plate(x - 2, y, 22, 7, brass)
    }
    rect(0, 153, w, 3, rim)
    rect(0, 151, w, 2, '#e2a663')
    rect(8, 139, 301, 8, '#643e38')
    // Paired water jackets, compressor drive and vertical pressure rails.
    pipe(82, 55, 116, 133)
    pipe(92, 47, 113, 134, steel)
    pipe(202, 49, 229, 131)
    pipe(226, 72, 259, 130, steel)
    pipe(41, 102, 98, 139)
    pipe(213, 95, 287, 134)
    for (const x of [97, 209]) {
      column(x, 21, 14, 111, enamel)
      column(x + 4, 32, 6, 90, brass)
      for (const y of [28, 60, 87, 113]) {
        plate(x - 1, y, 16, 7, steel)
        bolt(x + 6, y + 3)
      }
      plate(x, 16, 14, 11, brass)
      plate(x + 3, 11, 8, 7, steel)
    }
    plate(109, 22, 102, 109, steel)
    plate(119, 25, 82, 101, ceramic)
    rect(117, 27, 86, 97, rim)
    rect(119, 28, 82, 94, '#719296')
    rect(120, 30, 80, 91, '#c5dbd2')
    rect(130, 30, 59, 91, '#f5efce')
    plate(137, 6, 46, 15, steel)
    plate(130, 10, 60, 13, brass)
    plate(103, 16, 114, 14, enamel)
    for (const x of [104, 175]) {
      rect(x + 4, 25, 36, 1, navy)
      rect(x + 1, 19, 37, 1, '#277976')
      rect(x + 3, 26, 36, 1, '#61b8a2')
    }
    plate(148, 12, 24, 21, steel)
    plate(152, 14, 16, 14, brass)
    for (const x of [110, 123, 137, 183, 197, 210]) bolt(x, 22)
    for (const x of [111, 204]) {
      column(x, 32, 5, 86)
      for (let i = 0; i < 7; i++) rect(x, 36 + 14 * i, 5, 2, rim)
    }
    for (const x of [96, 206]) {
      plate(x, 94, 18, 28, enamel)
      plate(x + 4, 100, 10, 15, brass)
      bolt(x + 9, 97)
      bolt(x + 9, 118)
    }
    plate(96, 121, 128, 18, enamel)
    plate(91, 135, 138, 11, steel)
    for (const x of [96, 216]) plate(x, 141, 8, 7, brass)
    for (const x of [102, 116, 205, 218]) bolt(x, 129)
    for (let i = 0; i < 5; i++) {
      rect(122 + 3 * i, 127, 2, 5, rim)
      rect(181 + 3 * i, 127, 2, 5, rim)
    }
    for (let x = 103; x <= 216; x += 6) {
      rect(x, 139, 4, 2, steel[1])
      rect(x, 138, 3, 1, steel[4])
    }
    plate(137, 122, 44, 19, brass)
    rect(140, 125, 38, 12, rim)

    // Round optical receiver on the left. The terminal on the right
    // has two indicators for the forward and reverse reaction rates.
    plate(13, 105, 68, 39, enamel)
    plate(17, 109, 59, 29, ceramic)
    plate(50, 111, 24, 13, steel)
    rect(53, 114, 18, 6, rim)
    for (let x = 54; x < 72; x += 4) rect(x, 115, 2, 4, '#83dda5')
    for (const x of [55, 67]) {
      oval(x, 130, 4, 4, rim)
      oval(x - 1, 129, 3, 3, brass[3])
      rect(x - 1, 127, 2, 2, cream)
    }
    for (const [i, c] of [rim, steel[1], brass[4], brass[2], rim, steel[4]].entries())
      oval(33, 120, 18 - i, 18 - i, c)
    for (const x of [19, 75]) bolt(x, 140)
    plate(242, 100, 65, 46, steel)
    plate(246, 94, 58, 48, enamel)
    plate(250, 98, 50, 34, ceramic)
    rect(253, 101, 44, 27, rim)
    for (let y = 105; y < 126; y += 5) rect(254, y, 42, 1, '#244557')
    for (let x = 259; x < 297; x += 5) rect(x, 102, 1, 25, '#244557')
    for (const x of [255, 262, 269]) plate(x, 134, 5, 5, steel)
    rect(281, 135, 14, 3, rim)
    // Pipe clamps, isolation wheel and cable run.
    oval(86, 86, 11, 11, rim)
    oval(86, 86, 10, 10, cor)
    oval(86, 86, 8, 8, '#773638')
    oval(86, 86, 7, 7, navy)
    line(85, 78, 85, 93, cor, 2)
    line(78, 85, 93, 85, cor, 2)
    bolt(86, 86, brass)
    for (let i = 0; i < 79; i++) {
      const y = Math.round(136 + 11 * Math.sin((i * Math.PI) / 79))
      rect(199 + i, y, 1, 3, rim)
      rect(199 + i, y, 1, 1, navy)
    }
    for (const [i, c] of [rim, steel[1], brass[4], brass[2], rim, cream].entries())
      oval(235, 66, 15 - i, 15 - i, c)
    for (let i = 0; i < 9; i++) {
      const a = Math.PI * (0.8 + i * 0.175)
      rect(235 + 8 * Math.cos(a), 66 + 8 * Math.sin(a), 1, 2, i > 6 ? cor : navy)
    }
    // Group the visible pixel runs by color. No external images or IDs.
    const colors = new Map()
    dots.forEach((row, y) => {
      for (let x = 0; x < w; ) {
        const c = row[x]
        if (!c) {
          x++
          continue
        }
        let stop = x + 1
        while (stop < w && row[stop] === c) stop++
        let end = y + 1
        for (; end < h; end++) {
          let i = x
          while (i < stop && dots[end][i] === c) i++
          if (i !== stop) break
          dots[end].fill(null, x, stop)
        }
        colors.set(c, (colors.get(c) || '') + `M${x} ${y}H${stop}V${end}H${x}Z`)
        x = stop
      }
    })
    towerBackdrop = islandInk.crisp([...colors].map(([c, path]) => islandInk.f(path, c)).join(''))
    return towerBackdrop
  }

  function rig(state, phase = 0, draggable = false) {
    const { r, t, o, l, crisp, chip, f, rep } = islandInk
    const { a, b, volume, forward, reverse } = state
    const ink = '#142f3d',
      light = '#fff8dd',
      mint = '#8cf4b6',
      orange = '#ffb965'
    const active = forward > 0 && Math.abs(forward - reverse) < 1e-8
    const color = gas(a),
      y = 120 - 14 * volume,
      needle = Math.PI * (0.8 + (1.4 * (a + b)) / 0.06)
    // A two-way handle appears when the piston is unlocked.
    const grip = draggable
      ? chip(152, y - 13, 16, 18, ink, 2) +
        r(154, y - 5, 12, 2, orange) +
        rep(
          4,
          (i) =>
            r(159 - i, y - 11 + i, 2 + 2 * i, 1, volume < 6 ? mint : '#547673') +
            r(159 - i, y + 2 - i, 2 + 2 * i, 1, volume > 2 ? mint : '#547673')
        )
      : ''
    const width = 36 / Math.max(2, forward, reverse)
    const indicator = (v, start, y, dir, c) => {
      const len = width * v
      if (len < 1) return ''
      const right = start + dir * len
      const back = right - 6 * dir
      return len < 7
        ? r(Math.min(start, right), y - 2, len, 4, c)
        : r(Math.min(start, back), y - 2, len - 6, 4, c) +
            f(`M${back} ${y - 5}L${right} ${y}L${back} ${y + 5}Z`, c)
    }
    return (
      crisp(
        r(120, y, 80, 120 - y, color) +
          r(120, y, 80, 2, '#40193a55') +
          r(120, y, 6, 120 - y, '#572b2645') +
          r(135, y, 11, 120 - y, '#ffd7711c') +
          r(134, y, 5, 120 - y, '#fff58818') +
          r(176, y, 12, 120 - y, '#42072618') +
          r(120, 116, 80, 4, '#42072130') +
          r(188, y, 12, 120 - y, '#56262435') +
          r(197, y, 3, 120 - y, '#572b2675') +
          r(120, y - 8, 80, 8, ink) +
          r(121, y - 7, 78, 4, '#718986') +
          r(124, y - 7, 73, 1, '#fff6c0') +
          r(133, y - 3, 54, 2, '#cc8247') +
          r(153, 29, 14, y - 37, ink) +
          r(154, 29, 12, y - 37, '#aa5636') +
          r(154, 29, 9, y - 37, '#db8c40') +
          r(156, 29, 3, y - 37, '#ffe596') +
          r(122, 30, 1, 87, '#e5ffeab8') +
          r(126, 36, 2, 60, '#fffcdb87') +
          r(126, 99, 2, 9, '#fffcdb87') +
          r(130, 37, 4, 34, '#fffcdb55') +
          r(130, 76, 4, 24, '#fffde636') +
          r(130, 110, 4, 5, '#fffde656') +
          r(149, 31, 23, 1, '#ffffef99') +
          r(189, 32, 1, 85, '#ffffdc77') +
          r(194, 34, 2, 81, '#fffcdb88') +
          rep(13, (i) => r(199 - (i % 2 ? 4 : 8), 36 + 7 * i, i % 2 ? 4 : 8, 1, ink)) +
          r(113, 104, 7, 6, ink) +
          r(200, 104, 7, 6, ink) +
          r(114, 106, 5, 2, light) +
          r(201, 106, 5, 2, orange) +
          r(120, 104, 80, 6, '#ffb65144') +
          r(120, 106, 80, 2, '#fff07944') +
          r(120, 107, 80, 1, '#fff4b68c') +
          r(121 + Math.floor(phase * 73), 106, 5, 2, '#fffabd96') +
          grip +
          chip(282, 135, 12, 3, active ? mint : orange, 1) +
          indicator(forward, 257, 109, 1, orange) +
          indicator(reverse, 293, 120, -1, mint)
      ) +
      t(159, 135, volume.toFixed(1) + ' L', light, 11.2, 'middle', 700) +
      crisp(
        o(33, 120, 12, color, ink, 1) +
          r(26, 113, 4, 2, '#fff4bd99') +
          r(24, 115, 2, 5, '#fff4bd99') +
          r(38, 125, 3, 1, '#fff4bd99') +
          l(235, 66, 235 + 8 * Math.cos(needle), 66 + 8 * Math.sin(needle), '#963833', 1.6) +
          r(234, 65, 3, 3, ink)
      )
    )
  }
  const tower = (state) =>
    figure(
      '海湾观测站的恒温反应塔。活塞下是密闭气室，横向光束穿过红棕色混合气体。',
      observatory() + `<g data-eq-part="rig">${rig(state)}</g>`,
      156
    )

  const fullTick = 61,
    crossTick = 21
  const timeOf = (tick) => (tick === fullTick ? Infinity : tick === crossTick ? crossing : tick / 10)
  const timeLabel = (t) => (t === Infinity ? '充分久' : t === crossing ? '浓度交点' : t.toFixed(1) + ' τ')
  const xPlot = (time) => (time === Infinity ? 290 : 28 + (207 * time) / endTime)
  const yPlot = (value, rates) => 119 - (84 * value) / (rates ? 24 : 40)
  const values = (s, rates) => (rates ? [s.forward, s.reverse] : [s.a * 1000, s.b * 1000])

  function cursor(time, rates) {
    const { l, o, r, ink, teal, rust } = islandInk
    const x = xPlot(time)
    const [a, b] = values(sample(chamber, time), rates).map((z) => yPlot(z, rates))
    return (
      l(x, 30, x, 119, ink, 1.3, '2 3') +
      r(x - 5, b - 5, 10, 10, teal) +
      r(x - 3.2, b - 3.2, 6.4, 6.4, '#fffdf3') +
      o(x, a, 3.4, rust, '#fffdf3', 0.9)
    )
  }
  // The last reading is a limit. It sits on a separate piece of the axis,
  // never at a finite time chosen by rounding two almost-equal rates.
  function traces(time, rates = false) {
    const { r, t, arrow, curve, l, teal, rust, line, ink, gray, rep } = islandInk
    const title = rates
      ? '四升气室中正、逆反应速率随模拟时间的变化，均用四氧化二氮表示。'
      : '四升气室内二氧化氮浓度下降，四氧化二氮浓度上升，两条浓度曲线相交后分开，末段逐渐趋于水平。'
    const max = rates ? 24 : 40
    const left = rates ? '正向' : 'NO₂',
      right = rates ? '逆向' : 'N₂O₄'
    const axis =
      t(7, 17, rates ? '速率 / [mmol/(L·τ)]' : '浓度 / (mmol/L)', ink, 13, 'start') +
      l(171, 12, 190, 12, rust, 2.5) +
      t(195, 17, left, rust, 13, 'start') +
      l(245, 12, 264, 12, teal, 2.5, '5 4') +
      t(270, 17, right, teal, 13, 'start') +
      r(268, 28, 43, 92, '#e4f1e9') +
      rep(5, (i) => {
        const v = (max * i) / 4,
          y = yPlot(v, rates)
        return (
          (i ? l(28, y, 243, y, line, 1) + l(267, y, 311, y, '#d3e6db', 1) : '') +
          t(21, y + 4, String(v), gray, 13, 'end')
        )
      }) +
      rep(4, (i) => {
        const x = xPlot(i * 2)
        return l(x, 119, x, 123, ink, 1.2) + t(x, 139, String(i * 2), gray, 13)
      }) +
      t(137, 155, '时间 / τ', gray, 13) +
      t(290, 139, '充分久', gray, 13) +
      arrow(28, 119, 28, 24, ink, 1.3, 6) +
      l(28, 119, 247, 119, ink, 1.3) +
      rep(2, (i) => l(246 + i * 5, 123, 250 + i * 5, 115, ink, 1.2)) +
      arrow(254, 119, 315, 119, ink, 1.3, 6)
    const curves = [rust, teal]
      .map((color, i) => {
        const y = (v) => yPlot(values(v, rates)[i], rates)
        const limit = y(balanced)
        const dash = i ? '5 4' : 'none'
        return (
          curve((time) => [xPlot(time), y(sample(chamber, time))], 0, endTime, color, 2.2, 128, dash) +
          l(270, limit, 310, limit, color, 2.2, dash)
        )
      })
      .join('')
    return figure(title, axis + curves + `<g data-eq-part="cursor">${cursor(time, rates)}</g>`, 162)
  }

  function report(volume, finished) {
    const rows = [balanced, sample(volume, 0, true), finished ? sample(volume, Infinity, true) : null]
    return String.raw`<table class="eq-log"><caption>三次读数 · 光程相同</caption>
      <thead><tr><th scope="col">$\ce{NO2}$</th>
        ${['原平衡', '调节瞬间', '新平衡'].map((name, i) => `<th scope="col"><span class="eq-chip" aria-hidden="true" style="background:${rows[i] ? gas(rows[i].a) : 'transparent'}"></span>${name}</th>`).join('')}
      </tr></thead><tbody>
      ${[
        ['体积 / L', (s) => s.volume.toFixed(1)],
        ['量 / mmol', (s) => (1000 * s.a * s.volume).toFixed(2)],
        ['浓度 / (mmol/L)', (s) => (1000 * s.a).toFixed(2)],
        ['转化率 / %', (s) => s.alpha.toFixed(2)],
      ]
        .map(
          ([label, fmt]) =>
            `<tr><th scope="row">${label}</th>${rows.map((s) => `<td>${s ? fmt(s) : '—'}</td>`).join('')}</tr>`
        )
        .join('')}
      </tbody></table>`
  }

  // Same 2:3 ratio as the original sample. This is a pair of illustrative
  // events, not a claim that two individual molecular collisions synchronize.
  function exchange() {
    const { ball, t, l, arrow, rep, r, ink, brick, teal } = islandInk
    const pair = (x, y, joined) => {
      const dx = joined ? 7 : 17
      return (
        (joined ? l(x - dx, y, x + dx, y, ink, 3) : '') +
        [-1, 1]
          .map((dir) => {
            const n = x + dir * dx
            return (
              [-1, 1]
                .map(
                  (sign) =>
                    l(n, y, n + 4 * dir, y + 9 * sign, ink, 2) + ball(n + 4 * dir, y + 9 * sign, 4, 'clay')
                )
                .join('') + ball(n, y, 5, 'azure')
            )
          })
          .join('')
      )
    }
    const row = (y, after) =>
      t(17, y + 5, after ? '后' : '前', ink, 14) + rep(4, (i) => pair(66 + 65 * i, y, i !== (after ? 1 : 0)))
    return figure(
      '原平衡分子交换示意。左边两个二氧化氮分子结合，右邻一个四氧化二氮分子分解。前后均为两个二氧化氮、三个四氧化二氮，数量相同，分子不同。',
      r(36, 24, 60, 103, '#f9e7ce') +
        r(101, 24, 60, 103, '#d5efe4') +
        t(160, 16, '4.0 L 平衡时 · 正逆各取一次', ink, 14) +
        row(44, false) +
        row(107, true) +
        arrow(47, 64, 47, 87, brick, 2) +
        t(72, 80, '结合', brick, 13) +
        arrow(112, 64, 112, 87, teal, 2) +
        t(137, 80, '分解', teal, 13) +
        t(230, 80, '其余未变', ink, 13) +
        t(160, 150, '两种分子各自的总数不变，事件不必同步', ink, 13),
      162
    )
  }

  const clues = [
    [
      '气室恒温、恒容。先找两条浓度曲线都变平的区域。',
      '在交点处，两种气体浓度相等。再看看此时生成和分解的速率相等吗？',
      String.raw`取样标准是 $v_{\text{正}}=v_{\text{逆}}>0$。拖到“充分久”，用同一种物质比较两个方向的速率。`,
    ],
    [
      '缩小体积，两个浓度都会升高。分母中的浓度要平方，试着让浓度商小于平衡常数。',
      String.raw`调节瞬间两种气体的量来不及变。设原体积 $V_0=4.0\ \mathrm{L}$，此时 $Q_c/K_c=V/V_0$，比值小于 1 时净反应向右。目标是让原有 $160\ \mathrm{mmol}$ 的 $\ce{NO2}$ 只剩五分之一。`,
      String.raw`目标平衡时 $\ce{NO2}$ 剩 $32\ \mathrm{mmol}$，$\ce{N2O4}$ 有 $64\ \mathrm{mmol}$。同温下 $K_c=V n(\ce{N2O4})/n^2(\ce{NO2})$ 不变，故 $V=4.0\times(32/40)^2\times60/64$，单位为升。`,
    ],
  ]

  function mount(root, ctx) {
    const saved = ctx.saved || {}
    const valid = (n, low, high, fallback) => (Number.isInteger(n) && n >= low && n <= high ? n : fallback)
    let stage = valid(saved.stage, 1, 2, ctx.done ? 2 : 1)
    let tick = valid(saved.tick, 0, fullTick, 0)
    let volume = valid(saved.knob, 0, 20, ctx.done ? 2 : 10) / 5 + 2
    const hints = [valid(saved.h1, 0, 3, 0), valid(saved.h2, 0, 3, 0)]
    let assisted = saved.assisted === true || hints.some(Boolean)
    let rates = saved.rates === true,
      completed = ctx.done && saved.finished === true
    let prediction = valid(saved.pick, -1, 2, ctx.done && saved.stage == null ? 0 : -1)
    let finished =
      stage === 2 && prediction >= 0 && (saved.finished === true || (ctx.done && saved.stage == null))
    if (stage === 1) prediction = -1
    else if (finished) tick = fullTick
    else if (prediction < 0 || tick === fullTick) tick = 0
    let microscopic = stage === 1 && saved.microscopic === true && tick === fullTick
    let running = false,
      frame = 0,
      disposed = false,
      dragId = null
    const controller = new AbortController()
    const listen = (el, event, fn) => el.addEventListener(event, fn, { signal: controller.signal })
    const still = () =>
      ctx.reduced ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.body.classList.contains('still')
    const live = () => !disposed && ctx.active() && root.isConnected
    const part = (id) => root.querySelector(`[data-eq-part="${id}"]`)
    const action = (id) => root.querySelector(`[data-eq-act="${id}"]`)
    const btn = (id, txt, cl = '', attr = '') =>
      `<button type="button" class="${cl}" data-eq-act="${id}" ${attr}>${txt}</button>`
    const save = () =>
      ctx.save({
        stage,
        tick,
        knob: Math.round((volume - 2) * 5),
        h1: hints[0],
        h2: hints[1],
        rates,
        pick: prediction,
        finished,
        assisted,
        microscopic,
      })
    const mode = () => (stage === 1 ? 'sample' : 'adjust')
    const current = () =>
      stage === 1 ? sample(chamber, timeOf(tick)) : sample(volume, finished ? Infinity : timeOf(tick), true)
    const direction = () => (volume < chamber ? 0 : volume > chamber ? 2 : 1)
    const correct = () => prediction === direction()
    const onTarget = () => Math.abs(current().alpha - 80) < 1e-8
    const names = ['正向', '不移动', '逆向']

    const helpLabel = (count) =>
      ['要点提示', '再给一步', stage === 1 ? '看判据' : '看列式', '收起提示'][count]
    function help() {
      const count = hints[stage - 1]
      const next = helpLabel(count)
      return `<div class="eq-clues">
        ${btn('clue', next, 'eq-plain', `aria-expanded="${count > 0}"`)}
        ${stage === 1 ? '' : btn('restart', '重新取样', 'eq-plain')}
        <div data-eq-part="clue" role="status">${count ? clues[stage - 1][count - 1] : ''}</div></div>`
    }
    const views = { concentration: '浓度曲线', rate: '速率曲线', micro: '平衡微观' }
    function tracesBox() {
      return `<div class="eq-plot" data-eq-part="plot"></div>
        <div class="eq-views" role="group" aria-label="观测方式">
          ${Object.entries(views)
            .map(([name, label]) => btn(name, label))
            .join('')}
        </div>`
    }
    function showPlot(view) {
      microscopic = view === 'micro'
      rates = view === 'rate'
      if (microscopic) {
        stop()
        tick = fullTick
        status()
      }
      const plot = part('plot')
      plot.dataset.tracing = !microscopic
      plot.innerHTML = microscopic ? exchange() : traces(timeOf(tick), rates)
      Object.keys(views).forEach((id) => action(id).setAttribute('aria-pressed', view === id))
    }
    function meters() {
      return String.raw`<div class="eq-meters">
        <div><span>$c(\ce{NO2})$</span><b data-eq-part="a"></b></div>
        <div><span>$c(\ce{N2O4})$</span><b data-eq-part="b"></b></div>
        <div><span>正向速率</span><b data-eq-part="fwd"></b></div>
        <div><span>逆向速率</span><b data-eq-part="rev"></b></div>
      </div>
      <p class="eq-detail">浓度用 $\mathrm{mmol/L}$。速率都按 $\ce{N2O4}$ 计，单位为 $\mathrm{mmol/(L\cdot \tau)}$，$\tau$ 是模拟时间单位。</p>`
    }
    function sampling() {
      return String.raw`<div class="eq-heading eq-step"><strong>读取平衡样本</strong><span>1 / 2</span></div>
        <p class="eq-brief">生成 $\ce{N2O4}$ 是正向，分解是逆向。气室固定在 $4.0\ \mathrm{L}$，拖动时间轴比较速率。</p>
        ${meters()}
        <label class="eq-heading"><span>取样时刻</span><b data-eq-part="time"></b>
          <input type="range" data-eq-part="time-slider" aria-label="取样时刻" min="0" max="${fullTick}" step="1" value="${tick}">
        </label>
        <div class="eq-row">${btn('play', '播放')}${btn('cross', '浓度交点')}${btn('end', '跳至末段')}</div>
        ${btn('capture', '记录平衡样本', 'eq-main')}`
    }
    function adjust() {
      return String.raw`<div class="eq-heading eq-step"><strong>校准转化率</strong><span>2 / 2</span></div>
        <p class="eq-brief">转化率表示起始的 $\ce{NO2}$ 有多大比例已转化。拖动活塞或滑杆，每次从 $4.0\ \mathrm L$ 的原平衡出发，试着达到 $80\%$。</p>
        <div class="eq-knob">
          <div class="eq-heading"><span>气室体积</span><b data-eq-part="volume"></b></div>
          <div class="eq-row">
            ${btn('less', '−', '', 'aria-label="缩小体积 0.2 升"')}
            <input data-eq-part="volume-slider" aria-label="气室体积" type="range" min="2" max="6" step="0.2" value="${volume}">
            ${btn('more', '＋', '', 'aria-label="增大体积 0.2 升"')}
          </div>
        </div>
        <div class="eq-heading eq-ratio"><span>调节瞬间 $Q_c/K_c$</span><b data-eq-part="ratio"></b></div>
        <p class="eq-detail">将此刻的浓度代入 $\dfrac{c(\ce{N2O4})}{c^2(\ce{NO2})}$，得到浓度商 $Q_c$。代入同温平衡浓度就得到 $K_c$。</p>
        <div class="eq-heading"><strong>选平衡移动方向，启动复测</strong></div>
        <div class="eq-row" role="group" aria-label="预测调节后平衡移动的方向">
          ${names.map((name, i) => btn('pick' + i, name, '', `aria-pressed="${prediction === i}"`)).join('')}
        </div>
        <div class="eq-run" data-eq-part="running" hidden>
          <span>转化率 <b data-eq-part="alpha"></b></span>
          ${btn('pause', '暂停', 'eq-plain')}${btn('skip', '跳过动画', 'eq-plain')}
        </div>`
    }
    function build() {
      root.innerHTML = String.raw`<div class="q-equilibrium">
        <div class="eq-grid" data-eq-stage="${mode()}">
          <div class="eq-station">
            <div class="eq-visual" data-eq-part="visual">${tower(current())}</div>
            <div class="eq-chem">${reaction}</div>
            <div data-eq-part="record">${stage === 1 ? tracesBox() : report(volume, finished)}</div>
          </div>
          <section class="eq-controls" aria-label="反应塔控制台">
            ${stage === 1 ? sampling() : adjust()}
            <div role="status" data-eq-part="status" class="eq-status"></div>
            ${help()}
          </section>
        </div>
        <details class="eq-notes"><summary>仪表怎么读 · 模拟条件</summary>
          <p>只考虑这一种可逆反应，体系密闭，温度恒定。气体按理想气体处理，忽略凝结。读数按显示位数四舍五入，计算用未舍入值。“充分久”表示模型的平衡极限。</p>
          <p>红棕色来自 $\ce{NO2}$，$\ce{N2O4}$ 无色。光束横穿气室，活塞升降不改变光程。颜色只表示深浅趋势。圆表指针随总压偏转，右屏两箭头按同一时刻的正、逆速率之比绘制。</p>
          <p>本模拟给定 $v_{\text{正}}=k_+c^2(\ce{NO2})$、$v_{\text{逆}}=k_-c(\ce{N2O4})$。一般反应的速率式需实验确定，不能直接照抄方程式的计量数。含氮氧化物的气体有毒，仅做虚拟操作。</p>
        </details>
      </div>`
      if (stage === 1) showPlot(microscopic ? 'micro' : rates ? 'rate' : 'concentration')
      else {
        playback(prediction >= 0 && !finished)
        part('visual')
          .querySelector('svg')
          .insertAdjacentHTML(
            'beforeend',
            '<rect data-eq-part="piston" aria-hidden="true" x="112" y="23" width="96" height="99" fill="transparent"/>'
          )
      }
      update()
      if (finished) verdict()
    }
    function status(text = '', tone = '') {
      const el = part('status')
      el.dataset.tone = tone
      el.innerHTML = text
    }
    function readout(id, value) {
      const el = part(id)
      if (el.textContent !== value) el.textContent = value
    }
    function update() {
      const s = current(),
        time = timeOf(tick)
      part('rig').innerHTML = rig(s, running ? (tick % 20) / 20 : 0, stage === 2)
      if (stage === 1) {
        const stamp = timeLabel(time)
        const slider = part('time-slider')
        slider.value = tick
        slider.setAttribute(
          'aria-valuetext',
          `${stamp}，正向速率 ${s.forward.toFixed(2)}，逆向速率 ${s.reverse.toFixed(2)}`
        )
        readout('time', stamp)
        readout('a', (1000 * s.a).toFixed(2))
        readout('b', (1000 * s.b).toFixed(2))
        readout('fwd', s.forward.toFixed(2))
        readout('rev', s.reverse.toFixed(2))
        if (microscopic && tick !== fullTick) showPlot('concentration')
        if (!microscopic) part('cursor').innerHTML = cursor(time, rates)
        action('play').textContent = running
          ? '暂停'
          : still()
            ? '看起点'
            : tick === fullTick
              ? '重播'
              : '播放'
        action('end').textContent = running ? '跳过动画' : '跳至末段'
      } else {
        const value = volume.toFixed(1) + ' L'
        readout('volume', value)
        readout('ratio', sample(volume, 0, true).ratio.toFixed(2))
        readout('alpha', s.alpha.toFixed(2) + '%')
        const slider = part('volume-slider')
        slider.value = volume
        slider.setAttribute(
          'aria-valuetext',
          value + '，调节瞬间浓度商与平衡常数之比为 ' + part('ratio').textContent
        )
        action('less').disabled = volume <= 2
        action('more').disabled = volume >= 6
      }
    }

    function verdict() {
      const instant = sample(volume, 0, true)
      const ratio = instant.ratio.toFixed(2)
      const why = [
        String.raw`调节瞬间 $Q_c/K_c=${ratio}\lt 1$。正向净生成 $\ce{N2O4}$，$Q_c$ 随之增大，直至等于 $K_c$。`,
        String.raw`体积没变，$Q_c=K_c$，平衡不移动。`,
        String.raw`调节瞬间 $Q_c/K_c=${ratio}\gt 1$。逆向净消耗 $\ce{N2O4}$，$Q_c$ 随之减小，直至等于 $K_c$。`,
      ][direction()]
      const result = `新平衡转化率为 <b>${current().alpha.toFixed(2)}%</b>。`
      if (!correct()) status(`<b>再判一次方向。</b>${why}${result}可在这一档重新选择。`, 'retry')
      else if (!onTarget())
        status(
          `<b>方向正确。</b>${why}${result}${current().alpha > 80 ? '转化过多，稍微增大体积。' : '还差一些，试着缩小体积。'}`
        )
      else
        status(
          String.raw`<b>监测仪校准完成。</b>${why}${result}$\ce{NO2}$ 从 $160$ 减至 $32\ \mathrm{mmol}$，余量正好是起始量的五分之一。`,
          'ok'
        )
    }
    function stop() {
      cancelAnimationFrame(frame)
      running = false
    }
    function playback(paused = false) {
      if (stage === 1) return
      const inTest = running || paused
      part('running').hidden = !inTest
      action('pause').textContent = paused ? '继续' : '暂停'
      names.forEach((_, i) => {
        action('pick' + i).disabled = inTest
        action('pick' + i).setAttribute('aria-pressed', prediction === i)
      })
    }
    function finish() {
      stop()
      tick = fullTick
      if (stage === 2) {
        finished = true
        playback()
        part('record').innerHTML = report(volume, true)
        verdict()
      }
      update()
      save()
      if (stage === 1) return
      if (correct() && onTarget()) {
        ctx.sound('finish')
        if (!completed) {
          completed = true
          ctx.complete(
            '记录了正逆速率相等的样本，把体积调到 2.4 L，正确预判反应正向进行，使二氧化氮平衡转化率达到 80%。',
            assisted
          )
        }
      } else ctx.sound(correct() ? 'good' : 'bad')
    }
    function pause() {
      if (!running) return
      stop()
      playback(true)
      update()
      save()
    }
    function play() {
      if (still() || (stage === 2 && volume === chamber)) {
        finish()
        return
      }
      running = true
      playback()
      update()
      let startTime
      const startTick = tick
      const run = (now) => {
        if (!live() || !running) {
          stop()
          return
        }
        if (document.hidden) {
          pause()
          return
        }
        if (still()) {
          finish()
          return
        }
        startTime ??= now
        const next = startTick + Math.floor((now - startTime) / (stage === 1 ? 75 : 30))
        if (next >= fullTick) {
          finish()
          return
        }
        if (tick !== next) {
          tick = next
          update()
        }
        frame = requestAnimationFrame(run)
      }
      ctx.sound('start')
      frame = requestAnimationFrame(run)
    }

    function focusControl(id) {
      const input = part(id)
      input.focus({ preventScroll: true })
      const rect = input.getBoundingClientRect()
      if (rect.top < 40 || rect.bottom > window.innerHeight - 10)
        input.scrollIntoView({ block: 'center', behavior: 'instant' })
    }
    function capture() {
      pause()
      const s = current()
      if (s.reverse <= 0 || Math.abs(s.forward - s.reverse) > 1e-8) {
        const reason =
          tick === crossTick
            ? '两种浓度相等，正向速率仍大于逆向。'
            : tick === 0
              ? '起始时没有四氧化二氮，逆向速率为零。'
              : '正向生成得更快，两种浓度仍在变化。'
        status(`<b>这帧还未平衡。</b>${reason}移动时间轴，再比一比两种速率。`, 'retry')
        ctx.sound('bad')
        return
      }
      stage = 2
      microscopic = false
      tick = 0
      volume = chamber
      prediction = -1
      finished = false
      ctx.sound('good')
      save()
      build()
      status(String.raw`样本已记录。正逆速率均为 $1.50\ \mathrm{mmol/(L\cdot\tau)}$，两方向都在反应。`, 'ok')
      focusControl('volume-slider')
    }
    function move(t) {
      stop()
      tick = t
      status()
      update()
    }
    function setVolume(v) {
      stop()
      tick = 0
      volume = Math.min(6, Math.max(2, Math.round(v * 5) / 5))
      finished = false
      prediction = -1
      playback()
      status()
      update()
      part('record').innerHTML = report(volume, false)
    }
    function choose(i) {
      prediction = i
      finished = false
      tick = 0
      status()
      part('record').innerHTML = report(volume, false)
      play()
      if (running) save()
    }
    function click(event) {
      const el = event.target.closest('button[data-eq-act]')
      if (!el || !root.contains(el) || !live() || el.disabled) return
      const name = el.dataset.eqAct
      if (name === 'capture') {
        capture()
        return
      }
      if (name.startsWith('pick')) {
        choose(Number(name.slice(-1)))
        return
      }
      ctx.sound('tap')
      switch (name) {
        case 'play':
          if (running) pause()
          else if (still()) move(0)
          else {
            if (tick === fullTick) tick = 0
            status()
            play()
          }
          break
        case 'pause':
          if (running) pause()
          else play()
          break
        case 'skip':
          finish()
          break
        case 'cross':
          move(crossTick)
          break
        case 'end':
          move(fullTick)
          break
        case 'rate':
        case 'micro':
        case 'concentration':
          showPlot(name)
          update()
          break
        case 'more':
          setVolume(volume + 0.2)
          break
        case 'less':
          setVolume(volume - 0.2)
          break
        case 'clue': {
          assisted = true
          const n = (hints[stage - 1] = (hints[stage - 1] + 1) % 4)
          part('clue').innerHTML = n ? clues[stage - 1][n - 1] : ''
          el.textContent = helpLabel(n)
          el.setAttribute('aria-expanded', n > 0)
          break
        }
        case 'restart':
          stop()
          if (ctx.done) {
            hints.fill(0)
            assisted = false
            completed = false
          }
          stage = 1
          tick = 0
          finished = false
          prediction = -1
          build()
          focusControl('time-slider')
          break
      }
      save()
    }

    // Direct manipulation and range controls share exactly the same states.
    function drag(event) {
      if (event.pointerId !== dragId || !live()) return
      const svg = part(stage === 1 ? 'plot' : 'visual').querySelector('svg')
      const rect = svg.getBoundingClientRect()
      if (stage === 1) {
        const x = (320 * (event.clientX - rect.left)) / rect.width
        const next = x > 257 ? fullTick : Math.min(60, Math.max(0, Math.round(((x - 28) * 60) / 207)))
        if (tick !== next || running) move(next)
      } else {
        const y = (156 * (event.clientY - rect.top)) / rect.height
        const v = Math.min(6, Math.max(2, Math.round(((116 - y) * 5) / 14) / 5))
        if (v !== volume) setVolume(v)
      }
    }
    listen(root, 'pointerdown', (event) => {
      if (!live() || event.button !== 0 || dragId !== null || microscopic) return
      const target = event.target.closest('[data-eq-part="plot"],[data-eq-part="piston"]')
      if (!target || !root.contains(target)) return
      dragId = event.pointerId
      target.setPointerCapture(dragId)
      drag(event)
    })
    listen(root, 'pointermove', drag)
    listen(root, 'lostpointercapture', (event) => {
      if (event.pointerId !== dragId) return
      dragId = null
      if (live()) save()
    })
    listen(root, 'input', (event) => {
      if (!live()) return
      if (event.target === part('time-slider')) move(event.target.valueAsNumber)
      if (event.target === part('volume-slider')) setVolume(event.target.valueAsNumber)
    })
    listen(root, 'change', (event) => {
      if (live() && event.target.matches('input[type="range"]')) save()
    })
    listen(root, 'click', click)
    listen(document, 'visibilitychange', () => {
      if (document.hidden && live()) pause()
    })
    build()
    return () => {
      disposed = true
      stop()
      controller.abort()
    }
  }

  // The tutor requests the same plate again with the answer layer exposed.
  // Only the current step and already established quantities are shown.
  const plate = (body) => `<div class="q-equilibrium"><div class="eq-plate">${body}</div></div>`
  const equation = (text) => `<div class="eq-chem">${text}</div>`
  const note = (text) => `<p class="eq-callout">${text}</p>`
  const table = (
    head,
    rows
  ) => `<table class="eq-ice"><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(([label, ...cells]) => `<tr><th scope="row">${label}</th>${cells.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`

  function observation(done) {
    const data = [0, 1, Infinity, Infinity].map((time) => sample(chamber, time))
    const state = done ? balanced : { ...balanced, forward: 0, reverse: 0 }
    return plate(
      tower(state) +
        `<div class="eq-samples">${data.map((s, i) => `<div>${['投料', '甲', '乙', '丙'][i]}<span class="eq-chip" aria-hidden="true" style="background:${gas(s.a)}"></span><b>${(1000 * s.a).toFixed(1)}</b></div>`).join('')}</div>` +
        note(String.raw`依次记录 $\ce{NO2}$ 浓度，单位为 $\mathrm{mmol/L}$。`)
    )
  }

  function molecules() {
    const { r, t, l, arrow, ball, ink, teal, brick } = islandInk
    const molecule = (x, y, side, joined = false) => {
      const oxygen = joined ? 11 : 9
      return (
        [-1, 1]
          .map(
            (k) =>
              l(x, y, x + side * oxygen, y + k * 22, ink, 5) + ball(x + side * oxygen, y + k * 22, 11, 'clay')
          )
          .join('') + ball(x, y, 12, 'azure')
      )
    }
    return figure(
      '两个弯折形二氧化氮分子与一个四氧化二氮分子。蓝球代表氮原子，橙球代表氧原子。',
      r(0, 0, 320, 116, '#f5f7ed') +
        molecule(52, 47, -1) +
        molecule(94, 47, 1) +
        arrow(136, 41, 184, 41, teal, 2.2) +
        arrow(184, 52, 136, 52, brick, 2.2) +
        l(228, 47, 264, 47, ink, 5) +
        molecule(228, 47, -1, true) +
        molecule(264, 47, 1, true) +
        t(74, 102, '2NO₂', ink, 16) +
        t(247, 102, 'N₂O₄', ink, 16),
      116
    )
  }

  function discovery(i, done) {
    if (!i)
      return plate(
        molecules() +
          table(
            ['传感器', '记录对象', '消耗速率'],
            [
              ['正向', String.raw`$\ce{NO2}$`, String.raw`$a$`],
              ['逆向', String.raw`$\ce{N2O4}$`, String.raw`$b$`],
            ]
          ) +
          note(
            done
              ? String.raw`都换算到 $\ce{N2O4}$，正向生成速率为 $a/2$，逆向消耗速率为 $b$。`
              : '速率单位相同。蓝为氮，橙为氧。'
          )
      )
    const old = sample(2.4, Infinity, true)
    const states = [old, { a: (old.a * old.volume) / chamber, volume: chamber }, balanced]
    const { r, t, ink, crisp, chip, rep } = islandInk
    const svg = figure(
      '将气室由 2.4 升拉到 4.0 升，横向看，三个时刻的光程相同。' +
        (done ? '红棕色先变浅，后逐渐加深，仍比原来浅。' : '气体颜色暂时遮住。'),
      rep(3, (k) => {
        const x = 24 + 106 * k,
          s = states[k],
          y = 98 - s.volume * 14
        return (
          crisp(
            chip(x - 4, 20, 68, 86, ink, 4) +
              r(x, 24, 60, 74, '#dceae4') +
              r(x + 26, 24, 8, y - 24, '#a97b49') +
              r(x + 27, 24, 2, y - 24, '#ffe299') +
              r(x, y, 60, 98 - y, done ? gas(s.a) : '#9cbdbe') +
              r(x, y - 5, 60, 5, ink) +
              r(x + 1, y - 4, 58, 2, '#d09055') +
              r(x + 5, 24, 2, 72, '#fff9ddaa') +
              r(x + 53, 27, 3, 67, '#fff9dd66') +
              r(x - 8, 83, 76, 2, '#ffe780')
          ) +
          t(x + 30, 15, ['原平衡', '扩容瞬间', '新平衡'][k], ink, 13) +
          t(x + 30, 124, s.volume.toFixed(1) + ' L', ink, 14)
        )
      }),
      132
    )
    return plate(
      svg +
        table(
          ['二氧化氮', '原平衡', '扩容瞬间', '新平衡'],
          [
            ['量 / mmol', ...states.map((s) => (1000 * s.volume * s.a).toFixed(0))],
            ['浓度', ...states.map((s) => (done ? (1000 * s.a).toFixed(2) : '？'))],
          ]
        ) +
        note(String.raw`浓度用 $\mathrm{mmol/L}$。${done ? '光程固定。' : '颜色已遮住。'}`)
    )
  }

  const aGas = String.raw`$\ce{NO2}$`,
    bGas = String.raw`$\ce{N2O4}$`
  const nHead = ['量 / mol', aGas, bGas]
  const nStart = ['起始', '0.160', '0']
  function derivation(i, done) {
    if (i === 0)
      return plate(
        molecules() +
          table(nHead, [nStart, ['变化', done ? '$-2x$' : '？', '$+x$']]) +
          note('蓝球代表氮，橙球代表氧。')
      )
    const reactionTable = table(nHead, [
      nStart,
      ['变化', i === 1 && !done ? '$-2x$' : '−0.120', i === 1 && !done ? '$+x$' : '+0.060'],
      ['平衡', i === 1 && !done ? '$0.160-2x$' : '0.040', i === 1 && !done ? '$x$' : '0.060'],
    ])
    if (i === 1)
      return plate(
        equation(reaction) +
          reactionTable +
          note(String.raw`平衡时实测 $c(\ce{NO2})=0.010\ \mathrm{mol/L}$，气室体积 $V=4.0\ \mathrm{L}$。`)
      )
    if (i === 2)
      return plate(
        equation(reaction) +
          `<div class="eq-law">${String.raw`<p>正向生成 $\ce{N2O4}$</p>$$v_{\text{正}}=k_+c^2(\ce{NO2})$$
        <p>逆向分解 $\ce{N2O4}$</p>$$v_{\text{逆}}=k_-c(\ce{N2O4})$$`}</div>` +
          note(
            done
              ? String.raw`平衡时速率相等，整理得 $K_c=\dfrac{k_+}{k_-}=\dfrac{c(\ce{N2O4})}{c^2(\ce{NO2})}$。`
              : String.raw`这是本模拟给定的速率式。同一温度下，$k_+$、$k_-$ 各自不变。`
          )
      )
    return plate(
      equation(reaction) +
        reactionTable +
        table(
          [String.raw`浓度 / (mol/L)`, aGas, bGas],
          [['平衡', done ? '0.010' : '？', done ? '0.015' : '？']]
        ) +
        note(String.raw`$V=4.0\ \mathrm L$，$K_c=\dfrac{c(\ce{N2O4})}{c^2(\ce{NO2})}$。`)
    )
  }

  const synthesis = String.raw`$\ce{CO(g) + 2H2(g) <=> CH3OH(g)}$`
  function manometers() {
    const { r, t, o, l, panel, ink, teal, gray, rep, crisp, chip, arrow } = islandInk
    return figure(
      '等温恒容的甲醇合成气室。两表量程、零点相同。平衡总压为起始总压的四分之三。',
      rep(2, (i) => {
        const x = 78 + 164 * i
        const theta = (q) => Math.PI * (0.75 + 1.5 * q)
        const point = (q, radius) => [x + radius * Math.cos(theta(q)), 50 + radius * Math.sin(theta(q))]
        return (
          crisp(
            panel(x - 46, 89, 92, 19, 'jade') +
              panel(x - 32, 91, 64, 11, 'slate') +
              rep(7, (j) => r(x - 24 + 8 * j, 94, 3, 5, ink)) +
              r(x - 38, 95, 4, 5, ink) +
              r(x + 34, 95, 4, 5, ink) +
              r(x - 38, 95, 3, 3, '#ffd676') +
              r(x + 34, 95, 3, 3, '#ffd676') +
              panel(x - 11, 78, 22, 15, 'ochre') +
              o(x, 50, 40, '#4e7076', ink, 2) +
              o(x - 1, 49, 38, '#9fc4bc', ink, 1) +
              o(x, 50, 36, '#ad6537', ink, 1) +
              o(x, 50, 34, '#fff9de', '#f4bd6e', 2)
          ) +
          rep(11, (j) => l(...point(j / 10, j % 2 ? 26 : 22), ...point(j / 10, 29), gray, 1.5)) +
          arrow(x, 50, ...point(i ? 0.6 : 0.8, 27), i ? teal : '#a84226', 3, 7) +
          o(x, 50, 3, '#ffe5ac', ink, 1.6) +
          t(x, 69, 'p', ink, 13) +
          t(x, 126, i ? '平衡  0.75p₀' : '投料  p₀', ink, 15)
        )
      }),
      136
    )
  }
  function guidance(i, done) {
    if (i === 0)
      return plate(
        manometers() +
          note(
            done
              ? String.raw`总量由 $4.00\ \mathrm{mol}$ 降到 $3.00\ \mathrm{mol}$。`
              : String.raw`相同量程，均测总压。气室容积为 $2.00\ \mathrm{L}$，保持恒温。`
          )
      )
    const header = ['量 / mol', String.raw`$\ce{CO}$`, String.raw`$\ce{H2}$`, String.raw`$\ce{CH3OH}$`]
    const end = ['原平衡', '0.50', '1.00', '1.50']
    if (i === 3)
      return plate(
        equation(synthesis) +
          table(header, [
            end,
            ['补入', '+0.50', '0', '+2.00'],
            ['补入瞬间', ...(done ? ['1.00', '1.00', '3.50'] : ['？', '？', '？'])],
          ]) +
          note(String.raw`恒温，体积仍为 $2.00\ \mathrm L$。按 $\mathrm{mol/L}$ 代入，$K_c$ 的数值为 $12$。`)
      )
    return plate(
      equation(synthesis) +
        table(header, [
          ['起始', '1.00', '2.00', '1.00'],
          ['变化', ...(i === 1 && !done ? ['$-x$', '$-2x$', '$+x$'] : ['−0.50', '−1.00', '+0.50'])],
          ['平衡', ...(i === 1 && !done ? ['？', '？', '？'] : end.slice(1))],
        ]) +
        note(
          i === 1
            ? String.raw`气体总量减少了 $1.00\ \mathrm{mol}$。$x$ 是净生成的甲醇的物质的量，单位为 $\mathrm{mol}$。`
            : done
              ? String.raw`平衡浓度依次为 $0.25$、$0.50$、$0.75$，单位均为 $\mathrm{mol/L}$。`
              : String.raw`气室容积 $2.00\ \mathrm L$。三种物质都是气体。`
        )
    )
  }

  const observe = {
    title: '颜色不再变，反应停了吗',
    lead: String.raw`恒温密闭气室中发生 ${reaction}。$\ce{NO2}$ 呈红棕色，$\ce{N2O4}$ 无色，活塞和光程都固定。`,
    figure: (_, done) => observation(done),
    steps: [
      {
        prompt: '记录乙、丙的读数一样。现在能断定塔内反应已经停止吗？',
        options: [
          '不能，正逆反应可能仍在等速进行',
          '能，读数相同只能是两方向都停止了',
          '能，因为两种气体的浓度已经相等',
        ],
        feedback: [
          '光度计看到的是浓度的净变化。正逆反应的效果可能刚好抵消。',
          '读数不变也可能是两边都在反应，生成多少就消耗多少。',
          String.raw`乙、丙都是 $\ce{NO2}$ 的读数，没有给出 $\ce{N2O4}$ 的浓度。`,
        ],
        hints: [
          '乙、丙是两个时刻的读数，先看仪器测的是哪一种气体。',
          String.raw`正反应消耗 $\ce{NO2}$，逆反应补回 $\ce{NO2}$。`,
          '假设同一小段时间里，刚好消耗和生成相同数目的分子。仪器能看出差别吗？',
        ],
        why: '两次读数相同还可能受仪器精度限制。到控制台，换用同一种物质表示两个方向的速率，看看它们是否相等、是否为零。',
      },
    ],
  }
  const operate = {
    title: '采集平衡样本，校准监测仪',
    lead: String.raw`气室起始只装有 $0.160\ \mathrm{mol}$ 的 $\ce{NO2}$。保持恒温密闭，配出 $\ce{NO2}$ 平衡转化率为 $80\%$ 的校准气样。`,
    mount,
  }
  const discover = {
    title: '换个探头，怎样判平衡',
    lead: String.raw`对 ${reaction}，用不同物质比较速率时，先认清反应方向，再核对计量数。`,
    figure: discovery,
    steps: [
      {
        prompt: String.raw`恒温恒容下，$a$ 是正向消耗 $\ce{NO2}$ 的速率，$b$ 是逆向消耗 $\ce{N2O4}$ 的速率。什么关系表示动态平衡？`,
        options: [String.raw`$a=2b>0$`, String.raw`$a=b>0$`, String.raw`$2a=b>0$`],
        feedback: [
          '逆向每分解一份四氧化二氮，就补回两份二氧化氮。',
          '两个探头记录的是不同物质的消耗速率。换算到同一种物质，才能直接判等。',
          '一份四氧化二氮分解会生成两份二氧化氮。把倍数乘在逆向分解速率上。',
        ],
        hints: [
          '先选一种物质，分别看它在正、逆反应中是生成还是消耗。',
          String.raw`若只看 $\ce{NO2}$，正向消耗速率为 $a$。逆向分解一份 $\ce{N2O4}$ 能补回几份 $\ce{NO2}$？`,
          String.raw`若只看 $\ce{N2O4}$，正向生成速率为 $a/2$。它的逆向消耗速率是多少？`,
        ],
        why: String.raw`平衡要求同一种物质在正、逆两个方向的生成和消耗速率相等且大于零。只比同一方向各物质的速率，它们始终成计量数之比，不能用来判断平衡。`,
      },
      {
        prompt: String.raw`把已平衡的气室从 $2.4\ \mathrm L$ 扩到 $4.0\ \mathrm L$，保持恒温。新平衡与扩容前相比，$\ce{NO2}$ 的物质的量和气体颜色怎样变？`,
        options: ['物质的量增大，颜色变浅', '物质的量增大，颜色变深', '物质的量减小，颜色变浅'],
        feedback: [
          '体积增加的比例更大，虽然二氧化氮变多了，每升里反而更少。',
          '扩容后确实又慢慢变深。题目要求与扩容前比，别把扩容瞬间当起点。',
          String.raw`物质的量从 $32$ 增至 $40\ \mathrm{mmol}$。用体积作分母才能比较浓度。`,
        ],
        hints: [
          '把手指放在第一列和最后一列，题目问的是这两列。',
          String.raw`横向光程相同，颜色深浅取决于 $c(\ce{NO2})=n(\ce{NO2})/V$。`,
          String.raw`比较 $32/2.4$ 与 $40/4.0$。再看物质的量本身怎样变。`,
        ],
        why: String.raw`三次浓度依次约为 $13.33$、$8.00$、$10.00\ \mathrm{mmol/L}$。扩容瞬间，浓度商超过同温平衡常数，随后净反应逆向进行。颜色比瞬间深，仍比原平衡浅。`,
      },
    ],
  }
  const derive = {
    title: '用一项读数还原整张平衡表',
    lead: String.raw`气室体积为 $4.0\ \mathrm L$。起始只有 $0.160\ \mathrm{mol}$ 的 $\ce{NO2}$，恒温下只发生 ${reaction}。`,
    figure: derivation,
    steps: [
      {
        prompt: String.raw`到平衡时净生成了 $x\ \mathrm{mol}$ 的 $\ce{N2O4}$。把变化量记为末量减起始量，$\ce{NO2}$ 的变化量是多少？`,
        options: [
          String.raw`$-2x\ \mathrm{mol}$`,
          String.raw`$-\dfrac{x}{2}\ \mathrm{mol}$`,
          String.raw`$+2x\ \mathrm{mol}$`,
        ],
        feedback: [
          '系数给出变化量的倍数，负号表示这一种气体比原来少了。',
          String.raw`一份产物需要两份原料。题目把产物的增加量记作 $x$。`,
          '倍数正确。二氧化氮被消耗，末量减起始量应为负。',
        ],
        hints: [
          '图中一个四氧化二氮分子有几个氮原子？',
          '每个二氧化氮分子只能提供一个氮原子。',
          String.raw`净生成 $1\ \mathrm{mol}$ 四氧化二氮需要消耗多少原料？把消耗写成负变化。`,
        ],
        why: String.raw`由氮原子守恒，$n(\ce{NO2})+2n(\ce{N2O4})$ 保持不变。因此平衡量可以用同一个 $x$ 表示，依次为 $(0.160-2x)\ \mathrm{mol}$ 和 $x\ \mathrm{mol}$。`,
      },
      {
        prompt: String.raw`平衡时 $c(\ce{NO2})=0.010\ \mathrm{mol/L}$。此时有多少摩尔 $\ce{N2O4}$？`,
        answer: 0.06,
        unit: 'mol',
        decimals: 3,
        feedback: '先用平衡浓度乘体积。所得是二氧化氮剩下的量，还要算出消耗量，最后换成产物的量。',
        hints: [
          '仪器给的是每升的物质的量，表中记的是整个气室的量。',
          String.raw`用 $n=cV$ 求出剩余的 $\ce{NO2}$，再从 $0.160\ \mathrm{mol}$ 中减去它。`,
          String.raw`代入对应的平衡行，$0.160-2x=0.010\times4.0$。`,
        ],
        why: String.raw`$\ce{NO2}$ 剩 $0.040\ \mathrm{mol}$，消耗了 $0.120\ \mathrm{mol}$，所以生成 $\ce{N2O4}$ 共 $0.060\ \mathrm{mol}$。用原料的消耗量除以初始量，转化率为 $0.120/0.160=75\%$。`,
      },
      {
        prompt: String.raw`用模拟器给出的两条速率式，令正逆速率相等。哪一项平衡浓度之比等于 $k_+/k_-$？`,
        options: [
          String.raw`$\dfrac{c(\ce{N2O4})}{c^2(\ce{NO2})}$`,
          String.raw`$\dfrac{c^2(\ce{NO2})}{c(\ce{N2O4})}$`,
          String.raw`$\dfrac{c(\ce{N2O4})}{2c(\ce{NO2})}$`,
        ],
        feedback: [
          '两边除以同一项，就能把两个速率系数移到等号同侧。',
          '这个比值对应逆写的反应式。题目要求把正向速率系数放在分子。',
          '给定速率式里，二氧化氮的浓度要平方。乘以 2 和平方的含义不同。',
        ],
        hints: [
          '两式都用四氧化二氮表示，可以直接令它们相等。',
          String.raw`写成 $k_+c^2(\ce{NO2})=k_-c(\ce{N2O4})$。`,
          String.raw`等号两边先除以 $k_-$，再除以 $c^2(\ce{NO2})$。`,
        ],
        why: String.raw`在这个模型中，比值等于同温下的常数 $K_c$。一般写浓度平衡常数时，生成物在上、反应物在下，浓度的指数取计量数，纯固体、纯液体不列入。速率式要根据实验等证据确定。`,
      },
      {
        prompt: String.raw`取表中的平衡量，把浓度按 $\mathrm{mol/L}$ 代入。这个温度下 $K_c$ 的数值是多少？`,
        answer: 150,
        unit: '',
        decimals: 0,
        feedback: '把两种气体的平衡量各除以体积，再平方分母中的浓度。分子只有一次方，体积不能全部约掉。',
        hints: [
          String.raw`只看平衡行。体积是 $4.0\ \mathrm L$。`,
          String.raw`$c(\ce{N2O4})=0.060/4.0$，$c(\ce{NO2})=0.040/4.0$，单位均为 $\mathrm{mol/L}$。`,
          String.raw`先算分母，再做除法。$K_c$ 的数值为 $\dfrac{0.015}{0.010^2}$。`,
        ],
        why: String.raw`平衡时 $K_c$ 的数值为 $0.015/0.010^2=150$。同一表达式代入任意时刻的浓度得到 $Q_c$。若 $Q_c<K_c$，此时产物相对偏少，净反应正向进行。若 $Q_c>K_c$，则逆向进行。`,
      },
    ],
  }
  const guide = {
    title: '用总压推算甲醇塔的组成',
    lead: String.raw`在 $2.00\ \mathrm L$ 恒温恒容密闭容器中，起始有 $1.00\ \mathrm{mol}$ 的 $\ce{CO}$、$2.00\ \mathrm{mol}$ 的 $\ce{H2}$ 和 $1.00\ \mathrm{mol}$ 的 $\ce{CH3OH}$。只发生 ${synthesis}，按理想气体处理。`,
    figure: guidance,
    steps: [
      {
        prompt: String.raw`平衡总压为起始总压的 $0.75$ 倍。气体的总物质的量减少了多少摩尔？`,
        answer: 1,
        unit: 'mol',
        decimals: 2,
        feedback: '总压反映三种气体的总量，起始投入的甲醇也要算在内。题目问减少的量。',
        hints: [
          '把三种气体的起始量都加起来。',
          String.raw`由 $pV=nRT$，温度和体积都不变，总压与气体总物质的量成正比。`,
          String.raw`压强剩 $75\%$，总量的减少值为 $4.00\times(1-0.75)$，单位为摩尔。`,
        ],
        why: String.raw`初始总量是 $4.00\ \mathrm{mol}$，平衡总量是 $3.00\ \mathrm{mol}$。压强只给出了总量的变化。单个组分的变化要从反应式中找。`,
      },
      {
        prompt: String.raw`已知气体总量减少 $1.00\ \mathrm{mol}$，求 $\ce{CO}$ 的平衡转化率，填百分数的数值。`,
        answer: 50,
        unit: '%',
        decimals: 0,
        feedback: '总量的减少值来自所有气体。把变化行带符号相加，再算转化率。',
        hints: [
          String.raw`生成一份甲醇，气体从几份变成几份？`,
          String.raw`净生成 $x\ \mathrm{mol}$ 甲醇时，总量的变化为 $(-x-2x+x)\ \mathrm{mol}$。`,
          String.raw`由 $2x=1.00$ 求出一氧化碳的消耗量，再除以起始投入的 $1.00\ \mathrm{mol}$。`,
        ],
        why: String.raw`$x=0.50$，因此 $\ce{CO}$ 的转化率为 $50\%$。平衡时甲醇的量是原有的 $1.00\ \mathrm{mol}$ 加上新生成的 $0.50\ \mathrm{mol}$。`,
      },
      {
        prompt: String.raw`按 $\mathrm{mol/L}$ 代入平衡浓度，求这条反应的 $K_c$ 数值。`,
        answer: 12,
        unit: '',
        decimals: 0,
        feedback: '甲醇的起始量不为零。用每种气体的平衡量除以体积，氢气的浓度需要平方。',
        hints: [
          '先写出产物在分子、两种反应物在分母的浓度式。',
          String.raw`$K_c=\dfrac{c(\ce{CH3OH})}{c(\ce{CO})c^2(\ce{H2})}$。`,
          String.raw`将 $0.75$ 除以 $0.25\times0.50^2$。`,
        ],
        why: String.raw`$K_c$ 数值为 $0.75/(0.25\times 0.50^2)=12$。若直接使用平衡物质的量，结果会少掉体积数值的平方。`,
      },
      {
        prompt: String.raw`同温恒容，在原平衡的基础上同时补入 $0.50\ \mathrm{mol}$ 的 $\ce{CO}$ 和 $2.00\ \mathrm{mol}$ 的 $\ce{CH3OH}$。混匀后，净反应朝哪个方向进行？`,
        options: ['逆向，甲醇净分解', '正向，甲醇净生成', '不移动，补入的两种气体影响抵消'],
        feedback: [
          '补入的反应物和生成物都会影响浓度商。合并计算后，浓度商大于同温平衡常数。',
          '只看一氧化碳增多，会漏掉同时补入的甲醇。两边的浓度都变了。',
          '同时补入反应物和产物，影响未必抵消。要看浓度商是否保持不变。',
        ],
        hints: [
          '把补入量加到各自的原平衡量上，氢气的量在补入瞬间不变。',
          String.raw`温度没变，$K_c$ 不变。用补入瞬间的浓度重新计算 $Q_c$。`,
          String.raw`补入瞬间 $Q_c$ 的数值为 $1.75/(0.50\times0.50^2)$。与 12 比较。`,
        ],
        why: String.raw`补入瞬间 $Q_c$ 数值为 $14$，大于 $K_c$ 的数值 $12$。甲醇相对偏多，随后逆向分解的速率较大，直至 $Q_c$ 回落到 $K_c$。`,
      },
    ],
  }
  islandMissions['C10-2'] = {
    title: '恒温反应塔',
    brief: '调节密闭气室，配出转化率为 80% 的校准气样',
    intro: '风暴过后，塔里的红棕色气体看起来一动不动。查清反应是否还在进行，再为海湾监测仪配一份校准气样。',
    observe,
    operate,
    discover,
    derive,
    guide,
  }
})()
