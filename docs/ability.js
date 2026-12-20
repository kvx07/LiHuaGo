'use strict'
// A projection of primary records. Re-open it after grading to see the new
// evidence. No shadow mastery percentage to migrate or keep in sync.
const partName = (q) => modelDecisions[q?.s?.id]?.labels[q.level] || '本题'
function learningLinks(s) {
  if (!s || s.custom) return []
  const links = new Set([...(modelDecisions[s.id]?.prerequisites || []), lessonBefore[s.id]])
  const paper = tripSaved(s)?.paper?.key
  if (paper) for (const skill of tripPapers(s)[paper]?.prerequisites || []) links.add(skill.id)
  return [...links].map((id) => bySkill[id]).filter((a) => a && a !== s && a.sub === s.sub)
}
function coreGap(s) {
  return s?.qs.slice(0, 2).find((q) => missed(q) || stat(q).help)
}
function timeFromDay(t) {
  if (!Number.isFinite(t)) return '待安排'
  const n = t - today()
  return n === 0
    ? '今天'
    : n === 1
      ? '明天'
      : n === -1
        ? '昨天'
        : n < 0
          ? '已到期'
          : n < 8
            ? n + ' 天后'
            : dayStamp(t)
}
function evidenceDay(t) {
  if (!t) return
  const d = new Date(t)
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000)
}
function skillExams(s) {
  const records = new Set([
    ...Object.keys(db.originals),
    ...Object.keys(db.examStudy),
    ...Object.keys(db.examWork),
  ])
  return Array.from(records, (key) => pastItems[key]).filter((item) => item && item.ids[0] === s.id)
}
function skillExperiments(s) {
  return labTopics.flatMap((ids, index) => (ids.includes(s.id) ? [index] : []))
}
function evidenceFor(s) {
  const levels = [...s.qs, s.transfer].filter(Boolean)
  const papers = skillExams(s)
  const grades = papers.filter((it) => answerLetters(it) && db.originals[it.key])
  const pages = guideByLesson(s.id)
  const labs = skillExperiments(s)
  const log = tripSaved(s)
  const decisions = evidence(s) || {}
  const pair = db.pairs[s.id]
  const related = []
  for (const key of Object.keys(db.cases)) {
    const file = caseFiles[key],
      record = db.cases[key]
    if (!file) continue
    file.tasks.forEach((q, i) => {
      if (q.s.id !== s.id || !(record.checked & (1 << i))) return
      related.push({
        title: file.title + ' · 第 ' + (i + 1) + ' 问',
        day: record.day,
        ok: !(record.weak & (1 << i)),
        href: 'cases/' + s.sub + '/' + key,
      })
    })
  }
  const stories = episodeEvidence(s)
  const activeHands = db.hands[s.id]?.last
  const observations = [
    ...levels.map(stat),
    ...pages.map(leafLog),
    ...grades.map((it) => db.originals[it.key]),
  ]
  const last = Math.max(
    -Infinity,
    ...[
      ...observations,
      ...Object.values(log?.tasks || {}),
      log?.operation,
      pair,
      db.probes[s.id],
      activeHands,
      decisions.peer,
      decisions.decision,
      ...papers.map((it) => db.examWork[it.key]),
      ...labs.map((i) => db.benches[i]?.test),
      ...related,
      ...stories,
    ]
      .map((item) => item?.day)
      .filter(Number.isFinite),
    ...[...labs.map((i) => db.benches[i]?.touched), ...pages.map((l) => leafLog(l).read)]
      .map(evidenceDay)
      .filter(Number.isFinite)
  )
  const next = Math.min(
    ...observations.map((t) => t.due).filter(Number.isSafeInteger),
    s.transfer && !stat(s.transfer).attempts ? firstSeen(s) + 7 : Infinity
  )
  const other = pendingChecks().filter((r) => r.s === s || (r.index != null && labs.includes(r.index)))
  const mistakes = levels.filter(missed)
  const wrongSources = grades.filter((it) => !db.originals[it.key].correct)
  const pins = levels.filter((q) => db.star[q.key])
  return {
    s,
    levels,
    log,
    decisions,
    activeHands,
    last,
    next,
    grades,
    papers,
    wrongSources,
    pages,
    labs,
    pins,
    other,
    mistakes,
    pair,
    related,
    stories,
    issues: mistakes.length + wrongSources.length + other.length,
  }
}
function abilityButton(s, compact = false) {
  if (!s || s.custom) return ''
  return btn(
    icon('chart', 16) + '<span>能力档案</span>',
    'ability:' + s.id,
    'text ability-link' + (compact ? ' compact' : ''),
    'title="能力档案" aria-label="能力档案"'
  )
}
function canTarget(s, q) {
  return q !== s.transfer || (firstSeen(s) + 7 <= today() && Number.isFinite(firstSeen(s)))
}
function partStatus(s, q) {
  const a = stat(q)
  if (!canTarget(s, q)) {
    const at = firstSeen(s) + 7
    return [Number.isFinite(at) ? timeFromDay(at) + '检验' : '初练后第 7 天', 'wait']
  }
  if (a.independent)
    return [
      due(q)
        ? '该回顾了'
        : q.type === 'written'
          ? '自评通过'
          : q.level === 4
            ? '迁移已通过'
            : a.corrected
              ? '已独立订正'
              : '独立答对',
      'ok',
    ]
  if (a.obstacle?.skip && !a.correct) return ['上次跳过', 'retry']
  if (!a.correct && missed(q)) return [a.error || '还需订正', 'retry']
  if (a.help) return ['试着不用提示', 'retry']
  return [flowHasDraft(tripTask(s, 6, q.level)) ? '继续草稿' : q.level === 4 ? '换个情境' : '未尝试', 'wait']
}
function nextForSkill(info) {
  const { s, levels, other, mistakes, wrongSources, activeHands } = info
  const retry = mistakes[0] || levels.find((q) => stat(q).help && !won(q))
  const saved = flowResume(s)
  if (saved)
    return {
      label: '继续作答',
      why: '上次停在「' + tripSteps[saved.stage] + '」第 ' + (saved.spot + 1) + ' 问，草稿还在。',
      act: 'go:' + flowTaskPath(saved),
    }
  const quick = other.find((x) => x.method)
  if (quick && (!retry || retry.level > 0))
    return {
      label: '重辨条件',
      why: '先把「' + quick.kind + '」中没选对的条件判断清楚，再独立列式。',
      act: 'abilityFix:' + s.id + ':' + other.indexOf(quick),
    }
  if (retry) {
    const a = stat(retry)
    const support = a.miss >= 2 && !a.best && !a.correct
    if (support && !handsComplete(s) && handsModule(s))
      return {
        label: '动手推演',
        why: '「' + partName(retry) + '」错过 ' + a.miss + ' 次，先自己摆出题设关系。',
        act: 'hands:' + s.id,
      }
    return {
      label: '独立重做',
      why: (a.help ? '上次看过提示' : '上次在这里卡住了') + '，这次只练「' + partName(retry) + '」。',
      act: 'retry:' + retry.key,
    }
  }
  if (activeHands && (!activeHands.ok || activeHands.finished === false) && handsModule(s))
    return {
      label: activeHands.ok ? '继续推演' : '动手推演',
      why: activeHands.ok
        ? '已完成「' + activeHands.step + '」，把剩下的操作和原理连起来。'
        : '再做一次「' + activeHands.step + '」，看判断和操作能否对上。',
      act: 'hands:' + s.id,
    }
  if (other.length)
    return {
      label: '回到错因',
      why: '在「' + other[0].kind + '」中有一个条件没辨清。',
      act: 'abilityFix:' + s.id + ':0',
    }
  if (wrongSources.length)
    return {
      label: '订正原题',
      why: examLabel(wrongSources[0]) + ' 需要再试一次。',
      act: sheetAct('one-' + wrongSources[0].key),
    }
  const transfer = s.transfer && due(s.transfer) && !stat(s.transfer).attempts ? s.transfer : null
  const dueQ = transfer || levels.filter(due).sort((a, b) => stat(a).due - stat(b).due)[0]
  if (dueQ)
    return {
      label: transfer ? '做迁移题' : '独立回顾',
      why: (transfer ? '已满一周，换个情境试试' : '现在回想一下') + '「' + partName(dueQ) + '」。',
      act: 'retry:' + dueQ.key,
    }
  const next = levels.find((q) => canTarget(s, q) && !won(q))
  const before = learningLinks(s).map(coreGap).find(Boolean)
  if (before && !done(s))
    return {
      label: '补这一题',
      why: '本关会用到「' + partName(before) + '」，上次还没独立答对。',
      act: 'retry:' + before.key,
    }
  if (placementReady(s) && !info.log?.passedPaper)
    return {
      label: '挑战真题',
      why: '基础和变式已独立验证，试着从真题中认出这个模型。',
      act: tripWhere(s, 7),
    }
  if (next && (done(s) || info.decisions.decision?.pick === 0))
    return {
      label: '独立练习',
      why: '接下来试做「' + partName(next) + '」，约 ' + questionMinutes(next) + ' 分钟。',
      act: 'retry:' + next.key,
    }
  if (!next && Object.keys(tripPapers(s)).length)
    return { label: '挑战真题', why: '本关分阶训练已经完成，试着把方法用到试卷里。', act: tripWhere(s, 7) }
  return {
    label: '练第一步',
    why: '先试着决定怎么入手，暂时不用算出结果。',
    act: 'go:' + decisionRoute(s.id),
  }
}
function trackLine(name, detail, act, kind = '') {
  const body = `<span>${esc(name)}</span><small>${esc(detail)}</small>${act ? icon('right', 14) : '<i></i>'}`
  return act ? btn(body, act, 'ability-row ' + kind) : `<div class="ability-row ${kind}">${body}</div>`
}
function trackFold(label, items, count = '') {
  if (!items.length) return ''
  return `<details class="ability-fold"><summary>${esc(label)}<small>${esc(count)}</small>${icon('down', 14)}</summary>${items.join('')}</details>`
}
function abilityReport(s) {
  const info = evidenceFor(s)
  const {
    levels,
    log,
    decisions,
    activeHands,
    last,
    next,
    papers,
    grades,
    wrongSources,
    pages,
    labs,
    pins,
    other,
    mistakes,
    pair,
    related,
    stories,
    issues,
  } = info
  const suggestion = nextForSkill(info)
  const before = learningLinks(s)
  const near = levels.map((q, i) => {
    const [status, color] = partStatus(s, q)
    const star = pins.includes(q) ? '★ ' : ''
    return trackLine(star + partName(q), status, canTarget(s, q) ? 'retry:' + q.key : '', color)
  })
  const need = before.map((a) => {
    const q = coreGap(a)
    return trackLine(
      q ? partName(q) : a.name,
      q ? '补一道基础题' : basicsReady(a) ? '基础已通过' : '回看讲解',
      q ? 'retry:' + q.key : 'go:lesson/' + a.id,
      q ? 'retry' : ''
    )
  })
  const thought = []
  const { peer, decision } = decisions
  if (peer)
    thought.push(
      trackLine(
        '同伴快判',
        peer.pick === modelCoaches[s.id].check.right ? '已辨清' : '再判断',
        'go:lesson/' + s.id + '/peer'
      )
    )
  if (decision)
    thought.push(
      trackLine(
        '解题第一步',
        decision.pick ? '再判断' : decision.miss ? '已订正' : '判断正确',
        'go:' + decisionRoute(s.id)
      )
    )
  if (activeHands)
    thought.push(
      trackLine(
        activeHands.step,
        activeHands.ok ? (activeHands.finished === false ? '继续推演' : '操作通过') : '再推演',
        'hands:' + s.id
      )
    )
  if (log)
    for (const n of [1, 2, 3, 4, 5, 7]) {
      if (tripDone(s, n))
        thought.push(
          trackLine(n === 7 ? '真题改编挑战' : tripSteps[n], n === 2 ? '操作完成' : '已完成', tripWhere(s, n))
        )
      else if (n === log.stage || Object.keys(log.tasks).some((k) => k.startsWith(n + '.')))
        thought.push(trackLine(tripSteps[n], '接着练', tripWhere(s, n)))
    }
  if (db.probes[s.id])
    thought.push(
      trackLine('条件变式', db.probes[s.id].weak ? '有疑问' : '判断正确', 'go:lesson/' + s.id + '/trial')
    )
  if (pair)
    thought.push(
      trackLine(
        '真题对读',
        pair.answers.filter((i) => i !== -1).length + ' / 3 已作答',
        'go:pairs/' + s.sub + '/' + s.id
      )
    )
  for (const x of [...related, ...stories])
    thought.push(trackLine(x.title, x.ok ? '已作答' : '可以再试', 'go:' + x.href))
  const sources = papers
    .sort(
      (a, b) =>
        Number(wrongSources.includes(b)) - Number(wrongSources.includes(a)) ||
        (db.originals[b.key]?.day || 0) - (db.originals[a.key]?.day || 0)
    )
    .map((it) => {
      const a = grades.includes(it) && db.originals[it.key]
      return trackLine(
        examLabel(it),
        a
          ? a.correct
            ? '原题答对'
            : '原题待订正'
          : db.examStudy[it.key] === 2
            ? '自评想起'
            : db.examStudy[it.key] === 1
              ? '自评需复习'
              : '研读草稿',
        a ? sheetAct('one-' + it.key) : itemAct(it),
        a ? (a.correct ? 'ok' : 'retry') : ''
      )
    })
  const materials = pages.map((l) => {
    const r = leafLog(l)
    return trackLine(
      l.name,
      r.tries ? (leafFailed(l) ? '待辨析' : r.blind ? '自测答对' : '开卷答对') : r.read ? '已读' : '查手册',
      'go:' + guideUrl(s.sub, l.id),
      leafFailed(l) ? 'retry' : ''
    )
  })
  const labLines = labs.map((i) =>
    trackLine(
      experimentsList[i][1],
      db.practicalDone[i] ? '已完成模拟' : db.benches[i]?.live ? '继续操作' : '进入实验',
      'go:lab/experiment/' + i
    )
  )
  const fixes = [
    ...mistakes.map((q) => trackLine(partName(q), stat(q).error || '独立重做', 'retry:' + q.key, 'retry')),
    ...other.map((r, i) =>
      trackLine(r.kind + ' · ' + (r.note || r.title), dayLabel(r.day), 'abilityFix:' + s.id + ':' + i)
    ),
    ...wrongSources.map((it) => trackLine(examLabel(it), '原题订正', sheetAct('one-' + it.key), 'retry')),
  ]
  const notes = Number.isFinite(last) ? '最近学习 ' + dayLabel(last) : '尚无作答记录'
  return `<article class="ability-profile">
    <div class="ability-heading">${districtIcon(s, 45) || pixelArt(s.code, 45)}<div><small>${esc(districtOf(s)?.name || s.ch.title)}</small><h3>${esc(s.name)}</h3>
    <small>${esc(notes)}　·　下次复习 ${esc(next <= today() ? '今天' : timeFromDay(next))}</small></div></div>
    <div class="ability-next"><div><b>下一步</b><p>${esc(suggestion.why)}</p></div>${action(suggestion.label, suggestion.act)}</div>
    <div class="ability-rows"><h4>分项练习 <small>独立完成 ${done(s)} / 4　·　隔周迁移另记</small></h4>${near.join('')}</div>
    ${trackFold('要订正的地方', fixes, issues + ' 项')}
    ${trackFold('前面用过的方法', need, before.some(coreGap) ? '有基础题可补' : '可选读')}
    ${trackFold('判断、操作与综合运用', thought, thought.length + ' 项')}
    ${trackFold('原卷与研读', sources, grades.length + ' 道已核对')}
    ${trackFold('相关实验', labLines, labs.filter((i) => db.practicalDone[i]).length + ' / ' + labs.length + ' 完成')}
    ${trackFold('查知识手册', materials, pages.filter((l) => leafLog(l).tries).length + ' / ' + pages.length + ' 已作答')}
    <p class="muted ability-foot">记录按最近一次作答显示。读过、借助提示完成或做对一个短判断，都不会替你通过分阶题。综合原题只归入主考点。</p>
    <div class="actions">${btn('看讲解', 'go:lesson/' + s.id, 'text')}${btn('本关真题', 'go:exams/' + s.sub + '/' + s.id, 'text')}${handsButton(s)}</div>
    </article>`
}
handlers.ability = (id) => {
  const s = bySkill[id]
  if (!s || s.custom || s.sub !== ss()) return
  pop('能力档案', abilityReport(s))
  $('modal').classList.add('ability-modal')
}
handlers.abilityFix = (id, index) => {
  const s = bySkill[id]
  if (!s || s.sub !== ss()) return
  const hit = evidenceFor(s).other[Number(index)]
  if (!hit) return handlers.ability(id)
  if (hit.quest) return dispatch(hit.act)
  const list = pendingChecks()
  const i = list.findIndex((r) => r.key === hit.key)
  if (i < 0) return handlers.ability(id)
  jump('errors/checks/' + s.sub)
  resetNotebook()
  notebook.key = hit.key
  notebook.page = Math.floor(i / notebookSize)
  render(false)
  $('bookEntry')?.scrollIntoView({ block: 'start' })
}
function profileIndex(active) {
  const order = new Map(lessonPlan().map(({ s }, i) => [s, i]))
  return `<details class="log-details profile-index"><summary>分项能力档案${icon('down', 15)}</summary>${active
    .slice()
    .sort((a, b) => order.get(a) - order.get(b))
    .map((s) => {
      const q = s.qs.find(missed)
      return trackLine(s.name, q ? partName(q) : done(s) + ' / 4 已通过', 'ability:' + s.id, q ? 'retry' : '')
    })
    .join('')}</details>`
}
// Group the visible, filtered queue only. Labels come from the student's
// explicit reason or the answered subskill, never an inferred diagnosis.
function groupNotebook(cards) {
  const box = $('queueFilter')
  if (!box) return
  if (errorTab >= 4 || (!cards.length && !notebook.group)) {
    box.hidden = true
    return
  }
  const groups = new Map()
  for (const item of cards) {
    const s = item.q?.s
    if (!s || s.custom) continue
    const list = groups.get(s.id) || []
    list.push(item)
    groups.set(s.id, list)
  }
  const rows = [...groups.entries()].sort((a, b) => b[1].length - a[1].length)
  const focus = notebook.group && bySkill[notebook.group]
  box.hidden = !focus && rows.length < 2
  box.innerHTML = focus
    ? `<div class="filter-focus">${btn(icon('x', 16) + esc(focus.name), 'modelFilter:all', 'text', 'title="取消模型筛选"')}
    ${abilityButton(focus)}${btn('练第一步', 'workDecision:' + focus.id, 'text')}</div>`
    : `<details><summary>${icon('layers', 15)}按模型整理 <small>${rows.length} 个模型</small>${icon('down', 14)}</summary>
    <div class="group-models">${rows
      .map(([id, list]) => {
        const tags = new Set(list.map((c) => c.tag || partName(c.q)))
        return btn(
          `<span><b>${esc(bySkill[id].name)}</b><small>${esc([...tags].slice(0, 2).join(' · '))}</small></span>
        <span>${list.length} 题</span>${icon('right', 14)}`,
          'modelFilter:' + id,
          'group-model'
        )
      })
      .join('')}</div></details>`
}
handlers.modelFilter = (id) => {
  notebook.group = Object.hasOwn(modelDecisions, id) ? id : ''
  notebook.page = 0
  notebook.key = null
  notebook.marked.clear()
  paintNotebook()
  $('queueFilter')?.scrollIntoView({ block: 'nearest' })
}
