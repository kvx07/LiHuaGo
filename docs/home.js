'use strict'
function hero(s) {
  const sub = ss(),
    run = currentRun(),
    first = !hasStudied() && !run
  const finished = !run && complete(s)
  const heading = run ? run.name : first ? '从哪一关出发？' : finished ? '这一程已通过' : s.name
  const overline = run ? '继续上次训练' : first ? '初次入岛' : finished ? '进度达成' : priorityReason(s)
  const desc = run
    ? '已完成 ' + Object.keys(run.results).length + ' / ' + run.keys.length + ' 题，已保留你的答案和草稿。'
    : first
      ? '先做 6 道短题，按学校进度找出最值得练的考点。'
      : finished
        ? '已独立完成当前范围的四阶训练。回顾旧题，或扩大范围尝试新关卡。'
        : s.lead
  const buttons = run
    ? action('继续训练', 'resume') + btn(icon('map') + '查看地图', 'go:course', 'text')
    : first
      ? action('入岛诊断', 'diag') + btn(icon('map') + '自己选关', 'go:course', 'text')
      : finished
        ? action('查看复习', 'go:review') + btn(icon('settings') + '调整范围', 'range', 'text')
        : action('开始闯关', 'learn:' + s.id) + btn(icon('book') + '看讲解', 'go:lesson/' + s.id, 'text')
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
function mapCard(s, i) {
  const a = topicStats[s.id]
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
    '<div class="dest-foot"><small>' +
    esc(priorityReason(s)) +
    (a?.hits ? '　·　' + a.hits + ' / ' + a.total + ' 份样本卷涉及' : '') +
    '</small><div class="actions">' +
    btn('看讲解' + icon('book', 16), 'go:lesson/' + s.id, 'text') +
    btn('闯关' + icon('arrow', 16), 'learn:' + s.id, 'btn') +
    '</div></div></div>'
  )
}
function activityWeek() {
  const current = today(),
    counts = Array(7).fill(0)
  for (const [key, day] of db.history) {
    const j = day - current + 6
    if (key[0] === ss() && j >= 0 && j < 7) counts[j]++
  }
  return (
    '<div class="week" aria-label="最近七天答题记录">' +
    counts
      .map((count, j) => {
        const day = new Date((current + j - 6) * 86400000)
        const title = day.getUTCMonth() + 1 + ' 月 ' + day.getUTCDate() + ' 日，作答 ' + count + ' 题'
        return (
          '<div class="' +
          (count ? 'has-work ' : '') +
          (j === 6 ? 'this-day' : '') +
          '" title="' +
          title +
          '" aria-label="' +
          title +
          '"><span>' +
          (j === 6 ? '今' : '日一二三四五六'[day.getUTCDay()]) +
          '</span><b>' +
          (count ? icon('check', 15) : '') +
          '</b></div>'
        )
      })
      .join('') +
    '</div>'
  )
}
function homeLog() {
  const sub = ss()
  const wrong = subQuestions().filter(missed).length,
    dueCount = subQuestions().filter(due).length
  const todayCount = db.history.filter(([id, day]) => id[0] === sub && day === today()).length
  const passed = subSkills().filter(complete).length
  return (
    '<aside>' +
    cardsHeader('学习记录', 'report', '详情') +
    '<div class="surface logbook">' +
    '<div class="stats">' +
    [
      ['今日作答', todayCount, 'report'],
      ['已过关', passed, 'go:course'],
      ['待订正', wrong, 'go:errors'],
    ]
      .map(([label, count, act]) =>
        btn('<strong>' + count + '</strong><small>' + label + '</small>', act, 'stat')
      )
      .join('') +
    '</div>' +
    activityWeek() +
    '<div class="daily-links">' +
    [
      [
        'calendar',
        dueCount ? '到期回顾 · ' + dueCount + ' 题' : '复习计划',
        dueCount ? '开始回顾' : '阶段 / 一轮 / 二轮',
        dueCount ? 'due' : 'go:review',
      ],
      [
        'book',
        '知识手册',
        db.recitals[sub]
          ? '继续自测'
          : guidePool(sub).filter(leafDue).length
            ? guidePool(sub).filter(leafDue).length + ' 条到期'
            : '查原理与自测',
        db.recitals[sub] ? 'go:recite/' + sub : 'go:handbook/' + sub,
      ],
      ['pencil', '真题起手式', '练习第一步', 'sprint:exam'],
      ['compass', db.focus[sub] ? '重新诊断' : '入岛诊断', '6 道题', 'diag'],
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
  const match = labTopics.findIndex((v, i) => v.includes(s.id) && !db.practicalDone[i])
  if (match !== -1) return match
  const ids = new Set(rangeSkills().map((t) => t.id))
  const next = labTopics.findIndex((v, i) => v.some((id) => ids.has(id)) && !db.practicalDone[i])
  return next !== -1 ? next : labTopics.findIndex((v) => v.includes(s.id))
}
function sideQuest(s) {
  const n = nextExperiment(s)
  const item = topicStats[s.id]?.items[0] || fieldExamples.find((q) => q.ids.includes(s.id))
  return (
    '<div class="paths">' +
    [
      ['beacon', '灯塔挑战', trekLabel(), 'go:expedition/' + ss()],
      [
        'flask',
        n !== -1 ? '配套实验' : '实验室',
        n !== -1 ? experimentsList[n][1] : '查看实验与复盘记录',
        n !== -1 ? 'go:lab/experiment/' + n : 'go:lab/experiments/' + ss(),
      ],
      ['book', '本章速记', s.ch.title, 'memorize:' + s.code],
      ['chart', '真题对照', item ? examLabel(item) : '查看近五年样本', 'go:exams/' + ss() + '/' + s.id],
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
pages.home = () => {
  const lessons = routePreview(),
    s = lessons[0],
    sub = ss()
  $('app').innerHTML =
    hero(s) +
    '<div class="split"><section>' +
    '<div class="rowhead"><h2>学习路线</h2>' +
    btn(
      esc(rangeName(sub, currentScope())) + icon('down', 15),
      'range',
      'text muted choose-range',
      'aria-label="调整推荐范围"'
    ) +
    btn('全部关卡' + icon('right', 15), 'go:course', 'text') +
    '</div>' +
    '<div class="surface journey"><div id="routeMap" class="archipelago" role="group" aria-label="推荐关卡，选择岛屿查看详情"></div>' +
    '<div id="mapDetail" aria-live="polite">' +
    mapCard(s, 0) +
    '</div></div></section>' +
    homeLog() +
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
      $('mapDetail').innerHTML = mapCard(lessons[i], i)
      $('extraPath').innerHTML = sideQuest(lessons[i])
    }
  )
}
