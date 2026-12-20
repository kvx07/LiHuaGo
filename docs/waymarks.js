'use strict'
// Small, low-contrast sprites for wayfinding. The canvas art uses a larger
// grid. Redrawing at 20 rather than downscaling keeps one-pixel details legible.
const waymark = (() => {
  const art = {
    home: [
      '.............####...',
      '.............#ww#...',
      '........####.#as#...',
      '.......#wyyb##as#...',
      '......#wyyoob#ss#...',
      '....##wyoooobbb##...',
      '...#wyooobboobbb#...',
      '..#wyoo##ww##obbb#..',
      '.#wooo#wwwwww#obbb#.',
      '#ooob#wwwwwwww#obbb#',
      '####swwwwwwwwwss####',
      '..#sww##www####ws#..',
      '..#sw#cc#ww#mm#ws#..',
      '..#sw#mt#ww#tt#ws#..',
      '..#sww##www#tt#ws#..',
      '..#swwwwwww#yt#ws#..',
      '..#saasssss#tt#ss#..',
      '.##################.',
      '.#mmmmttttttttttdt#.',
      '.##################.',
    ],
    course: [
      '..........####......',
      '.........#wyoo#.....',
      '........#wooooob#...',
      '........#oo##oob#...',
      '........#oowwoob#...',
      '.....###.#ooooo#.###',
      '..###ww#..#ooo#.##w#',
      '.#wwyyw####ob###wws#',
      '.#wywwwsww#b#wwwyws#',
      '.#ywwwaswww#awwyyws#',
      '.#wwwmmsawwwwwwwwss#',
      '.#w#mtmswwwaawww#ss#',
      '.#wmttmswwwaawwwmms#',
      '.#mtmmmsw#wsww#mmtm#',
      '.#tmmmmsww#swwmmmtt#',
      '.#mss###wwwswwmmttt#',
      '.####..##wwswwms###.',
      '.........##ss###....',
      '...........##.......',
      '....................',
    ],
    exams: [
      '....##########......',
      '....#wwwwwwww##.....',
      '....#wtttttww#c#....',
      '..###wwwwwwww#cc#...',
      '..#c#wwwwwwww#####..',
      '..#m#w####wwwwwws#..',
      '..#m#wwwwwwwwwwws#..',
      '..#m#w#######wwws#..',
      '..#m#wwwwwwwwwwws#..',
      '..#m#w####wwwwwws#..',
      '..#m#wwwwwwwwwwws#..',
      '..#m#wwwwwwwwww##...',
      '..#m#w###wwwww#oo#..',
      '..#m#wwwwww##goo#...',
      '..#m#wsssss#ogo#....',
      '..#m#########o#.....',
      '..#mttttttttt#......',
      '..###########.......',
      '....................',
      '....................',
    ],
    lab: [
      '..........##........',
      '.........#cc#.......',
      '.....##...##........',
      '....................',
      '......########......',
      '......#wcccca#......',
      '......##wcca##......',
      '.......#wcca#.......',
      '.......#wcca#.......',
      '......#wwccca#......',
      '......#wmwwca#......',
      '.....#wmttmmca#.....',
      '....#wmtmmtttma#....',
      '....#wmtttttmma#....',
      '...#wmttttmtttta#...',
      '..#wmtcmtttttmtta#..',
      '..#tmttttttttttda#..',
      '..#ttdddddddddddd#..',
      '...##############...',
      '....................',
    ],
    review: [
      '....................',
      '.......######.......',
      '.....##wyyooo##.....',
      '....#wyyoobbbbb#....',
      '...#wyoo####obbb#...',
      '..#wyo##wwww##obb#..',
      '..#wy#wwwwwwww#ob#..',
      '.#wy#wwww#wwwww#ob#.',
      '.#wo#wwww#wwwww#ob#.',
      '.#yo#wwww#wwwww#ob#.',
      '.#yo#wwww##wwww#ob#.',
      '.#oo#wwwwww##ww#ob#.',
      '.#oo#wwwwwwwwww#bb#.',
      '..#oo#wwwwwwws#bb#..',
      '..#ooa##wwss##bbb#..',
      '...#oobba###bbbb#...',
      '....#obbbaaabbb#....',
      '.....##bbbbbb##.....',
      '.......######.......',
      '....................',
    ],
    errors: [
      '...##############...',
      '..#wwwwwwwwwwwwww#..',
      '.#wssssssssssssss#..',
      '.#################..',
      '.#mm#ccmmmmmmyyyo#..',
      '.#mt#mmmmmmmmyyyo#..',
      '.#mt#mmmmmmmmyyyo#..',
      '.#mt#mmmmmmmyomyo#..',
      '.#mt#mtmmtttttttt#..',
      '.#mt#tttttttttttd#..',
      '.#mt#ttwwtttwwttd#..',
      '.#mt#tttwwtwwtttd#..',
      '.#mt#ttttwwwttttd#..',
      '.#mt#tttwwtwwtttd#..',
      '.#mt#ttwwtttwwttd#..',
      '.#mt#tttttttttttd#..',
      '.#tt#dddddddddddd#..',
      '..###############...',
      '....................',
      '....................',
    ],
    stamp: [
      '....................',
      '.......dddddd.......',
      '.....dddddddddd.....',
      '....dddddddddddd....',
      '...dddddddddddddd...',
      '..dddddddddddddddd..',
      '..dddddddddddwwddd..',
      '.dddddddddddwwwwddd.',
      '.ddddddddddwwwwdddd.',
      '.ddddwwdddwwwwddddd.',
      '.dddwwwwdwwwwdddddd.',
      '.ddddwwwwwwwddddddd.',
      '.dddddwwwwwdddddddd.',
      '..dddddwwwdddddddd..',
      '..ddddddwddddddddd..',
      '...dddddddddddddd...',
      '....dddddddddddd....',
      '.....dddddddddd.....',
      '.......dddddd.......',
      '....................',
    ],
    pennant: [
      '....................',
      '.....##.............',
      '....#yy#............',
      '.....########.......',
      '.....#woooooo##.....',
      '.....#wyyooooob###..',
      '.....#wyoobbbbbbbb#.',
      '.....#ooobbbbbb###..',
      '.....#obbbooo##.....',
      '.....########.......',
      '.....#a#............',
      '.....#a#............',
      '.....#a#............',
      '.....#a#............',
      '.....#a#............',
      '...######...........',
      '..#cmmttt###........',
      '.#mttttttddd#.......',
      '.############.......',
      '....................',
    ],
  }
  const color = {
    '#': '#194249',
    w: '#fffbed',
    y: '#ffd371',
    o: '#ef8b45',
    b: '#b44c31',
    g: '#e58044',
    a: '#628e8e',
    s: '#bdd5cd',
    c: '#ceefe5',
    m: '#69c9ab',
    t: '#158475',
    d: '#11615d',
  }
  const cache = new Map()
  // A three-frame detail drawn on the original grid. No translation,
  // rotation or subpixel interpolation of the icon or its border.
  const marks = {
    home: [
      ['#ffdc82', 'M6 12h2v1H6z'],
      ['#f7ac4d', 'M6 13h2v1H6zM12 12h2v1h-2z'],
      ['#fff6b8', 'M6 12h2v1H6zM12 12h2v1h-2z'],
    ],
    course: [
      ['#df732e', 'M4 13h1v1H4zM6 12h1v1H6z'],
      ['#df732e', 'M8 11h1v1H8zM10 10h1v1h-1z'],
      ['#ffde68', 'M11 4h2v1h-2zM11 9h1v1h-1z'],
    ],
    exams: [
      ['#e58842', 'M6 9h4v1H6z'],
      ['#e58842', 'M10 9h3v1h-3z'],
      ['#e58842', 'M13 9h2v1h-2z'],
    ],
    lab: [
      ['#c0ebc9', 'M10 14h1v1h-1z'],
      ['#d2f8df', 'M10 12h1v1h-1zM12 13h1v1h-1z'],
      ['#3aa58e', 'M9 9h1v1H9zM10 7h1v1h-1z'],
    ],
    review: [
      ['#f3a046', 'M9 9h1v1H9z'],
      ['#fffbed', 'M9 7h1v3H9z'],
      ['#194249', 'M10 9h1v1h-1zM11 7h1v2h-1z'],
    ],
    errors: [
      ['#f3b354', 'M7 14h2v1H7zM8 13h2v1H8z'],
      ['#ffdc82', 'M9 12h2v1H9z'],
      ['#fffceb', 'M11 11h1v1h-1zM12 10h2v1h-2z'],
    ],
  }
  const detail = (k) =>
    (marks[k] || [])
      .map(
        ([fill, d], i) =>
          `<path class="way-detail" style="--beat:${k === 'review' && i ? 80 : i * 56}ms" fill="${fill}" d="${d}"/>`
      )
      .join('')
  function render(rows) {
    const paths = {}
    rows.forEach((row, y) => {
      for (let x = 0; x < row.length; ) {
        const k = row[x]
        let end = x + 1
        while (row[end] === k) end++
        if (k !== '.') paths[k] = (paths[k] || '') + `M${x} ${y}h${end - x}v1H${x}Z`
        x = end
      }
    })
    return Object.entries(paths)
      .map(([k, path]) => `<path fill="${color[k]}" d="${path}"/>`)
      .join('')
  }
  return (k, n = 20) => {
    if (!Object.hasOwn(art, k)) return ''
    if (!cache.has(k)) cache.set(k, render(art[k]) + detail(k))
    return `<svg class="waymark way-${k}" width="${n}" height="${n}" viewBox="0 0 20 20" shape-rendering="crispEdges" aria-hidden="true">${cache.get(k)}</svg>`
  }
})()
// An empty week shows a quiet cove. It has no bars, dots, or pseudo-data.
// When work is scheduled, a real stacked chart occupies the same space.
function calendarCove() {
  const { f, r, rep, g, crisp } = islandInk
  const pine = (x, y, k) =>
    g(
      x,
      y,
      r(0, -9, 2, 10, '#6a9381') +
        f(
          'M0 -18H2V-15H4V-12H6V-10H4V-8H6V-6H8V-4H5V-2H-4V-4H-6V-6H-4V-8H-2V-10H-4V-12H-2V-15H0Z',
          '#6da894'
        ) +
        f('M0 -18H1V-3H-4V-4H-6V-6H-4V-8H-2V-10H-4V-12H-2V-15H0Z', '#a1c9a0'),
      0,
      k
    )
  const edge = (x, mirror) =>
    `<g transform="translate(${x} 0) scale(${mirror} 1)">` +
    f('M0 15H9V19H16V17H29V21H44V28H61V30H66V33H86V38H92V40H0Z', '#bfded2') +
    rep(5, (i) => pine(8 + 12 * i, 36, [1.5, 0.8, 1.05, 0.65, 0.45][i])) +
    f('M0 31H23V33H39V36H58V38H74V41H64V44H0Z', '#78b6a0') +
    r(0, 42, 43, 2, '#4c968e') +
    r(28, 44, 30, 2, '#8bc1b5') +
    r(57, 45, 23, 1, '#70afa2') +
    '</g>'
  const waves = rep(4, (j) =>
    rep(9, (k) => {
      const x = (k * 101 + 31 * j) % 416
      return r(x, 40 + j * 4, 6 + (x % 16), 1.5, (j + k) % 2 ? '#ffffff' : '#a3d9d3')
    })
  )
  const sky =
    f(
      'M0 36H50V30H69V27H79V25H98V21H116V23H124V26H134V30H158V35H193V37H229V34H267V30H285V28H292V26H307V29H354V27H380V21H446V40H0Z',
      '#daeee6'
    ) + f('M0 37H45V33H52V29H79V32H101V35H138V37H288V35H326V29H358V31H372V27H403V22H446V40H0Z', '#c8e6dc')
  const boat = g(
    206,
    14,
    r(18, 0, 1.8, 29, '#356260') +
      f('M16 4V24H1V21H4V18H7V14H10V10H13V7H15V4Z', '#ffc270') +
      f('M21 10H23V14H25V18H28V20H30V23H21Z', '#81c7be') +
      r(19, 0, 9, 4, '#d96335') +
      f('M0 26H36V28H33V30H29V32H6V30H3V28H0Z', '#2a6e70') +
      r(6, 27, 26, 2, '#69b0a1') +
      r(11, 34, 13, 1, '#75b4ad')
  )
  const birds = rep(3, (i) =>
    g([147, 167, 281][i], [19, 13, 16][i], f('M0 0H4V2H6V0H10V1.5H7V3H3V1.5H0Z', '#6d9c98'))
  )
  return `<svg aria-hidden="true" class="week-cove" viewBox="0 0 446 55" preserveAspectRatio="none">${crisp(sky + r(0, 38, 446, 17, '#c2e9e3') + waves + edge(0, 1) + edge(446, -1) + birds + boat)}</svg>`
}
// The beam turns once on arrival. Repainting the current page must not
// keep the light moving while a student reads or answers a question.
const lightEmblem = (() => {
  let onShore = false
  return (home) => {
    const mark = document.querySelector('#mast .logo')
    if (!mark) return
    const start = () => {
      if (!db.lite && islandMotion.enabled() && !matchMedia('(prefers-reduced-motion: reduce)').matches)
        mark.classList.add('lighting')
    }
    function finish(e) {
      if (e.animationName === 'port-turn') mark.classList.remove('lighting')
    }
    mark.addEventListener('animationend', finish)
    mark.addEventListener('animationcancel', finish)
    mark.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse' && !e.buttons) start()
    })
    mark.addEventListener('focus', () => {
      if (mark.matches(':focus-visible')) start()
    })
    if (home && !onShore) start()
    onShore = home
  }
})()
