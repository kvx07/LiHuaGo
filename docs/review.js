'use strict'
const modeInfo = {
  stage: ['阶段复习', '限定学校目前学到的范围，混排基础判断、计算与变式题。'],
  one: ['一轮复习', '按考点成对练习。对比同一方法在基础题和变式题中的用法，优先补薄弱项。'],
  two: ['二轮复习', '隐藏考点与章节，混合跨章题和纸笔综合题。计时包含离开页面的时间，超时仍可作答。'],
}
function smart(qs, n) {
  const list = shuffle(qs).sort((a, b) => value(b) - value(a)),
    used = new Set(),
    arr = []
  function value(q) {
    return (missed(q) ? 50 : due(q) ? 35 : stat(q).attempts ? 0 : 16) + examScore(q.s) / 10
  }
  for (const q of list)
    if (!used.has(q.s)) {
      arr.push(q)
      used.add(q.s)
    }
  return [...arr, ...list.filter((q) => !arr.includes(q))].slice(0, n)
}
function upcoming() {
  const qs = subQuestions(),
    group = new Map()
  for (const q of qs) {
    const d = stat(q).due ?? (q.level === 4 ? firstSeen(q.s) + 7 : Infinity)
    if (!Number.isFinite(d)) continue
    const days = Math.max(0, d - today())
    if (!group.has(days)) group.set(days, [])
    group.get(days).push(q)
  }
  return [...group.entries()].sort((a, b) => a[0] - b[0])
}
pages.review = () => {
  const q = subQuestions(),
    arr = upcoming(),
    a = arr[0]?.[0] === 0 ? arr[0][1] : [],
    used = q.filter((t) => stat(t).attempts)
  const sub = ss(),
    last = db.reports.find((r) => r.sub === sub)
  $('app').innerHTML =
    title(
      '复习计划',
      '优先订正错题，再隔开时间检查是否仍能独立作答。',
      btn(icon('time') + '训练记录', 'report', 'btn')
    ) +
    '<div class="split reviewbody"><section><div class="surface duecard"><div class="eyebrow">' +
    icon('repeat') +
    ' 今日到期</div><h2>' +
    a.length +
    ' <small>题</small></h2><p>' +
    (a.length
      ? '含 ' +
        a.filter((q) => q.level === 4 && !stat(q).attempts).length +
        ' 道新的迁移题。每组最多 8 题，错题会优先出现。'
      : used.length
        ? '今天没有到期任务。也可以按学校进度自主安排复习。'
        : '完成第一组训练后，系统会按作答情况安排下次回顾。') +
    '</p>' +
    (a.length
      ? action('开始回顾', 'due')
      : action(used.length ? '继续学习' : '入岛诊断', used.length ? 'go:home' : 'diag')) +
    '</div>' +
    '<div class="sect">' +
    cardsHeader('自主组卷') +
    '<div class="surface list">' +
    Object.entries(modeInfo)
      .map(([k, [t, d]], i) =>
        btn(
          '<span class="idx">0' +
            (i + 1) +
            '</span><span class="skillmain"><b>' +
            t +
            '</b><small>' +
            d +
            '</small></span>' +
            icon('right'),
          'config:' + k,
          'skillrow'
        )
      )
      .join('') +
    '</div></div>' +
    pathsPane() +
    '</section>' +
    '<aside>' +
    cardsHeader('复习日程') +
    '<div class="surface pane">' +
    (arr.length
      ? arr
          .map(
            ([n, a]) =>
              '<div class="schedule"><span>' +
              (n === 0 ? '今天' : n === 1 ? '明天' : n + ' 天后') +
              '</span><b>' +
              a.length +
              ' 题</b></div>'
          )
          .join('')
      : '<p class="muted">还没有计划。答题后，能在这里看到到期的题量。</p>') +
    '<p class="muted ruletext">独立答对后，间隔按 1、3、7、14、30 天逐步拉长。做错或使用提示会在次日回顾。首次学习一周后，再用新情境检查迁移。</p></div>' +
    '<div class="sect">' +
    cardsHeader('掌握情况') +
    '<div class="surface pane"><b>' +
    subSkills().filter(complete).length +
    ' 关通过　·　' +
    subSkills().filter(mastered).length +
    ' 关稳定</b><p class="muted ruletext">独立完成四阶训练算过关。过关且在首次学习至少七天后独立完成迁移题，记为稳定。</p>' +
    (last ? btn('查看上次结果' + icon('arrow'), 'go:result/' + last.date, 'text') : '') +
    '</div></div>' +
    recallPanel() +
    '</aside></div>'
}
handlers.diag = () => {
  pop(
    subjects[ss()] + '入岛诊断',
    '<p>用 6 道短题检查基础判断和计算。不会的题可以直接跳过，完成后按失分点推荐下一关。</p><label class="field">当前学习范围<select id="diagScope"><option value="main">必修与选择性必修</option><option value="comp">只看必修</option><option value="first">必修第一册</option></select></label><div class="actions">' +
      action('开始诊断', 'diagnose') +
      '</div>'
  )
}
handlers.diagnose = () => {
  const chosen = $('diagScope').value
  const pool = mainS().filter(
    (s) =>
      s.priority < 3 &&
      (chosen === 'first' ? s.ch.i === 0 : chosen === 'comp' ? s.ch.book.startsWith('必修') : true)
  )
  const bybook = []
  for (const s of shuffle(pool).sort(byFocus)) {
    bybook[s.ch.i] ??= []
    bybook[s.ch.i].push(s)
  }
  const first = bybook.filter(Boolean).map((s) => s[0]),
    rest = shuffle(pool.filter((s) => !first.includes(s))).sort(byFocus)
  const list = [...first, ...rest].slice(0, 6)
  const qs = list.map(
    (s, i) =>
      s.qs.find((q) => q.level === i % 2 && q.type !== 'written') ||
      s.qs.find((q) => q.type !== 'written') ||
      s.qs[0]
  )
  start(qs, 'diagnostic')
}
handlers.due = () => {
  const qs = subQuestions().filter(due)
  if (!qs.length) {
    pop(
      '还没有到期任务',
      '<p>独立完成练习后，明天会安排第一次回想。你也可以现在按章节组一份练习。</p><div class="actions">' +
        action('选择复习范围', 'config:stage') +
        btn('查看日程', 'go:review', 'btn') +
        '</div>'
    )
    return
  }
  start(smart(qs, 8), 'due')
}
handlers.chapter = (code) =>
  start(
    smart(
      chapters[code].list.flatMap((s) => s.qs),
      6
    ),
    'chapter',
    chapters[code].title + ' · 章测'
  )
