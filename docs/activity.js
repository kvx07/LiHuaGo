'use strict'
// The rolling register holds only aggregate counts. Primary exercises already
// have a dated log, so they are read directly and never mirrored here.
const activityTypes = {
  exercise: ['分阶与组卷', '独立答对', 'pencil'],
  decision: ['思路与判断', '答对', 'idea'],
  hands: ['动手建模', '通过', 'compass'],
  mission: ['探索任务', '独立完成', 'compass'],
  sheet: ['原卷选择题', '完全答对', 'pencil'],
  guide: ['手册自测', '答对', 'book'],
  probe: ['条件判断与灯塔', '答对', 'beacon'],
  pair: ['真题对读', '答对', 'chart'],
  scenario: ['跨章综合小问', '独立满分', 'map'],
  check: ['错题辨析', '答对', 'idea'],
  lab: ['实验追问', '答对', 'flask'],
  recall: ['口述回忆', '自评想起', 'compass'],
}
function validActivity(records) {
  if (records === undefined) return true
  if (!records || typeof records !== 'object' || Array.isArray(records)) return false
  return Object.entries(records).every(([id, row]) => {
    const match = /^([PC])(\d{1,7})-([a-z]+)$/.exec(id)
    return (
      match &&
      match[3] !== 'exercise' &&
      Object.hasOwn(activityTypes, match[3]) &&
      Array.isArray(row) &&
      row.length === 2 &&
      row.every((v) => Number.isSafeInteger(v) && v >= 0) &&
      row[0] > 0 &&
      row[0] <= 1e7 &&
      row[0] >= row[1]
    )
  })
}
function legacyDay(type, sub, day, records = db) {
  let total = 0,
    ok = 0
  // Older versions have no attempt log for these activities. Use the known
  // retained submissions and the last recorded choice where available.
  if (type === 'sheet') {
    for (const r of Object.values(records.sheetLog))
      if (r.day === day && r.sub === sub) {
        total += r.keys.length
        ok += countSheet(r).right
      }
  } else if (type === 'guide') {
    for (const [id, r] of Object.entries(records.guideLog))
      if (id[0] === sub && r.day === day && r.tries && handbook[id]) {
        total++
        ok += Number(handbook[id].task.key === r.pick)
      }
  }
  return [total, ok]
}
function logStudy(kind, correct, count = 1, sub = ss()) {
  const day = today(),
    id = sub + day + '-' + kind
  const entry = db.activity[id]
  if (!entry) {
    for (const key of Object.keys(db.activity))
      if (+key.slice(1, key.indexOf('-')) < day - 34) delete db.activity[key]
  }
  const [n, hits] = entry || legacyDay(kind, sub, day)
  db.activity[id] = [n + count, hits + Number(correct)]
}
function activitySummary(sub = ss(), days = 7) {
  const now = today()
  const rows = Array.from({ length: days }, (_, i) => ({
    day: now - days + 1 + i,
    total: 0,
    voice: 0,
    kinds: {},
  }))
  const at = (day) => rows[day - now + days - 1]
  function add(day, kind, n, good) {
    const row = at(day)
    if (!row || !n) return
    const v = (row.kinds[kind] ??= [0, 0])
    v[0] += n
    v[1] += good
    if (kind === 'recall') row.voice += n
    else row.total += n
  }
  for (const [key, day, independent] of db.history)
    if (key[0] === sub) add(day, 'exercise', 1, +!!independent)
  for (const [id, [n, ok]] of Object.entries(db.activity)) {
    if (id[0] !== sub) continue
    const [d, type] = id.slice(1).split('-')
    add(+d, type, n, ok)
  }
  for (const r of Object.values(db.sheetLog))
    if (r.sub === sub && !db.activity[sub + r.day + '-sheet'] && at(r.day))
      add(r.day, 'sheet', r.keys.length, countSheet(r).right)
  for (const [id, r] of Object.entries(db.guideLog))
    if (id[0] === sub && r.tries && handbook[id] && at(r.day) && !db.activity[sub + r.day + '-guide'])
      add(r.day, 'guide', 1, Number(handbook[id].task.key === r.pick))
  return rows
}
function correctionGroups() {
  const other = pendingChecks()
  return [
    ['pencil', '分阶与组卷', subQuestions().filter(missed).length, 'go:errors/open/' + ss()],
    ['idea', '易混判断', other.length, 'go:errors/checks/' + ss()],
    ['chart', '原卷选择题', originalErrors().length, sheetAct('errors')],
  ].filter((row) => row[2])
}
function correctionCount(list = correctionGroups()) {
  return list.reduce((n, row) => n + row[2], 0)
}
function activeStudy() {
  const sub = ss(),
    run = currentRun(),
    trip = db.treks[sub],
    r = db.recitals[sub],
    tasks = []
  const topics = scopeTopics(sub)
  const offer = (art, kind, name, desc, act, when, button = '继续', fits = true) => {
    tasks.push({
      art,
      kind,
      name,
      desc,
      act,
      when: Number.isSafeInteger(when) ? when : 0,
      button,
      within: !db.scope[sub] || fits,
    })
  }
  const progress = (n, m) => '已作答 ' + n + ' / ' + m + ' 题'
  const story = episodeActive(sub)
  if (story)
    offer(
      'map',
      '综合任务',
      story.name,
      story.desc,
      story.act,
      story.when,
      '继续任务',
      story.within !== false
    )
  for (const [id, row] of Object.entries(db.scratch)) {
    const s = bySkill[id]
    if (!row.touched || !row.reading || !s || s.sub !== sub) continue
    // A fully revealed derivation is a reading preference, not homework.
    // Keep its position for the next visit, including for older saves.
    if (row.reading === 'insight' && row.step === notes[id]?.steps.length) continue
    // A student may go straight from the open example editor into a set.
    // Keep the draft and its cursor in the lesson, but let subsequent work
    // on the same topic take precedence. A newer draft still resumes.
    if (
      (row.reading === 'worked' || row.reading === 'insight') &&
      tripSaved(s)?.visited >= row.touched &&
      (complete(s) || placementReady(s) || flowResume(s))
    )
      continue
    if (row.reading === 'class') {
      if (complete(s) || placementReady(s) || flowResume(s) || currentRun() || dayPlan()) continue
      const exercise = row.page === 'practice'
      const revisit = row.page === 'revisit'
      offer(
        s.code,
        '课堂',
        s.name,
        exercise
          ? '随堂题已答对，可以独立做题了。'
          : revisit
            ? '再看一遍「' + notes[id].classroom.quiz[4] + '」，然后重试随堂题。'
            : row.page === 'worked'
              ? '接着看例题的解题步骤。'
              : '换一个条件，试试能不能自己判断。',
        exercise ? 'learn:' + id : 'go:lesson/' + id + '/' + row.page,
        row.touched,
        exercise ? '开始练习' : revisit ? '回看讲解' : row.page === 'worked' ? '继续看例题' : '试一试',
        topics.has(id)
      )
      tasks.at(-1).practice = exercise
      tasks.at(-1).hide = 'shelveDraft:scratch:' + id
      continue
    }
    const summary = {
      worked: '例题的第一步',
      recall: '遮住讲解的自测',
      insight: '图解第 ' + row.step + ' 步',
    }[row.reading]
    if (!summary) continue
    offer(
      s.code,
      '课程讲解',
      s.name,
      summary + '已保存，可接着读。',
      'go:lesson/' + id + '/' + row.reading,
      row.touched,
      '继续讲解',
      topics.has(id)
    )
    tasks.at(-1).hide = 'shelveDraft:scratch:' + id
  }
  for (const [id, row] of Object.entries(db.hands)) {
    const s = bySkill[id]
    if (!row.touched || !s || s.sub !== sub || !handsModule(s)) continue
    offer(
      s.code,
      '动手建模',
      s.name,
      handsModule(s).title + '，上次的操作已保留。',
      'hands:' + id,
      row.touched,
      '继续操作',
      topics.has(id)
    )
    tasks.at(-1).hide = 'shelveDraft:hands:' + id
  }
  const sprint = db.drills[drillKey(sub)]
  if (sprint && sprint.pos < sprint.ids.length && (sprint.pos || sprint.pick != null)) {
    offer(
      'idea',
      '解题第一步',
      bySkill[sprint.ids[sprint.pos]].name,
      '已判断 ' +
        (sprint.pos + Number(sprint.pick != null)) +
        ' / ' +
        sprint.ids.length +
        ' 个情境，接着辨认解法。',
      'go:exams/' + sub + '/first',
      sprint.when,
      '继续专项',
      sprint.ids.every((id) => topics.has(id))
    )
  }
  if (run) {
    const n = run.deferred ? paperOverview(run).answered : Object.keys(run.results).length
    const mark = freezeRun(run)
    const done = !mark && !run.deferred && n === run.keys.length
    const key = run.keys[run.index]
    const draft = !run.results[key] && String(run.draft?.[key] ?? '').trim()
    const position = '第 ' + (run.index + 1) + ' 题'
    const prompt = draft
      ? position + '有未提交的答案'
      : run.results[key]
        ? '回看' + position
        : '从' + position + '继续'
    offer(
      'pencil',
      modeNames[run.mode] || '训练',
      run.name,
      mark
        ? '已交卷，纸笔题还需要逐项自评。'
        : done
          ? '本组已答完，查看结果后完成本次训练。'
          : !n && !draft && !run.index
            ? '从第 1 题开始，共 ' + run.keys.length + ' 题。'
            : (n ? progress(n, run.keys.length) : '共 ' + run.keys.length + ' 题') + '，' + prompt + '。',
      'resume',
      run.touched || run.start,
      mark ? '继续自评' : done ? '回到答题页' : '继续训练',
      run.keys.every((k) => topics.has(questions[k]?.s.id))
    )
    tasks.at(-1).practice = true
  }
  for (const [id, voyage] of Object.entries(db.voyages)) {
    const s = bySkill[id],
      mission = islandMissions[id]
    if (!s || !mission || s.sub !== sub || !voyage.stage || !voyage.visited || voyage.shelved) continue
    const cleared = tripCleared(s)
    const place = voyage.stage,
      key = place === 7 ? voyage.paper?.key : undefined
    const record = tripTask(s, place, voyage.spot, key)
    const pending = flowResume(s)
    const check = placementStatus(s)
    // Count work left in the set actually started. A suggested challenge
    // or an optional island visit is never a new unfinished assignment.
    const openPaper =
      (place === 7 || (place === 6 && (complete(s) || placementReady(s)))) &&
      voyage.paper?.started &&
      !paperDone(s, voyage.paper.key)
    if (!pending && !openPaper) {
      if (place === 7 && (voyage.passedPaper || complete(s) || placementReady(s))) continue
      if (place === 6 && (complete(s) || (check?.passed && !exerciseGap(s)))) continue
      if (cleared.length === 7 || (complete(s) && voyage.passedPaper)) continue
    }
    // An accidental look at a map should not replace an existing study plan.
    if (!pending && !cleared.length && !voyage.controls && !record?.tries && !check) continue
    const n = pending?.stage || (openPaper ? 7 : tripNext(s))
    offer(
      s.code,
      n === 6 ? (check && !check.passed ? '两题验证' : '独立训练') : n === 7 ? '真题挑战' : '海岛探索',
      s.name,
      pending
        ? (pending.stage === 7
            ? pending.spot
              ? '变式迁移'
              : '关键一步'
            : tripSteps[n] + ' · 第 ' + (pending.spot + 1) + ' 题') + '，已保留作答进度。'
        : n === 6 && check && !check.passed
          ? '已独立答对 ' +
            check.flags.filter((f) => f === 1).length +
            ' / 2 题，接着做' +
            (check.target ? '模型变式。' : '基础判断。')
          : openPaper
            ? paperPart(s, voyage.paper.key) === 1
              ? '第一道改编题已通过，接着做第二题。'
              : '回到上次的真题材料，继续做第一道改编题。'
            : n === 7 && check?.passed && !voyage.passedPaper
              ? '两题独立通过，换道真题检验思路。'
              : n === 6
                ? '已独立完成 ' +
                  done(s) +
                  ' / ' +
                  s.qs.length +
                  ' 题，接着练「' +
                  partName(s.qs.find((q) => !won(q)) || s.transfer || s.qs[0]) +
                  '」。'
                : n === 7
                  ? '试着把这一课的方法用到真题中。'
                  : mission.title + ' · ' + tripSteps[n] + '，已完成 ' + cleared.length + ' / 7 步。',
      'go:' + (pending ? flowTaskPath(pending) : tripRoute(s, n)),
      voyage.visited,
      pending
        ? '回到本题'
        : openPaper
          ? '继续挑战'
          : n === 6
            ? '继续练习'
            : n === 7
              ? '真题挑战'
              : '继续学习',
      topics.has(id)
    )
    tasks.at(-1).voyage = id
    tasks.at(-1).practice = n >= 6 && (!!pending || place >= 6)
    tasks.at(-1).hide = 'shelveTrip:' + id
    tasks.at(-1).draft = !!pending
  }
  if (r)
    offer(
      'book',
      '手册自测',
      r.title,
      progress(r.picks.length, r.keys.length) + '，上次的选项顺序和演算已保留。',
      'go:recite/' + sub,
      r.when || r.start,
      '继续自测',
      r.keys.every((k) => scopeContains(handbook[k]?.through))
    )
  for (const item of unfinishedOriginals(sub)) {
    const work = db.examWork[item.key]
    offer(
      'chart',
      '真题研读',
      examLabel(item),
      bySkill[item.ids[0]].name +
        (work.walk !== undefined
          ? ' · 已保存读图位置，继续核对推导。'
          : ' · 第一步已保存，继续写或对照解题思路。'),
      itemAct(item),
      draftTime(work),
      '继续研读',
      visibleExam(item, topics)
    )
  }
  for (const d of currentSheets()) {
    const n = countSheet(d)
    if (!n.answered && !n.marks && !d.work.some(Boolean) && !d.index) continue
    offer(
      'chart',
      '原卷选择题',
      sheetLabel(d.id),
      progress(n.answered, d.keys.length) + '，标记 ' + n.marks + ' 题。交卷后再核对答案。',
      sheetAct(d.id),
      d.stamp,
      '继续作答',
      d.keys.every((k) => pastItems[k] && visibleExam(pastItems[k], topics))
    )
  }
  for (const [id, d] of Object.entries(db.cases)) {
    const f = caseFiles[id]
    if (f?.sub === sub && d.status !== 'done' && hasCaseWork(d))
      offer(
        'map',
        '跨章综合题',
        caseReadingTitle(f),
        caseProgress(f) + '　·　' + caseSteps[d.pos],
        casePath(f),
        d.when,
        d.status === 'mark' ? '继续自评' : '接着解题',
        caseInScope(links[f.i])
      )
  }
  if (
    trip &&
    trip.pos < trip.items.length &&
    trip.items.some((a) => a.answer !== undefined) &&
    trekCount(trip) < trip.items.length
  )
    offer(
      'beacon',
      '灯塔挑战',
      '点亮山路上的灯',
      `已点亮 ${trekCount(trip)} / ${trip.items.length} 盏。`,
      'go:expedition/' + sub,
      trip.when || trip.day * 86400000,
      '继续挑战',
      trip.items.every((item) => topics.has(item.id))
    )
  for (const [id, pair] of Object.entries(db.pairs)) {
    if (id[0] !== sub || pair.answers[2] !== -1 || pair.answers.every((k) => k === -1)) continue
    offer(
      bySkill[id].code,
      '真题对读',
      pairHeading(comparisons[id]),
      progress(pair.answers.filter((k) => k !== -1).length, 3) + '，比较两种条件再解变式。',
      'go:pairs/' + sub + '/' + id,
      pair.when || pair.day * 86400000,
      '继续对读',
      topics.has(id)
    )
  }
  for (const [id, b] of Object.entries(db.benches)) {
    const [code, name] = experimentsList[id]
    if (code[0] !== sub || !b.live || b.live.passed || (b.solved ?? db.practicalDone[id]) || !b.touched)
      continue
    offer(
      'lab' + id,
      '实验模拟',
      name,
      '仪器状态已保存。' + (b.rows.length ? '已有 ' + b.rows.length + ' 组记录。' : ''),
      'go:lab/experiment/' + id,
      b.touched,
      '继续实验',
      scopeContains(code)
    )
  }
  return tasks.sort((a, b) => b.when - a.when || Number(!!b.draft) - Number(!!a.draft))
}
function studyRows(list) {
  return list
    .map((a) => {
      const body = btn(
        `${pixelArt(a.art, 36)}<span><small>${esc(a.kind)}${a.within ? '' : ' · 原范围的进度'}</small><b>${esc(a.name)}</b>
      <small>${esc(a.desc)}</small></span>${icon('right', 16)}`,
        a.act,
        'log-action'
      )
      return a.hide
        ? `<div class="log-outing">${body}${btn(icon('x', 18), a.hide, 'ico muted', `title="从接着上次中收起，保留学习记录" aria-label="收起${esc(a.name)}，保留学习记录"`)}</div>`
        : body
    })
    .join('')
}
handlers.shelveDraft = (area, id) => {
  if (!['scratch', 'hands'].includes(area) || !Object.hasOwn(modelDecisions, id)) return
  const d = db[area][id]
  if (!d) return
  delete d.touched
  if (area === 'scratch') delete d.reading
  save()
  render(false)
  toast('已从学习台收起。草稿和步骤仍留在原处。')
}
handlers.shelveTrip = (id) => {
  if (!db.voyages[id] || !islandMissions[id]) return
  db.voyages[id].shelved = true
  save()
  render(false)
  toast('已收起。进度还在，可从关卡地图继续。')
}
function correctionLinks(list) {
  return list
    .map(([art, t, n, op]) =>
      btn(`${pixelArt(art, 29)}<b>${esc(t)}</b><span>${n} 项</span>${icon('right', 15)}`, op, 'log-action')
    )
    .join('')
}
handlers.corrections = () => {
  const list = correctionGroups()
  if (!list.length) return jump('errors')
  if (list.length === 1) return dispatch(list[0][3])
  pop('待订正　' + correctionCount(list) + ' 项', `<div class="log-actions">${correctionLinks(list)}</div>`)
}
