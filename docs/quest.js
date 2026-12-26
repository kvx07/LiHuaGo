'use strict'
// Each stage is a deep link. A learner can go straight to practice or a
// past paper and return to a single point of difficulty without losing work.
function voyageNav(s, n) {
  const lesson = btn(
    icon('book', 16) + '<span>知识讲解</span>',
    'go:lesson/' + s.id + '/quest/' + args.slice(1).join('/'),
    'text lesson-door',
    'aria-label="知识讲解" title="知识讲解"'
  )
  const map = btn(
    icon('map', 16) + '<span>现场地图</span>',
    'go:' + tripRoute(s),
    'text',
    'aria-label="现场地图" title="现场地图"'
  )
  const tools = abilityButton(s) + journalButton(s.id)
  const stops = `<div class="quest-stops" role="group" aria-label="学习步骤，可直接进入任一步">
    ${tripSteps
      .slice(1)
      .map((name, i) => {
        const step = i + 1,
          done = tripDone(s, step)
        return btn(
          `<span>${done ? icon('check', 14) : step}</span>${name}`,
          'go:' + tripRoute(s, step),
          done ? 'stamped' : '',
          `aria-label="第 ${step} 步，${name}${done ? '，已完成' : ''}" ${n === step ? 'aria-current="step"' : ''}`
        )
      })
      .join('')}</div>`
  return `<div class="quest-heading exercise-title"><h1>${esc(s.name)}</h1><div>${lesson}</div></div>
    <div id="practiceOptions" hidden>
      <div class="practice-preferences"><div class="actions">${modeTabs()}${tripSound()}</div>
        <div class="actions">${map}${tools}</div></div>
      ${n >= 6 ? stops : ''}
    </div>${n < 6 ? stops : ''}`
}
handlers.practiceOptions = () => {
  const panel = $('practiceOptions')
  if (!panel) return
  panel.hidden = !panel.hidden
  $('exerciseSetup').setAttribute('aria-expanded', !panel.hidden)
}
function tripWhere(s, n, i) {
  return `go:${tripRoute(s, n, i)}`
}
function tripStop(s, n, block) {
  if (n === 6 && block.steps.length === 4) return ''
  const person = tripNPC(s)
  const heading = esc(typeof block.title === 'function' ? block.title() : block.title)
  const lead = esc(block.lead)
  return `<header class="quest-intro">
      ${tripMode() === 'explore' ? `<div class="trip-face" title="${esc(islandCrew[person].join(' · '))}">${dockArt.face(person, 52)}</div>` : ''}
      <div><h2>${heading}</h2>${lead ? `<p>${lead}</p>` : ''}</div>
    </header>`
}
function markQuestSteps(s, n) {
  const nav = document.querySelector('.quest-stops')
  if (!nav) return
  for (const [i, b] of [...nav.children].entries()) {
    if (b.classList.contains('stamped') === tripDone(s, i + 1)) continue
    const marked = b.classList.toggle('stamped')
    b.setAttribute('aria-label', `第 ${i + 1} 步，${tripSteps[i + 1]}${marked ? '，已完成' : ''}`)
    b.firstElementChild.innerHTML = marked ? icon('check', 14) : String(i + 1)
  }
}
function stationAction(s, n) {
  if (n === 7) return action('返回现场', 'go:' + tripRoute(s), 'map')
  const name = n === 5 ? '独立训练' : n === 6 ? '真题挑战' : tripSteps[n + 1]
  return action('下一步 · ' + name, tripWhere(s, n + 1))
}
function questOperation(s, mission) {
  const block = mission.operate,
    v = tripState(s),
    mode = tripMode()
  $('questPage').innerHTML =
    tripStop(s, 2, block) + `<div id="questDevice"></div><div id="questExit"></div>${handsButton(s)}`
  const el = $('questDevice'),
    exit = $('questExit')
  function end(focus = false) {
    const success = v.operation
    exit.innerHTML = `
         <div class="quest-operation-exit ${success ? 'done' : ''}">
         ${
           success
             ? `<div role="status">${icon('check', 20)}<span><b>${focus ? '任务完成' : '已完成操作'}</b>${success.note && !block.mount.spec ? `<small>${esc(success.note)}</small>` : ''}</span></div>${stationAction(s, 2)}`
             : `<div>${icon('flag', 17)}<span>${esc(mission.brief)}</span></div>${btn('先看规律' + icon('right', 15), tripWhere(s, 3), 'text')}`
         }
         </div>`
  }
  end()
  let alive = true,
    finished = false
  const active = () => alive && el.isConnected
  const ctx = {
    get reduced() {
      return !islandMotion.enabled()
    },
    active,
    mode,
    done: !!v.operation,
    sound: (name) => {
      if (active()) harborSound.play(name)
    },
    complete(note = '', help = false) {
      if (!active() || finished) return
      finished = true
      const improved = !v.operation || (!help && !v.operation.solo)
      const before = improved ? achievementBefore() : null
      v.operation = {
        day: today(),
        note: typeof note === 'string' ? note.slice(0, 120) : '',
        solo: !help || !!v.operation?.solo,
      }
      if (improved) logStudy('mission', !help, 1, s.sub)
      save()
      end(true)
      exit.insertAdjacentHTML('beforeend', studyAchievement(before, s))
      markQuestSteps(s, 2)
    },
    saved: v.controls ? JSON.parse(JSON.stringify(v.controls)) : null,
    save(obj) {
      if (!active() || !obj || typeof obj !== 'object' || Array.isArray(obj)) return
      const raw = JSON.stringify(obj)
      if (raw.length > 1536 || raw === JSON.stringify(v.controls)) return
      v.controls = JSON.parse(raw)
      save()
    },
  }
  const cleanup = block.mount(el, ctx)
  closeHarbor = () => {
    alive = false
    if (typeof cleanup === 'function') cleanup()
  }
}
function missionQuestion(q) {
  return {
    q,
    prompt: q.text,
    options: q.type === 'pick' ? q.ans : null,
    answer: q.type === 'number' ? q.ans : undefined,
    unit: q.unit,
    decimals: q.decimals,
    why: q.solution,
    hints: learningHints(q),
    caption: stages[q.level] || '迁移',
  }
}
function missionSet(s, n, request) {
  if (n === 6) {
    const transfer = s.transfer && firstSeen(s) + 7 <= today()
    const qs = transfer ? [...s.qs, s.transfer] : s.qs
    return {
      title: '独立训练',
      steps: qs.map(missionQuestion),
      lead: transfer
        ? '前四题检验本关，第五题是相隔至少一周的新情境。'
        : '先独立尝试。用过提示的题，合上解法后再做一次。',
      figure: (i, done) => solvedGraphic(qs[i], done),
    }
  }
  if (n !== 7) return islandMissions[s.id][tripKeys[n]]
  const v = tripState(s)
  let key = v.paper?.key
  // A pinned source or an unfinished attempt is stable, even if the
  // ranking changes. Starting a new round after two independent answers
  // should offer the best remaining paper.
  if (request && Object.hasOwn(tripPapers(s), request)) key = request
  else if (paperDone(s, key) && request === undefined)
    key =
      examMatches(s, { playable: true }).find((m) => {
        if (m.item.key === v.paper.key) return false
        return !paperDone(s, m.item.key)
      })?.item.key || key
  const bound = key && Object.hasOwn(tripPapers(s), key)
  const match = examMatches(s, { playable: true, items: bound ? [pastItems[key]] : undefined, limit: 1 })[0]
  if (!match) return null
  const { item, drill, variant } = match
  if (v.paper?.key !== item.key)
    v.paper = {
      key: item.key,
      started: !!(tripTask(s, n, 0, item.key)?.tries || tripTask(s, n, 1, item.key)?.tries),
      drill: paperStepDone(s, item.key, 0),
      variant: paperStepDone(s, item.key, 1),
    }
  return {
    title: match.goal,
    lead: '先做原题的关键一步，再换一个条件独立判断。两问为教学改编，原题成绩单独记录。',
    match,
    key: item.key,
    steps: [drill, variant],
    figure: (i, done) => figureFrame(examMissionArt(item, i === 1, done, s.id) || '', '放大挑战图示'),
  }
}
function missionOrigin(s, block) {
  if (!block.match) return ''
  const { item, level, reason, needs, outside } = block.match
  const options = examMatches(s, { playable: true }).filter((match) => match.item !== item)
  return `<div class="quest-origin">
      ${btn(icon('sheet', 16) + esc(examLabel(item)) + ' · 看原题' + icon('right', 14), itemAct(item), 'text')}
      <details><summary>选题依据${options.length ? '与换题' : ''}${icon('down', 14)}</summary>
      <p>${esc(reason)}</p>
      ${needs.length ? `<div class="quest-links">${needs.map((a) => btn(icon('book', 15) + esc(a.name), 'go:lesson/' + a.id, 'text')).join('')}</div>` : ''}
      <small>当前两问 · ${['', '基础判断', '模型应用', '综合迁移'][level]}${outside.length ? '　整题另含 ' + esc(outside.map((a) => a.name).join('、')) : ''}</small>
      ${options.map((other) => btn(`<span>${esc(examLabel(other.item))} · ${['', '基础判断', '模型应用', '综合迁移'][other.level]}<small>${esc(other.goal)}</small></span>${icon('arrow', 16)}`, 'go:' + tripRoute(s, 7, paperPart(s, other.item.key), other.item.key), 'quest-swap')).join('')}</details>
    </div>`
}
function tripTally(s, n, block, i) {
  const q = block.steps[i].q
  if (q) return won(q) ? 2 : stat(q).attempts ? 1 : 0
  const row = tripTask(s, n, i, block.key)
  if (!row) return 0
  return (n === 7 ? paperStepDone(s, block.key, i) : row.passed) ? 2 : row.tries ? 1 : 0
}
function tripResume(s, n, block, pref) {
  const list = block.steps
  if (Number.isInteger(pref) && pref >= 0 && pref < list.length) return pref
  if (n === 7) return paperPart(s, block.key)
  const v = tripState(s)
  const underWay = (i) => tripTally(s, n, block, i) !== 2
  const at = v.stage === n ? v.spot : v.spots?.[n]
  if (at < list.length && flowHasDraft(tripTask(s, n, at, block.key))) return at
  const draft = list.findIndex((_, j) => flowHasDraft(tripTask(s, n, j, block.key)))
  if (draft >= 0) return draft
  if (n === 6) {
    const target = placementStatus(s)?.target
    if (Number.isInteger(target)) return target
  }
  if (n === 6 && complete(s) && list.length === 5 && due(s.transfer)) return 4
  if (at < list.length && underWay(at)) return at
  if (n === 6 && tripMode() === 'sprint') {
    const q = list.findIndex(({ q }) => missed(q) || stat(q).help || due(q))
    if (q >= 0) return q
    for (let j = list.length - 1; j >= 0; j--) if (underWay(j)) return j
  }
  return Math.max(
    0,
    list.findIndex((_, j) => underWay(j))
  )
}
function tripIndex(s, n, block, i) {
  if (block.steps.length <= 1) return ''
  const verifying = n === 6 && checkLevels.includes(i) && placementStatus(s)
  if (verifying)
    return (
      '<div class="quest-index" role="group" aria-label="两题验证">' +
      checkLevels
        .map((j, k) =>
          btn(
            (verifying.flags[k] === 1 ? icon('check', 14) : '') + (j ? '02　模型变式' : '01　基础判断'),
            tripWhere(s, 6, j),
            verifying.flags[k] === 1 ? 'clear' : verifying.flags[k] === -1 ? 'retry' : '',
            'aria-pressed="' + (i === j) + '"'
          )
        )
        .join('') +
      '</div>'
    )
  return `<div class="quest-index" role="group" aria-label="本步小题">${block.steps
    .map((a, j) => {
      const tally = tripTally(s, n, block, j),
        name = n === 6 ? a.caption : n === 7 ? ['关键一步', '变式迁移'][j] : '第 ' + (j + 1) + ' 问'
      return btn(
        `${tally === 2 ? icon('check', 14) : ''}${esc(name)}`,
        'go:' + tripRoute(s, n, j, block.key),
        tally === 2 ? 'clear' : tally === 1 ? 'retry' : '',
        `aria-label="${esc(name)}${['', '，待独立重试', '，已完成'][tally]}" aria-pressed="${j === i}"`
      )
    })
    .join('')}</div>`
}
function missionTip(s, n, i) {
  const entry = db.journal[s.id]
  if (!entry || entry.day >= today()) return ''
  return `<details class="quest-yesterday"><summary>${icon('note', 16)}${dayStamp(entry.day)} 的你留下了一条提醒${icon('down', 15)}</summary>
      <p data-tex-skip>${esc(entry.text)}</p>${abilityButton(s, true)}${journalButton(s.id)}</details>`
}
function missionEmpty(s) {
  const items = examMatches(s, { limit: 3 })
  return (
    tripStop(s, 7, {
      title: '对照真题，找出解题入口',
      lead: '先从题干里圈出能使用本关方法的条件，再到原卷中验证。',
    }) +
    (items.length
      ? items
          .map(({ item, goal, role }) =>
            btn(
              `<span>${esc(examLabel(item))} · ${role}<small>${esc(goal)}</small></span>${icon('arrow')}`,
              itemAct(item),
              'quest-swap'
            )
          )
          .join('')
      : blank('样本暂无对应原题', '可以先用本关综合题检验方法。', '独立训练', tripWhere(s, 6)))
  )
}
pages.quest = (id, step, part, key) => {
  const s = Object.hasOwn(bySkill, id) ? bySkill[id] : null
  if (!s) return jump('course', true)
  const mission = islandMissions[s.id]
  if (!mission) return jump('lesson/' + id, true)
  const n = /^[1-7]$/.test(step) ? +step : 0
  if (!n) return questRoom(s, mission, step === 'room' && /^[1-7]$/.test(part) ? +part : 0)
  if (n === 6) forgetClass(s)
  // Choosing a free scene beyond school progress must leave the plan alone.
  if (!db.scope[s.sub] && !scopeContains(s.code, s.sub)) db.scope[s.sub] = currentScope(s.sub)
  const v = tripState(s)
  let preferred
  if (key) {
    try {
      preferred = decodeURIComponent(key)
    } catch {
      /* Use the saved source. */
    }
  }
  const block = n !== 2 ? missionSet(s, n, preferred) : null
  const i = block ? tripResume(s, n, block, Number(part) - 1) : 0
  if (n === 6 && !part && block) {
    const q = block.steps[i].q
    const last = tripTask(s, n, i)
    if (!won(q) && (last?.result === 'shown' || last?.result === 'correct'))
      delete v.tasks[tripQuestionKey(n, i)]
  }
  delete v.shelved
  v.spots ??= {}
  v.spots[n] = i
  Object.assign(v, { stage: n, spot: i, visited: Date.now() })
  // Keep an implicit 'continue' route stable when switching modes or
  // reopening the page. A new visit from the map can choose another paper.
  if (block && (!part || String(i + 1) !== part || (block.key && block.key !== preferred))) {
    const path = tripRoute(s, n, i, block.key)
    history.replaceState(history.state, '', '#/' + path)
    args = path.split('/').slice(1)
  }
  save()
  $('app').innerHTML =
    voyageNav(s, n) + `<section class="quest-paper ${tripMode()} step${n}" id="questPage"></section>`
  if (n === 2) return questOperation(s, mission)
  if (!block) {
    $('questPage').innerHTML = missionEmpty(s)
    return
  }
  questSession(s, n, block, i)
}
function tripCases(sub = ss()) {
  const tasks = []
  for (const [id, v] of Object.entries(db.voyages)) {
    const s = bySkill[id],
      site = islandMissions[id]
    if (!site || s.sub !== sub) continue
    for (const [key, row] of Object.entries(v.tasks)) {
      if (!row.weak) continue
      const [part, paper] = key.split('@')
      const [n, i] = part.split('.').map(Number)
      if (n === 6) continue
      const linked = paper ? tripPapers(s)[paper] : null
      const block = site[tripKeys[n]]
      const task = linked ? linked[i ? 'variant' : 'drill'] : block?.steps?.[i]
      if (!task) continue
      tasks.push({
        key: id + '-' + key,
        code: s.code,
        day: row.day,
        kind: '探索委托',
        title: s.name,
        s,
        task,
        note: linked
          ? examLabel(linked.item) + ' · ' + task.caption
          : typeof block.title === 'function'
            ? block.title()
            : block.title,
        text: task.prompt,
        quest: true,
        stage: n,
        spot: i,
        source: paper,
        act: 'tripRecover:' + id + ':' + key,
      })
    }
  }
  return tasks.sort((a, b) => b.day - a.day)
}
handlers.tripRecover = (id, key) => {
  const s = bySkill[id]
  const row = s && tripSaved(s)?.tasks?.[key]
  if (!row) return
  const [part, paper] = key.split('@'),
    [n, i] = part.split('.').map(Number)
  if (row.result && row.result !== 'grading') {
    for (const field of ['result', 'order', 'value', 'reference', 'points', 'excluded', 'pad', 'revealed'])
      delete row[field]
    row.hints = 0
    row.help = false
    row.time = 0
    save()
  }
  jump(tripRoute(s, n, i, paper))
}
function tripReminder(entry) {
  const npc = tripNPC(entry.s)
  const text = tripMode() === 'explore' ? tripSpeak(npc, entry.note) : `<h3>${esc(entry.note)}</h3>`
  return `<div class="quest-commission">${text}
      <p class="folio-stem">${esc(entry.text)}</p>
      <p class="muted">回到现场看题图，独立答对后移出本页。</p>
      <div class="actions">${action('回到这一步', entry.act)}${returnToSource(entry)}</div>
    </div>`
}
