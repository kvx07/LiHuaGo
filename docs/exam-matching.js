'use strict'
// The paper ledger stays in publication order for archival views. A teaching
// recommendation is a separate view, rebuilt from current evidence each time.
function examMatches(s, { items, scope, strict = false, playable = false, limit } = {}) {
  if (typeof s === 'string') s = bySkill[s]
  if (!s || s.custom || bySkill[s.id] !== s) return []
  const links = examLinks[s.id] || {}
  const pool =
    items ??
    (playable
      ? Object.values(links).map((x) => x.item)
      : [...topicStats[s.id].items, ...fieldExamples.filter((it) => it.ids.includes(s.id))])
  const allowed = scope instanceof Set ? scope : scopeTopics(s.sub, scope ?? currentScope(s.sub))
  const pair = comparisons[s.id]
  const previous = db.voyages?.[s.id]?.paper
  const last = links[previous?.key]
  const passed = !!(last && previous.drill && previous.variant)
  const now = today()

  // A correct answer after a hint, seeing a solution, and oral recall are
  // deliberately weaker evidence than making the decision independently.
  const basics = (skill) => skill.qs.slice(0, 2).every(won)
  const gap = (q) => !won(q) && (missed(q) || stat(q).help || stat(q).obstacle?.skip)
  const struggling = (skill) => skill.qs.slice(0, 2).some(gap)
  const unresolved = db.probes[s.id]?.weak || db.pairs[s.id]?.weak
  const solved = topicStats[s.id].items.some(
    (item) =>
      item.ids[0] === s.id && db.originals[item.key]?.correct && visibleExam(item, allowed)
  )
  const independent = done(s)
  let target = 1
  let evidence = '从一个关键判断开始，先练会自己找条件。'
  if (struggling(s)) {
    evidence = '前两道基础题还有一步没能独立完成，先换个情境练这一步。'
  } else if (unresolved) {
    evidence = '上次辨析还有错项，先重新判断适用条件。'
  } else if (s.qs.slice(2).some(gap) || (s.transfer && gap(s.transfer))) {
    target = basics(s) ? 2 : 1
    evidence = '进阶练习还有一步需要订正，先把关键条件理清。'
  } else if (complete(s)) {
    target = 3
    evidence = mastered(s)
      ? '隔周换题也能独立答对，试试在陌生情境中自己选方法。'
      : '四道分阶题都已独立答对，这次把几个条件连起来用。'
  } else if (basics(s)) {
    target = 2
    evidence = '前两道分阶题已独立答对，这次再多走一步。'
  } else if (solved) {
    target = 2
    evidence = '你已答对同一主考点的原卷题，换一份材料检验方法。'
  } else if (independent) {
    evidence = '已独立答对本关 ' + independent + ' 道分阶题，先补齐基础判断。'
  }
  if (passed && !struggling(s) && !unresolved && last.level >= target) {
    target = Math.min(3, last.level + 1)
    evidence = '上次两问都已独立完成，换份材料再验证一次。'
  }

  const results = []
  const seen = new Set()
  for (const item of pool) {
    if (!item?.ids?.includes(s.id) || seen.has(item.key)) continue
    seen.add(item.key)
    const link = links[item.key]
    if (playable && !link) continue
    const outside = item.ids.filter((id) => !allowed.has(id)).map((id) => bySkill[id])
    if (strict && outside.length) continue

    // For a complete paper all co-tags count. The isolated task may require
    // fewer skills. Never infer failure on every tag of a composite question.
    const primary = item.ids[0] === s.id
    const paired = pair?.tasks.find((task) => task.item === item)
    const goal = link?.goal || paired?.caption || '找出题中用到「' + s.name + '」的条件'
    const role = primary ? '主考点' : '关联考点'
    const before = link?.prerequisites ?? [bySkill[lessonBefore[s.id]]].filter(Boolean)
    const prerequisites = playable
      ? before
      : [...new Set([...before, ...item.ids.filter((id) => id !== s.id).map((id) => bySkill[id])])]
    const needs = prerequisites.filter((skill) => !basics(skill))
    const blocked = needs.some(struggling)
    const level = playable ? link.level : item.level
    // A multi-part question sometimes contains a self-contained early step.
    // Respect the boundary of the actual exercise first. An intact paper
    // within that boundary is still preferred to an extract at the same level.
    const beyond = playable
      ? !allowed.has(s.id) || before.some((skill) => !allowed.has(skill.id) && skill.code > s.code)
      : outside.length > 0

    const record = db.originals[item.key]
    const error = primary && record?.correct === false
    const due = primary && record?.due <= now
    const repeat = playable && previous?.key === item.key
    const passedHere = repeat && passed
    const active = repeat && !passed
    const review = error && !passedHere && level <= target && !blocked
    const familiar = record?.correct || db.examStudy[item.key] === 2
    // Prefer a precise, scoped objective and a manageable step before
    // optimizing variety. Difficult past mistakes can wait for prerequisites.
    const priority = [
      Number(beyond),
      Number(!active),
      Number(!review),
      Number(!primary && !link),
      Number(blocked && level > 1),
      Number(passedHere),
      Math.abs(level - target),
      Number(level > target),
      Number(outside.length > 0),
      Number(!link && !paired),
      Number(!primary),
      Number(!!item.p.extra),
      Number(familiar && !due),
      Number(!due && db.examStudy[item.key] !== 1),
      needs.length,
      outside.length,
      item.ids.length,
    ]

    let reason = active && previous.started !== false
      ? '上次这两问还没有全部独立答对，先接着练。'
      : review
        ? '原卷作答中这道题还待订正，先重做它最关键的一步。'
        : evidence
    if (!primary) reason += '原题主考「' + bySkill[item.ids[0]].name + '」，本关只练其中一个判断。'
    if (needs.length) {
      const need = needs.find(struggling) || needs[0]
      reason += blocked
        ? '「' + need.name + '」还有基础题待订正。'
        : '不熟悉「' + need.name + '」时可以先复习。'
    }
    if (outside.length) {
      reason += playable
        ? '整题超出在学范围，这里只练独立改编的两问。'
        : '整题超出在学范围，仅供研读。'
    }
    results.push({
      item,
      primary,
      role,
      goal,
      target,
      level,
      ready: !needs.length && (playable || !outside.length),
      prerequisites,
      needs,
      outside,
      reason,
      drill: link?.drill || null,
      variant: link?.variant || null,
      priority,
    })
  }

  // Same result if the caller reverses the input list or hands us the
  // year-sorted archive. Region and number are stable content identifiers.
  results.sort((a, b) => {
    for (let i = 0; i < a.priority.length; i++) {
      const delta = a.priority[i] - b.priority[i]
      if (delta) return delta
    }
    return a.item.p.region.localeCompare(b.item.p.region, 'zh') || a.item.num - b.item.num || a.item.key.localeCompare(b.item.key)
  })
  return results.slice(0, limit == null ? results.length : Math.max(0, limit))
}
