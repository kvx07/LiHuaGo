'use strict'
// Harbor chemistry • C01–09 and C12. C06-2 owns its interactive room separately.
// Keep each model and its drawings in the same lexical scope so measurements,
// instrument readouts and diagnosis always refer to the same experiment.
;(() => {
  const {
    ink,
    edge,
    gray,
    light,
    line,
    ivory,
    white,
    pine,
    teal,
    mint,
    fog,
    ice,
    blue,
    sea,
    brick,
    orange,
    rust,
    peach,
    warm,
    honey,
    sun,
    plum,
    lilac,
    rep,
    p,
    l,
    o,
    g,
    f,
    crisp,
    group,
    tint,
    r,
    dot,
    t,
    label,
    tag,
    chip,
    dash,
    arrow,
    dim,
    grid,
    curve,
    arc,
    pixels,
    tile,
    ball,
    panel,
    shelf,
    split,
  } = islandInk
  const { vessel, tube, bubbles, sediment, volumetric, conical } = inkLab
  const raw = String.raw
  const scene = (title, lead, figure, ...steps) => ({ title, lead, figure, steps })
  const bench = (title, lead, spec) => ({ title, lead, mount: harborWorkshop(spec) })
  const choice = (prompt, options, feedback, hints, why) => ({ prompt, options, feedback, hints, why })
  const numeric = (prompt, answer, unit, feedback, hints, why) => ({
    prompt,
    answer,
    unit,
    feedback,
    hints,
    why,
  })
  const knob = (name, labels, start = 0) => ({ name, labels, start })
  const plate = (title, drawing, h = 172, base = '#f8fbf6') => fieldPlate(title, drawing, h, base)
  const row = (x, y, w, text, color = ink, fill = white, size = 14) => tag(x, y, text, color, size, w, fill)
  const note = (text, y, color = gray) => t(180, y, text, color, 13)
  const pixel = (x, y, fill, w = 2, h = w) => r(x, y, w, h, fill)
  const stamp = (x, y, c = 'jade') => panel(x - 5, y - 5, 10, 10, c)
  const textOf = (ls) => (ls.length ? ls.join('、') : '无')
  const spread = (ls, fn) => ls.map(fn).join('')
  const steel = ['#153441', '#315565', '#638f98', '#9cc6c1', '#d3ece7', '#f1fff7']
  const pearl = ['#43596b', '#91aab9', '#b7cfde', '#d9eaf1', '#eef8f9', '#fff']
  const graphite = ['#17232d', '#314050', '#41596a', '#678490', '#9db0b5', '#dae7e2']
  const signal = ['#05403f', '#0f7e68', '#37b891', '#7ae2b0', '#ceffcf', '#f1ffdb']
  const copper = ['#542f2b', '#8e3d21', '#bd5e36', '#ea8c5a', '#ffbe83', '#ffecc6']
  const gold = ['#534230', '#975a2a', '#d18b30', '#f7bd4a', '#ffe58a', '#fff5cf']
  const zinc = ['#39465b', '#697b8f', '#98aab6', '#b3c6cd', '#e3f1f3', '#fff']
  const particle = (x, y, R, palette) => ball(x, y, R, palette)

  // Particle ledgers and instrument components. Distinguish symbolic tiles
  // from colored solutions, and keep chemical notation readable on small screens.
  function counter(x, y, n, max, palette = 'jade', pitch = 14) {
    return rep(max, (j) =>
      j < n ? panel(x + j * pitch, y, pitch - 2, 13, palette) : chip(x + j * pitch, y, pitch - 2, 13, line, 1)
    )
  }
  function ledger(x, y, w, rows, active = -1) {
    return spread(rows, ([name, value, c], i) => {
      const cy = y + 29 * i,
        on = i === active
      return (
        chip(x, cy, w, 26, on ? fog : i % 2 ? ice : white, 2) +
        t(x + 10, cy + 18, name, c || edge, 14, 'start') +
        t(x + w - 10, cy + 18, value, c || ink, 15, 'end', 660)
      )
    })
  }
  const band = (y, txt, passed = false) => row(180, y, 336, txt, passed ? pine : edge, passed ? fog : ice)
  const jar = (x, y, amount, max, col = 'water', body = '') =>
    vessel(x, y, 75, 76, (0.78 * amount) / max, col, body)
  const scalar = (m, n = 2) => Number(m.toFixed(n)).toString()

  // C01 • Mixtures, ion equations and conservation
  {
    const names = ['小离子', '胶粒', '砂粒'],
      diameters = [0.7, 24, 860],
      first = [8, 120, 1200],
      second = [0.4, 3, 60]
    function grain(i, x, y) {
      if (i === 0) return ball(x - 5, y, 3, 'azure') + ball(x + 5, y, 3, 'clay')
      if (i === 1) return ball(x, y, 6, 'jade')
      return tile(
        x - 8,
        y - 8,
        ['..aaa...', '.abcca..', 'abcddca.', 'abdcdeba', '.abddcba', '..abbba.', '...aaa..'],
        { a: '#68462b', b: '#b27542', c: '#c89059', d: '#deb57c', e: '#ffe0b5' },
        2
      )
    }
    function fractions([a, b]) {
      const result = [[], [], []]
      diameters.forEach((d, i) => result[d > first[a] ? 0 : d > second[b] ? 1 : 2].push(i))
      return result
    }
    const fractionName = (ids) => textOf(ids.map((i) => names[i]))
    function filters(v, done) {
      const streams = fractions(v)
      const feed = (cx, cy, ids) => spread(ids, (i) => grain(i, cx, cy + 20 * i))
      const mesh = (x, k, cap) =>
        panel(x - 6, 33, 12, 76, steel) +
        rep(3, (i) => r(x - 6, 48 + 20 * i - 2 * k, 12, 4 + 4 * k, ivory)) +
        t(x, 25, cap, ink, 14)
      return plate(
        '只比较尺寸。头道截留' +
          fractionName(streams[0]) +
          '，二道截留' +
          fractionName(streams[1]) +
          '，通过两道的有' +
          fractionName(streams[2]),
        chip(10, 38, 340, 65, ink, 5) +
          chip(12, 40, 336, 61, ice, 4) +
          mesh(132, v[0], first[v[0]] + ' nm') +
          mesh(238, v[1], second[v[1]] + ' nm') +
          feed(30, 50, [0, 1, 2]) +
          feed(170, 50, [...streams[1], ...streams[2]]) +
          feed(282, 50, streams[2]) +
          rep(3, (i) => arrow(64 + 119 * i, 70, 94 + 119 * i, 70, teal)) +
          t(30, 25, '原液') +
          t(317, 25, '滤液') +
          rep(3, (i) => {
            const cx = 75 + i * 105,
              ids = streams[i]
            return (
              arrow(i === 2 ? 322 : cx + 37, 106, cx, 127, i === 1 ? teal : edge, 1.8, 7) +
              (i === 1 ? chip(cx - 50, 129, 100, 66, done ? '#b6edca' : fog, 4) : '') +
              vessel(
                cx,
                170,
                82,
                35,
                0.8,
                'water',
                spread(ids, (j) => grain(j, 17 + 24 * j, 21)),
                false
              ) +
              t(cx, 189, ['头道截留', '二道截留', '最终滤液'][i], i === 1 ? pine : edge)
            )
          }) +
          spread(
            names,
            (name, i) =>
              grain(i, 20 + 114 * i, 214) +
              t(34 + 114 * i, 219, name, ink, 14, 'start') +
              t(63 + 114 * i, 238, diameters[i] + ' nm', gray, 13)
          ),
        248
      )
    }
    function pair(done) {
      return plate(
        '左杯装蒸馏水，右杯装无色的滤液。' + (done ? '右杯可能含肉眼看不见的小粒子。' : '两杯都很清澈。'),
        r(0, 0, 360, 121, '#d5e8e7') +
          grid(0, 1, 360, 103, 24, 24, '#c1dcd8') +
          rep(2, (i) =>
            vessel(91 + 178 * i, 113, 98, 83, 0.7, 'water', i && done ? feedSample() : '', true)
          ) +
          shelf(20, 114, 340, 11, 'slate') +
          t(91, 149, '蒸馏水') +
          t(269, 149, done ? '放大观察 · 可能的粒子' : '待测滤液', done ? pine : ink),
        168
      )
    }
    function feedSample() {
      return grain(0, 29, 44) + grain(1, 60, 42) + grain(1, 39, 66) + grain(0, 69, 70)
    }
    function beam(done) {
      return plate(
        '同样的光束通过两杯液体。左杯盐水中光路不明显，右杯硅溶胶中光路明显。' +
          (done ? '向侧面散射的光进入人眼。' : ''),
        rep(2, (i) => {
          const x = 31 + 180 * i
          return (
            panel(x - 22, 67, 24, 19, 'slate') +
            r(x - 11, 72, 13, 9, plum) +
            r(x, 74, 20, 5, sun) +
            chip(x + 16, 31, 93, 85, '#d2f5ef', 4) +
            chip(x + 18, 33, 89, 81, '#173b48', 3) +
            r(x + 18, 48, 89, 2, '#a4d9d6') +
            r(x + 20, 50, 85, 61, '#225065') +
            (i
              ? tint(0.18, r(x + 19, 68, 88, 17, sun)) +
                tint(0.45, r(x + 19, 72, 88, 10, sun)) +
                r(x + 19, 75, 88, 4, '#fff3aa') +
                rep(15, (j) => r(x + 21 + ((j * 31) % 83), 69 + ((j * 7) % 16), 2, 2, white))
              : '') +
            r(x + 109, 74, 19, 5, sun) +
            panel(x + 128, 55, 10, 42, 'slate') +
            t(x + 62, 142, i ? '硅溶胶' : '食盐水', ivory, 15) +
            (done && i ? arrow(x + 63, 73, x + 78, 40, sun) + arrow(x + 55, 79, x + 45, 107, sun) : '')
          )
        }) + t(180, 20, done ? '向各个方向散射' : '从侧面看光路', done ? sun : ivory),
        156,
        '#142f3a'
      )
    }
    function classify(i, done) {
      if (!i)
        return plate(
          '三个盒中分别只装氧气、只装臭氧、两者同时装入。每个红球代表一个氧原子。',
          rep(3, (j) => {
            const x = 12 + j * 117
            return (
              chip(x, 18, 102, 98, ice, 4) +
              rep(4, (k) => {
                const cx = x + 26 + (k % 2) * 48,
                  cy = 43 + 45 * Math.floor(k / 2)
                const isOzone = j === 1 || (j === 2 && k % 2),
                  d = isOzone ? 13 : 7
                return (
                  ball(cx - d, cy, 8, 'clay') +
                  ball(cx + d, cy, 8, 'clay') +
                  (isOzone ? ball(cx, cy - 8, 8, 'clay') : '')
                )
              }) +
              t(x + 51, 138, ['O₂', 'O₃', 'O₂ 与 O₃'][j], ink, 16) +
              (done
                ? row(
                    x + 51,
                    166,
                    94,
                    j === 2 ? '混合物' : '纯净物',
                    j === 2 ? brick : pine,
                    j === 2 ? warm : fog
                  )
                : '')
            )
          }) + (!done ? note('红球代表氧原子', 165) : ''),
          183
        )
      return plate(
        '按粒径由小到大排列。样品甲粒径 0.5 纳米，乙 16 纳米，丙 400 纳米。' +
          (done ? '图中已标出溶液、胶体和浊液。' : ''),
        rep(3, (j) => {
          const x = 70 + j * 110
          return (
            t(x, 28, '甲乙丙'[j], ink, 16) +
            vessel(
              x,
              111,
              79,
              63,
              0.81,
              j === 2 ? '#efe1c8' : 'water',
              rep(4, (k) =>
                ball(
                  22 + 32 * (k % 2),
                  27 + 21 * Math.floor(k / 2),
                  [3, 6, 9][j],
                  ['azure', 'jade', 'sand'][j]
                )
              ),
              false
            ) +
            t(x, 136, [0.5, 16, 400][j] + ' nm') +
            (done ? row(x, 165, 88, ['溶液', '胶体', '浊液'][j], pine, fog) : '')
          )
        }) + (!done ? note('只看分散质粒径，球的大小为示意', 164) : ''),
        181
      )
    }
    function dialyse(i, done) {
      if (!i)
        return plate(
          '三种膜的孔径分别为 0.5、4、30 纳米，葡萄糖分子 0.8 纳米、淀粉胶粒 18 纳米。' +
            (done ? '选择 4 纳米的膜。' : ''),
          ball(57, 21, 4, 'azure') +
            t(115, 26, '葡萄糖 0.8 nm', blue) +
            ball(208, 21, 9, 'jade') +
            t(276, 26, '淀粉 18 nm', pine) +
            rep(3, (k) => {
              const x = 71 + 109 * k,
                d = [2, 10, 23][k]
              return (
                chip(x - 49, 45, 98, 91, k === 1 && done ? fog : ice, 4) +
                panel(x - 42, 83, 42 - d, 10, 'slate') +
                panel(x + d, 83, 42 - d, 10, 'slate') +
                ball(x - 19, 60, 9, 'jade') +
                ball(x + 16, 60, 4, 'azure') +
                (done
                  ? row(x, 122, 86, ['都留下', '仅糖通过', '都通过'][k], k === 1 ? pine : brick)
                  : t(x, 123, '？', gray, 15)) +
                t(x, 155, [0.5, 4, 30][k] + ' nm')
              )
            }) +
            note('模型示意，实际大小以标注为准', 179),
          194
        )
      const resolved = i + (done ? 1 : 0)
      const sample = (x, j) => {
        const known = resolved > j
        return (
          chip(x - 74, 35, 148, 91, '#c6e1e0', 4) +
          chip(x - 72, 37, 144, 87, ice, 4) +
          r(x - 32, 40, 64, 79, ivory) +
          p('M' + (x - 32) + ' 35v84h64V35', teal, 2.5, 'none', '5 3') +
          rep(4, (k) => ball(x - 14 + 28 * (k % 2), 58 + 26 * Math.floor(k / 2), 6, 'jade')) +
          t(x, 24, j === i ? '第' + i + '轮结束' : '第' + i + '轮开始') +
          row(x, 108, 56, known ? [8, 4, 2][j] + ' g' : '？', known ? blue : gray, white, 15) +
          (known && j === i
            ? t(x + 53, 74, '外液', edge, 13) + t(x + 53, 95, [4, 2][j - 1] + ' g', blue, 13)
            : '')
        )
      }
      const j = Math.max(0, i - 1)
      return plate(
        '袋内与袋外液体等体积。每轮把装有淀粉和葡萄糖的袋子置于新的纯水中。' +
          '本轮开始时袋中葡萄糖 ' +
          [8, 4][j] +
          ' 克。' +
          (done ? '本轮结束时袋中葡萄糖 ' + [4, 2][j] + ' 克。' : ''),
        sample(83, j) +
          arrow(164, 76, 196, 76) +
          sample(277, j + 1) +
          note('虚线为半透膜，绿球代表淀粉胶粒', 152) +
          note('蓝字为袋内、袋外葡萄糖各自的质量', 174, blue),
        190
      )
    }
    islandMissions['C01-1'] = {
      title: '潮雾滤站',
      crew: 'pilot',
      brief: '从混入海盐和砂粒的原液中回收胶粒',
      intro: '风浪把海水和细砂卷进了硅溶胶储罐。修复玻璃涂层需要里面的胶粒，先把两道滤膜配好。',
      observe: scene(
        '一杯清液能说明什么',
        '取储罐中的样品，滤去肉眼可见的颗粒。把滤液与蒸馏水并排放在窗边。',
        (_, done) => pair(done),
        choice(
          '滤液看起来和水一样清澈。可直接倒掉吗？',
          ['不能，里面还可能有胶粒', '可以，清澈说明只剩水', '可以，只有溶解的盐能通过滤纸'],
          [
            '有些分散在水中的粒子很小，肉眼分辨不出。',
            '把食盐溶在水里，溶液也能很清澈。',
            '普通滤纸的孔常比胶粒大，胶粒也可能通过。',
          ],
          [
            '先想想，肉眼能看到水中溶解的盐吗？',
            '看不见一个个粒子，只能说明肉眼分不清它们。',
            '要判断某种粒子的去向，得知道它和滤孔谁大。',
          ],
          '物质的种类取决于组成。要回收粒子，还得查明它们的大小以及滤膜允许哪些粒子通过。'
        )
      ),
      operate: bench(
        '给两道滤槽换膜',
        '只考虑粒径。水通过两道膜，分散粒子直径小于孔径时通过，忽略液体夹带。头道滤液进入第二道，图中各粒径均为模型值。',
        {
          goal: '让二道截留物中只有胶粒。粒子图标表示种类，不代表数量。',
          controls: [
            knob(
              '头道孔径',
              first.map((x) => x + ' nm'),
              2
            ),
            knob(
              '二道孔径',
              second.map((x) => x + ' nm'),
              2
            ),
          ],
          picture: filters,
          meters: (v) => [['二道截留', fractionName(fractions(v)[1])]],
          check: (v) => {
            const [a, b, c] = fractions(v)
            if (a.includes(1)) return '胶粒在头一道就留下了，检查头道孔径。'
            if (c.includes(1)) return '最终滤液中有胶粒。找一张能在第二道拦住它的膜。'
            if (b.includes(2)) return '第二道混进了砂粒。能否提早截住砂粒？'
            if (b.includes(0)) return '小离子也留在第二道。孔径比它还小吗？'
            return true
          },
          hints: [
            '沿箭头追踪胶粒。它必须先通过头道膜。',
            '砂粒比胶粒大，可以在第一道就拦住。',
            '第二道要放走小离子而留下胶粒。孔径应落在哪两个数之间？',
          ],
          pass: '只看第二道，砂粒也比膜孔大。它没有混进回收物，是因为第一道已经将它除去。每一步都要先查进料。',
          submit: '验收胶粒',
        }
      ),
      discover: scene(
        '光束为什么在右杯中显形',
        '取两份液体，一份是食盐水，另一份是除去粗颗粒后的硅溶胶。暗处用同样的光束照射，从侧面观察。',
        (_, done) => beam(done),
        choice(
          '从侧面看，右杯出现明亮的光路。哪种解释符合现象？',
          ['胶粒把一部分光散射到眼睛里', '胶粒吸尽了沿途的光', '只有右杯中的水会发光'],
          [
            '通常把胶体中这种明显的光路称为丁达尔效应。',
            '如果入射光全部被吸收，就不会有这束光散射到眼睛里。',
            '两杯都有水，区别在于分散在水里的粒子。',
          ],
          [
            '先比较两杯的照明和观察方向。',
            '若光只沿原方向前进，侧面的眼睛能接收到它吗？',
            '粒子可以使光偏离原来的方向，向四周传播。',
          ],
          '典型胶体的光散射比普通溶液明显。浑浊的悬浊液也能强烈散射光，遇到未知样品还要结合粒径等信息判断。'
        )
      ),
      derive: scene(
        '选对分类依据',
        '先查有哪些物质，再研究分散质粒子有多大。这两个问题各有自己的分类依据。',
        classify,
        choice(
          raw`三个样品都只含氧元素。哪一个含有两种物质？`,
          ['氧气与臭氧共存的样品', '纯氧气，因为每个分子有两个原子', '纯臭氧，因为它也能转化成氧气'],
          [
            '氧气与臭氧是两种不同的单质。',
            '同一个氧分子中的两个氧原子不能算两种物质。',
            '能转化成另一种物质，不等于样品中已有那种物质。',
          ],
          [
            '每个红球代表一个氧原子，连成一组表示一个分子。',
            '数一数，每个盒里有几种不同的分子？',
            raw`$\ce{O2}$ 和 $\ce{O3}$ 的分子组成不同。`,
          ],
          '纯净物只含一种物质。只含一种元素的体系也可能含多种单质，氧气和臭氧就是例子。'
        ),
        choice(
          raw`另有三份水分散系，分散质粒径依次为 $0.5$、$16$、$400\ \mathrm{nm}$。哪一份属于胶体？`,
          ['乙', '甲', '丙'],
          [
            raw`$16\ \mathrm{nm}$ 处在胶体的典型粒径范围。`,
            raw`甲的粒子小于 $1\ \mathrm{nm}$，属于溶液的典型范围。`,
            raw`丙的粒子大于 $100\ \mathrm{nm}$，按本题分类属于浊液。`,
          ],
          [
            '分散质是分散在另一种物质中的物质。这里比较分散质粒子。',
            '从小到大依次是溶液、胶体、浊液的典型粒径。',
            raw`胶体粒子的直径一般在 $1$ 到 $100\ \mathrm{nm}$ 之间。`,
          ],
          '胶体是一类分散系，含分散质和分散剂，属于混合物。一个胶粒可以由很多粒子聚集而成。'
        )
      ),
      guide: scene(
        '给淀粉液除糖',
        '淀粉胶体中含葡萄糖，把样品装入半透膜袋，浸入等体积纯水。每轮等葡萄糖在内外浓度相等后换掉全部外液。忽略体积变化。',
        dialyse,
        choice(
          raw`葡萄糖分子和淀粉胶粒的有效直径分别按 $0.8$、$18\ \mathrm{nm}$ 计。按尺寸筛分，选哪种膜？`,
          [raw`孔径 $4\ \mathrm{nm}$`, raw`孔径 $0.5\ \mathrm{nm}$`, raw`孔径 $30\ \mathrm{nm}$`],
          [
            '小分子能通过，淀粉胶粒留下。',
            '这种膜连葡萄糖也挡住了。',
            '这种膜能让淀粉胶粒通过，会损失淀粉。',
          ],
          [
            '要除掉的是葡萄糖，要保留的是淀粉。',
            '想让葡萄糖出袋，孔就得比它大。',
            '又要拦住淀粉胶粒，孔就得比它小。',
          ],
          '利用半透膜让小分子或离子通过，把胶粒留在袋内，这种分离方法叫渗析。'
        ),
        numeric(
          raw`最初袋内有 $8.0\ \mathrm g$ 葡萄糖。第一轮结束、尚未换水时袋内还剩多少克？`,
          4,
          'g',
          '浓度相等时，内外液体积也相等。检查是否把全部葡萄糖都算到了外液。',
          [
            '第一轮中葡萄糖只发生扩散，没有反应。',
            '袋内外合起来仍有原来那么多葡萄糖。',
            '相同体积、相同浓度意味着内外两份含糖量相等。',
          ],
          raw`等体积平分葡萄糖，袋内剩 $8.0/2=4.0\ \mathrm g$。把外液倒掉，同时就除去了一半葡萄糖。`
        ),
        numeric(
          '换成等体积的新纯水，第二轮结束时袋内还剩多少克葡萄糖？',
          2,
          'g',
          '先确定换水带走了多少葡萄糖。只有袋内留下的那部分参与第二轮分配。',
          [
            '新加的外液不含糖。',
            '新一轮开始时，袋内外的葡萄糖总量等于上一轮袋内剩余量。',
            '两边体积仍相同，新一轮再均分一次。',
          ],
          raw`第二轮袋内剩 $4.0/2=2.0\ \mathrm g$。换水能重新建立浓度差。一直用原来的外液，即使放得再久，也不能达到同样的效果。`
        )
      ),
    }
  }

  {
    const reagents = ['NaCl', 'NaOH'],
      doses = [2, 4, 6, 8]
    const blueSolid = (x, y, w, h) => sediment(x, y, w, h, '#389fda', '#175f99')
    const colour = (n) => ['water', '#b5e8f9', '#8ad4f6', '#5abfeb'][n]
    function amounts([index, j]) {
      const feed = doses[j],
        solid = index ? Math.min(3, feed / 2) : 0
      return { feed, solid, cu: 3 - solid, oh: index ? feed - 2 * solid : 0 }
    }
    function sensor(done) {
      return plate(
        '蔗糖晶体和氯化钾晶体均不导电。' +
          (done ? '加水后氯化钾溶液的导电性比蔗糖溶液强。' : '分别溶于等量水中，比较导电性。'),
        rep(2, (k) => {
          const x = 94 + 172 * k,
            on = done && k
          return (
            panel(x - 33, 15, 66, 35, 'slate') +
            chip(x - 27, 20, 54, 22, ink) +
            rep(4, (j) => r(x - 21 + j * 11, 36 - (j + 1) * 3, 8, (j + 1) * 3, on ? mint : '#4e6e70')) +
            vessel(x, 135, 90, 65, 0.73, 'water', '', false) +
            rep(2, (j) => panel(x - 24 + 40 * j, 46, 8, 69, graphite)) +
            (on ? t(x, 103, 'K⁺', pine) + t(x, 124, 'Cl⁻', brick) : '') +
            t(x, 161, k ? '氯化钾溶液' : '蔗糖溶液', ink)
          )
        }) +
          shelf(27, 136, 333, 6, 'slate') +
          (!done ? note('导电仪尚未开启', 185) : note('指示格越多，导电性越强', 185)),
        199
      )
    }
    function removal(v, done) {
      const { feed, solid, cu, oh } = amounts(v)
      return plate(
        '加入 ' +
          feed +
          ' 份 ' +
          reagents[v[0]] +
          '，溶液中铜离子余 ' +
          cu +
          ' 份，氢氧根离子余 ' +
          oh +
          ' 份，蓝色沉淀 ' +
          solid +
          ' 份。',
        row(65, 24, 106, 'CuSO₄ 溶液', blue, ice) +
          row(180, 24, 100, reagents[v[0]] + ' 溶液', v[0] ? pine : gray, v[0] ? fog : ice) +
          t(298, 24, '静置后', ink) +
          vessel(65, 124, 53, 68, 0.48, '#52b9ef') +
          vessel(180, 124, 53, 68, (0.82 * feed) / 8) +
          vessel(298, 124, 96, 83, 0.88, colour(cu), solid ? blueSolid(4, 80, 88, solid * 10) : '', false) +
          t(122, 99, '+', gray, 22) +
          arrow(216, 93, 242, 93, teal) +
          shelf(15, 125, 345, 7, 'slate') +
          t(65, 151, '3 份', blue) +
          t(180, 151, feed + ' 份') +
          t(298, 151, solid ? '蓝色沉淀' : '没有沉淀', solid ? blue : gray) +
          (done
            ? band(190, '3 份 Cu²⁺ 和 6 份 OH⁻ 结合', true)
            : t(54, 182, 'Cu²⁺ 余', ink) +
              counter(93, 170, cu, 3, 'azure') +
              t(202, 182, 'OH⁻ 余', ink) +
              counter(238, 170, oh, 2, 'jade') +
              note('每小格代表一份离子', 208)),
        done ? 206 : 220
      )
    }
    function compare(done) {
      return plate(
        '同样的硫酸铜溶液中分别加入氢氧化钠、氢氧化钾、氯化钾溶液。前两管产生蓝色沉淀，第三管没有沉淀。' +
          (done ? '前两管都加入了氢氧根离子。' : ''),
        rep(3, (k) => {
          const x = 65 + 115 * k
          return (
            t(x, 25, '加 ' + ['NaOH', 'KOH', 'KCl'][k]) +
            tube(
              x,
              131,
              k < 2 ? 'water' : 'cu',
              86,
              42,
              0.72,
              k < 2
                ? p('M-18 -22q1 18 18 19q17 -1 18 -19', 'none', 0, '#449bd4') + blueSolid(-18, -19, 36, 18)
                : ''
            ) +
            row(x, 158, 96, k < 2 ? '蓝色沉淀' : '无沉淀', k < 2 ? blue : gray, k < 2 ? ice : white) +
            t(x, 185, done ? ['Na⁺、OH⁻', 'K⁺、OH⁻', 'K⁺、Cl⁻'][k] : '', done && k < 2 ? pine : gray)
          )
        }) + (done ? '' : note('三管所加溶液的浓度和体积相同', 186)),
        200
      )
    }
    function cancel(i, done) {
      let info =
        i === 0
          ? ['溶液中的主要离子', done ? 'Cu²⁺ 和 SO₄²⁻' : 'CuSO₄ → ？', done ? '2K⁺ 和 2OH⁻' : '2KOH → ？']
          : i === 1
            ? [
                '反应前的离子和产物的存在形式',
                'Cu²⁺  +  SO₄²⁻  +  2K⁺  +  2OH⁻',
                done ? 'Cu(OH)₂↓  +  SO₄²⁻  +  2K⁺' : '蓝色沉淀  +  K₂SO₄ 溶液',
              ]
            : [
                '上下对应，查找反应前后均未变的离子',
                'Cu²⁺  +  SO₄²⁻  +  2K⁺  +  2OH⁻',
                'Cu(OH)₂↓  +  SO₄²⁻  +  2K⁺',
              ]
      return plate(
        info.join('。') + (done && i === 2 ? '。净反应生成氢氧化铜沉淀。' : ''),
        band(25, info[0]) +
          row(180, 69, 290, info[1], blue, white, 16) +
          (i ? arrow(180, 84, 180, 106, gray) : t(180, 102, '+', edge, 18)) +
          row(180, 129, 290, info[2], ink, white, 16) +
          (done && i === 2
            ? row(180, 172, 332, 'Cu²⁺ + 2OH⁻ → Cu(OH)₂↓', pine, fog, 16)
            : note(['取一份硫酸铜、两份氢氧化钾', '沉淀与溶液要分别判断', '相同离子两边各消去等量'][i], 171)),
        189
      )
    }
    function oxide(i, done) {
      const n = i + Number(done)
      return plate(
        '2 份黑色氧化铜与含 6 份硝酸的稀溶液反应，得到蓝色溶液。' +
          (n ? '氧化铜保留化学式。' : '') +
          (n >= 2 ? '耗去 4 份氢离子。' : '') +
          (n === 3 ? '余 2 份氢离子，2 份铜离子，6 份硝酸根离子。' : ''),
        vessel(93, 107, 96, 66, 0.8, 'water', sediment(6, 64, 84, 17, '#354349', '#0d1c25')) +
          arrow(159, 71, 201, 71) +
          vessel(267, 107, 96, 66, 0.8, 'cu') +
          t(93, 26, '混合之初') +
          t(267, 26, '充分反应后') +
          ledger(16, 121, 158, [
            ['CuO', '2 份'],
            ['HNO₃', '6 份'],
          ]) +
          ledger(186, 121, 158, [
            ['Cu²⁺', n >= 2 ? '2 份' : '？'],
            ['H⁺', n >= 2 ? '2 份' : '？'],
            ['NO₃⁻', n === 3 ? '6 份' : '？'],
          ]) +
          t(95, 200, n ? '固体保留化学式' : '黑色固体', n ? pine : gray),
        216
      )
    }
    islandMissions['C01-2'] = {
      title: '蓝晶沉降池',
      crew: 'tower',
      brief: '让铜离子沉淀，同时避免多加碱',
      intro: '检修站送来的蓝色废液里有硫酸铜。先在模拟池里找出哪些离子能带走铜，再把投料量调到恰好够用。',
      observe: scene(
        '水让哪些粒子动了起来',
        '蔗糖晶体与氯化钾晶体都几乎不导电。把它们分别溶于水，配成同温、同浓度的稀溶液。',
        (_, done) => sensor(done),
        choice(
          '接通导电仪，预计哪杯的导电性更强？',
          ['氯化钾溶液', '蔗糖溶液', '两杯都像原来的晶体一样几乎不导电'],
          [
            raw`氯化钾入水后，$\ce{K+}$ 和 $\ce{Cl-}$ 能自由移动。`,
            '蔗糖在水中以中性分子为主，不能大量提供自由移动的离子。',
            '晶体中的粒子受束缚，溶解后粒子的运动状态可能改变。',
          ],
          [
            '想一想，电流需要什么样的粒子定向移动？',
            '蔗糖溶于水后主要还是蔗糖分子，氯化钾在水中电离。',
            '氯化钾晶体中原本就有离子，溶解后它们可以自由移动。',
          ],
          '电解质是在水溶液中或熔融状态下能因自身电离而导电的化合物。固态氯化钾虽不导电，仍是电解质。铜靠电子导电，又是单质，不能归入电解质。'
        )
      ),
      operate: bench(
        '找出恰够用的投料量',
        '池中有 3 份硫酸铜。各溶液中每份表示相同数目的化学式单位。补水使各次混合后的总体积相等，按沉淀完全计算，忽略水的电离。',
        {
          goal: '让铜离子全部转入沉淀，且滤液中没有多余的氢氧根离子。',
          controls: [
            knob('加入的溶液', [raw`$\ce{NaCl}$`, raw`$\ce{NaOH}$`]),
            knob(
              '投料量',
              doses.map((x) => x + ' 份')
            ),
          ],
          picture: removal,
          meters: (v) => {
            const { solid, cu, oh } = amounts(v)
            return [
              ['沉淀', solid + ' 份'],
              [raw`剩余 $\ce{Cu^2+}$`, cu + ' 份'],
              [raw`剩余 $\ce{OH-}$`, oh + ' 份'],
            ]
          },
          check: (v) => {
            const { solid, cu, oh } = amounts(v)
            return !solid
              ? '没有出现沉淀。固定投料量，换一种阴离子再比较。'
              : cu
                ? '有蓝色沉淀，但上层液体仍显蓝色。铜离子还有剩余。'
                : oh
                  ? '铜离子已沉淀完全。再多加的碱去哪儿了？'
                  : true
          },
          hints: [
            '固定份数，只替换加入的溶液，观察何时出现沉淀。',
            '比较加入 2 份和 4 份时，铜离子各减少了多少份。',
            '每份铜离子带两个单位正电荷，每份氢氧根离子带一个单位负电荷。沉淀整体不带电。',
          ],
          pass: raw`每份 $\ce{Cu^2+}$ 恰好结合两份 $\ce{OH-}$，生成一份 $\ce{Cu(OH)2}$。蓝色沉淀增多，溶液中的铜离子相应减少。`,
          submit: '核对投料',
        }
      ),
      discover: scene(
        '换掉钠离子再试',
        '同一硫酸铜溶液分成三等份，分别加入等体积、等浓度的三种稀溶液。前两管加入的碱恰好使铜离子完全沉淀。',
        (_, done) => compare(done),
        choice(
          '三组现象支持哪种判断？',
          [
            raw`形成蓝色沉淀和加入的 $\ce{OH-}$ 有关`,
            raw`必须加入 $\ce{Na+}$ 才能生成蓝色沉淀`,
            raw`只要有 $\ce{K+}$ 就能生成蓝色沉淀`,
          ],
          [
            '前两管中加入的阳离子不同，但都有氢氧根离子。',
            '第二管未加钠盐，仍有相同的蓝色沉淀。',
            '第三管也有钾离子，却没有产生沉淀。',
          ],
          [
            '先比较前两管，哪种离子被替换了？',
            '第二管和第三管都有钾离子，区别在哪里？',
            '找前两管中都加入、第三管却没有加入的离子。',
          ],
          raw`作对照时，一组换阳离子，另一组换阴离子。再结合沉淀的成分 $\ce{Cu(OH)2}$，可以定位发生反应的微粒。`
        )
      ),
      derive: scene(
        '从实际粒子写到净反应',
        '硫酸铜溶液与氢氧化钾溶液恰好反应，产生氢氧化铜沉淀，滤液中有硫酸钾。',
        cancel,
        choice(
          raw`两份 $\ce{KOH}$ 在水中完全电离，得到什么？`,
          [
            raw`两份 $\ce{K+}$ 和两份 $\ce{OH-}$`,
            raw`两份 $\ce{K+}$ 和一份 $\ce{OH-}$`,
            raw`两份 $\ce{K+}$、两份 $\ce{O^2-}$ 和两份 $\ce{H+}$`,
          ],
          [
            '氢氧根作为一个整体，和钾离子的数量相等。',
            '正负电荷总数不等了。式子前面的 2 要乘到每一种离子上。',
            '强碱在水中电离出氢氧根离子，不能继续把氢氧根拆成氧离子和氢离子。',
          ],
          [
            '看一个化学式单位含几个钾离子和几个氢氧根离子。',
            '氢氧根是带一个单位负电荷的原子团。',
            '两份氢氧化钾的总电荷为零。把两边的电荷也核对一遍。',
          ],
          raw`$\ce{KOH -> K+ + OH-}$。系数扩大几倍，得到的每种离子数都扩大几倍。硫酸铜也完全电离为 $\ce{Cu^2+}$ 和 $\ce{SO4^2-}$。`
        ),
        choice(
          '列出生成物时，怎样表示沉淀和滤液中的溶质？',
          [raw`保留 $\ce{Cu(OH)2}$，把 $\ce{K2SO4}$ 拆成离子`, '两者都保留化学式', '两者都拆成离子'],
          [
            '难溶沉淀用化学式，易溶的强电解质在稀溶液中拆写。',
            '滤液中的硫酸钾已经电离，未以完整的硫酸钾分子存在。',
            '如果再把沉淀拆成游离离子，就看不出离子已离开溶液。',
          ],
          [
            '先分清生成物各在什么地方。',
            '一个作为固体留在滤纸上，另一个溶于水。',
            '对稀水溶液，只把易溶强电解质拆写为离子。',
          ],
          '判断是否拆写，既看物质的性质，也看所在状态。气体、水和醋酸等弱电解质通常保留化学式。'
        ),
        choice(
          '约去反应前后未改变的离子，留下哪条方程式？',
          [
            raw`$\ce{Cu^2+ + 2OH- -> Cu(OH)2 v}$`,
            raw`$\ce{Cu^2+ + OH- -> Cu(OH)2 v}$`,
            raw`$\ce{2K+ + SO4^2- -> K2SO4}$`,
          ],
          [
            '铜、氧、氢原子数守恒，两边的总电荷均为零。',
            '左边少了一个氢氧根，氢、氧原子数和总电荷都不守恒。',
            '钾离子和硫酸根离子都留在溶液中，反应前后数量没有改变。',
          ],
          [
            '在上下两行找出相同的离子。',
            '相同粒子两边各约去相等的数量。',
            '保留进入沉淀的离子，再检查原子个数和电荷总数。',
          ],
          raw`$\ce{K+}$ 和 $\ce{SO4^2-}$ 是旁观离子。约去它们后，方程式既能表示这次反应，也能表示其他可溶性铜盐与强碱溶液间的同类反应。`
        )
      ),
      guide: scene(
        '铜的另一条去路',
        '现用稀硝酸处理氧化铜。2 份黑色氧化铜与含 6 份硝酸的溶液充分反应，固体全部溶解，生成硝酸铜和水。每份对应相同数目的微粒或化学式单位。',
        oxide,
        choice(
          '写离子方程式时，反应物应怎样处理？',
          ['氧化铜保留化学式，硝酸拆成离子', '氧化铜和硝酸都拆成离子', '两者都保留化学式'],
          [
            '氧化铜是难溶固体，硝酸在稀溶液中完全电离。',
            '把氧化铜拆成离子，会误以为反应前溶液中已有大量铜离子。',
            '硝酸为强酸，要按溶液中的离子形式表示。',
          ],
          [
            '先看黑色物质所处的状态。',
            '稀硝酸里主要是哪种含氢的阳离子？',
            '对照强酸与难溶氧化物在水中的实际存在形式。',
          ],
          raw`氧化铜写作 $\ce{CuO}$，每份硝酸提供一份 $\ce{H+}$ 和一份 $\ce{NO3-}$。`
        ),
        numeric(
          '反应完全后，溶液中还剩多少份氢离子？',
          2,
          '份',
          '氧化铜中的氧最终进入水。核对一个氧原子需要结合几个氢离子，再区分消耗量和剩余量。',
          [
            '每个氧化铜的化学式单位含一个氧原子。',
            '一个氧原子进入一个水分子，需要两个氢原子。',
            '用起始氢离子份数减去两份氧化铜消耗的氢离子份数。',
          ],
          raw`$\ce{CuO + 2H+ -> Cu^2+ + H2O}$。氢离子剩下 $6-2\times 2=2$ 份。`
        ),
        numeric(
          '最后溶液中有多少份硝酸根离子？',
          6,
          '份',
          '不要只计算剩余硝酸或新生成的硝酸铜。追踪最初的所有硝酸根离子。',
          [
            '净离子方程式里有硝酸根离子吗？',
            '没有含氮气体或含氮沉淀生成。',
            '也可以核算溶液中铜离子和氢离子所带的正电荷总数。',
          ],
          raw`硝酸根是旁观离子，仍有 6 份。核对电荷，2 份 $\ce{Cu^2+}$ 和 2 份 $\ce{H+}$ 共有 $2\times2+2=6$ 份单位正电荷。阳离子本身却只有 4 份。`
        )
      ),
    }
  }

  {
    const pre = ['不酸化', '稀盐酸', '稀硝酸'],
      test = ['Ba(NO₃)₂', 'AgNO₃']
    function precipitate([a, b], withChloride) {
      const carbonate = a === 0
      const chloride = withChloride || a === 1
      const solids = []
      if (b && chloride) solids.push('AgCl')
      if (carbonate) solids.push(b ? 'Ag₂CO₃' : 'BaCO₃')
      return solids
    }
    function sampleTube(x, y, n, solids) {
      const pale = solids.includes('Ag₂CO₃'),
        mixed = solids.length > 1
      return tube(
        x,
        y,
        'water',
        n,
        36,
        0.69,
        !solids.length
          ? ''
          : p('M-16 -24V-18a16 16 0 0 0 32 0v-6Z', 'none', 0, pale ? '#f4e6ad' : white) +
              sediment(-16, -19, 32, 15, mixed ? '#fff9d7' : pale ? '#f5e4a0' : white, '#b9b7a3') +
              rep(9, (i) =>
                r(-9 + ((i * 7) % 20), -27 - ((i * 13) % 16), 3, 3, pale && i % 2 ? '#f2ce80' : white)
              )
      )
    }
    function blank(v, done) {
      const [a, b] = v
      const states = [0, 1].map((k) => precipitate(v, k))
      return plate(
        pre[a] +
          '，再加 ' +
          test[b] +
          ' 溶液。甲' +
          (states[0].length ? '变浑浊' : '仍澄清') +
          '，乙' +
          (states[1].length ? '变浑浊' : '仍澄清') +
          (done ? '。乙中有氯化银沉淀。' : ''),
        t(67, 25, '标准液') +
          (a ? stamp(137, 20, a === 1 ? 'azure' : 'iris') : '') +
          t(178, 25, pre[a]) +
          t(292, 25, '加 ' + test[b]) +
          rep(2, (i) => {
            const y = 98 + i * 80,
              cloudy = states[i].length > 0
            return (
              row(65, y - 24, 107, i ? '乙 · 有 Cl⁻' : '甲 · 无 Cl⁻', i ? blue : edge, i ? ice : white) +
              arrow(122, y - 29, 144, y - 29, gray) +
              tube(178, y, 'water', 59, 31, 0.73, a ? bubbles(-2, -9, 6, sea, 5) : '') +
              arrow(206, y - 29, 231, y - 29, teal) +
              sampleTube(261, y, 62, states[i]) +
              panel(289, y - 45, 58, 30, steel) +
              chip(293, y - 41, 50, 22, ink) +
              t(318, y - 25, cloudy ? '浑浊' : '澄清', cloudy ? sun : mint, 14)
            )
          }) +
          shelf(133, 179, 349, 7, 'slate') +
          (done
            ? band(211, '用稀硝酸排除干扰，再用 Ag⁺ 检验 Cl⁻', true)
            : note(a ? '待气泡消失后加入检验试剂' : '两份标准液都含碳酸钠', 211)),
        225
      )
    }
    function sources(done, water) {
      const captions = water ? ['蒸馏水', '加稀盐酸', '加 AgNO₃'] : ['未知水样', '加 AgNO₃', '白色沉淀']
      return plate(
        captions.join('，') +
          (water ? '，出现白色沉淀。' : '。') +
          (done ? (water ? '引入的氯离子来自盐酸。' : '沉淀的成分需要进一步确认。') : ''),
        rep(3, (k) => {
          const x = 65 + 114 * k
          return (
            t(x, 25, captions[k]) +
            (k === 2
              ? sampleTube(x, 127, 77, ['AgCl'])
              : k === 1 && !water
                ? conical(x, 126, 'water', 1.02, '')
                : tube(x, 127, 'water', 77, 36, 0.69, done && water && k ? t(0, -25, 'Cl⁻', blue) : '')) +
            (k < 2
              ? k === 0 && !water
                ? t(x + 57, 94, '+', gray, 21)
                : arrow(x + 37, 88, x + 75, 88, teal)
              : '')
          )
        }) +
          shelf(19, 128, 341, 7, 'slate') +
          band(
            161,
            done
              ? water
                ? '盐酸带入的 Cl⁻ 也会与 Ag⁺ 反应'
                : '白色沉淀能否唯一对应 AgCl？'
              : water
                ? '蒸馏水未检出 Cl⁻'
                : '水样成分未知',
            done
          ),
        180
      )
    }
    function trials(i, done) {
      const hidden = ['无色', '强酸性', '酸性且含有 NO₃⁻'][i]
      const suspect = ['Cu²⁺', 'HCO₃⁻', 'Fe²⁺'][i]
      const clue = ['水合铜离子使溶液显蓝色', '生成 CO₂ 和 H₂O', 'Fe²⁺ 被氧化为 Fe³⁺'][i]
      return plate(
        '条件为' + hidden + '，考查离子 ' + suspect + (done ? '。' + clue : ''),
        band(27, '条件　' + hidden) +
          row(77, 93, 105, suspect, ink, ice, 18) +
          t(155, 94, '+', gray, 19) +
          row(232, 93, 108, ['水', '大量 H⁺', 'H⁺、NO₃⁻'][i], ink, white, 16) +
          tube(
            321,
            127,
            done ? ['cu', 'water', 'ferric'][i] : 'water',
            76,
            32,
            0.74,
            done && i === 1 ? bubbles(0, -10, 8) : ''
          ) +
          (done ? band(158, clue, true) : note('这种条件下能大量存在吗？', 158)),
        176
      )
    }
    function assays(i, done) {
      const n = i + Number(done)
      return plate(
        '分别取等量水样，甲加足量氢氧化钠得 3 份白色沉淀，乙先用稀硝酸酸化后加足量硝酸银得 2 份白色沉淀。' +
          (n ? '甲的沉淀为氢氧化镁。' : '') +
          (n >= 2 ? '乙检出 2 份氯离子。' : '') +
          (n >= 3 ? '至少有 4 份硝酸根。' : ''),
        row(93, 23, 162, '甲 · 加 NaOH', edge, ice) +
          row(267, 23, 170, '乙 · 酸化后加 AgNO₃', edge, ice) +
          sampleTube(93, 112, 69, ['Mg(OH)₂']) +
          sampleTube(267, 112, 69, ['AgCl']) +
          split(180, 43, 89) +
          t(93, 136, n ? 'Mg(OH)₂  3 份' : '白色沉淀 3 份', n ? pine : gray) +
          t(267, 136, n >= 2 ? 'AgCl  2 份' : '白色沉淀 2 份', n >= 2 ? pine : gray) +
          (i === 2
            ? ledger(
                17,
                149,
                326,
                [
                  ['镁离子的正电荷', '6 份'],
                  ['氯离子的负电荷', '2 份'],
                  ['硝酸根的负电荷', done ? '至少 4 份' : '？'],
                ],
                done ? 2 : -1
              )
            : band(171, '候选离子　Mg²⁺、K⁺、Cl⁻、NO₃⁻')),
        i === 2 ? 241 : 189
      )
    }
    islandMissions['C01-3'] = {
      title: '海隧水样室',
      crew: 'tower',
      brief: '校准氯离子探头，排除水样中的干扰',
      intro: '海底隧道的浊度探头一见沉淀就报海水渗漏。山泉里的碳酸盐也会让它误报，需要给检验加一道预处理。',
      observe: scene(
        '一个现象够不够',
        '未知水样中加入硝酸银溶液，出现白色沉淀。尚未查明水样里可能有哪些离子。',
        (_, done) => sources(done, false),
        choice(
          '仅凭这一现象，能断定原样含氯离子吗？',
          [
            '不能，还可能有其他阴离子产生白色沉淀',
            '可以，银盐中只有氯化银难溶',
            '可以，硝酸银溶液本身不含氯离子',
          ],
          [
            '例如硫酸根浓度较高时，也可能析出白色的硫酸银。',
            '硝酸银可溶于水，但还有多种银盐难溶或微溶。',
            '试剂不带入氯离子，只排除了一种可能的干扰。还要查其他离子。',
          ],
          [
            '检验要能把目标离子和其他可能的粒子区别开。',
            '若另一种离子也能造成同样的现象，结论还唯一吗？',
            '硫酸银是白色的微溶盐，在一定浓度下也会析出。',
          ],
          '先列出可能产生同一现象的物质，再选试剂排除它们。题目给出了候选范围时，结论也只在这个范围内成立。'
        )
      ),
      operate: bench(
        '让探头只报一次警',
        '甲含碳酸钠，乙含相同浓度的碳酸钠和少量氯化钠。稀酸均可将碳酸根完全除去。检验剂足量，相关沉淀均可检出，忽略配位。',
        {
          goal: '甲、乙用同一流程处理。探头只分浑浊和澄清，要让甲保持澄清，乙变浑浊。',
          controls: [
            knob('预处理', pre),
            knob('再加检验剂', [raw`$\ce{Ba(NO3)2}$ 溶液`, raw`$\ce{AgNO3}$ 溶液`]),
          ],
          picture: blank,
          meters: (v) => [0, 1].map((k) => [['甲', '乙'][k], precipitate(v, k).length ? '浑浊' : '澄清']),
          check: ([a, b]) =>
            !a
              ? '甲中也有碳酸根，和所加试剂能形成沉淀。怎样先除去它？'
              : !b
                ? '碳酸根已经除去。氯化钡在水中能形成沉淀吗？'
                : a === 1
                  ? '甲本来没有氯离子，却也出现了沉淀。检查刚加的酸。'
                  : true,
          hints: [
            '不加酸时，找出甲、乙共有的阴离子。',
            '碳酸根遇足量酸可转化为气体和水。检查酸会不会带入待检离子。',
            '氯化钡易溶，氯化银难溶。要选择能检出两份标液唯一区别的阳离子。',
          ],
          pass: '先用稀硝酸消除碳酸根干扰。再加硝酸银，只有乙出现氯化银沉淀。对其他来源的水样，还得重新检查可能的干扰离子。',
          submit: '检测误报',
        }
      ),
      discover: scene(
        '用空白试验找出干扰',
        '把蒸馏水按一套旧流程处理。先加入少量稀盐酸，再滴加硝酸银溶液，蒸馏水竟也产生了白色沉淀。',
        (_, done) => sources(done, true),
        choice(
          '已确认蒸馏水中没有可检出的氯离子。这里的沉淀是怎么来的？',
          [
            '盐酸带入的氯离子与银离子反应',
            '蒸馏水在酸性条件下生成了氯离子',
            '硝酸根在酸性条件下变成了氯离子',
          ],
          [
            raw`稀盐酸中原本就有 $\ce{Cl-}$。`,
            '水中没有氯元素，不能凭空产生氯离子。',
            '氮、氧元素不会通过化学反应变成氯元素。',
          ],
          [
            '空白试验把未知水样换成了蒸馏水，其他步骤完全相同。',
            '一一列出所加两种试剂电离出的离子。',
            '从元素组成追踪，哪种试剂含氯元素？',
          ],
          '空白试验也呈阳性，说明试剂或操作本身就能导致这种现象。不能直接据此判断原样是否含氯离子。'
        )
      ),
      derive: scene(
        '把题目条件写进离子清单',
        '大量共存要求各种离子在指定条件下都能保持较高浓度。只检查离子之间有没有沉淀反应，还会漏掉哪些条件？',
        trials,
        choice(
          '未加能与铜离子配位的其他试剂。哪项观察能直接排除大量水合铜离子？',
          ['无色', '透明', '无沉淀'],
          [
            '大量水合铜离子通常使溶液显蓝色。',
            '透明说明能透过光，蓝色的溶液也可透明。',
            '可溶性铜盐溶于水时可以没有沉淀。',
          ],
          [
            '把“光能通过”和“透过的光没有明显颜色”分开。',
            '想一想硫酸铜溶液的颜色。',
            '能排除大量有色离子的，是对颜色的限制。',
          ],
          '先筛掉与题目外观不符的离子，再判断化学反应。没有观察到颜色，不能排除极少量的有色离子。'
        ),
        choice(
          raw`强酸性水溶液中，为什么不能大量存在 $\ce{HCO3-}$？`,
          [
            '它会与氢离子反应生成二氧化碳和水',
            '它会与氢离子结合为难溶盐',
            '它与氢离子所带电荷符号相反，所以不能共存',
          ],
          [
            '酸性条件下，碳酸氢根转化为碳酸，进而生成二氧化碳和水。',
            '此处不生成难溶盐。检查生成物是否含金属离子。',
            '盐酸中氢离子和氯离子就能大量共存，电荷相反不等于一定反应。',
          ],
          [
            '把强酸性翻译成一种离子。',
            raw`$\ce{HCO3-}$ 能与 $\ce{H+}$ 结合成什么酸？`,
            '碳酸不稳定，容易分解为气体和水。',
          ],
          raw`$\ce{HCO3- + H+ -> CO2 ^ + H2O}$。类似地，强碱性溶液中的 $\ce{OH-}$ 会使 $\ce{NH4+}$ 大量转化为弱电解质 $\ce{NH3.H2O}$。`
        ),
        choice(
          raw`强酸性溶液含大量 $\ce{NO3-}$。即使没有沉淀，为什么也不能再大量保留 $\ce{Fe^2+}$？`,
          ['酸性条件下硝酸根能氧化亚铁离子', '硝酸亚铁是难溶盐', '亚铁离子遇到氢离子必定放出氢气'],
          [
            '亚铁离子被氧化成铁离子，浓度显著降低。',
            '硝酸盐通常可溶。问题出在酸性条件下的氧化性。',
            '铁单质与非氧化性强酸可放出氢气，亚铁离子不能照搬这个反应。',
          ],
          [
            '除了沉淀、气体和弱电解质，再查有没有电子转移。',
            '把硝酸根、氢离子放在一起看，相当于提供了硝酸的反应条件。',
            raw`比较 $\ce{Fe^2+}$ 和 $\ce{Fe^3+}$，前者能再失去一个电子。`,
          ],
          '酸性条件与氧化还原反应要合起来考虑。改变溶液酸碱性，原本能大量共存的一组离子可能就会反应。'
        )
      ),
      guide: scene(
        '用两份样品还原成分',
        raw`原溶质只可能提供 $\ce{Mg^2+}$、$\ce{K+}$、$\ce{Cl-}$、$\ce{NO3-}$。取等体积水样分装在甲、乙两管，均按完全沉淀计算。下文用“份”表示相同数目的微粒或化学式单位。`,
        assays,
        choice(
          '甲加足量氢氧化钠，出现 3 份白色沉淀。甲原来一定含有哪种阳离子？',
          [raw`$\ce{Mg^2+}$`, raw`$\ce{K+}$`, raw`$\ce{Na+}$`],
          [
            '镁离子可形成氢氧化镁沉淀。',
            '氢氧化钾可溶，不能用该现象确认钾离子。',
            '钠离子由试剂引入，不在原水样候选范围内。',
          ],
          [
            '只在题目给出的阳离子范围内判断。',
            '列出它们和氢氧根可能组成的化合物。',
            '钾盐和氢氧化钾可溶，氢氧化镁难溶。',
          ],
          raw`$\ce{Mg^2+ + 2OH- -> Mg(OH)2 v}$。因此每管水样原有 3 份镁离子。`
        ),
        numeric(
          '乙先用稀硝酸酸化，再加足量硝酸银，得到 2 份白色沉淀。每管水样原有多少份氯离子？',
          2,
          '份',
          '检查试剂是否带入氯离子，再按氯化银的组成数氯离子。',
          ['乙与甲是分开取的。', '乙中加入的两种试剂都不含氯元素。', '每份氯化银对应一份氯离子。'],
          raw`$\ce{Ag+ + Cl- -> AgCl v}$。原有 2 份氯离子。把两管等体积水样的数据合用时，不要再把数值相加或减半。`
        ),
        numeric(
          '不另加试剂。每管原水样至少还含多少份硝酸根离子？',
          4,
          '份',
          '一个镁离子带两个单位正电荷。先求负电荷需要补足多少，再考虑钾离子是否一定存在。',
          [
            '任何一份溶液中正负电荷总数都相等。',
            '若没有钾离子，所需负电荷最少。',
            '3 份镁离子提供 6 份单位正电荷。氯离子只补了其中 2 份。',
          ],
          raw`设钾离子有 $x$ 份，则硝酸根离子有 $2\times 3+x-2=4+x$ 份。$x$ 可为零，所以至少有 4 份。这个结论来自电中性，与检验剂引入的硝酸根无关。`
        )
      ),
    }
  }

  {
    // All uncovered windows start with the same copper content and etch
    // uniformly in this model. Traces outside these windows are protected.
    function board(x, y, opened, frac, show) {
      const mask = '#194147',
        trace = '#308977'
      return (
        chip(x, y, 150, 143, ink, 6) +
        chip(x + 3, y + 3, 144, 137, '#21675e', 4) +
        rep(4, (j) => {
          const cy = y + 22 + 33 * j
          const exposed = j < opened,
            gap = exposed && frac === 1
          return (
            r(x + 13, cy - 8, 124, 16, mask) +
            rep(2, (k) => {
              const cx = x + 22 + 106 * k
              return (
                panel(cx - 11, cy - 11, 22, 22, gold) +
                stamp(cx, cy, 'slate') +
                r(k ? x + 97 : x + 33, cy - 3, 20, 6, trace)
              )
            }) +
            r(x + 52, cy - 10, 46, 20, exposed ? '#99d5cb' : trace) +
            r(x + 54, cy - 8, 42, 16, mask) +
            (gap
              ? ''
              : r(x + 53, cy - 4, 44, 8, exposed ? '#e8975c' : '#9be497') +
                r(x + 53, cy - 4, 44, 2, exposed ? '#ffe0a1' : '#d5ffcf')) +
            (exposed && frac > 0 && !gap ? tint(frac * 0.55, r(x + 53, cy - 4, 44, 8, ivory)) : '') +
            (show ? label(x + 75, cy + 5, gap ? '断开' : '保留', gap ? brick : pine, 13) : '')
          )
        })
      )
    }
    const windowCount = [1, 2, 3, 4],
      feed = [2, 4, 6, 8]
    function etch([j, k]) {
      const n = windowCount[j],
        supply = feed[k],
        m = Math.min(2 * n, supply)
      return { n, supply, used: m, left: supply - m, cut: m === n * 2 ? n : 0, frac: m / (2 * n) }
    }
    function etchView(v, done) {
      const { n, supply, left, used, cut, frac } = etch(v)
      return plate(
        '从上到下露出 ' +
          n +
          ' 处，给出 ' +
          supply +
          ' 份三价铁离子。' +
          (cut ? '切断 ' + cut + ' 处。' : '露出的铜都变薄，仍相连。') +
          '尚余 ' +
          left +
          ' 份三价铁离子。' +
          (done ? '第四条线路完好。' : ''),
        t(90, 23, '铜桥俯视图') +
          board(15, 35, n, frac, done) +
          t(261, 23, 'Fe³⁺ 投入量') +
          counter(196, 36, supply, 8, 'ochre', 17) +
          row(263, 80, 166, '各铜桥的剩余厚度', ink, ice) +
          rep(4, (j) => {
            const x = 205 + 34 * j,
              height = j < n ? 30 * (1 - frac) : 30
            return (
              panel(x - 11, 135, 25, 8, 'jade') +
              r(x - 9, 135 - height, 21, height, j < n ? copper[3] : mint) +
              (j < n && height > 0 ? r(x - 9, 135 - height, 21, Math.min(height, 3), copper[1]) : '') +
              t(x + 1, 165, String(j + 1), j < n ? brick : pine)
            )
          }) +
          dash(190, 105, 334, 105, gray, 1, '4 3') +
          (done
            ? band(203, used + ' 份 Fe³⁺ 恰好接受 ' + used + ' 份电子', true)
            : note('橙色为露出的铜，绿色为受保护的铜', 203)),
        220
      )
    }
    function before(done) {
      return plate(
        '铜箔经含三价铁离子的溶液处理，露出的部分消失。检出铜离子和亚铁离子。' + (done ? '铜失去电子。' : ''),
        board(13, 21, 2, 0, false) +
          board(197, 21, 2, 1, false) +
          arrow(167, 91, 193, 91, orange) +
          t(88, 187, done ? 'Cu 失去电子' : 'Cu 与 Fe³⁺') +
          t(272, 187, 'Cu²⁺ 与 Fe²⁺'),
        205
      )
    }
    function trials(done) {
      return plate(
        '三组试验。在足量氯化铁、硫酸铁溶液中铜箔能溶解，在氯化亚铁溶液中铜箔不能溶解。' +
          (done ? '三价铁离子是共同的氧化剂。' : ''),
        rep(3, (j) => {
          const x = 66 + 114 * j
          return (
            t(x, 28, ['FeCl₃', 'Fe₂(SO₄)₃', 'FeCl₂'][j], ink, 16) +
            panel(x - 31, 45, 62, 52, 'jade') +
            (j === 2 ? panel(x - 25, 61, 50, 22, copper) : chip(x - 25, 61, 50, 22, ink)) +
            t(x, 120, j === 2 ? '铜未溶解' : '铜溶解', j === 2 ? edge : blue) +
            row(
              x,
              153,
              92,
              done ? (j === 2 ? 'Fe²⁺' : 'Fe³⁺') : '？',
              j === 2 ? gray : pine,
              done && j !== 2 ? fog : white,
              15
            )
          )
        }) + note('三组均隔绝空气，只考察盐与铜的反应', 182),
        201
      )
    }
    function balance(i, done) {
      const stage = i + Number(done)
      return plate(
        '铜由零价变为正二价，铁由正三价变为正二价。' +
          (stage ? '每个铁离子得到一个电子。' : '') +
          (stage >= 2 ? '一个铜原子失去的两个电子由两个铁离子接受。' : '') +
          (stage === 3 ? '电子转移量等于电子得失任意一侧的总数。' : ''),
        row(61, 34, 86, 'Cu', brick, warm, 17) +
          arrow(125, 30, 235, 30, brick) +
          row(299, 34, 86, 'Cu²⁺', brick, warm, 17) +
          t(181, 58, '失去 2e⁻', brick, 15) +
          rep(stage >= 2 ? 2 : 1, (k) => {
            const y = 99 + 46 * k
            return (
              row(61, y, 86, 'Fe³⁺', pine, fog, 16) +
              arrow(125, y - 4, 235, y - 4, teal) +
              row(299, y, 86, 'Fe²⁺', pine, fog, 16) +
              t(181, y + 19, stage ? '得到 1e⁻' : '得到 ？', pine, 14)
            )
          }) +
          (!stage
            ? note('比较左右电荷之差', 158)
            : stage === 1
              ? note('一个铜原子要配几个铁离子？', 158)
              : band(197, stage === 2 ? '一个铜原子配两个铁离子' : '2e⁻ 转出，2e⁻ 转入，只计一次', true)),
        stage >= 2 ? 217 : 177
      )
    }
    function branches(i, done) {
      const stage = i + Number(done)
      return plate(
        '二氧化氮中的氮分别转入硝酸和一氧化氮。' +
          (stage ? '氮的化合价由正四变为正五、正二。' : '') +
          (stage >= 2 ? '生成硝酸和一氧化氮的数量比为二比一。' : '') +
          (stage === 3 ? '0.24 摩尔二氧化氮转移 0.16 摩尔电子。' : ''),
        row(75, 84, 118, 'NO₂', ink, ice, 18) +
          t(75, 111, stage ? 'N　+4' : 'N　？', ink, 15) +
          arrow(137, 76, 238, 38, brick) +
          arrow(137, 86, 238, 128, teal) +
          row(295, 37, 95, 'HNO₃', brick, warm, 17) +
          row(295, 143, 95, 'NO', pine, fog, 17) +
          t(295, 65, stage ? 'N　+5' : 'N　？', brick, 15) +
          t(295, 171, stage ? 'N　+2' : 'N　？', pine, 15) +
          (stage >= 2 ? t(170, 34, '2 个 N', brick) + t(170, 146, '1 个 N', pine) : '') +
          (stage === 3
            ? band(205, '转移电子　0.24 × 2/3 ＝ 0.16 mol', true)
            : note('只追踪氮原子，氧和氢的化合价不变', 205)),
        221
      )
    }
    islandMissions['C01-4'] = {
      title: '栈桥蚀刻间',
      crew: 'cell',
      brief: '切断三条多余的铜桥，保住第四条信号线',
      intro: '栈桥控制板上多了三条会造成短路的铜桥。要用含铁离子的蚀刻液把它们溶去，最下面的信号线必须完好。',
      observe: scene(
        '铜从电路板上消失了',
        raw`用氯化铁溶液处理铜箔，铜逐渐溶解，检出 $\ce{Cu^2+}$ 和 $\ce{Fe^2+}$。只考虑铜与 $\ce{Fe^3+}$ 的反应。`,
        (_, done) => before(done),
        choice(
          '从电中性的铜原子变成带两个单位正电荷的铜离子，发生了什么？',
          ['每个铜原子失去两个电子', '每个铜原子得到两个电子', '每个铜原子增加了两个质子'],
          [
            '失去负电荷使微粒带正电，铜由零价升至正二价。',
            '电子带负电，得到电子会使所带电荷数减小。',
            '改变质子数会改变元素种类。化学反应不改变原子核。',
          ],
          [
            '铜原子原来不带电，铜离子所带电荷为 +2。',
            '铜元素没有变，原子核的正电荷不变。',
            '少一个电子，净电荷就增加一个单位。',
          ],
          '化合价能帮助追踪反应中的电子转移。元素化合价升高，对应失去电子，发生氧化反应。现在要算有多少粒子能接收这些电子。'
        )
      ),
      operate: bench(
        '在保护膜上开窗',
        raw`从上向下依次露出铜桥，每处含 1 份铜。各处同时均匀溶解，厚度为示意。只考虑 $\ce{Cu -> Cu^2+}$、$\ce{Fe^3+ -> Fe^2+}$，每份代表相同数目的粒子。`,
        {
          goal: '上面三条完全断开，第四条受保护，蚀刻液中三价铁离子恰好用完。',
          controls: [
            knob(
              '露出的铜桥',
              windowCount.map((n) => n + ' 条'),
              1
            ),
            knob(
              raw`投入的 $\ce{Fe^3+}$`,
              feed.map((n) => n + ' 份')
            ),
          ],
          picture: etchView,
          meters: (v) => {
            const { cut, used, left } = etch(v)
            return [
              ['断开', cut + ' 条'],
              [raw`生成 $\ce{Cu^2+}$`, used / 2 + ' 份'],
              [raw`剩余 $\ce{Fe^3+}$`, left + ' 份'],
            ]
          },
          check: (v) => {
            const { n, cut, left } = etch(v)
            if (n < 3) return '还有多余铜桥受到保护。蚀刻液能接触到它吗？'
            if (n > 3) return '第四条信号线也暴露出来了。先让保护膜盖住它。'
            return !cut
              ? '三条桥都变薄了，却还导通。电子接收方够用吗？'
              : left
                ? '切口合格。检查蚀刻液里还有多少三价铁离子没有得电子。'
                : true
          },
          hints: [
            '先确定保护膜上要露出哪几处。',
            '比较每次生成的铜离子份数与反应掉的铁离子份数。',
            '铜从 0 价变为 +2 价。三价铁只降到 +2 价，每个铁离子能接收几个电子？',
          ],
          pass: '一个铜原子给出两个电子，每个三价铁离子只能接收一个。露出 3 份铜就需要 6 份铁离子，第四条线路因受到保护而保留。',
          submit: '检测通断',
        }
      ),
      discover: scene(
        '起作用的是铁还是氯',
        '三片相同的铜箔分别接触足量氯化铁、硫酸铁、氯化亚铁溶液。隔绝空气，只考察图示盐与铜的反应。',
        (_, done) => trials(done),
        choice(
          '结合铜失电子的事实，哪种粒子在前两组中起氧化剂作用？',
          [raw`$\ce{Fe^3+}$`, raw`$\ce{Cl-}$`, raw`$\ce{Cu}$`],
          [
            '两种铁盐共同提供三价铁离子，能接收铜给出的电子。',
            '硫酸铁中没有氯离子，仍能使铜溶解。氯化亚铁含氯离子，却不能。',
            '铜失去电子，使另一种粒子被还原，起还原剂作用。',
          ],
          [
            '找前两组都有、第三组没有的粒子。',
            '铁元素一样，铁离子的化合价相同吗？',
            '氧化剂本身得到电子，化合价降低。',
          ],
          raw`$\ce{Fe^3+}$ 得电子变为 $\ce{Fe^2+}$，自身被还原，能使铜氧化。判断一种盐的用途，要指出其中哪种粒子具有什么性质。`
        )
      ),
      derive: scene(
        '两边的电子要对得上',
        '把铜的变化和铁的变化分开写。图中先列各一个粒子的变化，再根据得失电子数调整比例。',
        balance,
        numeric(
          raw`一个 $\ce{Fe^3+}$ 变成一个 $\ce{Fe^2+}$，需要得到几个电子？`,
          1,
          '个',
          '看变化前后的电荷差。离子仍带正电，并不表示这段变化失去了电子。',
          ['铁元素的化合价从 +3 变为 +2。', '正电荷减少，说明得到了带负电的电子。', '把 +3 与 +2 相减。'],
          raw`$\ce{Fe^3+ + e- -> Fe^2+}$。左边电荷为 $+3-1=+2$，等于右边。`
        ),
        choice(
          '只写变价的粒子，哪条方程式能让电子得失相等？',
          [
            raw`$\ce{Cu + 2Fe^3+ -> Cu^2+ + 2Fe^2+}$`,
            raw`$\ce{Cu + Fe^3+ -> Cu^2+ + Fe^2+}$`,
            raw`$\ce{2Cu + Fe^3+ -> 2Cu^2+ + Fe^2+}$`,
          ],
          [
            '一个铜原子放出的电子正好交给两个铁离子。',
            '原子数相等，电荷却不等。铜失两个电子，一个铁离子只得到一个。',
            '两个铜原子会放出四个电子，只有一个铁离子来接收还不够。',
          ],
          [
            '先取一个铜原子。',
            '一个铜原子失去两个电子。',
            '将铁离子的变化重复若干次，直到电子给出量和接收量相等。',
          ],
          '得失电子守恒决定变价粒子的数量比。配平后再查原子和电荷，左右两边所带总电荷都为 +6。'
        ),
        numeric(
          raw`用 $\mathrm{mol}$ 表示一定数量的粒子，粒子数之比就等于物质的量之比。有 $0.12\ \mathrm{mol}$ 铜完全溶解，转移了多少摩尔电子？`,
          0.24,
          'mol',
          '从铜这一侧计算即可。给出的电子与接收到的电子是同一批。',
          [
            '每个铜原子都从 0 价升至 +2 价。',
            '转移电子量等于变价原子的物质的量乘每个原子的变价数。',
            raw`只列一侧，$n(\ce{e-})=2n(\ce{Cu})$。`,
          ],
          raw`铜失去 $0.12\times2=0.24\ \mathrm{mol}$ 电子，铁离子得到同样多的电子。只数其中一边。`
        )
      ),
      guide: scene(
        '同一种元素走向两个价态',
        raw`在一个反应中，$\ce{NO2}$ 与水反应，只生成硝酸和一氧化氮。氢为 +1 价，氧为 $-2$ 价，无其他反应。`,
        branches,
        choice(
          raw`按 $\ce{NO2}$、$\ce{HNO3}$、$\ce{NO}$ 的顺序，氮元素的化合价分别为多少？`,
          ['$+4$、$+5$、$+2$', '$+2$、$+3$、$+1$', '$+4$、$+6$、$+2$'],
          [
            '三个中性分子中，各元素化合价代数和均为零。',
            '注意氧是负二价，还要乘氧原子个数。',
            '硝酸中除了氮和氧，还有正一价的氢。',
          ],
          [
            '先从不含氢的两个分子入手。',
            '每个中性分子内，所有原子的化合价代数和为零。',
            '设硝酸中氮为 $x$ 价，列出 $1+x+3\\times(-2)=0$。',
          ],
          '氮由 +4 价分别升到 +5 价、降到 +2 价。同一种元素同时发生氧化和还原，称为歧化。'
        ),
        choice(
          raw`生成的 $\ce{HNO3}$ 与 $\ce{NO}$ 的物质的量之比为多少？`,
          ['$2:1$', '$1:2$', '$1:1$'],
          [
            '两个氮原子各失一个电子，另一个氮原子得到两个电子。',
            '这是两条路径中每个原子的变价数之比，还要配平电子。',
            '每个氮原子的变价数不同，分到两条路径的原子不能一样多。',
          ],
          [
            '分别写出每个氮原子升价、降价的幅度。',
            '升价一侧每个氮失一个电子，降价一侧每个氮得两个。',
            raw`设生成量分别为 $x$ 和 $y$，则 $x\times1=y\times2$。`,
          ],
          raw`每 3 个氮原子中有 2 个进入硝酸，1 个进入一氧化氮。再配平氢和氧，得到 $\ce{3NO2 + H2O -> 2HNO3 + NO}$。`
        ),
        numeric(
          raw`若有 $0.24\ \mathrm{mol}$ 的 $\ce{NO2}$ 完全参加上述反应，共转移多少摩尔电子？`,
          0.16,
          'mol',
          '只统计变成某一种产物的氮。先分配原子，再乘每个原子的变价数。',
          [
            '每个二氧化氮分子含一个氮原子。',
            '可只算生成一氧化氮时得到的电子。',
            raw`有 $\frac13$ 的氮进入 $\ce{NO}$，每个氮原子得到两个电子。`,
          ],
          raw`按得到电子的一侧算，$0.24\times\frac13\times2=0.16\ \mathrm{mol}$。按失去电子的一侧算，$0.24\times\frac23\times1$ 也得到同一结果。`
        )
      ),
    }
  }

  // C02 • Sodium, chlorine and measurements
  {
    const carbonate = [0, 2, 4, 6],
      acid = [2, 4, 5, 6, 7, 8]
    const released = (n, h) => Math.max(0, Math.min(6, h - n))
    const x = (h) => 30 + 21 * h,
      y = (q) => 157 - 18 * q
    function gasCurve(n, h, done) {
      const q = released(n, h),
        k = Math.min(n, h)
      return (
        grid(x(0), y(6), 168, 108, 42, 36) +
        arrow(x(0), y(0), x(8) + 12, y(0), ink, 1.5, 7) +
        arrow(x(0), y(0), x(0), y(6) - 16, ink, 1.5, 7) +
        t(18, 20, 'n(CO₂) / mmol', ink, 14, 'start') +
        t(120, 199, 'n(HCl) / mmol') +
        rep(5, (j) => t(x(2 * j), 178, String(2 * j), edge, 13)) +
        rep(3, (j) => t(15, y(2 * j + 2) + 5, String(2 * j + 2), edge, 13)) +
        (done ? dash(x(n), y(0), x(n), y(6), rust) : '') +
        p(
          'M' + x(0) + ' ' + y(0) + 'H' + x(k) + 'L' + x(Math.min(h, n + 6)) + ' ' + y(q) + 'H' + x(h),
          teal,
          3
        ) +
        o(x(h), y(q), 4.5, sun, ink, 1.8)
      )
    }
    function recorder([i, j], done) {
      const n = carbonate[i],
        h = acid[j],
        q = released(n, h)
      return plate(
        '原有碳酸钠 ' +
          n +
          ' 毫摩尔，碳酸氢钠 ' +
          (6 - n) +
          ' 毫摩尔。加盐酸 ' +
          h +
          ' 毫摩尔后，累计放出二氧化碳 ' +
          q +
          ' 毫摩尔。' +
          (h >= 4 ? '加到 4 毫摩尔时已放出 ' + released(n, 4) + ' 毫摩尔。' : ''),
        gasCurve(n, h, done) +
          split(218, 18, 180) +
          t(290, 23, '初始配料') +
          t(290, 51, 'Na₂CO₃', blue) +
          counter(239, 60, n, 6, 'azure', 17) +
          t(290, 97, 'NaHCO₃', pine) +
          counter(239, 107, 6 - n, 6, 'jade', 17) +
          t(290, 150, '已加 HCl', brick) +
          counter(234, 161, h, 8, 'clay', 14) +
          t(290, 198, '每格 1 mmol', edge, 13) +
          (done
            ? band(226, '起初 4 mmol 酸用于把 CO₃²⁻ 转为 HCO₃⁻', true)
            : note('曲线只记录已加入的酸，圆点表示当前值', 226)),
        243
      )
    }
    function test(i, done) {
      const inverse = i > 0
      return plate(
        inverse
          ? '甲将少量酸滴入过量碳酸钠溶液，乙将碳酸钠溶液逐滴加入起初过量的酸中。' +
              (done ? '乙最初出现气泡。' : '')
          : '甲有碳酸钠，乙有碳酸氢钠，分别缓慢加入少量盐酸。' + (done ? '乙先有气泡。' : ''),
        rep(2, (j) => {
          const x = 93 + 174 * j
          return (
            t(x, 24, inverse && j ? '滴入 Na₂CO₃' : '滴入 HCl') +
            panel(x - 9, 34, 18, 16, j && inverse ? 'azure' : 'clay') +
            r(x - 3, 50, 6, 11, edge) +
            dot(x, 70, 3, sea) +
            vessel(
              x,
              154,
              99,
              73,
              0.72,
              'water',
              done && j ? bubbles(43, 66, 7, sea, 6) + bubbles(64, 59, 5) : '',
              false
            ) +
            t(x, 178, ['甲 · Na₂CO₃', '乙 · ' + (inverse ? 'HCl' : 'NaHCO₃')][j])
          )
        }) +
          shelf(23, 155, 337, 7, 'slate') +
          note(done ? '对比最初几滴引起的变化' : '刚要开始滴加', 204),
        218
      )
    }
    function stages(i, done) {
      if (i >= 2) {
        const key = i === 2
        const names = key ? ['Na', 'Na₂O₂'] : ['Na 和水', done ? 'Mg²⁺ 和 OH⁻' : '再看 Mg²⁺']
        const products = key ? ['NaOH + H₂', 'NaOH + O₂'] : ['NaOH + H₂', 'Mg(OH)₂↓']
        return plate(
          names.join('，') + (done ? '。两路产物分别为 ' + products.join(' 和 ') : '。分别判断产物。'),
          band(25, key ? '分别与水反应 · 只作产物分析' : '少量钠遇足量氯化镁水溶液') +
            rep(2, (j) => {
              const y = 68 + 57 * j
              return (
                row(78, y, 128, names[j], ink, ice, 15) +
                arrow(150, y - 4, 207, y - 4, teal) +
                row(281, y, 126, done ? products[j] : '？', done ? pine : gray, done ? fog : white, 15)
              )
            }) +
            note(key ? '比较放出气体中元素的化合价变化' : '先考虑水，再考虑水中的离子', 162),
          182
        )
      }
      const k = i + Number(done)
      return plate(
        '碳酸根离子依次结合两个氢离子。' +
          (k ? '第一步生成碳酸氢根。' : '') +
          (k === 2 ? '第二步生成二氧化碳和水。' : ''),
        rep(3, (j) => {
          const x = 62 + 118 * j
          return (
            row(
              x,
              94,
              101,
              k < j ? '？' : ['CO₃²⁻', 'HCO₃⁻', 'CO₂ + H₂O'][j],
              j === i ? brick : pine,
              j === i ? warm : fog,
              15
            ) +
            (j < 2 ? arrow(x + 31, 67, x + 89, 67, gray) + t(x + 60, 54, '+ H⁺', brick) : '') +
            (k >= j ? t(x, 127, ['−2', '−1', '0'][j], ink, 16) : '')
          )
        }) +
          note('逐步结合氢离子', 23) +
          note('数字表示含碳粒子所带电荷数', 158),
        177
      )
    }
    function heating(i, done) {
      const k = i + Number(done)
      return plate(
        '两份完全相同的碳酸钠、碳酸氢钠混合物。甲直接加过量酸产生 0.32 摩尔二氧化碳，乙充分加热后剩余固体加过量酸产生 0.25 摩尔。' +
          (k ? '加热时二氧化碳逸出 0.07 摩尔。' : '') +
          (k >= 2 ? '每份原样有 0.14 摩尔碳酸氢钠。' : '') +
          (k === 3 ? '原样另有 0.18 摩尔碳酸钠。' : ''),
        band(25, '相同的两份原样') +
          rep(2, (j) => {
            const y = 66 + j * 57
            return (
              t(21, y, '甲乙'[j]) +
              row(98, y, 102, j ? '充分加热' : '不加热', j ? brick : edge, j ? warm : ice) +
              arrow(160, y - 4, 226, y - 4, gray) +
              t(193, y - 13, '加酸', edge, 13) +
              row(287, y, 107, j ? '0.25 mol' : '0.32 mol', blue, ice)
            )
          }) +
          note('蓝色读数只计加酸后产生的 CO₂', 159, blue) +
          band(
            193,
            [
              '加热带走了多少碳？',
              '加热时另放出 0.07 mol CO₂',
              '每份原有 0.14 mol NaHCO₃',
              '每份原有 0.18 mol Na₂CO₃',
            ][k],
            done
          ),
        211
      )
    }
    islandMissions['C02-1'] = {
      title: '潮穴校气台',
      crew: 'tower',
      brief: '调配两种钠盐，让标定气体按时出现',
      intro:
        '洞口的气体记录仪修好了。它要先记录一段没有二氧化碳的基线，再测定已知量的气体。请配好校准用的盐溶液。',
      observe: scene(
        '第一滴酸加给谁',
        raw`甲、乙分别含 $6\ \mathrm{mmol}$ 碳酸钠和碳酸氢钠。分别缓慢滴加少量稀盐酸并充分搅拌，按分步反应模型判断，不计气体溶解。`,
        (_, done) => test(0, done),
        choice(
          '哪杯会先放出二氧化碳？',
          ['乙，碳酸氢钠溶液', '甲，碳酸钠溶液', '甲、乙都必须等到酸过量才放气'],
          [
            '碳酸氢根只需再结合一个氢离子就能变成碳酸。',
            '碳酸根能先变成碳酸氢根。这一步没有产生气体。',
            '滴入碳酸氢钠溶液的酸即使很少，也能使一部分碳酸氢根转化为气体。',
          ],
          [
            raw`先比较 $\ce{CO3^2-}$ 和 $\ce{HCO3-}$ 相差什么。`,
            raw`两种离子都能结合 $\ce{H+}$，形成的 $\ce{H2CO3}$ 不稳定。`,
            '从各自的化学式出发，谁只差一个氢离子就能形成碳酸？',
          ],
          '把“遇酸能放气”和“少量酸刚滴入就放气”区分开。看曲线最开始的一段，可以找出哪种离子先消耗了酸。'
        )
      ),
      operate: bench(
        '标定记录仪',
        raw`两种盐合计 $6\ \mathrm{mmol}$。充分搅拌，缓慢加稀盐酸，先使碳酸根全部转为碳酸氢根，再生成气体。忽略水解和气体溶解。`,
        {
          goal: raw`加到 $4\ \mathrm{mmol}$ 盐酸时还没有放气。再继续加，最终收集 $3\ \mathrm{mmol}$ 二氧化碳，不超过仪器的加酸上限 $8\ \mathrm{mmol}$。`,
          controls: [
            knob(
              raw`初始 $\ce{Na2CO3}$ 用量`,
              carbonate.map((n) => n + ' mmol'),
              3
            ),
            knob(
              '累计加酸',
              acid.map((n) => n + ' mmol'),
              1
            ),
          ],
          picture: recorder,
          meters: ([i, j]) => [
            ['初始碳酸氢钠', 6 - carbonate[i] + ' mmol'],
            ['加酸至 4 mmol 时放气', acid[j] < 4 ? '未到达' : released(carbonate[i], 4) + ' mmol'],
            ['累计放气', released(carbonate[i], acid[j]) + ' mmol'],
          ],
          check: ([i, j]) => {
            const n = carbonate[i],
              h = acid[j],
              q = released(n, h)
            if (h < 4) return '还没有达到第一个校准点。再多加一点酸。'
            if (released(n, 4)) return '曲线太早上升了。哪种盐能先消耗酸而不放气？'
            if (n + 3 > 8) return '基线够长，但余下的加酸量不够产生目标气量。试着缩短基线。'
            return q === 3
              ? true
              : q < 3
                ? '第二段曲线还没有达到目标气量。'
                : '气量超过目标。看清第二段曲线从哪里开始。'
          },
          hints: [
            '先固定加酸量，只改两种盐的比例，观察曲线开始上升的位置。',
            '每毫摩尔碳酸根能先消耗 1 毫摩尔酸且不放气。',
            '第二阶段每增加 1 毫摩尔盐酸至多产生 1 毫摩尔二氧化碳。给这个阶段留够酸。',
          ],
          pass: raw`$4\ \mathrm{mmol}$ 碳酸根先消耗等量氢离子。这时共有 $6\ \mathrm{mmol}$ 碳酸氢根。再加 $3\ \mathrm{mmol}$ 盐酸，其中一半转为二氧化碳。`,
          submit: '核对曲线',
        }
      ),
      discover: scene(
        '交换滴加次序',
        '把稀盐酸滴入碳酸钠溶液，或反过来把碳酸钠溶液滴入稀盐酸。两种做法都充分搅拌，只比较最初几滴。',
        (_, done) => test(1, done),
        choice(
          '乙从一开始就放气。哪项条件改变了？',
          ['乙的每滴碳酸钠一开始都遇到过量酸', '乙中碳酸钠的化学式变了', '甲中的碳酸钠不能与稀盐酸反应'],
          [
            '刚滴入的碳酸根能连续结合两个氢离子。',
            '溶质相同，改变的是混合次序和哪种粒子暂时过量。',
            '甲也在消耗酸，只是开始的一段主要生成碳酸氢根。',
          ],
          [
            '先确认哪杯中原来盛着酸。',
            '在最初几滴范围内，烧杯中的物质相对过量。',
            '每滴少量碳酸钠进入足量稀盐酸，碳酸根还会停留在只接受一个氢离子的阶段吗？',
          ],
          raw`酸足量时可合写为 $\ce{CO3^2- + 2H+ -> CO2 ^ + H2O}$。若酸是少量、逐滴加入的一方，要按分步条件重新判断。`
        )
      ),
      derive: scene(
        '同样含钠，先找反应的粒子',
        '在碳酸钠溶液中，钠离子不参加上述反应。再比较金属钠与过氧化钠，分清哪些粒子的化合价发生了改变。',
        stages,
        choice(
          raw`$\ce{CO3^2-}$ 结合一个 $\ce{H+}$，按原子和电荷守恒应生成什么？`,
          [raw`$\ce{HCO3-}$`, raw`$\ce{H2CO3}$`, raw`$\ce{CO2 + H2O}$`],
          [
            '生成物含一个氢原子，总电荷数为 −1。',
            '碳酸分子需要两个氢原子。',
            '右边水中的两个氢原子没有足够的来源，电荷也对不上。',
          ],
          ['左边有一个碳原子、三个氧原子。', '还加进了一个氢原子。', '总电荷数为 $-2+1$。'],
          raw`$\ce{CO3^2- + H+ -> HCO3-}$。最初一段不放气，但碳酸根的量在减少。`
        ),
        choice(
          '继续加酸，哪条离子方程式对应放气阶段？',
          [
            raw`$\ce{HCO3- + H+ -> CO2 ^ + H2O}$`,
            raw`$\ce{HCO3- + 2H+ -> CO2 ^ + H2O}$`,
            raw`$\ce{Na+ + H+ -> Na + H2 ^}$`,
          ],
          [
            '碳酸氢根已有一个氢原子，只需再结合一个氢离子。',
            '左边多一个氢原子，多一个单位正电荷。',
            '盐溶液中钠已是钠离子，没有金属钠。此处也没有还原剂。',
          ],
          [
            '辨认第一阶段终点时溶液中的含碳粒子。',
            '第二阶段生成水和二氧化碳。',
            '从一个碳酸氢根出发，按电荷守恒补上氢离子。',
          ],
          raw`第二段起点由原有 $\ce{CO3^2-}$ 的量决定，最多放出多少气体则由起初两种盐含碳的总量决定。`
        ),
        choice(
          raw`再看产物分析。金属钠和过氧化钠分别与水反应，都生成 $\ce{NaOH}$。两者放出的气体依次是什么？`,
          [raw`$\ce{H2}$、$\ce{O2}$`, raw`$\ce{O2}$、$\ce{H2}$`, raw`都是 $\ce{H2}$`],
          [
            '金属钠使水中的氢被还原，过氧化钠中有一部分氧被氧化。',
            '金属钠易失电子，水中的氢得电子后化合价从 +1 降到 0。',
            '过氧化钠中的钠已经是 +1 价，不能把它当成金属钠。',
          ],
          [
            '先区分零价的钠和正一价的钠。',
            '金属钠与水反应时，水中的氢可得到电子。',
            '过氧化钠中氧为 $-1$ 价，其中一部分氧能变为零价。',
          ],
          raw`$\ce{2Na + 2H2O -> 2NaOH + H2 ^}$。另一个反应可写为 $\ce{2Na2O2 + 2H2O -> 4NaOH + O2 ^}$。过氧化钠与二氧化碳反应生成碳酸钠，也放出氧气。`
        ),
        choice(
          '按高中常用模型预测，少量金属钠进入足量氯化镁水溶液，主要会出现什么？',
          ['放出氢气并生成白色沉淀', '析出金属镁且无气体', '放出氧气并生成白色沉淀'],
          [
            '钠先与水反应，生成的氢氧根又与镁离子结合。',
            '不能忽略溶剂水对活泼金属钠的作用。',
            '金属钠使水中的氢被还原，放出氢气。过氧化钠才有相应的放氧反应。',
          ],
          [
            '看清题设是盐的水溶液。',
            '先判断金属钠与水反应生成的气体和碱。',
            '想一想氢氧化镁能否大量溶于水。',
          ],
          raw`有水时先考虑钠和水的反应，再看 $\ce{Mg^2+ + 2OH- -> Mg(OH)2 v}$。这也说明，判断金属与盐反应不能只背活动性顺序。`
        )
      ),
      guide: scene(
        '少掉的碳去了哪里',
        raw`相同的两份 $\ce{Na2CO3}$ 和 $\ce{NaHCO3}$ 干燥混合物。甲直接加足量酸，乙先充分加热再将剩余固体加足量酸。加热时仅发生 $\ce{2NaHCO3 -> Na2CO3 + CO2 ^ + H2O}$。`,
        heating,
        numeric(
          raw`甲加酸放出 $0.32\ \mathrm{mol}$ 二氧化碳，乙加酸只放出 $0.25\ \mathrm{mol}$。乙在此前加热时放出了多少摩尔二氧化碳？`,
          0.07,
          'mol',
          '两份原样的碳一样多。乙的碳分加热和加酸两个阶段逸出。',
          [
            '足量酸让每个含碳阴离子最终都转化为一个二氧化碳分子。',
            '甲的读数给出了每份样品最初的碳总量。',
            '从甲的读数中减去乙加酸时的读数。',
          ],
          raw`加热时另有 $0.32-0.25=0.07\ \mathrm{mol}$ 的碳进入了二氧化碳。水蒸气不含碳。`
        ),
        numeric(
          '每份原样中有多少摩尔碳酸氢钠？',
          0.14,
          'mol',
          '要用加热阶段的方程式。分解时还有一半碳留在碳酸钠中。',
          [
            '只有碳酸氢钠在加热时分解。',
            '对照分解反应中碳酸氢钠和二氧化碳的系数。',
            '每放出 1 摩尔二氧化碳，消耗 2 摩尔碳酸氢钠。',
          ],
          raw`碳酸氢钠为 $2\times0.07=0.14\ \mathrm{mol}$，同时新生成 $0.07\ \mathrm{mol}$ 碳酸钠。`
        ),
        numeric(
          '每份原样中原有多少摩尔碳酸钠？',
          0.18,
          'mol',
          '乙加热后剩下的碳酸钠包含原有的和新生成的两部分。',
          [
            '回到甲，利用没有经历加热的那一份。',
            '两种盐的化学式都只含一个碳原子。',
            '用原有的总碳量减去碳酸氢钠带来的碳量。',
          ],
          raw`$0.32-0.14=0.18\ \mathrm{mol}$。反过来查乙，原有 $0.18$，分解新生 $0.07$，恰好有 $0.25\ \mathrm{mol}$ 碳酸钠与酸反应。`
        )
      ),
    }
  }

  {
    const start = [4, 6, 8],
      lost = [0, 2, 4]
    function strip(x, y, n, max = 8, k = 16) {
      return (
        chip(x - 3, y - 4, max * k + 4, 28, ink, 3) +
        rep(
          max,
          (i) =>
            r(x + k * i, y, k - 2, 20, i < n ? white : '#a74767') +
            r(x + k * i + 1, y + 1, k - 4, 2, i < n ? '#cbe8df' : '#fbabc4')
        )
      )
    }
    function compare(done) {
      return plate(
        '同色布样分别接触新制氯水与久置失效的氯水。两者都能检出氯离子，只有新制样能使布样明显褪色。' +
          (done ? '氯离子不能解释这一差别。' : ''),
        rep(2, (j) => {
          const x = 95 + j * 170
          return (
            t(x, 27, ['新制氯水', '久置失效样'][j]) +
            vessel(x, 108, 89, 64, 0.77, j ? 'water' : 'chlorine') +
            strip(x - 60, 123, j ? 0 : 8, 8, 15) +
            t(x, 172, '均检出 Cl⁻', done ? brick : ink)
          )
        }) +
          shelf(28, 109, 332, 7, 'slate') +
          (done ? band(205, 'Cl⁻ 不能解释两条色带的差别', true) : note('原来两条色带都是红色', 205)),
        220
      )
    }
    function chamber([i, j], done) {
      const n = start[i],
        m = n - lost[j]
      return plate(
        '每份样品含八份氯原子。原来含次氯酸根 ' +
          n +
          ' 份，老化后剩 ' +
          m +
          ' 份，检验色带分别褪去 ' +
          n +
          ' 格和 ' +
          m +
          ' 格。' +
          (done ? '原有六份次氯酸根，两份失效。' : ''),
        panel(11, 9, 338, 147, steel, 5) +
          chip(16, 14, 328, 136, '#183942', 4) +
          rep(2, (k) => {
            const v = k ? m : n,
              x = 32 + 161 * k
            return (
              t(x + 63, 37, k ? '老化后' : '老化前', ivory, 15) +
              rep(8, (a) => ball(x + 8 + 16 * a, 61, 6, a < v ? 'jade' : 'ochre')) +
              strip(x + 2, 91, v) +
              t(x + 65, 135, '褪去 ' + v + ' 格', white, 15)
            )
          }) +
          ball(56, 178, 6, 'jade') +
          t(87, 183, 'ClO⁻', pine, 16) +
          ball(151, 178, 6, 'ochre') +
          t(177, 183, 'Cl⁻', brick, 16) +
          r(230, 170, 18, 17, gray) +
          r(232, 172, 14, 13, white) +
          t(285, 183, '已褪色') +
          (done
            ? band(216, '总氯不变，能接受电子的粒子减少', true)
            : note('每个球代表 1 份含氯离子，颜色是图例', 216)),
        232
      )
    }
    function indicator(done) {
      return plate(
        '选用既会指示酸性、又可被氧化的紫色石蕊试纸。接触稀盐酸变红，接触新制氯水先红后褪色。' +
          (done ? '酸性解释变红，氧化性解释褪色。' : ''),
        t(150, 28, '原色') +
          t(227, 28, '刚接触') +
          t(306, 28, '稍后') +
          rep(2, (j) => {
            const y = 62 + 58 * j
            return (
              t(60, y + 5, j ? '新制氯水' : '稀盐酸') +
              rep(3, (k) => {
                const x = 150 + 78 * k
                return (
                  chip(x - 14, y - 21, 28, 42, edge, 3) +
                  r(x - 12, y - 19, 24, 38, [plum, '#cc435d', j ? white : '#cc435d'][k]) +
                  (k < 2 ? arrow(x + 21, y, x + 56, y, gray) : '')
                )
              })
            )
          }) +
          (done
            ? band(176, '酸使石蕊变红，漂白作用又使它褪色', true)
            : note('对照组的酸性与新制氯水相近', 176)),
        192
      )
    }
    function species(i, done) {
      const data = [
        ['Cl₂ + H₂O', 'H⁺ + Cl⁻ + HClO', '水中只有部分氯气反应'],
        ['HClO 中的 Cl', '从 +1 价降至 −1 价', '追踪氯元素的化合价'],
        ['2HClO', '2HCl + O₂', '光照下次氯酸发生分解'],
      ][i]
      return plate(
        data[2] + '。' + data[0] + (done ? ' 对应 ' + data[1] : ''),
        band(24, data[2]) +
          row(180, 56, 240, data[0], ink, ice, 17) +
          (i === 0
            ? arrow(171, 68, 171, 103, teal) + arrow(189, 103, 189, 68, teal)
            : arrow(180, 68, 180, 103, teal)) +
          row(180, 127, 286, done ? data[1] : '？', done ? pine : gray, done ? fog : white, 17) +
          note(
            i === 0
              ? '盐酸是强酸，次氯酸是弱酸'
              : i === 1
                ? '还原产物中的氯为 −1 价'
                : '比较放置前后有氧化能力的微粒',
            161
          ),
        177
      )
    }
    function chlorine(i, done) {
      const k = i + Number(done)
      return plate(
        '样品 14.2 克，含次氯酸钙 0.060 摩尔。按接受相同数目电子折算为氯气。' +
          (k ? '含次氯酸根 0.120 摩尔。' : '') +
          (k >= 2 ? '相当于 0.120 摩尔氯气。' : '') +
          (k === 3 ? '有效氯为 60%。' : ''),
        band(26, '以氯全部转化为 Cl⁻ 时的得电子数换算') +
          ledger(
            18,
            48,
            324,
            [
              ['Ca(ClO)₂', '0.060 mol'],
              ['ClO⁻', k ? '0.120 mol' : '？'],
              ['折算为 Cl₂', k >= 2 ? '0.120 mol' : '？'],
              ['有效氯质量分数', k === 3 ? '60%' : '？'],
            ],
            k
          ) +
          note('样品总质量 14.2 g，氯气摩尔质量 71 g/mol', 190),
        207
      )
    }
    islandMissions['C02-2'] = {
      title: '旧港色带室',
      crew: 'tower',
      brief: '根据褪色记录还原含氯样品失效前的成分',
      intro:
        '旧港的记录册里留下两条颜色不同的检验带，可仪器显示两份样品的氯原子总数相同。查清两次读数为何不同。',
      observe: scene(
        '都含氯，为什么只有一条褪色',
        '档案中两份氯水都能检出氯离子。相同的有色布条在新制氯水中明显褪色，在久置失效的样品中颜色几乎不变。',
        (_, done) => compare(done),
        choice(
          '若只拿到氯离子的检验结果，能可靠判断样品还有漂白能力吗？',
          [
            '不能，还需查能氧化色素的成分',
            '能，氯离子越多就一定越能漂白',
            '能，氯离子与溶解的氯气是同一种微粒',
          ],
          [
            '两份都检出氯离子，褪色现象却不同。',
            '食盐水也含氯离子，却没有相同的漂白作用。',
            '氯离子带负电，氯气由电中性的双原子分子构成。',
          ],
          [
            '先比较两个样品的共同点。',
            '再看检验布记录的差别。',
            '只有一份保留了能氧化色素的成分。检验氯离子能单独辨认这种成分吗？',
          ],
          '检出某元素或某种离子，不能代替检验所需的性质。有效成分要按具体反应来判断。'
        )
      ),
      operate: bench(
        '还原两条褪色记录',
        raw`换用只含 $\ce{NaCl}$ 和 $\ce{NaClO}$ 的溶液模型。每份样品有 8 份氯原子。老化时一部分 $\ce{ClO-}$ 转为 $\ce{Cl-}$。每份剩余的 $\ce{ClO-}$ 恰能让一格色带褪色。`,
        {
          goal: '复原原样和老化样。老化后恰能褪去 4 格，比原样少 2 格。只按模型判断，不代表实际用量。',
          controls: [
            knob(
              raw`原样中的 $\ce{ClO-}$`,
              start.map((n) => n + ' 份')
            ),
            knob(
              raw`老化时转为 $\ce{Cl-}$ 的量`,
              lost.map((n) => n + ' 份')
            ),
          ],
          picture: chamber,
          meters: ([i, j]) => [
            ['原样氯离子', 8 - start[i] + ' 份'],
            ['老化后氯离子', 8 - start[i] + lost[j] + ' 份'],
          ],
          check: ([i, j]) => {
            if (lost[j] !== 2) return '先对照两条色带，改变老化时转化的份数。两条相差几格？'
            if (start[i] - lost[j] !== 4) return '褪色格数之差已对上。调整原样中能让色带褪色的粒子数。'
            return true
          },
          hints: [
            '固定原样组成，增加转化量。看变多的是氯离子还是白格。',
            '每有 1 份次氯酸根转化为氯离子，老化样就少褪去 1 格。',
            '原有的次氯酸根份数，等于老化后剩下的加上已经转化的。',
          ],
          pass: '一个次氯酸根和一个氯离子都含一个氯原子。老化时氯原子总数不变，能氧化色素的次氯酸根却减少了。',
          submit: '核对色带',
        }
      ),
      discover: scene(
        '红色出现又消失',
        '回到氯水的实验记录。取酸性相近的稀盐酸作对照，用相同的紫色石蕊试纸比较，石蕊能指示酸性，也可能被氧化。',
        (_, done) => indicator(done),
        choice(
          '新制氯水使试纸先变红后褪色，哪一段现象不能只用酸性解释？',
          ['变红后又褪色', '起初由紫色变到红色', '两段都只由酸性引起'],
          [
            '对照组保持红色，氯水中还有能氧化色素的物质。',
            '酸就可以使紫色石蕊变红。',
            '如果单凭酸性就会褪色，对照组也应出现相同变化。',
          ],
          [
            '找两组最初共同出现的变化。',
            '对照组有哪些条件与实验组相同？',
            '两组酸性相近，最后只有一组继续褪色。',
          ],
          raw`新制氯水有酸性，也有氧化性。高中常用模型把漂白作用主要归于 $\ce{HClO}$ 对色素的氧化。`
        )
      ),
      derive: scene(
        '在氯水中追踪氯',
        '氯气溶于水，只有一部分与水反应，生成盐酸和次氯酸。次氯酸受光照易分解。',
        species,
        choice(
          '按主要存在形式，哪条离子方程式合理？',
          [
            raw`$\ce{Cl2 + H2O <=> H+ + Cl- + HClO}$`,
            raw`$\ce{Cl2 + H2O <=> 2H+ + Cl- + ClO-}$`,
            raw`$\ce{Cl2 + H2O -> 2Cl- + H2O}$`,
          ],
          [
            '反应用可逆符号，盐酸拆成离子，次氯酸保留化学式。',
            '次氯酸是弱酸，不能当作完全电离来拆写。',
            '左右电荷不相等，氯气也没有全部转化为氯离子。',
          ],
          [
            '先写出盐酸和次氯酸的化学式。',
            '盐酸是强酸，次氯酸在水中只部分电离。',
            '检查两个氯原子是否都有去处，再核对电荷。',
          ],
          raw`溶液中既有 $\ce{Cl2}$ 和 $\ce{HClO}$ 等分子，也有 $\ce{H+}$、$\ce{Cl-}$ 等离子，还存在少量 $\ce{ClO-}$。`
        ),
        numeric(
          raw`$\ce{HClO}$ 中氢为 +1 价、氧为 $-2$ 价。一个 $\ce{HClO}$ 中的氯变成 $\ce{Cl-}$ 时，得到几个电子？`,
          2,
          '个',
          '氯原来的价态要由分子中各元素化合价的代数和求出，不能把它看成氯单质。',
          [
            '次氯酸分子整体不带电。',
            '设氯的化合价为 $x$，则 $1+x-2=0$。',
            '由求出的价态降至 $-1$ 价，降低多少就得到几个电子。',
          ],
          raw`氯由 $+1$ 价降到 $-1$ 价，得 2 个电子。$\ce{ClO-}$ 中氯也为 $+1$ 价，变成氯离子时得电子数相同。`
        ),
        choice(
          raw`久置、光照后，按 $\ce{HClO}$ 分解为盐酸和氧气判断，哪种变化能解释失效？`,
          [
            '次氯酸消耗，能氧化色素的有效成分减少',
            '氯离子增加，漂白能力随之增强',
            '所有含氯微粒都必须先从水中消失',
          ],
          [
            '失效的关键是有效成分的量降低。',
            '生成更多氯离子不能补回次氯酸的漂白作用。',
            '即使有效成分耗尽，仍可能有大量氯离子。',
          ],
          ['关注氯所在的微粒种类。', '次氯酸分解后，其中的氯进入盐酸。', '盐酸与次氯酸对色素的作用相同吗？'],
          raw`$\ce{2HClO ->[光照] 2HCl + O2 ^}$。氯水需避光保存。含氯漂白剂严禁与酸性清洁剂混用，以免产生有毒气体。`
        )
      ),
      guide: scene(
        '标签上的有效氯',
        raw`某 $14.2\ \mathrm g$ 样品含 $0.060\ \mathrm{mol}$ 的 $\ce{Ca(ClO)2}$，其余成分无氧化性。把样品的氧化能力折算成等效氯气的质量，除以样品质量，得到有效氯质量分数。均以还原到 $\ce{Cl-}$ 为准。`,
        chlorine,
        numeric(
          '这份样品含多少摩尔次氯酸根？',
          0.12,
          'mol',
          '括号外的下标 2 作用于整个次氯酸根。这里先数离子，不数电子。',
          [
            '写出钙离子和次氯酸根所带电荷。',
            '一个钙离子需要两个一价阴离子来平衡。',
            '把次氯酸钙的物质的量乘化学式中的次氯酸根个数。',
          ],
          raw`$n(\ce{ClO-})=2\times0.060=0.120\ \mathrm{mol}$。`
        ),
        numeric(
          '按相同的得电子量折算，这份样品相当于多少摩尔氯气？',
          0.12,
          'mol',
          '一个氯气分子里有两个零价氯原子。比较整个分子与一个次氯酸根所能得到的电子数。',
          [
            '一个次氯酸根转为氯离子得到两个电子。',
            '一个氯气分子形成两个氯离子，各得一个电子。',
            '令两边得到的电子总量相同。',
          ],
          raw`$\ce{Cl2 + 2e- -> 2Cl-}$。每摩尔氯气和每摩尔次氯酸根都能得到 2 摩尔电子，二者按 $1:1$ 折算。`
        ),
        numeric(
          raw`氯气的摩尔质量为 $71\ \mathrm{g/mol}$，质量等于物质的量乘摩尔质量。有效氯质量分数为百分之几？`,
          60,
          '%',
          '分子取折算出的氯气质量，分母取整个样品质量。按百分数填写。',
          [
            '以等效氯气的物质的量作为起点。',
            '先乘氯气的摩尔质量得到等效质量。',
            raw`列式 $\dfrac{0.120\times71}{14.2}\times100\%$。`,
          ],
          raw`折算质量为 $8.52\ \mathrm g$，占样品质量的 $60\%$。这个数用于比较氧化能力，并不表示样品中实际含有这么多氯气。`
        )
      ),
    }
  }

  {
    const massLabels = (m) => [0, 1, 2, 3, 4].map((n) => scalar((n * m) / 10, 1) + ' g')
    function molecule(x, y, carbon, k = 1) {
      const d = carbon ? 14 : 7
      return g(
        x,
        y,
        ball(-d, 0, 8, carbon ? 'clay' : 'azure') +
          ball(d, 0, 8, carbon ? 'clay' : 'azure') +
          (carbon ? ball(0, 0, 8, graphite) : ''),
        0,
        k
      )
    }
    function mix([n, c], done) {
      const amount = n + c,
        mass = scalar((28 * n + 44 * c) / 10, 1)
      return plate(
        '氮气 ' +
          scalar(2.8 * n, 1) +
          ' 克，二氧化碳 ' +
          scalar(4.4 * c, 1) +
          ' 克。图中有 ' +
          n +
          ' 个氮分子图标，' +
          c +
          ' 个二氧化碳分子图标，每个图标代表 0.10 摩尔分子。' +
          (done ? '共 0.50 摩尔分子，1.30 摩尔原子。' : ''),
        row(93, 24, 156, 'N₂　28 g/mol', blue, ice) +
          row(267, 24, 156, 'CO₂　44 g/mol', brick, warm) +
          panel(14, 37, 332, 110, steel, 6) +
          chip(19, 42, 322, 98, '#d5f3f1', 4) +
          r(24, 46, 312, 2, white) +
          r(24, 48, 2, 87, white) +
          rep(8, (j) => {
            const px = 60 + 80 * (j % 4),
              py = 69 + 43 * Math.floor(j / 4)
            if (j >= amount) return ''
            return molecule(px, py, j >= n, 1.23)
          }) +
          panel(29, 147, 302, 46, steel) +
          chip(45, 154, 270, 30, ink) +
          t(97, 175, '样品净重', ivory, 14) +
          t(250, 176, mass + ' g', mint, 18) +
          (done
            ? band(219, '5 组分子中共画出 13 个原子球', true)
            : note('每个分子图标代表 0.10 mol 分子', 219)),
        235
      )
    }
    function samples(equal, done) {
      return plate(
        (equal ? '物质的量均为 0.30 摩尔' : '质量均为 30.8 克') +
          '的氮气和二氧化碳。' +
          (done
            ? equal
              ? '氮气有 0.60 摩尔原子，二氧化碳有 0.90 摩尔原子。'
              : '氮气有 1.10 摩尔分子，二氧化碳有 0.70 摩尔分子。'
            : ''),
        rep(2, (k) => {
          const x = 94 + 172 * k
          return (
            row(x, 24, 156, k ? 'CO₂　44 g/mol' : 'N₂　28 g/mol', k ? brick : blue, k ? warm : ice) +
            molecule(x, 75, k, 2) +
            t(x, 125, equal ? '0.30 mol 分子' : '30.8 g', ink, 15) +
            row(
              x,
              157,
              153,
              done
                ? equal
                  ? k
                    ? '0.90 mol 原子'
                    : '0.60 mol 原子'
                  : k
                    ? '0.70 mol 分子'
                    : '1.10 mol 分子'
                : equal
                  ? '原子总数？'
                  : '分子数？',
              done ? pine : gray,
              done ? fog : white
            )
          )
        }) + note('各画一个分子，只表示组成', 190),
        207
      )
    }
    function chain(i, done) {
      const n = i + Number(done)
      return plate(
        '样品为 11 克二氧化碳，摩尔质量为 44 克每摩尔。' +
          (n ? '分子有 0.25 摩尔。' : '') +
          (n >= 2 ? '乘以阿伏加德罗常数得到分子数。' : '') +
          (n === 3 ? '再乘 2 得到氧原子数。' : ''),
        molecule(77, 51, true, 1.6) +
          row(234, 56, 175, 'CO₂　11.0 g', ink, ice, 16) +
          ledger(
            15,
            102,
            330,
            [
              ['分子的物质的量', n ? '0.25 mol' : '？'],
              ['分子数', n >= 2 ? '约 1.51 × 10²³' : '？'],
              ['氧原子数', n === 3 ? '约 3.01 × 10²³' : '？'],
            ],
            i
          ) +
          note('阿伏加德罗常数约为 6.02 × 10²³ mol⁻¹', 217),
        233
      )
    }
    function nitrate(i, done) {
      const n = i + Number(done)
      return plate(
        '硝酸镁六水合物，每一化学式单位含一份镁离子，两份硝酸根和六份水。' +
          (n ? '每个化学式单位有 12 个氧原子。' : '') +
          (n >= 2 ? '样品中硝酸根有 0.10 摩尔。' : '') +
          (n === 3 ? '硝酸根所含电子有 3.2 摩尔。' : ''),
        row(180, 29, 310, 'Mg(NO₃)₂·6H₂O', ink, white, 19) +
          row(58, 75, 83, 'Mg²⁺', gray, ice, 16) +
          rep(2, (j) => row(154, 63 + j * 28, 86, 'NO₃⁻', blue, ice, 16)) +
          rep(6, (j) => row(238 + 41 * (j % 3), 63 + 28 * Math.floor(j / 3), 40, 'H₂O', pine, fog, 14)) +
          note('只按化学式计数，未表示空间结构', 126) +
          ledger(
            13,
            141,
            334,
            [
              ['每个化学式单位中 O', n ? '12 个' : '？'],
              ['样品中 NO₃⁻', n >= 2 ? '0.10 mol' : '？'],
              ['这些 NO₃⁻ 中的电子', n === 3 ? '3.2 mol' : '？'],
            ],
            i
          ),
        240
      )
    }
    islandMissions['C02-3'] = {
      title: '气样计数塔',
      crew: 'flight',
      brief: '按分子数和原子数两项要求配好标准样',
      intro:
        '塔顶的气体分析仪只能读出质量。标定卡上却写着分子数和原子数。把两种读数联系起来，配出合格的气样。',
      observe: scene(
        '一摩尔，数的是谁',
        raw`$1\ \mathrm{mol}$ 指定微粒约有 $6.02\times10^{23}$ 个。取氮气和二氧化碳各 $0.30\ \mathrm{mol}$，都是以分子为计数对象。`,
        (_, done) => samples(true, done),
        choice(
          '哪种比较正确？',
          ['分子数相同，二氧化碳中的原子更多', '分子数和原子数都相同', '氮气分子更小，所以分子更多'],
          [
            '每个氮分子含两个原子，每个二氧化碳分子含三个原子。',
            '物质的量相同的是分子，不能直接推成原子数也相同。',
            '分子的大小与每摩尔中含多少个分子无关。',
          ],
          [
            '题目用分子作为指定微粒。',
            '分别数一数每个分子图标里有多少个原子。',
            '用相同的分子数乘每个分子里的原子个数。',
          ],
          '摩尔是物质的量的单位。谈物质的量首先要指定数的是哪种微粒，分子、原子、离子和电子都可以作为计数对象。'
        )
      ),
      operate: bench(
        '给两种气体分配质量',
        raw`氮气和二氧化碳的摩尔质量分别为 28、$44\ \mathrm{g/mol}$。摩尔质量就是每摩尔物质的质量。调节称入的两种气体的质量，不考虑化学反应。`,
        {
          goal: raw`气样中要有 $0.50\ \mathrm{mol}$ 分子，所含全部原子的物质的量为 $1.30\ \mathrm{mol}$。`,
          controls: [
            knob(raw`$\ce{N2}$ 质量`, massLabels(28), 1),
            knob(raw`$\ce{CO2}$ 质量`, massLabels(44), 1),
          ],
          picture: mix,
          meters: ([n, c]) => [
            ['分子合计', ((n + c) / 10).toFixed(2) + ' mol'],
            ['原子合计', ((2 * n + 3 * c) / 10).toFixed(2) + ' mol'],
          ],
          check: ([n, c]) =>
            n + c < 5
              ? '分子数不够。试着固定一种气体，只增加另一种气体的质量。'
              : n + c > 5
                ? '分子数偏多。按每个分子图标代表的量，先把图标总数调准。'
                : c < 3
                  ? '分子总数正确，原子数偏少。用一个三原子分子换掉一个双原子分子试试。'
                  : c > 3
                    ? '分子总数不变时，少配一些三原子分子会怎样？'
                    : true,
          hints: [
            '分别改变一档质量，观察分子图标增加多少个。',
            '图中要有 5 个分子图标，合计应画出 13 个原子球。',
            '若 5 个图标全是氮气，只有 10 个球。每把一个氮分子换作二氧化碳分子，多一个球。',
          ],
          pass: '氮分子有 0.20 摩尔，二氧化碳分子有 0.30 摩尔。分别乘 2、3 再相加，得到 1.30 摩尔原子。',
          submit: '封存标准样',
        }
      ),
      discover: scene(
        '条件换成等质量',
        raw`另取两份气体样品，净质量都是 $30.8\ \mathrm g$。用分子作为计数对象，氮气和二氧化碳的摩尔质量分别为 28、$44\ \mathrm{g/mol}$。`,
        (_, done) => samples(false, done),
        choice(
          '这次哪一份含有的分子更多？',
          ['氮气', '二氧化碳', '两者一样多'],
          [
            '质量相同时，每摩尔质量越小，能分成的摩尔数越多。',
            '二氧化碳每摩尔质量较大，同样质量只够较少的摩尔数。',
            '同样的质量不一定对应同样的物质的量。',
          ],
          [
            '比较凑够 1 摩尔分子各需要多少克。',
            '同一份质量，可以分成多少个这样的单位？',
            '用总质量分别除以两种气体的摩尔质量。',
          ],
          raw`比较 $\dfrac{30.8}{28}=1.10$ 和 $\dfrac{30.8}{44}=0.70$。若问的是原子总数，还要分别乘 2 和 3 后再比较。`
        )
      ),
      derive: scene(
        '从质量走到原子数',
        raw`用 $11.0\ \mathrm g$ 二氧化碳作例子。摩尔质量 $M=44\ \mathrm{g/mol}$，阿伏加德罗常数记为 $N_\mathrm A$。`,
        chain,
        numeric(
          '这份二氧化碳分子的物质的量是多少摩尔？',
          0.25,
          'mol',
          '想想 11 克是否够一摩尔。若算出大于 1 的数，重新检查分子与分母。',
          [
            '每摩尔重 44 克。',
            '用总质量除以每摩尔的质量。',
            raw`单位也能核对，$\mathrm g\div(\mathrm{g/mol})=\mathrm{mol}$。`,
          ],
          raw`$n=m/M=11.0/44=0.25\ \mathrm{mol}$。`
        ),
        choice(
          '已知物质的量 $n$，怎样求分子数 $N$？',
          [raw`$N=nN_\mathrm A$`, raw`$N=n/N_\mathrm A$`, raw`$N=nM$`],
          [
            '每摩尔所含粒子数相同，分子数与物质的量成正比。',
            '把粒子数换算成物质的量时才除以阿伏加德罗常数。',
            '物质的量乘摩尔质量得到质量。',
          ],
          [
            '先问 1 摩尔指定微粒中有多少个这样的微粒。',
            '若物质的量变成原来两倍，粒子数也变成两倍。',
            raw`$N_\mathrm A$ 的单位是 $\mathrm{mol^{-1}}$，乘 $n$ 后单位正好消去。`,
          ],
          raw`$1\ \mathrm{mol}$ 微粒含 $6.022\,140\,76\times10^{23}$ 个这样的微粒。本例分子数约为 $1.51\times10^{23}$。`
        ),
        numeric(
          '这些二氧化碳分子中，氧原子的物质的量是多少摩尔？',
          0.5,
          'mol',
          '题目只数氧原子，不是全部原子。不要把碳原子也算进去。',
          [
            '从化学式中找氧元素的下标。',
            '每个二氧化碳分子里有两个氧原子。',
            '原子数之比同样适用于物质的量之比。',
          ],
          raw`$n(\ce{O})=2n(\ce{CO2})=0.50\ \mathrm{mol}$。若问氧原子个数，则再乘阿伏加德罗常数。`
        )
      ),
      guide: scene(
        '括号与结晶水',
        raw`取 $12.8\ \mathrm g$ 的 $\ce{Mg(NO3)2.6H2O}$。摩尔质量为 $256\ \mathrm{g/mol}$。氮、氧的原子序数分别为 7、8，按化学式计。`,
        nitrate,
        numeric(
          '一个化学式单位中共有几个氧原子？',
          12,
          '个',
          '括号里的氧和结晶水中的氧都属于样品。',
          [
            '先把硝酸根作为整体，数一数有几个。',
            '两个硝酸根各有三个氧原子。',
            '结晶水有六个，每个水分子还各有一个氧原子。',
          ],
          raw`硝酸根贡献 $2\times3=6$ 个，结晶水贡献 6 个，共 12 个。结晶水前的系数作用于整个水分子。`
        ),
        numeric(
          '这份样品中，硝酸根离子的物质的量为多少摩尔？',
          0.1,
          'mol',
          '先求整个水合物的物质的量，再换算成所指定的离子。',
          [
            '所给摩尔质量已经包含了结晶水。',
            '一个化学式单位中含两个硝酸根。',
            raw`先算 $12.8/256$，再乘硝酸根的个数。`,
          ],
          raw`$n(\ce{NO3-})=2\times12.8/256=0.100\ \mathrm{mol}$。`
        ),
        numeric(
          '这些硝酸根离子共含多少摩尔电子？',
          3.2,
          'mol',
          '只数硝酸根中的电子。硝酸根带一个单位负电荷，电子比质子多一个。',
          [
            '先求一个硝酸根内所有原子的质子总数。',
            '质子数为 $7+3\\times8$，再根据电荷修正。',
            '每个硝酸根的电子数乘硝酸根的物质的量。',
          ],
          raw`每个 $\ce{NO3-}$ 有 $7+3\times8+1=32$ 个电子，共 $32\times0.100=3.20\ \mathrm{mol}$ 电子。若数阳离子的电子，则要从质子总数中减去所带正电荷数。`
        )
      ),
    }
  }

  {
    const gases = ['N₂', 'O₂', 'CO₂'],
      molar = [28, 32, 44],
      loads = [0.25, 0.5],
      Vm = [22.4, 24, 48]
    const stations = ['0 ℃ · 101.3 kPa', '20 ℃ · 101.3 kPa', '20 ℃ · 50.65 kPa']
    function gasIcon(x, y, j) {
      return j === 2
        ? ball(x - 10, y, 6, 'clay') + ball(x + 10, y, 6, 'clay') + ball(x, y, 6, graphite)
        : ball(x - 6, y, 7, j ? 'clay' : 'azure') + ball(x + 6, y, 7, j ? 'clay' : 'azure')
    }
    function reading([g, i, k]) {
      return { m: molar[g] * loads[i], V: Vm[k] * loads[i] }
    }
    function cylinder(v, done) {
      const [j, i, k] = v,
        { m, V } = reading(v),
        width = 12 * V,
        left = 30,
        end = left + width
      return plate(
        gases[j] +
          '，' +
          loads[i] +
          ' 摩尔。' +
          stations[k] +
          '。净质量 ' +
          m +
          ' 克，体积 ' +
          V +
          ' 升。' +
          (done ? '活塞到达 12 升刻度。' : ''),
        row(100, 25, 178, stations[k], ink, ice) +
          row(270, 25, 148, Vm[k].toFixed(1) + ' L/mol', pine, fog) +
          panel(15, 48, 327, 100, steel, 6) +
          chip(22, 55, 313, 86, '#c0d7cf', 4) +
          r(left, 56, width, 84, '#e1f6fa') +
          r(left, 56, width, 3, white) +
          rep(i ? 4 : 2, (u) =>
            gasIcon(left + (width * (Math.floor(u / 2) + 0.5)) / (i + 1), 77 + 39 * (u % 2), j)
          ) +
          r(end, 93, 340 - end, 10, ink) +
          r(end + 3, 95, 338 - end, 3, white) +
          panel(end, 55, 12, 86, steel) +
          r(end, 56, 2, 84, brick) +
          r(left - 3, 56, 3, 84, ink) +
          rep(25, (a) => r(left + 12 * a - 0.6, 148, 1.2, a % 4 ? 5 : 10, ink)) +
          rep(7, (a) => t(left + 48 * a, 176, String(a * 4), ink, 14)) +
          t(343, 176, 'L') +
          dash(end, 139, end, 157, brick, 1.5, '3 2') +
          t(180, 200, '气体位于活塞左边，红线指示体积', edge, 13) +
          (done
            ? band(226, '同一温度、压强下，体积只随物质的量改变', true)
            : note('图中每个分子图标代表 0.125 mol 分子', 226)),
        241
      )
    }
    function pair(same, done) {
      return plate(
        same
          ? '氮气和氧气在相同温度、压强下物质的量均为 0.5 摩尔。' + (done ? '体积相同，净质量不同。' : '')
          : '两份氮气均为 0.5 摩尔、20 摄氏度，压强分别为 101.3 和 50.65 千帕，对应体积为 12 和 24 升。' +
              (done ? '气体摩尔体积也相差两倍。' : ''),
        rep(2, (k) => {
          const x = 95 + 170 * k,
            j = same ? k : 0,
            width = same || !k ? 68 : 136
          return (
            t(x, 25, same ? gases[k] + '　0.50 mol' : [101.3, 50.65][k] + ' kPa') +
            panel(x - 78, 48, 156, 75, steel, 4) +
            r(x - 72, 54, 144, 63, light) +
            r(x - 68, 54, width, 63, ice) +
            rep(4, (u) => gasIcon(x - 68 + width * (0.25 + 0.5 * (u % 2)), 70 + 30 * Math.floor(u / 2), j)) +
            r(x - 68 + width, 54, 5, 63, ink) +
            t(x, 146, same ? molar[j] / 2 + ' g' : (k ? 24 : 12) + ' L') +
            (done ? row(x, 175, 134, same ? '12 L' : Vm[k + 1] + ' L/mol', pine, fog) : '')
          )
        }) + (!done ? note(same ? '同温同压下两种气体体积相同' : '同温、等量的氮气', 175) : ''),
        193
      )
    }
    function relation(i, done) {
      const data = [
        ['物态与条件', '0 ℃，101 kPa 左右', '氮气', '液态水', '适用', '不适用'],
        ['同温同压', '气体摩尔体积相同', '甲　3.0 L', '乙　9.0 L', '甲　1 份', '乙　3 份'],
        ['同温同压', 'ρ ＝ m / V', '氮气　28 g/mol', '氧气　32 g/mol', '相对值　7', '相对值　8'],
      ][i]
      return plate(
        data.slice(0, done ? 6 : 4).join('，') + (i ? '' : '，考查每摩尔约占 22.4 升的近似。'),
        band(27, data[0] + '　' + data[1]) +
          rep(2, (k) => {
            const x = 95 + 170 * k
            return (
              row(x, 74, 151, data[2 + k], ink, ice, 16) +
              arrow(x, 89, x, 119, teal) +
              row(x, 146, 152, done ? data[4 + k] : '？', done ? pine : gray, done ? fog : white, 16)
            )
          }) +
          note(
            [
              '每摩尔约占 22.4 L 是否适用？',
              '比较两种气体的物质的量',
              done ? '氮气与氧气的密度比为 7∶8' : '各取 1 mol，体积相同',
            ][i],
            183
          ),
        201
      )
    }
    function after(i, done) {
      const k = i + Number(done)
      return plate(
        '24 毫升乙烷和氮气的混合气体，加入 48 毫升氧气。乙烷完全燃烧，冷却、除水后气体为 42 毫升。' +
          (k ? '干气有氮气、二氧化碳和过量氧气。' : '') +
          (k >= 2 ? '每消耗 1 毫升乙烷，干气体积净减 2.5 毫升。' : '') +
          (k === 3 ? '乙烷 12 毫升。' : ''),
        band(26, '同温同压，长度表示气体体积') +
          t(31, 55, '反应前', ink, 14, 'start') +
          t(318, 55, '72 mL', ink, 14, 'end') +
          r(31, 63, 96, 25, '#cdebe6') +
          r(127, 63, 192, 25, '#ffdfbd') +
          t(79, 81, '混合气 24', pine) +
          t(223, 81, 'O₂  48', brick) +
          t(31, 118, '除水后', ink, 14, 'start') +
          t(199, 118, '42 mL', ink, 14, 'end') +
          r(31, 127, 168, 25, ice) +
          t(115, 145, k ? 'N₂、CO₂、O₂' : '干气', blue) +
          dim(199, 140, 319, 140, gray) +
          t(259, 122, '净减 30 mL') +
          band(
            184,
            [
              '哪些气体还在？',
              '水已除去，氮气不参与反应',
              '每 1 mL 乙烷使干气减少 2.5 mL',
              '乙烷 12 mL，氮气 12 mL',
            ][k],
            done
          ),
        205
      )
    }
    islandMissions['C02-4'] = {
      title: '高崖气枕舱',
      crew: 'flight',
      brief: '用气体的质量和体积校准舱内活塞',
      intro:
        '从海岸到高崖，同一份气体把活塞推到了不同的位置。按记录卡查温度和压强，复现仪器出厂时的校准读数。',
      observe: scene(
        '压强变了，气体少了吗',
        raw`两份氮气都是 $0.50\ \mathrm{mol}$，温度均为 $20\,^\circ\mathrm C$。第二份压强为第一份的一半。按理想气体近似，体积分别为 12、$24\ \mathrm L$。`,
        (_, done) => pair(false, done),
        choice(
          '哪一种说法与两次读数相符？',
          [
            '每摩尔气体所占体积能随压强改变',
            '第二份的分子数是第一份的两倍',
            '任意条件下每摩尔气体都占 22.4 升',
          ],
          [
            '两份气体的物质的量相同，体积却不同。',
            '题设已知两份均为 0.50 摩尔氮气，分子总数相同。',
            '每摩尔约 22.4 升有特定的温度、压强条件。',
          ],
          ['列出两份气体中已知相同的量。', '把体积分别除以对应的物质的量。', '算出的每摩尔体积相等吗？'],
          raw`气体摩尔体积 $V_\mathrm m=V/n$。两次分别为 24 和 $48\ \mathrm{L/mol}$。气体体积有意义的比较必须说明温度、压强。`
        )
      ),
      operate: bench(
        '让活塞对准十二升线',
        '选择气体和物质的量，再切换环境。表上给出了各条件下的气体摩尔体积，按所列近似值计算，忽略活塞摩擦。',
        {
          goal: raw`样品净质量 $14.0\ \mathrm g$，活塞读数 $12.0\ \mathrm L$。要同时达到两项。`,
          controls: [
            knob(
              '气体与摩尔质量',
              gases.map((s, i) => s + ' · ' + molar[i] + ' g/mol'),
              1
            ),
            knob(
              '物质的量',
              loads.map((x) => x.toFixed(2) + ' mol')
            ),
            knob('温度和压强', stations),
          ],
          picture: cylinder,
          meters: (v) => [
            ['净质量', reading(v).m.toFixed(1) + ' g'],
            ['体积', reading(v).V.toFixed(1) + ' L'],
          ],
          check: (v) => {
            const { m, V } = reading(v)
            if (m !== 14) return '净质量由气体种类和物质的量决定。单独改变外界压强，能让样品增重吗？'
            if (V !== 12) return '质量已符合要求。保留气体种类和物质的量，比较不同环境中的摩尔体积。'
            return true
          },
          hints: [
            '先固定环境，观察换一种气体会改变哪些读数。',
            raw`从 $m=nM$ 出发，找出总质量为 $14.0\ \mathrm g$ 的组合。`,
            raw`所需气体摩尔体积为 $V_\mathrm m=12.0\ \mathrm L/n$，在三种环境中寻找这个数值。`,
          ],
          pass: '0.50 摩尔氮气质量为 14.0 克。每摩尔占 24.0 升时，活塞恰好指向 12.0 升。换成相同物质的量的氧气，体积不变，质量增大。',
          submit: '复核校准值',
        }
      ),
      discover: scene(
        '同体积就一定同质量吗',
        raw`同温同压下，气体摩尔体积为 $24.0\ \mathrm{L/mol}$。气枕分别装入 $0.50\ \mathrm{mol}$ 氮气和氧气，净质量分别为 14、$16\ \mathrm g$。`,
        (_, done) => pair(true, done),
        choice(
          '气枕体积相同、质量不同，原因是什么？',
          ['分子数相同，氧分子比氮分子重', '氧气多装了一些，分子数更多', '氮气的摩尔体积更大'],
          [
            '同温同压的等体积理想气体含相同数目的分子。每个分子的质量可以不同。',
            '两份的物质的量相同。',
            '在给定的理想气体近似下，两者气体摩尔体积相同。',
          ],
          [
            '先核对温度和压强是否相同。',
            '每摩尔占的体积相同，两份物质的量相同。',
            '每摩尔氧气重 32 克，每摩尔氮气重 28 克。',
          ],
          '同温、同压、同体积的理想气体有相同的物质的量。质量取决于摩尔质量，混合气体则看平均摩尔质量。'
        )
      ),
      derive: scene(
        '先检查能否用气体摩尔体积',
        '比较体积前先核对物态和测量条件。以下气体都按理想气体近似。',
        relation,
        choice(
          raw`标准状况取 $0\,^\circ\mathrm C$、约 $101\ \mathrm{kPa}$。哪一种物质可以用 $22.4\ \mathrm{L/mol}$ 估算其摩尔体积？`,
          ['氮气', '液态水', '任何物质都可以'],
          [
            '标准状况下氮气处于气态。',
            '液态水不满足气体近似的前提。',
            '温度、压强符合要求后，还得判定该物质的物态。',
          ],
          ['这是气体摩尔体积的近似值。', '标准状况下有些物质处于液态或固态。', '结合题目明示的物态筛选。'],
          '给定温度、压强时要用该条件下的气体摩尔体积。液体的体积和质量通常通过密度联系。'
        ),
        choice(
          raw`同温同压，甲、乙两份气体分别占 $3.0\ \mathrm L$ 和 $9.0\ \mathrm L$。它们的物质的量之比是多少？`,
          ['$1:3$', '$3:1$', '缺少各自的摩尔质量，无法判断'],
          [
            '体积是几倍，物质的量就是几倍。',
            '题目要求甲比乙，先写甲。',
            '体积换算成物质的量只需要气体摩尔体积。',
          ],
          [
            raw`把两份的体积都写成 $nV_\mathrm m$。`,
            '相同温度和压强下，两份气体的摩尔体积相同。',
            '将相同的因子约去。',
          ],
          raw`$\dfrac{V_1}{V_2}=\dfrac{n_1V_\mathrm m}{n_2V_\mathrm m}=\dfrac{n_1}{n_2}$。同一条件下参加反应的气体体积比也等于化学计量数之比。`
        ),
        choice(
          raw`氮气和氧气的摩尔质量分别为 28、$32\ \mathrm{g/mol}$。同温同压下，它们的密度比是多少？`,
          ['$7:8$', '$8:7$', '$1:1$'],
          [
            '体积相同，密度之比等于质量之比。',
            '先写氮气的质量，再写氧气的质量。',
            '分子数相同，单个分子的质量不同。',
          ],
          [raw`密度 $\rho=m/V$。`, '两者都取 1 摩尔，所占体积相同。', '同体积的质量比就是 $28:32$。'],
          raw`$\rho=\dfrac{nM}{nV_\mathrm m}=\dfrac{M}{V_\mathrm m}$。同温同压下，气体密度比等于摩尔质量之比。`
        )
      ),
      guide: scene(
        '除水后少了多少气体',
        raw`乙烷和氮气共 $24\ \mathrm{mL}$，另有 $48\ \mathrm{mL}$ 氧气。乙烷完全燃烧，氧气有剩余。冷却并除去水，干气为 $42\ \mathrm{mL}$。体积均按同温同压折算，氮气不反应。`,
        after,
        choice(
          raw`已知 $\ce{2C2H6 + 7O2 -> 4CO2 + 6H2O}$，不计气体损失。最终干气有哪些？`,
          [
            raw`$\ce{N2}$、$\ce{CO2}$、$\ce{O2}$`,
            raw`只有 $\ce{CO2}$ 和 $\ce{O2}$`,
            raw`$\ce{N2}$、$\ce{CO2}$、$\ce{H2O}$、$\ce{O2}$`,
          ],
          [
            '保留不反应的气体、气态产物和剩余反应物。',
            '氮气虽然没有出现在反应方程式中，仍保留在混合气里。',
            '水已经除去，不能计入干气体积。',
          ],
          ['先从产物中剔除水。', '题目说明有一种反应物过量。', '还要把起初没有参加反应的气体算进去。'],
          '反应前后都有的氮气量不变。算体积差时，它可以直接消去。'
        ),
        numeric(
          raw`每消耗 $1\ \mathrm{mL}$ 乙烷，除水后的气体总体积比反应前减少多少毫升？`,
          2.5,
          'mL',
          '气体退出的有乙烷和氧气，补进的有二氧化碳。求减少量时两者相减。',
          [
            '把反应方程式的系数都除以 2。',
            '每消耗 1 毫升乙烷，消耗 3.5 毫升氧气。',
            '从消耗的气体总体积里扣去新生成的 2 毫升二氧化碳。',
          ],
          raw`净减少量为 $1+3.5-2=2.5\ \mathrm{mL}$。水被除去，不计入新生成的干气。`
        ),
        numeric(
          '原混合气体中有多少毫升乙烷？',
          12,
          'mL',
          '先求总共减少的气体体积，再换算出消耗的乙烷体积。',
          [
            '初始气体包含混合气和氧气。',
            '用初始总体积减去干气体积。',
            '每 1 毫升乙烷对应 2.5 毫升的体积减少量。',
          ],
          raw`乙烷为 $(24+48-42)/2.5=12\ \mathrm{mL}$。核验干气中氮气为 12、二氧化碳为 24、剩余氧气为 $6\ \mathrm{mL}$，总计正确。`
        )
      ),
    }
  }

  {
    // Sight line: a front mark at x = 234, eye at x = 150, center of neck
    // at x = 276. Tilting the view up/down by 30 px therefore shifts the
    // apparent position of the mark at the meniscus by exactly 15 px.
    const take = [25, 35, 40, 50],
      stance = ['抬高', '齐平', '降低']
    function inspect([i, j, k]) {
      return {
        eyeY: 66 + j * 30,
        lowY: 111 - k * 15,
        sightY: 111 - j * 15,
        volume: 250 + (k - 1) * 0.2,
        c: take[i] / (250 + (k - 1) * 0.2),
      }
    }
    function neck(j, k) {
      const { eyeY, lowY, sightY } = inspect([0, j, k])
      return (
        r(234, 38, 84, 116, '#e3f5f6') +
        p('M234 ' + (lowY - 17) + ' q42 34 84 0 V154 H234Z', 'none', 0, '#9bd7e1') +
        p('M234 ' + (lowY - 17) + ' q42 34 84 0', blue, 2.3) +
        rep(2, (u) => r(232 + 84 * u, 37, 4, 118, edge) + r(236 + 77 * u, 38, 2, 115, white)) +
        p('M131 ' + eyeY + 'q17 -20 35 0 q-18 20 -35 0Z', edge, 1.5, white) +
        dot(150, eyeY, 6, pine) +
        dot(152, eyeY - 2, 1.8, white) +
        dash(150, eyeY, 276, sightY, brick, 1.7, '4 3') +
        r(221, 94.8, 27, 2.4, brick) +
        dot(276, lowY, 3.6, blue) +
        dash(276, 43, 276, 151, gray, 1, '2 3') +
        t(155, 44, '眼位', gray, 13) +
        t(276, 24, '瓶颈放大图')
      )
    }
    function reading(v, done) {
      const [i, j, k] = v,
        { volume, sightY, lowY } = inspect(v)
      return plate(
        '取 ' +
          take[i] +
          ' 毫升原液。眼位' +
          stance[j] +
          '，实际总体积 ' +
          volume.toFixed(1) +
          ' 毫升。视线穿过近侧刻度到达瓶颈中心时，在凹液面最低点' +
          (sightY === lowY ? '处' : sightY < lowY ? '上方' : '下方') +
          '。' +
          (done ? '视线水平且液面最低点与刻度相切。' : ''),
        row(63, 26, 100, '原液体积', ink, ice) +
          panel(33, 44, 60, 111, steel) +
          r(39, 49, 48, 100, '#edf8f8') +
          r(39, 149 - 2 * take[i], 48, 2 * take[i], '#9bd7e1') +
          rep(11, (u) => r(39, 148 - 10 * u, u % 2 ? 8 : 15, 1.5, edge)) +
          t(63, 177, take[i] + ' mL', blue, 15) +
          split(114, 17, 172) +
          neck(j, k) +
          dot(135, 172, 3, blue) +
          t(185, 177, '液面最低点', blue, 13) +
          r(244, 170, 20, 3, brick) +
          t(305, 177, '瓶颈刻度', brick, 13) +
          (done
            ? band(208, '看准凹液面最低点，平视刻度', true)
            : note('视线从眼睛穿过近侧刻度延伸至瓶颈中心', 208)),
        226
      )
    }
    function before(done) {
      return plate(
        '两种配法。甲加 250 毫升水，乙把溶液定容至 250 毫升。' + (done ? '乙控制溶液总体积。' : ''),
        t(92, 26, '甲 · 加定量水') +
          t(268, 26, '乙 · 定容') +
          vessel(92, 164, 95, 92, 0.78, 'water') +
          volumetric(268, 164, 'water', 1.12, 0, false) +
          shelf(19, 165, 341, 8, 'slate') +
          t(92, 195, '水 250 mL', ink) +
          t(268, 195, '溶液 250 mL', ink) +
          (done ? band(222, '计算浓度用溶液的总体积', true) : note('相同质量的氯化钠，两种配制方式', 222)),
        238
      )
    }
    function see(done) {
      return plate(
        '俯视近侧刻度时，视线向下，凹液面最低处看起来恰好在刻度上。' + (done ? '实际最低点低于刻度。' : ''),
        neck(0, 0) +
          t(61, 37, '向下看', edge, 15) +
          volumetric(61, 156, 'water', 0.93, 4, false) +
          (done ? dash(247, 96, 314, 96, brick, 1.8) + dim(300, 96, 300, 111, brick, 3) : '') +
          band(186, done ? '实际液面偏低，溶液总体积偏小' : '红线指向近侧刻度，蓝点是液面最低点', done),
        206
      )
    }
    function transfer(i, done) {
      if (i === 0)
        return plate(
          '稀释前后溶质没有损失。' + (done ? '两份溶液中的溶质的物质的量相同。' : ''),
          vessel(
            90,
            141,
            83,
            69,
            0.45,
            'water',
            rep(4, (j) => ball(19 + 16 * j, 54, 4, 'jade')),
            false
          ) +
            arrow(144, 103, 208, 103, teal) +
            t(176, 89, '加水') +
            vessel(
              265,
              141,
              105,
              105,
              0.87,
              'water',
              rep(4, (j) => ball(27 + 47 * (j % 2), 41 + 35 * Math.floor(j / 2), 4, 'jade')),
              false
            ) +
            t(90, 167, 'c₁、V₁') +
            t(265, 167, 'c₂、V₂') +
            band(198, done ? '稀释前后　c₁V₁ = c₂V₂' : '绿球代表所含溶质，数量为示意', done),
          217
        )
      const clue = ['', '有溶液残留在烧杯里', '摇匀后瓶塞与瓶壁沾有溶液'][i]
      return plate(
        clue + (done ? (i === 1 ? '，转入的溶质减少。' : '，再加水使总体积增大。') : ''),
        (i === 1
          ? vessel(
              94,
              144,
              86,
              79,
              0.08,
              'water',
              rep(3, (j) => dot(12 + j * 31, 73, 3, sea)),
              false
            )
          : volumetric(94, 144, 'water', 1, 4) + dot(92, 47, 1.5, teal) + dot(98, 53, 1.8, teal)) +
          arrow(147, 103, 206, 103, teal) +
          t(177, 87, i === 1 ? '未洗涤' : '又加水', brick, 14) +
          volumetric(266, 144, 'water', 1, 0) +
          shelf(19, 145, 341, 8, 'slate') +
          band(178, clue) +
          (done
            ? band(207, i === 1 ? 'n 变小，V 不变' : 'n 不变，V 变大', true)
            : note('追踪溶质的量与溶液体积', 207)),
        224
      )
    }
    function labelData(i, done) {
      const k = i + Number(done)
      return plate(
        '需要 450 毫升稀葡萄糖溶液。原液质量分数 18.0%，密度 1.08 克每毫升。' +
          (k ? '容量瓶 500 毫升。' : '') +
          (k >= 2 ? '原液浓度 1.08 摩尔每升。' : '') +
          (k === 3 ? '应量取原液 25 毫升。' : ''),
        panel(25, 32, 96, 108, 'slate') +
          panel(49, 12, 47, 22, 'slate') +
          chip(30, 37, 86, 99, ice, 4) +
          t(73, 59, '葡萄糖') +
          t(73, 89, '18.0%', pine, 17) +
          t(73, 120, '1.08 g/mL', blue, 13) +
          arrow(137, 92, 206, 92, teal) +
          volumetric(275, 136, 'water', 1, 0) +
          t(275, 160, k ? '500 mL' : '选择规格') +
          ledger(
            19,
            175,
            322,
            [
              ['原液浓度', k >= 2 ? '1.08 mol/L' : '？'],
              ['所需原液体积', k === 3 ? '25 mL' : '？'],
            ],
            i - 1
          ),
        242
      )
    }
    islandMissions['C02-5'] = {
      title: '淡水站标液室',
      crew: 'tower',
      brief: '量取原液，调整视线，把液面定在刻度线上',
      intro: '淡水站两次配出的氯化钠溶液浓度不一致，称量记录却完全相同。请核对取液量和容量瓶上那条细线。',
      observe: scene(
        '把水量准就够了吗',
        raw`两组各称取相同质量的氯化钠来配制 $250\ \mathrm{mL}$ 溶液。甲直接加入 $250\ \mathrm{mL}$ 水，乙溶解并恢复至室温后定容。`,
        (_, done) => before(done),
        choice(
          '哪组控制了物质的量浓度计算中所需的体积？',
          ['乙，容量瓶中的溶液总体积', '甲，所加水的体积', '两组都可以，溶质是固体时不占溶液体积'],
          [
            '物质的量浓度的分母是溶液体积。',
            '把 250 毫升水加入固体，所得溶液未必正好是 250 毫升。',
            '溶解会改变粒子的分布及相互作用，不能直接把溶液体积看成原水的体积。',
          ],
          [
            '想一想，每升溶液含多少摩尔溶质，量的是谁的体积？',
            '溶液包括溶质和溶剂。',
            '容量瓶上的刻度对应瓶中全部液体的体积。',
          ],
          raw`物质的量浓度 $c=n/V$。当 $n$ 的单位为摩尔、$V$ 的单位为升时，$c$ 的单位为 $\mathrm{mol/L}$。`
        )
      ),
      operate: bench(
        '把蓝点定在标线上',
        raw`用 $1.00\ \mathrm{mol/L}$ 的氯化钠原液稀释，室温下在 $250\ \mathrm{mL}$ 容量瓶中定容。图中放大了液面差，每次改变选项都模拟重新配制。`,
        {
          goal: raw`配得 $0.160\ \mathrm{mol/L}$ 溶液。视线水平通过刻度和凹液面最低点。`,
          controls: [
            knob(
              '移取原液',
              take.map((x) => x + ' mL'),
              1
            ),
            knob('眼睛相对刻度的位置', stance),
            knob('最后加水至', ['位置一', '位置二', '位置三']),
          ],
          picture: reading,
          meters: (v) => {
            const { c, lowY, sightY } = inspect(v)
            return [
              ['从眼位看液面', lowY === sightY ? '似与刻度齐平' : lowY > sightY ? '偏低' : '偏高'],
              ['复测浓度', c.toFixed(4) + ' mol/L'],
            ]
          },
          check: (v) => {
            const [i, j, k] = v
            if (j !== 1)
              return j === k
                ? '斜看时液面也可能看似齐平。眼睛移到刻度高度再核对。'
                : '先把视线调成水平，消除读数时的视差。'
            if (k !== 1)
              return k
                ? '已经超过刻度，不能吸回多余的溶液。请在模拟中重新配制。'
                : '蓝点还在刻度下方，试着使液面再升高一些。'
            return take[i] === 40 ? true : '液面已对准。稀释前后溶质的物质的量相等，再检查原液取了多少。'
          },
          hints: [
            '看红线从近侧刻度向瓶内延伸的方向。先让眼睛与刻度等高。',
            '凹液面的最低点要恰好落在水平视线上，定容后体积才准确。',
            raw`按 $1.00\times V_\text{原}=0.160\times250$ 求取液毫升数。`,
          ],
          pass: '取 40.0 毫升原液，稀释并定容至 250 毫升，再塞紧瓶塞，反复倒转摇匀。实际配制若超过刻度，应重新配制。',
          submit: '交叉复测',
        }
      ),
      discover: scene(
        '看似齐平，实际偏向哪边',
        '保持溶质的物质的量不变。某次定容时眼睛高于刻度，透过瓶颈近侧刻度看，凹液面最低点似乎恰好与刻度相切。',
        (_, done) => see(done),
        choice(
          '这次配制的溶液浓度将怎样变化？',
          ['偏大', '偏小', '不变'],
          [
            '俯视时实际液面低于刻度，溶液体积偏小。',
            '若仰视到看似齐平，实际液面才会偏高。',
            '视线倾斜，近处的刻度与远处的最低点看似齐平，实际高度不同。',
          ],
          [
            '沿红线从眼睛经过刻度，一直看到瓶颈中央。',
            '视线向下倾斜。在瓶颈中央，蓝点比刻度的水平位置高还是低？',
            raw`用 $c=n/V$ 检查体积误差对浓度的影响。`,
          ],
          '俯视定容使实际体积偏小，浓度偏大。仰视则相反。遇到量筒读数一类问题，要先分清是读已有体积，还是调液面至指定读数。'
        )
      ),
      derive: scene(
        '分别追踪溶质和体积',
        '判断配制误差时，先看有多少溶质真正进入瓶中，再看最后的溶液总体积。其他操作均正确。',
        transfer,
        choice(
          '同一种溶液加水稀释，不发生反应，溶质没有损失。哪一式成立？',
          [raw`$c_1V_1=c_2V_2$`, raw`$c_1/V_1=c_2/V_2$`, raw`$c_1V_2=c_2V_1$`],
          [
            '浓度乘溶液体积，表示溶质的物质的量。',
            '体积增大时浓度减小，二者的比值不能保持不变。',
            '同一状态的浓度应乘该状态的体积，不能交叉相乘。',
          ],
          [
            '找稀释前后不变的量。',
            '把浓度定义移项，写出溶质的物质的量。',
            '用稀释前后的两组浓度和体积，分别表示这个量。',
          ],
          raw`$n=cV$。当两边的体积用相同单位时，可以直接代入稀释等式。单独求摩尔数时要配合浓度单位换算。`
        ),
        choice(
          '先在烧杯中溶解，冷却至室温后转移、定容。若烧杯和玻璃棒上还沾着溶液却未洗涤，结果怎样？',
          ['进入容量瓶的溶质减少，浓度偏低', '最后加的水多，溶质也相应增多', '定容体积相同，浓度一定相同'],
          [
            '有一部分溶质没有转到容量瓶中。',
            '补的是蒸馏水，不能补回已经损失的溶质。',
            '还要看进入容量瓶的溶质的物质的量。',
          ],
          [
            '看沾在容器上的液体是水还是溶液。',
            '未洗涤会使其中的溶质留在原处。',
            '体积相同时，浓度与溶质的物质的量成正比。',
          ],
          '应用蒸馏水洗涤烧杯内壁和玻璃棒 2 至 3 次，洗液一并转入容量瓶。容量瓶中原来若有少量蒸馏水，定容准确时不影响浓度。'
        ),
        choice(
          '准确完成定容并摇匀，发现瓶颈液面略低于刻度。此时应该怎样做？',
          ['保持现状，不再补水', '再次加水至刻度', '倒回烧杯中加热蒸发后再定容'],
          [
            '部分溶液附在瓶塞和瓶壁上，溶液并未因此损失。',
            '原先的体积已经准确，补水会额外增加总体积。',
            '额外转移和加热会引入新的误差，也没有必要。',
          ],
          [
            '回想液面下降出现在什么操作之后。',
            '摇匀时有液体附着在瓶颈内壁和瓶塞上。',
            '所有溶质和溶液仍在瓶内。额外加水后哪一个量会改变？',
          ],
          '定容后再补水会使溶质的物质的量不变、溶液体积增大，导致浓度偏低。'
        )
      ),
      guide: scene(
        '从质量分数读到取液量',
        raw`需 $450\ \mathrm{mL}$ 浓度为 $0.0540\ \mathrm{mol/L}$ 的葡萄糖溶液。原液质量分数为 $18.0\%$，密度为 $1.08\ \mathrm{g/mL}$，葡萄糖摩尔质量为 $180\ \mathrm{g/mol}$。`,
        labelData,
        choice(
          '只能配制一次，希望剩余尽量少。在以下容量瓶中，选哪一个？',
          ['500 mL', '250 mL', '1000 mL'],
          [
            '这是给定规格中能一次配足的最小者。',
            '只能定容到 250 毫升，不够所需体积。',
            '能配足，但会比用 500 毫升容量瓶剩下更多。',
          ],
          ['容量瓶只有一条定容刻度。', '所选规格至少要能配足所需体积。', '在能配足的规格中选最小的。'],
          '按 500 毫升计算用量。取用所需的 450 毫升时，从已摇匀的成品中量取。'
        ),
        numeric(
          '先算原液的物质的量浓度，单位为摩尔每升。',
          1.08,
          'mol/L',
          '质量分数乘的是溶液质量。先把一升原液的体积换成毫升再用密度。',
          [
            '设想取出整整 1 升原液。',
            raw`$1000\ \mathrm{mL}$ 原液的质量为 $1080\ \mathrm g$。`,
            '乘质量分数得到葡萄糖质量，再除以摩尔质量。',
          ],
          raw`$1\ \mathrm L$ 原液含葡萄糖 $1080\times0.180=194.4\ \mathrm g$，所以 $c=194.4/180=1.08\ \mathrm{mol/L}$。`
        ),
        numeric(
          '应准确量取多少毫升原液来配制这一瓶溶液？',
          25,
          'mL',
          '代入稀释等式时，稀释后的体积应选容量瓶的标定值。',
          [
            '所需溶质全部由移取的原液提供。',
            '左右两边都用毫升表示体积。',
            raw`$1.08V_\text{原}=0.0540\times500$。`,
          ],
          raw`$V_\text{原}=25.0\ \mathrm{mL}$。核对两边的溶质的物质的量，均为 $0.0270\ \mathrm{mol}$。`
        )
      ),
    }
  }

  // C03 • Evidence for iron oxidation states and alloy selection
  {
    const treatments = ['原样', '全部氧化', '全部还原'],
      levels = [0, 2, 4, 6],
      ferric = [2, 6, 0]
    function assayTube(x, y, n) {
      return tube(x, y, n === 6 ? '#a62726' : n === 2 ? '#ea7264' : 'water', 74, 34, 0.74)
    }
    function scanner([i, j, k], done) {
      const result = [ferric[i], ferric[j]]
      return plate(
        '先按所选方式处理，再加入硫氰酸钾显色。甲管读出 ' +
          result[0] +
          ' 份三价铁，乙管读出 ' +
          result[1] +
          ' 份三价铁。记录原有二价铁 ' +
          levels[k] +
          ' 份。' +
          (done ? '两次读数之差就是原有二价铁的量。' : ''),
        rep(2, (u) => {
          const x = 17 + 170 * u,
            n = result[u]
          return (
            row(x + 78, 24, 155, '甲乙'[u] + ' · ' + treatments[u ? j : i], ink, ice) +
            panel(x, 37, 155, 109, steel, 5) +
            chip(x + 6, 43, 59, 97, '#ecfaf7', 4) +
            assayTube(x + 36, 127, n) +
            r(x + 71, 46, 78, 90, ink) +
            rep(6, (q) => r(x + 81, 100 - 8 * q, 58, 6, q < n ? '#ffb375' : '#385960')) +
            t(x + 110, 127, n + ' 份', white, 16)
          )
        }) +
          t(70, 175, '记录 Fe²⁺') +
          counter(125, 162, levels[k], 6, 'jade', 21) +
          t(297, 175, levels[k] + ' 份', pine, 16) +
          (done
            ? band(207, '原样中 Fe²⁺ 的量为总铁量减去原有 Fe³⁺ 的量', true)
            : note('显示格数由标准液校准，液体颜色为示意', 207)),
        225
      )
    }
    function record(done, paired) {
      return plate(
        paired
          ? '分别从只含三价铁的样品和只含二价铁的样品取样，完全氧化后分别加硫氰酸钾，都显红色。' +
              (done ? '只测氧化后的样品不能区分原有价态。' : '')
          : '未知样品先被完全氧化，再用硫氰酸钾检验，显红色。' + (done ? '红色不能说明样品最初的价态。' : ''),
        rep(paired ? 2 : 1, (k) => {
          const y = paired ? 75 + 84 * k : 112
          return (
            row(55, y - 24, 91, paired ? (k ? '仅 Fe²⁺' : '仅 Fe³⁺') : '未知样', ink, ice, 15) +
            arrow(109, y - 29, 162, y - 29, teal) +
            t(135, y - 41, '氧化', edge, 13) +
            tube(190, y, '#f8e5a4', 64, 38, 0.72, done ? t(1, -19, 'Fe³⁺', ink, 13) : '') +
            arrow(216, y - 29, 279, y - 29, teal) +
            t(248, y - 41, '加 KSCN', edge, 13) +
            tube(310, y, '#c23535', 64, 30, 0.72)
          )
        }) + band(paired ? 187 : 150, done ? '相同的结果可以有不同的起点' : '只记录了氧化后的显色结果', done),
        paired ? 205 : 168
      )
    }
    function rust(done) {
      return plate(
        '新生成的氢氧化亚铁沉淀开始近白色，在空气中转为灰绿色，最后为红褐色。' +
          (done ? '二价铁被氧化成三价铁。' : ''),
        rep(3, (j) => {
          const x = 65 + 115 * j,
            c = ['#ffffff', '#96aca1', '#a44f2d'][j]
          return (
            t(x, 26, ['刚生成', '接触空气', '最终'][j]) +
            vessel(x, 120, 79, 75, 0.8, 'water', sediment(4, 72, 71, 25, c, '#c0c6b7'), false) +
            t(x, 151, ['近白色', '灰绿色', '红褐色'][j], j === 2 ? brick : ink) +
            (j < 2 ? arrow(x + 46, 82, x + 67, 82, gray) : '')
          )
        }) +
          shelf(16, 121, 344, 7, 'slate') +
          band(184, done ? '4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃' : '含铁沉淀在空气中变色', done),
        204
      )
    }
    function iron(i, done) {
      const k = i + Number(done)
      return plate(
        '金属铁和铁离子反应，都转化成亚铁离子。' +
          (k ? '一个铁原子失去两个电子。' : '') +
          (k >= 2 ? '有两个铁离子各得到一个电子。' : '') +
          (k === 3 ? '两条来源共生成三个亚铁离子。' : ''),
        row(67, 39, 111, 'Fe', ink, ice, 18) +
          arrow(134, 35, 224, 35, brick) +
          row(292, 39, 112, 'Fe²⁺', pine, fog, 17) +
          t(179, 59, k ? '失 2e⁻' : '失 ？', brick, 14) +
          rep(k >= 2 ? 2 : 1, (j) => {
            const y = 95 + 48 * j
            return (
              row(67, y, 111, 'Fe³⁺', ink, ice, 17) +
              arrow(134, y - 4, 224, y - 4, teal) +
              row(292, y, 112, 'Fe²⁺', pine, fog, 17) +
              t(179, y + 20, '得 1e⁻', pine, 14)
            )
          }) +
          band(196, k === 3 ? 'Fe + 2Fe³⁺ → 3Fe²⁺' : '把两条来源的 Fe²⁺ 都算进去', done),
        214
      )
    }
    function ore(i, done) {
      const k = i + Number(done)
      return plate(
        '样品只含氧化亚铁和氧化铁。隔绝空气溶解，铁总量 20 毫摩尔。铜把全部三价铁还原为二价铁，溶去 0.320 克。' +
          (k ? '消耗铜 5 毫摩尔。' : '') +
          (k >= 2 ? '原有 10 毫摩尔铁离子。' : '') +
          (k === 3 ? '氧化铁原有 5 毫摩尔。' : '') +
          (k === 4 ? '氧化亚铁原有 10 毫摩尔。' : ''),
        band(25, '铁原子合计 20 mmol') +
          rep(2, (j) => {
            const x = 95 + 170 * j
            return (
              row(x, 65, 139, j ? 'Fe₂O₃' : 'FeO', j ? brick : edge, j ? warm : ice, 16) +
              arrow(x, 76, x, 108, gray) +
              t(x, 131, j ? 'Fe³⁺' : 'Fe²⁺', ink, 16) +
              t(x, 154, j ? (k >= 2 ? '10 mmol' : '？') : k === 4 ? '10 mmol' : '？', pine)
            )
          }) +
          ledger(15, 171, 330, [
            ['溶解的铜', k ? '5 mmol' : '0.320 g'],
            ['原样 Fe₂O₃', k >= 3 ? '5 mmol' : '？'],
          ]),
        238
      )
    }
    islandMissions['C03-1'] = {
      title: '铁泉观测屋',
      crew: 'tower',
      brief: '用两管水样区分原有的二价铁和三价铁',
      intro:
        '山路旁的泉水送到了观测屋。旧记录中只有一管红色的检验结果，必须查明这份记录能不能还原泉水原来的成分。',
      observe: scene(
        '显红色发生在哪一步',
        raw`样品中的铁只以 $\ce{Fe^2+}$、$\ce{Fe^3+}$ 形式存在。旧记录注明，先将二价铁全部氧化成三价铁，再加 $\ce{KSCN}$ 溶液，溶液显红色。无其他干扰。`,
        (_, done) => record(done, false),
        choice(
          raw`已知 $\ce{Fe^3+}$ 与 $\ce{SCN-}$ 显红色。凭这份记录能证明原样已有 $\ce{Fe^3+}$ 吗？`,
          [
            '不能，检出的三价铁可能全部由二价铁转化而来',
            '能，显红色就是原样含三价铁的证据',
            '能，氧化处理不会改变铁的价态',
          ],
          [
            '检验只能直接反映显色那一刻的价态。',
            '从取样到显色之间还进行了一次氧化。',
            '氧化正是把原来的二价铁变成三价铁。',
          ],
          [
            '先分清取样、氧化、显色三件事的顺序。',
            '如果原样中只有二价铁，氧化后会得到哪种离子？',
            '这种起点不同的样品在最后也能显红色吗？',
          ],
          '一次处理若把两种待区分的粒子变成同一种，就会丢失原有组成的信息。保留一份未处理的原样作对照。'
        )
      ),
      operate: bench(
        '在显色前分出两管',
        raw`两管各取同量原样。“全部氧化”使铁全变为 $\ce{Fe^3+}$，“全部还原”使铁全变为 $\ce{Fe^2+}$。再用 $\ce{KSCN}$ 显色，读数为每管显色前的三价铁份数，忽略干扰。`,
        {
          goal: '用甲测原有三价铁，用乙测总铁，并记下每管原有的二价铁份数。',
          controls: [
            knob('甲管显色前', treatments, 1),
            knob('乙管显色前', treatments, 2),
            knob(
              '记录原有二价铁',
              levels.map((n) => n + ' 份')
            ),
          ],
          picture: scanner,
          meters: ([i, j]) => [
            ['甲管三价铁', ferric[i] + ' 份'],
            ['乙管三价铁', ferric[j] + ' 份'],
          ],
          check: ([i, j, k]) =>
            i
              ? '甲管的铁已经改变价态。哪种做法能保留原有三价铁的量？'
              : j !== 1
                ? '乙管要让原样中每个铁原子都能参与显色。读数器认得哪种价态？'
                : levels[k] !== 4
                  ? '总铁包括原有的三价铁和二价铁。两管是等量原样，比较读数之差。'
                  : true,
          hints: [
            '仪器只测加显色剂时的三价铁。',
            '保留一份原样，另一份把所有铁转成可显色的价态。',
            '两管的总铁量相等。用乙管测得的总铁量扣掉甲管中原来的三价铁。',
          ],
          pass: '每管原有三价铁 2 份，总铁 6 份，差值 4 份来自原有二价铁。实际比色测量还需固定酸度、显色剂用量和体积，并用标准溶液校准。',
          submit: '核对泉水记录',
        }
      ),
      discover: scene(
        '选择能区分起点的证据',
        '再看两份已知样品，甲只有三价铁，乙只有二价铁，两份总铁量相等。全部氧化后再显色，两者都呈红色。',
        (i, done) => (i ? rust(done) : record(done, true)),
        choice(
          '只想区分这两份已知样品，怎样改变实验最直接？',
          [
            raw`另取两份原样，分别直接加 $\ce{KSCN}$ 溶液`,
            '先把两份样品都完全还原，再显色',
            '把氧化时间延长后再分别显色',
          ],
          [
            '只有原先含三价铁的一份会直接显红色。',
            '两份都会变为二价铁，原来的差别仍被抹去。',
            '已经全部氧化，延长时间也不能还原原有信息。',
          ],
          [
            '目标是保留原有价态差别。',
            '氧化后两份样品中的铁都变成了三价铁。',
            '哪一步可以在不预先改变价态的条件下检出三价铁？',
          ],
          '若未知样品本来就有三价铁，直接显红色不能证明没有二价铁。要确认二价铁，还需额外证据。'
        ),
        choice(
          raw`另一次记录中，新生成的 $\ce{Fe(OH)2}$ 在空气中由近白色经灰绿色变为红褐色，最终为 $\ce{Fe(OH)3}$。为什么取样后不宜久置？`,
          [
            '空气中的氧气可使二价铁被氧化',
            '空气中的氧气可使三价铁被还原',
            '两种沉淀中铁的化合价相同，只是颜色变化',
          ],
          [
            '铁从 +2 价升到 +3 价，氧气起氧化作用。',
            '氧气接受电子，不能解释铁得到电子。',
            '每个氢氧根带一个单位负电荷，从化学式可判断铁的化合价不同。',
          ],
          [
            '看沉淀中氢氧根的个数。',
            '前者铁为 +2 价，后者铁为 +3 价。',
            '比较接触空气前后，外界提供了哪种常见氧化剂？',
          ],
          raw`$\ce{4Fe(OH)2 + O2 + 2H2O -> 4Fe(OH)3}$。二价铁可能在取样和检验之间就发生氧化，原样证据会因此改变。`
        )
      ),
      derive: scene(
        '同一种产物有两个来源',
        raw`用铁粉将 $\ce{Fe^3+}$ 还原为 $\ce{Fe^2+}$。忽略其他反应，铁粉中参与反应的铁原子也转化为 $\ce{Fe^2+}$。`,
        iron,
        numeric(
          '一个铁原子变成一个亚铁离子，失去几个电子？',
          2,
          '个',
          '从铁粉中的中性铁原子出发，终点为 +2 价。',
          ['单质中铁的化合价是 0。', '亚铁离子带两个单位正电荷。', '化合价升高多少，该原子就失去几个电子。'],
          raw`$\ce{Fe -> Fe^2+ + 2e-}$。每消耗一个铁原子，溶液中就多一个来自铁粉的亚铁离子。`
        ),
        numeric(
          '这些电子能把几个三价铁离子还原为亚铁离子？',
          2,
          '个',
          '一个三价铁离子降低一个价态。不要把 +3 当成需要得到的电子数。',
          [
            '注意这里的终点仍是离子。',
            '每个三价铁离子从 +3 降到 +2。',
            '总失电子数除以每个三价铁离子得电子数。',
          ],
          raw`$\ce{2Fe^3+ + 2e- -> 2Fe^2+}$。这两个亚铁离子来自原来溶液中的铁离子。`
        ),
        choice(
          '把两行变化相加，净离子方程式是哪一个？',
          [
            raw`$\ce{Fe + 2Fe^3+ -> 3Fe^2+}$`,
            raw`$\ce{Fe + 2Fe^3+ -> 2Fe^2+}$`,
            raw`$\ce{Fe + Fe^3+ -> 2Fe^2+}$`,
          ],
          [
            '两个离子被还原，另一个原子被氧化，合计三个亚铁离子。',
            '漏掉了来自铁粉的那个亚铁离子。',
            '铁原子个数相等，但总电荷左边 +3、右边 +4。',
          ],
          [
            '电子只在两行之间传递，相加后要消去。',
            '先数所有反应物中的铁原子。',
            '用产物的离子个数同时核对原子和电荷。',
          ],
          '原溶液中的铁总量不一定等于反应后溶液中的铁总量。若用铁粉还原，必须计入进入溶液的铁。'
        )
      ),
      guide: scene(
        '换用不含铁的还原剂',
        raw`仅含 $\ce{FeO}$、$\ce{Fe2O3}$ 的样品隔绝空气溶于稀硫酸，总铁为 $20.0\ \mathrm{mmol}$。加铜使三价铁全部变为二价铁，铜只变为 $\ce{Cu^2+}$，消耗 $0.320\ \mathrm g$。无其他反应。`,
        ore,
        numeric(
          raw`$M(\ce{Cu})=64\ \mathrm{g/mol}$。消耗铜多少毫摩尔？`,
          5,
          'mmol',
          '质量除以摩尔质量先得到摩尔数。要求填写的是毫摩尔数。',
          [
            '用给出的消耗量，不需要知道铜的投入量。',
            raw`$n=m/M$。`,
            raw`$1\ \mathrm{mol}=1000\ \mathrm{mmol}$。`,
          ],
          raw`$0.320/64=0.00500\ \mathrm{mol}=5.00\ \mathrm{mmol}$。`
        ),
        numeric(
          '与铜反应前，溶液中有多少毫摩尔三价铁离子？',
          10,
          'mmol',
          '铜失去两个电子，一个三价铁离子只得到一个电子。',
          [
            '铜的化合价从 0 升到 +2。',
            '列式时，让铜失去的电子总数等于三价铁得到的电子总数。',
            raw`$2n(\ce{Cu})=n(\ce{Fe^3+})$。`,
          ],
          raw`$\ce{Cu + 2Fe^3+ -> Cu^2+ + 2Fe^2+}$，所以原有三价铁为 $10.0\ \mathrm{mmol}$。铜没有引入新的铁元素。`
        ),
        numeric(
          '原样中有多少毫摩尔氧化铁？',
          5,
          'mmol',
          '每个氧化铁化学式单位中有两个三价铁离子。分清铁元素与氧化铁的物质的量。',
          [
            raw`写出氧化铁的化学式 $\ce{Fe2O3}$。`,
            '与稀硫酸反应时铁的价态不变。',
            '三价铁的物质的量除以化学式中铁原子的个数。',
          ],
          raw`$n(\ce{Fe2O3})=10.0/2=5.00\ \mathrm{mmol}$。`
        ),
        numeric(
          '原样中又有多少毫摩尔氧化亚铁？',
          10,
          'mmol',
          '用总铁量减去氧化铁贡献的铁元素的量。不要直接减去氧化铁的物质的量。',
          [
            '两种氧化物共同贡献 20.0 毫摩尔铁。',
            '氧化铁已贡献 10.0 毫摩尔铁。',
            '氧化亚铁中铁和氧的原子个数比为一比一。',
          ],
          raw`$n(\ce{FeO})=20.0-2\times5.00=10.0\ \mathrm{mmol}$。把两个结果折回铁原子数，恰与样品总铁量一致。`
        )
      ),
    }
  }

  {
    // Each of these fictional strips has the same length and width. Listed
    // test results already include safety allowance. No engineering ratings.
    const materials = ['铝合金', '钢', '钛合金'],
      shade = [pearl, steel, zinc],
      thickness = [1, 2, 3, 4]
    const perMM = [5.6, 15.6, 9],
      lost = [1, 0.5, 0.1],
      capacity = [1.6, 4, 3]
    const result = ([i, k]) => {
      const d = thickness[k],
        remain = d - lost[i]
      return { d, remain, mass: d * perMM[i], load: remain * capacity[i] }
    }
    function pier(i, d, tough) {
      return (
        chip(12, 12, 151, 142, ink, 4) +
        r(15, 15, 145, 104, '#b4dbe5') +
        rep(7, (j) =>
          r(
            15,
            18 + 10 * j,
            145,
            11,
            ['#a4ccda', '#abd0da', '#b6d6da', '#c0dcd9', '#cce4d9', '#d7e7d5', '#ebe9cd'][j]
          )
        ) +
        r(121, 27, 17, 17, '#ffe9ad') +
        r(118, 30, 23, 11, '#fff3c6') +
        p('M15 87h16v-8h8v-6h9v-8h13v7h13v6h14v8h20v10H15Z', 'none', 0, '#76ada7') +
        r(15, 94, 145, 57, '#338399') +
        rep(21, (k) =>
          r(16 + ((k * 19) % 122), 96 + ((k * 31) % 52), 5 + (k % 7), 2, k % 4 ? '#73c9c4' : '#13546d')
        ) +
        panel(21, 33, 27, 110, 'sand') +
        panel(15, 28, 101, 15, 'sand') +
        panel(37, 43, 11, 21, 'slate') +
        panel(98, 43, 12, 21, 'slate') +
        panel(55, 23, 17, 31, 'slate') +
        panel(51, 48, 25, 13, 'ochre') +
        r(61, 58, 6, 31, ink) +
        r(63, 58, 1, 31, pearl[3]) +
        panel(54, 83, 21, 16, 'slate') +
        panel(64 - d * 3, 93, d * 6, 25, shade[i], 1) +
        panel(52, 114, 25, 14, 'slate') +
        panel(37, 125, 55, 18, 'ochre') +
        t(119, 137, tough ? '承载足' : '承载低', ivory, 13)
      )
    }
    function design(v, done) {
      const i = v[0],
        { d, remain, mass, load } = result(v)
      return plate(
        materials[i] +
          '，初厚 ' +
          d +
          ' 毫米，初始质量 ' +
          scalar(mass, 1) +
          ' 克。预计厚度减少 ' +
          lost[i] +
          ' 毫米。剩余厚度 ' +
          scalar(remain, 1) +
          ' 毫米，允许拉力 ' +
          scalar(load, 1) +
          ' 千牛。' +
          (done ? '满足两项指标。' : ''),
        pier(i, d, load >= 8) +
          t(259, 25, materials[i] + ' · 模拟数据', ink, 15) +
          ledger(171, 39, 180, [
            ['每毫米质量', perMM[i] + ' g'],
            ['总减薄量', lost[i] + ' mm'],
            ['每毫米承载', capacity[i] + ' kN'],
          ]) +
          t(260, 147, '剩余厚度', gray, 13) +
          t(86, 177, '截面放大', edge, 13) +
          r(172, 156, d * 40, 21, '#ead8b5') +
          r(172, 156, remain * 40, 21, shade[i][2]) +
          rep(5, (k) => r(172 + k * 40, 178, 1, 5, gray) + t(172 + k * 40, 200, String(k), gray, 13)) +
          t(83, 201, '单位 mm', gray, 13) +
          r(17, 214, 13, 12, shade[i][2]) +
          t(70, 225, '剩余材料') +
          r(117, 214, 13, 12, '#ead8b5') +
          t(172, 225, '预计损失') +
          row(
            275,
            225,
            115,
            done ? '载荷合格' : scalar(remain, 1) + ' mm',
            done ? pine : gray,
            done ? fog : white
          ),
        240
      )
    }
    function indent(done) {
      return plate(
        '在相同试验条件下，金属甲的压痕直径 1.2 毫米，合金乙的压痕直径 0.8 毫米。' +
          (done ? '乙抵抗压入的能力较强。' : ''),
        rep(2, (j) => {
          const x = 95 + 170 * j,
            d = j ? 20 : 30
          return (
            t(x, 27, j ? '合金乙' : '金属甲') +
            panel(x - 64, 48, 128, 80, j ? zinc : steel) +
            dot(x, 87, d, graphite[1]) +
            dot(x, 87, d - 3, graphite[2]) +
            arc(x, 87, d - 6, 21, 104, white, 2) +
            dim(x - d, 140, x + d, 140) +
            t(x, 161, (j ? '0.8' : '1.2') + ' mm')
          )
        }) + band(194, done ? '压痕直径越小，抵抗压入的能力越强' : '钢球、载荷和保压时间相同', done),
        211
      )
    }
    function loss(done) {
      return plate(
        '两块板初厚都为 3.0 毫米。甲每毫米允许拉力 4 千牛，减薄 1.5 毫米。乙每毫米 3 千牛，减薄 0.2 毫米。' +
          (done ? '服役末期甲允许 6 千牛，乙允许 8.4 千牛。' : ''),
        rep(2, (k) => {
          const y = k * 70
          return (
            t(31, 35 + y, '甲乙'[k]) +
            r(55, 18 + y, 150, 20, '#efddbd') +
            r(55, 18 + y, k ? 140 : 75, 20, k ? teal : gray) +
            t(275, 34 + y, (k ? '3' : '4') + ' kN/mm') +
            t(130, 59 + y, '减薄 ' + (k ? '0.2' : '1.5') + ' mm', gray, 13) +
            t(275, 59 + y, done ? (k ? '8.4 kN' : '6.0 kN') : '？', pine, 15)
          )
        }) +
          band(167, done ? '初始厚度相同，减薄后乙能承受更大拉力' : '初厚均为 3.0 mm，米色为损失厚度', done),
        187
      )
    }
    function metals(i, done) {
      if (i === 0)
        return plate(
          '铁中有少量碳形成钢。图中碳原子和铁原子均为示意。' + (done ? '钢是合金。' : ''),
          rep(2, (k) => {
            const x = 32 + 172 * k
            return (
              chip(x - 8, 20, 138, 102, ice, 3) +
              rep(4, (j) => rep(5, (u) => ball(x + 12 + 24 * u, 35 + 24 * j, 11, steel))) +
              (k
                ? ball(x + 48, 47, 5, graphite) +
                  ball(x + 96, 95, 5, graphite) +
                  ball(x + 72, 71, 5, graphite)
                : '') +
              t(x + 60, 148, k ? '含少量碳的钢' : '纯铁', ink, 15)
            )
          }) + note(done ? '合金中可以含非金属元素' : '深色小球为碳，示意组成，不表示实际结构', 178),
          196
        )
      const k = i - 1 + Number(done)
      return plate(
        '锌、铝、铜分别与足量稀盐酸接触，不考虑氧气及表面氧化膜。' +
          (k ? '锌和铝放出氢气，铜不放气。' : '') +
          (k === 2 ? '两摩尔铝对应三摩尔氢气。' : ''),
        rep(3, (j) => {
          const x = 65 + j * 115
          return (
            t(x, 24, ['Zn', 'Al', 'Cu'][j], ink, 17) +
            vessel(
              x,
              122,
              76,
              77,
              0.8,
              'water',
              panel(19, 60, 38, 11, [zinc, pearl, copper][j]) +
                (k && j !== 2 ? bubbles(36, 54, 6, sea, 6) : ''),
              false
            ) +
            row(
              x,
              151,
              98,
              k ? (j === 2 ? '无 H₂' : '放出 H₂') : '？',
              k ? (j === 2 ? brick : pine) : gray,
              white
            )
          )
        }) +
          shelf(15, 123, 345, 7, 'slate') +
          band(184, k === 2 ? '2Al + 6H⁺ → 2Al³⁺ + 3H₂↑' : '只考虑金属与足量稀盐酸的反应', k === 2),
        201
      )
    }
    function weigh(i, done) {
      const k = i + Number(done)
      return plate(
        '20.00 克锌铝铜合金遇足量稀盐酸，干燥残渣 13.72 克，放出氢气 0.140 摩尔。' +
          (k ? '锌和铝共 6.28 克。' : '') +
          (k >= 2 ? '设锌铝分别为 x、y 摩尔，放氢关系为 x 加一点五 y 等于零点一四。' : '') +
          (k === 3 ? '铝为 1.08 克。' : ''),
        band(26, '锌、铝、铜样品共 20.00 g') +
          r(20, 48, 219.52, 27, copper[4]) +
          r(239.52, 48, 100.48, 27, light) +
          t(130, 67, '干燥残渣 13.72 g', ink) +
          t(290, 67, k ? '6.28 g' : '？', ink) +
          ledger(
            18,
            89,
            324,
            [
              ['氢气', '0.140 mol'],
              ['锌、铝总质量', k ? '65x + 27y = 6.28' : '？'],
              ['生成氢气', k >= 2 ? 'x + 1.5y = 0.140' : '？'],
              ['原样中铝的质量', k === 3 ? '1.08 g' : '？'],
            ],
            i + 1
          ) +
          note('x、y 分别为锌和铝的物质的量，单位 mol', 226),
        241
      )
    }
    islandMissions['C03-2'] = {
      title: '浮桥吊带厂',
      crew: 'belt',
      brief: '选好材料与厚度，让吊带在腐蚀后仍能承重',
      intro: '浮桥下的吊带要换金属连接片。连接片太重会让浮桥吃水过深，太薄又经不住海水腐蚀后的拉力。',
      observe: scene(
        '同一颗钢球留下两个压痕',
        '用同一颗硬钢球，以相同载荷和时间分别压在金属甲与合金乙表面。卸载后测得压痕直径，数值越小，表示材料越难被压入。',
        (_, done) => indent(done),
        choice(
          '据图可以直接作出哪项判断？',
          ['乙在此次试验中硬度较大', '乙的抗腐蚀能力一定更强', '所有合金的硬度都高于所有纯金属'],
          [
            '相同条件下乙的压痕更小，说明抵抗压入的能力较强。',
            '压痕不能反映材料与海水的化学作用。',
            '这次只比较了两块材料，结论不能扩大到所有金属与合金。',
          ],
          ['先确认试验测的是哪种性能。', '压痕越小，材料越难被钢球压入。', '比较同等载荷下两条直径。'],
          '硬度、强度和耐蚀性描述的是不同性能。合金的组成、组织结构和加工方式都会影响性能，工程选材要逐项核对。'
        )
      ),
      operate: bench(
        '给浮桥装金属连接片',
        '同长同宽的三种试片，采用图中模拟数据。初始质量按初厚计算，服役末期的允许拉力按剩余厚度计算，假定均匀减薄。',
        {
          goal: '初始质量不超过 28 g，减薄后的允许拉力至少为 8 kN。图中每毫米承载指每毫米剩余厚度允许的拉力。',
          controls: [
            knob('合金种类', materials, 1),
            knob(
              '初始厚度',
              thickness.map((x) => x + ' mm'),
              1
            ),
          ],
          picture: design,
          meters: (v) => [
            ['初始质量', scalar(result(v).mass, 1) + ' g'],
            ['末期允许拉力', scalar(result(v).load, 1) + ' kN'],
          ],
          check: (v) => {
            const { mass, load } = result(v)
            if (mass > 28) return '初始质量超限。把每毫米质量乘初厚，考虑减薄或改选较轻的材料。'
            return load < 8 ? '减薄后的截面承载不足。加厚前别忘了核对初始质量。' : true
          },
          hints: [
            '固定厚度轮流换材料，比较每毫米质量和预计总减薄量。',
            '初始质量用初厚算，剩余厚度等于初厚减去预计损失。',
            '允许拉力等于剩余厚度乘每毫米承载。比较两项限值，哪一种既不超重又有足够承载力？',
          ],
          pass: '3 毫米钛合金片初始质量 27 克。预计减薄 0.1 毫米后，允许拉力为 8.7 千牛，仍满足要求。这里只对所给试片和服役条件作判断。',
          submit: '核验吊带',
        }
      ),
      discover: scene(
        '初始承载大就一定更可靠吗',
        '另有两块同厚试片。甲每毫米剩余厚度允许拉力为 4 千牛，乙为 3 千牛。预计总减薄量见图。',
        (_, done) => loss(done),
        choice(
          '初厚均为 3.0 毫米。服役末期哪块试片允许的拉力更大？',
          ['乙', '甲', '初厚相同，末期相同'],
          [
            '乙的每毫米承载虽小些，但剩余厚度更大。',
            '只看每毫米承载会忽略甲的厚度损失。',
            '腐蚀造成的厚度变化不同，不能只比较初始厚度。',
          ],
          [
            '先把两种材料剩余的厚度分别算出来。',
            '甲剩 1.5 毫米，乙剩 2.8 毫米。',
            '比较 $1.5\\times4$ 和 $2.8\\times3$。',
          ],
          '应比较实际使用条件下的性能。数据中的减薄量已对应整个服役期，若题目给年腐蚀深度，还需结合年限及腐蚀面数计算。'
        )
      ),
      derive: scene(
        '从材料性能回到组成',
        '强度等数据能指导选材，但不能单独确定合金的组成。若要分析合金成分，可以利用各组分在同一条件下的反应差异。',
        metals,
        choice(
          '钢含铁和少量碳。按组成判断，下列说法正确的是哪项？',
          ['钢是合金，合金中可以有非金属元素', '钢中含碳，所以不是合金', '钢只要含铁，就有和纯铁相同的性能'],
          [
            '钢是以铁为主要成分的合金。',
            '合金不要求所有组成元素都是金属。',
            '组成和组织结构改变时，性能也会改变。',
          ],
          [
            '铁是金属，碳是非金属。',
            '合金可以由金属与其他金属或非金属形成。',
            '判断时要看形成的材料是否具有金属特性。',
          ],
          '钢的含碳量、其他合金元素和加工条件都可以改变性能。不能用一个固定化学式概括所有的钢。'
        ),
        choice(
          '分析只含锌、铝、铜的合金。按稀盐酸过量、活泼组分完全溶解的模型，忽略氧气及氧化膜。哪种组分进入干燥残渣？',
          ['铜', '锌', '铝'],
          [
            '铜不与稀盐酸置换出氢气。',
            '锌能与稀盐酸反应，转化为锌离子。',
            '题中忽略氧化膜，铝可与稀盐酸充分反应。',
          ],
          [
            '本题所用的酸是稀盐酸。',
            '金属活动性顺序中，锌和铝在氢之前。',
            '找排在氢之后且不被这种酸溶解的金属。',
          ],
          '在这个模型里，样品质量减去干燥残渣质量就是锌、铝的总质量。若改用有强氧化性的酸，结论需要重判。'
        ),
        numeric(
          raw`铝全部变为 $\ce{Al^3+}$，只有氢离子得电子。每摩尔铝能生成多少摩尔氢气？`,
          1.5,
          'mol',
          '一摩尔铝失去三摩尔电子。每生成一个氢分子需要几个氢离子各得一个电子？',
          [
            '从铝的化合价变化求失电子量。',
            raw`$\ce{2H+ + 2e- -> H2 ^}$。`,
            '铝失去的电子总量除以生成每摩尔氢气需要的电子量。',
          ],
          raw`每摩尔铝放氢 $3/2=1.5\ \mathrm{mol}$。锌转化为 $\ce{Zn^2+}$，每摩尔锌只生成 1 摩尔氢气。`
        )
      ),
      guide: scene(
        '用两项读数拆分合金',
        raw`一份 $20.00\ \mathrm g$ 的锌铝铜合金按上述模型与足量稀盐酸反应。干燥残渣为 $13.72\ \mathrm g$，放出氢气 $0.140\ \mathrm{mol}$。锌、铝摩尔质量分别为 65、$27\ \mathrm{g/mol}$。`,
        weigh,
        numeric(
          '最初样品中的锌、铝合计多少克？',
          6.28,
          'g',
          '残渣只含未反应的金属。计算时不用减去氢气的质量。',
          [
            '先认清哪种金属没有溶解。',
            '样品总质量等于锌、铝、铜三种金属的质量之和。',
            '从样品总质量扣去干燥残渣。',
          ],
          raw`$20.00-13.72=6.28\ \mathrm g$。设锌、铝的物质的量各为 $x$、$y$ 摩尔，则 $65x+27y=6.28$。`
        ),
        choice(
          '用这两个未知量表示放氢量，哪条等式成立？',
          ['$x+1.5y=0.140$', '$x+y=0.140$', '$2x+3y=0.140$'],
          [
            '锌、铝每摩尔分别对应 1 和 1.5 摩尔氢气。',
            '锌与铝的失电子数不同，放氢的系数不能取成相同。',
            '左边数的是电子，右边数的是氢分子，不能直接画等号。',
          ],
          [
            '先写出两种金属分别转移的电子量。',
            '生成一摩尔氢气需要两摩尔电子。',
            '若左边为 $2x+3y$，右边就应是放氢量的两倍。',
          ],
          raw`按电子守恒有 $2x+3y=2\times0.140$。两边同除以 2 得到放氢量的等式。`
        ),
        numeric(
          '样品中铝的质量是多少克？',
          1.08,
          'g',
          '联立两式先求铝的物质的量。最后一步记得转换为质量。',
          [
            '由放氢量写出 $x=0.140-1.5y$。',
            '代入质量方程 $65x+27y=6.28$。',
            '整理得 $70.5y=2.82$，求出 $y$ 后再乘 27。',
          ],
          raw`$y=0.0400$，所以铝为 $27\times0.0400=1.08\ \mathrm g$。反代得锌为 $5.20\ \mathrm g$，与铜的 $13.72\ \mathrm g$ 合计为 $20.00\ \mathrm g$。`
        )
      ),
    }
  }

  // C04 • Particle identities, periodicity and bonds
  // Counts per shell of the first eighteen electrons; symbolic occupancy,
  // not electron trajectories or a scale for comparing ionic radii.
  function shells(x, y, z, n, k = 1) {
    const counts = [Math.min(n, 2), Math.max(0, Math.min(8, n - 2)), Math.max(0, n - 10)]
    return g(
      x,
      y,
      dot(0, 0, 16, ink) +
        t(0, 5, '+' + z, white, 14) +
        spread(counts, (m, h) => {
          if (!m) return ''
          const d = 27 + 19 * h
          return (
            o(0, 0, d, 'none', light, 1.6) +
            rep(m, (j) => {
              const a = (2 * Math.PI * j) / m - Math.PI / 2 + (h === 1 ? 0.23 : 0)
              return ball(d * Math.cos(a), d * Math.sin(a), 4.5, 'azure')
            })
          )
        }),
      0,
      k
    )
  }
  function nucleus(x, y, name, a, z, charge = '') {
    return (
      t(x - 25, y - 9, String(a), blue, 16, 'end') +
      t(x - 25, y + 15, String(z), pine, 16, 'end') +
      t(x, y + 10, name, ink, 27) +
      t(x + 24, y - 9, charge, brick, 16, 'start')
    )
  }
  {
    const symbols = ['O', 'Mg', 'Cl'],
      Z = [8, 12, 17],
      baseMass = [16, 24, 35],
      charges = [-2, 2, -1]
    function tally([i, j, k]) {
      const z = Z[i],
        a = baseMass[i] + 2 * j,
        e = z - charges[i] * k
      return { a, z, e, n: a - z, charge: k ? ['2−', '2+', '−'][i] : '' }
    }
    function archive(v, done) {
      const { z, a, n, e, charge } = tally(v)
      return plate(
        symbols[v[0]] +
          '，质量数 ' +
          a +
          '，质子 ' +
          z +
          ' 个，中子 ' +
          n +
          ' 个，电子 ' +
          e +
          ' 个。' +
          (done ? '中子比电子多 4 个。' : ''),
        panel(12, 15, 159, 158, steel, 5) +
          chip(18, 21, 147, 146, '#f4fbf3', 4) +
          shells(91, 94, z, e) +
          nucleus(266, 42, symbols[v[0]], a, z, charge) +
          ledger(184, 83, 160, [
            ['质子', z + ' 个', pine],
            ['中子', n + ' 个', edge],
            ['电子', e + ' 个', blue],
          ]) +
          spread([z, n, e], (v, i) =>
            rep(20, (j) => r(228 + j * 3.1, 90 + i * 29, 2.3, 12, j < v ? [pine, edge, blue][i] : light))
          ) +
          (done
            ? band(199, '核外 10 个电子，核内 12 个质子、14 个中子', true)
            : note('示意电子分层，不表示实际轨迹或半径', 199)),
        216
      )
    }
    function compare(i, done) {
      const nums = i ? [35, 35] : [16, 18],
        z = i ? 17 : 8
      return plate(
        i
          ? '氯原子得到一个电子形成氯离子。质量数均为三十五。' +
              (done ? '两者的原子核相同，电子相差一个。' : '')
          : '两种氧原子质子数均为八，质量数分别为十六和十八。' + (done ? '中子数不同，互为同位素。' : ''),
        rep(2, (j) => {
          const x = 93 + 174 * j
          return (
            chip(x - 76, 15, 152, 140, ice, 4) +
            nucleus(x, 47, i ? 'Cl' : 'O', nums[j], z, i && j ? '−' : '') +
            t(x, 99, '质子 ' + z + ' 个', pine, 15) +
            t(x, 128, i ? '电子 ' + (z + j) + ' 个' : '中子 ' + (nums[j] - z) + ' 个', blue, 15)
          )
        }) +
          band(
            182,
            done
              ? i
                ? '改变电子数，核素种类不变'
                : '同一元素的不同核素'
              : i
                ? '从左到右只改变了哪种粒子数？'
                : '哪个数决定元素种类？',
            done
          ),
        202
      )
    }
    function isotope(i, done) {
      const k = i + Number(done)
      return plate(
        '铝离子符号左上写 27，左下写 13，右上写 3+。' +
          (k ? '有 13 个质子。' : '') +
          (k >= 2 ? '有 14 个中子。' : '') +
          (k === 3 ? '有 10 个电子。' : ''),
        t(77, 28, '左上 · 质量数', blue) +
          t(276, 28, '右上 · 离子电荷', brick) +
          arrow(104, 37, 130, 57, blue, 1.6) +
          arrow(252, 37, 222, 55, brick, 1.6) +
          nucleus(180, 76, 'Al', 27, 13, '3+') +
          t(77, 132, '左下 · 质子数', pine) +
          arrow(108, 114, 138, 95, pine, 1.6) +
          rep(3, (j) => {
            const x = 67 + 113 * j
            return row(
              x,
              172,
              99,
              ['质子', '中子', '电子'][j] + ' ' + (j < k ? [13, 14, 10][j] : '？'),
              i === j ? pine : edge,
              i === j ? fog : white
            )
          }),
        194
      )
    }
    function abundance(i, done) {
      const k = i + Number(done)
      return plate(
        '样品只含镁 24、镁 25 和镁 26，原子数占比分别为 75%、x、y，按质量数加权平均得 24.40。' +
          (k ? 'x 与 y 相加为 0.25。' : '') +
          (k >= 2 ? '镁 26 占百分之十五。' : '') +
          (k === 3 ? '平均每个原子有 12.40 个中子。' : ''),
        band(25, '原子数占比 · 以质量数估算') +
          r(16, 47, 246, 29, mint) +
          r(262, 47, 82, 29, k >= 2 ? '#f4daaa' : light) +
          (k >= 2 ? r(262, 47, 32.8, 29, '#83cadd') : '') +
          t(139, 67, '²⁴Mg　75%', ink) +
          (k >= 2 ? t(278, 67, 'x', ink) + t(319, 67, 'y', ink) : t(303, 67, 'x + y', ink)) +
          rep(3, (j) => {
            const x = 68 + 112 * j
            return (
              t(x, 111, ['²⁴Mg', '²⁵Mg', '²⁶Mg'][j], ink, 16) +
              row(x, 143, 91, ['75%', k >= 2 ? '10%' : 'x', k >= 2 ? '15%' : 'y'][j], pine, fog)
            )
          }) +
          band(
            182,
            [
              '加权平均 24.40',
              '其余两种核素共占 25%',
              '相对 24，多出的平均质量数为 0.40',
              '平均中子数　24.40 − 12 ＝ 12.40',
            ][k],
            done
          ),
        201
      )
    }
    islandMissions['C04-1'] = {
      title: '岩芯档案馆',
      crew: 'flight',
      brief: '按质子、中子和电子的记录找回核素卡',
      intro:
        '风雨浸湿了岩芯样品的核素标签，只能看清几行粒子数记录。先分清原子核和核外各有些什么，再恢复标签。',
      observe: scene(
        '原子变重，元素也变了吗',
        '两种氧原子都有 8 个质子，一种有 8 个中子，另一种有 10 个中子。质量数分别为 16 和 18。',
        (_, done) => compare(0, done),
        choice(
          '怎样描述这两种原子的关系最准确？',
          ['同种元素的不同核素，互为同位素', '属于两种元素，因为质量数不同', '属于两种离子，因为中子数不同'],
          [
            '质子数相同，元素种类相同。中子数不同，核素种类不同。',
            '决定元素种类的是质子数。',
            '中子不带电，增加中子不会直接使原子带电。',
          ],
          [
            '先找两种原子核内相同的粒子数。',
            '元素由核内质子数确定。',
            '当质子数相同但中子数不同时，对应两种不同的核素。',
          ],
          '质子数和中子数都确定的一种原子叫一种核素。同一元素的不同核素互为同位素，中性原子电子排布相同，化学性质很相近。'
        )
      ),
      operate: bench(
        '恢复岩芯的核素标签',
        '先选元素和该元素的一种核素，再调出原子或常见简单离子的计数。图中左上角是质量数，左下角是质子数，右上角是电荷。',
        {
          goal: '找出有 10 个电子，且中子比电子多 4 个的微粒。',
          controls: [
            knob('元素', ['氧', '镁', '氯']),
            knob('核素', ['较轻的一种', '较重的一种']),
            knob('微粒状态', ['中性原子', '常见简单离子']),
          ],
          picture: archive,
          meters: (v) => {
            const { n, e } = tally(v)
            return [
              ['电子数', e],
              ['中子数减电子数', n - e],
            ]
          },
          check: (v) => {
            const { n, e } = tally(v)
            if (e !== 10) return '电子数不合。固定元素，改变核素和改变带电状态，哪个能改变电子数？'
            if (n !== 14) return '电子数符合。用质量数减去质子数，看有多少个中子。'
            return true
          },
          hints: [
            '先找具有 10 个电子的候选微粒，可能不止一种。',
            '中子要比 10 个多 4 个。切换同一元素的两种核素，比较中子数。',
            '有 10 个电子可能是原子失去电子形成阳离子，也可能是得到电子形成阴离子。分别核对中子数。',
          ],
          pass: raw`$\ce{^{26}_{12}Mg^2+}$ 有 12 个质子、14 个中子和 10 个电子。质量数只统计核内的质子和中子。`,
          submit: '归还标签',
        }
      ),
      discover: scene(
        '得到一个电子后',
        '氯原子得到一个电子变成氯离子。比较这次变化前后的核素符号和电子数。',
        (_, done) => compare(1, done),
        choice(
          '这次改变的是哪一个量？',
          ['电子数', '质子数', '中子数'],
          [
            '电子增加一个，微粒由中性变为带一个单位负电荷。',
            '改变质子数会改变元素，普通化学变化不改变原子核。',
            '质量数和质子数都没有改变，中子数也不变。',
          ],
          [
            '看电荷写在核素符号的哪个位置。',
            '比较左上角的质量数和左下角的质子数。',
            '原子核未变，负电荷可以来自哪里？',
          ],
          '同一核素的原子与它形成的离子不能称为两种同位素。同位素之间改变的是核内中子数。'
        )
      ),
      derive: scene(
        '从三个角读出三个数',
        raw`以 $\ce{^{27}_{13}Al^3+}$ 为例。用 $A$ 表示质量数，$Z$ 表示质子数，右上角写离子电荷。`,
        isotope,
        numeric(
          '一个这样的铝离子有几个质子？',
          13,
          '个',
          '先确认左下角的原子序数。带正电的多少只用于修正电子数。',
          ['质子在原子核里。', '失去电子不会改变质子数。', '读取左下角的数字即可。'],
          '原子序数等于质子数，核电荷数也等于质子数。这三者都不随普通化学变化而改变。'
        ),
        numeric(
          '这个离子有几个中子？',
          14,
          '个',
          '质量数没有计入电子。用质量数减去核内的另一种粒子数。',
          ['把原子核看作质子与中子的集合。', '质量数是质子数与中子数之和。', '$N_\\text{中子}=A-Z$。'],
          raw`$27-13=14$。质量数属于一种具体核素，是整数。元素的平均相对原子质量则还要考虑各核素的丰度。`
        ),
        numeric(
          '这个离子核外还有几个电子？',
          10,
          '个',
          '阳离子少了电子。先由质子数还原中性原子的电子数。',
          ['核内有 13 个单位正电荷。', '整个微粒只带 3 个单位正电荷。', '设电子数为 $e$，则 $13-e=3$。'],
          raw`有 $13-3=10$ 个电子。对带 $a$ 个单位负电荷的单原子阴离子，则有 $Z+a$ 个电子。`
        )
      ),
      guide: scene(
        '从平均值追查丰度',
        raw`一份镁样品中只有 $\ce{^{24}Mg}$、$\ce{^{25}Mg}$ 和 $\ce{^{26}Mg}$。第一种占原子总数的 $75\%$，后两种的原子数分数分别为 $x$、$y$。以质量数近似各自相对原子质量，加权平均值为 24.40。`,
        abundance,
        choice(
          '按原子总数列式，哪种关系正确？',
          ['$x+y=0.25$', '$x+y=0.75$', '$25x+26y=0.25$'],
          [
            '三种核素的原子数分数之和为 1。',
            '75% 已属于第一种核素，另两种分余下的部分。',
            '乘以质量数得到对平均质量的贡献，不能再把它当作原子数分数。',
          ],
          ['先把百分数换成小数。', '原子总数作为整体取 1。', '从 1 中扣去第一种核素所占分数。'],
          '丰度按原子个数统计。元素相对原子质量的加权平均也用这个比例。'
        ),
        numeric(
          raw`$\ce{^{26}Mg}$ 占全部镁原子的百分之几？`,
          15,
          '%',
          '把 24 作为基准。两种较重核素比它分别多 1 和 2，不是各多 1。',
          [
            '设想所有原子的质量数都是 24，平均值为 24。',
            '实际平均值比 24 多 0.40，所以 $x+2y=0.40$。',
            '将这个等式减去 $x+y=0.25$，再把求得的分数转成百分数。',
          ],
          raw`$y=0.40-0.25=0.15$，重核素占 $15\%$。代回知 $x=0.10$，三种原子数分数之和为 1。`
        ),
        numeric(
          '已知镁的原子序数为 12。这份样品中每个镁原子平均有多少个中子？',
          12.4,
          '个',
          '要算一大群原子的平均数，可以有小数。每个核中质子数相同。',
          [
            '每一种核素的中子数都等于质量数减 12。',
            '对每种质量数都减去同一个数再平均，可改为先平均后减。',
            '从所给的平均质量数里扣除 12 个质子。',
          ],
          raw`平均中子数为 $24.40-12=12.40$。实际某个镁原子分别只有 12、13 或 14 个中子。平均数不对应一种新核素。`
        )
      ),
    }
  }

  {
    const cations = ['Na⁺', 'Mg²⁺', 'Al³⁺'],
      anions = ['O²⁻', 'F⁻', 'S²⁻', 'Cl⁻'],
      anionZ = [8, 9, 16, 17]
    const pairs = [
      [1, 1],
      [1, 2],
      [2, 1],
      [2, 3],
      [3, 2],
    ]
    function match([i, j, k]) {
      const plus = 1 + i,
        minus = j % 2 ? 1 : 2,
        z = anionZ[j],
        [a, b] = pairs[k]
      return { plus, minus, z, e: z + minus, a, b, charge: a * plus - b * minus }
    }
    function panelPair(v, done) {
      const [i, j] = v,
        { plus, minus, z, e, a, b, charge } = match(v)
      return plate(
        cations[i] +
          ' 的核电荷数 ' +
          (11 + i) +
          '，有 10 个电子。' +
          anions[j] +
          ' 的核电荷数 ' +
          z +
          '，有 ' +
          e +
          ' 个电子。选取阳离子 ' +
          a +
          ' 个，阴离子 ' +
          b +
          ' 个，总电荷数 ' +
          charge +
          '。' +
          (done ? '对应氧化铝的化学式。' : ''),
        rep(2, (u) => {
          const x = 94 + 172 * u,
            d = u ? minus : plus,
            n = u ? b : a
          return (
            row(x, 24, 156, u ? anions[j] : cations[i], u ? blue : brick, u ? ice : warm, 17) +
            shells(x, 104, u ? z : 11 + i, u ? e : 10) +
            rep(n, (q) => {
              const px = x + (q - (n - 1) / 2) * 45
              return (
                panel(px - 21, 179, 42, 25, u ? 'azure' : 'clay') +
                chip(px - 17, 183, 34, 16, ivory, 2) +
                rep(d, (h) => {
                  const cx = px + (h - (d - 1) / 2) * 10
                  return r(cx - 4, 190, 8, 2, u ? blue : brick) + (u ? '' : r(cx - 1, 187, 2, 8, brick))
                })
              )
            })
          )
        }) +
          (done
            ? band(230, '2 个 Al³⁺ 与 3 个 O²⁻ 配平电荷　Al₂O₃', true)
            : note('每块表示一个离子，符号个数表示电荷量', 230)),
        246
      )
    }
    function pair(done, big) {
      const ions = big ? ['F⁻', 'Cl⁻'] : ['F⁻', 'Al³⁺'],
        nums = big ? [9, 17] : [9, 13]
      const e = big ? [10, 18] : [10, 10]
      return plate(
        ions[0] +
          ' 与 ' +
          ions[1] +
          ' 的电子数分别为 ' +
          e.join('、') +
          '，核电荷数分别为 ' +
          nums.join('、') +
          '。' +
          (done ? (big ? '氯离子的电子层更多。' : '铝离子对相同排布的核外电子吸引更强。') : ''),
        rep(2, (j) => {
          const x = 94 + 172 * j
          return (
            t(x, 24, ions[j], ink, 17) +
            shells(x, 104, nums[j], e[j]) +
            row(x, 194, 141, '电子排布　' + (e[j] === 10 ? '2、8' : '2、8、8'), edge, ice, 14)
          )
        }) +
          (done
            ? band(225, big ? '电子层数不同，不能只比较质子数' : '同为 10 个电子，Al³⁺ 半径较小', true)
            : note('各圈只表示电子层，不表示实际半径', 225)),
        242
      )
    }
    const elements = [
      ['Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne'],
      ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'],
    ]
    function periodic(marked = [], legend = '') {
      return (
        t(28, 27, '族', gray, 14) +
        spread(['ⅠA', 'ⅡA', 'ⅢA', 'ⅣA', 'ⅤA', 'ⅥA', 'ⅦA', '0'], (s, j) => t(67 + 37 * j, 27, s, edge, 13)) +
        rep(2, (i) => {
          const y = 55 + 43 * i
          return (
            t(27, y + 3, '二三'[i], edge) +
            rep(8, (j) => {
              const x = 67 + 37 * j,
                name = elements[i][j],
                k = marked.indexOf(name)
              return (
                chip(x - 17, y - 17, 34, 35, k === -1 ? line : [sun, mint, peach][k], 2) +
                t(x, y + 6, name, ink, 15)
              )
            })
          )
        }) +
        note(legend || '第二、三周期的主族和 0 族', 142)
      )
    }
    function locate(i, done) {
      const mark = [['S'], ['P', 'S'], ['Cl', 'S']][i]
      const target = ['3 个电子层，最外层 6 个电子', '比较 P、S 的原子半径', '判断 Cl 和 S 的非金属性'][i]
      const why = ['第三周期第ⅥA族 · S', '原子半径　P > S', '用最高价氧化物对应水化物的酸性'][i]
      return plate(
        '第二、三周期元素表。' + target + (done ? '。' + why : ''),
        periodic(i || done ? mark : []) + band(176, done ? why : target, done),
        196
      )
    }
    function guide(i, done) {
      const k = i + Number(done),
        found = ['N', 'P', 'Si'].slice(0, k > 1 ? 3 : k)
      return plate(
        '第二、三周期元素表。X 形成常见氢化物 XH₃，Y 位于 X 正下方，Z 紧邻 Y 左侧。' +
          (k ? 'X 为氮。' : '') +
          (k >= 2 ? 'Y 为磷，Z 为硅。' : '') +
          (k === 3 ? '氨比磷化氢稳定。' : ''),
        periodic(found, k ? '金色标出 X 的位置' : '上行第二周期，下行第三周期') +
          rep(3, (j) => {
            const x = 69 + 111 * j
            return row(x, 175, 101, 'XYZ'[j] + '　' + (found[j] || '？'), ink, [sun, mint, peach][j])
          }) +
          band(209, k === 3 ? '氢化物热稳定性　NH₃ > PH₃' : 'Z 在 Y 的左侧，Y 在 X 的正下方', k === 3),
        228
      )
    }
    islandMissions['C04-2'] = {
      title: '晶砂航标台',
      crew: 'flight',
      brief: '按离子排布和电荷给航标配出中性材料',
      intro: '航标陶瓷的配方缺了一角。检修簿只记下离子的电子层结构和最简配比中的粒子总数，试着找回化学式。',
      observe: scene(
        '一样多的电子，一样大的离子吗',
        raw`氟离子 $\ce{F-}$ 和铝离子 $\ce{Al^3+}$ 的电子排布均为 2、8。两种离子分别有 9 个和 13 个质子。图中的圆只表示电子层。`,
        (_, done) => pair(done, false),
        choice(
          '按电子层结构相同的简单离子比较，哪一个的半径较小？',
          [raw`$\ce{Al^3+}$`, raw`$\ce{F-}$`, '电子数相同，半径必然相同'],
          [
            '核电荷数较大，原子核对相同排布的电子束缚更强。',
            '氟离子的核电荷数较小，对同样多的电子吸引较弱。',
            '即使电子排布相同，原子核对电子的吸引也可能不同。',
          ],
          [
            '先确认两个离子的电子层数和各层电子数。',
            '两组电子排布相同，区别在带正电的原子核。',
            '质子越多，核电荷越大，对相同排布的电子吸引越强。',
          ],
          '比较简单离子半径时，先查电子层结构。若排布相同，核电荷越大，半径通常越小。不要把示意图上的圆当作真实半径。'
        )
      ),
      operate: bench(
        '把两组离子放到配方盘上',
        '从候选的简单离子中各选一种，再调阳离子和阴离子的个数比。图中每列上方只画一个离子的电子排布，下方按所选个数摆放。',
        {
          goal: '两种离子的电子排布都为 2、8。最简配比中共有 5 个离子，总电荷为零。',
          controls: [
            knob('阳离子', cations),
            knob('阴离子', anions, 3),
            knob(
              '阳离子与阴离子个数比',
              pairs.map(([a, b]) => a + '∶' + b)
            ),
          ],
          picture: panelPair,
          meters: (v) => {
            const { a, b, charge, e } = match(v)
            return [
              ['阴离子电子数', e],
              ['离子总数', a + b],
              ['总电荷数', charge > 0 ? '+' + charge : charge],
            ]
          },
          check: (v) => {
            const { a, b, e, charge } = match(v)
            if (e !== 10) return '阴离子还有第三层电子。先让两个离子的电子排布一致。'
            if (a + b !== 5) return '电子排布符合。把所选的阳离子与阴离子个数相加。'
            if (charge)
              return charge > 0
                ? '正电荷偏多。检查单个离子的带电量和个数。'
                : '负电荷偏多。改变一种离子的带电量，再看总电荷。'
            return true
          },
          hints: [
            '先筛选共有 10 个核外电子的离子。阴离子的电子数要在质子数上加。',
            '5 个离子要分成两组，比较 2∶3 和 3∶2 的两种配法。',
            '正负电荷总量必须相同。数量较少的一组，每个离子应带更多单位电荷。',
          ],
          pass: raw`$\ce{Al^3+}$ 和 $\ce{O^2-}$ 均有 10 个电子。两个铝离子与三个氧离子电荷相抵，化学式为 $\ce{Al2O3}$。`,
          submit: '校验配方',
        }
      ),
      discover: scene(
        '多了一层电子还能照搬吗',
        raw`$\ce{F-}$ 有 10 个电子，$\ce{Cl-}$ 有 18 个电子。两者所带电荷相同，但电子层结构不同。`,
        (_, done) => pair(done, true),
        choice(
          '同为卤素的简单阴离子，为什么氯离子通常更大？',
          ['氯离子比氟离子多一个电子层', '氯的原子序数越大，所有微粒一定越大', '两个离子的电荷不同'],
          [
            '最外层延伸到第三层，内层电子也会削弱外层电子受到的核吸引。',
            '只看原子序数不能统一解释同周期和同主族的变化。',
            '两个离子都带一个单位负电荷。',
          ],
          [
            '把两者各层上的电子数标出来。',
            '氟离子的最外层是第二层。',
            '同一主族从上到下，增加电子层通常使微粒半径增大。',
          ],
          '同主族同类离子从上到下，增加电子层的影响占主要地位。“核电荷越大半径越小”必须先检查电子排布是否相同。'
        )
      ),
      derive: scene(
        '先定位，再查证据',
        '从第二、三周期的元素表出发。主族元素的原子所占电子层数等于周期数，最外层电子数可帮助确定主族。',
        locate,
        choice(
          '某主族元素的中性原子有三个电子层，最外层有六个电子。它是哪种元素？',
          [raw`$\ce{S}$`, raw`$\ce{O}$`, raw`$\ce{Cl}$`],
          [
            '第三周期第ⅥA族交点是硫。',
            '氧也有六个最外层电子，但电子层只有两层。',
            '氯有三个电子层，最外层有七个电子。',
          ],
          [
            '先由电子层数确定横行。',
            '对题中的短周期主族元素，最外层六个电子对应第ⅥA族。',
            '找到这一列与第三周期的交点。',
          ],
          raw`硫原子的电子排布为 2、8、6，核电荷数为 $2+8+6=16$。定位用的是中性原子，不能直接把离子的电子层数当周期数。`
        ),
        choice(
          '磷和硫的中性原子相比，哪一项判断合理？',
          ['磷原子半径较大', '硫原子半径较大', '原子半径相同'],
          [
            '磷和硫的电子层数相同。硫的核电荷数较大，原子半径较小。',
            '虽多一个电子，但新增的电子仍在同一最外层。同周期核吸引总体增强。',
            '层数相同并不意味着外层电子受到的束缚相同。',
          ],
          [
            '两者在同一周期。',
            '从磷到硫，原子核内的质子数增加。',
            '同周期主族元素从左到右，原子半径通常减小。',
          ],
          '在同一周期内，新增电子主要进入同一最外层，屏蔽作用的增加通常抵不过核电荷的增加。核对外层电子的吸引总体增强。'
        ),
        choice(
          '若用含氧酸的酸性支持氯的非金属性比硫强，应比较哪一对？',
          [
            raw`$\ce{HClO4}$ 与 $\ce{H2SO4}$`,
            raw`$\ce{HClO}$ 与 $\ce{H2SO4}$`,
            raw`$\ce{HClO4}$ 与 $\ce{H2SO3}$`,
          ],
          [
            '氯为 +7 价、硫为 +6 价，都是各自的最高正价。',
            '次氯酸中氯只有 +1 价。',
            '亚硫酸中硫为 +4 价，未达最高正价。',
          ],
          ['不能任选两种含氧酸。', '看是否为最高价氧化物对应水化物。', '硫和氯的最高正价分别是 +6 和 +7。'],
          '比较非金属性时要选能反映元素性质的对应物。如比较最高价氧化物对应水化物的酸性，或比较同主族简单气态氢化物的热稳定性。'
        )
      ),
      guide: scene(
        '给空位补上元素符号',
        raw`短周期主族元素 $X$ 位于第二周期，其常见简单氢化物为 $\ce{XH3}$，水溶液显碱性。$Y$ 位于 $X$ 正下方，$Z$ 紧邻 $Y$ 左侧。`,
        guide,
        choice(
          '$X$ 是哪种元素？',
          ['氮', '碳', '氧'],
          [
            '氨的化学式符合，氨水显碱性。',
            '碳的常见简单氢化物是甲烷，含四个氢原子。',
            '氧的常见氢化物为水，氧与氢的原子个数比是 1∶2。',
          ],
          [
            '看简单氢化物中氢的原子个数。',
            '第二周期这三种候选的常见氢化物分别有不同的含氢量。',
            '哪一种含三个氢原子的分子溶于水后能使溶液显碱性？',
          ],
          raw`$\ce{NH3}$ 溶于水，氨水显碱性。氮在第二周期第ⅤA族。`
        ),
        choice(
          '依次确定 $Y$、$Z$。哪一组符合位置？',
          ['磷、硅', '磷、硫', '硅、铝'],
          ['沿同一主族向下一格找到磷，再向左一格找到硅。', '硫在磷的右边。', '硅在碳的正下方。'],
          [
            '正下方意味着同主族、下一周期。',
            '在第三周期先找最外层有五个电子的主族元素。',
            '再向原子序数较小的一侧移动一格。',
          ],
          raw`$Y$ 为磷，$Z$ 为硅。硅和磷同周期，硅的原子序数比磷小 1。`
        ),
        choice(
          '哪项性质预测与上述位置一致？',
          [
            raw`$\ce{NH3}$ 比 $\ce{PH3}$ 热稳定`,
            raw`$\ce{PH3}$ 比 $\ce{NH3}$ 热稳定`,
            '磷的原子半径大于硅的原子半径',
          ],
          [
            '同一主族中，氮位于磷上方，氮的非金属性更强，氮氢键也更牢固。',
            '从氮到磷，原子半径增大，与氢形成的键变弱。',
            '磷与硅同周期且位于硅右侧，磷的原子半径较小。',
          ],
          [
            '先把同周期比较和同主族比较分开。',
            '同主族从上到下，非金属性通常减弱。',
            '在氮和磷这组元素中，非金属性强的元素形成的简单氢化物更难受热分解。',
          ],
          '热稳定性要看分子内成键的牢固程度。沸点主要受分子间相互作用影响，不能用沸点高低代替热稳定性判断。'
        )
      ),
    }
  }

  {
    const samples = ['水', '氯化钾', '氢氧化钾']
    function counts([i, liquid, n]) {
      return { mobile: i && liquid ? (n + 1) * 2 : 0, links: [2, 0, 1][i] * (n + 1) }
    }
    function component(x, y, i, pos, turn = 0) {
      if (i && (pos || i === 1))
        return row(x, y + 5, 40, pos ? 'K⁺' : 'Cl⁻', pos ? brick : blue, pos ? warm : ice, 15)
      if (i === 2) return row(x, y + 5, 57, '[O—H]⁻', blue, ice, 14)
      return g(
        x,
        y,
        l(0, -4, -14, 7, ink, 3) +
          l(0, -4, 14, 7, ink, 3) +
          ball(0, -4, 9, 'clay') +
          ball(-14, 7, 6, pearl) +
          ball(14, 7, 6, pearl),
        turn
      )
    }
    function dots(v, done) {
      const [i, liquid, n] = v,
        { mobile, links } = counts(v)
      return plate(
        samples[i] +
          (liquid ? '熔化后' : '固体') +
          '，样品 ' +
          (n + 1) +
          ' 摩尔。' +
          '可自由移动的离子共 ' +
          mobile +
          ' 摩尔，氧氢共价键 ' +
          links +
          ' 摩尔。' +
          (done ? '熔化后氢氧根仍保留为一个整体。' : ''),
        row(79, 24, 126, samples[i], ink, ice) +
          row(221, 24, 123, liquid ? '熔融态' : '固态', ink, liquid ? warm : fog) +
          t(321, 24, n + 1 + ' mol') +
          panel(15, 42, 330, 111, steel, 5) +
          chip(21, 48, 318, 99, '#e1f2eb', 3) +
          rep(n + 1, (k) => {
            const x = 180 + (k - n / 2) * 102
            const num = i ? 2 : 1
            return rep(num, (q) => {
              const delta = liquid ? ((k + q) % 2 ? -12 : 12) : 0
              const cy = (i ? (q ? 120 : 75) : 98) + (liquid ? (k === 1 ? -5 : 4) : 0)
              return (
                component(x + delta, cy, i, (k + q) % 2, liquid ? (k - 1) * 40 : 0) +
                (liquid
                  ? q === k % 2
                    ? arrow(x + delta + 32, cy + 9, x + delta + 39, cy - 9, teal, 1.6, 6)
                    : arrow(x + delta + 39, cy - 9, x + delta + 32, cy + 9, teal, 1.6, 6)
                  : '')
              )
            })
          }) +
          t(180, 177, i ? '每个离子图标代表 1 mol 离子' : '每个水分子图标代表 1 mol 水分子', edge, 13) +
          (done
            ? band(207, 'O—H 共价键保留，K⁺、OH⁻ 能自由移动', true)
            : note('箭头示意粒子能移动，排列不代表晶体结构', 207)),
        225
      )
    }
    function iceView(done) {
      const unit = (x, y) =>
        ball(x - 17, y, 7, 'clay') +
        ball(x + 17, y, 7, 'clay') +
        ball(x, y, 7, graphite) +
        rep(
          2,
          (k) =>
            l(x - 11, y - 2 + 4 * k, x - 6, y - 2 + 4 * k, ink, 1.5) +
            l(x + 6, y - 2 + 4 * k, x + 11, y - 2 + 4 * k, ink, 1.5)
        )
      return plate(
        '干冰升华。升华前后都是二氧化碳分子。' + (done ? '变化主要发生在分子之间。' : ''),
        rep(2, (j) => {
          const x = 93 + 174 * j
          return (
            t(x, 25, j ? '气态 CO₂' : '固态 CO₂') +
            chip(x - 73, 39, 146, 101, ice, 4) +
            rep(4, (n) => unit(x + (n % 2 ? 1 : -1) * (j ? 40 : 26), 89 + (n < 2 ? -1 : 1) * (j ? 32 : 13)))
          )
        }) +
          arrow(168, 89, 192, 89, teal) +
          band(171, done ? 'C 与 O 之间的键保留' : '每组三个球代表一个 CO₂ 分子', done),
        191
      )
    }
    function mobility(done) {
      return plate(
        '氯化钾晶体熔化前后都由钾离子和氯离子构成。熔化后能明显导电。' + (done ? '熔化使离子能够移动。' : ''),
        rep(2, (k) => {
          const x = 93 + 174 * k
          return (
            t(x, 24, k ? '熔融态' : '固态') +
            chip(x - 76, 38, 152, 111, '#e1f2eb', 3) +
            rep(6, (j) => {
              const cx = x + ((j % 3) - 1) * 46,
                cy = j < 3 ? 70 : 118
              return (
                component(cx, cy + (k ? (j % 2 ? 9 : -9) : 0), 1, j % 2) +
                (done && k
                  ? arrow(
                      cx + (j % 2 ? -10 : 10),
                      cy + (j % 2 ? -11 : 12),
                      cx + (j % 2 ? 10 : -10),
                      cy + (j % 2 ? -11 : 12),
                      teal,
                      1.5,
                      6
                    )
                  : '')
              )
            }) +
            t(x, 174, k ? '明显导电' : '几乎不导电')
          )
        }) +
          band(208, done ? '晶格被破坏，离子的移动不再受原晶格限制' : '导电要有能自由移动的带电粒子', done),
        227
      )
    }
    function bonding(i, done) {
      if (!i)
        return plate(
          '两个氯原子之间有一对共用电子，外围还各有三对未参与成键的电子。' +
            (done ? '共用的一对电子形成一个单键。' : ''),
          t(139, 88, 'Cl', ink, 26) +
            t(221, 88, 'Cl', ink, 26) +
            rep(2, (h) => {
              const x = h ? 221 : 139
              return rep(
                2,
                (j) =>
                  ball(x - 5 + j * 10, 52, 3, 'azure') +
                  ball(x - 5 + j * 10, 107, 3, 'azure') +
                  ball(x + (h ? 27 : -27), 74 + j * 10, 3, 'azure')
              )
            }) +
            rep(2, (k) => ball(180, 74 + 10 * k, 3, 'clay')) +
            t(180, 24, '氯分子的最外层电子') +
            (done ? arrow(180, 130, 180, 95, brick) + t(180, 147, '共用电子对', brick) : '') +
            band(185, done ? 'Cl—Cl　一个共价单键' : '蓝点为未共用的电子，橙点由两原子共用', done),
          204
        )
      if (i === 1)
        return plate(
          '一个氢氧化钾化学式单位中有钾离子和氢氧根，氢氧根中氧和氢相连。' +
            (done ? '两种离子之间存在离子键，氢氧根内有共价键。' : ''),
          row(87, 87, 102, 'K⁺', brick, warm, 18) +
            row(263, 87, 120, '[O—H]⁻', blue, ice, 18) +
            (done
              ? t(170, 50, '离子键', pine) +
                arrow(170, 54, 170, 82, pine) +
                arrow(261, 119, 261, 94, blue) +
                t(262, 140, '共价键', blue)
              : '') +
            note('离子晶体只按组成表示，未画完整晶格', 174),
          193
        )
      return plate(
        '一个铵根离子中氮与四个氢分别形成单键。' + (done ? '每个单键对应一对共用电子。' : ''),
        t(180, 20, 'NH₄⁺ 的连接关系') +
          t(180, 97, 'N', blue, 20) +
          rep(4, (k) => {
            const a = (k * Math.PI) / 2,
              dx = Math.cos(a),
              dy = Math.sin(a)
            return (
              t(180 + 44 * dx, 97 + 44 * dy, 'H', ink, 17) +
              l(180 + 11 * dx, 90 + 11 * dy, 180 + 33 * dx, 90 + 33 * dy, edge, 2.4)
            )
          }) +
          p('M118 33h-8v114h8M242 33h8v114h-8', ink, 1.6) +
          t(263, 44, '+', ink, 19) +
          band(181, done ? '4 个 N—H 单键，共 4 对共用电子' : '平面图只表示连接，不表示空间构型', done),
        200
      )
    }
    function salts(i, done) {
      const k = i + Number(done)
      return plate(
        '硫酸铵和氯化钾混合物按化学式单位计共 0.20 摩尔，电离后共有 0.52 摩尔离子。' +
          (k ? '每摩尔硫酸铵电离出三摩尔离子。' : '') +
          (k >= 2 ? '硫酸铵为 0.12 摩尔。' : '') +
          (k >= 3 ? '铵根为 0.24 摩尔。' : '') +
          (k === 4 ? '氮氢键中的电子为 1.92 摩尔。' : ''),
        band(25, '两种盐合计 0.20 mol · 离子合计 0.52 mol') +
          rep(2, (j) => {
            const x = 94 + 172 * j
            return (
              row(x, 68, 143, j ? '(NH₄)₂SO₄' : 'KCl', ink, ice, 16) +
              arrow(x, 80, x, 103, gray) +
              row(x, 125, 165, j ? (k ? '2NH₄⁺ + SO₄²⁻' : '？') : 'K⁺ + Cl⁻', pine, fog, 15)
            )
          }) +
          ledger(
            22,
            145,
            316,
            [
              ['硫酸铵', k >= 2 ? '0.12 mol' : '？'],
              ['铵根离子', k >= 3 ? '0.24 mol' : '？'],
              ['N—H 键中的电子', k === 4 ? '1.92 mol' : '？'],
            ],
            i - 1
          ),
        239
      )
    }
    islandMissions['C04-3'] = {
      title: '融晶观测舱',
      crew: 'cell',
      brief: '在保留离子内部化学键的同时让离子移动',
      intro:
        '观测舱保存着三种晶体熔化前后的记录。有人以为一能导电，所有化学键就都断了。调出粒子模型来检验这个判断。',
      observe: scene(
        '干冰升华时什么还在',
        '跟踪干冰升华前后的组成微粒。图中每组红、灰、红三个球表示一个二氧化碳分子，双线表示碳氧双键。',
        (_, done) => iceView(done),
        choice(
          '干冰升华时主要克服哪种作用？',
          ['二氧化碳分子之间的相互作用', '二氧化碳分子内部的碳氧双键', '碳离子与氧离子间的离子键'],
          [
            '二氧化碳分子整体保留，分子之间的距离明显增大。',
            '若碳氧双键都断裂，原来的二氧化碳分子也会被破坏。',
            '干冰由二氧化碳分子构成，没有由碳、氧离子构成的离子晶格。',
          ],
          [
            '先辨认升华前后都存在的微粒。',
            '改变的是分子之间的距离，还是每个分子里原子的连接？',
            '一个二氧化碳分子变成气态后仍含一个碳原子、两个氧原子。',
          ],
          '分子晶体发生物态变化时，分子内的共价键通常保留。若晶体的组成微粒是离子，分析方法还会一样吗？'
        )
      ),
      operate: bench(
        '调出能导电的粒子模型',
        '只在模型中比较固态与熔融态，不计分解和水的电离。氢氧根中的氧和氢以共价单键相连。图标表示物质的量，不是晶体结构。',
        {
          goal: '使样品中能自由移动的离子共 4 摩尔，同时保留 2 摩尔氧氢共价键。',
          controls: [
            knob('样品', samples, 1),
            knob('状态', ['固态', '熔融态']),
            knob('样品的物质的量', ['1 mol', '2 mol', '3 mol']),
          ],
          picture: dots,
          meters: (v) => [
            ['可移动离子', counts(v).mobile + ' mol'],
            ['氧氢共价键', counts(v).links + ' mol'],
          ],
          check: (v) => {
            const { mobile, links } = counts(v)
            if (!v[0]) return '水分子能运动，但在本题模型中不产生自由移动的离子。'
            if (!v[1]) return '晶格中的离子只能在固定位置附近振动。怎样让离子摆脱这种限制？'
            if (!links) return '已有能移动的离子，样品中却没有氧氢键。再检查阴离子的组成。'
            return mobile === 4 && links === 2
              ? true
              : '这份样品的离子和共价键种类符合。数一数每个化学式单位贡献多少个离子。'
          },
          hints: [
            '先找含有多原子离子的物质。',
            '让离子从晶格中解放出来，不必把多原子离子拆成原子。',
            '每个氢氧化钾化学式单位有两个离子，氢氧根中有一个氧氢键。',
          ],
          pass: raw`熔化使晶格被破坏，$\ce{K+}$ 与 $\ce{OH-}$ 可自由移动。氢氧根内部的 $\ce{O-H}$ 共价键保留。导电不需要切断所有化学键。`,
          submit: '读出粒子数',
        }
      ),
      discover: scene(
        '离子从什么时候开始存在',
        '同样数量的氯化钾，固态时几乎不导电，熔融后能明显导电。比较两幅离子排列示意图。',
        (_, done) => mobility(done),
        choice(
          '哪一项解释与两幅图一致？',
          [
            '晶体中已有离子，熔化后离子能自由移动',
            '熔化才使氯化钾分子第一次产生离子',
            '熔化后靠金属钾中的自由电子导电',
          ],
          [
            '组成粒子的种类没有变，能否长距离移动发生了变化。',
            '氯化钾晶体由钾离子和氯离子构成，不含一个个独立的氯化钾分子。',
            '熔化不等于分解出单质钾。熔盐中的载流粒子是离子。',
          ],
          [
            '仔细看左图，固态时有没有正负离子？',
            '能形成电流需要带电粒子定向移动。',
            '离子离开晶格中的固定位置，才有条件进行长距离移动。',
          ],
          '离子晶体的熔化属于物理变化，却涉及离子晶格的破坏。液态中离子间仍有相互作用，不能认为一切作用力都消失。'
        )
      ),
      derive: scene(
        '把离子内外分开看',
        '带电粒子之间的作用和粒子内部的结合方式可以不同。先在一个分子中辨认共用电子，再看多原子离子。',
        bonding,
        numeric(
          '一个氯原子原有 7 个最外层电子。形成一个氯分子时，共有几个最外层电子没有参与成键？',
          12,
          '个',
          '需要数两个氯原子的全部最外层电子，扣除它们共用的那一对。',
          [
            '图中蓝点和橙点都代表最外层电子。',
            '两个原子各提供一个电子形成共用电子对。',
            '总共有 14 个最外层电子，扣去两个橙点。',
          ],
          '两个氯原子各有 6 个最外层电子没有参与成键，共 12 个。其余 2 个电子形成一对共用电子，即一个共价单键。'
        ),
        choice(
          '氢氧化钾晶体中，哪一处是共价键？',
          ['氢氧根内部的氧与氢之间', '钾离子与氢氧根之间', '钾离子之间'],
          [
            '氧和氢通过共用电子对结合。',
            '钾离子和氢氧根之间的静电作用形成离子键。',
            '钾离子同带正电，不在彼此之间形成共价键。',
          ],
          [
            '先看哪些粒子带正电、哪些带负电。',
            '氢氧根本身是由两个原子构成的离子。',
            '进入多原子离子内部寻找两个原子的连接。',
          ],
          '一个化合物中可以同时存在离子键和共价键。判断不能只看化合物的类别，还要看具体组成微粒内部。'
        ),
        numeric(
          '一个铵根离子中有几对形成氮氢单键的共用电子？',
          4,
          '对',
          '本题数电子对，每个单键只算一对。整体电荷不要当作一条键。',
          [
            '只数图中氮与氢之间的连接。',
            '四个氢原子各与氮形成一个单键。',
            '单键的个数等于这里的共用电子对数。',
          ],
          '一个铵根离子中有 4 对、共 8 个参与氮氢键的电子。铵根与阴离子之间的离子键不计入共用电子。'
        )
      ),
      guide: scene(
        '从离子总数倒推共用电子',
        raw`$\ce{KCl}$ 和 $\ce{(NH4)2SO4}$ 混合物按化学式单位计共 $0.20\ \mathrm{mol}$，完全电离为 $0.52\ \mathrm{mol}$ 离子。忽略水的电离和盐的水解。`,
        salts,
        numeric(
          '每摩尔硫酸铵完全电离后，共有多少摩尔离子？',
          3,
          'mol',
          '硫酸根和铵根都要整体计数，不把离子内部的原子拆散。',
          ['先看括号外的下标。', '每个化学式单位中有两个铵根和一个硫酸根。', '把阳离子数和阴离子数相加。'],
          raw`$\ce{(NH4)2SO4 -> 2NH4+ + SO4^2-}$。同样一摩尔化学式单位，硫酸铵比氯化钾多电离出一摩尔离子。`
        ),
        numeric(
          '混合物中硫酸铵有多少摩尔？',
          0.12,
          'mol',
          '离子总量不是硫酸铵的物质的量。先把两种盐都按氯化钾计算。',
          [
            '每摩尔氯化钾完全电离出两摩尔离子。',
            '若全是氯化钾，共有 0.40 摩尔离子。',
            '每把 1 摩尔氯化钾换成等量硫酸铵，多出 1 摩尔离子。',
          ],
          raw`$0.52-0.20\times2=0.12\ \mathrm{mol}$，多出的离子量恰好等于硫酸铵的物质的量。`
        ),
        numeric(
          '电离后有多少摩尔铵根离子？',
          0.24,
          'mol',
          '不要漏看硫酸铵化学式中括号外的 2。',
          ['钾盐不提供铵根。', '只对硫酸铵中的铵根计数。', '一个硫酸铵化学式单位有两个铵根。'],
          raw`$n(\ce{NH4+})=2\times0.12=0.24\ \mathrm{mol}$。`
        ),
        numeric(
          '这些铵根离子中，参与氮氢键的共用电子共有多少摩尔？',
          1.92,
          'mol',
          '从铵根换算到单键，再从单键换算到电子。不要把一对当成一个。',
          ['每个铵根有四个氮氢单键。', '每个单键对应两个共用电子。', '用铵根的物质的量乘 4，再乘 2。'],
          raw`$0.24\times4\times2=1.92\ \mathrm{mol}$。先由溶液中的离子总量找出硫酸铵，再进入离子内部数共用电子。`
        )
      ),
    }
  }

  // C05 • Following oxidation states through air and mineral processes
  {
    const stone = [4, 6, 8],
      oxygen = [2, 3, 4, 5]
    function scrub([i, j]) {
      const captured = Math.min(6, stone[i]),
        total = 2 + captured,
        product = Math.min(total, 2 * oxygen[j])
      return {
        captured,
        total,
        product,
        out: 6 - captured,
        unreacted: total - product,
        excess: stone[i] - captured,
        unused: oxygen[j] - product / 2,
      }
    }
    function tower(v, done) {
      const [i, j] = v,
        { captured, total, product, out, unreacted, excess, unused } = scrub(v)
      return plate(
        '第一段投入 ' +
          stone[i] +
          ' 摩尔碳酸钙，吸收二氧化硫 ' +
          captured +
          ' 摩尔。加上原来库存，共有亚硫酸钙 ' +
          total +
          ' 摩尔。第二段投入氧气 ' +
          oxygen[j] +
          ' 摩尔，生成硫酸钙 ' +
          product +
          ' 摩尔。' +
          (done ? '两段均无相关反应物剩余。' : ''),
        band(23, '来气含 6 mol SO₂　　库存 2 mol CaSO₃') +
          panel(12, 37, 336, 163, steel, 5) +
          chip(17, 42, 326, 153, '#133541', 3) +
          rep(2, (j) => {
            const x = j ? 266 : 94
            return (
              t(x, 63, j ? '氧气' : '碳酸钙', ivory) +
              counter(
                x - (j ? 34 : 55),
                71,
                j ? oxygen[v[1]] : stone[i],
                j ? 5 : 8,
                j ? 'azure' : 'ochre',
                14
              ) +
              panel(x - 8, 84, 16, 15, steel) +
              panel(x - 65, 96, 130, 88, steel, 7) +
              chip(x - 60, 101, 120, 78, '#b7d7de', 3) +
              chip(x - 56, 104, 112, 35, '#e0eeed') +
              rep(2, (h) => r(x - 46 + h * 90, 142, 2, 34, steel[2])) +
              rep(3, (h) => r(x - 39 + 35 * h, 169, 10, 2, white)) +
              t(x, 124, j ? '生成 CaSO₄' : '新生 CaSO₃', ink) +
              counter(x - (j ? 55 : 41), 146, j ? product : captured, j ? 8 : 6, 'jade', 14)
            )
          }) +
          r(155, 131, 49, 20, steel[1]) +
          r(155, 134, 49, 14, steel[3]) +
          r(155, 135, 49, 3, steel[4]) +
          arrow(160, 141, 199, 141, steel[0], 2.4) +
          t(91, 221, '余 SO₂　' + out + ' mol', out ? brick : pine) +
          t(268, 221, '余 CaSO₃　' + unreacted + ' mol', unreacted ? brick : pine) +
          (done
            ? band(249, '每格为 1 mol，库存也需进入氧化段', true)
            : note('每格 1 mol，库存直接送入氧化段', 249)),
        265
      )
    }
    function bleach(done) {
      return plate(
        '二氧化硫使品红溶液和酸性高锰酸钾溶液均褪色。' +
          (done ? '前者生成不稳定的无色物质，后者发生氧化还原反应。' : ''),
        rep(2, (j) => {
          const x = 94 + j * 172
          return (
            t(x, 25, j ? '酸性高锰酸钾' : '品红溶液') +
            tube(x - 44, 130, j ? '#8c4298' : '#da3770', 80, 34, 0.68) +
            tube(x + 44, 130, '#eff7f6', 80, 34, 0.68) +
            arrow(x - 19, 96, x + 19, 96, gray) +
            t(x, 80, 'SO₂', ink) +
            row(
              x,
              161,
              147,
              done ? (j ? '发生电子转移' : '生成无色物质') : '颜色褪去',
              j && done ? pine : edge,
              j && done ? fog : white
            )
          )
        }) + shelf(18, 131, 342, 7, 'slate'),
        180
      )
    }
    function sulfurCycle(i, done) {
      const data = [
        ['SO₂', 'CaSO₃', '+4', '+4', '吸收前后硫元素没有变价'],
        ['CaSO₃', 'CaSO₄', '+4', '+6', '每个硫原子失去 2 个电子'],
        ['O₂', '硫酸盐中的 O', '0', '−2', '一个氧分子得到 4 个电子'],
      ][i]
      return plate(
        '从 ' + data[0] + ' 到 ' + data[1] + '。' + (done ? data[4] : '比较相应元素的化合价。'),
        band(25, i === 2 ? '追踪氧气中的氧原子' : '追踪硫原子') +
          rep(2, (j) => {
            const x = 90 + 180 * j
            return (
              row(x, 73, 145, data[j], ink, ice, 17) +
              row(x, 117, 132, done ? data[j + 2] : '？', j ? pine : brick, j ? fog : warm, 17)
            )
          }) +
          arrow(166, 69, 194, 69, gray) +
          band(
            163,
            done ? data[4] : i === 2 ? '注意每个分子里有两个氧原子' : '钙为 +2 价，化合物中的氧为 −2 价',
            done
          ),
        181
      )
    }
    function controls(i, done) {
      const list = [
        ['检验甲', '品红褪色', '适当加热后复色', '原来的色素可以再现'],
        ['检验乙', 'MnO₄⁻ 被还原', 'SO₂ 变为 SO₄²⁻', '硫由 +4 价升至 +6 价'],
      ][i]
      return plate(
        list.slice(0, done ? 4 : 3).join('，'),
        t(180, 22, list[0], ink, 16) +
          rep(2, (j) => {
            const x = 93 + j * 174
            return (
              tube(x, 128, i ? '#eff7f6' : j ? '#da3770' : '#eff7f6', 87, 39, 0.65) +
              t(x, 157, list[j + 1], ink, 14)
            )
          }) +
          shelf(14, 129, 346, 6, 'slate') +
          (i ? t(180, 88, '同时', gray) : arrow(128, 84, 232, 84, teal)) +
          band(190, done ? list[3] : i ? '哪种微粒给出了电子？' : '颜色还能不能恢复？', done),
        208
      )
    }
    function test(i, done) {
      const k = i + Number(done)
      return plate(
        '等量的两份水样。甲完全氧化后共得硫酸钡 2.33 克，乙消耗碘 4.00 毫摩尔。' +
          (k ? '每份总硫 10 毫摩尔。' : '') +
          (k >= 2 ? '乙中亚硫酸根为 4 毫摩尔。' : '') +
          (k === 3 ? '硫酸根占总硫的 60%。' : ''),
        row(93, 25, 158, '甲 · 测总硫', ink, ice) +
          row(267, 25, 158, '乙 · 测还原性', ink, ice) +
          vessel(93, 118, 96, 66, 0.83, 'water', sediment(5, 64, 86, 17, white, '#a5b0b8'), false) +
          conical(267, 118, 'water', 1.06) +
          shelf(25, 119, 335, 7, 'slate') +
          t(93, 147, k ? '总硫 10.0 mmol' : 'BaSO₄ 2.33 g') +
          t(267, 147, '消耗 I₂ 4.00 mmol') +
          r(31, 166, 298, 24, light) +
          (k >= 2
            ? r(31, 166, 119.2, 24, mint) +
              t(90, 183, 'SO₃²⁻　4.00', pine) +
              t(239, 183, k === 3 ? 'SO₄²⁻　6.00' : 'SO₄²⁻　？', ink)
            : t(180, 183, '每份原样中的两种含硫离子', ink)) +
          note('图中离子和硫原子的物质的量单位为 mmol', 217),
        233
      )
    }
    islandMissions['C05-1'] = {
      title: '岬角脱硫塔',
      crew: 'belt',
      brief: '把烟气中的硫和塔内余料一并转为硫酸钙',
      intro: '窑场停机时，氧化池还剩一批亚硫酸钙。接班后不能只看新进烟气，得把两路含硫物质一起算进去。',
      observe: scene(
        '褪色一定是同一种反应吗',
        '封闭检测系统留下两份实验记录。二氧化硫使品红溶液褪色，也使酸性高锰酸钾溶液褪色。',
        (_, done) => bleach(done),
        choice(
          '仅凭两杯都褪色，就能断定反应的实质相同吗？',
          ['不能，还要确认有色微粒怎样变化', '能，两杯中一定都只是色素被漂白', '能，两杯中一定都是酸碱中和'],
          [
            '颜色变化是现象。判断反应实质要查反应物和产物。',
            '高锰酸根本身有颜色，也能因得到电子而褪色。',
            '不能由酸性环境直接推断发生了中和。',
          ],
          [
            '先比较两杯中有颜色的是不是同一种物质。',
            '有色微粒变少有不同的原因。',
            '除颜色外，查一查有无新生成的无色物质、能否复色或是否发生变价。',
          ],
          '品红褪色和酸性高锰酸钾褪色涉及不同的变化。先到塔中追踪硫元素，再回到显色记录。'
        )
      ),
      operate: bench(
        '恢复两段脱硫',
        '简化模型中，吸收段用碳酸钙把二氧化硫转为亚硫酸钙。氧化段用氧气把亚硫酸钙转为硫酸钙。两段均反应到一种反应物耗尽，忽略其他过程。',
        {
          goal: '本班来气含 6 摩尔二氧化硫，另有 2 摩尔亚硫酸钙库存。把两路硫全转为硫酸钙，不剩碳酸钙或氧气。',
          controls: [
            knob(
              '碳酸钙投入量',
              stone.map((n) => n + ' mol')
            ),
            knob(
              '氧气投入量',
              oxygen.map((n) => n + ' mol')
            ),
          ],
          picture: tower,
          meters: (v) => {
            const q = scrub(v)
            return [
              ['剩余碳酸钙', q.excess + ' mol'],
              ['剩余氧气', q.unused + ' mol'],
              ['硫酸钙', q.product + ' mol'],
            ]
          },
          check: (v) => {
            const s = scrub(v)
            if (s.out) return '第一段还有二氧化硫没有被吸收。调整吸收剂。'
            if (s.excess) return '来气中的硫已全部进入吸收产物。库存的亚硫酸钙也需要碳酸钙吗？'
            if (s.unreacted) return '还有亚硫酸钙没有被氧化。计算供氧量时要把库存加回。'
            return s.unused ? '硫已全部转为硫酸钙，供氧量还有余地。能否再少用一些？' : true
          },
          hints: [
            '先独立调节吸收段，使二氧化硫与碳酸钙都没有剩余。',
            '一个亚硫酸钙的化学式单位转成硫酸钙，要多一个氧原子。',
            '氧气是双原子分子。把第二段收到的亚硫酸钙总量除以 2。',
          ],
          pass: '新生成 6 摩尔亚硫酸钙，连同库存共 8 摩尔。每两个亚硫酸钙需要一个氧分子，补入 4 摩尔氧气恰好够用。',
          submit: '核查硫的去向',
        }
      ),
      discover: scene(
        '分别寻找反应证据',
        '检验甲的记录补充了复色现象，检验乙的记录补充了含硫和含锰产物。按两份记录分别判断。',
        controls,
        choice(
          '品红褪色后经适当加热又恢复红色。哪种解释最合理？',
          ['二氧化硫与品红形成不稳定的无色物质', '品红被完全氧化成二氧化碳和水', '品红只是被大量水稀释了'],
          [
            '无色物质可以分解，使原来的颜色再现。',
            '如果有色分子被完全破坏，仅靠加热不能恢复原来的红色。',
            '记录中没有大量加水，且复色与形成不稳定的无色物质相符。',
          ],
          [
            '观察颜色是永久消失还是能够恢复。',
            '把复色与完全破坏有色物质的假设相比较。',
            '能重新得到原色，说明在该条件下形成的无色物质不稳定。',
          ],
          '二氧化硫对品红的漂白具有可逆性。不能据此断言它能漂白所有有色物质。'
        ),
        choice(
          raw`乙中 $\ce{MnO4-}$ 变为 $\ce{Mn^2+}$，硫进入 $\ce{SO4^2-}$。硫在这次变化中起了什么作用？`,
          [
            '硫失电子，二氧化硫起还原剂作用',
            '硫得电子，二氧化硫起氧化剂作用',
            '硫的价态不变，只有锰发生变价',
          ],
          [
            '锰的化合价降低，硫的化合价相应升高。',
            '电子由二氧化硫提供，转移给高锰酸根。',
            '锰得到的电子必须有来源。追踪硫在前后两种微粒中的价态。',
          ],
          ['高锰酸根中的锰为 +7 价。', '锰变为 +2 价，需要得到电子。', '能给出电子的反应物是还原剂。'],
          '二氧化硫中的硫为 +4 价，处于中间价态。转化为 +6 价时二氧化硫起还原剂作用，若硫转为零价，二氧化硫则起氧化剂作用。'
        )
      ),
      derive: scene(
        '用两条守恒关系核查供氧量',
        raw`吸收段为 $\ce{CaCO3 + SO2 -> CaSO3 + CO2}$。第二段中 $\ce{CaSO3}$ 被氧气氧化为 $\ce{CaSO4}$。分别检查元素守恒和电子守恒。`,
        sulfurCycle,
        choice(
          '在吸收段，硫的化合价如何变化？',
          ['均为 +4 价', '从 +4 升至 +6', '从 +4 降至 +2'],
          [
            '两种化合物中硫均为 +4 价。',
            '亚硫酸钙中只有三个氧，硫还未升至 +6 价。',
            '+2 是钙在亚硫酸钙中的价态。',
          ],
          [
            '二氧化硫中两个氧均为 −2 价。',
            '亚硫酸钙整体不带电，钙为 +2 价。',
            '设硫为 $x$ 价，$2+x+3\\times(-2)=0$。',
          ],
          '二氧化硫作为酸性氧化物参与吸收。第一段没有变价，一个硫原子转入一个亚硫酸根。'
        ),
        numeric(
          '每摩尔亚硫酸钙在第二段转化为硫酸钙，硫元素失去多少摩尔电子？',
          2,
          'mol',
          '不要把硫酸根所带的电荷数直接当成变价数。比较两种盐中硫的价态。',
          ['硫酸钙中钙仍为 +2 价。', '四个氧的化合价合计为 −8，硫为 +6 价。', '用最终价态减去 +4。'],
          raw`硫从 $+4$ 升至 $+6$，每个硫原子失去两个电子。每摩尔亚硫酸钙中有一摩尔硫。`
        ),
        numeric(
          '一摩尔氧气在该氧化过程中可接受多少摩尔电子？',
          4,
          'mol',
          '每个氧原子从 0 价降至 −2 价，还要乘每个氧气分子中的原子数。',
          ['单质中氧的化合价为零。', '进入硫酸盐后氧为 −2 价。', '一个氧分子含两个氧原子。'],
          raw`每摩尔氧气得 4 摩尔电子，对应 2 摩尔亚硫酸钙。$\ce{2CaSO3 + O2 -> 2CaSO4}$，两边氧原子数也相等。`
        )
      ),
      guide: scene(
        '用两份读数区分硫的价态',
        raw`水样只含 $\ce{Na2SO3}$ 和 $\ce{Na2SO4}$ 两种溶质。取等体积的甲、乙两份。甲把硫全转为硫酸根后定量沉淀为 $\ce{BaSO4}$。乙中只有亚硫酸根能与碘反应。试剂均不引入硫。`,
        test,
        numeric(
          raw`甲得 $2.33\ \mathrm g$ 硫酸钡，$M(\ce{BaSO4})=233\ \mathrm{g/mol}$。每份原样共有多少毫摩尔硫原子？`,
          10,
          'mmol',
          '硫酸钡记录了两种含硫离子的总量。留意摩尔到毫摩尔的换算。',
          ['一个硫酸钡化学式单位含一个硫原子。', '用硫酸钡质量除以摩尔质量。', '把得到的摩尔数乘 1000。'],
          raw`$2.33/233=0.0100\ \mathrm{mol}=10.0\ \mathrm{mmol}$。甲管单独给不出原有硫酸根的量。`
        ),
        numeric(
          raw`乙恰好消耗 $4.00\ \mathrm{mmol}$ 的 $\ce{I2}$。已知碘转为 $\ce{I-}$，亚硫酸根转为硫酸根。乙原有多少毫摩尔亚硫酸根？`,
          4,
          'mmol',
          '比较一个碘分子得到的电子数和一个亚硫酸根失去的电子数。',
          [
            '一个碘分子含两个零价碘原子。',
            '一个碘分子变成两个碘离子，共得两个电子。',
            '一个亚硫酸根变为硫酸根恰好失去两个电子。',
          ],
          raw`$\ce{I2}$ 与 $\ce{SO3^2-}$ 按 $1:1$ 反应，所以乙原有 $4.00\ \mathrm{mmol}$ 亚硫酸根。`
        ),
        numeric(
          '原样中以硫酸根形式存在的硫原子，占全部硫原子的百分之几？',
          60,
          '%',
          '乙测的是亚硫酸根。先从甲给出的总硫量扣去这部分，再求比例。',
          [
            '两份水样体积相等，可以直接合用数据。',
            '总硫有 10.0 毫摩尔，原有亚硫酸根为 4.00 毫摩尔。',
            '用差值除以总硫量，再写成百分数。',
          ],
          raw`原有硫酸根 $10.0-4.00=6.00\ \mathrm{mmol}$，占 $60\%$。若要直接检验原样中的硫酸根，预处理不能先把亚硫酸根氧化。`
        )
      ),
    }
  }

  {
    const salts = [3, 4, 6, 8]
    function gasWindow(x, y, w, h, tan = false) {
      return g(
        x,
        y,
        panel(0, 0, w, h, steel, 4) +
          chip(5, 5, w - 10, h - 10, tan ? '#ae5837' : '#e6f6f7') +
          r(10, 10, 4, h * 0.42, tan ? '#f7b07c' : white) +
          r(10, h * 0.69, 3, h * 0.19, tan ? '#de804c' : white) +
          r(w - 13, 8, 5, h - 16, tan ? '#874332' : '#acd1d5') +
          r(15, 7, w * 0.46, 2, tan ? '#eb9562' : white) +
          r(7, h - 11, w - 15, 4, tan ? '#9a4d2e' : '#bcdddf')
      )
    }
    function gasLog(done) {
      return plate(
        '密闭分析窗中，气体接触氧气前无色，随后变为红棕色。' + (done ? '颜色记录的是观察当时的组成。' : ''),
        band(26, '同一份气样，先后两次观察') +
          gasWindow(23, 54, 105, 83) +
          gasWindow(232, 54, 105, 83, true) +
          arrow(138, 98, 222, 98, teal) +
          t(180, 80, '补入 O₂', edge) +
          t(75, 161, '无色', ink) +
          t(284, 161, '红棕色', brick) +
          (done ? band(192, '须区分气体刚生成时和接触氧气以后', true) : ''),
        208
      )
    }
    const atom = (x, y, oAtom = true) => ball(x, y, 8, oAtom ? 'rose' : 'azure')
    const gas = (x, y, one) =>
      one
        ? atom(x - 7, y, false) + atom(x + 7, y)
        : atom(x - 12, y + 4) + atom(x + 12, y + 4) + atom(x, y - 4, false)
    const charge = (x, y, k = 7) => ball(x, y, k, 'ochre') + r(x - 3.5, y - 1, 7, 2, ink)
    function align([a, b], done) {
      const n = salts[b],
        e = 4 + 2 * a
      return plate(
        '假设 4 毫摩尔气体中有一氧化氮 ' +
          a +
          ' 毫摩尔、二氧化氮 ' +
          (4 - a) +
          ' 毫摩尔。气体一侧对应得到 ' +
          e +
          ' 毫摩尔电子。配给铜离子的硝酸根为 ' +
          n +
          ' 毫摩尔。' +
          (done ? '两行电量与成盐需要都相符。' : ''),
        band(23, '铜 3 mmol　　气体合计 4 mmol') +
          panel(13, 38, 334, 74, steel, 5) +
          chip(18, 43, 324, 64, '#163642', 3) +
          rep(4, (j) => {
            const x = 63 + 78 * j
            return gas(x, 65, j < a) + t(x, 97, j < a ? 'NO' : 'NO₂', white)
          }) +
          t(67, 140, '铜给出', edge) +
          rep(6, (j) => charge(145 + 16 * j, 135, 6)) +
          t(67, 165, '生成气体用去', edge, 13) +
          rep(e, (j) => charge(145 + 16 * j, 160, 6)) +
          t(67, 191, '留作硝酸根', edge) +
          counter(138, 179, n, 8, 'azure', 16) +
          note(done ? '电子得失相等，硝酸根也恰好配足' : '图中每个符号代表 1 mmol', 218, done ? pine : gray),
        233
      )
    }
    function sameCopper(i, done) {
      const which = i === 0
      return plate(
        (which
          ? '两次铜都失去六毫摩尔电子，分别只生成一氧化氮或只生成二氧化氮。'
          : '两次各生成三毫摩尔铜离子，硝酸根是盐中唯一的阴离子。') +
          (done ? (which ? '前者气体为二毫摩尔，后者六毫摩尔。' : '两次各需六毫摩尔硝酸根。') : ''),
        band(26, which ? '铜失去的电子均为 6 mmol' : '溶液中两次均生成 3 mmol Cu²⁺') +
          rep(2, (j) => {
            const x = 94 + j * 172
            return (
              t(x, 57, j ? '只生成 NO₂' : '只生成 NO', ink) +
              (which
                ? rep(6, (k) => charge(x - 54 + 22 * k, 88)) +
                  (j
                    ? rep(6, (k) => dim(x - 62 + 22 * k, 105, x - 46 + 22 * k, 105, brick))
                    : rep(2, (k) => dim(x - 63 + 66 * k, 105, x - 3 + 66 * k, 105, blue))) +
                  t(x, 135, j ? '每个分子对应 1e⁻' : '每个分子对应 3e⁻', edge)
                : vessel(
                    x,
                    138,
                    102,
                    69,
                    0.79,
                    'cu',
                    t(29, 36, 'Cu²⁺', ink) + t(72, 36, 'Cu²⁺', ink) + t(50, 57, 'Cu²⁺', ink),
                    false
                  )) +
              row(
                x,
                168,
                146,
                done
                  ? which
                    ? j
                      ? '6 mmol NO₂'
                      : '2 mmol NO'
                    : '6 mmol NO₃⁻'
                  : which
                    ? '气体　？'
                    : '成盐的 NO₃⁻　？',
                done ? pine : ink,
                done ? fog : white
              )
            )
          }),
        187
      )
    }
    function evidence(i, done) {
      if (i < 2) {
        const a = i === 0 ? 'NO' : 'NO₂'
        return plate(
          '追踪硝酸根中的氮。从硝酸根变为 ' +
            a +
            '。' +
            (done ? '氮从正五价变为' + (i ? '正四价。' : '正二价。') : ''),
          t(180, 29, '只跟踪氮原子', edge, 15) +
            gas(75, 89, false) +
            atom(75, 70) +
            t(75, 133, 'NO₃⁻ 中的 N', ink) +
            label(75, 166, '+5 价', brick, 15) +
            arrow(131, 88, 229, 88, teal) +
            gas(285, 89, !i) +
            t(285, 133, a + ' 中的 N', ink) +
            label(285, 166, done ? (i ? '+4 价' : '+2 价') : '？', pine, 15) +
            (done ? rep(i ? 1 : 3, (j) => charge(180 + (i ? 0 : 22 * j - 22), 65)) : '') +
            note('蓝色表示氮，红色表示氧，只示原子组成', 201),
          218
        )
      }
      return plate(
        '铜完全反应。铜离子为 3 毫摩尔，气体含 4 毫摩尔氮原子。' + (done ? '盐中还有 6 毫摩尔氮。' : ''),
        band(25, '反应消耗的 HNO₃ 中的氮') +
          p('M180 32V50H91V67M180 50H269V67', edge, 2) +
          t(91, 85, '还原成气体', brick) +
          t(269, 85, '留在盐中', blue) +
          gasWindow(41, 96, 100, 67, true) +
          vessel(269, 163, 102, 66, 0.79, 'cu') +
          t(91, 192, 'N　4 mmol', edge) +
          t(269, 192, 'Cu²⁺　3 mmol', edge) +
          (done ? band(222, '消耗硝酸为 4 mmol + 6 mmol = 10 mmol', true) : ''),
        239
      )
    }
    function recycle(i, done) {
      const k = i + Number(done)
      return plate(
        '回收系统，铜变成铜离子，氮由正五价变为较低价态，最后又回到正五价。' +
          (k ? '铜失电子 10 毫摩尔。' : '') +
          (k >= 2 ? '气体再氧化时也给出 10 毫摩尔电子。' : '') +
          (k === 3 ? '氧气接受这些电子，需 2.50 毫摩尔。' : ''),
        band(25, '反应器与回收器之间无气体损失') +
          row(74, 62, 111, '溶解铜', brick, warm) +
          row(285, 62, 111, '回收硝酸', blue, ice) +
          conical(74, 146, 'cu', 1.02) +
          gasWindow(142, 84, 77, 54, true) +
          vessel(285, 146, 81, 66, 0.71, 'water', bubbles(39, 58, 6)) +
          arrow(113, 112, 139, 112, teal) +
          arrow(221, 112, 241, 112, teal) +
          t(74, 170, k ? '失 10.0 mmol e⁻' : '0.320 g Cu', edge) +
          t(285, 170, k >= 2 ? '转移 10.0 mmol e⁻' : '氧气和水', edge) +
          t(180, 198, 'N　+5 价 → 较低价 → +5 价', ink, 15) +
          (k === 3 ? band(228, '10.0 mmol 电子对应 2.50 mmol 氧气', true) : ''),
        242
      )
    }
    islandMissions['C05-2'] = {
      title: '铜版回收舱',
      crew: 'tower',
      brief: '从铜的用量和气样总量还原硝酸的两条去路',
      intro: '旧海图的铜版送进密闭回收舱。气体记录混在了一起，盐液记录却还在。利用两项守恒关系修复反应档案。',
      observe: scene(
        '哪一刻的颜色才算数',
        '在封闭的气样分析记录中，铜与硝酸反应生成的无色气体接触氧气后变成红棕色。',
        (_, done) => gasLog(done),
        choice(
          '根据接触氧气后的红棕色，能断定原反应直接生成了红棕色气体吗？',
          [
            '不能，原气体可能在接触氧气后才被氧化',
            '能，氧气本身无色，混合后颜色不可能变化',
            '能，铜与酸反应必定生成这种气体',
          ],
          [
            '把气体的生成和随后发生的反应分开记录。',
            '无色的氧气仍可能与另一种气体反应。',
            '不同酸、不同浓度下，铜的反应情况并不相同。',
          ],
          ['按时间顺序看两次颜色。', '接触氧气后出现了新颜色。', '原来无色的含氮气体能否被氧化为二氧化氮？'],
          raw`$\ce{2NO + O2 -> 2NO2}$。一氧化氮无色，二氧化氮红棕色。还原原反应要用气体刚生成时的组成。`
        )
      ),
      operate: bench(
        '重排气样和盐液档案',
        raw`模拟档案中，$3\ \mathrm{mmol}$ 铜全部变为 $\ce{Cu^2+}$。初生气体只有 $\ce{NO}$ 和 $\ce{NO2}$，合计 $4\ \mathrm{mmol}$，不计后续反应。每形成一个分子，氮分别得到 3 个和 1 个电子。`,
        {
          goal: '为两种初生气体分配数量，再配齐硝酸铜需要的硝酸根。让电子得失相等，盐中正负电荷也相等。',
          controls: [
            knob(
              '分给 NO 的量，其余为 NO₂',
              [0, 1, 2, 3, 4].map((n) => n + ' mmol')
            ),
            knob(
              '计入 Cu(NO₃)₂ 的硝酸根',
              salts.map((n) => n + ' mmol')
            ),
          ],
          picture: align,
          meters: ([a, b]) => [
            ['NO₂', 4 - a + ' mmol'],
            ['氮得到的电子', 4 + 2 * a + ' mmol'],
            ['盐中硝酸根', salts[b] + ' mmol'],
          ],
          check: ([a, b]) => {
            if (4 + 2 * a < 6) return '铜给出的电子还有剩余。哪一种气体每个分子要用的电子更多？'
            if (4 + 2 * a > 6)
              return '这份气样需要的电子超过了铜能给出的量。能否保持气体总量，把一部分换成另一种气体？'
            if (salts[b] < 6) return '气样已符合电子守恒。每个铜离子带两个单位正电荷，还需多少个一价阴离子？'
            return salts[b] > 6 ? '气样符合记录，但给盐分配的硝酸根过多。核对硝酸铜的化学式。' : true
          },
          hints: [
            '先看黄色的电子。一个铜原子失去两个电子。',
            '每把一份二氧化氮改分为一氧化氮，需要的电子就会多两份。',
            '硝酸铜中的硝酸根未被还原。它的物质的量是铜离子的两倍。',
          ],
          pass: '一氧化氮和二氧化氮分别为 1、3 毫摩尔，对应 6 毫摩尔电子。另有 6 毫摩尔硝酸根留在铜盐中。',
          submit: '核验两本档案',
        }
      ),
      discover: scene(
        '让铜的用量保持不变',
        '比较两个理想化记录。铜都变成二价铜离子，一份的还原产物只有一氧化氮，另一份只有二氧化氮。',
        sameCopper,
        choice(
          '哪份记录的初生气体物质的量更大？',
          ['只生成二氧化氮的一份', '只生成一氧化氮的一份', '两份相同'],
          [
            '电子总量一样，每个分子需要的电子越少，就能形成越多分子。',
            '一氧化氮的生成要得到更多电子，相同电子量只能生成较少的一氧化氮。',
            '相同的是转移的电子量。气体的量还取决于每个分子需要几个电子。',
          ],
          [
            '把同样多的电子分成若干组。',
            '生成一氧化氮时三个电子一组。',
            '生成二氧化氮时一个电子一组，比较组数。',
          ],
          raw`有 $6\ \mathrm{mmol}$ 电子，只能生成 $2\ \mathrm{mmol}$ 的 $\ce{NO}$，却能生成 $6\ \mathrm{mmol}$ 的 $\ce{NO2}$。`
        ),
        choice(
          '两份中，计入硝酸铜的硝酸根数量怎样比较？',
          ['一样多', '只生成一氧化氮时更多', '只生成二氧化氮时更多'],
          [
            '铜离子等量，组成相同的盐。',
            '还原产物对应的电子数不会改变硝酸铜的组成。',
            '把形成气体的氮和留在盐中的氮分开。',
          ],
          ['两份都生成二价铜离子。', '每份的铜离子都等量。', '比较硝酸铜中一份铜需要几份硝酸根。'],
          '硝酸铜的组成固定。铜等量时，成盐所需的硝酸根等量。气体量不同会改变硝酸的总消耗量。'
        )
      ),
      derive: scene(
        '从化合价到硝酸总量',
        '硝酸根整体带一个单位负电荷，氧为 −2 价，所以氮为 +5 价。分别追踪两个还原方向和未被还原的氮。',
        evidence,
        numeric(
          '一个硝酸根中的氮转化为一氧化氮中的氮，得到几个电子？',
          3,
          '个',
          '先求一氧化氮中氮的化合价，再比较它与 +5 的差。',
          ['一氧化氮是中性分子。', '其中只有一个 −2 价的氧。', '还原时氮从 +5 价降低到一氧化氮中的价态。'],
          raw`$\ce{NO}$ 中氮为 $+2$ 价，降低了 $3$ 价，得到三个电子。`
        ),
        numeric(
          '一个硝酸根中的氮若转化为二氧化氮中的氮，得到几个电子？',
          1,
          '个',
          '二氧化氮的分子整体不带电，两个氧的化合价之和为 −4。',
          ['重新求二氧化氮中氮的化合价。', '用 +5 减去这个化合价。'],
          raw`$\ce{NO2}$ 中氮为 $+4$ 价，比硝酸根中低 $1$ 价。两种气体共存时，得电子总量为 $3n(\ce{NO})+n(\ce{NO2})$。`
        ),
        numeric(
          '档案中生成 3 毫摩尔铜离子，气体共含 4 毫摩尔氮原子。无其他含氮产物，实际消耗硝酸多少毫摩尔？',
          10,
          'mmol',
          '硝酸中有一部分氮没有变价，但已计入反应生成的盐。',
          ['硝酸中的氮只去了气体和铜盐。', '铜盐中每份铜对应两份氮。', '把盐中的氮与气体中的氮相加。'],
          raw`消耗的硝酸为 $(2\times3+4)\ \mathrm{mmol}=10\ \mathrm{mmol}$。其中被还原的硝酸只有 $4\ \mathrm{mmol}$。`
        )
      ),
      guide: scene(
        '不用测气体组成，也能算出供氧量吗',
        raw`另一批 $0.320\ \mathrm g$ 铜与硝酸反应，生成硝酸铜和未知比例的 $\ce{NO}$、$\ce{NO2}$ 及水。气体全部进入回收器，用氧气和足量水转回硝酸。忽略其他反应。`,
        recycle,
        numeric(
          raw`取 $M(\ce{Cu})=64\ \mathrm{g/mol}$，铜共失去多少毫摩尔电子？`,
          10,
          'mmol',
          '铜先换成物质的量，再乘每个铜原子失去的电子数。检查单位是毫摩尔。',
          [
            '质量除以摩尔质量，得到摩尔数。',
            '一个铜原子变为一个铜离子时失去两个电子。',
            '最后把摩尔换成毫摩尔。',
          ],
          raw`$n(\ce{Cu})=5.00\ \mathrm{mmol}$，转移的电子为 $10.0\ \mathrm{mmol}$。`
        ),
        choice(
          '气体中的氮全部回到硝酸中，回收这一步氮共失去多少电子？',
          ['10.0 毫摩尔', '5.00 毫摩尔', '无法确定，须先测两种气体的比例'],
          [
            '每个氮原子都回到原来的化合价。',
            '5.00 毫摩尔是铜的量。一个铜原子给出两个电子。',
            '两条路径都从 +5 价出发并回到 +5 价，比例不会影响合计。',
          ],
          [
            '把两段反应连起来。',
            '氮原子的起点和终点都是 +5 价。',
            '第一步氮得到的电子，在第二步要全部失去。',
          ],
          '第一步氮得到多少电子，第二步就失去多少电子。即使分别不知道两种氮氧化物的量，电子总量也可以确定。'
        ),
        numeric(
          '回收器中的氧气全部转化为含 −2 价氧的物质。理论上至少消耗多少毫摩尔氧气？',
          2.5,
          'mmol',
          '一分子氧气含两个氧原子。每个氧原子在反应中降低两价。',
          ['回收器中得到电子的反应物为氧气。', '每个氧分子共得到四个电子。'],
          raw`$n(\ce{O2})=10.0/4=2.50\ \mathrm{mmol}$。把两段连起来看，铜失去的电子最终由氧气接受。`
        )
      ),
    }
  }

  {
    const portions = [4, 8, 12, 16],
      removedFraction = [0, 0.25, 0.5]
    const alarm = ([i, j]) => {
      const nh = portions[i],
        lost = nh * removedFraction[j]
      return { nh, lost, left: 20 - lost, pres: 100 - 5 * lost }
    }
    function chamber(x, y, open = false, drop = false, scale = 1) {
      // Gas is colorless. The two-tone jet marks water entering the bulb
      // and then turning pink in the presence of phenolphthalein.
      const bulb = 'M-14 56V40A46 46 0 1 1 14 40V56'
      return g(
        x,
        y,
        vessel(0, 162, 128, 51, 0.68, 'water', '', false) +
          p(bulb, ink, 2.3, '#f2fbfe') +
          (open
            ? f('M-33 24H33Q23 39 13 40V53H-13V40Q-23 39 -33 24Z', '#e882a0') +
              l(-33, 24, 33, 24, '#c43f6e', 1.8)
            : '') +
          arc(0, -4, 40, 195, 260, white, 4.5) +
          arc(0, -4, 42, 314, 397, '#97c1c2', 2.4) +
          panel(-19, 50, 38, 13, graphite) +
          r(-5, -6, 10, 152, '#ebfcff') +
          p('M-5 146V-6M5 -6V146', edge, 2) +
          r(-3, -3, 6, 149, open ? '#a9deea' : '#e9f6fa') +
          (open
            ? r(-3, -22, 6, 25, '#62bbe2') + r(-2, -2, 2, 139, white) + eachWaterJet()
            : drop
              ? inkLab.droplet(17, 19, 'water', 0.86) + inkLab.droplet(14, 30, 'water', 0.65)
              : '') +
          panel(-12, 78, 24, 15, steel) +
          (open ? panel(-4, 73, 8, 24, 'jade') : panel(-16, 81, 32, 9, 'clay')) +
          r(-62, 163, 124, 5, steel[2]) +
          g(
            -35,
            -30,
            panel(-9, -9, 18, 14, graphite) +
              r(-3, 5, 6, 22, '#7a9699') +
              r(-1, 5, 2, 20, '#e7fbfd') +
              panel(-7, -28, 14, 23, 'clay') +
              (drop ? inkLab.droplet(0, 34, 'water', 0.82) : ''),
            -46
          ),
        0,
        scale
      )
    }
    function eachWaterJet() {
      return rep(2, (j) =>
        group(
          p('M0 -9Q2 -49 22 -27Q32 -16 28 1', '#d73f75', 2.8) +
            rep(4, (h) => dot(29 - (h % 2) * 6, 3 + 5 * h, 1.5, '#e16c8d')),
          j ? 'transform="scale(-1 1)"' : ''
        )
      )
    }
    function valve(v, done) {
      const [i, j] = v,
        { nh, lost, left, pres } = alarm(v)
      return plate(
        '阀门打开前的等温气样。起始氨 ' +
          nh +
          ' 份，空气 ' +
          (20 - nh) +
          ' 份，已溶解氨 ' +
          lost +
          ' 份。' +
          (done ? '开阀以后出现红色喷泉。' : ''),
        chamber(83, 77, done, j > 0, 0.84) +
          t(83, 242, done ? '开阀后的瞬间' : '阀门关闭', done ? pine : edge) +
          panel(160, 18, 187, 190, steel, 6) +
          chip(165, 23, 177, 180, ink, 3) +
          t(254, 47, done ? '开阀前的记录' : '气相分子数示意', white) +
          rep(20, (k) => {
            const x = 187 + 33 * (k % 5),
              y = 69 + 24 * Math.floor(k / 5)
            return k < nh - lost
              ? ball(x, y, 9, 'azure')
              : k < nh
                ? o(x, y, 8, 'none', sun, 1.2)
                : ball(x, y, 9, 'slate')
          }) +
          ball(186, 174, 7, 'azure') +
          t(207, 179, '氨', white) +
          ball(245, 174, 7, 'slate') +
          t(278, 179, '空气', white) +
          t(254, 226, '空圈表示已溶解的氨', edge, 13) +
          t(254, 248, '开阀前　' + pres + ' kPa', done ? pine : ink),
        265
      )
    }
    function before(done) {
      return plate(
        '烧瓶中盛有含氨气体，导管下端浸入滴有酚酞的水中。' + (done ? '喷泉出现前，水先由下向上流动。' : ''),
        chamber(83, 65, false, true, 0.72) +
          t(248, 38, '含氨气体', edge, 15) +
          arrow(194, 43, 118, 57, gray, 1.5) +
          t(249, 86, '刚挤入少量水', edge) +
          t(248, 130, '下方是含酚酞的水', edge) +
          arrow(187, 140, 134, 161, gray, 1.5) +
          (done ? arrow(111, 150, 111, 119, blue, 2.2) + t(248, 178, '开阀后水会上升', blue) : ''),
        206
      )
    }
    function record(i, done) {
      if (!i)
        return plate(
          '两次起初均有 20 份分子。第一份含 4 份氨，第二份含 12 份氨，各自溶解一半的氨。' +
            (done ? '剩余气相分子分别为 18 份和 14 份。' : ''),
          band(25, '起始均为 100 kPa，各溶解原有氨的一半') +
            rep(2, (j) => {
              const x = 94 + 172 * j,
                n = j ? 12 : 4
              return (
                t(x, 55, '原有氨 ' + n + ' 份', ink) +
                rep(20, (k) => {
                  const u = x - 50 + 25 * (k % 5),
                    z = 77 + 20 * Math.floor(k / 5)
                  return k < n / 2 ? o(u, z, 7, 'none', brick, 1.5) : ball(u, z, 7, k < n ? 'azure' : 'slate')
                }) +
                t(x, 175, done ? (j ? '剩 14 份' : '剩 18 份') : '剩余气体　？', done ? pine : ink)
              )
            }) +
            note('蓝球为氨，灰球为空气，空圈表示已溶解', 202),
          218
        )
      return plate(
        '开阀后的红色喷泉。' + (done ? '水上升的原因是压差，显红色的原因是碱性。' : ''),
        chamber(86, 64, true, true, 0.74) +
          t(253, 47, '现象一　水向上运动', ink) +
          t(253, 77, done ? '外界压强更大' : '动力来自哪里？', done ? pine : gray) +
          t(253, 129, '现象二　液体变红', ink) +
          t(253, 159, done ? '氨水呈碱性' : '谁改变了酸碱性？', done ? brick : gray),
        203
      )
    }
    function nitrogen(i, done) {
      const steps = [
        ['NH₄⁺ + OH⁻', 'NH₃↑ + H₂O', '铵根向氢氧根转移一个质子'],
        ['NH₃ + H⁺', 'NH₄⁺', '每摩尔氨结合一摩尔氢离子'],
        ['NH₃ 溶于水', '湿润的红色石蕊试纸', '生成 OH⁻，水膜呈碱性'],
      ][i]
      return plate(
        steps[0] + '，' + steps[1] + '。' + (done ? steps[2] : ''),
        band(25, ['铵盐与强碱共热', '用过量盐酸吸收氨', '检验气体'][i]) +
          rep(2, (j) => {
            const x = 87 + j * 186
            if (i === 2 && j)
              return (
                panel(x - 54, 63, 108, 37, 'sand') +
                chip(x - 50, 66, 100, 30, done ? '#70aeef' : '#ed7585') +
                t(x, 130, '湿润的石蕊试纸', ink)
              )
            const n = i === 0 ? (!j ? 4 : 3) : i === 1 ? (j ? 4 : 3) : 3
            return (
              ball(x - 15, 87, 8, pearl) +
              ball(x + 15, 87, 8, pearl) +
              ball(x, 81, 15, 'azure') +
              (n === 4 ? ball(x, 62, 8, pearl) : '') +
              ball(x, 96, 9, pearl) +
              t(x, 131, steps[j], ink)
            )
          }) +
          arrow(133, 81, 206, 81, teal) +
          band(
            169,
            done ? steps[2] : i === 2 ? '试纸上的水膜参与了什么变化？' : '只示含氮微粒的原子组成',
            done
          ),
        186
      )
    }
    function standard(i, done) {
      const n = i + Number(done)
      return plate(
        '两份吸收液起初相同。空白组耗碱 28.0 毫升，样品组耗碱 8.0 毫升，氢氧化钠的浓度为每升 0.200 摩尔。' +
          (n ? '两组差 20.0 毫升。' : '') +
          (n >= 2 ? '样品释放的氨为 4.00 毫摩尔。' : '') +
          (n >= 3 ? '样品中氮的质量分数为百分之十四。' : ''),
        band(26, '只中和剩余强酸，碱液浓度相同') +
          rep(2, (j) => {
            const y = 64 + 44 * j,
              w = j ? 56 : 196
            return (
              t(48, y + 5, j ? '样品' : '空白', edge) +
              panel(90, y - 11, w, 22, 'azure') +
              t(319, y + 5, j ? '8.0 mL' : '28.0 mL', ink, 14)
            )
          }) +
          (n ? dim(146, 128, 286, 128, teal) + t(216, 151, '差 20.0 mL', pine) : '') +
          (n >= 2 ? band(181, n === 2 ? '对应 4.00 mmol 氨' : '0.0560 g 氮占样品的 14.0%', true) : ''),
        198
      )
    }
    islandMissions['C05-3'] = {
      title: '海风喷泉馆',
      crew: 'flight',
      brief: '还原一次压强记录，再让喷泉重新出现',
      intro: '喷泉馆留下了一张压强曲线和两列打乱的气样记录。锁定开阀前的那一刻，才能解释水为什么往高处走。',
      observe: scene(
        '水要自己爬上去吗',
        '这是密闭演示的模拟回放。上方烧瓶内有氨和空气，下方盛有滴加酚酞的水。阀门暂时关着，先向瓶内挤入少量水。',
        (_, done) => before(done),
        choice(
          '若开阀后水沿管上升，开阀前应具备什么压强条件？',
          [
            '外界大气压高于瓶内气压，压差足以推动水上升',
            '瓶内气压比外界大气压更高',
            '只要水能变红，压强是否变化无关紧要',
          ],
          [
            '外界大气压作用在下方水面上。',
            '瓶内气体压强越大，越会阻碍水上升。',
            '酚酞显色反映酸碱性。它不能提供推动水上升所需的力。',
          ],
          [
            '找出开口水槽的自由液面。',
            '外界大气压和瓶内气体压强作用的方向相反。',
            '水若进入瓶内，推动水的压强要更大。',
          ],
          '氨极易溶于水。瓶内气相分子数迅速减少，瓶内气压降低，外界大气压可将水压入瓶中。'
        )
      ),
      operate: bench(
        '拼回开阀前的气样',
        '只计算开阀前。起初总压为 100 千帕，气相分成等量的 20 份。此时温度和气相体积不变，气压与气相总物质的量成正比。忽略水蒸气和空气溶解。',
        {
          goal: '调出起始氨所占的比例和已经溶解的氨占原有氨的比例。使开阀前的总压恰为记录中的 70 千帕。',
          controls: [
            knob(
              '起始气相中氨的体积分数',
              portions.map((n) => n * 5 + '%')
            ),
            knob('已溶解的氨占原有氨的比例', ['0%', '25%', '50%']),
          ],
          picture: valve,
          meters: (v) => {
            const { nh, lost, left } = alarm(v)
            return [
              ['原有氨', nh + ' 份'],
              ['已溶解', lost + ' 份'],
              ['气相合计', left + ' 份'],
            ]
          },
          check: (v) => {
            const { lost, pres } = alarm(v)
            if (!lost) return '还没有氨离开气相。仅改变气体种类比例，总压会改变吗？'
            if (pres > 70) return '气压偏高。比较同一份气体在溶解前后减少了多少份氨。'
            return pres < 70 ? '气相减少得太多。检查溶解比例的分母是原有氨的量，还是气体总量。' : true
          },
          hints: [
            '把 100 千帕分给等量的 20 份气体。',
            '气压从 100 降至 70 千帕，共有 6 份气体溶解。',
            '只有氨溶解。用起始氨的份数乘第二项比例。',
          ],
          pass: '原有 12 份氨，6 份溶解。剩下的 6 份氨和 8 份空气共同提供 70 千帕压强。开阀后水进入，原来的定容条件随即改变。',
          submit: '核对记录并开阀',
        }
      ),
      discover: scene(
        '把喷泉的两个现象分开',
        '两次都在瓶内溶解了原有氨的一半，初始压强、气相体积和温度相同。空气的溶解忽略不计。',
        record,
        choice(
          '开阀前，哪次瓶内的总压更高？',
          ['原有氨 4 份时', '原有氨 12 份时', '一定相同，因为溶解比例相同'],
          [
            '原有氨较少时，离开气相的氨较少。',
            '原有氨多，实际溶解的氨也更多。',
            '相同的是氨的溶解比例。还要看起始氨有多少。',
          ],
          [
            '把两瓶空气的份数也计入气相。',
            '一半的氨溶解，空气保留。',
            '比较气相分子总数，温度和体积相同时，总数越多，总压越高。',
          ],
          '原有氨较少时，瓶内剩余气相分子较多。若混入大量空气，开阀时内外压强差就较小，喷泉通常较低。'
        ),
        choice(
          '若把下方含酚酞的水换成等量纯水，其他条件相同，预期怎样？',
          ['仍有喷泉，但看不到红色', '不再有喷泉，因为失去酚酞', '仍有红色，氨本身显红色'],
          [
            '水仍能溶解氨。酚酞用来指示碱性。',
            '氨易溶于水这一性质不会随酚酞的去除而消失。',
            '氨是无色气体，氨水也无色。',
          ],
          ['把液体的运动与颜色分别解释。', '水能否上升，取决于足够的内外压强差。', '红色来自酚酞遇碱。'],
          '压差解释运动，指示剂解释颜色。强烈溶解造成的压降还可能引发倒吸，真实的尾气吸收装置需要防倒吸设计。'
        )
      ),
      derive: scene(
        '从铵根出发，再把氨收回来',
        '按氮原子追踪铵根、氨和吸收产物。在检测中把生成气体、检验气体和定量吸收区分开。',
        nitrogen,
        choice(
          '铵根与氢氧根共热，哪个解释符合氮原子和电荷守恒？',
          [
            raw`$\ce{NH4+}$ 交出一个质子，形成 $\ce{NH3}$，$\ce{OH-}$ 接受它形成水`,
            '氮被氧化为氮气',
            '铵根得到一个电子后形成氨',
          ],
          ['一个氮原子从铵根转入一个氨分子。', '氮在铵根和氨中均为 −3 价。', '这里的反应不需外来电子。'],
          ['比较铵根和氨的组成。', '两者相差一个氢和一个单位正电荷。', '氢氧根可与氢离子结合成水。'],
          raw`$\ce{NH4+ + OH- ->[\Delta] NH3 ^ + H2O}$。一摩尔铵根充分反应可生成一摩尔氨。`
        ),
        choice(
          '若用过量盐酸完全吸收 1 摩尔氨，消耗多少摩尔氢离子？',
          ['1 摩尔', '3 摩尔', '4 摩尔'],
          ['氨到铵根要增加一个氢。', '三个氢原子在原氨分子中已经存在。', '四个氢是铵根含有的总数。'],
          ['只看氨分子变为铵根时增加了几个氢。', '吸收前后氮的价态不变。'],
          raw`$\ce{NH3 + H+ -> NH4+}$。用起初强酸提供的氢离子量减去剩余量，就能间接得到氨的量。`
        ),
        choice(
          '用红色石蕊试纸检验氨，为什么要先润湿？',
          ['氨溶入水膜后呈碱性，试纸才会明显变蓝', '水把氨氧化成二氧化氮', '让石蕊先被水变蓝'],
          [
            '氨在水中能使氢氧根浓度增大。',
            '这种检验未引入能使氨发生该变化的氧化剂。',
            '纯水不能使红色石蕊试纸变蓝。',
          ],
          ['检验的是试纸上水膜的酸碱性。', '少量氨与水反应，产生铵根和氢氧根。'],
          raw`$\ce{NH3 + H2O <=> NH4+ + OH-}$。干试纸不变色不能据此排除氨。`
        )
      ),
      guide: scene(
        '用空白组扣掉多余酸',
        raw`$0.400\ \mathrm g$ 肥料中的氮只来自铵盐。足量强碱共热，氨完全释放并被过量盐酸吸收。空白组不加样品。两组起始盐酸相同，用 $0.200\ \mathrm{mol/L}$ 烧碱溶液只中和剩余强酸，忽略干扰。`,
        standard,
        numeric(
          '空白组耗碱 28.0 毫升，样品组耗碱 8.0 毫升。被氨消耗的酸相当于多少毫升这种碱液？',
          20,
          'mL',
          '两组都含相同的起始盐酸。加入样品后，强酸还剩多少由耗碱量反映。',
          ['空白组没有氨消耗盐酸。', '样品组的碱只中和剩余酸。', '将空白组的耗碱体积减去样品组的耗碱体积。'],
          raw`体积差为 $28.0-8.0=20.0\ \mathrm{mL}$。若有别的成分消耗酸，也必须另作扣除。`
        ),
        numeric(
          '样品实际释放了多少毫摩尔氨？',
          4,
          'mmol',
          '浓度用摩尔每升，体积用毫升，乘积的单位是毫摩尔。氢氧根和氨各与氢离子按 1 比 1 反应。',
          ['用同浓度的碱液体积差折算被消耗的酸。', '每摩尔氨消耗一摩尔氢离子。'],
          raw`$0.200\times20.0=4.00$，样品放出 $4.00\ \mathrm{mmol}$ 氨。`
        ),
        numeric(
          raw`取 $M(\ce{N})=14.0\ \mathrm{g/mol}$。原肥料中氮的质量分数为百分之几？`,
          14,
          '%',
          '求的是氮元素的质量分数。氨分子中的三个氢不应计入。',
          [
            '一个氨分子含一个氮原子。',
            '把氮原子物质的量换成摩尔，乘以氮的摩尔质量。',
            '用氮的质量除以样品总质量，写成百分数。',
          ],
          raw`$m(\ce{N})=0.00400\times14.0=0.0560\ \mathrm g$，占样品质量的 $14.0\%$。`
        )
      ),
    }
  }

  {
    const names = ['高纯硅', '石英玻璃', '水玻璃']
    function stock(x, y, n, k = 1) {
      if (n === 2)
        return g(
          x,
          y,
          p('M-11 -45V-36H-15V-32H-20V-4H-17V0H17V-4H20V-32H15V-36H11V-45Z', steel[1], 2, white) +
            r(-17, -31, 34, 27, '#d8eceb') +
            r(-17, -30, 34, 1, steel[2]) +
            r(-14, -40, 3, 30, white) +
            r(12, -29, 3, 23, '#98b5b9') +
            panel(-15, -50, 30, 10, graphite) +
            r(-12, -24, 24, 13, peach),
          0,
          k
        )
      if (n === 1)
        return g(
          x,
          y,
          rep(3, (i) =>
            g(
              -12 + i * 13,
              -3,
              p('M-7 0V-39H4V0Z', steel[1], 1.8, '#ddf3f6') +
                r(-5, -37, 2, 32, white) +
                r(0, -30, 2, 27, '#a9d9eb') +
                p('M-6 -34L3 -36', steel[2], 1),
              13
            )
          ),
          0,
          k
        )
      return g(
        x,
        y,
        rep(3, (j) =>
          g(
            0,
            -6 * j,
            p('M-25 -14L-13 -22H20L25 -15V-6L17 0H-19L-25 -6Z', graphite[0], 2, graphite[3]) +
              f('M-21 -14L-11 -20H15L21 -14L13 -6H-15Z', graphite[1]) +
              r(-8, -17, 23, 3, '#7090a8') +
              r(-10, -6, 18, 2, steel[3])
          )
        ),
        0,
        k
      )
    }
    function relay(v, done) {
      const [a, b] = v,
        pass = a === 1,
        on = pass && b === 0
      return plate(
        '可见光从左侧发出。导光材料选 ' +
          names[a] +
          '，接收芯片选 ' +
          names[b] +
          '。' +
          (pass ? '光到达接收端。' : '未形成合格的导光通路。') +
          (on ? '接收器有光电信号。' : '未检出光电信号。'),
        panel(11, 12, 338, 132, steel, 5) +
          chip(16, 17, 328, 122, '#123645', 3) +
          pixels((q) => {
            for (let j = 0; j < 23; j++)
              q(j % 4 ? '#5a93a0' : '#a5ccd0', 23 + ((53 * j) % 309), 22 + ((27 * j) % 48), 2, 2)
            q('#255064', 17, 100, 326, 37)
            for (let j = 0; j < 18; j++)
              q('#397387', 20 + ((j * 35) % 300), 104 + ((j * 7) % 32), 4 + ((j * 31) % 21), 2)
          }) +
          tile(
            22,
            31,
            [
              '....0000...',
              '...044440..',
              '..04333440.',
              '.000000000.',
              '..04222240.',
              '..04333340.',
              '..00000000.',
              '..05323540.',
              '..05323540.',
              '.0533334540',
              '.0544444540',
              '.0000000000',
            ],
            steel,
            7.8
          ) +
          panel(68, 56, 40, 28, graphite) +
          panel(96, 59, 12, 22, 'ochre') +
          r(106, 63, 7, 13, sun) +
          panel(23, 123, 96, 9, 'slate') +
          panel(116, 56, 130, 29, a === 0 ? graphite : a === 1 ? 'azure' : 'sand', 4) +
          chip(119, 60, 124, 21, a === 0 ? '#263745' : a === 1 ? '#9ad9db' : '#dbd3aa') +
          (a === 2 ? rep(9, (j) => r(121 + 14 * j, 68 + (j % 2), 8, 1, '#86735e')) : '') +
          (pass
            ? p('M111 69H119L145 62L190 79L233 62L260 72', sun, 3) +
              p('M111 69H119L145 62L190 79L233 62L260 72', white, 1)
            : r(108, 67, 10, 5, sun)) +
          panel(249, 47, 70, 77, steel, 4) +
          panel(254, 54, 55, 38, b === 0 ? graphite : b === 1 ? 'azure' : 'sand') +
          rep(5, (j) => r(260 + j * 9, 58, 3, 29, b === 0 ? '#c9def5' : b === 1 ? '#cbf2fa' : '#e1cba1')) +
          panel(233, 123, 99, 9, graphite) +
          p('M268 92V105H305V115', on ? sun : gray, 3) +
          ball(287, 37, 13, on ? 'ochre' : 'slate') +
          (on ? rep(3, (j) => r(256 + j * 25, 23, 4, 6, sun)) : '') +
          t(179, 44, '导光段', ivory, 13) +
          rep(2, (j) => {
            const x = 94 + 172 * j,
              m = v[j]
            return (
              stock(x - 44, 202, m, 0.83) +
              t(x + 31, 172, j ? '接收芯片' : '导光基材', edge, 13) +
              t(x + 31, 197, names[m], ink, 14)
            )
          }) +
          band(
            231,
            done
              ? '光经石英玻璃传输，硅芯片产生光电信号'
              : !pass
                ? '导光段未通过材料检查'
                : on
                  ? '接收灯亮，核验材料记录'
                  : '光已到达，接收端没有电信号',
            done
          ),
        248
      )
    }
    function pickup(done) {
      return plate(
        '一盒晶体硅和一盒石英玻璃。' + (done ? '晶体硅是单质，石英玻璃主要成分为二氧化硅。' : ''),
        rep(2, (j) => {
          const x = 94 + j * 172
          return (
            t(x, 24, j ? '石英玻璃' : '晶体硅', ink, 15) +
            stock(x, 127, j, 1.65) +
            row(
              x,
              164,
              155,
              done ? (j ? '主要成分 SiO₂' : '单质 Si') : '含有硅元素',
              done ? pine : edge,
              done ? fog : ice
            )
          )
        }) + shelf(28, 128, 332, 9),
        184
      )
    }
    function boundary(i, done) {
      if (!i)
        return plate(
          '水玻璃是硅酸钠等可溶性硅酸盐的水溶液，石英玻璃的主要成分是二氧化硅。' +
            (done ? '前者是溶液，后者可制光纤。' : ''),
          rep(2, (j) => {
            const x = 94 + j * 172
            return (
              stock(x, 120, j + 1, 1.42) +
              t(x, 25, j ? '硅酸钠水溶液' : '高纯二氧化硅', ink) +
              t(x, 156, j ? '水玻璃' : '石英玻璃', edge) +
              (done ? t(x, 183, j ? '可作无机黏合剂' : '可制光纤', pine) : '')
            )
          }) + shelf(21, 120, 339, 8),
          199
        )
      return plate(
        '二氧化硅不直接与水反应制硅酸，但能与强碱反应生成硅酸盐和水。' +
          (done ? '后一性质可用于判断酸性氧化物。' : ''),
        band(25, '二氧化硅的两份性质记录') +
          rep(2, (j) => {
            const y = 70 + 61 * j
            return (
              row(72, y, 98, j ? '强碱' : '水', edge, ice) +
              arrow(132, y - 4, 170, y - 4, teal) +
              row(
                255,
                y,
                164,
                j ? '生成硅酸盐和水' : '不直接生成硅酸',
                done && j ? pine : ink,
                done && j ? fog : white
              )
            )
          }) +
          (done ? band(177, '与碱反应可支持酸性氧化物的判断', true) : ''),
        193
      )
    }
    function feldspar(i, done) {
      const k = i + Number(done)
      return plate(
        '钙长石组成 CaAl₂Si₂O₈。' +
          (k ? '用一份氧化铝。' : '') +
          (k >= 2 ? '再配一份氧化钙、两份二氧化硅。' : '') +
          (k === 3 ? '共八份氧，核对无误。' : ''),
        band(24, '按元素种类与数量对应　CaAl₂Si₂O₈') +
          spread(
            [
              ['Ca', 'CaO', 1],
              ['Al', 'Al₂O₃', 2],
              ['Si', 'SiO₂', 2],
            ],
            ([z, s, n], j) => {
              const x = 69 + j * 111,
                known = k >= (j === 1 ? 1 : 2)
              return (
                t(x, 55, z, ink, 16) +
                rep(n, (h) => ball(x + 26 * (h - (n - 1) / 2), 81, 11, [steel, zinc, graphite][j])) +
                t(x, 122, (known ? (j === 2 ? '2' : '1') : '？') + ' × ' + s, known ? pine : edge, 15) +
                (k === 3 ? rep([1, 3, 4][j], (h) => ball(x + 18 * (h - [0, 1, 1.5][j]), 155, 8, 'rose')) : '')
              )
            }
          ) +
          band(191, k === 3 ? '氧原子总数　1 + 3 + 4 = 8' : '最后核对氧原子总数', k === 3),
        207
      )
    }
    function gasRecord(i, done) {
      const k = i + Number(done)
      return plate(
        '8.00 克样品中仅二氧化硅与足量碳酸钠在高温下反应。收集到标准状况下 2.24 升二氧化碳。' +
          (k ? '气体为 0.100 摩尔。' : '') +
          (k >= 2 ? '样品中有 6.00 克二氧化硅。' : '') +
          (k === 3 ? '质量分数为 75.0%。' : ''),
        t(90, 26, '矿样　8.00 g', ink) +
          t(270, 26, k ? 'CO₂　0.100 mol' : 'CO₂　2.24 L', ink) +
          tile(
            42,
            67,
            [
              '....00000.......',
              '...0555550......',
              '..055444450.00..',
              '..0454544400540.',
              '.052441441034440',
              '.054341341033330',
              '0444441221044330',
              '0344330444432230',
              '032333044331110.',
              '02222202211210..',
              '00000000000000..',
            ],
            pearl,
            4.7
          ) +
          shelf(32, 119, 149, 9, 'slate') +
          arrow(145, 80, 215, 80, teal) +
          t(180, 65, '反应', edge) +
          panel(231, 49, 84, 74, steel) +
          chip(236, 54, 74, 64, ice, 3) +
          t(273, 92, 'CO₂', edge, 16) +
          r(23, 148, 314, 27, line) +
          (k >= 2
            ? r(23, 148, 235.5, 27, mint) + t(140, 167, 'SiO₂　6.00 g', pine) + t(297, 167, '杂质', edge)
            : t(180, 167, '二氧化硅和惰性杂质', edge)) +
          note(k === 3 ? '二氧化硅占 75.0%' : '以原矿样质量为基准', 202, k === 3 ? pine : edge),
        217
      )
    }
    islandMissions['C05-4'] = {
      title: '北湾光缆站',
      crew: 'cell',
      brief: '在一条可见光链路中配对导光材料和芯片材料',
      intro: '浪打湿了库房标签，三箱含硅材料只剩成分记录。从传送光信号到接收信号，每一段都要选对材料。',
      observe: scene(
        '同样含硅，材料就一样吗',
        '一盒是晶体硅，一盒是以高纯二氧化硅为基体的石英玻璃。',
        (_, done) => pickup(done),
        choice(
          '下列哪条信息能直接说明它们属于不同的物质？',
          ['晶体硅是单质，二氧化硅中硅与氧成键', '二者都含硅元素', '两盒材料的样品质量不同'],
          [
            '组成不同是区分这两种材料的关键。',
            '同种元素可以出现在许多不同的物质中。',
            '同一种材料也可以取不同质量。',
          ],
          ['把元素符号和物质的化学式分开。', '追问硅原子周围还有哪种原子。'],
          raw`晶体硅为 $\ce{Si}$，石英玻璃主要成分是 $\ce{SiO2}$。原子的连接方式不同，材料的光学性质和电学性质也不同。`
        )
      ),
      operate: bench(
        '配通可见光链路',
        '左端有可见光源。中间要用能制成低损耗光纤的透明玻璃基材，右端的光电探测芯片要用半导体。图中仅示意两段的材料功能。',
        {
          goal: '按材料卡分别匹配导光段和接收芯片。让信号到达接收端，并产生可检测的光电信号。',
          controls: [knob('导光段的基材', names), knob('接收芯片的半导体材料', names, 2)],
          picture: relay,
          meters: ([a, b]) => [
            ['导光段', a === 1 ? '光已送达' : '材料不符'],
            ['接收端', a !== 1 ? '无光输入' : b === 0 ? '有电信号' : '无电信号'],
          ],
          check: ([a, b]) => {
            if (a === 2) return '水玻璃是可溶性硅酸盐的水溶液。名称中虽带玻璃二字，能直接当透明纤维基材吗？'
            if (a === 0) return '晶体硅可以吸收可见光。要把可见光传到远端，需要透光性能好的玻璃基材。'
            if (b === 1) return '导光段合格。透明的石英玻璃通常是电绝缘体，不能充当这里的半导体。'
            return b === 2 ? '水玻璃中的离子可以导电，但这种导电与半导体器件的光电转换不同。' : true
          },
          hints: [
            '先检查导光段的条件，直到有光输入。',
            '石英玻璃以高纯二氧化硅为基体。',
            '晶体硅具有半导体性质，常用于芯片和光伏电池。',
          ],
          pass: '高纯二氧化硅是常用光纤的基体。接收端利用单质硅的半导体性质。两种材料都含硅，功能却不同。',
          submit: '检查光电信号',
        }
      ),
      discover: scene(
        '从材料名称回到组成',
        '只看名称容易把水玻璃当成光纤用的玻璃。另有记录显示，某些玻璃表面可与强碱发生反应。',
        boundary,
        choice(
          '水玻璃与光纤用的石英玻璃，最根本的区别是什么？',
          ['前者是硅酸盐水溶液，后者以二氧化硅为基体', '两者都是液态硅酸', '两者都是单质硅，只是软硬不同'],
          [
            '要辨明溶液中的溶质和固体中的主要成分。',
            '硅酸盐与硅酸属于不同的化合物。',
            '两者在组成上都含有氧。',
          ],
          ['观察材料卡上是否标了“溶液”。', '把硅酸钠与二氧化硅的化学式分别写出。'],
          '水玻璃通常指硅酸钠等可溶性硅酸盐的水溶液，可作无机黏合剂。名称相似不能替代组成分析。'
        ),
        choice(
          '二氧化硅不直接与水反应生成硅酸。怎样判断它仍是酸性氧化物？',
          [
            '能与强碱反应生成盐和水',
            '凡是难溶于水的氧化物都是酸性氧化物',
            '必须能与水直接反应才属于酸性氧化物',
          ],
          [
            '注意反应生成硅酸盐和水。',
            '溶解性不能单独决定氧化物的类别。',
            '与水直接反应并非所有酸性氧化物的共同性质。',
          ],
          ['区分与水的反应和与碱的反应。', '把二氧化硅与氢氧化钠的产物写出来。'],
          raw`$\ce{SiO2 + 2NaOH -> Na2SiO3 + H2O}$。由此也能解释强碱溶液长期接触磨口玻璃塞会导致黏结的原因。`
        )
      ),
      derive: scene(
        '给钙长石写氧化物组成',
        raw`钙长石的理想化学式为 $\ce{CaAl2Si2O8}$。用 $\ce{CaO}$、$\ce{Al2O3}$、$\ce{SiO2}$ 表示组成。按元素逐项核对。`,
        feldspar,
        numeric(
          '一份钙长石组成中有两个铝原子。要用几份氧化铝表示？',
          1,
          '份',
          '比较化学式中铝原子的总数，区分右下标和化学式前的系数。',
          ['一个氧化铝化学式单位中有几个铝原子？', '所需份数等于总铝原子数除以每份铝原子数。'],
          '一份氧化铝已含两个铝原子。即使不写系数，它也表示一份。'
        ),
        numeric(
          '每份钙长石需要一份氧化钙，还需几份二氧化硅？',
          2,
          '份',
          '二氧化硅中的下标 2 属于氧。一个化学式单位里只有一个硅。',
          ['检查钙长石中硅的下标。', '二氧化硅每份只提供一个硅。'],
          raw`两份硅原子需要 $2$ 份 $\ce{SiO2}$。得到 $\ce{CaO.Al2O3.2SiO2}$。`
        ),
        choice(
          '按上述比例核对氧原子，能进一步得出什么？',
          [
            '氧原子共八个，该式符合组成比例',
            '能证明钙长石是三种氧化物的简单混合物',
            '氧原子共六个，须再补一份二氧化硅',
          ],
          [
            '对每种氧化物，别忘了把氧原子数乘前面的份数。',
            '氧化物表示法不能直接告诉我们晶体中各原子的结合方式。',
            '两份二氧化硅共提供四个氧。',
          ],
          ['只按元素计数。', '氧原子数为 $1+3+2\\times2$。', '组成比例能否唯一确定晶体的实际结构？'],
          '氧原子数正好是八个。氧化物表示法是一种组成表达，不能据此判断样品中真的混有这三种氧化物。'
        )
      ),
      guide: scene(
        '读懂矿样的放气记录',
        raw`$8.00\ \mathrm g$ 矿样中只有 $\ce{SiO2}$ 与足量碳酸钠在高温下反应。按 $\ce{Na2CO3 + SiO2 ->[\text{高温}] Na2SiO3 + CO2 ^}$ 完全反应，气体无损失。`,
        gasRecord,
        numeric(
          raw`气体折算至标准状况为 $2.24\ \mathrm L$，取 $V_{\mathrm m}=22.4\ \mathrm{L/mol}$。生成多少摩尔二氧化碳？`,
          0.1,
          'mol',
          '气体已折算至给定状态，可以直接使用题给摩尔体积。',
          ['先确定使用的是气体体积。', '体积除以气体摩尔体积。'],
          raw`$n(\ce{CO2})=2.24/22.4=0.100\ \mathrm{mol}$。气体中的碳来自碳酸钠。`
        ),
        numeric(
          raw`$M(\ce{SiO2})=60.0\ \mathrm{g/mol}$。矿样中二氧化硅的质量为多少克？`,
          6,
          'g',
          '气体中的碳虽不来自二氧化硅，其生成量仍由反应的化学计量关系决定。',
          ['足量碳酸钠保证二氧化硅全部参加反应。', '比较二氧化硅和二氧化碳的化学计量数。'],
          raw`二氧化硅和二氧化碳等物质的量。$m(\ce{SiO2})=0.100\times60.0=6.00\ \mathrm g$。`
        ),
        numeric(
          '矿样中二氧化硅的质量分数为百分之几？',
          75,
          '%',
          '分母应当是最初取用的矿样总质量。',
          ['碳酸钠不属于原矿样。', '只取原矿样中的二氧化硅质量作分子。'],
          raw`$6.00/8.00=75.0\%$。若其他杂质在高温下也能放出二氧化碳，仅据总气量求出的结果会偏高。`
        )
      ),
    }
  }

  // C06 · Energy and reaction rates. The two-cell lighthouse apparatus is
  // maintained separately. The gas-phase estimates here use selected average
  // bond energies from Chemistry 2e (OpenStax), section 7.5.
  {
    const gasCounts = [1, 2, 3]
    const bridge = (x, y, x1, y1, mode = 1, hue = steel[1]) => {
      const a = Math.atan2(y1 - y, x1 - x)
      return rep(mode, (j) => {
        const off = 4.2 * (j - (mode - 1) / 2),
          dx = off * Math.sin(a),
          dy = -off * Math.cos(a)
        return l(x + dx, y + dy, x1 + dx, y1 + dy, hue, 2.2)
      })
    }
    const molO = (x, y, z) =>
      bridge(x - 15, y, x + 15, y, 2, z) + ball(x - 15, y, 10, 'rose') + ball(x + 15, y, 10, 'rose')
    const molH = (x, y, z) =>
      bridge(x - 11, y, x + 11, y, 1, z) + ball(x - 11, y, 7, pearl) + ball(x + 11, y, 7, pearl)
    const molWater = (x, y, z) =>
      bridge(x, y, x - 14, y + 11, 1, z) +
      bridge(x, y, x + 14, y + 11, 1, z) +
      ball(x, y, 10, 'rose') +
      ball(x - 14, y + 11, 6, pearl) +
      ball(x + 14, y + 11, 6, pearl)
    function ignition(done) {
      return plate(
        '反应物需要先获得能量越过障碍，终点' + (done ? '可能比起点低，也可能比起点高。' : '尚未记录。'),
        t(19, 23, '能量', edge, 14, 'start') +
          arrow(39, 181, 335, 181, ink, 1.7, 7) +
          arrow(39, 181, 39, 37, ink, 1.7, 7) +
          t(286, 205, '反应进程', edge) +
          l(45, 122, 117, 122, teal, 3) +
          p('M117 122 C144 122 136 44 174 44', teal, 2.5) +
          arrow(105, 118, 105, 47, brick, 2) +
          dash(98, 44, 174, 44, edge) +
          label(72, 85, '启动', brick, 14) +
          t(88, 146, '反应物', edge) +
          (done
            ? p('M174 44 C210 44 202 83 245 83H325', brick, 2.6) +
              p('M174 44 C210 44 206 155 245 155H325', teal, 2.6) +
              dash(116, 122, 322, 122, gray) +
              t(284, 69, '终点较高', brick) +
              t(284, 145, '终点较低', pine)
            : chip(207, 60, 114, 100, ice) + t(264, 104, '终点记录', edge) + t(264, 131, '缺失', edge)),
        217
      )
    }
    const read = ([a, b, c]) => {
      const h = gasCounts[a],
        w = gasCounts[b],
        used = h * 436 + 498,
        released = w * 928
      return { h, w, c, used, released, fit: h === w && w === 2 }
    }
    function estimate(v, done) {
      const { h, w, c, used, released, fit } = read(v)
      return plate(
        '气态反应模型，旧键来自 ' +
          h +
          ' 摩尔氢气和 1 摩尔氧气，新键来自 ' +
          w +
          ' 摩尔水蒸气。旧键总计 ' +
          used +
          ' 千焦，新键总计 ' +
          released +
          ' 千焦。所选热量方向为' +
          (c ? '向外。' : '向内。') +
          (done ? '配平后预计放热 486 千焦。' : ''),
        panel(13, 12, 334, 118, steel, 6) +
          chip(18, 17, 324, 108, '#163946', 3) +
          t(61, 45, '反应物', white) +
          t(61, 99, '生成物', white) +
          molO(136, 40, ivory) +
          rep(h, (k) => molH(195 + 56 * k, 40, ivory)) +
          rep(w, (k) => molWater(139 + 64 * k, 88, ivory)) +
          dash(28, 64, 332, 64, steel[3], 1.5) +
          t(50, 158, '旧键', edge) +
          t(50, 188, '新键', edge) +
          panel(85, 144, used * 0.061, 19, 'azure') +
          panel(85, 174, released * 0.061, 19, 'ochre') +
          t(304, 158, used + ' kJ', ink) +
          t(304, 188, released + ' kJ', ink) +
          row(90, 225, 118, '反应体系', ink, ice) +
          row(269, 225, 118, '环境', brick, warm) +
          arrow(c ? 155 : 205, 220, c ? 205 : 155, 220, c ? rust : blue, 3) +
          note(
            done
              ? '配平后，反应体系向环境放热 486 kJ'
              : fit
                ? '比较两栏键能，再确认所选热量方向'
                : '先配平，再用两栏小计作差',
            251,
            done ? pine : gray
          ),
        266
      )
    }
    function theory(i, done) {
      if (!i)
        return plate(
          '两条相同反应物和产物之间的曲线，中间的最高点不同。' + (done ? '总能量差相同。' : ''),
          arrow(32, 165, 339, 165, ink, 1.6, 7) +
            arrow(32, 165, 32, 27, ink, 1.6, 7) +
            t(39, 21, '能量', edge) +
            t(294, 188, '反应进程', edge) +
            p('M41 99H111C151 99 131 31 174 31S211 137 250 137H325', rust, 2.7) +
            p('M41 99H111C151 99 142 70 174 70S211 137 250 137H325', teal, 2.7, 'none', '5 3') +
            t(76, 83, '反应物', edge) +
            t(285, 156, '生成物', edge) +
            (done
              ? dash(109, 99, 320, 99, gray) +
                arrow(297, 99, 297, 137, blue, 2) +
                t(276, 85, '总能量差相同', blue, 13)
              : '') +
            note('实线与虚线表示两条不同途径', 213),
          229
        )
      return plate(
        '相同反应物最终得到气态水或液态水。' + (done ? '水蒸气凝结还会放热。' : ''),
        band(25, '相同温度下，水的两种状态') +
          rep(2, (j) => {
            const x = 21 + j * 179
            return (
              panel(x, 47, 139, 92, steel, 5) +
              r(x + 5, 52, 129, 82, ice) +
              (j ? r(x + 5, 83, 129, 51, '#b5e2eb') : '') +
              rep(6, (k) =>
                g(
                  x + 69 + ((k % 3) - 1) * (j ? 30 : 41) + (j ? (k > 2 ? -4 : 5) : 0),
                  j ? [92, 95, 94, 118, 117, 116][k] : 66 + (k > 2 ? 40 : 0),
                  molWater(0, 0),
                  j ? k * 47 : 0,
                  0.6
                )
              ) +
              t(x + 69, 165, j ? '液态水' : '水蒸气', edge)
            )
          }) +
          arrow(166, 88, 195, 88, teal) +
          (done ? band(201, '由气态变成液态，向环境放出热量', true) : ''),
        217
      )
    }
    function totals(i, done) {
      const k = i + Number(done)
      return plate(
        '两摩尔氢气、一摩尔氧气生成两摩尔气态水。' +
          (k ? '断键吸收 1370 千焦。' : '') +
          (k > 1 ? '成键放出 1856 千焦。' : '') +
          (k > 2 ? '净放出 486 千焦。' : ''),
        t(180, 23, '按气相键能计算') +
          molH(42, 63) +
          molH(91, 63) +
          molO(151, 63) +
          arrow(190, 63, 222, 63, teal) +
          molWater(255, 56) +
          molWater(313, 56) +
          ledger(
            19,
            99,
            322,
            [
              ['断键吸收', k ? '1 370 kJ' : '？'],
              ['成键放出', k > 1 ? '1 856 kJ' : '？'],
              ['体系净能量变化', k > 2 ? '−486 kJ' : '？'],
            ],
            i
          ) +
          note(
            ['H—H　436，O＝O　498，单位为 kJ/mol', '水分子中的 O—H 键能取 464 kJ/mol', '吸收记正，放出记负'][
              i
            ],
            211
          ),
        228
      )
    }
    function hydro(x, y, saturated, bright) {
      const col = bright ? rust : edge
      return g(
        x,
        y,
        bridge(-24, 0, 24, 0, saturated ? 1 : 2, col) +
          rep(2, (j) => {
            const a = j ? 1 : -1,
              u = a * 24
            return (
              rep(2, (k) => bridge(u, 0, a * 42, k ? 24 : -24) + ball(a * 42, k ? 24 : -24, 8, pearl)) +
              (saturated ? bridge(u, 0, a * 58, 0, 1, col) + ball(a * 58, 0, 8, pearl) : '') +
              ball(u, 0, 13, graphite)
            )
          })
      )
    }
    function alkene(i, done) {
      const k = i + Number(done)
      return plate(
        '气态乙烯和氢气反应生成乙烷的键数示意图，不表示分子空间构型。' +
          (k ? '可约去四份碳氢键。' : '') +
          (k >= 2 ? '计入断键吸收 1047 千焦。' : '') +
          (k === 3 ? '净放热 128 千焦。' : ''),
        t(180, 23, '只示键的种类和数量') +
          hydro(65, 80, false, k > 0) +
          t(126, 85, '+', edge) +
          molH(158, 80, k > 0 ? rust : edge) +
          arrow(184, 80, 207, 80, teal) +
          hydro(279, 80, true, k > 0) +
          t(65, 136, 'C₂H₄', ink) +
          t(158, 136, 'H₂', ink) +
          t(279, 136, 'C₂H₆', ink) +
          band(171, k ? '不抵消的旧键　C＝C 和 H—H' : '先找两边都出现的同类键', k > 0) +
          t(
            180,
            202,
            k >= 2 ? '断键 1 047 kJ，新键中 C—C 与 C—H 计 1∶2' : 'C＝C　611　　H—H　436',
            edge,
            13
          ) +
          (k === 3
            ? band(234, '1 047 kJ − 1 175 kJ = −128 kJ', true)
            : note('C—C　345　　C—H　415，键能单位 kJ/mol', 234)),
        251
      )
    }
    islandMissions['C06-1'] = {
      title: '地热馆能量廊',
      crew: 'belt',
      brief: '配平气相反应，在模型上标出热量的净流向',
      intro: '展厅只有启动时的能量记录，终点一片空白。用气相键能把两端接起来，查清哪边会得到热量。',
      observe: scene(
        '看见点燃，能判断吸热吗',
        '一条能量曲线只留下反应开始的一段。记录表明，反应需要点燃才能启动。',
        (_, done) => ignition(done),
        choice(
          '单凭启动时需要供能，就能判断整个反应的热效应吗？',
          [
            '不能，还缺少反应物和生成物的总能量比较',
            '能，启动时要供能就一定是吸热反应',
            '能，点燃的反应一定是放热反应',
          ],
          [
            '启动时的能量障碍和起点到终点的差值是两个量。',
            '点燃提供启动条件。即便整体放热，起初也可能需要供能。',
            '启动方式不能替代对起点和终点的比较。',
          ],
          [
            '找出图中已知的是曲线的哪一段。',
            '能量的净变化要比较起点和终点。',
            '若峰值相同，峰后的终点能否有不同高度？',
          ],
          '启动需要越过能量障碍。反应是吸热还是放热，要比较始态和终态的总能量。'
        )
      ),
      operate: bench(
        '修复断键和成键两栏',
        '展柜只做纸面模拟。气态氢气和一摩尔氧气恰好反应生成水蒸气。白球表示氢，红球表示氧。每个分子模型对应一摩尔这种分子。',
        {
          goal: '调整参与反应的氢气和生成的气态水，使两边原子数相同。旧键断开吸热，新键形成放热，按两栏键能估算热量的净流向。',
          controls: [
            knob(
              '参加反应的 H₂',
              gasCounts.map((n) => n + ' mol')
            ),
            knob(
              '生成的 H₂O(g)',
              gasCounts.map((n) => n + ' mol')
            ),
            knob('选择热量的净流向', ['环境到体系', '体系到环境']),
          ],
          picture: estimate,
          meters: (v) => {
            const { h, w } = read(v)
            return [
              ['反应前的 H、O 原子', 2 * h + ' mol、2 mol'],
              ['反应后的 H、O 原子', 2 * w + ' mol、' + w + ' mol'],
            ]
          },
          check: (v) => {
            const { h, w, c } = read(v)
            if (w !== 2) return '氧气是双原子分子。先让水中氧原子的总数与反应前相同。'
            if (h !== w) return '氧已配平。现在核对两边的氢原子，反应物和生成物中每个分子各有几个氢？'
            return c ? true : '成键释放的能量超过断键需要吸收的能量。多出的部分会传到哪里？'
          },
          hints: [
            '只看红球。一摩尔氧气提供两摩尔氧原子。',
            '再让左右两侧的白球数量相等。',
            '蓝条表示断键吸热，黄条表示成键放热。确认较长的一条表示什么。',
          ],
          pass: '两摩尔氢气、一摩尔氧气恰好生成两摩尔气态水。成键释放的能量更大，反应体系净放热。',
          submit: '点亮能量指示牌',
        }
      ),
      discover: scene(
        '哪些改变会影响总热效应',
        '先比较同一反应经过不同途径的能量曲线，再考察最终产物的状态。',
        theory,
        choice(
          '若起点、终点都不变，仅使中间的能量障碍降低，反应的总能量差怎样变？',
          ['不变', '一定变大', '一定变小'],
          [
            '总能量差只看始态和终态。',
            '峰降低并不意味着终点升高。',
            '峰与起点的差值变小，起点与终点的差值并未变。',
          ],
          ['先找到曲线两端。', '沿水平方向比较两条曲线的起点与终点。'],
          '催化剂能提供能量障碍较低的途径，使反应加快。反应物与生成物的状态相同时，总热效应不变。'
        ),
        choice(
          '同量氢气燃烧，若最终得到同温度的液态水，和只得到水蒸气相比，向环境放热会怎样？',
          ['更多', '更少', '完全相同，因为化学式都是水'],
          [
            '凝结还会再向环境释放热量。',
            '液态水变成水蒸气才需要额外吸热。',
            '化学式相同，物态不同，总能量也会不同。',
          ],
          ['把生成水蒸气和水蒸气凝结分成两步。', '水蒸气在相同温度下凝成液态水时，还会放出凝结热。'],
          '气相平均键能用于估算全部物质均为气体时的能量变化。若最终有液态水，还要计入凝结等物态变化的影响。'
        )
      ),
      derive: scene(
        '按每类键的物质的量求和',
        raw`以 $\ce{2H2(g) + O2(g) -> 2H2O(g)}$ 为例。先按想象中的路径把反应物拆成气态原子，再从这些原子得到产物。这个计算路径不代表真实反应历程。`,
        totals,
        numeric(
          raw`生成 $2\ \mathrm{mol}$ 水蒸气时，断开反应物中的旧键共需多少千焦？`,
          1370,
          'kJ',
          '氧气中的一个氧氧双键已经按一整条双键给出了键能，不能再乘 2。',
          ['一个氢分子含一条氢氢键。', '一个氧分子含一条氧氧双键。', '断键需要的能量为 $2\\times436+498$。'],
          raw`$2\ \mathrm{mol}$ 的氢氢键与 $1\ \mathrm{mol}$ 的氧氧双键共需 $2\times436+498=1370\ \mathrm{kJ}$。`
        ),
        numeric(
          '若氧氢键的平均键能取 464 千焦每摩尔，形成这些水分子时共释放多少千焦？',
          1856,
          'kJ',
          '每个水分子中有两条氧氢键，还要看生成几摩尔水。',
          ['先数一个水分子中的新键。', '两摩尔水共有四摩尔氧氢键。'],
          raw`成键释放 $4\times464=1856\ \mathrm{kJ}$。这里问释放量，填正值。`
        ),
        numeric(
          '以反应体系为对象，吸热记正，放热记负。该反应量对应的净能量变化约为多少千焦？',
          -486,
          'kJ',
          '把断键吸收的部分记正，把成键放出的部分记负。注意问题要填的是带符号的净变化量。',
          ['检查体系从环境得到多少能量，又交还多少。', '用断键总能量减去成键释放的总能量。'],
          raw`$1370-1856=-486\ \mathrm{kJ}$。能量变化为负，说明按题设反应量估算，净放热约 $486\ \mathrm{kJ}$。`
        )
      ),
      guide: scene(
        '遇到两边都有的键',
        raw`气态乙烯与氢气恰好各反应 $1\ \mathrm{mol}$，生成乙烷气体。按图中所给平均键能估算，同类键采用同一个值。`,
        alkene,
        numeric(
          '两边都出现碳氢键。按平均键能相同的近似，有多少摩尔碳氢键可在能量差中相互抵消？',
          4,
          'mol',
          '比较生成物与反应物各有几摩尔同类键，取其中能成对抵消的部分。',
          [
            '乙烯中的四个氢各与碳形成一个单键。',
            '乙烷中共有六个氢。',
            '只把两边都计入且使用相同键能值的部分约去。',
          ],
          '乙烯中有四摩尔碳氢键，乙烷中有六摩尔。可抵消四摩尔，成键一侧还要计入两摩尔碳氢键。'
        ),
        numeric(
          '约去相同部分后，旧键一栏应计入多少千焦？',
          1047,
          'kJ',
          '碳碳双键和碳碳单键属于两种键，不能彼此抵消。',
          ['乙烯的骨架是一条碳碳双键。', '氢气还提供一条氢氢键。'],
          raw`旧键计入一摩尔碳碳双键和一摩尔氢氢键，合计 $611+436=1047\ \mathrm{kJ}$。`
        ),
        numeric(
          '按上述气相平均键能，反应净释放多少千焦？填释放量。',
          128,
          'kJ',
          '新键一栏要计入一摩尔碳碳单键和两摩尔新增的碳氢键。释放量用正数表示。',
          ['成键释放的能量为 $345+2\\times415$ 千焦。', '扣除断键所需的能量。'],
          raw`新键一栏合计 $1175\ \mathrm{kJ}$，净释放约 $1175-1047=128\ \mathrm{kJ}$。用两边全部键分别求和再相减，也得同一估计值。`
        )
      ),
    }
  }

  {
    const charge = [1.6, 2.4, 3.2],
      clocks = [8, 4, 2]
    // A fitted first-order trace with a prescribed half-time. It is for
    // comparing samples, not a kinetic law for every peroxide decomposition.
    const amount = (m, h, t) => 0.5 * m * (1 - 2 ** (-t / h))
    const X = (t) => 39 + 7 * t,
      Y = (n) => 178 - 80 * n
    function trace(m, h, mark = false, other = 0) {
      const draw = (clock, color) => curve((s) => [X(s), Y(amount(m, clock, s))], 0, 24, color, 2.5, 90)
      const q = amount(m, h, 8)
      return (
        t(20, 24, 'n(O₂) / mmol', ink, 14, 'start') +
        grid(X(0), Y(1.6), 168, 128, 56, 32) +
        arrow(X(0), Y(0), X(24) + 11, Y(0), ink, 1.7, 7) +
        arrow(X(0), Y(0), X(0), Y(1.6) - 16, ink, 1.7, 7) +
        rep(
          4,
          (k) =>
            t(20, Y(0.4 * (k + 1)) + 5, (0.4 * (k + 1)).toFixed(1), edge, 13) +
            t(X(8 * k), 198, 8 * k, edge, 13)
        ) +
        t(126, 219, '时间 / s', edge) +
        dash(X(0), Y(m / 2), X(24), Y(m / 2), gray, 1.6, '4 3') +
        (other ? draw(other, rust) : '') +
        draw(h, teal) +
        (mark
          ? dash(X(8), Y(0), X(8), Y(q), blue) +
            dash(X(0), Y(q), X(8), Y(q), blue) +
            o(X(8), Y(q), 4.5, sun, ink, 1.5)
          : '')
      )
    }
    function probe([a, b], done) {
      const m = charge[a],
        h = clocks[b],
        q = amount(m, h, 8)
      return plate(
        '以剩余过氧化氢每 ' +
          h +
          ' 秒减少一半的模型模拟。8 秒时累计生成氧气 ' +
          scalar(q, 3) +
          ' 毫摩尔，最终理论总量 ' +
          m / 2 +
          ' 毫摩尔。' +
          (done ? '已符合两处记录。' : ''),
        trace(m, h, true) +
          split(224, 21, 198) +
          t(286, 27, '8 秒时', edge) +
          panel(246, 48, 83, 111, steel, 6) +
          chip(251, 53, 73, 101, '#e8f4f4', 3) +
          r(258, 60, 59, 89, line) +
          r(258, 149 - 55 * q, 59, 55 * q, '#65c7bd') +
          rep(5, (k) => r(258, 148 - 22 * k, k % 2 ? 8 : 13, 1, edge)) +
          t(287, 181, scalar(q, 3) + ' mmol', pine) +
          t(287, 209, '累计氧气', edge) +
          band(245, done ? '8 秒读数和平台高度均吻合' : '圆点为 8 秒读数，横向虚线为理论平台', done),
        262
      )
    }
    function mirror(done) {
      return plate(
        '两次气量记录。初期甲快，乙慢。两组测量提前结束。' + (done ? '两段早期曲线不足以给出最终产量。' : ''),
        t(28, 24, '累计气体量', edge, 13, 'start') +
          arrow(42, 165, 337, 165, ink, 1.6, 7) +
          arrow(42, 165, 42, 42, ink, 1.6, 7) +
          t(298, 193, '时间', edge) +
          rep(
            2,
            (j) =>
              curve((s) => [42 + 18 * s, 165 - 124 * amount(2, j ? 8 : 4, s)], 0, 8, j ? rust : teal, 2.8) +
              t(151, j ? 138 : 75, j ? '乙' : '甲', j ? brick : pine)
          ) +
          dash(186, 47, 186, 164, gray) +
          chip(203, 45, 117, 109, ice) +
          t(262, 91, '后段缺失', edge) +
          t(262, 122, done ? '总量未知' : '？', done ? pine : edge),
        206
      )
    }
    function compare(i, done) {
      if (!i)
        return plate(
          '两次投料均为 2.40 毫摩尔过氧化氢，绿线较快，橙线较慢，最终氧气的理论总量相同。' +
            (done ? '早期读数不同，不能由此说最终产量不同。' : ''),
          trace(2.4, 4, true, 8) +
            split(224, 20, 194) +
            l(238, 52, 273, 52, teal, 3) +
            t(304, 57, '甲', pine) +
            l(238, 91, 273, 91, rust, 3) +
            t(304, 96, '乙', brick) +
            t(288, 133, '同量投料', ink) +
            t(288, 163, done ? '平台相同' : '虚线为平台', done ? pine : edge) +
            (done ? t(288, 192, '1.20 mmol', pine) : ''),
          234
        )
      return plate(
        '恒温恒容下 A 与 B 可逆转化，平衡后 A 浓度为 0.30、B 浓度为 0.70 摩尔每升。相同时间内，A 转化为 B 和 B 转化为 A 的物质的量均为 2 毫摩尔。' +
          (done ? '两方向的速率相同。' : ''),
        band(25, '可逆反应　A ⇌ B') +
          row(53, 98, 66, 'A', blue, ice, 16) +
          row(307, 98, 66, 'B', brick, warm, 16) +
          arrow(93, 72, 267, 72, teal) +
          t(180, 58, '2 mmol', pine) +
          arrow(267, 111, 93, 111, rust) +
          t(180, 135, '2 mmol', brick) +
          t(54, 156, '0.30 mol/L', blue) +
          t(306, 156, '0.70 mol/L', brick) +
          band(194, done ? '浓度不同，正逆转化量相等' : '统计的是同一时间段内的转化量', done),
        210
      )
    }
    function vavg(i, done) {
      const k = i + Number(done)
      if (i === 2)
        return plate(
          '相同温度和初始组成下，反应 A 可逆转化为 B。两种条件都从相同的起点达到同一平衡浓度。' +
            (done ? '催化剂使反应更快接近平衡。' : ''),
          t(28, 21, 'B 的浓度', edge, 13, 'start') +
            arrow(42, 154, 330, 154, ink, 1.7, 7) +
            arrow(42, 154, 42, 34, ink, 1.7, 7) +
            t(292, 179, '时间', edge) +
            dash(42, 49, 322, 49, gray) +
            rep(2, (j) =>
              curve((s) => [42 + s * 8, 49 + 104 * 2 ** (-s / (j ? 5 : 2.5))], 0, 34, j ? rust : teal, 2.6)
            ) +
            label(113, 44, '甲', pine) +
            label(116, 106, '乙', brick) +
            band(212, done ? '同温同起点，甲较快接近同一平衡' : '只改变是否使用催化剂', done),
          229
        )
      return plate(
        '前 8 秒生成 0.90 毫摩尔氧气，溶液体积 0.30 升。' +
          (k ? '对应消耗 1.80 毫摩尔过氧化氢。' : '') +
          (k >= 2 ? '过氧化氢浓度下降 6.0 毫摩尔每升。' : ''),
        band(25, '前 8 秒，溶液体积恒为 0.30 L') +
          ledger(
            19,
            57,
            322,
            [
              ['生成 O₂', '0.90 mmol'],
              ['消耗 H₂O₂', k ? '1.80 mmol' : '？'],
              ['H₂O₂ 浓度下降', k >= 2 ? '6.0 mmol/L' : '？'],
            ],
            i + 1
          ) +
          t(180, 177, k >= 2 ? '再除以时间　6.0 ÷ 8 = 0.75' : '先看物质的量，再换成浓度', edge),
        196
      )
    }
    function contact(i, done) {
      const k = i + Number(done)
      return plate(
        '二氧化硫与氧气在二升恒温恒容容器中发生可逆反应，起初气体共 3.20 摩尔，四分钟时为 2.60 摩尔。' +
          (k ? '净消耗氧气 0.60 摩尔。' : '') +
          (k > 1 ? '净消耗二氧化硫 1.20 摩尔。' : '') +
          (k > 2 ? '二氧化硫平均消耗速率 0.15 摩尔每升每分。' : ''),
        band(26, '气体总物质的量记录') +
          t(48, 66, '起始', edge) +
          panel(92, 48, 192, 22, 'azure') +
          t(319, 65, '3.20', ink) +
          t(48, 106, '4 min', edge) +
          panel(92, 88, 156, 22, 'azure') +
          t(319, 105, '2.60', ink) +
          (k ? dim(248, 118, 284, 118, brick) + t(265, 143, '少 0.60 mol', brick) : '') +
          note(
            k >= 2
              ? '净消耗 O₂ 0.60 mol、SO₂ 1.20 mol'
              : k
                ? '气体每减少 1 mol，净消耗 1 mol 氧气'
                : '单位为 mol',
            170
          ) +
          (k === 3 ? band(201, '1.20 mol ÷ 2.0 L ÷ 4 min = 0.15 mol/(L·min)', true) : ''),
        217
      )
    }
    islandMissions['C06-3'] = {
      title: '礁池供氧站',
      crew: 'tower',
      brief: '调出供氧记录中第八秒的读数和最终总量',
      intro:
        '备用供氧器的记录仪短暂停电。残存的曲线上只有一个点和最终平台。先重建这两条线索，再判断供氧快慢。',
      observe: scene(
        '前段快，最后就更多吗',
        '两组产气实验都只保存了前一段曲线，投料量和反应条件暂时不详。横轴是时间，纵轴是累计生成的气体量。',
        (_, done) => mirror(done),
        choice(
          '从目前这两段曲线，能作出哪项判断？',
          ['同样的前一段时间内甲产气较多', '甲最终产气一定更多', '乙的反应到记录末端已经停止'],
          [
            '比较同一时刻的累计量，能判断这段时间的平均产气快慢。',
            '若没读到最终平台，早期快慢不能代替总量。',
            '乙的曲线仍在上升，记录中断与反应停止含义不同。',
          ],
          ['比较两条线从同一起点到竖虚线的变化。', '末端未出现连续平台。', '能判断的范围只到竖虚线为止。'],
          '这段时间内甲的平均产气速率更大。要比较总量，还需知道反应限度、投料量或最终平台。'
        )
      ),
      operate: bench(
        '校准两项读数',
        raw`按 $\ce{2H2O2 -> 2H2O + O2 ^}$ 的封闭模拟记录校准。过氧化氢最终完全分解，氧气无损失。不同催化条件只改变快慢，图中的数值来自本装置的拟合模型。`,
        {
          goal: '选出起始过氧化氢量和催化条件，使前 8 秒生成 0.90 毫摩尔氧气，最终理论总量为 1.20 毫摩尔。',
          controls: [
            knob(
              '初始 H₂O₂',
              charge.map((n) => n.toFixed(2) + ' mmol')
            ),
            knob(
              '催化条件下剩余 H₂O₂ 每减半一次所需时间',
              clocks.map((n) => n + ' s')
            ),
          ],
          picture: probe,
          meters: ([a, b]) => [
            ['8 秒时生成 O₂', scalar(amount(charge[a], clocks[b], 8), 3) + ' mmol'],
            ['理论总量', (charge[a] / 2).toFixed(2) + ' mmol'],
          ],
          check: ([a, b]) => {
            if (charge[a] / 2 < 1.2) return '理论平台太低。催化剂能改变每摩尔过氧化氢所能生成的氧气总量吗？'
            if (charge[a] / 2 > 1.2) return '最终产气过多。先按方程式核查投料量，暂时不调催化条件。'
            return b === 1
              ? true
              : b === 0
                ? '最终读数正确，第八秒还不够。哪种条件能缩短每次减半所需的时间？'
                : '第八秒已超过目标。保持相同的投料量，把早期产气调慢。'
          },
          hints: [
            '先调投料量，直到理论平台正确。',
            '第八秒要达到最终产气量的四分之三，说明此时还剩四分之一的过氧化氢。',
            '从全部减到四分之一，需要经历两次减半。',
          ],
          pass: '起始 2.40 毫摩尔过氧化氢，理论上生成 1.20 毫摩尔氧气。每 4 秒减半一次时，前 8 秒消耗四分之三，恰好生成 0.90 毫摩尔氧气。',
          submit: '复核两项记录',
        }
      ),
      discover: scene(
        '平台和速率分别说明什么',
        '先比较供氧模型的两次等量投料，再考察另一组可逆反应的微观记录。',
        compare,
        choice(
          '甲乙只有催化条件不同。图中哪项量能区分两次产气的快慢？',
          ['前 8 秒累计产气量', '起始过氧化氢的量', '反应完全后氧气的量'],
          [
            '相同时间内比较变化量，能够区分平均速率。',
            '两组等量投料。',
            '题设均完全反应，终点由反应物的量决定。',
          ],
          ['先看起点和最终平台是否重合。', '在同一段时间里，纵坐标的变化反映平均速率。'],
          '消耗相同物质的量的过氧化氢，理论产气总量相同。加快反应会改变中途的读数。'
        ),
        choice(
          '图中恒温恒容的可逆反应已达到平衡，哪一项必须相等？',
          ['同一物质的生成和消耗速率', '两种物质的浓度', '达到平衡前后每一秒的净变化量'],
          [
            '同一物质每秒生成和消耗的量相等，所以浓度稳定。',
            '图中两个浓度不同，正逆反应依然可以平衡。',
            '平衡前净速率通常随时间改变，达到平衡后净速率为零。',
          ],
          [
            '先区分浓度和在一段时间里的转化量。',
            '两支箭头表示同一时段。',
            '同一物质既可以生成，也可以消耗。比较这两者的速率。',
          ],
          '平衡时仍有正逆反应持续进行。相等的是相应的正逆反应速率，组分的浓度各自保持不变。'
        )
      ),
      derive: scene(
        '从产气记录算出溶液中的速率',
        raw`仍按 $\ce{2H2O2 -> 2H2O + O2 ^}$ 计量。前 $8\ \mathrm{s}$ 生成 $0.90\ \mathrm{mmol}$ 氧气，反应液体积恒为 $0.30\ \mathrm L$。`,
        vavg,
        numeric(
          '该时段内净消耗过氧化氢多少毫摩尔？',
          1.8,
          'mmol',
          '先按方程式从氧气换到过氧化氢。此处只求物质的量。',
          ['看两种物质前面的计量数。', '每生成一摩尔氧气，要消耗两摩尔过氧化氢。'],
          raw`$0.90\times2=1.80$，消耗过氧化氢 $1.80\ \mathrm{mmol}$。`
        ),
        numeric(
          '按过氧化氢的浓度变化计算，该时段的平均消耗速率为多少？',
          0.75,
          'mmol/(L·s)',
          '用消耗的物质的量除以溶液体积后，得到浓度变化量。还要除以时间。',
          ['浓度减少量取正值。', '先算 $1.80/0.30$，单位是毫摩尔每升。', '再除以前 8 秒的时长。'],
          raw`$v(\ce{H2O2})=\dfrac{1.80}{0.30\times8}=0.75\ \mathrm{mmol/(L\cdot s)}$。`
        ),
        choice(
          '换到可逆反应 A ⇌ B，恒温恒容且初始组成相同。甲加入催化剂，乙没有。催化剂改变什么？',
          ['使甲更快接近平衡，平衡组成不变', '使甲平衡后 B 的浓度更大', '只加快甲的正反应，不改变逆反应速率'],
          [
            '正逆反应都被加快，达到同一平衡所需时间缩短。',
            '甲在中途的 B 浓度较高，不能把中间读数当成平衡值。',
            '对同一可逆反应，催化剂同时影响正逆两个方向。',
          ],
          [
            '纵轴是 B 的浓度。',
            '比较早期变化和最终平台。',
            '催化剂改变到达平衡的过程，不改变同温下的平衡常数。',
          ],
          '对于给定温度、体积和初始组成，催化剂不改变平衡组成。早期曲线更陡和最终平台更高是不同的判断。'
        )
      ),
      guide: scene(
        '从总气量反推单种气体的速率',
        raw`恒温恒容密闭容器体积为 $2.0\ \mathrm L$。起初投入 $2.00\ \mathrm{mol}$ 二氧化硫和 $1.20\ \mathrm{mol}$ 氧气，只发生 $\ce{2SO2(g) + O2(g) <=> 2SO3(g)}$，各组分均为气体。`,
        contact,
        numeric(
          '到第 4 分钟末，气体共 2.60 摩尔。这段时间内净消耗氧气多少摩尔？',
          0.6,
          'mol',
          '比较反应前后所有气体的计量数之和，再看一摩尔氧气对应的变化。',
          [
            '两摩尔二氧化硫和一摩尔氧气会变成两摩尔三氧化硫。',
            '每净消耗一摩尔氧气，气体总量减少一摩尔。',
            '由 3.20 减去 2.60。',
          ],
          raw`总量减少 $0.60\ \mathrm{mol}$，对应氧气净消耗 $0.60\ \mathrm{mol}$。`
        ),
        numeric(
          '同时净消耗二氧化硫多少摩尔？',
          1.2,
          'mol',
          '氧气和二氧化硫的消耗量之比不同于它们的初始投料比。',
          ['比较化学计量数。', '消耗的二氧化硫是氧气的两倍。'],
          '二氧化硫与氧气的净消耗量之比为 $2:1$，所以净消耗二氧化硫 1.20 摩尔。'
        ),
        numeric(
          '前 4 分钟内，二氧化硫的平均消耗速率是多少？',
          0.15,
          'mol/(L·min)',
          '注意区分物质的量和浓度。先除以容器体积，再取给定时间内的平均值。',
          ['反应物浓度的减少量取正值。', '容器体积 2.0 升，时间 4 分钟。'],
          raw`$v(\ce{SO2})=\dfrac{1.20}{2.0\times4}=0.15\ \mathrm{mol/(L\cdot min)}$。这是前四分钟的平均值，不能当作第四分钟末的瞬时速率。`
        )
      ),
    }
  }

  // C07 · Functional groups and food analysis.
  // The diagrams count atoms and bonds, not the three-dimensional conformations.
  {
    const { bond } = inkBonds
    function piece(x, y, name, col, R = 14) {
      return ball(x, y, R, col) + t(x, y + 5, name, col === graphite || col === 'clay' ? white : ink, 14)
    }
    function hydrocarbon(x, y, kind, k = 1) {
      const single = kind !== 'ene'
      return g(
        x,
        y,
        bond(-27, 0, 27, 0, single ? 1 : 2, edge, 6, 2.2) +
          rep(2, (j) => {
            const d = j ? 1 : -1,
              X = 27 * d
            return (
              rep(
                2,
                (h) =>
                  bond(X, 0, X + 17 * d, 30 * (h ? 1 : -1)) + ball(X + 17 * d, 30 * (h ? 1 : -1), 10, pearl)
              ) +
              (single
                ? bond(X, 0, d * 71, 0, 1, kind === 'bromo' ? rust : edge) +
                  ball(71 * d, 0, kind === 'bromo' ? 14 : 10, kind === 'bromo' ? 'clay' : pearl)
                : '') +
              ball(X, 0, 15, graphite)
            )
          }),
        0,
        k
      )
    }
    function two(done) {
      return plate(
        '两种分子各有两个碳。甲每个碳接三个氢，乙每个碳接两个氢，中间的键暂被遮住。' +
          (done ? '乙的两个碳原子间有双键。' : ''),
        band(25, '黑球为碳，白球为氢，只示连接方式') +
          rep(2, (j) => {
            const x = 94 + j * 171
            return (
              hydrocarbon(x, 102, j ? 'ene' : 'ane', 0.93) +
              (!done ? chip(x - 11, 89, 22, 26, ice) + t(x, 107, '？', edge) : '') +
              t(x, 177, j ? '乙　C₂H₄' : '甲　C₂H₆', ink, 15)
            )
          }),
        198
      )
    }
    const map = ([b, h, c]) => ({ order: 2 - b, hydrogen: h + 1, link: c, val: 2 - b + h + 1 + c })
    function polymer(v, done) {
      const { order, hydrogen, link, val } = map(v)
      const centers = Array.from({ length: 6 }, (_, j) => 42 + j * 55)
      return plate(
        '链段拼图。每对碳原子间用' +
          (order === 2 ? '双键' : '单键') +
          '，每个碳接 ' +
          hydrogen +
          ' 个氢，' +
          (link ? '已接通相邻单元。' : '相邻单元暂时断开。') +
          '每个碳的成键总数为 ' +
          val +
          '。' +
          (done ? '中间的一对碳与四个氢构成一个链节。' : ''),
        band(24, val !== 4 ? '试拼未符合碳四价，只作草稿' : '只表示原子间连接，不表示空间结构') +
          panel(12, 40, 336, 127, steel, 5) +
          chip(17, 45, 326, 117, '#173847', 3) +
          rep(3, (j) => bond(centers[j * 2], 102, centers[j * 2 + 1], 102, order, ivory, 6, 2.7)) +
          (link
            ? bond(17, 102, 42, 102, 1, sun, 5, 2.6) +
              bond(317, 102, 343, 102, 1, sun, 5, 2.6) +
              rep(2, (j) => bond(centers[2 * j + 1], 102, centers[2 * j + 2], 102, 1, sun, 5, 2.6))
            : rep(2, (j) =>
                dash(centers[2 * j + 1] + 18, 102, centers[2 * j + 2] - 18, 102, steel[2], 1.7)
              )) +
          spread(centers, (x, j) => {
            const pts =
              hydrogen === 3
                ? [
                    [0, -36],
                    [-13, 35],
                    [13, 35],
                  ]
                : hydrogen === 2
                  ? [
                      [0, -36],
                      [0, 36],
                    ]
                  : [[0, -36]]
            return (
              spread(
                pts,
                ([u, h]) => bond(x, 102, x + u, 102 + h, 1, steel[3], 5, 2.2) + ball(x + u, 102 + h, 9, pearl)
              ) +
              o(x, 102, 15, ivory, ivory, 1) +
              piece(x, 102, 'C', graphite, 14)
            )
          }) +
          (done
            ? p('M138 51H125V155H138M221 51H234V155H221', mint, 2.5) +
              t(180, 194, '括号中是一个链节，两端还连接相邻链节', pine, 14)
            : t(
                180,
                194,
                '每个碳的成键总数　' + order + ' + ' + hydrogen + ' + ' + link + ' = ' + val,
                edge,
                14
              )) +
          note('依次统计碳对内部、所接氢、相邻单元', 221),
        238
      )
    }
    function routes(i, done) {
      if (!i)
        return plate(
          '乙烯转为二溴乙烷，两个溴原子加在相邻碳上，氢原子都保留。' + (done ? '属于加成。' : ''),
          band(25, '橙球表示溴，只跟踪含碳物质') +
            hydrocarbon(75, 98, 'ene', 1) +
            arrow(138, 98, 186, 98, teal) +
            t(161, 82, 'Br₂', edge) +
            hydrocarbon(269, 98, 'bromo', 0.91) +
            t(75, 159, 'CH₂＝CH₂', edge) +
            t(269, 159, 'BrCH₂—CH₂Br', edge) +
            (done ? band(194, '双键变单键，两端各接入一个溴原子', true) : ''),
          211
        )
      return plate(
        '甲烷和氯气反应，观察生成一氯甲烷的一步。' + (done ? '原来一个氢被一个氯替换，另有氯化氢生成。' : ''),
        band(24, '绿色表示氯，白色表示氢') +
          rep(2, (j) => {
            const x = 80 + 193 * j
            return (
              rep(4, (k) => {
                const a = (Math.PI * k) / 2,
                  u = x + 36 * Math.cos(a),
                  y = 96 + 36 * Math.sin(a)
                return bond(x, 96, u, y) + ball(u, y, j && k === 0 ? 13 : 9, j && k === 0 ? 'jade' : pearl)
              }) +
              ball(x, 96, 15, graphite) +
              t(x, 167, j ? 'CH₃Cl + HCl' : 'CH₄ + Cl₂', edge)
            )
          }) +
          arrow(135, 96, 221, 96, teal) +
          t(178, 76, '光照', edge) +
          (done ? band(201, '一个氢原子被氯原子替换', true) : ''),
        218
      )
    }
    function skeleton(i, done) {
      const k = i + Number(done)
      const atoms = [54, 138, 222, 306]
      return plate(
        i === 2
          ? '四个碳相连时，可以排成链形，也可以一个碳接另外三个碳。' + (done ? '两种连接方式不同。' : '')
          : '以四个碳为例，每个碳有四个成键位置，链中相邻碳通过单键相连。' +
              (k ? '三条碳碳键共占六个成键位置。' : '') +
              (k >= 2 ? '还可接十个氢。' : ''),
        band(24, i === 2 ? '只比较碳的连接关系' : '以四个碳原子为例') +
          (i === 2
            ? rep(2, (j) => {
                const x = 94 + j * 174
                return (
                  rep(3, (h) => {
                    const X = x - 43 + 43 * h,
                      y = 89
                    return (h < 2 ? bond(X, y, X + 43, y) : '') + ball(X, y, 11, graphite)
                  }) +
                  (j
                    ? bond(x, 100, x, 135) + ball(x, 135, 11, graphite)
                    : bond(x + 43, 100, x + 43, 135) + ball(x + 43, 135, 11, graphite)) +
                  t(x, 175, done ? (j ? '中心碳接三个碳' : '仍是连续四碳链') : '仅标碳原子', edge)
                )
              })
            : rep(3, (j) => bond(atoms[j], 98, atoms[j + 1], 98, 1, teal, 5, 3)) +
              spread(atoms, (x, j) => {
                const pts = [[0, -38], [0, 38], ...(j === 0 ? [[-35, 0]] : j === 3 ? [[35, 0]] : [])]
                return (
                  spread(
                    pts,
                    ([u, v]) =>
                      bond(x, 98, x + u, 98 + v, 1, gray) +
                      (k >= 2 ? ball(x + u, 98 + v, 10, pearl) : o(x + u, 98 + v, 7, white, gray, 1.5))
                  ) + piece(x, 98, 'C', graphite)
                )
              }) +
              t(
                180,
                174,
                k >= 2 ? '4 × 4 − 2 × 3 = 10' : k ? '3 条单键共用去 6 个成键位置' : '每条碳碳键连接两个碳',
                ink,
                14
              )),
        195
      )
    }
    function sample(i, done) {
      const k = i + Number(done)
      return plate(
        '丙烷和乙烯共 0.200 摩尔，按加成模型消耗溴 0.080 摩尔。' +
          (k ? '含乙烯 0.080 摩尔，丙烷 0.120 摩尔。' : '') +
          (k > 1 ? '一摩尔丙烷燃烧需要五摩尔氧气。' : '') +
          (k > 2 ? '共需氧气 0.84 摩尔。' : ''),
        band(25, '原混合气　0.200 mol') +
          (k
            ? r(25, 53, 124, 32, fog) +
              r(149, 53, 186, 32, ice) +
              t(87, 75, 'C₂H₄　0.080', pine) +
              t(242, 75, 'C₃H₈　0.120', blue)
            : chip(25, 53, 310, 32, ice) + t(180, 75, 'C₂H₄ 与 C₃H₈ 的比例未知', edge)) +
          (k < 2
            ? arrow(180, 96, 180, 129, teal) + t(180, 158, '消耗 Br₂　0.080 mol', ink)
            : ledger(25, 104, 310, [
                ['1 mol 乙烯耗氧', '3 mol'],
                ['1 mol 丙烷耗氧', '5 mol'],
              ])) +
          note(k > 2 ? '总需氧量　0.080 × 3 + 0.120 × 5 = 0.84' : '图中物质的量单位为 mol', 188),
        205
      )
    }
    islandMissions['C07-1'] = {
      title: '浮缆护套厂',
      crew: 'belt',
      brief: '把乙烯单元接成长链，恢复护套材料的结构图',
      intro: '浮缆外面的聚乙烯护套需要更换。图纸只剩几个分散的乙烯单元，得把它们按碳的四价规律重新接好。',
      observe: scene(
        '少了两个氢，碳之间有什么变化',
        '甲是乙烷，乙是乙烯。两个分子中的碳原子都各自形成四个共价键。图中遮住了两个碳之间的键。',
        (_, done) => two(done),
        choice(
          '乙中每个碳只连接两个氢，碳与碳之间应如何连接？',
          ['形成双键', '形成单键', '形成三键'],
          [
            '两个碳各自还可形成两个键。',
            '两条碳氢键加一条单键，总数只有三。',
            '两条碳氢键再加三键，总数就超过四。',
          ],
          ['只盯住其中一个碳。', '扣掉它连接两个氢占用的成键位置。', '两个碳剩余的成键位置可以一一配对。'],
          '乙烷中每个碳接三个氢，另与一个碳形成单键。乙烯中每个碳接两个氢，两个碳之间形成双键。'
        )
      ),
      operate: bench(
        '把乙烯接进链中',
        '每对碳来自一个乙烯分子。只拼长链内部的三个相邻链节，两端的短线表示链还在继续。试拼的草稿可能不符合碳的四价。',
        {
          goal: '单体间接通，每个碳的成键总数为四。加聚不脱去小分子，每对碳原有的氢全部保留。',
          controls: [
            knob('原来一对碳之间的键', ['双键', '单键']),
            knob('每个碳保留的氢原子', ['1 个', '2 个', '3 个'], 1),
            knob('与相邻单元的连接', ['断开', '用单键接通']),
          ],
          picture: polymer,
          meters: (v) => {
            const { hydrogen, val, link } = map(v)
            return [
              ['每对碳所接的氢', 2 * hydrogen + ' 个'],
              ['每个碳的成键总数', val + ' 个'],
              ['单元间', link ? '相连' : '分开'],
            ]
          },
          check: (v) => {
            const { hydrogen, order, link } = map(v)
            if (hydrogen !== 2) return '检查氢的来源。乙烯加聚不脱氢，也不从外界补入氢。'
            if (!link) return '每一对碳仍与别的单元分开。长链内部还需要把相邻的单元连接起来。'
            return order === 2
              ? '保留双键又接上相邻单元，会让每个碳的成键总数超过四。重算原来碳对内部的键。'
              : true
          },
          hints: [
            '保留每个乙烯分子的全部原子。',
            '先让相邻单元用单键相连。长链中每个碳因此多连一个碳。',
            '每个碳连两个氢、一个相邻单元的碳，原来一对碳之间还剩几个成键位置？',
          ],
          pass: raw`聚乙烯的链节为 $\ce{-CH2-CH2-}$。乙烯原来的双键变为单键，两个碳各与相邻单元中的碳形成新键。`,
          submit: '校验链节',
        }
      ),
      discover: scene(
        '跟踪碳骨架和氢原子',
        '比较两份卤代产物的记录。图中只表示原子之间的连接，先检查氢原子是否还都留在原来的碳骨架上。',
        routes,
        choice(
          '乙烯与溴生成 1,2-二溴乙烷。产物中氢原子数没变，两个溴原子接入原来双键的两端。这属于什么反应？',
          ['加成', '取代', '加聚'],
          [
            '双键变为单键，两端各增加一条碳溴键。',
            '碳上的氢没有被取代。',
            '没有许多单体相互连接，产物仍只含两个碳。',
          ],
          ['先数乙烯分子中的氢。', '产物中仍有四个氢。', '双键改变后，两个碳各有一个新位置与溴成键。'],
          raw`按简化加成模型，$\ce{CH2=CH2 + Br2 -> BrCH2CH2Br}$。一个碳碳双键加上一分子溴。`
        ),
        choice(
          '甲烷在光照下与氯气反应。只考查生成一氯甲烷的一步，原来的四个氢去了哪里？',
          ['三个仍连在碳上，一个进入氯化氢', '四个都还连在碳上', '两个进入氢气，另外两个留在一氯甲烷中'],
          [
            '有一个氢的位置被氯取代。',
            '甲烷中的碳已经形成四个单键，再接氯前要腾出一个成键位置。',
            '一氯甲烷的分子式为 CH₃Cl，含三个氢。',
          ],
          ['逐个核对反应前后的原子数。', '一个氯分子里的两个氯分别去哪里？'],
          raw`$\ce{CH4 + Cl2 ->[\text{光照}] CH3Cl + HCl}$。原有氢原子被替换，这是取代反应的一步。`
        )
      ),
      derive: scene(
        '从四价推到链状烷烃通式',
        '把碳原子连成无环的单键骨架。每加一个新碳，就用一条单键把它接到已有的碳骨架上。',
        skeleton,
        choice(
          '若有 $n$ 个碳原子，这样的骨架共有多少条碳碳单键？',
          ['$n-1$ 条', '$n$ 条', '$2n$ 条'],
          [
            '第一个碳不需连入已有骨架，之后每个碳增加一条碳碳键。',
            '把首尾也连起来会成环。',
            '同一条碳碳键不能从两端各算一条。',
          ],
          ['一个碳原子时，碳碳键数为零。', '两个碳时只有一条，三个碳时有两条。'],
          '无环且连通的碳骨架中，$n$ 个碳只有 $n-1$ 条碳碳单键，有支链也如此。'
        ),
        choice(
          '每个碳有四个成键位置，其余位置都连氢。共有多少个氢？',
          ['$4n-2(n-1)=2n+2$', '$4n-(n-1)=3n+1$', '$4n-2n=2n$'],
          [
            '每条碳碳单键占用两个碳各一个位置。',
            '同一条碳碳键需要两端的碳都占用一个位置。',
            '无环骨架中碳碳单键只有 n−1 条。',
          ],
          ['先算所有碳的成键位置总数。', '每条碳碳键共占两个位置。', '用总数减去 $2(n-1)$。'],
          raw`剩下 $2n+2$ 个位置可与氢成键，得到链状烷烃的通式 $\ce{C_nH_{2n+2}}$。`
        ),
        choice(
          '图中左边第四个碳接在三碳链的端点，右边接在中间。它们有什么关系？',
          ['分子式相同，碳骨架不同', '只是同一分子的纸面旋转', '分子式不同，因为右边多一个支链'],
          [
            '可以用一个碳最多邻接几个碳来区分。',
            '旋转不能改变某个碳连接的相邻碳数。',
            '两者都含四个碳，都是链状烷烃。',
          ],
          ['不要只看线段是否弯折。', '找出是否存在直接连接三个碳的碳原子。'],
          '两者分子式均为 $\\ce{C4H10}$。右边有一个碳直接连接三个碳，左边没有，因此是不同的碳骨架。'
        )
      ),
      guide: scene(
        '用加成记录预测另一份试样的耗氧量',
        raw`分成两份相同的混合气，每份只含丙烷 $\ce{C3H8}$ 和乙烯 $\ce{C2H4}$，共 $0.200\ \mathrm{mol}$。规定条件下只有乙烯与溴加成，不计副反应。`,
        sample,
        numeric(
          '甲份反应完全，消耗 0.080 摩尔溴分子。乙份原有多少摩尔丙烷？',
          0.12,
          'mol',
          '先用消耗的溴确定乙烯量。最后问的是同组成另一份中的丙烷量。',
          ['一个乙烯分子含一个碳碳双键。', '每摩尔乙烯与一摩尔溴分子加成。', '从每份气体总量中扣除乙烯。'],
          raw`乙烯有 $0.080\ \mathrm{mol}$，丙烷有 $0.200-0.080=0.120\ \mathrm{mol}$。`
        ),
        numeric(
          '每摩尔丙烷完全燃烧，生成二氧化碳和水。需要多少摩尔氧气？',
          5,
          'mol',
          '先按碳、氢原子数配平产物，再看氧原子总数。',
          ['一个丙烷分子对应三个二氧化碳分子和四个水分子。', '计算这些产物中的氧原子总数，再除以 2。'],
          raw`$\ce{C3H8 + 5O2 -> 3CO2 + 4H2O}$。同样可得每摩尔乙烯需三摩尔氧气。`
        ),
        numeric(
          '乙份不经溴处理，直接完全燃烧。理论上共需多少摩尔氧气？',
          0.84,
          'mol',
          '原样中的两种气体都要消耗氧气。把每种气体的量乘以各自的需氧系数，再合计。',
          ['乙烯的燃烧产物为二氧化碳和水。', '乙烯与丙烷的需氧系数依次为 3、5。'],
          raw`$n(\ce{O2})=(0.080\times3+0.120\times5)\ \mathrm{mol}=0.84\ \mathrm{mol}$。两组实验分别使用原样，不能先扣除加成消耗的乙烯。`
        )
      ),
    }
  }

  {
    // In the simplified one-pass classroom model no isotope exchange occurs.
    // Incorrect splice proposals are highlighted as fragments only.
    const spot = (x, y, z, marked = false) =>
      t(x, y + 5, z, marked ? pine : ink, 17, 'middle', 640) + (marked ? dot(x + 11, y - 13, 4, teal) : '')
    const lineAt = (a, b, y, z = false) =>
      l(a, y, b, y, z ? rust : edge, 2.2) +
      (z ? p(`M${(a + b) / 2 - 5} ${y - 7}l10 14m-10 0l10 -14`, brick, 2.4) : '')
    function ester(x, y) {
      return g(
        x,
        y,
        spot(-104, 0, 'CH₃') +
          lineAt(-84, -56, 0) +
          spot(-45, 0, 'C') +
          inkBonds.bond(-45, -12, -45, -32, 2, edge, 5) +
          spot(-45, -42, 'O') +
          lineAt(-35, -2, 0) +
          spot(10, 0, 'O', true) +
          lineAt(21, 48, 0) +
          spot(75, 0, 'C₂H₅')
      )
    }
    function traced([a, b]) {
      return {
        acid: ['未选', 'H', 'OH'][a],
        alcohol: ['未选', 'OH', 'H'][b],
        h: Number(a > 0) + Number(b > 0),
        oxygen: Number(a === 2) + Number(b === 1),
        flag: b === 1,
      }
    }
    function draft(v, done) {
      const [a, b] = v,
        { acid, alcohol, h, oxygen, flag } = traced(v)
      const names = ['酸端暂未选键', '酸端选中氧氢键', '酸端选中羧基的碳氧单键']
      return plate(
        names[a] +
          '。' +
          ['醇端暂未选键。', '醇端选中碳氧键。', '醇端选中氧氢键。'][b] +
          '试分到水中的片段为 ' +
          acid +
          ' 和 ' +
          alcohol +
          '。' +
          (done ? '乙醇的氧保留在酯中。' : '绿点标记乙醇的氧。'),
        band(24, '绿点标记乙醇的氧，红叉表示拟断的键') +
          t(91, 52, '乙酸', edge) +
          t(271, 52, '乙醇', edge) +
          split(180, 40, 97) +
          (a ? chip(a === 1 ? 144 : 95, 96, a === 1 ? 30 : 79, 33, warm, 3) : '') +
          (b ? chip(187, 96, b === 1 ? 76 : 26, 33, fog, 3) : '') +
          spot(34, 112, 'CH₃') +
          lineAt(54, 68, 112) +
          spot(78, 112, 'C') +
          inkBonds.bond(78, 101, 78, 85, 2, edge, 5) +
          spot(78, 75, 'O') +
          lineAt(88, 110, 112, a === 2) +
          spot(121, 112, 'O') +
          lineAt(131, 149, 112, a === 1) +
          spot(159, 112, 'H') +
          spot(201, 112, 'H') +
          lineAt(212, 237, 112, b === 2) +
          spot(248, 112, 'O', true) +
          lineAt(259, 286, 112, b === 1) +
          spot(315, 112, 'C₂H₅') +
          (done
            ? arrow(180, 135, 180, 151, teal) +
              ester(148, 213) +
              t(295, 218, '+ H₂O', ink, 16) +
              note('还有反向反应，图中只看一次正反应', 246)
            : panel(17, 148, 326, 72, steel, 5) +
              chip(22, 153, 316, 62, ink) +
              t(180, 174, '拟合成水的片段', ivory, 14) +
              row(113, 202, 79, acid, brick, warm) +
              t(180, 202, '+', ivory) +
              row(247, 202, 79, alcohol, pine, fog) +
              (flag ? dot(229, 191, 4, teal) : '') +
              note('试选得到的原子总数　H ' + h + '　O ' + oxygen, 246)),
        263
      )
    }
    function flask(x, y, acid = false) {
      return conical(x, y, 'water', 1.16, acid ? bubbles(-7, -8, 4) + bubbles(11, -12, 3, sea, 4) : '')
    }
    function acidTrial(done) {
      return plate(
        '乙醇和乙酸的水溶液分别遇碳酸氢钠。' + (done ? '乙酸一侧出现气泡。' : '未显示结果。'),
        band(23, '在相同条件下分别加入碳酸氢钠溶液') +
          rep(2, (j) => {
            const x = 90 + j * 180
            return (
              t(x, 53, j ? 'CH₃COOH' : 'CH₃CH₂OH', ink, 16) +
              flask(x, 151, j === 1 && done) +
              t(x, 182, done ? (j ? '出现气泡' : '无此现象') : j ? '乙酸' : '乙醇', done && j ? pine : edge)
            )
          }) +
          shelf(21, 152, 339, 7, 'slate'),
        201
      )
    }
    function compare(i, done) {
      if (!i)
        return plate(
          '乙酸乙酯的一个酯氧原子带标记，它仍与乙基相连。' + (done ? '这个氧来自乙醇。' : ''),
          band(24, '只考虑一次正向酯化') +
            ester(187, 104) +
            t(
              180,
              158,
              done ? '乙醇中的 C—O 键保留' : '标记氧和哪个碳原子仍然相连？',
              done ? pine : edge,
              15
            ) +
            note('忽略氧原子交换和后续水解', 190),
          207
        )
      return plate(
        '乙醇被氧气氧化成乙醛，比较连羟基的碳和原来的羟基。' + (done ? '这两处各少一个氢原子。' : ''),
        band(24, '氧化前后，只比较含碳物质') +
          rep(2, (j) => {
            const x = 87 + j * 182
            return (
              spot(x - 49, 99, 'CH₃') +
              lineAt(x - 30, x - 12, 99) +
              spot(x, 99, 'C') +
              l(x, 112, x, 128, edge, 2) +
              spot(x, 139, 'H') +
              (!j
                ? l(x, 86, x, 72, edge, 2) +
                  spot(x, 61, 'H') +
                  lineAt(x + 10, x + 32, 99) +
                  spot(x + 43, 99, 'O') +
                  l(x + 43, 86, x + 43, 72, edge, 2) +
                  spot(x + 43, 61, 'H') +
                  (done ? o(x, 61, 15, 'none', rust, 2) + o(x + 43, 61, 15, 'none', rust, 2) : '')
                : inkBonds.bond(x + 10, 99, x + 32, 99, 2, edge, 5) + spot(x + 43, 99, 'O')) +
              t(x, 174, j ? '乙醛' : '乙醇', edge)
            )
          }) +
          arrow(154, 99, 202, 99, teal) +
          (done ? band(207, '碳骨架不变，形成碳氧双键', true) : ''),
        222
      )
    }
    function yields(i, done) {
      const k = i + Number(done)
      if (i === 2)
        return plate(
          '乙酸乙酯粗品与饱和碳酸钠溶液分层后，上层富含乙酸乙酯，下层为水相。' +
            (done ? '乙酸转为乙酸盐，乙醇易溶于水。' : ''),
          band(23, '分层后取样，液层浅色只用于区分') +
            vessel(
              91,
              168,
              114,
              122,
              0.78,
              'water',
              r(4, 28, 106, 41, '#faf4d8') + r(4, 69, 106, 1.8, steel[1]),
              false
            ) +
            l(141, 94, 198, 94, edge, 1.6) +
            t(266, 99, '富含乙酸乙酯', edge) +
            l(141, 137, 198, 137, edge, 1.6) +
            t(266, 142, '水相', blue) +
            (done ? band(196, '乙酸转为盐，乙醇易溶于水', true) : ''),
          212
        )
      return plate(
        '只按反应的计量关系。乙酸 0.30 摩尔，乙醇 0.20 摩尔，初始无酯。' +
          (k ? '乙醇限制理论产量。' : '') +
          (k === 2 ? '若转化率为 70%，生成乙酸乙酯 0.14 摩尔。' : ''),
        t(180, 24, '理论上每份酯各需一份乙酸和乙醇', edge) +
          spread(
            [
              ['乙酸', 15],
              ['乙醇', 10],
              [k === 1 ? '酯的理论上限' : k === 2 ? '实际生成酯' : '乙酸乙酯', k === 1 ? 10 : 7],
            ],
            ([name, n], j) => {
              const y = 60 + j * 42
              return (
                t(58, y + 5, name, ink) +
                (!(j === 2 && !k)
                  ? counter(117, y - 8, n, 15, j === 2 ? 'jade' : 'azure', 14)
                  : t(207, y + 5, '？', gray))
              )
            }
          ) +
          note(i === 1 ? '乙醇转化率 70%，每格 0.02 mol' : '每格 0.02 mol，先看理论上限', 185),
        201
      )
    }
    function ledgerGuide(i, done) {
      const k = i + Number(done)
      return plate(
        '初始乙酸 0.350 摩尔、乙醇 0.300 摩尔，回收率百分之七十五，分得纯酯 15.84 克。' +
          (k ? '实际生成 0.240 摩尔酯。' : '') +
          (k >= 2 ? '乙醇转化率百分之八十。' : '') +
          (k === 3 ? '尚有 0.110 摩尔酸。' : ''),
        band(24, '乙酸 0.350 mol　　乙醇 0.300 mol') +
          panel(17, 47, 326, 63, steel, 5) +
          chip(22, 52, 316, 53, ice) +
          t(179, 74, k ? '生成酯 0.240 mol' : '生成酯　？', edge) +
          r(30, 83, 225, 15, mint) +
          r(255, 83, 75, 15, peach) +
          t(143, 133, '分离回收 75.0%', pine) +
          t(293, 133, '损失', brick) +
          t(143, 159, '实际回收 15.84 g', ink) +
          (k >= 2
            ? band(193, k === 2 ? '乙醇的转化率为 80.0%' : '剩余乙酸 0.110 mol，可放出等量 CO₂', true)
            : ''),
        209
      )
    }
    islandMissions['C07-2'] = {
      title: '香料厂示踪室',
      crew: 'tower',
      brief: '沿标记氧追查乙酸乙酯中的原子来源',
      intro:
        '一批香料的反应图纸受到潮气侵蚀。化验单上还留着标记氧的位置。按原子去向复原酯化过程，再核对回收记录。',
      observe: scene(
        '两种分子都含氧，性质相同吗',
        '乙酸和乙醇均可溶于水。回放一组碳酸氢钠溶液与它们分别混合的现象。',
        (_, done) => acidTrial(done),
        choice(
          '预计哪份试样产生明显气泡？',
          ['乙酸水溶液', '乙醇水溶液', '两份都产生相同气泡'],
          [
            '羧基使乙酸表现出能与碳酸氢盐反应的酸性。',
            '普通条件下，乙醇不与碳酸氢钠溶液发生这种放气反应。',
            '乙酸的羧基与乙醇的醇羟基处在不同结构中，性质有差异。',
          ],
          [
            '先找羧基和醇羟基。',
            '碳酸氢根可与酸反应放出二氧化碳。',
            '日常食醋与小苏打混合会出现气泡，醋中的有机酸是什么？',
          ],
          raw`$\ce{CH3COOH + NaHCO3 -> CH3COONa + CO2 ^ + H2O}$。含有 $\ce{-OH}$ 的局部结构，还要看它和什么原子团相连。`
        )
      ),
      operate: bench(
        '按同位素记录标出断键位置',
        raw`把乙醇羟基中的氧标为 $\ce{^{18}O}$，用绿点标出。只考虑一次正向酯化，忽略氧交换。记录显示酯带标记，生成的水不带标记。`,
        {
          goal: '在两种反应物上各选一处断开的单键。离开的片段合起来恰好组成一分子水，标记氧仍在酯中。',
          controls: [
            knob('乙酸的羧基内', ['暂不选', '断 O—H', '断 C—O 单键']),
            knob('乙醇的羟基处', ['暂不选', '断 C—O', '断 O—H']),
          ],
          picture: draft,
          meters: (v) => {
            const { h, oxygen, flag } = traced(v)
            return [
              ['分给水的 H', h + ' 个'],
              ['分给水的 O', oxygen + ' 个'],
              ['标记氧', flag ? '进入水的片段' : '未分给水'],
            ]
          },
          check: ([a, b]) => {
            if (!a || !b) return '乙酸和乙醇都要为水提供一部分原子。还要在哪个分子上标出单键？'
            if (a === 2 && b === 1) return '两处都选下了羟基。数一数这两组一共有几个氧，和一分子水是否一致。'
            if (a === 1 && b === 2) return '两个片段都只有氢，水中的氧从哪里来？再看示踪记录。'
            return a === 1 ? '这些原子足够组成水，但绿点也被带入水。再核对酯中的标记氧来自哪一端。' : true
          },
          hints: [
            '水需要两个氢、一个氧。先排除留下零个氧或两个氧的选法。',
            '乙醇中带标记的氧与乙基始终相连。',
            '乙醇只离开一个氢，乙酸一端还要补上什么片段？',
          ],
          pass: '在题设模型中，乙酸脱去羟基，乙醇脱去羟基上的氢。乙醇中的氧留在酯里，仍与乙基相连。',
          submit: '核对示踪记录',
        }
      ),
      discover: scene(
        '同一个羟基，在不同反应中怎样变化',
        '一份档案是乙醇的酯化，另一份是乙醇在铜催化下被氧气部分氧化。比较保留下来的键。',
        compare,
        choice(
          '在给定示踪模型中，酯里与乙基直接相连的氧来自哪里？',
          ['乙醇的羟基', '乙酸羧基中的羟基', '乙酸的羰基'],
          ['它与乙基原有的单键仍在。', '按此模型，酸的羟基进入水。', '乙酸中的羰基氧仍通过双键连接羰基碳。'],
          ['先在酯中定位乙基。', '从乙基沿着原有的碳氧单键找到标记氧。'],
          raw`$\ce{CH3COOH + C2H5-^{18}OH <=> CH3CO-^{18}OC2H5 + H2O}$。这里的原子追踪只针对给定的简化模型。`
        ),
        choice(
          '乙醇被氧气氧化成乙醛时，一个乙醇分子少了哪两个氢？',
          ['羟基上的氢和连羟基的碳上的一个氢', '甲基上的两个氢', '两个碳各失一个氢，羟基保留'],
          ['羟基所在的碳氧单键变为碳氧双键。', '产物中甲基仍存在。', '乙醛中没有原来的醇羟基。'],
          ['比较图中的两个甲基。', '再比较连羟基的碳所接氢的数量。', '羟基上的氢也进入水。'],
          raw`$\ce{2CH3CH2OH + O2 ->[Cu][\Delta] 2CH3CHO + 2H2O}$。碳骨架保持不变。`
        )
      ),
      derive: scene(
        '把理论、生成和回收分开',
        raw`乙酸与乙醇酯化可逆，反应计量数之比为 $1:1$。取 $0.30\ \mathrm{mol}$ 乙酸和 $0.20\ \mathrm{mol}$ 乙醇，起初没有酯。`,
        yields,
        numeric(
          '只按计量关系，乙酸乙酯的理论上限是多少摩尔？',
          0.2,
          'mol',
          '两种原料须按相同比例消耗。不能假设较多的一方也全部转化。',
          ['每摩尔酯需要一摩尔乙酸和一摩尔乙醇。', '若其中一方先用完，另一方不能独自生成酯。'],
          '乙醇的量较少，理论上限为 0.20 摩尔。可逆反应的实际产量可能低于这个数。'
        ),
        numeric(
          '若该批次乙醇转化率为 70%，且没有副反应，实际生成多少摩尔酯？',
          0.14,
          'mol',
          '转化率的分母是起初乙醇的物质的量。',
          ['先求参加反应的乙醇。', '酯的生成量与乙醇的净消耗量相等。'],
          raw`$0.20\times70\%=0.14$，生成酯 $0.14\ \mathrm{mol}$。这是分离之前的量。`
        ),
        choice(
          '用饱和碳酸钠溶液洗涤含乙醇和乙酸的乙酸乙酯粗品，哪项与目的相符？',
          [
            '利用乙醇易溶于水、乙酸能与碳酸钠反应的性质',
            '使已有的酯全部水解成乙醇和乙酸',
            '使乙酸和乙醇继续反应直到完全转化',
          ],
          [
            '酯在饱和盐溶液中溶解度较低，便于分层。',
            '把酯水解会损失目标产物。',
            '乙酸会先与碳酸钠反应，洗涤的目标是除去杂质。',
          ],
          ['先找要保留的是哪一种物质。', '乙醇能否进入水相，乙酸能否转成易溶于水的盐？'],
          '饱和碳酸钠溶液能中和酸、溶解部分乙醇并降低酯在水相中的溶解度。分离后实际得到的纯酯量还可能低于反应生成量。'
        )
      ),
      guide: scene(
        '从回收记录反推转化率',
        raw`另一批初始有 $0.350\ \mathrm{mol}$ 乙酸和 $0.300\ \mathrm{mol}$ 乙醇，无酯。只发生酯化及其逆反应。分离回收到 $15.84\ \mathrm g$ 纯酯，占反应结束时酯量的 $75.0\%$。`,
        ledgerGuide,
        numeric(
          raw`取乙酸乙酯的摩尔质量为 $88\ \mathrm{g/mol}$。反应结束、分离之前有多少摩尔酯？`,
          0.24,
          'mol',
          '回收量是反应结束时所得酯的一部分。由部分求整体，要除以回收率。',
          ['先把纯酯的质量除以摩尔质量。', '已知的只是回收部分，还要除以 0.750。'],
          raw`$n=\dfrac{15.84}{88\times0.750}=0.240\ \mathrm{mol}$。`
        ),
        numeric(
          '本批次乙醇的转化率为百分之几？',
          80,
          '%',
          '分母是乙醇初始投入量，分子是乙醇净消耗量。分离损失已在上一步扣除。',
          ['净生成酯和净消耗乙醇等物质的量。', '用分离前的酯量除以最初乙醇量。'],
          raw`$0.240/0.300=80.0\%$。这是乙醇的转化率，与酯的回收率不同。`
        ),
        numeric(
          '若反应结束时未反应的乙酸全部与足量碳酸氢钠反应，忽略其他影响，可得多少摩尔二氧化碳？',
          0.11,
          'mol',
          '先从初始乙酸量中扣除用于生成酯的部分，再考虑乙酸与碳酸氢钠的反应。',
          ['乙酸净消耗量等于酯的生成量。', '每摩尔剩余的乙酸会生成一摩尔二氧化碳。'],
          raw`剩余乙酸 $0.350-0.240=0.110\ \mathrm{mol}$，理论上能放出 $0.110\ \mathrm{mol}$ 二氧化碳。`
        )
      ),
    }
  }

  {
    const sugarNames = ['蒸馏水', '原样', '葡萄糖']
    const red = '#aa4224',
      iodine = '#38318a'
    function assayTube(x, y, kind, k = 1) {
      // Records distinguish only specified observations. A negative heated
      // copper test need not show one particular final color.
      const copperTest = kind === 'brick',
        bad = kind === 'acid',
        strip = kind === 'blue'
      return g(
        x,
        y,
        tube(
          0,
          0,
          strip ? iodine : bad ? 'cu' : kind === 'amber' ? '#ddb16a' : 'water',
          67,
          36,
          0.73,
          copperTest
            ? f('M-16 -21H16V-17A16 16 0 0 1 -16 -17Z', red) + sediment(-16, -17, 32, 13, red, oreShade)
            : kind === 'absent'
              ? t(0, -20, '—', edge, 18)
              : ''
        ),
        0,
        k
      )
    }
    const oreShade = '#7e331e'
    function cocoa(x, y, k = 1) {
      return g(
        x,
        y,
        tile(
          -37,
          -57,
          [
            '...00000000000000..',
            '..0444444444444440.',
            '..0333333443323230.',
            '...02222222222220..',
            '..0433333333444320.',
            '.043444444444443320',
            '.044333443333333320',
            '.043333333333333220',
            '.043332222222223220',
            '.043322333322333220',
            '.043322344322333220',
            '.043322343322333220',
            '.043322222222233220',
            '.043333333333333220',
            '.032222222222222220',
            '..0000000000000000.',
          ],
          ['#4e3527', '#815034', '#a7623c', '#d99356', '#f8cd84'],
          3.7
        ) +
          r(-18, -21, 37, 9, ivory) +
          r(-14, -18, 26, 2, copper[2]),
        0,
        k
      )
    }
    function first(done) {
      return plate(
        '点心原料中可能有淀粉，也可能原本就含还原糖。处理后的样品能产生砖红色沉淀。' +
          (done ? '还缺处理前的对照。' : ''),
        band(26, '只有处理后的一份检测记录') +
          cocoa(69, 132, 1.25) +
          shelf(17, 134, 119, 8) +
          arrow(130, 91, 225, 91, teal) +
          t(177, 73, '水解处理', edge) +
          assayTube(279, 139, 'brick', 1.27) +
          t(69, 166, '点心原料', edge) +
          t(279, 166, '砖红色沉淀', brick) +
          (done ? band(202, '还原性物质可能本来就有', true) : ''),
        217
      )
    }
    function samples([a, b, c], done) {
      // Source pictograms distinguish water, untouched flour, hydrolysate and
      // glucose. The comparison is between records, not doses of reagent.
      function sampleIcon(x, y, name) {
        if (name === '原样') return cocoa(x + 1, y + 13, 0.4)
        if (name === '蒸馏水')
          return tile(
            x - 9,
            y - 11,
            [
              '....0....',
              '...010...',
              '...020...',
              '..03220..',
              '.0432210.',
              '.0432220.',
              '054332210',
              '054332210',
              '044332210',
              '.0332210.',
              '..01110..',
              '...000...',
            ],
            ['#155265', '#298db3', '#5ac4ce', '#98e9ec', '#dcfff3', white],
            2
          )
        if (name === '葡萄糖')
          return g(
            x,
            y,
            p('M-13-5L-2-12L12-5V6L1 13L-13 6Z', steel[1], 2) +
              f('M-12-5L1 1L1 12L-12 6Z', pearl[3]) +
              f('M-12-5L1 1L11-5L-2-11Z', white) +
              f('M1 1L11-5V6L1 12Z', pearl[1]) +
              r(-9, 1, 3, 3, white)
          )
        return g(
          x,
          y,
          f('M-5-12H5V-4L12 7L11 11H-11L-12 7L-5-4Z', white) +
            f('M-7 1H7L11 8V10H-11V8Z', seaGlassInk) +
            p('M-5-12H5V-4L12 7L11 11H-11L-12 7L-5-4Z', steel[1], 2) +
            r(-6, -12, 12, 2, steel[2]) +
            r(-5, 2, 2, 5, white)
        )
      }
      const seaGlassInk = '#b0dede'
      const obs = [a === 2 ? 'brick' : 'absent', 'blue', c === 0 ? 'acid' : 'brick']
      const labels = [a === 2 ? '砖红沉淀' : '无砖红沉淀', '显蓝色', c === 0 ? '条件不符' : '砖红沉淀']
      return plate(
        '对照取' +
          sugarNames[a] +
          '作还原性检验，' +
          labels[0] +
          '。碘液检验' +
          (b ? '水解液' : '原样') +
          '显蓝色。水解液做还原性检验时' +
          (c ? '已调到碱性，有砖红沉淀。' : '仍为酸性，条件不符。') +
          (done ? '原样未见砖红，水解后有砖红且检出淀粉。' : ''),
        t(180, 23, '三份独立的检验记录', ink, 15) +
          rep(3, (j) => {
            const x = 66 + 114 * j
            return (
              chip(x - 53, 38, 106, 160, j === 1 ? lilac : ice) +
              t(x, 60, ['对照', '找淀粉', '找还原糖'][j], ink) +
              t(
                x,
                83,
                [sugarNames[a], b ? '水解液' : '原样', c ? '水解液 · 碱' : '水解液 · 酸'][j],
                edge,
                13
              ) +
              sampleIcon(x, 104, [sugarNames[a], b ? '水解液' : '原样', '水解液'][j]) +
              assayTube(x, 178, obs[j], 0.85) +
              t(x, 221, labels[j], j === 1 ? plum : obs[j] === 'brick' ? brick : edge, 14)
            )
          }) +
          shelf(16, 183, 344, 8, 'slate') +
          note(
            done ? '同时找到了原料与新增还原性物质的证据' : '图示各份来源，横线只表示未见砖红',
            249,
            done ? pine : gray
          ),
        266
      )
    }
    function compare(i, done) {
      return plate(
        i
          ? '碘液检验未见蓝色。' + (done ? '只能说在这些条件下没有检出淀粉。' : '')
          : '纯葡萄糖与纯麦芽糖的还原性检验均出现砖红色沉淀。' + (done ? '此项检验不能区分它们。' : ''),
        band(25, i ? '常温下用碘液检验' : '相同条件下检验还原性') +
          rep(2, (j) => {
            const x = 92 + j * 176
            return (
              t(x, 56, i ? (j ? '待测样品' : '淀粉对照') : j ? '麦芽糖' : '葡萄糖', edge) +
              assayTube(x, 149, i ? (j ? 'amber' : 'blue') : 'brick', 1.14) +
              t(x, 180, i ? (j ? '未见蓝色' : '显蓝色') : '砖红色沉淀', i ? plum : brick)
            )
          }) +
          shelf(20, 149, 340, 8, 'slate') +
          (done ? band(211, i ? '低于检出限也可能不显蓝' : '两种糖都能引起同一现象', true) : ''),
        227
      )
    }
    function hydro(i, done) {
      if (!i)
        return plate(
          '淀粉的一个链节按相对质量 162 计，水为 18。充分水解生成葡萄糖。' +
            (done ? '对应葡萄糖的相对分子质量为 180。' : ''),
          band(25, '忽略端基，按每摩尔链节计') +
            r(20, 54, 288, 31, mint) +
            r(308, 54, 32, 31, ice) +
            t(164, 75, '链节　162 g', pine) +
            t(324, 75, '水', blue) +
            dim(308, 96, 340, 96, blue) +
            t(315, 119, '18 g', blue) +
            arrow(169, 91, 169, 133, edge) +
            row(180, 162, 320, done ? '葡萄糖　180 g' : '葡萄糖　？', done ? pine : ink, done ? fog : ice),
          185
        )
      if (i === 1)
        return plate(
          '一个油脂分子中甘油部分与三条高级脂肪酸链相连。' + (done ? '碱性水解得到甘油和高级脂肪酸钠。' : ''),
          band(24, '用 NaOH 溶液使油脂充分水解') +
            chip(14, 63, 42, 119, ice) +
            rep(3, (j) => {
              const y = 76 + j * 46,
                c = done ? 181 : 117,
                start = c + 32
              return (
                (j < 2 ? l(26, y + 10, 26, y + 36, edge, 2.2) : '') +
                t(21, y + 5, j === 1 ? 'CH' : 'CH₂', blue, 15, 'start') +
                l(j === 1 ? 45 : 50, y, 68, y, edge, 2) +
                (done
                  ? t(83, y + 5, 'OH', brick, 15) +
                    t(118, y + 5, 'Na⁺', blue, 14) +
                    t(147, y + 5, '⁻O', brick, 15) +
                    l(158, y, 174, y, edge, 2)
                  : t(76, y + 5, 'O', brick, 15) + l(84, y, 110, y, edge, 2)) +
                t(c, y + 5, 'C', ink, 15) +
                rep(2, (k) => l(c - 2 + 4 * k, y - 8, c - 2 + 4 * k, y - 18, edge, 1.8)) +
                t(c, y - 20, 'O', brick, 15) +
                l(c + 8, y, start - 5, y, edge, 2) +
                rep(5, (k) =>
                  l(start + 24 * k, y + 6 * (k % 2), start + 24 * (k + 1), y + 6 * (1 - (k % 2)), edge, 2.3)
                ) +
                rep(6, (k) => ball(start + 24 * k, y + 6 * (k % 2), 9, 'ochre'))
              )
            }) +
            t(58, 204, done ? '甘油' : '甘油部分', blue) +
            t(231, 204, done ? '高级脂肪酸钠' : '三条脂肪酸链', edge) +
            note('串珠表示烃基，珠数不代表碳原子数', 230),
          245
        )
      return plate(
        '三个蛋白质链示意图，一条完整折叠，一条改变形状但仍相连，第三条已拆成小分子。' +
          (done ? '变性与彻底水解不同。' : ''),
        band(24, '只示意链的连接和形状') +
          rep(3, (j) => {
            const x = 66 + j * 113,
              coords = [
                [
                  [-31, -18],
                  [-8, -29],
                  [16, -27],
                  [32, -7],
                  [24, 17],
                  [0, 26],
                  [-25, 18],
                  [-9, -1],
                ],
                [
                  [-38, 20],
                  [-30, -1],
                  [-19, -23],
                  [-6, -5],
                  [2, 20],
                  [12, -3],
                  [20, -27],
                  [36, -6],
                ],
                [
                  [-35, -29],
                  [-11, -23],
                  [12, -32],
                  [37, -25],
                  [-37, 17],
                  [-14, 25],
                  [11, 16],
                  [35, 28],
                ],
              ][j]
            return (
              g(
                x,
                100,
                (j === 2 ? '' : rep(7, (k) => l(...coords[k], ...coords[k + 1], edge, 3))) +
                  spread(coords, ([u, v], k) => ball(u, v, 8, ['jade', 'iris', 'ochre'][k % 3]))
              ) + t(x, 165, ['原来', '变性', '彻底水解'][j], edge)
            )
          }) +
          (done ? band(197, '链改变形状，不等于肽键全部断开', true) : ''),
        213
      )
    }
    function ledgerSugar(i, done) {
      const k = i + Number(done)
      return plate(
        '25.0 克原料，原样葡萄糖 2.50 克，完全水解后共 22.5 克葡萄糖。' +
          (k ? '新增葡萄糖 20.0 克。' : '') +
          (k >= 2 ? '原淀粉 18.0 克。' : '') +
          (k === 3 ? '质量分数为百分之七十二。' : ''),
        band(25, '以 25.0 g 原料为基准') +
          t(53, 71, '处理前', edge) +
          r(103, 52, 25, 26, peach) +
          t(178, 71, '2.50 g', brick) +
          t(53, 118, '处理后', edge) +
          r(103, 99, 225, 26, mint) +
          (k ? r(103, 99, 25, 26, peach) + t(229, 118, '新增 20.0 g', pine) : t(217, 118, '22.5 g', pine)) +
          note('两条均表示测得的葡萄糖质量', 155) +
          (k >= 2
            ? band(189, k === 2 ? '水解前的淀粉质量为 18.0 g' : '质量分数为 18.0 ÷ 25.0 = 72.0%', true)
            : ''),
        205
      )
    }
    islandMissions['C07-3'] = {
      title: '港口粮样室',
      crew: 'pilot',
      brief: '给两种检验各选一份样品，再补上原样对照',
      intro:
        '粮仓送来一袋点心原料。糕点师需要知道淀粉是否开始水解，还有没有剩余。请用三份记录回答两个不同的问题。',
      observe: scene(
        '产物会不会本来就有',
        raw`样品经水解处理后，在合适的碱性条件下与新制 $\ce{Cu(OH)2}$ 共热，出现砖红色沉淀。样品原来可能混有葡萄糖。`,
        (_, done) => first(done),
        choice(
          '只凭处理后的这一条记录，能确认淀粉已水解吗？',
          ['不能，还要比较处理前的样品', '能，砖红色沉淀只能来自淀粉水解', '能，并且说明淀粉已全部水解'],
          [
            '原有葡萄糖也能引起阳性结果。',
            '同样的现象可能来自原料中已有的还原糖。',
            '即使能证明生成了产物，还要检查反应物是否剩余。',
          ],
          [
            '检验的直接对象是哪一类物质？',
            '葡萄糖在相同条件下能否产生同样的现象？',
            '考虑一份没有经过水解处理的对照。',
          ],
          '想证明出现了新的还原性物质，先核实原样是否已有还原性。想判断还有没有淀粉，要另用碘液检验。'
        )
      ),
      operate: bench(
        '给三份记录安排检验对象',
        raw`这批样品含淀粉，可能原有还原糖，无其他干扰。对照组与处理组分别在合适条件下用新制 $\ce{Cu(OH)2}$ 加热查还原性。另取一份在常温下用碘液查淀粉。各项记录独立。`,
        {
          goal: '选出能同时支持两条判断的档案。与原样相比，处理后新出现了可检出的还原糖，且仍能检出淀粉。',
          controls: [
            knob('还原性检验的对照样品', sugarNames),
            knob('碘液检验对象', ['原样', '冷却后的水解液']),
            knob('水解液检验还原糖前', ['保留过量酸', '先加碱调至碱性']),
          ],
          picture: samples,
          meters: (v) => [
            ['对照来源', sugarNames[v[0]]],
            ['查淀粉', v[1] ? '处理后' : '处理前'],
            ['查产物', v[2] ? '碱性' : '酸性'],
          ],
          check: ([a, b, c]) => {
            if (a !== 1)
              return a === 0
                ? '蒸馏水可以作试剂空白，但能排除原料本来就含还原糖吗？'
                : '葡萄糖可检验试剂是否有效，却不能代替原料本身。'
            if (!b)
              return '原样遇碘显蓝只能证明处理前有淀粉。要判断水解后是否还有淀粉，检验的对象应当是什么？'
            return c ? true : '过量的酸会消耗氢氧化铜。若检验条件不成立，没有砖红色也不能作结论。'
          },
          hints: [
            '区分两个问题。查还原性要有处理前的对照，查剩余淀粉要用处理后的样品。',
            '对照要能排除原料本身已有还原糖。',
            '水解液中残余的酸会干扰还原糖检验，需要先调至碱性。',
          ],
          pass: '原样未见砖红沉淀，处理后检出还原糖，支持发生水解。另一份水解液遇碘显蓝，说明仍检出淀粉。两项定性记录不能给出精确转化率。',
          submit: '核查三份证据',
        }
      ),
      discover: scene(
        '每条证据能支持多强的结论',
        '试剂和操作均符合规定，没有其他成分干扰。观察两种纯糖的检验记录，以及另一份未知样品的碘液记录。',
        compare,
        choice(
          '在葡萄糖和麦芽糖各自的试样中都出现砖红色沉淀。据此检验未知样品时，应怎样表述？',
          [
            '能检出还原性物质，不能独自认定为葡萄糖',
            '只要看到砖红沉淀，就能确认是葡萄糖',
            '两种糖的分子结构一定相同',
          ],
          [
            '不同还原糖可以给出相同现象。',
            '麦芽糖的结果给出了反例。',
            '对某一种试剂有相似反应，不足以确定全部结构。',
          ],
          ['比较两支管中沉淀的颜色。', '同一种现象有不止一个来源。'],
          raw`在碱性条件下，还原糖可使新制的 $\ce{Cu(OH)2}$ 加热后生成砖红色 $\ce{Cu2O}$。要确定具体成分，还需补充选择性证据。`
        ),
        choice(
          '淀粉对照显蓝，未知样品未见蓝色。若不能保证淀粉浓度高于检出限，最严谨的说法是什么？',
          ['在本次条件下未检出淀粉', '样品中一个淀粉分子都没有', '样品中的淀粉一定恰好水解了一半'],
          ['阴性结论须保留检测条件。', '浓度过低时也可能观察不到显色。', '仅有定性信息，无法推算精确比例。'],
          ['把“未观察到”和“绝对没有”分开。', '考虑样品极稀的情况。'],
          '即使对照正常，未显蓝也只说明在当前条件下未检出淀粉。不能据此证明原料绝对耗尽。'
        )
      ),
      derive: scene(
        '同叫水解，产物各是什么',
        '淀粉、油脂和蛋白质的组成单元不同。用组成和反应条件核对三种变化。',
        hydro,
        numeric(
          raw`按 $\ce{(C6H10O5)_n + nH2O -> nC6H12O6}$ 计，$162\ \mathrm g$ 纯淀粉充分水解，理论得到多少克葡萄糖？`,
          180,
          'g',
          '淀粉水解时有水参与，生成的葡萄糖质量应包括这部分水。',
          ['题给淀粉相当于一摩尔链节。', '每摩尔链节结合一摩尔水。', '把一摩尔水的质量加到原有链节质量上。'],
          raw`理论得到 $162+18=180\ \mathrm g$ 葡萄糖。产物比淀粉重，增加的部分来自水。`
        ),
        choice(
          '油脂在氢氧化钠溶液中充分水解，产物是什么？',
          ['甘油和高级脂肪酸钠', '甘油和游离高级脂肪酸', '葡萄糖和高级脂肪酸钠'],
          [
            '碱性水解使脂肪酸以盐的形式存在。',
            '在氢氧化钠足量时，游离酸还会被中和。',
            '油脂的醇部分来自甘油。',
          ],
          ['油脂是甘油和高级脂肪酸形成的酯。', '碱性条件下羧酸以怎样的形式存在？'],
          '油脂碱性水解称为皂化。高级脂肪酸钠是肥皂的主要成分之一，油脂本身不属于天然高分子。'
        ),
        choice(
          '蛋清受热凝固，可以直接推断蛋白质已彻底水解吗？',
          [
            '不能，变性与肽键全部水解是不同变化',
            '可以，凝固就是彻底水解',
            '可以，凝固物全部由游离氨基酸构成',
          ],
          [
            '变性可能改变蛋白质的空间结构和溶解性。',
            '外观改变不能证明肽键全部断裂。',
            '要确认全部变成氨基酸，需要水解产物的证据。',
          ],
          ['比较图中链的形状和链是否被拆开。', '彻底水解后的主要产物是氨基酸。'],
          '蛋清受热发生变性，通常难以恢复。变性不能直接等同于蛋白质全部水解为氨基酸。'
        )
      ),
      guide: scene(
        '含有葡萄糖的原料，怎样扣除本底',
        '取两份组成相同的原料各 25.0 克。每份只含淀粉、葡萄糖和惰性杂质。用选择性定量方法测葡萄糖，甲直接测得 2.50 克，乙把淀粉完全水解后测得 22.5 克。测量和水解均无损失。',
        ledgerSugar,
        numeric(
          '乙份中由淀粉水解新生成的葡萄糖是多少克？',
          20,
          'g',
          '乙的测量结果包括原来就有的那部分。甲、乙取样量相等。',
          ['先用甲的数据确定乙原有的葡萄糖量。', '再从乙的总量中扣除。'],
          raw`新增 $22.5-2.50=20.0\ \mathrm g$，对应淀粉水解的产物。`
        ),
        numeric(
          '已知每 162 克淀粉完全水解生成 180 克葡萄糖。原来每份含淀粉多少克？',
          18,
          'g',
          '水解后增加了水的质量，因此原淀粉质量小于新生成的葡萄糖质量。',
          ['这里只使用新增的葡萄糖量。', '由葡萄糖反求淀粉，乘 $162/180$。'],
          raw`$m(\text{淀粉})=20.0\times162/180=18.0\ \mathrm g$。`
        ),
        numeric(
          '这种原料中淀粉的质量分数为百分之几？',
          72,
          '%',
          '每份称取原料 25.0 克。要比较的是同一份中的淀粉质量与原料质量。',
          ['不要把甲、乙两份的质量相加。', '用淀粉质量除以原料质量，换成百分数。'],
          raw`$18.0/25.0=72.0\%$。原有葡萄糖会干扰水解判断，做定量时也须用原样数据扣除。`
        )
      ),
    }
  }

  // C08 · Keep solution, solid and diverted streams in different accounts.
  function gaugedLiquid(x, b, w, h, solid = 0, bub = false) {
    const input =
      (solid ? sediment(5, h - 4, w - 10, 8 + solid * 2, '#f8faff', '#88a3ac') : '') +
      (bub ? bubbles(23, h - 12, 7, sea, 6) + bubbles(w - 18, h - 16, 6, sea, 5) : '')
    return vessel(x, b, w, h, 0.79, 'water', input, false)
  }
  function trapLine(x, y, used = false) {
    return g(
      x,
      y,
      panel(-18, -20, 36, 40, steel) +
        chip(-13, -15, 26, 30, ice, 2) +
        rep(5, (j) => l(-12 + 6 * j, -14, -12 + 6 * j, 14, '#69999e', 1)) +
        (used ? sediment(-12, 14, 23, 16, white, '#789da3') : '') +
        panel(-11, -25, 22, 6, 'slate')
    )
  }
  {
    // Only the total amount of carbonates is measured. If carbonate is
    // limiting there is no assumption about which cation precipitates first.
    function treatment([a, b, c]) {
      const ba = a + 2,
        co = b + 2,
        first = Math.min(3, ba),
        extra = ba - first
      const divalent = 2 + extra,
        second = Math.min(divalent, co)
      const retained = c === 0 ? 0 : c === 1 ? first : first + second
      return {
        ba,
        co,
        first,
        extra,
        second,
        retained,
        sulfate: 3 - first,
        metal: divalent - second,
        carbon: co - second,
        escape: first + second - retained,
      }
    }
    const trapNames = ['暂不过滤', '只在第一槽后', '只在第二槽后']
    function plant(v, done) {
      const { ba, co, first, extra, second, retained, sulfate, metal, carbon, escape } = treatment(v)
      function basin(x, solid, dose, name) {
        const fill = solid ? sediment(4, 66, 73, 8 + solid * 2, white, '#8c9eaf') : ''
        return (
          t(x, 52, name, edge) +
          counter(x - 40, 61, dose, 5, 'ochre', 16) +
          r(x - 4, 81, 8, 44, steel[1]) +
          panel(x - 14, 122, 28, 5, steel) +
          vessel(x, 152, 82, 70, 0.73, 'water', fill, false) +
          r(x - 3, 87, 6, 38, steel[2]) +
          r(x - 14, 122, 28, 5, steel[2]) +
          panel(x - 13, 77, 26, 11, steel) +
          r(x - 9, 79, 5, 2, white)
        )
      }
      function link(x, active) {
        return (
          panel(x - 23, 107, 46, 13, steel) +
          r(x - 21, 111, 42, 4, '#91dbda') +
          (active ? trapLine(x, 113, true) : g(x, 113, f('M-6 -5L6 0L-6 5Z', ink)))
        )
      }
      return plate(
        `两槽依次投氯化钡 ${ba}、碳酸钠 ${co} 毫摩尔。${trapNames[v[2]]}。过滤器截留固体 ${retained}，出液夹带固体 ${escape} 毫摩尔。液相中硫酸根 ${sulfate}，二价金属离子合计 ${metal}，碳酸根 ${carbon} 毫摩尔。` +
          (done ? '两步各有一毫摩尔余量，过滤后分离固体。' : ''),
        band(23, '第一槽前　SO₄²⁻  3 mmol　Ca²⁺  2 mmol') +
          link(116, v[2] === 1) +
          link(245, v[2] === 2) +
          basin(52, first, ba, '① BaCl₂') +
          basin(180, second + (v[2] === 1 ? 0 : first), co, '② Na₂CO₃') +
          gaugedLiquid(308, 152, 78, 70, escape) +
          t(308, 52, '出液', edge) +
          t(308, 76, escape ? '夹带固体' : '无固体', escape ? brick : pine, 13) +
          shelf(10, 154, 349, 8, 'slate') +
          note('金色每格 1 mmol，网格为过滤器', 184) +
          t(70, 214, '滤渣', edge) +
          counter(113, 201, retained, 7, 'slate', 21) +
          t(293, 214, retained + ' mmol', edge) +
          t(70, 243, '夹带固体', edge) +
          counter(113, 230, escape, 7, 'slate', 21) +
          t(293, 243, escape + ' mmol', edge) +
          (done ? band(275, '余下的 CO₃²⁻ 留给下一工序处理', true) : note('固体格数表示沉淀总物质的量', 275)),
        291
      )
    }
    function residue(done) {
      return plate(
        '原盐水中有钙离子。加入过量碳酸钠溶液，静置后上层澄清，有白色沉淀。' + (done ? '固液尚未分离。' : ''),
        band(24, '含少量 CaCl₂ 的盐水') +
          gaugedLiquid(68, 143, 93, 89) +
          arrow(127, 97, 229, 97, teal) +
          t(178, 71, '加 Na₂CO₃', edge) +
          gaugedLiquid(286, 143, 106, 89, 4) +
          shelf(18, 145, 342, 8, 'slate') +
          t(69, 177, '原液', edge) +
          t(285, 177, '静置后', edge) +
          (done ? band(209, '沉淀已生成，仍与盐水在同一容器中', true) : ''),
        225
      )
    }
    function trace(i, done) {
      if (!i)
        return plate(
          '碳酸钙沉淀有两种去向。一份先过滤，另一份在分离前加足量稀盐酸。' +
            (done ? '后一份放气，钙重新进入溶液。' : ''),
          band(24, '只跟踪已沉淀的 CaCO₃') +
            t(81, 55, '先过滤', edge) +
            t(274, 55, '先加足量稀盐酸', edge) +
            trapLine(81, 94, true) +
            gaugedLiquid(81, 178, 92, 56) +
            gaugedLiquid(274, 178, 103, 91, done ? 0 : 3, done) +
            (done
              ? t(275, 157, 'Ca²⁺', blue, 15) +
                t(275, 84, 'CO₂ 逸出', pine) +
                band(209, '先加酸，沉淀中的钙又回到液相', true)
              : ''),
          226
        )
      return plate(
        '含镁盐的澄清盐水通过普通滤纸，没有明显滤渣。' + (done ? '溶解的镁离子仍在滤液中。' : ''),
        band(24, '一份澄清的 MgCl₂ 溶液') +
          gaugedLiquid(63, 149, 95, 88) +
          t(63, 129, 'Mg²⁺', blue) +
          arrow(121, 106, 152, 106, teal) +
          trapLine(180, 106) +
          arrow(208, 106, 238, 106, teal) +
          gaugedLiquid(296, 149, 91, 88) +
          t(296, 129, done ? 'Mg²⁺' : '？', blue) +
          t(179, 165, '普通过滤，无明显滤渣', edge) +
          (done ? band(201, '要把溶解的镁分离出来，还需先转化', true) : ''),
        219
      )
    }
    function neutralize(i, done) {
      const k = i + Number(done)
      return plate(
        '过滤后的另一份盐水中有氢氧根 3 毫摩尔、碳酸根 4 毫摩尔。' +
          (k >= 1 ? '每份氢氧根消耗一份氢离子。' : '') +
          (k >= 2 ? '每份碳酸根完全放气消耗两份氢离子。' : '') +
          (k === 3 ? '需盐酸 11 毫摩尔。' : ''),
        band(25, '过滤后的液相，按每格 1 mmol 计') +
          t(48, 80, 'OH⁻', edge) +
          counter(84, 67, 3, 3, 'jade', 21) +
          (k >= 1
            ? t(116, 54, 'H⁺', brick) +
              counter(84, 90, 3, 3, 'ochre', 21) +
              arrow(158, 85, 248, 85, teal) +
              t(294, 90, 'H₂O', edge)
            : '') +
          t(48, 150, 'CO₃²⁻', edge) +
          counter(84, 137, 4, 4, 'jade', 21) +
          (k >= 2
            ? rep(2, (j) => counter(84, 160 + j * 17, 4, 4, 'ochre', 21)) +
              arrow(182, 151, 248, 151, teal) +
              t(293, 149, 'CO₂ ↑', edge) +
              t(293, 174, 'H₂O', edge)
            : '') +
          (k === 3
            ? band(220, 'HCl 的物质的量为 (3 + 4 × 2) mmol', true)
            : note('绿色为待处理的阴离子，金色为 H⁺', 220)),
        236
      )
    }
    function audit(i, done) {
      const k = i + Number(done)
      return plate(
        '另一批盐水先加入 9 毫摩尔碳酸钠，过滤后得到 3 毫摩尔二氧化碳，投碳酸钠前另有钡离子 2 毫摩尔。' +
          (k >= 1 ? '滤液余碳酸根 3 毫摩尔。' : '') +
          (k >= 2 ? '用于沉淀的碳酸根为 6 毫摩尔。' : '') +
          (k === 3 ? '原有钙离子 4 毫摩尔。' : ''),
        band(24, '本批先投 9 mmol Na₂CO₃') +
          counter(30, 51, 9, 9, 'jade', 33) +
          (k ? dim(228, 77, 325, 77, teal) + t(275, 102, '滤液余 3', pine) : '') +
          (k >= 2 ? dim(30, 77, 224, 77, blue) + t(125, 102, '用于沉淀 6', blue) : '') +
          (k >= 2
            ? counter(30, 125, 2, 2, 'ochre', 33) +
              t(62, 164, 'Ba²⁺  2', brick) +
              (k === 3 ? counter(96, 125, 4, 4, 'azure', 33) + t(162, 164, 'Ca²⁺  4', blue) : '')
            : t(123, 146, '原有 Ba²⁺　2 mmol', edge)) +
          gaugedLiquid(278, 174, 64, 61, 0, true) +
          note('滤液加足量酸后共放出 3 mmol CO₂', 210),
        228
      )
    }
    islandMissions['C08-1'] = {
      title: '银滩净盐渠',
      crew: 'belt',
      brief: '设定两槽投料量，把过滤器安到合适的位置',
      intro:
        '盐田的净化渠进了杂盐，检修时又拆下了过滤器。根据小样记录，算出两槽的投料量，把固体留在生产线外。',
      observe: scene(
        '澄清就算分离了吗',
        '盐水中混有少量氯化钙。加入过量碳酸钠，静置后上层液体澄清，底部有白色沉淀。',
        (_, done) => residue(done),
        choice(
          '现在若直接把整杯物料蒸干，能靠这一步除去钙吗？',
          ['不能，沉淀中的钙会留在固体中', '能，澄清说明钙元素消失了', '能，蒸发会使钙随水蒸气逸出'],
          ['要把含钙固体从盐水中分出去。', '上层澄清描述的是液体的外观。', '碳酸钙不会随水蒸气一起挥发。'],
          ['找出图中钙元素新出现的位置。', '想象烧杯里的水全部蒸发，哪些固体会留在杯底？'],
          raw`$\ce{Ca^2+ + CO3^2- -> CaCO3 v}$ 使钙转移到固体中。未经分离直接蒸干，含钙固体也会进入产品。`
        )
      ),
      operate: bench(
        '安排两次沉淀和一次过滤',
        raw`小样含 $\ce{SO4^2-}$ 3 mmol、$\ce{Ca^2+}$ 2 mmol，其余为钠离子和氯离子。先用 $\ce{Ba^2+}$ 除硫酸根，再用 $\ce{CO3^2-}$ 除剩余的钡、钙离子。均按 $1:1$ 完全沉淀，忽略其他反应。`,
        {
          goal: '每槽的试剂相对本槽所需量都多加 1 mmol。只过滤一次，出液中不留固体、硫酸根和二价金属离子。',
          controls: [
            knob('第一槽加 BaCl₂ 的量 / mmol', ['2', '3', '4', '5']),
            knob('第二槽加 Na₂CO₃ 的量 / mmol', ['2', '3', '4', '5']),
            knob('过滤位置', trapNames),
          ],
          picture: plant,
          meters: (v) => {
            const h = treatment(v)
            return [
              ['第一槽剩余 Ba²⁺', h.extra + ' mmol'],
              ['出液中 SO₄²⁻', h.sulfate + ' mmol'],
              ['出液中二价金属离子', h.metal + ' mmol'],
              ['出液中 CO₃²⁻', h.carbon + ' mmol'],
            ]
          },
          check: (v) => {
            const h = treatment(v)
            if (h.sulfate) return '出液里仍测到硫酸根。第一槽的沉淀剂足够吗？'
            if (h.extra !== 1) return '检查第一槽。硫酸根已全部沉淀，还要让多加的钡离子恰好符合规定。'
            if (h.metal) return '第二槽除了处理原有的钙离子，还要处理哪一种新带入的二价离子？'
            if (h.carbon !== 1) return '二价离子已沉淀完。再核对碳酸根相对于两种离子总量的余量。'
            if (v[2] === 0) return '两个反应槽都生成了固体。怎样让固体离开这批盐水？'
            if (h.escape) return '第一槽的固体被截住了，第二槽新生成的沉淀还能被这次过滤截住吗？'
            return true
          },
          hints: [
            '先按硫酸根的量确定第一槽需求，再按规定多加一份。',
            '第二槽把原有的钙离子与第一槽余下的钡离子一起处理。碳酸根也要留一份余量。',
            '过滤只有一次。让所有新生成的沉淀都有机会经过过滤器。',
          ],
          pass: '第一槽多出的 1 mmol 钡离子与 2 mmol 钙离子共消耗 3 mmol 碳酸根。第二槽过量 1 mmol，最后过滤截留所有沉淀。溶液中的过量碳酸根还要处理。',
          submit: '核查出液',
        }
      ),
      discover: scene(
        '过滤前后各有什么',
        '看两条旁路记录。普通滤纸能截留这些固体颗粒。按题设忽略其他反应。',
        trace,
        choice(
          '已出现碳酸钙沉淀。若在过滤前先加入足量稀盐酸，会发生什么？',
          ['放出二氧化碳，钙离子回到溶液', '盐酸只处理液相中的过量试剂', '钙元素随气体完全逸出'],
          [
            '酸也会消耗固体中的碳酸根。',
            '试剂接触固体时同样可能反应。',
            '碳酸钙中的碳可以进入气体，钙仍在水相。',
          ],
          ['判断碳酸钙能否与盐酸反应。', '把生成物分为溶于水的盐、水和气体。'],
          raw`$\ce{CaCO3 + 2H+ -> Ca^2+ + H2O + CO2 ^}$。若要除钙，应先把沉淀分离，再处理滤液。`
        ),
        choice(
          '另一份澄清盐水中含溶解的氯化镁。只做普通过滤，能除去镁吗？',
          ['不能，镁离子仍可通过滤纸', '能，镁离子带电会被普通滤纸截住', '能，镁离子一定在过滤时变为金属'],
          [
            '过滤对象是可截留的固体。',
            '这里滤纸没有离子交换或吸附功能。',
            '过滤并没有提供把镁离子还原的条件。',
          ],
          ['判断镁此时是在固体中还是在溶液中。', '想想如何先把镁转移到易分离的固体。'],
          raw`可利用 $\ce{Mg^2+ + 2OH- -> Mg(OH)2 v}$ 转化后再过滤。镁仍是 $+2$ 价。`
        )
      ),
      derive: scene(
        '按离子逐项核算酸耗',
        '另一批盐水已滤去全部固体，余氢氧根 3 mmol、碳酸根 4 mmol。用盐酸恰好把这两种离子全部转化为水和二氧化碳，忽略其他作用。',
        neutralize,
        choice(
          '处理每 1 mmol 氢氧根，净消耗多少氢离子？',
          ['1 mmol', '2 mmol', '0.5 mmol'],
          ['两种一价离子结合成水。', '氢氧根本身已有一个氢原子。', '两个氢氧根需要两个单位正电荷才能中和。'],
          ['对照水的组成。', '让等量正负电荷相互抵消。'],
          raw`$\ce{OH- + H+ -> H2O}$，这项共需 3 mmol 氢离子。`
        ),
        choice(
          '每 1 mmol 碳酸根完全变为二氧化碳和水，需要多少氢离子？',
          ['2 mmol', '1 mmol', '4 mmol'],
          [
            '要抵消两个单位的负电荷。',
            '只补一个氢离子，还可以停留在碳酸氢根。',
            '右侧每个水分子只需补入两个氢原子。',
          ],
          ['先数碳酸根携带的负电荷。', '产物中的水和二氧化碳都不带电。'],
          raw`$\ce{CO3^2- + 2H+ -> H2O + CO2 ^}$，这项共需 $4\times2=8$ mmol 氢离子。`
        ),
        numeric(
          '两项合计需要多少毫摩尔氯化氢？',
          11,
          'mmol',
          '分别把两种离子的物质的量乘以相应的耗酸系数，再相加。',
          ['氢氧根与碳酸根的耗酸系数不同。', '每摩尔氯化氢提供一摩尔氢离子。'],
          raw`$3+4\times2=11$ mmol。盐酸带入的氯离子属于原有成分，无须引入别的酸根。`
        )
      ),
      guide: scene(
        '从滤液的放气量反查原样',
        '一批盐水中要沉淀的只有钙、钡两种离子。已知钡离子为 2 mmol。加入 9 mmol 碳酸钠使两者完全沉淀，过滤后向滤液加足量稀盐酸，共收集到 3 mmol 二氧化碳。忽略气体溶解和其他反应。',
        audit,
        numeric(
          '过滤后的溶液中有多少毫摩尔剩余碳酸根？',
          3,
          'mmol',
          '这次用气体中的碳反推滤液中的碳，别把耗酸系数当作产气系数。',
          ['过滤后，固体中的碳已经移走。', '一个碳酸根中的碳对应一个二氧化碳分子。'],
          raw`$\ce{CO3^2-}$ 与 $\ce{CO2}$ 按 $1:1$ 对应，滤液剩余 3 mmol 碳酸根。`
        ),
        numeric(
          '用于沉淀两种离子的碳酸根合计为多少毫摩尔？',
          6,
          'mmol',
          '总投料包括沉淀使用的和滤液剩余的两部分。',
          ['先写出总投料。', '从投料中扣除放气量对应的碳酸根。'],
          raw`$9-3=6$ mmol 碳酸根进入沉淀。`
        ),
        numeric(
          '这批盐水原有多少毫摩尔钙离子？',
          4,
          'mmol',
          '碳酸钙与碳酸钡各含一个碳酸根。',
          ['先把沉淀中碳酸根的量换算成两种金属离子总量。', '再扣掉已知的钡离子。'],
          raw`二价金属离子共 6 mmol，扣除 2 mmol 钡离子，原有 4 mmol 钙离子。若滤渣也参与放气，就不能这样反推。`
        )
      ),
    }
  }

  // The recovery percentages below are fictional calibration readings for
  // this sorter. The same measured split is applied to each pass's own feed.
  function cableRoll(x, y, k = 1) {
    return g(
      x,
      y,
      tile(
        -26,
        -19,
        [
          '...0000000000....',
          '..044443334440...',
          '.04432222234440..',
          '044320000002440..',
          '04320......0230..',
          '04320......0230..',
          '04320......0230..',
          '04320......0230..',
          '04320......0230..',
          '043320000002430..',
          '.04432222234330..',
          '..044444444430...',
          '...0000000000....',
        ],
        copper,
        3
      ) +
        panel(-23, -18, 9, 37, steel) +
        panel(4, -18, 10, 37, steel) +
        p('M16 -2H22V12H30', copper[1], 6) +
        p('M16 -3H22V11H30', copper[4], 2),
      0,
      k
    )
  }
  function millBelt(x, y, w) {
    return (
      panel(x, y, w, 12, graphite) +
      rep(Math.floor((w - 2) / 12), (j) => ball(x + 7 + 12 * j, y + 6, 4, steel)) +
      r(x + 3, y + 2, w - 6, 1, steel[4])
    )
  }
  {
    const gates = [
      [0.6, 0.02],
      [0.8, 0.04],
      [0.9, 0.1],
    ]
    const divert = [0, 0.5, 1]
    const pct = (n) => scalar(100 * n, 2) + '%'
    function mill([g, b]) {
      const [u, v] = gates[g],
        run = divert[b]
      const first = 50 * u,
        dust = 50 * v,
        back = (50 - first) * run,
        other = (50 - dust) * run
      const added = back * u,
        noise = other * v,
        metal = first + added,
        waste = dust + noise,
        total = metal + waste
      return {
        u,
        v,
        first,
        dust,
        back,
        other,
        added,
        noise,
        metal,
        waste,
        total,
        rate: metal / 50,
        purity: metal / total,
      }
    }
    function pile(x, y, w, metal, remainder) {
      const h = 16
      return (
        chip(x, y, w * 50, h, line) +
        r(x, y, w * metal, h, copper[3]) +
        r(x + w * metal, y, w * remainder, h, steel[2]) +
        (metal ? r(x + 1, y + 1, w * metal - 1, 2, copper[4]) : '')
      )
    }
    function sortingLine(v, done) {
      const d = mill(v),
        [a, b] = v
      const labels = [pct(d.u), pct(d.v)]
      const span = 12 + 8 * a
      const conduit = 'M167 139V166H53V112'
      const mark = (x, y, input, col) => ball(x, y, 6, col) + t(x + 12, y + 5, input, edge, 13, 'start')
      return plate(
        `第一轮铜和杂质各投 50 千克，入选率分别为 ${labels[0]} 和 ${labels[1]}。返回第二轮的尾料含铜 ${scalar(d.back)} 千克、杂质 ${scalar(d.other)} 千克。产品合计铜 ${scalar(d.metal)} 千克、杂质 ${scalar(d.waste)} 千克。` +
          (done ? `铜回收率 ${pct(d.rate)}，产品纯度约 ${pct(d.purity)}。` : ''),
        band(23, '首轮来料　铜 50 kg　其他成分 50 kg') +
          millBelt(13, 94, 123) +
          cableRoll(49, 72, 1) +
          rep(3, (j) => ball(88 + j * 14, 87, 6, j === 2 ? copper : 'slate')) +
          panel(126, 49, 85, 91, steel) +
          chip(134, 57, 69, 74, ink) +
          rep(2, (j) => panel(j ? 168 + span / 2 : 136, 73, 32 - span / 2, 14, 'ochre')) +
          rep(7, (j) =>
            ball(168 + ((j % 3) - 1) * (span / 2 - 2), 62 + 8 * j, 4, j % 3 === 0 ? steel : copper)
          ) +
          t(215, 157, ['窄闸', '中闸', '宽闸'][a], edge, 13) +
          arrow(215, 94, 243, 94, teal) +
          t(292, 59, '每轮入选率', edge, 13) +
          mark(261, 85, '铜 ' + labels[0], copper) +
          mark(261, 112, '杂质 ' + labels[1], steel) +
          p(conduit, steel[1], 9) +
          p(conduit, b ? copper[3] : steel[3], b ? 2 + 2 * b : 4) +
          (b ? g(53, 119, f('M-7 3L0-6L7 3Z', ink)) : r(43, 132, 20, 5, brick)) +
          t(119, 188, '再选　铜 ' + scalar(d.back) + ' kg　杂质 ' + scalar(d.other) + ' kg', edge, 13) +
          t(293, 177, '只再选一次', edge, 13) +
          t(51, 224, '铜', edge) +
          pile(95, 210, 3.55, d.metal, 0) +
          t(308, 224, scalar(d.metal) + ' kg', brick) +
          t(51, 253, '杂质', edge) +
          pile(95, 239, 3.55, 0, d.waste) +
          t(308, 253, scalar(d.waste) + ' kg', edge) +
          (done
            ? band(284, '铜回收率 ' + pct(d.rate) + '，产品纯度约 ' + pct(d.purity), true)
            : note('两轮产品合计，每条灰底代表 50 kg', 284)),
        301
      )
    }
    function twin(done) {
      return plate(
        '两批原料各含铜 20 千克。甲产品重 20 千克，乙重 24 千克，两者均含铜 18 千克。' +
          (done ? '两批的铜回收率相同。' : ''),
        band(25, '每批原料中原有铜 20 kg') +
          rep(2, (j) => {
            const y = 58 + 58 * j,
              imp = j === 0 ? 2 : 6
            return (
              t(32, y + 18, j ? '乙' : '甲', edge) +
              r(59, y, 153, 27, copper[3]) +
              r(212, y, imp * 8.5, 27, steel[2]) +
              t(136, y + 19, '铜 18 kg', ink) +
              t(305, y + 18, j ? '24 kg' : '20 kg', edge)
            )
          }) +
          note('橙色为铜，深灰色为产品中的杂质', 177) +
          (done ? band(211, '两批的铜回收率均为 18 ÷ 20 = 90%', true) : ''),
        228
      )
    }
    function stream(i, done) {
      if (!i)
        return plate(
          '新料含铜 45 千克。装置内有 8 千克铜回到前段，产品含铜 40 千克，另有铜随废物流出。当批无库存变化。' +
            (done ? '本批损失 5 千克铜。' : ''),
          band(23, '只记铜元素，无库存变化') +
            p('M86 44V172H267V44Z', teal, 1.7, 'none', '5 4') +
            t(173, 66, '工厂边界', edge) +
            panel(108, 86, 47, 43, steel) +
            panel(208, 86, 40, 43, steel) +
            arrow(155, 106, 205, 106, teal) +
            p('M228 129V151H131', brick, 2) +
            arrow(131, 151, 131, 130, brick) +
            t(181, 144, '8 kg', brick) +
            arrow(22, 106, 104, 106, teal) +
            t(43, 88, '45 kg', edge) +
            arrow(252, 106, 335, 106, teal) +
            t(308, 88, '40 kg', edge) +
            arrow(241, 135, 309, 184, gray) +
            t(306, 205, done ? '5 kg' : '？', edge) +
            t(138, 211, '橙线为厂内回流', edge),
          230
        )
      return plate(
        '一条生产线把铜线与绝缘层颗粒分开，另一条把黑色氧化铜转化成金属铜。' +
          (done ? '第二条生产线有氧化还原反应。' : ''),
        band(25, '都能得到含铜产品') +
          cableRoll(54, 77, 0.86) +
          t(150, 64, '机械分选', edge) +
          arrow(103, 80, 199, 80, teal) +
          rep(3, (j) => ball(235 + 16 * j, 72 + (j % 2) * 8, 8, copper)) +
          rep(2, (j) => ball(303 + 16 * j, 75 + j * 4, 8, steel)) +
          rep(4, (j) => ball(30 + 17 * j, 149 + (j % 2) * 8, 10, graphite)) +
          t(150, 138, '还原', edge) +
          arrow(103, 154, 199, 154, teal) +
          rep(4, (j) => ball(229 + 17 * j, 149 + (j % 2) * 8, 10, copper)) +
          t(52, 188, 'CuO', edge) +
          t(254, 188, 'Cu', brick) +
          (done ? band(221, '铜元素由 +2 价变为 0 价', true) : ''),
        237
      )
    }
    function extract(i, done) {
      const k = i + Number(done),
        phase = ['矿石', 'Fe₃O₄', '原矿中的铁', '回收的铁', '粗产品']
      const amount = [250, 145, 105, 63, 70]
      return plate(
        '250 千克矿石含四氧化三铁 58%。取铁和氧的相对原子质量为 56、16。两步铁回收率分别为 80% 和 75%。产品含铁 90%。' +
          rep(k, (j) => phase[j + 1] + amount[j + 1] + '千克。'),
        band(23, '先只跟踪铁，再求产品总质量') +
          rep(5, (j) => {
            const y = 46 + 36 * j
            return (
              t(61, y + 17, phase[j], edge) +
              (j <= k
                ? r(126, y, amount[j] * 0.61, 25, [line, steel[3], peach, copper[3], copper[3]][j]) +
                  (j === 4 ? r(126 + 63 * 0.61, y, 7 * 0.61, 25, steel[2]) : '') +
                  t(311, y + 17, amount[j] + ' kg', ink)
                : j === k + 1
                  ? row(168, y + 18, 80, '？', pine, fog)
                  : '')
            )
          }) +
          note(
            [
              '原料含 Fe₃O₄ 58%',
              'Fe₃O₄ 中铁、氧原子数比为 3∶4',
              '两步分别回收本步铁的 80% 和 75%',
              '产品中铁占 90%',
              '粗产品中另有 7 kg 非铁成分',
            ][k],
            245
          ),
        261
      )
    }
    function inverse(i, done) {
      const k = i + Number(done)
      return plate(
        '含锌 25% 的原料先分选再冶炼。每两百千克原料制得含锌 75% 的产品 32 千克，分选时 80% 的锌进入下一步。' +
          (k ? '产品中锌为 24 千克。' : '') +
          (k >= 2 ? '分选后有 40 千克锌。' : '') +
          (k === 3 ? '第二步锌回收率 60%。' : ''),
        band(25, '按一批 200 kg 原料核算') +
          t(57, 66, '原料', edge) +
          t(179, 66, '分选料', edge) +
          t(300, 66, '产品', edge) +
          rep(3, (j) => {
            const w = 90,
              x = 12 + 122 * j
            return (
              chip(x, 85, w, 38, ice) +
              t(x + w / 2, 109, ['锌占 25%', '只记锌', '32 kg'][j], edge) +
              (j < 2 ? arrow(x + w + 4, 104, x + w + 29, 104, teal) : '')
            )
          }) +
          t(118, 153, '保留 80% 的锌', edge) +
          t(287, 153, '锌占 75%', edge) +
          (k ? row(300, 191, 98, '锌 24 kg', pine, fog) : '') +
          (k >= 2 ? row(57, 191, 98, '锌 50 kg', pine, fog) + row(179, 191, 98, '锌 40 kg', pine, fog) : '') +
          (k === 3 ? band(227, '第二步回收率　24 ÷ 40 = 60%', true) : ''),
        244
      )
    }
    islandMissions['C08-2'] = {
      title: '断缆分选场',
      crew: 'cell',
      brief: '调节分选闸和再选比例，同时满足回收率与纯度',
      intro:
        '换下的旧电缆已破碎。绕线车间既要多收铜，又限制杂质。用一批碎料试车，比较放宽分选闸与再选尾料的不同代价。',
      observe: scene(
        '重一些的产品回收得更多吗',
        '两批来料各含铜 20 kg。图中标出两批粗产品的总质量和其中铜的质量。比较从原料转入产品的铜所占比例。',
        (_, done) => twin(done),
        choice(
          '哪一批的铜回收率更高？',
          ['两批相同', '甲更高，因为杂质少', '乙更高，因为产品更重'],
          [
            '两批回收的铜质量相同，原有铜质量也相同。',
            '较少的杂质能提高产品纯度。',
            '乙多出来的质量来自杂质。',
          ],
          ['只沿着图中的铜追踪。', '回收率的分母是原料中铜的质量。'],
          '两批都从 20 kg 铜中得到 18 kg 铜。产品纯度分别为 90% 和 75%，回收率却都为 90%。'
        )
      ),
      operate: bench(
        '用同一闸位再选一次',
        '每轮都有一部分铜和杂质各自进入产品，比例见试车仪表。第一轮没入选的混合物叫尾料，可按相同比例取回其中的铜和杂质，只再选一次。两轮产品合并。',
        {
          goal: '来料含铜和其他成分各 50 kg。铜回收率至少 90%，产品中铜的质量分数至少 92%。',
          controls: [
            knob('分选闸开度', ['窄', '中', '宽'], 2),
            knob('第一轮尾料再选比例', ['0%', '50%', '100%']),
          ],
          picture: sortingLine,
          meters: (v) => {
            const d = mill(v),
              kg = (m) => scalar(m) + ' kg'
            return [
              ['首轮收得铜', kg(d.first)],
              ['再选收得铜', kg(d.added)],
              ['合计杂质', kg(d.waste)],
              ['合计产品', kg(d.total)],
            ]
          },
          check: (v) => {
            const d = mill(v)
            if (d.rate < 0.9)
              return d.u === 0.6
                ? '窄闸时两轮合并，铜的质量够原有铜的九成吗？试试改变开度。'
                : '产品中的铜还不够。固定开度，看看提高尾料再选比例能补回多少铜。'
            if (d.purity < 0.92)
              return '铜收够了，产品里的杂质也多了。以产品总质量为分母检查纯度，再比较其他闸位。'
            return true
          },
          hints: [
            '先用 50 kg 铜求最低回收质量。产品中混入的杂质不计入铜的回收量。',
            '算纯度时却要把杂质算入分母。宽闸的两种成分入选率都较高。',
            '若某一闸位的首轮纯度够高但铜不够，试着增加尾料再选比例，再核算两轮合计的纯度。',
          ],
          pass: '中闸首轮得铜 40 kg，余下 10 kg 全部再选，又得 8 kg。铜回收率 96%，合并产品质量 51.92 kg，纯度约 92.45%。',
          submit: '抽检合并产品',
        }
      ),
      discover: scene(
        '圈出边界，再看变化',
        '铜可以在同一工厂内反复经过某台设备，也可以在不同化合物中转移。先辨认边界和反应前后的物质。',
        stream,
        numeric(
          '甲厂本批新料含铜 45 kg，厂内回流 8 kg 铜，产品含铜 40 kg。无库存变化，其他铜都随废物流出。废物中有多少千克铜？',
          5,
          'kg',
          '回流是工厂内部的转移。从整个工厂外部看，本批新来多少铜？',
          ['画出工厂边界，找出穿过边界的物流。', '只有新料中的铜可供产品和损失两项分配。'],
          raw`按全厂守恒，损失为 $45-40=5$ kg。回流同时是上一步的流出和下一步的流入，两项抵消。`
        ),
        choice(
          '机械分选铜与绝缘层碎片、把氧化铜还原为金属铜，哪条路线必有铜元素化合价的变化？',
          ['把氧化铜还原为铜', '机械分选', '两者都没有'],
          [
            '氧化铜中铜为正二价，金属铜中为零价。',
            '碎片位置改变不要求价态改变。',
            '元素守恒并不限制化合价保持不变。',
          ],
          ['逐项找出目标物中的铜元素。', '金属单质里元素的化合价为零。'],
          '机械分选主要利用物理性质差异。由氧化物制金属涉及还原，能否用普通还原剂还要考虑金属活泼性与反应条件。'
        )
      ),
      derive: scene(
        '选定一种元素，逐级追踪',
        '250 kg 矿石中四氧化三铁的质量分数为 58%，其余不含铁。从选矿到冶炼有两步损失。',
        extract,
        numeric(
          '矿石中有多少千克四氧化三铁？',
          145,
          'kg',
          '质量分数乘它所对应的混合物质量。',
          ['先只把含铁矿物与其他成分分开。', '矿石为 250 kg，四氧化三铁占 58%。'],
          raw`$250\times58\%=145$ kg。这是矿物的质量，其中还有氧。`
        ),
        numeric(
          raw`取 $\ce{Fe}$、$\ce{O}$ 的相对原子质量为 56、16。矿石里共有多少千克铁元素？`,
          105,
          'kg',
          '一个化学式单位有三个铁原子、四个氧原子。求铁的质量分数时，分子只计铁的质量。',
          ['先把铁和氧的相对质量分别加总。', '用铁的相对质量之和除以整个化学式的相对质量，再乘矿物的质量。'],
          raw`$145\times\dfrac{3\times56}{3\times56+4\times16}=105$ kg。`
        ),
        numeric(
          '选矿回收原来铁的 80%，冶炼再回收选矿所得铁的 75%。最终收得多少千克铁元素？',
          63,
          'kg',
          '后一个百分数的分母是选矿后的铁，不能与前一个百分数相加。',
          ['先求进入冶炼的铁。', '第二步只作用于第一步保留的铁。'],
          raw`$105\times80\%\times75\%=63$ kg，总回收率为 60%。`
        ),
        numeric(
          '若粗产品中铁的质量分数为 90%，则能取得多少千克粗产品？',
          70,
          'kg',
          '已知产品中的铁，要求包括其他成分的产品总质量。',
          ['粗产品的质量应比其中铁的质量大。', '设总质量为 $m$，其 90% 是已回收的铁。'],
          raw`$m=63/90\%=70$ kg。产品的纯度和铁的总回收率分别以产品质量和原有铁质量为分母。`
        )
      ),
      guide: scene(
        '从出厂清单反推第二步指标',
        '每批 200 kg 原料含锌 25%，分选后有 80% 的锌进入冶炼。冶炼得到产品 32 kg，其中锌占 75%。锌只来自该批原料。',
        inverse,
        numeric(
          '产品中含锌多少千克？',
          24,
          'kg',
          '先从产品质量中扣掉杂质。',
          ['产品共 32 kg。', '使用题给产品纯度。'],
          raw`$32\times75\%=24$ kg。`
        ),
        numeric(
          '进入冶炼的锌有多少千克？',
          40,
          'kg',
          '先把原料质量换成锌的质量，再扣除分选时损失的锌。',
          ['原料质量与锌的质量不同。', '分选保留原有锌的 80%。'],
          raw`$200\times25\%\times80\%=40$ kg。这是第二步要使用的基数。`
        ),
        numeric(
          '只算冶炼这一步，锌回收率为百分之几？',
          60,
          '%',
          '分母是进入冶炼的锌，分子是出现在产品中的锌。',
          ['先把这一步的进料与出料都换算成锌。', '不用整批原料的质量，也不用原矿中全部锌的质量。'],
          raw`$24/40=60\%$。若改用全厂边界，总回收率是 $24/50=48\%$。`
        )
      ),
    }
  }

  // C08 · These are closed simulation records, not discharge guidance.
  {
    const origin = [
        [2, 0],
        [1.5, 6],
        [1, 18],
      ],
      separator = [
        [0, 0],
        [0.5, 14],
        [0.75, 38],
      ]
    function record([a, b, c]) {
      const [load, e1] = origin[a],
        [fraction, e2] = separator[b]
      const saved = load * fraction,
        lost = load - saved,
        volume = c ? 8 : 4,
        power = e1 + e2
      return { load, saved, lost, volume, power, input: 250 * load, output: (lost * 1000) / volume }
    }
    function dyeVat(x, y, volume, concentration, w = 100) {
      const intensity = concentration / 500
      const col = [226 - 178 * intensity, 247 - 170 * intensity, 248 - 91 * intensity]
        .map((v) => Math.round(v).toString(16).padStart(2, '0'))
        .join('')
      return vessel(
        x,
        y,
        w,
        108,
        volume * 0.11,
        '#' + col,
        rep(8, (j) =>
          r(w - (j % 4 === 3 ? 18 : 11), 107.3 - (j + 1) * 11.88, j % 4 === 3 ? 14 : 7, 1.4, steel[1])
        ),
        false
      )
    }
    function review(v, done) {
      const d = record(v),
        filter = v[1] > 0
      return plate(
        `每批生产 2 吨合格产品，4 立方米废水含染料 ${d.load} 千克，回收 ${scalar(d.saved, 3)} 千克。出口水量 ${d.volume} 立方米，染料浓度 ${scalar(d.output, 3)} 毫克每升，新增耗电 ${d.power} 千瓦时。` +
          (done ? '每吨产品排放染料 0.375 千克、废水 2 立方米，增加耗电 10 千瓦时。' : ''),
        band(23, '试验记录　每批生产 2 t 合格产品') +
          t(63, 57, '进入废水', edge) +
          t(293, 57, '出水浓度', edge) +
          t(63, 81, d.load + ' kg', blue, 15) +
          t(293, 81, scalar(d.output, 3) + ' mg/L', blue, 14) +
          dyeVat(64, 202, 4, d.input, 98) +
          dyeVat(294, 202, d.volume, d.output, 98) +
          panel(112, 142, 132, 14, steel) +
          r(113, 147, 126, 4, sea) +
          panel(145, 114, 66, 69, steel) +
          chip(150, 120, 56, 56, ice) +
          (filter
            ? rep(v[1] === 1 ? 2 : 3, (j) => panel(158 + j * 15 + (v[1] === 1 ? 6 : 0), 126, 11, 43, 'azure'))
            : arrow(157, 149, 200, 149, teal)) +
          t(178, 105, filter ? '回收' : '旁通', edge, 13) +
          (v[2] ? p('M221 96V136', steel[1], 7) + arrow(221, 98, 221, 142, sea, 3) : '') +
          (v[2] ? t(180, 78, '补水', blue, 13) : '') +
          shelf(14, 204, 345, 8, 'slate') +
          t(64, 236, '4 m³', edge) +
          t(294, 236, d.volume + ' m³', edge) +
          t(180, 236, '回收 ' + scalar(d.saved, 3) + ' kg', pine) +
          (done
            ? band(271, '每吨产品排出 0.375 kg 染料', true)
            : note('槽内颜色只示浓淡，用浓度和水量算总量', 271)),
        288
      )
    }
    function splitBatch(done) {
      return plate(
        '甲排水 5 立方米，染料浓度 80 毫克每升。乙排水 9 立方米，浓度 60 毫克每升。产品等量。' +
          (done ? '排出染料分别为 400 克、540 克。' : ''),
        band(24, '两批产品等量，比较排出染料的质量') +
          rep(2, (j) => {
            const x = 91 + j * 178
            return (
              t(x, 58, j ? '乙　9 m³' : '甲　5 m³', edge) +
              vessel(x, 152, 117, 78, j ? 0.81 : 0.45, j ? '#a5c5df' : '#87b0d2', '', false) +
              t(x, 181, j ? '60 mg/L' : '80 mg/L', blue)
            )
          }) +
          (done ? band(212, '甲 400 g　<　乙 540 g', true) : ''),
        230
      )
    }
    function dyeChanges(i, done) {
      if (!i)
        return plate(
          '同一份含染料的模拟废水加入等体积清水，染料没有被分离或分解。' +
            (done ? '浓度减半，排出染料的质量不变。' : ''),
          band(24, '只加清水，染料未反应、未分离') +
            dyeVat(78, 163, 4, 300) +
            arrow(141, 113, 217, 113, teal) +
            dyeVat(283, 163, 8, 150) +
            t(78, 194, '4 m³', edge) +
            t(283, 194, '8 m³', edge) +
            (done ? band(227, '浓度减半，染料总质量不变', true) : ''),
          244
        )
      return plate(
        '同产量下，方案甲在投料处减少损失，乙专在排放前回收。' + (done ? '甲从源头减少废物。' : ''),
        band(26, '同样的合格产品，改进位置不同') +
          rep(2, (j) => {
            const y = 78 + j * 68,
              x = j ? 260 : 98
            return (
              t(32, y + 5, j ? '乙' : '甲', edge) +
              row(98, y + 5, 75, '投料', edge, ice) +
              arrow(142, y, 207, y, teal) +
              row(260, y + 5, 84, '排放前', edge, ice) +
              p(`M${x - 43} ${y - 15}H${x + 43}V${y + 15}H${x - 43}Z`, teal, 2) +
              t(x, y + 39, j ? '分离回收' : '减少损失', pine, 13)
            )
          }) +
          (done ? band(217, '源头预防和末端治理作用在不同位置', true) : ''),
        235
      )
    }
    function atom(i, done) {
      const k = i + Number(done)
      return plate(
        '理想反应中氯化钙与碳酸钠按一比一反应，生成碳酸钙和氯化钠。仅碳酸钙为目标产品。' +
          (k ? '两种反应物各一摩尔，合计 217 克。' : '') +
          (k >= 2 ? '目标产品 100 克，氯化钠 117 克。' : '') +
          (k === 3 ? '将原子利用率和实际产率区分开。' : ''),
        band(24, 'CaCl₂ + Na₂CO₃ → CaCO₃↓ + 2NaCl') +
          r(24, 54, 159.6, 34, ice) +
          r(183.6, 54, 152.4, 34, line) +
          t(104, 77, 'CaCl₂　111 g', edge) +
          t(260, 77, 'Na₂CO₃　106 g', edge) +
          (k ? dim(24, 101, 336, 101, edge) + t(180, 124, '反应物共 217 g', edge) : '') +
          (k >= 2
            ? r(24, 146, 143.78, 34, mint) +
              r(167.78, 146, 168.22, 34, warm) +
              t(96, 168, 'CaCO₃　100 g', pine) +
              t(252, 168, '2NaCl　117 g', brick)
            : t(180, 169, '唯一目标产物为 CaCO₃', edge)) +
          (k === 3 ? band(212, '反应计量关系相同，理论比值不变', true) : note('按方程式的计量数取量', 212)),
        229
      )
    }
    function carbon(i, done) {
      const k = i + Number(done)
      return plate(
        '相同产品。甲每批产 3 吨，直接排出二氧化碳 1800 千克，用电 600 千瓦时。乙每批产 4 吨，直接排出二氧化碳 1600 千克，用电 2400 千瓦时。' +
          (k ? '两批用电间接排放分别为 300、1200 千克。' : '') +
          (k >= 2 ? '甲、乙每吨产品均对应 700 千克二氧化碳。' : '') +
          (k === 3 ? '还需考察其他环境影响。' : ''),
        band(23, '每批的直接排放和外购电量') +
          ledger(20, 43, 320, [
            ['甲　3 t', '1 800 kg　　600 kW·h'],
            ['乙　4 t', '1 600 kg　2 400 kW·h'],
          ]) +
          rep(2, (j) => {
            const y = 132 + j * 37,
              ratio = k >= 2 ? (j ? 4 : 3) : 1,
              scale = k >= 2 ? 0.29 : 0.073
            const left = (j ? 1600 : 1800) / ratio,
              right = (j ? 1200 : 300) / ratio
            return (
              t(43, y + 5, j ? '乙' : '甲', edge) +
              r(67, y - 10, left * scale, 20, steel[2]) +
              (k
                ? r(67 + left * scale, y - 10, right * scale, 20, peach) +
                  t(314, y + 5, k >= 2 ? '700' : j ? '1 200' : '300', k >= 2 ? pine : brick)
                : '')
            )
          }) +
          note(
            k >= 2
              ? '每吨产品合计，单位 kg'
              : k
                ? '灰为直接排放，橙为外购电对应的排放'
                : '灰条表示每批厂内直接排放的二氧化碳',
            208
          ) +
          (k === 3
            ? band(241, '相同的碳排放量不能代替其他指标', true)
            : note(
                k >= 2
                  ? '灰为直接排放，橙为外购电对应的排放'
                  : k
                    ? '右栏为每批外购电对应的排放，单位 kg'
                    : '电力排放因子为 0.50 kg/(kW·h)',
                241
              )),
        259
      )
    }
    islandMissions['C08-3'] = {
      title: '靛湾水质站',
      crew: 'tower',
      brief: '用试验数据筛选同时符合三项内部限额的工艺',
      intro:
        '染布作坊送来几组试车记录。出水颜色淡了，湾里的染料负担一定减轻了吗？把质量、水量和用电量放到同一产量下比较。',
      observe: scene(
        '哪一批排出的染料更少',
        raw`甲、乙生产等量的同一种产品。染料浓度以每升废水中的染料质量表示。$1\ \mathrm{mg/L}=1\ \mathrm{g/m^3}$。`,
        (_, done) => splitBatch(done),
        choice(
          '按排出的染料总质量比较，哪一批更少？',
          ['甲', '乙，浓度低就一定更少', '两批一样多'],
          [
            '甲的排水量小，足以抵消浓度上的差别。',
            '仅按浓度排序，遗漏了水量的不同。',
            '产品等量不代表污染物质量相等。',
          ],
          [
            '读出每批的排水体积。',
            '质量浓度乘相应的体积，得到染料质量。',
            '用每立方米废水含多少克染料来算。',
          ],
          raw`甲为 $80\times5=400\ \mathrm g$，乙为 $60\times9=540\ \mathrm g$。甲的浓度较大，染料总质量却较小。`
        )
      ),
      operate: bench(
        '核算一批试车记录',
        '每批产 2 t 同规格产品。原有废水 4 m³，精确投料可降低进入废水的染料质量。回收机按比例取出染料，水量不变。另有补清水的对照记录。每 1 mg/L 相当于 1 g/m³，各项限额只用于本题。',
        {
          goal: '每吨产品排出染料至多 0.40 kg、废水至多 2.5 m³，新增耗电至多 10 kW·h。三项都要满足。',
          controls: [
            knob('投料方式', ['常规', '精调', '深度精调']),
            knob('回收机取出染料的比例', ['0%', '50%', '75%']),
            knob('回收后补清水', ['不补', '补 4 m³'], 1),
          ],
          picture: review,
          meters: (v) => {
            const d = record(v)
            return [
              ['本批进入废水', d.load + ' kg'],
              ['本批排水', d.volume + ' m³'],
              ['出水浓度', scalar(d.output, 3) + ' mg/L'],
              ['本批新增耗电', d.power + ' kW·h'],
            ]
          },
          check: (v) => {
            const d = record(v)
            if (d.volume / 2 > 2.5) return '补清水能改变浓度。试把出水体积除以本批产量，再对照排水限额。'
            if (d.lost / 2 > 0.4)
              return '把出水浓度乘以水量，得到整批排出的染料质量。可从投料端减少损失，也可提高回收比例。'
            if (d.power / 2 > 10)
              return '染料排放达到了要求。核算每吨产品新增的用电量，尝试组合较温和的设置。'
            return true
          },
          hints: [
            '限额按每吨产品给出。换成每批限额，就要把三项数值分别乘以 2。',
            '每批排出染料不超过 0.80 kg。用进水中染料质量减去回收量，或用出水浓度乘以体积。',
            '若回收过多或过度精调导致耗电超限，试着同时采用两种较为适中的设置。',
          ],
          pass: '精调投料后有 1.50 kg 染料进入废水。回收一半，排出 0.75 kg。每吨产品排出染料 0.375 kg、废水 2 m³，新增耗电 10 kW·h。',
          submit: '核查三项限额',
        }
      ),
      discover: scene(
        '从源头到出口',
        '比较两种模拟记录。只追踪这一种染料，不考虑反应、吸附和其他损失。',
        dyeChanges,
        choice(
          '若仅向一批废水加入等体积清水，再把全部液体排出，染料排出质量如何变化？',
          ['不变', '减半', '加倍'],
          ['染料既未反应也未被分离。', '减半的是质量浓度，体积同时加倍。', '清水中不含这种染料。'],
          ['找出加入的液体中有无染料。', '体积加倍时，原来同样多的染料分布在更大的体积里。'],
          '稀释只改变浓度，未减少这一批的染料负荷，还增加了排水量。评价污染控制时要同时看总量与浓度。'
        ),
        choice(
          '生产同量合格产品，甲改善投料精度，少让染料落入废水，乙在末端回收染料。哪一种直接体现源头预防？',
          ['甲', '只有乙', '两者都只在末端治理'],
          [
            '在废物产生之前就减少损失。',
            '回收有价值，但它处理的是已经进入废水的染料。',
            '应看措施发生在废物产生之前还是之后。',
          ],
          ['看图中改动的位置。', '先确定染料何时成为废水中的成分。'],
          '源头减量和末端治理可以配合使用。评价全部工艺还要考察能耗、回收物去向和其他污染物。'
        )
      ),
      derive: scene(
        '按方程式核算原子利用率',
        raw`按 $\ce{CaCl2 + Na2CO3 -> CaCO3 v + 2NaCl}$ 反应，仅以碳酸钙为目标产物。四种物质的摩尔质量依次为 111、106、100、58.5 $\mathrm{g/mol}$。`,
        atom,
        numeric(
          '按方程式各取 1 mol 氯化钙和碳酸钠，反应物总质量为多少克？',
          217,
          'g',
          '按参与反应的物质统计。没有参与反应的溶剂不写入这个计量比。',
          ['两种反应物的计量数都是 1。', '把两个摩尔质量分别乘以物质的量再相加。'],
          raw`$111+106=217$ g。理论原子利用率的分母是按计量关系算出的所有反应物的总质量。`
        ),
        choice(
          '理论原子利用率应怎样计算？',
          ['100 ÷ 217，约 46.1%', '217 ÷ 217，为 100%', '100 ÷ 111，约 90.1%'],
          [
            '分子只计入碳酸钙，分母包括两种反应物。',
            '把副产物也算入分子，得出的是质量守恒。',
            '分母漏掉了碳酸钠。',
          ],
          ['按计量数投入两种反应物，一共生成多少目标产物？', '分子只算指定产品，分母算全部反应物。'],
          raw`理论原子利用率为 $\dfrac{100}{217}\times100\%\approx46.1\%$。另有 $117$ g 进入氯化钠。`
        ),
        choice(
          '若改进过滤，使操作中的碳酸钙损失减少，反应和目标产物均不变，哪一项可以提高？',
          ['实际取得的目标产品产率', '这个方程式的理论原子利用率', '碳酸钙的摩尔质量'],
          ['可回收更多实际产品。', '原子利用率由指定反应的计量关系决定。', '物质组成没有改变。'],
          ['哪些数据仅凭配平的方程式就能确定？', '过滤损失发生在反应物转化之后。'],
          '不同操作可以有不同的实际产率。理论原子利用率相同，也不代表能源消耗或净排放完全相同。'
        )
      ),
      guide: scene(
        '把购电排放也计进来',
        '甲、乙生产同规格产品。每批产量、厂内直接排出的二氧化碳和外购电量见图。每用 1 kW·h 外购电，另计 0.50 kg 二氧化碳，厂内数据未包含这部分。',
        carbon,
        numeric(
          '乙每批因外购电额外计入多少千克二氧化碳？',
          1200,
          'kg',
          '先算整批外购电对应的排放，不急于折算每吨产品。',
          ['在乙的数据行取用电量。', '用电量乘电力排放因子。'],
          raw`乙每批 $2400\times0.50=1200$ kg。甲每批 $600\times0.50=300$ kg。`
        ),
        choice(
          '两类排放合并后，哪种工艺每吨产品对应的二氧化碳更少？',
          ['相同，都是 700 kg', '乙更少，它厂内直接排放更少', '甲更少，它每批合计排放更少'],
          [
            '按相同产量折算后相等。',
            '需把乙更多的外购电对应的排放计入。',
            '每批产量不同，不能直接用整批总量排序。',
          ],
          ['两类排放每批分别相加。', '甲除以 3，乙除以 4。'],
          raw`甲每吨对应 $(1800+300)/3=700$ kg，乙每吨对应 $(1600+1200)/4=700$ kg。`
        ),
        choice(
          '若要继续评价这两种工艺的环境影响，以下哪项证据最有帮助？',
          ['每吨产品的有害废物种类、质量和处置去向', '哪一家的车间面积更大', '只看哪一家每批产品更重'],
          ['补上当前边界未覆盖的环境影响。', '面积本身无法给出污染负荷。', '各批产量已经用于归一化。'],
          ['目前比较的只是特定范围内的二氧化碳。', '其他环境影响也要放到同一产量下考察。'],
          '可继续调查有毒物质的去向、单位产品用水量、原料来源等。边界和数据有限时，应把结论限定到已比较的具体指标。'
        )
      ),
    }
  }

  // C09 · A relative enthalpy axis is common to every stationary point on
  // one drawing. Adjacent horizontal tangents make the extrema unambiguous.
  function thermogram(
    values,
    { labels = [], mark = null, ghost = null, base = 153, scale = 0.9, level = true, show = true } = {}
  ) {
    const X = values.length === 3 ? [76, 177, 288] : [68, 123, 184, 244, 299]
    const Y = (h) => base - h * scale
    const draw = (v, c, thin = false) => {
      let d = `M50 ${Y(v[0])}H${X[0]}`
      for (let j = 1; j < v.length; j++) {
        const h1 = Y(v[j - 1]),
          h2 = Y(v[j]),
          dx = (X[j] - X[j - 1]) * 0.44
        d += `C${X[j - 1] + dx} ${h1} ${X[j] - dx} ${h2} ${X[j]} ${h2}`
      }
      return p(d + 'H316', c, thin ? 1.8 : 2.8, 'none', thin ? '4 4' : 'none')
    }
    let out =
      arrow(43, 231, 43, 29, ink, 1.6, 6) +
      arrow(43, 231, 337, 231, ink, 1.6, 6) +
      t(9, 18, level ? '相对焓 / (kJ/mol)' : '相对焓', edge, 13, 'start') +
      t(330, 252, '反应进程', edge, 13, 'end')
    if (level) {
      for (let tick = -120; tick <= 160; tick += 40) {
        const y = Y(tick)
        if (y < 37 || y > 224) continue
        out +=
          t(31, y + 5, String(tick), gray, 13, 'end') +
          l(39, y, 47, y, ink, 1.3) +
          (tick === 0 ? dash(47, y, 318, y, '#87a6a5', 1.4) : l(47, y, 318, y, line, 1))
      }
    }
    if (ghost) out += draw(ghost, gray, true)
    out += draw(values, teal)
    if (mark) {
      const [u, v, x = 328, c = brick] = mark,
        y = Y(values[u]),
        z = Y(values[v])
      out +=
        dash(X[u], y, x, y, c, 1.35) +
        dash(X[v], z, x, z, c, 1.35) +
        arrow(x, y, x, z, c, 2.5, 8) +
        r(x - 5, y - 1, 10, 2, c)
    }
    return (
      out +
      spread(values, (h, j) => {
        const x = X[j],
          y = Y(h),
          at = y + (j % 2 ? -10 : 20)
        const text = labels[j] ?? (show ? String(h) : '')
        return dot(x, y, 4, j % 2 ? brick : teal) + (text ? label(x, at, text, j % 2 ? brick : pine, 14) : '')
      })
    )
  }
  {
    const catalysts = [
      [
        [118, 0],
        [88, 2],
        [60, 4],
      ],
      [
        [66, 0],
        [30, 3],
        [48, 1],
      ],
    ]
    function conditions([a, b, c]) {
      const [top, c1] = catalysts[0][a],
        [next, c2] = catalysts[1][b]
      const start = [20, -20, -60][c]
      return { top, next, one: top - 20, two: next + 20, cost: c1 + c2, shown: next - start }
    }
    function calibrate(v, done) {
      const d = conditions(v),
        which = ['A', 'I', 'B'][v[2]]
      return plate(
        `从左至右五个相对焓依次是 20、${d.top}、负20、${d.next}、负60，单位为千焦每摩尔。读针从 ${which} 量到第二峰，读数 ${d.shown}。` +
          (done ? `两段正向能垒分别是 ${d.one} 和 ${d.two} 千焦每摩尔。` : ''),
        thermogram([20, d.top, -20, d.next, -60], {
          mark: [v[2] * 2, 3],
          labels: ['A 20', String(d.top), 'I −20', String(d.next), 'B −60'],
        }) +
          t(216, 21, '从 ' + which + ' 量到第二峰', brick, 13) +
          rep(2, (j) => {
            const x = 12 + 173 * j
            return (
              t(x + 21, 277, j ? '二段' : '一段', edge, 13) +
              counter(x + 46, 264, catalysts[j][v[j]][1], 4, j ? 'azure' : 'ochre', 19) +
              t(x + 144, 277, catalysts[j][v[j]][1] + ' kg', edge, 13)
            )
          }) +
          (done
            ? band(304, '两段能垒各 68 kJ/mol，总焓变 −80 kJ/mol', true)
            : note('红箭头跟随游标，未必从正确的起点量起', 304)),
        319
      )
    }
    function predict(done) {
      return plate(
        '反应物 A 的相对焓高于产物 B，两条反应路径的起点和终点相同，虚线的峰顶较高。' +
          (done ? '热效应由初态和终态决定。' : ''),
        thermogram([10, 65, -35], {
          ghost: [10, 110, -35],
          level: false,
          labels: ['A', '', 'B'],
          mark: done ? [0, 2] : null,
        }) + note(done ? '红色落差相同，焓变相同' : '实线与虚线表示两条候选路径', 278, done ? pine : edge),
        295
      )
    }
    function topTwo(i, done) {
      if (!i)
        return plate(
          'A 为 20，第一峰为 90，I 为负 20，第二峰为 65，B 为负 45。' +
            (done ? '第一段正向能垒为 70，第二段为 85。' : ''),
          thermogram([20, 90, -20, 65, -45], {
            labels: ['A 20', '90', 'I −20', '65', 'B −45'],
            mark: done ? [2, 3] : null,
          }) +
            (done
              ? band(276, '第二峰较低，但第二步的正向能垒较高', true)
              : note('比较两个峰和各自的出发态', 276)),
          292
        )
      return plate(
        '同一条单峰路径，A 的焓为 5，峰顶 95，B 的焓为负 40。读图方向改为从 B 到 A。' +
          (done ? '逆向能垒 135。' : ''),
        thermogram([5, 95, -40], { labels: ['A 5', '95', 'B −40'], mark: done ? [2, 1] : null }) +
          arrow(265, 31, 120, 31, blue) +
          (done
            ? band(277, '从 B 出发，能垒为 95 − (−40) = 135', true)
            : note('蓝箭头表示当前反应方向', 277)),
        294
      )
    }
    function identity(i, done) {
      const mark = done
        ? [
            [0, 1],
            [2, 1],
            [0, 2],
          ][i]
        : null
      return plate(
        '单峰反应，反应物 A 的相对焓为负 10，峰顶相对焓为 76，产物 B 的相对焓为 25。' +
          (done ? ['正向能垒 86。', '逆向能垒 51。', '正反应焓变为正 35。'][i] : ''),
        thermogram([-10, 76, 25], { labels: ['A −10', '76', 'B 25'], mark }) +
          (done
            ? band(277, ['正向　76 − (−10) = 86', '逆向　76 − 25 = 51', '正向能垒 − 逆向能垒 = 35'][i], true)
            : note(['从 A 到过渡态', '从 B 到同一过渡态', '抵消峰顶，留下两个平台的高度差'][i], 277)),
        294
      )
    }
    function bondAudit(i, done) {
      const k = i + Number(done)
      function rowAtoms(y, after) {
        const c = after ? pine : brick
        const limb = (v, e, selected) => l(v, y, e, y, selected ? c : edge, selected ? 4 : 2)
        return (
          t(26, y + 5, after ? '后' : '前', edge) +
          t(113, y + 5, 'C', ink, 16) +
          rep(3, (j) => {
            const x = j === 1 ? 69 : 113,
              h = y + [-33, 0, 33][j]
            return (
              t(x, h + 5, 'H', ink, 15) +
              (j === 1
                ? l(78, y, 104, y, edge, 2)
                : l(113, h < y ? h + 9 : y + 9, 113, h < y ? y - 9 : h - 9, edge, 2))
            )
          }) +
          limb(123, 153, k >= 1) +
          t(165, y + 5, after ? 'H' : 'Br', ink, 15) +
          t(211, y + 5, '+', edge, 17) +
          t(255, y + 5, 'H', ink, 15) +
          limb(265, 295, k >= 1) +
          t(309, y + 5, after ? 'Br' : 'H', ink, 15)
        )
      }
      return plate(
        '气相反应，溴甲烷与氢气生成甲烷和溴化氢。上下两行分别为反应物和产物，只表示连接方式。' +
          (k ? '两侧各有三条相同类型的碳氢键可抵消。' : '') +
          (k >= 2 ? '需断键 711 千焦。' : '') +
          (k >= 3 ? '每摩尔反应焓变约为负 74 千焦。' : '') +
          (k === 4 ? '反应 2.5 摩尔放热约 185 千焦。' : ''),
        rowAtoms(60, false) +
          dash(22, 112, 335, 112, gray) +
          rowAtoms(163, true) +
          note('只示连接，键能单位为 kJ/mol', 232) +
          t(180, 257, 'C—Br 275　H—H 436　C—H 415　H—Br 370', edge, 13) +
          (k
            ? band(
                285,
                [
                  '',
                  '红色计入断键，绿色计入成键',
                  '按方程式断键吸收 711 kJ',
                  '每摩尔反应放热约 74 kJ',
                  '2.5 mol × 74 kJ/mol = 185 kJ',
                ][k],
                true
              )
            : ''),
        302
      )
    }
    islandMissions['C09-1'] = {
      title: '双峰热控舱',
      crew: 'tower',
      brief: '配好两段催化床，校准测量第二段能垒的游标',
      intro:
        '供热站换上两段式反应器。检修员把第二个峰的高度直接抄进了记录。请重读曲线，挑出两步都符合要求的组合。',
      observe: scene(
        '峰顶降低会少放热吗',
        '从 A 到 B 有两条路径。温度、压强和物质的状态都已规定，两条路径的始态、终态分别相同。',
        (_, done) => predict(done),
        choice(
          '实线的峰较低，沿实线发生同样多的反应，放热量会怎样变化？',
          ['相同', '减少，因为峰变低', '增加，因为更容易越过峰顶'],
          ['两端的焓差没有改变。', '峰顶高度会影响能垒，放热看两端。', '改变反应路径并没有改变始末态。'],
          ['找到两条曲线各自的起点和终点。', '比较反应前后相同物质的焓，不把过渡态当作生成物。'],
          '恒压且只做体积功时，反应热等于焓变。B 的焓低，两条路径都放热，放出的热量相同。'
        )
      ),
      operate: bench(
        '让每一步的正向能垒都达标',
        '给出同温下各填料的模拟测试曲线。A 为反应物，I 为中间体，B 为产物。各段填料只改变本段峰顶。按图把峰顶与本步出发态的焓差作为能垒。',
        {
          goal: '两步正向能垒都不超过 70 kJ/mol，填料合计不超过 4 kg。让红箭头准确量出第二步的正向能垒。',
          controls: [
            knob('第一段填料', ['不加', '甲 2 kg', '乙 4 kg']),
            knob('第二段填料', ['不加', '丙 3 kg', '丁 1 kg']),
            knob('第二峰的读数起点', ['平台 A', '平台 I', '平台 B']),
          ],
          picture: calibrate,
          meters: (v) => {
            const d = conditions(v)
            return [
              ['两个峰顶的相对焓', d.top + '、' + d.next + ' kJ/mol'],
              ['红箭头读数', d.shown + ' kJ/mol'],
              ['填料合计', d.cost + ' kg'],
            ]
          },
          check: (v) => {
            const d = conditions(v)
            if (v[2] !== 1)
              return v[2] === 2
                ? '从 B 量回第二个峰，是哪个方向的能垒？'
                : '到达第一峰以后还会落入一个低谷。第二步从哪个状态出发？'
            if (d.cost > 4) return '先核对两个填料的总质量。试试保留能垒达标且填料较少的一档。'
            if (d.one > 70) return '第一步从 A 的高度 20 量起。第一峰需要降到什么范围？'
            if (d.two > 70) return '中间体的相对焓为负数。计算第二段上升量时，别把纵轴零点当作出发态。'
            return true
          },
          hints: [
            '沿曲线从 A 走向 B。每一步都从前一个稳定状态量到紧接着的峰顶。',
            '第一段从 20 量起，第二段从 −20 量起。分别加上允许上升的 70。',
            '一个峰即使更低，起点更低时上升量也可能更大。两段达标后再核对总用量。',
          ],
          pass: '第一步从 A 到第一峰，88 − 20 = 68。第二步从 I 到第二峰，48 − (−20) = 68。两步能垒均为 68 kJ/mol，填料共 3 kg。',
          submit: '校验双峰记录',
        }
      ),
      discover: scene(
        '高峰和高能垒是同一回事吗',
        '比较另外两份读图记录。各图的纵轴均为相对焓。',
        topTwo,
        choice(
          '第一张记录由 A 到 B。哪一步的正向能垒较高？',
          ['第二步，从 I 到第二峰', '第一步，它的峰顶比第二峰高', '两步相同，都是从 A 到 B'],
          ['第二步起点更低，所需上升量反而更大。', '峰顶高度要与各自的出发态相减。', '每步都有自己的起点。'],
          ['先分别找到两个稳定的出发态。', '第一步的起点为 20，第二步的起点为 −20。'],
          raw`两步正向能垒分别为 $90-20=70$、$65-(-20)=85$，单位均为 $\mathrm{kJ/mol}$。比较峰顶高度不能替代计算能垒。`
        ),
        numeric(
          '第二张记录按蓝箭头从 B 走向 A。逆反应能垒为多少千焦每摩尔？',
          135,
          'kJ/mol',
          '逆向反应从 B 出发，终点 A 的焓不作为这一步的起点。',
          ['从图上读出 B 的相对焓。', '峰顶减去 B 的焓，注意括号里的负号。'],
          raw`$95-(-40)=135\ \mathrm{kJ/mol}$。同一条路径的两个方向共用一个峰顶。`
        )
      ),
      derive: scene(
        '同一个峰顶为什么能消去',
        '有一条单峰路径。设峰顶相对焓为 $H^*$，各平台的值分别为 $H_A$ 和 $H_B$。',
        identity,
        numeric(
          '先从 A 向右，量出正反应能垒。数值为多少？',
          86,
          'kJ/mol',
          '能垒对应沿反应方向上升的焓差。',
          ['A 的相对焓在零点之下。', '用峰顶的 76 减去 A 的读数。'],
          raw`$E_\text{正}=H^*-H_A=76-(-10)=86\ \mathrm{kJ/mol}$。`
        ),
        numeric(
          '再从 B 向左，逆反应能垒为多少？',
          51,
          'kJ/mol',
          '换起点后仍用同一个峰顶。',
          ['B 的相对焓是 25。', '从峰顶的读数中减去 B 的读数。'],
          raw`$E_\text{逆}=H^*-H_B=76-25=51\ \mathrm{kJ/mol}$。`
        ),
        choice(
          '如何用这两个能垒得到从 A 到 B 的焓变？',
          [
            '正向减逆向，结果为 +35 kJ/mol',
            '逆向减正向，结果为 −35 kJ/mol',
            '两个能垒相加，结果为 +137 kJ/mol',
          ],
          ['相减后只剩终态焓减始态焓。', '这算成了从 B 到 A 的焓变。', '相加时峰顶的值没有消掉。'],
          ['正反应焓变是 B 的焓减 A 的焓。', '展开两个能垒的表达式，想办法抵消公共的峰顶。'],
          raw`$(H^*-H_A)-(H^*-H_B)=H_B-H_A=\Delta H$。这里结果为正，正反应吸热。这一抵消要用同一峰顶。`
        )
      ),
      guide: scene(
        '改读气相反应的键能表',
        raw`在给定条件下，用题给平均键能估算 $\ce{CH3Br(g) + H2(g) -> CH4(g) + HBr(g)}$ 的焓变。只作热化学估算，不表示基元反应历程。`,
        bondAudit,
        choice(
          '按平均键能相加时，反应物和生成物两侧可先抵消哪些项？',
          ['三份碳氢键的键能', '四份碳氢键的键能', '氢氢键与氢溴键的键能'],
          ['反应前有三条碳氢键，反应后有四条。', '生成物比反应物多一条碳氢键。', '这两类键的键能不同。'],
          ['分别数溴甲烷和甲烷中的碳氢键。', '只抵消种类和数量都能配对的键能项。'],
          '这是代数抵消。净计量上，断一份碳溴键和一份氢氢键，形成一份碳氢键和一份氢溴键。'
        ),
        numeric(
          '抵消后，按方程式取量，断键吸收多少千焦？',
          711,
          'kJ',
          '只相加反应物侧还没抵消的两类键。',
          ['在表中找到碳溴键和氢氢键。', '两种键各计 1 mol。'],
          raw`$275+436=711\ \mathrm{kJ}$。`
        ),
        numeric(
          '该方程式的反应焓变估算值为多少千焦每摩尔？',
          -74,
          'kJ/mol',
          '断键吸收取正，成键释放要扣除。注意结果的正负号。',
          ['成键一侧留下碳氢键与氢溴键。', '用断键吸收的热量减去成键释放的热量。'],
          raw`$\Delta H\approx711-(415+370)=-74\ \mathrm{kJ/mol}$。平均键能法得到的是估算值。`
        ),
        numeric(
          '若有 2.5 mol 溴甲烷按该式完全转化，约放出多少千焦热量？',
          185,
          'kJ',
          '题问放出热量的大小。先按溴甲烷的物质的量换算，再检查符号。',
          ['该式每反应 1 mol 溴甲烷放热约 74 kJ。', '放热量的大小用正值。'],
          raw`$Q_\text{放}\approx2.5\times74=185\ \mathrm{kJ}$。相应的体系焓变为负。`
        )
      ),
    }
  }

  {
    // Net coefficients are signed amounts. Liquid water and water vapor
    // have distinct columns. The operands are rounded data for one exercise.
    const names = ['C₂H₄', 'H₂', 'C₂H₆', 'O₂', 'CO₂', 'H₂O(l)', 'H₂O(g)']
    const changes = [
      [-1, 0, 0, -3, 2, 2, 0],
      [0, -1, 0, -0.5, 0, 0, 1],
      [0, 0, -2, -7, 4, 6, 0],
      [0, 0, 0, 0, 0, -1, 1],
    ]
    const reactions = [
      ['① C₂H₄ + 3O₂ → 2CO₂ + 2H₂O(l)', -1411],
      ['② H₂ + ½O₂ → H₂O(g)', -242],
      ['③ 2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O(l)', -3121],
      ['④ H₂O(l) → H₂O(g)', 44],
    ]
    const target = [-1, -1, 1, 0, 0, 0, 0]
    function heatRoute([a, b, c]) {
      const multipliers = [1, [0, 1, -1][a], [1, 0.5, -1, -0.5][b], [0, 1, -1][c]]
      const net = names.map((_, k) => changes.reduce((s, col, j) => s + col[k] * multipliers[j], 0))
      const heat = reactions.reduce((s, [, h], j) => s + h * multipliers[j], 0)
      return { multipliers, net, heat, extras: net.slice(3).filter(Boolean).length }
    }
    const sign = (n) => (n < 0 ? '−' + -n : n ? '+' + n : '0')
    function stack(v, done) {
      const { net, multipliers, heat } = heatRoute(v)
      return plate(
        '给定反应，焓变单位为千焦每摩尔。' +
          spread(reactions, ([text, h], j) => text + '，' + h + '，取原式的 ' + multipliers[j] + ' 倍。') +
          '叠加后，' +
          spread(net, (n, k) => (n ? names[k] + (n > 0 ? '生成' : '消耗') + Math.abs(n) + '份。' : '')) +
          (done ? '只剩乙烯、氢气和乙烷。焓变为' + heat + '千焦每摩尔。' : ''),
        t(17, 19, '已知反应', edge, 13, 'start') +
          t(340, 19, 'ΔH / (kJ/mol)', edge, 13, 'end') +
          spread(reactions, ([text, h], j) => {
            const y = 43 + 22 * j
            return (
              chip(13, y - 17, 334, 21, j % 2 ? white : ice) +
              t(21, y, text, ink, 13.5, 'start') +
              t(339, y, sign(h), edge, 14, 'end')
            )
          }) +
          t(63, 140, '净消耗', brick) +
          t(180, 140, '叠加后', edge) +
          t(295, 140, '净生成', pine) +
          spread(net, (n, j) => {
            const y = 163 + j * 19,
              mag = Math.abs(n),
              w = 9 * mag
            return (
              t(180, y, names[j], n ? ink : gray, 13) +
              r(134, y - 10, 1.3, 14, light) +
              r(225, y - 10, 1.3, 14, light) +
              (n < 0
                ? r(134 - w, y - 11, w, 12, copper[3]) + t(125 - w, y, mag, brick, 13, 'end')
                : n > 0
                  ? r(226, y - 11, w, 12, mint) + t(235 + w, y, mag, pine, 13, 'start')
                  : l(111, y - 5, 130, y - 5, light, 1.3) + l(230, y - 5, 249, y - 5, light, 1.3))
            )
          }) +
          (done
            ? band(304, '只留下目标反应，ΔH = ' + sign(heat) + ' kJ/mol', true)
            : note('条长表示净计量数，短灰线表示已约去', 304)),
        320
      )
    }
    function paths(done) {
      return plate(
        '同温同压，初态相同，两个反应均生成水。一条只产生水蒸气，另一条只产生液态水。' +
          (done ? '两者终态不同。' : ''),
        band(24, '初态相同，都是氢气和氧气') +
          row(180, 70, 166, '生成 1 mol 水', edge, white) +
          rep(2, (j) => {
            const x = 89 + j * 182
            return (
              arrow(152 + 56 * j, 82, x, 107, teal) +
              panel(x - 48, 116, 96, 53, steel) +
              chip(x - 43, 121, 86, 43, '#f4fcfd') +
              (j ? r(x - 43, 136, 86, 28, '#addfe7') + r(x - 37, 138, 60, 2, white) : '') +
              t(x, 195, j ? 'H₂O(l)' : 'H₂O(g)', blue, 15)
            )
          }) +
          (done
            ? band(228, '终态相差一个相变，反应热不相同', true)
            : note('只标明物态，不表示体积关系', 228)),
        246
      )
    }
    function phaseCheck(i, done) {
      if (!i)
        return plate(
          '已知一摩尔水蒸气变为液态水的焓变为负 44 千焦。目标是由液态水变为水蒸气。' +
            (done ? '倒转应取正 44。' : ''),
          band(24, '同温　1 mol H₂O') +
            row(72, 104, 115, 'H₂O(g)', edge, ice) +
            row(285, 104, 115, 'H₂O(l)', edge, ice) +
            arrow(95, 68, 260, 68, teal) +
            t(179, 60, '−44 kJ', pine) +
            arrow(260, 134, 95, 134, brick) +
            t(179, 162, done ? '+44 kJ' : '？', brick) +
            (done ? note('方向相反，焓变符号相反', 197) : ''),
          215
        )
      return plate(
        '已知 2 mol 水蒸气变为液态水，焓变为负88千焦。求半摩尔的相变量。' +
          (done ? '相应焓变为负22千焦。' : ''),
        band(25, '同温下，方向保持不变') +
          t(57, 76, '2 mol', edge) +
          rep(4, (j) => panel(104 + 39 * j, 53, 36, 30, 'azure')) +
          t(302, 76, '−88 kJ', edge) +
          t(57, 137, '0.5 mol', edge) +
          panel(104, 114, 36, 30, 'azure') +
          t(298, 137, done ? '−22 kJ' : '？', done ? pine : edge) +
          note('蓝格每格代表 0.5 mol 凝结的水', 180),
        201
      )
    }
    function triangle(i, done) {
      const k = i + Number(done)
      return plate(
        '三种同分异构体 R、S、T。R 变为 T 的焓变是负 82，S 变为 T 的焓变是负 46，单位均为千焦每摩尔。' +
          (k ? '后一式倒转为正 46。' : '') +
          (k >= 2 ? 'R 变为 S 的焓变为负 36。' : '') +
          (k === 3 ? '若反应式倍乘二，对应焓变为负 72。' : ''),
        band(24, '焓变单位 kJ/mol，箭头只表示方向') +
          row(73, 65, 66, 'R', edge, ice) +
          row(288, 119, 66, 'S', edge, ice) +
          row(181, 188, 66, 'T', edge, ice) +
          arrow(95, 81, 163, 161, teal) +
          t(78, 146, '−82', edge, 15) +
          (k ? arrow(201, 169, 267, 133, brick) : arrow(267, 133, 201, 169, teal)) +
          t(288, 166, k ? '+46' : '−46', k ? brick : edge, 15) +
          arrow(115, 71, 245, 104, pine) +
          t(180, 72, k >= 2 ? '−36' : '？', pine, 15) +
          (k === 3 ? band(225, '2R → 2S　ΔH = −72 kJ/mol', true) : note('目标方向是 R → S', 225)),
        243
      )
    }
    function ammonia(i, done) {
      const k = i + Number(done)
      return plate(
        '已知生成 2 mol 氨气的焓变为 −92，生成 1 mol 液态水为 −286，水的汽化为 +44。反应式和相变按相应系数计。' +
          (k ? '制氨反应逆向乘二。' : '') +
          (k >= 2 ? '六摩尔水全部汽化。' : '') +
          (k === 3 ? '总焓变为负 1268 千焦每摩尔。' : ''),
        band(23, '同温　ΔH 的单位为 kJ/mol') +
          ledger(
            13,
            46,
            334,
            [
              [k ? '4NH₃ → 2N₂ + 6H₂' : 'N₂ + 3H₂ → 2NH₃', k ? '+184' : '−92'],
              [k >= 2 ? '6H₂ + 3O₂ → 6H₂O(l)' : 'H₂ + ½O₂ → H₂O(l)', k >= 2 ? '−1 716' : '−286'],
              [k >= 2 ? '6H₂O(l) → 6H₂O(g)' : 'H₂O(l) → H₂O(g)', k >= 2 ? '+264' : '+44'],
            ],
            k === 1 ? 0 : k === 2 ? 2 : -1
          ) +
          t(180, 165, '目标', edge) +
          t(180, 191, '4NH₃ + 3O₂ → 2N₂ + 6H₂O(g)', ink, 15) +
          (k === 3
            ? band(226, 'ΔH = 184 − 1 716 + 264 = −1 268 kJ/mol', true)
            : note('除特别标出的液态水，其余物质均为气态', 226)),
        242
      )
    }
    islandMissions['C09-2'] = {
      title: '相变档案馆',
      crew: 'tower',
      brief: '拼出乙烯加氢的热化学方程式，校正水的物态',
      intro:
        '热控舱还缺一个反应的放热数据。档案馆只留下几份燃烧和相变记录。把这些反应按方向、倍数和物态重新组合。',
      observe: scene(
        '终点只差一个括号',
        '相同条件下，由氢气与氧气分别生成 1 mol 气态水和 1 mol 液态水。',
        (_, done) => paths(done),
        choice(
          '两次的反应热是否相同？',
          ['不同，生成物的聚集状态不同', '相同，水的物质的量相同', '相同，只要反应物一样即可'],
          [
            '比较路径之前先确认始态和终态。',
            '同量气态水与液态水还相差相变焓。',
            '还要比较生成物的种类、数量和状态。',
          ],
          ['分别看产物化学式后括号里的标记。', '同温下把水蒸气变成液态水还会放热。'],
          '盖斯定律比较的是相同始末态。生成同量液态水比生成水蒸气放热更多，多出的部分对应水蒸气液化。'
        )
      ),
      operate: bench(
        '把四份记录拼成一条反应',
        raw`目标为 $\ce{C2H4(g) + H2(g) -> C2H6(g)}$。图中是同温下的简化数据，除标明的液态水外均为气态。① 已正写一份。调整其余反应，负倍数表示倒写。`,
        {
          goal: '让叠加结果只净消耗乙烯和氢气各 1 份，净生成乙烷 1 份。氧气、二氧化碳和两种状态的水都要约尽。',
          controls: [
            knob('② 氢气燃烧式', ['不用', '正写', '倒写']),
            knob('③ 乙烷燃烧式取原式的倍数', ['+1', '+½', '−1', '−½']),
            knob('④ 水的汽化式', ['不用', '正写', '倒写']),
          ],
          picture: stack,
          meters: (v) => {
            const q = heatRoute(v)
            return [
              ['当前叠加式的焓变', sign(q.heat) + ' kJ/mol'],
              ['待消去的额外项', q.extras + ' 项'],
            ]
          },
          check: (v) => {
            const q = heatRoute(v)
            if (q.net[2] !== target[2])
              return q.net[2] < 0
                ? '目标需要生成乙烷。找出唯一带有乙烷的已知反应，先调方向。'
                : '乙烷在右侧了，但目标只需一份。反应式和焓变应按同一倍数缩放。'
            if (q.net[1] !== target[1]) return '看净消耗一栏。目标左侧的氢气能由哪条式子提供？'
            if (q.extras)
              return '现在氧气和二氧化碳已约去。上下两种水还分居反应式两侧，需要补哪个方向的相变？'
            return true
          },
          hints: [
            '先找乙烷，它只出现在③，原式左侧有两份，目标右侧只有一份。',
            '② 提供目标左侧的氢气。叠加后分别检查气态水与液态水的净数。',
            '若左侧剩液态水、右侧剩水蒸气，加入水蒸气变为液态水的过程，水才能全部抵消。',
          ],
          pass: '① 和 ② 正写，③ 倒写并减半，④ 倒写补入冷凝热。ΔH = −1 411 − 242 + 1 560.5 − 44 = −136.5 kJ/mol。',
          submit: '核对完整反应',
        }
      ),
      discover: scene(
        '转向与缩放怎样改变焓变',
        '以下记录只考察同一温度下水的相变，忽略其他热效应。',
        phaseCheck,
        numeric(
          '1 mol 水蒸气液化时体系焓变为 −44 kJ。逆向汽化相同量的水，体系焓变是多少千焦？',
          44,
          'kJ',
          '逆向过程交换初、终状态，只改变符号。',
          ['液化放热，汽化需要吸热。', '同一状态变化正向和逆向的焓变相加为零。'],
          '汽化吸热，体系焓变为 +44 kJ。'
        ),
        numeric(
          '若 2 mol 水蒸气液化时焓变为 −88 kJ，则同温下 0.5 mol 水蒸气液化时焓变是多少千焦？',
          -22,
          'kJ',
          '这里没有改变方向。先求实际相变量占已知相变量的比例。',
          ['0.5 mol 是 2 mol 的四分之一。', '方向不变，焓变保留原来的符号。'],
          raw`$-88\times\dfrac{0.5}{2}=-22\ \mathrm{kJ}$。物质的量乘几倍，体系焓变就乘几倍。`
        )
      ),
      derive: scene(
        '把中间态消去',
        '同温同压下，三种气态同分异构体 R、S、T 之间可以相互转化。图中给出两条已知反应的焓变。',
        triangle,
        choice(
          '从 R 经 T 变为 S，已知的两条式子应怎样用？',
          ['保留 R → T，倒写 S → T', '两条都正写', '倒写 R → T，保留 S → T'],
          ['第一步生成 T，第二步消耗 T。', '两条都正写，T 只会累积在右侧。', '这条路线走成了 S 到 R。'],
          ['目标左侧为 R，右侧为 S。', '让中间态在两步中分别出现在左右两侧。'],
          raw`把 S → T 倒写，焓变由 $-46$ 变为 $+46$。两步的 T 各一份，能约去。`
        ),
        numeric(
          'R 到 S 的反应焓变是多少千焦每摩尔？',
          -36,
          'kJ/mol',
          '倒写后第二步取正号，再作代数加法。',
          ['正写的一步保留 −82。', '第二步用从 T 到 S 的焓变。'],
          raw`$\Delta H=(H_T-H_R)+(H_S-H_T)=H_S-H_R$，所以 $-82+46=-36\ \mathrm{kJ/mol}$。起点和终点决定了总焓变。`
        ),
        numeric(
          '把热化学方程式改写为 2R → 2S，对应该写法的反应焓变为多少千焦每摩尔？',
          -72,
          'kJ/mol',
          '方程式中的每个计量数都乘了相同的倍数。',
          ['先确定是否改变了方向。', '按新方程式进行一摩尔反应，消耗两摩尔 R。'],
          raw`反应的计量数都乘二，相应的反应焓变也要乘二，变为 $-72\ \mathrm{kJ/mol}$。每摩尔 R 转化时的热效应仍然相同。`
        )
      ),
      guide: scene(
        '从三条记录推出气态水的反应热',
        raw`用图中的三条已知热化学方程式，计算 $\ce{4NH3(g) + 3O2(g) -> 2N2(g) + 6H2O(g)}$ 的焓变。所有数据按同一温度给出。`,
        ammonia,
        choice(
          '先确定制氨反应的方向和倍数。它对应的焓变项应为多少？',
          ['+184 kJ/mol', '−184 kJ/mol', '+46 kJ/mol'],
          ['反向取两倍，恰好消耗四份氨。', '倍数正确，方向还要反转。', '原式有两份氨，目标有四份。'],
          ['只在第一条已知反应中出现氨。', '把右侧的两份氨变成左侧的四份氨。'],
          '制氨反应倒写乘二，氨被消耗，生成六份氢气。'
        ),
        numeric(
          '若先用六份氢气生成液态水，再变为目标气态水，汽化一项贡献多少千焦每摩尔反应？',
          264,
          'kJ/mol',
          '汽化吸热。按目标里的气态水系数放大汽化焓。',
          ['目标产物中有六份气态水。', '每摩尔水汽化吸热 44 kJ。'],
          raw`汽化一项为 $+6\times44=+264\ \mathrm{kJ/mol}$。此步把前一式生成的液态水全部消去。`
        ),
        numeric(
          '目标反应的焓变是多少千焦每摩尔？',
          -1268,
          'kJ/mol',
          '检查氢气、液态水是否约尽，再把调整过的三个焓变相加。',
          ['制氨式反向乘二，生成液态水的式子正向乘六。', '水的汽化项是正值。'],
          raw`$\Delta H=184-6\times286+264=-1268\ \mathrm{kJ/mol}$。若忘记汽化，算得的是液态水作产物时的结果。`
        )
      ),
    }
  }

  // A vented constant-pressure calorimeter. The thermometer does not touch
  // the cup. In every simulated fill, both the probe and stirrer are immersed.
  {
    function cup(x, y, m, reading, covered = true) {
      const level = -12 - 0.57 * m
      const outer = covered
        ? p('M-61 -112V-10L-53 -2H53L61-10V-112', steel[0], 2, '#e8e8ce') +
          rep(22, (j) => r(j % 2 ? 54 : -59, -102 + 8 * Math.floor(j / 2), 4, 3, '#b9cdbd')) +
          r(-49, -8, 98, 5, '#c3d7c1')
        : panel(-53, -12, 106, 12, steel)
      return g(
        x,
        y,
        outer +
          p('M-53-112V-11H53V-112', steel[1], 2, '#f6fbf9') +
          p(`M-50 ${level}H50V-14H-50Z`, '#8bc7ce', 1.2, '#c9edef') +
          r(-47, level + 2, 91, 1.5, white) +
          r(-45, level + 6, 3, -22 - level, white) +
          rep(3, (j) => r(39, -12 - 0.57 * 50 * (j + 1), 10, 1.5, steel[2])) +
          panel(-63, -122, 126, 13, covered ? steel : graphite) +
          r(41, -122, 7, 13, '#f8fbf6') +
          p('M36-145V-40Q36-33 40-32H45V-23H17V-32H29Q36-32 36-40', steel[1], 3) +
          panel(29, -151, 16, 8, 'slate') +
          p('M-18-156V-27', steel[1], 7) +
          p('M-18-156V-27', pearl[3], 3) +
          ball(-18, -26, 5, steel) +
          panel(-61, -170, 86, 35, steel) +
          chip(-55, -164, 74, 23, ink) +
          t(-18, -147, reading + ' ℃', mint, 14) +
          (!covered ? rep(2, (j) => arrow(j ? 56 : -56, -67, j ? 87 : -87, -84, brick, 2.1, 7)) : '')
      )
    }
    const recipe = ([a, b, j]) => {
      const acid = 20 * (a + 1),
        alkali = 30 * (b + 1),
        H = acid * 0.75,
        OH = alkali * 0.5
      const m = acid + alkali,
        n = Math.min(H, OH)
      const delta = (n * 57 * (j ? 1 : 0.85)) / (4.2 * m + 30)
      return {
        acid,
        alkali,
        H,
        OH,
        m,
        n,
        delta,
        cover: j,
        rem: H === OH ? '恰好反应' : H > OH ? '盐酸有余' : '碱有余',
      }
    }
    function trial(v, done) {
      const d = recipe(v),
        temp = (20 + d.delta).toFixed(2)
      return plate(
        `盐酸 ${d.acid} 毫升，氢氧化钠溶液 ${d.alkali} 毫升。${d.cover ? '装好隔热套' : '未装隔热套'}，温度从 20.00 升到 ${temp} 摄氏度。反应后${d.rem}。` +
          (done ? '两者各提供三十毫摩尔反应离子。' : ''),
        band(24, '初温 20.00 ℃，杯体热容 30 J/℃') +
          rep(2, (j) => {
            const y = 119 + j * 115,
              name = j ? 'NaOH 溶液' : '稀盐酸',
              ml = j ? d.alkali : d.acid
            return (
              t(67, y - 63, name, edge) +
              vessel(67, y, 93, 50, 0.009 * ml, 'water') +
              t(67, y + 22, ml + ' mL', blue)
            )
          }) +
          arrow(124, 125, 178, 125, teal) +
          cup(258, 227, d.m, temp, d.cover) +
          shelf(169, 227, 347, 8, 'slate') +
          t(257, 258, d.cover ? '装好隔热套' : '有热量散失', d.cover ? pine : brick) +
          (done
            ? band(290, '溶液与量热杯共同吸热，温升 3.80 ℃', true)
            : note('图示模拟试验，杯盖留有通气孔', 288)),
        305
      )
    }
    function heat(done) {
      return plate(
        '量热杯中混合初温 21.0 摄氏度的两份稀溶液后，最高温为 24.0 摄氏度。' +
          (done ? '溶液和量热杯吸热。' : ''),
        cup(91, 197, 100, '24.0') +
          shelf(19, 197, 164, 7, 'slate') +
          ledger(172, 39, 176, [
            ['初温', '21.0 ℃'],
            ['最高温', '24.0 ℃'],
          ]) +
          (done
            ? row(257, 132, 140, '反应放热', brick, warm) +
              arrow(257, 145, 257, 171, teal) +
              t(258, 198, '杯和溶液吸热', edge)
            : t(261, 161, '能量从哪里来？', edge)),
        229
      )
    }
    function heatLoss(i, done) {
      return plate(
        i
          ? '相同起始温度的两次实验，只有第二次有明显向外散热。实测温升分别为 4 摄氏度和 3.2 摄氏度。' +
              (done ? '若按绝热计算，第二次会低估放热量。' : '')
          : '绝热杯中，反应产生的热量进入溶液和杯体。' + (done ? '杯体热容也要计入。' : ''),
        i
          ? band(23, '同一放热反应，其他条件相同') +
              rep(2, (j) => {
                const x = 91 + j * 178
                return (
                  g(x, 184, cup(0, 0, 110, j ? '23.2' : '24.0', !j), 0, 0.84) +
                  t(x, 211, j ? '散热　升 3.2 ℃' : '绝热　升 4 ℃', j ? brick : pine)
                )
              }) +
              (done ? band(245, '热量散失使温升偏小，算得的焓变偏大', true) : '')
          : cup(92, 202, 125, '24.0') +
              t(256, 68, '隔热层以内', edge) +
              dot(145, 173, 3, blue) +
              l(145, 173, 236, 173, blue, 1.5) +
              t(268, 179, '杯体', edge) +
              dot(101, 144, 3, blue) +
              l(101, 144, 236, 118, blue, 1.5) +
              t(268, 121, '溶液', edge) +
              (done
                ? band(242, '对外绝热，杯体仍可吸热', true)
                : note('杯子与溶液一起从 20.0 ℃ 升到 24.0 ℃', 242)),
        262
      )
    }
    function recipeMath(i, done) {
      const k = i + Number(done)
      return plate(
        '稀盐酸 60 mL，浓度每升 0.50 mol，氢氧化钠溶液 40 mL，浓度每升 1.00 mol。杯的热容 30 焦每摄氏度，升温 3.8 摄氏度。' +
          (k ? '生成 30 mmol 水。' : '') +
          (k >= 2 ? '溶液与杯总热容 450 焦每摄氏度。' : '') +
          (k >= 3 ? '共吸热 1710 焦。' : '') +
          (k === 4 ? '反应焓变为每摩尔负57千焦。' : ''),
        band(25, '两份溶液密度都取 1.0 g/mL') +
          ledger(17, 46, 326, [
            ['HCl', '60 mL　0.50 mol/L'],
            ['NaOH', '40 mL　1.00 mol/L'],
          ]) +
          (k >= 2
            ? r(35, 147, 270.67, 22, mint) +
              r(305.67, 147, 19.33, 22, peach) +
              t(151, 136, k === 2 ? '溶液　420 J/℃' : '溶液　1 596 J', pine) +
              p('M315 173V187H277', brick, 1.7) +
              t(225, 192, k === 2 ? '杯　30 J/℃' : '杯　114 J', brick)
            : k
              ? t(64, 135, 'H⁺', blue) +
                t(64, 169, 'OH⁻', blue) +
                rep(
                  2,
                  (j) =>
                    counter(100, 122 + j * 34, 3 + j, 4, j ? 'azure' : 'jade', 34) +
                    t(283, 135 + j * 34, j ? '40 mmol' : '30 mmol', edge)
                ) +
                note('每格 10 mmol，两种离子按 1∶1 反应', 200)
              : note('先核算酸和碱，找出起限制作用的试剂', 160)) +
          (k >= 2
            ? band(
                232,
                k === 2
                  ? '总热容　100 × 4.2 + 30 = 450 J/℃'
                  : k === 3
                    ? '共同吸热　450 × 3.8 = 1 710 J'
                    : '中和焓　−1.710 ÷ 0.030 = −57 kJ/mol',
                true
              )
            : note('杯体热容为 30 J/℃，温升为 3.8 ℃', 232)),
        249
      )
    }
    function dissolve(i, done) {
      const k = i + Number(done)
      return plate(
        '94 克水与 6 克固体混合，全部溶解。量热杯和两种物质初温为 23 摄氏度，最终温度 20 摄氏度。' +
          (k ? '溶液和杯共放热 1200 焦。' : '') +
          (k >= 2 ? '溶解过程吸热。' : '') +
          (k === 3 ? '每摩尔固体溶解焓变 12 千焦。' : ''),
        cup(85, 199, 100, '20.0') +
          ledger(165, 34, 186, [
            ['初温', '23.0 ℃'],
            ['水', '94.0 g'],
            ['固体', '6.0 g'],
            ['杯体', '20 J/℃'],
          ]) +
          t(253, 182, 'c = 3.8 J/(g·℃)', edge) +
          (k
            ? band(
                229,
                ['', '溶液和杯共放热 1 200 J', '溶解吸热，体系焓变为正', '每摩尔溶解焓变为 +12 kJ/mol'][k],
                true
              )
            : note('热容核算使用溶解后的溶液质量', 229)),
        245
      )
    }
    islandMissions['C09-3'] = {
      title: '潮池量热台',
      crew: 'tower',
      brief: '配平两种溶液的用量，用隔热套减小温升误差',
      intro:
        '量热台传出了两组不一致的测试记录。请换一组配比，查清反应是否完全中和，以及量热杯漏装的隔热套有什么影响。',
      observe: scene(
        '温度计测到谁升温',
        '两份同温稀溶液在恒压绝热杯中反应，只做体积功，忽略混合产生的其他热效应。杯子起初与溶液同温。',
        (_, done) => heat(done),
        choice(
          '反应后温度升高，反应体系的焓变是什么符号？',
          ['负值，反应放热', '正值，因为温度升高', '零，因为杯子绝热'],
          [
            '升温说明周围的溶液和杯得到了热量。',
            '温升为正反映的是量热部分的吸热。',
            '绝热指杯与外界隔热，杯内各部分仍可传热。',
          ],
          ['温度计的探头插在溶液中。', '若杯外不提供能量，溶液和杯吸收的热从哪里来？'],
          '反应放热，溶液与杯体吸热。恒压且只做体积功时，放热反应的焓变为负。'
        )
      ),
      operate: bench(
        '用有限的溶液取得可靠温升',
        '模拟记录中，稀盐酸浓度 0.75 mol/L，NaOH 溶液浓度 0.50 mol/L，初温均为 20.00 ℃。两溶液按体积相加计。隔热套本身热容忽略，漏装时约有 15% 的反应热传到外界。',
        {
          goal: '酸、碱恰好完全中和。每次两液合计不超过 120 mL，温升不低于 3.70 ℃。',
          controls: [
            knob('稀盐酸体积 / mL', ['20', '40', '60']),
            knob('NaOH 溶液体积 / mL', ['30', '60', '90']),
            knob('量热杯外套', ['漏装对照', '装好隔热套']),
          ],
          picture: trial,
          meters: (v) => {
            const d = recipe(v)
            return [
              ['两液共用', d.m + ' mL'],
              ['反应后检测', d.rem],
              ['温升', d.delta.toFixed(2) + ' ℃'],
            ]
          },
          check: (v) => {
            const d = recipe(v)
            if (d.H < d.OH) return '氢氧化钠有剩余。盐酸的浓度较高，试用浓度乘体积比较两种离子的物质的量。'
            if (d.H > d.OH) return '氢离子多于氢氧根。减小盐酸体积，或比较适当增加碱量的记录。'
            if (d.m > 120) return '反应物用量匹配，但溶液用得太多。能否按相同比例一起缩小？'
            if (!d.cover) return '杯外仍有热量损失。固定这组读数，只改变外套条件，比较温升。'
            if (d.delta < 3.7)
              return '已经完全中和，但小份反应的放热量也要让整个杯子升温。保持相同比例适当增大用量。'
            return true
          },
          hints: [
            '0.75 乘盐酸体积，要等于 0.50 乘碱液体积。两边体积都取 mL 时，乘积的单位是 mmol。',
            '先固定一组恰好反应的记录，切换外套，比较温度计读数。',
            '杯体热容固定。小份溶液可能温升不够，最大份又可能超过体积限额。',
          ],
          pass: '40 mL 盐酸与 60 mL 碱液各提供 30 mmol 反应离子。溶液和杯体共同吸热，装好隔热套时升温约 3.80 ℃。',
          submit: '核对量热记录',
        }
      ),
      discover: scene(
        '对外绝热，杯子也吸热吗',
        '两份记录分别考察杯体热容和向外散热的影响。杯体初温与稀溶液相同。',
        heatLoss,
        choice(
          '第一组中隔热套理想，杯体热容不可忽略。反应放热应怎样计算？',
          ['把溶液与杯体吸收的热量相加', '只算溶液，因为装置绝热', '用溶液吸热减杯体吸热'],
          [
            '溶液和杯体一起升温，共同吸收反应放出的热。',
            '绝热只说明没有热穿过规定的外边界。',
            '两部分温度都升高，吸热量同号。',
          ],
          ['把杯体和溶液分别圈出来。', '每一部分的热容都应乘以温度变化量。'],
          raw`设溶液质量为 $m$、比热容为 $c$，杯体热容为 $C$。总吸热量为 $mc\Delta T+C\Delta T=(mc+C)\Delta T$。`
        ),
        choice(
          '第二组中两次反应相同。右杯向外散热，却仍按绝热条件计算。所得放热反应的焓变将怎样偏离？',
          ['数值偏大，更接近零', '数值偏小，更负', '由负变正'],
          [
            '温升偏小，算出的放热量偏小，取负后数值偏大。',
            '先判断绝对值，再比较两个负数。',
            '右杯仍有温升，反应仍表现为放热。',
          ],
          [
            '比较两支温度计的最高读数。',
            '温升偏小意味着少计了一部分热量。',
            '把较小的放热量取负号，再与原来的负数比较。',
          ],
          '例如同一份反应本应是 −10 kJ，若只量到 8 kJ 热量，就会算成 −8 kJ。这个负值比 −10 kJ 大。'
        )
      ),
      derive: scene(
        '用新配比算出每摩尔反应热',
        '另一组稀盐酸和氢氧化钠溶液在恒压绝热杯中中和。初温相同，温升 3.8 ℃，溶液比热容取 4.2 J/(g·℃)，杯体热容 30 J/℃。忽略其他热效应。',
        recipeMath,
        numeric(
          '反应实际生成多少毫摩尔水？',
          30,
          'mmol',
          '两种离子按一比一反应，过量的一方不能全部转化为水。',
          ['浓度取 mol/L、体积取 mL，乘积为 mmol。', '比较 60 × 0.50 和 40 × 1.00，取较小者。'],
          raw`$\ce{H+ + OH- -> H2O}$。有 30 mmol 氢离子和 40 mmol 氢氧根，新增 30 mmol 水。原来的溶剂水不计。`
        ),
        numeric(
          '溶液和量热杯的总热容是多少？',
          450,
          'J/℃',
          '溶液的比热容需要乘总质量。杯体给出的已经是热容。',
          ['混合后的溶液质量为两份溶液质量之和。', '先用溶液总质量乘比热容，再加 30 J/℃。'],
          raw`两份质量合计 100 g，总热容为 $100\times4.2+30=450\ \mathrm{J/{}^\circ C}$。`
        ),
        numeric(
          '本次反应中，溶液和杯体共吸收多少焦耳热量？',
          1710,
          'J',
          '总热容表示升高 1 ℃ 所需的能量，本次温升为 3.8 ℃。',
          ['先找到总热容。', '温升乘总热容，单位为 J。'],
          raw`$q_\text{吸}=450\times3.8=1710\ \mathrm J=1.710\ \mathrm{kJ}$。`
        ),
        numeric(
          '换算为每生成 1 mol 水，反应焓变是多少千焦每摩尔？',
          -57,
          'kJ/mol',
          '溶液和杯吸热，反应放热。先把吸热量换成千焦，水的物质的量换成摩尔。',
          ['30 mmol 等于 0.030 mol。', '反应焓变为本次吸热量的相反数除以新增水的物质的量。'],
          raw`$\Delta H=-1.710/0.030=-57\ \mathrm{kJ/mol}$。只把中和过程本身计入时，才可这样折算。`
        )
      ),
      guide: scene(
        '固体溶解后降温，符号要换吗',
        '恒压绝热条件下，6.0 g 某固体完全溶于 94.0 g 水。固体、水和杯的初温都是 23.0 ℃，终温为 20.0 ℃。溶液比热容取 3.8 J/(g·℃)，杯体热容为 20 J/℃，忽略其他热效应。',
        dissolve,
        numeric(
          '溶液和杯因降温而放出的热量共多少焦耳？填大小。',
          1200,
          'J',
          '应按溶解后的溶液质量求热容。这里问放热量的大小。',
          ['水与固体的质量相加。', '总热容乘降温的度数。'],
          raw`$[(94+6)\times3.8+20]\times3=1200\ \mathrm J$。`
        ),
        choice(
          '只考察溶解过程，该过程的焓变是什么符号？',
          ['正值', '负值', '恰好为零'],
          [
            '溶解从周围的溶液和杯中吸收能量。',
            '温度下降反映的是量热部分失去能量。',
            '绝热只表示与杯外没有热量交换。',
          ],
          ['哪一部分因降温而释放能量？', '能量在量热部分与溶解过程之间转移。'],
          '溶液和杯放热，溶解过程吸热，体系焓变为正。'
        ),
        numeric(
          '若固体摩尔质量为 60 g/mol，该条件下每摩尔固体完全溶解的焓变为多少千焦每摩尔？',
          12,
          'kJ/mol',
          '这次要求的是每摩尔固体的焓变，分母应换成实际溶解的固体的物质的量。',
          ['由固体的质量和摩尔质量求物质的量。', '吸收的热量先换成 kJ，保留吸热符号。'],
          raw`固体为 $6.0/60=0.10\ \mathrm{mol}$，$\Delta H=+1.20/0.10=+12\ \mathrm{kJ/mol}$。`
        )
      ),
    }
  }

  // C12 · Electrode processes. The cells are idealized accounting models,
  // with no operating procedure for preparing or handling fuels or reagents.
  function spark(x, y, n = 1, step = 21, R = 8) {
    return rep(
      n,
      (j) => ball(x + j * step, y, R, 'ochre') + r(x + j * step - R * 0.52, y - 1.3, R * 1.04, 2.8, ink)
    )
  }
  function collector(x, y, w = 22, h = 93, c = graphite) {
    return (
      panel(x - w / 2, y, w, h, c) +
      rep(Math.max(0, Math.floor(h / 8) - 1), (j) => r(x - w / 2 + 4, y + 6 + j * 8, w - 8, 2, c[1])) +
      panel(x - 9, y - 5, 18, 10, steel) +
      r(x - 5, y - 2, 8, 2, white)
    )
  }
  function lineCircuit(
    a,
    b,
    { top = 70, y = 32, dir = 1, on = true, source = false, sign = 1, readout = '负载', flow = true } = {}
  ) {
    const wire = (u, v, right) => {
      const c = source ? (right === (sign === 1) ? brick : blue) : edge
      const cut = !on && !right
      const d = cut ? `M${u} ${top}V${y}H${u + 10}M${v - 6} ${y}H${v}` : `M${u} ${top}V${y}H${v}`
      return (
        p(d, ink, 4.8) +
        p(d, c, 2.3) +
        (cut
          ? o(u + 10, y, 3.6, sun, ink, 1.4) +
            o(v - 6, y, 3.6, sun, ink, 1.4) +
            l(u + 11, y - 2, v - 7, y - 17, edge, 3)
          : on && flow
            ? arrow(
                dir > 0 ? Math.min(u, v) + 5 : Math.max(u, v) - 5,
                y,
                dir > 0 ? Math.max(u, v) - 5 : Math.min(u, v) + 5,
                y,
                honey,
                3,
                9
              ) + t((u + v) / 2, y - 10, 'e⁻', brick, 14)
            : '')
      )
    }
    return (
      wire(a, 137, false) +
      wire(b, 223, true) +
      panel(136, y - 18, 88, 36, steel, 5) +
      chip(141, y - 13, 78, 26, ink, 3) +
      (source
        ? t(150, y + 6, sign === 1 ? '−' : '+', sign === 1 ? sea : peach, 17) +
          t(210, y + 6, sign === 1 ? '+' : '−', sign === 1 ? peach : sea, 17) +
          t(180, y + 5, '电源', ivory, 14)
        : t(180, y + 5, readout, on ? mint : ivory, 14)) +
      rep(2, (i) => r(138 + 82 * i, y - 5, 4, 10, on ? honey : light))
    )
  }
  {
    const fuel = (v) => {
      const [a, b, c] = v,
        left = a + 1,
        right = b + 1,
        used = c ? Math.min(left, 2 * right) : 0
      return { left, right, used, remain: left - used, oxygen: right - used / 2 }
    }
    function oxides(x, y, co = false, no = false) {
      return (
        ball(x - 10, y, 10, co ? graphite : 'rose') +
        ball(x + 10, y, 10, 'rose') +
        (no ? ball(x - 30, y, 10, 'rose') : '')
      )
    }
    function stack(on, show, ion = true, led = '负载', flipped = false) {
      const ready = on && show
      return (
        lineCircuit(88, 272, { on, readout: led, flow: show, dir: flipped ? -1 : 1 }) +
        panel(10, 77, 340, 101, steel, 6) +
        chip(16, 83, 328, 89, '#edf7ef', 3) +
        // Dense ceramic bar. Electron conductors stop at either face.
        panel(100, 75, 160, 105, ['#704a27', '#ad7333', '#d49951', '#f9cc78', '#ffecc2', '#fff4e2']) +
        rep(4, (j) =>
          rep(8, (k) => r(107 + k * 19, 80 + j * 23, 17, 20, (j + k) % 2 ? '#f9dda8' : '#fce5b2'))
        ) +
        collector(88, 65, 23, 113) +
        collector(272, 65, 23, 113) +
        t(47, 104, flipped ? 'O₂' : 'CO', edge, 15) +
        oxides(47, 130, !flipped) +
        t(314, 104, flipped ? 'CO' : 'O₂', edge, 15) +
        oxides(314, 130, flipped) +
        t(180, 102, '致密陶瓷', ink, 14) +
        (ion ? row(180, 131, 56, 'O²⁻', ink, white, 16) : t(180, 132, '离子', edge, 14)) +
        (ready
          ? arrow(flipped ? 115 : 245, 151, flipped ? 245 : 115, 151, teal, 3.5, 11)
          : dash(126, 151, 234, 151, '#a87a47', 1.6, '2 5')) +
        t(flipped ? 284 : 76, 202, ready ? 'CO 极　负极' : 'CO 极', ready ? brick : edge) +
        t(flipped ? 76 : 284, 202, ready ? 'O₂ 极　正极' : 'O₂ 极', ready ? pine : edge)
      )
    }
    function packets(cx, y, n, used, col, caption) {
      const w = 18,
        x = cx - (w * n) / 2
      return (
        rep(n, (j) =>
          j < used
            ? chip(x + w * j, y, w - 3, 16, '#cddbd9') +
              l(x + w * j + 3, y + 13, x + w * j + 12, y + 3, edge, 2)
            : panel(x + w * j, y, w - 3, 16, col)
        ) + t(cx, y + 38, caption, edge, 13)
      )
    }
    function batch(v, done) {
      const d = fuel(v),
        on = v[2] === 1
      return plate(
        `CO 在左，O₂ 在右，中间的陶瓷只传导氧离子。起始各有 ${d.left}、${d.right} 毫摩尔。` +
          (on ? '放电时外电路电子向右，陶瓷中氧离子向左。' : '开关断开。') +
          (done ? '本批理论转移 8 毫摩尔电子。' : ''),
        stack(on, true, true, on ? '记录仪' : '断开') +
          packets(89, 218, d.left, d.used, graphite, '每格 1 mmol CO') +
          packets(269, 218, 2 * d.right, d.used, 'clay', '每格 0.5 mmol O₂') +
          (done
            ? band(288, '生成 4 mmol CO₂，转移 8 mmol 电子', true)
            : note('斜线表示本批理论耗量，箭头表示放电方向', 287)),
        306
      )
    }
    function current(i, done) {
      if (!i)
        return plate(
          '右边 CO 转化为二氧化碳，左边氧气减少。陶瓷只让氧离子通过。' +
            (done ? '左边生成的氧离子向右。' : ''),
          stack(true, done, true, '负载', true) +
            note('这次把氧气极画在左边', 232) +
            (done
              ? band(267, '左侧产生 O²⁻，右侧消耗 O²⁻', true)
              : band(267, '内部迁移方向由生成和消耗的位置决定')),
          285
        )
      const left = [3, 4],
        right = [2, 1.5]
      return plate(
        '甲有三毫摩尔 CO 和二毫摩尔氧气，乙有四毫摩尔 CO 和一点五毫摩尔氧气。' +
          (done ? '甲乙都只能消耗三毫摩尔 CO。' : ''),
        note('每格对应 1 mmol CO 或 0.5 mmol O₂', 24) +
          rep(2, (j) => {
            const y = 54 + j * 91
            return (
              t(29, y + 25, j ? '乙' : '甲', ink, 16) +
              t(79, y + 9, 'CO', edge) +
              t(79, y + 38, 'O₂', edge) +
              rep(2, (k) => {
                const qty = k ? 2 * right[j] : left[j],
                  v = y - 6 + 29 * k
                return (
                  counter(109, v, qty, 4, k ? 'clay' : graphite, 27) +
                  t(279, v + 12, (k ? right[j] : left[j]) + ' mmol', edge, 14)
                )
              }) +
              (done ? p(`M107 ${y - 10}H188V${y + 41}H107Z`, teal, 2) : '')
            )
          }) +
          (done ? band(237, '都能消耗 3 mmol CO、1.5 mmol O₂', true) : note('两批反应都达到理论上限', 237)),
        254
      )
    }
    function combine(i, done) {
      const k = i + Number(done)
      return plate(
        '二氧化碳在 CO 极生成，每个 CO 要补一个氧。氧气极向陶瓷提供氧离子。' +
          (k ? '负极每个 CO 放出两个电子。' : '') +
          (k >= 2 ? '正极一个氧气分子得四个电子。' : '') +
          (k === 3 ? '两极合并，两个 CO 与一个氧气生成两个二氧化碳。' : ''),
        t(63, 25, 'CO 极', edge) +
          t(298, 25, '氧气极', edge) +
          oxides(64, 64, true) +
          oxides(296, 64) +
          arrow(269, 64, 92, 64, teal, 2.5, 9) +
          row(180, 54, 56, 'O²⁻', pine, fog, 15) +
          note('箭头表示陶瓷中氧离子的净迁移', 97) +
          t(37, 137, '负极', edge) +
          row(
            208,
            137,
            247,
            k ? 'CO + O²⁻ → CO₂ + 2e⁻' : 'CO + O²⁻ → CO₂ + ? e⁻',
            k ? brick : ink,
            k ? warm : white,
            15
          ) +
          t(37, 177, '正极', edge) +
          row(
            208,
            177,
            247,
            k >= 2 ? 'O₂ + 4e⁻ → 2O²⁻' : 'O₂ + ? e⁻ → 2O²⁻',
            k >= 2 ? pine : ink,
            k >= 2 ? fog : white,
            15
          ) +
          (k === 3
            ? band(225, '负极式乘 2 后相加　2CO + O₂ → 2CO₂', true)
            : note(
                ['核对两边总电荷', '再看一个氧气分子中的两个氧原子', '两式相加前需要把电子数配成相同'][k],
                225
              )),
        243
      )
    }
    function ethanol(i, done) {
      const k = i + Number(done)
      if (k < 2)
        return plate(
          '乙醇有两个碳原子，完全氧化生成两个碳酸根离子。氢为正一价，氧为负二价。' +
            (k ? '碳的平均化合价从负二价升到正四价。' : ''),
          t(79, 28, 'C₂H₅OH', edge, 16) +
            t(273, 28, '2CO₃²⁻', edge, 16) +
            rep(2, (j) => {
              const y = 65 + 45 * j
              return (
                ball(78, y, 15, graphite) +
                t(78, y + 5, 'C', ivory, 14) +
                arrow(119, y, 222, y, teal) +
                ball(267, y, 15, graphite) +
                t(267, y + 5, 'C', ivory, 14) +
                rep(3, (a) =>
                  ball(
                    267 + 22 * Math.cos(((a + 0.25) * Math.PI * 2) / 3),
                    y + 17 * Math.sin(((a + 0.25) * Math.PI * 2) / 3),
                    6,
                    'rose'
                  )
                )
              )
            }) +
            note('只追踪碳原子，不表示空间构型', 157) +
            t(81, 197, k ? '平均 −2 价' : '平均 x 价', k ? brick : edge) +
            t(271, 197, k ? '+4 价' : '碳为 y 价', k ? pine : edge) +
            (k
              ? band(237, '两个碳合计升高 12 价，失去 12 个电子', true)
              : note('用整个分子或离子的化合价代数和计算', 237)),
          255
        )
      return plate(
        '乙醇负极完全氧化成碳酸根。请核对碱性条件和电荷。' +
          '每摩尔乙醇转移 12 摩尔电子。' +
          (k >= 3 ? '三摩尔氧气恰好得到 12 摩尔电子。' : '') +
          (k === 4 ? '零点零三摩尔乙醇净耗零点一二摩尔氢氧根。' : ''),
        t(180, 28, '负极　每摩尔乙醇失 12 mol 电子', brick, 14) +
          row(180, 66, 336, 'C₂H₅OH + 16OH⁻ → 2CO₃²⁻ + 11H₂O + 12e⁻', ink, warm, 14) +
          t(180, 115, '正极　每摩尔氧气得 4 mol 电子', pine, 14) +
          row(180, 148, 321, k >= 3 ? '3O₂ + 6H₂O + 12e⁻ → 12OH⁻' : 'O₂ + 2H₂O + 4e⁻ → 4OH⁻', ink, fog, 15) +
          (k < 3
            ? note('先配电子，再看介质中的离子净变化', 215)
            : t(50, 194, '消耗', edge, 13) +
              counter(94, 180, 16, 16, 'clay', 14) +
              t(50, 223, '生成', edge, 13) +
              counter(94, 209, 12, 16, 'jade', 14) +
              (k === 4
                ? dim(262, 230, 316, 230, teal) + band(262, '0.030 × (16 − 12) = 0.120 mol OH⁻', true)
                : note('每格表示每摩尔乙醇对应 1 mol OH⁻', 260))),
        280
      )
    }

    islandMissions['C12-1'] = {
      title: '热岭陶瓷站',
      crew: 'cell',
      brief: '核对两种气体的用量，为地温记录仪供电',
      intro:
        '热岭站用高温燃料电池供电。巡检日志只记下气体的消耗，电量一栏却被水浸透了。请用模型复原这一批的记录。',
      observe: scene(
        '电极没有变轻，哪里在失电子',
        raw`这是固体氧化物燃料电池的模拟剖面。两极材料均不消耗。放电时左室的 $\ce{CO}$ 转化为 $\ce{CO2}$，右室的 $\ce{O2}$ 减少。`,
        (_, done) =>
          plate(
            '电极材料不消耗。左侧一氧化碳转化为二氧化碳，右侧通入氧气。' +
              (done ? '碳元素升价，电子经负载向右。' : ''),
            stack(true, done, false) +
              oxides(73, 246, true) +
              arrow(107, 246, 189, 246, edge) +
              oxides(253, 246, true, true) +
              t(73, 281, 'CO', edge) +
              t(245, 281, 'CO₂', edge) +
              (done
                ? band(315, '碳从 +2 价升到 +4 价，失去电子', true)
                : note('下图只追踪左室气体中的碳元素', 315)),
            331
          ),
        choice(
          '能否凭两块电极质量都没变，就判定外电路中没有电流？',
          [
            '不能，CO 中的碳升价，能够向外电路提供电子',
            '能，必须有一块电极本身失去电子、溶解',
            '不能，氧气失电子，向 CO 一侧送出电子',
          ],
          [
            '提供电子的物质可以是电极表面接触的燃料。',
            '电极可以只负责导电和提供反应场所。',
            '氧气由零价降到负价，需要得到电子。',
          ],
          [
            '找出质量改变之外的证据。左室气体中，哪种元素的化合价变了？',
            '两种碳氧化物中的氧都按 −2 价计算。比较碳的化合价。',
          ],
          raw`$\ce{CO}$ 中碳为 $+2$ 价，生成 $\ce{CO2}$ 后变为 $+4$ 价。$\ce{CO}$ 在负极被氧化，电子可经外电路到达另一极。`
        )
      ),
      operate: bench(
        '复原一批气体的理论放电量',
        raw`只在模拟器中核算。致密陶瓷只传导 $\ce{O^2-}$，两室气体不混合。接通记录仪时按 $\ce{2CO + O2 -> 2CO2}$ 计算，忽略副反应，计至一种气体耗尽。每次调节都重算整批。`,
        {
          goal: raw`让外电路恰好转移 $8\ \mathrm{mmol}$ 电子，并使两种气体都无剩余。`,
          controls: [
            knob('左室 CO', ['1 mmol', '2 mmol', '3 mmol', '4 mmol', '5 mmol']),
            knob('右室 O₂', ['1 mmol', '2 mmol', '3 mmol']),
            knob('记录仪开关', ['断开', '接通']),
          ],
          picture: batch,
          meters: (v) => {
            const d = fuel(v)
            return [
              ['剩余 CO', d.remain + ' mmol'],
              ['剩余 O₂', d.oxygen + ' mmol'],
              ['生成 CO₂', d.used + ' mmol'],
            ]
          },
          check: (v) => {
            const d = fuel(v)
            if (!v[2]) return '陶瓷只能传导离子。先给电子接通外电路，两极反应才能持续进行。'
            if (d.remain) return '右室氧气先耗尽，左室还有 CO。检查两种气体投入量是否符合总反应的计量比。'
            if (d.oxygen) return '左室已经没有 CO，氧气仍有剩余。把实际用量与投入量分开看。'
            if (d.used !== 4) return '两种气体刚好用完。再看碳的升价数，由生成的 CO₂ 反推转移电子数。'
            return true
          },
          hints: [
            '先接通记录仪，再比较两边还有多少未划去的格子。',
            '每生成一个 CO₂，碳从 +2 价变到 +4 价。算出每个 CO 失去几个电子。',
            raw`用 $8\ \mathrm{mmol}$ 除以每个 CO 转移的电子数。再由总反应求恰好够用的氧气量。`,
          ],
          pass: '4 mmol CO 反应，失去 (4 × 2) mmol 电子。2 mmol O₂ 还原，得到 (2 × 4) mmol 电子。两种算法相互印证。',
          submit: '核准本批电量',
        }
      ),
      discover: scene(
        '一种离子怎样把两极反应连起来',
        raw`陶瓷中可以移动的是氧离子 $\ce{O^2-}$。氧气分子写成 $\ce{O2}$，右上角的电荷与右下角的原子数要分清。`,
        current,
        choice(
          '放电时，陶瓷中的氧离子净迁移方向如何？',
          ['从氧气极到 CO 极', '从 CO 极到氧气极，与电子同向', '停在原位，由电子穿过陶瓷'],
          [
            '在左边产生的氧离子到右边参与氧化。',
            'CO 变成 CO₂ 需要补入氧，右侧要消耗氧离子。',
            '题设陶瓷只传导氧离子，电子走外电路。',
          ],
          ['看哪一室含氧量减少，哪一室产物中多了氧。', '氧气得电子形成氧离子，CO 与氧离子反应生成 CO₂。'],
          raw`氧气极生成 $\ce{O^2-}$，$\ce{CO}$ 极消耗 $\ce{O^2-}$。在这张图中，氧离子由左向右，外电路电子由右向左。`
        ),
        choice(
          '两批气体分别达到理论放电上限。外电路转移电子的物质的量怎样比较？',
          ['相等', '甲多，甲的氧气更多', '乙多，乙的 CO 更多'],
          [
            '两批恰好能配对的反应量相同。',
            '甲的氧气有剩余，不能全部计入。',
            '乙的 CO 有剩余，不能全部计入。',
          ],
          [
            '每列上下各一格，恰好符合 CO 与氧气的配比。',
            '两批分别找会先用完的气体。比较实际有多少 CO 发生反应。',
          ],
          raw`甲的 $\ce{CO}$ 先用完。乙的 $\ce{O2}$ 先用完。两批都只能消耗 $3\ \mathrm{mmol}$ 的 $\ce{CO}$，各转移 $6\ \mathrm{mmol}$ 电子。`
        )
      ),
      derive: scene(
        '把氧离子和电子分别配平',
        '高温陶瓷中能移动的只有氧离子。先在每一极检查原子守恒与电荷守恒，再让两极交换的电子总数相等。',
        combine,
        numeric(
          '按图中负极反应，每个 CO 失去几个电子？',
          2,
          '个',
          '左边只有一个氧离子带电，右边二氧化碳不带电。两边总电荷要相等。',
          ['左边的总电荷数是 −2。', '每个电子带一个单位负电荷。'],
          raw`$\ce{CO + O^2- -> CO2 + 2e-}$。氧原子两边各两个，电荷数均为 $-2$。`
        ),
        numeric(
          '正极每个氧气分子变成两个氧离子，需要几个电子？',
          4,
          '个',
          '把氧气分子中的两个氧原子都算进去。',
          ['每个氧原子由零价降到 −2 价。', '一个氧气分子中的两个氧原子都得到电子。'],
          raw`$\ce{O2 + 4e- -> 2O^2-}$。电子在左边，正极发生还原。`
        ),
        choice(
          '按图中两个半反应式，怎样相加才能同时消去电子和氧离子？',
          ['负极式乘 2，再加正极式', '正极式乘 2，再加负极式', '直接相加，只消去 2 个电子'],
          [
            '两极交换的电子数均为四。',
            '这样正极要八个电子，负极只给两个。',
            '还有电子和氧离子不能抵消，总反应不完整。',
          ],
          ['先看负极给出、正极需要的电子数。', '把它们配到最小公倍数，再检查氧离子。'],
          raw`负极式乘 2 后，恰好生成四个电子、消耗两个氧离子。两式相加得 $\ce{2CO + O2 -> 2CO2}$。电子转移数只计一边。`
        )
      ),
      guide: scene(
        '改成碱性乙醇燃料电池',
        raw`某模型电池以 $\ce{KOH}$ 溶液为电解质。乙醇在负极完全氧化为碳酸根，正极只还原氧气。按碱性水溶液写电极式，忽略副反应。`,
        ethanol,
        numeric(
          '每个乙醇分子完全氧化，合计失去几个电子？',
          12,
          '个',
          '两个碳原子的化学环境不同。可以用平均化合价，但要计入两个碳。',
          [
            '乙醇中两个碳、六个氢、一个氧，整个分子不带电。',
            raw`设碳的平均化合价为 $x$，则 $2x+6-2=0$。再求碳酸根中碳的化合价。`,
            '求每个碳平均升高多少价，再乘碳原子数。',
          ],
          raw`乙醇中碳的平均化合价为 $-2$，碳酸根中碳为 $+4$ 价，共失 $2\times[4-(-2)]=12$ 个电子。`
        ),
        numeric(
          raw`负极式右边已有 $\ce{2CO3^2-}$ 和 $\ce{12e-}$，还可以补水。左边除一个乙醇分子外，应补几个 $\ce{OH-}$？`,
          16,
          '个',
          '右边既有电子，也有带负电的碳酸根。水不带电。',
          ['先把右边已知粒子的电荷数合计。', '两个碳酸根共带四个单位负电荷。氢氧根每个只带一个单位负电荷。'],
          raw`两边总电荷数均为 $-16$，再由氢原子数配水。$\ce{C2H5OH + 16OH- -> 2CO3^2- + 11H2O + 12e-}$。`
        ),
        numeric(
          '每消耗 1 mol 乙醇，正极理论消耗多少摩尔氧气？',
          3,
          'mol',
          '正极需要接收负极给出的全部电子。每个氧气分子中有两个氧原子。',
          ['看正极电极式中氧气与电子的系数。', '用乙醇给出的电子量除以每摩尔氧气所得电子量。'],
          raw`正极为 $\ce{O2 + 2H2O + 4e- -> 4OH-}$。相应的氧气量为 $12/4=3\ \mathrm{mol}$。`
        ),
        numeric(
          raw`若完全氧化 $0.030\ \mathrm{mol}$ 乙醇，整个电池净消耗多少摩尔 $\ce{OH-}$？`,
          0.12,
          'mol',
          '负极消耗的氢氧根有一部分由正极补回。',
          ['用同一份乙醇对应的两极反应相加。', '先求每摩尔乙醇对应的氢氧根净消耗量，再按实际乙醇量换算。'],
          raw`正极补回 $12$ 份，负极消耗 $16$ 份。净消耗 $\ce{OH-}$ 的量为 $0.030\times(16-12)=0.120\ \mathrm{mol}$。`
        )
      ),
    }
  }

  // A sodium inventory is counted in formula-unit equivalents. All symbols
  // denote host states, never liquid sodium or an attempt to plate the metal.
  function gate(x, y, h, on = true, col = 'azure') {
    return (
      panel(x - 10, y, 20, h, on ? col : graphite) +
      rep(Math.max(0, Math.floor((h - 5) / 11)), (j) =>
        on
          ? r(x - 7, y + 6 + 11 * j, 14, 3, ivory)
          : l(x - 5, y + 13 + 11 * j, x + 5, y + 6 + 11 * j, '#a5b8c1', 2)
      )
    )
  }
  function ions(x, y, n = 1, pitch = 25) {
    return rep(n, (j) => {
      const u = x + j * pitch
      return ball(u, y, 10, 'jade') + r(u - 5, y - 1, 10, 2, ink) + r(u - 1, y - 5, 2, 10, ink)
    })
  }
  {
    function model([m, k, q]) {
      const units = q + 1,
        charge = m === 2,
        limit = charge ? 4 : 2,
        n = m && k ? Math.min(units, limit) : 0
      const left = 2 + (charge ? n : -n)
      return { left, right: 6 - left, n, units, charge, mode: m, gate: !!k }
    }
    function rack(b, count, x = 40) {
      return g(
        x,
        86,
        rep(4, (j) => panel(-3, j * 29, 86, 8, b ? 'clay' : graphite)) +
          rep(6, (j) => {
            const a = 21 + (j % 2) * 35,
              y = 18 + (j >> 1) * 29
            return j < count ? ions(a, y) : o(a, y, 8, '#e8f3f4', gray, 1.5)
          })
      )
    }
    function battery(data, show) {
      const { mode, gate: open, charge, left, right, n } = data,
        running = n > 0 && show
      return (
        lineCircuit(34, 326, {
          top: 70,
          on: !!mode,
          source: charge,
          dir: charge ? -1 : 1,
          readout: mode ? '港灯' : '断开',
          flow: running,
        }) +
        panel(16, 75, 328, 121, steel) +
        chip(22, 81, 316, 109, '#e4f2f3') +
        gate(180, 70, 123, open) +
        rack(false, left, 39) +
        rack(true, right, 241) +
        collector(34, 64, 16, 126) +
        collector(326, 64, 16, 126, copper) +
        row(180, 112, 57, open ? 'Na⁺' : '阻断', open ? pine : brick, white, 15) +
        (running
          ? arrow(charge ? 233 : 127, 135, charge ? 127 : 233, 135, teal, 3, 10)
          : open
            ? dash(127, 135, 233, 135)
            : p('M167 124L193 147M167 147L193 124', brick, 3)) +
        t(71, 218, 'A 侧', edge, 15) +
        t(289, 218, 'B 侧', edge, 15) +
        t(180, 218, open ? '膜仅通 Na⁺' : '离子不通过', open ? pine : brick)
      )
    }
    function operate(v, done) {
      const m = model(v)
      return plate(
        `每个绿球表示零点一摩尔可迁移的钠。演算结束后 A 侧 ${m.left} 格，B 侧 ${m.right} 格。` +
          (m.n
            ? m.charge
              ? '电源负极接 A 侧，钠离子向 A 侧迁移。'
              : '对外放电，钠离子移向 B 侧。'
            : '本次没有持续电流。') +
          (done ? 'A 侧含 11.5 克可迁移的钠。' : ''),
        battery(m, true) +
          ions(31, 242) +
          t(187, 246, '每个绿球代表 0.10 mol 可迁移的钠', edge, 14) +
          t(55, 278, '设定电量', edge, 13) +
          counter(96, 265, m.units, 5, 'ochre', 19) +
          t(273, 278, '每格 9 650 C', edge, 13) +
          (done
            ? band(307, 'A 侧的 5 格共有 0.50 mol 钠，质量 11.5 g', true)
            : note('上图显示本次演算结束时两侧的储钠量', 308)),
        325
      )
    }
    function swap(i, done) {
      const ch = !!i
      return plate(
        (ch ? '外电源负端接 A，正端接 B。' : 'A 侧向外电路释放电子。') +
          (done ? (ch ? 'B 侧发生氧化，为充电阳极。' : 'B 侧得电子、接收钠离子。') : ''),
        battery({ mode: ch ? 2 : 1, charge: ch, left: 3, right: 3, gate: true, n: 1 }, done) +
          (done
            ? band(257, ch ? 'B 侧　NaB → B + Na⁺ + e⁻' : 'B 侧　B + Na⁺ + e⁻ → NaB', true)
            : note('绿球表示嵌入的钠，箭头将在核对后出现', 257)),
        274
      )
    }
    function hidden(i, done) {
      return plate(
        '起始 A 侧有两格钠，B 侧有四格。A 侧嵌入 Na⁺ 和电子时会转为 NaA。' +
          (done ? '充电时外电源负端供电子给 A。' : ''),
        battery(model(done ? [2, 1, 0] : [0, 1, 0]), done) +
          (done ? band(263, '电源负端供电子　A + Na⁺ + e⁻ → NaA', true) : note('希望 A 侧储存更多钠', 263)),
        281
      )
    }
    function double(i, done) {
      const k = i + Number(done)
      return plate(
        '膜只允许镁离子通过。右室电极消耗 0.18 摩尔电子。' +
          (k ? '一个镁离子携带两个单位正电荷。' : '') +
          (k >= 2 ? '镁离子净迁入右室。' : '') +
          (k === 3 ? '迁移量为 0.09 mol。' : ''),
        note('右侧因电极反应，每得 1 个电子', 24) +
          t(180, 51, '溶液中正电荷数减少 1', edge, 14) +
          panel(20, 81, 320, 82, steel) +
          chip(26, 87, 308, 70, ice) +
          gate(180, 74, 97) +
          t(61, 110, '左室', edge) +
          t(299, 110, '右室', edge) +
          row(180, 115, 66, 'Mg²⁺', pine, white, 16) +
          (k >= 2 ? arrow(70, 138, 290, 138, teal, 3, 11) : dash(70, 138, 290, 138, teal)) +
          spark(316, 64, 1, 20, 9) +
          arrow(316, 35, 316, 52, brick) +
          t(96, 204, '1 mol Mg²⁺', edge) +
          t(178, 204, '对应', edge, 13) +
          t(270, 204, k ? '2 mol 电子' : '? mol 电子', k ? pine : edge) +
          (k === 3 ? band(248, '跨膜镁离子为 (0.18 ÷ 2) mol', true) : note('只比较所带电荷的绝对值', 250)),
        266
      )
    }
    function tanks(i, done) {
      const k = i + Number(done)
      if (k < 3)
        return plate(
          '钒液流电池充电。电源负极接左室，正极接右室。' +
            (k ? '右室氧化生成五价钒的离子。' : '') +
            (k === 2 ? '质子从右室净迁入左室。' : ''),
          lineCircuit(47, 313, { top: 73, source: true, dir: -1, flow: !!k }) +
            panel(14, 85, 332, 91, steel) +
            chip(20, 91, 320, 79, '#f1f4ec') +
            collector(47, 67, 19, 96) +
            collector(313, 67, 19, 96) +
            gate(180, 77, 98) +
            t(110, 115, 'V³⁺ / V²⁺', ink, 15) +
            t(243, 115, 'VO²⁺ / VO₂⁺', ink, 15) +
            (k === 2 ? arrow(269, 146, 91, 146, teal, 3, 9) : dash(91, 146, 269, 146, gray)) +
            row(180, 137, 47, 'H⁺', pine, white) +
            t(53, 202, '左室', edge) +
            t(308, 202, '右室', edge) +
            t(180, 202, '仅 H⁺ 可跨膜', edge, 14) +
            row(
              180,
              239,
              334,
              k ? '右室　VO²⁺ + H₂O → VO₂⁺ + 2H⁺ + e⁻' : '放电　VO₂⁺ + 2H⁺ + e⁻ → VO²⁺ + H₂O',
              k ? brick : edge,
              k ? warm : ice,
              14
            ) +
            note(
              k === 2
                ? '本次充电量为 17 370 C，F = 96 500 C/mol'
                : k
                  ? '图中均按充电方向表示'
                  : '上图接充电电源，下式给出放电方向',
              271
            ),
          288
        )
      return plate(
        '右室充电反应生成两份氢离子，有一份向左室迁移。' + (k === 4 ? '右室氢离子浓度升高 0.20 mol/L。' : ''),
        note('按充电时右室生成 1 mol 电子计', 25) +
          t(180, 64, 'VO²⁺ + H₂O → VO₂⁺ + 2H⁺ + e⁻', ink, 15) +
          row(80, 102, 116, '右室生成', edge, white) +
          ions(194, 98, 2, 59) +
          arrow(194, 115, 194, 136, teal) +
          arrow(253, 115, 253, 136, teal) +
          t(194, 157, '迁出', brick) +
          t(253, 157, '留下', pine) +
          note('每个绿球为 1 mol H⁺', 190) +
          t(180, 226, '外电路转移 0.180 mol 电子', edge, 14) +
          (k === 4
            ? band(266, '浓度升高 0.180 ÷ 0.90 = 0.20 mol/L', true)
            : note('右室溶液体积恒为 0.90 L', 266)),
        286
      )
    }

    islandMissions['C12-2'] = {
      title: '栈桥储能间',
      crew: 'cell',
      brief: '从岸电给备用电池回充，把钠送回指定材料',
      intro:
        '栈桥夜灯改由岸电供电，撤下的备用电池还要守下一班。请把钠送回原来的储存位置，留足下一次放电的储备。',
      observe: scene(
        '把放电反应倒过来',
        raw`用 $\ce{A}$、$\ce{B}$ 代表两种储钠材料，$\ce{NaA}$ 和 $\ce{NaB}$ 表示嵌入钠后的状态。放电时 A 侧发生 $\ce{NaA -> A + Na+ + e-}$。要让它重新储钠。`,
        hidden,
        choice(
          '充电时，怎样给 A 侧提供所需电子？',
          ['接外电源负极，使 A 侧发生还原', '接外电源正极，使 A 侧继续氧化', '断开外电路，只让膜传递电子'],
          [
            '逆向反应消耗电子，由外电源负极供给。',
            '继续氧化会使更多钠离子从 A 侧脱出。',
            '离子膜不能替代电子通路。',
          ],
          ['先把放电时 A 侧的式子反向书写。', '电子应在反应物一边，哪一端能送出电子？'],
          raw`充电时 $\ce{A + Na+ + e- -> NaA}$。A 侧接电源负极，得到电子，作阴极。材料储存的是嵌入态的钠。`
        )
      ),
      operate: bench(
        '给栈桥留出下一班的电量',
        raw`模型起始时 A、B 侧分别储有 $0.20$、$0.40\ \mathrm{mol}$ 钠。两侧容量各 $0.60\ \mathrm{mol}$。每转移 $1\ \mathrm{mol}$ 电子，伴随 $1\ \mathrm{mol}$ 的 $\ce{Na+}$ 跨膜。取 $F=96500\ \mathrm{C/mol}$，钠为 $23\ \mathrm{g/mol}$。忽略副反应和瞬时电流。`,
        {
          goal: '使 A 侧可迁移的钠达到 11.5 g。每次更改设置都从起始状态重算，某侧钠用完或储满即自动截止。',
          controls: [
            knob('外电路', ['断开', '对灯放电', '接岸电充电']),
            knob('离子膜', ['阻断', '仅通 Na⁺']),
            knob('设定电量', ['9 650 C', '19 300 C', '28 950 C', '38 600 C', '48 250 C']),
          ],
          picture: operate,
          meters: (v) => {
            const m = model(v)
            return [
              ['实际通过电量', 9650 * m.n + ' C'],
              [
                '记录',
                !m.mode ? '未接通' : !m.gate ? '无持续电流' : m.units > m.n ? '提前截止' : '达到设定电量',
              ],
            ]
          },
          check: (v) => {
            const m = model(v)
            if (!m.mode) return '外电路还没接通。要增加 A 侧的钠，应使放电反应正向进行还是逆向进行？'
            if (!m.gate) return '隔膜把两室的离子通路截断了。检查内电路。'
            if (!m.charge) return '给灯供电使 A 侧 NaA 中的钠脱出，观察绿球数的变化。'
            if (m.units > m.n) return 'B 侧能迁出的钠已经全部转移。检查目标是否需要把 A 侧储满。'
            if (m.left < 5) return '方向正确，A 侧储钠量还不够。把目标质量先换成钠的物质的量，再减起始量。'
            if (m.left > 5) return 'A 侧已储满，超过本班需要。算一算应补充的量。'
            return true
          },
          hints: [
            '图中绿球总数固定。盯住 A 侧，选使绿球增加的电路和膜。',
            raw`目标储钠量为 $\dfrac{11.5}{23}\ \mathrm{mol}$，扣除 A 侧本来就有的 $0.20\ \mathrm{mol}$。`,
            raw`每转移 $0.10\ \mathrm{mol}$ 钠离子，对应电量 $0.10F=9650\ \mathrm C$。`,
          ],
          pass: raw`A 侧需要补入 $(0.50-0.20)\ \mathrm{mol}$ 的钠。充电时 $\ce{Na+}$ 从 B 到 A，所需电量为 $0.30F=28950\ \mathrm C$。`,
          submit: '验收储钠量',
        }
      ),
      discover: scene(
        '同一块材料换了什么角色',
        '看 B 侧正在发生的反应。每个图都是某一时刻的状态，绿色圆球表示材料中可迁移的钠。',
        swap,
        choice(
          raw`放电时 A 侧释放电子，膜内 $\ce{Na+}$ 的净迁移方向和 B 侧的反应类型是什么？`,
          ['A 到 B，B 侧还原', 'B 到 A，B 侧还原', 'A 到 B，B 侧氧化'],
          [
            'B 侧同时接收钠离子和电子。',
            '放电时钠离子从 NaA 中脱出，B 侧才是嵌入的一侧。',
            'A 侧失电子，B 侧得到电子。',
          ],
          ['电子经过港灯后到达哪一侧？', 'B 变成 NaB，除了电子还要接收什么？'],
          raw`$\ce{B + Na+ + e- -> NaB}$。放电时 B 侧得电子，作正极。膜内只有钠离子通过。`
        ),
        choice(
          '现在接入外电源，B 侧接正端。充电时它作哪一极？',
          ['阳极，NaB 失电子', '阴极，NaB 失电子', '阴极，B 得电子'],
          [
            '充电时 B 侧发生氧化。',
            '电极反应类型与名称不符。发生氧化的是阳极。',
            '这是 B 侧放电时的还原方向。',
          ],
          ['先将 B 侧放电的反应式反向。', '失电子是氧化，发生氧化的电极叫阳极。'],
          raw`充电时 $\ce{NaB -> B + Na+ + e-}$，B 侧接电源正端，作阳极。判断阴极和阳极要看当前反应。`
        )
      ),
      derive: scene(
        '跨膜的离子数一定等于电子数吗',
        raw`另一座两室电解槽只有 $\ce{Mg^2+}$ 能跨膜。右室每得到一个电子，就由电极反应消耗一个一价阳离子。已知外电路转移 $0.18\ \mathrm{mol}$ 电子，不考虑其他载流方式。`,
        double,
        numeric(
          '1 mol 镁离子和多少摩尔电子所带的总电荷量大小相等？',
          2,
          'mol',
          '离子的物质的量还要乘电荷数的绝对值。',
          ['看元素符号右上角。', '一个镁离子带两个单位正电荷。'],
          raw`$1\ \mathrm{mol}$ 的 $\ce{Mg^2+}$ 所带电荷与 $2\ \mathrm{mol}$ 电子所带电荷大小相等，正负相反。`
        ),
        choice(
          '为保持两室电中性，镁离子应净移向哪一侧？',
          ['移向右室', '移向左室', '不用迁移，导线中的电子足够'],
          [
            '右室因还原消耗正电荷，需补入正电荷。',
            '镁离子再迁出会使右室的正电荷缺口更大。',
            '电子经过导线到电极，并不能代替电解质中的离子迁移。',
          ],
          ['先只看右室的电极反应。', '右室消耗阳离子，需补哪个符号的电荷？'],
          raw`右室消耗一价阳离子，溶液中正电荷减少。膜只让 $\ce{Mg^2+}$ 通过，故它由左室净迁入右室。`
        ),
        numeric(
          '右室需补入多少摩尔镁离子？',
          0.09,
          'mol',
          '比较的是两种载流粒子携带的电荷量。',
          [
            '一个二价阳离子可以补偿两个一价阳离子的电荷。',
            raw`设跨膜量为 $n$，则 $2nF=0.18\ \mathrm{mol}\times F$。`,
          ],
          raw`$n(\ce{Mg^2+})=0.18/2=0.090\ \mathrm{mol}$。若只有一种离子跨膜，$|z|n_\text{离子}=n(\ce{e-})$。`
        )
      ),
      guide: scene(
        '钒液流电池里，产酸量与净增量',
        raw`酸性钒液流电池放电时，左室 $\ce{V^2+ -> V^3+ + e-}$，右室 $\ce{VO2^+ + 2H+ + e- -> VO^2+ + H2O}$。现在反向充电，只允许 $\ce{H+}$ 跨膜。两室体积各恒为 $0.90\ \mathrm L$，忽略副反应、其他电离平衡和水的迁移。取 $F=96500\ \mathrm{C/mol}$。`,
        tanks,
        choice(
          '充电时，右室电极附近的反应怎样改变氢离子的量？只看电极反应。',
          [
            raw`放出 $1\ \mathrm{mol}$ 电子，生成 $2\ \mathrm{mol}$ 的 $\ce{H+}$`,
            raw`得到 $1\ \mathrm{mol}$ 电子，消耗 $2\ \mathrm{mol}$ 的 $\ce{H+}$`,
            raw`放出 $1\ \mathrm{mol}$ 电子，只生成 $1\ \mathrm{mol}$ 的 $\ce{H+}$`,
          ],
          ['给定放电式反写即可。', '这是放电时的还原反应。', '平衡电荷还要计入两种含钒离子的电荷差。'],
          ['右室接电源正极，应失去电子。', '把给出的放电式左右对调，保留系数。'],
          raw`充电时右室为阳极，$\ce{VO^2+ + H2O -> VO2^+ + 2H+ + e-}$。式中每生成两个氢离子，同时有一个电子转移。`
        ),
        choice(
          '为了维持电中性，充电时质子净迁移方向如何？',
          ['从右室到左室', '从左室到右室', '不必迁移，右室已产酸'],
          [
            '左室的三价钒被还原，正电荷减少，需要补入质子。',
            '右室因氧化净增加正电荷，不能再向右补入正电荷。',
            '只算产酸忽略了两室各自的电荷变化。',
          ],
          ['在左室把放电反应倒写。', '每个三价钒变成二价钒，左室少了一个单位正电荷。'],
          raw`左室 $\ce{V^3+ + e- -> V^2+}$，溶液正电荷减少。$\ce{H+}$ 从右室迁入左室，跨膜量与电子量相等。`
        ),
        numeric(
          raw`若充电电量为 $17370\ \mathrm C$，从右室迁出多少摩尔 $\ce{H+}$？`,
          0.18,
          'mol',
          '跨膜量由电量决定。电极附近生成的氢离子并非全部要跨膜。',
          ['用电量除以法拉第常数，换算电子量。', '质子是一价离子。'],
          raw`$n(\ce{H+})_\text{迁出}=n(\ce{e-})=\dfrac{17370}{96500}=0.180\ \mathrm{mol}$。`
        ),
        numeric(
          raw`完成这次充电，右室 $\ce{H+}$ 的浓度升高多少摩尔每升？`,
          0.2,
          'mol/L',
          '先合并化学反应和跨膜迁移造成的量变，再用右室体积求浓度变化。',
          ['每放出一份电子，右室生成两份质子，迁出一份。', '右室只占一室的体积。'],
          raw`$\Delta n(\ce{H+})=2\times0.180-0.180=0.180\ \mathrm{mol}$，故 $\Delta c(\ce{H+})=0.180/0.90=0.20\ \mathrm{mol/L}$。`
        )
      ),
    }
  }

  // A sealed process model for coulometry. Surface thickness and bubble
  // symbols identify the process, not a scale for mass or amount of gas.
  {
    const current = [1, 2, 4],
      duration = [48.25, 96.5, 193]
    function run([c, a, b]) {
      const I = current[a],
        time = duration[b],
        Q = I * time
      return { I, time, Q, ring: !!c, deposit: (Q / 96500) * 0.75 * 108000 }
    }
    function hoop(x, y, good, gas = false, d = 3) {
      return g(
        x,
        y,
        panel(-5, -69, 10, 47, steel) +
          panel(-9, -71, 18, 10, graphite) +
          o(0, 0, 27, steel[2], ink, 2.5) +
          o(0, 0, 20, '#eaf5f5', ink, 1.7) +
          arc(0, 0, 24, 201, 303, steel[4], 3) +
          arc(0, 0, 24, 20, 110, steel[1], 2.7) +
          (good
            ? o(0, 0, 29 + d / 2, 'none', edge, d + 2) +
              o(0, 0, 29 + d / 2, 'none', pearl[4], d) +
              arc(0, 0, 18.5, 0, 360, white, 2)
            : '') +
          (gas
            ? spread(
                [
                  [30, -14],
                  [38, -24],
                  [24, -37],
                ],
                ([u, v], i) => o(u, v, 3 + i, white, blue, 1.5)
              )
            : '')
      )
    }
    function bath(ring, show, n = 0.5) {
      const sign = ring ? 1 : -1
      return (
        lineCircuit(74, 286, { top: 71, source: true, sign, dir: -sign, flow: show }) +
        vessel(180, 188, 302, 111, 0.84, 'water', '', false) +
        hoop(74, 139, show && ring, show && !ring, 2 + n * 4) +
        collector(286, 70, 33, 107, zinc) +
        (show && !ring
          ? panel(260 - n * 6, 98, 9 + n * 6, 79, pearl) +
            panel(303, 98, 7 + n * 6, 79, pearl) +
            r(264 - n * 6, 176, 41 + 2 * n * 6, 4, white)
          : '') +
        (show && ring
          ? rep(8, (j) => r(269, 101 + j * 9, ((j % 3) + 1) * (1 + n * 1.85), 6.5, '#eaf5f5'))
          : '') +
        (show ? arrow(ring ? 247 : 124, 141, ring ? 124 : 247, 141, teal, 3, 9) : dash(124, 141, 247, 141)) +
        row(185, 126, 65, 'Ag⁺', edge, white, 16) +
        t(76, 211, show && ring ? '圆环　析银' : '惰性圆环', show && ring ? pine : edge) +
        t(286, 211, show && !ring ? '银板　析银' : '银板', show && !ring ? brick : edge)
      )
    }
    function timer(x, y, value) {
      const a = (value / 193) * Math.PI * 2 - Math.PI / 2
      return (
        panel(x - 18, y - 29, 12, 10, graphite) +
        panel(x + 6, y - 29, 12, 10, steel) +
        o(x, y, 21, ivory, ink, 2.5) +
        rep(12, (j) => g(x, y, r(-1, -18, 2, j % 3 ? 3 : 5, edge), j * 30)) +
        arc(x, y, 17, -90, -90 + (360 * value) / 193, teal, 4) +
        l(x, y, x + 14 * Math.cos(a), y + 14 * Math.sin(a), brick, 2.6) +
        dot(x, y, 3, ink)
      )
    }
    function trial(v, done) {
      const m = run(v),
        n = m.Q / 772
      return plate(
        '惰性圆环在左，银板在右。' +
          (m.ring ? '圆环接负端，银在圆环表面析出。' : '银板接负端，银析在银板上，惰性圆环析氧。') +
          `本次电流 ${m.I} 安，通过 ${m.time} 秒。` +
          (done ? '圆环镀上 162 毫克银。' : ''),
        bath(m.ring, true, n) +
          panel(19, 236, 125, 36, steel) +
          chip(25, 242, 113, 24, ink) +
          counter(31, 247, m.I, 4, 'jade', 13) +
          t(111, 259, m.I + ' A', mint) +
          timer(214, 255, m.time) +
          t(292, 260, m.time + ' s', edge, 15) +
          (done
            ? band(305, '有效电子 1.50 mmol，圆环增重 162 mg', true)
            : note('镀层和气泡为局部放大示意', 304)),
        321
      )
    }
    function first(i, done) {
      return plate(
        '银板接电源正端，惰性圆环接负端。' + (done ? '银离子在圆环上得到电子。' : ''),
        bath(true, done) +
          (done ? band(254, '阴极　Ag⁺ + e⁻ → Ag', true) : note('两极之间是含银离子的溶液', 254)),
        272
      )
    }
    function branches(i, done) {
      const k = i + Number(done)
      return plate(
        '银板为阳极，只发生银的溶解。圆环为阴极，只有四分之三的电量用于析银。' +
          (k ? '每四份电子析出三份银。' : '') +
          (k === 2 ? '银板同时溶入四份银离子，溶液中净增一份银离子。' : ''),
        note('每格表示 1 mmol 电子所对应的过程', 24) +
          rep(2, (j) => {
            const y = 66 + j * 84
            return (
              t(43, y + 7, j ? '阴极' : '阳极', edge) +
              rep(4, (a) => {
                const x = 106 + 64 * a,
                  side = j && a === 3
                return (
                  panel(x - 25, y - 18, 50, 37, side ? 'clay' : steel) +
                  chip(x - 21, y - 14, 42, 29, white) +
                  (k
                    ? t(x, y + 6, side ? '其他' : j ? 'Ag' : 'Ag⁺', side ? brick : edge, 14)
                    : spark(x, y, 1, 15, 9))
                )
              }) +
              t(181, y + 46, j ? '75% 用于析银' : '全部电量用于银失电子', edge, 13)
            )
          }) +
          (k === 2
            ? band(238, '银离子增加 4 份，消耗 3 份，净增 1 份', true)
            : note(k ? '银离子来去的份数相同吗？' : '阳极和阴极各通过 4 mmol 电子', 237)),
        254
      )
    }
    function steps(i, done) {
      const k = i + Number(done)
      return plate(
        '某二价金属离子在阴极得电子析出金属。电流 3 安，时间 965 秒，效率三分之二。' +
          (k ? '电量 2895 库。' : '') +
          (k >= 2 ? '有效电子 0.020 摩尔。' : '') +
          (k === 3 ? '析出金属 0.010 摩尔。' : ''),
        note('M²⁺ + 2e⁻ → M', 24) +
          row(80, 68, 107, '3.00 A') +
          t(154, 68, '×', edge, 17) +
          row(234, 68, 106, '965 s') +
          t(303, 68, '＝', edge, 15) +
          dash(309, 81, 309, 106) +
          arrow(309, 106, 269, 106, teal) +
          row(181, 111, 155, k ? '2 895 C' : '? C', k ? pine : edge, k ? fog : white) +
          arrow(181, 125, 181, 151, edge) +
          t(255, 143, '÷ F', edge) +
          (k ? row(182, 179, 173, '0.030 mol 电子', edge, ice) : row(182, 179, 173, '总电子量')) +
          (k >= 2
            ? rep(3, (j) => spark(126 + j * 54, 214, 1, 20, 12)) +
              l(223, 201, 244, 226, brick, 2.7) +
              dim(114, 232, 192, 232, teal) +
              note('每个球代表 0.010 mol 电子', 261)
            : note('电流效率 2/3，只算用于析出 M 的电量', 236)) +
          (k === 3
            ? band(294, '0.020 mol 电子能还原 0.010 mol M²⁺', true)
            : note(k >= 2 ? '每析出 1 mol 金属，需要 2 mol 电子' : 'F = 96 500 C/mol', 291)),
        311
      )
    }
    function linked(i, done) {
      const k = i + Number(done)
      return plate(
        '甲乙电解槽串联，甲阳极氧气标准状况体积 22.4 毫升。乙阴极有两种反应。' +
          (k ? '甲阳极放出 4 毫摩尔电子。' : '') +
          (k >= 2 ? '乙阴极析锌消耗 3 毫摩尔电子，析出 97.5 毫克锌。' : '') +
          (k >= 3 ? '其余电量可生成 0.50 毫摩尔氢气。' : '') +
          (k === 4 ? '实际通电 386 秒。' : ''),
        lineCircuit(31, 329, { top: 91, source: true, sign: -1, dir: 1 }) +
          p('M123 101V72H237V101', ink, 4) +
          arrow(217, 72, 142, 72, honey, 3, 10) +
          t(180, 66, 'e⁻', brick) +
          rep(2, (j) => {
            const x = j ? 277 : 77
            return (
              vessel(x, 176, 137, 78, 0.84, 'water', '', false) +
              collector(j ? 237 : 31, 85, 14, 81) +
              collector(j ? 329 : 123, 85, 14, 81) +
              t(j ? 237 : 31, 197, '阳极', brick, 13) +
              t(j ? 329 : 123, 197, '阴极', pine, 13) +
              t(x, 145, j ? '乙' : '甲', edge, 17)
            )
          }) +
          bubbles(48, 153, 6, blue) +
          bubbles(311, 153, 5, blue) +
          panel(315, 113, 7, 53, zinc) +
          t(180, 139, '串联', edge, 14) +
          t(85, 228, k ? 'O₂　1.00 mmol' : 'O₂　22.4 mL', edge) +
          t(273, 228, '析锌效率 75%', edge) +
          (k
            ? rep(4, (a) => spark(38 + 26 * a, 263)) +
              t(180, 269, '＝', edge, 17) +
              rep(4, (a) => spark(233 + a * 26, 263)) +
              (k >= 2 ? dim(225, 277, 293, 277, teal) + dim(302, 277, 320, 277, brick) : '')
            : note('两槽无并联支路，气体体积按标准状况给出', 262)) +
          (k
            ? band(
                306,
                [
                  '',
                  '每个球代表 1 mmol 电子，串联同电量',
                  '乙　3 mmol 电子析出 1.5 mmol 锌，97.5 mg',
                  'H₂　0.50 mmol，标准状况 11.2 mL',
                  '总电量 386 C，通电 386 s',
                ][k],
                true
              )
            : ''),
        323
      )
    }

    islandMissions['C12-3'] = {
      title: '潮尺镀银台',
      crew: 'belt',
      brief: '给潮位计触环镀上定量的银，核对电量损耗',
      intro:
        '咸雾损伤了潮位计的导电触环。银镀层太薄容易磨穿，过厚又卡住浮标。请在工艺模拟器上选出符合要求的电镀方案。',
      observe: scene(
        '银要长在哪一侧',
        raw`触环导电且不参与反应。镀液中有足量 $\ce{Ag+}$。银板接直流电源正极，圆环接负极。`,
        first,
        choice(
          '按图中接线，电子从电源负极流到圆环。圆环上可能发生的目标反应是什么？',
          [raw`$\ce{Ag+ + e- -> Ag}$`, raw`$\ce{Ag -> Ag+ + e-}$`, '银离子沿导线进入圆环，不发生电子转移'],
          [
            '银离子得到电子后才成为金属银。',
            '这是银失去电子，发生在接电源正极的银板上。',
            '导线中移动的是电子。银离子从溶液到达电极表面。',
          ],
          ['电镀层的成分是金属银。', '要把正一价的银变成零价，电子应放在反应式哪边？'],
          raw`接电源负极的圆环为阴极，发生还原。$\ce{Ag+}$ 在表面得到电子，形成金属银。`
        )
      ),
      operate: bench(
        '同时满足镀层、电流和时限',
        raw`模型中，任一侧作阴极时析银电流效率均为 $75\%$，其余电量不改变阴极质量。银作阳极只溶解，惰性环作阳极只析氧。取 $F=96500\ \mathrm{C/mol}$，银为 $108\ \mathrm{g/mol}$。`,
        {
          goal: raw`使圆环增重 $162\ \mathrm{mg}$。设备电流不得超过 $2.0\ \mathrm A$，用时不超过 $120\ \mathrm s$。每次重算同一只新环。`,
          controls: [
            knob('电源正端', ['接圆环', '接银板']),
            knob('恒定电流', ['1 A', '2 A', '4 A']),
            knob('通电时间', ['48.25 s', '96.5 s', '193 s']),
          ],
          picture: trial,
          meters: (v) => {
            const m = run(v)
            return [
              ['析银位置', m.ring ? '圆环' : '银板'],
              ['总电量', m.Q + ' C'],
              ['用于析银的电量', m.Q * 0.75 + ' C'],
            ]
          },
          check: (v) => {
            const m = run(v)
            if (!m.ring) return '银析在了银板一侧。要让圆环表面发生还原，哪一端应向圆环送电子？'
            if (m.I > 2) return '这一档超过设备允许的电流。总电量相同也要检查电流限值。'
            if (m.time > 120) return '通电时间太长。试用允许范围内较大的电流缩短时间。'
            if (m.deposit < 162 - 1e-8) return '可用于析银的电量还不够。核对毫克和克的换算，并考虑电流效率。'
            if (m.deposit > 162 + 1e-8) return '圆环上的银多于目标值。换算成电子量时，留意银离子的电荷数。'
            return true
          },
          hints: [
            '圆环应为阴极。要沉积银，先使它接到能提供电子的一端。',
            raw`把 $162\ \mathrm{mg}$ 换成克，除以银的摩尔质量。每摩尔银需要一摩尔电子。`,
            raw`有效电量为 $0.75It$。使它等于 $n(\ce{Ag})F$，并检查电流和时间上限。`,
          ],
          pass: raw`银板接正端。总电量 $2\times96.5=193\ \mathrm C$，用于析银的电子为 $1.50\ \mathrm{mmol}$，故圆环增重 $162\ \mathrm{mg}$。`,
          submit: '检查镀层',
        }
      ),
      discover: scene(
        '同样的电量，两个电极质量变化也相同吗',
        raw`银板作阳极，只发生 $\ce{Ag -> Ag+ + e-}$。阴极析银的电流效率是 $75\%$。副反应不涉及银，忽略其他损失。外电路转移 $4\ \mathrm{mmol}$ 电子。`,
        branches,
        numeric(
          '阴极能析出多少毫摩尔银？',
          3,
          'mmol',
          '先把到达阴极的总电子量分给析银反应和其他反应。',
          ['每四份电量中只有三份用于析银。', '每个银离子只需得到一个电子。'],
          raw`析银所用的电子为 $4\times75\%=3\ \mathrm{mmol}$，对应 $3\ \mathrm{mmol}$ 银。`
        ),
        numeric(
          '镀液中的银离子净增加多少毫摩尔？',
          1,
          'mmol',
          '正端的银板溶解补充银离子，阴极析银又消耗银离子。',
          ['银板上全部电量都用于银失去电子。', '用阳极溶入的银离子量减去阴极消耗量。'],
          raw`阳极给出 $4\ \mathrm{mmol}$ 电子，同时生成 $4\ \mathrm{mmol}$ 银离子。阴极只消耗其中相当于 $3\ \mathrm{mmol}$ 的量。故镀液中净增 $1\ \mathrm{mmol}$ 银离子。`
        )
      ),
      derive: scene(
        '从电流表推到产物量',
        raw`另一个槽中 $\ce{M^2+ + 2e- -> M}$，恒定电流 $3.00\ \mathrm A$，通电 $965\ \mathrm s$。析出金属的电流效率为 $\dfrac{2}{3}$。取 $F=96500\ \mathrm{C/mol}$。`,
        steps,
        numeric(
          '通过电解槽的总电量是多少库仑？',
          2895,
          'C',
          '安培表示每秒通过多少库仑的电荷。总电量还没分给各个反应。',
          [raw`$1\ \mathrm A=1\ \mathrm{C/s}$。`, '恒定电流乘通电时间。'],
          raw`恒流时 $Q=It=3.00\times965=2895\ \mathrm C$。`
        ),
        numeric(
          '只用于析出金属 M 的电子是多少摩尔？',
          0.02,
          'mol',
          '法拉第常数把电量换成电子量，之后还要考虑电流效率。',
          ['总电子量等于总电量除以每摩尔电子所带电量的绝对值。', raw`有效电子量为 $\eta Q/F$。`],
          raw`总电子量为 $2895/96500=0.030\ \mathrm{mol}$。乘 $\dfrac23$ 后，目标反应用去 $0.020\ \mathrm{mol}$ 电子。`
        ),
        numeric(
          '阴极上实际析出多少摩尔金属 M？',
          0.01,
          'mol',
          '电流效率已经用过，要再看每个离子需要几个电子。',
          ['金属离子从正二价变成零价。', '把有效电子量按每两个电子还原一个离子分组。'],
          raw`$n(\ce{M})=0.020/2=0.010\ \mathrm{mol}$。一般地，每摩尔产物消耗 $z$ 摩尔电子时，$n=\dfrac{\eta It}{zF}$。`
        )
      ),
      guide: scene(
        '两座串联槽，各有一份电流效率',
        raw`甲、乙两槽串联，电流恒为 $1.00\ \mathrm A$。甲的惰性阳极只由水生成 $\ce{O2}$，干燥后折合标准状况为 $22.4\ \mathrm{mL}$。乙阴极由 $\ce{Zn^2+}$ 析锌的电流效率为 $75\%$，其余电量用于析氢。取 $V_\mathrm m=22.4\ \mathrm{L/mol}$，$F=96500\ \mathrm{C/mol}$，忽略气体损失。`,
        linked,
        numeric(
          '由甲的氧气量，求通过乙槽的总电子量，单位为毫摩尔。',
          4,
          'mmol',
          '两槽串联，电量相同。算甲的电量时不要使用乙的效率。',
          [
            '标准状况下，22.4 mL 氧气是 1 mmol。',
            '每个水中的氧由 −2 价升到零价。一个氧气分子中有两个氧原子。',
          ],
          raw`甲阳极 $\ce{2H2O -> O2 + 4H+ + 4e-}$。$1.00\ \mathrm{mmol}$ 氧气对应 $4.00\ \mathrm{mmol}$ 电子。串联时乙槽通过的电量也对应这么多电子。`
        ),
        numeric(
          raw`乙槽析出锌的质量是多少毫克？锌的摩尔质量为 $65\ \mathrm{g/mol}$。`,
          97.5,
          'mg',
          '先扣除乙槽中用于析氢的电量，再看锌离子的电荷数。',
          [
            '乙槽四份电量中，三份用于析锌。',
            raw`每毫摩尔锌是 $65\ \mathrm{mg}$，形成它需要 $2\ \mathrm{mmol}$ 电子。`,
          ],
          raw`有效电子 $4\times75\%=3\ \mathrm{mmol}$。由 $\ce{Zn^2+ + 2e- -> Zn}$，析锌 $1.5\ \mathrm{mmol}$，质量为 $1.5\times65=97.5\ \mathrm{mg}$。`
        ),
        numeric(
          '乙阴极生成的氢气折合标准状况为多少毫升？',
          11.2,
          'mL',
          '留给氢气的是未用于析锌的电量。别把电子量直接当氢气量。',
          ['氢气占用的电量占总电量的四分之一。', '每生成一个氢气分子，需两个电子。'],
          raw`剩下 $1.00\ \mathrm{mmol}$ 电子用于析氢，生成 $0.50\ \mathrm{mmol}$ 氢气，标准状况下为 $11.2\ \mathrm{mL}$。`
        ),
        numeric(
          '这次串联电解持续了多少秒？',
          386,
          's',
          '计时由通过电路的总电量决定。两个槽的电量不应叠加。',
          ['总电子量要先换成摩尔。', raw`用 $t=n(\ce{e-})F/I$。`],
          raw`总电量为 $0.00400\times96500=386\ \mathrm C$。电流为 $1.00\ \mathrm A$，故用时 $386\ \mathrm s$。`
        )
      ),
    }
  }

  // C12 · A movable bracket and two independent breaks in the galvanic
  // circuit. A dry coupon can be electrically bonded yet share no ionic path.
  {
    function site([material, bond, wet, n]) {
      const live = !!(bond && wet),
        protect = !!(live && material)
      return {
        bond: !!bond,
        wet: !!wet,
        z: !!material,
        n: n + 1,
        live,
        protect,
        stock: protect ? 0.4 * (n + 1) : 0,
      }
    }
    function section(y = 156) {
      return crisp(
        r(0, 0, 360, y, '#eff8ed') +
          // Distant breakwater, stepped tide line and the concrete sill.
          rep(12, (j) => {
            const x = j * 30,
              m = [7, 16, 33, 23, 30, 21, 11, 8, 15, 22, 28, 17][j]
            return (
              r(x, y - m, 30, m, '#c3dbd3') +
              r(x + 4, y - m - 4, 26, 4, '#d4e5db') +
              r(x, y - 6, 30, 6, '#a9c8bd')
            )
          }) +
          r(0, y, 360, 116, '#c9ebee') +
          r(0, y + 55, 360, 61, '#b8e0df') +
          rep(
            10,
            (j) => r(36 * j, y, 36, 3, '#76adb3') + r(36 * j + 6, y + 3 + (j % 2) * 3, 17, 2, '#fcfffa')
          ) +
          rep(15, (j) => r(12 + ((j * 47) % 315), y + 24 + ((j * 17) % 76), 9 + (j % 3) * 6, 2, '#e7f7f2')) +
          rep(
            13,
            (j) =>
              r(j * 28, 258 + (j % 3) * 2, j === 12 ? 24 : 28, 11, '#96b6ae') +
              r(j * 28, 258 + (j % 3) * 2, 22, 3, '#d0ddd0')
          ) +
          r(0, 269, 360, 4, edge)
      )
    }
    function shutter(corroding = false) {
      return (
        panel(246, 86, 76, 169, steel, 6) +
        rep(2, (j) => panel(259 + j * 28, 103, 22, 141, steel)) +
        rep(5, (j) => {
          const y = 104 + 31 * j
          return panel(241, y, 86, 10, steel) + rep(2, (u) => ball(249 + 70 * u, y + 5, 3.9, zinc))
        }) +
        panel(240, 76, 88, 18, graphite) +
        r(246, 79, 74, 3, '#bccfc9') +
        panel(271, 68, 26, 14, steel) +
        ball(284, 73, 5, gold) +
        (corroding
          ? rep(9, (j) =>
              r(243 + ((j * 7) % 16), 172 + 8 * j, 4 + (j % 3) * 2, 5, j % 2 ? '#b44a2c' : '#e18041')
            )
          : '')
      )
    }
    function hanger(x, y, d) {
      const left = x - 54
      return (
        panel(left, y, 108, 10, steel) +
        panel(x - 8, y - 6, 16, 12, steel) +
        ball(x, y - 2, 4, gold) +
        rep(4, (j) => {
          const cx = left + 6 + j * 25
          return j < d.n
            ? panel(cx, y + 9, 21, 39, d.z ? zinc : copper) +
                r(cx + 6, y + 15, 6, 26, d.z ? pearl[4] : copper[4]) +
                ball(cx + 10, y + 11, 3, steel)
            : r(cx + 3, y + 2, 13, 5, graphite[1])
        })
      )
    }
    function sea(d, show = true) {
      const hi = d.wet ? 179 : 84,
        active = d.live && show
      return (
        section() +
        shutter(active && !d.protect) +
        p(`M82 ${hi}V42H160M200 42H284V71`, ink, 6) +
        p(`M82 ${hi}V42H160M200 42H284V71`, steel[2], 2.5) +
        hanger(82, hi, d) +
        (d.bond
          ? panel(154, 35, 52, 14, steel) + r(162, 37, 36, 4, copper[4])
          : panel(153, 34, 17, 16, steel) + panel(190, 34, 17, 16, steel) + r(177, 31, 6, 23, '#bc6647')) +
        t(180, 21, d.bond ? '金属导带' : '中间绝缘', d.bond ? pine : brick) +
        row(279, 132, 59, '铁闸', edge, white) +
        row(d.wet ? 82 : 186, d.wet ? 249 : 111, 82, d.n + ' 片' + (d.z ? '锌' : '铜'), edge, white) +
        t(11, 149, '液面', edge, 13, 'start') +
        (active
          ? rep(2, (j) => {
              const from = j ? 212 : 91,
                to = j ? 276 : 146
              return (
                arrow(d.z ? from : to, 42, d.z ? to : from, 42, honey, 3, 10) +
                t((from + to) / 2, 30, 'e⁻', brick)
              )
            }) +
            row(187, 183, 78, '溶解氧', pine, white) +
            arrow(187, 193, d.protect ? 238 : 35 + 25 * d.n, 212, teal, 2.5, 8) +
            row(186, 241, 71, d.protect ? 'Zn²⁺' : 'Fe²⁺', brick, warm) +
            arrow(d.protect ? 32 + 25 * d.n : 238, 224, d.protect ? 152 : 222, 237, brick, 2, 7)
          : row(180, 218, 88, '含氧水', edge, '#ecfafa', 14))
      )
    }
    function test(v, done) {
      const d = site(v)
      return plate(
        `左侧 ${d.n} 片${d.z ? '锌' : '铜'}片，${d.wet ? '浸没' : '离水'}，与右侧铁闸之间${d.bond ? '导通' : '绝缘'}。` +
          (d.live
            ? d.protect
              ? '电子从锌片到铁闸，溶解氧在铁表面被还原。'
              : '电子从铁闸到铜片，铁失去电子。'
            : '两金属之间没有形成完整的原电池。') +
          (done ? '三片锌共可提供 1.2 mol 电子。' : ''),
        sea(d) +
          note('示意刚接入时的过程，箭头表示净迁移方向', 295) +
          (done
            ? band(326, '三片锌理论上可提供 1.20 mol 电子', true)
            : t(180, 325, '每片 13 g　已装 ' + 13 * d.n + ' g', edge, 14)),
        343
      )
    }
    function check(i, done) {
      const d = site([i ? 1 : 0, 1, i ? 0 : 1, 1])
      return plate(
        i
          ? '铁闸与锌片已用导带连接，但锌片高于液面。' + (done ? '未形成离子通路。' : '')
          : '铜片、铁闸接通且都浸在同一中性含氧水中。' + (done ? '电子由铁闸流到铜片。' : ''),
        sea(d, done) +
          (done
            ? band(303, i ? '离子通路不完整，锌片无法持续供电子' : '铁为负极，铜片会促进铁的腐蚀', true)
            : note(i ? '空气中的锌片与水完全隔开' : '两种金属都有一部分与水接触', 305)),
        320
      )
    }
    function crack(done) {
      return plate(
        '两件铁制品分别放置。一件有锌层且局部划伤，另一件的锌层已耗尽。' +
          (done ? '左边的锌可以向铁供电子。' : ''),
        note('同一中性含氧水环境，忽略钝化', 24) +
          rep(2, (j) => {
            const x = 11 + j * 176
            return (
              chip(x, 51, 162, 71, '#d4eff1') +
              r(x, 51, 162, 3, '#659aa9') +
              rep(4, (k) => r(x + k * 39 + 9, 57 + (k % 2) * 4, 18, 2, white)) +
              panel(x, 120, 162, 57, steel) +
              (j ? '' : panel(x, 105, 61, 16, zinc) + panel(x + 101, 105, 61, 16, zinc)) +
              t(x + 81, 155, '铁', ink, 16) +
              t(x + 81, 205, j ? '锌层已经耗尽' : '锌层有划痕', edge) +
              (done && !j
                ? arrow(x + 28, 116, x + 60, 134, brick) +
                  t(x + 30, 145, 'e⁻', ink, 14) +
                  arrow(x + 134, 116, x + 102, 134, brick) +
                  t(x + 132, 145, 'e⁻', ink, 14)
                : '') +
              (done && j
                ? rep(5, (k) => r(x + 54 + 11 * k, 119 + (k % 2) * 3, 7, 6, k % 2 ? brick : rust))
                : '')
            )
          }) +
          (done
            ? band(248, '有锌且电接触良好时，暴露的铁仍可受保护', true)
            : note('假设两种表面彼此分开，不在同一电路中', 248)),
        267
      )
    }
    function water(i, done) {
      const k = i + Number(done)
      return plate(
        '左侧铁在中性水膜下变为二价铁。右侧溶解氧得电子，生成氢氧根。' +
          (k ? '铁每个原子失两个电子。' : '') +
          (k >= 2 ? '每个氧气分子得四个电子。' : '') +
          (k === 3 ? '两个铁原子对应一个氧气分子。' : ''),
        note('中性水膜下的两个微区', 24) +
          p('M16 113C36 37 315 37 344 113Z', blue, 1.6, '#d1eff0') +
          panel(12, 113, 336, 56, steel) +
          arrow(72, 131, 72, 86, brick, 2.4, 9) +
          t(79, 83, 'Fe²⁺', brick, 14) +
          t(260, 40, 'O₂', edge, 15) +
          arrow(260, 49, 260, 100, pine) +
          t(306, 107, 'OH⁻', pine, 14) +
          arrow(101, 143, 256, 143, honey, 3, 11) +
          label(179, 136, 'e⁻', ink, 15) +
          row(
            180,
            204,
            261,
            k ? 'Fe → Fe²⁺ + 2e⁻' : 'Fe → Fe²⁺ + ? e⁻',
            k ? brick : edge,
            k ? warm : white,
            15
          ) +
          row(
            180,
            242,
            314,
            k >= 2 ? 'O₂ + 2H₂O + 4e⁻ → 4OH⁻' : 'O₂ + 2H₂O + ? e⁻ → 4OH⁻',
            k >= 2 ? pine : edge,
            k >= 2 ? fog : white,
            15
          ) +
          (k === 3
            ? band(286, '2Fe + O₂ + 2H₂O → 2Fe²⁺ + 4OH⁻', true)
            : note('只计初始的电极反应，暂不计后续沉淀', 286)),
        306
      )
    }
    function impressed(i, done) {
      const k = i + Number(done)
      return plate(
        '辅助电极在左，待保护铁管在右，两者浸在同一电解质中。' +
          (k ? '辅助电极接电源正极，铁管接负极。' : '') +
          (k >= 2 ? '向铁管供给 0.080 mol 电子。' : '') +
          (k >= 3 ? '平均电流 2.00 A。' : '') +
          (k === 4 ? '断开电解质通路后保护中断。' : ''),
        (k
          ? lineCircuit(61, 297, { top: 88, source: true, sign: -1, dir: 1, flow: k !== 4 })
          : p('M61 92V32H131M229 32H297V92', ink, 4) + row(180, 38, 88, '直流电源', edge, white)) +
          panel(17, 99, 326, 111, steel) +
          chip(23, 104, 314, 100, ice) +
          collector(61, 79, 25, 115, graphite) +
          panel(291, 74, 12, 59, steel) +
          panel(190, 125, 131, 46, steel, 4) +
          rep(2, (j) => panel(204 + j * 93, 120, 14, 56, graphite)) +
          t(258, 154, '铁管', ink, 15) +
          t(79, 75, '辅助电极', edge, 13, 'start') +
          (k === 4
            ? panel(149, 88, 20, 116, 'clay') + t(167, 67, '绝缘板', brick, 13)
            : k
              ? arrow(171, 135, 96, 135, teal, 2, 7) +
                t(133, 126, '阴离子', edge, 13) +
                arrow(96, 163, 171, 163, teal, 2, 7) +
                t(133, 185, '阳离子', edge, 13)
              : row(137, 158, 82, '电解质', edge, ice)) +
          note(k === 4 ? '绝缘板完全分隔两侧溶液' : '两极浸在同一电解质中', 235) +
          (k
            ? band(
                271,
                [
                  '',
                  '铁管接负端作为阴极',
                  '还原 0.020 mol O₂ 需要 0.080 mol 电子',
                  '7 720 C ÷ 3 860 s = 2.00 A',
                  '离子通路断开，保护电流不能持续',
                ][k],
                true
              )
            : note('选择能持续向铁管供电子的接法', 271)),
        290
      )
    }

    islandMissions['C12-4'] = {
      title: '咸水闸检修坞',
      crew: 'belt',
      brief: '把保护片接入闸门，在限重内撑到下一轮检修',
      intro:
        '潮水磨掉了闸门边角的防护层。下一轮停航检修还有一段时间，闸外没有电源。请用坞里的金属片保护浸在水下的铁闸。',
      observe: scene(
        '划伤以后，保护还在吗',
        raw`中性含氧水中，锌比铁容易失去电子。图中两件铁制品分别放置，左边剩下的锌与铁紧密接触。忽略钝化。`,
        (_, done) => crack(done),
        choice(
          '左侧铁面露出后，附近的锌还可能怎样影响划痕处的铁？',
          ['锌先失电子，可抑制铁的氧化', '只要铁已露出，附近的锌就不再起作用', '铁先失电子，反过来保护锌'],
          [
            '锌能通过金属接触处向铁输送电子。',
            '隔绝水的作用局部失效，仍要检查锌与铁构成的原电池。',
            '在题给环境中锌更容易被氧化。',
          ],
          [
            '比较两张剖面图，看裸露铁面附近还保留哪一种导体。',
            '如果两种金属和共同的电解质构成原电池，哪一极先失电子？',
          ],
          '完整镀层可以隔绝水和氧气。划伤后，剩下的锌还可作牺牲阳极，使铁成为受保护的阴极。锌耗尽后这项保护也会消失。'
        )
      ),
      operate: bench(
        '给闸门装上牺牲阳极',
        raw`模型中闸门材料按铁计。中性含氧水中，失电子倾向按 $\ce{Zn}>\ce{Fe}>\ce{Cu}$ 排列。锌只转化为 $\ce{Zn^2+}$，氧气中的氧由零价降为 $-2$ 价。每片 $13.0\ \mathrm g$，锌按 $65\ \mathrm{g/mol}$ 计。忽略自腐蚀、钝化与其他损耗。`,
        {
          goal: raw`在检修期内，用保护片为铁闸表面还原 $0.25\ \mathrm{mol}$ 氧气提供全部电子。支架限重 $40\ \mathrm g$。要保证两条导电通路完整。`,
          controls: [
            knob('片材', ['铜片', '锌片']),
            knob('连接处', ['绝缘', '金属导带']),
            knob('保护片位置', ['干燥离水', '浸入水中']),
            knob('安装片数', ['1 片', '2 片', '3 片', '4 片']),
          ],
          picture: test,
          meters: (v) => {
            const d = site(v)
            return [
              ['支架负荷', 13 * d.n + ' g'],
              ['导带上电子来源', !d.live ? '两者间无持续电流' : d.z ? '锌片' : '铁闸'],
              ['保护片可供电子', scalar(d.stock) + ' mol'],
            ]
          },
          check: (v) => {
            const d = site(v)
            if (!d.bond) return '离子能在水里移动，电子还需要一条从保护片到铁闸的通路。检查连接处。'
            if (!d.wet) return '保护片在水面以上。它与铁闸之间的离子通路在哪里？'
            if (!d.z) return '现在铁闸在向铜送出电子，闸门会受到腐蚀。应选择比铁更容易氧化的金属。'
            if (13 * d.n > 40) return '供电子方向正确，但支架超重。按所需电子量算最少片数。'
            if (d.stock < 1) return '已组成保护电路，但锌会在检修前耗尽。核对每个氧气分子得到几个电子。'
            return true
          },
          hints: [
            '先让更容易失电子的金属与铁闸电接触，再让两者都接触同一电解质。',
            '一个氧气分子含两个氧原子，每个氧原子由零价降至 −2 价。',
            raw`每片锌可供 $\dfrac{13}{65}\times2$ mol 电子。用需要的电子量除以每片供应量，片数向上取整。`,
          ],
          pass: raw`还原 $0.25\ \mathrm{mol}$ 氧气需要 $1.00\ \mathrm{mol}$ 电子。每片锌可提供 $0.40\ \mathrm{mol}$，三片共 $39\ \mathrm g$，可覆盖本轮需要。`,
          submit: '确认闸门保护方案',
        }
      ),
      discover: scene(
        '只接导带为什么还会失效',
        '把供电子的金属、外部电接触、溶液中的离子通路三件事分开查。仍按前述中性含氧水环境，忽略钝化。',
        check,
        choice(
          '维修员换成铜片，位置和导带都合格。现在谁是原电池的负极？',
          ['铁闸', '铜片', '两者都不是，必须另接电源'],
          [
            '铁比铜更容易氧化。',
            '金属片装在保护架上，不能决定它一定是负极。',
            '两种金属接触同一电解质，可以自发形成原电池。',
          ],
          ['先放下“保护片”这个名称，只比较铁与铜。', '原电池负极发生氧化，向外电路输送电子。'],
          raw`$\ce{Fe -> Fe^2+ + 2e-}$。铜片成为还原反应的场所，裸露的铁是负极。这样的接法可能加剧铁的腐蚀。`
        ),
        choice(
          '现在改用锌片并保持导带接通，退潮后锌片完全干燥离水。为什么保护电流不能持续？',
          ['两金属间的离子通路中断', '锌刚离开水面就变得比铁不活泼', '电子原本需要通过水进入铁闸'],
          [
            '干燥锌片没有接触与铁闸相通的电解质。',
            '问题出在回路是否闭合，不能据此改变活动性排序。',
            '电子经导带移动，水中移向两极的是离子。',
          ],
          ['先确认导带是否还在。', '原电池要持续工作，除了金属内的电子移动，还要能在电解质中传递电荷。'],
          '导带完整仅能保证外部电接触。锌片离开共同电解质，内电路被切断，锌片不能继续为水中的铁提供保护电流。'
        )
      ),
      derive: scene(
        '从局部两极推到铁的损失',
        raw`没有外加保护时，铁表面两个区域可在中性含氧水膜下形成微小原电池。只考虑铁变为 $\ce{Fe^2+}$ 和氧气变为 $\ce{OH-}$ 的过程。`,
        water,
        numeric(
          '负极每失去一个铁原子，金属内送出几个电子？',
          2,
          '个',
          '题目限定初始氧化产物为二价铁，不按最终铁锈中铁的价态计算。',
          ['铁单质中铁为零价。', '变成二价铁离子，化合价升高两价。'],
          raw`$\ce{Fe -> Fe^2+ + 2e-}$。铁原子成为离子进入溶液，金属在负极区损失。`
        ),
        numeric(
          raw`正极反应为 $\ce{O2 + 2H2O}$ 得电子生成 $\ce{4OH-}$。需补入几个电子？`,
          4,
          '个',
          '检查氢氧根数目和两边的总电荷。',
          ['水和氧气都不带电。', '四个氢氧根合计带四个单位负电荷。'],
          raw`中性含氧环境下，$\ce{O2 + 2H2O + 4e- -> 4OH-}$。正极附近可因生成氢氧根而碱性增强。`
        ),
        numeric(
          '若这两个电极反应共消耗 0.060 mol 氧气，对应最初有多少摩尔铁失去电子？',
          0.12,
          'mol',
          '铁提供的电子总数应等于氧气接受的电子总数。',
          ['先求氧气获得的电子量。', '每个铁原子只能提供其中的两个电子。'],
          raw`$2n(\ce{Fe})=4n(\ce{O2})$，故 $n(\ce{Fe})=0.120\ \mathrm{mol}$。二价铁离子还会参与后续沉淀、氧化等反应。`
        )
      ),
      guide: scene(
        '有外电源时，改用阴极保护',
        raw`一段铁管浸在通气的中性水中，拟用直流电源和惰性辅助电极保护。假设铁管表面只发生氧气的还原，电子全部由电源供给。$F=96500\ \mathrm{C/mol}$。`,
        impressed,
        choice(
          '怎样接线才能抑制铁管的氧化？',
          ['铁管接电源负端，辅助电极接正端', '铁管接正端，让铁管失去电子', '两者都接负端，不接电源正端'],
          [
            '负端向铁管提供电子，铁管成为阴极。',
            '这会使铁管处在发生氧化的一侧。',
            '电源两端需要通过电极和电解质闭合回路。',
          ],
          ['目标是让铁管保持在发生还原的一侧。', '找能持续向铁管输送电子的一端。'],
          '外加电流阴极保护由电源提供电子，辅助电极作阳极。若换成无外源的牺牲阳极保护，则由活泼金属失电子。'
        ),
        numeric(
          '保护期间铁管表面共还原 0.020 mol 氧气，电源应向铁管供给多少摩尔电子？',
          0.08,
          'mol',
          '环境仍是中性含氧水。换了供电子的来源，氧气还原的计量关系不变。',
          ['由氧的化合价变化确定电子数。', '一个氧气分子中含有两个氧原子。'],
          raw`由 $\ce{O2 + 2H2O + 4e- -> 4OH-}$，所需电子为 $4\times0.020=0.080\ \mathrm{mol}$。`
        ),
        numeric(
          '若这段过程持续 3 860 s，平均保护电流是多少安培？',
          2,
          'A',
          '用电子量乘法拉第常数换成总电量，再除以时间。',
          ['安培等于库仑每秒。', raw`平均电流 $I=Q/t$。`],
          raw`$Q=0.080\times96500=7720\ \mathrm C$，平均电流 $7720/3860=2.00\ \mathrm A$。`
        ),
        choice(
          '有人用不透离子的绝缘板把两侧溶液完全分隔，导线接法不变。忽略瞬时效应，后果如何？',
          ['保护电流不能持续', '保护电流翻倍，因为少了离子干扰', '仍能保护，电子直接穿过绝缘板'],
          [
            '电解质中的载流通路被切断。',
            '电流持续需要两部分通路都闭合。',
            '绝缘板不提供电子通路，电子也不能代替溶液中的离子迁移。',
          ],
          ['沿一圈回路依次检查导线、电极、电解质。', '两侧的电荷还能够由离子迁移来补偿吗？'],
          '外加电流法也要求回路完整。隔板若只能阻止液体混合却允许合适的离子通过，结论可能不同。'
        )
      ),
    }
  }
})()
