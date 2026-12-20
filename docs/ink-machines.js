'use strict'
const inkMachines = (() => {
  const {
    ink,
    edge,
    ivory,
    white,
    honey,
    sun,
    pal,
    rep,
    p,
    l,
    o,
    g,
    f,
    crisp,
    group,
    r,
    t,
    chip,
    grid,
    pixels,
    tile,
    panel,
  } = islandInk
  function cloud(x, y, k = 1, c = '#fffef4') {
    return g(
      x,
      y,
      crisp(f('M0 0v-2h6v-3h5v-3h7v-3h10v3h4v3h8v2h4v3Z', c) + r(-7, 2, 19, 1, c) + r(32, 2, 17, 1, c)),
      0,
      k
    )
  }
  // Small negative-space landscape. Heights and silhouettes are generated
  // on the same two-unit grid as the island map, behind all marked data.
  function coast(y = 155, w = 360, trees = false) {
    let s =
      r(0, 0, w, y, '#e2f5f4') +
      r(0, y * 0.25, w, y * 0.75, '#eaf8f4') +
      r(0, Math.floor(y * 0.59), w, y - Math.floor(y * 0.59), '#f1f8ef')
    const horizon = Math.round(y * 0.82)
    const ridge = (color, offset, phase) =>
      pixels((q) => {
        for (let x = 0; x < w; x += 3) {
          const m =
            2 *
            Math.round(
              4.5 * Math.sin(x * 0.034 + phase) +
                2.3 * Math.sin(x * 0.078 + 1) +
                1.3 * Math.cos(0.13 * x + phase) +
                0.72 * Math.sin(0.89 * x)
            )
          const h = Math.max(1, Math.round(y * (offset + m / 154)))
          q(color, x, horizon - h, Math.min(3, w - x), h)
        }
      })
    s +=
      cloud(21, Math.round(y * 0.21), 0.78) +
      cloud(w * 0.73, Math.round(y * 0.25), 1.12) +
      cloud(w * 0.49, Math.round(y * 0.46), 0.6) +
      ridge('#d1e9de', 0.13, 3.7) +
      ridge('#b4dacf', 0.07, 1.1)
    s +=
      r(0, horizon, w, y - horizon, '#a7dcd8') +
      r(0, horizon + 1, w, 2, '#ccede3') +
      pixels((q) => {
        for (let i = 0; i < 50; i++) {
          let x = (i * 187) % w
          q(
            i % 4 ? '#dcf3e6' : '#80c2be',
            x,
            horizon + 2 + ((i * 13) % Math.max(2, y - horizon - 4)),
            Math.min(2 + ((i * 7) % 13), w - x),
            i % 3 ? 1 : 2
          )
        }
      })
    if (trees)
      s += rep(5, (i) => fir(i < 2 ? 9 + i * 15 : w - 10 - (i - 2) * 13, y, [1, 0.65, 0.74, 1.04, 0.49][i]))
    return crisp(s)
  }
  function fir(x, y, k = 1) {
    return g(
      x,
      y,
      crisp(
        r(-2, -11, 4, 11, '#805b45') +
          f(
            'M-10 -6v-3h3v-4h2v-2h-3v-3h3v-4h2v-2h-3v-3h3v-5h2v-4h2v4h2v5h3v3H3v2h2v4h3v3H5v2h2v4h3v3Z',
            '#307066'
          ) +
          f(
            'M-10 -7v-2h3v-4h2v-2h7v2h-4v3h-3v3ZM-8 -16v-2h3v-4h2v-2h4v3h-2v3h-3v2ZM-6 -25v-2h3v-5h2v-4h2v6h-2v4h-2v1Z',
            '#5ea581'
          ) +
          r(-3, -27, 3, 2, '#b5d882') +
          r(-7, -12, 4, 2, '#92c881')
      ),
      0,
      k
    )
  }
  function pier(x, y, w, h = 16) {
    const n = Math.max(1, Math.floor(w / 28))
    return crisp(
      r(x, y, w, h, '#415a54') +
        r(x, y + 2, w, h - 4, '#557568') +
        pixels((q) => {
          for (let i = 0; i < Math.floor(w / 5); i++) {
            const a = 4 + ((i * 47) % Math.max(4, h - 7)),
              b = 3 + ((i * 7) % 12)
            q(i % 3 ? '#71907c' : '#355459', x + i * 5, y + a, Math.min(b, w - i * 5), 2)
          }
        }) +
        rep(n, (i) => r(x + Math.floor((w * i) / n), y + 2, 2, h - 3, '#384f49')) +
        r(x, y, w, 4, '#739d50') +
        r(x, y, w, 2, '#a5cc68') +
        rep(Math.floor(w / 6), (i) =>
          r(x + 6 * i + 1, y + 2, 2 + (i % 3), i % 2 ? 3 : 5, i % 2 ? '#8fb951' : '#91b565')
        )
    )
  }
  function rail(x, y, u, h = 10) {
    return crisp(
      r(x, y, u - x, h, ink) +
        r(x, y + 1.5, u - x, 1.5, '#d7ece7') +
        r(x, y + 3, u - x, 1.5, '#90b6b2') +
        r(x, y + 4.5, u - x, h - 6, '#52757a') +
        rep(
          Math.floor((u - x) / 22),
          (i) => r(x + 9 + i * 22, y + 4.5, 3, 2.5, ink) + r(x + 9 + i * 22, y + 4.5, 2, 1, '#a5c6c5')
        )
    )
  }
  function wheel(x, y, z = 5, color = 'slate') {
    const [a, b, c, d, e, f] = pal(color)
    return g(
      x,
      y,
      tile(
        -5,
        -5,
        [
          '...0000...',
          '.00111100.',
          '.01333310.',
          '0134554310',
          '0135115310',
          '0135115310',
          '0134554310',
          '.01333310.',
          '.00111100.',
          '...0000...',
        ],
        [ink, edge, c, d, e, f]
      ),
      0,
      z / 5
    )
  }
  function cart(x, y, color = 'jade', key = '', k = 1, man = false) {
    const [a, b, c, d, e, v] = pal(color)
    return g(
      x,
      y,
      crisp(
        r(-29, -11, 58, 5, ink) +
          r(-28, -10, 56, 1.5, '#679393') +
          r(-30, -16, 3, 10, ink) +
          r(27, -16, 3, 10, ink) +
          (man
            ? tile(
                -22,
                -30,
                [
                  '..00000000000.',
                  '..04441155220.',
                  '..04551144220.',
                  '..04441144220.',
                  '00000000000000',
                  '05444444442330',
                  '05544444442220',
                  '00000000000000',
                ],
                pal(color),
                2
              )
            : panel(-26, -29, 52, 20, color)) +
          r(-22, -23, 3, 4, b) +
          r(19, -23, 3, 4, b) +
          wheel(-16, -5) +
          wheel(16, -5)
      ) + (key ? chip(-13, -26, 26, 14, ivory) + t(0, -14, key, ink, 12, 'middle', 680) : ''),
      0,
      k
    )
  }
  function auto(x, y, color = 'jade', k = 1) {
    return g(
      x,
      y,
      tile(
        -32,
        -26,
        [
          '.......000000000000000..........',
          '......05444444044444100.........',
          '.....0501111110111110700........',
          '....050111887701188807700.......',
          '...05011188777011888007700......',
          '..0501118888770118888007700000..',
          '.000000000000000000000000000000.',
          '.045555555555555555555555555550.',
          '00233333331101333333110133334400',
          '09220000222201222222000012229990',
          '00011111101111111110111110111100',
          '..00000000000000000000000000000.',
        ],
        [...pal(color), white, '#91c6c6', '#dffff8', sun],
        2
      ) +
        wheel(-16, -4, 6) +
        wheel(14, -4, 6),
      0,
      k
    )
  }
  function crate(x, y, w = 50, h = 34, color = 'sand', key = '') {
    const [a, b, c, d, e] = pal(color)
    const tx = x - w / 2
    return (
      panel(tx, y - h, w, h, color) +
      crisp(
        r(tx + 6, y - h + 3, 3, h - 5, b) +
          r(tx + w - 9, y - h + 3, 3, h - 5, b) +
          r(tx + 6, y - h + 5, 2, 2, e) +
          r(tx + w - 9, y - h + 5, 2, 2, e) +
          r(tx + 6, y - 6, 2, 2, e) +
          r(tx + w - 9, y - 6, 2, 2, e)
      ) +
      (key
        ? chip(x - 10, y - h / 2 - 8, 20, 16, ivory) + t(x, y - h / 2 + 5, key, ink, 13, 'middle', 650)
        : '')
    )
  }
  function walker(x, y, k = 1, face = 1) {
    return g(
      x,
      y,
      group(
        tile(
          -8,
          -27,
          [
            '....0000000.....',
            '...055555550....',
            '..05566666550...',
            '..05555555550...',
            '.00000000000000.',
            '..01111333330...',
            '..01133333030...',
            '...0333333030...',
            '....03333330....',
            '..000044440.....',
            '.08800000000....',
            '.08702221230....',
            '.08702221330....',
            '.0870222110.....',
            '.08802222730....',
            '..00022222730...',
            '....022222230...',
            '....000000000...',
            '....0110110.....',
            '....01100110....',
            '....0110.0110...',
            '....0110..0110..',
            '...0110....0110.',
            '...0110....0110.',
            '..011110..011110',
            '..000000..000000',
          ],
          [ink, '#34515a', '#17806f', '#ffd497', '#d34b2b', '#e99832', '#ffe07e', '#52c796', '#bc7540']
        ),
        `transform="scale(${face} 1)"`
      ),
      0,
      k
    )
  }
  function spring(x, y, u, h = 7, n = 9, c = edge) {
    const d = ((u - x) * 0.78) / n
    const s =
      `M${x} ${y}h${(u - x) * 0.11}` +
      rep(n, () => `l${d * 0.25} ${-h} ${d * 0.5} ${h * 2} ${d * 0.25} ${-h}`) +
      `H${u}`
    return p(s, c, 2.8) + p(s, '#adcdca', 0.8)
  }
  function pulley(x, y, z = 13) {
    return (
      o(x, y, z, edge, ink, 1.4) +
      o(x, y, z - 2, '#bfd5ca', ink, 1.2) +
      rep(5, (i) => g(x, y, l(0, -z + 3, 0, 0, edge, 1.5), i * 72)) +
      o(x, y, 2.7, honey, ink)
    )
  }
  function belt(x, y, u, h = 28) {
    return (
      crisp(
        r(x, y, u - x, h, '#35535c') + r(x, y + 3, u - x, h - 7, '#829b99') + r(x, y + 3, u - x, 2, '#aabab8')
      ) +
      rep(2, (i) => pulley(i ? u : x, y + h / 2, h / 2)) +
      rep(Math.floor((u - x) / 16), (i) =>
        crisp(r(x + 3 + i * 16, y, 6, 3, ink) + r(x + 3 + i * 16, y + h - 3, 6, 3, ink))
      )
    )
  }
  return { cloud, coast, fir, pier, rail, wheel, cart, auto, crate, walker, spring, pulley, belt }
})()
