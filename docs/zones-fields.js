'use strict'
;(() => {
  // The workshops share the island's apparatus and drawing primitives. Each
  // instrument below supplies its own model, readouts and success conditions.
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
    pal,
    rep,
    p,
    l,
    o,
    ellipse,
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
    dash,
    arrow,
    vec,
    dim,
    brace,
    grid,
    axis,
    curve,
    xy,
    arc,
    arcArrow,
    pixels,
    tile,
    ball,
    panel,
    shelf,
    split,
    caption,
  } = islandInk
  const tex = String.raw
  const plate = (title, body, height = 208, background = '#f2f8f6') =>
    fieldPlate(title, body, height, background)
  const lesson = (title, lead, figure, ...steps) => ({ title, lead, figure, steps })
  const bench = (title, lead, spec) => ({ title, lead, mount: harborWorkshop(spec) })
  const control = (name, labels, start = 0) => ({ name, labels, start })
  // Keep each distractor together with the reasoning it addresses, even when
  // the player shuffles the choices and revisits a previous attempt.
  function choose(prompt, correct, wrong1, wrong2, hints, why) {
    const pairs = [correct, wrong1, wrong2]
    return { prompt, options: pairs.map((a) => a[0]), feedback: pairs.map((a) => a[1]), hints, why }
  }
  const fill = (prompt, answer, unit, feedback, hints, why, decimals) => ({
    prompt,
    answer,
    unit,
    feedback,
    hints,
    why,
    decimals,
  })
  const rounded = (n, d = 2) => String(+n.toFixed(d))
  const signed = (n, d = 2) => {
    const value = rounded(Math.abs(n), d)
    return value === '0' ? value : (n < 0 ? '−' : '+') + value
  }
  // Colours reinforce the shape of a charge sign, never replace it.
  function mark(x, y, q, c = white, k = 4) {
    return l(x - k, y, x + k, y, c, 2.3) + (q > 0 ? l(x, y - k, x, y + k, c, 2.3) : '')
  }
  function bead(x, y, q, a = 13) {
    const c = q > 0 ? 'clay' : q < 0 ? 'azure' : 'slate'
    return ball(x, y, a, c) + (q ? dot(x, y, 0.61 * a, pal(c)[1]) + mark(x, y, q, white, 0.31 * a) : '')
  }
  const suspended = (x, y, base) =>
    crisp(
      r(x - 4, y, 8, base - y, ink) + r(x - 2, y, 4, base - y - 1, ice) + r(x - 2, y, 2, base - y - 2, white)
    ) + panel(x - 15, base - 7, 30, 8, 'slate')
  const wire = (x, y, u, v) => l(x, y, u, v, ink, 4.4) + l(x, y, u, v, '#76a6aa', 1.8)
  const tick = (x, y, c = teal) => o(x, y, 10, c, 'none', 0) + p(`M${x - 5} ${y}l4 4 7-9`, white, 2.5)

  function conductor(x, y, width, q) {
    const n = Math.max(2, Math.round(width / 30))
    return (
      panel(x, y, width, 13, q > 0 ? 'clay' : 'azure') +
      rep(n, (j) => mark(x + ((j + 0.5) * width) / n, y + 6.5, q, ink, 3))
    )
  }

  // Circuit symbols retain the exact topology; physical gauges are separate.
  const branch = (d, c = ink, w = 2.4) => p(d, c, w)
  function resistor(x, y, name, width = 55, vertical = false, c = ink) {
    const w = vertical ? 23 : width,
      h = vertical ? width : 23
    return (
      `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" fill="${ivory}" stroke="${c}" stroke-width="2"/>` +
      t(x, y + 5, name, c)
    )
  }
  const meter = (x, y, name, c = ink, radius = 17) =>
    o(x, y, radius, white, c, 2.1) + caption(x, y + 5, name, c)
  const node = (x, y) => dot(x, y, 4, ink)
  const dcSource = (x, y) =>
    r(x - 13, y - 8, 26, 16, '#f2f8f6') +
    l(x - 14, y, x - 5, y, ink, 2.4) +
    l(x + 6, y, x + 14, y, ink, 2.4) +
    l(x - 5, y - 16, x - 5, y + 16, ink, 2.6) +
    l(x + 6, y - 8, x + 6, y + 8, ink, 4) +
    t(x - 19, y - 8, '+', brick)
  const connector = (x, y, c = ink) => o(x, y, 4.4, white, c, 2.4)
  function needle(x, y, radius, frac, color = brick) {
    return (
      arrow(x, y, ...xy(x, y, radius, 210 + 120 * Math.max(0, Math.min(1, frac))), color, 2.2, 8) +
      o(x, y, 5, ivory, ink, 2.1) +
      dot(x, y, 2, gray)
    )
  }

  // Positive z points out of the page (dot); negative z into it (cross).
  function zMark(x, y, out = true, c = blue, a = 6) {
    const r = a * 0.53
    return (
      o(x, y, a, 'none', c, 1.35) +
      (out
        ? dot(x, y, a * 0.36, c)
        : l(x - r, y - r, x + r, y + r, c, 1.45) + l(x - r, y + r, x + r, y - r, c, 1.45))
    )
  }
  function fieldPatch(x, y, w, h, out = false, dx = 30, dy = 30) {
    const cols = Math.max(1, Math.floor(w / dx)),
      rows = Math.max(1, Math.floor(h / dy))
    let art = r(x, y, w, h, out ? '#e3f1fb' : '#e1f2ee')
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < cols; i++) {
        art += zMark(x + ((i + 0.5) * w) / cols, y + ((j + 0.5) * h) / rows, out, '#75a4a5', 5)
      }
    return art
  }

  function sourceHead(x, y, c = teal, angle = 0) {
    return g(
      x,
      y,
      panel(-34, -17, 24, 34, 'slate') +
        panel(-13, -12, 9, 24, 'ochre') +
        crisp(r(-5, -8, 5, 16, ink) + r(-3, -6, 3, 12, c) + rep(3, (i) => r(-29, -9 + i * 8, 10, 3, ink))),
      angle
    )
  }
  function waveTrain(x, y, w, period, h, c, phase = 0) {
    return curve(
      (i) => [x + i, y - h * Math.sin((2 * Math.PI * i) / period + phase)],
      0,
      w,
      c,
      2.1,
      Math.ceil((w / period) * 35)
    )
  }

  function coil(x, y, n = 5, spacing = 13, c = ink, angle = 0) {
    return g(
      x,
      y,
      p('M0 0' + rep(n, () => `a${spacing / 2} ${0.74 * spacing} 0 0 1 ${spacing} 0`), c, 2.2),
      angle
    )
  }

  function acSource(x, y, radius = 16) {
    return (
      o(x, y, radius, ivory, ink, 2.2) +
      waveTrain(x - radius * 0.66, y, radius * 1.32, radius * 1.32, radius * 0.31, teal)
    )
  }
  // Winding counts in schematic symbols distinguish the coils. Rated ratios
  // appear as separate labels so the wires remain legible at phone size.
  function transformer(x, y, h, n, m) {
    let art =
      l(x - 2.6, y - 5, x - 2.6, y + h + 5, gray, 2.6) + l(x + 2.6, y - 5, x + 2.6, y + h + 5, gray, 2.6)
    for (const [j, count] of [n, m].entries()) {
      const part = h / count,
        w = Math.min(10, part * 0.82)
      art += p(
        `M${x + (j ? 18 : -18)} ${y}` + rep(count, () => `a${w} ${part / 2} 0 0 ${1 - j} 0 ${part}`),
        j ? teal : rust,
        2.4
      )
    }
    return art
  }

  // P09 · Electrostatics
  {
    function rod(x, y, q) {
      return (
        panel(x - 33, y - 8, 66, 16, q > 0 ? 'clay' : 'azure') +
        rep(3, (j) => mark(x + (j - 1) * 20, y, q, '#123444', 3.2))
      )
    }
    function mountedPair(y, left, right, joined, bar = 0, side = 0) {
      let art = shelf(93, y + 30, 267, 8, 'sand')
      for (const x of [123, 237]) art += suspended(x, y + 10, y + 31)
      if (joined) art += wire(123, y, 237, y)
      art += bead(123, y, left, 20) + bead(237, y, right, 20)
      if (bar) art += rod(side ? 307 : 53, y, bar)
      return art
    }
    // +1 means positive on the left ball, −1 means negative.
    const leftSign = ([rodSign, side]) => (rodSign === side ? -1 : 1)
    function induction(v, done) {
      const [pole, side, cut] = v,
        q = leftSign(v),
        sign = pole ? -1 : 1
      let art = caption(180, 19, '靠近带电棒') + t(123, 36, '甲') + t(237, 36, '乙')
      art += mountedPair(60, q, -q, true, sign, side)
      art += dash(16, 108, 344, 108, light)
      art += caption(
        180,
        129,
        done ? '棒已移走，两球已断开' : cut ? '先断开两球的连线' : '先把棒移走',
        done ? teal : ink
      )
      art += mountedPair(159, cut ? q : 0, cut ? -q : 0, !cut, cut && !done ? sign : 0, side)
      if (done) art += tick(310, 159)
      return plate(
        '上图为棒靠近时的两球，下图为先做一次操作后的状态。甲在左，乙在右，球面的正负号仅表示净电性。',
        art,
        209
      )
    }
    function metal(i, done) {
      const x = 182,
        y = 105
      let art = rod(52, y, 1) + t(52, y + 34, '正电棒', brick)
      art += panel(122, 45, 148, 118, 'slate', 6)
      if (i) art += r(137, 60, 118, 88, ink) + r(139, 62, 114, 84, ivory)
      art += caption(196, 25, i ? '封闭金属壳' : '实心导体')
      if (done || i) {
        for (let j = 0; j < 3; j++) {
          const cy = y + 32 * (j - 1)
          art += mark(129, cy, -1, white, 3.4) + mark(261, cy, 1, white, 3.4)
        }
      }
      art += dot(x, y, 3, i ? ink : white) + t(x + 14, y - 7, 'P', i ? ink : white)
      art += t(
        197,
        188,
        done ? 'P 点合场强为零' : i ? 'P 在无电荷的空腔内' : 'P 在金属材料内',
        done ? teal : ink
      )
      return plate(
        `正电棒在${i ? '封闭金属空壳' : '实心金属块'}外。P 在${i ? '无电荷的空腔' : '金属材料'}中。`,
        art,
        203
      )
    }
    function ledger(i, done) {
      const final = i > 0 || done,
        charge = i === 2 && done
      let art =
        mountedPair(56, charge ? -1 : 0, charge ? 1 : 0, false) + t(123, 23, charge ? '甲 −1.6 nC' : '甲')
      art += t(237, 23, charge ? '乙 +3.2 nC' : '乙')
      art += arrow(153, 56, 207, 56, blue) + t(180, 42, '电子', blue)
      art += caption(49, 62, '连接前')
      if (!charge)
        art += dot(123, 56, 12, ink) + dot(237, 56, 12, ink) + t(123, 61, '?', white) + t(237, 61, '?', white)
      if (i === 1 && done) art += t(304, 137, '甲增加', teal) + t(304, 157, '2.4 nC', teal)
      art += caption(49, 157, '平衡时') + mountedPair(152, 1, final ? 1 : 0, true)
      art += t(121, 121, '+0.80 nC', brick) + t(237, 121, final ? '+0.80 nC' : '待测', final ? brick : ink)
      return plate('相同的甲、乙两球接通后，电子从甲向乙净转移。平衡后甲带正 0.80 纳库。', art, 202)
    }
    islandMissions['P09-1'] = {
      title: '双球静电室',
      crew: 'cell',
      brief: '不接触带电棒，给两只金属球留下相反电荷。',
      intro: '观测舱里的静电计要用一正一负两只球校准。带电棒不能直接接触金属球，试试控制两球之间的连线。',
      observe: lesson(
        '哪里来的电子',
        '甲、乙是两个中性金属球，由细金属线相连，与大地绝缘。把正电棒靠近甲，始终不接触。',
        (_, done) =>
          plate(
            '正电棒在左靠近甲，甲与右侧的乙用金属线相连。',
            mountedPair(89, done ? -1 : 0, done ? 1 : 0, true, 1) +
              caption(123, 53, '甲') +
              caption(237, 53, '乙') +
              t(53, 62, '正电棒', brick) +
              (done ? arrow(213, 66, 147, 66, blue) + t(180, 40, '电子', blue) : '') +
              t(180, 161, done ? '电子经金属线转移' : '两球与大地绝缘'),
            184
          ),
        choose(
          '正电棒靠近的过程中，哪些粒子通过连线净移动？',
          ['电子由乙流向甲', '正电棒吸引自由电子，甲得到一些电子。'],
          ['电子由甲流向乙', '电子带负电，受到指向正电棒的吸引力。'],
          ['正离子由甲流向乙', '金属中的正离子在各自的平衡位置附近振动，能沿连线移动的是自由电子。'],
          [
            '把棒和两球看成两个系统，观察它们是否接触。',
            '金属内能大范围移动的带电粒子是电子。',
            '电子带负电，正电棒在甲的外侧。',
          ],
          '甲带负电、乙带正电，两球的总电荷仍为零。外来的棒只改变电荷分布。达到静电平衡后，电子不再定向移动。'
        )
      ),
      operate: bench(
        '留住两种电荷',
        '每次从相连的中性金属球重新开始。棒不碰球，两球绝缘支撑，忽略细连线带走的电荷。',
        {
          goal: '最后棒要移走，连线也要断开。让左球甲带负电、右球乙带正电。',
          controls: [
            control('棒的电性', ['正电', '负电']),
            control('从哪侧靠近', ['甲侧', '乙侧'], 1),
            control('接下来先做什么', ['移走棒', '断开连线']),
          ],
          picture: induction,
          meters: (v) => [
            ['棒靠近时电子净转移', leftSign(v) < 0 ? '乙 → 甲' : '甲 → 乙'],
            ['两球总电荷', '0'],
          ],
          check: (v) =>
            !v[2]
              ? '棒移走时两球仍相连，多余电子会沿连线返回。怎样把它们留在一侧？'
              : leftSign(v) > 0
                ? '现在是乙得到电子。想让甲得到电子，可以改变棒的位置或电性。'
                : true,
          hints: [
            '要让甲显负电，它得比原来多一些电子。',
            '正电棒吸引电子，负电棒排斥电子。先观察靠近时的转移方向。',
            '保持棒的位置时断开连线，才能阻止移棒后的电子回流。',
          ],
          pass: '甲得到电子，乙失去等量电子。在外场仍存在时断开连线，两球各自的净电荷就能保留下来。',
          submit: '移走棒并验电',
        }
      ),
      discover: lesson(
        '先后顺序改变了什么',
        '正电棒靠近甲。甲、乙由金属线连接，起初均不带电，两球与大地绝缘。',
        (_, done) =>
          plate(
            '对照两组，只交换移棒与断线的顺序。',
            caption(180, 24, '先断线，再移棒') +
              mountedPair(55, done ? -1 : 0, done ? 1 : 0, false) +
              (done ? t(303, 60, '异号', teal) + t(303, 166, '中性', teal) : '') +
              dash(25, 105, 335, 105, light) +
              caption(180, 130, '先移棒，再断线') +
              mountedPair(161, 0, 0, false),
            212
          ),
        choose(
          '两种顺序下，最终甲、乙的电荷量代数和怎样？',
          ['两次都为零', '两球与棒、与大地都没有交换电荷。'],
          ['先断线的一组总电荷为负', '只看甲会漏掉乙因失去电子而增加的正电荷。'],
          ['先移棒的一组总电荷为正', '棒与球之间有间隙，移走棒不会把球上的电子带走。'],
          ['只圈出甲、乙和连线。', '检查每个步骤有没有电子穿过这个系统的边界。'],
          '先断线会留下等量异号电荷，先移棒则两球重新中和。两组的电荷分布不同，总量同样守恒。'
        )
      ),
      derive: lesson(
        '金属怎样屏蔽静电场',
        '正电棒静止在金属外，等到静电平衡。图中的正负号只表示表面局部电性。',
        metal,
        choose(
          '实心金属内的 P 点为什么不可能还存在非零合场强？',
          ['否则自由电子还会定向移动', '定向移动会继续改变电荷分布，未达到静电平衡。'],
          ['因为金属内部没有带电粒子', '金属里有自由电子和正离子。电中性指正负电荷的代数和为零。'],
          ['因为正电棒在 P 点产生的场强消失了', '外部电荷仍在产生电场，要叠加金属表面感应电荷产生的电场。'],
          [
            '如果场强还不为零，想想电子是否受力。',
            '电荷会重新分布，直至感应电场把外电场在金属内部的作用抵消。',
          ],
          '静电平衡时，金属材料内部处处合场强为零，整个导体等势。外部电场与感应电场各自都可以不为零。'
        ),
        choose(
          '把实心金属换成封闭金属壳，空腔内没有电荷。腔内的 P 点有什么特点？',
          ['合场强为零，壳可以不接地', '封闭等势的腔壁能屏蔽外部静电场。'],
          ['一定要接地后合场强才为零', '接地决定导体能否同大地交换电荷，孤立金属壳也能重新分布电荷。'],
          ['空腔里没有自由电子，外场会原样进入', '要考虑腔壁的电势条件，连同感应电荷产生的场一起判断。'],
          [
            '腔壁是同一个导体，任意两点电势相等。',
            '沿静电场线电势会降低。空腔内没有电荷，设想场线能否从腔壁出发又回到等势腔壁。',
          ],
          '无电荷空腔内的静电场线若存在，只能连接腔壁上的点，这与腔壁等势矛盾。若腔中放入带电体，就不能直接沿用这一结论。'
        )
      ),
      guide: lesson(
        '从转移记录反推初始电荷',
        tex`相同的金属球甲、乙在对称位置，远离其他带电体。接通细线后，有 $1.5\times10^{10}$ 个电子从甲净移到乙。平衡后甲带 $+0.80\ \mathrm{nC}$，忽略细线带电，取 $e=1.6\times10^{-19}\ \mathrm{C}$。`,
        ledger,
        choose(
          '平衡后乙的电荷量是多少？',
          [tex`$+0.80\ \mathrm{nC}$`, '两球相同，位置对称，连成等势体后电荷量也相同。'],
          [tex`$-0.80\ \mathrm{nC}$`, '题目没有说两球初始总电荷为零。'],
          [tex`$+1.60\ \mathrm{nC}$`, '这是平衡后两球的总电荷量。'],
          ['圈出相同、对称、已接通三个条件。', '把两球的位置互换，外部条件没有改变。'],
          '达到等势是一般规律。能再推出电荷量相等，还依赖导体形状和环境的对称性。'
        ),
        fill(
          '甲的电荷量增加了多少？',
          2.4,
          'nC',
          '失去电子会让代数电荷量增加。换算时留意纳库与库的倍率。',
          [
            tex`每个电子带 $-e$。`,
            tex`把 $1.5\times10^{10}e$ 换算为纳库，$1\ \mathrm{nC}=10^{-9}\ \mathrm{C}$。`,
          ],
          tex`甲失去负电荷，故 $\Delta q_{\text{甲}}=+2.4\ \mathrm{nC}$，乙的变化量与它等大反向。`
        ),
        fill(
          '连接前乙带多少电荷？',
          3.2,
          'nC',
          '乙得到电子后，电荷量减少。由终值反推初值要把减少量加回去。',
          ['乙的终值与甲的终值相同。', tex`用 $q_{\text{乙末}}=q_{\text{乙初}}-2.4\ \mathrm{nC}$ 回推。`],
          tex`乙初始带 $+3.2\ \mathrm{nC}$，甲初始带 $-1.6\ \mathrm{nC}$。核对相加结果，连接前后都为 $+1.6\ \mathrm{nC}$。`
        )
      ),
    }
  }

  {
    const charges = [-1, 1, 2, 4],
      distances = [0.3, 0.45, 0.6]
    const electro = ([a, b]) => (0.009 * charges[a]) / distances[b] ** 2
    function incline(v, done, abstract = false) {
      const [a, b] = v,
        d = distances[b],
        q = charges[a],
        F = electro(v)
      const x = 45,
        y = 136,
        len = d * 324,
        u = x + len * Math.cos(Math.PI / 6),
        w = y - len / 2
      let art =
        shelf(15, 154, 344, 7, 'slate') +
        g(x, y, panel(-15, 12, 241, 9, 'slate') + r(-12, 14, 233, 2, white), -30)
      art += dash(55, 148, 158, 148, gray) + arc(52, 148, 51, -30, 0, gray)
      art += t(137, 139, '30°') + suspended(232, 48, 154)
      art += bead(x, y, q) + bead(u, w, 1)
      art += t(44, 110, abstract ? 'Q' : `${signed(q)} μC`, q < 0 ? blue : brick)
      art += t(u, w - 22, abstract ? '+q' : '+1 μC', brick)
      art +=
        t(293, 109, abstract ? '沿轨距离 r' : `间距 ${rounded(d * 100)} cm`) +
        t(293, 134, abstract ? '质量 m' : '质量 20 g')
      if (abstract) {
        if (done)
          art +=
            vec(u, w, u, w + 70, 'mg', u + 22, w + 61, ink) +
            vec(u, w, u + 35 * Math.cos(Math.PI / 6), w - 17.5, 'F', u + 47, w - 16, brick) +
            vec(u, w, u - 30.31, w - 52.5, 'N', u - 44, w - 43, blue)
        return plate('光滑斜轨上端的带正电小球静止，固定场源在它左下方，轨道倾角三十度。', art, 176)
      }
      art += t(64, 182, '沿轨重力分量', ink) + t(64, 207, '库仑力', brick) + t(309, 182, '向上坡', teal)
      art +=
        dash(175, 165, 175, 213, gray) +
        arrow(175, 177, 143, 177, ink, 2.8) +
        arrow(175, 202, 175 + 320 * F, 202, brick, 2.8)
      if (done) art += tick(309, 202)
      return plate(
        '光滑斜轨上两球由左下向右上排列。下方把沿轨方向展平，向右表示上坡，箭头等比例表示力。',
        art,
        219
      )
    }
    function readings(_, done) {
      let art = caption(180, 22, '固定测试球电量为 +1 μC')
      const cases = [
        [0.15, 1, 0.4],
        [0.3, 1, 0.1],
        [0.3, 2, 0.2],
      ]
      for (const [i, [d, q, F]] of cases.entries()) {
        const y = 57 + i * 56,
          x = 73,
          u = x + 430 * d
        art += (done && i < 2 ? r(9, y - 23, 342, 48, fog) : '') + t(25, y + 5, '甲乙丙'[i])
        art += bead(x, y, q, 10) + bead(u, y, 1, 10) + dim(x + 11, y, u - 11, y, gray)
        art += t((x + u) / 2, y + 20, `${d * 100} cm`) + t(x - 4, y - 12, `+${q} μC`, brick)
        art += arrow(228, y, 228 + F * 150, y, teal, 2.2) + t(317, y + 5, `${F.toFixed(2)} N`)
      }
      return plate(
        '甲、乙固定同样的两电荷，球心距从 15 厘米增至 30 厘米，力从 0.40 牛减至 0.10 牛。丙把左球电荷量加倍，力为 0.20 牛。',
        art,
        203
      )
    }
    function balance(i, done) {
      const lifted = i === 2 && done,
        top = i === 2 ? 79 : 24
      const bottom = 134
      const art =
        panel(46, 151, 143, 40, 'slate') +
        panel(40, 147, 155, 8, 'sand') +
        r(65, 161, 105, 22, ink) +
        t(117, 177, lifted ? '0 N' : i === 2 ? '？' : '0.20 N', white) +
        bead(117, bottom, 1) +
        bead(117, top, i > 0 || done ? -1 : 0) +
        t(
          156,
          top + 5,
          i === 0 && !done ? '未知' : i === 0 || (i === 1 && !done) ? '负电' : '−1 μC',
          ink,
          '14',
          'start'
        ) +
        t(151, bottom + 5, '+2 μC', brick, '14', 'start') +
        dim(55, top, 55, bottom) +
        t(29, (top + bottom) / 2 + 5, i === 2 ? '15 cm' : '30 cm') +
        t(278, 175, '重力 0.40 N') +
        (done || i === 1
          ? dash(207, 87, 344, 87, light) +
            arrow(224, 87, 224, lifted ? 23 : 71, brick, 2.3) +
            t(224, 142, '电场力', brick) +
            arrow(276, 87, 276, 119, ink, 2.3) +
            t(276, 142, '重力') +
            t(328, 142, '支持力', blue) +
            (lifted ? t(328, 79, '0', blue) : arrow(328, 87, 328, 71, blue, 2.3))
          : '')
      return plate('正电小球放在绝缘秤盘上，场源固定在它正上方。图中标出两球中心距。', art, 204)
    }
    islandMissions['P09-2'] = {
      title: '斜轨校力井',
      crew: 'belt',
      brief: '用电荷之间的作用力把滑珠稳在斜轨上。',
      intro: '检修井的制动器离线了。调节斜轨下端的电荷，让上方的带电滑珠在安全距离以外保持静止。',
      observe: lesson(
        '两只传感器会显示同样的力吗',
        tex`真空里两只可视为点电荷的小球固定在绝缘测力架上。电荷量分别为 $+3q$、$-q$，$q>0$，只比较静电力。`,
        (_, done) =>
          plate(
            '左球带正三倍单位电荷，右球带负一倍单位电荷。两球分别固定。',
            shelf(18, 151, 342, 9, 'sand') +
              suspended(93, 81, 153) +
              suspended(267, 81, 153) +
              bead(93, 81, 1, 24) +
              bead(267, 81, -1, 24) +
              t(93, 39, '+3q', brick) +
              t(267, 39, '−q', blue) +
              panel(64, 133, 58, 18, 'slate') +
              panel(238, 133, 58, 18, 'slate') +
              (done
                ? arrow(117, 81, 169, 81, brick, 3) + arrow(243, 81, 191, 81, blue, 3) + t(180, 114, '吸引')
                : ''),
            179
          ),
        choose(
          '左、右两球受到的静电力有什么关系？',
          ['大小相等，方向相反', '它们是作用力和反作用力。'],
          ['左球带电更多，受力是右球的三倍', '右球带电量较少，但它所在位置的场源是电荷量较大的左球。'],
          ['两球都被吸引，力的方向相同', '把“被吸引”落实为箭头。每个箭头都应指向对方。'],
          ['只研究两球之间的相互作用。', '分别以一个小球为受力物体，想想牛顿第三定律。'],
          '这两个力作用在不同物体上，不能作为同一个球所受的平衡力。每个球各自还需要支架施力。'
        )
      ),
      operate: bench(
        '给滑珠留出安全距离',
        tex`真空中，光滑斜轨与水平面成 $30^\circ$。上球质量 $20\ \mathrm{g}$，带 $+1\ \mu\mathrm{C}$，下球固定。都视为点电荷，取 $g=10\ \mathrm{m/s^2}$、$k=9\times10^9\ \mathrm{N\,m^2/C^2}$。`,
        {
          goal: '撤去临时挡块时，上球恰能静止，球心距还要至少 40 cm。图下两箭头向右表示上坡。',
          controls: [
            control('下球电荷量', ['−1 μC', '+1 μC', '+2 μC', '+4 μC']),
            control('沿轨球心距', ['30 cm', '45 cm', '60 cm'], 1),
          ],
          picture: incline,
          meters: (v) => [
            ['静电力大小', `${rounded(Math.abs(electro(v)), 3)} N`],
            ['重力沿轨分量大小', '0.10 N'],
          ],
          check: (v) =>
            electro(v) < 0
              ? '异号相吸，上球受到的两个沿轨分力都指向下坡。'
              : Math.abs(electro(v) - 0.1) > 1e-8
                ? electro(v) > 0.1
                  ? '上坡的斥力偏大。保持下球不变，增大间距会怎样？'
                  : '上坡的斥力偏小。比较电荷量和距离对它的影响。'
                : v[1] === 0
                  ? '受力已经平衡，但间距太小。移远后需要更大的电荷量。'
                  : true,
          hints: [
            '沿斜轨只比较重力的下滑分量与静电力。',
            '要提供上坡力，下球应与上球同号。距离增至两倍，保持力不变需要将下球电荷量增至四倍。',
            tex`以米为单位代入距离 $r$，检查 $k|Qq|/r^2=0.10\ \mathrm{N}$，并核对安全距离。`,
          ],
          pass: '两球相距 60 cm，下球带 +4 μC，向上的斥力和沿坡向下的重力分量大小都是 0.10 N。',
          submit: '撤去挡块',
        }
      ),
      discover: lesson(
        '什么量要保持不变',
        '每次固定右侧测试球的电荷量，改变左球的电荷量或两球球心距。三个位置都可用点电荷模型。',
        readings,
        choose(
          '只想研究球心距的影响，应选哪一组对照？',
          ['甲、乙', '只有球心距变了，静电力从 0.40 N 降到 0.10 N。'],
          ['乙、丙', '球心距没变，这组能研究左球电荷量的影响。'],
          ['甲、丙', '球心距和左球电荷量同时变化，没法隔离单个因素。'],
          ['先看两球分别带多少电。', '让两球的电荷量都保持不变，再比较距离和力的倍数关系。'],
          '甲到乙，距离加倍、力变成四分之一，符合平方反比。乙到丙，只把左球电荷量加倍，力也加倍。'
        )
      ),
      derive: lesson(
        '从库仑定律到受力平衡',
        '先判断能否使用点电荷模型，再确定斜轨上的滑珠需要多大的平衡力。',
        (i, done) =>
          i
            ? incline([1, 1], done, true)
            : plate(
                '两球半径相同，左图间距远大于半径，右图两球表面相距很近。',
                split(180, 22, 144) +
                  t(90, 39, '远离') +
                  t(270, 39, '靠近') +
                  bead(24, 96, 1, 7) +
                  bead(156, 96, -1, 7) +
                  bead(261, 96, 1, 7) +
                  bead(279, 96, -1, 7) +
                  brace(24, 124, 156, '球心距') +
                  (done ? tick(90, 74) + t(270, 143, '需考虑电荷重排', brick) : ''),
                177
              ),
        choose(
          '两个带电金属球，什么时候可以把电荷看作集中在球心？',
          ['当球的尺寸对相互作用的影响可忽略时', '例如球半径远小于球心距，且电荷分布变化的影响很小。'],
          ['只要两球的半径相同', '半径相同也可能相距很近，彼此感应会使电荷明显重排。'],
          ['只要两球带异号电荷', '异号只决定吸引方向，不能说明尺寸可忽略。'],
          [
            '球表面的每一小片电荷，到另一球的距离并不完全相同。',
            '比较半径和球心距，判断这样简化会不会明显改变结果。',
          ],
          tex`真空中静止点电荷间的库仑力大小为 $F=k|Qq|/r^2$。方向沿两电荷连线，同号相斥、异号相吸。`
        ),
        choose(
          tex`上球质量为 $m$，带正电 $q$。下球固定，怎样使上球在光滑斜轨上静止？`,
          [tex`下球带正电，$k|Qq|/r^2=mg\sin30^\circ$`, '斥力向上坡，恰好抵消重力沿轨分量。'],
          [tex`下球带负电，$k|Qq|/r^2=mg\sin30^\circ$`, '负电球会把上球吸向坡底。'],
          [tex`下球带正电，$k|Qq|/r^2=mg$`, '重力竖直向下，只有沿轨分量需要由斥力抵消。'],
          ['画出重力、支持力和静电力。', '沿轨向上为正，支持力在这个方向上的分量为零。'],
          tex`沿斜面平衡给出 $F=mg\sin30^\circ$，垂直斜面平衡给出 $N=mg\cos30^\circ$。若间距改变，别忘了静电力也会变。`
        )
      ),
      guide: lesson(
        '秤盘为什么会变轻',
        tex`真空中，带 $+2.0\ \mu\mathrm{C}$ 的小球重 $0.40\ \mathrm{N}$，放在绝缘秤盘上。正上方固定另一带电小球，球心距 $30\ \mathrm{cm}$。秤读数为 $0.20\ \mathrm{N}$。视为点电荷，取 $k=9\times10^9\ \mathrm{N\,m^2/C^2}$。`,
        balance,
        choose(
          '上方小球带什么电？',
          ['负电', '秤的支持力比重力小，必须还有向上的吸引力。'],
          ['正电', '同号相斥会把下球向下压，读数应增大。'],
          ['不能确定', '秤的读数提供了支持力，结合竖直平衡即可确定静电力方向。'],
          ['先只画下球受到的力。', '支持力向上，重力向下，比较二者大小。'],
          tex`静电力向上，大小为 $(0.40-0.20)\ \mathrm{N}=0.20\ \mathrm{N}$。上下两球异号。`
        ),
        fill(
          '上方小球电荷量的绝对值是多少？',
          1,
          'μC',
          '先把球心距化为米，把下球电荷量化为库，再把求得的结果化为微库。',
          ['读数的减少量等于吸引力。', tex`用 $|Q|=Fr^2/(k|q|)$。`],
          tex`代入 $F=0.20\ \mathrm{N}$、$r=0.30\ \mathrm{m}$ 和 $q=2.0\times10^{-6}\ \mathrm{C}$，得 $|Q|=1.0\ \mu\mathrm{C}$。`
        ),
        choose(
          '把上球移到相距 15 cm 处。先把下球按在原处，再松手，接下来怎样？',
          ['下球离开秤盘，支持力变为零', '吸引力超过重力，秤盘不能向下拉住小球。'],
          ['下球静止，秤读数变为负值', '普通秤盘只能对球施加向上的支持力。'],
          ['下球恰好静止，支持力为零', '间距减半，吸引力应按距离的平方反比增大。'],
          ['间距减半，先算原位置的静电力。', tex`将 $4\times0.20\ \mathrm{N}$ 与重力比较。`],
          tex`上拉力变为 $0.80\ \mathrm{N}$。若硬套平衡会得到负的支持力，这提示接触条件已失效。球一松手就向上加速。`
        )
      ),
    }
  }

  {
    const sites = [
      [-0.6, 0.8],
      [0.6, 0.8],
      [0.8, 0.6],
    ]
    const options = [-5, 3, 4, 5]
    const net = ([site, q]) => {
      const [x, y] = sites[site]
      return [3 - x * options[q], 4 - y * options[q]]
    }
    function nullField(v, done) {
      const [i, j] = v,
        [dx, dy] = sites[i],
        q = options[j]
      const [ex, ey] = net(v),
        x = 100,
        y = 108,
        d = 76,
        a = x + dx * d,
        b = y - dy * d
      const u = 275,
        w = 110,
        k = 6
      let art = split(202, 17, 175) + o(x, y, d, 'none', light, 1)
      art += dash(x, y, a, b) + arrow(12, y, 188, y, gray, 1.4) + arrow(x, 198, x, 17, gray, 1.4)
      art += t(194, y + 5, 'x') + t(x + 11, 20, 'y') + t(x - 13, y + 17, 'O')
      art += bead(x - d, y, 1) + t(x - d, y - 21, 'A +3Q', brick)
      art += bead(x, y + d, 1) + t(x + 46, y + d + 4, 'B +4Q', brick)
      art += bead(a, b, q) + t(a, b - 19, `C ${signed(q)}Q`, q > 0 ? brick : blue)
      art += panel(x - 8, y - 8, 16, 16, 'slate') + dot(x, y, 3, done ? mint : sun)
      art += caption(u, 25, 'O 点合场强') + grid(u - 60, w - 60, 120, 120, 12)
      art += arrow(u - 61, w, u + 65, w, gray, 1.2) + arrow(u, w + 61, u, w - 71, gray, 1.2)
      art += t(348, w + 5, 'x') + t(u - 12, w - 65, 'y')
      art += arrow(u, w, u + k * ex, w - k * ey, teal, 2.7, 7) + dot(u, w, 3, ink)
      art += t(u, 195, '每格 2E₀', gray)
      if (done) art += tick(u, w)
      return plate(
        `三个场源都在以 O 为圆心的圆上，C 的坐标是 (${dx}d, ${dy}d)，右侧显示 O 点合场强。`,
        art,
        210
      )
    }
    function probe(i, done) {
      const q = i ? -2 : 1
      let art =
        caption(180, 23, '固定正场源') + shelf(25, 149, 335, 9) + suspended(75, 89, 149) + bead(75, 84, 1, 20)
      art += dash(101, 84, 299, 84, light) + dot(221, 84, 3, ink) + t(221, 56, 'P')
      if (!done || i) art += bead(221, 84, q) + t(221, 118, i ? '−2q' : '+q', q < 0 ? blue : brick)
      if (!i || done)
        art +=
          arrow(221, 84, 221 + q * 45, 84, i ? blue : teal, 2.7) +
          t(i ? 153 : 263, 68, i ? '2F' : done ? 'E' : 'F', i ? blue : teal)
      art += t(180, 184, !i && done ? '取走试探电荷后' : i ? '换入负试探电荷' : '放入正试探电荷')
      return plate(
        '正点电荷固定在左，观察点 P 在它右边。' +
          (i ? '在 P 放置负试探电荷。' : done ? '取走试探电荷后场仍存在。' : 'P 点的正试探电荷受力向右。'),
        art,
        202
      )
    }
    function twin(i, done) {
      let art =
        bead(57, 92, 1, 16) +
        bead(303, 92, i ? -1 : 1, 16) +
        t(57, 59, '+Q', brick) +
        t(303, 59, i ? '−Q' : '+Q', i ? blue : brick) +
        t(180, 73, 'P') +
        dash(74, 92, 287, 92, light) +
        dot(180, 92, 3, ink)
      art += brace(57, 134, 180, 'd') + brace(180, 134, 303, 'd')
      if (done) {
        art += arrow(180, 87, 240, 87, brick, 2.5) + arrow(180, 97, i ? 240 : 120, 97, blue, 2.5)
        art += t(180, 31, i ? '同向相加' : '反向抵消', teal)
      }
      return plate(`P 是等量${i ? '异号' : '同号'}点电荷连线的中点，距每个场源均为 d。`, art, 175)
    }
    function bisector(i, done) {
      const x = 140,
        y = 80,
        a = 66,
        b = 88
      const reverse = i === 2
      let art = bead(x - a, y + b, 1) + bead(x + a, y + b, reverse ? -1 : 1)
      art += t(x - a - 27, y + b + 5, 'A') + t(x + a + 26, y + b + 5, 'B') + t(x - 15, y + 5, 'P')
      art += dash(x - a, y + b, x, y) + dash(x + a, y + b, x, y) + dash(x, y, x, y + b) + dot(x, y, 3.3, ink)
      art +=
        brace(x - a, 187, x, '3 cm') +
        brace(x, 187, x + a, '3 cm') +
        dash(x + 4, y, 263, y, light) +
        dash(x + a + 35, y + b, 263, y + b, light)
      art += dim(263, y, 263, y + b) + t(298, y + b / 2 + 5, '4 cm')
      if (i === 0 && done) art += t(86, 115, '5 cm', teal)
      if (i >= 1 && done) {
        art +=
          arrow(x, y, x + 21, y - 28, brick, 2.5) +
          arrow(x, y, x + (reverse ? 21 : -21), y + (reverse ? 28 : -28), blue, 2.5)
        art +=
          arrow(x, y, reverse ? x + 42 : x, reverse ? y : y - 56, teal, 2.8) +
          t(reverse ? 225 : 177, reverse ? 72 : 30, '合场强', teal)
      }
      return plate(
        `A、B 相距 6 厘米，P 在两者中垂线上，距中点 4 厘米。A 带正电，B 带${reverse ? '负' : '正'}电。`,
        art,
        215
      )
    }
    islandMissions['P09-3'] = {
      title: '静场校零台',
      crew: 'flight',
      brief: '布置第三个电荷，让测绘探头处的合场强归零。',
      intro: '两台发射器的静电场干扰了测绘探头。移动备用场源，试着在探头处同时消除两个方向的电场。',
      observe: lesson(
        '取走探针，电场还在吗',
        '一个固定的正点电荷在周围产生电场。放在 P 点的微小正试探电荷受到向右的力，不考虑它对场源的影响。',
        probe,
        choose(
          '取走试探电荷，P 点原有的电场怎样变化？',
          ['仍然存在，方向向右', '试探电荷用来显示电场，场源还在原处。'],
          ['场强变为零', '取走的是受力的试探电荷，产生这个电场的电荷还在。'],
          ['电场变为向左', 'P 点和原场源都没有移动，原场源的电性也没变。'],
          ['分清谁产生被测电场，谁用来显示它。', '设想稍后又放回同样的正试探电荷。'],
          '场强描述电场本身。用正试探电荷的受力方向规定场强方向，并不要求那里一直放着试探电荷。'
        )
      ),
      operate: bench(
        '让探头不再偏转',
        tex`三个点电荷都在以探头 O 为圆心、半径为 $d$ 的圆上。左侧 A 带 $+3Q$，下方 B 带 $+4Q$。取 $Q>0$，用 $E_0=kQ/d^2$ 作场强单位。`,
        {
          goal: '调节 C 的位置和电荷量，使 O 点合场强为零。向右、向上为正。',
          controls: [
            control('C 的坐标，单位为 d', ['(−0.6, 0.8)', '(0.6, 0.8)', '(0.8, 0.6)']),
            control('C 的电荷量', ['−5Q', '+3Q', '+4Q', '+5Q']),
          ],
          picture: nullField,
          meters: (v) => [
            ['水平分量', `${signed(net(v)[0])} E₀`],
            ['竖直分量', `${signed(net(v)[1])} E₀`],
          ],
          check: ([i, j]) =>
            j === 0
              ? 'C 在上半圆。负电荷在 O 产生向上的分量，会加强 B 的作用。'
              : i === 0
                ? 'C 在左上方时，正电荷会使向右的分量更大。'
                : i === 2
                  ? '现在 C 贡献的水平分量大于竖直分量。A 和 B 中，哪一个需要更大的抵消量？'
                  : j !== 3
                    ? '方向合适，还要把场强大小调到与 A、B 的合场强相等。'
                    : true,
          hints: [
            '把测点固定在 O。A 的场指向右，B 的场指向上。',
            'C 的场要指向左下方，且竖直分量与水平分量的大小之比为 4 比 3。',
            tex`C 需要产生的场强大小为 $\sqrt{3^2+4^2}\,E_0$。三者到 O 等距。`,
          ],
          pass: 'C 位于右上方并带 +5Q，在 O 产生向左 3E₀、向下 4E₀ 的两个分量。三个场源仍在，O 点的矢量和恰为零。',
          submit: '校验零点',
        }
      ),
      discover: lesson(
        '读数会随探针一起改变吗',
        tex`固定场源。在同一个 P 点先放 $+q$，受到向右大小为 $F$ 的力，再换为 $-2q$。两者都足够小，$q>0$。`,
        (_, done) => probe(1, done),
        choose(
          '第二个试探电荷受力怎样？',
          [tex`向左，大小为 $2F$`, '电荷量绝对值加倍，电性改变，受力也反向。'],
          [tex`向右，大小为 $2F$`, '场强仍向右，负电荷受到的电场力与场强反向。'],
          [tex`向左，大小为 $F$`, '方向正确，还要考虑电荷量大小已改变。'],
          ['比较前后两个试探电荷的符号和绝对值。', tex`同一个外电场中，$\vec F=q\vec E$，电荷量要带符号。`],
          tex`把向右规定为正，$F/q=(-2F)/(-2q)$。用力的有向分量除以带符号的电荷量，得出的场强分量不变。`
        )
      ),
      derive: lesson(
        '先算每一个场，再选加减',
        tex`真空中两个固定点电荷与 P 等距，都距 P 为 $d$。两电荷的电荷量绝对值均为 $Q$。`,
        twin,
        choose(
          '两个场源都带正电，P 点合场强多大？',
          ['为零', '两处正电荷在中点产生的场强等大反向。'],
          [tex`$2kQ/d^2$`, '这是把两个大小直接相加，漏掉了方向。'],
          [tex`$kQ/d^2$`, '这只计入了一个场源的贡献。'],
          ['在 P 想象一个很小的正试探电荷。', '左右两个正场源分别把它推向哪边？'],
          tex`单个正点电荷对正试探电荷 $q$ 的力为 $kQq/d^2$，除以 $q$ 得 $E=kQ/d^2$。大小相等时还须方向相反，合场强才为零。`
        ),
        choose(
          '只把右侧场源改为负电荷，P 点的合场强如何？',
          [tex`向右，大小为 $2kQ/d^2$`, '左侧正电荷把正探针向右推，右侧负电荷把它向右拉。'],
          ['仍为零', '两场源的电荷量相加为零，不能推出某一点的场强之和为零。'],
          [tex`向左，大小为 $2kQ/d^2$`, '判断场强方向要看正试探电荷受力的方向。'],
          ['先保持左侧场源不动，只把右侧场源的贡献反向。', '检查两支箭头的指向，若同向就把大小相加。'],
          '找零场点先排除两个场同向的区域。异号点电荷连线的两电荷之间，两个场处处同向，不能相消。'
        )
      ),
      guide: lesson(
        '中垂线上还剩哪个分量',
        tex`真空中 A、B 初始各带 $+0.50\ \mathrm{nC}$，相距 $6.0\ \mathrm{cm}$。P 在中点正上方 $4.0\ \mathrm{cm}$。取 $k=9.0\times10^9\ \mathrm{N\,m^2/C^2}$。`,
        bisector,
        fill(
          '只考虑 A，它在 P 点产生的场强大小是多少？',
          1800,
          'N/C',
          '场源到 P 的直线距离是斜边。先把厘米和纳库分别换成米和库。',
          ['从 P 作垂线到 AB，得到直角三角形。', tex`$AP=5.0\ \mathrm{cm}$，代入 $E_A=kQ/AP^2$。`],
          tex`$AP=0.050\ \mathrm{m}$，$Q=0.50\times10^{-9}\ \mathrm{C}$，故 $E_A=1.8\times10^3\ \mathrm{N/C}$。`
        ),
        fill(
          tex`两个场源在 P 的分场强大小均为 $1800\ \mathrm{N/C}$。求合场强大小。`,
          2880,
          'N/C',
          '两个场强并不平行。水平方向的分量反向，只有竖直分量能相加。',
          ['画两支从 P 出发、分别沿 AP 和 BP 向外的箭头。', '每支箭头的竖直分量都是它自身大小的五分之四。'],
          tex`左右对称，合场强向上，大小为 $2\times1800\times\dfrac45\ \mathrm{N/C}=2880\ \mathrm{N/C}$。`
        ),
        choose(
          '只把 B 改为等量负电荷，合场强怎样变？',
          [tex`向右，大小为 $2160\ \mathrm{N/C}$`, 'B 的箭头反向，竖直分量抵消，水平分量同向。'],
          [tex`向上，大小仍为 $2880\ \mathrm{N/C}$`, '反号后 B 在 P 的场强方向转了 180°。'],
          ['变为零', '若要相消，两支大小相等的箭头还须在同一直线上。'],
          ['只翻转由 B 引起的那支箭头。', '这次相加的分量对应直角三角形的短边。'],
          tex`每个场的水平分量都向右，大小是 $1800\times\dfrac35\ \mathrm{N/C}$。改变符号会改变对称抵消的方向。`
        )
      ),
    }
  }

  // P10 · Potential, capacitance and trajectories
  {
    const carriers = [-2, -1, 1]
    const routes = [
      [
        [180, 69],
        [76, 148],
        [284, 69],
      ],
      [
        [180, 69],
        [180, 148],
        [284, 69],
      ],
      [
        [180, 69],
        [180, 148],
        [76, 69],
      ],
    ]
    const drop = [
      [-6, 12],
      [0, 6],
      [0, -6],
    ]
    function potentialMap(route, q, done, comparison = false) {
      let art = r(0, 0, 128, 202, '#fff4e5') + r(232, 0, 128, 202, '#e5f3fa')
      for (let i = 0; i < 3; i++) {
        const x = 76 + i * 104
        art += dash(x, 36, x, 174, gray) + caption(x, 21, ['10 V', '4 V', '−2 V'][i])
      }
      for (const y of [38, 174]) art += arrow(24, y, 337, y, teal, 1.5)
      if (comparison) {
        for (const [j, points] of routes.slice(0, 2).entries()) {
          const [a, b, c] = points,
            col = j ? blue : brick
          art += arrow(...a, ...b, col, 2.1) + arrow(...b, ...c, col, 2.1)
        }
      } else if (route >= 0) {
        const [a, b, c] = routes[route]
        art += arrow(...a, ...b, ink, 2.5) + arrow(...b, ...c, ink, 2.5)
      } else {
        art += arrow(180, 69, 180, 148, ink, 2.3)
      }
      for (const [x, y, s] of [
        [76, 69, 'B'],
        [180, 69, 'A'],
        [284, 69, 'C'],
        [180, 148, 'D'],
        [76, 148, 'K'],
      ]) {
        art += dot(x, y, 4, ink) + t(x - 14, s === 'D' ? y + 17 : y - 8, s)
      }
      art += bead(180, 69, q, 11)
      if (comparison) art += t(180, 196, done ? '两条路径的总功相等' : '沿任一折线从 A 到 C', teal)
      else if (route < 0) art += t(180, 196, done ? '电场力与位移垂直' : '绿色箭头表示场强方向', teal)
      else {
        art +=
          t(120, 196, 'A 点的电场力', ink) + arrow(231, 191, 231 + 29 * q, 191, q > 0 ? brick : blue, 2.5)
        if (done) art += tick(314, 191)
      }
      return plate(
        '向右的匀强电场。B、K 同在 10 伏等势线上，A、D 同在 4 伏等势线上，C 在负 2 伏等势线上。',
        art,
        205
      )
    }
    function ramp(i, done) {
      const x = 65,
        y = 66,
        u = 289,
        v = 145
      let art = arrow(37, 28, 315, 28, teal) + t(332, 33, 'E', teal)
      art += dash(x, 41, x, 171, gray) + dash(u, 41, u, 171, gray)
      art += t(x - 17, y - 13, 'A') + t(u + 17, v, 'B') + t(x, 189, '高电势') + t(u, 189, '低电势')
      art += arrow(x, y, u, v, ink, 2.1) + bead(x, y, i ? 1 : -1, 11) + dot(u, v, 4, ink)
      if (i && done) art += arrow(x, y, u, y, blue, 2.3) + t(177, 55, '沿场的投影 d', blue)
      else if (done) art += arrow(x, y, 34, y, blue, 2.4) + t(32, 90, 'F', blue)
      return plate('匀强电场向右，A 在左上，B 在右下，虚线是过两点的等势线。', art, 205)
    }
    function survey(i, done) {
      const a = [99, 171],
        b = [207, 171],
        c = [207, 27],
        d = [99, 27]
      let art = p('M99 171H207V27H99Z', gray, 1.6)
      for (const [j, [x, y]] of [a, b, c, d].entries()) {
        const left = x < 150,
          txt = ['A 12 V', 'B 6 V', 'C 12 V', i || done ? 'D 18 V' : 'D ？'][j]
        art += dot(x, y, 4, ink) + t(x + (left ? -12 : 12), y + 5, txt, ink, 14, left ? 'end' : 'start')
      }
      art += brace(99, 185, 207, '6 cm') + dim(281, 27, 281, 171) + t(317, 104, '8 cm')
      if (i > 0 || done) art += dash(...a, ...c, teal, 1.8)
      if (i === 1 && done) {
        // Project B normally onto AC, whose direction in screen coordinates is (3,-4).
        art += arrow(137.88, 119.16, ...b, blue, 2.7) + t(225, 139, 'E', blue)
        art += p('M142.68 112.76l6.4 4.8 -4.8 6.4', blue, 1.25)
      }
      if (i === 2) art += arrow(...b, ...d, done ? teal : ink, 2.3) + bead(...b, -1, 10)
      return plate('矩形下边 AB 长 6 厘米，右边 BC 长 8 厘米，A、C 均为 12 伏，B 为 6 伏。', art, 215)
    }
    islandMissions['P10-1'] = {
      title: '等势岬引航线',
      crew: 'flight',
      brief: '选配带电样品和路线，让静电力按要求做功。',
      intro: '等势岬的引导器能让样品沿指定折线移动。要保护易损标记，第一段不能改变电势能，过了中转点再调节。',
      observe: lesson(
        '同一条虚线上移动',
        '绿色箭头表示向右的匀强电场，虚线表示等势线。引导器将正电荷从 A 移到 D。',
        (_, done) => potentialMap(-1, 1, done),
        choose(
          '从 A 到 D，电场力做功的情况怎样？',
          ['不做功', '电场力水平，位移竖直，二者垂直。'],
          ['做正功', '别用图上的高低判断电势。A、D 在同一条等势线上。'],
          ['做负功', '引导器指定的移动方向没有逆着电场的分量。'],
          ['沿绿色箭头读场强方向。', '匀强电场中，正电荷受到恒力，想想恒力做功与夹角的关系。'],
          'A 与 D 的电势都为 4 V。电场力可以不为零，沿等势线移动时做功却为零。'
        )
      ),
      operate: bench(
        '给两段航程分配功',
        '从 A 出发，按箭头依次通过中转点和终点。图中每条竖直虚线等势，只核算电场力做的功。',
        {
          goal: '让第一段电势能保持不变，全程电场力做正功 12 μJ。',
          controls: [
            control('样品电荷量', ['−2 μC', '−1 μC', '+1 μC'], 2),
            control('引导路线', ['A → K → C', 'A → D → C', 'A → D → B']),
          ],
          picture: ([q, i], done) => potentialMap(i, carriers[q], done),
          meters: ([, i]) => [
            ['第一段电势差', `${signed(drop[i][0])} V`],
            ['第二段电势差', `${signed(drop[i][1])} V`],
          ],
          check: ([q, i]) =>
            drop[i][0]
              ? '第一段跨过了等势线，电势能已经改变。'
              : carriers[q] * drop[i][1] < 0
                ? '样品正逆着电场力走。检查电势差与电荷量的正负号。'
                : carriers[q] * drop[i][1] !== 12
                  ? '功的方向判断正确，数值还不够。试着增大电荷量的绝对值。'
                  : true,
          hints: [
            '沿等势线走的那一段，电场力不做功。',
            '每段都用起点电势减去终点电势，再乘带符号的电荷量。',
            tex`第二段电势差的绝对值为 $6\ \mathrm{V}$。要得到 $12\ \mu\mathrm{J}$ 的正功，电荷量与电势差应该同号还是异号？`,
          ],
          pass: 'A 到 D 不改变电势能。D 到 B 的电势差为 −6 V，乘以 −2 μC 得到正功 12 μJ。',
          submit: '按路线引导',
        }
      ),
      discover: lesson(
        '折线长短会改变总功吗',
        '同一个负电荷从 A 移到 C，两次分别经过 K、D。图中电场不随时间变化。',
        (_, done) => potentialMap(0, -1, done, true),
        choose(
          '哪条路线中，电场力做的总功更大？',
          ['一样大', '两次电荷量、初末电势都相同。'],
          ['经过 K 的路线', '这条路的第一段和第二段沿电场方向的投影符号相反。'],
          ['经过 D 的路线', '第一段不做功，不能由此推出全程做功更大。'],
          ['逐段写下起点电势减终点电势。', tex`把 $(\varphi_A-\varphi_K)+(\varphi_K-\varphi_C)$ 化简。`],
          tex`中间点的电势相消。两条路线的总功都是 $q(\varphi_A-\varphi_C)$。由于 $q<0$，本例中总功是负值。`
        )
      ),
      derive: lesson(
        '功的符号从哪里来',
        '匀强电场水平向右，A 的电势高于 B。电荷在外部引导下从 A 到 B。',
        ramp,
        choose(
          '负电荷从 A 到 B，电势能怎样变化？',
          ['电势能增加', '负电荷受到向左的电场力，电场力做负功。'],
          ['电势能减少', '电势降低时，要乘上负电荷量才能判断电势能。'],
          ['电势能不变', '位移有向右的分量，A、B 也不等势。'],
          [
            tex`用 $E_p=q\varphi$，保留电荷量符号。`,
            tex`$\Delta E_p=q(\varphi_B-\varphi_A)$，比较两个因子的符号。`,
          ],
          tex`静电力做功等于电势能的减少量，所以 $W_{AB}=-\Delta E_p=q(\varphi_A-\varphi_B)=qU_{AB}$。`
        ),
        choose(
          '改用正电荷。若想根据电场强度算出 A、B 的电势差，应取哪段长度？',
          ['AB 沿电场方向的投影', '只有平行于力的位移分量对功有贡献。'],
          ['线段 AB 的全长', '电场力与 AB 之间有夹角。'],
          ['AB 在竖直方向上的投影', '这个分量沿等势线，对应电场力做功为零。'],
          [
            '回到恒力做功，电场力大小为 qE。',
            tex`写出 $qU_{AB}=qE\cdot AB\cos\theta$，其中 $\theta$ 是位移与场强的夹角。`,
          ],
          tex`两边除以 $q$ 得 $U_{AB}=Ed$。这里 $d$ 是沿电场方向的有向位移。非匀强场中不能随便取一处场强乘距离。`
        )
      ),
      guide: lesson(
        '补上第四个电势读数',
        '矩形 ABCD 在匀强电场中，电场方向平行于矩形平面。三枚探针的读数在图上，D 处读数缺失。',
        survey,
        fill(
          'D 点电势是多少？',
          18,
          'V',
          '从 B 到 C 与从 A 到 D 的位移相同，电势的变化量也应相同。',
          ['找出方向和长度都相同的两条边。', tex`$\varphi_D-\varphi_A=\varphi_C-\varphi_B$。`],
          '沿 BC 电势升高 6 V，沿 AD 也要升高 6 V。D 点电势是 18 V，A、C 连线为等势线。'
        ),
        fill(
          '求匀强电场的大小。',
          125,
          'V/m',
          '由 B 到 AC 要取垂直距离，不能直接拿某一条边的长度去除电势差。',
          [
            'A、C 等势。电场垂直于 AC，指向 B 所在的一侧。',
            '由直角三角形面积，B 到 AC 的高为两直角边之积除以斜边。',
            tex`$d=4.8\ \mathrm{cm}$，再用 $E=|U|/d$。`,
          ],
          tex`$AC=10\ \mathrm{cm}$，B 到 AC 的距离为 $0.048\ \mathrm{m}$，所以 $E=6/0.048\ \mathrm{V/m}=125\ \mathrm{V/m}$。`
        ),
        fill(
          tex`把带 $-25\ \mathrm{nC}$ 的小球从 B 移到 D，电场力做功多少？`,
          300,
          'nJ',
          '检查 B 到 D 的电势差顺序，电荷量也要带符号。',
          ['选定 B 为起点，D 为终点。', tex`用 $W_{BD}=q(\varphi_B-\varphi_D)$。`],
          tex`$U_{BD}=6\ \mathrm{V}-18\ \mathrm{V}=-12\ \mathrm{V}$。两负相乘，做功为 $+300\ \mathrm{nJ}$，电势能减少。`
        )
      ),
    }
  }

  {
    const areaRatios = [1, 0.75, 0.5],
      dielectric = [1, 2, 4]
    function capacitor([open, area, medium]) {
      const S = areaRatios[area],
        er = dielectric[medium],
        C = 40 * S * er,
        U = open ? 360 / C : 9
      return { S, er, C, U, Q: C * U, E: U / 3 }
    }
    function plates(v, done) {
      const { S, er, C, E } = capacitor(v)
      const x = 158,
        w = 168,
        left = x - w * (1 - S)
      let art = wire(21, 47, 21, 87) + wire(21, 105, 21, 147) + wire(21, 47, 42, 47) + wire(21, 147, 42, 147)
      art +=
        l(8, 87, 34, 87, ink, 3) + l(14, 105, 28, 105, ink, 4) + t(11, 80, '+', brick) + t(45, 101, '9 V')
      for (const [y, u] of [
        [47, left],
        [147, x],
      ]) {
        art +=
          wire(69, y, u, y) + wire(42, y, 69, y - (v[0] ? 15 : 0)) + dot(42, y, 4, teal) + dot(69, y, 4, teal)
      }
      art += r(x, 53, w * S, 88, er === 1 ? '#fbfdf8' : er === 2 ? '#c1e9ee' : '#d3c6ed')
      if (er > 1)
        art += rep((w * S) / 12, (i) => r(x + 5 + i * 12, 54, 2, 86, er === 2 ? '#acd5de' : '#b7a8db'))
      art += conductor(left, 40, w, 1) + conductor(x, 140, w, -1)
      art += caption(181, 21, er === 1 ? '空气' : `充满介质 · 相对介电常数 ${er}`)
      art +=
        arrow(x + (w * S) / 2, 69, x + (w * S) / 2, 69 + E * 9, teal, 3) +
        t(x + (w * S) / 2 + 16, 87, 'E', teal)
      art += t(108, 102, '3 mm') + brace(x, 167, x + w * S, `正对 ${Math.round(S * 100)}%`)
      if (done) art += t(73, 188, `${C} pF`, teal)
      return plate(
        `正对面积是原来的 ${S} 倍，板距三毫米。两极板${v[0] ? '已断开' : '连接'}电源，相对介电常数为 ${er}。`,
        art,
        203
      )
    }
    function pairOfCaps(mode, done, stage = 0) {
      const comparison = mode === 1,
        spacing = mode === 2
      let art = split(180, 17, 164)
      for (const i of [0, 1]) {
        const x = 90 + 180 * i,
          d = spacing ? 38 * (i + 1) : 55
        const y = 60
        const C = comparison ? 80 : spacing ? 40 / (i + 1) : 40,
          U = comparison ? (i ? 4.5 : 9) : spacing ? 9 * (i + 1) : 3 * (i + 1)
        art += caption(
          x,
          22,
          comparison ? (i ? '乙' : '甲') : spacing ? (i ? '板距 2d' : '板距 d') : `电压 ${U} V`
        )
        art += r(x - 58, y, 116, d, comparison ? '#c4edf0' : '#fffef7')
        art += conductor(x - 62, y - 13, 124, 1) + conductor(x - 62, y + d, 124, -1)
        if (!spacing) art += t(x, 92, comparison ? `${U} V` : `${C * U} pC`)
        if (spacing && done && stage) art += arrow(x, y + 3, x, y + 35, teal, 2.7)
        art += t(
          x,
          174,
          comparison
            ? done
              ? i
                ? '断开电源'
                : '保持连接'
              : `${C * U} pC`
            : spacing
              ? done
                ? i
                  ? '电压 2U'
                  : '电压 U'
                : '电荷量 Q'
              : done
                ? '40 pF'
                : '待测电容',
          done ? teal : ink
        )
      }
      return plate(
        comparison
          ? '两个电容都增至 80 皮法。甲电压 9 伏、电荷量 720 皮库，乙电压 4.5 伏、电荷量 360 皮库。'
          : spacing
            ? '断电绝缘，右侧板距为左侧两倍，两者极板电荷量相同。'
            : '同一电容器在 3 伏时带 120 皮库，6 伏时带 240 皮库。',
        art,
        196
      )
    }
    function droplet(i, done) {
      const closed = i === 2,
        u = 141,
        y = closed ? 80 : 103
      let art =
        conductor(25, 34, 156, -1) +
        conductor(77, 150, 156, 1) +
        dot(u, y, 6, brick) +
        mark(u, y, 1, white, 2.4)
      art += brace(77, 174, 181, '正对区') + caption(130, 22, closed ? '重新接回原电源' : '断电后错开极板')
      art +=
        dash(77, 51, 77, 145) +
        dash(181, 51, 181, 145) +
        arrow(102, 132, 102, closed ? 88 : 66, teal, 2.4) +
        t(89, 84, 'E', teal)
      art += split(245, 18, 173)
      if (done || i === 1) {
        const electric = closed ? 36 : 54
        art +=
          dot(294, 103, 3, ink) + arrow(294, 103, 294, 103 - electric, blue, 2.7) + t(320, 71, 'qE', blue)
        art += arrow(294, 103, 294, 139, ink, 2.7) + t(320, 132, 'mg')
      } else art += t(299, 104, closed ? '接回瞬间' : '带正电', ink)
      if (i === 1 && done) art += t(293, 175, '向上加速', teal)
      if (closed && done) art += arrow(u, y, u, y - 25, brick, 2.7) + t(u + 14, y - 16, 'v', brick)
      return plate('正油滴始终在极板重叠区内，下板带正电。上板错开了原来宽度的三分之一，板距不变。', art, 206)
    }
    islandMissions['P10-2'] = {
      title: '潮位电容塔',
      crew: 'cell',
      brief: '调节极板重叠和介质，让电容与场强同时达标。',
      intro: '滑动极板记录港湾潮位。换过介质后，探头读数偏离刻度，电容和板间场强都得调回指定值。',
      observe: lesson(
        '带电更多，电容一定更大吗',
        '同一只空气电容器分别接两种电压。极板的位置、形状和板间介质都没变，图中电荷量指正极板所带电荷量。',
        (_, done) => pairOfCaps(0, done),
        choose(
          '把充电电压从 3 V 提高到 6 V，电容怎样变化？',
          ['保持不变', '电压和电荷量都加倍，比值不变。'],
          ['变成两倍', '极板带电量加倍了。要看电容，还得同时看电压。'],
          ['变成一半', '如果只看分母，会漏掉电荷量也随电压变化。'],
          [tex`比较两次实验的 $Q/U$。`, tex`$1\ \mathrm{pC}/\mathrm{V}=1\ \mathrm{pF}$，注意两边的单位。`],
          tex`电容是 $C=Q/U$。两次算出的电容都是 $40\ \mathrm{pF}$。改变电容要从结构或介质入手。`
        )
      ),
      operate: bench(
        '重定潮位刻度',
        tex`每次先让空气电容器完全正对，接 $9\ \mathrm{V}$ 恒压源充电，此时 $C_0=40\ \mathrm{pF}$。先选电源状态，再移动极板并选介质。板距始终 $3\ \mathrm{mm}$，忽略漏电和边缘效应。`,
        {
          goal: '调到电容 60 pF、板间场强 2.0 kV/m。箭头越长，场强越大。正负号只表示极性。',
          controls: [
            control('移动前的开关', ['保持接通', '断开电源']),
            control('正对面积占原来的比例', ['100%', '75%', '50%']),
            control('充满板间的相对介电常数', ['1（空气）', '2', '4']),
          ],
          picture: plates,
          meters: (v) => [
            ['正极板电荷量', `${rounded(capacitor(v).Q)} pC`],
            ['板间电压', `${rounded(capacitor(v).U)} V`],
          ],
          check: (v) => {
            const a = capacitor(v)
            return !v[0]
              ? '接着恒压源时，板距不变，换介质或移板都调不动场强。'
              : a.C > 60
                ? '现在电容偏大。减小正对面积或减小相对介电常数试试。'
                : a.C < 60
                  ? '现在电容偏小。比较正对面积与介电常数的乘积。'
                  : true
          },
          hints: [
            '板距不变，先从目标场强算出所需电压。',
            tex`$U=Ed=6\ \mathrm{V}$，不能一直连接原来的恒压源。`,
            tex`断开后 $Q$ 保持原值。还应满足 $\varepsilon_r S/S_0=60/40$。`,
          ],
          pass: '断开电源，面积保留 75%，介电常数加倍。电容变为原来的 1.5 倍，电荷量仍为 360 pC，电压降到 6 V。',
          submit: '校准潮位计',
        }
      ),
      discover: lesson(
        '根据电量找出开关状态',
        '甲、乙原来均为 40 pF，分别接 9 V 恒压源充满。只有一只断电并保持绝缘，随后都换入同样的介质，电容均增至 80 pF。',
        (_, done) => pairOfCaps(1, done),
        choose(
          '根据换入介质后的读数，哪一只曾断开电源？',
          ['乙', '乙的电荷量仍是起初的 360 pC。'],
          ['甲', '甲电压没变，但电荷量加倍了，需要有外部电荷通路。'],
          ['两者无法区分', '初态相同。先算出共同的初始电荷量，再对照新读数。'],
          ['断开后绝缘良好，极板不能再与电源交换电荷。', tex`用 $Q_0=C_0U_0$ 算出初值。`],
          '断开后守住的是电荷量。保持接通时电源维持电压不变，电荷量可以调整。'
        )
      ),
      derive: lesson(
        '先确定电容，再判断哪个量不变',
        '同一个空气平行板电容器先充电，再断开并绝缘。保持正对面积不变，把板距增至两倍，忽略边缘效应。',
        (i, done) => pairOfCaps(2, done, i),
        choose(
          '只改变板距，电容变成原来的多少？',
          ['一半', '结构改变，电容与板距成反比。'],
          ['两倍', '距离增大，在同样电压下极板容纳的电荷量反而减少。'],
          ['不变', '断开只保证电荷量不变，极板位置仍然能改变电容。'],
          [tex`平行板电容满足 $C\propto\varepsilon_r S/d$。`, '这次只有分母改变。'],
          tex`$C'=C/2$，而 $Q'=Q$。由 $U'=Q'/C'$ 得 $U'=2U$，增大板距使两板电势差变大。`
        ),
        choose(
          '板间匀强电场的场强大小怎样变？',
          ['保持不变', '电压和板距都加倍，二者比值不变。'],
          ['减为一半', '这是电源一直连接、电压不变时的结果。'],
          ['增至两倍', '电压增大时，还要考虑板距也增大。'],
          [tex`忽略边缘效应，$E'=U'/d'$。`, '把上一步的电压变化和已知的板距变化同时代入。'],
          tex`也可以直接消去电压，$E=Q/(Cd)$。当介质和面积固定时，$Cd$ 不变。改变板距对场强的影响取决于是否接电源。`
        )
      ),
      guide: lesson(
        '油滴会重新悬停吗',
        tex`水平平行板间，带正电的油滴起初静止。断开电源，保持板距不变，将正对面积减至原来的 $2/3$。油滴始终在正对区，忽略边缘效应、漏电、浮力和阻力，取 $g=10\ \mathrm{m/s^2}$。`,
        droplet,
        choose(
          '面积减小后，板间场强大小变为原来的多少？',
          ['1.5 倍', '电容减为原来的三分之二，电荷量不变，电压增至 1.5 倍。'],
          ['三分之二', '这是电容的变化比例，电压与电容的变化方向相反。'],
          ['保持不变', '断开且只改板距时场强不变。本题改变的是正对面积。'],
          ['电容随正对面积减小。', tex`比较 $E=Q/(Cd)$ 中的三个量。`],
          tex`$C'=2C/3$，$Q$ 和 $d$ 不变，所以 $E'=1.5E$，电场力仍然向上。`
        ),
        fill(
          '面积调好后，油滴加速度的大小是多少？',
          5,
          'm/s²',
          '加速度由合力决定，向上的电场力还要减去重力。',
          [tex`起初 $qE=mg$。`, tex`向上为正，$ma=1.5qE-mg$。`],
          tex`合力大小为 $0.5mg$，加速度向上，大小为 $5\ \mathrm{m/s^2}$。`
        ),
        choose(
          '油滴已经向上运动。保持新面积，按原极性接回原恒压源，忽略接通过程的时间。随后油滴如何运动？',
          ['在板间继续匀速向上', '电压恢复，电场力又与重力平衡，原有的速度保留下来。'],
          ['立刻在原地静止', '合力为零保证速度不变，不能把已有速度抹去。'],
          ['继续加速上升', '接回电源后，电荷量可以变化，板间电压要回到原值。'],
          ['接通后按原来的电压和一直没变的板距求场强。', '先判断加速度，再看接通瞬间的速度。'],
          '把静力平衡条件用到运动题时，要区分速度与加速度。恢复受力平衡后，油滴仍会以已有速度向上运动，直到离开这一运动区间。'
        )
      ),
    }
  }

  {
    const anode = [60, 90, 120],
      deflection = [-30, 15, 30, 45]
    // Positive height points up. U is the lower plate potential minus the
    // upper one. A grazing hit is included in the collision test.
    function path(v0, U, q = 1, L = 6, d = 3, D = 6, start = 0) {
      const shift = (q * U * L * L) / (4 * d * v0)
      const exit = start + shift,
        slope = (2 * shift) / L,
        screen = exit + slope * D
      const hit = Math.abs(exit) >= d / 2
      const fraction = hit ? Math.sqrt(((Math.sign(shift) * d) / 2 - start) / shift) : 1
      return { v0, U, q, L, d, D, start, shift, exit, slope, screen, hit, fraction }
    }
    const beam = (v) => path(anode[v[0]], deflection[v[1]])
    function chamber(
      s,
      {
        guide = false,
        unknown = false,
        trace = true,
        detector = true,
        target = false,
        won = false,
        pitch = false,
        measure = false,
      } = {}
    ) {
      const { v0, U, q, L, d, D, start, shift, exit, screen, hit, fraction } = s
      const a = 70,
        b = 286,
        y = 106,
        k = (b - a) / (L + D),
        u = a + L * k
      const center = y - k * start,
        top = y - (k * d) / 2,
        bot = y + (k * d) / 2
      const sign = Math.sign(U)
      let art = caption(34, 22, '加速') + caption((a + u) / 2, 22, '偏转') + caption((u + b) / 2, 22, '无场')
      art += panel(10, center - 24, 40, 48, 'slate') + r(20, center - 15, 31, 30, '#e2f4ef')
      art += panel(41, center - 21, 9, 16, 'ochre') + panel(41, center + 5, 9, 16, 'ochre')
      art += bead(25, center, q, 9) + arrow(35, center, 35 + Math.sqrt(v0) * 3, center, teal, 2, 6)
      art += r(a, top, u - a, bot - top, '#e3f2f4') + dash(a, y, b, y, gray, 1, '5 3')
      art += unknown
        ? panel(a, top - 13, u - a, 13, 'slate') + panel(a, bot, u - a, 13, 'slate')
        : conductor(a, top - 13, u - a, -sign) + conductor(a, bot, u - a, sign)
      if (!unknown && U) {
        const cx = u - 16,
          cy = y + Math.sign(shift) * 13
        art += arrow(cx, cy + U * 0.22, cx, cy - U * 0.22, blue, 2)
      }
      if (trace) {
        const xStop = a + fraction * L * k,
          yStop = center - shift * fraction * fraction * k
        art += p(
          'M' + a + ' ' + center + 'Q' + (a + xStop) / 2 + ' ' + center + ' ' + xStop + ' ' + yStop,
          brick,
          2.4
        )
        art += dot(xStop, yStop, hit ? 4.8 : 3.2, hit ? orange : brick)
        if (!hit && detector) art += l(u, y - k * exit, b, y - k * screen, brick, 2.4)
        if (pitch) art += dash((a + u) / 2, center, u, yStop, blue, 1.5) + dot((a + u) / 2, center, 3.3, blue)
      }
      art += panel(b, 34, 11, 140, 'slate') + rep(7, (i) => r(b, y + (i - 3) * k, 7, 1, white))
      if (target)
        art += p(`M${b - 5} ${y - 3 * k - 5}h-4v10h4`, teal, 2.3) + t(326, y - 3 * k + 5, '目标', teal)
      if (!hit && detector && trace) art += dot(b, y - screen * k, 4.3, won ? teal : orange)
      if (won) art += tick(326, 88)
      if (measure)
        art += guide
          ? t((a + u) / 2, 162, '20 V', teal)
          : dim(u + 17, y, u + 17, y - exit * k, teal) + t(u + 30, y - (exit * k) / 2 + 4, 'y', teal)
      if (guide && detector) art += t(325, y - 1.5 * k + 5, '落点', teal)
      art +=
        t(34, 196, `${v0} V`) +
        brace(a, 179, u, `${L} cm`) +
        brace(u, 179, b, guide && !pitch ? '待求' : `${D} cm`)
      return plate(
        `粒子从左向右，依次经过加速区、长 ${L} 厘米的平行板和无场区。` +
          (hit && trace ? '束流到达极板。' : ''),
        art,
        210
      )
    }
    islandMissions['P10-3'] = {
      title: '离子刻线窗',
      crew: 'flight',
      brief: '调节两段电压，让离子穿过极板并击中刻线。',
      intro: '导航屏上的定位刻线被风暴扰乱。调好离子束，让它从狭窄的偏转板间穿出，落到屏上指定位置。',
      observe: lesson(
        '电子往哪块板偏',
        '一束电子水平射入平行板。上板带正电、下板带负电，忽略重力和边缘效应，图中蓝箭头表示电场方向。',
        (_, done) => chamber(path(90, -30, -1), { trace: done }),
        choose(
          '刚进入偏转区，电子的加速度指向哪里？',
          ['竖直向上', '板间电场向下，电子带负电，电场力向上。'],
          ['竖直向下', '看清电子的电性。负电荷的受力方向与场强相反。'],
          ['水平向右', '入射速度向右不代表加速度向右。偏转区内的电场是竖直的。'],
          ['电场从正极板指向负极板。', tex`电场力 $\vec F=q\vec E$，电子的 $q<0$。`],
          '电子保留向右的水平速度，同时获得向上的分速度。离开电场后，沿出口速度方向做匀速直线运动。'
        )
      ),
      operate: bench(
        '把离子束引向上方刻线',
        tex`正离子从静止加速，沿中线射入长 $6\ \mathrm{cm}$、间距 $3\ \mathrm{cm}$ 的板间，出口距屏 $6\ \mathrm{cm}$。忽略重力和边缘效应，擦板也算碰撞。`,
        {
          goal: '穿过极板，在中线上方 3 cm 处击中屏幕。偏转电压取下板电势减上板电势。',
          controls: [
            control('加速电压', ['60 V', '90 V', '120 V']),
            control('偏转电压', ['−30 V', '+15 V', '+30 V', '+45 V']),
          ],
          picture: (v, done) => chamber(beam(v), { target: true, won: done }),
          meters: (v) => {
            const s = beam(v)
            return [
              ['轨迹', s.hit ? (s.shift > 0 ? '碰上板' : '碰下板') : '穿出'],
              ['出口高度', s.hit ? '无出射点' : `${signed(s.exit)} cm`],
            ]
          },
          check: (v) => {
            const s = beam(v)
            return s.shift < 0
              ? '现在电场向下，正离子先朝下板偏转。'
              : s.hit
                ? '到出口前已碰板或擦到板端。加快入射速度或减小偏转电压。'
                : s.screen < 3
                  ? '落点偏低。想想怎样增大向上的加速度，或延长板间的飞行时间。'
                  : s.screen > 3
                    ? '落点偏高，试试缩短离子在电场里的飞行时间。'
                    : true
          },
          hints: [
            '先看板的正负号。正离子要向上偏转，电场就得向上。',
            '离开极板后仍有向上的分速度，屏上偏移大于出口偏移。此处无场区与板等长，屏上偏移是出口的三倍。',
            tex`出口偏移应为 $1\ \mathrm{cm}$。由 $y=UL^2/(4dU_0)$ 比较偏转电压 $U$ 与加速电压 $U_0$。`,
          ],
          pass: '加速电压 90 V，偏转电压 +30 V。板内上升 1 cm，离板时已有向上分速度，在无场区又上升 2 cm。',
          submit: '发射校验',
        }
      ),
      discover: lesson(
        '离开电场之后',
        '正离子从中线射入，穿出偏转板时已经上升 1 cm。板长与出口到屏的水平距离相等，板外没有电场，不计重力。',
        (_, done) => chamber(path(90, 30), { detector: done, pitch: done }),
        choose(
          '从出口飞到屏，还会向上移动多少？',
          ['2 cm', '两段时间相等，板内的平均竖直速度只有出口竖直速度的一半。'],
          ['0 cm', '竖直加速度变为零时，已经获得的竖直速度仍然存在。'],
          ['1 cm', '两段用时相同，但第一段竖直速度不断增大，第二段保持竖直末速度。'],
          [
            '水平方向一直匀速，两段水平距离相等。',
            '比较匀加速阶段从零开始的平均竖直速度，与离板后的竖直分速度。',
          ],
          '屏上的总偏移是 3 cm。把出射直线反向延长，会经过偏转板中线的中点。'
        )
      ),
      derive: lesson(
        '把电压换成屏上位置',
        tex`正粒子电荷量 $q$、质量 $m$，从静止经 $U_0$ 加速后从中线射入。板长 $L$，板距 $d$，下板比上板电势高 $U$，忽略重力和边缘效应。`,
        (i, done) =>
          chamber(path(90, 30), {
            trace: i > 0 || done,
            detector: i === 2 && done,
            pitch: i === 2 && done,
            measure: i === 1 && done,
          }),
        choose(
          '怎样由加速电压得到入射速率？',
          [tex`$qU_0=\tfrac12mv_0^2$`, '加速区电场力做功等于动能增加量。'],
          [tex`$qU=\tfrac12mv_0^2$`, '加速区和偏转区有不同的电压，先只研究进入偏转区以前的运动。'],
          [tex`$q(U_0+U)=\tfrac12mv_0^2$`, '粒子没有从一块偏转板走到另一块板，也还没有进入偏转区。'],
          ['从静止出发，初动能为零。', '圈出加速区，在这段应用动能定理。'],
          tex`$v_0^2=2qU_0/m$。进入偏转区后，电场力竖直，水平速度继续保持 $v_0$。`
        ),
        choose(
          '假设顺利穿出板间，计算出口偏移时应使用怎样的加速度和时间？',
          [tex`$a=\dfrac{qU}{md}$，$t=\dfrac{L}{v_0}$`, '板距决定电场强度，板长决定水平飞行时间。'],
          [tex`$a=\dfrac{qU}{mL}$，$t=\dfrac{d}{v_0}$`, '沿场强方向量板距，沿入射方向量板长。'],
          [tex`$a=\dfrac{qU_0}{md}$，$t=\dfrac{L}{v_0}$`, '这里产生竖直加速度的是偏转电压。'],
          ['按上下方向和水平方向分开列式。', tex`用 $E=U/d$ 和 $L=v_0t$。`],
          tex`$y=\tfrac12at^2=\dfrac{UL^2}{4dU_0}$。用这个式子算完，还须比较 $y$ 与 $d/2$，判断是否撞板。`
        ),
        choose(
          tex`出口上升量为 $y$，无场区水平宽度为 $D$。屏上总偏移量是多少？`,
          [tex`$y+\dfrac{2yD}{L}$`, '板内轨迹的出口切线斜率为平均斜率的两倍。'],
          [tex`$y+\dfrac{yD}{L}$`, '离板后要沿出口瞬时速度走，不能沿入口与出口的连线走。'],
          [tex`$y\left(1+\dfrac{D}{L}\right)^2$`, '这样把无场区也算成了匀加速偏转区。'],
          [tex`出口时 $v_y=at$，出射方向的斜率为 $v_y/v_0$。`, tex`用 $at^2=2y$ 和 $v_0t=L$，先化简斜率。`],
          tex`出射方向与水平线夹角的正切为 $2y/L$。无场区再上升 $D\tan\theta$，最后加上已经上升的 $y$。`
        )
      ),
      guide: lesson(
        '从偏心入射反推电压',
        tex`电子从静止经 $80\ \mathrm{V}$ 加速，从中线下方 $0.50\ \mathrm{cm}$ 处水平进入偏转板，恰从出口中点射出。板长 $4.0\ \mathrm{cm}$，板距 $2.0\ \mathrm{cm}$。忽略重力及边缘效应。`,
        (i, done) =>
          chamber(path(80, -20, -1, 4, 2, 6, -0.5), {
            guide: true,
            unknown: i === 0 && !done,
            detector: i === 2,
            pitch: i === 2 && done,
            measure: i === 1 && done,
          }),
        choose(
          '哪块板电势较高？',
          ['上板', '电子要向上偏，电场必须向下。'],
          ['下板', '下板电势高意味着电场向上，电子受力会向下。'],
          ['两板等势', '若无偏转场，电子会保持原来的入射高度。'],
          ['先看电子从入射点到出口中点的高度变化。', '电场由高电势处指向低电势处，电子受力与电场反向。'],
          '电子在板间向上移动了 0.50 cm。计算时要用相对入射点的位移，不能把中线当成起点。'
        ),
        fill(
          '求两板间电势差的大小。',
          20,
          'V',
          '代入的是从入射点量起的偏移量。板长、板距和偏移可以统一用厘米。',
          [tex`电子的电荷量取绝对值，$y=|U|L^2/(4dU_0)$。`, tex`把式子改写为 $|U|=4dU_0y/L^2$。`],
          tex`$|U|=4\times2.0\times80\times0.50/4.0^2\ \mathrm{V}=20\ \mathrm{V}$。`
        ),
        fill(
          '若落点在中线上方 1.5 cm，出口到屏的水平距离是多少？',
          6,
          'cm',
          '出口已在中线上，离板后还要上升 1.5 cm。把这个高度除以出口方向的斜率。',
          ['先算从入射到离开这段轨迹的平均斜率。', tex`出射线斜率为 $2\times0.50/4.0$。`],
          tex`出口切线斜率为 $0.25$，故 $D=1.5/0.25\ \mathrm{cm}=6.0\ \mathrm{cm}$。`
        )
      ),
    }
  }

  // P11 · Conductors, meters and measurement
  {
    const lengths = [0.5, 1, 1.5],
      resistivities = [0.25, 0.5, 0.8]
    const strip = ([a, b, c]) => {
      const L = lengths[b],
        S = (c + 1) * 0.5,
        rho = resistivities[a]
      return { L, S, rho, R: (rho * L) / S, U: (2 * rho * L) / S, J: 2 / S }
    }
    function ribbon(v, done) {
      const { L, S, rho } = strip(v),
        w = 144 * L,
        h = 30 * S,
        x = 180 - w / 2,
        y = 100 - h / 2
      const col = ['clay', 'slate', 'iris'][v[0]]
      const colors = pal(col)
      let art = caption(180, 22, `合金${'甲乙丙'[v[0]]} · ρ = ${rho.toFixed(2)} Ω·mm²/m`)
      art += wire(16, 100, 344, 100) + arrow(12, 68, 57, 68, teal) + t(34, 54, '2 A', teal)
      art += panel(x, y, w, h, col) + r(x + 4, y + 4, w - 8, 3, colors[4])
      for (const z of [x, x + w])
        art += panel(z - 8, y - 6, 16, h + 12, 'ochre') + dot(z, y - 2, 3, ink) + dot(z, y + h + 2, 3, ink)
      art += brace(x, 148, x + w, `${L} m`) + t(180, 191, `宽 ${2 * S} mm，厚 0.50 mm`)
      art += dim(x + w + 20, y, x + w + 20, y + h, edge)
      if (done) art += tick(321, 169)
      return plate(
        `理想恒流源驱动均匀合金带，电流两安。接入长度 ${L} 米、宽 ${2 * S} 毫米，长和宽用不同的比例尺。`,
        art,
        207
      )
    }
    function drift(done) {
      let art = panel(19, 59, 322, 77, 'slate') + r(25, 65, 310, 65, ice)
      for (let j = 0; j < 3; j++) {
        for (let i = 0; i < 6; i++) {
          const x = 44 + 51 * i + 6 * (j % 2),
            y = 77 + j * 21
          art += dot(x, y, 7, blue) + mark(x, y, -1, white, 3) + arrow(x - 9, y, x - 19, y, blue, 1.4, 5)
        }
      }
      art += dash(174, 43, 174, 150, ink, 2) + t(174, 33, '截面 S') + t(111, 175, '电子定向移动', blue)
      art += arrow(43, 170, 23, 170, blue)
      if (done) art += arrow(216, 170, 294, 170, brick) + t(317, 175, 'I', brick)
      return plate('导体内自由电子的定向移动方向向左。蓝色小箭头只表示定向移动。', art, 197)
    }
    function volume(i, done) {
      if (i === 1) {
        let art = caption(91, 24, '首尾相接') + caption(269, 24, '并排接通') + split(180, 33, 144)
        art += wire(14, 100, 162, 100) + panel(24, 88, 62, 24, 'slate') + panel(88, 88, 62, 24, 'slate')
        art += branch('M196 100H210M210 76V124M210 76H328V124H210M328 100H344')
        art += panel(237, 64, 62, 24, 'slate') + panel(237, 112, 62, 24, 'slate')
        art += t(88, 164, done ? '电阻 2R' : '总长 2L') + t(269, 164, done ? '电阻 R/2' : '总截面积 2S')
        return plate('两段相同导线，左边首尾相接，右边两端并接。', art, 189)
      }
      let art = panel(18, 56, 324, 82, 'slate') + r(24, 62, 312, 70, ice) + r(113, 62, 135, 70, '#c2e7d4')
      art += rep(4, (i) =>
        rep(3, (j) => dot(134 + 30 * i, 76 + 22 * j, 7, blue) + mark(134 + 30 * i, 76 + 22 * j, -1, white, 3))
      )
      art += dash(113, 46, 113, 148, ink, 1.7) + dash(248, 46, 248, 148, gray) + t(113, 32, '截面 S')
      art += brace(113, 150, 248, 'vΔt') + arrow(101, 101, 45, 101, blue) + t(73, 88, 'v', blue)
      if (done) art += t(246, 32, '体积 SvΔt', teal)
      return plate(
        '定向移动模型。短时间内向左平移一段距离，绿色体积内的自由电子等效地通过左侧截面。',
        art,
        190
      )
    }
    function screw(i, done) {
      if (i === 2) {
        const k = 54
        let art = caption(180, 22, '校正后的截面与有效长度')
        art += ball(75, 96, k, 'slate') + o(75, 96, k - 5, '#cce4e3', light, 1.4) + dot(75, 96, 2, ink)
        art += dim(21, 96, 129, 96, ink) + t(75, 172, '直径 0.600 mm')
        art += panel(181, 85, 153, 22, 'slate') + brace(181, 126, 334, '0.90 m') + t(258, 69, '2.00 Ω')
        if (done) art += t(258, 181, 'S = 0.2826 mm²', teal)
        return plate('均匀圆线半径是直径的一半，直径为 0.600 毫米，长度为 0.90 米。', art, 198)
      }
      const x = 226.8,
        y = 97
      let art = panel(19, 53, 310, 88, 'slate') + r(24, 57, 245, 78, '#dceae8')
      art += l(26, y, x, y, ink, 1.7) + l(47, y, 47, 75, ink, 1.7) + t(47, 71, '0')
      art += l(192, y, 192, 119, ink, 1.7) + t(83, 124, '固定套筒')
      art += p(`M${x} 35L271 19H336V175H271L${x} 159Z`, ink, 1.6, '#f6e3b7')
      art += panel(289, 19, 48, 156, 'ochre') + rep(8, (i) => r(296 + 5 * i, 23, 2, 148, '#9a6730'))
      for (let n = 5; n <= 20; n++) {
        const ty = y + (12 - n) * 8
        art += l(x, ty, x + (n % 5 === 0 ? 24 : 13), ty, ink, 1.3)
        if (n % 5 === 0) art += t(267, ty + 5, String(n))
      }
      if (done || i) art += arrow(165, 122, 189, 116, brick) + arrow(272, y, x + 15, y, brick)
      art += t(125, 27, '分度值 0.01 mm')
      art += t(
        180,
        195,
        i === 1 && done ? '校正后 0.600 mm' : i || done ? '示值 0.620 mm' : '下排为半毫米刻线',
        i || done ? teal : ink
      )
      return plate('螺旋测微器局部放大示意。固定套筒的半毫米刻线露出，基准线对准可动刻度第 12 格。', art, 211)
    }
    islandMissions['P11-1'] = {
      title: '合金带工坊',
      crew: 'belt',
      brief: '裁出一条既满足电压要求又不过载的合金带。',
      intro: '镜头上的海雾迟迟不散。给除雾器换一条合金带，既要匹配控制器的电压，也要保护细窄的导体。',
      observe: lesson(
        '看清通过截面的是谁',
        '金属导体处于稳恒通电状态。蓝色小箭头表示自由电子定向移动的方向。',
        (_, done) => drift(done),
        choose(
          '通过图示截面的电流方向如何？',
          ['向右', '负电荷向左移动，约定的电流方向向右。'],
          ['向左', '电流方向按正电荷定向移动的方向规定。'],
          ['没有电流', '导体整体电中性，不妨碍自由电子相对晶格定向移动。'],
          ['先判断导电粒子的电性。', '想象一个等量正电荷向相反方向通过同一截面。'],
          tex`稳恒电流的大小为 $I=|\Delta q|/\Delta t$。只统计穿过指定截面的净电荷量，电子的无规则热运动不形成净电流。`
        )
      ),
      operate: bench(
        '按负载裁切合金带',
        tex`恒流源提供 $2.0\ \mathrm{A}$，合金带厚度固定为 $0.50\ \mathrm{mm}$，温度不变。材料标注的电阻率单位为 $\Omega\cdot\mathrm{mm^2/m}$，长宽分开示意。`,
        {
          goal: '让合金带两端电压恰为 1.50 V，每平方毫米截面通过的电流不超过 2.0 A。',
          controls: [
            control('合金及电阻率', ['甲 0.25', '乙 0.50', '丙 0.80']),
            control('有效长度', ['0.5 m', '1.0 m', '1.5 m']),
            control('带宽', ['1 mm', '2 mm', '3 mm']),
          ],
          picture: ribbon,
          meters: (v) => [
            ['横截面积', `${strip(v).S} mm²`],
            ['电阻', `${rounded(strip(v).R, 3)} Ω`],
          ],
          check: (v) => {
            const a = strip(v)
            return a.J > 2
              ? '带太窄了。把总电流除以截面积，核对每平方毫米要通过多少电流。'
              : a.U < 1.5
                ? '电压不足。固定截面积，试着增加有效长度或换用电阻率更大的合金。'
                : a.U > 1.5
                  ? '电压偏高。固定材料和带宽，缩短导体能使电阻下降。'
                  : true
          },
          hints: [
            '宽度乘厚度就是截面积。先用截面积排除会过载的带宽。',
            tex`由 $U=IR$ 求出目标电阻。`,
            tex`用 $R=\rho L/S$，这里 $L$ 用米、$S$ 用平方毫米，不必额外换算。`,
          ],
          pass: '乙合金长 1.5 m、宽 2 mm 时，截面积 1.0 mm²，电阻 0.75 Ω。端电压和单位截面积电流都符合要求。',
          submit: '裁切并试通电',
        }
      ),
      discover: lesson(
        '只加长导体，改变了什么',
        '两段均匀导体材料、温度和横截面积相同，乙的长度是甲的两倍。分别接入同一理想恒流源。',
        (_, done) =>
          plate(
            '两段粗细相同的导体，乙的长度为甲的两倍，电流相同。',
            t(42, 63, '甲') +
              panel(78, 45, 101, 24, 'slate') +
              t(42, 130, '乙') +
              panel(78, 112, 202, 24, 'slate') +
              arrow(90, 33, 142, 33, teal) +
              arrow(90, 100, 142, 100, teal) +
              t(161, 37, 'I') +
              t(161, 104, 'I') +
              t(180, 174, done ? '长度加倍，电压加倍' : '温度和截面积相同', teal),
            193
          ),
        choose(
          '若甲的电压为 U，乙的电压是多少？',
          ['2U', '电流相同，电阻加倍，电压也加倍。'],
          ['U', '恒流源维持的是通过导体的电流，并不维持端电压。'],
          ['U/2', '导体变长，相当于把两段相同导体串联。'],
          ['把乙从中间分成两段看。', '同样的电流依次通过两段，电势降相加。'],
          '只改变长度时，电阻与长度成正比。保持电流不变，就可以用电压的比值比较电阻。'
        )
      ),
      derive: lesson(
        '电流和电阻为什么都含截面积',
        tex`同种均匀导体内单位体积的自由电子数为 $n$，电子电荷量大小为 $e$。用定向移动速率 $v$ 描述电子的整体漂移。`,
        volume,
        choose(
          tex`在 $\Delta t$ 内，等效通过截面 $S$ 的电子数怎样算？`,
          [tex`$nSv\Delta t$`, '先找长度，再乘截面积得到体积，最后乘电子数密度。'],
          [tex`$nS$`, '少了一段长度。单位体积电子数乘面积还得不到电子个数。'],
          [tex`$neSv\Delta t$`, '这个式子给出通过截面的电荷量大小，题目要电子个数。'],
          [tex`电子整体定向移动距离为 $v\Delta t$。`, '把染色部分想成一段切下的导体。'],
          tex`通过的电荷量大小为 $neSv\Delta t$，除以时间就得到 $I=neSv$。同一材料在相同电流下，截面积越大，定向移动速率越小。`
        ),
        choose(
          '取两段完全相同、电阻为 R 的导线。首尾串接和两端并接时，总电阻分别是多少？',
          [tex`$2R$ 和 $R/2$`, '首尾相接使路径加长，并排接通增加有效截面。'],
          [tex`$2R$ 和 $2R$`, '并联时，相同电压下能通过的总电流会加倍。'],
          [tex`$R/2$ 和 $2R$`, '串联时电流相同，总电压是两段电压之和。'],
          ['比较串联时的总电压与并联时的总电流。', tex`再用 $R_{\text{总}}=U_{\text{总}}/I_{\text{总}}$。`],
          tex`均匀导线可分成很多等长段或并排的细丝。固定材料和温度，$R$ 正比于 $L$、反比于 $S$。比例系数叫电阻率，$R=\rho L/S$。`
        )
      ),
      guide: lesson(
        '校正测微器再算电阻率',
        tex`金属丝接入长度 $0.90\ \mathrm{m}$，电阻 $2.00\ \Omega$。螺旋测微器两测砧接触时仍显示 $+0.020\ \mathrm{mm}$。测量时刻线正好对齐，取 $\pi=3.14$。`,
        screw,
        fill(
          '先不要做零点校正。图中测微器的示值是多少？',
          0.62,
          'mm',
          '检查半毫米刻线是否露出，再读出基准线对齐的可动刻度。',
          ['固定套筒上方看整毫米，下方看半毫米。', '半毫米刻线已露出，基准线对齐可动刻度第 12 格。'],
          tex`示值为 $(0.500+12.0\times0.01)\ \mathrm{mm}=0.620\ \mathrm{mm}$。`,
          3
        ),
        fill(
          '扣除零点误差后，金属丝直径是多少？',
          0.6,
          'mm',
          '测砧接触时真实间距为零，正的零点示值使所有读数偏大。',
          ['写出“示值等于真值加零点示值”。', tex`把 $0.620\ \mathrm{mm}$ 和 $+0.020\ \mathrm{mm}$ 代入。`],
          tex`修正后 $d=0.600\ \mathrm{mm}$。测量多个位置时，系统性的零点误差也要先校正。`,
          3
        ),
        fill(
          '求电阻率，长度用米，截面积用平方毫米。',
          0.628,
          'Ω·mm²/m',
          '计算圆面积时要先把直径除以二。所求单位已经含平方毫米。',
          [tex`$S=\pi d^2/4$。`, tex`由 $R=\rho L/S$ 反解 $\rho=RS/L$。`],
          tex`$S=0.2826\ \mathrm{mm^2}$，$\rho=0.628\ \Omega\cdot\mathrm{mm^2/m}$。换成国际单位制是 $6.28\times10^{-7}\ \Omega\cdot\mathrm{m}$。`,
          3
        )
      ),
    }
  }

  {
    const resistances = [10, 12, 20, 60]
    // Currents here are in mA. The simulation predicts overload without
    // actually applying an excessive current to a physical movement.
    const movement = ([parallel, j]) => (parallel ? (8 * resistances[j]) / (60 + resistances[j]) : 8)
    function conversion(v, done) {
      const [parallel, j] = v,
        R = resistances[j],
        current = movement(v),
        stop = current > 2
      let art = caption(85, 22, parallel ? '并联接入' : '串联接入') + split(171, 14, 167)
      art += branch('M13 98H39M137 98H159')
      if (parallel)
        art +=
          branch('M39 98V55H137V142H39V98') +
          node(39, 98) +
          node(137, 98) +
          meter(88, 55, 'G', teal) +
          resistor(88, 142, `${R} Ω`, 45 + R / 2)
      else art += branch('M39 98H137') + meter(54, 98, 'G', teal) + resistor(112, 98, `${R} Ω`, 45 + R / 2)
      art += connector(13, 98) + connector(159, 98) + arrow(14, 179, 60, 179, teal) + t(98, 184, '8 mA', teal)
      art += panel(183, 30, 168, 130, 'slate') + r(189, 36, 156, 118, ivory)
      const x = 267,
        y = 132
      art += arc(x, y, 60, 210, 330, ink)
      for (let j = 0; j <= 6; j++) {
        const a = 210 + 20 * j
        art += l(...xy(x, y, 60, a), ...xy(x, y, j % 2 ? 55 : 51, a), ink, 1.6)
        if (!(j % 2)) art += t(...xy(x, y + 4, 75, a), ['0', '1/3', '2/3', '1'][j / 2], ink, 13)
      }
      art += needle(x, y, 52, current / 2, stop ? brick : teal)
      art += caption(267, 184, stop ? '预测过载' : done ? '校准成功' : '满偏比例', stop ? brick : teal)
      return plate(
        `表头 G 与 ${R} 欧的电阻${parallel ? '并联' : '串联'}，指针刻度以满偏为一。${stop ? '预测过载，指针按上限显示。' : ''}`,
        art,
        201
      )
    }
    function junction(done) {
      let art = branch('M20 93H86V47H274V139H86V93M274 93H340') + node(86, 93) + node(274, 93)
      art += resistor(181, 47, '甲') + resistor(181, 139, '乙') + arrow(24, 93, 68, 93, teal)
      art += arrow(97, 47, 137, 47, teal) + arrow(97, 139, 137, 139, teal)
      art += t(115, 30, '3 mA') + t(115, 173, '5 mA') + t(47, 76, done ? '8 mA' : 'I', teal)
      return plate('干路的稳恒电流在左侧节点分流，甲、乙支路分别向右通过三毫安和五毫安。', art, 192)
    }
    function ranges(kind, done, mode = false) {
      let art = caption(180, 24, kind ? '扩大电流量程' : '扩大电压量程')
      if (mode) {
        art += branch('M30 91H330') + meter(180, 91, 'G')
        art += t(180, 144, '用一个电阻保护表头', teal)
      } else if (kind) {
        art += branch('M30 92H93V59H267V128H93V92M267 92H330') + node(93, 92) + node(267, 92)
        art += meter(180, 59, 'G') + resistor(180, 128, 'R')
        if (done)
          art +=
            arrow(112, 59, 146, 59, teal) +
            arrow(112, 128, 146, 128, brick) +
            t(180, 169, '两支路电压相等', teal)
      } else {
        art += branch('M30 92H330') + meter(125, 92, 'G') + resistor(237, 92, 'R')
        if (done) art += brace(54, 129, 302, '同一电流通过两元件')
      }
      art += connector(30, mode ? 91 : 92) + connector(330, mode ? 91 : 92)
      return plate('表头与外接电阻的量程改装示意。', art, 187)
    }
    function shunt(i, done) {
      let art = branch('M18 106H65V50H294V150H65V106M294 106H340M180 150V185')
      art += node(65, 106) + node(294, 106) + node(180, 150) + meter(180, 50, 'G')
      art += resistor(121, 150, 'R₁') + resistor(238, 150, 'R₂')
      art +=
        connector(18, 106, brick) +
        connector(340, 106, i ? ink : brick) +
        connector(180, 185, i ? brick : ink)
      art += t(18, 89, 'A') + t(340, 89, 'C') + t(198, 190, 'B')
      art += t(180, 20, '0.50 mA · 96 Ω') + t(178, 102, i ? '接 A、B' : '接 A、C', brick)
      if (done) {
        art += arrow(94, 50, 148, 50, teal) + arrow(96, 130, 145, 130, teal)
        art += i ? arrow(264, 130, 211, 130, teal) : arrow(211, 130, 264, 130, teal)
      }
      if (i === 2 && done) art += t(118, 183, '6 Ω', teal) + t(252, 183, '18 Ω', teal)
      return plate(
        `G 在上支路。下支路从 A 端经电阻一到 B 端，再经电阻二到 C 端。外电路接 A 与${i ? ' B' : ' C'}。`,
        art,
        207
      )
    }
    islandMissions['P11-2'] = {
      title: '表头改装铺',
      crew: 'cell',
      brief: '改装一只小量程表头，让它安全读出港灯电流。',
      intro: '港灯的巡检回路需要一只毫安表。库存只剩小表头和几只电阻，接好支路，再对照校准电流看偏角。',
      observe: lesson(
        '一个节点，两股电流',
        '电路中的电流已经稳定。图中箭头是约定的电流方向，忽略导线电阻。',
        (_, done) => junction(done),
        fill(
          '进入左侧节点的干路电流是多少？',
          8,
          'mA',
          '按箭头区分流入和流出。甲、乙两支电流都是从左侧节点流出的。',
          ['电流稳定时，节点上的电荷不持续积累。', '取相同的 1 秒，比较通过干路和两支路的电荷量。'],
          tex`$I=I_{\text{甲}}+I_{\text{乙}}=8\ \mathrm{mA}$。要使小表头只通过一部分电流，就得为多余的电流留出另一条路。`
        )
      ),
      operate: bench(
        '把指针调到满偏的三分之二',
        tex`表头 G 内阻 $60\ \Omega$，满偏电流 $2.0\ \mathrm{mA}$，偏角与电流成正比。用仿真电路接入 $8.0\ \mathrm{mA}$ 的校准电流，预测过载时指针只显示到上限。`,
        {
          goal: '只加一只电阻，使校准电流通过改装表时，表头偏转到满刻度的 2/3。',
          controls: [
            control('电阻与表头的接法', ['串联', '并联']),
            control('外加电阻', ['10 Ω', '12 Ω', '20 Ω', '60 Ω']),
          ],
          picture: conversion,
          meters: (v) => [
            ['预计通过表头', `${rounded(movement(v), 3)} mA`],
            ['预计通过外加电阻', `${rounded(v[0] ? 8 - movement(v) : 8, 3)} mA`],
          ],
          check: (v) =>
            !v[0]
              ? '串联只能分压，8 mA 仍全部通过表头，会使它过载。'
              : movement(v) > 4 / 3
                ? '表头电流偏大。让并联支路的电阻更小，多分走一些电流。'
                : movement(v) < 4 / 3
                  ? '表头电流偏小。并联电阻太小，分走的电流过多。'
                  : true,
          hints: [
            '先让一部分电流绕过表头。',
            tex`目标表头电流是 $2\times\dfrac23\ \mathrm{mA}$，其余电流走分流支路。`,
            '两支路电压相等，电流比与电阻比互为倒数。',
          ],
          pass: '并联 12 Ω 后，表头和分流电阻的电流比为 1 比 5。总电流 8 mA 时表头通过 4/3 mA，改装表量程为 12 mA。',
          submit: '检查量程',
        }
      ),
      discover: lesson(
        '换成电压表该怎么办',
        '同一表头既可以改装成电流表，也可以改装成电压表。现在要测量超过表头满偏电压的电压。',
        (_, done) => ranges(0, done, !done),
        choose(
          '怎样让外加电阻承担多出的电压？',
          ['将它与表头串联', '各串联元件的电压之和等于两端总电压。'],
          ['将它与表头并联', '并联元件的电压相同，表头仍承受全部外加电压。'],
          ['用理想导线把表头两端连接起来', '这样表头被短路，不能显示被测电压。'],
          ['要减少表头两端的电势差。', '比较串联、并联中各部分电压和总电压的关系。'],
          '串联分压可以扩大电压量程，并联分流可以扩大电流量程。接入实际电路时，还要把改装表的内阻算进去。'
        )
      ),
      derive: lesson(
        '抓住表头刚好满偏的状态',
        tex`表头内阻为 $R_g$、满偏电流为 $I_g$。改装后总量程是原量程的 $n$ 倍，$n>1$。`,
        ranges,
        choose(
          '扩大电压量程需串联多大电阻？',
          [tex`$(n-1)R_g$`, '总电阻要变为原来的 n 倍，表头本身已占一份。'],
          [tex`$nR_g$`, '这是改装表的总内阻，没扣掉表头本身的电阻。'],
          [tex`$R_g/(n-1)$`, '串联电路要多承担电压，需要随量程增大而增大的电阻。'],
          [tex`原来刚满偏时两端电压为 $I_gR_g$。`, tex`改装后写 $nI_gR_g=I_g(R_g+R)$。`],
          tex`满偏时表头电流不变，新增电阻的电压是 $(n-1)I_gR_g$。除以 $I_g$，得到所需串联电阻。`
        ),
        choose(
          '扩大电流量程需并联多大电阻？',
          [tex`$R_g/(n-1)$`, '外接电阻通过的电流是表头的 n−1 倍，电阻应相应减小。'],
          [tex`$R_g/n$`, '这是改装后的等效内阻，不能当成并上去的电阻。'],
          [tex`$(n-1)R_g$`, '两支路电压相同，要多分电流应减小支路电阻。'],
          [tex`总电流 $nI_g$ 中已有 $I_g$ 走表头。`, tex`并联支路电压相同，$I_gR_g=(n-1)I_gR$。`],
          tex`分流电阻为 $R_g/(n-1)$。总电流是原来的 $n$ 倍而端电压不变，故改装表内阻为 $R_g/n$。`
        )
      ),
      guide: lesson(
        '三只接线柱，两种量程',
        tex`表头满偏电流 $0.50\ \mathrm{mA}$，内阻 $96\ \Omega$。A 是公共流入端，接 A、C 时量程为 $2.5\ \mathrm{mA}$，接 A、B 时量程为 $10\ \mathrm{mA}$。另一个接线柱悬空。`,
        shunt,
        fill(
          tex`先接 A、C。求 $R_1+R_2$。`,
          24,
          'Ω',
          'B 端悬空，两只电阻串联，合起来分走表头以外的电流。',
          [tex`量程是表头满偏电流的 $5$ 倍。`, tex`用 $I_gR_g=(2.5-0.50)\ \mathrm{mA}\cdot(R_1+R_2)$。`],
          tex`表头支路电压 $48\ \mathrm{mV}$，两只电阻串联后通过 $2.0\ \mathrm{mA}$，所以 $R_1+R_2=24\ \Omega$。`
        ),
        choose(
          '改接 A、B。哪两部分现在并联？',
          [tex`$R_1$ 与“表头串联 $R_2$”`, '从 A 出发经表头到 C，电流还要穿过第二只电阻才能到 B。'],
          [tex`表头与 $R_1$`, '表头的一端接 C，第一只电阻的另一端接 B，二者没有共用两个节点。'],
          [tex`表头与“$R_1$ 串联 $R_2$”`, 'B 端现在接入外电路，两只电阻不再通过同一电流。'],
          ['把没有接外电路的 C 看成普通接点。', '从 A 向两个方向分别走到 B，遇到哪些元件？'],
          tex`满偏时 $R_2$ 中的电流方向变为从 C 到 B，大小仍是 $0.50\ \mathrm{mA}$。$R_1$ 则通过剩余的 $9.5\ \mathrm{mA}$。`
        ),
        fill(
          tex`利用两种量程，求 $R_1$。`,
          6,
          'Ω',
          '流过表头的支路还包括第二只电阻。先列两支路电压相等，再代入电阻之和。',
          [tex`$9.5R_1=0.50(96+R_2)$，用毫安和欧姆代入数值。`, tex`把 $R_2=24-R_1$ 代入。`],
          tex`解得 $R_1=6\ \Omega$，$R_2=18\ \Omega$。核对 A、B 端电压，两条路径都得到 $57\ \mathrm{mV}$。`
        )
      ),
    }
  }

  {
    const factors = [1, 10, 100, 1000]
    // Scale divisions correspond to R = R_c(1/f−1), where f is pointer
    // deflection / full scale after zeroing. The untrimmed series excess
    // is R_c/4, so shorting the probes gives only 80 percent deflection.
    const deflect = ([i, zero, alone]) => {
      const center = 20 * factors[i],
        load = alone ? 1200 : 800
      return center / (center * (zero ? 1 : 1.25) + load)
    }
    function dial(v, done, open = false) {
      const [i, zero, alone] = v,
        x = 180,
        y = 149
      const f = open ? 0 : deflect(v)
      let art = panel(16, 5, 328, 159, 'slate') + r(22, 11, 316, 146, ivory)
      art += arc(x, y, 101, 210, 330, ink)
      for (const R of [
        Infinity,
        200,
        100,
        80,
        60,
        50,
        40,
        35,
        30,
        25,
        20,
        18,
        16,
        14,
        12,
        10,
        9,
        8,
        7,
        6,
        5,
        4,
        3,
        2,
        1,
        0,
      ]) {
        const angle = 210 + (120 * 20) / (20 + R)
        const major = [Infinity, 100, 50, 20, 10, 5, 0].includes(R)
        art += l(...xy(x, y, 101, angle), ...xy(x, y, major ? 88 : 95, angle), ink, 1.4)
        if (major) art += t(...xy(x, y + 5, 119, angle), R === Infinity ? '∞' : String(R), ink, 14)
      }
      art += caption(59, 139, `Ω ×${factors[i]}`) + needle(x, y, 95, f, brick)
      if (open) {
        art +=
          wire(87, 162, 143, 190) + wire(273, 162, 217, 190) + dot(143, 190, 5, brick) + dot(217, 190, 5, ink)
        if (done) art += t(180, 190, '开路')
      } else {
        art += caption(63, 189, zero ? '已调零' : '未调零', zero ? teal : brick)
        art +=
          branch('M124 177H236') + resistor(180, 177, 'Rₓ') + connector(124, 177, brick) + connector(236, 177)
        if (!alone) art += branch('M135 177V202H225V177') + resistor(180, 202, '支路')
        art += t(289, 189, done ? '1.2 kΩ' : alone ? '已隔离' : '仍并联', alone ? teal : brick)
      }
      return plate(
        `欧姆刻度从左侧无穷大到右侧零，中值二十。当前倍率为 ${factors[i]}。${open ? '两表笔分开。' : '指针偏转约为满偏的 ' + rounded(100 * f, 1) + '%。'}`,
        art,
        222
      )
    }
    function placement(outer, done) {
      const x = outer ? 154 : 49
      let art = branch('M19 128H341') + branch(`M${x} 128V54H309V128`)
      art += meter(100, 128, 'A') + meter((x + 309) / 2, 54, 'V') + resistor(235, 128, 'Rₓ')
      art += node(x, 128) + node(309, 128) + connector(19, 128, brick) + connector(341, 128)
      art += arrow(18, 99, 43, 99, teal) + t(31, 86, 'I', teal)
      art += caption(180, 20, outer ? '电流表外接' : '电流表内接')
      if (done) {
        art += outer
          ? arrow(154, 105, 154, 68, blue) +
            t(176, 81, 'Iᵥ', blue) +
            arrow(168, 128, 198, 128, brick) +
            t(185, 115, 'Iₓ', brick)
          : brace(49, 158, 309, '电压表跨两元件', blue)
      }
      return plate(
        outer ? '电流表在干路，电压表只与待测电阻并联。' : '电压表跨接在电流表和待测电阻串联部分的两端。',
        art,
        197
      )
    }
    function load(i, done) {
      let art = branch('M42 179V49H310V179H42M171 49V117H310')
      art +=
        node(171, 49) +
        node(310, 117) +
        resistor(105, 49, '90 Ω', 65) +
        resistor(239, 49, i === 2 && done ? '40 Ω' : 'Rₓ', 65)
      art += meter(239, 117, 'V', blue) + dcSource(140, 179) + t(83, 165, '12 V')
      art += t(239, 91, '3.0 V', blue) + t(240, 155, '120 Ω', blue)
      art += arrow(42, 135, 42, 83, teal)
      if (i > 0 || done) art += t(86, 101, '100 mA', teal)
      if (i > 1 || (i === 1 && done)) art += arrow(171, 117, 207, 117, blue) + t(181, 145, '25 mA', blue)
      return plate(
        '理想电源十二伏，九十欧电阻串联在干路。电压表与待测电阻并联，内阻一百二十欧，示数三伏。',
        art,
        205
      )
    }
    islandMissions['P11-3'] = {
      title: '检修表箱',
      crew: 'cell',
      brief: '隔离故障支路，调好欧姆挡，量出备用元件阻值。',
      intro: '修复讯号灯前要检查一只标记磨损的电阻。先让检修表给出可信的读数，再核对表本身对电路的影响。',
      observe: lesson(
        '为什么欧姆刻度是反的',
        '指针式多用电表拨到欧姆挡，表内有电源。两支表笔分开，指针停在左端。',
        (_, done) => dial([0, 1, 1], done, true),
        choose(
          '左端为什么标着无穷大？',
          ['表笔间断路，表头电流为零', '外接电阻越大，表内电流越小，指针越靠左。'],
          ['表内电源的电压最大', '指针首先响应的是表头电流。两表笔开路时没有电流。'],
          ['两表笔之间电阻为零', '表笔短接才对应外接电阻为零，调零正确时指针应到右端。'],
          ['欧姆挡用内部电源给回路供电。', '先想两支表笔分开时，电流有没有完整回路。'],
          '按电流大小标出对应的外电阻，便得到从左向右递减、疏密不均的欧姆刻度。每次换倍率都要重新短接表笔做欧姆调零。'
        )
      ),
      operate: bench(
        '找回磨损的阻值标记',
        '检修电路已断电并放电，待测电阻仍与另一支路并联。每组设置都按先隔离、再选挡、再调零、最后测量的顺序模拟。',
        {
          goal: '只测目标电阻，让短接时指针恰好到零，测量时指针落在满偏的 1/3 到 2/3 之间。',
          controls: [
            control('被测元件', ['保留并联支路', '断开一端单测']),
            control('欧姆倍率', ['×1', '×10', '×100', '×1000']),
            control('选挡后的操作', ['直接测量', '短接调零再测']),
          ],
          picture: ([alone, i, zero], done) => dial([i, zero, alone], done),
          meters: ([alone, i, zero]) => [
            ['表笔短接时', zero ? '满偏' : '满偏的 80%'],
            ['测量偏转比例', `${rounded(deflect([i, zero, alone]) * 100, 1)}%`],
          ],
          check: ([alone, i, zero]) =>
            !alone
              ? '并联支路还在，测得的是两条支路的等效电阻。'
              : !zero
                ? '短接后指针只到满偏的八成，欧姆零点还没有校准。'
                : i < 2
                  ? '指针偏左，说明被测阻值相对当前倍率太大。换挡后要重新短接调零。'
                  : i > 2
                    ? '指针靠近右端零刻度，可以用更小的倍率。'
                    : true,
          hints: [
            '保留并联支路会使读数偏小。测量时要隔离元件。',
            '短接表笔时，外电阻应为零，对应指针最右端。',
            '指针偏左时增大倍率，偏右时减小倍率。每次换挡都重做欧姆调零。',
          ],
          pass: '隔离电阻并重新调零后，×100 挡指针指在 12，电阻约为 1.2 kΩ。刻度数字乘倍率才是电阻值。',
          submit: '核验读数',
        }
      ),
      discover: lesson(
        '换成伏安法，电流表测到了谁',
        '电流表接在干路，电压表直接跨在待测电阻两端。电表内阻都有限，导线电阻忽略。',
        (_, done) => placement(1, done),
        choose(
          '电流表读数与通过待测电阻的电流相比怎样？',
          ['偏大', '还包含电压表支路的电流。'],
          ['相等', '电压表不是理想开路，支路有电流。'],
          ['偏小', '电流表位于分流之前，测到的是两路电流之和。'],
          ['沿电流箭头找到第一个分流节点。', '分别沿流向经过待测电阻、经过电压表，观察两条路线的公共部分。'],
          '电流表外接时，电压表读数就是待测电阻的电压，电流表读数却偏大，直接用两表示数相除会低估阻值。'
        )
      ),
      derive: lesson(
        '把两只表的内阻画回去',
        tex`以 $R_A$、$R_V$ 表示电流表和电压表的内阻，以 $U$、$I$ 表示它们测到的电压和电流。`,
        placement,
        choose(
          '图中电流表内接，直接算 U/I 会得到什么？',
          [tex`$R_x+R_A$`, '电压表跨在串联的两元件上。'],
          [tex`$R_x-R_A$`, '流过电流表的电流与流过待测电阻的相同，两段电压降要相加。'],
          [tex`$R_x$`, '电压表还把电流表两端的电压算进去了。'],
          ['找出电压表两根导线接到的两个节点。', tex`写出 $U=IR_x+IR_A$。`],
          tex`内接时 $R_{\text{测}}=R_x+R_A$，绝对误差为 $R_A$。当 $R_x$ 远大于 $R_A$ 时，这项相对误差较小。`
        ),
        choose(
          '现在改为外接。怎样从读数中扣掉电压表的影响？',
          [tex`$R_x=\dfrac{U}{I-U/R_V}$`, '从干路电流中减去电压表电流。'],
          [tex`$R_x=\dfrac{U}{I+U/R_V}$`, '干路读数已经包含电压表支路，再加一次会重复。'],
          [tex`$R_x=U/I-R_A$`, '减去电流表内阻适用于电压表跨接在串联整体两端时。'],
          ['电压表与待测电阻两端电压相同。', tex`电压表电流为 $U/R_V$，由节点电流关系列式。`],
          tex`外接时 $U/I$ 是 $R_x$ 和 $R_V$ 的并联值，偏小。当 $R_x$ 远小于 $R_V$ 时，分流影响较小。`
        )
      ),
      guide: lesson(
        '只有一只电压表',
        '用 12 V 理想电源和 90 Ω 定值电阻测未知电阻。电压表内阻 120 Ω，示数 3.0 V，忽略导线电阻。',
        load,
        fill(
          '求通过 90 Ω 电阻的电流。',
          100,
          'mA',
          '90 Ω 电阻在干路，不能把电压表读数当成它的端电压。',
          ['先从电源电压中减去并联部分电压。', tex`用 $I=(12-3.0)\ \mathrm{V}/(90\ \Omega)$。`],
          '定值电阻两端为 9.0 V，干路电流为 0.100 A，也就是 100 mA。'
        ),
        fill(
          '求通过待测电阻的电流。',
          75,
          'mA',
          '电压表也在分流，两条支路的电流之和才是 100 mA。',
          [tex`先算 $I_V=U/R_V$。`, '电压表支路电流为 25 mA，由节点守恒求另一支路。'],
          tex`$I_x=100\ \mathrm{mA}-25\ \mathrm{mA}=75\ \mathrm{mA}$。`
        ),
        fill(
          '求待测电阻的阻值。',
          40,
          'Ω',
          '电流用安培代入。分母应是通过这个电阻的电流。',
          ['电压表直接给出待测电阻的端电压。', tex`把 $75\ \mathrm{mA}$ 换为安培，使用 $R_x=U/I_x$。`],
          tex`$R_x=3.0/0.075\ \Omega=40\ \Omega$。若忽略电压表电流会得到 $30\ \Omega$，这恰好是两条支路的并联值。`
        )
      ),
    }
  }

  // P12 · Electrical power and sources
  {
    const voltages = [10, 12, 14],
      currents = [2, 4, 6, 8]
    function shaft([i, j]) {
      const U = voltages[i],
        I = currents[j],
        heat = I * I,
        Pin = U * I
      return { U, I, heat, Pin, power: Pin - heat }
    }
    function blower(x, y, stalled = false) {
      let art = panel(x - 58, y + 35, 116, 10, 'slate') + panel(x - 45, y - 26, 87, 62, 'slate', 6)
      art += panel(x - 58, y - 19, 20, 45, 'ochre') + panel(x + 29, y - 20, 21, 41, 'jade')
      art += rep(7, (j) => r(x - 36 + j * 8, y - 19, 4, 39, j % 2 ? '#496d78' : ice))
      art += panel(x + 42, y - 6, 44, 12, 'slate') + panel(x + 64, y - 11, 11, 22, 'ochre')
      for (let j = 0; j < 3; j++) {
        art += g(
          x + 71,
          y,
          crisp(
            f('M0 -6L-5 -10V-18H-10V-30H-5V-38H6V-34H11V-27H7V-18H3V-6Z', ink) +
              f('M0 -8H-3V-20H-8V-28H-3V-36H4V-32H9V-28H5V-20H1Z', stalled ? gray : mint) +
              r(-2, -35, 3, 7, white)
          ),
          j * 120
        )
      }
      art += ball(x + 71, y, 8, 'ochre') + panel(x - 28, y - 32, 30, 10, 'clay')
      return art
    }
    function powerBars(v, done) {
      const { U, I, Pin, heat, power } = shaft(v),
        k = 1.23
      let art = blower(65, 98) + split(179, 16, 163) + t(82, 27, `${U} V · ${I} A`)
      art +=
        t(194, 36, '输入电功率', ink, 14, 'start') + r(194, 45, 142, 13, line) + r(194, 45, k * Pin, 13, ink)
      art +=
        t(194, 91, '线圈发热', brick, 14, 'start') +
        r(194, 100, 142, 13, line) +
        r(194, 100, k * heat, 13, orange)
      art +=
        t(194, 146, '轴上输出', teal, 14, 'start') +
        r(194, 155, 142, 13, line) +
        r(194, 155, k * power, 13, teal)
      art += t(260, 193, done ? '32 W · 转速稳定' : '三条功率尺同尺度', teal)
      return plate('电机工作在选定的稳定状态，三条色带按相同比例表示输入、线圈发热与轴上输出功率。', art, 211)
    }
    function stalled(_, done) {
      let art = blower(61, 93) + blower(233, 93, true) + t(90, 32, '正常转动') + t(267, 32, '转子卡住')
      art += panel(293, 51, 24, 9, 'clay') + panel(293, 125, 24, 9, 'clay')
      art += t(180, 174, done ? '卡住时没有机械输出' : '线圈电阻相同', teal)
      return plate('同一直流电动机，左图正常运转，右图转子被卡住。仅作理论比较。', art, 194)
    }
    function flow(i, done) {
      const n = i === 2
      return plate(
        '能量传递方向从左向右，输入电能分作输出机械能和损耗。',
        panel(118, 65, 124, 58, 'slate') +
          caption(180, 98, '电动机', white) +
          arrow(23, 93, 111, 93, ink) +
          t(65, 77, '输入电能') +
          arrow(247, 83, 332, 83, teal) +
          t(294, 68, '输出机械能', teal) +
          arrow(180, 125, 180, 163, brick) +
          t(180, 184, n ? '线圈发热及其他损耗' : '线圈发热', brick) +
          (done ? t(180, 35, ['输入功率 UI', '热功率 I²r', '输入等于输出与损耗之和'][i], teal) : ''),
        203
      )
    }
    function heater(i, done) {
      const stalled = i === 2 && done
      let art = branch('M48 164V58H312V164H48') + dcSource(180, 164) + t(180, 199, '24 V')
      art += meter(235, 58, 'M', teal, 20) + resistor(114, 58, '6 Ω', 65, 0, brick)
      art += t(114, 28, '电热丝', brick) + t(235, 28, '电动机', teal) + t(234, 114, '线圈 1.5 Ω')
      art += arrow(48, 132, 48, 91, teal) + t(94, 112, stalled ? '3.2 A' : '2.0 A', teal)
      if (done || i === 1)
        art += t(
          213,
          137,
          stalled ? '转子卡住' : i === 1 && done ? '输出 18 W' : '电机分压 12 V',
          stalled ? brick : teal
        )
      return plate('理想电源接电热丝和电机组成的串联回路，线圈电阻为一点五欧。', art, 212)
    }
    islandMissions['P12-1'] = {
      title: '风机测功舱',
      crew: 'belt',
      brief: '调整直流电机的工作状态，满足轴功率和散热限制。',
      intro: '风道疏通了，备用风机却经常过热。先在测功舱把电机调到合适的工作点，再接回主风道。',
      observe: lesson(
        '转子卡住时，电能去了哪里',
        '同一直流电机接同一恒压源。比较正常转动和转子卡住、电流已稳定两种情况。线圈电阻不变，只考虑机械输出和线圈发热。只作仿真。',
        stalled,
        choose(
          '转子卡住后，输入电能怎样转化？',
          ['全部转化为线圈的焦耳热', '转子不转，没有轴上机械输出。'],
          ['不再消耗电能', '转子停转不等于电路断开，线圈仍有电流。'],
          ['仍有稳定的机械输出', '电机即使有转矩，转子没有转过角度也不能向外做机械功。'],
          ['先看卡住时转子是否运动。', '输入电能只允许沿题设的两条途径转化。'],
          tex`卡住后，稳态电流可达 $U/r$，线圈很容易过热。正常转动时有机械能输出，不能把整台电机当成只含线圈电阻的电热器。`
        )
      ),
      operate: bench(
        '选出不过热的工作点',
        tex`直流电机线圈电阻为 $1.0\ \Omega$。测功机通过改变负载调节稳态电流，除线圈发热外无其他损耗。`,
        {
          goal: '使轴上输出功率恰为 32 W，且线圈热功率不超过 20 W。',
          controls: [
            control('电机端电压', ['10 V', '12 V', '14 V']),
            control('调负载，选稳态电流', ['2 A', '4 A', '6 A', '8 A']),
          ],
          picture: powerBars,
          meters: (v) => [
            ['每秒输入', `${shaft(v).Pin} J`],
            ['每秒发热', `${shaft(v).heat} J`],
          ],
          check: (v) => {
            const s = shaft(v)
            return s.heat > 20
              ? '线圈每秒发热已经超限。减小电流，热功率会按平方关系下降。'
              : s.power < 32
                ? '输入的电能还要扣掉线圈发热。保持安全的电流，试着提高端电压。'
                : s.power > 32
                  ? '输出超过了负载要求。保持电流，适当降低端电压。'
                  : true
          },
          hints: [
            '先排除发热超限的大电流挡。',
            tex`输入功率为 $UI$，线圈热功率为 $I^2r$。`,
            tex`用 $UI-I^2r=32\ \mathrm{W}$ 检查剩下的设置。`,
          ],
          pass: '12 V、4 A 时输入 48 W，线圈发热 16 W，输出 32 W。同样电压下用 8 A 也能输出 32 W，但热功率达到 64 W。',
          submit: '启动测功机',
        }
      ),
      discover: lesson(
        '输出一样，发热也一样吗',
        '两次都在 12 V 下稳定转动，线圈电阻为 1 Ω。测功机显示两次输出均为 32 W。',
        (_, done) =>
          plate(
            '甲的电流四安，乙的电流八安。两种状态对应相同机械功率。',
            caption(90, 25, '甲 · 4 A') +
              caption(270, 25, '乙 · 8 A') +
              split(180, 15, 160) +
              rep(
                2,
                (j) =>
                  r(24 + j * 180, 53, 132, 20, line) +
                  r(24 + j * 180, 53, 64, 20, teal) +
                  t(90 + j * 180, 98, '输出 32 W', teal) +
                  (done
                    ? r(24 + j * 180, 116, j ? 128 : 32, 19, orange) +
                      t(90 + j * 180, 162, j ? '发热 64 W' : '发热 16 W', brick)
                    : '')
              ),
            184
          ),
        choose(
          '乙的线圈热功率是甲的多少倍？',
          ['4 倍', '同一线圈电阻不变，电流加倍，热功率变为四倍。'],
          ['2 倍', '输入功率确实加倍，但线圈发热不与电流成正比。'],
          ['1 倍', '输出功率相同不保证损耗相同。'],
          [tex`看看 $I^2r$ 中哪个因素在变。`, tex`把 $(8/4)^2$ 与 $8/4$ 区分开。`],
          '乙多输入的 48 W 恰好全部增加在线圈发热上。比较效率时要同时知道输入和有用输出。'
        )
      ),
      derive: lesson(
        '分开算输入、热和有用功',
        tex`直流电动机端电压为 $U$，稳态电流为 $I$，线圈电阻为 $r$。先忽略其他损耗，最后再加入摩擦。`,
        flow,
        choose(
          tex`经过 $t$ 时间，有电荷量 $It$ 通过电机。电源向电机输入多少电能？`,
          [tex`$UIt$`, '电压乘通过的电荷量就是电场力所做的功。'],
          [tex`$I^2rt$`, '这是线圈发热，未包括有用输出。'],
          [tex`$U^2t/r$`, '这要求电机电流等于 U/r，不能用于正常转动的电机。'],
          [tex`单位电荷通过电势差 $U$ 获得的能量为 $U$ 焦耳。`, '将每库仑获得的能量乘以电荷量。'],
          tex`电功 $W=Uq=UIt$，除以 $t$ 得输入功率 $P=UI$。这一步无需假定电机是纯电阻。`
        ),
        choose(
          '计算线圈的热功率时，哪两个量可以直接使用？',
          [tex`电流 $I$ 和线圈电阻 $r$`, '焦耳定律适用于流过线圈电阻的电流。'],
          [tex`电机端电压 $U$ 和线圈电阻 $r$`, '不能把全部端电压都算在线圈的电阻压降上。'],
          ['输入功率和转速', '只知道这两个量，无法分离线圈损耗。'],
          ['只圈出消耗电能发热的线圈电阻。', tex`用焦耳定律 $Q=I^2rt$。`],
          tex`热功率为 $I^2r$，只考虑线圈损耗时，轴上输出为 $UI-I^2r$。`
        ),
        choose(
          tex`再计入轴承摩擦消耗的功率 $P_f$，整机效率怎样写？`,
          [tex`$\dfrac{UI-I^2r-P_f}{UI}$`, '两项损耗都要从输入中扣除。'],
          [tex`$\dfrac{UI-I^2r}{UI}$`, '少扣除了轴承摩擦。'],
          [tex`$\dfrac{UI-I^2r-P_f}{UI-I^2r}$`, '分母要用全部输入功率。'],
          ['先列输入等于输出加损耗。', '效率的分子是实际有用输出，分母是输入。'],
          '整机边界一旦确定，所有损耗只扣一次。若外接传动装置，还要看题目把哪一步的输出当成有用功。'
        )
      ),
      guide: lesson(
        '电热丝和电机串在一起',
        '干燥器由 6 Ω 电热丝与直流电动机串联，接 24 V 理想电源。正常工作电流为 2.0 A。电机线圈电阻 1.5 Ω，除线圈发热外无其他损耗。',
        heater,
        fill(
          '正常转动时电机两端的电压是多少？',
          12,
          'V',
          '电源还要向电热丝供电，先求电热丝分去的电压。',
          ['串联电路处处电流相同。', tex`用 $U_M=U-IR$，这里 $R$ 只取电热丝的电阻。`],
          tex`电热丝分压 $2.0\times6\ \mathrm{V}=12\ \mathrm{V}$，余下的 $12\ \mathrm{V}$ 加在电机上。`
        ),
        fill(
          '正常转动时电机输出的机械功率是多少？',
          18,
          'W',
          '电机输入功率要用电机端电压，再扣掉线圈发热。',
          [tex`$P_{\text{入}}=U_MI$。`, tex`电机损耗为 $2.0^2\times1.5\ \mathrm{W}$。`],
          '电机输入 24 W，线圈发热 6 W，机械输出 18 W。电热丝消耗的 24 W 已在电机之外。'
        ),
        fill(
          '故障使转子卡住。假定电阻未变，求熔断前按纯电阻稳态模型估计的电流。',
          3.2,
          'A',
          '电机停转，线圈与电热丝仍然串联。不要把原来的 12 V 分压当成不变条件。',
          ['重新确定电热丝和线圈的总电阻。', tex`用 $I'=U/(R+r)$。`],
          '总电阻 7.5 Ω，稳态估计电流为 3.2 A。线圈热功率随电流平方增大，实际设备应及时断电保护。'
        )
      ),
    }
  }

  {
    const bankA = [2, 4, 6],
      bankB = [3, 8, 12]
    function supply([i, j, series]) {
      const a = bankA[i],
        b = bankB[j],
        R = series ? a + b : (a * b) / (a + b),
        I = 12 / (3 + R),
        U = 12 - 3 * I
      return { a, b, R, I, U, P: I * U }
    }
    function powerPlot(v, done) {
      const [, , series] = v,
        { a, b, I } = supply(v)
      let art = caption(93, 22, '电阻箱') + caption(274, 22, '电源输出功率')
      art += split(185, 21, 164) + branch('M21 95V158H167V95')
      if (series)
        art += branch('M21 95H167') + resistor(58, 95, `${a} Ω`, 50) + resistor(130, 95, `${b} Ω`, 50)
      else
        art +=
          branch('M21 104V56H167V104H21') +
          node(21, 104) +
          node(167, 104) +
          resistor(94, 56, `${a} Ω`) +
          resistor(94, 104, `${b} Ω`)
      art += dcSource(68, 158) + resistor(126, 158, '3 Ω', 47) + t(68, 192, '12 V') + t(126, 192, '内阻')
      const x = 217,
        y = 159,
        k = 29,
        m = 7.6
      const point = (i) => [x + k * i, y - m * i * (12 - 3 * i)]
      art += grid(x, y - 12 * m, k * 4, m * 12, k, 3 * m) + r(x, y - 12 * m, 1.5 * k, 12 * m, '#b6ead180')
      art += arrow(x, y, 346, y, ink, 1.5) + arrow(x, y, x, 40, ink, 1.5)
      art += t(x - 14, 47, 'W') + t(346, 178, 'A') + t(x - 9, 176, '0')
      art += curve(point, 0, 4, blue, 2.1) + dash(...point(1.5), x + 1.5 * k, y, teal)
      art += t(x + 1.5 * k, 178, '1.5', teal) + dot(...point(I), 5, done ? teal : brick)
      art += t(278, 201, '阴影内不过流', teal)
      return plate(
        '左侧为电阻箱与含内阻的电源。右图水平轴是电流，竖直轴是输出功率，圆点对应当前工作状态。',
        art,
        214
      )
    }
    function loop(mode, done) {
      let art = branch('M45 125V58H315V125H45') + dcSource(120, 125) + resistor(237, 125, 'r', 48)
      art +=
        resistor(180, 58, mode ? 'R' : '', 69) +
        t(180, 29, '外接电阻') +
        t(116, 161, '电动势 E') +
        t(237, 161, '内阻')
      art += arrow(65, 58, 104, 58, teal) + t(84, 45, 'I', teal)
      if (mode === 0) art += arrow(158, 78, 206, 38, ink) + t(230, 52, 'R')
      if (done) art += t(180, 193, ['外阻减小，电流增大', 'E = U + Ir', '输出功率 UI'][mode], teal)
      return plate('电动势恒定的电源含内阻 r，外接电阻 R。', art, 208)
    }
    function outputCurve(_, done) {
      const at = (I) => [51 + 64 * I, 164 - 9 * (12 - 3 * I) * I]
      let art = grid(51, 56, 256, 108, 64, 27) + axis(51, 164, 325, 20, 'I', 'P')
      art += curve(at, 0, 4, teal, 2.5)
      art += t(44, 183, '0') + t(304, 185, '短路') + t(85, 184, '开路')
      if (done) art += dot(...at(2), 4, brick) + t(179, 35, '输出最大', brick) + dash(179, 56, 179, 164, gray)
      return plate('电源对外输出的功率随电流先增后减，曲线两端分别是开路和短路极限。', art, 200)
    }
    function protection(i, done) {
      let art = branch('M38 58H322V147H38V58') + dcSource(111, 147) + resistor(235, 147, '1 Ω')
      art +=
        resistor(110, 58, '2 Ω') + resistor(247, 58, '') + arrow(223, 80, 272, 36, ink) + t(292, 47, 'Rₓ')
      art += t(110, 29, '保护电阻') + t(245, 25, '目标负载') + t(110, 184, '9 V') + t(235, 184, '内阻')
      if (done) art += t(180, 107, ['其余电阻合计 3 Ω', '电流 1.5 A', '负载获得 6.75 W'][i], teal)
      return plate('电动势九伏、内阻一欧。保护电阻两欧和可调负载串联接入。', art, 203)
    }
    islandMissions['P12-2'] = {
      title: '备用能源仓',
      crew: 'cell',
      brief: '重组两块电阻模块，在安全电流内尽量提高输出。',
      intro: '主电源检修期间，能源仓要给两组恒温片供电。可用模块有限，尽量多送出功率，还得守住电流上限。',
      observe: lesson(
        '电流变大，端电压也变大吗',
        '电源的电动势和内阻不变，内阻不为零。外接可变电阻，减小接入阻值。',
        (_, done) => loop(0, done),
        choose(
          '电源端电压和干路电流怎样变？',
          ['端电压减小，电流增大', '总电阻减小，内阻分走的电压增大。'],
          ['端电压不变，电流增大', '电动势没有变化，但端电压还要扣去内阻上的电压。'],
          ['端电压和电流都减小', '电动势不变，总电阻却变小。先判断整个回路的电流。'],
          ['把内、外电阻看成串联。', tex`由 $I=E/(R+r)$ 求变化趋势，再看内阻上的 $Ir$。`],
          tex`电流增大时，电源内阻的电压降增大。由 $U=E-Ir$，可知端电压下降。`
        )
      ),
      operate: bench(
        '接出安全范围内的最大功率',
        '电源电动势为 12 V，内阻为 3 Ω。两块纯电阻模块都要接入。图中圆点是预计工作点，阴影表示允许区间。',
        {
          goal: '让干路电流不超过 1.50 A，在可选接法中让两个模块消耗的总功率最大。',
          controls: [
            control('甲模块', ['2 Ω', '4 Ω', '6 Ω']),
            control('乙模块', ['3 Ω', '8 Ω', '12 Ω']),
            control('接法', ['并联', '串联']),
          ],
          picture: powerPlot,
          meters: (v) => [
            ['干路电流', `${supply(v).I.toFixed(3)} A`],
            ['电源端电压', `${supply(v).U.toFixed(3)} V`],
          ],
          check: (v) => {
            const { I, R } = supply(v)
            return I > 1.5
              ? '虽然这个工作点可能很接近曲线最高处，电流却已超过限值。先增大外电阻。'
              : R > 5
                ? '还可提高输出。看允许区域内，功率是否随电流增大而增大？'
                : true
          },
          hints: [
            '把甲、乙合成等效电阻 R。先从电流上限求允许的最小 R。',
            tex`$I=12/(R+3)$，电流不能超过 $1.50\ \mathrm{A}$。`,
            tex`输出功率 $P=12I-3I^2$。顶点在 $2\ \mathrm{A}$，只在允许区间里选工作点。`,
          ],
          pass: '2 Ω 与 3 Ω 串联，干路电流恰为 1.50 A，端电压 7.50 V，输出 11.25 W。曲线顶点超过了允许电流。',
          submit: '接通模块',
        }
      ),
      discover: lesson(
        '电流越大，输出越大吗',
        '忽略安全上限，只讨论内阻恒定的理想化电源。图中给出它对纯电阻负载的输出功率与电流关系。短路只作理论极限。',
        outputCurve,
        choose(
          '接近短路时电流很大，为什么外电路获得的功率反而很小？',
          ['电源端电压接近零', '端电压趋近零，电流却只趋近一个有限值。'],
          ['电源的电动势降到零', '题设电动势固定，变化的是端电压。'],
          ['电流没有通过内阻', '内阻和负载串联，内阻中的电流同样很大。'],
          ['看输出功率等于哪两个量相乘。', tex`$R\to0$ 时，$I\to E/r$，而 $U=IR$。`],
          '开路时电流为零，短路时端电压为零。两端的输出功率都为零，中间才可能有最大值。'
        )
      ),
      derive: lesson(
        '从能量守恒找功率峰值',
        tex`电动势 $E$ 和内阻 $r>0$ 恒定，外接纯电阻 $R$。电流为 $I$，端电压为 $U$。`,
        (i, done) => loop(i + 1, done),
        choose(
          '单位时间内，电源转换的能量怎样分配？',
          [tex`$EI=UI+I^2r$`, '电源转换的功率分给外电路和内阻。'],
          [tex`$UI=EI+I^2r$`, '输出功率不可能超过电源转换的总功率。'],
          [tex`$EI=UI$`, '当内阻和电流都不为零，内阻一定发热。'],
          [
            '圈定电源边界，分清内部热量和边界外获得的电能。',
            tex`单位电荷获得能量 $E$，通过内阻时损失能量 $Ir$，再乘电流。`,
          ],
          tex`整理得 $U=E-Ir$，再代入 $U=IR$ 就有 $I=E/(R+r)$。输出功率为 $P=EI-I^2r$。`
        ),
        choose(
          '如果外电阻可以取任意正值，什么条件下输出功率最大？',
          [tex`$R=r$`, '此时电流是理论短路电流的一半。'],
          [tex`$R$ 越大越好`, '外电阻很大时，端电压接近电动势，但电流很小。'],
          [tex`$R$ 越小越好`, '外电阻很小时，电源内部发热占比反而很大。'],
          [tex`配方找 $P=EI-rI^2$ 的顶点。`, tex`最大值对应 $I=E/(2r)$，再和 $I=E/(R+r)$ 对照。`],
          tex`配方得 $P=\dfrac{E^2}{4r}-r\left(I-\dfrac{E}{2r}\right)^2$。峰值处 $U=E/2$，电源效率只有 $50\%$。若存在限流条件，要重新检查顶点能否达到。`
        )
      ),
      guide: lesson(
        '保护电阻也在分功率',
        '电动势 9 V、内阻 1 Ω 的电源，串接 2 Ω 保护电阻和可在 0 至 12 Ω 内连续调节的负载。只要求可调负载获得最大功率。',
        protection,
        fill(
          '应将可调负载调到多少欧姆？',
          3,
          'Ω',
          '目标只是一只电阻。把另一只固定电阻和电源内阻合起来再求最优阻值。',
          ['从可调负载的两个接线端向电源一侧看。', '固定的串联电阻总和相当于新电源模型中的内阻。'],
          tex`对负载而言，$r'=1\ \Omega+2\ \Omega=3\ \Omega$，可取到 $R_x=r'$。`
        ),
        fill(
          '此时干路电流是多少？',
          1.5,
          'A',
          '总电阻要包含实际内阻、保护电阻和负载三项。',
          ['所有元件串联。', tex`$I=9/(1+2+3)\ \mathrm{A}$。`],
          tex`总电阻为 $6\ \Omega$，电流为 $1.5\ \mathrm{A}$。`
        ),
        fill(
          '此时可调负载的功率是多少？',
          6.75,
          'W',
          '端电压乘电流会把保护电阻的功率也算入。只取可调负载这一部分。',
          [tex`使用 $P_x=I^2R_x$。`, tex`代入 $I=1.5\ \mathrm{A}$，$R_x=3\ \Omega$。`],
          tex`负载得到 $6.75\ \mathrm{W}$。保护电阻还消耗 $4.50\ \mathrm{W}$，所以原电源对外输出共 $11.25\ \mathrm{W}$。`,
          2
        )
      ),
    }
  }

  {
    const first = [14, 9, 5],
      second = [9, 5, 4, 2]
    const sample = (R) => {
      const I = 3 / (R + 1)
      return [I, 3 - I]
    }
    const readings = ([i, j]) => [sample(first[i]), sample(second[j])]
    function chart(points, fit = false, experiment = false, emphasis = 0) {
      const x = 55,
        y = 170,
        px = (I) => x + 234 * I,
        py = (U) => y - 110 * (U - 1.8),
        dy = 33
      let art =
        grid(x, 38, 234, 132, experiment ? 58.5 : 46.8, dy) +
        arrow(x, 176, x, 15, ink, 1.5) +
        arrow(x, y, 313, y, ink, 1.5)
      art += t(26, 19, 'U/V') + t(333, y + 5, experiment ? 'I/mA' : 'I/A')
      for (let j = 0; j <= 4; j++) art += t(32, y - dy * j + 5, (1.8 + 0.3 * j).toFixed(1))
      for (let j = 0; j <= (experiment ? 4 : 5); j++)
        art += t(px(j / (experiment ? 4 : 5)), 191, experiment ? String(j * 250) : rounded(j / 5))
      const [[i, u], [j, v]] = points
      if (fit) {
        const slope = (u - v) / (j - i),
          intercept = u + i * slope
        art += l(x, py(intercept), px(1), py(intercept - slope), teal, 2.3)
        if (emphasis === 1) art += dot(x, py(intercept), 4.5, brick) + t(123, 24, '纵截距', brick)
        else if (emphasis === 0)
          art += dash(px(i), py(u), px(j), py(u), brick) + dash(px(j), py(u), px(j), py(v), brick)
      }
      art += dot(px(i), py(u), 5, brick)
      if (i === j) art += t(px(i) + 37, py(u) - 10, '重合', brick)
      else art += dot(px(j), py(v), 5, blue)
      if (!experiment)
        art += l(px(0.6), 38, px(0.6), 170, brick, 1.2, '4 3') + t(px(0.6), 24, '限流值', brick)
      return plate(
        `电压表示数随电流变化图。纵轴从 1.8 伏起。两点为 ${rounded(i * 1000)} 毫安、${rounded(u)} 伏和 ${rounded(j * 1000)} 毫安、${rounded(v)} 伏。`,
        art,
        204
      )
    }
    function testCell(n, done) {
      const across = n === 0
      let art =
        branch('M39 68H321V164H39V68') +
        meter(104, 68, 'A') +
        resistor(235, 68, 'R') +
        dcSource(130, 164) +
        resistor(227, 164, 'r')
      const at = across ? 39 : 159
      art +=
        branch(`M${at} 68V26H321V68`) +
        node(at, 68) +
        node(321, 68) +
        meter((at + 321) / 2, 26, 'V', blue, 15)
      art += t(130, 197, '电源') + t(227, 197, '内阻')
      if (!across) art += t(106, 38, '0.40 Ω', brick)
      if (done) art += t(180, 120, across ? '电压表测路端电压' : '电压表未计入电流表分压', teal)
      return plate(
        across
          ? '理想电流表与负载串联，理想电压表跨接整个外电路。'
          : '理想电压表只测负载电压，内阻 0.40 欧的电流表串联在干路。',
        art,
        210
      )
    }
    function straight(i, done) {
      const points = [
        [0.25, 2.55],
        [0.75, 2.25],
      ]
      return chart(points, true, true, done ? i : -1)
    }
    islandMissions['P12-3'] = {
      title: '电芯检定桥',
      crew: 'cell',
      brief: '在限流范围内拉开两次读数，测出备用电芯的参数。',
      intro: '备用电芯标签脱落了。选两组安全的测试负载，把电压随电流变化的规律从仪表读数里找出来。',
      observe: lesson(
        '两只表各测哪一段',
        '电池内阻不为零，图中 A、V 都是理想电表。调节负载 R，记录电流和电压。',
        (_, done) => testCell(0, done),
        choose(
          '闭合回路正常供电时，电压表读数是什么？',
          ['电源路端电压', '电压表跨接在电源对外供电的两个接线端。'],
          ['电源电动势', '电池有内阻并正在供电，端电压小于电动势。'],
          ['只测电池内阻的电压降', '内阻在电池内部，电压表并没有单独跨在内阻上。'],
          ['沿电压表两根引线找到接点。', '把理想电流表看成导线，确认测的是内电路还是外电路。'],
          tex`电压表读数 $U$ 和电池电流 $I$ 满足 $U=E-Ir$。外阻变化会改变这两个读数。`
        )
      ),
      operate: bench(
        '选取两组有效读数',
        '把不同电阻依次接到同一电池组两端，电源参数稳定，仪表视为理想。图上显示预计读数，超过量程的设置只能预览。',
        {
          goal: '两次电流都不超过 0.60 A，且相差至少 0.40 A。橙点对应第一次，蓝点对应第二次。',
          controls: [
            control('第一次外接电阻', ['14 Ω', '9 Ω', '5 Ω'], 2),
            control('第二次外接电阻', ['9 Ω', '5 Ω', '4 Ω', '2 Ω']),
          ],
          picture: (v, done) => chart(readings(v), done),
          meters: (v) =>
            readings(v).map(([I, U], j) => [
              j ? '第二次' : '第一次',
              `${I.toFixed(2)} A · ${U.toFixed(2)} V`,
            ]),
          check: (v) => {
            const [[a], [b]] = readings(v)
            return Math.max(a, b) > 0.6
              ? '已超出电流表量程。增大外接电阻，先满足安全条件。'
              : Math.abs(a - b) < 0.4 - 1e-8
                ? '两点横坐标靠得太近。试着用更大的电阻降低小电流那一组的读数。'
                : true
          },
          hints: [
            '电阻越大，电流越小。先选出横坐标最小的安全点。',
            '把另一个点推向电流上限，但不要越过它。',
            '比较横坐标之差，应不小于 0.40 A。实际测量还要多测几组，用拟合直线估计斜率。',
          ],
          pass: '两点为 0.20 A、2.80 V 和 0.60 A、2.40 V。模型给出内阻 1.0 Ω、电动势 3.0 V。宽间隔能减弱相同读数误差对斜率的影响。',
          submit: '记录并连线',
        }
      ),
      discover: lesson(
        '两点距离太近有什么风险',
        '在同一条拟合直线上选取两点估算斜率。电压读数可能有同样大小的误差，暂不计电流读数误差。',
        (_, done) =>
          plate(
            '同一直线上选两组点。甲的电流间隔小，乙的电流间隔大，纵向误差棒同长。',
            rep(2, (j) => {
              const x = 26 + 178 * j,
                delta = j ? 102 : 32
              const u = x + 17,
                v = 72,
                z = u + delta,
                w = v + 0.55 * delta
              return (
                caption(x + 65, 22, j ? '乙' : '甲') +
                axis(x, 156, x + 130, 40, 'I', 'U') +
                l(x, 62.65, x + 126, 131.95, teal, 2.2) +
                dim(u, v - 9, u, v + 9, brick) +
                dim(z, w - 9, z, w + 9, brick) +
                dot(u, v, 3.2, brick) +
                dot(z, w, 3.2, brick) +
                (done ? brace(u, 171, z, 'ΔI', blue) : '')
              )
            }),
            202
          ),
        choose(
          '图中纵向误差棒同长，哪一组的斜率更容易受读数误差影响？',
          ['甲', '同样的电压差误差要除以更小的电流差。'],
          ['乙', '电流差大有助于削弱同样的电压差误差。'],
          ['两组必然一样', '斜率需要把纵坐标差除以横坐标差，两组分母不同。'],
          ['比较两组点在横轴上的跨度。', tex`斜率的变化量可写作 $\delta(\Delta U)/\Delta I$。`],
          '应在安全范围内取得分散的多组读数，先拟合直线，再从线上选相距较远的点。不要特意挑两枚离散数据点代表整条线。'
        )
      ),
      derive: lesson(
        '读出斜率和截距各自的含义',
        tex`理想电压表测路端电压 $U$，电流表测电池总电流 $I$。下图横轴用毫安，纵轴从 $1.8\ \mathrm{V}$ 起。`,
        straight,
        choose(
          '拟合直线向右下方倾斜，怎样由它求内阻？',
          [tex`把电流换成安培，再取 $-\Delta U/\Delta I$`, '电流增加时路端电压降低，斜率是内阻的相反数。'],
          [tex`任取一点，算 $U/I$`, '这个比值对应那次实验的外电路等效电阻。'],
          [tex`把电流换成安培，再取 $-\Delta I/\Delta U$`, '这是把横纵坐标互换后的斜率大小，单位不是欧姆。'],
          [tex`对两个点都写 $U=E-Ir$。`, tex`两式相减，$U_2-U_1=-r(I_2-I_1)$。`],
          tex`$r=-\Delta U/\Delta I$。横轴若用毫安，把相应的电流差乘 $10^{-3}$ 后再代入。`
        ),
        choose(
          '怎样从这张图读出电动势？',
          ['读直线在 I 为零处对应的电压刻度', '电流为零时，内阻分压为零。'],
          ['量出直线与纵轴交点到横轴的图上高度', '本图的纵轴不是从零伏起，图上高度漏掉了起始值。'],
          ['取任一测量点的端电压', '供电时端电压已经扣除了内阻上的电压降。'],
          ['电动势是直线方程中的常数项。', tex`给 $U=E-Ir$ 代入 $I=0$。`],
          tex`直线在 $I=0$ 处对应 $2.70\ \mathrm{V}$。也可以选线上一点用 $E=U+Ir$ 回代核对。`
        )
      ),
      guide: lesson(
        '把电流表内阻从斜率里分开',
        tex`另一次实验中，电流表串联在干路，内阻 $0.40\ \Omega$。理想电压表只跨负载。拟合线上两点为 $(250\ \mathrm{mA},2.70\ \mathrm{V})$、$(750\ \mathrm{mA},2.10\ \mathrm{V})$。`,
        (i, done) =>
          i === 1
            ? testCell(1, done)
            : chart(
                [
                  [0.25, 2.7],
                  [0.75, 2.1],
                ],
                done,
                true,
                i === 2 ? 1 : 0
              ),
        fill(
          '先不判断斜率的含义。将电流化为安培后，斜率绝对值是多少欧姆？',
          1.2,
          'Ω',
          '横坐标差是 500 mA，计算斜率时要换为安培。',
          ['计算电压降低量和电流增加量。', tex`用 $0.60\ \mathrm{V}$ 除以 $0.50\ \mathrm{A}$。`],
          '换用安培后，斜率为 −1.20 Ω。接下来检查这里面包含了哪些电阻。'
        ),
        fill(
          '求电池的真实内阻。',
          0.8,
          'Ω',
          '电压表只测负载，电流表的分压与电池内阻分压都从电动势中扣除了。',
          [tex`列出 $E=U+IR_A+Ir$。`, tex`斜率的绝对值为 $R_A+r$。`],
          tex`$r=1.20\ \Omega-0.40\ \Omega=0.80\ \Omega$。这由电压表接点决定。`
        ),
        fill(
          '求电池电动势。',
          3,
          'V',
          '回代时要把电池内阻和电流表内阻上的电压都加回去。',
          ['选任一拟合点。', tex`例如用 $E=2.70\ \mathrm{V}+0.250\ \mathrm{A}\times1.20\ \Omega$。`],
          '电动势为 3.0 V。电流为零时，两个串联电阻的电压降都为零，所以这次改接仍能从纵截距读出电动势。'
        )
      ),
    }
  }

  // P13 · Fields and radiation
  {
    const initial = [0, 60, 90],
      last = [60, 90, 120, 180]
    const normal = (angle) => 0.4 * Math.cos((Math.PI * angle) / 180)
    function turn(x, theta) {
      const y = 109,
        a = -theta
      let art = dash(x - 49, y, x + 60, y, gray)
      art += g(x, y, panel(-4, -45, 8, 90, 'ochre'), a)
      if (theta) art += arc(x, y, 23, a, 0, blue, 1.3)
      art += arrow(x, y, ...xy(x, y, 57, a), blue, 2.5) + dot(x, y, 4, ink)
      art += t(...xy(x, y + 5, 70, a), 'n', blue)
      art += arrow(x - 52, 179, x + 39, 179, teal, 2.4) + t(x + 53, 184, 'B', teal)
      return art
    }
    function flux(v, done) {
      const a = initial[v[0]],
        b = last[v[1]]
      let art = split(180, 16, 170) + caption(90, 23, `开始 ${a}°`) + caption(270, 23, `结束 ${b}°`)
      art += turn(90, a) + turn(270, b)
      if (done) art += t(180, 207, '磁通量由正变负', teal)
      return plate(
        `侧视线圈。金色线段表示线圈平面，正法线与向右磁场的夹角从 ${a} 度变到 ${b} 度。`,
        art,
        done ? 216 : 199
      )
    }
    function wires(_, done) {
      let art = zMark(91, 98, false, ink, 13) + zMark(269, 98, true, ink, 13)
      art +=
        caption(91, 41, '电流向里') + caption(269, 41, '电流向外') + dot(180, 98, 3, ink) + t(180, 83, 'P')
      art += brace(91, 159, 180, 'd') + brace(180, 159, 269, 'd')
      if (done) {
        art += arcArrow(91, 98, 32, -140, 150, blue) + arcArrow(269, 98, 32, -40, -330, teal)
        art += arrow(176, 98, 176, 146, blue, 2.5) + arrow(184, 98, 184, 146, teal, 2.5)
      }
      return plate('左侧导线电流垂直纸面向里，右侧导线电流向外。P 与两根导线等距。', art, 196)
    }
    function entry(i, done) {
      const boundary = 208,
        k = 13,
        y = 104,
        d = i === 0 ? 4 : 8
      const tip = boundary + k * d,
        back = tip - 12 * k,
        half = 4.5 * k
      let art = fieldPatch(boundary, 32, 145, 145) + l(boundary, 32, boundary, 177, teal, 1.6)
      art += t(276, 21, '磁场向里', teal) + arrow(67, 26, 133, 26, ink)
      art += p(`M${back} ${y - half}V${y + half}L${tip} ${y}Z`, ink, 2.3)
      art += dim(back - 11, y - half, back - 11, y + half) + t(back - 40, y + 5, '9 cm')
      art +=
        brace(back, 188, tip, '12 cm') +
        dim(boundary, 54, tip, 54, brick) +
        label((tip + boundary) / 2, 45, `${d} cm`, brick)
      if (done) {
        const a = (half * d) / 12
        art += p(`M${boundary} ${y - a}V${y + a}L${tip} ${y}Z`, brick, 2, '#febd6fbd')
        art += label(back - 44, 139, i === 0 ? '6 cm²' : '24 cm²', brick)
        if (i === 2) art += t(76, 70, '磁通量减少', teal)
      }
      return plate(`三角形线圈底边竖直长九厘米，水平高十二厘米。顶点已向右进入磁场 ${d} 厘米。`, art, 217)
    }
    islandMissions['P13-1'] = {
      title: '罗盘转架',
      crew: 'flight',
      brief: '转动线圈，让带正负号的磁通量按要求改变。',
      intro: '测绘站要校准转架的方向读数。先用导线检查罗盘，再带着线圈上的正面标记做一次转动测试。',
      observe: lesson(
        '两个磁场会在中间抵消吗',
        '两条平行长直导线垂直纸面，电流等大反向。叉号表示向里，点号表示向外。P 是两线连线的中点。',
        wires,
        choose(
          '只考虑两根导线产生的磁场，P 点的合磁场方向怎样？',
          ['在纸面内向下', '左线磁场顺时针环绕，右线磁场逆时针环绕，P 处两者都向下。'],
          ['在纸面内向上', '用右手握住直导线，大拇指指向电流，检查其余四指的弯曲方向。'],
          ['两个磁场完全抵消', '两电流方向相反，但 P 分别在两线的右侧和左侧。'],
          [
            '先只看左线，向里的电流产生顺时针环绕的磁场。',
            '再看右线，P 在它左侧。比较两个圆在 P 点的切线方向。',
          ],
          '判断某处的磁场要同时看电流方向和观察点的位置。两根线在 P 产生的磁场等大同向，合磁场增强。'
        )
      ),
      operate: bench(
        '转过零磁通量的位置',
        tex`单匝线圈面积 $0.030\ \mathrm{m^2}$，匀强磁场 $0.40\ \mathrm{T}$。侧视图中，金色线段代表线圈平面，蓝箭头 n 是随线圈转动的正法线。角度由 B 向 n 量起。`,
        {
          goal: '使磁通量的变化量为 −18 mWb，且结束时的磁通量绝对值小于开始时。',
          controls: [
            control('初始夹角', ['0°', '60°', '90°'], 1),
            control('转到的夹角', ['60°', '90°', '120°', '180°'], 1),
          ],
          picture: flux,
          meters: ([a, b]) => [
            ['开始的法向分量', `${signed(normal(initial[a]))} T`],
            ['结束的法向分量', `${signed(normal(last[b]))} T`],
          ],
          check: ([a, b]) => {
            const from = normal(initial[a]),
              to = normal(last[b])
            return Math.abs((to - from) * 30 + 18) > 0.0001
              ? '用末态法向分量减初态法向分量，再乘面积。角度超过 90° 时，法向分量是负值。'
              : Math.abs(from) <= Math.abs(to)
                ? '变化量合适，但末态的磁通量绝对值反而更大。试着换一组初末角度。'
                : true
          },
          hints: [
            '磁通量用带符号的法向分量乘线圈面积。',
            '最大磁通量为 12 mWb。要减少 18 mWb，线圈的正法线必须由朝向磁场一侧转到另一侧。',
            tex`检查 $12(\cos\theta_2-\cos\theta_1)=-18$，再比较两端余弦值的绝对值。`,
          ],
          pass: '从 0° 转到 120°，磁通量从 +12 mWb 变到 −6 mWb，变化量为 −18 mWb。前后沿用线圈同一面的正法线。',
          submit: '执行转动',
        }
      ),
      discover: lesson(
        '绝对值一样就没变吗',
        tex`单匝线圈在恒定匀强磁场内转动，正法线与磁场的夹角从 60° 增大到 120°。用 $\Phi_0$ 表示最大磁通量。`,
        (_, done) =>
          plate(
            '正法线与磁场的夹角从六十度增至一百二十度。',
            turn(90, 60) +
              turn(270, 120) +
              split(180, 13, 168) +
              t(90, 24, done ? '+0.5 Φ₀' : '60°') +
              t(270, 24, done ? '−0.5 Φ₀' : '120°'),
            200
          ),
        choose(
          '磁通量的末值减初值是多少？',
          [tex`$-\Phi_0$`, '正负号反映穿过线圈的方向，不能先取绝对值。'],
          ['0', '两次穿过的磁通量大小相同，符号却不同。'],
          [tex`$+\Phi_0$`, '检查变化量的顺序。末值在前，初值在后。'],
          [
            tex`先比较 $\cos60^\circ$ 和 $\cos120^\circ$。`,
            tex`用 $\Delta\Phi=\Phi_{\text{末}}-\Phi_{\text{初}}$。`,
          ],
          '磁通量是带正负号的标量。转动过程中经过零值，并不意味着它在那一刻不再变化。'
        )
      ),
      derive: lesson(
        '找出真正垂直于磁场的面积',
        '线圈完全处在匀强磁场中。侧视图中线段表示线圈平面，n 表示选定的正法线。',
        (i, done) => {
          if (!i)
            return plate(
              '正法线与磁场成六十度，线圈平面与磁场成三十度。',
              turn(123, 60) +
                caption(240, 44, '夹角 60°') +
                t(247, 77, '正法线 n', blue) +
                (done
                  ? dash(84, 86.5, 214, 86.5) +
                    dash(162, 131.5, 214, 131.5) +
                    dim(214, 86.5, 214, 131.5, teal) +
                    t(273, 116, '投影长度', teal)
                  : ''),
              200
            )
          return plate(
            '两线圈在磁场中经历相同的转动，甲闭合，乙断开。',
            rep(2, (j) => {
              const x = 20 + 178 * j
              return (
                fieldPatch(x, 42, 140, 102) +
                p(`M${x + 61} 58H${x + 20}V128H${x + 120}V58H${x + (j ? 80 : 61)}`, ink, 2.6) +
                t(x + 70, 27, j ? '乙 · 断开' : '甲 · 闭合') +
                (done ? t(x + 70, 174, j ? '无感应电流' : '有感应电流', teal) : '')
              )
            }),
            194
          )
        },
        choose(
          '正法线与磁场成 60°。相对于线圈实际面积，垂直投影面积占多少？',
          [tex`$\cos60^\circ$`, '把各边投影到与磁场垂直的平面，面积缩小到一半。'],
          [tex`$\sin60^\circ$`, '给的是正法线夹角。若给的是线圈平面与磁场的夹角，才对那个角取正弦。'],
          ['全部', '只有正法线与磁场平行时，投影面积才等于实际面积。'],
          ['想象沿磁场方向看过去，线圈正对视线时投影最大。', '拿夹角为 0° 的极端情形检查正弦和余弦。'],
          tex`面积 $S$ 的线圈在匀强磁场中有 $\Phi=BS\cos\theta$。用法线夹角可直接判断正负。只算大小时才取绝对值。`
        ),
        choose(
          '甲闭合、乙断开。两线圈都在转，磁通量都在连续改变。忽略自感，哪一只能形成感应电流？',
          ['只有甲', '产生感应电流还需要完整的导电回路。'],
          ['两只都能', '乙虽可出现感应电动势，但电流没有闭合通路。'],
          ['两只都不能', '磁场恒定不保证磁通量恒定。转动也能改变磁通量。'],
          ['先确认磁通量是否在变，再看电路。', '电动势存在时，电流还要有闭合的通路。'],
          '判断感应电流，既要看穿过回路的磁通量是否变化，还要看电路是否闭合。图示只比较连通情况。'
        )
      ),
      guide: lesson(
        '三角线圈越过磁场边界',
        tex`单匝三角形线圈向右平移，底边竖直，水平高为 $12\ \mathrm{cm}$。边界右侧为垂直纸面向里的 $0.50\ \mathrm{T}$ 匀强磁场。选向纸外为正。`,
        entry,
        fill(
          '顶点进入 4 cm 时，有多少面积进入磁场？',
          6,
          'cm²',
          '刚进入的是一个小三角形。底边也随进入距离一起变，不能按同宽矩形算。',
          ['进入部分与整个三角形相似。', tex`对应长度比为 $4/12$，面积比是它的平方。`],
          tex`总面积为 $9\times12/2=54\ \mathrm{cm^2}$。进入三分之一高时，进入面积为总面积的九分之一。`
        ),
        fill(
          '顶点进入 8 cm 时，已经在磁场中的面积是多少？',
          24,
          'cm²',
          '进入深度比上一次加倍，两条对应边都加倍。',
          ['可以与刚才的小三角形比较。', tex`面积之比为 $(8/4)^2$。`],
          tex`进入面积增至 $4\times6\ \mathrm{cm^2}=24\ \mathrm{cm^2}$。匀速平移不代表进入面积每秒增加得一样多。`
        ),
        fill(
          '顶点从进入 4 cm 到进入 8 cm，磁通量的变化量是多少？保留正负号。',
          -0.9,
          'mWb',
          '注意磁场指向纸内，与正法线相反。平方厘米换成平方米要乘十的负四次方。',
          ['新增有效面积为 18 cm²。', tex`$\Delta\Phi=-B\Delta S$，$1\ \mathrm{Wb}=1000\ \mathrm{mWb}$。`],
          tex`磁通量从 $-0.30\ \mathrm{mWb}$ 变为 $-1.20\ \mathrm{mWb}$，相减得 $-0.90\ \mathrm{mWb}$。`
        )
      ),
    }
  }

  {
    const nm = [440, 550, 660],
      shade = [plum, teal, brick]
    const photon = (i) => 1980 / nm[i]
    const rate = (j) => (j + 4) / 5
    const power = ([i, j]) => photon(i) * rate(j)
    function pulse(x, y, count, c) {
      return rep(count, (j) => panel(x + j * 21, y, 16, 14, c))
    }
    function tune([i, j], done) {
      const wave = nm[i],
        w = wave * 0.16,
        c = shade[i],
        coat = ['iris', 'jade', 'clay'][i]
      let art = grid(39, 39, 288, 80, 24, 20) + arrow(36, 79, 332, 79, gray, 1.5, 6) + t(342, 84, 'x', gray)
      art += waveTrain(43, 79, 280, w, 29, c) + sourceHead(40, 79, c)
      const first = 43 + w * 0.25
      art += dim(first, 36, first + w, 36, c) + t(first + w * 0.5, 23, `${wave} nm`, c)
      art += t(260, 22, '电场 · 幅度归一', gray, 13)
      art += panel(16, 136, 328, 60, 'slate') + r(22, 142, 316, 48, ivory)
      art += t(101, 161, '每秒光子数', ink) + t(101, 181, '每格 2 × 10¹⁵', gray, 13)
      art += pulse(179, 159, 4 + j, coat)
      art += done ? tick(320, 166) : o(320, 166, 8, fog, gray, 1.4)
      return plate(`真空中 ${wave} 纳米单色光的电场随位置变化。光子数记录器每秒亮 ${4 + j} 格。`, art, 211)
    }
    function marks(_, done) {
      let art = grid(33, 34, 288, 120, 24, 20) + axis(36, 94, 330, 25, 'x', 'E', 153, 25)
      art += waveTrain(36, 94, 287, 100, 44, blue)
      art += dot(61, 50, 4, brick) + t(61, 38, 'A', brick) + dot(161, 50, 4, brick) + t(161, 38, 'B', brick)
      art += arrow(235, 23, 293, 23, blue) + t(180, 189, '同一时刻各处的电场', gray)
      if (done)
        art +=
          dash(61, 57, 61, 153) +
          dash(161, 57, 161, 153) +
          dim(61, 155, 161, 155, teal) +
          label(111, 164, 'λ', teal)
      return plate('电磁波沿 x 正方向传播。固定时刻，A、B 是相邻两个正向电场最大的位置。', art, 201)
    }
    function equalPower(_, done) {
      return plate(
        '两束光每秒传递的总能量相等。甲光波长为四百四十纳米，乙光波长为六百六十纳米。',
        rep(2, (i) => {
          const y = 64 + 84 * i,
            c = shade[i * 2],
            w = 72 + 36 * i
          return (
            t(79, y - 27, (i ? '乙 660' : '甲 440') + ' nm', c) +
            l(23, y, 188, y, light, 1.4) +
            waveTrain(23, y, 165, w, 19, c) +
            (done
              ? rep(4 + 2 * i, (j) =>
                  panel(213 + j * (120 / (4 + i * 2)), y - 12, 120 / (4 + i * 2), 24, i ? 'clay' : 'iris')
                )
              : panel(213, y - 12, 120, 24, 'slate'))
          )
        }) + t(270, 27, done ? '按单个能量分格' : '每秒总能量', gray, 13),
        195
      )
    }
    function mathSequence(i, done) {
      if (!i)
        return plate(
          '同一段长度里，第一束光有两个完整波长，第二束有三个。均在真空中传播。',
          dim(48, 32, 312, 32, ink) +
            t(180, 21, '1 s 传播距离 c × 1 s', ink, 13) +
            rep(2, (k) => {
              const y = 80 + 77 * k,
                c = [brick, plum][k]
              return (
                waveTrain(48, y, 264, 264 / (2 + k), 24, c) +
                t(25, y + 5, k ? '乙' : '甲', c) +
                (done
                  ? rep(3 + k, (j) =>
                      l(48 + (j * 264) / (2 + k), y - 27, 48 + (j * 264) / (2 + k), y + 27, c, 1.2)
                    )
                  : '')
              )
            }) +
            t(180, 205, '示意图 · 波长夸大', gray, 13),
          218
        )
      return plate(
        '每次计时窗口只显示接收到的光子个数，所有光子等能。',
        panel(19, 29, 322, 125, 'slate') +
          r(25, 35, 310, 113, ivory) +
          caption(180, 60, '一次计时窗口') +
          rep(6, (j) => ball(65 + 46 * j, 98, 10, 'ochre')) +
          brace(47, 121, 313, '时长 t') +
          (done
            ? caption(180, 182, '总能量 = 个数 × 单个能量', teal)
            : t(180, 182, '单色光 · 每个光子能量相同', gray)),
        202
      )
    }
    function filter(i, done) {
      let art =
        sourceHead(56, 89, teal) +
        r(56, 80, 98, 18, mint) +
        tint(0.38, r(166, 80, 98, 18, mint)) +
        panel(150, 52, 16, 74, 'azure') +
        panel(264, 61, 26, 56, 'slate') +
        panel(288, 72, 44, 34, 'ochre')
      art += caption(62, 28, '光源') + caption(157, 28, '滤片') + caption(290, 28, '计数器')
      art += t(62, 146, '495 nm') + t(157, 146, '通过 10%') + t(290, 146, '计数 25%')
      art += shelf(13, 159, 347)
      if (done) {
        art +=
          i === 0
            ? t(180, 195, '单个光子能量 4 × 10⁻¹⁹ J', teal)
            : i === 1
              ? t(180, 195, '每 40 个光子平均记录 1 次', teal)
              : t(180, 195, '发光功率 6.4 nW', teal)
      } else art += t(180, 195, '平均每秒记录 4 亿次', brick)
      return plate('光源发出的光全部射到滤片。透过滤片后，由计数器记录。', art, 215)
    }
    islandMissions['P13-2'] = {
      title: '光子信标',
      crew: 'flight',
      brief: '调节光源，让光子能量和总功率都符合要求。',
      intro: '雾角信标的接收器只识别特定能量的光子。发射舱还有功率限制，得把波长和光子数一起调好。',
      observe: lesson(
        '波形上的两个峰',
        '图示真空中一列平面电磁波在某一时刻的电场分量随位置的变化。波朝右传播。',
        marks,
        choose(
          'A 和 B 在相邻两个波峰上，横坐标之差代表什么？',
          ['波长', '同一时刻沿传播方向相邻两峰的间距是一个波长。'],
          ['周期', '要读周期，应固定空间位置，画电场随时间的图。'],
          ['一个光子上下走过的路程', '纵坐标描述电场分量。把图线当作光子的运动轨迹，会混淆场和位置。'],
          ['先辨横轴的单位，位置和时间只能选其一。', '找沿 x 轴使波形刚好重复的最短距离。'],
          '横轴是位置，两峰给出空间重复的距离。电磁波在真空中也能传播，无需把波峰想象成某一粒介质。'
        )
      ),
      operate: bench(
        '校准两道门限',
        tex`真空中改变单色光波长和每秒发出的光子数。取 $c=3.0\times10^8\ \mathrm{m/s}$，$h=6.6\times10^{-34}\ \mathrm{J\cdot s}$。屏上的波形只用来比较波长。`,
        {
          goal: tex`光功率须为 $3.6\ \mathrm{mW}$，每个光子的能量须在 $(3.2\sim4.0)\times10^{-19}\ \mathrm J$ 范围内。`,
          controls: [
            control(
              '真空波长',
              nm.map((n) => n + ' nm')
            ),
            control(tex`每秒光子数（$10^{16}$ 个）`, ['0.8', '1.0', '1.2']),
          ],
          picture: tune,
          meters: (v) => [
            ['频率', tex`$${rounded(3000 / nm[v[0]], 3)}\times10^{14}\ \mathrm{Hz}$`],
            ['光功率', `${rounded(power(v))} mW`],
          ],
          check: (v) =>
            photon(v[0]) > 4
              ? '单个光子能量偏大。减小每秒光子数只会降低总功率，试着改变颜色。'
              : photon(v[0]) < 3.2
                ? '单个光子能量偏小。试着提高频率，观察波长的变化。'
                : Math.abs(power(v) - 3.6) > 0.001
                  ? '单个能量已合适。保持波长不变，每秒光子数和光功率会怎样一起变？'
                  : true,
          hints: [
            '先选波长。每个光子携带的能量取决于光的频率。',
            tex`用 $\varepsilon=hc/\lambda$，记住 $1\ \mathrm{nm}=10^{-9}\ \mathrm m$。`,
            '再把每个光子的能量乘每秒光子数，得到瓦特数。',
          ],
          pass: tex`波长 $550\ \mathrm{nm}$ 时每个光子能量为 $3.6\times10^{-19}\ \mathrm J$。每秒发出 $10^{16}$ 个，恰好满足光功率限制。`,
          submit: '发送校准光',
        }
      ),
      discover: lesson(
        '等功率时谁发出的光子多',
        '甲、乙在真空中的波长分别为 440 nm、660 nm。把两束单色光的光功率调到相同。',
        equalPower,
        choose(
          '同样长的时间里，甲、乙发出的光子数之比是多少？',
          ['2 ∶ 3', '甲的每个光子携带更多能量。分同样多的能量，甲的份数就少。'],
          ['1 ∶ 1', '两束光每秒总能量相等，每个光子的能量却不同。'],
          ['3 ∶ 2', '这是单个光子能量之比。等总能量分成的份数和每份大小成反比。'],
          [
            '相同光功率、相同时间，给出的总能量相同。',
            tex`单个能量与波长成反比。由 $N_1\varepsilon_1=N_2\varepsilon_2$ 判断份数。`,
          ],
          tex`真空中 $\varepsilon=hc/\lambda$，故总能量一定时，光子数与波长成正比。图中两条等长能量带按这个比例分格。`
        )
      ),
      derive: lesson(
        '用两种方式算一秒传递的量',
        '先跟踪一列波的传播，再把接收到的单色光能量按光子分份。',
        mathSequence,
        choose(
          tex`固定位置每秒出现 $\nu$ 个波峰，真空波长为 $\lambda$。波速如何表示？`,
          [tex`$c=\lambda\nu$`, '一个周期波形前进一个波长，每秒经过的完整周期数由频率给出。'],
          [tex`$c=\lambda/\nu$`, '距离应除以时间。频率是每秒周期数，周期才是所用时间。'],
          [tex`$c=\nu/\lambda$`, '试着把波长单位米和频率单位每秒组合成米每秒。'],
          ['在一个周期内，后一个波峰刚好来到前一个波峰所在的位置。', tex`$c=\lambda/T$ 且 $T=1/\nu$。`],
          tex`由波速关系得 $\nu=c/\lambda$，代入光子能量公式 $\varepsilon=h\nu$，就有 $\varepsilon=hc/\lambda$。`
        ),
        choose(
          tex`计时 $t$ 内收到 $N$ 个频率为 $\nu$ 的光子。对应平均光功率如何表示？`,
          [tex`$Nh\nu/t$`, '先算所有光子带来的能量，再平均到每秒。'],
          [tex`$Nh\nu$`, '这是整个计时窗口内的能量，单位是焦耳。'],
          [tex`$h\nu/t$`, '每个光子均带来一份能量，检查是否用到光子总数。'],
          ['一个光子带来的能量为 hν。', '总能量等于份数乘每份大小，平均功率再除以时长。'],
          tex`若给定每秒光子数 $\dot N$，可直接写 $P=\dot N h\nu$。若给的是整段时间的总数，才需要另外除以 $t$。`
        )
      ),
      guide: lesson(
        '从计数器反推发射功率',
        tex`波长为 $495\ \mathrm{nm}$ 的单色光全部照到滤片，只有 $10\%$ 透过。计数器平均记录透过光子的 $25\%$，每秒记录 $4.0\times10^8$ 次。忽略噪声，取 $hc=1.98\times10^{-25}\ \mathrm{J\cdot m}$。`,
        filter,
        fill(
          tex`把单个光子能量写成 $a\times10^{-19}\ \mathrm J$，求 $a$。`,
          4,
          '',
          '先把纳米换成米。透过的光子仍是这种颜色，能量不会打折。',
          ['滤片降低光子数，单色光频率不变。', tex`用 $hc$ 除以 $495\times10^{-9}\ \mathrm m$。`],
          tex`单个能量为 $4.0\times10^{-19}\ \mathrm J$。`
        ),
        fill(
          tex`光源平均每秒发出 $b\times10^{10}$ 个光子，求 $b$。`,
          1.6,
          '',
          '从记录数逆推，经过每道筛选都要除以对应比例。',
          ['先还原透过滤片的光子数。', '两次筛选后，最终被记录的比例是 10% 与 25% 的乘积。'],
          tex`用记录速率除以 $0.10\times0.25$，每秒发出 $1.6\times10^{10}$ 个。`
        ),
        fill(
          '光源的平均发光功率是多少？',
          6.4,
          'nW',
          '使用全部发出的光子数。最后把瓦换成纳瓦。',
          ['一个光子的能量乘一秒内发出的光子数。', tex`$1\ \mathrm{nW}=10^{-9}\ \mathrm W$。`],
          tex`$P=1.6\times10^{10}\times4.0\times10^{-19}\ \mathrm W=6.4\ \mathrm{nW}$。同一道题里，发出的、通过的、记录的光子数需要分清。`
        )
      ),
    }
  }

  // P17 · Light at interfaces
  {
    const outside = [1, 1.2, 4 / 3],
      sinI = [0.6, 2 / 3, 0.8, Math.sqrt(3) / 2]
    const deg = 180 / Math.PI
    const ray = (x, y, u, v, c = brick) =>
      l(x, y, u, v, c, 2.2) + arrow(x, y, 0.45 * x + 0.55 * u, 0.45 * y + 0.55 * v, c, 2.2, 8)
    function trace([i, j]) {
      const n = outside[i],
        s = sinI[j]
      const alpha = deg * Math.asin(s),
        critical = deg * Math.asin(n / 1.5),
        x = (12 * s) / Math.sqrt(1 - s * s)
      const sineR = (1.5 * s) / n
      // Keep critical incidence distinct from total reflection at the boundary.
      return { n, alpha, critical, x, sineR, edge: Math.abs(sineR - 1) < 1e-9, total: sineR > 1 + 1e-9 }
    }
    function prism(v, done) {
      const { n, alpha, x, sineR, edge, total } = trace(v)
      const k = 5.8,
        cx = 174,
        cy = 103,
        depth = 12 * k,
        at = cy + depth,
        d = x * k
      let art =
        r(0, 0, 360, cy, [ivory, fog, lilac][v[0]]) +
        r(0, cy, 360, 127, ice) +
        l(3, cy, 357, cy, blue) +
        dash(cx, 21, cx, at + 3, gray)
      art +=
        label(64, 31, `外层 n = ${n > 1.25 ? '4/3' : rounded(n)}`, blue) +
        label(65, 127, '芯材 n = 1.50', blue)
      art += dim(cx, at, cx + 24 * k, at, ink, 3)
      art += rep(
        7,
        (j) =>
          l(cx + j * 4 * k, at, cx + j * 4 * k, at + 6, ink, 1.3) +
          t(cx + j * 4 * k, at + 22, String(4 * j), ink, 13)
      )
      art += t(336, at + 22, 'cm', ink, 13)
      art += panel(cx + 16 * k - 8, at + 1, 16, 8, done ? 'jade' : 'ochre')
      art += sourceHead(cx - d, at, brick, alpha - 90) + ray(cx - d, at, cx, cy)
      art += ray(cx, cy, cx + d, at, total || edge ? brick : rust) + dot(cx + d, at, 4.5, brick)
      if (!total) {
        const sr = Math.min(sineR, 1),
          cr = edge ? 0 : Math.sqrt(1 - sr * sr)
        const length = Math.min((cy - 15) / Math.max(cr, 0.01), (345 - cx) / sr)
        art += ray(cx, cy, cx + sr * length, cy - cr * length, teal)
      }
      art += arc(cx, cy, 28, 90, 90 + alpha, brick) + label(cx - 10, cy + 43, 'i', brick)
      art += dot(cx, cy, 3.7, ink) + label(cx - 14, cy - 7, 'O')
      art += done ? tick(cx + d + 23, at - 12) : ''
      art += caption(240, 219, '靶心在 16 cm 处', teal)
      return plate(
        `光由芯材射向外层，入射角约为 ${rounded(alpha, 1)} 度。反射光在距界面十二厘米的标尺上到达 ${rounded(x)} 厘米。${total ? '上方无折射光。' : edge ? '折射光沿界面。' : '部分光进入外层。'}`,
        art,
        230
      )
    }
    function half(_, done) {
      const x = 181,
        y = 105,
        a = 30,
        b = deg * Math.asin(0.5 / Math.sqrt(2))
      let art = r(0, y, 360, 112, ice) + l(0, y, 360, y, blue) + dash(x, 12, x, 207, gray)
      art += ray(...xy(x, y, 99, 270 - a), x, y) + dot(x, y, 3.8, ink) + arc(x, y, 37, 180, 270 - a, ink)
      art += label(126, 79, '60°') + t(64, 37, '空气') + t(64, 143, '玻璃', blue) + t(65, 170, 'n = √2', blue)
      if (done)
        art +=
          arc(x, y, 40, 270 - a, 270, brick) +
          label(165, 45, '30°', brick) +
          ray(x, y, ...xy(x, y, 101, 90 - b), teal) +
          t(269, 162, '折射光', teal)
      return plate('光从空气斜射到玻璃上表面，入射光线和表面成六十度。虚线为法线。', art, 217)
    }
    function gate(_, done) {
      let art = r(0, 101, 360, 100, ice) + l(0, 101, 360, 101, blue) + split(180, 10, 181)
      art += rep(2, (j) => {
        const x = 89 + j * 180,
          y = 101,
          alpha = 45 + j * 10
        let s =
          dash(x, 35, x, 171, gray) +
          ray(...xy(x, y, 80, 90 + alpha), x, y) +
          ray(x, y, ...xy(x, y, 80, 90 - alpha)) +
          dot(x, y, 3.4, ink) +
          t(x, 23, `入射角 ${alpha}°`)
        if (done) {
          s += j ? '' : ray(x, y, x + 78, y, teal)
          s += label(x, 72, j ? '无折射光' : '临界状态', teal)
        }
        return s
      })
      art += caption(180, 188, '玻璃内 · 临界角 45°', blue)
      return plate('光从玻璃射向空气，已经画出入射和反射，比较入射角四十五度和五十五度。', art, 201)
    }
    function fronts(i, done) {
      if (i)
        return plate(
          '由折射率较大的介质射向折射率较小的介质，增大入射角。',
          r(0, 100, 360, 97, ice) +
            l(0, 100, 360, 100, blue) +
            dash(180, 17, 180, 188, gray) +
            t(55, 37, 'n₂ 较小') +
            t(55, 154, 'n₁ 较大') +
            ray(...xy(180, 100, 96, 135), 180, 100) +
            dot(180, 100, 3.5, ink) +
            arc(180, 100, 30, 90, 135, brick) +
            label(163, 144, 'C', brick) +
            (done
              ? ray(180, 100, 326, 100, teal) + arc(180, 100, 36, 270, 360, teal) + t(234, 61, '90°', teal)
              : ''),
          197
        )
      const ax = 98,
        cx = 262,
        y = 111,
        bx = 180,
        by = 29,
        dx = 139,
        dy = 111 + 41 * Math.sqrt(3)
      let art = r(0, y, 360, 106, ice) + l(0, y, 360, y, blue)
      art += l(ax, y, bx, by, teal, 2.8) + l(cx, y, dx, dy, teal, 2.8)
      art += ray(bx, by, cx, y) + ray(ax, y, dx, dy)
      art += label(81, 115, 'A') + t(180, 20, 'B') + label(279, 115, 'C') + t(139, 204, 'D')
      art += t(58, 41, '介质 1', blue) + t(298, 182, '介质 2', blue)
      art += caption(267, 62, 'v₁ Δt', brick) + caption(77, 162, 'v₂ Δt', brick)
      art += g(bx, by, p('M0 7h7v-7', ink, 1.3), 45)
      art += g(dx, dy, p('M0 -8h8v8', ink, 1.3), -30)
      art += arc(ax, y, 35, -45, 0, ink) + arc(cx, y, 44, 150, 180, ink)
      art += label(145, 100, 'i') + label(209, 130, 'r')
      if (done) art += l(ax, y, cx, y, honey, 3) + label(180, 117, 'AC')
      return plate('AB、CD 是相隔同一段时间的两个波面。BC 与 AB 垂直，AD 与 CD 垂直，AC 在界面上。', art, 217)
    }
    function fiber(i, done) {
      const x = 96,
        y = 128,
        at = 81,
        hit = x + Math.sqrt(8) * (y - at),
        angle = Math.asin(1 / 3) * deg
      let art =
        r(x, 12, 252, 199, fog) +
        r(x, at, 252, 103, ice) +
        branch(`M${x} ${at}H348M${x} 184H348`, blue, 1.7) +
        l(x, 12, x, 211, ink, 2)
      art += caption(47, 40, '空气') + t(163, 40, '包层 √2', teal) + t(226, 174, '纤芯 1.50', blue)
      art += dash(14, y, 176, y) + dash(hit, 31, hit, 157)
      art += ray(...xy(x, y, 83, 150), x, y) + ray(x, y, hit, at)
      art += arc(x, y, 36, 150, 180, brick) + label(48, 145, 'α', brick)
      art += arc(x, y, 43, -angle, 0, brick) + label(152, 125, 'β', brick)
      art += arc(hit, at, 31, 90, 180 - angle, plum) + label(hit - 24, at + 38, 'i', plum)
      art += dot(x, y, 3.3, ink) + dot(hit, at, 3.3, ink)
      if (i === 0 && done) art += label(180, 204, '两条法线互相垂直', teal)
      if (i > 0) art += ray(hit, at, 340, at + (340 - hit) / Math.sqrt(8))
      if ((i === 1 && done) || i === 2) art += ray(hit, at, 340, at, teal) + caption(294, 57, '临界', teal)
      if (i === 2 && done) art += caption(180, 204, 'α < 30° 时满足严格条件', teal)
      return plate('光从左侧竖直端面进入纤芯，再射向上方包层。入口法线水平，纤芯侧壁法线竖直。', art, 218)
    }
    islandMissions['P17-1'] = {
      title: '晶缆弯头',
      crew: 'flight',
      brief: '让反射光命中靶心，同时避免光从接缝射出。',
      intro: '风暴拆散了山洞里的导光装置。外层要换，光源方向也要重调。检修时先在剖面上找出每一道界面的法线。',
      observe: lesson(
        '先认清角度从哪里量',
        tex`空气折射率取 1。图中 $60^\circ$ 是入射光线与空气和玻璃分界面的夹角。只跟踪折射光。`,
        half,
        choose(
          '折射光在玻璃里与法线的夹角属于哪个范围？',
          ['小于 30°', '入射角为 30°。从空气斜射入玻璃，光向法线偏折。'],
          ['大于 30°，小于 60°', '先把标出的角换成与法线的夹角，入射角只有 30°。'],
          ['大于 60°', '进入折射率较大的玻璃，光速变小，折射角应小于入射角。'],
          ['先过入射点作界面的垂线。', '折射角和入射角都从法线量起。斜射入光密介质时，光线更靠近法线。'],
          tex`入射角 $i=90^\circ-60^\circ=30^\circ$。由 $\sin r=\sin i/\sqrt2$ 可知 $r<30^\circ$。跨界时频率不变。`
        )
      ),
      operate: bench(
        '把光留在弯头里',
        '光从折射率 1.50 的芯材射向外层的 O 点。与界面平行的标尺在下方 12 cm 处，零点在 O 的正下方。只看第一次反射和折射。',
        {
          goal: tex`让反射光打中 $16\ \mathrm{cm}$ 的靶心，并使入射角严格大于临界角。`,
          controls: [
            control('外层折射率', ['1.00', '1.20', tex`$4/3$`], 2),
            control(tex`入射角的正弦 $\sin i$`, ['0.60', tex`$2/3$`, '0.80', tex`$\sqrt3/2$`]),
          ],
          picture: prism,
          meters: (v) => {
            const { alpha, critical } = trace(v)
            return [
              ['入射角', rounded(alpha, 2) + '°'],
              ['临界角', rounded(critical, 2) + '°'],
            ]
          },
          check: (v) => {
            const { total, edge, x } = trace(v)
            if (Math.abs(x - 16) > 0.01)
              return x < 16
                ? '反射光落在靶心左侧。反射角等于入射角，单换外层不能横移落点。'
                : '反射光落在靶心右侧。用 12 cm 的深度和 16 cm 的横移量画一个直角三角形。'
            return edge
              ? '折射光恰沿界面，刚到临界。为满足严格条件，还要让临界角更小。'
              : !total
                ? '靶心已对准，但仍有光射向外层。固定入射方向，比较不同外层的临界角。'
                : true
          },
          hints: [
            '先不用管外层。反射方向只看入射角。',
            tex`靶心和 O 的连线长 $20\ \mathrm{cm}$。由此求反射角的正弦。`,
            tex`全反射要求 $\sin i>n_{\text{外}}/1.50$。`,
          ],
          pass: tex`反射角的正弦是 $16/20=0.80$。外层折射率取 1 时，$\sin C=2/3$，满足 $i>C$。`,
          submit: '接通信号',
        }
      ),
      discover: lesson(
        '临界状态和越过临界',
        '在这种玻璃和空气的交界处，临界角是 45°。两束光都从玻璃内射向空气，图中先画出了反射光。',
        gate,
        choose(
          '按几何光学的临界光线作图，哪种描述符合两束光的情况？',
          [
            '45° 时折射角为 90°，55° 时无折射光线',
            '在临界角，折射方向沿界面。再增大入射角便无法画出折射光。',
          ],
          ['45° 和 55° 时折射光都沿界面', '折射角达到 90° 后不能继续停在 90°。正弦值不能大于 1。'],
          ['45° 时折射角为 45°，55° 时为 55°', '等于入射角的是反射角。折射角还取决于两侧介质。'],
          ['反射光的存在不能说明一定发生全反射。', '把折射角最大的边界值 90° 和临界入射角配成一组。'],
          '由光密介质射向光疏介质，入射角增大到临界角时，折射角刚好为 90°。判断无折射光线的严格条件是入射角大于临界角。'
        )
      ),
      derive: lesson(
        '从两个直角三角形得到折射定律',
        tex`想象用直线标出同时到达的波峰，叫作波面。AB、CD 是前后两个波面。在同一段时间内，B 处的波传到 C，A 处的波传到 D。光线垂直波面。`,
        fronts,
        choose(
          tex`两角的边分别互相垂直，所以图中两锐角就是入射角 $i$ 和折射角 $r$。$\sin i/\sin r$ 等于什么？`,
          [tex`$v_1/v_2$`, '两个正弦都是对边除以同一斜边 AC。对边 BC 和 AD 对应相等传播时间。'],
          [tex`$v_2/v_1$`, '在上方三角形里，i 的对边是 BC，所在介质为 1。'],
          ['1', '两段传播时间相同，速度不同，传播距离也就不同。'],
          [
            tex`$\sin i=BC/AC$，$\sin r=AD/AC$。`,
            tex`约去公共斜边，再代入 $BC=v_1\Delta t$、$AD=v_2\Delta t$。`,
          ],
          tex`折射率 $n=c/v$，故 $v_1/v_2=n_2/n_1$。整理得 $n_1\sin i=n_2\sin r$。跨界频率不变，波长按速度同比例改变。`
        ),
        choose(
          tex`光从 $n_1$ 较大的介质射向 $n_2$ 较小的介质。令折射角达到最大值，怎样求临界角 $C$？`,
          [tex`$\sin C=n_2/n_1$`, '临界时，折射角的正弦等于 1。'],
          [tex`$\sin C=n_1/n_2$`, '这个比值大于 1，不能作为正弦值。'],
          [tex`$\cos C=n_2/n_1$`, 'C 从法线量起。若量的是光线和界面之间的角，才需要取余角。'],
          ['临界角是入射角，折射光刚好沿界面。', tex`在折射定律中取 $i=C$、$r=90^\circ$。`],
          tex`$n_1\sin C=n_2$。若从折射率小的一侧向大的一侧射入，就不会有对应的全反射临界角。`
        )
      ),
      guide: lesson(
        '求光纤入口允许的角度',
        tex`一根直光纤的纤芯折射率为 $1.50$，包层折射率为 $\sqrt2$。光在包含轴线的平面内从空气斜射入平端面，再射到侧壁。空气折射率取 1。`,
        fiber,
        choose(
          tex`端面处的折射角是 $\beta$。侧壁处的入射角 $i$ 与它有何关系？`,
          [tex`$i=90^\circ-\beta$`, '光仍沿同一直线传播，下一道界面的法线转了 90°。'],
          [tex`$i=\beta$`, '两道界面互相垂直，不能沿用上一道界面的法线。'],
          [tex`$i=90^\circ-\alpha$`, 'α 属于空气中的入射光，光进纤芯时已经改变方向。'],
          ['给两个入射点分别画法线。', '同一段斜线分别和水平线、竖直线构成一对余角。'],
          tex`侧壁要发生全反射，须有 $i>C$，即 $\beta<90^\circ-C$。`
        ),
        choose(
          tex`在恰好到达侧壁临界角的边界状态，$\sin\beta$ 等于多少？`,
          [tex`$1/3$`, '此时正弦等于临界角的余弦。'],
          [tex`$2\sqrt2/3$`, '这是临界角的正弦，要再换成余角的正弦。'],
          [tex`$1/9$`, '这是余弦的平方。这里遇到的是锐角，再取正平方根。'],
          [tex`$\sin C=\sqrt2/1.50$。`, tex`$\sin\beta=\cos C=\sqrt{1-\sin^2C}$。`],
          tex`临界角正弦的平方是 $8/9$。所以边界状态下，$\sin\beta=1/3$。`
        ),
        fill(
          tex`空气中入射角 $\alpha$ 的上限是多少度？严格满足 $i>C$ 时不取上限。`,
          30,
          '°',
          '先通过端面的折射定律把纤芯中的角换回空气中的角。',
          [
            '入口处的入射介质是空气，折射介质是纤芯。',
            tex`$\sin\alpha=1.50\sin\beta$。先算边界的正弦，再找角。`,
          ],
          tex`边界处 $\sin\alpha=1.50/3=0.50$，故上限为 $30^\circ$。在题设的斜入射情形，$0<\alpha<30^\circ$ 才满足侧壁的严格条件。`
        )
      ),
    }
  }

  {
    const theta = [0, 45, 90],
      size = [0.2, 0.24, 0.28, 0.32],
      dist = [1, 1.2, 1.4]
    const transmittance = (a) => [1, 0.5, 0][a]
    const pitch = ([a, d, s]) => (0.56 * dist[s]) / size[d]
    function analyzer(x, y, a) {
      return (
        o(x, y, 24, ivory, ink, 2.4) +
        o(x, y, 19, fog, teal, 1.2) +
        g(
          x,
          y,
          rep(5, (j) => {
            const z = 5 * j - 10,
              u = Math.sqrt(18 * 18 - z * z)
            return l(-u, z, u, z, j === 2 ? ink : teal, j === 2 ? 2.6 : 1)
          }),
          a
        )
      )
    }
    // A narrow-slit pattern sampled on the plate. This model omits the
    // single-slit envelope, and applies one analyzer uniformly to both paths.
    function fringe(x, y, width, height, period, power = 1) {
      return pixels((q) => {
        q('#112833', x, y, width, height)
        if (!power) return
        for (let j = 0; j < width; j++) {
          const u = (j + 0.5 - width / 2) / period
          const light = Math.round(16 * power * Math.cos(Math.PI * u) ** 2)
          if (light) q(`rgb(${17 + light * 9} ${40 + light * 13} ${51 + light * 4})`, x + j, y, 1, height)
        }
      })
    }
    function rack(v, done) {
      const [a, d, s] = v,
        angle = theta[a],
        P = transmittance(a),
        at = 256 + s * 29
      const gap = 6 + 1.2 * d,
        scale = 12,
        y = 57
      let art = r(126, y - 21, 27, 42, ice) + sourceHead(42, y, teal)
      art += r(42, y - 5, 45, 10, mint) + analyzer(86, y, angle)
      art += tint(P, r(111, y - gap - 5, 41, 2 * gap + 10, mint))
      for (const side of [-1, 1]) {
        art += tint(P, p(`M157 ${y + side * gap}L${at} 32V82Z`, teal, 1, '#b7f0a443'))
      }
      art +=
        panel(151, 22, 8, 32 - gap, 'slate') +
        panel(151, y - gap + 2, 8, 2 * gap - 4, 'slate') +
        panel(151, y + gap + 3, 8, 32 - gap, 'slate') +
        panel(at, 25, 9, 64, 'slate')
      art += t(85, 20, `透光轴 ${angle}°`, teal) + t(156, 19, '双缝') + t(at + 4, 20, '屏')
      art += dim(155, 100, at, 100, gray) + label((155 + at) / 2, 104, `${dist[s]} m`)
      art += t(41, 104, '水平偏振', gray, 13)
      art += panel(19, 129, 322, 50, 'slate') + fringe(24, 134, 312, 40, scale * pitch(v), P)
      for (const sign of [-1, 1]) {
        const x = 180 + sign * 7.2 * scale
        art += f(`M${x} 141l-6-12h12Z`, orange) + f(`M${x} 167l-6 12h12Z`, orange)
        art += t(x, 199, sign < 0 ? '−7.2' : '+7.2', brick)
      }
      art += l(180, 175, 180, 184, ink, 1.4) + t(180, 199, '0') + t(321, 199, 'mm', gray)
      if (done) art += rep(7, (j) => dot(180 + 28.8 * (j - 3), 154, 2.7, ink))
      return plate(
        `透光轴与水平成 ${angle} 度，双缝间距 ${size[d]} 毫米，屏距 ${dist[s]} 米。两标记关于屏中心对称。${P ? '屏上条纹间距约为 ' + rounded(pitch(v), 3) + ' 毫米。' : '屏上没有透射光。'}`,
        art,
        215
      )
    }
    function closeOne(_, done) {
      let art = rep(2, (i) => {
        const x = 83 + i * 194
        let row = caption(x, 25, i ? '遮住右缝' : '双缝都开')
        row += panel(x - 54, 48, 108, 24, 'slate') + r(x - 23, 48, 4, 24, white) + r(x + 19, 48, 4, 24, white)
        if (i) row += panel(x + 9, 41, 26, 38, 'clay')
        row += arrow(x, 81, x, 109, teal)
        if (!i) row += fringe(x - 68, 117, 136, 35, 21)
        else
          row += done
            ? r(x - 68, 117, 136, 35, '#587949')
            : panel(x - 68, 117, 136, 35, 'slate') + t(x, 140, '？', white)
        if (done) row += t(x, 179, i ? '只剩宽亮区局部' : '明暗交替', teal)
        return row
      })
      art += split(180, 9, 175)
      return plate('同一单色光照亮双缝。左图双缝都打开，右图用挡片遮住一条缝。', art, 198)
    }
    function polar(_, done) {
      let art = rep(2, (i) => {
        const y = 58 + 98 * i,
          a = i ? 45 : 0
        return (
          analyzer(50, y, a) +
          t(101, y + 5, a + '°') +
          fringe(132, y - 25, 203, 50, 36, transmittance(i)) +
          (done ? rep(5, (k) => dot(233.5 + 36 * (k - 2), y + 31, 3, brick)) : '')
        )
      })
      if (done) art += caption(231, 111, '亮纹中心仍对齐', teal)
      return plate(
        '光源、双缝和屏固定在原位。水平偏振光通过可转动的偏振片后照射双缝。两行照片使用相同曝光参数。',
        art,
        205
      )
    }
    function paths(i, done) {
      if (!i) {
        // Orthogonal projection of S1 on S2P gives the near-parallel ray
        // approximation S2H ≈ d sin θ.
        const a = 56,
          u = 311,
          top = 110,
          low = 170,
          y = 26
        const dotRatio = ((low - top) * (low - y)) / ((u - a) ** 2 + (low - y) ** 2)
        const xh = a + (u - a) * dotRatio,
          yh = low + (y - low) * dotRatio
        let art =
          panel(46, 74, 10, 31, 'slate') +
          panel(46, 115, 10, 50, 'slate') +
          panel(46, 175, 10, 26, 'slate') +
          panel(u, 10, 8, 190, 'slate') +
          dim(24, top, 24, low, ink) +
          label(16, 145, 'd') +
          dash(a, 140, u, 140) +
          dash(a, 140, u, y, gray) +
          label(186, 155, 'L')
        art += l(a, top, u, y, teal, 2.2) + l(a, low, u, y, blue, 2.2) + l(a, top, xh, yh, brick, 1.5, '4 3')
        art += t(70, 99, 'S₁', teal) + t(69, 191, 'S₂', blue) + dot(u, y, 3.4, ink) + t(299, 22, 'P')
        art += label(xh + 13, yh + 14, 'H', brick) + dim(331, y, 331, 140, ink) + label(344, 85, 'x')
        art += arc(a, 140, 49, (Math.atan2(y - 140, u - a) * 180) / Math.PI, 0, ink) + label(116, 132, 'θ')
        art += caption(191, 208, '示意图 · 作图时放大了缝距', gray)
        if (done) art += l(a, low, xh, yh, brick, 3.6) + label(198, 181, '路程差 ≈ S₂H', brick)
        return plate('P 在屏上，距中央亮纹中心为 x。由上缝 S₁ 向下缝到 P 的连线作垂线，垂足 H。', art, 220)
      }
      let art = fringe(18, 49, 324, 69, 38)
      art += rep(7, (j) => t(180 + 38 * (j - 3), 142, (j - 3).toString(), ink, 13)) + t(180, 27, '亮纹级次')
      art += brace(142, 164, 180, 'Δx', teal)
      if (done)
        art += r(215.5, 42, 5, 77, orange) + r(253.5, 42, 5, 77, orange) + t(264, 190, '相差一级', brick)
      return plate('中央亮纹为零级，左右相邻的两条亮纹相差一级。', art, 208)
    }
    function wedge(i, done) {
      if (!i) {
        let art =
          r(36, 138, 289, 18, ice) +
          l(36, 138, 325, 138, blue, 1.6) +
          p('M36 138L325 83V65L36 120Z', blue, 1.6, ice) +
          panel(316, 85, 10, 53, 'ochre')
        art += dim(286, 91, 286, 138, brick) + label(300, 120, 'h', brick)
        art += arrow(164, 18, 164, 113, teal) + arrow(164, 113, 152, 18, teal)
        art += arrow(212, 18, 212, 138, brick) + arrow(212, 138, 224, 18, brick)
        art +=
          t(85, 61, '玻璃', blue) +
          label(251, 125, '空气', ink) +
          t(91, 177, '接触端') +
          t(292, 177, '垫片端')
        if (done) art += caption(180, 204, '额外光程约为 2h', teal)
        return plate(
          '两块玻璃夹出空气劈尖，左端接触，右端垫高。图中夸大夹角，分开画了空气层上下表面的反射光。',
          art,
          218
        )
      }
      const before = 15,
        after = 12,
        x = 30
      let art = caption(180, 25, '从上方看反射暗纹') + r(x, 50, 300, 60, '#e9b0a0')
      art += rep(21, (j) => r(x + before * j - 1.4, 50, 2.8, 60, ink))
      if (i === 1) {
        art +=
          label(x + 30, 46, 'A') +
          label(x + 180, 46, 'B') +
          brace(x + 30, 125, x + 180, '30.0 mm') +
          brace(x, 165, x + 300, '60.0 mm')
        if (done) art += rep(10, (j) => dot(x + 37.5 + before * j, 79, 3.2, teal))
      } else {
        art +=
          t(180, 144, '更换垫片后', teal) +
          r(x, 155, 300, 41, '#e9b0a0') +
          rep(26, (j) => r(x + after * j - 1.4, 155, 2.8, 41, ink))
        if (done) art += caption(180, 218, '同样长度 · 厚度变化更快', teal)
      }
      return plate(
        i === 1
          ? '接触端到垫片端长六十毫米。暗纹 A、B 的中心相距三十毫米，中间还夹有九条暗纹。'
          : '更换垫片后，相同长度内容纳的暗纹间隔比原先多了四分之一。',
        art,
        i === 1 ? 201 : 232
      )
    }
    islandMissions['P17-2'] = {
      title: '裂隙光尺',
      crew: 'flight',
      brief: '让两条亮纹分别对准感光孔，并把亮度调到最大。',
      intro:
        '裂隙监测站用两枚感光孔核对光尺。值守员把条纹的位置和明暗都记下了。先把这两项分开调，再用条纹测薄片。',
      observe: lesson(
        '挡住一条缝还会有什么',
        '同一束单色光照亮双缝。只看屏幕中央很小的一段，在这里单缝衍射的亮度变化很缓慢。',
        closeOne,
        choose(
          '遮住一条缝后，原来细密的明暗相间条纹会怎样？',
          ['细密条纹消失，仍有光到达屏幕', '双缝的两束相干光只剩一束，不能再产生原先的双缝干涉条纹。'],
          ['条纹间距加倍', '遮住一道缝后，已经没有两道缝可供定义双缝间距。'],
          ['整个屏幕全黑', '没被遮住的那条缝仍能透光，并产生单缝衍射。'],
          [
            '区分一条缝就能产生的衍射与两条缝共同产生的干涉。',
            '两束相干光叠加才会出现原先交替加强和减弱的精细结构。',
          ],
          '遮掉一道缝，原双缝干涉的细条纹消失。单缝衍射仍在，图中只截取了它中央宽亮区的一小段。'
        )
      ),
      operate: bench(
        '校准左右感光孔',
        tex`波长 $560\ \mathrm{nm}$ 的水平线偏振光，先经一片理想偏振片，再同时照亮双缝。上方为装置示意，下图为屏中央放大图。用小角度近似，忽略单缝包络。`,
        {
          goal: '让中央亮纹两侧的第三级亮纹中心各自对准一个橙色标记，并让偏振片的透射光强最大。',
          controls: [
            control('透光轴与水平的夹角', ['0°', '45°', '90°'], 1),
            control(
              '双缝间距',
              size.map((d) => d.toFixed(2) + ' mm'),
              1
            ),
            control(
              '双缝到屏距离',
              dist.map((d) => d.toFixed(1) + ' m')
            ),
          ],
          picture: rack,
          meters: (v) => [
            ['偏振片透射率', `${transmittance(v[0]) * 100}%`],
            ['一级偏移量', v[0] === 2 ? '无光' : rounded(pitch(v), 3) + ' mm'],
          ],
          check: (v) => {
            if (v[0] === 2) return '偏振片把入射光挡住了。先让透光轴和光的振动方向一致。'
            const hit = 3 * pitch(v) - 7.2
            if (Math.abs(hit) > 0.001)
              return hit < 0
                ? '第三级亮纹偏向中央。保持颜色，试着拉长屏距或减小双缝间距。'
                : '第三级亮纹越过了标记。先记下设置，只改变一个长度，让条纹更密。'
            return v[0] ? '亮纹的位置已经准确。保持两个长度，单独调偏振片以增加透射光强。' : true
          },
          hints: [
            '中央亮纹算零级，到第三级正好跨三个间隔。',
            '两标记关于中心对称，各在离中心 7.2 mm 处。',
            tex`每个间隔 $\Delta x=L\lambda/d$。偏振片统一作用于两条光路，转动它只影响亮度。`,
          ],
          pass: '屏距 1.2 m、缝距 0.28 mm 时，每隔 2.4 mm 有一个亮纹中心。透光轴水平时，入射偏振光全部通过。',
          submit: '核对光尺',
        }
      ),
      discover: lesson(
        '照片变暗，刻度会变吗',
        '固定同一个光源、双缝和屏，把两路光共同经过的偏振片转过 45°。上、下两张照片采用相同曝光参数。',
        polar,
        choose(
          '怎样解释照片中条纹的变化？',
          [
            '透射光强减小，亮纹中心不动',
            '同一片偏振片同时作用于两路光，透射强度改变，但两路之间的路程差没变。',
          ],
          ['透射光频率下降，间距增大', '偏振片筛选振动方向，未改变单色光频率。'],
          [
            '透光轴转动，两束光传播方向也随之转动',
            '透光轴给出的是允许通过的振动方向，不能把它当成光沿着走的方向。',
          ],
          [
            '对齐两幅照片的中央亮纹，再比较两侧各级中心。',
            '偏振片的透光轴决定振动分量。双缝间距、屏距、波长都没变。',
          ],
          '偏振现象体现光的横波性质。两路光振动方向相同时可以形成干涉。若给两道缝分别加互相垂直的偏振片，干涉条纹也会消失。'
        )
      ),
      derive: lesson(
        '把光程差翻译成屏上距离',
        tex`同一单色光正入射两个窄缝。空气折射率取 1。屏距 $L$ 远大于缝距 $d$，观察点偏移 $x$ 远小于 $L$。`,
        paths,
        choose(
          tex`两条光线近似平行，路程差约为图中的 $\mathrm{S_2H}$。它接近哪个量？`,
          [tex`$dx/L$`, '把缝距投影到光线方向，得到 d 乘偏角的正弦。小角度下，正弦约等于正切。'],
          [tex`$dL/x$`, '观察点接近中央时，两路几乎等长，路程差应趋近零。'],
          [tex`$xL/d$`, '保持观察方向不变，把两缝逐渐靠拢，路程差应变小。'],
          [tex`投影长约为 $d\sin\theta$。`, tex`当角度很小时，$\sin\theta\approx\tan\theta=x/L$。`],
          tex`在远屏、小角度条件下，两条光路之差约为 $d\sin\theta\approx dx/L$。等式右边是长度，中央亮纹处为零。`
        ),
        choose(
          '从某一亮纹中心移到同侧相邻的下一个亮纹中心，路程差增加多少？',
          [tex`$\lambda$`, '相邻两个加强位置，路程差对应的整波长数相差 1。'],
          [tex`$\lambda/2$`, '从亮纹中心到相邻暗纹中心，才差半个波长。'],
          [tex`$2\lambda$`, '中间还会遇到另一次加强，这样就跨过两个间隔了。'],
          ['相干光在加强点的路程差是波长的整数倍。', '相邻两亮纹分别取相邻整数 k 和 k+1。'],
          tex`$d\Delta x/L=\lambda$，所以 $\Delta x=L\lambda/d$。从第 1 条到第 7 条亮纹中心只有 6 个间隔。`
        )
      ),
      guide: lesson(
        '用劈尖暗纹量垫片厚度',
        tex`两块平玻璃左端接触，右端用薄垫片隔开，夹成厚度随水平距离均匀增大的空气层。用 $600\ \mathrm{nm}$ 单色光近乎垂直照射。空气层上下表面反射的光发生干涉，接触处是暗纹。`,
        wedge,
        fill(
          '从一条暗纹到相邻暗纹，空气层厚度增加多少？',
          0.3,
          'μm',
          '在空气层里多走了一去一回。不要把空气层的厚度差当成路程差的增量。',
          ['相邻同类条纹对应的光程差变化量为一个波长。', '空气折射率取 1，往返多走的路程是厚度增量的两倍。'],
          tex`两束反射光的额外相位关系固定。相邻暗纹满足 $2\Delta h=\lambda$，因此 $\Delta h=300\ \mathrm{nm}$。`
        ),
        fill(
          '图上两条暗纹 A、B 的中心相距 30.0 mm，中间还有 9 条暗纹。接触端到垫片端相距 60.0 mm。求垫片厚度。',
          6,
          'μm',
          '两端都计入，有 11 条暗纹，共 10 个间隔。再按长度比换算到整块玻璃。',
          ['A 和 B 之间每跨一个间隔，厚度多 0.30 μm。', '全长是 AB 的两倍，且左端厚度为零。'],
          tex`A 到 B 的厚度差为 $10\times0.30=3.0\ \mathrm{\mu m}$。全长对应的厚度差为 $6.0\ \mathrm{\mu m}$。`
        ),
        fill(
          '只换垫片，暗纹间距变为原来的 80%。新垫片比原来厚多少？',
          1.5,
          'μm',
          '条纹更密，同样长度内跨过的间隔变多。题目求增加量。',
          ['波长不变，每跨一个暗纹间隔增加的厚度不变。', '全长固定，间隔数与条纹间距成反比。'],
          tex`新厚度为 $6.0/0.80=7.5\ \mathrm{\mu m}$，增加 $1.5\ \mathrm{\mu m}$。这里条纹刻画等厚位置，不能套双缝公式。`
        )
      ),
    }
  }

  // P18 · Magnetic forces and particle orbits
  {
    const current = [3, 3.75, 5]
    const angles = [0, 37, 53]
    function slide([dir, j, k]) {
      const force = (dir ? -1 : 1) * 0.2 * current[k]
      const fx = force * [1, 0.8, 0.6][j],
        down = force * [0, 0.6, 0.8][j]
      return { force, fx, down, pressure: 1 + down, net: fx - 0.6 }
    }
    function fieldDial(x, y, j) {
      const a = -90 + (Math.atan2([0, 0.6, 0.8][j], [1, 0.8, 0.6][j]) * 180) / Math.PI
      let art = o(x, y, 54, ice, edge, 1.8) + o(x, y, 50, ivory, light, 1.4)
      art += rep(24, (k) => l(...xy(x, y, 45, 15 * k), ...xy(x, y, 49, 15 * k), gray, 1.2))
      art += dash(x, y + 9, x, y - 44) + arrow(x, y, ...xy(x, y, 43, a), blue, 2.6) + dot(x, y, 3.6, ink)
      if (j) art += arc(x, y, 23, -90, a, blue, 1.6)
      return art + t(x, y + 30, angles[j] + '°', blue)
    }
    function benchArt(v, done) {
      const { fx, down, pressure } = slide(v)
      const x = 125,
        y = 116,
        k = 53
      let art =
        panel(18, y - 19, 14, 49, 'slate') + l(32, y, x, y, gray, 2.2) + panel(22, y + 11, 191, 11, 'slate')
      art += panel(x - 41, y + 24, 82, 12, 'ochre') + split(221, 20, 177)
      art += o(x, y, 11, ivory, gray, 1.3) + vec(70, y, 70 - 0.6 * k, y, 'T', 43, 87, ink)
      art += vec(x, y, x, y + k, 'mg', 100, 178, teal)
      art += arrow(x, y, x, y - k * pressure, teal, 2.3) + label(x + 19, y - k * pressure + 1, 'N', teal)
      art +=
        arrow(x, y, x + k * fx, y + k * down, brick, 2.9, 9) +
        label(x + k * fx + Math.sign(fx) * 9, y + k * down + (down > 0 ? 17 : -12), 'F', brick)
      art += dot(x, y, 5, ivory) + zMark(x, y, !!v[0], ink, 4.8)
      art += zMark(26, 31, !!v[0], ink, 8) + t(70, 36, v[0] ? '向外' : '向里')
      art += caption(291, 32, '磁场方向', blue) + fieldDial(291, 100, v[1])
      art += t(291, 185, '竖直向上为 0°', gray, 13)
      art += done ? tick(55, 173) : ''
      art += caption(117, 207, done ? '静止 · 轨道压力合格' : '侧视 · 箭头按力的大小绘制', edge)
      return plate(
        `横杆电流垂直纸面向${v[0] ? '外' : '里'}，磁场由竖直向上向右偏 ${angles[v[1]]} 度。水平向左的拉力为 0.60 牛。`,
        art,
        222
      )
    }
    function pair(_, done) {
      let art = rep(2, (j) => zMark(96 + 168 * j, 99, true, ink, 15) + t(96 + 168 * j, 23, j ? '乙' : '甲'))
      if (done) {
        art += arrow(114, 99, 165, 99, brick, 2.6) + arrow(246, 99, 195, 99, brick, 2.6)
        art += arrow(264, 81, 264, 40, blue, 2.3) + label(300, 57, 'B甲', blue)
        art += arrow(96, 117, 96, 167, blue, 2.3) + label(64, 144, 'B乙', blue)
      }
      art += caption(180, 188, '两电流均垂直纸面向外')
      return plate('两根相互平行的长直导线，截面分别为甲和乙。两电流均垂直纸面向外。', art, 208)
    }
    function direction(_, done) {
      let art =
        split(180, 16, 173) +
        rep(2, (j) => {
          const x = 90 + 180 * j,
            y = 113,
            a = j ? -30 : -90
          return (
            t(x, 25, j ? '乙 · 偏 60°' : '甲 · 竖直') +
            dash(x, 46, x, 163) +
            arrow(x, y, ...xy(x, y, 61, a), blue, 2.5) +
            (done ? arrow(x, y, ...xy(x, y, 65, a + 90), brick, 2.5) : '') +
            dot(x, y, 11, ivory) +
            zMark(x, y, false, ink, 10)
          )
        })
      art += caption(180, 194, done ? '橙箭头为安培力' : '同样的电流、同样强的磁场', gray)
      return plate('电流向里，两磁场均在纸面内，大小相等，第二个磁场相对竖直向上向右偏六十度。', art, 210)
    }
    function element(i, done) {
      if (i === 0) {
        let art = panel(38, 67, 284, 70, 'slate') + r(43, 74, 274, 56, ice)
        art += rep(6, (j) => bead(67 + j * 45, 102, 1, 9))
        art += arrow(85, 43, 259, 43, brick, 2.4) + t(274, 48, 'v', brick)
        art += brace(38, 150, 322, 'L') + label(337, 109, 'S')
        if (done) art += caption(180, 197, '载流子数 = 数密度 × 体积', teal)
        return plate('导线的有效长度为 L，截面积为 S，单位体积内有 n 个定向移动的正载流子。', art, 211)
      }
      let art = fieldPatch(31, 32, 298, 139)
      art += wire(64, 148, 64, 62) + wire(64, 62, 300, 62)
      art += arrow(64, 137, 64, 78, ink, 2.5) + arrow(100, 62, 248, 62, ink, 2.5)
      art += label(46, 157, 'A') + label(315, 67, 'B')
      if (done) art += arrow(64, 148, 300, 62, brick, 2.7, 9, '7 4')
      art += caption(180, 195, '同一匀强磁场中的折线导体')
      return plate('电流从 A 先竖直向上再水平向右到 B，均匀磁场垂直纸面向里。', art, 213)
    }
    function bracket(i, done) {
      const x = 91,
        y = 171,
        u = 227,
        v = 35
      let art = fieldPatch(62, 14, 257, 181) + wire(x, y, u, y) + wire(u, y, u, v) + wire(u, v, 193, v)
      art +=
        arrow(110, y, 190, y, ink, 2.8) + arrow(u, 149, u, 62, ink, 2.8) + arrow(222, v, 196, v, ink, 2.8)
      art += label(75, 180, 'A') + label(175, 37, 'D') + label(271, 107, '40 cm') + label(242, 24, '10 cm')
      art += brace(x, 194, u, '40 cm')
      if (i || done) art += arrow(x, y, 193, v, brick, 2.4, 9, '5 4')
      if ((i === 0 && done) || i) art += label(136, 87, '50 cm', brick)
      if (i > 0 && done) {
        const x0 = 142,
          y0 = 103
        art += arrow(x0, y0, x0 - 64, y0 - 48, teal, 2.6)
        if (i === 1) art += label(54, 39, '1.0 N', teal)
        if (i === 2)
          art +=
            dash(x0 - 64, y0 - 48, x0 - 64, y0, teal) +
            dash(x0 - 64, y0, x0, y0, teal) +
            label(45, 85, '0.6 N', teal)
      }
      return plate('折线电流从 A 向右四十厘米、向上四十厘米、再向左十厘米到 D。磁场垂直纸面向里。', art, 223)
    }
    islandMissions['P18-1'] = {
      title: '磁轨吊架',
      crew: 'belt',
      brief: '平衡拉索，还要让轨道压力落在标定区间。',
      intro: '水平转运轨的制动横杆用电磁力抵住拉索。仅让它停下还不够，轮下的压力也要合适，才不会磨坏轨面。',
      observe: lesson(
        '两条线能隔空吸引吗',
        '甲、乙为平行长直导线，圆点表示从纸面向外的电流。忽略其他场。先看甲在乙处的磁场。',
        pair,
        choose(
          '若两根导线都能自由移动，刚通电时会有什么趋势？',
          ['互相靠近', '甲在乙处产生向上的磁场，乙中的电流向外，所受安培力指向左边的甲。'],
          ['互相远离', '乙所在位置在甲的右侧。右手大拇指向外，四指在圆的右侧朝上。再用左手定则判断力。'],
          ['都不受力', '两电流相互平行，但一根导线处的电流与另一根导线产生的磁场相互垂直。'],
          [
            '用右手螺旋定则判断甲周围的磁场，注意乙在甲右侧。',
            '在乙处用左手定则。磁场向上，电流从纸面向外。',
          ],
          '同向平行电流相吸，反向平行电流相斥。两个力作用于不同的导线，不能拿来抵消同一根导线受到的力。'
        )
      ),
      operate: bench(
        '调出压力合格的静止状态',
        tex`侧视水平光滑轨道。横杆长 $0.40\ \mathrm m$，重 $1.00\ \mathrm N$，拉索水平向左拉 $0.60\ \mathrm N$。匀强磁场 $0.50\ \mathrm T$ 在纸面内，横杆垂直纸面。F 为安培力，N 为支持力，T 沿拉索平移画出。`,
        {
          goal: tex`横杆保持静止，轨道所受压力在 $1.40\sim1.50\ \mathrm N$。取 $\sin37^\circ=0.60$、$\cos37^\circ=0.80$。`,
          controls: [
            control('横杆电流', ['向里', '向外'], 1),
            control('磁场从竖直向上往右偏', ['0°', '37°', '53°']),
            control('电流大小', ['3 A', '3.75 A', '5 A']),
          ],
          picture: benchArt,
          meters: (v) => [
            ['安培力大小', `${rounded(Math.abs(slide(v).force))} N`],
            ['轨道所受压力', `${rounded(slide(v).pressure)} N`],
          ],
          check: (v) => {
            const { fx, net, pressure } = slide(v)
            if (fx < 0) return '安培力也往左，和拉索一起拉动横杆。试着反转电流。'
            if (Math.abs(net) > 0.0001)
              return net > 0
                ? '安培力向右的分量超过拉力。改变方向或减小电流，留意哪个操作还会改变压力。'
                : '安培力向右的分量不足。磁场偏转后，安培力也偏离了水平。'
            return pressure < 1.4
              ? '已经水平平衡，但向下压得太轻。让安培力再多承担一点竖直作用。'
              : pressure > 1.5
                ? '水平平衡，压力却过大。让安培力偏离水平的角度小一些，再匹配电流。'
                : true
          },
          hints: [
            '先找到让安培力向右的电流方向。',
            '电流始终与磁场垂直。磁场向右偏多少，安培力就从水平向右往下偏多少。',
            tex`记偏角为 $\alpha$，需 $BIL\cos\alpha=0.60\ \mathrm N$。压力等于重力加上 $BIL\sin\alpha$。`,
          ],
          pass: '电流向里，磁场右偏 37°，电流 3.75 A。安培力为 0.75 N，向右分量 0.60 N 刚好抵住拉索，向下分量使压力升至 1.45 N。',
          submit: '松开定位销',
        }
      ),
      discover: lesson(
        '磁场倾斜后力一定变小吗',
        '电流一直向里，磁场一直在纸面内。只把磁场方向从竖直向上改为向右偏 60°。',
        direction,
        choose(
          '安培力大小和向右分量怎样改变？',
          ['大小不变，向右分量减半', '导线与磁场始终垂直，安培力只转了方向，向右投影变为原来的一半。'],
          ['大小减半，向右分量也减半', '60° 是磁场在纸面内转过的角，电流与磁场的夹角始终是 90°。'],
          ['大小和向右分量都不变', '总力大小不变，方向跟着磁场转动，水平投影会改变。'],
          ['先找电流方向与磁场方向的夹角。', '安培力始终与 B 垂直。磁场转过 60°，力也转过 60°。'],
          tex`$F=BIL\sin\theta$ 中 $\theta$ 是电流与磁场的夹角。这里 $\theta=90^\circ$。把力沿水平分解时要另用 $\cos60^\circ$。`
        )
      ),
      derive: lesson(
        '从一粒电荷到一段导线',
        tex`先用理想正载流子说明。数密度为 $n$，每个带电量 $q$，定向速度大小 $v$，单个受磁场力 $qvB\sin\theta$。`,
        element,
        choose(
          '长 L、横截面积 S 的这段导线含多少个载流子？',
          [tex`$nSL$`, '数密度单位为每立方米，乘这一段导线的体积。'],
          [tex`$nSv$`, '这是每秒通过横截面的载流子数，尚未给出整段导线的粒子数。'],
          [tex`$nL/S$`, '同长度和密度下，截面积越大，容纳的粒子越多。'],
          ['导线可以看作长为 L 的柱体。', '先求体积，再乘单位体积内的粒子数。'],
          tex`各载流子所受磁场力相加，得 $nSLqvB\sin\theta$。代入 $I=nqSv$ 得 $F=BIL\sin\theta$。若载流子为电子，电性和定向速度都反向。`
        ),
        choose(
          '在同一匀强磁场里，电流沿图示折线从 A 流向 B。求合安培力时可以怎样等效？',
          [
            '用从 A 指向 B 的有向线段',
            '各小段的电流相等，磁场相同。各段方向矢量首尾相接，和就是从起点到终点的位移。',
          ],
          ['把两段的长度相加，方向取第一段', '两段受到的力不平行，不能把大小直接相加。'],
          ['只保留较长的一段', '较短的一段也与磁场垂直，会贡献独立的力。'],
          [
            '这里磁场垂直纸面，每段力都可由该段电流方向转过 90° 得到。',
            '把各段矢量先首尾相加，再一起转 90°，结果相同。',
          ],
          '等效直段法要求所考虑各段处于同一匀强磁场。它给出合力，不能直接据此猜合力作用点或力矩。'
        )
      ),
      guide: lesson(
        '折线支架上的测力计',
        tex`电流 $5.0\ \mathrm A$ 从 A 流向 D。图示折线导体处于垂直纸面向里的 $0.40\ \mathrm T$ 匀强磁场。导体与支架总重 $1.50\ \mathrm N$，其余通电部分不受磁场力。`,
        bracket,
        fill(
          '用直线段代替图中三段，等效长度是多少？',
          50,
          'cm',
          '最后一段向左，先算起点到终点的水平位移。',
          ['右移 40 cm 后左移 10 cm。', '水平和竖直位移互相垂直，用勾股定理。'],
          tex`水平净移 $30\ \mathrm{cm}$，竖直上移 $40\ \mathrm{cm}$。AD 的长度为 $50\ \mathrm{cm}$。`
        ),
        fill(
          '导体所受合安培力大小是多少？',
          1,
          'N',
          'AD 在纸面内，与磁场垂直。计算前把厘米换成米。',
          ['等效方向从左下的 A 指向右上的 D。', tex`$F=BIL$，$L=0.50\ \mathrm m$。`],
          tex`$F=0.40\times5.0\times0.50\ \mathrm N=1.0\ \mathrm N$，方向垂直 AD 并指向左上方。`
        ),
        fill(
          '竖直弹簧测力计向上拉住支架，另有装置只承受水平力并限制转动。支架静止时，测力计示数是多少？',
          0.9,
          'N',
          '磁场力只用竖直分量参与这一步平衡。电流向右的那一段受力向上。',
          ['竖直安培力来自水平的等效电流段。', '用水平净移 0.30 m 代入 BIL，得到向上的分力。'],
          tex`磁场力向上的分量为 $0.40\times5.0\times0.30=0.60\ \mathrm N$，测力计示数为 $1.50-0.60=0.90\ \mathrm N$。`
        )
      ),
    }
  }

  {
    const speeds = [1.2, 1.6, 2],
      strengths = [0.4, 0.5, 0.8]
    // Units in the ray tracer: centimetres, 10^6 m/s and nanoseconds.
    // The source sits at the midpoint of a 24 cm square's left side.
    function square([dir, j, k]) {
      const v = speeds[k],
        B = strengths[j],
        radius = (10 * v) / B,
        sgn = dir ? -1 : 1
      const wall = radius + 1e-8 >= 30
      const turn = wall ? Math.asin(24 / radius) : Math.acos(1 - 12 / radius)
      const x = radius * Math.sin(turn),
        y = sgn * radius * (1 - Math.cos(turn))
      return { radius, x, y, turn, sgn, wall, time: (100 * turn) / B }
    }
    function chamber(v, done) {
      const { x, y, turn, sgn, radius, time } = square(v)
      const x0 = 65,
        y0 = 123,
        k = 6.75,
        side = 24 * k,
        exit = x0 + side,
        h = side / 2
      const point = (t) => [x0 + k * radius * Math.sin(t), y0 - k * sgn * radius * (1 - Math.cos(t))]
      let art = fieldPatch(x0, y0 - h, side, side, v[0] === 1, 27, 27)
      art += p(`M${x0} ${y0 - h}h${side}v${side}h-${side}Z`, edge, 1.7)
      art +=
        dim(x0, 17, exit, 17) + label(x0 + side / 2, 22, '24 cm', gray) + dash(x0, y0, exit + 9, y0, gray)
      art += sourceHead(46, y0, brick) + arrow(44, y0, x0, y0, brick, 2.4) + bead(x0, y0, 1, 7)
      art += label(30, 97, '入射', brick)
      art +=
        curve(point, 0, turn, brick, 2.7) +
        rep(Math.floor((time - 0.1) / 25), (j) => dot(...point((turn * (j + 1) * 25) / time), 3.3, ink))
      const [u, w] = point(turn)
      art += panel(exit - 2, y0 - 8 * k - 6, 9, 12, done ? 'jade' : 'ochre') + dot(u, w, 4.4, brick)
      art += arrow(u, w, u + 18 * Math.cos(turn), w - 18 * sgn * Math.sin(turn), brick, 2.2, 7)
      art += t(292, y0 - 8 * k + 5, '目标 +8 cm', teal)
      art += t(285, y0 + 5, '0 cm', gray) + t(285, 207, '−12 cm', gray)
      if (done) art += tick(291, 98)
      art += t(145, 242, '黑点每隔 25 ns 记录一次', gray, 13)
      return plate(
        `正粒子从左边中点向右入射。磁场向${v[0] ? '外' : '里'}。首次离场点在入口右方 ${rounded(x)} 厘米，竖直坐标 ${signed(y)} 厘米。`,
        art,
        254
      )
    }
    function reverse(_, done) {
      let art = rep(2, (j) => {
        const x = 28 + 180 * j
        let row =
          fieldPatch(x, 40, 124, 134, !!j) +
          bead(x, 139, j ? -1 : 1, 10) +
          arrow(x + 12, 139, x + 57, 139, ink, 2.6) +
          caption(x + 61, 25, j ? '负电荷 · B 向外' : '正电荷 · B 向里')
        if (done) row += arrow(x, 127, x, 77, brick, 2.4) + label(x + 17, 92, 'F', brick)
        return row
      })
      return plate('两粒子速度都水平向右。左边正粒子进入向里的磁场，右边负粒子进入向外的磁场。', art, 194)
    }
    function equal(_, done) {
      let art = rep(2, (j) => {
        const x = 20 + 180 * j,
          rad = 88
        return (
          fieldPatch(x, 42, 142, 129, false, 31, 31) +
          arc(x, 52, rad, 90, 0, j ? teal : blue, 2.7) +
          arrow(x, 140, x + 28 * (j + 1), 140, ink, 2.2) +
          caption(x + 71, 25, j ? '速度、B 都加倍' : '原来的速度和 B') +
          (done
            ? rep(j ? 3 : 7, (k) => dot(...xy(x, 52, rad, 90 - (k + 1) * (j ? 22.5 : 11.25)), 3.2, brick))
            : '')
        )
      })
      if (done) art += t(180, 197, '等时间间隔打点', gray)
      return plate('同一种粒子，速度与磁感应强度都加倍，仍走同一段四分之一圆弧。', art, 213)
    }
    function orbit(i, done) {
      const cx = 164,
        cy = 104,
        rad = 74
      let art = fieldPatch(42, 10, 249, 192) + o(cx, cy, rad, 'none', gray, 1.3) + dot(cx, cy, 4, ink)
      if (!i) {
        art +=
          bead(cx, cy + rad, 1, 9) +
          vec(cx + 11, cy + rad, cx + 94, cy + rad, 'v', cx + 62, cy + rad - 13, ink)
        art += dash(cx, cy + rad - 10, cx, cy, gray) + label(cx - 14, cy + 35, 'r')
        if (done)
          art += arrow(cx, cy + rad - 11, cx, cy + 17, brick, 2.5) + label(cx + 37, cy + 42, 'qvB', brick)
      } else {
        art +=
          arcArrow(cx, cy, rad, 90, -45, brick, 3) +
          l(cx, cy, cx, cy + rad, teal, 1.8) +
          l(cx, cy, ...xy(cx, cy, rad, -45), teal, 1.8)
        if (done) art += arc(cx, cy, 29, 90, -45, brick, 1.8) + label(cx + 43, cy + 20, 'θ', brick)
        else art += label(126, 84, '一整圈', gray)
      }
      return plate(
        i ? '在完整圆轨道中标出一段弧。' : '正粒子速度与半径垂直，在匀强磁场中做匀速圆周运动。',
        art,
        213
      )
    }
    function longArc(i, done) {
      // v enters 30° below +x. The centre lies to the right of x=0,
      // so the allowed orbit is the *major* arc, not the smaller 120° arc.
      const x = 118,
        cy = 109,
        a = 74,
        cx = x + a / 2,
        dy = (a * Math.sqrt(3)) / 2,
        y = cy + dy
      let art = fieldPatch(x, 10, 215, 198) + l(x, 10, x, 209, blue, 1.9)
      art +=
        dot(x, y, 4, ink) +
        dot(x, cy - dy, 4, ink) +
        label(x - 15, y + 19, 'A') +
        label(x - 15, cy - dy + 5, 'D')
      art += dim(30, cy - dy, 30, y) + label(49, 109, '12√3 cm')
      art += dash(x - 67, y, x + 77, y, gray) + arrow(...xy(x, y, 66, 210), x, y, brick, 2.6)
      art += arc(x, y, 29, 180, 210, brick) + label(x - 47, y - 7, '30°', brick)
      if (i || done) {
        art +=
          dash(x, y, cx, cy, teal) +
          dash(x, cy - dy, cx, cy, teal) +
          dot(cx, cy, 3.5, ink) +
          label(cx + 15, cy + 5, 'O')
        art += arc(cx, cy, a, 120, 240, gray, 1.6, '5 4')
        if (i === 0) art += label(246, 114, 'r = 12 cm', teal)
      }
      if ((i === 1 && done) || i === 2) {
        art +=
          arcArrow(cx, cy, a, 120, -120, brick, 2.7) +
          arrow(x, cy - dy, ...xy(x, cy - dy, 44, 150), brick, 2.5)
        art += label(275, 102, '240°', brick)
      }
      if (i === 2 && done) art += label(278, 148, '419 ns', teal)
      return plate(
        '仅 x 正半平面有向里的匀强磁场。粒子在 A 沿水平向右偏下三十度射入，从同一竖直边界上方的 D 点离开。',
        art,
        221
      )
    }
    islandMissions['P18-2'] = {
      title: '弧轨快门',
      crew: 'flight',
      brief: '把正粒子送进探测孔，赶在快门关闭前到达。',
      intro: '山腹实验室修复了方形偏转室，出口的快门只能短暂开启。两条轨迹即使完全重合，到达时间也可能不同。',
      observe: lesson(
        '同时反转两项',
        '两个粒子以相同速度沿水平方向向右入射。电荷量大小相同，正负相反，磁场方向也相反。只考虑洛伦兹力。',
        reverse,
        choose(
          '左边正粒子刚入场时向上偏。右边负粒子刚入场时向哪边偏？',
          ['向上', '把磁场反向一次，把电性再反向一次，两次反向抵消。'],
          ['向下', '只改变电性确实会反向，但这里磁场也同时反向了。'],
          ['沿原方向直行', '两个磁场分别作用在不同粒子上，不能拿来互相抵消。'],
          ['先想象只反转磁场。', '在新的磁场里，把正电荷换成负电荷，再翻转一次受力方向。'],
          '对负电荷，用与其速度相反的方向作为电流方向应用左手定则。电性和磁场同时反转，初始受力方向不变。'
        )
      ),
      operate: bench(
        '把落点和时间同时调准',
        tex`正粒子从正方形左边中点水平向右入射，边长 $24\ \mathrm{cm}$，向上为正。比荷 $1.0\times10^7\ \mathrm{C/kg}$。区内只有匀强磁场，区外无场，以第一次穿出边界为准。`,
        {
          goal: '穿过右边界上方 +8.0 cm 的孔，且在场时间不超过 140 ns。',
          controls: [
            control('磁场方向', ['向里', '向外'], 1),
            control('磁感应强度', ['0.40 T', '0.50 T', '0.80 T']),
            control(tex`入射速率（$10^6\ \mathrm{m/s}$）`, ['1.2', '1.6', '2.0']),
          ],
          picture: chamber,
          meters: (v) => {
            const q = square(v)
            return [
              ['轨道半径', `${rounded(q.radius)} cm`],
              ['在场时间', `${rounded(q.time, 1)} ns`],
            ]
          },
          check: (v) => {
            const q = square(v)
            if (q.sgn < 0) return '入射时受力向下，目标却在上方。先改能改变偏转方向的设置。'
            if (!q.wall) return '先穿过了上边界，曲率过大。增大半径，才能接近右边界。'
            if (Math.abs(q.y - 8) > 0.001)
              return q.y > 8
                ? '出口高于探测孔。让轨迹弯得缓一些，增大速率或减弱磁场。'
                : '出口低于探测孔。让轨道半径小一点，看看出口怎样移动。'
            return q.time > 140
              ? '轨迹已对准，快门却先关了。保持速率与磁感应强度的比值不变，一起增大二者。'
              : true
          },
          hints: [
            '正粒子向右入射，要使圆心在入口上方，初始受力必须向上。',
            tex`若半径以 cm 为单位，目标和圆心的距离满足 $24^2+(r-8)^2=r^2$。`,
            tex`$r=mv/(qB)$。同一条圆弧上速度越大，用时越短。`,
          ],
          pass: '向里的 0.50 T 磁场配合 200 万米每秒的入射速率，半径为 40 cm。转过约 36.87°，用时约 129 ns，快门还开着。',
          submit: '开启快门',
        }
      ),
      discover: lesson(
        '轨道重合，打点也重合吗',
        '同一种正粒子垂直磁场入射。在第二次实验中，同时把入射速率和磁感应强度增为两倍。两次都截取四分之一圆弧。',
        equal,
        choose(
          '第二次走完图中圆弧所用的时间怎样变化？',
          ['减半', '弧长没变，速率加倍。也可以从周期与磁感应强度成反比来判断。'],
          ['不变', '轨迹能重合只说明经过的路径相同，沿途速度未必相同。'],
          ['加倍', '用时是弧长除以速率。弧长不变时，速率越大，用时越短。'],
          ['先比较半径中的速率与磁感应强度的比值。', '两次圆心角也相同，再利用弧长除以速率。'],
          '等时间间隔记录位置，第二次相邻两点之间的弧长加倍。几何轨迹不带时间信息，要另看运动快慢。'
        )
      ),
      derive: lesson(
        '磁场怎样把直线弯成圆',
        '速度始终与匀强磁场垂直，只受洛伦兹力。力和速度垂直，力不做功，速率不变。',
        orbit,
        choose(
          '用哪个方程确定轨道半径？',
          [tex`$|q|vB=mv^2/r$`, '磁场力始终指向圆心，提供所需向心力。'],
          [tex`$|q|vB=mv^2/(2r)$`, '动能中有二分之一，向心加速度是速率平方除以半径。'],
          [tex`$|q|vB=0$`, '磁场力不做功，仍能让速度方向发生变化。'],
          ['等速转弯需要指向圆心的加速度。', tex`$a=v^2/r$，用牛顿第二定律。`],
          tex`约去非零的 $v$，得 $r=mv/(|q|B)$。再用 $T=2\pi r/v$，得到 $T=2\pi m/(|q|B)$。`
        ),
        choose(
          tex`实际转过的圆心角为 $\theta$ 弧度，运动时间占周期的哪一部分？`,
          [tex`$\theta/(2\pi)$`, '匀速圆周运动的圆心角与用时成正比。'],
          [tex`$\sin\theta$`, '用正弦不能区分许多大小不同的圆心角，半圆时甚至会得到零。'],
          [tex`$\theta/360$`, '这里给的是弧度。一整圈为 2π 弧度，写成角度才是 360°。'],
          ['等时间扫过相等的圆心角。', '把实际转过的弧度除以完整一圈的弧度。'],
          tex`$t=\theta T/(2\pi)=\theta m/(|q|B)$。先沿运动方向找到第一次离场的位置，必要时取大于半圆的弧。`
        )
      ),
      guide: lesson(
        '同一条弦有两条弧',
        tex`正粒子从 A 沿水平向右偏下 $30^\circ$ 进入右半平面，从同一边界的 D 点离开。磁场垂直纸面向里，$B=0.50\ \mathrm T$，比荷 $2.0\times10^7\ \mathrm{C/kg}$，忽略其他力。`,
        longArc,
        fill(
          tex`A、D 间距为 $12\sqrt3\ \mathrm{cm}$。求轨道半径。`,
          12,
          'cm',
          '圆心在入射速度的法线上。AD 是一条弦，未必是直径。',
          [
            '过 A 作与速度垂直、指向右上的射线，再作 AD 的垂直平分线。',
            tex`半径与向上的边界夹角为 $30^\circ$。半弦长等于 $r\cos30^\circ$。`,
          ],
          tex`圆心 O 在边界右侧。$AD=2r\cos30^\circ=\sqrt3r$，故半径为 $12\ \mathrm{cm}$。`
        ),
        fill(
          '从 A 到 D，粒子在磁场中实际扫过多少度？',
          240,
          '°',
          '较短的圆弧在边界左侧，那里没有磁场。',
          ['从 A 的速度方向出发，沿轨迹向右下方走。', '弦 AD 对应的较小圆心角是 120°。先判断能走哪一段弧。'],
          '粒子从 A 进入右侧磁场，必须在右边绕过圆心才到 D。实际走的是大弧，转过 360° 减 120°，共 240°。'
        ),
        fill(
          tex`取 $\pi=3.14$，在场时间是多少？四舍五入到整数纳秒。`,
          419,
          'ns',
          '实际弧长占周长的三分之二。换算单位时注意纳秒的指数。',
          [tex`先用 $T=2\pi/[(q/m)B]$ 算周期。`, tex`$1\ \mathrm s=10^9\ \mathrm{ns}$，最后再取整。`],
          tex`周期 $628\ \mathrm{ns}$。取其中的 $2/3$，得到 $418.67\ \mathrm{ns}$，约 $419\ \mathrm{ns}$。`,
          0
        )
      ),
    }
  }

  {
    const electric = [4, 6, 8],
      analysis = [0.25, 0.3, 0.5]
    const selector = ([a]) => 6 - electric[a]
    const diameter = ([a, d, k]) => ((d ? -1 : 1) * 6) / analysis[k]
    function analyzer(v, done) {
      const [a, d, j] = v,
        x = 222,
        y = 121,
        ready = selector(v) === 0,
        k = 4
      const D = diameter(v),
        r0 = (Math.abs(D) * k) / 2,
        s = Math.sign(D)
      let art = caption(101, 24, '选速器') + caption(279, 18, '分析区')
      art += fieldPatch(36, 58, 139, 126) + conductor(36, 43, 139, 1) + conductor(36, 185, 139, -1)
      art += fieldPatch(x, 22, 123, 198, !!d, [36, 29, 22][j], [40, 32, 26][j])
      art += panel(x - 8, 23, 9, y - 30, 'slate') + panel(x - 8, y + 7, 9, 220 - y - 7, 'slate')
      art +=
        panel(x - 13, y + 80 - 6, 15, 12, done ? 'jade' : 'ochre') + label(165, y + 100, '下方 20 cm', brick)
      art += arrow(7, y, 45, y, ink, 2.4)
      if (ready)
        art +=
          l(43, y, x, y, teal, 2.3) +
          arrow(158, y, 204, y, teal, 2.3) +
          arcArrow(x, y - s * r0, r0, 90 * s, -90 * s, teal, 2.6) +
          dot(x, y - 2 * s * r0, 4.6, teal)
      else art += panel(185, y - 15, 8, 30, 'clay')
      art +=
        bead(95, y, 1, 8) +
        arrow(95, y - 10, 95, y - 40, blue, 2.4) +
        arrow(95, y + 10, 95, y + 10 + 5 * electric[a], brick, 2.4)
      art += label(126, y - 35, '磁', blue) + label(126, y + 42, '电', brick)
      art +=
        t(275, 239, '右侧无电场', gray, 13) + t(67, 224, ready ? '闸已开' : '闸已闭', ready ? teal : brick)
      return plate(
        `选速器内电场向下、磁场向里，正离子向右入射。两支竖直箭头画入口受力。${ready ? '闸门开启，分析区内半圆直径 ' + rounded(Math.abs(D)) + ' 厘米，偏向' + (d ? '下' : '上') + '。' : '方向不平衡，闸门关闭。'}`,
        art,
        251
      )
    }
    function forces(_, done) {
      const x = 153,
        y = 103
      let art = fieldPatch(43, 46, 274, 114) + conductor(43, 32, 274, 1) + conductor(43, 161, 274, -1)
      art += bead(x, y, 1, 12) + arrow(x + 15, y, x + 110, y, ink, 2.3) + label(x + 74, y - 12, 'v', ink)
      if (done)
        art +=
          arrow(x, y - 13, x, y - 53, blue, 2.4) +
          arrow(x, y + 13, x, y + 39, brick, 2.4) +
          label(x - 40, 67, '磁', blue) +
          label(x - 40, 144, '电', brick)
      art += caption(180, 197, '保持两场不变 · 增大入射速率', gray)
      return plate('正粒子向右入射。上板为正，下板为负。磁场垂直纸面向里。', art, 211)
    }
    function splitIon(_, done) {
      let art =
        fieldPatch(107, 14, 207, 182) +
        panel(97, 16, 10, 152, 'slate') +
        l(32, 177, 107, 177, teal, 2.5) +
        arrow(32, 177, 101, 177, teal, 2.5)
      art += t(62, 147, '同速')
      art += arcArrow(107, 137, 40, 90, -90, brick, 2.8) + arcArrow(107, 97, 80, 90, -90, blue, 2.8)
      art += label(65, 28, done ? '较重' : '乙', blue) + label(65, 102, done ? '较轻' : '甲', brick)
      return plate('两个同速的一价正离子进入同一分析磁场，都转过半周。乙的落点离入口更远。', art, 211)
    }
    function sequence(i, done) {
      if (i === 0)
        return plate(
          '带电粒子在选速器里沿直线通过，磁场力与电场力反向。',
          fieldPatch(29, 35, 302, 129) +
            conductor(29, 21, 302, 1) +
            conductor(29, 165, 302, -1) +
            arrow(24, 99, 338, 99, ink, 2.4) +
            bead(162, 99, 1, 9) +
            arrow(162, 88, 162, 48, blue, 2.6) +
            arrow(162, 110, 162, 150, brick, 2.6) +
            label(205, 62, 'qvB₁', blue) +
            label(205, 141, 'qE', brick) +
            (done ? caption(180, 204, '两力相等，约去电荷量', teal) : ''),
          218
        )
      if (i === 1)
        return plate(
          '入射点和落点都在磁场左边界，离子走过半圆。',
          fieldPatch(120, 12, 190, 187) +
            arcArrow(120, 106, 79, 90, -90, teal, 2.5) +
            arrow(35, 185, 120, 185, ink) +
            arrow(120, 27, 35, 27, ink) +
            dim(73, 27, 73, 185) +
            label(73, 109, 'D') +
            (done
              ? dot(120, 106, 4, ink) +
                l(120, 106, 199, 106, brick) +
                label(160, 98, 'r', brick) +
                caption(253, 148, 'D = 2r', teal)
              : ''),
          212
        )
      let art =
        fieldPatch(60, 10, 240, 191) +
        arc(172, 107, 86, 90, 270, ink, 2.4) +
        l(172, 21, 172, 193, ink, 2.4) +
        arc(188, 107, 86, -90, 90, ink, 2.4) +
        l(188, 21, 188, 193, ink, 2.4)
      art +=
        arcArrow(188, 138, 31, 90, -90, teal, 2.5) +
        arrow(172, 169, 188, 169, brick, 2.4) +
        arrow(188, 107, 172, 107, brick, 2.4)
      if (done) art += arcArrow(172, 147, 40, -90, -270, teal, 2.5) + label(130, 72, '半周换向', brick)
      art += t(180, 219, '狭缝内加速，盒内转弯', gray)
      return plate('回旋加速器示意。狭缝电场在两次相邻过缝之间换向，粒子在每个 D 形盒内各走半圈。', art, 232)
    }
    function compare(i, done) {
      const b = i === 2 && done ? Math.sqrt(1.5) : 1.5
      let art = fieldPatch(94, 9, 207, 198) + arrow(20, 188, 94, 188, ink, 2.4)
      art += arcArrow(94, 134, 54, 90, -90, brick, 2.5)
      if (i === 2) art += arc(94, 107, 81, 90, -90, gray, 1.6, '4 4')
      if (i !== 2 || done) art += arcArrow(94, 188 - 54 * b, 54 * b, 90, -90, blue, 2.5)
      art += label(56, 86, '甲 +e', brick) + label(56, 32, '乙 +2e', blue)
      art += label(232, 161, '甲 12 cm', brick)
      if (i < 2) art += label(232, 55, '乙 18 cm', blue)
      if (i === 2) art += label(231, 64, done ? '乙约 14.7 cm' : '乙待测', blue)
      if (done) art += label(231, 110, ['半径比 1.5', '质量比 3', '半径比 √1.5'][i], teal)
      return plate(
        i === 2
          ? '改用同一加速电压，甲的直径依旧是十二厘米，虚线表示乙原来的轨迹。'
          : '甲、乙两种离子弯向同侧。甲带一个正元电荷，半圆直径十二厘米。乙带两个正元电荷，半圆直径十八厘米。',
        art,
        222
      )
    }
    islandMissions['P18-3'] = {
      title: '分束质谱台',
      crew: 'tower',
      brief: '让离子先直穿选速器，再进入下方接收槽。',
      intro:
        '港区矿样的离子束要分两程走。第一段筛选速率，第二段把离子引到对应收集槽。前段的电场和后段的磁场要分开调。',
      observe: lesson(
        '哪一种力会随着速度变大',
        '正离子原先刚好沿直线通过选速器。保持场不变，只把入射速率调高。重力忽略。',
        forces,
        choose(
          '提速后，正离子刚入场时向哪里偏？',
          ['向上', '电场力向下且大小不变。磁场力向上，随入射速率增大而增大。'],
          ['向下', '上正下负，电场力确实向下。还要和提速后的磁场力比较大小。'],
          ['不偏', '原来两力相等。改变速度只影响其中一个力。'],
          ['先按极板正负确定电场力方向。', tex`对比 $qE$ 与 $qvB$，只改速率。`],
          '在选速器入口，偏转趋势可由两力之差判断。速度已经偏转后，两力方向的关系也会改变，不能一直套用入口的差值。'
        )
      ),
      operate: bench(
        '两区分别校准',
        tex`正离子比荷 $1.0\times10^7\ \mathrm{C/kg}$，水平向右以 $3.0\times10^5\ \mathrm{m/s}$ 入射。选速器磁场 $0.20\ \mathrm{T}$ 向里，电场向下。图示入口受力，只有平衡时开闸。分析区只有磁场。忽略重力。`,
        {
          goal: '让离子不偏转地穿过选速器，在分析区转过半周，打到入口正下方 20 cm 处。',
          controls: [
            control(tex`选速电场（$10^4\ \mathrm{V/m}$）`, ['4.0', '6.0', '8.0']),
            control('分析区磁场方向', ['向里', '向外']),
            control('分析区磁感应强度', ['0.25 T', '0.30 T', '0.50 T']),
          ],
          picture: analyzer,
          meters: (v) => [
            ['入口合力', selector(v) > 0 ? '向上' : selector(v) < 0 ? '向下' : '为零'],
            ['分析区半径', selector(v) ? '未开闸' : rounded(Math.abs(diameter(v)) / 2) + ' cm'],
          ],
          check: (v) => {
            if (selector(v))
              return selector(v) > 0
                ? '入口磁场力占优，离子会往上偏。先加强向下的电场。'
                : '入口电场力占优，离子会往下偏。磁场强度要看选速器那块磁铁。'
            if (v[1] === 0) return '选速已通过，离子却向上转。保持选速区不变，只反转分析区的磁场。'
            return Math.abs(diameter(v) + 20) < 0.001
              ? true
              : diameter(v) < -20
                ? '离子落在槽口下方。要缩小半径，应怎样改变分析区的磁感应强度？'
                : '离子提前打在入口附近。20 cm 是直径，需要把半径调大。'
          },
          hints: [
            '先只看左区。正离子能直穿时，两力平衡。',
            tex`左区用 $E=vB_1$。右区要向下转，由左手定则选择磁场方向。`,
            tex`右区半径应为 $0.10\ \mathrm m$，再用 $B_2=v/[(q/m)r]$。`,
          ],
          pass: tex`左区 $E=6.0\times10^4\ \mathrm{V/m}$ 时离子直穿。右区磁场向外且为 $0.30\ \mathrm T$，半径为 10 cm，落点正对接收槽。`,
          submit: '接收离子束',
        }
      ),
      discover: lesson(
        '直穿能保证同一种离子吗',
        '两种一价正离子从同一理想选速器无偏转通过，又从同一点垂直进入同一分析磁场。比较它们的半圆直径。',
        splitIon,
        choose(
          '图中乙落得更远。若两种离子带电量相等，能得出什么？',
          ['速度相同，乙的质量更大', '选速器保证通过速度相同。电荷量相等，半径较大的离子质量较大。'],
          ['质量相同，乙的速度更大', '两种离子都直穿同一选速器，进入分析区的速率应相同。'],
          ['乙的质量更小', '同速且带电量相等时，质量更大才更难改变运动方向。'],
          ['先确定哪一段把速度固定了。', tex`再看 $r=mv/(|q|B_2)$ 中，还能改变的量。`],
          '只用速度选择器不能按质量分离离子。接上分析磁场后，落点区分的是质量与电荷量绝对值之比。'
        )
      ),
      derive: lesson(
        '把直行、转弯和过缝分开',
        '三种装置中都忽略重力，磁场均与运动平面垂直。速度选择器还要求入射速度垂直电场。',
        sequence,
        choose(
          '哪一个速率能让粒子在选速器中沿原方向匀速通过？',
          [tex`$E/B_1$`, '两个力等大反向，电荷量在等式中约去。'],
          [tex`$B_1/E$`, '从电场力等于磁场力出发，速度乘在磁感应强度一侧。'],
          [tex`$E/B_2$`, 'B₂ 是另一片磁场，粒子还没有到那里。'],
          ['电场力和磁场力大小相等，方向相反。', tex`写出 $|q|E=|q|vB_1$。`],
          '两力平衡对正负电荷都成立。它们的电性相反时，两种力会同步反向。'
        ),
        choose(
          tex`分析区转过半周后，落点距入口 $D$，比荷大小怎样求？`,
          [tex`$2v/(DB_2)$`, '入口和落点的距离是半圆直径。'],
          [tex`$v/(DB_2)$`, '该式把整个直径当成半径。'],
          [tex`$2v/(DB_1)$`, '在分析区只有第二个磁场起作用。'],
          [tex`先写出 $r=D/2$。`, tex`把 $|q|vB_2=mv^2/r$ 改写成比荷形式。`],
          tex`$|q|/m=2E/(DB_1B_2)$。一个磁场用于选速，另一个用于分析。`
        ),
        choose(
          '回旋加速器中的粒子越来越快。在非相对论条件下，狭缝电场为什么仍可按固定间隔反向？',
          ['盒内半周用时不随速率改变', '速率和半径同步增大，半周弧长也同步增大。'],
          ['盒内磁场每半周反向一次', '盒内磁场恒定，换向的是狭缝里的电场。'],
          ['粒子加速但轨道半径不变', '相同粒子在同一磁场内，半径与速率成正比。'],
          ['忽略过缝时间，前后两次过缝相隔半个周期。', tex`用 $\pi r/v$，再代入半径公式。`],
          tex`相邻两次过缝相隔 $\pi m/(|q|B)$。基频为 $|q|B/(2\pi m)$。给定盒半径 $R$，最大速率由 $|q|BR/m$ 决定。`
        )
      ),
      guide: lesson(
        '更换加速方式，预测新落点',
        tex`甲带 $+e$，乙带 $+2e$，都通过同一理想选速器，再进入同一分析磁场走半圆。两个落点离入口分别为 $12\ \mathrm{cm}$、$18\ \mathrm{cm}$。`,
        compare,
        fill(
          '乙的质量与电荷量之比，是甲的多少倍？',
          1.5,
          '倍',
          '两者速度相同，直径比等于半径比。先不要再乘电荷数。',
          ['选速后，半径与质量和电荷量之比成正比。', '乙的直径除以甲的直径。'],
          tex`$(m_\text{乙}/q_\text{乙})/(m_\text{甲}/q_\text{甲})=18/12=1.5$。`
        ),
        fill(
          '乙的质量是甲的多少倍？',
          3,
          '倍',
          '乙带两倍电荷。比值换回质量时，要乘上电荷量。',
          ['把质量写成质量电荷比乘电荷量。', '在同速半径比的基础上再乘 2。'],
          tex`$m_\text{乙}/m_\text{甲}=1.5\times2=3$。`
        ),
        choose(
          '撤掉选速器，两种离子改从静止经同一个电压加速，甲的直径仍为 12 cm。乙的新直径是多少？',
          [tex`$12\sqrt{1.5}\ \mathrm{cm}$`, '同电压使半径与质量电荷比的平方根成正比。'],
          ['18 cm', '这个结果沿用了同速条件。改用同电压时，两种离子的加速后速率不同。'],
          [tex`$12\sqrt3\ \mathrm{cm}$`, '质量比是 3，但乙带的电荷量也是甲的两倍。'],
          [tex`从 $qU=mv^2/2$ 求出 $v$。`, tex`代入半径公式，整理 $r^2=2mU/(qB^2)$。`],
          tex`同一加速电压下，乙与甲的半径之比为 $\sqrt{1.5}$。甲直径固定，乙直径约 $14.7\ \mathrm{cm}$，落点更靠近入口。`
        )
      ),
    }
  }

  // P19 · Electromagnetic induction
  {
    const crest = [1, 2, 4],
      tail = [-2, -1, 0, 1],
      ramp = [20, 30, 60]
    // Flux in mWb and time in ms give volts directly.
    function pulse([p, q, u]) {
      const peak = crest[p],
        last = tail[q],
        dt = ramp[u]
      const q1 = -5 * (peak + 2),
        q2 = 5 * (peak - last)
      return { peak, last, dt, q1, q2, I1: q1 / dt, I2: q2 / 40, net: q1 + q2, total: -q1 + q2 }
    }
    function trace(v, done) {
      const { peak, last, dt, I1, I2 } = pulse(v)
      const y = (b) => 111 - b * 20,
        x = (t) => 43 + 2.18 * t
      let art = grid(x(0), y(4), 218, 120, 21.8, 20) + axis(x(0), y(0), 270, 10, '', '', 170, 35)
      art += t(88, 16, 'Φ / mWb', gray, 13) + t(287, 117, 't/ms', gray, 13)
      art += p(`M${x(0)} ${y(-2)}L${x(dt)} ${y(peak)}L${x(dt + 40)} ${y(last)}`, teal, 2.8)
      for (const val of new Set([-2, 0, peak, last])) art += t(25, y(val) + 5, signOf(val), ink, 13)
      for (const [a, b] of [
        [0, -2],
        [dt, peak],
        [dt + 40, last],
      ]) {
        art += dot(x(a), y(b), 4, ink)
        if (a) art += dash(x(a), y(b) + 5, x(a), 162, gray)
        art += t(x(a), 180, String(a), gray, 13)
      }
      art += rep(2, (j) => {
        const cx = 313,
          cy = j ? 165 : 52,
          mag = j ? I2 : -I1
        let row = o(cx, cy, 27, ivory, ink, 1.6) + t(cx, cy + 5, j ? '后段' : '前段', ink, 13)
        if (mag) row += arcArrow(cx, cy, 33, j ? 60 : 130, j ? -231 : 421, j ? blue : brick, 1.6 + mag)
        return row
      })
      if (done) art += caption(145, 211, '净顺时针 10 mC · 累计 30 mC', teal)
      else art += t(142, 211, '纸面向外的磁通量为正', gray)
      return plate(
        `单匝磁通量从负二毫韦伯经 ${dt} 毫秒增至 ${peak} 毫韦伯，再经四十毫秒变到 ${last} 毫韦伯。右侧示意两段感应电流方向。`,
        art,
        228
      )
    }
    const signOf = (v) => (v > 0 ? '+' + v : v < 0 ? '−' + Math.abs(v) : '0')
    function crossing(_, done) {
      let art = fieldPatch(168, 18, 173, 167, true) + l(168, 18, 168, 185, blue, 1.8)
      art += t(99, 31, '闭合线框') + p('M57 52H229V158H57Z', ink, 3) + arrow(250, 106, 316, 106, brick, 2.5)
      if (done)
        art +=
          arrow(94, 52, 179, 52, teal, 2.7) +
          arrow(229, 75, 229, 135, teal, 2.7) +
          zMark(138, 107, false, teal, 10) +
          t(100, 131, '感应场', teal)
      art += caption(180, 206, '原磁场向外 · 线框正在进入', gray)
      return plate('闭合矩形线框向右进入垂直纸面向外的匀强磁场，阴影表示有磁场的区域。', art, 221)
    }
    function speed(_, done) {
      let art =
        axis(43, 156, 307, 19, 't', 'Φ') +
        grid(43, 41, 240, 115, 60, 23) +
        l(43, 156, 283, 41, blue, 2.5) +
        l(43, 156, 163, 41, brick, 2.5) +
        dash(43, 41, 283, 41) +
        dash(163, 41, 163, 156) +
        label(141, 26, '甲', brick) +
        label(282, 26, '乙', blue) +
        t(163, 179, 'T', brick) +
        t(283, 179, '2T', blue)
      if (done) art += caption(180, 205, '净电量相同 · 甲发热更多', teal)
      return plate('同一线圈两次实验，单匝磁通量都从零线性升到同一数值。甲用时 T，乙用时二倍 T。', art, 221)
    }
    function charges(i, done) {
      if (!i) {
        let art = rep(4, (j) => o(118, 104, 55 + j * 4, 'none', j % 2 ? rust : honey, 2.7))
        art += rep(3, (j) => zMark(118, 73 + j * 31, true, blue, 8))
        art += t(262, 53, '同向绕制')
        art += caption(262, 97, '共 n 匝') + t(262, 139, '每匝 Φ', teal)
        if (done) art += t(180, 197, '总磁链 nΦ', teal)
        return plate('线圈的 n 匝同向绕制，穿过每匝的磁通量均为 Φ。', art, 210)
      }
      let art =
        axis(57, 145, 318, 14, 't', 'I', 193, 38) +
        r(57, 53, 118, 92, ice) +
        r(175, 145, 118, 46, warm) +
        p('M57 53H175V191H293', ink, 2.4)
      art +=
        label(117, 100, done ? '正面积' : '正向电流', blue) +
        label(234, 173, done ? '负面积' : '反向电流', brick)
      if (done) art += t(180, 216, '净电量用带符号面积相加', teal)
      return plate('电流与时间的图线。上半部分在时间轴上方，下半部分在时间轴下方。', art, 229)
    }
    function switched(i, done) {
      const X = (v) => 53 + v * 2,
        Y = (b) => 117 - 18 * b
      let art =
        grid(53, 45, 240, 108, 60, 18) +
        axis(53, 117, 309, 17, '', '', 166, 44) +
        t(97, 22, 'Φ / mWb', gray, 13) +
        t(329, 123, 't/ms', gray, 13)
      art += p('M53 45L173 153L293 45', ink, 2.7)
      const intervals = [
        [
          [0, 4],
          [30, 1],
        ],
        [
          [30, 1],
          [60, -2],
        ],
        [
          [60, -2],
          [120, 4],
        ],
      ]
      for (const [j, [a, b]] of intervals.entries()) {
        const xa = X(a[0]),
          xb = X(b[0])
        if (j === i || i === 3) art += l(xa, Y(a[1]), xb, Y(b[1]), j === 2 ? brick : teal, 3.6)
        art += t((xa + xb) / 2, 197, j === 1 ? '3 Ω' : '6 Ω', j === 1 ? brick : ink)
      }
      for (const [a, b] of [
        [0, 4],
        [30, 1],
        [60, -2],
        [120, 4],
      ]) {
        if (a) art += dash(X(a), Y(b), X(a), 162, gray)
        art += dot(X(a), Y(b), 4, ink) + t(X(a), 177, String(a), ink, 13)
      }
      for (const b of [4, 1, -2]) art += t(33, Y(b) + 5, signOf(b), ink, 13)
      if (done)
        art += caption(180, 222, ['第 1 段 +15 mC', '第 2 段 +30 mC', '全程 +15 mC', '热量 225 mJ'][i], teal)
      return plate(
        '单匝磁通量先由正四降到负二，再回到正四，单位毫韦伯。零至三十、三十至六十、六十至一百二十毫秒三段总电阻分别为六、三、六欧。',
        art,
        235
      )
    }
    islandMissions['P19-1'] = {
      title: '回流计数站',
      crew: 'cell',
      brief: '让双向计数器同时收到指定的净电量和累计电量。',
      intro:
        '潮位记录器有两只表，一只正向累加、反向扣回，另一只不分方向地累计。用一次先升后降的磁通量变化校准它们。',
      observe: lesson(
        '进入磁场时要阻碍什么',
        '闭合线框正向右进入匀强磁场，场垂直纸面向外。仍有一部分线框在场外。',
        crossing,
        choose(
          '从纸面正面观察，进入时线框中的感应电流沿什么方向？',
          ['顺时针', '向外的磁通量增加，感应电流产生向里的磁场。右手四指顺时针弯曲时，拇指向里。'],
          ['逆时针', '逆时针电流在框内产生向外的磁场，会使原来的增加更快。'],
          ['没有电流', '磁感应强度虽然不变，框内有磁场的面积却在增大。'],
          ['先只看框住的向外磁场面积。', '用楞次定律找感应场方向，再用右手螺旋定则还原电流方向。'],
          '楞次定律说感应电流的效果阻碍磁通量的变化。若整个线框都进入同一匀强磁场再平移，磁通量不再改变。'
        )
      ),
      operate: bench(
        '分清净通过和累计通过',
        tex`40 匝闭合线圈，总电阻 $8\ \Omega$，忽略自感。下图是每匝磁通量。由 $-2\ \mathrm{mWb}$ 先线性增加，再用 $40\ \mathrm{ms}$ 线性变到末值。电流从纸面正面观察。`,
        {
          goal: '净电量为顺时针 10 mC，累计绝对电量为 30 mC，首段电流大小还要在 0.55 至 0.75 A 之间。',
          controls: [
            control('峰值磁通量', ['+1 mWb', '+2 mWb', '+4 mWb'], 2),
            control('结束磁通量', ['−2 mWb', '−1 mWb', '0', '+1 mWb']),
            control('首段用时', ['20 ms', '30 ms', '60 ms']),
          ],
          picture: trace,
          meters: (v) => {
            const { I1, I2 } = pulse(v)
            return [
              ['首段顺时针', `${rounded(-I1, 3)} A`],
              ['后段逆时针', `${rounded(I2, 3)} A`],
            ]
          },
          check: (v) => {
            const { net, total, I1 } = pulse(v)
            if (net !== -10)
              return Math.abs(net) < 10
                ? '净顺时针电量不足。总电阻不变时，只看首尾磁通量之差，先别调时间。'
                : '净顺时针电量过多。检查末值与初值的差，别把峰值当成末值。'
            if (total !== 30)
              return total < 30
                ? '净电量已到位，但累计量偏少。首尾固定，把中间的峰值抬高。'
                : '两段反向电量相抵后刚好，累计的量却偏大。试着压低峰值。'
            return -I1 > 0.75
              ? '两只计数器都对了，但首段电流太大。延长这段的时间。'
              : -I1 < 0.55
                ? '两只计数器都对了，但首段变化太慢。缩短这段的时间。'
                : true
          },
          hints: [
            '顺时针记负，逆时针记正。净电量按符号加，累计量按绝对值加。',
            tex`每段电量 $q=-40\Delta\Phi/8$。磁通量用 mWb，所得电量就是 mC。`,
            '先以初末差调净电量，再调峰值。最后用首段电量除以持续时间。',
          ],
          pass: '首段顺时针 20 mC，后段逆时针 10 mC。相抵得顺时针 10 mC，按大小相加得 30 mC。首段用 30 ms，电流约 0.667 A。',
          submit: '校验两只表',
        }
      ),
      discover: lesson(
        '改变时间会改变什么',
        '同一个闭合线圈，总电阻恒定，忽略自感。两次磁通量变化相同，甲用时为乙的一半。',
        speed,
        choose(
          '与乙相比，甲通过的净电量大小和产生的热量如何？',
          ['电量相同，热量为两倍', '甲的电流加倍，时间减半。电量随电流一次方变，热量随电流平方变。'],
          ['都相同', '两次电流与时间的乘积相同，电流的平方与时间的乘积不同。'],
          ['电量两倍，热量四倍', '电流增大时，作用时间也变短了。'],
          ['电流大小与磁通量图线斜率的绝对值成正比。', tex`两次电流都恒定，分别比较 $It$ 与 $I^2Rt$。`],
          '相同总电阻和相同磁通量变化量决定相同的净电量。热量还取决于电流怎样随时间分布。'
        )
      ),
      derive: lesson(
        '从单匝磁通量到电流图的面积',
        '每匝磁通量相同，规定向纸外为正，逆时针电流为正。总电阻 R 不变，忽略自感。',
        charges,
        choose(
          '在磁通量均匀变化的一段时间内，感应电流的代数值怎样表示？',
          [tex`$I=-n\Delta\Phi/(R\Delta t)$`, '各匝感应电动势相加，再除以回路总电阻。负号体现楞次定律。'],
          [tex`$I=n\Phi/(R\Delta t)$`, '磁通量很大也可能不变。要计算首末之差，还要判断符号。'],
          [tex`$I=-\Delta\Phi/(nR\Delta t)$`, '总电阻已经给出，不能再按匝数放大。电动势才是各匝相加。'],
          [
            '同向绕制，线圈总电动势为单匝的 n 倍。',
            tex`单匝电动势为 $-\Delta\Phi/\Delta t$，再用闭合电路欧姆定律。`,
          ],
          tex`当向外磁通量增加，$\Delta\Phi>0$，于是 $I<0$，电流顺时针。式中 $\Phi$ 是单匝的磁通量。`
        ),
        choose(
          '图中电流先正后负。如何从两块面积得到净电量？',
          ['上方面积减去下方面积的大小', '电流方向改变后，同一截面上净通过的电量要抵扣。'],
          ['两块面积大小相加', '这样得到的是累计绝对电量。'],
          ['只读初末电流差', '电量对应图下面积，电流的变化量不能代替面积。'],
          ['每小段恒定电流给出带符号的电量。', '坐标轴下方的电流为负。'],
          tex`每段 $q=I\Delta t=-n\Delta\Phi/R$。若总电阻始终相同，各段磁通量变化可直接相加。若电阻切换，要分段算。`
        )
      ),
      guide: lesson(
        '磁通量回到原值，能直接说零吗',
        tex`30 匝线圈，逆时针为正。每匝磁通量向外为正，随时间如图。总电阻分三段为 6 Ω、3 Ω、6 Ω，切换瞬间不断路。忽略自感。`,
        switched,
        fill(
          '前 30 ms 内的带符号电量是多少？',
          15,
          'mC',
          '看前一段由 +4 降为 +1。电量与磁通量变化的符号相反。',
          ['先求末值减初值，单位为 mWb。', tex`$q_1=-30\Delta\Phi_1/6$。`],
          tex`$\Delta\Phi_1=-3\ \mathrm{mWb}$，所以 $q_1=+15\ \mathrm{mC}$。`
        ),
        fill(
          '第 30 到 60 ms 这段的带符号电量是多少？',
          30,
          'mC',
          '磁通量过零时斜率没改变，电流方向也没改变。这一段电阻减半。',
          ['从 +1 降到 −2，变化量和前一段相同。', '回路总电阻改为 3 Ω。'],
          tex`$q_2=-30\times(-3)/3=+30\ \mathrm{mC}$。`
        ),
        fill(
          '再计入最后 60 ms，全程的净电量是多少？保留正负。',
          15,
          'mC',
          '末段由 −2 回到 +4，方向反转。总电阻在三个时段里并不相同。',
          ['末段磁通量变化为 +6 mWb。', '按末段电阻求出它的负电量，再与前两段相加。'],
          tex`末段 $q_3=-30\ \mathrm{mC}$。三段相加仍有 $+15\ \mathrm{mC}$。电阻改变破坏了按磁通量首末差直接计算的条件。`
        ),
        fill(
          '全过程产生的热量是多少？',
          225,
          'mJ',
          '热量逐段相加，不因电流反向而抵消。注意毫秒和毫焦耳的对应。',
          [
            '先用每段电量除以对应的时长，求电流大小。',
            tex`三段分别用 $I^2R\Delta t$。电流用 A，时间用 ms，所得为 mJ。`,
          ],
          tex`电流大小为 0.50 A、1.0 A、0.50 A。三段发热分别为 45 mJ、90 mJ、90 mJ，总计 $225\ \mathrm{mJ}$。`
        )
      ),
    }
  }

  {
    const B = [0.8, 1.2, 1.6],
      load = [0.2, 0.7, 1.4]
    // Solution of m dv/dt = F − B²L²v/(R+r), used for the live speed trace.
    // Students need force balance and Joule's law, not the exponential solution.
    function pull([closed, b, j]) {
      const resistance = load[j] + 0.2,
        s = B[b] * 0.5
      const terminal = closed ? (0.8 * resistance) / (s * s) : null
      const tau = terminal ? 0.25 * terminal : 0
      const v = (t) => (closed ? -terminal * Math.expm1(-t / tau) : 4 * t)
      const current = closed ? 0.8 / s : 0
      return { terminal, tau, v, current, bar: current ** 2 * 0.2, heater: current ** 2 * load[j] }
    }
    function rail(v, done) {
      const [closed, b, j] = v,
        { terminal, v: speed } = pull(v),
        x = 252
      let art = fieldPatch(65, 19, 239, 89, false, [48, 38, 31][b], 27)
      art += p('M45 34H307M45 95H307', ink, 4) + p('M45 34H307M45 95H307', light, 1.6)
      art +=
        branch('M45 34V47M45 83V95') +
        l(45, 47, closed ? 45 : 28, closed ? 83 : 70, ink, 2.2) +
        connector(45, 47) +
        connector(45, 83)
      art +=
        resistor(107, 34, load[j].toFixed(2) + ' Ω', 58 + 6 * j) +
        panel(x - 6, 21, 12, 87, 'ochre') +
        node(x, 34) +
        node(x, 95)
      art += vec(x + 8, 65, 335, 65, 'F', 331, 51, teal)
      if (closed) {
        const h = (75 * speed(1)) / terminal
        art +=
          arrow(x, 87, x, 43, brick, 2.3) +
          arrow(x - 8, 65, x - 8 - h, 65, brick, 2.7) +
          label(189, 85, '磁阻力', brick)
      }
      art +=
        grid(49, 135, 246, 80, 61.5, 20) +
        axis(49, 215, 310, 116, 't/s', '', 222, 39) +
        t(107, 125, 'v / (m·s⁻¹)', ink, 13)
      art += t(34, 220, '0', ink, 13) + t(34, 178, '4', ink, 13) + t(34, 140, '8', ink, 13)
      art += t(172, 236, '1', gray) + t(295, 236, '2', gray)
      art +=
        curve((t) => [49 + 123 * t, 215 - 10 * speed(t)], 0, 2, teal, 2.7) +
        dot(172, 215 - 10 * speed(1), 4, ink)
      if (closed) art += dash(49, 215 - 10 * terminal, 295, 215 - 10 * terminal, brick, 1.4)
      if (done) art += tick(307, 157)
      return plate(
        `俯视轨道。磁场垂直向里，横杆受向右恒力，开关${closed ? '闭合' : '断开'}。下方为速度图，黑点表示一秒时。${closed ? '虚线为极限速度。' : ''}`,
        art,
        247
      )
    }
    function coast(_, done) {
      let art = rep(2, (j) => {
        const x = 30 + j * 178
        return (
          fieldPatch(x, 26, 125, 119) +
          branch(`M${x + 125} 49H${x}V74M${x} 97V126H${x + 125}`) +
          branch(`M${x} 74l${j ? 0 : -15} ${j ? 23 : 15}`) +
          connector(x, 74) +
          connector(x, 97) +
          panel(x + 73, 37, 12, 100, 'ochre') +
          arrow(x + 88, 82, x + 128, 82, ink, 2.5) +
          (done && j ? arrow(x + 69, 82, x + 12, 82, brick, 2.6) + label(x + 35, 70, 'F', brick) : '') +
          caption(x + 63, 170, j ? '乙 · 闭合' : '甲 · 断开')
        )
      })
      return plate('金属杆初速度向右，磁场向里。左边导轨开路，右边闭合。', art, 190)
    }
    function strength(_, done) {
      let art = rep(2, (j) => {
        const x = 27 + 180 * j
        return (
          fieldPatch(x, 43, 124, 114, false, j ? 19 : 35, j ? 19 : 35) +
          branch(`M${x + 121} 55H${x}V140H${x + 121}`) +
          panel(x + 63, 47, 10, 102, 'ochre') +
          t(x + 62, 27, j ? '2B' : 'B', blue) +
          arrow(x + 63, 95, x + 16, 95, brick, 2.4) +
          arrow(x + 73, 95, x + 120, 95, teal, 2.4) +
          (done ? t(x + 62, 186, j ? '速率 v / 4' : '速率 v', teal) : '')
        )
      })
      return plate('两组光滑导轨仅磁场强度不同，稳定时都有向右的牵引力和向左的安培力。', art, 204)
    }
    function simple(i, done) {
      let art = fieldPatch(28, 16, 282, 152)
      if (!i) {
        art += panel(157, 22, 23, 140, 'ochre') + dim(129, 23, 129, 162) + label(113, 96, 'L')
        art += arrow(187, 92, 280, 92, ink, 2.6) + label(251, 75, 'v')
        if (done) {
          art += mark(168, 37, 1, ink, 5) + mark(168, 148, -1, ink, 5)
          art +=
            arrow(168, 63, 168, 117, blue, 2.4) +
            label(223, 52, '高电势', brick) +
            label(220, 139, '电子偏移', blue)
        }
        art += caption(180, 192, '向右运动 · 磁场向里', gray)
      } else {
        art +=
          branch('M291 33H62V150H291') + resistor(62, 93, 'R', 48, true) + panel(229, 21, 13, 141, 'ochre')
        art += arrow(249, 93, 306, 93, ink, 2.4) + label(278, 76, 'v')
        art += arrow(235, 133, 235, 51, brick, 2.4) + label(215, 55, 'I', brick)
        if (done) art += arrow(221, 93, 129, 93, teal, 2.6) + label(169, 77, 'F', teal)
        art += caption(180, 192, '只计回路电阻 R', gray)
      }
      return plate(
        i
          ? '闭合回路中，棒向右切割磁感线，感应电流沿棒向上。'
          : '导体棒竖直放置，与向里的磁场及向右的速度均垂直。',
        art,
        209
      )
    }
    function stop(i, done) {
      const x = 144,
        u = 271,
        y = 48,
        z = 166
      let art = fieldPatch(46, 26, 261, 155) + branch('M308 48H63V166H308') + resistor(63, 107, 'R', 48, true)
      art +=
        tint(0.45, panel(x - 6, y - 9, 12, z - y + 18, 'slate')) +
        panel(u - 6, y - 9, 12, z - y + 18, 'ochre')
      art += arrow(x + 8, 108, x + 80, 108, ink, 2.3) + label(186, 94, '4 m/s')
      art += label(x, 22, '初位置') + label(u, 22, '末位置') + brace(x, 189, u, '0.30 m')
      if (done && i === 0)
        art += tint(0.35, r(x, y, u - x, z - y, mint)) + label(203, 137, '扫过 0.15 m²', teal)
      if (i > 0) art += arrow(u - 9, 140, u - 76, 140, brick, 2.5) + label(223, 129, '阻力', brick)
      if ((i === 1 && done) || i === 2)
        art += arrow(u + 8, 108, u + 26, 108, ink, 2.4) + label(317, 97, '1 m/s')
      if (i === 2 && done) art += label(91, 133, '0.90 J', teal)
      return plate(
        '从上向下看，导体棒向右滑行三十厘米，左端接外电阻。图中灰杆与金杆表示同一根棒的两个位置。图形不按距离比例。',
        art,
        218
      )
    }
    islandMissions['P19-2'] = {
      title: '滑轨缓速器',
      crew: 'belt',
      brief: '调好稳定速度，别让滑杆和负载任何一处过热。',
      intro:
        '港口托盘靠恒力拉向检修口。滑杆在磁场里运动产生制动电流，快慢能调，发热也得算。黑点是启动一秒后的实测速度。',
      observe: lesson(
        '开关决定能不能制动',
        '同样的导体棒在光滑水平导轨上向右滑行，俯视磁场向里。两杆初速度相同，随后不再施加牵引力。忽略自感。',
        coast,
        choose(
          '进入稳定的电荷分布后，哪根杆受到持续的磁制动力？',
          ['只有闭合回路中的乙', '两根杆都能产生动生电动势。只有乙有持续电流，形成阻碍运动的安培力。'],
          ['甲和乙都有', '开路时电荷分离建立端电压，但没有持续的回路电流。'],
          ['两根都没有', '闭合回路中，棒的移动不断改变磁通量。匀强磁场也能产生制动作用。'],
          ['先看棒切割磁感线，再看电流通路。', '制动的安培力取决于棒内电流。检查开关。'],
          '在匀强磁场中运动的孤立直杆可能两端有电势差。接成闭合导体回路，才会有持续电流和相应的磁阻力。'
        )
      ),
      operate: bench(
        '限速和散热一起验收',
        tex`俯视图中，质量 $0.20\ \mathrm{kg}$ 的杆从静止受 $0.80\ \mathrm N$ 恒力水平向右拉。轨距 $0.50\ \mathrm m$，杆电阻 $0.20\ \Omega$，忽略导轨电阻、摩擦和自感。图线显示前 2 s，虚线表示极限速度。`,
        {
          goal: '极限速度须为 2.00 m/s，稳定时滑杆发热功率不超过 0.40 W，外接负载不超过 1.30 W。',
          controls: [
            control('开关', ['断开', '闭合']),
            control('磁感应强度', ['0.80 T', '1.20 T', '1.60 T']),
            control('外接负载', ['0.20 Ω', '0.70 Ω', '1.40 Ω']),
          ],
          picture: rail,
          meters: (v) => [
            ['启动 1 s 时', `${rounded(pull(v).v(1), 3)} m/s`],
            ['稳定时的电流', v[0] ? `${rounded(pull(v).current, 3)} A` : '不能稳定'],
          ],
          check: (v) => {
            if (!v[0]) return '开路可以产生电动势，却没有持续的制动电流。先给它一条通路。'
            const { bar, heater, terminal } = pull(v)
            if (Math.abs(terminal - 2) > 0.001)
              return terminal > 2
                ? '稳定速度过高。磁场增强会同时提高电动势和单位电流受到的力，也可以减小总电阻。'
                : '制动过强。增大总电阻或减小磁感应强度，再看水平虚线。'
            if (bar > 0.4)
              return '速度合格，滑杆自身发热过大。加强磁场可降低稳定电流，还要调整负载来维持速度。'
            return heater > 1.3
              ? '负载承担了过多热量。保持目标速度，把耗散的总功率重新分配给杆和负载。'
              : true
          },
          hints: [
            '闭合回路后，稳定时安培力等于牵引力。',
            tex`$I=F/(BL)$，$v=I(R+r)/(BL)$。先找达到目标速度的几组。`,
            tex`同一电流流过杆和负载，分别用 $I^2r$ 和 $I^2R$ 检查。`,
          ],
          pass: '闭合开关，磁场取 1.20 T，负载取 0.70 Ω。稳定时电流约 1.33 A，杆与负载分别发热约 0.36 W、1.24 W，合计等于 1.60 W 的牵引功率。',
          submit: '持续牵引',
        }
      ),
      discover: lesson(
        '场强加倍，稳态会怎样',
        '同一闭合导轨装置，两次牵引力相同。把磁感应强度从 B 增至 2B，两次都等到匀速后再比较。',
        strength,
        choose(
          '第二次的稳定速率是多少？',
          [
            '原来的四分之一',
            '切割电动势与安培力各有一个 B 的因子。固定制动力时，稳定速度与磁感应强度的平方成反比。',
          ],
          ['原来的一半', '这对应稳定电流的比值。再用电动势与速率的关系，还要除以一个 B。'],
          ['与原来相同', '两次稳定时安培力相等，电流却不相等。'],
          ['先由牵引力固定看稳定电流怎样变。', '总电阻不变，稳定电动势随电流减半。再用 E = BLv。'],
          tex`$v_\infty=FR_{\text{总}}/(B^2L^2)$。稳定后总发热功率等于 $Fv_\infty$，也减到原来的四分之一。`
        )
      ),
      derive: lesson(
        '导体棒既是电源，又会受到力',
        'B、棒长方向和速度两两垂直。先观察孤立杆的电荷分离，再接成闭合回路。',
        simple,
        choose(
          '杆向右，磁场向里。杆内自由电子受磁场力怎样偏移，哪端电势高？',
          ['电子向下偏，上端电势高', '正电荷随杆向右运动时磁场力向上，电子带负电，偏移方向相反。'],
          ['电子向上偏，下端电势高', '用右手定则确定的是正电荷的偏移方向，电子要再反向。'],
          ['电子向下偏，下端电势高', '电子堆积使该端带负电，电势较低。'],
          ['先按正电荷随杆向右运动判断磁场力。', '电子往哪端聚集，那端相对更负。'],
          tex`开路平衡时，电荷分离建立的电场力抵消磁场力，$eE_{\text{场}}=evB$。端电压 $BLv$ 等于动生电动势。`
        ),
        choose(
          tex`接成总电阻为 $R$ 的闭合回路。安培力方向和大小怎样？`,
          [tex`向左，$B^2L^2v/R$`, '杆中电流向上。由左手定则，安培力向左，大小由 BIL 求得。'],
          [tex`向右，$B^2L^2v/R$`, '若感应力推动棒越滑越快，同时还不断发热，就违反能量守恒。'],
          [tex`向左，$BLv/R$`, '这个表达式的单位是安培，是回路电流。'],
          [tex`先由 $I=BLv/R$ 求电流。`, '再把电流代入安培力公式。'],
          tex`$F=BIL=B^2L^2v/R$。磁阻力与速度大小成正比，且 $Fv=I^2R$。`
        )
      ),
      guide: lesson(
        '不用匀减速公式，怎样求末速度',
        tex`杆质量 $0.20\ \mathrm{kg}$，电阻 $0.20\ \Omega$。光滑水平导轨间距 $0.50\ \mathrm m$，左端接 $0.30\ \Omega$，磁场 $2.0\ \mathrm T$ 垂直向里。杆以 $4.0\ \mathrm{m/s}$ 向右滑出，此后不牵引。灰色虚影是初位置。忽略自感和导轨电阻。`,
        stop,
        fill(
          '从初位置到向右滑行 0.30 m 的位置，有多少电荷量流过外电阻？',
          0.6,
          'C',
          '速度在变。用扫过的面积求磁通量变化，回路还包括杆电阻。',
          [tex`$\Delta S=L\Delta x$。`, tex`$|q|=BL\Delta x/(R+r)$。`],
          tex`磁通量变化量大小为 $2.0\times0.50\times0.30=0.30\ \mathrm{Wb}$。总电阻 $0.50\ \Omega$，通过电量 $0.60\ \mathrm C$。`
        ),
        fill(
          '杆在末位置的速率是多少？',
          1,
          'm/s',
          '阻力大小随速度变，不能把初始阻力一直用到底。用冲量减少动量。',
          [
            tex`在很短的时间内，冲量大小 $BLI\Delta t$，电量 $I\Delta t$。`,
            tex`各段冲量同向，$mv_0-mv=BL|q|$。`,
          ],
          tex`初动量 $0.80\ \mathrm{kg\cdot m/s}$，磁阻力冲量大小 $0.60\ \mathrm{N\cdot s}$，故末速为 $1.0\ \mathrm{m/s}$。`
        ),
        fill(
          '这段过程中，外电阻获得多少热量？',
          0.9,
          'J',
          '杆损失的动能转为整个回路的热量，外电阻只分到其中一部分。',
          ['先用初末动能之差求总热量。', '同一电流流过串联的两部分，热量之比等于电阻比。'],
          tex`总热量为 $0.20(4^2-1^2)/2=1.50\ \mathrm J$，外电阻得到 $1.50\times0.30/0.50=0.90\ \mathrm J$。`
        )
      ),
    }
  }

  {
    const spans = [20, 40, 80]
    function relay([a, j, b]) {
      const I = a + 1,
        dt = spans[j]
      const slope = (I * 1000) / dt
      return { I, dt, slope, energy: 0.2 * I ** 2, self: 0.4 * slope, mutual: (b ? 1 : -1) * 0.06 * slope }
    }
    function pickup(v, done) {
      const { I, dt, mutual } = relay(v)
      const x = 237,
        y = 106,
        rad = 54,
        end = 27
      const [xa, ya] = xy(x, y, rad, -end),
        [xb, yb] = xy(x, y, rad, end)
      let art = grid(38, 46, 113, 102, 28.25, 34) + axis(38, 148, 160, 32, '', '', 154, 26)
      art += p(`M38 ${148 - I * 34}H57L${57 + dt * 1.12} 148`, blue, 2.7)
      art +=
        t(87, 20, '主线圈 I / A', blue) +
        t(24, 153, '0', gray, 13) +
        t(23, 153 - 34 * I, String(I), blue) +
        t(57 + 0.56 * dt, 173, `${dt} ms`, ink)
      art += dim(57, 154, 57 + dt * 1.12, 154, gray)
      art += caption(245, 24, '副线圈')
      art += arc(x, y, rad, -end, -360 + end, ink, 2.8) + branch(`M${xa} ${ya}H326V${yb}H${xb}`)
      art += resistor(326, 106, 'R', 25, true)
      art += connector(xa, ya) + connector(xb, yb)
      art += t(288, 70, 'A') + t(288, 154, 'B')
      art += dot(311, ya, 5, v[2] ? ink : brick) + dot(311, yb, 5, v[2] ? brick : ink)
      art += mark(311, v[2] ? yb + 13 : ya - 13, 1, brick, 4)
      art +=
        rep(2 * I, (k) => zMark(...xy(x, y, 32, (k * 180) / I), true, blue, 6)) +
        label(x, y + 5, '减弱', blue)
      if (done) art += arrow(346, yb, 346, ya, teal, 2.3)
      art += t(241, 182, '原场向外', gray, 13)
      art += caption(
        180,
        214,
        done ? '红笔在 B · 读数 +3.0 V' : '红点接正表笔，黑点接负表笔',
        mutual > 0 ? teal : ink
      )
      return plate(
        `主线圈电流从 ${I} 安培经 ${dt} 毫秒均匀降至零。副线圈中原磁场向外，右侧电阻上端 A、下端 B，正表笔接 ${v[2] ? 'B' : 'A'}。`,
        art,
        229
      )
    }
    function sheets(_, done) {
      let art = rep(2, (j) => {
        const x = 27 + 180 * j
        return (
          caption(x + 62, 27, j ? '绝缘薄片叠压' : '整块铁芯') +
          rep(j ? 7 : 1, (k) => panel(x + k * 18, 53, j ? 17 : 125, 95, 'slate')) +
          rep(3, (k) => zMark(x + 25 + 37 * k, 97, false, white, 6)) +
          (done ? rep(j ? 6 : 1, (k) => p(`M${x + 6 + k * 18} 128V71h${j ? 7 : 112}v57Z`, sun, 2.2)) : '')
        )
      })
      art += t(180, 186, '变化磁场 · 比较涡流路径', gray)
      return plate('左边为整块铁芯截面，右边为相互绝缘的叠片截面。变化磁场垂直截面。', art, 202)
    }
    function fixed(_, done) {
      let art = axis(46, 157, 313, 18, 't', 'I') + p('M46 157L125 52H231L298 157', ink, 2.7)
      art +=
        dash(125, 52, 125, 157) +
        dash(231, 52, 231, 157) +
        t(178, 35, '保持不变', teal) +
        t(84, 182, '上升') +
        t(263, 182, '下降')
      if (done) art += label(177, 102, '副线圈电压', gray) + label(177, 131, '为零', teal)
      return plate('主线圈电流先均匀增大、再保持不变、最后均匀减小。两线圈固定。', art, 199)
    }
    function law(i, done) {
      if (!i)
        return plate(
          '在同一线性电感上，磁链与电流成正比。',
          axis(55, 166, 307, 19, 'I', 'Ψ') +
            l(55, 166, 265, 34, teal, 2.6) +
            dash(116, 128, 244, 128) +
            dash(244, 128, 244, 47) +
            t(180, 148, 'ΔI') +
            t(271, 91, 'ΔΨ') +
            (done ? label(132, 59, '斜率 L', teal) : ''),
          196
        )
      return plate(
        '电流由零均匀增加到 I，自感电动势大小恒定。图中阴影表示电流随时间的面积。',
        axis(55, 165, 307, 19, 't', 'i') +
          p('M55 165L254 38V165Z', teal, 1.6, fog) +
          t(30, 43, 'I') +
          t(254, 188, 'Δt') +
          dash(55, 38, 254, 38) +
          (done ? label(182, 135, '平均电流 I / 2', teal) : ''),
        201
      )
    }
    function changeover(i, done) {
      // Contacts change instantaneously. Position 1 powers the winding.
      // Position 2 leaves only the winding, its resistance, and the dump load.
      const after = i > 0 || done
      let art = traceCoil(after)
      if (i === 2 && done) art += caption(239, 212, '8 Ω 得到 0.32 J', teal)
      else if (after) {
        art += arrow(180, 55, 180, 85, brick, 2.6) + arrow(296, 168, 296, 136, teal, 2.6)
        art += t(231, 82, '2 A', brick)
        if (done && i === 1) art += t(273, 28, '20 V', teal)
      }
      if (!after) art += arrow(35, 129, 35, 74, brick, 2.4)
      return plate(
        after
          ? '开关转至位置二，右侧八欧电阻与线圈串联成闭合放电回路，左侧已断开。'
          : '开关在位置一。电源、四欧电阻与带二欧内阻的线圈串联，右侧八欧电阻未接通。',
        art,
        228
      )
    }
    function traceCoil(after) {
      let art =
        branch('M35 182V42H155M205 42H296V182H35M180 58V92M180 152V182') +
        branch(`M180 58L${after ? 205 : 155} 42`, teal)
      art += connector(155, 42) + connector(205, 42) + connector(180, 58) + node(180, 182)
      art += resistor(97, 42, '4 Ω') + resistor(296, 108, '8 Ω', 51, true)
      art += coil(180, 92, 5, 12, ink, 90) + dcSource(100, 182)
      art +=
        t(155, 24, '1') +
        t(205, 24, '2') +
        t(100, 213, '12 V') +
        t(135, 115, '0.20 H', blue) +
        t(137, 139, '2 Ω', blue)
      return art
    }
    islandMissions['P19-3'] = {
      title: '继电器回检台',
      crew: 'cell',
      brief: '校准互感脉冲，并限制主线圈的自感电压。',
      intro:
        '信号闸用两只固定线圈传递关闸信号。主线圈退磁太快会出现过高电压，太慢又推不动接收器。先核对表笔和脉冲。',
      observe: lesson(
        '铁芯为什么要分层',
        '两种铁芯材料相同，都处于随时间变化的磁场里。右图的薄片之间相互绝缘。图中磁场垂直截面。',
        sheets,
        choose(
          '在相同磁通密度变化下，把整块铁芯改成图示叠片有什么主要目的？',
          ['限制铁芯中的涡流发热', '绝缘层切断大尺度环流通路，小回路的感应电动势也更小。'],
          ['让磁场无法进入铁芯', '绝缘层限制电荷跨层流动，仍能有磁通量穿过铁芯。'],
          ['增加感应电流，使铁芯更热', '整块导体更容易形成大回路。把环流路径切小可以降低损耗。'],
          [
            '导体内部也能形成一圈圈闭合电流。',
            '试着在两图上各画一个能完全闭合的大回路，看看哪一幅会穿过绝缘层。',
          ],
          '变化的磁通量在块状导体中激发涡流。合适方向的绝缘叠片能减小涡流损耗，但不能把所有小回路都消除。'
        )
      ),
      operate: bench(
        '把退磁变成合格信号',
        tex`主线圈 $L=0.40\ \mathrm H$，电流由设定值线性减到零。它在副线圈产生向外磁场。互感系数 $M=0.060\ \mathrm H$，副线圈感应电动势大小为 $M|\Delta I/\Delta t|$。忽略副线圈自感、内阻和理想电压表的影响。`,
        {
          goal: '主线圈初始储能 0.70 至 0.90 J。退磁时主线圈自感电动势不超过 24 V，副线圈电阻两端电压表须读 +2.5 至 +3.5 V。',
          controls: [
            control('初始主电流', ['1 A', '2 A', '3 A'], 2),
            control('退磁时长', ['20 ms', '40 ms', '80 ms']),
            control('副线圈电压表红表笔', ['接 A', '接 B']),
          ],
          picture: pickup,
          meters: (v) => [
            ['主自感电动势大小', `${rounded(relay(v).self)} V`],
            ['副线圈电压大小', `${rounded(Math.abs(relay(v).mutual))} V`],
          ],
          check: (v) => {
            const { energy, self, mutual } = relay(v)
            if (energy < 0.7 || energy > 0.9)
              return '先核对初始磁场能。初始电流加倍时，储能会变为原来的几倍？'
            if (self > 24) return '电流下降得太陡，主线圈自感电动势过大。初始值合格，试着延长退磁时间。'
            if (Math.abs(mutual) < 2.5 || Math.abs(mutual) > 3.5)
              return '退磁速率决定副线圈脉冲大小。保持初始电流，缩短退磁时间会让脉冲更强。'
            return mutual < 0
              ? '脉冲大小合适，但读数为负。用楞次定律判断右边电阻中的电流从哪端流入，那端应接红表笔。'
              : true
          },
          hints: [
            tex`先算 $LI^2/2$，只用初始电流。`,
            tex`主自感电动势大小为 $L|\Delta I/\Delta t|$。退磁时间用秒。`,
            '副线圈中原来向外的磁场正在减弱。感应电流要产生向外的场，再在右侧电阻上找高电势端。',
          ],
          pass: '2 A 时储能 0.80 J。40 ms 内减至零，主自感电动势 20 V，副线圈产生逆时针电流。电流从 B 流入电阻，红笔接 B 读 +3.0 V。',
          submit: '读取关闸脉冲',
        }
      ),
      discover: lesson(
        '储着能量就一定有感应电压吗',
        '主、副线圈位置固定。观察图中主电流中间的平台段，主电流非零而且恒定。',
        fixed,
        choose(
          '在平台段内部，主线圈的磁场能和副线圈的互感电动势分别如何？',
          ['磁场能非零，互感电动势为零', '电流可以维持磁场，但不变的磁通量不能产生互感电动势。'],
          ['都为零', '磁场能由当时的电流决定，稳恒电流也能储存磁场能。'],
          ['都非零', '要有互感电动势，副线圈的磁链必须改变。平台段内电流不变。'],
          ['分别看电流的值和电流图线的斜率。', '储能取决于电流的平方，互感电动势取决于电流变化率。'],
          '在两端斜坡上主电流都在变化，副线圈才有互感电动势。两段的斜率符号相反，感应电动势方向也相反。'
        )
      ),
      derive: lesson(
        '自感电压与储能各看什么',
        tex`理想线性电感的磁链 $\Psi$ 与自身电流成正比，定义 $\Psi=LI$。忽略线圈电阻。`,
        law,
        choose(
          '若电流在一段时间内均匀改变，自感电动势大小由什么决定？',
          [tex`$L|\Delta I/\Delta t|$`, '按法拉第电磁感应定律，电动势大小等于磁链变化率的绝对值。'],
          [tex`$L|I|$`, '这是磁链大小。磁链不变时，自感电动势为零。'],
          [tex`$L|\Delta I|$`, '把同样的电流变化压缩在更短时间内，自感电动势会更大。'],
          ['线圈自己的电流改变了穿过自己的磁通量。', tex`先用 $\Delta\Psi=L\Delta I$，再除以时长。`],
          '自感总是阻碍自身电流的变化。电流减小时，自感电动势会维持原电流方向，实际电流还要看有没有闭合通路。'
        ),
        choose(
          tex`用恒定外电压使理想电感电流从零线性增到 $I$。这段时间的平均电流是多少？`,
          [tex`$I/2$`, '图中三角形面积只有同底同高矩形面积的一半。'],
          [tex`$I$`, '这是末值。整个建立过程中电流从零逐渐上升。'],
          [tex`$I/\sqrt2$`, '这里由电压乘电量求功，需要电流平均值。图线也不是正弦波。'],
          ['电流随时间均匀增加。', '把图线下的三角形面积除以底边时长。'],
          tex`外电压 $U=LI/\Delta t$。电源做功 $U(I/2)\Delta t=LI^2/2$，都转化为磁场能。`
        )
      ),
      guide: lesson(
        '切换后电流绕哪条路',
        tex`开关在 1 处很久后瞬间转到 2，假设切换时电感电流连续。线圈 $L=0.20\ \mathrm H$，内阻 $2\ \Omega$。电源理想，其他电阻如图。`,
        changeover,
        fill(
          '开关刚到 2 时，右侧 8 Ω 电阻中的电流大小是多少？',
          2,
          'A',
          '先找开关还在 1 时的稳态电流。切换后电感电流来不及突变。',
          ['稳态时线圈自感电动势为零，仍有内阻。', '原回路只有 4 Ω 和 2 Ω 串联。新回路中线圈电流仍向下。'],
          tex`稳态电流 $12/(4+2)=2\ \mathrm A$。切换瞬间线圈电流方向不变，经右侧电阻从下向上返回。`
        ),
        fill(
          '切换后瞬间，线圈的自感电动势大小是多少？',
          20,
          'V',
          '电源已退出。自感电动势此时要克服右侧电阻和线圈自身内阻上的电压降。',
          ['把开关左侧支路划掉。', '电流仍为 2 A，新回路总电阻为 10 Ω。'],
          tex`自感电动势大小为 $2\times(8+2)=20\ \mathrm V$。其中只有 $16\ \mathrm V$ 落在外接电阻上。`
        ),
        fill(
          '电流完全衰减后，右侧 8 Ω 电阻累计产生多少热量？',
          0.32,
          'J',
          '电流在衰减，不能直接把初始功率乘一段任意时长。先用能量守恒。',
          [tex`初始磁场能为 $LI^2/2$。`, '放电回路里同一电流通过 2 Ω 和 8 Ω，热量按电阻比分配。'],
          tex`初始磁场能为 $0.20\times2^2/2=0.40\ \mathrm J$。右侧电阻分得 $8/10$，共 $0.32\ \mathrm J$。`
        )
      ),
    }
  }

  // P20 · Alternating current and power distribution
  {
    function program([a, b, c]) {
      const up = 2 * (a + 1),
        down = b + 1,
        dt = 10 * (c + 1)
      const qPlus = up * dt,
        qMinus = -down * (60 - dt)
      return {
        up,
        down,
        dt,
        qPlus,
        qMinus,
        net: qPlus + qMinus,
        heat: (5 * (qPlus * up - qMinus * down)) / 1000,
      }
    }
    function switcher(v, done) {
      const { up, down, dt, qPlus, qMinus } = program(v)
      const x = 50,
        k = 4.3,
        w = 60 * k,
        xm = x + k * dt,
        yt = 88,
        yb = 222
      let art = grid(x, 22, w, 99, k * 10, 11) + grid(x, 150, w, 72, k * 10, 8)
      for (const [lineY, m, n] of [
        [yt, 11, 1],
        [yb, 2, 2],
      ]) {
        const a = lineY - m * up ** n,
          b = lineY - m * (-down) ** n
        art +=
          r(x, a, xm - x, lineY - a, '#bddfd7') +
          r(xm, Math.min(b, lineY), x + w - xm, Math.abs(b - lineY), '#ffdfc2')
        art += axis(x, lineY, 320, n === 1 ? 10 : 143, '', '', n === 1 ? 124 : 225)
        art += p(`M${x} ${a}H${xm}V${b}H${x + w}`, ink, 2.4)
        art +=
          t(29, a + 5, String(up ** n), teal) +
          label(
            x + w + 12,
            n === 1 ? b + 5 : Math.min(b + 5, 216),
            String((-down) ** n).replace('-', '−'),
            brick,
            13,
            'start'
          )
      }
      art += label(147, 16, '电流 i / A', gray, 13) + label(225, 139, '平方 i² / A²', gray, 13)
      art += dash(xm, yt, xm, yb + 4, gray)
      art += t(x, 244, '0') + t(xm, 244, String(dt)) + t(x + w, 244, '60') + t(246, 244, 't / ms', gray)
      if (done) art += label(229, 68, `${qPlus} 与 −${-qMinus} mC 相抵`, teal)
      return plate(
        `电流先取正 ${up} 安，持续 ${dt} 毫秒，再取负 ${down} 安，持续 ${60 - dt} 毫秒。上下分别画电流及其平方随时间的变化。`,
        art,
        258
      )
    }
    function turning(_, done) {
      const x = 45,
        y = 104,
        w = 252
      let art = axis(x, y, 316, 17, 't', 'Φ', 177)
      art += waveTrain(x, y, w, w, 58, teal, Math.PI / 2)
      for (let j = 0; j <= 4; j++) {
        const q = x + (w * j) / 4,
          z = y - 58 * Math.cos((j * Math.PI) / 2)
        art += dot(q, z, 4, ink)
        if (j < 2) art += label(q + (j ? 18 : 9), z - 15, j ? 'B' : 'A', ink)
        art += t(q, 196, ['0', 'T/4', 'T/2', '3T/4', 'T'][j], gray, 13)
      }
      if (done)
        art +=
          l(20, 46, 72, 46, brick, 2.5) +
          l(84, 69.29, 132, 138.71, brick, 2.5) +
          caption(182, 222, 'B 处变化最快', brick)
      return plate('单匝磁通量随时间按余弦规律变化。A 在波峰，B 在第一次过零处。', art, 236)
    }
    function diode(_, done) {
      const x = 50,
        w = 252
      let art = ''
      for (let j = 0; j < 2; j++) {
        const y = 63 + j * 102
        art += axis(x, y, 317, y - 51, 't', '', y + (j ? 9 : 44)) + caption(25, y + 5, j ? '乙' : '甲')
        art += curve(
          (u) => [
            x + u,
            y - 40 * (j ? Math.max(0, Math.sin((u / w) * 2 * Math.PI)) : Math.sin((u / w) * 2 * Math.PI)),
          ],
          0,
          w,
          j ? brick : blue,
          2.7,
          96
        )
        art += dash(x, y - 40, x + w, y - 40) + label(29, y - 33, 'Iₘ', gray) + t(x + w, y + 24, 'T')
      }
      if (done)
        art +=
          label(230, 43, '反向也发热', blue) +
          label(238, 150, '这一半为零', brick) +
          caption(180, 213, '相同电阻 · 乙发热为甲的一半', teal)
      return plate('电流甲为一个完整的正弦周期。乙只保留相同的正半周，负半周电流为零。', art, 227)
    }
    function induction(i, done) {
      if (i === 0) {
        const x = 142,
          y = 105,
          d = 72,
          a = -36
        const [ax, ay] = xy(x, y, d, a + 90),
          [bx, by] = xy(x, y, d, a - 90)
        let art = rep(3, (j) => arrow(20, 45 + 58 * j, 322, 45 + 58 * j, light, 1.6)) + t(334, 50, 'B', teal)
        art += g(x, y, panel(-d, -4, 2 * d, 8, 'ochre'), a + 90) + dot(x, y, 4, ink)
        art += dot(ax, ay, 5, ink) + dot(bx, by, 5, ink) + t(ax - 3, ay + 21, 'A') + t(bx - 13, by - 11, 'A′')
        art +=
          arrow(x, y, ...xy(x, y, 80, a), teal, 2.5) +
          label(...xy(x, y + 3, 94, a), 'n', teal) +
          arc(x, y, 29, a, 0, teal) +
          label(185, 96, 'θ', teal)
        art +=
          arrow(ax, ay, ...xy(ax, ay, 79, a), blue, 2.6) +
          label(260, 115, 'v', blue) +
          arrow(bx, by, ...xy(bx, by, 79, 180 + a), blue, 2.6)
        if (done)
          art +=
            l(ax, ay, ax + 79 * Math.cos(a * degree), ay, gray, 1.2, '4 3') +
            arrow(ax + 79 * Math.cos(a * degree), ay, ...xy(ax, ay, 79, a), brick, 2.3) +
            label(293, 149, 'v sin θ', brick)
        art += caption(180, 213, '侧视 · 转轴垂直纸面', gray)
        return plate(
          '沿转轴看矩形线圈。两条平行转轴的边 A 和 A′ 绕中心转动，磁场向右。正法线与场夹角 θ，蓝箭头表示速度。',
          art,
          228
        )
      }
      const x = 51,
        y = 166,
        w = 250,
        h = 128
      let art = axis(x, y, 316, 12, 't', 'i²') + dash(x, y - h, x + w, y - h) + t(26, y - h + 5, 'Iₘ²', gray)
      const s = (u) => Math.sin((u / w) * 2 * Math.PI) ** 2
      art += curve((u) => [x + u, y - h * s(u)], 0, w, blue, 2.6, 96)
      for (const [j, a] of [22.5, 85].entries()) {
        art +=
          l(a + x, y, a + x, y - h * s(a), j ? brick : teal, 3.4) +
          dot(a + x, y - h * s(a), 4.7, j ? brick : teal)
      }
      art += brace(73.5, 178, 136, 'T/4') + t(x + w, 193, 'T')
      if (done)
        art += dash(x, y - h / 2, x + w, y - h / 2, brick, 1.8) + label(253, 23, '平均 Iₘ² / 2', brick)
      return plate('正弦电流的平方随时间变化。绿色和橙色两条竖线标出相隔四分之一周期的两个时刻。', art, 210)
    }
    function heating(i, done) {
      const rectify = i > 0
      let art = caption(167, 24, rectify ? '理想二极管 · 仅正半周导通' : '正法线与磁场从同向开始')
      const x = 58,
        w = 246,
        y = 104
      art +=
        grid(x, 47, w, 114, w / 4, 28.5) + axis(x, y, 318, 33, 't', i === 2 ? 'i²' : rectify ? 'i' : 'Φ', 170)
      if (i === 2)
        art += tint(
          0.13,
          p(
            `M${x} ${y}` +
              rep(49, (k) => `L${x + (w * k) / 96} ${y - 57 * Math.sin((Math.PI * k) / 48) ** 2}`) +
              'Z',
            'none',
            0,
            mint
          )
        )
      art += curve(
        (u) => [
          x + u,
          y -
            57 *
              (rectify ? Math.max(0, Math.sin((2 * Math.PI * u) / w)) ** i : Math.cos((2 * Math.PI * u) / w)),
        ],
        0,
        w,
        rectify ? brick : blue,
        2.7,
        96
      )
      if (rectify) art += label(27, 56, i === 2 ? '4 A²' : '2 A', brick)
      else art += label(26, 54, 'Φₘ', blue)
      art += t(x, 185, '0') + t(x + w / 2, 185, 'T/2') + t(x + w, 185, 'T')
      if (done) art += caption(180, 216, ['峰值电流 2 A', '有效值 1 A', '外接电阻平均发热 8 W'][i], teal)
      return plate(
        i === 2
          ? '电流的平方峰值为四平方安培，负半周期为零。'
          : rectify
            ? '电流只在正半周出现，峰值二安。'
            : '单匝磁通量按余弦规律变化。图示一个周期。',
        art,
        232
      )
    }
    const degree = Math.PI / 180
    islandMissions['P20-1'] = {
      title: '防霜脉冲室',
      crew: 'cell',
      brief: '用双向电流给镜片除霜，一个周期净通过电量要为零。',
      intro:
        '云台镜片结了霜。电热膜需要足量热能，但控制器不允许电流带有直流分量。把正反两段拼成一个合格周期。',
      observe: lesson(
        '磁通量大时电动势也大吗',
        '匀强磁场中，线圈绕垂直磁场的面内轴匀速转动。图中给出每匝磁通量的一个周期。',
        turning,
        choose(
          '比较 A、B 两时刻，哪一时刻感应电动势的绝对值更大？',
          ['B 时刻', '磁通量在 B 处过零，图线最陡。A 处磁通量最大，变化率反而为零。'],
          ['A 时刻', 'A 的纵坐标最大。法拉第电磁感应定律用的是磁通量变化率。'],
          ['两时刻相等', '线圈角速度相同，磁通量图线的斜率大小却不同。'],
          ['在 A、B 各想象一小段切线。', '斜率绝对值越大，每秒改变的磁通量就越多。'],
          '磁通量极值和感应电动势极值错开四分之一周期。写瞬时表达式前，先找计时起点。'
        )
      ),
      operate: bench(
        '同时控制电量和热量',
        tex`电流每 $60\ \mathrm{ms}$ 重复一次，先正向再反向。电热膜电阻恒为 $5.0\ \Omega$，开关时间忽略。下图在同一时间刻度下显示电流和电流的平方。`,
        {
          goal: '一个周期的净电量为零，同时发热 2.40 J。改变两段电流大小和切换时刻。',
          controls: [
            control('正向电流', ['+2 A', '+4 A', '+6 A'], 2),
            control('反向电流', ['−1 A', '−2 A', '−3 A']),
            control('正向持续时间', ['10 ms', '20 ms', '30 ms'], 2),
          ],
          picture: switcher,
          meters: (v) => {
            const a = program(v)
            return [
              ['正向电量', `+${a.qPlus} mC`],
              ['反向电量', `−${-a.qMinus} mC`],
              ['反向时长', `${60 - a.dt} ms`],
            ]
          },
          check: (v) => {
            const { net, heat } = program(v)
            if (net)
              return net > 0
                ? '正向电量偏多。看上图，缩短正向时间，或增大反向电流的大小。'
                : '反向电量偏多。保持一个周期不变，试着推迟切换时刻。'
            if (Math.abs(heat - 2.4) > 0.001)
              return heat < 2.4
                ? '正负电量已经相抵，但平方图下面积太小。试着把两段电流的大小按同一比例调高。'
                : '净电量已为零。下图的面积决定热量，两段电流可以同比例调低。'
            return true
          },
          hints: [
            '上图按符号算面积。正负两块等大，净电量才为零。',
            tex`下图两块都在横轴上方，热量 $Q=R(I_1^2t_1+I_2^2t_2)$。`,
            tex`时间用 ms 时，平方图下面积乘 $5\ \Omega$ 得到 mJ。目标是 2400 mJ。`,
          ],
          pass: '正向 4 A 持续 20 ms，反向 2 A 持续 40 ms。正负各 80 mC，净电量为零。两段分别发热 1.60 J 和 0.80 J。',
          submit: '开启除霜',
        }
      ),
      discover: lesson(
        '切掉负半周，什么变为一半',
        '甲为正弦电流，乙只去掉甲的负半周，正半周不变。两者分别通过同一电阻，比较一个完整周期。',
        diode,
        choose(
          '乙的有效值与甲的有效值之比是多少？',
          [tex`$1/\sqrt2$`, '热量减半，有效值的平方减半。'],
          [tex`$1/2$`, '乙导通的时间减半，平均发热功率减半。电流有效值还要开平方。'],
          ['1', '两个波形峰值相同，负半周保留与否会改变发热。'],
          ['正、负半周对热量的贡献相同。', '把两种波形各自等效为一段恒定直流，比较电流平方。'],
          tex`完整正弦波的有效值为 $I_m/\sqrt2$。只保留正半周时，按原周期计算的有效值为 $I_m/2$。`
        )
      ),
      derive: lesson(
        '从切割速度到平方平均',
        tex`线圈共 $N$ 匝，边长 $\ell$ 平行于转轴，另两边长 $b$，转轴穿过中心。磁场与转轴垂直。正法线转过 $\theta=\omega t$，图上以 n 标记法线。`,
        induction,
        choose(
          tex`在图示第一象限内，两条长为 $\ell$ 的边速率均为 $v=\omega b/2$。整只线圈电动势大小怎样写？`,
          [
            tex`$2NB\ell v\sin\theta$`,
            '两边相反方向运动，沿回路绕行时切割电动势相加。速度垂直磁场的分量为 v sin θ。',
          ],
          [tex`$NB\ell v\sin\theta$`, '只计入了一边。另一边也在切割，沿线圈绕向的贡献相同。'],
          [tex`$2NB\ell v\cos\theta$`, '法线沿磁场时，速度也沿磁场，切割分量应为零。'],
          ['先只看 A 边，过箭头末端向磁场方向作垂线。', '用速度的垂直分量写单边电动势，再考虑两边和匝数。'],
          tex`代入 $v=\omega b/2$，面积 $S=\ell b$。取正向使开始时电动势上升，有 $e=NBS\omega\sin(\omega t)$，峰值为 $NBS\omega$。`
        ),
        choose(
          tex`纯电阻中有正弦电流 $i=I_m\sin(\omega t)$。相隔 $T/4$ 的两时刻，电流平方的和是多少？`,
          [tex`$I_m^2$`, '两个平方分别含同一角度的正弦平方和余弦平方。'],
          [tex`$I_m^2/2$`, '这是这两个平方的平均值，题目问它们的和。'],
          ['随起点改变', '相隔四分之一周期，对应相位相差九十度。一个增大时另一个恰好补足。'],
          [tex`$\omega T/4=\pi/2$。`, tex`$\sin(x+\pi/2)=\cos x$，再用平方和恒等式。`],
          tex`一个周期内可把第一、二个四分之一周期逐点配对，后两段同理。因此平方的平均为 $I_m^2/2$。等热量的直流电流为 $I_m/\sqrt2$。`
        )
      ),
      guide: lesson(
        '带内阻的交流发电机遇到单向阀',
        tex`100 匝线圈，每匝磁通量 $\Phi=1.0\times10^{-3}\cos(200t)\ \mathrm{Wb}$，$t$ 用秒。内阻 $2\ \Omega$，外部串联 $8\ \Omega$ 加热器与理想二极管。它只让正半周电流通过，导通时压降为零，忽略自感。`,
        heating,
        fill(
          '加热器中的电流峰值是多少？',
          2,
          'A',
          '峰值电动势要乘匝数和角速度，再除以整个通路的电阻。',
          [tex`单匝磁通量峰值等于 $BS$。`, tex`电动势峰值为 $N\omega\Phi_m$，导通时总电阻取 $R+r$。`],
          tex`$E_m=100\times200\times10^{-3}\ \mathrm V=20\ \mathrm V$。峰值时二极管导通，$I_m=20/(8+2)=2\ \mathrm A$。`
        ),
        fill(
          '按整个周期计，加热器中电流的有效值是多少？',
          1,
          'A',
          '不能直接将峰值除以根号二。一个周期内还有一半时间无电流。',
          ['先想象去掉二极管时，电流平方的平均值。', '实际正半周不变，负半周贡献归零。把平方平均值再减半。'],
          tex`$\overline{i^2}=I_m^2/4$，故 $I_{\text{有效}}=I_m/2=1\ \mathrm A$。`
        ),
        fill(
          '加热器的平均发热功率是多少？',
          8,
          'W',
          '有效值已经把未导通时段算在内，只取外接加热器的电阻。',
          ['发热功率用有效值的平方乘电阻。', '内阻的发热不归入加热器。'],
          tex`$P=I_{\text{有效}}^2R=1^2\times8\ \mathrm W=8\ \mathrm W$。若去掉理想二极管，平均发热功率增为 16 W。`
        )
      ),
    }
  }

  {
    const up = [3, 4, 7],
      down = [4, 5, 10]
    function distribution([a, b, j]) {
      const k = up[a],
        m = down[b],
        users = j + 1
      const send = 36 * k,
        reflected = (12 * m * m) / users
      const current = send / (20 + reflected)
      const receive = current * reflected,
        volts = receive / m
      return {
        k,
        m,
        users,
        send,
        receive,
        current,
        volts,
        loss: 20 * current ** 2,
        power: (users * volts ** 2) / 12,
      }
    }
    function coast(loads, win) {
      // Two circuit towers sit on opposite cliffs. The bays below are lit
      // only after their corresponding heater is connected.
      let art = pixels((q) => {
        const strips = ['#2e4365', '#42597d', '#63718f', '#9f8698', '#d89a8d', '#efb28d']
        strips.forEach((c, j) => q(c, 7, 6 + 11 * j, 346, 11))
        for (let j = -9; j < 9; j++) {
          const d = 2 * Math.floor(Math.sqrt(81 - j * j))
          q('#ffdd9c', 173 - d, 47 + 2 * j, 2 * d, 2)
        }
        for (let j = 0; j < 23; j++)
          q(j % 2 ? ice : light, 12 + ((j * 43) % 334), 8 + ((j * 7) % 21), j % 4 ? 1 : 2, 1)
        for (let x = 8; x < 352; x += 3) {
          const h = Math.round(
            3 + (18 * (Math.sin(0.037 * x) + 1)) / 2 + 4 * Math.cos(0.09 * x) + 2 * Math.cos(0.33 * x)
          )
          q('#665e78', x, 72 - h, 4, h)
          const z = Math.floor(1 + Math.max(0, 14 * Math.sin(0.04 * x - 0.9) + 3 * Math.cos(0.23 * x)))
          q('#374d6b', x, 72 - z, 4, z)
        }
        q('#183b54', 7, 72, 346, 22)
        for (let j = 0; j < 49; j++)
          q(j % 3 ? '#49748c' : '#455e81', 9 + ((j * 41) % 312), 72 + ((j * 3) % 19), (j % 7) + 8, 1)
        for (let j = 0; j < 6; j++) q(j % 2 ? peach : '#d79888', 157 + (j % 3) * 4, 72 + 3 * j, 33 - 3 * j, 2)
        for (let j = 0; j < 2; j++) {
          for (let k = 0; k < 12; k++) {
            const w = 74 + (j ? 33 : 0) - k * 3 - (k % 3) * 2
            q('#1a3042', j ? 353 - w : 7, 70 + 2 * k, w, 2)
            q('#3d5362', j ? 353 - w : 7 + w - 6, 70 + 2 * k, 4, 1)
          }
          q('#9cd59e', j ? 246 : 7, 68, j ? 107 : 74, 3)
        }
        q(ink, 13, 48, 28, 21)
        q(ice, 17, 51, 21, 4)
        q('#c88468', 22, 35, 7, 13)
        q(ink, 20, 33, 11, 4)
        for (let j = 0; j < 3; j++) q(sun, 17 + 7 * j, 59, 4, 7)
        for (let j = 0; j < 3; j++) {
          const x = 289 + 21 * j
          q(ink, x, 53, 18, 16)
          q('#ab694e', x - 1, 50, 20, 4)
          q(peach, x + 2, 48, 13, 2)
          q(j < loads ? (win ? sun : peach) : '#506b7e', x + 3, 57, 12, 8)
          q(ink, x + 8, 57, 2, 8)
        }
      })
      for (const x of [64, 266]) {
        art += p(
          `M${x - 11} 68L${x} 14L${x + 11} 68M${x - 7} 48l16 20M${x + 7} 48l-16 20M${x - 4} 34l11 14h-14l11-14Z`,
          '#172f43',
          2
        )
        art +=
          shelf(x - 16, 22, x + 16, 5, 'slate') +
          shelf(x - 19, 32, x + 19, 5, 'slate') +
          ball(x, 14, 3, 'rose')
      }
      for (let j = 0; j < 2; j++)
        art += p(
          `M35 ${45 + j * 7}L64 ${24 + j * 11}Q165 ${67 + j * 8} 266 ${24 + j * 11}L298 ${47 + j * 7}`,
          '#10273e',
          1.6
        )
      return art
    }
    function transmission(v, done) {
      const { k, m, users, current } = distribution(v)
      let art =
        coast(users, done) +
        caption(39, 117, '36 V', teal) +
        t(155, 117, '往返 20 Ω', gray) +
        t(303, 117, '每台 12 Ω', gray)
      const a = 75,
        b = 231,
        y = 138,
        h = 56,
        z = y + h
      art += branch(`M57 ${y}H22V${z}H57M93 ${y}H213M93 ${z}H213`)
      art += acSource(22, y + h / 2) + transformer(a, y, h, 1, k) + transformer(b, y, h, m, 1)
      art += resistor(154, y, '10 Ω', 52) + resistor(154, z, '10 Ω', 52)
      for (let j = 0; j < users; j++) {
        const u = 272 + 34 * j
        art += branch(`M${j ? u - 34 : b + 18} ${y}H${u}V${z}H${j ? u - 34 : b + 18}`)
        art += resistor(u, y + h / 2, '', 31, true, teal)
        if (j) art += node(u - 34, y) + node(u - 34, z)
      }
      art += t(a, 224, `1 ∶ ${k}`, brick) + t(b, 224, `${m} ∶ 1`, brick) + t(310, 224, `${users} 台`)
      art += label(154, 171, `${rounded(current, 3)} A`, teal)
      return plate(
        `发电端三十六伏交流。升压匝数比一比 ${k}，线路为两根各十欧的导线，降压匝数比 ${m} 比一，右侧并联 ${users} 台加热器。线圈画法只表示连接，以标注的匝数比为准。`,
        art,
        241
      )
    }
    function taps(_, done) {
      const x = 182
      let art =
        branch('M164 55H64V160H164M200 55H301V160H200') +
        transformer(x, 55, 105, 4, 8) +
        acSource(64, 107) +
        meter(301, 108, 'V', blue)
      art += t(64, 34, '6 V') + t(141, 111, 'N') + t(221, 111, '2N') + caption(278, 34, '理想交流表')
      if (done) art += label(290, 185, '12 V', teal) + caption(112, 186, '原线圈 I = 0', teal)
      return plate('理想变压器原线圈接正弦交流电源，副线圈只接理想交流电压表，匝数比一比二。', art, 202)
    }
    function dropout(_, done) {
      let art = rep(2, (j) => {
        const y = 54 + 83 * j,
          col = j ? teal : blue
        let row =
          caption(25, y + 5, j ? '乙' : '甲', col) +
          panel(54, y - 19, 58, 38, j ? 'jade' : 'azure') +
          caption(83, y + 5, j ? '2U' : 'U', white)
        row +=
          l(112, y, 242, y, ink, 3) +
          resistor(179, y, 'R', 51) +
          panel(244, y - 19, 87, 38, 'slate') +
          t(287, y + 5, done ? (j ? '损耗 ¼' : '损耗 1') : '收电端', white)
        if (done) row += label(178, y - 20, j ? 'I / 2' : 'I', col)
        return row
      })
      art += caption(180, 195, '两次送端功率相同 · 单线图', gray)
      return plate('同一线路两次送电，送端功率相同，送端电压分别为 U 和二倍 U。总电阻以 R 表示。', art, 211)
    }
    function flux(i, done) {
      if (i === 2) {
        let art =
          branch('M63 45H296V154H63Z') +
          acSource(63, 100) +
          resistor(180, 45, 'R / 2', 59) +
          resistor(180, 154, 'R / 2', 59) +
          resistor(296, 100, '', 52, true)
        art += label(29, 103, 'Uₛ', blue) + t(256, 106, 'Uᵣ', teal) + label(104, 34, 'I')
        if (done) art += caption(174, 192, '压降 I R · 损耗 I²R', brick)
        return plate(
          '单独看往返线路，两根线各有一半电阻。送端电压为 Uₛ，末端接等效电阻，其电压为 Uᵣ。',
          art,
          209
        )
      }
      let art =
        branch('M164 43H57V150H164M200 43H303V150H200') +
        transformer(182, 43, 107, 8, 4) +
        acSource(57, 97) +
        resistor(303, 97, 'R', 52, true) +
        label(137, 103, '2N', rust) +
        label(224, 103, 'N', teal)
      art += t(60, 27, 'U₁') + t(296, 27, 'U₂')
      if (!i) art += caption(180, 186, done ? '每匝电压相同' : '两边每匝磁通量相同', teal)
      else {
        art += label(104, 68, 'I₁', rust) + label(255, 68, 'I₂', teal)
        if (done) art += caption(180, 186, '输入功率 = 输出功率', teal)
      }
      return plate('原副匝数比二比一，理想变压器副线圈接一个纯电阻。', art, 203)
    }
    function dual(i, done) {
      const removed = i === 3
      let art = branch('M147 42H31V185H147M183 31H292V96H183')
      art +=
        acSource(31, 115) +
        resistor(86, 42, '10 Ω') +
        resistor(292, 63.5, '', 35, true) +
        label(325, 69, '10 Ω')
      art +=
        coil(147, 42, 11, 13, ink, 90) + l(163, 24, 163, 203, gray, 2.5) + l(168, 24, 168, 203, gray, 2.5)
      art += coil(183, 96, 5, 13, teal, -90) + coil(183, 188, 3, 20, teal, -90)
      art +=
        branch('M183 128H237M260 128H292V188H183') +
        branch(`M237 128L260 ${removed ? 112 : 128}`, removed ? brick : ink) +
        connector(237, 128) +
        connector(260, 128) +
        resistor(292, 158, '', 31, true) +
        label(325, 164, '5 Ω')
      art +=
        label(104, 116, '500 匝') +
        label(225, 52, '100 匝') +
        label(221, 152, '50 匝') +
        t(313, 29, '甲') +
        t(313, 127, '乙')
      art += label(232, 84, removed ? (done ? '20.38 V' : 'U′') : '20 V', blue)
      if (i > 0 || done) art += label(222, 177, removed ? '断开' : '10 V', teal)
      if (i > 1 || (done && i === 1)) art += label(89, 69, removed ? 'I′' : '0.60 A', brick)
      if (i === 3 || (done && i === 2)) art += label(67, 157, '106 V', brick)
      if (i === 3 && done) art += caption(180, 222, '线路压降减小 · 甲端电压升高', teal)
      return plate(
        `电源与十欧线路电阻串联后接理想变压器五百匝原线圈。甲副线圈一百匝接十欧电阻，乙副线圈五十匝接五欧电阻。乙的开关${removed ? '断开' : '闭合'}。线圈图形只表示接线，匝数读标注。`,
        art,
        237
      )
    }
    islandMissions['P20-2'] = {
      title: '双岸输电桥',
      crew: 'cell',
      brief: '让海湾东岸的加热器足额工作，同时减少线路发热。',
      intro:
        '东岸电缆修复了，送电途中却损失了不少热量。西岸电源电压固定，两岸都能调匝数。用户增加时，线路压降也会跟着变。',
      observe: lesson(
        '只接电压表时，副线圈有电压吗',
        '理想变压器原副匝数比为 1∶2。原线圈接 6 V 正弦交流电源，副线圈只接理想交流电压表，均用有效值。',
        taps,
        choose(
          '电压表读数和原线圈电流分别如何？',
          ['12 V，原线圈电流为零', '变化的磁通量使副线圈有电压。理想表不取电流，理想变压器的输入功率为零。'],
          ['0 V，原线圈电流为零', '开路使副线圈电流为零，但每一匝仍有感应电动势。'],
          [
            '12 V，原线圈必有负载电流',
            '理想电压表电阻无穷大，忽略励磁电流和损耗时，不需要原线圈提供负载电流。',
          ],
          ['先用匝数比判断开路电压。', '再看理想电压表是否消耗功率。此处按高中理想变压器模型。'],
          '理想模型忽略励磁电流。实际变压器空载时仍有少量输入电流，副线圈也能测到电压。'
        )
      ),
      operate: bench(
        '给两岸各选一组抽头',
        tex`西岸电源恒为 $36\ \mathrm V$ 正弦交流。升、降压变压器都理想，线路往返共 $20\ \Omega$。东岸各加热器并联，每台恒为 $12\ \Omega$。匝数比看标注，电表读有效值。`,
        {
          goal: '用户端电压 24 V，加热器总功率 144 W，往返线路损耗不超过 8 W。三项同时达标。',
          controls: [
            control('升压原副匝数比', ['1 ∶ 3', '1 ∶ 4', '1 ∶ 7']),
            control('降压原副匝数比', ['4 ∶ 1', '5 ∶ 1', '10 ∶ 1']),
            control('接入的加热器', ['1 台', '2 台', '3 台']),
          ],
          picture: transmission,
          meters: (v) => {
            const a = distribution(v)
            return [
              ['送端电压', `${rounded(a.send)} V`],
              ['收端电压', `${rounded(a.receive)} V`],
              ['用户电压', `${rounded(a.volts)} V`],
            ]
          },
          check: (v) => {
            const { users, volts, loss } = distribution(v)
            if (users !== 3) return '先按额定电压算一台的功率。别用当前欠压或过压的读数决定需要几台。'
            if (Math.abs(volts - 24) > 0.001)
              return volts < 24
                ? '用户电压偏低。升高送端电压，或切换降压比再看线路压降。'
                : '用户电压偏高。降压倍数还要考虑线路上损失的电压。'
            return loss > 8
              ? '电压与总功率都正确，线路电流偏大。要让同样的功率到东岸，可尝试让两岸都用更高的线路电压。'
              : true
          },
          hints: [
            tex`按 $P=U^2/R$ 先确定并联台数。`,
            tex`用户电流合计 $144/24=6\ \mathrm A$。降压匝数比为 $m:1$ 时，线路电流为 $6/m$。`,
            tex`用 $20I^2$ 选出损耗合格的比值，再把 $20I$ 加到 $24m$ 上找送端电压。`,
          ],
          pass: '三台并联。东岸 10∶1，收端 240 V，线路电流 0.60 A，压降 12 V。西岸 1∶7，送端 252 V，损耗仅 7.2 W。',
          submit: '接通两岸',
        }
      ),
      discover: lesson(
        '什么时候能说升压一倍，损耗降到四分之一',
        '两次通过同一线路给纯电阻负载输电，送端功率均保持 P，负载阻值可调。乙的送端电压为甲的两倍。',
        dropout,
        choose(
          '乙的线路损耗功率是甲的几倍？',
          ['四分之一', '送端功率不变，电压加倍时线路电流减半，电流平方变为四分之一。'],
          ['二分之一', '减半的是线路电流和线路压降。线路发热还要乘一次线路电流。'],
          ['四倍', '不能把送端电压直接代入线路电阻的发热式。只有线路压降加在这部分电阻上。'],
          ['用送端功率和送端电压确定线路电流。', '两次总电阻相同，比较线路电流的平方。'],
          tex`固定送端功率且为纯电阻负载时，$P_{\text{损}}=(P/U_{\text{送}})^2R_{\text{线}}$。如果用户电阻和两端匝数比都固定，直接提高电源电压会使电流增大。`
        )
      ),
      derive: lesson(
        '把每个端口的电压、电流配对',
        '先看一台原副匝数比为 2∶1 的理想变压器，只接一个纯电阻。再单独取出输电线分析。',
        flux,
        choose(
          '两只线圈每匝穿过相同的变化磁通量。副线圈输出电压是多少？',
          ['原线圈电压的一半', '每匝感应电动势相同，串联匝数减半，总电压随之减半。'],
          ['原线圈电压的两倍', '副线圈匝数更少。电压比与匝数比同向。'],
          ['要知道负载阻值才能确定', '在理想变压器原线圈端电压固定时，输出电压由匝数比决定。'],
          ['先只比较一匝的感应电动势。', '同一只线圈内，各匝电动势同向串联。'],
          tex`端电压取有效值，$U_1/U_2=n_1/n_2$。远距离输电时，降压器原线圈端电压还要从送端电压中扣除线路压降。`
        ),
        choose(
          '图中副线圈向纯电阻提供电流。原线圈电流大小是多少？',
          ['副线圈电流的一半', '原线圈电压是两倍，同一功率需要的电流是一半。'],
          ['副线圈电流的两倍', '电流比与匝数比相反。理想变压器不额外提供能量。'],
          ['两边电流相等', '两绕组电路彼此绝缘，能量由变化的磁场耦合传递。'],
          ['忽略损耗，输入和输出平均功率相同。', tex`写出 $U_1I_1=U_2I_2$。`],
          tex`只有一组副线圈时，$I_1/I_2=n_2/n_1$。若有多组纯电阻输出，应先把各支路功率相加。`
        ),
        choose(
          tex`把末端等效为纯电阻，往返线路总电阻为 $R$。哪一组关系同时正确？`,
          [
            tex`$\Delta U=IR$，$P_{\text{损}}=I^2R$`,
            '两根线流过同样的电流，要把各段压降和发热功率分别相加。',
          ],
          [tex`$\Delta U=IR/2$，$P_{\text{损}}=I^2R/2$`, '只计了一根线，回程导线也有压降。'],
          [
            tex`$\Delta U=U_{\text{送}}$，$P_{\text{损}}=U_{\text{送}}^2/R$`,
            '若送端电压全落在线路上，末端用户就没有电压了。',
          ],
          ['从送端到末端再沿回线返回，电流经过两段导线。', '发热只用导线自己的电压降和通过它的电流。'],
          tex`线路损耗还可写为 $I\Delta U=P_{\text{送}}-P_{\text{收}}$。送端电压与线路压降分属不同位置。`
        )
      ),
      guide: lesson(
        '两组副线圈共用一条供电线',
        '一台理想变压器的原线圈为 500 匝，两组副线圈分别为 100 匝和 50 匝。电源串联 10 Ω 的线路总电阻。乙闭合时甲端测得 20 V。电源端正弦电压有效值保持不变。',
        dual,
        fill(
          '乙闭合时，乙端电压是多少？',
          10,
          'V',
          '两只副线圈的每匝电压相同。甲的 20 V 对应 100 匝。',
          ['先算副线圈的每匝电压。', '乙的匝数只有甲的一半。'],
          tex`$U_\text{乙}=20\times50/100=10\ \mathrm V$。原线圈端电压同时为 $100\ \mathrm V$。`
        ),
        fill(
          '乙闭合时，线路电流是多少？',
          0.6,
          'A',
          '电源同时向甲、乙供电，先加功率，不能直接相加两路电流。',
          [tex`甲、乙分别用 $U^2/R$。`, '总输出功率等于输入功率，再除以原线圈的端电压。'],
          tex`甲、乙功率分别为 $40\ \mathrm W$ 和 $20\ \mathrm W$。原线圈电流 $I=60/100=0.60\ \mathrm A$，也就是线路电流。`
        ),
        fill(
          '电源电压有效值是多少？',
          106,
          'V',
          '原线圈的 100 V 在供电线之后，线路上还有压降。',
          ['线路的 10 Ω 只流过原线圈电流。', '沿供电方向，送端电压等于收端电压加压降。'],
          tex`线路压降 $0.60\times10=6\ \mathrm V$，电源电压 $100+6=106\ \mathrm V$。`
        ),
        choose(
          '现在只断开乙，保持电源电压不变。稳态时甲的功率怎样变？',
          ['增大', '负载减少，原线圈所接等效电阻增大，线路电流减小。线路压降随之减小，原线圈端电压升高。'],
          ['保持不变', '固定的是电源电压。原线圈与电源之间还串联了线路电阻。'],
          ['减小', '线路电流减小，线路分得的电压也减小，留给变压器的电压反而更多。'],
          [
            '若暂时保持原线圈端电压不变，移除乙会减少负载功率。',
            '所以变压器输入等效电阻变大，沿串联电路判断分压。',
          ],
          tex`断开后等效负载为 $(500/100)^2\times10=250\ \Omega$，原线圈得 $106\times250/260\approx101.9\ \mathrm V$。甲的电压略高于 20 V，功率增加。`
        )
      ),
    }
  }

  // P21 · Oscillation, tuning and echo ranging
  {
    const parts = [0.5, 1, 2]
    function oscillate([a, b, s]) {
      const L = parts[a] * 0.001,
        C = parts[b] * 1e-6,
        V = s ? 12 : -12
      const T = 2 * Math.PI * Math.sqrt(L * C) * 1e6,
        I = V * Math.sqrt(C / L)
      return { T, I, W: C * V * V * 5e5, dir: Math.sign(V) }
    }
    function capacitor(x, y, n, q, w = 68) {
      return rep(2, (j) => {
        const z = y - 16 + j * 23,
          sign = j ? -q : q
        return (
          panel(x - w / 2, z, w, 9, !q ? 'slate' : sign > 0 ? 'clay' : 'azure') +
          (q ? rep(n, (k) => mark(x - w / 2 + ((k + 0.5) * w) / n, z + 4.4, sign, ink, 3)) : '')
        )
      })
    }
    function resonator(x, y, h, w, n, q, turns = 6) {
      const mid = y + h / 2,
        part = (h - 28) / turns
      return (
        branch(`M${x} ${mid - 16}V${y}H${x + w}V${y + 14}M${x + w} ${y + h - 14}V${y + h}H${x}V${mid + 16}`) +
        coil(x + w, y + 14, turns, part, ink, 90) +
        capacitor(x, mid, n, q)
      )
    }
    function start(v, done) {
      const { T, I, dir } = oscillate(v)
      const x = 47,
        y = 178,
        w = 264,
        k = 56
      let art =
        resonator(57, 30, 82, 98, 2 * 2 ** v[1], dir, 3 + v[0] * 2) +
        caption(115, 19, '初始状态') +
        label(114, 76, '12 V')
      art += t(250, 23, '在 3T/4 时刻', gray) + panel(215, 36, 84, 75, 'slate') + r(220, 41, 74, 65, ice)
      art += l(242, 46, 242, 100, light, 1.8) + coil(262, 48, 5, 10, ink, 90)
      art +=
        arrow(242, dir > 0 ? 95 : 49, 242, dir > 0 ? 49 : 95, teal, 3) +
        t(321, 77, dir > 0 ? '向上' : '向下', teal)
      art += grid(x, y - 44, w, 88, w / 4, 22) + axis(x, y, 322, 126, 't', 'i', 224)
      art += curve((u) => [x + u, y - k * I * Math.sin((u / w) * 2 * Math.PI)], 0, w, teal, 2.6, 96)
      art += dash(x + w * 0.75, 132, x + w * 0.75, 222, brick) + dot(x + w * 0.75, y + k * I, 4.3, brick)
      art += t(x, 241, '0') + t(x + w * 0.75, 241, '3T/4', brick) + t(x + w, 241, 'T')
      art += caption(111, 241, done ? '约 0.38 A' : '向下为正', teal)
      return plate(
        `左侧为起振时刻，上极板带${dir > 0 ? '正' : '负'}电。右侧为该回路四分之三周期时的线圈电流，下图按周期画出一个完整振荡。`,
        art,
        257
      )
    }
    function discharge(_, done) {
      let art = resonator(93, 38, 130, 169, 5, 1, 8) + caption(91, 23, '上极板带正电')
      art += t(195, 106, 'I₀ = 0', gray)
      if (done)
        art +=
          arrow(157, 38, 225, 38, teal, 2.6) +
          arrow(300, 69, 300, 138, teal, 2.6) +
          caption(179, 200, '刚开始放电 · 顺时针', teal)
      return plate('理想 LC 回路，左侧为电容器，上极板带正电，右侧为电感。初始电流为零。', art, 219)
    }
    function halves(_, done) {
      let art = rep(2, (j) => {
        const x = 52 + 178 * j
        return (
          resonator(x, 52, 109, 94, 4, j ? -1 : 1, 7) +
          caption(x + 47, 28, j ? '半周期后' : '起振时') +
          label(x + 49, 111, 'i = 0', gray)
        )
      })
      if (done) art += caption(180, 195, '电场能相等 · 极性相反', teal)
      return plate('同一回路相隔半个周期，初始上板带正电，半周期后上板带负电，电流均为零。', art, 214)
    }
    function budget(i, done) {
      if (!i) {
        let art = axis(55, 166, 320, 20, 'q', 'U') + l(55, 166, 264, 47, teal, 2.8)
        art += dash(55, 47, 264, 47) + dash(264, 47, 264, 166) + t(31, 53, 'Uₘ') + t(264, 191, 'Qₘ')
        if (done)
          art += p('M55 166L264 47V166Z', teal, 1.4, '#b8e7d5aa') + label(195, 140, '存入的能量', teal)
        return plate('理想电容器从零缓慢充电，电压随电荷量线性增大到峰值。', art, 207)
      }
      let art = caption(180, 31, '理想 LC 回路的两个时刻')
      art += resonator(55, 60, 93, 88, 5, 1) + resonator(234, 60, 93, 88, 0, 0)
      art += arrow(344, 87, 344, 132, brick, 2.5) + label(101, 111, 'I = 0') + label(281, 111, 'U = 0')
      art += t(96, 181, 'U = Uₘ', teal) + t(276, 181, '|I| = Iₘ', brick)
      if (done) art += caption(180, 214, '电场能峰值 = 磁场能峰值', teal)
      return plate('左图电容器上的电压最大，电流为零。右图电压降到零，电流大小最大。', art, 229)
    }
    function equalize(i, done) {
      const moved = i > 0 || done
      const reverse = i === 3 && done
      let art = branch('M66 88V44H143M215 44H291V88M66 120V169H291V120') + coil(143, 44, 6, 12)
      art += capacitor(66, 104, 3, 1, 83) + capacitor(291, 104, 3, moved ? 1 : 0, 83)
      art += label(66, 29, '甲 9 μF') + label(291, 29, '乙 7 μF') + label(179, 23, '2.8 mH', gray)
      if (!moved) art += label(106, 146, '8 V', brick) + label(249, 146, '0 V', blue)
      else if (reverse) art += label(106, 146, '1 V', brick) + label(249, 146, '9 V', blue)
      else {
        art +=
          arrow(141, 68, 219, 68, teal, 2.5) + label(180, 91, i === 2 && done ? '0.30 A' : 'i 最大', teal)
        art += label(106, 146, '4.5 V', brick) + label(249, 146, '4.5 V', brick)
      }
      if ((i === 1 && done) || i === 2)
        art += r(95, 183, 170, 8, line) + r(95, 183, 95.625, 8, honey) + r(190.625, 183, 74.375, 8, teal)
      if (i === 3 && !done) art += caption(180, 207, '电流接下来还会向右流', teal)
      else if ((i === 1 && done) || i === 2)
        art += caption(107, 211, '电场 162 μJ', brick) + caption(246, 211, '磁场 126 μJ', teal)
      else art += caption(180, 207, reverse ? '下一次电流为零' : '上极板电荷量合计不变', gray)
      return plate(
        '两只电容器下极板由导线相连，上极板由电感相连。正负号表示极性，电荷量以题中数据为准。',
        art,
        224
      )
    }
    islandMissions['P21-1'] = {
      title: '磁锁起振舱',
      crew: 'cell',
      brief: '选定电感、电容和充电极性，让磁锁按时向下通流。',
      intro:
        '修复艇的磁锁要在第三个四分之一周期末释放。只接通一次预先充电的电容器，用无损振荡让线圈按时产生指定方向的电流。',
      observe: lesson(
        '刚起振，电流往哪边建立',
        '电容器上极板带正电，下极板带等量负电。刚接成理想 LC 回路时电流为零。',
        discharge,
        choose(
          '刚接通后的一小段时间内，从图的正面看，线圈中的电流方向如何？',
          ['沿右边支路向下', '放电时正电荷从上极板沿外电路流出，经线圈回到下极板。'],
          ['沿右边支路向上', '这与正电荷的定向移动方向相反。要区分电流与金属中电子的移动。'],
          ['始终为零', '线圈会阻碍电流突变，但电容器的电压能让电流逐渐建立。'],
          ['看左侧两块极板，找出最初电势较高的一块。', '按正电荷流动方向，从高电势板沿导线出发。'],
          '上板正电荷量先减小，电容器的电场能转为线圈的磁场能。电流在电容器第一次放电完毕时达到峰值。'
        )
      ),
      operate: bench(
        '把峰值赶到开锁时刻',
        tex`图左电容器起振前充到 $12\ \mathrm V$，线圈电流为零。随后只有理想 LC 回路。以线圈电流向下为正，每幅波形横向都取自己的一个周期。`,
        {
          goal: '周期在 198 至 200 μs 之间，电流峰值大小在 0.36 至 0.40 A 之间。经过 3T/4 时，线圈电流要向下。',
          controls: [
            control('线圈电感', ['0.50 mH', '1.0 mH', '2.0 mH']),
            control('电容', ['0.50 μF', '1.0 μF', '2.0 μF'], 2),
            control('起振前上极板', ['带负电', '带正电'], 1),
          ],
          picture: start,
          meters: (v) => {
            const { T, W } = oscillate(v)
            return [
              ['振荡周期', `${rounded(T)} μs`],
              ['总能量', `${rounded(W, 1)} μJ`],
            ]
          },
          check: (v) => {
            const { T, I } = oscillate(v)
            if (T < 198 || T > 200)
              return T < 198
                ? '振荡过快。增大电感或电容，观察周期怎样改变。'
                : '振荡过慢。周期由电感与电容的乘积决定，先缩小这个乘积。'
            if (Math.abs(I) < 0.36 || Math.abs(I) > 0.4)
              return Math.abs(I) < 0.36
                ? '周期已满足，电流不足。保持乘积不变，调大电容同时减小电感。'
                : '周期已满足，峰值偏大。保持乘积不变，把电容调小并把电感调大。'
            return I > 0
              ? '大小和时刻都合格，方向反了。第三个四分之一周期末，电流方向与第一个四分之一周期末相反。'
              : true
          },
          hints: [
            tex`由 $T=2\pi\sqrt{LC}$ 先找出周期相同的几组。`,
            tex`峰值时电场能全部转成磁场能，$LI_m^2=CU_m^2$。`,
            '要在 3T/4 向下，就要在 T/4 向上。哪块极板起初应当带正电？',
          ],
          pass: '电感 1.0 mH，电容 1.0 μF，周期约 198.69 μs。总能量 72 μJ，峰值约 0.379 A。上板起初带负电，3T/4 时电流向下。',
          submit: '触发磁锁',
        }
      ),
      discover: lesson(
        '为什么能量表比电流表多重复一次',
        '从电容器上极板带正电的峰值开始，图中比较相隔半个周期的两个状态。',
        halves,
        choose(
          '从初态到图中第二个状态，哪一项回到了初始数值？',
          ['电容器电场能', '电压反号但大小相同。电场能与电压的平方成正比。'],
          ['上极板带符号的电荷量', '两次电荷量大小相同，符号已经反转。'],
          ['电容器上板相对下板的电压', '上板由高电势变为低电势，这个电压反号。'],
          ['给电容器电压规定从上极板到下极板的正方向。', '比较带符号的电压和电压的平方。'],
          tex`相隔 $T/2$ 时，电压和电流都反号。电场能和磁场能只含平方，变化周期都是 $T/2$。`
        )
      ),
      derive: lesson(
        '沿着能量追电流峰值',
        '先从电压随电荷量的图线求电容器储能。再把这份能量交给线圈，忽略电阻和辐射。',
        budget,
        choose(
          tex`给电容器从零缓慢充电。每转移一小份电荷 $\Delta q$ 需做功约 $U\Delta q$。充到 $U_m$ 的总功是多少？`,
          [tex`$CU_m^2/2$`, '图线下的三角形面积为峰值电压乘峰值电荷量的一半。'],
          [tex`$CU_m^2$`, '电压从零线性上升，不能把最后的电压用于每一小份电荷。'],
          [tex`$CU_m$`, '这是峰值电荷量，单位库仑。能量还需要乘相应的平均电压。'],
          ['把许多窄条的面积拼起来。', tex`三角形的底 $Q_m=CU_m$，高为 $U_m$。`],
          tex`理想电容器储能 $W_C=CU^2/2$。图像的横轴是电荷量，纵轴是电压，面积单位为焦耳。`
        ),
        choose(
          tex`放电到电容器电压为零时，线圈的磁场能为 $LI_m^2/2$。最大电流如何表示？`,
          [tex`$I_m=U_m\sqrt{C/L}$`, '令两个能量峰值相等，再对电流平方开根号。'],
          [tex`$I_m=U_m\sqrt{L/C}$`, '在电容和初始电压不变时，电感越大，用较小的电流就能储下同样的能量。'],
          [
            '电容器电压为零，最大电流也为零',
            '电压为零时，能量储存在线圈的磁场中。自感使电流继续给电容器反向充电。',
          ],
          ['两幅图的总能量相同。', tex`由 $CU_m^2=LI_m^2$ 单独求 $I_m$。`],
          tex`总能量 $CU^2/2+LI^2/2$ 守恒。周期看乘积 $LC$，峰值在起振电压一定时看比值 $C/L$。`
        )
      ),
      guide: lesson(
        '两只电容器都能放空吗',
        tex`甲、乙的下极板直接相连，上极板经 $2.8\ \mathrm{mH}$ 理想电感相连。初始甲为 8 V、上板带正电，乙未充电，电流为零。两上板的总电荷量守恒。当上板间电压差首次为零时，电流最大。电压均为上板相对下板的电压，板上符号只标极性。`,
        equalize,
        fill(
          '电流最大时，两电容器的共同电压是多少？',
          4.5,
          'V',
          '上板总电荷量不为零。两只电容器的电容不同，不能直接取电压平均值。',
          ['最初电荷量只在甲的上板。', tex`电压相等时 $(C_\text{甲}+C_\text{乙})U=C_\text{甲}U_0$。`],
          tex`两上板合计 $9\times8=72\ \mu\mathrm C$。电压相等时 $U=72/(9+7)=4.5\ \mathrm V$。`
        ),
        fill(
          '这时线圈的磁场能是多少？',
          126,
          'μJ',
          '两只电容器仍然带电。线圈只得到电场能减少的部分。',
          [
            '用 μF 和 V 计算，电场能的单位就是 μJ。',
            '先求起始的 9 μF 储能，再扣除共同电压下两只电容器的储能。',
          ],
          tex`初始能量为 $9\times8^2/2=288\ \mu\mathrm J$。此时电场能为 $16\times4.5^2/2=162\ \mu\mathrm J$，余下 $126\ \mu\mathrm J$。`
        ),
        fill(
          '线圈中的最大电流是多少？',
          0.3,
          'A',
          '将磁场能和电感分别换为焦耳和亨，求峰值时需要开平方。',
          ['只取线圈获得的那一份能量。', tex`$I_m^2=2W_L/L$。`],
          tex`$I_m=\sqrt{2\times126\times10^{-6}/(2.8\times10^{-3})}\ \mathrm A=0.30\ \mathrm A$。`
        ),
        choose(
          '过了这一刻，电流继续向右。下一次电流降至零时，哪一组电压可能出现？',
          ['甲 1 V，乙 9 V', '上板电荷量合计仍为 72 μC，两电容器电场能合计回到 288 μJ。'],
          ['甲 4.5 V，乙 4.5 V', '这一组电压对应的是电流峰值。如果电流为零，就有一部分能量不知去向。'],
          ['甲 0 V，乙 8 V', '两只电容器容量不同，交换电压不能同时保持总电荷量和总能量。'],
          ['电流为零时，能量都以电场能的形式存在。', '用电荷守恒先排一项，再用能量守恒核对剩下两项。'],
          tex`$9\times1+7\times9=72$，$(9\times1^2+7\times9^2)/2=288$。乙的电压能超过初始的 8 V，电荷和能量依然守恒。`
        )
      ),
    }
  }

  {
    const caps = [16, 25, 100],
      reset = [60, 66, 80],
      windows = [33, 63, 65]
    function tuner([a, b, c]) {
      const f0 = 15 * Math.sqrt(100 / caps[a]),
        T = reset[b],
        lo = windows[c],
        hi = lo + 5
      const active = (t) => (f0 === 30 ? Math.max(0, Math.min(hi, T, t + 3) - Math.max(lo, t)) : 0)
      return { f0, T, lo, hi, first: active(34), second: active(64) }
    }
    function scope(v, done) {
      const { f0, T, lo, hi } = tuner(v)
      const x = (f) => 38 + 6.2 * f,
        Z = (t) => 38 + 3.55 * t
      let art =
        panel(13, 11, 334, 90, 'slate') +
        r(19, 17, 322, 78, '#123343') +
        t(102, 38, '调谐 / MHz', ice) +
        t(265, 38, `${rounded(f0)} MHz`, sun)
      art += r(x(28), 47, x(32) - x(28), 24, '#375e62') + l(x(0), 68, x(45), 68, ice, 1.5)
      for (let j = 0; j <= 9; j++)
        art +=
          l(x(j * 5), j % 3 === 0 ? 51 : 60, x(j * 5), 68, ice, 1.4) +
          (j % 3 === 0 ? t(x(j * 5), 87, String(j * 5), ice, 13) : '')
      art += p(`M${x(f0) - 5} 46h10l-5 13Z`, sun, 1, sun) + l(x(f0), 55, x(f0), 70, sun, 2.5)
      art += t(98, 125, '原始回波', blue) + t(253, 125, '选通区间', teal) + r(184, 112, 15, 15, '#a8dbca')
      art += r(Z(lo), 135, Z(hi) - Z(lo), 55, '#bcead6') + axis(Z(0), 187, 341, 132, '', '')
      art += dash(Z(T), 132, Z(T), 193, brick, 2)
      for (const j of [0, 20, 40, 60, 80]) {
        art += l(Z(j), 187, Z(j), 193, gray, 1.4) + t(Z(j), 212, String(j), gray)
      }
      for (const [a, h] of [
        [34, 28],
        [64, 41],
      ]) {
        art += p(`M${Z(a)} 187v-${h}h${3 * 3.55}v${h}`, blue, 2, '#dceaf57a')
        if (f0 === 30) {
          const start = Math.max(a, lo),
            end = Math.min(a + 3, hi, T)
          if (start < end) art += r(Z(start), 187 - h + 2, Z(end) - Z(start), h - 3, teal)
        }
      }
      art += t(100, 157, 't / μs', gray)
      art += l(32, 230, 56, 230, brick, 2, '4 3') + t(109, 235, '下次发射', brick)
      art += caption(
        255,
        235,
        done ? '远处回波完整' : f0 === 30 ? '已调到载波' : '偏离载波',
        f0 === 30 ? teal : brick
      )
      return plate(
        `接收机调到 ${rounded(f0)} 兆赫。原始回波各宽三微秒，前沿出现在第 34 和第 64 微秒。选通区间 ${lo} 到 ${hi} 微秒，下次发射在第 ${T} 微秒。`,
        art,
        249
      )
    }
    function modulation(_, done) {
      const A = (x) => 33 + 13 * Math.sin((x * Math.PI * 4) / 288)
      let art =
        axis(35, 87, 336, 23, 't', 'u', 142) +
        curve((x) => [35 + x, 87 - A(x) * Math.sin((40 * Math.PI * x) / 288)], 0, 288, blue, 1.7, 620)
      if (done)
        art +=
          curve((x) => [35 + x, 87 - A(x)], 0, 288, brick, 2.1, 128) +
          curve((x) => [35 + x, 179 - 13 * Math.sin((x * Math.PI * 4) / 288)], 0, 288, brick, 2.5, 128) +
          label(177, 25, '振幅的起伏', brick) +
          caption(176, 214, '恢复的低频信号', brick)
      else art += caption(180, 185, '已选出的调幅高频电压', blue)
      return plate('已选出的调幅电压波形。密集的高频振动的幅度还在缓慢起伏。', art, 228)
    }
    function delays(_, done) {
      let art = axis(42, 164, 326, 20, 't', '', 171)
      for (const [j, y] of [55, 118].entries()) {
        art +=
          t(26, y + 5, j ? '乙' : '甲') +
          p(`M42 ${y}h19v-20h18v20H${177 + j * 55}v-20h18v20H315`, j ? blue : teal, 2.4)
        art += dim(61, y + 9, 177 + j * 55, y + 9) + t(119 + j * 28, y + 28, j ? 'τ + δ' : 'τ')
      }
      if (done) art += caption(180, 199, '多出的 δ 来自电路延迟', brick)
      return plate('同一目标，两套设备记录。发射前沿对齐，接收机乙在接收时额外延迟 δ。', art, 214)
    }
    function ruler(i, done) {
      if (!i) {
        let art =
          axis(46, 166, 316, 17, 'C', 'f') +
          curve((C) => [46 + C * 60, 166 - 56 / Math.sqrt(C)], 0.17, 4.2, teal, 2.5)
        for (const [a, n] of [
          [1, 'C₀'],
          [4, '4C₀'],
        ]) {
          const x = 46 + 60 * a,
            y = 166 - 56 / Math.sqrt(a)
          art += dash(x, y, x, 166) + dot(x, y, 4, teal) + t(x, 188, n)
          if (a === 1 || done) art += dash(46, y, x, y) + t(24, y + 5, a === 1 ? 'f₀' : 'f₀/2')
        }
        return plate('电感不变，LC 回路固有频率随电容增大而降低，标出电容为原来的四倍时的位置。', art, 204)
      }
      let art =
        panel(24, 63, 27, 82, 'slate') +
        panel(291, 52, 42, 104, 'ochre') +
        arrow(54, 73, 288, 73, blue, 2.5) +
        arrow(288, 124, 54, 124, teal, 2.5) +
        brace(51, 159, 291, '单程 d') +
        caption(49, 39, '雷达') +
        caption(309, 31, '目标') +
        label(169, 59, '去程', blue) +
        label(169, 112, '回程', teal)
      if (done) art += caption(180, 207, '实际传播时间 = 读数 − 设备延迟', teal)
      return plate('雷达发射脉冲到目标，回波沿原路返回。雷达与目标之间的单程距离为 d。', art, 223)
    }
    function vessel(i, done) {
      if (i === 1) {
        const X = (dt) => 60 + (dt - 83.6) * 500
        let art = caption(180, 23, '两次记录的末端放大 · μs')
        art += grid(60, 46, 250, 81, 50, 27) + l(60, 127, 310, 127, gray, 1.5)
        for (let j = 0; j <= 5; j++) art += t(60 + j * 50, 150, (83.6 + 0.1 * j).toFixed(1), gray, 13)
        for (const [j, z] of [84, 83.8].entries()) {
          const y = 63 + 41 * j
          art +=
            t(29, y + 5, j ? '第二次' : '第一次', ink, 13) +
            r(60, y - 8, X(z) - 60, 16, orange) +
            dash(X(z), y, X(z), 127, brick) +
            label(X(z) - 29, y + 5, z.toFixed(2), brick)
        }
        art += brace(X(83.8), 162, X(84), '0.20 μs', brick)
        if (done) art += caption(180, 206, '两次反射间靠近 30 m', teal)
        return plate(
          '只放大两条记录的末端。时间轴从八十三点六到八十四点一微秒，第一条在八十四处结束，第二条在八十三点八处结束。',
          art,
          222
        )
      }
      if (i === 2) {
        const ship = (x, live) =>
          tint(
            live ? 1 : 0.4,
            g(
              x,
              99,
              panel(-19, -26, 27, 19, 'slate') +
                panel(-6, -35, 7, 11, 'ochre') +
                tile(
                  -34,
                  -11,
                  ['...11111111111...', '11122222222222211', '.122222222222221.', '..1111111111111..'],
                  ['', ink, blue],
                  4
                ) +
                r(-14, -21, 15, 6, ice)
            )
          )
        let art =
          r(19, 104, 322, 11, ice) +
          rep(15, (j) => l(22 + 20 * j, 107 + (j % 2) * 5, 33 + 20 * j, 107 + (j % 2) * 5, light, 1.2))
        art +=
          ship(272, false) + ship(112, true) + label(273, 47, '第一次', gray) + label(112, 47, '第二次', teal)
        art +=
          arrow(253, 66, 147, 66, teal, 2.6) +
          brace(112, 127, 272, '30 m') +
          t(178, 174, '两次发射相隔 1.50 s', gray)
        if (done) art += caption(180, 204, '平均靠近速率约 20 m/s', teal)
        return plate(
          '船沿视线向左靠近雷达，两个反射位置间隔三十米，两次发射相隔一点五秒。船形仅作标记。',
          art,
          221
        )
      }

      const X = (u) => 59 + 3.2 * u
      let art =
        t(85, 24, '传播', blue) +
        t(203, 24, '接收机延迟 4 μs', brick) +
        r(40, 13, 15, 13, sea) +
        r(126, 13, 15, 13, orange)
      for (const [j, end] of [84, 83.8].entries()) {
        const y = 59 + 59 * j
        art += t(28, y + 5, j ? '第二次' : '第一次', ink, 13)
        art +=
          r(X(0), y - 8, X(end - 4) - X(0), 16, sea) + r(X(end - 4), y - 8, X(end) - X(end - 4), 16, orange)
        art += caption(185, y + 30, `${end.toFixed(2)} μs`, gray)
      }
      art += t(183, 174, '两次发射相隔 1.50 s')
      if (done) art += caption(180, 204, '首次反射时相距 12 km', teal)
      return plate(
        '两次回波读数分别为八十四点零零和八十三点八零微秒，末端橙色部分均为四微秒的固定接收延迟。',
        art,
        220
      )
    }
    islandMissions['P21-2'] = {
      title: '雾港回波台',
      crew: 'flight',
      brief: '调准载波并选出远处信标的完整回波。',
      intro:
        '浓雾里，近处石堤和远处信标都返回脉冲。接收机更换了一块延迟模块。重设调谐、接收时间窗和下一次发射时刻。',
      observe: lesson(
        '起伏缓慢的轮廓从哪里来',
        '信标把低频声音加载在高频载波上。接收机已经从多路信号中选出图示调幅电压。',
        modulation,
        choose(
          '图里哪一项最直接地记录了这段低频声音的变化？',
          [
            '高频振动的振幅随时间的起伏',
            '调幅时，低频信号叠加在振幅上。提取包络并去掉恒定部分，可恢复声音信号。',
          ],
          [
            '高频振动每个周期的时长',
            '图中高频振动的间隔基本相同。改变振幅可以在不改载波频率的情况下传递声音。',
          ],
          ['高频电压穿过零线的次数', '这主要反映载波频率。即使没有声音，载波也会频繁过零。'],
          ['把相邻几个波峰的高度连起来看。', '比较波峰高度的变化和相邻波峰之间的时间间隔。'],
          '调谐负责从多个电台中选出一个。调幅解调再从选好的高频信号中恢复低频变化，二者作用不同。'
        )
      ),
      operate: bench(
        '在第二次发射前截取回波',
        tex`载波 $30\ \mathrm{MHz}$，波速 $3.0\times10^8\ \mathrm{m/s}$。固定电感，电容 $100\ \mathrm{pF}$ 时调到 $15\ \mathrm{MHz}$。图示首发的原始回波，均长 $3\ \mu\mathrm s$，含 $4\ \mu\mathrm s$ 接收延迟。调准才记录，深绿为记录部分。`,
        {
          goal: '只收全 9.0 km 信标的回波，排除 4.5 km 石堤。选通窗宽 5 μs，下一次发射开始时立即停止本次记录。',
          controls: [
            control('接收电容', ['16 pF', '25 pF', '100 pF'], 2),
            control('下次发射时刻', ['60 μs', '66 μs', '80 μs']),
            control('选通窗开启时刻', ['33 μs', '63 μs', '65 μs']),
          ],
          picture: scope,
          meters: (v) => {
            const a = tuner(v)
            return [
              ['调谐频率', `${rounded(a.f0)} MHz`],
              ['选通窗', `${a.lo} 至 ${a.hi} μs`],
            ]
          },
          check: (v) => {
            const { f0, T, first, second, lo } = tuner(v)
            if (f0 !== 30)
              return f0 < 30
                ? '频率偏低。保持线圈不变，减小电容会提高固有频率。'
                : '频率偏高。保持线圈不变，增大电容会降低固有频率。'
            if (lo === 33) return '这段记录对应近处石堤。把信标距离乘二，除以波速，再加接收延迟。'
            if (lo > 64) return '窗口开启太晚，目标脉冲前沿会被截掉。要让窗口在前沿到达前就打开。'
            if (T < 67)
              return '选通位置对了，但下次发射过早。目标回波有持续时间，必须让整个回波都留在本次记录内。'
            return (!first && second === 3) || '检查两个回波的前沿和后沿，完整覆盖第二段。'
          },
          hints: [
            tex`固有频率与 $\sqrt C$ 成反比，目标频率是原来的两倍。`,
            tex`记录前沿时刻为 $2d/c+4\ \mu\mathrm s$。`,
            '从前沿再向右数 3 μs 才是后沿。选通窗和两次发射之间的区间都要完整覆盖它。',
          ],
          pass: '电容调为 25 pF。信标回波在 64 至 67 μs，选通窗取 63 至 68 μs，下次发射在 80 μs。近处石堤的回波在 34 至 37 μs。',
          submit: '读取本次记录',
        }
      ),
      discover: lesson(
        '同一目标，为什么两个读数不同',
        '两台雷达并排放置，发射前沿对齐。波速相同，均对准同一静止目标，接收机乙额外引入固定延迟 δ。',
        delays,
        choose(
          '若乙不扣除这段额外延迟，直接按往返时间换算距离，它比甲多算多少？',
          [tex`$c\delta/2$`, '仪器把延迟误当成额外的往返传播时间，单程距离还要除以二。'],
          [tex`$c\delta$`, '这个量是多算的往返路程。'],
          ['两台算出的距离仍相同', '真实距离相同。额外的接收延迟会使记录间隔变长。'],
          ['在时间图上圈出乙多出来的长度。', '两次计算都把时间乘波速，再换为单程距离。'],
          '测一次距离时，固定延迟会带来系统偏差。比较同一设备记录的两个距离之差时，若两次延迟相同，它会相消。'
        )
      ),
      derive: lesson(
        '调谐看振荡周期，测距看传播时间',
        tex`接收机的选频回路近似为 LC 回路。发射机与接收机位于同一点。假设回波只经历一次反射。`,
        ruler,
        choose(
          '保持电感不变，电容变为原来的四倍。能选中的真空载波波长怎样变化？',
          ['变为原来的两倍', '回路周期加倍，所选频率减半，真空中波速不变，波长加倍。'],
          ['变为原来的四倍', '振荡周期与电容的平方根成正比。'],
          ['变为原来的一半', '减半的是频率。固定波速时波长与频率成反比。'],
          [tex`先写 $T=2\pi\sqrt{LC}$。`, tex`调准时 $f=1/T$，相应的真空波长为 $cT$。`],
          '调电容改变接收机容易响应的频率。已在空间传播的同一电磁波，不会因为接收机调整就改变波速。'
        ),
        choose(
          tex`从发射到登记回波共用时 $\Delta t$，设备固定延迟 $\delta$。测得的反射点距离是多少？`,
          [tex`$c(\Delta t-\delta)/2$`, '先扣掉设备延迟，余下时间对应去程加回程。'],
          [tex`$c(\Delta t/2-\delta)$`, '延迟在整个记录中只出现一次，不能在去程和回程各扣一遍。'],
          [tex`$c(\Delta t-\delta)$`, '这就是扣除延迟后的往返路程。'],
          ['将记录时间拆成去程、回程和接收机内部延迟。', '两段传播都从设备位置量到同一个反射点。'],
          tex`同一个脉冲的前沿发出又返回，传播路程为 $2d$。在运动目标的情形中，$d$ 对应反射时的位置。`
        )
      ),
      guide: lesson(
        '从两次微小的时差读出船速',
        tex`固定雷达对正在沿视线匀速靠近的船连续测距。两次发射相隔 $1.50\ \mathrm s$，起算点都取各自的发射前沿，接收机的固定延迟为 $4.00\ \mu\mathrm s$。波速取 $3.0\times10^8\ \mathrm{m/s}$。`,
        vessel,
        fill(
          '第一次反射时，船与雷达相距多少？',
          12,
          'km',
          '先把接收设备消耗的时间扣掉，再将传播时间换算为单程。',
          ['第一条总记录是 84.00 μs。', '每 1 μs 电磁波传播 300 m。'],
          tex`净传播时间 $80.00\ \mu\mathrm s$，单程距离为 $300\times80/2=12000\ \mathrm m=12\ \mathrm{km}$。`
        ),
        fill(
          '两次反射之间，船向雷达靠近了多少？',
          30,
          'm',
          '只要比较两次回波间隔的差。相同延迟在差中抵消。',
          ['两次记录相差 0.20 μs。', '时间差乘以波速后，对应往返路程的变化量。'],
          tex`$\Delta d=300\times0.20/2=30\ \mathrm m$。若先把距离各自粗略保留到整千米，就会丢失这段位移。`
        ),
        fill(
          '把两次反射的间隔近似取为两次发射的间隔，船的速率约是多少？',
          20,
          'm/s',
          '求船速时，应使用两次测量之间的时长。0.20 μs 是回波延迟的改变量。',
          ['位移是上一步得到的船的位移。', '分母约为 1.50 s。'],
          tex`船速约为 $30/1.50=20\ \mathrm{m/s}$。严格说第二次去程少用 $0.10\ \mu\mathrm s$，两次反射间隔比 1.50 s 短这么多，按题中精度可忽略。`
        )
      ),
    }
  }

  // P22 · Calibration, clipping and threshold detection
  {
    const offsets = [0, 0.2, 0.4, 0.5],
      gains = [2, 2.5, 3, 4],
      samples = [10, 12, 14]
    function calibration([a, b, j]) {
      const offset = offsets[a],
        gain = gains[b],
        load = samples[j]
      const linear = (u) => (u - offset) * gain
      const read = (u) => Math.max(0, Math.min(5, linear(u)))
      return { offset, gain, load, linear, read }
    }
    function cargo(x, y, f) {
      const h = 24 + f
      return (
        g(
          x,
          y,
          panel(-41, -15, 82, 20, 'slate') +
            panel(-48, -21, 96, 8, 'ochre') +
            panel(-32, -21 - h, 64, h, 'sand') +
            p(`M-25 ${-24 - h + 9}L24 -26M25 ${-24 - h + 9}L-24 -26`, peach, 4) +
            panel(-32, -21 - h, 64, 7, 'ochre') +
            panel(-7, -21 - h, 14, 12, 'slate') +
            panel(-38, 5, 76, 35, 'slate') +
            r(-33, 10, 66, 24, ice)
        ) + t(x, y + 27, `${f} N`)
      )
    }
    function trace(v, done) {
      const { load, linear, read } = calibration(v)
      const X = (f) => 142 + 8.8 * f,
        Y = (u) => 174 - u * 17.7
      const u = (f) => 0.4 + 0.08 * f,
        signal = read(1.36)
      let art = caption(54, 25, '试放砝码') + cargo(54, 110, load)
      art +=
        t(54, 179, '货箱读数', gray) +
        t(54, 202, `${rounded(signal)} V`, brick) +
        t(54, 232, '空载限幅前', gray, 13) +
        t(54, 253, `${rounded(linear(0.4))} V`, blue)
      art +=
        grid(X(0), Y(8), 176, Y(0) - Y(8), 44, 17.7) +
        r(X(0), Y(5), 176, Y(0) - Y(5), '#d7f1df86') +
        axis(X(0), Y(0), 335, 19, '', '', 217, 133) +
        t(181, 20, '输出 / V', gray, 13)
      for (const n of [0, 5, 8]) art += t(125, Y(n) + 5, String(n))
      for (const n of [0, 10, 20]) art += t(X(n), 237, String(n), ink, 13)
      art += t(266, 259, '压力 F / N', gray)
      art += l(X(0), Y(5), X(20), Y(5), teal, 1.6, '4 4')
      art += l(X(0), Y(linear(u(0))), X(20), Y(linear(u(20))), gray, 1.6, '5 4')
      art += curve((f) => [X(f), Y(read(u(f)))], 0, 20, blue, 2.6, 160)
      for (const n of [0, 20]) art += dot(X(n), Y(read(u(n))), 4, blue)
      art +=
        dash(X(0), Y(signal), X(20), Y(signal), brick, 1.7) +
        dash(X(load), Y(read(u(load))), X(load), 222, ink, 1.7) +
        dot(X(load), Y(read(u(load))), 4.8, ink)
      if (done) art += label(284, 68, '两读数相等', teal)
      return plate(
        `蓝色为限幅后的处理电压随压力变化，灰虚线为未限幅值。试放 ${load} 牛砝码，读数 ${rounded(read(u(load)))} 伏。货箱对应 ${rounded(signal)} 伏。`,
        art,
        272
      )
    }
    function drift(_, done) {
      let art =
        axis(56, 183, 309, 18, 'F', '') + l(56, 160, 276, 56, blue, 2.8) + l(56, 130, 276, 26, brick, 2.8)
      art +=
        t(30, 165, '0.2', blue) +
        t(30, 135, '0.5', brick) +
        t(29, 25, 'U / V', gray) +
        label(240, 33, '今日', brick) +
        label(252, 90, '昨日', blue)
      art += t(45, 203, '0')
      if (done)
        art +=
          dim(144, 88.4, 144, 118.4, teal) +
          label(194, 128, '相差 0.3 V', teal) +
          caption(180, 224, '斜率不变 · 零点上移', teal)
      return plate('对同一个力传感器标定，今日与昨日的直线平行，空载电压由零点二变为零点五伏。', art, 239)
    }
    function overload(_, done) {
      const X = (f) => 55 + 10 * f,
        Y = (v) => 176 - v * 24
      let art =
        axis(X(0), Y(0), 332, 20, '', '') +
        p(`M55 164L235 56H315`, blue, 2.8) +
        dash(55, 56, 235, 56, gray) +
        t(33, 61, '5') +
        t(30, 169, '0.5') +
        t(48, 196, '0') +
        t(88, 24, 'U / V', gray) +
        t(307, 219, 'F / N', gray)
      for (const v of [18, 24]) {
        art +=
          dot(X(v), Y(5), 4, brick) + dash(X(v), Y(5) + 6, X(v), Y(0), brick) + t(X(v), 198, String(v), ink)
      }
      if (done) art += r(X(18), Y(5) - 3, 80, 6, '#d7693545') + label(269, 37, '读数相同', brick)
      return plate(
        '传感器输出从零点五伏线性增加到五伏，随后保持五伏，标出十八牛和二十四牛两个测试点。',
        art,
        232
      )
    }
    function slope(i, done) {
      const X = (v) => 54 + 13 * v,
        Y = (u) => 175 - u * 56,
        x = X(0),
        y = Y(0)
      let art =
        axis(x, y, 337, 13, '', '') +
        t(96, 19, 'U / V', gray) +
        t(315, 222, 'F / N', gray) +
        l(x, Y(0.6), X(20), Y(2.6), teal, 2.6)
      const points = [
        [0, 0.6],
        [5, 1.1],
        [20, 2.6],
      ]
      if (i) points.push([13, 1.9])
      for (const [a, b] of points) {
        const xx = X(a),
          yy = Y(b)
        art +=
          dash(x, yy, xx, yy) +
          dash(xx, yy, xx, y) +
          dot(xx, yy, 4, ink) +
          t(31, yy + 5, b.toFixed(2), ink, 13)
        art += t(xx, 196, i && !done && a === 13 ? '?' : String(a), a === 13 ? brick : ink)
      }
      if (!i) art += p(`M${X(5)} ${Y(1.1)}H${X(20)}V${Y(2.6)}`, brick, 2) + label(219, 139, '15 N', brick)
      if (done) art += caption(174, 227, i ? '压力 13 N' : '灵敏度 0.10 V/N', teal)
      return plate('压力传感器的标定直线经过零牛零点六伏、五牛一点一伏和二十牛二点六伏。', art, 241)
    }
    function pulseWheel(i, done) {
      const x = 99,
        y = 107,
        a = 68
      let art = caption(180, 22, '每个通孔经过光电门时产生一个脉冲')
      art +=
        o(x, y, a, '#487482', ink, 3) +
        o(x, y, 37, '#b1d3d4', ink, 2) +
        o(x, y, 19, ink, edge, 3) +
        ball(x, y, 13, 'ochre')
      for (let j = 0; j < 12; j++) {
        const [u, v] = xy(x, y, 53, 30 * j)
        art += o(u, v, 6.5, i === 3 && j === 5 ? brick : ivory, ink, 1.8)
        if (i === 3 && j === 5)
          art += l(u - 4, v - 4, u + 4, v + 4, white, 1.7) + l(u - 4, v + 4, u + 4, v - 4, white, 1.7)
      }
      art += arcArrow(x, y, 79, 208, 141, teal, 2)
      art += panel(116, 163, 28, 20, 'ochre') + panel(112, 154, 33, 13, 'slate')
      art +=
        panel(20, 177, 158, 19, 'slate') + rep(10, (k) => l(26 + k * 15, 192, 34 + k * 15, 183, ice, 2.1))
      art += arrow(65, 205, 142, 205, teal, 2.6) + t(118, 226, '滚轮周长 0.60 m', gray)
      if (!i) {
        art +=
          axis(217, 161, 331, 46, '', '', 167, 207) +
          t(251, 46, 'U / V', gray) +
          t(300, 200, 'f / Hz', gray) +
          l(217, 153, 313, 57, blue, 2.6) +
          dash(217, 57, 313, 57) +
          dash(313, 57, 313, 161)
        art += t(194, 60, '2.6') + t(194, 152, '0.2') + t(313, 180, '200', ink, 13) + t(217, 180, '0')
        if (done) art += label(280, 113, '0.012 V/Hz', teal)
      } else {
        art += caption(260, 61, i === 3 ? '一孔堵塞' : '计数信号')
        const w = 11.7
        art +=
          rep(12, (k) =>
            p(
              `M${192 + k * w} 127` + (i === 3 && k === 5 ? `h${w}` : `v-30h${w * 0.4}v30h${w * 0.6}`),
              blue,
              1.8
            )
          ) +
          brace(192, 143, 192 + 12 * w, '转一周', gray) +
          t(260, 190, i === 3 ? '11 个脉冲' : '12 个脉冲')
        art += caption(
          264,
          220,
          done ? ['', '120 Hz', '6.0 m/s', '显示 5.5 m/s'][i] : i === 1 ? '1.64 V' : '',
          teal
        )
      }
      return plate(
        i === 3
          ? '滚轮上一个通孔被堵，一周只记录十一个脉冲，皮带速度仍然不变。'
          : '滚轮与水平皮带接触，周长零点六米。轮缘一圈均匀分布十二个通孔，光电门统计脉冲。',
        art,
        242
      )
    }
    islandMissions['P22-1'] = {
      title: '吊舱检定所',
      crew: 'belt',
      brief: '重新标好秤台，选出能替代救援货箱的标准砝码。',
      intro:
        '吊舱秤台更换了信号板。原传感器仍有空载电压，放大器又会在满量程处停住。先校准整个量程，再复测货箱。',
      observe: lesson(
        '换了一天，直线平移了',
        '同一只力传感器连续两天标定。横轴为压力，纵轴为输出电压，两条线平行。',
        drift,
        choose(
          '今天继续用昨天的公式处理读数，测得压力会怎样？',
          ['偏大', '同一压力下，今天的输出高了 0.3 V。旧公式会把这部分也当成压力增加。'],
          ['偏小', '旧零点低于实际零点，扣去的电压太少。'],
          ['不变', '线的陡峭程度相同，空载时的起点却已经不同。'],
          ['选一个固定压力，竖直向上找到两条线。', '今天的电压放到昨天的直线上，需要向哪个方向找横坐标？'],
          tex`在线性段 $U=U_0+kF$。斜率未变，今日空载电压增大。若沿用旧标定，压力会多算 $0.30/k$。`
        )
      ),
      operate: bench(
        '零点、放大和比对',
        tex`原信号 $U$ 在 0 到 20 N 内线性。空载 0.40 V，20 N 时 2.00 V，货箱给出 1.36 V。信号板先扣除 $b$ 再乘 $A$，输出只保留 0 到 5 V 范围，超出就停在端值。灰虚线是限幅前，蓝线是实际输出。`,
        {
          goal: '空载正好为零，全程不得超出量程。20 N 时输出至少 4.5 V。最后让标准砝码输出与货箱的红虚线重合。',
          controls: [
            control('扣除的电压 b', ['0 V', '0.20 V', '0.40 V', '0.50 V']),
            control('放大倍数 A', ['2', '2.5', '3', '4'], 3),
            control('标准砝码重力', ['10 N', '12 N', '14 N']),
          ],
          picture: trace,
          meters: (v) => {
            const a = calibration(v)
            return [
              ['空载输出', `${rounded(a.read(0.4))} V`],
              ['20 N 输出', `${rounded(a.read(2))} V`],
              ['试放输出', `${rounded(a.read(0.4 + 0.08 * a.load))} V`],
            ]
          },
          check: (v) => {
            const { linear, read, load } = calibration(v)
            if (linear(0.4) < 0)
              return '空载虽然显示零，限幅前却已经为负，小压力会测不出来。扣除的电压太多了。'
            if (linear(0.4) > 0) return '砝码还没放上去，读数就大于零。先消掉传感器自己的空载信号。'
            if (linear(2) > 5)
              return '蓝线在大压力区变平了。灰虚线超过 5 V，这会使不同压力得到同一读数。降低放大倍数。'
            if (linear(2) < 4.5) return '零点正确，满载输出还不够。让量程用得更充分，同时注意上限。'
            if (Math.abs(read(0.4 + 0.08 * load) - read(1.36)) > 0.001)
              return load < 12
                ? '砝码的信号低于货箱。沿直线向更大的压力移动。'
                : '砝码超过了货箱的信号。保持已标好的零点和放大倍数，只调砝码。'
            return true
          },
          hints: [
            '把原信号的空载值从每一次测量中扣掉。',
            tex`最大压力对应的原信号是 2.00 V。要求 $4.5\le A(2.00-b)\le5.0$。`,
            '货箱净电压占满载净电压的几分之几？把同样比例乘以 20 N。',
          ],
          pass: '扣去 0.40 V，再放大 3 倍，满载为 4.80 V。货箱处理后的电压为 2.88 V，占满载六成，等效压力为 12 N。',
          submit: '核对全程标定',
        }
      ),
      discover: lesson(
        '读数停在上限还能反推压力吗',
        '一台读出器的输出上限为 5 V，图中测量记录覆盖 0 到 26 N。',
        overload,
        choose(
          '只看电表显示 5.00 V，在这次记录范围内能怎样判断？',
          ['压力至少 18 N，不能唯一确定', '达到上限后，增大输入不再改变读数。'],
          ['压力一定是 18 N', '18 N 只是首次达到 5 V 的位置。右侧同样有很多 5 V 的点。'],
          ['压力一定比 18 N 大', '刚好 18 N 也会显示 5 V。要保留这个边界。'],
          ['沿 5 V 的水平线寻找全部交点。', '斜率为零的区段会把一段输入映到同一个输出。'],
          '这种情况叫饱和。若已知只有放大器限幅，可减小放大倍数重新测量，重新使用对应的标定关系。'
        )
      ),
      derive: lesson(
        '先用差值定斜率，再把零点放回去',
        '这一次使用新的传感器。图线是线性范围内的标定结果，电压保留两位小数。',
        slope,
        fill(
          '从 5 N 增到 20 N 时，单位压力增加对应多少输出电压？',
          0.1,
          'V/N',
          '分子和分母都应取两个标定点之间的差。',
          ['横向跨度为 15 N。', '电压从 1.10 V 增至 2.60 V。'],
          tex`$k=(2.60-1.10)/(20-5)=0.10\ \mathrm{V/N}$。作差消掉了同一个空载输出。`
        ),
        fill(
          '测得 1.90 V 时，压力为多少？',
          13,
          'N',
          '空载不是零伏。用图线的纵截距扣掉空载电压。',
          ['压力为零时，传感器仍输出 0.60 V。', tex`$F=(U-U_0)/k$。`],
          tex`$F=(1.90-0.60)/0.10=13\ \mathrm N$。也可从其他已知点出发，用电压差推增量，再加回起始压力。`
        )
      ),
      guide: lesson(
        '把电压读数翻译成输送速度',
        '检测轮与匀速运行的皮带无相对滑动。滚轮一周有 12 个等间隔通孔，每孔经过光电门时产生一个脉冲。电路把每秒脉冲数 f 转为电压，标定直线经过 0 Hz、0.20 V 和 200 Hz、2.60 V。',
        pulseWheel,
        fill(
          '从标定图读出灵敏度，每增加 1 Hz，输出增大多少？',
          0.012,
          'V/Hz',
          '频率的零点对应 0.20 V。取两点之差。',
          ['从一个端点到另一个端点，输出共增加 2.40 V。', '把它除以 200 Hz。'],
          tex`$k=(2.60-0.20)/200=0.012\ \mathrm{V/Hz}$。`,
          3
        ),
        fill(
          '正常运行时测得 1.64 V，此时每秒产生多少个脉冲？',
          120,
          'Hz',
          '待求的是脉冲频率，先不考虑每转有多少个通孔。',
          ['先减 0.20 V。', '净输出电压除以标定斜率。'],
          tex`$f=(1.64-0.20)/0.012=120\ \mathrm{Hz}$。`
        ),
        fill(
          '皮带速度是多少？',
          6,
          'm/s',
          '每秒脉冲数和每秒转数不同。每个通孔都会发出一次信号。',
          ['转一周记 12 次脉冲。', '每转一周，皮带通过的长度等于滚轮周长。'],
          tex`每秒转 $120/12=10$ 周，故 $v=10\times0.60=6.0\ \mathrm{m/s}$。`
        ),
        fill(
          '皮带速度不变，有一个通孔被泥沙堵死。若电路仍按每周 12 脉冲计算足够长时间的平均速度，会显示多少？',
          5.5,
          'm/s',
          '计数器每周少记一次，真实的转动速度并没有改变。',
          ['每秒仍转 10 周，每周只有 11 个脉冲。', '程序仍把每秒脉冲数除以 12。'],
          tex`实际收到 $110\ \mathrm{Hz}$，显示速度 $110\times0.60/12=5.50\ \mathrm{m/s}$。重新调零无法恢复漏掉的脉冲。`
        )
      ),
    }
  }

  {
    const moisture = [2, 9, 18, 9, 4, 2],
      fixed = [3, 6, 9],
      stop = [1.5, 2.5, 3.5]
    function pump([sensor, j, k]) {
      const R = fixed[j],
        low = stop[k]
      const U = moisture.map((n) => (8 * (sensor ? n : R)) / (R + n))
      let running = false
      const states = U.map((u) => {
        if (u >= 6) running = true
        else if (u <= low) running = false
        return running
      })
      return { R, low, U, states }
    }
    function taps(y, left, right, select = 0, E = '8 V') {
      let art =
        branch(`M59 ${y}H301`) +
        connector(59, y) +
        connector(301, y) +
        node(180, y) +
        t(30, y + 5, '+' + E, brick) +
        t(330, y + 5, '0 V', teal)
      art +=
        resistor(120, y, left, 70, false, select === 1 ? teal : ink) +
        resistor(240, y, right, 70, false, select === 2 ? teal : ink)
      if (select) {
        const a = select === 1 ? 59 : 180,
          b = a + 121
        art +=
          l(a, y + 6, a, y + 27, teal, 1.5) +
          l(b, y + 6, b, y + 27, teal, 1.5) +
          dim(a, y + 27, b, y + 27, teal)
        art += label((a + b) / 2, y + 33, '取样', teal)
      }
      return art
    }
    function irrigate(v, done) {
      const { R, low, U, states } = pump(v)
      const X = (j) => 71 + 49 * j,
        Y = (u) => 205 - u * 12
      let art = taps(36, `${R} kΩ`, '湿敏', v[0] + 1)
      art += caption(182, 96, '从左到右 · 依次输入湿敏电阻值', gray)
      art +=
        r(X(0) - 20, Y(6), 285, Y(low) - Y(6), '#e2eee7') +
        l(50, Y(6), 338, Y(6), teal, 1.9, '4 4') +
        l(50, Y(low), 338, Y(low), brick, 1.9, '4 4') +
        t(26, Y(6) + 5, '6 V', teal) +
        t(26, Y(low) + 5, `${low} V`, brick)
      art += l(51, 205, 338, 205, ink, 1.4) + t(28, 227, 'kΩ', gray) + t(28, 253, '泵', gray)
      for (let j = 0; j < 6; j++) {
        const x = X(j),
          y = Y(U[j]),
          on = states[j]
        art +=
          l(x, 204, x, y, gray, 1.5) +
          dot(x, y, 4.8, blue) +
          t(x, 227, String(moisture[j])) +
          panel(x - 17, 235, 34, 25, on ? 'jade' : 'slate') +
          t(x, 253, on ? '开' : '停', white)
      }
      if (done) art += p(`M${X(2) - 19} 263h${X(4) - X(2) + 38}`, teal, 3)
      return plate(
        `定值电阻 ${R} 千欧，检测${v[0] ? '湿敏' : '定值'}电阻两端电压。两条阈值线分别为六伏和 ${low} 伏。依次取二、九、十八、九、四、二千欧，泵的状态依次是${states.map((s) => (s ? '开' : '停')).join('、')}。`,
        art,
        276
      )
    }
    function probe(_, done) {
      let art = rep(2, (j) => {
        const x = 32 + j * 177
        return (
          panel(x, 97, 116, 65, 'sand') +
          r(x + 6, 103, 104, 53, j ? '#ad7b4e' : '#6b534b') +
          rep(j ? 2 : 7, (k) => r(x + 12 + ((k * 23) % 89), 109 + ((k * 17) % 41), 9, 4, mint)) +
          rep(2, (k) => panel(x + 42 + 24 * k, 74, 9, 66, 'slate')) +
          panel(x + 26, 43, 64, 42, 'jade') +
          t(x + 58, 69, j ? '18 kΩ' : '2 kΩ', white) +
          t(x + 58, 184, j ? '干燥' : '湿润') +
          (done ? t(x + 58, 207, j ? '湿敏分压较大' : '湿敏分压较小', teal) : '')
        )
      })
      art += caption(180, 25, '同一探头 · 电源与定值电阻不变')
      return plate('同一湿敏探头依次测量湿润和干燥的土壤，阻值由二千欧增至十八千欧。', art, 220)
    }
    function memory(_, done) {
      const X = (j) => 82 + j * 104,
        Y = (u) => 173 - 19 * u
      let art = rep(2, (j) => {
        const y = Y(j ? 5 : 2)
        return dash(50, y, 326, y, j ? teal : brick, 1.6) + t(28, y + 5, j ? '5 V' : '2 V', j ? teal : brick)
      })
      art += p('M82 154L186 97M82 59L186 97', ink, 2.3)
      art += label(101, 32, '先开', teal) + label(113, 184, '先停', brick) + label(232, 102, '4 V', ink)
      art += dot(X(0), Y(6), 4, teal) + dot(X(0), Y(1), 4, brick) + dot(X(1), Y(4), 5, ink)
      if (done) art += label(299, 102, '保持', teal) + caption(180, 213, '要追溯最近一次越过的阈值', teal)
      return plate('控制器读数有两种可能的历史。第一种从六伏降到四伏，第二种从一伏升到四伏。', art, 228)
    }
    function series(i, done) {
      let art = taps(58, 'R₀', 'R', i ? 2 : 0, 'U')
      art +=
        arrow(81, 25, 154, 25, blue, 2.5) +
        t(166, 30, 'I', blue) +
        arrow(199, 25, 272, 25, blue, 2.5) +
        t(284, 30, 'I', blue)
      if (!i)
        art +=
          caption(180, 127, '两电阻串联，测量端不分流') +
          (done ? caption(180, 170, 'I = U / (R₀ + R)', teal) : '')
      if (i) {
        for (const [j, n] of [1, 3].entries()) {
          const y = 117 + j * 49,
            w = 184 / (1 + n)
          art +=
            t(53, y + 6, n === 1 ? 'R = R₀' : 'R = 3R₀') +
            r(110, y - 9, w, 18, gray) +
            r(110 + w, y - 9, 184 - w, 18, teal)
          if (done) art += label(324, y + 5, n === 1 ? '½ U' : '¾ U', teal)
        }
        art += caption(180, 208, '深绿部分为湿敏电阻分压', teal)
      }
      return plate('两个串联电阻接在恒定电压 U 上，R₀ 为定值，R 为湿敏电阻。', art, 223)
    }
    function bridge(i, done) {
      const x = 95,
        y = 102,
        u = 258
      let art = branch('M95 105V33H258V174H95V105M177 21V33M177 174V187')
      art +=
        node(177, 33) +
        node(177, 174) +
        label(203, 20, i >= 2 ? '7.5 V' : '9 V', brick) +
        t(205, 192, '0 V', gray)
      art += resistor(x, 68, '', 42, true) + resistor(x, 138, '', 42, true) + resistor(u, 68, '', 42, true)
      art +=
        label(52, 73, '3 kΩ') +
        label(52, 143, '6 kΩ') +
        label(302, 73, '热敏', teal) +
        label(306, 144, '8 kΩ')
      if (i === 3)
        art +=
          r(u - 6, 116, 12, 49, '#f2f8f6') +
          connector(u, 116) +
          connector(u, 158) +
          l(u, 158, u + 15, 119, brick, 2.3)
      else art += resistor(u, 138, '', 42, true)
      art += node(x, y) + node(u, y) + t(76, 106, 'A') + t(278, 106, 'B')
      art +=
        p('M154 79V127L205 103Z', ink, 1.8, ivory) +
        l(95, 102, 139, 102, gray, 1.6) +
        l(139, 102, 139, 92, gray, 1.6) +
        l(139, 92, 154, 92, gray, 1.6) +
        mark(162, 92, -1, ink, 4)
      art += p('M258 102H216V146H142V114H154', gray, 1.6) + mark(162, 114, 1, ink, 4)
      art += p('M205 103H209V61H188', ink, 1.6, 'none', '4 3') + o(170, 61, 16, ivory, gray, 1.8)
      art +=
        rep(4, (j) => g(170, 61, f('M0 0Q-12 -4 -6 -11Q0 -14 0 0Z', done && i === 3 ? teal : gray), j * 90)) +
        dot(170, 61, 3, ink)
      if ((i === 0 && done) || i === 1) art += label(104, 213, 'A 点 6 V', teal)
      if (i === 1 && done) art += label(255, 213, '50 ℃ 启动', teal)
      if (i === 2 && done) art += caption(180, 217, '两点同时降到 5 V · 启动温度不变', teal)
      if (i === 3 && done) art += caption(180, 217, 'B 点接近电源正端 · 风扇启动', teal)
      return plate(
        `两条分压支路并接于电源。左侧三与六千欧串联，中点 A。右侧上臂为热敏电阻，${i === 3 ? '下臂八千欧处断路' : '下臂为八千欧'}，中点 B。比较器检测 B 与 A 的电势。`,
        art,
        233
      )
    }
    islandMissions['P22-2'] = {
      title: '温室引水闸',
      crew: 'tower',
      brief: '在土壤干透时开泵，浇足了才停，避免反复启停。',
      intro: '育苗舱的浇水泵上次刚启动就停了。按土壤从湿到干、再由干变湿的一轮记录重新标定两个开关阈值。',
      observe: lesson(
        '土壤变干，探头分得的电压怎样变',
        '湿敏电阻与一只正的定值电阻串联，接恒压源。比较器检测湿敏电阻的电压，输入电流忽略。',
        probe,
        choose(
          '从湿润变干燥，湿敏电阻由 2 kΩ 变为 18 kΩ。它两端的电压怎样变？',
          ['增大', '总电流减小，定值电阻上的压降减小，分给湿敏电阻的电压就增大。'],
          ['减小', '总电流减小，但湿敏电阻已经变大。先比较阻值不变的元件两端电压。'],
          ['不变', '恒定的是串联整体的电压。两部分的占比随电阻比改变。'],
          ['先看整个串联电路的电阻如何变。', '恒压源总电压减去定值电阻的电压，就是探头电压。'],
          '分压式中，取样位置决定信号的变化方向。同一个探头，测它自身和测串联的定值电阻会得到相反的变化趋势。'
        )
      ),
      operate: bench(
        '复现完整的一次灌溉',
        '8 V 恒压源接湿敏和定值电阻串联。取样输入电流忽略，电压达 6 V 就开泵，降至停泵阈值或更低就停。中间保持原状态。起初停泵，按横向六次记录依次判定。',
        {
          goal: '湿敏电阻依次为 2、9、18、9、4、2 kΩ。只在第 3、4、5 次记录时开泵，其他三次均应停泵。',
          controls: [
            control('取样位置', ['定值电阻', '湿敏电阻']),
            control('定值电阻', ['3 kΩ', '6 kΩ', '9 kΩ']),
            control('停泵阈值', ['1.5 V', '2.5 V', '3.5 V']),
          ],
          picture: irrigate,
          meters: (v) => {
            const { U } = pump(v)
            return [
              ['湿敏 9 kΩ', `${rounded(U[1])} V`],
              ['湿敏 18 kΩ', `${rounded(U[2])} V`],
              ['湿敏 4 kΩ', `${rounded(U[4])} V`],
            ]
          },
          check: (v) => {
            const { states } = pump(v)
            if (!v[0]) return '土壤变干时，开泵信号应上升。现在湿敏电阻变大，测得的电压却变小。检查取样位置。'
            if (states[1])
              return '第二次记录就开泵了。湿敏电阻为 9 kΩ 时，取样电压要小于 6 V。增大串联的定值电阻。'
            if (!states[2]) return '最干时也没有开泵。检查 18 kΩ 对应的读数，减小定值电阻会提高这一读数。'
            if (!states[4]) return '开泵时刻合适，停得太早。第四、五次仍要保持运行，停泵阈值需要再低一些。'
            if (states[5]) return '最后已经回到 2 kΩ，泵还没停。把停泵阈值调高，同时保证第五次还在运行。'
            return true
          },
          hints: [
            '湿敏电阻越大越干。应选阻值增大时电压随之增大的那一对接点。',
            tex`设定值电阻为 $R_0$，先检查 $8\times9/(9+R_0)<6$ 与 $8\times18/(18+R_0)\ge6$，阻值用 kΩ。`,
            '再沿着降阻方向读一遍。停泵阈值应不低于末次电压，并且严格低于第五次电压。',
          ],
          pass: '取湿敏电阻电压，串联 6 kΩ。依次为 2、4.8、6、4.8、3.2、2 V。停泵阈值 2.5 V，同样的 4.8 V 在第二次停泵、第四次开泵。',
          submit: '试运行一轮',
        }
      ),
      discover: lesson(
        '相同的 4 V，为什么状态不同',
        '控制器在测量值达到 5 V 时启动，降至 2 V 时停止。图中两次都读到 4 V，一次从 6 V 下降，另一次从 1 V 上升。',
        memory,
        choose(
          '现在两台装置的状态是什么？',
          [
            '从 6 V 降来的仍开，从 1 V 升来的仍停',
            '两条路径都没有越过使状态反转的那个阈值，因此原状态各自保留。',
          ],
          ['都开', '从 1 V 上升的这一台还没有达到 5 V。'],
          ['都停', '从 6 V 下降的这一台没有降到 2 V。'],
          ['先确定每一条路径起点的状态。', '从起点到终点，是否碰过另一条阈值线？'],
          '这是回差控制。上下阈值分开，使读数在中间小幅波动时，装置不必频繁切换。'
        )
      ),
      derive: lesson(
        '分清取样电压与总电压',
        '设湿敏电阻为 R，定值电阻为 R₀。测量端的输入电阻极大，可以忽略取样电流。',
        series,
        choose(
          '两个电阻串联时，干路电流是多少？',
          [tex`$U/(R_0+R)$`, '两电阻电流相同，分压之和等于电源电压。'],
          [tex`$U/R$`, '电源电压同时加在串联的两只电阻上。'],
          [tex`$U/R_0$`, '只要湿敏电阻仍串联，总电阻就不止定值电阻。'],
          ['两部分压降相加。', tex`$U=IR_0+IR$。`],
          tex`测量端不明显分流时，流过两元件的电流可以写成同一个 $I$。若测量端内阻不大，应先把它和取样元件并联处理。`
        ),
        choose(
          tex`若要求湿敏电阻两端的电压至少为总电压的 $3/4$，阻值应怎样选择？`,
          [tex`$R\ge3R_0$`, '同一电流下，湿敏电阻分得的电压至少是定值电阻的三倍。'],
          [tex`$R\ge3R_0/4$`, '总电压对应总电阻，分母中还有湿敏电阻自身。'],
          [tex`$R\le R_0/3$`, '这个条件会让定值电阻分得至少四分之三的总电压。'],
          [tex`从 $U_R=IR$ 出发。`, tex`由 $R/(R+R_0)\ge3/4$ 求解。`],
          tex`$U_R/U=R/(R+R_0)$。当比例要求改为 $a$ 且 $0<a<1$ 时，临界值为 $aR_0/(1-a)$。`
        )
      ),
      guide: lesson(
        '让比较的两端一起跟随电源',
        '两条支路接同一电源，比较器不分流。B 点电势不低于 A 点时风扇启动，底端为零电势。热敏电阻在 30、50、70 ℃ 时分别为 8、4、2 kΩ，随温度单调下降。虚线为控制信号，风扇另行供电。',
        bridge,
        fill(
          '电源为 9 V 时，参考点 A 的电势是多少？',
          6,
          'V',
          '以底端为零，A 点电势等于左侧下臂 6 kΩ 的电压。',
          ['先只看左边串联支路。', tex`$U_A=9\times6/(3+6)$。`],
          tex`$U_A=6\ \mathrm V$，即电源电压的 $2/3$。`
        ),
        fill(
          '从 30 ℃ 开始缓慢升温，风扇刚好启动时温度是多少？',
          50,
          '℃',
          'B 点电势是 8 kΩ 定值电阻的电压。升温时上方热敏电阻变小。',
          ['刚启动时 A、B 等电势。', tex`用 kΩ 作单位，解 $8/(R_T+8)=2/3$，再对照温度。`],
          tex`$R_T=4\ \mathrm{k}\Omega$，对应 $50\ ^\circ\mathrm C$。`
        ),
        choose(
          '电源由 9 V 改为 7.5 V，其余不变，新的启动温度怎样变化？',
          ['不变', '在相同温度下，两点电势都乘相同的比例，比较关系不变。'],
          ['升高', '若比较器固定检测 6 V，才需要重新分析。现在参考点电势本身也下降。'],
          ['降低', 'A 点电势降低，B 点电势也同比例降低。'],
          ['把 A、B 点电势都写成电源电压乘一个比例。', '比较两个比例时，可将正的电源电压约去。'],
          tex`电源为 7.5 V 时，两点达到相等的电势都为 5 V。两支路分压比相等的条件仍对应 $50\ ^\circ\mathrm C$。`
        ),
        choose(
          '若右下方 8 kΩ 电阻突然断路，其他元件完好，比较器仍正常工作，风扇会怎样？',
          ['启动，不再受温度控制', '右支路几乎没有电流，热敏电阻上没有显著压降，B 点接近电源正端。'],
          ['停止，因为 B 点电势为零', '断路出现在 B 点下方。B 仍与电源正端通过热敏电阻相连。'],
          ['仍在原来的温度启动', '断路后，原先的分压关系不再成立。'],
          [
            '从 B 出发，检查它还能通过哪只电阻连到哪个电源端。',
            '比较器不分流，断路后热敏电阻中也没有持续电流。',
          ],
          '若断在上臂热敏电阻，B 会经 8 kΩ 接到零电势端。故诊断断路时应同时注明故障位置和取样位置。'
        )
      ),
    }
  }

  // P26 · Evidence for a nucleus, discrete exchanges and waves
  {
    // Repulsive Coulomb hyperbola in a fixed-nucleus model. The incident
    // asymptote is y=b and tan(theta/2)=a/b. Lengths share one scale.
    function coulomb(b, full, color) {
      const a = 8,
        d = Math.hypot(a, b)
      const X = (t) => -a + (b * b * Math.sinh(t) - a * a * Math.cosh(t)) / d
      const Y = (t) => b + (a * b * Math.exp(t)) / d
      const pts = []
      for (let j = -320; j <= 320; j++) {
        const u = j / 55,
          x = X(u),
          y = Y(u)
        if (Math.abs(x) > 153 || Math.abs(y) > 83) continue
        if (!full && (x > -44 || u >= 0)) continue
        pts.push([177 + x, 123 - y])
      }
      let art = p('M' + pts.map(([x, y]) => [x.toFixed(2), y.toFixed(2)].join(' ')).join(' '), color, 2.5)
      const idx = full ? pts.length - 1 : Math.floor(pts.length * 0.72)
      art += arrow(...pts[Math.max(0, idx - 10)], ...pts[idx], color, 2.6, 9)
      return art
    }
    function scattering(_, done) {
      let art =
        caption(180, 23, '单个金核附近 · 轨迹放大') +
        dash(23, 123, 334, 123, gray) +
        bead(177, 123, 1, 9) +
        t(177, 155, '金核', brick)
      art += coulomb(3, done, teal) + coulomb(46, done, blue)
      art += label(51, 66, '甲', blue) + label(51, 109, '乙', teal)
      if (done) art += caption(180, 196, '大角偏转可能回到入射侧', teal)
      else art += t(260, 196, '入射方向向右', gray)
      return plate(
        '两颗等速带正电的 α 粒子从左侧平行射向金核附近。甲的入射直线离核较远，乙的入射直线几乎对准原子核。',
        art,
        212
      )
    }
    const levels = [-8, -5, -2, -1]
    const starters = [3.5, 6, 7, 8.5],
      gate1 = [1, 3, 4],
      gate2 = [3, 6, 7]
    function capture([p, a, b]) {
      const energy = starters[p],
        one = gate1[a],
        two = gate2[b],
        ion = energy >= 8
      const jump = levels.indexOf(-8 + energy)
      const first = jump < 1 ? -1 : levels.indexOf(levels[jump] - one)
      const second = first < 1 ? -1 : levels.indexOf(levels[first] - two)
      return { energy, one, two, ion, jump, first, second }
    }
    function gate(x, y, s, k, ok) {
      const tone = ok ? 'jade' : 'slate',
        wave = ok ? teal : gray
      return (
        caption(x, y - 30, s) +
        panel(x - 57, y - 18, 114, 36, tone) +
        r(x - 50, y - 11, 100, 22, ivory) +
        waveTrain(x - 48, y, 96, 80 / k, 6, wave) +
        label(x, y + 40, `${k} eV`, wave)
      )
    }
    function detector(v, done) {
      const { energy, one, two, ion, jump, first, second } = capture(v)
      const Y = (e) => 44 - e * 20
      let art =
        caption(94, 21, '模型原子 · eV', ink) +
        r(60, 29, 112, 15, ice) +
        dash(60, Y(0), 172, Y(0)) +
        t(35, Y(0) + 5, '0', gray)
      for (const e of levels) art += l(60, Y(e), 172, Y(e), ink, 2) + t(35, Y(e) + 5, signed(e))
      const target = Y(-8 + energy)
      art +=
        arrow(82, Y(-8), 82, target, jump < 0 ? brick : teal, 2.6) +
        (jump < 0
          ? o(82, target, 5, ivory, brick, 2) + l(78, target + 4, 86, target - 4, brick, 1.9)
          : dot(82, target, 3, teal))
      if (first >= 0) art += arrow(116, Y(levels[jump]), 116, Y(levels[first]), blue, 2.5)
      if (second >= 0) art += arrow(150, Y(levels[first]), 150, Y(levels[second]), blue, 2.5)
      art += sourceHead(63, 239, teal) + waveTrain(63, 239, 107, 79 / energy, 7, teal)
      art += gate(272, 62, '第一枚', one, first >= 0) + gate(272, 169, '第二枚', two, second >= 0)
      art += caption(
        270,
        243,
        done
          ? '符合记录'
          : ion
            ? '已电离'
            : jump < 0
              ? '未吸收'
              : first < 0
                ? '首枚未匹配'
                : second < 0
                  ? '次枚未匹配'
                  : '两枚匹配',
        done ? teal : gray
      )
      return plate(
        `从基态负八电子伏吸收能量 ${energy} 电子伏的尝试。先后选择 ${one} 和 ${two} 电子伏的光子作为符合记录条件。`,
        art,
        264
      )
    }
    function compare(_, done) {
      let art = caption(92, 22, '光子甲 · 5 eV') + caption(270, 22, '光子乙 · 9 eV') + split(180, 20, 208)
      art += rep(2, (j) => {
        const x = 94 + j * 176
        return (
          r(x - 42, 37, 89, 18, ice) +
          dash(x - 42, 55, x + 47, 55) +
          rep(
            4,
            (k) =>
              l(x - 42, 55 - 18 * levels[k], x + 47, 55 - 18 * levels[k], ink, 1.9) +
              t(x - 59, 60 - 18 * levels[k], signed(levels[k]))
          ) +
          t(x - 59, 60, '0', gray) +
          arrow(x, 199, x, j ? 37 : 109, blue, 2.5) +
          (done ? label(x, 223, j ? '电离' : '未吸收', j ? teal : brick) : '')
        )
      })
      return plate('两只相同的模型原子分别吸收一个光子的尝试。甲瞄准负三电子伏，乙瞄准正一电子伏。', art, 244)
    }
    function sameGap(i, done) {
      const show = i + Number(done)
      const levels = [-9, -7, -5, -3]
      const Y = (n) => 176 - 44 * n
      let art = caption(180, 22, '等间隔能级示例 · 单位 eV')
      for (const [n, e] of levels.entries())
        art += l(59, Y(n), 307, Y(n), ink, 1.9) + t(34, Y(n) + 5, signed(e))
      if (show)
        for (const [j, [a, b]] of [
          [3, 2],
          [2, 1],
          [1, 0],
          [3, 1],
          [2, 0],
          [3, 0],
        ].entries()) {
          if (j >= 3 && show < 2) continue
          const x = 80 + 39 * j
          art += arrow(x, Y(a), x, Y(b), [ink, teal, blue, plum][a - b], 2.6)
          if (show > 1) art += t(x, 198, `${(a - b) * 2}`, [ink, teal, blue, plum][a - b])
        }
      if (done) art += caption(180, 229, ['逐级回落共三枚', '六对能级 · 三种能量'][i], teal)
      else if (i) art += t(180, 206, '图示其中一条路径', gray)
      return plate('从高到低有负三、负五、负七、负九电子伏四个等间隔能级。', art, 245)
    }
    function collide(i, done) {
      const levels = [-13.6, -3.4, -1.51, -0.85]
      const yy = [181, 116, 80, 55]
      let art = caption(180, 23, '氢原子 · eV · 级间距示意')
      for (let j = 0; j < 4; j++) {
        art +=
          l(64, yy[j], 258, yy[j], ink, 2) +
          t(34, yy[j] + 5, signed(levels[j])) +
          t(303, yy[j] + 5, `n = ${j + 1}`, gray)
      }
      const show = i + Number(done)
      if (!i && !done)
        art +=
          bead(88, 150, -1, 11) + arrow(104, 150, 154, 150, blue, 2.4) + label(201, 155, '12.40 eV', blue)
      if (show && i < 3) art += arrow(113, 181, 113, 80, teal, 2.7)
      if (show >= 2 && i < 3) {
        art += rep(2, (j) => arrow(169 + j * 40, 80, 169 + j * 40, j === 0 ? 116 : 181, blue, 2.6))
        art += arrow(143, 116, 143, 181, blue, 2.6)
      }
      if (i === 3) art += waveTrain(90, 150, 65, 18, 6, plum) + t(205, 155, '光子 12.40 eV', plum)
      if (done)
        art += caption(
          180,
          218,
          ['最高能到 n = 3', '三种可能的光子能量', '可见光约 656 nm', '同能量的光子不能激发'][i],
          teal
        )

      return plate(
        '基态、第二、第三、第四能级的能量依次为负十三点六、负三点四、负一点五一和负零点八五电子伏。',
        art,
        233
      )
    }
    islandMissions['P26-1'] = {
      title: '星屿光谱台',
      crew: 'tower',
      brief: '从同一原子先后发出的两枚光子中认回台站信号。',
      intro:
        '星屿光谱台只认特定的两次闪光。先让模型原子吸收一枚光子，再筛出同一原子回到基态时依次发出的两枚光子。',
      observe: lesson(
        '从散射轨迹读出正电荷的位置',
        tex`金箔实验中，绝大多数 $\alpha$ 粒子几乎直穿，极少数返回入射一侧。放大单个金核附近。两颗带正电的粒子初速度相同，忽略核反冲。`,
        scattering,
        choose(
          '把原子中的主要正电荷集中在极小的核内，哪一束更容易在金核附近发生大角偏转？',
          ['乙', '它的入射直线更接近原子核，斥力能使其运动方向大幅改变。'],
          ['甲', '甲的入射直线离核较远，受到的库仑力更弱。'],
          ['两束相同', '入射速度相同，离核的远近仍然不同。'],
          [
            '比较两条入射直线与核中心的垂直距离。',
            '越靠近带正电的核，静电斥力越强。想象正对着金核射入的极端情况。',
          ],
          '只有很少一部分粒子经过核附近，才会有极大偏角。散射实验支持有核结构。要了解原子能量怎样取值，还要研究它吸收和发射的光。'
        )
      ),
      operate: bench(
        '筛出同一原子的连续闪光',
        '模型原子只有图中四个束缚能级，零为电离界限。每次从基态出发，照入一枚光子。忽略反冲、线宽和选择定则。两个读出窗依次筛选同一原子的发射记录，只画匹配的跃迁。',
        {
          goal: '找一条恰经两次发光回到基态的路径。第一枚光子须低于 2 eV，第二枚须高于 5 eV。两次发光之间没有其他能量交换。',
          controls: [
            control(
              '入射光子能量',
              starters.map((a) => `${a} eV`)
            ),
            control(
              '第一枚读出窗',
              gate1.map((a) => `${a} eV`),
              2
            ),
            control(
              '第二枚读出窗',
              gate2.map((a) => `${a} eV`),
              2
            ),
          ],
          picture: detector,
          meters: (v) => {
            const { ion, jump, first, second } = capture(v)
            return [
              ['吸收后', ion ? '电离' : jump < 0 ? '未激发' : signed(levels[jump]) + ' eV'],
              ['连续匹配', first < 0 ? '0 枚' : second < 0 ? '1 枚' : '2 枚'],
            ]
          },
          check: (v) => {
            const { one, two, ion, jump, first, second } = capture(v)
            if (ion) return '入射能量超过电离所需的 8 eV。电子可脱离束缚，不能按四级模型完成这次回落。'
            if (jump < 0) return '从 −8 eV 向上加上入射光子的能量，箭头尖端没有落在任何一条能级线上。'
            if (one >= 2) return '第一枚读出窗太高。把它调到 2 eV 以下，再寻找两条相距很近的能级。'
            if (first < 0)
              return '从当前激发态减去第一枚光子的能量，没有对应的较低能级。重新选择最初的激发态。'
            if (two <= 5) return '第一枚已经匹配。第二枚还要高于 5 eV，才能让远端接收。'
            if (second !== 0)
              return '第二枚要从中间能级一直落到 −8 eV。检查两枚光子的能量之和与最初入射能量是否一致。'
            return true
          },
          hints: [
            '先找相邻能级中低于 2 eV 的间隔。第一枚光子只能来自这样的间隔。',
            '从这两级中较高的一级倒推入射光子的能量。',
            '第二枚光子的能量等于中间能级减去基态能量。读出窗只筛选记录，不能改变原子的实际跃迁。',
          ],
          pass: '吸收 7 eV，跃迁至 −1 eV。回落到 −2 eV 时发出 1 eV，再到 −8 eV 时发出 6 eV。两枚的能量之和等于最初吸收的能量。',
          submit: '核验双光子记录',
        }
      ),
      discover: lesson(
        '同样没落在黑线上，结果却不同',
        '仍用刚才的模型，从 −8 eV 基态开始，每次只考虑一个光子的吸收。向上箭头表示把光子能量加到初始能量后的试算位置，单位 eV。',
        compare,
        choose(
          '甲提供 5 eV，乙提供 9 eV。哪种结果符合这个模型？',
          [
            '甲不能激发，乙能使原子电离',
            '束缚能级之间需要精确匹配。超过电离阈值后，电子的动能可以连续取值。',
          ],
          ['两者都不能吸收', '零之上是连续态。电离所需能量以外的部分可成为电子的动能。'],
          ['甲跃到 −5 eV，乙跃到 −1 eV', '吸收一个光子时要计入其全部能量。题设没有让多余能量流走的途径。'],
          ['把 −8 eV 分别与 5 eV、9 eV 相加。', '负值要核对能级，正值要考虑电子是否还受束缚。'],
          '甲的试算位置为 −3 eV，没有对应能级。乙超过电离阈值 1 eV，忽略反冲时电子到无穷远的动能为 1 eV。'
        )
      ),
      derive: lesson(
        '按路径数光子，按能量差认谱线',
        tex`单次跃迁发射光子的能量 $h\nu=E_{\text{高}}-E_{\text{低}}$。换一组四个等间隔能级，忽略选择定则。`,
        sameGap,
        fill(
          '一个原子从 −3 eV 回到 −9 eV，不再吸收能量，最多能发出几枚光子？',
          3,
          '枚',
          '一枚对应一次向下跃迁。一个原子同一时刻只能在一个能级。',
          ['从上到下列出所有能经过的能级。', '若每次只下降一格，可发生多少次变化？'],
          '原子可依次经过 −5、−7 eV 两个中间能级。共三次跃迁，每次发出一枚 2 eV 的光子。'
        ),
        fill(
          '大量这样的原子都从 −3 eV 开始，所有向下跃迁均能发生。最多有几条不同频率的谱线？',
          3,
          '条',
          '六对能级可能产生相同的能量差，先去掉重复项。',
          ['列出相距一格、两格、三格的全部情况。', '同样的能量差对应同样的频率。'],
          '六对能级的能量差只有 2、4、6 eV 三种。用能级配对数作谱线数，还需要各能量差互不相同。'
        )
      ),
      guide: lesson(
        '电子碰撞也要刚好对上能级差吗',
        tex`用动能 12.40 eV 的电子分别碰撞大量基态氢原子，每个原子只受一次碰撞。忽略反冲和选择定则，能量按图中数值计算。电子可把一部分动能交给原子。`,
        collide,
        fill(
          '氢原子可达到的最高主量子数 n 是多少？',
          3,
          '',
          '从基态到某一级所需的能量，至多等于入射电子的初动能。',
          ['从每个较高能级的能量减去 −13.60 eV。', '入射电子可带着剩余动能离开。'],
          '激发到 n = 3 需 12.09 eV，电子还可带走 0.31 eV。到 n = 4 要 12.75 eV，入射电子能量不足。'
        ),
        choose(
          '这些原子回落时，可能发出的光子能量有哪些？',
          ['1.89、10.20、12.09 eV', '三条向下跃迁都要考虑，第二级到基态也能发光。'],
          ['只有 12.09 eV', '最高级可以直接回到基态，也可以经过第二级。'],
          ['1.89、10.20、12.40 eV', '12.40 eV 是电子碰撞前的动能，原子未必收下全部动能。'],
          ['把最高能到达的能级以及它下面的各能级列出来。', '从每一对能级中取较高能量减去较低能量。'],
          '3 到 2、2 到 1、3 到 1 分别发出 1.89、10.20、12.09 eV 光子。前两种能量恰好相加等于第三种。'
        ),
        fill(
          tex`接收器只记录 380 至 750 nm。取 $hc=1240\ \mathrm{eV\cdot nm}$，它能读出的谱线波长约多少？取整数。`,
          656,
          'nm',
          '波长与光子能量成反比。先从能量最小的光子试算。',
          [tex`由 $h\nu=hc/\lambda$ 求波长。`, '逐一用 1240 除以用 eV 表示的能量，再核对接收范围。'],
          tex`$1240/1.89\approx656$，另两条波长约 122、103 nm，均在可见范围之外。`
        ),
        choose(
          '改用能量同为 12.40 eV 的光子照射这些基态氢原子，只考虑单光子吸收。还能收到刚才的可见谱线吗？',
          ['不能，光子能量和能级差不匹配', '它介于 12.09 与 12.75 eV 之间，又低于 13.60 eV。'],
          ['能，光子只交出 12.09 eV', '完全吸收一个光子时，不能留下部分光子能量继续飞行。'],
          ['能，光子先将原子电离', '从基态电离需要至少 13.60 eV。'],
          [
            '比较光子吸收和电子碰撞后还能否有入射粒子带走剩余能量。',
            '核对从基态到各束缚态的能量差和电离界限。',
          ],
          '碰撞电子有剩余动能的自由度。单光子吸收若到束缚态，则必须恰好提供能级差。两种激发方式给出不同的筛选条件。'
        )
      ),
    }
  }

  {
    // One ideal photocathode tested separately at three wavelengths. For
    // each test the fastest electron is emitted along the plate normal.
    const energies = [2, 2.8, 3.2],
      colors = [brick, blue, plum]
    const works = [1.8, 2.4, 3.4],
      brakes = [0.15, 0.5, 0.9]
    const state = (k) => (k === 0 ? '未逸出' : k < 1 ? '折返' : '到达')
    function testTube([a, b]) {
      const W = works[a],
        U = brakes[b]
      const K = energies.map((e) => Math.max(0, e - W))
      return { W, U, K, reach: K.map((k) => k / U) }
    }
    function tube(v, done) {
      const { W, U, reach } = testTube(v)
      let art = caption(105, 23, '光阴极 K', brick) + caption(270, 23, '收集极 A', blue)
      art += panel(98, 38, 16, 155, ['sand', 'ochre', 'slate'][v[0]]) + panel(260, 38, 16, 155, 'azure')
      art += rep(3, (j) => {
        const y = 60 + 55 * j,
          q = reach[j],
          end = 114 + 146 * Math.min(1, q),
          color = colors[j]
        let row =
          waveTrain(19, y, 78, 51 / energies[j], 5, color) +
          t(58, y - 13, `${energies[j].toFixed(1)} eV`, color) +
          t(315, y + 5, state(q), q >= 1 ? teal : q ? brick : gray)
        if (q) row += arrow(114, y, end, y, ink, 2.5) + bead((114 + end) / 2, y, -1, 8)
        if (q > 0 && q < 1)
          row += l(end, y - 7, end, y + 7, brick, 1.9) + arrow(end - 1, y + 13, 117, y + 13, brick, 1.8, 6)
        return row
      })
      art +=
        mark(106, 208, 1, brick, 5) +
        mark(268, 208, -1, blue, 5) +
        arrow(238, 208, 238 - 103 * U, 208, teal, 2.6) +
        label(180, 233, '电子受电场力向左', teal)
      if (done) art += tick(316, 197)
      return plate(
        `逸出功 ${W} 电子伏，反向电压 ${U} 伏。三次照射时最快的光电子依次${reach.map(state).join('、')}。`,
        art,
        248
      )
    }
    function count(_, done) {
      let art = caption(180, 22, '同种金属 · 同一照射面积')
      for (const j of [0, 1]) {
        const x = 94 + 172 * j
        art += panel(x - 57, 140, 114, 12, 'sand') + t(x, 178, j ? '较弱的紫光' : '较强的红光')
        for (let k = 0; k < (j ? 2 : 5); k++) {
          const X = x + (k - (j ? 0.5 : 2)) * 22
          art +=
            g(X, 43, waveTrain(0, 0, 78, j ? 15 : 24, j ? 4 : 6, j ? plum : brick), 90) +
            arrow(X, 121, X, 136, j ? plum : brick, 1.7, 5)
        }
        if (done) art += t(x, 205, j ? '有光电子逸出' : '无光电子逸出', j ? teal : brick)
      }
      return plate('较强红光和较弱紫光分别照射同一金属表面。', art, 223)
    }
    function plot(_, done) {
      let art =
        axis(149, 177, 335, 23, '', '', 186, 26) + t(132, 26, 'I', gray, 16) + t(302, 201, 'U / V', gray)
      art += t(63, 204, '−1.0') + t(149, 204, '0')
      for (const j of [0, 1]) {
        const h = j ? 125 : 62.5,
          c = j ? teal : brick
        art +=
          curve((x) => [63 + x * 226, 177 - h * x * x * (3 - 2 * x)], 0, 1, c, 2.6) +
          l(289, 177 - h, 327, 177 - h, c, 2.6) +
          dash(149, 177 - h, 290, 177 - h, gray) +
          label(305, 165 - h, j ? '乙' : '甲', c)
      }
      art += dot(63, 177, 4, ink)
      if (done)
        art +=
          o(63, 177, 12, 'none', brick, 2) +
          label(75, 138, '同一端点', brick) +
          caption(180, 228, '遏止电压相同 · 饱和电流不同', teal)
      return plate(
        '横轴为收集极相对光阴极的电压。两条光电流曲线都从负一点零伏处开始上升，乙的饱和电流是甲的两倍。',
        art,
        244
      )
    }
    function energy(i, done) {
      let art =
        caption(180, 25, '一个光子 · 3.6 eV') +
        r(36, 44, 288, 23, plum) +
        label(132, 102, '逸出功 2.6 eV', brick) +
        r(36, 113, 208, 23, orange) +
        r(244, 113, 80, 23, teal)
      art += label(283, 102, !i && !done ? '?' : '1.0 eV', teal)
      if (!i && done) art += caption(180, 184, '最多 1.0 eV 成为初动能', teal)
      if (i) {
        art +=
          panel(62, 156, 13, 45, 'ochre') +
          panel(288, 156, 13, 45, 'azure') +
          bead(107, 179, -1, 11) +
          arrow(125, 179, 205, 179, ink, 2.5) +
          arrow(270, 192, 208, 192, brick, 2.3) +
          mark(41, 178, 1, brick, 5) +
          mark(322, 178, -1, blue, 5)
        if (done) art += label(176, 221, '克服电场力做功 1.0 eV', brick)
      }
      return plate('入射光子能量三点六电子伏，金属逸出功二点六电子伏。', art, 235)
    }
    function lamps(i, done) {
      let art = caption(180, 23, '各束入射功率均为 9.6 nW')
      art += rep(2, (j) => {
        const x = 94 + 172 * j
        let view =
          panel(x - 23, 38, 46, 27, 'slate') +
          panel(x - 31, 55, 62, 14, 'ochre') +
          r(x - 21, 67, 42, 4, j ? blue : plum) +
          g(x, 74, waveTrain(0, 0, 53, j ? 22 : 16.5, 8, j ? blue : plum), 90) +
          panel(x - 58, 132, 116, 12, 'sand') +
          t(x, 168, j ? '乙 · 3.0 eV' : '甲 · 4.0 eV', j ? blue : plum)
        if (i === 0 && done && !j) view += label(x, 196, '每秒 150 亿枚', teal)
        if ((i === 1 && done && !j) || (i >= 2 && i < 3 && (!j || done)))
          view += label(x, 198, (j ? '0.32' : '0.24') + ' nA', teal)
        if (i === 3 && done) view += label(x, 195, j ? '已截止' : '仍有电流', j ? gray : teal)
        return view
      })
      if (i === 3) art += caption(180, 226, '反向电压 1.0 V · 两束同时照射', brick)
      else if (i) art += caption(180, 226, '平均每十枚光子产生一个光电子', gray)
      return plate('两束单色光功率相等。甲每枚光子四电子伏，乙每枚光子三电子伏，所照金属相同。', art, 243)
    }
    islandMissions['P26-2'] = {
      title: '紫灯分拣室',
      crew: 'cell',
      brief: '设置光电管，让警示灯和背景灯不再触发紫灯信号。',
      intro:
        '灯塔接收器同时面对红色警示灯、蓝色背景灯和紫色信标。要让红光连电子都放不出，再用反向电压拦下蓝光的光电子。',
      observe: lesson(
        '光很强就能打出电子吗',
        '同一金属的截止频率高于红光频率、低于紫光频率。两束光都在通常单光子作用的范围内。',
        count,
        choose(
          '红光更强，紫光更弱。能使金属发生光电效应的是哪束光？',
          ['只有紫光', '紫光每枚光子都具有足以克服逸出功的能量。'],
          ['只有红光', '增强红光能增加到达的光子数，每枚光子的能量仍由红光频率决定。'],
          ['两束都能', '通常的单光子过程不会把许多低能量光子依次积攒给同一个电子。'],
          ['题目给出了金属的截止频率与两种光频率的关系。', tex`比较一枚光子的 $h\nu$ 与逸出功 $h\nu_0$。`],
          '要先检查有没有光电子逸出。只有在能够逸出的条件下，才进一步讨论光强、光电子数与饱和光电流。'
        )
      ),
      operate: bench(
        '让两道筛选各管一件事',
        '三束光依次照同一透射式光阴极。图中三行是三次独立测试。收集极电势较低，两极间是匀强电场。只画垂直于极板射出的最快电子，折返箭头错开标注。忽略接触电势和碰撞。',
        {
          goal: '红光 2.0 eV 不能使电子逸出。蓝光 2.8 eV 放出的电子全部折返。紫光 3.2 eV 放出的最快电子能到达收集极。',
          controls: [
            control(
              '光阴极逸出功',
              works.map((n) => `${n} eV`)
            ),
            control(
              '反向电压大小',
              brakes.map((n) => `${n} V`),
              2
            ),
          ],
          picture: tube,
          meters: (v) => {
            const { K } = testTube(v)
            return K.map((k, j) => [
              ['红光', '蓝光', '紫光'][j] + '最大初动能',
              k ? `${rounded(k)} eV` : '无逸出',
            ])
          },
          check: (v) => {
            const { reach } = testTube(v)
            if (reach[0])
              return '红光已经放出了电子。即使用电场把电子推回，仍发生了光电效应。提高阴极的逸出功。'
            if (!reach[1]) return '蓝光还没能让电子离开阴极。选一个能阻止红光、又让蓝光产生电子的材料。'
            if (reach[1] >= 1)
              return '蓝光的最快电子还能到达收集极。让电子穿过全程需要克服的电场力做功大一些。'
            if (reach[2] < 1) return '反向电压过高，连紫光的最快电子也折返了。核对两种光对应的最大初动能。'
            return true
          },
          hints: [
            '反向电压作用于已经逸出的电子。先用逸出功满足红光和蓝光的要求。',
            '最快的光电子初动能等于光子能量减去逸出功。',
            tex`若反向电压为 $U$，需要 $E_{k\text{蓝}}<eU<E_{k\text{紫}}$。`,
          ],
          pass: '逸出功 2.4 eV 可挡住红光。蓝光与紫光对应的最大初动能为 0.4、0.8 eV，反向电压 0.5 V 能把它们分开。',
          submit: '用三束光复测',
        }
      ),
      discover: lesson(
        '同一个截止点，两条不同的曲线',
        tex`同一理想光电管分别接受两束单色光。横轴 $U=\varphi_A-\varphi_K$，负值表示收集极相对光阴极电势较低。纵轴是光电流大小。`,
        plot,
        choose(
          '由这两条示意曲线能得到什么结论？',
          ['两次最大初动能相同，乙每秒逸出的电子更多', '反向截止点相同，饱和平台高度不同。'],
          [
            '乙的最大初动能更大',
            '饱和电流反映每秒收集的电荷量。能阻住最快电子的反向电压才反映其最大初动能。',
          ],
          ['乙光频率是甲的两倍', '同一阴极的逸出功相同。两个反向截止点重合，光子能量就相同。'],
          ['左端的电流刚好降到零，右端的电流已接近饱和。', '截止点看最快电子，平台看每秒逸出的电子总数。'],
          tex`两次的遏止电压大小都是 1 V，最大初动能都是 1 eV。饱和时所有光电子都被收集，$I_{\text{饱}}=Ne$，其中 $N$ 是每秒逸出数。`
        )
      ),
      derive: lesson(
        '把电子伏用在两个不同的过程里',
        '每个 3.6 eV 的光子可把能量交给一个电子，金属逸出功为 2.6 eV。题中电子受到的电场力都沿两板法线方向。',
        energy,
        fill(
          '从金属表面刚逸出时，电子的最大初动能是多少？',
          1,
          'eV',
          '刚逸出时还未在外电场中走过距离。',
          ['离开表面至少消耗逸出功。', '取损失最少的情况，用入射光子能量减去逸出功。'],
          tex`能量守恒给出 $E_{k\max}=h\nu-W_0=1.0\ \mathrm{eV}$。有额外能量损失的电子初动能更小。`
        ),
        fill(
          '给两极加反向电压。要让沿法线射出的最快电子刚在收集极前停住，电压大小应为多少？',
          1,
          'V',
          '题目要电压的大小，电子的电荷量大小为 e。',
          [
            '最快电子到达临界位置时，动能降为零。',
            tex`$E_{k\max}=eU_{\text{遏}}$，一个电子克服 1 V 电势差需 1 eV。`,
          ],
          tex`由动能定理 $0-E_{k\max}=-eU_{\text{遏}}$。遏止电压大小为 1 V，若横轴为收集极相对光阴极的电压，截止点在 $-1\ \mathrm V$。`
        )
      ),
      guide: lesson(
        '相同功率的两束光',
        tex`两束单色光分别照同一金属，逸出功 2.4 eV。每束光入射功率都为 9.6 nW，平均每十枚入射光子放出一个光电子。取 $e=1.6\times10^{-19}\ \mathrm C$。`,
        lamps,
        fill(
          '甲光子能量为 4.0 eV。每秒照到金属表面的甲光子有多少亿枚？',
          150,
          '亿枚',
          '先将电子伏换为焦耳。最后把个数折算为亿。',
          [
            tex`每枚的能量为 $4.0\times1.6\times10^{-19}\ \mathrm J$。`,
            tex`每秒光子数乘一枚的能量，得到 $9.6\times10^{-9}\ \mathrm W$。`,
          ],
          tex`每秒 $9.6\times10^{-9}/(6.4\times10^{-19})=1.5\times10^{10}$ 枚，即 150 亿枚。`
        ),
        fill(
          '只开甲灯，所有光电子均被收集，饱和光电流为多少？',
          0.24,
          'nA',
          '入射光子数还要乘以 10% 才是逸出电子数。',
          ['每秒逸出 15 亿个电子。', '乘元电荷得到安培数，再换成纳安。'],
          tex`$I_{\text{甲}}=1.5\times10^9\times1.6\times10^{-19}=2.4\times10^{-10}\ \mathrm A=0.24\ \mathrm{nA}$。`
        ),
        fill(
          '改为只开乙灯，每枚光子 3.0 eV。饱和光电流是多少？',
          0.32,
          'nA',
          '每秒总能量相同，一枚能量更低时，光子数反而更多。',
          ['两种光都超过了截止频率，放出电子的比例也相同。', '每秒乙光子数与甲光子数之比为 4 比 3。'],
          tex`$I_{\text{乙}}=I_{\text{甲}}\times4/3=0.32\ \mathrm{nA}$。单枚能量更大与饱和电流更大是两个不同的判断。`
        ),
        choose(
          '现在两束同时照射，反向电压大小为 1.0 V。忽略相互作用，沿法线方向有最快电子逸出。哪一束能贡献光电流？',
          [
            '只有甲，电流大小还不能确定',
            '两束光对应的最大初动能分别为 1.6 和 0.6 eV。甲中能通过反向电场的电子比例未知。',
          ],
          ['只有乙，因为它的饱和电流更大', '饱和电流给出电子总数。反向电场要筛选的是电子沿法线的运动能力。'],
          ['两束都能，合计 0.56 nA', '只有充分正向收集，两束光的饱和电流才能直接相加。'],
          ['先分别减去逸出功。', '再与穿越反向电场所需的 1.0 eV 比较。'],
          '乙的电子全部折返。甲至少有一部分电子能被收集，具体比例取决于逸出电子的速度大小和方向分布。只知道最大初动能无法算出该电流。'
        )
      ),
    }
  }

  {
    // First-order electron diffraction in the stated paraxial model.
    const accelerating = [400, 900, 1600],
      distances = [64, 120, 180]
    function rings([v, l]) {
      const U = accelerating[v],
        L = distances[l],
        lambda = 1.23 / Math.sqrt(U)
      const radii = [0.4, 0.25].map((d) => (lambda * L) / d)
      const inside = radii.map((r) => r >= 11 && r <= 21)
      return { U, L, lambda, radii, inside }
    }
    function photo(x, y, R, spotCounts) {
      let art = o(x, y, R, '#12323a', ink, 3) + o(x, y, R - 4, 'none', '#375b68', 2)
      for (const [j, n] of spotCounts.entries()) {
        const radius = R * (j ? 0.73 : 0.45)
        art += rep(n, (k) => {
          const [u, v] = xy(x, y, radius + Math.sin(73 * k + 2) * 1.8, k * 137.508 + j * 9)
          return r(u - 1.4, v - 1.4, 2.8, 2.8, k % 3 ? mint : ivory)
        })
      }
      return art
    }
    function screen(_, done) {
      let art =
        photo(93, 99, 73, [5, 4]) +
        photo(267, 99, 73, [193, 224]) +
        t(93, 196, '刚开始记录') +
        t(267, 196, '长时间累积')
      if (done) art += caption(180, 227, '单次有落点 · 总体有衍射环', teal)
      return plate('左侧为刚出现的零散亮点，右侧为长时间累积后出现的两条同心亮环。', art, 243)
    }
    function image(v, done) {
      const { U, L, radii, inside } = rings(v)
      const x = 110,
        y = 125,
        a = 2.06
      let art = caption(x, 23, '屏面 · 两条一级环') + o(x, y, 98, '#12323a', ink, 2.3)
      art += o(x, y, 21 * a, '#386755', 'none', 0) + o(x, y, 11 * a, '#12323a', 'none', 0)
      for (const rad of [11, 21]) art += arc(x, y, rad * a, 0, 360, '#97bfaf', 1.3, '4 3')
      for (let j = 0; j < 2; j++) {
        const rad = radii[j] * a
        art += o(x, y, rad, 'none', inside[j] ? mint : peach, 2.4)
        art += rep(46, (k) => dot(...xy(x, y, rad + 0.9 * Math.sin(k * 37), k * 137.508), 1.1, ivory))
      }
      art += dot(x, y, 3, ivory)
      const u = 221,
        y0 = 128,
        X = u + L * 0.55
      art +=
        caption(280, 40, '侧视图') +
        g(u + 12, y0, sourceHead(0, 0, teal), 0, 0.55) +
        dash(u + 12, y0, X + 20, y0, gray) +
        panel(u + 16, y0 - 20, 7, 40, 'sand')
      for (const [j, rad] of radii.entries()) {
        for (const dir of [-1, 1]) art += l(u + 20, y0, X + 20, y0 + dir * rad * 0.55, j ? blue : teal, 1.5)
      }
      art +=
        panel(X + 20, 89, 6, 78, 'slate') + label(u + 24, 87, '薄膜', brick) + label(X + 19, 69, '屏', gray)
      art += dim(u + 20, 184, X + 20, 184, ink) + label(279, 207, `${L} mm`, gray)
      art += caption(180, 246, done ? '两条亮环都落在绿色区域' : '绿色区域的半径为 11 至 21 mm', teal)
      return plate(
        `加速电压 ${U} 伏，屏距 ${L} 毫米，屏面两条衍射环的半径为 ${rounded(radii[0])} 与 ${rounded(radii[1])} 毫米，绿色为探测区。`,
        art,
        262
      )
    }
    function scaling(_, done) {
      let art = rep(2, (j) => {
        const x = 92 + j * 176
        return (
          photo(x, 111, 65, [157, 185]) +
          caption(x, 28, j ? '提高电压后' : '初始') +
          t(x, 201, j ? '4U · 2L' : 'U · L') +
          (done ? t(x, 228, j ? '波长 λ/2' : '波长 λ', teal) : '')
        )
      })
      return plate('更换加速电压与屏距前后，两张按相同比例显示的照片，衍射环半径相同。', art, 243)
    }
    function gain(i, done) {
      let art =
        panel(42, 45, 14, 117, 'azure') +
        panel(303, 45, 14, 117, 'clay') +
        rep(4, (j) => mark(49, 59 + 29 * j, -1, ink, 3) + mark(310, 59 + 29 * j, 1, ink, 3)) +
        caption(180, 24, '由静止出发 · 电压大小 U') +
        arrow(261, 73, 99, 73, blue, 2.1) +
        label(180, 63, '电场', blue) +
        bead(77, 120, -1, 11) +
        arrow(95, 120, 262, 120, teal, 2.6) +
        bead(279, 120, -1, 11) +
        t(189, 145, '电子向右加速', teal)
      if (i) art += caption(117, 185, 'p = mv') + caption(236, 185, 'Eₖ = mv² / 2')
      if (done) art += caption(180, 216, i ? '动量加倍时，波长减半' : '动能增量 eU', teal)
      return plate('电子在两块平行板之间由静止出发，沿电场反方向朝正极板加速。', art, 232)
    }
    function selector(i, done) {
      let art = caption(180, 22, i < 3 ? '正离子 · 速度选择器' : '拆去选择器 · 分别从静止加速')
      if (i === 3) {
        art += rep(2, (j) => {
          const y = 76 + 83 * j,
            x = 88
          return (
            t(42, y + 5, j ? 'α 粒子' : '质子') +
            bead(x, y, 1, j ? 14 : 9) +
            arrow(x + 21, y, 233, y, teal, 2.5) +
            waveTrain(144, y - 19, 88, 22, 5, plum) +
            t(289, y + 5, j ? (done ? '100 V' : '?') : '800 V', ink)
          )
        })
        art += caption(180, 220, '要求两束的物质波波长相同', plum)
      } else {
        art += fieldPatch(47, 50, 266, 123, false, 35, 29) + dash(20, 112, 339, 112, gray, 1.4)
        art +=
          i || done
            ? conductor(43, 37, 274, 1) + conductor(43, 173, 274, -1)
            : panel(43, 37, 274, 13, 'slate') + panel(43, 173, 274, 13, 'slate')
        art += bead(158, 112, 1, 11) + arrow(172, 112, 271, 112, teal, 2.5) + label(232, 98, 'v', teal, 16)
        if (i || done)
          art +=
            arrow(158, 112, 158, 66, blue, 2.6) +
            arrow(158, 112, 158, 158, brick, 2.6) +
            label(119, 72, '磁力', blue) +
            label(117, 154, '电场力', brick)
        if (done) art += caption(180, 222, ['电场向下', '速度 40 km/s', '质子的波长为 α 粒子的四倍'][i], teal)
      }
      return plate(
        i === 3
          ? '质子由八百伏电压加速。另一个电场从静止加速 α 粒子，要求两束出射后的波长相同。'
          : '正离子向右匀速直线通过选择器，磁场垂直纸面向里，电场竖直。',
        art,
        238
      )
    }
    islandMissions['P26-3'] = {
      title: '晶砂衍射室',
      crew: 'tower',
      brief: '校准电子束，把样品的两条衍射环都送到探测带上。',
      intro:
        '晶砂薄膜的衍射图像能帮助鉴别材料。风暴损坏了屏幕的中心和外沿，只剩一圈探测带可用。调整电子束和屏距找回两条环。',
      observe: lesson(
        '一个亮点和一张照片能告诉我们什么',
        '电子逐个通过晶体薄膜，屏上记录每个电子的落点。探测器中央直射束已被挡住，图中显示散射电子的落点。',
        screen,
        choose(
          '从左图的零散亮点到右图的两条环，哪些证据应一起保留？',
          ['单次探测有确定落点，大量落点呈衍射分布', '亮点和衍射图样描述了观测的两个不同方面。'],
          [
            '每个电子一次就在屏上画出一整圈',
            '单次探测记录的是一个局部事件。环形分布要积累大量记录才能看清。',
          ],
          ['环形图样一定来自同时到达的电子互相碰撞', '束流很弱，电子逐个经过薄膜，衍射分布仍能形成。'],
          ['先区分一次探测与许多次探测。', '思考晶体周期排列为什么能使不同方向上的电子出现概率有差别。'],
          '晶体中原子有规则地排列。由大量电子落点显示的衍射图样提供了电子具有波动性的证据，而每次记录仍是局部的。'
        )
      ),
      operate: bench(
        '修复环形探测带',
        tex`从静止加速电子，给定近似式 $\lambda=1.23/\sqrt U$，电压用 V，波长用 nm。薄膜两组晶面间距 $d$ 分别为 0.40、0.25 nm。按小角近似，一级环半径 $r\approx L\lambda/d$，$L$ 为薄膜到屏的距离。`,
        {
          goal: '使两条一级环都落在半径 11 至 21 mm 的绿色区域内。只考虑这两条环，按给定近似式判定。',
          controls: [
            control(
              '加速电压 U',
              accelerating.map((a) => `${a} V`)
            ),
            control(
              '屏距 L',
              distances.map((a) => `${a} mm`),
              2
            ),
          ],
          picture: image,
          meters: (v) => {
            const { lambda, radii } = rings(v)
            return [
              ['物质波波长', `${rounded(lambda, 5)} nm`],
              ['内环半径', `${rounded(radii[0])} mm`],
              ['外环半径', `${rounded(radii[1])} mm`],
            ]
          },
          check: (v) => {
            const { radii } = rings(v)
            if (radii[0] < 11)
              return radii[1] < 11
                ? '两条环都在内孔里。拉远屏面，或降低电压让波长变长。'
                : '内环落进了中心盲区。放大图样时还要检查外环是否越过 21 mm。'
            if (radii[1] > 21)
              return radii[0] > 21
                ? '两条环都越过外沿了。缩短屏距，或提高电压使波长变短。'
                : '外环超出可用区域。提高加速电压会同时缩小两条环，记得检查内环。'
            return true
          },
          hints: [
            '两组晶面中，间距较大的一组在屏上的环较小。',
            '固定屏距，电压增加到四倍，半径变为原来的一半。',
            tex`内环要满足 $L\lambda/0.40\ge11$，外环要满足 $L\lambda/0.25\le21$。`,
          ],
          pass: '900 V 时物质波波长约 0.041 nm。屏距 120 mm，内环半径约 12.30 mm，外环约 19.68 mm，均落在探测带内。',
          submit: '保存衍射记录',
        }
      ),
      discover: lesson(
        '两张照片一样，电子动量也一样吗',
        '同一薄膜，第二次的加速电压变为第一次的四倍，屏距变为两倍。两次都满足前面的近似模型。',
        scaling,
        choose(
          '照片中衍射环半径不变，第二次物质波波长怎样变？',
          ['变为一半', '同一晶面间距下，屏距已加倍。波长减半能让乘积保持不变。'],
          ['不变', '衍射环半径还与屏距有关。没有保持屏距相同，不能用半径直接比较波长。'],
          ['变为两倍', '若波长也加倍，屏距与波长的乘积会变为原来的四倍。'],
          [tex`比较 $r=L\lambda/d$ 中哪几个量相同。`, '保持乘积不变，一个因子增至两倍，另一个因子怎么变？'],
          tex`由 $\lambda=h/p$，第二次动量是第一次的两倍。用衍射照片反推动量，要同时记录屏距和晶面间距。`
        )
      ),
      derive: lesson(
        '把加速电压换成物质波波长',
        tex`德布罗意关系 $\lambda=h/p$。低速电子初速度为零，经过电压大小为 $U$ 的电场加速。电子电荷量的大小为 $e$，质量为 $m$。`,
        gain,
        choose(
          '电子到达正极板附近时，电场力做功和动能的关系怎样写？',
          [tex`$E_k=eU$`, '电子逆电场方向运动，受力与位移同向，电场力做正功。'],
          [tex`$E_k=-eU$`, '电子带负电，运动方向也与场方向相反。两个方向关系都要计入。'],
          [tex`$E_k=eU/2$`, '电场力做的功已经是动能的增量。动能中还有系数二分之一，不必再把功除以二。'],
          ['从电子的受力方向判断功的正负。', '初动能为零，动能定理给出末动能等于电场力的功。'],
          tex`由 $mv^2/2=eU$ 可求出速率。电子的动量大小是 $p=mv$。`
        ),
        choose(
          '消去速度，得到的物质波波长是哪一式？',
          [tex`$h/\sqrt{2meU}$`, '将动量平方写成质量与动能乘积的两倍。'],
          [tex`$hc/(eU)$`, '光子的能量等于动量乘光速。这里是低速电子，应使用非相对论动能关系。'],
          [tex`$h/(2meU)$`, '分母里的量是动量的平方，还要开平方。'],
          [tex`由 $p^2=m^2v^2$ 开始。`, tex`代入 $mv^2=2eU$，再取动量大小。`],
          tex`$p^2=2mE_k=2meU$，所以 $\lambda=h/\sqrt{2meU}$。对其他低速带电粒子，将 $e$ 换为电荷量的绝对值。`
        )
      ),
      guide: lesson(
        '先让离子同速，再让波长相同',
        tex`质子与 $\alpha$ 粒子沿水平直线匀速通过同一速度选择器。磁场向纸内，电场竖直，二者均匀。$\alpha$ 粒子质量按质子的 4 倍计，电荷量为质子的 2 倍。忽略重力及相对论效应。`,
        selector,
        choose(
          '要使正离子沿图示方向不偏转，电场应该怎样设置？',
          ['竖直向下', '向右运动的正电荷受到向上的洛伦兹力，需要向下的电场力。'],
          ['竖直向上', '正离子所受电场力与电场同向，这会使两个力都向上。'],
          ['电场为零', '离子运动方向与磁场垂直，仍会受到磁场力。'],
          ['先判断正电荷所受洛伦兹力的方向。', '匀速直线通过，需要电场力和磁场力平衡。'],
          tex`电场竖直向下，两力大小相等，$qE=qvB$。`
        ),
        fill(
          tex`若 $E=8.0\times10^3\ \mathrm{V/m}$，$B=0.20\ \mathrm T$，两束粒子的共同速率是多少？`,
          40,
          'km/s',
          '电场力和磁场力都有电荷量，约去后再计算。',
          [tex`$v=E/B$。`, '使用国际单位算出 m/s 后，除以 1000。'],
          tex`$v=8.0\times10^3/0.20=4.0\times10^4\ \mathrm{m/s}=40\ \mathrm{km/s}$。`
        ),
        fill(
          tex`在这样的同速条件下，质子的物质波波长是 $\alpha$ 粒子的多少倍？`,
          4,
          '倍',
          '速度相同，动量还和质量有关。',
          ['把各自的动量写成质量乘共同速度。', tex`波长比 $\lambda_p/\lambda_\alpha=p_\alpha/p_p$。`],
          tex`两束的动量比为 $1:4$，波长比为 $4:1$。选择器只保证同速。`
        ),
        fill(
          tex`拆掉选择器。若分别从静止加速两种粒子使波长相同，质子用 800 V，$\alpha$ 粒子应当用多大电压？`,
          100,
          'V',
          '现在同波长，说明动量大小相同。两束已经不要求同速。',
          [
            tex`把两边 $p^2=2m|q|U$ 写出来。`,
            tex`质量与电荷量的乘积 $m|q|$，对 $\alpha$ 粒子是质子的 8 倍。`,
          ],
          tex`$m_pe\times800=4m_p\cdot2e\cdot U_\alpha$，得 $U_\alpha=100\ \mathrm V$。这时它的速率只有质子的四分之一。`
        )
      ),
    }
  }

  {
    // P27 · Reading archived counts and nuclear energies
    const A0 = [48, 64, 80],
      B0 = [24, 40, 56],
      intervals = [4, 8],
      observed = [116, 48, 26]
    function record([a, b, j]) {
      return observed.map((goal, n) => {
        const hours = intervals[j] * n,
          A = A0[a] * 2 ** (-hours / 2),
          B = B0[b] * 2 ** (-hours / 4)
        return { goal, hours, A, B, total: A + B + 12 }
      })
    }
    function archive(v, done) {
      let art =
        caption(180, 23, '总计数率 · 次/分') +
        r(24, 35, 16, 14, ink) +
        t(66, 47, '本底') +
        r(108, 35, 16, 14, teal) +
        t(150, 47, '甲') +
        r(185, 35, 16, 14, honey) +
        t(225, 47, '乙') +
        dash(259, 41, 284, 41, brick, 2.1) +
        t(316, 47, '档案', brick)
      for (const [j, { goal, hours, A, B, total }] of record(v).entries()) {
        const y = 95 + 55 * j,
          k = 1.65,
          x = 60,
          u = x + k * 12,
          w = u + k * A
        art +=
          t(31, y + 5, `${hours} h`, gray) +
          r(x, y - 10, k * 12, 20, ink) +
          r(u, y - 10, k * A, 20, teal) +
          r(w, y - 10, k * B, 20, honey) +
          dash(x + k * goal, y - 16, x + k * goal, y + 18, brick, 2.1, '3 2') +
          label(x + k * goal, y - 18, String(goal), brick) +
          t(329, y + 5, rounded(total, 2), total === goal ? teal : ink, 13)
      }
      if (done) art += caption(180, 245, '三次记录全部吻合', teal)
      return plate(
        `固定本底每分钟十二次，甲和乙分别每两小时、四小时减半。三次记录拟合值为每分钟 ${record(v)
          .map((r) => rounded(r.total, 2))
          .join('、')} 次。`,
        art,
        260
      )
    }
    function grains(x, y, n, k) {
      return (
        panel(x - 7, y - 7, 131, 68, 'slate') +
        r(x - 2, y - 2, 121, 58, '#163b43') +
        rep(32, (j) => {
          const X = x + 6 + 15 * (j % 8),
            Y = y + 5 + 14 * Math.floor(j / 8)
          return (j * 11 + k) % 32 < n ? ball(X, Y, 5.6, 'ochre') : o(X, Y, 4.5, 'none', light, 1.3)
        })
      )
    }
    function clocks(_, done) {
      let art =
        caption(180, 24, '相同初始样本 · 各含 32 个母核') +
        grains(31, 61, 32, 0) +
        grains(207, 61, 32, 0) +
        t(90, 147, '样本甲') +
        t(266, 147, '样本乙')
      if (done)
        art +=
          grains(31, 178, 14, 6) + grains(207, 178, 18, 19) + t(180, 263, '一个半衰期后的两种可能结果', teal)
      else art += caption(180, 199, '经过一个半衰期后会怎样？', gray)
      return plate('两个小样本各含三十二个同种母核。', art, done ? 279 : 219)
    }
    function turn(_, done) {
      const X = (k) => 47 + 65 * k,
        Y = (n) => 169 - n * 2
      let art = axis(47, 169, 334, 20, '', '') + t(101, 19, '净计数率', gray) + t(312, 210, 't / h', gray)
      const vals = [72, 30, 13.5, 6.375, 3.09375]
      art += curve((x) => [X(x), Y(24 * 4 ** -x + 48 * 2 ** -x)], 0, 4, teal, 2.6)
      for (const [j, v] of vals.entries()) {
        art += dot(X(j), Y(v), 4, ink) + t(X(j), 189, String(j * 4))
        if (j < 3) art += label(j ? X(j) + 24 : 26, Y(v) - 4, rounded(v), teal)
      }
      if (done) art += caption(180, 229, '慢衰变成分所占比例逐渐增大', teal)
      return plate(
        '扣除本底后，样本在零小时、四小时和八小时时的净计数率分别为每分钟七十二、三十和十三点五次。',
        art,
        245
      )
    }
    function nuclearLedger(i, done) {
      let art = caption(180, 22, i ? '一个中子转变为质子' : '母核发出一个氦核')
      if (!i) {
        art +=
          rep(4, (j) =>
            bead(179 + 22 * (j % 2), 59 + 22 * Math.floor(j / 2), j === 1 || j === 2 ? 1 : 0, 11)
          ) +
          label(112, 73, 'α 粒子', brick) +
          t(269, 74, '2p + 2n', gray)
      } else {
        art +=
          bead(56, 69, 0, 13) +
          arrow(81, 69, 139, 69, teal, 2.6) +
          bead(164, 69, 1, 13) +
          t(192, 74, '+') +
          bead(219, 69, -1, 10) +
          t(246, 74, '+') +
          t(296, 74, '反中微子', gray, 13)
      }
      art += split(127, 106, 104) + split(230, 106, 104) + l(28, 140, 334, 140, light, 1.5)
      art +=
        t(77, 125, '守恒量') +
        t(180, 125, '母核') +
        t(282, 125, '子核') +
        t(77, 167, '质量数') +
        t(77, 199, '电荷数') +
        t(180, 167, 'A') +
        t(180, 199, 'Z') +
        label(282, 167, done ? (i ? 'A' : 'A − 4') : '?', teal) +
        label(282, 199, done ? (i ? 'Z + 1' : 'Z − 2') : '?', teal)
      return plate(
        i ? '中子转变为质子，并放出电子和反中微子。' : '发出的 α 粒子是含两个质子、两个中子的氦核。',
        art,
        224
      )
    }
    function nuclides(i, done) {
      const box = (x, y, s, c) =>
        panel(x - 48, y - 22, 96, 44, c) + r(x - 43, y - 17, 86, 34, ivory) + label(x, y + 5, s, ink)
      if (i === 0) {
        if (!done)
          return plate(
            '铋二一二衰变成铅二零八，两次发射先后次序待判断。',
            box(60, 110, '²¹²Bi', 'ochre') +
              box(298, 110, '²⁰⁸Pb', 'jade') +
              arrow(118, 110, 242, 110, gray, 2.1, 7, '4 4') +
              label(180, 83, '先后次序？', gray) +
              caption(180, 47, '一次 α · 一次 β⁻') +
              caption(180, 174, '铋 Z = 83 · 铅 Z = 82', gray),
            199
          )
        let art =
          box(60, 110, '²¹²Bi', 'ochre') +
          box(298, 110, '²⁰⁸Pb', 'jade') +
          box(180, 49, done ? '²¹²Po' : '?', 'slate') +
          box(180, 170, done ? '²⁰⁸Tl' : '?', 'slate')
        art +=
          arrow(85, 85, 126, 50, teal, 2) +
          arrow(234, 50, 275, 85, blue, 2) +
          arrow(85, 135, 126, 170, blue, 2) +
          arrow(234, 170, 275, 135, teal, 2) +
          label(82, 58, 'β⁻', teal) +
          label(273, 58, 'α', blue)
        if (done) art += label(83, 173, 'α', blue) + label(274, 173, 'β⁻', teal)
        art += caption(180, 218, '铋 Z = 83   ·   铅 Z = 82', gray)
        return plate('铋二一二衰变成铅二零八，一条路径先发生贝塔负衰变，再发生阿尔法衰变。', art, 235)
      }
      if (i === 3) {
        let art =
          box(64, 101, '²¹²Bi', 'ochre') +
          box(181, 101, '²⁰⁸Tl', 'sand') +
          box(298, 101, '²⁰⁸Pb', 'jade') +
          caption(180, 28, '铊核在两次转变之间生成') +
          arrow(114, 101, 131, 101, teal, 2.5) +
          label(121, 73, 'α', teal) +
          arrow(231, 101, 248, 101, blue, 2.5) +
          label(238, 73, 'β⁻', blue) +
          t(121, 154, '累计生成 6750 个', teal) +
          t(251, 154, '继续衰变', blue)
        if (done) art += caption(180, 205, '尚存数 = 累计生成数 − 累计衰变数', teal)
        return plate('追踪一次铋变铊及其后续的铊变铅。', art, 222)
      }
      const show = i + Number(done)
      let art = caption(180, 26, '铋核起初 25 000 个')
      for (let j = 0; j < 3; j++) {
        const y = 61 + 46 * j,
          w = 246 / 2 ** j
        art +=
          t(35, y + 5, `${j} h`, gray) +
          r(74, y - 11, 246, 22, '#d6e7e4') +
          (show > 1 || !j ? r(74, y - 11, w, 22, teal) : '')
        if (j === 2 && i === 1) art += t(224, y + 5, show > 1 ? '6250 个母核' : '?', ink)
      }
      if (i >= 2) {
        const x = 74 + 246 / 4,
          w = 246 * 0.75
        art +=
          r(x, 142, w * 0.36, 22, honey) +
          r(x + w * 0.36, 142, w * 0.64, 22, sea) +
          t(180, 191, '首次衰变中 · 黄段为 α，蓝段为 β⁻')
      }
      if (done)
        art += caption(
          180,
          223,
          ['', '已衰变 18 750 个', '累计生成约 6750 个铊核', '部分铊核已继续衰变'][i],
          teal
        )
      return plate('比较最初和经过一、两个半衰期时母核数量，把已衰变部分按两条分支拆分。', art, 239)
    }

    islandMissions['P27-1'] = {
      title: '潮钟档案库',
      crew: 'tower',
      brief: '还原两种核素各自的计数率和档案采样间隔。',
      intro:
        '档案纸带的三次总读数仍然清楚，两种核素的初始计数率和采样间隔却被海水洇掉了。用两种不同的半衰期把记录配回去。',
      observe: lesson(
        '半衰期能给小样本定时吗',
        '两个样本各含 32 个同种放射性母核。金色圆点代表起初的母核。',
        clocks,
        choose(
          '过一个半衰期，能确定每个样本都恰好剩 16 个母核吗？',
          [
            '不能，16 个是各自剩余数的期望值',
            '每个母核在一个半衰期内存留的概率为二分之一。实际剩余数量会波动。',
          ],
          ['能，前 16 个必然先衰变', '同种核的寿命有随机性，不存在按位置顺序衰变的规则。'],
          ['能，只要两组温度相同就行', '通常的温度变化并不能消除核衰变的随机性。'],
          ['先想只有一个母核时会发生什么。', '概率为一半，能否保证两次独立尝试一定各出现一种结果？'],
          '半衰期表现为大量同种核的统计规律。图中画出一种可能的结果，空圈只表示原来的母核已衰变。'
        )
      ),
      operate: bench(
        '让三段纸带都对齐',
        '档案中甲、乙两种核素的半衰期分别为 2 h、4 h。各自净计数率每过一个半衰期减半，稳定本底每分钟 12 次。三次测量等间隔，探测效率不变，忽略子核贡献和统计波动。',
        {
          goal: '调节两种核素的初始净计数率和相邻记录间隔，使总计数率依次为每分钟 116、48、26 次。红虚线为原记录。',
          controls: [
            control('甲起初每分钟计数', A0.map(String)),
            control('乙起初每分钟计数', B0.map(String), 2),
            control('记录间隔', ['4 h', '8 h'], 1),
          ],
          picture: archive,
          meters: (v) =>
            record(v).map(({ hours, total }) => [`${hours} h 总计数率`, `${rounded(total)} 次/分`]),
          check: (v) => {
            const a = record(v)
            if (a[0].total !== 116)
              return a[0].total > 116
                ? '最初计数太多了。本底也要计入档案总数。'
                : '最初计数太少了。先让甲和乙的初始净计数率之和等于 116−12。'
            if (v[2])
              return '首条记录吻合，第二次衰减得太多。即使净计数全由衰变较慢的乙贡献，8 h 后也只剩四分之一。'
            if (a[1].total !== 48)
              return a[1].total > 48
                ? '第二次读数偏大。保持初始总数不变，将部分乙的初始计数换成衰变更快的甲。'
                : '第二次读数偏小。保持初始总数不变，提高慢衰变成分乙的比例。'
            return true
          },
          hints: [
            '本底不会跟着减半。先把每次总计数率都减去 12。',
            '试取不同间隔，让甲、乙分别衰变。不能对两种核素之和直接套用一个半衰期。',
            tex`若间隔为 4 h，第二次应满足 $A_0/4+B_0/2=48-12$。还要核对第 3 次。`,
          ],
          pass: '间隔 4 h。甲每分钟从 64 次减至 16、4 次，乙从 40 次减至 20、10 次。各次再加同样的 12 次本底，三条记录全部吻合。',
          submit: '对齐档案',
        }
      ),
      discover: lesson(
        '扣了本底，为什么还没有固定的衰减比例',
        '另一份档案扣除本底后的每分钟计数率在 0、4、8 h 时分别为 72、30、13.5。忽略统计波动和子核贡献，探测效率稳定。',
        turn,
        choose(
          '这三次净计数率能否来自同一种按固定半衰期衰变的核素？',
          ['不能，相同时间内的剩余比例不同', '前四小时剩余比例约为 0.417，后四小时为 0.45。'],
          ['能，只要总数一直下降', '单个半衰期固定的核素还要求相同时间内剩余的比例固定。'],
          ['能，后一次少减些就说明是同一种', '单一核素也会在后一段减少得较少，仅凭减少量的大小不能认定。'],
          ['把每一次的计数率除以前一次。', '对于同一种核素，相同时间段内的比值应当相等。'],
          '两种核素混合时，快衰变成分减少得更多，慢衰变成分的占比逐渐增大。总计数率一般不能用单一半衰期描述。'
        )
      ),
      derive: lesson(
        '用质量数和电荷数检查衰变',
        tex`把母核的质量数记为 $A$，电荷数记为 $Z$。分别核对反应式两端的质量数之和与电荷数之和，电子的电荷数为 $-1$。`,
        nuclearLedger,
        choose(
          tex`母核发出一个含两个质子、两个中子的 $\alpha$ 粒子，子核怎样变化？`,
          [tex`$A-4,\ Z-2$`, '四个核子离开，其中两个带正电。'],
          [tex`$A-2,\ Z-2$`, '质量数还要计入两个中子。'],
          [tex`$A-4,\ Z-4$`, '中子没有电荷，不能把四个核子都算作正电荷。'],
          ['先数被带走的核子总数。', '再单独数这些核子中的质子。'],
          tex`$\alpha$ 粒子记为 $^4_2\mathrm{He}$，所以子核的质量数比母核少 4，电荷数少 2。`
        ),
        choose(
          tex`$\beta^-$ 衰变时，核内一个中子转为质子，同时放出电子和反中微子。子核怎样变化？`,
          [tex`$A,\ Z+1$`, '核子总数不变，质子多一个。'],
          [tex`$A,\ Z-1$`, '放出的是负电荷。子核的正电荷数需要加一才能保持电荷守恒。'],
          [tex`$A-1,\ Z$`, '中子转变后的质子留在核内，核子总数没有减少。'],
          ['先看中子和质子各变化几个。', '电子带负电，反中微子不带电，二者质量数均为零。'],
          tex`核内过程可写成 $n\to p+e^-+\bar\nu_e$。若另有 $\gamma$ 光子放出，核的能量变了，质量数和电荷数不变。`
        )
      ),
      guide: lesson(
        '两条路径都到同一个稳定子核',
        tex`铋 212 可经一次 $\alpha$ 和一次 $\beta^-$ 衰变到铅 208。起初只有 25 000 个铋核，半衰期按 1 h 计算。首次衰变约 36% 走 $\alpha$ 支路，其余走 $\beta^-$ 支路。忽略统计波动。`,
        nuclides,
        choose(
          '只看起点和终点，能否确定先发出哪一种粒子？',
          ['不能，两种次序的总变化相同', '两种次序都让质量数减少 4、电荷数减少 1。'],
          [tex`一定先发 $\alpha$ 粒子`, '若先发生贝塔负衰变，铋会变成钋 212，随后同样能到铅 208。'],
          [tex`一定先发 $\beta^-$ 粒子`, '若先发生阿尔法衰变，铋会变成铊 208，随后同样能到铅 208。'],
          ['把质量数和电荷数分别写两行。', '交换两步次序后，核对总变化量是否改变。'],
          '先走贝塔负支路会经过钋 212，先走阿尔法支路会经过铊 208。要确定次序，可以辨认中间核。'
        ),
        fill(
          '经过 2 h，已有多少个铋核发生了首次衰变？',
          18750,
          '个',
          '问题问已衰变数。先求剩余数，再用初始数减去它。',
          ['2 h 是两个半衰期。', '两次各剩一半，总共剩初始数量的四分之一。'],
          tex`剩余 $25000/4=6250$ 个，已衰变 $25000-6250=18750$ 个。`
        ),
        fill(
          '先发出 α 粒子的支路生成铊 208。在这 2 h 内累计生成多少个铊 208 核？',
          6750,
          '个',
          '只对已经发生首次衰变的铋核按比例分配。',
          ['计入后来又继续衰变的铊核。', '把已发生的首次衰变数乘以 36%。'],
          tex`累计生成 $18750\times0.36=6750$ 个。这里并未要求铊核在 2 h 末仍留存。`
        ),
        choose(
          '能直接把这个累计数作为 2 h 末尚存的铊 208 核数吗？',
          [
            '不能，还应计入已经继续衰变的铊核',
            '铊核产生的同时也在衰变，某时刻数量等于累计生成数减累计消失数。',
          ],
          ['能，第一次衰变后中间核不再变化', '题中铊 208 是中间核，后续还要衰变到稳定的铅 208。'],
          ['能，只要铋和铊都没有流出样本', '封闭样本仍有核反应，某种核素的数目会改变。'],
          ['沿下方支路逐步追踪一个铋核。', '分别找出给铊核数量加一和减一的两个事件。'],
          '分支比例只确定累计生成数。若求现存数，还需要中间核的衰变规律以及它在不同时刻的产生情况。'
        )
      ),
    }
  }

  {
    const mass = [4, 12, 16, 20, 24],
      names = ['氦', '碳', '氧', '氖', '镁'],
      binding = [28.3, 92.16, 127.62, 160.64, 198.26]
    const labelName = (j) => names[j] + ' ' + mass[j]
    function compare([a, b]) {
      const from = a + 1,
        to = b + 2,
        total = mass[from] + 4,
        diff = binding[to] - binding[from] - binding[0]
      return { from, to, total, diff, balanced: total === mass[to] }
    }
    const fleck = (x, y, a, c = 'clay') => ball(x, y, a, c) + dot(x - a * 0.28, y - a * 0.28, a * 0.2, ivory)
    function nuclide(x, y, n) {
      let art = ''
      for (let j = 0; j < n; j++) {
        const [u, v] = xy(x, y, 4.05 * Math.sqrt(j), 137.508 * j)
        art += fleck(u, v, 4.6, j % 2 || n === 1 ? 'clay' : 'slate')
      }
      return art
    }
    function stars(v, done) {
      const { from, to, total, diff, balanced } = compare(v)
      const indices = [from, 0, to],
        X = [54, 141, 265]
      let art =
        caption(180, 23, '总结合能 · MeV') +
        t(101, 89, '+', ink, 19) +
        arrow(177, 84, 219, 84, gray, 2.5) +
        waveTrain(311, 85, 38, 13, 5, plum) +
        t(332, 68, 'γ', plum)
      for (const [j, k] of indices.entries()) {
        const x = X[j]
        art += nuclide(x, 85, mass[k]) + label(x, 53, labelName(k)) + t(x, 126, binding[k].toFixed(2), teal)
      }
      art += l(23, 143, 337, 143, line, 1.4)
      const starts = [binding[from], binding[0]],
        u = 79,
        k = 1.26
      art +=
        t(42, 172, '核合并前', gray, 13) +
        r(u, 157, k * starts[0], 19, teal) +
        r(u + k * starts[0], 157, k * starts[1], 19, honey)
      art +=
        t(42, 206, '核合并后', gray, 13) +
        r(u, 191, k * binding[to], 19, blue) +
        dash(u + k * (starts[0] + starts[1]), 148, u + k * (starts[0] + starts[1]), 216, gray)
      art += caption(
        180,
        239,
        !balanced
          ? `质量数之和 ${total} → ${mass[to]}`
          : done
            ? `放能 ${rounded(diff)} MeV`
            : '质量数、电荷数均守恒',
        balanced ? teal : brick
      )
      return plate(
        `${labelName(from)} 核与氦四核合并，候选生成核为${labelName(to)}。三者的总结合能分别为 ${binding[from]}、28.30、${binding[to]} 兆电子伏。`,
        art,
        256
      )
    }
    function tell(_, done) {
      let art = caption(180, 24, '两份反应记录 · 核子团为示意')
      for (const j of [0, 1]) {
        const y = 79 + 81 * j
        art += t(25, y + 5, j ? '乙' : '甲')
        if (!j) {
          art +=
            ball(91, y, 30, 'slate') +
            label(91, y + 5, '²¹²Po') +
            arrow(139, y, 187, y, ink, 2.3) +
            ball(223, y, 29, 'slate') +
            label(223, y + 5, '²⁰⁸Pb') +
            t(265, y + 5, '+') +
            nuclide(300, y, 4)
        } else {
          art +=
            nuclide(62, y, 12) +
            t(95, y + 5, '+') +
            nuclide(119, y, 4) +
            arrow(153, y, 199, y, ink, 2.3) +
            nuclide(238, y, 16) +
            waveTrain(271, y, 53, 16, 5, plum) +
            t(295, y - 16, 'γ', plum)
        }
      }
      if (done) art += caption(180, 221, '甲 · 自发衰变     乙 · 两核结合', teal)
      return plate('甲为一个核自发放出氦核，乙为两个核结合成新核并辐射光子。核子团仅作过程示意。', art, 236)
    }
    function averaged(_, done) {
      let art = caption(180, 25, '比结合能 · MeV / 核子')
      art += rep(16, (j) => {
        const x = 36 + (j % 8) * 40,
          y = 74 + 46 * Math.floor(j / 8)
        return (
          panel(x - 13, y - 14, 26, 28, j < 12 ? 'slate' : 'ochre') +
          r(x - 8, y - 8, 16, 16, j < 12 ? ice : sun)
        )
      })
      art += t(88, 168, '12 个 · 7.68', blue) + t(257, 168, '4 个 · 7.07', brick)
      if (done) art += caption(180, 213, '按 12 : 4 加权，平均约 7.53', teal)
      return plate(
        '碳十二核与氦四核共十六个核子，前十二个对应每核子七点六八，后四个对应每核子七点零七兆电子伏。',
        art,
        230
      )
    }
    function budget(i, done) {
      let art = caption(180, 23, '相同一组质子、中子 · 静能比较')
      art +=
        l(33, 58, 327, 58, ink, 2) +
        label(180, 48, '全部分离', gray) +
        l(35, 113, 162, 113, blue, 2.8) +
        label(99, 138, '结合前的两个核', blue)
      art += arrow(62, 61, 62, 111, blue, 2.3) + label(111, 89, 'B 前', blue)
      if (i) {
        art +=
          l(199, 168, 327, 168, teal, 2.8) +
          label(262, 190, '结合后的核', teal) +
          arrow(303, 61, 303, 165, teal, 2.3) +
          label(263, 96, 'B 后', teal) +
          dash(162, 113, 286, 113)
        if (done) art += arrow(217, 113, 217, 167, brick, 2.6) + label(248, 145, 'Q', brick)
      }
      if (done) art += caption(180, 219, i ? '放能 Q = B 后 − B 前' : '静能降低量等于结合能', teal)
      return plate(
        '以同一组核子全部分离时的静能为参照。两个已有核各有结合能，结合成一个新核后总结合能改变。',
        art,
        235
      )
    }
    function ledger(i, done) {
      const show = i + Number(done)
      if (i === 3) {
        let art = caption(180, 23, '氮 14 核退激 · 能量单位 MeV')
        art +=
          l(71, 55, 305, 55, blue, 2.4) +
          l(71, 127, 305, 127, gray, 2.2) +
          l(71, 170, 305, 170, ink, 2.4) +
          label(35, 60, '7.55', blue) +
          t(36, 175, '0') +
          arrow(118, 55, 118, 127, plum, 2.5) +
          arrow(227, 127, 227, 170, teal, 2.5) +
          label(171, 96, done ? '5.24' : '?', plum) +
          label(269, 154, '2.31', teal)
        art += caption(180, 210, '能级间隔示意 · 忽略核反冲', gray)
        return plate('氮十四激发态通过两次发光回到基态，后一枚光子二点三一兆电子伏。', art, 227)
      }
      let art = caption(180, 23, '中性原子质量 · u')
      const atoms = ['碳 13', '氢 1', show ? '氮 14' : 'X'],
        masses = ['13.003355', '1.007825', '14.003074'],
        z = [6, 1, 7]
      for (let j = 0; j < 3; j++) {
        const x = 56 + 123 * j
        art += label(x, 52, atoms[j], j === 2 ? teal : ink) + t(x, 133, masses[j], ink, 13)
        if (show || j !== 2) art += nuclide(x, 88, [13, 1, 14][j])
        else art += o(x, 88, 18, ivory, teal, 2) + t(x, 93, '?')
        if (show >= 2) {
          art +=
            rep(z[j], (k) => bead(x + (2 * k - z[j] + 1) * 6.4, 158, -1, 5.7)) +
            t(x, 188, `${z[j]} 个电子`, blue)
        }
      }
      art += t(117, 94, '+', ink, 18) + arrow(218, 88, 264, 88, ink, 2.5)
      if (i === 2 && done) art += p('M33 143V149H207V143', blue, 1.9) + l(232, 146, 249, 146, ink, 2.2)
      if (done)
        art += caption(
          180,
          222,
          ['质量数 14 · 电荷数 7', '中性原子两侧电子总数相同', '质量亏损 0.008106 u'][i],
          teal
        )
      return plate(
        `碳十三与氢一的原子质量分别为十三点零零三三五五和一点零零七八二五个原子质量单位。生成物的中性原子质量为十四点零零三零七四。`,
        art,
        238
      )
    }
    islandMissions['P27-2'] = {
      title: '恒星光谱馆',
      crew: 'tower',
      brief: '从放能记录找回恒星中的一条氦核俘获反应。',
      intro:
        '恒星模型中，某个原子核俘获一个氦核，辐射光子后成为更重的核。档案只留下这次放能的数值，试用结合能找回那一行。',
      observe: lesson(
        '式子里都有氦核，过程一样吗',
        tex`记录甲只有一个母核自发放出 $\alpha$ 粒子。记录乙有两个轻核参与，结合成一个较重的核并发出 $\gamma$ 光子。只看参与反应的核。`,
        tell,
        choose(
          '分类时哪一条证据最直接？',
          ['氦核在甲中被放出，在乙中参与结合', '甲为阿尔法衰变，乙为核聚变的一种。'],
          ['只要出现氦核就是衰变', '反应式左边的氦核属于入射核，右边的氦核才是产物。'],
          ['只要放能就是核裂变', '衰变和轻核结合都可能放能，能量变化的方向不能独自确定过程类型。'],
          ['逐一数反应开始和结束时各有几个核。', '再找氦核位于反应箭头的哪一侧。'],
          '衰变要看母核是否自发转变。轻核结合要找多个较轻的核形成较重核的证据。要算放能，还需有质量或结合能数据。'
        )
      ),
      operate: bench(
        '配回缺失的一条恒星记录',
        tex`档案用简化模型，只考虑一个核与氦 4 核结合为一个新核并发光。所列均为总结合能，按图中近似值计算。核子组成守恒时，新核总结合能减去反应前总结合能就是放能 $Q$。`,
        {
          goal: '档案中这次反应放能约 4.72 MeV。选出相符的两张核素卡，核对质量数、电荷数和能量。图中各核的质子数均为质量数的一半。',
          controls: [
            control('反应前与氦结合的核', [1, 2, 3].map(labelName)),
            control('生成的核', [2, 3, 4].map(labelName), 2),
          ],
          picture: stars,
          meters: (v) => {
            const { from, to, balanced, diff } = compare(v)
            return [
              ['反应前总结合能', `${rounded(binding[from] + binding[0])} MeV`],
              ['反应后总结合能', `${binding[to]} MeV`],
              ['放能 Q', balanced ? `${rounded(diff)} MeV` : '先配平'],
            ]
          },
          check: (v) => {
            const { balanced, total, to, diff } = compare(v)
            if (!balanced)
              return total < mass[to]
                ? '反应后多出了核子。光子不带核子，核对两张入射卡的质量数之和。'
                : '反应后少了核子。把参与反应的氦核也算在总数中。'
            if (Math.abs(diff - 4.72) > 0.001)
              return '这组核素可以配平，放能却与档案不符。保留氦核，再试一组相邻的核素卡，注意比较两条总结合能的差。'
            return true
          },
          hints: [
            '氦 4 给出四个核子，其中两个是质子。先按这个差值找出可能的配对。',
            '把反应前两种核的结合能相加，再从反应后结合能中减去这个和。',
            '比较相邻两种候选重核的总结合能之差，哪一对正好相差 28.30 + 4.72 MeV？',
          ],
          pass: '氧 16 与氦 4 共 20 个核子、10 个质子，形成氖 20。按图中数据，160.64−127.62−28.30 = 4.72 MeV。',
          submit: '核对恒星档案',
        }
      ),
      discover: lesson(
        '为什么两个比结合能不能直接取平均',
        '碳 12 与氦 4 的比结合能分别按 7.68、7.07 MeV 计。图中每格表示一个核子。',
        averaged,
        fill(
          '把这两个核作为整体，平均每个核子对应多少结合能？结果保留两位小数。',
          7.53,
          'MeV',
          '总结合能要按核内的核子个数加权，最后除以总核子数。',
          ['比结合能乘该核的质量数，得到该核的总结合能。', tex`算 $(12\times7.68+4\times7.07)/(12+4)$。`],
          tex`两核总结合能约 $120.44\ \mathrm{MeV}$，除以 16 得约 $7.53\ \mathrm{MeV}$。核子较多的碳核权重更大。`,
          2
        )
      ),
      derive: lesson(
        '从分离的核子到反应放能',
        tex`先取两核中的全部核子，设想它们彼此相距很远、相对静止。用这同一组核子比较反应前后。以下过程没有质子和中子之间的转化。`,
        budget,
        choose(
          '总结合能为 B 的原子核，同组成的自由核子总静质量为 M。核的静质量为多少？',
          [tex`$M-B/c^2$`, '分离核子结合成核会放能，留下的核的静能更低。'],
          [tex`$M+B/c^2$`, '拆开核需要吸收能量，形成核时的静能应更低。'],
          [tex`$M$`, '质量数相加守恒，静质量的和却可随结合状态改变。'],
          ['从已形成的核出发，要使它完全分离需提供 B。', tex`列出 $m_{\text{核}}c^2+B=Mc^2$。`],
          tex`结合能越大，核的静质量相对同组自由核子总静质量减少得越多。`
        ),
        choose(
          '已知前后核子组成相同，以放能为正，反应能 Q 怎样计算？',
          [tex`$B_{\text{后}}-B_{\text{前}}$`, '开始和结束采用同组自由核子作参照，两个共同的参照值相消。'],
          [tex`$B_{\text{前}}-B_{\text{后}}$`, '这个顺序对应系统静能的增加量。放能应取系统静能的减少量。'],
          ['末态的总结合能', '反应前已有两个结合的核，它们的总结合能不能漏掉。'],
          [tex`$Q=(m_{\text{前}}-m_{\text{后}})c^2$。`, tex`用 $Mc^2-B$ 分别替换两侧的静能。`],
          tex`$Q=(Mc^2-B_{\text{前}})-(Mc^2-B_{\text{后}})$。等价地，放能时总静质量减少，总结合能增加。`
        )
      ),
      guide: lesson(
        '质量表给的是原子，能不能代入',
        tex`碳 13 核俘获一个质子，形成激发态核，退激后为 X。图中列出对应的中性原子基态质量。忽略电子结合能差、入射动能和核反冲。取 $1\ \mathrm u$ 对应静能 931.5 MeV。`,
        ledger,
        choose(
          'X 只通过发出光子退激。其质量数和电荷数是什么？',
          ['14 和 7', '一个质子给碳 13 增加一个核子和一个正电荷。'],
          ['14 和 6', '质子带正电，电荷数也增加。'],
          ['13 和 7', '质子本身属于核子，必须计入质量数。'],
          ['碳核有六个质子。', '光子不带电荷，也不改变质量数。'],
          '生成的核为氮 14。发光退激只改变核所处的能量状态。'
        ),
        choose(
          '能把题中三项中性原子质量直接用于质量差吗？',
          [
            '能，电子静质量在两端抵消',
            '左边形式上配六个和一个电子，右边配七个电子。题中已忽略电子结合能差。',
          ],
          ['不能，质量表只要含电子就失效', '可先把各原子质量还原成核质量，再检查电子静质量之和能否抵消。'],
          ['能，因为电子静质量恒等于零', '电子有非零静质量，这里可以抵消有明确的计数条件。'],
          ['逐个数中性碳、氢、氮分别含多少电子。', '比较两侧电子总数，并核对题中对电子结合能的约定。'],
          tex`以中性原子质量计算，该过程两侧各含 7 个电子，差中相消。若含 $\beta$ 粒子或给出的是离子质量，需要另行核对电子数。`
        ),
        fill(
          '先求质量亏损，再计算释放能量。结果保留两位小数。',
          7.55,
          'MeV',
          '把反应前两项质量相加，再减去生成物质量。中途保留原表精度。',
          [tex`$\Delta m=(13.003355+1.007825-14.003074)\ \mathrm u$。`, '把质量亏损的数值乘 931.5。'],
          tex`$\Delta m=0.008106\ \mathrm u$，$Q=0.008106\times931.5\ \mathrm{MeV}\approx7.55\ \mathrm{MeV}$。`,
          2
        ),
        fill(
          '若退激只发出两枚光子，第二枚能量为 2.31 MeV，第一枚能量约为多少？',
          5.24,
          'MeV',
          '按题设忽略动能和反冲，两枚光子应带走全部释放的能量。',
          ['把中间激发态看成把能量差分成两段。', '两段能量加起来等于总放能。'],
          tex`$7.55-2.31=5.24\ \mathrm{MeV}$。若计及入射动能、反冲等，应重新列能量守恒式。`,
          2
        )
      ),
    }
  }

  // P28 · Testing a claim and allocating power by shift
  {
    const available = [3.5, 5, 3],
      rates = [1.2, 1.8, 2.1],
      cold = [
        [0, 1],
        [0, 2],
        [1, 2],
      ],
      when = ['早', '中', '晚']
    function roster([a, b, c]) {
      const pump = a + 2,
        water = 4 * rates[a],
        use = 4 * pump
      const rows = available.map((power, k) => {
        const desal = k === b ? pump : 0,
          cool = cold[c].includes(k) ? 2 : 0,
          total = 1 + desal + cool
        return { power, desal, cool, total, spare: power - total }
      })
      return { pump, water, use, rows }
    }
    function turbine(x, y, angle = 0) {
      const blade = p('M-4 -4L-1 -29L3 -36L5 -31L6 -6Z', ink, 1.5, ivory) + l(2, -31, 2, -22, teal, 2)
      return (
        panel(x - 5, y, 10, 66, 'slate') +
        panel(x - 13, y + 57, 26, 11, 'ochre') +
        rep(3, (j) => g(x, y, blade, angle + 120 * j)) +
        ball(x, y, 8, 'ochre')
      )
    }
    function winds(_, done) {
      let art =
        r(18, 137, 324, 32, '#c0e2e7') + rep(10, (j) => r(25 + 31 * j, 143 + (j % 3) * 7, 18, 3, white))
      art += rep(2, (j) => {
        const x = 93 + 172 * j
        return (
          caption(x, 23, j ? '乙 · 海岬' : '甲 · 内湾') +
          turbine(x, 82, j ? 12 : -18) +
          rep(j ? 3 : 1, (k) => arrow(x - 73, 49 + 18 * k, x - 38, 49 + 18 * k, blue, 1.8, 6)) +
          label(x, 191, j ? '36 kWh' : '24 kWh', teal)
        )
      })
      art += caption(
        180,
        225,
        done ? '设备与风况同时改变，不能单独归因' : '两台不同型号机组 · 同额定功率',
        gray
      )
      return plate('内湾的甲风机和海岬的乙风机额定功率相同，这一天分别发电二十四和三十六千瓦时。', art, 241)
    }
    function schedule(v, done) {
      const { water, rows } = roster(v)
      const X = (k) => 72 + 106 * k,
        Y = (w) => 184 - 15 * w
      let art =
        caption(180, 23, '各班次用电功率 · kW') +
        rep(
          3,
          (k) =>
            r(26 + k * 113, 35, 15, 14, [ink, teal, sea][k]) +
            t(72 + k * 113, 47, ['常用', '制水', '冷库'][k])
        )
      for (const [j, { power, desal, cool, total, spare }] of rows.entries()) {
        const x = X(j),
          c = spare < 0 ? brick : teal
        art +=
          r(x - 21, Y(1), 42, 15, ink) +
          r(x - 21, Y(1 + desal), 42, 15 * desal, teal) +
          r(x - 21, Y(total), 42, 15 * cool, sea)
        art +=
          dash(x - 49, Y(power), x + 49, Y(power), brick, 2.2, '5 3') +
          label(x, Y(total) - 7 - (spare > 0 && spare <= 1 ? 15 * spare : 0), `${rounded(total)} kW`, c, 13) +
          t(x, 207, `${when[j]}班`, ink) +
          t(x, 227, `供 ${power} kW`, gray, 13)
        if (spare < 0) art += dim(x + 32, Y(total), x + 32, Y(power), brick)
      }
      art +=
        l(27, 184, 337, 184, ink, 1.5) +
        caption(
          180,
          256,
          done ? `逐班不断供 · 产水 ${rounded(water)} m³` : '红虚线为当班供电上限',
          done ? teal : brick
        )
      return plate(
        `三班均为四小时，供电功率分别是三点五、五、三千瓦。安排后的各班总负载为 ${rows.map((row) => row.total).join('、')} 千瓦。`,
        art,
        273
      )
    }
    function deficit(_, done) {
      let art =
        caption(180, 23, '两个时段 · 各 2 h') +
        rep(2, (j) => {
          const x = 104 + 148 * j,
            h = j ? 28 : 112
          return (
            r(x - 49, 161 - h, 44, h, teal) +
            r(x + 5, 91, 44, 70, honey) +
            t(x - 27, 154 - h, j ? '1 kW' : '4 kW', teal) +
            t(x + 27, 83, '2.5 kW', brick) +
            t(x - 27, 185, '供给', teal) +
            t(x + 27, 185, '需求', brick)
          )
        }) +
        l(38, 161, 320, 161, ink, 1.6)
      if (done)
        art += dim(307, 91, 307, 133, brick) + caption(180, 223, '后半段缺 1.5 kW · 共缺 3 kWh', brick)
      return plate('第一段供给四千瓦，第二段供给一千瓦。两段用电功率都为二点五千瓦。', art, 239)
    }
    function energy(i, done) {
      let art =
        caption(180, 23, '实测发电功率 · kW') + axis(56, 170, 328, 36, '', '') + t(319, 196, 't / h', gray)
      if (i || done) art += r(56, 58, 77, 112, '#a6deda') + r(133, 114, 154, 56, '#c2ddd7')
      art +=
        l(56, 58, 133, 58, teal, 2.7) +
        l(133, 114, 287, 114, blue, 2.7) +
        dash(133, 58, 133, 170) +
        dash(287, 114, 287, 170) +
        dash(56, 114, 133, 114)
      art += t(37, 63, '6') + t(37, 119, '3') + t(56, 193, '0') + t(133, 193, '1') + t(287, 193, '3')
      if (i || done) art += label(94, 118, '6 kWh', teal) + label(207, 147, '6 kWh', blue)
      if (done) art += caption(179, 223, i ? '送到负载 10.8 kWh' : '总发电量 12 kWh', teal)
      return plate('第一个小时发电功率六千瓦，接下来两个小时发电功率三千瓦。', art, 239)
    }
    function heater(i, done) {
      const stage = i + Number(done)
      let art = caption(180, 23, '保持同一供热任务')
      art +=
        panel(245, 47, 89, 120, 'sand') +
        r(252, 55, 75, 101, '#99dcdd') +
        r(252, 55, 75, 20, ice) +
        rep(4, (k) => p(`M${262 + k * 17} 137q9 -9 0 -18q-8 -9 0 -18`, rust, 2.2)) +
        label(289, 91, '36 MJ', brick)
      if (i < 2) {
        art +=
          panel(117, 73, 77, 62, 'slate') +
          r(122, 78, 67, 51, ice) +
          t(155, 110, '热泵') +
          arrow(36, 81, 114, 92, teal, stage ? 2.1 : 2.3, 10) +
          label(61, 60, stage ? '10.8 MJ' : '3 kWh', teal) +
          arrow(38, 147, 115, 121, blue, stage ? 4.9 : 2.3, 12) +
          label(62, 174, '海水供热', blue) +
          arrow(198, 107, 241, 107, brick, stage ? 7 : 2.3, 16)
        if (stage >= 2) art += caption(179, 214, '海水提供 25.2 MJ', teal)
      } else {
        art +=
          panel(94, 63, 100, 90, 'slate') +
          panel(105, 78, 78, 58, 'sand') +
          r(109, 83, 70, 43, ink) +
          tile(
            120,
            87,
            ['....2...', '...12...', '..112..1', '.0122110', '01122210', '01233210', '01233210', '.011210.'],
            [rust, orange, honey, ivory],
            4.5
          ) +
          arrow(200, 107, 242, 107, brick, 8, 13) +
          label(144, 49, '热效率 80%', brick)
        if (stage > 2) art += label(144, 175, '输入 45 MJ', teal)
        if (i === 3 && done) art += caption(180, 216, '临界排放系数 1.05 kg / kWh', teal)
      }
      return plate(
        i < 2
          ? '热泵消耗三千瓦时电能，同时从海水吸热，向水箱供热三十六兆焦。'
          : '燃料加热器热效率百分之八十，向同一个水箱供热三十六兆焦。',
        art,
        233
      )
    }
    islandMissions['P28-1'] = {
      title: '潮汐制水站',
      crew: 'pilot',
      brief: '按实测供电安排三班生产，保住冷库和当天饮水。',
      intro:
        '海水淡化机和冷库共用岛上的一条馈线。储能装置还没修好，某班多发的电不能留到下一班。排一张能实际执行的时刻表。',
      observe: lesson(
        '发电量更高，能推出风机效率更高吗',
        '两台不同型号风机额定功率相同，分别装在内湾和海岬。只记录了某天的输出电能，没有记录两地的风速。',
        winds,
        choose(
          '甲发电 24 kWh，乙发电 36 kWh。仅凭这组记录能判定什么？',
          ['乙在这一天的输出电能更多', '这是直接记录的结果，尚未控制两台设备得到的风能。'],
          ['乙的能量转换效率一定更高', '转换效率需要对比有用输出和实际输入。两地风况可能不同。'],
          ['乙全年都能多发一半的电', '某一天的比值不足以代表其他天气、其他季节和全年停机情况。'],
          ['先列出被直接记录的量。', '若保留同一台风机却换个地点，发电量有没有可能变化？'],
          '评价转换效率，应比较相同输入条件，或分别测出输入风能与输出电能。评价全年供电还要考虑典型天气、维护和故障记录。'
        )
      ),
      operate: bench(
        '分配三班负载',
        '早、中、晚三班各 4 h，班内供电功率恒定。常用设备每班占 1 kW。冷库必须任选两班各连续运行 4 h，功率 2 kW。制水机只能开一班，档位标明功率与每小时产水量。无储能，允许弃电。',
        {
          goal: '各班用电功率均不超过当班供给。制水至少 7 m³，制水机单独耗电最多 12 kWh。保证冷库运行两班。',
          controls: [
            control('制水档位', ['2 kW · 1.2 m³/h', '3 kW · 1.8 m³/h', '4 kW · 2.1 m³/h']),
            control('制水班次', ['早班', '中班', '晚班']),
            control('冷库班次', ['早和中', '早和晚', '中和晚']),
          ],
          picture: schedule,
          meters: (v) => {
            const { water, use, rows } = roster(v)
            return [
              ['产水量', `${rounded(water)} m³`],
              ['制水耗电', `${use} kWh`],
              ['供电不足', `${rows.filter((s) => s.spare < 0).length} 班`],
            ]
          },
          check: (v) => {
            const { water, use, rows } = roster(v)
            if (water < 7) return '制水只能持续 4 小时。按当前每小时产量算，水箱达不到 7 m³。'
            if (use > 12) return '产量足够，这一档连续运行 4 小时会突破制水机的用电预算。'
            const k = rows.findIndex((s) => s.spare < 0)
            if (k >= 0) {
              if (v[1] !== 1)
                return `制水安排在${when[v[1]]}班，即使只保留必需的 1 kW 设备，供电也不足。先换制水班次。`
              return '制水和冷库在中班同时满负荷运行，超过供给。把冷库安排在另外两个能独自带动它的班次。'
            }
            return true
          },
          hints: [
            '按 4 h 分别计算各档的产量和用电量，先选出同时符合两项预算的档位。',
            '各班供给都要先减去常用设备的 1 kW。剩下的功率能否独自带动制水机？',
            '冷库在哪两个班次运行，才能让制水班的总功率也不过线？',
          ],
          pass: '中班制水 4 小时，产水 7.2 m³，用电 12 kWh。冷库运行早、晚两班。三班总功率依次为 3、4、3 kW，均未超过当班供给。',
          submit: '核验三班排程',
        }
      ),
      discover: lesson(
        '总发电量相等就能连续供电吗',
        '一台设备必须连续运行 4 h，恒定功率 2.5 kW。前两小时供给 4 kW，后两小时供给 1 kW。无其他负载，无储能。',
        deficit,
        choose(
          '总发电量和总用电需求都是 10 kWh，设备能按要求工作吗？',
          ['不能，后两小时缺 3 kWh', '后半段每小时少 1.5 kWh，前半段的富余没有保存下来。'],
          ['能，发电量与用电量相等', '比较总量之前还要检查功率是否同时满足。'],
          ['不能，后两小时缺 1.5 kWh', '1.5 是差额功率的千瓦数。它要持续两小时。'],
          ['先只看第三、第四个小时。', '缺口功率乘持续时间，得到未满足的电能。'],
          '仅有总量平衡是必要条件。若装入储能，还要核对可用容量、充放电功率和能量损失。'
        )
      ),
      derive: lesson(
        '从功率图的面积追到有用电能',
        '图中横坐标为小时，纵坐标为发电功率。忽略换挡过程。',
        energy,
        fill(
          '这三个小时总共发了多少电？',
          12,
          'kWh',
          '第二段的持续时间为两个小时，不能把终点时刻直接当作时长。',
          ['两段的功率都恒定，每段电能等于矩形面积。', tex`$E=6\times1+3\times(3-1)$。`],
          tex`每段都发电 $6\ \mathrm{kWh}$，合计 $12\ \mathrm{kWh}$。平均功率为 4 kW。`
        ),
        fill(
          '全程输配电效率为 90%，所有电量均送入线路，负载共收到多少电能？',
          10.8,
          'kWh',
          '给的是输入到线路的电能。输出占输入的 90%。',
          ['效率表示有用输出与总输入之比。', '把两段总电能乘以 0.90。'],
          tex`$E_{\text{用}}=\eta E_{\text{入}}=0.90\times12=10.8\ \mathrm{kWh}$，其余 1.2 kWh 在输配环节损失。`
        )
      ),
      guide: lesson(
        '供相同的热，哪种方案排放更低',
        '热泵从海水吸热，加上消耗的 3 kWh 电能，向水箱供热 36 MJ。对照方案用热效率 80% 的燃料加热器。只比较供这次热的运行排放，忽略其他散热和设备制造。',
        heater,
        fill(
          '热泵用掉的电能合多少兆焦？',
          10.8,
          'MJ',
          '千瓦时已经是能量单位，换成焦耳要乘秒数。',
          ['1 kW 是每秒 1000 J。', '1 h 是 3600 s，1 MJ 是一百万焦。'],
          tex`$1\ \mathrm{kWh}=3.6\ \mathrm{MJ}$，所以 $3\ \mathrm{kWh}=10.8\ \mathrm{MJ}$。`
        ),
        fill(
          '有多少热量来自海水？',
          25.2,
          'MJ',
          '水箱接收的能量有电功和海水提供的热量两部分。',
          ['按能量守恒，供给水箱的热量等于两种输入之和。', '从 36 MJ 中减去电能输入。'],
          '海水贡献 25.2 MJ。供热量与电功之比可以大于一，热泵把外界热量也转移给了水箱。'
        ),
        fill(
          '若改用燃料加热器，燃料至少要放出多少热量？',
          45,
          'MJ',
          '36 MJ 是有用输出。输入量应更大。',
          ['燃料放热中的 80% 进入水箱。', '设燃料放热 Q，解 0.8Q = 36。'],
          tex`$Q=36/0.80=45\ \mathrm{MJ}$。相同供热量是比较两种方案的前提。`
        ),
        fill(
          '假定每兆焦燃料放热对应排放二氧化碳 0.070 kg。若热泵和燃料方案排放恰相同，每千瓦时用电应对应多少千克二氧化碳？',
          1.05,
          'kg/kWh',
          '电网系数按每千瓦时给出。分母要用热泵的真实用电量。',
          ['先算燃料方案排放，用输入热量乘 0.070。', '再除以热泵消耗的 3 kWh。'],
          tex`临界值 $45\times0.070/3=1.05\ \mathrm{kg/kWh}$。电网系数低于此值时，热泵在题设比较范围内排放较少。给出的排放系数仅为本题假设。`
        )
      ),
    }
  }

  // P29 · Echo imaging and pulse separation
  {
    const speeds = [1440, 1500, 1600],
      delays = [0, 0.5, 1],
      gates = ['东堤', '北湾', '西礁']
    const echoes = [
      [11.7, 10.1, 11.7],
      [10.9, 12.5, 10.9],
      [12.5, 11.3, 10.5],
    ]
    function chart([a, b, j]) {
      const c = speeds[a],
        lag = delays[b],
        depth = (t) => (c * (t - lag)) / 2000,
        depths = echoes[j].map(depth)
      return { c, lag, depths, near: depth(4.5), far: depth(16.5), limit: Math.min(...depths) }
    }
    function cutter(x, y) {
      return g(
        x,
        y,
        panel(-10, -29, 23, 17, 'slate') +
          r(-6, -26, 13, 6, ice) +
          panel(-13, -32, 28, 5, 'ochre') +
          p('M-25 -15H25L16 0H-16Z', ink, 2, pal('clay')[2]) +
          r(-18, -12, 34, 3, peach) +
          panel(-7, -4, 14, 6, 'slate') +
          r(-3, -2, 6, 3, sun)
      )
    }
    function depthMap(v, done) {
      const { depths } = chart(v),
        X = (k) => 74 + k * 106,
        Y = (d) => 75 + 12.5 * d,
        top = Y(0)
      let art =
        caption(180, 22, `${gates[v[2]]} · 声呐剖面重建`) +
        r(19, top, 322, 139, '#cdebf0') +
        rep(3, (j) => r(19, top + 37 + j * 37, 322, 9, '#b8e2e8')) +
        l(19, top, 341, top, blue, 1.4)
      art += dash(20, Y(7.7), 342, Y(7.7), brick, 2)
      for (let j = 0; j < 3; j++) {
        const x = X(j),
          d = depths[j],
          bottom = Y(d),
          z = echoes[v[2]][j]
        art +=
          cutter(x, top) +
          label(x, 103, `${z} ms`, blue, 13) +
          arrow(x - 6, 111, x - 6, bottom - 4, blue, 1.9, 6) +
          arrow(x + 6, bottom - 4, x + 6, 111, teal, 1.9, 6)
        art +=
          panel(x - 34, bottom, 68, 215 - bottom, 'sand') +
          r(x - 30, bottom + 2, 60, 3, peach) +
          label(x, 235, `${rounded(d, 3)} m`, d < 7.7 ? brick : teal)
      }
      art += caption(
        180,
        265,
        done ? '三处均符合 · 通道可以放行' : '红线为最低水深 7.7 m',
        done ? teal : brick
      )
      return plate(
        `${gates[v[2]]}三个断面的总延时为 ${echoes[v[2]].join('、')} 毫秒，当前重建水深为 ${depths.map((n) => rounded(n, 3)).join('、')} 米。`,
        art,
        281
      )
    }
    function pulses(_, done) {
      let art = caption(180, 24, '两次回波 · 同一发射频率')
      for (let j = 0; j < 2; j++) {
        const x = 154 + j * 37,
          y = 72 + 74 * j
        art +=
          arrow(53, y, 324, y, gray, 1.3, 6) +
          panel(62, y - 17, 7, 34, 'ochre') +
          waveTrain(x, y, 111, j ? 18.5 : 13.875, 18, blue) +
          t(34, y + 5, j ? '乙' : '甲') +
          t(337, y + 4, 't', gray)
        if (done) art += dim(68, y + 25, x, y + 25, brick)
      }
      if (done) art += caption(180, 212, '起点读时延 · 周期读频率', teal)
      return plate('甲、乙回波起点不同，波形周期也不同。每行左侧黄条代表一次发射时刻，时间轴相同。', art, 230)
    }
    function layers(_, done) {
      let art =
        caption(180, 23, '探头垂直入射') +
        r(45, 62, 191, 69, ice) +
        r(45, 131, 191, 69, '#c4dad8') +
        l(45, 62, 236, 62, teal, 2) +
        l(45, 131, 236, 131, gray, 1.7) +
        l(45, 200, 236, 200, ink, 3) +
        panel(68, 35, 42, 26, 'slate') +
        panel(72, 54, 34, 7, 'ochre') +
        arrow(82, 63, 82, 195, blue, 2.3) +
        arrow(96, 195, 96, 63, teal, 2.3) +
        label(169, 101, '1500 m/s', blue) +
        label(169, 169, '1200 m/s', teal)
      for (let j = 0; j < 2; j++)
        art += dim(250, 62 + j * 69, 250, 131 + j * 69, gray) + t(281, 101 + j * 69, '3 m')
      if (done) art += caption(180, 231, '慢层传播更久 · 按快层声速会高估', brick)
      return plate('声束垂直穿过两层厚度均为三米的介质，到第二层底部反射返回。', art, 247)
    }
    function delay(i, done) {
      const x = 39,
        y = 86
      let art =
        caption(180, 24, '同一声呐测两块反射板') +
        rep(2, (j) => {
          const yy = y + 67 * j
          return (
            r(x, yy, 48, 19, gray) +
            r(x + 48, yy, 48 + j * 72, 19, blue) +
            r(x + 96 + j * 72, yy, 48 + j * 72, 19, teal) +
            label(x + 73 + j * 69, yy - 8, j ? '反射板距 5 m' : '反射板距 2 m', ink) +
            t(x + 154 + j * 144, yy + 17, j ? '8' : '4', ink, 13)
          )
        })
      art +=
        t(69, 49, '固定延迟', gray, 13) +
        t(179, 49, '去程', blue, 13) +
        t(247, 49, '回程', teal, 13) +
        t(319, 49, 'ms', ink, 13)
      if (i || done) art += l(x + 144, 111, x + 288, 111, brick, 1.6) + label(273, 127, '相差 4 ms', brick)
      if (done) art += caption(180, 218, i ? '固定延迟约 1.33 ms' : '声速 1500 m/s', teal)
      return plate('两块反射板距离二米和五米，记录总延迟分别为四和八毫秒，固定延迟相同。', art, 235)
    }
    function fiber(i, done) {
      if (i >= 2) {
        const X = (t) => 53 + 100 * (t - 24),
          Y = (n) => 72 + n * 71
        let art = caption(180, 24, '先到的和最后到的光一起算')
        const end = 25.4
        art += axis(53, 177, 338, 38, '', '') + t(308, 216, 't / μs', gray)
        if (i === 2 && !done) {
          for (const j of [0, 1]) {
            const x = X(24 + j),
              y = Y(j)
            art +=
              r(x, y - 11, 40, 22, j ? peach : mint) +
              t(x + 95, y + 5, j ? '最长路径' : '最短路径', ink) +
              dash(x, y + 12, x, 177) +
              label(x + 20, y - 18, '0.40 μs', gray, 13) +
              t(x, 198, String(24 + j))
          }
          return plate(
            '最短和最长两条路径各收到持续零点四微秒的光，两者的起始时刻分别为二十四和二十五微秒。',
            art,
            232
          )
        }
        for (const j of [0, 1]) {
          const y = Y(j),
            start = 24 + 1.2 * j
          if (j && i !== 3) break
          art +=
            r(X(start), y - 12, 100 * (end - 24), 24, j ? '#f1b77d' : '#a3e0ca') +
            label(X(start) + 53, y + 5, j ? '第二次' : '第一次', ink) +
            dash(X(start), y + 13, X(start), 177) +
            dash(X(end + 1.2 * j), y + 13, X(end + 1.2 * j), 177)
          art += t(X(end + 1.2 * j), y - 21, rounded(end + 1.2 * j), gray)
        }
        art += t(X(24), 198, '24') + t(X(25), 198, '25')
        if (i === 3) {
          art += label(X(25.2) - 25, 140, '25.2', gray, 13)
          if (done) art += r(X(25.2), 42, 20, 135, '#cb543755') + caption(151, 230, '时间重叠 0.2 μs', brick)
        } else if (done) art += caption(152, 230, '接收范围宽 1.4 μs', teal)
        return plate('横轴为接收端计时。第一次发射从零开始，若发射第二次，起点为一点二微秒。', art, 245)
      }
      let art =
        caption(180, 27, '直光纤 · 包层和纤芯') +
        r(48, 56, 264, 72, ice) +
        r(48, 72.75, 264, 38.5, '#f7f9dd') +
        rep(2, (j) => l(48, 72.75 + j * 38.5, 312, 72.75 + j * 38.5, gray, 1.6)) +
        arrow(48, 92, 312, 92, blue, 2.5) +
        brace(48, 142, 312, '沿轴长 4.8 km', gray)
      if (i)
        art +=
          p('M48 92L114 72.75L246 111.25L312 92', brick, 2.5) +
          arc(48, 92, 38, -16.26, 0, brick, 1.6) +
          label(85, 54, 'cos θ = 0.96', brick)
      if (done) art += caption(180, 206, i ? '最慢到达用时 25 μs' : '最快到达用时 24 μs', teal)
      return plate(
        i
          ? '最长路径的光在纤芯内曲折前进，方向与轴夹角的余弦为零点九六。'
          : '最快到达的光沿纤芯轴前进，轴向长度四点八千米。',
        art,
        223
      )
    }
    islandMissions['P29-1'] = {
      title: '暗礁测绘船',
      crew: 'flight',
      brief: '校准声呐时钟，从三条候选航道中选出通船路线。',
      intro:
        '补给船在港外等引航。声呐换过计时板，同一水深的回波时刻也变了。先用两块已知深度的反射板校准，再查看各处暗礁。',
      observe: lesson(
        '一个回波里有两种线索',
        '同一探头在静水中发射同频声脉冲。两次回波到达的时刻和波形周期都不同。图中横向时间标尺相同，忽略设备延迟。',
        pulses,
        choose(
          '若只判断哪个反射点在发射时离探头更近，且反射点运动很慢，可以优先看哪个特征？',
          ['从发射到回波起点的时间', '慢速条件下可近似按静止位置处理，传播用时反映往返路程。'],
          [
            '回波里相邻两个波峰的时间间隔',
            '相邻波峰间隔是周期，与回波频率有关。频移主要提供沿声束的相对运动信息。',
          ],
          ['回波振幅大小', '振幅还受反射面的性质、方向和介质吸收影响。'],
          ['把从探头到目标再回来的路画出来。', '区分一整个往返过程所需的时间和波内部重复一次所需的时间。'],
          '相同介质内，回波到得早，反射点近。比较回波与发射波的频率，可利用多普勒效应分析目标沿声束方向的运动。'
        )
      ),
      operate: bench(
        '用两处已知深度重建航道',
        '同一均匀水域，声呐从水面竖直探测。记录时间等于往返时间加同一个固定延迟。3 m 和 12 m 两块反射板的记录分别为 4.5、16.5 ms。每条航道只需检查图中三处最浅断面。',
        {
          goal: '使两个参考深度都复原，再选出各处水深都不少于 7.7 m 的航道。忽略波浪、流速和吃水变化。',
          controls: [
            control(
              '水中声速',
              speeds.map((a) => `${a} m/s`)
            ),
            control(
              '扣去固定延迟',
              delays.map((d) => `${d} ms`)
            ),
            control('测线', gates),
          ],
          picture: depthMap,
          meters: (v) => {
            const s = chart(v)
            return [
              ['3 m 参考板', `${rounded(s.near, 3)} m`],
              ['12 m 参考板', `${rounded(s.far, 3)} m`],
              ['最浅处', `${rounded(s.limit, 3)} m`],
            ]
          },
          check: (v) => {
            const a = chart(v)
            if (a.c !== 1500)
              return a.far - a.near < 9
                ? '两个参考深度的差小于 9 m。把两次时间相减，延迟消去，检查每秒传播距离是否太小。'
                : '两参考深度的差大于 9 m。给定同一往返时间差，设置的声速可能太大。'
            if (a.lag !== 0.5)
              return a.near > 3
                ? '参考板间距正确，两个深度却都偏大。还要多扣一点设备延迟。'
                : '参考板间距正确，两个深度却都偏小。扣去的延迟太多了。'
            if (a.limit < 7.7)
              return `校准已正确，${gates[v[2]]}的最浅处只有 ${rounded(a.limit)} m。检查最短回波对应的断面。`
            return true
          },
          hints: [
            '12 m 与 3 m 反射板的往返路程相差 18 m。先用记录之差算声速。',
            '用 3 m 参考板的记录减去真实传播时间，求固定延迟。',
            '每条航道最浅处对应最短的总延时。先扣延迟，再以声速乘净时间，最后除以二。',
          ],
          pass: '声速 1500 m/s，固定延迟 0.50 ms。北湾三处深度分别为 7.8、9.0、7.8 m。东堤和西礁各有一处低于 7.7 m。',
          submit: '签发引航图',
        }
      ),
      discover: lesson(
        '如果中间有一层慢介质',
        '声束垂直穿过两层各 3 m 的介质，在第二层底面反射后原路返回。上层声速 1500 m/s，下层声速 1200 m/s。设备延迟已经扣除。',
        layers,
        choose(
          '若仍把整个往返时间都按 1500 m/s 折算，得到的深度怎样偏离真实值？',
          ['偏大', '慢层多用的时间会被误当成多走的距离。'],
          ['偏小', '同样的时间用更大的速度换算，得到的路程更长。'],
          ['相同', '往返对称只允许把时间除以二，两层内的传播速度仍不相同。'],
          ['先分别算两层的单程时间。', '将两个时间相加，再乘 1500 m/s。'],
          tex`单程时间为 $3/1500+3/1200=0.0045\ \mathrm s$。误算深度为 6.75 m，比真实的 6 m 大 0.75 m。`
        )
      ),
      derive: lesson(
        '两次已知距离能分离哪两个未知量',
        tex`另一台声呐在均匀介质中测 2 m、5 m 两块反射板，分别读到 4 ms、8 ms。设固定延迟 $t_0$，传播速度 $v$。条形示意各段用时。`,
        delay,
        fill(
          '声波的传播速度为多少？',
          1500,
          'm/s',
          '相隔 3 m 是单程差，回波还要返回。',
          [tex`每次 $t=t_0+2d/v$。`, tex`两式相减得 $0.004=2(5-2)/v$。`],
          tex`$v=6/0.004=1500\ \mathrm{m/s}$。同一个固定延迟在相减时被消掉。`
        ),
        fill(
          '固定延迟是多少？结果用毫秒，保留两位小数。',
          1.33,
          'ms',
          '同一组数据中，用总记录时间减去往返传播所需时间。',
          ['2 m 反射板对应 4 m 总路程。', '先算 4 除以 1500 得到秒，再换成毫秒。'],
          tex`$t_0=4-1000\times4/1500\approx1.33\ \mathrm{ms}$。用远板也能得到同一结果。`,
          2
        )
      ),
      guide: lesson(
        '脉冲经过光纤后为什么变宽',
        tex`长 4.8 km 的直光纤纤芯折射率 1.5。光沿轴或与轴成一定夹角传播，最长路径对应 $\cos\theta=0.96$。各方向均能到达，忽略材料色散。取 $c=3.0\times10^8\ \mathrm{m/s}$。`,
        fiber,
        fill(
          '最先到达的光沿轴直行，单程传播时间是多少？',
          24,
          'μs',
          '光只从发射端走到接收端，不需要折返。',
          [tex`纤芯内光速 $v=c/n$。`, tex`用轴向长度 $4800\ \mathrm m$ 除以光速。`],
          tex`纤芯内光速 $2.0\times10^8\ \mathrm{m/s}$，沿轴用时 $24\ \mu\mathrm s$。`
        ),
        fill(
          '最长路径的单程时间是多少？',
          25,
          'μs',
          '反射改变光的传播方向，每一段沿轴的投影相加才等于纤长。',
          [tex`实际总路程乘 $\cos\theta$ 等于轴长。`, '由最短时间除以 0.96。'],
          tex`最长路径用时 $24/0.96=25\ \mu\mathrm s$，与最短路径相差 $1\ \mu\mathrm s$。`
        ),
        fill(
          '发射从零时刻开始，持续 0.40 μs，各时刻都有上述不同方向的光。接收端从最早见光到最后见光一共多久？',
          1.4,
          'μs',
          '第一份光最快到达，最后一份光要等发射结束后再走最长路径。',
          ['最早见光时刻为 24 μs。', '最晚见光时刻为 0.40 + 25 μs。'],
          tex`接收区间为 $[24,25.4]\ \mu\mathrm s$，宽 $1.4\ \mu\mathrm s$。`
        ),
        fill(
          '下一次发射从 1.20 μs 开始，持续时间相同。两个接收区间重叠多少？',
          0.2,
          'μs',
          '比较第一次最后到达的时刻与第二次最早到达的时刻。',
          ['第二次的整个接收区间都后移 1.20 μs。', '用第一次接收区间宽度减去两次起点间隔。'],
          tex`第二次最早于 $1.20+24=25.20\ \mu\mathrm s$ 到达，比第一次结束早 $0.20\ \mu\mathrm s$。要避免时域重叠，发射起点间隔至少要达到 1.40 μs。`
        )
      ),
    }
  }

  // P30 · Two frames, one pair of events. Distances below are in metres,
  // times in microseconds, so c = 300 throughout this island simulator.
  {
    const lengths = [240, 360, 480],
      rates = [0.5, 0.6, 0.8],
      c = 300
    function reflect([a, b]) {
      const L0 = lengths[a],
        beta = rates[b],
        v = c * beta,
        L = L0 * Math.sqrt(1 - beta ** 2)
      const proper = (2 * L0) / c,
        refl = L / (c - v),
        back = refl + L / (c + v)
      return { L0, beta, v, L, proper, refl, back }
    }
    function dark(height, art, title) {
      const stars = crisp(
        rep(108, (j) =>
          r(
            7 + ((j * 87) % 347),
            7 + ((j * j * 83 + j * 7) % (height - 14)),
            j % 8 ? 1 : 2,
            j % 8 ? 1 : 2,
            j % 3 ? '#4b7087' : '#aab597'
          )
        )
      )
      return plate(title, stars + art, height, '#112f40')
    }
    function flash(x, y, a = 1) {
      return g(
        x,
        y,
        tile(
          -8,
          -8,
          ['...0...', '...1...', '..121..', '0123210', '..121..', '...1...', '...0...'],
          [orange, honey, sun, ivory],
          2.2
        ),
        0,
        a
      )
    }
    // A transparent measuring cabin extends exactly from x to x+w. Both
    // coloured end marks are on the cabin, not on the fins or windows.
    function cabin(x, y, w) {
      const width = w * 0.12
      return crisp(
        r(x, y - 12, w, 24, '#507986') +
          r(x, y - 9, w, 18, '#183849') +
          r(x, y - 13, w, 3, '#9fdee7') +
          r(x, y + 10, w, 3, '#78c7cc') +
          r(x, y - 17, width, 5, '#d45737') +
          r(x, y + 13, width, 5, '#d45737') +
          r(x, y - 16, 3, 32, '#fa9364') +
          r(x + w - 3, y - 16, 3, 32, '#b2ffd1') +
          r(x + w - 2 * width, y - 16, 2 * width, 3, mint) +
          rep(6, (j) => r(x + width * (j + 1.1), y + 10, width * 0.61, 5, j === 2 ? sun : '#5f9ab9'))
      )
    }
    function patrol(v, done) {
      const { L, beta, v: vel, refl, back } = reflect(v),
        x = 78,
        k = 0.163
      let art = t(180, 23, '空间站系 · 左端为舱尾 · 横向同标尺', white)
      for (const [j, time] of [0, refl, back].entries()) {
        const y = 65 + 66 * j,
          start = x + vel * time * k,
          w = L * k,
          at = j === 1 ? start + w : start
        art +=
          t(38, y - 4, ['发出', '反射', '收回'][j], mint) +
          t(38, y + 15, `${rounded(time, 2)} μs`, white, 13) +
          l(x, y + 22, 343, y + 22, '#496776', 1.5) +
          cabin(start, y, w) +
          flash(at, y, 1.12)
        if (j === 1) art += arrow(x, y - 27, start + w, y - 27, sun, 2.1, 7, '5 3')
        if (j === 2) art += arrow(x + c * refl * k, y - 27, start, y - 27, sun, 2.2, 7, '5 3')
      }
      art += arrow(193, 62, 193 + beta * 116, 62, mint, 2.7) + t(303, 67, `${beta}c`, mint)
      art += t(180, 251, done ? '收发同在舱尾 · 舱尾钟记固有时' : '光速恒定 · 首尾向右移动', sun)
      return dark(
        269,
        art,
        `空间站系的三幅位置图。光从舱尾发出，${rounded(refl)} 微秒时到舱首反射，${rounded(back)} 微秒时被舱尾收回。`
      )
    }
    function midpoint(_, done) {
      const x = 57,
        y = 72
      let art =
        t(180, 25, '空间站系 · 飞船向右', white) +
        cabin(x, y, 200) +
        flash(x + 100, y) +
        arrow(x + 88, y, x + 44, y, sun, 2.2) +
        arrow(x + 112, y, x + 156, y, sun, 2.2) +
        t(x, 111, '尾', peach) +
        t(x + 200, 111, '首', mint) +
        arrow(273, y, 336, y, mint, 2.6)
      if (done) {
        art +=
          cabin(x + 37.5, 166, 200) +
          flash(x + 37.5, 166) +
          flash(x + 162.5, 166) +
          t(178, 215, '向左的光先到舱尾', sun)
      } else art += t(180, 170, '从舱中点同时发出两束光', white)
      return dark(233, art, '在空间站参考系中，飞船向右运动，舱的中点同时发出两束光分别射向首尾。')
    }
    function delay(_, done) {
      let art = t(180, 22, '空间站系 · 两次发光相隔 2 μs', white)
      for (let j = 0; j < 2; j++) {
        const y = 75 + 74 * j,
          x = 107 + 156 * j
        art +=
          panel(32, y - 16, 9, 32, 'ochre') +
          cabin(x, y, 54) +
          flash(x, y, 0.88) +
          arrow(x - 10, y, 44, y, sun, 2.2) +
          t((x + 39) / 2, y + 32, j ? '第二次' : '第一次', mint)
      }
      art += t(180, 219, done ? '多走 360 m · 传播多用 1.2 μs' : '发光点以 0.60c 远离空间站', sun)
      return dark(235, art, '同一盏灯向右远离接收器，两次发光事件在空间站系相隔两微秒。')
    }
    function lightClock(i, done) {
      const x = 83,
        y = 159,
        a = 120,
        b = 90
      let art = caption(180, 23, i ? '空间站系 · 半次往返' : '随船系 · 半次往返')
      if (i) {
        art +=
          p(`M${x} ${y}H${x + b}V${y - a}`, gray, 1.7, 'none', '5 3') +
          arrow(x, y, x + b, y - a, brick, 2.6) +
          p(`M${x + b - 12} ${y}v-12h12`, gray, 1.3) +
          label(122, 178, 'v Δt', teal) +
          label(109, 87, 'c Δt', brick) +
          dim(213, y - a, 213, y, blue) +
          label(267, 104, '120 m', blue)
        art += panel(x + b - 25, y - a - 7, 50, 7, 'azure') + panel(x + b - 25, y, 50, 7, 'azure')
        art += tint(0.34, panel(x - 25, y - a - 7, 50, 7, 'slate') + panel(x - 25, y, 50, 7, 'slate'))
      } else
        art +=
          panel(115, y - a - 7, 86, 7, 'azure') +
          panel(115, y, 86, 7, 'azure') +
          arrow(158, y, 158, y - a, brick, 2.7) +
          dim(231, y - a, 231, y, blue) +
          label(277, 102, '120 m', blue)
      if (done) art += caption(180, 216, i ? '空间站计时 0.50 μs' : '船上计时 0.40 μs', teal)
      return plate(
        i
          ? '在空间站系，光斜向传播。竖直方向镜距一百二十米，水平距离为飞船在这段时间经过的距离。'
          : '船上两面平行镜的间距一百二十米，垂直于飞船运动方向。光从下镜射向上镜。',
        art,
        232
      )
    }
    function gates(i, done) {
      const moving = i >= 2,
        d = moving ? 360 : 450,
        L = moving ? 495 : 396,
        k = 0.45
      const x = 69,
        y = 94,
        w = k * d,
        boat = L * k
      let art = t(180, 23, moving ? '随船系 · 两道光幕向左' : '空间站系 · 舱向右', white)
      const X = x + (moving ? boat - w : 0)
      const marks = (x, w) =>
        rep(2, (j) => {
          const pos = x + j * w
          return (
            l(pos, y - 28, pos, y + 34, j ? '#d19fef' : sun, 2.1, '3 3') +
            t(pos, 56, j ? 'B' : 'A', j ? '#eed6ff' : sun)
          )
        })
      if (i === 0 && !done) {
        art +=
          cabin(70, y, 495 * k) +
          t(180, y + 41, '静止时舱长 495 m', mint) +
          t(180, 173, '固定光幕间距 450 m', sun)
      } else {
        // At this instant the nose crosses B. The relative position of
        // the tail and A tests simultaneity; neither curtain is a barrier.
        art += cabin(X + w - boat, y, boat) + marks(X, w) + t(180, 152, '此刻舱首恰好经过 B', white)
        if (!moving) art += t(180, 181, '站系舱长 396 m', mint)
        if (moving && (done || i === 3)) art += t(180, 181, '随船系光幕间距 360 m', mint)
      }
      if (done && i > 0)
        art += t(
          180,
          218,
          ['', '舱尾通过 A 比舱首到 B 早 0.30 μs', '两道光幕的距离也要重测', '舱首先到 B，之后 A 才经过舱尾'][
            i
          ],
          sun
        )
      return dark(
        237,
        art,
        `两道光幕 A、B 固定在空间站，相距四百五十米。飞船从左向右通过。图按${moving ? '随船' : '空间站'}参考系描述。`
      )
    }
    islandMissions['P30-1'] = {
      title: '远航校时舱',
      crew: 'flight',
      brief: '让舱尾钟和空间站同步钟各自记下规定的光程时间。',
      intro:
        '远航模拟舱用一束光往返校时。舱尾记录发光和收光，空间站沿途的一排同步钟也记录同一对事件。两份记录要求的时间不同。',
      observe: lesson(
        '船上同时到达，站里也同时吗',
        '飞船沿长轴匀速向右。舱中点同时向前、向后发光。在随船系中，两束光同时到达首尾。真空中的光速对每个惯性系都为 c。',
        midpoint,
        choose(
          '改用空间站的同步钟记录两个到达事件，哪束光先到？',
          ['射向舱尾的光', '光向左走，舱尾向右迎来。另一端却向右远离追赶它的光。'],
          ['射向舱首的光', '两束光在站系速率都为 c。飞船前进没有使向前的光比向后的光更快。'],
          ['仍然同时到达', '在站系发光瞬间，两端离中点等远，但两端在光传播时都在向右走。'],
          ['在空间站系画出发光瞬间的两个端点。', '再过很短的相同时间，两束光各走相同距离，端点也会移动。'],
          '两个到达事件发生在不同地点。在随船系中它们同时发生，在站系中的次序可以不同。这里比较的是各地同步钟的记录，已扣除观测信号传回的时间。'
        )
      ),
      operate: bench(
        '一束光，两份记录',
        tex`飞船匀速向右，真空光从舱尾发出，在舱首反射，回到舱尾。$c=300\ \mathrm{m/\mu s}$。随船系的舱长为 $L_0$，空间站同时测得的舱长为 $L=L_0\sqrt{1-v^2/c^2}$。图为站系快照。`,
        {
          goal: '让舱尾的一只钟测得往返用时 2.40 μs，空间站同步钟测得同一对事件相隔 4.00 μs。两边都从发光算起。',
          controls: [
            control(
              '随船系舱长',
              lengths.map((n) => `${n} m`)
            ),
            control(
              '相对速率',
              rates.map((n) => `${n}c`)
            ),
          ],
          picture: patrol,
          meters: (v) => {
            const r = reflect(v)
            return [
              ['舱尾计时', `${rounded(r.proper)} μs`],
              ['站系舱长', `${rounded(r.L)} m`],
              ['站系计时', `${rounded(r.back)} μs`],
            ]
          },
          check: (v) => {
            const { proper, back } = reflect(v)
            if (Math.abs(proper - 2.4) > 0.001)
              return proper > 2.4
                ? '舱尾钟测到的时间太长。随船系中两端静止，往返路程等于两倍舱长。'
                : '舱尾钟测到的时间偏短。在随船系增加舱长，不必改变光速。'
            if (Math.abs(back - 4) > 0.001)
              return '舱尾钟已符合要求，站系测得的间隔还太短。保持随船舱长，比较速度增大时去程和回程各怎样变化。'
            return true
          },
          hints: [
            '随船系的往返用时是两倍静止舱长除以光速。',
            '在空间站系，设光追到舱首用了 t。列位置相等式 ct = L + vt。',
            tex`回程中舱尾迎着光移动。站系总时间是 $L/(c-v)+L/(c+v)$。这里 $c\pm v$ 是两者距离的变化率。`,
          ],
          pass: '随船舱长 360 m，速率 0.80c。站系测得舱长 216 m，去程 3.60 μs，回程 0.40 μs。舱尾钟记录 2.40 μs。',
          submit: '比对两套时钟',
        }
      ),
      discover: lesson(
        '看见两次闪光，不等于测到两次发光',
        '空间站系里，飞船以 0.60c 远离固定接收器。沿途同步钟已经测得同一盏灯两次发光事件相隔 2.00 μs。',
        delay,
        fill(
          '若只看接收器收到两次闪光的时刻，间隔是多少？',
          3.2,
          'μs',
          '同步钟已经给出站系的发光间隔，无需再做参考系变换。第二次发光离接收器更远。',
          ['在两次发光之间，灯向远处又走了 360 m。', '第二束光多用的传播时间是 360 m 除以每微秒 300 m。'],
          tex`接收间隔为 $2.00+360/300=3.20\ \mu\mathrm s$。要研究不同惯性系测出的时间间隔，必须先排除传播距离不同带来的延时。`
        )
      ),
      derive: lesson(
        '用横放的光钟看时间变换',
        '两面镜子沿竖直方向相隔 120 m，随飞船以 0.60c 水平匀速运动。镜距垂直于运动方向，在两惯性系中相同。考察光从下镜到上镜的一段，完整往返时间为这一段的两倍。',
        lightClock,
        fill(
          '在飞船系中，光竖直传播，单程需要多少时间？',
          0.4,
          'μs',
          '镜子不动，只算从下镜到上镜。',
          ['一微秒内光走 300 m。', '用 120 m 除以 300 m/μs。'],
          tex`随船单程时间为 $120/300=0.40\ \mu\mathrm s$，往返首尾事件同在下镜处，固有时为 $0.80\ \mu\mathrm s$。`
        ),
        fill(
          tex`在站系，单程用时记为 $\Delta t$。光走直角三角形的斜边，水平位移为 $v\Delta t$。求单程时间。`,
          0.5,
          'μs',
          '斜边长度等于光速乘站系单程时间。两条直角边分别是固定镜距和飞船位移。',
          [
            tex`$(c\Delta t)^2=120^2+(v\Delta t)^2$。`,
            tex`代入 $v=0.60c$，得到 $0.80c\Delta t=120\ \mathrm m$。`,
          ],
          tex`站系单程用时 0.50 μs，往返 1.00 μs。对完整往返，站系时间间隔等于固有时乘 $\gamma=1/\sqrt{1-v^2/c^2}$。这两个事件在随船系发生于同一地点。`
        )
      ),
      guide: lesson(
        '两道光幕能否同时夹住整艘飞船',
        '空间站里有两道无阻挡的光幕，左 A 右 B，间距 450 m。静止时长 495 m 的飞船以 0.60c 向右穿过。每个参考系都用本系同步钟和同时测得的位置。',
        gates,
        fill(
          '空间站系测得舱长是多少？',
          396,
          'm',
          '固有长度在飞船静止的参考系测得，站系需同时记下运动飞船的两个端点。',
          ['只有沿运动方向的长度要收缩。', tex`$L=L_0\sqrt{1-0.60^2}$。`],
          tex`站系舱长为 $495\times0.80=396\ \mathrm m$，比两光幕间距短 54 m。`
        ),
        fill(
          '按站系计时，从舱尾经过 A 到舱首经过 B，整艘船处于两光幕之间多久？',
          0.3,
          'μs',
          '舱尾刚到 A 时，舱首已在 A 右方 396 m 处。',
          ['舱首还需要走 54 m。', '飞船在站系速率为 180 m/μs。'],
          tex`这段时间为 $(450-396)/180=0.30\ \mu\mathrm s$。站系确有一小段时间能同时把首尾都放在光幕之间。`
        ),
        fill(
          '换到随船系，两道光幕同时测得的间距是多少？',
          360,
          'm',
          '这次光幕相对观察者在运动，飞船本身静止。',
          ['光幕间距的固有长度是空间站系测得的 450 m。', '对运动光幕间距乘以同一收缩因子。'],
          tex`随船系的光幕间距为 $450\times0.80=360\ \mathrm m$，而飞船仍长 495 m。`
        ),
        choose(
          '随船系里，舱首经过 B 的瞬间，A 还在舱尾右侧。两个经过事件应按什么次序发生？',
          ['舱首先经过 B，后来 A 才扫过舱尾', '两道光幕向左运动。B 到舱首时，A 还在舱尾右方 135 m 处。'],
          [
            '舱尾先经过 A，次序与站系相同',
            '若舱尾已在 A 右方，整艘 495 m 的飞船需容纳在 360 m 的光幕间，和随船系测量不符。',
          ],
          [
            '两件事在各系同时发生',
            '两次经过发生在不同位置。每个参考系各自判定同时，不能直接照搬另一系的次序。',
          ],
          [
            '在随船系把舱尾固定在 0，舱首固定在 495 m。',
            'B 经过 495 m 时，A 的位置为 495−360 m，它还在向左走。',
          ],
          '两事件的先后在两个惯性系不同，关键是同时性的相对性。光幕没有实体阻挡，两次经过也无法通过不超光速的信号互为因果。'
        )
      ),
    }
  }

  {
    // P32 · Two adjacent fields. SI internally, one common geometric
    // scale for both coordinates. x along beamline and y upward.
    const degree = Math.PI / 180,
      mu = 2e7,
      B = 0.2,
      width = 0.03,
      L = 0.06,
      U = [250, 1000, 2250],
      E = [8, 16, 24]
    function transit([a, b]) {
      const v = Math.sqrt(2 * mu * U[a]),
        R = v / (mu * B),
        passes = R > width
      if (!passes) return { v, R, passes }
      const angle = Math.asin(width / R),
        vx = v * Math.cos(angle),
        vy = v * Math.sin(angle)
      const y0 = R * (1 - Math.cos(angle)),
        time = L / vx,
        acc = mu * E[b] * 1000
      const height = (t) => y0 + t * (vy - (acc * t) / 2)
      return { v, R, passes, angle, vx, vy, y0, time, height, exit: height(time), up: vy - acc * time }
    }
    function beamline(v, done) {
      const { R, v: V, passes, angle, vx, vy, y0, time, height, exit, up } = transit(v)
      const x = 61,
        y = 197,
        k = 2690,
        b = x + k * width,
        c = b + k * L,
        goal = y - 0.0325 * k
      let art =
        fieldPatch(x, 41, b - x, 166, false, 26, 27) +
        r(b, 41, c - b, 166, warm) +
        rep(3, (j) =>
          rep(4, (l) => {
            const a = b + 18 + 40 * l,
              q = 59 + j * 57
            return arrow(a, q, a, q + 12 + 11 * v[1], '#d49b65', 2)
          })
        ) +
        l(b, 40, b, 207, ink, 1.6) +
        l(x, 40, x, 207, ink, 1.6) +
        label((b + x) / 2, 26, '0.20 T', teal) +
        label((b + c) / 2, 26, `${E[v[1]]} kV/m ↓`, brick) +
        dim(x, 219, b, 219, teal) +
        t((x + b) / 2, 241, '3 cm', teal) +
        dim(b, 219, c, 219, brick) +
        t((b + c) / 2, 241, '6 cm', brick) +
        dash(x, y, c, y, gray, 1.4) +
        sourceHead(41, y) +
        arrow(42, y, x, y, ink, 2) +
        bead(x, y, 1, 6) +
        label(46, 180, 'O', ink) +
        panel(c, 41, 12, goal - 48, 'slate') +
        panel(c, goal + 7, 12, 200 - goal, 'slate') +
        arrow(338, goal, c + 12, goal, teal, 2.3) +
        arc(x, y - k * R, k * R, 90, passes ? 90 - angle / degree : -90, blue, 2.9)
      if (passes) {
        const u = c,
          h = y - k * exit,
          z = y - k * y0
        art +=
          curve((t) => [b + k * vx * t, y - k * height(t)], 0, time, brick, 2.7) +
          arrow(b, z, b + (27 * vx) / V, z - (27 * vy) / V, teal, 2.1) +
          dot(b, z, 3, teal) +
          arrow(u - (41 * vx) / Math.hypot(vx, up), h + (41 * up) / Math.hypot(vx, up), u, h, ink, 2.4)
        if (done) art += tick(332, goal + 26, teal)
      } else {
        art += arrow(x, y - 2 * k * R, 21, y - 2 * k * R, blue, 2.5) + t(34, y - 2 * k * R + 23, '折回', blue)
      }
      return plate(
        `正离子沿水平方向从 O 点进入磁场，${passes ? '穿入电场，到达屏面高度为 ' + rounded(exit * 100, 3) + ' 厘米。' : '从原边界折返。'}准直孔在 O 点上方 3.25 厘米。`,
        art,
        257
      )
    }
    function direction(_, done) {
      const x = 83,
        y = 166,
        R = 140,
        b = 167,
        h = 138
      let art =
        caption(180, 23, '正离子从左向右射入') +
        fieldPatch(x, 40, b - x, 151, false, 26, 25) +
        r(b, 40, 143, 151, warm) +
        rep(3, (j) =>
          rep(3, (k) => arrow(190 + j * 47, 54 + k * 49, 190 + j * 47, 80 + k * 49, '#d99d64', 1.8))
        ) +
        l(b, 40, b, 191, ink, 1.7) +
        bead(34, y, 1, 10) +
        arrow(51, y, x, y, ink, 2.2) +
        arc(x, y - R, R, 90, 90 - Math.asin(0.6) / degree, blue, 2.7) +
        dot(b, h, 3.7, teal) +
        label(114, 208, '磁场向里', teal) +
        label(245, 208, '电场向下', brick)
      if (done)
        art +=
          arrow(b, h, b + 64, h - 48, blue, 2.9) +
          label(246, h - 52, 'v', blue, 16) +
          arrow(b, h, b, h + 44, brick, 2.6) +
          label(b + 14, h + 38, 'F', brick)
      return plate('正离子沿一段圆弧到达磁场的右边界，右侧下向电场中的初速度方向待判断。', art, 225)
    }
    function speed(_, done) {
      const y = 167
      let art = caption(180, 22, '同一磁场 · 同一宽度 · 两次入射')
      for (const j of [0, 1]) {
        const x = 54 + 171 * j,
          R = (j ? 7.5 : 5) * 16,
          b = x + 48,
          V = j ? 3 : 2,
          up = 1.2,
          vx = Math.sqrt(V * V - up * up)
        const h = y - R * (1 - vx / V)
        art +=
          fieldPatch(x, 43, 48, 139, false, 21, 22) +
          l(b, 43, b, 181, ink, 1.5) +
          l(x, y - R, x, y, gray) +
          l(x, y - R, b, h, gray) +
          dot(x, y - R, 3.5, gray) +
          arc(x, y - R, R, 90, 90 - Math.asin(48 / R) / degree, blue, 2.5) +
          arrow(b, h, b + 25 * vx, h - 25 * up, teal, 2.6) +
          arrow(x - 30, y, x, y, ink, 2.2) +
          label(x + 29, 206, j ? 'R = 7.50 cm' : 'R = 5.00 cm', ink)
        if (done)
          art +=
            dash(b, h - 25 * up, b + 25 * vx, h - 25 * up, gray) +
            arrow(b, h, b, h - 25 * up, brick, 2.8) +
            label(b + 21, h - 37, 'vᵧ', brick, 15)
      }
      art +=
        split(180, 40, 146) +
        caption(180, 236, done ? '两根红箭头等长' : '两根绿色箭头按同一速度标度绘制', done ? teal : gray)
      return plate('两束相同的离子分别做半径为 5 厘米和 7.5 厘米的圆周运动，穿过 3 厘米宽的磁场。', art, 251)
    }
    function geometry(i, done) {
      const x = 107,
        y = 197,
        R = 145,
        b = x + 0.6 * R,
        h = y - 0.2 * R,
        A = Math.asin(0.6) / degree
      let art =
        fieldPatch(x, 32, b - x, 179, false, 28, 27) +
        l(b, 32, b, 212, ink, 1.6) +
        arrow(43, y, x, y, ink, 2.6) +
        label(68, y - 12, 'v', ink, 16) +
        arc(x, y - R, R, 90, 90 - A, blue, 2.9) +
        dot(x, y, 3.5, ink) +
        label(x - 17, y - 20, 'O', ink) +
        dot(b, h, 3.5, ink) +
        label(b + 17, h + 17, 'A', ink)
      if (done || i > 0)
        art +=
          dot(x, y - R, 3.7, ink) +
          label(x - 18, y - R + 1, 'C') +
          l(x, y - R, x, y, teal, 2.2) +
          l(x, y - R, b, h, teal, 2.2) +
          label(x - 14, 120, 'R', teal, 15) +
          arrow(b, h, b + 76, h - 57, blue, 2.8) +
          label(b + 85, h - 57, 'v', blue, 16)
      if (i === 0) {
        art +=
          arrow(x, y, x, y - 57, brick, 2.7) +
          label(x + 17, y - 57, 'F', brick, 16) +
          caption(249, 22, done ? 'qvB = mv²/R' : '磁场力指向哪里？', teal)
      }
      if (i > 0) {
        art +=
          dash(b, h, b + 85, h, gray) +
          arc(b, h, 31, 360 - A, 360, brick, 2.2) +
          label(b + 47, h - 9, 'θ', brick, 16) +
          dim(x, 222, b, 222, gray) +
          label((x + b) / 2, 244, 'd', gray, 16)
        if (done || i > 1)
          art += arc(x, y - R, 42, 90 - A, 90, brick, 2.2) + label(x + 17, 108, 'θ', brick, 16)
        if (i === 1) art += label(265, 58, done ? 'd = R sin θ' : '偏角 θ', teal, 16)
      }
      if (i === 2) {
        art +=
          arrow(b, h, b, h - 57, brick, 2.5) +
          dash(b, h - 57, b + 76, h - 57, gray) +
          label(b - 14, h - 46, 'vᵧ', brick) +
          label(260, 56, done ? 'vᵧ = qBd / m' : 'vᵧ = v sin θ', teal, 16)
      }
      return plate(
        '磁场内 O 为水平入射点，A 为右边界出射点。' + (i ? '偏角 θ 从水平方向向上量。' : ''),
        art,
        260
      )
    }
    function returnArc(i, done) {
      const x = 217,
        y = 153,
        k = 95,
        h = y - 1.2 * k,
        c = x - 0.6 * k,
        d = y - 0.4 * k,
        e = d + 0.8 * k,
        A = Math.asin(0.8) / degree
      let art =
        fieldPatch(38, 17, x - 38, 201, false, 29, 28) +
        r(x, 17, 122, 201, warm) +
        rep(4, (j) =>
          rep(2, (m) => arrow(x + 50 + 60 * m, 45 + j * 48, x + 18 + 60 * m, 45 + j * 48, '#dca36a', 1.9))
        ) +
        arrow(x, 223, x, 8, ink, 1.7) +
        label(x - 13, 15, 'y') +
        arrow(33, y, 345, y, gray, 1.7) +
        label(334, y + 19, 'x') +
        dot(x, y, 4, ink) +
        label(x - 15, y + 17, 'O') +
        arrow(x, y, x + 40, y - 30, ink, 2.4) +
        label(x + 54, y - 27, 'v', ink, 16)
      if (i > 0 || done) {
        art +=
          curve((u) => [x + 1.6 * k * u * (1 - u), y - 1.2 * k * u], 0, 1, brick, 2.8) +
          dot(x, h, 3.8, ink) +
          label(x + 16, h - 7, 'A') +
          arrow(x, h, x - 40, h - 30, ink, 2.6)
      }
      if (i > 1 || (i === 1 && done)) art += label(284, h + 3, '1.2 m', brick)
      if (i > 2 || (i === 2 && done))
        art +=
          dot(c, d, 3.8, teal) +
          l(c, d, x, h, teal, 2.3) +
          label(c - 14, d + 1, 'C', teal, 16) +
          label(128, d - 38, 'R = 1 m', teal)
      if (i === 3 && done) {
        art +=
          arc(c, d, k, -A, -360 + A, blue, 2.9) +
          l(c, d, x, e, teal, 2.3) +
          dot(x, e, 4, blue) +
          label(272, e + 6, '−0.40 m', blue) +
          dash(c, d, x, d, gray) +
          arrow(x, e, x + 32, e + 24, blue, 2.5)
      }
      art += caption(
        180,
        250,
        [
          done ? '往返的水平位移为零' : '从 O 点斜向右上进入电场',
          done ? '纵向匀速上升 1.20 m' : '电场段没有沿 y 方向的加速度',
          done ? '由 A 点的速度确定圆心' : '从 A 点斜向左上进入磁场',
          done ? '再过边界时速度斜向右下' : '磁场向里 · 先画圆心到边界的垂线',
        ][i],
        done ? teal : gray
      )
      return plate(
        '左侧为指入纸面的匀强磁场，右侧为向左的匀强电场。正离子从边界原点斜向右上进入电场，之后又回到边界。',
        art,
        268
      )
    }

    islandMissions['P32-1'] = {
      title: '折束校准廊',
      crew: 'flight',
      brief: '让离子束从偏转廊末端的小孔水平穿出。',
      intro:
        '风暴后质谱站的准直孔还在原位，两级电压却都丢了记录。前段磁场把离子束向上偏转，后一段要让它恢复水平。',
      observe: lesson(
        '换了场，速度会跟着突变吗',
        '正离子沿圆弧斜向右上运动，即将从匀强磁场进入向下的匀强电场。两场紧邻，边界没有障碍，忽略重力。',
        direction,
        choose(
          '刚进入电场的一瞬，速度指向哪里？',
          ['仍沿圆弧末端切线，斜向右上', '速度沿原切线传给下一段。进入电场后加速度改向下。'],
          ['马上竖直向下', '电场给正离子的力向下。力决定加速度，不能把原来的速度瞬间抹去。'],
          ['马上水平向右', '要等向下的加速度把向上的分速度减至零，才会出现水平速度。'],
          ['想象用极短的时间间隔拍两张照片。', '有限的作用力在极短时间内只能给出极小的冲量。'],
          '跨过普通场区边界，速度连续。分别把两个分速度、出射位置带入下一段。'
        )
      ),
      operate: bench(
        '把束斑和穿孔方向同时调准',
        tex`正离子从静止经电压 $U$ 加速，由 O 水平进入宽 3 cm、垂直向里的 0.20 T 磁场。再穿过宽 6 cm、方向向下的匀强电场。比荷 $q/m=2.0\times10^7\ \mathrm{C/kg}$，忽略重力和边缘效应。`,
        {
          goal: '调节加速电压和校正电场。离子必须到达屏面，比 O 高 3.25 cm，且速度水平向右。屏旁小箭头指向孔心。',
          controls: [
            control(
              '加速电压 U',
              U.map((v) => v + ' V')
            ),
            control(
              '校正场强 E',
              E.map((v) => v + ' kV/m')
            ),
          ],
          picture: beamline,
          meters: (v) => {
            const { v: V, R, passes, exit, up } = transit(v)
            return [
              ['入射速率', tex`$${rounded(V / 1e5)}\times10^5\ \mathrm{m/s}$`],
              ['磁场半径', rounded(100 * R) + ' cm'],
              ['抵屏高度', passes ? rounded(100 * exit, 3) + ' cm' : '未抵屏'],
              [
                '抵屏方向',
                !passes ? '折回' : Math.abs(up) < 1e-6 ? '水平向右' : up > 0 ? '斜向右上' : '斜向右下',
              ],
            ]
          },
          check: (v) => {
            const { passes, up, exit } = transit(v)
            if (!passes) return '轨道半径还小于磁场宽度，离子已从左边界折回。先增大入射速率。'
            if (Math.abs(up) < 1e-6 && Math.abs(exit - 0.0325) < 1e-8) return true
            if (exit < 0.0325 && up > 0)
              return '上升不足，抵屏时还在向上。试着减小入射速率，给校正电场更多作用时间。'
            if (up > 0) return '抵屏时还有向上的速度分量。比较同一加速电压下，增强电场会怎样改变它。'
            if (v[0] === 2)
              return '离子在很短的时间内就降到了水平速度，抬高得不够。先让离子在电场中多飞一会。'
            return '抵屏时已在下降，说明回到水平的时刻偏早。试着减小向下的加速度。'
          },
          hints: [
            '先让轨道半径大于 3 cm。刚出磁场，速度应当斜向右上。',
            '电场里向右匀速，向上减速。要在屏面达到最高点，应使向上分速度恰好减为零。',
            tex`若磁场中偏角为 $\theta$，电场段飞行时间为 $0.06/(v\cos\theta)$。比较 $qEt/m$ 与入口的 $v\sin\theta$。`,
          ],
          pass: '1000 V 时半径 5 cm，离子上升 1 cm 后进入电场。16 kV/m 使它再上升 2.25 cm，正好在孔心恢复水平。',
          submit: '检查准直',
        }
      ),
      discover: lesson(
        '入射快了，纵向分速度也大吗',
        '同种正离子两次水平射入同一片磁场，都能穿过右边界。右图入射速率是左图的 1.5 倍。',
        speed,
        choose(
          '比较刚穿出右边界时的向上分速度，图中支持哪种判断？',
          ['两次相等', '绿色箭头长度不同，沿竖直方向的投影却相等。'],
          ['右侧是左侧的 1.5 倍', '右侧速度大，但偏角也较小，不能直接拿总速率的倍数比较。'],
          ['右侧更小，因为偏角小', '只比较偏角忽略了总速率。把两根箭头分别投影到竖直方向。'],
          ['比较各自箭头尾端与尖端的高度差。', '在每个箭头下方分别画出水平线，再看竖直分量。'],
          tex`只要射入方向相同且都能穿过对边，图中两次出射的 $v_y$ 一样。下面检验半径变化怎样补偿偏角变化。`
        )
      ),
      derive: lesson(
        '用一对互相垂直的线段传递角度',
        tex`设正离子垂直于磁场和左侧边界射入。磁场宽 $d$，入射速率 $v$，轨道半径 $R>d$。从水平向右到出射速度的偏角为 $\theta$。`,
        geometry,
        choose(
          '在磁场内，哪一个关系把轨道半径与入射速率连起来？',
          [tex`$qvB=mv^2/R$`, '磁场力始终垂直于速度，提供向心力，不改变速率。'],
          [tex`$qvB=mv/R$`, '向心加速度是速率的平方除以半径。'],
          [tex`$qvBR=mv^2/2$`, '沿圆弧运动时磁场力不做功，不能用力乘半径计算动能。'],
          ['先问改变了速度的大小还是方向。', tex`匀速圆周运动的向心加速度大小为 $v^2/R$。`],
          tex`整理得 $R=mv/(qB)$。圆心在入射点 O 的正上方，与 O 相距 $R$。`
        ),
        choose(
          tex`哪个式子给出宽度 $d$？`,
          [tex`$d=R\sin\theta$`, 'CA 与出射速度垂直，CO 与入射速度垂直，圆心角也等于偏角。'],
          [tex`$d=R\cos\theta$`, '这是 CA 的竖直投影，磁场宽度沿水平方向量。'],
          [tex`$d=R(1-\cos\theta)$`, '这个式子给出离子上升的高度。'],
          ['把 CA 和出射速度分别转过一个直角，看哪两个角相等。', '从圆心到 A 的水平距离就是磁场宽度。'],
          tex`由半径 CA 的投影，得到 $d=R\sin\theta$，出射高度为 $R(1-\cos\theta)$。若 $R<d$，离子不会穿过对边。`
        ),
        choose(
          '把偏角和半径从向上分速度中消去，得到什么？',
          [tex`$v_y=qBd/m$`, '用正弦关系代入后，速率与半径的比值只由比荷和磁场决定。'],
          [tex`$v_y=qBR/m$`, '这个式子等于总速率，还没有做竖直方向的投影。'],
          [tex`$v_y=v\sqrt{1-(d/R)^2}$`, '这里取了余弦，得到的是出射时的水平分速度。'],
          [tex`先写 $v_y=v\sin\theta=vd/R$。`, tex`将 $R=mv/(qB)$ 代入。`],
          tex`$v_y=vd/R=qBd/m$。校准廊里两次穿过对边的离子都有 $v_y=1.2\times10^5\ \mathrm{m/s}$。入射更快的一束主要增加了 $v_x$。`
        )
      ),
      guide: lesson(
        '换序追踪，先电场折返再过磁场',
        tex`正离子比荷 $5.0\times10^7\ \mathrm{C/kg}$。右半平面只有向左的匀强电场，左半平面只有向纸内的 0.010 T 匀强磁场。由 O 进入电场时 $v_x=4.0\times10^5$、$v_y=3.0\times10^5$，速度单位均为 m/s。经 $4.0\ \mu\mathrm{s}$ 回到边界 A 点。忽略重力。`,
        returnArc,
        fill(
          '右侧电场的场强大小是多少？',
          4,
          'kV/m',
          '把水平速度从向右变成等大向左，需要改变两倍的初始水平分速度。',
          [
            tex`回到边界，横向位移为零。匀变速直线运动的平均速度等于首末速度的平均值。`,
            tex`$qEt/m=2v_x$，最后把 V/m 换成 kV/m。`,
          ],
          tex`出入时水平速度等大反向。$a_x=-8.0\times10^5/(4.0\times10^{-6})=-2.0\times10^{11}\ \mathrm{m/s^2}$，所以 $E=|a_x|/(q/m)=4.0\times10^3\ \mathrm{V/m}$。`
        ),
        fill(
          'A 点的纵坐标为多少米？',
          1.2,
          'm',
          '沿 y 方向没有电场力。把飞行时间换成秒后再计算。',
          ['看清电场方向与 y 轴的关系。', tex`$y_A=v_yt$，这里使用整个电场段的用时。`],
          tex`$y_A=3.0\times10^5\times4.0\times10^{-6}=1.20\ \mathrm m$。离子到达 A 时速度斜向左上。`,
          2
        ),
        choose(
          '进入左侧磁场后，轨道圆心 C 相对于 A 在哪里？',
          ['向左 0.60 m，向下 0.80 m', '先由左手定则找出向左下的力，再把半径按速度的垂直方向分解。'],
          ['向左 0.80 m，向下 0.60 m', '将速度方向转过直角后，水平、竖直两个分量的大小比例互换。'],
          ['向右 0.60 m，向上 0.80 m', '正电荷在指向纸内的磁场里，水平向左的速度分量对应向下的力。'],
          [
            tex`速率为 $5.0\times10^5\ \mathrm{m/s}$。先求 $R$。`,
            '从 A 指向 C 的半径垂直于斜向左上的速度，方向由磁场力决定。',
          ],
          tex`$R=v/[(q/m)B]=1.0\ \mathrm m$。速度方向的单位向量为 $(-0.8,0.6)$，向心方向为 $(-0.6,-0.8)$。所以 $C=(-0.60,0.40)\ \mathrm m$。`
        ),
        fill(
          '离子沿圆弧下一次回到两场边界时，纵坐标为多少米？',
          -0.4,
          'm',
          '下一交点与 A 在过圆心的水平线两侧，答案带符号。',
          ['连接轨迹圆与 y 轴的两个交点，得到一条竖直的弦。', '过圆心作弦的垂线，垂足是弦的中点。'],
          tex`圆心的纵坐标为 0.40 m，弦的上端在 1.20 m。另一端的纵坐标为 $2\times0.40-1.20=-0.40\ \mathrm m$。此时速度斜向右下。`,
          2
        )
      ),
    }
  }

  {
    // F_m = ±BL I. The integrated current approaches q_inf as the rods
    // approach their centre-of-mass speed. No fictitious finite stopping time.
    const mass = [0.2, 0.3, 0.4],
      speed = [3, 4, 6],
      resistance = [0.1, 0.2, 0.4]
    function result([a, b, c]) {
      const m = mass[a],
        u = speed[b],
        R = resistance[c],
        total = 0.4 + m
      const momentum = m * u - 0.4 * 3,
        limit = momentum / total
      const impulse = 0.4 * (limit + 3),
        charge = impulse / 0.4,
        space = (charge * (R + 0.2)) / 0.4
      const heat = ((0.5 * 0.4 * m) / total) * (u + 3) ** 2,
        heater = (heat * 0.2) / (R + 0.2)
      return { m, u, R, limit, charge, space, heat, heater }
    }
    function frame(a, b, h = 100, two = false) {
      let art = fieldPatch(25, 46, two ? 155 : 310, h + 48, false, 35, 32)
      if (two)
        art +=
          r(180, 46, 155, h + 48, '#dfedec') +
          fieldPatch(180, 46, 155, h + 48, false, 24, 22) +
          dash(180, 40, 180, h + 101, ink, 1.7)
      for (const y of [65, 65 + h]) art += panel(20, y, 320, 9, 'slate') + r(25, y + 2, 310, 2, ice)
      for (const [j, x] of [a, b].entries()) {
        art +=
          panel(x - 7, 57, 14, h + 26, j ? 'azure' : 'clay') +
          rep(2, (k) => panel(x - 10, 62 + k * h, 20, 13, 'ochre'))
      }
      return art
    }
    function amps(a, b, h = 100, front = true) {
      const sign = front ? 1 : -1
      return (
        l(a, 69 + h * 0.5 - 24, a, 69 + h * 0.5 + 24, ivory, 5) +
        l(b, 69 + h * 0.5 - 24, b, 69 + h * 0.5 + 24, ivory, 5) +
        arrow(a, 69 + h * 0.5 - sign * 24, a, 69 + h * 0.5 + sign * 24, ink, 2.6) +
        arrow(b, 69 + h * 0.5 + sign * 24, b, 69 + h * 0.5 - sign * 24, ink, 2.6) +
        label(a - 19, 73 + h * 0.5, 'I', ink, 16) +
        label(b + 19, 73 + h * 0.5, 'I', ink, 16)
      )
    }
    function rig(v, done) {
      const { m, u, R, limit, heater, heat, space } = result(v),
        a = 105,
        b = 228
      let art =
        frame(a, b, 76) +
        amps(a, b, 76) +
        label(a, 28, '左棒 0.40 kg', brick) +
        label(b + 25, 28, '右棒 ' + m.toFixed(2) + ' kg', blue) +
        arrow(a - 10, 81, a - 40, 81, brick, 2.8) +
        arrow(b + 10, 81, b + 10 + 10 * u, 81, blue, 2.8) +
        label(a - 51, 125, '3 m/s', brick) +
        label(b + 57, 125, u + ' m/s', blue) +
        label(a, 194, '0.20 Ω', brick) +
        label(b, 194, R.toFixed(2) + ' Ω', blue)
      const length = 29 * heater
      art +=
        t(49, 229, '热量', gray) +
        r(85, 214, length, 17, rust) +
        r(85 + length, 214, 29 * (heat - heater), 17, blue) +
        caption(
          180,
          259,
          done ? '两棒趋于静止，间距极限增量 3 m' : '条长表示累计热量 · 红左，蓝右',
          done ? teal : gray
        )
      return plate(
        `两棒在向里的磁场中向相反方向滑行，左棒向左 3 m/s，右棒向右 ${u} m/s。极限共同速度 ${signed(limit)} m/s，间距增加趋于 ${rounded(space)} m。`,
        art,
        276
      )
    }
    function signs(_, done) {
      const a = 112,
        b = 248
      let art =
        frame(a, b) +
        caption(180, 25, '俯视 · 磁场竖直向下') +
        arrow(a, 43, a - 62, 43, brick, 2.8) +
        arrow(b, 43, b + 62, 43, blue, 2.8) +
        label(a, 204, '向左', brick) +
        label(b, 204, '向右', blue)
      if (done)
        art +=
          amps(a, b) +
          arrow(a + 8, 120, a + 57, 120, teal, 3) +
          arrow(b - 8, 120, b - 57, 120, teal, 3) +
          label(180, 100, '安培力', teal)
      return plate('两根导体棒在光滑水平导轨上背向滑动，围成的回路面积增大。', art, 222)
    }
    function traces(_, done) {
      const X = (t) => 52 + 64 * t,
        Y = (v) => 110 - 18 * v
      let art =
        axis(52, 110, 337, 28, '', '', 193) +
        t(100, 19, 'v / (m/s)', gray) +
        t(334, 139, 't', gray) +
        curve((t) => [X(t), Y(0.5 + 3.5 * Math.exp(-t))], 0, 4, blue, 2.6) +
        curve((t) => [X(t), Y(0.5 - 3.5 * Math.exp(-t))], 0, 4, brick, 2.6) +
        label(27, Y(4) + 5, '4', blue) +
        label(27, Y(-3) + 5, '−3', brick) +
        t(32, 115, '0', ink) +
        label(148, 61, '右棒', blue) +
        label(149, 160, '左棒', brick)
      if (done) art += dash(53, Y(0.5), 320, Y(0.5), teal, 2.1) + label(262, 83, '+0.5 m/s', teal)
      art += caption(180, 217, done ? '两棒逐渐同向同速' : '两棒质量相同 · 取向右为正', done ? teal : gray)
      return plate('两根等质量的导体棒从相反方向出发，速度差逐渐减小。正方向向右。', art, 235)
    }
    function impulse(i, done) {
      const a = 96,
        b = 264
      if (!i) {
        let art =
          frame(a, b) +
          amps(a, b) +
          caption(180, 24, '相同电流 · 相同有效长度') +
          label(a, 211, '左棒', brick) +
          label(b, 211, '右棒', blue)
        if (done)
          art +=
            arrow(a + 7, 119, a + 70, 119, teal, 3) +
            arrow(b - 7, 119, b - 70, 119, teal, 3) +
            label(180, 98, 'BIL', teal)
        return plate('同一个串联回路，电流在左棒向下，在右棒向上。', art, 228)
      }
      if (i === 1) {
        const x = 55,
          y = 173,
          X = (t) => x + 64 * t,
          Y = (t) => y - 120 * Math.exp(-t)
        let art =
          axis(x, y, 331, 26, 't', 'I') +
          curve((t) => [X(t), Y(t)], 0, 4, teal, 2.5) +
          dim(119, 181, 183, 181, blue) +
          t(151, 201, 'Δt', blue)
        if (done) {
          art +=
            rep(56, (j) =>
              r(
                X(j / 14),
                Y((j + 0.5) / 14),
                64 / 14,
                y - Y((j + 0.5) / 14),
                j >= 14 && j < 28 ? honey : mint
              )
            ) +
            curve((t) => [X(t), Y(t)], 0, 4, teal, 2.5) +
            label(217, 91, '曲线下的面积 = q', teal)
        } else {
          const avg = 120 * (Math.exp(-1) - Math.exp(-2))
          art +=
            r(119, y - avg, 64, avg, honey) +
            curve((t) => [X(t), Y(t)], 0, 4, teal, 2.5) +
            label(216, 92, '一段内的平均电流', teal)
        }
        return plate(
          '同向且逐渐减小的感应电流随时间变化。',
          art + caption(180, 230, done ? '安培力冲量大小为 BLq' : '把连续作用分成许多小段', teal),
          247
        )
      }
      const w = 202,
        x = 116
      let art =
        caption(180, 26, '从动能到内能 · 能量示意') +
        t(62, 77, '初始动能') +
        r(x, 58, w, 26, pine) +
        t(62, 140, '末态动能') +
        r(x, 121, w * 0.36, 26, teal) +
        dash(x + w * 0.36, 97, x + w * 0.36, 184, gray)
      if (done)
        art +=
          r(x + w * 0.36, 121, w * 0.16, 26, brick) +
          r(x + w * 0.52, 121, w * 0.48, 26, blue) +
          dim(x + w * 0.36, 162, x + w, 162, gray) +
          t(249, 186, '两棒总热量', gray)
      art += caption(
        180,
        219,
        done ? '红蓝棒电阻比 1 ∶ 3，热量比也为 1 ∶ 3' : '两棒串联 · 红蓝棒电阻比 1 ∶ 3',
        teal
      )
      return plate('比较两棒初末动能总和。红色棒和蓝色棒的电阻比为一比三。', art, 236)
    }
    function uneven(i, done) {
      const a = 105,
        b = 236,
        s = i + Number(done)
      let art =
        frame(a, b, 97, true) +
        label(94, 24, '0.50 T', brick) +
        label(264, 24, '1.00 T', blue) +
        (s < 3 ? label(a, 211, '0.30 kg', brick) + label(b, 211, '0.20 kg', blue) : '')
      if (s < 2) {
        art +=
          arrow(a, 44, a - 18, 44, brick, 2.7) +
          arrow(b, 44, b + 90, 44, blue, 2.7) +
          label(53, 142, '1 m/s', brick) +
          label(303, 142, '5 m/s', blue)
      }
      if (s >= 1)
        art +=
          amps(a, b, 97) +
          arrow(a + 8, 105, a + 38, 105, teal, 2.8) +
          arrow(b - 8, 105, b - 68, 105, teal, 2.8)
      if (s >= 2)
        art +=
          label(a, 44, '瞬时静止', brick) +
          arrow(b, 44, b + 36, 44, blue, 2.7) +
          label(308, 44, '2 m/s', blue)
      if (s >= 3) {
        art += r(19, 191, 322, 43, '#f2f8f6')
        if (s === 3)
          art +=
            arrow(92, 205, 218, 205, blue, 2.6) +
            arrow(92, 225, 164, 225, teal, 2.6) +
            t(58, 209, '初', gray) +
            t(58, 230, '末', gray) +
            t(286, 209, '0.70', blue) +
            t(286, 230, '0.40', teal)
        else
          art +=
            r(46, 200, 225, 22, brick) +
            r(271, 200, 40, 22, teal) +
            t(159, 216, '发热 2.25 J', white) +
            t(291, 216, '0.40', white, 13)
      }
      art += caption(
        180,
        254,
        [
          '两棒各在一侧，磁场都向下',
          '冲量大小比为 1 ∶ 2',
          '通过 0.60 C 时 · 两棒仍有速度差',
          '总动量沿向右方向的分量 · kg·m/s',
          '初动能 2.65 J，剩余动能 0.40 J',
        ][s],
        s ? teal : gray
      )
      return plate(
        '磁场以中间虚线为界。左边磁感应强度为右边的一半，两根棒在考察时间内始终各在一侧。',
        art,
        272
      )
    }
    islandMissions['P32-2'] = {
      title: '双轨熔冰闸',
      crew: 'belt',
      brief: '用两棒的感应电流为闸槽样机加热。',
      intro:
        '检修闸要先用两根滑棒做缩比测试。左棒兼作加热器，两棒要在滑开后渐渐停下，还要留够闸门升降的空间。',
      observe: lesson(
        '拉开时磁场力帮忙还是阻挡',
        '两棒垂直跨放在光滑水平导轨上，导轨和棒围成闭合回路。整个区域在竖直向下的匀强磁场中，通过俯视图观察。忽略自感。',
        signs,
        choose(
          '放开后两棒背向运动，安培力怎样作用？',
          ['左棒受力向右，右棒受力向左', '磁通量的大小正在增加，感应电流产生的磁场向上。'],
          ['两棒受力都向左', '两棒中的电流方向相反，它们在同一磁场中的安培力也相反。'],
          ['两棒各自受到向外的推力', '若帮助分开，回路磁通量增大得更快，与楞次定律不符。'],
          ['看两棒包围的面积怎样改变。', '从上方看，产生向上磁场的电流沿逆时针方向。再用左手定则。'],
          '安培力抑制两棒间距的增大。在一棒追赶另一棒的情形中，它也可能使其中一棒加速。'
        )
      ),
      operate: bench(
        '校准打开距离和发热量',
        tex`左棒质量 0.40 kg、电阻 0.20 Ω，初速向左 3 m/s。调节右棒的质量、电阻和向右初速。光滑水平导轨足够长，轨距 0.50 m，匀强磁场竖直向下，$B=0.80\ \mathrm T$。忽略导轨电阻、自感和阻力。取向右为正。`,
        {
          goal: '使两棒的极限共同速度为零，间距最终增加 3.00 m，左棒累计发热 2.10 J。图中箭头表示初始速度和电流。',
          controls: [
            control(
              '右棒质量',
              mass.map((x) => x.toFixed(2) + ' kg')
            ),
            control(
              '右棒初速',
              speed.map((x) => x + ' m/s')
            ),
            control(
              '右棒电阻',
              resistance.map((x) => x.toFixed(2) + ' Ω')
            ),
          ],
          picture: rig,
          meters: (v) => {
            const { limit, space, heater, heat } = result(v)
            return [
              ['极限速度', signed(limit) + ' m/s'],
              ['间距极限增量', rounded(space) + ' m'],
              ['左棒累计发热', rounded(heater) + ' J'],
              ['回路总热量', rounded(heat) + ' J'],
            ]
          },
          check: (v) => {
            const { limit, space, heater } = result(v)
            if (Math.abs(limit) > 1e-9)
              return limit > 0
                ? '两棒最后一起向右。右棒初动量偏大，改变电阻不能消除总动量。'
                : '两棒最后一起向左。增大右棒的初动量，让它抵消左棒的初动量。'
            if (Math.abs(space - 3) > 0.001)
              return space > 3
                ? '趋于静止时两棒已经分得太开。要通过同样多的电荷，可以试着减小回路总电阻。'
                : '间距增加不够。两棒初动量已经抵消，试着增大回路电阻。'
            if (Math.abs(heater - 2.1) > 0.001)
              return heater > 2.1
                ? '热量偏多。保持右棒初动量不变，增大质量、降低速度，看看总动能怎样变化。'
                : '热量偏少。保持右棒初动量不变，减小质量、提高速度，看看总动能怎样变化。'
            return true
          },
          hints: [
            '两棒受到的安培力大小相等、方向相反。初始动量和应为零。',
            tex`单棒动量变化量的大小是 $BLq$。又有 $q=BL\Delta s/R_{\text{总}}$，调电阻就能改变间距增量 $\Delta s$。`,
            tex`极限速度为零时，初动能和全转为热量。左棒分得的比例为 $R_{\text{左}}/R_{\text{总}}$。`,
          ],
          pass: '右棒 0.30 kg、4 m/s、0.20 Ω。总动量为零，两棒渐近静止，间距增加趋于 3.00 m。总动能 4.20 J，两棒各发热 2.10 J。',
          submit: '复核闸槽样机',
        }
      ),
      discover: lesson(
        '感应电流总会把两棒都刹停吗',
        '同一磁场中再测试两根等质量的棒。初速分别为 −3 m/s、+4 m/s。图中给出两条速度曲线。保持光滑且无其他沿轨外力。',
        traces,
        choose(
          '长时间后，哪个极限状态合理？',
          ['两棒一起向右，速度趋近 0.5 m/s', '两棒初动量和为正，同速时也有整体平动。'],
          ['两棒都停在原地', '这个结果要求系统损失全部初动量，等大反向的安培力做不到。'],
          ['左棒停下，右棒向右 1 m/s', '此时两棒仍有速度差，磁通量继续变化，安培力不会消失。'],
          ['感应电流消失要求回路面积不再变化。', '再用等质量条件，比较初末总动量。'],
          tex`两棒同速时感应电动势相互抵消。由 $m(-3)+m(4)=2mv$，得 $v=0.5\ \mathrm{m/s}$。还剩整体平动动能。`
        )
      ),
      derive: lesson(
        '分别求动量变化、电荷量和热量',
        tex`两棒始终在同一竖直匀强磁场中，导轨间距 $L$。无沿轨外力，导轨电阻、自感与辐射忽略。两棒电阻固定，间距一直增大。`,
        impulse,
        choose(
          '把两棒作为一个系统，为什么沿轨总动量守恒？',
          ['两棒安培力相互抵消，沿轨合外力为零', '同一回路中两棒电流大小相同，有效长度相同，磁场也相同。'],
          ['因为两棒的机械能守恒', '回路发热，机械能在减少，动量守恒要检查合外力。'],
          [
            '因为两棒受到的安培力必是作用力与反作用力',
            '两棒都在外加磁场中受力，若两处磁感应强度不同，大小可不相等。',
          ],
          ['分别画出每根棒中的电流。', tex`将两根棒的 $BIL$ 逐项比较。`],
          tex`沿轨合力为零，$m_1v_1+m_2v_2$ 就保持不变。相对速度减小到零时，面积变化率与感应电流也趋于零。`
        ),
        choose(
          tex`同一方向的电流逐渐减小，电荷量累计为 $q$。单棒的动量改变量大小怎样算？`,
          [tex`$BLq$`, '分小段求安培力冲量，再把各段电荷量相加。'],
          [tex`$BLq/t$`, '这个式子给出平均安培力，还要乘作用时间才是冲量。'],
          [tex`$BLIt$，其中 $I$ 取初始电流`, '电流不断变化，不能用初值乘总时间。'],
          [tex`一小段的冲量大小约为 $BLI\Delta t$。`, tex`把 $I\Delta t$ 看作这一段通过的电荷量。`],
          tex`$|\Delta p|=BLq$。又由法拉第电磁感应定律，$q=|\Delta\Phi|/R_{\text{总}}=BL\Delta s/R_{\text{总}}$，其中 $\Delta s$ 为间距增加量。`
        ),
        choose(
          '两棒电阻比为 1∶3，怎样求左棒发热量？',
          [
            '用两棒总动能的减少量乘四分之一',
            '总动能的减少量转化为焦耳热。同一电流流过两棒，热量按电阻比分。',
          ],
          ['把左棒动能减少量全部给它自己', '安培力能让某一棒加速，但这根棒仍会发热。应先求回路的总热量。'],
          ['用初始总动能乘四分之一', '若有整体平动，须先扣除尚存的总动能。'],
          ['先给两棒和回路整体写能量关系。', tex`同一小段内，焦耳热 $I^2R\Delta t$ 的哪个因子不同？`],
          tex`两棒总热量 $Q=E_{k\text{初}}-E_{k\text{末}}$。对于串联的定值电阻，任一时段都有 $Q_1:Q_2=R_1:R_2$。`
        )
      ),
      guide: lesson(
        '一条分界线改变了动量条件',
        tex`光滑水平导轨间距 1.0 m，左棒质量 0.30 kg、初速向左 1 m/s，右棒质量 0.20 kg、初速向右 5 m/s。两棒在考察期间分别位于竖直向下的 0.50 T 和 1.00 T 匀强磁场内。电流未反向，累计通过 0.60 C。忽略导轨电阻、自感和阻力。`,
        uneven,
        choose(
          '两棒的安培力冲量之比和方向怎样？',
          ['左棒向右、右棒向左，大小比 1∶2', '电流相同，左棒磁感应强度只有右棒的一半。'],
          ['等大反向', '两处磁场不同，不能把两棒受力当成相互作用的一对力。'],
          ['都向左，大小比 1∶2', '左棒和右棒中的电流方向相反，磁场方向相同。'],
          ['回路面积向两侧扩大，两部分向下的磁通量都在增加。', tex`比较 $B_1Lq$ 和 $B_2Lq$。`],
          tex`初始时向下磁通量增大，俯视电流逆时针。向右为正，左棒冲量 $+0.30\ \mathrm{N\cdot s}$，右棒冲量 $-0.60\ \mathrm{N\cdot s}$。`
        ),
        fill(
          '累计通过 0.60 C 时，右棒向右的速度是多少？',
          2,
          'm/s',
          '右棒的冲量向左，先用初动量减去冲量大小，再除以质量。',
          ['分别给两棒列动量定理。', tex`右棒满足 $0.20v-0.20\times5=-0.60$。`],
          tex`右棒动量减为 $0.40\ \mathrm{kg\cdot m/s}$，速度为 2 m/s。左棒初动量恰好被抵消，此刻暂时静止。`
        ),
        choose(
          '此阶段两棒的总动量发生了什么变化？',
          ['向右的总动量减少 0.30 kg·m/s', '两棒的安培力冲量相加仍有向左的分量。'],
          ['保持不变', '磁场强弱不同，沿轨合外力并不为零。'],
          ['向右的总动量减少 0.90 kg·m/s', '冲量是矢量，方向相反的两个冲量不能按大小相加。'],
          ['取向右为正，给两根棒各自的冲量加上符号。', '将初末总动量相减也能核对。'],
          tex`$\Delta p=0.30-0.60=-0.30\ \mathrm{kg\cdot m/s}$。双棒系统的动量不守恒，仍可用系统能量关系求发热。`
        ),
        fill(
          '截至这一时刻，两棒共发热多少焦耳？',
          2.25,
          'J',
          '把两根棒初动能相加，再减去右棒剩余的动能。',
          ['先核对左棒此刻的速度。', '动能只与速度的平方有关，左棒初速度为负仍有正动能。'],
          tex`初动能为 $0.30\times1^2/2+0.20\times5^2/2=2.65\ \mathrm J$，末动能为 $0.20\times2^2/2=0.40\ \mathrm J$，相差 $2.25\ \mathrm J$。`,
          2
        )
      ),
    }
  }

  {
    // P33 · Finite voltmeter resistance. In the operation the ammeter
    // sees only the load. In the transfer task it sees the combined current.
    const emfs = [5, 6, 7.5],
      inside = [20, 30, 25],
      protection = [50, 75, 100],
      rv = 150
    function readings([a, b, c]) {
      const E = emfs[a],
        r = inside[b],
        Ro = protection[c],
        ratio = 1 + r / rv
      const intercept = E / ratio,
        loss = r / ratio
      const sample = (R) => {
        const I = intercept / (R + Ro + loss),
          U = intercept - loss * I
        return { I, U }
      }
      const max = sample(0).I
      return { E, r, Ro, intercept, loss, max, sample }
    }
    function calibration(v, done) {
      const { E, r: R, Ro, intercept, loss, max, sample } = readings(v)
      const X = (i) => 57 + i * 2600,
        Y = (u) => 212 - 25 * u
      let art = axis(57, 212, 339, 19, '', '') + t(92, 18, 'U / V', gray) + t(316, 253, 'I / mA', gray)
      for (let j = 1; j <= 7; j++) {
        art += dash(57, Y(j), 317, Y(j), light, 1.2, '3 5') + t(34, Y(j) + 5, String(j), gray, 13)
      }
      for (let j = 0; j <= 4; j++) {
        const x = X(j * 0.025)
        art += l(x, 210, x, 218, gray, 1.5) + t(x, 236, 25 * j, ink, 13)
      }
      art +=
        dash(X(0.05), Y(7), X(0.05), 212, brick, 1.8) +
        label(X(0.05) + 38, 54, '量程', brick) +
        l(X(0), Y(intercept), X(max), Y(sample(0).U), blue, 2.7) +
        dot(X(0), Y(intercept), 4, blue)
      for (const R of [150, 80, 40, 15, 0]) {
        const { I, U } = sample(R)
        art += o(X(I), Y(U), R ? 3.5 : 6, R ? blue : ivory, blue, 2.3)
      }
      art +=
        dash(X(0), Y(5), X(0.05), Y(3.75), rust, 2.5, '6 3') +
        label(94, 163, '蓝线 · 模拟', blue) +
        label(94, 188, '橙线 · 档案', rust) +
        label(261, 190, '空心点 R = 0', blue)
      if (done) art += tick(260, 126)
      return plate(
        `电动势 ${E} V，内阻 ${R} Ω，保护电阻 ${Ro} Ω。模拟的最大电流为 ${rounded(1000 * max)} mA。`,
        art,
        272
      )
    }
    function circuit(full = false, paths = 0, open = false) {
      const h = 205
      let art =
        branch('M38 44H322V205H38Z M38 122H322') +
        dcSource(full ? 83 : 132, 44) +
        resistor(full ? 152 : 231, 44, 'r', 42) +
        meter(180, 122, 'V', blue) +
        resistor(full ? 180 : 255, h, 'R', 56, false, teal) +
        node(38, 122) +
        node(322, 122)
      if (full)
        art +=
          meter(220, 44, 'A', teal) +
          resistor(281, 44, 'R₀', 45) +
          t(83, 21, 'E') +
          t(178, 166, '负载两端电压 U', blue)
      else
        art +=
          meter(112, h, 'A', teal) +
          resistor(181, h, 'R₀', 48) +
          t(132, 20, 'E') +
          t(181, 166, '电压表内阻 Rᵥ', blue)
      if (open)
        art +=
          r(56, h - 7, 30, 14, '#f2f8f6') +
          connector(56, h) +
          connector(86, h) +
          l(56, h - 3, 81, h - 18, ink, 2.1)
      if (paths) {
        art +=
          arrow(38, 66, 38, 104, brick, 2.8) +
          label(75, 89, full ? 'I' : 'I总', brick) +
          arrow(60, 122, 114, 122, blue, 2.7) +
          label(87, 111, 'Iᵥ', blue)
        if (!open) art += arrow(38, 145, 38, 190, teal, 2.7) + label(71, 173, full ? 'I负载' : 'I', teal)
      }
      return art
    }
    function branches(_, done) {
      const art =
        circuit(false, done) +
        caption(
          180,
          251,
          done ? 'A 表只测下支路 · V 表也分流' : 'A 为理想表 · V 的内阻有限',
          done ? teal : gray
        )
      return plate(
        '电源与内阻串联后接在两个并联支路上。中间一支是有限内阻的电压表，下方一支为电流表和两只串联电阻。',
        art,
        270
      )
    }
    function cut(_, done) {
      const art =
        circuit(false, done, true) +
        caption(
          180,
          251,
          done ? '主回路仍有电流 · 路端电压小于 E' : '只断开电流表所在的支路',
          done ? teal : gray
        )
      return plate('电压表仍接在电池两端，电流表所在支路断开，表示读数 I 为零时的状态。', art, 269)
    }
    function slope(i, done) {
      if (!i)
        return plate(
          '电池向两条并联支路供电。',
          circuit(false, true) +
            caption(180, 250, done ? '流过内阻的电流为 I + U / Rᵥ' : '用两条支路的电流表示主路电流', teal),
          267
        )
      if (i === 1) {
        let art =
          caption(180, 27, '电动势分为路端电压与内电压') +
          r(38, 59, 161, 37, teal) +
          r(199, 59, 124, 37, honey) +
          t(116, 83, 'U', white, 16) +
          t(260, 83, 'r ( I + U/Rᵥ )', ink) +
          brace(38, 105, 323, 'E', gray) +
          t(179, 159, 'E = U + r I + r U / Rᵥ', ink, 16)
        if (done) art += label(179, 205, '( 1 + r / Rᵥ ) U = E − r I', teal, 16)
        return plate('电动势等于路端电压和内电阻分压之和。各段宽度仅作示意。', art, 227)
      }
      const x = 58,
        y = 184
      let art =
        axis(x, y, 329, 19, '', '') +
        label(94, 24, 'U / V', gray) +
        label(315, 208, 'I / A', gray) +
        l(x, 53, 304, 139, blue, 2.7) +
        dot(x, 53, 4, blue) +
        t(30, 58, 'b', blue, 16) +
        p('M58 53H304V139', gray, 1.7, 'none', '4 4') +
        t(179, 45, 'ΔI', gray) +
        t(324, 99, '|ΔU|', gray) +
        label(210, 141, 'k < 0', blue)
      art += caption(180, 231, done ? 'b / |k| = E / r' : '两项含有同一个分母', teal)
      return plate('路端电压 U 对负载电流 I 的直线，纵截距为 b，斜率为负。图中电流单位为安。', art, 250)
    }
    function transfer(i, done) {
      if (!i || i === 3) {
        let art = circuit(true, done || i === 3)
        if (i === 3) art += label(256, 145, '4.2 V', blue) + label(248, 184, done ? '0.25 A' : '?', teal)
        return plate(
          'A 接在分支点之前，V 与负载 R 并联，保护电阻在主路。',
          art +
            caption(
              180,
              250,
              i === 3
                ? done
                  ? 'R = 16.8 Ω'
                  : 'V 表内阻 84 Ω'
                : done
                  ? 'I 是主路总电流'
                  : 'A 表内阻 0.50 Ω，保护电阻 4.0 Ω',
              teal
            ),
          268
        )
      }
      const X = (I) => 55 + 780 * I,
        Y = (U) => 208 - 25 * U
      let art =
        axis(55, 208, 335, 23, '', '') +
        t(97, 22, 'U / V', gray) +
        t(307, 252, 'I / A', gray) +
        l(X(0.07), Y(5.58), X(0.33), Y(4.02), blue, 2.6)
      for (const [I, U] of [
        [0.1, 5.4],
        [0.3, 4.2],
      ]) {
        const x = X(I),
          y = Y(U)
        art +=
          dash(55, y, x, y, gray) +
          dash(x, y, x, 208, gray) +
          dot(x, y, 4.5, blue) +
          t(31, y + 5, String(U), blue) +
          t(x, 230, I.toFixed(2), blue)
      }
      if (i === 1 && done)
        art +=
          p('M133 73H289V103', teal, 1.8) + label(210, 60, '0.20 A', teal) + label(320, 93, '1.2 V', teal)
      if (i === 2) art += caption(213, 154, 'r + R₀ + Rₐ = 6.0 Ω', teal)
      if (i === 2 && done)
        art +=
          l(X(0), Y(6), X(0.07), Y(5.58), rust, 2.7) +
          label(143, 44, 'E = 6.0 V', rust) +
          label(180, 188, 'r = 1.5 Ω', teal)
      return plate('拟合线上的两点为 0.10 A 时 5.4 V，0.30 A 时 4.2 V。', art, 269)
    }

    islandMissions['P33-2'] = {
      title: '电源档案柜',
      crew: 'cell',
      brief: '给测量箱配回电源，并选出最小的安全保护电阻。',
      intro:
        '备用测量箱的电源标签褪色了。检修员只留下一张路端电压图和一块会分流的电压表，要靠它们复原电源参数。',
      observe: lesson(
        '电流表读到的是哪一段电流',
        tex`电压表直接接在电池两端，内阻 $R_v$ 有限。理想电流表与保护电阻 $R_0$、电阻箱 $R$ 串联在另一支路。电压表读数 $U>0$，电流表读数 $I>0$。`,
        branches,
        choose(
          '流过电池内阻的电流大小是多少？',
          [tex`$I+U/R_v$`, '电流表只测下方支路。电压表也从电池取电，两支路的电流要相加。'],
          [tex`$I$`, '电压表内阻有限，不能视为断路。'],
          [tex`$I-U/R_v$`, '图中的电流表位于分支之后。只有已知主路电流、求另一条支路时才作减法。'],
          ['沿正极出来的导线找到第一个分支点。', '电压表支路相当于一只电阻，用它的读数和内阻算电流。'],
          '画清电表位置再列闭合电路方程，尤其要看电流表在分支点之前还是之后。'
        )
      ),
      operate: bench(
        '让模拟直线和档案重合',
        tex`仍用观察图中的电路。电压表内阻 150 Ω，电流表量程 50 mA。横轴为负载支路电流，纵轴为路端电压。档案橙线在 0 和 50 mA 处分别是 5.00 V 和 3.75 V。电阻箱可调至零，所有试验均为模拟。`,
        {
          goal: '调整电源参数，让蓝线与档案线在共有区间重合。再选出不使电流表超量程的最小可选保护电阻。空心点表示最大电流。',
          controls: [
            control(
              '电动势',
              emfs.map((v) => v + ' V')
            ),
            control(
              '电池内阻',
              inside.map((v) => v + ' Ω'),
              2
            ),
            control(
              '保护电阻',
              protection.map((v) => v + ' Ω')
            ),
          ],
          picture: calibration,
          meters: (v) => {
            const { intercept, loss, max } = readings(v)
            return [
              ['纵截距', rounded(intercept, 3) + ' V'],
              ['每 10 mA 电压降', rounded(loss * 0.01, 3) + ' V'],
              ['最大电流', rounded(max * 1000, 2) + ' mA'],
            ]
          },
          check: (v) => {
            const { intercept, loss, max } = readings(v)
            if (Math.abs(loss - 25) > 1e-7)
              return loss > 25
                ? '蓝线比橙线陡。先减小内阻，只比较相同电流变化量对应的电压降。'
                : '蓝线比橙线平。试着增大内阻，比较每增加 10 mA 时路端电压下降多少。'
            if (Math.abs(intercept - 5) > 1e-7)
              return intercept > 5
                ? '斜率已经相同，蓝线整体偏高。保持内阻不动，适当降低电动势。'
                : '两线已经平行。电压表分流让纵截距小于电动势，试着增大电动势。'
            if (max > 0.05 + 1e-9) return '电源吻合，但空心点越过量程。增大保护电阻来限制最大电流。'
            if (v[2] === 2) return '读数安全，仍有更小的可用挡位。看空心点能否恰好落到量程线上。'
            return true
          },
          hints: [
            '先看两线斜率。调节电池内阻，直到每增大 10 mA，电压下降 0.25 V。',
            '电压表还在分流。要让负载电流为零时读数为 5.00 V，电源电动势需要更大。',
            tex`当电流恰为 50 mA 时，档案电压为 3.75 V。若电阻箱为零，下支路只剩保护电阻，满足 $R_0=U/I$。`,
          ],
          pass: '电动势 6 V，内阻 30 Ω，纵截距却为 5 V。保护电阻至少 75 Ω，电阻箱调至零时，支路电流恰好 50 mA。',
          submit: '核验电源',
        }
      ),
      discover: lesson(
        '纵截距一定等于电动势吗',
        '电池有内阻。只断开电流表所在支路，电压表仍接在电池两端。图线的横坐标为电流表读数。',
        cut,
        choose(
          '这时图线上的点位于纵轴，电压表读数与电动势相比如何？',
          ['小于电动势', '电压表支路仍有电流，电池内阻上仍有电压降。'],
          ['恰等于电动势', '负载电流为零，电池总电流却不为零。'],
          ['读数必为零', '断开的开关仅在下方支路，电压表仍与电池形成闭合回路。'],
          ['从电池正极出发，寻找仍然闭合的路径。', tex`图线上的 $I=0$ 是否意味着 $U/R_v=0$？`],
          tex`纵截距为 $E R_v/(R_v+r)$。若用它直接充当电动势，会把电动势估小。`
        )
      ),
      derive: lesson(
        '直线的斜率和截距为什么一起改变',
        tex`横轴用安作电流单位，纵轴用伏作电压单位。图线写成 $U=b+kI$。电压表内阻为 $R_v$，电池电动势为 $E$、内阻为 $r$。`,
        slope,
        choose(
          '把两支路的电流还原后，闭合电路方程是哪一个？',
          [tex`$E=U+r(I+U/R_v)$`, '路端电压与内电压相加才是电动势。'],
          [tex`$E=U+rI$`, '漏掉电压表支路给内阻带来的电压降。'],
          [tex`$E=U+r(I-U/R_v)$`, '负载电流已由电流表单独测出，总电流还要加上电压表电流。'],
          ['给电池内阻单独标出电流。', tex`内电压等于内阻乘流过它的总电流。`],
          'U 是两支路的共同电压。固定串联在负载支路的保护电阻影响能取到哪些数据点，并不改变这个方程。'
        ),
        choose(
          tex`把含 $U$ 的项移到一边，若 $D=1+r/R_v$，整理后的直线是什么？`,
          [tex`$U=E/D-(r/D)I$`, '左边合并后系数是 D，右边的两项都要除以 D。'],
          [tex`$U=E-(r/D)I$`, '只改了斜率。除以 D 时，常数项也要一起除。'],
          [tex`$U=ED-rDI$`, '左侧是 D 乘 U，求 U 要除以 D。'],
          [tex`先得到 $U+rU/R_v=E-rI$。`, '从左边提取 U，再把右边整个式子除以它的系数。'],
          tex`纵截距 $b=E/D$，斜率 $k=-r/D$。因此直接按理想电表读出的电动势和内阻均偏小。`
        ),
        choose(
          '哪一个组合能把这个共同的分母消掉？',
          [tex`$b/|k|=E/r$`, '两项相除时 D 约去，结果有电流单位。'],
          [tex`$b|k|=Er$`, '相乘会留下分母的平方。'],
          [tex`$b/|k|=r/E$`, '纵截距单位为伏，斜率绝对值单位为欧，相除后应为安。'],
          ['先单独写出纵截距与斜率绝对值。', '比较两个量的比值有没有改变。'],
          tex`$b/|k|$ 对应直线向右延伸至 $U=0$ 时的横坐标。它是模型外推值。实际实验保留保护电阻，不能为读截距而短接电源。`
        )
      ),
      guide: lesson(
        '把电流表移到分支点之前',
        tex`换接电路。电流表内阻 $0.50\ \Omega$，保护电阻 $4.0\ \Omega$，它们都在主路。电压表内阻 $84\ \Omega$，与负载 $R$ 并联。$U$ 对 $I$ 的拟合线上有两点 $(0.10,5.4)$、$(0.30,4.2)$，单位为 A、V。`,
        transfer,
        choose(
          '这次从电池到并联负载，哪些电阻都通过了读数 I 对应的电流？',
          ['电池内阻、电流表内阻和保护电阻', '分支之前，三者流过同一电流。'],
          ['只有负载 R 和保护电阻', '负载电流比主路电流小，电压表会分流。'],
          ['只有电池内阻和电流表内阻', '保护电阻也在分支点之前，要把它的压降计入。'],
          ['沿电流表的导线走到第一个分支点。', '在分支之前逐一标出与电池串联的电阻。'],
          tex`图线满足 $U=E-I(r+R_a+R_0)$。有限内阻的电压表影响具体数据点，但主路电流已经包含它的电流。`
        ),
        fill(
          '图线斜率的绝对值为多少欧？',
          6,
          'Ω',
          '取纵向电压的变化量，除以横向电流的变化量，电流单位为安。',
          ['用拟合线上相距较远的两点，两次减法按同一顺序。', tex`$|k|=|(4.2-5.4)/(0.30-0.10)|$。`],
          tex`电流增加 0.20 A，电压下降 1.2 V，故 $|k|=6.0\ \Omega$。这个量包括主路上的三部分电阻。`
        ),
        fill(
          '电池本身的内阻是多少欧？',
          1.5,
          'Ω',
          '斜率绝对值里含有电流表内阻和保护电阻，都要扣除。',
          ['回读电流表和保护电阻所在位置。', tex`$r=|k|-R_a-R_0$。`],
          tex`$r=6.0-0.50-4.0=1.5\ \Omega$。由任意一点还可得 $E=5.4+0.10\times6.0=6.0\ \mathrm V$。`,
          2
        ),
        fill(
          '取实际读数 0.30 A、4.2 V，负载 R 为多少欧？',
          16.8,
          'Ω',
          '不能直接用 U/I 求单独的负载。先扣掉电压表电流。',
          ['两支路各自电压都是 4.2 V。', tex`通过负载的电流是 $0.30-4.2/84$ 安。`],
          tex`电压表电流为 0.050 A，负载电流为 0.25 A，因此 $R=4.2/0.25=16.8\ \Omega$。若直接算 $U/I$，得到的是并联等效电阻。`,
          2
        )
      ),
    }
  }
})()
