'use strict'
function customValid(c) {
  if (
    !c ||
    !Object.hasOwn(chapters, c.code) ||
    !/^([PC])\d\d$/.test(c.code) ||
    ![c.name, c.text, c.hint, c.solution].every((x) => typeof x === 'string' && x.trim() && x.length < 4000)
  )
    return false
  let a = c.answer
  const texts = (t) =>
    Array.isArray(t) && t.every((x) => typeof x === 'string' && x.trim() && x.length < 1000)
  return (
    Number.isFinite(a) ||
    (texts(a) && [3, 4].includes(a.length) && new Set(a).size === a.length) ||
    (texts(a?.points) && a.points.length > 0 && a.points.length <= 12)
  )
}
function loadCustom() {
  db.custom.filter(customValid).forEach((c, i) => {
    skill(c.code, c.name, 2, c.hint, c.solution, c.name, '注意题设条件和单位。', [
      [c.text, c.answer, c.hint, c.solution],
    ])
    const s = skills.at(-1)
    s.custom = true
  })
}
function download(data, filename) {
  const obj = URL.createObjectURL(
    new Blob([JSON.stringify(data, null, data?.app === 'LiHuaGo' ? 0 : 2)], { type: 'application/json' })
  )
  const a = document.createElement('a')
  a.href = obj
  a.download = filename + '.json'
  a.click()
  setTimeout(() => URL.revokeObjectURL(obj), 3000)
}
function motionPanel() {
  const options = [
    ['auto', '跟随系统'],
    ['play', '播放'],
    ['pause', '静止'],
  ]
  const pick = db.motion || 'auto'
  return `<section class="motion-panel"><h3>场景动画</h3>
  <div class="actions" role="group" aria-label="海岛场景动画">
    ${options.map(([key, label]) => btn(label, 'sceneMode:' + key, 'btn', 'aria-pressed="' + (pick === key) + '"')).join('')}
  </div><label><input type="checkbox" id="liteMode" ${db.lite ? 'checked' : ''}>轻量画质</label>
  <p>降低海岛动画帧率，保留实验和模型演示。</p></section>`
}
handlers.sceneMode = (mode) => {
  if (!['auto', 'play', 'pause'].includes(mode)) return
  if (mode === 'auto') delete db.motion
  else db.motion = mode
  document
    .querySelectorAll('.motion-panel button')
    .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.act === 'sceneMode:' + mode)))
  islandMotion.refresh()
  save()
}
handlers.settings = () => {
  const count = skills.filter((s) => !s.custom).length
  pop(
    '学习设置',
    '<div class="settings-help">' +
      btn(pixelArt('compass', 25) + '使用指南', 'tour', 'text') +
      btn(icon('map', 17) + '范围、阶段与时长', 'range', 'text') +
      '</div>' +
      shorePicker() +
      motionPanel() +
      '<h3>本机进度</h3><p>学习记录保存在当前浏览器。清理站点数据或切换设备前，请先导出。恢复备份将替换本机记录。</p><div class="actions">' +
      btn('导出进度', 'backup') +
      btn('恢复备份', 'restore') +
      '</div>' +
      safetyCopies.manager() +
      '<section id="offlineSettings">' +
      offline.panel() +
      '</section>' +
      '<h3>教师题库 · ' +
      db.custom.length +
      ' 题</h3><p>导入原创练习，放入指定章节。选择题的第一项设为正确答案，展示时自动打乱。数值题不写单位，主观题按得分点自评。</p><div class="actions">' +
      btn('下载模板', 'template') +
      btn('导入题目', 'upload') +
      (db.custom.some((c) => c.code[0] === ss()) ? btn('练习自编题', 'teacher', 'btn primary') : '') +
      '</div><p role="status" class="importstatus" id="message"></p>' +
      '<h3>关于理化岛</h3><p>按人教版高中教材组织 ' +
      count +
      ' 个考点和专题，覆盖 47 章主线及选修拓展。闯关题为原创训练。真题库单独标明原卷出处、题号、教学难度和统计方法。主攻标签依据整卷样本排序。实验模拟参照 2017 年版 2020 年修订课标，考试范围以当地当届要求为准。</p><a href="https://github.com/kvx07/LiHuaGo" target="_blank" rel="noopener" class="text">项目仓库与问题反馈 ' +
      icon('arrow', 16) +
      '</a>'
  )
  $('liteMode').onchange = (e) => {
    db.lite = e.target.checked
    islandMotion.refresh()
    save()
  }
}
handlers.teacher = () =>
  start(
    subSkills()
      .filter((s) => s.custom)
      .flatMap((s) => s.qs),
    'custom'
  )
