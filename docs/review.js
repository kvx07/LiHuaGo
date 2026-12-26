'use strict'
function upcoming() {
  const qs = subQuestions(),
    group = new Map()
  for (const q of qs) {
    const d = stat(q).due ?? (q.level === 4 ? firstSeen(q.s) + 7 : Infinity)
    if (!Number.isFinite(d)) continue
    const days = Math.max(0, d - today())
    if (!group.has(days)) group.set(days, [])
    group.get(days).push(q)
  }
  return [...group.entries()].sort((a, b) => a[0] - b[0])
}
function weekQueue() {
  const solve = new Map(upcoming()),
    memory = recallSchedule(),
    apply = caseSchedule(),
    handbookPlan = guideSchedule(),
    originals = new Map()
  for (const it of sheetRecall()) {
    const d = Math.max(0, db.originals[it.key].due - today())
    if (!originals.has(d)) originals.set(d, [])
    originals.get(d).push(it)
  }
  const result = []
  for (let d = 0; d <= 30; d++) {
    const qs = solve.get(d) || [],
      lesson = memory.get(d)?.lesson || [],
      exam = memory.get(d)?.exam || []
    const original = originals.get(d) || []
    const scenarios = apply.get(d) || []
    const leaves = handbookPlan.get(d) || []
    const total = qs.length + lesson.length + exam.length + original.length + scenarios.length + leaves.length
    const date = new Date((today() + d) * 86400000)
    result.push({ d, qs, lesson, exam, original, scenarios, leaves, total, date })
  }
  return result
}
function weekDayLabel(day) {
  if (!day) return '今天'
  if (day === 1) return '明天'
  return '周' + '日一二三四五六'[new Date((today() + day) * 86400000).getUTCDay()]
}
function dayBar(queue) {
  const days = queue.slice(0, 7)
  const max = Math.max(...days.map((d) => d.total))
  const sum = days.reduce((n, d) => n + d.total, 0)
  const first = queue.find((d) => d.total)
  const hint = first ? `下次复习在 ${dayStamp(today() + first.d)}。` : '完成练习后，这里会显示下次复习日期。'
  return `<div class="due-days${sum ? '' : ' empty-week'}" role="group" aria-label="未来七天复习安排">
   ${days
     .map(({ d, qs, lesson, exam, original, scenarios, leaves, total, date }) => {
       const parts = [
         [qs.length, '道练习'],
         [lesson.length, '项原理'],
         [exam.length, '道真题回忆'],
         [original.length, '道原卷选择题'],
         [scenarios.length, '道综合题'],
         [leaves.length, '条手册自测'],
       ].filter((x) => x[0])
       const title =
         dayStamp(today() + d) +
         '，' +
         (parts.length ? parts.map(([n, label]) => n + label).join('、') : '暂无复习任务')
       const chart = sum
         ? `<div class="day-chart" aria-hidden="true">${total ? `<span style="height:${Math.max(9, (total / max) * 100)}%"><i style="height:${(100 * (lesson.length + exam.length)) / total}%"></i></span>` : ''}</div><span class="due-count">${total || '–'}</span>`
         : ''
       return btn(
         `<small>${weekDayLabel(d)}</small><b>${date.getUTCDate()}</b>${chart}`,
         'dayQueue:' + d,
         (d === 0 ? 'today ' : '') + (total ? 'booked' : 'free'),
         `title="${esc(title)}" aria-label="${esc(title)}"${!d ? ' aria-current="date"' : ''}`
       )
     })
     .join('')}${!sum ? calendarCove() : ''}</div>
   ${sum ? `<div class="chart-label"><span>练习与自测</span><span>口述回忆</span><small>共 ${sum} 项</small></div>` : `<p class="week-rest">${hint}</p>`}`
}
function upcomingPanel(queue) {
  const next = queue[6].date,
    now = queue[0].date
  const dateLabel = (a) => a.getUTCMonth() + 1 + '/' + a.getUTCDate()
  return `<section class="revision-calendar"><div class="rowhead">
   <h2>未来 7 天 <small>${dateLabel(now)} – ${dateLabel(next)}</small></h2>
   ${btn('全部日程' + icon('right', 15), 'calendar', 'text')}</div>${dayBar(queue)}</section>`
}
function todayReview(queue) {
  const active = currentRun()
  const ids = scopeTopics()
  const run =
    active && (!db.scope[ss()] || active.keys.every((k) => ids.has(questions[k]?.s.id))) ? active : null
  const { qs, lesson, exam, original, scenarios, leaves } = queue[0],
    wrong = subQuestions().filter(missed)
  const checks = pendingChecks().length
  const transfer = qs.filter((q) => q.level === 4 && !stat(q).attempts).length
  const studied = hasStudied(),
    recall = lesson.length + exam.length
  let name = '',
    desc = '',
    call = ''
  if (run) {
    const count = run.deferred ? paperOverview(run).answered : Object.keys(run.results).length
    name = run.name
    desc = freezeRun(run)
      ? '交卷后的纸笔自评尚未完成。'
      : `已作答 ${count} / ${run.keys.length} 题。接着上次的进度完成本组。`
    call = action(freezeRun(run) ? '继续自评' : '继续训练', 'resume')
  } else if (qs.length) {
    name = `${qs.length} 题待回顾`
    desc =
      (transfer ? `含 ${transfer} 道一周后的迁移题。` : '') + '每组最多 8 题，先做曾经出错和用过提示的题。'
    call = action('开始回顾', 'due')
  } else if (original.length) {
    name = `${original.length} 道原题到期`
    desc = '对照原卷再做一次。每组最多 8 题，练完后查看错项和思路。'
    call = action('重做原题', sheetAct('due-' + ss()))
  } else if (scenarios.length) {
    name = scenarios.length + ' 道综合变式到期'
    desc = '上次做过同专题的另一题。试试换一组条件还能否独立完成。'
    call = action('练习变式', casePath(scenarios[0]))
  } else if (recall) {
    name = `${recall} 项待回忆`
    desc =
      [lesson.length && `${lesson.length} 个原理`, exam.length && `${exam.length} 道真题的第一步`]
        .filter(Boolean)
        .join('、') + '。先遮住答案，独立复述依据。'
    call = action('开始回忆', 'sprintDue:' + (lesson.length ? 'lesson' : 'exam'))
  } else if (leaves.length) {
    name = leaves.length + ' 条手册自测到期'
    desc = '合上讲解再判断，答完后回到易错条件核对。'
    call = action('自测回顾', 'guideDue')
  } else if (wrong.length) {
    name = `${wrong.length} 题待订正`
    desc = '今天的到期任务已清空。可以回看做错的题目，先检查最容易漏掉的条件。'
    call = action('去订正', 'go:errors')
  } else if (checks) {
    name = `${checks} 个判断待辨析`
    desc = '用新题再看一次易错条件，找出哪一步需要换思路。'
    call = action('继续辨析', 'go:errors/checks')
  } else if (studied) {
    name = '今天没有到期任务'
    const next = queue.find((t) => t.total)
    desc = next
      ? `下次回顾在 ${dayStamp(today() + next.d)}，预计 ${next.total} 项。现在可以继续学新课。`
      : '可以继续学新课，或按学校进度安排一次阶段复习。'
    call = action('继续学习', 'go:home')
  } else {
    const next = recommended()[0]
    name = '还没有需要复习的题'
    desc = '完成一次练习后，做错的题会记在错题本里。独立答对的题，明天再来试一次。'
    call = action('学「' + esc(next.name) + '」', 'go:lesson/' + next.id)
  }
  const side =
    (run && queue[0].total) ||
    ((qs.length || recall) && original.length) ||
    (scenarios.length && qs.length + original.length + recall) ||
    (leaves.length && queue[0].total > leaves.length)
      ? btn('查看到期任务', 'dayQueue:0', 'text')
      : active && !run
        ? btn('接着上次', 'go:log/' + ss(), 'text')
        : qs.length && recall
          ? btn('另有 ' + recall + ' 项回忆', 'dayQueue:0', 'text')
          : btn('如何排期', 'intervals', 'text')
  return `<section class="revision-priority"><div class="priority-label">${pixelArt('calendar', 27)}今天　·　${dayStamp(today())}</div>
     <h2>${esc(name)}</h2><p>${esc(desc)}</p>
     <div class="actions">${call}${side}</div></section>`
}
handlers.intervals = () =>
  pop(
    '复习怎么排',
    `
 <div class="interval-rule"><p>答题和回忆分开安排。每次复习后都会按最新结果更新时间。提前做对保留原日期，当天重复做对也不延长间隔。</p>
 <div class="interval-sequence" aria-label="逐步拉开复习间隔">${[1, 3, 7, 14, 30].map((n, i) => `${i ? icon('right', 14) : ''}<b>${n} 天</b>`).join('')}</div>
 <h3>答题</h3><p>独立答对后，按上面的间隔回顾。做错、跳过或使用提示，次日再练。首次做过某关的训练题满 7 天后，会有一道新情境迁移题。</p>
 <h3>原卷作答</h3><p>与练习题采用同样的间隔，单独按正确选项核对。改正一道原题后，次日再复习。</p><h3>口述回忆</h3><p>能独立说出第一步或原理，也会按上面的间隔复习。选择“再想一遍”会留在当日。回忆自评不影响闯关成绩。</p>
 <h3>综合变式</h3><p>完成同专题的第一题后，隔 3 天提醒练另一题。可以提前练完，已完成就不再提醒。</p><h3>手册自测</h3><p>答错或跳过先留在今天。看过讲解再答对，次日独立重测。隔日合上讲解答对，会逐步拉开间隔。</p><h3>误区辨析</h3><p>课堂变式、灯塔挑战、实验追问、真题对读和综合题暴露的易错点，集中在错题本的“易混判断”。答对后移出。</p></div>`
  )
