'use strict'
// Each comparison connects two sourced situations and one independent transfer.
// The prompts and options are teaching questions and may use simplified values.
const pastItems = Object.fromEntries(
  [...papers.flatMap((p) => p.items), ...fieldExamples].map((it) => [it.key, it])
)
const comparisons = Object.create(null)
function examPair(id, title, rule, left, right, last) {
  const s = bySkill[id]
  if (!s || comparisons[id]) throw new Error('考点重复或缺失 ' + id)
  const tasks = [left, right, last].map((input, i) => {
    const [source, caption, prompt, answer, b, c, explanation] = i === 2 ? ['', '独立迁移', ...input] : input
    const item = pastItems[source]
    if (i !== 2 && (!item || !item.ids.includes(id))) throw new Error(id + ' 对读题源有误 ' + source)
    if (
      ![caption, prompt, answer, b, c, explanation].every((t) => typeof t === 'string' && t.trim()) ||
      new Set([answer, b, c]).size !== 3 ||
      input.length !== (i === 2 ? 5 : 7)
    )
      throw new Error(id + ' 对读题字段有误 ' + i)
    return { item, caption, prompt, options: [answer, b, c], key: 0, explanation }
  })
  if (tasks[0].item.p.id === tasks[1].item.p.id) throw new Error(id + ' 对读需要两份不同的真题')
  comparisons[id] = { id, s, title, rule, tasks }
}