handlers.config = (k) => {
  const [name, desc] = modeInfo[k]
  const opts = books[ss()]
    .map(([title], i) => '<option value="' + i + '">' + esc(title) + '</option>')
    .join('')
  pop(
    name,
    '<p>' +
      desc +
      '</p><label class="field">复习范围<select id="scope"><option value="main">全部主线</option><option value="comp">全部必修</option>' +
      opts +
      '</select></label><div id="chapterChoice"></div><label class="field">组卷数量<select id="quantity"><option value="4">4 题</option><option value="8" selected>8 题</option><option value="12">12 题</option></select></label>' +
      (k === 'two'
        ? '<label class="field">建议用时<select id="target"><option value="600">10 分钟</option><option selected value="1200">20 分钟</option><option value="2400">40 分钟</option></select></label>'
        : '') +
      '<p id="count" class="muted"></p><div class="actions">' +
      action('开始复习', 'assemble:' + k) +
      '</div>'
  )
  $('scope').onchange = () => {
    const ch = Object.values(chapters).filter((ch) => ch.sub === ss() && String(ch.i) === $('scope').value)
    $('chapterChoice').innerHTML = ch.length
      ? '<label class="field">指定章节<select id="pickChapter"><option value="">整册</option>' +
        ch.map((c) => '<option value="' + c.code + '">' + esc(c.title) + '</option>').join('') +
        '</select></label>'
      : ''
    if ($('pickChapter')) $('pickChapter').onchange = update
    update()
  }
  function update() {
    $('count').textContent = '本次可选 ' + poolFor(k).length + ' 道题。范围内题量不足时按实际数量出题。'
  }
  update()
}
function poolFor(k) {
  const sc = $('scope').value,
    unit = $('pickChapter')?.value
  const list = subSkills().filter(
    (s) =>
      !s.custom &&
      (!unit || s.code === unit) &&
      (sc === 'main' ? mainline(s) : sc === 'comp' ? s.ch.book.startsWith('必修') : s.ch.i === +sc)
  )
  const pool = list.flatMap((s) => s.qs)
  return pool.filter((q) => (k === 'stage' ? q.level < 3 : k === 'one' ? true : q.level >= 2))
}
handlers.assemble = (k) => {
  const count = +$('quantity').value,
    pool = poolFor(k)
  let qs = smart(pool, count)
  if (k === 'one') {
    const selected = smart(
      pool.filter((q) => q.level > 0),
      Math.ceil(count / 2)
    )
    const first = selected.flatMap((q) => [
      ...q.s.qs
        .filter((t) => t !== q)
        .sort((a, b) => Number(missed(b)) - Number(missed(a)) || a.level - b.level)
        .slice(0, 1),
      q,
    ])
    qs = [...new Set([...first, ...qs, ...pool])].slice(0, count)
  }
  if (k === 'two') {
    const hard = smart(
      pool.filter((q) => q.level === 3),
      Math.ceil(count / 2)
    )
    qs = shuffle([
      ...hard,
      ...smart(
        pool.filter((q) => !hard.includes(q)),
        count - hard.length
      ),
    ])
  }
  start(qs, k, modeNames[k], k === 'two' ? +$('target').value : 0)
}
handlers.report = () => {
  const list = db.reports.filter((r) => r.sub === ss()),
    taken = db.history.filter(([id]) => id.charAt(0) === ss())
  pop(
    subjects[ss()] + '训练记录',
    '<p>共作答 ' +
      taken.length +
      ' 次，独立完成 ' +
      taken.filter((r) => r[2]).length +
      ' 次。用时仅统计答题页面停留时间。</p>' +
      (list.length
        ? list
            .map((r) =>
              btn(
                '<div><b>' +
                  esc(r.name) +
                  '</b><small>' +
                  new Date(r.date).toLocaleDateString('zh-CN') +
                  ' · ' +
                  modeNames[r.mode] +
                  '</small></div><span>' +
                  r.keys.filter((k) => r.results[k].ok && !r.results[k].help).length +
                  ' / ' +
                  r.keys.length +
                  '</span>' +
                  icon('right'),
                'go:result/' + r.date,
                'reportrow'
              )
            )
            .join('')
        : '<p>完成整组练习后，可查看每题的依据和得分情况。</p>') +
      '<p class="muted">本机保留最近 50 组报告与 4500 次答题记录。</p>'
  )
}
let errorTab = 0,
  reasonFilter = ''
