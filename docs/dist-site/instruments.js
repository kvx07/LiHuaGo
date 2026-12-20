'use strict'
;
// balance.js
'use strict'

// 实验模型仅使用题目给出的常数。状态在两项实验之间独立保留。
function setupBalance(el) {
  const sample = [
    {
      title: '除铁保铜',
      task: '缓慢调高 pH，在不损失铜的前提下除去铁。',
      given:
        '25 ℃ 下，Fe³⁺、Cu²⁺ 的初始浓度分别为 0.10、0.010 mol/L。Fe(OH)₃ 与 Cu(OH)₂ 的溶度积依次为 10⁻³⁸、10⁻²⁰。取 Kw = 10⁻¹⁴，忽略体积变化、络合及其他反应。',
      predict: '从 pH = 1 开始调高，谁先形成沉淀？',
      picks: ['铁离子', '铜离子', '同时沉淀'],
      correct: 0,
      proof:
        '用初始浓度求刚饱和的 pH。Fe³⁺ 的临界值约 1.67，Cu²⁺ 为 5。开始沉淀后，还要继续调高 pH 才能让铁的残余浓度达标。',
      min: 1,
      max: 7,
      step: 0.1,
      initial: 2,
      label: '溶液 pH',
    },
    {
      title: '压缩与平衡',
      task: '压缩使平衡向左移动，气体的颜色会变浅吗？',
      given:
        '理想气体 N₂O₄(g) ⇌ 2NO₂(g)。在 1 L 容器中，两者平衡时各有 1 mol。N₂O₄ 无色，NO₂ 红棕色。恒温改变体积，沿相同光程观察。',
      predict: '把容器压到 0.50 L。新平衡与压缩前相比，NO₂ 浓度如何变化？',
      picks: ['减小', '不变', '增大'],
      correct: 2,
      proof:
        '压缩瞬间 NO₂ 浓度从 1 变为 2 mol/L，随后平衡逆移，降至 1.5 mol/L。与压缩前相比仍然增大，颜色更深。',
      min: 0.25,
      max: 4,
      step: 0.25,
      initial: 0.5,
      label: '改变后的体积',
    },
  ]
  let tab = 0
  const fresh = (i) => ({ prediction: null, value: sample[i].initial, strict: false, moles: false })
  const state = [fresh(0), fresh(1)]
  const field = (name) => el.querySelector('[data-bal="' + name + '"]')
  const key = (id, text, pressed) =>
    '<button type="button" data-bal="' +
    id +
    '" class="btn' +
    (pressed ? ' primary' : '') +
    '"' +
    (pressed == null ? '' : ' aria-pressed="' + pressed + '"') +
    '>' +
    text +
    '</button>'

  el.classList.add('balance')
  el.innerHTML = `<style>
    .balance{container-type:inline-size;min-width:0;color:#1b3536;font-size:15px;line-height:1.7}
    .balance .bal-choices{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
    .balance .bal-choices .btn{padding:8px 14px;font-size:14px;white-space:normal}
    .balance .bal-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.18fr);gap:28px;padding-top:18px}
    .balance .bal-dialog p{margin:8px 0 14px;color:var(--muted);font-size:14px}
    .balance .bal-dialog h3{margin:0;line-height:1.6;font-size:17px}
    .balance .bal-ask{font-weight:600;margin:12px 0 10px}
    .balance .bal-dialog .bal-result{border-top:1px solid var(--line);padding-top:10px;margin:14px 0 0;line-height:1.7}
    .balance strong{color:#106a60}
    .balance .bal-board{min-width:0;align-self:start;padding:18px 20px;background:#f5f8f6;border-radius:10px}
    .balance .bal-title{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-weight:550}
    .balance .bal-title output{font-size:20px;font-weight:650;font-variant-numeric:tabular-nums;color:#106a60}
    .balance .bal-board input[type=range]{display:block;width:100%;height:32px;padding:0;margin:3px 0;border:0;cursor:pointer;accent-color:#106a60;background:transparent}
    .balance .bal-board input:disabled{cursor:default}
    .balance .bal-scale{display:flex;justify-content:space-between;color:var(--muted);font-size:12px;font-variant-numeric:tabular-nums}
    .balance .bal-switch{display:flex;align-items:center;gap:9px;cursor:pointer;font-size:14px;font-weight:550;margin:14px 0 4px}
    .balance .bal-switch input{flex-shrink:0}
    .balance .bal-caption{font-size:13px;color:var(--muted);margin:8px 0}
    .balance .bal-reading{font-variant-numeric:tabular-nums;font-size:14px;line-height:1.65;margin-top:14px}
    .balance .bal-reading .bal-message{margin-top:13px;padding-top:10px;border-top:1px solid var(--line);font-size:14px}
    .balance .bal-line{display:flex;gap:8px;align-items:baseline;flex-wrap:wrap;justify-content:space-between}
    .balance .bal-line b{font-weight:600}
    .balance .bal-bar{height:8px;border-radius:2px;background:#dce7e2;position:relative;margin:6px 0 11px}
    .balance .bal-bar i{display:block;height:100%;position:absolute;top:0;border-radius:2px}
    .balance .bal-dark{background:#106a60}
    .balance .bal-light{background:#d76b40}
    .balance .bal-chart{margin:16px 0 0}
    .balance .bal-axis{font-size:12px;display:flex;justify-content:space-between;line-height:1;color:var(--muted);padding-top:2px}
    .balance .bal-pointer{position:absolute;top:-4px;height:16px;width:2px;margin-left:-1px;background:#1b3536;box-shadow:0 0 0 1px white}
    .balance .bal-dot{position:absolute;top:-1px;width:10px;height:10px;margin-left:-5px;border-radius:50%;background:#106a60}
    .balance .bal-hollow{background:#fff;border:2px solid #d76b40}
    .balance .bal-rest{margin-top:14px;border-top:1px solid var(--line);padding-top:12px}
    .balance .bal-rest summary{color:#106a60;font-weight:600;cursor:pointer}
    .balance .bal-rest p{margin-top:8px;font-size:14px}
    .balance .bal-note{font-size:13px;color:var(--muted);line-height:1.65}
    .balance .bal-bad{color:#97431e}
    @container(max-width:740px){.balance .bal-split{grid-template-columns:minmax(0,1fr);gap:16px}}
    @container(max-width:410px){.balance .bal-board{padding:14px}.balance .bal-choices .btn{padding:7px 10px}.balance .bal-title output{font-size:18px}}
  </style>
  <div class="bal-choices" data-bal="tabs" role="group" aria-label="化学实验"></div>
  <div data-bal="body"></div>`

  // 输入 log10(c)，输出便于比较的科学记数法。先对极接近整数的指数去噪。
  function concentration(log) {
    const exponent = Math.floor(log + 1e-9)
    const factor = Number((10 ** (log - exponent)).toFixed(2))
    return (factor === 1 ? '' : factor + ' × ') + '10<sup>' + String(exponent).replace('-', '−') + '</sup>'
  }

  function phChart(s) {
    const p = s.value
    // 水合金属离子的平衡浓度受初始浓度和饱和浓度双重限制。
    const iron = Math.min(-1, 4 - 3 * p)
    const copper = Math.min(-2, 8 - 2 * p)
    const lower = s.strict ? 5 : 3
    const upper = 5
    const x = (v) => ((v - 1) / 6) * 100
    const marker = '<span class="bal-pointer" style="left:' + x(p) + '%"></span>'
    const band = (name, value, start, end, solid) =>
      '<div class="bal-line"><span>' +
      name +
      '</span><b>' +
      concentration(value) +
      ' mol/L</b></div>' +
      '<div class="bal-bar" aria-hidden="true"><i class="' +
      (solid ? 'bal-dark' : 'bal-light') +
      '" style="left:' +
      x(start) +
      '%;width:' +
      (x(end) - x(start)) +
      '%"></i>' +
      '<span class="bal-dot' +
      (solid ? '' : ' bal-hollow') +
      '" style="left:' +
      x(solid ? start : end) +
      '%"></span>' +
      marker +
      '</div>'
    const ironOK = p >= lower
    const copperOK = p < upper
    let reason = !ironOK ? '铁的残余浓度仍偏高。' : ''
    if (!copperOK) reason += p === 5 ? '铜恰好饱和，达不到严格未饱和的要求。' : '铜已开始沉淀。'
    const success = ironOK && copperOK
    if (success) reason = '铁的残余浓度达标，铜仍未饱和。'
    return `<div>目标为 c(Fe³⁺) ≤ ${s.strict ? '10⁻¹¹' : '10⁻⁵'} mol/L，且 Cu(OH)₂ 严格未饱和。</div>
      <div class="bal-chart">${band('除铁 · pH ≥ ' + lower, iron, lower, 7, true)}
      ${band('保铜 · pH < 5', copper, 1, upper, false)}
      <div class="bal-axis" aria-hidden="true">${[1, 2, 3, 4, 5, 6, 7].map((n) => '<span>' + n + '</span>').join('')}</div>
      <p class="bal-caption">横轴为 pH。色段表示满足各自条件的范围，竖线标记当前值。</p></div>
      <div class="bal-message"><strong class="${success ? '' : 'bal-bad'}">${success ? '符合要求' : '未达标'}</strong>　${reason}
      ${s.strict ? '两个范围没有交集，仅调 pH 无法实现。' : '可行区间为 <span style="white-space:nowrap">3 ≤ pH &lt; 5。</span>'}</div>`
  }

  function gasChart(s) {
    const V = s.value
    // 设 N₂O₄ 消耗 x mol，(1+2x)² = V(1−x)。另一根会使 n(NO₂) 为负。
    const x = (Math.sqrt(V * V + 24 * V) - (V + 4)) / 8
    const n = 1 + 2 * x
    const c = n / V
    const q = 1 / V
    const fmt = (v) => String(Number(v.toFixed(3)))
    const unit = s.moles ? 'mol' : 'mol/L'
    const series = s.moles ? [1, 1, n] : [1, q, c]
    const max = Math.max(...series)
    const result =
      V === 1
        ? '体积不变，原平衡保持。'
        : V < 1
          ? '平衡逆移，NO₂ 的量减少，但体积缩小得更多，颜色较原来更深。'
          : '平衡正移，NO₂ 的量增加，但不足以抵消体积增大，颜色较原来更浅。'
    return `<div class="bal-line"><b>NO₂ 的${s.moles ? '物质的量' : '浓度'}</b><span class="bal-note">最长条为本组最大值</span></div>
      <div class="bal-chart">${series
        .map(
          (v, i) => `
        <div class="bal-line"><span>${['原平衡', '改变瞬间', '新平衡'][i]}</span><b>${fmt(v)} ${unit}</b></div>
        <div class="bal-bar" aria-hidden="true"><i class="${i === 1 ? 'bal-light' : 'bal-dark'}" style="left:0;width:${(100 * v) / max}%"></i></div>
      `
        )
        .join('')}</div>
      <div class="bal-message">瞬间 Q = ${fmt(q)} ${V < 1 ? '>' : V > 1 ? '<' : '='} K = 1。<br><strong>${result}</strong></div>
      <p class="bal-caption">新平衡时 n(NO₂) = ${fmt(n)} mol，c(NO₂) = ${fmt(c)} mol/L。</p>`
  }

  function update() {
    const s = state[tab]
    const reading = tab === 0 ? s.value.toFixed(1) : s.value.toFixed(2) + ' L'
    field('value').textContent = reading
    field('slider').setAttribute('aria-valuetext', reading)
    if (s.prediction !== null) field('reading').innerHTML = tab === 0 ? phChart(s) : gasChart(s)
  }

  function build() {
    const q = sample[tab]
    const s = state[tab]
    const answered = s.prediction !== null
    const right = s.prediction === q.correct
    field('tabs').innerHTML = sample.map((x, i) => key('tab' + i, x.title, i === tab)).join('')
    const verdict = answered
      ? `<p class="bal-result" role="status"><strong>${right ? '预测正确。' : '再看这一步。'}</strong>${q.proof}</p>`
      : ''
    field('body').innerHTML = `<div class="bal-split">
      <div class="bal-dialog"><h3>${q.task}</h3><p>${q.given}</p>
        <div class="bal-ask">${q.predict}</div>
        <div class="bal-choices">${answered ? '<span>你的预测 · ' + q.picks[s.prediction] + '</span>' + key('again', '重新预测') : q.picks.map((p, i) => key('pick' + i, p)).join('')}</div>
        ${verdict}
      </div>
      <div class="bal-board">
        <label><span class="bal-title"><span>${q.label}</span><output data-bal="value"></output></span>
          <input data-bal="slider" aria-label="${q.label}" type="range" min="${q.min}" max="${q.max}" step="${q.step}" value="${s.value}" ${answered ? '' : 'disabled'}>
        </label>
        <div class="bal-scale"><span>${q.min}</span><span>${q.max}</span></div>
        ${answered ? `<label class="bal-switch"><input type="checkbox" data-bal="switch" ${(tab ? s.moles : s.strict) ? 'checked' : ''}>${tab ? '改看 NO₂ 的物质的量' : '提高除铁标准至 10⁻¹¹ mol/L'}</label>` : ''}
        <div class="bal-reading" data-bal="reading" aria-live="polite">${answered ? '' : '<p>先选出你的预测，再调节' + (tab ? '容器体积' : '溶液 pH') + '验证。</p>'}</div>
      </div></div>
      ${
        answered
          ? `<details class="bal-rest"><summary>在试卷上怎么写</summary>
        ${
          tab
            ? `<p>原平衡 K = c²(NO₂) / c(N₂O₄) = 1。体积改为 V L 后，瞬间两者浓度均为 1/V mol/L，Q 的数值为 1/V。先用 Q 与 K 的大小判断移动方向。</p>
          <p>设净消耗 N₂O₄ 为 x mol。新平衡时 n(NO₂) = 1 + 2x，n(N₂O₄) = 1 − x，代回得 (1 + 2x)² = V(1 − x)。取 −0.5 &lt; x &lt; 1 的根，最后用物质的量除以新体积。</p>`
            : `<p>先算下限。Fe(OH)₃ 达到溶解平衡，c(Fe³⁺) = 10⁻³⁸ / c³(OH⁻)。要降到 10⁻⁵ mol/L 或以下，则 c(OH⁻) ≥ 10⁻¹¹ mol/L，得到 pH ≥ 3。若改为 10⁻¹¹ mol/L，则需 pH ≥ 5。</p>
          <p>再算上限。铜必须严格未饱和，0.010 × c²(OH⁻) &lt; 10⁻²⁰，所以 pH &lt; 5。两项要求取交集，注意上限不含端点。</p>`
        }
      </details>`
          : ''
      }`
    update()
    field('slider').oninput = (event) => {
      s.value = event.target.valueAsNumber
      update()
    }
    if (answered)
      field('switch').onchange = (event) => {
        s[tab ? 'moles' : 'strict'] = event.target.checked
        update()
      }
  }

  el.onclick = (event) => {
    const control = event.target.closest('button[data-bal]')
    if (!control || !el.contains(control)) return
    const id = control.dataset.bal
    if (id.startsWith('tab')) tab = Number(id.slice(3))
    else if (id.startsWith('pick')) state[tab].prediction = Number(id.slice(4))
    else if (id === 'again') state[tab] = fresh(tab)
    else return
    build()
    const target = field(id.startsWith('tab') ? id : id === 'again' ? 'pick0' : 'slider')
    if (target) target.focus({ preventScroll: true })
  }
  build()
}
;
// conveyor.js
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
;
// motion.js
'use strict'
// One shared clock for visible game art. Instructional experiments own their scientific time.
const islandMotion = (() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
  // Reading the listener's .matches during a frame can consume a pending
  // media change in Chromium. Keep one published value for every scene.
  let systemReduced = reduce.matches
  const scenes = new Map()
  let frame = 0,
    request = null,
    last = 0,
    timer = null
  const enabled = () => db.motion === 'play' || (db.motion !== 'pause' && !systemReduced)
  function active() {
    return enabled() && !document.hidden && Array.from(scenes.values()).some((s) => s.visible)
  }
  function update() {
    if (!active()) {
      if (request !== null) cancelAnimationFrame(request)
      if (timer !== null) clearTimeout(timer)
      request = timer = null
      return
    }
    if (request !== null) return
    // Only the moving traveller needs intermediate frames. Never advance
    // the sea, lights or other canvases at the character's frame rate.
    if (Array.from(scenes.values()).some((s) => s.visible && s.walking)) {
      if (timer !== null) clearTimeout(timer)
      timer = null
      request = requestAnimationFrame(tick)
      return
    }
    if (timer !== null) return
    // Skip the idle frames between actual draws, without changing simulation clocks.
    const lapse = 1000 / (db.lite ? 6 : 12)
    const delay = lapse - (performance.now() - last)
    if (delay > 16)
      timer = setTimeout(() => {
        timer = null
        update()
      }, delay - 10)
    else request = requestAnimationFrame(tick)
  }
  function paint(scene, now = performance.now()) {
    scene.walking = scene.draw(frame, now) === true
    scene.painted = now
  }
  function tick(now) {
    request = null
    const ambient = now - last >= 1000 / (db.lite ? 6 : 12) - 1
    if (ambient) {
      last = now
      frame += db.lite ? 2 : 1
    }
    for (const [el, scene] of scenes) {
      if (!el.isConnected) drop(el)
      else if (
        scene.visible &&
        (ambient || (scene.walking && now - scene.painted >= 1000 / (db.lite ? 18 : 60) - 1))
      )
        paint(scene, now)
    }
    update()
  }
  const observer =
    'IntersectionObserver' in window
      ? new IntersectionObserver((entries) => {
          for (const e of entries) {
            const scene = scenes.get(e.target)
            if (scene) scene.visible = e.isIntersecting
          }
          update()
        })
      : null
  function drop(el) {
    observer?.unobserve(el)
    scenes.delete(el)
  }
  function reset() {
    for (const el of scenes.keys()) drop(el)
    update()
  }
  function register(el, draw) {
    // Theme and width changes can replace the painter on a visible canvas.
    // Observing the same element again won't trigger an initial callback.
    const scene = { draw, visible: scenes.get(el)?.visible ?? !observer }
    paint(scene)
    scenes.set(el, scene)
    observer?.observe(el)
    update()
  }
  function control() {
    const moving = enabled(),
      name = moving ? '暂停场景动画' : '播放场景动画'
    return btn(
      icon(moving ? 'pause' : 'play', 16),
      'motion',
      'motion-switch',
      'aria-label="' + name + '" title="' + name + '"'
    )
  }
  function refresh() {
    document.querySelectorAll('.motion-switch').forEach((b) => (b.outerHTML = control()))
    document.body.classList.toggle('lite', !!db.lite)
    document.body.classList.toggle('still', !enabled() || !!db.lite)
    for (const scene of scenes.values()) paint(scene)
    update()
  }
  function toggle() {
    db.motion = enabled() ? 'pause' : 'play'
    save()
    const focus = document.activeElement?.classList.contains('motion-switch')
    refresh()
    if (focus) document.querySelector('.motion-switch')?.focus({ preventScroll: true })
  }
  document.addEventListener('visibilitychange', update)
  function preferenceChanged(event) {
    systemReduced = event.matches
    refresh()
  }
  if (reduce.addEventListener) reduce.addEventListener('change', preferenceChanged)
  else reduce.addListener?.(preferenceChanged)
  refresh()
  function redraw(el) {
    const scene = scenes.get(el)
    if (scene) paint(scene)
    update()
  }
  return { reset, register, control, toggle, drop, enabled, redraw, refresh }
})()
;
// pixels.js
'use strict'
// 24 px original sprites. Integral lines and colour runs stay sharp on both Canvas and SVG.
const pixelArt = (() => {
  const cache = new Map()
  const ink = '#19393f',
    shade = '#325963',
    steel = '#68989d',
    silver = '#add0cc',
    glass = '#dcf2e8',
    ivory = '#fff6dc',
    light = '#fffdf4',
    lemon = '#ffe38a',
    gold = '#efad3e',
    ochre = '#a9682f',
    coral = '#eb6644',
    scarlet = '#ac4030',
    peach = '#ffa16c',
    teal = '#1c8d80',
    jade = '#0f645e',
    mint = '#5ec7a4',
    lime = '#abe5ab',
    fern = '#588742',
    leaf = '#98c757',
    sky = '#8adae9',
    blue = '#3585ae',
    ocean = '#26618d',
    cyan = '#48b2ca',
    violet = '#7765a4',
    lilac = '#baaddd',
    plum = '#573e79'
  function paint(key) {
    const cells = Array.from({ length: 24 }, () => Array(24).fill(null))
    function dot(x, y, c = ink) {
      x = Math.round(x)
      y = Math.round(y)
      if (x >= 0 && y >= 0 && x < 24 && y < 24) cells[y][x] = c
    }
    function rect(x, y, w, h, c = ink) {
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) dot(x + i, y + j, c)
    }
    function line(x, y, X, Y, c = ink, width = 1) {
      const n = Math.max(1, Math.abs(X - x), Math.abs(Y - y))
      for (let i = 0; i <= n; i++) rect(x + ((X - x) * i) / n, y + ((Y - y) * i) / n, width, width, c)
    }
    function stroke(points, c = ink, width = 1) {
      for (let i = 2; i < points.length; i += 2)
        line(points[i - 2], points[i - 1], points[i], points[i + 1], c, width)
    }
    function oval(x, y, rx, ry, c) {
      for (let j = -ry; j <= ry; j++) {
        const reach = Math.round(rx * Math.sqrt(1 - (j / (ry + 0.22)) ** 2))
        rect(x - reach, y + j, reach * 2 + 1, 1, c)
      }
    }
    function ring(x, y, r, c, inner = null, w = 1) {
      oval(x, y, r, r, c)
      if (r >= w) oval(x, y, r - w, r - w, inner)
    }
    function box(x, y, w, h, c, d = shade, shine = light) {
      rect(x, y, w, h)
      rect(x + 1, y + 1, w - 2, h - 2, c)
      rect(x + 1, y + h - 2, w - 2, 1, d)
      rect(x + w - 2, y + 1, 1, h - 2, d)
      if (shine) {
        rect(x + 1, y + 1, w - 3, 1, shine)
        rect(x + 1, y + 2, 1, h - 4, shine)
      }
    }
    function ball(x, y, r, c = coral, d = scarlet) {
      oval(x, y, r, r, ink)
      if (r === 1) {
        dot(x, y, c)
        return
      }
      oval(x, y, r - 1, r - 1, d)
      oval(x - 0.5, y - 0.5, r - 2, r - 2, c)
      if (r >= 3) {
        dot(x - 1, y - 1, ivory)
        if (r >= 4) dot(x, y - 2, light)
      }
    }
    function bolt(x = 12, y = 12, c = gold) {
      for (let i = 0; i < 7; i++) rect(x - Math.floor(i * 0.7), y - 6 + i, 4, i === 6 ? 2 : 1, c)
      for (let i = 0; i < 8; i++) rect(x - 2, y + i - 1, Math.max(1, 6 - Math.floor(i * 0.8)), 1, c)
      rect(x + 1, y - 5, 1, 2, lemon)
    }
    function arrow(x, y, u, v, c = ink) {
      line(x, y, u, v, c, 1)
      const dx = Math.sign(u - x),
        dy = Math.sign(v - y)
      for (const side of [-1, 1]) line(u, v, u - 2 * dx + side * dy * 2, v - 2 * dy + side * dx * 2, c)
    }
    function bond(x, y, u, v) {
      line(x, y, u, v, ink, 3)
      line(x + 1, y + 1, u + 1, v + 1, silver)
    }
    function molecule(points, links) {
      for (const [i, j] of links) {
        const [x, y] = points[i],
          [a, b] = points[j]
        bond(x - 1, y - 1, a - 1, b - 1)
      }
      for (const pt of points) ball(...pt)
    }
    function beaker(x, y, w, h, c, d) {
      rect(x + 1, y + 1, w - 2, h - 2, glass)
      stroke([x, y, x, y + h - 2, x + 1, y + h - 1, x + w - 2, y + h - 1, x + w - 1, y + h - 2, x + w - 1, y])
      rect(x - 1, y, w + 2, 1)
      rect(x + w - 3, y + 1, 2, h - 2, silver)
      rect(x + 1, y + Math.floor(h * 0.4), w - 2, h - 1 - Math.floor(h * 0.4), c)
      rect(x + w - 3, y + Math.floor(h * 0.4) + 1, 2, h - 3 - Math.floor(h * 0.4), d)
      rect(x + 1, y + h - 3, w - 2, 2, d)
      for (let j = 3; j < h - 2; j += 3) rect(x + 1, y + j, 2, 1, shade)
      rect(x + 3, y + 2, 1, h - 6, light)
    }
    function bottle(c, d) {
      rect(9, 4, 6, 7)
      rect(10, 4, 4, 7, glass)
      rect(13, 4, 1, 7, silver)
      box(8, 2, 8, 3, silver, steel)
      for (let i = 0; i < 10; i++) {
        const a = Math.floor(i * 0.62)
        rect(9 - a, 10 + i, 6 + 2 * a, 1)
        rect(10 - a, 10 + i, 4 + 2 * a, 1, i >= 3 ? c : glass)
        rect(12 + a, 10 + i, 2, 1, i >= 4 ? d : silver)
      }
      rect(3, 19, 18, 2)
      rect(4, 20, 16, 2)
      rect(5, 21, 14, 2)
      rect(4, 19, 16, 1, c)
      rect(5, 20, 14, 1, d)
      rect(6, 21, 12, 1, d)
      line(9, 13, 6, 18, light)
      rect(10, 6, 1, 3, light)
      dot(13, 16, ivory)
      rect(10, 18, 2, 1, glass)
      dot(15, 12, c)
    }
    function wheel(x, y, r = 3) {
      ring(x, y, r, ink, silver)
      ring(x, y, r - 2, shade, ivory)
    }
    function flag(x, y, c = coral) {
      rect(x, y, 1, 13)
      rect(x - 1, y + 12, 3, 1)
      rect(x + 1, y + 1, 7, 5)
      rect(x + 1, y + 2, 6, 3, c)
      rect(x + 1, y + 2, 2, 1, peach)
      rect(x + 6, y + 3, 4, 5)
      rect(x + 7, y + 4, 2, 3, scarlet)
      dot(x + 10, y + 3)
      dot(x + 10, y + 7)
    }
    function axis() {
      arrow(3, 20, 3, 2)
      arrow(3, 20, 22, 20)
      for (const t of [7, 11, 15, 19]) {
        dot(t, 19, steel)
        dot(4, t - 2, steel)
      }
    }
    function atom(c, d) {
      for (let n = 0; n < 3; n++) {
        const a = Math.PI / 6 + (n * Math.PI) / 3
        for (let i = 0; i < 140; i++) {
          const x = Math.cos(i / 22) * 10.5,
            y = Math.sin(i / 22) * 4
          dot(
            11.5 + x * Math.cos(a) - y * Math.sin(a),
            11.5 + x * Math.sin(a) + y * Math.cos(a),
            n % 2 ? jade : shade
          )
        }
      }
      ball(12, 12, 3, c, d)
      ball(3, 6, 2, lemon, gold)
      ball(20, 17, 2, mint, teal)
      ball(12, 21, 2, sky, blue)
    }
    function cube(x, y, n, c, d, side = jade) {
      // 对角投影，三面有不同受光。
      for (let i = -n; i <= n; i++) {
        const a = Math.floor(Math.abs(i) / 2)
        rect(x + i, y + a, 1, 2 * n - 2 * a + 1)
        if (Math.abs(i) < n) {
          rect(x + i, y + a + 1, 1, n - 2 * a - 1, c)
          rect(x + i, y + n - a + 1, 1, n - 1, i < 0 ? d : side)
        }
      }
      rect(x, y + n, 1, n, ink)
      line(x - n + 1, y + n / 2 + 1, x - 1, y + n - 1, ivory)
    }
    function waves(y, c, d) {
      for (let i = 0; i < 3; i++)
        for (let x = 2; x < 22; x++)
          rect(x, y + i * 3 + Math.round(Math.sin(x * 0.6 + i)), 1, 2, i === 0 ? c : d)
    }
    function magnet() {
      for (let j = 0; j < 9; j++) {
        const x = Math.round(Math.sqrt(Math.max(0, 64 - j * j)))
        const u = Math.round(Math.sqrt(Math.max(0, 16 - j * j)))
        rect(12 - x, 13 + j, x * 2 + 1, 2, ink)
        rect(13 - x, 13 + j, 2 * x - 1, 1, j >= 7 ? scarlet : coral)
        if (j < 5) rect(12 - u, 13 + j, 2 * u + 1, 1, ink)
        if (j < 4) rect(13 - u, 13 + j, 2 * u - 1, 1, null)
      }
      box(4, 3, 5, 12, coral, scarlet)
      box(16, 3, 5, 12, coral, scarlet)
      for (const x of [4, 16]) {
        box(x, 3, 5, 6, silver, steel)
        rect(x + 1, 14, 3, 2, coral)
        rect(x + 3, 10, 1, 7, scarlet)
      }
      rect(6, 16, 1, 2, peach)
      rect(9, 19, 4, 1, peach)
    }
    function book(x = 2, y = 4) {
      box(x, y, 20, 16, teal, jade)
      box(x + 1, y - 1, 9, 15, ivory, silver)
      box(x + 10, y - 1, 9, 15, ivory, silver)
      rect(x + 9, y + 2, 2, 13, silver)
      rect(x + 10, y, 1, 16, shade)
      for (let i = 0; i < 3; i++) {
        rect(x + 3, y + 3 + i * 3, 5, 1, steel)
        rect(x + 12, y + 3 + i * 3, 5 - i, 1, steel)
      }
      rect(x + 14, y - 1, 3, 7, scarlet)
      rect(x + 14, y - 1, 2, 6, coral)
      dot(x + 15, y + 5, ivory)
    }
    function dial(x, y, r, c = ivory) {
      ring(x, y, r, ink, steel)
      ring(x, y, r - 1, silver, c)
      for (const [a, b] of [
        [0, -1],
        [-1, 0],
        [1, 0],
        [0, 1],
      ])
        dot(x + a * (r - 2), y + b * (r - 2), shade)
      line(x, y, x, y - r + 3, ink)
      line(x, y, x + 3, y + 2, coral)
      dot(x, y)
    }
    if (/^lab[0-9]+$/.test(key)) {
      paintApparatus(Number(key.slice(3)), {
        ink,
        shade,
        steel,
        silver,
        glass,
        ivory,
        light,
        lemon,
        gold,
        ochre,
        coral,
        scarlet,
        peach,
        teal,
        jade,
        mint,
        lime,
        fern,
        leaf,
        sky,
        blue,
        ocean,
        cyan,
        violet,
        lilac,
        plum,
        dot,
        rect,
        line,
        stroke,
        oval,
        ring,
        box,
        ball,
        bolt,
        arrow,
        bond,
        molecule,
        beaker,
        bottle,
        wheel,
        flag,
        axis,
        atom,
        cube,
        waves,
        magnet,
        book,
        dial,
      })
      return cells
    }
    switch (key) {
      // 运动、力和能量
      case 'P01': // 分段路标
        rect(5, 20, 13, 2, shade)
        rect(8, 19, 9, 2, leaf)
        box(10, 2, 4, 18, gold, ochre)
        box(4, 4, 14, 6, coral, scarlet)
        for (let i = 0; i < 3; i++) {
          rect(17 + i, 4 + i, 1, 6 - 2 * i)
          rect(16 + i, 5 + i, 1, 4 - 2 * i, coral)
        }
        rect(7, 7, 7, 1, ivory)
        box(6, 11, 14, 6, cyan, blue)
        for (let i = 0; i < 3; i++) {
          rect(5 - i, 11 + i, 1, 6 - 2 * i)
          rect(6 - i, 12 + i, 1, 4 - 2 * i, cyan)
        }
        rect(10, 14, 6, 1, ivory)
        break
      case 'P02': // 秒表
      case 'clock':
        box(9, 1, 6, 4, gold, ochre)
        line(17, 6, 19, 4, ink, 3)
        line(19, 4, 20, 5, coral)
        dial(11, 13, 9)
        rect(4, 9, 1, 5, light)
        break
      case 'P03': // 弓
        stroke([4, 3, 6, 3, 10, 8, 10, 15, 6, 20, 4, 20], ink, 2)
        stroke([5, 4, 6, 4, 10, 8, 10, 15, 6, 20, 5, 20], gold)
        line(4, 4, 2, 12, steel)
        line(2, 12, 4, 20, steel)
        rect(2, 11, 17, 2)
        rect(4, 11, 12, 1, ochre)
        for (let i = 0; i < 5; i++) {
          rect(16 + i, 7 + i, 2, 10 - 2 * i)
          if (i < 4) rect(17 + i, 8 + i, 1, 8 - 2 * i, coral)
        }
        rect(3, 10, 3, 4, teal)
        rect(3, 11, 3, 1, mint)
        break
      case 'P04': // 力学小车
        rect(1, 8, 5, 1, teal)
        rect(3, 11, 3, 1, steel)
        rect(1, 14, 3, 1, steel)
        box(8, 6, 10, 9, gold, ochre)
        rect(11, 5, 4, 2)
        rect(10, 9, 6, 1, peach)
        box(5, 13, 17, 5, teal, jade)
        wheel(9, 18)
        wheel(18, 18)
        break
      case 'P05': // 抛射轨迹
        box(1, 7, 7, 13, teal, jade)
        rect(2, 12, 2, 7, mint)
        rect(1, 19, 22, 2, shade)
        rect(17, 18, 5, 1, coral)
        ball(5, 4, 3, lemon, gold)
        for (const [x, y] of [
          [10, 5],
          [13, 6],
          [16, 8],
          [18, 11],
        ])
          dot(x, y, shade)
        ball(20, 15, 3, peach, coral)
        break
      case 'P06': // 传动齿
        for (const [x, y, r, c, d] of [
          [8, 14, 6, gold, ochre],
          [17, 7, 4, cyan, blue],
        ]) {
          for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4,
              u = Math.round(x + Math.cos(a) * r) - 1,
              v = Math.round(y + Math.sin(a) * r) - 1
            rect(u, v, 3, 3)
            rect(u + 1, v + 1, 1, 1, c)
          }
          ring(x, y, r, ink, d)
          ring(x, y, r - 1, c, c)
          ring(x, y, r - 3, ink, glass)
          dot(x - r + 3, y - r + 1, ivory)
        }
        break
      case 'P07': // 卫星
        line(3, 16, 18, 4, ink, 3)
        line(4, 17, 19, 5, silver)
        for (let i = 0; i < 2; i++) {
          const x = 1 + i * 13,
            y = 11 - i * 10
          for (let j = 0; j < 6; j++) {
            line(x + j, y + 4 - Math.ceil(j * 0.8), x + j + 4, y + 9 - Math.ceil(j * 0.8), ink, 2)
            line(
              x + j + 1,
              y + 4 - Math.ceil(j * 0.8),
              x + j + 4,
              y + 8 - Math.ceil(j * 0.8),
              j % 3 === 1 ? sky : blue
            )
          }
        }
        ball(12, 11, 4, lemon, gold)
        line(13, 15, 17, 19, ink, 2)
        stroke([12, 18, 14, 19, 19, 15, 18, 13], shade, 2)
        dot(21, 19, coral)
        rect(20, 21, 3, 1, teal)
        break
      case 'P08': // 过山车与高度差
        for (const [x, y] of [
          [3, 8],
          [9, 14],
          [16, 16],
          [21, 9],
        ])
          rect(x, y, 1, 22 - y, steel)
        rect(2, 21, 21, 1)
        stroke([2, 7, 7, 11, 12, 16, 15, 17, 18, 16, 21, 10], ink, 2)
        stroke([2, 6, 7, 10, 12, 15, 15, 16, 18, 15, 21, 9], teal)
        ball(9, 7, 4, peach, coral)
        arrow(15, 3, 19, 7, jade)
        break
      case 'P09': // 验电器
        box(6, 9, 13, 13, glass, steel)
        rect(11, 5, 2, 10)
        box(7, 8, 11, 3, lemon, ochre)
        ball(12, 4, 3, lemon, gold)
        line(11, 14, 8, 18, ochre, 2)
        line(12, 14, 15, 18, gold, 2)
        for (const x of [3, 20]) {
          rect(x, 3, 1, 5, coral)
          rect(x - 2, 5, 5, 1, coral)
        }
        break
      case 'P10': // 平行板
        box(2, 3, 4, 18, coral, scarlet)
        box(18, 3, 4, 18, cyan, blue)
        for (const y of [6, 12, 18]) arrow(8, y, 15, y, steel)
        rect(2, 11, 4, 1, ivory)
        rect(3, 10, 1, 3, ivory)
        rect(19, 11, 2, 1, ivory)
        break
      case 'P11': // 万用表
        box(3, 2, 16, 20, gold, ochre)
        box(5, 4, 12, 7, glass, steel)
        line(8, 6, 11, 9, coral)
        rect(8, 9, 6, 1, shade)
        ring(10, 15, 4, ink, shade)
        line(8, 16, 11, 13, ivory, 2)
        stroke([6, 19, 6, 22, 20, 22, 20, 13, 22, 13], scarlet)
        rect(20, 8, 3, 8, scarlet)
        rect(21, 9, 1, 6, coral)
        rect(21, 4, 1, 4)
        break
      case 'P12':
      case 'idea': // 灯泡
        oval(12, 9, 8, 8, ink)
        oval(12, 9, 7, 7, gold)
        oval(11, 8, 6, 6, lemon)
        rect(9, 13, 7, 4, lemon)
        rect(8, 14, 1, 3)
        rect(16, 14, 1, 3)
        rect(7, 6, 2, 4, light)
        rect(9, 4, 3, 2, light)
        stroke([11, 16, 11, 12, 9, 10, 10, 9, 12, 11, 14, 9, 15, 10, 13, 12, 13, 16], ochre)
        box(8, 16, 9, 5, silver, steel)
        rect(10, 21, 5, 2)
        rect(9, 18, 7, 1, shade)
        break
      case 'P13':
        magnet()
        break
      case 'P14': // 牛顿摆
        box(1, 19, 22, 4, teal, jade)
        rect(4, 3, 1, 17, shade)
        rect(21, 3, 1, 17, shade)
        rect(3, 2, 20, 2)
        rect(5, 2, 15, 1, steel)
        line(7, 4, 3, 11, shade)
        for (const x of [10, 15, 20]) {
          rect(x, 4, 1, 10, shade)
          ball(x, 14, 2, sky, blue)
        }
        ball(3, 11, 3, gold, ochre)
        break
      case 'P15': // 弹簧振子
        box(5, 1, 14, 4, silver, steel)
        stroke([11, 4, 11, 6, 7, 7, 16, 8, 7, 10, 16, 11, 7, 13, 12, 14, 12, 18], shade)
        box(8, 16, 9, 7, coral, scarlet)
        arrow(20, 10, 20, 16, teal)
        break
      case 'P16': // 波形仪
        box(1, 4, 22, 16, teal, ink)
        rect(3, 6, 17, 12, ink)
        for (const x of [6, 10, 14, 18]) rect(x, 7, 1, 10, shade)
        rect(3, 12, 17, 1, steel)
        for (let i = 0; i < 17; i++) rect(3 + i, 11 - Math.round(Math.sin((i - 1) * 0.6) * 4), 1, 2, lime)
        dot(21, 7, lemon)
        dot(21, 10, peach)
        dot(21, 15, silver)
        break
      case 'P17': // 三棱镜
        for (let i = 0; i < 16; i++) {
          const x = Math.floor(i * 0.46)
          rect(10 - x, 3 + i, x * 2 + 1, 1)
          if (x >= 1) rect(11 - x, 3 + i, x * 2 - 1, 1, i > 13 ? cyan : sky)
          if (x >= 3) rect(12 - x, 3 + i, x, 1, glass)
        }
        rect(3, 19, 16, 1)
        rect(0, 12, 13, 1, ink)
        for (const [i, c] of [coral, gold, leaf, teal, blue, violet].entries()) line(12, 12, 22, 5 + i * 2, c)
        rect(9, 7, 1, 3, light)
        break
      case 'P18': // 带电粒子回旋
        for (const x of [3, 12, 20])
          for (const y of [4, 12, 20]) {
            line(x - 1, y - 1, x + 1, y + 1, steel)
            line(x - 1, y + 1, x + 1, y - 1, steel)
          }
        for (let i = 0; i < 75; i++) {
          const a = i / 13
          rect(11 + Math.cos(a) * 7, 11 + Math.sin(a) * 7, 2, 2, teal)
        }
        ball(7, 6, 3, peach, coral)
        arrow(12, 18, 6, 17, ink)
        break
      case 'P19': // 导轨滑棒
        for (const x of [2, 17]) {
          line(x, 19, x + 4, 3, ink, 2)
          line(x, 19, x + 4, 3, silver)
        }
        line(6, 4, 21, 4, ink, 2)
        box(9, 2, 9, 5, lemon, ochre)
        box(2, 11, 20, 5, coral, scarlet)
        arrow(11, 16, 11, 22, jade)
        break
      case 'P20': // 双绕组
        box(3, 3, 18, 18, silver, steel)
        rect(6, 6, 12, 12)
        rect(7, 7, 10, 10, null)
        for (let i = 0; i < 5; i++) box(1, 5 + 3 * i, 8, 4, peach, scarlet)
        for (let i = 0; i < 3; i++) box(15, 6 + 4 * i, 8, 5, sky, blue)
        break
      case 'P21': // 天线
        stroke([6, 21, 11, 9, 13, 9, 18, 21], ink, 2)
        line(12, 11, 12, 21, steel)
        line(8, 19, 14, 16, jade)
        line(10, 16, 16, 19, jade)
        rect(5, 21, 15, 2)
        ball(12, 8, 3, peach, coral)
        for (const d of [-1, 1])
          for (const n of [6, 10]) {
            for (let i = -4; i <= 4; i++)
              dot(12 + d * (n - Math.floor(i * i * 0.14)), 8 + i, n === 6 ? teal : cyan)
          }
        break
      case 'P22': // 传感器
        for (let j = 0; j < 2; j++) {
          for (let i = 5; i < 20; i += 4) {
            rect(i, 1 + j * 17, 2, 5, steel)
            rect(1 + j * 17, i, 5, 2, steel)
          }
        }
        box(3, 3, 18, 18, teal, jade)
        box(6, 6, 12, 12, shade, ink, steel)
        dot(5, 5, lemon)
        ball(12, 12, 4, sky, blue)
        dot(11, 11, light)
        break
      case 'P23': // 扩散
        beaker(3, 5, 18, 17, sky, cyan)
        for (const [x, y] of [
          [7, 16],
          [11, 9],
          [17, 14],
          [15, 17],
          [13, 13],
          [12, 18],
        ]) {
          rect(x, y, 2, 2, violet)
          dot(x, y, lilac)
        }
        line(10, 1, 16, 7, shade, 3)
        line(11, 2, 16, 7, lilac)
        dot(16, 10, violet)
        break
      case 'P24': // 密封活塞
        box(4, 7, 16, 16, glass, steel)
        rect(6, 12, 12, 9, sky)
        for (const [x, y] of [
          [7, 13],
          [11, 17],
          [15, 14],
          [7, 19],
          [15, 19],
        ])
          ball(x, y, 1, ink)
        box(10, 3, 4, 8, silver, steel)
        box(7, 1, 10, 4, coral, scarlet)
        box(5, 9, 14, 4, lemon, ochre)
        break
      case 'P25': // 温度
        box(6, 2, 7, 16, glass, steel)
        ring(9, 17, 5, ink, glass)
        ring(9, 17, 3, coral, coral)
        rect(8, 7, 3, 10, coral)
        rect(8, 7, 1, 9, peach)
        for (let i = 0; i < 5; i++) rect(15, 3 + i * 3, i % 2 === 0 ? 6 : 3, 1, shade)
        dot(7, 17, light)
        break
      case 'P26':
        atom(coral, scarlet)
        break
      case 'P27':
        for (const [x, y, c] of [
          [9, 6, sky],
          [14, 6, coral],
          [6, 10, coral],
          [17, 10, sky],
          [8, 15, sky],
          [15, 15, coral],
          [12, 18, sky],
          [11, 11, coral],
        ]) {
          ball(x, y, 3, c, c === sky ? blue : scarlet)
        }
        stroke([1, 3, 3, 5, 3, 2, 5, 4], gold)
        stroke([18, 20, 21, 18, 20, 22, 22, 20], gold)
        break
      case 'P28': // 风力发电
        for (let i = 0; i < 10; i++) rect(11 - Math.floor(i / 5), 12 + i, 2 + 2 * Math.floor(i / 5), 1, shade)
        rect(11, 11, 1, 10, ivory)
        for (const [u, v] of [
          [10, 1],
          [21, 14],
          [4, 17],
        ]) {
          line(11, 10, u, v, ink, 3)
          line(12, 11, u + 1, v + 1, glass, 1)
          line(u, v, u + 1, v + 1, coral, 1)
        }
        ball(12, 11, 2, gold, ochre)
        rect(6, 21, 12, 2, fern)
        rect(5, 20, 6, 1, leaf)
        break
      case 'P29': // 相机
        box(3, 4, 6, 4, silver, steel)
        box(10, 3, 8, 6, teal, jade)
        box(1, 6, 22, 14, gold, ochre)
        rect(2, 11, 20, 7, shade)
        rect(3, 8, 4, 2, light)
        ring(13, 13, 7, ink, silver)
        ball(13, 13, 5, cyan, ocean)
        dot(15, 14, sky)
        break
      case 'P30': // 光钟
        stroke([2, 7, 4, 7, 3, 10, 6, 10], gold)
        rect(1, 14, 6, 2, cyan)
        rect(3, 17, 6, 1, steel)
        dial(14, 12, 8, glass)
        stroke([5, 3, 7, 1, 8, 6, 10, 4], coral)
        break
      case 'P31': // 双球碰撞
        ball(6, 14, 5, sky, blue)
        ball(17, 14, 5, peach, coral)
        stroke([8, 8, 6, 4, 10, 6, 12, 1, 13, 6, 17, 4, 15, 8], gold)
        rect(2, 20, 20, 2, shade)
        break
      case 'P32': // 电磁综合
        box(2, 4, 20, 16, cyan, blue)
        rect(4, 6, 16, 12, ink)
        for (const x of [6, 17])
          for (const y of [8, 12, 16]) {
            rect(x - 1, y, 3, 1, silver)
            rect(x, y - 1, 1, 3, silver)
          }
        bolt()
        break
      case 'P33':
      case 'chart':
        axis()
        line(5, 18, 20, 5, silver)
        stroke([5, 16, 10, 12, 14, 13, 20, 5], jade, 2)
        for (const [x, y] of [
          [5, 16],
          [10, 12],
          [14, 13],
          [20, 5],
        ])
          ball(x, y, 2, peach, coral)
        break
      case 'C01': // 离子反应
        beaker(4, 7, 16, 15, sky, cyan)
        ball(9, 4, 2, lemon, gold)
        ball(14, 8, 2, mint, teal)
        for (const [x, y] of [
          [10, 15],
          [13, 17],
          [16, 14],
          [9, 18],
          [15, 19],
        ])
          rect(x, y, 2, 1, ivory)
        break
      case 'C02': // 晶盐
        waves(13, sky, blue)
        cube(9, 3, 7, light, glass, silver)
        cube(17, 11, 5, light, sky, blue)
        dot(6, 11, light)
        rect(18, 3, 1, 5, gold)
        rect(16, 5, 5, 1, gold)
        dot(18, 5, lemon)
        break
      case 'C03': // 金属锭
        for (const [x, y] of [
          [1, 12],
          [12, 12],
          [6, 4],
        ]) {
          rect(x + 2, y, 7, 1)
          rect(x + 1, y + 1, 9, 2)
          rect(x, y + 3, 11, 4)
          rect(x + 1, y + 7, 9, 1)
          rect(x + 2, y + 1, 7, 2, silver)
          rect(x + 1, y + 3, 9, 3, steel)
          rect(x + 2, y + 6, 7, 1, shade)
          rect(x + 2, y + 3, 7, 1, ivory)
          rect(x + 8, y + 3, 2, 3, shade)
          dot(x + 1, y + 3, glass)
          rect(x + 3, y + 1, 3, 1, light)
          dot(x + 2, y + 4, silver)
        }
        break
      case 'C04': // 元素周期表
        for (let t = 0; t < 5; t++)
          for (let j = 0; j < 7; j++) {
            if ((t === 0 && j > 0 && j < 6) || (t > 0 && t < 3 && j === 2)) continue
            box(
              1 + 3 * j,
              4 + t * 3,
              4,
              4,
              j < 2 ? mint : j === 2 ? silver : j + t < 7 ? sky : j === 6 ? lilac : lemon,
              j < 2 ? teal : j === 2 ? steel : j + t < 7 ? blue : j === 6 ? violet : gold
            )
          }
        rect(3, 20, 9, 1, teal)
        rect(14, 20, 7, 1, ochre)
        break
      case 'C05': // 制酸塔
        box(3, 6, 8, 15, steel, shade)
        box(14, 10, 7, 11, silver, steel)
        for (const y of [9, 13, 17]) rect(4, y, 6, 1, ink)
        for (const y of [12, 16]) rect(15, y, 5, 2, coral)
        stroke([5, 6, 5, 2, 14, 2, 14, 5, 17, 5, 17, 10], ink, 2)
        stroke([6, 5, 6, 3, 13, 3, 13, 6, 16, 6, 16, 9], steel)
        rect(1, 20, 22, 2)
        rect(6, 7, 2, 12, glass)
        rect(18, 11, 1, 8, ivory)
        break
      case 'C06': // 燃烧
        for (let i = 0; i < 20; i++) {
          const [a, b] = [
            [12, 12],
            [12, 13],
            [11, 14],
            [11, 15],
            [10, 15],
            [9, 15],
            [9, 16],
            [8, 16],
            [7, 16],
            [7, 19],
            [5, 19],
            [4, 20],
            [4, 20],
            [4, 20],
            [4, 20],
            [5, 19],
            [5, 19],
            [6, 18],
            [7, 17],
            [9, 15],
          ][i]
          rect(a, 2 + i, b - a + 1, 1)
          rect(a + 1, 2 + i, b - a - 1, 1, coral)
          if (i > 7 && i < 19) rect(a + 3, 2 + i, b - a - 5, 1, gold)
        }
        oval(12, 17, 3, 3, lemon)
        stroke([10, 17, 12, 12, 14, 17], lemon)
        rect(11, 16, 2, 3, ivory)
        rect(4, 8, 1, 2, coral)
        rect(18, 5, 2, 2, gold)
        dot(17, 7, peach)
        break
      case 'C07':
        molecule(
          [
            [4, 15, 3, glass, steel],
            [9, 10, 4, steel, shade],
            [16, 14, 4, steel, shade],
            [20, 8, 3, glass, steel],
            [7, 3, 2, glass, steel],
            [15, 21, 2, glass, steel],
          ],
          [
            [0, 1],
            [1, 2],
            [2, 3],
            [4, 1],
            [5, 2],
          ]
        )
        break
      case 'C08': // 新叶
        for (let i = 0; i < 15; i++) {
          const r = Math.floor(Math.sqrt(Math.max(0, 49 - (i - 7) ** 2)) * 0.8) + 1
          rect(17 - i * 0.7 - r, 4 + i, 2 * r + 1, 1)
          rect(18 - i * 0.7 - r, 4 + i, 2 * r - 1, 1, fern)
          rect(18 - i * 0.7 - r, 4 + i, r - 1, 1, leaf)
        }
        stroke([3, 21, 12, 12, 16, 7], jade, 2)
        stroke([5, 8, 8, 8, 11, 11], ink)
        line(8, 10, 8, 13, lime)
        line(12, 15, 15, 15, leaf)
        line(10, 9, 10, 11, lemon)
        rect(4, 2, 1, 5, gold)
        rect(2, 4, 5, 1, gold)
        break
      case 'C09': // 焓变
        axis()
        stroke([5, 10, 8, 10, 10, 4, 12, 4, 15, 16, 21, 16], coral, 2)
        rect(5, 10, 5, 2, jade)
        rect(16, 16, 6, 2, jade)
        arrow(19, 7, 19, 14, blue)
        dot(17, 10, blue)
        break
      case 'C10': // 天平
        box(10, 7, 4, 14, gold, ochre)
        box(5, 20, 14, 3, gold, ochre)
        for (const x of [5, 18]) {
          stroke([x - 4, 14, x, 6, x + 4, 14], shade)
          rect(x - 4, 14, 9, 2)
          rect(x - 3, 16, 7, 1)
          rect(x - 3, 14, 7, 1, gold)
          rect(x - 2, 15, 5, 1, ochre)
        }
        box(3, 4, 18, 3, silver, steel)
        ball(12, 5, 3, lemon, gold)
        break
      case 'C11': // 酸碱滴定
        beaker(4, 11, 15, 11, lilac, violet)
        rect(10, 1, 5, 6)
        rect(11, 1, 3, 4, sky)
        rect(10, 4, 6, 2)
        rect(8, 3, 2, 4, coral)
        rect(11, 7, 3, 2)
        rect(12, 6, 1, 2, blue)
        ball(12, 11, 2, sky, blue)
        break
      case 'C12': // 原电池
        beaker(3, 9, 18, 13, sky, cyan)
        stroke([6, 9, 6, 4, 17, 4, 17, 9], ink, 2)
        ball(12, 4, 3, lemon, gold)
        box(5, 7, 4, 12, silver, steel)
        box(15, 7, 4, 12, peach, scarlet)
        for (const y of [13, 16, 18]) dot(10, y, light)
        break
      case 'C13':
        for (const r of [6, 10]) {
          for (let t = 0; t < 90; t++) dot(12 + r * Math.cos(t * 0.07), 12 + r * Math.sin(t * 0.07), shade)
        }
        ball(12, 12, 3, lemon, gold)
        for (const xy of [
          [6, 12],
          [18, 12],
          [12, 2],
          [4, 18],
          [20, 18],
        ])
          ball(...xy, 2, sky, blue)
        break
      case 'C14': // 折线形
        molecule(
          [
            [5, 17, 4, glass, steel],
            [12, 8, 6, coral, scarlet],
            [19, 17, 4, glass, steel],
          ],
          [
            [0, 1],
            [1, 2],
          ]
        )
        stroke([10, 17, 11, 18, 13, 18, 14, 17], teal)
        break
      case 'C15': // 晶胞
        for (const x of [4, 15]) for (const y of [9, 20]) line(x, y, x + 5, y - 5, shade, 2)
        for (const [x, y] of [
          [9, 4],
          [4, 9],
        ]) {
          stroke([x, y, x + 11, y, x + 11, y + 11, x, y + 11, x, y], ink, 2)
          for (const a of [x, x + 11]) for (const b of [y, y + 11]) ball(a, b, 2, mint, teal)
        }
        ball(12, 12, 3, peach, coral)
        break
      case 'C16': // 光谱
        box(2, 3, 20, 17, glass, steel)
        rect(4, 6, 16, 11, ivory)
        stroke([4, 15, 6, 15, 7, 8, 8, 15, 11, 15, 12, 6, 13, 15, 16, 15, 17, 10, 18, 15, 19, 15], jade)
        rect(4, 5, 7, 1, coral)
        rect(5, 17, 14, 1, shade)
        rect(8, 20, 8, 1)
        rect(6, 21, 12, 1)
        break
      case 'C17': // 芳环
        stroke([2, 7, 11, 2, 20, 7, 20, 16, 11, 21, 2, 16, 2, 7], ink, 2)
        stroke([6, 8, 11, 5, 16, 8, 16, 15, 11, 18, 6, 15, 6, 8], teal, 2)
        break
      case 'C18':
        molecule(
          [
            [3, 6, 2, ivory, silver],
            [8, 11, 4, steel, shade],
            [15, 15, 4, coral, scarlet],
            [20, 9, 3, ivory, silver],
            [5, 19, 2, ivory, silver],
            [13, 4, 2, ivory, silver],
          ],
          [
            [0, 1],
            [1, 2],
            [2, 3],
            [1, 4],
            [1, 5],
          ]
        )
        break
      case 'C19':
        for (let t = 0; t < 20; t++) {
          const w = Math.round(6 * Math.cos(((t - 2) * Math.PI) / 10))
          if (t % 3 === 0) line(12 - w, 2 + t, 12 + w, 2 + t, steel, 1)
          for (const [x, c, d] of [
            [11 - w, sky, blue],
            [11 + w, peach, scarlet],
          ]) {
            rect(x - 1, 2 + t, 5, 2, ink)
            rect(x, 2 + t, 3, 1, d)
            rect(x, 2 + t, 1, 1, c)
          }
        }
        break
      case 'C20':
        for (let i = 0; i < 3; i++) {
          const [c, d] = [
            [mint, jade],
            [lemon, ochre],
            [sky, blue],
          ][i]
          for (let t = 0; t < 6; t++) ball(4 + t * 3, 4 + i * 6 + (t % 2) * 2, 2, c, d)
        }
        break
      case 'C21':
      case 'flask':
        bottle(mint, teal)
        dot(7, 7, teal)
        ball(17, 9, 2, sky, cyan)
        break
      case 'C22': // 胶囊
        for (let t = 0; t < 2; t++) {
          const x = 2 + t * 10
          box(x, 5 - t * 3, 9, 17, glass, steel)
          rect(x, 6 - t * 3, 9, 7)
          rect(x + 1, 6 - t * 3, 7, 6, t ? teal : coral)
          rect(x + 2, 5 - t * 3, 5, 2, t ? mint : peach)
          rect(x + 2, 7 - t * 3, 1, 4, light)
          rect(x + 1, 20 - t * 3, 7, 2, ink)
          rect(x + 2, 20 - t * 3, 5, 1, silver)
          for (const i of [0, 8]) for (const j of [5, 21]) dot(x + i, j - t * 3, null)
        }
        break
      case 'C23': // 纳米材料
        for (let i = 0; i < 6; i++) {
          const x = 12 + Math.round(Math.cos((i * Math.PI) / 3) * 8),
            y = 12 + Math.round(Math.sin((i * Math.PI) / 3) * 9)
          line(11, 11, x - 1, y - 1, shade, 2)
          ball(x, y, 3, lilac, violet)
        }
        ball(12, 12, 4, lemon, gold)
        break
      case 'C24': // 流程图
        for (const [x, y, c, d] of [
          [2, 2, sky, blue],
          [13, 2, mint, jade],
          [13, 15, lemon, gold],
          [2, 15, peach, coral],
        ])
          box(x, y, 9, 7, c, d)
        rect(10, 5, 4, 1)
        rect(10, 18, 4, 1)
        arrow(18, 9, 18, 14, jade)
        arrow(6, 14, 6, 9, scarlet)
        break
      case 'C25': // 试管架
        for (let i = 0; i < 3; i++) {
          const x = 3 + i * 6
          rect(x, 4, 5, 15)
          rect(x - 1, 3, 7, 1)
          rect(x + 1, 5, 3, 12, glass)
          rect(x + 1, 8 + i, 3, 10 - i, [sky, peach, mint][i])
          dot(x + 2, 18, [blue, scarlet, teal][i])
          rect(x + 1, 6, 1, 5, light)
        }
        box(1, 12, 22, 4, gold, ochre)
        rect(2, 15, 2, 6)
        rect(20, 15, 2, 6)
        rect(1, 20, 22, 2)
        rect(3, 20, 18, 1, ochre)
        break
      case 'C26': // 结构推断
        molecule(
          [
            [4, 5, 3, peach, coral],
            [8, 11, 3, steel, shade],
            [5, 18, 3, sky, blue],
            [13, 4, 2, mint, teal],
          ],
          [
            [0, 1],
            [1, 2],
            [0, 3],
          ]
        )
        line(14, 13, 19, 18, ink, 4)
        line(15, 14, 20, 19, ochre, 2)
        ring(13, 11, 6, ink, sky)
        ring(13, 11, 5, teal, glass)
        stroke([10, 11, 11, 9, 13, 8], light, 2)
        dot(14, 13, steel)
        break
      case 'book':
        book()
        break
      case 'flag':
        for (let i = 0; i < 6; i++) {
          rect(6 - i, 16 + i, 10 + i * 2, 1, ink)
          rect(7 - i, 16 + i, 8 + i * 2, 1, i < 3 ? leaf : jade)
        }
        flag(9, 2)
        break
      case 'compass':
        ring(12, 3, 2, ink, ivory)
        ring(12, 13, 10, ink, ochre)
        ring(12, 12, 9, gold, shade)
        ring(12, 12, 7, ink, ivory)
        for (const [x, y] of [
          [6, 12],
          [18, 12],
          [12, 6],
          [12, 18],
        ])
          dot(x, y, steel)
        for (let i = -5; i <= 5; i++) {
          const t = Math.round((5 - Math.abs(i)) * 0.4)
          rect(12 - i - t, 12 + i, 2 * t + 1, 1, i < 0 ? scarlet : ocean)
          rect(12 - i - t, 12 + i, t + 1, 1, i < 0 ? coral : cyan)
        }
        ball(12, 12, 1, light)
        rect(5, 7, 1, 2, lemon)
        break
      case 'map':
        for (let i = 0; i < 21; i++) {
          const a = Math.round(Math.abs((i % 12) - 6) * 0.6)
          rect(2 + i, 3 + a, 1, 15)
          if (i % 7) rect(2 + i, 4 + a, 1, 13, i > 7 && i < 14 ? lemon : ivory)
        }
        stroke([3, 11, 5, 9, 7, 10, 9, 8, 11, 10], fern, 2)
        stroke([14, 17, 17, 14, 20, 15], blue, 2)
        for (const [x, y] of [
          [4, 18],
          [7, 16],
          [10, 15],
          [12, 12],
          [14, 11],
        ])
          rect(x, y, 2, 1, ochre)
        stroke([16, 7, 19, 10], scarlet, 2)
        line(16, 10, 19, 7, coral, 2)
        break
      case 'pencil':
        box(2, 3, 15, 19, ivory, steel)
        rect(4, 5, 3, 1, coral)
        for (let i = 0; i < 4; i++) rect(5, 8 + i * 3, 9 - i, 1, steel)
        line(8, 15, 18, 5, ink, 5)
        line(9, 16, 19, 6, gold, 3)
        line(9, 16, 19, 6, lemon, 1)
        line(8, 19, 10, 17, ink, 2)
        line(8, 18, 10, 16, peach)
        line(17, 7, 18, 6, coral, 4)
        rect(7, 20, 2, 1)
        break
      case 'calendar':
        box(2, 4, 20, 18, ivory, silver)
        rect(3, 5, 18, 4, coral)
        rect(3, 8, 18, 1, scarlet)
        for (const x of [6, 16]) box(x, 2, 3, 5, steel, shade)
        for (let y = 10; y <= 17; y += 4) for (let x = 5; x <= 15; x += 4) rect(x, y, 2, 2, silver)
        stroke([9, 15, 12, 18, 18, 11], jade, 2)
        break
      case 'bag':
        box(8, 2, 8, 6, ivory, ochre)
        rect(10, 4, 4, 3, null)
        box(2, 11, 20, 9, mint, jade)
        box(5, 5, 14, 17, gold, ochre)
        box(4, 6, 16, 7, lemon, gold)
        rect(6, 7, 12, 1, ivory)
        box(7, 15, 10, 6, teal, jade)
        box(10, 10, 4, 5, ivory, steel)
        rect(9, 18, 5, 1, mint)
        break
      case 'badge':
        for (let i = 0; i < 7; i++) {
          rect(6 - i * 0.4, 14 + i, 6, 1, ink)
          rect(12 + i * 0.4, 14 + i, 6, 1, ink)
          rect(7 - i * 0.4, 14 + i, 4, 1, coral)
          rect(13 + i * 0.4, 14 + i, 4, 1, scarlet)
        }
        ring(12, 10, 9, ink, gold)
        ring(12, 10, 7, ochre, lemon)
        stroke([7, 10, 10, 13, 16, 6], ochre, 2)
        stroke([7, 9, 10, 12, 16, 5], jade, 2)
        break
      case 'boat':
        waves(17, sky, teal)
        rect(11, 2, 1, 16)
        for (let i = 0; i < 10; i++) {
          rect(10 - i * 0.7, 5 + i, 1 + Math.floor(i * 0.7), 1, ivory)
          rect(10 - i * 0.7, 5 + i, 1, 1, ink)
          rect(12, 3 + i, 1 + Math.ceil(0.7 * i), 1, coral)
          rect(12 + 0.7 * i, 3 + i, 1, 1, scarlet)
        }
        rect(2, 15, 20, 2)
        rect(4, 16, 16, 3)
        rect(6, 19, 12, 1)
        rect(4, 16, 16, 1, gold)
        rect(6, 17, 12, 2, ochre)
        break
      case 'beacon':
        rect(11, 1, 1, 4)
        rect(12, 1, 5, 2, coral)
        rect(15, 2, 3, 2, coral)
        for (let j = 0; j < 4; j++) {
          rect(11 - j, 4 + j, 2 + 2 * j, ink)
          if (j > 0) rect(12 - j, 4 + j, 2 * j, coral)
        }
        rect(7, 8, 10, 5)
        rect(8, 9, 8, 3, gold)
        rect(9, 9, 2, 3, lemon)
        rect(12, 9, 1, 3, ochre)
        rect(6, 12, 12, 2)
        for (let n = 0; n < 9; n++) {
          const r = 4 + Math.floor(n / 4)
          rect(12 - r, 14 + n, 2 * r, 1)
          rect(13 - r, 14 + n, 2 * r - 2, 1, n === 3 || n === 4 ? coral : ivory)
          rect(10 + r, 14 + n, 1, 1, n === 3 || n === 4 ? scarlet : steel)
        }
        rect(11, 15, 2, 2)
        rect(11, 20, 2, 3)
        rect(4, 22, 16, 1)
        for (const side of [3, 19]) {
          rect(side - 1, 10, 3, 1, ochre)
          dot(side, 8, gold)
        }
        break
      case 'player':
        // Explorer, facing right
        rect(6, 12, 6, 8)
        rect(7, 13, 4, 6, ochre)
        rect(7, 14, 3, 3, gold)
        rect(9, 17, 8, 4)
        rect(8, 21, 5, 2)
        rect(15, 21, 4, 2)
        rect(9, 12, 9, 7)
        rect(10, 14, 7, 4, teal)
        rect(11, 15, 2, 3, glass)
        rect(15, 15, 2, 2, jade)
        rect(10, 19, 2, 2, shade)
        rect(14, 19, 2, 2, shade)
        rect(8, 6, 11, 8)
        rect(12, 7, 6, 6, peach)
        rect(13, 8, 5, 4, lemon)
        rect(12, 12, 4, 1, peach)
        rect(16, 9, 1, 2)
        rect(10, 9, 2, 3, ochre)
        dot(11, 11, peach)
        rect(9, 3, 9, 5)
        rect(11, 2, 5, 1)
        rect(10, 4, 7, 3, gold)
        rect(11, 3, 5, 1, lemon)
        rect(9, 6, 9, 1, scarlet)
        rect(7, 7, 14, 2)
        rect(8, 7, 12, 1, lemon)
        rect(9, 13, 8, 1, coral)
        rect(6, 11, 4, 2, scarlet)
        rect(5, 10, 2, 2, coral)
        rect(10, 17, 4, 2, ink)
        rect(11, 17, 2, 1, peach)
        break
      default:
        book()
    }
    return cells
  }
  // One SVG path per colour keeps every icon small. Use the same pixels for the map.
  function vector(key) {
    const colors = new Map()
    const rows = paint(key)
    rows.forEach((row, y) => {
      for (let x = 0; x < 24; ) {
        const color = row[x]
        let w = 1
        while (x + w < 24 && row[x + w] === color) w++
        if (color)
          colors.set(color, (colors.get(color) || '') + 'M' + x + ' ' + y + 'h' + w + 'v1h-' + w + 'Z')
        x += w
      }
    })
    return Array.from(colors, ([color, d]) => '<path fill="' + color + '" d="' + d + '"/>').join('')
  }
  const render = (key, size = 40) => {
    if (!/^[A-Za-z0-9]+$/.test(key)) key = 'book'
    if (!cache.has(key)) cache.set(key, vector(key))
    return (
      '<svg class="pixel" data-art="' +
      key +
      '" width="' +
      size +
      '" height="' +
      size +
      '" aria-hidden="true" viewBox="0 0 24 24" shape-rendering="crispEdges">' +
      cache.get(key) +
      '</svg>'
    )
  }
  render.draw = (ctx, key, x, y, k = 1) => {
    paint(key).forEach((row, j) =>
      row.forEach((color, i) => {
        if (!color) return
        ctx.fillStyle = color
        ctx.fillRect(x + i * k, y + j * k, k, k)
      })
    )
  }
  return render
})()
;
// waymarks.js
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
;
// harbor-art.js
'use strict'
// Every sprite and map is drawn on a native, integer pixel grid. This also
// lets the map use the player's actual clothes, hairstyle and walking cycle.
const dockArt = (() => {
  const colors = {
    night: '#121e33',
    outline: '#18263b',
    slate: '#273c52',
    silver: '#9bb8ba',
    beam: '#ffdd82',
    surf: '#91d9d2',
    mint: '#c9efcc',
    foam: '#eff8da',
    orange: '#ec814c',
    red: '#b8483e',
  }
  const round = Math.round
  const range = (a, b, t) => a + (b - a) * t
  function mix(a, b, t) {
    const channel = (i) =>
      round(range(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), t))
        .toString(16)
        .padStart(2, '0')
    return '#' + channel(1) + channel(3) + channel(5)
  }
  function random(seed) {
    return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  }
  function sheet(w, h) {
    const cv = document.createElement('canvas')
    cv.width = w
    cv.height = h
    return cv
  }
  function paint(cv) {
    const c = cv.getContext('2d'),
      w = cv.width,
      h = cv.height
    c.imageSmoothingEnabled = false
    function r(x, y, width, height, color) {
      if (!color || height <= 0 || width <= 0) return
      c.fillStyle = color
      c.fillRect(round(x), round(y), round(width), round(height))
    }
    function pt(x, y, color) {
      r(x, y, 1, 1, color)
    }
    function line(x, y, u, v, color, width = 1) {
      const steps = Math.max(1, Math.ceil(Math.max(Math.abs(u - x), Math.abs(v - y))))
      for (let i = 0; i <= steps; i++) r(range(x, u, i / steps), range(y, v, i / steps), width, width, color)
    }
    function oval(x, y, rx, ry, clr) {
      const half = round(ry)
      if (!half) return r(x - rx, y, rx * 2 + 1, 1, clr)
      for (let dy = -half; dy <= half; dy++) {
        const dx = round(rx * Math.sqrt(Math.max(0, 1 - (dy / (half + 0.15)) ** 2)))
        r(x - dx, y + dy, dx * 2 + 1, 1, clr)
      }
    }
    function poly(points, color) {
      let lo = Infinity,
        hi = -Infinity
      for (let i = 1; i < points.length; i += 2) {
        lo = Math.min(lo, points[i])
        hi = Math.max(hi, points[i])
      }
      for (let y = Math.ceil(lo); y < hi; y++) {
        const xs = []
        for (let j = 0, k = points.length - 2; j < points.length; k = j, j += 2) {
          const a = points[j + 1],
            b = points[k + 1]
          if ((a <= y && b > y) || (b <= y && a > y)) xs.push(range(points[j], points[k], (y - a) / (b - a)))
        }
        xs.sort((a, b) => a - b)
        for (let i = 0; i + 1 < xs.length; i += 2)
          r(round(xs[i]), y, round(xs[i + 1]) - round(xs[i]), 1, color)
      }
    }
    function fade(x, y, w, h, a, b, stripes = 1) {
      for (let j = 0; j < h; j += stripes)
        r(x, y + j, w, Math.min(h - j, stripes), mix(a, b, j / Math.max(1, h - 1)))
    }
    function sprite(x, y, rows, palette) {
      rows.forEach((row, j) => {
        let l = 0
        for (let i = 1; i <= row.length; i++)
          if (row[i] !== row[l]) {
            if (row[l] !== '.') r(x + l, y + j, i - l, 1, palette[row[l]])
            l = i
          }
      })
    }
    function layer(img, x = 0, y = 0, dir = 1, scale = 1) {
      if (dir !== 1 || scale !== 1) {
        c.save()
        c.translate(round(x), round(y))
        c.scale(dir * scale, scale)
        c.drawImage(img, 0, 0)
        c.restore()
      } else c.drawImage(img, round(x), round(y))
    }
    function alpha(op, fn) {
      c.save()
      c.globalAlpha *= op
      fn()
      c.restore()
    }
    function clip(x, y, u, v, fn) {
      c.save()
      c.beginPath()
      c.rect(x, y, u, v)
      c.clip()
      fn()
      c.restore()
    }
    function glow(x, y, radius, color, level = 0.3) {
      const f = c.createRadialGradient(x, y, 0, x, y, radius)
      f.addColorStop(0, color)
      f.addColorStop(1, color + '00')
      alpha(level, () => {
        c.fillStyle = f
        c.fillRect(x - radius, y - radius, 2 * radius, 2 * radius)
      })
    }
    return { cv, c, w, h, r, pt, line, oval, poly, fade, sprite, layer, alpha, clip, glow }
  }
  const hair = [
    ['#191e2e', '#293348', '#404e61', '#6c8291'],
    ['#352532', '#62383c', '#995245', '#ce8154'],
    ['#2a283e', '#585379', '#8989a9', '#bcbad4'],
    ['#32282e', '#8a5d40', '#cd9155', '#ffd58b'],
    ['#1a2b38', '#214756', '#397273', '#6e9d96'],
  ]
  const skin = [
    ['#a05147', '#df8763', '#ffc692', '#ffe5b6'],
    ['#813f39', '#b95e46', '#e99f67', '#ffcc8b'],
    ['#643533', '#8d4837', '#bf7350', '#e69d6f'],
    ['#4c3131', '#713e34', '#9a5843', '#bf8059'],
  ]
  const coats = [
    ['#153d48', '#14615f', '#258883', '#6cc2a0', '#dd7544', '#ffd373'],
    ['#5b2c39', '#9b4138', '#d05c37', '#ffa357', '#32958b', '#91dec2'],
    ['#3a3243', '#785134', '#ba7d2e', '#f9c151', '#9e3635', '#f56748'],
    ['#222942', '#364876', '#506fa8', '#94b2db', '#bd6638', '#ffd789'],
    ['#462744', '#663e68', '#965589', '#e18994', '#77aea4', '#d6f5cf'],
    ['#363448', '#71695e', '#b2a891', '#fff2c5', '#205560', '#5ab5a8'],
  ]
  const defaultLook = Object.freeze({ style: 0, hair: 0, skin: 0, coat: 0, gear: 0 })
  const named = {
    classmate: { style: 3, hair: 1, skin: 0, coat: 4, gear: 1 },
    archivist: { style: 0, hair: 2, skin: 2, coat: 3, gear: 2 },
    pilot: { style: 1, hair: 1, skin: 1, coat: 5, gear: 3 },
    belt: { style: 0, hair: 0, skin: 2, coat: 2, gear: 1 },
    flight: { style: 2, hair: 2, skin: 0, coat: 3, gear: 4 },
    cell: { style: 3, hair: 4, skin: 1, coat: 0, gear: 2 },
    tower: { style: 1, hair: 0, skin: 3, coat: 5, gear: 2 },
  }
  const wardrobe = {
    style: ['短发', '波浪', '高马尾', '蓬松卷发'],
    hair: ['墨黑', '赤棕', '银灰', '蜜金', '深青'],
    skin: ['浅杏', '暖麦', '棕褐', '深棕'],
    coat: ['松石', '焰橙', '琥珀', '靛蓝', '木槿', '帆白'],
    gear: ['无配饰', '护目镜', '眼镜', '航行帽', '耳机'],
  }
  const looks = (value) => (typeof value === 'string' ? named[value] || defaultLook : value || defaultLook)
  const validLook = (v) =>
    v &&
    typeof v === 'object' &&
    !Array.isArray(v) &&
    Object.entries(wardrobe).every(
      ([key, list]) => Number.isInteger(v[key]) && v[key] >= 0 && v[key] < list.length
    )
  function palette(value) {
    const look = looks(value)
    const [K, B, C, H] = hair[look.hair]
    const [F, M, S, L] = skin[look.skin]
    const [d, e, f, g, h, i] = coats[look.coat]
    return {
      K,
      B,
      C,
      H,
      F,
      M,
      S,
      L,
      d,
      e,
      f,
      g,
      h,
      i,
      x: '#131f30',
      w: '#fff5d1',
      n: '#293950',
      t: '#405875',
      q: '#74899a',
      s: '#aac0c2',
      j: '#905333',
      y: '#f3ad4b',
      b: '#47899b',
      z: '#9de2d8',
      a: '#492e31',
      D: '#2c2032',
      I: '#5e3632',
      U: '#94563b',
      W: '#fffdec',
      P: mix(L, '#d9faff', 0.33),
      R: '#384c60',
      V: '#5c818c',
      T: '#82a9a9',
    }
  }
  // Idle scenes should never start or freeze with someone's eyes shut.
  const blinks = (frame, phase) => islandMotion.enabled() && frame % 67 === phase

  // The same boots are used at rest and on the path. Bend the knee of the
  // lifted leg while keeping the other boot planted in world coordinates.
  function leg(b, p, x, floor, far, bend = 0, stance = 3) {
    const hip = 12 + (far ? stance : -stance)
    const knee = round((hip + x) / 2 + bend)
    const y = floor - 4
    const joint = round((31 + y) / 2)
    for (let i = 0; i < 2; i++) {
      const color = i ? (far ? p.n : p.t) : p.x
      b.line(hip + i, 31, knee + i, joint, color, 4 - 2 * i)
      b.line(knee + i, joint, x + i, y, color, 4 - 2 * i)
    }
    b.sprite(
      x,
      y,
      far ? ['xxxxx.', 'xjnnxx', 'xnnnnx', 'xxxxxx'] : ['xxxxx.', 'xjqqxx', 'xjjttx', 'xxxxxx'],
      p
    )
  }
  function player(value, gait = null, blink = false, pose = 0) {
    const look = looks(value),
      { style, gear } = look
    const cv = sheet(28, 40),
      b = paint(cv),
      { sprite } = b,
      p = palette(look)
    const body = (x, y, rows) => sprite(x, y, rows, p)
    const arm = (x, y, rows, direction = 1) => {
      if (!gait) return body(x, y, rows)
      const swing = gait.swing * direction
      rows.forEach((row, i) => {
        const f = i / (rows.length - 1)
        body(x + round(f * swing), y + i - round((f * Math.abs(swing)) / 4), [row])
      })
    }
    if (!gait) {
      leg(b, p, 15, 40, true)
      leg(b, p, 9, 40, false)
    }
    if (style === 1)
      body(4, 10, [
        '...KKKKKKKKKKKKKK..',
        '..KBBBBBBBBBBBBBBK.',
        '..KCCCCBBBBBBBBBBK.',
        '.KBCBBBBBBBBBBBBBK.',
        '.KBBBKBBBBBBBBBBBK.',
        '.KBKKBBBBBBBBBBBBK.',
        'KBCBBBBBBBBBBBBBKK.',
        'KCBBBBBBBBBBBKBBBK.',
        'KBKBBBBBBBBBBKKBBBK',
        'KKKBKBBBBBBBBBKKKK.',
        '.KBBKKBBBKBBKBK....',
        '..KK..KKK.KK.K.....',
      ])
    if (style === 2)
      body(0, 0, [
        '....KKKKK.......',
        '..KKCCCBBKK.....',
        '.KCHHCBCBBKxx...',
        '.KCCBBBCBBxyyx..',
        'KCBBBBBKBBxyix..',
        'KCBBKKKKKBBxx...',
        'KCBK....KKK.....',
        'KBBK............',
        '.KBK............',
        '.KBBK...........',
        'KBBK............',
        'KKBK............',
        '..K.............',
      ])
    // Folded scarf, canvas bag and leather belt sit behind the foreground arm.
    body(1, 18, [
      '..xx....xxxxxxx..',
      '.xhixxxxihhhhhhxx',
      'xhiihhhhhhhdhhhhh',
      '.xxxxhhhhxxxxdddx',
      '....xxxxx........',
    ])
    if (pose === 1)
      body(18, 17, [
        '.....xxx..',
        '....xSSSx.',
        '....xLLMx.',
        '...xxxMMx.',
        '..xggfxx..',
        '.xfffex...',
        'xfeeex....',
        'xeedx.....',
        'xdxx......',
      ])
    else
      arm(
        16,
        22,
        ['.xxxx..', '.xffex.', '.xefex.', '..xfgex', '..xdedx', '..xxxxx', '...xMSx', '...xSMx', '....xx.'],
        -1
      )
    body(3, 19, [
      '..xxx.xxxxxxxxx....',
      '.xqnnxdefggiiigx...',
      'xnnnxdefgffwiiifx..',
      'xssnxefeeffwifegx..',
      'xqqnxeefgfeeifefx..',
      'xqsnxdefeeeefdefx..',
      'xnnnxdeeefefeddfx..',
      'xqnnddeefefeeddex..',
      'xqqnxdeeeeyyyyyyx..',
      'xqqnxdejjaayijjax..',
      '.xxxddedeeaaaeeex..',
      '...xddeeeexxxeedx..',
      '...xdedddxntxxddx..',
      '....xxxxnnnnnxxx...',
      '........xxxxxx.....',
    ])
    arm(6, 21, [
      '..xxxx..',
      '.xgggex.',
      'xfffefx.',
      'xfeeeex.',
      'xedeeex.',
      'xegfgex.',
      'xdeedx..',
      'xxxxxx..',
      'xMMSMx..',
      'xMSMMx..',
      '.xxxx...',
    ])
    body(8, 16, [
      '..xxxxxxxxxxx..',
      '.xiiiiiiiiihhx.',
      'xhhiiihhhhhhix.',
      'xhhhhhhhhhhix..',
      '.xxxxxxhhxxx...',
      '......xix......',
      '.......x.......',
    ])
    // Slight three-quarter turn with a lit temple and a single shade under the jaw.
    body(6, 4, [
      '....KKKKKKKKKK...',
      '...KBBBBBBBBBBK..',
      '..KBCBBBHHBBBCK..',
      '..KBBBBBBBBBBBK..',
      '..KBBFFMMMMMMMK..',
      '..KBBMSSSSSSSSMK.',
      '..KBBMSSSSSSSLMK.',
      '..KBBMSSSSSSSLMK.',
      '.KKBBMSSSSSSSLMK.',
      '.KFMMSSSSSSLSSMK.',
      '.KMFMMSSSSSLSSMK.',
      '..KFMSSSSSSSSMK..',
      '...KKMMSSSaaSMK..',
      '....KKMFMMSMMK...',
      '......xKKKKKK....',
    ])
    const tops = [
      [
        '........K............',
        '.....KKKBKKKKK.......',
        '...KKCCBCBCCBBKK.....',
        '..KBCCHCCCCCBCBBK....',
        '.KBCBBBBCCBBBBBBBK...',
        '.KCCBBBCBBBBKBBBCBK..',
        'KKCBBBBKBBBKKBKBBBK..',
        '.KBKBBKBKBK.MK.KBKK..',
        '.KBBBBKKKK.....KK.K..',
        '.KBBKBK...........K..',
        '..KBKBK..............',
        '...KKK...............',
      ],
      [
        '.....KKKKKKKK........',
        '...KKCCCBCCHBKK......',
        '..KCHHCCBBCCBCCKK....',
        '.KCCBBCBBBBBBBHCBK...',
        'KCBBBBCBBBBKBBBCCBK..',
        'KBBCCBBBBBKKKBBBBCK..',
        'KBCBKBCCBK..KBBBBBK..',
        'KBBBCCBK.....KKCBBK..',
        'KBBKCBK.......KKBCK..',
        'KBCBBBK........KBBK..',
        'KBBBKBBK........KKK..',
        'KBBBKKBK..........K..',
        'KBBBK.KK.............',
        '.KKBBK.KK............',
      ],
      [
        '......KKKKKKKK.......',
        '....KKCCCCHCCBKK.....',
        '...KBCHHCCCCBCBBK....',
        '..KCCCCCCBCBBBBBBK...',
        '..KCBBBBBBBBBBBBBK...',
        '.KCBBBBBBKBBKBKBBBK..',
        '.KBBBBBBKKKK.K.KBKK..',
        '.KBCBBBK........KK...',
        '..KBCBK..............',
        '..KBBBK..............',
        '...KKBK..............',
        '.....KK..............',
      ],
      [
        '.........KKKK........',
        '....KKKKKCHCBKKK.....',
        '..KKCHHCCBBBBCBKKK...',
        '.KCCBCCBBCCBBBCCHCK..',
        '.KCCBBBBBBBBKBBCCBK..',
        'KBBBCBCCCBBKCCBKKBBK.',
        'KCCBKBBBKBKKKBBBCCBK.',
        '.KBBBCCBBBK..KKBBKKK.',
        'KCCBKKKBBK.....KKBBK.',
        'KBBBK.KKK.......KKBK.',
        '.KBBKBK............K.',
        '..KKKK...............',
      ],
    ]
    body(4, style === 2 ? 2 : 1, tops[style])
    // Keep the fringe just above both eyes for every haircut.
    body(17, 10, ['SSLMK', 'SSLMK', 'SSLMK'])
    if (gear === 1)
      body(5, 4, [
        '.......xxxxx.xxxx..',
        '...xxxxxyzzzxyzzzx.',
        '.xxjjjyxbwbsxbwbxx.',
        'xjjjxxxxybbbyybbjx.',
        '.xxx....xxxx.xxxx..',
      ])
    // Leave skin between the far eye and the outline. The glasses have a
    // wider near lens, a small brass bridge and light catching the top left.
    if (gear === 2) {
      body(8, 10, ['....RRRV..VRV.', '...VWPPPV.VWPV', 'RRyTPPPPVyVPPV', '...TPPPPV.TPPT', '....TTTT...TT.'])
      for (const x of [13, 18]) body(x, 11, blink ? ['..', '..', 'II'] : ['.I', 'WD', 'UI'])
    } else {
      for (const x of [12, 17]) body(x, 11, blink ? ['...', '...', '.II'] : ['.ID', 'LWD', '.UI'])
    }
    if (gear === 3)
      body(4, 0, [
        '......xxxxxxxx......',
        '....xxggggggffxx....',
        '...xggffffffwfffxx..',
        '..xfffeeffeywyfffx..',
        '..xffeffffeeyeeffx..',
        '.xeeeeeeddddddddddx.',
        '.xdddddxxxxxxxxxxxx.',
        '.xxx..xxxxxxxxxxxxxx',
      ])
    if (gear === 4)
      body(4, 5, [
        '..xx............',
        '.xqsx...........',
        '.xqsx...........',
        'xxqqxx..........',
        'xnnnnnx.........',
        'xnqyyqx.........',
        'xnywwyx.........',
        'xnyyyqx.........',
        '.xnnnx..........',
        '..xxx...........',
      ])
    return cv
  }
  // Portraits have two pixels per map pixel. Use that space to separate
  // the upper lashes, iris and catchlight, keeping the spectacle wire thin.
  function closeup(value, blink = false, pose = 0) {
    const look = looks(value)
    const b = paint(sheet(56, 80))
    const glasses = look.gear === 2
    b.layer(player(glasses ? { ...look, gear: 0 } : look, 0, blink, pose), 0, 0, 1, 2)
    const p = palette(look)
    const put = (x, y, rows) => b.sprite(x, y, rows, p)
    p.A = mix(p.M, p.S, 0.56)
    p.J = '#c48043'
    for (const x of [25, 35]) b.r(x, 22, 5, 6, p.S)
    if (glasses) {
      p.u = mix(p.S, '#cffff5', 0.2)
      p.v = mix(p.L, '#dbfbec', 0.4)
      put(16, 23, ['...RRR', 'RRRyyj', 'RR....'])
      put(22, 20, [
        '..VRRRRRRVT.',
        '.RPvvvvuuuvR',
        'RWWuuuuuuuuR',
        'RWuuuuuuuuuV',
        'VvuuuuuuuuuV',
        'VuuuuuuuuuuV',
        'TuuuuuuuuuuT',
        '.VuuuuuuuuvV',
        '.TVTvvvvvVT.',
        '...AVVVVV...',
      ])
      put(34, 23, ['R', 'y'])
      put(35, 20, [
        '..VRRRRV..',
        '.RPvvuuuR.',
        'RWvuuuuuvR',
        'VvuuuuuuuV',
        'VuuuuuuuuV',
        'VuuuuuuuuV',
        'TuuuuuuuuT',
        '.VuuuuuvV.',
        '..TvvvVT..',
        '...VVV....',
      ])
    } else put(25, 19, ['.III.......III.', 'IAAA......A...I'])
    for (const x of [25, glasses ? 36 : 35]) {
      if (blink) put(x, 25, ['I...II', '.IIII.'])
      else put(x, 22, ['.IIII.', '.DDDD.', 'LWWDD.', 'PWDDI.', 'LPDDU.', '..UJU.'])
    }
    put(30, 31, ['......a', '..aaaaM', 'SSMMMM.'])
    return b.cv
  }
  // The route and the coast each have their own native sprite, sharing
  // the full-size character's palette and the saved wardrobe indices.
  function mini(value, width, blink = false) {
    const look = looks(value)
    const { style, gear } = look
    const small = width === 14
    const cv = sheet(width, small ? 20 : 29)
    const { sprite } = paint(cv)
    const p = palette(look)
    const put = (x, y, rows) => sprite(x, y, rows, p)
    if (small) {
      if (style === 1)
        put(2, 4, ['KKBBBBBBBK', 'KCCBBBBBBK', 'KBCBBBBBBK', 'KBBBBBBBBK', 'KBBKBBBKKK', 'KKBKKBK'])
      if (style === 2) put(0, 0, ['.KKKK.', 'KHCBKy', 'KBBKyy', 'KBK...', 'KK....', '.K....'])
      put(0, 9, [
        '.xixxxiiihhx',
        'xhyxnhhhihx.',
        '.xxsxfggigx.',
        '..xqxfefifex',
        '..xnxeeedyfx',
        '..xnxMSxjjyx',
        '...xxddxeeex',
        '....xntxxnx.',
        '....xqtxxnx.',
        '....xjjxxjjx',
        '....xxxxxxxx',
      ])
      put(3, 3, [
        'KBBMMSSSMK',
        'KBBMSSSSLK',
        'KMMSSSSSLK',
        'KMSSSLSSMK',
        '.KMSSSSMK.',
        '..KMSaMK.',
        '...KKKK..',
      ])
      const tops = [
        ['.....K....', '..KKKCKKK.', '.KCHCCCBBK', 'KCCBBBBBBK', 'KBBK..K..K', '.KBK......'],
        ['...KKKKK..', '.KKCHCCBK.', 'KCCBBBCCBK', 'KBBBK.KCBK', 'KBBK....KK', 'KBK.......'],
        ['..........', '..KKKKKK..', '.KHCCCCBKK', '.KCBBBBBBK', '.KBB..K..K', '..KK......'],
        ['.KK.KKKK..', 'KHHKCCBBK.', 'KCCBCHCCBK', 'KBCBBKBBBK', '.KBB..K..K', '..KK......'],
      ]
      put(2, 0, tops[style])
      if (gear === 2) {
        put(4, 4, ['..RV.VR..', 'RyTPPV.PV', '..TT.TT..'])
        put(6, 5, [blink ? 'II.II' : 'WD.WD'])
      } else put(6, 5, blink ? ['.....', 'II.II'] : ['WD.WD', 'SI.SI'])
      if (gear === 1) put(2, 1, ['....xxxxx.', '..jxybxybx', 'xjjxWzjWzx', '....RR.RR.'])
      if (gear === 3) put(2, 0, ['...xxxx...', '..xggfyx..', '.xfeewffx.', 'xxddxxxxxxx'])
      if (gear === 4) put(2, 3, ['.sx', 'xqx', 'xyx', 'xix', '.x.'])
      return cv
    }
    if (style === 1)
      put(3, 6, [
        '.KKBBBBBBBBBBK',
        'KCCBBBBBBBBBBK',
        'KBCBBBBBBBBBBK',
        'KBBBBBBBBBBBBK',
        'KCBBBBBBBBBBBK',
        'KBBBBBBBBBBBBK',
        'KBCBBBBBBBBBBK',
        'KBBKBBBBBBKKKK',
        '.KKBKKBKK.K...',
      ])
    if (style === 2)
      put(0, 0, [
        '..KKKKK..',
        '.KHCCBBK.',
        'KCCBBKyyK',
        'KBBKKKiyK',
        'KBK...KK.',
        'KBK......',
        '.KK......',
        'KBK......',
        'KK.......',
      ])
    put(1, 12, [
      '..xx...xxxxxxx.',
      '.xiixxxiiiiihhx',
      'xhhxnhhhhhhhix.',
      '.xxsxxefggihgx.',
      '.xsnxggfeiwifx.',
      '.xqnxfeeffifeex',
      '.xsnxeeefeifdfx',
      '.xqnxefeeefdedx',
      '.xnnxdddeeyyyxx',
      '.xqnxMSxjjayjMx',
      '..xxdxxeeaaadxx',
      '...xddeedxxedx.',
      '....xxxxntxxx..',
      '.....xqtxxnx...',
      '.....xntxxnx...',
      '.....xjjxxjjx..',
      '.....xxxxxxxx..',
    ])
    put(5, 4, [
      '.KBBBBBBBBK.',
      'KKBBFMMMMMK.',
      'KBBMSSSSSLMK',
      'KBBMSSSSSSSK',
      'KMMSSSSSSSLK',
      'KFMSSSSLSSSK',
      '.KMSSSSLSSMK',
      '.KKMSSSaaMK.',
      '...KMSSSMK..',
      '....KKKKK...',
    ])
    const tops = [
      [
        '......K.......',
        '...KKKCKKKK...',
        '..KCCHCCCBBKK.',
        '.KCCCBBCBBCBK.',
        'KBCBBBBKBBBBBK',
        'KBBBBKKK.KKBKK',
        '.KBBKK.....KK.',
        '..KBK.......K.',
      ],
      [
        '....KKKKKK....',
        '..KKCCHCCBKK..',
        '.KCHCBBBCCCBK.',
        'KCCBBBBKBBCCBK',
        'KBBBBKK..KBBCK',
        'KBCBK.....KBBK',
        'KBBBK......KBK',
        'KBBK........KK',
      ],
      [
        '..............',
        '....KKKKKK....',
        '...KHCCHCCKK..',
        '..KCBBBBBCCBK.',
        '..KCBBBBBBBBBK',
        '..KBBKKKK.KBKK',
        '..KBK......KK.',
        '...KK.........',
      ],
      [
        '......KKKK....',
        '..KKKKCHCCKK..',
        '.KCHCCBBCHCBK.',
        'KCCBBCHCBBBCBK',
        'KCBBBBCBBBBBBK',
        'KBBKKBK..KBBBK',
        '.KBBKK....KKKK',
        '..KK........K.',
      ],
    ]
    put(3, 0, tops[style])
    if (gear === 2) {
      put(6, 7, ['...RR..RR..', 'RyVPPPVPPTV', '..VPPPVPPTV', '...TT..TT..'])
      for (const x of [9, 13]) put(x, 8, blink ? ['..', 'II'] : ['WD', 'PI'])
    } else {
      for (const x of [9, 13]) put(x, 8, blink ? ['..', 'II'] : ['WD', 'LI'])
    }
    if (gear === 1)
      put(4, 2, ['.....xxxxxxx.', '...xxyzzxyzzx', 'xjjjxWbsxWbsx', '...xxbbbybbjx', '.....xxx.xxx.'])
    if (gear === 3)
      put(3, 0, [
        '....xxxxxxx...',
        '..xxgggffyfx..',
        '.xgfffeeywyfx.',
        '.xffeeeffyffx.',
        'xeeeeedddddddx',
        'xxxx..xxxxxxxxx',
      ])
    if (gear === 4) put(3, 4, ['..sx.', '.xqsx', 'xxqqx', 'xnyyx', 'xywwx', 'xnyyx', '.xxx.'])
    return cv
  }

  // Measure along the deck, allowing extra time and shorter strides on
  // steep stairs. Both maps and rooms use the same world-space footfalls.
  function walker(look, path) {
    const p = palette(look)
    const rest = [player(look), player(look, 0, true)]
    const arms = Array.from({ length: 9 }, (_, i) => player(look, { swing: i - 4 }))
    const cel = paint(sheet(28, 46))
    const track = []
    let length = 0
    for (const [x, y] of path) {
      const prev = track.at(-1)
      if (prev) length += Math.hypot(x - prev.x, (y - prev.y) * 1.55)
      track.push({ x, y, length })
    }
    function at(value, field = 'length') {
      let i = 1
      while (i < track.length - 1 && value > track[i][field]) i++
      const a = track[i - 1],
        b = track[i]
      const f = (value - a[field]) / (b[field] - a[field])
      return { x: range(a.x, b.x, f), y: range(a.y, b.y, f), length: range(a.length, b.length, f) }
    }
    let pos, to, from, dir, started, duration, steps, progress, turning
    function advance(x, facing, now = performance.now()) {
      const goal = at(x, 'x')
      if (!pos || !islandMotion.enabled()) {
        pos = to = goal
        progress = 1
        dir = facing
        turning = false
      } else if (to.x !== goal.x) {
        from = pos
        to = goal
        const distance = Math.abs(goal.length - from.length)
        dir = Math.sign(goal.x - from.x) || facing
        started = now
        // Walk to adjacent stops, pick up the pace for a longer crossing.
        steps = Math.max(2, round((distance + 4) / 14.5))
        duration = (1000 * distance) / Math.min(138, 64 + distance * 0.16) + 90
        progress = distance < 4 ? 1 : 0
      }
      if (progress < 1) {
        // Short acceleration and braking, constant speed in the middle.
        const u = Math.max(0, Math.min(1, (now - started) / duration))
        const ramp = Math.min(0.25, 90 / duration)
        const edge = Math.min(u, 1 - u)
        const d = (edge < ramp ? (edge * edge) / (2 * ramp) : edge - ramp / 2) / (1 - ramp)
        progress = u < 0.5 ? d : 1 - d
        pos = at(range(from.length, to.length, progress))
      }
      if (progress === 1) {
        pos = to
        // Finish the step before turning to face the machine.
        turning = dir !== facing && now < started + duration + 100
        if (!turning) dir = facing
      }
      return round(pos.x)
    }
    function stride() {
      const distance = Math.abs(to.length - from.length)
      const phase = progress * steps
      const n = Math.floor(phase),
        f = phase - n
      const lift = Math.sin(f * Math.PI)
      const bob = round(lift)
      // Keep the first and last footholds at the width of the resting stance.
      function foothold(i) {
        if (i < 0) return -3
        if (i === 0) return 3
        if (i === steps - 1) return distance - 3
        if (i === steps) return distance + 3
        return ((i + 0.5) * distance) / steps
      }
      const planted = at(from.length + dir * foothold(n))
      const swing = at(from.length + dir * range(foothold(n - 1), foothold(n + 1), f * f * (3 - 2 * f)))
      cel.c.clearRect(0, 0, cel.w, cel.h)
      for (let i = 0; i < 2; i++) {
        const raised = n % 2 !== i
        const boot = raised ? swing : planted
        const offset = (round(boot.x) - round(pos.x)) * dir
        leg(
          cel,
          p,
          12 + offset,
          40 + bob + round(boot.y) - round(pos.y) - (raised ? round(lift * 3) : 0),
          i === 0,
          raised ? lift * 2 : 0,
          1
        )
      }
      const amplitude = Math.min(1, progress * steps, (1 - progress) * steps)
      cel.layer(arms[4 + round(4 * amplitude * Math.cos(phase * Math.PI))])
      return { image: cel.cv, bob }
    }
    function draw(b, t, pan = 0) {
      const x = round(pos.x) - pan,
        y = round(pos.y)
      const moving = progress < 1
      const frame = moving ? stride() : { image: rest[blinks(t, 43) ? 1 : 0], bob: 0 }
      b.alpha(0.54, () => {
        if (moving) {
          for (let i = -7; i <= 7; i++)
            b.r(x + i, at(x + pan + i, 'x').y - 1, 1, Math.abs(i) > 5 ? 1 : 2, colors.night)
        } else b.oval(x, y - 1, 8, 1, colors.night)
      })
      b.layer(frame.image, x - 14 * dir, y - 40 - frame.bob, dir)
      return moving || turning
    }
    return { advance, draw }
  }
  const cache = new Map()
  function face(value, size = 58, dir = false, pose = false) {
    const look = looks(value)
    const scale = size >= 46 ? 2 : 1
    const key =
      Object.keys(wardrobe)
        .map((k) => look[k])
        .join('') +
      Number(pose) +
      scale
    if (!cache.has(key)) {
      if (cache.size >= 80) cache.clear()
      const cv = sheet(27 * scale, 27 * scale),
        { layer } = paint(cv)
      const image = scale === 2 ? closeup(look, false, pose ? 1 : 0) : player(look, 0, false, pose ? 1 : 0)
      layer(image, 0, 2 * scale)
      cache.set(key, cv.toDataURL())
    }
    return `<img class="dock-portrait${dir ? ' flipped' : ''}" width="${size}" height="${size}" src="${cache.get(key)}" alt="" decoding="sync">`
  }
  return {
    sheet,
    paint,
    random,
    colors,
    round,
    mix,
    range,
    named,
    player,
    mini,
    closeup,
    blinks,
    walker,
    face,
    defaultLook,
    wardrobe,
    validLook,
    palette,
    coats,
    hair,
    skin,
  }
})()
;
// harbor-scenery.js
'use strict'
// Original integer-grid scenery. Far ridges, buildings and foliage are
// cached separately, so a moving ship only repaints a few dozen pixels.
function shoreStudio() {
  const { sheet, paint, random, round, mix, range, colors } = dockArt
  const { sin, cos, PI, abs, floor, max, min } = Math
  const { night, outline, slate, silver, beam, surf, mint, foam, orange, red } = colors
  const dark = '#122236',
    edge = '#223449',
    ivory = '#fff4ce',
    copper = '#a75646',
    cider = '#e28451',
    shadow = '#293b54',
    steel = '#4d7179',
    pine = '#175056',
    jade = '#298072',
    leaf = '#76b376'
  const palette = {
    storm: {
      sky: ['#131e43', '#385680', '#886787', '#d88b81', '#fcbd87'],
      cloud: ['#28345b', '#4d5073', '#94698a', '#f4ad8b'],
      sun: ['#ffac67', '#ffda8e', '#fff2c6'],
      ridge: ['#b8797b', '#795c7b', '#564e71', '#3c4767', '#2f415a'],
      sea: ['#ae7b86', '#635779', '#345076', '#223d59', '#192b48'],
      trees: ['#17374b', '#243f5d', '#34606b', '#63816e'],
      flash: '#ffc385',
      waves: ['#e9a589', '#987696', '#7195a9', '#4e7289'],
    },
    amber: {
      sky: ['#3c4a7b', '#7379a1', '#de8790', '#ffbf8e', '#ffe2a7'],
      cloud: ['#705989', '#a47594', '#ee9888', '#ffdc9e'],
      sun: ['#ffbf68', '#ffe090', '#fff6c4'],
      ridge: ['#dc9281', '#ab7280', '#7b607a', '#534e70', '#424464'],
      sea: ['#efaf8c', '#9f7988', '#4e6787', '#275b71', '#1e3f5b'],
      trees: ['#142e43', '#234256', '#2b6968', '#8cae72'],
      flash: '#ffda88',
      waves: ['#ffe18c', '#e39d97', '#80afac', '#5c8b9e'],
    },
    day: {
      sky: ['#2871a0', '#459bcc', '#89d9de', '#f2e3b8', '#fff1cb'],
      cloud: ['#90bbc7', '#bbd8d5', '#fff0c2', '#fff7dc'],
      sun: ['#ffbf70', '#fff0a2', '#fffce3'],
      ridge: ['#dfb49a', '#ad9a9f', '#78849a', '#527a91', '#36657b'],
      sea: ['#f7dcc2', '#86c1bd', '#4999a4', '#276d86', '#1a4b6b'],
      trees: ['#183744', '#184c56', '#397960', '#87bd69'],
      flash: '#fff8bb',
      waves: ['#fff9c7', '#c1ede1', '#80cfbc', '#69aeb4'],
    },
    moon: {
      sky: ['#101933', '#192955', '#355182', '#5b91b6', '#9ad4ce'],
      cloud: ['#263458', '#364a74', '#536589', '#7da5b8'],
      sun: ['#92cbdd', '#e0f0d8', '#fcf7dc'],
      ridge: ['#658fa5', '#536e93', '#364e77', '#27395e', '#192c49'],
      sea: ['#6fa2ae', '#426588', '#2f4d78', '#203e60', '#172941'],
      trees: ['#162539', '#1b3047', '#224658', '#437271'],
      flash: '#d6f0d5',
      waves: ['#c4ecd8', '#79bdc5', '#558ab6', '#3f678f'],
    },
  }
  function bands(b, top, bottom, colors, grain = 2) {
    const n = colors.length - 1
    for (let j = 0; j < n; j++) {
      const y = round(range(top, bottom, j / n))
      b.fade(0, y, b.w, round(range(top, bottom, (j + 1) / n)) - y, colors[j], colors[j + 1], grain)
    }
  }
  function pineTree(b, x, y, tall, shade = pine, light = jade, wind = 0) {
    const { r, pt, line } = b
    const z = max(1, round(tall / 22))
    const top = y - tall
    line(x, y, x + wind, top, shade, z)
    for (let k = 0; k <= 5; k++) {
      const run = k + 3
      const base = top + round(tall * (0.12 + k * 0.147))
      const u = x + round(wind * (1 - k / 6))
      const width = Math.ceil(tall * (0.055 + k * 0.022))
      const height = round(tall * (0.13 + k * 0.016))
      for (let j = 0; j < height; j++) {
        const n = round(width * (j / height) ** 1.12)
        const sy = base - height + j
        r(u - n, sy, 2 * n + z, 1, shade)
        if (k < 5 && j > height * 0.36 && (k + x * 2 + j) % run > 1) r(u + n, sy, z, 1, light)
      }
      if (tall > 25) {
        r(u - round(0.7 * width), base, 2, 1, shade)
        r(u + round(0.6 * width), base - 2, 2, 3, shade)
        pt(u + width, base - 1, light)
      }
    }
  }
  function cloud(b, x, y, w, h, rand, pal, shade = 0) {
    const c = pal.cloud
    const { r, oval, clip, pt } = b
    const bubbles = []
    for (let a = 0; a < 1; ) {
      const rx = round(w * (0.055 + rand() * 0.125))
      const ry = round((0.28 + 0.76 * sin(a * PI)) * h * (0.5 + rand() * 0.54))
      bubbles.push([round(x + w * a), y - ry * 0.28, rx, ry])
      a += 0.073 + rand() * 0.13
    }
    clip(x - w * 0.22, y - h * 1.7, w * 1.44, h * 1.7 + 1, () => {
      for (let j = 3; j >= shade; j--) {
        const dx = (3 - j) * h * 0.14,
          dy = (3 - j) * h * 0.23
        for (const [u, v, a, d] of bubbles) oval(u - dx, v + dy, a, d, c[j])
      }
    })
    for (let j = 0; j < 11; j++)
      r(
        x + (rand() - 0.15) * w,
        y + 1 + floor(rand() * min(h, 6)),
        (rand() * 0.38 + 0.04) * w,
        1,
        c[shade + (j % 2)]
      )
    r(x + w * 0.71, y + 2, w * 0.5, 1, c[3])
  }
  function ridge(b, pal, y, k, x0, x1, rand) {
    const { r, line, pt, h } = b
    const base = pal.ridge[k],
      side = mix(base, pal.sky[3], 0.24),
      light = mix(base, pal.sky[4], 0.42)
    const phase = rand() * 12
    const heights = []
    let rough = 0
    for (let x = 0; x < b.w; x++) {
      const d = abs(x - x0) / b.w
      rough = Math.min(2.3, Math.max(-2.3, rough + rand() * 2 - 1))
      const shape =
        0.46 + 0.27 * sin(x * 0.077 + phase) + 0.16 * cos(x * 0.174 - phase) + 0.12 * sin(0.049 * x)
      const center = max(0, 1 - (abs(x - x1) / b.w) * 5)
      const height = max(
        0,
        round((14 - shape * 11) * (1 - 0.115 * k) + (d * 87 + 13) * shape + rough + center * 9 - k * 9)
      )
      const top = y - height
      heights.push(top)
      r(x, top, 1, y - top + 1, base)
    }
    for (let x = 1; x < heights.length; x++) {
      const a = heights[x - 1],
        t = heights[x],
        dir = x < x0 ? 1 : -1
      if ((t - a) * dir > 0 && t + 4 < y) {
        const bottom = min(y, t + floor(rand() * 10) + 4)
        line(x, t, x - dir * (bottom - t) * 0.68, bottom, side)
        r(x, t, 2, 1, light)
        if (rand() < 0.23) r(x + dir * 3, t + 4, 1 + rand() * 3, 1, side)
      }
      if (k >= 3 && t < y && rand() > 0.58) {
        const n = 1 + floor(rand() * (k === 3 ? 4 : 7))
        r(x, t - n, 1, n, base)
        if (n > 3) r(x - 1, t - 2, 3, 3, base)
      }
    }
  }
  function temple(b, x, y, body, lit) {
    const { r, line, poly } = b
    for (let j = 0; j < 7; j++) {
      const n = ((j * 17 + 3) % 11) + 3,
        u = x + j * 5
      r(u, y - n, 5, n, body)
      if (j % 3 === 1) line(u + 2, y - n - 5, u + 2, y - n, body)
      for (let k = 0; k < 3; k++) r(u + 1 + (k % 2) * 2, y - n + 1 + k * 2, 1, 1, lit)
    }
    r(x + 31, y - 18, 6, 18, body)
    r(x + 32, y - 20, 4, 3, body)
    r(x + 33, y - 23, 2, 5, body)
    r(x + 32, y - 15, 2, 1, lit)
  }
  function coast(
    b,
    {
      theme = 'amber',
      seed = 3381,
      horizon = 118,
      sunX = 0.46,
      sunY = 0.28,
      sunR = 18,
      city = true,
      peaks = 4,
      sea = true,
    } = {}
  ) {
    const pal = palette[theme]
    const rand = random(seed),
      { r, w, h, pt, oval, glow, alpha } = b
    const sun = round(w * sunX),
      cy = round(horizon * sunY)
    const nightSky = theme === 'storm' || theme === 'moon'
    bands(b, 0, horizon, pal.sky)
    const stars = []
    if (nightSky || theme === 'amber')
      for (let i = 0; i < w * 0.24; i++) {
        const x = rand() * w,
          y = rand() * 0.62 * horizon
        const color = rand() < 0.25 ? pal.sky[3] : pal.cloud[2]
        if (i % 10 === 0) stars.push([round(x), round(y), rand()])
        if (i % 15 === 0) {
          r(x - 1, y, 3, 1, color)
          r(x, y - 1, 1, 3, color)
        }
        pt(x, y, i % 10 ? color : pal.sun[2])
      }
    glow(sun, cy, sunR * 6, pal.sun[0], nightSky ? 0.47 : 0.65)
    alpha(0.42, () => oval(sun, cy, sunR + 4, sunR + 4, pal.sun[0]))
    glow(sun, cy, sunR * 2.2, pal.sun[1], 0.69)
    oval(sun, cy, sunR + 1, sunR + 1, pal.sun[1])
    oval(sun, cy - 1, sunR, sunR - 1, pal.sun[2])
    for (let j = 0; j < 6; j++) {
      const y = cy + sunR * (0.42 + 0.21 * j)
      if (j % 2 === 0) r(sun - sunR + 4 - j * 4, y, sunR * 1.55 + rand() * 22, 1, pal.sun[1])
      r(sun + sunR * 0.5 + rand() * 10, y, 7 + rand() * 31, 1, pal.sun[2])
    }
    for (let i = 0; i < 18; i++) {
      const x = rand() * w,
        y = (0.12 + rand() * 0.52) * horizon
      if (abs(x - sun) > sunR * 1.63) r(x, y, 10 + rand() * 46, 1, pal.sky[2 + (i % 2)])
    }
    alpha(0.84, () => {
      cloud(b, round(w * 0.14), horizon * 0.54, w * 0.17, horizon * 0.09, rand, pal, 2)
      cloud(b, sun + sunR * 0.94, horizon * 0.55, w * 0.19, horizon * 0.06, rand, pal, 2)
      cloud(b, -7, horizon * 0.37, w * 0.2, horizon * 0.15, rand, pal, 1)
      cloud(b, w * 0.78, horizon * 0.29, w * 0.2, horizon * 0.155, rand, pal, 1)
      cloud(b, -2, horizon * 0.8, w * 0.32, horizon * 0.135, rand, pal, 2)
      cloud(b, w * 0.71, horizon * 0.79, w * 0.31, horizon * 0.14, rand, pal, 2)
    })
    if (theme === 'storm') {
      cloud(b, -13, horizon * 0.23, w * 0.32, horizon * 0.2, rand, pal)
      cloud(b, w * 0.74, horizon * 0.14, w * 0.3, horizon * 0.13, rand, pal)
    }
    for (let i = 0; i < peaks; i++)
      ridge(b, pal, horizon - 6 + i * 2, i, sun, round(w * (i % 2 ? 0.27 : 0.76)), rand)
    if (city) {
      temple(b, round(w * 0.32), horizon - 1, pal.ridge[4], pal.flash)
      temple(b, round(w * 0.67), horizon - 2, pal.ridge[4], pal.flash)
    }
    if (sea) {
      bands(b, horizon, h, pal.sea, 1)
      for (let j = horizon; j < h; j++) {
        const dist = (j - horizon) / max(1, h - horizon)
        const reach = (sunR * 0.45 + dist * sunR * 0.88) * (rand() * 0.8 + 0.4)
        const x = sun - reach + rand() * 9 - 4
        if (rand() > 0.14) r(x, j, reach * 2, 1, pal.waves[j % 3 === 0 ? 0 : dist < 0.82 ? 1 : 2])
        if (rand() > 0.33) r(x + rand() * reach * 2, j, 3 + rand() * 6, 1, pal.sun[2])
        for (let k = 0; k < w / 43; k++) {
          const u = rand() * w
          const shade = min(3, floor(dist * 4))
          const len = round(1 + rand() ** 2 * (dist * 24 + 4))
          const c = rand() > 0.51 ? pal.sea[min(4, shade + 1)] : pal.waves[shade]
          alpha(0.32 + rand() * 0.34, () => r(u, j, len, 1, c))
        }
      }
      r(0, horizon, w, 1, pal.waves[1])
    }
    const sparks = Array.from({ length: round(w * 0.2) }, () => [
      round(rand() * w),
      round(range(horizon + 1, h - 1, rand())),
      round(1 + rand() * 10),
      round(rand() * 73),
    ])
    function shimmer(ctx, t) {
      const { r, pt } = ctx
      for (const [x, y, p] of stars) if (sin(t * 0.185 + p * PI * 2) > 0.65) pt(x, y, ivory)
      if (!sea) return
      for (const [x, y, len, p] of sparks) {
        const tick = (p + t) % 73
        if (tick > 49) continue
        const u = x + sin((p + t) * 0.08) * 4,
          important = abs(x - sun) < sunR * 1.6
        r(u, y, len * sin((tick / 49) * PI), 1, important ? pal.sun[1] : pal.waves[2 + (p % 2)])
        if (important && tick > 19 && tick < 24) r(u + 1, y - 1, 1, 3, ivory)
      }
    }
    return { pal, sun, cy, horizon, shimmer }
  }
  return {
    sheet,
    paint,
    random,
    round,
    mix,
    range,
    colors,
    coast,
    bands,
    pineTree,
    palette,
    night,
    outline,
    slate,
    silver,
    beam,
    surf,
    mint,
    foam,
    orange,
    red,
    dark,
    edge,
    ivory,
    copper,
    cider,
    shadow,
    steel,
    pine,
    jade,
    leaf,
  }
}
const shoreInk = shoreStudio()
const harborProps = (() => {
  const {
    random,
    round,
    mix,
    colors,
    night,
    outline,
    slate,
    silver,
    beam,
    surf,
    mint,
    foam,
    orange,
    red,
    dark,
    edge,
    ivory,
    copper,
    cider,
    shadow,
    steel,
    pine,
    jade,
    leaf,
    pineTree,
  } = shoreInk
  const { sin, cos, PI, abs, floor, max, min } = Math
  const metal = '#3d5d71',
    reed = '#dd9252',
    stone = '#4b596d',
    rope = '#d0be99',
    deep = '#111d33',
    tile = '#974243',
    teal = '#23727a',
    white = '#ffecc2'
  function lamp(b, x, y, lit = true, size = 9) {
    const { r, glow } = b
    r(x - 2, y - 1, 5, 6, night)
    r(x - 3, y - 1, 7, 1, edge)
    r(x - 1, y - 2, 3, 1, metal)
    r(x - 1, y, 3, 4, lit ? orange : steel)
    r(x - 1, y, 2, 3, lit ? ivory : silver)
    if (lit) glow(x, y + 1, size, '#ffb54d', 0.45)
  }
  function wire(b, x, y, u, v, slack = 5, c = dark) {
    const count = Math.max(1, Math.ceil(abs(u - x)))
    for (let i = 0; i <= count; i++) {
      const k = i / count
      b.pt(x + (u - x) * k, y + (v - y) * k + slack * k * (1 - k) * 4, c)
    }
  }
  function platform(b, x, y, w, iron = false) {
    const { r, line } = b
    const top = iron ? '#c8d7c9' : '#f4bb78',
      mid = iron ? '#78969b' : '#af6352',
      base = iron ? '#395264' : '#6e4546'
    r(x, y, w, 8, dark)
    r(x, y, w, 1, top)
    for (let i = 0; i < w; i += 10) {
      const n = min(9, w - i)
      r(x + i, y + 1, n, 2, mid)
      r(x + i + 1, y + 2, n - 3, 1, base)
    }
    r(x + 1, y + 5, w - 2, 2, base)
    for (let j = 2; j < w - 4; j += 20) {
      r(x + j, y, 4, 8, edge)
      r(x + j, y, 4, 1, silver)
      r(x + j, y + 2, 4, 1, metal)
      r(x + j + 1, y + 2, 1, 1, ivory)
      r(x + j + 1, y + 5, 1, 1, silver)
    }
  }
  function dock(b, x, y, w, h, iron = false) {
    const { r, line } = b
    const wood = iron ? metal : '#89504b'
    for (let a = 4; a < w - 2; a += 31) {
      const n = min(18, h - 3)
      if (a + 6 + n < w) {
        line(x + a + 1, y + n + 3, x + a + n, y + 4, night, 3)
        line(x + a + 2, y + n + 2, x + a + n, y + 4, wood)
      }
      r(x + a, y + 5, 5, h, dark)
      r(x + a + 1, y + 5, 2, h - 2, wood)
      r(x + a - 1, y + 10, 7, 4, shadow)
      r(x + a - 1, y + 10, 6, 1, steel)
      r(x + a - 4, y + h + 2, 11, 1, steel)
      r(x + a + 2, y + h + 3, 6, 1, surf)
    }
    platform(b, x, y, w, iron)
  }
  function crate(b, x, y, size = 12, shade = 'wood') {
    const { line, r, pt } = b
    const [a, m, z, d] =
      shade === 'teal'
        ? ['#89c4aa', '#428086', '#335862', '#213347']
        : shade === 'red'
          ? ['#ffb269', '#cb5939', '#8d3940', '#542d3d']
          : ['#ffe39d', '#d98c4d', '#975243', '#573442']
    r(x, y - size, size, size, night)
    r(x + 1, y - size + 1, size - 2, size - 2, d)
    r(x + 1, y - size + 1, size - 4, size - 3, m)
    for (let j = 1; j < size - 3; j += 3) r(x + j, y - size + 2, 1, size - 5, z)
    r(x + 1, y - size + 1, size - 2, 1, a)
    r(x + 1, y - size + 1, 1, size - 3, a)
    r(x + size - 3, y - size + 1, 1, size - 3, z)
    line(x + 2, y - 3, x + size - 5, y - size + 3, z, 2)
    line(x + 2, y - 3, x + size - 5, y - size + 3, a)
    if (size >= 12) {
      for (const u of [x + 2, x + size - 4]) {
        pt(u, y - size + 2, d)
        pt(u, y - 3, d)
      }
    }
  }
  function rocks(b, x, y, w, h, pal, seed = x + 33, side = 1) {
    const { r, pt, line, oval, poly } = b,
      rand = random(seed)
    const [back, face, sidewall, bright] = pal.trees
    const bottom = y + h
    let ox = x - w / 2
    for (let i = 0; i < w; i += 2) {
      const k = abs(i / w - 0.5) * 2
      const top = y + floor(h * (0.58 * k ** 4) + rand() * 6)
      r(ox + i, top, 2, bottom - top, back)
    }
    for (let i = 0; i < w * 0.83; i++) {
      const u = round((rand() - 0.5) * w * 0.92)
      const t = floor(h * 0.55 * ((abs(u) / w) * 2) ** 4)
      const left = x + u
      const sy = y + t + floor(rand() * (h - t - 1))
      const c = rand() < 0.32 ? back : face
      const len = min(3 + floor(rand() * 9), round(w / 2 - u))
      const tall = min(4 + floor(rand() * h * 0.45), bottom - sy)
      r(left, sy, len, tall, c)
      r(left + (side < 0 ? len - 2 : 0), sy, 2, tall - 1, sidewall)
      if (rand() < 0.8) r(left, sy, len - 2, 1, sidewall)
    }
    for (let j = 0; j < w; j += 3) {
      const top = y + floor(h * 0.58 * ((abs(j) / w) * 2 - 1) ** 4)
      const u = ox + j
      const len = round(3 + rand() * 6)
      oval(u, top, len, 3 + round(rand() * 2), face)
      r(u - len + 2, top - 2, 2 + rand() * len, 3, sidewall)
      r(u - len, top - 3, 2 + rand() * len, 1, bright)
      if (rand() > 0.74) {
        const m = round(rand() * h * 0.62)
        line(u, top, u + round(rand() * 4), top + m, face, 2)
        for (let j = 0; j < m; j += 2) r(u + rand() * 3, top + j, 2, 1, sidewall)
      }
    }
    r(ox, bottom - 1, w, 2, back)
    for (let j = 0; j < w / 2; j++) {
      const u = ox + rand() * w,
        sy = bottom + round(rand() * min(9, h * 0.26))
      r(u, sy, 3 + rand() * 8, 1, rand() < 0.67 ? face : pal.waves[2])
      if (j % 4 === 1) r(u, sy - 1, 5, 1, pal.waves[0])
    }
  }
  function bush(b, x, y, n, rand, pal) {
    const { r, oval, pt } = b
    const [a, c, d, e] = pal.trees
    oval(x, y, n, max(1, round(n * 0.77)), a)
    for (let i = 0; i < n * 3; i++) {
      const u = x + round((rand() - 0.5) * n * 1.6),
        v = y + round((rand() - 0.82) * n * 1.3)
      const m = rand() > 0.46 ? d : c
      r(u, v, 1 + rand() * 4, 2 + rand() * 4, m)
      if (v <= y - n * 0.36) r(u, v, rand() * 3 + 1, 1, e)
      if (i % 8 === 0) pt(u, v + 3, '#ecc869')
    }
  }
  function cottage(b, x, y, w, h, lit = true, mode = 0) {
    const { r, poly, line, pt, glow } = b
    const top = y - h,
      roof = mode === 1 ? teal : tile,
      hi = mode === 1 ? '#4ba0a0' : '#e57244'
    r(x, top, w, h, outline)
    r(x + 1, top + 4, w - 2, h - 6, mode === 2 ? metal : '#b08769')
    r(x + 1, top + 4, w * 0.68, h - 6, mode === 2 ? '#65828b' : '#e5c895')
    r(x + 2, top + 3, 1, h - 5, white)
    r(x + 2, top + 4, w - 3, 3, mode === 2 ? metal : '#a7775a')
    r(x + 1, top + 12, w - 2, 1, '#765056')
    r(x + w - 8, top - 11, 4, 12, edge)
    r(x + w - 8, top - 11, 2, 12, metal)
    r(x + w - 9, top - 11, 6, 2, outline)
    const shape = [x - 3, top + 4, x + 3, top - 6, x + w - 4, top - 6, x + w + 3, top + 4]
    poly(shape, outline)
    poly([x - 1, top + 2, x + 4, top - 5, x + w - 5, top - 5, x + w + 1, top + 2], roof)
    poly([x - 1, top + 2, x + 4, top - 5, x + w - 12, top - 5, x + w - 10, top + 2], hi)
    for (let i = 0; i < w - 11; i += 4) r(x + i + 3, top - 2, 3, 1, roof)
    r(x + 3, top - 6, w - 8, 1, '#ffc77e')
    r(x - 3, top + 2, w + 6, 2, dark)
    r(x + 2, top + 4, w - 5, 1, '#926059')
    for (let j = 4; j < w - 4; j += 8) {
      const sy = top + 7
      r(x + j - 1, sy, 6, 6, outline)
      r(x + j, sy + 1, 4, 4, lit ? reed : steel)
      r(x + j, sy + 1, 2, 3, lit ? '#ffec98' : silver)
      r(x + j + 2, sy, 1, 5, edge)
      r(x + j - 2, sy + 5, 8, 1, metal)
      if (lit) glow(x + j, sy + 2, 7, '#ffc251', 0.38)
    }
    if (h >= 20) {
      r(x + 4, y - 10, 6, 10, dark)
      r(x + 5, y - 9, 4, 7, copper)
      pt(x + 8, y - 5, white)
    }
  }
  function lighthouse(b, x, y, lit = true) {
    const { r, poly, oval, line, pt, glow } = b
    const t = y - 69
    r(x - 15, y - 3, 31, 4, night)
    r(x - 14, y - 3, 29, 1, silver)
    for (let i = 0; i < 49; i++) {
      const w = 7 + floor((i / 49) ** 1.5 * 6)
      const stripe = (i >= 9 && i < 19) || (i >= 34 && i < 42)
      r(x - w - 1, t + 18 + i, 2 * w + 2, 1, edge)
      r(x - w, t + 18 + i, 2 * w, 1, stripe ? '#9e3d40' : '#8f9899')
      r(x - w, t + 18 + i, round(w * 1.38), 1, stripe ? '#df5e38' : '#efd3a6')
      r(x - w, t + 18 + i, round(w * 0.5), 1, stripe ? '#f69852' : '#fff1c8')
    }
    r(x - 10, y - 4, 20, 1, edge)
    r(x - 7, y - 12, 7, 10, shadow)
    r(x - 6, y - 11, 5, 8, copper)
    pt(x - 3, y - 7, ivory)
    for (const y of [23, 43]) {
      r(x - 2, t + y, 4, 5, outline)
      r(x - 1, t + y + 1, 1, 3, lit ? beam : steel)
      r(x - 3, t + y + 4, 6, 1, metal)
    }
    r(x - 10, t + 18, 20, 2, '#784445')
    r(x - 8, t + 4, 16, 12, night)
    r(x - 7, t + 6, 14, 7, lit ? '#ffad4d' : metal)
    r(x - 6, t + 6, 9, 7, lit ? '#ffe29b' : '#557884')
    r(x - 4, t + 6, 4, 6, lit ? ivory : '#91aba8')
    for (const dx of [-6, -3, 3, 5]) r(x + dx, t + 5, 1, 9, edge)
    r(x - 12, t + 15, 24, 3, dark)
    r(x - 12, t + 15, 24, 1, steel)
    r(x - 12, t + 11, 24, 1, dark)
    for (let j = -12; j <= 11; j += 4) r(x + j, t + 11, 1, 5, dark)
    poly([x - 10, t + 5, x - 8, t + 1, x, t - 7, x + 8, t + 1, x + 10, t + 5], dark)
    poly([x - 8, t + 3, x - 7, t + 1, x, t - 5, x + 7, t + 1, x + 8, t + 3], tile)
    poly([x - 8, t + 3, x - 7, t + 1, x, t - 5, x + 1, t + 3], orange)
    line(x - 8, t + 2, x - 1, t - 4, beam)
    r(x - 10, t + 3, 20, 2, night)
    r(x - 1, t - 15, 2, 11, dark)
    pt(x, t - 15, ivory)
    if (lit) glow(x, t + 9, 15, '#ffbe54', 0.6)
  }
  function beacon(b, x, y, t, lit = true) {
    const { line, r, poly, glow, alpha, c } = b
    const a = ((t - 30) * PI) / 94
    if (lit) {
      const k = cos(a),
        length = round(min(122, b.w * 0.3) * sin(a))
      if (abs(length) > 3) {
        const g = c.createLinearGradient(x, y, x + length, y)
        g.addColorStop(0, '#fffacc')
        g.addColorStop(0.4, '#ffe69d92')
        g.addColorStop(1, '#ffd98400')
        alpha(0.58 + 0.36 * k, () =>
          poly([x, y - 2, x + length, y - 14 - k * 3, x + length, y + 17 + k * 3, x, y + 2], g)
        )
      }
      r(x - 1 + sin(a) * 4, y - 2, 2, 4, ivory)
      glow(x, y, 19, '#ffdb7b', 0.36 + 0.6 * max(0, k) ** 16)
    } else {
      r(x - 1, y, 2, 2, '#446673')
      if (t % 110 < 5) r(x - 1, y, 2, 1, '#bc9565')
    }
    for (let j = 0; j < 12; j++) {
      const sy = y - 23 + round(sin(t * 0.41 - j * 0.52)) + (j > 9 ? 1 : 0)
      r(x + 1 + j, sy, 1, 4, j < 4 ? red : '#a6403d')
      r(x + 1 + j, sy, 1, 1, cider)
    }
  }
  function trawler(b, x, y, d = 1, lit = true) {
    const { line, r, poly, pt } = b
    poly([x - 20, y - 7, x + 21, y - 7, x + 15, y, x - 14, y], dark)
    r(x - 18, y - 5, 34, 2, red)
    r(x - 20, y - 7, 40, 1, white)
    r(x - 7, y - 13, 15, 6, edge)
    r(x - 6, y - 12, 13, 5, rope)
    r(x - 1, y - 17, 8, 5, shadow)
    r(x - 1, y - 16, 7, 3, ivory)
    for (const a of [-5, -1, 3]) r(x + a, y - 11, 3, 3, lit ? beam : metal)
    r(x - 2, y - 18, 10, 2, night)
    r(x - 6, y - 26, 1, 14, dark)
    r(x - 8, y - 23, 6, 1, edge)
    r(x - 6, y - 27, 1, 1, lit ? beam : red)
    line(x - 15, y - 8, x - 6, y - 24, shadow)
    line(x + 16, y - 7, x - 5, y - 22, shadow)
    r(x + 12, y - 10, 4, 3, metal)
    r(x - 15, y - 1, 28, 1, shadow)
    r(x - 19, y, 13, 1, surf)
    r(x + 6, y, 15, 1, white)
  }
  function gulls(b, t, x, y, scale = 1, shade = shadow) {
    for (const [i, j, p] of [
      [0, 0, 1],
      [13, -7, 6],
      [20, 2, 11],
      [-11, -4, 8],
    ]) {
      const u = x + round(i * scale + sin((t + p) * 0.018) * 15),
        v = y + round(j * scale + sin(t * 0.072 + p) * 2)
      const d = round(sin((t + p) * 0.39))
      b.r(u - 2, v, 2, 1, shade)
      b.r(u, v + 1, 1, 1, shade)
      b.r(u + 1, v, 2, 1, shade)
      if (d) {
        b.pt(u + 3, v + d, shade)
        b.pt(u - 3, v + d, shade)
      }
    }
  }
  return { lamp, wire, platform, dock, crate, rocks, bush, cottage, lighthouse, beacon, trawler, gulls }
})()
;
// apparatus.js
'use strict'
// 24px instrument badges share the chapter palette and can be printed at any size.
function paintApparatus(i, kit) {
  const {
    ink,
    shade,
    steel,
    silver,
    glass,
    ivory,
    light,
    lemon,
    gold,
    ochre,
    coral,
    scarlet,
    peach,
    teal,
    jade,
    mint,
    lime,
    fern,
    leaf,
    sky,
    blue,
    ocean,
    cyan,
    violet,
    lilac,
    plum,
    dot,
    rect,
    line,
    stroke,
    oval,
    ring,
    box,
    ball,
    bolt,
    arrow,
    molecule,
    beaker,
    bottle,
  } = kit
  function cart(x, y, c, d) {
    box(x, y, 10, 6, c, d)
    for (const dx of [2, 7]) ring(x + dx, y + 6, 2, ink, silver)
  }
  function strip(x, y, w) {
    box(x, y, w, 6, ivory, gold)
    for (let a = 2; a < w - 1; a += 2) rect(x + a, y, 1, a % 4 ? 2 : 3, ink)
  }
  function meter(x, y) {
    box(x, y, 14, 11, ivory, steel)
    for (let v = 0; v < 5; v++) dot(x + 3 + 2 * v, y + (v === 0 || v === 4 ? 4 : 3), shade)
    line(x + 7, y + 8, x + 10, y + 4, coral)
    rect(x + 5, y + 7, 4, 2)
    for (const v of [2, 10]) rect(x + v, y + 11, 2, 2)
  }
  function tube(x, y, col, c, vol = 7) {
    box(x, y, 7, 16, glass, silver)
    rect(x + 1, y + 15 - vol, 5, vol, col)
    rect(x + 5, y + 15 - vol, 1, vol, c)
    rect(x + 1, y + 14, 5, 1, c)
    rect(x - 1, y, 9, 2)
    rect(x + 1, y, 5, 1, silver)
    rect(x + 2, y + 2, 1, 10, light)
    rect(x, y + 15, 7, 1, null)
    rect(x + 1, y + 15, 5, 1)
    rect(x + 2, y + 15, 3, 1, c)
    rect(x + 2, y + 16, 3, 1)
  }
  function bubbles(x, y, col) {
    ring(x, y, 1, col, light)
    ring(x + 3, y - 4, 1, col, light)
    dot(x - 1, y - 6, ink)
  }
  switch (i) {
    case 0:
      box(1, 6, 8, 8, teal, jade)
      box(12, 6, 10, 8, gold, ochre)
      box(2, 12, 20, 7, ivory, silver)
      for (const k of [4, 6, 9, 13, 19]) dot(k, 15, k === 9 ? coral : ink)
      for (const k of [4, 15]) rect(k, 7, 2, 2, lemon)
      rect(1, 19, 22, 1)
      break
    case 1:
      box(3, 2, 17, 4, silver, steel)
      rect(5, 5, 2, 15)
      rect(6, 6, 1, 13, silver)
      for (let j = 0; j < 4; j++) stroke([13, 5 + 2 * j, 11, 6 + 2 * j, 15, 6 + 2 * j, 14, 7 + 2 * j], shade)
      box(9, 14, 9, 6, gold, ochre)
      rect(2, 20, 20, 2)
      rect(13, 13, 1, 2)
      break
    case 2:
      stroke([3, 11, 10, 4, 20, 11, 10, 19, 3, 11], steel)
      arrow(3, 11, 10, 4, blue)
      arrow(3, 11, 10, 19, jade)
      arrow(3, 11, 21, 11, coral)
      ball(4, 11, 3, lemon, gold)
      dot(20, 11, ink)
      break
    case 3:
      rect(1, 18, 22, 2)
      cart(4, 9, mint, teal)
      arrow(13, 8, 22, 8, coral)
      for (let j = 0; j < 2; j++) rect(2 + j, 6 - j * 2, 6 - j * 2, 1, steel)
      break
    case 4:
      box(9, 2, 7, 19, ivory, silver)
      for (const y of [4, 6, 9, 13, 18]) dot(12, y)
      box(6, 15, 13, 7, gold, ochre)
      arrow(5, 4, 5, 12, teal)
      rect(10, 17, 5, 2, ink)
      break
    case 5:
      box(1, 9, 9, 12, steel, shade)
      box(3, 13, 5, 8, glass, sky)
      ball(6, 6, 3, peach, coral)
      for (const [x, y] of [
        [11, 6],
        [14, 7],
        [16, 9],
        [18, 12],
        [19, 15],
      ])
        dot(x, y, teal)
      ball(20, 19, 2, gold, coral)
      rect(14, 21, 9, 1, ink)
      break
    case 6:
      oval(12, 13, 10, 7)
      oval(12, 13, 9, 6, steel)
      oval(12, 12, 9, 6, silver)
      oval(12, 12, 7, 4, ivory)
      line(12, 12, 19, 11)
      ball(12, 12, 2, teal, jade)
      ball(19, 10, 3, gold, coral)
      arrow(5, 7, 13, 5, blue)
      break
    case 7:
      rect(7, 3, 11, 16)
      rect(8, 4, 9, 12, sky)
      rect(15, 4, 2, 14, blue)
      rect(10, 19, 1, 4)
      rect(15, 19, 1, 3)
      oval(12, 4, 5, 2, ink)
      oval(12, 4, 4, 1, silver)
      rect(8, 6, 1, 10, glass)
      rect(9, 10, 6, 1)
      rect(11, 8, 1, 5)
      rect(5, 5, 1, 8, coral)
      break
    case 8:
      strip(2, 6, 20)
      rect(3, 3, 2, 15)
      rect(5, 12, 2, 4)
      rect(4, 16, 2, 3)
      box(10, 4, 7, 10, silver, steel)
      rect(10, 14, 3, 4)
      rect(9, 15, 1, 4)
      rect(13, 5, 2, 6, light)
      ball(7, 19, 2, mint, jade)
      break
    case 9:
      box(2, 8, 20, 9, coral, scarlet)
      for (let j = 3; j < 22; j += 2) rect(j, 9, 1, 7, gold)
      for (const x of [3, 17]) box(x, 5, 4, 15, silver, steel)
      rect(6, 19, 14, 1)
      dot(15, 5, blue)
      break
    case 10:
      box(4, 1, 16, 21, teal, shade)
      meter(5, 2)
      ring(12, 17, 3, ink, silver)
      line(11, 18, 13, 16)
      dot(6, 19, coral)
      dot(17, 19)
      break
    case 11:
      for (const x of [2, 10]) {
        box(x, 5, 7, 14, teal, jade)
        box(x, 4, 7, 6, gold, ochre)
        rect(x + 2, 2, 3, 2)
        rect(x + 2, 11, 1, 5, glass)
      }
      box(12, 10, 10, 12, ivory, silver)
      bolt(16, 14, coral)
      break
    case 12:
      cart(1, 9, gold, ochre)
      cart(13, 9, sky, ocean)
      rect(1, 18, 22, 2)
      for (const x of [8, 12, 16]) line(x, 3, 12 + (x - 12) / 2, 7, coral)
      break
    case 13:
      box(2, 2, 20, 4, silver, steel)
      line(11, 5, 17, 17)
      for (let y = 7; y < 19; y += 2) dot(11, y, steel)
      ball(17, 17, 4, gold, coral)
      arrow(3, 16, 10, 20, jade)
      break
    case 14:
      box(3, 7, 18, 10, sky, cyan)
      line(4, 2, 10, 8, coral, 2)
      line(10, 8, 13, 15, scarlet, 2)
      line(13, 15, 19, 21, coral, 2)
      for (let y = 3; y <= 14; y += 2) dot(10, y, shade)
      line(17, 9, 15, 11, light)
      break
    case 15:
      box(1, 5, 22, 13, shade, ink)
      for (let x = 4; x < 22; x += 4) {
        rect(x, 6, 2, 11, scarlet)
        rect(x, 6, 1, 11, peach)
      }
      strip(2, 15, 20)
      break
    case 16:
      box(2, 8, 16, 8, blue, ocean)
      box(10, 8, 8, 8, coral, scarlet)
      for (let x = 14; x <= 20; x += 3) {
        oval(x, 12, 2, 8, ink)
        oval(x, 12, 1, 7, gold)
      }
      arrow(3, 5, 10, 5, teal)
      break
    case 17:
      box(4, 3, 16, 18, steel, shade)
      box(8, 6, 8, 12, null, silver, null)
      for (let j = 0; j < 5; j++) {
        box(2, 5 + 3 * j, 7, 4, peach, coral)
        if (j !== 0 && j !== 4) box(15, 5 + 3 * j, 7, 4, gold, ochre)
      }
      break
    case 18:
      ring(12, 12, 8, ink, lemon)
      stroke([7, 12, 9, 9, 11, 15, 13, 9, 15, 15, 17, 12], scarlet)
      arrow(1, 1, 7, 7, teal)
      arrow(6, 0, 11, 5, teal)
      rect(9, 20, 1, 3)
      rect(15, 20, 1, 3)
      break
    case 19:
      box(2, 5, 20, 17, sky, cyan)
      oval(12, 14, 8, 6, mint)
      oval(10, 12, 6, 5, lime)
      for (let x = 6; x < 22; x += 4) rect(x, 6, 1, 15, jade)
      for (let y = 9; y < 21; y += 4) rect(3, y, 18, 1, jade)
      ball(14, 4, 2, gold, ochre)
      break
    case 20:
      box(5, 7, 17, 11, sky, blue)
      box(1, 11, 11, 3, silver, steel)
      rect(1, 8, 2, 9)
      rect(11, 8, 2, 9)
      for (let x = 14; x < 21; x += 2) rect(x, 8, 1, 2)
      rect(22, 11, 2, 3)
      dot(16, 15, light)
      dot(19, 13, blue)
      break
    case 21:
      oval(12, 15, 8, 7, ink)
      oval(12, 15, 7, 6, glass)
      rect(10, 2, 5, 11)
      rect(11, 2, 3, 11, glass)
      for (let a = 0; a < 8; a++)
        rect(
          12 - Math.round(Math.sqrt(44 - a * a * 0.65)),
          12 + a,
          2 * Math.round(Math.sqrt(44 - a * a * 0.65)) + 1,
          1,
          a < 5 ? sky : cyan
        )
      box(9, 1, 7, 4, steel, silver)
      rect(9, 7, 7, 1, coral)
      line(8, 11, 7, 15, light)
      rect(7, 21, 11, 1, ink)
      break
    case 22:
      tube(3, 4, mint, jade, 9)
      tube(14, 4, coral, scarlet, 9)
      line(16, 2, 20, 2, violet, 2)
      dot(18, 7, scarlet)
      break
    case 23:
      tube(8, 4, sky, cyan, 9)
      for (let j = 0; j < 5; j++) rect(9 + j, 17 - (j % 3), 1, 2 + (j % 3), ivory)
      for (const [x, y] of [
        [4, 12],
        [18, 7],
        [20, 12],
        [6, 16],
      ])
        ball(x, y, 2, lemon, gold)
      break
    case 24:
      beaker(6, 13, 12, 9, sky, cyan)
      for (let n = 0; n < 7; n++) {
        rect(3 + n, 3 + n, 18 - 2 * n, 1)
        rect(5 + n, 3 + n, 14 - 2 * n, 1, n > 3 ? sky : ivory)
      }
      rect(10, 9, 4, 6)
      rect(11, 9, 2, 7, sky)
      rect(2, 2, 20, 2)
      rect(4, 3, 16, 1, silver)
      dot(12, 17, blue)
      break
    case 25:
      beaker(2, 9, 9, 12, lime, mint)
      beaker(13, 9, 9, 12, sky, blue)
      bubbles(6, 8, blue)
      bubbles(17, 12, jade)
      rect(4, 18, 5, 1, steel)
      rect(15, 18, 5, 1, steel)
      break
    case 26:
      tube(2, 5, sky, blue, 6)
      stroke([5, 6, 5, 2, 17, 2, 17, 6], ink, 2)
      box(13, 5, 8, 15, glass, silver)
      rect(14, 12, 6, 7, cyan)
      for (let j = 0; j < 4; j++) rect(17, 7 + 3 * j, 4, 1, shade)
      bubbles(6, 14, teal)
      break
    case 27:
      beaker(3, 10, 18, 12, sky, blue)
      stroke([6, 8, 6, 3, 18, 3, 18, 8])
      box(4, 7, 4, 11, silver, steel)
      box(16, 7, 4, 11, peach, coral)
      ball(12, 4, 3, gold, ochre)
      rect(11, 13, 3, 1, ocean)
      break
    case 28:
      molecule(
        [
          [7, 11, 4, teal, jade],
          [16, 13, 4, teal, jade],
          [4, 5, 2, ivory, silver],
          [12, 4, 2, ivory, silver],
          [19, 6, 2, ivory, silver],
          [20, 19, 2, ivory, silver],
          [4, 18, 2, ivory, silver],
          [12, 20, 2, ivory, silver],
        ],
        [
          [0, 1],
          [0, 2],
          [0, 3],
          [1, 4],
          [1, 5],
          [0, 6],
          [1, 7],
        ]
      )
      break
    case 29:
      tube(2, 5, glass, silver, 8)
      tube(14, 5, sky, blue, 8)
      bubbles(19, 13, jade)
      box(5, 14, 14, 5, gold, ochre)
      dot(11, 15, ink)
      dot(13, 15, ink)
      break
    case 30:
      beaker(2, 10, 20, 12, blue, ocean)
      stroke([6, 10, 6, 4, 17, 4, 17, 11])
      box(9, 1, 6, 6, gold, coral)
      box(4, 8, 4, 11, peach, scarlet)
      ring(17, 14, 4, ink, gold, 2)
      ring(17, 14, 2, peach, blue)
      rect(17, 8, 2, 3)
      dot(16, 11, ivory)
      break
    case 31:
      box(3, 6, 18, 15, sky, blue)
      box(8, 6, 8, 15, glass, silver)
      arrow(0, 3, 6, 3, teal)
      arrow(23, 3, 17, 3, coral)
      rect(4, 2, 2, 6, teal)
      rect(18, 2, 2, 6, coral)
      bolt(12, 13, gold)
      dot(12, 11, ivory)
      break
    case 32:
      tube(2, 5, coral, scarlet, 8)
      tube(15, 5, peach, coral, 8)
      arrow(7, 2, 16, 2, teal)
      arrow(16, 5, 9, 5, teal)
      break
    case 33:
      box(2, 20, 19, 3, steel, shade)
      rect(4, 2, 2, 18)
      rect(5, 7, 10, 2)
      box(10, 1, 5, 10, sky, blue)
      rect(9, 10, 8, 2)
      rect(12, 12, 1, 2)
      dot(12, 15, blue)
      for (let k = 0; k < 3; k++) rect(11, 3 + k * 2, 2, 1, shade)
      stroke([10, 13, 10, 15, 7, 19, 17, 19, 14, 15, 14, 13])
      rect(9, 17, 7, 2, peach)
      rect(10, 17, 4, 1, ivory)
      break
    case 34:
      box(2, 5, 20, 16, ivory, silver)
      for (let x = 0; x < 6; x++) rect(3 + x * 3, 14, 3, 5, [coral, gold, leaf, teal, blue, violet][x])
      box(9, 1, 6, 15, ivory, gold)
      rect(10, 9, 4, 6, blue)
      rect(10, 10, 2, 4, cyan)
      break
    case 35:
      tube(5, 5, blue, ocean, 10)
      tube(13, 5, violet, plum, 12)
      bubbles(8, 9, teal)
      rect(6, 16, 5, 4, sky)
      dot(16, 15, lilac)
      break
    case 36:
      stroke([6, 11, 6, 3, 18, 3, 18, 9], ink, 2)
      rect(5, 7, 4, 8)
      rect(6, 8, 2, 6, sky)
      for (let j = 0; j < 6; j++) {
        rect(4 - j / 2, 14 + j, 6 + j, 1)
        rect(5 - j / 2, 14 + j, 4 + j, 1, j > 1 ? gold : glass)
      }
      rect(2, 20, 10, 1)
      beaker(15, 13, 7, 8, sky, blue)
      rect(16, 15, 5, 2, lemon)
      dot(19, 11, gold)
      break
    case 37:
      tube(7, 2, sky, cyan, 7)
      for (let j = 0; j < 5; j++) rect(8 + j, 15 - (j % 2), 1, 3, scarlet)
      stroke([2, 20, 10, 20, 13, 21, 21, 21], shade)
      for (const x of [5, 11, 17]) rect(x, 19, 2, 3, x === 11 ? coral : gold)
      break
    case 38:
      tube(2, 5, violet, plum, 9)
      tube(15, 5, peach, scarlet, 6)
      stroke([5, 6, 5, 3, 18, 3, 18, 6])
      ball(12, 3, 2, lemon, gold)
      rect(16, 17, 5, 3, scarlet)
      dot(17, 15, coral)
      break
  }
}
;
// coast.js
// The two disciplines share a shoreline. Draw on an integer grid, then scale with nearest-neighbour pixels.
function drawCoast(canvas, chemistry = false) {
  const target = canvas.getContext('2d', { alpha: false }),
    w = 560,
    h = 154
  canvas.width = w
  canvas.height = h
  function layer() {
    const el = document.createElement('canvas')
    el.width = w
    el.height = h
    return el
  }
  const season = shoreSeason(),
    palette = shoreSeasons[season],
    night = season === 'night',
    snow = season === 'christmas',
    spring = season === 'spring'
  const flags = portFlags()
  const light = flags[2]
  const sky = layer(),
    floating = layer(),
    horizon = layer(),
    headland = layer(),
    foreground = layer()
  let ctx = sky.getContext('2d')
  let n = 5908
  const r = (m) => Math.floor(((n = (1664525 * n + 1013904223) >>> 0) / 4294967296) * m)
  const rect = (x, y, a, b, c) => {
    ctx.fillStyle = c
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(a), Math.round(b))
  }
  const line = (x, y, x1, y1, c, k = 1) => {
    let d = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x), Math.abs(y1 - y))))
    for (let i = 0; i <= d; i++) rect(x + ((x1 - x) * i) / d, y + ((y1 - y) * i) / d, k, k, c)
  }
  const disc = (x, y, z, c) => {
    for (let j = -z; j <= z; j++) {
      let a = Math.round(Math.sqrt(z * z - j * j))
      rect(x - a, y + j, a * 2 + 1, 1, c)
    }
  }
  const poly = (pts, c) => {
    let ys = pts.map((p) => p[1])
    for (let y = Math.min(...ys); y < Math.max(...ys); y++) {
      let a = []
      pts.forEach(([x1, y1], i) => {
        let [x2, y2] = pts[(i + 1) % pts.length]
        if ((y1 <= y && y < y2) || (y2 <= y && y < y1))
          a.push(Math.round(x1 + ((y - y1) * (x2 - x1)) / (y2 - y1)))
      })
      a.sort((x, y) => x - y)
      for (let k = 0; k + 1 < a.length; k += 2) rect(a[k], y, a[k + 1] - a[k], 1, c)
    }
  }
  const navy = '#203e49',
    pine = '#215557',
    green = '#37775f',
    lime = '#c1cd75',
    deep = '#2c605d',
    sun = '#fff5cd',
    paper = '#fff7df',
    red = '#cf5637',
    orange = '#fa9151'
  const fill = ctx.createLinearGradient(0, 0, 0, 106)
  const skyStops = season === 'island' && chemistry ? ['#94b9d5', '#ffd4a7', '#fff2d3'] : palette.sky
  for (const [i, pos] of [0, 0.65, 1].entries()) fill.addColorStop(pos, skyStops[i])
  rect(0, 0, w, h, fill)
  function cloud(x, y, width) {
    let count = width / 4
    for (let i = 0; i < count; i++) {
      let p = i / count,
        z =
          Math.round(
            (Math.max(
              0,
              Math.sin(p * Math.PI) + 0.33 * Math.sin(4 * p * Math.PI) + 0.12 * Math.sin(11 * p * Math.PI)
            ) *
              width) /
              9
          ) + r(2)
      rect(x + i * 4, y - z, 4, z + 1, '#faf6e2')
      if (i % 3 !== 0) rect(x + i * 4, y, 5, r(2) + 1, '#f6eede')
    }
    rect(x - 11, y + 3, 24, 1, paper)
    rect(x + width - 16, y + 3, 32, 1, paper)
  }
  ctx = floating.getContext('2d')
  cloud(253, 51, 73)
  cloud(335, 70, 47)
  cloud(458, 57, 103)
  cloud(522, 24, 51)
  cloud(216, 84, 66)
  ctx = sky.getContext('2d')
  const halo = ctx.createRadialGradient(358, 43, 15, 358, 43, 65)
  halo.addColorStop(0, '#ffea9866')
  halo.addColorStop(1, '#ffe1b100')
  rect(282, 0, 160, 109, halo)
  if (!night) {
    disc(359, 43, 15, '#fff1bb')
    disc(359, 43, 13, '#fff4ce')
  }
  if (night) {
    for (let dy = -14; dy <= 14; dy++)
      for (let dx = -14; dx <= 14; dx++) {
        if (dx * dx + dy * dy > 196 || (dx - 6) ** 2 + (dy + 5) ** 2 < 183) continue
        rect(359 + dx, 43 + dy, 1, 1, '#fff4ce')
      }
    for (let i = 0; i < 72; i++) {
      const x = 244 + ((i * i * 13 + 17 * i) % 314),
        y = 3 + ((i * 31) % 65)
      if (Math.abs(x - 359) < 19 && Math.abs(y - 43) < 19) continue
      rect(x, y, 1, 1, i % 2 ? '#eddfb4' : '#b5dcf1')
      if (!(i % 11)) {
        rect(x - 1, y, 3, 1, '#fff4da')
        rect(x, y - 1, 1, 3, '#fff4da')
      }
    }
  } else rect(337, 51, 34, 1, paper)
  ctx = horizon.getContext('2d')
  for (let j = 0; j < 3; j++) {
    for (let x = 146; x < 560; x++) {
      let d = Math.sin(x * 0.061 + j * 2.1) * 7 + Math.sin(x * 0.122 + j) * 2.6 + Math.sin(x * 0.37 + j) * 1.1
      let t =
        99 +
        j * 6 -
        Math.max(0, 1 - Math.abs(x - [309, 271, 423][j]) / 59) * 20 -
        Math.max(0, 1 - Math.abs(x - [488, 523, 545][j]) / 62) * 32 +
        d
      let y = Math.min(108, Math.round(t / 2) * 2)
      if (y < 106)
        rect(
          x,
          y,
          1,
          107 - y,
          (chemistry ? ['#debba8', '#bd9f98', '#849598'] : ['#abcdd0', '#83b4bb', '#6e9fa6'])[j]
        )
      if (j == 1 && r(3) == 0) rect(x, y - r(3), 1, 4, chemistry ? '#bd9f98' : '#83b4bb')
    }
  }
  for (let x = 0; x < 560; x++)
    for (let y = 106; y < 154; y += 3) {
      rect(
        x,
        y,
        1,
        3,
        ['#81c5c0', '#7fc5be', '#6ebcb9', '#66b9b5', '#62b6b3', '#57adac', '#4aa5a3', '#479fa0'][
          Math.floor((y - 106) / 6)
        ]
      )
    }
  rect(0, 106, 560, 1, paper)
  for (let i = 0; i < 600; i++) {
    let x = r(560),
      y = 107 + r(48)
    rect(
      x,
      y,
      1 + r(10),
      1,
      Math.abs(x - 360) < 4 + r(17) ? sun : ['#d6ead0', '#83c9be', '#88c8c6', '#529fa4'][r(4)]
    )
  }
  function boat(x, y, s) {
    line(x, y, x, y - 12 * s, navy)
    poly(
      [
        [x - 1, y - 12 * s],
        [x - 1, y - 2],
        [x - 6 * s, y - 2],
      ],
      paper
    )
    poly(
      [
        [x + 2, y - 8 * s],
        [x + 2, y - 2],
        [x + 5 * s, y - 2],
      ],
      sun
    )
    rect(x - 6 * s, y, 13 * s, 1, navy)
    rect(x - 4 * s, y + 1, 8 * s, 1, deep)
    rect(x - 2, y + 3, 10, 1, paper)
  }
  ctx = headland.getContext('2d')
  function tree(x, y, s, c1, c2) {
    rect(x - 1, y - s, 2, s, navy)
    for (let k = 0; k < 5; k++) {
      let b = Math.round(s * (0.38 + k * 0.13))
      for (let j = 0; j < Math.round(s * 0.32); j += 2) {
        let z = 1 + Math.floor(j * 0.47) + r(2)
        rect(x - z, y - s + b + j - Math.floor(s * 0.32), z * 2 + 1, 2, c1)
        rect(x - z, y - s + b + j - Math.floor(s * 0.32), Math.floor(z * 0.76), 1, c2)
      }
    }
  }
  poly(
    [
      [173, 155],
      [239, 138],
      [263, 144],
      [276, 148],
      [296, 150],
      [308, 155],
    ],
    '#5c928c'
  )
  for (let x = 197; x < 268; x += 3) tree(x, 144 + r(12), 8 + r(13), '#588780', '#92b5a3')
  const cliff = [
    [366, 153],
    [377, 144],
    [387, 143],
    [387, 134],
    [398, 131],
    [402, 115],
    [410, 113],
    [412, 102],
    [424, 102],
    [432, 95],
    [462, 95],
    [519, 81],
    [560, 87],
    [560, 155],
    [366, 155],
  ]
  poly(cliff, '#456166')
  for (let i = 0; i < 150; i++) {
    let x = 384 + r(178),
      y = Math.max(93, 146 - (x - 382) * 0.84) + r(46)
    let a = 2 + r(10),
      b = 5 + r(22)
    rect(x, y, a, b, ['#35585c', '#718078', '#586962', '#294f58', '#948a75'][r(5)])
    rect(x, y, a, 2, '#b1a17b')
  }
  for (let i = 0; i < 75; i++) {
    let x = 387 + r(173),
      y = Math.max(94, 141 - (x - 386) * 0.96) - r(5)
    rect(x, y, 7 + r(10), 6 + r(5), ['#719355', '#719251', '#82a35c', deep][r(4)])
    rect(x, y, 9, 2, lime)
  }
  for (let i = 0; i < 13; i++) tree(493 + r(70), 92 + r(9), 21 + r(34), pine, '#558760')
  for (let i = 0; i < 6; i++) tree(410 + r(25), 108 - r(6), 12 + r(18), green, '#82a157')
  function house(x, y, z) {
    rect(x, y - 11, z, 12, paper)
    rect(x + z - 7, y - 11, 7, 12, '#94afa6')
    rect(x + 4, y - 6, 4, 7, navy)
    rect(x + 12, y - 8, 4, 4, pine)
    rect(x + z - 6, y - 6, 3, 4, navy)
    rect(x + z - 9, y - 21, 3, 8, navy)
    poly(
      [
        [x - 3, y - 11],
        [x + 3, y - 17],
        [x + z - 4, y - 17],
        [x + z + 3, y - 11],
      ],
      red
    )
    rect(x + 3, y - 17, z - 6, 1, orange)
    rect(x - 3, y - 11, z + 6, 2, '#774c3c')
  }
  house(474, 95, 29)
  house(497, 100, 23)
  if (!chemistry) {
    const x = 456
    rect(x - 16, 95, 35, 5, navy)
    for (let i = 0; i < 60; i++) {
      let a = 8 + Math.floor(i * 0.1),
        stripe = (i >= 13 && i < 23) || (i >= 39 && i < 49)
      rect(x - a, 36 + i, a * 2, 1, stripe ? red : paper)
      rect(x + 4, 36 + i, a - 4, 1, stripe ? '#a33f32' : '#a1b6ac')
      rect(x - a, 36 + i, 3, 1, stripe ? orange : sun)
    }
    for (let y of [41, 65, 87]) {
      rect(x - 3, y, 4, 6, navy)
      rect(x - 4, y + 6, 6, 1, '#86948c')
    }
    rect(x - 9, 21, 18, 15, navy)
    rect(x - 7, 23, 14, 10, '#ffb959')
    rect(x - 5, 24, 6, 9, sun)
    for (let a of [-4, 3]) rect(x + a, 22, 1, 11, navy)
    rect(x - 14, 34, 28, 3, navy)
    rect(x - 13, 29, 26, 1, navy)
    for (let i = -13; i <= 13; i += 4) rect(x + i, 29, 1, 6, navy)
    poly(
      [
        [x - 11, 21],
        [x, 11],
        [x + 11, 21],
      ],
      red
    )
    line(x - 9, 20, x, 12, orange)
    rect(x - 11, 20, 22, 2, navy)
    rect(x, 5, 1, 9, navy)
  } else {
    rect(429, 54, 49, 44, navy)
    rect(431, 55, 44, 42, paper)
    rect(460, 55, 16, 42, '#a3bcb3')
    disc(453, 58, 25, navy)
    disc(453, 58, 23, '#5a8788')
    disc(449, 57, 20, '#98b8b1')
    disc(447, 56, 17, paper)
    for (let x of [447, 451]) line(x, 34, x - 7, 57, navy, 3)
    rect(427, 56, 52, 4, navy)
    rect(431, 61, 42, 2, red)
    for (let x = 435; x < 471; x += 8) rect(x, 69, 4, 14, navy)
    rect(435, 90, 40, 8, pine)
    rect(444, 87, 10, 11, navy)
    line(449, 50, 418, 23, navy, 7)
    line(449, 50, 418, 23, '#557073', 4)
    line(414, 26, 423, 17, navy, 4)
  }
  for (let x = 414; x < 520; x += 7) {
    let y = x < 444 ? 103 : 100
    rect(x, y - 5, 1, 6, navy)
    rect(x, y - 4, 7, 1, deep)
  }
  for (let i = 0; i < 60; i++) {
    let x = 397 + r(170),
      y = Math.max(98, 139 - (x - 390) * 0.69) + r(9)
    rect(x, y, 3 + r(9), 4 + r(5), [green, pine, '#578948', '#739944'][r(4)])
  }
  // Light on the ridge and a wooden stair to the landing stage.
  for (let i = 0; i < 31; i++) {
    let x = 418 + r(80),
      y = 102 + r(7)
    rect(x, y, 1, 2, deep)
    rect(x - 1, y - 1, 2, 1, [sun, orange, paper, lime][r(4)])
  }
  for (let i = 0; i < 11; i++) {
    const x = 432 - i * 4,
      y = 110 + i * 3
    if (i % 2 === 0) {
      rect(x, y - 4, 1, 7, navy)
      line(x, y - 3, x + 8, y - 9, deep)
    }
    rect(x, y, 10, 3, navy)
    rect(x + 1, y + 1, 9, 2, '#905a3e')
    rect(x, y, 10, 1, '#e8bb71')
  }
  rect(376, 142, 20, 3, navy)
  rect(376, 142, 20, 1, '#f5be73')
  for (const x of [378, 386]) rect(x, 140, 2, 10, navy)
  ctx = foreground.getContext('2d')
  for (let i = 0; i < 17; i++)
    tree(478 + r(90), 163 + r(12), 32 + r(46), [navy, '#1f4648', pine][r(3)], '#447761')
  for (let i = 0; i < 20; i++) {
    let x = 349 + r(128),
      y = 160 - r(10)
    disc(x, y, 3 + r(8), pine)
    rect(x, y - 6, 5, 2, green)
  }
  // Apply tints to the cached layers, once per scene. Keep the silhouette
  // of each tree, the original pixel grid and readable foreground text.
  function tint(cv, color) {
    const c = cv.getContext('2d')
    c.save()
    c.globalCompositeOperation = 'source-atop'
    c.fillStyle = color
    c.fillRect(0, 0, w, h)
    c.restore()
  }
  if (night) {
    tint(floating, '#385b81d9')
    tint(horizon, '#0c2548ae')
    tint(headland, '#11224172')
    tint(foreground, '#091d3c9e')
  } else if (snow) {
    tint(headland, '#96bbe039')
    tint(horizon, '#6c94b045')
  } else if (spring) {
    tint(horizon, '#ca725337')
    tint(headland, '#ff8d4922')
  }
  ctx = headland.getContext('2d')
  if (snow) {
    for (let i = 0; i < 32; i++) rect(415 + i * 4, 101 - ((i * 13) % 3), 4, 2, i % 2 ? '#eef6f8' : '#d2e7f4')
    const x = 521
    rect(x - 1, 77, 3, 24, navy)
    for (let i = 0; i < 5; i++) {
      const y = 54 + i * 8,
        width = 4 + i * 2
      for (let j = 0; j < 7; j++) {
        const a = Math.floor((width * (j + 2)) / 8)
        rect(x - a, y + 2 * j, a * 2 + 1, 2, j < 3 ? '#e6f6ff' : j < 6 ? pine : navy)
      }
      for (let j = 0; j < 3; j++)
        rect(
          x - width + 3 + ((i * 9 + j * 5) % (width * 2 - 3)),
          y + 7 + ((j * 2) % 5),
          2,
          2,
          [red, sun, orange][(j + i) % 3]
        )
    }
    rect(x - 1, 49, 3, 8, '#f6be60')
    rect(x - 3, 51, 7, 3, '#ffda74')
    rect(x, 50, 1, 5, '#fffde1')
  } else if (spring) {
    for (const x of [405, 525]) {
      rect(x, 57, 2, 46, navy)
      rect(x - 6, 56, 14, 2, pine)
      rect(x - 4, 58, 1, 6, navy)
      rect(x - 7, 63, 8, 2, navy)
      rect(x - 9, 65, 12, 11, '#992e2a')
      rect(x - 8, 66, 10, 9, '#e24832')
      rect(x - 6, 66, 2, 9, '#ffa24e')
      rect(x - 3, 66, 2, 9, '#ff6742')
      rect(x - 7, 75, 8, 2, '#f8bc62')
      rect(x - 4, 77, 2, 6, red)
      rect(x - 4, 79, 2, 2, sun)
    }
  }
  if (light >= 1) {
    for (const x of [378, 386]) {
      rect(x, 137, 2, 4, navy)
      rect(x - 1, 135, 4, 2, orange)
      rect(x, 135, 2, 2, sun)
    }
    if (chemistry) {
      for (let i = 0; i < 5; i++) rect(436 + i * 8, 71, 3, 10, sun)
    } else {
      for (const y of [41, 65, 87]) rect(454, y + 1, 2, 4, sun)
    }
  }
  ctx = foreground.getContext('2d')
  const mist = ctx.createLinearGradient(147, 0, 323, 15)
  mist.addColorStop(0, palette.mist)
  mist.addColorStop(0.37, palette.mist + 'e8')
  mist.addColorStop(0.77, palette.mist + '33')
  mist.addColorStop(1, palette.mist + '00')
  rect(0, 0, w, h, mist)

  // A few frames of the same explorer used on the map.
  const walker = dockArt.mini(tripLook(), 20),
    blink = dockArt.mini(tripLook(), 20, true)
  const ripples = Array.from({ length: 82 }, () => [248 + r(190), 108 + r(47), 2 + r(8), r(60)])
  const flock = [
    [319, 36],
    [309, 31],
    [329, 29],
    [392, 60],
    [398, 57],
    [276, 67],
  ]
  ctx = target
  ctx.imageSmoothingEnabled = false
  const lampGlass = ctx.createRadialGradient(456, 27, 1, 456, 27, 21)
  lampGlass.addColorStop(0, '#fffdd5da')
  lampGlass.addColorStop(0.34, '#ffe88082')
  lampGlass.addColorStop(1, '#fff0b700')
  function frame(t) {
    const wave = (a, period, phase = 0) => Math.round(a * Math.sin(phase + (t * Math.PI * 2) / period))
    ctx.drawImage(sky, 0, 0)
    ctx.globalAlpha = night ? 0.4 : 1
    ctx.drawImage(floating, wave(17, 1050), 0)
    ctx.globalAlpha = 1
    ctx.drawImage(horizon, 0, 0)
    ctx.globalAlpha = night ? 0.44 : 1
    for (const [x, y, len, phase] of ripples) {
      const d = (phase + t) % 60
      if (d > 44) continue
      const u = x - Math.floor(d / 7)
      rect(
        u,
        y,
        Math.round(len * Math.sin(d / 14)),
        1,
        Math.abs(u - 360) < 13 ? '#fff9c5' : d > 30 ? '#86d3bd' : '#caebd6'
      )
      if (len > 7 && d > 16 && d < 20) rect(u + 3, y - 1, 1, 3, sun)
    }
    ctx.globalAlpha = 1
    boat(330 + wave(31, 812), 123 + wave(1, 44), 1.2)
    boat(376 - wave(15, 658), 111 + wave(1, 43, 3), 0.7)
    flock.forEach(([x, y], i) => {
      const speed = i < 3 ? 440 : i < 5 ? 310 : 510
      x += wave(i < 3 ? 27 : 18, speed)
      y += wave(3, 144, i * 0.8)
      const flap = wave(1, 14, i)
      rect(x - 2, y, 2, 1, navy)
      rect(x, y + 1, 1, 1, navy)
      rect(x + 1, y, 2, 1, navy)
      if (flap !== 0) {
        rect(x - 3, y + flap, 1, 1, navy)
        rect(x + 3, y + flap, 1, 1, navy)
      }
    })
    // Project a turning lantern into the picture plane. The far pass is
    // dimmer, the near pass lights the lens, and neither moves the tower.
    const angle = (t * Math.PI * 2) / 196 - 1.55
    const facing = Math.cos(angle)
    const size = Math.round([60, 84, 126, 165][light] * Math.sin(angle))
    if (!chemistry) {
      ctx.globalAlpha = (0.64 + 0.36 * facing) * [0.29, 0.64, 0.92, 1][light]
      const glow = ctx.createLinearGradient(456, 28, 456 + (size || 1), 28)
      glow.addColorStop(0, '#fff9b9e0')
      glow.addColorStop(0.45, '#fff7bb96')
      glow.addColorStop(1, '#fff8c500')
      poly(
        [
          [456, 25],
          [456 + size, 13 - Math.round(4 * facing)],
          [456 + size, 42 + Math.round(4 * facing)],
          [456, 31],
        ],
        glow
      )
      ctx.globalAlpha = 1
    }
    for (let i = 0; i < 5; i++) {
      const d = (t + i * 12) % 60
      ctx.globalAlpha = 0.55 * (1 - d / 60)
      const x = 495 + Math.round(d * d * 0.004) + wave(1, 65, i),
        y = 74 - Math.floor(d * 0.36)
      rect(x - 1, y, 3 + Math.floor(d / 12), 2, paper)
      rect(x, y - 1, 2 + Math.floor(d / 14), 1, paper)
    }
    ctx.globalAlpha = 1
    ctx.drawImage(headland, 0, 0)
    if (!chemistry) {
      for (let j = 0; j < 10; j++) {
        const y = 5 + wave(1, 15, -j * 0.52)
        rect(457 + j, y, 1, 4, j < 4 ? red : '#c24432')
        rect(457 + j, y, 1, 1, orange)
      }
      ctx.globalAlpha = (0.23 + 0.77 * Math.max(0, facing) ** 12) * (light ? 1 : 0.45)
      rect(435, 6, 42, 42, lampGlass)
      ctx.globalAlpha = 1
      const lit = 455 + Math.round(5 * Math.sin(angle))
      rect(lit, 24, 2, 5, facing > 0.94 ? '#fffef5' : sun)
    } else {
      for (let i = 0; i < 5; i++) {
        if (light) continue
        const d = (t + 14 * i) % 90
        if (d < 51) rect(436 + i * 8, 71, 3, 10, d < 43 ? '#ffca72' : '#f6a859')
      }
    }
    ctx.save()
    if (flags[2]) {
      rect(368, 135, 2, 8, navy)
      rect(367, 134, 4, 4, orange)
      rect(368, 134, 2, 3, paper)
    }
    ctx.translate(444, 77)
    ctx.scale(-1, 1)
    ctx.drawImage(dockArt.blinks(t, 36) ? blink : walker, 0, 0)
    ctx.restore()
    if (snow)
      for (let j = 0; j < 35; j++) {
        const x = 279 + ((j * 43) % 275) + wave(4, 115, j),
          y = (j * 29 + Math.floor(t / (2 + (j % 2)))) % 150
        rect(x, y, 1 + (j % 2), 1 + (j % 2), paper)
      }
    if (spring)
      for (let j = 0; j < 10; j++) {
        const x = 299 + ((j * 57) % 241) + wave(6, 138, j),
          y = 22 + ((j * 23) % 76) + wave(3, 130, j)
        if ((x - 359) ** 2 + (y - 43) ** 2 < 360) continue
        rect(x, y, 3, 3, '#d75435')
        rect(x + 1, y + 1, 1, 3, '#ffc76e')
      }
    ctx.drawImage(foreground, 0, 0)
  }
  islandMotion.register(canvas, frame)
}
;
// beacon.js
'use strict'
// A dusk walk, built on a 300 x 174 grid. The art is made of three cached layers.
// The lamps correspond to the checkpoints in the actual trip, including shorter trips.
function lightWalk(canvas, count, done, chem) {
  const w = 300,
    h = 174
  canvas.width = w
  canvas.height = h
  const scene = canvas.getContext('2d', { alpha: false })
  const layer = () => {
    const image = document.createElement('canvas')
    image.width = w
    image.height = h
    return image.getContext('2d')
  }
  const skyline = layer(),
    coast = layer(),
    rock = layer(),
    person = layer()
  let ctx = skyline
  let seed = chem ? 481004 : 902992
  const dice = (k) => Math.floor(((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296) * k)
  const { round, abs, sqrt, sin, cos, min, max } = Math
  const deep = '#122b40',
    navy = '#232f50',
    shadow = '#173752',
    blush = '#fc996c',
    ivory = '#ffedb1',
    lemon = '#fff9cc',
    glow = '#ffc65a'
  function dot(x, y, c, a = 1, b = 1) {
    ctx.fillStyle = c
    ctx.fillRect(round(x), round(y), round(a), round(b))
  }
  function line(x, y, u, v, c, width = 1) {
    const n = max(1, abs(u - x), abs(v - y))
    for (let k = 0; k <= n; k++) dot(x + ((u - x) * k) / n, y + ((v - y) * k) / n, c, width, width)
  }
  function disc(x, y, r, c) {
    for (let i = -r; i <= r; i++) {
      const s = round(sqrt(r * r - i * i))
      dot(x - s, y + i, c, s * 2 + 1)
    }
  }
  function halo(x, y, r, c) {
    const paint = ctx.createRadialGradient(x, y, 0, x, y, r)
    paint.addColorStop(0, c)
    paint.addColorStop(1, c.slice(0, 7) + '00')
    dot(x - r, y - r, paint, r * 2, r * 2)
  }
  function wash(y, b, stops) {
    const sky = ctx.createLinearGradient(0, y, 0, y + b)
    for (const [s, c] of stops) sky.addColorStop(s, c)
    dot(0, y, sky, w, b)
  }
  wash(
    0,
    98,
    chem
      ? [
          [0, '#253064'],
          [0.42, '#735d9a'],
          [0.74, '#de8298'],
          [1, '#ffca87'],
        ]
      : [
          [0, '#112653'],
          [0.42, '#295b92'],
          [0.74, '#6199b9'],
          [1, '#f0bf9d'],
        ]
  )
  const moon = chem ? 85 : 67
  const stars = Array.from({ length: 64 }, (_, i) => [dice(w), dice(66), dice(94), i % 12 === 1])
  halo(moon, 39, 51, chem ? '#ffb269bf' : '#ffdf99a0')
  disc(moon, 39, 16, '#fff2ac33')
  disc(moon, 39, 14, '#ffdd99')
  disc(moon, 38, 13, lemon)
  dot(moon - 6, 30, '#fffdf3', 8)
  dot(moon - 10, 32, '#fffdf3', 3)
  for (let i = 0; i < 15; i++) {
    const x = dice(271) - 6,
      y = 45 + dice(39)
    const body = chem ? '#ffc0a868' : '#b6d3e756'
    dot(x, y, body, 18 + dice(30), 2)
    dot(x + 5, y - 2, body, 11 + dice(15), 2)
    dot(x + 9, y - 4, body, 4 + dice(6), 2)
    dot(x + 12, y + 4, '#fff3c686', 20 + dice(10))
  }
  ctx = coast
  function ridges(base, ampl, f, c) {
    let m = 0
    for (let x = 0; x < w; x += 2) {
      const y = round(
        base -
          ampl * (sin(x * 0.048 + f) * 0.43 + 0.6 * abs(cos(x * 0.074 + f)) + 0.17 * sin(0.22 * x + f)) +
          m
      )
      dot(x, y, c, 2, 105 - y)
      m = m * 0.68 + dice(3) - 1
    }
  }
  ridges(85, 19, 2, chem ? '#9b6d92' : '#5a78a3')
  ridges(94, 17, 0, chem ? '#644f7e' : '#405b89')
  ridges(101, 13, 1, chem ? '#403965' : '#243e6d')
  for (let i = 0; i < 55; i++) {
    const x = dice(220) - 4,
      y = 95 + dice(6)
    dot(x, y, navy, 3 + dice(4), 102 - y)
    dot(x + 1, y + 1, dice(4) ? '#ffca7b' : '#95b0c9', 1 + dice(2))
  }
  wash(
    102,
    72,
    chem
      ? [
          [0, '#aa7699'],
          [0.2, '#5a5c91'],
          [0.6, '#304874'],
          [1, '#193855'],
        ]
      : [
          [0, '#447cb0'],
          [0.23, '#326c96'],
          [0.58, '#235476'],
          [1, '#15354e'],
        ]
  )
  for (let i = 0; i < 270; i++) {
    dot(dice(225), 102 + dice(70), dice(2) ? '#a3e5eb47' : '#14295855', 1 + dice(10))
  }
  for (let i = 0; i < 75; i++) {
    const y = 102 + dice(70),
      spread = 7 + round((y - 100) / 3)
    dot(moon + dice(spread * 2) - spread, y, chem ? '#ffcf996e' : '#aadddb42', 2 + dice(9))
  }
  ctx = rock
  const places = [
    [24, 149],
    [79, 132],
    [132, 113],
    [187, 97],
    [237, 79],
  ]
  const camps = Array.from({ length: count }, (_, i) => places[round((i * 4) / (count - 1))])
  const finish = [259, 79]
  function pine(x, y, k, near) {
    const trunk = near ? '#122f37' : '#1b3549',
      left = near ? '#315465' : '#38707a',
      right = near ? '#0b2432' : '#153852'
    dot(x - 1, y - k + 2, trunk, 3, k)
    for (let v = 2; v < k - 3; v++) {
      const span = round((v % 7) * 0.55 + 0.13 * v)
      dot(x - span, y - k + v, left, span + 1)
      dot(x, y - k + v, right, span + 2)
      if (v % 3 === 2) dot(x - span, y - k + v, near ? '#416067' : '#57a18a', 2)
      if (v % 7 === 6) dot(x - span + 2, y - k + v, trunk, span * 2)
    }
    dot(x, y - k, trunk, 1, 3)
  }
  function hill(x1, x2, y) {
    const face = ['#24354d', '#27354b', '#364563', '#2e455a', '#3a4e65', '#31445d']
    for (let x = x1 + 2; x < x2; x += 3) {
      const n = min(5, round(min(x - x1, x2 - x) / 3))
      const dy = y + 2 + max(0, 5 - n)
      dot(x, dy, shadow, 4, h)
      let top = dy + 1
      while (top < h) {
        const z = 5 + dice(21)
        dot(x + dice(2), top, face[dice(face.length)], 3 + dice(5), z)
        top += z + 1
      }
      const falling = 4 + dice(9)
      dot(x, dy, '#32635e', 4, falling)
      dot(x, dy + falling - 2, '#255653', 4, 2)
      dot(x, dy - 1, '#769663', 4, 4 + dice(4))
      dot(x, dy - 1, '#516e4e', 4, 2)
    }
    dot(x1 + 5, y - 1, '#58a26c', x2 - x1 - 6, 4)
    for (let t = 0; t < (x2 - x1) / 2; t++) {
      const x = x1 + 4 + dice(x2 - x1 - 6)
      dot(x, y - dice(3), dice(3) ? '#69965c' : '#a7b466', 2, 2)
      if (dice(9) === 0) dot(x, y - 3, blush, 1, 2)
    }
  }
  // Small rocky spurs and a set of timber steps.
  for (const [x, y, k] of [
    [65, 132, 21],
    [98, 134, 13],
    [114, 115, 24],
    [153, 119, 18],
    [171, 97, 31],
    [207, 105, 26],
    [222, 81, 18],
    [293, 82, 39],
  ]) {
    pine(x, y, k, false)
  }
  hill(54, 102, 132)
  hill(105, 156, 113)
  hill(159, 211, 97)
  hill(211, 308, 79)
  for (let x = 6; x < 59; x += 14) {
    dot(x, 147, navy, 4, h)
    dot(x + 1, 149, '#885446', 1, h)
    dot(x - 1, 147, '#745044', 6, 3)
  }
  line(9, 153, 23, 167, navy, 2)
  line(22, 166, 37, 152, navy, 2)
  dot(-1, 149, deep, 49, 5)
  dot(-1, 149, '#b07955', 49, 3)
  for (let x = 1; x < 47; x += 6) dot(x, 149, '#e2ba70', 5)
  function pathY(x) {
    const i = places.findIndex(([xx]) => xx >= x)
    if (i === -1) return 79
    if (i === 0) return places[0][1]
    const [a, b] = places[i - 1],
      [u, v] = places[i]
    const t = min(1, max(0, (x - a - 14) / (u - a - 25)))
    return b - round((b - v) * t)
  }
  for (let x = 37; x < 270; x += 3) {
    const y = pathY(x)
    if (x % 9 === 1) {
      dot(x, y, deep, 2, 11)
      line(x + 1, y + 7, x + 7, y + 2, deep)
    }
    dot(x, y, deep, 4, 5)
    dot(x, y, '#81504a', 4, 3)
    dot(x, y, x % 6 === 1 ? '#f0bb77' : '#cb895b', 4)
  }
  function beacon() {
    // Tower with alternating brick stripes, balcony railings and a lamp room.
    for (let y = 36; y <= 79; y++) {
      const s = 6 + Math.floor((y - 36) / 9)
      const scarlet = (y >= 44 && y <= 51) || (y >= 62 && y <= 70)
      dot(273 - s, y, deep, 2 * s + 1)
      dot(274 - s, y, scarlet ? '#db5e4e' : '#f1d9ab', s + 1)
      dot(275, y, scarlet ? '#a13949' : '#9c93a5', s - 2)
      dot(272 + s, y, scarlet ? '#682d49' : '#657392')
    }
    for (const y of [38, 54, 72]) {
      dot(269, y, deep, 4, y === 72 ? 7 : 5)
      dot(270, y + 1, '#fbac59', 2, y === 72 ? 6 : 3)
      dot(270, y + 1, lemon, 1, 2)
    }
    dot(265, 20, deep, 16, 12)
    dot(266, 21, '#4c6184', 14, 10)
    for (let x = 266; x < 279; x += 5) dot(x, 21, '#7da6bf', 3, 7)
    dot(261, 34, deep, 25, 3)
    dot(261, 29, deep, 25)
    for (let x = 261; x < 287; x += 4) dot(x, 29, deep, 1, 5)
    for (let y = 0; y < 7; y++) {
      dot(272 - y, 13 + y, '#ee6546', 1 + y)
      dot(273, 13 + y, '#8a3b4b', 2 + y)
    }
    dot(263, 19, deep, 20, 2)
    dot(272, 6, deep, 1, 8)
    dot(271, 12, deep, 3, 2)
  }
  beacon()
  for (const [x, y, k] of [
    [63, 167, 22],
    [99, 173, 21],
    [114, 175, 42],
    [154, 173, 51],
    [174, 169, 35],
    [196, 168, 57],
    [218, 144, 40],
    [229, 167, 64],
    [247, 173, 47],
    [282, 141, 49],
    [296, 148, 71],
  ]) {
    pine(x, y, k, true)
  }
  for (let x = 58; x < w; x += 9) pine(x, 184, 15 + dice(30), true)
  pixelArt.draw(person, 'player', 0, 0)
  ctx = scene
  const sparks = Array.from({ length: 36 }, () => [dice(300), dice(60), dice(110)])
  const endOf = (i) => (i === count ? finish : camps[i])
  let cleared = done,
    frameAt = 0,
    from = done
  function lantern(x, y, lit, active, tick) {
    const body = lit ? ivory : active ? '#fff3b0' : '#80a8c4'
    const height = y - 24
    dot(x - 1, y - 20, deep, 3, 20)
    dot(x, y - 12, lit ? glow : '#906156', 1, 11)
    dot(x - 3, height - 1, deep, 7, 11)
    dot(x - 4, height, deep, 9, 2)
    dot(x - 2, height + 2, lit ? glow : active ? '#dc784b' : '#587590', 5, 6)
    dot(x - 1, height + 2, body, 2, 5)
    dot(x - 1, height - 2, deep, 3)
    if (lit || active)
      halo(x, height + 5, (lit ? 18 : 10) + 2 * sin(tick / 6 + x), lit ? '#ffbd52a8' : '#ff915e75')
    if (lit) dot(x - 1, height + 3, lemon, 3, 4)
    if (active) {
      const head = round(height - 11 + sin(tick / 4))
      for (let j = 0; j < 5; j++) dot(x - 4 + j, head + j, j < 2 ? lemon : glow, 9 - 2 * j)
    }
  }
  function beam(t) {
    // The lamp rotates. Project both the beam width and reach onto the pixel plane.
    const phase = t * 0.029
    const r = (1 + cos(phase)) * 0.46 + 0.08
    for (let x = 0; x < 272; x++) {
      const d = 272 - x
      if (d > 288 * r) continue
      const a = 3 + round(d * 0.069),
        y = 25 + sin(phase) * 0.085 * d
      ctx.globalAlpha = 0.08 + 0.35 * (1 - d / (295 * r))
      dot(x, y - a, lemon, 1, 2 * a + 1)
      ctx.globalAlpha *= 0.7
      dot(x, y - a * 0.25, lemon, 1, a * 0.5 + 1)
    }
    ctx.globalAlpha = 1
  }
  function paint(t) {
    ctx.drawImage(skyline.canvas, 0, 0)
    for (const [x, y, a, large] of stars) {
      if (abs(x - moon) < 17 && abs(y - 39) < 17) continue
      const shine = sin(t * 0.085 + a)
      dot(x, y, shine > 0.1 ? '#fff6de' : '#b7d6f283')
      if (large && shine > 0.2) {
        dot(x - 1, y, '#faf7d980', 3, 1)
        dot(x, y - 1, '#faf7d980', 1, 3)
      }
    }
    const flash = t % 138
    if (flash < 14)
      for (let k = 0; k < 11; k++) {
        ctx.globalAlpha = (1 - k * 0.08) * (1 - flash / 14)
        dot(197 - 3 * flash + k, 11 + flash - k / 3, lemon, 2)
      }
    ctx.globalAlpha = 1
    if (cleared === count) beam(t)
    ctx.drawImage(coast.canvas, 0, 0)
    for (let k = 0; k < 47; k++) {
      const y = 103 + k * 1.43,
        x = (k * 117 + round(3 * sin(k + t / 9))) % 166
      dot(x, y, abs(x - moon) < 16 ? '#ffeca9' : '#94c6ce99', 1 + round((sin(k + t * 0.3) + 1) * 3))
    }
    const boat = round(126 - (t % 930) * 0.16)
    const by = 112 + round(sin(t * 0.25))
    dot(boat - 6, by, shadow, 12, 2)
    dot(boat - 5, by + 2, deep, 9)
    dot(boat - 2, by - 5, deep, 5, 5)
    dot(boat - 1, by - 4, glow, 3, 2)
    dot(boat - 1, by - 8, shadow, 1, 3)
    dot(boat - 1, by - 8, lemon, 1)
    halo(boat, by - 3, 7, '#ffb04e66')
    for (let x = 0; x < 5; x++) dot(boat + 7 + x * 3, by + 2 + ((x + t) % 2), '#b4dddf86', 2)
    ctx.drawImage(rock.canvas, 0, 0)
    for (let i = 0; i < 10; i++)
      dot(273 + i, 6 + round(sin(t * 0.33 - i * 0.58)), i < 3 ? '#ffb054' : '#ec5341', 1, 4)
    if (cleared === count) {
      dot(266, 21, glow, 14, 8)
      for (let x = 266; x <= 278; x += 5) dot(x, 21, lemon, 3, 7)
      halo(273, 25, 35 + sin(t / 11) * 3, '#ffcc6ecb')
      halo(273, 25, 11, '#ffffd9c0')
    }
    for (const [x, y, k] of sparks) {
      if (sin(t * 0.16 + k) > 0.42)
        dot(
          x + 3 * sin(0.04 * t + k),
          pathY(x) + y - 28 + 2 * cos(0.05 * t + k),
          sin(k + t * 0.2) > 0.4 ? glow : '#ffeca67e'
        )
    }
    camps.forEach(([x, y], i) => lantern(x + 7, y, i < cleared, i === cleared, t))
    const pct = from === cleared || !islandMotion.enabled() ? 1 : min(1, (t - frameAt) / 12)
    if (pct === 1) from = cleared
    const lerp = pct * pct * (3 - 2 * pct)
    const x = round(endOf(from)[0] * (1 - lerp) + endOf(cleared)[0] * lerp) - 4
    const y = pathY(x) + (pct < 1 ? -round(abs(sin(pct * 4 * Math.PI)) * 3) : 0)
    dot(x - 6, pathY(x) - 1, '#112b40a8', 12, 2)
    ctx.drawImage(person.canvas, 0, 0, 24, 24, x - 13, y - 23, 24, 24)
    frame = t
  }
  let frame = 0
  islandMotion.register(canvas, paint)
  return (n) => {
    if (cleared === n) return
    from = cleared
    cleared = n
    frameAt = frame
    paint(frame)
  }
}
