'use strict'
// Every palette has one shared coast. Diagram colours, axis labels and
// reagent colours are independent of the environment selected here.
const shoreSeasons = {
  island: { name: '海岛', mist: '#e8f1e9', sky: ['#73bfd7', '#d8eded', '#fff2d3'], water: '#418e9b' },
  night: { name: '夜航', mist: '#172e40', sky: ['#132641', '#2e5278', '#aaa1a9'], water: '#294e70' },
  christmas: { name: '圣诞', mist: '#e6f0f3', sky: ['#759ab8', '#c5e0eb', '#f9eddb'], water: '#4c8299' },
  spring: { name: '春节', mist: '#fbecda', sky: ['#d08374', '#ffbd86', '#ffe0a5'], water: '#975c58' },
}
function shoreSeason() {
  const choice = db.traveler.season
  return Object.hasOwn(shoreSeasons, choice) ? choice : 'island'
}
function setShore(choice = shoreSeason()) {
  document.documentElement.dataset.season = choice
}
function shoreEmblem(k) {
  const c = shoreSeasons[k],
    gold = '#ffdb80'
  const tree =
    '<path fill="#16535a" d="M16 4h2v3h2v2h-1v1h3v2h-2v1h4v2H11v-2h3v-1h-2v-2h3V9h-1V7h2z"/><path fill="#fef7d5" d="M16 4h2v3h-2zm-2 5h6v1h-6zm0 3h7v1h-7z"/>'
  const lantern =
    '<path fill="#7b302b" d="M17 0h1v6h-1zm-3 5h7v2h-7zm0 8h7v2h-7zm3 2h1v2h-1z"/><path fill="#bb3c30" d="M13 7h9v6h-9zm-1 1h11v4H12z"/><path fill="#ffc454" d="M16 7h2v6h-2zm0 8h3v2h-3z"/>'
  const moon =
    '<path fill="#ffeaa2" d="M15 3h3v1h-2v2h-1v3h2v1h3V9h1v2h-2v1h-5v-1h-2V9h-1V6h1V4h3z"/><path fill="#fff" d="M4 4h2v1H4zm4 6h1v1H8zm15-7h1v3h-1zm-1 1h3v1h-3z"/>'
  const sun =
    '<path fill="#fff3c9" d="M16 3h4v1h2v2h1v4h-1v1h-8v-1h-1V6h1V4h2z"/><path fill="#f4fbf5" d="M4 7h5v1h2v1H2V8h2zm19 3h5v1h-5z"/>'
  const land = { island: '#326861', night: '#193044', christmas: '#2f566d', spring: '#743e48' }[k]
  return `<svg viewBox="0 0 48 20" aria-hidden="true" width="96" height="40" shape-rendering="crispEdges">
  <path fill="${c.sky[0]}" d="M0 0h48v20H0z"/>
  <path fill="${c.sky[1]}" d="M0 10h48v4H0z"/>
  <path fill="${c.sky[2]}" d="M0 12h48v2H0z"/>
  <path fill="${c.water}" d="M0 14h48v6H0z"/>
  <path fill="${gold}" d="M19 15h9v1h-9zm5 2h6v1h-6zm-4 2h6v1h-6z"/>
  <path fill="${land}" opacity=".55" d="M0 9h6v1h4v1h3v1h3v1h2v1H0zM31 14v-1h3v-1h3v-1h5V9h6v5z"/>
  <path fill="${land}" d="M0 11h3V8h1V6h1v2h1v3h1v2h2v1h3v1h2v1H0zM35 17v-1h2v-1h2v-2h2v-3h1V8h1v2h1v3h1v-3h1V6h1v4h1v7z"/>
  <path fill="${c.sky[2]}" d="M9 17h6v1H9zm21-2h3v1h-3zM3 18h3v1H3zm35 0h4v1h-4z"/>
  <g transform="translate(8 0)">${{ island: sun, night: moon, christmas: tree, spring: lantern }[k]}</g></svg>`
}
function shorePicker() {
  return `<h3 id="shoreTitle">界面主题</h3><div class="shore-picker" role="group" aria-labelledby="shoreTitle">${Object.entries(
    shoreSeasons
  )
    .map(([k, c]) =>
      btn(
        shoreEmblem(k) + '<span>' + c.name + '</span>' + icon('check', 14),
        'shore:' + k,
        'shore-choice',
        `data-shore="${k}" aria-pressed="${k === shoreSeason()}"`
      )
    )
    .join('')}</div>`
}

// Repaint just the landscapes. Rebuilding the page here would discard an
// unsaved costume, a selected island or an answer in progress.
function refreshShore() {
  const choice = shoreSeason()
  setShore(choice)
  for (const button of document.querySelectorAll('.shore-picker [data-shore]'))
    button.setAttribute('aria-pressed', String(button.dataset.shore === choice))
  if ($('coast')) drawCoast($('coast'), ss() === 'C')
  chartRoutes.repaint()
  $('districtMap')?.dispatchEvent(new Event('shorechange'))
}
handlers.shore = (choice) => {
  if (!Object.hasOwn(shoreSeasons, choice) || choice === shoreSeason()) return
  // Retain the original save field for old profiles and offline backups.
  db.traveler.season = choice
  refreshShore()
  save()
}