function errList() {
  return subQuestions()
    .filter(
      (q) =>
        [missed(q), stat(q).miss > 0 && won(q), db.star[q.key], stat(q).help][errorTab] &&
        (!reasonFilter || stat(q).error === reasonFilter)
    )
    .sort((a, b) => (stat(b).day ?? 0) - (stat(a).day ?? 0))
}
pages.errors = () => {
  const all = errList()
  $('app').innerHTML =
    title(
      '错题本',
      '独立重做正确后，题目会移到「已订正」。收藏和错因保存在本机。',
      all.length ? action('重练本组', 'retryGroup') : ''
    ) +
    '<div class="tools between"><div class="segments">' +
    ['待订正', '已订正', '收藏', '用过提示']
      .map((s, i) => btn(s, 'errtab:' + i, errorTab === i ? 'active' : ''))
      .join('') +
    '</div><select id="errReason" aria-label="筛选错因"><option value="">全部错因</option>' +
    errTypes
      .map((v) => '<option ' + (reasonFilter === v ? 'selected' : '') + '>' + v + '</option>')
      .join('') +
    '</select></div>' +
    (all.length
      ? '<p class="muted">共 ' +
        all.length +
        ' 题，每次最多重练 8 题。</p>' +
        all
          .map(
            (q) =>
              '<article class="surface mistake"><div class="flex between"><small>' +
              esc(q.s.name) +
              '　·　' +
              (stages[q.level] || '迁移') +
              (stat(q).error ? '　/　' + esc(stat(q).error) : '') +
              '</small>' +
              star(q) +
              '</div><div>' +
              esc(q.text) +
              '</div>' +
              diagram(q) +
              (q.type === 'pick' ? '<p class="muted">' + esc(runOptions(q)) + '</p>' : '') +
              '<div class="flex between">' +
              btn('看解析', 'explain:' + q.key, 'text') +
              btn('重新作答' + icon('arrow', 16), 'retry:' + q.key, 'text') +
              '</div></article>'
          )
          .join('')
      : blank(
          reasonFilter
            ? '没有匹配的记录'
            : ['暂时没有待订正题', '还没有订正记录', '还未收藏题目', '还没有用过提示的题目'][errorTab],
          reasonFilter ? '可以切换错因筛选。' : '从一组重点题开始，检查你能否独立解出。',
          '前往课程',
          'go:course'
        ))
  $('errReason').onchange = (e) => {
    reasonFilter = e.target.value
    render(false)
  }
}
function runOptions(q) {
  return shuffle(q.ans).join('　/　')
}
handlers.errtab = (i) => {
  errorTab = +i
  reasonFilter = ''
  render(false)
}
handlers.explain = (k) => {
  const q = questions[k]
  pop(
    q.s.name,
    '<h3>参考答案</h3>' +
      answerText(q) +
      '<p>' +
      esc(q.solution) +
      '</p>' +
      principle(q.s) +
      action('重做此题', 'retry:' + q.key)
  )
}
handlers.retry = (k) => start([questions[k]], 'wrong')
handlers.retryGroup = () => start(smart(errList(), 8), errorTab === 2 ? 'favorite' : 'wrong')
