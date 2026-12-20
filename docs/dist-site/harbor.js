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
  const verify = placementStatus(s)
  if (verify && !v?.passedPaper && !flowResume(s)) return verify.passed ? 7 : 6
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
  if (n === 6) {
    const target = placementStatus(s)?.target
    if (Number.isInteger(target)) return target
  }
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
  const verifying = n === 6 && checkLevels.includes(i) && placementStatus(s)
  if (verifying)
    return (
      '<div class="quest-index" role="group" aria-label="两题验证">' +
      checkLevels
        .map((j, k) =>
          btn(
            (verifying.flags[k] === 1 ? icon('check', 14) : '') + (j ? '02　模型变式' : '01　基础判断'),
            tripWhere(s, 6, j),
            verifying.flags[k] === 1 ? 'clear' : verifying.flags[k] === -1 ? 'retry' : '',
            'aria-pressed="' + (i === j) + '"'
          )
        )
        .join('') +
      '</div>'
    )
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
    const verified = checkFooter(s, n, i, row)
    if (verified && final()) return verified + (q && !won(q) ? correction(q) : '')
    const back = cmd('retry', icon('repeat', 15) + '独立重做', 'text')
    const reveal = cmd('show', '看解法', 'text muted')
    if (row.result === 'wrong')
      return `<div class="quest-response">${cmd('adjust', '再试一次' + icon('undo', 16), 'btn primary')}${hintButton()}${reveal}</div>${verified}`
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
        ${checkBanner(s, n, i) || tripStop(s, n, block)}${missionOrigin(s, block)}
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
        <div class="method-actions">${btn(icon('target', 16) + '练第一步', 'go:exams/' + s.sub + '/first/' + s.id, 'text')}
        ${!complete(s) && !flowOrigin() ? checkEntrance(s) : ''}</div>
        <details class="peer-question"><summary>同伴快判 · 换个条件，还能用吗？${icon('down', 16)}</summary>
        ${peerCard(s)}</details></section>`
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
    return `<div class="challenge-shortcut">${checkEntrance(s)}</div>`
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
// model-coaches.js
'use strict'
// Each row is a decision a learner can make before opening the derivation.
// The five cues are indexed by the original question level, including delayed transfer.
// The seven original studios already have two hand-written hints for each question.
;(() => {
  const topic = (id, first, claim, right, reason, hints) => {
    const s = bySkill[id]
    if (hints.length) {
      const qs = [...s.qs, s.transfer]
      modelCoaches[id] = { first, clues: qs.map((q, i) => [q.hint, hints[i]]) }
    }
    modelCoaches[id].check = { claim, right, reason }
  }
  topic(
    "C01-1",
    "先用化学式列出样品中有几种物质，再从粒子的尺度判断能否分离。物态、透明程度和物质种类要分开记录。",
    "一杯液体肉眼澄清透明，就能断定它是溶液。",
    false,
    "有些胶体肉眼看起来也很澄清。用侧面观察光路等方法，才能进一步判断其中是否有胶体粒子。",
    [
      "若固体和液体能用同一个化学式表示，物态不同会改变物质种类吗？",
      "把每个箭头所需的反应写出来，特别检查该碱性氧化物能否直接和水反应。",
      "把粒径从小到大排好，先划掉第一张膜已经截留的粒子。",
      "画两栏区分袋内与袋外。根据粒子能否透膜判断应从哪里取水检验。",
      "把同一束光分别通过滤液和蒸馏水，从侧面比较光路。",
    ]
  )
  topic(
    "C01-2",
    "先写溶液里实际存在的粒子，标出各自的量。把会反应的离子配对，核对原子数和总电荷，最后约去旁观离子。",
    "同一种酸和碱在不同配比下，净离子方程式可能不同。",
    true,
    "若有分步反应，少量试剂可能只够完成第一步。要先核算各离子的实际消耗量。",
    [
      "若导电离子来自溶质与水的反应，能否据此认定原溶质本身是电解质？",
      "先标沉淀、气体和弱电解质，再看剩余离子中哪些在两侧完全相同。",
      "每沉淀一个镁离子需要两个氢氧根。数滤液中的阳离子时还要计入加入的试剂。",
      "每份氢氧化钡提供两份氢氧根。将中和消耗的份数和硫酸根沉淀的份数分开。",
      "碳酸氢根先与等量氢氧根反应，比较生成的碳酸根和钙离子的量。",
    ]
  )
  topic(
    "C01-3",
    "先把酸碱性、颜色等隐含条件转成粒子限制，再检查沉淀、气体、弱电解质和氧化还原反应。每加一种试剂都标记它引入的离子。",
    "用盐酸酸化水样后，加入硝酸银得到白色沉淀，足以证明原水样有氯离子。",
    false,
    "盐酸本身就引入氯离子。应另取原样，用不引入待测离子的试剂排除干扰后检验。",
    [
      "无色条件可排除哪些常见的有色离子？再把可能反应的阴阳离子两两配对。",
      "由题目给的酸碱条件检查候选离子是否消耗氢离子或氢氧根。",
      "电荷守恒时浓度要乘所带电荷数的绝对值，多价离子不能只算一份。",
      "把盐酸和氯化钡换成相应的硝酸和硝酸盐，逐步分离沉淀后再检验下一种离子。",
      "碳酸根与硫酸根都能排除哪种阳离子？再看试剂是否带入了尚未检验的阴离子。",
    ]
  )
  topic(
    "C01-4",
    "把同一元素在反应前后的化合价用箭头连起来。对每条线，先算一个原子得失几个电子，再乘变价原子的个数。",
    "同一种元素既升价又降价时，转移电子数应把升价和降价的电子数相加。",
    false,
    "升价一端失去的电子正是降价一端得到的电子。按任意一端统计一次即可。",
    [
      "价态升高对应失电子，先看题目问的是被氧化的物质还是氧化剂。",
      "用四个氧原子的化合价总和与整个离子的电荷数求锰的价态，再比较终态。",
      "一个氯原子由零价变为 −1 价，另一路变为 +5 价。先配平得失电子数。",
      "先算两个铬原子共需多少电子。有效还原剂用量等于投入量乘有效比例。",
      "氧气中每个氧原子从 −1 价升至零价。每个氧气分子有几个这样的原子？",
    ]
  )
  topic(
    "C02-1",
    "把同一份碳先后可能变成的粒子画成一条链。遇到滴加酸或通入二氧化碳，先找恰好完成第一步的量。",
    "向碳酸钠溶液中缓慢滴加少量稀盐酸并充分搅拌，开始阶段可以没有明显气泡。",
    true,
    "碳酸根先结合一个氢离子生成碳酸氢根。再继续加酸才会大量放出二氧化碳。",
    [
      "反应现场先生成了什么气体和什么碱？再看溶液中的离子与碱能否共存。",
      "先算反应前后氧原子相差几个，再把差额配成氧气分子。",
      "扣除第一步消耗的酸，把余酸量与此时碳酸氢根的总量作比较。",
      "每两份碳酸氢钠受热放出一份水和一份二氧化碳，先由失重反推原料量。",
      "每摩尔碳酸钠含两摩尔钠，每摩尔碳酸氢钠只含一摩尔。解出配比后再算分解放气。",
    ]
  )
  topic(
    "C02-2",
    "先写氯水里的平衡和各含氯粒子的价态。判断漂白看有效成分，算消毒能力看变价的氯能得到多少电子。",
    "新制氯水使有色布条褪色，说明盐酸本身就有漂白性。",
    false,
    "稀盐酸能改变某些指示剂的颜色，氯水的氧化漂白主要来自次氯酸。可用酸度相近的稀盐酸作对照。",
    [
      "比较只含盐酸的溶液里有没有同样的氧化性粒子。",
      "次氯酸见光分解后，继续留下的酸和消失的漂白成分分别是什么？",
      "一个 +1 价的氯变为 −1 价能得到多少电子？再与两个碘离子生成碘分子比较。",
      "由电子量换算出次氯酸根浓度，再从总氯浓度中扣除。两份样品体积不同。",
      "每生成一份氧气消耗两份次氯酸根。剩余部分的得电子量要与亚铁离子的失电子量相等。",
    ]
  )
  topic(
    "C02-3",
    "圈定要数的是分子、原子、离子还是电子。先把一份化学式中含有的目标粒子个数写在旁边，再乘物质的量。",
    "相同物质的量的普通水和重水，所含电子总数相同。",
    true,
    "用氘替代氕改变中子数，核电荷数不变。中性分子中电子数不变，相同物质的量又保证分子数相同。",
    [
      "括号外的下标要乘进括号内的每一项，再把各部分氧原子相加。",
      "先把每种原子的质子数乘原子个数，再乘分子数。",
      "分别把氧原子和分子作为计数对象，两种统计中每个组分的系数是否相同？",
      "水合物和无水物都含铜。先由水量判断有多少水合物，再用总量作差。",
      "等质量样品要先分别除以各自的摩尔质量，不能直接认为分子数相等。",
    ]
  )
  topic(
    "C02-4",
    "在题旁写下温度、压强和各物质的状态。先求总物质的量，再用质量或某组分守恒拆开混合物。",
    "任何气体只要有一摩尔，体积就一定是 22.4 L。",
    false,
    "气体体积受温度和压强影响。常用的约 22.4 L/mol 有相应的标准状况限制。",
    [
      "逐一检查温压条件，再看题中物质在该条件下是不是气体。",
      "由 $n=V/V_m$ 求物质的量，再检查题目计数对象。",
      "每将一摩尔 CO 换成一摩尔 CO₂，总质量增加多少而总物质的量不变？",
      "分别以一体积甲烷和一体积氢气为基准，算出连同氧气一起消耗、除水后净减少的气体体积。",
      "平均摩尔质量等于两组分摩尔质量按物质的量分数加权所得的平均值。",
    ]
  )
  topic(
    "C02-5",
    "先确定容量瓶规格，由最终体积和浓度反推溶质的量。分析误差时分别标出进入瓶中的溶质和最终溶液体积。",
    "用蒸馏水洗净的容量瓶内壁留有少量水，正确转移并定容后，浓度可不受影响。",
    true,
    "残水已算进最终定容体积，没有带走溶质。若残水留在用来量取原液的器具中，后果就要另作分析。",
    [
      "定容前是否冷却到规定温度？烧杯和玻璃棒上的溶质是否全部洗入？",
      "将容量瓶的毫升数换成升，用 $m=cVM$ 求称量质量。",
      "用所需溶质质量除以原液质量分数得到原液质量，再除以原液密度。",
      "未转移完全影响 n，液面越过刻度线影响 V。先只改一个量再看浓度。",
      "浓溶液多出的溶质量等于稀溶液缺少的溶质量，列浓度差与取用体积的乘积。",
    ]
  )
  topic(
    "C03-1",
    "先在每种含铁粒子旁标出铁的化合价。若要检验不同价态，先留原样，再标明氧化剂或还原剂加入的顺序。",
    "先将样品中所有二价铁氧化，再检出三价铁，就能证明原液里一定有三价铁。",
    false,
    "三价铁可能由二价铁氧化产生。先检验原液，才能区分原有的粒子和新生成的粒子。",
    [
      "沉淀接触空气变色时，铁的化合价还和刚沉淀时相同吗？",
      "还原剂最终的价态决定每摩尔能交出多少电子。",
      "把原来的亚铁离子、由三价铁还原生成的亚铁离子和另一来源分列。",
      "保留一份未经氧化处理的样品，先确认原有的铁离子是否会干扰后一步。",
      "列出两种价态铁的正电荷总量，再与负电荷总量配平。",
    ]
  )
  topic(
    "C03-2",
    "先列出每种金属在指定条件下是否反应、每摩尔转移多少电子。把气体体积、增重和残渣分别对应到参与的组分。",
    "合金的强度和耐腐蚀性一定都介于组成它的纯金属之间。",
    false,
    "组成和结构改变都可能改变性能。选材时仍应逐项比较实测数据和使用要求。",
    [
      "先删去强度不够的，再看其余样品的腐蚀深度是否超过上限。",
      "与稀盐酸反应前后都留在残渣中的金属，对生成氢气的量有无贡献？",
      "每生成一摩尔氢气要得到两摩尔电子，用金属化合价变化表示失电子总量。",
      "由酸、碱两组放氢量之差求铁，碱组单独求铝。用原质量减去这两者。",
      "增重只来自结合的氧。按氧化铜中铜和氧原子之比求铜，再求另一组分。",
    ]
  )
  topic(
    "C04-1",
    "给每个粒子列三栏，依次填质子数、中子数和电子数。先读核符号左边两个数，再处理右上角的离子电荷。",
    "两个原子质子数相同而中子数不同，它们可以属于同一种元素。",
    true,
    "质子数决定元素种类。中子数不同时，这是同一元素的不同核素。",
    [
      "若左下角相同，左上角的差值会落在哪一种核内粒子上？",
      "先求中性原子电子数，阴离子再加上得到的电子数。",
      "把每个核素的相对原子质量乘以对应的原子个数分数再求和。",
      "从两个位置中任选一个放较轻核素。混合搭配有几种排放方式？",
      "电荷数等于质子数减电子数。换核素时保留质子数，重新计算中子数。",
    ]
  )
  topic(
    "C04-2",
    "把题给的电子层数、离子电荷和化合价写在周期表相应位置。先用最强限制锁定一个元素，再向同周期或同主族推。",
    "同周期两元素的任意含氧酸中，酸性较强的那种所含中心元素的非金属性一定更强。",
    false,
    "比较非金属性时应看最高价氧化物对应水化物的酸性。中心元素价态不同也会影响酸性。",
    [
      "同一周期的主族原子电子层数相同，核电荷增大时外层电子被拉向哪边？",
      "等电子离子中，核电荷数越大，对同一电子层的吸引越强。",
      "先标中心元素的化合价，再圈出能代表最高价氧化物对应水化物的选项。",
      "先确定由哪些离子组成，再检查生成的氢氧化物能否在过量强碱中继续反应。",
      "设氧为 −2 价，由化学式反推 X、Y 的价态，结合第三周期各主族的最高正价核对。",
    ]
  )
  topic(
    "C04-3",
    "把物质拆成构成微粒，区分微粒内部和微粒之间的作用。画出变化前后仍然保留的原子团，再圈出真正断开或形成的键。",
    "一种离子化合物的内部也可能含共价键。",
    true,
    "例如氯化铵中，铵根与氯离子之间有离子键，铵根中的氮氢键是共价键。",
    [
      "先把带电原子团作为一个整体，再看这个整体内部如何结合。",
      "若汽化后仍是同一种分子，判断克服的是分子间作用力还是分子内的键。",
      "每条单键有一对共用电子。把总键数换成电子个数时还要乘二。",
      "先假设全为氧化钠。每换成一份过氧化钠就多一个氧原子，并多一条氧氧单键。",
      "用离子晶体作起点，再检查反应产物中是否有原来没有的共用电子对。",
    ]
  )
  topic(
    "C05-1",
    "先沿硫元素标价态，再圈出可能干扰检验的物质。想一想，检验试剂会不会改变原样？",
    "能使有色溶液褪色，说明二氧化硫一定在漂白。",
    false,
    "若二氧化硫使酸性高锰酸钾溶液褪色，锰的化合价降低，硫的化合价升高，体现的是还原性。",
    [
      "找褪色前后化合价发生变化的粒子。如果硫从 +4 价升到 +6 价，它失去了什么？",
      "从投入量中先扣掉未转化的 20%。每个三氧化硫分子中有几个硫原子？",
      "每形成 2 mol 硫酸钙只需补进 1 mol 氧气。把 68 kg 先换算为克。",
      "稀硝酸能把亚硫酸根氧化。换成不会氧化它的酸，等气泡消失后再加钡盐。",
      "把三瓶试剂分工。第一瓶除去还原性气体，第二瓶专门检查第一瓶有没有除尽。",
    ]
  )
  topic(
    "C05-2",
    "分两本账。先数变价的氮得到多少电子，再数硝酸盐和气体中一共有多少氮。",
    "铜与稀硝酸反应，消耗的硝酸全部变成一氧化氮。",
    false,
    "硝酸中的一部分氮降到 +2 价，另一部分仍是硝酸根中的 +5 价。铜离子需要相应的硝酸根。",
    [
      "中性氧化物各原子化合价之和为零。看清一个分子中有几个氮原子。",
      "一个铜原子失 2 个电子。氮从 +5 价降到 +2 价，先求电子总量再分给氮。",
      "两种气体每摩尔分别得到 3 mol、1 mol 电子。铜的量求出后，每摩尔铜还要配多少摩尔硝酸根？",
      "每份 NO、NO₂ 中的氮分别失 3 份、1 份电子。每份氧气能接收 4 份电子。",
      "第一次吸收后先留出 NO。算出氧气消耗了多少 NO，再把新生成的 NO₂ 中有三分之一折回 NO。",
    ]
  )
  topic(
    "C05-3",
    "把气体溶解、溶液中的反应、外界观察到的现象分三步写清。量的计算从铵根数目出发。",
    "喷泉实验里，水柱上升和酚酞变红需要分别解释。",
    true,
    "氨气迅速溶于水使瓶内压强减小，大气压把水压入瓶内。氨水呈碱性使酚酞变红。",
    [
      "想想氨气接触干燥试纸时，形成含氢氧根离子的溶液还缺什么。",
      "浓硫酸会吸收氨。收集时再比较氨与空气的密度，想想瓶口应朝哪边。",
      "把化学式中铵根的个数乘盐的物质的量。每消耗一个铵根可放出几个氨分子？",
      "浓度用 mol/L、体积用 mL，相乘恰好是 mmol。两份数据相减后再除以 24。",
      "氨溶解后，混入的空气仍占据烧瓶。比较有、无空气时形成的压强差。",
    ]
  )
  topic(
    "C05-4",
    "圈出材料中的硅以单质、二氧化硅还是硅酸盐存在。配方换算只追踪不会逸出的元素。",
    "玻璃和芯片都含硅，所以二者的主要成分都是硅单质。",
    false,
    "常见芯片用高纯晶体硅。普通玻璃中硅以化合态存在，化学性质不能照搬。",
    [
      "芯片需要半导体。光导纤维常用的透明氧化物是否也具有这种用途？",
      "若磨口处生成有黏性的硅酸钠，瓶塞还能轻松打开吗？",
      "每份氧化铝带两个铝。分别把钙、铝、硅的个数除以相应氧化物中的原子数。",
      "原料中的硅先经历第一步损失，剩下的才是第二步的起点。别把两次损失率直接相加。",
      "每份成品的式量按 62＋56＋6×60 算。再配出每份成品对应的二氧化碳份数。",
    ]
  )
  topic(
    "C06-1",
    "先写反应的计量数。画出断键吸热、成键放热两个方向，最后看题目问焓变还是放出的热量。",
    "反应开始前需要点燃，说明整个反应吸热。",
    false,
    "点燃只说明启动反应需要跨过能量障碍。放热还是吸热要看相同条件下始末状态的焓差。",
    [
      "从能量图上遮住最高点。产物的平台比起点高还是低？",
      "把反应物一侧写成 945＋3×436，生成物一侧按两个氨分子的全部 N—H 键计。",
      "溶液吸热用总质量乘比热容和升温值。把焦耳换成千焦后再除以参加反应的酸的量。",
      "若有热散到空气中，测得的温升偏小。再区分放热量的大小与负的焓变数值。",
      "设一摩尔 H—Br 的键能为 x。成键要算两摩尔，成键放热比 436＋193 多 103。",
    ]
  )
  topic(
    "C06-2",
    "",
    "锌铜原电池放电时，电子可以穿过盐桥从锌片走到铜片。",
    false,
    "导线中移动的是电子，盐桥中移动的是离子。锌失电子后溶液里增加了锌离子，需要阴离子迁入来维持电中性。",
    []
  )
  topic(
    "C06-3",
    "先问曲线的斜率表示什么，再问终点由谁决定。判平衡要找反应进行时确实会变的量。",
    "反应达到动态平衡后，反应物的分子仍可转化成生成物。",
    true,
    "正逆反应仍在进行。取相同时间，看同一种物质生成和消耗的量，两者相等。",
    [
      "设一分钟内正反应消耗了 10 个分子，逆反应补回 10 个。数目怎样变？",
      "按化学方程式，每消耗 3 份氢气生成 2 份氨。浓度变化量除以同一段时间。",
      "把每条曲线分成起步和平台两处看。颗粒大小改变了接触面积，有没有改变碳酸钙总量？",
      "按反应物与生成物的气体系数之差，先把总量变化换成反应掉的氮气量。",
      "恒容密闭时总质量始终不变。再看二氧化氮的浓度能否在净反应进行时保持不变。",
    ]
  )
  topic(
    "C07-1",
    "先画碳骨架。在发生变化的键上做记号，再用碳、氢原子总数检查。",
    "乙烯加聚时每个乙烯分子都要先失去两个氢。",
    false,
    "加聚时双键中的一条键打开，碳原子和相邻链节相连。每个链节仍含两个碳和四个氢。",
    [
      "看有没有一个氢被别的原子替换，还是双键两端各接上了新原子。",
      "把一个端点向链内移动造支链。反过来数时所得的结构不要重复计数。",
      "一个链节的相对质量仍是 28。把一条链的平均相对分子质量除以它。",
      "假设全是甲烷，先算会得到多少二氧化碳。换入 1 mL 乙烯会多出多少？",
      "用 $2n+2=12$ 定碳数。尝试把几个相同的甲基排在中心碳周围，再按 $x+y/4$ 算每摩尔烃的耗氧量。",
    ]
  )
  topic(
    "C07-2",
    "先圈出羟基和羧基。看题中是酸性、氧化还是酯化在起作用，再写出对应的物质的量比。",
    "乙酸和乙醇都能与钠反应，单看有没有气泡难以区分它们。",
    true,
    "二者都能和钠反应生成氢气。碳酸氢钠溶液可以把羧基的酸性区别出来。",
    [
      "试剂要能对羧基和醇羟基给出不同现象。对比钠和碳酸氢钠。",
      "乙醇失去两个氢后变成乙醛。把这两个氢与来自氧气的氧组合起来。",
      "乙酸能被中和，乙醇能溶于水。再想一想饱和盐溶液对酯的溶解有什么影响。",
      "12.0÷60 得到的是投料量，乘 0.75 才是参与反应的量。分离后保留几成？",
      "每摩尔乙酸能放出一摩尔二氧化碳。先求乙酸的质量，再从混合物质量中扣去。",
    ]
  )
  topic(
    "C07-3",
    "把水解前、后分两列。每次检验都写清取的是哪份样品、检验什么、观察到什么。",
    "淀粉水解液中检出了还原性产物，就能说明淀粉已经水解完全。",
    false,
    "水解刚开始就可能出现还原性产物。还要另取样品，用碘液检查是否有淀粉剩余。",
    [
      "想一想葡萄糖能否继续水解为更简单的糖，淀粉又能否做到。",
      "蛋白质变性时空间结构改变。若说发生了水解，要指出连接单元的哪种键断开了。",
      "显蓝意味着还有原料，砖红色沉淀意味着已有还原性产物。两条证据要同时成立。",
      "按淀粉链节和葡萄糖 162∶180 的质量比求理论值，再结合实际转化比例。",
      "先排除遇碘会变蓝的样品，再排除水解前就有还原性的样品。检验水解产物前要先中和余酸，再调至碱性。",
    ]
  )
  topic(
    "C08-1",
    "沿滤液画一条线。每加一次过量试剂，就在旁边记下消失的离子和新引入的离子。",
    "除去硫酸根后，过量除杂试剂中的钡离子也会成为杂质。",
    true,
    "氯化钡沉淀硫酸根后，剩余钡离子仍在溶液中。后加的碳酸钠可同时处理钙离子和钡离子。",
    [
      "查一查两种氢氧化物的溶解性差别，谁更容易先达到沉淀条件？",
      "假如把氯化钡放在最后一步，过量的钡离子靠过滤能除去吗？",
      "剩余碳酸根的量是 8−(5−3)−4，单位 mmol。每个碳酸根变成气体需要几个氢离子？",
      "先确定哪一步过滤后才可以加盐酸。若沉淀未分离，酸会让哪些离子回到滤液中？",
      "6 mmol 气体来自等量碳酸钙。从总耗酸量中减去它消耗的酸，再看一个氢氧化镁要几个氢离子。",
    ]
  )
  topic(
    "C08-2",
    "选一个贯穿流程的元素写质量去向。正向计算乘回收率，倒推原料需求时逆向逐步除。",
    "两步回收率各为 90%，总回收率还是 90%。",
    false,
    "想象开始有 100 份，第一步留下 90 份。第二步只能从这 90 份里再回收九成。",
    [
      "分馏时利用沸点差。裂化前后，长链分子中的碳碳键有没有断裂？",
      "把金属按活动性排序。较活泼金属的离子在水溶液中能否先于水中的氢被还原？",
      "先乘矿石品位和 112/160 得到铁元素的质量。进入生铁的铁只占生铁总质量的 96%。",
      "给第一次未提取的部分再乘回流比例。它才是第二次能够处理的上限。",
      "把 90 kg 依次除以分离回收率、浸取率和矿石含铜率。最后和现有库存比较。",
    ]
  )
  topic(
    "C08-3",
    "先把各项数据都换成生产同样多产品时的数值。再看题目统计的排放包括哪些环节。",
    "某厂把排出的废水稀释一倍，排出的污染物质量就会减半。",
    false,
    "若只加水，浓度下降的同时总体积增大。两者相乘，污染物的质量并没有减少。",
    [
      "看降雨能否冲走肥料，再想表面撒施和深施时氨逸出的难易。",
      "只把目标产物的计量质量放在分子上。若所有原子都进入它，分子和分母应有什么关系？",
      "56 t 氧化钙对应 44 t 工艺二氧化碳。先算其中没有捕集的部分，最后加燃料排放。",
      "甲的两项数据都除以 2，乙都除以 3。如果两项优劣相反，还要了解电源或废水中污染物的情况。",
      "先把流量和浓度的体积单位对齐。比较相同时段内的质量，别漏掉排放时间。",
    ]
  )
  topic(
    "C09-1",
    "在能量图上从每个谷底画两条竖线。一条到下一个峰顶表示这一步的活化能，另一条到下一个谷底表示这一步的能量变化。",
    "两步反应中，图上最高的峰一定对应更大的正向活化能。",
    false,
    "起点也有高低。若第一步从 0 升到 50，第二步从 −40 升到 30，两步的高度差分别是 50 和 70。",
    [
      "催化剂可以改变峰顶。再检查起始物和最终产物的状态是否改变。",
      "从正向的峰高差里减去逆向的峰高差。消去同一峰顶后，剩下哪两个能量？",
      "生成两份 HCl 时才断一份氢氢键和一份氯氯键。如果只要一份 HCl，热量也要跟着改。",
      "第二步从 −30 起步，峰顶是 42。写成带括号的减法，再和第一步比较。",
      "设一摩尔 N—H 的平均键能为 E。把 946＋3×436 减去 2×3×E，与带正负号的焓变相等。",
    ]
  )
  topic(
    "C09-2",
    "抄下目标反应，标好每个物质的状态和系数。优先找只在一个已知反应中出现的物质。",
    "生成同样多水，写成气态或液态都不影响反应焓变。",
    false,
    "液态水变成水蒸气还要吸热。把汽化这一步加到原式中，才能比较相同终态。",
    [
      "先看目标物在等号哪边，再把已知反应的计量数调成目标数。焓变跟着改两次。",
      "把水的汽化写成液态水在左的反应，与燃烧式相加时检查哪种水会消去。",
      "让一氧化碳出现在生成物一侧。将它的燃烧式反向后，系数还要乘几？",
      "先把两边都假想燃烧到二氧化碳和液态水，再补上目标式所需的水的相变。",
      "写出两种碳燃烧的反应式，让两边的二氧化碳抵消。最后检查石墨是否在左边。",
    ]
  )
  topic(
    "C09-3",
    "先列出放热和吸热的对象。给溶液、量热杯分别算吸热量，再按实际反应的物质的量折算。",
    "放热实验中若漏算杯子吸收的热，算得的负焓变会更靠近零。",
    true,
    "测到的温升相同，少算了杯子吸热，反推的放热量就偏小。加上负号后，焓变的数值偏大。",
    [
      "把真实情况举成 −57，少记 2 个单位的热量会得到哪个数？",
      "用溶液的总质量乘 4.2 再乘温升，所得单位是 J。题目要 kJ 还是 J？",
      "把酸和碱的物质的量都写出，0.025 mol 与 0.030 mol 哪个决定生成水的量？",
      "溶液的热容是质量乘比热容。加上杯子的热容后，再乘温升求吸热量。",
      "940 J 除以 2.0 ℃ 得到第一次的总热容。减去第一次溶液的热容，留下杯子的部分供第二次使用。",
    ]
  )
  topic(
    "C10-1",
    "对照实验先圈出唯一想改变的因素。算速率时写清用哪种物质、哪段时间、容器有多大。",
    "两组实验加入同样多的反应物，起始浓度就相同。",
    false,
    "若一组加了水，混合后的总体积不同。即使物质的量相等，参与比较的浓度也可能不同。",
    [
      "消耗 3 份氢气才生成 2 份氨。从氢气表示的速率换到氨，乘哪个比值？",
      "先用 0.80−0.50 表示消耗量，除以 2 L，再除以用时。",
      "一次只看一个浓度翻倍的两组数据。速率翻四倍对应几次方？另一个变量同样处理。",
      "逐项比较两杯的最终体积。补等量水后，再检查温度和催化剂以外的条件。",
      "气体总浓度先增加了 0.80×0.30。对照方程式，气体每多一份，原料消耗几份？",
    ]
  )
  topic(
    "C10-2",
    "",
    "恒温下，用催化剂使一个可逆反应更早达到平衡，平衡常数仍可保持不变。",
    true,
    "催化剂同时加快正、逆反应。平衡时各物质的相对含量由热力学条件决定，温度不变时，同一反应的平衡常数不变。",
    []
  )
  topic(
    "C10-3",
    "把平衡前后和改变条件的瞬间分开。先按物质的量与体积的比值算各分压，再比较 $Q_p$ 和 $K_p$。",
    "理想气体在恒温恒容下加入不参加反应的气体，总压增大，原有反应气体的分压不变。",
    true,
    "某气体的分压等于它独自占据同一容器时的压强。它的物质的量、温度、体积都未改变。",
    [
      "把总压写成所有分压之和。加入惰性气体，增加的是哪一项？",
      "总压分别乘 A、B 的摩尔分数，再按反应系数把 B 的分压平方。",
      "若每种分压都减半，平方项变成四分之一。把新旧反应商相除。",
      "起始 A 取 1 mol，转化率为 $\\alpha$ 时总量为 $1+\\alpha$ mol。两次各算分压，再让两个平衡常数相等。",
      "先只压缩，给每种气体都乘同一个倍数。随后把额外加入的量仅计入对应物质。",
    ]
  )
  topic(
    "C10-4",
    "把两问分开。反应往哪边进行，看温度与热力学条件。规定时间能生成多少，还要看速率。",
    "平衡常数更大，反应一定更快。",
    false,
    "平衡常数告诉我们平衡时各物质的相对含量。加催化剂可以缩短达到平衡的时间，同温下平衡常数不变。",
    [
      "升温时，消耗热量的方向更有利。判断这个方向是正向还是逆向，再看生成物比例。",
      "临界温度满足 $\\Delta H-T\\Delta S=0$。把焓变乘 1000 换成 J/mol，再用开尔文算。",
      "同一时刻的转化率更高，可以比较这一段的平均速率。题中是否有证据表明两组都已平衡？",
      "逐温度比较规定时间的实际产量，再用与平衡上限的差距解释低温下的限制。",
      "升温后常数减小，哪边在吸热？若还要比较快慢，需要同一时段的什么数据？",
    ]
  )
  topic(
    "C11-1",
    "先区分三个量。溶液里共有多少酸、其中多少已经电离、游离的氢离子分散在多大体积里。",
    "加水促进弱酸电离，所以氢离子浓度升高。",
    false,
    "以一元弱酸为例，稀释后电离的分数增大，但氢离子数增长赶不上体积增大，氢离子浓度下降。",
    [
      "想象把同一杯酸分散到更多水中。离子和未电离分子都被稀释了，恒温下电离常数会变吗？",
      "把 pH 换成氢离子浓度。忽略水贡献时，这也就是已电离的酸的浓度，除以总浓度即可。",
      "由 $K_a=c(\\mathrm H^+)c(\\mathrm A^-)/c(\\mathrm{HA})$ 移项，检查酸根应留在分子还是分母。",
      "先把盐酸按体积倍数稀释。弱酸还会继续电离，比较稀释后谁补充了新的氢离子。",
      "pH 增加 1 表示浓度降至十分之一。把浓度倍数乘体积倍数，才是物质的量之比。",
    ]
  )
  topic(
    "C11-2",
    "先写离子能从水里得到或给出什么。多元酸的酸式根要把电离和水解两条路都写出。",
    "水温改变后，中性溶液的 pH 可能小于 7。",
    true,
    "中性只要求氢离子与氢氧根的浓度相等。若水的离子积大于十的负十四次方，两种浓度都会大于十的负七次方 mol/L。",
    [
      "设中性时两种离子浓度都是 x，那么 $x^2=K_w$。先开方，再取负对数。",
      "两式相加消去 HA 和 A⁻。反应式相加，平衡常数要相乘。",
      "弱酸越难放出质子，它的酸根结合质子的倾向越强。把这个关系应用到两种盐。",
      "HA⁻ 失去质子看第二级电离，得到质子变回 H₂A 时，对应的水解常数用哪一级电离常数求？",
      "先由 pH 和水的离子积求氢氧根浓度。每水解一个酸根同时产生一个 HA，再代入水解常数。",
    ]
  )
  topic(
    "C11-3",
    "先在每种粒子下写两行。上行写电荷数，下行写所追踪的原子或基团数。两行分开求和。",
    "列物料守恒时，中性分子不带电就可以忽略。",
    false,
    "物料守恒数的是元素或相同基团。碳酸分子不带电，但仍含一个碳，必须计入总碳量。",
    [
      "只看右上角的电荷数。一个碳酸根需要几个一价阳离子来抵消电荷？",
      "按原来的碳酸氢钠，每个钠对应一个碳。把碳酸、碳酸氢根和碳酸根都算一遍。",
      "把电荷守恒移项成 $c(\\mathrm A^-)-c(\\mathrm{Na}^+)=c(\\mathrm H^+)-c(\\mathrm{OH}^-)$。先定右边的正负。",
      "从 A²⁻ 出发生成 HA⁻ 要接一个质子，生成 H₂A 要接两个。把这些数与水产生的氢氧根联系起来。",
      "先将 2.00 mmol 除以 50.00 mL 求总浓度。减去已知的含 A 粒子后，别忘了按价数计算电荷。",
    ]
  )
  topic(
    "C11-4",
    "在横轴标出加入试剂的量。对每个点先算反应后谁剩余、生成了什么，再讨论电离或水解。",
    "酸碱滴定的化学计量点就是 pH 恰好等于 7 的点。",
    false,
    "计量点由反应的物质的量比决定。例如醋酸被氢氧化钠恰好中和时生成的醋酸钠能水解，常温下溶液呈碱性。",
    [
      "在刚好中和时只留下盐。它的哪一种离子会从水中得到质子？",
      "异常读数不要混入平均。按计量比，用标准液浓度乘有效平均体积，再除以待测液体积。",
      "2 mmol 弱酸被中和了 1 mmol。生成的酸根和剩余的酸的浓度比接近多少？",
      "先把净剩的碱除以混合后的总体积。若有液滴悬在滴定管尖端，读数与进入瓶内的体积谁大？",
      "两个计量点之间只发生第二步中和。从第二个读数减去第一个，用这段耗碱量反推原酸的量。",
    ]
  )
  topic(
    "C11-5",
    "把题目要求改写为离子浓度的界限。除尽杂质用允许残留的浓度，保护目标离子用刚开始沉淀时的浓度。",
    "比较任意两种难溶盐，溶度积更小的盐摩尔溶解度一定更小。",
    false,
    "先看溶解时的离子个数。AB 型的溶度积是 $s^2$，AB₂ 型是 $4s^3$，不能跨类型直接比数值。",
    [
      "把两种离子的实际浓度相乘。只有离子积超过溶度积，才有析出沉淀的趋势。",
      "设溶解度为 s，金属离子浓度为 s，氢氧根浓度为 2s。写幂时连系数 2 一起平方。",
      "混合后先比较 0.010 和 0.020。近似用过量氯离子的剩余浓度去除溶度积。",
      "除铁要求氢氧根达到下限，另一种金属不沉淀要求不超过上限。两个范围取公共部分。",
      "从 AgCl 刚开始析出时的氯离子浓度算银离子浓度，再代回 AgBr 的溶度积。",
    ]
  )
  topic(
    "C12-1",
    "先标明放电时谁失电子，再按酸性或碱性补足氢、氧。最后把两个电极反应相加检查。",
    "原电池的正极材料一定参加反应，并且自身得到电子。",
    false,
    "惰性电极可以只提供导电表面。溶液中的氧化剂也能在这个表面得到电子。",
    [
      "找到进入溶液成为离子的金属。它放出的电子沿哪条路走？",
      "氢气失去两个电子。碱性溶液中，把氢氧根放到反应物一边，用水配平。",
      "甲醇中的碳从 −2 价到 +4 价。将失去的电子总量除以一摩尔氧气得到的电子量。",
      "先让正极与总式里的氧气系数相同。用总反应减去正极反应，检查两边的电荷。",
      "把铈和铁的价态变化各写一行。每个离子改变一价，电子数如何配对？",
    ]
  )
  topic(
    "C12-2",
    "把放电时的两极和跨膜离子画出来。反向充电时让反应倒转，再用每个区域的电荷变化检查迁移方向。",
    "通过 1 mol 电子时，若只靠钙离子跨膜传递电荷，迁移的钙离子为 0.5 mol。",
    true,
    "一个钙离子带两个单位正电荷。膜两侧需要补偿的电荷量，等于电子传递的电荷量。",
    [
      "原来发生还原的位置，充电时要发生氧化。回想电解池中哪一极发生氧化。",
      "先数 0.60 mol 电子带的电荷。每个钙离子能补偿两份，需要把总份数怎样换算？",
      "写出氢气变成氢离子和电子的半反应。另一侧生成水需要氢离子，箭头该朝哪边？",
      "放电时锂从石墨脱出进入磷酸铁。充电时从哪边脱出、嵌到哪边？",
      "锌失两个电子变为锌离子。先算增加的正电荷，再按跨膜离子的价数把它换算成质量。",
    ]
  )
  topic(
    "C12-3",
    "在串联电路中先记一笔总电量。分到每个电极后，再按主、副反应拆分电子的去向。",
    "阴极析铜的电流效率是 80%，所以通过阳极的电量也只有总量的 80%。",
    false,
    "两极通过的总电量相同。阴极还有部分电量用于别的还原反应，要分开计算。",
    [
      "若用铜作阳极，铜原子本身可以失电子。再找溶液里谁能在阴极得到电子。",
      "3.2 g 铜先除以 64 g/mol。由铜离子得电子变成铜的价态变化，换成电子的量。",
      "甲中一摩尔银对应一摩尔电子。乙中铜对应的电子量除以甲给出的总量，才是效率。",
      "先算 19300÷96500，再扣去 2×5.12÷64。余下的电子才分给另一条阴极反应。",
      "2.95 g 镍除以 59 g/mol 后乘得电子数。输入量应比有效量大，效率用乘法还是除法？",
    ]
  )
  topic(
    "C12-4",
    "先看电解质接触了哪些金属和哪些富氧区域。画电子箭头，找出铁有没有失去电子。",
    "镀层一旦划破，不论镀锌还是镀锡，铁都会以相同的速度被腐蚀。",
    false,
    "锌比铁活泼，镀层破损时锌优先氧化。锡比铁难失电子，破损处的铁反而易被氧化。",
    [
      "铁与铜接触并处在潮湿空气中时，氧可以在较难失电子的铜表面得到电子。",
      "要让铁管持续得到电子，就要从电源接入提供电子的一端。",
      "按铁生成亚铁离子计算，一摩尔铁失两摩尔电子。还原一摩尔氧气需要几摩尔电子？",
      "把镀层、铁分别排在活动性顺序中。在每对金属里圈出优先失电子的一种。",
      "水滴边缘更易接触氧。氧在中性水中得到电子生成氢氧根，先判断哪里的 pH 升高。",
    ]
  )
  topic(
    "C13-1",
    "从原子序数算电子总数。先画中性原子的轨道，再按离子电荷增减电子，最后数单独占轨道的电子。",
    "铁原子排布时先填 4s 轨道，所以形成阳离子时一定先失去 3d 电子。",
    false,
    "填充顺序不能直接倒过来用。铁原子先失最外层的两个 4s 电子形成亚铁离子，继续失电子才涉及 3d 轨道。",
    [
      "把三个 2p 轨道画成并排的空格。每格先放一个同向箭头再配对。",
      "在 $[\\mathrm{Ar}]3d^6 4s^2$ 中先划去最外层两个电子，再把其余电子分到五个 d 轨道。",
      "铬和铜都只有一个 4s 电子。把半充满和全充满的 3d 轨道画开，比较各有几个孤立箭头。",
      "三价阳离子比中性原子少 3 个电子。先用 18＋5＋3 找原子序数。",
      "第三层先放满 3s 和 3p，剩下的进 3d。形成二价阳离子后再数有没有成对。",
    ]
  )
  topic(
    "C13-2",
    "先用电子层和价电子定位元素。比较第一电离能前，检查失去的是哪一个轨道中的电子。",
    "沿同一周期从左向右，第一电离能逐个升高。",
    false,
    "总体趋于升高，局部会下降。例如铝失去 3p 电子比镁失去 3s 电子容易，铝的第一电离能较低。",
    [
      "向同一主族下方走时，内层多了一层电子。外层电子离核更近还是更远？",
      "把相邻两次电离能比较。第三级突增，说明前面已有几个电子较容易移走？",
      "先把镁、铝、硅的 3s 和 3p 分开写。接着只在移走同一能级电子的元素间比较核电荷。",
      "给三个 p 轨道分别填入 3、4、5 个电子。刚出现电子成对时，排斥会使其中一个更容易离开。",
      "磷的三个 3p 轨道各有一个电子。与相邻元素比较时，谁多出了一对同轨道电子？",
    ]
  )
  topic(
    "C14-1",
    "先定中心原子，再数周围有几个成键方向、几对孤电子。判断分子形状时只看原子的位置。",
    "氨分子和铵根中氮原子的杂化方式相同，粒子的空间结构仍然不同。",
    true,
    "两者的氮都有四个电子域。氨有一个位置被孤电子对占据，铵根的四个位置都连着氢原子。",
    [
      "同一个双键只通向一个氧原子。把碳两侧的成键方向尽量分开。",
      "把四个位置都摆好后，分别遮住氮上的一个、氧上的两个孤电子对，再看原子轮廓。",
      "比较 SO₃ 和亚硫酸根的价电子总数。多出的两个电子给中心原子增加了什么？",
      "先按四个电子域定杂化，再看第四个方向是孤电子对还是一条 N—H 键。",
      "把甲醛碳原子连向两个氢和一个氧的方向都描出来。双键中的 π 键会多占一个方向吗？",
    ]
  )
  topic(
    "C14-2",
    "先数相连的原子对。每对贡献一条 σ 键，剩下的重键部分计入 π 键。找手性碳要逐支比较四个基团。",
    "一个饱和碳只要连着四条单键，就是手性碳。",
    false,
    "还要检查四个取代基是否互不相同。异丙醇中间的碳连着两个甲基，没有手性。",
    [
      "乙炔有两个端点的 C—H。中间三键只拿一条算入 σ 键。",
      "给每个双键画一个点、每个三键画两个点。总点数就是 π 键数。",
      "从带羟基的碳出发沿左右各走一步。即便第一步都是碳，后面连的原子也可能不同。",
      "羧基中每个氧只提供一个成键方向。把三个碳周围的方向数分别标在结构上。",
      "羰基加氢时原有的 C—O 单键部分保留。再检查新形成的醇中，两边分别是甲基和什么基团。",
    ]
  )
  topic(
    "C14-3",
    "先画空间结构，再沿极性键画箭头看能否抵消。解释沸点时把视线移到两个分子之间。",
    "分子含极性键，整个分子也可能没有极性。",
    true,
    "二氧化碳是直线形分子。两条碳氧键的偶极大小相等、方向相反，合起来刚好抵消。",
    [
      "先让两个氧放在碳的两边，标出相同长度的键偶极箭头。求它们的矢量和。",
      "水沸腾后仍是水分子。需克服的是分子之间的哪些吸引？",
      "纯物质能否彼此形成氢键，要同时找提供氢的 O—H 和带孤电子对的氧。",
      "邻位的羟基与硝基可以在一个分子内部相互靠近。这会怎样影响分子之间的吸引？",
      "把两个氯放在双键异侧再画偶极。对照同侧的情况，垂直于双键的分量能否相消？",
    ]
  )
  topic(
    "C15-1",
    "先找晶体中反复排列的粒子。解释熔化要看克服哪种作用，解释导电还要找能自由移动的带电粒子。",
    "氯化钠晶体中有离子，所以固态就能像铜一样导电。",
    false,
    "固态氯化钠中的离子主要在固定位置附近振动。熔化后离子可定向移动，铜在固态就有自由电子。",
    [
      "干冰升华后得到的还是二氧化碳。由此判断碳氧双键有没有断裂。",
      "分别给两种物质的固态和熔融态填上载流粒子，并检查它们能否移动。",
      "先比较正、负离子电荷数乘积的绝对值，再比较离子间距对引力的影响。",
      "一条硅氧键同时连一个硅和一个氧。从硅端和氧端各数一次，结果必须相等。",
      "每个碳有四个价电子。形成三条 σ 键后剩余的电子能沿哪一层移动？",
    ]
  )
  topic(
    "C15-2",
    "先把各类位置分组。同组按位置数乘每个位置属于本晶胞的份额，再乘实际占有率。",
    "正方体晶胞的一个棱心离子由两个晶胞共用。",
    false,
    "垂直棱切开，从截面看有四个方块围着这个点。本晶胞只分到四分之一。",
    [
      "八个顶点各分八分之一，六个面心各分二分之一。先分别求和再合并。",
      "把顶点、体心、面心分三行算。体心完全在晶胞内，要不要再分给邻居？",
      "顶点和面心属于同类要相加。十二个棱心和一个体心属于另一类，也先算总数。",
      "把氧按顶点和面心合计。另一类在内部的 8 个位置并不全满，乘上平均占有率。",
      "先算出本晶胞含一份 A、两份 B。按最简式反求实际含几个 C，再除以 8 个可用位置。",
    ]
  )
  topic(
    "C15-3",
    "把密度写成一个晶胞的实际质量除以体积。质量取决于里面有多少粒子，体积取决于棱长的三次方。",
    "立方晶胞棱长增加一倍，粒子数不变，密度就变成原来的一半。",
    false,
    "棱长加倍使三个方向都加倍，体积变成原来的八倍。质量不变时，密度降为八分之一。",
    [
      "先把 pm 换成 cm，再给数值和十的幂一起取三次方。",
      "每个粒子的质量是摩尔质量除以阿伏加德罗常数。一个晶胞包含几份这样的质量？",
      "把 4×75 除以阿伏加德罗常数得到克数。先求对应的立方厘米数，最后开立方。",
      "按 1 mol 氧计，缺少的质量来自金属。用 80×4% 除以 64 得空位数，再由每个空位少两个正电荷找三价离子数。",
      "乙每胞质量是甲的两倍。写密度比时还要乘甲与乙的体积比 $(4/5)^3$。",
    ]
  )
  topic(
    "C15-4",
    "在晶胞里只描一条经过相切球心的直线，先写它的几何长度，再数线上排了几个半径。",
    "体心立方中，体心原子到八个顶点原子的距离都相同。",
    true,
    "体心是四条体对角线的交点，也是各条体对角线的中点。相应距离都是体对角线长的一半。",
    [
      "把体心分别连向上、下两个面的四个顶点。比较这些线段是否等长。",
      "沿面对角线从一个顶点经过面心到另一个顶点。两个端点各算一个半径，中间算几个？",
      "把顶点放在原点。沿 x、y、z 正反方向都再走半个棱长，别漏掉相邻晶胞。",
      "体对角线长度是 $\\sqrt3a$。用它表示半径后，把一个晶胞内所有球体积之和除以 $a^3$。",
      "先由同种顶点球沿棱相切确定 a。顶点到体心的距离还等于两种半径之和。",
    ]
  )
  topic(
    "C15-5",
    "用方括号分开内界和外界。先靠外界电荷反推配离子电荷，再数直接与中心原子相连的原子。",
    "一个配体只能占一个配位位置。",
    false,
    "乙二胺有两个能提供孤电子对的氮原子。它们可以同时与同一个中心离子配位，占据两个位置。",
    [
      "看氨分子的氮上还有哪一对电子没有用于形成 N—H 键。铜离子能提供什么？",
      "括号外两个氯离子一共带两个负电荷。括号内氨分子不带电，再把内界氯离子算进去。",
      "两个乙二胺先占四个位置。再分别数括号内、外的氯，有几个可直接电离出来？",
      "先从指定的配位数扣掉氨占去的位置。剩余的位置分给氯，没用到的放在括号外。",
      "外面一个钾离子要求括号内净电荷为 −1。设每个带两个负电荷的配体有 x 个，列出 3−2x。",
    ]
  )
  topic(
    "C16-1",
    "先从二氧化碳数碳、从水数氢。氧可能来自助燃的氧气，要靠样品质量或耗氧量单独求。",
    "把燃烧产物中所有氧原子加起来，就得到了原有机物的含氧量。",
    false,
    "燃烧时消耗的每个氧气分子也提供两个氧原子。将这部分从产物总量中扣去，才得到样品中的氧原子数。",
    [
      "一分子二氧化碳含一个碳原子，一分子水含两个氢原子。把产物的量分别乘上这两个数。",
      "先用 8.8×12/44 和 3.6×2/18 得到碳和氢的质量。用样品质量扣除这两项。",
      "把苯环按一个环和三条双键算，再扣去羧基的羰基。还有不饱和度可分配吗？",
      "把碳、氢、氧的物质的量分别除以 0.05 mol。检查所得原子数是否都是整数。",
      "每 0.10 mol 样品，产物共有 2×0.30＋0.30 mol 氧原子。扣除 0.40 mol 氧气提供的份额。",
    ]
  )
  topic(
    "C16-2",
    "把峰面积比还原成每组有几个氢，再用结构对称性把等效的氢圈成组。",
    "分子中每个甲基都会在氢谱上单独给出一组峰。",
    false,
    "化学环境相同的甲基可以给出同一组峰。例如丙酮中的两个甲基对称，合在一起对应六个氢。",
    [
      "比较两个甲基直接相连的原子。一个接碳、另一个接氧时，它们的环境相同吗？",
      "先在丙酮和丙醛中寻找对称关系，再看有没有单独的醛基氢。",
      "能不能把六个氢分成两个对称的甲基，同时让四个环氢也互相等效？",
      "甲酸酯的甲酰氢单独成组。排除后，在羧酸和醇之间分配四个碳，再找氧化出乙醛的醇。",
      "9 个氢同时等效，可以先试三个相同的甲基连在同一个碳上。剩余的三个氢放在哪里？",
    ]
  )
  topic(
    "C16-3",
    "把目标物每一步所在的相标出来。先选能把它和杂质分开的性质，再算转移到下一步的量。",
    "总溶剂用量相同时，分几次用新溶剂萃取，往往能比一次萃取得到更多目标物。",
    true,
    "每次新溶剂都能继续从原相中带走溶质。通常要连乘各次的剩余比例，再用初始量相减。",
    [
      "先看两液体能否分层。若混成一相，再找能否利用沸点差。",
      "每次都从当时的剩余量中留下 40%。两次后的剩余量从 2.0 g 开始连乘。",
      "在最后温度下，50 g 水还可以留下 50×3.6/100 g 溶质。结晶时这部分没有收回来。",
      "先把苯甲酸转为能进入水层的盐。分出水层后，怎样把盐重新变成溶解度较小的酸？",
      "如果强碱加热会把目标物水解，能否改用较温和的溶液中和酸、溶解醇，同时保留酯？",
    ]
  )
  topic(
    "C17-1",
    "先画最长连续碳链，沿对称位置做记号。改变支链或取代位置后，每次只保留无法重合的结构。",
    "任意烷烃有几个碳原子，就有几种一氯代物。",
    false,
    "对称位置上的氢被替换后可能得到同一种物质。还要排除本来就没有氢的碳原子。",
    [
      "给四个连续碳从两端分别编号，取支链位次较小的一种。",
      "先标出同连一个支化碳的两个甲基，再检查另一端甲基能否与它们重合。",
      "用 $n:(n+1)=5:6$ 求碳数。要使所有氢等效，可将四个相同的碳基团接到一个中心上。",
      "按直链、一条支链、两条支链分别画。每幅图用相同记号给等效氢分组。",
      "固定第一个氯再数第二个氯的位置。先试同一个甲基，再试其余仍等效的甲基。",
    ]
  )
  topic(
    "C17-2",
    "断键推结构时，把每个产物的羰基碳标出来。保留它原来的取代基，再把两个对应的碳用双键接回去。",
    "有碳碳双键的物质一定存在顺反异构。",
    false,
    "双键两端的每个碳都要分别连接两个不同的基团。任一端有两个相同基团，交换它们就没有产生新结构。",
    [
      "从双键的一端看起，辨认这一端的两个基团。另一端也要独立查一遍。",
      "一条双键完全加氢用一份氢气，一条三键用两份。最后再乘分子的物质的量。",
      "先假想全为乙烯。每替换一摩尔为乙炔，完全加氢会多耗一摩尔氢气。",
      "乙醛的羰基碳连甲基和氢，丙酮的羰基碳连两个甲基。移去两个氧后，接回的两个碳仍带原来的基团。",
      "两个醛基是同一条链的两端。去氧接回双键后，检查碳骨架有没有变成环。",
    ]
  )
  topic(
    "C17-3",
    "先在苯环旁写条件，再分别标出环上的氢和直接与环相连的侧链碳上的氢。",
    "所有带烷基的苯都能在常用的侧链氧化条件下转成苯甲酸。",
    false,
    "先检查与苯环直接相连的碳有没有氢。例如叔丁基苯的这个碳连着四个碳，缺少苄位氢。",
    [
      "把光照与铁粉参与催化分别写到两条箭头上。哪一条更像烷烃的取代？",
      "只检查侧链紧挨苯环的第一个碳。更远的甲基上有氢能替代这个条件吗？",
      "分别画出苯环和双键所在的平面。若中间是可旋转的单键，区分可能共面和一定共面。",
      "苯环外只有 3 个碳，氧化后却得两个对位羧基。把 3 个碳分给两条侧链，再看连接位置的对称性。",
      "把两甲基放在 1、3 位。画出经过 2、5 位的对称轴，找出轴两侧可互换的位置。",
    ]
  )
  topic(
    "C18-1",
    "圈出连卤素的碳。要水解就看这个位置，想消去还要检查相邻碳上有没有氢。",
    "即使使用氢氧化钠的醇溶液加热，有些卤代烃也不能按相邻消去生成烯烃。",
    true,
    "若相邻碳没有可脱去的氢，两个碳之间就无法按这条途径形成双键。条件和分子结构缺一不可。",
    [
      "把水溶液和醇溶液分开。若发生取代，原来连接溴的位置由哪个基团接替？",
      "找出与 CH₂Br 直接相连的那个碳。画完它的四条键，还能再连氢吗？",
      "先分别从左、右两个相邻碳上脱氢，再检查哪种双键两端各连两个不同基团。",
      "先由溴化银质量除以 188 求溴离子的量。每个一溴代烷只提供一个溴离子。",
      "把两个可能的加回卤素位置都画出。水解后哪一个能让羟基落在末端碳上？",
    ]
  )
  topic(
    "C18-2",
    "先看羟基直接连着哪种碳。把试剂分列，逐个检查哪些基团能与它反应。",
    "苯环旁有羟基就能像苯酚一样与氢氧化钠反应。",
    false,
    "要看氧是否直接连在芳环上。苯甲醇中间隔了一个亚甲基，羟基属于醇羟基。",
    [
      "同时检查能与氢氧化钠反应和遇铁离子显色两个条件。只满足一个条件的先划去。",
      "圈出连羟基的碳，看它还连几个氢。氧化成酮后，两侧还需要各有一个碳基团。",
      "钠可与两类羟基反应，每两个羟基的氢放出一分子氢气。再单独计算能耗碱的羟基。",
      "把甲基和羟基放在邻、间、对三个位置。哪一幅仍有能把四个环氢两两对换的对称轴？",
      "耗碱总量先扣去羧基消耗的一份。比较剩余耗碱量与钠放氢反映的活泼氢总量。",
    ]
  )
  topic(
    "C18-3",
    "找出每个羰基碳接着氢还是碳。把银镜反应、加氢和后续反应提供的约束分开记录。",
    "酮与醛都有羰基，都能在相同条件下产生银镜。",
    false,
    "普通酮的羰基碳直接连两个碳。丙酮能催化加氢，却不能像丙醛一样在此条件下还原银氨溶液。",
    [
      "先找直接连在羰基碳上的氢。再比较催化加氢是否能把两者区分开。",
      "乙二醛的两个端点都能反应。普通醛基每摩尔对应两摩尔银，最后乘银的摩尔质量。",
      "把四个碳排成一条链，羰基放在内部。还原后从羟基两侧分别尝试消去。",
      "由银的量除以 2 求乙醛的量。剩下的丙酮也能加氢，但不会贡献这份银。",
      "每分子析出两个银原子只需一个普通醛基。它对应一份加氢量，多出的一份氢加在哪里？",
    ]
  )
  topic(
    "C18-4",
    "沿酯中羰基碳与氧之间的单键断开，给两端补回羧基和羟基。先数羧酸，再查有没有新生成的酚。",
    "一个酯基在足量强碱中充分水解并成盐，一定只耗一份碱。",
    false,
    "酚形成的酯水解时还会生成酚，足量强碱可继续使酚成盐。比较乙酸乙酯与乙酸苯酯就能看出差别。",
    [
      "断开乙酸苯酯，分别写出形成的酸和酚。它们是否都能与氢氧化钠反应？",
      "把 4 个碳分到酸和醇两端。酸端有 1 个碳时，醇端的 3 个碳还能产生位置差别。",
      "先记原有羧基，再断开酯键。若产物有酚羟基，还要另加一份碱。",
      "两个氧都在酯基中，银镜反应指向甲酸酯。再根据耗碱量判断氧和苯环之间能否隔着亚甲基。",
      "先假设全部都是一份耗碱的酯。实际多耗的每一份碱对应一份水解后能产生酚的酯。",
    ]
  )
  topic(
    "C18-5",
    "",
    "倒推酯的原料时，酯基中的羰基碳一定来自醇。",
    false,
    "普通羧酸与醇酯化时，羰基碳保留在酸的一侧。先沿酰基与氧之间的单键断开，把两段分别还原成酸和醇再数碳。",
    []
  )
  topic(
    "C19-1",
    "先写出每种原料水解后给几个葡萄糖分子。分别找能证明原料剩余、产物生成的证据。",
    "蔗糖和麦芽糖都是二糖，每摩尔完全水解都生成两摩尔葡萄糖。",
    false,
    "蔗糖水解得到葡萄糖和果糖，麦芽糖水解得到两份葡萄糖。只问葡萄糖时不能把果糖也算上。",
    [
      "分别在蔗糖和麦芽糖下画两个空格，给每个空格填一个单糖名称，再数葡萄糖。",
      "81 g 淀粉除以链节摩尔质量 162 g/mol 得链节量。水解后每份链节还结合了多少水？",
      "假设 0.10 mol 全是蔗糖。每把 1 mol 蔗糖换成麦芽糖，葡萄糖的量增加多少？",
      "残余酸会消耗氢氧化铜。分成两份后，只给要检验还原性产物的一份先加碱。",
      "等质量比较，一个按 180 g/mol 数葡萄糖分子，一个按 162 g/mol 数淀粉链节。哪一项会更多？",
    ]
  )
  topic(
    "C19-2",
    "把氨基酸残基画成点，肽键画成线。分清有几条独立的链、两端是否相连，再数脱水分子。",
    "相同的五个氨基酸各用一次，形成一个环肽比形成一条开链肽多脱去一个水分子。",
    true,
    "先连成开链，再把末端的氨基和羧基接起来，多形成一个肽键，也就多脱一分子水。",
    [
      "在纸上画 5 个点连成一排，数相邻点之间要剪几刀。每断一个肽键消耗一分子水。",
      "给链两端标出氨基端和羧基端。将两种氨基酸对调后，从氨基端重新读一遍。",
      "每条开链的肽键数都比残基数少一。把两条链合起来，用原料相对质量总和扣除所脱水的部分。",
      "用原料与产物的相对质量之差除以 18。与 6 个残基组成一条开链时的肽键数比较。",
      "两种原料若各有 x 个，开链共有 2x−1 个肽键。把脱去的水从 75x＋89x 中扣掉。",
    ]
  )
  topic(
    "C19-3",
    "先用糖和碱基判断核酸类型，再看是否明确给出互补双链，最后才按配对关系计数。",
    "检出 A、T、G、C 四种碱基，就能推断其中 A 和 T 一定等量。",
    false,
    "碱基种类只能提供组成信息。只有确定按互补规则完全配对并且统计两条链的总量，才能直接用这组相等关系。",
    [
      "把核糖对应位置的羟基换成一个氢。逐个数氧原子和氢原子分别少几个。",
      "将核糖、脱氧核糖分别与 U、T 配对，再看哪一组与给定样品相符。",
      "先从双链碱基总数扣掉 A 和配对的 T。剩下的 G、C 各占几分之几？",
      "看水解产物能否重组为核苷酸或氨基酸。再检查题目是否提供了两条链互补的信息。",
      "假定所有碱基对都只形成两条氢键。每换成一对 G、C 多一条，比较实际与假设的差。",
    ]
  )
  topic(
    "C20-1",
    "沿链节两端的连接线描主链，把支链保留在原位。判断哪些键要恢复成单体中的双键。",
    "聚合物中含有酯基，主链就一定能被酯的水解反应切断。",
    false,
    "若酯基在侧链，水解只改变侧基。像聚乙酸乙烯酯这样的碳碳主链仍保持连续。",
    [
      "先给主链的两个碳恢复双键。甲基是连在其中一个碳上，还是也属于主链？",
      "只在两端伸出括号的碳上改键级，检查酯基和主链碳的连接点有没有变化。",
      "5.40 g 除以 54 g/mol 先求链节总量。每个链节仍保留几个可加成的双键？",
      "用耗碱量反推带酯基的单元数，再把这部分质量从共聚物总质量中扣除。",
      "17.2 g 除以 86 g/mol 得原来的链节量。重新画侧链水解后的结构，按新链节质量计算。",
    ]
  )
  topic(
    "C20-2",
    "在主链圈出酯键或酰胺键。剪开后补回端基，计算整条链的质量时按实际连接次数扣除小分子。",
    "一条不成环的链由 100 个双官能团单体依次脱水而成，一共脱去 100 个水分子。",
    false,
    "第一个单体独立存在时无需脱水。此后每连接一个脱一分子水，连成一条开链共有 99 个连接处。",
    [
      "先找出羰基碳与氮之间的酰胺键。剪开时，羰基碳端补羟基，氮端补氢。",
      "画 3 个单体接成一条链，数需要连接几次。把这个关系推广到 200 个单体。",
      "把两条长链之间画上很多横向连接。比较受热后链还能不能彼此滑动。",
      "共有 100＋100 个单体，只组成一条开链。用 100×(166＋62) 减去实际脱水分子的相对质量之和。",
      "把两类酯键都切开。一个单体两端是羟基，另一个两端是羧基，分别核对中间的碳数。",
    ]
  )
  topic(
    "C21-1",
    "把原盐中的离子、试剂引入的离子和生成的盐分别记下。先分清检测的是滤液、滤渣还是洗液。",
    "盐样提纯后称得的氯化钠全部来自原样中的氯化钠。",
    false,
    "例如氯化钙与碳酸钠反应也会生成氯化钠。按原样的氯化钠质量作分母，可能算出超过 100% 的回收率。",
    [
      "取澄清的上层液，想想再加入少量沉淀剂，若有钙离子会看到什么。",
      "一个钙离子与一个碳酸根结合。用所需碳酸根的量除以试剂浓度，检查体积单位。",
      "由沉淀反推原样中氯化钙的物质的量，再把它的质量从总盐质量中扣掉。",
      "每摩尔氯化钙能生成两摩尔氯化钠。把新生成的质量加上 5.85 g 后再作分母。",
      "考虑酸和两处碳酸根的反应。若沉淀尚未过滤，酸会使刚除去的哪种离子重新溶出？",
    ]
  )
  topic(
    "C22-1",
    "先写清比较单位，例如每送一瓶饮料。把只发生一次的制造排放与每次使用都发生的排放分开。",
    "包装上写着可工业堆肥，就说明材料丢进海水里也可以很快降解。",
    false,
    "工业堆肥有特定的温度、湿度等条件。换到海水中，缺少相应测试就无法作出这个推断。",
    [
      "把标签的试验条件列出来，再和要推断的环境逐条比较。",
      "先把制造的 900 g 均摊到 30 次使用中，清洗排放还需要再除以 30 吗？",
      "先用 400 乘两种材料单位排放的差，再扣除回收运输等额外排放。",
      "把每次平均排放写成 900/n＋15。题目要求严格小于，刚好相等的 n 不能取。",
      "100 瓶次只补充 4 只新瓶，但要洗 100 次。总排放除以配送瓶次。",
    ]
  )
  topic(
    "C23-1",
    "把观测量和结论分两栏。对每个可能造成同样现象的因素，找一组能单独检验它的对照。",
    "染料溶液颜色变浅，仍可能有部分染料只是吸附到了材料表面。",
    true,
    "测的是溶液中的染料。要区分吸附、光解和材料促进的反应，需要对照实验，还要分析产物。",
    [
      "分别保留材料、撤去光照，以及保留光照、撤去材料。这两组各能说明什么？",
      "用起始浓度减末浓度，得到减少的部分。把它除以起始浓度，别把剩余比例当成去除率。",
      "浓度差乘溶液体积才是去除的质量。再除以各组材料用量，把单位都换成 mg/g。",
      "先看避光时已经降低多少。即使有光时颜色完全消失，能据此知道最终生成了哪些物质吗？",
      "同样的浓度下降量除以各自时间只能给出平均值。再检查数据有没有排除吸附等其他过程。",
    ]
  )
  topic(
    "C24-1",
    "在流程箭头旁写加入的物质，给目标元素标价态、去向。算浸出率时只比较同一种元素的质量。",
    "过滤后剩下的固体质量就是没有被浸出的目标金属质量。",
    false,
    "滤渣可能含大量不溶杂质。需要用滤渣质量乘目标元素的质量分数，才能知道目标元素损失多少。",
    [
      "稀硫酸能把氧化锌转为可溶的盐。逐项检查哪些物质能以离子形式进入滤液。",
      "锰从 +4 价降到 +2 价。每个亚铁离子升到 +3 价只能提供一个电子。",
      "分别取原矿和渣的质量乘各自的含锌率。两者之差才是进入溶液的锌。",
      "过氧化氢被还原为水时，一摩尔得到两摩尔电子。再由溶液中有效成分的质量分数换算用量。",
      "主反应里过氧化氢中的氧从 −1 升到 0。另一路自行分解每两摩尔才生成一摩尔氧气，最后将两路相加。",
    ]
  )
  topic(
    "C24-2",
    "先在数轴标出杂质沉淀完全和目标离子开始沉淀的点。做检验时再分清取上清液还是末次洗液。",
    "想证明沉淀洗干净了，只要看最后一次洗出来的水是不是澄清。",
    false,
    "可溶的离子并不会使水浑浊。要另取少量末次洗液，用合适的试剂检查指定离子是否仍能检出。",
    [
      "只取上层清液。再加少量同种沉淀剂，新出现的固体说明原液中还有什么？",
      "分别标出亚铁离子、铁离子沉淀完全的 pH 和铜离子开始沉淀的 pH。哪种价态更容易先除掉？",
      "钙离子和碳酸根按 1∶1 沉淀，氯离子没有参加反应。先算它们原来各有多少。",
      "先排除碳酸根对氯离子检验的干扰。酸本身能不能带进新的氯离子？",
      "每次把滞留的 10 mL 母液稀释到 20 mL 后再滤出一半。连续洗涤要连乘各次保留比例。",
    ]
  )
  topic(
    "C24-3",
    "给分离器画一条边界线。进入的有新料和回流，出来的有产品和母液。先指定守恒的是哪种成分。",
    "湿的水合盐晶体中，所有水的质量都该从产品质量里扣除。",
    false,
    "结晶水属于水合盐本身。如果产品要求是水合盐，只扣掉表面附着的水或母液等杂质。",
    [
      "降温后目标物与杂质溶解度变化不同。若把水全部蒸去，可溶杂质最终会留在哪里？",
      "先用总量乘纯度得到起始有效成分，再逐步乘浸出后和分离后留下的比例。",
      "设每小时进分离器 x mol，未回收部分占 25%，其中 40% 返回。将返回量与 90 mol 相加。",
      "分别给水合晶体和母液写无水盐的质量分数。母液的分母还要加上水的质量。",
      "75 kg 是湿晶体，先乘 1−4% 才能与理论 80 kg 的产品比较。",
    ]
  )
  topic(
    "C25-1",
    "沿气流方向给每个装置标上进入和离开的气体。称量管的增重究竟来自哪些物质，哪些没到达它？",
    "若称量管会同时吸收水和二氧化碳，只根据增重反推二氧化碳的量可能偏大。",
    true,
    "水蒸气也能贡献质量。前面要选择能除水又不吸收二氧化碳的干燥剂。",
    [
      "先排除会和二氧化碳反应的物质。再看谁能专门拦住水蒸气。",
      "0.88 g 增重先除以 44 g/mol。按碳酸钙和二氧化碳 1∶1 的关系求样品中有效成分。",
      "若第一管已经把两种气体都吸收，第二管还能收到什么？把选择性更强的吸水装置放在前面。",
      "把通气分为反应前后两次。前一次要排除装置原有的气体，后一次要送走哪一段残留物？",
      "用真实质量减去滞留量，再加上误吸的水。若只知道两项符号，能判断总误差吗？",
    ]
  )
  topic(
    "C25-2",
    "从滴定管读数出发，依次写有效体积、标准液的量、电子数或中间物的量、移取液与原样的倍数。",
    "测空白时也消耗标准液，所以算待测物时应把空白体积加上去。",
    false,
    "样品的总读数已经包含背景消耗。要留下只由待测物引起的部分，应扣除同条件空白。",
    [
      "酸性条件下锰从 +7 价降到 +2 价。每个亚铁离子只失一个电子，配平电子总数。",
      "尖嘴里原来有空气，结束后充满液体。读数中的这部分标准液进入锥形瓶了吗？",
      "先算 0.0200×20.00 得到标准液溶质的毫摩尔数。按电子关系换算后再乘定容与移取体积之比。",
      "一份高锰酸根得 5 个电子，一份过氧化氢失 2 个电子。把二者配到相同电子数。",
      "16.40 mL 先扣除 0.40 mL。两份硫代硫酸根对应一份碘，最后别忘了将 25.00 mL 换成升。",
    ]
  )
  topic(
    "C25-3",
    "画对照表，一列写一个条件。选出只差一项的两组，最后把结论限定在实际测量的这段时间和条件内。",
    "同样的气体体积先收集完，说明整个反应过程中任何时刻它的速率都更大。",
    false,
    "相同产量除以用时只给出该时段的平均速率。若想比较某一时刻还要看该处曲线的切线斜率。",
    [
      "把酸的浓度、用量和温度都保持一致。改变颗粒大小时，要比较达到同一产气量的时间。",
      "同为 30 mL 时，平均速率比等于用时的反比。注意哪一组写在分子。",
      "氯化铁带三个氯离子。等体积的氯化钠溶液若要提供同量氯离子，浓度要怎样调？",
      "煮沸和油层分别影响原有的氧和新进入的氧。比较盐浓度时要先保证供氧方式相同。",
      "让新一组与甲温度相同，与乙的催化剂种类和用量相同。再检查每一对还差几项条件。",
    ]
  )
  topic(
    "C26-1",
    "先按位置均摊，再乘实际占有率。把金属暂时全按低价态计算，用缺少的正电荷反推有多少需要升价。",
    "如果晶体中的负离子数和价态都不变，部分金属空位可以通过其余金属升价来补偿。",
    true,
    "少一个二价金属离子会少两份正电荷。两个二价离子各升到三价，就能补上这个差额。",
    [
      "十二个棱心各被四个晶胞共用。再看体心是否要分给别的晶胞。",
      "四个氧离子共需八份正电荷。先把三个金属都按二价算，每升一个为三价可以补多少？",
      "以 1 mol 氧为准，缺的正电荷为 2−2×0.90。求三价铁的比例时分母是实际铁总量。",
      "先算每胞铁的可用位置和氧的数目，再把铁的位置乘 95%。价态配比按实际铁量重算。",
      "以 100 个金属为准，正电荷为 20×3＋80×4。每个氧离子抵消两份，和理想氧位数比较。",
    ]
  )
  topic(
    "C26-2",
    "先把四种物质的起始量和变化量排成两行。刚改变条件时重算反应商，达到平衡以后才代入平衡常数。",
    "只要加压能加快反应，最终的平衡转化率也一定提高。",
    false,
    "若反应前后气体总计量数相等，等温压缩会使反应商的分子、分母乘同一倍数，平衡位置可保持不变。",
    [
      "把每个浓度都乘 2。数一数反应商分子、分母分别出现几个 2。",
      "平衡时两个反应物各余 0.8 mol，两个生成物各有 1.2 mol。写出浓度比后检查体积能否约掉。",
      "相同时间比较净转化量能判断平均净速率。是否还给出了某一时刻的斜率或平衡常数随温度的变化？",
      "两温度下都可用 $K=\\alpha^2/(1-\\alpha)^2$。取走一半水时，只把反应商中的水蒸气一项减半。",
      "用起始量算出反应商后再确定变化方向。若氢气消耗 x mol，产物增加几倍的 x，代回时指数是多少？",
    ]
  )
  topic(
    "P01-1",
    "在数轴上写明谁相对谁运动，选定正方向，再标同一点的初、末坐标。过桥时还要画出车尾。",
    "绕操场一周回到起点，位移大小等于跑道周长。",
    false,
    "把初、末位置在图上各点一次。两点重合，位移为零，周长是路程。",
    [
      "若题目涉及转动或通过某段区域的全过程，缩成一点会丢掉什么信息？",
      "列 $x_{\\rm 末}-x_{\\rm 初}$，途中掉头的位置还需要吗？",
      "完全超车时快车头在慢车头前方一个快车长。用两车长度之和除以相对速率。",
      "两次计时相差的那段时间里，车头又向前走了几倍车长？",
      "顺向用速度之和，逆向用速率之差。把两段路程分别除以对应的对地速率。",
    ]
  )
  topic(
    "P01-2",
    "先在图边写出两轴的量和单位。问加速度就在速度图上取两点求斜率，问位移就用带符号的面积。",
    "物体朝负方向运动，若加速度也朝负方向，速率会增大。",
    true,
    "一秒后速度从 −2 m/s 变为 −3 m/s，绝对值变大了。加速度的符号只表示方向。",
    [
      "在速度轴上把当前速度向加速度的方向挪一点，离零更近还是更远？",
      "用末速度减初速度再除以碰撞时间，反弹方向用负号表示。",
      "把中间帧前后的位移相加，除以跨过的总时间。",
      "轴下的面积计入位移时取负，计入路程时取正。分别列两行。",
      "变化量的箭头从初速度的末端指向末速度的末端。再用勾股定理求长度。",
    ]
  )
  topic(
    "P02-1",
    "先圈出两个相邻计数点，数清中间跨了几个打点周期。把每段位移和时长上下对齐。",
    "从第 1 个点到第 6 个点，经过了 6 个打点周期。",
    false,
    "按相邻两点间有一个间隔来数。从 1 到 6 共跨过 5 个间隔。",
    [
      "把相邻两个计数点的编号相减，再乘打点周期。",
      "匀变速直线运动的相邻等时位移差是 $aT^2$，这里的 T 指哪个时间间隔？",
      "把两次的 $v=d/\\Delta t$ 代入 $v_2^2-v_1^2=2ax$。其中 x 是两门间距。",
      "相同纸带按较低频率解释，每个间隔会更长。检查加速度与频率平方的关系。",
      "标出两段时间各自的中点，两中点相隔的时间等于两段时长之和的一半。",
    ]
  )
  topic(
    "P02-2",
    "把两辆车画在同一条时间轴上，标出反应、开始刹车、停下和可能同速的时刻。比较每一段缩短了多少车距。",
    "两车同速的一瞬间，仍然可能相隔很远。",
    true,
    "同速只意味着这一刻间距的变化率为零。是否追上还要看从起点累计的位移差。",
    [
      "先算 $t_{\\rm 停}=v_0/\\lvert a\\rvert$，停下后的位置不再改变。",
      "反应段用矩形，刹车段用三角形。两块面积的单位均为米。",
      "在相对速度为零前，后车多走的距离就是速度图中两线之间的面积。",
      "前车先停或后车先停，会改变后一段相对速度的表达式。找出后车累计多走的最大距离。",
      "第二段以新的间距为初始间距，用这一段的相对速度求还需的时间。",
    ]
  )
  topic(
    "P02-3",
    "在竖直轴上标出释放点、最高点和相遇点。给每个球写自己的起始时刻，统一规定重力加速度的符号。",
    "竖直上抛的球到达最高点时，加速度也降到了零。",
    false,
    "最高点的瞬时速度为零，重力仍在。取向上为正，整个飞行中加速度均为 −g。",
    [
      "只在重力作用下写 $ma=mg$，等号两边的质量能否约去？",
      "设总时长为 t，最后一秒的位移可用 $g[t^2-(t-1)^2]/2$ 表示。",
      "物体离手时仍有原来的速度，先判断这个速度相对地面指向哪边。",
      "甲用时 t 时，乙只运动了 $t-1$ 秒。乙的下落距离包括初速度贡献和重力贡献。",
      "从最高点到窗沿相当于自由落体。先由时差的一半求最高点超过窗沿的高度。",
    ]
  )
  topic(
    "P03-1",
    "先给每个接触力标上施力者，再量弹簧相对原长伸长或压缩了多少。分开画相互作用的两个物体。",
    "两物体相互挤压，即使质量不同，彼此的弹力也等大。",
    true,
    "两个力来自同一相互作用，分别作用在两个物体上。由相同大小的力产生的加速度却可以不同。",
    [
      "先查看候选的两个力是否作用在两个不同的物体上。",
      "弹簧长度和原长的差才是 $F=kx$ 中的 x。",
      "用两次弹力之差除以两次长度之差，先求劲度系数再求原长。",
      "物体刚要离开地面时，向上的弹簧拉力恰好能独自平衡重力。",
      "轻弹簧串联时拉力相同。总伸长为 $F/k_1+F/k_2$。",
    ]
  )
  topic(
    "P03-2",
    "先假想去掉摩擦，看两接触面会向哪边相对滑动。若能保持相对静止，先求需要多大的静摩擦力，再查上限。",
    "物体相对桌面静止时，摩擦力一定等于最大静摩擦力。",
    false,
    "轻推一本书，推力减半，书仍静止，静摩擦力也会减半。只有刚要滑动时才达到上限。",
    [
      "滑动摩擦力指向阻碍接触面相对滑动的一侧。",
      "先求保持静止所需的摩擦力，再与题给最大静摩擦力比较。",
      "斜向的外力有竖直分量，必须先求实际支持力再乘动摩擦因数。",
      "把沿斜面的力代入 $\\sum F=0$，检查求出的摩擦力大小是否超过上限。",
      "每个接触面单独求压力，再把它们各自能提供的摩擦力上限相加。",
    ]
  )
  topic(
    "P03-3",
    "从受力点沿绳或接触面的法线画箭头。平衡时把三个力首尾相接，找出长度固定的边和方向固定的边。",
    "同一重物由两根对称的轻绳静止悬挂，绳越接近水平，张力越大。",
    true,
    "两根绳要共同提供恒定的竖直分力。绳越平，每单位张力能提供的竖直分力越小。",
    [
      "合力最小值取两力大小之差的绝对值，最大值取两力大小之和。",
      "角度是相对水平还是竖直给的？先写一根绳的竖直分量。",
      "等效要求橡皮条末端回到同一点，方向和伸长量都要一致。",
      "把斜绳拉力分解，竖直分力固定。比较绳子转动前后的直角三角形。",
      "把两段绳的夹角平分，垂直于角平分线的分量互相抵消。",
    ]
  )
  topic(
    "P04-1",
    "先选择受力物体，画全外力。沿加速度方向列一行方程，垂直方向再检查有哪些力平衡。",
    "只要物体向右运动，合力就一定向右。",
    false,
    "向右行驶的车刹车时，速度向右，合力却向左。合力决定速度如何改变。",
    [
      "设想撤去合力后经过很短一段时间，速度的大小和方向会怎样？",
      "向右取正，先把向左的力写成负值，再用合力除以质量。",
      "写两次 $F-f=ma$。若阻力不变，力的变化量与加速度变化量之比是多少？",
      "两边分别沿各自的运动方向列式，把一正一负出现的绳张力消掉。",
      "向右取正，列 $F-f=ma_1$ 和 $-F-f=ma_2$。第二式中的加速度要带方向。",
    ]
  )
  topic(
    "P04-2",
    "先画整体的外力图求共同加速度，再只圈出待求接触力所作用的那个物体。秤的读数对应接触力。",
    "升降机向上运动却在减速，乘客可能感到失重。",
    true,
    "向上减速时加速度向下。人受到的向上支持力小于重力，重力本身没有变小。",
    [
      "若加速度向上，重力和支持力中哪一个更大？",
      "只画乙的受力图，沿加速度方向用 $\\sum F_{\\rm 乙}=m_{\\rm 乙}a$。",
      "下球是否还受其他外力？把整体求出的加速度代入下球的方程。",
      "秤的读数除以总质量得到 $g+a$。再把同一个值用于箱子。",
      "整体的支持力与小箱获得的支持力都等于各自质量乘以同一个 $g+a$。最后用相互作用关系求压力。",
    ]
  )
  topic(
    "P04-3",
    "",
    "水平传送带向右运动，只要物块还在向右滑动，它受到的摩擦力就一定向左。",
    false,
    "若物块比带面慢，它相对带面向左滑，带面就会向右摩擦它。先把两个速度画在同一根轴上。",
    []
  )
  topic(
    "P04-4",
    "在地面参考系下分别列板和块的加速度。先尝试共同运动，若所需摩擦力过大，再用两个速度式找共速时刻。",
    "板和块共速时，接触面之间一定没有摩擦力。",
    false,
    "拉着板一起加速时，小块仍需静摩擦力提供加速度。共速后要重新检查共同运动的条件。",
    [
      "假设接触面光滑，再判断小块相对板会向哪边滑。",
      "临界时令小块所需的水平合力等于最大静摩擦力。",
      "用同一参考系下两段位移之差求相对位移，别把小块的对地位移当作板长。",
      "共速前两物体间的相对位移持续增大。用速度图中两线间的面积求最短板长。",
      "先用小块质量求临界加速度，再用整体质量求临界拉力。",
    ]
  )
  topic(
    "P05-1",
    "把船相对水的速度接在水流速度的箭头末端。连接起点和最终箭头，再将合速度分解为过河和沿岸两部分。",
    "水流平行河岸时，船头垂直河岸能让渡河时间最短。",
    true,
    "船速一定时，这样垂直岸线的分量最大，水流只改变沿岸位移。到达的位置可能在下游。",
    [
      "只用垂直河岸的速度分量去除河宽。",
      "两分量垂直，过河分量的平方等于船速平方减去水速平方。",
      "每一段的漂移量都是该段沿岸速度乘以该段用时。",
      "从原点向速度圆作切线，切点半径与合速度垂直，再用相似三角形把速度比换成位移比。",
      "把抵消侧风后的剩余速度投影到航线上，两段距离都要计时。",
    ]
  )
  topic(
    "P05-2",
    "",
    "同一平台上一球水平抛出，另一球同时松手。忽略空气阻力，落到同一水平地面时两球用时相同。",
    true,
    "两球的竖直初速度都是零，重力加速度和落差也相同。水平速度改变落点位置，不改变这个条件下的落地时间。",
    []
  )
  topic(
    "P05-3",
    "把抛出速度分成水平和竖直两部分。两物体同时飞行时，再检查它们的加速度是否相同。",
    "斜上抛物体到达最高点时速度一定为零。",
    false,
    "忽略阻力时，竖直分速度降为零，水平分速度仍保留。",
    [
      "列出水平方向的合力和竖直方向的合力，再判断各自加速度。",
      "取向上为正，令 $v_{0y}t-gt^2/2=0$，取非零的时刻。",
      "把总时长和总时长减去一秒分别代入竖直位置函数，再求高度差。",
      "水平距离除以甲的水平速度就是相遇时间。竖直初速度差在这段时间内能弥补多少高度差？",
      "把两个随时间变化的竖直速度分别代入 $v_{1x}v_{2x}+v_{1y}v_{2y}=0$。",
    ]
  )
  topic(
    "P06-1",
    "先画转轴和点到轴的垂线，确定半径。标出哪些点共轴固连，哪些轮缘靠不打滑的皮带传动。",
    "两个半径不同的皮带轮只要不打滑，角速度就一定相等。",
    false,
    "皮带连接处的线速度大小相等。由 $v=\\omega r$ 可知，小轮转得更快。",
    [
      "分别写两个轮缘的 $v=\\omega r$，再确定可以相等的是哪一项。",
      "用 $F=m\\omega^2r$，留意角速度要平方。",
      "把静摩擦力的上限与所需的 $mv^2/r$ 比较。",
      "将支持力的水平分量与竖直分量作比，消去支持力。",
      "用绳长乘绳与竖直方向夹角的正弦得到半径，别直接把绳长代进向心力公式。",
    ]
  )
  topic(
    "P06-2",
    "在最高点和最低点各画一张受力图，每次都把指向圆心当正方向。再用能量关系连接两点的速率。",
    "轻杆连接的小球在最高点速度很小时，杆可能向上推球。",
    true,
    "向下所需合力小于重力时，多出的部分由向上的杆力抵消。轻绳无法提供这种推力。",
    [
      "逐个判断约束能拉、能推，还是只能从接触面的一侧施力。",
      "最低点列 $F-mg=mv^2/r$，F 表示约束力大小。",
      "桥顶列 $mg-N=mv^2/r$。临界离开桥面时，N 取什么值？",
      "上下两点高度差是直径。用重力势能之差求动能之差。",
      "最低点和最高点的径向方程相减，重力项的符号相反。",
    ]
  )
  topic(
    "P07-1",
    "画出天体中心、表面和卫星，把天体半径 R 与轨道半径 r 分开。用卫星绕行的数据求中心天体的质量。",
    "绕同一行星同一圆轨道飞行，卫星质量翻倍，周期也翻倍。",
    false,
    "引力和所需向心力都与卫星质量成正比，约去它以后，周期只取决于轨道半径和中心天体质量。",
    [
      "比较 $GM/r^2$ 中有哪些量会随卫星质量变化。",
      "用 $r=R+h$ 算引力或加速度，h 只是距地面的高度。",
      "贴近表面时 $r\\approx R$。将 $GM=4\\pi^2r^3/T^2$ 与球体积联立。",
      "求质量用到中心的距离，求密度再除以 $4\\pi R^3/3$。",
      "先由密度相等写出质量比。两颗探测器的轨道半径各是相应行星半径的几倍？",
    ]
  )
  topic(
    "P07-2",
    "标出引力中心和变轨点。圆轨道看半径，椭圆轨道看半长轴，瞬时变轨要把同一位置的两种速度分开。",
    "卫星在圆轨道上沿速度方向短暂加速，点火刚结束时引力大小可视作不变。",
    true,
    "短暂点火改变速度，卫星到地心的距离几乎不变。引力只由质量与距离决定。",
    [
      "若圆轨道平面偏离地心，地球引力还能一直指向这个圆的圆心吗？",
      "比较同一中心天体的圆轨道，使用 $T^2/r^3$ 不变。",
      "点火前后分别算 $GM/r^2$ 和 $v^2/r$，判断此时还能否维持原圆周。",
      "椭圆半长轴是近心距与远心距的平均值。用开普勒第三定律算出整个周期。",
      "相邻两次同向排成一线时，相对转角增加 $2\\pi$，用角速度差求时间。",
    ]
  )
  topic(
    "P08-1",
    "从题中找出功率属于哪个力，标明与速度的夹角。机车如果分段启动，圈出达到额定功率的时刻。",
    "在平直路面上以恒定功率加速，车的牵引力保持不变。",
    false,
    "牵引力沿速度方向时 $F=P/v$。速度增大，相同功率所能提供的牵引力会减小。",
    [
      "用位移在力方向上的投影判断做功的正负。",
      "瞬时功率用 $Fv\\cos\\theta$，夹角取力和该时刻速度之间的角。",
      "由功率求出的是牵引力，减去阻力才得到合力。",
      "匀加速段 $F=ma+f$。把它代入 $P_{\\rm 额}=Fv$ 确定分段速度。",
      "输入功率乘效率和 60 秒得到有用功，再与 $mgh$ 相等。",
    ]
  )
  topic(
    "P08-2",
    "把初状态和末状态圈出来。逐个列力，给每个力标作用区间，在力与位置图上用带符号的面积求功。",
    "某段合力做的总功为零，物体的运动方向仍可能改变。",
    true,
    "合力总功只决定动能变化。匀速圆周运动中，速率不变，方向一直在变。",
    [
      "把动能写成速率的平方，检查它能否直接给出速度方向。",
      "列 $W_{\\rm 合}=mv_2^2/2-mv_1^2/2$，注意先平方再作差。",
      "若力线性变化，取区间两端力的平均值乘位移。",
      "前段三角形面积只计算一次，摩擦力负功覆盖全程。末动能为零。",
      "重力在空中和沙中均做功，阻力只在沙中做功。全程初、末动能都为零。",
    ]
  )
  topic(
    "P08-3",
    "先确定系统包括哪些物体和弹簧。标出两个位置及其高度差，列出动能和各项势能，查是否有能量传到系统之外。",
    "沿不同形状的固定光滑轨道从同一高度静止下滑，到同一低处的速率可以相同。",
    true,
    "若只有重力做功，落差相同，增加的动能相同。路径仍会影响到达的时间和速度方向。",
    [
      "从纸带或光电门独立求速度，再把动能增量与重力势能减少量相比较。",
      "固定光滑曲面的支持力与瞬时速度垂直。用两点落差求动能变化。",
      "写成 $m(v_2^2-v_1^2)/2$，速度差的平方能替代平方之差吗？",
      "把接触前的落差和弹簧压缩量都计入重力势能的减少量。最低点的速度是多少？",
      "区分速度大小、速度方向和所用时间，逐项检查能量方程包含哪些量。",
    ]
  )
  topic(
    "P08-4",
    "把接触的两物体画在同一张速度图上。对地位移用于求各自受力做功，两线之间的面积用于求相对滑动路程。",
    "匀速传送带上，摩擦生热总等于摩擦力乘物块的对地路程。",
    false,
    "接触双方都在移动。生热量取决于两接触面相对滑过的距离，共速后这一项不再增加。",
    [
      "分别标记带面和箱子上的接触点，追踪它们到共速时的位置。",
      "若滑动方向始终不变，用两者对地位移差的绝对值乘摩擦力。",
      "箱子由静止匀加速，平均速度是末速的一半。带面在同样时间内走多远？",
      "分段画出物块速度从负到零再到带速。电机额外做功用摩擦力大小乘带面位移。",
      "交点之前两条直线围成三角形。相对速度降为零时，累计的相对滑动路程有多大？",
    ]
  )
  topic(
    "P09-1",
    "画出导体之间的接触处和接地线。只沿能通电子的路径画箭头，每断开一次连接就记下各物体的净电荷。",
    "把带电棒靠近孤立的中性金属球而不接触，球的净电荷会改变。",
    false,
    "电子可以在球内重新分布，却没有进出球的通道。近端和远端的感应电荷总和为零。",
    [
      "负电棒排斥电子。电子离开的区域会呈现什么电性？",
      "电子带负电。先算转移的个数，再由电荷变化的正负判断转移方向。",
      "相同金属球在不受外界干扰时，接触后均分两球原有净电荷。分开后再开始下一次。",
      "对比断地线的瞬间外部正电棒是否仍在附近。哪一步以后壳的净电荷不再改变？",
      "列出甲球的末电荷减初电荷，用结果的绝对值求电子个数。",
    ]
  )
  topic(
    "P09-2",
    "先定库仑力方向，距离量到两电荷所在位置。若物体静止，再把电场力同重力、拉力画成平衡图。",
    "其余条件不变，两个点电荷的间距变为原来一半，库仑力大小变为原来的四倍。",
    true,
    "把距离比先平方再取倒数。两个电荷的电性只决定相吸还是相斥。",
    [
      "将每个电荷量的倍数相乘，再除以距离倍数的平方。",
      "用 $1\\,\\mu\\mathrm C=10^{-6}\\,\\mathrm C$，把距离也换成米。",
      "先求两球净电荷的代数和。均分后求库仑力时取电荷量乘积的绝对值。",
      "若角度相对竖直给出，用拉力的水平分量除以竖直分量得到正切。",
      "上球在上方，低处小球若要受到向上的吸引力，两球该带同种还是异种电荷？",
    ]
  )
  topic(
    "P09-3",
    "在待求位置假放正电荷，分别画出每个场源产生的场强。只有方向相反的两支箭头才可能完全抵消。",
    "两个等量同号点电荷的中点场强为零，因此该点电势必为零。",
    false,
    "两电场强度方向相反。取无穷远电势为零时，两份同号电势相加，不能抵消。",
    [
      "电场线的切向指向正电荷受力方向。若换成负电荷，哪个箭头要反向？",
      "两分量平方相加再开方。不要把相互垂直的场强直接相加。",
      "两场等大时，距离之比是两电荷量绝对值之比的平方根。",
      "在零点两侧分别比较到两电荷的距离比。再由 $F=qE$ 确定正电荷受力。",
      "先连接一条有两个电荷的对角线。检查这两者的场强大小和方向后再叠加第三个。",
    ]
  )
  topic(
    "P10-1",
    "标出起点与终点，写清电荷正负，再用电荷量乘以起、终点电势之差。折返点还需单独检查动能。",
    "负电荷从低电势处移到高电势处，电场力做正功。",
    true,
    "起点电势减终点电势为负，电荷量也为负，两者相乘为正。",
    [
      "把 $E_p=q\\varphi$ 先用于正电荷，再看题设电荷符号。",
      "电荷量用库仑表示，代入 $W=q(\\varphi_1-\\varphi_2)$。",
      "每条边上的电势差除以该边长度得到一个场强分量。再按垂直关系合成。",
      "先求动能为零时允许的最高电势，再在沿途首次达到该电势的线段上按比例找位置。",
      "仅有电场力做功时，末动能减初动能等于 $qU$。注意微焦与微库仑的前缀。",
    ]
  )
  topic(
    "P10-2",
    "先看开关状态。连着恒压源先固定电压，断开且不漏电先固定电荷量。再依次求电容、电压和场强。",
    "理想平行板电容器断开电源后，仅增大板距，板间场强一定变小。",
    false,
    "正对面积和介质不变时，电容与板距成反比。电荷量不变，电压随板距同比增大，所以场强不变。",
    [
      "理想电源可向极板输送电荷。先把不随几何变化的量圈出来。",
      "先用初始 $Q=C_1U_1$ 算电荷量，再用 $U_2=Q/C_2$。",
      "由 $E=U/d$ 求电场力变为原来的几分之几，再把它与重力作差。",
      "重接前后电容是否变化？比较重接前后的 Q 就能求出经导线转移的电荷量。",
      "把电容和电压的变化倍数相乘，得到电荷量变化倍数。",
    ]
  )
  topic(
    "P10-3",
    "",
    "带电粒子从平行板间飞出后，只要板外没有电场，就一定恢复原来的水平方向。",
    false,
    "忽略重力时，板外没有力使它的竖直分速度消失。粒子沿出射瞬间的切线运动。",
    []
  )
  topic(
    "P11-1",
    "画一段均匀导线，标出电流通过的长度与垂直截面。写出长度、截面积和电阻率，先查哪一项发生了变化。",
    "同种均匀导线在温度不变时，长度和截面积同时加倍，电阻不变。",
    true,
    "电阻与长度成正比、与截面积成反比，两个变化恰好抵消。这里加倍的是面积。",
    [
      "把每种粒子的运动方向换算为约定电流方向，再判断两股电流该相加还是相减。",
      "截面积随直径的平方变化。先写面积比再代入电阻定律。",
      "两段电流相同，$I=nqSv$ 中 n 和电荷量相同，截面积与定向移动速率怎样互补？",
      "把与接入长度无关的电阻写成常数，斜率才对应单位长度的电阻。",
      "由 $SL$ 不变写出新截面积，再代入 $R=\\rho L/S$。",
    ]
  )
  topic(
    "P11-2",
    "先把表头和附加电阻单独画出来，标上满偏电流和表头内阻。扩大量程时检查是要分压还是分流。",
    "要把灵敏电流计改成大量程电流表，应串联一个大电阻。",
    false,
    "串联时电流仍全流过表头。并联支路能分走多余的电流，表头仍不超过满偏值。",
    [
      "先用各支路电阻和共同电压表示支路电流。",
      "并联电阻取倒数相加后再取倒数，最后才加上串联部分。",
      "总量程电压减去满偏时表头电压，才是附加电阻的分压。",
      "分流电阻承担的是总电流减表头满偏电流，用两支路电压相等求它。",
      "第一次由电源电压减原量程求串联电阻电压。改装后仍让原表在同一电流下满偏。",
    ]
  )
  topic(
    "P11-3",
    "圈出电压表跨接的两个端点，沿导线追踪经过电流表的各支电流。测量值偏差由多计的电压或电流决定。",
    "电流表内接，若用两表示数直接相除，所得电阻偏大。",
    true,
    "电流表与待测电阻串联，电压表把两者电压一同量进去了，因此比值还包含电流表的内阻。",
    [
      "欧姆挡的真实阻值等于刻度读数乘倍率。换挡后先短接表笔重新调零。",
      "从总电压中扣除 $IR_A$，再用剩余电压除以电流。",
      "通过待测电阻的电流为 $I-U/R_V$，检查分母应当变大还是变小。",
      "内接对应两电阻之和，外接对应两电阻并联。比较各自相对误差。",
      "内接先求真实阻值，外接再用电阻倒数的差求未知量。",
    ]
  )
  topic(
    "P12-1",
    "从用电器边界向里画输入电功率，向外分别标出有用功率和发热功率。只有把去向列全，才能求效率。",
    "正常转动的直流电动机输入功率一定等于线圈中的电热功率。",
    false,
    "转动时还有机械能输出。电流平方乘线圈电阻只计算线圈发热部分。",
    [
      "把同一段时间内的电能与输出机械能、内能增加量相对应。",
      "用 $W=Pt$，单位变为千瓦时后若要求焦耳，再乘 $3.6\\times10^6$。",
      "比较 $UI$ 与 $I^2r$，若忽略其他损耗，两者之差去了哪里？",
      "用 $mgh$ 除以同一时段的输入电能，检查结果是否小于 1。",
      "按 $m=\\rho V$ 求质量，用提升高度算有用功，再除以用时。",
    ]
  )
  topic(
    "P12-2",
    "把电源内阻画进回路。先用总电阻求电流，再分开算电源总功率、内阻发热和负载得到的功率。",
    "纯电阻负载得到最大功率时，电源的效率也一定最高。",
    false,
    "当外阻等于正内阻时，内外各分一半功率。继续增大外阻可以提高效率，输出功率反而降低。",
    [
      "用 $U=E-Ir$ 比较电流增减时端电压的变化。",
      "求出电流后，用外电阻乘电流得到端电压。",
      "把允许的外阻区间画在数轴上，标出内阻 r 所在的位置。",
      "把 $P=EI-I^2r$ 看作关于 I 的二次方程，逐个检验正根。",
      "分别把两个阻值代入 $P=E^2R/(R+r)^2$，令两式相等并消去电动势。",
    ]
  )
  topic(
    "P12-3",
    "给电表读数标上测量范围。在图边写出两轴的物理量和单位，再把闭合电路方程改写成纵轴关于横轴的一次式。",
    "把电流作纵轴、电压作横轴，理想测量中直线斜率的绝对值等于内阻的倒数。",
    true,
    "把 $U=E-Ir$ 移项，得 $I=E/r-U/r$。这时电动势出现在横轴截距。",
    [
      "接通前把滑动变阻器接入阻值调到怎样的位置能限制电流？",
      "取两个相距较远的数据点，算 $-\\Delta U/\\Delta I$。",
      "电源与负载具有相同的端电压和电流，找两条图线的交点。",
      "把电源总电流写作 $I+U/R_V$，代回电源方程后把含 U 的项移到同侧。",
      "分别令两式中的电流为零，比较所得的电压。再从斜率求内阻。",
    ]
  )
  topic(
    "P13-1",
    "在平面上画法线，选定一个正方向。把穿过正面和反面的磁通量分别带符号相加，再比较两个时刻。",
    "闭合线圈中的磁通量经过零值时，仍可能有感应电流。",
    true,
    "线圈转动时，穿过它的磁场可从正向变为反向。即使此刻磁通量为零，它也在变化。",
    [
      "弯曲四指环绕直导线，观察目标点的切线方向。",
      "用 $\\Phi=BS\\cos\\theta$，其中 θ 是磁场与法线的夹角。",
      "只计算处于磁场内的那一块面积，完全进入后重叠面积还变吗？",
      "先让磁铁相对线圈静止，再让它靠近。比较电流计偏转与磁通量变化的对应关系。",
      "反向穿过的两块面积分别乘 B 后做差，最后才取大小。",
    ]
  )
  topic(
    "P13-2",
    "先标清是单个光子还是整束光。用波长求频率，再把单个光子能量和单位时间的总能量联系起来。",
    "同色单色光亮度加倍，每个光子的能量也加倍。",
    false,
    "单个光子的能量只看频率。在相同时间、同一面积上增加光子数也会使照度提高。",
    [
      "真空波速相同，把频率写成 $c/\\lambda$ 后再比较。",
      "代入 $\\lambda=c/f$ 前把兆赫乘 $10^6$。",
      "先用 $hf$ 求单个光子的能量，再乘以每秒发出的光子数。把瓦换成毫瓦。",
      "把各自的输入功率乘效率，分别除以 $hc/\\lambda$ 得到每秒光子数。",
      "纳米换米后代入 $hc/\\lambda$，再乘一个脉冲内的光子数。焦耳换微焦耳时应乘几次方的十？",
    ]
  )
  topic(
    "P14-1",
    "先定正方向，画碰撞前后的动量箭头。列合外力冲量等于末动量减初动量，再从中分出所求力的冲量。",
    "同一球以同样的速度落下并最终静止，延长缓冲时间可减小平均合力的大小。",
    true,
    "动量变化相同，平均合力大小等于动量变化量的大小除以作用时间。",
    [
      "比较动量变化后再比较作用时间，别把冲量和力混为一谈。",
      "反向弹回时，初末动量要带相反的符号。",
      "横轴下方的面积取负。先求总冲量，再与初动量相加。",
      "触地阶段除地面作用力外还有重力。用已知接触时间写出重力冲量。",
      "只看垂直挡板的速度分量，一秒内流来的质量乘这个速度的变化量。",
    ]
  )
  topic(
    "P14-2",
    "把碰前、碰后紧邻的瞬间画出来，先检查系统在哪个方向外力冲量可忽略。若还要上坡，另起一段处理能量。",
    "碰撞过程中系统动量守恒，就能断定碰撞前后总动能相同。",
    false,
    "两物体碰后粘在一起，若外力冲量可忽略，总动量仍守恒，部分动能会转化为内能。",
    [
      "把两车合成一个系统，两车间的相互作用冲量相加会怎样？",
      "用总动量除以总质量得到共同速度，再比较碰前、碰后的总动能。",
      "射程等于水平速度乘飞行时间。高度相同时，可约去共同的飞行时间。",
      "碰后速度同时是上坡初速度。上坡时还要检查是否存在摩擦做功。",
      "选取水平分量列动量守恒，竖直方向的地面冲量不能忽略。",
    ]
  )
  topic(
    "P14-3",
    "在同一条水平轴上画出两物体相对地面的速度或位移。题给相对速度时，先用两个对地速度之差表示它。",
    "人和船原先静止，水平外力可忽略时，人走向船头，船会向船尾方向移动。",
    true,
    "系统水平总动量始终为零。人在岸边参考系中向前运动时，船必须向后运动。",
    [
      "动量大小相同时，用 $E_k=p^2/(2m)$ 比较动能。",
      "若初始总动量为零，反冲物和球的动量等大反向。",
      "人相对船走的距离，等于人对地前进距离加上船后退的距离。",
      "设抛后车对地速度为 v，包的对地速度为 $v-5$。把二者都代入动量方程。",
      "把两人的对地位移取相反符号，用质量乘位移的代数和为零列式。",
    ]
  )
  topic(
    "P15-1",
    "把平衡位置定为原点，标出两端点。用离平衡位置的距离判断回复力和势能，用运动方向判断速率正在增大还是减小。",
    "简谐运动中，物体到达端点时速度和加速度都为零。",
    false,
    "端点处位移最大，回复力和加速度的大小也最大，速度只是暂时降到零。",
    [
      "回复力总指向平衡位置。把这个方向和速度方向放在同一数轴上。",
      "每完成半个周期经过两个振幅的路程，余下时间从对应端点算起。",
      "总能量为 $kA^2/2$，当前位置的弹性势能为 $kx^2/2$。",
      "粘合瞬间按水平方向动量守恒求新速率，之后再用新总质量计算振幅。",
      "用当前位置动能占总能量的比例，求势能占比，再从位移平方与振幅平方之比求位置。",
    ]
  )
  topic(
    "P15-2",
    "从悬点量到球心，记下若干次全振动的总时长。若有外界周期性驱动，另外写出驱动周期。",
    "小角度单摆在同一地点，把摆长增至四倍，周期增至两倍。",
    true,
    "周期与摆长的平方根成正比。摆长量到球心，不能只量裸露的摆线。",
    [
      "相邻两次经过平衡位置时方向相反。回到同一位置且同向才完成一个周期。",
      "用 $T^2=4\\pi^2L/g$，比较周期平方的比值与摆长比值。",
      "共振时驱动频率接近固有频率，先把每秒次数换成周期。",
      "周期平方差与有效摆长之差成正比，固定的长度误差在相减时消去。",
      "实际用时相同，周期变长时完成的全振动次数怎样变化？",
    ]
  )
  topic(
    "P16-1",
    "先读横轴，位置轴上的横向间隔表示距离，时间轴上的横向间隔表示时长。在波形图上标一个质点，观察波形移过后它的位置。",
    "横波向右传，一个波峰上的质点也会随波峰一直向右走。",
    false,
    "向右传播的是振动状态。介质质点在原来的平衡位置附近上下振动。",
    [
      "原位置下一刻的高度来自左边哪一个点？",
      "在两图上找同一振动状态的相邻重复处，读出波长与周期，用前者除以后者。",
      "传播所需时间等于两点间距除以波速。把下游的时刻减去这段时间。",
      "质点振动时长等于观察时刻减去波抵达时刻。再与周期相比。",
      "向下起振后依次经过波谷、平衡位置、波峰。把这段时间从总用时中扣除。",
    ]
  )
  topic(
    "P16-2",
    "先在两帧图中找一个峰和一个同向过零点。分别沿左、右两个方向量出最短平移距离，保留整波长的可能性。",
    "两次拍下的周期波形完全重合，期间波仍可能向前传播了几个波长。",
    true,
    "周期波每平移一个波长就重合一次。只有另给波速范围等约束，才能排除多余的解。",
    [
      "整波长平移不会改变画面。用总距离除以波长，考察余数。",
      "向右移一段与向左移另一段可以得到同一波形，两个最短正位移之和是多少？",
      "最短平移量加上整倍波长，逐个检查是否落在允许的位移区间。",
      "先看指定点向上还是向下，再判断应把哪一侧的波形移到这个点。",
      "设观察到的时差为 $\\Delta t$，将可能的传播时间写成时差和整周期的和再筛选。",
    ]
  )
  topic(
    "P16-3",
    "确定波源的频率、振动方向和初相。若有两个相干波源，先画出到观察点的两条路径，再比较路程差和波长。",
    "两列同频波在某点始终相互削弱，这个点的位移就始终为零。",
    false,
    "振动方向相同、反相到达时，合振幅等于两个振幅之差的绝对值。还要振幅相等才始终静止。",
    [
      "数波峰时用人相对波峰的接近速度。空气并没有因人走动而改变。",
      "跨界后先锁定频率，再比较 $\\lambda=v/f$。",
      "检查两波源的初相是否相同，再把路程差除以波长。",
      "若波源间距为 L，两段距离是 x 与 $L-x$。按路程差的绝对值分别计数。",
      "同相源相消时路程差为奇数个半波长。把波长换成声速除以频率，检查起始频率。",
    ]
  )
  topic(
    "P17-1",
    "经过入射点作界面的垂线，所有入射角、折射角都从这条法线量起。换到第二个界面时，必须再画一条法线。",
    "光由空气斜射入折射率更大的玻璃，增大入射角到一定值就会全反射。",
    false,
    "全反射要求光从光密介质射向光疏介质，且入射角超过临界角。方向相反时不满足第一个条件。",
    [
      "波源决定频率，介质决定传播速率，再用两者求波长。",
      "把两侧折射率和角度配成 $n_1\\sin i=n_2\\sin r$，用较大的折射率对应较小的角检查。",
      "画出两段法线与同一条内部光线的夹角，利用它们互余。",
      "临界光线在水中与法线的夹角为 C，光源深度为直角三角形的邻边。",
      "把入射侧的 $n_1\\sin i$ 除以出射介质折射率，检查所得正弦值是否可能。",
    ]
  )
  topic(
    "P17-2",
    "先区分要测条纹位置、辨认振动方向，还是求波长。测条纹时在尺上标出两端中心线，再数间隔。",
    "双缝干涉实验中，其他条件不变，把屏放远会使相邻亮纹中心的距离增大。",
    true,
    "在小角度近似下，条纹间距与缝到屏的距离成正比。移动屏幕没有改变光的频率。",
    [
      "偏振片改变的是可通过的振动方向。想想这种方向能否垂直于传播方向。",
      "两端亮纹的序号相减才是间隔数。",
      "由 $\\Delta x=L\\lambda/d$ 解出波长，d 是两缝间的距离。",
      "若两条亮纹重合，到中央亮纹的距离同时是两种间距的整数倍。找最小正整数解。",
      "频率不变时波长与波速同比改变。保持装置不变再比较条纹间距。",
    ]
  )
  topic(
    "P18-1",
    "先标出导线中约定电流方向和磁场方向，再用左手定则定力。导轨倾斜时另画侧视图，沿导轨列式。",
    "匀强磁场中，通电直导线与磁场平行时，所受安培力为零。",
    true,
    "只有垂直磁场的有效长度产生安培力。平行时这部分长度为零。",
    [
      "先删去所有平行于电流或磁场的力，再用左手判断剩余方向。",
      "若给的是导线和磁场的夹角，用 $F=BIL\\sin\\theta$。",
      "在匀强磁场内，从导线入端向出端画一根有向线段代替弯曲路径。",
      "平衡时安培力抵消沿斜面向下的重力分量。磁场反向后两个力是否同向？",
      "先求磁铁给导线的力，反向画在磁铁上，再比较秤对磁铁的支持力如何变。",
    ]
  )
  topic(
    "P18-2",
    "",
    "带电粒子垂直射入匀强磁场后，若只受洛伦兹力，动量会改变而动能保持不变。",
    true,
    "洛伦兹力始终与速度垂直。速度箭头转向，长度不变，所以动量方向改变，动能不变。",
    []
  )
  topic(
    "P18-3",
    "把装置分成加速、选速和偏转三段。每段只写这一段的场和受力，检查上段出口速度能否直接作为下段入口速度。",
    "在速度选择器中，刚好不偏转的粒子一定不受力。",
    false,
    "电场力与磁场力可以同时存在且相互抵消。电荷变号时两个力都反向，仍可能直行。",
    [
      "电荷量变化时两种力按同样的倍数变化。先检查两个力是否反向。",
      "当速度垂直磁场，令电场力与磁场力大小相等，约去电荷量。",
      "先列加速电压做功等于动能增量，再把磁场半径关系中的速率消去。",
      "由 $T=2\\pi m/(qB)$ 求正离子的周期。半径取盒子允许的最大值再求速率。",
      "先用直线通过的条件求速率，把测得的距离除以二后再作为轨道半径。",
    ]
  )
  topic(
    "P19-1",
    "选定线圈正面，画原磁场方向，再判断磁通量在增加还是减少。求感应电荷量先比较两端状态，求电流再看变化快慢。",
    "感应电流的磁场始终与原磁场方向相反。",
    false,
    "原磁通量减小时，感应磁场与原磁场同向才能阻碍这种减小。先问变化，再定方向。",
    [
      "若要减缓原磁场的减弱，新磁场应增强还是削弱原来的磁场？",
      "用每匝的磁通量变化乘匝数，再除以变化时间求平均感应电动势。",
      "固定同一个正面，把翻转前后的磁通量当作带符号的量相减。",
      "先用磁通量图线的斜率表示各段电流，再分别对电流和电流平方作时间累计。",
      "在电阻恒定、忽略自感的闭合回路中，用 $R\\Delta q=N\\Delta\\Phi$ 的大小关系。",
    ]
  )
  topic(
    "P19-2",
    "把切割磁感线的导体棒标成电源，圈出整个闭合回路。先算电动势和电流，再回到棒上画安培力。",
    "一根金属棒在磁场中切割磁感线，开路时两端可能有电势差。",
    true,
    "自由电荷分离后可形成电场。没有闭合通路时，仍可能有端电压，却没有持续的感应电流。",
    [
      "先想象一个正电荷随棒运动，它会被磁场推向哪一端？",
      "三者互相垂直时 $E=BLv$。把棒与其余回路的电阻合起来求电流。",
      "先算共同的电流，再用 $I^2R_{\\rm 局部}t$ 求这一部分产生的热。",
      "把 $I=BLv/R$ 代入安培力，速度稳定时检查沿运动方向的合力是否为零。",
      "切割长度取垂直速度的边，拉力作用的位移取平行速度的边。用焦耳热复核外力功。",
    ]
  )
  topic(
    "P19-3",
    "先在图上标出电流或磁通量正在怎样变化，再沿可能的闭合路径画感应电流。开关断开后还要重新找回路。",
    "线圈中有很大的恒定电流，便会一直产生很大的自感电动势。",
    false,
    "在线圈结构固定时，自感电动势取决于电流变化的快慢，电流稳定时自感电动势为零。",
    [
      "相邻线圈的磁通量是否还在变化？先比较通电瞬间和稳定以后。",
      "用自感系数乘电流变化率的大小。",
      "把金属片上的开槽画出来，判断原先的大范围涡流还能否闭合。",
      "开关刚断开时，电感线圈会维持原电流方向。沿新的通路找灯泡中的电流。",
      "铜环的磁通量在磁铁接近和离开时分别怎样变化？两种作用对运动各起什么效果？",
    ]
  )
  topic(
    "P20-1",
    "先圈出题目要求的是峰值、有效值、平均值还是某时刻的瞬时值。求热量时写一个周期内的电流平方与用时。",
    "一周期内通过电阻的净电荷量为零，电阻仍可能发热。",
    true,
    "正反电流贡献的电荷量可以抵消，而电流平方不会因方向相反而变成负数。",
    [
      "感应电动势与磁通量图线的斜率有关。极值处切线怎样？",
      "从正弦式读出角频率，除以 $2\\pi$ 才是频率。",
      "由 $E_m=NBS\\omega$ 求峰值。先转为有效值，再用总电阻求电流。",
      "各段分别计算 $I\\Delta t$ 与 $I^2R\\Delta t$，再各自相加。",
      "令一周期的总热量等于 $I_{\\rm 有效}^2RT$，若波形并非正弦，不要直接套用正弦电流的峰值换算。",
    ]
  )
  topic(
    "P20-2",
    "在变压器两端分别标原、副线圈电压，把输电线另画成电阻。分开写理想变压器的功率关系和线路损失。",
    "理想变压器提高输出电压的同时也把输出功率按相同倍数放大。",
    false,
    "理想变压器输入、输出功率相等。纯电阻负载下，升压时副线圈电流比原线圈电流小。",
    [
      "副线圈端电压一定时，用负载电阻判断输出功率如何变化。",
      "列出两侧电压与匝数之比相等的式子。",
      "送端功率除以送端电压得到线路电流，再算 $I^2R_{\\rm 线}$。",
      "先按 $U_{\\rm 收}=U_{\\rm 送}-IR_{\\rm 线}$ 求收端电压，再用第二个变压器的匝数比。",
      "把副边电压代入 $P=U_2^2/R$，再把功率写成原边电压平方除以等效电阻。",
    ]
  )
  topic(
    "P21-1",
    "画出电容器电荷量与线圈电流的两个极端状态，用四分之一周期串起来。能量只看大小，电流方向需额外标出。",
    "理想 LC 回路中，电容器完全放电的一瞬间，线圈中的磁场能最大。",
    true,
    "电容器电场能降为零，理想回路没有能量损失，此时能量都在线圈磁场中。",
    [
      "电场能减小时，能量向哪一个元件转移？",
      "$T=2\\pi\\sqrt{LC}$。若只改变电容，用周期之比先消去电感。",
      "令最大电场能 $CU_m^2/2$ 等于最大磁场能 $LI_m^2/2$。",
      "若电荷量按正弦规律变化，把它平方后，重复一次所需的时间是多少？",
      "相邻两次磁场能最大时，电流方向相反。把这个时间间隔与电流周期联系起来。",
    ]
  )
  topic(
    "P21-2",
    "接收信号先分清选频和解调。遇到回波计时就在时间轴上分别标发射、反射、接收三个时刻。",
    "雷达从发射到收到回波用了 t 秒，目标距离就等于 ct。",
    false,
    "同一个信号往返各走一次雷达到目标的距离。静止目标距雷达为总路程的一半。",
    [
      "调谐电路让某个载频的响应较强，哪一步再从中恢复声音信息？",
      "波速乘往返时间后，还要按传播的次数分摊。",
      "真空中 $\\lambda=cT$，谐振周期由电感和电容共同决定。",
      "设前沿返回时刻为 t。要求 t 不早于发射结束，且 t 加脉冲持续时间不晚于下一次发射。",
      "回波时间差换算的是两条往返路程之差，固定延迟在相减后消失。",
    ]
  )
  topic(
    "P22-1",
    "把标定曲线的横、纵轴和单位抄到草图中。先查输入为零时的读数，再用两个标定点求斜率。",
    "线性传感器的示数翻倍，被测量必定也翻倍。",
    false,
    "若直线有非零截距，应先扣除零点输出。成正比的是扣除零点后的信号与被测量。",
    [
      "把空载读数与零比较，检查公式中是否需要保留常数项。",
      "把测得的电压减去零摄氏度的输出，再除以每度对应的电压变化。",
      "将读数换算成支持力再减重力。所得是竖直合力。",
      "挡光片越窄，速度越接近瞬时值，但相同的计时不确定度占总时间的比例如何变化？",
      "先用标定斜率把输出变化换成压强差，再除以 $\\rho g$。",
    ]
  )
  topic(
    "P22-2",
    "在电路上把取样的两个端点涂亮，先判断传感器阻值怎么变，再判断被测的那段分压怎么变。",
    "恒压下，串联电路中某个电阻的阻值增大，它分得的电压可以同时增大。",
    true,
    "与定值电阻串联时，变化电阻占总阻值的比例增大，即使电流变小，它的分压也会增大。",
    [
      "先判断干路电流，再用定值电阻的压降间接判断传感器分压。",
      "把两段电压之比写成对应两段电阻之比。",
      "触发电压给出了一段分压，用总电压减它得到另一段。",
      "每次经过阈值时，先写当前装置处于开还是关，再选对应的触发条件。",
      "取样端要满足压力越大电压越低。断路后从定值电阻的电流入手判断取样电压。",
    ]
  )
  topic(
    "P23-1",
    "区分显微镜下的颗粒和周围的分子。读势能图时先标平衡距离，再看分子实际往哪边移动。",
    "分子间距离越小，分子势能就一定越低。",
    false,
    "从很远处靠近时吸引占主导，势能下降。越过平衡距离后继续靠近，斥力占主导，势能上升。",
    [
      "显微镜中的颗粒比水分子大得多，周围分子的撞击能否时刻抵消？",
      "将摄氏温度换成开尔文后再求比。",
      "分子力做正功时势能减小，做负功时势能增大。分开看两段。",
      "总机械能不变，先在图中找势能最低点。其左侧再向左运动时，力与位移是否同向？",
      "观察的是颗粒的无规则运动，温度反映的是大量分子的平均动能。",
    ]
  )
  topic(
    "P23-2",
    "先把一滴溶液中纯油酸的体积算出来。再把油膜想成一层紧密排布的小球，用体积除以所占面积。",
    "同一滴油酸形成的油膜，若把面积估得偏大，算出的分子直径会偏小。",
    true,
    "单层模型中厚度等于体积除以面积。分子直径取这个厚度的估计值。",
    [
      "画两个体积相同、底面积不同的薄层，比较高度。",
      "量筒中体积除以总滴数，再乘纯油酸的体积分数。",
      "面积用有效格数乘单格面积，检查体积与面积是否都按厘米或都按米计算。",
      "每个分子平均占据的空间包括分子间隙。气体中间隙能忽略吗？",
      "将两次 $d=V/S$ 相除，第二次纯油酸体积也要按滴数变化。",
    ]
  )
  topic(
    "P24-1",
    "圈定所研究的气体，给每个状态写出绝对压强、体积、热力学温度。先确认有无漏气和补气。",
    "密闭刚性气瓶从 20 ℃ 加热至 40 ℃，理想气体的压强会变为两倍。",
    false,
    "气体定容时压强与热力学温度成正比。换算成开尔文后再比较，两者相差远不到一倍。",
    [
      "等温时平均平动动能不变。体积减小后，单位体积内有多少分子会撞向器壁？",
      "若表压表示超出外界的部分，先加上大气压。按 $p_1/T_1=p_2/T_2$ 求末态绝对压强。",
      "把水面和水下的气压分别代入 $p_1V_1/T_1=p_2V_2/T_2$。",
      "固定体积下剩余气体的物质的量与 $p/T$ 成正比。用初始值减剩余值才得到放出量。",
      "把所有已经连通且气体可以到达的容积相加，检查气体总量是否守恒。",
    ]
  )
  topic(
    "P24-2",
    "先画活塞受力图。把刚碰到挡板或刚离开支架的状态单独列一栏，检查此时不同约束分别提供多大的力。",
    "有挡板的活塞在加热时一旦顶住挡板，继续加热仍是等压过程。",
    false,
    "挡板可以给活塞额外的力。若活塞不再移动，加热后体积不变，气体压强上升。",
    [
      "用气体压力、外界压力和活塞重力列竖直平衡条件。",
      "压强差乘以有效面积，才等于额外载荷的重力。",
      "移动阶段按等压过程求临界温度，过了挡板再按等容过程求压强。",
      "活塞与挡板的作用力进入平衡方程。只有体积发生变化的区间才有体积功。",
      "支架托住活塞后，下方气体还需独自承担全部载荷吗？检查体积是否锁定。",
    ]
  )
  topic(
    "P24-3",
    "判断宏观样品的性质时先区分单晶和多晶。遇到液膜就圈出接触线，数清拉动细杆的液面有几个。",
    "一块固体在各方向上的某种性质相同，仍可能由晶体组成。",
    true,
    "多晶体中小晶粒的取向各异，整体可表现出各向同性。还需考察熔化等特征。",
    [
      "把许多方向不同的小晶粒放在一起，宏观测量还能分辨每个晶粒的方向吗？",
      "先看液体能否润湿材料，再判断壁旁的液面相对中央升高还是降低。",
      "每一面的拉力大小等于表面张力系数乘接触线长度。",
      "先将两个表面向上拉力的和与杆重比较，再用平衡条件确定外力方向。",
      "接触线长与半径成正比，液柱重量与半径平方和液柱高度的乘积成正比。",
    ]
  )
  topic(
    "P25-1",
    "把气体圈成系统，能量箭头指向系统内部记正。分别记热传递和外界对气体做的功，再求内能改变量。",
    "气体没有吸热，温度也可能升高。",
    true,
    "绝热压缩时外界对气体做功。理想气体的内能可以增加，温度随之升高。",
    [
      "绝热只说明热量交换为零，边界是否还会移动？",
      "用 $\\Delta U=Q+W_{\\rm 外}$。对外做功对应这一式中哪一项为负？",
      "等压时用压强乘体积增量，立方米和帕斯卡相乘得到焦耳。",
      "同一份理想气体的始末温度决定内能变化。路径下的有向面积表示气体对外做功。",
      "刚性容器排除了体积功，搅拌轴仍向气体输入能量。用内能增量减去这部分输入。",
    ]
  )
  topic(
    "P25-2",
    "给热机或热泵画出高温端、低温端和外界做功的三根箭头。完整循环后工质回到原状态，核对输入输出能量。",
    "只要能量守恒，循环热机就能把从单一热源吸收的热量全部变为功而不产生其他影响。",
    false,
    "能量守恒只检查数量。热力学第二定律还限制能量转化的方向和条件。",
    [
      "比较一次等温膨胀和回到原状态的整个循环，恢复初态还需要什么过程？",
      "吸收的热量减去放出的热量，得到净输出功。效率的分母是吸热量。",
      "冰箱向房间放出的热量来自从房间吸走的热和室外电源输入的电能。",
      "压强与体积图中，向右走按正功，向左走按负功。用两块面积作差。",
      "给房间的供热量包括电功和从室外吸收的热，先看题目求其中哪一个。",
    ]
  )
  topic(
    "P26-1",
    "画一条能量轴，先标零能级和原子所在能级。画出电子跃迁的箭头，用箭头两端的能级差求光子能量。",
    "同一种原子向低能级跃迁，放出光子的波长越长，能量差就越大。",
    false,
    "光子能量为 $hc/\\lambda$。波长越长，对应的能级差越小。",
    [
      "绝大多数粒子穿过和极少数大角度偏转要能同时解释，正电荷应集中还是弥散？",
      "初、末能级都可能为负值。先按能量轴上的高低关系判断是吸收还是发射。",
      "一群原子可以经历多条路径，逐对连接不同能级，各算一次。",
      "把各条可行跃迁的能级差按大小排列，再看最长波长对应哪一端。",
      "先求从当前负能级到零能级所需的能量。剩余的光子能量才转化为自由电子的动能。",
    ]
  )
  topic(
    "P26-2",
    "先比较单个光子能量与金属逸出功，再考虑电子离开金属后电场对它做的功。遏止电压取大小。",
    "单色光频率高于截止频率时，保持频率不变只增加光强，遏止电压可以不变。",
    true,
    "单光子过程里，最快电子的初动能由频率和逸出功决定。增加光强主要增加单位时间内发射的电子数。",
    [
      "光强控制每秒到达的光子数，频率控制单个光子的能量。",
      "用 $eU_c=E_{k,\\max}$，电子伏特与伏特的数值关系来自电荷量 e。",
      "先减去逸出功，再按电子在电场中的实际受力与位移计算电场功。",
      "遏止电压与频率的图线斜率是 $h/e$。相减时逸出功项会消去。",
      "原光子能量等于甲的逸出功加 $eU_c$。将整个和乘频率的变化倍数，再分别比较。",
    ]
  )
  topic(
    "P26-3",
    "先找粒子的动量。题给加速电压时先算动能，题给磁场半径时先用洛伦兹力关系，再换算波长。",
    "一个不带电的运动粒子也可以表现出衍射现象。",
    true,
    "物质波波长取决于动量。电荷量只影响某些获得动量的方法。",
    [
      "一次落点与多次累积形成的分布，哪个能反映波动性？",
      "将同一个普朗克常量在两式中约去，注意动量和波长之比正好相反。",
      "非相对论条件下用 $p=\\sqrt{2mE_k}$ 将动能换成动量。",
      "垂直磁场运动时 $p=\\lvert q\\rvert Br$，代入德布罗意关系。",
      "先用中子的质量和速率求动量，公式中是否需要电荷量？",
    ]
  )
  topic(
    "P27-1",
    "在核符号左边把质量数、电荷数分成两行核对。遇到测年，先列母核数在每个半衰期末还剩多少。",
    "一个放射性原子核经过一个半衰期一定已经衰变了。",
    false,
    "半衰期描述大量同种原子核的统计规律。对单个核，只能说它在这段时间内有一半的概率发生衰变。",
    [
      "把电子的电荷数记为 −1，核反应式的上下两行要分别守恒。",
      "每过一个半衰期，剩下的母核数再乘一次二分之一。",
      "每次 α 衰变质量数减 4、电荷数减 2。用余下的电荷数变化求 β 衰变次数。",
      "从前后两次总计数率中都减掉本底计数率，再比较两者。",
      "初始母核数为现存母核和子核数之和。现存母核占这个总数的几分之一？",
    ]
  )
  topic(
    "P27-2",
    "先核对反应两边的核子数和电荷数，再把各核的比结合能换成总结合能。用总量变化判断吸能或放能。",
    "核反应前后质量数总和相同，反应物的总静质量仍可能更大。",
    true,
    "质量数统计核子个数，静质量还受结合能影响。放能反应中释放的能量对应静质量的减少。",
    [
      "每个核子平均结合得更紧，若要再拆开它，需要提供的能量怎样变？",
      "用反应前总静质量减去反应后总静质量，再乘 $c^2$。",
      "每个核的比结合能乘质量数，同种核有几个还要再乘个数。",
      "用 $E_k=p^2/(2m)$ 求两者的动能比，再按此比例分配总能量。",
      "把拆开原子核需要的能量与组成新核释放的能量分别列出来，再求净值。",
    ]
  )
  topic(
    "P28-1",
    "先明确要比较的是哪一种结果。给能源方案统一服务量和时间，沿每条能量传递路径分别写损耗。",
    "只看两台设备的额定功率，功率小的完成同一任务就一定更省电。",
    false,
    "电能取决于实际功率和用时。功率小但工作时间长，耗电量仍可能更高。",
    [
      "把候选解释逐项代入，看哪一种无法产生实际观测到的结果。",
      "先用功率乘 3600 秒得到每小时做的功，和燃料放热量换成同一单位。",
      "比较完成同样照明所需的总功率，再乘相同的使用时长。",
      "直接供电和先储能后放电经过的环节不同，只对经过电池的那部分计算充放电损失。",
      "夜间用电来自重力势能减少，倒推储能时要除以放电过程的效率。",
    ]
  )
  topic(
    "P29-1",
    "先把信号从发出到被接收的全过程画成折线，用真实路径长求时间。折线的轴向投影才是装置长度。",
    "两次回波的计时都含有相同的固定延迟，作差可以消去这部分延迟。",
    true,
    "两次读数各多加同一个常数，相减时抵消。剩下的时差仍要对应实际多走的路径。",
    [
      "区分测量回波到达的时刻与测量回波频率的变化。",
      "由往返传播总长度反求反射点距离，检查是否需除以二。",
      "用与侧面法线的夹角判断全反射。传播时间用光纤轴向长度除以光速的轴向分量。",
      "从实测时间中扣除不属于信号传播的部分，再乘介质中的传播速率。",
      "相邻底面回波之间多了一次在板内的往返，画出多出的两段路程。",
    ]
  )
  topic(
    "P30-1",
    "在图上标出两个事件，再问哪个参考系看到它们在同一地点发生。长度问题另找物体静止在哪个参考系中。",
    "飞船沿运动方向发出光，地面测得的真空光速应当等于光速加飞船速度。",
    false,
    "不同惯性系测得的真空光速相同。不能把低速情况下的速度相加方法直接用于光。",
    [
      "换一个惯性系观察同一束光，真空中的传播速率还能增加吗？",
      "同地发生的两事件对应固有时间。另一参考系记录的时间间隔应更长。",
      "用运动方向上的 $L=L_0\\sqrt{1-v^2/c^2}$，先辨认哪一个是已知的收缩长度。",
      "先求飞船参考系中的星际距离，再与飞船上经历的时间对应。",
      "把固有时间与空间站时间之比写成 $\\sqrt{1-v^2/c^2}$，平方后解速度比。",
    ]
  )
  topic(
    "P31-1",
    "在碰撞前、碰撞刚结束、后续运动终点分别画一道竖线。先解决短时碰撞，再把碰后速度带入下一段。",
    "两个物体碰后一起滑上光滑斜面，可以直接把碰前总动能全部换成重力势能。",
    false,
    "粘合碰撞通常损失机械能。要先求碰后的共同速度，光滑上升阶段才可以只看动能与重力势能的转换。",
    [
      "区分内力使物体形变的阶段和支持力垂直速度的阶段。",
      "分别写碰前和碰后总动能，粘在一起后质量也要相加。",
      "碰撞时先守恒水平方向动量，摆动时用共同速度和上升高度建立能量关系。",
      "每通过一次粗糙段都要计一次摩擦耗能。弹簧复原时是否把储存的能量还给物体？",
      "最大压缩量先确定木块碰后动能，再将木块速度代入碰撞动量关系求弹丸速度。",
    ]
  )
  topic(
    "P31-2",
    "沿板建立相对位置轴，把滑块初位置标为零。先计算共速所需的相对位移，再把它与滑块到板端的距离比较。",
    "木板和滑块都向右运动时，滑块相对木板仍可能向左滑。",
    true,
    "只要滑块的对地速度小于木板的对地速度，滑块相对板的速度就是向左的。",
    [
      "在板的参考系中画滑块速度，滑动摩擦力应当指向相反方向。",
      "总动量除以总质量得到共速值。比较动能前后差判断生热。",
      "相对速度随时间线性变化时，用初末相对速度的平均值乘用时。",
      "若按足够长的假设算出的相对位移超过板长，实际的运动在哪一步已经结束？",
      "用滑块速度减木板的带符号速度，求初始相对速度。余下板长要扣去相对滑动距离。",
    ]
  )
  topic(
    "P31-3",
    "从最高点往前后两侧看。向前检查小球能不能贴着轨道到达，向后用落差和接收区限制平抛初速。",
    "小球沿竖直圆轨道内侧上滑，只要初动能恰好等于升到最高点所需的重力势能增量就能贴轨到顶。",
    false,
    "单侧内轨只能向圆心推球。在最高点仍需要足够速率，否则到顶前就已脱轨。",
    [
      "先判断支持力能否背离圆心，再写最高点的合力。",
      "令顶点支持力为零求临界速度，再用直径和重力势能差倒推最低点。",
      "先用真实落差算时间，再把顶点的切向速度作为水平初速度。",
      "从接收区求出水平初速度区间，取它与贴轨所需速度范围的交集。再求底部支持力。",
      "离轨点相对地面的高度不一定等于直径。由射程反求速率后检验支持力是否非负。",
    ]
  )
  topic(
    "P32-1",
    "在场区交界处画速度箭头。在电场中用功或分运动求速度，在磁场中作速度垂线找圆心，取沿运动方向遇到的第一个边界。",
    "在匀强磁场里只受洛伦兹力的带电粒子，出射速度可以和入射速度方向不同而大小相同。",
    true,
    "磁场力垂直于瞬时速度，只改变动量方向。边界位置决定它转过多少角度。",
    [
      "从圆心横坐标加上半径，和右边界的横坐标比较。",
      "先由动能定理得到入磁场的速率，再按 $r=mv/(\\lvert q\\rvert B)$ 画圆。",
      "在对边作切点半径，它垂直于该边。再从圆心量到入射点。",
      "出口处半径垂直速度，用直角三角形求分量。进入电场后令竖直分速度为零求上升时间。",
      "先确定圆心与上边界的距离。出射速度方向由半径的垂线给出，检查电场能否把速度降到零。",
    ]
  )
  topic(
    "P32-2",
    "把两棒之间围成的区域涂出来。先看间距怎么变，再分别画安培力，最后用系统动量与动能变化相互校验。",
    "两根棒在同一匀强磁场里等速同向移动，回路可以没有感应电流。",
    true,
    "棒间距不变时，回路面积和磁通量都可以保持不变，两棒的动生电动势相互抵消。",
    [
      "把两棒扫过的有向面积作差，再判断是否有净磁通量变化。",
      "磁通量变化率的大小等于 B 乘轨距再乘相对速率。",
      "先用总动量求共同速度，再用初、末动能差求回路产生的热。",
      "单棒受到的安培力冲量大小等于 $BLq$，其中 q 为通过回路的净电荷量大小。",
      "两棒的冲量等大反向。分别求末动量和末速度，再将两者动能相加。",
    ]
  )
  topic(
    "P33-1",
    "先写实验遵循的原理式，把它改写成纵轴量等于斜率乘横轴量再加截距。标明哪些误差只平移直线。",
    "实验拟合直线经过原点附近，就可以随便取一个测量点与原点连线求斜率。",
    false,
    "零点误差可能产生截距。应在拟合线上取相距较远的两点作差，减小读数误差的影响。",
    [
      "若坐标轴有速度平方和位移，先写 $v^2-v_0^2=2ax$。",
      "纵坐标的差除以横坐标的差。先保留单位，再用原理式判断斜率含义。",
      "若宽度测成原来的 k 倍，测速结果随之变为 k 倍。再看纵坐标用的是速度的几次方。",
      "实际落差是 $h+d$。由平抛的两个分运动消去时间，比较直线的斜率和截距。",
      "将 $v^2=v_0^2+2(F-f)x/m$ 按 F 整理。改变相同的初速度，哪一项随之改变？",
    ]
  )
  topic(
    "P33-2",
    "标出电表测的是哪一段电流或电压，再从电路方程中单独解出纵轴表示的量。先对照轴名，后读截距。",
    "同一电路的拟合图交换横轴和纵轴后，截距的物理含义通常也会变化。",
    true,
    "把原来的关系式移项，常数项会随之改变。纵轴截距要在新横轴量为零时重新解释。",
    [
      "把 $1/I$ 单独留在一边，将随 R 变化和不随 R 变化的项分开。",
      "若纵轴是 $1/I$、横轴是 R，斜率为 $1/E$，再利用截距求内阻。",
      "计算最小外阻对应的电流，除电阻箱以外，检查电路里还有哪些串联电阻。",
      "写成 $R=E(1/I)-R_{\\rm 固定}$，这里的固定部分要包含电源内阻和电流表内阻。",
      "干路电流是 $U/R+U/R_V$。用串联电阻的压降求电动势，再把等式两边除以 U。",
    ]
  )
})()
;
// model-decisions.js
'use strict'
// One first decision per model. The three explanations follow the choices after shuffling.
// labels align with levels 0–4. prerequisites are links for optional review, never locks.
const modelDecisions = {
  'C01-1': {
    labels: ["纯净物判断", "物质转化", "粒径与过滤", "渗析除杂", "丁达尔效应"],
    prerequisites: [],
    prompt: "一杯液体能通过滤纸，怎样初步判断滤液中有没有胶体粒子？",
    choices: ["用一束可见光照射，从侧面与蒸馏水对照", "再通过同样的滤纸一次", "检查液体是否透明"],
    reasons: [
      "胶体粒子可以散射可见光。侧面能否看见光路是一条判断线索。",
      "胶体粒子通常也能通过滤纸，重复过滤不能有效区分。",
      "许多胶体和溶液看起来都透明，肉眼观察不足以区分。",
    ],
  },
  'C01-2': {
    labels: ["电离条件", "旁观离子", "沉淀比例", "沉淀与中和并行", "过量判断"],
    prerequisites: ["C01-1"],
    prompt: "氢氧化钡和硫酸氢钠的稀溶液按指定比例混合。写总离子方程式，先做什么？",
    choices: ["把两种溶质拆成离子，分别核算沉淀和中和用量", "只看钡离子是否已经全部沉淀", "把每个硫酸氢根当成两个氢离子"],
    reasons: [
      "钡离子和硫酸根一一结合，氢离子与氢氧根也一一结合，两组不一定同时耗尽。",
      "还有酸碱中和要处理，氢氧根用量不一定与钡离子相同。",
      "硫酸氢钠中每个化学式只有一个可电离的氢。",
    ],
  },
  'C01-3': {
    labels: ["有色离子排除", "隐含酸碱性", "电荷守恒", "试剂引入干扰", "多离子分步检验"],
    prerequisites: ["C01-2"],
    prompt: "检验原溶液中的氯离子，准备先加酸再加硝酸银。为什么选用稀硝酸？",
    choices: ["除去能干扰检验的碳酸根等，又不带入氯离子", "稀盐酸也可以，酸性相同", "为了使氯化银先溶解再析出"],
    reasons: [
      "把每种试剂新增的离子写在旁边，就能检查证据是否来自原样。",
      "盐酸本身会引入氯离子，沉淀可能完全来自检验试剂。",
      "氯化银不溶于稀硝酸，酸化是为了排除其他干扰。",
    ],
  },
  'C01-4': {
    labels: ["氧化剂与还原剂", "价差与电子数", "歧化比例", "酸性配平", "过氧键变价"],
    prerequisites: ["C01-2"],
    prompt: "氯气反应后同时生成氯离子和氯酸根。求两类产物的量比，先标什么？",
    choices: ["两条路径上每个氯原子的价态变化", "按一个氯分子含两个原子，把它们平均分给两种产物", "只看两种产物离子的电荷"],
    reasons: [
      "从 0 到 −1 得一个电子，从 0 到 +5 失五个电子。按电子得失相等配比。",
      "原子数对得上还不够，两边的电子得失也要相等。",
      "两种离子都带一个负电荷，氯在其中的化合价却不同。",
    ],
  },
  'C02-1': {
    labels: ["钠与盐溶液", "过氧化钠放氧", "分步耗酸", "受热失重", "混合碱组成"],
    prerequisites: ["C01-2", "C01-4"],
    prompt: "向碳酸钠溶液逐滴加少量稀盐酸并充分搅拌，开始时没有气泡。先写哪一步？",
    choices: ["碳酸根结合一个氢离子变为碳酸氢根", "碳酸根直接消耗两个氢离子并全部放出气体", "没有气泡就认定两种溶液未反应"],
    reasons: [
      "溶液中碳酸根过量，先完成第一步质子转移，再继续加酸才明显放出气体。",
      "这适合酸足量的总反应，忽略了开始时的加料顺序。",
      "没有气体也可以发生离子反应，观察不到明显现象不等于没有变化。",
    ],
  },
  'C02-2': {
    labels: ["漂白成分", "光照变化", "有效氯电子数", "总氯与有效成分", "分解路径"],
    prerequisites: ["C01-4"],
    prompt: "含氯溶液中只有氯离子和次氯酸根含氯。求次氯酸根的量，优先用哪条数据？",
    choices: ["全部转为氯离子时接受的电子量", "转化后氯离子的总量", "溶液总体积"],
    reasons: [
      "只有次氯酸根中的氯从 +1 降到 −1，每摩尔接受两摩尔电子。",
      "这个数还包含原来就有的氯离子，不能独立确定次氯酸根。",
      "体积只告诉你溶液有多少，还缺少能区分两种溶质的量。",
    ],
  },
  'C02-3': {
    labels: ["化学式计数", "质量与物质的量", "分子与原子总数", "结晶水", "轻重水电子数"],
    prerequisites: [],
    prompt: "两瓶等质量的普通水和重水。比较总电子数，先比较什么？",
    choices: ["用各自的摩尔质量换算分子数", "认为等质量就有相同分子数", "给每个氘多算一个电子"],
    reasons: [
      "两种分子中电子数相同，但同样质量的重水含有的分子数更少。",
      "同样质量要先除以各自的摩尔质量，二者不同。",
      "氘比氕多一个中子，核电荷和中性原子的电子数相同。",
    ],
  },
  'C02-4': {
    labels: ["气体摩尔体积条件", "体积换算", "混合气质量差", "燃烧后气体体积", "相对密度"],
    prerequisites: ["C02-3"],
    prompt: "同温同压下，某混合气体相对氢气的密度为 15.5。求组成前，先把这条数据换成什么？",
    choices: ["平均摩尔质量", "直接用 15.5 作气体的摩尔质量", "把密度比当成两种成分的体积比"],
    reasons: [
      "同温同压下气体密度比近似等于摩尔质量比。将氢气的摩尔质量乘给定比值。",
      "15.5 是相对氢气的比值，氢气以双原子分子存在。",
      "参照物是氢气，题目并没有给出两种组分的体积比例。",
    ],
  },
  'C02-5': {
    labels: ["容量瓶操作", "规格与称量", "稀释计算", "浓度误差", "混合与限量"],
    prerequisites: ["C02-3"],
    prompt: "需用 230 mL 一定浓度的溶液，只有 250 mL 的合适容量瓶。算称量质量前先确定什么？",
    choices: ["按容量瓶规格配成 250 mL", "按 230 mL 算溶质，定容到刻度线", "量取 250 mL 水再加入溶质"],
    reasons: [
      "容量瓶只在刻度线处准确标定体积。按 250 mL 算好溶质，再取出需要的体积。",
      "溶质量按较小体积算，最后定容体积更大，浓度偏小。",
      "目标体积是最终溶液体积，加溶质后总体积会变。",
    ],
  },
  'C03-1': {
    labels: ["亚铁沉淀转化", "铁与铁离子反应", "过量铁计量", "变价检验顺序", "电子守恒定量"],
    prerequisites: ["C01-4", "C01-3"],
    prompt: "怀疑样品含亚铁离子，想通过氧化后用硫氰酸钾显色来验证。先检查什么？",
    choices: ["另看未氧化的样品是否已有铁离子显色", "先把所有铁都氧化成三价", "只加硫氰酸钾，不显红就判有亚铁离子"],
    reasons: [
      "原样若已含三价铁，氧化后显红不能单独证明原来含二价铁。",
      "氧化抹去了原有价态的区别，观察到的红色来源不明。",
      "未显红也可能是两种铁离子都没有，需要后续氧化验证。",
    ],
  },
  'C03-2': {
    labels: ["选材约束", "残渣法", "合金放氢量", "分步反应", "增重测组成"],
    prerequisites: ["C01-4", "C02-3"],
    prompt: "铁铜合金与足量稀盐酸充分反应，称得洗净干燥的残渣。倒推铁含量先确认什么？",
    choices: ["哪种金属在给定条件下不会溶解", "用两种金属的平均摩尔质量去除总质量", "把残渣当成析出的铁"],
    reasons: [
      "铁能与稀盐酸放氢，铜留下。残渣质量可用来求铜质量。",
      "组分比例未知，不能先假定每种金属的物质的量相等。",
      "铜不能从相应盐溶液中置换铁，酸消耗的反而是铁。",
    ],
  },
  'C04-1': {
    labels: ["同位素", "质子中子电子", "天然丰度", "同位素组合", "离子反推核素"],
    prerequisites: ["C02-3"],
    prompt: "给出氯的某种阴离子，质量数 37，核电荷数 17，带一个负电荷。先把哪两个数相减求中子数？",
    choices: ["质量数减质子数", "质量数减电子数", "质子数减电荷数"],
    reasons: [
      "质量数是质子数与中子数之和。得到一个电子不改变原子核。",
      "阴离子中电子数比质子数多，不能再用它替代质子数。",
      "这个关系可以反推核外电子数，不能求中子数。",
    ],
  },
  'C04-2': {
    labels: ["同周期半径", "等电子离子", "最高价含氧酸", "电子层定位", "连续元素推断"],
    prerequisites: ["C04-1"],
    prompt: "钠离子和镁离子都具有十电子结构。比较半径优先看什么？",
    choices: ["同电子层结构下核电荷的大小", "把各自中性原子的电子层数直接沿用", "比较相对原子质量"],
    reasons: [
      "电子数和排布相同，核电荷越大，吸引越强，半径通常越小。",
      "形成离子后最外层电子已移走，需要比较实际离子结构。",
      "质量还取决于中子数，不能直接表示原子核对电子的吸引。",
    ],
  },
  'C04-3': {
    labels: ["化学键分类", "沸腾与分子间作用", "共用电子数", "过氧键计数", "溶解中的微粒变化"],
    prerequisites: ["C04-2", "C01-2"],
    prompt: "想判断氢氧化钠晶体中有几类化学键，先把结构拆到哪一级？",
    choices: ["先分钠离子和氢氧根，再看氢氧根内部", "直接拆成钠、氧、氢三个独立的离子", "把整个化学式看成一个独立分子"],
    reasons: [
      "离子间有离子键，氢氧根中的氧和氢之间有共价键。",
      "氢氧根作为一个整体带负电，氧与氢之间仍有共用电子对。",
      "离子晶体由离子按一定方式排列，化学式表示组成比例。",
    ],
  },
  'C05-1': {
    labels: ["还原性证据", "硫守恒", "氧化耗氧量", "检验干扰", "气体除杂"],
    prerequisites: ["C01-3", "C01-4"],
    prompt: "想检验亚硫酸钠溶液中原本有没有硫酸根。为什么要先排除用稀硝酸酸化的方案？",
    choices: ["它可能在检验过程中生成硫酸根", "酸会把硫酸钡全部溶掉", "硝酸根遇钡离子会生成白色沉淀"],
    reasons: [
      "稀硝酸有氧化性。即使原样未变质，加酸后也可能出现待检离子。",
      "硫酸钡难溶于稀硝酸，关键要查待检物是不是后来才形成的。",
      "硝酸钡可溶，白色沉淀另有来源。",
    ],
  },
  'C05-2': {
    labels: ["氮的化合价", "铜与稀硝酸", "混合气电子账", "吸收补氧", "尾气体积"],
    prerequisites: ["C01-4", "C02-4"],
    prompt: "铜与硝酸反应生成 NO、NO₂ 和硝酸铜，已知两种气体的量。求总耗酸量先做什么？",
    choices: ["按两种气体中氮的价态改变求电子总量", "只将两种气体物质的量相加", "把 NO 与 NO₂ 都按每个氮接受一个电子算"],
    reasons: [
      "电子总量可以反推铜的量，再把留在硝酸铜中的氮和进入气体的氮相加。",
      "这只算了被还原的硝酸。硝酸铜中还有未变价的氮。",
      "NO 中氮的化合价降到 +2，和 NO₂ 中的氮不同。",
    ],
  },
  'C05-3': {
    labels: ["湿润试纸", "氨气收集", "铵根计量", "返滴定", "喷泉压强差"],
    prerequisites: ["C01-2", "C02-5"],
    prompt: "用过量盐酸吸收氨气，再用碱测剩余强酸。求氨气的量，先给碱的用量贴什么标签？",
    choices: ["吸收结束后剩下的强酸当量", "原来加入的全部盐酸量", "全部氨气的量"],
    reasons: [
      "从原有酸量中扣掉剩余的部分，才是氨消耗的量。",
      "吸收氨时已经消耗了一部分，碱只测到余酸。",
      "若氨气更多，剩余酸会更少，两者的变化方向相反。",
    ],
  },
  'C05-4': {
    labels: ["单质与化合物", "玻璃与强碱", "氧化物配比", "硅元素收率", "玻璃放气量"],
    prerequisites: ["C02-3"],
    prompt: "玻璃配方写成 Na₂O·CaO·6SiO₂，原料含两种碳酸盐。求放出的二氧化碳，先追踪哪两种元素？",
    choices: ["钠和钙", "只数成品中的氧", "只看成品中有没有碳"],
    reasons: [
      "从每个配方单位的钠、钙原子数反推碳酸盐用量，碳再转入二氧化碳。",
      "二氧化碳也带走了氧，只数成品会漏掉一部分。",
      "成品里没有碳不代表没使用碳酸盐，碳可能全部逸出。",
    ],
  },
  'C06-1': {
    labels: ["放热与启动", "断键成键计数", "反应热折算", "散热误差", "反求键能"],
    prerequisites: ["C04-3", "C02-3"],
    prompt: "用键能估算合成 2 mol 氨的焓变。写成键放热项，先数什么？",
    choices: ["两个氨分子中 N—H 键的总条数", "氨分子的个数", "氢气分子中 H—H 键的条数"],
    reasons: [
      "一个氨分子含三条 N—H 键，方程式前的系数还要乘进去。",
      "键能按一摩尔指定的键计，一分子里有多条这样的键。",
      "这些键在反应物中，需要断开，对应吸热项。",
    ],
  },
  'C06-2': {
    labels: ["判断正负极", "盐桥离子迁移", "电量与析铜", "副反应分流", "陌生电极"],
    prerequisites: ["C01-4", "C01-2"],
    prompt: "锌铜原电池通过硝酸钾盐桥闭合。要判盐桥里的硝酸根往哪侧走，先看什么？",
    choices: ["哪边电极反应使溶液中正电荷增加", "直接跟着导线中的电子走", "只看哪边是带正号的电极"],
    reasons: [
      "锌失去电子成为锌离子进入溶液，需要阴离子往该侧迁移补偿电荷。",
      "电子沿导线移动，盐桥中的离子负责维持两侧溶液电中性，两种路径不同。",
      "正负极标记表示两极电势高低。判断盐桥迁移需检查溶液中的离子增减。",
    ],
  },
  'C06-3': {
    labels: ["动态平衡", "系数换速率", "曲线斜率和平台", "总量净变化", "平衡判据"],
    prerequisites: ["C02-3"],
    prompt: "恒温恒容密闭容器里二氧化氮和四氧化二氮相互转化。判断颜色不再改变能否说明平衡，先查什么？",
    choices: ["颜色对应的浓度在净反应时会不会变", "气体总质量是否保持不变", "两种物质浓度是否相等"],
    reasons: [
      "只有二氧化氮显色。它的浓度随净反应改变，颜色稳定可以作为判据。",
      "密闭条件下反应过程中总质量本就不变，区分不出是否平衡。",
      "平衡要求正逆反应速率相等，各物质最终浓度不必相等。",
    ],
  },
  'C07-1': {
    labels: ["加成识别", "烷烃异构", "聚合度", "燃烧体积", "等效氢"],
    prerequisites: ["C04-3", "C02-3"],
    prompt: "题目给聚乙烯的平均相对分子质量和乙烯转化率，问平均每条链有几个链节。先找哪个量？",
    choices: ["一个链节的相对质量", "原料的总质量", "先用转化率乘平均相对分子质量"],
    reasons: [
      "加聚没有小分子脱去，一个链节与乙烯的相对质量相同。用整条链的平均相对分子质量除以它。",
      "它与转化率一起可算总产量。总产量不能直接给出一条链的长度。",
      "平均相对分子质量已经描述生成的聚合物，未反应原料不会截短已形成的链。",
    ],
  },
  'C07-2': {
    labels: ["酸醇鉴别", "乙醇氧化", "洗涤分液", "转化与分离", "混合物定量"],
    prerequisites: ["C01-2", "C02-3"],
    prompt: "乙酸乙酯粗品混有少量乙醇和乙酸。判断饱和碳酸钠溶液能否洗涤，第一步做什么？",
    choices: ["分别写酸、醇、酯接触洗液后的去向", "只找碱性最强的洗液", "把酸和醇都算成与碳酸钠反应"],
    reasons: [
      "酸成盐，醇容易进入水层，饱和盐溶液还能减少酯在水中的溶解。",
      "强碱可能使目标酯水解，必须兼顾保留产物。",
      "乙醇进入水层主要依靠溶解，不能简单按酸碱反应计量。",
    ],
  },
  'C07-3': {
    labels: ["营养物质水解", "油脂与蛋白质", "部分水解证据", "链节质量换算", "糖类鉴别"],
    prerequisites: ["C07-2"],
    prompt: "要判断淀粉是否只水解了一部分，先规划哪两项检验？",
    choices: ["分样检查剩余淀粉和还原性产物", "只检查有没有还原性产物", "只看碘液有没有变蓝"],
    reasons: [
      "两项都检出，才同时有原料未耗尽和已经发生水解的证据。",
      "部分水解和完全水解都可能给出阳性。",
      "显蓝只能说明仍有淀粉，无法说明是否已有一部分水解。",
    ],
  },
  'C08-1': {
    labels: ["镁离子沉淀", "除杂顺序", "过量试剂", "过滤与酸化", "由耗酸量反推"],
    prerequisites: ["C01-2", "C01-3"],
    prompt: "粗盐中要用过量氯化钡和碳酸钠除去硫酸根、钙离子。安排顺序前要检查哪个新增杂质？",
    choices: ["过量氯化钡带进来的钡离子", "氯化钡带入的氯离子", "碳酸钠带入的钠离子"],
    reasons: [
      "后加碳酸钠还能把剩余的钡离子沉淀，随后过滤。",
      "粗盐提纯的目标是氯化钠，氯离子本来就是目标盐的组成。",
      "钠离子可保留，过量碳酸根还可以在过滤后用盐酸除去。",
    ],
  },
  'C08-2': {
    labels: ["分馏与裂化", "冶炼方法", "品位与纯度", "回流率", "原料缺口"],
    prerequisites: ["C02-3"],
    prompt: "从矿石炼出生铁，已知铁矿石品位、铁回收率和生铁含铁率。第一步统一用什么计量？",
    choices: ["每一步中铁元素的质量", "把矿石总质量直接乘回收率", "把生铁质量当作纯铁质量"],
    reasons: [
      "铁可从氧化物转成单质，追踪同一种元素才能衔接原料与产品。",
      "回收率只作用于其中的铁，杂质及氧元素都不能算成铁。",
      "生铁还含碳等成分，必须利用含铁率折算。",
    ],
  },
  'C08-3': {
    labels: ["减少氮流失", "原子利用率", "捕集边界", "单位产品比较", "浓度与排放量"],
    prerequisites: ["C02-3"],
    prompt: "两条工艺每批产量不同，一条用水少，另一条用电少。第一步怎样处理表中数据？",
    choices: ["换算成每吨相同规格产品的消耗量", "直接比较每批数据", "把用电量和用水量直接相加排名"],
    reasons: [
      "先统一生产任务再比较各项，若有优劣交叉还需要明确评价依据。",
      "每批完成的生产任务不同，较小的数值可能只因产量较低。",
      "两项单位不同，需额外的换算依据才能合并。",
    ],
  },
  'C09-1': {
    labels: ["催化剂与焓变", "正逆活化能", "键能与计量", "多峰反应", "由焓变求键能"],
    prerequisites: ["C06-1"],
    prompt: "两步反应的能量图有两个峰。判断第二步正向活化能，先从哪儿画竖直箭头？",
    choices: ["中间产物所在的谷底", "最初反应物所在平台", "最终产物所在平台"],
    reasons: [
      "第二步从中间产物开始，用第二个峰顶减去紧邻它左侧的谷底。",
      "第一步已让体系能量改变，不能把起点照搬到第二步。",
      "从右端平台回到第二个峰，读到的是第二步逆向的活化能。",
    ],
  },
  'C09-2': {
    labels: ["反应倒向与倍数", "水的物态", "盖斯消元", "统一燃烧终态", "同素异形体"],
    prerequisites: ["C09-1"],
    prompt: "已知石墨和金刚石各自完全燃烧的焓变，求石墨转化为金刚石的焓变。怎样安排两式？",
    choices: ["保留石墨燃烧式，把金刚石燃烧式反写", "将两式直接相加", "把石墨燃烧式反写，保留金刚石燃烧式"],
    reasons: [
      "两式相加消去相同物态和物质的量的氧气、二氧化碳，金刚石在生成物一边。",
      "两种碳都会出现在反应物一侧，二氧化碳无法消去。",
      "这求出了金刚石变成石墨的焓变，方向与目标相反。",
    ],
  },
  'C09-3': {
    labels: ["散热偏差", "溶液吸热", "限量试剂", "杯体热容", "标定与换算"],
    prerequisites: ["C06-1", "C02-3"],
    prompt: "一份强酸与稍过量的强碱混合测中和反应热。按生成一摩尔水折算，先求哪个量？",
    choices: ["由实际消耗的氢离子的量求生成水的量", "直接用氢氧根的投入总量", "用两杯溶液中原有的水量"],
    reasons: [
      "碱有剩余，生成水的量由氢离子决定。溶液总质量只用于求吸热量。",
      "多出的氢氧根未被中和。",
      "要折算的是反应新生成的水，溶剂水不计入。",
    ],
  },
  'C10-1': {
    labels: ["系数与速率", "浓度变化", "级数与对照", "变量控制", "压强反推速率"],
    prerequisites: ["C06-3", "C02-5"],
    prompt: "比较两种催化剂对同一反应的影响。一杯加催化剂溶液，另一杯加等质量固体催化剂。除温度外先核查什么？",
    choices: ["加入后两杯反应物的起始浓度", "只看最后哪一杯产气更多", "只要催化剂质量相同就可以"],
    reasons: [
      "催化剂溶液可能带入额外溶剂，反应物浓度不同就难以把速率差归因于催化剂。",
      "最终产气量还受投料与反应限度影响，要比较相同进度的用时。",
      "质量相同无法保证反应体系总体积和浓度相同。",
    ],
  },
  'C10-2': {
    labels: ["平衡常数物态", "转化率分母", "平衡浓度", "三段式求解", "反应方向与迁移"],
    prerequisites: ["C06-3", "C10-1", "C02-3"],
    prompt: "某可逆反应开始时反应物和生成物都存在，给出了同温下的平衡常数。填三段式的变化量前，先做什么？",
    choices: ["按起始浓度算反应商，与平衡常数比较", "一律让反应物减少", "按各物质的起始量大小排消耗顺序"],
    reasons: [
      "反应商小于平衡常数时净反应正向进行，反之逆向进行，决定变化量正负。",
      "若起始产物较多，净反应可能向左。",
      "变化量按化学计量数关联，起始量大小不能单独决定方向。",
    ],
  },
  'C10-3': {
    labels: ["惰性气体", "分压计算", "压缩与反应商", "等温两次平衡", "压缩叠加加料"],
    prerequisites: ["C10-2", "C02-4"],
    prompt: "向已平衡的理想气体体系通入惰性气体，温度固定。判断会不会移动，先找哪条条件？",
    choices: ["保持容积不变还是总压不变", "惰性气体的相对分子质量", "只看总压有没有升高"],
    reasons: [
      "定容时原气体分压不变。定压时体积会变，需要重新比较反应商。",
      "在给定温度和体积下，原气体的分压取决于它自身的物质的量。",
      "总压可以因惰性气体而升高，反应气体的分压却未必改变。",
    ],
  },
  'C10-4': {
    labels: ["升温与平衡", "自发方向温度界限", "证据有效性", "实际产量优化", "限度和快慢"],
    prerequisites: ["C10-2", "C09-1"],
    prompt: "给出各温度下反应 5 分钟的转化率和相应平衡转化率。要选 5 分钟内产量最高的温度，先比较哪一列？",
    choices: ["相同投料下 5 分钟的实际转化率", "只比较平衡转化率", "只比较实际值离平衡值的差"],
    reasons: [
      "这是规定时间内实际能完成的转化。再对照平衡列，解释速率和限度的共同影响。",
      "时间有限，平衡上限高的那一组可能还远未达到平衡。",
      "差距小只说明更接近平衡，不能说明实际产量最高。",
    ],
  },
  'C11-1': {
    labels: ["稀释与电离度", "由酸度求电离度", "电离常数", "稀释强弱酸", "游离离子总量"],
    prerequisites: ["C10-2", "C02-5"],
    prompt: "把醋酸加水稀释，题目问游离氢离子的总数，已知前后 pH。先求哪个量？",
    choices: ["把 pH 换成浓度，再分别乘体积", "只要 pH 升高就判总数减少", "按原有醋酸总量不变判氢离子数不变"],
    reasons: [
      "浓度降低的同时体积在变，比较物质的量才能判断游离氢离子数的变化。",
      "pH 直接反映氢离子浓度，忽略了体积增加。",
      "酸的总量守恒，分子与离子之间的分配会随稀释改变。",
    ],
  },
  'C11-2': {
    labels: ["中性与温度", "水解常数", "弱酸根比较", "酸式盐两条路径", "水解反推电离"],
    prerequisites: ["C11-1"],
    prompt: "常温下判断 NaHA 溶液的酸碱性，已知 H₂A 是二元弱酸。先列什么？",
    choices: ["同时列 HA⁻ 继续电离和接受质子的水解", "只写 HA⁻ 继续电离", "只凭弱酸和强碱组成就判碱性"],
    reasons: [
      "前一路生成氢离子，后一路生成氢氧根。比较两种趋势的强弱。",
      "酸式根还可以结合质子，忽略水解可能把碱性盐判成酸性。",
      "还要看酸式根中的氢是否能继续电离，不能当成普通正盐处理。",
    ],
  },
  'C11-3': {
    labels: ["离子价数", "物料守恒", "电荷与酸碱性", "质子守恒", "补全未知粒子"],
    prerequisites: ["C11-2", "C01-3"],
    prompt: "写碳酸钠溶液的电荷守恒。给碳酸根前面填系数，看哪个数？",
    choices: ["每个碳酸根的负电荷数", "一个化学式中碳酸根的个数", "一个碳酸根中的氧原子数"],
    reasons: [
      "电荷守恒比较单位体积内正、负电荷总数。每摩尔二价阴离子带两摩尔单位负电荷。",
      "化学式中的组成比用于物料守恒，电荷式要按微粒带电数加权。",
      "数氧原子适用于氧元素守恒，无法表示这个离子的净电荷。",
    ],
  },
  'C11-4': {
    labels: ["计量点酸碱性", "平行滴定", "半中和点", "过量与读数误差", "两个计量点"],
    prerequisites: ["C11-3", "C02-5"],
    prompt: "用强碱滴定二元酸，曲线上有两个明显的计量点。想用两点间的体积差求原酸量，先写哪一步反应？",
    choices: ["酸式根再失去一个质子", "二元酸一次失去两个质子", "只计算游离氢离子与碱的中和"],
    reasons: [
      "两点间只中和第二个质子，每份原酸在这一段消耗一份碱。",
      "这描述从起始到第二个计量点的总过程，多算了第一段。",
      "弱酸还能继续电离，不能只数某时刻已经游离的质子。",
    ],
  },
  'C11-5': {
    labels: ["离子积判沉淀", "溶解度换算", "过量离子", "除杂酸度范围", "分步沉淀"],
    prerequisites: ["C11-3", "C10-2"],
    prompt: "调高 pH 除去铁离子，同时尽量不损失铜离子。确定可用区间先标哪两点？",
    choices: ["铁离子达到规定残留量、铜离子刚开始沉淀", "两种离子都刚开始沉淀的点", "两种离子都沉淀完全的点"],
    reasons: [
      "前者给出下限，后者给出上限。只有两项要求同时满足才有可用范围。",
      "刚开始生成铁的沉淀，不代表杂质已除到要求的程度。",
      "铜也完全沉淀就损失了目标离子。",
    ],
  },
  'C12-1': {
    labels: ["电子路径", "介质配平", "燃料耗氧量", "总反应拆分", "惰性电极"],
    prerequisites: ["C06-2", "C01-4"],
    prompt: "碱性氢氧燃料电池中写氢气极的电极式，先定哪两件事？",
    choices: ["氢失电子，配平时用氢氧根和水", "氢在负极得到电子", "保留大量氢离子作为最终产物"],
    reasons: [
      "氢从 0 价升到 +1 价。碱性条件下再用氢氧根与水凑齐原子数和电荷。",
      "放电时负极发生氧化，电子从这里进入外电路。",
      "在碱性溶液中氢离子会与氢氧根结合成水，最后应合并处理。",
    ],
  },
  'C12-2': {
    labels: ["充放电极性", "跨膜电荷数", "质子迁移", "锂离子嵌脱", "电极室质量"],
    prerequisites: ["C12-1"],
    prompt: "充电时锂离子往哪一极迁移？题目只给了放电反应，第一步画什么？",
    choices: ["先标放电时锂离子在哪一侧进入电极材料，再反向", "让锂离子沿外电路导线流动", "保持放电时的离子方向不变"],
    reasons: [
      "充电把放电产物变回起始物质。元素的来源和去向也随之交换。",
      "锂离子穿过电解质，金属导线主要传递电子。",
      "保持原方向不能恢复两电极原来的组成。",
    ],
  },
  'C12-3': {
    labels: ["电镀阳极", "析铜耗电", "串联与效率", "副反应电量", "目标产量倒推"],
    prerequisites: ["C12-1", "C01-4"],
    prompt: "两只电解池串联。甲只析银，乙既析铜又放氢。由析银量求乙的析铜效率，先换算什么？",
    choices: ["把银的量换成通过两池的总电子量", "把析银的质量当成理论析铜的质量", "把析铜消耗的电子当成乙的总电子"],
    reasons: [
      "串联时通过的电量相同。再把析铜消耗的电子量与总量相除。",
      "摩尔质量和每个离子需要的电子数都不同。",
      "乙还有析氢支路，这样会把效率误算成百分之百。",
    ],
  },
  'C12-4': {
    labels: ["金属接触腐蚀", "外加电流保护", "腐蚀耗氧", "镀层破损", "水滴内含氧差"],
    prerequisites: ["C06-2", "C12-1"],
    prompt: "表面镀锌和镀锡的铁片各出现一道划痕，放在同样的潮湿环境。比较锈蚀快慢，先标什么？",
    choices: ["各对金属中更容易失去电子的一方", "只比较镀层原本的厚度", "把两块铁都当作负极"],
    reasons: [
      "锌优先失电子时能保护铁。锡比铁更难失电子，划痕处的铁容易被氧化。",
      "划痕处已经露铁，需要判断露出的铁与镀层接触后形成的电池。",
      "金属扮演的角色取决于与谁组成电池。",
    ],
  },
  'C13-1': {
    labels: ["轨道单占", "过渡金属失电子", "半满与全满", "离子反推元素", "电子层反推排布"],
    prerequisites: ["C04-1"],
    prompt: "写基态 Fe²⁺ 的核外电子排布，先从中性铁原子的哪部分去电子？",
    choices: ["先移去 4s 上的两个电子", "先从 3d 移去两个电子", "3d 和 4s 各移去一个电子"],
    reasons: [
      "铁的基态原子为 $[\\mathrm{Ar}]3d^6 4s^2$，成二价阳离子时最外层的两个电子先离开。",
      "成离子时不能简单倒放填充过程，要看最外层电子。",
      "只追求半充满不能决定失电子顺序，先处理外层 4s 电子。",
    ],
  },
  'C13-2': {
    labels: ["屏蔽与电离能", "逐级电离突跃", "同周期反常", "半充满稳定", "价电子定位"],
    prerequisites: ["C13-1", "C04-2"],
    prompt: "第二电离能到第三电离能出现特别大的突跃。推断主族元素族别，先数什么？",
    choices: ["突跃前已经失去几个电子", "用突跃后的级数当价电子数", "看第一级和第二级是否严格相等"],
    reasons: [
      "前两个电子较容易失去，第三个需要破坏较稳定的内层结构。",
      "第三个正是开始从内层移走的电子，不能算到容易失去的那组。",
      "失去电子后带正电，下一次电离通常更难，应找特别大的跃升。",
    ],
  },
  'C14-1': {
    labels: ["双键电子域", "孤电子对", "阴离子价电子", "杂化与构型", "羰基结构"],
    prerequisites: ["C13-1", "C04-3"],
    prompt: "氨分子和铵根的中心氮都涉及四个价层电子对。判断空间结构还缺哪一步？",
    choices: ["区分成键电子对和孤电子对", "只要电子对数相同就判形状相同", "给铵根的正电荷再安排一个电子"],
    reasons: [
      "氨分子有一对孤电子对。构型描述的是原子的位置，不能把孤电子对当成氢原子。",
      "电子对的空间排布接近，不代表周围原子数相同。",
      "带一个正电荷表示比对应中性原子总数少一个电子，应当扣除。",
    ],
  },
  'C14-2': {
    labels: ["三键拆分", "π键计数", "手性碳识别", "逐碳杂化", "加氢与手性变化"],
    prerequisites: ["C14-1"],
    prompt: "判断 2-丁醇中带羟基的碳是不是手性碳，先画什么？",
    choices: ["把它连接的四条支路都展开", "只看直接连接的原子种类", "只确认这个碳是四面体构型"],
    reasons: [
      "四个基团是羟基、氢、甲基、乙基。左右两支虽然都以碳开始，整体却不同。",
      "两条支路的第一层同为碳时，还要向外继续比较。",
      "四面体构型还可能带两个相同基团，必须继续排除。",
    ],
  },
  'C14-3': {
    labels: ["键偶极抵消", "沸点与氢键", "自身氢键", "分子内外竞争", "顺反与极性"],
    prerequisites: ["C14-1"],
    prompt: "邻、对硝基苯酚的组成相同，挥发性却不同。第一步怎样标氢键？",
    choices: ["检查羟基氢能否靠近同一分子中的硝基氧", "只统计各分子中的氧原子总数", "只比较两者的共价键数目"],
    reasons: [
      "邻位更容易在分子内形成氢键，能参与分子间结合的机会减少。",
      "两者氧原子数相同，差别在相对位置。",
      "挥发时分子骨架通常保留，优先考查分子间作用。",
    ],
  },
  'C15-1': {
    labels: ["升华微粒", "导电条件", "晶格作用", "共享氧计数", "石墨层内导电"],
    prerequisites: ["C04-3"],
    prompt: "氯化钠固态和熔融态导电性不同。解释这个现象，先查哪一条？",
    choices: ["带电粒子能否在电场下定向移动", "固体中是否存在钠原子单质", "只判断化学式是否改变"],
    reasons: [
      "两种状态都有离子。固态中离子位置相对固定，熔融后能移动。",
      "导电不一定靠金属自由电子，熔盐中的载流粒子是离子。",
      "化学式相同不能说明离子的活动能力相同。",
    ],
  },
  'C15-2': {
    labels: ["均摊系数", "晶胞组成", "多位置合计", "非全占位", "占有率倒推"],
    prerequisites: ["C15-1", "C02-3"],
    prompt: "立方晶胞的同一类原子部分在顶点，部分在面心。求化学式先怎么处理？",
    choices: ["分别乘顶点和面心的均摊份额，再相加", "把图中可见的球都算作一个", "顶点和面心都只算一半"],
    reasons: [
      "每个顶点只贡献八分之一，每个面心贡献二分之一。先算本胞实际分到的个数。",
      "边界球同时属于多个晶胞，全部计入会重复。",
      "要数有几个晶胞共用这个点，面心只有两个，顶点有八个。",
    ],
  },
  'C15-3': {
    labels: ["长度换单位", "单胞质量", "密度求边长", "缺位与变价", "晶型密度比"],
    prerequisites: ["C15-2", "C02-3"],
    prompt: "晶胞边长用 pm 给出，要算 g/cm³ 表示的密度，先做哪一步？",
    choices: ["将边长换成 cm，再取三次方", "把 pm³ 的数值只乘一次长度换算因子", "把摩尔质量直接除以晶胞体积"],
    reasons: [
      "1 pm 等于十的负十次方厘米。换成体积时，数值和单位换算因子都要立方。",
      "三个方向都涉及单位换算，会漏掉另外两次。",
      "摩尔质量对应一摩尔，分母却只是一胞，要先求单胞质量。",
    ],
  },
  'C15-4': {
    labels: ["配位近邻", "面心相切", "最近异号距离", "体心利用率", "异种球半径"],
    prerequisites: ["C15-2"],
    prompt: "面心立方金属晶胞中，认为最近邻球相切。将原子半径和棱长联系起来，先描哪一段？",
    choices: ["从顶点经过面心到对面顶点的面对角线", "从一个顶点沿棱到相邻顶点", "从顶点经过体心的体对角线"],
    reasons: [
      "同一个面内两端各有一个半径，中间的面心球占两个半径。",
      "面心立方沿棱方向的球心距大于最近邻距离。",
      "这是体心立方常用的相切线，面心立方的体心没有球。",
    ],
  },
  'C15-5': {
    labels: ["配位键供体", "内外界电荷", "双齿配体", "配离子构成", "配体数反推"],
    prerequisites: ["C14-1", "C04-3"],
    prompt: "已知配合物有两个乙二胺双齿配体。求配位数先数什么？",
    choices: ["直接与中心离子相连的配位原子", "只数方括号内的配体分子个数", "内界和外界的离子全部相加"],
    reasons: [
      "每个乙二胺能贡献两个氮作为配位原子，再加上其他直接配位的原子。",
      "双齿配体会占两个位置，一个分子不一定只贡献一。",
      "外界离子用于平衡电荷，并没有直接与中心离子形成配位键。",
    ],
  },
  'C16-1': {
    labels: ["碳氢原子比", "差量求氧", "不饱和度", "分子式确定", "氧原子守恒"],
    prerequisites: ["C02-3", "C07-1"],
    prompt: "只含碳、氢、氧的有机物完全燃烧，已知样品质量和产物质量。先从哪组物质追溯原料？",
    choices: ["由二氧化碳求碳，由水求氢", "把二氧化碳和水中所有氧都归给样品", "用两种燃烧产物的质量直接作原子数之比"],
    reasons: [
      "氧气不提供碳和氢。先求这两种元素的质量，再从样品质量中减去。",
      "燃烧消耗的氧气也提供了氧原子。",
      "不同物质摩尔质量不同，水中每个分子还含两个氢原子。",
    ],
  },
  'C16-2': {
    labels: ["峰组与积分", "结构对称性", "芳环等效氢", "酯基两端筛选", "大积分峰"],
    prerequisites: ["C16-1", "C07-2"],
    prompt: "某有机分子共有 12 个氢，氢谱只有两组峰，积分比 3∶1。先把这组数据换成什么？",
    choices: ["两组各有 9 个和 3 个等效氢", "分子中有 3 个氢和 1 个氢", "按有两组峰判分子中只有两个碳"],
    reasons: [
      "峰面积按氢数分配。先试能让三个甲基彼此等效的连接方式。",
      "积分比只是最简比，需要按分子式中的氢总数放大。",
      "峰组对应氢的化学环境，碳原子可以等效，也可以不连氢。",
    ],
  },
  'C16-3': {
    labels: ["蒸馏与分液", "多次萃取", "结晶产率", "酸碱萃取", "酯的提纯"],
    prerequisites: ["C07-2", "C08-2"],
    prompt: "有机相中的目标物为中性酯，杂质为苯甲酸。想把酸转入水层，先考虑怎样改变它？",
    choices: ["用碳酸氢钠溶液使苯甲酸成盐", "让酸和酯同时在热强碱中反应", "只用滤纸过滤混合溶液"],
    reasons: [
      "酸转成水溶性较好的苯甲酸钠，可分出水层，同时避免强碱加热导致酯水解。",
      "目标酯也可能水解，失去原有结构。",
      "两种物质均处于溶解状态，滤纸不能把溶质分开。",
    ],
  },
  'C17-1': {
    labels: ["主链编号", "等效氢分组", "燃烧定骨架", "全部一氯代物", "二次取代"],
    prerequisites: ["C07-1", "C16-1"],
    prompt: "四个甲基都连在同一个中心碳上。要数二氯代物，先做什么？",
    choices: ["固定第一处氯，再按新的对称性数第二处", "沿用原结构的等效氢分组，两次都只有一种", "直接从十二个氢中任取两个做组合"],
    reasons: [
      "第一个氯放在哪个甲基上都等价。之后可放在同一甲基，也可放在其他等效甲基。",
      "第一处取代已破坏部分对称性，第二处的选择会变化。",
      "这样会反复统计能重合的结构。",
    ],
  },
  'C17-2': {
    labels: ["顺反条件", "完全加氢", "混合烃耗氢", "羰基拼双键", "断环还原"],
    prerequisites: ["C17-1", "C14-2"],
    prompt: "某单烯烃的双键断裂后生成乙醛和丙酮，双键两端的碳都转为羰基碳。倒推原料先接哪两个碳？",
    choices: ["两个羰基碳", "两个产物末端的甲基碳", "任选羰基碳和另一个产物的甲基碳"],
    reasons: [
      "先把两个氧拿掉，再给这两个碳之间补双键。其余基团都留在原来的碳上。",
      "末端甲基没有发生题给的断裂，接到那里会改变碳骨架。",
      "双键断裂产生的是两个羰基，另一侧的羰基也要还原成双键碳。",
    ],
  },
  'C17-3': {
    labels: ["芳环与侧链取代", "苄位氢", "共面判断", "氧化反推", "环氢等效"],
    prerequisites: ["C17-1", "C14-2"],
    prompt: "芳香烃侧链充分氧化后得到对苯二甲酸，原分子只有 9 个碳。先确定什么？",
    choices: ["苯环上两个取代位置，并分配余下的三个碳", "把 9 个碳都排成一条链", "把对位两个侧链都画成甲基"],
    reasons: [
      "两个对位羧基标出侧链的原来位置，再把环外三个碳分成一份和两份。",
      "氧化产物中仍有芳环，要先给环保留 6 个碳。",
      "这样总碳数只有 8。氧化后的同种官能团不保证原侧链相同。",
    ],
  },
  'C18-1': {
    labels: ["水解与消去", "相邻碳的氢", "双键位置", "沉淀法定量", "反推卤素位置"],
    prerequisites: ["C17-2"],
    prompt: "卤代烃在碱的醇溶液中加热，按相邻消去生成烯烃。判断能否消去，先在结构上圈什么？",
    choices: ["连卤素的碳及其相邻碳上的氢", "只圈与卤素连在同一碳上的氢", "检查整个分子是否含氢"],
    reasons: [
      "脱去卤素和邻碳上的氢，才可在这两个碳之间形成双键。",
      "同碳上的氢不能完成这条相邻消去路径。",
      "远处有氢也不够，必须看它和反应位置之间的连接关系。",
    ],
  },
  'C18-2': {
    labels: ["酚羟基检验", "醇氧化产物", "羟基放氢量", "芳环定位", "耗碱与官能团"],
    prerequisites: ["C07-2", "C17-3"],
    prompt: "芳香物中同时有羟基和羧基，测得钠放氢量与氢氧化钠耗量。要区分醇羟基和酚羟基，先怎么做？",
    choices: ["先扣除羧基对两种反应的贡献", "把所有耗碱量都算作酚羟基", "只用放氢量区分两类羟基"],
    reasons: [
      "羧基既能和钠反应，也能耗碱。扣除后，剩余耗碱量可以帮助判断酚羟基数目。",
      "羧基也能中和氢氧化钠，这样会高估酚羟基数。",
      "两种羟基都能和钠放氢，仅凭这一项分不开。",
    ],
  },
  'C18-3': {
    labels: ["银镜区分醛酮", "双醛计量", "羰基加氢", "混合物定量", "醛基与烯键"],
    prerequisites: ["C18-2", "C16-1"],
    prompt: "同量的两份样品，一份做银镜实验，另一份完全加氢。推断含普通醛基和碳碳双键的分子，先用哪组数据？",
    choices: ["先按银的量定醛基数，再从耗氢量中扣除醛基", "把全部耗氢量都归给碳碳双键", "每析出一个银原子就数一个醛基"],
    reasons: [
      "两种基团都能消耗氢气，只有普通醛基给出题中的银镜证据。",
      "醛基的羰基也可以加氢，需先扣除。",
      "一个普通醛基被氧化可还原两个银离子。",
    ],
  },
  'C18-4': {
    labels: ["酚酯水解", "酯的异构", "耗碱计量", "甲酸酯定位", "混合酯反推"],
    prerequisites: ["C07-2", "C18-2"],
    prompt: "同样含有一个酯基，乙酸苯酯与苯甲酸甲酯完全水解并成盐的耗碱量不同。先断哪条键？",
    choices: ["酯中羰基碳和单键氧之间的键", "羰基上的碳氧双键", "把苯环与侧链相连的键都断开"],
    reasons: [
      "切开后看单键氧另一端接芳环还是甲基。形成酚时还需考虑继续成盐。",
      "水解产物仍有羰基，先要辨认酸和醇或酚各来自哪一段。",
      "这样会拆掉原本该保留的苯甲酸骨架。",
    ],
  },
  'C18-5': {
    labels: ["酰胺拆分", "腈基增碳", "限定加氢范围", "选择性氧化", "酰胺与醇反推"],
    prerequisites: ["C18-3", "C18-4", "C16-1"],
    prompt: "已知酯与氨作用会得到酰胺和醇。产物之一是丙酰胺，另一种醇可以氧化成丙酮。重建原酯先怎么定位？",
    choices: ["从酰胺找酰基，从丙酮倒推醇的羟基位置", "把丙酮的三个碳直接接到酰胺的氮上", "只算出总碳数，再把碳排成直链"],
    reasons: [
      "酰胺保留原酯的酸端。能生成丙酮的醇，其羟基应连在中间碳上。",
      "氮来自氨，原酯中酸端和醇端通过氧连接。",
      "总碳数不能区分正丙基和异丙基，氧化产物提供了必要的位置证据。",
    ],
  },
  'C19-1': {
    labels: ["二糖产物", "淀粉链节", "混合二糖", "检验酸碱条件", "等质量产糖量"],
    prerequisites: ["C07-3", "C02-3"],
    prompt: "淀粉在稀硫酸存在下水解。要用新制氢氧化铜检验还原性产物，取冷却后的水解液先做什么？",
    choices: ["先中和余酸，再调到碱性", "直接加入氢氧化铜观察是否溶解", "只要加碘观察颜色"],
    reasons: [
      "余酸会消耗氢氧化铜，检验还原性产物需要合适的碱性条件。",
      "沉淀溶解也可能由残留酸引起，不能作为还原性证据。",
      "碘液检验剩余淀粉，无法替代对还原性产物的检验。",
    ],
  },
  'C19-2': {
    labels: ["肽键水解", "二肽顺序", "多链脱水", "环肽识别", "相对质量反推"],
    prerequisites: ["C07-3", "C18-5"],
    prompt: "80 个氨基酸残基分布在两条互不相连的直链中，不计侧链反应。数肽键先怎么画？",
    choices: ["画两排点，两排各少一条连接线", "把 80 个点首尾连成一圈", "只从总残基数中减一"],
    reasons: [
      "一条不成环的链有两个端点，每条链所需的肽键数比残基数少一。",
      "题目明确两条直链，首尾相接会多算两个肽键。",
      "只有连成一整条链时才减一。两条独立链各有一个起点。",
    ],
  },
  'C19-3': {
    labels: ["脱氧与元素组成", "糖和碱基", "完全配对计数", "水解与主链", "氢键反推配对"],
    prerequisites: ["C07-3"],
    prompt: "一段完全互补配对的双链 DNA，已知总碱基数和 A 所占比例。求 G 的个数，先写什么？",
    choices: ["先由 A 的个数定 T，再平分剩余的碱基", "把剩余碱基直接平分成三类", "先把总碱基数作为碱基对数"],
    reasons: [
      "双链中 A 与 T 配对，剩余的 G 和 C 一一配对。",
      "A 已知时，T 也已确定，余下三类不一定相等。",
      "一对含两个碱基，题目给的是两条链合计的单个碱基数。",
    ],
  },
  'C20-1': {
    labels: ["主链还原", "侧基识别", "链节加成", "共聚比例", "水解前后单元数"],
    prerequisites: ["C17-2", "C18-4"],
    prompt: "聚合物有碳碳主链，酯基挂在侧面。由加聚链节反推单体，先标什么？",
    choices: ["沿括号两侧伸出的键描出主链", "一看到酯基就断开酯键", "先把侧基删掉再恢复双键"],
    reasons: [
      "找相邻的主链碳恢复双键，侧面的酯基按原连接位置保留。",
      "酯基位于侧链，断开它不能把这条加聚主链拆回原单体。",
      "侧基原本就是单体的一部分，删去后碳数与官能团都不对。",
    ],
  },
  'C20-2': {
    labels: ["缩聚断键", "开链端基", "交联与性质", "质量与脱水量", "单体还原"],
    prerequisites: ["C18-4", "C19-2"],
    prompt: "二元醇与二元酸各 100 个分子恰好缩聚成一条无环直链。求脱水量先数什么？",
    choices: ["数把所有单体连成一条链所需的连接处", "只数重复单元有多少", "把每个羟基都当作已反应"],
    reasons: [
      "200 个单体依次连接，第一个单体无需脱水，每次接上一个才脱去一分子水。",
      "每个重复单元包含两类单体，还要计入单元之间的连接并核对端基。",
      "线形分子两端还保留未反应的端基。",
    ],
  },
  'C21-1': {
    labels: ["沉淀完全检验", "沉淀剂用量", "盐样纯度", "结晶回收率", "除杂操作顺序"],
    prerequisites: ["C08-1", "C11-5"],
    prompt: "粗盐中混有氯化钙，用碳酸钠除去后称得的氯化钠比原来还多。核查结晶回收率先改哪里？",
    choices: ["把除杂反应新产生的氯化钠也计入理论量", "把回收率超过百分之百的部分直接删去", "把滤渣质量也加到实际结晶量中"],
    reasons: [
      "每摩尔氯化钙与碳酸钠反应还会在滤液中留下两摩尔氯化钠。",
      "先核对所用分母，简单截断会掩盖物料来源。",
      "滤渣主要是碳酸钙，不属于回收的氯化钠。",
    ],
  },
  'C22-1': {
    labels: ["环境证据边界", "重复使用均摊", "替代收益", "盈亏临界", "补充与清洗"],
    prerequisites: ["C08-3"],
    prompt: "比较一次性杯和可重复使用杯的每次碳排放。可重复使用杯每次都清洗，先把哪些数据分开？",
    choices: ["制造一次的排放和每次清洗的排放", "把制造和清洗排放都只算一次", "把每次清洗排放也除以使用次数"],
    reasons: [
      "使用 n 次，制造排放只计一次，清洗排放计 n 次。算总量后再平均。",
      "每次使用都需要清洗，这会低估多次使用时的总排放。",
      "每次清洗的负担不会因为杯子多用几次而自动变小。",
    ],
  },
  'C23-1': {
    labels: ["对照设计", "去除率", "单位质量效果", "吸附与降解", "证据支持的速率"],
    prerequisites: ["C10-1", "C08-3"],
    prompt: "材料放进染料溶液里，光照后颜色变浅。怎样单独检验材料在没有光时的吸附作用？",
    choices: ["保留材料，设置其余条件相同的避光组", "撤掉材料，仍用同样的光照", "同时撤掉光源和材料"],
    reasons: [
      "同样取样时间和温度下，避光组的浓度下降可帮助判断非光照因素的影响。",
      "这可以研究染料自身的光解，却没有材料供吸附。",
      "两项条件一起改变，无法独立判断材料的贡献。",
    ],
  },
  'C24-1': {
    labels: ["酸浸物质去向", "变价配比", "元素浸出率", "氧化剂用量", "主副反应产气"],
    prerequisites: ["C01-4", "C08-2", "C03-1"],
    prompt: "酸性条件下，二氧化锰变成锰离子，过氧化氢生成氧气。判断过氧化氢的作用，先标谁的化合价？",
    choices: ["过氧化氢中氧的起止化合价", "看到过氧化氢就写氧化剂", "按二氧化锰作催化剂的分解反应处理"],
    reasons: [
      "氧从 −1 升到 0，失去电子。这个过程中过氧化氢表现还原性。",
      "过氧化氢的氧处于中间价态，具体作用取决于变成什么。",
      "题中锰从 +4 价降到 +2 价，是发生变化的反应物。",
    ],
  },
  'C24-2': {
    labels: ["上清液检验", "氧化后除铁", "滤液离子数", "洗液检验", "多次洗涤残留"],
    prerequisites: ["C11-5", "C03-1", "C21-1"],
    prompt: "过滤后要检验沉淀表面的氯离子有没有洗去，取哪一份样品？",
    choices: ["取末次洗液，排除干扰后检验", "取第一次过滤的滤液", "把洗过的固体全用盐酸溶解后检验"],
    reasons: [
      "最后流出的洗液最能反映当前滤饼表面是否还带有可检出的氯离子。",
      "原来的母液含有杂质很正常，不能表示洗涤后的情况。",
      "盐酸本身就会带入氯离子，检验失去意义。",
    ],
  },
  'C24-3': {
    labels: ["结晶方式", "连续损失", "回流守恒", "水合物析出", "湿晶体回收率"],
    prerequisites: ["C08-2", "C21-1"],
    prompt: "冷却硫酸铜溶液析出五水硫酸铜，母液饱和。列质量守恒时，母液中的水能沿用原来的质量吗？",
    choices: ["先扣掉进入晶体的结晶水", "没有蒸发就能直接沿用", "把整个晶体质量从水量中扣除"],
    reasons: [
      "每析出一份五水盐，母液同时减少无水盐和水。也可以用母液总质量乘饱和质量分数。",
      "水虽没离开容器，却有一部分从母液进入晶体。",
      "晶体还含无水盐，只有结晶水部分来自溶剂。",
    ],
  },
  'C25-1': {
    labels: ["选择干燥剂", "增重测含量", "吸收装置排序", "前后通气", "相反误差"],
    prerequisites: ["C05-1", "C21-1"],
    prompt: "有水蒸气的二氧化碳通入称量管，管内试剂两种气体都吸收。如何判断测量偏差？",
    choices: ["先列称量管实际吸收的每一种气体", "只检查二氧化碳反应是否完全", "用进入装置前的气体总体积校正"],
    reasons: [
      "若无其他损失，水的质量也计入增重，换算出的二氧化碳量就会偏大。",
      "完全吸收目标物仍可能吸收了别的物质。",
      "混合气体总体积没有给出水蒸气含量，不能直接扣除水的质量。",
    ],
  },
  'C25-2': {
    labels: ["电子等量", "尖嘴气泡", "移液与定容", "过氧化氢滴定", "间接滴定与空白"],
    prerequisites: ["C01-4", "C11-4", "C02-5"],
    prompt: "测定氧化剂时先生成碘，再用硫代硫酸钠滴定。同条件另做了空白，先用哪个体积？",
    choices: ["样品读数扣掉空白读数", "将样品和空白读数取平均", "把两个读数相加"],
    reasons: [
      "空白代表不含待测物时的额外消耗。校正后再按碘与硫代硫酸根的计量关系换算。",
      "空白不是同一样品的平行测定，不能一起求平均。",
      "背景消耗已经在样品读数中，不能再额外增加一份。",
    ],
  },
  'C25-3': {
    labels: ["单变量控制", "平均速率比", "排除伴随离子", "氧气与腐蚀", "补充对照组"],
    prerequisites: ["C10-1", "C23-1"],
    prompt: "甲低温无催化剂，乙高温有催化剂。若只补一组以分别考察两因素，选哪种？",
    choices: ["低温，使用与乙相同的催化剂和用量", "取两者中间温度，催化剂用乙的一半", "重复高温有催化剂的乙组"],
    reasons: [
      "新组和甲只差催化剂，和乙只差温度，每次比较只改一个因素。",
      "与任一组比较都同时改变了两个变量。",
      "重复测量能检查稳定性，却不能拆开温度和催化剂的影响。",
    ],
  },
  'C26-1': {
    labels: ["位置均摊", "正电荷缺口", "低价转高价", "空位与组成", "氧缺位反推"],
    prerequisites: ["C15-2", "C15-3", "C04-1"],
    prompt: "某氧化物只有二价和三价铁，氧位全满，铁位有空缺。求三价铁比例，先怎样设一个便于比较的基准？",
    choices: ["按一摩尔氧计，暂把实际铁都看作二价", "空位也按二价铁计入总正电荷", "直接把铁空位率作为三价铁占比"],
    reasons: [
      "与两摩尔单位负电荷相比，每少一摩尔单位正电荷，就需一摩尔铁从二价变为三价。",
      "空位没有铁离子，不能贡献正电荷。",
      "缺一个二价铁会少两份正电荷，而且实际铁总数也已变化。",
    ],
  },
  'C26-2': {
    labels: ["压缩后反应商", "平衡组成", "转化率与速率", "温度与移除产物", "非零初始量"],
    prerequisites: ["C10-2", "C10-3", "C10-4"],
    prompt: "气相反应 CO₂＋H₂ ⇌ CO＋H₂O 已平衡。恒温恒容移走一半水蒸气，第一步怎么改反应商？",
    choices: ["只把水蒸气浓度换成原来的一半", "把四种气体浓度都减半", "把平衡常数也减半"],
    reasons: [
      "移走的一瞬间，其他物质的量和体积都没变。新反应商小于原平衡常数。",
      "这更像把体积扩大一倍，题中只移走一种物质。",
      "反应和温度未变，平衡常数不随加料或取料改变。",
    ],
  },
  'P01-1': {
    labels: ["质点条件", "路程与位移", "相对速度", "整列车过桥", "逆流与顺流"],
    prerequisites: [],
    prompt: "快车从刚追上慢车到完全超过。若以慢车为参考，快车车头要走多远？",
    choices: ["两车长度之和", "只走慢车车长", "两车长度之差"],
    reasons: [
      "车头先越过慢车，再多走一个快车车长，车尾才到慢车头部。",
      "此时两个车头平齐，快车的尾部还没有超过去。",
      "差值适用于一端已对齐时比较另一端。此处开始和结束时对齐的是不同端点。",
    ],
  },
  'P01-2': {
    labels: ["速度与加速度方向", "速度变化量", "中间时刻速度", "图像转向与路程", "矢量相减"],
    prerequisites: ["P01-1"],
    prompt: "一辆车向东行驶，速度从向东 10 m/s 变为向东 6 m/s。判断平均加速度方向，先画哪支箭头？",
    choices: ["两速度起点重合，从初速度末端指向末速度末端", "沿车头方向画一支向东的箭头", "从末速度末端指回初速度末端"],
    reasons: [
      "把这支箭头接在初速度末端，刚好得到末速度。平均加速度与它同向。",
      "车头朝向给出的是运动方向。现在要找的是哪支箭头加上去能让车变慢。",
      "这算的是初速度减末速度，正好把变化量的方向颠倒了。",
    ],
  },
  'P02-1': {
    labels: ["打点时间", "等时位移差", "光电门测速", "频率与测量误差", "不等时段测速"],
    prerequisites: ["P01-2"],
    prompt: "纸带上选出相邻的 A、B、C 三个计数点，时间间隔相等。估算打 B 点的速度，先取哪一段？",
    choices: ["AC 总位移除以对应总时间", "AB 位移除以一段时间", "BC 和 AB 的位移差除以一段时间"],
    reasons: [
      "B 位于这段时间的正中间，匀变速运动在这段的平均速度就是 B 时刻的速度。",
      "这个平均速度更接近 AB 的中间时刻，早于 B。",
      "这是两段平均速度的差，反映速度的变化。",
    ],
  },
  'P02-2': {
    labels: ["刹停时刻", "反应距离", "追及最小间距", "先后停车", "分段相遇"],
    prerequisites: ["P01-2", "P02-1"],
    prompt: "两车同向行驶，后车较快，开始减速，前车匀速。若二者始终未碰，车距最小的时刻怎么找？",
    choices: ["找后车速度刚降到前车速度的时刻", "找后车刚停止的时刻", "令两车位置坐标相等"],
    reasons: [
      "在此之前后车每秒多跑一段，在此之后前车每秒多跑一段，间距在这里转为增大。",
      "后车减到比前车慢时，车距就已经在增大。",
      "这会求相遇时刻。题目已经说明两车没有相碰。",
    ],
  },
  'P02-3': {
    labels: ["自由落体条件", "末段反推", "竖直抛射正负号", "错时释放", "过窗与最高点"],
    prerequisites: ["P02-1"],
    prompt: "一个小球上升和下落时先后经过同一窗沿，不计阻力。先怎样定位最高点时刻？",
    choices: ["取两次经过窗沿时刻的中点", "取第一次经过窗沿的时刻", "把第二次经过窗沿的时刻直接除以二"],
    reasons: [
      "从窗沿上升到顶点和从顶点落回窗沿，两个过程用时相等。",
      "第一次经过时还在上升，竖直速度尚未减到零。",
      "只有从窗沿出发且从该时刻计时，这样算才适用。要先扣掉到达窗沿前的时间。",
    ],
  },
  'P03-1': {
    labels: ["作用力与反作用力", "劲度系数", "由载荷反推原长", "恰好离地", "串联弹簧"],
    prerequisites: [],
    prompt: "弹簧竖直向上拉地上的箱子，缓慢增加拉力。要找恰好离地的伸长量，先把哪个量置零？",
    choices: ["地面对箱子的支持力", "箱子的重力", "弹簧对箱子的拉力"],
    reasons: [
      "地面只能推不能拉。接触刚消失时，弹簧已承担全部重力。",
      "离开地面后重力仍在。消失的是接触产生的力。",
      "弹簧若没有拉力，重力就仍由地面承担。",
    ],
  },
  'P03-2': {
    labels: ["摩擦方向", "静摩擦大小", "斜向拉力", "斜面静止范围", "双面夹持"],
    prerequisites: ["P03-1"],
    prompt: "用水平力推柜子，柜子还没动。求实际静摩擦力，从哪里开始？",
    choices: ["列柜子水平方向的平衡式", "直接代入最大静摩擦力", "柜子没位移，先把摩擦力记成零"],
    reasons: [
      "静摩擦随推力调整。先求维持静止需要的摩擦力，再看有没有超过上限。",
      "只有恰好要滑动时才取上限。静止也可能离滑动还很远。",
      "位移为零只说明没有做功。还要有水平力抵消推力。",
    ],
  },
  'P03-3': {
    labels: ["合力取值范围", "对称分力", "等效替代", "拉力随角度变化", "绳结合力"],
    prerequisites: ["P03-1"],
    prompt: "两根绳吊住路灯，一根方向固定，另一根缓慢改变方向。求可调绳拉力最小值，先画什么？",
    choices: ["把重力和两拉力首尾相接成三角形", "把两个拉力标成等长", "把重力分成两个竖直向下的等分力"],
    reasons: [
      "重力这条边固定，另一条边方向固定。若允许调到垂直，点到直线的距离最短。",
      "两根绳未必对称，也未说明是同一根跨过光滑滑轮的绳。",
      "沿绳的张力有水平分量。只分竖直方向会丢掉水平平衡条件。",
    ],
  },
  'P04-1': {
    labels: ["惯性与合力", "带符号的合力", "由图线求质量", "小车与钩码模型", "变力与摩擦"],
    prerequisites: ["P03-2", "P01-2"],
    prompt: "小车连着悬挂的钩码一起加速。忽略绳和轮的质量及摩擦，怎样判断绳拉力能否近似用钩码重力代替？",
    choices: ["先单独给钩码列动力学方程", "轻绳两端等张力，因此拉力必等于钩码重力", "把车和钩码当作整体，只在整体方程里找绳拉力"],
    reasons: [
      "钩码也在加速，重力与拉力的差提供加速度。加速度远小于重力加速度时才可近似。",
      "两端相等说的是拉力彼此相等，没有说明钩码处于平衡状态。",
      "绳拉力是整体的内力。整体可求加速度，求拉力还得分开看。",
    ],
  },
  'P04-2': {
    labels: ["超重与失重", "整体求加速度", "隔离求拉力", "秤读数与加速度", "支持力分配"],
    prerequisites: ["P04-1", "P03-1"],
    prompt: "电梯正向下减速，想判断人站在秤上读数怎样变，第一支箭头画什么？",
    choices: ["向上的加速度", "向下的加速度", "读数不变，因为人的质量不变"],
    reasons: [
      "人向下运动却在减速，加速度向上，支持力要比重力大。",
      "这是速度的方向。画出稍后更短的向下速度箭头，再看变化量。",
      "秤测的是接触力。人所受重力不变，合力却可以改变。",
    ],
  },
  'P04-3': {
    labels: ["共速后摩擦", "共速时间", "带长与分段", "反向与折返", "未共速离带"],
    prerequisites: ["P03-2", "P04-1", "P02-2"],
    prompt: "木箱从左端冲上向右的水平传送带，箱速比带速大。题目问离开时的速度，确定摩擦方向后先比较什么？",
    choices: ["减到带速所需的对地位移和带长", "带面在共速前转过的路程和带长", "箱子相对带面滑过的路程和带长"],
    reasons: [
      "两者决定木箱先到右端，还是先进入匀速段。",
      "带面循环运动，走到出口的是木箱。要追踪木箱相对地面的坐标。",
      "相对滑动距离可用于求热量。出口固定在地面上，要用对地位移判断。",
    ],
  },
  'P04-4': {
    labels: ["静摩擦传递动力", "共同加速上限", "相对加速度", "共速与滑离", "临界外力反推"],
    prerequisites: ["P03-2", "P04-2", "P02-2"],
    prompt: "木块叠在长板上，板在光滑地面上被水平拉动。问块会不会相对板滑动，怎样起步？",
    choices: ["假设一起加速，求块需要的静摩擦力", "先令块的摩擦力等于板受到的拉力", "只要板开始运动就按滑动摩擦算"],
    reasons: [
      "只有板给块的摩擦力能让块水平加速，将所需值与上限比较就能检验假设。",
      "拉力需要让板本身也加速，只有一部分通过摩擦传给块。",
      "板相对地面运动不等于块相对板滑动，先检查相对运动趋势。",
    ],
  },
  'P05-1': {
    labels: ["最短渡河时间", "到达正对岸", "变流速漂移", "最短航程", "逆风往返"],
    prerequisites: ["P01-1", "P01-2"],
    prompt: "小船要尽快到达河对岸，允许顺流漂移。水流平行河岸，船对水速率一定，先看什么？",
    choices: ["垂直河岸的分速度", "相对岸的合速度大小", "沿岸速度能否恰好抵消"],
    reasons: [
      "河宽固定，只有垂直河岸的分速度能缩短渡河时间。",
      "合速度很大也可能大部分用在顺流漂移上。",
      "只有要求到达正对岸时才必须抵消水流，这会占用部分船速。",
    ],
  },
  'P05-2': {
    labels: ["同时落地条件", "由高度求射程", "频闪图反推初速", "斜面落点", "移动目标提前量"],
    prerequisites: ["P05-1", "P02-3"],
    prompt: "小球从斜坡顶水平飞出，落回同一直斜坡。给定坡角和初速，先给哪两个量建立联系？",
    choices: ["落点相对抛出点的水平位移和竖直位移", "落地时的水平速度和竖直速度之比等于坡角正切", "把整个初速度沿坡面方向作为匀速运动的速度"],
    reasons: [
      "连接两点的直线在斜面上，它的倾角就是坡角。用位移比把分运动联系起来。",
      "坡面连接两位置，速度沿轨迹切线。两条线通常不同。",
      "重力沿坡面有分量，沿坡方向的速度会变。",
    ],
  },
  'P05-3': {
    labels: ["最高点速度", "同高射程", "高台斜抛", "两球相遇", "速度垂直条件"],
    prerequisites: ["P05-2", "P02-3"],
    prompt: "球从高台斜向上抛出，落到台下地面。求飞行时间，先列哪一个条件？",
    choices: ["落地时竖直坐标等于地面坐标", "落地时竖直速度为零", "从抛出到落地，竖直位移为零"],
    reasons: [
      "将抛出点的高度、竖直初速度和重力加速度一起写进高度随时间的式子。",
      "这是到达最高点的条件。",
      "返回抛出高度后，小球还要继续往下落。",
    ],
  },
  'P06-1': {
    labels: ["皮带传动", "向心力倍数", "转盘不滑临界", "倾斜弯道", "圆锥摆半径"],
    prerequisites: ["P04-1", "P03-2"],
    prompt: "硬币随水平圆盘匀速转动而没有滑动。给硬币画受力图，水平方向画哪些力？",
    choices: ["只画指向圆心的静摩擦力", "画静摩擦力，再画一支向心力", "只画沿切线方向的摩擦力"],
    reasons: [
      "接触面上的静摩擦力提供指向圆心的合力，正好改变速度方向。",
      "向心力是对实际力在径向上合力的称呼，多画会重复计算。",
      "沿切线的力改变速率。这里速率不变，需要改变的是方向。",
    ],
  },
  'P06-2': {
    labels: ["绳杆约束", "最低点拉力", "拱桥压力", "过顶临界", "顶底力差"],
    prerequisites: ["P06-1", "P08-3"],
    prompt: "小球拴在轻绳末端做竖直圆周运动。刚好保持绳不松过最高点，先写什么？",
    choices: ["最高点绳的拉力恰为零", "最高点速率为零", "最高点重力和拉力平衡"],
    reasons: [
      "绳只能拉。临界时重力独自提供所需的向心力，速度仍有下限。",
      "静止过顶要求有向上的力平衡重力，细绳在此处无法向上推。",
      "最高点时这两个力都指向下方，不能互相平衡。",
    ],
  },
  'P07-1': {
    labels: ["引力加速度", "高度换轨道半径", "反推星体质量", "周期与密度", "同密度星体比较"],
    prerequisites: ["P06-1"],
    prompt: "卫星在距星球表面一个星球半径的高度做圆周运动。引力公式中距离取多少？",
    choices: ["从星球中心到卫星，共两个星球半径", "只取离地高度", "只取星球自身半径"],
    reasons: [
      "高度由表面起算，引力距离要从球心起算。",
      "漏掉了球心到表面的半径。",
      "这是贴近表面运行时的近似，题中高度不能忽略。",
    ],
  },
  'P07-2': {
    labels: ["同步卫星条件", "周期比", "变轨前后加速度", "椭圆转移时间", "追及与会合"],
    prerequisites: ["P07-1", "P08-3"],
    prompt: "圆轨道上的卫星瞬时向前加速进入椭圆轨道，忽略喷气时长。要比较点火前和关机后瞬间的引力加速度，先比较什么？",
    choices: ["两时刻到地心的距离", "把两个速率都代入圆轨道的速度平方除以地心距", "用变轨后的远地点距离代替当前位置"],
    reasons: [
      "同一位置的引力加速度由地球质量和地心距决定，不随速度突变。",
      "变轨后已沿椭圆运动，地心距不再等于轨迹的曲率半径。",
      "关机瞬间卫星还没有飞到远地点。",
    ],
  },
  'P08-1': {
    labels: ["做功条件", "瞬时功率", "恒功率加速度", "启动分段", "效率与时间"],
    prerequisites: ["P04-1"],
    prompt: "机车从静止开始先匀加速，再保持额定功率，阻力恒定。起始阶段先求什么？",
    choices: ["用质量、加速度和阻力求牵引力", "用额定功率除以起始速度", "令牵引力等于阻力"],
    reasons: [
      "匀加速阶段牵引力恒定，功率随速度增大。令牵引力乘速度等于额定功率可找分界点。",
      "起始速度为零，机车此时还没有达到额定功率。",
      "合力为零时不会从静止加速，这只适合后面匀速行驶的状态。",
    ],
  },
  'P08-2': {
    labels: ["合功与动能", "初末动能差", "力位移图面积", "分段功与停点", "缓冲平均阻力"],
    prerequisites: ["P04-1", "P01-2"],
    prompt: "物体沿正向直线移动，已给合力随位置变化的图。想知道速度大小，先从图中提取什么？",
    choices: ["从起点到所求位置的带符号面积", "图线斜率", "所有面积都取正后相加"],
    reasons: [
      "横轴是位移，纵轴是力，图线与横轴之间的带符号面积就是合力做的功。",
      "斜率描述每移动单位距离力变了多少，单位为牛顿每米。",
      "横轴下方的力与位移方向相反，对动能的贡献为负。",
    ],
  },
  'P08-3': {
    labels: ["验证所需独立量", "光滑轨道", "实验能量损失", "弹性势能转化", "异轨同高度"],
    prerequisites: ["P08-2", "P02-1"],
    prompt: "用重物自由下落的纸带验证机械能守恒。下落高度已经量出，速度从哪里来？",
    choices: ["取该点前后相邻点的位置和打点时间", "把下落高度代入机械能守恒式", "用总下落高度除以总下落时间"],
    reasons: [
      "独立测速度后，才可以比较动能增加量与重力势能减少量。",
      "提前用了待验证的结论，无论实验是否有损失都能算出相等。",
      "这样得到的是全程平均速度，不能直接代入末动能。",
    ],
  },
  'P08-4': {
    labels: ["摩擦力对单体做功", "相对滑动路程", "电动机能量分配", "反向滑动", "板块能量损失"],
    prerequisites: ["P08-2", "P04-3"],
    prompt: "一只箱子和水平带面同向运动，箱子一直比带面慢。求接触处发热量，应当先找哪段距离？",
    choices: ["在这段时间内带面比箱子多走的路程", "箱子相对地面走过的路程", "带面相对地面走过的路程"],
    reasons: [
      "发热与相对滑动路程成正比，两者同向且没有交换快慢时可相减。",
      "它可用来求摩擦力对箱子所做的功。",
      "这对应驱动带面所做的额外功，其中一部分使箱子动能增加。",
    ],
  },
  'P09-1': {
    labels: ["感应电荷分布", "元电荷计数", "多次接触分电", "接地顺序", "验电器电荷转移"],
    prerequisites: [],
    prompt: "带正电的棒靠近接地的中性金属球，未接触。判断断开接地再移走棒后球的电性，第一步画谁的移动？",
    choices: ["电子从大地流向金属球", "金属球的正离子移到大地", "电子从球流向带电棒"],
    reasons: [
      "带正电的棒吸引电子，断开接地后多出的电子留在球上。",
      "金属中能沿导线自由移动的载流粒子是电子。",
      "棒与球之间没有导电接触，题中的通路在球和大地之间。",
    ],
  },
  'P09-2': {
    labels: ["库仑力比例", "电荷正负与力", "接触后相互作用", "带电小球平衡", "竖直临界条件"],
    prerequisites: ["P09-1", "P03-3"],
    prompt: "两相同金属小球分别带 +6 nC 和 −2 nC，接触后分开至可看作点电荷。先处理哪个量？",
    choices: ["把总电荷按正负相加后平分", "把两个电荷量的绝对值相加再平分", "直接把原来的电荷量代入库仑定律"],
    reasons: [
      "系统电荷守恒。两球完全相同且无外场影响时，最终平分净电荷。",
      "异号电荷会相互抵消一部分，不能把多出的电子和缺少的电子同号相加。",
      "接触时发生过电荷转移，应先更新两个电荷量。",
    ],
  },
  'P09-3': {
    labels: ["场强与力方向", "矢量叠加", "同号零场点", "异号零场点", "对称消场"],
    prerequisites: ["P09-2"],
    prompt: "左侧固定 +4Q，右侧固定 −Q。找连线上的合场强为零处，先排除哪一区域？",
    choices: ["两电荷之间", "负电荷右侧，因为负电荷较弱", "两电荷外侧的全部位置"],
    reasons: [
      "在这一区域，正电荷的场背离正电荷，负电荷的场指向负电荷，二者都向右。",
      "较弱的电荷离考查点较近时也能产生等大的场强，要比较距离。",
      "在外侧两个场的方向相反，有可能抵消。",
    ],
  },
  'P10-1': {
    labels: ["电势与电势能", "电场功符号", "电势梯度", "电势图与折返", "由动能反推电势差"],
    prerequisites: ["P09-3", "P08-2"],
    prompt: "负电荷从 A 移到电势更高的 B。判断电场力做功正负，先写哪一式？",
    choices: ["$W_{AB}=q(\\varphi_A-\\varphi_B)$，电荷量带符号", "$W_{AB}=q(\\varphi_B-\\varphi_A)$", "用电荷量大小乘 A、B 两点电势差"],
    reasons: [
      "电势差为负，负电荷乘上它得到正功。",
      "右侧是电势能的增加量，电场力做功取它的相反数。",
      "去掉电荷的负号会把负电荷当成正电荷。",
    ],
  },
  'P10-2': {
    labels: ["电容器接电源", "断开后电压", "带电液滴平衡", "变距后重新接通", "介质与几何变化"],
    prerequisites: ["P10-1"],
    prompt: "给平行板电容器充电后断开电源，极板绝缘。拉大板间距时先固定哪个量？",
    choices: ["极板所带电荷量", "板间电压", "电容"],
    reasons: [
      "没有电荷进出的通路。先固定电荷量，再由电容变化推电压。",
      "需要理想恒压源维持电压，这里已断开。",
      "电容取决于极板间距、正对面积和介质，间距正在变。",
    ],
  },
  'P10-3': {
    labels: ["加速电压与动能", "板间运动时间", "比荷消去", "撞板与屏上偏移", "双电压联动"],
    prerequisites: ["P10-1", "P05-2", "P08-2"],
    prompt: "粒子从两板中线平行射入匀强偏转电场。题目求屏上落点，忽略重力，画出板内轨迹后先核对什么？",
    choices: ["按飞到板末端的时间算偏移，和半个板距比较", "只看出口时速度是否水平", "把板内和板外都按同一个加速度算"],
    reasons: [
      "如果粒子提前撞板，后面的无场飞行段就不存在。",
      "有偏转速度仍能穿出，关键是有没有在此前到达板面。",
      "板外无场时粒子沿出口速度方向直线运动。",
    ],
  },
  'P11-1': {
    labels: ["电流方向", "电阻与截面积", "漂移速率", "电阻长度图像", "体积不变的拉伸"],
    prerequisites: [],
    prompt: "金属丝均匀拉长，体积和电阻率不变。比较前后电阻，先消去哪一个几何量？",
    choices: ["用体积除以长度表示横截面积", "保持截面积不变，只比较长度", "用导线直径直接替代截面积"],
    reasons: [
      "长度增大时截面积同步减小，两次变化都会使电阻变大。",
      "体积等于长度乘截面积，二者不能一个变大而另一个不变。",
      "电阻与截面积成反比，而圆截面积与直径的平方成正比。",
    ],
  },
  'P11-2': {
    labels: ["并联支路分流", "等效电阻", "改装电压表", "改装电流表", "反推表头参数"],
    prerequisites: ["P11-1"],
    prompt: "小量程表头要改成大量程电流表，先确定新电阻承担什么任务？",
    choices: ["并联分流，让表头电流不超过满偏电流", "串联分压，让总电流大于表头电流", "让并联电阻也只通过满偏电流"],
    reasons: [
      "先由表头满偏求端电压，再用余下电流求并联电阻。",
      "串联支路各处电流相等，无法让多出的电流绕过表头。",
      "这样量程只能扩大到两倍，所需分流应看目标量程与满偏电流之差。",
    ],
  },
  'P11-3': {
    labels: ["欧姆表倍率", "内接电流表", "外接分流修正", "判断系统误差", "两接法联测"],
    prerequisites: ["P11-2"],
    prompt: "电压表只跨在待测电阻两端，电流表在两条支路的公共干路上。修正测量值先查哪一项？",
    choices: ["电流表示数中含有多少流经电压表的电流", "电压表示数里有多少电流表分压", "直接从电压电流之比里减电流表内阻"],
    reasons: [
      "实际通过待测电阻的电流要从总读数中扣去这股分流。",
      "电流表不在电压表两接点之间，它的端电压未被测入。",
      "只有把电流表端电压也测进去时，才会把两者的串联电阻当成读数。",
    ],
  },
  'P12-1': {
    labels: ["非纯电阻电路", "电能单位", "机械输出功率", "发热与效率", "提水耗电"],
    prerequisites: ["P11-1", "P08-1"],
    prompt: "直流电动机正在转动，已知端电压、电流和线圈电阻。忽略其他损耗，怎样求机械功率？",
    choices: ["输入功率减去线圈热功率", "直接用 UI", "直接用 U²/r"],
    reasons: [
      "用 UI 算每秒输入的电能，用 I²r 算每秒发热，两者之差用于机械输出。",
      "输入的电能还有一部分让线圈发热。",
      "这个式子要求端电压全部用于电阻分压，转动的电动机不满足。",
    ],
  },
  'P12-2': {
    labels: ["路端电压", "闭合回路电流", "最大输出功率", "给定功率的双解", "等功率求内阻"],
    prerequisites: ["P11-2", "P12-1"],
    prompt: "有内阻的电池接一只电阻，再并联一只电阻。判断路端电压怎样变化，先追踪什么？",
    choices: ["总外阻和干路电流", "只看原来那只电阻的阻值", "先把路端电压固定为电动势"],
    reasons: [
      "外阻减小使干路电流增大，内阻分担的电压增大，路端电压就会降低。",
      "阻值没变也可能流过不同电流，它两端的电压需要重新求。",
      "内阻会分走一部分电压，电源有电流时不可忽略。",
    ],
  },
  'P12-3': {
    labels: ["起始保护", "测电动势与内阻", "负载线交点", "电压表分流", "坐标轴互换"],
    prerequisites: ["P12-2", "P11-3"],
    prompt: "测电池参数，图上横轴是路端电压 U，纵轴是电流 I。求内阻先写哪种形式？",
    choices: ["$I=E/r-U/r$", "把斜率的绝对值直接当成内阻", "取图上任一点的 U/I"],
    reasons: [
      "纵轴写在等号左边，斜率为 −1/r，负倒数才是内阻。",
      "这是横轴为 I、纵轴为 U 时的结论。现在斜率单位为安每伏。",
      "这一比值是该工作点的外电阻，换个负载就会变。",
    ],
  },
  'P13-1': {
    labels: ["通电导线磁场", "面积投影", "穿越磁区", "磁铁与线圈", "反向磁通相消"],
    prerequisites: [],
    prompt: "匀强磁场和线圈平面成 30°，计算穿过单匝线圈的磁通量大小，先标哪个角？",
    choices: ["场与平面法线的夹角为 60°", "直接把 30° 代入余弦", "线圈边和磁场的夹角"],
    reasons: [
      "用余弦取垂直于平面的磁场分量，代入的是磁场与法线的夹角。",
      "30° 是线与面的夹角。若用这个角，应取正弦。",
      "同一平面中各边方向可以不同，决定磁通量的是整个面的朝向。",
    ],
  },
  'P13-2': {
    labels: ["波长与频率", "单位换算", "光子流与功率", "效率与光子数", "脉冲能量"],
    prerequisites: [],
    prompt: "两束单色光功率相同，波长不同。比较每秒发出的光子数，先比较什么？",
    choices: ["一个光子的能量", "只看总功率是否相等", "比较两束光在真空中的传播速率"],
    reasons: [
      "光子能量为 $hc/\\lambda$，用每秒总能量除以它，才是每秒的光子数。",
      "功率相同只说明每秒总能量相同，还要看一份能量有多大。",
      "它们都以真空光速传播，速度不能区分单个光子的能量。",
    ],
  },
  'P14-1': {
    labels: ["冲量与缓冲", "动量正负", "力时间图面积", "反弹与平均力", "连续水流"],
    prerequisites: ["P01-2", "P04-1"],
    prompt: "篮球竖直落地再反弹，已给触地前和离地后的速率。求地面的平均作用力，第一步写什么？",
    choices: ["选向上为正，给触地前的速度加负号", "用反弹速率减下落速率", "令地面的冲量等于动量变化量"],
    reasons: [
      "反弹前后方向相反。算出动量变化量后，地面作用力和重力的冲量都要计入。",
      "同向运动才能这样直接相减。反弹后即使速率相等，动量也改变了。",
      "先列合力冲量。若接触时间较长或题目要求精确计算，还需要计入重力冲量。",
    ],
  },
  'P14-2': {
    labels: ["守恒方向", "粘合后速度", "落点验证", "弹性碰撞方程", "水平动量分量"],
    prerequisites: ["P14-1", "P08-2"],
    prompt: "两滑块在光滑水平面上相撞后粘在一起。怎样确定共同速度？",
    choices: ["把两块一起圈起来，列水平方向的总动量守恒", "令碰撞前后两块的总动能相等", "只圈较重的一块，令它碰前碰后动量相同"],
    reasons: [
      "碰撞力来自系统内部，水平方向外力冲量为零。粘合会损失机械能。",
      "粘在一起是完全非弹性碰撞，部分动能转化为内能等。",
      "另一块对它有很大的碰撞冲量，单块动量发生改变。",
    ],
  },
  'P14-3': {
    labels: ["反冲方向", "发射速度", "人船相对位移", "相对速度换算", "多人位移"],
    prerequisites: ["P14-2", "P01-1"],
    prompt: "人从静止小船的船尾走到船头，忽略水的阻力。已知船长，先分清哪个位移？",
    choices: ["船长是人相对船的位移", "船长是人相对岸的位移", "船长是船相对岸的位移"],
    reasons: [
      "船也向后移。把人和船对岸的位移带符号相减，结果才等于船长。",
      "船头的位置在变化，人对岸的位移小于船长。",
      "船的退距还与人和船的质量有关。",
    ],
  },
  'P15-1': {
    labels: ["回复力方向", "周期与角频率", "振幅与能量", "碰撞后振动", "由速率反算振幅"],
    prerequisites: ["P04-1", "P08-3"],
    prompt: "水平弹簧振子在平衡位置左侧，正向右运动。判断此时快慢怎样变化，先标出什么？",
    choices: ["从平衡位置指向振子的位移，再画反向的回复力", "直接把速度的反方向当回复力方向", "把从上次端点出发走过的路程当作位移"],
    reasons: [
      "回复力指向右，和速度同向，振子正在加速。",
      "回复力指向平衡位置。靠近平衡位置时，力与速度同向。",
      "简谐运动的位移以平衡位置为原点，要区分左右。",
    ],
  },
  'P15-2': {
    labels: ["整周期计时", "摆长与周期", "受迫振动频率", "有效摆长与斜率", "电梯中的摆"],
    prerequisites: ["P15-1", "P04-2"],
    prompt: "从小球向右经过最低点开始计时。要测一个完整周期，计到哪次经过最低点？",
    choices: ["下次向右经过时", "紧接着的第一次向左经过时", "第一次到右端再回到最低点前的最高处"],
    reasons: [
      "一个周期后位置和速度都回到原状态。中间还会有一次向左经过。",
      "位置恢复了，运动方向相反，这只走了半个周期。",
      "到右端只完成四分之一个周期，速度还为零。",
    ],
  },
  'P16-1': {
    labels: ["质点起振方向", "波速关系", "相位差", "波前到达", "首次到峰"],
    prerequisites: ["P15-1"],
    prompt: "一列横波向右传播。看某点下一瞬间向上还是向下振动，先看哪里？",
    choices: ["看紧挨着它左边的波形", "看右边的波形", "看这个点此刻在横轴上方还是下方"],
    reasons: [
      "右传时，稍左处的振动状态稍后传到该点。把整条曲线向右平移一点即可看出。",
      "从右边传来的状态对应向左传播的波。",
      "位置的正负能判断回复力方向，不能唯一判断速度方向。",
    ],
  },
  'P16-2': {
    labels: ["整波长多解", "传播方向", "波速范围", "质点速度判波向", "周期数筛选"],
    prerequisites: ["P16-1"],
    prompt: "相隔一小段时间的两张波形图，第二张看似向右平移了 1 m。已知波向右传播，先写怎样的可能位移？",
    choices: ["$1\\,\\mathrm m+n\\lambda$，n 为非负整数", "只取 1 m", "每次再加半个波长"],
    reasons: [
      "每多平移一个完整波长，波形仍和第二张图重合。再用时间和速度范围筛选。",
      "这是最小右移量，两帧之间还可能传播了若干完整波长。",
      "平移半个波长会把波峰换成波谷，不能重合。",
    ],
  },
  'P16-3': {
    labels: ["多普勒效应", "介质切换", "路程差", "振动叠加", "首次相消"],
    prerequisites: ["P16-1"],
    prompt: "两个同频同相声源发出声波，判断某处是加强还是减弱，先从平面图量什么？",
    choices: ["该处到两个声源的距离之差的绝对值", "两声源间的距离", "该处到两声源的距离之和"],
    reasons: [
      "传播同样一个波长相位相差一周。用路程差和波长比较即可。",
      "声源间距固定，听众走动时听到的强弱仍会不同。",
      "同相波到达时取决于两条路谁多走了多少，等距离处都同相。",
    ],
  },
  'P17-1': {
    labels: ["折射中的频率", "折射率", "全反射判别", "出射范围", "多层界面"],
    prerequisites: ["P16-1"],
    prompt: "光线从玻璃射向空气，图上给了光线与界面的夹角。判断是否有折射光，先画什么？",
    choices: ["在入射点作法线，标玻璃内的入射角", "把光线与界面的夹角直接和临界角比较", "先延长入射线，默认穿出玻璃"],
    reasons: [
      "先确定由光密介质射向光疏介质，再把与法线的夹角同临界角比较。",
      "图中给的角和入射角互为余角。",
      "可能发生全反射，需要先核对介质和入射角。",
    ],
  },
  'P17-2': {
    labels: ["偏振片方向", "条纹间隔数", "波长测量", "双波长重合", "介质中的条纹"],
    prerequisites: ["P16-3"],
    prompt: "双缝实验中量得第 2 条亮纹中心到第 8 条亮纹中心的距离，先除以几？",
    choices: ["除以 6", "除以 7", "除以 8"],
    reasons: [
      "把两端亮纹都点出来，七个中心之间只有六个间隔。",
      "七是把起点与终点都计入的亮纹条数。",
      "起点在第二条亮纹，前面的间隔没有量到。",
    ],
  },
  'P18-1': {
    labels: ["安培力方向", "夹角与力", "有效长度", "斜面导轨", "磁体反作用"],
    prerequisites: ["P13-1", "P03-3"],
    prompt: "弯导线处在匀强磁场中，导线平面垂直磁场。求整段所受安培力，先画哪段有效长度？",
    choices: ["顺电流从入口指向出口的直线段", "整段弯导线拉直后的长度", "从出口指回入口的线段"],
    reasons: [
      "每小段受力方向不同。把有向线段首尾相加，合成结果只与两端相对位置有关。",
      "各段力不能只加大小。闭合一圈就是总长度很长而合力为零的例子。",
      "长度相同但方向相反，会把合力方向判反。",
    ],
  },
  'P18-2': {
    labels: ["电性与偏转", "半径与比荷", "半圆直径", "有界磁场首次出界", "弦长与圆心角"],
    prerequisites: ["P06-1", "P13-1", "P04-1"],
    prompt: "带电粒子垂直射入匀强磁场，已画出入射速度和出射点。要补出圆弧，哪组辅助线能确定圆心？",
    choices: ["入射速度的垂线和入、出点连线的垂直平分线", "沿入射速度的直线和出入点连线", "直接取入射点和出射点的中点"],
    reasons: [
      "半径垂直切线，两端点到圆心等距。交点还要在洛伦兹力指向的一侧。",
      "入射速度是圆弧的切线方向，圆心不在这条切线上。",
      "这相当于先认定走了半圆。一般情形下两点之间只是一条弦。",
    ],
  },
  'P18-3': {
    labels: ["选速器电性", "无偏转条件", "质谱半径", "回旋加速周期", "两磁区衔接"],
    prerequisites: ["P18-2", "P10-3"],
    prompt: "粒子在正交电磁场中沿垂直两场的方向匀速直线通过，随后单独进入偏转磁场。先在哪一段求速率？",
    choices: ["选速段，用电场力与磁场力平衡", "选速段，令磁场力单独提供向心力", "偏转段，令磁场力做功改变动能"],
    reasons: [
      "直线匀速通过时两力抵消，先求共同速率，再把它带入下一段的半径公式。",
      "该段轨迹是直线，不能忽略同时存在的电场力。",
      "磁场力始终垂直速度，偏转段的速率不因它而改变。",
    ],
  },
  'P19-1': {
    labels: ["感应方向", "磁通变化率", "磁场反向", "分段电流", "总感应电量"],
    prerequisites: ["P13-1", "P11-2"],
    prompt: "线圈里向纸内的磁场正在减弱。判断感应电流方向，先画哪支箭头？",
    choices: ["画向纸内的感应磁场", "画向纸外的感应磁场", "磁场方向不变，不画感应磁场"],
    reasons: [
      "向内的磁通量正在减少，感应效果要阻碍这种减少。再用右手螺旋定则绕出电流。",
      "这样会使原本向内的磁通量减少得更快。",
      "即使方向未变，磁场大小改变也会使磁通量变化。",
    ],
  },
  'P19-2': {
    labels: ["电动势与闭合条件", "切割电动势", "回路与安培力", "收尾速度", "进场外力功"],
    prerequisites: ["P19-1", "P18-1", "P12-2"],
    prompt: "金属棒垂直切割匀强磁场，导轨远端开关断开。判断是否有持续的磁阻力，先检查什么？",
    choices: ["棒、导轨和负载能否形成闭合通路", "只检查棒的速度是否为零", "把棒电阻代入公式直接求电流"],
    reasons: [
      "棒两端可有感应电压。开路时没有持续的回路电流，也没有对应的持续安培力。",
      "有速度可以有动生电动势，不能由此断定有持续电流。",
      "棒还需要一条电荷能够返回的路径。断开的回路不能只算棒的电阻。",
    ],
  },
  'P19-3': {
    labels: ["互感条件", "自感变化率", "涡流制动", "断电瞬间", "导体开缝"],
    prerequisites: ["P19-1", "P12-2"],
    prompt: "线圈和灯泡并联接在电源上。突然断开电源，线圈与灯仍构成闭合回路。先保留哪个方向？",
    choices: ["线圈支路中原来的电流方向", "灯泡原来的电流方向", "把两支路电流同时置零"],
    reasons: [
      "自感阻碍电流突变。沿原线圈电流方向绕回灯泡，可以判断灯中瞬间的电流方向。",
      "断电后灯成为线圈电流返回的支路，流经它的方向可能反转。",
      "电源断开，但线圈中储存的磁场能仍可通过灯释放。",
    ],
  },
  'P20-1': {
    labels: ["中性面状态", "角频率读图", "峰值与有效值", "正负电量", "非正弦波发热"],
    prerequisites: ["P19-1", "P12-1"],
    prompt: "一个周期内电流先为正再为负，波形由两段矩形组成。求有效值，先写什么？",
    choices: ["两段分别算焦耳热再相加", "正负电流按时长求平均", "用最大值除以根号二"],
    reasons: [
      "有效值按相同时间、相同电阻、发热相同定义。每段都要平方后按时长累加。",
      "正负能抵消的是净电量，发热不会抵消。",
      "这是正弦式交流的关系，题中的波形不满足。",
    ],
  },
  'P20-2': {
    labels: ["负载反推原线圈", "匝数比", "线路损耗", "升降压衔接", "等效输入电阻"],
    prerequisites: ["P20-1", "P12-1"],
    prompt: "电站以给定功率通过升压变压器远距离输电，线路有电阻。求线上发热，先算什么？",
    choices: ["用送出功率除以升压后的输电电压求线路电流", "把输电电压直接除以线路电阻", "把发电机电流直接当作线路电流"],
    reasons: [
      "在题设纯电阻、理想变压器模型下，输电电流决定线路的 I²R 损耗。",
      "输电电压还要供给用户，线路电阻两端的电压只是线路压降。",
      "升压后电压变大，同功率下副线圈电流变小。",
    ],
  },
  'P21-1': {
    labels: ["四分之一周期", "参数与周期", "电磁能转换", "能量占比", "由能量峰求周期"],
    prerequisites: ["P10-2", "P19-3"],
    prompt: "理想 LC 回路电容器刚充满时开始放电。问第一次电流最大时的电容器电压，从哪里判断？",
    choices: ["总能量守恒，检查电场能还剩多少", "认为电压与电流同时最大", "按一个完整周期后电荷回到原值来判断"],
    reasons: [
      "电流最大时磁场能达到总能量，电场能降至零，电容器电压也为零。",
      "电场能和磁场能会相互转化，同时最大将超过总能量。",
      "回到原状态时电流再次为零，需要找更早的第一次峰值。",
    ],
  },
  'P21-2': {
    labels: ["调谐与解调", "往返测距", "谐振波长", "脉冲宽度", "共同延迟消除"],
    prerequisites: ["P21-1", "P13-2"],
    prompt: "雷达两次测同一方向上目标的距离，接收都有相同延迟。求两次距离之差，怎样处理时间？",
    choices: ["两个往返时间相减，再乘传播速度的一半", "直接用时间差乘传播速度", "先把两个时间相加再平均"],
    reasons: [
      "相减能消掉固定延迟，回波多走的是距离变化量的两倍。",
      "忽略了发射和返回都走了一段变化的距离。",
      "平均时固定延迟仍保留，也无法区分两次路程。",
    ],
  },
  'P22-1': {
    labels: ["零点修正", "标定斜率", "反推载荷", "遮光测速", "液压反推水深"],
    prerequisites: ["P01-2"],
    prompt: "力传感器在不受力时输出 0.50 V。标定图线为直线，求未知力，先怎样处理读数？",
    choices: ["从电压读数中减去空载值", "读数直接除以标定斜率", "给所有电压再加上 0.50 V"],
    reasons: [
      "传感器有零点偏置，只有多出的电压才与力成正比。",
      "这样空载时也会算出非零的力。",
      "已经包含一次偏置，再加会把误差放大。",
    ],
  },
  'P22-2': {
    labels: ["分压变化", "光敏电阻", "热敏阈值", "控制区间", "压力报警"],
    prerequisites: ["P22-1", "P11-2"],
    prompt: "热敏电阻和定值电阻串联在恒压电源上。温度升高，热敏电阻变小。判断报警器输入电压怎样变，先查什么？",
    choices: ["报警器的取样端接在哪个电阻两端", "总电流增加就判输入电压升高", "电源电压不变就判输入电压不变"],
    reasons: [
      "两段电压之和固定。定值电阻分压增加，热敏电阻分压减小。",
      "若取样在热敏电阻两端，分压反而会降低。",
      "恒定的是两段电阻的总电压，各段分压可变。",
    ],
  },
  'P23-1': {
    labels: ["布朗运动", "平动动能与温度", "分子势能差", "引力与斥力", "颗粒大小与温度"],
    prerequisites: [],
    prompt: "显微镜中小颗粒比大颗粒的无规则运动更明显。判断液体中分子运动情况，先分清什么？",
    choices: ["看见的颗粒和撞击它的液体分子", "直接把颗粒轨迹看成某个水分子的轨迹", "运动更剧烈就说明小颗粒附近水温更高"],
    reasons: [
      "观察的是颗粒受分子无规则撞击的结果，小颗粒更容易显出各方向撞击的不平衡。",
      "颗粒比水分子大得多，一次位移来自许多次碰撞。",
      "相同温度下，颗粒大小本身就会影响观察到的运动程度。",
    ],
  },
  'P23-2': {
    labels: ["面积误差", "纯油酸体积", "网格估面积", "摩尔体积估算", "多滴对比"],
    prerequisites: ["P23-1"],
    prompt: "一滴稀油酸溶液在水面铺成膜。用体积除以面积估算分子直径，分子上该用哪个体积？",
    choices: ["一滴溶液中纯油酸的体积", "整滴溶液的体积", "配制时量取的全部油酸体积"],
    reasons: [
      "先求单滴溶液体积，再按体积分数求其中油酸的体积。",
      "溶剂没有留在油酸单分子层中。",
      "这对应整瓶溶液所含的油酸，水面上只滴了一滴。",
    ],
  },
  'P24-1': {
    labels: ["压强的微观解释", "绝对压强", "液柱封气", "气体量变化", "真空罐连通"],
    prerequisites: ["P23-1"],
    prompt: "密闭容器上的压力表显示 50 kPa，表压以大气为零。等容升温前，怎样把它代入状态方程？",
    choices: ["先加当地大气压，再用热力学温度", "直接代入表压", "用大气压减表压"],
    reasons: [
      "气体状态方程用绝对压强。表指零时，气体压强仍等于外界大气压。",
      "表压只给出了相对外界的压强差。",
      "正表压代表罐内比外面压强高，差值的方向反了。",
    ],
  },
  'P24-2': {
    labels: ["活塞受力", "附加载荷", "刚触限位", "活塞运动分段", "降温遇支架"],
    prerequisites: ["P24-1", "P03-3"],
    prompt: "竖直汽缸内的气体受热，活塞缓慢上升后碰到挡板。继续加热，怎样把过程分开？",
    choices: ["以刚碰到挡板为界，先等压后等容", "全程等压，活塞质量没有变", "全程等容，汽缸壁是刚性的"],
    reasons: [
      "自由滑动时外界载荷固定，挡板限制后活塞不再移动，体积锁定，压强可增大。",
      "接触挡板后多了挡板的作用力，外界约束已经改变。",
      "汽缸壁不变形，活塞却在移动，封闭气体的体积会变化。",
    ],
  },
  'P24-3': {
    labels: ["晶体各向异性", "润湿与弯月面", "双面液膜", "杆与膜平衡", "圆形接触线"],
    prerequisites: [],
    prompt: "水平细杆被竖直肥皂膜向上拉。给出表面张力系数和杆长，先检查什么？",
    choices: ["膜有几个自由表面在接触线上拉杆", "把膜的总面积乘表面张力系数", "只算杆的一条边长"],
    reasons: [
      "肥皂膜有前后两个表面，沿杆各贡献一份拉力。",
      "表面张力系数是单位长度的力。要数接触线的长度。",
      "同一段杆与膜的两个自由表面都接触，会漏掉一份力。",
    ],
  },
  'P25-1': {
    labels: ["绝热做功", "内能变化符号", "气体膨胀功", "多过程热量", "搅拌做功"],
    prerequisites: ["P24-1", "P08-2"],
    prompt: "气体放出热量的同时被活塞压缩。若使用 $\\Delta U=Q+W$，先怎样给两项定号？",
    choices: ["放热取负，外界对气体做功取正", "放热和压缩都取负", "放热和压缩都取正"],
    reasons: [
      "看能量进出气体的方向，再比较两项大小，才能判内能增减。",
      "压缩时外界把能量传给气体。",
      "放出的热量离开气体，Q 应取负。",
    ],
  },
  'P25-2': {
    labels: ["第二定律", "热机效率", "制冷能量账本", "循环净功", "热泵供热"],
    prerequisites: ["P25-1"],
    prompt: "热机走完一个循环，给出了各段吸热和放热。求效率的分母用什么？",
    choices: ["各吸热阶段从外界吸收的热量之和", "吸热减放热", "各段热量绝对值之和"],
    reasons: [
      "分子才是净输出功。一个循环内内能改变量为零，净功等于吸热减放热。",
      "这是净输出功。拿它作分母，会误算成百分之百。",
      "放出的热量没有作为能量输入，不应再加进分母。",
    ],
  },
  'P26-1': {
    labels: ["散射证据", "能级差", "谱线计数", "吸收跃迁", "电离能"],
    prerequisites: [],
    prompt: "大量氢原子处在第 4 能级，问可能辐射多少种不同频率的光。先画什么？",
    choices: ["从第 4 能级向下的各级和所有可能的向下箭头", "只画从第 4 能级直接向下的箭头", "只画一条依次下降的路线"],
    reasons: [
      "有些原子会先到中间能级，再继续跃迁。数能量差不同的箭头。",
      "漏掉了到达中间能级后发生的跃迁。",
      "那是一颗原子的一种可能经历，大量原子可以走不同路线。",
    ],
  },
  'P26-2': {
    labels: ["光强与饱和电流", "逸出功", "遏止电压", "频率图线斜率", "变频后能量"],
    prerequisites: ["P13-2", "P10-1"],
    prompt: "用同一种金属，入射光频率不变且超过极限频率，只把光强调大。判断遏止电压，先确认什么？",
    choices: ["单个光子的能量有没有变化", "只看每秒逸出的电子数", "假定光强增加会降低逸出功"],
    reasons: [
      "频率不变，每个光子的能量不变，最大初动能也不变。",
      "它主要影响饱和电流，不能直接决定使最快电子停下的电压。",
      "在这一模型中逸出功由金属表面性质决定。",
    ],
  },
  'P26-3': {
    labels: ["单粒子与干涉", "动量和波长", "加速电压", "不同质量粒子", "中子动能比"],
    prerequisites: ["P10-3", "P14-1"],
    prompt: "两个非相对论粒子质量不同，动能相同。要比较物质波波长，先把动能换成什么？",
    choices: ["动量大小", "把相同动能直接当成相同光子能量", "认为速度和波长成正比"],
    reasons: [
      "$p=\\sqrt{2mE_k}$，再用 $\\lambda=h/p$。即使动能相同，质量仍会影响结果。",
      "有静质量的粒子不能照搬光子能量等于 hc 除以波长的关系。",
      "物质波波长与动量成反比，比较速度还漏了质量。",
    ],
  },
  'P27-1': {
    labels: ["电荷数守恒", "半衰期", "衰变链次数", "本底修正", "母子核计数"],
    prerequisites: [],
    prompt: "放射源的两次计数率之比不是二的整数次幂，另测得稳定的本底计数率。求半衰期前先做什么？",
    choices: ["两次读数分别减去本底再求比", "直接求两次读数之比", "只在第二次读数中扣除本底"],
    reasons: [
      "半衰期规律适用于放射源自身的计数率，本底在两次读数中各贡献一份。",
      "同一个数加到分子和分母上会改变比值。",
      "第一次也包含环境贡献，两次都需要修正。",
    ],
  },
  'P27-2': {
    labels: ["比结合能与放能", "质量亏损", "总结合能变化", "反冲能量分配", "拆核吸能"],
    prerequisites: ["P14-2", "P27-1"],
    prompt: "给出反应两边各核的比结合能。判断核反应吸能还是放能，先算什么？",
    choices: ["各个核的比结合能乘质量数，再按个数合计", "直接把各比结合能相加", "只检查电荷数和质量数是否守恒"],
    reasons: [
      "总结合能增加，产物结合得更紧，相应能量释放。",
      "比结合能按每个核子计算，质量数不同就不能直接相加。",
      "这两项可用于配平核反应，无法据此求质量亏损的大小。",
    ],
  },
  'P28-1': {
    labels: ["证据边界", "能源效率", "节能量", "光储调度", "抽水蓄能"],
    prerequisites: ["P08-1", "P08-3"],
    prompt: "海岛用高处水库发电，为照明供电一整夜。已知灯的功率、时长和发电效率，倒推用水量先换算什么？",
    choices: ["总用电量除以发电效率，得到所需重力势能", "总用电量再乘发电效率", "直接把照明功率和重力势能相等"],
    reasons: [
      "发电只把部分重力势能转化为电能，储存的能量要多于输出量。",
      "这是已知输入求输出。倒推时要反过来。",
      "一边是每秒能量，一边是总能量，须先乘供电时间。",
    ],
  },
  'P29-1': {
    labels: ["回波信息", "超声深度", "光纤全反射", "光纤延时", "双回波测距"],
    prerequisites: ["P17-1", "P21-2"],
    prompt: "仪器收到来自两处界面的超声波回波，且传播速度相同。求两界面间距，先读哪个时间？",
    choices: ["两回波的到达时差", "第一道回波的到达时间", "两次回波时间之和"],
    reasons: [
      "公共路程相消，再考虑深处回波多走了一去一回。",
      "它反映探头到第一界面的距离。",
      "前半段共同路程会被重复计算，间距对应的是多走的路。",
    ],
  },
  'P30-1': {
    labels: ["光速不变", "时间膨胀", "长度收缩", "航行时间", "由时差求速度"],
    prerequisites: [],
    prompt: "飞船舱内同一盏灯先后闪两次，地球和飞船各测得一段时间。先判断谁测到了固有时间？",
    choices: ["看两次闪光在哪个参考系发生于同一地点", "哪一方同时看到了两次闪光", "一律取地球上的钟"],
    reasons: [
      "飞船上的灯相对舱内静止，两次事件同地，船上时钟直接给出固有时间。",
      "要比较的是两个事件发生的间隔，收到光还受传播时间影响。",
      "地球参考系没有特殊地位。这盏灯在地球系中的位置在变。",
    ],
  },
  'P31-1': {
    labels: ["碰撞守恒量", "粘合后爬高", "碰撞与摩擦", "多段能量", "弹丸穿透反推"],
    prerequisites: ["P14-2", "P08-3", "P08-2"],
    prompt: "弹丸穿过木块，木块随后在光滑面上把弹簧压到最短。已知压缩量和弹丸出射速度，倒推入射速度先选哪一段？",
    choices: ["单算穿出后到弹簧最短这一段", "全程用机械能守恒", "全程只对弹丸和木块用动量守恒"],
    reasons: [
      "先用机械能守恒求木块刚被穿出时的速度，再回到穿透阶段用水平动量守恒。",
      "穿透期间有机械能损失，不能跨过碰撞直接守恒。",
      "弹簧压缩期间会给木块外力冲量，必须把这个过程分开。",
    ],
  },
  'P31-2': {
    labels: ["板块摩擦方向", "共速速度", "相对运动", "临界长度", "双向运动"],
    prerequisites: ["P04-4", "P14-2", "P08-4"],
    prompt: "小块从长板左端滑上，板也向右运动，二者最终恰好共速且小块未掉下。最短板长对应哪个量？",
    choices: ["达到共速前小块相对板向右移动的最大距离", "小块共速前的对地位移", "板共速前的对地位移"],
    reasons: [
      "板端也在移动，比较同一时段内小块和板的对地位移之差。",
      "把右端当作不动会高估所需长度。",
      "它只给板端移动的距离，没有说明小块在板上走了多远。",
    ],
  },
  'P31-3': {
    labels: ["内轨支持力", "过顶最小初速", "检查是否离轨", "平抛落点", "轨道高度衔接"],
    prerequisites: ["P06-2", "P05-2", "P08-3"],
    prompt: "小球沿竖直内圆轨道到顶端后水平飞出。用机械能算出了顶速，列平抛方程前还要检查什么？",
    choices: ["顶点所需向心力能否由重力和非负支持力提供", "只要顶速的平方大于零就能过顶", "令顶速必定等于临界速度"],
    reasons: [
      "若算出轨道需要拉住小球，它早已脱离内轨，预设的抛出点就不成立。",
      "能量够达到该高度，不代表沿途能保持接触。",
      "只有刚好维持接触才取临界值，一般顶速还可以更大。",
    ],
  },
  'P32-1': {
    labels: ["首次出界", "加速入磁区", "半径与电压", "几何边界", "速度方向衔接"],
    prerequisites: ["P10-3", "P18-2", "P08-2"],
    prompt: "粒子在有限磁区中做圆周运动，图上圆与两条边界都有交点。哪一个点作为下一段的起点？",
    choices: ["从入射点沿运动方向第一次穿出边界的点", "到入射点直线距离最近的交点", "圆上坐标最大的点"],
    reasons: [
      "先由电性和速度标明转向，再沿弧线找第一个真正越界的位置，出射速度沿切线。",
      "直线距离短的交点可能在沿轨迹绕行很久之后。",
      "粒子可能尚未到极值点就已进入另一场区。",
    ],
  },
  'P32-2': {
    labels: ["同速无感应", "相对切割速度", "双棒共速", "热量与动量", "安培力冲量"],
    prerequisites: ["P19-2", "P14-2", "P08-4"],
    prompt: "两根平行棒在同一匀强磁场的导轨上同向滑动，速度不同。求闭合回路感应电动势，先看什么？",
    choices: ["两棒间距每秒变化多少", "只算较快那根棒的切割电动势", "把两棒切割电动势的大小相加"],
    reasons: [
      "磁通量由两棒围成的面积决定，同向运动时用两速率之差的绝对值。",
      "较慢的棒也在切割磁感线，回路中两项方向相反。",
      "若两棒同速，面积不变，结果应为零。相加不满足这个检验。",
    ],
  },
  'P33-1': {
    labels: ["平方化直线", "斜率与加速度", "尺度误差", "平抛线性化", "阻力与截距"],
    prerequisites: ["P02-1", "P08-2"],
    prompt: "实验得到一组匀加速运动的速度和位置数据，初速度未知。怎样作图，才能由一条直线的斜率直接求加速度？",
    choices: ["横轴位移，纵轴速度平方", "横轴位移，纵轴速度", "横轴位移的平方，纵轴速度平方"],
    reasons: [
      "$v^2=v_0^2+2ax$，初速度贡献截距，不影响斜率。",
      "速度与位移一般不是线性关系，切线斜率也并非加速度。",
      "方程中位移是一次项，再平方反而破坏线性关系。",
    ],
  },
  'P33-2': {
    labels: ["倒数线性化", "斜率与内阻", "限流保护", "表内阻修正", "电压倒数拟合"],
    prerequisites: ["P12-3", "P11-3"],
    prompt: "电池、理想电流表和电阻箱串联，改变电阻箱的阻值 R，已知电流满足 $I=E/(R+r)$。先怎样变换得到直线？",
    choices: ["以 R 为横轴，以 1/I 为纵轴", "直接以 R 为横轴、I 为纵轴", "以 1/R 为横轴、I 为纵轴，忽略内阻"],
    reasons: [
      "取倒数后斜率为 1/E，截距为 r/E，可分别反推电源参数。",
      "电流是一次式的倒数，图线通常是曲线。",
      "只有内阻可忽略时才近似可行，题目还需要保留内阻信息。",
    ],
  },
}
;
// pathways.js
'use strict'
// This store only contains the learner's decisions that predate a full question.
// The two placement items, time, reviews and mistakes stay in the ordinary log.
const insight = (s) => (db.insights[s.id] ??= {})
const evidence = (s) => db.insights[s.id]
function validInsights(entries) {
  const map = (v) => !!v && typeof v === 'object' && !Array.isArray(v)
  const count = (n) => Number.isSafeInteger(n) && n >= 0 && n < 1e8
  if (entries === undefined) return true
  return (
    map(entries) &&
    Object.entries(entries).every(([id, log]) => {
      if (!Object.hasOwn(modelCoaches, id) || !map(log)) return false
      const { peer, placement, decision } = log
      if (
        decision !== undefined &&
        (!map(decision) ||
          !count(decision.day) ||
          !count(decision.pick) ||
          decision.pick > 2 ||
          !count(decision.tries) ||
          decision.tries < 1 ||
          !count(decision.miss) ||
          decision.miss > decision.tries ||
          (decision.lastMiss !== undefined && ![1, 2].includes(decision.lastMiss)))
      )
        return false
      if (
        peer !== undefined &&
        (!map(peer) ||
          !count(peer.day) ||
          typeof peer.pick !== 'boolean' ||
          !count(peer.tries) ||
          peer.tries < 1 ||
          !count(peer.miss) ||
          peer.miss > peer.tries)
      )
        return false
      if (
        placement !== undefined &&
        (!map(placement) ||
          !count(placement.day) ||
          !Array.isArray(placement.base) ||
          placement.base.length !== 2 ||
          !placement.base.every(count))
      )
        return false
      return true
    })
  )
}
function peerCard(s, pick) {
  const { check, boundary } = modelCoaches[s.id]
  const past = evidence(s)?.peer
  const ok = pick === check.right
  const message =
    pick === undefined
      ? past && past.pick !== check.right
        ? '上次在这里有分歧，再想一想。'
        : '帮小岬检查这句话。'
      : ok
        ? '判断正确'
        : '再核对条件'
  return `<div class="peer-dialogue">
    ${dockArt.face('classmate', 46, true)}
    <div><small>${message}</small><p>${esc(check.claim)}</p>
    ${
      pick === undefined
        ? `<div class="actions">${btn('成立', 'peer:' + s.id + ':1', 'btn')}${btn('不成立', 'peer:' + s.id + ':0', 'btn')}</div>`
        : `<div class="peer-reply ${ok ? 'right' : 'wrong'}" role="status" tabindex="-1">
      <b>${icon(ok ? 'check' : 'bulb', 16)}${check.right ? '这句话成立' : '这句话不成立'}</b>
      <p>${esc(check.reason)}</p>${boundary ? `<p>${esc(boundary)}</p>` : ''}
      <div class="actions">${btn('动手验证' + icon('right', 15), tripWhere(s, 2), 'text')}
        ${btn('重新判断', 'peer:' + s.id + ':reset', 'text muted')}</div>
    </div>`
    }</div></div>`
}
handlers.peer = (id, answer, el) => {
  const root = el.closest('.peer-dialogue')
  const s = bySkill[id]
  if (!root || !s || !modelCoaches[id]) return
  const pick = answer === 'reset' ? undefined : answer === '1'
  if (pick !== undefined) {
    const ok = markDecision(s, 'peer', pick ? 0 : 1)
    harborSound.play(ok ? 'good' : 'bad')
  }
  const box = root.parentElement
  root.outerHTML = peerCard(s, pick)
  box.querySelector('.peer-reply, .peer-dialogue button')?.focus({ preventScroll: true })
}
// Require one fresh attempt on each target. Re-reading either solution, an old
// passing flag or returning from a hint cannot turn an assisted result into a pass.
const checkLevels = [0, 2]
function placementStatus(s) {
  const check = evidence(s)?.placement
  if (!check || !Array.isArray(check.base)) return null
  const flags = checkLevels.map((level, i) => {
    const a = stat(s.qs[level])
    return a.attempts > check.base[i] ? (a.independent ? 1 : -1) : 0
  })
  const next = flags.indexOf(0)
  const at = next < 0 ? flags.indexOf(-1) : next
  return { flags, at, passed: at < 0, target: checkLevels[at], pending: next >= 0 }
}
function checkEntrance(s) {
  const check = placementStatus(s)
  if (check?.passed) return btn('两题已通过 · 真题挑战' + icon('right', 15), tripWhere(s, 7), 'text')
  const text = check ? (check.pending ? '继续两题验证' : '补上未通过的一题') : '已学过？用两题验证'
  return btn(text + icon('right', 15), 'checkStart:' + s.id, 'text')
}
handlers.checkStart = (id) => {
  const s = bySkill[id]
  if (!s || !modelCoaches[id]) return
  if (!placementStatus(s)) {
    insight(s).placement = { day: today(), base: checkLevels.map((i) => stat(s.qs[i]).attempts || 0) }
    save()
  }
  const check = placementStatus(s)
  if (check.passed) return jump(tripRoute(s, 7))
  openCheckItem(s, check.target)
}
function openCheckItem(s, level) {
  // Clear just a closed review. Live drafts including annotations, an open
  // self-marking rubric and hints always travel with their original item.
  const r = tripTask(s, 6, level)
  if (r?.result && r.result !== 'grading') delete tripState(s).tasks[tripQuestionKey(6, level)]
  save()
  jump(tripRoute(s, 6, level))
}
handlers.checkNext = (id, level) => {
  const s = bySkill[id]
  if (s && checkLevels.includes(+level)) openCheckItem(s, +level)
}
handlers.leaveCheck = (id) => {
  if (!modelCoaches[id]) return
  delete insight(bySkill[id]).placement
  save()
  render(false)
}
function checkBanner(s, n, i) {
  if (n !== 6 || !checkLevels.includes(i)) return ''
  const check = placementStatus(s)
  if (!check) return ''
  if (check.passed)
    return `<div class="check-band passed">${icon('check', 18)}<span>两题独立通过，可以直接挑战真题。其余练习与一周后的迁移题仍单独记录。</span></div>`
  const note = !check.pending
    ? '只补未通过的判断，已独立完成的题保留。'
    : '两题独立答对即可跳到真题，提示后需重做。'
  return `<div class="check-band"><span><b>两题验证</b>　${note}</span>${btn('转为自练', 'leaveCheck:' + s.id, 'text muted')}</div>`
}
function checkFooter(s, n, i, row) {
  if (n !== 6 || !checkLevels.includes(i) || !row.result || row.result === 'grading') return ''
  const check = placementStatus(s)
  if (!check || !check.flags[checkLevels.indexOf(i)]) return ''
  if (check.passed)
    return `<div class="quest-response">${action('直接挑战真题', tripWhere(s, 7))}${btn('继续本关练习', tripWhere(s, 6, s.qs.find((q) => !won(q))?.level ?? 3), 'text')}</div>`
  const level = check.target
  const next = 'checkNext:' + s.id + ':' + level
  if (check.pending) {
    return `<div class="quest-response">${action(level === 2 ? '验证第二题' : '验证基础判断', next)}${!won(s.qs[i]) ? btn('先补这一步', tripWhere(s, i ? 5 : 3, 0), 'text') : ''}</div>`
  }
  const fix = level ? '跟做模型变式' : '回看基础判断'
  return `<div class="quest-response">${action(fix, tripWhere(s, level ? 5 : 3, 0))}${btn('独立重做' + (level ? '变式' : '基础题'), next, 'text')}</div>`
}
;
// first-step.js
'use strict'
// Short decisions share evidence with the notebook, but never award credit for a
// numerical answer. Order and current choice survive a refresh on the same URL.
function decisionTask(s, method, pick) {
  if (method === 'peer') {
    const c = modelCoaches[s.id].check
    return { prompt: c.claim, options: ['成立', '不成立'], key: c.right ? 0 : 1, explanation: c.reason }
  }
  const d = modelDecisions[s.id]
  return {
    prompt: d.prompt,
    options: d.choices,
    key: 0,
    explanation: pick ? d.reasons[pick] + ' ' + d.reasons[0] : d.reasons[0],
  }
}
function markDecision(s, method, k) {
  const prev = evidence(s)?.[method]
  const ok = k === decisionTask(s, method).key
  insight(s)[method] = {
    day: today(),
    pick: method === 'peer' ? k === 0 : k,
    tries: (prev?.tries || 0) + 1,
    miss: (prev?.miss || 0) + Number(!ok),
    ...(method === 'decision' ? { lastMiss: ok ? prev?.lastMiss : k } : {}),
  }
  logStudy(route === 'errors' ? 'check' : 'decision', ok, 1, s.sub)
  save()
  return ok
}
function decisionErrors() {
  const rows = []
  for (const [id, entry] of Object.entries(db.insights)) {
    const s = bySkill[id]
    if (!s || s.sub !== ss() || !modelDecisions[id]) continue
    for (const method of ['decision', 'peer']) {
      const d = entry[method]
      if (!d || (method === 'peer' ? d.pick === modelCoaches[id].check.right : !d.pick)) continue
      const task = decisionTask(s, method)
      rows.push({
        key: id + '-' + method,
        day: d.day,
        s,
        code: s.code,
        title: s.name,
        kind: method === 'peer' ? '同伴快判' : '解题第一步',
        task,
        text: task.prompt,
        method,
      })
    }
  }
  return rows
}
function drillKey(key) {
  return key.length === 1 ? key + '~' + currentScope(key) : key
}
function validDrills(entries) {
  const option = (k) => Number.isInteger(k) && k >= 0 && k <= 2
  if (entries === undefined) return true
  return (
    entries &&
    typeof entries === 'object' &&
    !Array.isArray(entries) &&
    Object.entries(entries).every(([key, d]) => {
      const { ids, order, pos, pick, answers, when } = d || {}
      const [sub, scope] = key.split('~')
      const batch = key === sub + '~' + scope && validScope(sub, scope)
      return (
        Array.isArray(ids) &&
        ids.length > 0 &&
        ids.length <= 5 &&
        new Set(ids).size === ids.length &&
        ids.every(
          (id) =>
            typeof id === 'string' &&
            Object.hasOwn(modelDecisions, id) &&
            (key === id[0] || key === id || (batch && scopeContains(bySkill[id].code, sub, scope)))
        ) &&
        Array.isArray(order) &&
        order.length === 3 &&
        new Set(order).size === 3 &&
        order.every(option) &&
        Number.isInteger(pos) &&
        pos >= 0 &&
        pos <= ids.length &&
        Array.isArray(answers) &&
        answers.length === pos &&
        answers.every(option) &&
        (pick === undefined || (pos < ids.length && option(pick))) &&
        Number.isSafeInteger(when) &&
        when >= 0
      )
    })
  )
}
function firstIDs(sub) {
  const list = lessonPlan(sub)
  const high = list.map(({ s, direct, tier }, i) => {
    const past = evidence(s)?.decision
    // Do not make one recent slip monopolise a short mixed practice session.
    const score =
      (past?.pick ? 180 : !past ? 100 : Math.min(80, Math.max(0, today() - past.day) * 7)) +
      Number(direct) * 54 +
      Number(tier <= 4) * 27 -
      Math.min(i, 60) / 2
    return { s, score }
  })
  const ids = []
  const count = studyBudget() === 5 ? 3 : 5
  while (high.length && ids.length < count) {
    high.sort((a, b) => b.score - a.score)
    const chosen = high.shift().s
    ids.push(chosen.id)
    for (const candidate of high) if (candidate.s.ch === chosen.ch) candidate.score -= 40
  }
  return ids
}
function startDecisions(key) {
  const ids = key.length === 1 ? firstIDs(key) : [key]
  return { ids, pos: 0, answers: [], order: shuffle([0, 1, 2]), when: Date.now() }
}
function decisionRoute(id) {
  return 'exams/' + id[0] + '/first' + (id.length === 1 ? '' : '/' + id)
}
function firstSteps(which) {
  const sub = ss()
  if (which && (!Object.hasOwn(modelDecisions, which) || which[0] !== sub)) return jump('exams/' + sub, true)
  const target = which || sub
  const key = drillKey(target)
  if (!db.drills[key]) {
    db.drills[key] = startDecisions(target)
    save()
  }
  const d = db.drills[key]
  if (d.pos === d.ids.length) return decisionSummary(d, target)
  const s = bySkill[d.ids[d.pos]]
  const task = decisionTask(s, 'decision', d.pick)
  const solved = d.pick != null
  const back = which ? 'go:lesson/' + s.id : 'go:exams/' + sub
  const history = d.ids
    .map(
      (_, i) =>
        `<i class="${i === d.pos ? 'now' : i < d.pos ? (d.answers[i] === 0 ? 'ok' : 'miss') : ''}"></i>`
    )
    .join('')
  $('app').innerHTML = `<section class="first-set">
    <div class="decision-head">${btn(icon('back', 16) + (which ? '回到讲解' : '练习与真题'), back, 'text muted')}
    <span>解题第一步</span><span class="decision-counter">${d.pos + 1} / ${d.ids.length}</span></div>
    <div class="decision-track" aria-hidden="true">${history}</div>
    <article class="surface decision-question">
      <div class="decision-lesson">${pixelArt(s.code, 38)}
      <div><small>${subjects[sub]} · ${esc(s.ch.title)}</small><strong>先选思路，暂时不用算</strong></div></div>
      <h1 id="decisionPrompt" tabindex="-1">${esc(task.prompt)}</h1>
      ${probeOptions(task, d.order)}
      <div id="decisionAnswer" tabindex="-1"></div>
    </article></section>`
  const box = document.querySelector('.decision-question')
  const feedback = $('decisionAnswer')
  function show() {
    const task = decisionTask(s, 'decision', d.pick)
    const last = d.pos + 1 === d.ids.length
    feedback.innerHTML =
      markForecast(box, task, d.pick) +
      `<div class="actions">${action(last ? '看结果与下一题' : '下个情境', 'decisionNext:' + key)}
        ${btn('看原理图' + icon('down', 14), 'decisionDiagram', 'text', 'aria-expanded="false" aria-controls="decisionDiagram"')}</div>
        <section id="decisionDiagram" hidden><b>${esc(s.name)} · 同类情境示例</b>
        ${figureFrame(teachingVisual(s), '放大原理图')}<p>${esc(modelCoaches[s.id].first)}</p>
        ${btn('回看推导', 'go:lesson/' + s.id, 'text')}</section>`
  }
  if (solved) show()
  else
    for (const button of box.querySelectorAll('[data-forecast]'))
      button.onclick = () => {
        if (d.pick != null || !box.isConnected) return
        d.pick = +button.dataset.forecast
        d.when = Date.now()
        const right = markDecision(s, 'decision', d.pick)
        show()
        harborSound.play(right ? 'good' : 'bad')
        feedback.focus({ preventScroll: true })
        if (feedback.getBoundingClientRect().bottom > innerHeight - 56)
          feedback.scrollIntoView({ block: 'center' })
      }
}
handlers.decisionDiagram = (el) => {
  const part = $('decisionDiagram')
  part.hidden = !part.hidden
  el.setAttribute('aria-expanded', String(!part.hidden))
  if (!part.hidden) part.scrollIntoView({ block: 'nearest' })
}
handlers.decisionNext = (key) => {
  const d = db.drills[key]
  if (!d || d.pick == null || d.pos === d.ids.length) return
  d.answers.push(d.pick)
  delete d.pick
  d.pos++
  d.when = Date.now()
  d.order = shuffle([0, 1, 2])
  save()
  render()
}
handlers.newDecision = (key) => {
  if (!['P', 'C'].includes(key) && !Object.hasOwn(modelDecisions, key)) return
  db.drills[drillKey(key)] = startDecisions(key)
  save()
  jump(decisionRoute(key))
}
function decisionSummary(d, key) {
  const misses = d.answers.filter(Boolean)
  const target = d.answers.findIndex((k) => k !== 0)
  const s = bySkill[d.ids[target < 0 ? 0 : target]]
  const q = s.qs.slice(1).find((q) => !won(q)) || s.qs[2]
  $('app').innerHTML = `<section class="first-set">
    <div class="decision-head">${btn(icon('back', 16) + '回到练习', 'go:exams/' + s.sub, 'text muted')}<span>解题第一步</span></div>
    <article class="surface decision-question">
      <h1>独立判断正确 ${d.ids.length - misses.length} / ${d.ids.length}</h1>
      <p>${misses.length ? '判断有误的条件可在错题本里辨析。' : '已能辨认这些情境的起手方法。'}下一题自己写出过程，检验能不能用出来。</p>
      <div class="decision-recommend">${pixelArt(s.code, 40)}<div><small>${esc(s.name)} · 约 ${questionMinutes(q)} 分钟</small><b>${esc(modelDecisions[s.id].labels[q.level])}</b></div>
      ${action('独立解题', 'retry:' + q.key)}</div>
      ${d.ids
        .map(
          (
            id,
            i
          ) => `<details><summary>${icon(d.answers[i] ? 'repeat' : 'check', 16)}${esc(bySkill[id].name)}${icon('down', 15)}</summary><p>${esc(modelDecisions[id].prompt)}</p>
        <p><b>你的选择</b>　${esc(modelDecisions[id].choices[d.answers[i]])}</p>
        <p>${esc(decisionTask(bySkill[id], 'decision', d.answers[i]).explanation)}</p>
        ${btn('看本关讲解', 'go:lesson/' + id, 'text')}</details>`
        )
        .join('')}
      <div class="actions">${btn(key.length === 1 ? '再来一组' : '再练一次', 'newDecision:' + key, 'btn')}${misses.length ? btn('错题辨析', 'go:errors/checks/' + s.sub, 'text') : ''}</div>
    </article></section>`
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
