'use strict'
// __PRECACHE__ contains only same-origin static assets. Progress and file imports
// never enter Cache Storage. Install succeeds after the whole release verifies.
const source = {
  "version": "c2d140b0c09e8be6",
  "files": {
    "dist-site/curriculum.js?v=4254dacacb60e4": "sha256-QlTaystg5AybPOUZxj6LCPzMaOnM+HaR1jsUeYvSOoY=",
    "dist-site/sources.js?v=9fcbf648a3ee39": "sha256-n8v2SKPuOS4GkELJR71IpL3h4InLcv0Jbp9aDLh7zWk=",
    "dist-site/instruments.js?v=a2f01977be3746": "sha256-ovAZd743Rr+hZnnYNu11p9g9rRpyltR5yu3IKoLonXY=",
    "dist-site/island.js?v=12e51a30238de7": "sha256-EuUaMCON50i9BFRwie7MlrZlRY+uh8iHbX9q84MLqeg=",
    "dist-site/layout.css?v=274b59961fd615": "sha256-J0tZlh/WFTkZvULMS634cHHOaeaItoYcqPInrMyLexw=",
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
    "vendor/showpieces/C02-1.png": "sha256-dHv1A/JoLarFksAVSz6o2zsUB65uOFnqLTf8Y4rIfFw=",
    "vendor/showpieces/C05-3.png": "sha256-Zm6CM07AgbJT/m5CSqs/usnv6xea19eE6f4sZqwYxUo=",
    "vendor/showpieces/C06-1.png": "sha256-59G7wWsHNmEWx76Mq5cxrEEuaWObCUjEFaTa85sVzGk=",
    "vendor/showpieces/C07-2.png": "sha256-hIC7+DhbJMhpR9MP3n+PoTO9w0CZy0wJwtjpoejQslk=",
    "vendor/showpieces/C09-1.png": "sha256-Aruw1fhZ7IsfsJCZsDuiQxekKUhEAz29HNYe+LqoPbM=",
    "vendor/showpieces/C11-4.png": "sha256-sMARxGErPyqrFQPN6PLeM/qBoEltBDgp/7uwTYJxwzE=",
    "vendor/showpieces/C12-1.png": "sha256-mufxB9tGk/1kORwyfhS1iAqizxyp5dlQayXNKEJA804=",
    "vendor/showpieces/C18-3.png": "sha256-EhySqgVSBeDSLchS5CGr4p6sMa5/XFYnwGqDvCppVU8=",
    "vendor/showpieces/C19-1.png": "sha256-hPTGPOTt8iFE5VhH57N6my6+LLPjMbYJeJmGBxAwc5Q=",
    "vendor/showpieces/CB24a.png": "sha256-Onzjay01Zq1KiYMAr3C+ZBQtwdU83E526VEWb1jQwFY=",
    "vendor/showpieces/CB25a.png": "sha256-DOJkgvapPcZ24DfdrNLi8R4QoiETaU9ClfSg+BBe37E=",
    "vendor/showpieces/CB31a.png": "sha256-BkLf2TL7UGTtkV1oXZsQH9bvkJMmmP8Nsvanmmx/TKE=",
    "vendor/showpieces/CB34b.png": "sha256-K+4n2HyocEF7YhQfrmYBuK/ZdMSi/00f+gBJMHX8FAs=",
    "vendor/showpieces/CB35c.png": "sha256-WUFPXtnxJlUb/bFt+QAX/h2sV1krziCKtXxzd63Az7c=",
    "vendor/showpieces/CS24b.png": "sha256-PzO+5Ut2jdp++9XnlNKsAr3d+T2ylqt6IjI7tCNrRGw=",
    "vendor/showpieces/P01-1.png": "sha256-g7AJccTwwgAnlObQaq5c5eViA+cp5uRjTlgnhseOu1Y=",
    "vendor/showpieces/P01-2_3.png": "sha256-Nh+teXcYIMV562hyYPUurNDgcTk6iqGkBWFmY/c11+c=",
    "vendor/showpieces/P02-1.png": "sha256-Z54bIv0DXW/hkHAyUgzEOsI1UFzBxQdoam/cRoF3N2M=",
    "vendor/showpieces/P02-2.png": "sha256-xzl1XIfkU3DpIkscycC1f8ezl/B4So/JBociQKIREzk=",
    "vendor/showpieces/P02-3.png": "sha256-eM7OHLYKQaX4aHb1sWYJbxvSClifZqH5A+hSMX2ra9s=",
    "vendor/showpieces/P03-1.png": "sha256-RgDHb8J0cZpqMbPeTj25zEmbFR4GJ+MBPi2w52euM/c=",
    "vendor/showpieces/P05-2.png": "sha256-DD1BRcZS5U6OQ1PBeJE7vJ7/KtY8Emo2QP941D5OHMo=",
    "vendor/showpieces/P06-1.png": "sha256-RahihrBaf/p4I2q1S30RlxaYAz7AAAhnZf5gyl4z1DE=",
    "vendor/showpieces/P08-3.png": "sha256-tlxtTvG1R1jXR66boHA0OEBlCmckDf9YI5qSLCYRh7k=",
    "vendor/showpieces/P09-1.png": "sha256-R9NIULKtjqs9cfuLWOY4kon3WSz/cvrU7OTGhyoSJ/c=",
    "vendor/showpieces/P15-2.png": "sha256-sUR82McK0unS43yfU4fSmWHkQn9s7aoOBkoYGGzl8D4=",
    "vendor/showpieces/P16-1.png": "sha256-Lm959huHcXL+2yIuItGLFa1/PVcIkDZI6xX59wUbiww=",
    "vendor/showpieces/P17-1.png": "sha256-RlikMKluGS1HVa7ela3giqPiyGNGV/i8uczqt1D6KLg=",
    "vendor/showpieces/P18-1.png": "sha256-NkqB38UVlKXoCOHOWcBw16gknc5N0iOz9A6AAVexkeE=",
    "vendor/showpieces/P19-1.png": "sha256-X9mVOwNZ+5jNGHGXp/DL/2eBsVEXFS3keHHwSbISMWs=",
    "vendor/showpieces/PB113b.png": "sha256-mtz0QRrprUZs0Xr6wye8wNdgaEM7t2ZsngIdWg2PTDc=",
    "vendor/showpieces/PB211a.png": "sha256-IOLM2hu1vaMZOQyVV1KKLjYq+Z5qCc668aA/Fg7QszE=",
    "vendor/showpieces/PB225a.png": "sha256-lbaWoMWupPeb/pSmaE2o7BcjaDgaj8/wx2ubGAdW0eY=",
    "vendor/showpieces/PB313a.png": "sha256-VI5848JiGvIMxLn8OBVg01cX5lyWsP7nbS/TpuTLKG4=",
    "vendor/showpieces/PB315c.png": "sha256-PVtX+NQ1HT7FlSVztZGV4maopnens4Ub/a7xQORvDDo=",
    "vendor/showpieces/PB321b.png": "sha256-tCfJqcR4eMz4zLNA5TOn4kzi/WhtEqjvVQf3Pt6i24g=",
    "vendor/showpieces/PB333b.png": "sha256-PHmJpOkXwnB+6A1XszOOQNDaiU/msuetOW3ShCqzJQ8=",
    "vendor/showpieces/PS111a.png": "sha256-zagOq4BfjXyeTdrxtH3bvL4MKr7/ezVd5FPV3Ln/keA=",
    "vendor/showpieces/PS112c.png": "sha256-45nQnMHkogtJ8R3uoyW5X78SQn2XLtpN2utfwXdgm0g=",
    "vendor/showpieces/PS131a.png": "sha256-y2mgTK9BkZvOn3iWa1SNwquSpHiqfsOCkmw68QJxQMk=",
    "vendor/showpieces/PS131b.png": "sha256-vQLeAU3fk8psmK/DMrCR8eY3MTEdfG9EhU/gl0t7R18=",
    "vendor/showpieces/PS132a.png": "sha256-9tTU2Db6b5nMyzf0zaUxYLVWwdUHU5UL8KIghgft8xY=",
    "vendor/showpieces/PS133a.png": "sha256-O0e0Pd2vR6aSiTzF//F9jffZ8vF5gH8+KVBLvfZBqWw=",
    "vendor/showpieces/PS133c.png": "sha256-KN3tjiRNgbbjX8eFc7g9ulkPFeIK5J1uoKCrzKotvTg=",
    "vendor/showpieces/PS213a.png": "sha256-0qLkj9+W3PeWkemDxh9u9fmvwufKNO4z0WTtgMf173g=",
    "vendor/showpieces/PS311a.png": "sha256-a5W+021BASI2ovqC/ii/FAU5tfM+s05BvknCXyDFz+4=",
    "vendor/showpieces/PS332a.png": "sha256-h0uwUKit39lG2cnzsZBhwhg0KPTiT64p6FFkSMXe/EM=",
    "./": "sha256-CuCQebW8QKgIo6P2UcOxcYUIVg9iQMnQrCSeIev0eg0="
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
