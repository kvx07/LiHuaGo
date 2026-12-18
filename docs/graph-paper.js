'use strict'
// Use the readings saved by the learner. Never draw a nominal model in the fitted data layer.
function fitFmt(v) {
  if (!Number.isFinite(v)) return '—'
  return Math.abs(v) < 1e-9 ? '0' : String(+v.toPrecision(4)).replace(/^-/, '−')
}
function benchAxes(i, s) {
  const spec = (horizontal, vertical, fixed, change, unit, interpret, xy) => ({
    horizontal,
    vertical,
    fixed: fixed.split(' '),
    change,
    unit,
    interpret,
    xy,
  })
  switch (i) {
    case 0:
      return spec(
        't / s',
        'v / (m·s⁻¹)',
        'gap a',
        '移动中心点 B',
        'm/s²',
        '用 AC 长度除以两段总时间估计 v。匀变速运动中，v–t 斜率给出加速度，截距给出初速度。',
        (s, [a, b, c]) => [0.02 * s.n, (c - a) / 1000 / (0.04 * s.gap)]
      )
    case 1:
      return spec(
        s.axis ? '总长 L / m' : '伸长 x / m',
        'F / N',
        'spring',
        '改变砝码质量',
        'N/m',
        s.axis
          ? 'F = kL − kL₀，斜率给出 k。直线与横轴的交点表示此弹簧的自然长度。'
          : '横坐标先减原长，再把厘米换算成米。F = kx 的斜率是劲度系数。',
        (_, [f, l0, l]) => [(l - (s.axis ? 0 : l0)) / 100, f]
      )
    case 3:
      return spec(
        s.axis ? '1/m / kg⁻¹' : '拉力 / N',
        'a / (m·s⁻²)',
        s.axis ? 'F drag' : 'M drag',
        s.axis ? '改变小车质量' : '改变传感器拉力',
        s.axis ? 'N' : 'kg⁻¹',
        s.axis
          ? '加速度对质量倒数的斜率是合力。若仍有阻力，合力比传感器拉力小。'
          : '由位移和时间求出 a = 2x/t²。斜率是质量的倒数，横轴截距可估计剩余阻力。',
        (v, [x]) => [s.axis ? 1 / v.M : v.F, (2 * x) / 100 / 0.36]
      )
    case 4:
      return spec(
        '落差 h / m',
        'ΔEk / m  (J/kg)',
        'a f',
        '改变 B 点位置',
        'm/s²',
        '用 (vB² − vA²)/2 算单位质量的动能增加量。若只有重力做功，斜率应接近 g。阻力耗能会使斜率减小。',
        (_, [h, a, b]) => [h, (b * b - a * a) / 2]
      )
    case 5:
      return spec(
        '间隔 T² / s²',
        '相邻位移差 / m',
        'vx tilt',
        '改变曝光间隔',
        'm/s²',
        '相邻两段竖直位移相减，初速度项消去。位移差与 T² 的比值给出重力加速度。',
        (s, [x, a, b]) => [(s.ms / 1000) ** 2, (b - a) / 100]
      )
    case 6:
      return spec(
        s.mode ? '1/r / m⁻¹' : 'r / m',
        '向心力 / N',
        s.mode ? 'm mode' : 'm w mode',
        '改变转动半径',
        s.mode ? 'N·m' : 'N/m',
        s.mode
          ? '线速度固定。把横轴换成半径倒数，F = mv²/r 就成为线性关系，斜率是 mv²。'
          : '角速度固定时，F = mω²r，斜率是 mω²。力的大小由记录的线速度和半径反算。',
        (s, [r, v]) => [s.mode ? 100 / r : r / 100, ((s.m / 1000) * v * v) / (r / 100)]
      )
    case 7:
      return spec(
        '电压变化量绝对值 / V',
        '转移电量 / mC',
        'mode R C',
        '改变计时器位置',
        'mF',
        '由 Q = C|ΔU| 得斜率为电容，1 mC/V = 1 mF。若多个时刻电压已接近同一极限，改在前段取点。',
        (s, [v, t, q]) => [s.mode ? 6 - v : v, q]
      )
    case 9:
      return spec(
        'I / A',
        'U / V',
        'L wire mode',
        '改变端电压',
        'Ω',
        s.mode
          ? '内接时电压表量到金属丝和电流表总电压。斜率比金属丝电阻大。'
          : '外接时电流表示数包括电压表支路。斜率给出并联电阻，比金属丝电阻小。',
        (_, [v, i]) => [i, v]
      )
    case 11:
      return spec(
        'I / A',
        'U / V',
        'leak cell',
        '改变负载电阻',
        'Ω',
        '从 U = E − Ir 读出斜率为 −r，截距为 E。若电压表有分流，读出的是表观值。尽量选相距较远的点。',
        (_, [i, v]) => [i, v]
      )
    case 13:
      return spec(
        '摆长 L / m',
        'T² / s²',
        'n angle delay',
        '改变悬点到球顶的距离',
        's²/m',
        '摆长要加球半径。用总时间除以完整周期数，再平方。小角度时可由 g ≈ 4π²/斜率 求 g，计时误差和过大摆角会影响结果。',
        (s, [l, n, t]) => [(l + 2) / 100, (t / s.n) ** 2]
      )
    case 14:
      return spec(
        'sin r',
        'sin i',
        'glass',
        '改变入射角，每次先移动至重合',
        '',
        '取角度的正弦值后再作图。空气折射率近似为 1，斜率估计玻璃折射率。针位取整会带来误差。',
        (_, [a, r], row) =>
          row.values[2]?.[1] === '已对齐'
            ? [Math.sin((r * Math.PI) / 180), Math.sin((a * Math.PI) / 180)]
            : null
      )
    case 15:
      return spec(
        '屏距 L / m',
        '亮纹间距 / mm',
        'd light n',
        '改变双缝到屏的距离',
        'mm/m',
        'Δx = λL/d，先将测微目镜读数差除以 N − 1。此图斜率的数值乘缝距的毫米数，再乘 1000，得到波长的纳米数。',
        (s, [a, b]) => [s.L, (b - a) / (s.n - 1)]
      )
    case 17:
      return spec(
        'n₂ / n₁',
        'U₂ / U₁',
        'a U loss',
        '改变副线圈抽头',
        '',
        '理想情况下两组比值相等，斜率约为 1。漏磁会使副线圈获得的磁通量变化减小。',
        (s, [u, v]) => [s.b / s.a, v / u]
      )
    case 20:
      return spec(
        '1/V / mL⁻¹',
        'p / kPa',
        'speed',
        '缓慢压缩改变体积，或快压后等待热平衡',
        'kPa·mL',
        '总体积包括气管内的 2 mL。对同一份气体，等温时 pV 为常量，斜率给出 pV。未恢复室温的数据不纳入此图。',
        (s, [v, p, t]) => (!s.speed || s.t >= 60 || s.v === 40 ? [1 / v, p] : null)
      )
    case 30:
      return spec(
        '电量 Q / C',
        '示数变化 / mg',
        'cathode wet amps',
        '只改通电时间，再通电称量',
        'mg/C',
        '纵轴为示数减去 5.000 g 后的毫克数。析出与溶解对应相反的斜率。恒定的残液质量会抬高截距。',
        (s, [q, m]) => [q, 1000 * (m - 5)]
      )
  }
}
function benchFit(index, rows) {
  if (!rows.length) return
  const ref = rows[0].snapshot.fields
  const axes = benchAxes(index, ref)
  if (!axes) return
  const points = []
  for (const [i, row] of rows.entries()) {
    const s = row.snapshot.fields
    if (!axes.fixed.every((k) => s[k] === ref[k])) continue
    const vector = axes.xy(
      s,
      row.values.map((pair) => parseFloat(pair[1])),
      row
    )
    if (!vector || !vector.every((v) => Number.isFinite(v) && Math.abs(v) < 1e8)) continue
    const [x, y] = vector
    if (!points.some((p) => Math.abs(p.x - x) < 1e-10)) points.push({ x, y, n: rows.length - i })
  }
  // Distinct, eligible observations. The newest reading defines control variables.
  points.sort((a, b) => a.x - b.x)
  const n = points.length
  if (n < 2) return { axes, points }
  const mean = (key) => points.reduce((v, p) => v + p[key], 0) / n
  const x0 = mean('x'),
    y0 = mean('y')
  const sum = (fn) => points.reduce((v, p) => v + fn(p.x, p.y), 0)
  const slope = sum((x, y) => (x - x0) * (y - y0)) / sum((x) => (x - x0) ** 2)
  const intercept = y0 - slope * x0
  if (!Number.isFinite(slope) || !Number.isFinite(intercept)) return
  return { axes, points, slope, intercept }
}

