'use strict'
// The four landmarks are free destinations. The itinerary is computed
// separately from the subject, selected chapters and active study evidence.
const portNames = ['货站', '断桥', '灯塔', '反应塔']
const portScience = ['传送带', '平抛运动', '原电池', '化学平衡']
const portWorks = [
  '货站的零件箱已经能平稳地交给下一条生产线了。',
  '接收车拿到了补给，桥头的运送线重新开通了。',
  '电源接通了。岸边的信号灯正在给小艇指路。',
  '校准气样配好了。监测仪又能给船队报信了。',
]
function portMemory(s) {
  const v = tripSaved(s),
    site = islandMissions[s.id],
    place = islandPanorama.keys.indexOf(s.id)
  const first = () => {
    if (db.traveler.introSub === s.sub && s.id === portCalls[s.sub]?.id && db.traveler.reply != null) {
      if (s.sub === 'C')
        return db.traveler.reply
          ? '刚才我们发现锌原子能提供电子。怎样让电子绕道经过信号灯，点亮它？'
          : '你在码头就认出了提供电子的锌。现在想办法让电子经过信号灯，再到另一极。'
      return db.traveler.reply
        ? '在码头试投时，箱子松开后还在向前飞。这里有一辆接收车也在动，你准备在哪里松钩？'
        : '你在码头猜中了箱子的运动方向。这次接收车也在动，得提前多远松钩？'
    }
    return site.intro
  }
  if (!v) return first()
  const open = tripCases(s.sub).find((e) => e.s === s)
  if (open)
    return `上次你在「${tripSteps[open.stage]}」这一步需要帮助。回到第 ${open.spot + 1} 问，独立答对就能完成我的委托。`
  if (s.transfer && firstSeen(s) + 7 <= today() && !stat(s.transfer).attempts)
    return '距离第一次练习已经过了一周。我带来一道新情境题，试试看，还能找出当时解题的关键吗？'
  if (tripRepaired(s))
    return (
      (place >= 0 ? portWorks[place] : '设备已经恢复工作，独立训练也通过了。') +
      (v.passedPaper
        ? '你还独立做出了真题中的关键一步和变式。可以回到原卷，看这一步放在整题中的位置。'
        : complete(s)
          ? '四道题都能独立完成了。换到真实考场的题目里，试试能否认出同一个模型。'
          : '还有一道题需要回头再看，先把容易混淆的条件分清。')
    )
  if (v.operation)
    return (
      (place >= 0 ? portWorks[place] : '设备已经恢复工作。') +
      (done(s)
        ? `四道训练题，你独立答对了 ${done(s)} 道。试试不看提示做完余下的题。`
        : '现在想一想，操作时改变了什么，哪些量在这个过程中保持不变？')
    )
  if (Object.keys(v.controls || {}).length)
    return '上次你调过的参数我保留着。换一个设置，比较两次读数有什么不同。'
  if (v.stage && tripCleared(s).length) return `我们已经走过 ${tripCleared(s).length} 步。${site.brief}`
  return first()
}
function portSelect(sub, requested, plan) {
  if (Object.hasOwn(islandSites, requested)) return requested
  const sites = islandPanorama.keys.filter((id) => bySkill[id].sub === sub)
  const list = plan.map((r) => r.s.id).filter((id) => sites.includes(id))
  const candidates = list.length ? list : sites
  const recent = candidates
    .filter((id) => db.voyages[id]?.visited && !tripRepaired(bySkill[id]))
    .sort((a, b) => db.voyages[b].visited - db.voyages[a].visited)
  const call = db.traveler.introSub === sub && portCalls[sub].id
  return (
    recent[0] ||
    (candidates.includes(call) && !tripRepaired(bySkill[call]) && call) ||
    candidates.find((id) => !tripRepaired(bySkill[id])) ||
    candidates[0]
  )
}
function portStatus(s) {
  const f = portLevel(s)
  return ['待修复', '已运转', '已独立掌握', '已完成迁移'][f]
}
function portBrief(s, suggestion) {
  const site = islandMissions[s.id],
    mode = tripMode()
  const same = s.sub === ss() && scopeContains(s.code, s.sub),
    n = tripNext(s)
  const tier = tripCleared(s).length
  const name =
    mode === 'explore'
      ? '进入' + site.title
      : mode === 'sprint'
        ? n === 7
          ? '真题挑战'
          : '独立训练'
        : '进入' + tripSteps[n]
  const side = mode === 'explore' ? action(name, 'go:' + tripEntry(s)) : action(name, 'go:' + tripRoute(s, n))
  const npc = tripNPC(s)
  const dialogue = mode === 'explore'
  const tag = dialogue ? `<span>${islandCrew[npc][1]}</span>` : ''
  const mission = dialogue
    ? portMemory(s)
    : mode === 'sprint'
      ? n === 7
        ? '找出原题中的关键条件，再做一道变式。用时会显示在题目旁。'
        : '先遮住提示，独立判断条件并计时。卡住时可随时回看推导。'
      : `${site.brief.replace(/[。！]$/u, '')}。${s.lead}`
  return `
    <div class="port-call">
     ${dialogue ? `<div class="trip-face">${dockArt.face(npc, 58)}</div>` : ''}
     <div>
      <div class="port-code">${tag}<span>${districtAtlas.link(s)} · ${esc(site.title)}</span>
        <span>${tier ? tier + ' / 7 步' : portStatus(s)}</span>
        ${same ? '' : '<small title="不改变推荐范围">范围外体验</small>'}
      </div>
      <h2>${esc(s.name)}</h2><p>${esc(mission)}</p>
     </div>
    </div>
    <div class="port-do">${side}
      ${btn(icon('book', 16) + '看知识讲解', 'go:lesson/' + s.id, 'text muted')}
      ${same && suggestion ? btn('推荐理由', 'routeWhy:' + s.id, 'text muted atlas-reason') : ''}
    </div>`
}
function portItinerary(plan) {
  const list = plan.filter(({ s }) => islandMissions[s.id])
  const available = list.filter(({ finished }) => !finished)
  const choices = (available.length ? available : list).slice(0, 3)
  const stops = choices
    .map(({ s, badge }) => {
      const mission = islandMissions[s.id],
        v = tripSaved(s)
      const f = tripCleared(s).length
      return btn(
        `${pixelArt(s.code, 42)}<span class="itinerary-label">
       <b>${esc(s.name)}</b><small>${esc(mission.title)} · ${v?.stage && f ? f + ' / 7 步' : esc(badge)}</small>
       </span>${icon('right', 16)}`,
        'go:' + tripEntry(s),
        'port-course'
      )
    })
    .join('')
  return `<section class="port-itinerary">
     <div class="rowhead"><h2>${subjects[ss()]}航线</h2>
      ${btn(esc(rangeName(ss(), currentScope())) + icon('down', 16), 'range', 'text')}
     </div>
     ${
       stops
         ? `<div class="port-courses">${stops}</div>`
         : `<p>上方四处现场可自由探索。已选范围内的知识讲解和训练请从关卡地图进入。</p>`
     }
     <div class="port-skip">
       ${btn('全部关卡' + icon('right', 15), 'go:course', 'text')}
       ${btn(icon('target', 16) + '重新选起点', 'diag', 'text muted')}
     </div>
    </section>`
}
function portRepairs() {
  const jobs = tripCases().filter((e) => scopeContains(e.code))
  if (!jobs.length) return ''
  return `<section class="port-jobs">
      <div class="rowhead"><h2>错题委托 · ${jobs.length}</h2>
       ${btn('查看错题本' + icon('right', 14), 'go:errors/checks/' + ss(), 'text muted')}
      </div>
      ${jobs
        .slice(0, 2)
        .map((e) =>
          btn(
            `${dockArt.face(tripNPC(e.s), 37)}
      <span class="itinerary-label"><b>${esc(e.s.name)}</b>
      <small>${tripHint(e.s)} · ${tripSteps[e.stage]}，第 ${e.spot + 1} 问</small></span>去重做${icon('arrow', 16)}`,
            e.act,
            'port-job'
          )
        )
        .join('')}
     </section>`
}
function portProfile(harbor) {
  return `<div class="port-profile">
      ${btn(`${dockArt.face(tripLook(), 38)}<b data-tex-skip>${esc(tripName())}</b>${icon('pen', 15)}`, 'go:tailor', 'text', 'title="修改角色"')}
      <span class="spacer"></span>
      ${btn(icon('map', 16) + (harbor ? '推荐章节' : '归航港'), 'go:world/' + ss() + (harbor ? '' : '/port'), 'text')}
      ${btn(icon('play', 15) + '序章', 'go:arrival', 'text muted')}
      ${btn(icon('medal', 18) + '成就', 'go:honors', 'text')}
    </div>`
}