handlers.calendar = () => {
  const days = weekQueue().filter((day) => day.total)
  pop(
    '全部日程',
    `<p>今天包含逾期项。调整范围后，之前学过的内容仍按原计划复习。点日期查看详情。</p>` +
      (days
        .map(({ d, qs, lesson, exam, original, scenarios, leaves, total }) =>
          btn(
            `<div><b>${dayStamp(today() + d)}　${weekDayLabel(d)}</b>
       <small>练习 ${qs.length}　·　原理 ${lesson.length}　·　真题口述 ${exam.length}　·　原卷 ${original.length}${scenarios.length ? '　·　综合 ' + scenarios.length : ''}${leaves.length ? '　·　手册 ' + leaves.length : ''}</small></div>
       <span>${total} 项</span>${icon('right', 16)}`,
            'dayQueue:' + d,
            'reportrow'
          )
        )
        .join('') || '<p class="no-date">还没有到期任务。先做一组训练，再来查看复习计划。</p>') +
      `<div class="actions">${btn('如何排期' + icon('right', 15), 'intervals', 'text')}</div>`
  )
}
handlers.dayQueue = (value) => {
  const d = +value
  const { qs, lesson, exam, original, scenarios, leaves, total } = weekQueue()[d]
  const section = (name, list, what, target) => {
    if (!list.length) return ''
    const data = [...new Set(list.map(what))]
    return `<section><div class="rowhead"><h3>${name} · ${list.length}</h3>${d ? '' : btn('现在开始' + icon('right', 16), target, 'text')}</div>
   <ul>${data.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></section>`
  }
  pop(
    `${dayStamp(today() + d)}　${weekDayLabel(d)}`,
    `<div class="day-detail">
   ${!total ? '<p>这一天暂时没有安排。</p>' : `<p>${d ? '这是当前预计的任务。每次作答后，日程会跟着更新。' : '包含逾期项和此前范围内的任务。可分组完成。'}</p>`}
   ${section('练习题', qs, (q) => q.s.name + (q.level === 4 ? ' · 迁移' : ''), 'due')}
   ${section('原卷选择题', original, (it) => examLabel(it), sheetAct('due-' + ss()))}
   ${section('综合变式', scenarios, caseReadingTitle, scenarios.length ? casePath(scenarios[0]) : '')}
   ${section('手册自测', leaves, (l) => l.name, 'guideDue')}
   ${section('原理回忆', lesson, (s) => s.name, 'sprintDue:lesson')}
   ${section('真题起手式', exam, (it) => examLabel(it), 'sprintDue:exam')}
   <div class="actions">${btn(icon('time', 16) + '全部日程', 'calendar', 'text')}${btn('如何排期', 'intervals', 'text')}</div></div>`
  )
}

