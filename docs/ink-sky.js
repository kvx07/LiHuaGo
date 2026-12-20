'use strict'
const inkSky = (() => {
  const { gray, light, white, ice, sun, l, g, crisp, r, pixels, panel } = islandInk

  function sky(w = 360, h = 220) {
    return (
      r(0, 0, w, h, '#112e3e') +
      r(0, h * 0.61, w, h * 0.39, '#143545') +
      pixels((q) => {
        for (let i = 0; i < 50; i++) {
          const x = 7 + ((i * 79 + Math.round(Math.sin(11 * i) * 23) + 36) % (w - 14))
          const y = 6 + ((i * i * 47 + 13 * i + 22) % (h - 15))
          q(i % 4 ? '#3e626f' : '#80a6b2', x, y, 1.65, 1.65)
          if (i % 14 === 7) q('#8db7bd', x, y, 2.4, 2.4)
        }
      })
    )
  }
  function globe(x, y, R = 24, moon = false) {
    const colors = moon
      ? ['#627486', '#869aa5', '#adc3c4', '#d9e7d8', '#fff6cf']
      : ['#1e5877', '#267da2', '#3cacc2', '#79d8d8', '#a3f0d6']
    const n = 16
    return g(
      x,
      y,
      pixels((q) => {
        for (let j = -n; j < n; j++)
          for (let i = -n; i < n; i++) {
            const dx = (i + 0.5) / n,
              dy = (j + 0.5) / n
            if (dx * dx + dy * dy > 1) continue
            const c = Math.sqrt(1 - dx * dx - dy * dy) * 0.76 - dx * 0.42 - dy * 0.31
            const crater =
              moon &&
              [
                [-6, 0, 4],
                [6, -5, 3],
                [2, 8, 3],
                [-4, -9, 2],
                [-11, 5, 1],
              ].some(([a, b, R]) => (a - i) ** 2 + (b - j) ** 2 <= R ** 2)
            const gradient = moon ? c : c + 0.17 * Math.sin(j * 1.8 - 0.39 * i + 0.032 * i * i)
            const light = Math.max(0, Math.min(4, Math.round(gradient * 4) - (crater ? 1 : 0)))
            q(colors[light], i, j)
          }
      }),
      0,
      R / n
    )
  }
  function orbiter(x, y, k = 1, deg = 0) {
    const wing = (x) =>
      panel(x, -6, 14, 12, 'azure') + l(x + 7, -4, x + 7, 4, ice, 1) + l(x + 1, 0, x + 13, 0, ice, 1)
    return g(
      x,
      y,
      crisp(r(-22, -1, 44, 3, light) + r(-6, -6, 12, 13, white)) +
        wing(-24) +
        wing(10) +
        panel(-7, -6, 14, 16, 'ochre') +
        crisp(
          r(-4, -10, 8, 4, white) + r(-4, 10, 8, 3, gray) + r(-2, 13, 4, 2, sun) + r(-2, -1, 4, 4, white)
        ),
      deg,
      k
    )
  }
  return { sky, globe, orbiter }
})()