pages.world = (sub, requested, freeSite) => {
  const plan = lessonPlan()
  const harbor =
    requested === 'port' || (Object.hasOwn(islandSites, requested) && bySkill[requested]?.sub !== ss())
  const candidate =
    Object.hasOwn(islandChart.stops, requested) && bySkill[requested]?.sub === ss() ? requested : undefined
  let selected = harbor ? portSelect(ss(), freeSite || requested, plan) : candidate || islandDefault(plan)
  const region = harbor ? null : bySkill[selected].code
  const keys = harbor ? islandPanorama.keys : islandChart.regions[region].keys
  const flags = keys.map((id) => portLevel(bySkill[id]))
  const progress = `运转 ${flags.filter(Boolean).length} / ${keys.length}`
  const caption = islandCaption(region, progress, plan)
  const summary = () =>
    portBrief(
      bySkill[selected],
      plan.some((e) => e.s.id === selected)
    )
  const label = harbor
    ? ''
    : `${chapters[region].title}。从左向右是${keys.map((k) => islandMissions[k].title).join('、')}。选择地点查看现场。`
  $('app').innerHTML =
    tripToolbar() +
    `
  <section class="port-book ${harbor ? 'free-port' : 'island-region'}">
    ${portScene({ pins: true, caption, label })}
    <div class="port-brief" id="portBrief" aria-live="polite">${summary()}</div>
  </section>
  ${portProfile(harbor)}
  ${portRepairs()}
  ${portItinerary(plan)}
  ${districtAtlas.view()}`
  const districts = districtAtlas.mount(bySkill[selected], plan)
  const area = $('portSites')
  area.dataset.count = String(keys.length)
  function choose(id, focus = false) {
    const changed = id !== selected
    selected = id
    const buttons = area.querySelectorAll('[data-site]')
    for (const el of buttons) {
      const current = el.dataset.site === id
      el.setAttribute('aria-pressed', String(current))
      el.tabIndex = current ? 0 : -1
      if (focus && current) el.focus({ preventScroll: true })
    }
    if (changed) {
      districts.sync(bySkill[selected])
      $('portBrief').innerHTML = summary()
      islandMath.typeset($('portBrief'))
      harborSound.play('tap')
      args = harbor ? [ss(), 'port', id] : [ss(), id]
      history.replaceState(null, '', '#/world/' + args.join('/'))
      if (!islandMotion.enabled()) islandMotion.redraw($('dockView'))
    }
  }
  function resize(piers, w, h) {
    const on = area.contains(document.activeElement)
    area.innerHTML = piers
      .map(([x, y], j) => {
        const id = keys[j],
          s = bySkill[id]
        const name = harbor ? portNames[j] : islandChart.stops[id].name
        const desc = `${islandMissions[id].title}，${s.name}，${portStatus(s)}`
        const offset = harbor ? (w < 500 ? 15 : 9) : w < 500 ? 18 : 13
        return `<button type="button" data-site="${id}" data-progress="${flags[j]}" class="port-locus ${flags[j] ? 'lit' : ''}"
         aria-controls="portBrief" aria-label="${esc(desc)}" title="${esc(desc)}"
         style="left:${(x / w) * 100}%;top:${((y + offset) / h) * 100}%">
          <span>${flags[j] ? icon('check', 14) : ''}${esc(name)}${harbor ? `<small>${portScience[j]}</small>` : ''}</span>
         </button>`
      })
      .join('')
    choose(selected, on)
  }
  area.onclick = (e) => {
    const el = e.target.closest('[data-site]')
    if (el) choose(el.dataset.site)
  }
  area.onkeydown = (e) => {
    if (e.metaKey || e.altKey || e.ctrlKey || e.isComposing) return
    const steps = { ArrowLeft: -1, ArrowRight: 1, a: -1, d: 1, A: -1, D: 1 }
    const pos = keys.indexOf(selected)
    if (e.key === 'Enter') {
      e.preventDefault()
      if (!e.repeat) jump(tripEntry(bySkill[selected]))
      return
    }
    const i =
      e.key === 'Home'
        ? 0
        : e.key === 'End'
          ? keys.length - 1
          : steps[e.key]
            ? (pos + steps[e.key] + keys.length) % keys.length
            : -1
    if (i >= 0) {
      e.preventDefault()
      choose(keys[i], true)
    }
  }
  const stop = mountPort({ flags, resize, region, getTarget: () => selected, look: tripLook() })
  closeHarbor = () => {
    stop()
    districts.close()
  }
}
