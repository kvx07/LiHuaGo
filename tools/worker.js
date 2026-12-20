'use strict'
// __PRECACHE__ contains only same-origin static assets. Progress and file imports
// never enter Cache Storage. Install succeeds after the whole release verifies.
const source = __PRECACHE__
const root = self.registration.scope
const prefix = 'lihuago:' + new URL(root).pathname + ':'
const name = prefix + source.version
const paths = new Map(Object.entries(source.files).map(([url, sri]) => [new URL(url, root).href, sri]))
// A previous release may already have the exact same teaching bundles or fonts.
// Recheck the response bytes against the *new* release before reusing them.
async function verifiedCopy(cache, previous, href, integrity) {
  if (!previous || href === root) return false
  try {
    const response = await caches.match(href, { cacheName: previous })
    if (!response?.ok || response.url !== href || response.type !== 'basic') return false
    const bytes = await response.clone().arrayBuffer()
    const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))
    if ('sha256-' + btoa(String.fromCharCode(...hash)) !== integrity) return false
    await cache.put(href, response)
    return true
  } catch {
    return false
  }
}
async function storeAsset(cache, previous, [href, integrity]) {
  if (await verifiedCopy(cache, previous, href, integrity)) return
  for (const delay of [0, 350, 1400]) {
    if (delay) await new Promise((resolve) => setTimeout(resolve, delay))
    try {
      // First reuse the HTTP cache populated by the initial page load where
      // possible. Bypass stale CDN/browser entries on a retry.
      await cache.add(
        new Request(href, {
          integrity,
          cache: delay || href === root ? 'reload' : 'default',
          credentials: 'same-origin',
        })
      )
      return
    } catch (e) {
      if (delay === 1400 || e.name === 'QuotaExceededError') throw e
    }
  }
}
self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const previous = (await caches.keys()).find((key) => key.startsWith(prefix) && key !== name)
      const cache = await caches.open(name)
      const queue = paths.entries()
      let failure
      async function lane() {
        while (!failure) {
          const item = queue.next()
          if (item.done) return
          try {
            await storeAsset(cache, previous, item.value)
          } catch (error) {
            failure = error
          }
        }
      }
      // Finish in-flight writes before discarding an incomplete release. The
      // activated worker keeps serving its named cache throughout this step.
      await Promise.all(Array.from({ length: 5 }, lane))
      if (failure) {
        await caches.delete(name)
        throw failure
      }
      await self.skipWaiting()
    })()
  )
})
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      await self.clients.claim()
      const names = await caches.keys()
      await Promise.all(names.filter((n) => n.startsWith(prefix) && n !== name).map((n) => caches.delete(n)))
    })()
  )
})
self.addEventListener('message', (event) => {
  if (event.data === 'version') event.ports[0]?.postMessage(source.version)
})
self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (!url.href.startsWith(root)) return
  const entry =
    req.mode === 'navigate' &&
    (url.pathname === new URL(root).pathname || url.pathname === new URL('index.html', root).pathname)
  const key = entry ? root : url.href
  if (!paths.has(key)) return
  event.respondWith(
    (async () => {
      const cached = await caches.match(key, { cacheName: name })
      if (cached) return cached
      return fetch(req)
    })()
  )
})
