'use strict'
// Stages shape the order of work. The syllabus boundary is a separate, hard
// filter. A prerequisite outside that boundary is only a voluntary reference.
const studyPhases = {
  school: ['同步学习', '跟着课堂进度练，换个条件再试一道。'],
  preview: ['提前预习', '先观察现象，弄懂概念再计算。'],
  term: ['阶段考试', '先做范围内的错题和常考基础题。'],
  round1: ['一轮复习', '先补齐基础，再练同一考点的不同问法。'],
  round2: ['二轮专题', '从题目条件选方法，练习跨章综合运用。'],
  final: ['考前冲刺', '优先做容易忘、容易错的短题。'],
}
function goalPhase(sub = ss()) {
  const goal = db.direction[sub]?.phase
  return Object.hasOwn(studyPhases, goal) ? goal : 'school'
}
function planFactors(sub, ids, phase, minutes) {
  const history = []
  for (const row of db.history) {
    if (ids.has(questions[row[0]]?.s.id)) history.push(row)
    if (history.length === 16) break
  }
  const recent = history.slice(0, 4).filter((a) => a[1] === today())
  const loaded =
    recent.length >= 3 &&
    (recent.filter((r) => !r[2]).length >= 3 ||
      recent.filter((r) => questions[r[0]]?.level >= 2 || r[3] > 180).length >= 3)
  const rate = history.filter((r) => r[2]).length / (history.length || 1)
  const support = history.length >= 4 && rate < 0.5
  const fluent = history.length >= 6 && rate >= 0.8
  const sprint = minutes === 5 || phase === 'final'
  const anchors = new Map()
  for (const id of ids) {
    for (const a of learningLinks(bySkill[id])) {
      if (ids.has(a.id)) anchors.set(a.id, (anchors.get(a.id) || 0) + 1)
    }
  }
  return { sub, ids, loaded, support, fluent, sprint, minutes, phase, anchors }
}
function personalizePlan(tip, context) {
  const { s, rank, group, target, needs, test } = tip
  const { phase, ids, sprint, minutes, fluent, support, loaded, anchors } = context
  const own = target || s.qs.find((q) => !won(q)) || s.qs[0]
  const state = stat(own)
  const prior = learningLinks(s).filter((a) => ids.has(a.id))
  const gap = prior.find(coreGap)
  const unseen = prior.filter((a) => !done(a)).length
  const hard = own.type === 'written' || own.level > 1 || rank?.level > 2.38
  const inReach = fluent || done(s) >= 2
  const wantBasics = support || loaded || phase === 'preview' || sprint
  const cost = questionMinutes(own)
  const repeated = !!state.miss && !won(own)
  const delay = Number.isInteger(state.due) ? Math.min(10, Math.max(0, today() - state.due)) : 0
  // Within the same urgency band, prefer work that is both useful and
  // achievable. A hard deadline, targeted error or overdue recall still wins.
  let gain = examScore(s) + delay * 2 + Math.min(3, state.miss || 0) * 4
  if (wantBasics) {
    gain += Math.min(4, anchors.get(s.id) || 0) * 7 - (hard && !inReach ? 25 : 0)
    gain -= (sprint ? 7 : 3) * cost + Math.min(unseen, 3) * 4
    if (own.level === 0 || own.type === 'pick') gain += 6
  }
  if (minutes && cost > minutes) gain -= 35
  if (gap && !done(s)) gain -= 30
  if (phase === 'term' || phase === 'final') gain += Math.min(18, rank?.average * 5 || 0) + (repeated ? 8 : 0)
  if (phase === 'round1')
    gain += Math.min(5, anchors.get(s.id) || 0) * 4 + Math.max(0, 28 - Number(s.code.slice(1)))
  if (phase === 'round2') {
    const mixed = rank?.items?.some((it) => it.ids[0] === s.id && it.ids.length >= 2 && visibleExam(it, ids))
    gain += Number(mixed) * 16 + Number(inReach && own.level >= 2) * 14
    if (!tip.direct && [10, 12].includes(tip.tier)) tip.tier = 10
  }
  if (db.star[own.key] && state.day !== today()) gain += 8
  tip.gain = gain
  tip.phase = phase
  tip.short = sprint || loaded
  tip.foundation = gap
  tip.own = own
  if (target) {
    const piece = '「' + partName(target) + '」'
    if (repeated && tip.tier <= 1) {
      tip.detail =
        (state.error ? '你把错因记为「' + state.error + '」' : piece + '已答错 ' + state.miss + ' 次') +
        '，先用约 ' +
        cost +
        ' 分钟' +
        (state.error ? '重做' + piece : '独立重做这一题') +
        '。'
      if (state.miss >= 2 && !state.best && !handsComplete(s) && handsModule(s)) {
        tip.rebuild = true
        tip.detail = piece + '已答错 ' + state.miss + ' 次，先动手验证再重做。'
      }
    }
    if (tip.tier === 2) tip.detail = '上次练' + piece + '时用过提示，这次试着自己写出第一步。'
    if (tip.review)
      tip.detail = '「' + partName(target) + '」到了回顾日，用约 ' + cost + ' 分钟试试还能否独立做对。'
    if (tip.transfer) tip.detail = '初练已满一周，换个情境独立试试「' + partName(target) + '」。'
  } else if (group) {
    tip.detail = '上次在「' + group.kind + '」里没选对，先花两分钟重辨条件。'
  } else if (test) {
    tip.detail = examLabel(test) + ' 上次没答对，回到原题再找一次切入点。'
  } else if (!tip.finished && !tip.recall) {
    if (placementReady(s) && !tripDone(s, 7))
      tip.detail = '基础判断和变式已独立通过，试试在真题中找出同样的关键条件。'
    else if (gap && !done(s) && !needs)
      tip.detail = '本关会用到「' + partName(coreGap(gap)) + '」，先补这一题会更好上手。'
    else if (loaded) tip.detail = '刚才连续做了几道题，先用一个短判断回顾「' + partName(own) + '」。'
    else if (support && !done(s) && !needs)
      tip.detail = '最近几题还需要帮助，先练「' + partName(own) + '」再做综合题。'
    else if (phase === 'preview')
      tip.detail = '先从一个现象想清「' + partName(s.qs[0]) + '」，再试着说明理由。'
    else if (phase === 'round1') tip.detail = '先理清「' + partName(own) + '」，再衔接这一章的变式。'
    else if (phase === 'round2' && inReach)
      tip.detail = '用「' + partName(own) + '」检查换个情境后还能否选对模型。'
    else if (phase === 'final' || phase === 'term')
      tip.detail = '在考试范围内，先用约 ' + cost + ' 分钟检查「' + partName(own) + '」。'
    else if (tip.tier === 6 || tip.tier === 7 || tip.tier === 10)
      tip.detail = '已独立答对 ' + done(s) + ' 道，接着检验「' + partName(own) + '」。'
    else if (!needs && typeof rank?.hits === 'number' && rank.hits > 0 && tip.tier !== 11)
      tip.detail =
        '近五年的 ' + rank.total + ' 份样卷中有 ' + rank.hits + ' 份涉及本关，先练「' + partName(own) + '」。'
  }
  return tip
}
function validDirection(value) {
  if (value === undefined) return true
  return (
    !!value &&
    typeof value === 'object' &&
    !Array.isArray(value) &&
    Object.entries(value).every(
      ([sub, v]) =>
        ['P', 'C'].includes(sub) &&
        v &&
        typeof v.phase === 'string' &&
        Object.hasOwn(studyPhases, v.phase) &&
        (!v.plan || validSession(v.plan, sub))
    )
  )
}
// Picking a route never requires declaring an exam stage or a time limit.
function studyOptions(sub) {
  const minutes = studyBudget(sub)
  return `<details class="study-options">
    <summary>${icon('time', 17)}阶段与时长<span id="studySummary"></span>${icon('down', 16)}</summary>
    <div class="study-fields">
      <label class="field">学习阶段
        <select id="studyPhase" aria-describedby="phaseInfo">${Object.entries(studyPhases)
          .map(
            ([key, [name]]) =>
              `<option value="${key}" ${goalPhase(sub) === key ? 'selected' : ''}>${name}</option>`
          )
          .join('')}</select>
      </label>
      <label class="field">今天学多久
        <select id="studyMinutes">${studyBudgets.map((m) => `<option value="${m}" ${m === minutes ? 'selected' : ''}>${m ? m + ' 分钟' : '不限时'}</option>`).join('')}</select>
      </label>
    </div>
    <p id="phaseInfo" class="muted"></p>
  </details>`
}
const scheduleParts = [
  'lecture',
  'decide',
  'practice',
  'guide',
  'model',
  'source',
  'observe',
  'derive',
  'check',
  'operate',
  'peer',
]
function validSession(plan, sub) {
  if (
    !plan ||
    !validScope(sub, plan.scope) ||
    !Number.isSafeInteger(plan.day) ||
    !studyBudgets.includes(plan.minutes) ||
    !Array.isArray(plan.steps) ||
    !plan.steps.length ||
    plan.steps.length > 12
  )
    return false
  return (
    plan.steps.every((step) => {
      const s = bySkill[step?.id]
      if (
        !s ||
        s.sub !== sub ||
        !mainline(s) ||
        !scopeContains(s.code, sub, plan.scope) ||
        !scheduleParts.includes(step.kind) ||
        !Number.isInteger(step.cost) ||
        step.cost < 1 ||
        step.cost > 30
      )
        return false
      if (step.kind === 'practice' && (!Number.isInteger(step.level) || step.level < 0 || step.level > 4))
        return false
      if (step.kind === 'source') {
        const item = pastItems[step.key]
        return !!item?.ids?.includes(s.id) && visibleExam(item, scopeTopics(sub, plan.scope))
      }
      return true
    }) && plan.steps.reduce((sum, e) => sum + e.cost, 0) <= plan.minutes
  )
}
function newSession(plan, minutes = studyBudget(), scope = currentScope()) {
  const lead = plan.find((x) => x.tier < 20) || plan[0]
  const { s, phase } = lead
  const allowed = scopeTopics(s.sub, scope)
  let free = minutes
  const steps = []
  const push = (kind, lesson, cost, extra = {}) => {
    if (
      cost > free ||
      steps.some((row) => row.kind === kind && lesson.id === row.id && row.level === extra.level)
    )
      return
    steps.push({ id: lesson.id, kind, cost, ...extra })
    free -= cost
  }
  const practice = (q) => {
    if (q && canTarget(q.s, q) && !(won(q) && stat(q).day === today()))
      push('practice', q.s, questionMinutes(q), { level: q.level })
  }
  const paper = (lesson, item) => {
    const q = item || examMatches(lesson, { scope: allowed, strict: true, limit: 1 })[0]?.item
    if (
      !q ||
      !visibleExam(q, allowed) ||
      (db.originals[q.key]?.day === today() && db.originals[q.key].correct)
    )
      return
    push('source', lesson, Math.min(15, Math.max(3, Math.ceil((q.points || 6) * 0.75))), { key: q.key })
  }
  const stage = (kind, n, cost) => {
    if (!tripDone(s, n)) push(kind, s, cost)
  }
  const risks = plan.filter((x) => x.tier <= 6)
  const coreOnly = minutes <= 10
  const fast = phase === 'term' || phase === 'final'
  const advancing = phase === 'round2'
  const verified = placementReady(s) && !s.qs.some(missed)
  if (lead.group && !lead.target) push('check', s, 2)
  if (lead.test && !lead.target && !lead.group) paper(s, lead.test)
  if (lead.rebuild) push('model', s, 3)
  if (lead.target) practice(lead.target)
  if (coreOnly || fast) {
    for (const row of risks.slice(1, 4)) {
      if (row.target && (row.target.type !== 'written' || minutes > 10)) practice(row.target)
    }
  }
  if (verified && !lead.target && !lead.group && !lead.test) {
    paper(s)
    if (!steps.length) practice(s.qs.find((q) => q.level >= 2 && !won(q)))
  }
  const firstClass = !steps.length && needsClass(s, phase)
  if (firstClass) {
    push('lecture', s, 4)
    practice(s.qs[0])
  }
  if (
    !firstClass &&
    !verified &&
    !coreOnly &&
    (phase === 'preview' || (minutes >= 30 && !advancing && !fast))
  ) {
    stage('observe', 1, 2)
    if (handsModule(s)) push('model', s, 4)
    else stage('operate', 2, 4)
    stage('derive', 4, 3)
  }
  if (!firstClass && ((!verified && evidence(s)?.decision?.day !== today()) || evidence(s)?.decision?.pick))
    push('decide', s, 1)
  if (!firstClass && !verified && !coreOnly && !fast && !advancing && !complete(s)) stage('guide', 5, 4)
  const ready = s.qs.filter((q) => !won(q))
  if (advancing && done(s) >= 2) practice(ready.find((q) => q.level >= 2))
  if (advancing && minutes >= 15) paper(s)
  if (!coreOnly) {
    for (const q of minutes < 30 ? ready.slice(0, 2) : ready) practice(q)
    if (
      minutes >= 15 &&
      !verified &&
      !complete(s) &&
      !steps.some((row) => row.kind === 'model' || row.kind === 'operate')
    ) {
      if (handsModule(s)) push('model', s, 3)
      else stage('operate', 2, 3)
    }
    if (minutes >= 30) paper(s)
  }
  if (!firstClass && (coreOnly || fast || !steps.length)) {
    for (const { s: a } of plan) {
      if (free <= 1 || steps.length >= 4) break
      if (a !== s && !placementReady(a) && evidence(a)?.decision?.day !== today()) push('decide', a, 1)
    }
    practice(s.qs.find((q) => !won(q)))
  }
  if (minutes >= 30 && phase !== 'preview') {
    const neighbor = plan.find(
      (row) => row.s !== s && (row.s.ch === s.ch || learningLinks(s).includes(row.s)) && row.tier < 20
    )
    if (neighbor) {
      if (!placementReady(neighbor.s) && evidence(neighbor.s)?.decision?.day !== today())
        push('decide', neighbor.s, 1)
      practice(neighbor.own)
      if (minutes >= 60) paper(neighbor.s)
    }
  }
  if (!steps.length) push('peer', s, 1)
  // Save only curriculum identifiers. Learned state is always read back
  // from the original exercise, experiment or source-paper record.
  const result = { day: today(), scope, minutes, steps }
  if (steps.length > 12) steps.length = 12
  return result
}
function sessionPart(step, scope = currentScope()) {
  const { id, kind, level, cost } = step,
    s = bySkill[id]
  const item = pastItems[step.key]
  const ready = evidence(s)
  const q = level === 4 ? s.transfer : s.qs[level]
  function task(title, act, done, tag) {
    // A placement can be passed after this plan was made. Keep its earlier
    // entries available, without creating fictitious completion records.
    const optional =
      !done &&
      ['lecture', 'decide', 'observe', 'operate', 'guide', 'model', 'derive'].includes(kind) &&
      placementReady(s) &&
      !s.qs.some(missed) &&
      !(kind === 'decide' && ready?.decision?.pick) &&
      !(kind === 'model' && db.hands[s.id]?.last?.finished === false)
    return { s, kind, title, act, done: !!done, optional, cost, tag, q, item }
  }
  switch (kind) {
    case 'lecture': {
      const seen = db.scratch[id]?.classDay === today()
      const practiced = !placementReady(s) && s.qs.some((item) => stat(item).day === today())
      const part = db.scratch[id]?.page
      const anchor = !seen && ['worked', 'tryIt', 'revisit'].includes(part) ? '/' + part : ''
      return task('基础讲解与例题', 'go:lesson/' + id + anchor, seen || practiced, s.name)
    }
    case 'decide':
      return task(
        '解题第一步',
        'workDecision:' + id,
        ready?.decision?.day === today() && ready.decision.pick === 0,
        s.name
      )
    case 'peer':
      return task(
        '同伴快判',
        'go:lesson/' + s.id + '/peer',
        ready?.peer?.day === today() && ready.peer.pick === modelCoaches[s.id].check.right,
        s.name
      )
    case 'practice':
      return task(
        partName(q),
        !won(q) && stat(q).mode === 'diagnostic' ? 'questionSteps:' + q.key + ':review' : 'retry:' + q.key,
        won(q) && stat(q).day === today(),
        q.level === 4 ? '隔周迁移' : s.name
      )
    case 'model':
      return task(
        handsModule(s)?.title || '动手验证',
        handsModule(s) ? 'hands:' + s.id : tripWhere(s, 2),
        handsComplete(s),
        s.name
      )
    case 'source': {
      const graded = answerLetters(item)
      const a = graded ? db.originals[item.key] : db.examWork[item.key]
      const clear = a?.day === today() && (graded ? a.correct : db.examStudy[item.key] === 2)
      return task(
        examLabel(item),
        graded ? sheetAct('one-' + item.key) : itemAct(item),
        clear,
        graded ? '原卷作答' : '写第一步，核对后自评'
      )
    }
    case 'check':
      return task(
        '重辨易错条件',
        'targetCheck:' + id,
        !topicEvidence(rangeSkills(s.sub, scope), s.sub, scope).checks.has(id),
        s.name
      )
    default: {
      const n = { observe: 1, operate: 2, derive: 4, guide: 5 }[kind]
      return task(
        ['', '观察与预测', '动手验证', '', '从条件推导', '跟做关键步骤'][n],
        tripWhere(s, n),
        tripDone(s, n),
        s.name
      )
    }
  }
}
function unchangedPlan(scope, phase, minutes) {
  return scope === currentScope() && phase === goalPhase() && minutes === studyBudget() && dayPlan()
}
function assignStudyPlan(phase = goalPhase(), minutes = studyBudget()) {
  const sub = ss()
  const dir = (db.direction[sub] = { phase })
  // Old profiles shared a permanent time limit across both subjects.
  // New choices live on today's plan, which already stores its date and subject.
  delete db.traveler.minutes
  if (minutes) dir.plan = newSession(lessonPlan(sub, currentScope(sub), { phase, minutes }), minutes)
}
function sessionAction({ kind, act }) {
  if (act.startsWith('questionSteps:')) return '拆解诊断题'
  return {
    lecture: '开始学习',
    decide: '先判第一步',
    practice: '独立做题',
    guide: '跟做例题',
    model: '动手验证',
    source: '挑战真题',
    observe: '观察现场',
    derive: '推导原理',
    check: '辨清条件',
    operate: '动手验证',
    peer: '判断对错',
  }[kind]
}
function dayPlan() {
  const plan = db.direction[ss()]?.plan
  if (
    !plan ||
    plan.day !== today() ||
    plan.scope !== currentScope() ||
    plan.minutes !== studyBudget() ||
    !validSession(plan, ss())
  )
    return null
  return sessionProgress(plan)
}
function sessionProgress(plan) {
  const available = plan.steps.map((step) => sessionPart(step, plan.scope))
  const rows = available.filter((row) => !row.optional)
  if (!rows.length) return null
  return {
    rows,
    optional: available.filter((row) => row.optional),
    done: rows.filter((r) => r.done).length,
    next: rows.find((r) => !r.done),
    total: rows.reduce((n, r) => n + r.cost, 0),
  }
}
function planLink() {
  if (!studyBudget()) return ''
  const now = dayPlan()
  return btn(
    icon('time', 15) + '本次安排' + (now ? '　' + now.done + ' / ' + now.rows.length : ''),
    'dayPlan',
    'text open-today'
  )
}
handlers.dayPlan = () => {
  if (!studyBudget()) return handlers.range()
  if (!dayPlan()) {
    assignStudyPlan()
    save()
  }
  const now = dayPlan()
  if (!now) return
  const { rows, done, total, next, optional } = now
  pop(
    '本次安排',
    `<div class="session-list">
    <small>${studyPhases[goalPhase()][0]}　·　约 ${total} 分钟　·　${done} / ${rows.length} 项</small>
    <h3>${esc(next ? next.s.name : '本次安排已完成')}</h3>
    <p>${esc(next ? sessionReason(next) : '可以先休息，间隔几天再做有助于记牢。')}</p>
    ${rows.map((row, i) => btn(`<i>${row.done ? icon('check', 17) : i + 1}</i><span><b>${esc(row.title)}</b><small>${esc(row.tag)}</small></span><small>${row.done ? '已完成' : row.cost + ' 分钟'}</small>${icon('right', 14)}`, row.act, 'part-line' + (row === next ? ' current' : '') + (row.done ? ' done' : ''))).join('')}
    ${optional.length ? '<details><summary>两题已验证，可跳过 ' + optional.length + ' 项</summary>' + optional.map((row) => btn(esc(row.title) + ' · ' + esc(row.s.name), row.act, 'text')).join('') + '</details>' : ''}
    <p class="muted">可以按自己的节奏挑着做。完成情况随作答更新，未完成的草稿保留在学习记录里。</p>
    <div class="actions">${next ? action('继续学习', next.act) : btn('回到学习台', 'go:home', 'btn primary')}${btn('调整学习路线', 'range', 'text')}</div>
    </div>`
  )
}
handlers.workDecision = (id) => {
  if (!Object.hasOwn(modelDecisions, id)) return
  const d = db.drills[id]
  if (d && (d.pos === d.ids.length || d.pick != null)) return handlers.newDecision(id)
  jump(decisionRoute(id))
}
function sessionCue(s) {
  if (!studyBudget()) return ''
  const plan = dayPlan()
  if (!plan?.rows.some((row) => row.s === s)) return ''
  const next = plan.next
  const text = next
    ? `本次安排 ${plan.done} / ${plan.rows.length}　·　${esc(next.title)}`
    : `本次安排 ${plan.done} / ${plan.rows.length}　·　已完成`
  return `<div class="session-cue">${btn(icon('time', 16) + text + icon('right', 14), 'dayPlan', 'text')}</div>`
}
// The session stores identifiers, not a diagnosis. Use the latest attempt,
// so an old error never follows a student who has already repaired it.
function sessionReason(row) {
  const { s, kind, title, q, item } = row
  if (kind === 'lecture') return notes[s.id].classroom.headline
  if (kind === 'practice') {
    const a = stat(q)
    const goal = '「' + title + '」'
    if (a.mode === 'diagnostic' && !won(q))
      return '入岛诊断时' + (a.obstacle?.skip ? '跳过了' : '没答对') + goal + '，这次先写清题目给了什么。'
    if (missed(q)) {
      const note = {
        审题遗漏: '圈出限制条件，再写所求量。',
        知识遗忘: '先试着默写规律，再判断能否使用。',
        选错方法: '先看条件符合哪种模型。',
        条件判断: '列出规律生效的条件，逐条对照题干。',
        计算或单位: '列式后先统一单位，再代数值。',
        表达不全: '把依据、中间量和结论分开写。',
      }
      return (
        goal +
        '答错过 ' +
        a.miss +
        ' 次，' +
        (Object.hasOwn(note, a.error) ? note[a.error] : '先说出第一步的依据再动笔。')
      )
    }
    if (a.help && !won(q)) return '上次练' + goal + '时用过提示，这次先独立试一遍。'
    if (q.level === 4 && !a.attempts) return '初练已满一周，换个情境检验能否独立解决' + goal + '。'
    if (due(q)) return goal + '到了回顾日，先合上笔记试一遍。'
    if (db.star[q.key]) return '你收藏过' + goal + '，现在试着独立解一遍。'
    return (
      (done(s) ? '本关已独立完成 ' + done(s) + ' 题，接着练' : '从题干中找出已知条件，先练') + goal + '。'
    )
  }
  if (kind === 'model' || kind === 'operate') {
    const knot = s.qs.find((a) => missed(a) && stat(a).miss >= 2)
    if (knot) return '「' + partName(knot) + '」反复出错，先在图上试试改变一个条件会怎样。'
    return '先预测结果，再动手做「' + title + '」，看看哪条证据能验证你的想法。'
  }
  if (kind === 'source') {
    const a = db.originals[item.key]
    if (a && !a.correct) return '上次「' + title + '」没通过，先独立重做再核对条件。'
    return '用「' + title + '」试试能否从一段新材料里认出本关的模型。'
  }
  if (kind === 'decide') {
    const decision = evidence(s)?.decision
    if (decision && decision.pick !== 0) return '上次选错了起手方法，先比较各个方法的适用条件。'
    const old = s.qs.find(missed)
    if (old) return '上次没答对「' + partName(old) + '」，先不计算，判断该从哪里入手。'
    const rank = topicStats[s.id]
    if (!done(s) && rank?.hits > 0)
      return '近五年 ' + rank.total + ' 份样卷中有 ' + rank.hits + ' 份涉及本关。先找出决定解法的条件。'
    return done(s)
      ? '本关已独立完成 ' + done(s) + ' 题，换个情境再选一次方法。'
      : '读完题干先选第一步，看看哪些条件决定了解法。'
  }
  return (
    {
      check: '上次容易混淆的条件还没订正，先比较两种说法的差别。',
      observe: '带着开场问题看图，试着分清哪些量改变，哪些量不变。',
      derive: '从已知条件出发，试着把图里的关系写成式子。',
      guide: '跟做关键一步，再独立完成一道同类题。',
      peer: '检查同伴的说法，试着指出依据或找出反例。',
    }[kind] || studyPhases[goalPhase()][1]
  )
}

// Follow a short plan only after finishing one of its own steps. Free
// exploration in the same chapter still follows the normal quest sequence.
function plannedFollowup(s, q) {
  if (!studyBudget()) return null
  const plan = dayPlan()
  const current = plan?.rows.find(
    (r) => r.s === s && r.done && (q ? r.kind === 'practice' && r.q === q : r.kind === 'decide')
  )
  if (!current) return null
  const next = plan.next
  if (!next)
    return {
      note: '本次安排已完成。可以回顾今天的记录，也可以继续本关。',
      label: '查看本次安排',
      act: 'dayPlan',
    }
  const recheck = next.kind === 'decide' && evidence(next.s)?.decision?.pick
  return {
    note: recheck
      ? '刚才这道题会做了。回到选错的第一步，确认自己能辨清条件。'
      : '本次安排 ' +
        plan.done +
        ' / ' +
        plan.rows.length +
        '　·　接下来练「' +
        next.title +
        '」，约 ' +
        next.cost +
        ' 分钟。',
    label: recheck
      ? '再判第一步'
      : next.kind === 'model'
        ? '动手验证'
        : next.kind === 'practice'
          ? '下一题'
          : '继续本次安排',
    act: next.act,
  }
}
