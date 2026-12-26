'use strict'
// A small workbench for each topic. In these tasks, moving a control changes a
// chemical system or a proposed model. Only an explicit check records evidence.
const chemistryHands = (() => {
  const {
    t,
    label,
    r,
    p,
    l,
    o,
    f,
    g,
    arrow,
    dash,
    dot,
    xy,
    rep,
    chip,
    panel,
    ball,
    tag,
    tint,
    num,
    pixels,
    white,
    ink,
    pine,
    blue,
    edge,
    gray,
    brick,
    orange,
    sun,
    ice,
    fog,
    warm,
    plum,
    lilac,
    line,
    teal,
    sea,
  } = islandInk
  const { vessel, tube, conical, volumetric, colors, glass, rim } = inkLab
  const copper = ['#4b2727', '#823b25', '#bb582e', '#e88250', '#ffbf7f', '#ffe8b1']
  const zinc = ['#29384e', '#4a647b', '#798b9f', '#9fbdc8', '#dde2e5', '#fff']
  const charcoal = ['#1a252d', '#333a40', '#4a4c54', '#697078', '#a4a6a9', '#fff']
  const pearl = ['#455966', '#859da6', '#b1c4c8', '#dcebed', '#f6fbfc', '#fff']
  const raw = String.raw
  const map = (rows, fn) => rows.map(fn).join('')
  const clamp = (x, m, n) => Math.min(n, Math.max(m, x))
  // Saved parameters are indices/numbers only. Never interpolate stored strings.
  const read = (d, k, n, init = 0, min = 0) =>
    Object.hasOwn(d, k) && Number.isInteger(d[k]) && d[k] >= min && d[k] <= n ? d[k] : init
  const join = (...cells) => `<div class="hc-track">${cells.join('')}</div>`
  const lineUp = (...cells) => `<div class="hc-row">${cells.join('')}</div>`
  const called = (what, control) => `<div class="hc-field"><strong>${what}</strong>${control}</div>`
  const svg = (desc, body, h = 216) =>
    `<svg viewBox="0 0 360 ${h}" role="img" aria-label="${esc(desc)}" data-ink="1" xmlns="http://www.w3.org/2000/svg"><title>${esc(desc)}</title>${body}</svg>`
  const numbers = (...pairs) =>
    `<div class="hc-values">${map(pairs, ([a, b]) => `<span>${a}<b>${b}</b></span>`)}</div>`
  const registry = Object.create(null)
  const install = (ids, title, make) => {
    for (const id of ids.split(' ')) registry[id] = { title, make }
  }
  function clean(d) {
    for (const k of Object.keys(d)) delete d[k]
  }
  function scene(s) {
    const { title, make } = registry[s.id],
      d = handsState(s)
    const handlers = new Map(),
      checks = []
    const value = (k, n, init, min) => read(d, k, n, init, min)
    const control = (key, caption, fn, { on, off = false, aria = '', cls = '', quiet = false } = {}) => {
      if (!off)
        handlers.set(key, () => {
          if (!quiet) d.checked = 0
          fn()
        })
      return btn(
        caption,
        'hChem:' + key,
        'hc-key ' + cls,
        (off ? ' disabled' : '') +
          (aria ? ' aria-label="' + esc(aria) + '"' : '') +
          (on === undefined ? '' : ' aria-pressed="' + !!on + '"')
      )
    }
    const choose = (key, items, init = -1, quiet = false) => {
      const picked = value(key, items.length - 1, init)
      return lineUp(
        map(items, (a, i) =>
          control(
            key + i,
            a,
            () => {
              d[key] = i
            },
            { on: picked === i, quiet }
          )
        )
      )
    }
    const count = (key, caption, max, start = 0, min = 0, unit = '') => {
      const v = value(key, max, start, min)
      return `<div class="hc-spin"><span>${caption}</span>${control(
        key + 'Less',
        '−',
        () => {
          d[key] = v - 1
        },
        { off: v <= min, aria: caption + '减一' }
      )}<output aria-live="polite">${v}${unit}</output>${control(
        key + 'More',
        '＋',
        () => {
          d[key] = v + 1
        },
        { off: v >= max, aria: caption + '加一' }
      )}</div>`
    }
    const check = (step, ok, fix) => checks.push({ step, ok, fix })
    const answer = (key, prompt, items, right, fix, step = prompt) => {
      const v = value(key, items.length - 1, -1)
      check(
        step,
        v === right,
        v === -1 ? '先判断「' + (prompt || step) + '」。' : Array.isArray(fix) ? fix[v] : fix
      )
      return called(prompt, choose(key, items))
    }
    const swapped = value('variant', 8)
    const c = { s, id: s.id, d, value, variant: swapped, control, choose, count, answer, check }
    const view = make(c)
    const { question, figure, caption, tools = '', inputs, explain, hint, next, step, foot = '' } = view
    const bad = checks.find((v) => !v.ok)
    const tested = value('checked', 1),
      open = value('hint', 1)
    const test = control(
      'verify',
      '检验推断',
      () => {
        d.checked = 1
        handsRecord(s, !bad, bad?.step || step)
      },
      { cls: 'hc-submit', off: !!tested }
    )
    const help = control(
      'hint',
      open ? '收起提示' : '找线索',
      () => {
        d.hint = 1 - open
      },
      { quiet: true, on: !!open }
    )
    const reset = control(
      'reset',
      '重来',
      () => {
        clean(d)
        d.variant = swapped
      },
      { quiet: true }
    )
    const more = next
      ? control(
          'other',
          next[0],
          () => {
            clean(d)
            d.variant = next[1]
          },
          { quiet: true }
        )
      : ''
    const result = tested
      ? `<div class="hc-result" data-outcome="${bad ? 'retry' : 'pass'}" tabindex="-1" role="status"><strong>${bad ? '再看一步' : '验证通过'}</strong>${bad ? bad.fix : explain}</div>`
      : ''
    const html = () => `<section class="hc-book" aria-label="${esc(title)}">
      <div class="hc-lead">${question}</div>
      <div class="hc-grid">
        <div class="hc-stage">
          <div class="hc-pane">${figure}</div>
          ${tools}
          <div class="hc-caption">${caption}</div>
        </div>
        <div class="hc-desk">
          ${inputs}
          ${open ? `<div class="hc-hint" role="status">${hint}</div>` : ''}
          <div class="hc-actions">${test}${help}${reset}</div>
          ${result}
        </div>
      </div>
      ${more || foot ? `<div class="hc-foot">${foot}${more}</div>` : ''}
    </section>`
    return { html, handlers, rotate: c.rotate }
  }
  function active() {
    const lab = $('handsLab')
    if (!lab || !$('modal').open) return
    const s = bySkill[lab.dataset.id]
    return s && registry[s.id] ? { lab, s } : null
  }
  handlers.hChem = (key, el) => {
    const a = active()
    if (!a || !a.lab.contains(el)) return
    const fn = scene(a.s).handlers.get(key)
    if (!fn) return
    fn()
    if (key !== 'verify' && !db.hands[a.s.id]?.data.checked) handsTouched(a.s)
    repaintHands(a.s)
    const { lab } = a
    if (key === 'verify') {
      const report = lab.querySelector('.hc-result')
      if (report) {
        report.focus({ preventScroll: true })
        report.scrollIntoView({ block: 'nearest', behavior: 'instant' })
      }
    } else if (key === 'other' || key === 'reset') {
      $('modal').scrollTop = 0
      lab.querySelector('button:not(:disabled)')?.focus({ preventScroll: true })
    } else if (document.activeElement === document.body || document.activeElement === $('modal')) {
      const fallback = lab.querySelector('.hc-submit:not(:disabled)')
      fallback?.focus({ preventScroll: true })
    }
  }

  // Zn/Cu: progress is the extent in 0.010 mol steps, never a clock.
  // Opening either path stops current; it cannot undo deposited copper.
  function cellImage(n, wired, bridge, micro, flip) {
    const live = wired && bridge,
      dir = flip ? -1 : 1
    const left = flip ? 306 : 54,
      right = 360 - left,
      cut = left + dir * 43
    const circuit =
      p(`M${left} 88V38H${cut}M${cut + dir * 31} 38H${right}V88`, ink, 4) +
      l(cut, 38, cut + 31 * dir, wired ? 38 : 21, brick, 4) +
      [cut, cut + 31 * dir].map((x) => o(x, 38, 4.2, sun, ink, 1.8)).join('') +
      o(180, 38, 30, white, ink, 3) +
      rep(7, (j) => l(...xy(180, 48, 18, 195 + j * 25), ...xy(180, 48, 22, 195 + j * 25), gray, 1.5)) +
      t(180, 60, 'G', ink, 13) +
      l(180, 48, ...xy(180, 48, 23, live ? 317 : 270), brick, 2.5) +
      dot(180, 48, 3, edge) +
      t(180 + dir * 38, 28, '＋', brick) +
      t(180 - dir * 38, 28, '−', blue)
    const half = (zn, x) => {
      const L = x === 54,
        cx = L ? 87 : 273,
        depth = zn ? 51 - 5 * n : 51
      return (
        vessel(
          cx,
          217,
          146,
          99,
          0.81,
          zn ? 'water' : ['#70bce9', '#7dc4eb', '#8ccaee', '#99d1f1', '#a7d9f5'][n],
          '',
          false
        ) +
        panel(x - 12, 81, 24, 65 + depth, zn ? zinc : copper) +
        panel(x - 14, 77, 28, 12, zn ? zinc : copper) +
        (!zn
          ? rep(n * 7, (j) => ball(x + [-12, 11, 0][j % 3], 192 - ((j * 17) % 49), 4 + (j % 3), copper))
          : '') +
        tag(x, 110, zn ? 'Zn' : 'Cu', ink, 15, 42) +
        (micro
          ? tag(cx, 173, zn ? 'Zn²⁺' : 'Cu²⁺', zn ? edge : blue, 15, 54) +
            (live
              ? arrow(
                  x + (L ? 1 : -1) * (zn ? 15 : 32),
                  188,
                  x + (L ? 1 : -1) * (zn ? 32 : 15),
                  188,
                  zn ? edge : blue,
                  2,
                  6
                )
              : '')
          : '') +
        t(cx, 239, zn ? 'ZnSO₄ 溶液' : 'CuSO₄ 溶液', ink, 15)
      )
    }
    const salt = bridge
      ? p('M125 184V106H235V184', glass, 21) +
        p('M125 184V106H235V184', '#dbebe0', 17) +
        t(180, 87, 'KNO₃ 盐桥', edge, 14) +
        (micro && live
          ? [true, false]
              .map((isMinus) => {
                const q = (isMinus ? -1 : 1) * dir,
                  x = 180 + q * 55
                return (
                  arrow(180 + q * 4, 106, x, 106, isMinus ? brick : blue, 2.4, 7) +
                  arrow(x, 112, x, 180, isMinus ? brick : blue, 2.4, 7) +
                  tag(x, 136, isMinus ? 'NO₃⁻' : 'K⁺', isMinus ? brick : blue, 14, isMinus ? 46 : 33)
                )
              })
              .join('')
          : '')
      : dash(125, 104, 235, 104, gray, 2) + tag(180, 99, '盐桥已取出', edge, 14, 93)
    const electron =
      micro && live
        ? arrow(180 + dir * 57, 25, right - dir * 8, 25, pine, 2.5) +
          tag(180 + dir * 88, 16, 'e⁻', pine, 15, 33) +
          `<g class="hc-charge" style="--hc-flow:${dir * 36}px">${dot(180 + dir * 65, 38, 4, sun)}</g>`
        : ''
    return svg(
      '锌铜原电池，锌在' +
        (flip ? '右' : '左') +
        '侧。' +
        (live ? '电流表偏转。' : '无持续电流。') +
        (micro && live ? '电子从锌到铜，硝酸根向锌侧，钾离子向铜侧。' : ''),
      circuit + half(true, left) + half(false, right) + salt + electron,
      251
    )
  }
  install('C06-2', '追踪原电池的电子与离子', (c) => {
    const { d, value, control, choose, answer, check } = c
    const mode = value('view', 2),
      n = value('amount', 4),
      wired = value('wire', 1),
      bridge = !value('out', 1)
    const flip = c.variant === 1,
      live = wired && bridge,
      advance = (0.02 * n).toFixed(2)
    const status = !wired ? '开关断开' : !bridge ? '盐桥已取出' : n === 4 ? '达到演示上限' : '电路接通'
    const art =
      mode === 2
        ? `<div class="hc-eq"><b>锌极 · 氧化</b>${raw`$\ce{Zn -> Zn^2+ + 2e-}$`}
        <b>铜极 · 还原</b>${raw`$\ce{Cu^2+ + 2e- -> Cu}$`}
        <b>相加，约去电子</b>${raw`$\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$`}
        <small>每溶解 1 mol 锌，导线中转移 2 mol 电子，铜极析出 1 mol 铜。</small></div>`
        : cellImage(n, wired, bridge, mode === 1, flip)
    const controls = join(
      choose('view', ['宏观现象', '微观粒子', '符号表达'], 0, true),
      lineUp(
        control(
          'switch',
          wired ? '断开开关' : '闭合开关',
          () => {
            d.wire = 1 - wired
          },
          { on: !!wired }
        ),
        control(
          'bridge',
          bridge ? '拔出盐桥' : '插回盐桥',
          () => {
            d.out = +bridge
          },
          { on: bridge }
        ),
        control(
          'pass',
          n === 4 ? '已走四份' : '推进一份',
          () => {
            d.amount = n + 1
          },
          { off: !live || n >= 4, cls: 'hc-primary' }
        )
      )
    )
    check(
      '接通内外电路',
      n > 0,
      '先让电流表指针偏转，再推进一份反应。只接通导线时，怎样维持两侧溶液的电中性？'
    )
    const side = flip ? ['左侧铜池', '右侧锌池'] : ['左侧锌池', '右侧铜池']
    const a = answer(
      'electron',
      '正常放电时，电子从哪边流入外电路？',
      side,
      +flip,
      '锌片溶解时，锌原子留下两个电子。把这块金属和导线连起来看。',
      '外电路电子方向'
    )
    const b = answer(
      'anion',
      flip ? '放电时，盐桥中 K⁺ 移向哪边？' : '放电时，盐桥中 NO₃⁻ 移向哪边？',
      side,
      0,
      flip
        ? '铜离子得到电子离开溶液，原有的硫酸根还留在这里。哪一侧需要补充正电荷？'
        : '锌原子进入溶液形成正离子。若没有负离子移来补偿，哪一边会积累正电荷？',
      '盐桥电荷补偿'
    )
    const picks = Array.from({ length: 5 }, (_, j) => raw`$${(0.64 * j).toFixed(2)}\ \mathrm g$`)
    const m = value('mass', 4)
    const input = called(
      '这一刻，铜片累计增重多少？',
      lineUp(
        control(
          'down',
          '−',
          () => {
            d.mass = m - 1
          },
          { off: !m, aria: '铜片增重减少一份' }
        ),
        `<span class="hc-reading">${picks[m]}</span>`,
        control(
          'up',
          '＋',
          () => {
            d.mass = m + 1
          },
          { off: m === 4, aria: '铜片增重增加一份' }
        )
      )
    )
    check(
      '电量与析铜',
      m === n,
      '铜离子得到 2 个电子才生成 1 个铜原子。将累计电子的物质的量除以 2，再乘铜的摩尔质量。'
    )
    return {
      step: '电极、盐桥与质量',
      question: '两池都浸着金属片，为什么只接通导线还不够？',
      figure:
        art +
        numbers(['电路', status], ['累计电子', advance + ' mol'], ['锌片减重', (0.65 * n).toFixed(2) + ' g']),
      caption: live
        ? '每推进一份，锌消耗 0.010 mol。' +
          (n ? '对照三种视图，想一想每消耗 1 mol 锌会析出多少铜。' : '保持开关闭合，拔出盐桥，观察指针。')
        : (!wired
            ? '开关断开，电子无法沿导线通过。试着闭合开关。'
            : '取走盐桥，离子通路中断，电流表指针回到零。') +
          (n ? '已经析出的铜仍留在铜片上。' : !bridge ? '插回盐桥再比较。' : ''),
      inputs: join(a, b, input),
      tools: controls,
      hint: '用同一份反应对照三层图。找出金属变薄的一边，再看哪种离子能抵消溶液中新增加的正电荷。',
      explain: `放电时，锌原子失去电子，铜离子在铜片上得到电子。盐桥中的硝酸根向锌池、钾离子向铜池移动，补偿两侧溶液的电荷变化。累计有 ${advance} mol 电子通过导线，析出铜 ${(0.64 * n).toFixed(2)} g。`,
      foot: '取锌、铜的摩尔质量分别为 65 g/mol、64 g/mol，忽略副反应。指针只示偏转，沉积厚度已放大。',
      next: [flip ? '换回锌在左侧' : '交换两池再试', flip ? 0 : 1],
    }
  })

  // Orthographic molecular and crystal views. Each point appears once. Short
  // rod segments share the same depth sort as atoms, even at grazing angles.
  const pigment = {
    C: charcoal,
    N: 'azure',
    O: 'rose',
    H: pearl,
    Cl: 'jade',
    Cu: copper,
    Fe: zinc,
    Na: 'iris',
    Cs: 'ochre',
    Si: zinc,
    B: 'ochre',
    F: 'jade',
    Co: 'iris',
    La: 'jade',
  }
  const atomCache = new Map()
  function bead(x, y, s, R = 12) {
    const id = s + R
    if (!atomCache.has(id)) atomCache.set(id, ball(0, 0, R, pigment[s] || 'slate'))
    return g(x, y, atomCache.get(id))
  }
  const keyRow = (items) =>
    `<div class="hc-legend">${map(
      items,
      ([el, name]) =>
        `<span><svg viewBox="0 0 24 24" aria-hidden="true">${bead(12, 12, el, 9)}</svg>${name || el}</span>`
    )}</div>`
  function rotator(c, { points, links, name, legend, active = () => true, k = 0 }) {
    const turn = c.value('az', 359, 327),
      tip = c.value('el', 89, 19, -89)
    const zoom = k || 84 / Math.max(...points.map(([s, x, y, z]) => Math.hypot(x, y, z)))
    const draw = (az, el) => {
      const u = (az * Math.PI) / 180,
        v = (el * Math.PI) / 180,
        items = []
      const coords = points.map((row, i) => {
        const [s, x, y, z, size = 13] = row
        const a = x * Math.cos(u) + z * Math.sin(u),
          b = -x * Math.sin(u) + z * Math.cos(u)
        const X = num(180 + a * zoom),
          Y = num(111 + (y * Math.cos(v) - b * Math.sin(v)) * zoom)
        const Z = y * Math.sin(v) + b * Math.cos(v)
        const obj = s === 'e' ? dot(X - 5, Y, 3.1, plum) + dot(X + 5, Y, 3.1, plum) : bead(X, Y, s, size)
        items.push([Z + 0.07, active(i) ? obj : tint(0.13, obj)])
        return [X, Y, Z]
      })
      for (const [i, j, b = 1] of links) {
        if (!coords[i] || !coords[j]) continue
        const [x, y, z] = coords[i],
          [X, Y, Z] = coords[j]
        const dx = X - x,
          dy = Y - y,
          len = Math.hypot(dx, dy)
        if (len < 0.5) continue
        const n = Math.max(1, b),
          offset = b > 1 ? 5.5 : 0
        const w = b === 0 ? 1.5 : b < 0 ? 1.8 : b === 1 ? 4 : 2.75,
          parts = b < 0 ? 1 : 4
        for (let m = 0; m < n; m++)
          for (let j = 0; j < parts; j++) {
            const d = (m - (n - 1) / 2) * offset,
              q = j / parts
            const a = x - (d * dy) / len + q * dx,
              y0 = y + (d * dx) / len + q * dy
            items.push([
              z + ((Z - z) * (j + 0.5)) / parts - 0.08,
              l(
                a,
                y0,
                a + dx / parts,
                y0 + dy / parts,
                b === 0 ? '#749897' : b === -2 ? brick : b < 0 ? plum : edge,
                w,
                b < 0 ? '5 3' : 'none'
              ),
            ])
          }
      }
      return svg(
        name + '，正交投影。水平 ' + az + '°，仰俯 ' + el + '°。球的大小只作标记。',
        items
          .sort((a, b) => a[0] - b[0])
          .map((i) => i[1])
          .join(''),
        222
      )
    }
    const move = (da, de, show) => {
      c.d.az = (((turn + Math.round(da)) % 360) + 360) % 360
      c.d.el = clamp(tip + Math.round(de), -89, 89)
      if (show) show.innerHTML = draw(c.d.az, c.d.el)
    }
    c.rotate = move
    const cmd = (key, caption, fn) => c.control(key, caption, fn, { quiet: true })
    return {
      figure:
        `<div class="hc-rot" tabindex="0" role="group" aria-label="${esc(name)}，拖动或按方向键旋转">${draw(turn, tip)}</div>` +
        keyRow(legend || [...new Set(points.map((e) => e[0]))].filter((s) => s !== 'e').map((v) => [v])),
      tools: lineUp(
        cmd('left', '左转', () => move(-30, 0)),
        cmd('right', '右转', () => move(30, 0)),
        cmd('up', '上转', () => move(0, -25)),
        cmd('down', '下转', () => move(0, 25)),
        cmd('front', '正视', () => {
          c.d.az = 0
          c.d.el = 0
        })
      ),
      foot: '拖动模型或按方向键旋转。球的大小不表示半径。',
    }
  }
  document.addEventListener('pointerdown', (e) => {
    const target = e.target.closest?.('#handsLab .hc-rot')
    if (!target || !e.isPrimary || e.button !== 0) return
    const a = active()
    if (!a) return
    const move = scene(a.s).rotate
    if (!move) return
    const { clientX: x, clientY: y, pointerId: id } = e
    const spin = (ev) => {
      if (ev.pointerId === id && target.isConnected)
        move((ev.clientX - x) * 0.75, (y - ev.clientY) * 0.75, target)
    }
    const end = (ev) => {
      if (ev.pointerId !== id) return
      target.removeEventListener('pointermove', spin)
      target.removeEventListener('lostpointercapture', end)
      if (target.isConnected) {
        handsTouched(a.s)
        save()
      }
    }
    target.setPointerCapture(id)
    target.addEventListener('pointermove', spin)
    target.addEventListener('lostpointercapture', end)
  })
  document.addEventListener('keydown', (e) => {
    const target = e.target.closest?.('#handsLab .hc-rot')
    if (!target) return
    const key = { ArrowLeft: [-15, 0], ArrowRight: [15, 0], ArrowUp: [0, 15], ArrowDown: [0, -15] }[e.key]
    const a = active()
    if (!key || !a) return
    e.preventDefault()
    scene(a.s).rotate?.(...key, target)
    handsTouched(a.s)
    save()
  })
  const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i))
  const spokes = (n, r = 1) => many(n, (j) => [...xy(0, 0, r, (360 * j) / n - 90), 0])
  const tetra = [
    [1, 1, 1],
    [1, -1, -1],
    [-1, 1, -1],
    [-1, -1, 1],
  ].map((p) => p.map((x) => x / Math.sqrt(3)))
  const axis = [
    [1, 0, 0],
    [-1, 0, 0],
    [0, 1, 0],
    [0, -1, 0],
    [0, 0, 1],
    [0, 0, -1],
  ]
  const star = (name, s, q, dirs, n = 1) => ({
    name,
    points: [[s, 0, 0, 0, 17], ...dirs.map((x) => [q, ...x, q === 'H' ? 10 : 14])],
    links: dirs.map((_, i) => [0, i + 1, n]),
  })
  function spinner(c, key, labelText, goal, max, fix) {
    const v = c.value(key, max)
    c.check(labelText, v === goal, typeof fix === 'function' ? fix(v) : fix)
    return c.count(key, labelText, max)
  }
  const cycle = (c, items) => items[c.variant % items.length]
  const nextCase = (c, items, key = '换一个模型') => [key, (c.variant + 1) % items.length]
  install('C14-1', '旋转分子，补全电子域', (c) => {
    const bent = [
      [0.791, 0.612, 0],
      [-0.791, 0.612, 0],
    ]
    const nh = spokes(3, 0.938).map(([x, z]) => [x, 0.347, z])
    const cases = [
      [star('NH₃', 'N', 'H', nh), [[0, -1, 0]], 'N', 3, 2, '三角锥形'],
      [
        star('H₂O', 'O', 'H', bent),
        [
          [0, -0.58, 0.82],
          [0, -0.58, -0.82],
        ],
        'O',
        2,
        1,
        'V 形',
      ],
      [star('CO₂', 'C', 'O', axis.slice(0, 2), 2), [], 'C', 2, 0, '直线形'],
      [star('CH₄', 'C', 'H', tetra), [], 'C', 4, 3, '正四面体形'],
      [star('BF₃', 'B', 'F', spokes(3)), [], 'B', 3, 4, '平面三角形'],
    ]
    const [model, pairs, center, bonds, form, shape] = cycle(c, cases)
    const show = c.value('layers', 1)
    if (show) for (const pair of pairs) model.points.push(['e', ...pair])
    const box = rotator(c, model)
    const ins =
      spinner(
        c,
        'directions',
        '中心原子成键方向',
        bonds,
        5,
        '只数中心原子连向几个原子。同一双键中的 σ 键和 π 键合起来只算一个电子域。'
      ) +
      spinner(
        c,
        'lone',
        '中心原子孤电子对',
        pairs.length,
        4,
        '从中心原子的价电子中扣除用于成键的电子，剩下的每两个组成一对。'
      ) +
      c.answer(
        'shape',
        '只看原子核的位置',
        ['直线形', 'V 形', '三角锥形', '正四面体形', '平面三角形'],
        form,
        '试着把模型转到侧面。判断分子形状时看中心原子和相连的原子，不把孤电子对当作一个原子。',
        '分子形状'
      )
    return {
      ...box,
      step: '成键方向与孤电子对',
      question: `${model.name} 中心的 ${center} 周围有几个电子域？旋转到侧面再判断。`,
      tools: join(box.tools, c.choose('layers', ['只看原子', '查中心孤电子对'], 0, true)),
      inputs: ins,
      caption: show
        ? pairs.length
          ? '一组紫色双点代表一对孤电子，位置仅示取向。'
          : '中心原子没有孤电子对。'
        : '双键沿同一方向，转动时注意被挡住的原子。',
      hint: '先数与中心原子相连的原子，再检查中心原子的孤电子对。电子域数影响空间排布。',
      explain: `${center} 周围共有 ${bonds + pairs.length} 个电子域，其中 ${pairs.length} 对是孤电子对。只保留各原子的位置，${model.name} 呈${shape}。`,
      next: nextCase(c, cases),
    }
  })
  function alkene(side = 0) {
    const alt = side < 0 ? -1 : 1
    return {
      name: !side ? '乙烯' : (side === 1 ? '顺' : '反') + '-1,2-二氯乙烯',
      points: [
        ['C', -0.66, 0, 0],
        ['C', 0.66, 0, 0],
        [side ? 'Cl' : 'H', -1.27, -1, 0],
        ['H', -1.27, 1, 0, 10],
        [side ? 'Cl' : 'H', 1.27, -alt, 0],
        ['H', 1.27, alt, 0, 10],
      ],
      links: [
        [0, 1, 2],
        [0, 2],
        [0, 3],
        [1, 4],
        [1, 5],
      ],
    }
  }
  const acetylene = () => ({
    name: '乙炔',
    points: [
      ['C', -0.6, 0, 0],
      ['C', 0.6, 0, 0],
      ['H', -1.65, 0, 0, 10],
      ['H', 1.65, 0, 0, 10],
    ],
    links: [
      [0, 1, 3],
      [0, 2],
      [1, 3],
    ],
  })
  install('C14-2 C04-3', '拆开分子里的共用电子对', (c) => {
    const peroxide = {
      name: 'H₂O₂',
      points: [
        ['O', -0.72, 0, 0],
        ['O', 0.72, 0, 0],
        ['H', -0.97, 0.92, 0, 10],
        ['H', 0.97, -0.33, 0.86, 10],
      ],
      links: [
        [0, 1],
        [0, 2],
        [1, 3],
      ],
    }
    const hc = {
      name: 'HCN',
      points: [
        ['H', -1.1, 0, 0, 10],
        ['C', 0, 0, 0],
        ['N', 1.15, 0, 0],
      ],
      links: [
        [0, 1],
        [1, 2, 3],
      ],
    }
    const basic = c.id === 'C04-3',
      cases = basic ? [peroxide, alkene(), star('CH₄', 'C', 'H', tetra)] : [hc, acetylene(), alkene()]
    const model = cycle(c, cases)
    const total = model.links.reduce((a, v) => a + (v[2] || 1), 0),
      n = model.links.length
    const picked = c.value('mark', 2)
    const box = rotator(c, {
      ...model,
      active: (i) =>
        !picked ||
        model.links.some(([a, b, v = 1]) => (a === i || b === i) && (picked === 1 ? v === 1 : v > 1)),
    })
    return {
      ...box,
      step: '共价键计数',
      question: `转动 ${model.name}，区分相连的原子对数和共用电子对数。`,
      tools: join(box.tools, c.choose('mark', ['全部', '单键两端', '多重键两端'], 0, true)),
      caption: '亮色球标记所选键两端的原子。多根平行线表示键级，未画出轨道形状。',
      inputs: basic
        ? spinner(
            c,
            'single',
            '单键数',
            model.links.filter((v) => !v[2]).length,
            7,
            '找只有一条连接线的原子对，别漏看氢。'
          ) +
          spinner(
            c,
            'shared',
            '共用电子对总数',
            total,
            9,
            '双键含两对共用电子，单键含一对。未成键的孤电子对不计入。'
          )
        : spinner(c, 'sigma', 'σ 键数', n, 7, '每对成键原子之间都有一根 σ 键，即使两者之间形成三键。') +
          spinner(c, 'pi', 'π 键数', total - n, 6, '先从每个多重键中扣掉一根 σ 键，剩下的才是 π 键。'),
      hint: '转到正视图。先沿每一对相连的原子走一遍，再数哪些位置还有额外的平行线。',
      explain: `${model.name} 中有 ${n} 对直接相连的原子，共用 ${total} 对电子。${basic ? '单键、双键分别按一对、两对计。' : '其中 ' + n + ' 根 σ 键，' + (total - n) + ' 根 π 键。'}`,
      next: nextCase(c, cases),
    }
  })
  install('C14-3 C17-2', '翻转视角，辨认双键两侧', (c) => {
    const pol = c.id === 'C14-3',
      cis = c.variant !== 1,
      model = alkene(cis ? 1 : -1)
    const focus = c.value('mark', 1)
    const box = rotator(c, {
      ...model,
      name: '1,2-二氯乙烯',
      active: (i) => !focus || [0, 1, 2, 4].includes(i),
    })
    return {
      ...box,
      step: pol ? '键偶极与分子极性' : '烯烃顺反异构',
      question: '旋转整个分子，能让两个氯原子从双键的同侧变到异侧吗？',
      tools: join(box.tools, c.choose('mark', ['看全部', '突出碳和氯'], 0, true)),
      caption: '1,2-二氯乙烯。转动的是视角，原子之间的相对位置不变。',
      inputs:
        c.answer(
          'side',
          '两个氯相对双键轴位于',
          ['同侧', '异侧'],
          cis ? 0 : 1,
          '沿着双键想象一条分界线。若从侧面看不清，可转回正视。',
          '顺反位置'
        ) +
        (pol
          ? c.answer(
              'polar',
              '该分子是',
              ['极性分子', '非极性分子'],
              cis ? 0 : 1,
              '对照两根 C—Cl 键的方向。只有整体键偶极矢量和为零，才是非极性分子。',
              '分子极性'
            )
          : c.answer(
              'rotate',
              '变为另一构型需要',
              ['整体旋转', '改变双键的成键状态'],
              1,
              '整体旋转保留相对位置，碳碳双键不能像碳碳单键那样自由旋转。',
              '双键旋转受限'
            )),
      hint: '先把两个氯都突出，再看碳碳双键轴是否将两个氯分开。',
      explain:
        (cis
          ? '同侧为顺式，键偶极不能完全抵消，分子有极性。'
          : '异侧为反式，分子有对称中心，键偶极相互抵消。') + '转动视角不会改变构型。',
      next: ['换另一种构型', cis ? 1 : 0],
    }
  })

  // Every conventional cube is assembled from integer triples in half-edge
  // units. k nonzero coordinates means 2^k cells share that boundary site.
  function cubic(c, name, sites, legend) {
    const points = [],
      links = [],
      counts = [0, 0, 0, 0],
      totals = {}
    for (const x of [-1, 0, 1])
      for (const y of [-1, 0, 1])
        for (const z of [-1, 0, 1]) {
          const q = x * x + y * y + z * z,
            atom = sites[q]
          if (!atom) continue
          const j = points.length
          if (q === 3)
            points.forEach(([, u, v, w, , n], i) => {
              if (n === 3 && (x - u) ** 2 + (y - v) ** 2 + (z - w) ** 2 === 4) links.push([i, j, 0])
            })
          totals[atom] = (totals[atom] || 0) + 1 / 2 ** q
          counts[q]++
          points.push([atom, x, y, z, 11, q])
        }
    const kind = c.value('kind', 4),
      near = c.value('nearest', 1)
    if (near && c.id === 'C15-4') {
      const center = points.findIndex((v) => !v[5]),
        base = points.findIndex((v) => v[5] === 3)
      if (center >= 0)
        points.forEach((v, i) => {
          if (v[5] === 3) links.push([center, i, -2])
        })
      else
        points.forEach(([, x, y, z, , n], i) => {
          if (n === 1 && x + y + z === -1) links.push([base, i, -2])
        })
    }
    const box = rotator(c, {
      name,
      points,
      links,
      legend,
      active: (i) => !kind || points[i][5] === 4 - kind,
      k: 53,
    })
    const selector = c.choose('kind', ['全部', '顶点', '棱心', '面心', '体心'], 0, true)
    const known = kind
      ? '亮起 ' + counts[4 - kind] + ' 个' + ['', '顶点', '棱心', '面心', '体心'][kind] + '位置。'
      : '分层看位点，转动后检查背面。'
    return { ...box, tools: join(box.tools, selector), known, totals }
  }
  install('C15-2', '转动晶胞，分层均摊', (c) => {
    const cases = [
      ['面心立方铜', [null, 'Cu', null, 'Cu'], 'Cu', 2, 4],
      ['氯化钠', ['Na', 'Cl', 'Na', 'Cl'], 'Na', 4, 4],
      ['氯化铯', ['Cs', null, null, 'Cl'], 'Cl', 8, 1],
    ]
    const [title, sites, atom, share, total] = cycle(c, cases)
    const box = cubic(c, title, sites),
      spot = { 2: '面心', 4: '棱心', 8: '顶点' }[share]
    return {
      ...box,
      step: '晶胞位置均摊',
      question: `${title}的这个常规晶胞里，${atom} 实际分到几份？`,
      inputs:
        c.answer(
          'den',
          spot + '粒子由几个晶胞共享？',
          ['1', '2', '4', '8'],
          Math.log2(share),
          '数一数有几个坐标在边界上。每多一个边界方向，就多一倍相邻晶胞。',
          '晶胞共享数'
        ) +
        spinner(
          c,
          'total',
          atom + ' 折合粒子数',
          total,
          10,
          '先将每类位点的数目除以共享数，再将同一元素的贡献相加。体心全归本晶胞。'
        ),
      caption: box.known + '方框表示晶胞边界，连线不表示化学键。',
      hint: '想象沿每个方向把相同晶胞紧贴着铺开。顶点落在三组边界上，棱心落在两组，面心落在一组。',
      explain:
        atom === 'Na'
          ? 'Na⁺ 占棱心和体心，12÷4＋1＝4。Cl⁻ 位于顶点与面心，8÷8＋6÷2 也等于 4。'
          : atom === 'Cu'
            ? '顶点 8÷8＝1，面心 6÷2＝3，合计 4 个铜原子。'
            : '顶点 8 个 Cl⁻ 共贡献 1 个，体心 1 个 Cs⁺ 完全属于本晶胞，数目比为 1∶1。',
      next: nextCase(c, cases, '换一种晶胞'),
    }
  })
  install('C15-3', '从晶胞模型推算密度', (c) => {
    const fe = c.variant === 1,
      a = fe ? 286 : 361,
      M = fe ? 56 : 64,
      n = fe ? 2 : 4,
      el = fe ? 'Fe' : 'Cu'
    const title = fe ? '体心立方铁' : '面心立方铜',
      box = cubic(c, title, fe ? ['Fe', null, null, 'Fe'] : [null, 'Cu', null, 'Cu'])
    const u = c.value('total', 8),
      exp = c.value('exp', 2, -1)
    const density = (k) => (k * M) / (6.02e23 * (a * 1e-10) ** 3)
    return {
      ...box,
      question: `${title}的边长为 ${a} pm。一个晶胞的质量和体积怎样配对？`,
      step: '晶胞密度',
      caption: box.known + `${el} 的摩尔质量取 ${M} g/mol。`,
      figure:
        box.figure +
        numbers(
          ['边长', a + ' pm'],
          [
            '按你的均摊数和单位换算',
            exp === 1
              ? density(u).toFixed(2) + ' g/cm³'
              : exp < 0
                ? '待换算'
                : (density(u) * [1e6, 1, 1e-9][exp]).toExponential(2) + ' g/cm³',
          ]
        ),
      inputs:
        spinner(c, 'total', '晶胞内原子数', n, 8, '角上的八个粒子共贡献一个。再看体心或面心各占多少份。') +
        c.answer(
          'exp',
          '1 pm 换成 cm 是',
          ['10⁻¹² cm', '10⁻¹⁰ cm', '10⁻⁷ cm'],
          1,
          '皮米是 10⁻¹² 米。1 米等于 100 厘米，长度单位换好后还要把整个边长立方。',
          '晶胞长度单位'
        ),
      hint: raw`单胞质量为 $nM/N_\mathrm A$，体积为 $a^3$。用克和厘米作单位，检查密度的数量级。`,
      explain: `单胞中有 ${n} 个原子。单胞质量为 ${n}×${M}÷(6.02×10²³) g，除以 (${a}×10⁻¹⁰ cm)³，密度约 ${density(n).toFixed(2)} g/cm³。`,
      next: [fe ? '换成面心立方铜' : '换成体心立方铁', fe ? 0 : 1],
    }
  })
  install('C15-4', '在晶胞里找最近邻', (c) => {
    const bcc = c.variant !== 1,
      box = cubic(
        c,
        bcc ? '体心立方铁' : '面心立方铜',
        bcc ? ['Fe', null, null, 'Fe'] : [null, 'Cu', null, 'Cu']
      )
    const target = bcc ? '体心' : '同一顶点',
      show = c.value('nearest', 1)
    return {
      ...box,
      question: `从${target}出发，找出本晶胞内的最近邻，再确定相切方向。`,
      step: '相切与最近邻',
      tools: join(
        box.tools,
        c.control(
          'bond',
          show ? '隐藏近邻线' : '标出胞内最近邻',
          () => {
            c.d.nearest = 1 - show
          },
          { on: !!show, quiet: true }
        )
      ),
      caption: (bcc ? '体心立方铁。' : '面心立方铜。') + box.known + '图中球半径已缩小。',
      inputs:
        spinner(
          c,
          'local',
          '本晶胞内最近邻数',
          bcc ? 8 : 3,
          12,
          bcc ? '从体心到八个顶点的距离相同。' : '只看同一个顶点所在的三个面。相邻晶胞中的近邻这一步先不计。'
        ) +
        c.answer(
          'contact',
          '硬球相切沿哪条直线？',
          ['棱', '面对角线', '体对角线'],
          bcc ? 2 : 1,
          '先连接等距最近邻，再把连线延长，看看它穿过哪个位置。',
          '相切方向'
        ),
      hint: '相切方向上的相邻两个原子中心距等于 2r。从一个顶点经过图中间的原子中心到对面顶点，共跨四个半径。',
      explain: bcc
        ? raw`体心共有 8 个等距顶点作近邻，沿体对角线相切，$\sqrt3\,a=4r$。`
        : raw`一个顶点在本胞内有 3 个相邻面心，考虑空间中全部晶胞时有 12 个最近邻。沿面对角线相切，$\sqrt2\,a=4r$。`,
      next: [bcc ? '改看面心立方' : '改看体心立方', bcc ? 1 : 0],
    }
  })
  install('C26-1', '让缺氧晶体恢复电中性', (c) => {
    const more = c.variant === 1,
      loss = more ? 2 : 1,
      A = 30 - loss
    const box = cubic(
      c,
      '钙钛矿理想位点',
      ['Fe', 'O', null, 'La'],
      [
        ['La', 'La³⁺'],
        ['Fe', '铁'],
        ['O', '氧位点'],
      ]
    )
    const want = c.value('reduced', 10),
      q = 60 - want - 2 * A
    return {
      ...box,
      step: '氧空位与电荷补偿',
      question: `把 10 个 LaFeO₃ 晶胞放在一起，少 ${loss} 个 O²⁻。若仅靠铁变价补偿，多少个铁应变为二价？`,
      caption: box.known + '图示无缺陷的理想位点，稀疏空位按 10 个晶胞的总量统计。',
      figure:
        box.figure +
        numbers(
          ['现有氧', A + ' 个'],
          ['按你的分配，净电荷', q ? (q > 0 ? '＋' : '−') + Math.abs(q) + 'e' : '0']
        ),
      inputs:
        spinner(c, 'oxygen', '原单胞的氧原子数', 3, 6, '面心氧各占一半，共有 6 个面。') +
        spinner(
          c,
          'reduced',
          '10 胞中二价铁数',
          loss * 2,
          10,
          '每缺一个氧离子就少了两个单位的负电荷。一个铁由三价变二价，正电荷只减少一个单位。'
        ),
      hint: '未缺氧时铁全为三价。把每一份正负电荷都按 10 个晶胞的总量相加，检查结果是否为零。',
      explain: `原来 10 个晶胞有 30 个氧离子。移去 ${loss} 个 O²⁻ 需要 ${2 * loss} 个 Fe³⁺ 降为 Fe²⁺，平均铁价态为＋${(3 - 0.2 * loss).toFixed(1)}。`,
      next: [more ? '减少一个空位' : '再增加一个空位', more ? 0 : 1],
    }
  })
  install('C15-1', '沿晶格追踪共享的氧', (c) => {
    const silicon = c.variant === 0
    const model = star(
      silicon ? '二氧化硅局部网络' : '金刚石局部网络',
      silicon ? 'Si' : 'C',
      silicon ? 'O' : 'C',
      tetra
    )
    if (silicon)
      tetra.forEach(([x, y, z], j) => {
        const coords = [x, y, z].map((v, i) => v * (i === j % 3 ? 1 : 2.25))
        model.links.push([j + 1, model.points.length])
        model.points.push(['Si', ...coords, 12])
      })
    const box = rotator(c, model)
    return {
      ...box,
      step: '共价晶体局部均摊',
      question: silicon
        ? '每个硅周围有四个氧，为什么组成仍然是 SiO₂？'
        : '金刚石中，每摩尔碳原子对应几摩尔碳碳键？',
      caption: '看中心原子的完整近邻。只画局部连接，外层键已截断，桥角不按比例。',
      inputs:
        spinner(c, 'adj', '中心原子的近邻数', 4, 6, '转动到斜着看，数清中心原子直接连出的四条线。') +
        spinner(
          c,
          'share',
          silicon ? '每个氧连几个硅' : '每根键由几个碳共享',
          2,
          4,
          '沿连接线向两端追踪，相邻的两个中心都会数到同一份。'
        ) +
        spinner(
          c,
          'n',
          silicon ? '每个硅折合氧数' : '每个碳折合键数',
          2,
          5,
          '把每个中心直接连出的数目除以共享数。'
        ),
      hint: '从中心向各方向数一次，再回头看相邻中心是否也会把同一个氧或同一根键计入。',
      explain: silicon
        ? '每个硅周围有四个氧，每个桥氧由两个硅共享，氧与硅的原子数之比为 2∶1。'
        : '一个碳连出四根键，每根被两个碳共享。1 mol 碳原子对应 2 mol 碳碳键。',
      next: [silicon ? '换成金刚石' : '换成二氧化硅', silicon ? 1 : 0],
    }
  })
  install('C15-5', '绕中心离子数配位原子', (c) => {
    const count = c.variant === 1,
      model = star('钴配合物内界', 'Co', 'N', axis)
    if (count)
      for (const [i, j] of [
        [0, 2],
        [1, 4],
        [3, 5],
      ]) {
        const a = model.points.length
        model.points.push(
          ['C', ...axis[i].map((u, k) => 1.22 * u + 0.69 * axis[j][k]), 9],
          ['C', ...axis[j].map((u, k) => 1.22 * u + 0.69 * axis[i][k]), 9]
        )
        model.links.push([i + 1, a], [a, a + 1], [a + 1, j + 1])
      }
    const box = rotator(c, model)
    return {
      ...box,
      question: count
        ? '每个乙二胺用两个氮与钴配位。六根配位键对应几个配体？'
        : '六个氨分子围绕一个钴离子。若改用双齿配体，配位数一定改变吗？',
      caption: count
        ? '省略氢。用 N—C—C—N 的连接关系辨认每个乙二胺，环的形状仅作示意。'
        : '仅显示 [Co(NH₃)₆]³⁺ 中心和供体原子，省略氢。',
      inputs:
        spinner(c, 'coord', '钴的配位数', 6, 8, '数与中心钴直接相连的氮原子，转到斜侧看背后。') +
        spinner(
          c,
          'lig',
          '配体个数',
          count ? 3 : 6,
          8,
          count
            ? '两颗氮球若由同一条碳链连接，就属于同一个配体。'
            : '每个氨分子用一个氮原子的孤电子对参与配位。'
        ),
      step: '配位数与配体数',
      hint: '配位数数的是直接配位的原子。一个配体可以贡献多个配位原子。',
      explain: '配位数都为 6。单齿氨配体需 6 个，双齿乙二胺配体只需 3 个。',
      next: [count ? '换成氨' : '换成乙二胺', count ? 0 : 1],
    }
  })

  // Illustrative elementary gas reaction A ⇌ 2B. The kinetic model gives
  // dB/dt=k+(S-B)-2k-B², with S=2[A]+[B]. Integrate exactly between jumps.
  const edits = [
    ['压至 0.50 L', 0.5],
    ['拉至 2.0 L', 2],
    ['恒容加 A', 1, 0.5],
    ['恒容加 B', 1, 0, 0.5],
    ['恒容升温', 1, 0, 0, 1, 1.5],
    ['加催化剂', 1, 0, 0, 0.5, 3],
    ['恒容加惰气', 1],
    ['恒压加惰气', 2],
  ]
  function kinetics(change) {
    const [what, V, da = 0, db = 0, K = 0.5, k = 1] = edits[change],
      a = (0.5 + da) / V,
      b = (0.5 + db) / V
    const S = 2 * a + b,
      R = Math.sqrt(K * K + 8 * K * S),
      B = (2 * K * S) / (R + K),
      A = (S - B) / 2
    const diff = (b * b) / a - K,
      sign = Math.abs(diff) < 1e-8 ? 0 : diff < 0 ? 1 : -1
    const at = (time) => {
      const r = ((b - B) / (b + (R + K) / 4)) * Math.exp(-k * R * time)
      const x = (B + (r * (R + K)) / 4) / (1 - r)
      return [(S - x) / 2, x]
    }
    return { what, V, da, db, K, k, a, b, A, B, Q: (b * b) / a, sign, at }
  }
  function curves(m, stage, rates) {
    const { a, b, k, K, at, A, B } = m
    const both = ([x, y]) => (rates ? [K * k * x, k * y * y] : [x, y])
    const colors = [blue, brick],
      start = rates ? 0.25 : 0.5
    const current = stage === 0 ? [start, start] : both(stage === 1 ? [a, b] : stage === 2 ? at(0.5) : [A, B])
    const hi = Math.max(0.65, ...both([a, b]), ...both([A, B])) * 1.14
    const y = (v) => num(178 - (119 * v) / hi),
      X = [70, 104, 162, 318][stage]
    const tracks = map(colors, (h, j) => {
      const right = stage === 3 ? 214 : stage === 2 ? 58 : 0
      const track = stage
        ? `M104 ${y(both([a, b])[j])}` +
          many(right / 2, (i) => `L${106 + 2 * i} ${y(both(at((1.5 * (i + 1)) / (115 - i)))[j])}`).join('')
        : ''
      return (
        dash(39, y(start), 104, y(start), h, 2.2, j ? '4 6' : '10 0') +
        (stage
          ? dash(104, y(start), 104, y(both([a, b])[j]), h, 1.4) +
            p(track, h, 2.3, 'none', j ? '6 4' : 'none')
          : '') +
        o(X, y(current[j]), j ? 3.1 : 5.1, j ? h : white, h, 2)
      )
    })
    return svg(
      '蓝色实线和红色虚线分别表示' +
        (rates ? '正、逆反应速率' : 'A、B 浓度') +
        '，原平衡至' +
        ['原平衡', '条件刚改变', '反应中', '新平衡'][stage],
      t(12, 19, rates ? '反应速率／(mol·L⁻¹·s⁻¹)' : '浓度／(mol·L⁻¹)', ink, 14, 'start') +
        map(
          colors,
          (col, i) =>
            p(`M${203 + 80 * i} 16h22`, col, 2.5, 'none', i ? '5 3' : 'none') +
            t(250 + 80 * i, 21, (rates ? ['正向', '逆向'] : ['A', 'B'])[i], col, 14)
        ) +
        arrow(37, 178, 37, 41, edge) +
        arrow(37, 178, 346, 178, edge) +
        t(22, 182, '0', edge, 13) +
        t(18, y(start) + 5, start.toFixed(2), edge, 13) +
        dash(104, 50, 104, 178, gray, 1.2) +
        t(104, 43, '改变条件', edge, 13) +
        tracks +
        t(64, 201, '原平衡', edge, 13) +
        t(165, 201, '反应中', edge, 13) +
        t(301, 201, '时间趋长', edge, 13),
      214
    )
  }
  function shift(c) {
    const is = c.id,
      rate = is === 'C06-3',
      speed = is === 'C10-1',
      gas = is === 'C10-3',
      temp = is === 'C10-4',
      advanced = is === 'C26-2'
    const changes = rate
      ? [5, 0, 2]
      : speed
        ? [2, 3, 0]
        : gas
          ? [6, 7, 0, 1]
          : temp
            ? [4, 5]
            : advanced
              ? [0, 2, 3, 1]
              : [0, 1, 2, 3]
    const i = changes[c.value('edit', changes.length - 1)],
      m = kinetics(i),
      s = c.value('at', 3)
    const { a, b, A, B, Q, K, V, k, sign } = m,
      rates = c.value('graph', 1, +rate)
    const [x, y] = s === 0 ? [0.5, 0.5] : s === 1 ? [a, b] : s === 2 ? m.at(0.5) : [A, B]
    const answerSign = sign > 0 ? 0 : sign < 0 ? 1 : 2
    const ratio = sign > 0 ? 0 : sign < 0 ? 2 : 1
    const times = ['原平衡', '刚改变', '反应中', '新平衡']
    const shown = rates
      ? numbers(
          ['正向', ((s ? K * k : 0.5) * x).toFixed(3)],
          ['逆向', ((s ? k : 1) * y * y).toFixed(3)],
          ['体积', (s ? V : 1) + ' L']
        )
      : numbers(['c(A)', x.toFixed(3)], ['c(B)', y.toFixed(3)], ['体积', (s ? V : 1) + ' L'])
    const arrowTask = () =>
      c.answer(
        'move',
        '条件改变后，净反应方向如何？',
        ['正向', '逆向', '不移动'],
        answerSign,
        '只看刚改变的一刻。反应商比新平衡常数小则正向，大则逆向，相等就不移动。',
        '平衡移动'
      )
    // Check the first inference shown, then the remaining comparison.
    let inputs, why
    if (speed) {
      inputs =
        arrowTask() +
        spinner(
          c,
          'ratio',
          'B 的浓度变化速率是 A 的几倍',
          2,
          4,
          '同一时间内，每转化一份 A 就有两份 B 同时生成或消耗。不要把扰动瞬间的跳变量算进反应。'
        )
      why = '取条件刚改变到 0.5 s 的同一段时间。两条线的浓度改变量绝对值之比为 1∶2，除以同一时间后仍为 1∶2。'
    } else if (rate) {
      inputs =
        arrowTask() +
        c.answer(
          'flux',
          '新平衡时的正、逆反应速率',
          ['都等于零', '相等且非零', '不相等'],
          1,
          '两条浓度线水平，说明净变化率为零。换到速率图，看看两条线停在零线上方还是零线上。',
          '动态平衡'
        )
      why = '可逆反应达到平衡时，正、逆反应速率相等且非零。催化剂能使两者同时增大，平衡组成不变。'
    } else if (temp) {
      inputs =
        c.answer(
          'kt',
          '与原平衡相比，K 怎样变？',
          ['变大', '变小', '不变'],
          i === 4 ? 0 : 2,
          '正向吸热，升温时 K 增大。催化剂同时改变正逆反应速率常数，不改变它们的比。',
          '温度与平衡常数'
        ) + arrowTask()
      why =
        i === 4
          ? '升温后 K 变大，原来的 Q 小于新 K，反应正向进行，B 的平衡浓度升高。'
          : '催化剂加快正、逆反应，K 不变。这个体系原本已经平衡，所以浓度不再改变。'
    } else if (gas) {
      inputs =
        c.answer(
          'instant',
          '刚改变时 c(B) 与原来相比',
          ['变大', '变小', '不变'],
          V < 1 ? 0 : V > 1 ? 1 : 2,
          '瞬间 B 的量不变。看容器体积是否改变，恒压加入惰性气体时题设体积增大。',
          '体积与浓度'
        ) + arrowTask()
      why =
        '对反应物和产物都没有加料。浓度同时变为原来的 1/V 倍，反应商也变为原来的 1/V 倍，这里 V 用升的数值。'
    } else if (advanced) {
      inputs =
        arrowTask() +
        c.answer(
          'nB',
          '再平衡时，B 比刚改变时',
          ['增加', '减少', '相同'],
          answerSign,
          '反应进行阶段体积固定。先区分瞬间变化和随后的反应，再用变化量检查方向。',
          '分段分析'
        ) +
        c.answer(
          'back',
          '计算净反应量时要扣除哪一项？',
          ['初始 B', '刚改变后的 B', '无需扣除'],
          1,
          '体积跳变或直接加料会改变浓度。用反应前后两次 B 的物质的量作差，基准必须取改变条件后的瞬间。',
          '反应量的起点'
        )
      why = `用改变后的体积 ${V} L 乘 B 的浓度变化，得净变化量 ${((B - b) * V).toFixed(3)} mol。A 的净变化量是它的负二分之一。`
    } else {
      inputs =
        c.answer(
          'quotient',
          '刚改变时比较 Q 和 K',
          ['Q ＜ K', 'Q ＝ K', 'Q ＞ K'],
          ratio,
          'Q 用改变后、反应前的浓度。B 的浓度要平方，A 的浓度只取一次。',
          '瞬时反应商'
        ) + arrowTask()
      why = `刚改变时 Q＝${b.toFixed(2)}²÷${a.toFixed(2)}＝${Q.toFixed(3)}。当 Q 回到 ${K} 时，正、逆反应速率相等。`
    }
    const note = [
      '只压缩容器',
      '只扩大容器',
      '加入 0.50 mol A',
      '加入 0.50 mol B',
      '正向吸热，升温后 K＝1.00',
      '正、逆速率常数均乘 3',
      '体积不变',
      '保持总压，体积增至 2.0 L',
    ][i]
    return {
      question: raw`$\ce{A(g) <=> 2B(g)}$ 已平衡。${note}，哪些量会发生变化？`,
      figure: curves(m, s, rates) + shown,
      tools: join(c.choose('at', times, 0, true), c.choose('graph', ['浓度曲线', '正逆速率'], +rate, true)),
      caption: `初始 1.0 L，A、B 各 0.50 mol，K＝0.50。${s === 2 ? '当前为改变后 0.5 s。' : ''}时间轴后段压缩，按理想气体和基元反应模型。`,
      inputs:
        called(
          '改变一个条件',
          c.choose(
            'edit',
            changes.map((j) => edits[j][0]),
            0
          )
        ) + inputs,
      hint: raw`先点「刚改变」，把此刻的浓度代入 $Q=c^2(\mathrm B)/c(\mathrm A)$。再看新平衡，比较正、逆反应速率。`,
      explain: why,
      step: speed ? '浓度变化与速率' : temp ? '温度和催化剂' : '扰动与平衡',
      foot: '本模型中 v正＝k正·c(A)，v逆＝k逆·c²(B)。',
    }
  }
  install('C06-3 C10-1 C10-2 C10-3 C10-4 C26-2', '改变条件，回放平衡曲线', shift)

  // Weak acid mass balance and electroneutrality, including water. Ideal
  // concentrations at 25 °C; log-space bisection avoids jumps at equivalence.
  function acid(total, sodium = 0) {
    let lo = 0,
      hi = 14
    const Ka = 1.8e-5,
      Kw = 1e-14
    for (let i = 0; i < 55; i++) {
      const m = (lo + hi) / 2,
        h = 10 ** -m
      if (h + sodium - Kw / h - (total * Ka) / (Ka + h) > 0) lo = m
      else hi = m
    }
    const h = 10 ** -lo
    return { pH: lo, h, alpha: Ka / (Ka + h) }
  }
  const scientific = (n) => {
    if (!n) return '0'
    const k = Math.floor(Math.log10(Math.abs(n)))
    const power = String(k)
      .split('')
      .map((d) => (d === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]))
      .join('')
    return (n / 10 ** k).toPrecision(3) + '×10' + power
  }
  install('C11-1', '稀释醋酸，分开看电离度和浓度', (c) => {
    const v = c.value('dil', 3, 0),
      fold = [1, 2, 5, 10][v],
      M = 0.1 / fold
    const { pH, h, alpha } = acid(M),
      initial = acid(0.1)
    const beaker = (x, z, msg) =>
      vessel(x, 173, 118, 146, 0.084 * z, 'water', '', false) +
      rep(30, (i) => ball(x - 45 + (i % 10) * 10, 166 - Math.floor(i / 10) * 3 * z, 3.8, 'slate')) +
      t(x, 196, msg, ink, 14)
    c.check('改变体积', fold > 1, '先把同一份醋酸溶液加水稀释，再比较两个读数。')
    return {
      question: '加水后，更多醋酸分子变成离子，为什么溶液反而没那么酸？',
      figure:
        svg(
          '稀释前后的醋酸溶液，相同容器，示意体积比。',
          beaker(88, 1, '原液') +
            beaker(271, fold, '原体积的 ' + fold + ' 倍') +
            arrow(156, 101, 202, 101, blue) +
            t(180, 85, '加水', blue)
        ) +
        numbers(
          ['电离度', (100 * alpha).toFixed(2) + '%'],
          ['c(H⁺) / mol·L⁻¹', scientific(h)],
          ['pH', pH.toFixed(2)]
        ),
      tools: c.choose('dil', ['原液', '2 倍', '5 倍', '10 倍'], 0),
      caption:
        '原液 0.10 mol/L。球只示意总的含碳粒子，读数用物料和电荷守恒求得。25 ℃，醋酸的电离常数取 1.8×10⁻⁵。',
      inputs:
        called(
          '与原液比较',
          numbers(['原液电离度', (100 * initial.alpha).toFixed(2) + '%'], ['原 c(H⁺)', scientific(initial.h)])
        ) +
        c.answer(
          'alpha',
          '电离度',
          ['增大', '减小', '不变'],
          0,
          '电离度是已经电离的醋酸占原有醋酸的比例。稀释让电离平衡向生成离子的一侧移动。'
        ) +
        c.answer(
          'hydrogen',
          '氢离子浓度',
          ['增大', '减小', '不变'],
          1,
          '电离出的离子增多，但它们分布在更大的体积里。比较体积增长倍数和电离度增长倍数。'
        ),
      step: '稀释与电离',
      hint: '电离度看比例，浓度要除以溶液体积。先读电离度，再读氢离子浓度。',
      explain: `稀释到原体积的 ${fold} 倍，电离度只变为原来的 ${(alpha / initial.alpha).toFixed(2)} 倍，氢离子浓度下降，pH 升高。`,
    }
  })
  install('C11-2', '调整盐溶液，寻找水解方向', (c) => {
    const sodium = c.variant === 0,
      v = c.value('dil', 2),
      M = [0.1, 0.01, 0.001][v],
      h = acid(M, M)
    const pH = sodium ? h.pH : 14 - h.pH
    const sh = c.value('path', 2, -1),
      sym = sodium ? 'CH₃COO⁻' : 'NH₄⁺',
      what = sodium ? '醋酸钠' : '氯化铵'
    return {
      question: what + '溶液中，谁会与水发生明显的质子转移？',
      figure: svg(
        what + '溶液的 pH 标尺。',
        vessel(74, 175, 113, 142, 0.79, 'water', '', false) +
          tag(74, 102, sym, blue, 14, 95) +
          tag(74, 146, sodium ? 'Na⁺' : 'Cl⁻', edge) +
          l(160, 126, 337, 126, edge, 2) +
          rep(15, (i) => l(160 + i * 12.6, 126, 160 + i * 12.6, i === 7 ? 136 : 132, edge, 1.5)) +
          t(248, 157, '7', ink) +
          t(176, 157, '酸性', brick) +
          t(318, 157, '碱性', blue) +
          arrow(160 + 12.6 * pH, 92, 160 + 12.6 * pH, 126, pine) +
          t(247, 76, 'pH  ' + pH.toFixed(2), pine, 17) +
          t(75, 199, what, ink)
      ),
      tools: c.choose('dil', ['0.1 mol/L', '0.01 mol/L', '0.001 mol/L'], 0),
      caption: '按 25 ℃ 的稀溶液模型。醋酸的电离常数与一水合氨的电离常数均取 1.8×10⁻⁵。',
      inputs:
        c.answer(
          'who',
          '主要水解的离子',
          sodium ? ['Na⁺', 'CH₃COO⁻'] : ['NH₄⁺', 'Cl⁻'],
          sodium ? 1 : 0,
          '先找能形成弱电解质的离子。强酸的酸根和强碱的阳离子在这里水解很弱。'
        ) +
        c.answer(
          'path',
          sym + ' 的质子转移',
          ['从水得到 H⁺', '把 H⁺ 给水', '没有水解'],
          sodium ? 0 : 1,
          '水失去质子变成 OH⁻，水得到质子变成 H₃O⁺。把这件事与 pH 读数对照。'
        ) +
        (sh < 0
          ? ''
          : called('你的路径', sh === 0 ? sym + ' ← H⁺ ← H₂O' : sh === 1 ? sym + ' → H⁺ → H₂O' : '无转移')),
      hint: '先判断 pH 在 7 的哪一侧，再沿质子转移的方向反推离子作用。',
      explain: sodium
        ? '醋酸根从水中得到质子，生成醋酸和 OH⁻，溶液呈碱性。'
        : '铵根把质子转给水，形成氨和 H₃O⁺，溶液呈酸性。',
      step: '盐的水解',
      next: [sodium ? '改看氯化铵' : '改看醋酸钠', sodium ? 1 : 0],
    }
  })
  install('C11-3', '给离子加权，写出电荷守恒', (c) => {
    const weak = c.variant === 1,
      ion = weak ? 'PO₄³⁻' : 'CO₃²⁻',
      z = weak ? 3 : 2
    const v = c.value('z', 4),
      neutral = c.value('n', 3)
    const strip = (y, n, sign, col) =>
      rep(n, (i) => o(163 + i * 32, y, 14, white, col, 2) + t(163 + i * 32, y + 5, sign, col, 16))
    return {
      question: '写电荷守恒时，一个离子能不能只算一份？',
      figure: svg(
        '离子所带的负电荷与学生添加的正电荷数比较。',
        t(67, 54, ion, blue, 17) +
          strip(49, z, '−', blue) +
          t(67, 117, '配平所需 Na⁺', ink, 14) +
          strip(112, v, '＋', brick) +
          t(67, 179, weak ? 'H₃PO₄' : 'H₂CO₃', edge, 16) +
          strip(174, neutral, '＋', brick) +
          t(313, 117, v === z ? '平衡' : '待查', v === z ? pine : brick) +
          t(313, 179, neutral ? '待查' : '未加', edge)
      ),
      caption: '局部配对只核查电荷权重。整杯溶液还要列入 H⁺、OH⁻ 和各级酸根。',
      inputs:
        spinner(
          c,
          'z',
          ion + ' 对应几份 Na⁺',
          z,
          4,
          '先读右上角的电荷数，一个钠离子只能提供一个单位正电荷。'
        ) +
        spinner(
          c,
          'n',
          '中性酸分子的权重',
          0,
          3,
          '酸分子虽然含可电离的氢，但整个分子呈电中性，在电荷守恒式中贡献为零。'
        ) +
        c.answer(
          'a',
          'H⁺ 与哪一项写在等号同侧？',
          ['Na⁺', 'OH⁻', ion],
          0,
          '若把阳离子的电荷总数写在左侧，H⁺ 和 Na⁺ 应在同一侧。'
        ),
      hint: '在同一体积的溶液里，每种离子的物质的量乘它的电荷数，再分正、负相加。',
      explain: weak
        ? '磷酸根、磷酸氢根、磷酸二氢根分别乘 3、2、1，磷酸分子不贡献电荷。'
        : '正电荷浓度为 c(Na⁺)＋c(H⁺)，负电荷浓度为 c(OH⁻)＋c(HCO₃⁻)＋2c(CO₃²⁻)。两者相等。',
      step: '电荷守恒中的权重',
      next: [weak ? '换成碳酸体系' : '换成磷酸体系', weak ? 0 : 1],
    }
  })
  install('C11-4', '移动滴定点，辨认计量点', (c) => {
    const strong = c.variant === 1,
      vol = [0, 12.5, 24.9, 25, 25.1, 37.5, 50],
      j = c.value('vol', 6)
    const at = (x) => {
      if (!strong) return acid(2.5 / (25 + x), (0.1 * x) / (25 + x)).pH
      const q = (2.5 - 0.1 * x) / (25 + x)
      return -Math.log10(q >= 0 ? (q + Math.sqrt(q * q + 4e-14)) / 2 : 2e-14 / (Math.sqrt(q * q + 4e-14) - q))
    }
    const X = (v) => 42 + v * 5.6,
      Y = (v) => 184 - v * 11,
      x = vol[j],
      ph = at(x)
    const path = many(201, (i) => i / 4)
      .concat([24.95, 24.99, 24.999, 25.001, 25.01, 25.05])
      .sort((a, b) => a - b)
    const name = strong ? '盐酸' : '醋酸'
    c.check('选择计量点', j === 3, '先移动到等物质的量处。酸碱浓度相同，一元酸和一元碱按 1∶1 反应。')
    return {
      question: '向 25.00 mL ' + name + '中滴加等浓度的 NaOH。在哪个体积恰好完全反应？',
      figure:
        svg(
          name + '的酸碱滴定曲线，当前已加入 ' + x + ' 毫升，pH ' + ph.toFixed(2),
          arrow(42, 184, 42, 18, edge) +
            arrow(42, 184, 341, 184, edge) +
            t(65, 20, 'pH', edge) +
            map(
              [0, 3, 7, 10, 14],
              (v) => t(25, Y(v) + 5, v, ink, 13) + dash(42, Y(v), 322, Y(v), v === 7 ? gray : line, 1.3)
            ) +
            map([0, 12.5, 25, 37.5, 50], (v) => t(X(v), 202, v, ink, 13)) +
            p(
              map(path, (u, k) => (k ? 'L' : 'M') + num(X(u)) + ' ' + num(Y(at(u)))),
              pine,
              2.3
            ) +
            dash(X(x), Y(ph), X(x), 184, brick) +
            dot(X(x), Y(ph), 5.8, brick) +
            t(267, 158, '加碱体积／mL', edge, 13)
        ) + numbers(['已滴加', x.toFixed(2) + ' mL'], ['溶液 pH', ph.toFixed(2)]),
      tools: c.choose(
        'vol',
        vol.map((v) => v.toFixed(2)),
        0
      ),
      caption: '点体积读数移动标记。温度 25 ℃，两种溶液浓度均为 0.100 mol/L，忽略体积变化，按体积加和计算。',
      inputs:
        c.answer(
          'ph',
          '计量点溶液的酸碱性',
          ['酸性', '中性', '碱性'],
          strong ? 1 : 2,
          '恰好反应后检查剩余的盐。酸和碱都不再过量，弱酸根还可能水解。'
        ) +
        c.answer(
          'where',
          '过量 0.10 mL 碱后，主要看',
          ['盐水解', '过量 OH⁻', '原酸浓度'],
          1,
          '越过计量点后，额外加入的强碱主导 pH。'
        ),
      hint: '选 24.90、25.00 和 25.10 mL 对比读数。计量点由物质的量决定，不能只看 pH 为 7 的位置。',
      explain:
        '计量点为 25.00 mL。' +
        (strong
          ? 'NaCl 不发生明显水解，pH 约为 7。'
          : '醋酸根水解，溶液呈碱性，pH 约为 ' + at(25).toFixed(2) + '。'),
      next: [strong ? '换成醋酸' : '换成盐酸', strong ? 0 : 1],
      step: '计量点与过量',
    }
  })
  install('C11-5', '混合溶液，寻找沉淀起点', (c) => {
    const M = [1e-5, 2e-5, 4e-5, 8e-5],
      a = M[c.value('ag', 3)],
      b = M[c.value('cl', 3, 2)],
      Q = (a * b) / 4,
      K = 1.8e-10
    const show = c.value('mix', 1),
      solid = Q > K,
      ppt = Math.max(0, (a / 2 + b / 2 - Math.hypot((a - b) / 2, 2 * Math.sqrt(K))) / 2)
    const icon = show
      ? vessel(
          180,
          158,
          164,
          124,
          0.81,
          'water',
          solid ? rep(21, (i) => o(12 + 7 * i, 115 - (i % 3) * 2, 4, white, gray, 0.8)) : '',
          false
        ) + t(180, 190, solid ? '有 AgCl 析出的趋势' : '未达到沉淀条件', ink)
      : map(
          [
            ['AgNO₃', a],
            ['NaCl', b],
          ],
          ([name, v], i) =>
            vessel(91 + i * 178, 154, 125, 119, 0.63, 'water', '', false) +
            tag(91 + i * 178, 113, name, blue) +
            t(91 + i * 178, 182, scientific(v) + ' mol/L', ink, 13)
        )
    return {
      question: '等体积混合两种溶液。调节原液浓度，看什么时候有氯化银析出。',
      figure:
        svg('等体积混合前后，氯化银的沉淀判断。', icon, 203) +
        (show ? numbers(['混合瞬间 Q', scientific(Q)], ['平衡时析出量', scientific(ppt) + ' mol/L']) : ''),
      tools: c.choose('mix', ['分开', '模拟混合'], 0, true),
      caption: '25 ℃，AgCl 的溶度积取 1.8×10⁻¹⁰。按稀溶液和体积加和模型，固体示意不代表肉眼可见。',
      inputs:
        called('原液浓度均以 10⁻⁵ mol/L 为单位', '') +
        called('AgNO₃', c.choose('ag', ['1', '2', '4', '8'], 0)) +
        called('NaCl', c.choose('cl', ['1', '2', '4', '8'], 2)) +
        c.answer(
          'test',
          '混合瞬间的离子积',
          ['小于溶度积', '等于溶度积', '大于溶度积'],
          solid ? 2 : 0,
          '必须用混合后的浓度。等体积混合使两种离子的初始浓度分别减半，乘积变为原来的四分之一。'
        ),
      hint: '先计算尚未发生沉淀时的 c(Ag⁺) 和 c(Cl⁻)，相乘后与溶度积比较。',
      explain:
        '混合瞬间 Q＝' +
        scientific(Q) +
        (solid ? '，超过溶度积，两种离子等量消耗，直到离子积降至溶度积。' : '，低于溶度积，溶液不饱和。'),
      step: '混合后的离子积',
    }
  })

  // The paper process is a materials balance. Choose the operation, then
  // physically assign each marked element to one of the filter outlets.
  const plant = [
    {
      feed: 'CuO、Fe₂O₃、SiO₂',
      target: '铜、铁都进溶液，留下沙粒',
      op: ['水洗', '足量稀硫酸', '稀氨水'],
      key: 1,
      why: ['氧化铜和氧化铁难溶于水，单纯水洗不能把两者溶解。', '', '稀氨水不能将氧化铁转化为可溶的铁盐。'],
      rows: [
        ['Si', 'SiO₂', 2, '二氧化硅通常不与稀硫酸反应。'],
        ['Cu', 'Cu²⁺', 1, '氧化铜和稀硫酸反应生成可溶的硫酸铜。'],
        ['Fe', 'Fe³⁺', 1, '氧化铁同样能消耗氢离子，生成三价铁盐。'],
      ],
      hint: '先找能与酸反应的氧化物，再问相应的盐能否溶于水。',
      eq: raw`$\ce{CuO + 2H+ -> Cu^2+ + H2O}$。铁也进入滤液，下一步要设法除铁。`,
    },
    {
      feed: 'CuSO₄、Fe₂(SO₄)₃',
      target: '先除去铁，同时保留溶液中的铜',
      op: ['pH 2.0', 'pH 5.5', 'pH 3.6'],
      key: 2,
      why: [
        'pH 还未达到铁沉淀完全所需的 3.2，滤液中仍有过多铁离子。',
        '铜离子也开始沉淀，目标元素会随滤渣损失。',
        '',
      ],
      rows: [
        ['Fe', 'Fe(OH)₃', 2, '铁在 pH 达到 3.2 后视为沉淀完全。'],
        ['Cu', 'Cu²⁺', 1, 'pH 低于 4.2 时，题设铜离子尚未开始沉淀。'],
        ['S', '硫酸根等', 1, '硫元素仍以含硫酸根的可溶性粒子为主。'],
      ],
      hint: '将铁沉淀完全的 pH 作为下限，将铜刚开始沉淀的 pH 作为不能达到的上限。',
      note: '题设铁在 pH 3.2 沉淀完全，铜在 4.2 开始沉淀。用 NaOH 调节。',
      eq: raw`$\ce{Fe^3+ + 3OH- -> Fe(OH)3 v}$。按题给数据应控制 $3.2\le \mathrm{pH}<4.2$。`,
    },
    {
      feed: 'NaCl、MgCl₂',
      target: '沉淀除镁，避免引入新的金属离子',
      op: ['NaOH', 'KOH', 'BaCl₂'],
      key: 0,
      why: [
        '',
        '氢氧根可以除镁，钾离子却会留在精盐溶液中。',
        '氯化钡可用于除去硫酸根，不能在这里沉淀镁离子。',
      ],
      rows: [
        ['Na', 'Na⁺', 1, '钠离子留在水中。'],
        ['Cl', 'Cl⁻', 1, '氯离子不参与这一步沉淀反应。'],
        ['Mg', 'Mg(OH)₂', 2, '镁离子和氢氧根形成难溶的氢氧化镁。'],
      ],
      hint: '除去原有杂质时，还要把试剂带进来的阳离子算进去。',
      eq: raw`$\ce{Mg^2+ + 2OH- -> Mg(OH)2 v}$。过滤后再用盐酸除去过量的碱。`,
    },
    {
      feed: 'NaCl、CaCl₂、少量 BaCl₂',
      target: '一次除去钙与过量的钡',
      op: ['Na₂SO₄', 'K₂CO₃', 'Na₂CO₃'],
      key: 2,
      why: ['硫酸钙微溶，且会再次引入硫酸根。', '两种沉淀都能生成，但引入了钾离子。', ''],
      rows: [
        ['Ca', 'CaCO₃', 2, '碳酸钙难溶于水。'],
        ['Na', 'Na⁺', 1, '钠盐可溶，钠进入滤液。'],
        ['Ba', 'BaCO₃', 2, '过量钡离子也和碳酸根形成沉淀。'],
      ],
      hint: '加入的阴离子应让钙、钡都沉淀，多余的阴离子还要容易除去。',
      eq: '先加入钡盐去硫酸根，再用碳酸钠除钙和多余的钡。沉淀滤掉以后才能酸化。',
    },
    {
      feed: 'Na₂SO₄、NaCl',
      target: '把硫转为硫酸钡称量，钡盐稍过量',
      op: ['BaCl₂', 'CaCl₂', 'Ba(NO₃)₂ 与 Na₂CO₃'],
      key: 0,
      why: ['', '硫酸钙微溶，难以保证硫酸根完全沉淀。', '若碳酸根也参与沉淀，称得的固体就可能含碳酸钡。'],
      rows: [
        ['Na', 'Na⁺', 1, '溶液中的钠离子不参与反应。'],
        ['S', 'BaSO₄', 2, '每摩尔硫酸根对应一摩尔硫酸钡。'],
        ['Cl', 'Cl⁻', 1, '氯离子留在溶液中，洗涤沉淀时也应洗去。'],
      ],
      hint: '称量法要求目标粒子尽量沉淀完全，且所得固体的组成明确。',
      eq: '静置后另取少量上层清液，继续加入氯化钡溶液，若无新沉淀才说明硫酸根已沉淀完全。',
    },
  ]
  function outlets(msg, rows, loc, done) {
    const arrowLine = (y) => p(`M147 109H172V${y}H198`, edge, 2) + arrow(191, y, 205, y, edge)
    const sample = (x, y, slots, clr) =>
      map(slots, ([s], j) => {
        const p = x + (j - (slots.length - 1) / 2) * 43
        return chip(p - 19, y - 18, 38, 27, clr) + t(p, y + 1, s, ink, 15)
      })
    const portion = (k) => rows.filter((_, j) => loc[j] === k)
    return svg(
      '过滤分流。' + rows.map(([s], j) => s + ['待分配', '去滤液', '去滤渣'][loc[j]]).join('，'),
      t(78, 44, '待分配的元素', edge) +
        vessel(78, 158, 134, 93, 0.79, 'water', '', false) +
        sample(78, 126, portion(0), white) +
        t(78, 185, msg, ink, 14) +
        arrowLine(54) +
        arrowLine(164) +
        p('M151 96H195L177 117V135L169 139V117Z', glass, 2, white) +
        p('M156 99H190L173 114Z', gray, 1, ice) +
        t(280, 22, '滤液', blue, 15) +
        vessel(278, 88, 141, 57, 0.78, 'water', '', false) +
        t(280, 129, '滤渣', brick, 15) +
        p('M209 147L231 194H326L348 147Z', edge, 2, white) +
        sample(278, 66, portion(1), white) +
        sample(278, 174, portion(2), warm) +
        t(180, 220, done ? '这一步的主要存在形式' : '按过滤结果把元素分到两处', edge, 13),
      231
    )
  }
  install('C08-1 C21-1 C24-1 C24-2', '追踪元素的去向', (c) => {
    const options = { 'C08-1': [2, 3], 'C21-1': [4, 3], 'C24-1': [0, 1], 'C24-2': [1, 0] }[c.id]
    const i = cycle(c, options),
      v = plant[i],
      loc = v.rows.map((_, j) => c.value('bin' + j, 2))
    const reagent = c.answer(
      'agent',
      i === 1 ? '调至哪个 pH？' : '选用哪种试剂？',
      v.op,
      v.key,
      v.why,
      '试剂与目的'
    )
    const rows = map(v.rows, ([s, species, bin, tip], j) => {
      c.check(
        s + ' 的去向',
        loc[j] === bin,
        loc[j] ? tip : '还没标出 ' + s + ' 的去向。过滤后它主要留在液体里还是固体中？'
      )
      return `<div class="hc-part"><strong>${s}</strong>${c.choose('bin' + j, ['待定', '滤液', '滤渣'], 0)}</div>`
    })
    const good =
      c.value('checked', 1) && c.value('agent', 2, -1) === v.key && v.rows.every((r, i) => loc[i] === r[2])
    return {
      question: v.feed + ' 的混合物，怎样' + v.target + '？',
      figure:
        outlets(i === 1 ? '调节后过滤' : '反应后过滤', v.rows, loc, good) +
        (good ? numbers(...v.rows.map((r) => [r[0], r[1]])) : ''),
      caption: v.note || '只追踪列出的元素。按高中常用溶解性规律判断，忽略微量残留。',
      inputs: reagent + called('为每种元素指定主要去向', join(rows)),
      hint: v.hint,
      explain: v.eq,
      step: '过滤前后元素去向',
      next: nextCase(c, options, i === 0 ? '接着除铁' : i === 1 ? '回看酸浸' : '换一份混合物'),
    }
  })
  install('C24-3', '调节结晶条件，核对回收率', (c) => {
    const warm = c.value('hot', 1),
      mass = [100, 50, 25, 20][c.value('water', 3)]
    const K = 80 - Math.min(80, mass * (warm ? 1.1 : 0.316)),
      salt = 8 - Math.min(8, mass * (warm ? 0.37 : 0.36))
    const bar = (y, total, k, msg, col) =>
      t(82, y, msg, edge) +
      r(33, y + 17, 290, 21, line) +
      r(33, y + 17, (290 * k) / total, 21, col) +
      t(317, y, `${k.toFixed(2)} g 析出`, col, 14, 'end')
    c.check(
      '钾盐结晶条件',
      !salt && K > 0,
      salt
        ? '水蒸发过多，氯化钠也达到饱和并析出，晶体会混杂。'
        : '先使硝酸钾达到过饱和。降低温度或蒸发部分水都可能做到。'
    )
    c.check(
      '结晶量最大',
      !warm && mass === 25,
      '给定四种剩余水量，试着在不析出氯化钠的前提下，减少母液中还溶着的硝酸钾。'
    )
    return {
      step: '分步结晶与回收',
      question: '水中有 80 g 硝酸钾和 8 g 氯化钠。怎样让硝酸钾尽量多析出，且不混入食盐？',
      figure:
        svg(
          '有色段为析出比例，浅色段为留在母液中的比例。',
          bar(46, 80, K, 'KNO₃  80 g', blue) +
            bar(127, 8, salt, 'NaCl  8 g', brick) +
            t(180, 201, '每条色带代表该盐的全部质量', edge, 14)
        ) +
        numbers(
          ['钾盐回收率', ((100 * K) / 80).toFixed(1) + '%'],
          ['母液中 KNO₃', (80 - K).toFixed(2) + ' g']
        ),
      inputs:
        called('蒸发后剩余的水', c.choose('water', ['100 g', '50 g', '25 g', '20 g'], 0)) +
        called('过滤时的温度', c.choose('hot', ['20 ℃', '60 ℃'], 0)) +
        c.answer(
          'layer',
          '此时应该收集',
          ['滤液', '滤渣'],
          1,
          '目标是已经析出的晶体。滤液中仍然溶解的钾盐尚未被回收。'
        ),
      caption:
        '题设近似两盐互不影响。每 100 g 水中，20 ℃ 可溶硝酸钾 31.6 g、食盐 36 g，60 ℃ 时分别为 110 g、37 g。',
      hint: '先确定留下多少水才能把 8 g 食盐全部留在溶液中。再比较两个温度下母液能留住多少硝酸钾。',
      explain: '在 20 ℃ 留 25 g 水，可溶食盐 9 g、硝酸钾 7.9 g。因此 72.1 g 硝酸钾析出，约回收 90.1%。',
    }
  })

  // Routes are assembled from actual condensed structures. The marked
  // substring is the local group to watch, not a detached species.
  const fragments = {
    ethene: ['CH₂', '＝', 'CH₂'],
    ethyl: ['CH₃CH₂', 'Br'],
    alcohol: ['CH₃CH₂', 'OH'],
    acid: ['CH₃', 'COOH'],
    aldehyde: ['CH₃', 'CHO'],
    ester: ['CH₃', 'COO', 'CH₂CH₃'],
    dibromo: ['BrCH₂', 'CH₂Br'],
    ethane: ['CH₃', 'CH₃'],
    benzyl: ['C₆H₅CH₂', 'OH'],
    phenol: ['C₆H₅', 'OH'],
    phenolate: ['C₆H₅', 'ONa'],
    phenyl: ['CH₃', 'COO', 'C₆H₅'],
    propanol: ['CH₃CH₂CH₂', 'OH'],
    sec: ['CH₃', 'CH(OH)', 'CH₃'],
    propanal: ['CH₃CH₂', 'CHO'],
    propanoic: ['CH₃CH₂', 'COOH'],
    ketone: ['CH₃', 'CO', 'CH₃'],
    methylester: ['CH₃CH₂', 'COO', 'CH₃'],
    amide: ['CH₃', 'CONH₂'],
    acetate: ['CH₃', 'COONa'],
    propylene: ['CH₃CH', '＝', 'CH₂'],
    phenylBr: ['C₆H₅', 'Br'],
    tribromophenol: ['C₆H₂Br₃', 'OH'],
    benzoic: ['C₆H₅', 'COOH'],
  }
  const routes = [
    [
      'ethene',
      '与水加成',
      'alcohol',
      '铜催化氧化',
      'aldehyde',
      ['acid', 'aldehyde', 'alcohol', 'ethane'],
      '碳碳双键打开，一边接 H，另一边接 OH。加水与加氢的产物不同。',
      '乙醇催化氧化时，羟基所在的碳和羟基各失去一个氢，形成醛基。',
      '乙烯中的双键转化为单键，形成乙醇，再氧化为乙醛。',
    ],
    [
      'aldehyde',
      '充分氧化',
      'acid',
      '与乙醇酯化',
      'ester',
      ['alcohol', 'acid', 'methylester', 'ester'],
      '醛基被氧化成为羧基，原有的两个碳仍相连。',
      '酯基单键氧连接的乙基来自乙醇，羰基一侧的甲基来自乙酸。',
      '乙醛先转成乙酸，再与乙醇形成乙酸乙酯。另一种四碳酯不能只凭分子式排除。',
    ],
    [
      'ethyl',
      'NaOH 水溶液，加热',
      'alcohol',
      '铜催化氧化',
      'aldehyde',
      ['ethene', 'aldehyde', 'alcohol', 'acid'],
      '这里是氢氧化钠水溶液，Br 所在的位置换成 OH。消去反应需看溶剂。',
      '产物来自伯醇的催化氧化，先到醛这一步。',
      '卤代烃在碱性水溶液中水解，所得伯醇能氧化为醛。',
    ],
    [
      'ethyl',
      'NaOH 醇溶液，加热',
      'ethene',
      '与 Br₂ 加成',
      'dibromo',
      ['dibromo', 'ethyl', 'alcohol', 'ethene'],
      '醇溶液中加热，脱去溴和相邻碳上的氢，两个碳间形成双键。',
      '两个溴原子分别连到原双键的两个碳上。',
      '同一卤代烃在不同条件下走水解或消去两条路线。消去所得乙烯可与溴加成。',
    ],
    [
      'sec',
      '催化氧化',
      'ketone',
      '与氢气加成',
      'sec',
      ['propanal', 'sec', 'ketone', 'propanoic'],
      '羟基所在碳同时连接两个碳，氧化时保留这两个碳碳键，羰基在链内。',
      '氢气加在碳氧双键两端，羟基的位置由原羰基决定。',
      '仲醇氧化得到酮，羰基加氢可回到仲醇。',
    ],
    [
      'propanol',
      '铜催化氧化',
      'propanal',
      '银镜反应后酸化',
      'propanoic',
      ['propanoic', 'ketone', 'propanal', 'acid'],
      '羟基在链端，催化氧化形成端位醛基，碳数仍为三。',
      '醛基被银氨溶液氧化为羧酸盐，酸化后生成羧酸。',
      '丙醇、丙醛、丙酸的主碳链没有改变，关注末端碳上的氧化程度。',
    ],
    [
      'phenyl',
      '足量 NaOH 水解，追踪苯环',
      'phenolate',
      '加酸至酸性',
      'phenol',
      ['phenol', 'phenolate', 'benzoic', 'benzyl'],
      '苯环与酯基单键氧直接相连。水解后的酚在过量碱中形成酚盐。',
      '酚盐酸化后得到酚，苯环与氧之间没有多出的亚甲基。',
      '酚酯碱性水解需要考虑酚继续耗碱。这里每摩尔酯共耗两摩尔 NaOH，另一产物是乙酸钠。',
    ],
    [
      'amide',
      '碱性水解，追踪含碳产物',
      'acetate',
      '加酸至酸性',
      'acid',
      ['alcohol', 'acid', 'acetate', 'aldehyde'],
      '水解断开酰胺中的碳氮键。碱性条件下含羧基的一侧以盐的形式存在。',
      '加入足量酸，羧酸根结合质子。碳骨架不变。',
      '乙酰胺碱性水解生成乙酸盐和氨，乙酸盐酸化得到乙酸。',
    ],
  ]
  const formula = (k) => fragments[k].join('')
  const molecule = (k) => {
    const [a, b, c = ''] = fragments[k]
    return `<span class="hc-form">${a}<b>${b}</b>${c}</span>`
  }
  function chain(c) {
    const list = {
      'C07-1': [0, 3],
      'C07-2': [1, 0],
      'C18-1': [2, 3],
      'C18-2': [4, 5],
      'C18-3': [5, 4],
      'C18-4': [6, 1],
      'C18-5': [7, 6],
    }[c.id]
    const [base, op1, middle, op2, end, pool, why1, why2, summary] = routes[cycle(c, list)]
    const a = c.value('one', 3, -1),
      b = c.value('two', 3, -1),
      step = c.value('dest', 1, a === -1 ? 0 : 1)
    const place = (n) => {
      c.d[step ? 'two' : 'one'] = n
      if (!step && b < 0) c.d.dest = 1
      if (step && a < 0) c.d.dest = 0
    }
    const piece = (slot, data, op) =>
      `<div class="hc-edge"><span aria-hidden="true">↓</span>${op}</div>` +
      c.control(
        'slot' + slot,
        data < 0 ? '放入' + (slot ? '产物' : '中间体') : molecule(pool[data]),
        () => {
          c.d.dest = slot
        },
        {
          on: step === slot,
          cls: 'hc-slot',
          quiet: true,
          aria: (slot ? '产物' : '中间体') + (data < 0 ? '留空' : formula(pool[data])) + '，点击选中位置',
        }
      )
    c.check('第一步结构变化', pool[a] === middle, a < 0 ? '先把第一步生成的结构放入中间位置。' : why1)
    c.check('第二步结构变化', pool[b] === end, b < 0 ? '再根据第二个箭头，接上末端的结构。' : why2)
    return {
      step: '官能团路线',
      question: '把结构接到两个箭头后面。哪一处化学键随条件改变？',
      figure: `<div class="hc-chain"><strong>${molecule(base)}</strong>${piece(0, a, op1)}${piece(1, b, op2)}</div>`,
      inputs:
        called(
          '选一块结构放入' + (step ? '产物' : '中间体') + '位置',
          `<div class="hc-shelf">${map(pool, (s, j) => c.control('tile' + j, molecule(s), () => place(j), { aria: '放入 ' + formula(s), on: (step ? b : a) === j }))}</div>`
        ) +
        lineUp(
          c.control(
            'erase',
            '取下所选结构',
            () => {
              c.d[step ? 'two' : 'one'] = -1
            },
            { off: (step ? b : a) < 0 }
          )
        ),
      caption: '先点位置再点结构，也可替换已放好的结构。棕色标出要比较的局部。只追踪指定的有机产物。',
      hint: why1,
      explain: summary,
      next: nextCase(c, list, '换一条路线'),
    }
  }
  install('C07-1 C07-2 C18-1 C18-2 C18-3 C18-4 C18-5', '拼接官能团变化路线', chain)
  // Rooted unlabeled carbon trees give the equivalence classes of hydrogen
  // environments for these saturated examples (no stereochemical splitting).
  function alkane(c) {
    const nmr = c.id === 'C16-2',
      branched = c.variant === 0
    const pts = branched
      ? [
          [47, 91],
          [137, 91],
          [227, 91],
          [317, 91],
          [137, 169],
        ]
      : many(5, (j) => [40 + 70 * j, 110])
    const pairs = branched
      ? [
          [0, 1],
          [1, 2],
          [2, 3],
          [1, 4],
        ]
      : [
          [0, 1],
          [1, 2],
          [2, 3],
          [3, 4],
        ]
    const neighbors = (k) => pairs.filter((q) => q.includes(k)).map(([i, j]) => (i === k ? j : i))
    const key = (k, parent = -1) =>
      '(' +
      neighbors(k)
        .filter((j) => j !== parent)
        .map((j) => key(j, k))
        .sort()
        .join('') +
      ')'
    const keys = pts.map((_, k) => key(k)),
      basis = c.value('base', 4),
      identical = pts.map((_, i) => keys[i] === keys[basis])
    const total = identical.reduce((a, v, i) => a + (v ? 4 - neighbors(i).length : 0), 0)
    const selected = pts.map((_, i) => !!c.value('site' + i, 1))
    const buttons = map(pts, (_, i) =>
      c.control(
        'same' + i,
        String(i + 1),
        () => {
          c.d['site' + i] = +!selected[i]
        },
        { on: selected[i], aria: '选取位置 ' + (i + 1) }
      )
    )
    c.check(
      '等效氢分组',
      selected.every((on, i) => on === identical[i]),
      '把基准位置本身也选上。沿碳链向周围逐层对照，先比较所连氢数，再看相邻原子所处的环境。'
    )
    const second = nmr
      ? spinner(c, 'nH', '选中组的氢数', total, 8, '把环境相同的各组氢数相加。峰面积与氢的总数成正比。')
      : spinner(
          c,
          'nCl',
          '不同一氯代物的种数',
          new Set(keys).size,
          5,
          '氢的不同环境各给一种一氯代物。这里不计立体异构。'
        )
    return {
      step: '碳骨架与等效氢',
      question: nmr
        ? '哪几组氢会合并成同一组峰？在结构上把它们标出来。'
        : '只换一个氢。先把生成同一种一氯代物的全部位置标出来。',
      figure: svg(
        '戊烷异构体，位置编号只用于点选。',
        map(pairs, ([i, j]) => l(...pts[i], ...pts[j], ink, 2.5)) +
          map(
            pts,
            ([x, y], i) =>
              chip(x - 27, y - 19, 54, 38, selected[i] ? fog : white) +
              t(
                x,
                y + 6,
                ['', '', 'CH₂', 'CH₃'][4 - neighbors(i).length] || 'CH',
                selected[i] ? pine : ink,
                17
              ) +
              t(x, y - 25, String(i + 1), basis === i ? brick : gray, 14) +
              (basis === i ? l(x - 20, y + 18, x + 20, y + 18, brick, 3) : '')
          )
      ),
      tools: called('更换基准位置', c.choose('base', ['1', '2', '3', '4', '5'], 0)),
      inputs: called('选同一环境的全部位置，含基准', lineUp(buttons)) + second,
      caption: '棕色下划线是基准，浅绿色是你的分组。编号只供定位，不代表系统命名顺序。',
      hint: '把每个位置看成起点，沿各方向数相邻碳。支链能通过交换重合，也属于相同环境。这里忽略立体化学和峰裂分。',
      explain: `与基准同组的是 ${identical
        .map((v, i) => (v ? i + 1 : 0))
        .filter(Boolean)
        .join('、')} 号位，共 ${total} 个氢。全分子有 ${new Set(keys).size} 类氢。`,
      next: [branched ? '改用直链戊烷' : '改用支链戊烷', branched ? 1 : 0],
    }
  }
  install('C16-2 C17-1', '在碳链上标出等效氢', alkane)
  install('C17-3', '转动甲苯，区分环和侧链', (c) => {
    const points = spokes(6).map((x) => ['C', ...x, 12])
    const links = many(6, (i) => [i, (i + 1) % 6, i % 2 ? 1 : 2])
    const outer = spokes(6, 1.77)
    outer.forEach((d, i) => {
      links.push([i, points.length])
      points.push([i ? 'H' : 'C', ...d, i ? 9 : 12])
    })
    const phase = (c.value('phase', 2) * Math.PI) / 6
    for (let i = 0; i < 3; i++) {
      links.push([6, points.length])
      points.push([
        'H',
        0.69 * Math.cos(phase + (i * Math.PI * 2) / 3),
        -2.015,
        0.69 * Math.sin(phase + (i * Math.PI * 2) / 3),
        9,
      ])
    }
    const focus = c.value('focus', 2)
    const box = rotator(c, {
      name: '甲苯碳骨架',
      points,
      links,
      active: (i) => focus === 0 || (focus === 1 ? i === 6 || i > 11 : i < 6 || (i > 6 && i < 12)),
    })
    return {
      ...box,
      step: '甲苯的共面条件',
      question: '从侧面看苯环，再转动甲基。哪些原子始终在苯环平面内？',
      inputs:
        called('只转动甲基', c.choose('phase', ['0°', '30°', '60°'], 0)) +
        spinner(
          c,
          'carbon',
          '一定共面的碳数',
          7,
          8,
          '苯环上的每个碳都是平面三角形环境。甲基碳与其中一个碳直接相连。'
        ) +
        spinner(
          c,
          'hydrogen',
          '始终在环平面内的氢',
          5,
          8,
          '五个环氢的位置固定。甲基上的三个氢可以随碳碳单键转动。'
        ),
      tools: join(box.tools, c.choose('focus', ['全部', '突出侧链', '突出苯环和环氢'], 0, true)),
      caption: '环内交替单双键是凯库勒式。只转甲基时，整个分子的观察角度不变。',
      hint: '转到几乎沿环平面的方向，比较不同甲基转角下，哪几个原子的位置不动。',
      explain:
        '甲苯有 7 个碳、5 个环氢始终共面。转动甲基还可让其中一个甲基氢落在该平面内，最多 13 个原子共面。',
    }
  })

  // Negative entries are fixed coefficients. The bars only compare atoms
  // and charge. Independent reactions also need the ratios in the stem.
  const ledger = {
    'C01-2': [
      '硫酸恰好中和氢氧化钡。要生成一份沉淀，还会生成几份水？',
      'Ba²⁺ OH⁻ H⁺ SO₄²⁻ / BaSO₄↓ H₂O',
      [-1, 2, 2, -1, -1, 2],
      '把 Ba(OH)₂ 和 H₂SO₄ 分别拆成离子。每个钡离子带来几个氢氧根？每个硫酸根对应几个氢离子？',
      '每份 Ba(OH)₂ 提供 2 份 OH⁻，每份 H₂SO₄ 提供 2 份 H⁺。生成 1 份 BaSO₄ 的同时，2 份 H⁺ 和 2 份 OH⁻ 结合成 2 份水。',
      '原子数和总电荷都对上了，再查离子的来源。Ba(OH)₂ 中每个 Ba²⁺ 对应两个 OH⁻，硫酸恰好把它们全部中和。',
    ],
    'C01-4': [
      '酸性条件下，一份高锰酸根能氧化几份亚铁离子？',
      'MnO₄⁻ Fe²⁺ H⁺ / Mn²⁺ Fe³⁺ H₂O',
      [-1, 5, 8, -1, 5, 4],
      '锰从＋7 价降到＋2 价。先让铁失去的电子与锰得到的电子相等，再用水和氢离子补氧、氢。',
      '一个锰得五个电子，每个铁失一个电子，所以需要五个亚铁离子。最后两侧净电荷都是＋17。',
    ],
    'C02-1': [
      '过氧化钠吸收二氧化碳时，氧气从哪一部分氧中产生？',
      'Na₂O₂ CO₂ / Na₂CO₃ O₂',
      [-2, 2, 2, 1],
      '先按钠确定碳酸钠，再按碳确定二氧化碳，最后将剩余氧配成氧分子。',
      '过氧化钠中氧为−1价。两份过氧化钠中，有两个氧升到 0 价，还有两个降到−2价，放出一份氧气。',
    ],
    'C02-2': [
      '久置光照会消耗氯水的有效成分。次氯酸分解时怎样配平？',
      'HClO / HCl O₂',
      [2, 2, -1],
      '氧气是双原子分子。为了生成一份氧气，需要几份含一个氧的次氯酸？',
      '氯从＋1价降到−1价，氧从−2价升到 0 价。次氯酸减少时，氯水的漂白能力减弱。',
    ],
    'C03-1': [
      '铁和三价铁离子都变成亚铁离子。两个来源各贡献几份？',
      'Fe Fe³⁺ / Fe²⁺',
      [-1, 2, 3],
      '一个铁原子变为二价铁失去两个电子。一个三价铁离子只需得到一个电子。',
      '两个铁离子共得两个电子，金属铁再给出一个亚铁离子。两侧铁的总数都是 3，净电荷都是＋6。',
    ],
    'C05-1': [
      '碘水因二氧化硫褪色。配平后能否证明这是氧化还原反应？',
      'SO₂ I₂ H₂O / SO₄²⁻ I⁻ H⁺',
      [-1, 1, 2, -1, 2, 4],
      '硫从＋4 价升到＋6 价，碘单质变为碘离子。再查氧和氢的缺口。',
      '硫失两个电子，一份碘得到两个电子。褪色源于碘被还原，证明二氧化硫具有还原性。',
    ],
    'C05-2': [
      '二氧化氮与水反应，氮分别升价和降价。它们分成几份？',
      'NO₂ H₂O / HNO₃ NO',
      [3, 1, 2, -1],
      '一个氮从＋4 价降到＋2 价要得到两个电子。每形成一份硝酸只失一个电子。',
      '两份氮升价、一份降价。三个氮原子中两个进入硝酸，一个进入一氧化氮。',
    ],
    'C12-1': [
      '碱性氢氧燃料电池放电时，正极消耗一份氧气，生成几份氢氧根？',
      'O₂ H₂O e⁻ / OH⁻',
      [-1, 2, 4, 4],
      '正极发生还原反应。每个氧由 0 价降至−2价，电荷由外电路送来的电子补足。',
      '正极消耗一份氧气和两份水，得到四份电子并生成四份氢氧根。氢氧根向氧化氢气的负极一侧迁移。',
    ],
    'C25-2': [
      '用酸性高锰酸钾滴定过氧化氢，两种反应物的计量比是多少？',
      'MnO₄⁻ H₂O₂ H⁺ / Mn²⁺ O₂ H₂O',
      [-2, 5, 6, -2, 5, -8],
      '两份高锰酸根共得十份电子。每份过氧化氢中的两个氧从−1价升到 0 价，共失两份电子。',
      '高锰酸根和过氧化氢的物质的量之比为 2∶5。若消耗高锰酸根 0.40 mmol，样品含过氧化氢 1.00 mmol。',
    ],
  }
  function atoms(s) {
    const subs = '₀₁₂₃₄₅₆₇₈₉',
      sup = '⁰¹²³⁴⁵⁶⁷⁸⁹',
      out = {}
    for (const [, symbol, digit] of s.matchAll(/([A-Z][a-z]?)([₀-₉]?)/gu))
      out[symbol] = (out[symbol] || 0) + (digit ? subs.indexOf(digit) : 1)
    const z = s.match(/([⁰¹²³⁴⁵⁶⁷⁸⁹]?)([⁺⁻])$/u)
    if (z) out.电荷 = (z[1] ? sup.indexOf(z[1]) : 1) * (z[2] === '⁻' ? -1 : 1)
    return out
  }
  function equalBars(a, b, x, n, v) {
    const u = 120 / Math.max(1, Math.abs(a), Math.abs(b))
    return (
      r(x - 152, n - 11, 120, 17, line) +
      r(x + 32, n - 11, 120, 17, line) +
      r(x - 32 - u * Math.abs(a), n - 11, u * Math.abs(a), 17, a === b ? pine : blue) +
      r(x + 32, n - 11, u * Math.abs(b), 17, a === b ? pine : brick) +
      t(x, n + 3, v, ink, 14) +
      t(x - 165, n + 3, a, edge, 13) +
      t(x + 165, n + 3, b, edge, 13)
    )
  }
  install(Object.keys(ledger).join(' '), '配平反应，核对守恒', (c) => {
    const [question, body, target, hint, explain, ratioHint] = ledger[c.id]
    const seq = body.split(' '),
      cut = seq.indexOf('/')
    seq.splice(cut, 1)
    const lines = {},
      symbols = [],
      ints = []
    const inputs = map(seq, (s, j) => {
      const fixed = target[j] < 0,
        n = fixed ? -target[j] : c.value('factor' + j, 9)
      ints.push(n)
      for (const [symbol, amount] of Object.entries(atoms(s))) {
        if (!lines[symbol]) {
          symbols.push(symbol)
          lines[symbol] = [0, 0]
        }
        lines[symbol][+(j >= cut)] += n * amount
      }
      return fixed ? '' : c.count('factor' + j, s, 9)
    })
    const row = (s, i) => `<span class="hc-term"><b>${ints[i] || '□'}</b>${s}</span>`
    const diff = symbols.find((name) => lines[name][0] !== lines[name][1]),
      zero = ints.indexOf(0)
    c.check('反应物和生成物', zero < 0, seq[zero] + ' 的系数还空着。本题各物质都要参与反应。')
    if (diff) {
      const [a, b] = lines[diff]
      c.check(
        diff === '电荷' ? '电荷守恒' : '原子守恒',
        false,
        (diff === '电荷' ? '两侧净电荷分别为 ' : diff + ' 原子左右两侧分别有 ') + a + ' 和 ' + b + '。' + hint
      )
    }
    // In particular (1, k, k, 1) → (1, k) balances for every k, but the
    // stated Ba(OH)₂ and H₂SO₄ supply a fixed number of each ion.
    if (ratioHint)
      c.check(
        '离子的来源',
        ints.every((n, j) => n === Math.abs(target[j])),
        ratioHint
      )
    return {
      question,
      step: '配平与守恒',
      inputs: called('调节方框中的系数', join(inputs)),
      figure:
        `<div class="hc-equation"><div>${seq.slice(0, cut).map(row).join('＋')}</div><span>↓</span><div>${seq
          .slice(cut)
          .map((s, j) => row(s, j + cut))
          .join('＋')}</div></div>` +
        svg(
          '对照反应前后各元素原子数及净电荷。',
          t(94, 24, '反应前', blue) +
            t(266, 24, '反应后', brick) +
            map(symbols, (k, j) => equalBars(...lines[k], 180, 55 + 31 * j, k)),
          43 + 31 * symbols.length
        ),
      caption: ratioHint
        ? '绿色表示这一行相等。全部变绿后，还要检查离子个数是否符合两种物质的组成。'
        : '初始给出的系数固定。每行按该行较大绝对值缩放，净电荷看正负号。绿色表示这一行相等。',
      hint,
      explain,
    }
  })

  // A sequential bench uses a removable queue. The beaker at each position
  // depicts the proposed operation, never an observation of an invalid trial.
  const bench = {
    'C01-3': [
      '样液只可能含 NaCl 和 Na₂CO₃。已有少量样液，怎样检验氯离子？',
      [
        ['滴加 AgNO₃', '银', '碳酸根也会与银离子生成沉淀。应先排除它的干扰。'],
        ['观察是否有白色沉淀', '沉', '要观察的是加入硝酸银后的现象。'],
        ['先加足量稀硝酸', '酸', '稀硝酸不会引入氯离子，应在加入银盐之前除去碳酸根。'],
        ['先加稀盐酸', '酸', '盐酸会带入氯离子，即使原液中没有氯离子也可能出现白色沉淀。'],
        ['待气泡逸尽', '泡', '此处先确认碳酸根已充分反应，再加银盐检验。'],
      ],
      [2, 4, 0, 1],
      '样液已分出。假设其中确有碳酸钠，氯化钠是否存在未知。',
      '先消除会和银离子生成沉淀的干扰物，同时不要引入待测离子。',
      '稀硝酸把碳酸根转化为二氧化碳和水。此后加硝酸银，若有白色沉淀，可判有氯离子。',
    ],
    'C02-5': [
      '配制指定浓度的食盐水。样品已在烧杯中全部溶解并恢复室温，接下来怎么办？',
      [
        ['定容至刻度', '容', '烧杯和玻璃棒上残留的溶质也要先转入，定容之后不能再加洗液。'],
        ['倒出少量再补水', '酸', '取出溶液会一起取走溶质，定容过量不能用这种方法补救。'],
        ['沿玻璃棒转移', '移', '先将烧杯中的溶液沿玻璃棒引入容量瓶。'],
        ['加塞并反复颠倒摇匀', '摇', '这是定容后的操作，先完成定量转移并定容。'],
        ['洗涤并合并洗液', '水', '应在转移后洗涤原烧杯和玻璃棒，把洗液也转入容量瓶。'],
      ],
      [2, 4, 0, 3],
      '容量瓶已查漏并洗净。定容包括加水至接近标线，再逐滴调节液面。',
      '先确保溶质全部进入容量瓶，再锁定总体积。',
      '沿棒转移、洗涤并合并洗液保证溶质的量。定容决定总体积，最后摇匀以保证各处浓度相同。',
    ],
    'C05-3': [
      '手中已有一份可能含铵盐的无色试液。怎样根据逸出气体检验铵根？',
      [
        ['检验试纸是否变蓝', '蓝', '先明确原试纸的颜色，并使湿润试纸靠近管口。'],
        ['加 NaOH 溶液', '碱', '先营造碱性条件，让铵根向氨转化。'],
        ['加热混合液', '热', '先加入碱，氨在加热时更容易逸出。'],
        ['管口放干燥红色试纸', '红', '氨要先溶于水才能使试纸明显变色，应使用湿润的红色石蕊试纸。'],
        ['湿润红色石蕊试纸靠近管口', '红', '题中检验已逸出的气体。加药和生气步骤在前，试纸不能碰到碱液。'],
      ],
      [1, 2, 4, 0],
      '只推理检验原理，不直接闻气体。假设无其他挥发性碱干扰。',
      '氨气易溶于水，所得溶液呈碱性。注意试纸的颜色和干湿。',
      '逸出气体若使湿润红色石蕊试纸变蓝，说明有氨生成。排除其他干扰后可判断有铵根。',
    ],
    'C25-1': [
      '干燥样品完全燃烧后，分别称量水和二氧化碳。按气流方向连接装置。',
      [
        ['称量碱石灰管', '管', '碱石灰既能吸收水也能吸收二氧化碳。先单独吸收水，才能区分两者的质量。'],
        ['末端防护管', '护', '防护管在最末端，阻挡空气中的水和二氧化碳进入已称量的吸收管。'],
        ['完全燃烧室', '炉', '先在不带水与二氧化碳的氧气中完全燃烧样品，燃烧产物才能送去吸收。'],
        ['称量无水氯化钙管', '管', '这一管应装在燃烧室后方，先吸收燃烧产生的水。'],
        ['在两管之间通入湿空气', '泡', '外界水分或二氧化碳会让称量结果偏大。'],
      ],
      [2, 3, 0, 1],
      '入口是已除水和二氧化碳的氧气，只考虑样品中的碳、氢、氧。图示功能，不表示气密连接细节。',
      '先选只吸收一种待测物的装置，再选同时能吸收两种物质的装置。',
      '先用无水氯化钙吸水，再用碱石灰吸收二氧化碳。最后的防护管不能计入质量增量。',
    ],
  }
  function apparatus(k) {
    if (k === '移' || k === '摇' || k === '容')
      return g(
        0,
        0,
        volumetric(0, 60, 'water', 1, k === '移' ? 29 : 0, k === '摇') +
          (k === '移' ? l(-11, -58, 5, -1, glass, 5) + l(-11, -58, 5, -1, white, 2) : ''),
        k === '摇' ? 152 : 0,
        0.59
      )
    if (k === '蓝' || k === '红')
      return g(
        0,
        0,
        panel(-33, -8, 66, 16, pearl) + r(-27, -5, 53, 10, k === '红' ? '#b94343' : '#355bce'),
        -20
      )
    if (k === '热' || k === '炉')
      return (
        panel(-29, -23, 58, 51, zinc) +
        panel(-31, 19, 62, 11, charcoal) +
        r(-21, -15, 42, 27, ink) +
        p('M-9 8Q-14 0 -5 -11Q-2 -5 0 -6Q6 -18 11 2L8 8Z', orange, 2, sun)
      )
    if (k === '护' || k === '管')
      return (
        r(-34, -5, 68, 10, glass) +
        panel(-24, -16, 48, 32, k === '护' ? zinc : pearl) +
        rep(14, (j) => ball(-17 + (j % 7) * 6, -4 + 9 * Math.floor(j / 7), 4, k === '护' ? charcoal : pearl))
      )
    if (k === '酸' || k === '银' || k === '碱')
      return (
        panel(-14, -27, 28, 15, zinc) +
        panel(-23, -17, 46, 47, pearl) +
        r(-19, -13, 38, 37, white) +
        t(0, 11, { 酸: '酸', 银: 'Ag⁺', 碱: '碱' }[k], edge, 14)
      )
    return tube(
      0,
      36,
      'water',
      71,
      29,
      0.66,
      k === '泡'
        ? rep(7, (j) => o(j % 2 ? 6 : -6, -11 - 5 * j, 3, white, sea, 1.4))
        : k === '沉'
          ? rep(8, (j) => ball(-8 + 5 * (j % 4), -7 - Math.floor(j / 4) * 6, 4, pearl))
          : ''
    )
  }
  install(Object.keys(bench).join(' '), '排好实验步骤', (c) => {
    const [question, pool, target, caption, hint, explain] = bench[c.id]
    const seq = Array.isArray(c.d.queue)
      ? c.d.queue
          .filter((v, i, a) => Number.isInteger(v) && pool[v] && a.indexOf(v) === i)
          .slice(0, target.length)
      : []
    const rack = map(target, (_, i) => {
      const x = i % 2 ? 253 : 76,
        y = i > 1 ? 150 : 53
      const item = pool[seq[i]]
      return (
        chip(x - 56, y - 39, 112, 80, item ? white : '#e8f0ee') +
        t(x - 43, y - 17, i + 1, gray, 14) +
        (item ? g(x, y, apparatus(item[1]), 0, 0.86) : t(x, y + 5, '待放入', edge, 13))
      )
    })
    for (const [i, v] of target.entries()) {
      c.check(
        '实验次序第' + (i + 1) + '步',
        seq[i] === v,
        pool[seq[i]]?.[2] || '还有空位。按逻辑顺序加入下一项操作。'
      )
    }
    const placed = map(seq, (j, i) =>
      c.control(
        'remove' + i,
        i + 1 + '　' + pool[j][0] + '　×',
        () => {
          c.d.queue = seq.filter((_, k) => i !== k)
        },
        { aria: '取下第' + (i + 1) + '步' + pool[j][0] }
      )
    )
    return {
      question,
      step: '实验次序',
      figure: svg(
        '实验操作草案。' + seq.map((j) => pool[j][0]).join('、'),
        rack +
          arrow(139, 53, 187, 53) +
          p('M314 53H334V101H77V106', edge, 2) +
          arrow(77, 102, 77, 112, edge, 2, 6) +
          arrow(139, 150, 187, 150),
        202
      ),
      tools: placed ? lineUp(placed) : '',
      caption,
      inputs:
        called(
          '按顺序放四项，有一项多余',
          join(
            map(pool, ([a], i) =>
              c.control(
                'place' + i,
                a,
                () => {
                  c.d.queue = [...seq, i]
                },
                { off: seq.includes(i) || seq.length === target.length }
              )
            )
          )
        ) + '点已放入的步骤可取下。',
      hint,
      explain,
    }
  })
  install('C01-1', '更换隔膜，观察粒子去向', (c) => {
    const membrane = c.value('kind', 1),
      rinse = c.value('run', 1)
    const dots = (xs, ys, off, col) =>
      rep(12, (i) => ball(xs + 27 * (i % 4) + off, ys + 30 * Math.floor(i / 4), 3, col))
    const flows = rinse ? 1 : 0
    return {
      question: '含有少量氯化钠的氢氧化铁胶体，怎样让小离子通过而保留胶粒？',
      figure: svg(
        '两侧示意可透过的粒子种类，青色和蓝色小点表示离子，红棕色大点表示胶粒。',
        r(15, 47, 330, 125, colors.water) +
          p('M15 32V173H345V32', glass, 2.4) +
          t(90, 25, '原样品侧', ink) +
          t(267, 25, '膜外', ink) +
          rep(membrane ? 16 : 5, (i) =>
            r(173, 33 + i * (membrane ? 9 : 30), 14, membrane ? 5 : 15, zinc[2])
          ) +
          dots(40 + flows * 173, 76, 0, 'azure') +
          dots(52 + flows * 173, 84, 0, 'jade') +
          rep(6, (j) =>
            ball(48 + 41 * (j % 3) + (rinse && !membrane ? 183 : 0), 61 + 61 * Math.floor(j / 3), 9, copper)
          ) +
          t(180, 202, membrane ? '半透膜' : '滤纸', edge)
      ),
      tools: join(
        c.choose('kind', ['滤纸', '合适的半透膜'], 0),
        c.choose('run', ['接触前', '看可通过的粒子'], 0, true)
      ),
      caption: '红棕色大点代表胶粒，蓝点和绿点代表小离子。只示意哪些粒子可以通过，不代表一次分离的数量。',
      inputs:
        called('选择能留下胶体的隔膜', '') +
        (() => {
          c.check('胶体与膜', membrane === 1, '普通滤纸能让胶粒和小离子一起通过，不能分开两者。')
          return ''
        })() +
        c.answer(
          'again',
          '半透膜外换用新蒸馏水的目的',
          ['维持小离子的浓度差', '让胶粒沉降', '使膜孔缩小'],
          0,
          '膜外小离子积累会减小内外浓度差。换水能让小离子继续净扩散到外侧。'
        ),
      hint: '比较胶粒和离子的尺度。合适的半透膜截留胶粒，普通滤纸孔径通常要大得多。',
      explain: '渗析时，半透膜允许小离子通过并截留胶粒。多次更换膜外的水，有利于进一步除去小离子。',
      step: '渗析与过滤',
    }
  })
  install('C16-3', '把萃取剂分成几份', (c) => {
    const n = c.value('parts', 3, 0) + 1,
      k = c.value('ratio', 1) ? 6 : 3
    const keep = 100 / (100 + (k * 60) / n),
      left = keep ** n,
      what = c.value('which', 1, -1)
    const colors = ['#f7b57e', '#c6eaf5']
    return {
      question: '给 100 mL 水溶液配 60 mL 萃取剂。每次换新溶剂，怎样取出的溶质更多？',
      figure:
        svg(
          '轻质萃取剂在上，水层在下。条带显示每次平衡后的水层残留。',
          p('M44 40H105V124L78 160L77 184H71L70 160L44 124Z', glass, 2, white) +
            f('M46 100H103V122L76 156H72L46 122Z', colors[1]) +
            r(46, 100 - 36 / n, 57, 36 / n, colors[0]) +
            panel(60, 166, 27, 8, zinc) +
            t(74, 28, '单次用量', ink) +
            t(74, 206, 60 / n + ' mL', edge) +
            t(242, 28, '水层剩余比例', ink) +
            rep(n, (j) => {
              const q = keep ** (j + 1),
                y = 57 + 39 * j
              return (
                t(149, y + 6, j + 1, edge) +
                r(166, y - 8, 109, 17, line) +
                r(166, y - 8, 109 * q, 17, blue) +
                t(316, y + 5, (q * 100).toFixed(1) + '%', ink, 14)
              )
            })
        ) +
        numbers(
          ['水层残留', (left * 100).toFixed(1) + '%'],
          ['累计转出', ((1 - left) * 100).toFixed(1) + '%']
        ),
      tools: c.choose('parts', ['1 次', '2 次', '3 次', '4 次'], 0),
      caption:
        '图中橙色表示密度较小的有机层，蓝色表示水层。假定两种溶剂互不相溶，溶质不缔合、不电离，忽略体积变化。',
      inputs:
        called('分配比 K＝有机层浓度／水层浓度', c.choose('ratio', ['K＝3', 'K＝6'], 0)) +
        (() => {
          c.check('萃取效率', n === 4, '总用量不变，每次只用一部分新溶剂。比较每种方案最后一条色带的长度。')
          return ''
        })() +
        c.answer(
          'which',
          '保留哪一层再用新萃取剂？',
          ['上层', '下层'],
          1,
          '这里有机层在上，要将下层水溶液与下一份新溶剂接触。'
        ),
      hint: '单次萃取后水层留下的比例为 100／(100＋K×单次有机层体积)。每做一次就再乘一次。',
      explain:
        '给出的四种方案中，四次等分能转出最多溶质。K＝' +
        k +
        ' 时最终水层残留约 ' +
        (left * 100).toFixed(1) +
        '%。',
      step: '多次萃取',
    }
  })

  install('C04-1', '拼出核素和它的离子', (c) => {
    const plus = c.variant === 1,
      A = plus ? 23 : 18,
      P = plus ? 11 : 8,
      q = plus ? 1 : -2,
      atom = plus ? '²³Na⁺' : '¹⁸O²⁻'
    const n = c.value('neutron', 15, 10),
      e = c.value('electron', 14, 8)
    const ring = Math.max(0, e - 10)
    const orbit = (k, R) =>
      k
        ? o(180, 112, R, 'none', gray, 1.2) +
          rep(k, (j) => ball(...xy(180, 112, R, -90 + (j * 360) / k), 6, 'azure'))
        : ''
    const nucleus = rep(P + n, (j) =>
      ball(
        ...xy(180, 112, j ? (j < 7 ? 13 : j < 19 ? 24 : 35) : 0, (j * 360) / (j < 7 ? 6 : j < 19 ? 12 : 18)),
        6.3,
        j < P ? 'rose' : zinc
      )
    )
    return {
      question: `想拼出 ${atom}。已知质子数为 ${P}，应放多少个中子和电子？`,
      figure:
        svg(
          '核外排布示意。红球代表质子，灰球代表中子，蓝球代表电子。',
          orbit(Math.min(2, e), 49) + orbit(clamp(e - 2, 0, 8), 75) + orbit(ring, 98) + nucleus,
          225
        ) +
        keyRow([
          ['O', '质子'],
          ['Fe', '中子'],
          ['N', '电子'],
        ]) +
        numbers(['质量数', P + n], ['净电荷', (P > e ? '＋' : '') + (P - e)]),
      inputs:
        c.count('neutron', '中子数', 15, 10) +
        c.count('electron', '电子数', 14, 8) +
        c.answer(
          'which',
          '同位素改变的是',
          ['质子数', '中子数', '电子数'],
          1,
          '同一元素的质子数固定，核外电子的增减只改变电荷。'
        ),
      caption: '球和轨道仅作粒子计数示意，不表示核内结构、真实轨迹或离子的稳定性。',
      hint: '质量数是质子数加中子数。右上角的电荷数等于质子数减去电子数。',
      step: '核素与离子',
      explain: `质量数 ${A} 减质子数 ${P}，得中子数 ${A - P}。离子电荷数为 ${q}，核外共有 ${P - q} 个电子。`,
      next: [plus ? '再拼氧离子' : '再拼钠离子', plus ? 0 : 1],
      ...(() => {
        c.check('质量数与中子数', P + n === A, '改变中子数，直到原子核的质量数等于左上角的数。')
        c.check(
          '离子电荷与电子数',
          P - e === q,
          '阴离子的电子数多于质子数，阳离子相反。用质子数减去电子数检查。'
        )
        return {}
      })(),
    }
  })
  install('C04-2', '给等电子离子排出大小', (c) => {
    const ions = [
      ['Na⁺', 11],
      ['O²⁻', 8],
      ['Mg²⁺', 12],
      ['F⁻', 9],
    ]
    const order = Array.isArray(c.d.order)
      ? c.d.order.filter((j, i, a) => Number.isInteger(j) && ions[j] && a.indexOf(j) === i)
      : []
    const remove = (i) => {
      c.d.order = order.filter((v) => v !== i)
    }
    const play = map(ions, ([name], j) =>
      c.control('pick' + j, name, () => (order.includes(j) ? remove(j) : (c.d.order = [...order, j])), {
        on: order.includes(j),
      })
    )
    const spots = many(4, (i) => {
      const x = 50 + 86 * i
      const data = ions[order[i]]
      return data
        ? o(x, 91, 34, 'none', edge, 1.2) +
            o(x, 91, 22, 'none', edge, 1.2) +
            rep(8, (j) => ball(...xy(x, 91, 34, 45 * j), 4, 'azure')) +
            rep(2, (j) => ball(x, 91 + (j === 0 ? -22 : 22), 4, 'azure')) +
            t(x, 96, '＋' + data[1], brick, 14) +
            t(x, 148, data[0], ink, 16)
        : o(x, 91, 33, 'none', line, 3) + t(x, 96, '第' + (i + 1) + '位', gray, 13)
    })
    c.check(
      '半径排序',
      order.length === 4 && order.every((v, i) => !i || ions[order[i - 1]][1] < ions[v][1]),
      '检查顺序。电子排布相同时，质子越多，原子核把电子拉得越紧，半径反而越小。'
    )
    return {
      question: '这四种离子都有十个电子。按半径从大到小，把它们依次放入轨道图。',
      figure: svg(
        '待排离子共同具有两层电子，圆圈半径仅为示意。',
        spots.join('') +
          arrow(25, 24, 329, 24, pine) +
          tag(179, 29, '你的排序', edge) +
          t(50, 185, '半径大', edge) +
          t(308, 185, '半径小', edge),
        202
      ),
      tools: lineUp(play),
      caption: '按顺序选择，再点可取下。圆内数字表示核电荷数，圆的大小不表示实际半径。',
      inputs:
        called('核外电子排布', numbers(['第一层', '2'], ['第二层', '8'])) +
        c.answer(
          'why',
          '等电子时，半径最小的离子具有',
          ['最多的质子', '最少的质子'],
          0,
          '先固定电子层数和电子排布，比较核对电子的吸引。'
        ),
      hint: '先按质子数从少到多排，观察图中央的核电荷数。',
      step: '等电子离子半径',
      explain: '核电荷数从 8 增到 12，半径依次减小，O²⁻ ＞ F⁻ ＞ Na⁺ ＞ Mg²⁺。',
    }
  })
  install('C13-1', '把电子排进等能轨道', (c) => {
    const cases = [
      ['氧', 4],
      ['氮', 3],
      ['氟', 5],
    ]
    const [name, N] = cycle(c, cases),
      state = many(3, (j) => c.value('box' + j, 3))
    const pairs = state.filter((k) => k === 3).length,
      sum = state.filter((k) => k).length + pairs
    const singles = state.filter((k) => k === 1 || k === 2),
      marks = ['空', '↑', '↓', '↑↓']
    c.check('价电子数', sum === N, '把已填的电子总数与 ' + N + ' 对照。只排入 2p 亚层，2s 已经排满。')
    c.check('单占优先', pairs === N - 3, '检查有没有留空的 2p 轨道。等能轨道应尽可能先单独占据。')
    c.check(
      '自旋平行',
      new Set(singles).size === 1,
      '检查单占轨道的箭头。基态时各单占轨道的电子自旋方向平行。'
    )
    const orbital = (x, k) =>
      p(`M${x - 27} 54h54v60h-54z`, edge, 2, white) +
      (k === 1 || k === 3 ? arrow(x - 10, 103, x - 10, 65, blue) : '') +
      (k >= 2 ? arrow(x + 10, 65, x + 10, 103, brick) : '')
    return {
      question: '基态' + name + '原子的 2p 亚层有 ' + N + ' 个电子。怎样排布才符合洪特规则？',
      figure:
        svg(
          '2s 已满。2p 轨道依次为 ' + state.map((k) => marks[k]).join('、'),
          orbital(51, 3) +
            t(51, 141, '2s', edge) +
            map(
              state,
              (k, j) => orbital(154 + 76 * j, k) + t(154 + 76 * j, 141, '轨道 ' + (j + 1), edge, 13)
            ) +
            t(230, 36, '2p 亚层', ink, 15),
          163
        ) + numbers(['已排入 2p', sum], ['未成对电子', singles.length]),
      inputs: map(state, (_, j) => called('轨道 ' + (j + 1), c.choose('box' + j, marks, 0))),
      caption: '箭头表示自旋方向。成对电子的自旋方向相反。等能轨道可交换位置，全部自旋也可整体反转。',
      hint: '先在每个等能轨道放一个同向电子，多出来的才与原有电子反向配对。',
      explain:
        '三个 2p 轨道先各有一个电子。基态' +
        name +
        '原子在 2p 亚层有 ' +
        pairs +
        ' 对成对电子、' +
        singles.length +
        ' 个未成对电子。',
      step: '基态轨道占据',
      next: nextCase(c, cases, '换一个原子'),
    }
  })
  install('C13-2', '在逐级电离能中找突跃', (c) => {
    const alt = c.variant === 1,
      E = alt ? [578, 1817, 2745, 11577] : [738, 1451, 7733, 10543]
    const after = c.value('jump', 2, -1),
      num = alt ? 3 : 2
    const bars = map(E, (n, i) => {
      const x = 53 + 85 * i,
        h = n / 90
      return (
        r(x - 21, 177 - h, 42, h, i === after + 1 && after >= 0 ? brick : blue) +
        t(x, 169 - h, n, edge, 14) +
        t(x, 198, '第' + (i + 1) + '级', edge, 13)
      )
    })
    return {
      question: '第三周期的一种金属。失去几个电子后，再移走电子突然变难？',
      figure: svg(
        '前四级电离能数据柱状图。',
        bars +
          lineK() +
          t(99, 20, '电离能／(kJ·mol⁻¹)', edge, 13) +
          (after < 0 ? '' : dash(96 + 85 * after, 34, 96 + 85 * after, 178, brick, 2)),
        210
      ),
      tools: called(
        '标记突跃发生在哪两级之间',
        c.answer(
          'jump',
          '',
          ['1 与 2', '2 与 3', '3 与 4'],
          num - 1,
          '应比较相邻两级，找进入更内层电子时的显著突跃。',
          '逐级电离能突跃'
        )
      ),
      inputs:
        spinner(
          c,
          'outer',
          '原子的最外层电子数',
          num,
          6,
          '突跃之前移出的电子都在最外层。数清突跃线左边有几根柱。'
        ) +
        c.answer(
          'who',
          '根据周期和最外层电子数推断',
          ['Na', 'Mg', 'Al'],
          num - 1,
          '它是第三周期金属。将最外层电子数与主族序数对应。'
        ),
      caption: '取常用近似值。图中各柱都从零开始，移动虚线以标出第一次跨电子层的突跃。',
      hint: '一般电离能都会逐级增大。关键是何时从最外层进入内层，而不是找数值最大的柱。',
      step: '逐级电离能与价电子',
      explain:
        '第 ' +
        num +
        ' 级后电离能显著增加，说明最外层有 ' +
        num +
        ' 个电子，对应' +
        (alt ? '铝' : '镁') +
        '。',
      next: ['换另一组数据', alt ? 0 : 1],
    }
    function lineK() {
      return l(17, 177, 342, 177, edge, 2)
    }
  })

  // A schematic reaction coordinate. Only vertical differences are measured.
  install('C06-1 C09-1', '给反应能量图标高度', (c) => {
    const start = c.id === 'C06-1',
      cat = c.value('cat', 1),
      end = c.variant === 1
    const A = end ? 120 : 60,
      delta = end ? -40 : 40,
      B = A + delta
    const peak = cat ? 130 : 160,
      y = (h) => 202 - 0.95 * h
    const profile = (h, col, d) =>
      p(`M45 ${y(A)}H92C139 ${y(A)} 116 ${y(h)} 178 ${y(h)}S217 ${y(B)} 266 ${y(B)}H335`, col, 2.4, 'none', d)
    const draw =
      arrow(30, 204, 30, 16, edge) +
      arrow(30, 204, 346, 204, edge) +
      t(98, 18, '能量／(kJ·mol⁻¹)', edge, 13) +
      t(306, 224, '反应进程', edge, 13) +
      profile(160, cat ? gray : blue, cat ? '4 4' : 'none') +
      (cat ? profile(130, pine, 'none') : '') +
      t(69, y(A) - 11, A, ink, 14) +
      t(305, y(B) - 11, B, ink, 14) +
      t(176, y(160) - 11, 160, cat ? gray : blue) +
      (cat ? t(178, y(130) + 24, 130, pine) : '') +
      t(70, y(A) + 22, '反应物', edge, 13) +
      t(300, y(B) + 22, '生成物', edge, 13)
    const q = c.value('target', 2),
      names = ['反应热', '正向活化能', '逆向活化能'],
      base = [A, A, B][q],
      top = [B, peak, peak][q]
    const mark =
      arrow(226, y(base), 226, y(top), brick, 2.4, 7) +
      dash(191, y(top), 244, y(top), brick) +
      dash(190, y(base), 250, y(base), brick)
    const w = +end
    const choice = c.answer(
      'type',
      '该方向的反应',
      ['吸热', '放热'],
      w,
      '只比较起点和终点。生成物能量高于反应物则吸热，低于反应物则放热。',
      '焓变符号'
    )
    const second = start
      ? c.answer(
          'reason',
          '升温引发反应能证明它吸热吗？',
          ['能', '不能'],
          1,
          '启动反应需要越过能垒，吸热或放热却由两个端点的相对高度决定。',
          '启动条件与反应热'
        )
      : c.answer(
          'catalyst',
          '催化剂改变了',
          ['焓变', '正逆活化能', '平衡常数'],
          1,
          '切换有无催化剂，观察哪些高度会变。改变反应路径时，始态和终态仍相同。'
        )
    const choices = [10, 30, 60, 100]
    if (!choices.includes(peak - A)) choices.push(peak - A)
    choices.sort((a, b) => a - b)
    return {
      question: '峰高、起点和终点，分别决定哪一种能量差？',
      figure:
        svg('能量变化图，纵向数值可比较，水平轴表示反应进程。', draw + mark, 235) +
        numbers([[names[q], '（终点减起点）'].join(''), top - base + ' kJ/mol']),
      tools: join(c.choose('target', names, 0, true), c.choose('cat', ['无催化剂', '加入催化剂'], 0)),
      caption: '定压反应的示意能量图。把催化路径近似为一个峰，虚线保留原路径。',
      inputs:
        choice +
        second +
        c.answer(
          'ea',
          '当前正向活化能（kJ/mol）',
          choices.map(String),
          choices.indexOf(peak - A),
          '正向从反应物走到当前路径的峰顶，不能用峰顶的数值直接作答。',
          '活化能读图'
        ),
      hint: '点三种高度比较红箭头。正向、逆向的起点不同，越过的是同一个峰。',
      explain: `焓变为 ${B}−${A}＝${delta} kJ/mol，正向活化能为 ${peak}−${A}＝${peak - A} kJ/mol。改变反应路径，不改变焓变。`,
      step: '焓变与活化能',
      next: ['换一幅能量图', end ? 0 : 1],
    }
  })
  install('C09-2', '翻转反应式，约去中间物', (c) => {
    const rev = c.value('rev', 1),
      two = c.value('two', 1),
      series = c.variant === 1
    const factor = two ? 2 : 1,
      sign = rev ? -1 : 1,
      heat = factor * (-393.5 - 283 * sign)
    const left = factor * (rev ? 1 : 0),
      right = factor * (rev ? 1 : 2),
      target = series ? 2 : 1
    c.check('反向消元', rev === 1, '看两行 CO₂ 出现的位置。同在一侧只能相加，把第二行倒过来才能消去。')
    c.check('统一计量', factor === target, '检查题目需要生成几摩尔 CO，再把两个反应的系数和焓变一起倍乘。')
    const equation = (a, b, H) =>
      `<div class="hc-eq-line"><span>${a} → ${b}</span><b>${H.toFixed(1)} kJ</b></div>`
    const co = two ? '2CO＋O₂' : 'CO＋½O₂',
      carbon = two ? '2C＋2O₂' : 'C＋O₂',
      dioxide = two ? '2CO₂' : 'CO₂'
    return {
      question: '用两条燃烧反应，求石墨与氧气反应生成 ' + target + ' mol 一氧化碳的焓变。',
      figure:
        `<div class="hc-heat">${equation(carbon, dioxide, -393.5 * factor)}${rev ? equation(dioxide, co, 283 * factor) : equation(co, dioxide, -283 * factor)}</div>` +
        svg(
          '两式相加前，二氧化碳在左侧和右侧的份数。',
          t(180, 18, 'CO₂ 的计量数', edge) +
            t(91, 47, '左侧', blue) +
            t(269, 47, '右侧', brick) +
            equalBars(left, right, 180, 79, 'CO₂'),
          100
        ) +
        numbers(['两式相加后的焓变', heat.toFixed(1) + ' kJ']),
      tools: join(
        c.choose('rev', ['第二式按原向', '倒转第二式'], 0),
        c.choose('two', ['两式原系数', '两式各乘 2'], 0)
      ),
      caption: '反应物中的碳为石墨，其余物质均为气体。在同温同压下比较，图中热量对应所示反应的计量数。',
      inputs:
        c.answer(
          'reverse',
          '第二式反向时，焓变应',
          ['改符号', '取倒数', '保持不变'],
          0,
          '逆过程的起点和终点交换位置，终点减起点得到相反数。',
          '盖斯定律反向'
        ) +
        c.answer(
          'oxygen',
          '目标反应消耗多少 mol O₂？',
          ['0.5', '1', '2'],
          series ? 1 : 0,
          '两式中的氧气也要抵消，最终每个 CO 只含一个氧原子。',
          '氧守恒'
        ),
      hint: '保留石墨为反应物和 CO 为生成物。分别找到它们所在的式子，再看哪一行要倒转。',
      explain:
        '反向时第二式吸热。相加后 CO₂ 抵消，生成 ' + target + ' mol CO 的焓变为 ' + -110.5 * target + ' kJ。',
      step: '盖斯消元',
      next: ['改变目标产量', series ? 0 : 1],
    }
  })
  install('C09-3', '给量热杯算一笔热量', (c) => {
    const cup = c.value('cup', 1),
      loss = +!!c.value('loss', 1),
      C = cup ? 40 : 0,
      k = loss ? 0.9 : 1
    const rise = (2860 * k) / (418 + C)
    const graph = (x, T, name) =>
      r(x - 8, 47, 16, 114, white) +
      p(`M${x - 8} 158V42H${x + 8}V158`, glass, 2) +
      o(x, 165, 15, white, glass, 2) +
      dot(x, 165, 11, orange) +
      r(x - 4, 154 - (T - 18) * 8, 8, (T - 18) * 8 + 10, orange) +
      rep(13, (j) => l(x + 8, 154 - j * 8, x + (j % 2 ? 13 : 18), 154 - j * 8, edge, 1)) +
      t(x, 27, T.toFixed(2) + ' ℃', ink) +
      t(x, 206, name, edge)
    return {
      question: '两种溶液各 50.0 mL，等量强酸强碱反应放热 2.86 kJ。为什么温度计有时读得偏低？',
      figure:
        svg(
          '量热杯的初始和最终温度。',
          graph(72, 20, '混合前') +
            graph(284, 20 + rise, '混合后') +
            arrow(116, 95, 245, 95, edge) +
            t(180, 78, '酸碱中和', edge) +
            t(180, 123, 'ΔT ' + rise.toFixed(2) + ' K', brick)
        ) +
        numbers(
          ['溶液吸热', (418 * rise).toFixed(0) + ' J'],
          ['杯体吸热', (C * rise).toFixed(0) + ' J'],
          ['环境吸热', loss ? '286 J' : '0 J']
        ),
      tools: join(
        c.choose('cup', ['忽略杯体热容', '杯体 40 J/K'], 0),
        c.choose('loss', ['绝热', '损失 10%'], 0)
      ),
      caption: '混合液共 100 g，比热容为 4.18 J/(g·K)。设杯体与溶液初温相同，忽略其他热效应。',
      inputs:
        c.answer(
          'sum',
          '恢复反应放热总量要计入',
          ['仅溶液', '所有吸热部分'],
          1,
          '已放出的热量会流向溶液、容器或环境。检查三项之和。'
        ) +
        c.answer(
          'bias',
          '若实际有散热，却只按溶液温升计算，放热量',
          ['偏大', '偏小', '不变'],
          1,
          '散入环境的热量没有引起温度计读数升高，按溶液温升计算会少算。'
        ),
      hint: '依次打开杯体热容和环境散热，比较温升与三项吸热量之和。',
      explain: '溶液吸收的热量是 418ΔT J。杯体吸热或向环境散热都会使温升变小，只算溶液吸热会低估反应放热量。',
      step: '量热误差',
    }
  })

  // Moving arrowheads are the learner's proposed circuit. Ionic and external
  // paths stay distinct even when the direction is deliberately wrong.
  install('C12-2', '切换充放电，给两条通路定向', (c) => {
    const charging = c.value('mode', 1),
      view = c.value('view', 1)
    const moves = charging ? 1 - view : view
    const route = (y, i, k, txt) => {
      const path = c.value(i, 1, -1)
      return (
        (path < 0
          ? dash(85, y, 275, y, gray, 2)
          : path
            ? arrow(267, y, 93, y, k, 2.7, 8)
            : arrow(93, y, 267, y, k, 2.7, 8)) + tag(180, y - 9, txt, k, 14)
      )
    }
    const base =
      rep(4, (j) => panel(39, 107 + j * 18, 82, 9, charcoal)) +
      rep(3, (j) => panel(238, 106 + j * 23, 83, 17, 'iris')) +
      panel(173, 106, 14, 68, pearl) +
      rep(4, (j) => r(173, 113 + 15 * j, 14, 4, white)) +
      rep(3, (j) => ball(moves ? 282 : 80, 120 + 18 * j, 6, 'jade'))
    const left = c.value('electron', 1, -1)
    const motion = charging ? '充电' : '放电'
    return {
      question: `${motion}时，电子和锂离子各沿哪条通路移动？给两条线画上箭头。`,
      figure: svg(
        '左侧为石墨，右侧为磷酸铁锂材料。图中箭头表示提交前的预测。',
        p('M52 107V44H308V107', edge, 2.2) +
          tag(180, 49, charging ? '直流电源' : '用电器', ink, 15, 94) +
          (charging ? t(129, 29, '−', blue) + t(231, 29, '＋', brick) : '') +
          t(180, 20, '外电路 e⁻', brick, 14) +
          (left < 0
            ? ''
            : [62, 246]
                .map((x) => arrow(left ? x + 51 : x, 44, left ? x : x + 51, 44, brick, 3, 9))
                .join('')) +
          vessel(180, 184, 325, 91, 0.81, 'water', '', false) +
          base +
          route(146, 'ion', pine, '电解质中 Li⁺') +
          t(81, 209, moves ? 'C₆' : 'LiC₆', ink, 15) +
          t(278, 209, moves ? 'LiFePO₄' : 'FePO₄', ink, 15) +
          t(180, 209, '隔膜', gray, 13),
        223
      ),
      tools: join(c.choose('mode', ['放电', '充电'], 0), c.choose('view', ['迁移前', '迁移后'], 0, true)),
      inputs:
        c.answer(
          'electron',
          '外电路中电子的传递方向',
          ['左 → 右', '左 ← 右'],
          charging,
          '放电时石墨中的锂失去电子，充电时反过来。电子通过外电路，不能通过电解质。'
        ) +
        c.answer(
          'ion',
          '电解质中 Li⁺ 的迁移方向',
          ['左 → 右', '左 ← 右'],
          charging,
          '比较迁移前后，两块材料中哪一块增加了锂？电子和锂离子需要到达同一侧，保持电中性。'
        ) +
        c.answer(
          'charge',
          '转移 0.10 mol 电子，对应 Li⁺',
          ['0.05 mol', '0.10 mol', '0.20 mol'],
          1,
          '一个锂离子带一个单位正电荷。'
        ),
      caption: '绿色小球标记嵌入的锂。对照理想端点组成，箭头表示你的预测。外电路箭头只表示两端传递的总方向。',
      step: '充放电通路',
      hint: '先切换迁移前后，找到锂从哪一极脱出。再考虑另一极接受锂离子时，还要得到多少负电荷。',
      explain: charging
        ? '充电时磷酸铁锂脱出 Li⁺。电源把电子送往石墨一侧，Li⁺ 经电解质移向石墨。'
        : '放电时 LiC₆ 脱出 Li⁺ 并失去电子。两者分别经电解质、外电路到达右侧，形成 LiFePO₄。',
    }
  })
  install('C12-3', '接线并控制铜层增重', (c) => {
    const rev = c.value('wire', 1, 0),
      step = c.value('dose', 4),
      target = c.variant === 1 ? 4 : 2
    const amount = 0.32 * step * (rev ? 1 : -1),
      delta = (rev ? 1 : -1) * step * 3
    c.check('镀件接线', rev === 1, '镀件要增重就要得到铜。铜离子在哪里得到电子？把镀件接在电源负极。')
    c.check(
      '电量与析铜',
      step === target,
      '每通过 0.010 mol 电子只析出 0.005 mol 铜。以 64 g/mol 换算，检查是否达到目标。'
    )
    const plus = rev ? 1 : -1
    const image =
      p('M87 91V38H273V91', edge, 3) +
      panel(136, 20, 88, 36, zinc) +
      t(153, 44, rev ? '＋' : '−', ink, 16) +
      t(207, 44, rev ? '−' : '＋', ink, 16) +
      t(180, 16, '直流电源', edge, 13) +
      vessel(180, 194, 289, 113, 0.78, 'cu', '', false) +
      panel(71, 65, 32, 36, copper) +
      panel(71 + delta / 2, 101, 32 - delta, 73, copper) +
      panel(257, 65, 32, 36, copper) +
      panel(257 - delta / 2, 101, 32 + delta, 73, copper) +
      (step ? arrow(180 - 54 * plus, 151, 180 + 54 * plus, 151, ink, 2.5) + '' : '') +
      tag(180, 130, 'Cu²⁺', blue) +
      t(87, 217, '纯铜板', ink) +
      t(273, 217, '铜制工件', ink)
    return {
      question: `在铜制工件上电镀铜，怎样使右侧工件增重 ${(0.32 * target).toFixed(2)} g？`,
      figure:
        svg('铜制工件和铜板接在直流电源两端，比较两极质量变化。', image, 231) +
        numbers(['铜板变化', (-amount).toFixed(2) + ' g'], ['工件变化', amount.toFixed(2) + ' g']),
      inputs:
        called('工件接在哪一极？', c.choose('wire', ['电源正极', '电源负极'], 0)) +
        c.count('dose', '通电份数', 4) +
        c.answer(
          'bath',
          '在题设模型中，Cu²⁺ 总量',
          ['增大', '不变', '减小'],
          1,
          '铜阳极也在变化。阳极每溶解一个铜原子，阴极恰好析出一个铜原子。'
        ),
      caption:
        '横向箭头示意铜的净转移。每份为 0.010 mol 电子。比较同样初始状态下的接线方案，假定只有铜的溶解与析出。',
      hint: '阴极得电子、质量增加。先使接线方向正确，再以每份电量对应的铜质量为单位调整。',
      explain: '镀件接负极作阴极，铜板接正极。每份转移的电子对应 0.32 g 铜，工件增重与铜板减重相等。',
      step: '电镀接线与电量',
      next: ['改变增重要求', c.variant === 1 ? 0 : 1],
    }
  })
  install('C12-4', '划破镀层，比较铁的腐蚀', (c) => {
    const cu = c.value('metal', 1),
      scratch = c.value('gap', 1),
      wet = c.value('wet', 1, 1),
      live = scratch && wet
    const layer = cu ? copper : zinc,
      metal = cu ? '铜' : '锌'
    const plate =
      panel(36, 121, 287, 64, zinc) +
      panel(36, 102, scratch ? 112 : 287, 20, layer) +
      (scratch ? panel(209, 102, 114, 20, layer) : '') +
      t(180, 170, '铁基体', white, 15) +
      t(86, 25, metal + '层', edge) +
      (wet
        ? p('M44 100Q173 -35 311 100V102H209V120H148V102H44Z', sea, 1.6, colors.water) +
          tag(180, 67, '含氧水膜', pine, 14)
        : '') +
      (scratch ? arrow(180, 77, 180, 108, brick, 2.3, 6) : '') +
      (live
        ? arrow(cu ? 179 : 81, 136, cu ? 81 : 179, 136, ink, 2.3) +
          tag(125, 142, 'e⁻', ink, 13, 34) +
          arrow(cu ? 188 : 118, cu ? 118 : 102, cu ? 188 : 118, 77, brick, 2.1, 7) +
          tag(cu ? 242 : 103, 72, cu ? 'Fe²⁺' : 'Zn²⁺', brick, 14, 52)
        : '')
    c.check('比较腐蚀条件', !!live, '在相同的含氧水膜下把镀层划破。镀层仍完整时，铁没有直接接触溶液。')
    return {
      question: '镀层破损后，哪一种金属还能替铁失去电子？',
      figure: svg(
        '镀' + metal + '铁片剖面。' + (live ? (cu ? '铁被氧化。' : '锌被氧化。') : '当前未画出电偶腐蚀。'),
        plate,
        201
      ),
      tools: join(
        c.choose('metal', ['镀锌', '镀铜'], 0),
        c.choose('gap', ['完整', '划破'], 0),
        c.choose('wet', ['干燥', '含氧水膜'], 1)
      ),
      caption: '假定有导电的近中性水膜，忽略钝化。箭头只在两种金属都暴露于水膜时显示。',
      inputs:
        c.answer(
          'anode',
          '图中更易失电子的金属',
          ['铁', metal],
          cu ? 0 : 1,
          '在该环境下，锌比铁活泼，铁比铜活泼。判断谁优先氧化。'
        ) +
        c.answer(
          'faster',
          '相对单独暴露的铁，破损处铁腐蚀',
          ['加快', '减缓'],
          cu ? 0 : 1,
          '若电子从铁流出，铁消耗加快。若电子由另一金属供给，铁受到保护。'
        ),
      hint: '沿金属内部的电子箭头反向追踪。电子从哪里流出，那里的金属原子就更易被氧化。',
      explain: cu
        ? '铁作负极，铁的腐蚀加快。铜表面主要发生氧气的还原。'
        : '锌作负极，锌溶解并向铁供电子，铁在锌耗尽前受到保护。',
      step: '破损后的电偶腐蚀',
    }
  })

  install('C07-3', '分样检验淀粉水解程度', (c) => {
    const stage = c.value('stage', 2, 1),
      iodine = c.value('iodine', 1),
      test = c.value('cu', 1),
      neutral = c.value('alk', 1)
    const blueColor = iodine && stage !== 2,
      red = test && neutral && stage !== 0
    const solid = red ? rep(17, (j) => ball(-19 + 6 * (j % 7), -10 - 6 * Math.floor(j / 7), 4, copper)) : ''
    c.check(
      '分样检验',
      !!iodine && !!test && !!neutral,
      '甲、乙要分别取样。将乙中的残余酸中和并调成碱性，否则检验还原性糖的结果不可靠。'
    )
    const answers = [
      ['显蓝', '不显蓝'],
      ['有砖红色沉淀', '无砖红色沉淀'],
    ]
    return {
      question: '一份淀粉样品既能使碘液变蓝，又检出还原性糖，是否矛盾？',
      figure: svg(
        '两支独立试管。' + (blueColor ? '甲呈蓝色。' : '') + (red ? '乙有砖红色沉淀。' : ''),
        tube(90, 159, blueColor ? '#213e88' : iodine ? '#ead69b' : 'water', 137, 54, 0.67) +
          tube(270, 159, test && neutral ? '#a3d8ed' : 'water', 137, 54, 0.67, solid) +
          t(90, 182, '甲 · 碘液', ink) +
          t(270, 182, '乙 · 还原性糖', ink) +
          t(90, 207, !iodine ? '待检验' : answers[0][+!blueColor], edge, 13) +
          t(270, 207, !test ? '待检验' : neutral ? answers[1][+!red] : '酸性，暂不判读', edge, 13),
        222
      ),
      tools: c.choose('stage', ['未水解', '部分水解', '完全水解'], 1),
      caption: '模拟酸催化水解。甲已冷却，乙用新制氢氧化铜检验。按教材模型忽略淀粉还原性末端。',
      inputs:
        called('甲 · 加入碘液', c.choose('iodine', ['未加', '加入'], 0)) +
        called('乙 · 先处理残余酸', c.choose('alk', ['保持酸性', '调至碱性'], 0)) +
        called('乙 · 加新制氢氧化铜并加热', c.choose('cu', ['未检验', '观察'], 0)) +
        c.answer(
          'both',
          '两种阳性同时出现说明',
          ['未水解', '部分水解', '完全水解'],
          1,
          '甲检验剩余淀粉，乙检验有还原性的产物。两者可同时存在。'
        ),
      hint: '同一种检验只能证明某一类物质仍存在。把两管的结果合在一起，再判断反应进程。',
      explain: '部分水解时仍有淀粉，也有还原性糖。碘液变蓝说明淀粉没耗尽，出现砖红色沉淀说明已发生水解。',
      step: '分样与干扰控制',
    }
  })
  install('C19-1', '拆开二糖，追踪葡萄糖', (c) => {
    const n = c.value('sucrose', 4, 2),
      hydro = c.value('split', 1)
    const halves = (j, x, y) => ball(x - 19, y, 15, 'jade') + ball(x + 19, y, 15, j < n ? 'ochre' : 'jade')
    const picture = rep(4, (j) => {
      const x = 62 + j * 78
      return (
        t(x, 24, j < n ? '蔗糖' : '麦芽糖', edge, 14) +
        l(x - 22, 60, x + 22, 60, ink, 6) +
        halves(j, x, 60) +
        (hydro ? arrow(x, 89, x, 115, pine) + halves(j, x, 145) : dash(x, 91, x, 156, gray))
      )
    })
    return {
      question: '一共 4 mol 二糖，改变蔗糖与麦芽糖的配比后，完全水解能得到多少葡萄糖？',
      figure:
        svg('每对球代表一份二糖，青色代表葡萄糖部分，金色代表果糖部分。', picture, 177) +
        keyRow([
          ['Cl', '葡萄糖部分'],
          ['B', '果糖部分'],
        ]),
      tools: join(
        c.count('sucrose', '蔗糖的量', 4, 2, 0, ' mol'),
        c.choose('split', ['水解前', '完全水解'], 0, true)
      ),
      inputs:
        spinner(c, 'glu', '葡萄糖（mol）', 8 - n, 8, '一份蔗糖给出一份葡萄糖，一份麦芽糖给出两份葡萄糖。') +
        spinner(c, 'fru', '果糖（mol）', n, 4, '这两种二糖中，只有蔗糖水解会给出果糖。') +
        spinner(c, 'water', '消耗水（mol）', 4, 8, '每份二糖断开一处糖苷键，需要一份水。'),
      caption: '每对球代表 1 mol 二糖，只表示组成和连接。当前麦芽糖有 ' + (4 - n) + ' mol。',
      hint: '先切到水解后数两种颜色，再用生成单糖总数检查是否为二糖总数的两倍。',
      step: '二糖水解计量',
      explain:
        '葡萄糖为 ' +
        n +
        '＋2×' +
        (4 - n) +
        '＝' +
        (8 - n) +
        ' mol，果糖为 ' +
        n +
        ' mol。总共消耗 4 mol 水。',
    }
  })
  install('C19-2 C20-2', '断开缩合键，补上端基', (c) => {
    const pep = c.id === 'C19-2',
      ring = pep && c.variant === 1,
      n = pep ? 4 : 5
    const names = pep ? ['甘', '丙', '丝', '缬'] : ['A', 'B', 'A', 'B', 'A']
    const cut = many(ring ? n : n - 1, (i) => c.value('cut' + i, 1)),
      count = cut.filter(Boolean).length
    const units = ring
      ? [
          [96, 60],
          [264, 60],
          [264, 165],
          [96, 165],
        ]
      : many(n, (i) => [38 + (i * 284) / (n - 1), 98])
    const image =
      map(cut, (flag, i) => {
        const [x, y] = units[i],
          [u, v] = units[(i + 1) % n],
          m = (x + u) / 2,
          h = (y + v) / 2
        return (
          (flag ? p(`M${m - 7} ${h - 7}l14 14m-14 0l14 -14`, brick, 3) : l(x, y, u, v, pine, 4)) +
          t(m + (x === u ? 17 : 0), h + (x === u ? 5 : -19), i + 1, edge, 13)
        )
      }) +
      map(
        units,
        ([x, y], i) => o(x, y, 20, pep ? fog : i % 2 ? warm : ice, edge, 1.8) + t(x, y + 5, names[i], ink, 14)
      ) +
      (pep && !ring ? t(33, 154, 'N 端', edge, 13) + t(324, 154, 'C 端', edge, 13) : '')
    const pieces = count + (ring && !count ? 1 : ring ? 0 : 1)
    return {
      question: pep
        ? '水解指定的肽键，断开两处会得到几个片段？'
        : '一条线性聚酯片段有五个单体残基。任断开三处酯键，消耗几份水？',
      figure:
        svg('连接图，红叉表示被水解的键。', image, ring ? 214 : 176) + numbers(['已断开', count + ' 处']),
      tools: called(
        '点编号断开或恢复',
        lineUp(
          map(cut, (on, i) =>
            c.control(
              'break' + i,
              '键 ' + (i + 1),
              () => {
                c.d['cut' + i] = 1 - on
              },
              { on: !!on }
            )
          )
        )
      ),
      caption: pep
        ? ring
          ? '环肽只考虑主链。第一次断开把环变成链。'
          : '圆圈为氨基酸残基，连线为肽键。由 N 端沿主链读到 C 端。'
        : 'A、B 分别表示二元酸与二元醇残基。仅计图示线性分子，端点不再向外延伸。',
      inputs:
        (() => {
          c.check(
            '断键位置',
            count === (pep ? 2 : 3),
            '先在图上按题意断开指定数量的连接。红叉标记已断开的键。'
          )
          return ''
        })() +
        spinner(
          c,
          'parts',
          '所得片段数',
          pieces,
          6,
          '顺着没断开的线逐段数。开链分子每断一处多一段，环第一次断开时只是开环。'
        ) +
        spinner(
          c,
          'water',
          '消耗水的分子数',
          count,
          6,
          '每水解一根连接键都要消耗一分子水，两个断口各补上相应基团。'
        ),
      step: pep ? '肽键水解' : '缩聚物端基',
      hint: pep
        ? '断开 —CO—NH— 后，一侧补 OH，另一侧补 H。'
        : '水解一处酯键恢复羧基和羟基。一份水恰好补上一对断口。',
      explain:
        '已断开 ' +
        count +
        ' 根键，消耗 ' +
        count +
        ' 个水分子，得到 ' +
        pieces +
        ' 个片段。' +
        (ring ? '第一次断键后仍为同一分子。' : '线性链的片段数比断键数多一。'),
      next: pep ? [ring ? '改用直链' : '试一个环肽', ring ? 0 : 1] : null,
    }
  })
  install('C19-3', '核对双链中的配对计数', (c) => {
    const gc = c.value('gc', 6, 3)
    const bases = rep(6, (i) => {
      const x = i * 51 + 51
      return (
        chip(x - 17, 37, 34, 34, i < gc ? lilac : ice) +
        t(x, 59, i < gc ? 'G' : 'A', ink, 16) +
        chip(x - 17, 126, 34, 34, i < gc ? fog : warm) +
        t(x, 148, i < gc ? 'C' : 'T', ink, 16) +
        rep(i < gc ? 3 : 2, (j) =>
          dash(x + 9 * j - (i < gc ? 9 : 4.5), 73, x + 9 * j - (i < gc ? 9 : 4.5), 123, edge, 2.3)
        )
      )
    })
    return {
      question: '固定 6 对碱基，用一对 G 与 C 替换一对 A 与 T，氢键总数怎样变化？',
      figure: svg(
        '双链中 A、T 配两条氢键，G、C 配三条。',
        l(27, 54, 332, 54, gray, 4) +
          l(27, 143, 332, 143, gray, 4) +
          bases +
          t(180, 188, '虚线表示氢键，排列仅作计数示意', edge, 13),
        205
      ),
      tools: c.count('gc', 'G 与 C 配对数', 6, 3),
      caption: '只统计碱基配对，省略糖、磷酸和双螺旋结构。',
      inputs:
        spinner(c, 'total', '两条链中的碱基总数', 12, 16, '每一个碱基对包含两个碱基。') +
        c.answer(
          'h',
          '氢键总数',
          many(7, (i) => String(12 + i)),
          gc,
          '每一对至少给两根氢键，每对 G 与 C 再多一根。'
        ),
      hint: '先把 6 对都看成 A 与 T 配对，算出最低值。每换一对，数一次多出来的虚线。',
      explain: '氢键数为 2×6＋' + gc + '＝' + (12 + gc) + '。改变配对类型不改变总碱基数。',
      step: '碱基与氢键',
    }
  })
  install('C20-1', '圈出链节，还原加聚单体', (c) => {
    const X = c.variant === 1 ? 'Cl' : 'CH₃',
      p = c.value('start', 4),
      q = c.value('size', 4, 1, 1)
    const highlight = chip(17 + 54 * p, 49, Math.min(6 - p, q) * 54, 114, fog)
    const art =
      highlight +
      l(11, 95, 349, 95, edge, 2) +
      rep(6, (j) => {
        const x = 44 + 54 * j
        return (
          tag(x, 100, j % 2 ? 'CH' : 'CH₂', ink, 15, 42) +
          (j % 2 ? l(x, 109, x, 127, edge, 2) + t(x, 146, X, ink, 15) : '') +
          t(x, 39, j + 1, gray, 13)
        )
      })
    c.check(
      '最小重复片段',
      q === 2,
      '沿碳链数最短的重复单位。一个碳没有包含完整的取代规律，四个碳则重复了两次。'
    )
    return {
      question: '移动高亮区域，圈出最短的完整链节，再确定原单体中的碳碳键。',
      step: '加聚链节逆推',
      figure: svg('主链上的偶数位碳连着 ' + X + '，淡绿色表示圈出的片段。', art, 184),
      tools: join(c.count('start', '向右移动', 4), c.count('size', '拟选主链碳数', 4, 1, 1)),
      inputs:
        called('已选主链碳数', String(Math.min(6 - p, q))) +
        c.answer(
          'order',
          '还原单体时相邻两碳之间需补成',
          ['单键', '双键', '三键'],
          1,
          '这个加聚物主链没有双键，脱离高分子链的两个碳各有一个价键要补。'
        ) +
        c.answer(
          'carbon',
          '原单体的碳原子总数',
          ['2', '3', '4'],
          X === 'Cl' ? 0 : 1,
          '别漏看侧基。氯原子不是碳原子，甲基则另含一个碳。'
        ),
      caption: '左右端的横线表示碳链还向两侧延伸。每个重复片段都应完整保留侧基。',
      hint: '相邻两个碳所连的基团不同。选好片段后移动两位，检查两次是否相同。',
      explain:
        '原单体写作 CH₂＝CH' + (X === 'Cl' ? 'Cl' : 'CH₃') + '。链节两侧各有一根接续键，逆推时恢复一根双键。',
      next: ['换一个取代基', c.variant === 1 ? 0 : 1],
    }
  })

  install('C02-3', '称等质量的轻水和重水', (c) => {
    const light = c.value('light', 3, 1),
      heavy = c.value('heavy', 3, 1),
      L = light,
      H = heavy * 0.9
    const row = (n, k, h) =>
      t(58, n, h ? 'D₂O' : 'H₂O', ink, 16) +
      rep(k, (j) =>
        g(
          120 + 67 * j,
          n - 7,
          ball(0, 0, 13, 'rose') + ball(-13, 12, 8, h ? zinc : pearl) + ball(13, 12, 8, h ? zinc : pearl)
        )
      ) +
      t(319, n, k * 18 + ' g', edge)
    c.check('控制样品质量', L === heavy, '把两份样品质量调成相同值，再比较电子数。每个图标表示 18 g 样品。')
    return {
      question: '轻水和重水分子中的电子一样多，等质量样品的电子总数也一样吗？',
      figure:
        svg(
          '轻水和重水的质量对照，水分子图标各代表十八克样品。',
          row(43, light, false) +
            row(114, heavy, true) +
            t(180, 167, '每个图标代表 18 g，不代表分子数相同', edge, 13),
          185
        ) + numbers(['轻水', L.toFixed(2) + ' mol'], ['重水', H.toFixed(2) + ' mol']),
      tools: join(c.count('light', '轻水份数', 3, 1, 1), c.count('heavy', '重水份数', 3, 1, 1)),
      inputs:
        c.answer(
          'unit',
          '一个 D₂O 分子的电子数',
          ['8', '10', '12'],
          1,
          '氘比氢多一个中子，核电荷数仍然是 1。氧原子有 8 个电子。'
        ) +
        c.answer(
          'electrons',
          '等质量轻水与重水的电子数之比',
          ['1∶1', '9∶10', '10∶9'],
          2,
          '以相同的质量除以各自摩尔质量。电子总数之比等于这两种分子个数之比。'
        ),
      caption: 'H、D、O 的相对原子质量分别取 1、2、16。白球表示 H，灰球表示 D。',
      hint: '单个分子的电子数都等于 8＋2。再比较等质量样品中分子的物质的量。',
      explain: '等质量时 H₂O 和 D₂O 的物质的量之比为 20∶18＝10∶9。换同位素改变质量，未改变每个分子的电子数。',
      step: '粒子总量与同位素',
    }
  })
  install('C02-4', '移动活塞，寻找气体摩尔体积', (c) => {
    const m = c.value('mol', 2, 1, 1),
      P = c.value('pressure', 1) ? 2 : 1,
      T = c.value('temp', 2)
    const temp = [0, 25, 100][T],
      V = (22.414 * m * (temp + 273.15)) / (273.15 * P),
      X = 39 + 4.31 * V
    c.check('温度与压强', !T && P === 1, '将温度和压强调回标准状况。常温常压下不能直接使用每摩尔约 22.4 L。')
    return {
      question: '调节容器，让两摩尔理想气体在标准状况下占有约 44.8 L。',
      figure: svg(
        '活塞内气体体积随温度、物质的量和压强变化。',
        p('M330 45H39V143H330', glass, 3) +
          r(41, 48, X - 41, 92, ice) +
          rep(m * 8, (j) => ball(47 + (X - 57) * (((j * 7) % 17) / 17), 58 + 21 * (j % 4), 5, 'azure')) +
          panel(X, 45, 9, 99, zinc) +
          r(X + 8, 90, 335 - X, 9, edge) +
          l(39, 168, 321, 168, gray, 1.6) +
          rep(
            7,
            (i) =>
              l(39 + i * 43.1, 160, 39 + i * 43.1, 174, edge, 1.4) + t(39 + i * 43.1, 192, 10 * i, edge, 13)
          ) +
          t(331, 192, 'L', ink) +
          t(180, 24, '体积 ' + V.toFixed(2) + ' L', pine, 15),
        206
      ),
      tools: c.count('mol', '气体（mol）', 2, 1, 1),
      inputs:
        called('温度', c.choose('temp', ['0 ℃', '25 ℃', '100 ℃'], 0)) +
        called('压强', c.choose('pressure', ['1 atm', '2 atm'], 0)) +
        (() => {
          c.check('物质的量', m === 2, '题目需要两摩尔。温度和压强一定，体积与物质的量成正比。')
          return ''
        })() +
        c.answer(
          'twice',
          '温度、气体量不变，压强加倍，体积变为',
          ['原来的一半', '原来的两倍'],
          0,
          '温度不变时，给定物质的量的理想气体满足 pV 不变。'
        ),
      caption: '以 0 ℃、1 atm 为标准状况，1 atm＝101.325 kPa。小球只示意气体的量。',
      hint: '先在 1 mol 下调出约 22.4 L，再把物质的量加倍。',
      explain: '先核准气体状态，再由 V＝nVₘ 得约 44.8 L。若等温把压强加倍，同一份气体体积减半。',
      step: '气体摩尔体积条件',
    }
  })
  install('C03-2', '用产气量反推合金组成', (c) => {
    const t = c.value('parts', 10, 2),
      ratio = c.variant === 1 ? 7 : 5
    const bar = rep(10, (i) => panel(28 + 30 * i, 49, 29, 54, i < t ? zinc : copper))
    c.check(
      '产气量与合金组成',
      t === ratio,
      '只有锌提供电子。一摩尔锌对应一摩尔氢气。调整锌所占的格数，直到计算的氢气体积相符。'
    )
    return {
      question:
        '13.0 g 铜锌合金与足量稀盐酸反应，得到标准状况下 ' +
        (0.448 * ratio).toFixed(3) +
        ' L 氢气。怎样配出相同的合金？',
      figure:
        svg(
          '十格等质量的铜锌合金配比，灰色为锌，橙色为铜。',
          bar +
            rep(10, (i) =>
              i < t
                ? arrow(42 + 30 * i, 119, 42 + 30 * i, 147, blue, 1.8, 6) + dot(42 + 30 * i, 161, 5, sea)
                : panel(28 + 30 * i, 145, 29, 19, copper)
            ),
          186
        ) +
        keyRow([
          ['Fe', '锌'],
          ['Cu', '铜'],
        ]) +
        numbers(
          ['锌质量', (1.3 * t).toFixed(1) + ' g'],
          ['铜质量', (13 - 1.3 * t).toFixed(1) + ' g'],
          ['预测气体', (0.448 * t).toFixed(3) + ' L']
        ),
      tools: c.count('parts', '十格中锌占几格', 10, 2),
      inputs:
        c.answer(
          'solid',
          '过滤后留在滤纸上的主要是',
          ['锌', '铜', '氯化锌'],
          1,
          '锌能置换酸中的氢，铜不与稀盐酸直接放出氢气。氯化锌易溶。'
        ) +
        c.answer(
          'oxidation',
          '每生成 1 mol 氢气转移电子',
          ['1 mol', '2 mol', '4 mol'],
          1,
          '两个氢离子各得到一个电子后结合成一个氢分子。'
        ),
      caption: '每格代表 1.30 g。锌的摩尔质量取 65 g/mol，气体摩尔体积取 22.4 L/mol。忽略副反应。',
      hint: '先用气体体积除以摩尔体积，再用锌和氢气的对应关系求出锌的质量。',
      explain:
        '锌的物质的量为 ' +
        (0.02 * ratio).toFixed(2) +
        ' mol，占合金质量的 ' +
        ratio * 10 +
        '%。剩下的是铜，可用称量残渣的方法交叉检查。',
      step: '合金组成',
      next: ['换一份样品', c.variant === 1 ? 0 : 1],
    }
  })
  install('C05-4', '给玻璃配料，追踪二氧化碳', (c) => {
    const a = c.value('na', 4),
      b = c.value('ca', 4),
      si = a + b
    const row = (h, m, q, color) => t(63, h + 5, m, ink, 14) + rep(q, (j) => ball(140 + j * 24, h, 10, color))
    c.check('硅酸钠的来源', a === 2, '每一份纯碱恰好供应两份钠原子，足够形成一份硅酸钠。')
    c.check('硅酸钙的来源', b === 3, '每一份碳酸钙供应一份钙，形成一份硅酸钙。')
    return {
      question: '按教材简化反应，用足量二氧化硅制得 2 mol 硅酸钠和 3 mol 硅酸钙，应投入多少碳酸盐？',
      figure:
        svg(
          '两种碳酸盐反应后对应的硅酸盐和二氧化碳的物质的量。每球为一摩尔。',
          row(38, 'Na₂SiO₃', a, 'azure') +
            row(92, 'CaSiO₃', b, 'ochre') +
            l(19, 121, 337, 121, edge, 1) +
            row(150, 'CO₂', si, charcoal),
          182
        ) + numbers(['消耗 SiO₂', si + ' mol'], ['释放 CO₂', si + ' mol']),
      inputs:
        c.count('na', '纯碱（mol）', 4) +
        c.count('ca', '碳酸钙（mol）', 4) +
        c.answer(
          'mass',
          '达到目标时释放的 CO₂ 质量',
          ['44 g', '132 g', '220 g'],
          2,
          '两种碳酸盐各自都有一个碳原子，不能漏掉纯碱释放的二氧化碳。'
        ),
      caption: '每球表示 1 mol 产物。只追踪两种碳酸盐与二氧化硅的反应，实际玻璃还含其他组分。',
      hint: '碳酸根中的碳去了哪里？算出两种碳酸盐的总量，再按碳守恒求二氧化碳。',
      explain: '消耗纯碱 2 mol、碳酸钙 3 mol。每摩尔碳酸盐给出 1 mol 二氧化碳，合计 5 mol，即 220 g。',
      step: '玻璃配料与碳守恒',
    }
  })
  install('C16-1', '从燃烧产物拼回分子式', (c) => {
    const x = c.value('C', 4),
      y = c.value('H', 8),
      z = c.value('O', 3),
      M = x * 12 + y + 16 * z
    const oxygen = c.variant === 1,
      H = oxygen ? 4 : 6,
      target = oxygen ? 60 : 46
    const goals = [2, H, oxygen ? 2 : 1]
    const shape = (a, N, i) =>
      t(29, 42 + 51 * i, a, ink, 16) +
      rep(N, (j) => bead(67 + 30 * j, 36 + 51 * i, a, 12)) +
      t(327, 42 + 51 * i, N, edge, 15)
    c.check('从二氧化碳求碳', x === 2, '0.20 mol 二氧化碳带出 0.20 mol 碳。原物质有 0.10 mol。')
    c.check('由水求氢', y === H, '每摩尔水含两摩尔氢原子，要把水的物质的量乘以 2。')
    c.check(
      '差量求氧',
      z === goals[2],
      '燃烧消耗的氧也进入产物。先从原样品质量中扣除碳和氢的质量，再把余量换成氧原子数。'
    )
    return {
      question:
        '0.10 mol 含碳、氢、氧的纯有机物质量为 ' +
        (target * 0.1).toFixed(1) +
        ' g。由完全燃烧数据反推分子式。',
      figure:
        svg(
          '候选分子中碳、氢、氧原子的个数示意，不表示连接方式。',
          shape('C', x, 0) + shape('H', y, 1) + shape('O', z, 2),
          170
        ) +
        numbers(
          ['按你的配比，样品质量', (M * 0.1).toFixed(1) + ' g'],
          ['生成 CO₂', (x * 0.1).toFixed(2) + ' mol'],
          ['生成 H₂O', (y * 0.05).toFixed(2) + ' mol']
        ),
      inputs:
        called('实测产物', numbers(['二氧化碳', '0.20 mol'], ['水', (H * 0.05).toFixed(2) + ' mol'])) +
        join(c.count('C', '每分子含 C', 4), c.count('H', '每分子含 H', 8), c.count('O', '每分子含 O', 3)),
      caption: '只对照元素组成，不代表你的配比一定能形成稳定分子。相对原子质量取 C 为 12、H 为 1、O 为 16。',
      hint: '先匹配二氧化碳与水的物质的量，最后用样品质量锁定氧原子数。',
      explain: `碳、氢质量分别为 2.4 g 和 ${(0.1 * H).toFixed(1)} g。余下 ${(1.6 * goals[2]).toFixed(1)} g 是氧，对应分子式 ${oxygen ? 'C₂H₄O₂' : 'C₂H₆O'}。`,
      next: ['换一份燃烧数据', oxygen ? 0 : 1],
      step: '燃烧分析',
    }
  })

  function flowBar(total, items) {
    const scale = 294 / total
    return svg(
      '物料或排放量分解。' + items.map(([s, v]) => s + ' ' + num(v) + ' 千克').join('，'),
      map(items, ([name, v, color], j) => {
        const y = j * 66 + 26
        return (
          t(32, y, name, ink, 14, 'start') +
          t(325, y, num(v) + ' kg', color, 15, 'end') +
          r(33, y + 8, 294, 18, line) +
          r(33, y + 8, v * scale, 18, color)
        )
      }),
      items.length * 66
    )
  }
  install('C08-2', '沿矿石追踪铁的回收量', (c) => {
    const r = [60, 75, 85, 90, 95][c.value('yield', 4, 1)],
      ore = c.variant === 1 ? 900 : 800
    const Fe = ore * 0.7,
      actual = (r * Fe) / 100,
      goal = ore === 900 ? 530 : 500
    const best = ore === 900 ? 85 : 90
    c.check(
      '选择最低达标回收率',
      r === best,
      actual < goal
        ? '当前铁的回收量低于目标，继续提高回收率。'
        : '已达到目标。再看看前一档是否也能满足要求。'
    )
    return {
      question:
        '1 t 赤铁矿中 Fe₂O₃ 占 ' +
        ore / 10 +
        '%。至少回收 ' +
        goal +
        ' kg 铁，给出的最低达标回收率是哪一档？',
      figure: flowBar(1000, [
        ['氧化铁的质量', ore, brick],
        ['原料中铁的总质量', Fe, blue],
        ['回收到的铁', actual, pine],
      ]),
      tools: called('铁的回收率', c.choose('yield', ['60%', '75%', '85%', '90%', '95%'], 1)),
      inputs:
        c.answer(
          'fraction',
          '氧化铁中铁的质量分数',
          ['56%', '70%', '80%'],
          1,
          '一份 Fe₂O₃ 中铁的相对质量是 2×56，氧是 3×16。'
        ) +
        c.answer(
          'den',
          '回收率的分母取',
          ['矿石总质量', '原矿中铁的总质量'],
          1,
          '回收率要在同一种元素的基础上比较。杂质和化合态氧都不能当作铁。'
        ),
      caption: '每条灰带对应 1000 kg。其余杂质不含铁，铁、氧相对原子质量分别取 56、16。',
      hint: '先算原矿中最多能提供多少铁，再用目标质量除以这个理论值。选择给出的回收率，检查结果。',
      explain: `铁的理论质量为 ${ore}×70%＝${Fe} kg。最低回收率约为 ${((100 * goal) / Fe).toFixed(2)}%，所列方案中最低达标值为 ${best}%。`,
      step: '品位与回收率',
      next: ['更换矿石品位', ore === 900 ? 0 : 1],
    }
  })
  install('C08-3', '给碳捕集装置划定核算范围', (c) => {
    const p = c.value('pct', 4, 1),
      k = c.value('kind', 1),
      mass = 200 * p,
      power = mass * (k ? 0.25 : 0.1),
      out = 1000 - mass + power
    c.check(
      '达标所需捕集量',
      p === 4,
      out > 400 ? '将未捕集量和额外发电排放相加。若大于 400 kg，继续提高捕集率。' : '找到满足目标的捕集量。'
    )
    return {
      question: '每生产一吨产品原排放 1000 kg CO₂。现在要降到不超过 400 kg，捕集率达到 60% 就够了吗？',
      figure: flowBar(1000, [
        ['未捕集的 CO₂', 1000 - mass, brick],
        ['供电额外排放', power, blue],
        ['合计排放', out, pine],
      ]),
      tools: join(
        c.choose('pct', ['0%', '20%', '40%', '60%', '80%'], 1),
        c.choose('kind', ['较低碳电源', '较高碳电源'], 0)
      ),
      caption:
        '题设捕集的碳全部封存。每捕集 1 kg CO₂，供电另排放 ' +
        (k ? '0.25' : '0.10') +
        ' kg CO₂。忽略其他环节。',
      inputs:
        c.answer(
          'sign',
          '计算净减排量时，供电排放应',
          ['从捕集量中扣除', '加到捕集量中', '忽略'],
          0,
          '供电产生了新的排放，它会抵消部分减排效果。'
        ) +
        c.answer(
          'cap',
          '60% 捕集率能否达标？',
          ['能', '不能'],
          1,
          '只计算未捕集部分已经是 400 kg，再把发电排放纳入核算。'
        ),
      hint: '先选 60%，查看第二条色带。切换电源，看合计排放能否达到限值。',
      explain:
        '捕集量为 800 kg，其中一部分减排效益被电力排放抵消。所选电源下净减少 ' +
        num(mass - power) +
        ' kg，合计排放 ' +
        out +
        ' kg。',
      step: '碳捕集核算范围',
    }
  })
  install('C22-1', '试算重复使用的临界次数', (c) => {
    const q = c.value('wash', 2),
      wash = 0.5 + q,
      n = c.value('uses', 24, 8, 1),
      a = 4.5 * n,
      b = 36 + n * wash
    const X = (u) => 42 + 12 * u,
      Y = (v) => 186 - 1.3 * v,
      cut = 36 / (4.5 - wash)
    c.check(
      '重复使用的临界点',
      n === cut + 1,
      n === cut
        ? '现在两者恰好相等。题目要求严格低于，还需再用一次。'
        : n < cut
          ? '可重复杯的累计排放还比较高。增加使用次数，观察交点。'
          : '满足严格低于，但还可以减少使用次数。寻找第一个满足条件的整数。'
    )
    return {
      question: '一个可重复使用杯的制造排放为 36 g。用多少次后，总排放第一次低于一次性杯？',
      figure:
        svg(
          '横轴使用次数，纵轴累计排放克数。蓝线是一次性杯，棕线是重复杯。',
          arrow(42, 186, 42, 22, edge) +
            arrow(42, 186, 345, 186, edge) +
            t(112, 20, '累计排放／g', ink) +
            l(42, Y(0), 330, Y(108), blue, 2.7) +
            l(42, Y(36), 330, Y(36 + 24 * wash), brick, 2.7) +
            t(24, Y(36) + 5, '36', edge, 13) +
            dash(X(n), Y(Math.max(a, b)), X(n), 186, gray) +
            dot(X(n), Y(a), 5, blue) +
            dot(X(n), Y(b), 4, brick) +
            t(287, 211, '使用次数', edge, 13) +
            t(112, 208, '当前 ' + n + ' 次', pine, 14),
          221
        ) + numbers(['一次性杯 · 蓝线', a.toFixed(1) + ' g'], ['重复杯 · 棕线', b.toFixed(1) + ' g']),
      tools: c.count('uses', '使用次数', 24, 8, 1),
      caption:
        '按同一功能单位计算，均以克二氧化碳当量表示。一次性杯每次 4.5 g，重复杯每次都要清洗。忽略其他差异。',
      inputs:
        called('每次清洗排放', c.choose('wash', ['0.5 g', '1.5 g', '2.5 g'], 0)) +
        c.answer(
          'once',
          '只在开始计入一次的是',
          ['清洗排放', '重复杯制造排放'],
          1,
          '重复杯制作一次，每次使用还要清洗。两类排放要分开。'
        ),
      hint: '在图中找到交点。横坐标取整数，如果交点恰为整数，还要多用一次才严格低于。',
      explain: `36＋${wash}n＜4.5n，得到 n＞${cut}。满足条件的最小整数是 ${cut + 1}。`,
      step: '环境收益临界值',
    }
  })
  install('C23-1', '比较吸附剂的单位质量效果', (c) => {
    const a = c.value('a', 2),
      b = c.value('b', 2, 1),
      doses = [0.1, 0.2, 0.4],
      dropA = [2, 3, 4],
      dropB = [1.6, 2.9, 4.2]
    const row = (x, j, h, name) =>
      vessel(x, 160, 117, 116, 0.78, `hsl(201 58% ${66 + 5 * h}%)`, '', false) +
      rep([3, 6, 12][j], (k) => ball(x - 41 + (k % 6) * 16, 149 - 10 * Math.floor(k / 6), 6, charcoal)) +
      t(x, 27, name + ' · ' + doses[j] + ' g', ink, 14) +
      t(x, 187, '去除 ' + num(h) + ' mg', edge) +
      t(x, 209, '去除率 ' + Math.round(h * 20) + '%', pine, 13)
    const eA = dropA[a] / doses[a],
      eB = dropB[b] / doses[b]
    c.check(
      '控制吸附剂用量',
      a === b,
      '比较材料本身的效果，除了染料初始量、时间、温度相同，还应把吸附剂质量也调成相同。'
    )
    return {
      question: '同一批染料水分装两杯，每杯含 5 mg 染料。去除率高就代表吸附剂本身更好吗？',
      figure: svg(
        '两杯吸附对照实验，黑色小球表示吸附剂。',
        row(91, a, dropA[a], '甲') + row(270, b, dropB[b], '乙'),
        222
      ),
      inputs:
        called('甲用量', c.choose('a', ['0.1 g', '0.2 g', '0.4 g'], 0)) +
        called('乙用量', c.choose('b', ['0.1 g', '0.2 g', '0.4 g'], 1)) +
        c.answer(
          'better',
          '同质量时，本次每克去除更多的是',
          ['甲', '乙'],
          eA > eB ? 0 : 1,
          '将每杯减少的染料质量除以所加吸附剂质量，并检查两杯用量相同。'
        ) +
        c.answer(
          'proof',
          '颜色变浅能否证明染料已降解？',
          ['能', '不能'],
          1,
          '吸附也能让水中染料浓度下降。还需证据判断分子结构是否改变。'
        ),
      caption: '使用示例实验数据。两杯体积、温度和处理时间相同，水色只示深浅，剂量变化时换用新样品。',
      hint: '先选一组等质量的对照，再计算 mg/g。更换剂量后，不同材料的排序可能改变。',
      step: '控制用量与单位效果',
      explain: `在所选剂量下，甲、乙每克分别去除 ${num(eA)} 和 ${num(eB)} mg 染料。这个结论只适用于给定条件。`,
    }
  })
  install('C25-3', '只改一个条件，设计腐蚀对照', (c) => {
    const salt = c.variant === 1,
      air = c.value('air', 1, 1),
      brine = c.value('salt', 1),
      hot = c.value('hot', 1)
    const vesselArt = (x, oxygen, hasSalt, temperature) =>
      tube(
        x,
        155,
        'water',
        123,
        46,
        0.72,
        g(0, -36, panel(-4, -30, 8, 60, zinc) + panel(-10, -31, 20, 8, pearl), 12)
      ) +
      t(x, 181, oxygen ? '含氧' : '除氧并隔绝空气', edge, 13) +
      t(x, 205, (hasSalt ? '盐水' : '纯水') + ' · ' + (temperature ? 40 : 25) + ' ℃', ink, 14)
    c.check(
      '只改变目标条件',
      salt ? brine === 1 : air === 0,
      '两组的目标条件必须不同。先让乙组的' + (salt ? '含盐情况' : '溶氧情况') + '与甲组不同。'
    )
    c.check(
      '排除伴随因素',
      salt ? air === 1 : brine === 0,
      '还同时改变了' + (salt ? '溶氧情况' : '溶液含盐情况') + '。乙组这项应与甲组一致。'
    )
    c.check('温度控制', !hot, '温度也影响腐蚀速率。两组温度需保持相同。')
    return {
      question: '只改变乙组条件，检验' + (salt ? '食盐' : '氧气') + '对铁钉腐蚀的影响。',
      figure: svg(
        '对照实验设置，不显示实验结果。',
        t(91, 21, '甲 · 固定', ink) +
          t(269, 21, '乙 · 可调', pine) +
          vesselArt(91, 1, 0, 0) +
          vesselArt(269, air, brine, hot),
        221
      ),
      inputs:
        called('乙组溶氧', c.choose('air', ['已除氧', '含氧'], 1)) +
        called('乙组液体', c.choose('salt', ['纯水', '盐水'], 0)) +
        called('乙组温度', c.choose('hot', ['25 ℃', '40 ℃'], 0)) +
        c.answer(
          'same',
          '另一项也需相同的是',
          ['铁钉暴露面积', '最终腐蚀量'],
          0,
          '初始面积应控制相同，最终腐蚀量是待测结果。'
        ),
      caption:
        '图示初始条件，省略控温和控氧装置。两组铁钉材质、暴露面积、液体体积、观察时间相同。比较盐分时保持相同溶氧浓度。',
      hint: '目标因素不同，其他可能影响结果的因素相同。不要把需要测量的结果当作控制条件。',
      step: '单变量对照',
      explain:
        '两组只改变了' +
        (salt ? '是否加盐' : '是否含氧') +
        '。比较等时间内的铁损失量，就可以评估该因素在本条件下的影响。',
      next: [salt ? '改查溶氧' : '改查盐分', salt ? 0 : 1],
    }
  })

  // Registration
  return (s) => {
    const spec = registry[s?.id]
    if (!spec) return null
    return { title: spec.title, html: () => scene(s).html() }
  }
})()
