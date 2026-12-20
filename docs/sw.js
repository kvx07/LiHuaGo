'use strict'
// __PRECACHE__ contains only same-origin static assets. Progress and file imports
// never enter Cache Storage. Install succeeds after the whole release verifies.
const source = {
  "version": "d6ca69040512adc1",
  "files": {
    "dist-site/paper-organic.js?v=093d8b86a1bd6b": "sha256-CT2LhqG9a3RWURrVavvRonXS9znnnQFJTf/jtsSZTU8=",
    "dist-site/paper-reactions.js?v=93561b8c9f7d12": "sha256-k1YbjJ99ElJn26zE46Aw8TUTe4gIq+zKJG2Tefr/nZc=",
    "dist-site/paper-power.js?v=818c67f1090466": "sha256-gYxn8QkEZjuxZxQ1VUAxNRqcsNTEncp/tOIe2EdqE9E=",
    "dist-site/paper-mechanics.js?v=108105da80f751": "sha256-EIEF2oD3URu+d5A/IoKl6LHmTDeKY6Vb99s0SQXNf9U=",
    "dist-site/paper-structure.js?v=05c47aab38a3e7": "sha256-BcR6qzij59Yz9+9K4f9tOfjNpbDzK15RfWHe09jKY9Y=",
    "dist-site/paper-modern.js?v=d9f0b68445ed47": "sha256-2fC2hEXtRx0tZb4VEL+CWKTvKVJCiBF8Oi6Hzyep+TQ=",
    "dist-site/paper-fields.js?v=15aaca943004e1": "sha256-FarKlDAE4eKDn9Xg7N7fZjmPpt/o4pC39Iy8ru+ZBy4=",
    "dist-site/paper-atlas-chemistry.js?v=a107c0426d9177": "sha256-oQfAQm2Rd2qLQmmDhZVAfgD9WBazd8/QzMh4EVBus+Y=",
    "dist-site/paper-atlas-crystals.js?v=01448b0b8f487b": "sha256-AUSLC49IeyVA+0rt2QZI3glfeCP/9VKZCBh7nkk9oN8=",
    "dist-site/paper-atlas-induction.js?v=b0bcac4f6afcd6": "sha256-sLysT2r81udMs7URwgj6gG0XW9M6tVQiTm4/MC6ohkM=",
    "dist-site/paper-atlas-machines.js?v=485d632c087fb0": "sha256-SF1jLAh/sBhrJfVE9g+Zc9o1aIm2kgb5ihVBXd/X+Fc=",
    "dist-site/paper-atlas-optics.js?v=a8caf27b131d06": "sha256-qMryexMdBjuKPo5+HVz1Ob8vjjdistJyxi1//PtVWZE=",
    "dist-site/paper-atlas-solutions.js?v=e4ec291061e3a5": "sha256-5OwpEGHjpfy3ymTMFdKC+WNNiOekcRnjk/vnRtimdBU=",
    "dist-site/curriculum.js?v=f81d64a8051808": "sha256-+B1kqAUYCIBmlJVtnIjia9GaD7W2YXbptkLYEW4iizA=",
    "dist-site/sources.js?v=c84d4d5e57b986": "sha256-yE1NXle5hsSegr8RU34ysoDDzvlqmIBZP+7PwB+Mka0=",
    "dist-site/challenges.js?v=d4bb5a694a7e5f": "sha256-1LtaaUp+X5YXUm1cTR7C/xsDV3XXPFwf4b2tPc4o4Pk=",
    "dist-site/instruments.js?v=dc3a01a93cee99": "sha256-3DoBqTzumS73I7m9JjgLQeN9DE0BIWrF5SrQLaG2taw=",
    "dist-site/island.js?v=4b0ca0012dbc21": "sha256-SwygAS28IXUtwPC2myI2EXZOq0CTrTMCrmJckmrjv0g=",
    "dist-site/laboratory.js?v=db2d70598c6650": "sha256-2y1wWYxmUCxJ3G0VsGXqKBEn/SKczM/TYURTt6dwhEI=",
    "dist-site/challenge-art.js?v=a71ed1d8d05b8a": "sha256-px7R2NBbimiOs16XoOY0BIy4alQIINSdpOa9/O7nOGE=",
    "dist-site/exercise-art.js?v=7acfa024563270": "sha256-es+gJFYycAYY7XsDh59buWGtTFWm2MKY4uGfo1Ar4sg=",
    "dist-site/lessons.js?v=812c58fc923044": "sha256-gSxY/JIwRGxydVK+E/0YkhQGByi9ICLmd3LPd6gxvy4=",
    "dist-site/practice.js?v=f11af52644788f": "sha256-8Rr1JkR4j9eG+EQeNgxyHFHtBPGDyOQwMph28Em8CvU=",
    "dist-site/handbook.js?v=7f326aeb73adf5": "sha256-fzJq63Ot9WnfBMoG8WXBviQAHyWDhQcYhxFotJfcATw=",
    "dist-site/learning.js?v=3f9b56df1eba79": "sha256-P5tW3x66echQhRs0HyoeMhACNld3r5nZgzT81wz5kGY=",
    "dist-site/harbor.js?v=9e93a94ae459b5": "sha256-npOpSuRZtf00p9i5uDOx6KM6AUmou97WWdp7nrdAhQQ=",
    "dist-site/workshops.js?v=ebe8a9f6508080": "sha256-6+ip9lCAgOYAZYSNPkOBVQ5ZivhoYzjcDGOUm+1U4S0=",
    "dist-site/layout.css?v=c0864f27e54db5": "sha256-wIZPJ+VNtbkMjh0qcV8sRQ0+JazdqT+UVWDcFiORCa4=",
    "dist-site/lighthouse-192.png": "sha256-V90lsXUT2ob37zb8E1GxieljETRLPxWtEInzXEzPWhQ=",
    "dist-site/lighthouse-512.png": "sha256-MUZHRQLliyeP+8XOhRTfWIL5CRy2LqpMRxM7EwVPnXM=",
    "mark.svg": "sha256-P5jZO/R1bahsFJmhD9BvkfsxhAvnQsEVfnLWVNx1PhA=",
    "manifest.webmanifest": "sha256-BjKoHj05C7O5SbURA/Ji17dS4uxWEX9ASUPFSkIt2o0=",
    "vendor/fusion-pixel/OFL.txt": "sha256-vFGM9kuAMsB2kPM8wnDDXBeSVaasjvp8Fl665+j3amM=",
    "vendor/fusion-pixel/fusion-pixel-12px-proportional-zh_hans.otf.woff2": "sha256-TwzMdbh0yXt50Mv6W6vNUdH9x9pb5N3H8olcyuO8MB0=",
    "vendor/katex/LICENSE": "sha256-dmzMHzBsiFqkVUKphGu9ClBbJ6A3TxRneBccIlTOGOM=",
    "vendor/katex/fonts/KaTeX_AMS-Regular.woff": "sha256-MNqR6EyJP4deJSaJ+uvcWQsocRReitx/mp1NvYzgslE=",
    "vendor/katex/fonts/KaTeX_AMS-Regular.woff2": "sha256-DN04fJWQoan5eUVgAi27WWVKfYbxh6oMgUla1C06cwg=",
    "vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff": "sha256-Gua9dHVZDpfn8UWongnM3jIvemvAuRYHsci47igpD+0=",
    "vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2": "sha256-3ncB5Czx9M8LdmwD+yeXcgfu4vT9XXb6ghiEBtpD6kw=",
    "vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff": "sha256-M5jdAjAlV6eT8oY/iOAtls4Q3yq/+gfI6fqQd1EW5lw=",
    "vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2": "sha256-XVPnCtYHwjUhYt7J4JI/tU7Nr6zL9gTNjc99APrLmJs=",
    "vendor/katex/fonts/KaTeX_Fraktur-Bold.woff": "sha256-m+fOuIAEq4rRJAgiRvv8ykCR42OF1Oxu0d9nN12tUPs=",
    "vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2": "sha256-dERO/Vk8AF4/RXO0RSRwTArwqTf+kRzKnpQGjQ0UDT8=",
    "vendor/katex/fonts/KaTeX_Fraktur-Regular.woff": "sha256-Xih1O+cX2sl/VZ9JvBC+nPPBJN3KvaZlnRHLaP68ZGM=",
    "vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2": "sha256-UYFNJw0G/wJV26B5mZT6TYyE0R8JlR1HWV9Kux82Atw=",
    "vendor/katex/fonts/KaTeX_Main-Bold.woff": "sha256-x2xdaWKX1RucsWOcfaQzTw597IG0KxEhO14l72cbuCI=",
    "vendor/katex/fonts/KaTeX_Main-Bold.woff2": "sha256-D2DRuJeTjskYyM4HMJJBG6+UOPZzlGVpP/GLD50gsCE=",
    "vendor/katex/fonts/KaTeX_Main-BoldItalic.woff": "sha256-pvfsDYRqx62XWtuJWcN+1JuUrLxK5DbbnOniAofkpkw=",
    "vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2": "sha256-mc1Co8By2Rjy9EmEqAfPeqFuE1Rf0IdfwHxsZfmecVs=",
    "vendor/katex/fonts/KaTeX_Main-Italic.woff": "sha256-8dbvhvOxGlKL1RhRmb0kQ+yysN6tltiGdLWiwSviS98=",
    "vendor/katex/fonts/KaTeX_Main-Italic.woff2": "sha256-l0ecpszpBqvJYeyslvql+couYbjnZw1HWCa83umnwmc=",
    "vendor/katex/fonts/KaTeX_Main-Regular.woff": "sha256-xjaNh+iho6XTN2I9g9jcS4aPJCqa1HYjfW+NHg8WjNw=",
    "vendor/katex/fonts/KaTeX_Main-Regular.woff2": "sha256-wjQs2Lhp4BdSqTIdwXIT/EDU0Ex5aIwdQ/LPMWq9eGY=",
    "vendor/katex/fonts/KaTeX_Math-BoldItalic.woff": "sha256-hQwK9cIjhJf+uvXkYdiAv0WMNB9C9PMw8bGrVpixmY4=",
    "vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2": "sha256-3Ec0TbtstbZVyEYNVh9N9fUBuQyAStPGzsZf4yI1GrE=",
    "vendor/katex/fonts/KaTeX_Math-Italic.woff": "sha256-io0kRYE3GRK48/WiPiQ3yypZzZvK67A0bnIsBXN6JXE=",
    "vendor/katex/fonts/KaTeX_Math-Italic.woff2": "sha256-evWMXsjxMqLd3pAnxteBTezOTTuCKhEZKkKiDi6XMmQ=",
    "vendor/katex/fonts/KaTeX_SansSerif-Bold.woff": "sha256-7OA8/YPiLCEs3vZv64RC0loIO+uYjbPxiD8/lzjXULo=",
    "vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2": "sha256-6ZrlEUS/EjLvzBv+Wt02JixoZrD6qyT6dXQOG5hXemI=",
    "vendor/katex/fonts/KaTeX_SansSerif-Italic.woff": "sha256-ke5nUAzAEpqgrOOsXGH/FpIQLw8x0CtpNH+6Ndy3W/I=",
    "vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2": "sha256-ALJqyCXiCVBWOW4FU7isJtP4rRWMOCbii0xFs4XEcUo=",
    "vendor/katex/fonts/KaTeX_SansSerif-Regular.woff": "sha256-EeTcimRx/21u5WHVPRD96PdInnmCV/9EnF03wZdDVgU=",
    "vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2": "sha256-aOjHPvQq/TzOxYvw+6MCzORIk45/wCCl4x+KlS7uE0I=",
    "vendor/katex/fonts/KaTeX_Script-Regular.woff": "sha256-2WzfKzvdTWSo/V90pMRn8SOopzkxzUNYifCP+vm/lHo=",
    "vendor/katex/fonts/KaTeX_Script-Regular.woff2": "sha256-A21OlRSbaf+bzAzVV3Hv6yX/o5Ryk+aazXjVrDKMaEs=",
    "vendor/katex/fonts/KaTeX_Size1-Regular.woff": "sha256-yUPMmGOE9Z6GvqX9fcUKnE3+Vnp8BetA1nkHIN6tl8k=",
    "vendor/katex/fonts/KaTeX_Size1-Regular.woff2": "sha256-a0fEAWa22+IaXfyncYQT8hR/0jmb4bpgXYrTnO3yXf4=",
    "vendor/katex/fonts/KaTeX_Size2-Regular.woff": "sha256-IBTFI8MhC8wWZkjE1MxX8Ft0ffB6JCd79xxR5n3Hnj0=",
    "vendor/katex/fonts/KaTeX_Size2-Regular.woff2": "sha256-0ExUIZ+ersbU1P1C37KHhZdaR5TWsvxx5Wa5zW24Qt0=",
    "vendor/katex/fonts/KaTeX_Size3-Regular.woff": "sha256-ara2Lpti2uLADdkPeRvRCVC+Dsw0kNfWBF9Rwuj+CUk=",
    "vendor/katex/fonts/KaTeX_Size3-Regular.woff2": "sha256-c9WRJxsWBJYMsQu5D+4CFnCvcpcBfg6YSAszLRH1GZU=",
    "vendor/katex/fonts/KaTeX_Size4-Regular.woff": "sha256-mfnGdQtInJRivwSQC9P5Od+bgpM52qqqme9Ulc3d6lg=",
    "vendor/katex/fonts/KaTeX_Size4-Regular.woff2": "sha256-pK99QURAocF5CCXPtwDPnPQ7DyxLBPDrxSMBGtmFPsA=",
    "vendor/katex/fonts/KaTeX_Typewriter-Regular.woff": "sha256-4U/tArGrp86fWv1YRLXQMhsiNR/rxyDg3ouHI1J2Cfc=",
    "vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2": "sha256-cdUX1ngneHz6vfGGkUzDNY7aU543kxlB8rL9SiH2jAs=",
    "vendor/katex/katex.min.css": "sha256-AlDsZJcd6Vi4jgzjLxwq7fjpvCbIjRalWV6cuAw7b7E=",
    "vendor/katex/katex.min.js": "sha256-+hQEmLjPyDAsvl58sb28H5Urw4s/oljt4J5z7b+adLw=",
    "vendor/katex/mhchem.min.js": "sha256-qvIBRcC47NRQzPbrDOvs4vd9jmoCww0pHyjBFntXst8=",
    "./": "sha256-3AIMSAKsTdAr6fsebvWfLrXrX2+5Kn2ZTX5ZTJ6igSA="
  }
}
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
