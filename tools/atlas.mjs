// The literal manifest feeds offline loading. Execute registrations and draw
// every frame as well. This catches unregistered keys and missing dependencies.
import vm from 'node:vm'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
const hash = (s) => createHash('sha256').update(s).digest('hex')
export function atlasInspector(scripts, read) {
  const room = vm.createContext({
    handlers: {},
    questions: {},
    bySkill: {},
    esc: (s) =>
      String(s ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/"/g, '&quot;'),
    plainMath: String,
  })
  const run = (text, filename) => new vm.Script(text, { filename }).runInContext(room)
  for (const file of scripts.filter(
    (f) =>
      f.startsWith('ink-') ||
      [
        'diagram-kit.js',
        'illustration.js',
        'bench-ink.js',
        'bench-chemistry-kit.js',
        'solution-figures.js',
      ].includes(f)
  ))
    run(read(file), file)
  const registry = run('examScenes', 'solution-figures.js')
  const seen = new Map()
  return function checkPack(file, text, keys) {
    const before = Object.keys(registry).length
    run(text, file)
    assert.deepEqual(
      Object.keys(registry).slice(before).sort(),
      keys.slice().sort(),
      'Registration differs from manifest in ' + file
    )
    let count = 0
    for (const key of keys) {
      const scene = registry[key]
      assert(scene.steps.length >= 3, 'Need a stem and at least two worked steps: ' + key)
      for (let i = 0; i < scene.steps.length; i++) {
        assert.equal(scene.steps[i].length, 2, 'Truncated caption: ' + key + '/' + i)
        assert(scene.steps[i][0]?.trim() && (!i || scene.steps[i][1]?.trim()), 'Empty step: ' + key)
        const frame = scene.plate(i)
        const tag = key + '/' + i
        assert(
          frame.includes('<svg ') &&
            frame.endsWith('</svg></div>') &&
            !/(NaN(?!O|H[₂2])|undefined|Infinity|\[object Object\]|<script)/.test(frame),
          'Invalid diagram: ' + tag
        )
        const body = frame.split('</title>')[1]
        const h = hash(body)
        assert(!seen.has(h), 'Repeated drawing: ' + tag + ' and ' + seen.get(h))
        seen.set(h, tag)
        count++
      }
    }
    return count
  }
}
