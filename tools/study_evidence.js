// 由 check_study_art.py 在独立浏览器页面中执行。所有读数均来自实际生成的图。
// 保留物理意义明确的换算，避免为每幅图维护容易失效的大段 SVG 快照。
function verifyStudyEvidence() {
  const { need } = pairQA
  const groups = new Set(),
    files = new Set(),
    sides = new Set(),
    parts = new Set()
  const plate = (raw) => {
    const t = document.createElement('template')
    t.innerHTML = raw
    return t.content.querySelector('svg')
  }
  const scene = (id, part = -1, k = part === -1 ? 0 : 3) => {
    files.add(id)
    if (part >= 0) parts.add(id + '/' + (part + 1))
    return plate(caseImage(caseFiles[id], part, k))
  }
  const read = (id, side, stage = 3) => {
    groups.add(id)
    sides.add(id + '/' + (side + 1))
    return plate(comparisonArt[id](side, stage))
  }
  const text = (svg) => Array.from(svg.querySelectorAll('text'), (e) => e.textContent)
  const trace = (svg, w) =>
    Array.from(svg.querySelectorAll('path[stroke-width="' + w + '"]')).sort(
      (a, b) => b.getAttribute('d').length - a.getAttribute('d').length
    )[0]
  for (const b of [false, true]) {
    const key = (prefix) => prefix + (b ? 'b' : 'a')
    const attrs = (element, names) => names.split(' ').map((name) => Number(element.getAttribute(name)))
    const close = (a, b, eps = 1e-5) => Math.abs(a - b) < eps
    // 传送带需要截到实际离开时刻。逐点积分两条速度线之间的面积，检查摩擦热。
    {
      const id = key('P01'),
        { v, u, L } = caseFiles[id].art,
        sign = Math.sign(u - v)
      const meet = Math.abs(u - v) / 2,
        threshold = ((v + u) * meet) / 2
      const out = L < threshold ? Math.sqrt(v * v + 4 * sign * L) : u
      const duration = L < threshold ? (out - v) / (2 * sign) : meet + (L - threshold) / u
      const chart = scene(id, 3),
        curve = trace(chart, 2.8),
        len = curve.getTotalLength()
      let area = 0,
        dist = 0,
        lastTime = 0,
        lastSpeed = v
      for (let i = 0; i <= 500; i++) {
        const dot = curve.getPointAtLength((i * len) / 500)
        const t = (dot.x - 42) / 83,
          w = (137 - dot.y) / 13
        need(close(w, v + 2 * sign * Math.min(meet, t), 0.001), id + ' 带上速度线斜率或拐点异常')
        area += (t - lastTime) * Math.abs(u - (w + lastSpeed) / 2)
        dist += ((t - lastTime) * (w + lastSpeed)) / 2
        lastTime = t
        lastSpeed = w
      }
      need(
        close(lastTime, duration, 0.001) && close(dist, L, 0.001) && close(lastSpeed, out, 0.001),
        id + ' 离带点未按实际长度截断'
      )
      need(
        text(scene(id, 1)).includes('t = ' + meet + ' s') &&
          text(scene(id, 2)).includes('临界 ' + threshold + ' m') &&
          text(chart).includes('Q = 4 × ' + Math.round(area) + ' = ' + Math.round(4 * area) + ' J'),
        id + ' 追及、位移或摩擦热换算错误'
      )
    }
    // 直线的两端按轴上读数反算加速度，再独立核对黏合和滑行时的能量。
    {
      const id = key('P02'),
        { m, M, u, d } = caseFiles[id].art
      const line = trace(scene(id, 1), 2.8),
        a = b ? 4 : 3
      const begin = line.getPointAtLength(0),
        last = line.getPointAtLength(line.getTotalLength())
      const v = Math.sqrt(100 - 2 * a * d),
        w = (m * v + M * u) / (m + M)
      need(
        close((last.x - begin.x) / 27, d) &&
          close((last.y - begin.y) / 1.05, 2 * a * d, 0.001) &&
          text(scene(id, 1)).includes('v = ' + v + ' m/s'),
        id + ' 制动距离或速度读数错误'
      )
      const loss = (m * M * (v - u) ** 2) / (2 * (m + M)),
        stop = (w * w) / (20 * (b ? 0.2 : 0.16))
      need(
        text(scene(id, 2)).includes('J = ' + Number((M * (w - u)).toFixed(1)) + ' N·s，向右') &&
          text(scene(id, 3)).includes('损失 ' + loss + ' J') &&
          text(scene(id, 3)).some((s) => s.endsWith('→　' + Number(stop.toFixed(1)) + ' m')),
        id + ' 黏合冲量、能量或停距错误'
      )
    }
    // 以顶点切线为初速度方向，落地前整段轨迹都要符合平抛方程。
    {
      const id = key('P03'),
        { r, h, x: H } = caseFiles[id].art
      const v = Math.sqrt(20 * (h - 2 * r)),
        support = 0.2 * ((v * v) / r - 10),
        scale = 96 / H
      const track = scene(id, 3, 1),
        scaleTrack = 124 / Math.max(h, h + H - 2 * r)
      const second = track.querySelector('circle[r="4.3"]'),
        slope = track.querySelector('path[d*="C98 "]')
      const [sx, sy] = attrs(second, 'cx cy'),
        height = (146 - sy) / scaleTrack - (H - 2 * r)
      let minDistance = Infinity
      for (let i = 0; i <= 800; i++) {
        const a = slope.getPointAtLength((slope.getTotalLength() * i) / 800)
        minDistance = Math.min(minDistance, Math.hypot(a.x - sx, a.y - sy))
      }
      need(close(height, b ? 4 : 2.4, 0.001) && minDistance < 0.3, id + ' 变式释放点没有标在指定高度的坡面上')
      const last = scene(id, 3),
        dots = trace(last, 2.8).getAttribute('d').slice(1).trim().split(/\s+/).map(Number)
      for (let i = 0; i < dots.length; i += 2) {
        const t = (215 - dots[i]) / scale / v
        need(t >= 0 && close((dots[i + 1] - 36) / scale, 5 * t * t, 0.002), id + ' 出射方向或落体轨迹异常')
      }
      need(
        close(dots.at(-1), 132) &&
          close((215 - dots.at(-2)) / scale, v * Math.sqrt(H / 5)) &&
          text(scene(id, 2)).includes('N = ' + Number(support.toFixed(1)) + ' N > 0') &&
          text(last).includes(2.5 * r + ' m') &&
          text(last).includes(b ? '恰好贴轨' : '提前离轨'),
        id + ' 最高点支持力或临界高度错误'
      )
    }
    // 电压表跨在负载两端。以图上三个读数还原斜率，区分内阻和表头内阻。
    {
      const id = key('P07'),
        { E, k } = caseFiles[id].art,
        table = scene(id),
        screen = text(table)
      const values = [0.2, 0.4, 0.6].map((i) => +(E - k * i).toFixed(2))
      const lengths = Array.from(
        table.querySelectorAll('rect[x="287"][height="3"]'),
        (el) => +el.getAttribute('width')
      )
      need(
        values.every(
          (u, i) => screen.includes(u.toFixed(2)) && close(lengths[2 * i + 1] / lengths[2 * i], u / 6)
        ),
        id + ' 电压读数与量条不符'
      )
      const abs = (values[0] - values[2]) / 0.4,
        temp = b ? 30 : 25
      // 两张图纵轴起点不同，单位长度必须一致。用 0.1 A、0.1 V 的格距分别读回三点和斜率。
      for (const stage of [2, 3]) {
        const chart = scene(id, 1, stage),
          line = trace(chart, 2.8),
          points = Array.from(chart.querySelectorAll('circle[r="3.6"]'), (p) => attrs(p, 'cx cy')),
          A = line.getPointAtLength(0),
          B = line.getPointAtLength(line.getTotalLength()),
          dx = (B.x - A.x) / 375,
          dy = (A.y - B.y) / 100
        need(
          points.length === 3 &&
            points.every(
              ([x, y], i) =>
                close((x - 62) / 375, 0.2 * (i + 1)) &&
                close(values[1] + (89 - y) / 100, values[i]) &&
                text(chart).includes(values[i].toFixed(2))
            ) &&
            close(A.x, points[0][0]) &&
            close(A.y, points[0][1]) &&
            close(B.x, points[2][0]) &&
            close(B.y, points[2][1]) &&
            close(dx, 0.4) &&
            close(dy, values[2] - values[0]) &&
            close(dy / dx, -k) &&
            close(abs, k),
          id + ' 伏安图的三组读数、格距或有向斜率错误'
        )
        need(
          stage === 2
            ? text(chart).includes('ΔU < 0') && text(chart).includes('ΔI > 0')
            : text(chart).includes('|k| = ' + k + ' Ω') &&
                text(chart).includes('−' + Math.abs(dy).toFixed(2) + ' V') &&
                text(chart).includes('+0.40 A'),
          id + ' 伏安图的差量或斜率标注错误'
        )
      }
      need(
        text(scene(id, 2)).includes('r = ' + (k - 0.5) + ' Ω') &&
          text(scene(id, 3)).includes(2 * E - k + ' Ω') &&
          text(scene(id, 3)).includes(temp + '°') &&
          text(scene(id, 3)).includes(temp + (b ? -5 : 5) + '°'),
        id + ' 电表内阻或温度偏差错误'
      )
    }
    // 转移轨道近、远点须同时与两个圆相切。焦点必须是引力中心。
    const orbit = key('P04'),
      space = scene(orbit),
      orbital = caseFiles[orbit].art
    const circles = Array.from(space.querySelectorAll('circle[fill="none"]')).slice(0, 2)
    const [x, y, outer] = attrs(circles[0], 'cx cy r'),
      [ix, iy, inner] = attrs(circles[1], 'cx cy r')
    const [ex, ey, major, minor] = attrs(space.querySelector('ellipse'), 'cx cy rx ry')
    need(
      x === ix && y === iy && ey === y && close(outer / inner, orbital.k, 0.001),
      orbit + ' 圆轨道比例不对'
    )
    need(
      close(ex - major, x - inner, 0.003) &&
        close(ex + major, x + outer, 0.003) &&
        close(ex - Math.sqrt(major * major - minor * minor), x, 0.003),
      orbit + ' 椭圆切点或焦点不对'
    )
    const speed = orbital.v * 1000,
      gm = speed ** 2 * orbital.r * 1e6
    const burn = ((b ? 100 : 200) * speed ** 2 * (1 - 1 / orbital.k)) / 2
    need(
      text(scene(orbit, 1)).includes(gm / 1e14 + ' × 10¹⁴ m³/s²') &&
        text(scene(orbit, 2)).includes('周期比 ' + orbital.k ** 1.5 + '∶1') &&
        text(scene(orbit, 3)).includes(burn / 1e9 + ' × 10⁹ J'),
      orbit + ' 圆轨道换算、周期或做功有误'
    )
    const rails = key('P06'),
      rod = caseFiles[rails].art
    const common = (rod.m * rod.u + 6) / (rod.m + 1),
      charge = rod.m * (common - rod.u)
    const joules = (rod.m * rod.u ** 2 + 36 - (rod.m + 1) * common ** 2) / 2
    need(
      text(scene(rails, 1)).includes('I = ' + (6 - rod.u) / 2 + ' A') &&
        text(scene(rails, 2)).includes('v = ' + common + ' m/s　向右') &&
        text(scene(rails, 3)).includes('q = ' + charge + ' C') &&
        text(scene(rails, 3)).includes('各 ' + joules / 2 + ' J'),
      rails + ' 感应电流、冲量或产热计算不对'
    )
    // 两帧各从图中的采样点还原振幅和相位，波速还需叠加整波长。
    const wave = key('P08'),
      waves = Array.from(scene(wave).querySelectorAll('path[stroke-width="2.35"]'))
    const { L, t: dt } = caseFiles[wave].art
    need(waves.length === 2, wave + ' 波形数量错误')
    waves.forEach((curve, index) => {
      const points = curve.getAttribute('d').slice(1).trim().split(/\s+/).map(Number)
      need(points.length >= 200 && points.length % 2 === 0, wave + ' 波形采样不足')
      for (let i = 0; i < points.length; i += 2) {
        const phase = (points[i] - points[0]) / 136 + ((b ? 1 : -1) * index) / 4
        need(
          close(points[i + 1], 93 - 38 * Math.sin(phase * 2 * Math.PI), 0.004),
          wave + ' 波峰、波谷或振幅错位'
        )
      }
    })
    const possible = [0, 1, 2].map((n) => (L * (n + 0.25)) / dt)
    need(
      text(scene(wave, 1)).includes(L / 4 + ' m') &&
        text(scene(wave, 2)).includes('n = 1，v = ' + possible[1] + ' m/s') &&
        text(scene(wave, 3)).includes('放宽后　' + possible.join('、') + ' m/s'),
      wave + ' 平移距离或波速与题设不符'
    )
    const piston = key('P09'),
      gas = caseFiles[piston].art
    const pres = 100 + (gas.m * 10) / 0.005 / 1000,
      stop = (gas.V * 300) / 2,
      work = pres * (gas.V - 2)
    const lastTemp = (pres * gas.t) / stop,
      heat = work + (b ? -168 : 360)
    need(
      text(scene(piston, 1)).includes(stop + '') &&
        text(scene(piston, 2)).includes(lastTemp + ' kPa') &&
        text(scene(piston, 3)).includes('W = ' + work + ' J') &&
        text(scene(piston, 3)).includes('Q = ' + heat + ' J'),
      piston + ' 限位前后压强、热量或做功正负有误'
    )
    // 同一份铁样先分取、后放大。氧化剂的电子转移总数决定对应的亚铁离子数。
    {
      const id = key('C02'),
        { V } = caseFiles[id].art,
        gain = b ? 2 * (6 - 3) : 7 - 2
      const n = V * 0.01 * gain,
        mass = n * (250 / 25) * 0.056
      const exchange = text(scene(id, 1))
      need(
        text(scene(id, 0)).filter((s) => s === '−').length === gain &&
          exchange.filter((s) => s === '−e⁻').length === gain &&
          exchange.includes('n(Fe²⁺) = ' + n.toFixed(3) + ' mmol') &&
          text(scene(id, 2)).includes(mass.toFixed(3) + ' g') &&
          text(scene(id, 2)).includes('w(Fe) = ' + Math.round((100 * mass) / 2.8) + '%') &&
          text(scene(id, 3)).includes('净偏差未知'),
        id + ' 氧化还原计量、分取换算或误差合成不符'
      )
    }
    // 总电量须同时满足两极和膜的电荷守恒。不要把析铜电量当作穿膜电量。
    {
      const id = key('C05'),
        { eff, Q } = caseFiles[id].art
      const n = Q / 96500,
        copper = (n * eff) / 200,
        hydrogen = n / 2 - copper,
        oxygen = n / 4
      const split = scene(id, 1),
        migration = text(scene(id, 2)),
        ions = text(scene(id, 3))
      const scale = Array.from(scene(id).querySelectorAll('rect[y="71"][width="7.5"]'), (e) =>
        e.getAttribute('fill')
      )
      need(
        scale.length === 10 &&
          scale.filter((c) => c === scale[0]).length === eff / 10 &&
          text(split).includes('m(Cu) = ' + (64 * copper).toFixed(2) + ' g') &&
          migration.filter((s) => s === 'H⁺').length === n * 10 &&
          migration.filter((s) => s === '−').length === n * 10 &&
          ions.includes('H₂　' + hydrogen.toFixed(3) + ' mol') &&
          ions.includes('O₂　' + oxygen.toFixed(2) + ' mol') &&
          ions.includes('Δc(H⁺) = ' + ((n - 2 * hydrogen) / (b ? 1 : 0.5)).toFixed(2) + ' mol/L'),
        id + ' 析铜效率、迁移量或两极产物换算错误'
      )
    }
    // 用各轨道中箭头的位置和方向复查自旋，不能以排布式文字代替轨道图。
    {
      const id = key('C06'),
        { k, d } = caseFiles[id].art,
        slots = [[], [], [], []]
      for (const path of scene(id, 1).querySelectorAll('path[stroke-width="2.5"]')) {
        const [x, y, u, v] = path.getAttribute('d').slice(1).split(/[ L]/).map(Number)
        const i = [29, 127, 195, 263].findIndex((left) => x > left && x < left + 61)
        need(i !== -1 && x === u && y !== v, id + ' 轨道箭头越格')
        slots[i].push(y > v ? '↑' : '↓')
      }
      need(
        slots.map((a) => a.join('')).join() === (b ? '↑↓,↑↓,↑,↑' : '↑↓,↑,↑,↑') &&
          k === slots.flat().length &&
          text(scene(id, 0)).some((s) => s.endsWith('Z = ' + (10 + k))) &&
          text(scene(id, 2)).includes('(' + k + ' − ' + (b ? 2 * d : d) + ') / 2 = 1 对') &&
          text(scene(id, 3)).includes(b ? 'V 形' : '三角锥形') &&
          text(scene(id, 3)).includes(b ? '直线形' : '平面三角形'),
        id + ' 基态排布、孤电子对或几何构型有误'
      )
    }
    {
      const id = key('C08'),
        { m } = caseFiles[id].art,
        c = b ? 1.32 : 0.88,
        mol = m / (b ? 58 : 46)
      const carbons = Math.round(c / 44 / mol),
        hydrogens = Math.round(((0.54 / 18) * 2) / mol)
      const width = (x, y) =>
        Array.from(
          scene(id, 1, 1).querySelectorAll('rect[x="' + x + '"][y="' + y + '"]'),
          (r) => +r.getAttribute('width')
        )[1]
      need(
        close(width(15, 126), m * 100) &&
          close(width(203, 69), c * 100) &&
          close(width(203, 131), 54) &&
          text(scene(id, 1)).includes('每个 X 分子有 ' + carbons + ' 个碳原子') &&
          text(scene(id, 2)).includes('每个 X 分子有 ' + hydrogens + ' 个氢原子') &&
          text(scene(id, 3, 2)).includes(b ? 'C₃H₆O' : 'C₂H₆O'),
        id + ' 样品、燃烧产物量尺或分子式错误'
      )
    }
    // 检查酯化后的羰基双键与新生单键。直链、封端、成环的分子式变化分别核算。
    {
      const id = key('C09'),
        { n } = caseFiles[id].art,
        monomer = b ? 76 : 90
      const M = n * monomer - (n - 1) * 18,
        modified = M - 18 + (b ? 0 : 32)
      const paths = Array.from(scene(id, 0).querySelectorAll('path'), (p) => p.getAttribute('d'))
      const given = text(scene(id, 2, 1))
      need(
        [n + ' 个单体', monomer + ' g/mol', 'H', '1', 'C', '12', 'O', '16'].every((t) => given.includes(t)) &&
          !given.some((t) => /H₂O|18 g|脱水/.test(t)),
        id + ' 条件图应给出单体和相对原子质量，保留第一问的判断'
      )
      const table = text(scene(id, 3))
      need(
        ['M120 130L120 113', 'M126 130L126 113', 'M132 142L153 142'].every((d) => paths.includes(d)) &&
          text(scene(id, 1)).includes(n + ' − 1 = ' + (n - 1) + ' 个酯键') &&
          text(scene(id, 2)).includes('M = ' + M + ' g/mol') &&
          table.some((s) => s.endsWith('= ' + modified + ' g/mol')) &&
          table.filter((s) => s === String(n)).length === 3,
        id + ' 酯键结构、直链端基或封端成环守恒异常'
      )
    }
    const solubility = key('C01'),
      low = 14 + Math.log10((b ? 1e-35 : 1e-38) / 1e-5) / 3
    const upper = 14 + Math.log10(b ? 1e-14 / 0.01 : 1e-19 / 0.1) / 2
    need(
      text(scene(solubility, 1)).some((s) => s.endsWith('pH = ' + low)) &&
        text(scene(solubility, 2)).some((s) => s.endsWith('pH = ' + upper)) &&
        text(scene(solubility, 3)).includes(low + ' ≤ pH < ' + upper),
      solubility + ' 除铁条件或保留离子的开闭区间不对'
    )
    const assay = key('C10'),
      data = caseFiles[assay].art
    const molecules = Math.round(data.v / 22.4) / 2,
      weight = (data.w * 1000) / 44
    need(
      close(molecules, weight) &&
        text(scene(assay, 1)).includes(2 * molecules + ' mmol') &&
        text(scene(assay, 2)).includes(60 * molecules + ' mg') &&
        text(scene(assay, 3)).includes('原样品核对　' + molecules + ' mmol，' + 6 * molecules + '%'),
      assay + ' 两种测量的尿素含量不一致'
    )
    const vessel = read('C10-3', +b, 2)
    const volume = Array.from(
      vessel.querySelectorAll('rect[width="114"]'),
      (node) => +node.getAttribute('height')
    )
    const partial = Array.from(
      vessel.querySelectorAll('rect[x="147"][height="7"]'),
      (node) => +node.getAttribute('width')
    )
    need(
      volume.length === 2 &&
        partial.length === 2 &&
        volume[0] / volume[1] === (b ? 1 : 2) &&
        volume[0] * partial[0] === volume[1] * partial[1],
      '压缩或充氩时的体积与初始分压比例不符'
    )
    const id = b ? 'P05b' : 'P05a',
      file = caseFiles[id]
    const { U, B, d } = file.art
    const v = Math.sqrt(2 * U * 2e7),
      R = (v / (B * 2e7)) * 100,
      k = b ? 6.2 : 8
    const svg = scene(id, 3),
      path = trace(svg, 3.4),
      length = path.getTotalLength()
    const start = path.getPointAtLength(0),
      exit = path.getPointAtLength(length)
    const cx = start.x,
      cy = start.y + (b ? 1 : -1) * R * k
    const dy = d > R ? 2 * R : R - Math.sqrt(R * R - d * d)
    need(
      Math.abs(exit.x - cx - (b ? 0 : d * k)) < 0.05 &&
        Math.abs(exit.y - start.y - (b ? 1 : -1) * dy * k) < 0.05,
      id + ' 出射点或偏转方向不符'
    )
    for (let i = 0; i <= 50; i++) {
      const p = path.getPointAtLength((length * i) / 50)
      need(
        Math.abs(Math.hypot(p.x - cx, p.y - cy) - k * R) < 0.08 &&
          p.x >= cx - 0.01 &&
          p.x <= cx + d * k + 0.01,
        id + ' 圆弧半径或首个边界错误'
      )
    }
    need(text(svg).includes('向' + (b ? '下 ' : '上 ') + dy + ' cm'), id + ' 竖直位移标注')
    const energy = b ? 'P10b' : 'P10a',
      { n, f } = caseFiles[energy].art
    const levels = [0, -13.6, -3.4, -1.51, -0.85],
      values = text(scene(energy, 3))
    let pass = 0
    for (let i = 2; i <= n; i++)
      for (let j = 1; j < i; j++) {
        const delta = levels[i] - levels[j]
        need(values.includes(i + '→' + j) && values.includes(delta.toFixed(2)), energy + ' 能级差或谱线不全')
        pass += Number(delta >= f)
      }
    need(
      values.filter((v) => v === '可').length === pass &&
        values.includes('反压 ' + (levels[n] - levels[1] - f).toFixed(2) + ' V'),
      energy + ' 阈值筛选错误'
    )
    const chem = b ? 'C03b' : 'C03a',
      delta = b ? 2 * -396 - 2 * -297 : 2 * -46
    need(
      text(scene(chem, 0)).includes('ΔH = −' + Math.abs(delta)) &&
        text(scene(chem, 1)).includes(-delta / 2 + ' kJ'),
      chem + ' 生成焓或反应进度换算有误'
    )
    const tit = b ? 'C04b' : 'C04a',
      curve = trace(scene(tit, 3), 2.5)
    const pairs = curve.getAttribute('d').slice(1).split(/\s+/).map(Number)
    let last = b ? 14 : 0,
      half,
      equiv
    for (let i = 0; i < pairs.length; i += 2) {
      const x = (pairs[i] - 34) / 9,
        ph = (137 - pairs[i + 1]) / 8.1
      need((b ? last - ph : ph - last) >= -0.001, tit + ' 滴定曲线方向错误')
      if (Math.abs(x - 10) < 0.00001) half = ph
      if (Math.abs(x - 20) < 0.00001) equiv = ph
      last = ph
    }
    need(
      Math.abs(half - (b ? 9 : 5)) < 0.002 && Math.abs(equiv - (b ? 5.18 : 8.85)) < 0.025,
      tit + ' 半滴定点或等当点偏离'
    )
    const crystal = b ? 'C07b' : 'C07a',
      cell = scene(crystal)
    const counts = [0, 1, 2, 3].map((i) => cell.querySelectorAll('[data-site="' + i + '"]').length)
    need(counts.join() === (b ? '8,0,6,1' : '8,12,6,1'), crystal + ' 理想晶胞位点数错误')
    const mol = b ? 40 + 48 + 16 * 3 : 4 * (56 + 16)
    const density = mol / 6e23 / 4e-8 ** 3
    need(
      text(scene(crystal, 2)).includes('ρ = ' + density.toFixed(2) + ' g/cm³'),
      crystal + ' 晶胞质量或体积换算错误'
    )
  }
  const near = (a, b, tolerance = 0.012) => Math.abs(a - b) < tolerance
  const paths = (svg, w) => Array.from(svg.querySelectorAll('path[stroke-width="' + w + '"]'))
  const at = (path, t) => path.getPointAtLength(path.getTotalLength() * t)
  const vector = (path) => {
    const a = at(path, 0),
      b = at(path, 1)
    return { x: b.x - a.x, y: b.y - a.y }
  }
  // 从画出的三角形反求感应门的位移。模型和推导上峰顶所对应的时刻必须不变。
  for (const k of [2, 3]) {
    const chart = read('P02-1', 1, k),
      line = trace(chart, 2.8)
    const a = at(line, 0),
      b = at(line, 1),
      peak = at(line, 0.5)
    need(
      near(a.y, b.y) &&
        near((peak.x - a.x) / 54, 2) &&
        near((((b.x - a.x) / 54) * (a.y - peak.y)) / 100 / 2, 2) &&
        text(chart).includes(k === 2 ? 'vₘ ？' : '1 m/s'),
      '感应门速度三角形、时间或面积不符'
    )
  }
  // 接触力从一点出发，两个箭头等长反向。绘制斜坡时在同一局部坐标系下检查法向。
  for (const side of [0, 1]) {
    const model = read('P03-1', side, 2),
      forces = paths(model, 2.5).map(vector)
    need(
      forces.length === 2 &&
        near(forces[0].x, -forces[1].x) &&
        near(forces[0].y, -forces[1].y) &&
        (side ? forces[0].y < 0 && near(forces[0].x, 0) : forces[0].x < 0 && near(forces[0].y, 0)),
      '接触力方向或大小不符'
    )
  }
  // 取曲线的中点，验证塔边两处等势线的法向间距比，并检查线距沿水平方向递增。
  {
    const contours = paths(read('P09-3', 1), 1.8).filter((p) => p.getAttribute('d').includes('Q'))
    const centers = contours.map((p) => at(p, 0.5))
    need(
      centers.length === 6 &&
        centers.every((p, i) => near(p.y, 84, 0.04) && (!i || p.x > centers[i - 1].x)) &&
        near((centers[5].x - centers[4].x) / (centers[1].x - centers[0].x), 3),
      '等势线的法向间距比错误'
    )
  }
  // 同一组波形按传播方向追踪波峰，必须得到两个不同的最短传播距离。
  for (const side of [0, 1]) {
    const svg = read('P16-2', side),
      waves = paths(svg, 2.35)
    const [first, next] = Array.from(
      svg.querySelectorAll('circle[cy="50"][r="4"]'),
      (n) => +n.getAttribute('cx')
    )
    const waveLength = (at(waves[0], 1).x - at(waves[0], 0).x) / 2
    const period = ((side ? 0.25 : 0.5) * waveLength) / Math.abs(next - first)
    need(
      waves.length === 2 &&
        near((next - first) / waveLength, side ? -0.75 : 0.25) &&
        near(period, side ? 1 / 3 : 2) &&
        waves.every((curve, k) => near(at(curve, (k ? 2 : side ? 5 : 1) / 8).y, 50, 0.05)),
      '同相点、传播方向或周期间隔不符'
    )
  }
  // 平行板两外侧均为空气。两次折射必须恢复方向，板内角满足折射定律。
  {
    const rays = paths(read('P17-1', 0), 2.5).map(vector)
    const sin = (v) => v.x / Math.hypot(v.x, v.y)
    need(
      rays.length === 3 &&
        near(sin(rays[0]) / sin(rays[1]), 1.5) &&
        near(sin(rays[2]), sin(rays[0])) &&
        rays.every((v) => v.y > 0),
      '平行板内外的折射角或方向不符'
    )
  }
  // 箭杆在箭头底下提前收笔。使用箭头尖端的平移量测量完整向量。
  const arrowData = (svg) =>
    paths(svg, 2.5).map((path) => {
      const point = at(path, 0),
        head = path.nextElementSibling.transform.baseVal.getItem(0).matrix
      return { x: head.e - point.x, y: head.f - point.y, start: point }
    })
  {
    const chart = read('P14-3', 0),
      arrows = arrowData(chart)
    const v = arrows.filter((a) => near(a.start.y, 73)),
      p = arrows.filter((a) => near(a.start.y, 117))
    const masses = [...chart.querySelectorAll('text')].filter((n) => ['2m', 'm'].includes(n.textContent))
    const origin = +chart.querySelector('circle[r="18"]').getAttribute('cx')
    const [heavy, light] = masses.map((n) => +n.getAttribute('x') - origin)
    need(
      heavy < 0 &&
        near(2 * heavy + light, 0) &&
        v.length === 2 &&
        p.length === 2 &&
        near(v[0].x, -2 * v[1].x) &&
        v[0].x > 0 &&
        near(p[0].x, -p[1].x) &&
        p[0].x < 0,
      '分离后同一时刻的位移、速率比或动量抵消错误'
    )
  }
  {
    const frame = read('P19-1', 0)
    document.body.append(frame)
    const square = paths(frame, 6)[0].getBBox()
    frame.remove()
    const disk = frame.querySelector('circle[stroke-width="1.7"]'),
      r = +disk.getAttribute('r')
    const flow = arrowData(frame).sort((u, v) => u.start.y - v.start.y)
    need(
      near(square.width, 3 * r) &&
        near(square.height, 3 * r) &&
        near(square.x + square.width / 2, +disk.getAttribute('cx')) &&
        near(square.y + square.height / 2, +disk.getAttribute('cy')) &&
        flow[0].x < 0 &&
        flow[1].x > 0 &&
        text(frame).includes('E = πr²C') &&
        text(read('P19-1', 1)).includes('NBS / t'),
      '磁通面积、线框中的电流方向或线圈匝数错误'
    )
  }
  // 两段相同宽度的物质波图应分别完整容纳两个、二十个波长。
  {
    const waves = paths(read('P26-3', 1), 2.35)
    const cycles = waves.map((path) => {
      const pts = path
        .getAttribute('d')
        .match(/-?\d+(?:\.\d+)?/g)
        .map(Number)
      const y = pts.filter((_, i) => i % 2)
      return y.filter((v, i) => v < y[i - 1] && v < y[i + 1]).length
    })
    need(
      cycles.join() === '2,20' &&
        near(at(waves[0], 1).x - at(waves[0], 0).x, at(waves[1], 1).x - at(waves[1], 0).x),
      '电子波长与加速电压的平方根反比不符'
    )
  }
  {
    const chart = read('P32-1', 1),
      [a, b] = arrowData(chart),
      curve = paths(chart, 2.8)[0]
    const chord = Math.hypot(at(curve, 1).x - at(curve, 0).x, at(curve, 1).y - at(curve, 0).y)
    const speed = (v) => Math.hypot(v.x, v.y)
    const turn = Math.acos((a.x * b.x + a.y * b.y) / (speed(a) * speed(b)))
    need(
      near(speed(a), speed(b)) &&
        near(turn, Math.PI / 3, 0.0001) &&
        near(curve.getTotalLength() / chord, turn, 0.001) &&
        near(at(curve, 1).x, b.start.x) &&
        near(at(curve, 1).y, b.start.y),
      '匀强磁场中速度大小、转角或圆弧长度不符'
    )
    const speeds = arrowData(read('P32-1', 0))
    need(near(speeds[1].x, 2 * speeds[0].x), '四次加速后的速度没有加倍')
  }
  // 比较开环前后的氧原子。完全反应时每份负电荷对应一份氢氧化钠。
  for (const side of [0, 1]) {
    const start = text(read('C18-4', side, 0)),
      opened = text(read('C18-4', side, 2)),
      end = text(read('C18-4', side))
    const hydroxyl = (list) => list.filter((s) => ['HO', 'OH'].includes(s)).length
    const negative = end.filter((s) => ['COO⁻', '⁻O', 'O⁻'].includes(s)).length
    need(
      hydroxyl(start) === side * 2 &&
        hydroxyl(opened) === side * 2 + 1 &&
        hydroxyl(end) === 1 - side &&
        negative === (side ? 4 : 1) &&
        end.includes('COO⁻'),
      '开环造成的耗碱计量或电荷错误'
    )
  }
  // 氧化铝的两段色带必须共用质量刻度，不能只按百分数相减。
  {
    const figure = read('C08-2', 0)
    const [ore, solid, residue, rest] = Array.from(
      figure.querySelectorAll('rect[height="21"]'),
      (r) => +r.getAttribute('width')
    )
    need(
      near(ore / residue, 5 / 3) &&
        near(solid / ore, 0.3) &&
        near(rest / residue, 0.08) &&
        near(1 - rest / solid, 0.84),
      '原样与残渣的氧化铝量条或浸出率不符'
    )
  }
  // 铁配离子由五个碳端和一个氮端配位。按球心由内而外读出同一直线上的两个原子。
  {
    const figure = read('C15-5', 1)
    const atoms = Array.from(figure.querySelectorAll('text'), (e) => ({
      label: e.textContent,
      x: +e.getAttribute('x') - 92,
      y: +e.getAttribute('y') - 87 - 10.5 * 0.37,
    })).filter((a) => /^[CNO]$/.test(a.label))
    const distance = (a) => Math.hypot(a.x, a.y)
    const donors = atoms.filter((a) => near(distance(a), 37))
    const ligands = donors.map(
      (a) => a.label + atoms.find((b) => near((a.x * 67) / 37, b.x) && near((a.y * 67) / 37, b.y))?.label
    )
    need(
      atoms.length === 12 && ligands.sort().join() === 'CN,CN,CN,CN,CN,NO' && text(figure).includes('Fe　+2'),
      '铁配离子连接方式或形式氧化数错误'
    )
  }
  // 数实际画出的主链单键。二硫键不能混在主链里计数。
  {
    const peptides = read('C19-2', 1)
    const bonds = paths(peptides, 3.7)
    const lengths = [49, 115].map(
      (y) => bonds.filter((p) => near(at(p, 0).y, y) && near(at(p, 1).y, y)).length
    )
    need(
      lengths.join() === '20,29' && bonds.length === 49 && text(peptides).includes('共 49 个肽键'),
      '两条肽链的实际连接数不符'
    )
  }
  const silicon = read('C15-2', 1, 1)
  const coords = Array.from(silicon.querySelectorAll('[data-site="2"]'), (el) =>
    el.dataset.coord.split(' ').map(Number)
  )
  need(coords.length === 12 && new Set(coords.map((p) => p.join())).size === 12, 'V 面内位点数错误或重合')
  for (let axis = 0; axis < 3; axis++)
    for (const v of [0, 1]) {
      const face = coords.filter((p) => p[axis] === v)
      need(
        face.length === 2 &&
          face.every((p) => p[(axis + 2) % 3] === 0.5 && [0.25, 0.75].includes(p[(axis + 1) % 3])),
        '每面应含两个 V 位点'
      )
    }
  const spectrum = scene('C08a', 0)
  const peaks = Array.from(spectrum.querySelectorAll('path[stroke-width="2.2"]')).filter((e) =>
    e.getAttribute('d').includes('q8')
  )
  const areas = peaks.map((e) => {
    const total = e.getTotalLength()
    let a = e.getPointAtLength(0),
      area = 0
    for (let i = 1; i <= 250; i++) {
      const p = e.getPointAtLength((total * i) / 250)
      area += (p.x - a.x) * (118 - (a.y + p.y) / 2)
      a = p
    }
    return area
  })
  need(
    areas.length === 3 && areas.every((v, i) => Math.abs(v / areas[0] - i - 1) < 0.01),
    '氢谱峰面积与积分比不符'
  )

  // 按坐标、刻度和比例核算物理量
  // 折线图保留实际采样点，用这些点检查几何比例、曲线方程或面积。
  const nums = (path) =>
    path
      .getAttribute('d')
      .match(/-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/gi)
      .map(Number)
  const points = (path) => {
    const a = nums(path)
    need(!/[AHVQCSTZ]/i.test(path.getAttribute('d')) && a.length % 2 === 0, '不是绝对坐标采样线')
    return Array.from({ length: a.length / 2 }, (_, i) => ({ x: a[2 * i], y: a[2 * i + 1] }))
  }
  const query = (svg, s) => Array.from(svg.querySelectorAll(s))
  const attr = (svg, s, n) => query(svg, s).map((v) => +v.getAttribute(n))
  const fills = (svg, s) => query(svg, s).map((v) => v.getAttribute('fill'))
  const length = (v) => Math.hypot(v.x, v.y)
  const separation = (a, b) => Math.hypot(a.x - b.x, a.y - b.y)
  const cosBetween = (a, b) => (a.x * b.x + a.y * b.y) / (length(a) * length(b))
  const span = (p) => at(p, 1).x - at(p, 0).x
  const equalIntervals = (list) =>
    list.length >= 2 && list[1] > list[0] && list.every((v, i) => near(v, list[0] + i * (list[1] - list[0])))
  const crests = (p) => {
    const a = points(p)
    return a.filter(({ y }, i) => y < a[i - 1]?.y && y < a[i + 1]?.y)
  }
  const count = (svg, str) => text(svg).filter((s) => s === str).length
  const groupsAt = (svg, scale) =>
    query(svg, 'g[transform^="translate("]')
      .filter(
        (g) =>
          g.transform.baseVal.numberOfItems === 3 &&
          near(g.transform.baseVal.getItem(2).matrix.a, scale, 0.0001)
      )
      .map((g) => g.transform.baseVal.getItem(0).matrix)
      .map((m) => ({ x: m.e, y: m.f }))
  const plotBox = (path) => {
    const svg = path.ownerSVGElement
    document.body.append(svg)
    try {
      const { x, y, width, height } = path.getBBox()
      return { x, y, width, height }
    } finally {
      svg.remove()
    }
  }
  // 横纵轴互换后，同一条折线表示的运动快慢先后相反。
  for (const side of [0, 1]) {
    const fig = read('P01-2', side),
      [a, b] = paths(fig, 3.3),
      first = vector(a),
      next = vector(b)
    need(
      near(separation(at(a, 1), at(b, 0)), 0) &&
        near(first.x, next.x) &&
        first.x > 0 &&
        first.y < next.y &&
        next.y < 0 &&
        near(first.y / next.y, 3) &&
        text(fig).includes(side ? 'N' : 't / s') &&
        text(fig).includes(side ? 't' : 'x'),
      'P01-2 等横坐标增量与纵轴量不符'
    )
  }
  // 上升加速和下降减速都得到向上的速度增量。
  for (const side of [0, 1]) {
    const [v, w, dv] = arrowData(read('P04-2', side))
    need(
      [v, w, dv].every((a) => near(a.x, 0)) &&
        v.y * w.y > 0 &&
        (side ? v.y > 0 : v.y < 0) &&
        near(dv.y, w.y - v.y) &&
        dv.y < 0,
      'P04-2 两次速度及差向量不符'
    )
  }
  {
    const [slow, fast] = paths(read('P05-2', 0), 2.35).map(points)
    need(
      slow.length === fast.length &&
        slow.length > 30 &&
        slow.every(
          ({ x, y }, i) =>
            near(fast[i].y, y) &&
            near(((x - slow[0].x) * 4) / 3, fast[i].x - fast[0].x) &&
            near(y - slow[0].y, 94 * ((x - slow[0].x) / 180) ** 2)
        ),
      'P05-2 同高平抛在等时刻的高度或水平距离比错误'
    )
    const right = read('P05-2', 1),
      p = points(paths(right, 2.35)[0]),
      q = points(paths(right, 2.4)[0])
    need(
      near(separation(p.at(-1), q[0]), 0) &&
        near(q.at(-1).x - p[0].x, 2 * (p.at(-1).x - p[0].x)) &&
        [...p, ...q].every(({ x, y }) => near(y - p[0].y, 24 * ((x - p[0].x) / 120) ** 2)),
      'P05-2 同速平抛前段不重合或下落高度比错误'
    )
  }
  for (const id of ['P06-1', 'P07-2']) {
    const orb = read(id, 1),
      s = 'circle[stroke-width="1.9"]'
    const [r, R] = attr(orb, s, 'r').sort((a, b) => a - b)
    need(
      ['cx', 'cy'].every((k) => new Set(attr(orb, s, k)).size === 1) &&
        near(R / r, id === 'P06-1' ? Math.sqrt(3) : 4),
      id + ' 圆心或半径比不符'
    )
    if (id === 'P07-2') {
      const [v, u] = arrowData(orb)
      need(
        near(v.y ** 2 * r, u.y ** 2 * R) &&
          v.y * u.y < 0 &&
          near(v.x, 0) &&
          near(u.x, 0) &&
          near(v.start.x - u.start.x, R + r),
        'P07-2 速度不沿切线或不满足圆轨道速度关系'
      )
    }
  }
  {
    const fig = read('P08-4', 0),
      [block, board] = arrowData(fig),
      rel = span(paths(fig, 3.3)[0])
    need(near(block.x - board.x, rel) && near((rel / 50) * 4, 8), 'P08-4 相对位移及摩擦热不符')
    const climb = read('P08-4', 1),
      [up, down, a, b] = arrowData(climb)
    const [q1, q2] = attr(climb, 'rect[y="142"]', 'width').map((v) => v / 5)
    need(
      near(cosBetween(up, a), -1) &&
        near(cosBetween(down, b), -1) &&
        near(length(up), length(down)) &&
        near(length(a) / length(b), 4 / 2) &&
        near(q1 / q2, 4 / 2) &&
        near(q1 + q2, 18),
      'P08-4 两段摩擦力、路程和产热量条不符'
    )
  }
  {
    const fig = read('P10-3', 1),
      arc = points(paths(fig, 2.4)[0])
    const x = attr(fig, 'circle[r="4"]', 'cx')[0],
      y = attr(fig, 'circle[r="4"]', 'cy')[0]
    const t = x - arc[0].x,
      d = y - arc[0].y
    need(
      t > 0 &&
        d > 0 &&
        near(arc.at(-1).x - arc[0].x, 2 * t) &&
        arc.every((p) => near(p.y - arc[0].y, d * ((p.x - arc[0].x) / t) ** 2)),
      'P10-3 延长平行板后的偏移未按时间平方变化'
    )
  }
  {
    const [r, R] = attr(read('P11-1', 0), 'circle[stroke-width="2"]', 'r')
    need(near((R / r) ** 2, 4), 'P11-1 粗、细导线横截面积比错误')
    const battery = read('P12-1', 0),
      motor = read('P12-1', 1)
    const hours = query(battery, 'rect[width="7"][height="9"]').length * 20
    need(
      hours === (48 * 200) / 60 &&
        text(battery).includes(hours + ' h') &&
        text(motor).includes(100 * 5 - 5 ** 2 * 2 + ' W'),
      'P12-1 照明时长或机械输出功率有误'
    )
  }
  for (const [id, side, ratio] of [
    ['P13-2', 0, 30 / 3],
    ['P21-1', 1, Math.sqrt(4)],
  ]) {
    const [a, b] = paths(read(id, side), 2.35)
    need(
      near(span(a), span(b)) &&
        crests(a).length === 1 &&
        crests(b).length === ratio &&
        equalIntervals(crests(b).map((p) => p.x)),
      id + ' 波峰数、周期或等宽窗口错误'
    )
  }
  {
    const fig = read('P15-2', 1),
      p = paths(fig, 2)[0],
      q = paths(fig, 2.5)[0]
    need(
      [0, 0.5, 1].every((t) => near(at(p, t).x, at(q, t).x) && near(at(q, t).y - at(p, t).y, 23)),
      'P15-2 误差曲线没有保持斜率并等距平移'
    )
  }
  // 分别按等速、同压加速两种条件核对半圆轨迹，圆心取弦的中点。
  for (const side of [0, 1]) {
    const [a, b] = paths(read('P18-3', side), 2.5).slice(0, 2).map(points)
    const radius = (p) => (p[0].y - p.at(-1).y) / 2
    need(
      near(separation(a[0], b[0]), 0) &&
        near(radius(a) / radius(b), side ? Math.sqrt(12 / 13) : 11 / 10, 0.0001) &&
        [a, b].every((p) =>
          p.every(
            ({ x, y }) => x >= p[0].x && near(Math.hypot(x - p[0].x, y - p[0].y + radius(p)), radius(p))
          )
        ),
      'P18-3 入射点、圆轨迹或同位素半径比错误'
    )
  }
  {
    const period = paths(read('P20-1', 0), 2.35)[1]
    need(
      near(at(period, 0).y, at(period, 1).y) &&
        near(1000 / (span(period) / 8.4), 50) &&
        near(at(period, 0.5).y - at(period, 0).y, 88, 0.05),
      'P20-1 周期端点或频率不符'
    )
    const fig = read('P20-1', 1),
      signal = points(paths(fig, 2.5)[0]),
      mean = paths(fig, 2.2)[0]
    let area = 0
    for (let i = 1; i < signal.length; i++) {
      const a = signal[i - 1],
        b = signal[i]
      area += (b.x - a.x) * (135 - (b.y + a.y) / 2)
    }
    const p = area / (signal.at(-1).x - signal[0].x)
    need(
      near((p * 200) / 108, 100) && near(135 - p, at(mean, 0).y) && near(vector(mean).y, 0),
      'P20-1 瞬时功率曲线积分与平均功率标线不符'
    )
  }
  {
    const fig = read('P22-1', 0),
      line = paths(fig, 2.8)[0],
      dot = at(paths(fig, 2)[0], 0)
    const calibrated = at(line, (1.4 - 0.4) / (2 - 0.4))
    const marks = paths(read('P22-1', 1), 1.65).map((p) => at(p, 0).x)
    need(
      near(separation(calibrated, dot), 0) &&
        near(((dot.x - at(line, 0).x) / span(line)) * 8, 5) &&
        equalIntervals(marks) &&
        marks.length - 1 === (60 - 20) / 8,
      'P22-1 标定图插值或测距分格有误'
    )
  }
  {
    const fig = read('P23-2', 1)
    const area = (path) => {
      const pts = points(path)
      return (
        Math.abs(
          pts.reduce(
            (s, p, i) => s + p.x * pts[(i + 1) % pts.length].y - p.y * pts[(i + 1) % pts.length].x,
            0
          )
        ) / 2
      )
    }
    const ratio = area(paths(fig, 2.5)[0]) / area(paths(fig, 2)[0])
    const [s, S] = attr(fig, 'rect[x="221"]', 'width'),
      [d, D] = attr(fig, 'rect[x="224"]', 'width')
    need(
      near(ratio, 0.8, 0.0001) && near(S / s, ratio) && near(d / D, ratio),
      'P23-2 油膜实际轮廓面积和厚度的倒数关系不符'
    )
  }
  for (const side of [0, 1]) {
    const state = read('P24-1', side),
      [v, V] = attr(state, 'rect[width="76"]', 'height'),
      [, p, , P] = attr(state, 'rect[width="8"]', 'height')
    need(
      near(V / v, side ? 0.5 : 2) && near((P * V) / (p * v), side ? 1.5 : 1),
      'P24-1 气柱高度、压强柱和温度比不符'
    )
  }
  {
    const fig = read('P25-2', 0),
      box = plotBox(paths(fig, 2.4)[0])
    const [up, right, down, left] = arrowData(fig)
    need(
      near(((box.width / 64) * box.height) / 0.3, 400) &&
        up.x > 0 &&
        right.y > 0 &&
        down.x < 0 &&
        left.y < 0 &&
        near(up.start.y, box.y) &&
        near(down.start.y, box.y + box.height),
      'P25-2 循环方向或净功面积不符'
    )
  }
  {
    const fig = read('P27-1', 0),
      sites = groupsAt(fig, 16 / 15)
    const counts = attr(fig, 'rect[width="72"]', 'x').map(
      (x) => sites.filter((s) => s.x > x && s.x < x + 72).length
    )
    need(
      counts.join() === '16,8,4' && counts[2] / counts[0] === 0.5 ** (48 / 24),
      'P27-1 半衰期与剩余份数错误'
    )
    const ticks = fills(read('P28-1', 1), 'rect[width="4"][height="5"]')
    const used = ticks.filter((v) => v === ticks[0]).length
    need(ticks.length === 60 && 20 / (used / ticks.length) === 1200, 'P28-1 电表用时和平均功率换算有误')
  }
  {
    const [inRay, outRay] = arrowData(read('P29-1', 0)),
      [a, b] = arrowData(read('P29-1', 1))
    need(
      near(inRay.x / length(inRay), Math.sqrt(3) / 2, 0.0001) &&
        near(outRay.y, 0) &&
        near(inRay.start.x + inRay.x, outRay.start.x) &&
        near(inRay.start.y + inRay.y, outRay.start.y) &&
        near(cosBetween(a, b), Math.cos((2 * Math.PI) / 3), 0.0001),
      'P29-1 临界角、掠射方向或两极限光线夹角错误'
    )
  }
  {
    const grid = paths(read('P30-1', 0), 1.5).map((p) => at(p, 0).x)
    need(equalIntervals(grid) && 2 * (grid.length - 1) === 6, 'P30-1 实验室系与粒子系时间比错误')
    for (const s of [0, 1]) {
      const [left, right] = [0, 1].map((i) => arrowData(read('P31-2', i, s)))
      need(
        near(left[0].y, 0) &&
          near(right[0].y, 0) &&
          near(left[0].x / 4, 18) &&
          near(right[0].x / 6, 18) &&
          (s === 0 || (right[1].x < 0 && right[2].x > 0 && near(-right[1].x / right[2].x, 6 / 4))),
        'P31-2 两题初速度的共同刻度或乙题加速度的方向、比例错误'
      )
    }
    const [block, board] = paths(read('P31-2', 0), 2.6)
    const rel = plotBox(paths(read('P31-2', 1), 2.1)[0])
    need(
      near(separation(at(block, 1), at(board, 1)), 0) &&
        near(((-span(board) / 210) * vector(board).y) / 26 / 2, 1) &&
        near(((rel.width / 420) * rel.height) / 15 / 2, 1.8),
      'P31-2 共速时刻、板位移或相对速度图面积错误'
    )
  }
  {
    const fig = read('P33-2', 0),
      blocks = fills(fig, 'rect[width="18"][height="8"]')
    const slope = (svg) => {
      const a = vector(paths(svg, 2.5)[0])
      return (-a.y / a.x) * 1.5
    }
    const fixed = blocks.filter((c) => c === blocks.at(-1)).length
    need(
      blocks.length === 3 &&
        fixed === 2 &&
        near(1.5 / slope(fig) - fixed, 1) &&
        near(1 / slope(read('P33-2', 1)), 4),
      'P33-2 倒数图线的斜率或保护电阻扣除不符'
    )
  }

  // 从原子、配位和谱线读数核对化学模型
  // 原子数从左右（或上、下）两组模型中分别读取，避免不加区分地合计。
  const letters = (svg) =>
    query(svg, 'text').map((e) => ({ s: e.textContent, x: +e.getAttribute('x'), y: +e.getAttribute('y') }))
  const atomsIn = (svg, region) =>
    letters(svg)
      .filter((e) => region(e) && /^[A-Z][a-z]?$/.test(e.s))
      .map((e) => e.s)
      .sort()
      .join('')
  const dots = (svg, s) => query(svg, s).map((e) => ({ x: +e.getAttribute('cx'), y: +e.getAttribute('cy') }))
  {
    const fig = read('C01-4', 0)
    const species = [0, 1, 2, 3].map((k) =>
      atomsIn(fig, (p) => (p.x > 180 ? 2 : 0) + (p.y > 90 ? 1 : 0) === k)
    )
    const exchange = 4 / (4 - 2)
    need(
      species.join() === 'OOS,CO,S,COO' &&
        text(fig).includes('CO × ' + exchange) &&
        text(read('C01-4', 1)).includes(7 - 2 + ' × 2 = 2 × ' + (7 - 2)),
      'C01-4 氧原子转移和电子得失比不符'
    )
  }
  for (const side of [0, 1]) {
    const fig = read('C02-4', side),
      a = atomsIn(fig, (p) => p.x < 180),
      b = atomsIn(fig, (p) => p.x > 180)
    const oxygen = (s) => s.split('O').length - 1
    need(
      a === (side ? 'NOO' : 'NO') &&
        b === (side ? 'NNOOOO' : 'NNO') &&
        oxygen(b) - oxygen(a) === (side ? 2 : 0),
      'C02-4 模型中的氧原子数与混合组分不符'
    )
  }
  {
    const tubes = (stage) => read('C03-1', 1, stage)
    const red = 'path[fill="#bd3a30"]',
      yellow = 'path[fill="#edbe4d"]'
    const after = tubes(3)
    need(
      [0, 1, 2].every((k) => !tubes(k).querySelector(red)) &&
        after.querySelector('g[transform^="translate(66 130)"] ' + red) &&
        after.querySelector('g[transform^="translate(289 130)"] ' + yellow) &&
        count(after, 'Fe³⁺') === 1 &&
        count(after, '[Fe(CN)₆]³⁻') === 1,
      'C03-1 显色位置与游离铁离子不符，或观察结果提前出现'
    )
  }
  {
    const isotopes = groupsAt(read('C04-1', 0), 1.5)
    const electrons = dots(read('C04-1', 1), 'circle[r="3.1"]')
    const shells = [78, 278].flatMap((x) =>
      [22.5, 45].map((r) => electrons.filter((p) => near(separation(p, { x, y: 86 }), r)).length)
    )
    need(
      isotopes.filter((p) => p.x < 180).length === 2 &&
        isotopes.filter((p) => p.x > 180).length === 3 &&
        shells.join() === '2,6,2,8',
      'C04-1 氢核素质量数或氧离子分层电子数有误'
    )
  }
  {
    const fig = read('C05-2', 1)
    const products = [0, 1, 2].map((i) => atomsIn(fig, (p) => p.x > 275 && Math.floor((p.y - 12) / 52) === i))
    const bonds = paths(fig, 2.6).map(vector)
    need(
      products.join() === 'NOO,OO,HHO' &&
        bonds.length === 6 &&
        near(bonds[2].x, bonds[3].x) &&
        near(bonds[2].y, 0) &&
        near(bonds[3].y, 0) &&
        ['4HNO₃', '4NO₂', 'O₂', '2H₂O'].every((s) => text(fig).includes(s)),
      'C05-2 硝酸分解的分子组成、氧气双键或计量数错误'
    )
  }
  {
    const [begin, end] = paths(read('C06-1', 0), 3),
      [raw, atoms, product] = paths(read('C06-1', 1), 2.5)
    const dy = (a, b) => at(a, 0).y - at(b, 0).y
    need(
      near(dy(begin, end) / 0.4, 39 + 249 - 10) &&
        near(dy(raw, atoms) / 0.06, 1350) &&
        near(dy(atoms, product) / 0.06, -1870) &&
        near(dy(raw, product) / 0.06, -520),
      'C06-1 分步能量与总焓变的大小或符号不符'
    )
    const soap = read('C07-3', 0),
      bonds = paths(soap, 2).map(vector)
    need(
      count(soap, 'OH') === 3 &&
        count(soap, 'COONa') === 3 &&
        count(soap, 'CH₂') === 2 &&
        count(soap, 'CH') === 1 &&
        bonds.filter((d) => near(d.x, 0)).length === 2 &&
        bonds.filter((d) => near(d.y, 0)).length === 6,
      'C07-3 皂化产物的羟基数、羧酸盐数或碳链错误'
    )
  }
  {
    const [forward, reverse, total] = arrowData(read('C09-1', 0)),
      [unit] = arrowData(read('C09-1', 1))
    need(
      near(-forward.y / 0.79, 42.4) &&
        near(-reverse.y / 0.79, 139.9) &&
        near(forward.y - reverse.y, total.y) &&
        near(-total.y / 0.79, 42.4 - 139.9) &&
        near(-unit.y / 36, 1.59 - -1.1),
      'C09-1 正逆活化能和能垒高度错误'
    )
    const buf = read('C11-4', 1),
      [acid, base] = paths(buf, 1.25)
        .filter((p) => span(p) > 30)
        .map(span)
    const [tick, next] = paths(buf, 1.55).map((p) => at(p, 0).x)
    need(
      near(acid / (base + acid), 0.12, 0.0001) &&
        near(next - tick, acid) &&
        near(base / acid, 7 + 1 / 3) &&
        near((1e-6 * base) / acid, 7.3e-6, 5e-8),
      'C11-4 酸碱分数、分格或平衡常数不符'
    )
  }
  {
    const electrons = groupsAt(read('C12-3', 0), 5 / 6)
    const [total, ethylene, formate] = attr(read('C12-3', 1), 'rect[height="22"]', 'width')
    need(
      electrons.length === 5 - -3 &&
        near(0.8 / electrons.length, 0.1) &&
        near(ethylene / total, 0.24) &&
        near(formate / total, 0.08) &&
        near(ethylene / 12 / (formate / 2), 1 / 2),
      'C12-3 电子转移数、分流或产物量比错误'
    )
  }
  for (const side of [0, 1]) {
    const fig = read('C13-1', side),
      orbitals = paths(fig, 1.7).map((p) => at(p, 0).x)
    const electrons = paths(fig, 2)
    const slots = orbitals.map((x) =>
      electrons
        .filter((p) => at(p, 0).x > x && at(p, 0).x < x + 29)
        .map((p) => (vector(p).y < 0 ? '↑' : '↓'))
        .join('')
    )
    need(
      slots.join() === (side ? '↑↓,↑,↑,↑,↑,' : '↑↓,↑,↑,↑,↑,↑↓') && 18 + electrons.length === 26 - 2 * side,
      'C13-1 轨道填充、自旋或失电子顺序错误'
    )
    const molecule = read('C14-1', side),
      bonds = paths(molecule, 2.6).map(vector)
    const angle = (Math.acos(cosBetween(bonds[0], bonds.at(-1))) * 180) / Math.PI
    need(
      query(molecule, 'ellipse[rx="17"]').length === 1 + side &&
        query(molecule, 'circle[r="3"]').length === 2 + 2 * side &&
        bonds.length === (side ? 2 : 4) &&
        near(angle, side ? 104.5 : 120, 0.15),
      'C14-1 孤电子对、连接方式或键角不符'
    )
  }
  {
    const mass = read('C16-2', 0),
      ticks = paths(mass, 1.5).map((p) => at(p, 0).x)
    const peak = at(paths(mass, 3.1)[0], 0),
      hydrogen = read('C16-2', 1)
    const integral = paths(hydrogen, 1.9).map((p) =>
      points(p).reduce((sum, b, i, pts) => {
        if (!i) return sum
        const a = pts[i - 1]
        return sum + (b.x - a.x) * (134 - (a.y + b.y) / 2)
      }, 0)
    )
    need(
      equalIntervals(ticks) &&
        near((10 * (peak.x - ticks[0])) / (ticks[1] - ticks[0]), 46) &&
        integral.length === 3 &&
        integral.every((s, i) => near(s / integral[2], 3 - i)),
      'C16-2 分子离子的质荷比或氢谱峰面积错误'
    )
  }
  // 按键线式的实际端点建立碳骨架，求最长简单路径，再检查序号较小的一端。
  for (const side of [0, 1]) {
    const fig = read('C17-1', side),
      graph = new Map()
    const key = (p, f) => {
      const { x, y } = at(p, f)
      return Math.round(x) + ',' + Math.round(y)
    }
    for (const p of paths(fig, 2.8)) {
      for (const i of [0, 1]) {
        const a = key(p, i),
          b = key(p, 1 - i)
        if (!graph.has(a)) graph.set(a, new Set())
        graph.get(a).add(b)
      }
    }
    function longest(v, seen = new Set()) {
      const next = new Set(seen).add(v)
      return 1 + Math.max(0, ...[...graph.get(v)].filter((w) => !next.has(w)).map((w) => longest(w, next)))
    }
    const marked = paths(fig, 6),
      sequence = [key(marked[0], 0), ...marked.map((p) => key(p, 1))]
    const branches = sequence.map((v, i) => (graph.get(v)?.size === 3 ? i + 1 : 0)).filter(Number)
    need(
      graph.size === (side ? 5 : 8) &&
        sequence.length === Math.max(...[...graph.keys()].map((v) => longest(v))) &&
        marked.every((p, i) => key(p, 0) === sequence[i] && graph.get(sequence[i]).has(sequence[i + 1])) &&
        branches.join() === (side ? '2' : '2,4'),
      'C17-1 主链长度或取代基的位置错误'
    )
  }
  {
    const chain = read('C20-2', 0),
      beads = groupsAt(chain, 5 / 3),
      water = groupsAt(chain, 1).filter((p) => p.y === 119)
    const diol = read('C20-2', 1)
    need(
      beads.length === 10 &&
        water.length === beads.length - 1 &&
        water.every((p, i) => near(p.x, (beads[i].x + beads[i + 1].x) / 2)) &&
        ['CH₂', 'H', 'O'].every((s) => count(diol, s) === 2) &&
        paths(diol, 2.4).length === 4,
      'C20-2 端基或逐次缩合失水数错误'
    )
    const [pure, other] = attr(read('C21-1', 0), 'rect[y="32"][height="6"]', 'width')
    const crystal = read('C21-1', 1),
      waterMass = attr(crystal, 'rect[height="24"]', 'width')[0]
    need(
      near(pure / (pure + other), ((0.466 / 233) * 244) / 0.5, 0.0001) &&
        waterMass / 18 === Math.round((262 * 0.12) / (1 - 0.12) / 18),
      'C21-1 水合物纯度或结晶水份数不符'
    )
  }
  {
    const fig = read('C22-1', 1),
      [a, b] = attr(fig, 'rect[x="92"][height="5"]', 'width')
    const [c, d] = attr(fig, 'rect[y="91"]', 'width')
    need(
      near(a / b, 0.9 / 0.6) && near(c / (c + d), 0.9 / 1.5) && near(d / (c + d), 0.6 / 1.5),
      'C22-1 两处碳源与总排放占比不符'
    )
    const blind = read('C23-1', 0, 1),
      visible = read('C23-1', 0)
    need(
      count(blind, '≈ 7') === 0 &&
        count(visible, '≈ 7') === 2 &&
        ['KCl', 'NaNO₃'].every((s) => count(visible, s) === 1) &&
        query(visible, 'rect[width="56"][height="23"]').length === 2,
      'C23-1 酸度计的数量、读数或展示时机不符'
    )
  }
  {
    const limit = read('C24-2', 0),
      full = span(paths(limit, 2.2)[0]),
      bar = attr(limit, 'rect[x="135"][y="92"][height="9"]', 'width')[0]
    const heat = paths(read('C24-2', 1), 2.7)[0]
    need(
      near((bar / full) * 10, 2.7) &&
        Array.from({ length: 20 }, (_, i) => [at(heat, i / 20), at(heat, (i + 1) / 20)]).every(
          ([a, b]) => a.x < b.x && a.y > b.y
        ),
      'C24-2 限量刻度或溶解度随温度变化的方向错误'
    )
    const titr = read('C25-2', 0),
      sample = read('C25-2', 1, 0),
      vol = paths(read('C25-2', 1), 1.25)
    need(
      ['等体积水样', '等量氧化剂', '滴定液用量', '15 mL', '10 mL'].every((t) => text(sample).includes(t)) &&
        count(sample, '过量') === 2,
      'C25-2 水样体积、氧化剂投入量和滴定液用量未分开标注'
    )
    const diff = at(vol.at(-1), 1).x - at(vol.at(-1), 0).x
    need(
      count(titr, 'S') === 3 &&
        near(0.002 * 0.01 * count(titr, 'S') * 32 * 1000, 1.92) &&
        near(diff / 10, 15 - 10),
      'C25-2 直接滴定计量或剩余量差错误'
    )
  }
  {
    const fig = read('C26-1', 0),
      na = letters(fig).filter((p) => p.s === 'Na' && p.x > 50).length
    const empty = query(fig, 'circle[r="10"]').length,
      oxygen = count(fig, 'O²⁻')
    const other = read('C26-1', 1),
      vacancies = dots(other, 'circle[r="17"]')
    need(
      na + empty === 10 &&
        near(oxygen * 2 - na / (na + empty), 5.3) &&
        vacancies.length === count(other, 'Ce⁴⁺') &&
        vacancies.length === count(other, 'La³⁺') &&
        vacancies.length === count(other, 'Li⁺') &&
        vacancies.length === 2,
      'C26-1 钠占位率、钨的平均价态或电荷补偿空位错误'
    )
  }

  // 运动与电路
  // 运动、受力和能量。示意公路没有按比例绘制，只核验曲线和直线的起止点。
  {
    const [up, down] = arrowData(read('P01-1', 0))
    const road = read('P01-1', 1),
      route = paths(road, 10)[0],
      line = paths(road, 1.7)[0]
    need(
      up.y < 0 &&
        near(up.y + down.y, 0) &&
        near(up.x, 0) &&
        near(down.x, 0) &&
        [0, 1].every((t) => near(separation(at(route, t), at(line, t)), 0)) &&
        route.getTotalLength() > line.getTotalLength(),
      'P01-1 往返的净位移或道路起讫点错误'
    )
    for (const side of [0, 1]) {
      const fig = read('P02-2', side),
        line = paths(fig, 3)[0]
      const [x, y, u, v, stop] = nums(line)
      const dt = (u - x) / 80,
        unit = side ? 3 : 8
      const area = (dt * (131 - (y + v) / 2)) / unit
      need(
        near(dt, 2) &&
          near((131 - v) / unit, side ? 10 : 0) &&
          near(area, side ? 40 : 10) &&
          (side || near((stop - x) / 80, 3)) &&
          text(fig).includes(area + ' m'),
        'P02-2 制动时间、停车后的水平段或位移面积有误'
      )
    }
    const [a, b] = arrowData(read('P02-3', 0)),
      graph = read('P02-3', 1)
    const v = paths(graph, 3.1)[0],
      zero = at(paths(graph, 1.7)[0], 0).y
    need(
      a.y > 0 &&
        near(a.y, b.y) &&
        near(a.x, 0) &&
        near(b.x, 0) &&
        at(v, 0).y < zero &&
        at(v, 1).y > zero &&
        near(at(v, 0.5).y, (at(v, 0).y + at(v, 1).y) / 2),
      'P02-3 自由落体或竖直上抛的速度变化错误'
    )
  }
  {
    const [n, t, g] = arrowData(read('P03-2', 0)),
      [, push, friction] = arrowData(read('P03-2', 1))
    need(
      [n, t, g].every((v) => near(v.x, 0)) &&
        near(n.y + t.y + g.y, 0) &&
        push.x < 0 &&
        near(push.x, -friction.x),
      'P03-2 静止物体的竖直或水平合力非零'
    )
    const [a, vertical, b] = arrowData(read('P03-3', 0)),
      [x, y, sum] = arrowData(read('P03-3', 1))
    need(
      near(cosBetween(a, vertical), 0.5) &&
        near(a.y, vertical.y) &&
        near(a.x, -b.x) &&
        near(length(a), 2 * length(vertical)) &&
        near(x.x, sum.x) &&
        near(y.y, sum.y) &&
        near(length(x), 75) &&
        near(length(y), 100) &&
        near(length(sum), 125),
      'P03-3 绳张力分解或合力三角形错误'
    )
    const [thrust, weight, net] = arrowData(read('P04-1', 0)),
      [v, w, f, h, first, last] = arrowData(read('P04-1', 1))
    need(
      near(thrust.y + weight.y, net.y) &&
        near((-net.y * 1e5) / 5e5, 2) &&
        v.x > w.x &&
        w.x > 0 &&
        f.x < h.x &&
        h.x < 0 &&
        near(f.x / h.x, first.x / last.x),
      'P04-1 推力合成或阻力与加速度的比例有误'
    )
  }
  {
    const [n, g] = arrowData(read('P04-3', 0)),
      [, , N, f, G] = arrowData(read('P04-3', 1))
    const angle = (17 * Math.PI) / 180
    need(
      near(n.y + g.y, 0) &&
        near(-N.y, G.y * Math.cos(angle)) &&
        near(f.x, G.y * Math.sin(angle)) &&
        near(N.x, 0) &&
        near(f.y, 0),
      'P04-3 传送带局部坐标系中重力分解错误'
    )
    const [pull, resist, v] = arrowData(read('P04-4', 0)),
      [, limit, accel] = arrowData(read('P04-4', 1))
    need(
      near(pull.x, -resist.x) &&
        v.x > 0 &&
        limit.x < 0 &&
        accel.x < 0 &&
        text(read('P04-4', 1)).some((s) => s.endsWith(0.2 * 10 + ' m/s²')),
      'P04-4 匀速平衡或临界静摩擦方向不符'
    )
    const path = read('P05-1', 0),
      [east, north, diagonal] = arrowData(path)
    const [earth, mars, , , relative] = arrowData(read('P05-1', 1))
    need(
      near(east.x / 18, 8) &&
        near(-north.y / 18, 6) &&
        near(length(diagonal) / 18, 10) &&
        near(diagonal.x, east.x) &&
        near(diagonal.y, north.y) &&
        paths(path, 2.1).length + 1 === 5 &&
        near(cosBetween(earth, mars), -1) &&
        near(relative.y, earth.y - mars.y),
      'P05-1 位移分格、两星速度方向或相对速度错误'
    )
  }
  {
    const ice = read('P05-3', 0),
      [a, b] = arrowData(ice),
      [p, q] = paths(ice, 2.1).map(points)
    const seed = read('P05-3', 1),
      [horizontal, slant, top] = arrowData(seed)
    const one = paths(seed, 2.35)[0],
      two = paths(seed, 2.4)[0]
    need(
      near(a.y, b.y) &&
        p.length === q.length &&
        p.every(({ x, y }, i) => near(y, q[i].y) && near(((x - p[0].x) * b.x) / a.x, q[i].x - q[0].x)) &&
        [0, 1].every((t) => near(separation(at(one, t), at(two, t)), 0)) &&
        near(slant.x, top.x) &&
        near(top.y, 0) &&
        near(slant.y / slant.x, -128 / 239) &&
        near((horizontal.x / top.x) ** 2, 189 / 61),
      'P05-3 等时竖直分量或最高点水平速度错误'
    )
    for (const side of [0, 1]) {
      const fig = read('P06-2', side),
        road = points(paths(fig, 7)[0]),
        [v, g] = arrowData(fig)
      const peak = road.reduce((low, p) => (p.y < low.y ? p : low))
      need(
        near(g.x, 0) &&
          g.y > 0 &&
          near(v.y, 0) &&
          (side ? v.start.y > peak.y : v.start.y < peak.y) &&
          text(fig).includes('v ' + (side ? '≥' : '≤') + ' √(gR)'),
        'P06-2 顶点接触的一侧或临界速度不等号错误'
      )
    }
    const orbit = read('P07-1', 0),
      [R] = attr(orbit, 'circle[stroke-width="1.9"]', 'r')
    const [cx] = attr(orbit, 'circle[stroke-width="1.9"]', 'cx'),
      [cy] = attr(orbit, 'circle[stroke-width="1.9"]', 'cy')
    const moon = read('P07-1', 1),
      weight = vector(paths(moon, 2.5)[0])
    need(
      points(paths(orbit, 2.1)[0]).every((p) => near(separation(p, { x: cx, y: cy }), R)) &&
        near(weight.x, 0) &&
        weight.y > 0,
      'P07-1 行星圆轨道与中心的距离或重力方向不符'
    )
    // 月球图元以半径 16 个像素格为单位，球心由图元自身的变换给出。
    const surface = moon
        .querySelector('g[transform] > g[data-material]')
        .parentNode.transform.baseVal.consolidate().matrix,
      center = { x: surface.e, y: surface.f },
      radius = paths(moon, 4)[0],
      mark = moon.querySelector('circle[r="3.5"]')
    need(
      near(+mark.getAttribute('cx'), center.x) &&
        near(+mark.getAttribute('cy'), center.y) &&
        near(separation(at(radius, 0), center), 0) &&
        near(separation(at(radius, 1), center), 16 * Math.hypot(surface.a, surface.b)) &&
        paths(moon, 2).some(
          (p) =>
            p.getAttribute('d') === radius.getAttribute('d') &&
            p.getAttribute('stroke') !== radius.getAttribute('stroke')
        ) &&
        query(moon, 'text[stroke]')
          .map((t) => t.textContent)
          .sort()
          .join() === 'M,R',
      'P07-1 月面半径须由球心指到表面，质量与半径的标注须有衬边'
    )
  }
  {
    const motor = read('P08-1', 0),
      curve = points(paths(motor, 2.7)[0]),
      [a, b] = arrowData(motor)
    const hoist = paths(read('P08-1', 1), 3)[0]
    need(
      curve.every((p) => near((p.x - 51) * (138 - p.y), 4800, 0.16)) &&
        a.y < b.y &&
        b.y < 0 &&
        near(at(hoist, 0).x, 55) &&
        near(at(hoist, 0).y, 137) &&
        vector(hoist).y < 0,
      'P08-1 恒功率牵引力曲线或匀加速提升功率线错误'
    )
    const loss = paths(read('P08-2', 1), 1.25).find((p) => near(span(p), 0))
    need(
      near(vector(loss).y * 25, 50 * 10 * 5 - (50 * 8 ** 2) / 2) &&
        text(read('P08-2', 0)).includes('座位做功 ' + (50 * 40 ** 2) / 2000 + ' kJ'),
      'P08-2 动能、势能差与克服阻力做功不符'
    )
    const left = read('P08-3', 0),
      [, , , initial, final] = arrowData(left),
      arc = paths(left, 2.4)[0]
    const right = read('P08-3', 1),
      speeds = arrowData(right).map(length)
    need(
      near(at(arc, 0).y, at(arc, 1).y) &&
        length(initial) > length(final) &&
        speeds.length === 3 &&
        speeds.every((v) => near(v, speeds[0])) &&
        paths(right, 1.8).every((p) => near(at(p, 0).y, 67) && near(at(p, 1).y, 143)),
      'P08-3 等高有阻力运动或等初速无阻力运动的端点错误'
    )
  }
  // 逐次接触的每一步都要守恒，未接触的球不能同时参与均分。
  {
    const charges = (k) =>
      letters(read('P09-1', 1, k))
        .filter((e) => e.y === 85)
        .map((e) => Number(e.s.replace('−', '-')))
    const [a, b, c] = charges(0),
      [x, y, z] = charges(2),
      [u, v, w] = charges(3)
    need(
      a === 4 &&
        b === 0 &&
        c === -10 &&
        x === y &&
        x + y === a + b &&
        z === c &&
        x === u &&
        v === w &&
        v + w === y + z,
      'P09-1 小球先后接触的电量或守恒关系错误'
    )
    const [weight, field, net] = arrowData(read('P09-2', 0)),
      [f, F, h, H] = arrowData(read('P09-2', 1))
    need(
      weight.y > 0 &&
        near(-field.y, 2 * weight.y) &&
        near(net.y, weight.y + field.y) &&
        near(f.x, -h.x) &&
        near(f.y, h.y) &&
        near(f.x, 4 * F.x) &&
        near(h.y, 4 * H.y),
      'P09-2 电压加倍后的合力或距离加倍后的平方反比错误'
    )
    const equi = read('P10-1', 0),
      arc = paths(equi, 4)[0],
      [motion] = arrowData(equi)
    const steps = paths(read('P10-1', 1), 2).map((path) => at(path, 0).x)
    need(
      near(separation(at(arc, 0), motion.start), 0) &&
        near(vector(arc).x, motion.x) &&
        near(vector(arc).y, motion.y) &&
        steps.length === 3 &&
        equalIntervals(steps) &&
        text(read('P10-1', 1)).some((s) => s.endsWith('−4 eV')),
      'P10-1 等势端点、电势步长或电子做功符号错误'
    )
  }
  {
    const distrib = (k) => {
      const charges = groupsAt(read('P10-2', 1, k), 1).filter((p) => p.y === 53 || p.y === 117)
      return [53, 117].flatMap((y) =>
        [false, true].map((right) => charges.filter((p) => p.y === y && p.x > 180 === right).length)
      )
    }
    need(
      distrib(0).join() === '4,0,4,0' &&
        distrib(3).join() === '2,2,2,2' &&
        count(read('P10-2', 1), 'U / 2') === 2,
      'P10-2 并联电容器的电荷分配错误'
    )
    const serial = read('P11-2', 0),
      parallel = read('P11-2', 1)
    const nodes = dots(parallel, 'circle[r="3.5"]')
    need(
      nodes.length === 2 &&
        nodes[0].x < 170 &&
        nodes[1].x > 170 &&
        near(nodes[0].y, nodes[1].y) &&
        text(serial).includes((1 / 0.0005 - 200).toString().replace(/(\d)(\d{3})$/, '$1 $2') + ' Ω') &&
        text(parallel).includes('R = ' + (190 * 50) / (1000 - 50) + ' Ω'),
      'P11-2 表头改装支路或附加电阻有误'
    )
    for (const side of [0, 1]) {
      const circuit = read('P11-3', side),
        branch = paths(circuit, 3.5)[1]
      const [a] = dots(circuit, 'circle[stroke-width="2.3"]')
      const start = at(branch, 0),
        end = at(branch, 1)
      need(
        start.x < end.x &&
          near(start.y, end.y) &&
          near(a.y, start.y) &&
          (side ? a.x > start.x && a.x < end.x : a.x < start.x),
        'P11-3 电压表跨接位置与电流表内外接不符'
      )
    }
    const test = read('P12-2', 1),
      [small, large] = attr(test, 'rect[x="234"][height="5"]', 'width')
    const ratio = large / small,
      r = (10 * (2 - ratio)) / (2 * ratio - 2)
    need(
      near(ratio, 1.5) &&
        text(test).includes('r = ' + r + ' Ω') &&
        text(read('P12-2', 0)).includes(((1.5 - 1.2) / 0.12).toFixed(2) + ' Ω'),
      'P12-2 两种电源的内阻或电流比错误'
    )
    const chart = read('P12-3', 0),
      a = paths(chart, 2.8)[0],
      b = paths(chart, 2.4)[0]
    const fig = read('P12-3', 1),
      [i, j] = paths(fig, 2.7),
      line = paths(fig, 2.2)[0]
    const [inner, extra] = attr(fig, 'rect[y="44"][height="8"]', 'width')
    need(
      near(separation(at(a, 1), at(b, 1)), 0) &&
        at(b, 0).y < at(a, 0).y &&
        near(separation(at(i, 0), at(line, 0)), 0) &&
        near(separation(at(j, 1), at(line, 1)), 0) &&
        near((inner + extra) / 20, 1.8 / 0.4) &&
        near(extra / 20, 2),
      'P12-3 修正后图线的截距取法或保护电阻读数错误'
    )
  }

  // 波动、电磁学、热学与近现代物理
  {
    const flux = read('P13-1', 1),
      [r, x] = attr(flux, 'ellipse[fill="none"]', 'rx')
    const [major, minor] = paths(flux, 3.4).map(span),
      edge = vector(paths(flux, 4)[0])
    need(
      near(x / r, Math.cos(Math.PI / 3)) &&
        near(major, 2 * r) &&
        near(minor, 2 * x) &&
        near(edge.x, 0) &&
        near(edge.y, 2 * r),
      'P13-1 线圈投影的半轴或侧向轮廓有误'
    )
    const [v, w, weight, contact] = arrowData(read('P14-1', 0))
    const [fall, impact] = arrowData(read('P14-1', 1))
    need(
      near(v.x, w.x) &&
        near(v.y, w.y) &&
        near(weight.y, -contact.y) &&
        weight.y > 0 &&
        fall.y > 0 &&
        impact.y < 0 &&
        text(read('P14-1', 1)).some((s) => s.replaceAll(' ', '') === (3 * 10) / 0.01 + 'N'),
      'P14-1 匀速时的冲量平衡或碰撞平均力错误'
    )
    const [a, b] = arrowData(read('P14-2', 0)),
      [heavy, after, light] = arrowData(read('P14-2', 1))
    need(
      near(a.x, b.x) &&
        a.x > 0 &&
        b.start.x > a.start.x &&
        near(after.x, heavy.x) &&
        near(light.x, 2 * heavy.x),
      'P14-2 等质量交换速度或大质量极限速度不符'
    )
  }
  {
    const fig = read('P15-1', 1),
      [a, b, c] = dots(fig, 'circle[r="3.6"]')
    const osc = trace(fig, 2.5)
    need(
      near(a.y, b.y) &&
        near((a.y + c.y) / 2, 94) &&
        near((c.x - a.x) / (b.x - a.x), 1.5) &&
        points(osc).every((p) => near(p.y, 94 + 40 * Math.cos(((p.x - a.x) * Math.PI * 2) / (b.x - a.x)))) &&
        vector(paths(fig, 2.5).at(-1)).y > 0,
      'P15-1 振子相位、平衡位置或回复加速度错误'
    )
    const time = read('P16-1', 0),
      samples = points(paths(time, 2.35)[0])
    const space = read('P16-1', 1),
      [prior, after] = paths(space, 2.35),
      [move, particle] = arrowData(space)
    need(
      samples[1].y < samples[0].y &&
        arrowData(time)[0].y < 0 &&
        move.x > 0 &&
        particle.y > 0 &&
        near(at(prior, 0.5).y, particle.start.y, 0.05) &&
        near(points(after).find((p) => near(p.x, particle.start.x))?.y, particle.start.y + particle.y, 0.04),
      'P16-1 时间图和空间图的振动方向不符'
    )
    for (const side of [0, 1]) {
      const [x, y, z] = paths(read('P16-3', side), 2.35).map(points),
        zero = side ? 86 : 87
      need(
        x.length === y.length &&
          x.length > 30 &&
          x.every((p, i) => near(p.x, y[i].x) && near(p.y + y[i].y - zero, side ? z[i].y : zero)) &&
          (!side || near(Math.max(...x.map((p) => p.y - zero)) / Math.max(...z.map((p) => p.y - zero)), 3)),
        'P16-3 图上各时刻的波叠加不符'
      )
    }
  }
  for (const side of [0, 1]) {
    const stripes = (k) => attr(read('P17-2', side, k), 'rect[width="18"][height="2"]', 'y')
    const old = stripes(0),
      updated = stripes(3)
    need(
      equalIntervals(old) &&
        equalIntervals(updated) &&
        near((updated[1] - updated[0]) / (old[1] - old[0]), side ? 1 : 2),
      'P17-2 转动偏振片或改变缝距后的条纹间隔不符'
    )
    const field = read('P18-2', side),
      [v, f] = arrowData(field)
    need(
      v.y > 0 &&
        near(cosBetween(v, f), 0) &&
        (side ? f.x < 0 : f.x > 0) &&
        paths(field, 2.3).length === (side ? 1 : 2),
      'P18-2 电荷正负与磁场力方向错误'
    )
  }
  {
    const fig = read('P18-1', 1),
      [slope] = arrowData(fig),
      line = vector(paths(fig, 2.8)[0])
    const rect = plotBox(paths(fig, 1.9)[0])
    need(
      near(cosBetween(slope, line), 1) && near(-line.y / line.x, rect.height / rect.width) && line.y < 0,
      'P18-1 安培力与电流的斜率三角形不符'
    )
    const loop = read('P19-2', 0),
      [v, i] = arrowData(loop),
      [, , electric, magnetic] = arrowData(read('P19-2', 1))
    need(
      v.x > 0 &&
        i.y < 0 &&
        near(electric.y, -magnetic.y) &&
        near(electric.x, 0) &&
        near(magnetic.x, 0) &&
        text(loop).includes((1 * 0.5 * 4) / 2 + ' A') &&
        text(read('P19-2', 1)).includes('I = 0'),
      'P19-2 闭路电流或开路受力平衡错误'
    )
    const [coil, lamp] = arrowData(read('P19-3', 0)),
      [, turn] = arrowData(read('P19-3', 1, 2)),
      [, zero] = arrowData(read('P19-3', 1))
    need(
      coil.y > 0 &&
        lamp.y < 0 &&
        turn.x > 0 &&
        zero.y < 0 &&
        near(zero.x, 0) &&
        near(turn.start.x, zero.start.x),
      'P19-3 断开后线圈的电流或磁通量稳定后指针位置错误'
    )
    const cells = fills(read('P20-2', 1), 'rect[width="10"][height="10"]')
    need(
      cells.length === 4 &&
        cells.filter((v) => v === cells[0]).length / cells.length === (1 / 2) ** 2 &&
        text(read('P20-2', 0)).includes(((15400 * 0.01) / 220).toFixed(2) + ' A'),
      'P20-2 原边电流或输电损耗比例错误'
    )
  }
  {
    const fig = read('P21-2', 1),
      [d, D] = paths(fig, 1.25)
        .map(span)
        .filter((w) => w > 0),
      [go, back] = arrowData(fig)
    need(
      near(go.x, -back.x) &&
        near(D / d, 1.5) &&
        near(d, attr(fig, 'rect[y="27"]', 'width')[0]) &&
        text(read('P21-2', 0)).includes(((3e8 / 1e12) * 1e3).toFixed(2) + ' mm'),
      'P21-2 波长换算、往返路径或光程有误'
    )
    for (const side of [0, 1]) {
      const circuit = read('P22-2', side),
        [meter] = dots(circuit, 'circle[r="14"]')
      const branch = paths(circuit, 3.5)[1],
        a = at(branch, 0),
        b = at(branch, 1)
      need(
        near(a.x, b.x) &&
          near(b.y - a.y, 59) &&
          a.y < meter.y &&
          meter.y < b.y &&
          (side ? near(a.y, 86) : near(b.y, 86)),
        'P22-2 传感器和定值电阻两端的电压表接线错误'
      )
    }
    const gas = read('P23-1', 0),
      cold = points(paths(gas, 2.4)[0]),
      hot = points(paths(gas, 2.5)[0])
    const peak = (pts) => pts.reduce((a, b) => (a.y < b.y ? a : b))
    const integral = (pts) =>
      pts.reduce((s, p, i) => (!i ? s : s + (p.x - pts[i - 1].x) * (136 - (p.y + pts[i - 1].y) / 2)), 0)
    const [min, left, right] = dots(read('P23-1', 1), 'circle[r="3.6"]')
    need(
      peak(hot).x > peak(cold).x &&
        peak(hot).y > peak(cold).y &&
        near(integral(cold) / integral(hot), 1, 0.005) &&
        left.x < min.x &&
        min.x < right.x &&
        near(min.y, 133) &&
        left.y < min.y &&
        right.y < min.y,
      'P23-1 速率分布峰位、归一化面积或分子势能零点不符'
    )
  }
  {
    const fig = read('P24-2', 0),
      [v, V] = attr(fig, 'rect[width="79"]', 'height')
    const [p, P] = attr(fig, 'rect[x="154"]', 'width')
    need(
      v === V && near(P / p, 396 / 330) && arrowData(read('P24-2', 1))[0].y > 0,
      'P24-2 触顶后体积或压强随温度的变化错误'
    )
    const [a, b] = arrowData(read('P24-3', 0)),
      [c, d] = arrowData(read('P24-3', 1))
    need(
      near(a.x, -b.x) && near(a.y, 0) && near(b.y, 0) && c.start.x !== d.start.x && c.y < 0 && near(c.y, d.y),
      'P24-3 分界线两侧作用方向或双面液膜计数错误'
    )
    const expand = read('P25-1', 0),
      compress = read('P25-1', 1)
    need(
      arrowData(expand)[0].x > 0 &&
        arrowData(compress)[0].x < 0 &&
        attr(expand, 'rect[x="36"]', 'width')[0] > attr(compress, 'rect[x="36"]', 'width')[0] &&
        text(expand).includes('ΔU = −80 J') &&
        text(compress).includes('Q = −80 J'),
      'P25-1 气体做功、内能或热量符号错误'
    )
  }
  {
    const ion = read('P26-1', 1),
      limit = at(paths(ion, 2)[0], 0).y
    const energy = paths(ion, 2.4).map((p) => 50 + (limit - at(p, 0).y) / 8.6)
    need(
      energy.length === 3 &&
        energy.every((e, i) => near(e, 13.6 * 4 * (1 - 1 / (i + 2) ** 2), 0.05)) &&
        energy[1] < 50 &&
        energy[2] > 50 &&
        text(ion).includes('余 ' + (50 - energy[1]).toFixed(1) + ' eV'),
      'P26-1 类氢离子激发能及入射能量上限错误'
    )
    const metal = read('P26-2', 0),
      photon = at(paths(metal, 2.4)[0], 0)
    const [sn, indium] = attr(metal, 'rect[width="78"]', 'y').map((y) => (y - photon.y) / 250)
    need(
      near(sn, 4.3 - 4.42, 0.001) && near(indium, 4.3 - 4.09, 0.001),
      'P26-2 光子能量相对两种逸出功的高度差错误'
    )
    const chart = letters(read('P27-2', 0))
    for (const [y, n] of [
      [110, 1],
      [146, 0],
    ]) {
      const [a, b, c] = chart.filter((e) => e.y === y && /^\d+$/.test(e.s)).map((e) => +e.s)
      need(
        a + b === c + 2 * n && chart.some((e) => e.y === y && e.s === '2 × ' + n),
        'P27-2 质量数或电荷数不守恒'
      )
    }
  }
  {
    const pend = read('P31-1', 0),
      [a, b] = paths(pend, 2.1),
      c = paths(pend, 2)[0]
    const h = at(b, 1).y - at(c, 1).y
    need(
      near(at(a, 1).y, at(c, 1).y) &&
        near(h, 45) &&
        near(length(vector(a)), at(b, 1).y - at(a, 0).y) &&
        near(length(vector(b)), length(vector(c))) &&
        near(length(vector(b)), at(b, 1).y - at(b, 0).y),
      'P31-1 碰撞前后两摆的摆长或竖直高度差错误'
    )
    for (const side of [0, 1]) {
      const ball = read('P31-3', side),
        arc = points(paths(ball, 2.3)[0])
      const scale = side ? 32.5 : 21,
        v = side ? 5 : 4
      need(
        arc.every((p) => near((p.y - arc[0].y) / scale, 5 * ((p.x - arc[0].x) / scale / v) ** 2, 0.001)) &&
          near((arc.at(-1).x - arc[0].x) / scale, side ? 3 : 4),
        'P31-3 断线高度、平抛轨迹或射程错误'
      )
      const rail = read('P32-2', side),
        [u, w] = arrowData(rail),
        [l, r] = paths(rail, 2.3)
      const volts = (Math.abs(w.x - u.x) / 14) * 2 * 0.5
      need(
        near(volts, side ? 7 : 3) &&
          near(at(l, 0).x, u.start.x + u.x) &&
          near(at(r, 0).x, w.start.x + w.x) &&
          text(rail).some((s) => s.endsWith('= ' + volts + ' V')),
        'P32-2 双杆速度、扫过的边界或感应电动势错误'
      )
      const slope = read('P33-1', side),
        line = vector(paths(slope, 2.7)[0]),
        [dx, dy] = paths(slope, 1.8).map(vector)
      const steeper = side ? vector(paths(slope, 2.6)[0]) : null
      need(
        near(line.y / line.x, dy.y / dx.x) &&
          line.y < 0 &&
          (!side || -steeper.y / steeper.x > -line.y / line.x),
        'P33-1 斜率三角形与力的倒数关系不符'
      )
    }
  }

  // 化学实验、反应原理与溶液
  // 以试剂、装置位置或微粒数核对现象和条件。性质辨析题只检验能从图中读取的证据。
  {
    const colloid = read('C01-1', 0),
      scatter = arrowData(colloid)
    need(
      scatter.length === 3 &&
        scatter.every((v) => v.y > 0 && near(v.start.x + v.x, 180, 2.1)) &&
        near(scatter[1].x, 0) &&
        near(scatter[0].x, -scatter[2].x) &&
        near(vector(paths(colloid, 2)[1]).y, 0),
      'C01-1 侧向观察或散射路径错误'
    )
    const weak = text(read('C01-2', 0)),
      strong = text(read('C01-2', 1))
    need(
      weak.includes('CaCO₃ + 2CH₃COOH') &&
        strong.includes('Ag₂CO₃ + 2H⁺') &&
        !weak.includes('H⁺') &&
        !strong.at(-1).includes('NO₃⁻'),
      'C01-2 弱酸、固体或旁观离子错误'
    )
    const iodine = read('C01-3', 1)
    need(
      ['I⁻', 'e⁻', 'Fe³⁺', 'Fe²⁺', 'I'].every((s) => count(iodine, s) === 2) &&
        paths(iodine, 2.6).length === 1 &&
        arrowData(iodine)
          .slice(0, 2)
          .every((e) => e.x > 0),
      'C01-3 铁离子和碘离子的电子转移不守恒'
    )
  }
  {
    const salts = read('C02-1', 1),
      gases = arrowData(salts)
    need(
      count(salts, '相同温度') === 2 &&
        gases.length === 2 &&
        gases.every((e) => e.start.x > 180 && e.y < 0) &&
        ['CO₂', 'H₂O', 'Na₂CO₃'].every((s) => letters(salts).some((e) => e.s === s && e.x > 180)),
      'C02-1 碳酸氢钠的分解产物或气体来源错误'
    )
    const bleaching = read('C02-2', 1)
    need(
      ['ClO⁻', 'H⁺', 'HClO'].every((s) => count(bleaching, s) === 2) &&
        count(bleaching, 'Ca²⁺') === 1 &&
        count(bleaching, 'CaCO₃ ↓') === 1,
      'C02-2 次氯酸钙转化的粒子配比错误'
    )
    const methane = read('C02-3', 1),
      atoms = atomsIn(methane, () => true)
    need(
      atoms === 'CHHHH' &&
        query(methane, 'circle[r="13"]').length === 4 &&
        text(methane).some((s) => s.endsWith((((6 + 4) * 2.24) / 22.4).toFixed(1) + ' mol')) &&
        text(read('C02-3', 0)).some((s) => s.endsWith((13.5 / (12 + 1 + 14)).toFixed(2) + ' mol')),
      'C02-3 分子组成、质子数或最简式折算错误'
    )
    const flask = read('C02-5', 0),
      liquid = paths(flask, 1.2).find((p) => p.getAttribute('d').includes('q6'))
    const pos = liquid.closest('g[transform]').transform.baseVal
    const bottom = pos.getItem(0).matrix.f + pos.getItem(2).matrix.d * at(liquid, 0.5).y
    need(
      near(bottom, at(paths(flask, 2.4)[0], 0).y, 0.12) &&
        text(flask).includes(Math.round((1.06 / 106 / 0.05) * 1000) + ' mL'),
      'C02-5 容量瓶凹液面最低处或定容体积不符'
    )
  }
  {
    const alloy = read('C03-2', 0),
      sites = groupsAt(alloy, 13 / 6)
    need(
      sites.length === 20 &&
        new Set(sites.map((p) => p.x + ',' + p.y)).size === 20 &&
        ['Fe', 'Cr', 'Ni'].every((s) => text(alloy).includes(s)),
      'C03-2 合金晶格位点或组分不符'
    )
    for (const side of [0, 1]) {
      const fig = read('C04-2', side),
        shells = query(fig, 'circle[stroke-width="1.4"]')
      const electrons = dots(fig, 'circle[r="3.1"]')
      const population = shells.map(
        (s) =>
          electrons.filter((p) =>
            near(
              Math.hypot(p.x - Number(s.getAttribute('cx')), p.y - Number(s.getAttribute('cy'))),
              Number(s.getAttribute('r'))
            )
          ).length
      )
      need(
        population.join() === (side ? '2,8,2,8' : '2,4,2,6') &&
          Number(shells[1].getAttribute('r')) > Number(shells[3].getAttribute('r')),
        'C04-2 同周期或等电子离子的电子层与半径顺序错误'
      )
    }
    const protons = read('C04-3', 1),
      flow = arrowData(protons)
    need(
      count(protons, 'H⁺') === 1 &&
        text(protons).some((s) => s.startsWith('H⁺ 迁移')) &&
        flow.length === 4 &&
        flow.every((v) => v.x > 0 && near(v.y, 0)),
      'C04-3 正离子迁移与电场方向不符'
    )
  }
  {
    const dye = read('C05-1', 0),
      red = query(dye, 'path[fill="#d63965"]')
    const centers = red.map((p) => p.closest('g[transform]').transform.baseVal.getItem(0).matrix.e)
    need(centers.join() === '49,307' && text(dye).includes('复红'), 'C05-1 品红褪色与加热复红的试管次序有误')
    const ammonia = read('C05-3', 0),
      pipe = paths(ammonia, 7.2)[0],
      [gas, air] = arrowData(ammonia)
    need(
      at(pipe, 1).y < at(pipe, 0).y && gas.x > 0 && air.y > 0 && text(ammonia).includes('管口朝下'),
      'C05-3 氨气收集时的导管末端或排气方向错误'
    )
    const silicon = read('C05-4', 0),
      glass = read('C05-4', 1)
    need(
      count(silicon, 'Si') === 5 &&
        paths(silicon, 2.6).length === 4 &&
        count(glass, 'Si') === 1 &&
        count(glass, 'O') / 2 === 2 &&
        paths(glass, 2.6).length === 4 &&
        paths(glass, 2).length === 4,
      'C05-4 单晶硅的配位数或桥氧的共享关系错误'
    )
    const zinc = read('C06-2', 0),
      [, up, across] = arrowData(zinc)
    need(
      up.y < 0 &&
        across.x > 0 &&
        near(across.start.y, up.start.y + up.y) &&
        text(zinc).includes('Zn → Zn²⁺ + 2e⁻'),
      'C06-2 锌负极电子数或导线传递方向错误'
    )
    const reversible = read('C06-3', 1),
      [forward, back] = arrowData(reversible)
    need(
      near(forward.x, -back.x) &&
        forward.x > 0 &&
        paths(reversible, 1.95).length === 5 &&
        count(read('C06-3', 0), 'A') === 2 &&
        letters(read('C06-3', 0)).filter((e) => e.s === 'B' && e.y === 70).length === 1,
      'C06-3 正反变化的量、环结构或计量比不符'
    )
  }
  {
    const cracking = read('C07-1', 0),
      chain = groupsAt(cracking, 7 / 6)
    const before = chain.filter((p) => p.y < 70).length,
      after = chain.length - before,
      ethene = groupsAt(cracking, 4 / 3).length
    need(
      before === 10 &&
        after === 8 &&
        ethene === 2 &&
        before === after + ethene &&
        paths(read('C07-1', 1), 2.7).length === 2,
      'C07-1 裂解碳原子数或烯烃双键错误'
    )
    const lab = read('C07-2', 1),
      surface = at(paths(lab, 1.7)[0], 0).y,
      end = at(paths(lab, 7.2)[0], 1)
    need(end.y < surface && end.x >= 210 && end.x <= 338, 'C07-2 防倒吸的导气管必须在液面上方')
    const brine = read('C08-1', 1),
      [ca, ba] = arrowData(brine)
    need(
      ca.y > 0 &&
        ba.y < 0 &&
        near(ca.start.x + ca.x, ba.start.x + ba.x, 0.1) &&
        ['Ca²⁺', 'Ba²⁺', 'CO₃²⁻'].every((s) => count(brine, s) === 1) &&
        text(brine).some((s) => s.includes('CaCO₃ ↓') && s.includes('BaCO₃ ↓')),
      'C08-1 两种杂质离子的沉淀对应错误'
    )
    const food = letters(read('C08-3', 0))
    need(
      food.find((e) => e.s === '已知允许限量用').x < 180 &&
        food.find((e) => e.s === '待查').x > 180 &&
        ['食品类别', '使用限量'].every((s) => food.some((e) => e.s === s)) &&
        !text(read('C08-3', 0, 1)).includes('不可照搬'),
      'C08-3 已知适用范围与待查类别混淆'
    )
  }
  {
    const hess = read('C09-2', 1),
      [a, b, c] = arrowData(hess)
    need(
      a.x > 0 &&
        near(a.x, -b.x) &&
        near(c.x, a.x) &&
        count(hess, '−3b') === 1 &&
        query(hess, 'rect[width="15"][height="8"]').length === 4,
      'C09-2 反向反应或每摩尔换算错误'
    )
    const [left, down, right] = arrowData(read('C09-3', 0))
    need(
      left.x < 0 &&
        down.y > 0 &&
        right.x > 0 &&
        left.start.x < down.start.x &&
        down.start.x < right.start.x &&
        ['溶解放热', '反应放热', '需扣除'].every((s) => text(read('C09-3', 1)).includes(s)),
      'C09-3 散热方向或反应热干扰项错误'
    )
    const acid = read('C10-1', 0),
      vessels = query(acid, 'g[transform*=" 45)"]').filter((g) => g.querySelector('circle[r="3.1"]'))
    need(
      vessels.length === 2 &&
        vessels.map((g) => g.querySelectorAll('circle[r="3.1"]').length).join() === '12,6' &&
        vessels.every((g) => groupsAt(g, 5 / 3).length === 3),
      'C10-1 等体积氢离子浓度比或锌表面积条件错误'
    )
    for (const side of [0, 1]) {
      const mix = read('C10-2', side),
        remaining = at(paths(mix, 1.7)[0], 0).x - 70
      const consumed = span(paths(mix, 1.25).at(-1))
      need(
        near(remaining + consumed, 240) && near(consumed / (remaining + consumed), side ? 3 / 4 : 1 / 3),
        'C10-2 平衡摩尔分数折算为原料转化率时计量数错误'
      )
    }
    const nh3 = read('C10-4', 0)
    need(
      count(nh3, 'N') === 2 &&
        count(nh3, 'H') === 6 &&
        count(nh3, '2NH₃') === 1 &&
        text(nh3).includes('正向放热') &&
        read('C10-4', 0, 2)
          .getAttribute('aria-label')
          .includes('合成氨放热，氨分解吸热。升温时，平衡向逆反应方向移动。') &&
        text(read('C10-4', 1)).includes('正向吸热'),
      'C10-4 合成氨的原子计量或两组热效应方向错误'
    )
  }
  {
    const dilute = read('C11-1', 0),
      grid = paths(dilute, 1.2)
        .filter((p) => near(vector(p).y, 35))
        .map((p) => at(p, 0).x)
    need(
      grid.length === 9 &&
        equalIntervals([0, ...grid, 180]) &&
        text(read('C11-1', 1)).includes('比值 1.3 × 10⁻⁴'),
      'C11-1 稀释倍数或离子浓度比不符'
    )
    const acetate = read('C11-2', 1),
      [transfer] = arrowData(acetate)
    need(
      count(acetate, 'O') === 1 &&
        count(acetate, 'H') === 2 &&
        transfer.x < 0 &&
        count(acetate, 'OH⁻') === 1 &&
        count(acetate, 'CH₃COOH') === 1 &&
        text(read('C11-2', 0)).includes('H⁺ 增多'),
      'C11-2 水解的质子转移或水溶液酸碱性错误'
    )
    const phosphate = letters(read('C11-3', 0))
    for (const [i, formula] of ['H₃PO₄', 'H₂PO₄⁻', 'HPO₄²⁻', 'PO₄³⁻'].entries()) {
      const col = phosphate.filter((e) => e.x === phosphate.find((c) => c.s === formula).x).map((e) => e.s)
      need(
        col.includes('电荷 ' + (i ? '−' + i : '0')) && col.includes('P') && col.includes('1'),
        'C11-3 磷酸各形态的负电荷数与磷原子数错列'
      )
    }
    const fig = read('C11-5', 1),
      [lower, upper] = attr(fig, 'circle', 'cx'),
      marks = paths(fig, 1.2).map((p) => at(p, 0).x)
    const [lo, hi] = fills(fig, 'circle')
    need(
      equalIntervals(marks) &&
        near(((upper - lower) / (marks[1] - marks[0])) * 0.2, 4.2 - 3.2) &&
        lo !== '#fffdf5' &&
        hi === '#fffdf5' &&
        text(fig).includes('3.2 ≤ pH < 4.2'),
      'C11-5 除铁保铜的区间端点或刻度错误'
    )
  }

  // 结构、有机与化学应用
  // 电子去向和物质增减用不同的箭头核对。
  {
    const before = groupsAt(read('C12-1', 1, 1), 5 / 6),
      after = read('C12-1', 1)
    const [chloride, electron] = arrowData(after)
    need(
      before.length === 7 &&
        groupsAt(after, 5 / 6).length === 13 &&
        chloride.x < 0 &&
        electron.x > 0 &&
        electron.start.y < chloride.start.y &&
        count(after, 'Cl⁻ 并入，增重') === 1,
      'C12-1 银表面附着层、氯离子进入或电子离开方向错误'
    )
    const charge = read('C12-2', 1),
      [c, drop1, d, drop2] = arrowData(charge)
    need(
      c.x < 0 &&
        d.x < 0 &&
        drop1.y > 0 &&
        drop2.y > 0 &&
        count(charge, 'c(Fe²⁺) 减小') === 2 &&
        ['得 2 e⁻', '失 1 e⁻'].every((s) => count(charge, s) === 1),
      'C12-2 两侧亚铁离子的去向和电子转移数错误'
    )
    const [zinc] = arrowData(read('C12-4', 0)),
      [iron] = arrowData(read('C12-4', 1))
    need(
      zinc.y < 0 && iron.x > 0 && near(iron.y, 0) && text(read('C12-4', 1)).includes('Fe → Fe²⁺'),
      'C12-4 锌与钢、钢与铜组成电池时的电子流向错误'
    )
  }
  for (const side of [0, 1]) {
    const fig = read('C13-2', side),
      spins = paths(fig, 2)
    const rows = [0, 1].map((row) =>
      [87, 152, 183, 214]
        .map((x) =>
          spins
            .filter((p) => {
              const v = at(p, 0)
              return Math.abs(v.y - 46 - row * 67) < 13 && v.x >= x && v.x <= x + 11
            })
            .map((p) => (vector(p).y < 0 ? '↑' : '↓'))
            .join('')
        )
        .join(',')
    )
    const ejected = arrowData(fig).map((e) => e.start.x)
    need(
      rows.join('/') === (side ? '↑↓,,,/↑↓,↑,,' : '↑↓,↑↓,↑,↑/↑↓,↑↓,↑↓,↑') &&
        ejected.join() === (side ? '93,158' : '158,158'),
      'C13-2 价电子分布、成对状态或移出轨道错误'
    )
  }
  {
    const chiral = read('C14-2', 0),
      ethyl = read('C14-2', 1),
      balls = groupsAt(ethyl, 5.7 / 6)
    need(
      query(chiral, 'path[stroke-width="1.8"]').length === 4 &&
        ['CH₂', 'H', 'NH₂', 'COOCH₃'].every((s) => count(chiral, s) === 1) &&
        balls.filter((p) => p.x < 250).length === 2 &&
        balls.filter((p) => p.x > 250).length === 3,
      'C14-2 四种取代基或乙基两碳的相同氢数不符'
    )
    const water = read('C14-3', 0),
      bonds = paths(water, 2.6).map(vector)
    const hydrogen = paths(water, 2.5)[0]
    need(
      bonds.length === 8 &&
        near((Math.acos(cosBetween(bonds[0], bonds[1])) * 180) / Math.PI, 104.5, 0.1) &&
        near((Math.acos(cosBetween(bonds[4], bonds[5])) * 180) / Math.PI, 92, 0.3) &&
        near(at(hydrogen, 0).y, 39) &&
        near(vector(hydrogen).y, 0) &&
        hydrogen.getAttribute('stroke-dasharray') !== 'none',
      'C14-3 水与硫化氢的键角或分子间氢键位置错误'
    )
    const diamond = read('C15-1', 0),
      shell = groupsAt(diamond, 2)
    need(
      shell.length === 4 &&
        new Set(shell.map((p) => p.x + ',' + p.y)).size === 4 &&
        paths(diamond, 2.6).length === 2 &&
        paths(diamond, 2.2).length === 7,
      'C15-1 金刚石最近邻数或立体键投影错误'
    )
    const base = read('C15-3', 1),
      [a, b] = paths(base, 3.3).map(vector)
    const height = vector(paths(base, 2.1).at(-1))
    need(
      near(length(a), length(b)) &&
        near(cosBetween(a, b), -0.5, 0.0001) &&
        near(height.y, length(a) * Math.sin((2 * Math.PI) / 3)) &&
        near(a.x, plotBox(paths(base, 2)[0]).width),
      'C15-3 晶胞底边、内角或垂直高度错误'
    )
    for (const side of [0, 1]) {
      const lattice = read('C15-4', side),
        half = vector(paths(lattice, 3)[0]),
        diag = vector(paths(lattice, 2.6)[0])
      const steps = paths(lattice, 2).map(vector)
      need(
        near(half.x * 2, diag.x) &&
          near(half.y * 2, diag.y) &&
          steps.length === 2 + side &&
          near(
            steps.reduce((s, v) => s + v.x, 0),
            half.x
          ) &&
          near(
            steps.reduce((s, v) => s + v.y, 0),
            half.y
          ),
        'C15-4 面对角线或体对角线中点与分解步长不符'
      )
    }
  }
  {
    const products = read('C16-1', 0),
      isomers = read('C16-1', 1)
    const [left, right] = paths(isomers, 1.9).map(vector)
    need(
      count(products, 'O') === 3 &&
        count(products, 'C') === 1 &&
        count(products, 'H') === 2 &&
        count(isomers, 'O') === 2 &&
        near(left.y, right.y) &&
        near(left.x, 0) &&
        left.y < 0 &&
        text(isomers).includes('3 × 12 + 6 + 16 = ' + (3 * 12 + 6 + 16)),
      'C16-1 燃烧产物元素计数或异构体羰基有误'
    )
    const [organic, aqueous] = attr(read('C16-3', 1, 1), 'rect[width="44"]', 'height')
    const sep = read('C16-3', 1),
      labels = letters(sep)
    need(
      near(organic / aqueous, 1.49 / 1.05) &&
        labels.find((p) => p.s.startsWith('有机相')).y > labels.find((p) => p.s.startsWith('水相')).y &&
        arrowData(sep)[0].y > 0,
      'C16-3 溴苯与水的密度、分层顺序或放液方向错误'
    )
    const end = letters(read('C17-2', 0)),
      cis = letters(read('C17-2', 1))
    need(
      end.filter((p) => p.s === 'H' && p.x > 180).length === 2 &&
        cis.filter((p) => p.s === 'H' && p.y > 85).length === 2 &&
        cis.filter((p) => p.s.startsWith('R') && p.y < 85).length === 2,
      'C17-2 双键两端的取代基或顺式位置错误'
    )
    const bromine = read('C17-3', 1),
      bonds = paths(bromine, 2.6).map((p) => at(p, 0))
    need(
      count(bromine, 'Br') === 4 &&
        count(bromine, 'H') === 2 &&
        paths(bromine, 2.001).length === 6 &&
        bonds.length === 2 &&
        bonds[0].x < 180 &&
        bonds[1].x > 180,
      'C17-3 取代前后苯环、氢和溴的数量错误'
    )
  }
  {
    const three = read('C18-1', 0),
      hydroxyl = letters(three)
        .filter((e) => e.s === 'OH')
        .map((e) => e.x)
    need(
      hydroxyl.length === 3 &&
        paths(three, 2.5).every((bond, i) => near(at(bond, 1).x, hydroxyl[i])) &&
        paths(three, 2.6).length === 2 &&
        count(three, 'CH₂') === 2 &&
        count(three, 'CH') === 1,
      'C18-1 水解后三碳骨架的连接或羟基数有误'
    )
    const benzyl = read('C18-2', 0),
      [phenol, alcohol] = letters(benzyl).filter((p) => p.s === 'OH')
    const carbon = letters(benzyl).find((p) => p.s === 'CH₂')
    need(
      near(carbon.y, alcohol.y) &&
        phenol.y < alcohol.y &&
        phenol.x < alcohol.x &&
        carbon.x < alcohol.x &&
        paths(benzyl, 2.001).length === 6 &&
        paths(benzyl, 2.2).length === 1,
      'C18-2 酚羟基与醇羟基的连接对象有误'
    )
    const aldehyde = read('C18-3', 0),
      double = paths(aldehyde, 2.2).map(vector)
    need(
      double.length === 2 &&
        double.every((v) => near(v.x, 0) && v.y < 0) &&
        count(aldehyde, 'e⁻') === 2 &&
        count(aldehyde, 'Ag') === 2 &&
        text(aldehyde).includes((0.01 * 2).toFixed(3) + ' mol Ag'),
      'C18-3 醛基双键或银镜反应电子数错误'
    )
    for (const side of [0, 1]) {
      const protect = letters(read('C18-5', side)),
        site = side ? 207 : 153
      const group = protect.filter((e) => e.x === site).map((e) => e.s)
      need(
        group.join() === (side ? 'H,CH₂C₆H₅,H' : 'NH₂,NH,NH₂') &&
          (side || protect.some((e) => e.s === 'Boc' && e.y === 91)),
        'C18-5 保护、中间体和脱保护后的官能团不符'
      )
    }
  }
  {
    const sugar = read('C19-1', 1),
      glucose = dots(sugar, 'circle[r="27"]')
    need(
      glucose.filter((p) => p.y === 43).length === 1 &&
        glucose.filter((p) => p.y === 118).length === 2 &&
        groupsAt(sugar, 16 / 6).length === 4,
      'C19-1 两类二糖的原料数或生成的葡萄糖数不符'
    )
    for (const side of [0, 1]) {
      const ribose = read('C19-3', side),
        sites = letters(ribose)
      need(
        [1, 2, 3, 4, 5].every((i) => count(ribose, i + '′') === 1) &&
          sites.some((e) => e.x === 171 && e.s === (side ? 'H' : 'OH')) &&
          sites.some((e) => e.x === 108 && e.s === 'OH') &&
          count(ribose, 'P') === 1,
        'C19-3 五碳糖编号、2′ 取代基或磷酸错误'
      )
      const monomer = read('C20-1', side),
        [a, b] = paths(monomer, 2.7)
      need(
        near(span(a), span(b)) &&
          near(at(a, 0).x, at(b, 0).x) &&
          !near(at(a, 0).y, at(b, 0).y) &&
          (side ? paths(monomer, 1.9).length === 6 : count(monomer, 'Cl') === 1),
        'C20-1 恢复碳碳双键或保留侧基错误'
      )
    }
  }
  {
    const oxide = letters(read('C24-1', 0)),
      telluride = letters(read('C24-1', 1))
    for (const right of [false, true]) {
      const tally = (data, s) => data.filter((e) => e.s === s).length
      const phase = oxide.filter((p) => p.x > 180 === right),
        row = telluride.filter((p) => p.y > 80 === right)
      const fe = (tally(phase, 'O²⁻') * 2 + tally(phase, 'OH⁻')) / tally(phase, 'Fe')
      const te = -tally(row, 'Na⁺') / tally(row, 'Te')
      need(fe === 3 && te === (right ? -1 : -2), 'C24-1 铁或碲的平均价态与化合价代数和不符')
    }
    const crystal = read('C24-3', 1),
      growth = arrowData(crystal),
      seed = { x: 85, y: 105 }
    need(
      growth.length === 4 &&
        growth.every(
          (v) => separation(v.start, seed) > separation({ x: v.start.x + v.x, y: v.start.y + v.y }, seed)
        ) &&
        text(read('C24-3', 0)).includes('留滤液'),
      'C24-3 晶种表面的粒子方向或过滤保留相错误'
    )
    const wash = read('C25-1', 0),
      [entry, exit] = paths(wash, 7.2),
      surface = attr(wash, 'rect[width="98"]', 'y')[0]
    need(
      at(entry, 1).y > surface &&
        at(exit, 0).y < surface &&
        text(read('C25-1', 1)).includes((1.584 / 80).toFixed(4) + ' mol'),
      'C25-1 长进短出液封或氧化铜定量错误'
    )
    // 所有强调层都须包围天平显示屏。尤其避免下边线压到质量单位的下伸部分。
    for (const k of [1, 2, 3]) {
      const mass = read('C25-1', 1, k)
      const screen = mass.querySelector('rect[fill="#173d44"]')
      const frame = mass.querySelector('path[stroke-dasharray="5 3"]')
      need(screen && frame && text(mass).includes('1.584 g'), 'C25-1 称量读数或强调框缺失')
      document.body.append(mass)
      try {
        const a = screen.getBoundingClientRect(),
          b = frame.getBoundingClientRect()
        const gap = Math.min(a.left - b.left, a.top - b.top, b.right - a.right, b.bottom - a.bottom)
        const scale = mass.getBoundingClientRect().width / mass.viewBox.baseVal.width
        need(gap > (scale * +frame.getAttribute('stroke-width')) / 2, 'C25-1 强调框进入称量读数区')
      } finally {
        mass.remove()
      }
    }
    const reagent = read('C25-3', 0)
    need(
      reagent.querySelector('g[transform^="translate(58 124)"] [fill="#62bcde"]') &&
        reagent.querySelector('g[transform^="translate(232 124)"] [fill="#c85936"]') &&
        !text(read('C25-3', 0, 1)).includes('Cu₂O') &&
        count(reagent, 'Cu₂O') === 1,
      'C25-3 加热前后沉淀颜色或成分揭示时机错误'
    )
    const [fast, slow] = paths(read('C26-2', 0), 2.75).map(points),
      gas = read('C26-2', 1)
    need(
      near(fast[0].y, slow[0].y) &&
        fast[5].y < slow[5].y &&
        near(fast.at(-1).y, slow.at(-1).y, 0.15) &&
        count(gas, 'SO₂') === 2 &&
        count(gas, 'O₂') === 1 &&
        count(gas, 'SO₃') === 2 &&
        arrowData(gas)[0].x > 0,
      'C26-2 催化后平衡位置、反应计量或压缩移动方向错误'
    )
  }

  // 物理对读中另一侧的独立条件
  {
    const train = read('P02-1', 0),
      [x, y, X, Y] = nums(paths(train, 2.5)[0]),
      average = paths(train, 2)[0]
    const v0 = (139 - y) / 1.6,
      v1 = (139 - Y) / 1.6,
      mean = (139 - at(average, 0).y) / 1.6
    need(
      near(v0, 60) && near(v1, 50) && near(mean, (v0 + v1) / 2) && near((mean * (X - x)) / 1.06, 11000),
      'P02-1 列车平均速度与梯形面积错误'
    )
    const gears = read('P06-1', 0),
      [r, R] = paths(gears, 2.5).map(span)
    const [small, , large] = paths(gears, 2.1)
    const turns = (p, cx) => {
      const start = at(p, 0),
        end = at(p, 1)
      return (start.x - cx) * (end.y - 84) - (start.y - 84) * (end.x - cx)
    }
    need(near(R / r, 3) && turns(small, 103) * turns(large, 187) < 0, 'P06-1 齿轮节圆半径比或旋转方向错误')
    const launch = read('P07-2', 0),
      ellipse = launch.querySelector('ellipse')
    const [cx, cy, a, b] = ['cx', 'cy', 'rx', 'ry'].map((k) => +ellipse.getAttribute(k))
    const orbit = launch.querySelector('circle[stroke-width="1.9"]'),
      low = +orbit.getAttribute('r')
    const [v, dv] = arrowData(launch)
    need(
      near(cx - Math.sqrt(a * a - b * b), +orbit.getAttribute('cx')) &&
        near(cy, +orbit.getAttribute('cy')) &&
        near(v.start.x, cx - a) &&
        near(v.start.x + low, +orbit.getAttribute('cx')) &&
        near(v.x, 0) &&
        near((v.y + dv.y) / v.y, Math.sqrt(2 - low / a), 0.0001),
      'P07-2 变轨焦点、近地点切线或速度增量错误'
    )
  }
  {
    const foil = read('P09-1', 0),
      charge = query(foil, 'circle[r="6"]').map((e) => e.parentNode)
    const signs = charge.map((g) => ({
      y: g.transform.baseVal.getItem(0).matrix.f,
      plus: paths(g, 1.8).some((p) => vector(p).y > 0),
    }))
    need(
      signs.length === 4 &&
        signs.every((s) => s.plus === s.y > 100) &&
        signs.filter((s) => s.plus).length === 2 &&
        arrowData(foil)[0].y < 0,
      'P09-1 感应电荷的正负、总数或电子迁移方向错误'
    )
    const field = read('P09-3', 0),
      [a, b] = paths(field, 2.8).map(vector),
      [A, B] = dots(field, 'circle[r="3.6"]')
    need(
      near(a.y / a.x / (b.y / b.x), 3) && near(A.x, B.x) && near((136 - A.y) / (136 - B.y), 3),
      'P09-3 电场强度与等试探电量处力的比值不符'
    )
    const layer = (k) => attr(read('P10-2', 0, k), 'rect[x="140"][width="126"]', 'height')[0]
    need(
      layer(3) > layer(0) && count(read('P10-2', 0), 'Q 减小') === 1,
      'P10-2 恒压下电量减小与绝缘层厚度变化不符'
    )
    const beam = read('P10-3', 0),
      [E, v, e, w] = arrowData(beam)
    const [L, D] = paths(beam, 1.25)
      .map(span)
      .filter((x) => x > 0)
    need(near(D, 2 * L) && near(e.x * D, E.x * L) && near(v.x, w.x), 'P10-3 加速区长度、电场强度和末速错误')
    const [thick, thin] = paths(read('P11-1', 1), 1.25)
      .map((p) => vector(p).y)
      .filter((y) => y > 0)
    need(near(thick, 2 * thin), 'P11-1 等宽导体的厚度与电阻反比不符')
  }
  {
    const frame = read('P13-1', 0),
      [left, right] = dots(frame, 'circle[r="41"]')
    const translated = points(trace(frame, 2.5))
    need(
      near(left.y, right.y) &&
        left.x < right.x &&
        translated.every((p) => near(separation(p, right), 45)) &&
        count(frame, 'BS') === 2,
      'P13-1 平移前后的通量面积或圆环形状错误'
    )
    const photon = read('P13-2', 1),
      [high, low] = paths(photon, 2.7),
      [, transition] = arrowData(photon)
    need(
      at(high, 0).y < at(low, 0).y &&
        transition.y < 0 &&
        text(photon).includes((1.3e-18 / 6.6e-34 / 1e15).toFixed(1) + ' × 10¹⁵ Hz'),
      'P13-2 光子频率换算或跃迁方向错误'
    )
    const [initial, small, big] = arrowData(read('P14-3', 1))
    need(
      near(6 * initial.x, small.x + 5 * big.x) && near(small.x, 2 * initial.x) && big.x > 0,
      'P14-3 前进方向或分离前后的总动量错误'
    )
    const center = read('P15-1', 0),
      [, returning, velocity] = arrowData(center)
    need(
      returning.x < 0 && velocity.x < 0 && near(velocity.y, 0) && text(center).includes('a = 0'),
      'P15-1 首次返回平衡位置的速度和加速度错误'
    )
    const bob = read('P15-2', 0),
      [line, r] = attr(bob, 'rect[x="182"][width="9"]', 'height')
    const string = paths(bob, 2)[0],
      [point] = dots(bob, 'circle[r="3"]')
    need(
      near(vector(string).y, line) && near(point.y - at(string, 0).y, line + r) && line / (line + r) < 1,
      'P15-2 摆长测到了球顶，没有计入半径'
    )
  }
  {
    const [a, t, b, u] = arrowData(read('P17-1', 1))
    need(
      near(a.x / length(a), 1 / 1.65, 0.0001) &&
        near(b.x / length(b), 1 / 1.33, 0.0001) &&
        near(t.y, 0) &&
        near(u.y, 0) &&
        near(a.start.x + a.x, t.start.x) &&
        near(b.start.x + b.x, u.start.x),
      'P17-1 两种液体的临界角或临界折射光错误'
    )
    const wire = read('P18-1', 0),
      arrows = arrowData(wire),
      [horizontal, vertical] = arrows.slice(-2)
    need(
      near(cosBetween(arrows[0], horizontal), 0) &&
        near(cosBetween(arrows[0], vertical), 1) &&
        near(span(paths(wire, 3)[0]), 144) &&
        text(wire).includes('2BIl'),
      'P18-1 两段导线与磁场夹角或有效长度错误'
    )
    const current = paths(read('P21-1', 0), 2.6)[0],
      signal = points(current)
    need(
      crests(current).length === 1 &&
        signal.every((p) => near(p.y, 132 - 93 * Math.sin(((p.x - 54) / 224) * Math.PI), 0.01)),
      'P21-1 放电初始电流或首次达到峰值的相位错误'
    )
    const film = read('P23-2', 0),
      molecules = paths(film, 1.8)
    need(
      molecules.length > 10 &&
        new Set(molecules.map((p) => at(p, 0).y)).size === 1 &&
        equalIntervals(molecules.map((p) => at(p, 0).x)) &&
        text(film).includes('纯油酸 V / 1 000') &&
        text(film).includes('误用体积 × 1 000'),
      'P23-2 单分子层或体积分数换算错误'
    )
    const fixed = read('P25-2', 1),
      [hot, cold] = paths(fixed, 2.5).map(points)
    need(
      paths(fixed, 3.5).every((p) => near(vector(p).x, 0)) &&
        [hot, cold].every((pts) =>
          pts.every((p) => near((147 - p.y) * (p.x - 46), (147 - pts[0].y) * (pts[0].x - 46), 0.2))
        ) &&
        count(fixed, 'W = 0') === 2,
      'P25-2 等容过程做功或两条等温线的压强体积乘积错误'
    )
  }
  {
    const atom = read('P26-1', 0),
      [low, high] = paths(atom, 2.8),
      [, rise] = arrowData(atom)
    need(
      at(low, 0).y > rise.start.y &&
        rise.start.y + rise.y > at(high, 0).y &&
        rise.y < 0 &&
        count(atom, 'hν = E₂ − E₁') === 1,
      'P26-1 吸收光子跃迁的起止位置错误'
    )
    const photo = read('P26-2', 1),
      [a, b] = paths(photo, 2.35),
      [slow, fast, stop] = arrowData(photo)
    need(
      near(span(a), span(b)) && crests(a).length < crests(b).length && slow.x < fast.x && stop.x < 0,
      'P26-2 入射光波长、光电子速率顺序或遏止方向错误'
    )
    const particle = read('P26-3', 0),
      wave = paths(particle, 2.35)[0]
    const markers = dots(particle, 'circle[r="4"]')
    need(
      markers.length === 2 &&
        near(span(wave) / 2, markers[1].x - markers[0].x) &&
        near(markers[0].y, markers[1].y) &&
        near(at(wave, 1 / 8).y, markers[0].y, 0.06),
      'P26-3 物质波的波长未取相邻同相点'
    )
    const isotope = read('P27-1', 1),
      [first, next] = paths(isotope, 7)
    need(
      near(span(first), span(next)) &&
        near(separation(at(first, 1), at(next, 0)), 0) &&
        text(isotope).filter((s) => s.endsWith('½')).length === 2,
      'P27-1 单个原子核在一个半衰期后两种结果的概率不符'
    )
    const mass = read('P27-2', 1),
      [left, right] = paths(mass, 1.25)
    need(
      near(at(right, 0).x - at(left, 0).x, 60) &&
        text(mass).includes(((0.001 * 3e8 ** 2) / 1e13).toFixed(1) + ' × 10¹³ J'),
      'P27-2 静质量差或克到千克的换算错误'
    )
    const wind = read('P28-1', 0),
      gusts = paths(wind, 2.5).slice(0, 3).map(vector)
    need(
      gusts.every((g) => g.x > 0 && near(g.y, 0)) &&
        text(wind).includes('η = 20%') &&
        text(wind).includes('输入 ' + (3.14 / 0.2).toFixed(1) + ' MJ / s'),
      'P28-1 能量流向、效率或每秒输入的能量错误'
    )
    const light = read('P30-1', 1),
      [ground, ship] = paths(light, 2.2).map(vector)
    need(
      near(ground.x, ship.x) &&
        ground.x > 0 &&
        near(ground.y, 0) &&
        near(ship.y, 0) &&
        count(light, '光速 c') === 2,
      'P30-1 不同惯性系中的光速示意不一致'
    )
    const collision = read('P31-1', 1),
      [v, V, f] = arrowData(collision)
    const shared = (4 * V.x) / v.x
    need(
      near(4, 2 * shared) &&
        f.x < 0 &&
        near(shared ** 2 / (2 * 0.2 * 10), 1) &&
        count(collision, '1 m') === 1,
      'P31-1 共速矢量比例、动量守恒或滑停距离错误'
    )
  }

  // 化学对读中另一侧的独立条件
  // 再核对每组的另一题，特别保留两题现象相似而证据不同的部分。
  {
    const wood = read('C01-1', 1),
      out = paths(wood, 7.2)[0]
    need(
      at(out, 1).y > at(out, 0).y &&
        ['隔绝空气', '焦油', '气体', '原料中无'].every((s) => count(wood, s) === 1),
      'C01-1 干馏装置的出口或生成物证据错误'
    )
    const halogen = read('C01-3', 0)
    need(
      count(halogen, 'Br') === 2 &&
        paths(halogen, 2.6).length === 1 &&
        count(halogen, 'Cl⁻') === 1 &&
        count(halogen, '不能大量置换') === 1 &&
        arrowData(halogen)[0].y < 0,
      'C01-3 溴分子或氧化性顺序错误'
    )
    const barium = read('C02-1', 0)
    need(
      [60, 300].every((x) =>
        barium.querySelector('g[transform^="translate(' + x + ' 139)"] [fill="#f9faf2"]')
      ) && !read('C02-1', 0, 1).querySelector('[fill="#f9faf2"]'),
      'C02-1 两管沉淀的颜色、位置或时机不符'
    )
    const water = read('C02-2', 0)
    need(
      count(water, 'O') === 1 &&
        count(water, 'H') === 2 &&
        ['HClO', 'OH⁻', 'ClO⁻', 'Na⁺'].every((s) => count(water, s) === 1),
      'C02-2 水解前后氯元素或电荷不守恒'
    )
    const wet = read('C02-5', 1),
      bottom = at(paths(wet, 2).at(-1), 0.5),
      line = paths(wet, 1.7).at(-1)
    need(
      near(bottom.y, at(line, 0).y, 0.04) &&
        bottom.x > at(line, 0).x &&
        bottom.x < at(line, 1).x &&
        count(wet, 'c 不变') === 1,
      'C02-5 瓶壁有水时的定容线或浓度判断错误'
    )
  }
  {
    const sample = read('C03-1', 0)
    need(
      !read('C03-1', 0, 1).querySelector('[fill="#1559a0"]') &&
        sample.querySelector('g[transform^="translate(173 135)"] [fill="#1559a0"]') &&
        count(sample, 'K₃[Fe(CN)₆]') === 1,
      'C03-1 检出亚铁离子的试剂或蓝色沉淀位置不符'
    )
    const hardness = read('C03-2', 1)
    need(
      arrowData(hardness)[0].y > 0 && count(hardness, '硬度更高') === 1 && count(hardness, '熔点未知') === 1,
      'C03-2 压头方向或硬度判断超出实验依据'
    )
    const solid = read('C04-3', 0)
    need(
      ['Na⁺', 'F⁻', '原位振动', '难以导电'].every((s) => count(solid, s) === 1) &&
        paths(solid, 2.3).length === 1,
      'C04-3 固态离子的运动方式错误'
    )
  }
  {
    const redox = read('C05-1', 1)
    need(
      ['MnO₄⁻', 'Mn²⁺', '+7 → +2', 'S　+4 → +6', '还原剂'].every((s) => count(redox, s) === 1) &&
        !text(read('C05-1', 1, 1)).includes('还原剂'),
      'C05-1 两元素变价方向或还原剂揭示时机错误'
    )
    const copper = read('C05-2', 0),
      bonds = paths(copper, 2.6)
    need(
      bonds.length === 4 &&
        [0, 2].every((i) => near(separation(at(bonds[i], 0), at(bonds[i + 1], 0)), 0)) &&
        count(copper, 'NO') === 1 &&
        count(copper, '2NO + O₂ → 2NO₂') === 1,
      'C05-2 铜与稀硝酸的直接产物、后续氧化或二氧化氮结构不符'
    )
    const dryer = read('C05-3', 1),
      [inlet, outlet] = arrowData(dryer)
    need(
      inlet.x > 0 &&
        outlet.x > 0 &&
        inlet.start.x + inlet.x < outlet.start.x &&
        ['碱石灰', 'NH₃ + H₂O', 'NH₃', '干燥'].every((s) => count(dryer, s) === 1),
      'C05-3 湿氨气和干氨气的进出关系错误'
    )
    const cell = read('C06-2', 1),
      [donor, acceptor, a, b] = arrowData(cell)
    need(
      donor.y < 0 &&
        acceptor.y > 0 &&
        a.x > 0 &&
        b.x > 0 &&
        count(cell, 'e⁻') === 2 &&
        count(cell, 'N −3 → 0') === 1 &&
        count(cell, 'Cr +6 → +3') === 1,
      'C06-2 电子流向或氧化还原电极错误'
    )
  }
  {
    const ester = read('C07-2', 0),
      [a, b] = paths(ester, 1.9).map(vector)
    need(
      a.y < 0 &&
        near(a.y, b.y) &&
        near(a.x, 0) &&
        near(b.x, 0) &&
        paths(ester, 2).length === 3 &&
        count(ester, 'O') === 2 &&
        count(ester, 'HO—CH₃') === 1,
      'C07-2 酯基双键、单键或醇端不符'
    )
    const fabric = read('C07-3', 1),
      threads = paths(fabric, 2.3)
    need(
      threads.length === 8 &&
        threads.filter((p) => near(at(p, 1).x, 253)).length === 3 &&
        paths(fabric, 2).length === 3 &&
        count(fabric, '纤维可能受损') === 1,
      'C07-3 断裂纤维位置或热碱对织物影响的说明错误'
    )
    const salt = read('C08-1', 0),
      [filter, evaporate] = arrowData(salt)
    need(
      filter.y > 0 && evaporate.y < 0 && filter.start.x < evaporate.start.x && count(salt, 'Na⁺、Cl⁻') === 1,
      'C08-1 过滤保留滤液与蒸发结晶次序错误'
    )
    const [all, recovered, lost, rest] = attr(read('C08-2', 1), 'rect[y="154"][height="7"]', 'width')
    need(
      near(lost / all, 0.02, 0.0001) &&
        near(recovered / (all - lost), 0.97, 0.0001) &&
        near(all, recovered + lost + rest),
      'C08-2 两步损失的基准量或总转化率错误'
    )
    const dry = read('C08-3', 1)
    need(
      paths(dry, 2.1).length === 3 &&
        ['P₂O₅', '强吸水性', '强烈放热', '产物有腐蚀性'].every((s) => count(dry, s) === 1),
      'C08-3 食品包装干燥剂的性质或示意错误'
    )
    const hess = read('C09-2', 0),
      routes = arrowData(hess)
    need(
      routes.every((v) => v.x > 0) &&
        routes[0].y < 0 &&
        routes[1].y > 0 &&
        routes[2].y > 0 &&
        routes[3].y < 0 &&
        ['CH₄ + 2O₂', 'CO₂(g)', '2H₂O(l)'].every((s) => count(hess, s) === 1),
      'C09-2 两条热化学路径或终态物态不一致'
    )
  }
  {
    const experiments = read('C10-1', 1),
      tubes = query(experiments, 'g[transform*=" 44)"]')
    need(
      tubes.map((g) => groupsAt(g, 0.6).length).join() === '2,8,2' &&
        count(experiments, 'pH 5') === 2 &&
        count(experiments, 'pH 7') === 1,
      'C10-1 控制变量的用量、酸度或组别错误'
    )
    const ions = letters(read('C11-3', 1)),
      eq = ions.find((e) => e.s === '=')
    const charge = (s) => ions.find((e) => e.s === s).x
    need(
      ['Na⁺', 'H⁺'].every((s) => charge(s) < eq.x) && ['Cl⁻', 'ClO⁻', 'OH⁻'].every((s) => charge(s) > eq.x),
      'C11-3 电荷平衡式两侧离子错列'
    )
    const acid = text(read('C11-4', 0))
    need(
      acid.join(' ').includes('c(A⁻) − c(Na⁺) = c(H⁺) − c(OH⁻)') &&
        acid.includes('c(A⁻) > c(Na⁺)') &&
        !text(read('C11-4', 0, 1)).includes('c(A⁻) > c(Na⁺)'),
      'C11-4 电荷守恒变形的符号或不等式错误'
    )
    const mf = read('C11-5', 0),
      lattice = letters(mf).filter((e) => e.x > 140 && e.y === 56)
    need(
      lattice.map((e) => e.s).join() === 'M²⁺,F⁻,F⁻' && count(mf, 'Kₛₚ = c(M²⁺) c²(F⁻)') === 1,
      'C11-5 难溶盐正负电荷或溶度积指数错误'
    )
    const mn = read('C12-1', 0)
    need(
      letters(mn).filter((e) => e.s === 'Mn' && e.x > 180).length === 2 &&
        ['+4 → +3', '各得 1 e⁻', '1 mol e⁻'].every((s) => count(mn, s) === 1),
      'C12-1 产物锰原子数与按反应物计的电子量错误'
    )
    const lithium = read('C12-2', 0),
      [ion, e] = arrowData(lithium)
    need(
      ion.x > 0 &&
        e.x > 0 &&
        e.start.y < ion.start.y &&
        ['LiFePO₄', 'FePO₄', 'Fe　+2 → +3', '电源正极'].every((s) => count(lithium, s) === 1),
      'C12-2 充电脱锂的电极与电子流向错误'
    )
  }
  {
    const halides = read('C14-3', 1)
    need(
      groupsAt(halides, 2.5).length === 2 &&
        groupsAt(halides, 19 / 6).length === 2 &&
        count(halides, 'Cl') === 2 &&
        count(halides, 'I') === 2 &&
        at(paths(halides, 3)[0], 0).y > 90,
      'C14-3 两种卤化氢分子或色散力标示位置错误'
    )
    const graphite = read('C15-1', 1),
      [top, bottom] = arrowData(graphite)
    need(
      top.x > 0 &&
        bottom.x < 0 &&
        near(top.y, 0) &&
        near(bottom.y, 0) &&
        top.start.y < bottom.start.y &&
        paths(graphite, 2).length % 6 === 0,
      'C15-1 石墨六元环层片的相对滑动方向错误'
    )
    const mg = read('C15-2', 0),
      corners = query(mg, '[data-site="0"]'),
      center = query(mg, '[data-site="3"]')
    need(
      corners.length / 8 + center.length === 2 &&
        new Set(corners.map((n) => n.dataset.coord)).size === 8 &&
        corners.every((n) => /^[01] [01] [01]$/.test(n.dataset.coord)) &&
        center[0].dataset.coord === '0.5 0.5 0.5',
      'C15-2 镁离子顶点共享或体心坐标错误'
    )
    const compound = read('C15-3', 0),
      na = groupsAt(compound, 4 / 3).length,
      he = groupsAt(compound, 1).filter((p) => p.y === 89).length
    need(na === 8 && he === 4 && na * 23 + he * 4 === 200, 'C15-3 钠氦晶胞的微粒数或质量错误')
    const pt = read('C15-5', 0),
      bonds = paths(pt, 2.2),
      atoms = letters(pt).filter((e) => e.s === 'N' || e.s === 'O')
    need(
      bonds.length === 6 &&
        count(pt, 'N') === 2 &&
        count(pt, 'O') === 4 &&
        paths(pt, 4).length === 2 &&
        bonds.every(
          (p) =>
            near(at(p, 0).x, 122) &&
            near(at(p, 0).y, 84) &&
            atoms.some((e) => near(e.x, at(p, 1).x) && near(e.y - 4.81, at(p, 1).y))
        ),
      'C15-5 铂的配位数、双齿配体或供电子原子的连线错误'
    )
  }
  {
    const extract = read('C16-3', 0),
      [pour, drip] = arrowData(extract)
    need(
      pour.x > 0 && drip.y > 0 && count(extract, '留滤液') === 1 && count(extract, '溶解态') === 1,
      'C16-3 过滤时浸取物和植物残渣的去向错误'
    )
    const organic = read('C17-3', 0),
      flows = arrowData(organic)
    need(
      flows.length === 2 &&
        flows.every((v) => v.y < 0) &&
        count(organic, '避光，无催化剂') === 1 &&
        count(organic, '都能萃取溴') === 1,
      'C17-3 苯和甲苯萃取的层次或条件错误'
    )
    const elimination = read('C18-1', 1),
      [a, b] = paths(elimination, 2.6)
    need(
      count(elimination, 'CH₂') === 2 &&
        near(span(a), span(b)) &&
        near(at(a, 0).x, at(b, 0).x) &&
        count(elimination, 'NaOH / 乙醇') === 1,
      'C18-1 消去反应的乙烯双键或溶剂错误'
    )
    const benzaldehyde = read('C18-2', 1),
      [upper, lower] = paths(benzaldehyde, 2.5)
    need(
      near(span(upper), span(lower)) &&
        paths(benzaldehyde, 2.001).length === 3 &&
        count(benzaldehyde, 'CH') === 1 &&
        count(benzaldehyde, 'O') === 1,
      'C18-2 苯甲醛的苯环、羰基或醛氢错误'
    )
    const glucose = letters(read('C18-3', 1)),
      open = glucose.filter((e) => e.x > 215 && ['OH', 'HO'].includes(e.s))
    need(
      open.map((e) => (e.x > 282 ? '右' : '左')).join() === '右,左,右,右' &&
        glucose.filter((e) => e.x < 150 && e.s === 'OH').length === 4 &&
        glucose.some((e) => e.s === 'CHO'),
      'C18-3 葡萄糖开链羟基位置、环上羟基或醛基错误'
    )
  }
  {
    const chain = read('C19-1', 0),
      before = groupsAt(chain, 1.89),
      after = groupsAt(chain, 1.53)
    need(
      before.length === 5 &&
        after.length === 5 &&
        paths(chain, 2.6).length === before.length - 1 &&
        before.every((e, i) => e.x === after[i].x),
      'C19-1 淀粉片段水解前后的糖单元数不守恒'
    )
    const peptide = read('C19-2', 0)
    need(
      ['H₂N', 'COOH', 'NH'].every((s) => count(peptide, s) === 1) &&
        paths(peptide, 3.2).length === 1 &&
        paths(peptide, 2.2).filter((p) => near(vector(p).x, 0)).length === 2,
      'C19-2 肽键、羰基或游离端基计数错误'
    )
    const burn = read('C22-1', 0)
    need(
      atomsIn(burn, (e) => e.x < 180) === 'COO' &&
        atomsIn(burn, (e) => e.x > 180) === 'COO' &&
        paths(burn, 2.6).length === 6 &&
        text(burn).some((s) => s.endsWith('= ' + (12 + 32) + ' kg')),
      'C22-1 氧气与二氧化碳键数、原子数或燃烧质量不符'
    )
    const source = read('C23-1', 1)
    need(
      arrowData(source)[0].x > 0 &&
        ['原料', '铁锅', '来源？', '仅能确认样品含铁'].every((s) => count(source, s) === 1) &&
        !text(read('C23-1', 1, 1)).includes('仅能确认样品含铁'),
      'C23-1 铁的可能来源和检出结论混淆'
    )
    const carbon = read('C25-3', 1),
      tube = paths(carbon, 7.2)[0]
    need(
      at(tube, 0).x < at(tube, 1).x &&
        at(tube, 1).y > at(tube, 0).y &&
        ['CO₂', 'C　+4', '另查还原性杂质'].every((s) => count(carbon, s) === 1),
      'C25-3 气体通入方向或二氧化碳价态证据错误'
    )
  }

  // 综合题的分问衔接
  // 覆盖每一道综合题的四问。后续数值取自同一道题的材料和前问读数。
  for (const b of [false, true]) {
    const id = (prefix) => prefix + (b ? 'b' : 'a')
    const art = (prefix) => caseFiles[id(prefix)].art
    const step = (prefix, j, layer = 3) => scene(id(prefix), j - 1, layer)
    {
      const force = step('P01', 1),
        [n, mg, f] = arrowData(force),
        { v, u } = art('P01')
      need(
        near(n.y, -mg.y) &&
          near(f.x, Math.sign(u - v) * mg.y * 0.2) &&
          text(force).includes('4 N，向' + (u > v ? '右' : '左')),
        id('P01') + ' 摩擦力方向或与支持力比例错误'
      )
      const bodies = step('P02', 1),
        { m, M } = art('P02')
      const bricks = attr(bodies, 'rect[y="39"][width="7"][height="6"]', 'x')
      need(
        bricks.filter((x) => x < 172).length === m &&
          bricks.filter((x) => x > 172).length === M &&
          arrowData(bodies)[0].x > 0 &&
          text(bodies).some((s) => s.startsWith('碰后总质量 ' + (m + M) + ' kg')),
        id('P02') + ' 黏合质量、系统边界或碰后速度方向错误'
      )
    }
    {
      const [weight, normal] = arrowData(step('P03', 1)),
        { h, r } = art('P03')
      const [release, bottom, exit] = paths(step('P03', 2), 2.5).map((p) => at(p, 0).y)
      const fall = ((exit - release) / (bottom - release)) * h,
        speed = Math.sqrt(2 * 10 * fall)
      const [W, N] = arrowData(step('P03', 3))
      need(
        weight.y > 0 &&
          normal.y > 0 &&
          near(weight.x, 0) &&
          near(normal.x, 0) &&
          text(step('P03', 1)).includes('箭头仅示方向') &&
          near(fall, h - 2 * r) &&
          near(speed, b ? 6 : 4) &&
          near(N.y / W.y, speed ** 2 / (r * 10) - 1),
        id('P03') + ' 受力、落差、最高点速度与支持力不连贯'
      )
      const orbit = step('P04', 1),
        [gravity, initial, dv] = arrowData(orbit),
        { k } = art('P04')
      need(
        gravity.x > 0 &&
          initial.y < 0 &&
          dv.y < 0 &&
          near(cosBetween(gravity, initial), 0) &&
          near((initial.y + dv.y) / initial.y, Math.sqrt((2 * k) / (k + 1)), 0.0001),
        id('P04') + ' 近地点引力与两次切向速度之和错误'
      )
    }
    {
      const field = step('P05', 1),
        [v, f, w] = arrowData(field)
      const { U, B } = art('P05'),
        speed = Math.sqrt(2 * 2e7 * U),
        radius = (speed / (2e7 * B)) * 100
      const electric = step('P05', 2),
        circle = step('P05', 3)
      need(
        near(length(v), length(w)) &&
          near(cosBetween(v, f), 0) &&
          (b ? f.y > 0 : f.y < 0) &&
          near(cosBetween(v, w), Math.cos((40 * Math.PI) / 180), 0.0001) &&
          text(electric).includes(speed / 1e5 + ' × 10⁵ m/s') &&
          text(circle).includes('R = ' + radius + ' cm'),
        id('P05') + ' 电场加速与磁偏转的速率、半径或方向不符'
      )
      const [top, left, bottom, right] = arrowData(step('P06', 1)).slice(-4)
      need(
        top.x < 0 && left.y > 0 && bottom.x > 0 && right.y < 0 && left.start.x < right.start.x,
        id('P06') + ' 俯视两杆的感应电流未闭合成逆时针'
      )
      const source = step('P07', 1),
        { E, k } = art('P07')
      const [full, load] = attr(source, 'rect[x="153"][y="64"][height="6"]', 'width')
      need(
        near((load / full) * 6, E - k * 0.2) &&
          text(source).includes('E = U + I(r + rₐ)') &&
          text(source).includes('U₁ = ' + (E - k * 0.2).toFixed(2) + ' V'),
        id('P07') + ' 电表压降和首个负载读数不匹配'
      )
    }
    {
      const wave = step('P08', 1),
        [point, travel] = arrowData(wave)
      const [first, next] = paths(wave, 2.35).map((p) => at(p, 0))
      need(
        Math.sign(point.y) === Math.sign(next.y - first.y) &&
          Math.sign(travel.x) === (b ? -1 : 1) &&
          Math.sign(travel.x) === Math.sign(point.y),
        id('P08') + ' 原点振动与传播方向不一致'
      )
      const piston = step('P09', 1),
        [air, gas] = arrowData(piston)
      const weight = paths(piston, 2.1)[0],
        start = at(weight, 0)
      const end = weight.nextElementSibling.transform.baseVal.getItem(0).matrix
      need(
        near(end.f - start.y, art('P09').m) && near(end.f - start.y + air.y, -gas.y) && air.y > 0,
        id('P09') + ' 大气、负载和气体的压力箭头不平衡'
      )
      const photons = paths(step('P10', 1), 2.35),
        { n, f } = art('P10')
      const excited = step('P10', 2),
        [drop] = arrowData(excited)
      const energy = (n === 4 ? -0.85 : -1.51) - -3.4,
        work = step('P10', 3)
      const [all, excess] = paths(work, 1.25)
        .map(span)
        .filter((w) => w > 0)
      need(
        photons.filter((p) => at(p, 0).x < 180).length === 4 &&
          photons.filter((p) => at(p, 0).x > 180).length === 2 &&
          photons.every((p) => near(span(p), span(photons[0]))) &&
          drop.y > 0 &&
          text(excited).includes(energy.toFixed(2) + ' eV') &&
          near((energy * excess) / all, energy - f, 0.001) &&
          text(work).includes('Uₛ = ' + (energy - f).toFixed(2) + ' V'),
        id('P10') + ' 光子通量、能级差、最大初动能和遏止电压不匹配'
      )
    }
    {
      const iron = step('C01', 1)
      need(
        count(iron, 'Fe³⁺') === 1 &&
          count(iron, 'OH⁻') === 3 &&
          count(iron, b ? 'Ni²⁺' : 'Cu²⁺') === 1 &&
          count(iron, 'Fe³⁺ + 3OH⁻ → Fe(OH)₃↓') === 1,
        id('C01') + ' 除铁步骤的元素或电荷守恒错误'
      )
      const table = step('C03', 3),
        operations = step('C03', 4)
      const row = (y) =>
        letters(table)
          .filter((e) => e.y === y && e.x > 100)
          .map((e) => Number(e.s.replace('−', '-')))
      const initial = row(75),
        change = row(101),
        state = row(127),
        [a, c, d] = state
      const K = d ** 2 / (b ? a ** 2 * c : a * c ** 3)
      const bars = attr(table, 'rect[y="130"]', 'width'),
        volumes = attr(operations, 'rect[width="68"]', 'height')
      need(
        initial.length === 3 &&
          initial.every((v, i) => near(v + change[i], state[i]) && near(bars[i] / 34, state[i])) &&
          near(K, b ? 2 : 16 / 27, 0.0001) &&
          text(table).some((s) => s.startsWith('Kc') && s.endsWith(b ? '2' : K.toFixed(3))) &&
          volumes.join() === '25,50,50' &&
          letters(operations)
            .filter((e) => e.y === 160)
            .map((e) => e.s)
            .join() === '增加,减少,不变',
        id('C03') + ' 平衡表、反应商或压缩、加热、催化剂影响错误'
      )
    }
    {
      const ions = letters(step('C04', 1))
        .filter((e) => e.y === 93 && e.s !== '和')
        .map((e) => e.s)
      const neutral = step('C04', 2),
        solution = step('C04', 3),
        volume = b ? 25 : 20
      const [stock, titrant] = paths(solution, 1.25)
        .map(span)
        .filter((v) => v > 0)
      need(
        ions.join() === (b ? 'BH⁺,H⁺,Cl⁻,OH⁻' : 'Na⁺,H⁺,A⁻,OH⁻') &&
          count(neutral, '2.000 mmol') === 2 &&
          text(neutral).includes('V = ' + (2 / 0.1).toFixed(2) + ' mL') &&
          near(stock / titrant, volume / 10, 0.001) &&
          text(solution).some((s) => s.endsWith((1 / (volume + 10)).toFixed(4) + ' mol/L')),
        id('C04') + ' 电荷守恒、等量点、溶液混合体积或离子浓度错误'
      )
      const cathode = step('C05', 1),
        [left, right, membrane] = arrowData(cathode)
      need(
        left.x < 0 &&
          right.x < 0 &&
          membrane.x < 0 &&
          left.start.x < 180 &&
          right.start.x + right.x > 180 &&
          membrane.start.x > 180 &&
          membrane.start.x + membrane.x < 180 &&
          membrane.start.y > left.start.y &&
          count(cathode, 'e⁻') === 2,
        id('C05') + ' 两极电子和通过交换膜的氢离子路径错误'
      )
    }
    {
      const shared = (fig) =>
        attr(fig, 'rect[y="116"][height="11"]', 'width').reduce((s, w) => s + (w + 1) / 32, 0)
      const x = shared(step('C07', 1)),
        oxygen = shared(step('C07', 2)),
        defect = step('C07', 4)
      const empty = query(defect, 'circle[r="13"]').length,
        changed = groupsAt(defect, 1.5).length
      const positive = b ? 200 + (100 - changed) * 4 + 3 * changed : (100 - empty - changed) * 2 + 3 * changed
      need(
        near(x, b ? 1 : 4) &&
          near(oxygen, b ? 3 : 4) &&
          empty === 5 &&
          changed === 2 * empty &&
          positive === 2 * (b ? 300 - empty : 100) &&
          text(defect).some((s) => s.endsWith(b ? 'CaTiO₂.₉₅' : 'Fe₀.₉₅O')),
        id('C07') + ' 晶胞分摊或缺陷电荷补偿不守恒'
      )
      const peaks = paths(step('C08', 1), 2.2).filter((p) => p.getAttribute('d').includes('q8'))
      need(peaks.length === (b ? 1 : 3), id('C08') + ' 与分子式相符的氢谱信号数错误')
      const nitrogen = letters(step('C10', 1)).filter((e) => e.s === 'N')
      need(
        nitrogen.length === 4 &&
          nitrogen.filter((e) => e.x < 180).length === 2 &&
          nitrogen.filter((e) => e.x > 180).length === 2,
        id('C10') + ' 气体中来自两种反应物的氮原子不等量'
      )
    }
  }

  return {
    groups: [...groups].sort(),
    files: [...files].sort(),
    sides: [...sides].sort(),
    parts: [...parts].sort(),
  }
}
