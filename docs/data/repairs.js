'use strict'
// One independent check reference and one set of explanations per exercise.
// Selection entries follow the authored order, never the shuffled letters.
// A number entry stores a reference calculation, then (possible wrong result,
// explanation) pairs. A written entry has one prompt per scoring point.
const repairs = Object.create(null)
function auditSkill(id, ...entries) {
  if (!bySkill[id] || entries.length !== 5) throw Error('请核对分阶题的纠偏条目 ' + id)
  entries.forEach(([reference, ...parts], i) => {
    const key = id + '_' + i
    if (repairs[key]) throw Error('重复的纠偏条目 ' + key)
    repairs[key] = { reference, parts }
  })
}
function repairClose(a, b) {
  return (
    Number.isFinite(a) &&
    Number.isFinite(b) &&
    (a === b || Math.abs(a - b) < 1e-7 * Math.max(Math.abs(a), Math.abs(b)))
  )
}
function repairView(q, out) {
  const data = repairs[q.key]
  if (!data) return null
  const good = out?.ok
  const rows = []
  if (q.type === 'pick') {
    data.parts.forEach((text, i) => {
      rows.push({ label: q.ans[i + 1], text, focus: !good && !out?.skip && q.ans[i + 1] === out?.response })
    })
    return { title: '逐项排除', match: '这个选项错在哪', rows }
  }
  if (q.type === 'written') {
    data.parts.forEach((text, i) => {
      rows.push({
        label: '得分点 ' + (i + 1),
        text,
        focus: !good && !out?.skip && Array.isArray(out?.points) && !out.points.includes(i),
      })
    })
    return { title: '按得分点自查', match: '补上这一步', rows }
  }
  const rawValue = parseNumber(out?.response, q.unit)
  const entered = reportedValue(q, rawValue)
  for (let i = 0; i < data.parts.length; i += 2) {
    const n = data.parts[i],
      text = data.parts[i + 1]
    const value = String(Number(n.toPrecision(8))).replace(
      /e([+-]?\d+)$/,
      (_, e) => '×10' + Array.from(e, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻'['0123456789+-'.indexOf(d)]).join('')
    )
    rows.push({
      label: q.unit?.startsWith('×') ? '若填入 ' + value : '若算得 ' + value + (q.unit ? ' ' + q.unit : ''),
      text,
      focus: !good && !out?.skip && (repairClose(n, rawValue) || repairClose(n, entered)),
    })
  }
  if (!good && !out?.skip && Number.isFinite(entered) && q.ans && entered && !rows.some((r) => r.focus)) {
    const factor = entered / q.ans
    if (repairClose(factor, -1))
      rows.unshift({
        label: '正负号',
        text: '大小相符，符号相反。回到题设的正方向、变化量的顺序或反应方向，带符号再算一遍。',
        focus: true,
      })
    else if (factor > 0) {
      const power = Math.round(Math.log10(factor))
      if (power && Math.abs(power) <= 24 && repairClose(factor, 10 ** power)) {
        const scale = power > 0 ? '大' : '小'
        rows.unshift({
          label: '数量级',
          text: `填入的数比参考结果${scale} ${Math.abs(power)} 个数量级。核对小数点、幂次${q.unit ? '和题干要求的单位「' + q.unit + '」' : ''}。`,
          focus: true,
        })
      }
    }
  }
  return { title: '常见误算', match: '检查这一步', rows }
}
