'use strict'
const reportStatus = (out) => (out.skip ? '已跳过' : !out.ok ? '需订正' : out.help ? '有提示' : '独立完成')
const reportGood = (out) => out.ok && !out.help
function reviewSummary(report) {
  const { keys, results } = report
  const weak = keys.filter((k) => !reportGood(results[k]))
  const assisted = keys.filter((k) => results[k].ok && results[k].help).length
  const skipped = keys.filter((k) => results[k].skip).length
  const flags = keys.filter((k) => report.flags?.includes(k))
  const done = keys.length - weak.length
  const total = keys.reduce((a, k) => a + results[k].time, 0)
  const timed = keys
    .filter((k) => !results[k].skip && results[k].time > 0)
    .sort((a, b) => results[b].time - results[a].time)
  const first = weak
    .slice()
    .sort(
      (a, b) =>
        Number(results[a].ok) - Number(results[b].ok) || examScore(questions[b].s) - examScore(questions[a].s)
    )[0]
  const gaps = weak.length && supportsReportRepair(report) ? reportGaps(report, weak) : weak
  return { weak, gaps, assisted, skipped, flags, done, total, timed, first }
}
function reportNumbers(report, summary) {
  const { duration, keys, delayed, limit } = report
  const { weak, total, done, assisted, skipped, gaps } = summary
  const revised = gaps.length < weak.length
  const wall = limit || delayed
  return `<div class="resultstats">
    <div><strong>${done} / ${keys.length}</strong><small>${revised ? '交卷时独立完成' : '独立完成'}</small></div>
    <div><strong>${elapsed(wall ? duration : total)}</strong><small>${wall ? '交卷用时' : '答题用时'}</small></div>
    <div><strong>${gaps.length}</strong><small>${revised ? '仍需补练' : '待巩固'}</small></div></div>
    ${limit ? `<div class="time-cap"><progress max="${limit}" value="${Math.min(duration, limit)}" aria-label="使用的建议时间"></progress><span>建议 ${elapsed(limit)} · ${duration > limit ? '超时 ' : '剩余 '}${elapsed(Math.abs(duration - limit))}</span></div>` : ''}
    ${weak.length && report.mode !== 'diagnostic' ? `<div class="review-captions">${revised ? '交卷时　' : ''}${[weak.length - skipped - assisted > 0 && '未答对 ' + (weak.length - skipped - assisted), skipped && '跳过 ' + skipped, assisted && '提示后完成 ' + assisted].filter(Boolean).join('　·　')}</div>` : ''}`
}
// A report is historical. Recompute only the next action, using the latest
// independent attempts. Preserve the original order for group retries.
function reportGaps(r, keys = r.keys) {
  return keys.filter((k) => questions[k] && !reportGood(r.results[k]) && !won(questions[k]))
}
function reportFocus(r, gaps) {
  if (!gaps.length) return
  if (r.mode === 'diagnostic') {
    const plan = lessonPlan(r.sub, r.scope || currentScope())
    const s = plan.find((topic) => gaps.some((k) => questions[k].s === topic.s))?.s
    return gaps.find((k) => questions[k].s === s) || gaps[0]
  }
  // Attempted errors before omissions and aided successes. Start with
  // simpler conditions before asking for a derivation in the same group.
  const priority = (k) => (r.results[k].ok ? 2 : r.results[k].skip ? 1 : 0)
  return gaps
    .slice()
    .sort(
      (a, b) =>
        priority(a) - priority(b) ||
        questions[a].level - questions[b].level ||
        examScore(questions[b].s) - examScore(questions[a].s)
    )[0]
}
function repairAction(r, key) {
  return action('拆解第 ' + (r.keys.indexOf(key) + 1) + ' 题', 'questionSteps:' + key + ':' + r.date)
}
function supportsReportRepair(r) {
  return r.mode !== 'chain' && r.mode !== 'custom' && r.keys.every((k) => workedScenes[k])
}
// Store the report link in this history entry only. Other tabs, in-progress
// tests and the saved syllabus must not change when revisiting an old report.
handlers.reportRetry = (key, date) => {
  const q = questions[key]
  if (!q) return
  const report = db.reports.find((r) => r.date === +date && r.sub === ss() && r.keys.includes(key))
  repeatQuestion(q)
  if (report && route === 'quest' && args[0] === q.s.id && +args[1] === 6 && +args[2] === q.level + 1)
    history.replaceState({ ...history.state, repair: report.date }, '')
}
function afterReportRepair(q) {
  const date = history.state?.repair
  if (!date || !won(q)) return ''
  const r = db.reports.find((item) => item.date === date && item.sub === ss())
  if (!r?.keys.includes(q.key) || reportGood(r.results[q.key])) return ''
  const left = reportGaps(r)
  const key = reportFocus(r, left)
  const diag = r.mode === 'diagnostic'
  const offer = key ? repairAction(r, key) : action('回到学习台', 'go:home')
  const note = key
    ? '还有 ' +
      left.length +
      (diag ? ' 道诊断题' : ' 道题') +
      '待补。接着看「' +
      partName(questions[key]) +
      '」。'
    : '这组题中卡住的地方都已独立做对。原报告保留首次作答记录。'
  return `<p class="quest-next-note">${esc(note)}</p><div class="quest-response">${offer}${btn(diag ? '回看诊断' : '回看报告', 'go:result/' + date, 'text')}</div>`
}
function reportTarget(r, { weak, first, gaps }) {
  if (r.mode === 'diagnostic') return diagnosticBrief(r)
  const repair = weak.length && supportsReportRepair(r)
  if (repair) {
    weak = gaps
    first = reportFocus(r, gaps)
  }
  const s = first ? questions[first].s : recommended().find((s) => !complete(s))
  const firstQ = questions[first]
  let head,
    advice,
    guide = '',
    act
  if (first) {
    const n = r.keys.indexOf(first) + 1
    head = `第 ${n} 题　·　${repair ? partName(firstQ) : s.name}`
    advice = firstQ.hint
    guide = r.mode === 'one' && firstQ.level >= 2 ? '再看这个方法能否迁移' : '订正时先看'
    act = repair
      ? repairAction(r, first)
      : s.custom
        ? action('重新作答', 'retry:' + first)
        : action('重看图解', 'go:lesson/' + s.id)
  } else if (s) {
    head = s.name
    advice = s.lead
    guide = repair ? '已独立补完本组错题' : '下一关建议'
    act = action('进入下一关', 'go:lesson/' + s.id)
  } else {
    head = '当前范围已全部过关'
    advice = '隔一周后，用新情境再检查能否把方法迁移过去。'
    act = action('查看复习安排', 'go:review')
  }
  const iconCode = first ? s.code : 'badge'
  return `<div class="target-hint">
   ${pixelArt(iconCode, 45)}<div>${guide ? `<small>${guide}</small>` : ''}<h2>${esc(head)}</h2><p>${esc(advice)}</p></div></div>
   <div class="actions">${act}
    ${weak.length ? btn(`重练 ${weak.length} 题`, 'redo:' + r.date, 'btn') : btn('回学习台', 'go:home', 'btn')}
    ${btn('看日程' + icon('right', 15), 'go:review', 'text')}</div>`
}
function reportBar(r, key, i, max) {
  const out = r.results[key],
    ok = reportGood(out)
  const label = reportStatus(out)
  const flag = r.flags?.includes(key)
  return btn(
    `<span style="height:${Math.max(5, (out.time / max) * 70)}px">${flag ? '<i></i>' : ''}</span><small>${i + 1}</small>`,
    'resultItem:' + key,
    'timing-column' + (ok ? '' : out.skip ? ' skipped' : ' pending'),
    `aria-label="第 ${i + 1} 题，${label}，用时 ${elapsed(out.time)}${flag ? '，已标记' : ''}" title="${esc(label + '　' + elapsed(out.time))}"`
  )
}
function questionPace(r, summary) {
  const { keys, results } = r
  if (keys.length < 2) return ''
  const k = summary.timed[0],
    q = questions[k]
  const max = Math.max(1, ...keys.map((k) => results[k].time))
  return `<div class="surface result-pace">
   <div class="rowhead"><h2>${pixelArt('P02', 26)}每题用时</h2><small>点题号回看</small></div>
   <div class="time-bars" role="group" aria-label="按用时高低对照各题">${keys.map((key, i) => reportBar(r, key, i, max)).join('')}</div>
   <div class="time-legend"><span>独立</span><span>${summary.weak.length > summary.gaps.length ? '当时未独立完成' : '待巩固'}</span><span>跳过</span>${summary.flags.length ? `<span>标记 ${summary.flags.length}</span>` : ''}</div>
   ${q ? `<div class="pace-task"><b>第 ${keys.indexOf(k) + 1} 题用时最长　${elapsed(results[k].time)}</b><p>${esc(q.hint)}</p></div>` : '<small>还没有计入用时的已答题目。</small>'}
   ${r.limit || r.delayed ? '<small>分题用时只计答题页。交卷用时包含退出时间，不含交卷后的自评。</small>' : ''}
 </div>`
}
function pairReport(r) {
  if (r.mode !== 'one') return ''
  const pairs = []
  for (let i = 0; i < r.keys.length; i += 2) {
    const [a, b] = r.keys.slice(i, i + 2),
      s = questions[a].s
    if (!b || questions[b].s !== s || questions[a].level > 1 || questions[b].level < 2) continue
    const x = reportGood(r.results[a]),
      y = reportGood(r.results[b])
    const cause = x ? (y ? '两步都能独立完成' : '换情境后卡住了') : y ? '回看基础条件' : '先补基础依据'
    pairs.push(`<details class="pair-answer">
     <summary><div><b>${esc(s.name)}</b><small>${cause}</small></div>
     <div class="pair-lights">${[x, y].map((on, j) => `<span class="${on ? 'ok' : 'retry'}">${icon(on ? 'check' : 'repeat', 13)}${j ? '进阶' : '基础'}</span>`).join('')}</div>${icon('down', 15)}</summary>
     <div class="pair-next"><div>${btn('第 ' + (i + 1) + ' 题' + icon('right', 14), 'resultItem:' + a, 'text')}<p>${esc(questions[a].text)}</p></div>
     <div>${btn('第 ' + (i + 2) + ' 题' + icon('right', 14), 'resultItem:' + b, 'text')}<p>${esc(questions[b].text)}</p></div></div>
     <p><b>共同依据</b>　${esc(s.rule)}</p><p><b>换题要看</b>　${esc(s.trap)}</p>
   </details>`)
  }
  return pairs.length
    ? `<section class="report-section">${cardsHeader('基础与进阶对照')}<div class="surface pair-panel">${pairs.join('')}</div></section>`
    : ''
}

