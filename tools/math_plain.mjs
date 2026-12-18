// Load docs/math.js in a minimal VM so Node validators can normalize the same
// LaTeX markup that the browser renders. No DOM or network is needed.
import { readFileSync } from 'node:fs'
import vm from 'node:vm'

const context = {
  console,
  setTimeout,
  clearTimeout,
  document: {
    readyState: 'loading',
    compatMode: 'CSS1Compat',
    addEventListener() {},
    body: null,
    documentElement: null,
  },
}
context.window = context
vm.createContext(context)
new vm.Script(readFileSync(new URL('../docs/math.js', import.meta.url), 'utf8'), {
  filename: 'math.js',
}).runInContext(context)

export const plainMath = context.plainMath
export const mathText = (value) =>
  plainMath(String(value ?? ''))
    .normalize('NFKC')
    .replace(/[−–—‐‑]/g, '-')
    .replace(/[∶﹕]/g, ':')
    .replace(/[′’]/g, "'")
export const mathKey = (value) =>
  mathText(value)
    .toLowerCase()
    .replace(/\s+/g, '')
