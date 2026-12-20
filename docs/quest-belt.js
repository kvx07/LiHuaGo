'use strict'
;(() => {
  const {
    ink,
    gray,
    line,
    teal,
    brick,
    white,
    blue,
    pine,
    rep,
    crisp,
    g,
    p,
    f,
    r,
    t,
    label,
    l,
    dash,
    arrow,
    dot,
    o,
    dim,
  } = islandInk
  const fmt = (n) => String(+n.toFixed(2)).replace('-', '−')
  const svg = (title, body, h, w = 360) =>
    `<svg xmlns="http://www.w3.org/2000/svg" data-pxf="1" data-ink="scene" role="img" aria-label="${esc(title)}" viewBox="0 0 ${w} ${h}"><title>${esc(title)}</title>${body}</svg>`
  const plate = (title, body, h = 188) => `<div class="q-belt q-belt-plate">${svg(title, body, h)}</div>`

  // Along a fixed horizontal belt, with A the origin and right positive.
  // Model the first boundary the box actually hits. In particular a formal
  // solution x(tc) inside [0,L] may lie AFTER the box has already left at B.
  function crossing(v0, u, L = 6, mu = 0.2) {
    const a = Math.sign(u - v0) * mu * 10
    const tc = a ? (u - v0) / a : 0
    const xc = ((v0 + u) * tc) / 2
    const turn = u < 0 && v0 * v0 < -2 * a * L ? -v0 / a : null
    const edge = turn === null ? L : 0
    const first = u > 0 ? xc > L : turn === null || xc < 0
    const end = first
      ? edge === 0
        ? (-2 * v0) / a
        : (2 * L) / (v0 + Math.sqrt(v0 * v0 + 2 * a * L))
      : tc + (edge - xc) / u
    function sample(time) {
      const t = Math.min(end, Math.max(0, time))
      const s = Math.min(t, tc)
      const v = v0 + a * s
      const x = ((v0 + v) * s) / 2 + (t - s) * u
      // Relative velocity has one sign all the way to common speed.
      return { t, v, x, travel: u * t, slip: Math.abs(x - u * t), sliding: t < tc }
    }
    return { v0, u, L, a, tc, xc, turn, end, edge, first, sample }
  }
  const rig = (back, motor) => (back ? crossing(4, -motor) : crossing(1, motor))

  const observe = {
    title: '白尖和黄标，谁会跑在前面',
    lead: String.raw`木箱以 $1\ \mathrm{m/s}$ 向右滑上水平带，带面向右匀速运动，速度为 $3\ \mathrm{m/s}$。刚接触时，箱底的白色尖角正对着带上的黄标。`,
    figure: (i, done) => look(done),
    steps: [
      {
        prompt: '想象自己坐在黄标上。刚接触时，你看见木箱往哪边滑？',
        options: ['向左滑', '向右滑', '与黄标一起走'],
        feedback: [
          '黄标向右跑得更快。白尖落到它左边了。',
          '站在码头上确实看见箱子向右。现在你也在向右走，而且比箱子快。',
          '箱子和黄标只是起点重合。它们起初的速度一样吗？',
        ],
        hints: [
          '盯住带上的黄标。很短的一段时间里，谁向右走得更远？',
          '站在黄标上看，箱相对带的速度等于箱对地的速度减去带对地的速度。',
          String.raw`取向右为正，$v_{\text{箱对带}}=(1-3)\ \mathrm{m/s}$。先看结果的正负。`,
        ],
        why: String.raw`看半秒后的记录，黄标已领先。向右为正，箱相对带的初速度为 $-2\ \mathrm{m/s}$。滑动摩擦力阻碍接触面的相对滑动，所以带给箱子向右的力，能让箱子加速。`,
      },
    ],
  }
  const operate = {
    title: '给货站校准带速',
    lead: '速度的大小和方向都相同，才叫共速。选好带速后再放箱，每次试送中带速保持不变。',
    mount,
  }
  const discover = {
    title: '带跑得更快，箱子就更快吗',
    lead: String.raw`查看同一只箱子的试送记录。水平带长 $6\ \mathrm{m}$，箱子从 A 端以 $1\ \mathrm{m/s}$ 向右滑入。三次只改变向右的带速。`,
    figure: (i, done) => (i ? limitPlot(done) : marks(done)),
    steps: [
      {
        prompt: String.raw`带速为 $3\ \mathrm{m/s}$。第 $1\ \mathrm{s}$ 末，要判断箱子是否到达 B，应拿哪个量和带长比？`,
        options: [
          String.raw`箱子对地走的 $2\ \mathrm{m}$`,
          String.raw`黄标对地走的 $3\ \mathrm{m}$`,
          String.raw`箱子与黄标相距的 $1\ \mathrm{m}$`,
        ],
        feedback: [
          'B 固定在码头上。站在地面看箱子，才能判断它离 B 还有多远。',
          '黄标到了哪里，只能告诉你这段时间带面走了多远。',
          '这是这段时间的相对滑动路程。设想箱子已经跟带同速，间距不再变，箱子却仍在靠近出口。',
        ],
        hints: [
          '先分清谁在动。B 会跟着黄标一起跑吗？',
          '用同一个参照物确定箱子和 B 的位置。',
          '以地面上的 A 为原点，B 的坐标是带长，箱子的坐标看白尖的投影。',
        ],
        why: String.raw`箱子离 B 还差 $(6-2)\,\mathrm{m}=4\,\mathrm{m}$。这次箱子相对带只向一个方向滑，滑动路程等于两者对地位移之差的绝对值。求这段时间的摩擦热，就用这个 $1\,\mathrm{m}$。`,
      },
      {
        prompt: String.raw`带速 $5\ \mathrm{m/s}$ 时，箱子在 B 恰好共速。改为 $7\ \mathrm{m/s}$，箱子到 B 时的速率是多少？`,
        options: [
          String.raw`仍为 $5\ \mathrm{m/s}$`,
          String.raw`增至 $7\ \mathrm{m/s}$`,
          String.raw`大于 $5$，小于 $7\ \mathrm{m/s}$`,
        ],
        feedback: [
          '两次在到 B 之前都没有停止滑动，箱子的加速度和位移相同。',
          '带速是箱子要追上的速度。出口固定，留给箱子加速的距离有限。',
          '想让箱子在同样长的带上加速到更大的末速，需要更大的加速度。调高带速改变了哪一个力？',
        ],
        hints: [
          '两次试送的第一秒，箱速图线的斜率一样。升高带速时，压力变了吗？',
          String.raw`相对滑动时，滑动摩擦力的大小是 $\mu N$，与速度差的大小无关。`,
          String.raw`在 $5\ \mathrm{m/s}$ 那次到 B 之前，箱速始终小于两种带速。比较两次的加速度和起点。`,
        ],
        why: String.raw`两次滑动摩擦力相同，箱子沿同一条速度图线运动，相同时间走到 B。区别在于后一趟到 B 仍落后带面 $2\ \mathrm{m/s}$，这段带上没有共速点。`,
      },
    ],
  }
  const derive = {
    title: '从受力算出共速位置',
    lead: String.raw`换用长 $10\ \mathrm m$、向右匀速 $4\ \mathrm{m/s}$ 的水平带。$2\ \mathrm{kg}$ 木箱从左端以 $2\ \mathrm{m/s}$ 向右滑入，只受重力和带的接触力，动摩擦因数 $\mu=0.10$，$g=10\ \mathrm{m/s^2}$。`,
    figure: (i, done) => [forces, area, branches, slope][i](done),
    steps: [
      {
        prompt: '刚滑上时，箱子加速度的方向和大小是什么？',
        options: [
          String.raw`向右，$1\ \mathrm{m/s^2}$`,
          String.raw`向左，$1\ \mathrm{m/s^2}$`,
          String.raw`向右，$2\ \mathrm{m/s^2}$`,
        ],
        feedback: [
          '箱子比带慢，向右的滑动摩擦力使它加速。',
          '箱子对地向右，对带却向左滑。摩擦力阻碍的是后一种运动。',
          String.raw`$2\ \mathrm N$ 是摩擦力的大小。由牛顿第二定律，合力还要除以质量才得到加速度。`,
        ],
        hints: [
          '只画箱子。竖直方向没有加速度，支持力多大？',
          String.raw`$N=mg$，滑动摩擦力大小 $f=\mu N$。箱子正相对带往哪边滑？`,
          String.raw`水平方向只有摩擦力。用 $|a|=f/m$，再看它指向哪边。`,
        ],
        why: String.raw`取向右为正。竖直方向 $N=mg=20\,\mathrm N$，水平方向 $ma=\mu mg$，两边约去质量得 $a=\mu g=1\,\mathrm{m/s^2}$。如果箱子比带快，摩擦力和加速度都反向。`,
      },
      {
        prompt: '先假设带足够长。箱子从滑上到第一次共速，对地移动了多少米？',
        answer: 6,
        unit: 'm',
        feedback: '看箱速图线与时间轴围成的面积。带速乘时间会把箱子没赶上的那一块也算进去。',
        hints: [
          '先找到箱速线与带速线的交点。交点的横坐标告诉你加速了多久。',
          String.raw`记带速为 $u$。由 $u=v_0+at$ 得 $t_*=(u-v_0)/a$。`,
          String.raw`匀变速阶段的平均速度是 $\dfrac{v_0+u}{2}$，把它乘上 $t_*$。`,
        ],
        why: String.raw`箱速从 $2$ 增到 $4\ \mathrm{m/s}$，用时 $2\ \mathrm s$。梯形面积给出 $x_*=3\times2\,\mathrm m=6\,\mathrm m$。一般地，把 $t_*=(u-v_0)/a$ 代入 $x_*=\dfrac{v_0+u}{2}t_*$，可得 $u^2-v_0^2=2ax_*$。`,
      },
      {
        prompt: String.raw`箱子在 $6\ \mathrm m$ 处与带共速。余下 $4\ \mathrm m$ 怎么走？`,
        options: ['摩擦力为零，随带匀速', '摩擦力仍向右，继续加速', '摩擦力改向左，逐渐减速'],
        feedback: [
          '假设箱子随带匀速，所需水平合力正好为零。',
          '共速后接触面之间已经没有相对滑动，原来的滑动摩擦力不能沿用。',
          '两者此刻同速，带又没有减速。什么力会让箱子有向前滑的趋势？',
        ],
        hints: [
          '带速恒定，如果箱子跟着带走，它的加速度是多少？',
          '共速后要重新画受力图。重力和支持力有没有水平分量？',
          String.raw`先假设随带运动，求出所需静摩擦力 $f_{\text{需}}=ma_{\text{带}}$。`,
        ],
        why: String.raw`匀速只需要零合力，静摩擦力可以为零。余程用时 $\dfrac{4\,\mathrm m}{4\,\mathrm{m/s}}=1\,\mathrm s$，总计 $3\,\mathrm s$。若带长恰为 $6\,\mathrm m$ 就没有匀速段。更短则把实际带长代进匀变速公式求末速。`,
      },
      {
        prompt: '换成匀速上行的斜带，箱子放上时已与带同速。只受重力和带的接触力，能否随带走取决于什么？',
        options: [
          String.raw`最大静摩擦力能否达到 $mg\sin\theta$`,
          '只要共速，之后就不再需要摩擦力',
          String.raw`滑动摩擦力是否恰好等于 $mg\sin\theta$`,
        ],
        feedback: [
          '上行速度恒定时，静摩擦力需要沿带向上平衡重力的下滑分力。',
          '水平带上重力没有沿带分量。把带倾斜后，重力在沿带方向也有分量了。',
          '若能保持共速，接触面之间就没有相对滑动。此时要检查静摩擦力能不能满足需要。',
        ],
        hints: [
          '先假设箱子能跟带匀速上行，沿带合力应为多少？',
          String.raw`重力沿带向下的分量为 $mg\sin\theta$，哪一个力能平衡它？`,
          '所需静摩擦力的大小由运动状态确定，比较它和静摩擦力的上限。',
        ],
        why: String.raw`若 $f_{\mathrm{s,max}}\ge mg\sin\theta$，可随带匀速，实际静摩擦力为 $mg\sin\theta$。若上限不够，箱子会相对带向下滑。共速只是检查下一段受力的时刻。`,
      },
    ],
  }
  const guide = {
    title: '倒行的皮带能把箱子送回来吗',
    lead: String.raw`水平带 AB 长 $10\,\mathrm m$，上表面向左匀速 $2\,\mathrm{m/s}$。箱子从 A 向右以 $6\,\mathrm{m/s}$ 冲入，视为质点，只受重力和带的接触力，动摩擦因数 $\mu=0.20$，$g=10\,\mathrm{m/s^2}$。`,
    figure: (i, done) => [opposed, rest, returnPlot, shortBelt][i](done),
    steps: [
      {
        prompt: '下面哪个判断足以说明，箱子会在到达 B 之前折返？',
        options: [
          String.raw`从冲入到速度为零，箱子只走了 $9\,\mathrm m$`,
          String.raw`假设带足够长，共速时箱子离 A 只有 $8\,\mathrm m$`,
          '带面一直向左，箱子一定能退回来',
        ],
        feedback: [
          '向右走得最远时，箱子对地速度正好为零。此时它还在带上。',
          '这是可能的共速位置。箱子也许早已越过这个位置，在更右边冲出了带端。',
          '摩擦力向左可以减速，还得有足够长的带面才能让它停下来。',
        ],
        hints: [
          '想找最靠右的位置。箱子在哪个瞬间不再向右走？',
          String.raw`用地面作参照，向右为正。相对滑动时 $a=-\mu g$。`,
          String.raw`先用 $0-v_0^2=2ax_{\text{停}}$，再比较 $x_{\text{停}}$ 和 AB 的长度。`,
        ],
        why: String.raw`$a=-2\,\mathrm{m/s^2}$，经过 $3\,\mathrm s$ 箱速降为零，最远位置 $x_{\text{停}}=9\,\mathrm m$。它还差 $1\,\mathrm m$ 才到 B，可以继续分析回程。`,
      },
      {
        prompt: '箱子对地速度刚降到零的瞬间，带对箱子的摩擦力怎样？',
        options: ['仍向左', '瞬间为零', '立即改向右'],
        feedback: [
          '箱子对地静止的一瞬，带面仍在向左运动。',
          '要判断是否还有滑动，应比较箱子的速度和带面的速度。',
          '反向的是箱子对地的速度。箱子相对带面的速度也反向了吗？',
        ],
        hints: [
          '想象箱底刚停下，带上的黄标正在往哪边跑？',
          '用箱对地速度减去带对地速度，两个速度都要带符号。',
          String.raw`$v_{\text{箱对带}}=[0-(-2)]\,\mathrm{m/s}$。摩擦力阻碍相对滑动。`,
        ],
        why: String.raw`箱子仍相对带向右滑。它从向右减速到向左加速，摩擦力始终向左，直到共速。因此可以用同一个 $a=-2\,\mathrm{m/s^2}$ 跨过折返点。`,
      },
      {
        prompt: '从箱子在 A 端滑上带到它回到 A 端，共用多少秒？',
        answer: 8,
        unit: 's',
        feedback: '把每一段的起止速度和位置标出来。特别检查共速时箱子离 A 还有多远。',
        hints: [
          '折返点和共速点是两个位置。先求共速时刻，再算匀速回程。',
          String.raw`从滑上算起，共速前 $v=6-2t$，$x=6t-t^2$。各量用国际单位制。`,
          String.raw`令 $v=-2\,\mathrm{m/s}$，算出共速时刻和位置。剩下的距离除以带速大小，别漏掉前面已经用去的时间。`,
        ],
        why: String.raw`第 $4\,\mathrm s$ 末共速，此时 $x=6\times4-4^2=8$，单位为米。之后匀速返回还要 $8/2=4$ 秒，共用 $8\,\mathrm s$。时间轴上方的面积是去程位移。下方的面积取负，恰好抵消它。`,
      },
      {
        prompt: String.raw`检修把带长缩到 $8.5\,\mathrm m$，其余条件不变。现在箱子离带时的速率是多少？保留两位小数。`,
        answer: 1.41,
        unit: 'm/s',
        decimals: 2,
        feedback: '先判定从哪一端离开。位移公式如果有两个时间根，想想箱子在第二个时刻还在不在带上。',
        hints: [
          '重新比较新带长和原来向右能走的最远距离。',
          '若先到 B 就从 B 离开，之前始终受向左的滑动摩擦力。',
          String.raw`在最后接触的位置用 $v^2-v_0^2=2aL$，先看速度平方的单位。`,
        ],
        why: String.raw`$8.5<9$，箱子先从 B 冲出。$v=\sqrt{6^2-4\times8.5}\,\mathrm{m/s}\approx1.41\,\mathrm{m/s}$。若解位移方程，两根中只取较早的。较晚那根要求箱子越过 B 后仍被带拉回来。`,
      },
    ],
  }
  islandMissions['P04-3'] = {
    title: '潮汐货站',
    brief: '调好带速，让零件箱恰在出口与带共速。',
    intro: '风暴打乱了货站的调速器。第一批灯塔零件还在船上，得先用木箱试送，把交接速度校准。',
    observe,
    operate,
    discover,
    derive,
    guide,
  }

  // A tick at x is the fixed-ground coordinate, never the travel of the belt.
  const snapshots = []
  function look(done) {
    const i = done ? 1 : 0
    const at = rig(false, 3).sample(i / 2)
    if (!snapshots[i]) {
      const canvas = document.createElement('canvas')
      tidePort(canvas)(at.x, at.travel, at.t)
      snapshots[i] = canvas.toDataURL()
    }
    const scene = done ? '半秒后，白尖留在黄标左侧' : '箱底白尖与带上黄标刚好对齐'
    const readings = done
      ? [
          [at.x, '白尖', brick],
          [at.travel, '黄标', teal],
        ]
      : [
          [1, '箱速', brick],
          [3, '带速', teal],
        ]
    const body =
      t(48, 42, done ? '半秒后' : '刚接触', ink, 17) +
      l(95, 9, 95, 61, line, 1.5) +
      readings
        .map(([n, name, color], j) => {
          const y = 22 + 27 * j,
            x = 155,
            to = x + n * (done ? 85 : 43)
          return (
            t(119, y + 6, name, color, 16) +
            (j
              ? r(141, y - 5, 9, 10, '#ffb310') + r(143, y - 5, 5, 6, '#ffda4c')
              : f('M139 16H151L145 28Z', ink) + f('M142 18H148L145 24Z', white)) +
            arrow(x, y, to, y, color, 3, 10) +
            t(293, y + 6, fmt(n) + (done ? ' m' : ' m/s'), color, 17, 'start')
          )
        })
        .join('')
    const description = done
      ? '半秒内白尖向右走了 0.75 米，黄标向右走了 1.50 米'
      : '地面看到木箱向右每秒 1 米，带面向右每秒 3 米'
    const image = `<image href="${snapshots[i]}" width="384" height="154" style="image-rendering:pixelated"/>`
    return `<div class="q-belt q-belt-plate">${svg(scene + '。' + description, image + g(0, 154, body), 226, 384)}</div>`
  }

  let sprite = ''
  function crate(x, y, k = 1) {
    if (!sprite) box((...a) => (sprite += r(...a)), 0, 0)
    return g(x, y, crisp(sprite), 0, k)
  }
  function rail(x, y, w) {
    const n = Math.max(2, Math.round(w / 17))
    return crisp(
      r(x, y, w, 18, ink) +
        r(x, y + 3, w, 11, '#416477') +
        rep(n - 1, (i) => {
          const u = x + ((i + 1) * w) / n
          return inkMachines.wheel(u, y + 9, 5.5) + r(u - 4, y + 1, 8, 2, '#90d0be')
        }) +
        inkMachines.wheel(x, y + 9, 9, 'ochre') +
        inkMachines.wheel(x + w, y + 9, 9, 'ochre')
    )
  }
  function marks(done) {
    const q = rig(false, 3).sample(1)
    const start = 31,
      w = 294,
      k = w / 6,
      x = start + q.x * k,
      u = start + q.travel * k
    const span = (a, b, y, text, color) => dim(a, y, b, y, color) + t(221, y + 5, text, color, 14.5, 'start')
    return plate(
      done
        ? '放箱一秒后，白尖走了 2 米，离 B 还有 4 米。黄标已经向右走了 3 米。'
        : '试送一秒时，箱底白尖在 2 米处，黄标在 3 米处。A 和 B 固定在地面上。',
      rail(start, 64, w) +
        crate(x, 64) +
        t(start, 48, 'A', ink, 17) +
        t(start + w, 48, 'B', ink, 17) +
        t(180, 20, '带速 3 m/s · 放箱 1 s 后', ink, 15) +
        r(u - 4, 64, 8, 5, '#ffc02b') +
        r(u - 2, 64, 4, 3, '#fffbc3') +
        dash(x, 68, x, 157, '#ad674e', 1.5) +
        dash(u, 72, u, 185, teal, 1.5) +
        rep(
          7,
          (i) =>
            l(start + i * k, 83, start + i * k, 89, gray, 1.3) +
            label(start + i * k, 104, i === 6 ? '6 m' : String(i), ink, 14)
        ) +
        span(start, x, 125, '白尖走了 2 m', done ? brick : ink) +
        span(start, u, 152, '黄标走了 3 m', teal) +
        span(x, u, 179, '两者相距 1 m', blue) +
        (done ? dim(x, 28, start + w, 28, brick) + label(234, 49, '还差 4 m', brick, 15) : ''),
      198
    )
  }
  function limitPlot(done) {
    function run(j) {
      const m = rig(false, j ? 7 : 5)
      const x = (t) => 34 + 48 * t,
        y = (v) => 154 - 15 * v
      const b = !j || done ? 2 : 1
      return (
        t(89, 21, `带速 ${m.u} m/s`, teal, 15) +
        rep(3, (i) => {
          const v = 3 + i * 2
          return dash(x(0), y(v), x(2), y(v), line, 1) + t(24, y(v) + 5, String(v), gray, 14, 'end')
        }) +
        t(24, y(1) + 5, '1', gray, 14, 'end') +
        arrow(x(0), y(0), 164, y(0), ink, 1.4, 7) +
        arrow(x(0), y(0), x(0), 29, ink, 1.4, 7) +
        t(26, y(0) + 13, '0', gray, 14, 'end') +
        t(45, 41, 'v (m/s)', ink, 14, 'start') +
        t(173, 174, 't (s)', ink, 14, 'end') +
        dash(x(0), y(m.u), x(2.2), y(m.u), teal, 2.3, '6 3') +
        rep(b, (i) => dash(x(i + 1), y(0), x(i + 1), y(m.sample(i + 1).v), line, 1.5)) +
        rep(2, (i) => t(x(i + 1), 171, String(i + 1), gray, 14)) +
        l(x(0), y(1), x(b), y(m.sample(b).v), brick, 2.8) +
        rep(b + 1, (i) => o(x(i), y(m.sample(i).v), 3.5, brick, white, 1)) +
        t(66, 143, '箱速', brick, 14) +
        (b === 1 ? t(133, 95, '？', brick, 23) : '')
      )
    }
    return plate(
      done
        ? '两次箱速线相同，第 2 秒末都达到 5 米每秒。'
        : '带速为 5 和 7 米每秒时的箱速。第一秒两条箱速线相同。',
      run(0) + l(180, 12, 180, 174, line, 1.4) + g(180, 0, run(1)),
      184
    )
  }

  function forces(done) {
    const cx = 257,
      cy = 94
    return plate(
      done
        ? '箱子竖直方向二力平衡，水平滑动摩擦力向右。力箭头只标方向。'
        : '木箱以每秒 2 米向右滑上每秒 4 米的带面。把木箱单独拿出来分析受力。',
      t(87, 22, '地面看速度', ink, 15) +
        rail(21, 113, 133) +
        crate(49, 113, 1.12) +
        arrow(49, 65, 85, 65, brick, 2.6) +
        t(64, 55, '箱 2 m/s', brick, 15) +
        arrow(49, 145, 121, 145, teal, 2.6) +
        t(82, 165, '带 4 m/s', teal, 15) +
        dash(173, 16, 173, 171, line) +
        t(265, 22, '隔离木箱', ink, 15) +
        (done
          ? arrow(cx, cy, cx, 38, teal) +
            t(cx + 12, 45, 'N', teal, 16, 'start') +
            arrow(cx, cy, cx, 150, ink) +
            t(cx + 12, 151, 'mg', ink, 16, 'start') +
            arrow(cx, cy, 306, cy, brick) +
            t(304, 80, '摩擦力', brick, 15) +
            dot(cx, cy, 4, ink) +
            t(266, 177, '力箭头只标方向', gray, 13.5)
          : crate(cx, 116, 1.55) + t(cx, 144, '2 kg', ink, 16) + t(cx, 167, 'μ = 0.10', gray, 15))
    )
  }

  function area(done) {
    const x = 48,
      b = 285,
      bottom = 150
    return plate(
      done
        ? '箱速与时间轴之间的梯形分成两部分，分别对应四米和二米，位移总计六米。'
        : '箱速从每秒 2 米均匀增加到带速每秒 4 米，求这段时间内的位移。',
      t(13, 21, 'v (m/s)', ink, 15, 'start') +
        (done ? r(x, 100, b - x, 50, '#fbdfa4') + f(`M${x} 100 L${b} 50 V100Z`, '#ffc58a') : '') +
        dash(x, 100, b, 100, gray, 1.2) +
        dash(x, 50, 322, 50, teal, 2.4, '6 4') +
        t(112, 43, '带速', teal, 15) +
        arrow(x, bottom, 334, bottom, ink, 1.6) +
        arrow(x, 155, x, 29, ink, 1.6) +
        t(324, 173, 't (s)', ink, 14) +
        rep(3, (i) => t(32, bottom - i * 50 + 5, String(i * 2), ink, 15)) +
        dash(b, 50, b, bottom, gray, 1.2) +
        l(x, 100, b, 50, brick, 3) +
        dot(b, 50, 4, brick) +
        label(129, 69, '箱速', brick, 15) +
        t(b, 171, done ? '2' : '?', brick, 16) +
        (done
          ? t(162, 131, '4 m', ink, 16) + t(245, 88, '2 m', ink, 15)
          : t(168, 131, '对地位移？', gray, 16))
    )
  }
  function branches(done) {
    const A = 31,
      k = 29.6,
      x = A + 6 * k,
      B = A + 10 * k
    if (!done)
      return plate(
        '木箱在 6 米处共速，剩余 4 米。判断木箱后续的受力和运动。',
        t(A, 79, 'A', ink, 16) +
          t(B, 79, 'B', ink, 16) +
          rail(A, 97, B - A) +
          crate(x, 97, 1.2) +
          t(x, 28, '此刻与带同速', teal, 16) +
          arrow(x + 29, 70, B - 12, 70, teal) +
          t(281, 56, '4 m/s', teal, 15) +
          dim(A, 138, x, 138, brick) +
          dim(x, 138, B, 138, teal) +
          t((x + A) / 2, 162, '已走 6 m', brick, 16) +
          t((x + B) / 2, 162, '还剩 4 m', teal, 16)
      )
    const x0 = 21,
      k0 = 19
    return plate(
      '同样的上带速度、带速和摩擦因数。4 米先到出口，6 米恰好共速，10 米先共速再匀速。',
      t(x0 + 6 * k0, 20, '共速需要 6 m', teal, 15) +
        rep(3, (i) => {
          const y = 54 + i * 58,
            n = [4, 6, 10][i],
            u = x0 + n * k0
          return (
            rail(x0, y, n * k0) +
            crate(u, y, 0.78) +
            label(237, y - 4, `带长 ${n} m`, ink, 14, 'start') +
            t(237, y + 17, ['离带时仍在滑', '恰在出口共速', '先共速再匀速'][i], i ? teal : brick, 15, 'start')
          )
        }) +
        dash(x0 + 6 * k0, 24, x0 + 6 * k0, 193, teal, 1.7, '4 3'),
      202
    )
  }
  function slope(done) {
    const angle = 26,
      k = (angle * Math.PI) / 180,
      z = 57,
      s = Math.sin(k),
      c = Math.cos(k)
    const x = 257,
      y = 93
    const ux = x - z * c * s,
      uy = y - z * c * c,
      vx = x + z * s * c,
      vy = y - z * s * s
    return plate(
      done
        ? '若匀速随带上行，支持力与向上的静摩擦力的合力恰好平衡重力。'
        : '向右上方匀速运动的倾斜传送带，物体初始与带同速。判断保持共速的条件。',
      g(24, 141, rail(0, 0, 155) + crate(56, 0, 1.1) + arrow(86, -14, 149, -14, teal, 2.5), -angle) +
        t(100, 46, '匀速上行', teal, 16) +
        dash(31, 157, 176, 157, gray, 1.4) +
        islandInk.arc(31, 157, 57, -angle, 0) +
        t(106, 147, 'θ', ink, 17) +
        dash(193, 18, 193, 170, line) +
        t(275, 21, '若保持共速', ink, 15) +
        dash(208, y + (49 * s) / c, 326, y - (69 * s) / c, gray, 1.2) +
        arrow(x, y, ux, uy, teal) +
        t(219, 40, 'N', teal, 16) +
        (done
          ? dash(vx, vy, x, y - z, gray, 1.1) +
            dash(ux, uy, x, y - z, gray, 1.1) +
            arrow(x, y, vx, vy, brick) +
            t(311, 59, '静摩擦', brick, 14.5)
          : t(292, 53, '还需什么力？', gray, 14.5)) +
        arrow(x, y, x, y + z, ink) +
        dot(x, y, 4, ink) +
        t(x + 12, y + z, 'mg', ink, 16, 'start')
    )
  }
  const left = 35,
    span = 290
  function opposed(done) {
    const x = done ? left + span * 0.9 : left
    return plate(
      done
        ? '箱子从 A 向右走到 9 米处速度减为零，B 在 10 米处。'
        : '带向左每秒 2 米。箱子从左端以每秒 6 米向右滑入。先判断能否折返。',
      rail(left, 100, span) +
        crate(x, 100, 1.1) +
        (done
          ? dim(left, 44, x, 44, brick) +
            t((x + left) / 2, 32, '向右 9 m', brick, 16) +
            t(x, 32, 'v = 0', brick, 16)
          : arrow(x, 46, 215, 46, brick, 2.7) + t(128, 34, '箱 6 m/s', brick, 16)) +
        arrow(218, 83, 158, 83, teal, 2.6) +
        t(190, 69, '带 2 m/s', teal, 15) +
        dim(left, 141, left + span, 141) +
        t(left, 164, 'A', ink, 16) +
        t(left + span, 164, 'B', ink, 16) +
        t(180, 164, '10 m', ink, 16)
    )
  }
  function rest(done) {
    return plate(
      done ? '箱子相对带面仍向右滑，滑动摩擦力继续向左。' : '折返的一瞬木箱对地静止，皮带仍向左运动。',
      t(180, 22, '折返的一瞬', ink, 16) +
        rail(38, 88, 284) +
        crate(176, 88, 1.25) +
        t(224, 70, '箱速 0', brick, 16, 'start') +
        (done ? arrow(149, 68, 96, 68, brick) + t(113, 56, '摩擦力', brick, 15) : '') +
        arrow(176, 130, 106, 130, teal) +
        t(95, 135, '带对地', teal, 15, 'end') +
        t(189, 135, '−2 m/s', teal, 15, 'start') +
        t(95, 171, '箱对带', blue, 15, 'end') +
        (done
          ? arrow(176, 166, 246, 166, blue) + t(257, 171, '+2 m/s', blue, 15, 'start')
          : t(176, 170, '？', blue, 16))
    )
  }
  function returnPlot(done) {
    const m = crossing(6, -2, 10)
    const x = (t) => 42 + t * 33,
      y = (v) => 129 - v * 15
    const corner = x(m.tc),
      end = x(m.end),
      turn = x(m.turn),
      out = y(m.u)
    return plate(
      done
        ? '箱速在 3 秒时为零，4 秒时达到负 2 米每秒，随后保持匀速至第 8 秒末回到 A。'
        : '前三秒箱速由每秒 6 米减到零，图线到达时间轴。补全之后的图线。',
      (done
        ? f(`M42 39 L${turn} 129 H42Z`, '#ffda9b') +
          f(`M${turn} 129 L${corner} ${out} H${end} V129Z`, '#b4e7db')
        : '') +
        t(13, 20, 'v (m/s)', ink, 15, 'start') +
        arrow(42, 176, 42, 27, ink, 1.5) +
        arrow(37, 129, 338, 129, ink, 1.5) +
        t(28, 44, '6', ink, 15) +
        t(27, 132, '0', ink, 15) +
        t(24, 164, '−2', ink, 15) +
        t(338, 90, 't (s)', ink, 15, 'end') +
        dash(42, out, 326, out, teal, 2.3, '6 3') +
        t(81, 185, '带速', teal, 15) +
        t(137, 70, '箱速', brick, 15) +
        t(turn + 5, 118, '3', ink, 15) +
        (done
          ? dash(corner, 129, corner, out, gray, 1.2) +
            dash(end, 129, end, out, gray, 1.2) +
            p(`M42 39 L${corner} ${out} H${end}`, brick, 3) +
            t(corner, 116, '4', ink, 15) +
            t(end, 116, '8', ink, 15) +
            t(77, 111, '9 m', brick, 15) +
            t(244, 150, '−9 m', pine, 15)
          : l(42, 39, turn, 129, brick, 3) + t(210, 151, '？', brick, 21)),
      195
    )
  }
  function shortBelt(done) {
    const L = 8.5,
      at = left + (span * L) / 10,
      x = left + span * 0.9
    if (!done)
      return plate(
        '只把 B 向左移，带长从 10 米变为 8.5 米。其他条件不变。',
        t(18, 30, '原传送带', gray, 15, 'start') +
          rail(left, 48, span) +
          t(322, 30, '10 m', gray, 15, 'end') +
          dash(x, 68, x, 161, gray) +
          t(333, 108, '9 m', gray, 15, 'end') +
          t(67, 108, '拆短后', ink, 15, 'start') +
          rail(left, 129, at - left) +
          crate(left, 129, 0.86) +
          dim(left, 162, at, 162, teal) +
          t(left, 182, 'A', ink, 15) +
          t(at, 182, 'B', ink, 15) +
          t(161, 182, '8.5 m', teal, 15),
        192
      )
    const m = crossing(6, -2, L),
      X = (t) => 53 + 53 * t,
      y = (x) => 169 - 14 * x
    const a = X(m.end),
      b = X(6 - m.end)
    return plate(
      '短带在第一次达到 8.5 米时结束，虚线为假设带足够长时的延长图线。第二个时间根不适用。',
      t(14, 19, 'x (m)', ink, 15, 'start') +
        arrow(53, 171, 53, 25, ink, 1.6) +
        arrow(48, 169, 336, 169, ink, 1.6) +
        t(332, 190, 't (s)', ink, 14, 'end') +
        dash(53, y(L), 320, y(L), gray, 1.2) +
        t(42, y(L) + 5, '8.5', gray, 15, 'end') +
        t(41, 175, '0', gray, 15, 'end') +
        p(`M53 169 Q${X(2)} ${y(12)} ${X(4)} ${y(8)} l53 28`, gray, 2, 'none', '4 4') +
        p(`M53 169 Q${X(m.end / 2)} ${y(3 * m.end)} ${a} ${y(L)}`, brick, 3) +
        dot(a, y(L), 4, brick) +
        o(b, y(L), 4, white, gray, 1.3) +
        t(a - 22, 32, '实际离带', brick, 15) +
        t(b + 29, 32, '舍去此根', gray, 15) +
        dash(a, y(L) + 6, a, 169, brick) +
        dash(b, y(L) + 6, b, 169, gray) +
        t(a, 189, fmt(m.end), brick, 14) +
        t(b, 189, fmt(6 - m.end), gray, 14) +
        label(210, 127, '虚线假设带足够长', gray, 14),
      199
    )
  }

  function meter() {
    return svg(
      '固定在地面的刻度。A 为零点，B 在 6 米处，白色指针标记箱底中心。',
      r(0, 0, 384, 38, '#14263b') +
        rep(13, (i) => {
          const x = 36 + 26 * i
          return (
            l(x, 1, x, i % 2 ? 4 : 9, '#98bec7', 1.35) +
            (i % 2 ? '' : t(x, 29, i === 0 ? 'A·0 m' : i === 12 ? 'B·6 m' : String(i / 2), '#e9f4eb', 16))
          )
        }) +
        `<path data-qb="pointer" d="M-6 7L0 0L6 7Z" fill="#fffde6"/>`,
      38,
      384
    )
  }

  // Velocity is linear and position quadratic during sliding. A quadratic
  // Bezier whose horizontal control point is at half-time is exact here.
  function plot(m, position) {
    const Y = 156,
      H = 116,
      W = 264
    const X = (t) => 45 + (W * t) / m.end
    const max = position ? m.L : Math.max(m.v0, m.u)
    const min = position ? 0 : Math.min(0, m.u)
    const y = (v) => Y - (H * (v - min)) / (max - min)
    const at = m.sample(Math.min(m.tc, m.end))
    const zero = y(0),
      bend = X(at.t),
      right = X(m.end)
    const path = position
      ? `M45 ${zero} Q${X(at.t / 2)} ${y((m.v0 * at.t) / 2)} ${bend} ${y(at.x)} L${right} ${y(m.edge)}`
      : `M45 ${y(m.v0)} L${bend} ${y(at.v)} H${right}`
    const ticks = position ? [0, 2, 4, 6] : [...new Set([0, m.v0, m.u])]
    const times = Array.from({ length: Math.ceil(m.end) }, (_, i) => i).filter((i) => right - X(i) > 37)
    const section = position ? '' : `<path data-qb="shade" fill="#ffdc8c" opacity=".78"/>`
    const legend = position
      ? t(12, 23, 'x (m)', ink, 16, 'start') + t(329, 23, '箱子离 A 的距离', ink, 15, 'end')
      : t(12, 23, 'v (m/s)', ink, 16, 'start') +
        l(126, 18, 150, 18, brick, 3) +
        t(159, 23, '箱速', brick, 15, 'start') +
        dash(213, 18, 237, 18, teal, 2.6, '6 3') +
        t(246, 23, '带速', teal, 15, 'start')
    return {
      html: svg(
        position
          ? '木箱的位置随时间的变化。横轴为时间，纵轴为到 A 的距离。'
          : '箱速和带速随时间变化的图线。已扫过的两线之间的面积是相对滑动路程。',
        legend +
          ticks
            .map(
              (v) =>
                dash(45, y(v), right, y(v), line, 1.2) +
                t(33, y(v) + (v === 0 && min === 0 ? 17 : 5), fmt(v), ink, 14, 'end')
            )
            .join('') +
          [...times, m.end]
            .map(
              (n) =>
                dash(X(n), Y, X(n), 40, line, 1.2) +
                (n === 0 && min === 0 ? '' : t(X(n), 180, fmt(n), ink, 14))
            )
            .join('') +
          section +
          arrow(45, 160, 45, 29, ink, 1.5) +
          arrow(39, zero, 339, zero, ink, 1.5) +
          t(346, zero + 5, 't (s)', ink, 14, 'start') +
          (position ? '' : dash(45, y(m.u), right, y(m.u), teal, 4.6, '7 4')) +
          p(path, brick, 2.6) +
          `<path data-qb="cursor" stroke="${ink}" stroke-dasharray="3 3" stroke-width="1.5"/><circle data-qb="dot" r="4.5" fill="${brick}" stroke="white" stroke-width="1.6"/>`,
        192,
        384
      ),
      draw(q, state) {
        const x = X(state.t)
        q('cursor').setAttribute('d', `M${x} 40V156`)
        q('dot').setAttribute('cx', x)
        q('dot').setAttribute('cy', y(position ? state.x : state.v))
        if (!position)
          q('shade').setAttribute('d', `M45 ${y(m.u)} H${Math.min(x, bend)} V${y(state.v)} L45 ${y(m.v0)}Z`)
      },
    }
  }

  const tips = [
    [
      '到 B 时若箱子仍比带慢，说明带速太大。若箱子早早跟上了，试着提高带速。',
      String.raw`箱子比带慢时，向右的滑动摩擦力使它加速。$ma=\mu mg$，所以 $a=2\,\mathrm{m/s^2}$。`,
      String.raw`记带速为 $u$。恰在 B 追上，箱子就要一直加速到 B。把 $v_0=1\,\mathrm{m/s}$ 和 $L=6\,\mathrm m$ 代入 $u^2=v_0^2+2aL$。`,
    ],
    [
      '先找最靠右的位置。箱子停下时，带还在向左，所以箱子还能向左加速。',
      String.raw`始终取向右为正。停下前 $a=-2\,\mathrm{m/s^2}$，由 $0-v_0^2=2ax$ 求出最远位置。`,
      String.raw`箱子在距 A 端 $4\,\mathrm m$ 处折返。回程向左加速 $1\,\mathrm m$ 后要与带同速，用 $u^2=2|a|\times1\,\mathrm m$ 求带速大小。`,
    ],
  ]
  function verdict(m) {
    if (m.u > 0) {
      if (m.first)
        return [
          false,
          '到 B 时还在滑',
          String.raw`箱速只有 $${fmt(m.sample(m.end).v)}\,\mathrm{m/s}$，没追上 $${m.u}\,\mathrm{m/s}$ 的带面。带长不变，试着降低带速。`,
        ]
      if (m.tc === m.end)
        return [
          true,
          '交接成功',
          String.raw`用时 $2\,\mathrm s$，箱速刚好从 $1$ 增至 $5\,\mathrm{m/s}$。打开速度图，看看两条线在哪里相遇。`,
        ]
      if (m.tc === 0)
        return [
          false,
          '刚入带就已共速',
          '箱和带从一开始就一样快，全程都没有滑动。提高带速，给箱子留出追赶的过程。',
        ]
      return [
        false,
        '共速太早',
        String.raw`距 A 端 $${fmt(m.xc)}\,\mathrm m$ 就已共速，还剩 $${fmt(m.L - m.xc)}\,\mathrm m$ 匀速路程。调高带速，让箱子多追一段。`,
      ]
    }
    if (m.first)
      return [
        false,
        '回到 A 还在滑',
        String.raw`箱子折返后，回到 A 时速率只有 $4\,\mathrm{m/s}$，比带慢。把向左的带速调小，留出匀速段。`,
      ]
    if (m.tc === m.end)
      return [false, '回到 A 才共速', '回程用完了全部距离才追上带面。降低带速，让箱子更早转为匀速。']
    if (m.xc === 3)
      return [
        true,
        '回收成功',
        String.raw`箱子在 $4\,\mathrm m$ 处折返，在 $3\,\mathrm m$ 处与带共速，再匀速回到 A。折返时摩擦力仍向左。`,
      ]
    return [
      false,
      m.xc > 3 ? '回程共速太早' : '回程共速太晚',
      String.raw`最后 $${fmt(m.xc)}\,\mathrm m$ 匀速。${m.xc > 3 ? '调大' : '调小'}向左的带速，让箱子在折返后${m.xc > 3 ? '多' : '少'}加速一段。`,
    ]
  }
  function mount(root, ctx) {
    const saved = ctx.saved
    const read = (n, max, defaultValue) => (Number.isInteger(n) && n >= 1 && n <= max ? n : defaultValue)
    const motors = [read(saved?.forward, 7, 3), read(saved?.reverse, 7, 4)]
    // A finished calibration can be retried without its previous worked
    // setting or hints. Keep unfinished trials intact across reloads.
    if (ctx.done && motors[0] === 5) motors[0] = 3
    const hints = [ctx.done ? 0 : read(saved?.hint, 3, 0), read(saved?.extraHint, 3, 0)]
    let order = saved?.back === true ? 1 : 0
    let m,
      time = 0,
      frame = 0,
      begun = false,
      finished = false,
      credited = false,
      chart = null
    const btn = (id, label, extra = '') => `<button type="button" data-qb="${id}" ${extra}>${label}</button>`
    root.innerHTML = `<div class="q-belt q-belt-console">
      <div class="qb-layout">
        <div class="qb-main">
          <div data-qb="scene">
            <canvas role="img" aria-label="水平传送带与木箱，按箱底白尖读取位置"></canvas>
            ${meter()}
          </div>
          <div data-qb="plot" hidden></div>
          <div class="qb-readings">
            ${[
              ['t', '时间'],
              ['x', '距 A'],
              ['v', '箱速'],
              ['force', '接触状态'],
            ]
              .map(([k, name]) => `<div><span>${name}</span><b data-qb="${k}"></b></div>`)
              .join('')}
          </div>
        </div>
        <div class="qb-controls">
          <div class="qb-orders" role="group" aria-label="选择试送任务">
            ${btn('forward', '正向交货')}${btn('back', '反向加练')}
          </div>
          <div class="qb-goal" data-qb="goal"></div>
          <div class="qb-drive">
            <div class="qb-speed"><span data-qb="direction"></span><output data-qb="motor"></output></div>
            <div class="qb-line">
              ${btn('less', '−', 'aria-label="减小带速"')}
              <input type="range" aria-label="带速大小" min="1" max="7" step="1" data-qb="setting">
              ${btn('more', '＋', 'aria-label="增大带速"')}
            </div>
          </div>
          <div class="qb-actions">
            ${btn('launch', '放箱')}${btn('skip', '直接验收')}${btn('hint', '看提示')}
          </div>
          <div data-qb="result" role="status"></div>
          <div class="qb-hints" data-qb="hints" aria-live="polite" hidden></div>
        </div>
          <div class="qb-review" data-qb="review" hidden>
            <div class="qb-seek">
              ${btn('zero', '起点')}
              <input type="range" aria-label="回看运动时刻" min="0" max="1000" step="1" value="0" data-qb="seek">
              ${btn('end', '到端')}
            </div>
            <div class="qb-views" data-qb="views" role="group" aria-label="切换记录图" hidden>
              ${btn('port', '货站')}${btn('velocity', '速度图')}${btn('position', '位置图')}
            </div>
            <div class="qb-moments" data-qb="moments" hidden>
              ${btn('turn', '看折返')}${btn('sync', '看共速')}
              <span data-qb="note"></span>
            </div>
            <details class="qb-heat" data-qb="heat" hidden>
              <summary>看懂阴影，算摩擦热</summary>
              <p>${String.raw`看很短的一小段时间。两条线的高度差是相对速率 $|v-u|$，乘以这段时间，就得到这段的相对滑动路程。把这些小块面积加起来，就是阴影面积。`}</p>
              <p data-qb="heat-example"></p>
            </details>
          </div>
      </div>
    </div>`
    const ui = root.querySelector('.q-belt')
    const q = (name) => ui.querySelector(`[data-qb="${name}"]`)
    const write = (name, value) => {
      const el = q(name)
      if (el.textContent !== value) el.textContent = value
    }
    const hide = (name, value) => {
      const el = q(name)
      if (el.hidden !== value) el.hidden = value
    }
    const press = (name, flag) => q(name).setAttribute('aria-pressed', String(flag))
    const paint = tidePort(ui.querySelector('canvas'))
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const reduced = () => ctx.reduced || reduce.matches
    const save = () =>
      ctx.save({ forward: motors[0], reverse: motors[1], back: !!order, hint: hints[0], extraHint: hints[1] })
    function draw() {
      const at = m.sample(time)
      if (chart) chart.draw(q, at)
      else {
        paint(at.x, at.travel, at.t, m.u < 0, at.t === m.end ? verdict(m)[0] : null)
        q('pointer').setAttribute('transform', `translate(${36 + 52 * at.x} 0)`)
      }
      write('t', at.t.toFixed(2) + ' s')
      write('x', at.x.toFixed(2) + ' m')
      write('v', fmt(at.v) + ' m/s')
      write(
        'force',
        at.sliding
          ? m.a > 0
            ? '摩擦向右'
            : '摩擦向左'
          : time === m.end && time === m.tc
            ? '恰共速'
            : '摩擦为零'
      )
      q('seek').value = Math.round((at.t / m.end) * 1000)
      q('seek').setAttribute(
        'aria-valuetext',
        at.t.toFixed(2) +
          ' 秒，距 A 端 ' +
          at.x.toFixed(2) +
          ' 米，箱速 ' +
          fmt(at.v) +
          ' 米每秒，' +
          q('force').textContent
      )
      if (finished)
        write(
          'note',
          chart && q('velocity').getAttribute('aria-pressed') === 'true'
            ? '相对滑动 ' + fmt(at.slip) + ' m'
            : at.t === m.turn
              ? '速度为零，仍有摩擦'
              : at.sliding
                ? '仍有相对滑动'
                : at.t === m.tc
                  ? '刚好共速'
                  : '随带匀速'
        )
    }
    function view(key) {
      for (const name of ['port', 'position', 'velocity']) press(name, key === name)
      chart = key === 'port' ? null : plot(m, key === 'position')
      hide('heat', key !== 'velocity')
      if (key === 'velocity') {
        const slip = m.sample(m.end).slip
        q('heat-example').innerHTML = slip
          ? String.raw`以全程为例，相对滑动路程为 $${fmt(slip)}\,\mathrm m$。若箱子质量为 $1\,\mathrm{kg}$，滑动摩擦力为 $2\,\mathrm N$，所以 $Q=\mu mg s_{\text{相对}}=${fmt(2 * slip)}\,\mathrm J$。`
          : '这次箱子从开始就跟带匀速运动，图线完全重合，没有滑动摩擦生热。'
      }
      hide('scene', !!chart)
      hide('plot', !chart)
      q('plot').innerHTML = chart?.html || ''
      draw()
    }
    function buttons() {
      write(
        'launch',
        reduced()
          ? time === m.end
            ? '重置试送'
            : '放箱验收'
          : frame
            ? '暂停'
            : time === m.end
              ? '重播'
              : begun
                ? '继续'
                : '放箱'
      )
      hide('skip', reduced() || time === m.end)
      write('skip', begun ? '跳到带端' : '直接验收')
      hide('review', !begun)
      hide('views', !finished)
      hide('moments', !finished)
      hide('turn', m.turn === null)
      hide('sync', m.first || m.tc === 0 || m.tc === m.end)
    }
    function stop() {
      cancelAnimationFrame(frame)
      frame = 0
    }
    function feedback() {
      if (finished) return
      finished = true
      const [ok, title, explain] = verdict(m)
      q('result').className = ok ? 'qb-success' : 'qb-again'
      q('result').innerHTML =
        `<b>${title}</b><p>${explain}${ok && order && !credited && !ctx.done ? ' 切回正向交货，完成主任务。' : ''}</p>`
      ctx.sound(ok ? 'good' : 'bad')
      if (ok && !order && !credited) {
        credited = true
        save()
        ctx.complete('正向交货验收通过。木箱第一次与带共速，恰好到达 B 端。', !!hints[0])
      }
    }
    function seek(t) {
      stop()
      time = t
      begun = true
      if (time === m.end) feedback()
      buttons()
      draw()
    }
    function launch() {
      if (frame) {
        ctx.sound('tap')
        stop()
        buttons()
        return
      }
      if (reduced()) {
        if (time !== m.end) return seek(m.end)
        ctx.sound('tap')
        reset()
        return
      }
      if (time === m.end) time = 0
      const start = performance.now(),
        from = time
      begun = true
      function tick(now) {
        if (!ui.isConnected || !ctx.active()) return stop()
        if (document.hidden || reduced()) {
          stop()
          buttons()
          return
        }
        time = from + Math.max(0, now - start) / 1000
        if (time >= m.end) return seek(m.end)
        draw()
        frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
      buttons()
      ctx.sound('start')
    }
    function showHints() {
      const n = hints[order]
      write('hint', ['看提示', '再提示', '看列式', '收起提示'][n])
      q('hints').innerHTML = tips[order]
        .slice(0, n)
        .map((s) => `<p>${s}</p>`)
        .join('')
      hide('hints', !n)
    }
    function reset() {
      stop()
      q('heat').open = false
      time = 0
      begun = finished = false
      const motor = motors[order]
      m = rig(order, motor)
      q('setting').value = motor
      q('setting').setAttribute('aria-valuetext', `向${order ? '左' : '右'} ${motor} 米每秒`)
      write('direction', order ? '带面向左 ←' : '带面向右 →')
      write('motor', motor + ' m/s')
      q('less').disabled = motor === 1
      q('more').disabled = motor === 7
      q('result').className = ''
      q('result').textContent = ''
      view('port')
      buttons()
    }
    function select(n) {
      order = n
      press('forward', !order)
      press('back', !!order)
      q('goal').innerHTML =
        `<b>${order ? '回程恰从中点开始匀速，退回 A 端。' : '让木箱恰在 B 端第一次与带共速。'}</b>
        <p>${String.raw`木箱从 A 端以 $${order ? 4 : 1}\,\mathrm{m/s}$ 向右滑上水平带。带长 $6\,\mathrm m$，动摩擦因数 $\mu=0.20$，$g=10\,\mathrm{m/s^2}$。`}</p>
        <p>向右为正，木箱视为质点。按白尖读位置，忽略空气阻力。</p>`
      showHints()
      reset()
    }
    function adjust(value) {
      motors[order] = value
      reset()
    }
    q('setting').oninput = (e) => adjust(+e.target.value)
    q('setting').onchange = () => {
      save()
      ctx.sound('tap')
    }
    const actions = {
      forward: () => {
        if (order) {
          select(0)
          save()
        }
      },
      back: () => {
        if (!order) {
          select(1)
          save()
        }
      },
      less: () => {
        adjust(motors[order] - 1)
        save()
      },
      more: () => {
        adjust(motors[order] + 1)
        save()
      },
      launch,
      skip: () => {
        const focus = document.activeElement === q('skip')
        seek(m.end)
        if (focus) q('launch').focus({ preventScroll: true })
      },
      zero: () => seek(0),
      end: () => seek(m.end),
      sync: () => seek(m.tc),
      turn: () => seek(m.turn),
      port: () => view('port'),
      velocity: () => view('velocity'),
      position: () => view('position'),
      hint: () => {
        if (hints[order] === 3) {
          hide('hints', !q('hints').hidden)
          write('hint', q('hints').hidden ? '看提示' : '收起提示')
        } else {
          hints[order]++
          showHints()
          save()
        }
      },
    }
    for (const [name, fn] of Object.entries(actions))
      q(name).onclick = () => {
        if (!['launch', 'skip', 'end'].includes(name)) ctx.sound('tap')
        fn()
      }
    q('seek').oninput = (e) => {
      const t = m.end * (+e.target.value / 1000)
      // Snap within a hundredth of a second so that rounded speeds cannot
      // suggest co-motion just before friction actually switches off.
      const at = [m.turn, m.tc, m.end].find((v) => v !== null && v <= m.end && Math.abs(t - v) < 0.01)
      seek(at ?? t)
    }
    q('seek').onkeydown = (e) => {
      const dt = {
        ArrowRight: 0.05,
        ArrowUp: 0.05,
        ArrowLeft: -0.05,
        ArrowDown: -0.05,
        PageUp: 0.5,
        PageDown: -0.5,
      }[e.key]
      if (typeof dt === 'number') {
        e.preventDefault()
        const target = Math.min(m.end, Math.max(0, time + dt))
        seek(Math.abs(target - m.end) < 1e-9 ? m.end : Math.round(target * 1e6) / 1e6)
      }
    }
    function pause() {
      if (reduced() || document.hidden) stop()
      buttons()
    }
    document.addEventListener('visibilitychange', pause)
    reduce.addEventListener?.('change', pause)
    select(order)
    return () => {
      stop()
      reduce.removeEventListener?.('change', pause)
      document.removeEventListener('visibilitychange', pause)
    }
  }

  // The crate is a point mass. Use the same sprite in diagrams and animation.
  function box(r, x, Y) {
    const steel = '#3c5970',
      glint = '#8dc1be',
      ink = '#14263b',
      dark = '#203952',
      shine = '#fffbdb'
    const y = Y - 31
    r(x - 19, y, 38, 31, '#311f2b')
    r(x - 17, y + 2, 34, 28, '#b35a26')
    r(x - 16, y + 2, 32, 21, '#ed882d')
    for (let i = 0; i < 3; i++) {
      r(x - 16, y + 4 + i * 7, 32, 5, '#ffad36')
      r(x - 16, y + 3 + i * 7, 31, 1, '#ffe289')
      r(x - 14 + i * 7, y + 6 + i * 7, 8, 1, '#fa9335')
    }
    for (const u of [-13, 9]) {
      r(x + u - 1, y + 1, 6, 27, '#713528')
      r(x + u, y + 1, 4, 27, '#ce6c2a')
      r(x + u, y + 1, 2, 26, '#ffb845')
      for (const d of [3, 23]) r(x + u + 1, y + d, 2, 2, '#814528')
    }
    r(x - 7, y + 6, 14, 14, '#94372a')
    r(x - 6, y + 6, 12, 13, '#fff1ba')
    for (const u of [-4, 1]) {
      r(x + u + 1, y + 8, 2, 7, ink)
      r(x + u, y + 9, 4, 2, ink)
    }
    r(x - 4, y + 16, 9, 1, ink)
    for (const u of [-18, 11]) {
      r(x + u, y + 1, 7, 3, steel)
      r(x + u, y + 1, 7, 1, glint)
      r(x + u, y + 26, 7, 3, dark)
    }
    r(x - 7, y + 24, 14, 7, ink)
    for (let i = 0; i < 5; i++) r(x - 5 + i, y + 26 + i, 10 - i * 2, 1, shine)
  }
  // Side elevation. One logical pixel is 1/52 m along the calibrated rail.
  // Draw all scenery once. Rollers, belt paint and the load use the same clock.
  function tidePort(canvas) {
    const w = 384,
      h = 154,
      A = 36,
      B = 348,
      Y = 125
    canvas.width = w
    canvas.height = h
    const still = document.createElement('canvas')
    still.width = w
    still.height = h
    let c = still.getContext('2d')
    const r = (x, y, a, b, color) => {
      c.fillStyle = color
      c.fillRect(Math.round(x), Math.round(y), a, b)
    }
    const line = (x, y, x1, y1, col, k = 1) => {
      const n = Math.max(1, Math.abs(x1 - x), Math.abs(y1 - y))
      for (let i = 0; i <= n; i++) r(x + ((x1 - x) * i) / n, y + ((y1 - y) * i) / n, k, k, col)
    }
    const circle = (x, y, z, col) => {
      for (let j = -z; j <= z; j++) {
        const a = Math.floor(Math.sqrt((z + 0.25) ** 2 - j * j))
        r(x - a, y + j, a * 2 + 1, 1, col)
      }
    }
    let seed = 2104
    const rnd = (n) => Math.floor(((seed = (1664525 * seed + 1013904223) >>> 0) / 2 ** 32) * n)
    const ink = '#14263b',
      dark = '#203952',
      steel = '#3c5970',
      glint = '#8dc1be',
      lamp = '#ffeb93'
    const shine = '#fffbdb',
      red = '#bb4941',
      rust = '#903d37',
      fire = '#f28648'
    // Dusk through the sea arch.
    ;['#7e87bd', '#9d93be', '#c7a0bc', '#e4a1ab', '#feae92', '#ffc583', '#ffdb94', '#ffe6ae'].forEach(
      (col, i) => {
        r(0, i * 10, w, 10, col)
        for (let j = 0; j < 14; j++) r(rnd(w), i * 10 - rnd(3), rnd(27) + 3, 1, col)
      }
    )
    const sunX = 173
    circle(sunX, 59, 24, '#ffd174')
    circle(sunX, 59, 21, '#ffe897')
    circle(sunX, 59, 19, '#fff9c4')
    for (const [x, y, d] of [
      [24, 35, 72],
      [115, 28, 46],
      [182, 35, 105],
      [83, 54, 82],
      [170, 58, 45],
      [80, 17, 38],
      [245, 16, 91],
    ]) {
      for (let j = 0; j < d; j += 4) {
        const a = Math.max(
          0,
          Math.round(
            ((Math.sin(j * 0.09) + 0.7 * Math.sin(j * 0.28) + 1.7) * Math.sin((j * Math.PI) / d) * d) / 27
          )
        )
        r(x + j, y - a, 4, a + 1, y < 44 ? '#ffc6a2' : '#ffdc99')
      }
      r(x - 5, y + 1, d + 10, 1, '#fff0b7')
      r(x + 6, y + 3, (d / 2) | 0, 1, '#ffdc99')
    }
    for (let j = 0; j < 3; j++) {
      for (let x = 0; x < w; x += 2) {
        const y =
          79 +
          j * 6 -
          Math.round(
            Math.abs(x - 171) * 0.16 + 6 * Math.sin(x * 0.074 + 1 + j * 2) + 2 * Math.sin(0.3 * x) + rnd(3)
          )
        if (y < 82) r(x, y, 2, 82 - y, ['#e69f8a', '#b57c8a', '#866f8e'][j])
      }
    }
    r(0, 81, w, 35, '#6f95ac')
    r(0, 81, w, 3, '#edb399')
    r(0, 95, w, 19, '#50889e')
    for (let i = 0; i < 195; i++) {
      r(rnd(w), 82 + rnd(28), rnd(14) + 2, 1, ['#ffc69b', '#b9c2c1', '#5e7898'][rnd(3)])
    }
    for (let j = 0; j < 27; j += 2) {
      const d = Math.round((27 - j) * 0.72)
      r(sunX - d + rnd(8), 81 + j, 2 * d + 4, 1, j < 13 ? '#fff7be' : '#ffd08e')
      r(sunX - d - rnd(8), 81 + j, 6, 1, '#ffe39d')
    }
    // Offshore breakwater, lighthouse and mooring details.
    for (let x = 0; x < 139; x += 2) {
      const y =
        66 + Math.floor(x * 0.1 + 3 * Math.sin(0.16 * x) - rnd(3) - Math.max(0, 10 - Math.abs(x - 112) * 0.7))
      r(x, y, 2, 87 - y, '#404969')
      r(x, y, 2, rnd(4) + 1, '#697285')
    }
    r(107, 40, 9, 25, '#ffd9b0')
    r(107, 40, 4, 25, '#b3a3aa')
    for (const y of [41, 52]) {
      r(107, y, 9, 5, '#e3634c')
      r(107, y, 4, 5, '#a9444c')
    }
    r(104, 39, 15, 3, dark)
    r(106, 32, 11, 7, dark)
    r(108, 33, 7, 5, lamp)
    r(110, 33, 2, 5, shine)
    r(105, 30, 13, 2, rust)
    for (let i = 0; i < 4; i++) r(106 + i, 29 - i, 11 - 2 * i, 1, fire)
    r(111, 21, 1, 6, dark)
    r(112, 21, 6, 2, '#da5743')
    r(112, 23, 4, 1, '#da5743')
    r(97, 56, 10, 9, '#dfa48b')
    r(96, 55, 11, 2, red)
    for (const x of [100, 112]) r(x, 59, 2, 5, dark)
    // The tug with a red hull.
    for (let j = 0; j < 5; j++) r(207 + j, 84 + j, 49 - j * 2, 1, j < 2 ? '#cf594a' : '#383e5e')
    r(216, 75, 19, 9, '#fcdeb2')
    r(217, 71, 15, 4, '#f8ccb2')
    r(216, 70, 17, 2, dark)
    r(220, 65, 5, 6, red)
    r(220, 65, 5, 2, dark)
    r(230, 57, 1, 14, dark)
    r(231, 59, 7, 2, red)
    for (let x = 219; x < 232; x += 5) r(x, 73, 3, 3, steel)
    r(216, 82, 19, 2, fire)
    for (const x of [237, 245]) r(x, 78, 7, 6, x === 237 ? '#3b7992' : '#b57157')
    for (let i = 0; i < 8; i++) r(206 + rnd(28), 90 + rnd(8), rnd(20) + 2, 1, '#405979')
    // Lattice port crane and unloaded hook.
    const beam = (x, y, u, v, k = 5) => {
      line(x - 1, y - 1, u - 1, v - 1, dark, k + 2)
      line(x, y, u, v, '#aa5549', k)
      line(x, y, u, v, '#ff9a56', 2)
    }
    for (let i = 0; i < 6; i++) {
      line(290, 56 + i * 8, 310, 64 + i * 8, steel, 2)
      line(310, 56 + i * 8, 290, 64 + i * 8, steel, 2)
    }
    beam(288, 53, 280, 105)
    beam(311, 53, 321, 105)
    beam(284, 78, 318, 78, 3)
    line(236, 15, 299, 2, dark)
    line(332, 34, 299, 2, dark)
    beam(298, 2, 300, 46, 3)
    beam(235, 15, 323, 41, 4)
    beam(232, 24, 292, 47, 4)
    for (let i = 0; i < 6; i++) {
      line(236 + 10 * i, 24 + 4 * i, 242 + 10 * i, 18 + 3 * i, rust, 2)
      line(242 + 10 * i, 18 + 3 * i, 247 + 10 * i, 28 + 4 * i, rust, 2)
    }
    r(276, 38, 18, 15, dark)
    r(278, 40, 13, 12, fire)
    r(279, 40, 10, 7, steel)
    r(279, 40, 8, 2, '#ffc68b')
    r(284, 41, 1, 7, rust)
    r(280, 51, 44, 7, dark)
    r(281, 52, 42, 3, fire)
    r(316, 39, 15, 13, steel)
    for (let i = 0; i < 3; i++) r(318, 41 + 4 * i, 11, 1, dark)
    for (const x of [236, 241]) r(x, 25, 1, 21, dark)
    r(235, 45, 8, 6, dark)
    r(236, 46, 6, 3, fire)
    r(238, 51, 2, 4, dark)
    r(239, 54, 4, 2, dark)
    r(242, 52, 2, 3, dark)
    // Cargo stacks. Narrow metal ridges catch the western light.
    const bin = (x, y, pal) => {
      r(x, y, 31, 15, dark)
      r(x + 1, y + 1, 29, 13, pal[0])
      for (let j = 0; j < 7; j++) {
        r(x + j * 4 + 3, y + 2, 2, 11, pal[1])
        r(x + j * 4 + 2, y + 2, 1, 11, pal[2])
      }
      r(x + 1, y + 1, 29, 1, pal[2])
      r(x + 3, y + 4, 6, 3, '#dcb599')
    }
    const palettes = [
      ['#a24e4a', '#69394c', '#dc7552'],
      ['#2a6372', '#254c65', '#528384'],
      ['#bc7e55', '#7e5156', '#edad71'],
    ]
    for (const [x, y, k] of [
      [20, 94, 0],
      [53, 94, 1],
      [69, 79, 2],
      [86, 94, 0],
      [268, 95, 0],
      [299, 95, 2],
      [330, 95, 1],
      [307, 80, 1],
      [338, 80, 0],
      [334, 65, 2],
    ])
      bin(x, y, palettes[k])
    // Overhanging rock, gantry support, cables and mining lamps.
    for (const side of [0, 1]) {
      c.save()
      if (side) {
        c.translate(w, 0)
        c.scale(-1, 1)
      }
      for (let j = 0; j < 2; j++) {
        const col = j === 0 ? '#3b4562' : '#223550'
        for (let x = 0; x < (side ? 60 : 118); x += 3) {
          const y = Math.floor(
            (side ? 22 : 46) + Math.max(0, 40 - x) * 1.1 - x * 0.55 - j * 12 + rnd(5) + 2 * Math.sin(x * 0.3)
          )
          if (y >= 0) {
            r(x, 0, 3, y, col)
            if (rnd(2)) r(x, y, 3, rnd(8), '#3d5269')
          }
        }
      }
      r(0, 0, 10, 113, dark)
      r(5, 0, 2, 112, steel)
      r(10, 0, 3, 112, ink)
      for (let j = 0; j < 6; j++) {
        r(0, j * 20, 15, 4, ink)
        r(1, j * 20, 12, 1, steel)
        r(9, j * 20 + 2, 2, 2, glint)
      }
      line(13, 54, 56, 11, ink, 5)
      line(16, 54, 59, 11, steel, 2)
      r(8, 8, 61, 6, ink)
      r(9, 9, 59, 1, steel)
      r(58, 10, 2, 18, ink)
      r(54, 25, 10, 3, ink)
      r(56, 28, 6, 5, lamp)
      r(57, 29, 3, 4, shine)
      r(54, 33, 10, 1, ink)
      for (let x = 11; x < 60; x++) r(x, 13 + Math.floor(8 * Math.sin(((x - 11) * Math.PI) / 48)), 1, 1, ink)
      c.restore()
    }
    // Small quartz teeth on the seaward lip of the arch.
    for (const [x, y, h] of [
      [68, 0, 12],
      [73, 0, 17],
      [79, 0, 7],
      [321, 0, 5],
    ]) {
      r(x, y, 4, h - 3, '#25898f')
      r(x, y, 2, h - 4, '#53c0bd')
      r(x + 1, y + h - 3, 2, 3, '#90ebd4')
    }
    // Deck and pedestal.
    r(0, 111, w, 43, dark)
    r(0, 111, w, 3, '#6c697a')
    for (let j = 0; j < 16; j++) {
      r(j * 26, 114, 24, 3, steel)
      r(j * 26, 117, 1, 8, ink)
      r(j * 26 + 5, 121, rnd(15) + 3, 1, steel)
      if (j > 4 && j < 10) r(j * 26, 112, rnd(21), 1, '#f4b480')
    }
    r(0, 124, w, 30, ink)
    for (const x of [0, 358]) {
      r(x, 118, 26, 26, ink)
      r(x + 1, 119, 24, 24, steel)
      r(x + 2, 120, 22, 4, lamp)
      for (let i = 0; i < 3; i++) line(x + 3 + i * 8, 119, x + i * 8, 122, dark, 2)
      for (let i = 0; i < 5; i++) r(x + 6, 127 + 3 * i, 11, 2, dark)
    }
    const midY = Y + 13
    r(A, Y, B - A, 27, ink)
    r(A, Y + 1, B - A, 25, steel)
    r(A, Y + 5, B - A, 17, dark)
    for (const x of [A, B]) {
      circle(x, midY, 14, ink)
      circle(x, midY, 12, steel)
      circle(x, midY, 10, dark)
      circle(x, midY, 9, '#cf6538')
      circle(x, midY, 7, '#ffb450')
      circle(x, midY, 5, ink)
      circle(x, midY, 3, glint)
    }
    for (let j = 0; j < 12; j++) {
      const x = A + 24 + j * 24
      circle(x, midY, 8, ink)
      circle(x, midY, 7, steel)
      circle(x, midY, 5, glint)
      circle(x, midY, 3, dark)
      r(x - 1, midY - 1, 2, 2, ink)
      if (j < 11) r(x + 10, midY - 3, 4, 6, steel)
    }
    c = canvas.getContext('2d', { alpha: false })
    return (x, travel, t, back = false, status = null) => {
      c.drawImage(still, 0, 0)
      // The loading-bay light comes on only when the active test finishes.
      const receiver = back ? 8 : 375
      r(receiver - 6, 91, 13, 28, ink)
      r(receiver - 5, 92, 11, 25, steel)
      for (let i = 0; i < 2; i++) {
        const lit = status !== null && Number(status) === i
        circle(receiver, 98 + i * 12, 5, ink)
        circle(receiver, 98 + i * 12, 3, lit ? (i ? '#45fca9' : '#ffac36') : dark)
        r(receiver - 1, 96 + i * 12, 2, 1, lit ? shine : steel)
      }
      for (let i = 0; i < 3; i++) {
        const u = Math.round(135 + i * 14 + 1.4 * t),
          v = 34 + (i % 2) * 5 - i * 3
        const dy = Math.round(Math.sin(6 * t + i) * 1.5 + 1)
        line(u - 4, v - dy, u, v, steel)
        line(u, v, u + 4, v - dy, steel)
      }
      for (let i = 0; i < 6; i++) {
        const u = Math.round(162 + i * 5 + Math.sin(t * 3 + i) * 4)
        r(u, 84 + 3 * i, 3, 1, shine)
      }
      const d = Math.round(travel * 52)
      const phase = ((d % 24) + 24) % 24
      for (let j = -1; j < 14; j++) {
        const a = A + j * 24 + phase,
          b = B - j * 24 - phase
        for (let col = 0; col < 12; col++) {
          if (a + col >= A && a + col < B) r(a + col, Y + 1, 1, 3, col < 2 ? '#defaf0' : '#80bcb8')
          if (b - col >= A && b - col < B) r(b - col, Y + 23, 1, 3, '#5b848f')
        }
      }
      for (let j = 0; j <= 13; j++) {
        const rad = !j || j === 13 ? 7 : 4,
          theta = d / (rad + 4)
        for (let i = 0; i < 2; i++) {
          const a = theta + i * Math.PI
          r(A + j * 24 + Math.cos(a) * rad - 0.5, midY + Math.sin(a) * rad - 0.5, 2, 2, ink)
        }
      }
      if (d >= 0 && d <= B - A) {
        r(A + d - 5, Y, 10, 6, ink)
        r(A + d - 4, Y, 8, 6, '#ffab17')
        r(A + d - 3, Y, 6, 3, '#fff363')
      }
      box(r, Math.round(A + 52 * x), Y)
    }
  }
})()
