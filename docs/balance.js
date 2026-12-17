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
