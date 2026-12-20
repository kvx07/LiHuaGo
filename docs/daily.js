'use strict'
// One concrete, reproducible practice suggestion, bounded by the learner's
// chosen chapter. A transfer question stays hidden until at least a week later.
function dailyPractice(limit = 6) {
  const now = today(),
    pool = recommended(),
    weak = new Set()
  for (const it of originalErrors()) for (const id of it.ids) weak.add(id)
  for (const item of pendingChecks()) if (item.s) weak.add(item.s.id)
  const options = [],
    stages = ['理解', '巩固', '串联', '深入', '延迟迁移']
  pool.forEach((s, index) => {
    const bundle = s.qs.slice()
    if (s.transfer && firstSeen(s) + 7 <= now) bundle.push(s.transfer)
    const first = s.qs.findIndex((q) => !won(q))
    for (const q of bundle) {
      const status = stat(q)
      const transfer = !status.attempts && q === s.transfer
      const overdue = due(q)
      let reason, score
      if (overdue) {
        reason = transfer ? '一周后迁移' : missed(q) ? '到期错题' : status.help ? '去掉提示' : '到期回顾'
        score = 5000 + (transfer ? 300 : missed(q) ? 450 : status.help ? 200 : 0)
      } else if (missed(q) || status.help) {
        reason = missed(q) ? '错题订正' : '去掉提示'
        score = 3800
      } else if (!status.attempts && q.level < 4) {
        if (q.level > first + 1 || (q.level === 3 && first < 3)) continue
        const diagnosis = db.focus[ss()]?.includes(s.id)
        reason = weak.has(s.id)
          ? '易错点再练'
          : diagnosis
            ? '诊断建议'
            : done(s)
              ? '继续进阶'
              : s.priority === 1
                ? '主攻考点'
                : '基础练习'
        score =
          (weak.has(s.id) ? 3100 : diagnosis ? 2900 : done(s) ? 2600 : 2300) - (q.level > first ? 550 : 0)
      } else if (status.day !== now && won(q)) {
        score = 600 - Math.min(90, status.due - now)
        reason = '提前巩固'
      } else continue
      options.push({
        q,
        score: score + priorityFor(q) + Math.max(0, 80 - index * 4),
        reason,
        stage: stages[q.level],
      })
    }
  })
  const picked = [],
    seen = new Map()
  const merit = (item) => item.score - 310 * (seen.get(item.q.s.id) || 0)
  while (options.length && picked.length < limit) {
    options.sort((a, b) => merit(b) - merit(a))
    const item = options.shift()
    if (picked.length && item.reason === '提前巩固' && picked[0].reason !== '提前巩固') break
    picked.push(item)
    const id = item.q.s.id
    seen.set(id, (seen.get(id) || 0) + 1)
  }
  return picked
}
const dailyLimits = [3, 6, 10]
function dailyForm() {
  return `<section class="surface log-block daily-form">
    <header><h2>${pixelArt('pencil', 29)}今日短练</h2>${btn(esc(rangeName(ss(), currentScope())) + icon('down', 14), 'range', 'text muted')}</header>
    <div class="daily-quantity" role="group" aria-label="最多抽取的题数">
      ${dailyLimits.map((k) => btn(k + ' 题', 'dailyCount:' + k, '', `aria-pressed="${k === 6}"`)).join('')}
    </div><div id="dailyPool"></div>
  </section>`
}
let dailyChoices = []
function paintPractice(limit = 6) {
  const rows = (dailyChoices = dailyPractice(limit))
  for (const button of document.querySelectorAll('[data-act^="dailyCount:"]'))
    button.setAttribute('aria-pressed', button.dataset.act === 'dailyCount:' + limit)
  const n = rows.length
  if (!n) {
    $('dailyPool').innerHTML = `<p>这个范围内今天没有合适的新题。稍后可看下一次复习日期，或试试手册自测。</p>
    <div class="actions">${btn('复习日程', 'calendar', 'btn')}${btn('知识手册', 'go:handbook/' + ss(), 'text')}</div>`
    return
  }
  const dueCount = rows.filter(({ q }) => due(q)).length,
    correction = rows.filter(({ q }) => !due(q) && (missed(q) || stat(q).help)).length,
    topics = new Set(rows.map((t) => t.q.s.id)).size,
    count = (key) => rows.filter(({ q }) => q.type === key).length
  const info = [
    dueCount && '到期 ' + dueCount + ' 题',
    correction && '订正 ' + correction + ' 题',
    count('written') && '含纸笔题 ' + count('written') + ' 道',
  ].filter(Boolean)
  const intro =
    rows[0].reason === '提前巩固'
      ? '没有到期或未学题，以下为提前巩固。'
      : `${n} 道题，涉及 ${topics} 个考点。${info.length ? info.join('，') + '。' : '按你的进度选取，先练最值得补的地方。'}`
  $('dailyPool').innerHTML = `<p>${intro}</p>
    <div class="daily-types">${[
      ['pick', '选择'],
      ['number', '填空'],
      ['written', '纸笔'],
    ]
      .map(([key, name]) => {
        const m = count(key)
        return m ? `<span class="${key}" style="flex:${m}">${name} ${m}</span>` : ''
      })
      .join('')}</div>
    <details class="log-details"><summary>查看考点与选题依据${icon('down', 15)}</summary>
    ${rows.map(({ q, reason, stage }) => `<div class="daily-focus"><b>${esc(q.s.name)}</b><small>${esc(reason)}　·　${stage}</small></div>`).join('')}
    <p>限在学范围。先处理到期任务和错题，再参考原卷、易混判断、诊断结果和同关训练表现。已答对的题当天不再加入。</p></details>
    <label class="daily-mode"><input type="checkbox" id="dailyDelayed">交卷后一起核对</label>
    <div class="actions">${action('开始 ' + n + ' 题', 'dailyStart')}${btn(icon('sheet', 16) + '打印题单', 'dailyPrint', 'text')}</div>`
}
handlers.dailyCount = (n) => paintPractice(+n)
handlers.dailyPrint = () =>
  worksheet(
    dailyChoices.map((x) => x.q),
    '今日短练 · ' + dayStamp(today())
  )
