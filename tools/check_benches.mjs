import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
// Read the same experiment definitions through the instrument setup boundary.
// In production the numerical answers stay inside the model closure.
const read = (file) => readFileSync(new URL('../docs/' + file, import.meta.url), 'utf8')
const diagrams = [
  ...read('dev.html').matchAll(/<script src="(bench-(?:ink|physics[a-z-]*)\.js)"><\/script>/g),
].map((m) => m[1])
const source = [
  'diagram-kit.js',
  'illustration.js',
  'ink-machines.js',
  'ink-lab.js',
  ...diagrams,
  'practicals-physics.js',
]
  .map(read)
  .join('\n;\n')
const window = {}
vm.runInNewContext(
  source.replace('window.setupPhysicsPractical =', 'window.readBench = labs; window.setupPhysicsPractical ='),
  { window, handlers: {}, esc: (s) => String(s) }
)
const labs = window.readBench
assert.equal(labs.length, 21)
const { abs, PI, sin, cos, sqrt, round } = Math
const rad = (a) => (PI * a) / 180
function* sweep(controls, j = 0, s = {}) {
  if (j === controls.length) {
    yield { ...s }
    return
  }
  const c = controls[j]
  const opts = c.opts
    ? c.opts.map((_, i) => i)
    : Array.from({ length: round((c.hi - c.lo) / c.step) + 1 }, (_, i) => +(c.lo + c.step * i).toFixed(7))
  for (const x of opts) {
    s[c.key] = x
    yield* sweep(controls, j + 1, s)
  }
}
const issues = new Map()
let states = 0,
  graded = 0,
  locked = 0,
  plotted = 0
const law = [
  (s, [a, b, c]) => (c - a) / 1000 / (0.04 * s.gap),
  (s, [f, L0, L]) => (100 * f) / (L - L0),
  (s, [a, b]) => sqrt(a * a + b * b + 2 * a * b * cos(rad(s.angle))),
  (s, [x]) => (2 * x * 0.01) / 0.36,
  (s, [h, a, b]) => ((b - a) * (b + a)) / 2,
  (s, [, a, b]) => ((b - a) * 1e4) / s.ms ** 2,
  (s, [r, v]) => (2 * s.m * 0.001 * v * v) / (r * 0.01),
  (s) => (s.C * 6) / 1000,
  (s, [a, b, c]) => (s.tool === 0 ? a + b / 100 - c : s.tool === 1 ? a + [6, 3, 8][s.point] * c : b - a),
  (s, [U, I, L]) => (U * PI * (s.wire ? 0.25 : 0.2) ** 2) / (I * L),
  (s, [value]) =>
    s.gear === 3 ? (value * 1000) / 150 : s.gear === 4 ? (value * 150) / 1000 : value * 10 ** s.gear,
  (s, [I, U, A]) => (A - U) / I,
  (s, [, , v, w]) => (s.m * v + s.M * w) / 1000,
  (s, [L, , t]) => (4 * PI ** 2 * (L + 2)) / 100 / (t / s.n) ** 2,
  (s, [i, r]) => sin(rad(i)) / sin(rad(r)),
  (s, [a, b]) => (1e3 * (b - a) * s.d) / ((s.n - 1) * s.L),
  (s, [i]) => -i,
  (s, [, U]) => (U * 150) / s.b,
  (s) => (6 * (s.flip ? s.R : 500 / 50)) / (s.R + 500 / 50),
  (s, [, , N]) => 1e7 / (s.N * (2000 + 500 * s.mix) * N),
  (s, [V]) => 4200 / V,
]
const precision = [3, 0, 1, 2, 3, 1, 3, 2, 3, 2, 1, 2, 3, 2, 2, 0, 0, 2, 2, 2, 1]
for (const [i, l] of labs.entries()) {
  const extra = i === 10 ? [{ key: 'zeroed', opts: [0, 1] }] : []
  let good = 0
  for (const s of sweep([...l.controls, ...extra])) {
    const view = l.read(s, 1),
      q = view.q,
      ch = view.chart
    states++
    const problem = (name, extra) => {
      const slug = i + ': ' + name,
        rec = issues.get(slug) || { count: 0, first: { s, extra } }
      rec.count++
      issues.set(slug, rec)
    }
    if (/NaN|undefined|Infinity| (?:width|height|rx|ry|r)="-\d/.test(view.g)) problem('invalid drawing')
    if (/NaN|undefined|Infinity/.test(JSON.stringify(view.values))) problem('reading')
    if (ch) {
      plotted++
      const fits = ([x, y]) =>
        x >= -1e-7 && x <= ch.xmax + 1e-7 && y >= (ch.neg ? -ch.ymax : 0) - 1e-7 && y <= ch.ymax + 1e-7
      if (!ch.pts.every(fits) || !ch.curve.every(fits))
        problem('plot bounds', [ch.pts, ch.curve.find((p) => !fits(p)), ch.xmax, ch.ymax])
    }
    if (!q) {
      if (!view.hold) problem('invisible next action')
      locked++
      continue
    }
    graded++
    good++
    if (!Number.isFinite(q.ans) || q.tol <= 0 || !q.reason?.length || !q.ask?.length || !q.hint?.length)
      problem('answer')
    // Recompute from the rounded readings actually shown to the learner.
    const vals = view.values.map((a) => parseFloat(a[1]))
    const calculated = law[i](s, vals)
    const v = Number(calculated.toFixed(precision[i]))
    if (!Number.isFinite(v) || abs(v - q.ans) > q.tol + 1e-8)
      problem('rounded result rejected', [v, q.ans, q.tol, view.values])
  }
  assert(good > 0, l.instrument)
}
if (issues.size) console.log(JSON.stringify(Object.fromEntries(issues), null, 1))
console.log(
  'Physics benches',
  states,
  'configurations,',
  graded,
  'visible answers,',
  locked,
  'incomplete setups,',
  plotted,
  'plots,',
  issues.size,
  'issues'
)
assert.equal(issues.size, 0)
