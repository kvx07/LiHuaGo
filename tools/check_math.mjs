// Validate every authored TeX formula in the curriculum data with the same
// KaTeX bundle the browser uses. Run: node tools/check_math.mjs
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import vm from 'node:vm'
import assert from 'node:assert/strict'

const siteRoot = fileURLToPath(new URL('../docs/', import.meta.url))
const read = (file) => readFileSync(path.join(siteRoot, file), 'utf8')
const html = read('dev.html')
const scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1])
const boundary = scripts.indexOf('balance.js')
if (boundary < 0) throw Error('dev.html: balance.js boundary missing')

const context = {
  console,
  handlers: {},
  setTimeout,
  clearTimeout,
  URLSearchParams,
  performance: { now: () => 0 },
  document: {
    readyState: 'loading',
    compatMode: 'CSS1Compat',
    addEventListener() {},
    body: null,
    documentElement: null,
  },
}
context.window = context
context.globalThis = context
vm.createContext(context)
new vm.Script(read('vendor/katex/katex.min.js'), { filename: 'katex.min.js' }).runInContext(context)
new vm.Script(read('vendor/katex/mhchem.min.js'), { filename: 'mhchem.min.js' }).runInContext(context)
if (typeof context.katex !== 'object') throw Error('KaTeX did not load')
new vm.Script(read('math.js'), { filename: 'math.js' }).runInContext(context)

for (const file of scripts.slice(0, boundary)) {
  if (file.startsWith('vendor/')) continue
  new vm.Script(read(file), { filename: file }).runInContext(context)
}

const { splitMath } = vm.runInContext('({ splitMath: islandMath.splitMath })', context)
const { katex, plainMath } = context
const seen = new WeakSet()
const errors = []
let strings = 0
let formulas = 0
let display = 0

function check(value, where) {
  strings++
  const parts = splitMath(value)
  for (const part of parts) {
    if (part.tex === undefined) {
      if (/\$/.test(part.text.replace(/\\\$/g, ''))) {
        errors.push(`${where}: unmatched $ in “${value.slice(0, 110)}”`)
      }
      continue
    }
    formulas++
    if (part.display) display++
    try {
      const output = katex.renderToString(part.tex, {
        displayMode: part.display,
        throwOnError: true,
        strict: 'ignore',
        trust: false,
        output: 'htmlAndMathml',
      })
      if (output.includes('katex-error')) errors.push(`${where}: KaTeX error in “${part.tex}”`)
    } catch (error) {
      errors.push(`${where}: ${error.message} :: ${part.tex}`)
    }
    // Plain-text extraction must stay stable enough for search and metadata.
    if (!plainMath('$' + part.tex + '$').trim()) errors.push(`${where}: empty plain text for “${part.tex}”`)
  }
  if (value.includes('\\(') || value.includes('\\[')) {
    if (!parts.some((p) => p.tex !== undefined))
      errors.push(`${where}: unmatched \\( or \\[ in “${value.slice(0, 110)}”`)
  }
}

function walk(value, where, depth = 0) {
  if (depth > 8 || value == null) return
  if (typeof value === 'string') {
    if (value.includes('$') || value.includes('\\(') || value.includes('\\[')) check(value, where)
    return
  }
  if (typeof value !== 'object' || seen.has(value)) return
  seen.add(value)
  if (Array.isArray(value)) {
    value.forEach((item, i) => walk(item, `${where}[${i}]`, depth + 1))
    return
  }
  for (const [key, item] of Object.entries(value)) walk(item, `${where}.${key}`, depth + 1)
}

for (const file of ['coaching.js', 'model-coaches.js', 'model-decisions.js', 'question-steps.js']) {
  new vm.Script(read(file), { filename: file }).runInContext(context)
}
for (const name of ['questionChecks', 'lessonContrasts', 'entryFoundations', 'modelDecisions', 'modelCoaches', 'skills', 'handbook', 'grounds', 'repairs', 'changes', 'caseFiles', 'notes', 'papers']) {
  walk(vm.runInContext(name, context), name)
}

// Exercise the documentation examples too, so a regression in mhchem or the
// extractor is visible even when no lesson uses a particular construct.
for (const sample of [
  String.raw`$F=k\dfrac{|q_1q_2|}{r^2}$`,
  String.raw`$\ce{Fe^3+ + e- -> Fe^2+}$`,
  String.raw`$$\Delta E_k=\tfrac12 m(v_2^2-v_1^2)$$`,
]) {
  check(sample, 'documentation sample')
}

// Delimiter edge cases: display math, \(...\), currency and escaped dollars must
// remain unambiguous before authored content is rendered.
const parts = (text) =>
  Array.from(splitMath(text), (part) => (part.tex === undefined ? part.text : 'M:' + part.tex))
assert.deepEqual(parts('a $x+1$ b'), ['a ', 'M:x+1', ' b'])
assert.deepEqual(parts('a $$x^2$$ b'), ['a ', 'M:x^2', ' b'])
assert.deepEqual(parts('两个 $a$ 与 $b$'), ['两个 ', 'M:a', ' 与 ', 'M:b'])
assert.deepEqual(parts(String.raw`a \(x+1\) b`), ['a ', 'M:x+1', ' b'])
assert.deepEqual(parts('price $5 and $6 only'), ['price $5 and $6 only'])
assert.deepEqual(parts(String.raw`cost \$5`), ['cost $5'])
assert.deepEqual(parts('unclosed $x+1'), ['unclosed $x+1'])
assert.equal(plainMath(String.raw`$\dfrac{a}{b}=x^2$`).replace(/\s+/g, ''), 'a/b=x2')
assert.equal(plainMath(String.raw`$\tfrac12$`).replace(/\s+/g, ''), '1/2')
assert.equal(plainMath(String.raw`$\dfrac ab$`).replace(/\s+/g, ''), 'a/b')
assert.equal(plainMath(String.raw`$\ce{Fe^3+ + e- -> Fe^2+}$`).includes('Fe3+ + e- → Fe2+'), true)

if (errors.length) {
  console.error(`FAIL: ${errors.length} math issue(s) across ${strings} checked strings`)
  for (const error of errors.slice(0, 80)) console.error(' - ' + error)
  if (errors.length > 80) console.error(` - … ${errors.length - 80} more`)
  process.exit(1)
}
console.log(`PASS math: ${formulas} formulas (${display} display) across ${strings} strings parse with KaTeX.`)
