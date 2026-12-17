import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
// Reference readings, calculated from the givens in the prompt. Each entry gives y at the
// original setting and at the changed one, then any boundary cases as additional x/y pairs.
const readings = {
  'P01-1': [3, -3, 8, 0],
  'P01-2': [-2, 2, 3, 0],
  'P02-1': [2, 8, 0.02, 0.08],
  'P02-2': [12, 3, 2, 4, 4, 4, 6, 12, 8, 24],
  'P02-3': [15, 15, 2, 20, 4, 0],
  'P03-1': [2, 2, 12, 0],
  'P03-2': [6, 4, 5.5, 5.5, 10, 4],
  'P03-3': [30, 60, 45, 30 * Math.SQRT2],
  'P04-1': [0.5, 2, 2, 0],
  'P04-2': [600, 400, -10, 0, 0, 500],
  'P04-3': [4, 4, 1, 2, 3, 4],
  'P04-4': [2, 3, 12, 3, 14, 3],
  'P05-1': [24, 30, 4, 40],
  'P05-2': [6, 12, 1.25, 3],
  'P05-3': [Math.sqrt(75), Math.sqrt(75), 45, 10, 90, 0],
  'P06-1': [19.739209, 78.956835],
  'P06-2': [0, -7.5, 6, 30],
  'P07-1': [1, 0.25, 3, 0.0625],
  'P07-2': [1, 8],
  'P08-1': [2, 0, 5, 6],
  'P08-2': [21, 12, 0, 12, 7, 5],
  'P08-3': [4, 8, 5, 10],
  'P08-4': [20, 40, 0, 30],
  'P09-1': [3, -2, -6, 0],
  'P09-2': [9, 4, 60, 1],
  'P09-3': [-3, 0, 1, 7.56],
  'P10-1': [-2, 2, 3, 0],
  'P10-2': [6, 3, 6, 2],
  'P10-3': [8, 4, 25, 16],
  'P11-1': [6, 24, 3, 54],
  'P11-2': [100, 10, 21, 5],
  'P11-3': [50, 90, 400, 80],
  'P12-1': [18, 10, 6, 0, 1, 10],
  'P12-2': [4, 4, 2, 4.5, 0, 0],
  'P12-3': [2.5, 3, 1.5, 1.5],
  'P13-1': [4, -4, 90, 0, 180, -8],
  'P13-2': [2, 4, 400, 3.1],
  'P14-1': [-4, -5, 0, -3],
  'P14-2': [4, 0, 2, 3],
  'P14-3': [-3, -2, 250, -1],
  'P15-1': [100, 75, -10, 0, -5, 75],
  'P15-2': [1, 2, 0.16, 0.8],
  'P16-1': [3, 0, 1, -3, 2, 3],
  'P16-2': [2, 10, 2, 18],
  'P16-3': [2, 0, 2, 2, 3, 0],
  'P17-1': [53.130102, 30],
  'P17-2': [2, 3],
  'P18-1': [0.5, 0.5, 90, 1],
  'P18-2': [0.5, 1],
  'P18-3': [10, 5],
  'P19-1': [1, 0.5, 1, 0.2],
  'P19-2': [1, 0, 12, -1],
  'P19-3': [30, 120],
  'P20-1': [4, 2, 50, Math.sqrt(8)],
  'P20-2': [1.6, 0.4, 2, 10],
  'P21-1': [100, 100, 2, 0, 6, 0, 8, 100],
  'P21-2': [900, 1500, 2, 0],
  'P22-1': [0.8, 1.6, 0, 0.4, 20, 1.4],
  'P22-2': [2, 4, 3, 3],
  'P23-2': [1, 0.75, 150, 2],
  'P24-1': [100, 109, -123, 50, 327, 200],
  'P24-2': [100, 120, 450, 100, 675, 150],
  'P24-3': [6, 12],
  'P25-1': [30, 90, 60, 0],
  'P25-2': [30, 40],
  'P26-1': [1.8888889, 2.55],
  'P26-2': [1, 2, 2, 0],
  'P26-3': [1, 2 / 3, 25, 2],
  'P27-1': [50, 12.5, 0, 100, 12, 25],
  'P27-2': [0, 20, 6, -20],
  'P28-1': [4.8, 8],
  'P29-1': [2, 4],
  'P30-1': [3.75, 5, 0, 3],
  'P31-1': [0.8, 0.2],
  'P31-2': [0.5, 2, 0, 0],
  'P31-3': [1, 2],
  'P32-1': [30, 53.130102],
  'P32-2': [1, 9, 0, 0],
  'P33-1': [4, 10],
  'P33-2': [1.75, 0.75],
  'C01-4': [5, 10],
  'C02-1': [0, 6, 10, 0, 20, 10, 25, 10],
  'C02-4': [11, 18, 100, 32],
  'C03-1': [9, 18, 6, 18],
  'C03-2': [0.25, 0.3, 100, 1 / 3],
  'C05-2': [0.6, 0.3, 100, 0.2],
  'C06-1': [100, -150, 800, 0],
  'C06-3': [10, 5],
  'C08-2': [12, 14.4, 100, 16],
  'C09-1': [140, 100],
  'C09-3': [-50.4, -57],
  'C10-2': [20, 50, 0.2, 0],
  'C10-3': [1, 0.5, 0.25, 0.25],
  'C10-4': [15, -15, 400, 0],
  'C11-1': [0.9950125, 3.112673],
  'C11-4': [3.600973, 10.396856, 20, 7],
  'C11-5': [4, 6, 7, 2],
  'C12-3': [3.2, 2.4],
  'C13-1': [4, 5, 0, 0, 10, 0],
  'C15-2': [3, 1.5, 0, 0],
  'C15-3': [1, 0.863838],
  'C16-1': [0, 4, 12, 1],
  'C16-3': [80, 64],
  'C18-3': [4.32, 6.48],
  'C19-2': [23, 20],
  'C19-3': [300, 200, 50, 0],
  'C20-2': [378, 738],
  'C21-1': [95, 85],
  'C22-1': [25, 23],
  'C23-1': [20, 30],
  'C24-3': [40, 45],
  'C25-2': [4, 6],
  'C26-1': [6, 16],
  'C26-2': [0.25, 2.25, 2, 1],
}
const read = (name) => readFileSync(new URL('../docs/' + name, import.meta.url), 'utf8')
const files = [...read('index.html').matchAll(/<script src="(.*?)"/g)].map((m) => m[1])
const state = vm.runInNewContext(
  files
    .filter((f) => f === 'core.js' || f.startsWith('data/'))
    .map(read)
    .join('\n;\n') + '\n;({skills,questions,grounds,changes,changeTask,changeFmt})',
  { localStorage: { getItem: () => null } }
)
const { skills, questions, grounds, changes, changeTask, changeFmt } = state
const stems = new Set(Object.values(questions).map((q) => q.text))
const prompts = new Set()
const expect = (actual, expected, label, tol = 2e-6) =>
  assert(Math.abs(actual - expected) < tol, label + ' measured ' + actual + ', expected ' + expected)
