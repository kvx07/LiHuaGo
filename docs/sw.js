'use strict'
// __PRECACHE__ contains only same-origin static assets. Progress and file imports
// never enter Cache Storage. Install succeeds after the whole release verifies.
const source = {
  "version": "4858325337b08b35",
  "files": {
    "dist-site/curriculum.js?v=aa4aa2eaaf74b1": "sha256-qkqi6q90sZwkh42nJG4mElf7nBmNlxnH+CScyVWPVg4=",
    "dist-site/sources.js?v=9fcbf648a3ee39": "sha256-n8v2SKPuOS4GkELJR71IpL3h4InLcv0Jbp9aDLh7zWk=",
    "dist-site/instruments.js?v=a2f01977be3746": "sha256-ovAZd743Rr+hZnnYNu11p9g9rRpyltR5yu3IKoLonXY=",
    "dist-site/island.js?v=6e52474c729a88": "sha256-blJHTHKaiKC/DDGzgPdiex+u5xbdoKZJc8eQQVpuc6s=",
    "dist-site/layout.css?v=ba8e11d8f37802": "sha256-uo4R2PN4ArIRMTR08WtZM6mzTre6W2CxPemF/rXxUAU=",
    "dist-site/lighthouse-192.png": "sha256-V90lsXUT2ob37zb8E1GxieljETRLPxWtEInzXEzPWhQ=",
    "dist-site/lighthouse-512.png": "sha256-MUZHRQLliyeP+8XOhRTfWIL5CRy2LqpMRxM7EwVPnXM=",
    "mark.svg": "sha256-P5jZO/R1bahsFJmhD9BvkfsxhAvnQsEVfnLWVNx1PhA=",
    "manifest.webmanifest": "sha256-BjKoHj05C7O5SbURA/Ji17dS4uxWEX9ASUPFSkIt2o0=",
    "./": "sha256-R0aF1SdcFPreccW6t+xyyz0Znt6t/ktE0hQqzg+1bgg="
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
