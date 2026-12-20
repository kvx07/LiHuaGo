'use strict'
// The student first decides what to compare. The second prompt narrows
// the comparison to an equation. Neither prompt contains the answer key.
const modelCoaches = {
  'P04-3': {
    first: '在同一条数轴上画出物块和带面的速度箭头。给物块单独画受力图，再在带上标出可能共速的位置。',
    boundary: '共速和离开带端，哪个先发生？若先共速，重新检查保持同速需要怎样的力。',
    clues: [
      [
        '题目问的是两者速度刚好相同之后。此时两接触面之间还在滑动吗？',
        '先不画水平摩擦力。只保留相互平衡的重力和支持力，物块能否保持带速？',
      ],
      [
        '题目要算物块对地走了多远。先分别画出物块和带面的速度随时间变化的图线。',
        String.raw`物块只在水平方向受摩擦力，$a=\mu g$。用 $v^2-v_0^2=2ax$ 算物块的位移。`,
      ],
      [
        '把带长和“从初速加速到带速所需的位移”写在同一张图上。',
        String.raw`令加速段时长为 $t_1$，用 $x_1=(v_0+v_{\rm 带})t_1/2$。只有 $x_1<L$ 时才需另算匀速段。`,
      ],
      [
        '小块从右端向左运动。先标出最左点，判断它会不会从左端滑出去。',
        '如果会折返，分别算出停止、向右加速到带速两个过程的位移。最后一段的路程从共速点量到右端。',
      ],
      [
        '出口给出了箱速。它和两次的带速相比，谁大？',
        '若全程相对滑动方向相同，比较两次摩擦力，再用速度与位移的关系判断末速。',
      ],
    ],
  },
  'C06-2': {
    first: '把两个电极分开画。先写出各自反应的粒子和产物，配平电荷后，再把电子写在正确的一侧。',
    boundary: '同是铜片，浸在稀硫酸和硫酸铜溶液中，能在表面得到电子的粒子相同吗？先看溶液成分。',
    clues: [
      [
        '铜片上有气泡。是铜片本身变成了气体，还是溶液中的粒子在铜片表面反应？',
        String.raw`写出 $\ce{2H+ + 2e- -> H2 ^}$。导线应把电子送到发生这个反应的电极。`,
      ],
      [
        '暂时遮住盐桥，只看反应开始时两杯溶液里的阳离子数量怎样改变。',
        String.raw`生成 $\ce{Zn^2+}$ 的一侧增加了正电荷。问的是哪一种离子迁入后可以抵消它。`,
      ],
      [
        String.raw`从 $\ce{Cu^2+}$ 到金属铜，每个铜离子需要几个电子？`,
        String.raw`先求 $n(\ce{Cu})=n(\ce{e-})/2$，再乘以铜的摩尔质量。`,
      ],
      [
        '画出锌失去电子的两条路径。哪条路径上的电子才能在铜片上留下可称量的证据？',
        String.raw`分别把锌的失重和铜的增重换算成物质的量，二者之差对应直接与 $\ce{H+}$ 反应的锌。`,
      ],
      [
        '先从石墨表面发生的价态变化数电子，再检查隔膜允许哪种离子通过。',
        String.raw`每生成 $1\ \mathrm{mol}$ $\ce{Zn^2+}$，溶液多出 $2\ \mathrm{mol}$ 单位正电荷。用电荷量决定一价阴离子的迁移量。`,
      ],
    ],
  },
  'P05-2': {
    first: '在抛出点画水平初速度和竖直向下的重力。分别写两行运动方程，在两行里用同一个时间。',
    boundary: '落地时间由竖直运动和落点高度共同确定。落在斜面上时，先用斜面把水平位移与落差联系起来。',
    clues: [
      [
        '先遮住水平方向，只比较两球的竖直初速度、加速度和落差。',
        '落地时再把甲的水平速度与竖直速度合成，比较两球的速率。',
      ],
      [
        '离开平台时，补给箱在竖直方向的初速度是多少？',
        String.raw`先用 $h=gt^2/2$ 求正的 $t$，再用 $x=v_0t$。`,
      ],
      [
        '第一帧拍到时，小球已经下落了一段。哪一条公式可以消去未知的竖直初速度？',
        String.raw`设相邻两帧的时间间隔为 $T$。竖直方向 $\Delta y_2-\Delta y_1=gT^2$，水平方向 $\Delta x=v_0T$。`,
      ],
      [
        '从斜面顶端连到碰撞点，把位移三角形与碰前的速度三角形分开画。',
        String.raw`碰撞点满足 $h/x=\tan\theta$，而速度方向由 $v_y/v_x$ 决定。舍去刚抛出时的解。`,
      ],
      [
        '分别标出释放瞬间和接住瞬间小车的位置。落点在两者中的哪一个？',
        String.raw`用落差定时间，再写 $v_0 t=x_{\rm 初距}+v_{\rm 车}t$。`,
      ],
    ],
  },
  'P10-3': {
    first: '给加速区、板间和板外分段标力。加速区算动能变化，板间把运动分解，出板后用出口速度画直线。',
    boundary: '先检查轨迹是否碰到极板。从两板中线平行射入时，允许的偏移量至多为半个板间距。',
    clues: [
      [
        '同一电压对等量同号电荷做的功相同。功会直接改变哪一个物理量？',
        String.raw`从静止出发，按动能定理写 $qU=\tfrac12 mv^2$。再考虑质量不同时速度会怎样。`,
      ],
      [
        '板长限制哪个方向的位移？这个方向上是否有电场力分量？',
        String.raw`先统一成米，用 $t=L/v_0$ 求板内时间。代入 $y=at^2/2$，最后换为毫米。`,
      ],
      [
        '恰好擦过出口时，粒子从中线到一块板的距离是多少？',
        String.raw`板间 $a=qU/(md)$，$t=L/v_0$。由 $v_0^2=2qU_0/m$ 消去比荷。`,
      ],
      [
        '屏上总位移有两部分。出板后已经没有电场力，竖直速度还能增加吗？',
        String.raw`先比较出板偏移量 $y$ 与 $d/2$。能出板时，板外用 $y_{\rm 外}=D\,(v_y/v_0)$。`,
      ],
      [
        '加速电压影响入板速度，偏转电压影响竖直加速度。把两项影响分开。',
        String.raw`若水平速度变为原来的 $k$ 倍，两段飞行时间均变为 $1/k$ 倍。分别比较板内 $at^2/2$ 和板外 $v_y t_{\rm 外}$。`,
      ],
    ],
  },
  'P18-2': {
    first:
      '在入射点画瞬时速度与洛伦兹力。沿力的方向量出一个半径找圆心，再沿运动方向找到第一次穿出边界的位置。',
    boundary: '轨迹半径来自垂直于磁场的速度分量。算时间要量实际走过的圆弧，不能直接拿弦长除以速率。',
    clues: [
      [
        '先按正电荷用左手定则判方向，电子的受力与它有什么关系？',
        '观察受力与速度的夹角。磁场力能否改变动能？',
      ],
      [
        '向心力由哪个力提供？题中给的是电荷量与质量的比值。',
        String.raw`由 $|q|vB=mv^2/r$ 得到半径，以米为单位算完再换算。`,
      ],
      [
        '入口和出口都在纵轴上。圆心也在这条直线上吗？',
        '标出入口处的力，沿它画一个半径。第二个交点与入口之间跨过几个半径？',
      ],
      [
        '同一个圆与右边界有两个交点。沿起始速度方向描一遍轨迹，保留先到的点。',
        String.raw`设偏转角为 $\theta$，宽度 $d=r\sin\theta$。若用角度制，在场时间是周期的 $\theta/360^\circ$。`,
      ],
      [
        '速度方向转过的角等于半径扫过的角。先画圆心与两个端点组成的三角形。',
        String.raw`弦长为 $2r\sin(\theta/2)$，弧长才是 $r\theta$，后式的 $\theta$ 要用弧度。`,
      ],
    ],
  },
  'C10-2': {
    first: '把反应物和生成物排成列。第一行填起始量，第二行按方程式的系数写变化量，相加得到平衡量。',
    boundary: '转化率比较同一种物质的消耗量和起始量。代入浓度平衡常数前要核对物态、体积和指数。',
    clues: [
      [
        '逐个圈出化学式后面的物态符号。反应中哪种物质的浓度可以改变？',
        '在高中常用的浓度平衡常数表达式中，纯固体和纯液体不列入。',
      ],
      [
        '先看生成物的系数。生成物增加的量与每种反应物减少的量相同吗？',
        String.raw`正向反应时，设消耗 $\ce{A}$ 为 $x$，则 $\ce{C}$ 增加 $2x$。转化率的分母取 $\ce{A}$ 的起始量。`,
      ],
      [
        '用给出的转化率确定反应掉多少四氧化二氮，再看能生成多少二氧化氮。',
        String.raw`先把平衡物质的量各自除以体积。按计量数写成 $K=c^2(\ce{NO2})/c(\ce{N2O4})$。`,
      ],
      [
        '令氢气的消耗量为一个未知数，将三种平衡量写在同一行。',
        String.raw`按 $1:1:2$ 写变化量。代入 $K$ 后，用 $0\le x\le 1$ 检验解，最后分别找准两个比值的分母。`,
      ],
      [
        '四种气体开始时都有，不能直接假定反应一定正向进行。',
        String.raw`先比较 $Q$ 与 $K$，再把消耗的一方写成负变化量。检验解是否会让某种物质的量为负。`,
      ],
    ],
  },
  'C18-5': {
    first: '在信息反应的前后两边圈出不变的原子团，找出新形成的键。再到目标结构上标出同一位置，反向拆分。',
    boundary: '总碳数正确仍需检查连接位置。最后正向走一遍，看试剂会不会破坏需要保留的官能团。',
    clues: [
      [
        '酰胺中，氮原子和羰基碳之间的键来自哪一步反应？',
        String.raw`沿 $\ce{C(=O)\bond{-}N}$ 断开，给酰基端补羟基，给含氮端补氢。分别数两段的碳。`,
      ],
      [
        '先圈出溴乙烷已有的两颗碳原子。引入的官能团里还有没有碳？',
        String.raw`把 $\ce{-CN}$ 中的碳标上星号，再追踪水解后星号落在哪个官能团。`,
      ],
      [
        '先把题给信息中的取代基换为苯基。题目限定的加氢范围有多大？',
        '只数侧链。把碳碳双键和醛基分别写一遍加氢前后的结构。',
      ],
      [
        '目标酯中的乙氧基已由乙醇提供。其余部分保留了什么碳骨架？',
        '从不饱和酸倒推不饱和醛，核对氧化剂能否保留碳碳双键，再判断最后一步所需的条件。',
      ],
      [
        '分别把酰胺和丙酮各自向前推一步，确定原酯的两端。',
        '氧化成丙酮的醇，羟基应在中间碳上。核对酯中与氧直接相连的是哪一个碳。',
      ],
    ],
  },
}
function learningHints(q) {
  const s = q.s
  const custom = modelCoaches[s.id]?.clues[q.level]
  const hints = custom || [q.hint, s.rule, s.trap]
  // Reduce the number of steps as the learner takes over. No solution,
  // grading rubric or wrong-answer feedback is sent to the hint panel.
  return [...new Set(hints.filter(Boolean))].slice(0, q.level > 1 ? 2 : 3)
}
function lessonMethod(s) {
  const model = modelCoaches[s.id]
  return `<div class="method-strip"><div><b>${icon('bolt', 17)}解题依据</b><strong>${esc(s.rule)}</strong></div>
      <div><b>${icon('target', 17)}适用条件与易错点</b><span>${esc(s.trap)}</span></div></div>
      ${
        model
          ? `<section class="first-move"><h3>${icon('pen', 17)}考场第一步</h3><p>${esc(model.first)}</p>
        <details><summary>换个条件，还能用吗？${icon('down', 16)}</summary><p>${esc(model.boundary)}</p>
        ${btn('动手验证' + icon('right', 15), 'go:' + tripRoute(s, 2), 'text')}</details></section>`
          : ''
      }`
}
function answerGuide(q, row) {
  const out = {
    ok: row.result === 'correct',
    skip: row.revealed && !row.value && row.value !== 0 && !row.points?.length,
    points: row.points,
    response: q.type === 'pick' ? q.ans[row.value] : row.value,
  }
  if (row.result === 'wrong') {
    const repair = repairView(q, out)?.rows.find((r) => r.focus)
    return repair?.text || ''
  }
  return correctionGuide(q, out)
}
function coachAction(s, n, i, row) {
  if (n === 1 && !i && !row.result && !row.hints && row.value == null && !complete(s)) {
    const task = s.qs.find((q) => q.level >= 2 && !won(q)) || s.qs.find((q) => !won(q))
    return `<div class="challenge-shortcut">${btn('有基础，直接验证' + icon('right', 15), 'go:' + tripRoute(s, 6, task.level), 'text muted')}</div>`
  }
  if (n !== 6 && n !== 7) return ''
  if (!row.result && !row.help && !row.hints) return ''
  if (row.result === 'grading' || (row.result === 'correct' && !row.help)) return ''
  const method = modelCoaches[s.id]
  return `<div class="quest-revisit">
    ${method && row.result ? `<p>${esc(method.first)}</p>` : ''}
    ${btn(icon('book', 16) + '回看推导', 'go:' + tripRoute(s, 4), 'text')}
    ${btn(icon('pen', 16) + '跟做一步', 'go:' + tripRoute(s, 5), 'text')}
    </div>`
}
