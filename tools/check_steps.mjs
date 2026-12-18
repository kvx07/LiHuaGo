// Recompute every numerical reference, exercise each distractor and each missing point.
// The reference token for a non-numeric item detects an answer text/order change.
// It cannot certify the scientific correctness of a human explanation.
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import { mathText } from './math_plain.mjs'
const read = (name) => readFileSync(new URL('../docs/' + name, import.meta.url), 'utf8')
const files = [...read('dev.html').matchAll(/<script src="(.*?)"/g)].map((m) => m[1])
const { questions, repairs, repairView, grade } = vm.runInNewContext(
  files
    .filter((f) => f === 'core.js' || f.startsWith('data/'))
    .map(read)
    .join('\n;\n') + '\n;({questions,repairs,repairView,grade})'
)
const errors = [],
  counts = { questions: 0, numerical: 0, distractors: 0, points: 0, miscalculations: 0 }
const refNorm = (value) =>
  mathText(value)
    .replace(/[−–—‐‑]/g, '-')
    .replace(/[∶﹕]/g, ':')
    .replace(/\s+/g, '')
const test = (ok, msg) => {
  if (!ok) errors.push(msg)
}
for (const [key, q] of Object.entries(questions)) {
  const entry = repairs[key]
  if (!entry && process.argv.includes('--partial')) continue
  if (!entry) {
    errors.push('missing ' + key)
    continue
  }
  counts.questions++
  const { reference, parts } = entry
  const checkText = (t) =>
    test(typeof t === 'string' && t.length >= 7 && !/NaN|undefined/.test(t), key + ' short ' + t)
  if (q.type === 'number') {
    counts.numerical++
    test(
      Number.isFinite(reference) &&
        grade(q, String(reference)) &&
        Math.abs(reference - q.ans) <= 1e-10 * Math.abs(q.ans),
      key + ' recalculation: ' + reference + ' expected ' + q.ans
    )
    test(parts.length >= 2 && parts.length % 2 === 0, key + ' pairs')
    for (let i = 0; i < parts.length; i += 2) {
      const wrong = String(parts[i])
      checkText(parts[i + 1])
      test(Number.isFinite(parts[i]) && !grade(q, wrong), key + ' bad alternative ' + wrong)
      const focused = repairView(q, { response: wrong, ok: false }).rows.filter((r) => r.focus)
      test(focused.length === 1 && focused[0].text === parts[i + 1], key + ' missed ' + wrong)
      counts.miscalculations++
    }
  } else if (q.type === 'pick') {
    test(refNorm(q.ans[0]).includes(refNorm(reference)), key + ' unmatched reference ' + reference + ' vs ' + q.ans[0])
    test(parts.length === q.ans.length - 1, key + ' options length')
    for (let i = 1; i < q.ans.length; i++) {
      checkText(parts[i - 1])
      const focused = repairView(q, { response: q.ans[i], ok: false }).rows.filter((r) => r.focus)
      test(focused.length === 1 && focused[0].text === parts[i - 1], key + ' not matched ' + q.ans[i])
      counts.distractors++
    }
  } else {
    test(
      refNorm(q.ans.points.join('')).includes(refNorm(reference)) ||
        refNorm(q.solution).includes(refNorm(reference)),
      key + ' unmatched reference ' + reference
    )
    test(
      parts.length === q.ans.points.length,
      key + ' rubric length ' + parts.length + ' vs ' + q.ans.points.length
    )
    for (let i = 0; i < q.ans.points.length; i++) {
      const points = parts.map((_, j) => j).filter((j) => j !== i)
      checkText(parts[i])
      const focused = repairView(q, { points, ok: false }).rows.filter((r) => r.focus)
      test(focused.length === 1 && focused[0].text === parts[i], key + ' scoring point ' + (i + 1))
      counts.points++
    }
  }
  for (const out of [{ ok: true }, { skip: true }])
    test(!repairView(q, out).rows.some((r) => r.focus), key + ' spurious correction')
}
console.log(counts)
if (errors.length) {
  console.error(errors.slice(0, 30).join('\n'))
  process.exitCode = 1
}