function weakLinks() {
  const tasks = []
  const base = rangeSkills()
  const { checks, mistakes } = topicEvidence(base, ss(), currentScope())
  for (const s of base) {
    const questions = [...s.qs, s.transfer].filter(Boolean)
    const recent = questions.filter((q) => missed(q) || stat(q).help)
    const count = recent.length
    const item = mistakes.get(s.id),
      probe = checks.get(s.id),
      concept = db.seen[s.id] === 1
    if (!count && !probe && !concept && !item) continue
    const score =
      (recent.length ? Math.max(...recent.map((q) => priorityFor(q))) : 0) +
      examScore(s) / 4 +
      (probe ? 45 : 0) +
      (item ? 52 : 0) +
      (concept ? 18 : 0) +
      10 * count
    tasks.push({ score, s, recent, probe, concept, item })
  }
  return tasks.sort((a, b) => b.score - a.score)
}
function weakChapterPanel() {
  const tasks = weakLinks()
  const short = tasks.slice(0, 4)
  const list = short.length
    ? `<div class="surface issue-list">
   ${short
     .map(({ s, recent, probe, concept, item }) => {
       const evidence = [
         recent.length && recent.length + ' 题需重做',
         item && '真题待订正',
         probe && '判断易混',
         concept && '原理待回想',
       ]
         .filter(Boolean)
         .join(' · ')
       return btn(
         `${pixelArt(s.code, 32)}<span><b>${esc(s.name)}</b><small>${evidence}</small></span>${icon('right', 16)}`,
         'targeted:' + s.id,
         'retrieval-link'
       )
     })
     .join('')}</div>`
    : ''
  const wrong = pendingChecks().length
  const useful = wrong
    ? btn('辨清 ' + wrong + ' 个判断' + icon('right', 16), 'go:errors/checks', 'text')
    : btn('去错题本' + icon('right', 16), 'go:errors', 'text')
  return tasks.length
    ? `<section class="target-links">
    <div class="rowhead"><h2>优先补练</h2>${useful}</div>${list}</section>`
    : ''
}
handlers.targeted = (id) => {
  const task = weakLinks().find((t) => t.s.id === id)
  if (!task) return
  const { s, recent, probe, concept, item } = task
  const reasons = [...new Set(recent.map((q) => stat(q).error).filter(Boolean))]
  pop(
    s.name,
    `<div class="target-plan">
  <p>${esc(s.lead)}</p>
  <div class="formula">${esc(s.rule)}</div>
  ${reasons.map((r) => `<p><b>${esc(r)}</b>　${esc(obstacleTips[r])}</p>`).join('')}
  ${item ? btn('回看真题 · ' + esc(examLabel(item)) + icon('right', 15), itemAct(item), 'text') : ''}
  ${probe ? btn('重辨条件' + icon('right', 15), 'targetCheck:' + id, 'text') : ''}
  ${recent.map((q) => btn(`<div><b>${stages[q.level] || '迁移'}　·　${label(q)}</b><small>${missed(q) ? '待订正' : '用过提示'}</small></div><span>重做</span>${icon('right', 16)}`, 'retry:' + q.key, 'reportrow')).join('')}
  <div class="actions">${action(concept ? '回忆原理' : '重看讲解', 'go:lesson/' + s.id + (concept ? '/recall' : ''))}
  ${recent.length > 1 ? btn('重练 ' + recent.length + ' 题', 'retryTopic:' + id, 'btn') : btn('四阶训练', 'learn:' + s.id, 'btn')}${abilityButton(s)}</div>
 </div>`
  )
}
handlers.retryTopic = (id) => {
  const task = weakLinks().find((t) => t.s.id === id)
  if (task?.recent?.length) start(task.recent, 'wrong', task.s.name + ' · 补练')
}
handlers.targetCheck = (id) => {
  const list = pendingChecks()
  const entry = topicEvidence(rangeSkills(), ss(), currentScope()).checks.get(id)
  const j = list.findIndex((item) => item.key === entry?.key)
  jump('errors/checks')
  if (j < 0) return
  resetNotebook()
  notebook.key = list[j].key
  notebook.page = Math.floor(j / notebookSize)
  render(false)
  $('bookEntry')?.scrollIntoView({ block: 'start' })
}
function chapterAtlas() {
  const chs = mainChapters(ss()),
    all = mainS()
  const focus = schoolFocus()
  const progress = books[ss()].slice(0, -2).map(([title], i) => {
    const group = chs.filter((c) => c.i === i)
    const buttons = group.map((c) => {
      const list = c.list.filter((s) => !s.custom)
      const cleared = list.filter(complete).length
      const stable = list.filter(mastered).length
      const studied = list.some((s) => s.qs.some((q) => stat(q).attempts))
      const cls =
        stable === list.length ? 'verified' : cleared === list.length ? 'cleared' : studied ? 'started' : ''
      const desc = `${title} 第 ${c.num} 章 ${c.title} · 通过 ${cleared}/${list.length} 关，其中 ${stable} 关稳定`
      return btn(
        String(c.num),
        'atlas:' + c.code,
        cls,
        `aria-label="${esc(desc)}" title="${esc(desc)}"` + (c.code === focus ? ' aria-current="step"' : '')
      )
    })
    return `<div class="atlas-volume"><b>${esc(title)}</b>
     <div class="chapter-boxes" role="group" aria-label="${esc(title)}">${buttons.join('')}</div></div>`
  })
  return `<section class="mastery-atlas">${cardsHeader('主线掌握情况', 'courseInfo', '判定方法')}
  <div class="surface atlas-body"><div class="atlas-score">
    <span><b>${all.filter(complete).length}</b> / ${all.length} 关通过</span><span><b>${all.filter(mastered).length}</b> 关稳定</span>
  </div><div class="atlas-volumes">${progress.join('')}</div>
  <div class="atlas-legend">${[
    ['', '未练'],
    ['started', '已练'],
    ['cleared', '通过'],
    ['verified', '稳定'],
  ]
    .map(([k, name]) => `<span><i class="${k}"></i>${name}</span>`)
    .join('')}</div>
  <small>按教材章号排列。点章号查看每一关。</small></div></section>`
}
handlers.courseInfo = () =>
  pop(
    '主线掌握情况',
    `<p>统计必修和选择性必修课程。数字与教材章号对应，点开可查看各关进度。</p>
  <div class="interval-rule"><h3>通过</h3><p>在理解、巩固、串联和深入四阶题中各自独立答对。用过提示的题需要重新独立完成。</p>
  <h3>稳定</h3><p>四阶通过，且在首次练习至少 7 天后独立通过新的迁移题。后续再做错，会回到待巩固状态。</p></div>`
  )
