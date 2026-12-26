'use strict'
// __PRECACHE__ contains only same-origin static assets. Progress and file imports
// never enter Cache Storage. Install succeeds after the whole release verifies.
const source = {
  "version": "891c8df2d433d34b",
  "files": {
    "dist-site/paper-organic.js?v=093d8b86a1bd6b": "sha256-CT2LhqG9a3RWURrVavvRonXS9znnnQFJTf/jtsSZTU8=",
    "dist-site/paper-reactions.js?v=7c9dfab5ce5026": "sha256-fJ36tc5QJqPXAMgs0QJ9cZ0YYXTYeyh6kDE+S1J78OE=",
    "dist-site/paper-power.js?v=2a1369b14c3069": "sha256-KhNpsUwwaf77dlUkJWAJ6oyA/lse+qnupcFta9PpLmI=",
    "dist-site/paper-mechanics.js?v=85b4f96d5031aa": "sha256-hbT5bVAxqn5cxoL2WbMyINFqvTj5E5tgXcXsx5dA4iY=",
    "dist-site/paper-structure.js?v=05c47aab38a3e7": "sha256-BcR6qzij59Yz9+9K4f9tOfjNpbDzK15RfWHe09jKY9Y=",
    "dist-site/paper-modern.js?v=ef64c4381312b1": "sha256-72TEOBMSsfUPMYQLXZwM1WpGI1xzT2V/cUPcXaoHtX4=",
    "dist-site/paper-fields.js?v=15aaca943004e1": "sha256-FarKlDAE4eKDn9Xg7N7fZjmPpt/o4pC39Iy8ru+ZBy4=",
    "dist-site/paper-atlas-chemistry.js?v=f7fc621494cbbf": "sha256-9/xiFJTLvxlGg8YehAR7dI25Y3ZWwfUw1YeKGgNc85Q=",
    "dist-site/paper-atlas-crystals.js?v=95e654269e75b5": "sha256-leZUJp51tVfDCNR5Qoi/M4YT+giLxMEpAF8oVVrT4zc=",
    "dist-site/paper-atlas-induction.js?v=4cee13820a8e76": "sha256-TO4TggqOdgCKZhPpjTLKwXe0V91RIaX1m0ZEjhknuik=",
    "dist-site/paper-atlas-machines.js?v=defa99d77f42ae": "sha256-3vqZ139CrkD6sINzn+Mzf5SVTdL/8fN0H0gm1OiBRfQ=",
    "dist-site/paper-atlas-optics.js?v=e2679b64cd01b6": "sha256-4mebZM0BtiLBFvXTdy5E5NLrMLul/eYDwzvftieZ6M0=",
    "dist-site/paper-atlas-solutions.js?v=3a48c42706391d": "sha256-OkjEJwY5HUCZKqEJXxn0JarylvnA5UV9xCFdA4J4im4=",
    "dist-site/curriculum.js?v=f4d1a7f9474a13": "sha256-9NGn+UdKE6ZnEDY5v2AS61QjifjeHG3VU49+zNSPCgY=",
    "dist-site/sources.js?v=7caf3c9eaffae3": "sha256-fK88nq/644XTZfKKjvc3yNMal5759L6IdWaw+1ueWSw=",
    "dist-site/challenges.js?v=d4bb5a694a7e5f": "sha256-1LtaaUp+X5YXUm1cTR7C/xsDV3XXPFwf4b2tPc4o4Pk=",
    "dist-site/instruments.js?v=9b2e7cbca4f8af": "sha256-my58vKT4r8KWRKzu4GGgVTYsN8c7shdMQ/mB2NnuLig=",
    "dist-site/island.js?v=264d1ebd56f2da": "sha256-Jk0evVby2lRwA3+MGoGT9XJWFvkZQsIZwWsyG+hKCmI=",
    "dist-site/laboratory.js?v=b64ef7a50cad5d": "sha256-tk73pQytXdzPNgGkpyjv47sB1jfA+kidV+9RxG8TWwA=",
    "dist-site/challenge-art.js?v=a71ed1d8d05b8a": "sha256-px7R2NBbimiOs16XoOY0BIy4alQIINSdpOa9/O7nOGE=",
    "dist-site/exercise-art.js?v=e3214495dac7a1": "sha256-4yFEldrHodxeYjMruK/y94p/POBjXOew7atgLOo4lqE=",
    "dist-site/lessons.js?v=45a2f300e2c995": "sha256-RaLzAOLJlSpsSaqek4sm9CdwYsXngkvnur6cMNt0jUg=",
    "dist-site/practice.js?v=da2425b8630153": "sha256-2iQluGMBU7H429KwFfNlqDJxzf4oswmLNeWfhmZctZA=",
    "dist-site/handbook.js?v=7f326aeb73adf5": "sha256-fzJq63Ot9WnfBMoG8WXBviQAHyWDhQcYhxFotJfcATw=",
    "dist-site/learning.js?v=a65c9ffa39f22d": "sha256-plyf+jnyLVincc9aOIX4lo2B3hwXfzS8geTcQsAaZ0I=",
    "dist-site/harbor.js?v=3c5fa71d9f03fa": "sha256-PF+nHZ8D+hDyVb5r/83j7okEmnRE/lKMONRqY1NcnOo=",
    "dist-site/workshops.js?v=ebe8a9f6508080": "sha256-6+ip9lCAgOYAZYSNPkOBVQ5ZivhoYzjcDGOUm+1U4S0=",
    "dist-site/layout.css?v=65d9de27bbe207": "sha256-ZdneJ7viBypXtHRXPFbTXgxTm6U2ecD0hpAqkcrO9oc=",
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
    "./": "sha256-XGEiW5UPEMV+SBa6K5KB1/eCoQ4ZbUkxcyJoNs5P9Q4="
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