handlers.backup = () => {
  download({ app: 'LiHuaGo', version: 1, data: db }, 'LiHuaGo-' + new Date().toISOString().slice(0, 10))
  safetyCopies.mark()
  const label = $('lastCopy') || document.querySelector('.copy-entry small')
  if (label) label.textContent = safetyCopies.status()
}
handlers.template = () => {
  const code = ss() === 'P' ? 'P05' : 'C01'
  download(
    chapters[code].list[1].qs.map((q) => ({
      code,
      name: '自编 · ' + q.s.name,
      text: q.text,
      answer: q.ans,
      hint: q.hint,
      solution: q.solution,
    })),
    'LiHuaGo-questions'
  )
}
function selectJSON(callback) {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = '.json,application/json'
  input.onchange = async () => {
    const file = input.files[0]
    if (!file) return
    try {
      if (file.size > 16000000) throw Error()
      const data = JSON.parse(await file.text())
      callback(data)
    } catch {
      if ($('message'))
        $('message').textContent = '无法读取文件。请检查 JSON 格式、章节和答案，文件应小于 16 MB。'
      else toast('文件未通过检查，当前进度已保留。')
    }
  }
  input.click()
}
function replaceData(next) {
  pauseTime()
  if (!replaceProgress(next)) {
    closePop()
    toast('导入未完成，当前存档已保留。')
    return
  }
  location.reload()
}
handlers.upload = () =>
  selectJSON((list) => {
    if (
      !Array.isArray(list) ||
      !list.length ||
      !list.every(customValid) ||
      db.custom.length + list.length > 500
    )
      throw Error()
    const extra = list.filter(
      (c, i) => list.findIndex((t) => t.text === c.text) === i && !db.custom.some((t) => t.text === c.text)
    )
    if (!extra.length) {
      $('message').textContent = '题目已存在。'
      return
    }
    replaceData({ ...db, custom: [...db.custom, ...extra] })
  })
