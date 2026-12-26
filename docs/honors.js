'use strict'
// Distinguish the latest performance (used for review) from proof that
// was obtained in a past session. Reopening a question never grants credit.
const honorRanks = [
  [0, '见习员'],
  [1, '勘察员'],
  [4, '测绘员'],
  [12, '领航员'],
  [28, '航线设计师'],
  [60, '远航队长'],
  [110, '首席领航员'],
  [161, '全岛领航员'],
]
function honorStats() {
  const known = skills.filter((s) => !s.custom)
  const passed = known.filter((s) => s.qs.every((q) => stat(q).best))
  const independent = (sub) => passed.filter((s) => s.sub === sub).length
  const route = honorRanks.filter(([n]) => n <= passed.length).length - 1
  const first = known.filter((s) => stat(s.qs[0]).best)
  const ids = Object.keys(islandMissions)
  const work = ids.filter((id) => db.voyages[id]?.operation?.solo)
  const fixed = known
    .flatMap((s) => [...s.qs, s.transfer].filter(Boolean))
    .filter((q) => stat(q).corrected || (stat(q).miss > 0 && stat(q).independent))
  const pairs = Object.keys(db.pairs).filter((id) => db.pairs[id].best === 3 && comparisons[id])
  const labs = experimentsList
    .map((_, i) => i)
    .filter((i) => {
      const test = db.benches[i]?.test
      return db.practicalDone[i] && test && (test.passed || test.choice === benchChecks[i].key)
    })
  const matched = ids.filter((id) => !!db.voyages[id]?.passedPaper)
  const papers = Object.keys(db.originals).filter(
    (k) => pastItems[k] && !pastChoices.has(k) && db.originals[k].attempts > db.originals[k].miss
  )
  const week = known.filter(
    (s) =>
      s.transfer &&
      (stat(s.transfer).spaced || (stat(s.transfer).independent && stat(s.transfer).day >= firstSeen(s) + 7))
  )
  const combined = Object.keys(db.cases).filter((k) => !!caseFiles[k] && db.cases[k].solo === 12)
  const places = islandPanorama.keys.filter((id) => !!db.voyages[id]?.operation)
  const both = Math.min(independent('P'), independent('C'))
  const samples = [
    [4, first, '读懂条件', '在 4 个不同考点，独立答对第 1 题。'],
    [1, work, '独立调试', '不用操作提示，完成 1 处装置的调试。'],
    [1, passed, '独立过关', '同一关的 4 道分阶题都曾独立答对。'],
    [1, fixed, '订正有方', '将一道答错或跳过的训练题独立做对。'],
    [1, pairs, '辨别模型', '在同一轮真题对读里，答对两道判断和最后的变式。'],
    [1, labs, '实验求证', '完成一项实验模拟，并答对该实验的考场追问。'],
    [1, matched, '迁移应用', '独立完成同一真题的关键一步和变式。两问均为教学改编。'],
    [3, papers, '原卷实战', '在真题实战中，完整答对 3 道不同的原卷选择题。'],
    [1, week, '隔周再会', '初练满 7 天后，独立答对同一考点的新情境题。'],
    [1, combined, '跨章贯通', '在一组跨章综合题中，不用提示拿到全部 12 分。'],
    [4, places, '归航港复明', '完成货站、断桥、灯塔和反应塔的 4 项操作。'],
    [2, both, '理化并进', '物理、化学各有 2 个考点的 4 道分阶题都曾独立答对。'],
  ]
  const medals = samples.map(([total, values, title, desc], index) => {
    const count = typeof values === 'number' ? values : values.length
    return { index, total, values, title, desc, count, earned: count >= total }
  })
  const badge = typeof db.traveler.badge === 'number' ? medals[db.traveler.badge] : null
  return {
    medals,
    route,
    rank: honorRanks[route][1],
    passed: passed.length,
    first,
    places,
    independent,
    earned: medals.filter((row) => row.earned).length,
    pin: badge?.earned ? badge.index : undefined,
  }
}
function honorAction(row, plan) {
  const sub = ss(),
    site = plan.map((a) => a.s).find((s) => islandMissions[s.id] && !tripSaved(s)?.operation?.solo)
  const aim = plan.find(({ finished }) => !finished)?.s || plan[0].s
  const learn = (s) => (islandMissions[s.id] ? 'go:' + tripRoute(s, 6) : 'learn:' + s.id)
  const n = row.index
  if (n === 0) {
    const fresh = plan.find(({ s }) => !stat(s.qs[0]).best)?.s
    return fresh ? ['练第一题', 'retry:' + fresh.qs[0].key] : ['选择关卡', 'go:course']
  }
  if (n === 1) return site ? ['去操作', 'go:' + tripRoute(site, 2)] : ['查看现场', 'go:world/' + sub]
  if (n === 2) return ['练习本关', learn(aim)]
  if (n === 3) return ['看错题本', 'go:errors/open/' + sub]
  if (n === 4) return ['真题对读', 'go:pairs/' + sub]
  if (n === 5) return ['进入实验室', 'go:lab/experiments/' + sub]
  if (n === 6) {
    const chosen = plan
      .map((a) => a.s)
      .find((s) => islandMissions[s.id] && Object.keys(tripPapers(s)).length && !tripSaved(s)?.passedPaper)
    return chosen ? ['做变式', 'go:' + tripRoute(chosen, 7)] : ['查看现场', 'go:world/' + sub]
  }
  if (n === 7) return ['原卷选练', sheetAct('')]
  if (n === 8) return ['复习日程', 'go:review']
  if (n === 9) return ['跨章综合', 'go:cases/' + sub]
  if (n === 10) return ['回到港口', 'go:world/' + sub]
  return ['选择关卡', 'go:course']
}
function honorExample(row) {
  const { values, index } = row
  if (!row.count || index === 11) return ''
  const link = (name, act) => btn(`<span>${esc(name)}</span>${icon('right', 14)}`, act, 'text')
  const id = values[0]
  if (index === 0 || index === 2 || index === 8) return link(id.name, 'go:lesson/' + id.id)
  if (index === 1 || index === 10) return link(islandMissions[id].title, 'go:' + tripRoute(bySkill[id]))
  if (index === 3) return link(id.s.name, 'go:lesson/' + id.s.id)
  if (index === 4) return link(pairHeading(comparisons[id]), 'go:pairs/' + id[0] + '/' + id)
  if (index === 5) return link(experimentsList[id][1], 'go:lab/experiment/' + id)
  if (index === 6) {
    const item = pastItems[db.voyages[id].passedPaper]
    return item ? link(examLabel(item), itemAct(item)) : ''
  }
  if (index === 7) return link(examLabel(pastItems[id]), itemAct(pastItems[id]))
  if (index === 9) return link(caseReadingTitle(caseFiles[id]), casePath(caseFiles[id]))
  return ''
}
function honorBar(stats) {
  const next = honorRanks[stats.route + 1]
  return `<section class="honor-header">
      <div class="honor-picture"><canvas id="honorDeck" width="300" height="148" role="img" aria-label="你的角色和领航员在海港的栈桥上"></canvas>
      ${islandMotion.control()}</div>
      <div class="honor-stats">
        <div class="honor-id"><span data-tex-skip>${esc(tripName())}</span>
        ${stats.pin !== undefined ? honorCrest(stats.pin, true, 28) : ''}
        ${btn(icon('pen', 16), 'go:tailor', 'text', 'aria-label="更改角色"')}</div>
        <h2>${stats.rank}</h2>
        <p>独立通过 ${stats.passed} 关　·　物理 ${stats.independent('P')}　化学 ${stats.independent('C')}</p>
        <progress value="${stats.passed}" max="${next?.[0] || 161}" aria-label="角色成长"></progress>
        <small>${next ? `再独立通过 ${next[0] - stats.passed} 关，成为${next[1]}` : '两科所有分阶训练都曾独立完成'}</small>
      </div>
    </section>`
}
function paintHonor(stats) {
  const cv = $('honorDeck'),
    b = dockArt.paint(cv)
  const pic = islandPanorama.build(316, 223, {
    arrival: true,
    look: tripLook(),
    call: true,
    flags: portFlags(),
  })
  const film = dockArt.paint(dockArt.sheet(316, 223))
  islandMotion.register(cv, (t) => {
    pic.scene(film, t)
    b.layer(film.cv, -8, -70)
  })
  closeHarbor = () => islandMotion.drop(cv)
}
function honorTile(row, stats, plan) {
  const { index, earned, title, desc, total, count } = row
  const pinned = stats.pin === index
  const cta = earned ? null : honorAction(row, plan)
  const evidence = earned ? honorExample(row) : ''
  const state = earned
    ? index === 11
      ? `物理 ${stats.independent('P')} · 化学 ${stats.independent('C')}`
      : [
          '已达到',
          '已调试',
          '独立通过',
          '已订正',
          '已完成',
          '已完成',
          '已通过',
          '答对',
          '已通过',
          '满分',
          '已修复',
        ][index] +
        ' ' +
        count +
        ' ' +
        ['关', '处', '关', '题', '组', '项', '关', '题', '关', '组', '处'][index]
    : `${count} / ${total}`
  return `<article class="honor-item${earned ? ' unlocked' : ''}${pinned ? ' pinned' : ''}">
      <div class="honor-mark">${honorCrest(index, earned, 52)}
       <div><h3>${esc(title)}${honorLevelText(row) ? ' · ' + honorLevelText(row) : ''}</h3><small>${earned ? icon('check', 14) : ''}${state}</small></div>
      </div>
      <p>${esc(desc)}${honorLevelText(row) && honorLevel(row) < 3 ? ' 再完成 ' + ((honorLevel(row) === 1 ? 5 : 12) - count) + ' 个不同' + (index === 3 ? '题目' : '考点') + '即可升级。' : ''}</p>
      <div class="honor-actions">
       ${
         earned
           ? btn(
               icon('pin', 15) + (pinned ? '已佩戴' : '佩戴'),
               'setCrest:' + index,
               'text',
               `aria-label="${pinned ? '摘下' : '佩戴'}${esc(title)}徽章" aria-pressed="${pinned}"`
             )
           : btn(cta[0] + icon('right', 14), cta[1], 'text muted')
       }
       ${evidence ? `<div class="honor-example">${evidence}</div>` : ''}
      </div>
    </article>`
}
handlers.setCrest = (id) => {
  const stats = honorStats()
  if (!stats.medals[+id]?.earned) return
  if (stats.pin === +id) delete db.traveler.badge
  else db.traveler.badge = +id
  save()
  harborSound.play('good')
  render(false)
  document.querySelector('[data-act="setCrest:' + id + '"]')?.focus({ preventScroll: true })
}
pages.honors = () => {
  const stats = honorStats(),
    plan = lessonPlan()
  $('app').innerHTML = `<div class="lessontrail">
      ${btn(icon('back', 17) + '学习台', 'go:home', 'text muted')}
      ${btn(icon('map', 17) + '海岛探索', 'go:world/' + ss(), 'text')}</div>
      ${honorBar(stats)}
      <div class="honor-title"><h1>能力成就</h1><b>${stats.earned} / ${stats.medals.length}</b>
        <details><summary>${icon('bulb', 16)}如何计算${icon('down', 14)}</summary>
         <p>每关的 4 道分阶题都至少独立答对一次，就计入角色成长。看过提示的那次不算。纸笔题按得分点自评。两科共用一份档案。</p>
         <p>成就保留已经取得的成绩。之后做错，复习日程仍会按最近的表现安排订正。重复刷同一题不会增加题数。</p></details>
      </div>
      <div class="honor-list">${stats.medals.map((r) => honorTile(r, stats, plan)).join('')}</div>`
  paintHonor(stats)
}
// Levels count different tasks. Replaying the same fast question never
// increases one, and a later miss never erases an earlier achievement.
function honorLevel(row) {
  if (!row.earned) return 0
  return [2, 3, 8].includes(row.index) ? 1 + Number(row.count >= 5) + Number(row.count >= 12) : 1
}
function honorLevelText(row) {
  return [2, 3, 8].includes(row.index) && row.earned ? ['', '初阶', '进阶', '精通'][honorLevel(row)] : ''
}
function achievementBefore() {
  const stats = honorStats()
  return { levels: stats.medals.map(honorLevel), rank: stats.rank, light: portLevel(bySkill['C06-2']) }
}
function studyAchievement(previous, topic, compact = false) {
  if (!previous) return ''
  const stats = honorStats()
  const titles = []
  const level = portLevel(bySkill['C06-2'])
  if (level > previous.light)
    titles.push(
      ['', '电路接通，港口亮起引航灯', '四阶独立通过，灯塔恢复巡航', '完成迁移，灯塔照亮远航线'][level]
    )
  const gained = stats.medals.filter((row) => honorLevel(row) > previous.levels[row.index])
  for (const row of gained) {
    const level = honorLevelText(row)
    titles.push(row.title + (level ? ' · ' + level : ''))
  }
  if (stats.rank !== previous.rank) titles.push('晋升为' + stats.rank)
  if (!titles.length) return ''
  const art = gained.length
    ? honorCrest(gained[0].index, true, compact ? 22 : 29)
    : pixelArt('beacon', compact ? 23 : 30)
  if (compact)
    return `<div class="earned-now brief" role="status">${art}<div>${titles.map((text) => '<b>' + esc(text) + '</b>').join(' ')}</div></div>`
  const info = gained[0]?.desc || (level > previous.light ? '回到学习台查看修复后的海岸。' : topic.name)
  return `<div class="earned-now" role="status">${art}<div><b>${esc(titles.join('　'))}</b><small>${esc(info)}</small></div></div>`
}