handlers.dailyStart = () =>
  start(
    dailyChoices.map((x) => x.q),
    'daily',
    '今日短练 · ' + dailyChoices.length + ' 题',
    0,
    null,
    $('dailyDelayed').checked
  )
function activityDescription(row) {
  return `${dayStamp(row.day)}，作答 ${row.total} 次${row.voice ? '，口述回忆 ' + row.voice + ' 次' : ''}`
}
function daysGrid(rows, chosen) {
  return `<div class="log-calendar" role="group" aria-label="最近四周，选一天查看记录">
    ${rows
      .slice(-7)
      .map(({ day }) => `<small>${'日一二三四五六'[new Date(day * 86400000).getUTCDay()]}</small>`)
      .join('')}
    ${rows
      .map((row, i) => {
        const count = row.total + row.voice
        const strength = count === 0 ? 0 : count < 4 ? 1 : count < 8 ? 2 : count < 15 ? 3 : 4
        const stamp = new Date(row.day * 86400000)
        const text =
          row.day === today()
            ? '今'
            : stamp.getUTCDate() === 1
              ? stamp.getUTCMonth() + 1 + '月'
              : stamp.getUTCDate()
        return btn(
          `<span>${text}</span>${count ? waymark('stamp', 16) : ''}`,
          'chooseDay:' + row.day,
          'day-cell tone' + strength,
          `aria-pressed="${chosen === row.day}" title="${activityDescription(row)}" aria-label="${activityDescription(row)}"`
        )
      })
      .join('')}
  </div><p class="day-scale"><small>活动少</small>${[0, 1, 2, 3, 4].map((i) => `<span class="tone${i}"></span>`).join('')}<small>多</small></p>`
}
function dayActivity(row) {
  const kinds = Object.keys(activityTypes).filter((k) => row.kinds[k])
  const files = db.reports.filter((r) => r.sub === ss() && readToday({ read: r.date }, row.day))
  const sheets = sheetHistory().filter((r) => r.day === row.day)
  const last = db.guideRecaps[ss()]
  const submissions = [
    ...files.map((r) => [r.date, r.name, 'go:result/' + r.date]),
    ...sheets.map((r) => [r.stamp, sheetLabel(r.id), sheetAct('r' + r.stamp)]),
    ...(last?.finished === row.day
      ? [[last.start, '手册自测 · ' + last.title, 'go:recite/' + ss() + '/last']]
      : []),
  ].sort((a, b) => b[0] - a[0])
  return `<div class="log-balance">
    <h3>${dayLabel(row.day)}</h3>
    <div><b>${row.total} 次作答</b>${row.voice ? `<small>另有 ${row.voice} 次口述</small>` : ''}</div>
  </div>
  ${
    kinds.length
      ? `<div class="log-kinds">${kinds
          .map((k) => {
            const [n, h] = row.kinds[k],
              [name, label, art] = activityTypes[k]
            return `<div>${pixelArt(art, 25)}<span>${name}</span><small>${label} ${h} / ${n}</small></div>`
          })
          .join('')}</div>`
      : `<p class="log-empty">${row.day === today() ? '还没有提交作答。今天可以从一组短练开始。' : '这一天没有作答记录。'}</p>`
  }
  ${
    submissions.length
      ? `<details class="log-details" open><summary>可回看的报告　${submissions.length}${icon('down', 15)}</summary>
   ${submissions.map(([date, name, link]) => btn(esc(name) + icon('right', 15), link, 'text')).join('')}</details>`
      : ''
  }`
}
handlers.chooseDay = (d) => {
  const day = +d,
    row = activitySummary(ss(), 28).find((r) => r.day === day)
  if (!row) return jump('log/' + ss(), true)
  for (const cell of document.querySelectorAll('.day-cell'))
    cell.setAttribute('aria-pressed', cell.dataset.act === 'chooseDay:' + d)
  history.replaceState(null, '', '#/log/' + ss() + '/' + d)
  $('logDay').innerHTML = dayActivity(row)
}
function workList(list) {
  if (!list.length) return ''
  return `<section class="surface log-block log-tasks"><header><h2>${pixelArt('compass', 27)}接着上次</h2><small>${list.length} 项</small></header>
    <div class="log-actions">${studyRows(list.slice(0, 3))}
    ${list.length > 3 ? `<details class="log-details"><summary>其余 ${list.length - 3} 项${icon('down', 14)}</summary>${studyRows(list.slice(3))}</details>` : ''}</div></section>`
}
pages.log = (s, d) => {
  const sub = ss()
  const rows = activitySummary(sub, 28),
    now = today(),
    sel = rows.find((r) => r.day === +d) || rows.at(-1)
  const list = activeStudy(),
    corrections = correctionGroups(),
    due = weekQueue()[0]
  const days = rows.filter((r) => r.total + r.voice > 0).length
  const active = rangeSkills(sub),
    n = active.filter(complete).length,
    stable = active.filter(mastered).length
  $('app').innerHTML =
    `${title(subjects[sub] + '学习记录', `近 28 天已学习 ${days} 天。提交作答或口述回忆后自动打卡。`, `<div class="actions">${btn('训练报告' + icon('chart', 15), 'report', 'btn')}${btn('复习日程' + icon('right', 15), 'go:review', 'text')}</div>`)}
  <div class="log-layout">
    <section class="surface log-block log-days">
      <header><h2>${pixelArt('calendar', 30)}近四周打卡</h2>
      ${btn('回到今天', 'chooseDay:' + now, 'text')}</header>
      ${daysGrid(rows, sel.day)}
      <div id="logDay" aria-live="polite">${dayActivity(sel)}</div>
      <details class="log-details"><summary>记录说明${icon('down', 15)}</summary>
      <p>按本机日期累计提交次数。空题、重练和订正都会计入。交卷前的试卷草稿、单纯阅读和调节仪器不计入。口述回忆单独统计。</p>
      <p>分阶训练与组卷需要独立答对。综合题按每个小问计，用过提示就不算独立满分。原卷选择题需全部选对且没有错选。纸笔题包含自评。</p>
      <p>以前的版本没有记录全部分项。旧记录按本机留存的训练、原卷和手册作答统计。最近的 50 组训练、32 张原卷答题卡及每科上一组手册自测可以回看。</p>
      </details>
    </section>
    <div class="log-focus">
     ${workList(list)}
     ${dailyForm()}
     <section class="surface log-block">
       <header><h2>${pixelArt('idea', 27)}复习与订正</h2>${btn('错题本' + icon('right', 15), 'go:errors', 'text')}</header>
       <div class="log-actions">
        ${due.total ? btn(`${pixelArt('calendar', 29)}<b>今日到期</b><span>${due.total} 项</span>${icon('right', 15)}`, 'dayQueue:0', 'log-action') : ''}
        ${correctionLinks(corrections)}
       </div>
       <p>${!due.total && !corrections.length ? '暂时没有到期或待订正的题。' : due.total && corrections.length ? '待订正的题也可能在到期任务里。' : ''}</p>
       <div class="log-completion"><small>在学范围　${active.length} 关</small><b>${n} 关通过，${stable} 关稳定</b></div>
       <div class="log-meter" role="img" aria-label="已过关 ${n}，其中稳定 ${stable}"><div style="width:${(n / active.length) * 100}%"></div><span style="width:${(stable / active.length) * 100}%"></span></div>
       <p>通过四阶，且在第一次作答满一周后独立解出迁移题，才会标记稳定。</p>
     </section>
    </div>
  </div>`
  paintPractice()
  if (d === 'daily')
    requestAnimationFrame(() => {
      if (route === 'log') document.querySelector('.daily-form')?.scrollIntoView({ block: 'start' })
    })
}
