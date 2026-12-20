'use strict'
;
// guide-memory.js
'use strict'
// A lookup, an open-book attempt and a closed-book recall have different consequences.
// Only the last can lengthen a recall interval. These records never award a lesson step.
const guideLeaves = Object.values(handbook)
const guidePerPage = 9
const guidePool = (sub = ss()) => guideLeaves.filter((l) => l.sub === sub)
const guideByLesson = (id) => guideLeaves.filter((l) => l.s.id === id)
const leafLog = (l) => db.guideLog[l.id] || {}
const leafFailed = (l) => !!leafLog(l).tries && leafLog(l).pick !== l.task.key
const leafDue = (l) => Number.isSafeInteger(leafLog(l).due) && leafLog(l).due <= today()
function guidePracticeSet(sub = ss(), scope = currentScope(sub)) {
  const end = rangeEnd(sub, scope)
  return guidePool(sub).filter((l) => l.through && (oneChapter(scope) ? l.through === end : l.through <= end))
}
function guideLessonSet(id, extra = false) {
  return guideByLesson(id).filter((l) => (extra ? !l.through : !!l.through))
}
function readLeaf(leaf) {
  const log = (db.guideLog[leaf.id] ??= {})
  log.read = Date.now()
  save()
}
function readToday(log, day = today()) {
  if (!log.read) return false
  const d = new Date(log.read)
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000) === day
}
function markLeaf(leaf, pick, blind) {
  const log = (db.guideLog[leaf.id] ??= {})
  const day = today(),
    right = pick === leaf.task.key
  logStudy('guide', right, 1, leaf.sub)
  const wasWrong = leafFailed(leaf)
  const pending = leafDue(leaf)
  const advance = blind && !readToday(log, day) && (!log.tries || (pending && log.day !== day))
  const old = log.streak || 0
  const streak = !right ? 0 : advance ? Math.min(5, old + 1) : wasWrong || pending ? 0 : old
  const due = !right ? day : advance || !log.due || pending || wasWrong ? day + reviewSteps[streak] : log.due
  Object.assign(log, {
    day,
    pick,
    due,
    streak,
    tries: (log.tries || 0) + 1,
    miss: (log.miss || 0) + Number(!right),
    blind: !!blind,
  })
  return log
}
function guideSchedule() {
  const plan = new Map()
  for (const leaf of guidePool()) {
    const r = leafLog(leaf)
    if (!r.tries || !Number.isSafeInteger(r.due)) continue
    const d = Math.max(0, r.due - today())
    if (!plan.has(d)) plan.set(d, [])
    plan.get(d).push(leaf)
  }
  return plan
}
function pendingLeaves() {
  return guidePool()
    .filter(leafFailed)
    .map((leaf) => ({
      key: leaf.id,
      code: leaf.s.code,
      day: leafLog(leaf).day,
      kind: '手册自测',
      title: leaf.s.name,
      text: leaf.task.prompt,
      s: leaf.s,
      task: leaf.task,
      leaf,
    }))
}
function guideRound(pool, max = 8) {
  // Prefer unfinished recalls, then weak skills in the chosen scope. Give each
  // distinct lesson one slot before taking another unseen prompt from that lesson.
  const logs = new Map(pool.map((l) => [l, leafLog(l)]))
  const used = new Set()
  const choices = shuffle(pool)
  const now = today()
  const score = (l) => {
    const r = logs.get(l)
    if (r.due <= now) return 20000 + Math.min(100, now - r.due) * 10 + (leafFailed(l) ? 2000 : 0)
    const s = l.s,
      incorrect = s.qs.some((q) => missed(q))
    return (
      (!r.tries ? 6000 : 0) +
      (incorrect ? 250 : 0) +
      (used.has(s.id) ? 0 : 500) +
      (r.flag ? 100 : 0) +
      examScore(s) -
      (readToday(r, now) || r.day === now ? 1100 : 0)
    )
  }
  const result = []
  while (result.length < max && choices.length) {
    let best = 0,
      bestScore = -Infinity
    for (let i = 0; i < choices.length; i++) {
      const p = score(choices[i])
      if (p > bestScore) {
        bestScore = p
        best = i
      }
    }
    const l = choices.splice(best, 1)[0]
    used.add(l.s.id)
    result.push(l)
  }
  return result
}
function validHandbook(x) {
  const nat = (n, max = 1e7) => Number.isSafeInteger(n) && n >= 0 && n <= max
  const choice = (k) => Number.isInteger(k) && k >= -1 && k < 3
  const logs = x.guideLog || {}
  if (
    !Object.entries(logs).every(([id, a]) => {
      if (!handbook[id] || !a || typeof a !== 'object' || Array.isArray(a)) return false
      if ((a.flag != null && typeof a.flag !== 'boolean') || (a.read != null && !nat(a.read, 8.64e15)))
        return false
      if (a.tries == null)
        return ['pick', 'day', 'due', 'streak', 'miss', 'blind'].every((k) => a[k] === undefined)
      if (
        !nat(a.tries) ||
        !a.tries ||
        !nat(a.miss, a.tries) ||
        typeof a.blind !== 'boolean' ||
        !nat(a.day) ||
        !nat(a.streak, 5) ||
        !choice(a.pick) ||
        !nat(a.due)
      )
        return false
      return a.pick === handbook[id].task.key
        ? a.due > a.day && a.due <= a.day + 30
        : a.miss > 0 && a.due === a.day && a.streak === 0
    })
  )
    return false
  const validSet = (collection, finished) =>
    Object.entries(collection || {}).every(([sub, r]) => {
      if (
        !['P', 'C'].includes(sub) ||
        !r ||
        !Array.isArray(r.keys) ||
        !r.keys.length ||
        r.keys.length > 12 ||
        !nat(r.index, r.keys.length - 1) ||
        !r.keys.every((id) => typeof id === 'string' && handbook[id]?.sub === sub) ||
        new Set(r.keys).size !== r.keys.length ||
        !Array.isArray(r.order) ||
        r.order.length !== r.keys.length ||
        !r.order.every(
          (a) => Array.isArray(a) && a.length === 3 && a.every((k) => nat(k, 2)) && new Set(a).size === 3
        ) ||
        !Array.isArray(r.picks) ||
        r.picks.length < r.index ||
        r.picks.length > r.index + 1 ||
        !r.picks.every(choice)
      )
        return false
      if (finished) {
        if (
          !nat(r.finished) ||
          r.index + 1 !== r.keys.length ||
          r.picks.length !== r.keys.length ||
          r.scratch != null
        )
          return false
      } else if (
        r.finished != null ||
        (r.scratch != null && (typeof r.scratch !== 'object' || Array.isArray(r.scratch) || !validInk(r)))
      )
        return false
      return typeof r.title === 'string' && r.title.length <= 96 && nat(r.start, 8.64e15)
    })
  return validSet(x.recitals, false) && validSet(x.guideRecaps, true)
}
;
// guide-art.js
'use strict'
// Reading and closed-book practice share the original problem figure. Keep the
// labels to observable quantities, apparatus and variables in the prompt.
const guidePlates = Object.create(null)

function guideScene(id, title, draw, h = 170) {
  if (!handbook[id] || guidePlates[id]) throw Error('手册题图索引 ' + id)
  guidePlates[id] = () => fieldPlate(title, draw(), h)
}
const guideSolutions = Object.create(null)
// Answer figures have their own accessible descriptions. They do not enter
// the document, the zoom pane or the worksheet until the response is locked.
function guideSteps(id, title, solved, draw, h = 172) {
  guideScene(id, title, () => draw(false), h)
  guideSolutions[id] = () => fieldPlate(solved, draw(true), h)
}
function guideIllustration(l) {
  const raw = guidePlates[l.id]?.() || ''
  return raw && typeof pixelFigures !== 'undefined' ? pixelFigures.transform(raw) : raw
}
function guideFrame(l) {
  const raw = guideIllustration(l)
  return raw ? `<div class="guide-sketch">${figureFrame(raw, '放大题图并标注')}</div>` : ''
}
;(() => {
  guideSteps(
    'PB113b',
    '速度随时间从 −2 m/s 均匀增至 2 m/s',
    '2 秒时转向。前后位移分别为 −2 米和 +2 米，路程为两块面积绝对值之和。',
    (done) => {
      const {
        grid,
        ink,
        teal,
        rust,
        edge,
        gray,
        dash,
        o,
        axis,
        bulb,
        l,
        f,
        t,
        tag,
        light,
        white,
        fog,
        warm,
      } = islandInk
      return (
        grid(55, 34, 248, 104, 62, 26) +
        (done ? f('M55 86V138L179 86Z', '#fbdab6') + f('M179 86L303 34V86Z', '#a1dfc9') : '') +
        axis(55, 86, 328, 11, '', '', 149, 32) +
        l(55, 138, 303, 34, teal, 2.5) +
        dash(303, 34, 303, 86, edge) +
        dash(55, 34, 303, 34, edge) +
        bulb(55, 138, 3.5, rust) +
        bulb(303, 34, 3.5, teal) +
        t(70, 20, 'v / (m·s⁻¹)', ink, 13, 'start') +
        t(343, 90, 't / s', ink, 13) +
        t(37, 39, '2') +
        t(31, 143, '−2') +
        t(40, 104, '0') +
        t(303, 106, '4') +
        (done
          ? bulb(179, 86, 3, rust) +
            t(179, 106, '2') +
            tag(207, 47, '转向', ink, 13, 52) +
            tag(89, 106, '−2 m', rust, 13, 45, warm) +
            tag(270, 74, '+2 m', teal, 13, 45, fog) +
            t(181, 157, '路程 = 2 + 2 = 4 m', teal, 14)
          : '')
      )
    },
    170
  )
})()

// These small scenes are read twice, first to collect the data, then to
// inspect a physical argument. The learner can always return to the first view.
const studyInk = (() => {
  const {
    ink,
    white,
    edge,
    light,
    line,
    ivory,
    teal,
    pine,
    blue,
    gray,
    brick,
    rust,
    fog,
    warm,
    ice,
    sun,
    honey,
    peach,
    rep,
    crisp,
    r,
    t,
    l,
    p,
    f,
    chip,
    tag,
    tint,
    label,
    shelf,
    dash,
    dim,
    arrow,
    grid,
    ball,
    panel,
  } = islandInk
  const { cloud, rail, wheel } = inkMachines
  function read(id, title, answer, draw, height = 190) {
    guideSteps(id, title, answer, draw, height)
  }
  const proof = (shown, pre, post, y = 172) => {
    const value = shown ? post : pre
    return chip(9, y - 18, 342, 28, shown ? fog : '#e9efed') + t(180, y + 1, value, shown ? pine : edge, 13.5)
  }
  const plain = (x, y, message, c = ink) => label(x, y, message, c, 13)
  const scaleLine = (x, y, width, n, major = 1, c = edge) => {
    return (
      l(x, y, x + width, y, c, 1.5) +
      rep(n + 1, (i) => {
        const a = x + (i * width) / n
        return l(a, y, a, y - (i % major ? 4 : 8), c, i % major ? 1.1 : 1.6)
      })
    )
  }
  const route = (rows, x = 22, y = 16, w = 316, h = 35) =>
    rows
      .map(
        ([key, val, c = ink], j) =>
          chip(x, y + j * h, w, h - 4, j % 2 ? ivory : '#e3f0ed') +
          t(x + 11, y + j * h + h * 0.6, key, edge, 13, 'start') +
          t(x + w - 12, y + j * h + h * 0.6, val, c, 13.5, 'end')
      )
      .join('')
  const plot = (x, y, w, h, abscissa, ordinate, zero = y) => {
    return (
      grid(x, y - h, w, h, w / 10, h / 6, '#d9e9df') +
      arrow(x - 5, zero, x + w + 14, zero, edge, 1.7, 7) +
      arrow(x, y + 6, x, y - h - 12, edge, 1.7, 7) +
      t(x - 4, y - h - 17, ordinate, ink, 13, 'start') +
      t(x + w + 18, zero + 17, abscissa, ink, 13, 'end')
    )
  }
  const velocity = (x, y, w, msg, c = teal) =>
    arrow(x, y, x + w, y, c, 2.5, 9) + label(x + w / 2, y - 8, msg, c, 13)
  const range = (x, y, u, msg, c = edge) => dim(x, y, u, y, c, 4.5) + label((x + u) / 2, y + 17, msg, c, 13)
  const road = (y, x = 0, u = 360) =>
    crisp(
      r(x, y, u - x, 13, '#456572') +
        r(x, y, u - x, 2, ink) +
        rep(Math.floor((u - x) / 21), (j) => r(x + 6 + 21 * j, y + 7, 11, 2, ivory))
    )
  const railcar = (x, y, c = 'jade') =>
    panel(x, y - 25, 52, 20, c) +
    rep(3, (j) => chip(x + 6 + j * 13, y - 21, 10, 7, ice, 1)) +
    rep(2, (j) => wheel(x + 11 + 29 * j, y - 4, 4.4)) +
    r(x + 43, y - 16, 7, 5, sun)
  const ghost = (body) => tint(0.4, body)
  const measure = (x, y, u, v, color = gray) => dash(x, y, u, v, color, 1.3, '4 3')
  const signal = (x, y, value, on = false) => tag(x, y, value, on ? brick : pine, 13, 0, on ? warm : fog)
  return {
    read,
    proof,
    scaleLine,
    plain,
    route,
    plot,
    velocity,
    road,
    range,
    railcar,
    ghost,
    measure,
    signal,
  }
})()
// Formula models preserve stoichiometry; scale and colors are schematic.
const guideChem = (() => {
  const {
    ink,
    edge,
    ivory,
    white,
    blue,
    teal,
    brick,
    gray,
    light,
    sea,
    pine,
    ice,
    fog,
    rep,
    g,
    p,
    l,
    r,
    t,
    o,
    arrow,
    xy,
    chip,
    label,
    f,
    ball,
    panel,
    tint,
    crisp,
  } = islandInk
  const { clear, glass, shade, strip, wash, material, sediment } = inkLab
  const { face, screw } = benchInk
  const atomColors = {
    H: 'slate',
    D: 'azure',
    C: 'slate',
    N: 'azure',
    O: 'clay',
    S: 'ochre',
    Cl: 'jade',
    Br: 'sand',
    F: 'jade',
    I: 'iris',
    P: 'ochre',
    Na: 'iris',
    Cu: 'sand',
    Fe: 'slate',
  }
  const node = (x, y, id, R = 13, c = atomColors[id] || 'jade') =>
    ball(x, y, R, c) + label(x, y + 4, id, ink, 13)
  const twin = (x, y, id, R = 7, a = 0) =>
    g(
      x,
      y,
      rep(2, (j) => ball((j - 0.5) * R * 1.8, 0, R, atomColors[id])),
      a
    )
  const aqua = (x, y, k = 1, a = 0, isotope = false) =>
    g(
      x,
      y,
      ball(0, 0, 9, 'clay') +
        rep(2, (j) => ball(...xy(0, 0, 12, 37.75 + j * 104.5), 5.7, isotope ? 'azure' : 'slate')),
      a,
      k
    )
  const vial = (x, y, name = '', c = 'water', w = 64, h = 86, cap = 'slate', fill = 0.56) => {
    const a = w / 2,
      s = 13 - h,
      b = h - 23,
      d = -b * fill
    return material(
      g(
        x,
        y,
        p(
          `M-12 ${s - 5}h24v6l${a - 12} 10V-5l-5 5h-${w - 10}l-5 -5V${s + 11}l${a - 12} -10Z`,
          glass,
          2,
          clear
        ) +
          strip(-17, -h, 34, 12, cap) +
          r(3, -h + 2, 5, 7, light) +
          r(2 - a, d, w - 4, -d - 4, wash(c)) +
          r(3 - a, d, w - 6, 1.3, shade) +
          r(5 - a, 27 - h, 3, h - 34, white) +
          r(a - 6, 30 - h, 2, h - 41, shade) +
          (name ? chip(7 - a, 9 - h / 2, w - 14, 24, ivory) + t(0, 26 - h / 2, name, ink, 13) : '')
      )
    )
  }
  const balance = (x, y, value, c = '#fbf9f2', amount = 16) => {
    return g(
      x,
      y,
      strip(-48, -43, 96, 7) +
        strip(-9, -37, 18, 9) +
        face(-60, -29, 120, 30, 'slate', '#143943') +
        t(0, -9, value, '#c4f7c9', 14) +
        p('M-40 -55L-32 -44H32L40 -55', gray, 1.4, ice) +
        sediment(-31, -45, 62, amount, c)
    )
  }
  const out = (x, y, s, c = teal) => chip(x - 29, y - 14, 58, 24, ivory) + t(x, y + 3, s, c, 13)
  const funnel = (x, y, c = '#e4ece8', k = 1) => {
    return g(
      x,
      y,
      p('M-40 0L-4 40V71L4 66V40L40 0', glass, 2, clear) +
        p('M-32 4L0 37L32 4Z', edge, 1.35, ivory) +
        (c ? f('M-13 21h26L0 35Z', c) + rep(4, (j) => r(-9 + j * 5, 19 + (j % 2), 4, 4, c)) : '') +
        l(1, 38, 1, 65, shade, 1.5),
      0,
      k
    )
  }
  const arrowNote = (x, y, u, msg, c = teal) =>
    arrow(x, y, u, y, c, 2.3) + (msg ? label((x + u) / 2, y - 9, msg, c, 13) : '')
  const fraction = (x, y, top, bottom, w = 95, c = ink) => {
    return t(x, y - 7, top, c, 13.5) + l(x - w / 2, y, x + w / 2, y, c, 1.5) + t(x, y + 18, bottom, c, 13.5)
  }
  const sign = (x, y, x2, word, after = '', c = teal) =>
    arrowNote(x, y, x2, word, c) + (after ? t((x + x2) / 2, y + 19, after, edge, 13) : '')
  return { node, twin, aqua, vial, balance, out, funnel, arrowNote, fraction, sign }
})()
// Carbon skeletons stay in the same coordinate system before and after
// submission. Colours can change without moving the atoms being compared.
const guideOrganic = (() => {
  const { ink, edge, brick, teal, ice, fog, rep, l, chip, t, ball } = islandInk
  const { species, bond, ring } = inkBonds
  const benzene = (x, y, R = 30, start = -90, c = ink, emphasis = c) =>
    ring(x, y, R, [0, 2, 4], c, emphasis, start)
  // A bond stops short of a group label. The gap is measured separately
  // at both ends so longer condensed formulas never sit on a bond.
  const links = (x, y, parts, step = 62, colors = [], powers = [], size = 16) => {
    const span = (s) =>
      [...s].reduce((sum, k) => sum + size * (/[A-Z]/.test(k) ? 0.73 : /[a-z]/.test(k) ? 0.52 : 0.38), 0) /
        2 +
      2
    let s = ''
    const inc = (i) => (Array.isArray(step) ? step[i] : step)
    for (const [i, z] of parts.entries()) {
      const c = colors[i] || ink
      s += species(x, y, z, c, size)
      if (i + 1 < parts.length) {
        s += bond(x + span(z), y, x + inc(i) - span(parts[i + 1]), y, powers[i] || 1, edge)
        x += inc(i)
      }
    }
    return s
  }
  const carbonyl = (
    x,
    y,
    halves = ['H₃C', 'OH'],
    show = false,
    step = 50,
    size = 16,
    h = 38,
    emphasis = brick
  ) => {
    const c = show ? emphasis : ink
    return (
      (show ? chip(x - 16, y - h - 14, 32, h + 29, ice) : '') +
      links(
        x - (Array.isArray(step) ? step[0] : step),
        y,
        [halves[0], 'C', halves[1]],
        step,
        [ink, c, ink],
        [],
        size
      ) +
      bond(x, y - size * 0.68, x, y - h + size * 0.68, 2, c, 5, 1.8) +
      species(x, y - h, 'O', c, size)
    )
  }
  const part = (x, y, str, c = teal, bg = fog, w = 55, size = 15) =>
    chip(x - w / 2, y - 14, w, 28, bg) + t(x, y + 5, str, c, size)
  const strand = (x, y, count, a = 34, c = 'slate', size = 11) => {
    return rep(count, (j) => {
      const u = x + j * a,
        v = y + (j % 2 ? 1 : -1) * a * 0.23
      return (
        (j < count - 1 ? l(u, v, u + a, 2 * y - v, edge, 2.4) : '') +
        ball(u, v, size, Array.isArray(c) ? c[j] : c)
      )
    })
  }
  return { benzene, links, carbonyl, part, strand }
})()
;
// guide-sketch-motion.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    pine,
    teal,
    ice,
    blue,
    brick,
    orange,
    rust,
    rep,
    l,
    g,
    f,
    group,
    r,
    dot,
    t,
    label,
    tag,
    chip,
    dash,
    arrow,
    dim,
    grid,
    arc,
    ball,
    panel,
    shelf,
    split,
  } = islandInk
  const { coast, pier, rail, cart, auto, crate, walker, spring, belt } = inkMachines
  const { screw, face, bracket, track, pad } = benchInk
  const { strip } = inkLab

  const { PI, cos, sqrt } = Math
  const { read, proof, route, plot, velocity, road, range, railcar, ghost, signal } = studyInk

  read(
    'PB111a',
    '等时间隔记录斜面上滚动的小球',
    '时间的平方按 1、4、9 增长，位移也按这个比例增长',
    (show) => {
      const row = (X, index) =>
        g(
          X,
          0,
          ball(0, 0, 7, index ? 'ochre' : 'slate') +
            g(0, -22, t(0, 3, ['0', 't', '2t', '3t'][index], ink, 13), -13) +
            g(0, 37, t(0, 2, ['0', '5', '20', '45'][index], index ? pine : gray, 13), -13)
        )
      return (
        coast(125) +
        g(
          39,
          42,
          rail(-22, 7, 307) +
            [0, 30, 120, 270].map(row).join('') +
            rep(4, (i) => l(30 * i * i, 18, 30 * i * i, 26, ink, 1.4)),
          13
        ) +
        t(323, 146, 'cm', edge, 13) +
        (show
          ? tag(246, 31, '5 ÷ 1 = 20 ÷ 4 = 45 ÷ 9', pine, 13, 183, ivory)
          : tag(230, 30, '沿斜面从释放点量起', edge, 13, 150, ivory)) +
        proof(show, '时刻依次为 t、2t、3t，比较各次读数', '距离比为 1 ∶ 4 ∶ 9，与时间平方比相同')
      )
    }
  )
  read('PB112a', '标出列车刚进洞和刚出洞的两个位置', '车头先走完隧道，再前进一个车长', (show) => {
    const tunnel = (y) => {
      return (
        f(`M80 ${y}v-31h9v-12h18v-7h148v7h24v12h9v31Z`, '#82aaa2') +
        r(80, y - 29, 208, 29, '#365660') +
        r(89, y - 36, 190, 7, '#719a97') +
        rep(11, (j) => r(102 + 15 * j, y - 43, 9, 3, '#bdd4c4')) +
        rep(2, (j) => strip(79 + j * 204, y - 33, 7, 33, 'slate')) +
        rail(10, y, 348, 7)
      )
    }
    return (
      tunnel(68) +
      tunnel(129) +
      railcar(28, 68) +
      railcar(288, 129) +
      label(185, 58, '车头到达入口', ivory, 13, 'middle', edge) +
      label(185, 119, '车尾刚离开出口', ivory, 13, 'middle', edge) +
      dim(80, 12, 288, 12, edge) +
      label(184, 17, '800 m', edge, 13) +
      t(48, 38, '200 m', brick, 13) +
      dash(80, 64, 80, 148, brick) +
      dash(340, 127, 340, 148, brick) +
      (show ? arrow(80, 145, 340, 145, brick, 2.5) + dot(80, 68, 4, orange) + dot(340, 129, 4, orange) : '') +
      proof(show, '列车前后两端分别在哪一侧？', '跟住车头，前进 800 + 200 = 1 000 m')
    )
  })
  read('PB112b', '甲向东行驶，乙向西行驶', '把乙看成静止，甲向东的相对速度为每秒 10 米', (show) => {
    if (show)
      return (
        coast(86) +
        auto(62, 86) +
        g(280, 86, group(auto(0, 0, 'ochre'), 'transform="scale(-1 1)"')) +
        road(86) +
        velocity(64, 44, 152, '甲相对乙向东 10 m/s') +
        signal(280, 39, '乙静止', true) +
        t(180, 132, '两车都叠加向东 4 m/s 的速度', edge, 14) +
        proof(show, '', '甲对乙的速度 = 6 − (−4) = 10 m/s')
      )
    return (
      coast(126) +
      road(62) +
      road(126) +
      auto(61, 62) +
      g(290, 126, group(auto(0, 0, 'ochre'), 'transform="scale(-1 1)"')) +
      velocity(102, 45, 123, '甲  6 m/s') +
      velocity(251, 110, -82, '乙  4 m/s', rust) +
      arrow(269, 23, 334, 23, ink, 1.7, 6) +
      label(302, 16, '东', ink, 13) +
      proof(false, '速度均以地面为参考系', '')
    )
  })
  read('PB113a', '小车先向前再退回一段', '求平均速率时，退回的路程也计入总路程', (show) => {
    return (
      coast(102) +
      track(12, 100, 336) +
      cart(192, 100, 'jade') +
      ghost(cart(52, 100, 'slate') + cart(304, 100, 'ochre')) +
      velocity(52, 32, 252, show ? '向前 9 m' : '3 s 内向前 9 m') +
      velocity(304, 62, -112, show ? '退回 4 m' : '2 s 退回 4 m', rust) +
      t(52, 132, '起点', edge, 13) +
      t(192, 132, '终点', pine, 13) +
      t(304, 132, '折返点', brick, 13) +
      proof(show, '全程共用时 5 s', '平均速率 = (9 + 4) ÷ 5 = 2.6 m/s')
    )
  })
  read('PB113c', '匀加速小车的初末速度和位移已知', '对比速度平方差与两倍位移，消去未知的时间', (show) => {
    return (
      ghost(cart(54, 72, 'slate')) +
      cart(250, 72, 'jade') +
      rail(17, 73, 343) +
      velocity(54, 30, 22, '2 m/s', blue) +
      velocity(250, 30, 88, '8 m/s') +
      range(54, 95, 250, '15 m') +
      (show ? t(180, 139, 'v² − v₀² = 2ax', pine, 16) : t(180, 139, '时间 t 未给出', gray, 13)) +
      proof(show, '选一个只含已知量和 a 的关系式', 'a = (8² − 2²) ÷ (2 × 15) = 2 m/s²')
    )
  })
  read('PB113d', '纸带每隔四点取一个计数点', '每段有五个打点周期，加速度取位移差除以间隔的平方', (show) => {
    const x = (i) => 38 + 35 * (0.4 * i + 0.04 * i * i)
    return (
      t(20, 25, '50 Hz', ink, 14, 'start') +
      t(335, 25, '相邻计数点间有 4 个小点', edge, 13, 'end') +
      face(15, 51, 329, 45, 'ochre', ivory) +
      rep(
        11,
        (i) =>
          dot(x(i), 79, i % 5 ? 2.1 : 4, i % 5 ? ink : rust) +
          (show && i < 5
            ? dim(x(i), 86, x(i + 1), 86, pine, 3) + t((x(i) + x(i + 1)) / 2, 69, i + 1, teal, 12)
            : '')
      ) +
      [0, 5, 10].map((i, j) => t(x(i), 45, 'ABC'[j], ink, 13)).join('') +
      range(x(0), 105, x(5), '3 cm') +
      range(x(5), 105, x(10), '5 cm') +
      (show ? t(180, 145, 'T = 5 × 0.02 s = 0.10 s', teal, 13) : '') +
      proof(show, '先分清打了几个点、经过几个间隔', 'a = (0.05 − 0.03) ÷ 0.10² = 2 m/s²')
    )
  })
  read('PB113e', '两车沿同一直线前进，后车匀减速', '后车比前车多走的距离等于速度差三角形的面积', (show) => {
    if (show)
      return (
        plot(60, 127, 246, 80, 't / s', '相对速度 / (m·s⁻¹)') +
        f('M60 47L260 127H60Z', '#c2eddb') +
        l(60, 47, 260, 127, teal, 2.5) +
        t(44, 52, '4', ink, 13) +
        t(44, 143, '0', ink, 13) +
        t(260, 143, '2', ink, 13) +
        label(123, 106, '缩短的距离', pine, 13) +
        label(275, 75, '共速', brick, 13) +
        arrow(275, 84, 260, 121, brick, 1.7) +
        proof(true, '', '最大缩短量 = 4 × 2 ÷ 2 = 4 m')
      )
    return (
      coast(94) +
      road(94) +
      auto(55, 94, 'clay') +
      auto(256, 94) +
      velocity(56, 41, 104, '后车 10 m/s', rust) +
      velocity(254, 41, 63, '前车 6 m/s') +
      range(55, 122, 256, '初始车距 d') +
      label(130, 66, '减速', brick, 13) +
      proof(false, '前车匀速，后车每秒减速 2 m/s', '')
    )
  })
  read('PB114a', '地面以上十五米处将小球竖直上抛', '上升一秒后到最高点，再自由下落两秒到地面', (show) => {
    return (
      coast(145) +
      pier(0, 145, 360, 7) +
      dim(41, 55, 41, 145, edge) +
      label(66, 110, '15 m', edge, 13) +
      ball(113, 55, 7, 'ochre') +
      arrow(98, 55, 98, 21, teal, 2.6) +
      t(65, 31, '10 m/s', pine, 13) +
      (show
        ? dash(121, 25, 245, 25, gray) +
          ghost(ball(113, 25, 7, 'ochre')) +
          dim(143, 25, 143, 55, rust) +
          label(170, 45, '5 m', brick, 13) +
          arrow(240, 27, 240, 144, blue, 2.4) +
          label(287, 77, '下降 20 m', blue, 13) +
          label(287, 99, '用时 2 s', blue, 13)
        : arrow(277, 42, 277, 103, brick, 2.4) + label(246, 126, 'g = 10 m/s²', brick, 13)) +
      proof(show, '忽略空气阻力，地面位置固定', '先上升 1 s，再下落 2 s，共 3 s')
    )
  })
  read(
    'PB114b',
    '由静止自由下落，观察逐秒的位置',
    '第 3 秒内的距离等于前 3 秒和前 2 秒累计距离之差',
    (show) => {
      const start = show ? 22 : 36
      return (
        grid(17, 12, 320, 135, 20, 15) +
        ball(66, start, 7, 'ochre') +
        t(51, start + 5, '0 s', ink, 13, 'end') +
        (show
          ? [1, 2, 3]
              .map((i) => {
                const y = 22 + 13 * i * i
                return (
                  ball(66, y, i === 1 ? 5 : 7, 'jade') +
                  t(85, y + 5, i + ' s', edge, 12.5, 'start') +
                  dash(112, y, 172, y, light) +
                  t(182, y + 5, 5 * i * i + ' m', pine, 13, 'start')
                )
              })
              .join('') +
            dim(250, 74, 250, 139, rust) +
            label(294, 108, '第 3 秒', brick, 13)
          : arrow(66, 52, 66, 137, teal, 2.3) +
            label(200, 72, '静止释放', ink) +
            label(200, 103, 'g = 10 m/s²', pine)) +
        proof(show, '“第 3 秒内”对应哪两个时刻之间？', '45 m − 20 m = 25 m')
      )
    }
  )
  read('PB121a', '竖直绳拉住恰好接触地面的小球', '拉力已经与重力平衡，地面的支持力为零', (show) => {
    return (
      bracket(24, 12, 102) +
      l(75, 20, 75, 96, edge, 2.3) +
      ball(75, 111, 21, 'ochre') +
      shelf(15, 132, 121, 10, 'slate') +
      label(103, 55, 'T', ink, 15) +
      split(144, 14, 126) +
      (show
        ? dot(241, 83, 4, ink) +
          arrow(241, 83, 241, 32, teal, 2.5) +
          arrow(241, 83, 241, 134, rust, 2.5) +
          label(267, 41, 'T', pine) +
          label(267, 134, 'mg', brick) +
          tag(305, 89, 'N = 0', pine, 14)
        : signal(246, 54, '小球静止') + t(246, 98, 'T = mg', ink, 16)) +
      proof(show, '球与地面接触，支持力一定存在吗？', 'T + N = mg，代入 T = mg 得 N = 0')
    )
  })

  read(
    'PB121b',
    '同一弹簧的两次受力和总长',
    '多用 3 牛，弹簧伸长 6 厘米。逆推 2 牛对应伸长 4 厘米',
    (show) => {
      return (
        strip(25, 18, 14, 116, 'slate') +
        rep(2, (i) => {
          const x = i ? 237 : 171,
            y = 38 + i * 62
          return (
            spring(37, y, x, 10, 9) +
            dot(x, y, 4, ink) +
            arrow(x, y, x + (i ? 90 : 36), y, teal, 2.6) +
            label(x + (i ? 45 : 26), y - 11, i ? '5 N' : '2 N', teal, 13) +
            range(39, y + 17, x, i ? '18 cm' : '12 cm')
          )
        }) +
        (show
          ? dash(127, 14, 127, 57, rust, 2) +
            tag(81, 20, '原长 8 cm', brick, 13, 80, ivory) +
            dash(171, 49, 171, 86, blue) +
            dim(171, 74, 237, 74, blue) +
            label(205, 65, '6 cm', blue, 13)
          : '') +
        proof(show, '弹簧均在弹性限度内，标出的是总长', '每增加 1 N 伸长 2 cm，原长为 12 − 4 = 8 cm')
      )
    }
  )
  read('PB121c', '静止的箱子受水平推力，最大静摩擦力已知', '推力小于上限，静摩擦力与推力等大反向', (show) => {
    return (
      pad(9, 9, 342, 132) +
      rail(12, 102, 348) +
      crate(169, 102, 76, 59, 'sand') +
      velocity(57, 73, 73, '推力 6 N') +
      (show
        ? velocity(169, 100, -73, '', rust) +
          label(142, 131, '静摩擦力 6 N', brick, 13) +
          tag(279, 70, '水平合力为零', pine, 13)
        : tag(266, 30, '箱子静止', pine, 13) + t(276, 74, '上限 10 N', ink, 14)) +
      proof(show, '观察木箱有没有发生相对滑动', '实际需要 6 N，小于 10 N 的上限')
    )
  })
  read(
    'PB122a',
    '两轻绳对称悬挂，分别与竖直方向夹 60°',
    '每根绳的竖直分力都是拉力的一半，合计平衡重力',
    (show) => {
      const d = 60 * Math.sqrt(3),
        x = 180,
        y = 85
      return (
        bracket(44, 16, 272) +
        dash(x, 25, x, 89, edge) +
        rep(2, (j) => {
          const k = j ? 1 : -1,
            u = x + k * d
          return (
            l(u, 25, x, y, ink, 2.5) +
            ball(u, 25, 4, 'ochre') +
            (show ? arrow(x, y, u, 25, teal, 2.8) + dash(u, 25, x, 25, teal) + label(u, 56, 'T', pine) : '')
          )
        }) +
        arc(x, y, 32, 210, 270, blue) +
        label(150, 44, '60°', blue, 13) +
        (show ? arrow(180, 85, 180, 25, rust, 2.2) + label(218, 40, '30 N', brick, 13) : '') +
        l(180, 85, 180, 101, edge, 2.8) +
        ball(180, 85, 4, 'ochre') +
        panel(145, 101, 70, 32, 'jade') +
        chip(151, 107, 58, 20, ivory) +
        t(180, 122, '60 N', ink, 14) +
        proof(show, '两绳等长，左右对称', '2T cos 60° = 60 N，所以 T = 60 N')
      )
    }
  )
  read(
    'PB122b',
    '小球贴着光滑墙，绳与竖直方向夹角逐渐增加',
    '竖直分力不变，拉力方向越接近水平，拉力越大',
    (show) => {
      return (
        rep(2, (i) => {
          const x = 67 + i * 166,
            y = 110,
            a = i ? 60 : 30,
            h = (a * PI) / 180,
            q = show ? 46 : 0
          const topX = show ? x - q * Math.tan(h) : x - 26,
            topY = show ? y - q : y - 26 / Math.tan(h)
          if (show) {
            const px = x + 22
            return (
              arrow(px, y, px, y - 46, brick, 2.4) +
              arrow(px, y, px - 46 * Math.tan(h), y - 46, teal, 2.6) +
              dash(px, y - 46, px - 46 * Math.tan(h), y - 46, teal) +
              arc(px, y, 28, 270 - a, 270, blue) +
              t(px + 30, y - 30, '10 N', brick, 13) +
              t(px, y + 23, a + '°', ink, 13) +
              label(px - 46 * Math.tan(h), y - 58, i ? '20 N' : '≈11.5 N', teal, 13)
            )
          }
          return (
            strip(x - 38, 13, 12, 132, 'slate') +
            dash(x, 27, x, 110, gray) +
            ball(x, y, 26, 'ochre') +
            l(topX, topY, x, y, ink, 2.5) +
            screw(topX, topY, 2) +
            dot(x, y, 3, ink) +
            label(x + 41, y - 40, a + '°', ink) +
            arc(x, y, 20, 270 - a, 270, teal, 2)
          )
        }) +
        split(161, 12, 125) +
        proof(show, '两位置球重均为 10 N，墙面光滑', 'T cos θ = 10 N，θ 增大时 T 增大')
      )
    }
  )
  read(
    'PB123a',
    '滑块右移，速度减到零时向左的合力仍在',
    '合力决定当时的加速度，速度瞬时为零不影响这个关系',
    (show) => {
      return (
        coast(114) +
        rail(11, 114, 349) +
        crate(169, 114, 68, 49, 'azure') +
        velocity(135, 90, -90, '合力 6 N', rust) +
        label(169, 95, '2 kg', ink, 13) +
        (show
          ? tag(253, 90, 'v = 0', blue, 14) + velocity(168, 43, -91, 'a = 3 m/s²', teal)
          : velocity(170, 43, 93, '向右运动', blue)) +
        proof(show, '速度为零的瞬间，合力仍向左', 'a 的大小是 6 ÷ 2 = 3 m/s²，方向向左')
      )
    }
  )
  const elevator = () =>
    face(19, 14, 111, 128, 'slate', ice) +
    rep(2, (i) => r(31 + i * 84, 20, 3, 111, light)) +
    walker(72, 116, 2) +
    strip(46, 114, 52, 12, 'ochre')
  read('PB123b', '人站在向上加速的电梯中', '两力施力和受力的对象互换，作用在不同物体上', (show) => {
    return (
      elevator() +
      arrow(144, 101, 144, 48, teal, 2.6) +
      t(144, 37, 'a', teal, 14) +
      (show
        ? strip(203, 80, 126, 10, 'slate') +
          arrow(229, 78, 229, 37, teal, 2.5) +
          arrow(298, 91, 298, 132, rust, 2.5) +
          label(228, 25, '地板对人', pine, 13) +
          label(228, 124, '人对地板', brick, 13)
        : t(248, 64, '地板对人的支持力', pine, 14) + t(248, 98, '人对地板的压力', brick, 14)) +
      proof(show, '两力都发生在同一个接触面', '力分别作用在人和地板上，等大反向')
    )
  })
  read('PB123c', '电梯向下减速，人站在体重秤上', '人的加速度向上，支持力比重力大 100 牛', (show) => {
    return (
      elevator() +
      arrow(149, 39, 149, 103, blue, 2.5) +
      t(149, 29, 'v', blue, 14) +
      (show
        ? arrow(247, 83, 247, 23, teal, 2.7) +
          arrow(247, 83, 247, 133, rust, 2.7) +
          dot(247, 83, 4, ink) +
          label(295, 30, '600 N', pine) +
          label(295, 130, '500 N', brick) +
          arrow(197, 101, 197, 61, ink, 2.1) +
          t(197, 50, 'a', ink, 14)
        : route(
            [
              ['质量', '50 kg'],
              ['减速', '2 m/s²'],
              ['g', '10 m/s²'],
            ],
            176,
            22,
            166,
            38
          )) +
      proof(show, '向下运动，速度越来越小', 'N − mg = ma，N = 50 × (10 + 2) = 600 N')
    )
  })
  read('PB123d', '光滑水平面，甲推乙一起加速', '先由整体求共同加速度，再单独看乙受到的推力', (show) => {
    return (
      rail(15, 98, 330) +
      (show ? ghost(crate(140, 98, 60, 47, 'sand')) : crate(140, 98, 60, 47, 'sand', '甲')) +
      crate(211, 98, 82, 47, 'jade', '乙') +
      t(140, 128, '1 kg', edge, 14) +
      t(211, 128, '2 kg', edge, 14) +
      (show
        ? velocity(117, 73, 53, '8 N', rust) + velocity(211, 29, 86, '4 m/s²', teal)
        : velocity(30, 73, 80, '12 N', rust)) +
      proof(show, '两箱接触，地面不提供摩擦力', '共同加速度为 4 m/s²，乙受推力 2 × 4 = 8 N')
    )
  })
  read(
    'PB124a',
    '力随速度变化的图线，读出两条坐标轴的单位',
    '斜率等于纵坐标增量除以横坐标增量，单位可化成千克每秒',
    (show) => {
      return (
        plot(51, 127, 268, 84, 'v / (m·s⁻¹)', 'F / N') +
        l(68, 115, 307, 42, teal, 2.5) +
        (show
          ? l(68, 115, 307, 115, blue, 2.3) +
            l(307, 115, 307, 42, rust, 2.3) +
            label(308, 84, 'ΔF', brick, 14) +
            label(175, 109, 'Δv', blue, 14) +
            tag(179, 43, '斜率 = ΔF / Δv', pine, 13)
          : '') +
        proof(show, '斜率的量纲由哪两个坐标决定？', 'N ÷ (m/s) = (kg·m/s²) × (s/m) = kg/s')
      )
    }
  )
  read(
    'PB123e',
    '水平传送带和物体都向右运动，物体更快',
    '物体对地位移取变速图线下的梯形面积，减去带面位移才是相对滑动距离',
    (show) => {
      if (show)
        return (
          plot(55, 123, 250, 84, 't / s', 'v / (m·s⁻¹)') +
          r(55, 67, 206, 56, '#c9e7eb') +
          f('M55 39L261 67H55Z', '#ffe5b3') +
          l(55, 67, 310, 67, blue, 2.4) +
          l(55, 39, 261, 67, rust, 2.7) +
          dash(261, 67, 261, 123, gray) +
          t(37, 44, '6', ink, 13) +
          t(37, 72, '4', blue, 13) +
          t(261, 139, '1', ink, 13) +
          t(39, 139, '0', ink, 13) +
          t(140, 99, '带面移动 4 m', blue, 13) +
          label(101, 62, '多走 1 m', brick, 12.5) +
          label(275, 52, '共速', brick, 13) +
          proof(true, '', '物体对地走了 (6 + 4) × 1 ÷ 2 = 5 m')
        )
      return (
        belt(35, 94, 325, 31) +
        crate(80, 94, 57, 43, 'ochre') +
        velocity(80, 36, 120, '物体 6 m/s', rust) +
        velocity(224, 78, 80, '带面 4 m/s', blue) +
        proof(false, '带面足够长，滑动时加速度大小为 2 m/s²', '')
      )
    }
  )
})()
;
// guide-sketch-mechanics.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    white,
    pine,
    teal,
    mint,
    ice,
    blue,
    brick,
    rust,
    peach,
    sun,
    rep,
    p,
    l,
    o,
    ellipse,
    g,
    f,
    r,
    dot,
    t,
    label,
    tag,
    chip,
    dash,
    arrow,
    dim,
    curve,
    arc,
    ball,
    panel,
    split,
  } = islandInk
  const { coast, rail, cart, auto, crate, spring, pulley } = inkMachines
  const { face, bracket, pad } = benchInk
  const { strip } = inkLab

  const { PI, cos, sin, sqrt } = Math
  const { read, proof, route, plot, velocity, road, ghost, signal } = studyInk

  read('PB211a', '水平移箱，拉力与水平位移成六十度角', '水平拉力分量为 10 N，竖直分量不做功', (show) => {
    return (
      rail(12, 116, 346) +
      crate(65, 116, 61, 46, 'jade') +
      ghost(crate(295, 116, 61, 46, 'jade')) +
      arrow(95, 95, 140, 17.06, teal, 2.6) +
      dash(95, 95, 177, 95, gray) +
      arc(95, 95, 28, -60, 0, gray) +
      label(139, 78, '60°', edge, 13) +
      label(174, 22, '20 N', teal, 14) +
      (show
        ? dash(140, 17, 140, 95, rust) + arrow(95, 95, 140, 95, rust, 2.4) + label(194, 100, '10 N', brick)
        : '') +
      dim(65, 137, 295, 137, edge) +
      label(180, 142, '3 m', edge, 13) +
      proof(show, '箱子沿地面前进，拉力斜向上', '沿位移方向取分量，W = 20 × 0.5 × 3 = 30 J')
    )
  })
  read('PB211b', '起重机把货物匀速向上提升', '输出功率 1 kW 占输入的 80%，所以输入为 1.25 kW', (show) => {
    const steel =
      strip(29, 12, 11, 133, 'slate') +
      bracket(20, 13, 112) +
      p('M34 76L108 21', edge, 4) +
      pulley(94, 32, 12) +
      l(106, 32, 106, 84, edge, 2.8) +
      crate(106, 122, 72, 40, 'ochre') +
      label(106, 107, '200 kg', ink, 13) +
      arrow(150, 113, 150, 63, teal, 2.7) +
      label(151, 50, '0.50 m/s', teal, 12.5) +
      rail(12, 145, 160, 7)
    return (
      steel +
      route(
        [
          ['输入', show ? '1 250 W' : '？'],
          ['效率', '80%', brick],
          ['输出', show ? '1 000 W' : '匀速提升', pine],
        ],
        192,
        20,
        151,
        40
      ) +
      proof(show, 'g 取 10 m/s²，先分清哪一端是输入', 'P出 = mgv = 1 000 W，再除以 0.80')
    )
  })
  read('PB211c', '汽车在水平道路上向右运动，功率恒定', '由功率求牵引力，再减去反向的阻力', (show) => {
    return (
      coast(115) +
      road(115) +
      auto(163, 115, 'jade', 1.25) +
      velocity(122, 98, -66, '阻力 2 kN', rust) +
      (show ? velocity(204, 98, 99, '牵引力 3 kN', teal) : label(269, 94, '牵引力待求', pine)) +
      velocity(163, 45, 92, '车速 20 m/s', blue) +
      (show ? label(69, 39, 'F = P/v', pine, 15) : tag(67, 39, '60 kW', edge, 14)) +
      proof(show, '当前车速下，牵引力与阻力平衡吗？', '60 ÷ 20 = 3 kN，合力向前，大小 1 kN')
    )
  })
  read('PB212a', '质量不变，比较初末速率', '末动能是初动能的九倍，增加的八份来自合力做功', (show) => {
    return (
      cart(52, 115, 'slate') +
      cart(136, 115, 'slate') +
      rail(14, 115, 175) +
      velocity(52, 67, 22, '2 m/s', blue) +
      velocity(136, 67, 66, '6 m/s') +
      (show
        ? split(213, 15, 128) +
          rep(9, (i) =>
            panel(239 + (i % 3) * 30, 20 + Math.floor(i / 3) * 30, 27, 27, i ? 'jade' : 'ochre')
          ) +
          t(282, 131, '1 份 + 8 份', pine, 13)
        : t(273, 88, '质量相同', edge, 14)) +
      proof(show, '比较的是增加量和初始值', '动能之比为 6²/2² = 9，合力做功为初动能的 8 倍')
    )
  })
  read('PB212b', '力随位置线性变化，末态力为负值', '正功 9 J 减去负功的大小 1 J，净功为 8 J', (show) => {
    return (
      plot(52, 130, 264, 96, 'x / m', 'F / N', 106) +
      (show ? f('M52 34L232 106H52Z', '#bfeadb') + f('M232 106H292V130Z', '#ffbe9e') : '') +
      l(52, 34, 292, 130, teal, 2.5) +
      dash(292, 106, 292, 130, brick) +
      dash(52, 130, 292, 130, gray) +
      t(36, 39, '6', ink, 13) +
      t(33, 134, '−2', ink, 13) +
      t(36, 113, '0', ink, 13) +
      t(292, 98, '4', ink, 13) +
      (show
        ? label(232, 125, '3', edge, 13) + label(106, 88, '+9 J', pine) + label(288, 146, '−1 J', brick)
        : '') +
      proof(show, '物体从 x = 0 单向移到 x = 4 m', '横轴上方做正功，下方做负功，9 − 1 = 8 J')
    )
  })
  read('PB213a', '物体从零势能面上方到达其下方', '向下跨过零势能面，下降四米，重力做正功', (show) => {
    return (
      pad(8, 8, 344, 139) +
      dash(23, 100, 332, 100, blue) +
      label(286, 92, '零势能面', blue, 13) +
      ball(115, 25, 10, 'ochre') +
      ball(115, 125, 10, 'ochre') +
      arrow(115, 41, 115, 109, teal, 2.5) +
      dim(45, 25, 45, 100) +
      label(70, 65, '3 m', edge, 13) +
      dim(45, 100, 45, 125) +
      label(70, 120, '1 m', edge, 13) +
      (show
        ? label(194, 31, '60 J', pine) +
          label(194, 130, '−20 J', brick) +
          dim(147, 25, 147, 125, teal) +
          label(168, 68, '4 m', pine)
        : label(186, 31, '2 kg', ink) + label(249, 55, 'g = 10 m/s²', ink, 13)) +
      proof(show, '注意初末位置在参考面的两侧', '重力做功 W = 60 − (−20) = 80 J')
    )
  })
  read('PB213b', '从压缩两厘米到伸长两厘米', '两端点形变量大小相同，初末弹性势能相等', (show) => {
    return (
      strip(24, 15, 12, 124, 'slate') +
      dash(185, 10, 185, 145, gray) +
      rep(3, (i) => {
        const y = 33 + i * 44,
          x = 149 + i * 36
        return (
          spring(35, y, x, 7, 9) +
          ball(x, y, 5, i === 1 ? 'slate' : 'jade') +
          t(250, y + 5, ['压缩 2 cm', '原长', '伸长 2 cm'][i], i === 1 ? edge : pine, 13, 'start')
        )
      }) +
      (show
        ? arrow(150, 55, 185, 55, rust) +
          label(113, 60, '正功', brick, 13) +
          arrow(185, 99, 221, 99, teal) +
          label(147, 103, '负功', pine, 13)
        : '') +
      proof(show, '整个过程都在弹性限度内', '初末弹性势能相同，弹力的总功为零')
    )
  })
  read(
    'PB214a',
    '由静止释放，重物下降四十厘米，轻物上升相同距离',
    '重物损失 12 焦，轻物增加 4 焦，系统增加 8 焦动能',
    (show) => {
      return (
        bracket(25, 11, 122) +
        strip(80, 19, 11, 23, 'slate') +
        pulley(85, 47, 30) +
        p('M55 108V47A30 30 0 0 1 115 47V87', edge, 2.6) +
        crate(55, 142, 53, 35, 'jade') +
        label(55, 129, '3 kg', ink, 13) +
        crate(115, 118, 47, 31, 'ochre') +
        label(115, 107, '1 kg', ink, 13) +
        arrow(18, 81, 18, 121, teal, 2.6) +
        arrow(150, 100, 150, 60, rust, 2.6) +
        (show
          ? route(
              [
                ['重物', '−12 J'],
                ['轻物', '+4 J'],
                ['总动能', '+8 J', pine],
              ],
              176,
              20,
              167,
              40
            )
          : route(
              [
                ['下降', '0.4 m'],
                ['g', '10 m/s²'],
                ['轻绳', '不可伸长'],
              ],
              176,
              20,
              167,
              40
            )) +
        proof(show, '轻绳跨过光滑轻滑轮', '两物体速率相等，½ × (3 + 1)v² = 8，v = 2 m/s')
      )
    }
  )
  read(
    'PB214b',
    '纸带上选两个位置，记录重锤下落过程',
    '等式两端都有质量，检验单位质量的能量变化即可',
    (show) => {
      return (
        face(37, 12, 44, 132, 'ochre', ivory) +
        [21, 26, 33, 42, 53, 66, 81, 98, 117, 138]
          .map((z, i) => dot(59, z, i === 2 || i === 8 ? 3.6 : 2, i === 2 || i === 8 ? rust : ink))
          .join('') +
        label(23, 38, 'A', ink) +
        label(23, 122, 'B', ink) +
        dim(98, 33, 98, 117, edge) +
        label(117, 80, 'h', edge) +
        (show
          ? route(
              [
                ['势能减少', 'mgh', pine],
                ['动能增加', '½m(vB²−vA²)', blue],
                ['两侧同除', 'm', brick],
              ],
              139,
              20,
              206,
              40
            )
          : route(
              [
                ['A 点速度', 'vA'],
                ['B 点速度', 'vB'],
                ['重锤质量', 'm'],
              ],
              151,
              20,
              190,
              40
            )) +
        proof(show, '从纸带独立测出速度和高度差', '比较 gh 和 ½(vB² − vA²)，不必称重')
      )
    }
  )
  read(
    'PB214c',
    '木块和木板向右的对地位移分别为六米和两米',
    '摩擦生热取决于相对滑动距离，四米乘五牛',
    (show) => {
      return (
        rail(12, 119, 345) +
        strip(83, 99, 244, 20, 'sand') +
        ghost(strip(23, 99, 60, 20, 'sand') + crate(71, 99, 48, 38, 'slate')) +
        crate(251, 99, 48, 38, 'jade') +
        velocity(71, 43, 180, '块移动 6 m') +
        arrow(23, 142, 83, 142, brick, 2.4) +
        t(132, 146, '板移动 2 m', brick, 13) +
        (show
          ? dash(131, 50, 131, 98, brick) + dim(131, 54, 251, 54, edge) + label(180, 77, '相对滑动', ink, 13)
          : '') +
        proof(show, '滑动摩擦力大小为 5 N', '相对滑动 6 − 2 = 4 m，Q = 5 × 4 = 20 J')
      )
    }
  )

  read(
    'PB214d',
    '物块相对木板的速度均匀减小，之后保持相对静止',
    '相对速度和时间围成的面积，就是物块相对木板向右滑行的距离',
    (show) => {
      return (
        plot(48, 128, 269, 87, 't / s', '相对速度 / (m·s⁻¹)') +
        (show ? f('M49 41L247 128H49Z', '#b8ead5') : '') +
        l(48, 41, 247, 128, teal, 2.5) +
        l(247, 128, 316, 128, teal, 2.6) +
        t(35, 46, '6', ink, 13) +
        t(35, 143, '0', ink, 13) +
        t(247, 144, '2', ink, 13) +
        (show ? label(119, 107, '6 m', pine) : tag(257, 52, '从左端滑入', edge, 13)) +
        proof(show, '忽略物块大小，2 s 后不再相对运动', '最短板长等于相对位移，½ × 6 × 2 = 6 m')
      )
    }
  )
  read('PB221a', '此刻速度向东，合外力向东北', '沿速度方向的分力使速率增大，向北的分力使轨迹偏转', (show) => {
    return (
      pad(12, 13, 336, 130) +
      ball(78, 117, 7, 'ochre') +
      arrow(78, 117, 252, 117, blue, 2.8) +
      label(261, 135, 'v 向东', blue, 13) +
      arrow(78, 117, 162, 33, rust, 2.8) +
      label(171, 25, 'F', brick, 15) +
      (show
        ? dash(78, 33, 162, 33, gray) +
          dash(162, 33, 162, 117, gray) +
          arrow(78, 117, 78, 33, teal, 2.7) +
          arrow(78, 117, 162, 117, teal, 2.7) +
          p('M78 117Q186 117 261 50', pine, 2, 'none', '4 4') +
          label(243, 77, '向北偏', pine, 13) +
          label(121, 138, '加速', pine, 13)
        : arrow(308, 85, 308, 47, ink, 1.8) + label(308, 35, '北', ink, 13)) +
      proof(show, '图中有此刻的速度和合外力', '一个分力改变速率，另一个改变方向')
    )
  })
  read(
    'PB221b',
    '河水沿岸向右流动，船要直达正对岸',
    '船对水的沿岸分量抵消水流，剩下的横渡分量才使船到达对岸',
    (show) => {
      const boat = (x, y) =>
        g(
          x,
          y,
          f('M-12 11V-7L0 -17L12 -7V11Z', ink) +
            f('M-9 8V-6L0 -13L9 -6V8Z', peach) +
            chip(-5, -5, 10, 10, white),
          show ? -36.87 : 0
        )
      if (show)
        return (
          pad(8, 8, 344, 139) +
          arrow(160, 126, 88, 30, teal, 2.6) +
          arrow(88, 30, 160, 30, blue, 2.6) +
          arrow(160, 126, 160, 30, brick, 2.6) +
          t(123, 22, '水速 3', blue, 13) +
          t(78, 81, '船速 5', teal, 13) +
          label(243, 86, '横渡分量 4 m/s', brick) +
          boat(160, 126) +
          proof(true, '', '先抵消水流，横渡用时 60 ÷ 4 = 15 s')
        )
      return (
        r(8, 24, 344, 100, '#bbe8eb') +
        strip(8, 14, 344, 10, 'jade') +
        strip(8, 124, 344, 10, 'jade') +
        rep(18, (j) => r(18 + ((j * 59) % 306), 34 + ((j * 13) % 85), 14, 2, white)) +
        dim(44, 24, 44, 124, gray) +
        label(71, 85, '60 m', ink, 13) +
        dash(135, 23, 135, 124, teal, 2) +
        dot(135, 23, 4, teal) +
        dot(135, 124, 4, teal) +
        velocity(214, 60, 78, '水速 3 m/s', blue) +
        label(236, 105, '船对水 5 m/s', ink, 13) +
        proof(false, '虚线是要求的对地航线，船头方向待定', '')
      )
    }
  )
  const launch = (show, arcTrack) => {
    const x = 78,
      y = 64,
      speed = arcTrack ? 4 : 6,
      d = speed * 32,
      h = 80
    return (
      coast(y + h) +
      (arcTrack
        ? arc(x, y - 48, 55, 90, 180, edge, 4) + arc(x, y - 48, 59, 90, 180, light, 3)
        : strip(10, 71, 74, 73, 'slate') + bracket(8, 71, 77)) +
      rail(8, y + h, 351, 7) +
      dim(104, y, 104, y + h, edge) +
      label(143, 110, '1.25 m', edge, 13) +
      velocity(x, 64, speed * 14, speed + ' m/s', blue) +
      ball(x, y, 7, 'ochre') +
      (show
        ? curve((u) => [x + d * u, y + h * u * u], 0, 1, teal, 2.4) +
          rep(5, (j) => dot(x + (d * (j + 1)) / 5, y + h * ((j + 1) / 5) ** 2, 3, teal)) +
          dash(x, y + h, x + d, y + h, teal) +
          label(258, 44, 't = 0.50 s', pine, 14)
        : tag(255, 43, 'g = 10 m/s²', edge, 13)) +
      proof(
        show,
        arcTrack ? '球离开轨道后，速度沿水平切线' : '球从平台水平飞出，忽略空气阻力',
        '先求下落时间，再求射程 ' + speed + ' × 0.50 = ' + speed / 2 + ' m'
      )
    )
  }
  read('PB222a', '平台离地 1.25 米，小球水平飞出', '水平方向匀速，竖直方向自由落体', (show) =>
    launch(show, false)
  )
  read(
    'PB222b',
    '平抛小球再次落在斜面上，斜面倾角的正切为 0.40',
    '速度沿曲线切线，位移沿斜面。速度偏角正切为斜面倾角正切的两倍',
    (show) => {
      const x = 36,
        y = 32,
        d = 205
      return (
        f('M26 28L321 146H26Z', '#dee9dc') +
        l(26, 28, 321, 146, edge, 2.7) +
        curve((k) => [x + d * k, y + d * 0.4 * k * k], 0, 1, teal, 2.3) +
        ball(x, y, 6, 'ochre') +
        velocity(x, y, 63, 'v₀', blue) +
        dot(241, 114, 4, ink) +
        label(108, 117, 'tan α = 0.40', edge, 14) +
        (show
          ? l(241, 114, 333, 114, gray, 1.8) +
            arrow(211, 90, 281, 146, rust, 2.7) +
            arc(241, 114, 26, 0, 38.66, brick) +
            label(312, 137, 'θ', brick, 15) +
            tag(246, 40, 'vᵧ / vₓ = 2y / x', pine, 13)
          : dash(36, 32, 222, 32, gray) +
            arc(36, 32, 56, 0, 21.8, blue, 1.6) +
            label(128, 54, 'α', blue, 14)) +
        proof(show, '区分斜面方向与落地前一刻的速度方向', 'tan θ = 2 tan α = 0.80')
      )
    }
  )
  read(
    'PB222c',
    '初速度水平分量为 8 m/s，竖直分量为 6 m/s',
    '最高点的竖直速度为零，水平速度保持八米每秒',
    (show) => {
      return (
        coast(142) +
        ball(57, 123, 6, 'ochre') +
        arrow(57, 123, 121, 123, blue, 2.1) +
        arrow(57, 123, 57, 75, brick, 2.1) +
        t(92, 140, '8 m/s', ink, 13) +
        label(32, 89, '6 m/s', brick, 13) +
        (show
          ? curve((q) => [57 + 192 * q, 123 - 72 * (2 * q - q * q)], 0, 1.4, teal, 2.3) +
            ball(249, 51, 5, 'ochre') +
            dash(249, 51, 249, 123, teal) +
            velocity(249, 51, 64, '8 m/s', blue) +
            label(177, 23, '竖直速度为 0', pine, 13)
          : arrow(57, 123, 121, 75, teal, 2.5) +
            label(140, 66, '初速度', pine, 13) +
            tag(251, 57, 'g = 10 m/s²', edge, 13)) +
        proof(show, '斜向上抛出，忽略空气阻力', '上升 0.60 s，水平前进 8 × 0.60 = 4.8 m')
      )
    }
  )

  read(
    'PB223a',
    '两个轮子用不打滑的皮带传动，半径比一比三',
    '轮缘线速度相同，大轮转一周所需时间是小轮的三倍',
    (show) => {
      const a = Math.asin(36 / 187),
        u = sin(a),
        v = cos(a)
      return (
        pad(8, 10, 344, 134) +
        pulley(65, 76, 18) +
        pulley(252, 76, 54) +
        arc(65, 76, 18, 90 + (a * 180) / PI, 270 - (a * 180) / PI, ink, 2.8) +
        arc(252, 76, 54, -90 - (a * 180) / PI, 90 + (a * 180) / PI, ink, 2.8) +
        rep(2, (j) =>
          l(65 - 18 * u, 76 + (j ? 1 : -1) * 18 * v, 252 - 54 * u, 76 + (j ? 1 : -1) * 54 * v, ink, 3)
        ) +
        label(63, 119, '半径 r', ink, 13) +
        label(251, 81, '半径 3r', ink, 13) +
        (show ? arrow(78, 45, 149, 31, teal, 2.5) + label(142, 84, '轮缘等速', pine, 13) : '') +
        proof(show, '同一条皮带，两轮之间没有打滑', '一周走过 2πr，周期比等于半径比 1 ∶ 3')
      )
    }
  )
  read(
    'PB223b',
    '水平弯道仅由静摩擦提供向心力',
    '速率翻倍，临界向心力相同，最小转弯半径必须变为四倍',
    (show) => {
      return (
        pad(5, 7, 350, 139) +
        arc(140, 131, 95, 185, 350, edge, 26) +
        arc(140, 131, 95, 185, 350, ivory, 1.7, '7 5') +
        g(140, 36, strip(-17, -9, 34, 18, 'clay') + chip(-6, -8, 16, 16, ice)) +
        arrow(140, 36, 140, 122, teal, 2.6) +
        dot(140, 131, 4, ink) +
        label(167, 93, 'f', pine, 15) +
        velocity(165, 36, 62, 'v', blue) +
        (show
          ? route(
              [
                ['速率', '2v'],
                ['平方', '4v²'],
                ['半径', '4r'],
              ],
              249,
              17,
              103,
              39
            )
          : t(291, 76, '同一车', edge, 13) + t(291, 101, '同一路面', edge, 13)) +
        proof(show, '考虑刚好不发生侧滑的情形', 'f最大 = mv²/r，速率翻倍就要四倍半径')
      )
    }
  )
  read('PB223c', '刚性轻杆带动小球过竖直圆周最高点', '顶点只需一半重力作向心合力，轻杆向上推球', (show) => {
    return (
      o(85, 85, 56, 'none', gray, 1.8) +
      strip(81, 29, 8, 56, 'slate') +
      ball(85, 29, 8, 'ochre') +
      ball(85, 85, 4, 'slate') +
      label(101, 64, 'R', edge, 13) +
      velocity(95, 29, 54, 'v', blue) +
      (show
        ? arrow(230, 63, 230, 23, teal, 2.6) +
          arrow(230, 63, 230, 143, rust, 2.6) +
          dot(230, 63, 5, ink) +
          label(281, 35, '杆力 ½mg', pine, 13) +
          label(270, 128, 'mg', brick)
        : signal(249, 58, 'v² = gR / 2') + t(249, 98, '杆力方向待判', ink, 14)) +
      proof(show, '最高点向心方向指向圆心', '向下合力 mv²/R = ½mg，杆向上推 ½mg')
    )
  })

  const { sky, globe, orbiter } = inkSky
  read(
    'PB224a',
    '绕同一恒星运行的两颗行星，半长轴之比为九比四',
    '周期的平方与半长轴的立方成正比，周期比为二十七比八',
    (show) => {
      const orbit = (a, c) =>
        ellipse(98 + a * 0.4, 75, a, a * sqrt(0.84), 'none', c) + dot(98 + a * 1.4, 75, 4.6, c)
      return (
        sky(360, 148) +
        orbit(72, peach) +
        orbit(32, mint) +
        ball(98, 75, 9, 'ochre') +
        t(269, 39, '绕同一恒星', ivory, 14) +
        t(269, 79, 'a₁ ∶ a₂ = 9 ∶ 4', ice, 14) +
        (show ? t(269, 119, 'T² / a³ 相等', sun, 14) : '') +
        proof(show, '忽略两颗行星的质量', 'T₁ / T₂ = √(9³ / 4³) = 27 / 8')
      )
    }
  )
  read(
    'PB224b',
    '两颗球形天体密度相同，甲的半径为乙的两倍',
    '质量比是八比一，表面重力加速度比为二比一',
    (show) => {
      return (
        sky(360, 148) +
        globe(89, 76, 50) +
        globe(232, 76, 25, true) +
        l(89, 76, 139, 76, ivory, 2) +
        l(232, 76, 257, 76, ivory, 2) +
        label(113, 69, '2R', ink, 13) +
        label(244, 69, 'R', ink, 13) +
        t(31, 29, '甲', ice, 14) +
        t(199, 29, '乙', ice, 14) +
        (show
          ? arrow(39, 76, 71, 76, sun, 2.7) +
            arrow(207, 76, 223, 76, sun, 2.7) +
            t(27, 68, '2g', sun, 13) +
            t(191, 68, 'g', sun, 13)
          : t(277, 125, '密度相同', ice, 13)) +
        proof(show, '忽略两颗天体的自转', 'g = GM/R²，质量增至 8 倍，g 变为 8 ÷ 4 = 2 倍')
      )
    }
  )
  read('PB225a', '卫星圆轨道到地心的距离是地球半径四倍', '圆轨道速度与轨道半径的平方根成反比', (show) => {
    return (
      sky(360, 149) +
      o(99, 75, 64, 'none', mint, 1.7) +
      globe(99, 75, 16) +
      l(99, 75, 163, 75, ivory, 1.7) +
      dot(99, 75, 2, white) +
      t(135, 67, '4R', sun, 14) +
      orbiter(163, 75, 0.6, 90) +
      t(252, 38, '近地圆轨道', ivory, 14) +
      t(252, 62, '7.9 km/s', mint, 15) +
      (show ? t(258, 111, 'v²r = GM', ivory, 15) : t(259, 111, '半径 4R 时呢？', ivory, 13)) +
      proof(show, 'R 是地球半径，轨道半径从地心起算', 'v = 7.9 ÷ √4 = 3.95 km/s')
    )
  })
  read(
    'PB225b',
    '转移椭圆远点与高圆轨道交于同一点，尚未点火',
    '同一点所受的引力加速度相同，与瞬时速度无关',
    (show) => {
      const R = 64,
        r0 = 26,
        a = (R + r0) / 2
      return (
        sky(360, 150) +
        o(88, 75, R, 'none', mint, 1.6) +
        o(88, 75, r0, 'none', light, 1.3) +
        ellipse(88 + R - a, 75, a, sqrt(r0 * R), 'none', peach) +
        globe(88, 75, 11) +
        dot(88 + R, 75, 4.3, sun) +
        (show
          ? arrow(152, 75, 104, 75, sun, 2.6) +
            t(264, 41, '加速度指向地心', ice, 14) +
            t(264, 85, 'a = GM / r²', sun, 15) +
            t(264, 120, '同处半径相同', ice, 14)
          : l(152, 75, 209, 75, white, 1.4) +
            t(263, 80, '远点', white, 14) +
            t(263, 49, '高圆轨道', mint, 14) +
            t(263, 110, '转移椭圆', peach, 14)) +
        proof(show, '比较同一位置、尚未再次点火时的卫星', '两卫星速度可以不同，加速度相同')
      )
    }
  )
  read(
    'PB231a',
    '篮球的运动、电子能级与接近光速粒子的寿命',
    '宏观低速的篮球可用牛顿力学估算飞行时间',
    (show) => {
      return (
        split(121, 11, 131) +
        split(237, 11, 131) +
        ball(54, 57, 20, 'ochre') +
        p('M36 57H72 M54 39Q35 57 54 75 M54 39Q73 57 54 75', edge, 1.6) +
        rep(3, (i) => l(148, 79 - 17 * i * i * 0.72, 208, 79 - 17 * i * i * 0.72, blue, 2.5)) +
        ball(293, 56, 6, 'jade') +
        arrow(293, 56, 339, 56, rust, 2.4) +
        rep(3, (i) => l(257 + i * 7, 46 + i * 9, 280, 46 + i * 9, gray, 1.5)) +
        rep(
          3,
          (i) =>
            t(62 + 117 * i, 110, ['篮球飞行', '电子能级', '高速粒子'][i], ink, 13) +
            (show ? t(62 + 117 * i, 135, ['牛顿力学', '量子理论', '相对论'][i], i ? brick : pine, 13) : '')
        ) +
        proof(show, '要判断模型能否满足所需的精度', '日常篮球运动的尺度大，速度远小于光速')
      )
    }
  )
  read(
    'PB232a',
    '运动飞船上同一时钟先后发出两次脉冲',
    '飞船上两次发射同地，地面收到的时刻还受传播时间影响',
    (show) => {
      const ship = (x, y) =>
        g(
          x,
          y,
          strip(-34, -9, 63, 19, 'slate') +
            f('M27 -8L44 0L27 8Z', brick) +
            r(-46, -4, 13, 8, peach) +
            o(0, 0, 13, ivory, edge, 1.5)
        )
      if (show)
        return (
          pad(8, 8, 344, 137) +
          rep(2, (i) => {
            const x = 88 + i * 184
            return (
              ship(x, 66) +
              l(x, 66, x, 56, brick, 1.8) +
              l(x, 66, x + (i ? 8 : -7), 66, ink, 1.8) +
              t(x, 31, i ? '第二次发射' : '第一次发射', edge, 13) +
              t(x, 103, i ? 't₂' : 't₁', pine, 14)
            )
          }) +
          t(180, 135, '飞船参考系中，用同一只表读数', teal, 13) +
          proof(true, '', '固有时间是两次发射的时刻差 t₂ − t₁')
        )
      return (
        sky(360, 144) +
        ship(72, 55) +
        ship(263, 55) +
        l(72, 55, 72, 45, rust, 2) +
        l(263, 55, 271, 55, rust, 2) +
        arrow(123, 55, 207, 55, mint, 2.7) +
        t(167, 34, '匀速飞行', ice, 14) +
        dash(72, 68, 180, 127, sun) +
        dash(263, 68, 180, 127, sun) +
        ball(180, 128, 7, 'ochre') +
        t(265, 132, '地面接收', ice, 13) +
        proof(false, '比较发射与接收两个过程，图为位置示意', '')
      )
    }
  )
  read('PB233a', '同一条谱线的实验室波长和观测波长', '红移量用波长变化除以实验室波长，不含单位', (show) => {
    return (
      rep(2, (i) => {
        const y = 32 + i * 54
        return (
          t(52, y + 4, i ? '观测' : '实验室', edge, 13) +
          chip(90, y - 16, 241, 33, '#183342') +
          rep(8, (j) => r(103 + 29 * j, y - 11, 1.5, 22, '#35535c')) +
          r(149 + i * 100, y - 15, 4, 30, i ? '#bef476' : '#4af0c1') +
          t(i ? 183 : 250, y + 5, i ? '550 nm' : '500 nm', ivory, 13)
        )
      }) +
      l(91, 131, 331, 131, edge, 1.7) +
      arrow(323, 131, 344, 131, edge, 1.8) +
      t(44, 136, '波长', gray, 13) +
      (show
        ? dash(151, 50, 151, 135, teal) +
          dash(251, 104, 251, 135, teal) +
          dim(151, 128, 251, 128, teal) +
          label(201, 135, '50 nm', pine, 13)
        : '') +
      proof(show, '两行使用同一波长刻度', 'z = (550 − 500) ÷ 500 = 0.10')
    )
  })
  read(
    'PB223d',
    '竖直圆弧末端切线水平，距地面 1.25 m',
    '离开圆弧后水平方向匀速，下落半秒，射程 2 m',
    (show) => launch(show, true)
  )
})()
;
// guide-sketch-charge.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    pine,
    teal,
    fog,
    ice,
    blue,
    brick,
    orange,
    rust,
    warm,
    rep,
    p,
    l,
    o,
    g,
    r,
    dot,
    bulb,
    t,
    label,
    tag,
    chip,
    dash,
    arrow,
    dim,
    curve,
    arc,
    ball,
    split,
  } = islandInk

  const { bracket, pad, wire } = benchInk
  const { strip } = inkLab

  const { cos } = Math
  const { read, proof, velocity, signal } = studyInk

  const bead = (x, y, sign, c = sign === '+' ? 'clay' : 'azure', v = 15) => {
    return ball(x, y, v, c) + label(x, y + 5, sign, ink, 15)
  }
  read(
    'PB311a',
    '两相同小金属球初始带电量不同，接触后分开',
    '电荷均分，电子从原带负电的一侧向另一侧转移',
    (show) => {
      return (
        pad(12, 12, 336, 130) +
        rep(2, (i) => {
          const x = 82 + 196 * i
          return (
            strip(x - 4, 82, 8, 37, 'slate') +
            bracket(x - 26, 116, 52) +
            ball(x, 63, 27, 'slate') +
            label(x, 68, show ? '+2' : i ? '−2' : '+6', ink, 15) +
            t(x, 28, i ? '乙' : '甲', ink, 14)
          )
        }) +
        (show
          ? velocity(244, 63, -128, '接触时电子转移', blue) + t(180, 106, '净电荷共 +4 nC', pine, 13)
          : signal(180, 55, '相同小球') + t(180, 93, '单位 nC', gray, 13)) +
        proof(show, '接触时与外界绝缘', '乙球电荷量增加 4 nC，失去部分电子')
      )
    }
  )
  read('PB311b', '先移走带正电的棒，再断开地线', '移走棒时球仍接地，多余电子可以回到大地', (show) => {
    return (
      rep(2, (j) => {
        const x = 95 + j * 176
        return g(
          x,
          0,
          ball(0, 71, 30, 'slate') +
            strip(-4, 101, 8, 25, 'ochre') +
            bracket(-23, 123, 46) +
            t(0, 23, j ? '② 再断开地线' : '① 移走正电棒', ink, 13) +
            wire('M28 71H48V89 M48 114V130', edge, 3.5) +
            l(48, 89, j ? 26 : 48, j ? 110 : 114, edge, 2.6) +
            rep(3, (k) => l(34 + k * 4, 130 + 5 * k, 62 - k * 4, 130 + 5 * k, edge, 2)) +
            (j
              ? show
                ? label(0, 76, '中性', ink, 13)
                : label(0, 76, '?', edge, 15)
              : strip(-53, 43, 14, 56, 'clay') +
                rep(3, (k) => label(-46, 59 + 16 * k, '+', brick, 12)) +
                arrow(-56, 71, -79, 71, rust, 2.4) +
                (show
                  ? arrow(23, 52, 56, 52, blue, 2.2) +
                    arrow(60, 60, 60, 115, blue, 2.1) +
                    label(41, 44, 'e⁻', blue, 12)
                  : ''))
        )
      }) +
      split(180, 16, 126) +
      proof(show, '正电棒靠近接地的导体球，两者不接触', '移走棒时仍接地，电子回流，球最终中性')
    )
  })
  read('PB312a', '两个点电荷的电量大小与距离都发生变化', '电量乘积变四倍，距离平方变九倍', (show) => {
    return (
      rep(2, (i) => {
        const y = i ? 114 : 45,
          w = i ? 240 : 80
        return (
          ball(46, y, 6, 'slate') +
          ball(46 + w, y, 6, 'slate') +
          t(46, y - 15, i ? '2Q₁' : 'Q₁', ink, 13) +
          t(46 + w, y - 15, i ? '2Q₂' : 'Q₂', ink, 13) +
          dim(46, y + 11, 46 + w, y + 11, edge) +
          label(46 + w / 2, y + 16, i ? '3r' : 'r', edge, 13)
        )
      }) +
      (show ? tag(237, 37, 'F ∝ |Q₁ Q₂| / r²', pine, 14) : t(234, 42, '真空中两点电荷', edge, 13)) +
      proof(show, 'Q₁、Q₂ 表示电荷量的大小', 'F′ / F = 2 × 2 ÷ 3² = 4/9')
    )
  })
  read('PB313a', '负电荷受向东的电场力，求电场方向和大小', '负电荷受力与电场方向相反，场强向西', (show) => {
    return (
      pad(9, 10, 342, 135) +
      bead(170, 81, '−') +
      velocity(190, 81, 128, '电场力 6 mN', rust) +
      t(170, 124, '−2 μC', ink, 14) +
      arrow(276, 27, 331, 27, gray, 1.7) +
      t(253, 32, '东', gray, 13) +
      (show ? velocity(151, 81, -121, '场强向西', teal) : '') +
      proof(show, '图中标出负电荷受到的力', 'E = F/|q| = 3.0 × 10³ N/C，方向向西')
    )
  })
  read('PB313b', '等量异号点电荷连线的中点', '中点处的两个电场均由正指向负，合场强为各自的两倍', (show) => {
    return (
      bead(55, 79, '+') +
      bead(305, 79, '−') +
      dash(71, 79, 289, 79, gray) +
      dot(180, 79, 4, ink) +
      t(55, 117, '+Q', brick, 14) +
      t(305, 117, '−Q', blue, 14) +
      (show
        ? velocity(180, 42, 52, '正电荷产生', brick) +
          velocity(180, 136, 52, '负电荷产生', blue) +
          arrow(180, 79, 284, 79, teal, 2.8) +
          label(239, 72, '合场强', pine, 13) +
          t(161, 84, 'O', ink, 13)
        : label(180, 59, '中点 O', edge, 14) + dim(55, 135, 180, 135, gray) + dim(180, 135, 305, 135, gray)) +
      proof(show, '在同一点，分别判断每个电荷产生的场强', '两个场强同向叠加，方向由正电荷指向负电荷')
    )
  })
  read(
    'PB314a',
    '封闭金属壳内没有电荷，外有静止点电荷',
    '静电平衡时壳内表面等势，空腔中场强处处为零',
    (show) => {
      return (
        o(210, 76, 65, gray, ink, 2.5) +
        o(210, 76, 61, light, teal, 1.2) +
        o(210, 76, 51, ivory, edge, 1.8) +
        bead(66, 76, '+') +
        t(67, 115, '外部电荷', edge, 13) +
        (show
          ? t(210, 67, '等势', blue, 13) +
            t(210, 94, 'E = 0', pine, 16) +
            o(210, 76, 37, 'none', '#a5ccc3', 1.1)
          : t(210, 79, '空腔', edge, 14)) +
        l(253, 36, 294, 21, edge, 1.6) +
        t(318, 26, '金属壳', ink, 13) +
        proof(show, '已达静电平衡，壳外的电荷保持静止', '腔内电势处处相同，电势值取决于零点')
      )
    }
  )

  read('PB315a', '电子从 2 V 的 A 点移向 7 V 的 B 点', '负电荷从低电势到高电势，电场力做正功', (show) => {
    return (
      pad(13, 12, 334, 130) +
      rep(2, (j) => {
        const x = 72 + j * 216
        return (
          bead(x, 72, '−') +
          t(x, 33, j ? 'B  7 V' : 'A  2 V', ink, 14) +
          (show ? t(x, 123, j ? '−7 eV' : '−2 eV', blue, 14) : '')
        )
      }) +
      velocity(102, 72, 156, '电子移动方向', teal) +
      (show ? tag(180, 121, '电势能', blue, 13) : '') +
      proof(show, '电荷量是 −e，求电场力做功', 'W = (−e) × (2 − 7) V = +5 eV')
    )
  })
  read(
    'PB315b',
    '匀强电场向右，位移与电场成 60°',
    '从 B 向过 A 的电场线作垂线，有效距离是 0.05 米',
    (show) => {
      return (
        rep(4, (i) => arrow(20, 21 + i * 39, 342, 21 + i * 39, light, 1.7, 6)) +
        dot(108, 132, 4, ink) +
        dot(168, 28.077, 4, ink) +
        l(108, 132, 168, 28.077, ink, 2.3) +
        label(92, 146, 'A', ink) +
        label(182, 25, 'B', ink) +
        label(90, 76, '0.10 m', edge, 13) +
        label(272, 41, 'E = 200 V/m', teal, 13) +
        l(108, 132, 210, 132, gray, 1.7) +
        arc(108, 132, 31, -60, 0, brick) +
        label(147, 109, '60°', brick, 13) +
        (show
          ? dash(168, 28, 168, 132, brick) +
            p('M159 132V123H168', brick, 1.7) +
            l(108, 132, 168, 132, teal, 2.8) +
            label(228, 125, '0.05 m', teal, 14)
          : '') +
        proof(show, '位移从 A 指向 B，电场沿水平方向', 'UAB = E × AB cos 60° = 200 × 0.05 = 10 V')
      )
    }
  )
  read(
    'PB315c',
    '质子和 α 粒子通过相同电压加速，再进入同一偏转场',
    '加速电压相同，出板偏移量与比荷无关',
    (show) => {
      return (
        strip(50, 41, 8, 77, 'clay') +
        strip(112, 41, 8, 27, 'slate') +
        strip(112, 92, 8, 26, 'slate') +
        t(85, 25, '加速 U', ink, 13) +
        label(40, 54, '+', brick, 15) +
        label(130, 54, '−', blue, 15) +
        arrow(66, 80, 166, 80, teal, 2.5) +
        ball(72, 80, 6, 'ochre') +
        strip(169, 33, 135, 9, 'clay') +
        strip(169, 121, 135, 9, 'azure') +
        rep(4, (i) => arrow(187 + 32 * i, 47, 187 + 32 * i, 114, light, 1.7, 6)) +
        t(235, 24, '偏转场 E', ink, 13) +
        (show
          ? curve((u) => [169 + 135 * u, 80 + 25 * u * u], 0, 1, rust, 2.6) +
            dash(164, 80, 329, 80, gray) +
            dim(317, 80, 317, 105, teal) +
            label(335, 96, 'y', teal, 14) +
            t(234, 147, '两条轨迹重合', brick, 13)
          : dash(168, 80, 320, 80, gray)) +
        t(83, 144, '质子或 α 粒子', edge, 13) +
        proof(show, '两粒子均从静止开始，入场时垂直于电场', '由 qU = ½mv² 得 y = EL²/(4U)，L 为板长')
      )
    }
  )
  read('PB316a', '断开电源后，两板间距变为原来两倍', '电容减半、电压加倍，板间匀强电场的场强不变', (show) => {
    return (
      rep(2, (i) => {
        const x = 97 + 167 * i,
          d = 18 * (i + 1)
        return (
          rep(
            2,
            (j) =>
              strip(x - 57, 73 + (j ? d : -d), 114, 9, j ? 'azure' : 'clay') +
              (show
                ? rep(4, (k) =>
                    label(x - 38 + 26 * k, 82 + (j ? d : -d), j ? '−' : '+', j ? blue : brick, 12)
                  )
                : '')
          ) +
          dim(x - 66, 77 - d, x - 66, 77 + d, edge) +
          t(x, 77 + (show ? 7 : 5), show ? (i ? '2U' : 'U') : i ? '2d' : 'd', ink, 14) +
          (show ? t(x, 144, i ? 'C/2' : 'C', pine, 13) : '')
        )
      }) +
      split(173, 13, 124) +
      proof(show, '改变板距时，电源已经断开', 'Q 保持不变，U 变成两倍，E = U/d 不变')
    )
  })
  read(
    'PB316b',
    '电容器经电阻放电，电压由六伏减到两伏',
    '初始和剩余的电荷量相减，流过电阻的电荷量为四十微库',
    (show) => {
      return (
        wire('M44 75V31H161V124H44V91') +
        strip(77, 22, 52, 18, 'ochre') +
        t(102, 72, '10 μF', ink, 14) +
        l(20, 75, 68, 75, ink, 3) +
        l(20, 91, 68, 91, ink, 3) +
        label(27, 63, '+', brick) +
        label(26, 110, '−', blue) +
        arrow(161, 58, 161, 100, orange, 2.5) +
        rep(2, (i) => {
          const x = 226 + i * 78
          return (
            t(x, 25, i ? '2 V' : '6 V', ink, 14) +
            (show
              ? rep(i ? 2 : 6, (j) => strip(x - 18, 102 - 12 * j, 36, 11, !i && j >= 2 ? 'clay' : 'jade')) +
                t(x, 137, i ? '20 μC' : '60 μC', pine, 13)
              : t(x, 84, i ? '放电后' : '放电前', edge, 13))
          )
        }) +
        (show ? '' : arrow(250, 79, 277, 79, teal, 2)) +
        proof(show, '求这一段时间流过电阻的电荷量', 'ΔQ 的大小 = 10 × (6 − 2) μC = 40 μC')
      )
    }
  )
  read(
    'PB315d',
    '一价正离子依次在电场中加速、在磁场中转向、在电场中减速',
    '磁场不做功，动能的两次变化相加',
    (show) => {
      // Field out of the paper bends this positive charge clockwise.
      return (
        chip(14, 20, 116, 91, fog) +
        chip(130, 20, 80, 91, ice) +
        chip(210, 20, 135, 91, warm) +
        rep(3, (i) => arrow(25, 47 + i * 22, 111, 47 + i * 22, teal, 1.6, 6)) +
        rep(
          6,
          (i) =>
            bulb(146 + (i % 3) * 24, 46 + 48 * Math.floor(i / 3), 4, blue) +
            dot(146 + (i % 3) * 24, 46 + 48 * Math.floor(i / 3), 1.75, blue)
        ) +
        t(70, 38, '降 20 V', pine, 13) +
        t(170, 35, '磁场', blue, 13) +
        t(274, 38, '升 8 V', brick, 13) +
        p('M39 64H130A162.881 162.881 0 0 1 210 85L254 109.8', ink, 2.3) +
        arrow(210, 85, 254, 110, ink, 2.5, 7) +
        bead(39, 64, '+', 'clay', 10) +
        (show
          ? ['+20 eV', '0', '−8 eV']
              .map((v, i) => t([72, 170, 273][i], 137, v, [teal, blue, brick][i], 14))
              .join('')
          : '') +
        proof(show, '电荷量为 +e，只有电磁力做功', '磁场只改变速度方向，净增 20 − 8 = 12 eV')
      )
    }
  )
})()
;
// guide-sketch-circuit.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    pine,
    teal,
    mint,
    blue,
    brick,
    rust,
    peach,
    rep,
    l,
    o,
    ellipse,
    g,
    f,
    r,
    dot,
    t,
    label,
    tag,
    chip,
    dash,
    arrow,
    dim,
    grid,
    curve,
    xy,
    arc,
    ball,
    panel,
    split,
  } = islandInk

  const { face, pad } = benchInk
  const { strip } = inkLab

  const { min, sqrt } = Math
  const { read, proof, plot, velocity } = studyInk

  const { link, joint, socket, galv, res, variable, source, knife, lamp } = inkCircuit

  read('PB321a', '欧姆挡指针指向 32，倍率为十', '欧姆刻线示数乘以倍率，电阻为 320 欧姆', (show) => {
    const theta = (v) => -156 + (132 * 32) / (32 + v)
    const major = [Infinity, 100, 32, 10, 0]
    const tick = (v, d) => xy(120, 122, d, theta(v))
    return (
      face(9, 9, 222, 136, 'slate', ivory) +
      arc(120, 122, 79, -156, -24, teal, 2) +
      [Infinity, 500, 250, 150, 100, 80, 60, 50, 40, 36, 32, 28, 24, 20, 17, 14, 12, 10, 8, 6, 4, 3, 2, 1, 0]
        .map((v) => l(...tick(v, major.includes(v) ? 64 : 71), ...tick(v, 79), ink, 1.5))
        .join('') +
      major
        .map((v, i) => {
          const [x, y] = tick(v, 96)
          return t(x, y + 4, i ? v : '∞', i === 2 ? brick : ink, 13)
        })
        .join('') +
      arrow(120, 122, ...tick(32, 78), rust, 2.3) +
      ball(120, 122, 6, 'ochre') +
      t(164, 118, 'Ω', teal, 15) +
      tag(293, 46, '欧姆挡', edge, 14) +
      panel(254, 65, 76, 41, 'slate') +
      chip(261, 71, 62, 27, ivory) +
      t(292, 91, '× 10', ink, 16) +
      (show ? label(293, 135, '320 Ω', brick, 15) : '') +
      proof(show, '小心区分表盘刻度和挡位倍率', '按欧姆刻度读 32，再乘 10 得 320 Ω')
    )
  })
  read(
    'PB321b',
    '表头内阻一百欧，满偏电流一毫安，改装成三伏电压表',
    '满偏时表头只能承受 0.10 V，串联电阻分担其余电压',
    (show) => {
      return (
        pad(10, 12, 340, 132) +
        link('M37 79H150 M211 79H322') +
        (show ? link('M150 79H211') : '') +
        galv(93, 79, 'G', 20) +
        res(265, 79, show ? '2 900 Ω' : '待接电阻', 62) +
        socket(37, 79) +
        socket(322, 79) +
        (show
          ? dim(36, 33, 174, 33, blue) +
            dim(174, 33, 322, 33, brick) +
            label(93, 38, '0.10 V', blue, 13) +
            label(260, 38, '2.90 V', brick, 13)
          : t(93, 40, '1 mA', edge) + socket(150, 79) + socket(211, 79)) +
        t(93, 124, '100 Ω', ink, 14) +
        t(260, 124, '量程 3 V', ink, 14) +
        proof(show, '电阻怎样接，才能保护表头？', '总阻值 3 000 Ω，扣除表头，串联 2 900 Ω')
      )
    }
  )
  read(
    'PB321c',
    '内接和外接电流表时，电压表所跨的端点不同',
    '内接误差 20%，外接误差约 0.1%，优先选择外接',
    (show) => {
      return (
        rep(2, (j) =>
          g(
            j * 176,
            0,
            link('M16 51H164') +
              link(`M${j ? 82 : 24} 51V101H156V51`, blue) +
              joint(j ? 82 : 24, 51) +
              joint(156, 51) +
              galv(52, 51) +
              res(118, 51, '5 Ω', 40) +
              galv(j ? 119 : 90, 101, 'V') +
              label(55, 24, j ? '外接' : '内接', pine, 14) +
              (show
                ? label(90, 138, j ? '测得约 4.995 Ω' : '测得 6 Ω', j ? pine : brick, 13)
                : t(90, 138, j ? '电压表 5 000 Ω' : '电流表 1 Ω', edge, 13))
          )
        ) +
        split(177, 13, 130) +
        proof(show, '两种接法都用同一组仪表', '内接多计电流表压降，外接多计电压表分流')
      )
    }
  )
  read(
    'PB321d',
    '比较限流和分压电路，找能从零调节灯泡端电压的方案',
    '分压电路的滑片移到左端时，灯泡两端接到同一点',
    (show) => {
      const x = show ? 243 : 278
      return (
        split(174, 13, 125) +
        link('M73 36H26V93H56 M92 93V124H149V36H89') +
        source(81, 36) +
        res(93, 93, '', 74, 'slate') +
        arrow(92, 124, 92, 101, teal, 2) +
        lamp(149, 84, false, 13) +
        link('M254 36H197V88H338V36H270') +
        source(262, 36) +
        res(286, 88, '', 86, 'slate') +
        link(`M197 88V132H${x}V111`) +
        arrow(x, 111, x, 96, teal, 2.1) +
        joint(197, 88) +
        lamp((197 + x) / 2, 132, false, 13) +
        t(84, 71, '限流', edge, 13) +
        t(269, 71, '分压', pine, 13) +
        proof(show, '哪个电路能让灯泡两端电压从零开始？', '分压接法可让灯泡两端等势，电压降到零')
      )
    }
  )
  read('PB322a', '等体积金属丝拉长为两倍，电阻率保持不变', '截面减半，长度加倍，电阻变为四倍', (show) => {
    return (
      rep(2, (j) => {
        const w = j ? 232 : 116,
          h = j ? 24 / sqrt(2) : 24,
          x = 49,
          y = 56 + j * 65
        return (
          strip(x, y - h / 2, w, h, 'ochre') +
          ellipse(x, y, 5, h / 2, peach, ink) +
          dim(x, y - 25, x + w, y - 25, edge) +
          label(x + w / 2, y - 20, j ? '2L' : 'L', edge, 14) +
          label(x + w + 27, y + 5, j ? (show ? 'S/2' : '?') : 'S', j ? brick : ink, 14)
        )
      }) + proof(show, '拉伸前后电阻率与体积均不变', 'R = ρL/S，长度乘 2、面积除以 2，电阻乘 4')
    )
  })
  read(
    'PB322b',
    '同种材料导线的粗细两段串联，横截面积之比为三比一',
    '相同时间通过两个截面的电荷量相等，细段的漂移速率是粗段的三倍',
    (show) => {
      return (
        strip(31, 54, 141, 52, 'sand') +
        strip(171, 65, 156, 30, 'sand') +
        ellipse(31, 80, 9, 26, peach, edge) +
        ellipse(327, 80, 6, 15, peach, edge) +
        rep(15, (i) => ball(58 + (i % 5) * 23, 65 + Math.floor(i / 5) * 15, 4, 'azure')) +
        rep(6, (i) => ball(190 + i * 23, 80, 4, 'azure')) +
        t(103, 34, '粗段 3S', ink, 14) +
        t(248, 34, '细段 S', ink, 14) +
        (show
          ? velocity(84, 139, 30, 'v', blue) + velocity(191, 139, 90, '3v', blue)
          : t(180, 136, '载流子数密度相同', edge, 14)) +
        proof(show, '电路工作在稳恒状态', 'I = n|q|Sv 相同，截面积变为 ⅓，漂移速率变为 3 倍')
      )
    }
  )

  read(
    'PB323a',
    '两电阻并联后又与 4 欧电阻串联',
    '同一对节点之间的两支路等效为 2 欧，再串联 4 欧',
    (show) => {
      return (
        pad(12, 11, 336, 133) +
        socket(25, 85) +
        socket(335, 85) +
        link('M25 85H74 M208 85H335') +
        res(266, 85, '4 Ω', 48, 'clay') +
        (show
          ? link('M74 85H208') + res(141, 85, '2 Ω', 72, 'jade') + t(143, 122, '6 × 3 ÷ (6 + 3)', pine, 13)
          : link('M74 85V43H208V115H74Z') + res(141, 43, '6 Ω') + res(141, 115, '3 Ω')) +
        joint(74, 85) +
        joint(208, 85) +
        t(57, 74, 'A', teal, 13) +
        t(221, 74, 'B', teal, 13) +
        proof(show, '先找同一对节点 A、B 之间的支路', '2 Ω + 4 Ω = 6 Ω')
      )
    }
  )
  read(
    'PB324a',
    '电源有内阻，在原支路两端再并上 5 欧电阻',
    '总电流增加，路端电压变小，原支路的电流随之减小',
    (show) => {
      return (
        link('M65 42H24V128H188V42H81 M24 85H188') +
        source(73, 42) +
        res(142, 42, '1 Ω', 45, 'slate') +
        label(81, 17, '6 V', ink, 13) +
        joint(24, 85) +
        joint(188, 85) +
        res(115, 85, '5 Ω', 54, 'jade') +
        res(115, 128, '5 Ω', 54, 'ochre') +
        knife(41, 128, show, brick, 31) +
        label(265, 86, '原支路', pine, 14) +
        label(265, 133, '新增支路', brick, 14) +
        (show
          ? label(263, 40, '路端电压降低', brick, 13) + arrow(38, 85, 75, 85, teal, 2.5)
          : label(263, 40, '合上开关', edge, 14)) +
        proof(show, '比较开关合上前后绿色电阻的电流', '总电流增大，内压降增大，原支路电流减小')
      )
    }
  )
  read('PB324b', '路端电压与总电流的两组测量值', '延长拟合线至电流为零，纵轴截距为三伏', (show) => {
    return (
      grid(53, 34, 268, 100, 26.8, 20) +
      arrow(49, 134, 345, 134, edge, 1.7) +
      arrow(53, 141, 53, 19, edge, 1.7) +
      t(31, 20, 'U/V', ink, 13) +
      t(331, 150, 'I/A', ink, 13) +
      [0, 1]
        .map((i) => {
          const xx = 106.6 + i * 160.8,
            y = 54 + 60 * i
          return (
            dash(xx, y, xx, 134, gray) +
            dash(53, y, xx, y, gray) +
            t(xx, 149, i ? '0.80' : '0.20', ink, 12.5) +
            t(45, y + 4, i ? '2.60' : '2.90', ink, 12.5, 'end') +
            dot(xx, y, 4.5, teal)
          )
        })
        .join('') +
      t(45, 139, '2.50', gray, 12.5, 'end') +
      l(106.6, 54, 267.4, 114, teal, 2.6) +
      (show
        ? dash(53, 34, 106.6, 54, rust, 2) +
          dot(53, 34, 3.5, brick) +
          label(96, 28, '3.00 V', brick, 13) +
          tag(251, 48, '斜率 −0.50 Ω', pine, 13)
        : '') +
      proof(show, '局部放大，纵轴从 2.50 V 起画', 'r = 0.50 Ω，E = U + Ir = 3.00 V')
    )
  })
  read(
    'PB324c',
    '电源串联可调负载，所求为负载功率的最大值',
    '外电阻等于内阻，电源输出功率达到最大值',
    (show) => {
      const circuit =
        link('M57 45H22V115H162V45H73') +
        source(65, 45) +
        res(125, 45, '2 Ω', 42, 'slate') +
        label(62, 20, '4 V', ink, 13) +
        variable(89, 115, show ? '2 Ω' : 'R', 68)
      return (
        circuit +
        split(179, 13, 128) +
        (show
          ? plot(214, 127, 104, 80, 'R / Ω', 'P / W') +
            curve((R) => [214 + R * 13, 127 - (40 * 16 * R) / (R + 2) ** 2], 0, 8, teal, 2.4) +
            dash(240, 47, 240, 127, gray) +
            dot(240, 47, 4, rust) +
            label(240, 143, '2', ink, 13) +
            label(279, 44, '2 W', brick, 13)
          : t(262, 57, '电阻可调', edge) + t(262, 98, '只看负载功率', teal, 13)) +
        proof(show, '电源内阻固定，外电阻可以连续调节', 'R = r 时电流 1 A，负载功率 1² × 2 = 2 W')
      )
    }
  )
  read(
    'PB325a',
    '电动机消耗电能，同时发热和对外做功',
    '输入二十四瓦，扣除四瓦焦耳热，机械功率二十瓦',
    (show) => {
      return (
        face(118, 44, 100, 68, 'slate', mint) +
        panel(134, 49, 66, 58, 'jade') +
        galv(166, 77, 'M', 19) +
        strip(218, 70, 29, 15, 'slate') +
        velocity(19, 78, 98, show ? '24 W' : '12 V · 2 A', blue) +
        arrow(246, 77, 336, 77, teal, 2.6) +
        label(289, 60, show ? '20 W' : '机械功率', pine, 13) +
        arrow(166, 113, 166, 145, rust, 2.6) +
        label(223, 135, show ? '发热 4 W' : '线圈 1 Ω', brick, 13) +
        proof(show, '忽略线圈发热以外的损耗', 'P机械 = UI − I²R = 24 − 4 = 20 W')
      )
    }
  )
  read('PB326a', '电热器以 1.2 kW 工作 20 min', '把分钟换成小时再乘以千瓦数', (show) => {
    return (
      face(21, 27, 100, 105, 'slate', '#25414e') +
      rep(4, (i) => strip(30 + 22 * i, 38, 14, 59, 'clay')) +
      t(71, 118, '1.2 kW', ivory, 14) +
      o(237, 77, 60, ivory, edge, 2.5) +
      rep(12, (i) => l(...xy(237, 77, 51, 30 * i), ...xy(237, 77, 57, 30 * i), gray, 2)) +
      (show ? f('M237 77V28A49 49 0 0 1 279.435 101.5Z', '#b3e3d2') : '') +
      l(237, 77, 237, 29, brick, 2.3) +
      l(237, 77, 278.57, 101, brick, 2.3) +
      ball(237, 77, 5, 'ochre') +
      label(237, 111, show ? '⅓ h' : '20 min', ink, 14) +
      proof(show, '圆盘转一周代表一小时', '电能 = 1.2 × ⅓ = 0.40 kW·h')
    )
  })
  read(
    'PB324d',
    '保护电阻与电源串联，理想电压表只测可变电阻',
    '图线斜率的绝对值含内阻和保护电阻两部分',
    (show) => {
      return (
        link('M71 38H25V91H323V38H87 M207 91V134H303V91') +
        source(79, 38) +
        res(147, 38, '内阻 r', 52, 'slate') +
        res(87, 91, '保护 2 Ω', 63, 'clay') +
        variable(255, 91, '可变 R', 64) +
        galv(255, 134, 'V') +
        joint(207, 91) +
        joint(303, 91) +
        galv(162, 91) +
        (show ? tag(108, 134, 'r + 2 = 3.5 Ω', brick, 13) : label(110, 135, '斜率 −3.5 V/A', edge, 13)) +
        proof(show, '电压表跨接在可变电阻的两端', 'U = E − I(r + 2 Ω)，内阻为 1.5 Ω')
      )
    }
  )
})()
;
// guide-sketch-magnet.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    white,
    pine,
    teal,
    mint,
    ice,
    blue,
    brick,
    rust,
    peach,
    sun,
    rep,
    p,
    l,
    o,
    g,
    f,
    crisp,
    r,
    dot,
    t,
    label,
    chip,
    dash,
    arrow,
    dim,
    curve,
    arc,
    arcArrow,
    ball,
    panel,
    split,
  } = islandInk
  const { coast, auto } = inkMachines
  const { face, pad } = benchInk
  const { beaker, bubbles, strip } = inkLab

  const { PI, cos, sin } = Math
  const { read, proof, route, velocity, road, ghost } = studyInk

  const { link, source } = inkCircuit

  const { tower, signalWave, rotor, turbine, pv, compass, flux } = inkStation

  read(
    'PB331a',
    '水平指南针受地磁场和附近通电直导线影响',
    '把两磁场的水平分量相加，指南针北极指向它们的合矢量',
    (show) => {
      return (
        pad(7, 8, 346, 138) +
        strip(73, 10, 10, 134, 'sand') +
        compass(78, 79, 54, show ? 36.87 : 0) +
        t(148, 24, show ? '通电后' : '通电前', edge, 13) +
        t(155, 77, '针下', gray, 13) +
        t(155, 96, '导线', gray, 13) +
        (show ? arrow(78, 24, 78, 7, rust, 2.5) + t(92, 19, 'I', brick, 13) : '') +
        (show
          ? arrow(221, 122, 221, 42, blue, 2.5) +
            arrow(221, 122, 281, 122, rust, 2.5) +
            dash(221, 42, 281, 42, gray) +
            dash(281, 42, 281, 122, gray) +
            arrow(221, 122, 281, 42, teal, 2.8) +
            t(214, 31, '地磁', blue, 13) +
            t(250, 141, '电流磁场', brick, 13) +
            label(308, 58, '合场', pine, 13)
          : t(258, 59, '水平面内转动', ink, 14) + t(258, 95, '红端是 N 极', brick, 13)) +
        proof(show, '原来直导线不通电，通电后针偏转并稳定', '俯视示例，N 极沿合磁场的水平分量')
      )
    }
  )
  read(
    'PB332a',
    '长直导线电流垂直纸面向外，标记正右侧的 P 点',
    '右手拇指朝外，四指沿逆时针方向，P 点场强向上',
    (show) => {
      return (
        pad(8, 6, 344, 141) +
        flux(87, 78, false, 11, teal) +
        l(102, 78, 144, 78, light, 1.4) +
        dot(146, 78, 4, ink) +
        label(163, 82, 'P', ink, 13) +
        (show
          ? o(87, 78, 59, 'none', blue, 1.6) +
            arcArrow(87, 78, 59, -86, -167, blue, 2.3) +
            arrow(146, 78, 146, 25, rust, 2.6) +
            label(163, 33, 'B', brick, 14) +
            t(264, 62, '右手拇指向外', edge, 13) +
            t(264, 94, '四指逆时针', blue, 13)
          : t(260, 62, '⊙ 表示电流', teal, 14) + t(260, 90, '垂直纸面向外', edge, 13)) +
        proof(show, 'P 在导线正右方，求电流产生的磁场方向', '磁场沿圆周切线，P 点的方向是纸面内向上')
      )
    }
  )
  read('PB332b', '长二十厘米的导线与匀强磁场垂直', '长度换成米，由力、电流和长度求磁感应强度', (show) => {
    return (
      pad(7, 6, 346, 139) +
      rep(2, (j) => rep(8, (i) => flux(29 + i * 43, 25 + j * 97, true, 5))) +
      strip(54, 73, 252, 13, 'sand') +
      velocity(80, 62, 78, '电流 2 A') +
      dim(54, 101, 306, 101, edge) +
      label(180, 106, show ? '0.20 m' : '20 cm', edge, 13) +
      arrow(187, 78, 187, 34, brick, 2.6) +
      label(250, 57, '0.12 N', brick, 14) +
      proof(show, '× 表示磁场垂直纸面向里，导线在纸面内', 'B = F/(IL) = 0.12 ÷ (2 × 0.20) = 0.30 T')
    )
  })
  read(
    'PB333a',
    '磁场与线圈平面夹角三十度，示意图为侧视',
    '磁场与法线夹角六十度，投影面积等于原来的一半',
    (show) => {
      return (
        pad(9, 6, 342, 139) +
        strip(36, 104, 281, 8, 'sand') +
        t(176, 136, '线圈平面 · 侧视', ink, 13) +
        arrow(124, 104, 266, 22, teal, 2.6) +
        label(279, 22, 'B', teal, 14) +
        arc(124, 104, 50, -30, 0, blue) +
        label(200, 88, '30°', blue, 13) +
        (show
          ? dash(124, 104, 124, 15, brick, 1.9) +
            arc(124, 104, 35, -90, -30, rust, 2.3) +
            label(150, 54, '60°', brick, 13) +
            label(95, 28, '法线', brick, 13)
          : '') +
        proof(show, '磁感应强度 0.4 T，面积 0.10 m²', 'Φ = BS cos 60° = 0.020 Wb')
      )
    }
  )
  read(
    'PB333b',
    '闭合矩形线圈在大范围匀强磁场内平移',
    '两位置的面积、方向和磁感应强度相同，磁通量没有变化',
    (show) => {
      const loop = (x, c) => p(`M${x} 42h81v78h-81Z`, ink, 6) + p(`M${x} 42h81v78h-81Z`, c, 3.8)
      return (
        pad(9, 6, 342, 139) +
        rep(4, (j) => rep(8, (i) => flux(30 + 43 * i, 23 + j * 39, true, 5.6, '#5796a5'))) +
        loop(50, peach) +
        ghost(loop(222, mint)) +
        velocity(144, 85, 64, '平移', teal) +
        (show ? label(91, 85, 'Φ', edge, 16) + label(262, 85, 'Φ', edge, 16) : '') +
        proof(show, '整个线圈始终在匀强磁场内，姿态不变', 'ΔΦ = 0，闭合回路中没有感应电流')
      )
    }
  )
  const person = (x, y, face) =>
    g(
      x,
      y,
      strip(-13, -40, 26, 30, 'slate') +
        rep(2, (j) => strip(-12 + j * 14, -14, 10, 15, 'slate')) +
        chip(-12, -37, 24, 20, ice) +
        ball(0, -49, 16, 'slate') +
        chip(-11 + 3 * face, -54, 22, 15, ink) +
        r(-9 + 3 * face, -52, 18, 8, peach) +
        r(-8 + 3 * face, -52, 5, 3, white) +
        strip(-8, -32, 17, 11, 'jade')
    )
  read(
    'PB334a',
    '两名宇航员站在月面，没有相连的固体介质',
    '话筒信号借助无线电波穿过真空，耳机还原声音',
    (show) => {
      return (
        inkSky.sky(360, 148) +
        crisp(
          r(0, 122, 360, 26, '#889395') + rep(23, (j) => r(2 + j * 15, 123 + ((j * 5) % 15), 8, 4, '#b9c6c2'))
        ) +
        person(57, 122, 1) +
        person(300, 122, -1) +
        t(180, 28, '月面近似真空', ice, 14) +
        (show
          ? curve((q) => [85 + 186 * q, 74 + 9 * sin(12 * PI * q)], 0, 1, sun, 2.2, 150) +
            t(181, 107, '无线电波', sun, 14)
          : t(180, 83, '相隔数米', ivory, 13)) +
        proof(show, '两人之间没有固体传声通道', '话筒把声音转成信号，接收端耳机再发声')
      )
    }
  )
  read('PB335a', '发射塔发出频率一百兆赫的广播电波', '频率换成赫兹后用波速除以频率，得到波长三米', (show) => {
    return (
      coast(133) +
      tower(59, 130, 0.89) +
      signalWave(59, 38) +
      signalWave(59, 38, true) +
      dash(93, 86, 346, 86, gray) +
      curve((q) => [94 + 248 * q, 86 - 27 * sin(4 * PI * q)], 0, 1, teal, 2.3, 120) +
      dim(125, 42, 249, 42, blue) +
      label(187, 34, show ? 'λ = 3 m' : 'λ', blue, 14) +
      t(177, 141, show ? '100 MHz = 10⁸ Hz' : '调频广播 100 MHz', edge, 14) +
      proof(show, '真空中的传播速度取 3.0 × 10⁸ m/s', 'λ = c/f = 3 m，两相邻波峰相距一个波长')
    )
  })
  read(
    'PB336a',
    '甲的波长是乙的两倍，两束单色光总能量相等',
    '甲每个光子的能量为乙的一半，所以光子数为乙的两倍',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 47 + j * 62
          return (
            t(30, y + 5, j ? '乙' : '甲', ink, 14) +
            curve((q) => [54 + 180 * q, y - 16 * sin((j ? 8 : 4) * PI * q)], 0, 1, j ? blue : rust, 2, 100) +
            (show
              ? rep(j ? 1 : 2, (i) => panel(254 + i * 42, y - 12, j ? 80 : 38, 24, j ? 'azure' : 'ochre')) +
                label(294, y + 5, j ? '2ε' : 'ε   +   ε', ink, 13)
              : label(295, y + 5, j ? 'λ' : '2λ', j ? blue : brick, 14))
          )
        }) + proof(show, '在真空中传播，比较光子数', '单个光子能量 E = hc/λ，甲的光子数为乙的 2 倍')
      )
    }
  )

  const generator = (x, y, c) =>
    g(
      x,
      y,
      strip(-18, -22, 52, 43, 'slate') +
        panel(-9, -19, 34, 34, c) +
        ball(9, -2, 8, 'ochre') +
        strip(-50, -7, 41, 10, 'slate') +
        rotor(-37, -4, 24, 'azure', 6)
    )
  read(
    'PB341a',
    '比较光伏、水轮和汽轮发电装置',
    '光伏板无需转动机械，水轮机和汽轮机靠轴转动带动发电机',
    (show) => {
      return (
        split(113, 12, 129) +
        split(236, 12, 129) +
        ball(34, 24, 11, 'ochre') +
        pv(56, 91, 0.86) +
        label(58, 112, '屋顶光伏', edge, 13) +
        rep(2, (i) =>
          g(
            182 + 121 * i,
            63,
            generator(8, 4, i ? 'ochre' : 'jade') +
              (i
                ? rep(3, (j) => p(`M${-15 + j * 14} -25q-6 -6 0 -16`, gray, 2))
                : rep(2, (j) => p(`M-49 ${-40 + j * 5}h21l14 14`, blue, 2))) +
              t(0, 49, i ? '汽轮机组' : '水轮机组', edge, 13)
          )
        ) +
        (show ? rep(3, (j) => t(56 + 120 * j, 138, j ? '转动机械' : '直接转换', j ? brick : pine, 13)) : '') +
        proof(show, '比较装置中发生的能量转换', '光伏发电把光能直接转化为电能')
      )
    }
  )
  read(
    'PB342a',
    '电动车制动时动能减少 80 千焦，电池储能增加 52 千焦',
    '每八十千焦中有五十二千焦得以回收',
    (show) => {
      return (
        coast(73) +
        auto(63, 73, 'jade') +
        road(73) +
        arrow(95, 52, 178, 52, teal, 2.6) +
        face(194, 17, 136, 50, 'slate', ivory) +
        strip(329, 31, 10, 22, 'slate') +
        t(261, 48, '储能增加 52 kJ', pine, 13) +
        (show
          ? panel(20, 103, 208, 34, 'jade') +
            panel(228, 103, 112, 34, 'ochre') +
            label(121, 126, '回收 52 kJ', ink, 14) +
            label(283, 126, '其余 28 kJ', ink, 13)
          : dim(20, 112, 340, 112, edge) + label(180, 116, '动能减少 80 kJ', edge, 14)) +
        proof(show, '忽略其他能量输入', '回收率 = 52 ÷ 80 = 65%，没有回收的能量仍然守恒')
      )
    }
  )
  read(
    'PB343a',
    '电解槽只使用风力发出的电制氢',
    '风能是可再生的一次能源，电能和制取的氢气属于二次能源',
    (show) => {
      return (
        coast(112) +
        turbine(53, 112, 0.82) +
        velocity(97, 75, 91, '电能', blue) +
        beaker(217, 39, 110, 71, 0.69, 'water', bubbles(18, 61, 7) + bubbles(82, 60, 4)) +
        strip(243, 38, 10, 61, 'slate') +
        strip(281, 38, 10, 61, 'slate') +
        link('M248 39V25H261 M277 25H286V39') +
        source(269, 25, false, 0, false) +
        label(267, 88, '电解', ink, 13) +
        t(64, 137, show ? '一次能源' : '风力', teal, 14) +
        t(268, 137, show ? '氢 · 二次能源' : '制氢', blue, 14) +
        proof(show, '从最初的自然来源追到制得的燃料', '风能可以再生，制得的氢已经过人工转换')
      )
    }
  )
  read(
    'PB344a',
    '设备全寿命期的发电量与制造、回收、运行排放',
    '先把制造回收排放平均到每度电，再加上每度电的运行排放',
    (show) => {
      return (
        route(
          [
            ['制造和回收', show ? '300 000 g' : '300 kg', blue],
            ['终生供电', '6 000 kW·h'],
            ['运行时每度电', '10 g', brick],
          ],
          18,
          14,
          220,
          41
        ) +
        panel(251, 39, 91, 70, 'jade') +
        chip(257, 44, 79, 60, ivory) +
        t(296, 65, '每度电', edge, 13) +
        t(296, 91, show ? '60 g' : '？', pine, 16) +
        proof(show, '三项排放的单位和统计范围需要统一', '300 000 ÷ 6 000 + 10 = 60 g')
      )
    }
  )
})()
;
// guide-sketch-waves.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    pine,
    teal,
    fog,
    ice,
    blue,
    sea,
    brick,
    rust,
    warm,
    rep,
    p,
    l,
    o,
    g,
    f,
    r,
    dot,
    t,
    label,
    tag,
    chip,
    dash,
    arrow,
    dim,
    grid,
    curve,
    xy,
    arc,
    ball,
    panel,
    shelf,
    split,
  } = islandInk
  const { coast, pier, rail, crate, walker, spring } = inkMachines
  const { face, pad } = benchInk
  const { strip } = inkLab

  const { PI, cos, sin, min } = Math
  const { read, proof, plot, velocity, railcar, ghost } = studyInk

  const { rotor } = inkStation

  read(
    'PS111a',
    '质量 0.2 kg 的小球正向撞墙，反向弹回',
    '取向右为正，动量从 1.2 变到 −0.8，冲量大小是 2 牛秒，方向向左',
    (show) => {
      return (
        pad(9, 7, 342, 139) +
        rep(
          2,
          (j) =>
            strip(298, 13 + j * 65, 26, 62, 'sand') +
            shelf(62, 63 + 65 * j, 298, 8, 'slate') +
            ball(167, 50 + j * 65, 13, 'ochre') +
            t(40, 51 + j * 65, j ? '反弹' : '撞前', ink, 14)
        ) +
        velocity(183, 49, 102, show ? '+1.2 kg·m/s' : '6 m/s') +
        velocity(151, 113, -68, show ? '−0.8 kg·m/s' : '4 m/s', rust) +
        (show
          ? arrow(284, 106, 204, 106, brick, 3) + label(244, 127, '合冲量', brick, 13)
          : t(244, 117, '0.2 kg')) +
        proof(show, '取向右为正，比较碰前、碰后的动量', 'I = −0.8 − 1.2 = −2 N·s，方向向左')
      )
    }
  )
  read(
    'PS111b',
    '落地时速度竖直向下，用 0.30 秒降至零',
    '冲量求出的是平均合力，地面支持力还应加上重力',
    (show) => {
      return (
        coast(121) +
        rail(0, 116, 360) +
        walker(94, 115, 1.6) +
        t(94, 26, '50 kg', ink, 14) +
        arrow(43, 40, 43, 103, rust) +
        label(46, 135, '3 m/s', brick, 13) +
        (show
          ? dot(177, 80, 5, ink) +
            arrow(177, 77, 177, 18, teal, 3) +
            arrow(177, 83, 177, 113, rust, 3) +
            label(197, 28, 'N̄', teal) +
            label(198, 108, 'mg', brick) +
            tag(281, 41, '合力向上', pine, 14, 93, ivory) +
            label(280, 76, '50 × 3 ÷ 0.30') +
            label(280, 105, '= 500 N', teal)
          : face(161, 30, 164, 65) +
            t(243, 58, '缓冲 0.30 s', blue, 15) +
            t(243, 81, '末速度为零', ink, 14)) +
        proof(show, '人接触地面后，速度如何变化？', '平均支持力 = 500 + 500 = 1 000 N')
      )
    }
  )
  read(
    'PS111c',
    '光滑地面上的斜面体可以滑动，小球从斜面上滑下',
    '对球和斜面体整体，只受竖直外力，水平方向总动量守恒',
    (show) => {
      return (
        coast(122) +
        rail(0, 119, 360) +
        f('M88 53L267 118H88Z', '#b07449') +
        f('M95 63L225 111H95Z', '#ffd39d') +
        p('M88 53L267 118H88Z', ink, 2) +
        l(87, 51, 267, 116, gray, 3) +
        ball(119, 49, 12, 'jade') +
        (show
          ? arrow(119, 49, 119, 87, rust) +
            arrow(148, 96, 148, 131, rust) +
            arrow(188, 119, 188, 46, teal) +
            label(215, 48, '支持力', pine, 13) +
            label(124, 105, '重力', brick, 13) +
            p('M69 27H143L298 88V141H69Z', blue, 1.65, 'none', '4 4') +
            label(302, 27, '系统边界', blue, 13) +
            dash(272, 32, 235, 63, blue)
          : arrow(141, 48, 216, 75, teal) +
            label(199, 47, '下滑', pine) +
            label(263, 139, '水平地面光滑', edge, 13)) +
        proof(show, '把球和斜面体一起圈进系统', '外力水平分量为零，水平总动量守恒')
      )
    }
  )
  read(
    'PS112a',
    '两颗等质量钢球弹性正碰，向右为正',
    '动量守恒且分离速率等于接近速率，两个等质量球交换速度',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 49 + j * 69
          return (
            shelf(56, y + 13, 344, 9, 'slate') +
            t(30, y + 4, j ? '碰后' : '碰前', edge) +
            ball(125, y, 13, 'jade') +
            ball(258, y, 13, 'clay') +
            (j === 0
              ? velocity(142, y, 65, '5 m/s') +
                arrow(242, y, 216, y, rust) +
                label(227, y - 19, '−2 m/s', rust, 13)
              : show
                ? arrow(109, y, 83, y, teal) +
                  label(90, y - 13, '−2 m/s', teal, 13) +
                  velocity(274, y, 65, '5 m/s', rust)
                : t(91, y + 2, 'v₁′', teal) + t(292, y + 2, 'v₂′', rust))
          )
        }) + proof(show, '质量相同，碰撞前后总动能不变', 'v₁′ + v₂′ = 3，v₂′ − v₁′ = 7，v₁′ = −2 m/s')
      )
    }
  )
  read(
    'PS112b',
    '两辆小车追碰后黏合为一体',
    '总动量 6 千克米每秒，黏合后共同速度 2 米每秒，动能少了 3 焦',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 58 + 75 * j
          return (
            rail(44, y, 339, 8) +
            t(24, y - 9, j ? '后' : '前', edge) +
            railcar(j ? 134 : 74, y) +
            railcar(j ? 186 : 227, y, 'ochre') +
            (j === 0
              ? velocity(131, y - 15, 87, '3 m/s') +
                label(99, y - 33, '2 kg', teal, 13) +
                label(253, y - 33, '1 kg', brick, 13) +
                t(310, y - 11, '静止', ink, 13)
              : show
                ? velocity(245, y - 14, 58, '2 m/s') +
                  tag(76, y - 14, '6 J', teal, 14, 47, fog) +
                  label(186, y - 34, '共 3 kg', ink, 13)
                : t(186, y - 39, '黏住后同速', pine, 13))
          )
        }) + proof(show, '水平外冲量可忽略，碰撞前先求总动量', 'v = 6 ÷ 3 = 2 m/s，动能减少 9 − 6 = 3 J')
      )
    }
  )
  read(
    'PS112c',
    '等质量球一前一后，左球向右撞上原本静止的右球',
    '核对动量、动能和能否分离。左球速度 1、右球速度 3 米每秒可行',
    (show) => {
      return (
        shelf(34, 54, 326, 9, 'slate') +
        ball(83, 41, 13, 'jade') +
        ball(252, 41, 13, 'ochre') +
        velocity(102, 40, 112, '4 m/s') +
        t(297, 44, '静止') +
        (show
          ? rep(3, (j) => {
              const X = 63 + j * 117
              return (
                chip(X - 54, 75, 108, 67, j ? warm : fog) +
                t(X, 96, ['1 和 3', '3 和 1', '−1 和 5'][j], j ? brick : pine, 14) +
                t(X, 122, ['分开且不增能', '仍在接近', '动能增加'][j], ink, 13)
              )
            })
          : ghost(ball(135, 114, 13, 'jade') + ball(226, 114, 13, 'ochre')) +
            t(84, 119, 'v 左', teal) +
            t(276, 119, 'v 右', brick) +
            shelf(34, 127, 326, 9, 'slate')) +
        proof(show, '质量相同，无外冲量，也没有额外释能', '速度和为 4，平方和不超过 16，左球不能更快')
      )
    }
  )
  read(
    'PS113a',
    '人沿船向右行走 5 米，初始人和船都静止',
    '相对位移 5 米分成人对岸向右 3 米和船对岸向左 2 米',
    (show) => {
      const boat = (x, y) =>
        g(
          x,
          y,
          p('M-19 0H217L205 16H-9Z', ink, 2, '#b47546') +
            r(-15, 2, 225, 4, '#f5ce8a') +
            rep(5, (j) => r(j * 44 + 8, 8, 8, 4, edge))
        )
      return (
        coast(143) +
        (show
          ? ghost(boat(119, 115) + walker(119, 115, 1.2)) +
            boat(39, 115) +
            walker(239, 115, 1.2) +
            dash(119, 31, 119, 139, gray) +
            dash(39, 62, 39, 117, gray) +
            dash(239, 32, 239, 69, gray) +
            velocity(119, 35, 120, '人对岸 3 m') +
            velocity(119, 67, -80, '船对岸 2 m', rust) +
            label(294, 138, '终态', ink, 13)
          : boat(119, 115) +
            walker(119, 115, 1.2) +
            velocity(119, 40, 200, '相对船走 5 m') +
            label(74, 83, '60 kg', ink, 14) +
            label(220, 109, '90 kg', brick, 14)) +
        proof(show, '以岸为参照物，设船向左移动 x 米', '60(5 − x) = 90x，船向左移动 2 m')
      )
    }
  )
  read(
    'PS113b',
    '小球射入沙袋不再出来，随后一起升高 0.20 米',
    '先由上摆高度反推共同速度，再用碰撞瞬间的水平动量守恒求小球速度',
    (show) => {
      const sack = (x, y) =>
        g(
          x,
          y,
          p('M-5 -19H5L3 -13L15 -6L17 6L13 15H-13L-17 6L-15 -6L-3 -13Z', ink, 1.8, '#c79453') +
            r(-9, -6, 6, 17, '#f9d792') +
            r(-3, -9, 6, 17, '#edbf76') +
            r(-6, -14, 12, 4, edge) +
            r(7, -1, 5, 11, '#a36237')
        )
      return (
        shelf(76, 8, 285, 9, 'slate') +
        l(152, 17, 152, 117, edge, 2) +
        l(152, 17, 232, 77, edge, 2) +
        arc(152, 17, 100, 37, 90, teal, 1.5, '4 4') +
        sack(152, 117) +
        sack(232, 77) +
        ball(33, 117, 7) +
        ball(226, 77, 7) +
        t(33, 96, 'm', brick) +
        t(118, 143, '3m', ink, 13) +
        velocity(45, 117, 77, show ? '8 m/s' : 'u', rust) +
        dash(252, 77, 311, 77) +
        dash(171, 117, 311, 117) +
        dim(285, 77, 285, 117, gray) +
        label(312, 102, '0.20 m', edge, 13) +
        (show
          ? velocity(174, 135, 62, '2 m/s') + label(250, 44, 'v² = 2gh', teal, 14)
          : label(73, 55, '射入后留在袋内', edge, 13)) +
        proof(show, '碰撞和上摆分成两段，分别找守恒量', '上摆初速为 2 m/s，碰撞满足 mu = 4m × 2')
      )
    }
  )

  read(
    'PS121a',
    '同一弹簧振子在平衡点两侧，加速度与位移满足 a = −16x',
    '直线斜率为负，其大小为角频率的平方',
    (show) => {
      return (
        strip(17, 31, 12, 68) +
        rail(26, 92, 133) +
        spring(29, 73, 92) +
        crate(109, 92, 34, 37, 'jade') +
        dash(71, 40, 71, 120, gray) +
        label(70, 137, '平衡点', edge, 13) +
        arrow(71, 43, 109, 43, blue) +
        label(92, 34, 'x', blue) +
        (show ? arrow(109, 72, 61, 72, rust) + label(46, 66, 'a', brick) : '') +
        grid(166, 25, 168, 104, 21, 13) +
        arrow(163, 77, 344, 77, edge) +
        arrow(250, 132, 250, 13, edge) +
        l(166, 25, 334, 129, teal, 2.7) +
        t(264, 20, 'a') +
        t(336, 69, 'x') +
        t(235, 95, 'O', gray, 13) +
        (show
          ? dash(250, 116, 313, 116, teal) +
            dash(313, 77, 313, 116, rust) +
            label(295, 44, '−ω² = −16', brick, 13)
          : label(295, 44, 'a = −16x', teal)) +
        proof(show, 'a 和 x 使用国际单位，读出图线的斜率', 'a = −ω²x，ω = √16 = 4 rad/s')
      )
    }
  )
  read(
    'PS121b',
    '简谐振动图中标记的点在横轴上方，图线向下倾斜',
    '曲线切线斜率为负，加速度也为负。振子加速，离原点越来越近',
    (show) => {
      const point = (x) => [x, 78 - 47 * sin((PI * (x - 37)) / 134)]
      const [u, v] = point(137.5)
      return (
        plot(37, 137, 270, 104, 't', 'x', 78) +
        curve(point, 37, 305) +
        dash(u, 78, u, v, blue) +
        dot(u, v, 4, brick) +
        label(u + 15, v - 8, 'P', brick) +
        (show
          ? l(u - 35, v - 27.3, u + 35, v + 27.3, rust, 2) +
            arrow(u + 7, v + 5.5, u + 35, v + 27.3, rust) +
            label(239, 36, '斜率为负，v ＜ 0', brick, 13) +
            label(243, 60, 'x ＞ 0，a ＜ 0', blue, 13) +
            label(101, 116, '靠近平衡位置', pine, 13)
          : label(237, 45, 'x ＞ 0', blue)) +
        proof(show, 'P 点对应的时刻，振子是远离还是靠近原点？', 'v 与 a 同向，速率增大。|x| 变小，|a| 也变小')
      )
    }
  )
  read(
    'PS121c',
    '振幅 6 厘米，周期 0.8 秒，考查连续 1.2 秒走过的路程',
    '三个半周期内每段路程均为 2A，与开始时的位置无关',
    (show) => {
      const wave = (j) =>
        curve((x) => [33 + 98 * x, 74 - 42 * sin((x + 0.25) * PI)], j, j + 1, j === 1 ? blue : teal, 2.7)
      return (
        pad(8, 6, 344, 139) +
        arrow(33, 74, 337, 74, edge, 1.4) +
        t(344, 83, 't', ink, 13) +
        dash(33, 32, 327, 32) +
        dash(33, 116, 327, 116) +
        t(32, 23, '+A', edge, 13) +
        t(32, 136, '−A', edge, 13) +
        rep(
          3,
          (j) =>
            wave(j) +
            (show
              ? dash(33 + 98 * j, 35, 33 + 98 * j, 127, gray) +
                label(82 + j * 98, 136, '12 cm', j === 1 ? blue : teal, 13)
              : '')
        ) +
        (show
          ? dash(327, 35, 327, 127, gray) + label(180, 23, '0.4 s × 3', teal)
          : dim(66, 17, 262, 17, gray) + label(164, 22, 'T = 0.8 s', blue)) +
        proof(show, '任取起点，图示为其中一段振动记录', '每半周期走 2A，路程为 3 × 12 = 36 cm')
      )
    }
  )
  read(
    'PS122a',
    '同地两次实验，摆长从 0.25 米变到 1 米且球质量加倍',
    '小摆角时周期与质量无关，摆长增为四倍，周期增为两倍',
    (show) => {
      return (
        rep(2, (i) => {
          const x = 59 + i * 178,
            L = i ? 100 : 25,
            [u, v] = xy(x, 26, L, 84)
          return (
            shelf(x - 33, 16, x + 34, 10, 'slate') +
            dash(x, 26, x, 137) +
            l(x, 26, u, v, ink, 2) +
            ball(u, v, i ? 10 : 8, i ? 'ochre' : 'jade') +
            dim(x + 45, 26, x + 45, 26 + L, gray) +
            label(x + 78, i ? 83 : 46, i ? '1.00 m' : '0.25 m', blue, 13) +
            label(x - 24, v + 4, i ? '2m' : 'm', edge) +
            (show ? label(x - 17, 93, i ? '2T' : 'T', teal, 15) : '')
          )
        }) +
        split(180, 13, 126) +
        proof(show, '从悬点量到球心，两次摆角都很小', 'T = 2π√(L/g)，周期之比为 √4 = 2')
      )
    }
  )
  read(
    'PS122b',
    '单摆周期平方对摆长的图线斜率为每米 4.0 平方秒',
    '斜率等于四倍 π 平方除以 g，读横纵轴后代入',
    (show) => {
      return (
        plot(42, 122, 246, 89, '', 'T² / s²') +
        t(328, 141, 'L / m', ink, 13) +
        l(42, 122, 288, 31, teal, 2.7) +
        dot(288, 31, 4, teal) +
        (show
          ? dash(288, 31, 288, 122, blue) +
            dash(42, 31, 288, 31, gray) +
            t(24, 36, '4.0', blue, 13) +
            t(288, 139, '1.0', blue, 13) +
            label(236, 98, 'k = 4π²/g', teal)
          : label(133, 58, 'k = 4.0 s²/m', blue)) +
        t(29, 137, 'O', edge, 13) +
        proof(show, '横轴是摆长，纵轴是周期的平方', 'g = 4π²/k ≈ 9.87 m/s²')
      )
    }
  )
  read(
    'PS123a',
    '地面以 12 赫兹振动，机器的固有频率为 20 赫兹',
    '稳定受迫振动跟随驱动，振幅在接近固有频率时可能显著增大',
    (show) => {
      return (
        face(27, 39, 107, 57, 'slate', ice) +
        rotor(57, 68, 23, 'azure', 5, 25) +
        rep(3, (i) => r(95, 53 + 11 * i, 27, 5, edge)) +
        rep(2, (i) => panel(38 + 66 * i, 96, 14, 15, 'slate')) +
        rail(15, 111, 131, 8) +
        t(80, 24, '固有 20 Hz', ink) +
        t(84, 138, '驱动 12 Hz', blue) +
        arrow(147, 101, 147, 127, blue, 2, 7, '', true) +
        rep(2, (i) => {
          const y = 49 + 68 * i
          return (
            t(253, y - 23, i ? '地面' : '稳态的机器', ink, 13) +
            l(168, y, 338, y, light, 1.3) +
            (i || show
              ? curve(
                  (q) => [168 + 170 * q, y - (i ? 14 : 19) * sin(6 * PI * q)],
                  0,
                  1,
                  i ? blue : teal,
                  2.3,
                  96
                )
              : label(253, y + 6, '？'))
          )
        }) +
        proof(show, '比较相同时间内，地面和机器的振动次数', '稳定后机器跟着驱动振动，频率为 12 Hz')
      )
    }
  )

  read(
    'PS124a',
    '绳上传播的波与一个带标记的质点，频率 5 赫兹，波长 0.8 米',
    '经过一个周期，波形向右走一个波长，标记回到原位且速度也相同',
    (show) => {
      const rope = (y, second) =>
        l(19, y, 341, y, light, 1.4) +
        curve((x) => [x, y - 20 * sin(((x - 36) * PI) / 72)], 24, 336, teal, 2.2, 96) +
        ball(108, y, 6, 'clay') +
        (show
          ? arrow(108, y - 7, 108, y - 23, rust, 2) +
            t(92, y + 4, 'P', brick, 13) +
            o(second ? 216 : 72, y - 20, 6, 'none', blue, 2)
          : '')
      return show
        ? dash(108, 40, 108, 130) +
            rope(50, false) +
            rope(119, true) +
            arrow(72, 23, 216, 23, blue, 1.8) +
            label(144, 17, '波峰前进 0.8 m', blue, 13) +
            label(270, 84, '间隔 0.2 s', edge, 13) +
            proof(true, '', 'T = 1/f = 0.2 s，标记 P 的位置和速度复原')
        : pad(8, 7, 344, 135) +
            rope(86, false) +
            label(108, 68, 'P', brick) +
            label(180, 131, '绳上的标记', edge, 13) +
            dim(72, 42, 216, 42, gray) +
            label(144, 34, '0.8 m', blue) +
            velocity(253, 42, 61, '5 Hz') +
            proof(false, '波形向右传播，0.2 s 后 P 的振动状态怎样？', '')
    }
  )
  read(
    'PS124b',
    '一列右行波经过平衡位置上的 P，波形从左往右上升',
    '把波形稍向右平移。P 的位移即将为负，此刻向下运动且速率最大',
    (show) => {
      const wave = (q) => [q, 83 - 36 * sin(((q - 173) * PI) / 107)]
      return (
        pad(7, 5, 346, 141) +
        arrow(19, 83, 339, 83, gray, 1.5) +
        curve(wave, 23, 326) +
        ball(173, 83, 6, 'clay') +
        label(163, 63, 'P', brick) +
        velocity(81, 35, 64, '传播') +
        (show
          ? curve((q) => [q, wave(q - 21)[1]], 44, 333, blue, 2, 74, '5 4') +
            arrow(173, 90, 173, 136, rust, 2.6) +
            label(238, 132, 'P 向下运动', brick, 13) +
            label(258, 28, '虚线为稍后波形', blue, 13)
          : label(245, 135, '平衡位置处', edge, 13)) +
        proof(show, '标记 P 在波形上升的一段，波形向右平移', 'P 的位移将变负，经过平衡位置时速率最大')
      )
    }
  )
  read(
    'PS124c',
    '波长 4 米的两帧波形，后一帧比前一帧向右错开 1 米',
    '相同的两帧间波峰可多走整数个波长，走 5 米才符合速度范围',
    (show) => {
      return (
        pad(7, 5, 346, 141) +
        l(24, 85, 337, 85, gray, 1.2) +
        rep(2, (j) =>
          curve(
            (x) => [x, 85 - 29 * cos(((x - 64 - 32 * j) * PI) / 64)],
            19,
            341,
            j ? blue : teal,
            2.4,
            128,
            j ? '5 4' : 'none'
          )
        ) +
        dot(64, 56, 4, teal) +
        dot(show ? 224 : 96, 56, 4, blue) +
        dim(64, 43, show ? 224 : 96, 43, edge) +
        label(show ? 144 : 80, 31, show ? '1 + 4 = 5 m' : '1 m', pine) +
        label(275, 27, '间隔 0.50 s', edge, 13) +
        (show
          ? label(179, 137, '2、10、18、…  m/s', blue, 14)
          : dim(192, 130, 320, 130, gray) + label(256, 134, '4 m', teal, 13)) +
        proof(show, '虚线是后一帧，波速在 6 到 15 m/s 之间', 'v = (1 + 4n) ÷ 0.50，只有 10 m/s 符合')
      )
    }
  )
  function rippleWindow(x, period, tight) {
    return g(
      x,
      0,
      r(0, 8, 164, 106, ice) +
        rep(Math.floor(64 / period) + 1, (j) => l(66 - period * j, 10, 66 - period * j, 112, sea, 1.9)) +
        strip(76, 8, 10, 40, 'slate') +
        strip(76, 74, 10, 40, 'slate') +
        rep(Math.floor(65 / period) + 1, (j) => {
          const radius = 8 + period * j,
            limit = tight
              ? Math.min(42, (Math.atan(16 / radius) * 180) / PI + 4)
              : Math.min(72, (Math.asin(Math.min(1, 51 / radius)) * 180) / PI)
          return arc(86, 61, radius, -limit, limit, blue, 1.8)
        }) +
        arrow(10, 61, 64, 61, edge, 1.8)
    )
  }
  read(
    'PS125a',
    '同一水深下，平面水波射向等宽狭缝',
    '降低频率，波速近似不变，波长变大，缝宽与波长的比值减小，衍射更明显',
    (show) => {
      return (
        rippleWindow(10, 9, true) +
        t(92, 137, show ? '波长小于缝宽' : '原来的波纹', edge, 13) +
        (show
          ? rippleWindow(186, 28, false) + t(268, 137, '波长接近缝宽', teal, 13)
          : face(196, 24, 144, 88, 'slate', ivory) +
            t(268, 52, '水深不变') +
            t(268, 78, '缝宽固定') +
            t(268, 135, '怎样调频率？', blue, 13)) +
        proof(show, '看一看狭缝后面，波纹能扩展多远', 'λ = v/f，降低频率可使衍射更明显')
      )
    }
  )
  read(
    'PS125b',
    '两同相波源到 P 的距离分别为 1.0 和 1.8 米',
    '路程差为两个波长，相位相同。合振幅最大，振动中仍会过零',
    (show) => {
      return (
        (show
          ? pad(8, 7, 344, 139) +
            arrow(30, 79, 329, 79, edge, 1.5) +
            t(337, 95, 't', edge, 13) +
            rep(2, (j) =>
              curve(
                (x) => [x, 79 - (1 + j) * 23 * sin(((x - 42) * PI) / 123)],
                42,
                320,
                j ? teal : blue,
                j ? 2.8 : 2,
                84
              )
            ) +
            dot(165, 79, 5, rust) +
            dash(165, 82, 165, 130, rust) +
            label(162, 143, '过零', brick) +
            label(219, 28, '合振动', teal, 13) +
            arrow(103, 98, 103, 57, blue, 1.3, 6) +
            label(101, 113, '单个分振动', blue, 13)
          : r(8, 6, 344, 141, ice) +
            rep(2, (j) => {
              const x = 128 + j * 64
              return (
                rep(2, (i) => o(x, 51, 10 + i * 32, 'none', j ? blue : teal, 1.3)) +
                dot(x, 51, 4, j ? blue : teal) +
                t(x, 104, j ? 'S₂' : 'S₁', ink, 14)
              )
            }) +
            l(48, 51, 128, 51, edge, 2) +
            l(48, 51, 192, 51, blue, 1.55, '3 4') +
            ball(48, 51, 6) +
            t(30, 56, 'P', brick) +
            label(86, 34, '1.0 m') +
            dim(48, 122, 192, 122, gray) +
            label(120, 127, '1.8 m', edge, 13) +
            t(286, 46, '同相发波', teal) +
            t(286, 80, 'λ = 0.4 m', blue)) +
        proof(show, '两列波都已到达 P 点，P 还会过零吗？', '路程差为 2λ，振幅最大，位移仍会过零')
      )
    }
  )
  read(
    'PS126a',
    '列车向右远离站台上的听者，喇叭持续发声',
    '后一个波峰要多走一段距离，到达间隔增大，听者感到音调降低',
    (show) => {
      return (
        coast(127) +
        pier(0, 114, 88, 27) +
        rail(85, 117, 360, 10) +
        walker(45, 114, 1.35) +
        railcar(263, 117, 'azure') +
        railcar(209, 117, 'jade') +
        velocity(249, 49, 73, '远离') +
        ball(216, 90, 5, 'ochre') +
        rep(4, (j) => arc(216 - j * 10, 90, 13 + 25 * j, 161, 209, blue, 2.15)) +
        (show
          ? dash(98, 50, 98, 84) +
            dash(133, 50, 133, 84) +
            dim(98, 49, 133, 49, teal) +
            label(113, 31, '波峰间距变大', teal, 13) +
            label(54, 141, '听者静止', edge, 13)
          : label(78, 31, '列车持续鸣笛', blue)) +
        proof(show, '看远离列车一侧的声波如何到达站台', '相邻波峰到达间隔变长，音调降低')
      )
    }
  )
})()
;
// guide-sketch-optics.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    white,
    pine,
    teal,
    ice,
    blue,
    sea,
    brick,
    orange,
    rust,
    warm,
    sun,
    rep,
    p,
    l,
    o,
    g,
    tint,
    r,
    dot,
    t,
    label,
    dash,
    arrow,
    dim,
    xy,
    arc,
    arcArrow,
    panel,
    split,
  } = islandInk

  const { face } = benchInk
  const { strip } = inkLab

  const { abs, PI, sin, sqrt } = Math
  const { read, proof } = studyInk

  function boundary(x, y, h = 150) {
    return (
      r(0, y, 360, h - y, ice) +
      l(0, y, 360, y, sea, 1.6) +
      l(0, y + 2, 360, y + 2, white, 1.5) +
      rep(7, (j) => l(299 + j * 8, y + 16, 277 + j * 8, h - 5, '#ccebf0', 2.6)) +
      dash(x, 7, x, h - 4, edge, 1.25) +
      p(`M${x} ${y - 10}h10v10`, gray, 1.2) +
      t(x + 24, 45, '法线', edge, 13) +
      t(304, y - 18, '空气', ink) +
      label(304, y + 36, '玻璃', blue)
    )
  }
  read(
    'PS131a',
    '入射光线与界面夹角为 30°，折射线与法线夹角为 30°',
    '入射光线与法线的夹角为 60°，折射角为 30°，所以折射率为根号三',
    (show) => {
      const x = 174,
        y = 78
      return (
        boundary(x, y) +
        arrow(...xy(x, y, 122, 210), x, y, rust, 2.6, 9) +
        arrow(x, y, ...xy(x, y, 80, 60), teal, 2.6, 9) +
        arc(x, y, 53, 180, 210, rust, 1.8) +
        arc(x, y, 39, 60, 90, teal, 1.8) +
        t(96, 67, '30°', rust, 14) +
        t(190, 137, '30°', teal, 13) +
        (show
          ? arc(x, y, 34, 210, 270, blue, 2.5) +
            t(149, 34, '60°', blue) +
            t(95, 111, '入射角', blue, 14) +
            t(95, 133, '90° − 30°', ink, 13)
          : '') +
        proof(show, '先区分光线与界面的夹角和入射角', 'n = sin 60° ÷ sin 30° = √3')
      )
    }
  )
  read(
    'PS131b',
    '圆心在入射点，光线在圆上的两点到法线的垂直距离为 4.5 和 3.0 厘米',
    '同圆半径消去后，折射率为两条垂距之比，即 1.50',
    (show) => {
      const x = 150,
        y = 76,
        R = 65,
        a = x - 54,
        b = y - sqrt(R * R - 54 * 54),
        c = x + 36,
        d = y + sqrt(R * R - 36 * 36)
      return (
        boundary(x, y) +
        o(x, y, R, 'none', edge, 1.5) +
        arrow(a - 20, b - ((y - b) * 20) / 54, x, y, rust, 2.5) +
        arrow(x, y, c + 7, d + ((d - y) * 7) / 36, teal, 2.5) +
        dot(a, b, 3.6, brick) +
        dot(c, d, 3.6, teal) +
        l(a, b, x, b, brick, 2.4) +
        l(x, d, c, d, teal, 2.4) +
        (show
          ? p(`M${x - 9} ${b}v9h9M${x + 9} ${d}v-9h-9`, gray, 1.2) +
            label(122, b - 6, 'R sin i', brick, 13) +
            label(227, d + 5, 'R sin r', pine, 13) +
            arc(x, y, 24, 214.0, 270, rust) +
            arc(x, y, 32, 56.4, 90, teal) +
            t(50, 117, '同半径 R', blue, 13)
          : label(122, b - 6, '4.5 cm', brick, 13) + label(227, d + 5, '3.0 cm', teal, 13)) +
        proof(show, '比较交点到法线的距离，圆心位于入射点', 'n = sin i / sin r = 4.5 / 3.0 = 1.50')
      )
    }
  )
  read(
    'PS132a',
    '光从纤芯射向包层，入射角正弦为 0.90，折射率之比为 5 比 4',
    '临界角正弦为 0.80，入射角更大，发生全反射',
    (show) => {
      const x = 176,
        y = 47,
        dx = 135,
        dy = 150 * sqrt(1 - 0.9 ** 2)
      return (
        r(0, 7, 360, 137, '#c1dfe6') +
        r(0, y, 360, 74, '#edf8fb') +
        l(0, y, 360, y, blue) +
        l(0, 121, 360, 121, blue) +
        rep(2, (j) => r(0, 10 + 129 * j, 360, 4, white)) +
        t(48, 34, '包层', blue) +
        t(48, 67, '纤芯', ink) +
        dash(x, 9, x, 120, edge) +
        arrow(x - dx, y + dy, x, y, brick, 2.7) +
        arc(x, y, 40, 90, 154.16, brick, 1.7) +
        label(140, 103, 'i', rust) +
        t(258, 30, show ? 'sin C = 4/5' : '折射率比 5 ∶ 4', blue, 13) +
        (show
          ? arrow(x, y, x + dx, y + dy, teal, 2.6) +
            arc(x, y, 40, 25.84, 90, teal, 1.7) +
            label(224, 103, 'i', teal)
          : label(260, 90, 'sin i = 0.90', brick)) +
        proof(show, '光从折射率较大的纤芯射向包层', 'sin i = 0.90 ＞ 0.80，发生全反射')
      )
    }
  )
  function fringe(x, y, w, h, period, n) {
    const stripe = (j) =>
      tint(
        0.05 + 0.055 * j,
        r(-period * (0.47 - 0.05 * j), 5, period * (0.94 - 0.1 * j), h - 10, j > 5 ? sun : orange)
      )
    return g(
      x,
      y,
      panel(0, 0, w, h, 'slate') +
        r(4, 4, w - 8, h - 8, '#282435') +
        rep(n, (k) => g(w / 2 + (k - (n - 1) / 2) * period, 0, rep(8, stripe)))
    )
  }
  read(
    'PS133a',
    '屏上从第 1 条亮纹中心到第 6 条亮纹中心量得 12 毫米',
    '六条亮纹之间有五个间距，每一间距为 2.4 毫米，波长为 600 纳米',
    (show) => {
      return (
        fringe(11, 43, 338, 60, 54, 6) +
        dim(45, 27, 315, 27, gray) +
        dash(45, 26, 45, 69, ivory) +
        dash(315, 26, 315, 69, ivory) +
        label(180, 32, '12 mm') +
        (show
          ? rep(
              5,
              (j) => dim(45 + j * 54, 112, 99 + j * 54, 112, teal) + t(72 + j * 54, 131, j + 1 + '', teal, 13)
            ) + t(180, 149, 'Δx = 12 ÷ 5 = 2.4 mm', ink, 13)
          : rep(6, (j) => t(45 + 54 * j, 125, j + 1 + '', ink)) +
            t(180, 147, '缝距 0.25 mm，屏距 1.0 m', blue, 13)) +
        proof(show, '从第一条亮纹到第六条，数一数有几个间距', 'λ = dΔx / L = 6.0 × 10⁻⁷ m = 600 nm')
      )
    }
  )

  function single(x, y, w) {
    const intensity = (z) => {
      const a = ((z - 76) * 2 * PI) / w
      return abs(a) < 0.0001 ? 1 : (sin(a) / a) ** 2
    }
    return g(
      x,
      y,
      panel(0, 0, 152, 55, 'slate') +
        r(4, 4, 144, 47, '#171f2c') +
        rep(72, (j) => tint(intensity(5 + 2 * j) ** 0.58, r(4 + 2 * j, 5, 2.15, 45, '#ff8f51'))) +
        dim(76 - w / 2, 65, 76 + w / 2, 65, edge)
    )
  }
  read(
    'PS133b',
    '同一激光照射单缝，缝宽从 a 减半，屏距不变',
    '中央亮纹以两侧第一暗纹为边界，缝宽减半时中央亮纹近似变为两倍宽',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 94 + 172 * j,
            gap = j ? 8 : 16
          return (
            strip(x - 60, 15, 60 - gap, 10) +
            strip(x + gap, 15, 60 - gap, 10) +
            label(x, 41, j ? 'a/2' : 'a', blue, 13) +
            (show || !j
              ? single(x - 76, 53, j ? 88 : 44) + t(x, 141, j ? '约 2w' : 'w', j ? teal : edge)
              : face(x - 73, 53, 146, 55) + t(x, 87, '？', edge, 19))
          )
        }) +
        split(180, 8, 132) +
        proof(show, '固定屏距和波长，观察中央亮纹的宽度', '小角度下 w ≈ 2Lλ/a，缝越窄，中央越宽')
      )
    }
  )
  read(
    'PS133c',
    '两片偏振片的透光轴最初互相垂直，第一片旋转 90 度',
    '第一片旋转后两轴平行，透过光从最暗变为最亮',
    (show) => {
      const polar = (x, angle) =>
        g(
          x,
          74,
          o(0, 0, 42, '#315368', ink, 2) +
            o(0, 0, 36, ice, sea, 2) +
            rep(9, (i) => {
              const a = (i - 4) * 7,
                b = sqrt(33 ** 2 - a * a)
              return l(a, -b, a, b, '#94bec8', 2)
            }) +
            arrow(0, -27, 0, 27, teal, 2.7, 8, '', true),
          angle
        )
      return (
        polar(66, show ? 90 : 0) +
        polar(187, 90) +
        arrow(116, 74, 138, 74, edge) +
        arcArrow(66, 74, 51, -124, -34, rust, 2.3) +
        t(140, 34, '90°', brick) +
        t(66, 140, '第一片', ink, 13) +
        t(187, 140, '第二片', ink, 13) +
        face(260, 36, 76, 76, 'slate', show ? sun : ivory) +
        (show
          ? o(298, 74, 23, '#fff6be') + t(298, 141, '最亮', teal, 13)
          : t(298, 80, '？', ink, 20) + t(298, 141, '透光变化', edge, 13)) +
        proof(show, '箭头标出两片偏振片各自的透光轴', '两轴从垂直转为平行，透射光由暗变到最亮')
      )
    }
  )
  read(
    'PS134a',
    '同一束激光分成两束，沿不同路径返回，经分光镜叠加',
    '两束光频率相同，相位差稳定，才能持续形成明暗相间的条纹',
    (show) => {
      const x = 116,
        y = 87
      return (
        face(9, 69, 53, 36, 'slate', warm) +
        r(62, 79, 9, 16, edge) +
        t(36, 92, '激光', brick, 13) +
        arrow(71, y, x, y, rust) +
        strip(90, 9, 52, 9) +
        strip(215, 59, 9, 56) +
        arrow(x - 2, y, x - 2, 18, teal) +
        arrow(x + 2, 18, x + 2, y, teal) +
        arrow(x, y - 2, 215, y - 2, brick) +
        arrow(215, y + 2, x, y + 2, brick) +
        l(100, 103, 132, 71, blue, 4) +
        arrow(x, y, x, 134, blue) +
        strip(85, 134, 62, 9, 'slate') +
        t(69, 52, '分光镜', blue, 13) +
        dash(90, 57, 110, 90, blue) +
        t(276, 28, '观察屏上', edge, 13) +
        fringe(237, 41, 111, 63, 14, 7) +
        (show
          ? label(269, 133, '相位差稳定', teal) +
            rep(2, (j) => arc(116, 92, 20 + j * 11, 65, 115, orange, 2.2))
          : label(269, 133, '稳定条纹', ink)) +
        proof(show, '同一束激光分为两路，再叠加到观察屏上', '条纹位置稳定，说明两束光的相干性好')
      )
    }
  )
})()
;
// guide-sketch-induction.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    pine,
    teal,
    mint,
    ice,
    blue,
    brick,
    rust,
    sun,
    rep,
    p,
    l,
    o,
    g,
    f,
    tint,
    r,
    dot,
    t,
    label,
    tag,
    dash,
    arrow,
    dim,
    xy,
    arc,
    arcArrow,
    ball,
    panel,
    split,
  } = islandInk
  const { coast, rail, wheel } = inkMachines
  const { screw, face, pad } = benchInk
  const { strip } = inkLab

  const { cos } = Math
  const { read, proof, route, plot, velocity } = studyInk

  const { link, joint, galv, res, source, knife, lamp } = inkCircuit

  const { tower, rotor, turbine, flux, charge } = inkStation

  function field(x, y, n, m, dx, dy, into = true) {
    return rep(m, (i) => rep(n, (j) => flux(x + dx * j, y + dy * i, into, 5)))
  }
  read(
    'PS211a',
    '导线中电流向右，磁场垂直纸面向里',
    '左手定则中四指沿电流方向，拇指向上，表示安培力方向',
    (show) => {
      return (
        pad(7, 6, 346, 140) +
        field(31, 29, 8, 2, 42, 92) +
        strip(31, 76, 297, 12, 'sand') +
        velocity(75, 67, 82, '电流 I') +
        (show
          ? arrow(185, 81, 185, 17, rust, 3, 10) +
            label(202, 45, 'F', rust) +
            label(263, 58, '垂直于 I 和 B', pine, 13)
          : label(263, 58, '磁场向里', blue, 14)) +
        proof(show, '× 表示磁场垂直纸面向里', '左手四指沿电流向右，拇指指向纸面内的上方')
      )
    }
  )
  read(
    'PS211b',
    '导轨向右上方倾斜 37°，棒受到水平向右 10 牛的安培力',
    '沿坡分量为 8 牛，垂直斜面分量为 6 牛且压向导轨',
    (show) => {
      const x = 127,
        y = 84
      return (
        f('M65 140L214 28V140Z', '#d4e8dc') +
        l(15, 140, 333, 140, edge, 2) +
        g(65, 140, rail(0, 0, 186, 9), -36.87) +
        arrow(x, y, x + 110, y, brick, 3) +
        arc(x, y, 49, -36.87, 0, brick) +
        label(x + 62, y - 13, '37°', brick, 13) +
        label(268, 86, '10 N', brick) +
        (show
          ? arrow(x, y, x + 70.4, y - 52.8, teal, 2.7) +
            arrow(x, y, x + 39.6, y + 52.8, blue, 2.5) +
            dash(x + 70.4, y - 52.8, x + 110, y, teal) +
            dash(x + 39.6, y + 52.8, x + 110, y, blue) +
            label(151, 39, '8 N', teal) +
            label(131, 123, '6 N', blue)
          : t(72, 39, '导轨侧视', edge, 13)) +
        ball(x, y, 9, 'ochre') +
        proof(show, '安培力是水平的，求沿斜面向上的分量', '沿斜面分力为 10 cos 37° = 8 N')
      )
    }
  )
  read(
    'PS212a',
    '电子水平向右进入垂直纸面向里的匀强磁场',
    '负电荷受力向下，洛伦兹力与速度垂直，不做功',
    (show) => {
      return (
        pad(7, 6, 346, 140) +
        field(35, 27, 8, 2, 41, 97) +
        (show
          ? arc(124, 139, 73, -90, -19, blue, 2, '4 4') +
            arrow(124, 77, 124, 115, rust, 2.7) +
            label(106, 108, 'F', brick) +
            label(264, 78, '力垂直于 v', brick, 13) +
            label(264, 101, '不做功', pine, 13)
          : label(72, 72, '电子', blue) + label(278, 69, 'B 向里', blue)) +
        charge(124, 66, true) +
        velocity(140, 66, 68, 'v') +
        proof(show, '左手定则先判正电荷，再注意电子的电性', '电子受力向下，只改变运动方向，速率不变')
      )
    }
  )
  read(
    'PS212b',
    '同一速度选择器里，正离子直线通过，换成同向同速的负离子',
    '电荷变号，两力同时反向，合力仍为零，速度和方向都不变',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 94 + j * 173
          return (
            strip(x - 72, 16, 144, 8, 'clay') +
            strip(x - 72, 131, 144, 8, 'azure') +
            field(x - 54, 40, 2, 2, 108, 74) +
            arrow(x + 29, 34, x + 29, 117, edge, 1.3, 7, '3 3') +
            label(x + 45, 59, 'E', gray, 13) +
            (j && !show
              ? t(x - 10, 52, '？', blue, 17)
              : arrow(x, 66, x, 30, j ? rust : teal, 2.4) +
                arrow(x, 88, x, 124, j ? teal : rust, 2.4) +
                label(x - 16, 48, j ? '电' : '磁', j ? brick : teal, 13) +
                label(x - 16, 115, j ? '磁' : '电', j ? teal : brick, 13)) +
            charge(x, 77, !!j) +
            velocity(x + 12, 77, 51, '') +
            t(x - 62, 15, '+', brick, 14) +
            t(x - 60, 151, '−', blue, 14)
          )
        }) +
        split(180, 15, 124) +
        proof(show, '正离子恰好匀速直行，右图换成同速负离子', '两力同时反向，大小仍相等，负离子也匀速直行')
      )
    }
  )
  read(
    'PS213a',
    '同一粒子两次以 v 和 2v 垂直射入同一磁场',
    '半径与速率成正比，周长与速率同倍增大，周期不变',
    (show) => {
      return (
        rep(2, (j) => {
          const X = 83 + 168 * j,
            R = 28 * (j + 1)
          return (
            pad(9 + j * 172, 5, 166, 143) +
            field(X - 64, 31, 2, 2, 128, 93, false) +
            (show || !j
              ? o(X, 77, R, 'none', j ? blue : teal, 2) +
                dot(X, 77, 3, edge) +
                l(X, 77, X - R, 77, edge, 1.5) +
                label(X - 0.43 * R, 71, j ? '2r' : 'r', edge, 13) +
                charge(X, 77 - R, false) +
                velocity(X + 11, 77 - R, 25 * (j + 1), '', rust)
              : charge(X - 31, 77, false) +
                velocity(X - 18, 77, 50, '', rust) +
                t(X + 4, 114, '轨道？', edge, 13)) +
            label(X + (show && j ? 32 : 6), show && j ? 42 : 36, j ? '2v' : 'v', brick, 13)
          )
        }) + proof(show, '速率翻倍，比较半径和绕行一周的时间', 'r = mv/(|q|B) 加倍，T = 2πr/v 不变')
      )
    }
  )
  read(
    'PS213b',
    '粒子在磁场内经过短弧 AB，弦长等于轨道半径',
    '把 A、B 连到圆心，得到等边三角形，圆心角为 60°，运动时间为周期的六分之一',
    (show) => {
      const x = 131,
        y = 135,
        R = 109,
        [a, b] = xy(x, y, R, -120),
        [c] = xy(x, y, R, -60)
      return (
        r(8, 8, 222, b - 8, ice) +
        field(25, 19, 6, 1, 37, 1) +
        arc(x, y, R, -120, -60, rust, 3) +
        l(a, b, c, b, teal, 2.2) +
        dot(a, b, 4, brick) +
        dot(c, b, 4, brick) +
        t(a - 15, b + 5, 'A', ink) +
        t(c + 15, b + 5, 'B', ink) +
        label(x, b + 17, 'r', teal) +
        (show
          ? l(x, y, a, b, blue, 2) +
            l(x, y, c, b, blue, 2) +
            arc(x, y, 36, -120, -60, blue, 2) +
            dot(x, y, 3, blue) +
            label(x, 88, '60°', blue) +
            label(88, 99, 'r') +
            label(173, 99, 'r') +
            label(x + 17, y + 7, 'O', blue) +
            t(281, 74, '三边相等', teal) +
            t(281, 107, '短弧为 60°', blue)
          : t(271, 59, 'AB = r', teal) +
            t(271, 94, '轨道半径 r', ink) +
            t(132, 113, '弧长小于半圆', edge, 13)) +
        proof(show, '入、出射点间的直线距离是弦长', '短弧的圆心角为 60°，t = 60°/360° × T = T/6')
      )
    }
  )
  read(
    'PS213c',
    '两离子从静止出发，经同一电压加速，甲轨道半径是乙的两倍',
    '先将加速电压与动能相联系，再消去速度，质量与半径平方成正比',
    (show) => {
      return (
        r(9, 9, 219, 113, ice) +
        field(24, 20, 4, 3, 58, 44, false) +
        l(9, 122, 228, 122, edge, 1.7) +
        rep(
          2,
          (j) =>
            arc(40 + (2 - j) * 42, 122, (2 - j) * 42, -180, 0, j ? teal : brick, 2.6) +
            dot(40 + (2 - j) * 84, 122, 4, j ? teal : brick)
        ) +
        arrow(40, 146, 40, 111, edge) +
        label(127, 31, '甲', brick) +
        label(95, 75, '乙', teal) +
        dim(40, 136, 208, 136, gray) +
        label(124, 141, '甲的直径', edge, 13) +
        (show
          ? t(290, 46, '|q|U = mv²/2', teal, 13) +
            t(290, 80, 'r = mv/(|q|B)', blue, 13) +
            t(290, 117, 'm ∝ r²', brick, 15)
          : t(285, 46, '等电荷量', edge) +
            t(288, 78, '同电压加速', edge, 13) +
            t(286, 114, 'r甲 = 2r乙', brick)) +
        proof(show, '设两离子均带正电，磁场垂直纸面向外', 'm = |q|B²r²/(2U)，甲的质量是乙的 4 倍')
      )
    }
  )

  read(
    'PS221a',
    '静止闭合铜环的磁场指向纸内并逐渐减弱',
    '感应磁场指向纸内以阻碍原磁通量减小，右手定则判断电流为顺时针',
    (show) => {
      const circle = (X, k) => {
        return (
          rep(2, (j) => o(X, 75, 49, 'none', j ? '#e79947' : '#6a3e2b', j ? 4 : 7)) +
          rep(3, (j) => rep(3, (i) => flux(X + 24 * (i - 1), 51 + 24 * j, true, k, blue)))
        )
      }
      return (
        pad(7, 6, 346, 141) +
        circle(78, 6) +
        circle(277, 3.2) +
        arrow(139, 72, 214, 72, edge) +
        label(176, 62, '逐渐减弱', blue, 13) +
        (show
          ? arcArrow(277, 75, 58, -139, -33, brick, 3) +
            arcArrow(277, 75, 58, 38, 148, brick, 3) +
            flux(277, 75, true, 9, brick) +
            t(176, 108, '感应场向里', brick, 13)
          : t(78, 143, '原磁场', blue, 13) + t(277, 143, '稍后', blue, 13)) +
        proof(show, '箭头表示先后顺序，× 表示磁场向里', '阻碍向里磁通量的减少，感应电流沿顺时针')
      )
    }
  )
  function rails(two = false) {
    return (
      pad(8, 7, 344, 138) +
      field(97, 46, 6, 2, 44, 62) +
      rep(2, (i) => strip(39, 28 + 87 * i, 281, 9, 'slate')) +
      (two ? '' : link('M46 33V120') + res(46, 76, '', 43, 'ochre', 90)) +
      rep(
        two ? 2 : 1,
        (i) => strip(i ? 77 : 200, 20, 15, 112, 'sand') + rep(2, (k) => screw(i ? 84 : 207, 32 + 87 * k))
      )
    )
  }
  read(
    'PS221b',
    '竖直磁场中一根棒在导轨上恒速向右滑动，外力功率 12 瓦',
    '棒的动能不变，外力做功克服电磁阻力，转化为回路的焦耳热',
    (show) => {
      return (
        rails() +
        velocity(218, 77, 89, '外力 12 W', brick) +
        (show
          ? velocity(197, 77, -89, '安培力') +
            label(124, 96, '动能不变', teal, 13) +
            rep(3, (j) => p('M' + (26 - 4 * (j % 2)) + ' ' + (55 + 19 * j) + 'l-5 5l5 6', rust, 2.2))
          : label(76, 78, 'R', edge) + label(142, 92, '匀速', teal)) +
        proof(show, '俯视导轨，忽略摩擦和其他能量损失', '1 秒内外力做功 12 × 1 = 12 J，全部转为热')
      )
    }
  )
  read(
    'PS222a',
    '50 匝线圈中，每匝磁通量从 0.030 韦伯单调减到 0.010 韦伯',
    '先算每匝通量改变量的绝对值，乘匝数，除以总电阻，得到 0.10 库仑',
    (show) => {
      return (
        pad(9, 8, 127, 135) +
        rep(5, (j) => o(65 + 5 * j, 68, 39, 'none', j % 2 ? rust : '#e7a04a', 2.5)) +
        field(64, 57, 2, 2, 23, 23) +
        t(72, 131, '50 匝', edge, 13) +
        route(
          [
            ['初始', '0.030 Wb', blue],
            ['0.20 s 后', '0.010 Wb', blue],
            show ? ['变化量大小', '0.020 Wb', teal] : ['总电阻', '10 Ω', brick],
          ],
          147,
          15,
          205,
          42
        ) +
        proof(show, '线圈忽略自感，求这一段时间流过的电荷量', 'q = N|ΔΦ|/R = 50 × 0.020 ÷ 10 = 0.10 C')
      )
    }
  )
  read(
    'PS222b',
    '外力 1 牛维持棒匀速切割，磁场 1 特斯拉，有效长度 0.5 米，总电阻 2 欧',
    '安培力与外力平衡，把动生电动势和欧姆定律依次代入解出速度',
    (show) => {
      return (
        rails() +
        velocity(218, 76, 91, '外力 1 N', brick) +
        label(24, 79, '2 Ω', edge, 13) +
        (show
          ? velocity(195, 76, -91, '安培力 1 N') +
            label(132, 96, 'I = F/(BL) = 2 A', teal, 13) +
            label(265, 96, 'E = 4 V', brick, 13)
          : dim(162, 33, 162, 120, gray) +
            label(162, 81, '0.5 m', ink, 13) +
            label(97, 81, 'B = 1 T', blue, 13)) +
        proof(show, '棒垂直导轨，外力和安培力平衡', '由 E = BLv，得 v = 4 ÷ (1 × 0.5) = 8 m/s')
      )
    }
  )
  read(
    'PS222c',
    '水平导轨上两根等质量导体棒，前棒初速 4 米每秒，后棒静止',
    '两棒最后趋于共速 2 米每秒，动能从 8 焦减至 4 焦，减少量为回路总热量',
    (show) => {
      return (
        rails(true) +
        (show
          ? velocity(96, 78, 55, '2 m/s') +
            velocity(219, 78, 55, '2 m/s') +
            label(149, 98, '相对速度趋零', teal, 13)
          : label(122, 82, '静止', ink, 13) + velocity(219, 78, 110, '4 m/s')) +
        proof(show, '两棒质量均为 1 kg，间距起初增大', 'Q = 初动能 − 末动能 = 8 − 4 = 4 J')
      )
    }
  )

  function coil(x, y, n, side = 0) {
    return g(
      x,
      y,
      rep(n, (j) => arc((j * 2 + 1) * 8, 0, 8, -180, 0, brick, 2.7)),
      side
    )
  }
  read(
    'PS223a',
    '线圈和灯泡并联，稳定通电后断开电源开关',
    '线圈支路的电流先保持原方向并逐渐减小，经过灯泡返回',
    (show) => {
      return (
        pad(8, 6, 344, 140) +
        link('M139 31H53V131H308V31H237M155 31H202M53 81H140M220 81H308') +
        source(147, 31, true, 0, false) +
        label(125, 24, '+', brick) +
        knife(202, 31, !show) +
        joint(53, 81) +
        joint(308, 81) +
        coil(140, 81, 5) +
        lamp(180, 131, true, 14) +
        arrow(73, 81, 119, 81, teal) +
        label(96, 69, '线圈', teal, 13) +
        arrow(show ? 277 : 230, 131, show ? 230 : 277, 131, show ? rust : teal) +
        label(253, 119, '灯泡', edge, 13) +
        (show ? label(180, 57, '保持原方向', teal, 13) : label(180, 57, '稳定通电时', edge, 13)) +
        proof(show, '切断电源后，线圈和灯泡仍然组成闭合回路', '线圈支路电流先续流，灯泡中的电流反向')
      )
    }
  )
  read(
    'PS223b',
    '交流磁场中，实心铁芯与多层绝缘硅钢片的截面对比',
    '薄片使大涡流无法跨片闭合，铁芯中的涡流损耗减少',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 18 + 172 * j
          return (
            (j ? rep(7, (k) => strip(x, 12 + 15 * k, 151, 12)) : panel(x, 12, 151, 102, 'slate')) +
            (show
              ? j
                ? rep(6, (k) => {
                    const y = 18 + k * 15
                    return (
                      p(`M${x + 32} ${y - 3}h83q10 3 0 6h-83q-10 -3 0 -6Z`, sun, 1.7) +
                      arrow(x + 47, y - 3, x + 69, y - 3, sun, 2, 5)
                    )
                  })
                : rep(
                    2,
                    (k) =>
                      o(x + 76, 63, 27 + k * 16, 'none', sun, 2.3) +
                      arcArrow(x + 76, 63, 27 + k * 16, -134, -39, sun, 2.4)
                  )
              : '') +
            label(x + 75, 138, j ? '绝缘薄片叠成' : '实心铁芯', ink, 13)
          )
        }) + proof(show, '从铁芯截面看导电路径，交变磁场穿过截面', '大环流被分隔，涡流减弱，铁芯发热减少')
      )
    }
  )
  read(
    'PS224a',
    '发电机线圈从中性面转过直角，沿转轴观察',
    '线圈平面转到与磁场平行时，磁通量为零，变化率的绝对值最大',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 94 + j * 172
          return (
            pad(x - 80, 7, 158, 107) +
            rep(3, (k) => arrow(x - 62, 28 + k * 33, x + 62, 28 + k * 33, blue, 1.75)) +
            g(x, 60, strip(-6, -44, 12, 88, 'sand'), j ? 90 : 0) +
            wheel(x, 60, 7) +
            label(x - 57, 49, 'B', blue, 13) +
            (show
              ? label(x, 137, j ? 'Φ = 0，|e| 最大' : '|Φ| 最大，e = 0', j ? brick : pine, 13)
              : t(x, 137, j ? '转过 90°' : '中性面', edge))
          )
        }) +
        arcArrow(180, 61, 24, -154, -38, teal, 2.2) +
        proof(show, '沿转轴看线圈，棕色线段表示线圈平面', '电动势取决于磁通量变化的快慢')
      )
    }
  )
  read(
    'PS224b',
    '矩形脉冲电流在前四分之一周期为 4 安，其余时间为零',
    '同电阻上，二次方的平均值为 4 平方安，开方得有效值 2 安',
    (show) => {
      return (
        plot(45, 119, 264, 82, 't', show ? 'i² / A²' : 'i / A') +
        (show
          ? r(45, 37, 66, 82, '#ffd6a8') +
            tint(0.57, r(45, 98.5, 264, 20.5, mint)) +
            dash(45, 98.5, 309, 98.5, teal, 2.2) +
            label(224, 88, '等面积', teal) +
            t(28, 104, '4', teal, 13)
          : '') +
        p('M45 119V37H111V119H309', rust, 2.7) +
        t(26, 42, show ? '16' : '4', brick) +
        t(31, 138, 'O', edge, 13) +
        t(111, 139, 'T/4', edge, 13) +
        t(309, 139, 'T', edge, 13) +
        proof(show, '比较相同电阻在一个周期内产生的热量', 'I² = 4² × 1/4 = 4 A²，I = 2 A')
      )
    }
  )
  read(
    'PS225a',
    '理想变压器接恒压交流电源，副线圈负载电阻减半',
    '副电压不变，负载电流加倍，输出功率和原线圈电流也加倍',
    (show) => {
      return (
        pad(8, 6, 344, 140) +
        link('M139 36H50V120H139V116M224 52H309V104H224V100') +
        coil(139, 36, 5, 90) +
        coil(224, 100, 3, -90) +
        strip(172, 18, 8, 118) +
        strip(186, 18, 8, 118) +
        galv(50, 78, '∼', 17) +
        res(309, 78, '', 43, 'ochre', 90) +
        label(103, 71, show ? 'I₁ × 2' : 'I₁？', teal, 13) +
        label(100, 96, '恒压', edge, 13) +
        label(266, 80, 'R/2', brick) +
        (show ? label(265, 38, 'I₂ × 2', brick, 14) + label(265, 128, 'U₂ 不变', blue, 13) : '') +
        proof(show, '原、副线圈的匝数均保持不变', '负载功率加倍，原电压恒定，原电流也加倍')
      )
    }
  )

  read(
    'PS225b',
    '同样的输送功率和线路电阻，输电电压由 10 千伏提高到 50 千伏',
    '输电电流减为五分之一，按电流平方求出输电线的发热功率减为二十五分之一',
    (show) => {
      return (
        coast(141) +
        tower(46, 119, 0.94) +
        tower(313, 119, 0.94) +
        rep(2, (i) => p(`M46 ${52 + 16 * i}Q180 ${85 + 16 * i} 313 ${52 + 16 * i}`, gray, 1.8)) +
        label(181, 26, '10 kV  →  50 kV', blue, 15) +
        (show
          ? velocity(95, 50, 168, '', teal) +
            label(181, 57, '电流变为 1/5', teal, 13) +
            tag(181, 111, 'P损 = I²R线', brick, 14, 133, ivory)
          : label(180, 105, '输送功率不变', pine, 14)) +
        proof(show, '先求输电电流，再算导线上损耗的功率', '输电电压变为 5 倍，线损变为 (1/5)² = 1/25')
      )
    }
  )
  read(
    'PS226a',
    '风力机机械输入功率为 5.0 千瓦，发电机向负载输出 4.5 千瓦',
    '输出对应输入功率中有用的 90%，剩余 0.5 千瓦为发电机损耗',
    (show) => {
      return (
        coast(128) +
        turbine(48, 119, 0.89) +
        face(156, 29, 63, 58, 'slate', ivory) +
        rotor(187, 58, 23, 'ochre', 6, 12) +
        lamp(318, 58, true, 19) +
        velocity(82, 58, 65, '5.0 kW') +
        velocity(227, 58, 67, '4.5 kW', blue) +
        (show
          ? arrow(188, 91, 188, 124, brick, 2.4) + label(241, 118, '损耗 0.5 kW', brick, 13)
          : label(108, 89, '转轴输入', edge, 13) + label(267, 89, '电能输出', blue, 13)) +
        proof(show, '看清功率传递方向，再选分子和分母', '发电机效率 η = 4.5 ÷ 5.0 = 90%')
      )
    }
  )
})()
;
// guide-sketch-signals.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    pine,
    teal,
    ice,
    blue,
    brick,
    rust,
    sun,
    plum,
    rep,
    p,
    l,
    o,
    g,
    f,
    r,
    dot,
    t,
    label,
    dash,
    arrow,
    dim,
    curve,
    xy,
    arc,
    arcArrow,
    panel,
    split,
  } = islandInk
  const { coast, pier, wheel } = inkMachines
  const { face, meter, pad } = benchInk
  const { strip } = inkLab

  const { PI, sin, min } = Math
  const { read, proof, plot, velocity } = studyInk

  const { link, joint, galv, res, source } = inkCircuit

  const { tower, flux } = inkStation

  read(
    'PS231a',
    '闭合线圈静止不动，穿过线圈并朝纸内的磁场随时间增强',
    '变化磁场在周围激发电场，感应电场使电荷定向运动',
    (show) => {
      return (
        pad(8, 7, 344, 140) +
        rep(2, (i) => o(100, 77, 52, 'none', i ? '#e59842' : edge, i ? 4 : 7)) +
        rep(3, (j) => rep(3, (k) => flux(76 + j * 24, 53 + k * 24, true, 5))) +
        (show
          ? rep(3, (j) => arcArrow(100, 77, 64, j * 120 + 19, j * 120 - 80, teal, 2.5)) +
            label(258, 45, '产生环形电场', teal) +
            label(259, 83, '电场力做功') +
            label(260, 120, '推动电荷定向运动', pine, 13)
          : label(252, 54, '线圈静止', ink) +
            label(255, 88, '磁场向里', blue) +
            label(257, 116, '正在增强', blue)) +
        proof(show, '闭合线圈没有运动，电荷为何定向移动？', '磁场随时间变化，激发感应电场')
      )
    }
  )
  function oscillation(x, phase) {
    return g(
      x,
      0,
      link('M-41 58V32H40V47M-41 76V104H40V87') +
        rep(4, (j) => arc(40, 52 + j * 10, 5, -90, 90, brick, 2.25)) +
        rep(2, (j) => strip(-56, 54 + j * 18, 30, 6, 'slate')) +
        (phase === 1
          ? arrow(-13, 32, 21, 32, teal) + arrow(20, 104, -15, 104, teal) + t(0, 71, 'I 最大', teal, 13)
          : rep(2, (j) =>
              t(
                -13,
                56 + j * 28,
                Boolean(j) === Boolean(phase) ? '+' : '−',
                Boolean(j) === Boolean(phase) ? brick : blue,
                16
              )
            ) + t(17, 70, 'I = 0', ink, 13)) +
        t(0, 132, ['起点', 'T/4', 'T/2'][phase], edge, 13)
    )
  }
  read(
    'PS232a',
    '理想 LC 回路起初电容器充满电，求半个周期后的状态',
    '四分之一周期时电流最大，半个周期时充电极性反转，电流归零',
    (show) => {
      return (
        oscillation(69, 0) +
        (show
          ? oscillation(184, 1) + oscillation(299, 2) + split(125, 16, 120) + split(240, 16, 120)
          : arrow(131, 67, 198, 67, teal) +
            t(164, 50, 'T/2', teal) +
            face(216, 23, 118, 89) +
            t(275, 60, '极板电性？') +
            t(275, 90, '电流大小？')) +
        proof(show, '电容器电荷量起初最大，线圈电流为零', '放电后反向充满，两板极性互换，电流为零')
      )
    }
  )
  read(
    'PS233a',
    '理想收音机选台电路，固定电感，调节电容使接收频率加倍',
    '频率与电容平方根成反比。频率加倍时电容变为原来的四分之一',
    (show) => {
      return (
        face(15, 21, 142, 112, 'sand', '#e9d7ab') +
        meter(23, 29, 126, '调谐频率', 'f → 2f', 'ochre') +
        rep(6, (i) => r(31, 89 + i * 5, 67, 3, edge)) +
        wheel(124, 104, 17, 'slate') +
        l(124, 102, 130, 94, ivory, 2) +
        link('M220 66V39H302V54M220 81V112H302V94') +
        strip(202, 63, 36, 6) +
        strip(202, 78, 36, 6) +
        arrow(199, 96, 241, 51, rust) +
        rep(4, (j) => arc(302, 59 + j * 10, 5, -90, 90, teal, 2.3)) +
        label(323, 78, 'L', teal) +
        label(190, 79, 'C', brick) +
        t(260, 135, show ? 'C′ = C/4' : 'L 保持不变', blue, 13) +
        proof(show, '保持电感不变，调节可变电容器', 'f = 1/(2π√(LC))，频率加倍，电容减为 1/4')
      )
    }
  )
  read(
    'PS233b',
    '雷达发出脉冲，静止目标反射，接收时距发射 40 微秒',
    '一次回波往返两程，单程用时 20 微秒，距离 6 千米',
    (show) => {
      return (
        coast(144) +
        tower(47, 131, 0.85) +
        pier(263, 117, 97, 24) +
        panel(284, 43, 52, 74, 'slate') +
        rep(3, (i) => rep(2, (j) => r(292 + j * 20, 54 + 21 * i, 14, 12, ice))) +
        velocity(77, 53, 196, show ? '20 μs' : '发射') +
        velocity(273, 91, -196, show ? '20 μs' : '回波', blue) +
        dim(47, 138, 284, 138, edge) +
        label(171, 143, show ? '6.0 km' : '单程距离', pine, 13) +
        proof(show, '发射到接收共 40 μs，计时包含往和返', 'd = ct/2 = 3.0 × 10⁸ × 20 × 10⁻⁶ m = 6.0 km')
      )
    }
  )
  read(
    'PS234a',
    '对比紫外线、红光和红外线的单个光子能量',
    '真空中紫外线的波长最短、频率最高，单个光子的能量最大',
    (show) => {
      return (
        rep(3, (j) => {
          const y = 32 + j * 42,
            c = [brick, rust, plum][j]
          return (
            t(48, y + 5, ['红外线', '红光', '紫外线'][j], c) +
            dash(91, y, 267, y, light) +
            (show
              ? curve((x) => [91 + x * 172, y - 13 * sin((2 + j * j) * 2 * PI * x)], 0, 1, c, 2.1, 131) +
                t(311, y + 5, ['低', '居中', '最高'][j], c, 13)
              : panel(96, y - 15, 158, 30, ['ochre', 'clay', 'iris'][j]) +
                label(175, y + 5, ['遥控发射管', '信号灯', '验钞灯'][j], ink, 13) +
                label(298, y + 4, 'E = ?', edge))
          )
        }) + proof(show, '色块用于区分波段，比较单个光子的能量', '同一段距离内，波长越短，光子能量 hc/λ 越大')
      )
    }
  )

  read(
    'PS241a',
    '压力传感器在无载和十牛时的电压为 0.20 伏和 1.20 伏，读 0.70 伏对应的力',
    '线性标定，扣去零点电压后为满量程增量的一半，所以为五牛',
    (show) => {
      return (
        plot(66, 126, 217, 92, '', 'U / V') +
        t(321, 140, 'F / N', edge, 13) +
        l(66, 111, 276, 36, teal, 2.8) +
        rep(
          2,
          (i) =>
            dot(66 + i * 210, 111 - i * 75, 4, teal) + label(38, 115 - 75 * i, i ? '1.20' : '0.20', teal, 13)
        ) +
        dash(66, 36, 276, 36) +
        dash(276, 36, 276, 126) +
        t(276, 143, '10', edge, 13) +
        t(59, 143, 'O', edge, 13) +
        label(38, 78, '0.70', brick, 13) +
        (show
          ? dash(66, 73.5, 171, 73.5, rust, 2) +
            dash(171, 73.5, 171, 126, rust, 2) +
            dot(171, 73.5, 4, rust) +
            t(171, 143, '5', brick, 13) +
            label(220, 109, '0.10 V/N', teal, 13)
          : label(212, 106, '输出与压力成线性关系', edge, 13)) +
        proof(show, '压力为零时也有电压，注意纵轴截距', 'F = (0.70 − 0.20) ÷ 0.10 = 5 N')
      )
    }
  )
  function divider(photo, show) {
    const x = photo ? 252 : 108,
      a = x - 47,
      b = x + 47
    return (
      pad(8, 6, 344, 140) +
      link('M112 33H41V84H320V33H128') +
      source(120, 33, true) +
      res(108, 84, photo ? '定值电阻' : '2 kΩ', 55, 'slate') +
      res(252, 84, '', 55, 'ochre') +
      (photo
        ? link(`M${a} 84V126H${b}V84`) +
          joint(a, 84) +
          joint(b, 84) +
          galv(x, 126, 'V', 14) +
          arrow(228, 46, 246, 71, rust) +
          arrow(244, 46, 262, 71, rust) +
          label(181, 26, '恒压', edge, 13) +
          label(106, 129, show ? '分压增大' : '固定阻值', teal, 13) +
          (show ? label(327, 130, '减小', brick, 13) : '')
        : l(238, 95, 266, 73, brick, 2) +
          l(266, 73, 274, 73, brick, 2) +
          label(252, 63, '热敏电阻', edge, 13) +
          label(176, 26, '6 V', edge) +
          dim(a, 126, b, 126, edge) +
          label(108, 131, '4 V', teal) +
          (show
            ? dim(205, 126, 299, 126, edge) + label(252, 131, '2 V', brick)
            : label(252, 131, '临界阻值？', brick, 13)))
    )
  }
  read(
    'PS242a',
    '光敏电阻与定值电阻串联，电压表跨接在光敏电阻两端',
    '光敏电阻阻值减小，电流增大，定值电阻分得更多的电压，电压表示数减小',
    (show) => {
      return (
        divider(true, show) +
        proof(show, '光照增强时，先看电压表接在哪两个端点', '总电压不变，定值电阻分压增大，光敏电阻分压减小')
      )
    }
  )
  read(
    'PS242b',
    '6 伏电源和两只串联电阻，定值电阻 2 千欧的分压恰好为 4 伏',
    '启动临界时热敏电阻分得 2 伏，电阻比等于电压比，所以热敏电阻最大为 1 千欧',
    (show) => {
      return (
        divider(false, show) +
        proof(show, '取刚好启动的临界状态，定值电阻分到 4 V', '热敏电阻最大值为 2 kΩ × (2/4) = 1 kΩ')
      )
    }
  )
  read(
    'PS243a',
    '转盘每圈有八个透光孔，传感器两秒记录八十个脉冲',
    '八个脉冲一圈，两秒十圈，转速为每分钟三百转',
    (show) => {
      return (
        pad(7, 7, 148, 140) +
        o(77, 77, 57, '#396d75', ink, 2.5) +
        o(77, 77, 49, '#6da5a3', light, 1.3) +
        rep(8, (j) => o(...xy(77, 77, 40, j * 45), 7, j ? ivory : sun, edge, 1.6)) +
        wheel(77, 77, 12) +
        arcArrow(77, 77, 65, -179, -81, teal, 2.5) +
        meter(174, 15, 162, show ? '2 秒内的转数' : '2 秒内的脉冲数', show ? '80 ÷ 8 = 10 圈' : '80') +
        p('M172 114' + rep(8, (j) => 'h5v-27h10v27h5'), blue, 1.9) +
        dim(172, 128, 332, 128, gray) +
        label(252, 142, show ? '8 个脉冲对应 1 圈' : '每孔 1 个脉冲', teal, 13) +
        proof(show, '一圈里，透光孔依次经过探头', '10 ÷ 2 = 5 r/s，换算为 300 r/min')
      )
    }
  )
})()
;
// guide-sketch-heat.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    pine,
    teal,
    mint,
    ice,
    blue,
    brick,
    rust,
    peach,
    honey,
    rep,
    p,
    l,
    o,
    g,
    tint,
    r,
    dot,
    t,
    label,
    tag,
    dash,
    arrow,
    dim,
    curve,
    xy,
    arcArrow,
    ball,
    panel,
    split,
  } = islandInk

  const { face, pad } = benchInk
  const { vessel, strip } = inkLab
  const { dropper, thermo } = benchChem
  const { cos, sin } = Math
  const { read, proof, route, plot, velocity } = studyInk

  const { rotor } = inkStation

  read(
    'PS311a',
    '稀油酸溶液在水面形成单分子油膜，测得面积 0.025 平方米',
    '从溶液体积求纯油酸体积并换成国际单位，体积除以面积即膜厚',
    (show) => {
      return (
        vessel(102, 119, 174, 70, 0.55, 'water', '', false) +
        rep(19, (j) => r(24 + j * 8.5, 74, 8.5, 6, j % 2 ? honey : peach)) +
        dropper(84, 55, 'ferric', 15, false) +
        dot(85, 65, 3, honey) +
        label(93, 140, '0.025 m²', blue) +
        (show
          ? dash(161, 75, 216, 44, gray) +
            dash(161, 80, 215, 99, gray) +
            face(210, 20, 136, 99, 'slate', ivory) +
            r(216, 93, 124, 21, ice) +
            rep(6, (i) => {
              const x = 230 + i * 16
              return p(`M${x} 85l-4 -8l6 -8l-5 -8l6 -8l-5 -8`, brick, 2) + ball(x, 87, 6, 'ochre')
            }) +
            dim(328, 45, 328, 93, edge) +
            t(328, 37, 'd', teal, 13) +
            t(266, 139, '5 × 10⁻¹¹ m³', brick)
          : route(
              [
                ['一滴', '0.050 mL', brick],
                ['油酸体积分数', '1/1000', teal],
              ],
              198,
              29,
              157,
              42
            )) +
        proof(show, '只有纯油酸的体积计入这层薄膜', 'd = V纯/S = 5 × 10⁻¹¹ ÷ 0.025 = 2 × 10⁻⁹ m')
      )
    }
  )
  read(
    'PS311b',
    '一摩尔气体充满容器，求每个气体分子平均占据的空间',
    '把总体积按分子数平均分配，包括分子间的空隙',
    (show) => {
      return (
        face(16, 15, 167, 120, 'slate', ice) +
        (show
          ? r(74, 57, 51, 36, '#ffe6b2') +
            rep(
              2,
              (j) =>
                dash(74 + 51 * j, 21, 74 + 51 * j, 130, teal) + dash(22, 57 + 36 * j, 177, 57 + 36 * j, teal)
            )
          : '') +
        rep(9, (k) =>
          ball(
            47 + 51 * (k % 3) + 8 * sin(k * 45),
            39 + 36 * Math.floor(k / 3) + 8 * cos(k * 17),
            6,
            k === 4 ? 'ochre' : 'azure'
          )
        ) +
        (show
          ? t(268, 48, '总体积 ÷ 总个数', teal, 13) +
            t(268, 83, '包含分子间', ink) +
            t(268, 107, '的空隙', ink)
          : t(265, 44, '1 mol 气体', teal) +
            t(265, 81, '2.4 × 10⁻² m³', ink) +
            t(265, 116, '约 6 × 10²³ 个', blue, 13)) +
        proof(show, '示意图只画出一部分分子', '每个分子平均占据的空间为 4 × 10⁻²⁶ m³')
      )
    }
  )
  read(
    'PS311c',
    '两个分子从平衡间距缓慢分开，到达更大的有限距离',
    '超过平衡距离后分子间作用力为引力，分子力做负功，势能上升',
    (show) => {
      if (!show)
        return (
          rep(2, (j) => {
            const y = 42 + j * 64
            return (
              ball(60, y, 15, 'azure') +
              ball(j ? 294 : 166, y, 15, 'ochre') +
              dim(76, y, j ? 278 : 150, y, edge) +
              label(j ? 173 : 112, y - 8, j ? 'r ＞ r₀' : 'r₀', teal) +
              (j ? '' : t(260, y + 5, '平衡间距', edge))
            )
          }) + proof(false, '把两个分子从平衡位置缓慢拉开', '')
        )
      const U = (q) => [31 + 82 * q, 70 - 53 * (q ** -12 - 2 * q ** -6)]
      return (
        plot(31, 135, 279, 98, 'r', 'Eₚ', 70) +
        curve(U, 0.875, 3.4, teal, 2.7, 184) +
        curve(U, 1, 1.65, brick, 3.2, 48) +
        dash(113, 70, 113, 123, gray) +
        dot(113, 123, 4, brick) +
        label(123, 57, 'r₀', edge, 13) +
        dot(...U(1.65), 4, brick) +
        arrow(123, 134, 164, 134, edge) +
        label(224, 55, '分子力做负功', brick, 13) +
        proof(true, '', '从势能最低点向右移，分子势能升高')
      )
    }
  )
  read(
    'PS312a',
    '显微镜下先每隔 30 秒记录同一微粒的位置，再把间隔缩短到 1 秒',
    '短时间间隔记录到更多方向改变，连线只是相邻观测位置间的位移',
    (show) => {
      const dots = [
        [27, 105],
        [39, 111],
        [45, 99],
        [34, 78],
        [48, 58],
        [67, 67],
        [52, 90],
        [68, 86],
        [85, 105],
        [107, 97],
        [127, 123],
        [142, 114],
        [133, 103],
        [149, 78],
        [165, 93],
        [178, 71],
        [170, 52],
        [157, 42],
        [165, 25],
        [190, 36],
        [205, 53],
        [229, 49],
        [214, 68],
        [207, 90],
        [215, 102],
        [236, 86],
        [254, 91],
        [272, 69],
        [286, 80],
        [296, 53],
        [321, 41],
      ]
      return (
        face(9, 7, 342, 140, 'slate', ice) +
        rep(33, (k) => o(26 + ((41 * k) % 310), 22 + ((79 * k) % 105), 1.8, '#79b1bf', 'none')) +
        dash(27, 105, 321, 41, gray, 1.8) +
        (show
          ? rep(30, (k) => l(...dots[k], ...dots[k + 1], teal, 1.65) + dot(...dots[k], 2.75, pine))
          : '') +
        ball(27, 105, 6) +
        ball(321, 41, 6) +
        label(44, 131, '0 s', brick, 13) +
        label(308, 28, '30 s', brick, 13) +
        (show ? label(268, 129, '每秒记录一次', pine, 13) : label(104, 40, '同一悬浮微粒', blue, 14)) +
        proof(show, '虚线只连接了两次记录的位置', '缩短时间间隔能观察到更多不规则移动')
      )
    }
  )
  read(
    'PS312b',
    '同种理想气体在密闭容器内升温，分子数不变',
    '升温后速率分布变宽，面积仍为一，平均平动动能随热力学温度升高',
    (show) => {
      const distribution = (j, z) => {
        const m = j ? 1.56 : 1
        return [33 + z * 59, 124 - (92 / m) * (z / m) ** 2 * Math.exp(1 - (z / m) ** 2)]
      }
      return (
        plot(33, 124, 282, 88, 'v', '概率密度') +
        curve((z) => distribution(0, z), 0, 4.78, blue, 2.5, 128) +
        label(156, 46, '升温前', blue, 13) +
        (show
          ? curve((z) => distribution(1, z), 0, 4.78, rust, 2.7, 128) +
            label(196, 81, '升温后', brick, 13) +
            label(263, 38, '面积相等', edge, 13)
          : thermo(262, 101, 80, 0.66) + arrow(292, 96, 292, 28, rust) + label(232, 73, '升温', brick, 13)) +
        proof(show, '横轴表示速率，曲线下的面积表示概率', '平均平动动能为 3kT/2，随温度升高而增大')
      )
    }
  )
  read(
    'PS313a',
    '纯固体有确定熔点，宏观导热性能在不同方向相同',
    '多晶体由取向各异的小晶粒组成，从整体看可以近似各向同性',
    (show) => {
      const grain = (x, y, angle, j) =>
        g(
          x,
          y,
          g(
            0,
            0,
            rep(9, (k) =>
              ball(((k % 3) - 1) * 15, (Math.floor(k / 3) - 1) * 15, 5, j % 2 ? 'jade' : 'azure')
            ),
            angle
          )
        )
      return (
        face(16, 10, 176, 131, 'slate', ice) +
        (show
          ? rep(6, (j) =>
              grain(46 + 57 * (j % 3), 44 + 61 * Math.floor(j / 3), [0, 28, 14, -37, -14, 39][j], j)
            ) +
            t(271, 58, '晶粒内部有序', teal, 13) +
            t(271, 92, '晶粒取向不同', blue, 13)
          : rep(4, (j) => arrow(104, 76, ...xy(104, 76, 50, j * 90), brick, 3)) +
            ball(104, 76, 10, 'ochre') +
            t(272, 51, '有固定熔点', edge) +
            t(272, 89, '各方向的', teal) +
            t(272, 113, '导热性相同', teal)) +
        proof(show, '哪种内部结构能同时解释这两种性质？', '多晶体的宏观性质可能接近各向同性')
      )
    }
  )

  read(
    'PS313b',
    '一块液晶屏前放置偏振片并旋转，透过的光明暗交替',
    '显示器出射光有明显偏振，透光轴与其偏振方向的夹角影响透光强度',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 93 + j * 174
          return (
            face(x - 68, 28, 136, 81, 'slate', j ? '#cee4e8' : '#fff8cd') +
            o(x, 68, 33, j ? '#2f4762' : '#ffdf98', ink, 3) +
            g(x, 68, arrow(0, 24, 0, -24, j ? ivory : teal, 2.5, 8, '', true), j * 90) +
            (show
              ? arrow(x - 51, 91, x - 51, 45, brick, 2.6, 8, '', true) +
                label(x, 21, j ? '方向垂直' : '方向平行', pine, 13)
              : arcArrow(x, 68, 44, -131, -41, blue)) +
            t(x, 133, j ? '变暗' : '变亮', j ? blue : brick, 13)
          )
        }) +
        split(180, 19, 120) +
        proof(show, '在液晶屏前旋转偏振片，明暗周期性变化', '红箭头表示液晶屏出射光的偏振方向')
      )
    }
  )
  read(
    'PS314a',
    '同材料等长圆丝受轴向拉力，粗丝的直径是细丝的两倍',
    '破断应力相同，最大拉力之比等于截面积之比，直径翻倍则面积变为四倍',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 38 + j * 71,
            R = 13 * (1 + j)
          return (
            strip(56, y - R, 136, 2 * R, 'slate') +
            arrow(55, y, 14, y, brick) +
            arrow(192, y, 233, y, brick) +
            o(291, y, R, j ? mint : ice, edge, 2.2) +
            (show
              ? label(291, y + 5, j ? '4S' : 'S', ink) + label(125, y + 5, j ? '4F' : 'F', teal)
              : dim(291 - R, y, 291 + R, y, edge) + label(337, y + 4, j ? '2d' : 'd', blue, 13))
          )
        }) + proof(show, '两根丝的破断应力相同，右侧是横截面', 'F最大 = σS，截面积 S = πd²/4，故为 4 倍')
      )
    }
  )
  read(
    'PS315a',
    '长 0.10 米的细杆支撑两侧均接触空气的肥皂膜',
    '肥皂膜两个表面沿杆长同向拉杆，合力为两倍表面张力系数乘以杆长',
    (show) => {
      return (
        r(26, 30, 143, 100, '#bdeae3') +
        rep(4, (j) => l(34 + 16 * j, 119, 90 + 16 * j, 38, j % 2 ? ivory : '#c4f7ce', 5)) +
        strip(17, 18, 179, 10) +
        strip(17, 125, 179, 10) +
        strip(17, 23, 10, 107) +
        strip(163, 17, 11, 121, 'sand') +
        dim(198, 24, 198, 130, gray) +
        label(98, 84, '肥皂膜', pine) +
        (show
          ? r(232, 63, 78, 24, ice) +
            r(232, 63, 78, 2, teal) +
            r(232, 85, 78, 2, teal) +
            ball(314, 75, 13, 'ochre') +
            arrow(311, 61, 237, 61, brick) +
            arrow(311, 89, 237, 89, brick) +
            t(271, 48, '上表面', brick, 13) +
            t(271, 112, '下表面', brick, 13) +
            t(281, 138, '沿杆方向看', edge, 13)
          : t(269, 47, '滑动细杆', edge, 13) +
            t(268, 81, 'L = 0.10 m', ink) +
            t(274, 119, 'γ = 0.030 N/m', blue, 13)) +
        proof(show, '肥皂膜与空气有几个接触面？', 'F = 2γL = 2 × 0.030 × 0.10 = 0.0060 N')
      )
    }
  )
  function gas(x, y, w, h, n = 9, hot = false) {
    return (
      r(x, y, w, h, hot ? '#fae9d9' : ice) +
      rep(n, (i) => {
        const a = x + 11 + (w - 22) * ((i % 3) * 0.36 + 0.13 + 0.13 * cos(i * 14)),
          b = y + 11 + (h - 22) * (Math.floor(i / 3) * 0.37 + 0.15 + 0.095 * sin(i * 25))
        return ball(a, b, 4.5, hot ? 'clay' : 'azure')
      })
    )
  }
  function piston(x, y, stops = false) {
    return (
      gas(x - 55, y + 14, 110, 124 - y) +
      strip(x - 64, 27, 10, 117) +
      strip(x + 54, 27, 10, 117) +
      strip(x - 64, 134, 128, 10) +
      (stops ? strip(x - 55, y + 14, 18, 7, 'ochre') + strip(x + 37, y + 14, 18, 7, 'ochre') : '') +
      strip(x - 54, y, 108, 14) +
      strip(x - 7, 15, 14, y - 13) +
      r(x - 53, y + 10, 106, 3, ink)
    )
  }
  read(
    'PS316a',
    '同一刚性密闭容器内，气体从 27 摄氏度升到 127 摄氏度',
    '物质的量和体积都不变，压强之比等于热力学温度之比',
    (show) => {
      return (
        rep(2, (i) => {
          const x = 78 + i * 196
          return (
            face(x - 57, 15, 115, 92) +
            gas(x - 51, 21, 103, 80, 9, i) +
            thermo(x + 47, 90, 60, i ? 0.84 : 0.3) +
            t(x, 135, show ? (i ? '400 K' : '300 K') : i ? '127 °C' : '27 °C', i ? brick : blue)
          )
        }) +
        arrow(146, 72, 208, 72, rust, 2.4) +
        label(177, 58, '加热', brick, 13) +
        proof(show, '同一个容器，气体体积和分子数都不变', 'p₂/p₁ = T₂/T₁ = 400/300 = 4/3')
      )
    }
  )
  read('PS316b', '定量气体，压强变为两倍，体积变为四分之三', '两状态的温度比等于 pV 之比，即 1.5', (show) => {
    return (
      plot(58, 122, 239, 84, 'V', 'p') +
      (show ? tint(0.55, r(58, 42, 150, 80, '#facb91')) + tint(0.52, r(58, 82, 200, 40, mint)) : '') +
      rep(2, (j) => {
        const x = 258 - j * 50,
          y = 82 - 40 * j
        return (
          dash(58, y, x, y, j ? brick : teal) +
          dash(x, y, x, 122, j ? brick : teal) +
          dot(x, y, 4, j ? brick : teal) +
          t(36, y + 5, j ? '2p₀' : 'p₀', j ? brick : teal, 13) +
          t(x, 141, j ? '0.75V₀' : 'V₀', j ? brick : teal, 13) +
          t(x + 14, y + 4, j ? '乙' : '甲', j ? brick : teal, 13)
        )
      }) +
      t(48, 138, 'O', edge, 13) +
      (show ? label(135, 68, '比较矩形面积', ink, 13) : '') +
      proof(show, '甲是初态，乙是末态，图中没有给出变化路径', 'T乙/T甲 = p乙V乙/(p甲V甲) = 2 × 0.75 = 1.5')
    )
  })
  read(
    'PS316c',
    '竖直气缸中活塞上方为大气，下方封有气体，活塞质量 2 千克，处于平衡',
    '向上推力等于大气压力与重力之和，缸内压强等于大气压强加 mg/S',
    (show) => {
      return (
        piston(93, 63) +
        (show
          ? arrow(62, 24, 62, 61, blue) +
            arrow(114, 36, 114, 62, rust) +
            arrow(83, 126, 83, 79, teal, 2.6) +
            label(49, 19, 'p₀S', blue, 13) +
            label(125, 25, 'mg', brick, 13) +
            label(111, 111, 'pS', teal, 13) +
            route(
              [
                ['S', '0.002 m²', blue],
                ['mg', '20 N', brick],
                ['mg/S', '10⁴ Pa', teal],
              ],
              170,
              18,
              179,
              41
            )
          : route(
              [
                ['大气压', '10⁵ Pa', blue],
                ['质量', '2 kg'],
                ['面积', '20 cm²', teal],
              ],
              170,
              18,
              179,
              41
            )) +
        proof(show, '选活塞为研究对象，列竖直方向的平衡条件', 'p = p₀ + mg/S = 1.1 × 10⁵ Pa')
      )
    }
  )
  read(
    'PS316d',
    '活塞受到下限位约束，气体从 300 开尔文加热，压强从 80 千帕升到 100 千帕时刚好顶起',
    '在刚好顶起之前体积不变，由等容过程求温度 375 开尔文',
    (show) => {
      return (
        piston(91, 57, true) +
        arrow(22, 107, 46, 79, brick) +
        label(23, 130, '挡块', brick, 13) +
        (show
          ? arrow(87, 111, 87, 74, rust, 2.5) +
            t(253, 39, '活塞刚好要离开挡块', ink, 13) +
            t(253, 76, 'V 不变，p/T 不变', blue) +
            t(253, 117, '100/T = 80/300', teal)
          : route(
              [
                ['初温', '300 K'],
                ['初压', '80 kPa', blue],
                ['顶起压强', '100 kPa', brick],
              ],
              164,
              20,
              186,
              39
            )) +
        proof(show, '加热到刚要顶起时，气体体积有无改变？', 'T = 300 × 100 ÷ 80 = 375 K')
      )
    }
  )

  read(
    'PS321a',
    '气体被压缩，外界对气体做功 150 焦，气体同步向外放热 90 焦',
    '按进入气体为正，外界做正功，放热取负值，内能增加 60 焦',
    (show) => {
      return (
        g(180, 0, piston(0, 66)) +
        arrow(219, 16, 219, 61, brick, 3.6) +
        label(285, 38, show ? 'W外 = +150 J' : '压缩 150 J', brick, 13) +
        arrow(130, 103, 39, 103, blue, 3.6) +
        label(67, 86, show ? 'Q = −90 J' : '放热 90 J', blue, 13) +
        (show ? tag(182, 112, '+60 J', teal, 14, 72, ivory) : '') +
        proof(show, '只看气体，哪些能量进入，哪些能量流出？', 'ΔU = W外 + Q = 150 − 90 = +60 J')
      )
    }
  )
  read(
    'PS321b',
    '气体在 200 千帕下等压膨胀 2 升，内能增加 500 焦',
    '等压线下的矩形面积为气体对外做的 400 焦功，吸热 900 焦',
    (show) => {
      return (
        plot(54, 119, 252, 82, 'V / L', 'p / kPa') +
        (show ? r(99, 53, 160, 66, '#b7e8d3') + label(179, 91, 'W对外 = 400 J', teal, 14) : '') +
        dash(54, 53, 99, 53) +
        t(31, 58, '200', edge, 13) +
        rep(2, (j) => dash(99 + 160 * j, 53, 99 + 160 * j, 119) + dot(99 + 160 * j, 53, 4, brick)) +
        arrow(99, 53, 259, 53, brick, 2.5) +
        dim(99, 134, 259, 134, edge) +
        label(179, 139, '2 L', edge, 13) +
        t(213, 25, 'ΔU = +500 J', blue) +
        proof(show, '横轴以升为单位，1 kPa·L = 1 J', '吸热量 Q = ΔU + pΔV = 500 + 400 = 900 J')
      )
    }
  )
  read(
    'PS322a',
    '每个循环从高温热源吸收 800 焦，向低温热源放出 500 焦',
    '差额 300 焦为热机净输出功，占吸热量的百分之三十七点五',
    (show) => {
      return (
        panel(11, 35, 66, 79, 'clay') +
        label(44, 67, '高温', ink, 14) +
        label(44, 93, '热源', ink, 14) +
        panel(279, 35, 70, 79, 'azure') +
        label(314, 67, '低温', ink, 14) +
        label(314, 93, '热源', ink, 14) +
        face(146, 38, 68, 66) +
        rotor(180, 71, 27, 'jade', 6, 19) +
        velocity(79, 70, 65, '800 J', brick) +
        velocity(216, 70, 61, '500 J', blue) +
        arrow(180, 105, 180, 144, teal, 3) +
        label(222, 136, show ? '300 J' : '输出功', teal, 13) +
        proof(show, '完成一个循环，热机回到初态', 'η = (800 − 500) ÷ 800 = 37.5%')
      )
    }
  )
  read(
    'PS323a',
    '冰箱敞门在封闭绝热房间中工作，房外输入 100 焦电能',
    '房内吸热与放热相抵后，净增量来自输入的电功，为 100 焦',
    (show) => {
      return (
        pad(96, 9, 252, 137) +
        p('M99 11H345V142H99Z', gray, 2, 'none', '6 5') +
        panel(173, 26, 68, 105, 'slate') +
        r(179, 32, 56, 92, ice) +
        rep(3, (j) => r(179, 49 + 28 * j, 56, 4, gray)) +
        p('M173 26L136 35V137L173 131Z', ink, 2, '#87c4c5') +
        strip(143, 65, 5, 39) +
        arrow(18, 99, 172, 99, brick, 2.6) +
        label(53, 83, '100 J', brick) +
        label(52, 121, '房外供电', edge, 13) +
        arrow(302, 48, 245, 48, blue, 2.7) +
        label(285, 35, show ? '吸热 Q' : '吸热', blue, 13) +
        arrow(244, 91, 315, 91, teal, 2.7) +
        label(289, 116, show ? 'Q + 100 J' : '放热', teal, 13) +
        proof(show, '虚线内是密闭绝热房间，冰箱门一直开着', '空气净得热 = 放热量 − 吸热量 = 100 J')
      )
    }
  )
})()
;
// guide-sketch-atomic.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    teal,
    mint,
    blue,
    brick,
    rust,
    rep,
    p,
    l,
    o,
    g,
    r,
    dot,
    t,
    label,
    tag,
    dash,
    arrow,
    dim,
    curve,
    xy,
    arc,
    ball,
    panel,
  } = islandInk

  const { face, pad } = benchInk
  const { strip } = inkLab

  const { PI, cos, sin, max } = Math
  const { read, proof, plot, velocity } = studyInk

  const { flux, charge } = inkStation

  function helium(x, y) {
    return rep(4, (j) =>
      ball(
        x + ((j % 2) - 0.5) * 9,
        y + (Math.floor(j / 2) - 0.5) * 9,
        5,
        j === 0 || j === 3 ? 'clay' : 'azure'
      )
    )
  }
  read(
    'PS331a',
    'α 粒子束射向很薄的金箔，考查哪类观察有力地支持新模型',
    '极少数粒子被大角度偏转甚至反向，说明正电荷高度集中',
    (show) => {
      return (
        pad(7, 6, 346, 141) +
        face(18, 49, 55, 52, 'slate', ivory) +
        t(45, 81, 'α 源', ink, 14) +
        strip(78, 48, 8, 20) +
        strip(78, 82, 8, 20) +
        strip(184, 34, 7, 85, 'ochre') +
        t(187, 24, '薄金箔', edge, 13) +
        arrow(86, 75, 182, 75, blue) +
        helium(118, 75) +
        arc(187, 75, 130, -27, 27, gray, 6) +
        (show
          ? rep(3, (j) => arrow(190, 75, 315, 74 + (j - 1) * 8, teal, 1.6, 7)) +
            arrow(188, 75, 91, 116, rust, 2.5) +
            label(127, 137, '极少数近乎反向', brick, 13) +
            label(266, 53, '多数直穿', teal, 13) +
            ball(188, 75, 5, 'clay')
          : label(254, 78, '偏转角？', teal)) +
        proof(show, '正电荷若均匀分布，怎样的现象最难解释？', '近乎反向需要很强的斥力，支持原子核模型')
      )
    }
  )
  read(
    'PS331b',
    '氢原子从第二能级跃迁到第一能级，已知两能级的能量',
    '向下跃迁放出能量等于初、末能级差，为 10.2 电子伏',
    (show) => {
      return (
        arrow(53, 132, 53, 19, edge) +
        t(57, 15, 'E / eV', edge, 13) +
        rep(3, (j) => {
          const y = [27, 52, 127][j]
          return (
            l(53, y, 203, y, j ? blue : gray, j ? 2.4 : 1.2, j ? 'none' : '4 3') +
            t(28, y + 4, ['0', '−3.4', '−13.6'][j], edge, 13) +
            (j ? t(89, y - 6, 'n = ' + (3 - j), blue, 13) : '')
          )
        }) +
        arrow(148, 53, 148, 125, rust, 2.7, 10) +
        curve((q) => [178 + 125 * q, 90 + 10 * sin(8 * PI * q)], 0, 1, teal, 2.3) +
        arrow(303, 90, 328, 90, teal) +
        label(276, 63, show ? '10.2 eV' : '放出光子', teal) +
        proof(show, '上方能量较高，注意两个能级都是负值', 'E光子 = −3.4 − (−13.6) = 10.2 eV')
      )
    }
  )
  read(
    'PS331c',
    '大量氢原子起初都处于第四能级，可向低能级直接或分步跃迁',
    '从第四、三、二能级出发依次有三、二、一条跃迁路径，最多六种谱线',
    (show) => {
      const heights = [132, 92, 54, 17]
      return (
        pad(8, 6, 344, 140) +
        rep(
          4,
          (i) =>
            t(41, heights[i] + 5, 'n = ' + (i + 1), edge, 13) +
            l(71, heights[i], 308, heights[i], i === 3 ? brick : blue, 2.15)
        ) +
        (show
          ? [
              [3, 2],
              [3, 1],
              [3, 0],
              [2, 1],
              [2, 0],
              [1, 0],
            ]
              .map(([i, j], k) => {
                const x = 92 + k * 39
                return arrow(x, heights[i] + 2, x, heights[j] - 2, [null, blue, teal, rust][i], 2.5)
              })
              .join('')
          : rep(5, (j) => ball(110 + 38 * j, 17, 5, 'ochre')) + tag(191, 76, '能级间距示意', edge, 13)) +
        proof(show, '只标能级序号，间距未按能量比例绘制', '各能级向下的跃迁数相加，3 + 2 + 1 = 6 种')
      )
    }
  )
  read(
    'PS332a',
    '铀核发生一次 α 衰变，给出母核与 α 粒子的质量数和电荷数',
    '两行分别守恒，子核质量数为 234，电荷数为 90',
    (show) => {
      const atom = (x, key, a, z, c) =>
        face(x - 40, 37, 80, 68) +
        t(x - 10, 62, a, c, 15) +
        t(x - 10, 88, z, c, 15) +
        t(x + 17, 82, key, c, 19)
      return (
        atom(62, 'U', 238, 92, ink) +
        arrow(108, 71, 139, 71, teal) +
        atom(186, show ? 'Th' : 'X', show ? '234' : 'A', show ? '90' : 'Z', teal) +
        t(246, 79, '+', edge, 18) +
        atom(301, 'He', 4, 2, brick) +
        helium(300, 20) +
        t(63, 24, '母核', ink, 13) +
        t(186, 24, '子核', teal, 13) +
        (show
          ? t(102, 133, '238 − 4 = 234', teal) + t(251, 133, '92 − 2 = 90', blue)
          : t(181, 133, '上排是质量数，下排是电荷数', edge, 13)) +
        proof(show, '每一排分别比较反应前后的总数', '铀核发出一个氦核，质量数减 4，电荷数减 2')
      )
    }
  )
  read(
    'PS332b',
    '自由中子发生 β 负衰变，生成质子、电子和反中微子',
    '中子变成质子，伴随电子和反中微子的产生，β 衰变由弱相互作用主导',
    (show) => {
      return (
        pad(10, 6, 340, 140) +
        ball(54, 76, 20, 'azure') +
        t(54, 81, 'n', ivory, 18) +
        t(54, 124, show ? '中子 udd' : '中子', blue, 13) +
        arrow(86, 76, 147, 76, edge, 2.4) +
        label(119, 59, 'β⁻ 衰变', teal, 13) +
        rep(3, (j) => {
          const y = 31 + j * 45,
            c = [brick, blue, teal][j]
          return (
            arrow(157, 76, 201, y, c, 2) +
            (j === 0
              ? ball(216, 31, 15, 'clay') + label(216, 36, 'p', ink)
              : j === 1
                ? charge(216, 76, true)
                : o(216, 121, 6, mint, teal)) +
            t(286, y + 4, [show ? '质子 uud' : '质子', '电子', '反中微子'][j], c, 13)
          )
        }) +
        proof(show, '图中只表示粒子种类的变化', 'd 夸克转化成 u 夸克，属于弱相互作用')
      )
    }
  )
  read(
    'PS333a',
    '母核质量起初为 80 毫克，每隔 3 天记录一次，9 天后求已衰变质量',
    '经过三个半衰期，剩下八分之一即 10 毫克，已衰变 70 毫克',
    (show) => {
      return (
        rep(4, (i) => {
          const x = 94 + i * 69,
            N = 8 / 2 ** i
          return (
            rep(
              8,
              (k) =>
                o(x + 17 * (k % 2), 30 + 20 * Math.floor(k / 2), 7, 'none', light, 1.4) +
                ((show && k < N) || i === 0
                  ? ball(x + 17 * (k % 2), 30 + 20 * Math.floor(k / 2), 7, 'azure')
                  : '')
            ) +
            t(x + 8, 121, i === 0 || show ? 10 * N + ' mg' : '？', blue, 13) +
            t(x + 8, 142, i * 3 + ' 天', edge, 13)
          )
        }) +
        t(46, 68, '母核', edge, 13) +
        proof(show, '每过 3 天，未衰变母核质量减半', '所求为已衰变部分，80 − 10 = 70 mg')
      )
    }
  )

  read(
    'PS333b',
    '三种射线以相同方向射入垂直纸面向里的匀强磁场',
    '在此磁场中，带正电的 α 粒子向上偏转，β 负粒子向下偏转，γ 光子不偏转',
    (show) => {
      const point = (r, theta) => [100 + r * sin(theta), 76 - r * (1 - cos(theta))]
      return (
        pad(96, 8, 251, 137) +
        rep(2, (k) => rep(6, (j) => flux(113 + j * 43 + 9 * k, 20 + 114 * k, true, 5))) +
        face(9, 48, 59, 56) +
        t(39, 81, '射线', edge, 14) +
        arrow(68, 76, 100, 76, ink) +
        (show
          ? curve((q) => point(295, q), 0, 0.48, rust, 2.5) +
            arrow(...point(295, 0.48), ...point(295, 0.55), rust) +
            arc(100, 189, 113, -90, -40, blue, 2.4) +
            arrow(...xy(100, 189, 113, -40), ...xy(100, 189, 113, -30), blue) +
            arrow(100, 76, 294, 76, teal) +
            label(274, 39, 'α', brick, 16) +
            label(310, 81, 'γ', teal, 16) +
            label(214, 120, 'β⁻', blue, 16)
          : t(215, 63, 'α、β⁻、γ', ink, 17) + t(215, 96, '磁场向里', blue, 14)) +
        proof(show, '偏转方向看电性，轨道半径还与动量有关', 'γ 光子不带电，仍沿原方向传播')
      )
    }
  )
  read(
    'PS334a',
    '一个原子核含有 20 个核子，总结合能为 160 兆电子伏',
    '将总结合能除以核子数，得到比结合能为 8 兆电子伏',
    (show) => {
      return (
        pad(10, 8, 185, 137) +
        rep(20, (k) =>
          ball(43 + 30 * (k % 5), 31 + 30 * Math.floor(k / 5), 11, show && !k ? 'ochre' : 'azure')
        ) +
        label(270, 34, '20 个核子', blue, 14) +
        label(270, 72, '共 160 MeV', ink) +
        (show
          ? t(270, 110, '每个 8 MeV', teal) + o(43, 31, 14, 'none', brick, 2)
          : t(270, 110, '平均每个？', edge)) +
        proof(show, '图中只计核子个数，不区分质子和中子', '比结合能 = 160 MeV ÷ 20 = 8 MeV')
      )
    }
  )
  read(
    'PS334b',
    '核反应前后的总静质量相差 0.0100 个原子质量单位',
    '质量亏损乘光速平方得到释放的能量，0.0100 u 对应 9.315 兆电子伏',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 44 + 70 * j
          return (
            t(58, y, '反应' + (j ? '后' : '前'), edge) +
            panel(99, y - 19, j ? 157 : 214, 28, 'azure') +
            (j
              ? panel(256, y - 19, 57, 28, 'ochre') +
                label(178, y, '产物总静质量', ink, 13) +
                label(285, y, 'Δm', brick)
              : label(197, y, '反应物总静质量', ink, 13))
          )
        }) +
        dim(256, 75, 313, 75, edge) +
        label(285, 68, show ? '9.315 MeV' : '0.0100 u', brick, 13) +
        proof(show, '橙色为反应前后静质量差，示意图不按比例', 'E = Δmc² = 0.0100 × 931.5 MeV ≈ 9.32 MeV')
      )
    }
  )
  read(
    'PS335a',
    '通过改变入射粒子的动量来分辨更细小的结构',
    '要提高分辨能力，需缩短波长。动量越大，物质波波长越短',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 43 + j * 67
          return (
            arrow(25, y, 190, y, edge, 1.3) +
            curve((z) => [25 + 150 * z, y - 15 * sin((j + 1) * 4 * PI * z)], 0, 1, j ? teal : blue, 2.2, 96) +
            rep(2, (i) => ball(221 + i * (j ? 14 : 27), y, j ? 6 : 11, 'ochre')) +
            label(
              300,
              y + 5,
              show ? (j ? '大动量' : '小动量') : j ? '结构更细' : '原结构',
              j ? teal : blue,
              13
            )
          )
        }) + proof(show, '波长越短，越有利于分辨小尺度结构', 'λ = h/p，要缩短物质波波长，应提高动量')
      )
    }
  )
  read(
    'PS341a',
    '入射光子能量为 3.1 电子伏，金属逸出功为 2.3 电子伏',
    '最少要用 2.3 电子伏克服逸出功，光电子最大初动能为 0.8 电子伏',
    (show) => {
      return (
        panel(25, 105, 312, 38, 'slate') +
        rep(9, (j) => ball(44 + 34 * j, 125, 7, 'azure')) +
        g(
          49,
          39,
          curve((q) => [q, 7 * sin(q * 0.27)], 0, 110, brick, 2.3) + arrow(110, 0, 134, 0, brick),
          29
        ) +
        label(111, 28, '光子 3.1 eV', brick) +
        label(229, 130, '逸出功 2.3 eV', ink) +
        charge(193, 84, true) +
        arrow(206, 80, 275, 37, blue) +
        (show ? label(280, 83, '最多 0.8 eV', blue, 13) : label(270, 84, '光电子', blue)) +
        proof(show, '若电子在金属内没有额外能量损失', '最大初动能 = hν − W₀ = 3.1 − 2.3 = 0.8 eV')
      )
    }
  )
  read(
    'PS341b',
    '光电效应遏止电压与频率关系图的两点，给定横纵坐标差',
    '图线斜率等于 h/e，乘元电荷后得到普朗克常量',
    (show) => {
      return (
        plot(40, 121, 267, 89, 'ν', 'Uₛ / V') +
        l(81, 121, 296, 21, teal, 2.7) +
        dot(124, 101, 4, teal) +
        dot(253, 41, 4, teal) +
        dash(124, 101, 253, 101, blue, 1.8) +
        dash(253, 101, 253, 41, rust, 1.8) +
        label(188, 118, '2.0 × 10¹⁴ Hz', blue, 13) +
        label(295, 75, '0.82 V', brick, 13) +
        (show ? label(118, 54, '斜率 = h/e', teal) : '') +
        proof(show, '同一种金属，取两点的电压差和频率差', 'h = eΔUₛ/Δν ≈ 6.6 × 10⁻³⁴ J·s')
      )
    }
  )
  read(
    'PS342a',
    '低速电子从静止经过 U 或 9U 加速，比较物质波波长',
    '电压九倍，动能也是九倍，动量变为三倍，物质波波长缩短到三分之一',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 43 + 70 * j
          return (
            strip(19, y - 23, 9, 46) +
            strip(122, y - 23, 9, 15) +
            strip(122, y + 8, 9, 15) +
            t(39, y - 16, '−', blue, 14) +
            t(110, y - 16, '+', brick, 14) +
            charge(47, y, true) +
            velocity(61, y, 52, j ? '9U' : 'U') +
            (show || !j
              ? curve(
                  (q) => [151 + 176 * q, y - 14 * sin(4 * PI * (1 + 2 * j) * q)],
                  0,
                  1,
                  j ? teal : blue,
                  2.1,
                  130
                ) + label(241, y - 20, j ? 'λ/3' : 'λ', j ? teal : blue, 14)
              : t(240, y + 3, '波长？', teal))
          )
        }) + proof(show, '同一电子，从静止出发，仍满足低速近似', 'p = √(2meU)，电压变为 9 倍，波长变为 λ/3')
      )
    }
  )
})()
;
// guide-sketch-technology.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    white,
    pine,
    teal,
    mint,
    ice,
    blue,
    brick,
    rust,
    sun,
    rep,
    p,
    l,
    o,
    g,
    f,
    r,
    dot,
    t,
    label,
    chip,
    dash,
    arrow,
    dim,
    arcArrow,
    ball,
    panel,
    split,
  } = islandInk
  const { coast } = inkMachines
  const { face, meter, pad } = benchInk
  const { strip } = inkLab

  const { sin } = Math
  const { read, proof, route, velocity, ghost } = studyInk

  const { lamp } = inkCircuit

  const { tower, rotor, turbine, charge } = inkStation

  read(
    'PX111a',
    '同一恒星的两颗行星在圆轨道上运动，外轨道半径是内轨道的四倍',
    '开普勒第三定律给出周期比的平方为六十四，周期比为八',
    (show) => {
      return (
        inkSky.sky(360, 148) +
        o(92, 74, 64, 'none', light, 1.4) +
        o(92, 74, 16, 'none', mint, 1.6) +
        ball(92, 74, 7, 'ochre') +
        inkSky.globe(108, 74, 5, true) +
        inkSky.globe(92, 10, 8) +
        l(92, 65, 92, 19, sun, 1.8) +
        t(111, 41, '4r', sun, 14) +
        t(111, 94, 'r', mint) +
        t(251, 37, '绕同一恒星', ice, 14) +
        (show
          ? t(251, 77, 'T² ∝ r³', mint, 16) + t(251, 114, 'T外²/T内² = 4³', sun, 14)
          : t(251, 79, '内轨道半径 r', mint) + t(251, 113, '外轨道半径 4r', sun)) +
        proof(show, '比较行星绕恒星一周需要的时间', 'T外/T内 = √64 = 8')
      )
    }
  )
  read(
    'PX112a',
    '小球从斜面滑到光滑且足够长的水平轨道上',
    '水平方向没有外力，竖直方向重力和支持力平衡，球的水平速度不变',
    (show) => {
      return (
        coast(121) +
        p('M19 47Q130 119 162 119H350', ink, 9) +
        p('M19 45Q130 117 162 117H350', '#84a8ac', 6) +
        ghost(ball(48, 50, 11, 'clay')) +
        ball(177, 103, 11, 'clay') +
        velocity(191, 103, 49, 'v') +
        (show
          ? ghost(ball(272, 103, 11, 'clay')) +
            velocity(286, 103, 49, 'v') +
            label(248, 47, '水平合力为零', pine)
          : label(214, 46, '进入光滑水平轨道', edge)) +
        proof(show, '忽略空气阻力和滚动阻力', '合外力为零，小球保持原来的水平速度')
      )
    }
  )
  function cathode(y, second) {
    return (
      face(17, y - 25, 202, 50, 'slate', second ? '#e0e6f7' : ice) +
      strip(37, y - 17, 9, 34, second ? 'sand' : 'slate') +
      strip(184, y - 17, 9, 12) +
      strip(184, y + 5, 9, 12) +
      r(46, y - 3, 160, 6, '#81d2b2') +
      arrow(54, y, 177, y, teal) +
      t(26, y + 4, '−', blue) +
      t(203, y - 6, '+', brick, 14)
    )
  }
  read(
    'PX113a',
    '替换阴极材料与管内气体，测得阴极射线粒子的荷质比相同',
    '不同材料都能给出相同的负电粒子，支持电子是物质的共同组成部分',
    (show) => {
      return (
        cathode(40, false) +
        cathode(108, true) +
        (show
          ? rep(2, (j) => charge(111, 40 + j * 68, true) + t(284, 46 + j * 68, '相同的 e/m', teal, 13))
          : t(284, 45, '阴极和气体甲', edge, 13) + t(284, 113, '阴极和气体乙', edge, 13)) +
        proof(show, '两组实验都测得相同的荷质比', '支持不同物质含有同一种负电粒子')
      )
    }
  )
  read(
    'PX114a',
    '每次装置中仅有一个电子，大量落点最终组成干涉条纹',
    '不同电子不必同时经过双缝，依然能看到干涉条纹',
    (show) => {
      const sample = (i) => {
        const v = sin(i * 187.2135) * 7912.531
        return v - Math.floor(v)
      }
      const hits = rep(331, (j) => {
        const d = j % 7,
          u = 21 + 107 * sample(j + 1)
        if (sample(400 + j) < 0.055 * (d - 3) ** 2) return ''
        return dot(
          223 + d * 18 + 6 * (sample(1108 + j) + sample(783 + j) - 1),
          u,
          1.1,
          d < 2 || d > 4 ? '#698f94' : '#afeacd'
        )
      })
      return (
        face(10, 55, 43, 45) +
        t(31, 83, 'e⁻', blue, 15) +
        arrow(55, 77, 121, 77, teal) +
        strip(128, 12, 10, 37) +
        strip(128, 60, 10, 33) +
        strip(128, 104, 10, 37) +
        face(204, 11, 146, 129, 'slate', ink) +
        hits +
        (show
          ? charge(89, 77, true) + t(77, 126, '仅 1 个电子', brick, 13) + label(170, 81, '累积', teal, 13)
          : label(76, 35, '逐个发射', blue, 13) + label(170, 81, '双缝', teal, 13)) +
        proof(show, '右侧为多次探测后累计的落点示意', '一个个发射仍有条纹，无需不同电子相撞')
      )
    }
  )
  read(
    'PX115a',
    '可见光范围内氢光谱呈若干分开的亮线',
    '能级分立导致可能的能级差分立，发出的光子频率也是分立的',
    (show) => {
      const wavelengths = [410, 434, 486, 656]
      return (
        face(11, 11, 338, 64, 'slate', '#182333') +
        rep(4, (j) => {
          const x = 32 + (wavelengths[j] - 410) * 1.15
          return (
            r(x, 19, j === 3 ? 5 : 3, 47, ['#ab96fa', '#8873ff', '#4ecbfc', '#ff6456'][j]) +
            t(x + 1 + (j === 0 ? -1 : j === 1 ? 2 : 0), 94, wavelengths[j] + '', edge, 12.5)
          )
        }) +
        (show
          ? rep(3, (j) => l(39, 111 + 16 * j, 125, 111 + 16 * j, blue, 2)) +
            arrow(71, 111, 71, 143, brick) +
            arrow(104, 127, 104, 143, teal) +
            t(230, 132, '能级差 ΔE = hν', teal)
          : t(211, 127, '可见谱线的波长约值 / nm', edge, 13)) +
        proof(show, '氢光谱中的亮线彼此分开', '跃迁前后的能级差只能取某些值，频率也分立')
      )
    }
  )
  read(
    'PX116a',
    '理论预言两个方向出现概率相同，校正效率后仍重复观测到显著偏向',
    '在实验覆盖的条件下，方向对称性预言受到挑战',
    (show) => {
      return (
        rep(2, (i) => {
          const x = 92 + 176 * i
          return (
            pad(x - 80, 8, 160, 113) +
            ball(x, 65, 9, 'ochre') +
            arrow(x - 10, 65, x - (i ? 34 : 64), 65, blue, 3.3) +
            arrow(x + 10, 65, x + (i ? 72 : 64), 65, teal, 3.3) +
            label(x, 39, i ? '实测偏向右侧' : '理论两侧等概率', edge, 13) +
            t(x, 105, i ? '已校正探测效率' : '对称性预言', ink, 13)
          )
        }) +
        (show ? t(179, 141, '同一实验条件下对比', brick, 14) : '') +
        proof(show, '多次独立测量，偏向仍有统计显著性', '只说明该对称性预言在这些条件下受到挑战')
      )
    }
  )
  read(
    'PX121a',
    '蒸汽机改造前后有用功相同，改造后输入能量为原来的百分之八十',
    '有用功不变，效率与输入能量成反比，变为原来的 1.25 倍',
    (show) => {
      return (
        rep(2, (k) => {
          const y = 41 + 67 * k
          return (
            panel(18, y - 14, 150 - 30 * k, 28, 'sand') +
            label(78, y + 5, k ? '0.80 Q' : 'Q', ink) +
            arrow(171, y, 204, y, rust) +
            face(205, y - 22, 59, 44) +
            rotor(234, y, 18, 'clay', 5, 15) +
            arrow(265, y, 336, y, teal, 4) +
            label(300, y - 9, 'W', teal) +
            (show ? label(256, y + 33, k ? 'η′ = W/(0.8Q)' : 'η = W/Q', blue, 13) : '')
          )
        }) + proof(show, '两次输出相同的有用功，左侧表示输入热量', 'η′/η = Q/(0.80Q) = 1.25')
      )
    }
  )
  read(
    'PX122a',
    '发电后升压输电，在用户附近降压，再把电能送给用电器',
    '相同输送功率下，升压能使电流变小，降低导线上的发热损耗',
    (show) => {
      return (
        coast(133) +
        turbine(26, 127, 0.62) +
        tower(124, 117, 0.79) +
        tower(235, 117, 0.79) +
        p('M26 76H80L124 61Q176 87 235 61L284 84H322', edge, 2) +
        face(58, 53, 51, 54) +
        face(254, 57, 51, 54) +
        label(84, 85, '升压', pine, 13) +
        label(279, 89, '降压', blue, 13) +
        lamp(329, 84, true, 15) +
        (show
          ? label(179, 27, 'P = UI', blue) + label(179, 111, 'I²R 变小', brick)
          : label(179, 27, '远距离输电', edge, 13)) +
        proof(show, '在输送功率相同的情况下比较', '提高输电电压，电流变小，线路发热损耗降低')
      )
    }
  )

  read(
    'PX123a',
    '八个独立的二进制存储单元，每个能处于 0 或 1 两种状态',
    '每增加一个独立单元，组合数翻倍，八个单元共表示二百五十六种组合',
    (show) => {
      return (
        panel(18, 28, 324, 91, 'slate') +
        rep(8, (j) => {
          const x = 40 + j * 40
          return (
            strip(x - 5, 16, 10, 12) +
            strip(x - 5, 119, 10, 12) +
            chip(x - 15, 45, 30, 56, ivory) +
            t(x, 66, '0', blue) +
            t(x, 90, '1', teal) +
            (show ? t(x, 145, 2 ** (j + 1) + '', j === 7 ? brick : edge, 13) : '')
          )
        }) +
        proof(show, '从左到右，每格独立选择 0 或 1', '下排是累计组合数，2⁸ = 256 种')
      )
    }
  )
  function fjord(x, y, w, h, phase = 0) {
    return g(
      x,
      y,
      face(0, 0, w, h, 'slate', '#e5e5e5') +
        r(6, h * 0.68, w - 12, h * 0.31 - 4, '#707070') +
        f(`M6 ${h * 0.7}L${w * 0.38} ${h * 0.25}L${w * 0.68} ${h * 0.7}Z`, '#939393') +
        f(`M${w * 0.49} ${h * 0.7}L${w * 0.72} ${h * 0.42}L${w - 6} ${h * 0.7}Z`, '#515151') +
        r(w * 0.65 - phase, w * 0.16, w * 0.116, w * 0.113, '#ababab')
    )
  }
  read(
    'PX124a',
    '一幅未压缩灰度图含一千列、八百行像素，每个像素用八位编码',
    '图像共六百四十万比特，除以每秒八百万比特，需 0.8 秒',
    (show) => {
      return (
        fjord(58, 19, 132, 106) +
        dim(58, 136, 190, 136, gray) +
        label(124, 141, '1000', ink, 13) +
        dim(38, 19, 38, 125, gray) +
        label(36, 75, '800', ink, 13) +
        dash(164, 47, 233, 20) +
        dash(164, 58, 233, 79) +
        face(232, 15, 104, 67, 'slate', ice) +
        rep(15, (i) =>
          r(
            244 + (i % 5) * 16,
            25 + 16 * Math.floor(i / 5),
            15,
            15,
            i === 7 ? '#626a6a' : `hsl(0 0% ${42 + ((i * 5) % 9) * 5}%)`
          )
        ) +
        t(276, 107, '8 bit / 像素', ink, 13) +
        t(277, 134, show ? '总计 6.4 Mbit' : '8 Mbit/s', teal, 13) +
        proof(show, '发送时间 = 数据总量 ÷ 传输速率', '1000 × 800 × 8 ÷ (8 × 10⁶) = 0.8 s')
      )
    }
  )
  read(
    'PX125a',
    '密闭样品中含有示踪核素，探测效率不变，不计本底',
    '过一个半衰期后剩余母核数为一半，平均计数率也减半',
    (show) => {
      return (
        rep(2, (i) => {
          const x = 93 + 174 * i
          return (
            face(x - 68, 14, 136, 77) +
            (!show && i
              ? t(x, 60, '？', teal, 21)
              : rep(12, (j) =>
                  ball(
                    x + ((j % 4) - 1.5) * 28,
                    32 + 21 * Math.floor(j / 4),
                    6,
                    show && i && j % 2 ? 'slate' : 'ochre'
                  )
                )) +
            t(x, 113, i ? '一个半衰期后' : '开始时', edge, 13) +
            (show ? t(x, 139, i ? 'N₀/2' : 'N₀', i ? teal : brick) : '')
          )
        }) +
        split(180, 16, 118) +
        proof(show, '容器密闭，橙色表示仍未衰变的母核', '探测条件相同时，平均计数率与母核数一起减半')
      )
    }
  )
  read(
    'PX131a',
    '家庭用电二百千瓦时，按供电结构分摊，水电百分之六十，其余来自煤电',
    '一度是一千瓦时，水电占六成，对应 120 千瓦时',
    (show) => {
      return (
        meter(55, 8, 250, '家庭用电', '200 kW·h') +
        rep(10, (j) => panel(20 + j * 32, 77, 30, 29, j < 6 ? 'azure' : 'sand')) +
        label(114, 134, show ? '水电 120 kW·h' : '水电 60%', blue, 14) +
        label(275, 134, show ? '煤电 80 kW·h' : '煤电', brick, 14) +
        proof(show, '每格代表当月家庭用电量的 10%', '水电是可再生能源，200 × 60% = 120 kW·h')
      )
    }
  )
  read(
    'PX132a',
    '两段视频，每帧的像素数与编码位数都相同，帧率分别为每秒二十五帧和五十帧',
    '每帧大小不变，每秒帧数加倍，所以每秒数据量也加倍',
    (show) => {
      return (
        rep(2, (k) => {
          const y = 15 + 66 * k
          return (
            t(52, y + 29, k ? '50 帧/s' : '25 帧/s', edge, 14) +
            rep(k ? 6 : 3, (j) => fjord(98 + (k ? 42 : 84) * j, y, 40, 40, j * 2)) +
            (show ? label(210, y + 55, k ? '6 帧' : '3 帧', k ? teal : blue, 13) : '')
          )
        }) + proof(show, '图中截取同样长的 0.12 s，每帧大小相同', '未经压缩时，每秒数据量变为 50 ÷ 25 = 2 倍')
      )
    }
  )
  read(
    'PX133a',
    '手机电池容量四千毫安时，输出电压 3.8 伏，平均耗电功率 1.9 瓦',
    '容量先换成四安时，电能为 15.2 瓦时，除以功率得八小时',
    (show) => {
      return (
        face(25, 9, 86, 137, 'slate', '#213F48') +
        r(59, 18, 18, 3, edge) +
        r(38, 57, 58, 29, ivory) +
        r(96, 63, 4, 16, ivory) +
        rep(4, (j) => r(42 + 13 * j, 61, 11, 21, mint)) +
        t(68, 111, show ? '8 h' : '满电', white, 14) +
        route(
          [
            [show ? '容量换算' : '容量', show ? '4 A·h' : '4000 mA·h'],
            [show ? '可用电能' : '输出电压', show ? '15.2 W·h' : '3.8 V', teal],
            ['平均功率', '1.9 W', blue],
          ],
          122,
          15,
          226,
          42
        ) +
        proof(show, '电池容量给的是电荷量，先换算成电能', '4 A·h × 3.8 V ÷ 1.9 W = 8 h')
      )
    }
  )
  read(
    'PX134a',
    '信号在一百千米光纤中单向传输，传播速度为每秒两亿米',
    '长度为十万米，单程传播耗时半毫秒',
    (show) => {
      return (
        face(12, 49, 57, 54, 'slate') +
        face(293, 49, 56, 54, 'slate') +
        t(40, 82, '发射', ink) +
        t(321, 82, '接收', ink) +
        panel(69, 63, 224, 26, 'azure') +
        r(71, 67, 220, 17, ice) +
        arrow(74, 76, 287, 76, brick, 2.4) +
        dim(69, 34, 293, 34, gray) +
        label(181, 39, show ? '10⁵ m' : '100 km', edge) +
        t(180, 121, show ? '5 × 10⁻⁴ s' : '2 × 10⁸ m/s', teal, 15) +
        proof(show, '给出的是信号沿光纤传输的速率，求单程时间', 't = L/v = 5 × 10⁻⁴ s = 0.50 ms')
      )
    }
  )
  read(
    'PX135a',
    '固定天线始终指向赤道上空的同一位置',
    '地球静止卫星沿赤道上空的圆轨道与地球同向同步转动',
    (show) => {
      return (
        inkSky.sky(360, 149) +
        inkSky.globe(83, 78, 40) +
        dash(122, 78, 217, 78, sun) +
        panel(119, 72, 10, 12, 'ochre') +
        inkSky.orbiter(226, 78, 1.2, -90) +
        t(139, 107, '地面站', ice, 13) +
        t(293, 82, '卫星', sun, 14) +
        (show
          ? arcArrow(83, 78, 51, 125, 29, mint) +
            arcArrow(83, 78, 143, -6, -26, sun) +
            t(269, 34, '同向、同步', sun, 13) +
            t(256, 128, '赤道上空圆轨道', ice, 13)
          : t(201, 30, '从北极上方观察', ice, 13)) +
        proof(show, '天线固定，卫星相对地面的方位不变', '同向、同周期、赤道面内的圆轨道才是静止轨道')
      )
    }
  )
})()
;
// guide-sketch-applications.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    pine,
    teal,
    mint,
    ice,
    blue,
    sea,
    brick,
    rust,
    peach,
    honey,
    sun,
    rep,
    p,
    l,
    o,
    g,
    r,
    dot,
    t,
    label,
    chip,
    dash,
    arrow,
    dim,
    curve,
    xy,
    arc,
    arcArrow,
    ball,
    panel,
    split,
  } = islandInk
  const { coast, spring } = inkMachines
  const { face, meter, pad } = benchInk
  const { strip } = inkLab
  const { PI, cos, sin, sqrt } = Math
  const { read, proof, route } = studyInk

  const { turbine } = inkStation

  function probe(x, y, k = 1, angle = 0) {
    return g(
      x,
      y,
      p('M-10 -28H10L12 -14L22 -10V0H-22V-10L-12 -14Z', ink, 2, '#6e9fa4') +
        r(-17, -9, 34, 7, ivory) +
        r(-4, -26, 8, 9, light),
      angle,
      k
    )
  }
  read(
    'PX211a',
    '超声探头向组织内发射脉冲，60 微秒后收到界面反射的回波',
    '声程等于深度的两倍，单程 30 微秒，对应界面深度 4.62 厘米',
    (show) => {
      return (
        r(12, 37, 173, 105, '#fce3cf') +
        r(12, 123, 173, 19, '#d59975') +
        rep(7, (j) => r(14 + 23 * j, 125 + (j % 3) * 3, 16, 3, '#f4c4a0')) +
        probe(91, 37) +
        arrow(80, 41, 80, 121, brick, 2.6) +
        arrow(101, 121, 101, 41, teal, 2.6) +
        label(47, 82, '发出', brick, 13) +
        label(132, 82, '回波', teal, 13) +
        dim(167, 37, 167, 123, gray) +
        label(97, 140, '反射界面', ink, 13) +
        (show
          ? route(
              [
                ['单程', '30 μs', teal],
                ['深度', '0.0462 m', blue],
              ],
              191,
              34,
              160,
              44
            )
          : meter(197, 23, 149, '往返时间', '60 μs') + t(269, 111, '声速 1540 m/s', edge, 13)) +
        proof(show, '探头发出的超声要传到界面，再返回探头', 'd = vt/2 = 1540 × 30 × 10⁻⁶ m = 4.62 cm')
      )
    }
  )
  read(
    'PX212a',
    '血流速率不变，血流方向与超声束夹角由零度变为 60 度',
    '血流在声束方向上的分量降为原来的一半，低速近似下频移大小减半',
    (show) => {
      return (
        pad(9, 7, 342, 138) +
        rep(2, (i) => {
          const x = 55 + i * 161,
            y = 108,
            u = x + (i ? 46 : 92),
            v = y - (i ? 46 * sqrt(3) : 0)
          return (
            probe(x - 10, y, 0.75, -90) +
            arrow(x, y, x + 115, y, blue, 1.6, 6, '4 3') +
            arrow(x, y, u, v, rust, 2.6) +
            label(u + 8, v - 9, 'v', brick) +
            (i
              ? arc(x, y, 29, -60, 0, blue) + label(x + 61, y - 19, '60°', blue, 13)
              : t(x + 41, 69, '0°', blue, 13)) +
            (show
              ? dash(u, v, u, 126, teal) +
                dim(x, 126, u, 126, teal) +
                label((x + u) / 2, 135, i ? 'v/2' : 'v', pine, 13)
              : t(x + 49, 133, '声束方向', blue, 13))
          )
        }) +
        proof(show, '红色箭头表示血流速度，两次速率相同', '沿声束的速度分量为 v cos 60°，频移大小减半')
      )
    }
  )
  read(
    'PX213a',
    '等强度 X 射线入射两块等厚样品，衰减率分别为百分之七十和百分之四十',
    '先减去被样品吸收和散射的部分，甲乙透过强度之比为 30 比 60',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 40 + 70 * j
          return (
            panel(15, y - 17, 40, 34, 'slate') +
            label(35, y + 5, 'X', ink, 17) +
            r(55, y - 15, 94, 30, '#f4c55f') +
            arrow(58, y, 147, y, brick) +
            strip(149, y - 27, 23, 54, j ? 'slate' : 'sand') +
            label(100, y - 19, j ? '乙衰减 40%' : '甲衰减 70%', edge, 13) +
            (show
              ? r(172, y - 4.5 * (j + 1), 87, 9 * (j + 1), '#f4c55f') +
                arrow(173, y, 259, y, brick) +
                label(301, y + 5, j ? '60%' : '30%', teal)
              : dash(172, y, 258, y) + face(267, y - 19, 66, 38) + t(300, y + 6, '？'))
          )
        }) + proof(show, '箭头向右，色带宽度表示射线强度', 'I甲/I乙 = (1 − 70%) ÷ (1 − 40%) = 0.5')
      )
    }
  )
  read(
    'PX214a',
    '两块薄片正视时完全重叠，如何判断深度是否不同',
    '换到侧面后，沿正视方向的深度差会反映为投影间距',
    (show) => {
      return (
        face(21, 15, 126, 99) +
        panel(47, 33, 74, 62, 'azure') +
        label(83, 138, '正面投影', ink, 13) +
        (show
          ? face(208, 15, 126, 99) +
            rep(2, (j) => strip(238 + j * 54, 34, 10, 59, j ? 'azure' : 'clay')) +
            dim(248, 64, 292, 64, edge) +
            t(270, 138, '侧面可能分离', teal, 13) +
            arcArrow(177, 94, 31, -134, -47, teal, 2.2)
          : face(208, 15, 126, 99) + t(271, 71, '？', edge, 18) + t(270, 138, '补充哪种投影', blue, 13)) +
        proof(show, '相同薄片在正面投影中完全重叠', '从侧面采集投影，把深度差变为可见的间距')
      )
    }
  )
  function scanner(x, color) {
    return (
      face(x - 40, 31, 80, 58, color, ice) +
      o(x, 59, 22, edge, light, 3) +
      panel(x - 16, 67, 52, 9, 'slate') +
      o(x, 60, 7, peach, ink, 1.5)
    )
  }
  read(
    'PX215a',
    '区分超声、X 射线 CT、磁共振成像中传递信息的方式',
    '超声探头发出机械波，接收不同界面反射回来的机械波',
    (show) => {
      return (
        split(120, 14, 125) +
        split(240, 14, 125) +
        probe(60, 54, 1.25) +
        rep(3, (j) => arc(60, 43, 22 + 9 * j, 49, 131, blue, 1.8)) +
        scanner(180, 'slate') +
        scanner(299, 'azure') +
        rep(
          3,
          (j) =>
            t(60 + 119 * j, 111, ['B 超', 'X 射线 CT', '磁共振成像'][j], ink, 13) +
            (show ? t(60 + 119 * j, 138, ['超声波', 'X 射线', '磁场与射频'][j], j ? edge : teal, 13) : '')
        ) +
        proof(show, '比较三种成像方式的物理原理', '超声是机械波，B 超利用超声回波成像')
      )
    }
  )
  read(
    'PX221a',
    '额定功率 100 兆瓦的风电场，全天实际发电量为 720 兆瓦时',
    '全天满功率对应 2400 兆瓦时。实际发电量与这个数的比值为 30%',
    (show) => {
      return (
        coast(126) +
        turbine(64, 122, 0.97) +
        turbine(118, 105, 0.61) +
        meter(160, 12, 185, show ? '满功率运行 24 h' : '额定功率', show ? '2 400 MW·h' : '100 MW') +
        meter(160, 71, 185, '当天实际发电量', '720 MW·h', 'ochre') +
        (show ? panel(160, 128, 185, 14, 'slate') + panel(160, 128, 55.5, 14, 'jade') : '') +
        proof(show, '先算按额定功率运行 24 h 会发多少电', '容量因子 = 720 ÷ (100 × 24) = 30%')
      )
    }
  )
  read(
    'PX222a',
    '直射光与太阳能板法线成 60 度，面板面积 2 平方米，效率百分之二十',
    '向垂直光线的平面投影，有效面积为原来的一半，再乘辐照度和效率',
    (show) => {
      const x = 110,
        y = 79
      return (
        rep(3, (j) => arrow(87 + 23 * j, 8, 87 + 23 * j, y - 9 + (j - 1) * 23 * sqrt(3), honey, 2.7, 7)) +
        g(
          x,
          y,
          strip(-66, -7, 132, 14, 'azure') + rep(8, (j) => l(-54 + 15 * j, -5, -54 + 15 * j, 5, ice, 1.4)),
          60
        ) +
        dash(x, y, ...xy(x, y, 90, -30), edge, 1.7) +
        arc(x, y, 36, -90, -30, rust, 2) +
        label(157, 37, '60°', brick, 13) +
        label(203, 32, '法线', edge, 13) +
        (show
          ? dash(77, 22, 77, 142) +
            dash(143, 136, 143, 142) +
            dim(77, 143, 143, 143, edge) +
            t(262, 77, '2 cos 60° = 1 m²', teal, 13) +
            t(269, 112, '入射 800 W', blue)
          : t(274, 70, '800 W/m²', blue) + t(268, 101, '面板 2 m²', ink) + t(264, 132, '效率 20%', teal)) +
        proof(show, '侧面看，角度标在入射光与板面法线之间', 'P = 800 × 2 × cos 60° × 20% = 160 W')
      )
    }
  )
  read(
    'PX223a',
    '只考虑一种核素，每次衰变平均放热相同，经过两个半衰期',
    '每过一个半衰期，剩余母核数与热功率都减半，连续两次后为四分之一',
    (show) => {
      return (
        rep(3, (i) => {
          const x = 60 + 120 * i
          return (
            face(x - 44, 23, 88, 83, 'slate', ivory) +
            (show || !i
              ? rep(16, (k) =>
                  ball(
                    x + ((k % 4) - 1.5) * 17,
                    64 + (Math.floor(k / 4) - 1.5) * 16,
                    6,
                    k < 16 / 2 ** i ? 'ochre' : 'slate'
                  )
                )
              : t(x, 70, '？')) +
            t(x, 131, show ? ['P₀', 'P₀/2', 'P₀/4'][i] : ['起点', '1 个半衰期', '2 个半衰期'][i], edge, 13)
          )
        }) +
        proof(show, '黄色代表剩余母核，一次衰变的平均放热不变', '发热功率正比于活度，两个半衰期后约为 1/4')
      )
    }
  )
  read(
    'PX224a',
    '空气密度和扫风面积不变，风速变为原来的两倍',
    '每秒通过的空气质量增为两倍，单位质量动能增为四倍，动能通量增为八倍',
    (show) => {
      return (
        coast(139) +
        rep(2, (j) => {
          const x = 130 + j * 174
          return (
            turbine(x, 126, 0.86) +
            rep(3, (k) => arrow(x - 42 - 31 * (j + 1), 42 + 21 * k, x - 42, 42 + 21 * k, blue, 2)) +
            label(x - 67, 26, j ? '2v' : 'v', blue) +
            (show ? label(x - 61, 116, j ? '2 倍质量流率' : '原质量流率', teal, 13) : '')
          )
        }) +
        proof(show, '比较每秒通过同一截面空气的动能', '质量流率 ×2，单位质量动能 ×4，功率 ×8')
      )
    }
  )

  read(
    'PX231a',
    '两种材料的强度与密度不同，比较强度和密度的比值',
    '甲为二百，乙为一百六十，按比强度应选甲',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 39 + 70 * j
          return (
            panel(12, y - 21, 50, 43, j ? 'slate' : 'azure') +
            label(37, y + 5, j ? '乙' : '甲', ink) +
            (show
              ? panel(86, y - 12, j ? 156 : 195, 24, j ? 'slate' : 'jade') +
                label(174, y + 5, j ? '800 ÷ 5' : '600 ÷ 3', ink) +
                t(311, y + 5, j ? '160' : '200', j ? edge : teal)
              : t(133, y + 5, j ? '800 MPa' : '600 MPa', blue) +
                t(269, y + 5, j ? '5 g/cm³' : '3 g/cm³', teal))
          )
        }) + proof(show, '使用相同单位，比较强度除以密度的大小', '甲的比强度较大，符合题设的选择标准')
      )
    }
  )
  read(
    'PX232a',
    '立方体沿三个方向各分成十等份，再把小立方体全部分开',
    '每个小立方体的表面积是原来的百分之一，乘上一千得十倍',
    (show) => {
      const { at, rack } = inkCrystal.layout(30, 125, 85)
      return (
        rack +
        rep(9, (j) => {
          const k = (j + 1) / 10
          return (
            l(...at([k, 0, 0]), ...at([k, 1, 0]), teal, 0.85) +
            l(...at([k, 1, 0]), ...at([k, 1, 1]), teal, 0.85) +
            l(...at([0, k, 0]), ...at([1, k, 0]), teal, 0.85) +
            l(...at([1, k, 0]), ...at([1, k, 1]), teal, 0.85) +
            l(...at([1, 0, k]), ...at([1, 1, k]), teal, 0.85) +
            l(...at([0, 1, k]), ...at([1, 1, k]), teal, 0.85)
          )
        }) +
        label(73, 143, 'a', edge) +
        arrow(166, 75, 208, 75, gray) +
        (show
          ? inkCrystal.layout(231, 91, 44).rack +
            t(262, 115, '边长 a/10', teal, 13) +
            t(264, 139, '单块面积 S/100', blue, 13)
          : rep(8, (i) => inkCrystal.layout(218 + (i % 4) * 32, 63 + 40 * Math.floor(i / 4), 18).rack) +
            t(274, 137, '共 1000 块', blue, 13)) +
        proof(show, '每边分成 10 份，右图为分开后的小块放大图', '原面积为 S，总面积 = 1000 × S/100 = 10S')
      )
    }
  )
  read(
    'PX233a',
    '闭合线圈已处于超导状态，其中有稳定直流电流',
    '线圈材料本身的直流电阻为零，因此电阻损耗为零，不包含制冷系统消耗',
    (show) => {
      return (
        pad(9, 9, 183, 132) +
        rep(5, (j) => o(93 + 4 * j, 74, 46, 'none', j % 2 ? light : sea, 3)) +
        arcArrow(101, 74, 60, -130, -36, teal, 3) +
        t(100, 81, '直流 I', teal) +
        (show
          ? meter(206, 22, 138, '电阻 R', '0 Ω') + t(277, 110, 'I²R = 0', teal, 16)
          : t(268, 54, '稳定通直流', blue) + t(269, 93, '保持超导状态', ink, 14)) +
        proof(show, '只考虑线圈材料的直流电阻损耗', '线圈本身没有电阻损耗，制冷仍可能耗能')
      )
    }
  )
  read(
    'PX234a',
    '接收回波时，探头把声压变化转成微弱电信号',
    '声压使压电材料形变，在表面出现电荷，产生电信号',
    (show) => {
      return (
        pad(9, 8, 342, 138) +
        rep(4, (j) => arc(13, 79, 29 + j * 21, -31, 31, blue, 2.6)) +
        t(70, 29, '声压变化', blue, 13) +
        arrow(90, 77, 138, 77, teal) +
        strip(139, 38, 13, 79) +
        panel(152, 40, 43, 75, 'ochre') +
        strip(195, 38, 13, 79) +
        (show
          ? rep(3, (j) => label(162, 58 + j * 23, '+', brick, 14) + label(185, 58 + j * 23, '−', blue, 14)) +
            arrow(243, 77, 209, 77, teal) +
            t(174, 137, '材料形变', brick, 13)
          : t(174, 137, '接收探头', edge, 13)) +
        face(248, 46, 88, 61, 'slate', ink) +
        curve((j) => [258 + 68 * j, 77 - 16 * sin(4 * PI * j)], 0, 1, mint, 2.2) +
        t(292, 30, '电信号', teal, 13) +
        proof(show, '区分探头接收回波和主动发射这两个过程', '机械形变产生电信号，属于压电效应')
      )
    }
  )
  read(
    'PX241a',
    '一秒内单声道声音信号采样八千次，每个样本编码十六位',
    '样本个数乘以每个样本所需的位数，即每秒十二万八千比特',
    (show) => {
      const sig = (a) => [22 + 172 * a, 74 - 38 * sin(4 * PI * a) - 16 * cos(7 * PI * a)]
      return (
        pad(9, 8, 201, 136) +
        l(18, 74, 200, 74, gray) +
        curve(sig, 0, 1, teal) +
        rep(12, (j) => {
          const [x, y] = sig(j / 12)
          return l(x, 74, x, y, brick, 1.4) + dot(x, y, 3.1, brick)
        }) +
        label(111, 139, '采样点局部示意', edge, 13) +
        meter(222, 15, 128, '1 秒采样', '8000 次') +
        (show
          ? rep(16, (j) =>
              panel(227 + 15 * (j % 8), 83 + 19 * Math.floor(j / 8), 12, 15, j % 3 ? 'jade' : 'ochre')
            ) + t(284, 138, '每次 16 bit', ink, 13)
          : t(285, 112, '每次 16 bit', blue)) +
        proof(show, '未压缩，忽略开销，只有一个声道', '8000 × 16 = 128000 bit，合 128 kbit/s')
      )
    }
  )
  read(
    'PX242a',
    '手机在忽略空气阻力时自由下落，忽略转动，读原始加速度计',
    '外壳和内部质量块一起以重力加速度下落，质量块不再受支撑，示数为零',
    (show) => {
      return (
        coast(133) +
        face(37, 14, 86, 118, 'slate', '#1c4453') +
        chip(50, 30, 60, 80, ice) +
        panel(65, 54, 30, 26, 'jade') +
        g(80, 29, spring(0, 0, 25, 4, 5), 90) +
        g(80, 80, spring(0, 0, 30, 4, 6), 90) +
        arrow(141, 27, 141, 102, blue, 2.6) +
        label(151, 63, 'g', blue) +
        (show
          ? arrow(80, 66, 80, 141, rust, 2.5) +
            label(94, 103, 'g', brick) +
            meter(186, 25, 152, '加速度计示数', '0 m/s²') +
            label(263, 109, '质量块和外壳同落', teal, 13)
          : label(248, 51, '外壳自由下落', edge, 14) + label(248, 87, '内部质量块呢？', teal)) +
        proof(show, '手机的运动加速度与传感器读数有区别', '理想失重时，支撑力和原始读数都为零')
      )
    }
  )
  read(
    'PX243a',
    '编辑器里有尚未保存的修改，计算机突然断电',
    '尚未写入非易失存储的修改可能丢失，写入过的旧版仍在',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 95 + 172 * j
          return (
            face(x - 68, 25, 136, 89, 'slate', show && !j ? '#1c3949' : ivory) +
            (show && !j
              ? t(x, 74, '断电', light, 16)
              : rep(3, (i) => r(x - 48, 40 + i * 14, 96 - 9 * i, 6, gray)) +
                (j ? '' : r(x - 48, 82, 63, 6, teal) + r(x - 48, 95, 39, 6, teal))) +
            t(x, 137, j ? '已写入磁盘' : '易失性内存', edge, 13)
          )
        }) +
        split(180, 11, 128) +
        proof(show, '绿色代表刚输入且没有保存的内容', '新修改只在内存中，断电后最容易丢失')
      )
    }
  )
  read(
    'PX244a',
    '一颗卫星向接收机单向播发信号，接收机时钟有一微秒的偏差',
    '伪距误差的大小等于光速乘钟差的绝对值，单程没有二分之一因子',
    (show) => {
      return (
        inkSky.sky(360, 149) +
        inkSky.orbiter(56, 36, 1.55, -16) +
        arrow(82, 60, 206, 98, sun, 2.6) +
        inkSky.globe(248, 101, 42) +
        ball(209, 98, 5, 'ochre') +
        t(211, 36, '接收机钟差 1 μs', ice, 14) +
        (show
          ? t(76, 106, '3 × 10⁸ m/s', mint, 13) + t(96, 132, '× 10⁻⁶ s', sun, 14)
          : t(77, 123, '单程测距', ice)) +
        proof(show, '卫星发出时间戳，接收机记录到达时刻', '伪距偏差约为 c|Δt| = 300 m')
      )
    }
  )
})()
;
// guide-sketch-space.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    pine,
    teal,
    mint,
    ice,
    blue,
    brick,
    orange,
    rust,
    peach,
    warm,
    sun,
    rep,
    p,
    l,
    o,
    ellipse,
    g,
    f,
    group,
    r,
    dot,
    t,
    label,
    dash,
    arrow,
    dim,
    curve,
    xy,
    ball,
    panel,
  } = islandInk

  const { face, meter, pad } = benchInk

  const { PI, cos, sin, max, sqrt } = Math
  const { read, proof, velocity } = studyInk

  const { charge } = inkStation

  read(
    'PX311a',
    '电子在相同制备条件下进入探测区的长期频率约为百分之三十',
    '一百次的期望计数约为三十，每次实际计数会有波动',
    (show) => {
      return (
        face(12, 9, 145, 138, 'slate', '#1c4149') +
        rep(100, (j) =>
          dot(
            27 + 12.5 * (j % 10),
            24 + 11.8 * Math.floor(j / 10),
            3.6,
            show && ((j * 37 + 13) % 101) ** 3 % 101 < 30 ? sun : '#729596'
          )
        ) +
        (show
          ? t(251, 34, '平均个数', edge, 14) +
            t(251, 69, '100 × 0.30 ≈ 30', teal, 14) +
            t(251, 105, '单次会有波动', brick, 13) +
            t(251, 131, '左图仅示意', edge, 13)
          : meter(177, 28, 161, '长期命中比例', '约 30%') + t(254, 116, '再发 100 个电子', ink, 14)) +
        proof(show, '制备条件保持不变，预测下一批的计数', '重复多批时平均约 30 个，单批未必恰好 30 个')
      )
    }
  )
  read(
    'PX312a',
    '两个低速物体的质量不同，动量大小相同',
    '两物体的德布罗意波长都等于普朗克常量除以动量大小',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 42 + 71 * j
          return (
            ball(40, y, j ? 24 : 10, j ? 'ochre' : 'slate') +
            velocity(77, y, 87, '动量 p') +
            (show
              ? curve((z) => [185 + 151 * z, y + 13 * sin(6 * PI * z)], 0, 1, j ? brick : blue, 2, 108) +
                dim(185, y - 20, 235.3, y - 20, gray) +
                label(210, y - 16, 'λ', edge, 13)
              : t(250, y + 5, '物质波波长？', edge))
          )
        }) + proof(show, '两物体的速度不必相同，只比较动量大小', 'λ = h/p，动量大小相等，波长就相同')
      )
    }
  )
  read(
    'PX313a',
    '位置的标准差缩小到原来的三分之一，考查动量标准差的理论下界',
    '动量标准差的理论下界与位置标准差成反比，因此增为三倍',
    (show) => {
      const bell = (x, w, scale, c) =>
        curve((a) => [x + w * a, 118 - scale * Math.exp(-0.5 * a * a)], -3, 3, c, 2.3)
      return (
        pad(7, 8, 346, 135) +
        rep(2, (i) => {
          const x = 95 + 170 * i
          return (
            arrow(x - 76, 118, x + 76, 118, edge, 1.5) +
            (i && !show
              ? t(x, 74, '动量下界？', edge)
              : bell(x, i ? 8 : 24, i ? 78 : 26, gray) +
                bell(x, i ? 24 : 8, i ? 26 : 78, teal) +
                label(x, 28, i ? '下界 ×3' : 'Δx ÷3', pine, 13)) +
            label(x, 139, i ? '动量分布' : '位置分布', edge, 13)
          )
        }) +
        proof(show, '灰线为原分布，绿色为改变后，示意取等号的情形', 'Δp ≥ ℏ/(2Δx)，理论下界增为 3 倍')
      )
    }
  )
  read(
    'PX314a',
    '按价夸克模型，用一个上夸克和两个下夸克组成核子',
    '一个正三分之二元电荷与两个负三分之一元电荷相加为零，得到中子的电荷',
    (show) => {
      return (
        o(94, 76, 64, ice, edge, 2) +
        rep(3, (j) => {
          const [x, y] = xy(94, 76, 33, j * 120 - 90)
          return ball(x, y, 19, j ? 'azure' : 'clay') + label(x, y + 5, j ? 'd' : 'u', ink, 15)
        }) +
        rep(
          3,
          (j) =>
            panel(188, 19 + j * 40, 148, 33, j ? 'azure' : 'clay') +
            label(
              261,
              41 + j * 40,
              show ? (j ? 'd  −e/3' : 'u  +2e/3') : j ? '下夸克 d' : '上夸克 u',
              ink,
              14
            )
        ) +
        proof(show, '颜色只用于区分夸克种类，图示价夸克组合', '总电荷为 2e/3 − e/3 − e/3 = 0')
      )
    }
  )
  read(
    'PX315a',
    '初态总动量为零，所有可见产物的总动量向东，只有一个粒子未检出',
    '漏检粒子动量与可见总动量等大反向，因而向西',
    (show) => {
      return (
        pad(8, 7, 344, 139) +
        o(180, 78, 57, 'none', light, 5) +
        l(20, 78, 340, 78, gray, 1.3) +
        dot(180, 78, 6, ink) +
        arrow(182, 78, 294, 78, teal, 3.1) +
        t(272, 55, '可见总动量', teal, 13) +
        t(331, 66, '东', edge, 13) +
        t(29, 66, '西', edge, 13) +
        (show
          ? arrow(178, 78, 66, 78, rust, 3.1) +
            t(86, 55, '漏检粒子', brick, 13) +
            label(180, 114, '矢量和为零', edge, 13)
          : label(179, 113, '漏掉 1 个粒子', edge, 13)) +
        proof(show, '忽略外力冲量，初态总动量为零', '末态总动量仍为零，漏检粒子的动量向西')
      )
    }
  )
  function ship(x, y, k = 1) {
    return g(
      x,
      y,
      p('M0 -12H69L88 -7L100 0L88 7L69 12H0L6 0Z', edge, 1.6, ice) +
        f('M66 4H97L77 11H45V8H66Z', '#6fa5b3') +
        rep(3, (j) => panel(24 + 16 * j, -8, 12, 12, 'azure')) +
        f('M9 -8L-6 -20H17L31 -9ZM9 8L-6 20H17L31 9Z', orange) +
        r(1, -10, 9, 20, gray) +
        r(0, -5, 12, 10, peach),
      0,
      k
    )
  }
  read(
    'PX321a',
    '飞船相对地面向右运动，以 0.6 倍光速向前发射激光',
    '光速不变原理要求在两个惯性系中测得的真空光速都为 c',
    (show) => {
      return (
        inkSky.sky(360, 149) +
        inkSky.globe(41, 110, 31) +
        ship(62, 53, 0.94) +
        arrow(69, 19, 144, 19, mint) +
        t(177, 24, '0.6c', mint) +
        arrow(160, 53, 329, 53, sun, 2.7) +
        t(251, 41, '激光', sun, 13) +
        t(139, 99, show ? '飞船测得 c' : '飞船测量', ice, 14) +
        t(260, 129, show ? '地面测得 c' : '地面测量', mint, 14) +
        proof(show, '两名观察者分别在各自的惯性系中测量', '真空光速恒为 c，不能把飞船速度直接加上去')
      )
    }
  )
  read(
    'PX322a',
    '飞船的固有长度为 100 米，以 0.6c 沿船身方向飞行',
    '地面同时测量首尾位置，沿运动方向缩短到固有长度的 0.8 倍，即 80 米',
    (show) => {
      const hull = ship(0, 0)
      return (
        inkSky.sky(360, 149) +
        g(62, 42, group(hull, 'transform="scale(2 1)"')) +
        dim(50, 14, 262, 14, light) +
        t(305, 20, '100 m', ice, 14) +
        (show
          ? g(62, 101, group(hull, 'transform="scale(1.6 1)"')) +
            dash(52.4, 94, 52.4, 140, light) +
            dash(222, 103, 222, 140, light) +
            dim(52.4, 136, 222, 136, mint) +
            t(265, 140, '80 m', mint, 14) +
            t(288, 91, '同时测量', ice, 13)
          : t(119, 107, '地面所测长度？', ice) + arrow(224, 101, 309, 101, mint) + t(265, 91, '0.6c', mint)) +
        proof(show, '飞船静止时，沿船身方向测得 100 m', '地面测长 L = 100√(1 − 0.6²) m = 80 m')
      )
    }
  )
  read(
    'PX322b',
    '粒子相对实验室的速率为 0.8c，固有平均寿命为两微秒',
    '实验室计时比固有寿命长，时间延缓因子为三分之五，得三点三三微秒',
    (show) => {
      return (
        pad(8, 7, 344, 141) +
        rep(2, (j) => {
          const y = 43 + 69 * j
          return (
            t(57, y + 4, j ? '实验室' : '随粒子', edge, 14) +
            (show || !j
              ? panel(111, y - 14, j ? 200 : 120, 28, j ? 'azure' : 'jade') +
                label(j ? 211 : 171, y + 5, j ? '3.33 μs' : '2.0 μs', ink, 14)
              : ball(125, y, 8, 'ochre') + velocity(141, y, 131, '0.8c'))
          )
        }) +
        proof(show, '比较同一类粒子在两个参考系中的平均寿命', 'γ = 1/√(1 − 0.8²) = 5/3，实验室测得 3.33 μs')
      )
    }
  )

  read(
    'PX323a',
    '静止系统吸收并保留能量 9.0 × 10¹² 焦，最终相对地面仍静止',
    '系统增加的静能除以光速平方，得质量增加 10 的负四次方千克',
    (show) => {
      return (
        pad(8, 6, 344, 140) +
        rep(2, (j) => {
          const x = 77 + 201 * j
          return (
            face(x - 53, 36, 106, 74, 'slate', j ? warm : ice) +
            rep(9, (k) =>
              ball(x - 32 + 32 * (k % 3), 52 + 20 * Math.floor(k / 3), 6, j ? 'ochre' : 'azure')
            ) +
            t(x, 133, show ? (j ? 'm + Δm' : 'm') : j ? '末态静止' : '初态静止', edge, 13)
          )
        }) +
        arrow(140, 75, 214, 75, rust, 3) +
        label(177, 62, '吸收', brick, 13) +
        label(177, 23, show ? 'ΔE = Δmc²' : '9.0 × 10¹² J', brick) +
        proof(show, '比较静止系统吸收并保留能量前后的质量', 'Δm = ΔE/c² = 1.0 × 10⁻⁴ kg')
      )
    }
  )
  read(
    'PX324a',
    '同一类星体在前景星系团周围形成多个像，光谱相符，亮度变化有时差',
    '前景质量使光的传播路径弯曲，地球收到沿不同路径而来的光，形成多个像',
    (show) => {
      const cluster = (x, y) =>
        rep(5, (j) =>
          g(
            x + 20 * cos(j * 5),
            y + 13 * sin(j * 4),
            ellipse(0, 0, 11, 4, '#537086', 'none') + ball(0, 0, 3, 'ochre'),
            j * 47
          )
        )
      return (
        inkSky.sky(360, 149) +
        cluster(179, 76) +
        (show
          ? ball(36, 62, 6, 'ochre') +
            inkSky.globe(323, 82, 12) +
            p('M36 62Q150 16 179 26Q215 37 310 82M36 62Q155 134 179 122Q224 112 310 82', sun, 2.1) +
            t(47, 101, '同一光源', ice, 13) +
            t(319, 114, '地球', ice, 13)
          : rep(2, (i) => ball(173, 23 + 106 * i, 6, 'ochre')) +
            t(90, 26, '像 A', ice) +
            t(87, 135, '像 B', ice) +
            t(284, 66, '光谱相符', mint, 13) +
            t(284, 96, '亮度变化有时差', mint, 13)) +
        proof(show, '图中为前景星系团，两个像的亮度变化不同步', '引力透镜可产生多条光路，传播时间也可能不同')
      )
    }
  )
  read(
    'PX325a',
    '同一粒子以 0.8 倍光速运动，比较相对论动量与经典动量',
    '两式相除即为洛伦兹因子，速率为 0.8 倍光速时因子为三分之五',
    (show) => {
      return (
        pad(8, 7, 344, 137) +
        ball(54, 39, 12, 'ochre') +
        velocity(72, 39, 136, '0.8c') +
        rep(2, (j) => {
          const y = 77 + j * 41
          return (
            t(56, y + 5, j ? '相对论' : '经典', edge) +
            (show
              ? panel(108, y - 13, j ? 200 : 120, 26, j ? 'clay' : 'jade') +
                label(169, y + 5, j ? '(5/3)mv' : 'mv', ink)
              : t(205, y + 4, j ? 'γmv' : 'mv', j ? brick : teal))
          )
        }) +
        proof(show, '用同一质量和速度比较两种表达式', 'p相对论/p经典 = 1/√(1 − 0.8²) = 5/3')
      )
    }
  )
  read(
    'PX331a',
    '同一条谱线发射时的波长为五百纳米，观测时为七百五十纳米',
    '红移用波长增量除以发射波长，等于 0.50',
    (show) => {
      return (
        inkSky.sky(360, 148) +
        rep(2, (j) => {
          const y = 22 + 60 * j
          return (
            t(47, y + 25, j ? '观测' : '发射', ice, 14) +
            r(82, y, 233, 40, '#061d2e') +
            r(j ? 279 : 129, y + 2, 5, 36, j ? '#ff745a' : '#64f7c2') +
            t(j ? 232 : 181, y + 25, j ? '750 nm' : '500 nm', j ? peach : mint, 13)
          )
        }) +
        (show
          ? dim(131, 72, 281, 72, sun) + t(340, 76, 'λ', ice) + t(208, 140, 'Δλ = 250 nm', sun, 13)
          : t(223, 142, '波长向右增大', ice, 13)) +
        proof(show, '同一条谱线在两次记录中的颜色仅作示意', 'z = (750 − 500) ÷ 500 = 0.50')
      )
    }
  )
  read(
    'PX332a',
    '中心天体的质量远大于近圆轨道上的恒星，恒星的速率与轨道半径已知',
    '弱引力场内用万有引力提供向心力，消去恒星质量，可估算中心质量',
    (show) => {
      return (
        inkSky.sky(360, 149) +
        o(103, 78, 57, 'none', light, 1.6) +
        o(103, 78, 14, '#051b22', peach, 2.5) +
        t(103, 83, 'M', ivory) +
        dash(103, 62, 103, 22, ice) +
        t(89, 48, 'r', ice, 13) +
        ball(103, 21, 8, 'ochre') +
        arrow(114, 21, 175, 21, sun) +
        t(189, 26, 'v', sun, 14) +
        (show
          ? arrow(103, 30, 103, 62, mint, 2.5) +
            t(123, 51, 'F', mint) +
            t(256, 67, 'GMm/r² = mv²/r', ice, 14) +
            t(248, 111, '消去 m', mint)
          : t(260, 59, '近圆轨道', ice) + t(261, 99, '弱场近似', mint)) +
        proof(show, '示意图不按实际尺度绘制，中心质量占主导', 'M ≈ v²r/G，代入半径和速率即可估算')
      )
    }
  )
  read(
    'PX333a',
    '某星系外围一段的圆轨道速率近似恒定，比较 r 和 2r 内部的质量',
    '球对称近似下，轨道速率相同，半径加倍意味着内部总质量约加倍',
    (show) => {
      return (
        inkSky.sky(360, 149) +
        rep(64, (j) =>
          dot(
            87 + sqrt(j + 1) * 7 * cos(6 * j),
            74 + sqrt(j + 1) * 7 * sin(6 * j),
            j % 3 ? 0.9 : 1.8,
            j % 5 ? light : sun
          )
        ) +
        rep(2, (j) => {
          const R = 31 * (1 + j),
            y = 74 - R
          return (
            o(87, 74, R, 'none', j ? sun : mint, 1.5) +
            arrow(87, y, 132, y, j ? sun : mint, 2.5) +
            t(143, y + 5, 'v', j ? sun : mint, 13) +
            t(87, 74 + R - 5, j ? '2r' : 'r', j ? sun : mint, 13)
          )
        }) +
        t(256, 50, 'M(r) ≈ v²r/G', ice) +
        (show ? t(257, 91, 'M(2r) ≈ 2M(r)', sun) : t(253, 91, '两处速率相同', mint, 14)) +
        proof(show, '比较各圆轨道半径以内包含的总质量', '在这段轨道上 M(r) 与 r 近似成正比')
      )
    }
  )

  read(
    'PX334a',
    '电子和正电子初始近似静止，湮灭后输出两个光子',
    '两光子反向且能量相等，总能量为 1.022 兆电子伏，每个光子为 0.511 兆电子伏',
    (show) => {
      return (
        pad(8, 6, 344, 141) +
        charge(152, 43, true) +
        charge(208, 43, false) +
        label(80, 48, '0.511 MeV', blue, 14) +
        label(282, 48, '0.511 MeV', brick, 14) +
        arrow(180, 54, 180, 84, gray, 2.1) +
        (show
          ? rep(2, (i) => {
              const s = i ? 1 : -1
              return (
                curve((q) => [180 + s * q * 117, 104 + 10 * sin(PI * 6 * q)], 0, 1, teal, 2.4) +
                arrow(180 + 117 * s, 104, 180 + 147 * s, 104, teal) +
                label(180 + 95 * s, 137, '0.511 MeV', teal, 13)
              )
            }) + ball(180, 104, 7, 'ochre')
          : label(180, 115, '只产生两个光子', teal)) +
        proof(show, '初始总动量约为零，每个粒子静能已给出', '两光子动量等大反向，各分得 0.511 MeV')
      )
    }
  )
  read(
    'PX335a',
    '同一事件的两种信号到达地球时刻相差两秒，比较传播速度还需要什么',
    '只有扣除两种信号不同的发射时刻，才能比较它们的传播时间',
    (show) => {
      return (
        inkSky.sky(360, 149) +
        inkSky.globe(325, 70, 24) +
        ball(35, 70, 12, 'ochre') +
        rep(
          2,
          (j) =>
            arrow(65, 47 + 48 * j, 281 + j * 18, 47 + 48 * j, j ? mint : sun, 2.5) +
            t(44, 52 + 48 * j, j ? '乙' : '甲', ice, 13)
        ) +
        t(258, 25, '到达相差 2 s', ice, 13) +
        (show
          ? t(82, 25, '发射差未知', sun, 13) + t(179, 133, '传播时间 = 到达时刻 − 发射时刻', mint, 14)
          : t(177, 133, '同一事件的两种信号', ice, 14)) +
        proof(show, '空间传播示意，图中距离不代表时间间隔', '还需发射时刻差，并注意传播路径是否相同')
      )
    }
  )
  read(
    'PX341a',
    '行星在恒星周围的轨道上运动，比较四种基本相互作用',
    '天体近电中性，宏观电力大幅抵消。引力可远程累加，主导轨道运动',
    (show) => {
      return (
        inkSky.sky(360, 149) +
        ball(87, 77, 39, 'ochre') +
        inkSky.globe(270, 78, 23) +
        (show
          ? rep(2, (j) => label(j ? 270 : 87, 84, '+ −', ink, 15)) +
            arrow(134, 78, 172, 78, mint, 3) +
            arrow(237, 78, 199, 78, mint, 3) +
            t(188, 39, '两天体相互吸引', mint, 14) +
            t(179, 136, '天体通常近电中性', ice)
          : t(89, 139, '恒星', sun, 14) + t(267, 126, '行星', ice, 14)) +
        proof(show, '在天体尺度上，哪种相互作用能累积？', '电作用大幅抵消，引力可累积并主导轨道运动')
      )
    }
  )
  read(
    'PX342a',
    '两个理论对已有观测都能解释，但对新条件的预言不同',
    '预测相差大且实验误差小，两个理论更容易被区分',
    (show) => {
      return (
        pad(7, 5, 346, 142) +
        arrow(34, 119, 335, 119, edge, 1.7) +
        arrow(34, 120, 34, 17, edge, 1.7) +
        rep(2, (j) =>
          curve(
            (q) => [39 + q * 278, 110 - 51 * q + (j ? 1 : -1) * 49 * Math.max(0, (q - 0.4) / 0.6) ** 2],
            0,
            1,
            j ? blue : rust,
            2.4
          )
        ) +
        rep(4, (j) => {
          const x = 55 + j * 26,
            y = 110 - (51 * (x - 39)) / 278
          return dot(x, y, 3.6, ink) + dim(x, y - 8, x, y + 8, edge)
        }) +
        label(87, 53, '已有测量', edge, 13) +
        t(336, 23, '甲', brick) +
        t(336, 102, '乙', blue) +
        (show ? dim(286, 34, 286, 97, teal) + label(224, 72, '预言差距', teal, 13) : '') +
        proof(show, '两条曲线代表两套理论，横轴表示实验条件', '选两者预言差距明显大于测量误差的条件')
      )
    }
  )
})()
;
// guide-sketch-evidence.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    white,
    teal,
    fog,
    ice,
    blue,
    brick,
    rust,
    rep,
    p,
    l,
    o,
    g,
    f,
    r,
    t,
    label,
    tag,
    chip,
    dash,
    arrow,
    dim,
    ball,
    panel,
    split,
  } = islandInk

  const { face, pad } = benchInk
  const { vessel, tube, volumetric, bubbles, sediment, droplet, strip, glass, clear } = inkLab
  const { dropper, thermo } = benchChem
  const { cos, sin } = Math
  const { read, proof, route } = studyInk

  const { twin, aqua, vial, balance, funnel, arrowNote } = guideChem

  read(
    'CB11a',
    '密闭容器中的冰完全熔化，比较熔化前后的微观结构',
    '两侧水分子数相同，每个分子仍由两个氢原子和一个氧原子构成，改变的是排列和运动状态',
    (show) => {
      return (
        rep(2, (i) => {
          const x = 81 + i * 197
          return (
            face(x - 68, 14, 136, 105, 'slate', ice) +
            (!show && i
              ? t(x, 74, '怎样排列？', teal, 14)
              : rep(9, (j) => {
                  const a = x + 39 * ((j % 3) - 1) + (i ? 6 * sin(j) : 0),
                    b = 68 + 28 * (Math.floor(j / 3) - 1) + (i ? 4 * cos(j) : 0)
                  return aqua(a, b, 0.73, i ? j * 89 : (j % 2) * 180)
                })) +
            t(x, 141, i ? '液态水' : '冰', i ? teal : blue)
          )
        }) +
        arrowNote(155, 72, 205, '熔化') +
        proof(show, '红球为氧，灰球为氢，只画容器中的一小部分', '水分子本身不变，排列和运动状态改变')
      )
    }
  )
  read(
    'CB11b',
    '称取无水硫酸钠 14.2 克，求钠离子总数',
    '一个化学式单元对应两个钠离子，钠离子的物质的量是硫酸钠的两倍',
    (show) => {
      return (
        balance(76, 110, '14.2 g') +
        t(76, 137, 'Na₂SO₄', ink, 14) +
        (show
          ? t(245, 25, '0.10 mol Na₂SO₄', edge) +
            rep(2, (j) => panel(165, 45 + j * 49, 59, 38, 'iris') + label(194, 69 + j * 49, 'Na⁺', ink, 14)) +
            panel(235, 45, 96, 87, 'ochre') +
            label(283, 93, 'SO₄²⁻', ink, 16)
          : face(157, 31, 183, 94) + t(249, 62, '无水 Na₂SO₄', ink, 15) + t(249, 96, '142 g/mol', teal, 15)) +
        proof(show, '先求化学式单元的物质的量，再数 Na⁺', 'Na⁺ 数为 (14.2/142) × 2Nₐ = 0.20Nₐ')
      )
    }
  )
  read(
    'CB11c',
    '20 克重水由氘和氧十六组成，按质量数估算中子数',
    '每个氘核 1 个中子、氧十六核 8 个中子，总共 10 个，样品内共有 10 摩尔中子',
    (show) => {
      return (
        pad(10, 8, 147, 136) +
        l(82, 51, 42, 83, edge, 5) +
        l(82, 51, 122, 83, edge, 5) +
        ball(82, 51, 24, 'clay') +
        label(82, 56, '¹⁶O', ink, 16) +
        rep(2, (j) => ball(42 + j * 80, 83, 17, 'azure') + label(42 + j * 80, 88, '²H', ink, 14)) +
        t(82, 131, '²H₂¹⁶O', ink, 15) +
        (show
          ? route(
              [
                ['氘核', '2 − 1 = 1', teal],
                ['氧核', '16 − 8 = 8', brick],
                ['每个分子', '1 × 2 + 8', blue],
              ],
              168,
              15,
              183,
              42
            )
          : balance(259, 107, '20 g', ice, 7) + t(258, 133, '相对质量按质量数计', edge, 13)) +
        proof(show, '上标是质量数，下标表示原子个数', '20 g 对应 1 mol 重水，共有 10 mol 中子')
      )
    }
  )
  read(
    'CB11d',
    '标准状况下各取 5.6 升氧气和臭氧，求混合气体的分子总量',
    '相同温度和压强下，等体积的两种气体分子数相同，各为 0.25 摩尔',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 92 + j * 174
          return (
            face(x - 71, 15, 142, 91, 'slate', ice) +
            rep(6, (k) => {
              const a = x + 43 * ((k % 3) - 1),
                b = 42 + 38 * Math.floor(k / 3)
              return j
                ? g(a, b, ball(0, -5, 6) + ball(-10, 2, 6) + ball(10, 2, 6), k * 63)
                : twin(a, b, 'O', 7, k * 49)
            }) +
            t(x, 135, (j ? 'O₃  ' : 'O₂  ') + (show ? '0.25 mol' : '5.6 L'), j ? brick : teal)
          )
        }) + proof(show, '标准状况下，按理想气体计算分子总量', '分子共 (5.6 + 5.6) ÷ 22.4 = 0.50 mol')
      )
    }
  )
  read(
    'CB11e',
    '同温同压下氢气与氮气的体积比为一比三',
    '体积比等于物质的量比，分别给摩尔质量一份和三份权重',
    (show) => {
      return (
        rep(4, (j) => {
          const x = 57 + j * 82
          return (
            face(x - 35, 16, 70, 82, 'slate', ice) +
            rep(3, (i) =>
              twin(x + 8 * (i % 2 ? -1 : 1), 34 + i * 23, j ? 'N' : 'H', j ? 6.4 : 5.5, 19 + 145 * i)
            ) +
            t(x, 122, show ? (j ? '28' : '2') : j ? 'N₂' : 'H₂', j ? blue : edge) +
            (show ? t(x, 141, 'g/mol', edge, 12.5) : '')
          )
        }) + proof(show, '每个小室的温度、压强和体积都相同', 'M平均 = (2 + 3 × 28) ÷ 4 = 21.5 g/mol')
      )
    }
  )
  read(
    'CB11f',
    '氢氧化钠溶液的质量分数、密度与氢氧化钠的摩尔质量已给出',
    '假设取一升，溶液质量为 1100 克，其中溶质 110 克，对应 2.75 摩尔',
    (show) => {
      return (
        vial(84, 125, 'NaOH', 'water', 96, 110, 'azure') +
        (show
          ? route(
              [
                ['取 1 L', '1100 g 溶液', blue],
                ['取 10%', '110 g NaOH', brick],
                ['除以 M', '2.75 mol', teal],
              ],
              154,
              17,
              196,
              41
            )
          : route(
              [
                ['质量分数', '10%', blue],
                ['密度', '1.10 g/mL'],
                ['摩尔质量', '40 g/mol', teal],
              ],
              153,
              17,
              197,
              41
            )) +
        proof(show, '质量分数是溶质质量占溶液质量的比例', 'c = 110 ÷ 40 ÷ 1 = 2.75 mol/L')
      )
    }
  )
  read(
    'CB11g',
    '三摩尔氢气与一摩尔氧气按化学方程式反应，求生成水的物质的量',
    '一摩尔氧气消耗两摩尔氢气，剩余一摩尔氢气，生成两摩尔水',
    (show) => {
      return (
        pad(8, 6, 344, 143) +
        rep(3, (j) => twin(41, 35 + j * 42, 'H', 9)) +
        twin(121, 55, 'O', 11, 90) +
        label(72, 56, '+', ink, 17) +
        (!show ? t(108, 128, '3H₂ + O₂', edge) : '') +
        (show
          ? rep(2, (j) => aqua(266, 44 + j * 48, 1.23)) +
            t(266, 131, '2H₂O', teal) +
            p('M15 13H151V95H15Z', teal, 1.8, 'none', '4 3') +
            arrowNote(152, 61, 216, '恰好反应') +
            label(71, 143, '剩 1 mol H₂', brick, 13)
          : arrowNote(161, 61, 218, '反应') + t(273, 68, '水？', teal, 17)) +
        proof(show, '每组相连的小球代表 1 mol 分子，灰氢红氧', 'O₂ 先用完，最多生成 2 mol 水')
      )
    }
  )

  read(
    'CB12a',
    '比较同一种反应在不同温度下的速率，观察气体生成情况',
    '只改变温度，其他起始条件相同，比较生成等物质的量气体所需的时间',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 91 + j * 177
          return (
            vessel(x, 111, 96, 84, 0.52, 'water', bubbles(30, 74, 5), false) +
            thermo(x + 17, 94, 80, j ? 0.86 : 0.27) +
            t(x, 136, j ? '高温组' : '低温组', j ? brick : blue, 13) +
            (show ? label(x - 16, 90, '同浓度', edge, 13) + label(x - 18, 48, '等量', teal, 13) : '')
          )
        }) +
        split(180, 18, 118) +
        proof(
          show,
          '比较温度对反应速率的影响，哪些条件要相同？',
          '保持初始组成相同，比较生成等量气体所需时间'
        )
      )
    }
  )
  read(
    'CB12b',
    '无色溶液滴入酚酞后显红色，能否推出溶质一定是碱',
    '碳酸钠是盐，碳酸根水解使水溶液呈碱性，能够使酚酞显红色',
    (show) => {
      return (
        dropper(78, 61, 'water', 22) +
        vessel(76, 124, 88, 60, 0.65, 'pink') +
        t(75, 144, '未知溶液', edge, 13) +
        t(156, 36, '酚酞', brick, 14) +
        (show
          ? dropper(252, 61, 'water', 22) +
            vessel(251, 124, 88, 60, 0.65, 'pink') +
            label(251, 144, 'Na₂CO₃ 溶液', teal, 13) +
            label(158, 98, '都变红', brick, 13)
          : face(189, 39, 150, 78) + t(263, 70, '显碱性', brick) + t(263, 96, '溶质一定是碱？', edge, 13)) +
        proof(show, '找出一个能推翻“一定”的例子', 'Na₂CO₃ 是盐，水解使溶液显碱性')
      )
    }
  )
  read(
    'CB13a',
    '混有泥沙的食盐水，要留下澄清的食盐溶液',
    '用滤纸截留不溶的泥沙，溶于水的氯化钠进入滤液',
    (show) => {
      return (
        vessel(
          72,
          116,
          94,
          79,
          0.65,
          '#e1d5b9',
          sediment(4, 75, 86, 11, '#8c664a') +
            rep(17, (i) => r(12 + 32 * (1 + cos(29 * i)), 33 + 16 * (1 + sin(i * 13)), 3, 2, '#94745c'))
        ) +
        t(72, 139, '食盐水和泥沙', edge, 13) +
        arrowNote(131, 86, 189, show ? '过滤' : '分离') +
        (show
          ? vessel(259, 140, 85, 55, 0.45, 'water') +
            funnel(221, 22, '#8c664a', 1.05) +
            label(306, 52, '滤渣', brick, 13) +
            l(232, 48, 284, 49, brick, 1.3) +
            label(327, 130, '滤液', teal, 13) +
            l(283, 124, 305, 124, teal, 1.3)
          : vessel(269, 116, 94, 79, 0.65, 'water') + t(269, 139, '澄清的食盐水', teal, 13)) +
        proof(show, '先确定要保留的物质在哪一相', '泥沙留在滤纸上，Na⁺、Cl⁻ 随水进入滤液')
      )
    }
  )
  read(
    'CB13b',
    '两种互不相溶的液体静置分层，密度分别为 1.25 和 1.02 克每毫升',
    '有机相密度大于水相密度，位于下层',
    (show) => {
      return (
        g(
          90,
          6,
          p('M-10 17V28Q-58 47 -23 82L-5 101V136H5V101L23 82Q58 47 10 28V17Z', glass, 2, clear) +
            f('M-33 57H33Q32 69 21 81L3 100V112H-3V100L-21 81Q-32 69 -33 57Z', '#c2e7de') +
            f('M-28 42H28Q33 47 33 56H-33Q-33 47 -28 42Z', '#f5e0bb') +
            strip(-14, 5, 28, 15) +
            strip(-14, 111, 28, 10, 'slate') +
            r(-26, 46, 3, 11, white)
        ) +
        rep(2, (j) => {
          const y = 53 + j * 29
          return (
            dash(116, y, 166, y, gray) +
            label(186, y + 5, show ? (j ? '有机相' : '水相') : j ? '下层' : '上层', j ? teal : brick, 13)
          )
        }) +
        t(278, 31, '密度 / (g/mL)', edge, 13) +
        t(279, 66, '有机相 1.25', ink, 13) +
        t(280, 100, '水相 1.02', blue, 13) +
        proof(show, '颜色只用来区分液层，判断目标物所在的有机相', '1.25 ＞ 1.02，有机相在下层')
      )
    }
  )
  read(
    'CB13c',
    '难溶固体洗涤过程中，判断表面是否还有可检出的氯离子',
    '检验最后一次洗涤液，未观察到白色沉淀支持已洗净',
    (show) => {
      return (
        funnel(65, 22, '#e9e1db') +
        droplet(66, 104, 'water', 0.8) +
        t(65, 136, '洗涤固体', edge, 13) +
        arrow(111, 72, 147, 72, gray) +
        rep(3, (j) => {
          const x = 172 + j * 67
          return (
            (j === 2 && show ? chip(x - 28, 9, 56, 137, fog) : '') +
            tube(x, 109, 'water', 86, 34, 0.48) +
            t(x, 135, ['初次', '再次', '最后'][j], j === 2 && show ? teal : edge, 13)
          )
        }) +
        (show ? arrow(341, 69, 319, 69, brick, 2.5) : '') +
        proof(show, '洗涤液要分次收集，选哪一份检验 Cl⁻？', '检验最后一次洗涤液，确认 Cl⁻ 已低于检出限')
      )
    }
  )
  read(
    'CB13d',
    '氯化钾溶液中含有少量碳酸钾，除杂时不能引入其他盐',
    '用适量盐酸，碳酸根与氢离子反应，氯离子原来就有',
    (show) => {
      return (
        vessel(87, 126, 130, 85, 0.8, 'water', show ? bubbles(70, 55, 9) : '') +
        label(64, 93, 'K⁺', teal) +
        label(108, 93, 'Cl⁻', blue) +
        (show
          ? g(85, 37, dropper(0, 0, 'acid', 16), 0, 0.64) +
            label(136, 34, 'HCl', brick) +
            label(136, 70, 'CO₂', blue, 13) +
            t(252, 44, 'CO₃²⁻ + 2H⁺', brick, 16) +
            t(253, 82, '→ CO₂↑ + H₂O', teal, 15) +
            t(253, 121, '留下原有的 Cl⁻', edge, 13)
          : label(85, 116, 'CO₃²⁻', brick, 13) +
            label(88, 30, 'KCl 溶液', edge) +
            t(250, 62, '除去 CO₃²⁻', brick) +
            t(253, 99, '不引入新种类的盐', edge, 13)) +
        proof(show, '既要除去杂质，也要追踪试剂带入的离子', '适量盐酸能除去碳酸根，又不引入新阴离子')
      )
    }
  )

  read(
    'CB14a',
    '盛有无色液体的试剂瓶标签脱落，无法确认内容和危险性',
    '停止使用并报告老师，由实验室负责人员核实和处置',
    (show) => {
      return (
        vial(82, 124, '', 'water', 86, 110) +
        g(
          131,
          123,
          p('M-19 -13H26V15H-24V-7Z', gray, 1.5, ivory) + r(-13, -3, 29, 4, gray) + r(-13, 6, 18, 3, light),
          15
        ) +
        (show
          ? o(82, 79, 52, 'none', brick, 6) +
            l(45, 42, 119, 116, brick, 6) +
            t(258, 42, '停用', brick, 17) +
            t(258, 77, '报告老师', teal) +
            t(258, 112, '交由实验室核实', edge, 13)
          : t(249, 62, '标签已脱落', brick) + t(248, 93, '无色液体，成分未知', edge, 13)) +
        proof(show, '只凭外观无法确定物质的成分和风险', '不试用、不自行鉴定，也不倒回其他试剂瓶')
      )
    }
  )
  read(
    'CB14b',
    '澄清近中性的废液，实验记录显示仍含有银离子',
    '酸碱性和金属离子污染是两个判断条件，按实验室要求收集含银废液',
    (show) => {
      return (
        vessel(66, 118, 88, 84, 0.71, 'water') +
        label(65, 100, 'Ag⁺', edge, 15) +
        t(68, 139, '接近中性', teal, 13) +
        (show
          ? arrowNote(125, 78, 194, '分类') +
            vial(268, 129, '', 'water', 111, 112, 'ochre') +
            tag(269, 94, '含银废液', ink, 14, 84, ivory)
          : face(165, 24, 170, 101) +
            t(250, 49, '实验记录', edge, 13) +
            t(250, 80, '澄清、近中性', teal) +
            t(250, 106, '含有 Ag⁺', brick)) +
        proof(show, '观察到澄清，能否排除重金属污染？', '按实验室规定收集含银废液，不排入下水道')
      )
    }
  )
  read(
    'CB15a',
    '用 250 毫升容量瓶配制每升 0.200 摩尔的氯化钠溶液，计算所需理论质量',
    '溶液体积换成升后先求氯化钠的物质的量，再由摩尔质量换成克',
    (show) => {
      return (
        volumetric(75, 128, 'water', 1.03) +
        label(74, 144, '250 mL', blue, 13) +
        balance(250, 115, show ? '2.925 g' : '？ g') +
        t(249, 30, show ? '0.0500 mol NaCl' : '0.200 mol/L NaCl', teal) +
        t(252, 139, '58.5 g/mol', edge, 13) +
        proof(show, '标线对应最终溶液的体积，计算时用升', '理论质量 = 0.200 × 0.250 × 58.5 = 2.925 g')
      )
    }
  )
  read(
    'CB15b',
    '眼睛位于容量瓶刻度线下方，沿视线看到凹液面最低点与标线重合',
    '仰视看似相切时液面已高于标线，溶质的量固定，实际浓度偏低',
    (show) => {
      return (
        volumetric(43, 132, 'water', 0.92, -7, false) +
        dash(52, 49, 119, 15, light) +
        dash(52, 69, 119, 141, light) +
        r(122, 15, 81, 130, clear) +
        f('M122 43Q162 78 203 43V145H122Z', ice) +
        p('M122 43Q162 78 203 43', teal, 2.2) +
        strip(115, 15, 7, 130) +
        strip(203, 15, 7, 130) +
        l(197, 81, 216, 81, brick, 3) +
        p('M279 119Q301 96 325 119Q301 141 279 119Z', ink, 1.8, ivory) +
        o(293, 119, 7, teal, ink) +
        dash(286, 116, 161, 60, blue, 1.8) +
        label(276, 143, '仰视', blue, 13) +
        (show
          ? dash(122, 81, 202, 81, brick) +
            dim(146, 61, 146, 81, rust) +
            label(273, 44, '液面高于标线', teal, 13) +
            label(166, 109, 'V 偏大', brick, 13)
          : label(251, 72, '刻度线', brick, 13) + t(276, 32, '瓶颈放大', edge, 13)) +
        proof(show, '红色是靠近眼睛一侧的刻度线，虚线为视线', '溶质不变，定容体积偏大，浓度偏低')
      )
    }
  )
  read(
    'CB15c',
    '把每升 2.00 摩尔的原液稀释到 100 毫升，目标浓度每升 0.300 摩尔',
    '稀释前后溶质的物质的量相等，需要量取原液 15.0 毫升',
    (show) => {
      return (
        vessel(74, 115, 83, 79, 0.71, 'water') +
        volumetric(286, 116, 'water', 0.9) +
        t(74, 23, show ? '移取 15.0 mL' : '量取多少？', teal, 14) +
        label(73, 93, '原液', edge, 13) +
        t(74, 139, '2.00 mol/L', edge, 13) +
        t(285, 139, '0.300 mol/L', blue, 13) +
        label(286, 92, '100 mL', blue, 13) +
        arrowNote(124, 74, 240, '稀释') +
        (show ? label(184, 98, '0.0300 mol', teal, 14) : '') +
        proof(show, '100 mL 是稀释后溶液的总体积', 'c₁V₁ = c₂V₂，V₁ = 0.300 × 100/2.00 = 15.0 mL')
      )
    }
  )
})()
;
// guide-sketch-reactions.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    white,
    teal,
    fog,
    ice,
    blue,
    brick,
    rust,
    warm,
    honey,
    sun,
    rep,
    p,
    l,
    o,
    g,
    tint,
    layer,
    r,
    dot,
    t,
    sub,
    label,
    tag,
    chip,
    dash,
    arrow,
    ball,
    panel,
  } = islandInk

  const { face, pad } = benchInk
  const { vessel, tube, bubbles, sediment, bench, strip } = inkLab
  const { ppt, well, dropper, flame } = benchChem
  const { cos, sin } = Math
  const { read, proof, plot, measure } = studyInk

  const { charge } = inkStation

  const { node, twin, vial, balance, sign } = guideChem
  const { shells } = inkBonds

  read(
    'CB21a',
    '容器内有氧气分子和臭氧分子，只用一种颜色表示氧原子',
    '元素只有氧，物质有氧气和臭氧两种，所以是混合物',
    (show) => {
      const ozone = (x, y, a) => g(x, y, ball(0, -6, 8) + ball(-12, 2, 8) + ball(12, 2, 8), a)
      return (
        face(12, 10, 182, 131, 'slate', ice) +
        twin(55, 42, 'O', 9, 41) +
        ozone(132, 38, -15) +
        twin(120, 104, 'O', 9, -35) +
        ozone(50, 101, -37) +
        twin(168, 80, 'O', 9, 75) +
        ozone(89, 70, 22) +
        (show
          ? twin(234, 42, 'O', 9) +
            ozone(234, 87, 0) +
            t(291, 47, '氧气', edge) +
            t(291, 92, '臭氧', edge) +
            t(269, 128, '同素异形体', teal, 13)
          : t(273, 59, 'O₂ 和 O₃', ink, 17) + t(272, 95, '只含氧元素', blue, 13)) +
        proof(show, '数元素的种类，再数物质的种类', '一种元素、两种单质，合在一起是混合物')
      )
    }
  )
  read(
    'CB21b',
    '一种氧化物与强酸生成铝盐，与强碱溶液反应也能成盐',
    '氧化铝既能和酸反应成盐，也能和碱反应成盐，是两性氧化物',
    (show) => {
      return (
        vessel(181, 124, 74, 64, 0, 'water', sediment(8, 61, 57, 16, '#f0f0ed')) +
        t(181, 143, show ? 'Al₂O₃' : '氧化物', edge, 14) +
        rep(2, (i) => {
          const x = 53 + i * 252
          return (
            tube(x, 117, 'water', 74, 37, 0.55) +
            t(x, 137, i ? '铝酸盐' : '铝盐', teal, 13) +
            arrow(177 + i * 7, 48, x, 48, edge) +
            label(i ? 235 : 119, 36, i ? '强碱' : '强酸', i ? teal : brick, 14) +
            (show ? label(x, 95, i ? '铝酸根' : 'Al³⁺', ink, 13) : '')
          )
        }) +
        proof(show, '同一种氧化物分别与强酸、强碱反应', '两边都能发生对应的成盐反应，属于两性氧化物')
      )
    }
  )
  read(
    'CB21c',
    '胶体中混有可溶性小离子，设法除去小离子并保留胶粒',
    '选择合适的半透膜，小离子可扩散到膜外，胶粒留在膜内',
    (show) => {
      return (
        vessel(167, 136, 252, 111, 0.85, 'water', '', false) +
        (show
          ? rep(2, (j) => rep(12, (i) => r(111 + 113 * j, 17 + i * 8, 4, 5, gray))) +
            r(111, 112, 117, 3, gray) +
            label(170, 18, '半透膜袋', teal, 13) +
            arrow(141, 68, 77, 68, teal) +
            arrow(197, 92, 263, 92, teal)
          : t(169, 18, '胶粒和小离子', edge, 13)) +
        rep(5, (i) => ball(142 + 25 * (i % 3), 56 + 28 * Math.floor(i / 3), 10, 'ochre')) +
        rep(18, (i) =>
          dot(
            show ? 73 + 184 * (i % 2) + 19 * sin(i * 6.8) : 64 + (i % 2) * 177 + 14 * sin(i * 13),
            51 + ((i * 41) % 75),
            3,
            i % 2 ? teal : blue
          )
        ) +
        ball(315, 51, 9, 'ochre') +
        t(320, 78, '胶粒', edge, 13) +
        dot(316, 96, 3, teal) +
        t(323, 118, '小离子', edge, 13) +
        proof(show, '比较要保留的粒子与杂质的大小', '渗析时小离子可透过半透膜，胶粒留在袋内')
      )
    }
  )
  read(
    'CB21d',
    '三种含铁物质的转化，判断哪一种只需酸溶而不改变铁的价态',
    '氧化铁中的铁与三价铁离子的化合价相同，酸溶即可实现',
    (show) => {
      return (
        rep(3, (j) => {
          const y = 37 + 42 * j
          return (
            chip(13, y - 25, 334, 39, show && j === 0 ? fog : ivory) +
            (j === 0 ? panel(27, y - 17, 27, 26, 'sand') : ball(41, y - 5, 11, j === 1 ? 'jade' : 'ochre')) +
            t(93, y, ['Fe₂O₃', 'Fe²⁺', 'Fe³⁺'][j], ink) +
            arrow(129, y - 4, 184, y - 4, teal) +
            t(216, y, ['Fe³⁺', 'Fe³⁺', 'Fe'][j], blue) +
            (show ? t(289, y, ['+3 → +3', '+2 → +3', '+3 → 0'][j], j ? brick : teal, 13) : '')
          )
        }) + proof(show, '对照每条路径中铁元素的化合价', 'Fe₂O₃ 中的 Fe 已为 +3 价，酸溶不需转移电子')
      )
    }
  )
  function transfer(y, a, b, c, d, show, left, right) {
    return rep(2, (j) => {
      const Y = y + j * 80
      return (
        panel(29, Y - 23, 84, 40, j ? 'azure' : 'ochre') +
        label(71, Y + 3, j ? b : a, ink, 16) +
        arrow(125, Y - 3, 230, Y - 3, j ? blue : teal) +
        panel(241, Y - 23, 89, 40, j ? 'sand' : 'jade') +
        label(285, Y + 3, j ? d : c, ink, 16) +
        (show ? label(177, Y - 11, j ? right : left, j ? blue : teal, 13) : '')
      )
    })
  }
  read(
    'CB22a',
    '铁与铜离子反应生成亚铁离子和铜，分别跟踪两种元素',
    '铁失去两个电子，铜离子得到两个电子，铜离子是氧化剂',
    (show) => {
      return (
        transfer(40, 'Fe', 'Cu²⁺', 'Fe²⁺', 'Cu', show, '失 2e⁻', '得 2e⁻') +
        (show
          ? arrow(74, 61, 74, 92, brick) + label(111, 81, '2e⁻', brick)
          : label(171, 80, '谁是氧化剂？', edge, 13)) +
        proof(show, '确定反应物和对应产物，再看电荷变化', 'Cu²⁺ 得到电子被还原，因此是氧化剂')
      )
    }
  )
  read(
    'CB22b',
    '0.20 摩尔铝完全转化为铝离子，求氧化剂得到的电子总量',
    '每个铝原子失去三个电子，氧化剂得到相同数量的电子，即 0.60 摩尔',
    (show) => {
      return (
        shells(75, 69, 13, [2, 8, 3], 54, 'slate') +
        shells(281, 69, 13, [2, 8], 37, 'slate') +
        t(76, 143, 'Al', ink, 14) +
        t(282, 143, 'Al³⁺', teal, 14) +
        arrow(142, 76, 226, 76, edge) +
        (show
          ? rep(3, (j) => charge(151 + 30 * j, 49, true)) + t(181, 110, '失去 3e⁻', brick, 13)
          : t(180, 55, '0.20 mol', edge)) +
        proof(show, '比较转化前后每个粒子的电子数', '得失电子总量相等，0.20 × 3 = 0.60 mol')
      )
    }
  )
  read(
    'CB22c',
    '酸性溶液中高锰酸根与亚铁离子反应，求消耗量之比',
    '锰从正七价降到正二价，一个高锰酸根要接受五个亚铁离子提供的电子',
    (show) => {
      return (
        transfer(38, 'Fe²⁺', 'MnO₄⁻', 'Fe³⁺', 'Mn²⁺', show, '每个失 1e⁻', '每个得 5e⁻') +
        (show
          ? rep(5, (j) => ball(116 + j * 30, 71, 7, 'azure') + label(116 + j * 30, 75, '−', ink, 13)) +
            arrow(85, 59, 85, 88, brick, 2.4)
          : label(175, 75, '酸性溶液', ink, 13)) +
        proof(show, '图中只追踪 Fe、Mn 的转化，先不写配平系数', '1 mol MnO₄⁻ 需 5 mol 电子，消耗 5 mol Fe²⁺')
      )
    }
  )
  read(
    'CB22d',
    '一摩尔氯气转变为氯离子和次氯酸根，追踪两个氯原子',
    '同一份电子从升价的氯转到降价的氯，属于歧化反应，不能把两边相加',
    (show) => {
      return (
        pad(11, 8, 338, 133) +
        twin(77, 77, 'Cl', 17, 90) +
        t(76, 130, 'Cl₂', ink) +
        rep(2, (j) => {
          const y = 42 + j * 69
          return (
            arrow(98, 60 + 33 * j, 229, y, edge) +
            panel(239, y - 20, 82, 39, j ? 'clay' : 'jade') +
            label(280, y + 4, j ? 'ClO⁻' : 'Cl⁻', ink, 15) +
            (show ? label(165, y - 10, j ? '0 → +1' : '0 → −1', j ? brick : teal, 13) : '')
          )
        }) +
        (show ? arrow(224, 95, 224, 55, brick, 2.5) + label(196, 80, '1e⁻', brick, 13) : '') +
        proof(show, '只看氯元素，一份 Cl₂ 中的两个 Cl 去向不同', '只数一边，1 mol Cl₂ 转移 1 mol 电子')
      )
    }
  )
  read(
    'CB22e',
    '相同条件下三价铁离子氧化碘离子，反应明显向右进行',
    '三价铁离子作为氧化剂接受电子，氧化性强于生成的碘单质',
    (show) => {
      return (
        transfer(40, '2Fe³⁺', '2I⁻', '2Fe²⁺', 'I₂', show, '得 2e⁻', '失 2e⁻') +
        (show
          ? arrow(69, 94, 69, 60, brick, 2.7) +
            label(99, 82, '氧化剂', teal, 13) +
            label(282, 87, '氧化产物', blue, 13)
          : t(180, 81, '显著向右反应', edge, 13)) +
        proof(show, '区分氧化剂、还原剂和氧化产物', '在题给条件下，氧化性 Fe³⁺ ＞ I₂')
      )
    }
  )

  read(
    'CB23a',
    '比较固态与熔融态氯化钠的微观结构，判断离子能否自由移动',
    '晶体中的离子只能在平衡位置附近振动，熔融后离子可定向移动导电',
    (show) => {
      const pair = (x, y, plus) =>
        ball(x, y, plus ? 10 : 13, plus ? 'iris' : 'jade') + label(x, y + 5, plus ? '＋' : '−', ink, 13)
      return (
        face(17, 19, 144, 96, 'slate', ivory) +
        face(200, 19, 144, 96, 'slate', ice) +
        rep(12, (k) => {
          const i = k % 4,
            j = Math.floor(k / 4),
            plus = (i + j) % 2
          return (
            pair(44 + i * 30, 37 + j * 30, plus) +
            pair(225 + i * 31 + 5 * cos(7 * k), 40 + j * 28 + 5 * sin(k), [1, 3, 4, 6, 9, 10].includes(k))
          )
        }) +
        (show
          ? arrow(166, 81, 196, 81, brick) +
            label(181, 58, 'Δ', brick, 14) +
            arrow(267, 12, 317, 12, teal) +
            arrow(268, 122, 218, 122, blue)
          : '') +
        t(89, 143, show ? '晶体 · 位置固定' : 'NaCl 晶体', ink, 14) +
        t(273, 143, show ? '熔融 · 离子自由移动' : '熔融 NaCl', blue, 14) +
        proof(show, '能否导电，取决于有没有自由移动的带电粒子', 'NaCl 是电解质，晶体通常不导电，熔融后能导电')
      )
    }
  )
  read(
    'CB23b',
    '两种水溶液混合，检查哪些反应物应写成离子形式',
    '醋酸主要以分子形式存在，钠离子在反应前后不变，写净离子方程式时约去',
    (show) => {
      return (
        vessel(79, 118, 114, 96, 0.74, 'acid', '', false) +
        vessel(272, 118, 112, 96, 0.74, 'water', '', false) +
        t(176, 81, '＋', edge, 21) +
        t(79, 140, '醋酸溶液', brick, 14) +
        t(272, 140, '氢氧化钠溶液', teal, 14) +
        (show
          ? rep(
              2,
              (j) =>
                label(80, 78 + 27 * j, 'CH₃COOH', brick, 14) +
                label(249, 77 + 26 * j, 'Na⁺', edge, 14) +
                l(233, 69 + 26 * j, 265, 75 + 26 * j, brick, 2.5) +
                label(296, 77 + 26 * j, 'OH⁻', blue, 14)
            )
          : t(79, 87, 'CH₃COOH', ink, 16) + t(272, 87, 'NaOH', ink, 16)) +
        proof(show, '写成离子形式后，先约去没有发生变化的粒子', 'CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O')
      )
    }
  )
  read(
    'CB23c',
    '缓慢加入盐酸并充分搅拌，将碳酸根和氢离子按物质的量配对',
    '每一份氢离子只够把等量碳酸根转为碳酸氢根，还有一半碳酸根没有反应',
    (show) => {
      return (
        dropper(79, 57, 'acid', -20) +
        vessel(80, 144, 93, 66, 0.7, 'water', '', false) +
        label(80, 120, 'CO₃²⁻', teal) +
        label(104, 32, 'H⁺', brick) +
        t(165, 34, show ? '结合 H⁺' : 'H⁺', brick, 14) +
        t(165, 110, show ? '反应后' : 'CO₃²⁻', teal, 14) +
        rep(2, (j) => {
          const x = 197 + j * 78
          return (
            panel(x, 89, 70, 31, show && !j ? 'azure' : 'jade') +
            label(x + 35, 110, show && !j ? 'HCO₃⁻' : '0.50', ink, 14) +
            (!j
              ? panel(x, 13, 70, 31, 'clay') +
                label(x + 35, 34, '0.50', ink, 14) +
                arrow(x + 35, 47, x + 35, 85, brick)
              : '')
          )
        }) +
        t(262, 141, show ? '右侧剩余 0.50 mol' : '单位为 mol', edge, 13) +
        proof(show, '酸慢慢加到碳酸钠中，先看第一步是否完成', '生成 0.50 mol HCO₃⁻，还剩 0.50 mol CO₃²⁻')
      )
    }
  )
  read(
    'CB23d',
    '无色、澄清、酸性分别给出了什么限制，逐一核对各组离子',
    '钡离子与硫酸根会沉淀，碳酸根会与酸反应，第三组离子可大量共存',
    (show) => {
      const groups = ['Ba²⁺ + SO₄²⁻', 'CO₃²⁻ + H⁺', 'Na⁺、K⁺、NO₃⁻']
      return (
        well(49, 123, 'acid') +
        label(49, 88, 'H⁺', brick) +
        t(49, 144, '澄清无色', edge, 13) +
        rep(3, (j) => {
          const y = 15 + 45 * j
          return (
            chip(99, y, 246, 40, !show ? ivory : j === 2 ? fog : warm) +
            t(111, y + 25, groups[j], ink, 14, 'start') +
            (show ? t(330, y + 24, ['沉淀', '与酸反应', '可共存'][j], j === 2 ? teal : brick, 13, 'end') : '')
          )
        }) +
        proof(show, '把题干里的 H⁺ 加入每组选项一起检查', '无明显反应的一组，才可能大量共存')
      )
    }
  )
  function testTrace(first, second, step1, step2, show) {
    return rep(3, (j) => {
      const x = 43 + j * 135
      return (
        tube(x, 120, 'water', 97, 42, 0.36 + 0.13 * j, j === 2 ? ppt(0.72) : '') +
        t(x, 142, j === 0 ? '样品' : j === 1 ? '无沉淀' : '白色沉淀', ink, 13) +
        (j
          ? sign(
              x - 104,
              61,
              x - 31,
              j === 1 ? first : second,
              show ? (j === 1 ? step1 : step2) : '',
              j === 1 ? brick : teal
            )
          : '')
      )
    })
  }
  read(
    'CB23e',
    '先加稀盐酸无沉淀，再加氯化钡溶液后产生白色沉淀',
    '先排除银离子的干扰，第二步的白色沉淀是硫酸钡，可推知原液含硫酸根',
    (show) => {
      return (
        testTrace('稀盐酸', 'BaCl₂', '排除 Ag⁺', 'BaSO₄', show) +
        proof(show, '先加的盐酸排除了哪一种干扰？', '已排除 Ag⁺ 干扰，BaSO₄ 白色沉淀说明有 SO₄²⁻')
      )
    }
  )
  read(
    'CB23f',
    '检验氯离子时，比较两种酸分别会带入什么粒子',
    '稀盐酸本身带入氯离子，即便原样不含氯离子，加入硝酸银也能产生沉淀',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 48 + j * 68
          return (
            vial(51, y + 23, j ? '稀硝酸' : '盐酸', 'acid', 69, 60, j ? 'azure' : 'clay') +
            sign(99, y, 185, '酸化', show ? (j ? '带入 NO₃⁻' : '带入 Cl⁻') : '', j ? teal : brick) +
            tube(209, y + 23, 'water', 56, 26, 0.58) +
            sign(234, y, 301, 'AgNO₃', '', blue) +
            tube(325, y + 23, 'water', 56, 30, 0.62, show && !j ? g(0, 0, ppt(1), 0, 0.67) : '') +
            (show && j ? label(325, y + 9, '?', edge) : '')
          )
        }) + proof(show, '哪一种试剂会让检验结果不再可靠？', '盐酸引入 Cl⁻，可能让不含 Cl⁻ 的样品也出现沉淀')
      )
    }
  )

  const co2 = (x, y, a = 0) =>
    g(x, y, ball(-15, 0, 9, 'clay') + ball(0, 0, 9, 'slate') + ball(15, 0, 9, 'clay'), a)
  read(
    'CB24b',
    '过氧化钠吸收二氧化碳，求反应释放的氧气量',
    '方程式中过氧化钠与氧气的计量数为二比一，零点四摩尔过氧化钠可放出零点二摩尔氧气',
    (show) => {
      return (
        pad(10, 8, 340, 135) +
        co2(47, 42, -13) +
        co2(47, 86, 23) +
        t(49, 129, 'CO₂ 足量', ink, 13) +
        arrow(81, 65, 121, 65, edge) +
        vial(177, 108, 'Na₂O₂', '#fff1a2', 82, 91, 'ochre') +
        t(178, 129, '0.40 mol', ink, 14) +
        arrow(230, 65, 274, 65, edge) +
        (show
          ? twin(309, 62, 'O', 14, 17) + t(308, 129, '0.20 mol', teal, 14) + label(247, 41, '2∶1', edge, 15)
          : t(307, 71, 'O₂', edge, 19) + t(306, 129, '? mol', ink, 14)) +
        proof(show, '每消耗两份 Na₂O₂，能放出几份 O₂？', '2Na₂O₂ + 2CO₂ → 2Na₂CO₃ + O₂')
      )
    }
  )
  read(
    'CB24c',
    '碳酸钠和碳酸氢钠各零点一摩尔，分别加入足量盐酸',
    '每个化学式含一个碳原子，碳全部变为二氧化碳，两者产气量相同',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 43 + j * 69
          return (
            vial(54, y + 29, j ? 'NaHCO₃' : 'Na₂CO₃', '#e9ece5', 86, 62, 'slate') +
            t(138, y + 7, '0.10 mol', ink, 14) +
            sign(177, y + 3, 261, show ? (j ? '1 份 H⁺' : '2 份 H⁺') : '足量盐酸', '', blue) +
            (show ? co2(305, y - 8) + t(305, y + 24, '0.10 mol', teal, 13) : t(301, y + 7, 'CO₂ ?', edge, 15))
          )
        }) + proof(show, '分别追踪两种盐中碳元素的去向', 'CO₂ 之比为 1∶1，消耗的 H⁺ 之比为 2∶1')
      )
    }
  )
  read(
    'CB24d',
    '一份未知盐进行焰色试验，观察到明亮黄色，判断所能得到的信息',
    '黄色只能提示钠元素可能存在，不能确定阴离子种类，也不能排除钾元素',
    (show) => {
      return (
        face(9, 8, 148, 136, 'slate', '#1b3d4e') +
        rep(5, (i) => r(36 + i * 21, 31 + ((i * 13) % 20), 2.5, 3, sun)) +
        strip(65, 108, 36, 21) +
        strip(41, 128, 85, 9) +
        tint(0.15, o(83, 76, 47, sun)) +
        flame(83, 107, 2.7).replaceAll(islandInk.orange, '#ffc027').replaceAll(sun, '#fff085') +
        l(83, 71, 134, 49, white, 2) +
        o(82, 71, 5, 'none', white, 2) +
        strip(129, 41, 23, 10, 'sand') +
        t(253, 44, '焰色显黄色', ink, 16) +
        (show
          ? face(176, 56, 159, 27, 'slate', '#192e40') +
            r(280, 58, 3, 23, sun) +
            r(285, 58, 2, 23, honey) +
            t(254, 109, '钠的特征黄光示意', brick, 14) +
            t(255, 135, '还应排除污染', edge, 13)
          : t(254, 89, '未知盐样品', edge, 14)) +
        proof(show, '仅靠这次观察，能确定盐的组成吗？', '可能有钠，不能确定阴离子的种类，也不能排除钾')
      )
    }
  )
  read(
    'CB24e',
    '一个四氧化三铁化学式单位中有三个铁原子、四个氧原子',
    '四个氧合计为负八价，对应一个二价铁和两个三价铁，每摩尔含两摩尔三价铁',
    (show) => {
      return (
        face(14, 10, 331, 129, 'slate', ivory) +
        rep(3, (j) =>
          node(105 + 72 * j, 44, show ? (j ? 'Fe³⁺' : 'Fe²⁺') : 'Fe', 24, j && show ? 'ochre' : 'slate')
        ) +
        rep(4, (j) => node(68 + 73 * j, 105, show ? '−2' : 'O', 21, 'clay')) +
        (show ? label(303, 50, '合计 +8', teal, 13) : t(298, 48, 'Fe₃O₄', ink, 14)) +
        proof(show, '只表示原子个数，不表示晶体结构', '每 1 mol Fe₃O₄ 酸溶给出 2 mol Fe³⁺')
      )
    }
  )
  read(
    'CB24f',
    '零点一摩尔铜与过量氯化铁反应，铜失去的电子由三价铁离子接收',
    '每个铜原子失去两个电子，恰好被两个三价铁离子接收，消耗零点二摩尔铁离子',
    (show) => {
      return (
        transfer(
          40,
          'Cu',
          show ? '2Fe³⁺' : 'Fe³⁺',
          'Cu²⁺',
          show ? '2Fe²⁺' : 'Fe²⁺',
          show,
          '失 2e⁻',
          '共得 2e⁻'
        ) +
        (show
          ? rep(2, (j) => charge(133 + 46 * j, 75, true) + arrow(152 + 46 * j, 62, 152 + 46 * j, 89, brick)) +
            t(284, 81, '每个得 1e⁻', teal, 13)
          : label(177, 78, 'Cu 共 0.10 mol', ink, 14)) +
        proof(show, '分开看铜和铁的去向，按电子守恒补齐系数', '1 份 Cu 对应 2 份 Fe³⁺，消耗 0.20 mol Fe³⁺')
      )
    }
  )
  read(
    'CB24g',
    '十克铁铜混合样品与过量稀盐酸反应，收集到零点一摩尔氢气',
    '只有铁放出氢气，每一摩尔铁放出一摩尔氢气，铁的质量为五点六克，占百分之五十六',
    (show) => {
      return (
        balance(76, 124, '10.0 g', '#819592', 22) +
        rep(6, (i) => r(52 + i * 9, 68 + ((i * 3) % 12), 7, 5, '#b56942')) +
        label(77, 44, 'Fe、Cu', ink, 15) +
        sign(143, 93, 211, '稀盐酸', '足量', brick) +
        vessel(
          269,
          131,
          92,
          91,
          0.67,
          show ? 'ferrous' : 'water',
          bubbles(51, 72, 7) + (show ? sediment(13, 88, 60, 12, '#ba643b') : '')
        ) +
        t(267, 24, '0.10 mol H₂', ink, 14) +
        (show ? label(267, 105, '剩余 Cu', rust, 13) : '') +
        proof(show, '从气体的量反推参与反应的金属质量', 'Fe 为 0.10 mol，质量分数为 5.6 ÷ 10.0 = 56%')
      )
    }
  )
  read(
    'CB24h',
    '向一摩尔铝离子的溶液中加入三点五摩尔氢氧根，求剩余沉淀的量',
    '加入三摩尔氢氧根时沉淀最多，之后每加一摩尔氢氧根溶解一摩尔沉淀',
    (show) => {
      const x = (n) => 54 + n * 64,
        y = (n) => 122 - n * 77
      return (
        plot(54, 122, 272, 84, '', 'n [Al(OH)₃] / mol') +
        t(42, 139, '0', edge, 13) +
        t(141, 142, 'n (OH⁻) / mol', edge, 13) +
        t(41, 50, '1', edge, 13) +
        (show
          ? l(x(0), y(0), x(3), y(1), teal, 3.4) +
            l(x(3), y(1), x(4), y(0), brick, 3.4) +
            measure(x(3), y(1), x(3), 122) +
            measure(54, y(0.5), x(3.5), y(0.5)) +
            dot(x(3.5), y(0.5), 4, brick) +
            label(32, y(0.5) + 5, '0.5', brick, 13) +
            t(x(3), 142, '3', edge, 13) +
            t(x(4) + 5, 141, '4', edge, 13) +
            label(x(3.5) + 16, 68, '3.5', brick, 13)
          : t(159, 73, 'Al³⁺ 起始为 1 mol', ink, 14) + label(x(3.5), 38, '3.5 mol', brick, 14)) +
        dash(x(3.5), show ? y(0.5) : 45, x(3.5), 122, brick, 1.6) +
        proof(show, '横轴表示累计加入的 OH⁻，纵轴表示沉淀', '先生成 1 mol，再溶解 0.5 mol，剩 0.5 mol')
      )
    }
  )
})()
;(() => {
  guideSteps(
    'CB24a',
    '模拟，少量钠在足量稀硫酸铜溶液表面反应，判断产生的固体',
    '钠与水反应，生成的氢氧根和铜离子结合为蓝色氢氧化铜沉淀。',
    (done) => {
      const { bench, vessel, bubbles, sediment } = inkLab
      const {
        ball,
        tag,
        layer,
        dash,
        sub,
        t,
        edge,
        ink,
        blue,
        teal,
        label,
        gray,
        arrow,
        l,
        p,
        o,
        white,
        warm,
      } = islandInk
      return (
        bench(142, 224, 68) +
        vessel(
          180,
          142,
          159,
          106,
          0.66,
          'cu',
          layer(
            'surface',
            (done ? '' : ball(51, 35, 7, 'slate')) +
              bubbles(33, 45, 4, blue) +
              bubbles(58, 33, 4, blue) +
              bubbles(75, 42, 5, blue)
          ) + (done ? sediment(3, 103, 153, 14, '#346ba8', '#174791') : '')
        ) +
        (done
          ? t(180, 112, 'Cu²⁺ + 2OH⁻', ink, 14, 'middle', 650) + arrow(180, 115, 180, 129, teal, 2, 6)
          : t(180, 112, '稀 CuSO₄ 溶液', ink, 14, 'middle', 650)) +
        t(92, 21, done ? 'Na 先与水反应' : '少量 Na', ink, 13) +
        p('M143 18H158L154 60', edge, 1.5) +
        tag(279, 20, '模拟现象', teal, 13, 79, '#d9f3e9') +
        p('M184 58L210 42H266', blue, 1.4) +
        sub(291, 46, done ? 'H₂' : '气泡', blue) +
        (done
          ? t(305, 104, 'Cu(OH)₂', blue, 13) + p('M236 135L282 113H329', ink, 1.3)
          : t(309, 106, '固体？', ink, 14) +
            dash(240, 121, 319, 121, edge, 1.4) +
            o(235, 121, 3.5, white, edge, 1.5))
      )
    },
    162
  )
})()
;
// guide-sketch-elements.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    white,
    teal,
    mint,
    fog,
    ice,
    blue,
    sea,
    brick,
    peach,
    sun,
    plum,
    rep,
    p,
    l,
    g,
    r,
    dot,
    t,
    label,
    chip,
    dash,
    arrow,
    path,
    ball,
    panel,
  } = islandInk

  const { face, pad } = benchInk
  const { vessel, bubbles, sediment, strip, glass, clear } = inkLab
  const { well, rack } = benchChem

  const { read, proof } = studyInk

  const { node, twin, aqua, vial, funnel, arrowNote, sign } = guideChem

  read(
    'CB25a',
    '新制氯水使紫色石蕊溶液先变红、后褪色，按时间顺序解释两次变化',
    '先变红是酸性的表现，后褪色与次氯酸等氧化性成分破坏色素有关',
    (show) => {
      return (
        rack(13, 127, 334) +
        rep(3, (j) => {
          const x = 61 + j * 119
          return (
            well(x, 128, ['litmus', 'red', 'water'][j]) +
            label(x, 44, ['紫色', '红色', '褪色'][j], ink, 13) +
            (j
              ? arrow(x - 89, 96, x - 32, 96, j === 1 ? brick : teal) +
                label(x - 59, 87, j === 1 ? '先' : '后', ink, 13) +
                (show ? label(x - 59, 116, j === 1 ? '酸性' : '氧化性', j === 1 ? brick : teal, 13) : '')
              : '')
          )
        }) +
        proof(show, '同一份溶液出现两次变化，分别寻找证据', '先由 H⁺ 使指示剂变红，再由 HClO 等氧化色素')
      )
    }
  )
  const oxochloride = (x, y) =>
    g(
      x,
      y,
      ball(-15, 0, 14, 'jade') +
        ball(10, 0, 12, 'clay') +
        p('M-30 -20h-5v40h5M24 -20h5v40h-5', edge, 1.7) +
        label(36, -13, '−', ink, 15)
    )
  read(
    'CB25b',
    '从次氯酸钙化学式读出钙离子与次氯酸根的个数关系',
    '括号外的二作用于整个次氯酸根，零点一摩尔次氯酸钙含零点二摩尔次氯酸根',
    (show) => {
      return (
        face(13, 14, 133, 126, 'slate', ivory) +
        t(76, 67, 'Ca(ClO)₂', ink, 23) +
        l(61, 79, 123, 79, brick, 2.8) +
        t(82, 114, '0.10 mol', edge, 14) +
        arrow(150, 77, 182, 77, edge) +
        node(209, 77, 'Ca²⁺', 22, 'iris') +
        (show
          ? rep(2, (i) => oxochloride(294, 42 + 70 * i)) + label(295, 80, '2 个 ClO⁻', teal, 13)
          : oxochloride(292, 59) + t(294, 116, '几个 ClO⁻ ?', ink, 14)) +
        proof(show, '比较阳离子和阴离子所带的电荷', '0.10 mol × 2 = 0.20 mol ClO⁻')
      )
    }
  )
  const nh3 = (x, y, k = 1) =>
    g(
      x,
      y,
      ball(0, -6, 11, 'azure') + ball(-12, 4, 6, 'slate') + ball(12, 5, 6, 'slate') + ball(-1, 9, 6, 'slate'),
      0,
      k
    )
  read(
    'CB25c',
    '硫酸铵与大量熟石灰混合储用时，判断哪种养分可能流失',
    '铵根中的氮可转入氨分子，氨挥发会造成铵态氮损失',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 62 + j * 110
          return (
            p(`M${x - 29} 42l8 -15h42l9 15l7 79h-74Z`, ink, 2, j ? ivory : '#e7ede4') +
            strip(x - 27, 23, 54, 11, j ? 'slate' : 'sand') +
            t(x, 74, j ? '熟石灰' : '硫酸铵', ink, 14) +
            label(x, 99, show ? (j ? 'OH⁻' : 'NH₄⁺') : j ? 'Ca(OH)₂' : '(NH₄)₂SO₄', j ? blue : teal, 13)
          )
        }) +
        t(117, 80, '＋', edge, 17) +
        arrow(220, 106, 285, 106, teal) +
        arrow(285, 97, 285, 67, teal) +
        (show ? nh3(284, 39, 1.4) + t(318, 81, 'NH₃', teal, 13) : t(284, 44, '气体？', ink, 14)) +
        proof(show, '结合熟石灰的碱性，追踪氮元素', 'NH₄⁺ + OH⁻ → NH₃↑ + H₂O，铵态氮流失')
      )
    }
  )
  function fountain(x, leak, show) {
    const height = leak ? 12 : 29
    return g(
      x,
      0,
      vessel(0, 145, 106, 38, 0.72, 'water', '', false) +
        p('M-13 83V73A33 33 0 1 1 13 73V83Z', glass, 2, clear) +
        p('M-25 37Q-21 22 -9 19', white, 3) +
        strip(-17, 79, 34, 10) +
        p('M0 132V45', glass, 8) +
        p('M0 132V45', '#77cce3', 4.5) +
        p(`M0 46V${46 - height}`, sea, 3) +
        rep(2, (j) => {
          const d = 2 * j - 1
          return (
            p(`M0 46 Q${d * 6} ${45 - height} ${d * 18} ${49 - height * 0.3}`, sea, 2) +
            dot(d * 19, 53 - height * 0.3, 2, sea) +
            (show ? arrow(d * 37, 95, d * 37, 117, blue, 2) : '')
          )
        }) +
        (leak && show
          ? arrow(60, 68, 13, 82, brick, 2.2) + label(57, 58, '空气', brick, 13) + r(9, 79, 4, 11, ivory)
          : show
            ? arrow(0, 115, 0, 65, teal)
            : '') +
        label(-56, 31, leak ? '漏气' : '密封', ink, 13)
    )
  }
  read(
    'CB25d',
    '同一组氨气喷泉模拟，密封和漏气时的水柱高度不同',
    '空气进入后瓶内压强增大，瓶内外压强差减小，大气压能推动的水柱变低',
    (show) => {
      return (
        fountain(89, false, show) +
        dash(173, 12, 173, 143, gray, 1.3) +
        fountain(263, true, show) +
        proof(show, '同样多的氨溶于水，为什么漏气时喷泉较低？', '空气进入瓶内，内外压强差减小，水柱变低')
      )
    }
  )
  const noMol = (x, y, extra = false) =>
    ball(x, y, 10, 'azure') + ball(x + 14, y + 8, 8, 'clay') + (extra ? ball(x - 14, y + 8, 8, 'clay') : '')
  read(
    'CB25e',
    '比较三种氮元素转化的起点和终点，辨认固氮过程',
    '只有从氮气转化为氨是把游离态氮转变为化合态氮',
    (show) => {
      return (
        rep(3, (j) => {
          const y = 31 + j * 47
          return (
            chip(10, y - 21, 340, 44, j || !show ? ivory : fog) +
            (j === 0 ? twin(48, y, 'N', 11) : j === 1 ? nh3(48, y) : noMol(48, y, true)) +
            t(101, y + 6, ['N₂', 'NH₃', 'NO₂'][j], ink, 14) +
            arrow(132, y, 185, y, teal) +
            t(223, y + 6, ['NH₃', 'NO', 'HNO₃'][j], ink, 14) +
            (show ? t(295, y + 6, !j ? '固氮' : '已化合', j ? edge : teal, 13) : '')
          )
        }) + proof(show, '图中只追踪氮元素，比较反应物的类别', '只有 N₂ → NH₃ 是游离态氮变为化合态氮')
      )
    }
  )
  read(
    'CB25f',
    '二氧化氮最终全部转为硝酸，借助氮、氧的化合价判断需氧量',
    '每个氮失一个电子，氧气每个分子得四个电子，需氧气零点一五摩尔',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 39 + j * 69
          return (
            (j ? twin(44, y, 'O', 11) : noMol(44, y, true)) +
            t(100, y + 4, j ? 'O₂' : 'NO₂', ink, 16) +
            sign(
              136,
              y,
              228,
              show ? (j ? '每个分子' : '每个 N') : '',
              show ? (j ? '得 4e⁻' : '失 1e⁻') : '',
              j ? blue : brick
            ) +
            t(285, y + 6, show ? (j ? '0 → −2' : '+4 → +5') : j ? '需氧量？' : 'HNO₃', ink)
          )
        }) +
        proof(
          show,
          '0.60 mol NO₂ 完全转化，N、O 价态如何改变？',
          '0.60 mol N 失 0.60 mol 电子，需 0.15 mol O₂'
        )
      )
    }
  )
  read(
    'CB25g',
    '铜全部转为铜离子，硝酸中的氮分别进入一氧化氮和硝酸铜',
    '只有进入一氧化氮的氮被还原，接受零点六摩尔电子，恰好是零点二摩尔硝酸',
    (show) => {
      return (
        vial(53, 115, 'HNO₃', 'acid', 67, 83) +
        t(53, 139, '稀硝酸', edge, 13) +
        t(157, 23, '0.30 mol Cu', ink, 14) +
        rep(2, (j) => {
          const y = 49 + 58 * j
          return (
            arrow(89, 74, 206, y, j ? teal : brick) +
            t(260, y + 6, j ? 'Cu(NO₃)₂' : 'NO', ink, 15) +
            (show
              ? label(156, y + (j ? 19 : -4), j ? 'N 仍为 +5' : 'N 从 +5 到 +2', j ? teal : brick, 13) +
                t(312, y + 5, j ? '成盐' : '还原', j ? teal : brick, 13)
              : '')
          )
        }) +
        proof(show, '两部分硝酸中，哪部分的氮接受了电子？', 'Cu 失 0.60 mol 电子，被还原的硝酸为 0.20 mol')
      )
    }
  )
  read(
    'CB25h',
    '二氧化硫使酸性高锰酸钾溶液褪色，硫的化合价最终为正六',
    '硫从正四价升到正六价，二氧化硫失去电子，表现还原性',
    (show) => {
      return (
        well(51, 127, 'perm') +
        well(301, 127, 'water') +
        t(52, 146, '紫色', plum, 13) +
        t(303, 146, '褪色', edge, 13) +
        arrowNote(86, 74, 266, 'SO₂', edge) +
        (show
          ? label(179, 36, 'S 失 2e⁻', brick) + t(180, 116, 'S 从 +4 升到 +6', brick, 14)
          : t(185, 115, '硫最终为 +6 价', ink, 14)) +
        proof(show, '颜色变化只是现象，还要看硫的化合价', '硫升价，SO₂ 是还原剂，不能仅凭褪色判断漂白性')
      )
    }
  )
  read(
    'CB25i',
    '一摩尔铜消耗两摩尔浓硫酸，跟踪两份硫分别进入什么产物',
    '进入二氧化硫的硫降为正四价，只有这一摩尔硫酸起氧化剂作用',
    (show) => {
      return (
        pad(10, 9, 340, 134) +
        rep(2, (j) => {
          const y = 45 + 65 * j
          return (
            panel(23, y - 22, 77, 39, 'ochre') +
            label(61, y + 4, 'H₂SO₄', ink, 15) +
            sign(
              111,
              y,
              222,
              show ? (j ? '+6 → +6' : '+6 → +4') : '1 mol',
              show ? (j ? '价态不变' : '得 2e⁻') : '',
              j ? teal : brick
            ) +
            (j ? panel(235, y - 22, 87, 39, 'azure') : panel(235, y - 22, 87, 39, 'clay')) +
            label(279, y + 4, j ? 'CuSO₄' : 'SO₂', ink, 15)
          )
        }) +
        proof(show, '只跟踪硫元素，找出化合价降低的一支', '转化为 SO₂ 的 1 mol 硫酸起氧化剂作用')
      )
    }
  )
  read(
    'CB25j',
    '集成电路的半导体基片和石英光纤有不同功能，比较两者的基材',
    '半导体基片常用硅单质，石英光纤的主要成分是高纯二氧化硅',
    (show) => {
      return (
        face(9, 9, 159, 133, 'slate', '#e0eee8') +
        rep(4, (j) =>
          g(
            88,
            57,
            rep(5, (i) => strip(-30 + i * 14, -45, 6, 15, 'ochre')),
            j * 90
          )
        ) +
        panel(50, 19, 76, 76, 'slate') +
        panel(64, 33, 48, 48, 'azure') +
        rep(4, (j) => g(88, 57, l(-17, -15, 16, -15, ice, 1) + dot(8, -12, 2.4, peach), j * 90)) +
        (show ? label(88, 62, 'Si', ink, 18) : '') +
        t(87, 132, '半导体基片', edge, 14) +
        face(181, 9, 169, 133, 'slate', '#143543') +
        rep(3, (j) => {
          const path = `M197 ${36 + j * 17}Q237 36 270 62T332 ${65 + j * 14}`
          return p(path, '#92bfce', 8) + p(path, white, 4) + p(path, j === 1 ? sun : mint, 2)
        }) +
        (show ? t(306, 37, 'SiO₂', white, 16) : '') +
        t(266, 131, '石英光纤', white, 14) +
        proof(show, '比较两种含硅材料的功能', 'Si 用作半导体，石英光纤的主要成分是 SiO₂')
      )
    }
  )

  read(
    'CB26a',
    '氧化铜和二氧化硅混合物经足量稀硫酸处理后过滤，追踪铜元素的去向',
    '氧化铜与稀硫酸反应形成可溶的铜盐，回收铜应继续处理滤液',
    (show) => {
      return (
        vessel(
          58,
          126,
          84,
          80,
          0,
          'water',
          sediment(7, 77, 37, 26, '#394541') + sediment(42, 77, 37, 22, '#b8cdca')
        ) +
        t(59, 144, 'CuO、SiO₂', ink, 14) +
        sign(96, 39, 178, '稀硫酸', '过滤') +
        funnel(227, 22, show ? '#aec6c2' : '#bbc9c6') +
        vessel(196, 144, 72, 65, 0.47, show ? '#82d1ed' : 'water', '', false) +
        l(242, 40, 268, 40, gray, 1.6) +
        l(236, 127, 268, 127, gray, 1.6) +
        t(305, 45, show ? 'SiO₂' : '滤渣', ink, 14) +
        t(305, 132, show ? 'Cu²⁺' : '滤液', blue, 14) +
        proof(show, '判断两种氧化物能否与稀硫酸反应', 'CuO 与酸反应，Cu²⁺ 进入滤液，SiO₂ 留在滤渣中')
      )
    }
  )
  read(
    'CB26b',
    '从三价铝制取金属铝，比较水溶液和熔融电解质中的还原过程',
    '水溶液中水较易在阴极放电，工业制铝采用熔融电解质体系',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 88 + j * 181
          return (
            vessel(x, 121, 136, 83, 0.82, j ? '#f4c78c' : 'water', '', false) +
            strip(x - 42, 7, 14, 101) +
            t(x - 12, 25, '−', ink, 18) +
            t(x + 19, 83, 'Al³⁺', ink, 15) +
            (j ? t(x + 19, 101, '熔盐', brick, 13) : aqua(x + 31, 102, 0.8) + aqua(x - 6, 100, 0.75, 25)) +
            t(x, 142, j ? '熔融电解质' : '水溶液', ink, 13) +
            (show
              ? (j
                  ? r(x - 65, 105, 130, 13, '#809ba8') + r(x - 65, 105, 130, 2, white)
                  : bubbles(x - 53, 104, 8) + bubbles(x - 17, 98, 5)) +
                label(x + 19, 46, j ? '析出 Al' : '产生 H₂', j ? brick : teal, 13)
              : '')
          )
        }) + proof(show, '阴极局部示意，两种体系中谁先得电子？', '水溶液中易析氢，工业用熔盐电解法制铝')
      )
    }
  )
  read(
    'CB27a',
    '向只含一种铁离子的溶液加入硫氰酸钾无红色，加入适量氧化剂后变红',
    '先排除可检出的三价铁，再根据氧化后显红判定起初含二价铁',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 41 + j * 137
          return (
            well(x, 122, j === 2 ? '#c94447' : show ? 'ferrous' : 'water') +
            t(x, 143, !j ? '原样' : j === 1 ? '不显红' : '显红', ink, 13) +
            (j
              ? sign(
                  x - 106,
                  63,
                  x - 29,
                  j === 1 ? 'KSCN' : '氧化剂',
                  show ? (j === 1 ? '排除 Fe³⁺' : '生成 Fe³⁺') : '',
                  j === 1 ? teal : brick
                )
              : '')
          )
        }) + proof(show, '先加显色剂，后加氧化剂，观察两次', '原有 Fe²⁺ 被氧化为 Fe³⁺ 后，才与 SCN⁻ 显红')
      )
    }
  )
  read(
    'CB27b',
    '检验反应是否新生成硫酸根前，用稀硫酸酸化了样品',
    '硫酸根可能来自酸化剂，无法用这个检验证明反应生成了硫酸根',
    (show) => {
      return (
        vial(66, 103, '稀硫酸', 'acid', 78, 86, 'clay') +
        arrow(110, 80, 171, 80, brick) +
        (show ? label(142, 62, 'SO₄²⁻', brick, 14) : label(143, 62, '酸化', edge, 14)) +
        vessel(237, 125, 97, 76, 0.73, 'water', '', false) +
        t(236, 145, '反应后的溶液', ink, 13) +
        t(235, 26, 'SO₄²⁻ ?', ink, 15) +
        arrow(235, 33, 235, 61, teal) +
        (show ? label(233, 99, 'SO₄²⁻', brick) : '') +
        proof(show, '检验的是“新生成”，要排除其他来源', '酸化时已引入 SO₄²⁻，检出它不能证明反应生成了它')
      )
    }
  )
  read(
    'CB27c',
    '净化粗盐水时氯化钡最后加入且过量，之后没有再加沉淀剂',
    '过量的钡离子仍留在溶液中，若先加氯化钡后加碳酸钠可除去多余的钡离子',
    (show) => {
      const salts = ['NaOH', 'Na₂CO₃', 'BaCl₂']
      return (
        rep(3, (j) => {
          const x = 60 + 119 * j
          return (
            vial(x, 83, salts[j], 'water', 77, 73, j === 2 ? 'clay' : 'slate') +
            (j ? arrow(x - 76, 55, x - 43, 55, edge) : '') +
            arrow(x, 89, x, 114, j === 2 ? brick : teal) +
            t(
              x,
              137,
              show ? ['除 Mg²⁺', '除 Ca²⁺', 'Ba²⁺ 过量'][j] : '过量',
              j === 2 && show ? brick : ink,
              14
            )
          )
        }) + proof(show, '按图中顺序加入试剂，过量的试剂也要追踪', '最后加入的 BaCl₂ 过量，滤液中会残留 Ba²⁺')
      )
    }
  )
})()
;
// guide-sketch-bonds.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    teal,
    fog,
    ice,
    blue,
    brick,
    warm,
    rep,
    p,
    l,
    g,
    dot,
    t,
    label,
    chip,
    dash,
    arrow,
    curve,
    ball,
    panel,
  } = islandInk

  const { face, pad } = benchInk
  const { vessel, bubbles, strip, daniell } = inkLab
  const { flame } = benchChem

  const { read, proof, scaleLine, route, plot } = studyInk

  const { node, twin, aqua, arrowNote, sign } = guideChem
  const { shells } = inkBonds

  read(
    'CB31a',
    '氯离子左上角是质量数，左下角为原子序数，右上角标所带电荷',
    '中子数等于质量数减质子数，氯离子带一个负电荷，电子数比质子数多一',
    (show) => {
      return (
        face(15, 12, 144, 130, 'slate', ivory) +
        t(88, 91, 'Cl', ink, 43) +
        t(54, 70, '37', blue, 18) +
        t(54, 103, '17', teal, 18) +
        t(119, 67, '−', brick, 21) +
        (show
          ? route(
              [
                ['质子', '17', teal],
                ['中子', '37 − 17 = 20', blue],
                ['电子', '17 + 1 = 18', brick],
              ],
              171,
              17,
              180,
              41
            )
          : p('M30 42h24v12M51 109v9h43M122 57l7 -17', edge, 1.35) +
            t(73, 35, '质量数', blue, 13) +
            t(89, 134, '原子序数', teal, 13) +
            t(129, 34, '电荷', brick, 13) +
            t(257, 61, '核内有多少中子？', ink, 14) +
            t(257, 102, '核外有多少电子？', ink, 14)) +
        proof(show, '先分清上标和下标，再核算核内外粒子数', '带负电荷说明多了电子，核内粒子数不变')
      )
    }
  )
  read(
    'CB31b',
    '两种核素的原子数之比为三比一，比较加权平均值与两个端点的距离',
    '四个原子总质量约为一百四十二个原子质量单位，平均值为三十五点五',
    (show) => {
      return (
        rep(4, (j) => node(60 + 80 * j, 39, j === 3 ? '37' : '35', 24, j === 3 ? 'ochre' : 'azure')) +
        scaleLine(40, 119, 280, 4) +
        t(40, 140, '35', blue, 14) +
        t(320, 140, '37', brick, 14) +
        (show
          ? dot(110, 119, 5, teal) +
            label(110, 101, '35.5', teal, 16) +
            t(214, 81, '(35 × 3 + 37) ÷ 4', ink, 14)
          : t(179, 89, '平均值更靠近哪一端？', edge, 14)) +
        proof(show, '每个球代表一个原子，按原子个数加权', '35 所占比例为 3/4，平均值距 35 只有 0.5')
      )
    }
  )
  read(
    'CB31c',
    '某元素的二价阴离子含十八个电子，反推中性原子的核外电子排布',
    '中性原子有十六个电子，分三层排列，最外层六个电子，是第三周期第十六族的硫',
    (show) => {
      return (
        face(8, 11, 133, 129, 'slate', ice) +
        t(75, 67, 'X²⁻', ink, 26) +
        t(75, 103, '18 个电子', blue, 14) +
        sign(148, 75, 213, show ? '减去 2e⁻' : '反推', '原子') +
        (show
          ? shells(285, 70, 16, [2, 8, 6], 54, 'ochre') + t(284, 144, '2、8、6', ink, 13)
          : ball(284, 69, 29, 'ochre') +
            label(284, 76, 'X', ink, 19) +
            t(286, 130, '层数和最外层？', edge, 13)) +
        proof(show, '判断元素位置要用中性原子的电子排布', '三层，最外层六个电子，位于第三周期第 16 族')
      )
    }
  )
  read(
    'CB31d',
    '氧离子、钠离子和镁离子都有十个电子，比较它们的半径',
    '核外电子排布相同，核电荷数越大，核对电子的吸引越强，离子半径越小',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 64 + j * 116
          return (
            shells(x, 67, [8, 11, 12][j], [2, 8], show ? [52, 45, 39][j] : 47, 'slate') +
            t(x, 141, ['O²⁻', 'Na⁺', 'Mg²⁺'][j], ink, 15) +
            (j && show ? label(x - 58, 141, '＞', brick, 14) : '')
          )
        }) +
        proof(show, '题图只示电子排布，同为 10 个电子，找差别', '核电荷数越大，半径越小。图中大小仅示趋势')
      )
    }
  )
  read(
    'CB31e',
    '同一周期中硫、氯相邻，比较两者最高价含氧酸的酸性',
    '同周期氯比硫非金属性强，在最高价含氧酸中高氯酸的酸性更强',
    (show) => {
      return (
        rep(8, (j) => {
          const x = 15 + j * 42
          return (
            panel(x, 37, 38, 41, j === 5 ? 'ochre' : j === 6 ? 'jade' : 'slate') +
            label(x + 19, 63, ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'][j], ink, 15)
          )
        }) +
        (show ? arrowNote(142, 30, 287, '非金属性增强', teal) : t(121, 26, '第三周期', ink, 14)) +
        p('M244 79v12h-117v11M286 79v23', edge, 1.6) +
        t(124, 126, 'H₂SO₄', brick, 17) +
        t(287, 126, 'HClO₄', teal, 17) +
        label(204, 127, show ? '＜' : '?', ink, 18) +
        proof(show, '比较最高价含氧酸的酸性，先看元素的位置', 'Cl 的非金属性较强，对应的高氯酸酸性更强')
      )
    }
  )
  read(
    'CB31f',
    '氯、溴、碘单质的氧化性依次减弱，判断溴能从哪种卤离子中置换出单质',
    '溴比碘的氧化性强，可以把碘离子氧化成碘，不能把氯离子氧化成氯气',
    (show) => {
      return (
        arrowNote(47, 29, 311, '氧化性减弱', teal) +
        rep(3, (j) => {
          const key = ['Cl', 'Br', 'I'][j],
            x = 62 + j * 117
          return (
            twin(x, 61, key, 14, j * 17) +
            t(x, 101, key + '₂', ink, 15) +
            (!j || j === 2 ? label(x, 133, key + '⁻', ink, 15) : '')
          )
        }) +
        (show
          ? l(199, 124, 275, 124, teal, 1.7) +
            label(238, 129, '可反应', teal, 13) +
            label(180, 133, 'Br₂', brick, 15) +
            l(84, 124, 150, 124, gray, 1.6) +
            label(121, 130, '不反应', brick, 13)
          : '') +
        proof(show, '卤素单质得电子，对应的卤离子失电子', '氧化性 Br₂ ＞ I₂，可发生 Br₂ + 2I⁻ → 2Br⁻ + I₂')
      )
    }
  )
  read(
    'CB32a',
    '氯化钠、水和氯化铵的组成，辨别离子间作用和原子间共用电子对',
    '氯化铵含铵根和氯离子间的离子键，铵根内部的氮氢键是共价键',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 66 + j * 111
          return (
            chip(x - 52, 8, 105, 135, show && j === 2 ? fog : ivory) +
            t(x, 30, ['NaCl', 'H₂O', 'NH₄Cl'][j], ink, 15) +
            (j === 0
              ? node(x - 22, 76, 'Na⁺', 18, 'iris') + node(x + 20, 76, 'Cl⁻', 20, 'jade')
              : j === 1
                ? aqua(x, 68, 2.1)
                : node(x - 19, 76, 'NH₄⁺', 24, 'azure') + node(x + 25, 76, 'Cl⁻', 17, 'jade')) +
            (show ? t(x, 131, ['离子键', '共价键', '两者兼有'][j], teal, 13) : '')
          )
        }) +
        proof(show, '先看是否有离子，再看离子内部的化学键', 'NH₄⁺ 内部的 N—H 键是共价键，离子间还有离子键')
      )
    }
  )
  const dioxide = (x, y, a = 0) =>
    g(x, y, ball(-12, 0, 7, 'clay') + ball(0, 0, 7, 'slate') + ball(12, 0, 7, 'clay'), a)
  read(
    'CB32b',
    '干冰升华成为二氧化碳气体，比较分子内外的变化',
    '升华时分子之间的距离变大，分子内的碳氧键没有断裂',
    (show) => {
      return (
        face(13, 16, 119, 112, 'slate', ice) +
        face(181, 9, 166, 121, 'slate', ivory) +
        rep(
          6,
          (j) =>
            dioxide(50 + 47 * (j % 2), 45 + 25 * Math.floor(j / 2), 29) +
            (show ? dioxide(217 + 42 * (j % 3), 38 + 61 * Math.floor(j / 3), j * 43 - 61) : '')
        ) +
        arrow(139, 69, 173, 69, edge) +
        t(72, 147, '固态 CO₂', ink, 13) +
        t(265, 147, '气态 CO₂', ink, 13) +
        (show ? '' : t(263, 74, '变化示意？', edge, 14)) +
        proof(show, '分子间的距离和分子的结构有什么变化？', '分子间距变大，主要克服分子间作用力')
      )
    }
  )
  read(
    'CB32c',
    '水分子一共八个价电子，其中两个氧氢共价键各占两个电子',
    '两条共价键占四个电子，剩余四个分为两对孤电子，均属于氧原子',
    (show) => {
      return (
        face(15, 12, 202, 125, 'slate', ivory) +
        t(114, 84, 'O', ink, 27) +
        rep(
          2,
          (j) =>
            t(48 + j * 133, 84, 'H', ink, 23) +
            rep(
              2,
              (i) =>
                dot(80 + j * 67, 69 + i * 12, 3.6, teal) +
                (show ? dot(108 + i * 12, 42 + 64 * j, 3.8, brick) : '')
            )
        ) +
        t(281, 37, '8 个价电子', ink, 14) +
        t(281, 77, '4 个成键', teal, 14) +
        t(281, 118, show ? '4 个未成键' : '还剩几个？', show ? brick : ink, 14) +
        proof(show, '电子式示意，不代表分子的空间形状', '两处红色电子对都是孤电子对，氧上共 2 对')
      )
    }
  )

  read(
    'CB33a',
    '合成氨十秒内净生成零点四摩尔氨，按反应计量数换算消耗氢气的量',
    '氢气消耗零点六摩尔，除以两升再除以十秒，得每升每秒零点零三摩尔',
    (show) => {
      return (
        pad(12, 8, 336, 94) +
        rep(3, (j) => {
          const x = 54 + j * 124
          return (
            t(x, 32, ['N₂', '3H₂', '2NH₃'][j], ink, 16) +
            (j === 0
              ? twin(x, 58, 'N', 11)
              : j === 1
                ? rep(3, (k) => twin(x - 27 + k * 27, 58, 'H', 6, 27))
                : rep(2, (k) =>
                    g(
                      x - 18 + k * 36,
                      56,
                      ball(0, -4, 9, 'azure') +
                        ball(-10, 5, 5, 'slate') +
                        ball(11, 5, 5, 'slate') +
                        ball(0, 10, 5, 'slate')
                    )
                  )) +
            t(
              x,
              94,
              !j ? '恒容 2 L' : j === 1 ? (show ? '消耗 0.60 mol' : '消耗量？') : '净增 0.40 mol',
              edge,
              13
            )
          )
        }) +
        t(112, 35, '+', edge, 16) +
        t(233, 35, '⇌', teal, 20) +
        t(
          180,
          134,
          show ? '0.60 ÷ 2 ÷ 10 = 0.030' : '历时 10 s，求氢气的平均反应速率',
          show ? teal : ink,
          15
        ) +
        proof(show, '分子图表示化学计量关系，注意所选物质', '平均速率为 0.030 mol/(L·s)')
      )
    }
  )
  read(
    'CB33b',
    '在恒温恒容且密闭的合成氨容器中，比较总质量、气体密度和氨浓度',
    '总质量和总密度从开始就不变，只有氨的浓度随反应进度变化，达到平衡后才恒定',
    (show) => {
      return (
        face(17, 12, 117, 128, 'slate', ice) +
        twin(46, 42, 'N', 11, -23) +
        twin(93, 73, 'N', 10, 29) +
        rep(5, (j) =>
          twin(
            ...[
              [94, 35],
              [49, 72],
              [115, 107],
              [46, 121],
              [68, 97],
            ][j],
            'H',
            6,
            j * 28
          )
        ) +
        g(
          84,
          121,
          ball(0, -6, 9, 'azure') + ball(-9, 4, 5, 'slate') + ball(9, 4, 5, 'slate') + ball(0, 9, 5, 'slate')
        ) +
        route(
          [
            ['总质量', show ? '全程不变' : '？', edge],
            ['气体密度', show ? '全程不变' : '？', edge],
            ['氨浓度', show ? '平衡后稳定' : '？', teal],
          ],
          150,
          14,
          198,
          44
        ) +
        proof(show, '选一个反应进行时会变、达到平衡时不变的量', '氨的生成和消耗一样快时，它的浓度保持不变')
      )
    }
  )
  function reactor(x, catalyst) {
    return (
      face(x - 62, 28, 124, 87, 'slate', ice) +
      rep(8, (i) => twin(x - 39 + (i % 4) * 26, 48 + 35 * Math.floor(i / 4), 'N', 7, i * 47)) +
      (catalyst ? rep(12, (i) => ball(x - 47 + i * 8.5, 105, 5, 'ochre')) : '') +
      t(x, 140, catalyst ? '加入催化剂' : '不加催化剂', catalyst ? brick : teal, 14)
    )
  }
  read(
    'CB33c',
    '两组可逆反应初态、温度和体积相同，其中一组使用合适的催化剂',
    '催化剂加快达到平衡的过程，平衡时两组的转化率相同',
    (show) => {
      return (
        (show
          ? plot(44, 121, 278, 85, '时间', '转化率') +
            rep(2, (j) =>
              curve(
                (u) => [44 + u, 121 - 70 * (1 - Math.exp(-u / (j ? 21 : 52)))],
                0,
                276,
                j ? brick : teal,
                2.7
              )
            ) +
            dash(44, 51, 329, 51, gray, 1.4) +
            label(121, 42, '加催化剂', brick, 13) +
            label(157, 86, '未加', teal, 13) +
            label(277, 36, '同一平台', edge, 13)
          : reactor(91, false) + reactor(267, true)) +
        proof(show, '两组温度、体积、初态相同，均达到平衡', '催化剂使反应更快到达平衡，平衡转化率相同')
      )
    }
  )
  const hcl = (x, y, k = 1) => g(x, y, ball(-8, 0, 7, 'slate') + ball(9, 0, 11, 'jade'), 0, k)
  read(
    'CB34a',
    '生成两摩尔气态氯化氢需断开氢氢键和氯氯键各一摩尔，再形成两摩尔氢氯键',
    '断键吸能六百七十九千焦，成键放能八百六十二千焦，总焓变为负一百八十三千焦',
    (show) => {
      return (
        twin(54, 34, 'H', 10) +
        twin(55, 101, 'Cl', 14) +
        t(54, 66, '436', edge, 14) +
        t(54, 137, '243', edge, 14) +
        arrowNote(94, 74, 249, '反应', edge) +
        rep(2, (j) => hcl(297, 34 + 65 * j, 1.34) + t(298, 66 + j * 68, '431', teal, 14)) +
        (show
          ? label(172, 25, '断键 +679', brick, 14) + label(171, 112, '成键 −862', teal, 14)
          : t(172, 115, '键能 kJ/mol', ink, 13)) +
        proof(show, '图中数字表示键能，按实际断键和成键数计', '反应焓变为 (436 + 243) − 2 × 431 = −183 kJ')
      )
    }
  )
  read(
    'CB34c',
    '反应需要点燃，恒压下结束后向环境净放热八十五千焦，只做体积功',
    '点燃给出启动条件，净放热才决定焓变为负，体系焓变为负八十五千焦',
    (show) => {
      return (
        face(10, 12, 133, 129, 'slate', ivory) +
        panel(37, 95, 77, 28, 'sand') +
        flame(78, 95, 2.3) +
        t(77, 134, '点燃', ink, 13) +
        (show
          ? arrow(183, 134, 183, 28, edge, 1.6) +
            t(186, 21, 'H', ink, 14) +
            l(193, 43, 250, 43, brick, 3.2) +
            l(274, 115, 336, 115, teal, 3.2) +
            arrow(259, 44, 259, 116, brick, 2.4) +
            label(298, 81, '−85 kJ', brick, 14) +
            label(225, 33, '反应前', edge, 13) +
            label(307, 138, '反应后', edge, 13)
          : face(162, 53, 76, 56, 'slate', warm) +
            t(200, 85, '体系', ink, 15) +
            sign(243, 81, 313, '净放热', '85 kJ', brick) +
            t(328, 86, '外界', ink, 13)) +
        proof(show, '启动需要的条件与净热效应要分别看', '体系向外净放热，恒压且只做体积功，ΔH = −85 kJ')
      )
    }
  )
  read(
    'CB35a',
    '镁片和未处理铝片分别放入同种稀酸，铝片最初几秒的气泡较少',
    '铝表面氧化膜会影响起始反应，比较前需核对膜的状态与接触面积等条件',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 78 + j * 193
          return (
            vessel(x, 120, 112, 93, 0.7, 'acid', '', false) +
            (show && j ? panel(x - 42, 89, 84, 30, 'ochre') : '') +
            strip(x - 38, 94, 76, 20) +
            (j
              ? bubbles(x - 20, 86, 2)
              : bubbles(x - 24, 89, 6) + bubbles(x + 2, 84, 4) + bubbles(x + 26, 91, 7)) +
            t(x, 143, j ? '未处理 Al' : 'Mg', ink, 14)
          )
        }) +
        (show ? label(227, 21, '表面氧化膜', brick, 13) + arrow(188, 31, 232, 95, brick, 1.9) : '') +
        proof(
          show,
          '比较开始几秒内的现象，还要核对哪些条件？',
          '氧化膜可能阻碍接触，先控制表面状态和接触面积'
        )
      )
    }
  )
  read(
    'CB35b',
    '两组收集相同的三十毫升气体，甲用二十秒，乙用四十秒，终点均为五十毫升',
    '达到相同体积，所用时间越短，平均产气速率越大，甲是乙的两倍',
    (show) => {
      const x = (n) => 50 + 4.7 * n,
        y = (n) => 120 - 1.56 * n
      return (
        plot(50, 120, 269, 83, 't / s', 'V / mL') +
        dash(50, y(50), 319, y(50), edge, 1.4) +
        t(31, y(50) + 5, '50', edge, 13) +
        t(31, y(30) + 5, '30', edge, 13) +
        dash(50, y(30), x(40), y(30), gray, 1.4) +
        rep(2, (j) => {
          const u = x(j ? 40 : 20),
            c = j ? teal : brick
          return (
            (show ? l(x(0), y(0), u, y(30), c, 2.8) : '') +
            dot(u, y(30), 4.4, c) +
            dash(u, y(30), u, 120, c, 1.4) +
            t(u, 140, j ? '40' : '20', ink, 13) +
            label(u, 64, j ? '乙' : '甲', c, 13)
          )
        }) +
        label(265, 35, '最终体积', edge, 13) +
        proof(show, '横轴为用时，比较两组达到 30 mL 所用的时间', '连原点的斜率表示平均速率，甲∶乙 = 2∶1')
      )
    }
  )
})()
;(() => {
  const { daniell } = inkLab
  guideSteps(
    'CB34b',
    '锌铜原电池由导线和盐桥连通，未标电子流向',
    '金属锌失电子，电子经导线到达铜极。',
    (done) => (done ? inkLab.daniell(true, 'Cu', 'Cu²⁺', 'e') : daniell()),
    162
  )
  guideSteps(
    'CB35c',
    '锌铜装置两槽间盐桥已取走，导线和电流表仍保持连接',
    '盐桥已取走，两槽失去离子通路，电荷积累使电流很快趋于零。',
    (done) => (done ? inkLab.daniell(false, 'Cu', 'Cu²⁺', 'cut') : daniell(false)),
    162
  )
})()
;
// guide-sketch-materials.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    white,
    teal,
    fog,
    ice,
    blue,
    brick,
    warm,
    pal,
    rep,
    p,
    l,
    o,
    g,
    r,
    dot,
    t,
    label,
    chip,
    dash,
    arrow,
    brace,
    path,
    xy,
    ball,
    panel,
  } = islandInk

  const { face } = benchInk
  const { vessel, tube, bubbles, strip } = inkLab

  const { round } = Math
  const { read, proof } = studyInk

  const { node, vial, balance, arrowNote, fraction, sign } = guideChem
  const { bond, species } = inkBonds

  // Orthographic projection of four length-60 radii with pairwise
  // dot product -1200 (pitch 19°, roll -14°), rounded to 0.1 unit.
  function methane(x, y, k = 1, show = false) {
    const h = [
      [-13.7, -55, 19.5],
      [55.4, -0.2, -23],
      [-2.5, 38.7, 45.8],
      [-39.2, 16.6, -42.3],
    ]
    return g(
      x,
      y,
      (show
        ? p('M55.4 -.2L-2.5 38.7L-39.2 16.6Z', teal, 1.8, '#c7e8d7') +
          rep(3, (j) => dash(-13.7, -55, h[j + 1][0], h[j + 1][1], gray, 1.4))
        : '') +
        rep(4, (j) => {
          const [u, v, z] = h[j]
          return z < 0 ? dash(0, 0, u, v, gray, 3.4, '5 3') : p(`M0 0 L${u - 5} ${v} h10Z`, ink, 1.5, ink)
        }) +
        ball(0, 0, 14, 'slate') +
        rep(4, (j) => {
          const [u, v, z] = h[j]
          return ball(u, v, 10 + z / 16, 'jade')
        }),
      0,
      k
    )
  }
  function ethylene(x, y, k = 1) {
    return g(
      x,
      y,
      bond(-22, 0, 22, 0, 2, ink, 6, 3) +
        rep(2, (j) => {
          const s = j ? 1 : -1
          return (
            rep(
              2,
              (b) => l(22 * s, 0, 39 * s, b ? 29 : -29, edge, 3) + ball(39 * s, b ? 29 : -29, 9, 'jade')
            ) + ball(22 * s, 0, 12, 'slate')
          )
        }),
      0,
      k
    )
  }
  read(
    'CB41a',
    '乙炔、乙烯和甲烷的球棍模型，深色是碳原子，绿色是氢原子',
    '乙炔的两个碳原子和两个氢原子在同一条直线上，乙烯共面而不共线，甲烷为正四面体形',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 61 + j * 119
          return (
            chip(x - 55, 7, 110, 138, show && !j ? fog : ivory) +
            (j === 0
              ? bond(21, 65, 101, 65, 1) +
                bond(43, 65, 79, 65, 3) +
                rep(2, (k) => ball(45 + 32 * k, 65, 10, 'slate') + ball(20 + 82 * k, 65, 7, 'jade')) +
                (show ? dash(9, 65, 112, 65, brick, 2) : '')
              : j === 1
                ? ethylene(x, 64, 1.03)
                : methane(x - 5, 70, 0.81)) +
            t(x, 137, show ? ['共线', '共面', '四面体'][j] : ['HC≡CH', 'H₂C=CH₂', 'CH₄'][j], ink, 14)
          )
        }) +
        proof(show, '深色球是 C，绿色球是 H，判断所有原子能否共线', 'HC≡CH 中每个碳原子的两个成键方向相反')
      )
    }
  )
  const ethylEster = (x, y, show, marked = false) => {
    const c = show ? brick : ink
    return g(
      x,
      y,
      (show ? chip(-48, -71, 119, 99, warm) : '') +
        species(-109, 0, 'CH₃', ink, 18) +
        bond(-83, 0, -46, 0) +
        species(-35, 0, 'C', c, 18) +
        bond(-35, -13, -35, -37, 2, c, 6, 2.1) +
        species(-35, -51, 'O', c, 18) +
        bond(-23, 0, 15, 0, 1, c) +
        species(40, 0, marked ? '¹⁸O' : 'O', c, 18) +
        bond(57, 0, 82, 0) +
        species(112, 0, 'C₂H₅', ink, 18)
    )
  }
  read(
    'CB41b',
    '展开乙酸乙酯的结构简式，观察羰基碳所连的氧还连接了什么',
    '羰基碳连着一个氧，氧的另一端是乙基，组成酯基',
    (show) => {
      return (
        ethylEster(175, 97, show) +
        (show ? label(181, 143, '酯基', brick, 14) : t(276, 43, '观察氧的两侧', edge, 13)) +
        proof(show, '关注 C=O 旁边的另一个氧与谁相连', '单键氧的另一端连乙基，官能团是酯基')
      )
    }
  )
  read(
    'CB41c',
    '分别展开乙醇与二甲醚，比较两者的原子总数和氧的连接位置',
    '分子式同为两个碳六个氢一个氧，连接顺序不同，属于同分异构体',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 43 + j * 65
          return (
            chip(9, y - 28, 343, 58, j ? ivory : ice) +
            rep(3, (i) => {
              const x = 55 + i * 74,
                oxygen = i === (j ? 1 : 2)
              return (
                (i ? bond(x - 50, y, x - 25, y) : '') +
                (oxygen ? ball(x, y, 20, 'clay') : '') +
                species(x, y, (j ? ['CH₃', 'O', 'CH₃'] : ['CH₃', 'CH₂', 'OH'])[i], ink, 15)
              )
            }) +
            (show ? t(287, y + 5, 'C₂H₆O', teal, 16) : t(287, y + 5, j ? '二甲醚' : '乙醇', edge, 14))
          )
        }) + proof(show, '先数原子，再看氧连着哪些原子', '分子式相同，连接方式不同，互为同分异构体')
      )
    }
  )
  read(
    'CB42a',
    '乙烯与水生成乙醇，追踪碳碳键和水中各原子的去向',
    '双键变单键，两端各连入一个新基团，分别是氢和羟基，属于加成反应',
    (show) => {
      return (
        species(79, 41, 'H₂C', ink, 18) +
        bond(101, 41, 153, 41, 2, teal, 6, 2.6) +
        species(177, 41, 'CH₂', ink, 18) +
        t(221, 47, '+', edge, 16) +
        species(278, 41, 'H—OH', brick, 17) +
        arrow(128, 55, 128, 93, edge) +
        label(184, 77, '适当条件', edge, 13) +
        (show
          ? species(76, 103, 'H₂C', ink, 18) +
            bond(101, 103, 153, 103, 1, teal, 5, 3) +
            species(179, 103, 'CH₂', ink, 18) +
            bond(87, 114, 87, 129, 1, brick) +
            species(87, 140, 'H', brick, 16) +
            bond(168, 114, 168, 129, 1, brick) +
            species(175, 140, 'OH', brick, 16)
          : species(132, 117, 'CH₃CH₂OH', ink, 17)) +
        proof(show, '看双键变化前后，每个碳原子新连了什么', '乙烯的双键变为单键，两端分别加上 H 和 OH')
      )
    }
  )
  read(
    'CB42b',
    '两分子乙醇与钠发生反应，只追踪两个羟基上的氢原子',
    '每个乙醇分子只提供一个羟基氢，两份乙醇生成一份氢气',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 41 + 70 * j
          return (
            species(49, y, 'C₂H₅', ink, 17) +
            bond(78, y, 103, y) +
            species(115, y, 'O', ink, 17) +
            bond(129, y, 154, y) +
            node(172, y, 'H', 16, 'jade') +
            (show ? arrow(194, y, 255, 72 + 9 * j, teal) : '')
          )
        }) +
        (show
          ? ball(284, 77, 16, 'jade') + ball(312, 77, 16, 'jade') + t(301, 123, '0.10 mol H₂', teal, 13)
          : t(281, 81, '0.20 mol 乙醇', ink, 14)) +
        proof(show, '每个乙醇分子里有几个能与钠反应的氢？', '两个羟基氢生成一个 H₂，0.20 ÷ 2 = 0.10 mol')
      )
    }
  )
  read(
    'CB42c',
    '乙酸与羟基氧被标记的乙醇酯化，忽略氧交换，追踪氧十八',
    '醇的碳氧键保留，标记氧仍连着乙基，成为酯中单键氧',
    (show) => {
      return (
        t(179, 28, 'CH₃COOH + H—¹⁸O—C₂H₅', ink, 16) +
        l(190, 34, 281, 34, brick, 2.5) +
        (show
          ? ethylEster(176, 124, true, true) + label(289, 77, '另生成水', edge, 13)
          : arrowNote(92, 84, 259, '酯化', teal) + t(178, 131, '乙酸乙酯 + 水', edge, 15)) +
        proof(show, '忽略氧交换，沿乙醇中的 C—O 键追踪标记', '乙醇失去羟基氢，¹⁸O 仍连着乙基')
      )
    }
  )
  const sugar = (x, y, k = 1, c = 'ochre', n = 6) =>
    g(
      x,
      y,
      p(path((i) => xy(0, 0, 18, (360 * i) / n - 90), 0, n, n) + 'Z', edge, 2, pal(c)[3]) + ball(0, 0, 6, c),
      0,
      k
    )
  read(
    'CB43a',
    '每个图形代表一个单糖单元，比较葡萄糖、蔗糖和淀粉的水解能力',
    '葡萄糖是单糖，不能再水解为更简单的糖，蔗糖和淀粉可以水解',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 58 + j * 122
          return (
            chip(x - 51, 10, 102, 130, show && !j ? fog : ivory) +
            t(x, 35, ['葡萄糖', '蔗糖', '淀粉'][j], edge, 14) +
            (j === 0
              ? sugar(x, 77)
              : j === 1
                ? l(x - 19, 77, x + 20, 77, ink, 3) +
                  sugar(x - 20, 77, 0.87) +
                  sugar(x + 20, 77, 0.87, 'jade', 5)
                : l(x - 45, 77, x + 45, 77, edge, 2.7) + rep(4, (k) => sugar(x - 34 + 22 * k, 77, 0.54))) +
            (show ? t(x, 122, ['单糖', '二糖', '多糖'][j], teal, 13) : '')
          )
        }) +
        proof(
          show,
          '一个图形代表一个单糖单元，只示意连接关系',
          '葡萄糖只有一个单糖单元，不能水解成更简单的糖'
        )
      )
    }
  )
  read(
    'CB43b',
    '每个乙烯分子形成聚乙烯链上的一个重复单元，估算重复次数',
    '忽略端基，平均相对分子质量除以链节的相对质量，就是平均聚合度',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 20 + 108 * j
          return (
            chip(x, 40, 104, 58, j === 1 ? fog : ivory) +
            bond(x - 4, 69, x + 12, 69) +
            species(x + 28, 69, 'CH₂', ink, 14) +
            bond(x + 45, 69, x + 59, 69) +
            species(x + 76, 69, 'CH₂', ink, 14) +
            bond(x + 92, 69, x + 108, 69)
          )
        }) +
        p('M128 38v-8h104v8', teal, 2) +
        label(180, 21, '一个链节 · 28', teal, 13) +
        t(179, 130, show ? '28 000 ÷ 28 = 1 000' : '平均相对分子质量 28 000', ink, 15) +
        proof(
          show,
          '忽略端基，链的一部分如图，平均有多少个链节？',
          '加聚时没有小分子脱出，平均聚合度约为 1 000'
        )
      )
    }
  )
  read(
    'CB44a',
    '从侧面看甲烷正四面体模型，比较中心碳与三个氢所确定平面的位置',
    '三个氢构成四面体的一个面，碳位于内部，转动模型也不会使碳落在该面上',
    (show) => {
      return (
        methane(101, 86, 1.15, show) +
        (show
          ? arrow(245, 39, 122, 85, edge) +
            label(264, 38, '中心 C', ink, 14) +
            arrow(226, 112, 123, 103, teal) +
            t(264, 139, '三点确定的面', teal, 13)
          : t(254, 69, '任取三个 H', ink, 15) + t(254, 109, '它们与 C 共面吗？', edge, 14)) +
        proof(show, '四个绿色球是 H，深色球是 C', 'C 在四面体内部，与任意三个 H 都不共面')
      )
    }
  )
  read(
    'CB44b',
    '乙醇、乙酸或二者的混合物与碳酸氢钠作用，确认有二氧化碳产生',
    '乙酸能与碳酸氢钠反应放出二氧化碳，乙醇即使同时存在也不会妨碍这个现象',
    (show) => {
      return (
        vial(52, 123, '样品', 'water', 71, 86) +
        sign(100, 75, 201, 'NaHCO₃', '', blue) +
        tube(239, 128, 'water', 95, 42, 0.68, bubbles(0, -15, 8)) +
        label(239, 22, 'CO₂', teal, 15) +
        (show ? label(303, 64, '有乙酸', teal) + label(310, 103, '乙醇？', edge, 14) : '') +
        proof(show, '阳性现象能确定什么，能排除什么？', '有乙酸，还无法判断样品中是否也有乙醇')
      )
    }
  )

  const tally = (x, y, n, c) => rep(n, (j) => ball(x + j * 16, y, 7, c))
  read(
    'CB51a',
    '乙烯水合得到乙醇，按反应式追踪碳、氢、氧原子的去向，实际分离产率为百分之七十五',
    '反应式中两种反应物的全部原子都进入目标产物，原子利用率百分之百，与实际分离产率不同',
    (show) => {
      return (
        face(13, 10, 121, 136, 'slate', ivory) +
        face(207, 10, 139, 136, 'slate', show ? fog : ivory) +
        t(72, 36, 'C₂H₄ + H₂O', ink, 15) +
        t(274, 36, 'C₂H₅OH', ink, 15) +
        arrow(142, 79, 199, 79, edge) +
        rep(2, (j) => {
          const x = 34 + j * 201
          return !j || show
            ? tally(x, 64, 2, 'slate') + tally(x, 92, 6, 'jade') + tally(x, 120, 1, 'clay')
            : t(277, 86, '各有几个原子？', edge, 13)
        }) +
        proof(show, '实际分离产率为 75%，原子利用率呢？', '2 个碳、6 个氢、1 个氧都进了乙醇，原子利用率 100%')
      )
    }
  )
  const tank = (x, y, name, c = 'jade') =>
    g(
      x,
      y,
      strip(-19, -44, 10, 88) +
        strip(9, -44, 10, 88) +
        panel(-35, -33, 70, 66, c) +
        strip(-40, -37, 80, 8, 'slate') +
        strip(-40, 29, 80, 8, 'slate') +
        label(0, 5, name, ink, 14)
    )
  read(
    'CB51b',
    '每小时反应器入口物料中该元素共一百二十千克，其中三十五千克来自回流',
    '新料和回流在入口汇合，新料每小时只需提供八十五千克该元素',
    (show) => {
      return (
        arrow(17, 66, 157, 66, teal) +
        label(65, 52, '新料', teal, 14) +
        t(55, 90, show ? '85 kg/h' : '？', ink, 14) +
        tank(202, 66, '反应器') +
        arrow(240, 66, 342, 66, edge) +
        p('M280 66V130H107V82', blue, 2.45) +
        arrow(107, 91, 107, 66, blue, 2.45) +
        dot(107, 66, 4, teal) +
        dot(280, 66, 4, blue) +
        label(126, 26, '入口 120 kg/h', edge, 13) +
        l(131, 35, 131, 61, edge, 1.4) +
        label(203, 132, '回流 35 kg/h', blue, 13) +
        proof(show, '追踪同一种元素，入口流量来自哪两股物料？', '入口量 = 新料量 + 回流量，新料为 85 kg/h')
      )
    }
  )
  read(
    'CB52a',
    '玻璃纤维分布在树脂基体中，根据两种材料的组合作出判断',
    '玻璃纤维增强树脂基体，两种材料各自发挥作用，玻璃钢属于复合材料',
    (show) => {
      return (
        p('M30 53l53 -29h148l-53 29z', edge, 1.8, '#b2e3dc') +
        p('M30 53h148v76h-148Z', ink, 2, '#72bbaf') +
        p('M178 53l53 -29v76l-53 29Z', edge, 1.6, '#389284') +
        rep(3, (j) =>
          rep(5, (k) => {
            const x = 48 + 28 * k,
              y = 68 + j * 22
            return l(x, y, x + 53, y - 29, '#c5e7e6', 3.9) + o(x, y, 6, ice, edge, 1.25) + dot(x, y, 2, white)
          })
        ) +
        arrow(255, 49, 172, 66, edge, 1.8) +
        t(291, 46, '玻璃纤维', ink, 14) +
        arrow(257, 110, 203, 98, teal, 1.8) +
        t(297, 116, '有机树脂', ink, 14) +
        (show ? label(296, 69, '增强体', brick, 13) + label(299, 139, '基体', teal, 13) : '') +
        proof(show, '玻璃钢的局部剖面示意，按整体构成分类', '纤维增强树脂，玻璃钢属于复合材料')
      )
    }
  )
  read(
    'CB52b',
    '检测样本称量为零点五克，其中目标物质量为一百毫克',
    '总质量换成五百毫克，目标物质量占五分之一，即百分之二十',
    (show) => {
      return (
        balance(79, 123, show ? '500 mg' : '0.50 g', '#ffe598', 24) +
        label(78, 35, '样品总质量', edge, 14) +
        arrow(147, 84, 192, 84, edge) +
        t(271, 38, '目标物 100 mg', ink, 15) +
        (show
          ? rep(5, (j) => panel(199 + j * 30, 59, 28, 50, j ? 'slate' : 'ochre')) +
            t(273, 135, '每格 100 mg', teal, 13)
          : fraction(274, 92, '100 mg', '0.50 g', 86, teal)) +
        proof(show, '分子分母要用相同的质量单位', '样本为 500 mg，100 ÷ 500 × 100% = 20%')
      )
    }
  )
  const bars = (y, ratio, name, show) => {
    return (
      t(52, y + 5, name, ink, 14) +
      face(100, y - 14, 240, 28, 'slate', ivory) +
      (show || ratio === 1
        ? r(104, y - 10, 232 * ratio, 20, '#78d3b9') +
          label(180, y + 5, Math.round(ratio * 100) + '%', ink, 13)
        : t(211, y + 6, '?', edge, 16))
    )
  }
  read(
    'CB53a',
    '氮气每轮消耗本轮入口氮气的百分之二十，计算两轮后尚未反应的比例',
    '第一轮余百分之八十，第二轮余百分之六十四，累计消耗百分之三十六',
    (show) => {
      return (
        t(213, 19, '未反应的 N₂ 占初始量的比例', edge, 13) +
        bars(43, 1, '起始', show) +
        bars(87, 0.8, '一轮后', show) +
        bars(131, 0.64, '两轮后', show) +
        proof(show, '每一轮都只转化该轮入口氮气的 20%', '还剩 80% × 80% = 64%，累计转化 36%')
      )
    }
  )
  read(
    'CB53b',
    '原料含可利用的硫原子二摩尔，制酸过程总利用率百分之九十',
    '硫原子和硫酸分子的个数为一比一，利用一点八摩尔硫原子就生成一点八摩尔硫酸',
    (show) => {
      return (
        node(55, 70, 'S', 27, 'ochre') +
        t(56, 127, '2.0 mol', ink, 15) +
        sign(99, 70, 222, '总利用率 90%', show ? '保留 1.8 mol S' : '追踪硫原子') +
        vial(288, 116, 'H₂SO₄', 'acid', 93, 102, 'ochre') +
        t(289, 140, show ? '1.8 mol' : '? mol', teal, 14) +
        proof(show, '一个硫酸分子中有几个硫原子？', '每个 H₂SO₄ 含 1 个 S，2.0 × 90% = 1.8 mol')
      )
    }
  )
  const alk = (x, y, n, db = false) => {
    const carbon = (j) => [x + 28 * j, y + (j % 2 ? 8 : -8)]
    return (
      rep(n - 1, (j) =>
        bond(...carbon(j), ...carbon(j + 1), j === 0 && db ? 2 : 1, j === 0 && db ? brick : ink, 7, 2.5)
      ) + rep(n, (j) => ball(...carbon(j), 8, 'slate'))
    )
  }
  read(
    'CB53c',
    '一条长碳链变为较短的烷烃和烯烃，观察碳碳键有何变化',
    '原有碳碳键断开，产物之一含有碳碳双键，属于裂化',
    (show) => {
      return (
        alk(81, 28, 8) +
        arrow(179, 51, 179, 73, edge) +
        alk(49, 98, 4) +
        t(179, 104, '+', edge, 17) +
        alk(218, 98, 4, true) +
        t(88, 142, '烷烃', teal, 14) +
        t(260, 142, '烯烃', brick, 14) +
        (show ? dash(179, 9, 179, 46, brick, 2.6) + label(235, 64, '断开', brick, 13) : '') +
        proof(show, '只画碳骨架，省略氢原子。以一条八碳链为例', '有碳碳键断裂并生成烯烃，属于裂化')
      )
    }
  )
  read(
    'CB53d',
    '海水提镁时，第二步只能从上一步得到的沉淀中回收镁',
    '两步分别保留百分之九十和百分之八十，最终得到初始镁量的百分之七十二',
    (show) => {
      return (
        bars(30, 1, '海水', show) +
        bars(80, 0.9, '沉淀', show) +
        bars(131, 0.72, '回收', show) +
        label(59, 60, '× 90%', blue, 13) +
        label(58, 111, '× 80%', blue, 13) +
        proof(show, '条形表示保留下来的镁占最初总量的比例', '总回收率为 90% × 80% = 72%')
      )
    }
  )
  read(
    'CB54a',
    '二氧化硫转为二水硫酸钙，每个硫原子对应一个石膏化学式单位',
    '六十四千克二氧化硫是一千摩尔，生成等物质的量的石膏，质量为一百七十二千克',
    (show) => {
      return (
        g(66, 51, ball(0, -7, 16, 'ochre') + ball(-21, 9, 13, 'clay') + ball(21, 9, 13, 'clay')) +
        t(67, 97, '64 kg SO₂', ink, 15) +
        t(68, 126, '64 g/mol', edge, 13) +
        arrowNote(117, 67, 211, 'n 比 1∶1', teal) +
        (show ? label(162, 94, '1 kmol', teal) : '') +
        rep(3, (i) =>
          g(
            249 + i * 26,
            72,
            p('M0 0l-7 -32l8 -14l10 12l-1 34Z', gray, 1.5, ivory) + l(3, -31, 5, -2, light, 4),
            i * 14 - 6
          )
        ) +
        t(279, 97, 'CaSO₄·2H₂O', ink, 14) +
        t(279, 126, '172 g/mol', edge, 13) +
        proof(show, '硫原子守恒，比较气体与石膏的物质的量', '石膏为 1 kmol，理论质量是 172 kg')
      )
    }
  )
  read(
    'CB54b',
    '同一批废水加水至四倍体积，追踪污染物的浓度和总质量',
    '每升水中污染物质量变为原来的四分之一，但总质量没有改变，去除率为零',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 71 + 215 * j
          return (
            vessel(
              x,
              127,
              114,
              112,
              j ? 0.856 : 0.214,
              'water',
              !j || show
                ? rep(8, (i) =>
                    ball(
                      18 + 23 * (i % 4) + (j ? Math.floor(i / 4) * 8 : 0),
                      j ? 33 + ((i * 39) % 71) : 104 - 10 * Math.floor(i / 4),
                      4.7,
                      'ochre'
                    )
                  )
                : '',
              false
            ) +
            (j && !show ? label(x, 82, '污染物 ? g', ink, 14) : '') +
            t(x, 146, !j || show ? '污染物 200 g' : '总体积 4V', ink, 13)
          )
        }) +
        sign(138, 78, 218, '加水', '不反应', blue) +
        proof(show, '污染物的去除率要用总质量来算', '体积变为 4 倍，浓度降到 1/4，去除率是 0')
      )
    }
  )
  read(
    'CB55a',
    '零点二五千克的样品含目标物四毫克，与每千克二十毫克的限值比较',
    '四毫克除以零点二五千克是每千克十六毫克，低于给定限值',
    (show) => {
      return (
        rep(show ? 4 : 1, (i) => {
          const x = 53 + i * 83
          return (
            panel(x - 33, 18, 67, 48, i ? 'slate' : 'ochre') +
            label(x, 46, '4 mg', ink, 14) +
            t(x, 88, '0.25 kg', edge, 13)
          )
        }) +
        (show
          ? brace(19, 105, 335, '相同含量的 1 kg 样品共 16 mg', teal)
          : fraction(167, 47, '4 mg', '0.25 kg', 84) +
            label(280, 52, '20 mg/kg', ink, 14) +
            t(263, 127, '题给限值', edge, 13)) +
        proof(show, '换算成每千克样品中含有多少毫克目标物', '16 mg/kg 小于 20 mg/kg，仅此项目低于限值')
      )
    }
  )
})()
;
// guide-sketch-energy.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    teal,
    ice,
    blue,
    brick,
    sun,
    rep,
    p,
    l,
    g,
    tint,
    r,
    t,
    label,
    chip,
    dash,
    arrow,
    dim,
    ball,
    panel,
  } = islandInk

  const { face } = benchInk
  const { vessel, bubbles, strip, daniell, glass } = inkLab
  const { thermo, flame } = benchChem
  const { min } = Math
  const { read, proof, route, plot, ghost, measure } = studyInk

  const { link, res } = inkCircuit

  const { charge } = inkStation

  const { node, twin, aqua, arrowNote, sign } = guideChem

  function piston(x, y, action) {
    return g(
      x,
      y,
      vessel(0, 0, 87, 99, 0, 'water', '', false) +
        r(-40, -61, 80, 58, '#fde6c5') +
        strip(-40, -75, 80, 15, 'slate') +
        strip(-8, -119, 16, 44) +
        rep(8, (i) => ball(-27 + ((21 * i) % 63) + (i % 2) * 6, -49 + 21 * Math.floor(i / 4), 5, 'ochre')) +
        label(0, -10, '体系', ink, 13) +
        (action ? dash(-42, -49, 42, -49, gray, 1.5) + arrow(23, -53, 23, -101, teal, 2.6) : '')
    )
  }
  read(
    'CA11a',
    '反应体系同时向外放热和对外做功，观察两条能量传递路径',
    '向外放热和对外做功都使体系损失能量，体系内能减少六十五千焦',
    (show) => {
      return (
        piston(180, 142, false) +
        sign(131, 90, 23, '放热', show ? '−60 kJ' : '60 kJ', brick) +
        sign(229, 64, 337, '对外做功', show ? '−5 kJ' : '5 kJ', teal) +
        (show ? label(290, 124, '两项同号', brick) : '') +
        proof(show, '把反应物和产物看作体系，逐项判断能量流向', '体系内能变化 ΔU = −60 − 5 = −65 kJ')
      )
    }
  )
  read(
    'CA11b',
    '恒压膨胀时内能减少三十千焦，体系对外做功四千焦，求反应焓变',
    '内能减少量中四千焦用于做功，余下二十六千焦以热传出，因此焓变是负二十六千焦',
    (show) => {
      return (
        piston(78, 139, true) +
        t(236, 30, '内能减少 30 kJ', ink, 16) +
        panel(146, 52, 192, 35, 'ochre') +
        (show
          ? panel(312, 52, 26, 35, 'azure') +
            t(226, 112, '放热 26 kJ', brick, 14) +
            l(325, 91, 325, 105, blue, 2) +
            t(290, 132, '做功 4 kJ', blue, 13)
          : label(240, 74, '放热与做功', ink, 14) + t(239, 119, '膨胀功 4 kJ', teal, 14)) +
        proof(show, '只做体积功，内能减少量中有多少用于放热？', 'ΔH = ΔU + pΔV = −30 + 4 = −26 kJ')
      )
    }
  )
  read(
    'CA12a',
    '正反应与逆反应经过同一能量峰，活化能分别为八十和一百二十五千焦每摩尔',
    '从同一峰顶量到左右两端，终态比初态低四十五千焦每摩尔，反应放热',
    (show) => {
      const peak = 25,
        start = 89,
        end = 125
      return (
        arrow(27, 137, 336, 137, edge) +
        arrow(27, 138, 27, 12, edge) +
        t(34, 18, '能量 / (kJ/mol)', ink, 13, 'start') +
        t(292, 151, '反应进程', edge, 13) +
        p(`M38 ${start}H80C131 ${start} 128 ${peak} 180 ${peak}S236 ${end} 282 ${end}H320`, teal, 2.8) +
        dash(85, peak, 283, peak, gray, 1.3) +
        dim(82, peak, 82, start, blue, 5) +
        label(60, 63, '80', blue, 13) +
        dim(283, peak, 283, end, brick, 5) +
        label(308, 79, '125', brick, 13) +
        (show
          ? measure(80, start, 255, start) +
            measure(178, end, 281, end) +
            arrow(181, start, 181, end, brick, 2.7) +
            label(211, 111, '−45', brick, 14)
          : '') +
        proof(show, '正、逆反应活化能都量到同一个峰顶', '终态较低，ΔH = 80 − 125 = −45 kJ/mol', 177)
      )
    },
    196
  )
  read(
    'CA12b',
    '氢气和氧气生成二摩尔液态水，反向并改变系数求一摩尔液态水分解的焓变',
    '反向时焓变改号，系数减半时焓变也减半，结果为正二百八十六千焦每摩尔',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 42 + 72 * j
          return (
            chip(13, y - 30, 334, 61, j ? ice : ivory) +
            t(73, y + 4, j ? 'H₂O(l)' : '2H₂(g) + O₂(g)', ink, 14) +
            sign(137, y, 216, j ? '分解' : '化合', j ? (show ? '+286' : '?') : '−572', j ? teal : brick) +
            t(282, y + 4, j ? 'H₂(g) + ½O₂(g)' : '2H₂O(l)', ink, 14)
          )
        }) + proof(show, '两条热化学方程式的 ΔH 单位均为 kJ/mol', '先反向再减半，ΔH = +572 ÷ 2 = +286 kJ/mol')
      )
    }
  )
  read(
    'CA12c',
    '已知从 A 到 B 和从 A 到 C 的焓变，求从 B 到 C 的焓变',
    '从 B 到 A 是正五十，再由 A 到 C 是负一百三十，合计负八十千焦每摩尔',
    (show) => {
      return (
        node(178, 28, 'A', 19, 'slate') +
        node(58, 118, 'B', 20, 'jade') +
        node(299, 118, 'C', 20, 'ochre') +
        (show ? arrow(79, 102, 155, 43, teal) : arrow(155, 43, 79, 102, edge)) +
        label(88, 52, show ? '+50' : '−50', teal, 15) +
        arrow(201, 43, 278, 102, edge) +
        label(278, 52, '−130', brick, 15) +
        arrowNote(88, 118, 268, show ? '−80' : '?', blue) +
        proof(show, '图中各段 ΔH 的单位为 kJ/mol，追踪 B → C', 'B → A → C，所以 ΔH = +50 − 130 = −80 kJ/mol')
      )
    }
  )
  read(
    'CA12d',
    '四份等量的零点二五摩尔甲烷合起来是一摩尔，按标准燃烧焓换算',
    '每摩尔甲烷燃烧放热八百九十千焦，标准摩尔燃烧焓取负号',
    (show) => {
      return (
        rep(4, (j) => {
          const x = 58 + 81 * j
          return (
            panel(x - 34, 34, 68, 46, 'slate') +
            label(x, 64, '0.25', ink, 15) +
            (!j || show
              ? flame(x, 128, 1.23) + t(x, 147, '222.5 kJ', brick, 13)
              : label(x, 117, '?', edge, 16))
          )
        }) +
        t(178, 22, '甲烷的物质的量 / mol', ink, 14) +
        proof(show, '四份相同的甲烷，完全燃烧共放出多少热量？', '每摩尔放热 890 kJ，标准燃烧焓为 −890 kJ/mol')
      )
    }
  )
  read(
    'CA12e',
    '混合液温度升高五摄氏度，计算每生成一摩尔水时反应的焓变',
    '溶液吸热二点一千焦，反应放热二点一千焦，折合每摩尔水负五十二点五千焦',
    (show) => {
      return (
        vessel(85, 133, 118, 92, 0.75, 'water') +
        thermo(55, 110, 101, show ? 0.8 : 0.46) +
        label(102, 61, '升温 5 ℃', brick, 13) +
        label(102, 108, '100 g', ink, 14) +
        route(
          [
            ['溶液吸热', show ? '+2.1 kJ' : 'mcΔT', brick],
            ['反应放热', show ? '2.1 kJ' : '？', blue],
            ['生成水', '0.040 mol', ink],
          ],
          155,
          14,
          194,
          43
        ) +
        proof(show, '忽略散热，溶液温度升高，反应的热量谁吸收了？', 'ΔH = −2.1 ÷ 0.040 = −52.5 kJ/mol')
      )
    }
  )
  read(
    'CA12f',
    '稀酸和稀碱按一比一中和，比较各自能提供的氢离子和氢氧根',
    '盐酸的物质的量较少，生成水零点零五摩尔，总放热二点八五千焦',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 34 + 77 * j
          return (
            t(50, y + 4, j ? 'OH⁻' : 'H⁺', j ? blue : brick, 15) +
            rep(
              j ? 8 : 5,
              (i) =>
                panel(96 + i * 30, y - 16, 26, 29, j ? 'azure' : 'clay') +
                (show && i < 5 && !j ? arrow(109 + i * 30, y + 19, 109 + i * 30, y + 54, teal, 2.1) : '')
            ) +
            t(j ? 244 : 170, y + 35, j ? '0.080 mol' : show ? '' : '0.050 mol', ink, 13)
          )
        }) +
        (show ? label(282, 35, '盐酸耗尽', teal, 13) : '') +
        proof(show, '每格 0.010 mol，比较能配成几份水', '按生成水计算，总放热量为 0.050 × 57 = 2.85 kJ')
      )
    }
  )

  function bath(show, c = 'water', left = 'slate', right = 'slate', unknown = false) {
    return (
      vessel(180, 144, 268, 99, 0.77, c, '', false) +
      link('M83 62V25H140M220 25H277V62') +
      face(136, 7, 88, 36, 'slate', ivory) +
      t(180, 31, '直流', ink, 13) +
      rep(2, (j) => {
        const x = 83 + 194 * j
        return (
          strip(x - 12, 52, 24, 80, j ? right : left) +
          (show || !unknown ? label(x + (j ? -20 : 20), 44, j ? '−' : '+', j ? teal : brick, 16) : '')
        )
      })
    )
  }
  read(
    'CA13a',
    '直流电源接到电解槽两端，右侧工件上有金属离子得电子，判断该接哪个极',
    '工件上发生还原反应，在电解池中是阴极，与电源负极相连',
    (show) => {
      return (
        bath(show, 'water', 'slate', 'ochre', true) +
        label(278, 86, '工件', ink, 14) +
        rep(3, (j) => node(144 + (j % 2) * 29, 83 + j * 21, 'Mⁿ⁺', 15, 'azure')) +
        arrowNote(195, 115, 252, '还原', teal) +
        (show
          ? arrow(277, 28, 277, 50, brick, 2.6) +
            label(302, 33, 'e⁻', brick, 14) +
            strip(261, 90, 6, 41, 'sand') +
            label(307, 115, '阴极', teal, 13)
          : '') +
        proof(show, '工件上不断有金属析出，电子从哪里来？', '工件得电子，接电源负极，在电解池中称为阴极')
      )
    }
  )
  read(
    'CA13b',
    '碱性水溶液中氧气在阴极按四电子路径还原，核对电荷和氢氧原子',
    '一个氧分子和两个水分子共获得四个电子生成四个氢氧根，氧、氢和电荷均守恒',
    (show) => {
      return (
        strip(160, 11, 25, 130) +
        label(172, 78, '阴极', ink, 13) +
        twin(47, 38, 'O', 12, -25) +
        arrowNote(78, 39, 144, 'O₂', teal) +
        rep(2, (j) => aqua(46 + j * 40, 99, 1.1, j * 45)) +
        (show
          ? t(69, 139, '2H₂O', blue, 14) +
            rep(4, (i) => node(288 + 10 * (i % 2), 24 + i * 34, 'OH⁻', 16, 'jade')) +
            arrowNote(197, 88, 261, '4OH⁻', teal)
          : t(68, 138, '水溶液', ink, 14) + t(282, 103, '还原产物？', ink, 14)) +
        arrow(243, 27, 188, 27, brick) +
        label(216, 49, '4e⁻', brick, 14) +
        proof(show, '碱性水溶液中用 H₂O、OH⁻ 配平', 'O₂ + 2H₂O + 4e⁻ → 4OH⁻')
      )
    }
  )
  read(
    'CA13c',
    '锌银原电池负极每消耗一摩尔锌，判断正极银离子和电子的变化',
    '负极每摩尔锌给出两摩尔电子，正极上两摩尔银离子恰好得到这些电子析出银',
    (show) => {
      return (
        daniell(true, 'Ag', 'Ag⁺', show ? 'e' : 'test') +
        proof(show, 'Zn 作负极，Zn → Zn²⁺ + 2e⁻', '正极为 2Ag⁺ + 2e⁻ → 2Ag，消耗 2 mol Ag⁺', 180)
      )
    },
    198
  )
  read(
    'CA13d',
    '两室由只允许镁离子通过的膜隔开，外电路转移零点六摩尔电子',
    '每个镁离子带两个单位正电荷，跨膜物质的量为零点三摩尔',
    (show) => {
      return (
        vessel(180, 144, 277, 91, 0.8, 'water', '', false) +
        link('M68 60V24H293V59') +
        rep(2, (j) => strip(56 + 225 * j, 50, 23, 78)) +
        rep(9, (i) => r(175, 55 + 10 * i, 10, 8, teal)) +
        label(181, 28, '0.60 mol e⁻', ink, 15) +
        (show
          ? rep(2, (j) => charge(100 + j * 159, 24, true)) +
            node(180, 100, 'Mg²⁺', 22, 'azure') +
            label(180, 138, '每 2 个电子对应 1 个镁离子', teal, 13)
          : rep(2, (j) => node(122 + 118 * j, 101, 'Mg²⁺', 22, 'azure'))) +
        proof(show, '只有 Mg²⁺ 能过膜，不计电荷积累', '1 mol Mg²⁺ 带 2 mol 正电荷，过膜 0.30 mol')
      )
    }
  )
  read(
    'CA13e',
    '层状电极放电时脱出零点二摩尔锂离子，忽略电子的质量',
    '锂离子离开电极，减少的质量近似等于零点二摩尔锂的质量，即一点四克',
    (show) => {
      return (
        rep(
          4,
          (j) => strip(22, 14 + 39 * j, 143, 12) + rep(9, (k) => ball(32 + 15.5 * k, 20 + j * 39, 5, 'slate'))
        ) +
        rep(3, (j) => {
          const x = 74 + 45 * (j % 2),
            y = 40 + 39 * j
          return (
            (show ? ghost(node(x, y, 'Li⁺', 12, 'iris')) : node(x, y, 'Li⁺', 12, 'iris')) +
            arrow(x + 17, y, 202, y, teal) +
            (show ? node(221, y, 'Li⁺', 15, 'iris') : '')
          )
        }) +
        t(289, 62, '放电', ink, 14) +
        t(289, 92, '0.20 mol', teal, 14) +
        proof(show, '按 LiC₆ → C₆ + Li⁺ + e⁻ 追踪离开的粒子', '脱出 Li⁺，质量约减少 0.20 × 7 = 1.4 g')
      )
    }
  )
  read(
    'CA13f',
    '恒定电流二安培，放电三十分钟，根据电流时间图求总电荷量',
    '三十分钟是一千八百秒，图下矩形面积为三千六百安培秒，即三千六百库仑',
    (show) => {
      return (
        plot(44, 119, 283, 82, show ? 't / s' : 't / min', 'I / A') +
        (show ? tint(0.85, r(44, 51, 240, 68, '#ade5cc')) + t(164, 90, 'Q = I × t', teal, 18) : '') +
        l(44, 51, 284, 51, teal, 3) +
        dash(284, 51, 284, 119, gray, 1.4) +
        t(25, 56, '2.0', ink, 13) +
        t(32, 137, '0', edge, 13) +
        t(280, 139, show ? '1800' : '30', show ? brick : ink, 13) +
        proof(show, '先看横轴的时间单位，再计算通过的电荷量', '30 min = 1800 s，电荷量为 2.0 × 1800 = 3600 C')
      )
    }
  )
  read(
    'CA13g',
    '硫酸铜溶液用铜作两极电解，比较两极使溶液铜离子数如何变化',
    '通过相同电荷时，阳极溶出和阴极消耗的铜离子一样多，溶液体积不变，浓度近似不变',
    (show) => {
      return (
        bath(show, 'cu', 'sand', 'sand') +
        rep(2, (j) => label(83 + j * 194, 83, 'Cu', ink, 14)) +
        (show
          ? arrow(99, 105, 155, 105, brick) +
            arrow(208, 105, 261, 105, teal) +
            label(179, 111, 'Cu²⁺', ink, 14) +
            label(137, 80, '溶出', brick, 13) +
            label(225, 80, '析出', teal, 13) +
            strip(259, 95, 8, 38, 'sand')
          : label(179, 110, 'CuSO₄ 溶液', ink, 15)) +
        proof(show, '只发生铜的溶解与析出，体积不变', '同一电流通过两极，Cu²⁺ 等量增减，浓度近似不变')
      )
    }
  )
  read(
    'CA13h',
    '电解时通过零点五摩尔电子，只有百分之八十用于析铜',
    '实际用于还原铜离子的电子有零点四摩尔，每摩尔铜需要两摩尔电子，因此析出零点二摩尔铜',
    (show) => {
      return (
        rep(
          5,
          (j) =>
            panel(32 + j * 60, 16, 55, 31, j === 4 && show ? 'slate' : 'azure') +
            label(59 + j * 60, 37, '0.10', ink, 14)
        ) +
        t(181, 68, '各格代表通过的电子量 / mol', edge, 13) +
        (show
          ? rep(
              2,
              (j) =>
                arrow(87 + 119 * j, 78, 87 + 119 * j, 102, teal) + node(87 + 119 * j, 125, 'Cu', 19, 'sand')
            ) + label(295, 116, '副反应', edge, 13)
          : t(181, 116, '析铜的电流效率为 80%', ink, 15)) +
        proof(show, '先扣除副反应消耗的电子，再用电子守恒', 'Cu²⁺ + 2e⁻ → Cu，0.50 × 80% ÷ 2 = 0.20 mol')
      )
    }
  )
  read(
    'CA13i',
    '用惰性电极电解稀硫酸钠溶液，观察阴极附近水的变化，忽略混合',
    '阴极发生水的还原，产生氢气和氢氧根，局部碱性增强',
    (show) => {
      return (
        bath(show) +
        (show
          ? bubbles(255, 125, 8) +
            bubbles(299, 110, 6) +
            aqua(166, 98, 1.34) +
            arrow(191, 96, 245, 96, teal) +
            label(225, 124, 'OH⁻', blue, 14) +
            label(307, 45, 'H₂', ink, 14)
          : label(177, 100, '稀 Na₂SO₄', ink, 15)) +
        label(82, 82, '阳极', brick, 13) +
        label(277, 82, '阴极', teal, 13) +
        proof(show, '只考虑电解开始时，暂不混合两极附近溶液', '阴极 2H₂O + 2e⁻ → H₂↑ + 2OH⁻，pH 升高')
      )
    }
  )

  read(
    'CA13j',
    '铁表面形成微电池，铁先转化为二价铁离子，氧气在正极得电子',
    '每摩尔氧气得四摩尔电子，铁每摩尔失两摩尔电子，二者的反应量之比为一比二',
    (show) => {
      return (
        p('M21 97Q178 -14 339 97Z', glass, 1.8, ice) +
        panel(15, 95, 330, 50, 'slate') +
        panel(236, 95, 54, 22, 'sand') +
        t(265, 110, '正极区', ink, 13) +
        label(83, 112, '铁', ink, 15) +
        arrow(86, 92, 86, 56, brick) +
        label(86, 43, 'Fe²⁺', brick, 14) +
        twin(266, 29, 'O', 12, -20) +
        t(177, 27, '0.10 mol O₂', edge, 14) +
        arrow(265, 50, 265, 90, teal) +
        (show
          ? arrow(101, 124, 238, 124, sun, 2.8) +
            label(173, 140, '0.40 mol e⁻', ink, 13) +
            label(137, 83, '失 2e⁻', brick, 13) +
            label(218, 83, '得 4e⁻', teal, 13)
          : '') +
        proof(show, '含氧水膜下，正负极转移的电子总量相等', '1 个 O₂ 对应 2 个 Fe，消耗铁 0.20 mol')
      )
    }
  )
  read(
    'CA13k',
    '两处潮湿铁板表面的锌层和锡层都有破损，让露出的铁与镀层形成微电池',
    '破损后锌先作负极被消耗，锡与铁相接时铁更易失去电子而被腐蚀',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 91 + j * 177
          return (
            p(`M${x - 71} 74q71 -103 142 0l-57 2v19h-28v-19Z`, glass, 1.4, ice) +
            strip(x - 75, 92, 150, 37) +
            rep(
              2,
              (i) =>
                panel(x - 75 + 91 * i, 68, 59, 25, j ? 'iris' : 'jade') +
                label(x - 46 + 91 * i, 86, j ? 'Sn' : 'Zn', ink, 13)
            ) +
            label(x, 117, 'Fe', ink, 15) +
            (show
              ? arrow(x + (j ? 0 : -38), j ? 90 : 68, x + (j ? 0 : -33), 42, brick) +
                label(x, 25, j ? '铁先失电子' : '锌先失电子', brick, 13)
              : label(x, 22, j ? '镀锡铁' : '镀锌铁', ink, 14))
          )
        }) + proof(show, '先比较金属活动性，再确定微电池的负极', '锌比铁活泼，破损后锌优先氧化，铁仍受保护')
      )
    }
  )
  read(
    'CA14a',
    '工件表面均匀镀层的质量、密度和总覆盖面积已知，求厚度',
    '由质量和密度得零点一立方厘米，除以总面积得零点零零一厘米，也就是十微米',
    (show) => {
      return (
        panel(15, 89, 150, 48, 'slate') +
        panel(15, 58, 150, 31, 'sand') +
        label(88, 78, '均匀镀层', ink, 13) +
        label(88, 119, '工件', ink, 14) +
        dim(179, 58, 179, 89, brick, 4) +
        label(193, 78, 'h', brick, 14) +
        t(91, 32, '覆盖 100 cm²', edge, 14) +
        route(
          [
            ['质量', '0.89 g'],
            ['密度', '8.9 g/cm³'],
            [show ? '体积' : '厚度', show ? '0.1 cm³' : '?', teal],
          ],
          206,
          16,
          148,
          43
        ) +
        proof(show, '把均匀镀层展开成薄片，图中厚度已放大', 'h = 体积 ÷ 面积 = 0.0010 cm = 10 μm')
      )
    }
  )
  read(
    'CA14b',
    '质子交换膜氢氧燃料电池中，负极消耗零点六摩尔氢气，求正极耗氧量',
    '每摩尔氢气给二摩尔电子，每摩尔氧气消耗四摩尔电子，需零点三摩尔氧气',
    (show) => {
      return (
        link('M121 70V23H239V70') +
        res(180, 23, '', 48, 'ochre') +
        rep(
          2,
          (j) => panel(111 + j * 117, 54, 24, 82, 'slate') + label(123 + j * 117, 50, j ? '+' : '−', ink, 16)
        ) +
        strip(174, 55, 12, 81, 'jade') +
        twin(53, 55, 'H', 10) +
        twin(306, 55, 'O', 14, 13) +
        arrow(55, 80, 104, 80, teal) +
        arrow(311, 80, 261, 80, teal) +
        t(53, 111, '0.60 mol', ink, 14) +
        t(305, 111, show ? '0.30 mol' : '? mol', ink, 14) +
        (show
          ? arrow(142, 92, 219, 92, teal) +
            label(182, 81, 'H⁺', teal, 14) +
            arrow(129, 23, 150, 23, brick) +
            label(83, 23, '1.20 mol e⁻', brick, 13) +
            aqua(267, 134, 1.04)
          : label(180, 106, '质子膜', teal, 13)) +
        proof(show, '图中仅标出主要物料，比较两极的电子转移量', '2H₂ + O₂ → 2H₂O，氢气与氧气的用量比为 2∶1')
      )
    }
  )
})()
;
// guide-sketch-equilibrium.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    white,
    teal,
    fog,
    ice,
    blue,
    brick,
    sun,
    rep,
    p,
    l,
    g,
    tint,
    r,
    dot,
    t,
    label,
    chip,
    dash,
    arrow,
    brace,
    curve,
    panel,
  } = islandInk

  const { face } = benchInk
  const { vessel, bubbles, strip } = inkLab

  const { cos, sin, min } = Math
  const { read, proof, plot, measure } = studyInk

  const { node, twin, arrowNote, fraction, sign } = guideChem

  read(
    'CA21a',
    '焓变和熵变都为正，用吉布斯自由能随温度变化的关系判定正向自发的温度范围',
    '统一为千焦后自由能等于四十减去零点一乘热力学温度，超过四百开尔文时自由能变化为负',
    (show) => {
      return (
        plot(52, 127, 263, 90, 'T / K', 'ΔG / (kJ/mol)', 97) +
        t(35, 54, '40', ink, 13) +
        t(35, 102, '0', ink, 13) +
        (show
          ? tint(0.45, r(212, 98, 103, 29, '#b2e2d0')) +
            l(52, 49, 312, 127, teal, 3) +
            dot(212, 97, 4, brick) +
            label(211, 117, '400', brick, 13) +
            label(224, 53, 'ΔG = 40 − 0.100 T', ink, 14) +
            label(280, 93, 'ΔG ＜ 0', teal, 13)
          : t(191, 59, 'ΔH = +40 kJ/mol', ink, 14) + t(191, 84, 'ΔS = +100 J/(mol·K)', ink, 14)) +
        proof(show, '恒温恒压只做体积功，把 ΔH、TΔS 的单位统一', '令 ΔG ＜ 0，得 T ＞ 400 K。临界点不取等号')
      )
    }
  )
  read(
    'CA21b',
    '对比碳酸钙分解、水蒸气凝结和合成氨，先看气体是否增加',
    '碳酸钙变为氧化钙并产生二氧化碳气体，体系可实现的微观状态增多，熵明显增大',
    (show) => {
      const entries = [
        ['CaCO₃(s)', 'CaO(s) + CO₂(g)', '多 1 份'],
        ['H₂O(g)', 'H₂O(l)', '少 1 份'],
        ['N₂ + 3H₂', '2NH₃', '少 2 份'],
      ]
      return (
        rep(3, (j) => {
          const y = 32 + j * 46
          return (
            chip(8, y - 22, 344, 43, show && !j ? fog : ivory) +
            t(60, y + 5, entries[j][0], ink, 14) +
            arrow(113, y, 148, y, edge) +
            t(212, y + 5, entries[j][1], ink, 13) +
            (show ? t(313, y + 5, entries[j][2], j ? brick : teal, 13) : '')
          )
        }) + proof(show, '第三行均为气体。比较每一行气体的计量数', 'CaCO₃ 分解放出气体，体系熵显著增大')
      )
    }
  )
  read(
    'CA21c',
    '从一份甲变为两份乙的可逆反应出发，换成四份乙变为两份甲',
    '反应逆向平衡常数取倒数，系数扩大到原来的两倍再平方，结果为十六分之一',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 63 + j * 118
          return (
            panel(x - 50, 19, 100, 41, j === 2 ? 'azure' : 'slate') +
            label(x, 45, ['A ⇌ 2B', '2B ⇌ A', '4B ⇌ 2A'][j], ink, 15) +
            t(
              x,
              129,
              j === 0 ? 'K = 4' : show ? (j === 1 ? 'K = 1/4' : 'K = 1/16') : 'K = ?',
              j === 2 ? teal : ink,
              14
            )
          )
        }) +
        arrowNote(72, 93, 168, show ? '反向' : '？', brick) +
        arrowNote(194, 93, 286, show ? '系数加倍' : '？', teal) +
        proof(show, '同一温度、同一约定，对照三条反应式', '先取倒数，再平方，K = (1/4)² = 1/16')
      )
    }
  )
  read(
    'CA21d',
    '浓度已知，比较反应商与给定平衡常数五的大小',
    '反应商等于零点三除以零点二与零点五的乘积，结果为三，小于五，反应正向进行',
    (show) => {
      return (
        t(103, 24, 'A + B ⇌ C', ink, 16) +
        rep(3, (j) => {
          const x = 43 + 66 * j,
            c = [0.2, 0.5, 0.3][j]
          return (
            panel(x - 19, 120 - 126 * c, 38, 126 * c, j === 2 ? 'azure' : 'jade') +
            t(x, 114 - 126 * c, c.toFixed(2), edge, 13) +
            t(x, 141, 'ABC'[j], ink, 14)
          )
        }) +
        (show
          ? fraction(271, 65, '0.30', '0.20 × 0.50', 112, ink) + t(272, 120, 'Q = 3 ＜ 5', teal, 15)
          : t(271, 70, 'Kc = 5', teal, 16) + t(269, 106, 'Q = ?', ink, 15)) +
        proof(show, '柱高表示当前浓度，单位 mol/L，同一约定下比较', 'Q ＜ K，产物相对不足，反应净向右进行')
      )
    }
  )
  function amountStrip(y, title, a, b, c = ink) {
    return (
      chip(12, y - 16, 336, 29, y % 2 ? ivory : ice) +
      t(67, y + 4, title, edge, 13) +
      t(177, y + 4, a, c, 14) +
      t(285, y + 4, b, c, 14)
    )
  }
  read(
    'CA21e',
    '恒容二升，反应为一份甲生成两份乙，利用平衡时乙的量补齐三段式',
    '生成零点八摩尔乙，消耗零点四摩尔甲，平衡时甲乙的浓度分别是零点三和零点四摩尔每升',
    (show) => {
      return (
        t(68, 22, '量 / mol', ink, 13) +
        t(177, 22, 'A', ink, 16) +
        t(231, 22, '⇌', edge, 17) +
        t(285, 22, '2B', ink, 16) +
        amountStrip(47, '起始', '1.0', '0') +
        amountStrip(78, '变化', show ? '−0.40' : '−x', show ? '+0.80' : '+2x', brick) +
        amountStrip(109, '平衡', show ? '0.60' : '?', '0.80', teal) +
        t(180, 145, show ? '平衡浓度分别为 0.30、0.40 mol/L' : '容器体积为 2.0 L', ink, 14) +
        proof(show, '先按变化量之比填表，再换算成浓度', '按题设单位，Kc = 0.40² ÷ 0.30 ≈ 0.533')
      )
    }
  )
  read(
    'CA21f',
    '一百摩尔原料中剩余二十摩尔，用于目标反应的有六十摩尔',
    '消耗的原料为八十摩尔，选择性以消耗量为分母，等于百分之七十五',
    (show) => {
      return (
        t(179, 23, '初始 100 mol A', ink, 15) +
        panel(28, 37, 180, 46, 'jade') +
        panel(208, 37, 60, 46, 'ochre') +
        panel(268, 37, 60, 46, 'slate') +
        label(119, 65, '目标 60', ink, 15) +
        label(238, 65, show ? '副 20' : '副反应', ink, 13) +
        label(298, 65, '剩 20', ink, 13) +
        (show
          ? brace(28, 102, 268, '已消耗 80 mol', teal) + label(300, 137, '未消耗', edge, 13)
          : t(180, 125, '哪些原料要计入分母？', edge, 14)) +
        proof(show, '各块宽度表示对应的 A 的物质的量，单位 mol', '按消耗量算，选择性为 60 ÷ 80 = 75%')
      )
    }
  )
  read(
    'CA21g',
    '密闭容器中有两摩尔A、一摩尔 B和三摩尔惰性气体，按理想气体模型求分压',
    '包括惰性组分在内总量为六摩尔，A 占三分之一，分压为一百千帕',
    (show) => {
      return (
        face(14, 10, 184, 134, 'slate', ice) +
        rep(6, (i) => {
          const x = 48 + (i % 3) * 57 + 8 * sin(i),
            y = 44 + 62 * Math.floor(i / 3) + 7 * cos(i)
          return node(
            x,
            y,
            !i || i === 4 ? 'A' : i === 2 ? 'B' : '惰',
            19,
            !i || i === 4 ? 'ochre' : i === 2 ? 'jade' : 'slate'
          )
        }) +
        t(273, 35, '总压 300 kPa', ink, 15) +
        (show
          ? fraction(273, 83, '2', '2 + 1 + 3', 93, ink) + t(274, 135, 'A 占 1/3', teal, 14)
          : t(276, 89, 'A 的分压？', ink, 15)) +
        proof(show, '每球代表 1 mol 气体，注意把惰性气体计入总量', 'A 的分压 = 300 × 2/6 = 100 kPa')
      )
    }
  )
  read(
    'CA21h',
    '合成氨平衡体系恒温恒压充入氩气，比较体积和原有气体的分压',
    '恒压加入惰性气体体积增大，原有气体各自分压降低，平衡向气体计量数较大的一侧移动',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 77 + 201 * j,
            top = show && j ? 27 : 62
          return (
            vessel(x, 140, 126, 120, 0, 'water', '', false) +
            (j && !show
              ? label(x, 81, '体积？', ink, 16)
              : strip(x - 61, top, 122, 12) +
                strip(x - 8, 8, 16, top - 8) +
                twin(x - 33, 110, 'N', 10) +
                twin(x + 22, 91, 'H', 7, -32) +
                label(x + 25, 126, 'NH₃', ink, 13) +
                (j
                  ? node(x - 27, 58, 'Ar', 13, 'iris') +
                    node(x + 29, 61, 'Ar', 13, 'iris') +
                    dash(x - 57, 69, x + 57, 69, gray, 1.4)
                  : ''))
          )
        }) +
        sign(145, 80, 210, '充 Ar', '恒压') +
        proof(show, 'N₂ + 3H₂ ⇌ 2NH₃，气体只示种类，不表示配比', '体积增大，原有气体分压降低，平衡向左移动')
      )
    }
  )
  read(
    'CA21i',
    '温度由四百开尔文升至五百开尔文时，同一反应式的平衡常数由八变为二',
    '升温后平衡常数减小，说明升温有利于逆反应，所以正反应放热',
    (show) => {
      return (
        plot(49, 121, 257, 79, 'T / K', 'K') +
        r(64, 115, 14, 12, white) +
        p('M63 121l4 -5l5 10l6 -5', edge, 1.5) +
        rep(2, (j) => {
          const x = 97 + j * 160,
            y = 49 + j * 54
          return (
            measure(x, y, x, 121) +
            measure(49, y, x, y) +
            t(32, y + 5, j ? '2' : '8', edge, 13) +
            dot(x, y, 5, j ? brick : teal) +
            t(x, 142, j ? '500' : '400', ink, 14)
          )
        }) +
        (show ? arrow(111, 51, 241, 96, brick, 2.8) + label(236, 56, '升温，K 减小', brick, 13) : '') +
        proof(show, '两个点表示测得的 K，不假设线性关系', '升温有利于吸热方向，故逆反应吸热、正反应放热')
      )
    }
  )

  read(
    'CA22a',
    '同温保持 B 的浓度不变，A 的浓度变成原来的三倍，初速变成原来的九倍',
    '速率方程中其他量不变，三的指数次方等于九，所以反应级数为二',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 19 + j * 68
          return (
            t(57, y + 8, j ? '初速率' : 'A 的浓度', ink, 14) +
            panel(114, y - 7, 22, 20, 'slate') +
            arrow(143, y + 4, 165, y + 4, edge) +
            rep(j ? 9 : 3, (i) => panel(171 + 18 * i, y - 7, 17, 20, j ? 'jade' : 'azure')) +
            t(184, y + 38, j ? '增至 9 倍' : '增至 3 倍', j ? teal : blue, 14)
          )
        }) + proof(show, '同一温度，B 的浓度不变，比较两行的倍数', '初速率之比为 3ᵐ = 9，故 m = 2')
      )
    }
  )
  read(
    'CA22b',
    '相同质量的碳酸钙大块和粉末分别与过量盐酸反应，比较起始产气速度',
    '粉碎后的质量和成分相同，增加的是暴露在盐酸中的有效接触面积',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 92 + 175 * j
          return (
            vessel(x, 120, 138, 96, 0.78, 'acid', '', false) +
            bubbles(x - 19, 81, j ? 7 : 2) +
            bubbles(x + 20, 85, j ? 6 : 2) +
            (j
              ? rep(9, (i) =>
                  panel(x - 53 + (i % 5) * 22, 101 - 18 * Math.floor(i / 5) + (i % 2) * 3, 13, 13, 'slate')
                )
              : panel(x - 21, 77, 39, 39, 'slate')) +
            (show
              ? j
                ? rep(5, (i) =>
                    l(x - 53 + i * 22, 101 + (i % 2) * 3, x - 42 + i * 22, 101 + (i % 2) * 3, sun, 2.4)
                  )
                : l(x - 20, 77, x + 17, 77, brick, 2.5)
              : '') +
            t(x, 142, j ? '粉末，放气较快' : '大块，放气较慢', ink, 13)
          )
        }) + proof(show, '等质量、同温、盐酸相同且过量，比较反应界面', '粉碎使有效接触面积增大，初始反应更快')
      )
    }
  )
  read(
    'CA22c',
    '两步反应能量图，第二步从中间体出发，比较相邻谷底与峰顶',
    '第二步能垒是六十与负四十之差，即一百千焦每摩尔',
    (show) => {
      return (
        plot(39, 130, 274, 93, '反应进程', '能量') +
        t(254, 20, '单位 kJ/mol', edge, 13) +
        p('M41 98H67C79 98 85 38 108 38 S135 128 168 128 S214 53 241 53 S276 113 296 113H309', teal, 3) +
        label(58, 90, '0', ink, 13) +
        label(108, 30, '80', ink, 13) +
        label(162, 147, '−40', ink, 13) +
        label(242, 43, '60', ink, 13) +
        label(303, 104, '−20', ink, 13) +
        (show
          ? measure(168, 128, 266, 128) +
            measure(169, 53, 239, 53) +
            arrow(169, 124, 169, 54, brick, 2.5) +
            label(189, 83, '100', brick, 14)
          : '') +
        proof(
          show,
          '各点的能量相对同一个起点，第二步从哪里开始？',
          '从中间体到第二个峰，60 − (−40) = 100 kJ/mol'
        )
      )
    }
  )
  read(
    'CA22d',
    '反应开始五秒以后才开始收集气体，计时却从反应一开始就计入',
    '气体漏收一段，总用时没有相应扣减，所以按收集量算出的平均产气速率偏小',
    (show) => {
      return (
        arrow(23, 63, 339, 63, edge) +
        panel(36, 44, 82, 20, 'clay') +
        panel(118, 44, 195, 20, 'jade') +
        t(36, 34, '开始', ink, 13) +
        t(124, 34, '5 s 密闭', ink, 13) +
        t(302, 34, '读数', edge, 13) +
        brace(36, 108, 313, '计入的时间', blue) +
        (show
          ? label(73, 86, '漏收', brick, 14) + label(219, 86, '收集的气体', teal, 14)
          : label(74, 85, '气体逸出', brick, 13) + label(219, 85, '收集气体', teal, 13)) +
        proof(show, '时间轴示意，仅按收集的气体体积计算平均速率', '少算了气体体积，时间仍用全程，结果偏小')
      )
    }
  )
  read(
    'CA23a',
    '相同反应均未达平衡，一分钟时四百开尔文的产率较高，区分定时值和最终值',
    '定时产率同时受速率、平衡限制影响，放热反应可在高温下起步更快而平衡产率较低',
    (show) => {
      const cold = (u) => [45 + u, 122 - 87 * (1 - Math.exp(-u / 91))],
        hot = (u) => [45 + u, 122 - 56 * (1 - Math.exp(-u / 29))]
      return (
        plot(45, 122, 276, 91, '时间', '产率') +
        curve(hot, 0, show ? 274 : 67, brick, 2.8) +
        curve(cold, 0, show ? 274 : 67, teal, 2.8) +
        dash(112, 36, 112, 122, edge, 1.4) +
        t(112, 143, '1 min', ink, 13) +
        dot(...hot(67), 4, brick) +
        dot(...cold(67), 4, teal) +
        (show
          ? label(265, 33, '350 K', teal, 13) + label(263, 87, '400 K', brick, 13)
          : label(162, 70, '400 K', brick, 14) + label(162, 94, '350 K', teal, 14)) +
        proof(show, '曲线为示意，一分钟时两组都未达到平衡', '图示一种可能，初期产率较高不代表平衡产率更高')
      )
    }
  )
  read(
    'CA23b',
    '两种催化剂下转化率、目标选择性不同，比较相同投料时的目标收率',
    '甲的目标收率百分之五十四，乙为百分之六十四，乙的目标产物更多',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 37 + j * 69,
            k = j ? 0.8 : 0.9,
            s = j ? 0.8 : 0.6
          return (
            t(31, y + 5, j ? '乙' : '甲', ink, 15) +
            face(55, y - 19, 283, 32, 'slate', ivory) +
            r(59, y - 15, 275 * k, 24, '#9dc5d6') +
            (show ? r(59, y - 15, 275 * k * s, 24, '#7bceb3') : '') +
            label(136, y + 2, show ? (j ? '目标 64%' : '目标 54%') : j ? '转化 80%' : '转化 90%', ink, 14) +
            t(177, y + 32, j ? '目标选择性 80%' : '目标选择性 60%', edge, 13)
          )
        }) + proof(show, '每个外框为相同投入量，按转化量算目标份额', '收率 = 转化率 × 选择性，乙的收率较高')
      )
    }
  )
  read(
    'CA24a',
    '固定光程，恒温压缩二氧化氮和四氧化二氮平衡混合物，对比压缩前、压缩瞬间和随后',
    '与刚压缩完相比，平衡向气体计量数较小的方向调整，二氧化氮减少，颜色逐渐变浅',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 63 + 118 * j,
            top = !j ? 36 : 67
          return (
            vessel(x, 119, 88, 96, 0, 'water', '', false) +
            strip(x - 43, top, 86, 12) +
            strip(x - 7, 8, 14, top - 8) +
            (j !== 2 || show
              ? r(x - 41, top + 12, 82, 104 - top, ['#dbab8a', '#9c4d2c', '#b87348'][j])
              : label(x, 105, '?', edge, 18)) +
            t(x, 141, ['压缩前', '刚压缩完', '重新平衡'][j], ink, 13)
          )
        }) +
        proof(show, '看后两个时刻。光程不变，颜色仅表示浓度趋势', '压缩后 2NO₂ ⇌ N₂O₄ 正移，较刚压缩完时变浅')
      )
    }
  )
  read(
    'CA24b',
    '按一比一计量的可逆反应中，两次初始投料量不同，比较甲乙两组 A 的转化率',
    '产物增多而原料投入更多，生成量与投料量之比从百分之六十降为百分之四十',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 24 + j * 69,
            w = 134 * (j + 1),
            z = j ? 107.2 : 80.4
          return (
            t(27, y + 15, j ? '乙' : '甲', ink, 14) +
            panel(54, y, w, 24, 'slate') +
            (show
              ? panel(54, y, z, 24, 'jade') + label(54 + z / 2, y + 17, j ? '40%' : '60%', ink, 14)
              : label(54 + w / 2, y + 16, j ? '2 mol A' : '1 mol A', ink, 13)) +
            t(135, y + 47, j ? '生成 C 0.80 mol' : '生成 C 0.60 mol', edge, 13)
          )
        }) +
        proof(
          show,
          'A + B ⇌ C，开始没有 C，按各自的 A 投料量比较',
          '甲为 0.60 ÷ 1 = 60%，乙为 0.80 ÷ 2 = 40%'
        )
      )
    }
  )
})()
;
// guide-sketch-aqueous.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    ivory,
    white,
    teal,
    fog,
    ice,
    blue,
    brick,
    sun,
    plum,
    rep,
    p,
    l,
    o,
    g,
    r,
    dot,
    t,
    label,
    chip,
    dash,
    arrow,
    brace,
    ball,
    panel,
  } = islandInk

  const { face, meter } = benchInk
  const { vessel, tube, conical, volumetric, sediment, burette, strip, glass, clear } = inkLab
  const { ppt } = benchChem

  const { read, proof, scaleLine } = studyInk

  const { charge } = inkStation

  const { node, aqua, vial, arrowNote, fraction, sign } = guideChem

  read(
    'CA31a',
    '列出碳酸钠水溶液的主要离子，按每个粒子携带的电荷量计数',
    '每一个碳酸根带两个单位负电荷，电荷守恒式中碳酸根浓度的系数是二',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 95 + j * 172
          return (
            face(x - 79, 11, 157, 132, 'slate', j ? ice : ivory) +
            t(x, 34, j ? '负电荷' : '正电荷', j ? blue : brick, 14) +
            (j ? ['OH⁻', 'HCO₃⁻', 'CO₃²⁻'] : ['Na⁺', 'H⁺'])
              .map((ion, i) => {
                const y = 59 + i * 33
                return (
                  t(x - 16, y + 4, ion, ink, 15) +
                  (show ? rep(i === 2 ? 2 : 1, (k) => charge(x + 32 + 20 * k, y, !!j)) : '')
                )
              })
              .join('')
          )
        }) +
        proof(show, '按每个离子的电荷数比较，不按离子种类求和', '每个 CO₃²⁻ 带 2 个单位负电荷，浓度要乘 2')
      )
    }
  )
  read(
    'CA31b',
    '醋酸钠溶液中含碳物种只有醋酸和醋酸根，按物料守恒合并两种浓度',
    '两种含碳粒子都含两个碳原子，两者浓度之和等于初始浓度，故醋酸根浓度是零点一减去 x',
    (show) => {
      return (
        brace(41, 17, 319, '总浓度 0.10 mol/L', edge) +
        panel(41, 54, 100, 43, 'ochre') +
        panel(141, 54, 178, 43, 'jade') +
        label(91, 81, 'CH₃COOH', ink, 14) +
        label(230, 81, 'CH₃COO⁻', ink, 14) +
        t(91, 128, 'x', brick, 17) +
        t(230, 128, show ? '0.10 − x' : '?', teal, 17) +
        proof(
          show,
          '只画含碳物种，分界位置示意，浓度用 mol/L',
          '醋酸和醋酸根各含 2 个碳，总浓度为 0.10 mol/L'
        )
      )
    }
  )
  read(
    'CA31c',
    '电荷守恒式与钠、酸根的物料守恒式有共同的项，消去它们',
    '消去钠离子和酸根，得到酸的浓度等于氢氧根浓度减去氢离子浓度',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 39 + j * 69
          return (
            chip(11, y - 25, 338, 52, j ? ivory : ice) +
            t(49, y + 5, j ? '物料' : '电荷', edge, 14) +
            t(120, y + 5, 'c(Na⁺)', ink, 14) +
            t(168, y + 5, '=', ink, 14) +
            t(207, y + 5, 'c(A⁻)', ink, 14) +
            t(289, y + 5, j ? '+ c(HA)' : '+ b − a', j ? teal : brick, 14) +
            (show ? [120, 207].map((x) => l(x - 19, y + 8, x + 18, y - 8, brick, 2)).join('') : '')
          )
        }) + proof(show, '把 c(H⁺) 记为 a，c(OH⁻) 记为 b', '两式相减，公共项消去，c(HA) = b − a')
      )
    }
  )
  read(
    'CA32a',
    '初始浓度为零点一摩尔每升的一元弱酸电离，忽略水的电离，近似计算酸度',
    '令氢离子浓度为 x，用小电离近似得 x 平方约等于十的负六次方，故 pH 约为三',
    (show) => {
      return (
        rep(
          3,
          (j) =>
            t(80 + 100 * j, 27, ['HA', 'H⁺', 'A⁻'][j], ink, 16) +
            t(80 + 100 * j, 53, j ? 'x' : '0.10 − x', teal, 15)
        ) +
        t(130, 28, '⇌', edge, 16) +
        t(230, 28, '+', edge, 16) +
        fraction(94, 102, 'x²', show ? '0.10' : '0.10 − x', 104, ink) +
        t(180, 106, show ? '≈' : '=', edge, 16) +
        t(260, 107, '1.0 × 10⁻⁵', ink, 15) +
        proof(show, '浓度用 mol/L，x 为电离的 HA 的浓度', 'x ≈ 10⁻³，电离约 1%，pH ≈ 3.0')
      )
    }
  )
  read(
    'CA32b',
    '弱酸的初浓度变为原来的百分之一，小电离近似始终成立，比较氢离子浓度',
    '氢离子浓度近似正比于弱酸初浓度的平方根，稀释一百倍后约为原来的十分之一',
    (show) => {
      return (
        vessel(66, 119, 83, 73, 0.74, 'acid') +
        vessel(281, 119, 118, 109, 0.83, 'acid') +
        t(65, 142, '0.10 mol/L', ink, 14) +
        t(281, 142, '0.0010 mol/L', ink, 14) +
        sign(119, 67, 210, '加水', '稀释 100 倍') +
        label(66, 94, 'c(H⁺)', ink, 14) +
        label(283, 91, show ? '原来的 1/10' : 'c′(H⁺) ?', teal, 14) +
        proof(show, '容器大小示意，始终用小电离近似比较浓度', 'c(H⁺) ≈ √(Kₐc₀)，变为原来的 √(1/100) = 1/10')
      )
    }
  )
  read(
    'CA32c',
    '弱酸及其酸根共存，溶液的酸碱度和酸的电离常数已知，比较两种形态的量',
    '酸根与弱酸的浓度比等于酸电离常数除以氢离子浓度，即十比一',
    (show) => {
      return (
        t(180, 27, 'HA ⇌ H⁺ + A⁻', ink, 16) +
        fraction(78, 79, 'c(A⁻)', 'c(HA)', 85, teal) +
        t(141, 85, '=', edge, 17) +
        fraction(205, 79, show ? '10⁻⁵' : 'Kₐ', show ? '10⁻⁶' : 'c(H⁺)', 83, ink) +
        (show
          ? t(297, 84, '= 10', brick, 17) +
            rep(11, (j) => ball(53 + 25 * j, 131, 9, j === 10 ? 'ochre' : 'jade'))
          : t(192, 137, 'pKₐ = 5，pH = 6', edge, 15)) +
        proof(show, '先把 Kₐ 表达式中的浓度比单独写出来', '绿色为 A⁻，黄色为 HA，二者的浓度比为 10∶1')
      )
    }
  )
  read(
    'CA32d',
    '某温度水的离子积为十的负十二次方，用该温度的中性点判断溶液酸碱性',
    '中性时氢离子与氢氧根浓度相等，中性点为六，样品六点五在碱性一侧',
    (show) => {
      return (
        face(15, 10, 330, 132, 'slate', ivory) +
        t(84, 37, 'Kw = 10⁻¹²', ink, 15) +
        (show
          ? r(37, 71, 144, 17, '#f6b399') +
            r(181, 71, 144, 17, '#a1def2') +
            l(181, 54, 181, 84, teal, 2.4) +
            t(181, 129, '中性', teal, 13)
          : '') +
        scaleLine(37, 86, 288, 12, 2) +
        rep(7, (j) => t(37 + 48 * j, 105, 3 + j, edge, 13)) +
        arrow(205, 45, 205, 68, brick, 2.6) +
        label(254, 40, 'pH 6.5', brick, 14) +
        proof(show, '横轴为 pH，先确定该温度的中性点', '中性 pH = 12 ÷ 2 = 6，样品 pH ＞ 6，显碱性')
      )
    }
  )
  read(
    'CA32e',
    '稀盐酸中，氢离子有两种来源，氢氧根只来自水，追踪水电离出的氢离子',
    '水电离产生的氢离子与氢氧根等量，按离子积求出氢氧根为十的负十二次方摩尔每升',
    (show) => {
      return (
        vial(49, 128, '盐酸', 'acid', 64, 83) +
        t(51, 26, 'pH = 2', ink, 14) +
        t(163, 34, 'HCl', brick, 15) +
        aqua(162, 105, 1.35) +
        arrow(185, 34, 267, 34, brick) +
        arrow(183, 92, 266, 42, teal) +
        arrow(188, 113, 267, 113, teal) +
        node(294, 34, 'H⁺', 20, 'clay') +
        node(294, 113, 'OH⁻', 21, 'jade') +
        (show ? label(233, 104, '10⁻¹²', teal, 13) + label(245, 84, '等量', edge, 13) : '') +
        proof(show, '只看 H⁺ 和 OH⁻ 的来源，浓度单位 mol/L', '水贡献的 c(H⁺) = c(OH⁻) = 10⁻¹⁴ ÷ 10⁻² = 10⁻¹²')
      )
    }
  )
  read(
    'CA32f',
    '二十五摄氏度时混合相同浓度的十毫升盐酸和二十毫升氢氧化钠，判断混合液酸碱度',
    '碱过量三毫摩尔，除以三十毫升得到零点一摩尔每升，pH 为十三',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 43 + j * 69
          return (
            t(57, y + 5, j ? '20 mL 碱' : '10 mL 酸', ink, 14) +
            rep(
              j ? 6 : 3,
              (i) =>
                panel(111 + 38 * i, y - 17, 35, 32, j ? 'azure' : 'clay') +
                label(128 + 38 * i, y + 5, j ? 'OH⁻' : 'H⁺', ink, 13) +
                (show && !j ? arrow(129 + 38 * i, y + 18, 129 + 38 * i, 93, edge) : '')
            )
          )
        }) +
        (show ? label(279, 70, '剩余 3 mmol', teal, 13) : '') +
        proof(show, '每格为 1 mmol，先中和，再看溶液总体积', 'c(OH⁻) = 3 mmol ÷ 30 mL = 0.10 mol/L，pH = 13')
      )
    }
  )
  read(
    'CA32g',
    '需要区分五点四零和五点六五两个读数，对比广泛试纸与校准后的仪器',
    '差别仅零点二五，广泛试纸的比色精度不够，宜用校准且精度合适的酸度计',
    (show) => {
      return (
        face(13, 15, 145, 99, 'slate', ivory) +
        rep(
          4,
          (j) =>
            r(27 + 30 * j, 29, 26, 47, ['#ea9372', '#f3bb78', '#ede491', '#acd779'][j]) +
            t(41 + 30 * j, 96, String(j + 4), ink, 13)
        ) +
        t(84, 139, '广泛 pH 试纸', edge, 13) +
        meter(192, 14, 99, 'pH', show ? '5.65' : '5.40', 'azure') +
        p('M292 37H321V64', edge, 3) +
        vessel(298, 129, 78, 65, 0.57, 'water', '', false) +
        strip(315, 55, 12, 58) +
        label(229, 140, 'pH 计', ink, 14) +
        proof(show, '从 pH 5.40 变化到 5.65，怎样跟踪细节？', '相差 0.25，选用经过校准、精度合适的 pH 计')
      )
    }
  )
  read(
    'CA33a',
    '列出弱酸的电离平衡和酸根的水解平衡，考察两反应相加后的结果',
    '电离常数和水解常数相乘等于水的离子积，水解常数为十的负九次方',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 32 + 46 * j
          return (
            chip(11, y - 20, 338, 39, j ? ice : ivory) +
            t(127, y + 5, j ? 'A⁻ + H₂O ⇌ HA + OH⁻' : 'HA ⇌ H⁺ + A⁻', ink, 15) +
            t(277, y + 5, j ? (show ? 'Kh = 10⁻⁹' : 'Kh = ?') : 'Kₐ = 10⁻⁵', j ? teal : brick, 14)
          )
        }) +
        l(29, 111, 332, 111, edge, 1.45) +
        t(180, 138, show ? 'H₂O ⇌ H⁺ + OH⁻' : '两步相加，哪些粒子被消去？', ink, 15) +
        proof(show, '25 ℃，Kw = 1.0 × 10⁻¹⁴', 'Kₐ × Kh = Kw，故 Kh = 10⁻¹⁴ ÷ 10⁻⁵ = 10⁻⁹')
      )
    }
  )
  read(
    'CA33b',
    '二元弱酸的酸式盐中酸式根既可给出质子又可接受质子，比较两个过程',
    '水解常数十的负九次方大于二级电离常数十的负十一次方，水解占优，溶液显碱性',
    (show) => {
      return (
        node(178, 74, 'HA⁻', 26, 'ochre') +
        rep(2, (j) => {
          const x = 44 + j * 271
          return (
            node(x, 74, j ? 'A²⁻' : 'H₂A', 21, j ? 'iris' : 'jade') +
            arrowNote(j ? 213 : 144, 74, j ? 287 : 71, j ? '电离' : '水解', j ? brick : teal) +
            t(j ? 261 : 97, 127, j ? 'Kₐ₂ = 10⁻¹¹' : show ? 'Kh = 10⁻⁹' : 'Kh = Kw/Kₐ₁', j ? brick : teal, 14)
          )
        }) +
        proof(show, '同一 HA⁻ 的两种去向，分别比较对应常数', 'Kh ＞ Kₐ₂，水解占优，通常浓度下溶液显碱性')
      )
    }
  )

  read(
    'CA33c',
    '醋酸钠在水中电离，追踪少量醋酸根水解之后钠离子与醋酸根的数量关系',
    '钠离子仍全部留在溶液，少数醋酸根转化成醋酸，所以钠离子浓度略大于醋酸根',
    (show) => {
      return (
        t(180, 21, show ? '平衡后，水解部分已放大' : '先按完全电离计，暂不考虑水解', ink, 15) +
        rep(2, (j) => {
          const y = 55 + 52 * j
          return (
            t(61, y + 6, j ? 'CH₃COO⁻' : 'Na⁺', ink, 14) +
            panel(109, y - 12, j && show ? 185 : 212, 24, j ? 'jade' : 'azure') +
            (show && j
              ? panel(294, y - 12, 27, 24, 'ochre') + label(291, 141, '少量变为醋酸', brick, 13)
              : '')
          )
        }) +
        proof(show, '考虑水解后，哪一种离子的浓度会减小？', 'c(Na⁺) = c(CH₃COO⁻) + c(CH₃COOH)')
      )
    }
  )
  read(
    'CA33d',
    '把碳酸钠溶液加水稀释，分别比较水解程度和 pH 的变化',
    '加水使水解程度增大，但单位体积中的氢氧根浓度下降，pH 从碱性一侧接近七',
    (show) => {
      return (
        vessel(61, 119, 76, 100, 0.51, 'water') +
        vessel(305, 119, 76, 100, 0.89, 'water') +
        arrowNote(113, 46, 252, '加水稀释', blue) +
        label(180, 82, show ? '水解程度 ↑' : '水解程度？', teal, 15) +
        label(180, 117, show ? 'pH ↓' : 'pH ？', brick, 15) +
        t(60, 141, 'Na₂CO₃', ink, 14) +
        t(307, 141, '25 ℃', ink, 14) +
        proof(show, '一个看水解的比例，一个看溶液的碱性', '盐的水解比例增大，OH⁻ 浓度反而下降，pH 接近 7')
      )
    }
  )
  read(
    'CA34a',
    '氟化钙在纯水中达到沉淀溶解平衡，按化学式确定两种离子的浓度关系',
    '钙离子浓度是摩尔溶解度，氟离子浓度是它的两倍，溶度积为溶解度立方的四倍',
    (show) => {
      return (
        vessel(70, 129, 102, 98, 0.84, 'water', sediment(10, 95, 81, 16, white)) +
        label(72, 87, 'CaF₂', ink, 15) +
        t(234, 28, 'CaF₂(s) ⇌ Ca²⁺ + 2F⁻', ink, 16) +
        node(188, 75, 'Ca²⁺', 22, 'iris') +
        rep(2, (i) => node(259 + i * 47, 75, 'F⁻', 17, 'jade')) +
        t(188, 129, 's', ink, 16) +
        t(281, 129, show ? '2s' : '?', teal, 16) +
        proof(show, 'Ksp = 4.0 × 10⁻¹²，用 s 表示两种离子的浓度', 'Ksp = s(2s)² = 4s³，s = 1.0 × 10⁻⁴ mol/L')
      )
    }
  )
  read(
    'CA34b',
    '等体积混合相同浓度的硝酸银和氯化钠溶液，判断是否会产生氯化银沉淀',
    '两种离子浓度均减半，离子积为一乘十的负十次方，小于溶度积，没有沉淀',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 53 + 94 * j
          return (
            vessel(x, 125, 80, 91, 0.4, 'water', '', false) +
            label(x, 109, j ? 'Cl⁻' : 'Ag⁺', ink, 14) +
            t(x, 144, 'V', ink, 14)
          )
        }) +
        arrow(196, 83, 244, 83, teal) +
        vessel(294, 125, 80, 91, 0.8, 'water', '', false) +
        t(295, 144, '2V', ink, 14) +
        t(103, 23, '各 2 × 10⁻⁵ mol/L', ink, 14) +
        (show
          ? label(295, 69, '混合后均为', blue, 13) + label(295, 98, '10⁻⁵ mol/L', blue, 13)
          : label(295, 91, '沉淀？', edge, 14)) +
        proof(show, '先算混合后、反应前的浓度，再比较 Q 和 Ksp', 'Q = 10⁻¹⁰ ＜ 1.8 × 10⁻¹⁰，不产生沉淀')
      )
    }
  )
  read(
    'CA34c',
    '逐步加大阴离子浓度，比较两种一比一沉淀开始析出的临界浓度',
    '按溶度积除以阳离子浓度求出临界值，乙盐需要的阴离子浓度更低，因此先析出',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 39 + j * 67
          return (
            chip(12, y - 27, 336, 58, j && show ? fog : ivory) +
            node(45, y, j ? 'B⁺' : 'A⁺', 20, j ? 'jade' : 'iris') +
            fraction(125, y, j ? '10⁻⁹' : '10⁻¹⁰', j ? '0.10' : '0.0010', 92) +
            t(194, y + 6, '=', edge, 15) +
            t(243, y + 5, show ? (j ? '10⁻⁸' : '10⁻⁷') : '?', ink, 15) +
            t(305, y + 5, show ? (j ? '先析出' : '后析出') : j ? 'BX' : 'AX', j ? teal : edge, 13)
          )
        }) +
        proof(show, '临界 c(X⁻) = Ksp ÷ 阳离子浓度，单位 mol/L', 'BX 所需 c(X⁻) 更低，先达到饱和并开始沉淀')
      )
    }
  )
  read(
    'CA34d',
    '一比一盐 AX 变为 AY，先让 AX 溶解，再让 AY 沉淀',
    '第一步的常数为 AX 的溶度积，第二步为 AY 溶度积的倒数，相乘为一万',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 51 + 256 * j
          return (
            tube(x, 119, 'water', 99, 42, 0.58, ppt(0.74, j ? '#ffdf84' : white)) +
            t(x, 142, j ? 'AY(s)' : 'AX(s)', ink, 14)
          )
        }) +
        node(179, 76, 'A⁺', 18, 'slate') +
        sign(85, 76, 152, '溶解', show ? '10⁻⁸' : '', teal) +
        sign(205, 76, 273, '沉淀', show ? '10¹²' : '', brick) +
        t(180, 27, '加入 Y⁻，放出 X⁻', ink, 14) +
        proof(show, '两种沉淀颜色只作区分，注意第二步的方向', 'AX 溶解，AY 析出，K = 10⁻⁸ × 10¹² = 10⁴')
      )
    }
  )
  read(
    'CA35a',
    '调节碱性以沉淀二价金属离子，让溶液中残留金属离子浓度不超过给定限值',
    '临界时氢氧根浓度为十的负六次方摩尔每升，pOH 六，最低 pH 为八',
    (show) => {
      return (
        vessel(77, 137, 110, 105, 0.8, 'water', sediment(7, 102, 95, 17, '#dde3da')) +
        node(82, 82, 'M²⁺', 17, 'azure') +
        label(78, 121, 'M(OH)₂', ink, 13) +
        t(244, 32, 'Ksp = 10⁻¹⁸', ink, 14) +
        t(247, 67, 'c(M²⁺) ≤ 10⁻⁶ mol/L', ink, 14) +
        (show
          ? label(243, 101, 'c²(OH⁻) ≥ 10⁻¹²', teal, 14) + label(244, 133, 'pOH ≤ 6', brick, 14)
          : t(244, 114, '最低 pH ？', edge, 14)) +
        proof(show, '25 ℃，按沉淀溶解平衡计算，不计其他反应', 'c(OH⁻) 至少为 10⁻⁶ mol/L，所以 pH 至少为 8')
      )
    }
  )
  read(
    'CA35b',
    '用等浓度氢氧化钠滴定二十毫升一元弱酸，读出加入十毫升时的中和程度',
    '加入量为恰好中和所需的一半，未反应的弱酸与生成的酸根几乎等量，所以 pH 约等于四点八',
    (show) => {
      return (
        burette(49, 9, 70, 0.38, true, 'water', true) +
        conical(49, 147, 'water', 0.78) +
        t(226, 24, '滴入 NaOH 的体积 / mL', ink, 14) +
        scaleLine(121, 69, 202, 20, 10) +
        rep(3, (j) => t(121 + j * 101, 89, ['0', '10.00', '20.00'][j], edge, 13)) +
        arrow(222, 33, 222, 60, brick) +
        (show
          ? rep(
              2,
              (j) =>
                panel(118 + 103 * j, 105, 102, 29, j ? 'jade' : 'ochre') +
                label(169 + 103 * j, 125, j ? 'A⁻' : 'HA', ink, 14)
            )
          : t(224, 124, 'HA 与 NaOH 等浓度', edge, 14)) +
        proof(show, '弱酸原液 20.00 mL，判断箭头所指的滴定位置', '半中和时 c(A⁻) ≈ c(HA)，pH ≈ pKₐ = 4.8')
      )
    }
  )
  read(
    'CA35c',
    '原试液二百五十毫升，取二十五毫升用酸性高锰酸钾滴定，再推回原液',
    '取出的样品含二价铁零点零零二摩尔，占整份的十分之一，所以原液有二价铁零点零二摩尔',
    (show) => {
      return (
        volumetric(55, 121, 'ferrous', 0.93) +
        t(53, 142, '250.0 mL', ink, 13) +
        sign(92, 78, 174, '分取', '25.00 mL') +
        burette(211, 8, 70, 0.25, true, 'perm') +
        conical(211, 144, 'ferrous', 0.79) +
        t(284, 30, 'MnO₄⁻', plum, 14) +
        t(285, 61, '20.00 mL', ink, 14) +
        t(285, 86, '0.0200 mol/L', ink, 13) +
        (show ? label(126, 123, '占 1/10', teal, 13) + label(295, 123, '1 Mn 得 5e⁻', teal, 13) : '') +
        proof(
          show,
          '先求分取试液中的 Fe²⁺，再按体积比例还原',
          '原液 n(Fe²⁺) = 0.000400 × 5 × 10 = 0.0200 mol'
        )
      )
    }
  )
  const scale = (x, n, part) => {
    const y = 25 + 9 * part
    return g(
      x,
      0,
      r(-33, 9, 66, 120, clear) +
        r(-30, y, 60, 128 - y, '#bde3ed') +
        p(`M-30 ${y - 9}Q0 ${y + 9} 30 ${y - 9}V${y}H-30Z`, 'none', 0, '#bde3ed') +
        rep(2, (i) => l(i ? 31 : -31, 10, i ? 31 : -31, 129, glass, 2)) +
        rep(12, (j) => l(31, 25 + 9 * j, 31 - (j % 5 ? 9 : 17), 25 + 9 * j, edge, 1.45)) +
        rep(2, (j) => t(56, 30 + 90 * j, String(n + j), ink, 13)) +
        p(`M-30 ${y - 9}Q0 ${y + 9} 30 ${y - 9}`, edge, 1.55) +
        dash(-51, y, 36, y, brick, 1.4) +
        dot(0, y, 3, brick)
    )
  }
  read(
    'CA36a',
    '滴定管刻度向下增大，比较初读数和终点读数，体积单位为毫升',
    '初读数零点五零、终读数二十点七零，用量二十点二零毫升，算得盐酸为零点一零一零摩尔每升',
    (show) => {
      return (
        scale(76, 0, 5) +
        scale(259, 20, 7) +
        t(82, 149, show ? '0.50 mL' : '初读数', ink, 13) +
        t(266, 149, show ? '20.70 mL' : '终点读数', ink, 13) +
        proof(show, '刻度向下增大，读无色液体凹液面的最低点', '用量 20.20 mL，盐酸浓度为 0.1010 mol/L', 176)
      )
    },
    195
  )
  read(
    'CA36b',
    '酸式滴定管的尖嘴起初有气泡，滴定结束时尖嘴中充满液体',
    '读数差包括填补气泡的液体，实际到达锥形瓶的酸较少，导致算出的碱浓度偏高',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 81 + j * 195
          return (
            strip(x - 16, 7, 32, 63) +
            r(x - 12, 5, 24, 57, ice) +
            strip(x - 29, 38, 58, 15, 'slate') +
            o(x, 46, 11, sun, edge, 1.6) +
            p(`M${x - 11} 58v23l6 15v13h10V96l6 -15V58`, edge, 2, ice) +
            (!j ? o(x, 81, 7.5, white, blue, 1.5) : '') +
            label(x, 138, !j ? '初读时' : '终点时', edge, 13)
          )
        }) +
        arrowNote(124, 73, 232, '滴定', teal) +
        (show ? label(178, 110, '先填满尖嘴', brick, 13) : '') +
        proof(show, '同一支酸式滴定管的尖嘴，留意气泡变化', '读数差比滴入瓶中的体积大，测得碱浓度偏高')
      )
    }
  )
  read(
    'CA36c',
    '要减少氯化铁水解，同时不增加新的阴离子，选合适的酸',
    '加盐酸引入的氢离子抑制三价铁水解，氯离子原本就在溶液中',
    (show) => {
      return (
        vial(77, 131, 'FeCl₃', '#ffdd98', 99, 110, 'sand') +
        (show ? label(241, 24, '加入盐酸', brick, 14) : label(240, 24, '加入哪种酸？', ink, 14)) +
        rep(2, (j) => {
          const y = 62 + j * 54
          return (
            arrow(184, y, 137, y, teal) +
            label(
              253,
              y + 5,
              show ? (j ? 'Cl⁻ 原本就有' : 'H⁺ 抑制水解') : j ? '不引入新阴离子' : '抑制水解',
              j ? blue : brick,
              14
            )
          )
        }) +
        proof(show, '同一种试剂要同时满足两项条件', '选择盐酸，既抑制 Fe³⁺ 水解，又不引入新阴离子')
      )
    }
  )
})()
;
// guide-sketch-configuration.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    ivory,
    pine,
    teal,
    fog,
    ice,
    blue,
    brick,
    warm,
    rep,
    p,
    l,
    g,
    group,
    r,
    dot,
    t,
    label,
    chip,
    dash,
    arrow,
    dim,
    brace,
    curve,
    xy,
    ball,
    panel,
  } = islandInk

  const { face } = benchInk

  const { PI, cos, sin } = Math
  const { read, proof } = studyInk

  const { charge } = inkStation

  const { node } = guideChem
  const { bond, species, shells } = inkBonds

  // Uniform area samples weighted by the hydrogen 1s density in a central
  // slice. The radial distribution in this slice is proportional to r exp(-kr).
  function cloudSection(x, y) {
    let counter = 823
    const roll = () => ((counter = Math.imul(48271, counter) >>> 0) + 0.5) / 4294967296
    return g(
      x,
      y,
      face(-84, -68, 168, 136, 'slate', ice) +
        rep(510, () => {
          const r = -14 * Math.log(roll() * roll()),
            a = 2 * PI * roll()
          return r > 65 ? '' : dot(r * cos(a), r * sin(a), 1.08, teal)
        }) +
        ball(0, 0, 3.8, 'ochre')
    )
  }
  read(
    'CS11a',
    '基态氢原子电子云的中心截面示意，观察近核和远核区域的点密度',
    '氢原子只有一个电子，相同小体积内点越密，表示在这里找到它的概率越大',
    (show) => {
      return (
        cloudSection(100, 78) +
        (show
          ? rep(2, (j) => {
              const x = 108 + j * 29
              return (
                p(`M${x} 64h18v18h-18Z`, brick, 1.8) +
                l(x + 18, j ? 80 : 64, 209, j ? 102 : 41, brick, 1.5) +
                t(270, j ? 111 : 45, j ? '远核，较稀' : '近核，较密', edge, 14)
              )
            }) + t(273, 141, '同样大小的区域', teal, 13)
          : t(266, 58, '基态氢原子', ink, 15) + t(268, 92, '点密处意味着什么？', edge, 13)) +
        proof(show, '这是统计分布示意。一个氢原子只有一个电子', '同样小的体积内，点越密，找到电子的概率越大')
      )
    }
  )
  function orbit(x, y, name, n, e = -1, w = 29, options = {}) {
    const { display = true, flag = false, inked = false } = options
    return group(
      rep(n, (k) => {
        const u = x + (k - (n - 1) / 2) * w,
          hits = e < 0 ? -1 : Number(k < e) + Number(n + k < e)
        const c = flag && hits === 1 ? 'ochre' : inked ? 'jade' : 'slate'
        return (
          panel(u - w * 0.48, y - 17, w * 0.96, 34, c) +
          r(u - w * 0.48 + 3, y - 14, w * 0.96 - 6, 28, c === 'ochre' ? warm : c === 'jade' ? fog : ivory) +
          (hits < 0
            ? t(u, y + 5, '?', gray, 13)
            : rep(hits, (j) => {
                const a = u + (hits === 1 ? 0 : j ? 4.65 : -4.65),
                  b = j ? -1 : 1
                return arrow(a, y + 10 * b, a, y - 10 * b, j ? brick : pine, 1.95, 6.4)
              }))
        )
      }) + (display ? t(x, y - 26, name, ink, 14) : ''),
      `data-orbit="${name}" data-occupancy="${e}"`
    )
  }
  read(
    'CS11b',
    '第三能层包括三种能级，用方框表示能级中的轨道',
    '每个轨道容纳两个自旋相反的电子，九个轨道共容纳十八个电子',
    (show) => {
      return (
        rep(3, (j) => {
          const n = 1 + 2 * j,
            x = [43, 126, 263][j]
          return (
            orbit(x, 74, ['3s', '3p', '3d'][j], n, show ? 2 * n : -1, 29) +
            t(x, 127, show ? 2 * n + ' 个电子' : n + ' 个轨道', edge, 14)
          )
        }) +
        proof(
          show,
          '一个方框表示一个原子轨道，第三能层共几个轨道？',
          '共 1 + 3 + 5 = 9 个轨道，最多容纳 18 个电子'
        )
      )
    }
  )
  read(
    'CS11c',
    '把同一原子的两条发射谱线对应的波形画在相同的真空距离上',
    '甲的波长为乙的一半，光子能量与波长成反比，所以甲对应能量差是乙的两倍',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 46 + j * 67,
            c = j ? teal : brick
          return (
            t(30, y + 5, j ? '乙' : '甲', ink, 15) +
            l(58, y, 325, y, light, 1.6) +
            curve((u) => [58 + u, y - 17 * sin((2 * PI * u) / (j ? 132 : 66))], 0, 264, c, 2.6, 126) +
            dim(58, y - 25, j ? 190 : 124, y - 25, c, 4.5) +
            t(265, y - 20, show ? (j ? 'ΔE' : '2ΔE') : j ? 'λ乙' : 'λ甲', c, 14)
          )
        }) +
        proof(show, '横向距离相同，只比较波长，颜色用于区分', '光子能量 E = hc/λ。甲的波长减半，能量加倍')
      )
    }
  )
  read(
    'CS12a',
    '基态氧原子的二 p 能级有四个电子，在三个等能轨道中排布',
    '先让三个轨道各有一个自旋相同的电子，第四个才配对，留下两个未成对电子',
    (show) => {
      return (
        shells(84, 71, 8, [2, 6], 55, 'clay') +
        t(83, 144, '氧原子', edge, 13) +
        orbit(255, 73, '2p⁴', 3, show ? 4 : -1, 47, { flag: true }) +
        (show ? brace(232, 105, 325, '各有 1 个电子', teal) : t(255, 124, '4 个电子如何排？', edge, 14)) +
        proof(show, '同一能级的三个轨道能量相等', '四个电子按 2、1、1 排布，未成对电子有 2 个')
      )
    }
  )
  function outerOrbitals(show, selenium = false) {
    return (
      orbit(86, 74, '3d', 5, show ? 10 : -1, 27) +
      orbit(188, 74, '4s', 1, show ? 2 : -1, 31) +
      orbit(276, 74, '4p', 3, show ? (selenium ? 4 : 3) : -1, 33, { inked: selenium })
    )
  }
  read(
    'CS12b',
    '第 33 号元素扣去氩原子的十八个电子，补全其余轨道的占据情况',
    '余下十五个电子中十个在三 d 能级、两个在四 s 能级、三个在四 p 能级，元素为砷',
    (show) => {
      return (
        outerOrbitals(show) +
        t(179, 126, show ? 'As    [Ar] 3d¹⁰ 4s² 4p³' : '33 − 18 = 15 个电子', ink, 16) +
        proof(show, '每一组方框表示一个能级，按题目补齐电子', '先排 4s，再排 3d，余下 3 个分占 3 个 4p 轨道')
      )
    }
  )
  read(
    'CS12c',
    '铬的基态电子排布存在特殊性，同时考虑三 d 和四 s 能级',
    '铬的三 d 能级半充满，四 s 能级有一个电子，六个轨道都只有一个电子',
    (show) => {
      return (
        orbit(125, 70, '3d', 5, show ? 5 : -1, 35, { flag: true }) +
        orbit(281, 70, '4s', 1, show ? 1 : -1, 35, { flag: true }) +
        t(176, 125, show ? 'Cr    [Ar] 3d⁵ 4s¹' : 'Cr，原子序数 24', ink, 16) +
        proof(show, '两个能级都要检查，哪些电子还没有配对？', '3d 有 5 个单占轨道，4s 还有 1 个，共 6 个')
      )
    }
  )
  read(
    'CS12d',
    '由基态铜原子的轨道排布，判断铜原子失去两个电子后各轨道怎样变化',
    '先移去四 s 电子，再移去一个三 d 电子，铜离子三 d 能级保留九个电子',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 51 + j * 72
          return (
            t(41, y + 4, j ? 'Cu²⁺' : 'Cu', ink, 15) +
            orbit(159, y, '3d', 5, j ? (show ? 9 : -1) : 10, 30, { display: !j, flag: !!j }) +
            orbit(291, y, '4s', 1, j ? (show ? 0 : -1) : 1, 35, { display: !j })
          )
        }) +
        (show ? label(159, 92, '再失 1e⁻', brick, 13) + label(290, 92, '先失 1e⁻', teal, 13) : '') +
        proof(show, '上行为中性原子，问号表示占据情况待判断', '先失最外层的 4s 电子，Cu²⁺ 为 [Ar] 3d⁹')
      )
    }
  )
  read(
    'CS13a',
    '比较镁、铝和硅的三 s、三 p 电子排布，判断第一电离能的相对大小',
    '铝失去第一个三 p 电子比镁失去三 s 电子容易，三者中硅的第一电离能最大',
    (show) => {
      return (
        t(103, 20, '3s', ink, 14) +
        t(204, 20, '3p', ink, 14) +
        rep(3, (j) => {
          const y = 43 + j * 42
          return (
            t(43, y + 5, ['Mg', 'Al', 'Si'][j], ink, 15) +
            orbit(103, y, '3s', 1, 2, 30, { display: false }) +
            orbit(204, y, '3p', 3, j, 31, { display: false, flag: show && j === 1 }) +
            (show ? t(301, y + 5, ['居中', '最小', '最大'][j], j === 1 ? brick : teal, 13) : '')
          )
        }) +
        proof(
          show,
          '同周期相邻三种元素，先找最容易失去的那个电子',
          'Al 的 3p 电子较易失去，第一电离能 Al ＜ Mg ＜ Si'
        )
      )
    }
  )
  read(
    'CS13b',
    '从四个逐级电离能数值判断失去第几个电子时能量显著增大',
    '由二级到三级电离能跃升，外层较易失去两个电子，故最可能形成二价阳离子',
    (show) => {
      return (
        t(102, 21, '电离能 / (kJ/mol)', ink, 13) +
        rep(4, (j) => {
          const v = [740, 1450, 7730, 10500][j],
            x = 52 + j * 83,
            h = v * 0.0081
          return (
            panel(x - 23, 123 - h, 46, h, j >= 2 && show ? 'clay' : 'azure') +
            t(x, 117 - h, String(v), edge, 13) +
            t(x, 143, ['I₁', 'I₂', 'I₃', 'I₄'][j], ink, 14)
          )
        }) +
        (show ? arrow(150, 86, 187, 55, brick) + label(121, 70, '突跃', brick, 13) : '') +
        proof(show, '柱高按数据绘制，比较相邻两级的增幅', '失去第 3 个电子明显更难，最可能形成 X²⁺')
      )
    }
  )
  read(
    'CS13c',
    '比较羰基碳与氧的电负性，判断两者之间的共用电子偏向',
    '氧吸引共用电子的能力更强，氧端带部分负电，碳端带部分正电',
    (show) => {
      return (
        bond(85, 77, 272, 77, 2, edge, 22, 3.1) +
        node(86, 77, 'C', 30, 'slate') +
        node(274, 77, 'O', 30, 'clay') +
        t(179, 28, '电负性 O ＞ C', ink, 15) +
        (show
          ? rep(2, (j) => rep(2, (k) => charge(203 + 21 * k, 66 + 22 * j, true))) +
            t(88, 132, 'δ+', brick, 16) +
            t(271, 132, 'δ−', teal, 16) +
            arrow(138, 113, 222, 113, teal)
          : t(178, 128, '共用电子偏向哪一端？', edge, 14)) +
        proof(show, '只考虑 C=O 双键两端的部分电荷', '共用电子偏向氧，碳端带部分正电')
      )
    }
  )
  read(
    'CS13d',
    '由基态原子排布三 d 十、四 s 二、四 p 四，确定周期数、族序数和所在分区',
    '最高主量子数是四，价层为四 s 二和四 p 四，共六个价电子，位于第四周期第十六族 p 区',
    (show) => {
      return (
        outerOrbitals(true, true) +
        (show ? brace(168, 104, 325, '4s² + 4p⁴ 共 6 个', teal) : t(178, 127, '3d¹⁰ 4s² 4p⁴', ink, 17)) +
        proof(
          show,
          '看最高能层，再看最后填入的电子在哪个能级',
          '最高为第 4 层，属于第 4 周期、第 16 族、p 区'
        )
      )
    }
  )

  read(
    'CS21a',
    '金属导线内部的金属正离子与离域电子，观察外加电场下的运动',
    '金属正离子在原位附近振动，电子在电场作用下有与电场相反的定向移动，是导电载流子',
    (show) => {
      return (
        face(15, 24, 330, 113, 'slate', ice) +
        rep(12, (j) => {
          const x = 50 + (j % 6) * 52,
            y = 52 + 54 * Math.floor(j / 6)
          return ball(x, y, 13, 'ochre') + label(x, y + 5, '+', ink, 14)
        }) +
        rep(12, (i) => {
          const x = 75 + (i % 6) * 51,
            y = 65 + 28 * Math.floor(i / 6)
          return charge(x, y, true) + (show ? arrow(x - 10, y, x - 20, y, blue, 1.7, 5) : '')
        }) +
        arrow(100, 14, 271, 14, brick, 2.3) +
        label(179, 18, '电场方向', brick, 13) +
        proof(
          show,
          '图中标有正负电荷，谁能穿过一段金属导线？',
          '正离子在原位附近振动，离域电子逆电场方向漂移'
        )
      )
    }
  )
  read(
    'CS21b',
    '氨分子与氢离子结合生成铵根，追踪新键所需的一对电子',
    '氮把原来的一对孤电子提供给氢离子形成共价键，铵根中的四条氮氢键等价',
    (show) => {
      return (
        rep(3, (j) => {
          const [x, y] = xy(90, 75, 47, j * 120 + 60)
          return l(90, 75, x, y, ink, 2) + node(x, y, 'H', 13, 'slate')
        }) +
        node(90, 75, 'N', 18, 'azure') +
        (show
          ? rep(2, (i) => dot(119, 71 + i * 8, 3, brick)) +
            arrow(127, 75, 170, 75, brick, 2.2) +
            label(148, 54, '孤电子对', brick, 13)
          : '') +
        node(189, 75, 'H⁺', 16, 'slate') +
        arrow(215, 75, 253, 75, edge) +
        node(301, 75, 'NH₄⁺', 30, 'azure') +
        proof(show, '氨只画连接关系，观察 H⁺ 自身有没有电子', 'NH₃ 中的 N 提供一对电子，形成 N—H 键')
      )
    }
  )
  read(
    'CS21c',
    '配离子含两个双齿乙二胺和两个氯配体，区分配体的数目与配位原子的数目',
    '两个中性双齿配体共用四个氮原子配位，两个氯各配位一次，钴为正三价，配位数六',
    (show) => {
      const neighbors = [
        [45, 42],
        [45, 117],
        [182, 42],
        [182, 117],
        [114, 20],
        [114, 139],
      ]
      return (
        rep(
          2,
          (j) =>
            p(`M${j ? 182 : 45} 42 q${j ? 60 : -60} 37 0 75`, teal, 3.3) +
            label(j ? 213 : 15, 84, 'en', teal, 13)
        ) +
        rep(
          6,
          (j) =>
            l(114, 79, ...neighbors[j], edge, 2.4) +
            node(...neighbors[j], j < 4 ? 'N' : 'Cl', j < 4 ? 12 : 14, j < 4 ? 'azure' : 'jade')
        ) +
        node(114, 79, show ? 'Co³⁺' : 'Co', 21, 'ochre') +
        t(283, 39, '[Co(en)₂Cl₂]⁺', ink, 14) +
        t(281, 81, show ? '4 N + 2 Cl' : 'en 为双齿', edge, 14) +
        (show ? t(282, 120, 'x − 2 = +1', teal, 14) : '') +
        proof(show, '只画配位关系，en 整体电中性，氯配体各带 −1', 'Co 为 +3 价，有 6 个配位原子，配位数为 6')
      )
    }
  )
  function pentane(x, y, branched) {
    const centers = branched
      ? [
          [0, 0],
          [26, 0],
          [0, -20],
          [-26, 0],
          [0, 20],
        ]
      : [
          [-60, 7],
          [-30, -7],
          [0, 7],
          [30, -7],
          [60, 7],
        ]
    return g(
      x,
      y,
      rep(4, (i) => l(...centers[branched ? 0 : i], ...centers[i + 1], edge, 4)) +
        rep(5, (j) => ball(...centers[j], 10.6, 'slate'))
    )
  }
  read(
    'CS21d',
    '比较正戊烷和新戊烷碳骨架的形状，思考分子之间的接触情况',
    '正戊烷碳链较伸展，分子间可以有更充分的接触，色散作用较强，沸点较高',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 88 + j * 180
          return (
            pentane(x, show ? (j ? 37 : 42) : 68, !!j) +
            (show
              ? pentane(x, j ? 103 : 90, !!j) +
                dash(x - (j ? 12 : 63), j ? 70 : 66, x + (j ? 12 : 63), j ? 70 : 66, brick, 2.5)
              : '') +
            t(x, 147, j ? '新戊烷' : '正戊烷', ink, 14)
          )
        }) + proof(show, '只示碳骨架及相对形状，新戊烷不是平面分子', '正戊烷分子间接触更充分，通常沸点更高')
      )
    }
  )
  read(
    'CS21e',
    '比较乙醇与二甲醚的结构，检查两者是否都有直接与氧相连的氢',
    '只有乙醇能在自己的分子之间形成氧氢相连的氢键，克服这一作用需要更多能量',
    (show) => {
      return (
        chip(11, 13, 338, 58, ivory) +
        chip(11, 80, 338, 61, ice) +
        species(65, 42, 'C₂H₅—O', ink, 15) +
        bond(102, 42, 118, 42) +
        species(129, 42, 'H', brick, 16) +
        (show ? dash(142, 42, 218, 42, brick, 2, '4 4') + label(180, 31, '氢键', brick, 13) : '') +
        species(267, 42, 'O—C₂H₅', ink, 15) +
        bond(232, 34, 219, 20) +
        species(209, 18, 'H', brick, 14) +
        rep(2, (j) => species(87 + 179 * j, 110, 'CH₃—O—CH₃', ink, 15)) +
        proof(show, '上下分别是两分子乙醇、两分子二甲醚', '乙醇分子之间可形成 O—H···O 氢键，沸点较高')
      )
    }
  )
  read(
    'CS22a',
    '展开丙烯腈碳氮三键和碳碳双键，并逐一画出三个碳氢键',
    '六处原子连接各含一条西格玛键，双键中一条派键，三键中两条派键',
    (show) => {
      const pts = [
        [72, 88],
        [133, 53],
        [195, 89],
        [257, 125],
        [30, 64],
        [72, 135],
        [133, 17],
      ]
      const links = [
        [0, 1, 2],
        [1, 2, 1],
        [2, 3, 3],
        [0, 4, 1],
        [0, 5, 1],
        [1, 6, 1],
      ]
      return (
        links.map(([i, j, k]) => bond(...pts[i], ...pts[j], k, show ? teal : edge, 6, 2.35)).join('') +
        rep(7, (i) => node(...pts[i], i < 3 ? 'C' : i === 3 ? 'N' : 'H', i < 4 ? 14 : 11)) +
        (show
          ? label(84, 50, '1π', brick, 14) +
            label(243, 93, '2π', brick, 14) +
            label(264, 35, '每处 1σ', teal, 14)
          : label(265, 30, 'CH₂=CH—C≡N', ink, 14)) +
        proof(
          show,
          '先数原子间的连接，再看哪些连接是双键和三键',
          '6 处连接共 6σ，双键和三键另外有 1π + 2π = 3π'
        )
      )
    }
  )
  read(
    'CS22b',
    '比较三种二碳烃中碳碳键的核间距，省略碳氢键',
    '两碳原子间共用电子对数增多，核间距依次减小，乙烷碳碳键最长，乙炔最短',
    (show) => {
      return (
        rep(3, (j) => {
          const y = 29 + j * 46,
            d = show ? [154, 134, 120][j] : 139
          return (
            t(48, y + 6, ['乙烷', '乙烯', '乙炔'][j], ink, 15) +
            bond(104, y, 104 + d, y, j + 1, edge, 5, 2.5) +
            node(104, y, 'C', 15, 'slate') +
            node(104 + d, y, 'C', 15, 'slate') +
            (show ? t(311, y + 5, ['最长', '居中', '最短'][j], teal, 13) : '')
          )
        }) +
        proof(
          show,
          '左端对齐，题图只标键的类型，不表示真实键长',
          '同一对元素成键，通常 C—C 长于 C=C，C≡C 最短'
        )
      )
    }
  )
  read(
    'CS22c',
    '四氯化碳是正四面体分子，考察四个键的极性是否能彼此抵消',
    '正四面体的四个等强键偶极矢量和为零，分子整体没有永久偶极矩',
    (show) => {
      const v = [
        [-13.7, -55, 19.5],
        [55.4, -0.2, -23],
        [-2.5, 38.7, 45.8],
        [-39.2, 16.6, -42.3],
      ]
      return (
        g(
          103,
          88,
          rep(4, (i) => {
            const [x, y, z] = v[i],
              u = x * 1.16,
              w = y * 1.16
            return (
              (z < 0 ? dash(0, 0, u, w, gray, 3) : l(0, 0, u, w, edge, 5.5)) +
              (show ? arrow(u * 0.24, w * 0.24, u * 0.76, w * 0.76, brick, 2.7, 8) : '') +
              node(u, w, 'Cl', 14 + z / 24, 'jade')
            )
          }) + node(0, 0, 'C', 14, 'slate')
        ) +
        t(261, 47, 'CCl₄', ink, 17) +
        t(260, 81, '四个等价的键', ink, 14) +
        t(262, 119, show ? '矢量和为零' : '合偶极矩？', teal, 14) +
        proof(show, '立体投影，比较 C—Cl 的四个键偶极方向', '正四面体的四个键偶极彼此抵消，分子为非极性')
      )
    }
  )
})()
;
// guide-sketch-lattices.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    white,
    teal,
    mint,
    fog,
    ice,
    blue,
    brick,
    rust,
    warm,
    plum,
    lilac,
    rep,
    p,
    l,
    o,
    ellipse,
    g,
    f,
    r,
    dot,
    t,
    sub,
    label,
    tag,
    chip,
    dash,
    arrow,
    dim,
    brace,
    xy,
    arc,
    ball,
  } = islandInk

  const { face } = benchInk

  const { rack } = benchChem
  const { abs, PI, cos, sin, round } = Math
  const { read, proof } = studyInk

  const { charge } = inkStation

  const { node, aqua, balance, fraction, sign } = guideChem
  const { bond, species } = inkBonds

  const cell = inkCrystal.layout
  read(
    'CS23a',
    '氮形成三条氮氢键，另有一对孤电子，辨别电子域的排布和分子形状',
    '四个电子域近似朝四面体的四个方向，氮不在三个氢所在的平面上，形状为三角锥形',
    (show) => {
      return (
        g(
          88,
          68,
          (show
            ? p('M-56 22L53 15L6 60Z', teal, 1.6, fog) +
              dash(-56, 22, 0, -46, gray, 1.2) +
              dash(53, 15, 0, -46, gray, 1.2) +
              dash(6, 60, 0, -46, gray, 1.2) +
              dash(0, 0, 0, -42, gray, 1.9)
            : '') +
            g(
              0,
              -45,
              ellipse(0, 0, 22, 14, lilac, plum, 1.25) + dot(-6, 0, 3.3, plum) + dot(6, 0, 3.3, plum)
            ) +
            rep(3, (j) => {
              const u = show
                ? [
                    [-56, 22],
                    [53, 15],
                    [6, 60],
                  ][j]
                : xy(0, 0, 51, 25 + 65 * j)
              return l(0, 0, ...u, ink, j === 2 ? 4 : 2.2) + node(...u, 'H', 15, 'slate')
            }) +
            node(0, 0, 'N', 19, 'azure')
        ) +
        t(246, 43, 'NH₃', ink, 18) +
        t(246, 81, show ? '电子域约呈四面体' : '3 个成键方向', edge, 14) +
        t(247, 116, show ? '分子呈三角锥形' : '1 对孤电子', plum, 14) +
        proof(show, '分子形状只看原子核的相对位置', '只看原子核，N 在三个 H 所定平面以外')
      )
    }
  )
  read(
    'CS23b',
    '一个硝酸根共有二十四个价电子，只观察中心氮和氧的连接情况',
    '中心氮与三个氧各有一个西格玛方向，中心氮上没有孤电子对，呈平面三角形',
    (show) => {
      return (
        rep(3, (j) => {
          const a = 120 * j - 90,
            [x, y] = xy(110, 82, 56, a)
          return (
            bond(110, 82, x, y, 1, show ? teal : edge, 5, 2.6) +
            (show ? g(110, 82, dash(19, 6, 39, 6, brick, 2.2, '4 3'), a) : '') +
            node(x, y, 'O', 16, 'clay')
          )
        }) +
        node(110, 82, 'N', 16, 'azure') +
        p('M36 16h-8v126h8M186 16h8v126h-8', edge, 1.6) +
        label(204, 18, '−', ink, 16) +
        t(270, 45, 'NO₃⁻', ink, 18) +
        t(269, 82, show ? '3 个 σ 方向' : '24 个价电子', teal, 14) +
        t(269, 117, show ? '0 对孤电子' : 'N 上孤电子对？', edge, 14) +
        proof(show, '只看原子连接。多重键也只有一个 σ 方向', '三条 N—O 键等价，离域 π 键不增加新的方向')
      )
    }
  )
  read(
    'CS23c',
    '乙腈分子中有甲基碳和氰基碳，分别清点两者的成键方向',
    '甲基碳有四个成键方向，采用 sp³ 杂化，氰基碳只有两个成键方向，采用 sp 杂化',
    (show) => {
      return (
        rep(3, (j) => {
          const pos = xy(89, 73, 54, [90, 184, 252][j])
          return l(89, 73, ...pos, edge, 2) + node(...pos, 'H', 13, 'slate')
        }) +
        bond(89, 73, 192, 73) +
        bond(192, 73, 298, 73, 3, ink, 6) +
        rep(2, (j) => node(89 + 103 * j, 73, 'C', 17, 'slate')) +
        node(298, 73, 'N', 17, 'azure') +
        (show
          ? label(125, 39, '4 个方向', teal, 13) +
            label(202, 39, '2 个方向', brick, 13) +
            t(139, 119, 'sp³', teal, 16) +
            t(207, 119, 'sp', brick, 16)
          : t(220, 123, 'CH₃—C≡N', ink, 16)) +
        proof(
          show,
          '只看连接关系，每个碳分别有几个 σ 键方向？',
          '甲基碳为 sp³，氰基碳为 sp，三键只算一个方向'
        )
      )
    }
  )
  read(
    'CS23d',
    '甲烷、氨和水的中心原子都有四个电子域，比较各自相邻两条键之间的夹角',
    '孤电子对数增多时对成键电子对挤压更明显，甲烷、氨、水的键角逐渐减小',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 62 + j * 118,
            a = show ? [109.47, 107, 104.5][j] : 106
          return (
            chip(x - 55, 9, 110, 135, ivory) +
            t(x, 28, ['CH₄', 'NH₃', 'H₂O'][j], ink, 14) +
            (show
              ? rep(
                  j,
                  (k) =>
                    dot(x - 12 * (j - 1) + k * 24 - 4, 41, 3, plum) +
                    dot(x - 12 * (j - 1) + k * 24 + 4, 41, 3, plum)
                )
              : '') +
            rep(2, (k) => {
              const h = xy(x, 63, 47, 90 + (k - 0.5) * a)
              return l(x, 63, ...h, edge, 2.5) + node(...h, 'H', 12, 'slate')
            }) +
            node(x, 63, 'CNO'[j], 13) +
            arc(x, 63, 25, 90 - a / 2, 90 + a / 2, teal, 2) +
            t(x, 132, show ? ['109°28′', '约 107°', '约 104.5°'][j] : '∠ ?', edge, 14)
          )
        }) + proof(show, '每个分子只取两条键，题图角度不作比较', '孤电子对逐渐增多，键角 CH₄ ＞ NH₃ ＞ H₂O')
      )
    }
  )
  read(
    'CS23e',
    '检查乳酸中每个碳所连的四个基团是否互不相同',
    '乳酸中间的碳连接氢、羟基、甲基、羧基，是分子中唯一的手性碳',
    (show) => {
      return (
        bond(111, 77, 249, 77) +
        bond(173, 29, 173, 130) +
        node(173, 77, 'C', 17, show ? 'ochre' : 'slate') +
        rep(4, (j) => {
          const [x, y] = [
            [91, 77],
            [173, 22],
            [173, 133],
            [270, 77],
          ][j]
          return (
            (show ? chip(x - 33, y - 16, 66, 32, [ice, warm, lilac, fog][j]) : '') +
            species(x, y, ['H₃C', 'OH', 'H', 'COOH'][j], show ? [blue, brick, plum, teal][j] : ink, 17)
          )
        }) +
        (show ? label(203, 70, '*', brick, 20) : '') +
        proof(show, '图中只表示连接关系，不指定空间构型', '只有中间的碳连着四个不同基团，是手性碳')
      )
    }
  )
  read(
    'CS23f',
    '乙醇和正己醇各含一个羟基，比较碳链长度对与水互溶的影响',
    '乙醇的非极性碳链短，羟基与水形成的氢键对整体互溶性的作用更明显',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 41 + 68 * j,
            n = j ? 6 : 2
          return (
            t(45, y + 5, j ? '正己醇' : '乙醇', ink, 14) +
            (show ? chip(86, y - 22, 28 * n, 44, warm) : '') +
            rep(n, (i) => {
              const x = 100 + 28 * i,
                v = y + (i % 2 ? 7 : -7)
              return l(x, v, x + 28, 2 * y - v, edge, 2.3) + ball(x, v, 11, 'slate')
            }) +
            species(104 + 28 * n, y - 7, 'OH', teal, 15) +
            aqua(327, y - 7, 1.24, 60)
          )
        }) + proof(show, '碳链只画出碳原子，注意两者的羟基数相同', '乙醇的非极性碳链较短，通常与水互溶性更好')
      )
    }
  )
  read(
    'CS24a',
    '同一晶体熔化而不分解，固态不导电，熔融后能导电',
    '构成离子晶体的离子在固体中不能自由移动，熔融后能在电场下定向移动',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 90 + 180 * j
          return (
            face(x - 77, 10, 154, 107, 'slate', j ? warm : ice) +
            rep(12, (k) => {
              const a = x - 48 + 32 * (k % 4) + (j ? 8 * sin(k * 11) : 0),
                b = 32 + 31 * Math.floor(k / 4) + (j ? 6 * cos(k) : 0)
              return !show ? ball(a, b, 9, 'slate') : charge(a, b, (Math.floor(k / 4) + k) % 2 === 0)
            }) +
            t(x, 141, j ? '熔融，能导电' : '固态，不导电', ink, 14)
          )
        }) + proof(show, '粒子位置示意。假定熔化时不分解', '固态离子位置固定，熔融后可移动，支持离子晶体')
      )
    }
  )

  read(
    'CS24d',
    '立方晶胞的边长是零点五零纳米，一个晶胞有四个化学式单元',
    '先把边长换算成厘米。四个化学式单元的质量除以一个晶胞的体积，得到密度',
    (show) => {
      const view = cell(34, 111, 78)
      return (
        view.rack +
        brace(34, 121, 112, show ? '5 × 10⁻⁸ cm' : '0.50 nm', teal, 20) +
        tag(74, 76, '4 个单元', ink, 13, 71) +
        face(174, 13, 171, 129, 'slate', ivory) +
        t(260, 35, '每胞质量 ÷ 每胞体积', edge, 14) +
        (show
          ? fraction(260, 91, '4 × 10⁻²² g', '1.25 × 10⁻²² cm³', 146, teal)
          : t(260, 73, 'M = 60 g/mol', ink, 15) + t(260, 110, '1 nm = ? cm', teal, 16)) +
        proof(show, '只标单元总数，换算边长后再求立方', 'ρ = 3.2 g/cm³，分子和分母必须取同一个晶胞')
      )
    }
  )
  read(
    'CS24e',
    '沿 x 轴并排截取两个周期，A 在 0.9 处，B 在 0.1 处',
    '把 B 沿 x 轴平移一个周期到 1.1，最近距离跨过晶胞边界，只有零点二倍边长',
    (show) => {
      return (
        rep(
          2,
          (j) =>
            face(22 + 158 * j, 52, 158, 51, 'slate', j ? fog : ice) +
            rep(9, (k) => r(21 + 158 * j + (k + 1) * 15.8, 91, 2, 10, edge))
        ) +
        rep(3, (j) => t(22 + 158 * j, 126, j + '', edge, 13)) +
        rep(show ? 3 : 2, (j) => {
          const x = 22 + 158 * [0.1, 0.9, 1.1][j]
          return (
            ball(x, 77, 11, j === 1 ? 'clay' : 'azure') +
            label(x, 44, ['B', 'A', 'B′'][j], j === 1 ? brick : blue, 15)
          )
        }) +
        dim(show ? 164.2 : 37.8, 17, show ? 195.8 : 164.2, 17, teal) +
        label(show ? 241 : 101, 22, show ? '0.2a' : '0.8a', teal) +
        (show
          ? arrow(37.8, 99, 195.8, 99, blue, 1.7, 7, '4 4') + t(99, 83, '平移 a', blue, 13)
          : label(263, 81, '相邻晶胞', teal)) +
        proof(show, '横坐标以晶胞边长为单位，检查相邻周期', '1.1 − 0.9 = 0.2，最近的 B 在右侧晶胞')
      )
    }
  )
  read(
    'CS24f',
    '面心立方晶胞内以小球表示原子中心，只取正面放大观察',
    '最近邻在面对角线方向相切，球心距是面对角线长度的一半',
    (show) => {
      const view = cell(19, 126, 82)
      return (
        view.rack +
        (show ? view.diag(false, brick) : '') +
        view.atoms(['azure', null, 'azure'], { radius: 6.2 }) +
        arrow(148, 73, 192, 73, edge, 2) +
        chip(218, 12, 108, 108, ice) +
        p('M218 12h108v108H218Z', edge, 1.8) +
        (show ? l(218, 120, 326, 12, brick, 2.2) + l(218, 120, 272, 66, teal, 5) : '') +
        rep(5, (j) =>
          ball(
            j === 4 ? 272 : 218 + (j % 2) * 108,
            j === 4 ? 66 : 12 + (j > 1 ? 108 : 0),
            9,
            show && (j === 2 || j === 4) ? 'jade' : 'azure'
          )
        ) +
        brace(218, 133, 326, 'a', edge, 5) +
        proof(show, '只画球心位置，找离左下角最近的球心', '顶点到面心是面对角线的一半，2r = √2 a / 2')
      )
    }
  )
  read(
    'CS24g',
    '八个顶点各有一个球，同一条棱两端的球刚好相切',
    '每个顶点球由八个晶胞均分。八份八分之一正好是一个球，棱长等于直径',
    (show) => {
      const view = cell(23, 134, 93)
      return (
        view.rack +
        view.atoms(['jade'], { radius: 11 }) +
        (show ? label(70, 97, '8 × ⅛', teal, 14) : '') +
        rep(2, (j) => ball(218 + 74 * j, 74, 37, 'jade') + dot(218 + 74 * j, 74, 3.4, ink)) +
        l(218, 74, 292, 74, ink, 1.7) +
        dot(255, 74, 3, brick) +
        (show ? rep(2, (j) => label(236 + 37 * j, 66, 'r', ink, 14)) : '') +
        brace(218, 120, 292, show ? 'a = 2r' : 'a', edge, 18) +
        t(255, 24, show ? '每胞折合 1 个球' : '沿一条棱相切', teal, 14) +
        proof(show, '左图只标球心，右图放大棱两端的球', '球体积除以 (2r)³，空间利用率为 π / 6')
      )
    }
  )
  read(
    'CS24h',
    '把缺位氧化铁的组成按十个氧离子放大，铁离子只占九个位置',
    '如果九个铁离子都是二价，就还差两个单位正电荷。用两个三价铁补足',
    (show) => {
      return (
        rep(
          2,
          (j) =>
            t(33, 49 + 63 * j, j ? 'Fe' : 'O²⁻', ink, 15) +
            rep(10, (k) => {
              const x = 70 + 29.5 * k,
                y = 44 + j * 63
              if (j && k === 9) return o(x, y, 13, ivory, gray, 1.5) + t(x, y + 5, '空', gray, 13)
              const tri = show && k >= 7
              return (
                ball(x, y, 13, j ? (tri ? 'clay' : 'ochre') : 'azure') +
                label(x, y + 5, j ? (show ? (tri ? '3+' : '2+') : '?') : '2−', ink, 13)
              )
            })
        ) +
        t(181, 20, '按 10 个 O²⁻ 计，共带 20 个单位负电荷', edge, 13) +
        t(181, 143, show ? '7 × 2 + 2 × 3 = 20' : '9 个铁离子中有多少个 Fe³⁺？', teal, 14) +
        proof(
          show,
          '这里只清点个数，不代表晶格中的实际位置',
          '每 10 个氧对应 2 个 Fe³⁺，每摩尔氧对应 0.20 mol'
        )
      )
    }
  )
  read(
    'CS24i',
    '晶胞中有四个等效位置，平均占位率为百分之七十五',
    '按四个晶胞举例，十六个等效位置平均占了十二个，每胞平均三个',
    (show) => {
      return (
        rep(4, (j) => {
          const x = 15 + 84 * j
          return (
            t(x + 38, 25, '晶胞 ' + (j + 1), edge, 13) +
            face(x, 34, 76, 76, 'slate', ice) +
            rep(4, (k) => {
              const u = x + 23 + 30 * (k % 2),
                v = 56 + 31 * (k >> 1)
              const filled = show && [3, 2, 4, 3][j] > k
              return filled
                ? ball(u, v, 12, 'iris')
                : o(u, v, 12, ivory, gray, 1.35) + (show ? '' : t(u, v + 5, '?', gray, 13))
            }) +
            (show ? t(x + 38, 138, '' + [3, 2, 4, 3][j], plum, 15) : '')
          )
        }) +
        (show ? '' : t(179, 139, '等效位置的平均占位率为 75%', plum, 14)) +
        proof(show, '示意图只用来计数，每个圆圈代表一个位置', '一种可能的分布。平均每胞占 4 × 75% = 3 个位置')
      )
    }
  )

  read(
    'CS24j',
    '单层石墨中只看一个碳原子周围的碳碳西格玛键，忽略片层边缘',
    '从碳原子数得出三倍的键端数，两个键端才构成一条碳碳西格玛键',
    (show) => {
      const center = [94, 77],
        a = 26,
        points = new Map(),
        lines = new Map()
      for (let j = 0; j < 3; j++) {
        const [x, y] = xy(...center, a, 30 + j * 120)
        for (let k = 0; k < 6; k++) {
          const key = (k) => xy(x, y, a, 30 + k * 60).map(round)
          const u = key(k),
            v = key(k + 1)
          points.set(u.join(), u)
          points.set(v.join(), v)
          lines.set([u.join(), v.join()].sort().join(), [u, v])
        }
      }
      return (
        [...lines.values()].map(([u, v]) => l(...u, ...v, edge, 2.1)).join('') +
        (show ? rep(3, (k) => l(...center, ...xy(...center, a, 90 + k * 120), teal, 6)) : '') +
        [...points.values()].map((u) => ball(...u, 7, 'slate')).join('') +
        ball(...center, 9, 'ochre') +
        t(259, 28, '一个 σ 键', edge, 14) +
        l(218, 64, 300, 64, ink, 2.7) +
        rep(2, (k) => ball(218 + 82 * k, 64, 12, 'slate') + (show ? dot(233 + 52 * k, 64, 4, brick) : '')) +
        (show
          ? brace(233, 85, 285, '2 个键端', brick) + t(260, 134, '3N ÷ 2', teal, 16)
          : t(260, 115, '共 N 个碳原子', teal, 14)) +
        proof(show, '从金色原子出发，数一数它连着几个相邻碳', '每个碳连出 3 个键端，两两合成 1 个 σ 键')
      )
    }
  )
  read(
    'CS25a',
    '四个氨分子作为配体与一个铜离子配位，整个配离子带两个单位正电荷',
    '氨分子电中性，中心铜的氧化数等于配离子的电荷数',
    (show) => {
      return (
        p('M35 8h-8v137h8M216 8h8v137h-8', edge, 2) +
        rep(4, (j) => {
          const a = j * 90,
            x = 126 + 68 * cos((a * PI) / 180),
            y = 76 + 54 * sin((a * PI) / 180)
          return (
            arrow(...xy(126, 76, j % 2 ? 41 : 47, a), ...xy(126, 76, 20, a), teal, 2) +
            species(x, y, j === 2 ? 'H₃N' : 'NH₃', blue, 16)
          )
        }) +
        ball(126, 76, 19, 'ochre') +
        label(126, 81, 'Cu', ink, 15) +
        label(242, 20, '2+', ink, 15) +
        t(291, 60, 'NH₃ 电中性', blue, 14) +
        t(291, 92, show ? 'x + 4 × 0' : 'Cu 为 x', edge, 15) +
        t(291, 120, show ? '= +2' : '总电荷 2+', teal, 15) +
        proof(
          show,
          '只示意配位关系，箭头从给出孤电子对的 N 指向 Cu',
          '4 个中性配体的净电荷为 0，所以 Cu 为 +2 价'
        )
      )
    }
  )
  read(
    'CS31a',
    '同一种具有空腔的主体分子和三种大小不同的客体离子，设计一组对照实验',
    '固定温度、主体和离子的起始浓度，比较结合量，还需排除电荷和溶剂化差异',
    (show) => {
      return (
        rep(3, (k) => {
          const x = 62 + k * 118
          return (
            chip(x - 55, 9, 110, 136, ice) +
            ball(x, 35, [8, 14, 21][k], 'ochre') +
            dash(x, 57, x, 84, teal, 1.5) +
            rep(8, (j) => {
              const pos = xy(x, 91, 25, j * 45)
              return l(...pos, ...xy(x, 91, 25, (j + 1) * 45), edge, 2) + ball(...pos, 7.5, 'azure')
            }) +
            t(x, 140, show ? '测结合量' : '离子 ' + '甲乙丙'[k], teal, 14)
          )
        }) + proof(show, '主体分子的空腔相同，改变客体离子尺寸', '同温、同起始浓度，还需考虑电荷和溶剂化差异')
      )
    }
  )
  read(
    'CS32a',
    '要从实验数据确定一个晶胞内原子的三维排布',
    '以单晶的 X 射线衍射数据为依据，分析衍射点位置和强度，建立结构模型',
    (show) => {
      const view = cell(214, 126, 85)
      if (!show)
        return (
          face(14, 13, 151, 126, 'slate', ice) +
          rep(3, (j) =>
            g(
              55 + 35 * j,
              57 + (j % 2) * 29,
              chip(-14, -14, 28, 28, '#568fa7') +
                f('M-14 -14l15 -10h28L14 -14Z', '#96cfd2') +
                f('M14 -14l15 -10v28L14 14Z', edge) +
                r(-9, -9, 13, 4, white)
            )
          ) +
          t(93, 128, '待测晶体', ink, 14) +
          arrow(172, 79, 201, 79, teal) +
          view.rack +
          label(262, 88, '?', teal, 28) +
          proof(false, '怎样从实验数据确定原子的三维排布？', '')
        )
      return (
        face(19, 10, 132, 116, 'slate', '#123a47') +
        rep(35, (k) => {
          const i = (k % 7) - 3,
            j = Math.floor(k / 7) - 2
          return dot(
            85 + 16 * i + 3 * j,
            68 + 19 * j - 2 * i,
            i || j ? 1.3 + 2 * abs(cos(i * i + 1.2 * j * j)) : 5,
            mint
          )
        }) +
        sign(162, 79, 202, '解析') +
        t(85, 145, '衍射斑点示意', edge, 13) +
        view.rack +
        view.atoms(['jade', null, 'ochre']) +
        proof(true, '', '单晶 X 射线衍射可用于解析结构，右图为模型示例')
      )
    }
  )
  read(
    'CS32b',
    '晶面间距为 d。入射束和衍射束的方向夹角为六十度，波长零点一五四纳米',
    '公式中的角是入射方向和晶面的夹角，它等于六十度的一半',
    (show) => {
      const x = 140,
        y = 74
      return (
        rep(
          2,
          (j) =>
            l(21, y + 47 * j, 227, y + 47 * j, edge, 1.5) +
            rep(11, (k) => ball(30 + 20 * k, y + 47 * j, 6, 'slate'))
        ) +
        dim(13, y, 13, y + 47, teal) +
        label(31, 104, 'd', teal, 15) +
        arrow(...xy(x, y, 116, 210), x, y, blue, 2.3) +
        arrow(x, y, ...xy(x, y, 116, -30), brick, 2.4) +
        dash(x, y, ...xy(x, y, 114, 30), blue, 1.5) +
        arc(x, y, 66, -30, 30, brick, 1.8) +
        label(246, 79, '60°', brick, 14) +
        (show
          ? arc(x, y, 52, 180, 210, teal, 2) + label(63, 62, '30°', teal, 13)
          : label(72, 60, 'θ', blue, 16)) +
        t(286, 29, '一级衍射', ink, 14) +
        t(290, 113, show ? '2 sin 30° = 1' : '2d sin θ = λ', teal, 14) +
        t(288, 140, 'λ = 0.154 nm', edge, 14) +
        proof(show, '虚线延长入射方向，读出散射角 2θ', 'θ = 60° ÷ 2 = 30°，所以 d = λ = 0.154 nm')
      )
    }
  )
  read(
    'CS33a',
    '甲乙两种材料的质量和吸附总量不同，比较单位质量的吸附量',
    '吸附总量除以材料质量，甲每克吸附六毫克，乙每克吸附四毫克',
    (show) => {
      return (
        rep(2, (k) => {
          const x = 90 + 180 * k
          return (
            chip(x - 83, 8, 166, 137, ivory) +
            t(x, 30, k ? '乙 · 吸附 20 mg' : '甲 · 吸附 12 mg', edge, 14) +
            (show
              ? g(
                  x,
                  59,
                  rep(k ? 4 : 6, (j) => ball(-50 + j * 20, 0, 8, 'jade')) +
                    r(-61, 10, 122, 7, edge) +
                    t(0, 45, '每克吸附量', gray, 13) +
                    t(0, 76, k ? '4 mg/g' : '6 mg/g', k ? edge : teal, 17)
                )
              : balance(x, 125, k ? '5 g' : '2 g', '#528a8a', k ? 24 : 10))
          )
        }) + proof(show, '电子天平示数为吸附前的材料质量', '一个圆点表示 1 mg，先把两份材料都折算成 1 g')
      )
    }
  )
})()
;(() => {
  const { ink, ice: pale, l, rust } = islandInk
  guideSteps(
    'CS24b',
    'A 在顶点和体心，B 在全部棱的中点',
    '每个晶胞中 A 共有两份，B 共有三份。',
    (done) => {
      const { rack, atoms } = inkCrystal.layout(27, 149, 104)
      return (
        `<g data-crystal="cell">${rack}${atoms(['jade', 'clay', null, 'jade'])}</g>` +
        inkCrystal.key(215, 57, done ? 'A　8 × 1/8 = 1' : 'A · 八个顶点') +
        inkCrystal.key(215, 88, done ? 'A　1 × 1 = 1' : 'A · 一个体心') +
        inkCrystal.key(215, 119, done ? 'B　12 × 1/4 = 3' : 'B · 十二个棱心', 'clay') +
        (done ? islandInk.tag(270, 149, 'A ∶ B = 2 ∶ 3', ink, 14, 130, pale) : '')
      )
    },
    170
  )
  guideSteps(
    'CS24c',
    '氯化铯型晶胞的顶点和体心由不同离子占据，标记球心位置',
    '每个顶点到体心的距离相等，共八个异种近邻。',
    (done) => {
      const { rack, atoms, at } = inkCrystal.layout(23, 149, 103)
      const bonds = done
        ? inkCrystal.corners
            .map((c) => l(...at(c), ...at([0.5, 0.5, 0.5]), rust, 1.5, c[2] ? '4 3' : 'none'))
            .join('')
        : ''
      return (
        `<g data-crystal="cell">${rack}${bonds}${atoms(['jade', null, null, 'clay'])}</g>` +
        inkCrystal.key(210, 60, '顶点离子') +
        inkCrystal.key(210, 94, '体心离子', 'clay') +
        islandInk.sub(263, 129, done ? '8 段连线等长' : '图示为球心位置')
      )
    },
    170
  )
})()
;
// guide-sketch-formula.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    teal,
    fog,
    ice,
    blue,
    brick,
    warm,
    plum,
    lilac,
    rep,
    l,
    o,
    g,
    t,
    label,
    chip,
    dash,
    arrow,
    brace,
    curve,
    xy,
    ball,
  } = islandInk

  const { face } = benchInk

  const { read, proof } = studyInk

  const { node, aqua, balance, sign } = guideChem
  const { bond, species } = inkBonds

  const { benzene, links, carbonyl, strand } = guideOrganic

  read(
    'CO11a',
    '样品完全燃烧后分别由二氧化碳和水的质量追溯碳氢两元素',
    '用原样品质量减掉碳和氢的质量得到氧，三种原子的物质的量之比为二比六比一',
    (show) => {
      return (
        balance(76, 99, '4.6 g', '#efa54f', 16) +
        t(76, 125, show ? '氧 1.6 g' : '样品 C、H、O', teal, 14) +
        rep(2, (j) => {
          const y = 43 + 66 * j
          return (
            arrow(144, 74, 173, y, edge, 1.9) +
            chip(179, y - 31, 168, 60, j ? ice : warm) +
            (j
              ? aqua(210, y, 1.2, 180)
              : rep(3, (k) => ball(191 + 17 * k, y, 10, k === 1 ? 'slate' : 'clay'))) +
            t(285, y - 6, j ? 'H₂O  5.4 g' : 'CO₂  8.8 g', edge, 14) +
            t(
              284,
              y + 17,
              show ? (j ? 'H  0.60 mol' : 'C  0.20 mol') : j ? '氢有多少？' : '碳有多少？',
              teal,
              14
            )
          )
        }) +
        proof(show, '燃烧时还通入了氧气，样品中的氧应怎样求？', '样品中氧为 0.10 mol，C、H、O 个数比为 2∶6∶1')
      )
    }
  )
  read(
    'CO11b',
    '有机物最简式为 CH₂O，相对分子质量为九十，确定要把各元素原子数扩大到几倍',
    '最简式的式量为三十，乘以三得到九十，分子式为 C₃H₆O₃',
    (show) => {
      return (
        face(17, 10, 126, 133, 'slate', ivory) +
        t(80, 34, '最简式 CH₂O', edge, 14) +
        rep(show ? 3 : 1, (k) => rep(4, (i) => node(41 + 26 * i, show ? 59 + 31 * k : 85, 'CHHO'[i], 12))) +
        (show ? sign(155, 81, 208, '× 3') : sign(155, 81, 208, '× ?')) +
        t(277, 41, '相对分子质量', edge, 14) +
        t(277, 85, show ? '90 ÷ 30 = 3' : '90', teal, 18) +
        t(277, 126, show ? 'C₃H₆O₃' : '(CH₂O)ₙ', ink, 18) +
        proof(show, '按排计数，圆球的位置不代表原子连接方式', '每排 1 个 C、2 个 H、1 个 O，三个数都乘 3')
      )
    }
  )
  read(
    'CO11c',
    '把 C₈H₈O₂ 与相同碳数的饱和链烷烃比较氢数，氧不影响计算',
    '饱和参照物有十八个氢，比样品多十个氢，每少两个氢对应一个不饱和度',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 56 + 58 * j
          return (
            t(53, y + 5, j ? 'C₈H₈O₂' : show ? 'C₈H₁₈' : '烷烃 C₈Hₙ', ink, 14) +
            rep(18, (k) => {
              const x = 108 + (k >> 1) * 27,
                v = y + (k % 2 ? 11 : -11)
              return !show && !j
                ? k === 0
                  ? strand(110, y, 8, 29, 'azure', 9) + t(219, 86, '氢原子数？', edge, 13)
                  : ''
                : j && k >= 8
                  ? show
                    ? o(x, v, 8, warm, brick, 1.3)
                    : ''
                  : ball(x, v, 8, 'slate')
            })
          )
        }) +
        t(217, 20, show ? '1 对空位表示少 2 个 H' : '按氢原子个数对照', teal, 14) +
        proof(show, '先求相同碳数的链烷烃最多能带多少个氢', '(18 − 8) ÷ 2 = 5，氧不改变饱和氢数的计算')
      )
    }
  )
  read(
    'CO11d',
    '比较乙酸和甲酸甲酯的结构，样品的红外光谱有羰基吸收及羧酸羟基宽峰',
    '两者都有羰基，只有乙酸还含羧酸羟基，宽峰提供区分依据',
    (show) => {
      return (
        face(10, 8, 340, 61, 'slate', ivory) +
        curve(
          (x) => [x, 24 + 29 * Math.exp(-((x - 88) ** 2 / 820)) + 33 * Math.exp(-((x - 222) ** 2 / 24))],
          23,
          338,
          edge,
          2,
          130
        ) +
        label(88, 42, 'O—H', show ? brick : teal, 13) +
        label(256, 47, 'C＝O', teal, 13) +
        (show ? chip(121, 108, 43, 31, warm) : '') +
        carbonyl(89, 128, ['H₃C', 'OH'], false, 51) +
        carbonyl(247, 128, ['H', 'OCH₃'], false, [36, 58]) +
        (show ? l(126, 141, 156, 141, brick, 2.6) + l(280, 141, 330, 141, gray, 1.5, '4 3') : '') +
        proof(show, '红外特征峰示意，羰基吸收能否区分这两者？', '只有乙酸有羧酸羟基，与 O—H 宽峰相符')
      )
    }
  )
  read(
    'CO11e',
    '乙酸乙酯的结构中有两个甲基和一个亚甲基，忽略信号的偶然重叠',
    '乙酰基的甲基和乙基的甲基所连基团不同，三组信号的积分比为三比二比三',
    (show) => {
      const shades = [blue, teal, plum]
      return (
        (show ? rep(3, (k) => chip([18, 208, 287][k], 45, 55, 34, [ice, fog, lilac][k])) : '') +
        links(
          45,
          62,
          ['H₃C', 'C', 'O', 'CH₂', 'CH₃'],
          [69, 53, 68, 79],
          show ? [blue, ink, ink, teal, plum] : [],
          [],
          17
        ) +
        bond(114, 50, 114, 31, 2, ink, 5) +
        species(114, 20, 'O', ink, 17) +
        (show
          ? rep(3, (k) => {
              const x = 73 + k * 106,
                n = k === 1 ? 2 : 3
              return (
                t(x, 102, ['乙酰基 CH₃', '乙基 CH₂', '乙基 CH₃'][k], shades[k], 13) +
                rep(n, (j) => ball(x + (j - (n - 1) / 2) * 22, 127, 9, ['azure', 'jade', 'iris'][k]))
              )
            })
          : brace(21, 99, 339, '按所连基团判断氢的化学环境', teal, 26)) +
        proof(show, '按普通非手性环境处理，忽略偶然重叠', '共 3 组，按结构从左至右的积分比为 3∶2∶3')
      )
    }
  )
  read(
    'CO11f',
    '邻、间、对二甲苯中只考虑苯环上的一氯代物，比较氢的等效性',
    '对二甲苯的两条对称轴可以把四个环氢互换，只有一类环氢',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 59 + 121 * j,
            y = 75
          return (
            (j === 2 && show
              ? dash(x - 53, y, x + 53, y, brick, 1.4) + dash(x, y - 52, x, y + 52, brick, 1.4)
              : '') +
            benzene(x, y, 29) +
            rep(6, (k) => {
              const a = k * 60 - 90,
                d = k === 0 || k === j + 1
              const uv = xy(x, y, d ? 54 : 46, a)
              const groups = [
                [0, 0, 0, 1, 1, 0],
                [0, 0, 0, 1, 2, 1],
                [0, 0, 0, 0, 0, 0],
              ]
              return (
                l(...xy(x, y, 29, a), ...xy(x, y, 37, a), edge, 1.7) +
                (d
                  ? species(...uv, 'CH₃', ink, 13)
                  : show
                    ? ball(...uv, 8, ['jade', 'azure', 'ochre'][groups[j][k]])
                    : species(...uv, 'H', edge, 13))
              )
            })
          )
        }) + proof(show, '只在环上取代 1 个 H，不计侧链上的氢', '同色环氢等效。邻、间、对位依次有 2、3、1 类')
      )
    }
  )
  read(
    'CO11g',
    '分别检查三种丁烯分子中每个双键碳所连的两个基团',
    '一端连相同基团时不能形成顺反异构。只有 2-丁烯两端均满足条件',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 62 + 118 * j,
            y = 64
          return (
            chip(x - 55, 9, 110, 134, ivory) +
            bond(x - 16, y, x + 16, y, 2, ink, 5) +
            rep(2, (k) => {
              const v = k ? 1 : -1,
                u = x + v * 20,
                repeat = j !== 1 && (!k || j === 2)
              return (
                (show && repeat ? chip(u + (k ? 5 : -29), 18, 24, 93, warm) : '') +
                rep(2, (i) => {
                  const d = i ? 1 : -1
                  return (
                    bond(u, y, u + v * 14, y + d * 21) +
                    species(
                      x + v * 34,
                      y + d * 33,
                      j === 2
                        ? k
                          ? 'CH₃'
                          : 'H'
                        : j === 0
                          ? k && i
                            ? 'C₂H₅'
                            : 'H'
                          : i
                            ? k
                              ? 'CH₃'
                              : 'H₃C'
                            : 'H',
                      show ? (repeat ? brick : teal) : ink,
                      13
                    )
                  )
                }) +
                species(u, y, 'C', ink, 14)
              )
            }) +
            t(
              x,
              133,
              show ? (j === 1 ? '满足' : '有相同基团') : ['1-丁烯', '2-丁烯', '2-甲基丙烯'][j],
              show ? (j === 1 ? teal : brick) : edge,
              13
            )
          )
        }) + proof(show, '分别看双键的两端，每一端连的基团都不同吗？', '只有 2-丁烯满足条件，图中画的是顺式')
      )
    }
  )

  read(
    'CO12a',
    '六个碳的烷烃。找最长连续链，比较两个编号方向',
    '最长链有五个碳，从靠近支链的一端编号，甲基在二号碳上',
    (show) => {
      const X = (j) => 54 + 63 * j,
        Y = (j) => (j % 2 ? 67 : 92)
      return (
        rep(4, (j) => bond(X(j), Y(j), X(j + 1), Y(j + 1), 1, show ? teal : edge, 4, show ? 5 : 2)) +
        bond(117, 67, 117, 23, 1, show ? brick : edge) +
        node(117, 23, 'C', 15, show ? 'clay' : 'slate') +
        rep(
          5,
          (j) =>
            node(X(j), Y(j), 'C', 16, show ? 'jade' : 'slate') +
            (show ? t(X(j), Y(j) + 37, '' + (j + 1), teal, 15) : '')
        ) +
        (show
          ? label(165, 29, '甲基', brick, 14)
          : arrow(35, 130, 149, 130, teal, 2) + arrow(325, 130, 211, 130, teal, 2)) +
        proof(show, '只看碳架，支链靠近哪一端？', '主链 5 个碳，甲基取较小位次，命名为 2-甲基戊烷')
      )
    }
  )
  read(
    'CO12b',
    '观察四个碳的链状有机物中，中心双键碳的两个单键分别连着什么原子',
    '羰基的碳原子两侧连接的都是碳原子，可判断为酮羰基',
    (show) => {
      return (
        (show ? chip(35, 68, 63, 37, ice) + chip(192, 68, 63, 37, ice) : '') +
        carbonyl(145, 86, ['H₃C', 'CH₂'], show, 79, 18, 56) +
        bond(247, 86, 290, 86) +
        species(315, 86, 'CH₃', ink, 18) +
        (show
          ? rep(
              2,
              (j) =>
                arrow(66 + 158 * j, 128, 66 + 158 * j, 105, teal, 1.9) +
                label(66 + 158 * j, 143, '相邻碳', teal, 13)
            )
          : brace(65, 117, 224, '看 C＝O 两边', edge, 24)) +
        proof(show, '羰基碳与哪原子直接相连？', '两边都以碳原子相接，属于酮羰基')
      )
    }
  )
  read(
    'CO12c',
    '三种含苯环的有机物，侧链分别是羟甲基、羟基和甲氧基。比较氧两侧所连原子',
    '第一个羟基连在饱和碳上，第二个直接连苯环，第三个氧连着两个碳',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 62 + 118 * j
          return (
            chip(x - 55, 7, 110, 138, ivory) +
            benzene(x, 97, 27) +
            bond(x, 70, x, j === 1 ? 39 : 54, 1, show && j === 1 ? brick : ink) +
            (j === 0
              ? species(x, 47, 'CH₂', show ? teal : ink, 14) +
                l(x + 14, 42, x + 26, 30, edge, 1.9) +
                species(x + 32, 23, 'OH', show ? teal : ink, 14)
              : j === 1
                ? species(x, 30, 'OH', show ? brick : ink, 14)
                : species(x, 45, 'O', show ? plum : ink, 15) +
                  l(x + 8, 40, x + 24, 29, edge, 1.9) +
                  species(x + 33, 22, 'CH₃', ink, 13)) +
            t(x, 141, show ? ['醇', '酚', '醚'][j] : '甲乙丙'[j], show ? [teal, brick, plum][j] : edge, 14)
          )
        }) +
        proof(show, '先检查有没有 O—H，再看羟基接在哪种碳上', '苯甲醇的羟基连在饱和碳上，与苯环隔一个 CH₂')
      )
    }
  )
  read(
    'CO12d',
    '保留两个碳原子，一端由醇转化为醛，再转化为羧酸',
    '先去掉两个氢，后增加一个氧，每一步都属于氧化',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 58 + 122 * j
          return (
            chip(x - 46, 13, 92, 131, ivory) +
            species(x, 123, 'CH₃', ink, 16) +
            l(x, 108, x, 85, edge, 1.9) +
            species(x, 75, j ? 'C' : 'CH₂', ink, 16) +
            (j
              ? bond(x, 62, x, 36, 2, show ? brick : ink, 4.5) +
                species(x, 26, 'O', show ? brick : ink, 16) +
                l(x + 8, 75, x + 17, 75, edge, 1.75) +
                species(x + 30, 75, j === 2 ? 'OH' : 'H', show && j === 2 ? brick : ink, 15)
              : l(x, 62, x, 36, edge, 2) + species(x, 26, 'OH', ink, 16)) +
            (j === 2 ? '' : sign(x + 47, 77, x + 76, show ? (j ? '增氧' : '去氢') : '?'))
          )
        }) + proof(show, '对齐碳骨架，逐步比较氢、氧原子数', '先少 2 个 H，再多 1 个 O，两步都是氧化反应')
      )
    }
  )
  read(
    'CO13a',
    '向溴乙烷引入羟基得到乙醇，用对齐的结构简式找出主要变化',
    '两个碳之间的单键保留，原来的碳溴键断裂，同一个碳和氧形成新键',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 39 + j * 75,
            c = show ? (j ? teal : brick) : ink
          return (
            t(49, y + 5, j ? '乙醇' : '溴乙烷', edge, 14) +
            links(116, y, ['H₃C', 'CH₂'], 81, [], [], 17) +
            (show && !j ? dash(219, y, 288, y, brick, 2.3, '7 4') : l(219, y, 288, y, c, show ? 3 : 1.9)) +
            species(308, y, j ? 'OH' : 'Br', c, 17) +
            (show ? label(253, y - 11, j ? '形成' : '断开', c, 14) : '')
          )
        }) +
        arrow(197, 57, 197, 96, teal, 2) +
        t(121, 81, 'NaOH 水溶液', edge, 13) +
        proof(show, '对齐两个乙基，观察同一位置的变化', 'C—C 保留，原来的 C—Br 断裂，形成新的 C—O')
      )
    }
  )
  read(
    'CO13b',
    '同浓度的苯酚与乙醇分别接触氢氧化钠水溶液，比较羟基上氢的反应性',
    '苯环与羟基相连，使苯酚酸性显著强于乙醇，可被氢氧化钠转化为苯酚钠',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 39 + j * 76
          return (
            (!j ? benzene(53, y, 29, 0) : links(30, y, ['H₃C', 'CH₂'], 43, [], [], 14)) +
            l(j ? 90 : 82, y, 112, y, edge, 2) +
            species(130, y, 'OH', teal, 16) +
            sign(158, y, 231, 'NaOH') +
            (!show
              ? label(292, y + 5, '?', edge, 18)
              : !j
                ? t(291, y + 5, 'C₆H₅ONa', teal, 14) + t(291, y + 26, '+ H₂O', teal, 13)
                : t(289, y + 5, '无明显转化', gray, 14))
          )
        }) + proof(show, '普通水溶液中，比较羟基直接连接的基团', '苯酚酸性更强，能与 NaOH 反应生成苯酚钠')
      )
    }
  )
})()
;
// guide-sketch-organic.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    teal,
    mint,
    fog,
    ice,
    blue,
    brick,
    warm,
    plum,
    rep,
    p,
    l,
    g,
    r,
    t,
    label,
    tag,
    chip,
    dash,
    arrow,
    brace,
    xy,
    arcArrow,
    ball,
  } = islandInk

  const { face } = benchInk
  const { vessel, sediment } = inkLab

  const { read, proof } = studyInk

  const { node, twin, aqua, vial, fraction, sign } = guideChem
  const { bond, species } = inkBonds

  const { benzene, links, carbonyl, part } = guideOrganic

  read(
    'CO21a',
    '将五个碳组成无环的饱和碳骨架，按最长连续链的长度分类',
    '最长链依次取五、四、三个碳，每一类各有一种，四碳主链反向编号不产生新结构',
    (show) => {
      if (!show)
        return (
          rep(5, (k) => node(60 + k * 60, 35, 'C', 15)) +
          rep(3, (k) => part(70 + k * 110, 113, '主链 ' + (5 - k) + ' 个', teal, ice, 96, 14)) +
          rep(3, (k) => arrow(180, 58, 70 + k * 110, 91, gray, 1.8)) +
          proof(false, '可转动、可翻转，先分配主链，再安放支链', '')
        )
      return (
        rep(3, (k) => {
          const n = 5 - k,
            x = 63 + 117 * k
          return (
            chip(x - 55, 8, 110, 136, ivory) +
            rep(n - 1, (j) =>
              l(x + 23 * (j - (n - 1) / 2), 75, x + 23 * (j + 1 - (n - 1) / 2), 75, teal, 2.6)
            ) +
            rep(k, (j) =>
              l(x - (k === 1 ? 11.5 : 0), 75, x - (k === 1 ? 11.5 : 0), j ? 104 : 46, brick, 2.3)
            ) +
            rep(n, (j) => ball(x + 23 * (j - (n - 1) / 2), 75, 9, 'jade')) +
            rep(k, (j) => ball(x - (k === 1 ? 11.5 : 0), j ? 104 : 46, 9, 'clay')) +
            t(x, 133, '最长链 ' + n + ' 碳', teal, 13)
          )
        }) + proof(true, '', '四碳主链反向编号，2 位和 3 位等价，共 3 种碳架')
      )
    }
  )
  read(
    'CO21b',
    '中心碳连接四个甲基，从甲基的等效性判断一氯代物数目',
    '中心没有氢，四个甲基可通过转动互换，十二个氢等效',
    (show) => {
      return (
        rep(4, (k) => {
          const a = -90 + k * 90,
            u = xy(96, 77, 54, a)
          return (
            l(96, 77, ...xy(96, 77, 37, a), edge, 2) +
            part(...u, k === 3 ? 'H₃C' : 'CH₃', show ? teal : ink, show ? fog : ivory, 46, 15)
          )
        }) +
        node(96, 77, 'C', 15, 'slate') +
        (show ? rep(4, (k) => arcArrow(96, 77, 52, k * 90 + 24, k * 90 + 65, teal, 1.5)) : '') +
        t(260, 42, '中心碳', edge, 14) +
        t(260, 68, show ? '没有氢' : '有几个氢？', teal, 15) +
        t(260, 105, '4 个甲基', edge, 14) +
        t(260, 130, show ? '12 个 H 等效' : '能否互换？', teal, 15) +
        proof(show, '只看连接关系，中心碳和外层碳分开判断', '换掉任意 1 个 H 都得到同一种构造')
      )
    }
  )
  read(
    'CO21c',
    '给丙烷中的三个碳编号，在其中两个位置用氯代替氢，也可在同一个碳上取代两次',
    '固定第一个氯在一号碳，第二个可在一、二、三号碳。再补上两个氯都在二号碳的情形',
    (show) => {
      if (!show)
        return (
          links(69, 83, ['H₃C', 'CH₂', 'CH₃'], 111, [], [], 18) +
          rep(3, (j) => t(69 + 111 * j, 118, '' + (j + 1), teal, 14)) +
          dash(180, 20, 180, 54, gray) +
          arrow(70, 38, 154, 38, teal) +
          arrow(290, 38, 206, 38, teal) +
          proof(false, '先把第一个 Cl 固定在端碳，另一个能放在哪里？', '')
        )
      return (
        rep(4, (k) => {
          const x = 90 + 180 * (k % 2),
            y = 47 + 70 * (k >> 1),
            a = k === 3 ? 1 : 0,
            b = k === 3 ? 1 : k
          return (
            chip(x - 82, y - 36, 164, 64, ivory) +
            l(x - 42, y, x + 32, y, edge, 2.4) +
            rep(2, (j) => {
              const same = a === b,
                u = x - 42 + 37 * (j ? b : a),
                v = u + (same ? (j ? 13 : -13) : 0)
              return l(u, y, v, y - 18, teal, 1.9) + species(v, y - 23, 'Cl', j ? blue : teal, 14)
            }) +
            rep(3, (j) => ball(x - 42 + 37 * j, y, 9, 'slate')) +
            t(x + 56, y + 12, `${a + 1},${b + 1}`, edge, 13)
          )
        }) + proof(true, '', '将碳架翻转，2,3 与 1,2 等价，3,3 与 1,1 等价')
      )
    }
  )
  read(
    'CO21d',
    '一分子乙烯基乙炔中有一个碳碳双键、一个碳碳三键，求完全加氢用量',
    '双键降为单键需要一分子氢气，三键降为单键需要两分子，共三分子',
    (show) => {
      return (
        links(55, 65, ['H₂C', 'CH', 'C', 'CH'], 85, [], [2, 1, 3], 18) +
        (show
          ? rep(3, (k) => twin([95, 242, 286][k], 29, 'H', 8, 0)) +
            arrow(181, 83, 181, 109, teal) +
            links(55, 130, ['H₃C', 'CH₂', 'CH₂', 'CH₃'], 85, [teal, teal, teal, teal], [], 17)
          : rep(2, (k) => brace(54 + 170 * k, 91, 140 + 170 * k, '消耗几份 H₂？', teal, 28))) +
        proof(show, '将每条碳碳多重键变成单键，碳骨架不变', '双键需 1 份，三键需 2 份，合计 3 mol H₂')
      )
    }
  )
  read(
    'CO21e',
    '双键断裂后得到两份乙醛，把两个原羰基碳对齐',
    '保留每个羰基碳上连接的氢与甲基，形式上去掉氧后将两个碳用双键相连',
    (show) => {
      return (
        carbonyl(92, 57, ['H₃C', 'H'], show, [46, 34], 15, 35) +
        carbonyl(268, 57, ['H', 'CH₃'], show, [34, 46], 15, 35) +
        t(180, 62, '+', gray, 18) +
        (show
          ? rep(2, (j) => arrow(92 + 176 * j, 76, 143 + 74 * j, 104, teal, 1.7)) +
            links(64, 123, ['H₃C', 'CH', 'CH', 'CH₃'], [79, 74, 79], [ink, teal, teal, ink], [1, 2, 1], 17)
          : t(180, 116, '原来是哪两个碳相连？', teal, 15)) +
        proof(show, '只复原连接关系，题设没有给出顺反信息', '形式上去掉两处氧，两个羰基碳重新以双键相连')
      )
    }
  )
  read(
    'CO21f',
    '给一三丁二烯中的四个碳编号，一分子溴在一号和四号碳上加成',
    '一号和四号碳分别与溴相连，二号和三号碳间变成双键',
    (show) => {
      return (
        rep(4, (k) => t(69 + k * 74, 23, String(k + 1), teal, 14)) +
        links(69, 47, ['H₂C', 'CH', 'CH', 'CH₂'], 74, [], [2, 1, 2], 17) +
        arrow(180, 62, 180, 99, edge, 1.9) +
        species(217, 83, 'Br₂', brick, 15) +
        (show
          ? links(
              24,
              123,
              ['Br', 'CH₂', 'CH', 'CH', 'CH₂', 'Br'],
              [45, 74, 74, 74, 45],
              [brick, ink, teal, teal, ink, brick],
              [1, 1, 2, 1, 1],
              16
            )
          : rep(4, (k) => ball(69 + 74 * k, 123, 12, 'slate')) +
            rep(3, (k) => t(106 + 74 * k, 128, '?', teal, 16))) +
        proof(show, '按 1,4-加成连接 Br，再逐个检查碳的四个价键', '两端各接 1 个 Br，2、3 号碳之间形成双键')
      )
    }
  )
  read(
    'CO21g',
    '甲苯在光照下发生侧链一氯取代，标出被替换的氢所在位置',
    '一氯取代发生在侧链，甲基变成氯甲基，苯环的取代位置未变',
    (show) => {
      const draw = (x, c, owner) => {
        return (
          benzene(x, 76, 30, 0) +
          l(x + 30, 76, x + 47, 76, edge, 2) +
          species(x + 66, 76, 'CH₂', ink, 15) +
          bond(x + 83, 76, x + 109, 76, 1, c, 4, 2.1) +
          species(x + 122, 76, owner ? 'Cl' : 'H', c, 15)
        )
      }
      if (!show)
        return (
          draw(69, ink, false) +
          sign(218, 74, 296, 'Cl₂', '光照') +
          label(323, 80, '?', teal, 19) +
          proof(false, '考查侧链的一次取代，先把一个氢单独画出', '')
        )
      return (
        draw(39, brick, false) +
        draw(225, teal, true) +
        rep(2, (j) => t(96 + 171 * j, 131, j ? '氯甲基' : '甲基', j ? teal : brick, 14)) +
        arrow(160, 37, 208, 37, teal) +
        label(184, 25, '光照', edge, 13) +
        proof(true, '', '侧链的一个 H 被 Cl 取代，得到 C₆H₅CH₂Cl')
      )
    }
  )
  read(
    'CO21h',
    '三种单取代苯，检查紧靠苯环的侧链碳上还有没有氢',
    '叔丁基苯的苄位碳与苯环和三个甲基相连，四个价键都用于连接碳',
    (show) => {
      return (
        rep(3, (k) => {
          const x = 58 + 119 * k
          return (
            chip(x - 55, 7, 110, 138, ivory) +
            benzene(x, 99, 23) +
            bond(x, 76, x, 61) +
            (show ? chip(x - 18, 39, 36, 23, k === 2 ? warm : fog) : '') +
            species(x, 50, ['CH₂', 'CH₃', 'C'][k], show ? (k === 2 ? brick : teal) : ink, 14) +
            (k === 1 ? '' : l(x, 39, x, 31, edge, 1.9) + species(x, 21, 'CH₃', ink, 13)) +
            (k === 2
              ? rep(2, (j) => {
                  const d = j ? 1 : -1
                  return (
                    l(x + d * 8, 50, x + d * 22, 50, edge, 1.9) +
                    species(x + d * 37, 50, j ? 'CH₃' : 'H₃C', ink, 13)
                  )
                })
              : '') +
            t(x, 140, show ? [2, 3, 0][k] + ' 个苄位氢' : ['乙苯', '甲苯', '叔丁基苯'][k], edge, 13)
          )
        }) + proof(show, '只数与苯环直接相连的侧链碳上的氢', '叔丁基苯的苄位碳连 4 个碳，已经没有氢')
      )
    }
  )

  read(
    'CO22a',
    '2-溴丁烷的二号碳上连着溴，检查相邻碳能否失去氢',
    '二号碳左右两侧都有相邻碳氢键。双键分别可在一二之间、二三之间',
    (show) => {
      const row = (x, i) =>
        links(
          x,
          120,
          i ? ['H₃C', 'CH', 'CH', 'CH₃'] : ['H₂C', 'CH', 'CH₂', 'CH₃'],
          43,
          i ? [ink, teal, teal, ink] : [teal, teal, ink, ink],
          i ? [1, 2] : [2],
          13
        )
      return (
        links(51, 59, ['H₃C', 'CH', 'CH₂', 'CH₃'], 86, show ? [teal, ink, teal, ink] : [], [], 17) +
        l(137, 32, 137, 46, brick, 1.9) +
        species(137, 21, 'Br', brick, 16) +
        (show
          ? arrow(108, 79, 87, 99, teal) + arrow(208, 79, 262, 99, teal) + row(24, 0) + row(205, 1)
          : rep(4, (k) => t(51 + k * 86, 98, String(k + 1), edge, 14)) +
            t(180, 133, '从与 2 号碳相邻的位置找 H', teal, 14)) +
        proof(show, '消去一分子 HBr，不计顺反异构', '双键可在 1、2 之间或 2、3 之间，共 2 种构造')
      )
    }
  )
  read(
    'CO22b',
    '溴代烃的水解液含有溴离子和过量氢氧根，比较两者对银离子的影响',
    '溴离子可形成浅黄色溴化银，氢氧根还会导致氧化银沉淀，混在一起会干扰观察',
    (show) => {
      return (
        vessel(65, 132, 86, 104, 0.68, 'water') +
        label(65, 81, 'Br⁻', blue, 15) +
        label(65, 110, 'OH⁻', teal, 15) +
        t(65, 21, '水解液', edge, 14) +
        rep(2, (k) => {
          const y = 42 + 70 * k
          return (
            arrow(120, 74, 208, y, gray, 1.8) +
            part(
              260,
              y,
              show ? (k ? 'Ag₂O' : 'AgBr') : k ? 'OH⁻' : 'Br⁻',
              k ? teal : blue,
              k ? fog : ice,
              79,
              16
            ) +
            (show
              ? g(324, y + 8, sediment(-17, 0, 34, 16, k ? '#734638' : '#ffe094'))
              : label(323, y + 5, '?', edge, 15))
          )
        }) +
        tag(166, 78, 'Ag⁺', ink, 15) +
        proof(show, '分开考虑两种阴离子各自的影响', '过量 OH⁻ 还能引起棕褐色沉淀，干扰 AgBr 的判断')
      )
    }
  )
  read(
    'CO22c',
    '2-丙醇中带羟基的碳还连着一个氢，在保留碳架的条件下氧化',
    '分别从羟基和连接羟基的碳上去掉一个氢，在这两个原子间形成双键',
    (show) => {
      return (
        links(28, 78, ['H₃C', 'C', 'CH₃'], 53, [], [], 15) +
        l(81, 68, 81, 41, edge, 1.9) +
        species(81, 30, 'O', ink, 15) +
        l(91, 30, 111, 30, show ? brick : edge, 2) +
        species(122, 30, 'H', show ? brick : ink, 16) +
        l(81, 88, 81, 114, show ? brick : edge, 2) +
        species(81, 125, 'H', show ? brick : ink, 16) +
        sign(157, 78, 205, '氧化') +
        (show
          ? carbonyl(279, 78, ['H₃C', 'CH₃'], true, 52, 15, 48) + t(279, 125, '丙酮', teal, 14)
          : label(278, 87, '?', teal, 22)) +
        proof(show, '看羟基连在哪个碳上，再找这个碳上的氢', '羟基和相邻的 C—H 各失去 1 个 H，得到酮羰基')
      )
    }
  )
  read(
    'CO22d',
    '苯酚对位有甲基，按题意只考虑酚羟基邻位和对位上的氢被溴取代',
    '对位已被甲基占据，两个邻位分别还有一个氢，各消耗一分子溴',
    (show) => {
      return (
        benzene(98, 78, 35) +
        rep(6, (j) => {
          const a = j * 60 - 90,
            pos = xy(98, 78, 61, a),
            adj = j === 1 || j === 5
          return (
            bond(...xy(98, 78, 35, a), ...xy(98, 78, 49, a), 1, show && adj ? brick : ink) +
            species(
              ...pos,
              j === 0 ? 'OH' : j === 3 ? 'CH₃' : adj && show ? 'Br' : 'H',
              show && adj ? brick : j === 0 ? teal : ink,
              15
            )
          )
        }) +
        t(254, 40, '限邻、对位', teal, 15) +
        (show
          ? rep(2, (j) => twin(227 + j * 56, 77, 'Br', 11)) + t(254, 121, '2 份 Br₂', brick, 15)
          : t(254, 84, '对位还带 H 吗？', edge, 14) + t(254, 116, '几个邻位带 H？', edge, 14)) +
        proof(show, '对位有甲基，检查酚羟基的两个邻位', '两个邻位各取代 1 个 H，1 mol 底物消耗 2 mol Br₂')
      )
    }
  )
  read(
    'CO22e',
    '一分子乙二醛中有两个醛基，两端均被氧化为羧酸盐',
    '每个醛基氧化为羧酸盐时失去两个电子，对应两个银离子得到电子',
    (show) => {
      return (
        links(43, 77, ['H', 'C', 'C', 'H'], [38, 75, 38], [], [], 17) +
        rep(
          2,
          (k) =>
            bond(81 + 75 * k, 64, 81 + 75 * k, 36, 2, show ? brick : edge, 5) +
            species(81 + 75 * k, 24, 'O', show ? brick : ink, 16) +
            (show ? brace(36 + k * 101, 99, 100 + k * 101, '失 2e⁻', brick, 21) : '')
        ) +
        t(119, 143, '0.050 mol 乙二醛', edge, 14) +
        arrow(213, 76, 242, 76, teal, 2.1) +
        (show
          ? rep(
              4,
              (k) =>
                ball(275 + 43 * (k % 2), 50 + 46 * (k >> 1), 17, 'slate') +
                label(275 + 43 * (k % 2), 55 + 46 * (k >> 1), 'Ag', ink, 13)
            ) + t(296, 139, '0.20 mol', teal, 15)
          : t(293, 81, 'Ag 多少？', teal, 15)) +
        proof(show, '每个醛基都被充分氧化到羧酸盐', '1 mol 乙二醛转移 4 mol 电子，可析出 4 mol 银')
      )
    }
  )
  read(
    'CO22f',
    '丙醛和丙酮均可加氢。足量合格银氨溶液检验时没有出现银镜，比较两种结构',
    '只有丙醛在羰基碳上直接连接氢，能发生银镜反应。阴性结果在本题中排除丙醛',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 92 + 177 * j
          return (
            chip(x - 82, 9, 164, 134, ivory) +
            t(x, 29, j ? '丙酮' : '丙醛', edge, 14) +
            (!j && show ? chip(x + 21, 78, 38, 31, warm) : '') +
            carbonyl(x, 93, j ? ['H₃C', 'CH₃'] : ['CH₃CH₂', 'H'], show, [51, j ? 51 : 41], j ? 15 : 13, 40) +
            t(x, 135, show ? (j ? '无银镜' : '出现银镜') : '能加氢成醇', show && !j ? brick : teal, 14)
          )
        }) + proof(show, '样品没有出现银镜，这项证据能排除谁？', '丙醛有醛基，丙酮无醛基，结合检验结果选丙酮')
      )
    }
  )
  read(
    'CO22g',
    '乙酸苯酯中羰基碳通过氧连到苯环上，在足量氢氧化钠溶液中充分反应',
    '乙酸苯酯先水解得到乙酸盐和苯酚，苯酚又可继续与氢氧化钠反应',
    (show) => {
      return (
        links(41, 64, ['H₃C', 'C', 'O'], 61, show ? [ink, brick, teal] : [], [], 16) +
        bond(102, 51, 102, 31, 2, ink, 5) +
        species(102, 20, 'O', ink, 16) +
        benzene(261, 64, 36, 0) +
        bond(175, 64, 225, 64, 1, show ? teal : edge) +
        (show
          ? dash(130, 40, 130, 87, brick, 2.4) +
            t(77, 120, '酯水解用 1 份碱', brick, 14) +
            t(246, 120, '得到的酚再用 1 份碱', teal, 14)
          : brace(162, 111, 262, '单键氧与苯环相连', edge, 26)) +
        proof(show, '充分水解并中和，追踪单键氧所在的一侧', '每摩尔乙酸苯酯共消耗 2 mol NaOH')
      )
    }
  )
  read(
    'CO22h',
    '乙酰水杨酸的苯环上相邻位置分别有羧基和乙酰氧基',
    '游离羧基中和、酯基水解以及水解后所得酚羟基中和各消耗一份碱',
    (show) => {
      const x = 62,
        y = 99,
        A = xy(x, y, 35, -30)
      return (
        benzene(x, y, 35) +
        l(62, 64, 62, 36, show ? brick : ink, 2) +
        part(62, 24, 'COOH', show ? brick : ink, show ? warm : ivory, 65, 15) +
        l(...A, 116, 66, show ? teal : ink, 2.1) +
        links(126, 63, ['O', 'C', 'CH₃'], [48, 45], show ? [teal, teal, ink] : [], [], 15) +
        bond(174, 53, 174, 30, 2, edge, 4) +
        species(174, 20, 'O', ink, 15) +
        (show
          ? dash(148, 41, 148, 79, brick, 1.8) +
            t(281, 29, '羧基中和 1', brick, 13) +
            t(299, 68, '酯水解 1', teal, 13) +
            t(226, 121, '新生成的酚羟基再中和 1', teal, 14)
          : t(229, 118, '酯水解后还会生成什么？', edge, 14)) +
        proof(show, '用足量 NaOH，原有基团和新生基团分开数', '每摩尔底物耗碱 1 + 1 + 1 = 3 mol')
      )
    }
  )
  read(
    'CO22i',
    '样品能与氢氧化钠成盐，加碳酸氢钠没有气泡。比较乙醇、苯酚和乙酸',
    '成盐条件排除乙醇，没有二氧化碳气泡排除乙酸，留下苯酚',
    (show) => {
      return (
        rep(3, (k) => {
          const x = 62 + k * 118
          return (
            chip(x - 55, 7, 110, 137, ivory) +
            vial(x, 92, ['乙醇', '苯酚', '乙酸'][k], 'water', 68, 76, show && k === 1 ? 'jade' : 'slate') +
            (show
              ? t(x, 114, ['不能成盐', '两项均符合', '会放气'][k], k === 1 ? teal : brick, 13) +
                t(x, 137, k === 1 ? '保留' : '排除', k === 1 ? teal : gray, 13)
              : t(x, 126, ['C₂H₅OH', 'C₆H₅OH', 'CH₃COOH'][k], edge, 14))
          )
        }) + proof(show, '与 NaOH 成盐，加 NaHCO₃ 不产生气泡', '乙醇不满足成盐条件，乙酸能使碳酸氢盐放气')
      )
    }
  )
  read(
    'CO22j',
    '比较三种有机物的结构，查找与氮原子相邻的原子',
    '乙酰胺的氮原子与羰基碳直接相连，乙胺的氮原子连接的是饱和碳',
    (show) => {
      return (
        rep(3, (j) => {
          const x = 62 + 118 * j
          return (
            chip(x - 55, 8, 110, 136, ivory) +
            (j === 0
              ? carbonyl(x - 2, 79, ['H₃C', 'NH₂'], show, [37, 38], 13, 43)
              : links(
                  x - 36,
                  79,
                  j === 1 ? ['H₃C', 'CH₂', 'NH₂'] : ['H₃C', 'O', 'CH₃'],
                  36,
                  show ? [ink, j === 1 ? ink : plum, j === 1 ? blue : ink] : [],
                  [],
                  13
                )) +
            (show && j === 0 ? l(x - 6, 99, x + 46, 99, brick, 2.5) : '') +
            t(x, 130, show ? ['酰胺', '胺', '醚'][j] : ['C₂H₅NO', 'C₂H₇N', 'C₂H₆O'][j], edge, 14)
          )
        }) + proof(show, '先看是否有氮，再看氮与哪个碳相连', '酰胺要求 N 直接连在羰基碳上')
      )
    }
  )

  read(
    'CO23a',
    '含四个碳的酯，以直接酯化为目标反推原料',
    '在酰氧键处拆开，羰基碳的一侧补上羟基，另一侧的氧补上氢',
    (show) => {
      return (
        links(
          41,
          63,
          ['H₃C', 'CH₂', 'C', 'O', 'CH₃'],
          [63, 55, 81, 67],
          show ? [brick, brick, brick, teal, teal] : [],
          [],
          17
        ) +
        bond(159, 51, 159, 29, 2, show ? brick : ink, 5) +
        species(159, 19, 'O', show ? brick : ink, 16) +
        (show
          ? dash(199, 42, 199, 85, gray, 1.7) +
            rep(2, (j) => arrow(195 + j * 8, 81, 133 + 122 * j, 106, j ? teal : brick, 1.9)) +
            part(101, 128, 'CH₃CH₂COOH', brick, warm, 154, 16) +
            part(265, 128, 'HOCH₃', teal, fog, 113, 16)
          : brace(38, 100, 307, '找酯基中的两个氧，各在哪一侧？', edge, 29)) +
        proof(show, '按酸与醇的直接酯化逆推，先定位羰基碳', '羰基这一侧有 3 个碳，原料是丙酸和甲醇')
      )
    }
  )
  read(
    'CO23b',
    '新规则把 R 连接的醛基变成带羟基的二碳片段，底物为丙醛',
    '把丙醛中的乙基代入规则的 R 处，新增一个碳，产物为 2-丁醇',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 52 + j * 80,
            z = j ? 'C₂H₅' : 'R'
          return (
            chip(6, y - 20, 56, 40, ice) +
            links(34, y, [z, 'CHO'], 58, [blue, ink], [], 16) +
            arrow(129, y, 169, y, edge, 1.9) +
            (!j || show
              ? chip(178, y - 20, 56, 40, ice) +
                links(206, y, [z, 'CH', 'CH₃'], 62, [blue, ink, teal], [], 16) +
                bond(268, y - 12, 268, y - 24) +
                species(268, y - 33, 'OH', brick, 14)
              : label(264, y + 6, '?', teal, 18))
          )
        }) + proof(show, '上排为题给反应规则，下排把丙醛代进去', 'R 是乙基，生成四碳链，羟基在 2 号碳上')
      )
    }
  )
  read(
    'CO23c',
    '一分子中有碳碳双键和醛基，要求一步只将醛基变为羧基，双键必须保留',
    '甲保留双键并氧化醛基，乙会破坏需要保留的双键，选甲',
    (show) => {
      return (
        part(75, 43, 'C＝C', teal, ice, 83, 16) +
        part(75, 102, '—CHO', brick, warm, 83, 16) +
        p('M118 43h10v59h-10', edge, 1.6) +
        rep(2, (j) => {
          const y = 44 + j * 61
          return (
            arrow(128, 74, 199, y, edge, 1.8) +
            label(169, y + (j ? 11 : -7), j ? '乙' : '甲', edge, 13) +
            t(
              270,
              y + 4,
              show ? (j ? 'C＝C 断裂' : 'C＝C 保留') : j ? '还断开 C＝C' : '只氧化醛基',
              j ? brick : teal,
              14
            )
          )
        }) +
        (show ? tag(270, 75, '—CHO → —COOH', ink, 13, 147) : '') +
        proof(show, '左侧只列两个官能团，连线表示可选路线', '甲能保留双键，满足选择性氧化的要求')
      )
    }
  )
  read(
    'CO23d',
    '两份各含三个碳的原料缩合失去水，之后再脱去二氧化碳',
    '水中没有碳原子，第一步仍有六个碳，二氧化碳带走了一个碳',
    (show) => {
      const count = (x, y, n) => rep(n, (i) => ball(x + i * 19, y, 9, 'slate'))
      return (
        rep(2, (k) => count(31, 49 + 53 * k, 3)) +
        t(50, 81, '+', gray, 15) +
        arrow(89, 76, 136, 76, edge) +
        aqua(111, 45, 1.06) +
        t(112, 110, '失水', edge, 13) +
        (show ? count(157, 63, 3) + count(157, 89, 3) : label(178, 81, '?', teal, 18)) +
        arrow(215, 76, 264, 76, edge) +
        rep(3, (j) => ball(224 + 16 * j, 44, 9, j === 1 ? 'slate' : 'clay')) +
        t(239, 110, '脱 CO₂', edge, 13) +
        (show ? count(288, 63, 3) + count(298, 89, 2) : label(309, 81, '?', teal, 18)) +
        rep(3, (k) =>
          t([49, 176, 310][k], 140, k ? (show ? (k === 1 ? '6 个' : '5 个') : '待定') : '3 + 3', teal, 14)
        ) +
        proof(show, '只数碳原子，不假定碳架的连接方式', '失水不损失碳，脱去 CO₂ 后少 1 个碳，余 5 个')
      )
    }
  )
  read(
    'CO24a',
    '工艺每批生产两千克目标物和三千克不能回收的废物，图中每箱一千克',
    '一批的废物总质量除以目标物质量，三除以二等于一点五',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 39 + j * 67
          return (
            t(47, y + 5, j ? '目标物' : '废物', ink, 14) +
            rep(j ? 2 : 3, (k) => {
              const x = 90 + k * 43
              return (
                face(x, y - 19, 37, 38, j ? 'jade' : 'sand', j ? fog : warm) +
                t(x + 18, y + 4, '1 kg', edge, 13)
              )
            })
          )
        }) +
        (show
          ? fraction(284, 71, '3 kg', '2 kg', 80, teal) + t(284, 131, '= 1.5', teal, 16)
          : label(283, 79, '废物因子？', edge, 14)) +
        proof(show, '每箱 1 kg，不计回收，先分清分子和分母', '每得到 1 kg 目标物，同时产生 1.5 kg 废物')
      )
    }
  )
  read(
    'CO25a',
    '粗产品含乙酸乙酯和乙酸，比较在强碱性水溶液中长时间接触的反应',
    '强碱会中和乙酸，也能使酯水解生成乙酸盐和乙醇，损失产物',
    (show) => {
      return (
        vessel(62, 132, 84, 110, 0.56, 'water') +
        r(22, 43, 80, 27, '#ffe9ae') +
        label(62, 61, '酯层', ink, 13) +
        label(62, 110, '碱液', edge, 13) +
        rep(2, (k) => {
          const y = 45 + 70 * k,
            c = k ? teal : brick
          return (
            arrow(111, 77, 140, y, c, 1.8) +
            t(242, y - 12, k ? '乙酸乙酯' : '乙酸', c, 14) +
            part(
              242,
              y + 14,
              show ? (k ? '乙酸盐 + 乙醇' : '乙酸盐 + 水') : k ? '目标产物' : '待除杂质',
              c,
              k ? fog : warm,
              184,
              14
            )
          )
        }) +
        proof(show, '示意分层，假设长时间接触大量强碱溶液', '碱也可使乙酸乙酯水解，导致产率下降')
      )
    }
  )
  read(
    'CO25b',
    '理论质量和实得粗品质量用等比例的条带比较。粗品的质量分数是百分之八十',
    '把粗品质量乘纯度得到纯酯的实际质量，除以理论质量得产率',
    (show) => {
      return (
        rep(2, (k) => {
          const y = 32 + 61 * k
          return (
            t(52, y + 8, k ? (show ? '实际纯酯' : '粗品') : '理论纯酯', edge, 14) +
            face(100, y - 11, k ? 210 : 240, 31, 'slate', k ? warm : ice) +
            (show && k ? r(103, y - 8, 163, 24, mint) + l(268, y - 10, 268, y + 18, teal, 2) : '') +
            label(182, y + 9, k ? (show ? '6.16 g' : '7.70 g') : '8.80 g', ink, 14)
          )
        }) +
        t(200, 141, show ? '7.70 × 80% = 6.16 g' : '粗品中纯酯占 80%', teal, 14) +
        proof(show, '两条带使用相同的质量标尺', '纯酯产率 = 6.16 ÷ 8.80 × 100% = 70.0%')
      )
    }
  )
  read(
    'CO25c',
    '乙醛和乙烯都能使溴水褪色，另取原样选择第二项证据',
    '比较两种结构，乙醛所含的醛基能在规定条件下产生银镜，乙烯没有该官能团',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 93 + 175 * j
          return (
            chip(x - 81, 8, 162, 137, ivory) +
            (j
              ? links(x - 34, 65, ['H₂C', 'CH₂'], 68, [], [2], 16)
              : carbonyl(x, 65, ['H₃C', 'H'], show, 46, 16, 40)) +
            (show
              ? t(x - 19, 106, j ? '无醛基' : '有醛基', j ? edge : teal, 14) +
                t(x - 19, 131, j ? '无银镜' : '出现银镜', j ? gray : teal, 14) +
                inkLab.tube(
                  x + 48,
                  137,
                  'water',
                  51,
                  23,
                  0.4,
                  j
                    ? ''
                    : islandInk.f('M-10 -41h20v30a10 10 0 0 1 -20 0Z', '#748793') +
                        r(-6, -38, 5, 33, '#cbdce2') +
                        r(4, -40, 3, 32, '#e5f3f4') +
                        r(-1, -35, 3, 23, '#99b3bd')
                )
              : t(x, 124, '溴水褪色', brick, 14))
          )
        }) +
        proof(show, '先排除共同现象，另取原样寻找不同的反应', '规定条件下出现银镜，在这两种候选物中支持乙醛')
      )
    }
  )
})()
;
// guide-sketch-polymers.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    teal,
    fog,
    ice,
    blue,
    brick,
    warm,
    pal,
    rep,
    p,
    l,
    o,
    g,
    t,
    label,
    chip,
    dash,
    arrow,
    dim,
    brace,
    curve,
    xy,
    ball,
  } = islandInk

  const { face } = benchInk
  const { vessel, tube } = inkLab

  const { cos, sin } = Math
  const { read, proof } = studyInk

  const { twin, aqua, sign } = guideChem
  const { polygon, skeleton, bond, species } = inkBonds

  const { links, part, strand } = guideOrganic

  const unit = (x, y, w, h) =>
    p(`M${x + 8} ${y}h-8v${h}h8M${x + w - 8} ${y}h8v${h}h-8`, edge, 1.6) +
    t(x + w + 10, y + h + 5, 'n', edge, 13)
  read(
    'CO31a',
    '某加聚物链节的主链含两个碳，第二个碳连着一个甲基，反推烯烃单体',
    '保留甲基，主链的两个碳间恢复双键，可写出丙烯',
    (show) => {
      return (
        unit(31, 22, 116, 111) +
        links(64, 53, ['CH₂', 'CH'], 58, [ink, ink], [], 16) +
        l(17, 53, 44, 53, edge, 1.9) +
        l(138, 53, 162, 53, edge, 1.9) +
        bond(122, 67, 122, 90) +
        species(122, 104, 'CH₃', show ? brick : ink, 16) +
        sign(175, 70, 216, '逆推') +
        (show
          ? links(253, 53, ['H₂C', 'CH'], 59, [teal, teal], [2], 16) +
            l(312, 67, 312, 90, edge, 1.9) +
            species(312, 104, 'CH₃', brick, 16)
          : t(281, 81, '烯烃单体？', teal, 14)) +
        proof(show, '从左侧延伸键沿主链走到右侧，经过几个碳？', '甲基保留，主链两碳间恢复双键，得到丙烯')
      )
    }
  )
  read(
    'CO31b',
    '一条理想的 1,4-聚丁二烯链，共有一百个重复单元，不计端基',
    '每个重复单元仍有一条双键，一个双键加一分子氢，所以整条链可加一百个氢分子',
    (show) => {
      return (
        unit(29, 21, 296, 68) +
        links(66, 61, ['CH₂', 'CH', 'CH', 'CH₂'], 76, show ? [ink, teal, teal, ink] : [], [1, 2, 1], 17) +
        bond(13, 61, 46, 61) +
        bond(315, 61, 345, 61) +
        (show
          ? l(165, 80, 200, 80, teal, 2.5) +
            twin(180, 32, 'H', 8) +
            t(179, 127, '1 个双键 × 100 个链节', teal, 16)
          : t(180, 127, 'n = 100，忽略端基', edge, 16)) +
        proof(show, '数聚合后每个链节仍含多少个双键', '一个链节加 1 个 H₂，整条链加 100 个 H₂')
      )
    }
  )
  read(
    'CO31c',
    '聚酯链节左端露出单键氧，右端露出羰基碳。题设单体只含一种羟基酸',
    '在单键氧处补氢，羰基碳处补羟基，得到羟基乙酸',
    (show) => {
      return (
        unit(74, 9, 212, 77) +
        links(109, 60, ['O', 'CH₂', 'C'], 71, [], [], 16) +
        bond(251, 49, 251, 35, 2, edge, 5) +
        species(251, 24, 'O', ink, 16) +
        l(54, 60, 99, 60, ink, 1.9) +
        l(260, 60, 306, 60, ink, 1.9) +
        (show
          ? rep(2, (j) => arrow(74 + 212 * j, 85, 74 + 212 * j, 108, j ? brick : teal, 1.9)) +
            links(
              74,
              135,
              ['H', 'O', 'CH₂', 'C', 'OH'],
              [40, 59, 62, 51],
              [teal, ink, ink, ink, brick],
              [],
              16
            ) +
            bond(235, 124, 235, 112, 2, ink, 4) +
            species(235, 102, 'O', ink, 14)
          : t(180, 127, '左、右两个断点分别应补什么？', teal, 14)) +
        proof(show, '按酯键水解的方向反推一种单体', '氧端补 H，羰基端补 OH，得到 HOCH₂COOH')
      )
    }
  )
  read(
    'CO31d',
    '五个二元酸和五个二元醇要连成一条线性聚酯链，连接处每次脱去一分子水',
    '十个单体连成一条无环链只用九处连接，两端各有一个未反应的官能团',
    (show) => {
      return (
        rep(
          2,
          (j) =>
            ball(75 + j * 145, 29, 11, j ? 'azure' : 'clay') +
            t(126 + 145 * j, 34, j ? '二元醇' : '二元酸', edge, 14)
        ) +
        (show
          ? rep(
              9,
              (j) =>
                l(33 + 33 * j, 87, 66 + 33 * j, 87, teal, 3) +
                l(49.5 + 33 * j, 91, 49.5 + 33 * j, 109, gray, 1.3) +
                aqua(49.5 + 33 * j, 123, 0.74)
            )
          : '') +
        rep(10, (j) => ball(32 + j * 33, show ? 87 : j % 2 ? 114 : 73, 12, j % 2 ? 'azure' : 'clay')) +
        (show ? label(32, 62, '羧基', brick, 13) + label(329, 62, '羟基', blue, 13) : '') +
        proof(show, '每球代表 1 个单体，交替连接成 1 条无环直链', '10 个单体之间有 9 处连接，脱去 9 个水分子')
      )
    }
  )
  const sugar = (x, y, c = 'jade', n = 6, R = 23) =>
    skeleton(polygon(x, y, R, n, 0), [], edge, 4, 2.1) +
    rep(n, (j) => ball(...xy(x, y, R, (j * 360) / n), R * 0.27, c))
  read(
    'CO32a',
    '水溶液中葡萄糖主要呈环状，含醛基的开链结构所占比例很小',
    '开链结构被氧化后，环链平衡继续向开链一侧移动，补充新的开链分子',
    (show) => {
      return (
        t(70, 26, '环状占多数', teal, 14) +
        rep(3, (k) => sugar([42, 100, 71][k], [69, 69, 114][k], 'jade', 6, 19)) +
        (show
          ? arrow(140, 78, 202, 78, teal) +
            arrow(202, 91, 140, 91, edge, 1.6) +
            label(168, 64, '补充', teal, 13)
          : label(165, 86, '?', edge, 18)) +
        t(273, 26, '开链只占少量', edge, 14) +
        strand(220, 79, 5, 21, 'slate', 8) +
        l(304, 74, 314, 77, edge, 2) +
        species(331, 79, 'CHO', brick, 14) +
        (show ? arrow(269, 98, 269, 121, brick) + t(269, 143, '醛基被氧化', brick, 14) : '') +
        proof(
          show,
          '圆环示意环状分子，右图只标出碳链和醛基',
          '开链结构被消耗，环链平衡移动，继续生成开链结构'
        )
      )
    }
  )
  read(
    'CO32b',
    '一摩尔蔗糖和一摩尔麦芽糖分别完全水解，比较生成的葡萄糖',
    '一摩尔蔗糖生成一摩尔葡萄糖和一摩尔果糖，一摩尔麦芽糖生成两摩尔葡萄糖',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 40 + 74 * j
          return (
            t(50, y + 5, j ? '麦芽糖' : '蔗糖', ink, 14) +
            bond(109, y, 126, y) +
            sugar(96, y, 'slate', 6, 13) +
            sugar(139, y, 'slate', 6, 13) +
            sign(158, y, 201, '水解') +
            rep(2, (k) => {
              const x = 240 + 73 * k,
                fruit = !j && k
              return show
                ? part(x, y, fruit ? '果糖' : '葡萄糖', fruit ? brick : teal, fruit ? warm : fog, 57, 14)
                : label(x, y + 5, '?', teal, 17)
            }) +
            t(277, y + 5, '+', edge, 13)
          )
        }) +
        proof(show, '两个环仅代表两个单糖单元，不表示环的大小', '两种二糖各取 1 mol，葡萄糖产量之比为 1∶2')
      )
    }
  )
  read(
    'CO32c',
    '纯淀粉完全水解，每份重复单元结合一份水，得到一份葡萄糖',
    '三十二点四克淀粉含零点二摩尔重复单元，加上水的质量，生成三十六克葡萄糖',
    (show) => {
      return (
        rep(3, (k) => {
          const x = [65, 178, 293][k]
          return (
            chip(x - 50, 9, 100, 135, ivory) +
            (k === 1
              ? aqua(x, 42, 1.72)
              : l(x - 12, 23, x - 31, 16, edge, 2) +
                ball(x - 31, 16, 6, k ? 'jade' : 'slate') +
                sugar(x, 43, k ? 'jade' : 'slate', 6, 23) +
                species(x + 11.5, 23, 'O', brick, 13)) +
            t(x, 96, ['C₆H₁₀O₅', 'H₂O', 'C₆H₁₂O₆'][k], edge, 15) +
            t(x, 126, show ? ['32.4 g', '3.6 g', '36.0 g'][k] : ['32.4 g', '水解用水', '? g'][k], teal, 15)
          )
        }) +
        label(122, 73, '+', ink, 16) +
        arrow(228, 72, 242, 72, ink, 1.9) +
        proof(show, '糖环简图省略氢和羟基，计量时忽略端基', '0.20 mol 重复单元结合 0.20 mol 水，产物更重')
      )
    }
  )
  read(
    'CO32d',
    '甘氨酸的两端分别是氨基和羧基，判断足量强碱水溶液中的主要形式',
    '在强碱性水溶液中，氨基主要不带电，羧基主要为负一价羧酸根',
    (show) => {
      return (
        t(180, 26, '甘氨酸 · 足量强碱水溶液', edge, 15) +
        (show ? chip(25, 53, 102, 39, ice) + chip(232, 53, 104, 39, warm) : '') +
        links(76, 72, ['H₂N', 'CH₂', show ? 'COO⁻' : 'COOH'], 104, [blue, ink, brick], [], 18) +
        (show
          ? brace(39, 103, 113, '电荷 0', blue, 24) + brace(245, 103, 324, '电荷 −1', brick, 24)
          : t(180, 130, '上图只表示连接方式', edge, 13)) +
        proof(show, '分别判断两端基团的电荷，再求和', '主要形式为 H₂N—CH₂—COO⁻，净电荷数 −1')
      )
    }
  )
  read(
    'CO32e',
    '一百二十个氨基酸残基构成三条无环线性链，三条链的长度可以不同',
    '每条线性链的主链肽键数比残基数少一，三条链共少三',
    (show) => {
      return (
        rep(3, (k) => {
          const y = 33 + 44 * k,
            n = [6, 4, 5][k]
          return (
            t(35, y + 5, '链 ' + (k + 1), edge, 13) +
            rep(n - 1, (j) => l(75 + 29 * j, y, 104 + 29 * j, y, show ? teal : edge, show ? 3.8 : 2)) +
            rep(n, (j) => ball(75 + 29 * j, y, 10, ['slate', 'azure', 'jade'][k])) +
            (show
              ? t(292, y + 5, ['a − 1', 'b − 1', 'c − 1'][k], teal, 15)
              : t(292, y + 5, 'abc'[k] + ' 个残基', edge, 14))
          )
        }) +
        proof(
          show,
          '圆球示意残基，数目不按比例，a + b + c = 120',
          '各链肽键数都比残基数少 1，共 120 − 3 = 117 个'
        )
      )
    }
  )

  read(
    'CO32f',
    '蛋清中的蛋白质受热后凝固，比较分子空间形状与主链是否改变',
    '受热时原来的空间结构被破坏，蛋白质分子聚集，主链不必完全水解',
    (show) => {
      const fold = (x, y, k, open) => {
        const fn = (u) =>
          open
            ? [x + 93 * (u - 0.5), y + 13 * sin(10 * u + k * 2)]
            : [x + 19 * cos(7 * u), y + 19 * sin(11 * u + k)]
        const color = ['jade', 'azure', 'sand'][k]
        return curve(fn, 0, 1, pal(color)[1], 3) + rep(13, (j) => ball(...fn(j / 12), 4.7, color))
      }
      return (
        face(12, 17, 123, 112, 'slate', ice) +
        rep(3, (k) => fold([45, 103, 72][k], [51, 49, 99][k], k, false)) +
        sign(149, 80, 210, '受热') +
        face(225, 17, 123, 112, 'slate', show ? fog : ivory) +
        (show ? rep(3, (k) => fold(286, 56 + 16 * k, k, true)) : t(286, 81, '凝固', edge, 16)) +
        proof(show, '同色圆点连成一条主链，示意分子原有的折叠', '蛋白质变性并聚集，主链的肽键仍可保留')
      )
    }
  )
  read(
    'CO32g',
    '核糖和腺嘌呤通过糖苷键相连，观察构成分子的部件',
    '核糖与腺嘌呤构成核苷。含有相应磷酸基团的衍生物才是核苷酸',
    (show) => {
      return (
        sugar(113, 75, 'azure', 5, 42) +
        t(113, 81, '核糖', blue, 14) +
        l(155, 75, 216, 75, edge, 2.4) +
        face(214, 46, 92, 57, 'jade', fog) +
        t(260, 81, '腺嘌呤', teal, 15) +
        t(185, 53, '糖苷键', gray, 13) +
        (show ? brace(73, 123, 306, '核苷', teal, 21) : t(183, 141, '分子中只含这两部分', edge, 14)) +
        proof(show, '只示意组成，不表示各原子的连接关系', '碱基与核糖组成腺苷，其中没有磷酸基团')
      )
    }
  )
  read(
    'CO32h',
    '完全配对的双链中有一百个碱基对，腺嘌呤共三十个',
    '一个腺嘌呤对应一对 AT，其余均为 GC。分别按两条和三条氢键计数',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 46 + 62 * j
          return (
            rep(2, (k) => {
              const x = 49 + 103 * k
              return (
                face(x - 24, y - 21, 48, 42, j ? 'azure' : 'jade', j ? ice : fog) +
                t(
                  x,
                  y + 6,
                  [
                    ['A', 'T'],
                    ['G', 'C'],
                  ][j][k],
                  j ? blue : teal,
                  16
                ) +
                l(x, y - 21, x, y - 31, edge, 2.1) +
                l(x, y + 21, x, y + 31, edge, 2.1)
              )
            }) +
            (show
              ? rep(2 + j, (k) =>
                  dash(
                    76,
                    y + 10 * (k - (1 + j) / 2),
                    125,
                    y + 10 * (k - (1 + j) / 2),
                    j ? blue : teal,
                    1.9,
                    '5 4'
                  )
                )
              : label(101, y + 5, '?', edge, 17)) +
            t(
              265,
              y + 6,
              show ? (j ? '70 × 3 = 210' : '30 × 2 = 60') : j ? '共 100 对' : '全段 A 共 30 个',
              edge,
              15
            )
          )
        }) + proof(show, '只画两种配对方式，一对 A 与 T 含几个 A？', '30 对 A—T，70 对 G—C，共 270 条氢键')
      )
    }
  )
  read(
    'CO32i',
    '甘氨酸和丙氨酸各一个，比较二肽中氨基端与羧基端的位置',
    '由氨基端往羧基端看，可以先甘后丙，也可先丙后甘，两种序列能水解得到相同的氨基酸',
    (show) => {
      const aa = (x, y, k) => part(x, y, k ? '丙' : '甘', k ? blue : teal, k ? ice : fog, 41, 15)
      return (
        t(48, 24, '氨基端', edge, 14) +
        t(140, 24, '羧基端', edge, 14) +
        rep(2, (j) => {
          const y = 60 + j * 57
          return (
            l(49, y, 140, y, ink, 2.4) +
            rep(2, (k) =>
              show ? aa(49 + k * 91, y, (j + k) % 2) : part(49 + k * 91, y, '?', edge, ivory, 45, 14)
            ) +
            arrow(171, y, 231, 87, gray, 1.8)
          )
        }) +
        t(202, 52, '水解', edge, 13) +
        aa(264, 87, 0) +
        aa(326, 87, 1) +
        t(295, 92, '+', gray, 14) +
        proof(show, '甘代表甘氨酸，丙代表丙氨酸', '两种连接顺序不同，完全水解的产物却相同')
      )
    }
  )
  const fibers = (x, y, cross = false, drawn = false) => {
    const dy = (k, i) => (drawn ? 1.8 * cos(k + i) : 8 * sin(k * 9 + i))
    const pt = (k, i) => [x - 61 + i * 15, y - 33 + k * 33 + dy(k, i)]
    return (
      face(x - 76, y - 56, 152, 110, 'slate', ivory) +
      (cross
        ? rep(6, (j) =>
            l(
              ...pt(j % 2, 1 + Math.floor(j / 2) * 3),
              ...pt(1 + (j % 2), 2 + Math.floor(j / 2) * 3),
              brick,
              3.3
            )
          )
        : '') +
      rep(
        3,
        (k) =>
          rep(8, (i) => l(...pt(k, i), ...pt(k, i + 1), edge, 2)) +
          rep(9, (i) => ball(...pt(k, i), 4.5, ['azure', 'jade', 'slate'][k]))
      )
    )
  }
  read(
    'CO33a',
    '线性链彼此独立，另一种材料中的许多跨链共价键形成三维网络',
    '跨链共价键限制分子链的相对移动，密集交联的高分子通常难以加热熔融重塑',
    (show) => {
      return (
        fibers(90, 66) +
        fibers(270, 66, true) +
        (show
          ? rep(2, (k) => arrow(48 + 80 * k, 51 + 30 * k, 128 - 80 * k, 51 + 30 * k, teal, 2.3)) +
            rep(2, (k) => o(231.5 + 45 * k, 49 + 32 * k, 15, 'none', brick, 1.7))
          : '') +
        t(90, 142, show ? '受热可相对滑移' : '线性链', edge, 14) +
        t(270, 142, show ? '共价连接限制滑移' : '紧密交联', edge, 14) +
        proof(show, '右图用红线示意链间交联，比较链段能否滑移', '三维交联网络通常难以通过熔融重新成型')
      )
    }
  )
  read(
    'CO33b',
    '纤维在生产过程中被拉伸，分子链段的排列方向发生变化',
    '链段沿轴向取向，更有利于共同承受轴向拉力',
    (show) => {
      return (
        fibers(85, 74) +
        fibers(276, 74, false, true) +
        arrow(163, 74, 196, 74, teal, 2) +
        label(179, 49, '拉伸', teal, 13) +
        (show
          ? arrow(264, 142, 203, 142, brick, 2.6) +
            arrow(288, 142, 347, 142, brick, 2.6) +
            t(84, 147, '取向较分散', edge, 13)
          : dim(212, 140, 340, 140, gray) + label(276, 146, '纤维轴向', edge, 13)) +
        proof(show, '比较链段方向与纤维轴向的关系', '链段取向增强，有利于共同分担轴向拉力')
      )
    }
  )
  read(
    'CO34a',
    '同一份淀粉水解样品分成两份。一份遇碘显蓝，一份检出还原性糖',
    '原样本不含还原性糖，现有还原性糖说明发生过水解，遇碘仍显蓝说明还有淀粉',
    (show) => {
      return (
        vessel(57, 119, 78, 84, 0.56, 'water') +
        t(57, 22, '水解液', edge, 14) +
        rep(2, (k) => {
          const y = 42 + 72 * k
          return (
            arrow(103, 78, 156, y, teal, 1.9) +
            tube(179, y + 29, k ? 'water' : '#413775', 56, 27, 0.6, k ? label(0, -10, '+', teal, 17) : '') +
            t(273, y - 6, k ? '还原性糖阳性' : '遇碘显蓝', edge, 14) +
            t(273, y + 19, show ? (k ? '出现水解产物' : '仍有淀粉') : '说明什么？', teal, 13)
          )
        }) +
        proof(show, '原淀粉样品起初不含还原性糖', '水解产物和未反应的淀粉同时存在，属于部分水解')
      )
    }
  )
  read(
    'CO34b',
    '淀粉水解液与已知葡萄糖对照的还原性检验都没有出现阳性现象',
    '阳性对照也没有出现预期现象，样品的阴性结果不能用来排除还原性糖',
    (show) => {
      return (
        rep(2, (k) => {
          const x = 90 + 180 * k
          return (
            chip(x - 79, 8, 158, 137, ivory) +
            t(x, 29, k ? '葡萄糖对照' : '待测水解液', edge, 14) +
            tube(x, 111, 'water', 68, 30, 0.6, label(0, -14, '−', gray, 17)) +
            t(
              x,
              137,
              show ? (k ? '对照未通过' : '结论待定') : '未见阳性现象',
              show ? (k ? brick : teal) : edge,
              13
            )
          )
        }) +
        proof(show, '两份采用同一套检验条件，先判断对照是否有效', '已知葡萄糖未检出，先查试剂、条件和操作')
      )
    }
  )
})()
;
// guide-sketch-practice.js
'use strict'
;(() => {
  const {
    ink,
    edge,
    gray,
    ivory,
    teal,
    mint,
    fog,
    ice,
    blue,
    brick,
    warm,
    honey,
    plum,
    lilac,
    rep,
    p,
    l,
    o,
    g,
    r,
    dot,
    t,
    label,
    tag,
    chip,
    dash,
    arrow,
    dim,
    brace,
    grid,
    axis,
    curve,
    ball,
  } = islandInk

  const { face, clamp } = benchInk
  const { vessel, sediment, droplet, strip, salt } = inkLab
  const { rack } = benchChem
  const { cos, sin, min } = Math
  const { read, proof } = studyInk

  const { node, twin, balance, fraction, sign } = guideChem
  const { species } = inkBonds

  const { part } = guideOrganic

  read(
    'CX11a',
    '一克样品中只有氯化钠含氯，生成干燥的氯化银一点四三五克',
    '氯元素守恒，氯化银和氯化钠的物质的量相等。由氯化银反算出氯化钠的质量',
    (show) => {
      return (
        balance(83, 106, '1.000 g', '#c6d3c6', 12) +
        balance(278, 106, '1.435 g', '#d7e0e1', 20) +
        sign(146, 68, 214, '沉淀') +
        tag(84, 26, '原样品', edge) +
        tag(277, 26, '干燥 AgCl', edge) +
        rep(2, (j) =>
          t(
            83 + j * 195,
            138,
            show ? (j ? '0.0100 mol' : 'NaCl  0.585 g') : j ? '143.5 g/mol' : '仅 NaCl 含氯',
            teal,
            14
          )
        ) +
        proof(show, '守恒的是氯的物质的量，两次称量的对象不同', '氯化钠质量分数为 0.585 ÷ 1.000 = 58.5%')
      )
    }
  )
  const bar = (x, y, w, c, msg) => chip(x, y, w, 32, c) + t(x + w / 2, y + 21, msg, ink, 14)
  read(
    'CX11b',
    '一百八十克饱和溶液在降温中没有损失水，溶解度由八十降至三十',
    '以一百克水为基准，降温后溶液只能保留三十克溶质，剩余五十克以无水盐形式析出',
    (show) => {
      return (
        t(179, 21, '溶解度按每 100 g 水计算', edge, 14) +
        bar(45, 34, 150, ice, '水 100 g') +
        bar(195, 34, 120, warm, '盐 80 g') +
        arrow(120, 71, 120, 101, teal, 2) +
        label(164, 91, '降温', teal, 13) +
        bar(45, 109, 150, ice, '水 100 g') +
        (show
          ? bar(195, 109, 45, warm, '30 g') +
            bar(240, 109, 75, fog, '50 g') +
            label(218, 89, '溶解', edge, 13) +
            label(279, 89, '析出', teal, 13)
          : bar(195, 109, 120, ivory, '溶解量与析出量？')) +
        proof(show, '原液与水的质量不同，原液共 180 g', '水的质量不变，析出的无水晶体为 80 − 30 = 50 g')
      )
    }
  )
  read(
    'CX11c',
    '原溶液一百克含三十克无水盐，析出含盐百分之六十的晶体，母液含盐百分之二十',
    '晶体既带走无水盐又带走水，设晶体质量为 x 克，分别计算母液中盐和母液总质量',
    (show) => {
      return (
        vessel(72, 121, 100, 104, 0.74, 'water', sediment(3, 100, 94, 27, '#53afcf')) +
        label(72, 63, '母液 20%', edge, 14) +
        label(72, 111, '晶体 60%', ink, 14) +
        t(71, 142, show ? '晶体 x g' : '晶体质量？', teal, 14) +
        t(244, 29, '原溶液 100 g', edge, 15) +
        (show
          ? fraction(214, 87, '30 − 0.60x', '100 − x', 108, ink) + t(304, 91, '= 0.20', teal, 14)
          : part(243, 72, '无水盐 30 g', brick, warm, 147) + part(243, 117, '水 70 g', blue, ice, 147)) +
        proof(show, '晶体带走了哪些成分？图中体积不作比较', '解得 x = 25，晶体中有 15 g 无水盐和 10 g 水')
      )
    }
  )
  read(
    'CX11d',
    '从底端读出起始线一点零厘米、斑点中心四厘米、溶剂前沿七厘米',
    '以起始线为共同零点，斑点移动三厘米，前沿移动六厘米，两者比值为零点五',
    (show) => {
      const Y = (n) => 142 - 18 * n
      return (
        face(51, 6, 86, 137, 'sand', ivory) +
        rep(8, (j) => l(38, Y(j), 50, Y(j), gray, 1.25) + t(26, Y(j) + 4, '' + j, gray, 13)) +
        l(54, Y(1), 134, Y(1), ink, 1.7) +
        dash(54, Y(7), 134, Y(7), blue, 2.3) +
        o(91, Y(4), 10, lilac, plum, 1.4) +
        dot(91, Y(4), 3, plum) +
        rep(3, (k) => {
          const y = Y(1 + k * 3)
          return (
            dash(k === 1 ? 96 : 135, y, 246, y, gray) +
            label(293, y + 5, ['起始线', '斑点中心', '溶剂前沿'][k], edge, 13)
          )
        }) +
        (show
          ? dim(161, Y(4), 161, Y(1), plum) +
            dim(219, Y(7), 219, Y(1), blue) +
            label(161, 106, '3 cm', plum, 13) +
            label(219, 47, '6 cm', blue, 13)
          : t(187, 63, '单位 cm', edge, 13)) +
        proof(show, '刻度从底端量起，移动距离应从哪条线量起？', '两段都从起始线量起，比移值为 3 ÷ 6 = 0.50')
      )
    }
  )
  read(
    'CX11e',
    '吸收管总增重零点九六克，空白条件下也能增重零点零八克',
    '扣除水等造成的相同增重，二氧化碳的质量为零点八八克，再除以摩尔质量',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 43 + 69 * j
          return (
            t(55, y + 5, j ? '空白对照' : '样品组', edge, 14) +
            face(103, y - 17, j ? 19 : 228, 33, 'slate', j ? warm : ice) +
            (show && !j ? r(105, y - 15, 17, 29, honey) : '') +
            label(j ? 176 : 260, y + 5, j ? '0.08 g' : '0.96 g', ink, 14)
          )
        }) +
        (show ? dash(122, 22, 122, 134, brick, 1.5) + brace(126, 77, 329, '0.88 g', teal, 21) : '') +
        proof(
          show,
          '两组条件相同，如何扣除水等造成的增重？',
          'CO₂ 的质量为 0.88 g，除以 44 g/mol 得 0.020 mol'
        )
      )
    }
  )
  read(
    'CX12a',
    '一晶胞中有两个化学式单元。已知密度和体积，按每摩尔化学式单元六十克反推阿伏加德罗常数',
    '用密度乘体积求单胞质量。两摩尔化学式单元的总质量除以一个晶胞的质量',
    (show) => {
      const box = inkCrystal.layout(20, 119, 82)
      return (
        box.rack +
        part(67, 80, '2 个单元', teal, ivory, 76, 13) +
        t(82, 142, 'V = 1.0 × 10⁻²² cm³', edge, 13) +
        (show
          ? t(248, 30, '单胞质量 = ρV', edge, 15) +
            fraction(242, 93, '2 × 60 g/mol', '2.0 × 10⁻²² g', 147, teal)
          : part(247, 52, 'ρ = 2.0 g/cm³', blue, ice, 160, 16) +
            part(247, 103, 'M = 60 g/mol', edge, ivory, 160, 16)) +
        proof(show, '示意每胞所含单元总数，不推定晶胞的真实形状', '每摩尔约有 6.0 × 10²³ 个化学式单元')
      )
    }
  )
  read(
    'CX12b',
    '金属离子 M 与配体 L 按一比一配位，混合后两者起始浓度相同',
    '平衡时两种游离粒子的浓度均为零点零一零摩尔每升，分母是两项游离浓度的乘积',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 91 + j * 178
          return (
            face(x - 78, 12, 156, 100, 'slate', ice) +
            (j && !show
              ? t(x, 45, '游离 M 和 L？', edge, 14)
              : rep(j ? 2 : 4, (k) =>
                  rep(2, (m) => node(x - 57 + k * 36, 37 + m * 46, m ? 'L' : 'M', 13, m ? 'jade' : 'azure'))
                )) +
            (j
              ? rep(2, (k) => {
                  const u = x + (show ? 18 : -52) + k * (show ? 36 : 73)
                  return (
                    l(u, show ? 44 : 74, u + (show ? 0 : 28), show ? 81 : 74, ink, 2) +
                    node(u, show ? 44 : 74, 'M', 12, 'azure') +
                    node(u + (show ? 0 : 28), show ? 81 : 74, 'L', 12, 'jade')
                  )
                })
              : '') +
            t(x, 138, j ? '平衡 ML 0.010' : '起始各 0.020', edge, 14)
          )
        }) + proof(show, '浓度单位为 mol/L，按 M + L ⇌ ML 计数', 'K = 0.010 ÷ (0.010 × 0.010) = 100')
      )
    }
  )
  read(
    'CX12c',
    '两支铜电极分别插入不同浓度的铜盐溶液，用盐桥连通，判断初始放电时铜沉积的位置',
    '稀侧铜失电子进入溶液，浓侧铜离子得电子沉积，电流使两侧浓度差减小',
    (show) => {
      return (
        rep(2, (k) => {
          const x = k ? 303 : 57
          return (
            vessel(k ? 273 : 87, 122, 117, 69, 0.7, k ? 'cu' : 'water', '', false) +
            strip(x - 13, 37, 26, 72, 'clay') +
            clamp(x, 32, 0.92) +
            label(x, 59, 'Cu', ink, 14) +
            label(k ? 270 : 87, 144, (k ? '1.0' : '0.010') + ' mol/L', edge, 14) +
            (show
              ? label(k ? 283 : 77, 98, k ? '析出 Cu' : 'Cu 溶出', k ? teal : brick, 13)
              : label(k ? 279 : 80, 101, 'Cu²⁺', blue, 14))
          )
        }) +
        p('M57 30V19H303V30', ink, 2.4) +
        o(180, 19, 14, ivory, ink, 2) +
        t(180, 24, 'A', ink, 14) +
        salt(119, 99, 241, 46) +
        t(180, 92, '盐桥', edge, 13) +
        (show
          ? rep(
              2,
              (k) =>
                arrow(84 + k * 124, 19, 143 + k * 124, 19, brick, 2.5) +
                label(115 + k * 124, 39, 'e⁻', brick, 13)
            )
          : '') +
        proof(show, '两极材料相同，图中浓度均为 Cu²⁺ 浓度', '浓侧 Cu²⁺ 得电子析出 Cu，铜片质量增加')
      )
    }
  )

  read(
    'CX13a',
    '一百六十八千克碳酸氢钠完全分解，产物有纯碱和两种挥发性产物',
    '按钠元素守恒，两摩尔碳酸氢钠对应一摩尔碳酸钠，得到一百零六千克纯碱',
    (show) => {
      return (
        rep(2, (j) => {
          const y = 40 + 72 * j
          return (
            chip(12, y - 27, 124, 54, ice) +
            node(37, y, 'Na⁺', 16, 'azure') +
            species(91, y, 'HCO₃⁻', edge, 15) +
            arrow(145, y, 196, 76, teal, 1.9)
          )
        }) +
        tag(75, 81, '共 168 kg', blue, 14, 93) +
        (show
          ? chip(211, 32, 126, 71, fog) +
            rep(2, (j) => node(235, 51 + 32 * j, 'Na⁺', 15, 'azure')) +
            species(295, 68, 'CO₃²⁻', ink, 16) +
            t(276, 134, '1 kmol · 106 kg', teal, 15)
          : t(275, 66, 'Na₂CO₃', ink, 18) + t(275, 100, '? kg', teal, 16)) +
        proof(show, '只追踪钠元素，省略 CO₂ 和水', '两份 NaHCO₃ 对应一份 Na₂CO₃，理论产量 106 kg')
      )
    }
  )
  read(
    'CX13b',
    '每小时进入两千克杂质，经过循环和排出两个支路，稳态下只靠排出液带走杂质',
    '把循环管路算在系统内部，每小时流出的杂质质量等于每小时进入的杂质质量',
    (show) => {
      return (
        (show ? p('M130 13H273V143H130Z', teal, 1.8, fog, '5 4') : '') +
        face(161, 30, 74, 70, 'slate', ice) +
        rep(9, (k) => ball(177 + (k % 3) * 21, 46 + Math.floor(k / 3) * 16, 5, k % 3 ? 'slate' : 'sand')) +
        arrow(21, 73, 161, 73, blue, 2.3) +
        t(65, 34, '杂质流入', edge, 14) +
        t(65, 56, '2 kg/h', blue, 14) +
        arrow(234, 73, 347, 73, brick, 2.3) +
        t(307, 37, '排出液', edge, 14) +
        t(309, 57, '含杂质 5%', brick, 13) +
        p('M258 73V127H143V73', edge, 2) +
        dot(258, 73, 3, ink) +
        arrow(165, 127, 145, 127, edge) +
        label(206, 132, '循环', edge, 13) +
        t(314, 103, show ? '40 kg/h' : 'F', brick, 15) +
        proof(show, '稳态下，哪些杂质真正离开了整个系统？', '循环液留在框内，杂质流量满足 0.05F = 2')
      )
    }
  )
  read(
    'CX13c',
    '尼龙六六由己二胺和己二酸缩聚而来，找出一个链节所含的碳',
    '六个亚甲基来自己二胺，四个亚甲基和两个羰基碳来自己二酸，合计十二个碳',
    (show) => {
      return (
        rep(2, (k) => {
          const y = 40 + 70 * k
          return (
            chip(11, y - 30, 338, 61, k ? ice : ivory) +
            t(55, y + 5, k ? '己二酸' : '己二胺', edge, 14) +
            (!show
              ? t(218, y + 6, k ? 'HOOC—(CH₂)₄—COOH' : 'H₂N—(CH₂)₆—NH₂', ink, 16)
              : rep(6, (j) => node(112 + 34 * j, y, 'C', 13, k && (!j || j === 5) ? 'clay' : 'slate')) +
                t(315, y + 6, '6 C', teal, 14))
          )
        }) +
        proof(
          show,
          '一个理想重复单元各取一份，失水会带走碳吗？',
          '不能漏数己二酸的两个羰基碳，合计 6 + 6 = 12'
        )
      )
    }
  )
  read(
    'CX14a',
    '水样稀释五倍，测得吸光度零点三四。校准直线纵截距不为零',
    '先在校准直线上找到稀释液对应的浓度，再乘五还原为原样浓度',
    (show) => {
      const X = (a) => 48 + 15 * a,
        Y = (b) => 133 - 235 * b
      return (
        grid(48, Y(0.4), 150, 94, 15, 23.5) +
        axis(48, 133, 215, 13, 'c', 'A') +
        l(48, Y(0.02), 198, Y(0.42), blue, 2.5) +
        rep(3, (j) => t(X(j * 5), 149, String(j * 5), edge, 13)) +
        t(23, Y(0.34) + 4, '0.34', brick, 13) +
        dash(48, Y(0.34), X(8), Y(0.34), brick, 1.9) +
        dot(X(8), Y(0.34), 4, brick) +
        t(275, 26, 'A = 0.040c + 0.020', edge, 13) +
        (show
          ? dash(X(8), Y(0.34), X(8), 133, brick, 2) +
            label(X(8), 148, '8', brick, 14) +
            t(286, 65, '稀释液 8', blue, 14) +
            t(286, 102, '原样 40', teal, 14)
          : t(289, 77, '稀释 5 倍', teal, 14)) +
        t(284, 137, 'c 用 mg/L', edge, 13) +
        proof(show, '先读出被测液浓度，再还原稀释前的浓度', '先扣截距再除斜率，原样浓度为 8 × 5 = 40 mg/L')
      )
    }
  )
  read(
    'CX14b',
    '共加入十毫摩尔盐酸，剩余部分用十五毫升零点二摩尔每升的氢氧化钠恰好中和',
    '剩余盐酸为三毫摩尔，总量减去剩余量，样品消耗七毫摩尔盐酸',
    (show) => {
      return (
        brace(30, 36, 330, '起始 HCl  10.0 mmol', edge, -13) +
        (show
          ? bar(30, 45, 210, ice, '样品消耗 7.00 mmol') + bar(240, 45, 90, warm, '剩 3.00')
          : bar(30, 45, 300, ice, '样品消耗 + 剩余')) +
        t(119, 114, 'NaOH  0.200 mol/L', edge, 15) +
        t(119, 138, '用量 15.0 mL', edge, 14) +
        arrow(203, 116, 260, 116, teal, 2) +
        t(302, 122, '余酸', teal, 15) +
        (show ? arrow(300, 104, 300, 82, brick, 2) : '') +
        proof(show, '滴定读数对应哪一段酸？', '余酸 15.0 × 0.200 = 3.00 mmol，从总量中扣除')
      )
    }
  )
  read(
    'CX14c',
    '进水一百升，得到透过液六十升，分别给出两侧溶质浓度',
    '浓度从五十降至五，降低百分之九十。透过体积占进水体积的百分之六十',
    (show) => {
      return (
        rep(2, (k) => {
          const x = 77 + k * 206
          return (
            face(x - 64, 19, 128, 114, 'slate', ice) +
            t(x, 42, k ? '透过液' : '进水', edge, 15) +
            part(x, 71, k ? '5 mg/L' : '50 mg/L', show ? teal : edge, ivory, 99, 15) +
            part(x, 108, k ? '60 L' : '100 L', show ? blue : edge, ivory, 99, 15)
          )
        }) +
        (show
          ? sign(148, 71, 210, '降 90%') +
            arrow(148, 108, 210, 108, blue, 2) +
            t(178, 131, '占 60%', blue, 13)
          : strip(172, 26, 16, 101, 'slate') +
            arrow(146, 76, 213, 76, teal, 2.8) +
            label(181, 149, '膜', edge, 13)) +
        proof(show, '截留率看浓度，水回收率看体积', '截留率为 1 − 5/50，水回收率为 60/100')
      )
    }
  )
  read(
    'CX21a',
    '食品标签标注每一百克含钠二百三十毫克，实际取样五十克',
    '先按取样量折算钠质量，再乘以氯化钠与钠的摩尔质量之比，得到对应的食盐质量',
    (show) => {
      return (
        face(21, 10, 158, 130, 'slate', ivory) +
        t(100, 36, '营养成分表', ink, 16) +
        l(33, 48, 167, 48, edge, 2.8) +
        t(100, 72, '每 100 g', edge, 15) +
        l(33, 84, 167, 84, gray, 1.3) +
        t(100, 116, '钠    230 mg', blue, 16) +
        sign(192, 81, 239, '取一半') +
        t(292, 38, '取 50 g', ink, 15) +
        t(291, 81, show ? '钠 115 mg' : '钠 ? mg', blue, 15) +
        t(286, 121, show ? '盐约 293 mg' : '盐 ? mg', teal, 14) +
        proof(show, '假定钠均来自 NaCl，标签中给的是钠质量', '食盐质量约为 115 × 58.5 ÷ 23 ≈ 293 mg')
      )
    }
  )
  read(
    'CX21b',
    '拌水后的水泥试样保持潮湿，仍能逐渐硬化',
    '保湿条件下，水泥可与水反应形成水化产物，逐渐填充孔隙并联结颗粒',
    (show) => {
      return (
        rep(2, (k) => {
          const x = 81 + k * 198
          return (
            face(x - 64, 46, 128, 71, 'slate', ice) +
            rep(5, (j) => droplet(x - 48 + j * 24, 23, 'water', 0.7)) +
            (k && show ? rep(10, (j) => p(`M${x - 52 + 11 * j} 106l5 -22l-4 -17l7 -11`, teal, 4)) : '') +
            rep(15, (j) =>
              ball(x - 44 + 22 * (j % 5) + 4 * cos(j), 63 + 19 * Math.floor(j / 5), 7 + (j % 3), 'slate')
            ) +
            t(x, 141, k ? '保持潮湿，仍硬化' : '拌水后', edge, 14)
          )
        }) +
        arrow(154, 85, 205, 85, teal, 2.3) +
        proof(show, '潮湿环境中水泥仍会硬化，怎样解释这个现象？', '水参与水化反应，水化产物将颗粒联结起来')
      )
    }
  )
  read(
    'CX21c',
    '同一间五十立方米的测试室，测量到挥发物浓度从零点一二降至零点零四毫克每立方米',
    '按两次浓度差乘体积，室内空气中该物质的净减少量为四毫克',
    (show) => {
      return (
        rep(2, (k) => {
          const x = 80 + k * 200
          return (
            face(x - 68, 34, 136, 81, 'slate', ice) +
            rep(k ? 5 : 15, (j) =>
              ball(
                x - 47 + 23 * (j % 5),
                k ? 72 + 20 * sin(j * 3.8) : 51 + 23 * Math.floor(j / 5),
                4.9,
                'iris'
              )
            ) +
            t(x, 22, k ? '0.04 mg/m³' : '0.12 mg/m³', plum, 15) +
            t(x, 141, show ? (k ? '2.0 mg' : '6.0 mg') : '50 m³', edge, 14)
          )
        }) +
        arrow(155, 76, 205, 76, teal, 2.2) +
        proof(show, '两次测量均匀混合，紫点数代表相对含量', '空气中净少了 4.0 mg，不能据此确定总释放量')
      )
    }
  )

  read(
    'CX22a',
    '液态空气中含氮分子和氧分子，依据挥发性不同加以分离',
    '氮气的沸点更低，较易进入气相。反复汽化和冷凝可富集不同组分',
    (show) => {
      return (
        vessel(
          63,
          131,
          96,
          109,
          0.73,
          'water',
          rep(8, (j) => twin(22 + (j % 2) * 49, 45 + 16 * (j >> 1), j % 3 ? 'N' : 'O', 7, 20)),
          false
        ) +
        label(63, 46, '液态空气', edge, 14) +
        arrow(122, 77, 182, 77, teal, 1.9) +
        face(177, 14, 51, 121, 'slate', ice) +
        (show
          ? rep(5, (j) => strip(179 + (j % 2) * 10, 34 + 19 * j, 36, 4, 'slate'))
          : label(202, 81, '?', edge, 20)) +
        rep(2, (j) => {
          const y = 34 + j * 81
          return (
            arrow(228, y, 262, y, edge, 1.8) +
            (show
              ? twin(287, y, j ? 'O' : 'N', 9) + t(326, y + 5, j ? 'O₂' : 'N₂', ink, 16)
              : t(298, y + 5, '?', edge, 16))
          )
        }) +
        proof(
          show,
          '两种分子的沸点不同，分离后分子组成变了吗？',
          '氮气沸点较低，塔顶富氮，塔底富氧，属于分馏'
        )
      )
    }
  )
  read(
    'CX22b',
    '废料含铜百分之二十四，回收其中百分之九十的铜，产品纯度为百分之九十六',
    '先算原料含铜一百二十千克，再算出回收铜一百零八千克，占产品质量的百分之九十六',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 74 + j * 212
          return (
            t(x, 22, j ? '回收产品' : '废料 500 kg', edge, 14) +
            face(x - 50, 36, 100, 68, 'slate', ivory) +
            rep(25, (k) =>
              ball(
                x - 36 + 18 * (k % 5),
                47 + 11 * Math.floor(k / 5),
                5.2,
                k < (j ? 24 : 6) ? 'clay' : 'slate'
              )
            ) +
            t(x, 132, show ? (j ? '铜 108 kg' : '铜 120 kg') : j ? '含铜 96%' : '含铜 24%', brick, 14)
          )
        }) +
        sign(136, 72, 224, '回收 90%', '按铜计') +
        proof(
          show,
          '橙色份额表示铜的质量分数，两框的总质量不同',
          '回收铜质量除以产品纯度，108 ÷ 0.96 = 112.5 kg'
        )
      )
    }
  )
  read(
    'CX23a',
    '两支水流的流量和浓度都不同，求无反应时混合水样的浓度',
    '一秒内共流入四升水，溶质共十六毫克。总质量除以总体积求合流浓度',
    (show) => {
      return (
        rep(2, (k) => {
          const y = 44 + 72 * k
          return (
            chip(10, y - 27, 147, 54, k ? ice : fog) +
            t(83, y - 5, k ? '3 L/s' : '1 L/s', edge, 15) +
            t(83, y + 18, show ? (k ? '6 mg/s' : '10 mg/s') : k ? '2 mg/L' : '10 mg/L', teal, 15) +
            p(`M157 ${y}h39v${k ? -36 : 36}`, k ? blue : teal, k ? 9 : 3)
          )
        }) +
        arrow(194, 80, 249, 80, edge, 6, 12) +
        (show ? fraction(300, 80, '16 mg/s', '4 L/s', 85, teal) : label(298, 85, '? mg/L', blue, 16)) +
        proof(show, '按相同时间计算，粗管流量为细管的 3 倍', '按流量加权，(10 × 1 + 2 × 3) ÷ 4 = 4 mg/L')
      )
    }
  )
  read(
    'CX23b',
    '一次性方案每次排放十二克，另一方案制造排放八十克，每次清洗排放两克',
    '比较相同次数的总排放，两条直线在使用八次时相交。第九次重复方案才更低',
    (show) => {
      if (!show)
        return (
          rep(2, (k) => {
            const y = 40 + 73 * k
            return (
              chip(15, y - 30, 330, 61, k ? ice : ivory) +
              t(68, y + 5, k ? '重复使用' : '一次性', edge, 15) +
              t(219, y + 5, k ? '制造 80 g，每次洗涤 2 g' : '每次 12 g', k ? blue : brick, 14)
            )
          }) + proof(false, '比较同样使用 n 次产生的总排放量', '')
        )
      const X = (n) => 47 + 14 * n,
        Y = (m) => 129 - 0.67 * m
      return (
        axis(47, 129, 228, 10, 'n', 'g') +
        l(X(0), Y(0), X(12), Y(144), brick, 2.4) +
        l(X(0), Y(80), X(12), Y(104), blue, 2.4) +
        t(26, Y(80) + 4, '80', blue, 13) +
        dash(X(8), Y(96), X(8), 129, edge) +
        dot(X(8), Y(96), 4, ink) +
        t(X(8), 146, '8', ink, 13) +
        label(293, 30, '总排放量', edge, 14) +
        t(293, 64, '12n', brick, 16) +
        t(293, 98, '80 + 2n', blue, 16) +
        proof(true, '', '80 + 2n ＜ 12n，使用 8 次时相等，至少用 9 次')
      )
    }
  )
  read(
    'CX31a',
    '相同条件下两种催化剂单位时间的产物量和活性位点数都不同',
    '各用每分钟生成量除以活性位的量，甲为六，乙为五，按位点比较甲更快',
    (show) => {
      return (
        rep(2, (k) => {
          const x = 90 + k * 180,
            n = 2 + k,
            m = k ? 5 : 6
          return (
            face(x - 79, 10, 158, 133, 'slate', ivory) +
            t(x, 30, k ? '乙 · 3 mmol 位点' : '甲 · 2 mmol 位点', edge, 14) +
            rep(n, (j) => {
              const u = x + (j - (n - 1) / 2) * 43
              return (
                ball(u, 100, 10, 'clay') +
                (show
                  ? rep(m, (i) => ball(u + ((i % 2) - 0.5) * 13, 51 + 14 * Math.floor(i / 2), 5.5, 'jade'))
                  : '')
              )
            }) +
            (!show ? t(x, 65, (k ? '15' : '12') + ' mmol/min', teal, 15) : '') +
            t(x, 134, show ? (k ? '5 min⁻¹' : '6 min⁻¹') : '每分钟生成量', edge, 14)
          )
        }) +
        proof(show, '条件相同，两种催化剂投入的活性位总量不同', '按每摩尔位点比较，12 ÷ 2 ＞ 15 ÷ 3，甲更快')
      )
    }
  )
  read(
    'CX31b',
    '空白平均信号零点零二零，标准差零点零零三。题定阈值为均值加三倍标准差',
    '从空白均值开始，向右移动三个相同的标准差，得到零点零二九',
    (show) => {
      const X = (n) => 125 + 56 * n
      return (
        face(16, 10, 328, 136, 'slate', ivory) +
        arrow(28, 101, 336, 101, ink, 1.8) +
        curve((z) => [X(z), 101 - 65 * Math.exp((-z * z) / 2)], -1.7, 3.5, blue, 2.3) +
        dash(125, 30, 125, 102, blue) +
        t(125, 126, '0.020', blue, 14) +
        rep(show ? 3 : 1, (j) => dim(X(j), 66, X(j + 1), 66, teal)) +
        label(X(show ? 1.5 : 0.5), 57, show ? '3 × 0.003' : '0.003', teal, 14) +
        (show ? l(X(3), 36, X(3), 101, brick, 2.3) + t(X(3), 126, '0.029', brick, 14) : '') +
        proof(
          show,
          '曲线只示意空白波动，一个刻度间距为标准差',
          '从均值出发，阈值为 0.020 + 3 × 0.003 = 0.029'
        )
      )
    }
  )
  read(
    'CX32a',
    '半升溶液在接触两克材料后浓度从六十降到十二毫克每升，体积不变',
    '溶液中少了二十四毫克溶质，全部由材料吸附。平分到每克是十二毫克',
    (show) => {
      return (
        rep(2, (j) => {
          const x = 78 + 206 * j
          return (
            vessel(x, 119, 111, 87, 0.75, 'water', '', false) +
            rep(j ? 3 : 15, (i) =>
              ball(
                x + (j ? (i - 1) * 30 : -39 + 20 * (i % 5)),
                j ? 72 + 9 * sin(i * 4) : 66 + 16 * Math.floor(i / 5),
                4.6,
                'iris'
              )
            ) +
            (j
              ? strip(x - 51, 94, 102, 21, 'slate') +
                rep(12, (i) => ball(x - 42 + (i % 6) * 17, 99 + Math.floor(i / 6) * 10, 4.3, 'iris'))
              : '') +
            t(x, 23, j ? '12 mg/L' : '60 mg/L', plum, 15) +
            t(x, 141, show ? (j ? '溶液剩 6 mg' : '溶质 30 mg') : '0.50 L', edge, 14)
          )
        }) +
        sign(146, 78, 212, '吸附', '2.0 g') +
        proof(show, '假设体积不变，溶质只因吸附而减少', '材料吸附了 24 mg，单位质量吸附量为 12 mg/g')
      )
    }
  )
  read(
    'CX32b',
    '把每克电极材料的容量与平均电压相乘，估算每千克材料储存的能量',
    '容量换算到每千克时与毫安时换成安时的倍数相消，再乘平均电压',
    (show) => {
      return (
        face(29, 41, 94, 65, 'slate', '#143943') +
        strip(59, 29, 34, 12, 'slate') +
        rep(4, (j) => r(40 + j * 19, 54, 14, 39, j % 2 ? mint : honey)) +
        t(76, 137, '平均 3.2 V', edge, 14) +
        part(242, 39, '150 mA·h/g', blue, ice, 157, 16) +
        arrow(242, 60, 242, 88, edge, 2.2) +
        part(242, 116, show ? '150 A·h/kg' : '? A·h/kg', teal, fog, 157, 16) +
        proof(show, '分母只计这种电极材料的质量', '3.2 V × 150 A·h/kg = 480 W·h/kg')
      )
    }
  )
  read(
    'CX33a',
    '恒温气液反应的速率起初随搅拌加快而上升，随后趋于平台',
    '低速区改善气液传质可使速率提高，高速区继续增强搅拌对速率的影响很小',
    (show) => {
      return (
        (show ? r(49, 23, 104, 97, ice) + r(222, 23, 99, 97, fog) : '') +
        arrow(48, 120, 330, 120, ink, 1.8) +
        arrow(48, 120, 48, 20, ink, 1.8) +
        t(27, 18, '速率', edge, 13) +
        curve((x) => [50 + x, 31 + 82 * Math.exp(-x / 54)], 0, 269, teal, 2.8) +
        t(272, 142, '搅拌速度', edge, 14) +
        (show
          ? label(107, 106, '变化明显', blue, 14) + label(264, 68, '接近平台', teal, 14)
          : t(207, 89, '恒温 · 趋势示意', edge, 13)) +
        proof(
          show,
          '只改变搅拌速度，哪些区段对搅拌最敏感？',
          '低速区可能受传质限制，仅凭曲线难以判定唯一原因'
        )
      )
    }
  )
  read(
    'CX33b',
    '同样的饱和溶液分别快冷和慢冷，到达相同终温，充分平衡且无溶剂损失',
    '终温相同，溶剂量相同，平衡时溶解量相等。析出总质量相等，颗粒大小可以不同',
    (show) => {
      return (
        rep(2, (k) => {
          const x = 89 + 182 * k
          return (
            vessel(x, 115, 112, 84, 0.78, 'water', '', false) +
            (show
              ? rep(k ? 1 : 8, (i) => {
                  const s = k ? 25 : 12.5
                  const x0 = k ? x - 17 : x - 40 + (i % 4) * 21
                  const y0 = k ? 109 : 110 - 18 * Math.floor(i / 4)
                  return islandInk.g(
                    x0,
                    y0,
                    islandInk.crisp(
                      islandInk.f('M0 0V-20H20V0Z', '#569fbe') +
                        islandInk.f('M0 -20l7 -5h20l-7 5Z', '#a3e4ee') +
                        islandInk.f('M20 0l7 -5v-20l-7 5Z', '#30648a') +
                        r(3, -18, 4, 12, ice) +
                        r(7, -18, 8, 3, '#91d4e8')
                    ),
                    0,
                    s / 20
                  )
                })
              : label(x, 88, '同样的溶液', edge, 13)) +
            t(x, 21, k ? '慢冷' : '快冷', edge, 14) +
            t(x, 142, show ? '平衡析出质量相同' : '相同终温', teal, 14)
          )
        }) + proof(show, '两份都达到相同相平衡，只析出无水晶体', '总量相同，晶粒大小可能不同。图示一种可能')
      )
    }
  )
})()
