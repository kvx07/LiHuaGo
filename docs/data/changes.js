'use strict'
// Each probe has a primary prediction. A numerical experiment can be read backwards.
// Qualitative probes contrast real situations, sharing a single classification criterion.
const changes = Object.create(null)
function saveChange(id, data) {
  if (!bySkill[id] || changes[id]) throw Error('条件探究编号不存在或重复 ' + id)
  changes[id] = { id, ...data }
}
function vary(id, setup, input, output, prompt, options, explanation, config = {}) {
  const [x, xu, min, max, step, from, to] = input
  const [y, yu, fn] = output
  const count = Math.round((max - min) / step)
  saveChange(id, {
    kind: 'curve',
    setup,
    x,
    xu,
    min,
    max,
    step,
    from,
    to,
    y,
    yu,
    fn,
    count,
    points: Array.from({ length: count + 1 }, (_, i) => Number((min + step * i).toPrecision(12))),
    prompt,
    options,
    explanation,
    ...config,
  })
}
function contrast(id, setup, options, ...cases) {
  saveChange(id, {
    kind: 'compare',
    setup,
    options,
    cases: cases.map(([prompt, key, explanation]) => ({ prompt, key, explanation })),
  })
}
function changeFmt(v, unit = '') {
  const n = Math.abs(v) < 1e-12 ? 0 : v
  const shown = Number(n.toPrecision(4))
  const label =
    Math.abs(shown) >= 1e5 || (shown !== 0 && Math.abs(shown) < 0.001)
      ? shown
          .toExponential()
          .replace(
            /e\+?(-?\d+)/,
            (_, exponent) => '×10' + exponent.replace(/[-0-9]/g, (d) => (d === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]))
          )
      : String(shown)
  return label.replace(/-/g, '−') + (unit ? (unit === '%' || unit === '°' ? '' : ' ') + unit : '')
}
function changeTask(m, index = 0) {
  if (m.cases) return { ...m.cases[index], setup: m.setup, options: m.options }
  return { setup: m.setup, prompt: m.prompt, key: 0, options: m.options, explanation: m.explanation }
}
