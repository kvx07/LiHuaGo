'use strict'
function portLevel(s) {
  const v = tripSaved(s)
  if (!v?.operation) return 0
  if (!tripRepaired(s)) return 1
  return v.passedPaper ? 3 : 2
}
function portFlags() {
  return islandPanorama.keys.map((id) => portLevel(bySkill[id]))
}
function portScene({ arrival = false, pins = false, label = '', caption = '', control = true } = {}) {
  const desc = arrival
    ? '薄暮中的码头。返航船停在港口，栈桥中间断开，山顶灯塔的窗户暗着。'
    : '从左向右是货站、断桥、灯塔和反应塔。选择地点查看现场。'
  return `<div class="port-scene${arrival ? ' prologue' : ''}">
      <canvas id="dockView" width="560" height="222" role="img" aria-label="${esc(label || desc)}"></canvas>
      ${caption ? `<div class="port-title">${caption}</div>` : ''}
      ${pins ? '<div class="port-sites" id="portSites" role="group" aria-label="选择现场，可用左右方向键"></div>' : ''}
      ${control ? islandMotion.control() : ''}
    </div>`
}
function mountPort(options = {}) {
  const cv = $('dockView'),
    media = window.matchMedia('(max-width: 640px)')
  let painter, panorama
  function mount() {
    const compact = media.matches
    cv.width = compact ? 316 : 560
    cv.height = compact ? (options.region ? 234 : 223) : 222
    painter = dockArt.paint(cv)
    panorama = (options.region ? islandOverlook : islandPanorama).build(cv.width, cv.height, options)
    islandMotion.drop(cv)
    islandMotion.register(cv, (t, now) => panorama.scene(painter, t, now))
    options.resize?.(panorama.piers, cv.width, cv.height)
  }
  mount()
  media.addEventListener?.('change', mount)
  return () => {
    islandMotion.drop(cv)
    media.removeEventListener?.('change', mount)
  }
}
// The cabin and the miniature on its pass use exactly the same sprite.
function buildCabin(cv) {
  const {
    sheet,
    paint,
    random,
    coast,
    night,
    slate,
    ivory,
    red,
    shadow,
    beam,
    cider,
    copper,
    pine,
    silver,
    dark,
    edge,
    foam,
  } = shoreInk
  const { lamp, wire, crate, platform, gulls } = harborProps
  const { w, h, r, line, pt, oval, poly, layer, glow, alpha, clip, fade } = paint(cv)
  const rand = random(3052)
  const ocean = paint(sheet(172, 112))
  coast(ocean, {
    theme: 'amber',
    city: false,
    horizon: 69,
    sunX: 0.34,
    sunY: 0.48,
    sunR: 10,
    seed: 1922,
    peaks: 2,
  })
  const frame = '#19283c',
    wood = '#815444',
    light = '#bf8058',
    casing = '#355566',
    brass = '#cea362',
    blue = '#375160',
    glaze = '#6b8985'
  r(0, 0, w, h, frame)
  for (let i = 0; i < w; i += 16) {
    r(i + 2, 0, 14, h, casing)
    r(i + 3, 0, 1, h, glaze)
    r(i + 5, 0, 10, h, '#2b4354')
    for (let j = 0; j < 20; j++) r(i + 5 + rand() * 8, rand() * h, 1, rand() * 12, blue)
    for (const y of [18, 123]) r(i + 9, y, 1, 1, brass)
  }
  const x = 114,
    y = 73
  oval(x, y, 67, 67, frame)
  oval(x, y, 65, 65, wood)
  oval(x, y, 64, 64, light)
  oval(x, y, 62, 62, '#485f68')
  oval(x, y, 59, 59, dark)
  const radius = 57
  for (let j = -radius; j <= radius; j++) {
    const dx = Math.round(Math.sqrt(radius * radius - j * j))
    clip(x - dx, y + j, dx * 2 + 1, 1, () => layer(ocean.cv, x - 86, y - 55))
  }
  for (let j = 0; j < 20; j++) {
    const px = x + Math.cos((j * Math.PI) / 10) * 62,
      py = y + Math.sin((j * Math.PI) / 10) * 62
    r(px - 1, py - 1, 3, 3, shadow)
    r(px - 1, py - 1, 2, 2, brass)
    pt(px - 1, py - 1, ivory)
  }
  for (const u of [-31, 31]) {
    const v = x + u
    r(v - 2, y - 48, 4, 97, frame)
    r(v - 2, y - 48, 1, 97, wood)
    r(v + 1, y - 48, 1, 97, casing)
  }
  r(x - 58, y - 7, 116, 4, frame)
  r(x - 58, y - 7, 116, 1, wood)
  alpha(0.2, () => {
    poly([69, 45, 76, 38, 78, 38, 63, 60, 60, 61], ivory)
    line(77, 45, 63, 64, ivory)
    poly([161, 40, 166, 49, 150, 67, 150, 57], ivory)
  })
  for (let i = 0; i < 5; i++) {
    const u = 4 + i * 14
    if (i < 3) {
      r(u, 93, 11, 31, frame)
      r(u + 1, 94, 8, 30, wood)
      r(u + 1, 95, 6, 21, copper)
    }
    r(u, 119, 14, 13, frame)
  }
  platform(paint(cv), -2, 125, w + 4)
  for (let j = 0; j < 6; j++) {
    const y = 133 + j * 7
    r(0, y, w, 6, j < 2 ? '#865044' : '#523c42')
    r(0, y, w, 1, j < 2 ? '#daa36b' : wood)
    for (let k = 0; k < 8; k++) {
      const u = rand() * w
      r(u, y + 2, rand() * 16 + 2, 1, wood)
      r(u, y, 1, 6, night)
    }
  }
  const props = { r, line, pt, oval, glow, poly, alpha }
  const lampX = 32
  wire(props, -1, 1, 85, -1, 15, night)
  wire(props, 154, -4, 240, 4, 18, night)
  wire(props, 155, -4, 229, 1, 8, brass)
  r(lampX, 3, 2, 31, night)
  r(lampX - 4, 29, 10, 5, night)
  poly([lampX - 12, 41, lampX - 4, 31, lampX + 6, 31, lampX + 14, 41], frame)
  poly([lampX - 10, 39, lampX - 3, 32, lampX + 4, 32, lampX + 11, 39], copper)
  r(lampX - 12, 40, 26, 2, wood)
  r(lampX - 9, 42, 20, 1, brass)
  r(lampX - 4, 43, 10, 6, beam)
  r(lampX - 2, 43, 6, 5, ivory)
  glow(lampX, 45, 31, '#ffb34b', 0.5)
  alpha(0.14, () => poly([22, 43, 44, 43, 75, 125, -12, 125], beam))
  platform(paint(cv), -3, 85, 56)
  for (let i = 0; i < 7; i++) {
    const sy = 77 - rand() * 9
    r(i * 4 + 3, sy, 4, 84 - sy, [wood, '#2f7b78', red][i % 3])
    r(i * 4 + 3, sy + 2, 3, 1, i % 2 ? ivory : beam)
    r(i * 4 + 4, 82, 1, 1, silver)
  }
  r(36, 67, 9, 15, night)
  r(37, 68, 7, 12, glaze)
  r(38, 69, 2, 7, silver)
  r(33, 73, 15, 12, night)
  r(34, 74, 13, 10, casing)
  r(34, 78, 13, 6, '#3e9b8b')
  r(35, 75, 3, 5, '#cde8d6')
  r(35, 65, 11, 3, wood)
  crate(props, 7, 138, 24, 'teal')
  crate(props, 24, 148, 21, 'wood')
  crate(props, 186, 140, 23, 'red')
  crate(props, 202, 146, 27, 'wood')
  crate(props, 204, 119, 15, 'teal')
  r(186, 33, 36, 45, frame)
  r(188, 35, 32, 41, wood)
  r(190, 37, 28, 37, light)
  r(191, 38, 26, 35, '#e6bf82')
  r(192, 40, 24, 26, '#d7d298')
  oval(203, 51, 8, 10, '#7fa682')
  oval(208, 58, 6, 3, '#7fa682')
  for (let i = 0; i < 6; i++) pt(197 + i * 2, 44 + i * 3, wood)
  r(203, 36, 3, 3, red)
  r(192, 69, 16, 1, wood)
  r(210, 69, 4, 1, wood)
  r(178, 92, 50, 5, night)
  r(178, 92, 50, 1, brass)
  lamp(props, 193, 87, true, 12)
  glow(101, 89, 57, '#ffe1a3', 0.15)
  oval(x, 140, 33, 4, '#42303c')
  return cv
}
function animateCostume(canvas, getLook) {
  const b = dockArt.paint(canvas)
  const scene = buildCabin(dockArt.sheet(b.w / 2, b.h / 2))
  let poses, stamp
  function update() {
    const look = getLook()
    poses = [dockArt.closeup(look), dockArt.closeup(look, true)]
    stamp = -1
  }
  update()
  function frame(t) {
    const i = dockArt.blinks(t, 51) ? 1 : 0
    if (stamp === i) return
    stamp = i
    b.layer(scene, 0, 0, 1, 2)
    b.layer(poses[i], 144, 40, 1, 3)
  }
  islandMotion.register(canvas, frame)
  return () => {
    update()
    frame(0)
  }
}