function reportReason(r, q) {
  const reason = r.results[q.key].reason || ''
  return `<div class="reason report-reason"><p>这次卡在哪里？</p><div class="actions">${errTypes.map((t, i) => btn(t, 'reportCause:' + r.date + ':' + q.key + ':' + i, t === reason ? 'selected' : '', `aria-pressed="${t === reason}"`)).join('')}</div>
 ${obstacleTips[reason] ? `<p class="fix-tip">${esc(obstacleTips[reason])}</p>` : ''}</div>`
}
handlers.reportCause = (date, key, i, el) => {
  const r = db.reports.find((t) => t.date == date)
  if (!r || !r.results[key]) return
  const out = r.results[key]
  out.reason = out.reason === errTypes[i] ? '' : errTypes[i]
  const latest = db.reports.find((t) => t.results[key] && !reportGood(t.results[key]))
  const a = db.answers[key]
  if (
    latest === r &&
    a &&
    (!a.obstacle?.attempt || a.obstacle.attempt === out.attempt) &&
    !currentRun()?.results[key]
  )
    a.error = out.reason
  save()
  el.closest('.report-reason').outerHTML = reportReason(r, questions[key])
}
function reportQuestion(r, key) {
  const q = questions[key],
    s = q.s,
    out = r.results[key],
    weak = !reportGood(out)
  const order = sheetOrder(q, r)
  return `<div class="answer-grid">
   <div class="recap-task"><p class="folio-stem">${esc(q.text)}</p>
    ${solvedGraphic(q, true)}${choiceList(q, order)}${order.length && !r.order?.[key] ? '<small>旧记录未保存选项顺序，按选项内容核对。</small>' : ''}</div>
   <div>${correctionSheet(q, out)}</div>
  </div>
   ${weak ? reportReason(r, q) : ''}
   <div class="answer-links">
    <div class="actions">${star(q)}${journalButton(q.key)}${s.custom ? '' : btn('看讲解' + icon('right', 15), 'go:lesson/' + s.id, 'text')}</div>
    ${btn('重做本题' + icon('arrow', 16), weak && supportsReportRepair(r) ? 'reportRetry:' + q.key + ':' + r.date : 'retry:' + q.key, 'btn')}
   </div>`
}
function reportList(r, summary) {
  const revised = summary.weak.length > summary.gaps.length
  return `<section class="report-section by-item">
   <div class="rowhead"><h2>分题回看</h2><div class="actions">
    <select id="resultFilter" aria-label="筛选作答结果">
     <option value="all">全部 ${r.keys.length} 题</option>
     ${revised && summary.gaps.length ? `<option value="gaps">仍需补练 ${summary.gaps.length} 题</option>` : ''}
     ${summary.weak.length ? `<option value="weak">${revised ? '原需巩固' : '待巩固'} ${summary.weak.length} 题</option>` : ''}
     ${summary.flags.length ? `<option value="marked">已标记 ${summary.flags.length} 题</option>` : ''}
     <option value="duration">按用时排序</option>
    </select>
    ${btn(icon('sheet', 16) + '打印题单', 'printReport:' + r.date + ':all', 'text', 'id="printReportSet"')}
   </div></div>
   <div class="surface question-review">${r.keys
     .map((k, i) => {
       const q = questions[k],
         res = r.results[k],
         ok = reportGood(res),
         fixed = revised && !ok && !summary.gaps.includes(k)
       const name = r.mode === 'lesson' ? stages[q.level] : q.s.name
       return `<details data-result-key="${esc(k)}">
        <summary>
          <span class="result-ordinal">${i + 1}</span>
          <span class="result-topic">${esc(name)}${r.flags?.includes(k) ? icon('flag', 14) : ''}</span>
          <small>${elapsed(res.time)}</small>
          <span class="result-mark ${ok || fixed ? 'ok' : 'retry'}">${fixed ? '已补完' : reportStatus(res)}</span>${icon('down', 16)}
        </summary>
        <div class="answer-content"></div></details>`
     })
     .join('')}</div></section>`
}
function mountReport(r, summary) {
  const entries = new Map(
    Array.from(document.querySelectorAll('[data-result-key]'), (el) => [el.dataset.resultKey, el])
  )
  for (const [k, el] of entries) {
    el.ontoggle = () => {
      if (!el.open || !el.isConnected) return
      const body = el.querySelector('.answer-content')
      if (!body.children.length) body.innerHTML = reportQuestion(r, k)
    }
  }
  const filter = $('resultFilter')
  filter.onchange = () => {
    const mode = filter.value
    const order = r.keys.slice()
    if (mode === 'duration') order.sort((a, b) => r.results[b].time - r.results[a].time)
    const container = document.querySelector('.question-review')
    for (const k of order) {
      const node = entries.get(k)
      node.hidden =
        (mode === 'gaps' && !summary.gaps.includes(k)) ||
        (mode === 'weak' && !summary.weak.includes(k)) ||
        (mode === 'marked' && !summary.flags.includes(k))
      container.append(node)
    }
    $('printReportSet').dataset.act = 'printReport:' + r.date + ':' + mode
  }
}
handlers.resultItem = (k) => {
  const dest = document.querySelector(`[data-result-key="${k}"]`)
  if (!dest) return
  const filter = $('resultFilter')
  if (dest.hidden) {
    filter.value = 'all'
    filter.onchange()
  }
  dest.open = true
  dest.querySelector('summary').focus({ preventScroll: true })
  dest.scrollIntoView({ block: 'start' })
}
pages.result = (id) => {
  const r = db.reports.find((v) => v.date == id && v.sub === ss())
  if (!r || !r.keys.length || r.keys.some((k) => !questions[k])) return jump('review', true)
  const summary = reviewSummary(r)
  const weak = summary.weak.length
  const remaining = summary.gaps.length
  const progress = !weak
    ? '本组全部独立完成'
    : remaining === weak
      ? '本次有 ' + weak + ' 题需巩固'
      : remaining
        ? '已补完 ' + (weak - remaining) + ' / ' + weak + ' 题'
        : weak + ' 题已全部补完'
  const header =
    r.mode === 'lesson'
      ? pixelArt(questions[r.keys[0]].s.code, 49)
      : pixelArt(r.mode === 'diagnostic' ? 'compass' : remaining ? 'pencil' : 'badge', 49)
  document.title = plainMath(r.name) + ' · 训练结果 · 理化岛'
  $('app').innerHTML = `<div class="lessontrail report-trail">
   ${btn(icon('back', 16) + '复习计划', 'go:review', 'text muted')}
   ${btn(icon('time', 16) + '训练记录', 'report', 'text')}</div>
   <div class="reader-head">${header}<div><h1>${esc(r.name)}</h1>
    <p>${new Date(r.date).toLocaleDateString('zh-CN')}　·　${subjects[ss()]}　·　${progress}</p></div></div>
   <div class="result-summary${r.keys.length < 2 ? ' single' : ''}">
    <section class="surface result-key">${reportNumbers(r, summary)}${reportTarget(r, summary)}</section>
    ${questionPace(r, summary)}
   </div>
   ${pairReport(r)}
   ${r.mode === 'lesson' ? bridge(questions[r.keys[0]].s) : ''}
   ${reportList(r, summary)}
   <div class="report-end">
    <small>纸笔题由你对照得分点自评。练习结果不折算成高考分数。</small>
    ${remaining ? btn('去错题本' + icon('right', 15), 'go:errors', 'text') : btn('看学习路线' + icon('right', 15), 'go:home', 'text')}
   </div>`
  mountReport(r, summary)
}
handlers.report = () => {
  const list = db.reports.filter((r) => r.sub === ss())
  const taken = db.history.filter(([key]) => key[0] === ss())
  const seven = taken.filter(([, day]) => day >= today() - 6 && day <= today())
  const independent = (rows) => rows.filter((r) => r[2]).length
  const minutes = (rows) => Math.round(rows.reduce((n, r) => n + r[3], 0) / 60)
  pop(
    subjects[ss()] + '训练记录',
    `<div class="report-history">
   <div class="recent-stats"><span>近 7 天</span><b>${independent(seven)} / ${seven.length} 次独立</b>
    <span>约 ${minutes(seven)} 分钟</span></div>
   ${
     list.length
       ? `<label class="history-filter">查看报告
    <select id="reportMode"><option value="">全部训练</option>${[...new Set(list.map((r) => r.mode))].map((t) => `<option value="${t}">${esc(modeNames[t])}</option>`).join('')}</select>
   </label>`
       : '<p>完成一组训练后，可以查看每题用时、得分点和需要补练的内容。</p>'
   }
   <div id="pastReports">${list
     .map((r) => {
       const { done } = reviewSummary(r)
       return btn(
         `<div><b>${esc(r.name)}</b><small>${new Date(r.date).toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })} · ${esc(modeNames[r.mode])}</small></div>
       <span>${done} / ${r.keys.length}</span>${icon('right', 15)}`,
         'go:result/' + r.date,
         'reportrow',
         'data-mode="' + r.mode + '"'
       )
     })
     .join('')}</div>
   <p class="caption">共记录 ${taken.length} 次作答，独立完成 ${independent(taken)} 次。时间只计答题页。本机保留最近 50 组报告和 4,500 次答题记录。</p></div>`
  )
  if ($('reportMode'))
    $('reportMode').onchange = (e) => {
      for (const row of $('pastReports').children)
        row.hidden = !!e.target.value && row.dataset.mode !== e.target.value
    }
}
