'use strict'
// 对应实验与真正考查的方法，检索时可跨教材章节。
const labTopics = [
  'P02-1 P01-2',
  'P03-1 P33-1',
  'P03-3',
  'P04-1 P33-1',
  'P08-3',
  'P05-2',
  'P06-1',
  'P10-2',
  'P11-1',
  'P11-1 P11-3',
  'P11-3 P11-2',
  'P12-3 P33-2',
  'P14-2',
  'P15-2',
  'P17-1',
  'P17-2',
  'P19-1 P13-1',
  'P20-2',
  'P22-2 P22-1',
  'P23-2',
  'P24-1 P33-1',
  'C02-5',
  'C03-1 C01-4',
  'C05-1',
  'C08-1 C01-3 C21-1',
  'C04-2',
  'C06-3 C10-1 C25-3',
  'C06-2 C12-1',
  'C07-1 C14-1 C17-1',
  'C07-2 C18-2',
  'C12-3',
  'C12-1 C06-2',
  'C10-3 C10-4 C26-2',
  'C11-4 C11-3',
  'C11-2',
  'C15-5',
  'C07-2 C18-4 C16-3',
  'C18-2 C18-3',
  'C19-1 C07-3',
].map((s) => s.split(' '))
function labButtons(s) {
  const station = labFor(s)
  return (
    (station ? btn(icon('flask') + stations[station][1], 'go:lab/' + station, 'text') : '') +
    labTopics
      .map((list, i) =>
        list.includes(s.id)
          ? btn(
              icon(db.practicalDone[i] ? 'check' : 'lens', 17) + esc(experimentsList[i][1]),
              'go:lab/experiment/' + i,
              'text'
            )
          : ''
      )
      .join('')
  )
}
function teachingVisual(s) {
  if (s.custom) return ''
  return s.sub === 'P' ? conceptPhysics(s) : conceptChemistry(s)
}
function hintLesson(s) {
  const n = notes[s.id]
  return n
    ? `<div class="hintlesson"><b>${esc(n.question)}</b>${teachingVisual(s)}<p>${n.steps.map(esc).join('</p><p>')}</p></div>`
    : ''
}
function lessonActions(s) {
  const run = currentRun()
  return (
    '<div class="actions">' +
    (run ? action('继续上一组', 'resume') : '') +
    (run?.mode === 'lesson' && run.keys.includes(s.qs[0].key)
      ? ''
      : btn('开始闯关' + icon('arrow'), 'learn:' + s.id, run ? 'btn' : 'btn primary')) +
    '</div>'
  )
}
function flashQuestion(s) {
  const alternatives = shuffle(
    [
      ...new Set([
        ...shuffle(s.ch.list),
        ...shuffle(mainS().filter((t) => t.ch.i === s.ch.i)),
        ...shuffle(mainS()),
      ]),
    ]
      .filter((t) => !t.custom && t !== s)
      .slice(0, 2)
      .concat(s)
  )
  return (
    '<p>看到下面的条件，优先调用哪一个模型或方法？</p><p class="formula">' +
    esc(s.lead) +
    '</p><div class="recalloptions">' +
    alternatives.map((t) => btn(esc(t.name), 'recognize:' + s.id + ':' + t.id, 'btn')).join('') +
    '</div><p role="status" class="matchresult"></p>'
  )
}
handlers.recognize = (id, pick, el) => {
  const ok = id === pick,
    target = el.parentElement.nextElementSibling
  target.textContent = ok
    ? '找到了。' + bySkill[id].rule
    : '再对比一下。选择“' + bySkill[pick].name + '”时的提示是“' + bySkill[pick].lead + '”'
  el.classList.add(ok ? 'matched' : 'mismatch')
  if (ok) for (const b of el.parentElement.children) b.disabled = true
}
handlers.flipStudy = (id, el) => {
  const hidden = ($('preview').hidden = !$('preview').hidden)
  el.innerHTML = icon(hidden ? 'eye' : 'repeat') + (hidden ? '还原讲解' : '遮住讲解自测')
  if (hidden) {
    $('recall').open = true
    $('check').open = false
    $('flash').innerHTML = flashQuestion(bySkill[id])
  }
}
function featuredQuestions(s) {
  const a = topicStats[s.id],
    all = [...a.items, ...fieldExamples.filter((it) => it.ids.includes(s.id))]
  if (!all.length) return '<p class="muted">当前样本未记录这一考点，可先做上方例题和闯关练习。</p>'
  const first = all.find((it) => it.ids[0] === s.id) || all[0]
  return (
    questionCard(first, s.id) +
    (all.length > 1
      ? btn(
          '查看全部 ' + all.length + ' 道关联真题' + icon('right', 15),
          'go:exams/' + s.sub + '/' + s.id,
          'text'
        )
      : '')
  )
}
pages.lesson = (id) => {
  const s = bySkill[id],
    n = notes[id]
  if (!s || !n) return jump('course', true)
  const a = topicStats[id],
    labs = labButtons(s)
  $('app').innerHTML = `
    <div class="lessontrail">${btn(icon('back', 16) + esc(s.ch.book + ' · ' + s.ch.title), 'go:course/' + s.code, 'text muted')}
    ${btn(icon('chart') + '考频与真题', 'go:exams/' + s.sub + '/' + id, 'text')}</div>
    ${title(s.name, s.why, lessonActions(s))}
    <div class="studygrid">
      <section>
        <article class="surface pagepiece">
          <div class="rowhead"><h2>${icon('book')}知识讲解</h2>${btn(icon('repeat') + '遮住讲解自测', 'flipStudy:' + id, 'text')}</div>
          <div id="preview">
            <h3 class="inquiry">${esc(n.question)}</h3>
            <div class="teachingfig">${teachingVisual(s)}</div>
            <ol class="derivation">${n.steps.map((v) => '<li>' + esc(v) + '</li>').join('')}</ol>
            <div class="formula">${esc(s.rule)}</div><p><b>留意条件　</b>${esc(s.trap)}</p>
          </div>
          <details class="recall" id="recall"><summary>${icon('target')}辨认模型与回忆原理${icon('down')}</summary>
            <div id="flash">${flashQuestion(s)}</div>
            <p><b>用自己的话说　</b>${esc(n.recall)}</p>
            <details class="solution" id="check"><summary>核对要点${icon('down', 15)}</summary>
              <p>${esc(n.check)}</p>${selfRate('lesson', id, db.seen[id])}
            </details>
          </details>
        </article>
        <article class="surface pagepiece">
          <h2>${icon('pen')}例题推演</h2><p>${esc(n.example)}</p>
          <details class="solution"><summary>看解题过程${icon('down', 15)}</summary><p>${esc(n.solution)}</p></details>
          <div class="actions">${lessonActions(s)}${progress(s)}</div>
        </article>
      </section>
      <aside>
        <section class="surface pagepiece">
          <div class="rowhead"><h2>${icon('sheet')}真题怎么考</h2>${btn('统计口径', 'examMethod', 'text muted')}</div>
          <div class="frequency">${a.hits} / ${a.total} 卷出现　·　主考点卷均 ${rankFmt(a.average)} 分</div>
          ${featuredQuestions(s)}
        </section>
        ${labs ? '<section class="surface pagepiece"><h2>' + icon('flask') + '动手验证</h2><div class="related">' + labs + '</div></section>' : ''}
        <section class="surface pagepiece"><h2>${icon('path')}同章串联</h2>
          <div class="related">${s.ch.list
            .filter((t) => t !== s && !t.custom)
            .map((t) =>
              btn(icon(complete(t) ? 'check' : 'right', 15) + esc(t.name), 'go:lesson/' + t.id, 'text')
            )
            .join('')}
          ${btn(icon('layers', 16) + '本章速记', 'memorize:' + s.code, 'text')}${btn(icon('pen', 16) + '章节测试', 'chapter:' + s.code, 'text')}</div>
        </section>
      </aside>
    </div>`
}