// Drawing files contain arrays of [palette index, x0 y0 ...] in a fixed 0–1000 space.
function validInk(run) {
  const ink = run.scratch || {}
  return Object.keys(ink).every((key) => {
    if (!run.keys.includes(key)) return false
    const sheet = ink[key]
    return ['figure', 'grid'].every((name) => {
      const list = sheet?.[name]
      return (
        Array.isArray(list) &&
        list.length <= 120 &&
        list.every((pair) => {
          if (!Array.isArray(pair) || pair.length !== 2 || ![0, 1, 2].includes(pair[0])) return false
          const path = pair[1]
          return (
            Array.isArray(path) &&
            path.length >= 2 &&
            path.length <= 1600 &&
            path.length % 2 === 0 &&
            path.every((n) => Number.isInteger(n) && n >= 0 && n <= 1000)
          )
        })
      )
    })
  })
}
function validAnswerTools(run) {
  if (run.scope != null && !validScope(run.keys[0]?.[0], run.scope)) return false
  if (!validInk(run) || !validDeferred(run)) return false
  return [run.ruledOut, run.marked].every((map) =>
    Object.entries(map || {}).every(
      ([k, values]) =>
        run.keys.includes(k) &&
        Array.isArray(values) &&
        values.every((n) => Number.isInteger(n) && n >= 0 && n < 12)
    )
  )
}
let backup
handlers.restore = () => selectJSON(reviewBackup)
function reviewBackup(obj) {
  const x = obj?.data
  if (
    obj?.app !== 'LiHuaGo' ||
    obj.version !== 1 ||
    !x ||
    !['P', 'C'].includes(x.subject) ||
    !Array.isArray(x.custom) ||
    x.custom.length > 500 ||
    !x.custom.every(customValid)
  )
    throw Error()
  const arrays = ['history', 'reports'],
    maps = [
      'answers',
      'experiments',
      'star',
      'last',
      'runs',
      ...[
        'insights',
        'drills',
        'hands',
        'episodes',
        'scratch',
        'direction',
        'benches',
        'practicalDone',
        'examStudy',
        'seen',
        'memory',
        'scope',
        'focus',
        'journal',
        'probes',
        'treks',
        'pairs',
        'cases',
        'guideLog',
        'recitals',
        'guideRecaps',
        'activity',
        'originals',
        'examWork',
        'sheets',
        'sheetLog',
      ].filter((k) => Object.hasOwn(x, k)),
    ]
  if (
    !arrays.every((k) => Array.isArray(x[k])) ||
    !maps.every((k) => x[k] && typeof x[k] === 'object' && !Array.isArray(x[k]))
  )
    throw Error()
  const validId = (k) => typeof k === 'string' && /^[PC]\d{2}-\d{1,3}_[0-4]$/.test(k)
  if (
    !Object.keys(x.answers).every(
      (k) =>
        validId(k) &&
        x.answers[k] &&
        Number.isInteger(x.answers[k].day) &&
        typeof x.answers[k].error === 'string' &&
        (!x.answers[k].obstacle || validObstacle(x.answers[k].obstacle))
    ) ||
    !x.history.every((t) => Array.isArray(t) && validId(t[0])) ||
    !x.reports.every(
      (r) =>
        Array.isArray(r.keys) &&
        r.keys.length > 0 &&
        new Set(r.keys).size === r.keys.length &&
        r.keys.every((k) => validId(k) && r.results[k] && Number.isFinite(r.results[k].time)) &&
        (!r.flags || (Array.isArray(r.flags) && r.flags.every((k) => r.keys.includes(k)))) &&
        Number.isSafeInteger(r.date) &&
        Array.isArray(r.weak)
    ) ||
    Object.values(x.runs).some(
      (r) =>
        !Array.isArray(r.keys) ||
        !r.keys.every(validId) ||
        !Number.isInteger(r.index) ||
        !r.keys[r.index] ||
        !r.results ||
        !r.order ||
        !r.draft ||
        !r.time
    ) ||
    Object.entries(x.scope || {}).some(([sub, scope]) => !validScope(sub, scope)) ||
    (x.lite !== undefined && typeof x.lite !== 'boolean') ||
    (x.motion != null && !['play', 'pause'].includes(x.motion)) ||
    Object.values(x.focus || {}).some(
      (list) => !Array.isArray(list) || list.some((id) => !/^([PC])\d\d-\d+$/.test(id))
    ) ||
    Object.values(x.last).some((id) => !/^([PC])\d\d-\d+$/.test(id))
  )
    throw Error()
  const ids = new Set(Object.keys(questions).filter((k) => !questions[k].s.custom))
  const counts = Object.fromEntries(
    Object.values(chapters).map((ch) => [ch.code, ch.list.filter((s) => !s.custom).length])
  )
  for (const c of x.custom) ids.add(c.code + '-' + ++counts[c.code] + '_0')
  const modes = (r) => Object.hasOwn(modeNames, r.mode) && ['P', 'C'].includes(r.sub ?? x.subject)
  if (
    !validVoyages(x) ||
    !validInsights(x.insights) ||
    !validDrills(x.drills) ||
    !validEpisodes(x.episodes) ||
    !validHands(x.hands) ||
    !validScratch(x.scratch) ||
    !validDirection(x.direction) ||
    !validJournal(x, ids) ||
    !validRecall(x.memory) ||
    !validTreks(x.treks) ||
    !validPairs(x.pairs) ||
    !validCases(x.cases) ||
    !validHandbook(x) ||
    !validActivity(x.activity) ||
    !validAnswerSheets(x) ||
    !validReading(x.examWork) ||
    !validBenches(x.benches) ||
    x.reports.some(
      (r) =>
        !modes(r) ||
        r.keys.some((k) => !ids.has(k)) ||
        !r.weak.every((id) => typeof id === 'string' && ids.has(id + '_0')) ||
        !Number.isFinite(r.duration)
    ) ||
    Object.values(x.runs).some(
      (r) =>
        !modes(r) ||
        !r.help ||
        !r.revealed ||
        !validAnswerTools(r) ||
        !Number.isFinite(r.start) ||
        r.keys.some(
          (k) =>
            !ids.has(k) || (r.order[k] && (!Array.isArray(r.order[k]) || !r.order[k].every(Number.isInteger)))
        )
    )
  )
    throw Error()
  backup = x
  pop(
    '恢复本机记录',
    '<p>备份中有 ' +
      Object.keys(x.answers).length +
      ' 道训练题的记录、' +
      Object.values(x.guideLog || {}).filter((log) => log.tries).length +
      ' 条手册自测记录和 ' +
      x.custom.length +
      ' 道自编题。恢复后，本机现有记录将被替换。</p><div class="actions">' +
      btn('取消', 'close') +
      btn('确认恢复', 'applyBackup', 'btn primary') +
      '</div>'
  )
}
handlers.applyBackup = async (el) => {
  if (!backup || el?.disabled) return
  if (el) el.disabled = true
  const before = backup
  await safetyCopies.prior()
  if (!el || (el.isConnected && $('modal').open && backup === before)) replaceData(before)
}
