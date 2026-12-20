'use strict'
// Student-facing previews contain a question to investigate. They never
// depend on a correct answer and don't affect scores or consume a hint.
const roomNames = ['', '观察现场', '动手试验', '发现规律', '推导原理', '跟着做题', '独立训练', '真题挑战']
const roomObjects = ['', '望远镜', '操作台', '信号灯', '黑板', '同伴', '书桌', '档案门']
const roomVoices = {
  'P04-3': [
    '盯住箱底的白尖和带面上的黄标。两者碰到一起的那一刻，它们相对地面各往哪儿走？',
    '交接时不能让零件箱打滑。你来定带速，试试能不能让箱子恰好在出口和带面一样快。',
    '我留下了三次试送记录。把带速调高，出口处的箱速也会一直跟着提高吗？',
    '先把皮带停在脑海里。木箱受到哪些力？再让皮带运动，看看哪一个力决定木箱速度的变化。',
    '有人把皮带装反了。这次我们先找木箱会在哪里停下，再判断它能不能回到入口。',
    '这次由你来分段。写清每段的起点、终点和受力，再决定用哪个公式。',
    '考卷上未必会直接问“什么时候共速”。读题时先圈出决定运动分段的事件。',
  ],
  'P05-2': [
    '飞行器要松钩了。你盯住补给箱，我盯住同一高度静止释放的蓝球，再比一比谁先落下。',
    '接收车会在松钩后启动。把它的出发时刻也记在同一条时间轴上，再来调飞行速度。',
    '这几张照片的拍摄间隔相同。分别比较水平方向和竖直方向的间距，能看出什么不同？',
    '假如只能量出落差和初速度，怎样一步步得到着地点？先分清两个方向各自的受力。',
    '开头几张照片丢了。用剩下的三帧，你能倒推出最初的抛出点吗？',
    '画一条水平线作基准。留意题目给的是坐标、相邻位移，还是一段时间内的总位移。',
    '原题换了飞行物和接收面。先辨认哪些运动仍满足平抛条件，再把方法移过去。',
  ],
  'C06-2': [
    '把锌片放进硫酸铜溶液，锌片上却出现了红色固体。你能追到这些铜原子的来处吗？',
    '把一次直接反应拆到两边去。让电子经过岸灯的信号器，还得让溶液里的电荷有路可走。',
    '我把两支电极接上了电流表。你只改变两杯溶液之间的连接，看看指针能不能一直偏转。',
    '一边金属变轻，一边变重。我们把两边的反应式并排写出，找一把共同的尺子。',
    '备用电源换成了锌和银，电极位置也换了。试试看，哪条判断依据仍然管用？',
    '别急着看金属的名字。先在草稿上标出发生氧化、还原的地方，再画电子和离子的路径。',
    '陌生电池的反应会写在题干里。把总反应拆到两极，再读图找出载流粒子的去向。',
  ],
  'C10-2': [
    '上一班记录说“颜色不变”。他们看到的是宏观现象，我们还要查清分子之间发生了什么。',
    '把活塞调到合适的位置，等读数稳定，再送出校准气样。刚压缩完时的颜色会骗人。',
    '两个探头记录的物质不同。直接比较屏幕上的数值，足够判断是否达到平衡吗？',
    '表里只留了一项读数。你来列出起始量、变化量和平衡量，看看还能补齐哪些空格。',
    '甲醇塔换了进料，起始时就有产物。先列清各物质的量，再让总压帮我们求反应进度。',
    '先分清“起始量”“转化量”和“剩余量”。写分数前，看看题目把谁当成了分母。',
    '卷面可能只给压强或浓度图。找出稳定的一段，再判断能从哪个读数推回物质的量。',
  ],
}
function roomMark(s, n) {
  if (n === 2) return tripDone(s, 2) ? '已调试' : '待操作'
  const c = tripCount(s, n)
  if (n === 6) return `${done(s)} / ${s.qs.length} 题`
  if (n === 7) {
    const v = tripSaved(s)
    return paperDone(s, v?.paper?.key)
      ? '已独立通过'
      : v?.paper?.started
        ? `${Number(!!v.paper.drill) + Number(!!v.paper.variant)} / 2 题`
        : '换情境'
  }
  const ok = Array.from({ length: c }, (_, i) => !!tripTask(s, n, i)?.passed).filter(Boolean).length
  return ok === c ? '已完成' : ok ? `${ok} / ${c} 问` : `共 ${c} 问`
}
function roomText(s, n, mission, issues) {
  const v = tripSaved(s)
  const level = mission[tripKeys[n]]
  const proper = typeof level?.title === 'function' ? level.title() : level?.title
  const status = roomMark(s, n),
    title = n === 6 ? '自己把解法写出来' : n === 7 ? '从关键一步到陌生变式' : proper
  const issue = issues.find((e) => e.stage === n)
  const special = roomVoices[s.id]?.[n - 1]
  const reminder = tripMode() === 'explore'
  const standard = level?.lead || s.lead
  const target = n === 7 && (tripPapers(s)[v?.paper?.key] || examMatches(s, { playable: true, limit: 1 })[0])
  const actions =
    n === 1 && !complete(s) && !issue
      ? checkEntrance(s)
      : n === 7 && target
        ? btn(esc(examLabel(target.item)) + icon('right', 14), itemAct(target.item), 'text muted')
        : ''
  let voice = reminder
    ? special ||
      (n === 1
        ? mission.intro
        : n === 2
          ? mission.brief
          : n === 6
            ? '我先把提示收起来。从识别条件到综合应用，共四道题。需要时可以随时回看讲解。'
            : n === 7
              ? '先在真题材料里找出决定解法的条件，再独立完成一个变式。最后回到原卷验证。'
              : standard)
    : n === 7
      ? target?.goal || '找出原题条件，检验模型。'
      : n === 2
        ? mission.brief
        : standard
  if (reminder) {
    if (issue)
      voice = `上次这一步的第 ${issue.spot + 1} 问还需要独立重做。${special || '合上解法，先抓住一个能用的条件。'}`
    else if (n === 1 && s.id === 'P03-2' && stat(s.qs[0]).mode === 'diagnostic' && !won(s.qs[0]))
      voice = '传送带上的箱子已经在滑，要看相对滑动方向。墙上的打磨头静止，先想想没有摩擦时它会往哪里滑。'
    else if (n === 2 && v?.operation)
      voice = v.operation.note || '这套设备已经恢复工作了。想换一组参数再对照一次吗？'
    else if (n === 6 && s.transfer && due(s.transfer) && !stat(s.transfer).attempts)
      voice = '距离初次练习已过一周。我把新情境放在了第 5 题。先不翻笔记，看看能否把学过的方法用到这里。'
    else if (n === 7 && paperDone(s, v?.paper?.key))
      voice = '你已经独立完成「' + examLabel(target.item) + '」的两道改编题。可以回看这两问，或对照原卷。'
    else if (n === 1 && portCalls[s.sub]?.id === s.id && db.traveler.introSub === s.sub && !v?.stage)
      voice = portMemory(s)
  }
  const reviewPaper = n === 7 && target && paperDone(s, target.item.key)
  const gap = n === 6 && !flowResume(s) && !placementStatus(s) && exerciseGap(s)
  if (gap)
    voice = '第 ' + (gap.level + 1) + ' 题「' + partName(gap) + '」还没独立完成。合上解法，从原题再试一次。'
  const enter = gap
    ? '重做第 ' + (gap.level + 1) + ' 题'
    : issue
      ? `重做第 ${issue.spot + 1} 问`
      : (n === 7 ? reviewPaper : tripDone(s, n))
        ? n === 2
          ? '再次操作'
          : '回看' + tripSteps[n]
        : ['', '观察现场', '动手试验', '找出规律', '开始推导', '跟着做题', '独立训练', '真题挑战'][n]
  const lead = reminder ? tripSpeak(tripNPC(s), voice) : `<p>${esc(voice)}</p>`
  const subjectLine = title || roomNames[n]
  const linked = gap
    ? 'retry:' + gap.key
    : issue
      ? issue.act
      : reviewPaper
        ? 'go:' + tripRoute(s, 7, 0, target.item.key)
        : 'go:' + tripRoute(s, n)
  return `<div class="room-prompt">
      <div class="room-label"><span>第 ${n} 步　${roomNames[n]}</span><span>${status}</span></div>
      <h2>${esc(subjectLine)}</h2>
      ${lead}
      </div>
      <div class="room-launch">${action(enter, linked)}
       ${actions || (n < 6 ? btn('直接做题' + icon('right', 16), 'go:' + tripRoute(s, 6), 'text muted') : btn(icon('back', 16) + '回看推导', 'go:' + tripRoute(s, 4), 'text muted'))}</div>`
}
function roomSummary(s, mission, cleared, issues) {
  const issue = issues[0]
  const v = tripSaved(s)
  const week = s.transfer && due(s.transfer) && !stat(s.transfer).attempts
  const note = db.journal[s.id]
  const exam = v?.passedPaper && pastItems[v.passedPaper]
  const pass = cleared.length === 7
  const extra = issue
    ? btn(icon('flag', 17) + `错题委托 · ${issues.length}` + icon('right', 14), issue.act, 'text')
    : week
      ? btn(icon('time', 17) + '隔周迁移题' + icon('right', 14), 'go:' + tripRoute(s, 6, 4), 'text')
      : pass && exam
        ? btn('检验原题' + icon('right', 14), itemAct(exam), 'text')
        : ''
  const name = pass ? '七步已走完' : cleared.includes(2) ? '设备已恢复' : '现场任务'
  const site = islandPanorama.keys.indexOf(s.id)
  const summary = pass
    ? '你已完成本关七步。回到原题，在整道题中找出这些步骤。'
    : cleared.includes(2)
      ? (site >= 0 ? portWorks[site] : '已完成这次操作。') +
        (complete(s) ? '四道独立训练已通过。' : '接着用独立训练检验方法。')
      : mission.brief
  return `<section class="room-summary">
      <div><small>${icon(pass ? 'medal' : 'flag', 16)}${name}</small><p>${esc(summary)}</p></div>
      ${extra || btn(icon('map', 17) + '回到关卡地图', 'go:course/' + s.code, 'text muted')}
      </section>
      <div id="roomMemo">${note ? roomMemo(s) : ''}</div>`
}
function roomMemo(s) {
  const note = db.journal[s.id]
  if (!note) return ''
  return `<div class="room-note">
      <small>${icon('note', 16)}${note.day < today() ? esc(dayStamp(note.day)) + ' 的你留下了一条提醒' : '刚才写下的笔记'}</small>
      ${journalText(s.id)}</div>`
}
function questRoom(s, mission, selected) {
  const cleared = tripCleared(s),
    issues = tripCases(s.sub).filter((e) => e.s === s)
  const visits = tripSaved(s)
  let n = selected || tripNext(s),
    pan = 0
  if (!selected && issues.length && tripMode() === 'explore' && visits?.stage === issues[0].stage)
    n = issues[0].stage
  const controls = tripSteps
    .slice(1)
    .map((name, j) => {
      const good = cleared.includes(j + 1)
      return `<button type="button" role="tab" id="room${j + 1}" data-landing="${j + 1}" aria-controls="roomMessage"
        aria-selected="${n === j + 1}" tabindex="${n === j + 1 ? 0 : -1}"
        aria-label="${j + 1}，${roomObjects[j + 1]}，${roomNames[j + 1]}，${roomMark(s, j + 1)}"
        class="${good ? 'cleared' : ''}"><i>${good ? icon('check', 14) : j + 1}</i><span>${name}</span></button>`
    })
    .join('')
  $('app').innerHTML = `
      <div class="quest-heading room-heading"><h1>${esc(s.name)}<small class="room-name"><span>${esc(mission.title)}</span>${cleared.length} / 7 步</small></h1>
      <div>${islandMotion.control()}${journalButton(s.id)}${btn(icon('book', 16) + '<span>知识讲解</span>', 'go:lesson/' + s.id, 'text', 'aria-label="知识讲解"')}</div></div>
      <section class="port-book room-book">
        <div class="room-scene">
          <canvas id="roomStage" role="img" aria-label="${esc(mission.title)}。从左到右依次为${roomObjects.slice(1).join('、')}。可用下方按钮选择。" width="560" height="188"></canvas>
        </div>
        <div class="room-tabs" role="tablist" aria-label="选择一步，回车进入">${controls}</div>
        <div class="room-body" id="roomMessage" role="tabpanel" aria-live="polite" aria-labelledby="room${n}">${roomText(s, n, mission, issues)}</div>
      </section>
      <div class="room-keys">${icon('hand', 15)}<span>点选地点或左右滑动换站</span><span>方向键或 A / D 移动，回车进入。也可以直接点选地点。</span>
       <span>所有步骤都能直接进入</span></div>
      ${roomSummary(s, mission, cleared, issues)}`
  const cv = $('roomStage'),
    panel = $('roomMessage')
  const tabs = [...document.querySelectorAll('[data-landing]')]
  const scene = stationWalk.build(s, { cleared })
  let target = scene.visitor(n),
    x = target,
    ctx,
    last = -1,
    move = 0,
    dir = 1
  function draw(t) {
    const still = !islandMotion.enabled()
    if (still) {
      x = target
      dir = 1
    }
    const dx = target - x
    if (dx && t !== last) {
      dir = dx < 0 ? -1 : 1
      x += dir * min(abs(dx), max(13, ceil(abs(dx) * 0.235)))
      move++
      if (target === x) dir = 1
    }
    last = t
    pan = scene.draw(ctx, t, x, n, target === x ? 0 : move % 4, dir)
  }
  function resize() {
    const w = cv.getBoundingClientRect().width
    const width = w < 460 ? 276 : w < 640 ? 336 : w < 780 ? 430 : 560
    if (ctx && cv.width === width) return
    cv.width = width
    ctx = dockArt.paint(cv)
    islandMotion.drop(cv)
    islandMotion.register(cv, draw)
  }
  function enter() {
    const start = panel.querySelector('.room-launch button')
    if (start) start.click()
  }
  function select(k, focus = false) {
    const j = Math.max(1, Math.min(7, k))
    if (j !== n) {
      n = j
      target = scene.visitor(n)
      move = 0
      for (const [i, tab] of tabs.entries()) {
        tab.setAttribute('aria-selected', String(i === n - 1))
        tab.tabIndex = i === n - 1 ? 0 : -1
      }
      if (!islandMotion.enabled()) draw(last)
      panel.setAttribute('aria-labelledby', 'room' + n)
      panel.innerHTML = roomText(s, n, mission, issues)
      history.replaceState(null, '', '#/' + tripRoute(s) + '/room/' + n)
      harborSound.play('tap')
    }
    if (focus) tabs[n - 1].focus({ preventScroll: true })
  }
  function key(event) {
    if (event.altKey || event.metaKey || event.ctrlKey || $('modal').open || event.defaultPrevented) return
    if (
      event.target.closest?.('input,select,textarea,button:not([data-landing]),a,summary,[contenteditable]')
    )
      return
    const k = event.key
    if (['ArrowRight', 'd', 'D'].includes(k)) select(n + 1, true)
    else if (['ArrowLeft', 'a', 'A'].includes(k)) select(n - 1, true)
    else if (k === 'Home') select(1, true)
    else if (k === 'End') select(7, true)
    else if (k === 'Enter' || k === ' ') {
      if (!event.repeat) enter()
    } else return
    event.preventDefault()
  }
  for (const [i, tab] of tabs.entries())
    tab.onclick = () => {
      if (n === i + 1) enter()
      else select(i + 1, true)
    }
  let tap
  cv.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return
    tap = { x: e.clientX, y: e.clientY, id: e.pointerId }
    cv.setPointerCapture?.(e.pointerId)
  }
  cv.onpointercancel = () => {
    tap = null
  }
  cv.onpointerup = (e) => {
    if (!tap || tap.id !== e.pointerId) return
    const dx = e.clientX - tap.x,
      dy = e.clientY - tap.y
    tap = null
    if (Math.abs(dy) > Math.max(26, Math.abs(dx))) return
    if (Math.abs(dx) > 28) {
      select(n + (dx < 0 ? 1 : -1))
      return
    }
    const bounds = cv.getBoundingClientRect()
    const x = pan + (cv.width * (e.clientX - bounds.left)) / bounds.width
    const k = Math.floor(x / 80) + 1
    if (k === n) enter()
    else select(k)
  }
  resize()
  const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null
  observer?.observe(cv)
  if (!observer) window.addEventListener('resize', resize)
  document.addEventListener('keydown', key)
  closeHarbor = () => {
    islandMotion.drop(cv)
    document.removeEventListener('keydown', key)
    window.removeEventListener('resize', resize)
    observer?.disconnect()
  }
}
