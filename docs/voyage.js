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
// A new attempt must not inherit an old pass while it still needs correction.
function paperStepDone(s, key, i) {
  const row = tripTask(s, 7, i, key)
  return !!row?.solo && !row.weak && !flowHasDraft(row)
}
function paperDone(s, key) {
  return !!key && paperStepDone(s, key, 0) && paperStepDone(s, key, 1)
}
// The two slots are independent across sources. A partially written
// response takes precedence over an untouched slot on that same source.
function paperPart(s, key) {
  for (const i of [0, 1]) if (flowHasDraft(tripTask(s, 7, i, key))) return i
  return paperStepDone(s, key, 0) && !paperStepDone(s, key, 1) ? 1 : 0
}
function exerciseGap(s) {
  return s.qs.find((q) => stat(q).attempts && !won(q))
}
function sprintReady(s) {
  return won(s.qs[3]) && !exerciseGap(s) && !s.qs.some(due)
}
function tripNext(s, mode = tripMode()) {
  const v = tripSaved(s)
  const verify = placementStatus(s)
  if (verify && !v?.passedPaper && !flowResume(s)) return verify.passed ? 7 : 6
  if (mode === 'sprint') {
    const draft = flowResume(s)
    if (draft?.stage >= 6) return draft.stage
    return (s.transfer && due(s.transfer)) || !(complete(s) || sprintReady(s)) ? 6 : 7
  }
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
  const button = document.querySelector(`[data-act="tripMode:${name}"]`)
  if (button?.closest('#practiceOptions[hidden]')) $('exerciseSetup')?.focus({ preventScroll: true })
  else button?.focus({ preventScroll: true })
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
  if (/^[1-7]$/.test(args[1])) {
    const exercise = Number(args[1]) >= 6
    return `<div class="wrap top quest-mast exercise-mast">${logo}
      <span class="spacer"></span>
      ${btn(icon('settings', 17) + (exercise ? '练习选项' : '探索选项'), 'practiceOptions', 'text', 'id="exerciseSetup" aria-expanded="false" aria-controls="practiceOptions"')}
      ${
        exercise
          ? btn('保存并退出', 'go:home', 'btn quiet trip-back')
          : btn('返回海岛', 'go:world/' + s.sub + '/' + s.id, 'btn quiet trip-back')
      }</div>`
  }
  const back = btn(icon('back', 16) + '海岛', 'go:world/' + s.sub + '/' + s.id, 'text trip-back')
  return `<div class="wrap top quest-mast">${logo}${back}<span class="trip-loc">${esc(islandMissions[s.id].title)}</span><span class="spacer"></span>${modeTabs()}${tripSound()}</div>`
}