let sliders = 0,
  cases = 0,
  tests = 0,
  values = 0
for (const { id } of skills) {
  const g = grounds[id]
  assert(g && g.prompt?.length >= 12 && g.explanation.length > 18, id + ' grounding')
  assert(
    g.options[g.key] && g.options.every((t) => t.trim()) && new Set(g.options).size === 3,
    id + ' grounding options'
  )
  assert(!stems.has(g.prompt), id + ' duplicate check')
  stems.add(g.prompt)
  const m = changes[id]
  assert(m && m.id === id, 'missing prediction ' + id)
  assert(
    m.options.length >= 2 && m.options.every((x) => x.trim()) && new Set(m.options).size === m.options.length,
    id
  )
  for (let i = 0; i < (m.cases?.length || 1); i++) {
    const { setup, prompt, key, options, explanation } = changeTask(m, i)
    assert(setup.length > 10 && prompt.trim() && explanation.length > 15, id + ' content')
    assert(Number.isInteger(key) && options[key], id + ' answer index')
    assert(!prompts.has(setup + prompt), id + ' duplicate')
    prompts.add(setup + prompt)
  }
  if (m.kind === 'compare') {
    assert(
      m.cases.length >= 3 && new Set(m.cases.map((c) => c.key)).size === m.options.length,
      id + ' weak comparison'
    )
    cases++
    continue
  }
  sliders++
  const points = m.points
  assert(m.kind === 'curve' && m.x && m.y && m.step > 0 && m.count > 1 && m.max > m.min, id)
  assert(
    points[0] === m.min &&
      points.at(-1) === m.max &&
      m.to !== m.from &&
      points.includes(m.from) &&
      points.includes(m.to),
    id + ' bad control'
  )
  assert(
    points.every((x, i) => i === 0 || x > points[i - 1]),
    id
  )
  assert(readings[id], id + ' missing reference')
  const [y0, y1, ...rest] = readings[id]
  const predicted = [m.from, y0, m.to, y1, ...rest]
  for (let i = 0; i < predicted.length; i += 2) {
    const x = predicted[i]
    assert(points.includes(x), id + ' check position ' + x + ' outside control')
    expect(m.fn(x), predicted[i + 1], id + ' at ' + x)
    tests++
  }
  for (const x of points) {
    const y = m.fn(x)
    assert(Number.isFinite(y) && changeFmt(y, m.yu).trim(), id + ' at ' + x)
    if (m.discrete) assert(Number.isInteger(x), id)
    // Additional conservation tests at every slider detent.
    if (id === 'P14-2') {
      const a = (4 - x) / 2,
        b = (4 + x) / 2
      expect(a + b, 4, 'collision momentum')
      expect((a * a + b * b) / 2 + y, 8, 'collision energy')
      assert(a <= b && a >= 0 && y >= 0)
    }
    if (id === 'P10-3') expect(2 * x * (y / 1000), (1000 * 0.04 ** 2) / 2, id)
    if (id === 'P12-2') expect(y + 2 * (6 / (x + 2)) ** 2, 6 * (6 / (x + 2)), id)
    if (id === 'P24-2') expect((y * Math.min(1.5, x / 300)) / x, 1 / 3, id)
    if (id === 'C02-1') expect(Math.min(x, 10) + y + Math.max(0, x - 20), x, id)
    if (id === 'C11-1') expect((y / 100) ** 2 / x / (1 - y / 100), 1e-5, id, 1e-12)
    if (id === 'C11-4') {
      const H = 10 ** -y,
        OH = 1e-14 / H
      expect(H - OH, (2 - 0.1 * x) / (20 + x), 'titration charge', 1e-12)
    }
    if (id === 'C26-1') expect(2 * (100 - x - y) + 3 * y, 200, id)
    values++
  }
  assert(new Set(points.map((x) => changeFmt(m.fn(x)))).size >= 3, id + ' insufficient variation')
}
assert.equal(sliders, Object.keys(readings).length)
assert.equal(cases + sliders, skills.length)
console.log(
  'PASS',
  sliders,
  'interactive curves,',
  cases,
  'classification tasks,',
  prompts.size,
  'predictions,',
  Object.keys(grounds).length,
  'remediation checks,',
  tests,
  'reference readings,',
  values,
  'control values'
)
