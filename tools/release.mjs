// Create the static GitHub Pages entry and offline worker. Node 22.2+ only.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { gzipSync } from 'node:zlib'
import vm from 'node:vm'
import assert from 'node:assert/strict'
import { islandIcon } from './lighthouse.mjs'
const siteRoot = fileURLToPath(new URL('../docs/', import.meta.url))
const source = (file) => readFileSync(path.join(siteRoot, file), 'utf8')
const check = process.argv.includes('--check')
const digest = (value, encoding = 'hex') => createHash('sha256').update(value).digest(encoding)
const integrity = (value) => 'sha256-' + digest(value, 'base64')
const outputs = new Map()
const dependencies = {}
let bytes = 0,
  zip = 0
function emit(file, contents, versioned = false) {
  const buf = Buffer.isBuffer(contents) ? contents : Buffer.from(contents)
  outputs.set(file, buf)
  bytes += buf.length
  zip += gzipSync(buf).length
  const link = (file === 'index.html' ? './' : file) + (versioned ? '?v=' + digest(buf).slice(0, 14) : '')
  dependencies[link] = integrity(buf)
  return link
}
function script(name, files) {
  const bundled =
    `'use strict'\n` +
    files.map((f) => `;\n// ${f}\n${source(f).trim()}\n`).join('') +
    (name === 'island' ? '\n;if (!window.islandBootFailed) init()\n' : '')
  new vm.Script(bundled, { filename: name + '.js' })
  const url = emit('dist-site/' + name + '.js', bundled, true)
  return `<script defer src="${url}" integrity="${dependencies[url]}" onerror="islandLoadProblem()"></script>`
}
const template = source('dev.html')
const isVendor = (file) => file.startsWith('vendor/')
const styles = [...template.matchAll(/<link rel="stylesheet" href="([^"]+)"\s*\/>/g)]
  .map((m) => m[1])
  .filter((file) => !isVendor(file))
const vendorStyles = [...template.matchAll(/<link rel="stylesheet" href="([^"]+)"\s*\/>/g)]
  .map((m) => m[1])
  .filter(isVendor)
const scripts = [...template.matchAll(/<script src="([^"]+)"><\/script>/g)]
  .map((m) => m[1])
  .filter((file) => !isVendor(file))
const vendorScripts = [...template.matchAll(/<script src="([^"]+)"><\/script>/g)]
  .map((m) => m[1])
  .filter(isVendor)
const starts = ['core.js', 'data/papers/chem-hebei.js', 'balance.js', 'app.js'].map((s) => scripts.indexOf(s))
const files = ['curriculum', 'sources', 'instruments', 'island'].map((name, i) => {
  assert(starts[i] >= 0 && starts[i] < (starts[i + 1] ?? scripts.length), 'missing ' + name)
  return script(name, scripts.slice(starts[i], starts[i + 1]))
})
assert(starts[0] === 0 && styles.length >= 10)
const css = emit(
  'dist-site/layout.css',
  // Styles are emitted one level deeper (dist-site/), so rebase relative asset URLs.
  styles
    .map((f) => `/* ${f} */\n${source(f).trim().replace(/url\((['"])vendor\//g, 'url($1../vendor/')}\n`)
    .join(''),
  true
)
for (const dim of [192, 512]) emit(`dist-site/lighthouse-${dim}.png`, islandIcon(dim))
for (const file of ['mark.svg', 'manifest.webmanifest'])
  dependencies[file] = integrity(readFileSync(path.join(siteRoot, file)))
// Self-hosted math fonts and runtime stay as separate cacheable assets. Listing
// every file (not only the CSS) lets the offline worker verify the whole family.
const vendorFiles = (dir, prefix = '') =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? vendorFiles(path.join(dir, entry.name), prefix + entry.name + '/')
      : [prefix + entry.name]
  )
for (const file of vendorFiles(path.join(siteRoot, 'vendor')))
  dependencies['vendor/' + file] = integrity(readFileSync(path.join(siteRoot, 'vendor', file)))
const boot = `<script>
    function islandLoadProblem() {
      window.islandBootFailed = true
      const retry = document.getElementById('boot-retry')
      if (retry) retry.hidden = false
    }
    setTimeout(function () {
      const retry = document.getElementById('boot-retry')
      if (retry) retry.hidden = false
    }, 12000)
  </script>`
const entry = template
  .replace(/\s*<link rel="stylesheet".*?\/>/g, '')
  .replace(/\s*<script src="[^"]+"><\/script>/g, '')
  .replace(/\s*<script>\s*init\(\)\s*<\/script>/, '')
  .replace(
    '</head>',
    `  <meta name="island-release" content="##BUILD##" />
    <meta name="apple-mobile-web-app-title" content="理化岛" />
    <link rel="manifest" href="manifest.webmanifest" />
    <link rel="apple-touch-icon" href="dist-site/lighthouse-192.png" />
    ${vendorStyles.map((file) => `<link rel="stylesheet" href="${file}" integrity="${dependencies[file]}" onerror="islandLoadProblem()" />`).join('\n    ')}
    <link rel="stylesheet" href="${css}" integrity="${dependencies[css]}" onerror="islandLoadProblem()" />
    ${vendorScripts.map((file) => `<script defer src="${file}" integrity="${dependencies[file]}" onerror="islandLoadProblem()"></script>`).join('\n    ')}
    ${files.join('\n    ')}
  </head>`
  )
  .replace('</title>', '</title>\n    ' + boot)
  .replace(
    'tabindex="-1">',
    `tabindex="-1">
      <div style="text-align:center;margin:18vh auto;line-height:2">
        <img src="mark.svg" width="46" height="46" alt="" />
        <h1 style="font-size:23px">理化岛</h1>
        <p>正在载入课程…</p>
        <div id="boot-retry" hidden><p>部分文件未能及时载入，请检查网络后重试。</p>
          <button type="button" class="btn" onclick="location.reload()">重新载入</button></div>
      </div>
      `
  )
assert(!entry.includes('src="core.js"') && entry.includes('##BUILD##') && !entry.match(/\binit\(\)/))
const worker = source('../tools/worker.js')
const version = digest(entry + worker + JSON.stringify(dependencies)).slice(0, 16)
emit('index.html', entry.replace('##BUILD##', version))
const sw = worker
  .replace(
    'const source = __PRECACHE__',
    'const source = ' + JSON.stringify({ version, files: dependencies }, null, 2)
  )
  .replace(
    'const source=__PRECACHE__',
    'const source=' + JSON.stringify({ version, files: dependencies }, null, 2)
  )
assert(!/=\s*__PRECACHE__/.test(sw))
new vm.Script(sw)
outputs.set('sw.js', Buffer.from(sw))
if (!check) mkdirSync(path.join(siteRoot, 'dist-site'), { recursive: true })
for (const [file, data] of outputs) {
  const location = path.join(siteRoot, file)
  if (existsSync(location) && readFileSync(location).equals(data)) continue
  if (check) throw Error('Release does not match sources. Run node tools/release.mjs and commit ' + file)
  writeFileSync(location, data)
}
console.log(
  `${check ? 'Checked' : 'Built'} ${version}: ${scripts.length} scripts, ${styles.length} styles → ${files.length + 1} bundles, ${bytes} bytes, ${zip} gzip.`
)
