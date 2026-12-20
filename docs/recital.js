'use strict'
// A short set has stable prompts, option orders, and answers. The learner can leave
// between picking an option and moving on without being asked to answer twice.
function openRecital(pool, label, limit = 8, random = true) {
  const list = random ? guideRound(pool, limit) : pool.slice(0, 12)
  if (!list.length) {
    toast('这个范围暂时没有自测题。')
    return
  }
  const sub = ss()
  const submit = () => {
    db.recitals[sub] = {
      keys: list.map((l) => l.id),
      order: list.map(() => shuffle([0, 1, 2])),
      index: 0,
      picks: [],
      start: Date.now(),
      title: label.slice(0, 96),
    }
    save()
    jump('recite/' + sub)
  }
  const prev = db.recitals[sub]
  if (prev) {
    pop(
      '有一组自测还没结束',
      `<p>${esc(prev.title)}，已答 ${prev.picks.length} / ${prev.keys.length} 题。另开一组会结束上次自测，已做题的回顾日期和错题记录都会保留。</p>
       <div class="actions">${btn('继续上次自测', 'go:recite/' + sub, 'btn primary')}<button type="button" class="btn" id="confirmRecital">另开 ${list.length} 题</button></div>`
    )
    $('confirmRecital').onclick = submit
  } else submit()
}
handlers.guideLesson = (id) => openRecital(guideLessonSet(id), bySkill[id].name)
handlers.guideExtra = (id) => openRecital(guideLessonSet(id, true), '拓展 · ' + bySkill[id].name)
handlers.guideDue = () => openRecital(guidePool().filter(leafDue), '手册到期回顾')
const guideInScope = () => [guidePracticeSet(), '在学范围 · ' + rangeName(ss(), currentScope())]
const guideQuickPool = (st) =>
  !st.scope && !st.target && !st.term.trim() && st.facet === 'all'
    ? [...guideInScope(), true]
    : [st.list, guideCaption(st), st.scope === 'current' && !st.term.trim() && st.facet === 'all']
handlers.guideScopeTest = () => openRecital(...guideInScope())
handlers.guideQuick = () => {
  const [pool, label] = guideQuickPool(guideBrowse)
  openRecital(pool, label)
}
handlers.guidePageTest = () =>
  openRecital(guideBrowse.visible, '本页自测 · ' + guideTitle(guideBrowse), 12, false)
