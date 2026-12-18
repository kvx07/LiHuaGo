// Independent recalculation from each scenario's givens. Run from the root with node.
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
import { mathText } from './math_plain.mjs'
const read = (name) => readFileSync(new URL('../docs/' + name, import.meta.url), 'utf-8')
const scripts = Array.from(read('dev.html').matchAll(/<script src="([^"]+)"/g), ([, x]) => x).filter(
  (x) => x === 'core.js' || x.startsWith('data/') || x === 'links.js'
)
const { caseFiles, caseChecks, grade, links } = vm.runInNewContext(
  scripts.map(read).join('\n;\n') + '\n;({caseFiles,caseChecks,grade,links})',
  { handlers: {} }
)
const sorted = Object.values(caseFiles)
assert.equal(links.length, 20)
assert.equal(sorted.length, 40)
assert.equal(new Set(sorted.map((c) => c.title)).size, 40)
assert.equal(new Set(sorted.map((c) => c.setup)).size, 40)
const clues = new Set()
for (const [code, checks] of Object.entries(caseChecks)) {
  assert.equal(checks.length, 4)
  for (const t of checks) {
    assert(
      t.prompt &&
        !clues.has(t.prompt) &&
        t.explanation?.length > 8 &&
        new Set(t.options).size === 3 &&
        t.options.every((x) => x.trim())
    )
    clues.add(t.prompt)
  }
  const a = caseFiles[code + 'a'],
    b = caseFiles[code + 'b']
  assert(!a.alt && b.alt && a.i === b.i && a.sub === b.sub && a.sub === links[a.i].sub)
  for (const c of [a, b]) {
    assert(c.setup.length > 55)
    assert.equal(c.tasks.length, 4)
    assert.equal(c.tasks.map((p) => p.type).join(','), 'pick,number,number,written')
    assert.equal(
      c.tasks.reduce((s, p) => s + p.marks, 0),
      12
    )
    assert(new Set(c.tasks.map((p) => p.s.code)).size >= 2)
    c.tasks.forEach((q, i) => {
      assert(q.text && q.hint?.length > 6 && q.solution?.length > 12 && q.s.sub === c.sub)
      for (const text of [c.setup, q.text, q.solution, q.hint])
        assert(!/undefined|Infinity|NaN|\\uFFFD/.test(text), text)
      if (i === 0) assert(q.ans.length === 3 && new Set(q.ans).size === 3 && grade(q, 0) && !grade(q, 2))
      if (i === 3)
        assert(
          q.ans.points.length === 4 &&
            q.ans.points.every((p) => p.length > 5) &&
            grade(q, [0, 1, 2, 3]) &&
            !grade(q, [0, 1, 2])
        )
    })
  }
}
assert.equal(clues.size, 80)
let count = 0
const verify = (id, a, b, snippets = []) => {
  const c = caseFiles[id]
  ;[a, b].forEach((v, i) => {
    const q = c.tasks[i + 1]
    const target = Number.isInteger(q.decimals) ? +v.toFixed(q.decimals) : v
    const label = q.key + ' ' + q.text + ' → ' + v + ' vs ' + q.ans
    assert(Math.abs(q.ans - target) < 1e-9, label)
    assert(
      grade(q, String(v)) && grade(q, String(q.ans) + ' ' + q.unit) && !grade(q, '') && !grade(q, String(-v)),
      label
    )
    if (q.rounding) assert(!grade(q, String(q.ans + 10 ** -q.decimals)), label)
    count++
  })
  const pointsText = mathText(c.tasks[3].ans.points.join('\n')).replace(/\s+/g, '')
  for (const snippet of snippets)
    assert(pointsText.includes(mathText(snippet).replace(/\s+/g, '')), id + ' ' + snippet)
}
for (const alt of [false, true]) {
  const key = (id) => id + (alt ? 'b' : 'a')
  const { abs, sqrt, log10 } = Math
  const [start, u] = alt ? [7, 3] : [0, 4]
  const duration = abs(start - u) / (0.2 * 10)
  verify(key('P01'), duration, ((u + start) * duration) / 2, [alt ? '12 J' : '16 J'])
  const [m, M, d, acc, before] = alt ? [3, 1, 8, 4, -2] : [2, 3, 6, 3, 0]
  const v = sqrt(10 ** 2 - 2 * acc * d),
    v2 = (m * v + M * before) / (m + M)
  const loss = ((m * M) / (2 * (m + M))) * (v - before) ** 2
  verify(key('P02'), v, M * (v2 - before), [
    +loss.toFixed(1) + ' J',
    +(v2 ** 2 / 20 / (alt ? 0.2 : 0.16)).toFixed(1) + ' m',
  ])
  const [R, h, y] = alt ? [1.6, 5, 3.2] : [1, 2.8, 5],
    top = sqrt(20 * (h - 2 * R))
  verify(key('P03'), top, 0.2 * (top ** 2 / R - 10), [+(top * sqrt(y / 5)).toFixed(1) + ' m'])
  const r = alt ? 9e6 : 1e7,
    k = alt ? 9 : 4
  verify(key('P04'), (6000 ** 2 * r) / 1e14, k ** 1.5, [
    (((alt ? 100 : 200) * 6000 ** 2 * 0.5 * (1 - 1 / k)) / 1e9).toFixed(1) + '×10⁹ J',
  ])
  const vc = sqrt(2 * 2e7 * (alt ? 4000 : 1000))
  verify(key('P05'), vc / 1e5, (vc / (2e7 * (alt ? 0.2 : 0.1))) * 100, [alt ? '20 cm' : '4 cm'])
  const left = alt ? -2 : 0,
    mass = alt ? 1 : 2
  verify(key('P06'), (6 - left) / 2, (left * mass + 6) / (1 + mass), [alt ? '16 J' : '12 J', '4 C'])
  const slope = alt ? (4.1 - 3.3) / 0.4 : (5.7 - 5.1) / 0.4
  verify(key('P07'), slope, slope - 0.5, [alt ? '30 ℃' : '25 ℃'])
  const shift = (alt ? 6 : 4) / 4
  verify(key('P08'), shift, (shift * 5) / (alt ? 0.5 : 0.25), [alt ? '＋2 cm' : '−2 cm'])
  const mid = (300 * (alt ? 1.5 : 3)) / 2
  verify(key('P09'), mid, ((1 + ((alt ? 20 : 10) * 10) / 0.005 / 1e5) * (alt ? 180 : 600)) / mid, [
    alt ? '放热 238 J' : '吸热 480 J',
  ])
  const photon = 3.4 - (alt ? 1.51 : 0.85)
  verify(key('P10'), photon, photon - (alt ? 1.59 : 2.1), [alt ? '10.5 V' : '10.65 V'])
  verify(
    key('C01'),
    14 + log10((alt ? 1e-35 : 1e-38) / 1e-5) / 3,
    14 + log10(alt ? 1e-14 / 0.01 : 1e-19 / 0.1) / 2
  )
  const iron = (alt ? 25 : 20) * 0.01 * (alt ? 6 : 5)
  verify(key('C02'), iron, ((iron * 10 * 0.056) / 2.8) * 100)
  verify(key('C03'), alt ? 396 - 297 : 46, alt ? 1 / 0.5 : 1 / (0.5 * 1.5 ** 3))
  verify(key('C04'), (alt ? 0.08 * 25 : 0.1 * 20) / 0.1, 1 / (alt ? 35 : 30))
  const e = (alt ? 38600 : 19300) / 96500
  verify(key('C05'), (e * (alt ? 0.9 : 0.8) * 64) / 2, e, [alt ? '0.36 mol/L' : '0.32 mol/L'])
  verify(key('C06'), (alt ? 16 : 15) - 12, ((alt ? 6 : 5) - (alt ? 4 : 3)) / 2)
  verify(
    key('C07'),
    alt ? 6 / 2 : 6 / 2 + 8 / 8,
    (alt ? 40 + 48 + 16 * 3 : 4 * (56 + 16)) / (6e23 * 4e-8 ** 3)
  )
  verify(key('C08'), (alt ? 1.32 : 0.88) / 44 / 0.01, ((0.54 / 18) * 2) / 0.01)
  const n = alt ? 50 : 100
  verify(key('C09'), n - 1, n * ((alt ? 76 : 90) - 18) + 18)
  const mol = (alt ? 0.44 : 0.352) / 44
  verify(key('C10'), (alt ? 448 : 358.4) / 22.4, mol * 60 * 100)
}
console.log(
  'PASS',
  links.length,
  'cross-chapter topics,',
  sorted.length,
  'scenarios,',
  count,
  'numerical results, 40 choice keys, 160 self-mark criteria and',
  clues.size,
  'distinct corrections'
)
