'use strict'
// The classroom exit and the desk must agree on the very next tap.
function deskOffer(tip, tasks, plan) {
  const s = tip.s
  const run = tasks.find(
    (a) =>
      a.within &&
      !(plan && a.voyage && !a.draft && plan.rows.some((step) => step.s.id === a.voyage && step.done))
  )
  if (run)
    return {
      name: run.name.length > 18 ? run.name.slice(0, 17) + '…' : run.name,
      desc: run.desc,
      label: run.button,
      act: run.act,
      resume: true,
    }
  if (plan) {
    const next = plan.next
    return next
      ? { name: next.s.name, desc: sessionReason(next), label: sessionAction(next), act: next.act }
      : {
          name: '本次安排已完成',
          desc: '下次合上笔记，试着说出「' + plan.rows.at(-1).s.name + '」的解题依据。',
          label: '查看复习',
          act: 'go:review',
        }
  }
  if (tip.tier >= 20)
    return {
      name: '这一程已通过',
      desc: '当前范围的分阶练习已全部独立完成。可以回顾旧题，或扩大范围。',
      label: '查看复习',
      act: 'go:review',
    }
  const step = nextStudy(tip)
  const lecture = step.act === 'go:lesson/' + s.id
  return {
    name: s.name,
    desc: lecture ? notes[s.id]?.classroom?.headline || s.lead : tip.detail,
    ...step,
    lecture,
  }
}
function hero(s, tip, tasks) {
  const sub = ss()
  const plan = dayPlan()
  const step = deskOffer(tip, tasks, plan)
  const fresh = !db.traveler.arrived && !hasStudied() && !db.scope[sub]
  const secondary = () => {
    if (plan) return planLink()
    if (step.resume) return btn(icon('list') + '全部记录', 'go:log/' + sub, 'text')
    if (tip.tier >= 20) return btn(icon('settings') + '调整范围', 'range', 'text')
    if (studyBudget()) return planLink()
    if (fresh) return btn(icon('target') + '入岛诊断', 'diag', 'text')
    return step.lecture ? '' : btn(icon('book') + '看讲解', 'go:lesson/' + s.id, 'text')
  }
  return heroPanel(step.name, step.desc, action(step.label, step.act) + secondary())
}
function heroPanel(heading, desc, buttons) {
  return (
    '<section class="hero"><canvas id="coast" aria-hidden="true"></canvas><div class="story">' +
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
  const next = nextStudy(tip)
  const lesson = 'go:lesson/' + s.id
  return (
    '<div class="destination"><div class="dest-heading"><span class="order">' +
    String(i + 1).padStart(2, '0') +
    '</span><h3>' +
    esc(s.name) +
    '</h3>' +
    progress(s) +
    '</div>' +
    (i ? '<p>' + esc(notes[s.id]?.classroom?.headline || s.lead) + '</p>' : '') +
    '<div class="dest-foot">' +
    btn(
      icon('target', 16) + esc(tip.badge) + icon('right', 15),
      'routeWhy:' + s.id,
      'text route-why',
      'aria-label="为什么推荐' + esc(s.name) + '"'
    ) +
    '<div class="actions">' +
    (next.act === lesson ? '' : btn('看讲解', lesson, 'text')) +
    btn((next.act === lesson ? '学这一课' : next.label) + icon('arrow', 16), next.act, 'btn') +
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
        `<span>${name}</span><b aria-hidden="true">${worked ? waymark('stamp', 20) : j === 6 ? waymark('pennant', 21) : ''}</b>`,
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
  const rowData = activitySummary(sub)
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
    (dueCount
      ? btn(
          pixelArt('calendar', 26) +
            '<b>今天要复习</b><small>' +
            dueCount +
            ' 项</small>' +
            icon('right', 15),
          'dayQueue:0',
          'daily-link'
        )
      : '') +
    '</div></aside>'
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
    hero(
      s,
      plan.find((t) => t.s === s),
      tasks
    ) +
    outOfRangeResume(tasks[0]) +
    '<div class="split"><section>' +
    '<div class="rowhead"><h2>学习路线</h2>' +
    btn(
      icon('settings', 16) + '<span>' + esc(rangeName(sub, currentScope())) + '</span>' + icon('down', 15),
      'range',
      'text muted choose-range',
      `title="调整学习范围、阶段和时长" aria-haspopup="dialog" aria-label="调整学习范围、阶段和时长，当前为${esc(rangeName(sub, currentScope()))}"`
    ) +
    btn('全部课程' + icon('right', 15), 'go:course/all', 'text') +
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
    harborLinks()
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
