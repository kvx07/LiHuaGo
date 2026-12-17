'use strict'
function setupConveyor(el) {
  // Treat the box as a point at its centre. Speeds and lengths use SI units.
  const settings = [
    ['L', '带长 L', 'm', 2, 16, 1, 6],
    ['u', '带速 u', 'm/s', 1, 8, 1, 4],
    ['v', '箱子初速 v₀', 'm/s', 0, 8, 1, 0],
    ['mu', '动摩擦因数 μ', '', 0.1, 0.6, 0.1, 0.2],
  ]
  const answers = ['到带端前已同速', '恰在带端同速', '到带端仍滑动']
  el.innerHTML = `<div class="conveyor">
  <style>
    .conveyor{container-type:inline-size;width:100%;color:#1b3536;font-size:15px;line-height:1.6;font-variant-numeric:tabular-nums}
    .conveyor *{box-sizing:border-box;min-width:0}
    .conveyor [hidden]{display:none!important}
    .conveyor .cv-layout{display:grid;gap:18px;align-items:start}
    .conveyor .cv-layout>div{display:grid;gap:12px}
    .conveyor .cv-scene{background:#e7f4ee;overflow:hidden;border-radius:12px;border:1px solid var(--line,#cddfd9)}
    .conveyor canvas{display:block;width:100%;height:auto;image-rendering:pixelated}
    .conveyor .cv-ruler{display:flex;justify-content:space-between;font-size:12px;padding:5px 6%;background:#edf6f2;color:#345b56;gap:4px}
    .conveyor .cv-live{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;text-align:center}
    .conveyor small,.conveyor .cv-note{font-size:13px;color:var(--muted,#536f6a)}
    .conveyor .cv-live b{font-size:16px;display:block}
    .conveyor .cv-line{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
    .conveyor .cv-settings{display:grid;gap:8px 18px;grid-template-columns:1fr 1fr}
    .conveyor .cv-settings label{display:grid;font-size:14px;gap:2px}
    .conveyor output{color:#106a60;font-weight:700;white-space:nowrap}
    .conveyor input[type=range]{width:100%;display:block;accent-color:#106a60;height:24px;margin:0;padding:0;cursor:pointer}
    .conveyor .cv-opts{display:grid;gap:6px;grid-template-columns:repeat(3,1fr)}
    .conveyor .cv-opts .btn{font-size:14px;line-height:1.5;padding:9px 6px;white-space:normal;min-height:44px}
    .conveyor .cv-opts .btn:disabled{opacity:.66;cursor:default}
    .conveyor .cv-opts .btn[aria-pressed=true]{background:#106a60;color:white;border-color:#106a60;opacity:1}
    .conveyor .cv-mini{font-size:13px;min-height:36px;padding:6px 12px}
    .conveyor .cv-seek{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center}
    .conveyor .cv-panel{background:#f1f7f4;border:1px solid var(--line,#d3e5df);border-radius:10px;padding:12px 15px}
    .conveyor .cv-panel b,.conveyor summary{color:#106a60}
    .conveyor summary{font-weight:600;cursor:pointer}
    .conveyor .cv-panel p{margin:5px 0;font-size:14px;line-height:1.65;color:#1b3536}
    .conveyor .cv-chart{width:100%;max-width:450px;display:block;margin:auto}
    .conveyor .cv-check{font-weight:bold;color:#a34624}
    @container (min-width:780px){.conveyor .cv-layout{grid-template-columns:1.25fr 1fr;gap:24px}}
    @container (max-width:365px){.conveyor .cv-opts{grid-template-columns:1fr}.conveyor .cv-settings{gap:8px}.conveyor .cv-settings .cv-line{display:grid;gap:0}.conveyor .cv-live b{font-size:14px}.conveyor .cv-mini{padding:5px 8px}}
  </style>
  <div class="cv-layout">
    <div>
      <div class="cv-scene">
        <canvas width="480" height="142" role="img" aria-label="港口传送带向右运动，木箱从左端出发，箱底中心为测量点"></canvas>
        <div class="cv-ruler"><span>0 m</span><span data-cv="motion"></span><span data-cv="end"></span></div>
      </div>
      <div class="cv-live">${[
        ['speed', '箱速', 'm/s'],
        ['pos', '对地位移', 'm'],
        ['slip', '相对滑动', 'm'],
      ]
        .map(([k, l, u]) => `<div><small>${l}</small><b><span data-cv="${k}"></span> ${u}</b></div>`)
        .join('')}</div>
      <div data-cv="playback" hidden>
        <div class="cv-seek"><button class="btn cv-mini" type="button" data-cv="pause">暂停</button><input data-cv="time" type="range" min="0" max="1000" value="0" aria-label="调整时间"><output data-cv="clock"></output></div>
        <svg class="cv-chart" data-cv="chart" viewBox="0 0 328 132" role="img" aria-label="箱速与带速随时间变化的图像，两线间的阴影面积表示相对滑动路程"></svg>
        <div class="cv-note">绿线表示带速，橙线表示箱速。两线之间的阴影面积就是相对滑动路程。拖动时间轴可逐段查看。</div>
      </div>
    </div>
    <div>
      <div class="cv-line"><b>调节水平传送带</b><div><button type="button" class="btn cv-mini" data-cv="reset">恢复初值</button> <button type="button" class="btn cv-mini" data-cv="next">换一组</button></div></div>
      <div class="cv-settings">${settings.map(([k, l, u, min, max, step, v]) => `<label><span class="cv-line"><span>${l}</span><output data-cv="${k}Val"></output></span><input data-cv="${k}" aria-label="${l}" type="range" min="${min}" max="${max}" step="${step}" value="${v}"></label>`).join('')}</div>
      <div class="cv-note">带面向右匀速运动。箱子质量 1 kg，沿带向右进入或静止放下，按质点计算。取 g = 10 m/s²，忽略空气阻力。</div>
      <b>预测箱子到达右端时的情况</b>
      <div class="cv-opts">${answers.map((a) => `<button class="btn" type="button" aria-pressed="false">${a}</button>`).join('')}</div>
      <div class="cv-panel" data-cv="result" aria-live="polite"></div>
    </div>
  </div></div>`
  const root = el.querySelector('.conveyor')
  const q = (k) => root.querySelector('[data-cv="' + k + '"]')
  const buttons = [...root.querySelectorAll('.cv-opts button')]
  const ctx = root.querySelector('canvas').getContext('2d')
  const fmt = (n) => String(+n.toFixed(3))
  const compact = (n) => String(+n.toFixed(2))
  const ink = '#1b3536',
    green = '#106a60',
    orange = '#d76b40'
  const rect = (x, y, w, h, c) => {
    ctx.fillStyle = c
    ctx.fillRect(Math.round(x), Math.round(y), w, h)
  }
  function scene(x, travel, L, sliding, sign) {
    // One logical pixel grid keeps the harbour crisp without external art assets.
    rect(0, 0, 480, 142, '#b2dce4')
    rect(0, 39, 480, 28, '#ceedeb')
    rect(0, 60, 480, 8, '#f5f3cf')
    for (const [x, y] of [
      [9, 26],
      [163, 16],
      [282, 33],
      [390, 14],
    ]) {
      rect(x, y, 64, 4, '#fff6dc')
      rect(x + 11, y - 5, 46, 6, '#fff6dc')
      rect(x + 23, y - 9, 19, 5, '#fff6dc')
    }
    rect(333, 13, 25, 25, '#fff3ae')
    rect(328, 18, 35, 15, '#fff3ae')
    for (let j = 0; j < 60; j++) {
      const h = Math.round(6 + 9 * Math.sin(j * 0.18) ** 2 + 8 * Math.cos(j * 0.36) ** 2)
      rect(8 * j, 68 - h, 8, h, '#82b3b1')
    }
    rect(0, 68, 480, 29, '#70b3b9')
    for (let j = 0; j < 48; j++) rect((j * 53) % 480, 70 + ((j * 13) % 27), 4 + (j % 8), 1, '#b4e0d8')
    for (const k of [91, 390]) {
      for (let j = 0; j < 7; j++) rect(k + 4 * j, 50 - j * 2, 4, 18 + j * 2, '#3f807d')
      rect(k + 28, 35, 8, 33, '#3f807d')
      rect(k + 28, 28, 8, 8, '#ec8350')
      rect(k + 26, 25, 12, 3, ink)
      rect(k + 28, 18, 8, 7, '#fff0b2')
      rect(k + 26, 15, 12, 3, ink)
      rect(k + 30, 11, 4, 4, ink)
    }
    for (const k of [0, 215, 243, 451]) {
      rect(k, 77, 27, 20, ink)
      rect(k + 1, 78, 25, 18, k === 243 ? '#e8ad4b' : '#ca7050')
      for (let i = 0; i < 5; i++) rect(k + 3 + 5 * i, 79, 2, 16, '#ffe9bc55')
    }
    rect(0, 96, 480, 46, '#476967')
    rect(0, 97, 480, 4, '#7f9791')
    for (let k = 0; k < 480; k += 32) rect(k, 100, 2, 42, '#375652')
    rect(18, 104, 444, 28, ink)
    rect(13, 109, 454, 18, ink)
    rect(19, 110, 442, 16, '#438881')
    for (let i = 0; i < 13; i++) {
      const cx = 36 + 34 * i
      rect(cx - 7, 112, 14, 12, ink)
      rect(cx - 5, 110, 10, 16, ink)
      rect(cx - 4, 114, 8, 8, '#a0bcb4')
      const angle = (travel * 408) / L / 8
      rect(cx + 4 * Math.cos(angle) - 1, 117 + 4 * Math.sin(angle), 2, 2, ink)
    }
    const phase = ((travel * 408) / L) % 18
    for (let i = 0; i < 24; i++) {
      rect(19 + i * 18 + phase, 105, 9, 3, '#f2d178')
      rect(35 + i * 18 - phase, 128, 9, 3, '#93a59a')
    }
    const cx = Math.round(36 + (408 * x) / L)
    rect(cx - 18, 73, 36, 31, ink)
    rect(cx - 16, 75, 32, 27, '#b86e39')
    rect(cx - 14, 77, 28, 20, '#efab58')
    rect(cx - 14, 77, 28, 3, '#ffdc8f')
    for (let i = -7; i <= 7; i += 7) rect(cx + i, 80, 1, 17, '#cb8445')
    rect(cx - 4, 75, 8, 9, '#fff1c2')
    rect(cx + 3, 88, 9, 6, '#fff7e2')
    rect(cx + 5, 90, 5, 1, ink)
    rect(cx + 5, 92, 3, 1, ink)
    rect(cx - 2, 101, 4, 3, '#fff7e2')
    if (sliding) {
      const ax = cx + sign * 14
      rect(cx - 12, 63, 25, 3, ink)
      for (let j = 0; j < 6; j++) rect(ax - sign * j, 64 - j, 1, 2 * j + 1, ink)
    }
  }
  function model({ L, u, v, mu }) {
    const a = Math.sign(u - v) * mu * 10
    const tc = Math.abs(u - v) / (mu * 10),
      xc = ((u + v) * tc) / 2
    const type = Math.abs(xc - L) < 1e-8 ? 1 : xc < L ? 0 : 2
    // Stable quadratic root when the box leaves before the speeds match.
    const end = type === 2 ? (2 * L) / (v + Math.sqrt(v * v + 2 * a * L)) : tc + Math.max(0, L - xc) / u
    return { L, u, v, mu, a, tc, xc, type, end }
  }
  let m,
    choice = -1,
    t = 0,
    frame = 0,
    done = false,
    run = 0
  function draw() {
    const { L, u, v, a, tc, end } = m,
      dt = Math.min(t, tc)
    const speed = v + a * dt,
      x = ((v + speed) * dt) / 2 + Math.max(0, t - tc) * u
    const slip = Math.abs(x - u * t),
      sliding = t < tc - 1e-8
    scene(x, u * t, L, sliding, Math.sign(a))
    q('motion').textContent = sliding ? (a > 0 ? '摩擦力向右' : '摩擦力向左') : '同速 · 摩擦力为零'
    q('speed').textContent = compact(speed)
    q('pos').textContent = compact(x)
    q('slip').textContent = compact(slip)
    q('clock').textContent = t.toFixed(2) + ' s'
    q('time').value = Math.round((t / end) * 1000)
    q('time').setAttribute('aria-valuetext', t.toFixed(2) + ' 秒')
    if (choice === -1) return
    const tx = (s) => 37 + (263 * s) / end,
      ty = (w) => 107 - (73 * w) / Math.max(u, v)
    const px = tx(t),
      py = ty(speed),
      corner = tx(dt)
    q('chart').innerHTML = `
      <g fill="${ink}" font-size="12"><text x="8" y="14">v (m/s)</text><text x="306" y="111">t</text><text x="23" y="121">0</text><text x="300" y="124" text-anchor="end">${compact(end)} s</text><text x="27" y="${ty(u) + 4}" text-anchor="end" fill="${green}">${u}</text>
      ${v !== u && v !== 0 ? `<text x="27" y="${ty(v) + 4}" text-anchor="end" fill="#a34624">${v}</text>` : ''}</g>
      <path d="M37 18V107H300" fill="none" stroke="#8ba49b"/>
      <path d="M37 ${ty(u)} H${corner} V${py} L37 ${ty(v)} Z" fill="#f4c692" opacity=".65"/>
      <path d="M37 ${ty(u)} H300" fill="none" stroke="${green}" stroke-width="3"/>
      <path d="M37 ${ty(v)} L${corner} ${py} H${px}" fill="none" stroke="${orange}" stroke-width="2.5" ${t > tc ? 'stroke-dasharray="7 2"' : ''}/>
      <path d="M${px} ${py} V107" stroke="${ink}" stroke-dasharray="2 3"/><circle cx="${px}" cy="${py}" r="4" fill="${orange}" stroke="white"/>`
  }
  function explain() {
    if (done) return
    done = true
    const { u, v, a, tc, xc, type, L, mu, end } = m
    const out = type === 2 ? v + a * end : u
    const slip = Math.abs(u * end - L)
    const intro = !a
      ? '箱子一开始就与带同速，水平合力为零。'
      : '取向右为正，箱子' +
        (a > 0 ? '比带慢，摩擦力向右' : '比带快，摩擦力向左') +
        '，a = ' +
        fmt(a) +
        ' m/s²。若带足够长，共速需要 t₁ = |u − v₀|/(μg) ≈ ' +
        fmt(tc) +
        ' s。'
    const compare =
      '共速位置 x₁ = (v₀ + u)t₁/2 ≈ ' +
      fmt(xc) +
      ' m，' +
      ['小于', '等于', '大于'][type] +
      '带长 ' +
      L +
      ' m。'
    const path =
      type === 2
        ? '全程仍在滑动。由 v末² = v₀² + 2aL 得 v末 ≈ ' + fmt(out) + ' m/s，再用 t = 2L/(v₀ + v末)。'
        : type === 1
          ? '恰在右端同速，运动时间就是 t₁。'
          : '共速后无水平外力，余下 ' + fmt(L - xc) + ' m 随带匀速运动。总时间 t = t₁ + (L − x₁)/u。'
    q('result').innerHTML =
      `<b${choice === type ? '' : ' class="cv-check"'}>${choice === type ? '预测正确' : '再看共速位置'} · ${answers[type]}</b>
      <p>${intro}${a ? compare : ''}</p><p>${a ? path : '全程匀速，t = L/u。'}总用时约 ${fmt(end)} s。</p>
      <details><summary>摩擦生热从哪里算？</summary><p>带面经过 u × t ≈ ${fmt(u * end)} m，箱子对地移动 ${L} m。相对滑动方向没有反转，所以相对路程为 |ut − L| ≈ ${fmt(slip)} m。摩擦生热 Q = μmg × 相对路程 ≈ ${fmt(mu * 10 * slip)} J。${!a ? '箱子和带没有相对滑动，所以不发热。' : ''}</p></details>`
  }
  function stop() {
    cancelAnimationFrame(frame)
    frame = 0
    q('pause').textContent = t >= m.end ? '重播' : '继续'
  }
  function play() {
    if (t >= m.end) t = 0
    const start = performance.now(),
      initial = t
    q('pause').textContent = '暂停'
    const tick = (now) => {
      if (!root.isConnected) return
      // Use a bounded playback duration, while all displayed times remain physical.
      t = Math.min(
        m.end,
        initial + (Math.max(0, now - start) * m.end) / Math.max(1800, Math.min(5200, m.end * 1000))
      )
      draw()
      if (t >= m.end) {
        stop()
        explain()
      } else frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
  }
  function reset(values) {
    cancelAnimationFrame(frame)
    frame = 0
    choice = -1
    t = 0
    done = false
    const params = {}
    settings.forEach(([k, l, u], i) => {
      if (values) q(k).value = values[i]
      params[k] = Number(q(k).value)
      q(k + 'Val').textContent = params[k] + ' ' + u
    })
    m = model(params)
    q('end').textContent = m.L + ' m'
    buttons.forEach((b) => {
      b.disabled = false
      b.setAttribute('aria-pressed', 'false')
    })
    q('playback').hidden = true
    q('result').innerHTML =
      '<b>选一个预测，启动传送带</b><p>如果带足够长，箱子要运动多远才能与带同速？把这个距离与带长比较。图中黑箭头表示摩擦力方向。</p>'
    draw()
  }
  buttons.forEach(
    (b, i) =>
      (b.onclick = () => {
        choice = i
        b.setAttribute('aria-pressed', 'true')
        buttons.forEach((b) => (b.disabled = true))
        q('playback').hidden = false
        q('result').textContent = '观察箱子速度与带速的差距。动画按比例播放，读数为实际运动时间。'
        if (root.getBoundingClientRect().top < 0) root.scrollIntoView({ block: 'start' })
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          t = m.end
          draw()
          stop()
          explain()
        } else play()
      })
  )
  for (const [k] of settings) q(k).oninput = () => reset()
  q('reset').onclick = () => reset(settings.map((s) => s[5]))
  const cases = [
    [4, 4, 0, 0.2],
    [5, 3, 7, 0.2],
    [10, 3, 7, 0.2],
    [3, 6, 2, 0.4],
    [7, 5, 5, 0.3],
    [8, 2, 6, 0.4],
  ]
  q('next').onclick = () => reset(cases[run++ % cases.length])
  q('pause').onclick = () => (frame ? stop() : play())
  q('time').oninput = (e) => {
    t = m.end * (Number(e.target.value) / 1000)
    stop()
    draw()
    if (t >= m.end) explain()
  }
  reset()
}