handlers.guideChoose = () => {
  const st = guideBrowse
  const useCurrent = guideQuickPool(st)[2]
  const other = [
    st.list,
    guideCaption(st) + (st.scope || st.term || st.target || st.facet !== 'all' ? '' : '（含选修）'),
  ]
  const pools = [
    ...(useCurrent ? [guideInScope(), ...(st.scope === 'current' ? [] : [other])] : [other, guideInScope()]),
    [st.visible, '本页'],
    [guidePool().filter(leafDue), '所有到期项'],
    [guidePool().filter(leafFailed), '等待辨析的手册题'],
    [guidePool().filter((l) => leafLog(l).flag), '手册书签'],
  ].filter(([p]) => p.length)
  pop(
    '手册自测',
    `<div class="guide-choose">
      <label for="reciteFrom">范围</label>
      <select id="reciteFrom">${pools.map(([p, t], i) => `<option value="${i}">${esc(t)} · ${p.length} 条</option>`).join('')}</select>
      <label for="reciteCount">本组题数</label><select id="reciteCount"></select>
      <p>先看题，答完再看讲解。优先抽取待辨析与到期题，余下的按关卡薄弱点和真题统计挑选。</p>
      <button type="button" class="btn primary" id="reciteStart">开始自测${icon('arrow', 16)}</button></div>`
  )
  const from = $('reciteFrom'),
    count = $('reciteCount')
  from.onchange = () => {
    const max = Math.min(12, pools[+from.value][0].length)
    count.innerHTML = Array.from(
      { length: max },
      (_, i) => `<option value="${i + 1}">${i + 1} 题</option>`
    ).join('')
    count.value = Math.min(max, 8)
  }
  from.onchange()
  $('reciteStart').onclick = () => openRecital(...pools[+from.value], +count.value)
}
function recitalProgress(r, done = false) {
  const total = r.keys.length
  return `<div class="recital-track">
      <b>第 ${r.index + 1} / ${total} 题</b>
      <div>${r.keys
        .map((id, i) => {
          const label =
            i < r.picks.length
              ? r.picks[i] === handbook[id].task.key
                ? '已答对'
                : '需巩固'
              : i === r.index && !done
                ? '正在作答'
                : '未作答'
          return `<span title="第 ${i + 1} 题，${label}" aria-label="第 ${i + 1} 题，${label}" class="${i < r.picks.length ? (r.picks[i] === handbook[id].task.key ? 'hit' : 'miss') : i === r.index && !done ? 'now' : ''}"></span>`
        })
        .join('')}</div>
    </div>`
}
function recitalPad(r) {
  const saved = r.scratch?.[r.keys[r.index]]
  return btn(
    icon('pen', 16) + (saved && (saved.grid.length || saved.figure.length) ? '查看草稿' : '草稿纸'),
    'reciteScratch',
    'text pad-open'
  )
}
handlers.reciteScratch = () => showDrawing(document.querySelector('#guideAssess .artboard svg'), 'grid')
function recitalDrawing() {
  const r = db.recitals[ss()]
  if (!r) return null
  r.scratch ??= {}
  return (r.scratch[r.keys[r.index]] ??= { figure: [], grid: [] })
}
function paintRecital(r) {
  const sub = ss(),
    i = r.index,
    l = handbook[r.keys[i]],
    picked = r.picks.length > i
  const exit = btn('保存并退出', 'go:' + guideUrl(sub), 'btn quiet')
  $('app').innerHTML = `
    <div class="guide-bar"><a class="text muted" href="#/${guideUrl(sub)}">${icon('back', 16)}知识手册</a><div class="spacer"></div>${exit}</div>
    <article class="surface recital-desk">
      <header><h1>${pixelArt('pencil', 30)}${subjects[sub]}自测</h1>${recitalProgress(r)}</header>
      <div id="guideAssess">
         <div class="recital-body">
           <div>
            <h2 class="guide-problem" tabindex="-1" id="recitalPrompt">${esc(l.task.prompt)}</h2>
            ${guideFrame(l)}
           </div>
           <div class="recital-options">
             <div class="guide-kicker">选出一个答案<small>A / B / C</small>${recitalPad(r)}</div>
             ${probeOptions(l.task, r.order[i])}
             <div id="leafBeneath" tabindex="-1">${btn('想不起来，看解析', 'guideSkip', 'text muted')}</div>
           </div>
         </div>
         <div id="readAfter"></div>
      </div>
    </article>`
  if (picked) return showRecitalAnswer(r, false)
  for (const el of $('guideAssess').querySelectorAll('[data-forecast]'))
    el.onclick = () => {
      if (!el.disabled && el.isConnected) submitRecital(+el.dataset.forecast)
    }
}
function submitRecital(pick) {
  const r = db.recitals[ss()]
  if (!r || r.index !== r.picks.length || route !== 'recite' || !$('recitalPrompt')) return
  const l = handbook[r.keys[r.index]]
  r.picks.push(pick)
  r.when = Date.now()
  markLeaf(l, pick, true)
  save()
  showRecitalAnswer(r, true)
}
function showRecitalAnswer(r, focus) {
  const l = handbook[r.keys[r.index]],
    pick = r.picks[r.index],
    win = pick === l.task.key
  const box = $('guideAssess')
  const progress = document.querySelector('.recital-track')
  if (progress) progress.outerHTML = recitalProgress(r)
  $('leafBeneath').innerHTML =
    leafResponse(l, box, pick) +
    `<div class="guide-actions">${btn('看原理' + icon('down', 15), 'readBelow', 'text')}${action(r.index + 1 === r.keys.length ? '查看结果' : '下一题', 'reciteNext')}</div>`
  $('readAfter').innerHTML = `<details class="after-reason" ${win ? '' : 'open'}><summary>
      ${pixelArt(l.s.code, 31)}<span>${esc(l.name)}</span>${icon('down', 16)}</summary>
      <div class="after-body">${leafKnowledge(l)}
       <div>${leafNotebook(l)}<div class="guide-bar">${journalButton(l.id)}${leafSave(l)}</div>
       ${guideLessonCard(l)}${bookReference(l)}</div></div></details>`
  if (focus) leafRevealFocus()
}
handlers.readBelow = () => {
  const block = $('readAfter').querySelector('details')
  block.open = true
  block.querySelector('summary').focus({ preventScroll: true })
  block.scrollIntoView({ block: 'start' })
}
handlers.guideSkip = () => submitRecital(-1)
handlers.reciteNext = () => {
  const sub = ss(),
    r = db.recitals[sub]
  if (!r || r.index >= r.picks.length) return
  if (r.index + 1 === r.keys.length) {
    const { scratch, ...result } = r
    db.guideRecaps[sub] = { ...result, finished: today() }
    delete db.recitals[sub]
    save()
    jump('recite/' + sub + '/last', true)
    return
  }
  r.index++
  save()
  paintRecital(r)
  window.scrollTo(0, 0)
  $('recitalPrompt').focus({ preventScroll: true })
}
function recapRecital(r) {
  const misses = r.keys.filter((id, i) => handbook[id].task.key !== r.picks[i])
  const sorted = [...misses, ...r.keys.filter((id) => !misses.includes(id))]
  const row = (id) => {
    const l = handbook[id],
      pick = r.picks[r.keys.indexOf(id)],
      win = pick === l.task.key
    return `<details class="recap-leaf">
        <summary><span class="${win ? '' : 'rust'}">${icon(win ? 'check' : 'repeat', 17)}</span>
          <b>${esc(l.name)}</b>${icon('down', 16)}</summary>
        <p>${esc(l.task.prompt)}</p>${guideFrame(l)}${win ? '' : `<p class="rust">${pick < 0 ? '这道题没有作答' : '你的选择　' + esc(l.task.options[pick])}</p>`}
        <p><strong>参考答案　${esc(l.task.options[l.task.key])}</strong></p>
        <p>${esc(l.task.explanation)}</p>
        <div class="guide-actions">${btn('回到手册' + icon('arrow', 16), 'go:' + guideUrl(l.sub, id), 'text')}${journalButton(id)}</div></details>`
  }
  $('app').innerHTML = `<article class="surface recital-finish">
      <header>${pixelArt(misses.length ? 'idea' : 'badge', 50)}
       <div><small>${dayLabel(r.finished)}　·　${esc(r.title)}</small><h1>答对 ${r.keys.length - misses.length} / ${r.keys.length} 题</h1></div>
      </header>
      <p>${misses.length ? '先看需要巩固的题。换一下选项顺序，再试一次。' : '答对的知识点已安排间隔回顾。下一步可以把原理放回关卡里练。'}</p>
      <div class="actions">${misses.length ? btn('再测这 ' + misses.length + ' 题' + icon('repeat', 16), '', 'btn primary', 'id="recallMisses"') : action('去关卡地图', 'go:course')}
       ${btn('知识手册', 'go:' + guideUrl(), 'btn')}${btn('查看日程', 'calendar', 'text')}${btn('打印本组', '', 'text', 'id="recitePaper"')}</div>
      ${sorted.map(row).join('')}</article>`
  if ($('recallMisses'))
    $('recallMisses').onclick = () =>
      openRecital(
        misses.map((k) => handbook[k]),
        '重测 · ' + r.title.replace(/^重测 · /, ''),
        12
      )
  $('recitePaper').onclick = () =>
    printGuide(
      r.keys.map((k) => handbook[k]),
      r.order
    )
  window.scrollTo(0, 0)
  $('app').focus({ preventScroll: true })
}
pages.recite = (sub, mode) => {
  if (mode === 'last' && db.guideRecaps[ss()]) return recapRecital(db.guideRecaps[ss()])
  const r = db.recitals[ss()]
  if (!r) return jump(guideUrl(), true)
  paintRecital(r)
}
document.addEventListener('keydown', (e) => {
  if (
    !['recite', 'handbook'].includes(route) ||
    e.ctrlKey ||
    e.altKey ||
    e.metaKey ||
    e.isComposing ||
    e.repeat ||
    $('modal').open ||
    !$('guideAssess')
  )
    return
  const k = e.key.toLowerCase()
  if (k === 'enter' && route === 'recite' && e.target === $('leafBeneath')) {
    e.preventDefault()
    handlers.reciteNext()
  }
  const i = ['a', 'b', 'c'].indexOf(k)
  if (i < 0) return
  const opt = $('guideAssess').querySelectorAll('[data-forecast]')[i]
  if (opt && !opt.disabled) {
    e.preventDefault()
    opt.click()
  }
})
function printGuide(list, orders = list.map(() => shuffle([0, 1, 2])), withKeys = false) {
  const question = (l, i) => {
    const t = l.task
    return `<section class="leaf-print">
        <div><b>${i + 1}．${esc(t.prompt)}</b><ol type="A">${orders[i].map((k) => `<li>${esc(t.options[k])}</li>`).join('')}</ol></div>
        ${guideIllustration(l)}</section>`
  }
  const answer = (
    l,
    i
  ) => `<section class="leaf-key"><b>${i + 1}．${'ABC'[orders[i].indexOf(l.task.key)]}　${esc(l.name)}</b>
      <p>${esc(l.task.explanation)}</p><p>注意　${esc(l.limit)}</p></section>`
  paperPreview(
    '手册自测题单',
    subjects[ss()] + ' · 知识手册',
    `<h2>自测　${list.length} 题</h2><p>姓名　　　　　　　　　日期　　　　　　　每题选出一个答案。</p>
        ${list.map(question).join('')}
        ${withKeys ? `<div class="guide-answer-print"><h2>参考答案与解析</h2>${list.map(answer).join('')}</div>` : ''}`,
    btn((withKeys ? '隐藏答案' : '附答案与解析') + icon('sheet', 16), '', 'btn', 'id="guidePaperToggle"')
  )
  $('guidePaperToggle').onclick = () => printGuide(list, orders, !withKeys)
}
handlers.guidePrint = () => printGuide(guideBrowse.visible)
handlers.guideScopedDue = () => openRecital(guidePracticeSet().filter(leafDue), '在学范围 · 到期回顾')
