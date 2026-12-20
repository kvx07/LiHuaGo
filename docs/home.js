'use strict'
function hero(s, tip, tasks) {
  const sub = ss()
  const plan = dayPlan()
  const scheduled = plan?.next
  // A real draft still comes first. A speculative "try the next stage"
  // from a just-completed task should not replace today's remaining work.
  const run = tasks.find(
    (a) =>
      a.within &&
      !(plan && a.voyage && !a.draft && plan.rows.some((step) => step.s.id === a.voyage && step.done))
  )
  const first = !db.traveler.arrived && !hasStudied() && !run
  if (plan && !run && !scheduled) {
    return heroPanel(
      sub,
      studyPhases[goalPhase()][0] + ' · ' + plan.done + ' / ' + plan.rows.length + ' 项',
      '本次安排已完成',
      '可以收工了。下次先合上笔记，试着说出「' + plan.rows.at(-1).s.name + '」的解题依据。',
      action('查看复习', 'go:review') + planLink()
    )
  }
  const chosen = scheduled && !run
  const finished = !run && !chosen && tip.tier >= 20
  const step = chosen ? { label: '开始这一步', act: scheduled.act, time: scheduled.cost } : nextStudy(tip)
  const fresh = first && !db.scope[sub] && !chosen
  const heading = run
    ? run.name.length > 18
      ? run.name.slice(0, 17) + '…'
      : run.name
    : finished
      ? '这一程已通过'
      : chosen
        ? scheduled.s.name
        : s.name
  const overline = run
    ? '接着上次 · ' + run.kind
    : finished
      ? '进度达成'
      : (fresh ? '初次入岛' : chosen ? studyPhases[goalPhase()][0] : tip.badge) +
        ' · 约 ' +
        step.time +
        ' 分钟'
  const desc = run
    ? run.desc
    : finished
      ? '当前范围的分阶练习已全部独立完成。可以回顾旧题，或扩大范围。'
      : fresh
        ? s.lead
        : chosen
          ? sessionReason(scheduled)
          : tip.detail
  const buttons = run
    ? action(run.button, run.act) + btn(icon('list') + '全部记录', 'go:log/' + sub, 'text')
    : finished
      ? action('查看复习', 'go:review') + btn(icon('settings') + '调整范围', 'range', 'text')
      : action(fresh ? '开始学习' : step.label, step.act) +
        (chosen
          ? planLink()
          : fresh
            ? btn(icon('target') + '入岛诊断', 'diag', 'text')
            : btn(icon('book') + '看讲解', 'go:lesson/' + s.id, 'text'))
  return heroPanel(sub, overline, heading, desc, buttons + (chosen ? '' : planLink()))
}
function heroPanel(sub, overline, heading, desc, buttons) {
  return (
    '<section class="hero"><canvas id="coast" aria-hidden="true"></canvas><div class="story">' +
    '<div class="eyebrow"><span class="signal"></span>' +
    subjects[sub] +
    '<span class="slash">/</span>' +
    esc(overline) +
    '</div>' +
    '<h1 class="' +
    (heading.length > 9 ? 'long' : '') +
    '">' +
    esc(heading) +
    '</h1><p>' +
    esc(desc) +
    '</p><div class="actions">' +
    buttons +
    '</div></div>' +
    islandMotion.control() +
    '</section>'
  )
}
function mapCard(s, i, tip) {
  return (
    '<div class="destination"><div class="dest-heading"><span class="order">' +
    String(i + 1).padStart(2, '0') +
    '</span><h3>' +
    esc(s.name) +
    '</h3>' +
    progress(s) +
    '</div><p>' +
    esc(s.lead) +
    '</p>' +
    '<div class="dest-foot">' +
    btn(
      icon('target', 16) + esc(tip.badge) + icon('right', 15),
      'routeWhy:' + s.id,
      'text route-why',
      'aria-label="为什么推荐' + esc(s.name) + '"'
    ) +
    '<div class="actions">' +
    btn('看讲解' + icon('book', 16), 'go:lesson/' + s.id, 'text') +
    btn(nextStudy(tip).label + icon('arrow', 16), nextStudy(tip).act, 'btn') +
    '</div></div></div>'
  )
}
function activityWeek(rows) {
  const count = rows.filter((row) => row.total + row.voice > 0).length,
    earned = rows.at(-1).total + rows.at(-1).voice > 0
  const state = earned ? '今日已打卡' : '作答后自动点亮'
  return `<div class="checkin"><div class="stamp-head"><b>近 7 天打卡 ${count} 天</b><span>${state}</span></div><div class="week" role="group" aria-label="近七天学习打卡，点日期查看明细">${rows
    .map((row, j) => {
      const title = activityDescription(row),
        worked = row.total + row.voice > 0
      const name = j === 6 ? '今' : '日一二三四五六'[new Date(row.day * 86400000).getUTCDay()]
      return btn(
        `<span>${name}</span><b aria-hidden="true">${worked ? waymark('stamp', 24) : j === 6 ? waymark('pennant', 21) : ''}</b>`,
        'go:log/' + ss() + '/' + row.day,
        (worked ? 'has-work ' : '') + (j === 6 ? 'this-day' : ''),
        `title="${esc(title)}" aria-label="${esc(title)}${worked ? '，已打卡' : ''}"` +
          (j === 6 ? ' aria-current="date"' : '')
      )
    })
    .join('')}</div></div>`
}
function homeLog(tasks) {
  const sub = ss()
  const wrong = correctionCount(),
    dueCount = weekQueue()[0].total
  const rowData = activitySummary(sub),
    activeRecital = tasks.find((d) => d.within && d.act === 'go:recite/' + sub),
    guideCount = guidePracticeSet().filter(leafDue).length
  const todayCount = rowData.at(-1).total
  const logAct = 'go:log/' + sub
  const passed = rangeSkills().filter(complete).length
  return (
    '<aside>' +
    cardsHeader('学习记录', logAct, tasks.length ? tasks.length + ' 项未完成' : '详情') +
    '<div class="surface logbook">' +
    '<div class="stats">' +
    [
      ['今日作答', todayCount, logAct],
      ['范围内过关', passed, 'go:course/current'],
      ['待订正', wrong, 'corrections'],
    ]
      .map(([label, count, act]) =>
        btn('<strong>' + count + '</strong><small>' + label + '</small>', act, 'stat')
      )
      .join('') +
    '</div>' +
    activityWeek(rowData) +
    '<div class="daily-links">' +
    [
      [
        'calendar',
        dueCount ? '到期回顾 · ' + dueCount + ' 项' : '复习计划',
        dueCount ? '开始回顾' : '阶段 / 一轮 / 二轮',
        dueCount ? 'dayQueue:0' : 'go:review',
      ],
      [
        'book',
        '知识手册',
        activeRecital ? '继续自测' : guideCount ? guideCount + ' 条到期' : '查原理与自测',
        activeRecital ? 'go:recite/' + sub : guideCount ? 'guideScopedDue' : 'go:handbook/' + sub,
      ],
      hasStudied()
        ? ['pencil', '今日短练', '按进度选题', logAct + '/daily']
        : ['pencil', '真题起手式', '练习第一步', 'sprint:exam'],
      hasStudied()
        ? ['compass', db.focus[sub] ? '重新诊断' : '入岛诊断', '6 道题', 'diag']
        : ['compass', '使用指南', '第一次使用', 'tour'],
    ]
      .map(([pic, name, b, act]) =>
        btn(
          pixelArt(pic, 31) + '<b>' + name + '</b><small>' + b + '</small>' + icon('right', 15),
          act,
          'daily-link'
        )
      )
      .join('') +
    '</div></div></aside>'
  )
}
function nextExperiment(s) {
  const list = labTopics
    .map((tags, i) => ({ tags, i, code: experimentsList[i][0] }))
    .filter((entry) => scopeContains(entry.code))
  const match = (entry) => entry.tags.includes(s.id)
  const fresh = (entry) => !db.practicalDone[entry.i]
  return (
    (
      list.find((entry) => match(entry) && fresh(entry)) ||
      list.find(match) ||
      list.find((entry) => entry.code === s.code && fresh(entry)) ||
      list.find(fresh)
    )?.i ?? -1
  )
}
function modelExample(s) {
  return examMatches(s, { strict: true, limit: 1 })[0]?.item
}
function sideQuest(s) {
  const n = nextExperiment(s)
  const item = modelExample(s)
  return (
    '<div class="paths">' +
    [
      ['beacon', '灯塔挑战', trekLabel(), 'go:expedition/' + ss()],
      [
        'flask',
        n !== -1 ? (labTopics[n].includes(s.id) ? '配套实验' : '在学实验') : '实验室',
        n !== -1 ? experimentsList[n][1] : '查看实验与复盘记录',
        n !== -1 ? 'go:lab/experiment/' + n : 'go:lab/experiments/' + ss(),
      ],
      ['book', '本章速记', s.ch.title, 'memorize:' + s.code],
      item
        ? ['chart', '真题对照', examLabel(item), itemAct(item)]
        : ['chart', '真题库', '含跨章题 · 自选范围', 'go:exams/' + ss() + '/' + s.id],
    ]
      .map(([art, title, desc, act]) =>
        btn(
          pixelArt(art, 37) +
            '<span class="skillmain"><b>' +
            title +
            '</b><small>' +
            esc(desc) +
            '</small></span>' +
            icon('right', 15),
          act,
          'surface shortcut'
        )
      )
      .join('') +
    '</div>'
  )
}
// Keep the plan focused on the selected range while leaving a one-tap
// way back to a more recent task from a different chapter.
function outOfRangeResume(task) {
  if (!task || task.within) return ''
  const resume = btn(
    `${pixelArt(task.art, 32)}<span><small>范围外 · ${esc(task.kind)}</small><b>${esc(task.name)}</b></span>
    <strong>${esc(task.button)}${icon('right', 15)}</strong>`,
    task.act,
    'side-resume',
    `title="${esc(task.desc)}"`
  )
  const hide = task.hide
    ? btn(icon('x', 16), task.hide, 'ico muted', `aria-label="收起${esc(task.name)}，保留学习记录"`)
    : ''
  return `<div class="outside-study">${resume}${hide}</div>`
}
pages.home = () => {
  const plan = lessonPlan(),
    tasks = activeStudy(),
    lessons = routePreview(plan),
    s = lessons[0],
    sub = ss()
  $('app').innerHTML =
    timeChooser() +
    hero(
      s,
      plan.find((t) => t.s === s),
      tasks
    ) +
    outOfRangeResume(tasks[0]) +
    harborLinks() +
    '<div class="split"><section>' +
    '<div class="rowhead"><h2>学习路线</h2>' +
    btn(
      '<span>' + esc(rangeName(sub, currentScope())) + '</span>' + icon('down', 15),
      'range',
      'text muted choose-range',
      `aria-label="调整推荐范围，当前为${esc(rangeName(sub, currentScope()))}"`
    ) +
    btn('全部关卡' + icon('right', 15), 'go:course/all', 'text') +
    '</div>' +
    '<div class="surface journey"><div id="routeMap" class="archipelago" role="group" aria-label="推荐关卡，选择岛屿查看详情"></div>' +
    '<div id="mapDetail" aria-live="polite">' +
    mapCard(
      s,
      0,
      plan.find((t) => t.s === s)
    ) +
    '</div></div></section>' +
    homeLog(tasks) +
    '</div>' +
    '<div id="extraPath">' +
    sideQuest(s) +
    '</div>'
  drawCoast($('coast'), sub === 'C')
  chartRoutes.mount(
    $('routeMap'),
    lessons.map((s) => ({ name: s.name, code: s.code, done: complete(s) })),
    0,
    s.ch.i + (sub === 'C' ? 3 : 0),
    (i) => {
      $('mapDetail').innerHTML = mapCard(
        lessons[i],
        i,
        plan.find((t) => t.s === lessons[i])
      )
      $('extraPath').innerHTML = sideQuest(lessons[i])
    }
  )
}
function harborLinks() {
  const registered = !!db.traveler.arrived,
    stats = honorStats()
  const sites = skills.filter((s) => s.sub === ss() && islandMissions[s.id])
  const lit = sites.filter((s) => portLevel(s)).length
  return `<div class="harbor-links">
      ${btn(`${dockArt.face(tripLook(), 34)}<span data-tex-skip>${esc(registered ? tripName() : '角色装扮')}</span>${stats.pin === undefined ? icon('pen', 14) : honorCrest(stats.pin, true, 21)}`, 'go:tailor/home/' + ss(), 'text harbor-owner', 'aria-label="编辑角色和称呼"')}
      <span class="spacer"></span>
      ${!registered ? btn(icon('flag', 17) + '入岛故事', 'go:arrival', 'text island-story') : ''}
      ${btn(`${pixelArt('map', 26)}<b>海岛探索</b>${lit ? `<small>${lit} / ${sites.length}</small>` : ''}`, 'go:world/' + ss(), 'text')}
      ${btn(icon('medal', 19) + '成就' + (stats.earned ? '<small>' + stats.earned + '</small>' : ''), 'go:honors', 'text')}
    </div>`
}
