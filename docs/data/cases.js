'use strict'
// These are original exam-style scenarios. Their scores are separate from past paper statistics.
const caseFiles = Object.create(null),
  caseChecks = Object.create(null)
function caseCode(i) {
  return (i < 10 ? 'P' : 'C') + String((i % 10) + 1).padStart(2, '0')
}
function caseSet(i, build, probes) {
  const code = caseCode(i),
    sub = code[0]
  if (caseChecks[code] || probes.length !== 4) throw Error('串联题缺失或重复 ' + code)
  caseChecks[code] = probes.map(([prompt, answer, b, c, explanation]) => ({
    prompt,
    options: [answer, b, c],
    key: 0,
    explanation,
  }))
  for (const alt of [false, true]) {
    const id = code + (alt ? 'b' : 'a')
    const [title, setup, art, parts] = build(alt)
    const tasks = parts.map(([skill, text, answer, unit, hint, solution, decimals], j) => {
      const s = bySkill[skill],
        key = id + '_' + j
      if (!s || s.sub !== sub) throw Error('综合题考点不存在 ' + key)
      const type = Array.isArray(answer) ? (j === 3 ? 'written' : 'pick') : 'number'
      const ans = type === 'written' ? { points: answer } : answer
      const rounding = Number.isInteger(decimals) ? '保留' + '零一两三四五六'[decimals] + '位小数' : ''
      return { s, key, text, type, ans, unit, hint, solution, decimals, rounding, marks: [2, 3, 3, 4][j] }
    })
    caseFiles[id] = { id, i, code, sub, title, setup, art, alt, tasks }
  }
}