function dataPlot({ points, axes, slope, intercept }) {
  const { t, l, o, pic, teal, ink, gray, rust, white } = plateKit
  const x1 = points[0].x,
    x2 = points.at(-1).x
  const yvals = [...points.map((p) => p.y), ...[x1, x2].map((x) => slope * x + intercept)]
  const y1 = Math.min(...yvals),
    y2 = Math.max(...yvals)
  const pad = Math.max(Math.abs(y1) * 1e-7, (y2 - y1) * 0.05, 1e-6)
  const bottom = y1 === 0 ? 0 : y1 - pad,
    top = y2 + pad
  const X = (x) => 67 + (252 * (x - x1)) / (x2 - x1)
  const Y = (y) => 160 - (129 * (y - bottom)) / (top - bottom)
  const short = (v) => (Math.abs(v) > 0 && Math.abs(v) < 1e-3 ? v.toExponential(1) : fitFmt(v))
  let g = t(9, 17, axes.vertical, ink, 13, 'start') + t(348, 203, axes.horizontal, ink, 13, 'end')
  for (let j = 0; j < 5; j++) {
    const x = x1 + ((x2 - x1) * j) / 4
    const v = bottom + ((top - bottom) * j) / 4
    g += l(X(x), 29, X(x), 160, '#d6e7e2', 1) + l(54, Y(v), 339, Y(v), '#d6e7e2', 1)
    if (j % 2 === 0) g += t(X(x), 179, short(x), gray, 12) + t(48, Y(v) + 4, short(v), gray, 12, 'end')
  }
  g += l(54, 29, 54, 160, gray, 1.3) + l(54, 160, 339, 160, gray, 1.3)
  g += l(X(x1), Y(slope * x1 + intercept), X(x2), Y(slope * x2 + intercept), teal, 2)
  for (const { x, y } of points) g += o(X(x), Y(y), 4.5, rust, white)
  return pic(
    `实测点与直线。横坐标 ${axes.horizontal}，纵坐标 ${axes.vertical}。${points.map(({ x, y, n }) => `第 ${n} 组 (${fitFmt(x)}, ${fitFmt(y)})`).join('，')}`,
    g,
    211
  )
}
function recordedPlot(index, rows, print = false) {
  const fit = benchFit(index, rows)
  if (!fit) return ''
  const { axes, slope, intercept, points } = fit
  const hint = `${axes.change}，其他条件不变。`
  if (points.length < 2)
    return print
      ? ''
      : `<p class="data-reminder">${icon('graph', 16)}<span>${esc(hint)}记录两组不同的横坐标后，在这里查看自己的图线。</span></p>`
  const reading = `<b>斜率约为 ${fitFmt(slope)} ${esc(axes.unit)}</b><span>纵截距约为 ${fitFmt(intercept)}</span>
   <p>${esc(axes.interpret)}</p>`
  const graph = dataPlot(fit)
  const summary = `取第 ${points
    .map((p) => p.n)
    .sort((a, b) => a - b)
    .join(
      '、'
    )} 组${points.length === 2 ? '两点连线' : '做最小二乘直线拟合'}。${points.length === 2 ? '增加取点能检查是否接近直线。' : '图线仅覆盖取点范围。'}`
  const shownGraph = typeof pixelFigures !== 'undefined' ? pixelFigures.transform(graph) : graph
  return `<section class="saved-graph">
 <div>${print ? shownGraph : figureFrame(shownGraph, '放大本次记录的图线')}</div>
 <div><h3>我的数据图</h3>
 <p>${esc(summary)}</p>
 ${points.length < rows.length ? '<p class="data-limit">按最新一组的条件筛选，排除条件不符、读数未就绪或横坐标重复的组。</p>' : ''}
 ${print ? `<div class="fit-solution">${reading}</div>` : `<details class="fit-steps"><summary>试算斜率后核对${icon('down', 16)}</summary><div class="fit-solution">${reading}</div></details>`}
 </div></section>`
}