handlers.atlas = (code) => {
  const ch = chapters[code],
    set = ch.list.filter((s) => !s.custom)
  pop(
    ch.title,
    `<p>${esc(ch.book)}　·　${set.length} 关</p><div class="atlas-list">
 ${set
   .map((s) => {
     const status = mastered(s) ? '稳定' : complete(s) ? '已通过' : done(s) + ' / 4'
     const dueText = stat(s.transfer).attempts
       ? won(s.transfer)
         ? '已通过迁移题'
         : '迁移题需重练'
       : Number.isFinite(firstSeen(s))
         ? firstSeen(s) + 7 <= today()
           ? '迁移题已到期'
           : `${dayStamp(firstSeen(s) + 7)} 开放迁移题`
         : '尚未安排迁移题'
     return btn(
       `<div><b>${esc(s.name)}</b><small>${dueText}</small></div><span>${status}</span>${icon('right', 15)}`,
       'go:lesson/' + s.id,
       'reportrow'
     )
   })
   .join(
     ''
   )}</div><div class="actions">${action('本章测试', 'chapter:' + code)}${btn('本章速记', 'memorize:' + code, 'btn')}</div>`
  )
}
pages.review = (sub, detail, key) => {
  if (detail === 'story' && sub === ss() && key) return episodePage(key)
  const queue = weekQueue()
  const wrong = correctionCount()
  $('app').innerHTML = `
   ${title('复习', '', `<div class="actions">${btn(esc(rangeName(ss(), currentScope())) + icon('down', 14), 'range', 'text muted')}${btn(waymark('errors', 22) + '错题本' + (wrong ? ' ' + wrong : ''), 'go:errors', 'text notebook-door')}</div>`)}
   <div class="surface revision-head">${todayReview(queue)}${upcomingPanel(queue)}</div>
   ${sheetDoor()}${weakChapterPanel()}
   <section class="paper-picker">${cardsHeader('按进度组卷', 'report', '训练记录')}
     <div class="surface">${Object.entries(modeInfo)
       .map(([k, [name, desc, sprite]]) =>
         btn(
           `${pixelArt(sprite, 36)}<span><b>${name}</b><small>${desc}</small></span>${icon('right', 18)}`,
           'config:' + k,
           'choose-paper'
         )
       )
       .join('')}</div></section>
   <div class="review-options">
    <details class="class-fold" id="reviewRecall"><summary>${pixelArt('book', 24)}<b>背知识点</b><small>原理与手册自测</small>${icon('down', 15)}</summary>
      <div class="revision-columns">${recallPanel()}${guideReviewDoor()}</div>
    </details>
    <details class="class-fold" id="reviewTopics"><summary>${pixelArt('map', 24)}<b>跨章复习</b><small>综合题与专题</small>${icon('down', 15)}</summary>
      ${pathsPane()}${episodeShelf(ss())}
    </details>
    <details class="class-fold"><summary>${pixelArt('chart', 24)}<b>各章进度</b>${icon('down', 15)}</summary>
      ${chapterAtlas()}
    </details>
   </div>`
}

handlers.due = () => {
  const qs = subQuestions().filter(due)
  if (!qs.length) {
    pop(
      '还没有到期任务',
      '<p>独立完成练习后，明天会安排第一次回想。你也可以现在按章节组一份练习。</p><div class="actions">' +
        action('选择复习范围', 'config:stage') +
        btn('查看日程', 'go:review', 'btn') +
        '</div>'
    )
    return
  }
  start(smart(qs, 8), 'due')
}
handlers.chapter = (code) =>
  start(
    smart(
      chapters[code].list.flatMap((s) => s.qs),
      6
    ),
    'chapter',
    chapters[code].title + ' · 章测'
  )
