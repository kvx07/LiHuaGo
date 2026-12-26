'use strict'
// A later model borrows a method taught earlier. These edges guide an
// introduction within a chapter; they never lock content or cross a boundary.
const lessonBefore = Object.freeze({
  'P01-2': 'P01-1',
  'P02-2': 'P02-1',
  'P02-3': 'P02-1',
  'P03-3': 'P03-1',
  'P04-2': 'P04-1',
  'P04-3': 'P04-1',
  'P04-4': 'P04-2',
  'P05-2': 'P05-1',
  'P05-3': 'P05-2',
  'P06-2': 'P06-1',
  'P07-2': 'P07-1',
  'P08-3': 'P08-2',
  'P08-4': 'P08-2',
  'P09-3': 'P09-2',
  'P10-2': 'P10-1',
  'P10-3': 'P10-1',
  'P11-3': 'P11-2',
  'P12-3': 'P12-2',
  'P14-2': 'P14-1',
  'P14-3': 'P14-2',
  'P15-2': 'P15-1',
  'P16-2': 'P16-1',
  'P16-3': 'P16-1',
  'P18-3': 'P18-2',
  'P19-2': 'P19-1',
  'P19-3': 'P19-1',
  'P20-2': 'P20-1',
  'P21-2': 'P21-1',
  'P22-2': 'P22-1',
  'P24-2': 'P24-1',
  'P25-2': 'P25-1',
  'P27-2': 'P27-1',
  'C01-2': 'C01-1',
  'C01-3': 'C01-2',
  'C02-4': 'C02-3',
  'C02-5': 'C02-3',
  'C03-2': 'C03-1',
  'C04-2': 'C04-1',
  'C04-3': 'C04-2',
  'C05-3': 'C05-2',
  'C07-2': 'C07-1',
  'C07-3': 'C07-2',
  'C09-2': 'C09-1',
  'C09-3': 'C09-1',
  'C10-2': 'C10-1',
  'C10-3': 'C10-2',
  'C10-4': 'C10-2',
  'C11-2': 'C11-1',
  'C11-3': 'C11-2',
  'C11-4': 'C11-3',
  'C11-5': 'C11-1',
  'C12-2': 'C12-1',
  'C12-3': 'C12-1',
  'C12-4': 'C12-1',
  'C13-2': 'C13-1',
  'C14-3': 'C14-1',
  'C15-2': 'C15-1',
  'C15-3': 'C15-2',
  'C15-4': 'C15-2',
  'C15-5': 'C15-1',
  'C16-2': 'C16-1',
  'C17-2': 'C17-1',
  'C17-3': 'C17-1',
  'C18-2': 'C18-1',
  'C18-3': 'C18-2',
  'C18-4': 'C18-2',
  'C18-5': 'C18-4',
  'C20-2': 'C20-1',
})
function diagnosisOpen(s) {
  return s.qs.some((q) => stat(q).mode === 'diagnostic' && (missed(q) || stat(q).help))
}
function visibleExam(it, ids) {
  return it.ids.length > 0 && it.ids.every((id) => ids.has(id))
}
function foundations(s) {
  let parent = bySkill[lessonBefore[s.id]],
    depth = 0,
    first
  while (parent && !basicsReady(parent)) {
    first = parent
    depth++
    parent = bySkill[lessonBefore[parent.id]]
  }
  return { depth, first }
}
function topicEvidence(list, sub = ss(), scope) {
  const ids = new Set(list.map((s) => s.id))
  const checks = new Map()
  if (sub === ss())
    for (const entry of pendingChecks()) {
      if (!entry.s || !ids.has(entry.s.id)) continue
      if (scope && entry.leaf && !scopeContains(entry.leaf.through, sub, scope)) continue
      const old = checks.get(entry.s.id)
      if (!old || old.day < entry.day) checks.set(entry.s.id, entry)
    }
  // A composite question is evidence about the main method only. Do not mark
  // all the secondary tags as failed, or recommend an out-of-scope paper.
  const mistakes = new Map()
  for (const item of originalErrors(sub))
    if (visibleExam(item, ids) && !mistakes.has(item.ids[0])) mistakes.set(item.ids[0], item)
  return { checks, mistakes }
}
function lessonPlan(
  sub = ss(),
  scope = currentScope(sub),
  { phase = goalPhase(sub), minutes = studyBudget(sub) } = {}
) {
  const list = rangeSkills(sub, scope)
  const ids = new Set(list.map((s) => s.id))
  const context = planFactors(sub, ids, phase, minutes)
  const selected = schoolFocus(sub, scope)
  const { checks, mistakes } = topicEvidence(list, sub, scope)
  // Both the classroom and the older exercise runner use this history.
  // A free visit beyond the chosen range must not move the school cursor.
  const recent = db.history.find(
    ([key, , , , mode]) => (mode === 'lesson' || mode === 'mission') && ids.has(questions[key]?.s.id)
  )
  const last = (recent && questions[recent[0]].s) || bySkill[db.last[sub]]
  const lastPassed =
    last &&
    ids.has(last.id) &&
    (complete(last) || (placementReady(last) && tripDone(last, 7) && !exerciseGap(last)))
  const following = lastPassed && ['school', 'preview'].includes(phase) ? list[list.indexOf(last) + 1] : null
  const trail = firstTrail[sub].split(' ')
  const start =
    scope === 'first' &&
    !list.some((s) => s.qs.some((q) => stat(q).attempts)) &&
    !checks.size &&
    !mistakes.size
  const now = today()
  const entries = list.map((s) => {
    const direct = s.code === selected
    const finished = complete(s)
    const { first: related, depth } = foundations(s)
    const needs = !!related && !done(s)
    const transfer = s.transfer && firstSeen(s) + 7 <= now ? s.transfer : null
    const tried = [...s.qs, ...(transfer ? [transfer] : [])].filter((q) => stat(q).attempts)
    const missedHere = tried.filter((q) => !won(q) && missed(q) && stat(q).mode !== 'diagnostic')
    const recall = tried.filter((q) => !won(q) && stat(q).help)
    const diagnosis = diagnosisOpen(s)
    const group = checks.get(s.id)
    const test = mistakes.get(s.id)
    const dueCount = tried.filter(due).length
    const activity = tried.some((q) => stat(q).mode !== 'diagnostic')
    const when = Math.max(-1, ...tried.map((q) => stat(q).day))
    const rank = topicStats[s.id]
    const model = (tier, badge, detail, extra = {}) => ({
      s,
      tier,
      badge,
      detail,
      direct,
      finished,
      diagnosis,
      group,
      test,
      rank,
      when,
      dueCount,
      needs: needs ? related : null,
      steps: needs ? depth : 0,
      ...extra,
    })
    if (missedHere.length) {
      const target = missedHere
        .slice()
        .sort((a, b) => Number(due(b)) - Number(due(a)) || a.level - b.level)[0]
      const note = stat(target).error
      const count = missedHere.length
      return model(
        due(target) ? 0 : 1,
        due(target) ? '错题已到期' : '订正错题',
        `本关还有 ${count} 道错题。${note ? '你上次标记了「' + note + '」。' : ''}先试着独立重做第 ${target.level + 1} 题。`,
        { target }
      )
    }
    if (recall.length)
      return model(
        2,
        '试着不用提示',
        `第 ${recall[0].level + 1} 题上次用过提示。合上解析，自己从题目条件推到第一步。`,
        { target: recall[0] }
      )
    if (diagnosis) {
      const target = s.qs.find((q) => stat(q).mode === 'diagnostic' && !won(q))
      return model(
        3,
        '诊断建议补练',
        `入岛诊断中，你${stat(target).obstacle?.skip ? '跳过了' : '没有答对'}「${partName(target)}」。${learningHints(target)[0]}`,
        { target }
      )
    }
    if (group)
      return model(4, '再辨易错条件', `你在「${group.kind}」中有一个判断需要复核。先找出结论成立的条件。`)
    if (test)
      return model(
        4,
        '从真题补基础',
        `你做错的${examLabel(test)}主要考查这一模型。学完后回到原题，检验能否独立作答。`
      )
    if (transfer && due(transfer) && !stat(transfer).attempts)
      return model(5, '隔周迁移', '距初练已满一周，换个情境检验你能否自己选出方法。', {
        target: transfer,
        transfer: true,
      })
    if (db.seen[s.id] === 1)
      return model(5, '再想一次原理', '你上次选择了再回忆。先试着说出公式的适用条件，再看例题。', {
        recall: true,
      })
    if (dueCount) {
      const target = tried.filter(due).sort((a, b) => stat(a).due - stat(b).due || a.level - b.level)[0]
      return model(
        6,
        '间隔复习',
        `上次答对的第 ${target.level + 1} 题到了复习日。先不看原解，重新写出第一步。`,
        { target, review: true }
      )
    }
    if (finished)
      return mastered(s)
        ? model(21, '迁移题已通过', '隔周换一个情境，你仍能独立解答。')
        : model(20, '本关已通过', '四道分阶题已独立答对，可以按日程巩固。')
    if (placementReady(s) && tripDone(s, 7) && !exerciseGap(s))
      return model(19, '选练', '两题验证和真题变式都已通过。剩余分阶题可以按需练习。', { optional: true })
    if (activity && s === last && (!selected || direct))
      return model(
        6,
        '继续本关',
        `已独立完成 ${done(s)} 道。接下来试一试第 ${s.qs.findIndex((q) => !won(q)) + 1} 题。`
      )
    if (following === s && !needs && (!selected || direct))
      return model(
        direct ? 7 : 11,
        last.ch === s.ch ? '本章下一课' : '下一章',
        `接着「${last.name}」往下学。`
      )
    if (direct) {
      if (needs)
        return model(9, '本章进阶', `这一关会用到「${related.name}」的知识。可以先做那一关的基础题。`)
      if (activity) return model(7, '继续本章', `这一关已独立完成 ${done(s)} 道。可以接着练余下的题。`)
      return model(
        8,
        '跟上课堂进度',
        `你选了「${s.ch.title}」。${rank?.hits ? '在本章可以先学的内容中，优先安排高考常考的解法。' : '先用基础题理解这一章的概念。'}`
      )
    }
    if (activity) return model(10, '继续练习', `本关已独立完成 ${done(s)} 道。先做没通过的题，检查解题步骤。`)
    if (start && trail.includes(s.id))
      return model(11, '入门路线', '先练基础判断和读图，再逐步过渡到计算题。', { order: trail.indexOf(s.id) })
    if (!needs && last?.ch === s.ch && ids.has(last.id) && s !== last)
      return model(12, '同章巩固', `你刚练过同一章的「${last.name}」。换一个问题试试。`)
    if (needs) return model(14, '进阶应用', `先看「${related.name}」会更容易理解这一关。`)
    return model(
      13,
      s.priority === 1 ? '高考常考' : '打好基础',
      rank?.hits
        ? '在可选的基础关中，综合参考近五年样本卷的出现次数、分值和题目难度。'
        : '从本章的概念和基本方法开始。'
    )
  })
  for (const row of entries) personalizePlan(row, context)
  entries.sort(
    (a, b) =>
      a.tier - b.tier ||
      Number(b.direct) - Number(a.direct) ||
      (a.order ?? 0) - (b.order ?? 0) ||
      b.dueCount - a.dueCount ||
      a.steps - b.steps ||
      b.gain - a.gain ||
      b.when - a.when ||
      byFocus(a.s, b.s) ||
      a.s.id.localeCompare(b.s.id)
  )
  // Keep space for a new class beside older errors so a change of progress
  // has an immediate visible effect even with a long correction list.
  if (selected) {
    const idx = entries.findIndex((e) => e.direct && !e.finished)
    if (idx > 1) entries.splice(1, 0, ...entries.splice(idx, 1))
  }
  return entries
}
function recommended() {
  return lessonPlan().map((row) => row.s)
}
function routePreview(plan = lessonPlan()) {
  const remaining = plan.filter((row) => row.tier < 20)
  return (remaining.length ? remaining : plan).slice(0, 4).map((row) => row.s)
}
function whyLesson(id) {
  const tip = lessonPlan().find((row) => row.s.id === id)
  if (!tip) return
  const { rank, s } = tip
  const sample = rank?.hits
    ? `
     <div class="model-stat">
       <b>${rank.hits} / ${rank.total} 份</b>
       <span>近五年样本卷涉及本考点，主考点平均每卷 ${rank.average.toFixed(1)} 分</span>
       <progress value="${rank.hits}" max="${rank.total}" aria-label="出现此考点的样本卷比例"></progress>
     </div>
     <details class="route-notes">
       <summary>考频怎样影响顺序？${icon('down', 15)}</summary>
       <p>先看你选的章节、最近的错题和用过的提示。学习情况相近时，再比较真题数据。综合题只把分值计入主考点，其他相关考点只计出现次数。</p>
       <p>样本中出现的比例占 50 分，每卷平均分值占 35 分（平均 8 分及以上得满分），容易上手的程度占 15 分。这个指标只用于安排练习顺序。</p>
       ${btn('查看对应试卷' + icon('right', 15), 'go:exams/' + ss() + '/' + s.id, 'text')}
     </details>`
    : ''
  pop(
    '为什么推荐这一关',
    `<div class="plan-why">
     <div class="why-heading">${pixelArt(s.code, 41)}<div><small>${esc(tip.badge)} · ${done(s)} / 4 已通过</small><h3>${esc(s.name)}</h3></div></div>
     <p>${esc(tip.detail)}</p>
     <small>${esc(studyOffer(tip))}。时间按题型和最近的独立作答估算，可随时保存进度。</small>
     ${tip.needs ? btn(icon('book', 16) + '先看「' + esc(tip.needs.name) + '」', 'go:lesson/' + tip.needs.id, 'text') : ''}
     ${abilityButton(s)}${sample}
     <div class="why-range">
       <small>学习范围</small>
       ${btn(esc(rangeName(ss(), currentScope())) + icon('down', 15), 'range', 'text')}
     </div>
     <div class="actions">${action(nextStudy(tip).label, nextStudy(tip).act)}${nextStudy(tip).act === 'go:lesson/' + s.id ? '' : btn('看讲解', 'go:lesson/' + s.id, 'btn')}</div>
     </div>`
  )
}
handlers.routeWhy = whyLesson
// A route chooser, available without a forced walkthrough or additional storage.
handlers.tour = () => {
  const sub = ss(),
    studied = hasStudied(),
    remaining = correctionCount(),
    target = lessonPlan()[0]
  const paths = [
    ['map', '跟着学校学新课', '选教材和章节。只复习这一章时，勾选“只练本章”。', 'range'],
    [
      'compass',
      studied ? '检查还有哪一步没懂' : '不知道从哪一关开始',
      '做 6 道诊断题。没学过的可以跳过，结果不换算成考试分数。',
      'diag',
    ],
    [
      'pencil',
      studied ? '想用几分钟巩固' : '想先学一个例题',
      studied
        ? '今日短练可以选 3、6 或 10 题，优先复习到期内容。'
        : '从「' + target.s.name + '」开始。先读讲解，看一道例题，再试着自己做。',
      studied ? 'go:log/' + sub + '/daily' : 'go:lesson/' + target.s.id,
    ],
    ['calendar', '周测前做一组题', '按已学范围组卷。可以逐题核对，也可以整卷做完再看解析。', 'config:stage'],
    remaining
      ? [
          'idea',
          '弄懂上次的错题',
          '还有 ' + remaining + ' 项待订正。先找出看漏的条件，再独立重做。',
          'corrections',
        ]
      : [
          'book',
          '想查一个知识点',
          '到知识手册搜关键词，读完讲解后合上页面试答一道题。',
          'go:handbook/' + sub,
        ],
  ]
  pop(
    '今天想学什么？',
    `<div class="guide-start">
       <div class="guide-range">${waymark('home', 23)}
       <span>${subjects[sub]} · ${esc(rangeName(sub, currentScope()))}</span></div>
       ${paths.map(([sprite, title, desc, act]) => btn(`${pixelArt(sprite, 36)}<span><b>${esc(title)}</b><small>${esc(desc)}</small></span>${icon('right', 16)}`, act, 'guide-choice')).join('')}
       <details class="trip-tour">
        <summary>${icon('map', 17)}探索、专注、冲刺怎么选？${icon('down', 15)}</summary>
        ${Object.entries(tripModes)
          .map(([k, [name, desc, svg]]) => `<p><b>${icon(svg, 16)} ${name}</b>　${desc}</p>`)
          .join('')}
        <p>从课程就能直接看讲解。想动手探索，在学习台下方进入海岛。三种模式共用进度，练习中可以在右上角切换。</p>
        <div class="actions">${action('进入海岛', 'go:world/' + sub)}${btn('重看序章', 'go:arrival', 'text')}</div></details>
       <p>进度按学科保存在这个浏览器。换设备前，请先到学习设置导出进度。</p>
       </div>`
  )
}
