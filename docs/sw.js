'use strict'
// __PRECACHE__ contains only same-origin static assets. Progress and file imports
// never enter Cache Storage. Install succeeds after the whole release verifies.
const source = {
  "version": "79f01b8853d60993",
  "files": {
    "dist-site/curriculum.js?v=00df73df55ef65": "sha256-AN9z31XvZWpQOFCz/SZOEnM4zq8/pi4NzJKcQ7vgEpk=",
    "dist-site/sources.js?v=e81095a1fbbe50": "sha256-6BCVofu+UJ+XrjpyyyUmxE6ZFEgkvYQJTd8Ct+WwH2U=",
    "dist-site/instruments.js?v=a2f01977be3746": "sha256-ovAZd743Rr+hZnnYNu11p9g9rRpyltR5yu3IKoLonXY=",
    "dist-site/island.js?v=f36aab45b7b76d": "sha256-82qrRbe3bdOc9ohSQBijbQ8N61vJfoUKETPT+ieLzNQ=",
    "dist-site/layout.css?v=05a273d406543f": "sha256-BaJz1AZUP+jYu05XFK8V0+RpXchcMwdiIrmmCT3/yoc=",
    "dist-site/lighthouse-192.png": "sha256-V90lsXUT2ob37zb8E1GxieljETRLPxWtEInzXEzPWhQ=",
    "dist-site/lighthouse-512.png": "sha256-MUZHRQLliyeP+8XOhRTfWIL5CRy2LqpMRxM7EwVPnXM=",
    "mark.svg": "sha256-P5jZO/R1bahsFJmhD9BvkfsxhAvnQsEVfnLWVNx1PhA=",
    "manifest.webmanifest": "sha256-BjKoHj05C7O5SbURA/Ji17dS4uxWEX9ASUPFSkIt2o0=",
    "./": "sha256-xMGhmxbpzeOP8B1DC63/zpmv57+XsUkuFcFkCahOFcA="
  }
}
const root = self.registration.scope
const prefix = 'lihuago:' + new URL(root).pathname + ':'
const name = prefix + source.version
const paths = new Map(Object.entries(source.files).map(([url, sri]) => [new URL(url, root).href, sri]))
self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(name)
      const requests = [...paths].map(
        ([href, integrity]) => new Request(href, { integrity, cache: 'reload', credentials: 'same-origin' })
      )
      try {
        await cache.addAll(requests)
      } catch (e) {
        await caches.delete(name)
        throw e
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
