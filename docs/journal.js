'use strict'
function validJournal(x, ids) {
  return (
    Object.entries(x.journal || {}).every(
      ([key, n]) =>
        (ids.has(key) ||
          Object.hasOwn(notes, key) ||
          !!labNotes(key) ||
          Object.hasOwn(pastItems, key) ||
          !!caseFiles[key] ||
          !!handbook[key]) &&
        n &&
        typeof n.text === 'string' &&
        n.text.length <= 720 &&
        Number.isSafeInteger(n.day)
    ) &&
    Object.entries(x.probes || {}).every(
      ([id, r]) =>
        Object.hasOwn(changes, id) &&
        r &&
        Number.isSafeInteger(r.day) &&
        Number.isSafeInteger(r.tries) &&
        r.tries >= 0 &&
        [r.weak, r.seen].every((n) => Number.isInteger(n) && n >= 0 && n < 64)
    )
  )
}
function journalButton(key) {
  const has = !!db.journal[key]
  return btn(
    icon('pen', 16) +
      (has ? '我的笔记' : questions[key] ? '记下思路' : labNotes(key) ? '写下结论' : '写笔记'),
    'jot:' + key,
    'text journal-button' + (has ? ' noted' : ''),
    'data-journal="' +
      esc(key) +
      '" aria-label="' +
      (has ? '我的笔记' : questions[key] ? '记下思路' : labNotes(key) ? '写下结论' : '写笔记') +
      '"'
  )
}
function journalText(key) {
  const note = db.journal[key]
  return note
    ? `<button type="button" data-act="jot:${esc(key)}" class="note-strip">${icon('note', 18)}<span>${esc(note.text)}</span>${icon('pen', 16)}</button>`
    : ''
}
function writeToJournal(key, value) {
  const text = value.trim()
  if (text) db.journal[key] = { text: text.slice(0, 720), day: today() }
  else delete db.journal[key]
  save()
  for (const b of document.querySelectorAll('[data-journal]'))
    if (b.dataset.journal === key) b.outerHTML = journalButton(key)
  if ($('labNoteSlot') && route === 'lab' && key === labMemoKey(args[1]))
    $('labNoteSlot').innerHTML = journalText(key)
  if ($('itemNoteSlot') && route === 'item' && readingOriginal?.key === key)
    $('itemNoteSlot').innerHTML = journalText(key)
  if ($('guideNote') && $('guideNote').dataset.key === key) $('guideNote').innerHTML = journalText(key)
  if ($('roomMemo') && route === 'quest' && args[0] === key) $('roomMemo').innerHTML = roomMemo(bySkill[key])
  if ($('noteSlot') && route === 'lesson' && args[0] === key) $('noteSlot').innerHTML = journalText(key)
}
function editJournal(key, extra = '') {
  const q = questions[key],
    lab = labNotes(key),
    paper = pastItems[key],
    combined = caseFiles[key],
    leaf = handbook[key],
    s = leaf?.s || q?.s || bySkill[key] || bySkill[paper?.ids[0]]
  if (!s && !lab && !combined) return
  const value = [db.journal[key]?.text || '', extra.trim()].filter(Boolean).join('\n')
  const clue = leaf
    ? leaf.task.prompt
    : combined
      ? combined.tasks[3].text
      : paper
        ? paper.task
        : lab
          ? lab[2]
          : q
            ? q.text
            : s.lead
  pop(
    leaf
      ? leaf.name + ' · 手册笔记'
      : combined
        ? combined.title + ' · 综合题笔记'
        : paper
          ? examLabel(paper) + ' · 真题笔记'
          : lab
            ? lab[1] + ' · 实验结论'
            : s.name + (q ? ' · 解题笔记' : ' · 课堂笔记'),
    `<div class="jot-dialog"><p>${esc(clue)}</p>
    <label for="jotField">${lab ? '用哪组观察或读数支持你的结论？' : q ? '哪条条件最容易忽略？' : '再遇到这种题，准备先做什么？'}</label>
    <textarea id="jotField" data-key="${esc(key)}" rows="5" maxlength="720" placeholder="${lab ? '控制……不变，我观察到……。据此判断……。还可能受……影响。' : q ? '下次先检查……' : '用自己的话写下判断依据或第一步……'}">${esc(value)}</textarea>
    <div class="actions"><small id="jotLimit"></small><div class="spacer"></div>${btn('取消', 'close', 'text muted')}
    <button type="button" id="saveJot" class="btn primary">保存笔记</button></div></div>`
  )
  const field = $('jotField'),
    button = $('saveJot')
  field.oninput = () => {
    $('jotLimit').textContent = field.value.length + ' / 720'
    const clear = !field.value.trim()
    button.disabled = field.value.length > 720 || (clear && !db.journal[key])
    button.textContent = clear && db.journal[key] ? '删除笔记' : '保存笔记'
  }
  field.oninput()
  button.onclick = () => {
    const clear = !field.value.trim()
    if (clear && button.textContent !== '确认删除') {
      button.textContent = '确认删除'
      return
    }
    writeToJournal(key, field.value)
    closePop()
    if (route === 'journal' || route === 'errors') render(false)
    toast(
      storageOK
        ? clear
          ? '已删除这条笔记。'
          : '笔记已保存在本机，可在错题本查看。'
        : '暂时无法保存，请导出进度。'
    )
  }
  field.onkeydown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault()
      button.click()
    }
  }
  field.focus()
  field.setSelectionRange(value.length, value.length)
}
handlers.jot = (key) => editJournal(key)
