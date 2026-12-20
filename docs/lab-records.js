'use strict'
// A saved measurement contains text and typed controls only. No imported HTML.
const labNotes = (key) => (/^lab-\d{1,2}$/.test(key) ? experimentsList[Number(key.split('-')[1])] : null)
const labMemoKey = (index) => 'lab-' + index
function labAnswer(entry, task, choice) {
  const old = entry.test
  return {
    choice,
    tries: (old?.tries || 0) + 1,
    day: today(),
    passed: !!old?.passed || old?.choice === task.key || choice === task.key,
  }
}
function validBenches(benches) {
  if (benches === undefined) return true
  const map = (o) => o && typeof o === 'object' && !Array.isArray(o)
  const line = (t) => typeof t === 'string' && t.length <= 580
  const pairs = (a) =>
    Array.isArray(a) && a.length <= 14 && a.every((p) => Array.isArray(p) && p.length === 2 && p.every(line))
  const small = (x) => typeof x === 'boolean' || (Number.isFinite(x) && Math.abs(x) < 1e5)
  const state = (o) => map(o) && Object.keys(o).length <= 12 && Object.values(o).every(small)
  const variable = (v) =>
    small(v) ||
    v === null ||
    state(v) ||
    (Array.isArray(v) &&
      v.length <= 10 &&
      v.every((t) => small(t) || ['氯化钡', '氢氧化钠', '碳酸钠', '过滤', '盐酸'].includes(t)))
  return (
    map(benches) &&
    Object.entries(benches).every(([id, b]) => {
      if (!experimentsList[id] || !/^\d{1,2}$/.test(id) || !map(b)) return false
      const frame = (f) =>
        map(f) &&
        state(f.fields) &&
        (+id < 21 ||
          (typeof f.action === 'string' &&
            /^[A-Za-z0-9]+$/.test(f.action) &&
            Array.isArray(f.vars) &&
            f.vars.every(variable) &&
            typeof f.passed === 'boolean'))
      return (
        (!b.live || frame(b.live)) &&
        (b.draft === undefined || (typeof b.draft === 'string' && b.draft.length <= 96)) &&
        (b.solved === undefined || typeof b.solved === 'boolean') &&
        (b.touched === undefined || Number.isSafeInteger(b.touched)) &&
        (b.test === undefined ||
          (map(b.test) &&
            [0, 1, 2].includes(b.test.choice) &&
            (b.test.passed === undefined || typeof b.test.passed === 'boolean') &&
            Number.isSafeInteger(b.test.day) &&
            Number.isSafeInteger(b.test.tries))) &&
        Array.isArray(b.rows) &&
        b.rows.length <= 6 &&
        b.rows.every(
          (r) =>
            map(r) &&
            pairs(r.controls) &&
            pairs(r.values) &&
            line(r.note) &&
            frame(r.snapshot) &&
            Number.isSafeInteger(r.day)
        )
      )
    })
  )
}
function labLog(index) {
  return (db.benches[index] ??= { rows: [] })
}
function saveLabStep(index, live, draft = '', solved = false) {
  const book = labLog(index)
  book.touched = Date.now()
  book.live = live
  if (index < 21) book.draft = draft.slice(0, 96)
  book.solved = solved
  save()
}
function recordLabRow(index, controls, values, note, snapshot) {
  const book = labLog(index)
  const row = {
    controls: controls.map((p) => p.map(String)),
    values: values.map((p) => p.map(String)),
    note: String(note || ''),
    snapshot,
    day: today(),
  }
  const key = (r) => JSON.stringify([r.controls, r.values, r.note])
  const duplicate = book.rows.findIndex((r) => key(r) === key(row))
  if (duplicate > -1) book.rows.splice(duplicate, 1)
  book.rows.unshift(row)
  book.rows.length = Math.min(book.rows.length, 6)
  book.touched = Date.now()
  save()
  return duplicate === 0 ? '这组读数已记录' : '已将这组读数存入实验记录'
}
function compareReadings(rows, against) {
  const baseline = rows[against],
    current = rows[0]
  // Metrics from different apparatus modes need not have the same meaning. Join by name.
  function cells(name) {
    const newest = new Map(current[name]),
      older = new Map(baseline[name])
    return [...new Set([...newest.keys(), ...older.keys()])].map((k) => [k, newest.get(k), older.get(k)])
  }
  const differences = cells('controls').filter(([, a, b]) => a !== b)
  const readings = cells('values')
  const print = (lines) =>
    lines
      .map(
        ([k, a, b]) => `<tr><th scope="row">${esc(k)}</th>
      <td ${a !== b ? 'class="different"' : ''}>${esc(a ?? '—')}</td><td>${esc(b ?? '—')}</td></tr>`
      )
      .join('')
  return `<div class="measurement-comparison">
      <div class="compare-choices"><b>数据对照</b>
       <label>用最新一组对比 <select id="compareAgainst">${rows
         .slice(1)
         .map(
           (_, j) =>
             `<option value="${j + 1}" ${j + 1 === against ? 'selected' : ''}>第 ${rows.length - j - 1} 组</option>`
         )
         .join('')}</select></label></div>
       <table><thead><tr><th scope="col">比较项</th><th scope="col">第 ${rows.length} 组</th><th scope="col">第 ${rows.length - against} 组</th></tr></thead><tbody>
        ${print(differences)}${print(readings)}</tbody></table>
       <p>${differences.length > 1 ? '有多项设置发生变化，解释原因前先检查控制变量。' : differences.length ? '比较时留意「' + esc(differences[0][0]) + '」的变化，并核对两次操作过程。' : '两次设置相同。检查操作先后、样品状态和读数是否不同。'}</p></div>`
}
function labRowList(rows, allowRestore = true) {
  return rows
    .map(
      (r, i) => `<div class="ph-item reading-entry">
      <div><b>第 ${rows.length - i} 组</b> ${esc(r.controls.map(([k, v]) => k + ' ' + v).join(' · '))}
      <strong>${esc(r.values.map(([k, v]) => k + ' ' + v).join('　'))}</strong><span>${esc(r.note)}</span></div>
      ${allowRestore ? `<button type="button" class="btn" data-restore-row="${i}" data-ph-op="return${i}">恢复</button>` : ''}</div>`
    )
    .join('')
}
function labRows(el, index, restore, against = 1) {
  const rows = labLog(index).rows
  const count = $('readingsCount')
  if (count) count.textContent = rows.length ? '实验记录 · ' + rows.length : '实验记录'
  if (!rows.length) {
    el.innerHTML = ''
    return
  }
  el.innerHTML = `<div class="rowhead"><h3>${pixelArt('pencil', 24)}实验记录</h3><small>本机保留最近 6 组</small></div>
      ${rows.length > 1 ? compareReadings(rows, against) : ''}
      ${recordedPlot(index, rows)}
      <div class="all-observations">${labRowList(rows)}</div>`
  const select = el.querySelector('#compareAgainst')
  if (select)
    select.onchange = () => {
      labRows(el, index, restore, +select.value)
      el.querySelector('#compareAgainst').focus({ preventScroll: true })
    }
  for (const b of el.querySelectorAll('[data-restore-row]'))
    b.onclick = () => {
      const i = +b.dataset.restoreRow
      restore(rows[i].snapshot)
      if ($('practical').isConnected) $('practical').scrollIntoView({ block: 'start' })
      toast('已恢复第 ' + (rows.length - i) + ' 组的实验条件。')
    }
}
