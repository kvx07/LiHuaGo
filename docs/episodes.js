'use strict'
// Four original stories in the review page. The reader
// can leave at any point. No game event writes to course question scores.
const islandEpisodes = (() => {
  const tex = String.raw
  const each = (list, f) => list.map(f).join('')
  const map = (x) => x !== null && typeof x === 'object' && !Array.isArray(x)
  const int = (n, max = 1e9) => Number.isSafeInteger(n) && n >= 0 && n <= max
  const keys = (x, names) =>
    map(x) && Object.keys(x).length === names.length && names.every((k) => Object.hasOwn(x, k))
  const compact = (n) => String(Number(n.toFixed(4))).replace('-', '−')
  const single = (labels, correct, advice) => ({
    kind: 'single',
    groups: [{ name: '选择一项', labels, correct, advice }],
  })
  const group = (name, labels, correct, advice) => ({ name, labels, correct, advice })
  const select = (...groups) => ({ kind: 'select', groups })
  const number = (ans, unit, diagnose) => ({
    kind: 'number',
    type: 'number',
    ans,
    unit,
    key: 'episode',
    diagnose,
  })
  const molecule = (accepted, pieces, diagnose) => ({ kind: 'molecule', accepted, pieces, diagnose })
  const join = (a, b) => Math.abs(a - b) < 1e-7
  const filled = (row) => row.status === 'solved' || row.status === 'studied'
  const solo = (row) => row.status === 'solved' && !row.misses && !row.hints && !row.reference
  const count = (record) => record.rows.filter(filled).length
  const complete = (record) => record.rows.every(filled)
  const href = (story) => 'review/' + story.sub + '/story/' + story.key
  function normalizeFormula(str) {
    return str
      .trim()
      .replace(/[！-～]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
      .replace(/[₀-₉]/g, (c) => String(c.charCodeAt(0) - 0x2080))
      .replace(/\s/g, '')
      .replace(/[—–−]/g, '-')
  }
  // Accept optional single bonds only at actual joins in each condensed formula.
  // This keeps malformed spellings like CH-3 and O-O-C out of the accepted set.
  function spellings(patterns) {
    const answers = new Set()
    for (const pattern of patterns) {
      let words = ['']
      for (const token of pattern.split(' ')) {
        words = words.flatMap((s) => (s ? [s + token, s + '-' + token] : [token]))
      }
      words.forEach((s) => answers.add(s))
    }
    return Array.from(answers)
  }
  function numeric(q, str) {
    return parseNumber(str, q.unit)
  }
  function emptyDraft(q) {
    return q.groups ? q.groups.map(() => -1) : ''
  }
  function correctDraft(q) {
    if (q.groups) return q.groups.map((g) => g.correct)
    return q.kind === 'molecule' ? q.accepted[0] : String(q.ans)
  }
  function isRight(q, v) {
    if (q.groups) return q.groups.every((g, i) => v[i] === g.correct)
    if (q.kind === 'molecule') return q.accepted.includes(normalizeFormula(v))
    const a = numeric(q, v)
    return Number.isFinite(a) && Math.abs(a - q.ans) <= Math.max(Math.abs(q.ans) * 1e-6, 1e-10)
  }
  function feedback(q, v) {
    if (q.groups) {
      const i = q.groups.findIndex((g, j) => v[j] !== g.correct)
      if (i < 0) return ''
      const g = q.groups[i]
      return typeof g.advice === 'string' ? g.advice : g.advice[v[i]]
    }
    return q.diagnose(q.kind === 'molecule' ? normalizeFormula(v) : numeric(q, v))
  }
  // Each variant has its own quantities, computed results and diagrams.
  // Mass (t), forces (kN), energy (kJ) and impulse (kN·s) use compatible factors of 1000.
  function rail(alt) {
    const m = alt ? 25 : 20,
      f = alt ? 10 : 8,
      v0 = alt ? 16 : 18,
      L = alt ? 195 : 225,
      D = alt ? 50 : 120
    const a = f / m,
      v = Math.sqrt(v0 * v0 - 2 * a * L),
      t = (v0 - v) / a
    const dec = (v * v) / (2 * D),
      brake = m * dec - f,
      heat = brake * D,
      impulse = -m * v
    const delay = alt ? 20 : 40,
      late = (brake * D) / (D - delay)
    const levels = alt ? [10, 12, 15, 20] : [4, 6, 8, 12]
    return {
      key: 'rail',
      sub: 'P',
      name: '失去动力的列车',
      place: '晨曦港口',
      crew: 'belt',
      time: 14,
      blurb: '牵引断开后，选哪一档制动，才能让车恰好停在站台标线？',
      skills: '受力、运动学、功与动量',
      vars: { m, f, v0, L, D, a, v, t, dec, brake, heat, impulse, delay, late, levels },
      data: [
        ['列车', tex`总质量 $${m}\ \mathrm{t}$，到 A 时速率为 $${v0}\ \mathrm{m/s}$`],
        ['AB', tex`水平滑行 $${L}\ \mathrm{m}$，无牵引、无制动`],
        ['BC', tex`长 $${D}\ \mathrm{m}$，从 B 起另加恒定制动力，恰停在 C`],
        ['全程', tex`水平直轨，恒定运行阻力 $${f}\ \mathrm{kN}$，向右为正`],
      ],
      note: '列车视为质点。只讨论平动，忽略车轮转动和制动响应时间。这是教学模型。',
      close: '列车稳稳停在了 C。你看，哪怕到站位置不变，晚些制动，制动器受到的考验也会大得多。',
      tasks: [
        {
          skill: 'P04-1',
          name: '画力',
          title: '牵引断开，什么力还在？',
          line: '机车刚过 A，电机就停了。车还在往右跑，是不是有个向右的力在推？',
          ask: '以整列车为对象，给 AB 段补上竖直和水平方向的外力。箭头只表示方向。',
          ...select(
            group('竖直方向', ['只有重力', '重力和支持力', '没有外力'], 1, [
              '车轮与轨道接触。把轨道拿掉，车还会保持竖直方向静止吗？',
              '',
              '合力为零时，仍可有大小相等、方向相反的两个力。',
            ]),
            group('水平方向', ['向右的牵引力', '没有外力', '向左的运行阻力', '阻力和制动力均向左'], 2, [
              '向右是速度方向。牵引电机已停，找不到施加这个推力的物体。',
              '轨道和空气造成的运行阻力贯穿两段，它不会随电机一起消失。',
              '',
              '制动装置从 B 点开始投入。先只看 AB 段。',
            ])
          ),
          cap: 'AB 段受力图。蓝色空心标记指示运动方向。',
          hints: [
            '不要把速度画成力。只画其他物体对整列车的作用。',
            '水平方向逐项核实牵引、阻力、制动。竖直方向的加速度为零。',
          ],
          steps: [
            '轨道的支持力和重力平衡。车因惯性继续向右，水平只有运行阻力，合力向左。',
            tex`$a_{AB}=-\dfrac{f}{m}=-\dfrac{${f}}{${m}}=-0.40\ \mathrm{m/s^2}$。速度向右，加速度向左，车会减速。`,
          ],
          summary: '重力与支持力平衡，水平向左的运行阻力使车减速。',
          result: 'a = −0.40 m/s²',
        },
        {
          skill: 'P02-2',
          name: '过点速度',
          title: '到 B 时还有多快？',
          line: 'B 是制动信号点。我知道两点的距离，计时器却没留下过段时间。',
          ask: '计算列车通过 B 时的速率。可用匀变速运动关系，也可以从阻力做功入手。',
          ...number(v, 'm/s', (x) =>
            x < 0
              ? '速率没有负值。先检查列车在到达 B 之前是否已经停下。'
              : join(x, v * v)
                ? '你求出了速度的平方。再开平方，并核对单位。'
                : x >= v0
                  ? '阻力做负功。B 点的速率应比进段时更小。'
                  : '把位移和时间分清。题目给的是 AB 长度，先写不含时间的速度关系。'
          ),
          cap: '在 AB 上移动列车标记，检查所取位移。核对后可读速率。',
          slider: ['从 A 出发', 0, L, L, 'm'],
          hints: [
            '没有时间时，选联系初末速度和位移的式子。',
            tex`$v_B^2-v_A^2=2a_{AB}L$，向右为正，$a_{AB}$ 是负值。`,
          ],
          steps: [
            tex`AB 段合力恒定，$a=-f/m$。由 $v_B^2-v_A^2=2aL$，得到`,
            tex`$v_B^2=${v0}^2-2\times0.40\times${L}=${v * v}\ \mathrm{m^2/s^2}$。`,
            tex`列车到 B 时仍向右运动，故 $v_B=${v}\ \mathrm{m/s}$。若不制动，仅靠阻力的总停车距离为 $${(v0 * v0) / (2 * a)}\ \mathrm{m}$，确实能到 B。`,
          ],
          result: 'B 点速率 ' + v + ' m/s',
        },
        {
          skill: 'P08-2',
          name: '选制动',
          title: '让停车点落在 C 上',
          line: '调节手柄只改变额外的制动力。运行阻力会一直帮着我们减速。',
          ask: '从 B 开始制动，选择额外制动力的大小，使列车第一次静止时恰到 C。选档后再核对停车位置。',
          ...select(
            group(
              '额外制动力',
              levels.map((k) => k + ' kN'),
              levels.indexOf(brake),
              levels.map((k) => {
                const stop = (m * v * v) / (2 * (k + f))
                if (k === brake) return ''
                return (
                  '按这一档，停车距离约为 ' +
                  Number(stop.toFixed(1)) +
                  ' m，' +
                  (stop > D
                    ? '会越过 C。相同的初动能要在更短的距离内耗尽，合阻力应更大。'
                    : '会提前停下。运行阻力也在做负功，额外制动力只承担其中一部分。')
                )
              })
            )
          ),
          cap: '从 B 起量距离。核对时显示这一档的停车点。',
          hints: [
            'BC 段内，动能从 B 点的值降到零。把两种阻力所做的功都写下来。',
            tex`用 $(f+F)D=\tfrac12 mv_B^2$ 先求合阻力，再减去运行阻力 $f$。`,
          ],
          steps: [
            tex`BC 段只有两种阻力做功。由动能定理，$-(f+F)D=0-\tfrac12 mv_B^2$。`,
            tex`$f+F=\dfrac{${m}\times${v}^2}{2\times${D}}=${f + brake}\ \mathrm{kN}$。这里质量用吨，得力的单位为千牛。`,
            tex`所以 $F=${f + brake}-${f}=${brake}\ \mathrm{kN}$。代回运动学公式，减速度大小为 $${compact(dec)}\ \mathrm{m/s^2}$，停车距离恰好等于 BC。`,
          ],
          result: '额外 ' + brake + ' kN',
        },
        {
          skill: 'P08-4',
          name: '查热量',
          title: '制动器要吸收多少热？',
          line: '检修单只登记制动器发热。空气和轨道分走的能量不能算进去。',
          ask: '按从 B 起恰停 C 的方案，若额外制动力耗散的能量全部转化为制动器内能，求这部分热量。',
          ...number(heat, 'kJ', (x) =>
            join(x, 0.5 * m * v * v)
              ? '你把 B 点的动能全记给了制动器。先扣掉运行阻力消耗的部分。'
              : join(x, f * D)
                ? '这个数是运行阻力耗散的能量。题目只问额外制动装置。'
                : x < 0
                  ? '制动力做负功，产生的热量取正值。'
                  : '只在 BC 段内，取额外制动力的大小乘它作用的距离。'
          ),
          cap: '比较 BC 段两种耗散途径。核对后条长按能量分配。',
          hints: [
            '运行阻力和额外制动力同时存在，作用的位移相同。',
            tex`$Q_{\text{制}}=FD$，注意 $1\ \mathrm{kN\cdot m}=1\ \mathrm{kJ}$。`,
          ],
          steps: [
            '运行阻力和额外制动力分别耗散能量。只取额外制动力做功的绝对值。',
            tex`制动器的热量 $Q_{\text{制}}=${brake}\times${D}=${heat}\ \mathrm{kJ}$。`,
            tex`运行阻力另耗散 $${f * D}\ \mathrm{kJ}$，两者之和为 $${0.5 * m * v * v}\ \mathrm{kJ}$，正好等于 B 点动能。`,
          ],
          result: '制动发热 ' + heat + ' kJ',
        },
        {
          skill: 'P14-1',
          name: '核冲量',
          title: '动量的改变量有方向吗？',
          line: '站台仪器记录了整个 BC 段。它报的合力冲量有正负号，我该保留哪一个？',
          ask: '向右为正，求 BC 段所受合外力的冲量，保留方向符号。注意所求是合力的冲量。',
          ...number(impulse, 'kN·s', (x) =>
            join(x, -impulse)
              ? '大小正确。初动量向右，末动量为零，末减初应是什么符号？'
              : join(x, (-brake * v) / dec)
                ? '这是额外制动力的冲量，运行阻力也要计入。'
                : '取整列车，写末动量减初动量。力乘位移是功，力乘时间才是冲量。'
          ),
          cap: '只取 BC 段。下方箭头表示动量变化方向，不表示位移。',
          hints: [
            '初动量沿正方向，停止后的动量为零。',
            tex`$I_{\text{合}}=p_C-p_B$，$1\ \mathrm{t\cdot m/s}=1\ \mathrm{kN\cdot s}$。`,
          ],
          steps: [
            tex`取向右为正。用动量定理，合力的冲量 $I_{\text{合}}=p_C-p_B$。`,
            tex`$I_{\text{合}}=0-${m}\times${v}=${impulse}\ \mathrm{kN\cdot s}$。负号表示冲量向左。`,
            tex`还可用停车时间 $t=${v / dec}\ \mathrm{s}$ 检查，$I_{\text{合}}=-(${f}+${brake})\times${v / dec}$，两种求法相符。`,
          ],
          result: '冲量 ' + compact(impulse) + ' kN·s',
        },
        {
          skill: 'P08-2',
          name: '迟刹试算',
          title: '晚制动，还能停在原处吗？',
          line: '再回放一次。这回车过了 B，只靠运行阻力又走了一段。',
          ask: tex`若在 B 后又滑行 $${delay}\ \mathrm{m}$ 才启动制动器，仍想恰停在 C，需多大的额外恒定制动力？本问允许连续调节。`,
          ...number(late, 'kN', (x) =>
            join(x, brake)
              ? '若仍用原来的力，制动距离缩短，制动力做功不足。'
              : x < brake
                ? '制动器介入更晚，却仍需耗散同样多的能量。力应比原来大。'
                : '运行阻力仍走完 BC 全段。只有额外制动力的作用距离改变了。'
          ),
          cap: 'B′ 是新的制动起点。两条线分别表示两种阻力的作用区间。',
          hints: [
            'B 点动能以及运行阻力在 BC 段的功都没变。',
            tex`原来的 $FD$ 等于现在的 $F^{\prime}(D-d)$，其中 $d$ 是延迟距离。`,
          ],
          steps: [
            tex`$B$ 点的动能不变，运行阻力在整个 BC 段仍做功 $-fD$。用动能定理得 $F^{\prime}(D-d)=FD$。`,
            tex`制动器仍需耗散 $${heat}\ \mathrm{kJ}$，作用距离只有 $${D}-${delay}=${D - delay}\ \mathrm{m}$。`,
            tex`$F^{\prime}=\dfrac{${heat}}{${D - delay}}=${late}\ \mathrm{kN}$。推迟制动增加了所需的额外制动力。`,
          ],
          result: '迟刹 ' + late + ' kN',
        },
      ],
    }
  }

  function grid(alt) {
    const peak = alt ? 1.5 : 1.2,
      sign = alt ? -1 : 1,
      E = 20 * peak,
      r = 2,
      R = alt ? 8 : 10,
      H = alt ? 8 : 15
    const limit = alt ? 22 : 19,
      Rp = (R * H) / (R + H),
      I = E / (r + Rp),
      U = I * Rp
    const i = E / (r + R),
      u = i * R,
      P = u * i,
      shaft = (E * i) / 0.8,
      duration = 100,
      W = (shaft * duration) / 1000
    const fuel = String(W)
    return {
      key: 'grid',
      sub: 'P',
      name: '海岛停电事件',
      place: '雷鸣工坊',
      crew: 'cell',
      time: 15,
      blurb: '风轮一直在转，为什么一接加热器，航标灯就熄了？',
      skills: '磁通量、闭合电路与电功率',
      vars: { peak, sign, E, r, R, H, limit, Rp, I, U, i, u, P, duration, W },
      data: [
        ['线圈', tex`$100$ 匝，各匝磁通量相同，垂直纸面向外取正。`],
        [
          '波形',
          tex`每匝磁通量由 $${-sign * peak}$ 线性变到 $${sign * peak}$，再线性返回，单位为 $\mathrm{mWb}$，两段各 $10\ \mathrm{ms}$。`,
        ],
        ['电源', tex`理想全波整流，只改变电动势的方向。等效内阻 $r=2\ \Omega$。`],
        ['并联', tex`航标灯 $R_L=${R}\ \Omega$，加热器 $R_H=${H}\ \Omega$，各有独立开关。`],
        ['保护', tex`路端电压低于 $${limit}\ \mathrm V$，保护器切断全部负载。`],
      ],
      note: '按恒定转速、纯电阻模型，忽略自感、整流损耗及波形折点处的瞬态。只分析跳闸前或复位后的稳态。',
      close: '灯光又照到了海面上。我把加热器留在断开位置，等主线路修好再接。',
      tasks: [
        {
          skill: 'P19-1',
          name: '看磁通',
          title: '先回到整流之前',
          line: '风轮没有停。这是传感器存下的一个周期。曲线过零时，感应作用也会过零吗？',
          ask: tex`只看 $0<t<10\ \mathrm{ms}$。若这段时间将线圈单独接成闭合回路，从纸面正面看，感应电流的方向如何？`,
          ...single(['逆时针', '顺时针', '过零时反向', '全段没有电流'], alt ? 0 : 1, [
            '逆时针电流产生向外的磁场。它能阻碍向外磁通量的增加吗？',
            '顺时针电流产生向里的磁场。此时向外的磁通量正在减小，应设法补偿它。',
            '反向取决于斜率是否换号。过零点两侧的斜率有变化吗？',
            '磁通量在变化，线圈又闭合。是否有电流取决于磁通量的变化率。',
          ]),
          slider: ['取样时刻', 0, 20, 5, 'ms'],
          cap: '每匝磁通量随时间变化。移动取样线，比较过零点两侧。',
          hints: [
            '只比较前半周期的两端，判断带符号的磁通量在增大还是减小。',
            '楞次定律要求感应磁场阻碍磁通量的变化，再用右手螺旋定则判断电流。',
          ],
          steps: [
            '前半周期的斜率始终为' + (alt ? '负' : '正') + '，通过零点时仍然如此。',
            alt
              ? '向外的磁通量在减小，感应磁场向外。右手拇指向外，四指沿逆时针方向。'
              : '向外的磁通量在增加，感应磁场向里。右手拇指向里，四指沿顺时针方向。',
          ],
          result: alt ? '先逆时针' : '先顺时针',
        },
        {
          skill: 'P19-1',
          name: '求电动势',
          title: '整流后能提供多大电动势？',
          line: '仪器标的是每一匝的磁通量。整流器把两个半周期的输出方向变成了一致。',
          ask: '取任意一个直线段，求理想全波整流后电源的电动势大小。',
          ...number(E, 'V', (x) =>
            join(x, E / 2)
              ? '从负峰到正峰，变化量要跨过零点。别只取单侧峰值。'
              : join(x, 0)
                ? '一整周期的净变化为零，但整流后要取每半周期电动势的大小。'
                : join(x, E / 100)
                  ? '这是单匝电动势。检查题干的线圈匝数。'
                  : '先算每匝磁通量变化量的绝对值，毫韦伯与毫秒要同步换算。'
          ),
          cap: '取图中的半个周期。对照虚线投影，读出横、纵两个变化量。',
          hints: [
            '一段直线的斜率恒定。整流只把符号统一，不会把幅值减半。',
            tex`$E=N\left|\dfrac{\Delta\Phi}{\Delta t}\right|$，$1\ \mathrm{mWb/ms}=1\ \mathrm V$。`,
          ],
          steps: [
            tex`前半周期 $|\Delta\Phi|=2\times${peak}=${2 * peak}\ \mathrm{mWb}$，用时 $10\ \mathrm{ms}$。`,
            tex`$E=100\times\dfrac{${2 * peak}}{10}=${E}\ \mathrm V$。后半周期斜率反号，整流后仍是这个值。`,
          ],
          result: 'E = ' + E + ' V',
        },
        {
          skill: 'P12-2',
          name: '查压降',
          title: '复原跳闸前的电压',
          line: '加热器刚接入，保护器就动作了。问题出在风轮，还是线路带的负载？',
          ask: '两条支路都闭合。算出保护器尚未切断负载时的路端电压，判断它是否触发了欠压保护。',
          ...number(U, 'V', (x) =>
            join(x, E)
              ? '这是电动势。接入负载后，电源的内阻上也有电压。'
              : join(x, E - U)
                ? '你算的是内电压。路端电压要从电动势中扣除它。'
                : join(x, u)
                  ? '这是只接航标灯时的路端电压。加热器与灯并联，外电阻改变了。'
                  : '先识别并联的两条支路，再把整个外电路和内阻串联求干路电流。'
          ),
          cap: '虚线框内为等效电源。电压表近似理想，跨接在电源两端。',
          hints: [
            '外电路是两电阻并联，内阻不能放进其中一条支路。',
            tex`$R_{\text{外}}=\dfrac{R_L R_H}{R_L+R_H}$，$I=\dfrac{E}{R_{\text{外}}+r}$，$U=E-Ir$。`,
          ],
          steps: [
            tex`灯与加热器并联。先求 $R_{\text{外}}=R_LR_H/(R_L+R_H)$，再把它与内阻串联。`,
            tex`外电阻 $R_{\text{外}}=${Rp}\ \Omega$，干路电流 $I=\dfrac{${E}}{${Rp}+2}=${I}\ \mathrm A$。`,
            tex`$U=${E}-${I}\times 2=${U}\ \mathrm V$，低于 $${limit}\ \mathrm V$。负载增加使内阻上的压降增大，引起欠压。`,
          ],
          result: '双支路 ' + U + ' V',
        },
        {
          skill: 'P11-2',
          name: '复位',
          title: '重设两个支路开关',
          line: '航标灯优先。把两把开关拨到复位后能稳定亮灯的位置。',
          ask: '选定两条支路的状态，让航标灯接通且端电压不低于保护阈值。核对时读取模拟电压表。',
          ...select(
            group('航标灯开关', ['断开', '闭合'], 1, '断开灯支路后，即使电压够高，灯中也没有电流。'),
            group(
              '加热器开关',
              ['断开', '闭合'],
              0,
              '两条支路同时接入时，总电流过大，内阻分压增加，电压会跌破阈值。'
            )
          ),
          cap: '开关随选择变化。问号表示尚未设定，电压读数为保护动作前的计算值。',
          hints: [
            '先保证航标灯有闭合的通路。再想怎样减小内阻上的压降。',
            tex`只接一条支路时，$U=\dfrac{ER}{R+r}$，其中 $R$ 为该支路的电阻。`,
          ],
          steps: [
            tex`断开加热器、闭合灯支路，$I_L=\dfrac{${E}}{${R}+2}=${i}\ \mathrm A$。`,
            tex`此时 $U_L=${i}\times${R}=${u}\ \mathrm V$，高于保护阈值，航标灯可以稳定工作。`,
          ],
          summary: '闭合航标灯开关，断开加热器开关。',
          result: '只接灯 ' + u + ' V',
        },
        {
          skill: 'P12-1',
          name: '算灯功率',
          title: '灯实际消耗多少电功率？',
          line: '电压恢复了。现在把账分开，线圈发热和灯消耗的功率可不能报在一起。',
          ask: '按仅接通航标灯的状态，求航标灯实际消耗的电功率。',
          ...number(P, 'W', (x) =>
            join(x, E * i)
              ? '这是电源的总功率，还包括内阻的发热功率。'
              : join(x, (E * E) / R)
                ? '灯泡两端的电压应为路端电压，不能直接套用电动势。'
                : '纯电阻灯的电流是干路电流，用灯端电压乘这个电流。'
          ),
          cap: '只接航标灯。虚线框内的能量损耗不属于灯的输入。',
          hints: ['取航标灯本身作为研究对象。', tex`$P_L=U_L I_L=I_L^2R_L$，其中 $I_L=\dfrac{E}{r+R_L}$。`],
          steps: [
            tex`仅接灯时，$I_L=E/(R_L+r)$，$U_L=I_LR_L$。`,
            tex`灯功率 $P_L=${u}\times${i}=${P}\ \mathrm W$。`,
            tex`另有内阻发热 $P_r=${i}^2\times2=${i * i * r}\ \mathrm W$。两者之和恰好是 $EI=${E * i}\ \mathrm W$。`,
          ],
          result: '灯功率 ' + P + ' W',
        },
        {
          skill: 'P12-1',
          name: '机械能',
          title: '给值班员一份能量账单',
          line: '风轮的轴也在做功。灯消耗的电能和轴输入的机械能之间，还差哪两笔？',
          ask: tex`只给灯供电，持续 $${duration}\ \mathrm s$。若发电机把轴输入机械能的 $80\%$ 转成电源总电能（含内阻发热），求轴输入的机械能。`,
          ...number(W, 'kJ', (x) =>
            join(x, (E * i * duration) / 1000)
              ? '你求出的是电源总电能。转换效率小于一，输入机械能应更大。'
              : join(x, (P * duration) / 800)
                ? '只从灯耗电量反推漏掉了内阻发热。效率的分子是电源总电能。'
                : '先由电动势和电流求总电功率。再核对效率在分子还是分母，最后看能量单位。'
          ),
          cap: '沿轴、等效电源和灯的顺序追踪能量。核对后可比较各段功率。',
          hints: [
            '机械损失和内阻损失分属两段，不要重复扣除或漏掉。',
            tex`$\eta=\dfrac{EIt}{W_{\text{轴}}}$。焦耳换千焦需除以 $1000$。`,
          ],
          steps: [
            tex`效率定义为总电能与轴输入机械能之比，故 $W_{\text{轴}}=EIt/\eta$。`,
            tex`电源总功率 $EI=${E * i}\ \mathrm W$，轴功率 $P_{\text{轴}}=\dfrac{${E * i}}{0.80}=${shaft}\ \mathrm W$。`,
            tex`$W_{\text{轴}}=${shaft}\times${duration}\ \mathrm J=${fuel}\ \mathrm{kJ}$。灯耗能、内阻热和机械损失相加可以复核。`,
          ],
          result: '轴输入 ' + fuel + ' kJ',
        },
      ],
    }
  }

  function spring(alt) {
    const iron = alt ? 0.04 : 0.02,
      mg = alt ? 3 : 1,
      trace = alt ? 8 : 5,
      low = 14 - (38 - trace) / 3,
      high = 14 - (11 - mg) / 2
    const amount = iron * 100,
      ox = amount / 2
    return {
      key: 'spring',
      sub: 'C',
      name: '被污染的水源',
      place: '潮汐研究所',
      crew: 'tower',
      time: 16,
      blurb: '山沟流来含铁的酸水。先查成分，再为处理池划出可用的 pH 范围。',
      skills: '离子检验、氧化还原与沉淀平衡',
      vars: { iron, mg, trace, low, high, amount, ox },
      data: [
        [
          '样品',
          tex`矿区来水已隔离。新鲜酸性样品含镁，可能含 $\ce{Fe^{2+}}$、$\ce{Fe^{3+}}$ 和 $\ce{SO4^{2-}}$。`,
        ],
        ['检验', '用独立小份样液。按题设不考虑其他离子对显色或沉淀的干扰。'],
        ['处理', tex`另取 $100\ \mathrm{mL}$ 样品，总铁浓度 $${iron.toFixed(3)}\ \mathrm{mol/L}$。`],
        ['目标', tex`使游离 $\ce{Fe^{3+}}$ 浓度不高于 $10^{-${trace}}\ \mathrm{mol/L}$，镁保持未饱和。`],
      ],
      note: '仅作封闭的实验推演，所有检测均设有空白对照。单项指标达标不能证明可饮用。',
      close: '原水和滤液都已经封存。我把合适的 pH 范围交给检验员复核了，取水口还要等完整的水质报告。',
      tasks: [
        {
          skill: 'C01-3',
          name: '选试剂',
          title: '先排除试剂带来的假象',
          line: '水样只有一小瓶。要查硫酸根，我能随便选一种酸，再加沉淀剂吗？',
          ask: '在独立小份样品中先加酸，确认无沉淀，再用氯化钡检验。应该选哪种酸？出现什么现象才支持存在硫酸根？',
          ...select(
            group('先加入', ['稀硫酸', '稀盐酸', '硫酸钠溶液'], 1, [
              '试剂带入的硫酸根也会沉淀。想想没有硫酸根的空白水样会怎样。',
              '',
              '硫酸钠既不满足加酸的要求，又会带入待检离子。',
            ]),
            group('加氯化钡后', ['放出气泡', '只有溶液变红', '有白色沉淀'], 2, [
              '硫酸钡是难溶固体。这里的净离子反应有气态产物吗？',
              '红色配合物可用于另一项离子检验。这里要找钡离子和硫酸根结合的证据。',
              '',
            ])
          ),
          cap: '选择试剂与预测现象。核对前右管只展示你的预测。',
          hints: [
            '检验某离子时，先问加入的试剂会不会直接带入这种离子。',
            tex`$\ce{Ba^{2+}}$ 与 $\ce{SO4^{2-}}$ 结合所得物质难溶于水和稀盐酸。`,
          ],
          steps: [
            tex`独立取样，加稀盐酸未出现沉淀，再加 $\ce{BaCl2}$ 溶液，观察到白色沉淀。`,
            tex`$\ce{Ba^{2+} + SO4^{2-} -> BaSO4 v}$。试剂空白无沉淀，原样中存在硫酸根。`,
          ],
          summary: '先加稀盐酸，确认无沉淀，再加氯化钡溶液，有白色沉淀。',
          result: '检出硫酸根',
        },
        {
          skill: 'C03-1',
          name: '认铁价',
          title: '两份样品为什么只红了一份？',
          line: '我把相同的两份水样并排摆好，只改变显色前有没有氧化这一步。',
          ask: tex`甲直接加 $\ce{KSCN}$ 无明显红色。乙先充分氧化，除去剩余氧化剂后加同量 $\ce{KSCN}$，显红色。依据这组对照，哪项结论最严谨？`,
          ...single(
            ['原样一定完全不含三价铁', '原样有二价铁，三价铁未检出', '原样只有三价铁', '显红色证明含硫酸根'],
            1,
            [
              '不显色也可能是浓度低于检出限。别把“未检出”写成“绝不存在”。',
              '',
              '若原样只有三价铁，氧化处理为什么能让显色出现？',
              '硫氰酸根与三价铁显色。硫酸根的证据来自另一份独立水样。',
            ]
          ),
          cap: '左管直接显色，右管先氧化后显色。颜色深浅不用于估算浓度。',
          hints: [
            '把甲作为对照。先想 KSCN 主要检验哪一种铁离子。',
            '乙管在氧化后多出了能显红色的铁离子，它应当由哪种原有粒子转化而来？',
          ],
          steps: [
            tex`甲未显红，只能说明未检出 $\ce{Fe^{3+}}$。乙显红，说明氧化后有可检出的 $\ce{Fe^{3+}}$。`,
            tex`两份试样的差别来自 $\ce{Fe^{2+} -> Fe^{3+} + e^-}$。原样中存在二价铁。`,
          ],
          result: '检出 Fe²⁺',
        },
        {
          skill: 'C01-4',
          name: '配平',
          title: '把氧化过程写成离子方程式',
          line: '先把铁都转为同一价态，再讨论沉淀。一分子过氧化氢到底能收几个电子？',
          ask: tex`酸性条件下用 $\ce{H2O2}$ 氧化 $\ce{Fe^{2+}}$，还原产物为水。固定过氧化氢的系数为 1，按图补全其余系数。`,
          ...select(
            group(
              '两侧铁离子各',
              ['1', '2', '3'],
              1,
              '过氧化氢中有两个负一价的氧，每个氧变为负二价。先算它们合计得到多少电子。'
            ),
            group(
              '左侧 H⁺',
              ['0', '1', '2', '4'],
              2,
              '比较左右总电荷。每个二价铁升为三价，等号右侧就多一个单位正电荷。'
            ),
            group('右侧 H₂O', ['1', '2', '3', '4'], 1, '左侧单个过氧化氢含两个氧。右侧的氧都去了哪里？')
          ),
          cap: '上下两行分别为反应物和产物。选系数，检查原子数和电荷。',
          hints: [
            '用化合价变化先确定铁的系数，最后补酸和水。',
            tex`$\ce{H2O2 + 2H+ + 2e^- -> 2H2O}$。每个 $\ce{Fe^{2+}}$ 只失去一个电子。`,
          ],
          steps: [
            tex`铁共失去两个电子，过氧化氢中两个氧共得到两个电子。`,
            tex`$\ce{2Fe^{2+} + H2O2 + 2H+ -> 2Fe^{3+} + 2H2O}$。两侧总电荷均为 $+6$，氢原子数均为 4。`,
          ],
          summary: '两侧铁离子、左侧氢离子、右侧水的系数均为 2。',
          result: '铁与氧化剂 2∶1',
        },
        {
          skill: 'C02-3',
          name: '算用量',
          title: '总铁折合多少氧化剂？',
          line: '样品台的标签写的是整个水样的体积，检验取走的那两小管另计。',
          ask: tex`另取题给的 $100\ \mathrm{mL}$ 样品，按铁最初全部为二价计，酸足量。忽略分解和副反应，求理论需要的 $\ce{H2O2}$ 物质的量。`,
          ...number(ox, 'mmol', (x) =>
            join(x, amount)
              ? '这是样品中二价铁的物质的量。一个过氧化氢分子能够接受几个电子？'
              : join(x, ox / 1000)
                ? '数值像是以摩尔为单位算出的。题目要毫摩尔。'
                : '先把浓度和体积换成铁的物质的量，再按得失电子数换算。'
          ),
          cap: '每小球代表 1 mmol 铁离子。核对后按电子数配对。',
          hints: [
            '体积用毫升，浓度用摩尔每升，两者相乘的数值就是毫摩尔数。',
            tex`$2n(\ce{H2O2})=n(\ce{Fe^{2+}})$。`,
          ],
          steps: [
            tex`$n(\ce{Fe^{2+}})=${iron.toFixed(3)}\times100=${amount}\ \mathrm{mmol}$。`,
            tex`故 $n(\ce{H2O2})=${amount}\div2=${ox}\ \mathrm{mmol}$。这是题设下的理论值。`,
          ],
          result: ox + ' mmol H₂O₂',
        },
        {
          skill: 'C11-5',
          name: '定范围',
          title: '铁达标，镁又不饱和',
          line: '我想把 pH 一直往高调，铁就能除得更干净。这样会不会把镁也沉下来？',
          ask: tex`氧化完全后，在 $25\,^\circ\mathrm C$ 调 pH。设 $K_{\mathrm{sp}}[\ce{Fe(OH)3}]=10^{-38}$，$K_{\mathrm{sp}}[\ce{Mg(OH)2}]=10^{-11}$，调节前 $c(\ce{Mg^{2+}})=10^{-${mg}}\ \mathrm{mol/L}$。忽略体积变化、配位和其他平衡，选出完整范围。`,
          ...select(
            group(
              '下限 pH',
              ['2', '3', '4', '5'],
              low - 2,
              '铁已形成沉淀。把铁离子的目标浓度代入溶度积，氢氧根的浓度要取三次方。'
            ),
            group(
              '上限 pH',
              ['8', '9', '10', '11'],
              high - 8,
              '以镁恰好饱和为边界，氢氧根的指数为二。再将 pOH 换成 pH。'
            ),
            group('可取的边界', ['两端都取', '只取下限', '只取上限', '两端都不取'], 1, [
              '“未饱和”要求镁的离子积严格小于溶度积。',
              '',
              '铁浓度允许等于目标值，镁却必须未饱和。',
              '下限对应铁浓度恰好等于目标，仍满足要求。',
            ])
          ),
          cap: '把两个临界 pH 标在数轴上。实心点表示包含端点，空心点表示不含。',
          hints: [
            '两条约束分开列。铁用沉淀平衡限制残余浓度，镁用离子积判断是否饱和。',
            tex`铁要求 $c^3(\ce{OH^-})\ge 10^{-${38 - trace}}$，镁要求 $c^2(\ce{OH^-})<10^{-${11 - mg}}$。浓度以 $\mathrm{mol/L}$ 计。`,
          ],
          steps: [
            tex`目标低于总铁浓度，必须形成沉淀。此时 $c(\ce{Fe^{3+}})c^3(\ce{OH^-})=10^{-38}$。以下浓度都以 $\mathrm{mol/L}$ 计。`,
            tex`铁的残余浓度不高于 $10^{-${trace}}\ \mathrm{mol/L}$，要求 $c(\ce{OH^-})\ge10^{-${14 - low}}\ \mathrm{mol/L}$，故 $\mathrm{pH}\ge${low}$。`,
            tex`镁须未饱和，$10^{-${mg}}c^2(\ce{OH^-})<10^{-11}$，要求 $c(\ce{OH^-})<10^{-${14 - high}}\ \mathrm{mol/L}$，故 $\mathrm{pH}<${high}$。合并得 $${low}\le\mathrm{pH}<${high}$。`,
          ],
          summary: low + ' ≤ pH < ' + high,
          result: low + ' ≤ pH < ' + high,
        },
        {
          skill: 'C24-2',
          name: '复核',
          title: '如何证明处理有效？',
          line: '过滤后看着已经很清了。能不能凭滤液颜色直接出一份合格报告？',
          ask: '检验目标是处理后液相中三价铁是否达标。应在何处取样，如何判定？题设仪器能定量测出目标附近的浓度。',
          ...select(
            group('取样', ['未过滤的悬浊液', '重新溶解滤渣', '过滤后的清液'], 2, [
              '悬浊液中的沉淀会混入检测，失去区分已除铁和残留铁的意义。',
              '滤渣中的铁是分离出去的部分，并非滤液的残留量。',
              '',
            ]),
            group('判定', ['肉眼无色即达标', '定量测铁并比较限值', '只测沉淀质量'], 1, [
              '人眼对颜色有检出限。无色不能推出浓度低于规定限值。',
              '',
              '收集、洗涤和称量中的损失会影响间接结果。目标量是滤液的残余浓度。',
            ])
          ),
          cap: '图示分离后的两个去向，选择与指标对应的样品。',
          hints: [
            '目标是处理后仍留在液相里的铁，先排除已经析出的固体。',
            '定性反应阴性不等于定量达标。应使用检出限足够低、经过校准的方法。',
          ],
          steps: [
            '先过滤分离氢氧化铁沉淀，再取滤液。在相同条件下用空白及标准样品校准，定量测定并与目标值比较。',
            '检测这一项只能评价本次试验的除铁效果。恢复供水还需要专业机构完成全套水质检验。',
          ],
          summary: '取滤液，定量测出残余三价铁的浓度并与限值比较。',
          result: '滤液定量复核',
        },
      ],
    }
  }

  function routeBook(alt) {
    const n = alt ? 4 : 3,
      d = alt ? 2 : 1,
      R = alt ? '(CH3)2CH' : 'CH3CH2',
      D = alt ? 'CH3CH2' : 'CH3'
    const a = R + 'CH2OH',
      b = R + 'CHO',
      c = R + 'COOH',
      ester = R + 'COO' + (alt ? 'CH2CH3' : 'CH3')
    const fa = alt ? 'C4H10O' : 'C3H8O',
      name = alt ? '乙醇' : '甲醇',
      alkyl = alt ? '乙' : '甲'
    const acid = alt ? '2-甲基丙酸' : '丙酸',
      M = 14 * n + 32,
      Me = 14 * (n + d) + 32,
      isolated = alt ? 8.7 : 7.04
    const pct = Math.round((isolated / (0.1 * Me)) * 100)
    const tails = alt ? ['CH(CH3)2', 'CH(CH3) CH3'] : ['CH2 CH3', 'C2H5']
    const head = alt ? ['(CH3)2 CH', 'CH3 CH(CH3)'] : ['CH3 CH2', 'C2H5']
    const acids = spellings([
      ...head.flatMap((h) => [h + ' COOH', h + ' CO OH', h + ' C(=O) OH']),
      ...tails.flatMap((t) => ['HOOC ' + t, 'HO C(=O) ' + t]),
    ])
    const alkoxy = alt ? ['CH2 CH3', 'C2H5'] : ['CH3'],
      reverse = alt ? ['CH3 CH2', 'C2H5'] : ['CH3']
    const esters = spellings([
      ...head.flatMap((h) => alkoxy.flatMap((t) => [h + ' COO ' + t, h + ' CO O ' + t, h + ' C(=O) O ' + t])),
      ...tails.flatMap((t) =>
        reverse.flatMap((h) => [h + ' OOC ' + t, h + ' O CO ' + t, h + ' O C(=O) ' + t])
      ),
    ])
    return {
      key: 'route',
      sub: 'C',
      name: '遗失的反应路线',
      place: '翡翠温室',
      crew: 'tower',
      time: 16,
      blurb: '找回香料合成记录，用一颗做了标记的氧追踪酯键。',
      skills: '官能团、结构简式与酯化',
      vars: { alt, n, d, a, b, c, ester, D, fa, name, acid, M, Me, isolated },
      data: [
        ['原料 A', tex`分子式 $\ce{${fa}}$，开链饱和一元醇。` + (alt ? '碳骨架有支链。' : '')],
        ['线索 B', 'A 氧化得到 B，B 可发生银镜反应。'],
        ['线索 C', tex`B 再氧化得到 C，C 与 $\ce{NaHCO3}$ 溶液反应放出 $\ce{CO2}$。`],
        ['目标 E', 'C 与' + name + '（D）在酸催化下加热，得到香料 E 和水。'],
      ],
      note: '两次氧化均不改变碳骨架。只考虑题设的主要有机产物，各字母代表一种物质。',
      close: '配方册补齐了。我在酯键旁记下了氧的去向，下次碰到陌生的醇也能从这里入手。',
      tasks: [
        {
          skill: 'C18-3',
          name: '定突破口',
          title: '先从哪条证据入手？',
          line: '记录本浸了水，结构式全花了。我还记得，第二只试管的内壁像镜子一样亮。',
          ask: '结合 A 的类别和氧化条件，B 分子里哪一种结构最能解释银镜现象？',
          ...single(
            [tex`酮羰基 $\ce{-CO-}$`, tex`醛基 $\ce{-CHO}$`, tex`醇羟基 $\ce{-OH}$`, tex`酯基 $\ce{-COO-}$`],
            1,
            [
              '酮也有碳氧双键。但本题的简单饱和酮不能发生银镜反应。',
              '',
              '羟基是原料醇的官能团。氧化后试剂检出的是哪一个能继续被氧化的结构？',
              '含甲酸结构的某些酯能还原银氨溶液，但题给 B 是一元醇保持骨架的氧化产物。',
            ]
          ),
          cap: '根据银镜和前后转化判断 B。银色内壁示意析出的金属银。',
          hints: [
            '先限定 B 的来源，再用现象缩小范围。开链饱和一元醇保持骨架氧化，可能得到醛或酮。',
            '若 B 中的羰基碳仍连着氢，就可以继续被氧化为羧酸。',
          ],
          steps: [
            '在本题限定的醛和酮之间，银镜现象支持醛。还原出的金属银附在洁净管壁上。',
            tex`B 的末端是 $\ce{-CHO}$。这也解释了为什么 B 继续氧化可得到与碳酸氢钠放出气体的 C。`,
          ],
          result: 'B 有醛基',
        },
        {
          skill: 'C18-2',
          name: '接羟基',
          title: '把羟基接回 A 的碳骨架',
          line: '把羟基挪到中间，分子式一点都没变。可氧化以后，还是同一种产物吗？',
          ask: '保持原料碳骨架不变。选定一个碳，用羟基替换它上面的一个氢，使 A 能按题设氧化为 B。等价位置只列一个。',
          ...select(
            group(
              '羟基接在',
              alt ? ['中心的碳', '任一末端碳'] : ['任一末端碳', '中间的碳'],
              alt ? 1 : 0,
              alt
                ? '中心碳已连三个碳。再接羟基后，它还有可供脱去的氢吗？'
                : '若接在中间，氧化后羰基两边都是碳，得到的是酮，不能解释银镜。'
            )
          ),
          cap: '骨架沿纸面展开，碳上的氢按四价补足。点选位置可改变结构。',
          hints: [
            '从 B 倒推。醛基碳与几个碳直接相连？',
            tex`$\ce{-CH2OH}$ 失去两个氢后形成 $\ce{-CHO}$。碳骨架不变。`,
          ],
          steps: [
            tex`羟基应接在末端碳上，得到伯醇 $\ce{${a}}$。`,
            tex`酮的羰基碳连接两个碳，而醛基碳连接一个碳和一个氢。本题的 B 为 $\ce{${b}}$。`,
          ],
          result: alt ? 'A 为 2-甲基-1-丙醇' : 'A 为 1-丙醇',
        },
        {
          skill: 'C18-2',
          name: '看断键',
          title: '哪两个氢离开原来的位置？',
          line: '有人在反应式旁边把整个羟基划掉了。我想先把氧的去向弄清楚。',
          ask: '由 A 催化氧化为 B，比较反应前后有机分子的连接关系。两个氢原来分别连在哪些原子上？碳氧键怎样变化？',
          ...select(
            group('两个氢的来源', ['同一个碳上两个氢', '邻近两个碳各一个氢', '羟基和连羟基的碳各一个氢'], 2, [
              '这样会留下羟基上的氢。醛基里的氧还连着氢吗？',
              '从相邻两个碳各脱去一个氢通常应关注碳碳键变化，这里生成了羰基。',
              '',
            ]),
            group('原来的碳氧键', ['单键变双键', '断开，氧离开', '仍是单键'], 0, [
              '',
              'B 中的醛基仍含氧。对照原料与产物的连接关系。',
              '醛基中的碳与氧之间除了 σ 键还应有一个 π 键。',
            ])
          ),
          cap: 'R 代表不变的烃基。比较醇和醛的局部结构，图中不表示空间角度。',
          hints: [
            '对照氧原子的成键。原来的氧接一个碳和一个氢。',
            '比较末端碳在两种分子中连接的氢原子数，碳的总键级仍为四。',
          ],
          steps: [
            tex`A 端基为 $\ce{-CH2OH}$，B 端基为 $\ce{-CHO}$。羟基氢和羟基所在碳上的一个氢分别移去。`,
            tex`原来的 $\ce{C-O}$ 单键变成 $\ce{C=O}$ 双键。醇失去两个氢，发生氧化反应。`,
          ],
          summary: '羟基及与羟基相连的碳各失去一个氢，碳氧单键变为双键。',
          result: '醇氧化为醛',
        },
        {
          skill: 'C18-5',
          name: '写出 C',
          title: '从气泡判断 C 的末端',
          line: '加入碳酸氢钠时，导管口持续冒泡。我的草稿上把末端写成了羟基，能解释吗？',
          ask: '按给定的碳骨架和反应关系，写出 C 的结构简式。可点选基团拼写，支链用括号。',
          ...molecule(acids, ['CH₃', 'CH₂', 'CH', '(', ')', '₂', 'CHO', 'COOH', 'OH', 'HOOC'], (s) =>
            s.endsWith('CHO')
              ? '这是 B 的末端。它又经历了一次氧化。'
              : s.endsWith('OH') && !s.endsWith('COOH')
                ? '只有醇羟基时，不能解释碳酸氢钠溶液中放出的二氧化碳。'
                : '检查是否保留了原碳骨架。羧基中的碳就是原来醛基的碳，不能再多加一个碳。'
          ),
          cap: '只画末端参与的反应，R 不变。气体来自加入的碳酸氢钠。',
          hints: [
            '能从碳酸氢钠中置换出二氧化碳，提示 C 的酸性强于碳酸。',
            tex`将 B 的 $\ce{-CHO}$ 氧化为 $\ce{-COOH}$，其他部分原样保留。`,
          ],
          steps: [
            tex`C 是${acid}，结构简式为 $\ce{${c}}$。`,
            tex`净反应为 $\ce{RCOOH + HCO3^- -> RCOO^- + CO2 ^ + H2O}$。成气的碳来自碳酸氢根，不会使烃基少一个碳。`,
          ],
          result: 'C 为' + acid,
        },
        {
          skill: 'C07-2',
          name: '标记氧',
          title: '标记的氧到了哪里？',
          line: '用氧同位素给另一瓶醇做个记号，沿连接关系追踪，就知道酯键怎样拼了。',
          ask: tex`另做示踪实验，只把 D（${name}）的羟基氧换为 $^{18}\mathrm O$。按高中常见酯化模型，忽略同位素交换。给标记氧选择去处。`,
          ...select(
            group('标记进入', ['酯的羰基氧', '酯的单键氧', '生成的水'], 1, [
              '羰基氧已经在羧酸中。关注 D 中的碳氧键是否断开。',
              '',
              '醇失去的是羟基上的氢，羧酸提供形成水所需的羟基。',
            ])
          ),
          cap: 'R 为酸的烃基，R′ 为醇的烃基。选位置，把标记移到相应产物。',
          hints: [
            '分别找形成水需要的一个羟基和一个氢。',
            '通常将酯化概括为酸脱羟基、醇脱氢。醇的烃基仍与原来的氧相连。',
          ],
          steps: [
            '按题设，D 的碳氧单键保留。标记氧仍然连着醇的烃基，又和羧酸的羰基碳形成单键。',
            '酯中的羰基氧来自酸，水中的氧也来自酸。换用普通醇，连接顺序不变。',
          ],
          result: '标记在单键氧',
        },
        {
          skill: 'C18-5',
          name: '拼出 E',
          title: '补全最后一个结构简式',
          line: '架子上有两种香料，分子式一样。我得靠酯键两侧的结构把它们分开。',
          ask:
            '回到未标记的原路线。写出 C 与' +
            name +
            '酯化所得 E 的结构简式。允许从两端书写，写清酯键两边分别接什么。',
          ...molecule(esters, ['CH₃', 'CH₂', 'CH', '(', ')', '₂', 'COO', 'OOC', 'OH', 'O'], (s) =>
            s.endsWith('COOH')
              ? '还保留着羧酸末端。用醇提供的烷氧基替换酸的羟基。'
              : !/COO|OOC|OCO/.test(s)
                ? '请把酯基的位置写清楚，只给出分子式不能确定连接顺序。'
                : '羰基碳连着原来酸的烃基，另一侧的单键氧连着' + name + '的烃基。再检查碳数和支链。'
          ),
          cap: '图中用 C 表示羧酸。可点选基团键依次拼写，核对后显示完整连接。',
          hints: [
            '把酸的羧基和醇的羟基圈出来，分清两个烃基的来源。',
            tex`从酸的一侧写成 $\ce{RCOOR'}$，其中 $\ce{R'}$ 来自${name}。`,
          ],
          steps: [
            tex`从酸的一端写，E 为 $\ce{${ester}}$，即${acid}${alkyl}酯。`,
            tex`共 $${n + d}$ 个碳，两个氧。产物分子式为 $\ce{C${n + d}H${2 * (n + d)}O2}$，仅分子式相同还不能确定结构。`,
          ],
          result: 'E 为' + acid + alkyl + '酯',
        },
        {
          skill: 'C16-3',
          name: '核产率',
          title: '最后一页是产率记录',
          line: '天平只称了分离后的纯酯。原料里过量的醇，要算进理论产量吗？',
          ask: tex`取 $${(M / 10).toFixed(2)}\ \mathrm g$ 纯 C，与过量的 D 酯化。分离后得到纯 E $${isolated.toFixed(2)}\ \mathrm g$，求分离产率。相对原子质量取 H 为 1、C 为 12、O 为 16。`,
          ...number(pct, '%', (x) =>
            join(x, pct / 100)
              ? '你算的是小数形式。输入框已标出百分号，填写百分号前的数。'
              : x > 100
                ? '产率超过百分之百。重新检查理论产量是否按酯的摩尔质量计算。'
                : '先用酸的质量求物质的量，按一比一折算成理论酯的量，最后换成质量。'
          ),
          cap: '酸是限量原料。核对后可比较理论产量和实际所得的纯酯。',
          hints: [
            '以不足量的原料 C 为基准，每摩尔酸理论上生成一摩尔酯。',
            '酸与醇的摩尔质量之和，减去一摩尔水的质量，得到酯的摩尔质量。',
          ],
          steps: [
            tex`过量的醇保证酸是限量原料。每摩尔酸理论上生成一摩尔酯，酯的摩尔质量为酸与醇的摩尔质量之和再减去水的摩尔质量。`,
            tex`$M_C=${M}\ \mathrm{g/mol}$，$n_C=\dfrac{${(M / 10).toFixed(2)}}{${M}}=0.100\ \mathrm{mol}$。$M_E=${Me}\ \mathrm{g/mol}$。`,
            tex`理论上得酯 $${(Me / 10).toFixed(2)}\ \mathrm g$。产率 $=\dfrac{${isolated.toFixed(2)}}{${(Me / 10).toFixed(2)}}\times100\%=${pct}\%$。`,
          ],
          result: '分离产率 ' + pct + '%',
        },
      ],
    }
  }

  // Hand-pixelled site vignettes. The same painted location appears at the
  // review desk, on site and after the incident. No numerical data lives here.
  const scenes = new Map()
  function scene(story, restored = false) {
    const id = story.key + Number(restored)
    if (scenes.has(id)) return scenes.get(id)
    const {
      sheet,
      paint,
      coast,
      random,
      pineTree,
      night,
      outline,
      slate,
      steel,
      silver,
      beam,
      surf,
      mint,
      foam,
      orange,
      red,
      ivory,
      copper,
      cider,
      shadow,
      pine,
      jade,
      leaf,
    } = shoreInk
    const { lamp, wire, platform, dock, crate, rocks, bush, cottage, lighthouse, beacon, trawler, gulls } =
      harborProps
    const w = 344,
      h = 136,
      b = paint(sheet(w, h)),
      { r, pt, line, oval, poly, fade, glow, alpha, layer } = b
    const seed = { rail: 3149, grid: 7301, spring: 9027, route: 3188 }[story.key]
    const rand = random(seed),
      theme = { rail: 'amber', grid: 'moon', spring: 'day', route: 'storm' }[story.key]
    const { pal } = coast(b, {
      theme,
      seed,
      horizon: story.key === 'grid' ? 81 : 75,
      sunR: 13,
      sunX: { rail: 0.62, grid: 0.41, spring: 0.67, route: 0.63 }[story.key],
      sunY: 0.44,
      city: story.sub === 'P',
    })
    const post = (x, y, c = silver) => {
      r(x - 1, y, 4, 49, outline)
      r(x, y, 1, 46, c)
      r(x - 5, y, 12, 2, slate)
      for (const a of [-4, 4]) r(x + a, y - 2, 2, 3, steel)
    }
    function character(key, x, y, right = true) {
      const sprite = dockArt.player(key, 0, false, restored ? 1 : 0)
      layer(sprite, x, y - sprite.height, right ? 1 : -1)
    }
    function blossom(x, y, sz, c = '#ffb787') {
      oval(x, y, sz + 1, sz + 1, '#692f40')
      for (const [u, v] of [
        [0, -1],
        [1, 0],
        [0, 1],
        [-1, 0],
      ])
        oval(x + u * sz, y + v * sz, sz - 1, sz - 1, c)
      pt(x, y, ivory)
      pt(x - 1, y, beam)
    }
    if (story.key === 'rail') {
      // Copper railcar on the approach to the iron pier.
      rocks(b, 331, 64, 106, 33, pal)
      cottage(b, 302, 68, 29, 23, true, 1)
      pineTree(b, 293, 66, 23, slate, steel)
      trawler(b, 215, 118, 1, true)
      gulls(b, 13, 128, 28, 0.8)
      for (let x = -13; x < w; x += 79) {
        post(x, 33, steel)
        wire(b, x, 30, x + 79, 30, 5)
        wire(b, x, 35, x + 79, 35, 5, slate)
        r(x, 33, 1, 7, beam)
      }
      for (let x = 13; x < w; x += 82) {
        r(x, 85, 18, 55, outline)
        r(x + 3, 88, 4, 48, steel)
        r(x + 7, 88, 7, 48, slate)
        for (let j = 0; j < 3; j++) {
          r(x - 4, 100 + j * 14, 26, 4, night)
          r(x - 3, 101 + j * 14, 22, 1, silver)
        }
      }
      for (let x = 0; x < w; x += 41) {
        for (const [u, v] of [
          [0, 20],
          [41, 20],
        ]) {
          line(x + u, 88, x + v, 103, night, 4)
          line(x + u, 88, x + v, 103, '#855147', 2)
          line(x + u, 88, x + v, 103, cider)
        }
        r(x, 104, 41, 3, night)
        r(x, 104, 41, 1, copper)
      }
      platform(b, 0, 83, w, true)
      for (let i = 0; i < 43; i++) r(i * 8 + 1, 80, 6, 3, '#573a40')
      r(0, 78, w, 3, outline)
      r(0, 78, w, 1, foam)
      const origin = restored ? 78 : 21
      for (let i = 0; i < 2; i++) {
        const x = origin + i * 89
        r(x - 2, 71, 90, 4, night)
        for (const a of [13, 21, 64, 72]) {
          oval(x + a, 74, 5, 5, night)
          oval(x + a, 74, 3, 3, steel)
          pt(x + a, 73, ivory)
        }
        r(x, 49, 86, 24, night)
        r(x + 2, 46, 80, 28, night)
        r(x + 5, 44, 74, 3, outline)
        r(x + 5, 44, 74, 1, silver)
        r(x + 21, 42, 24, 3, slate)
        r(x + 22, 41, 22, 1, mint)
        r(x + 2, 49, 82, 22, '#b44339')
        r(x + 2, 49, 82, 15, '#fee1a0')
        r(x + 4, 47, 77, 2, '#d9814b')
        r(x + 4, 47, 77, 1, beam)
        r(x + 2, 64, 82, 2, '#f4854d')
        r(x + 2, 69, 82, 2, '#763d40')
        for (let k = 0; k < 7; k++) {
          const u = x + 5 + k * 11
          r(u, 52, 9, 9, outline)
          r(u + 1, 53, 7, 7, '#9d5943')
          r(u + 1, 53, 7, 5, '#f8ab56')
          r(u + 1, 53, 6, 3, '#ffe095')
          r(u + 4, 53, 1, 7, copper)
          if (k === 1 || k === 5) {
            r(u - 1, 50, 11, 22, outline)
            r(u, 51, 9, 20, cider)
            r(u + 1, 53, 7, 8, '#315468')
            r(u + 1, 53, 6, 3, '#78aabb')
            pt(u + 7, 65, ivory)
          }
        }
        if (i === 1) {
          r(x + 72, 50, 12, 12, outline)
          r(x + 74, 51, 9, 9, steel)
          r(x + 74, 51, 9, 4, surf)
          line(x + 75, 58, x + 82, 52, mint)
          r(x + 84, 62, 3, 4, beam)
          r(x + 85, 63, 2, 2, ivory)
          glow(x + 87, 64, 10, beam, 0.55)
        }
      }
      const light = restored ? '#66fec5' : '#ff7448'
      r(270, 38, 3, 41, night)
      r(265, 30, 13, 23, outline)
      r(267, 29, 9, 25, night)
      oval(271, 36, 3, 3, restored ? slate : light)
      oval(271, 46, 3, 3, restored ? light : slate)
      glow(271, restored ? 46 : 36, 10, light, 0.6)
      dock(b, 278, 96, 72, 38, true)
      crate(b, 320, 96, 16, 'teal')
      character('belt', 295, 96, false)
      bush(b, 329, 129, 18, rand, pal)
      bush(b, 8, 131, 13, rand, pal)
    } else if (story.key === 'grid') {
      // The lighthouse is the priority load. Its beam only returns at the end.
      rocks(b, 275, 90, 130, 32, pal, 4205)
      rocks(b, 14, 85, 96, 33, pal)
      for (let j = 0; j < 8; j++) pineTree(b, 245 + j * 14, 92, 13 + rand() * 15, pal.trees[1], pal.trees[2])
      cottage(b, 291, 92, 34, 19, restored, 2)
      lighthouse(b, 264, 93, restored)
      beacon(b, 264, 33, 40, restored)
      function rotor(x, y, z, k) {
        const u = y - z
        poly([x - 5, y, x - 2, u, x + 3, u, x + 5, y], night)
        poly([x - 3, y, x - 1, u, x + 1, u, x + 3, y], steel)
        line(x - 2, u, x - 3, y, mint)
        for (let i = 0; i < 3; i++) {
          const a = (i * 2 * Math.PI) / 3 + k,
            dx = Math.cos(a),
            dy = Math.sin(a)
          const at = (d, h) => [x + z * d * dx - h * dy, u + z * d * dy + h * dx]
          poly([...at(0, -2), ...at(0.28, -4), ...at(0.62, 0), ...at(0.23, 2), ...at(0, 2)], night)
          poly([...at(0, -1), ...at(0.28, -3), ...at(0.6, 0), ...at(0.23, 1), ...at(0, 1)], '#92c8ce')
          line(...at(0.06, -1), ...at(0.59, 0), foam)
        }
        oval(x, u, 5, 5, outline)
        oval(x, u, 3, 3, silver)
        oval(x - 1, u - 1, 2, 2, foam)
        r(x - 1, u - 7, 2, 1, orange)
      }
      rotor(32, 88, 39, 1.9)
      rotor(97, 104, 60, 0.79)
      dock(b, -10, 104, 146, 34, true)
      trawler(b, 181, 107, 1, restored)
      for (let j = 0; j < 3; j++) {
        const x = 251 + j * 26
        post(x, 84)
        wire(b, x, 82, x + 26, 82, 5)
        lamp(b, x + 1, 90, restored)
      }
      dock(b, 222, 123, 133, 27, true)
      character('cell', 290, 123, false)
      // Breaker cabinet, operating lamps and coil windings.
      r(5, 90, 55, 46, outline)
      r(7, 92, 51, 44, steel)
      r(8, 94, 48, 42, slate)
      for (let k = 0; k < 3; k++) {
        r(13 + k * 14, 100, 11, 6, outline)
        r(14 + k * 14, 101, 9, 4, k === 0 || restored ? beam : steel)
        for (let j = 0; j < 6; j++) {
          r(13 + k * 14, 110 + j * 3, 11, 3, copper)
          r(14 + k * 14, 110 + j * 3, 9, 1, cider)
          pt(15 + k * 14, 110 + j * 3, beam)
        }
      }
      if (restored) glow(265, 34, 35, beam, 0.38)
    } else if (story.key === 'spring') {
      // The intake stays closed even after the sample passes this one test.
      gulls(b, 18, 250, 29, 0.75)
      for (const [x, y, width, height] of [
        [47, 45, 161, 59],
        [322, 66, 100, 24],
      ])
        rocks(b, x, y, width, height, pal)
      for (let i = 0; i < 21; i++) {
        const x = i < 14 ? i * 8 : 282 + (i - 14) * 10
        pineTree(b, x, i < 14 ? 49 : 70, 14 + rand() * 27, pine, jade)
      }
      // Behind the sluice, ribbons of foam break up the falling water.
      for (let k = 0; k < 29; k++) {
        const x = 51 + k,
          y = 44 + rand() * 5
        r(x, y, 2, 101 - y, [surf, '#509fae', '#6dc9ca', foam][k % 4])
        r(x, y + rand() * 23, 1, 5 + rand() * 15, ivory)
        oval(x - 3 + rand() * 6, 98 + rand() * 5, rand() * 7, 2, rand() < 0.7 ? foam : surf)
      }
      for (let i = 0; i < 30; i++)
        r(40 + rand() * 60, 100 + rand() * 18, rand() * 11, 1, rand() < 0.5 ? mint : surf)
      cottage(b, 134, 85, 52, 30, true, 1)
      dock(b, 112, 85, 102, 25, true)
      for (const x of [124, 197]) {
        post(x, 65)
        lamp(b, x + 2, 69, true)
      }
      wire(b, 124, 64, 197, 64, 6)
      r(145, 81, 32, 36, outline)
      r(148, 83, 26, 33, steel)
      for (let k = 0; k < 6; k++) {
        r(149, 84 + 5 * k, 24, 4, shadow)
        r(149, 84 + 5 * k, 24, 1, silver)
      }
      r(140, 78, 40, 6, night)
      for (let i = 0; i < 6; i++) line(141 + 6 * i, 83, 144 + 6 * i, 79, beam, 2)
      r(131, 116, 58, 1, foam)
      dock(b, 210, 112, 139, 26)
      character('tower', 241, 112)
      r(270, 91, 63, 22, outline)
      r(272, 92, 59, 20, '#a86548')
      r(272, 93, 58, 2, beam)
      r(275, 98, 53, 12, '#83453c')
      for (let k = 0; k < 4; k++) {
        const x = 279 + k * 13
        r(x, 74, 7, 26, outline)
        r(x + 1, 75, 5, 24, foam)
        r(x + 1, 83, 5, 15, [surf, '#cd6553', '#ebab69', silver][k])
        r(x + 1, 76, 1, 20, ivory)
        r(x - 1, 73, 9, 2, slate)
      }
      r(272, 88, 59, 3, night)
      r(272, 88, 59, 1, '#f0b573')
      crate(b, 216, 112, 17, restored ? 'teal' : 'red')
      for (let i = 0; i < 7; i++) bush(b, i * 21 - 9, 136 - rand() * 4, 7 + rand() * 9, rand, pal)
      if (restored) {
        r(306, 102, 18, 12, ivory)
        r(309, 105, 11, 1, pine)
        r(309, 108, 8, 1, pine)
        pt(322, 111, jade)
      }
    } else {
      // Arched greenhouse, shelves of plant extracts and copper still.
      for (let j = 0; j < 8; j++) bush(b, j * 49, 93, 24, rand, pal)
      alpha(0.12, () => r(0, 0, w, 85, '#6ec9a8'))
      for (let x = 0; x < w + 10; x += 55) {
        r(x, 0, 6, 94, night)
        r(x + 1, 0, 3, 89, pine)
        r(x + 1, 0, 1, 90, '#79ae8c')
        line(x + 3, 2, x + 3 + 22, 20, night, 3)
        line(x + 3, 3, x + 25, 21, steel)
        line(x + 55, 3, x + 33, 21, night, 3)
        line(x + 55, 3, x + 33, 21, steel)
      }
      for (const y of [0, 20, 69]) {
        r(0, y, w, 4, night)
        r(0, y, w, 1, steel)
        r(0, y + 2, w, 1, jade)
      }
      for (let j = 0; j < 42; j++) {
        const x = j * 9,
          y = (16 + rand() * 20) * (1 - Math.min(0.87, Math.sin((x / w) * Math.PI)))
        oval(x, y - 15, 10, 16, pine)
        oval(x - 3, y - 12, 6, 12, jade)
        r(x, y - 3, 2, 6, leaf)
        if (j % 5 === 0) blossom(x, y + 4, 2)
      }
      const glass = (x, y, size, tone) => {
        r(x - 3, y - size - 6, 7, size, night)
        r(x - 2, y - size - 6, 5, size, surf)
        oval(x, y - size / 2, size * 0.67, size * 0.5, night)
        oval(x, y - size / 2, size * 0.67 - 1, size * 0.5 - 1, foam)
        oval(x, y - size * 0.41, size * 0.67 - 2, size * 0.4 - 1, tone)
        r(x - 2, y - size - 4, 1, size, ivory)
        r(x - 4, y - size - 7, 9, 2, outline)
        r(x - 2, y - size - 8, 5, 2, cider)
      }
      for (const x of [85, 253]) {
        line(x, 3, x, 30, night)
        lamp(b, x, 32, true, 22)
      }
      for (let k = 0; k < 6; k++) glass(121 + k * 14, 70, 8, [red, beam, jade][k % 3])
      r(0, 108, w, 35, night)
      fade(0, 110, w, 26, '#96594c', '#452d3b')
      platform(b, 0, 104, w)
      for (let x = 18; x < 196; x += 35) {
        r(x - 8, 86, 27, 18, outline)
        r(x - 6, 87, 23, 15, copper)
        r(x - 6, 88, 18, 14, cider)
        for (let k = 0; k < 16; k++) {
          const u = x + (rand() - 0.35) * 27,
            v = 65 + rand() * 22
          line(x + 4, 88, u, v, pine, 2)
          oval(u, v, 5, 3, k % 3 ? jade : leaf)
          r(u - 4, v - 2, 4, 1, mint)
          if (k % 3 === 0) blossom(u, v, 2, k % 2 ? '#ffa66f' : '#f07388')
        }
      }
      oval(295, 83, 18, 22, outline)
      oval(295, 83, 16, 20, copper)
      oval(290, 81, 11, 17, cider)
      r(286, 72, 4, 12, beam)
      r(278, 84, 35, 3, night)
      r(279, 84, 33, 1, beam)
      r(289, 48, 12, 21, outline)
      r(291, 47, 8, 21, cider)
      r(292, 48, 2, 19, beam)
      for (const [x, y, u, v] of [
        [295, 49, 313, 49],
        [313, 49, 327, 63],
        [327, 63, 327, 74],
      ]) {
        line(x, y, u, v, night, 5)
        line(x + 1, y + 1, u + 1, v + 1, cider, 3)
        line(x + 1, y + 1, u + 1, v + 1, beam)
      }
      glass(328, 104, 14, restored ? beam : surf)
      character('tower', 225, 104, true)
      r(174, 93, 42, 21, outline)
      r(176, 94, 38, 18, ivory)
      r(195, 94, 1, 18, '#dbaa74')
      for (let j = 0; j < 4; j++) {
        r(179, 97 + 3 * j, 11 - (j % 2) * 3, 1, copper)
        if (restored) r(199, 97 + 3 * j, 12 - (j % 3) * 2, 1, pine)
      }
      for (let j = 0; j < 18; j++) r(2 + rand() * w, 116 + rand() * 20, 3 + rand() * 9, 1, copper)
    }
    const url = b.cv.toDataURL()
    scenes.set(id, url)
    return url
  }

  const {
    ink,
    edge,
    teal,
    pine,
    blue,
    sea,
    plum,
    ivory,
    white,
    brick,
    peach,
    mint,
    light,
    gray,
    rep,
    p,
    l,
    o,
    r,
    t,
    ball,
    arrow,
    dash,
    shelf,
    crisp,
    g,
    label,
    chip,
  } = islandInk
  const text = (x, y, str, c = ink, n = 15, align = 'middle') => t(x, y, str, c, n, align, 620)
  const tt = (x, y, str, c = ink) => text(x, y, str, c, 14)
  const bg = '#f6fbf8'
  const halo = (x, y, str, c = ink, n = 14) => label(x, y, str, c, n)
  const block = (x, y, w, h, c = ivory) =>
    r(x, y, w, h, ink) + r(x + 1.5, y + 1.5, w - 3, h - 3, c) + r(x + 2, y + 2, w - 4, 2, '#ffffff88')
  const dot = (x, y, color = teal) => o(x, y, 4, white, color, 2)
  const plate = (x, y, w, s, c = '#d9eee6') => block(x - w / 2, y - 17, w, 34, c) + text(x, y + 5, s)
  const question = (x, y) => halo(x, y, '？', gray, 17)
  const vpath = ([x, y], [u, v], name, c = teal) =>
    arrow(x, y, u, v, c, 2.4) + halo((x + u) / 2, (y + v) / 2 - 8, name, c)
  const mark = (x, y, color = ink) => l(x, y - 5, x, y + 5, color, 2)
  function renderDiagram(story, i, row) {
    const q = story.tasks[i],
      done = filled(row)
    const answers = done ? correctDraft(q) : row.v
    const body = { rail: railGraph, grid: gridGraph, spring: springGraph, route: organicGraph }[story.key](
      i,
      story.vars,
      answers,
      done,
      row.status === 'wrong',
      row.param
    )
    return diagram(body, story.name + ' · ' + q.title + '。' + q.cap)
  }
  function diagram(body, description) {
    const describe = esc(description)
    return `<svg class="ep-diagram" viewBox="0 0 360 176" data-ink="scene" role="img" aria-label="${describe}" xmlns="http://www.w3.org/2000/svg"><title>${describe}</title>${r(0, 0, 360, 176, bg)}${body}</svg>`
  }
  function railCar(x, y, k = 1) {
    return g(
      x,
      y,
      crisp(
        r(-39, -34, 77, 25, ink) +
          r(-36, -37, 70, 31, ink) +
          r(-34, -35, 67, 28, '#ce5739') +
          r(-37, -32, 73, 19, ivory) +
          r(-38, -13, 74, 3, '#ffac56') +
          r(-25, -41, 22, 5, ink) +
          r(-22, -40, 19, 2, light) +
          r(-21, -3, 43, 3, edge) +
          rep(
            5,
            (j) =>
              r(-33 + j * 14, -30, 12, 13, ink) +
              r(-31 + j * 14, -28, 8, 9, sea) +
              r(-31 + j * 14, -28, 7, 3, '#b9edf7') +
              r(-31 + j * 14, -24, 2, 2, '#78c8e1')
          ) +
          r(35, -18, 4, 4, '#fedc73') +
          r(-38, -9, 75, 4, edge)
      ) + each([-24, 21], (u) => o(u, -5, 6, edge, ink, 1.5) + o(u, -5, 2.3, ivory)),
      0,
      k
    )
  }
  const track = (y) => crisp(rep(32, (k) => r(19 + k * 10, y + 2, 7, 5, '#af805f')) + r(16, y, 328, 3, edge))
  function railGraph(j, d, a, done, wrong, param) {
    if (!j) {
      const y = 89
      return (
        track(110) +
        railCar(169, 110, 1.15) +
        p('M232 31H297l-11 -7M297 31l-11 7', blue, 2.3) +
        tt(261, 22, '运动方向', blue) +
        (a[0] === 0 || a[0] === 1
          ? arrow(169, y, 169, 156, brick, 2.6) + text(204, 157, '重力', brick)
          : '') +
        (a[0] === 1 ? arrow(169, y, 169, 18, teal, 2.6) + text(119, 29, '支持力', pine) : '') +
        (a[1] === 1 ? tt(257, 77, '水平无外力', gray) : '') +
        (a[0] === 2 ? tt(130, 154, '竖直无外力', gray) : '') +
        (a[1] === 0 ? vpath([169, y], [299, y], '牵引力', brick) : '') +
        (a[1] >= 2
          ? arrow(169, a[1] === 3 ? 83 : y, 41, a[1] === 3 ? 83 : y, blue, 2.5) +
            halo(76, 68, '运行阻力', blue)
          : '') +
        (a[1] === 3 ? arrow(169, 97, 67, 97, brick, 3) + halo(82, 134, '制动力', brick) : '') +
        dot(169, y, ink)
      )
    }
    if (j === 1) {
      const x = 40 + (280 * param) / d.L,
        v = Math.sqrt(d.v0 ** 2 - 2 * d.a * param)
      return (
        text(180, 27, done ? '此处速率  ' + compact(v) + ' m/s' : 'A 点初速  ' + d.v0 + ' m/s', pine) +
        track(98) +
        railCar(x, 97, 0.78) +
        l(40, 112, 320, 112, light, 4) +
        l(40, 112, x, 112, teal, 4) +
        dot(x, 112) +
        text(40, 139, 'A') +
        text(320, 139, 'B') +
        text(180, 141, 'AB 长 ' + d.L + ' m', edge)
      )
    }
    if (j === 2) {
      const force = d.levels[a[0]],
        stop = force && (d.m * d.v * d.v) / (2 * (d.f + force))
      const end = stop && (done || wrong) ? stop : 0,
        scale = 264 / Math.max(d.D * 1.1, end * 1.08)
      const c = 44 + d.D * scale,
        x = 44 + end * scale
      return (
        text(
          180,
          25,
          end
            ? '本档停车距离  ' + Number(stop.toFixed(1)) + ' m'
            : force
              ? '额外制动力  ' + force + ' kN'
              : '请选择制动档位',
          wrong ? brick : pine
        ) +
        track(100) +
        r(c - 1, 46, 2, 55, brick) +
        r(c + 1, 46, 15, 10, '#d7673b') +
        railCar(x, 99, 0.83) +
        l(44, 125, c, 125, teal, 2) +
        mark(44, 125) +
        mark(c, 125) +
        halo((44 + c) / 2, 130, d.D + ' m') +
        tt(44, 151, 'B') +
        tt(c, 151, 'C') +
        (end ? dot(x, 101, wrong ? brick : teal) : '')
      )
    }
    if (j === 3) {
      const sum = d.heat + d.f * d.D,
        w = (298 * d.heat) / sum
      return (
        text(180, 25, 'B 点的动能', pine) +
        (done
          ? block(31, 37, w, 22, mint) + block(31 + w, 37, 298 - w, 22, peach)
          : block(31, 37, 298, 22, '#ddeae7')) +
        each(['制动器', '运行阻力'], (s, k) => {
          const x = 99 + 162 * k
          return (
            arrow(done ? 31 + w / 2 + 149 * k : x, 61, x, 85, edge, 1.9) +
            plate(x, 105, 128, s, k ? '#ffdfc3' : '#ccede4') +
            text(x, 148, done ? (k ? d.f * d.D : d.heat) + ' kJ' : '待计算', k ? brick : pine)
          )
        })
      )
    }
    if (j === 4) {
      return (
        text(56, 24, '初动量') +
        arrow(101, 20, 290, 20, blue, 2.7) +
        tt(182, 44, '向右为正', blue) +
        text(56, 78, '末动量') +
        dot(101, 73, ink) +
        tt(192, 78, '在 C 停下') +
        l(28, 99, 332, 99, light, 1.2) +
        text(56, 131, '改变量') +
        (done
          ? arrow(290, 126, 101, 126, brick, 2.7) + tt(197, 153, compact(d.impulse) + ' kN·s', brick)
          : dash(101, 126, 290, 126, gray) + question(195, 131))
      )
    }
    const k = d.delay / d.D,
      x = 34 + 292 * k
    return (
      track(49) +
      each(
        [
          [34, 'B'],
          [x, 'B′'],
          [326, 'C'],
        ],
        ([u, s]) => text(u, 27, s) + dash(u, 33, u, 148, gray)
      ) +
      block(34, 72, 292, 23, '#bfdfed') +
      halo(180, 89, '运行阻力作用 ' + d.D + ' m', blue) +
      block(x, 119, 326 - x, 22, peach) +
      halo((326 + x) / 2, 135, '制动力作用 ' + (d.D - d.delay) + ' m', brick) +
      tt((34 + x) / 2, 134, d.delay + ' m')
    )
  }
  function gridGraph(j, d, a, done, wrong, param) {
    if (j < 2) {
      const at = (t) => d.sign * d.peak * (1 - Math.abs(t - 10) / 5),
        x = (t) => 57 + 13 * t,
        y = (u) => 84 - (u / d.peak) * 43
      const q = param || 0
      return (
        arrow(51, 84, 346, 84, ink, 1.7) +
        arrow(57, 135, 57, 22, ink, 1.7) +
        tt(61, 16, 'Φ / mWb') +
        tt(324, 164, 't / ms') +
        tt(40, 96, '0', ink) +
        each([-d.peak, d.peak], (u) => tt(27, y(u) + 5, compact(u), edge)) +
        each(
          [10, 20],
          (t) => tt(x(t), at(t) > 0 ? 104 : 75, String(t), ink) + dash(x(t), 84, x(t), y(at(t)), gray)
        ) +
        l(57, y(at(0)), 187, y(at(10)), teal, 2.9) +
        l(187, y(at(10)), 317, y(at(20)), blue, 2.9) +
        (!j
          ? l(x(q), y(at(q)), x(q), 84, brick, 1.8) +
            dot(x(q), y(at(q)), brick) +
            tt(165, 163, '此刻 Φ = ' + compact(at(q)) + ' mWb', brick)
          : dash(57, y(at(10)), 187, y(at(10)), gray) +
            dash(57, y(at(0)), 187, y(at(0)), gray) +
            tt(159, 163, done ? '每半周期 |ΔΦ| = ' + 2 * d.peak + ' mWb' : '每半周期长度 10 ms', pine))
      )
    }
    if (j === 5) {
      return (
        plate(65, 30, 94, '轴输入') +
        plate(265, 30, 131, '总电功率') +
        vpath([114, 30], [196, 30], '80%') +
        p('M265 47V74H89V91M265 74V91', edge, 2) +
        plate(89, 109, 145, '灯消耗') +
        plate(265, 109, 145, '内阻发热', '#ffdbb7') +
        text(89, 151, done ? d.P + ' W' : '功率待求', pine) +
        text(265, 151, done ? d.i ** 2 * d.r + ' W' : '功率待求', brick)
      )
    }
    const controls = j === 3
    const state = controls ? a : [1, j === 2 ? 1 : 0]
    const [L, H] = state,
      trial = done || wrong
    const power = (L === 1 ? 1 / d.R : 0) + (H === 1 ? 1 / d.H : 0),
      u = d.E / (1 + d.r * power)
    const source =
      p('M14 41H110V149H14Z', gray, 1.4, 'none', '5 3') +
      p('M39 76V23H303V45M39 143V160H303V120M39 95V110M151 23V76M151 108V160', ink, 2) +
      l(20, 76, 58, 76, ink, 2.5) +
      l(28, 95, 50, 95, ink, 3) +
      tt(73, 65, done ? 'E=' + d.E + ' V' : 'E') +
      block(31, 110, 16, 33, '#e6e2cf') +
      tt(75, 134, '2 Ω') +
      o(151, 92, 16, ivory, ink, 2) +
      text(151, 98, 'V') +
      dot(151, 23, ink) +
      dot(151, 160, ink) +
      (trial ? halo(151, 132, compact(u) + ' V', u < d.limit ? brick : pine) : '')
    return (
      source +
      each([218, 303], (x, k) => {
        const on = state[k],
          bright = !k && on === 1 && trial && u >= d.limit
        return (
          p(`M${x} 23V45M${x} 73V88M${x} 120V160`, ink, 2) +
          (on < 0 ? question(x, 63) : l(x, 45, on ? x : x + 21, 73, on ? teal : gray, 2.6)) +
          dot(x, 45, ink) +
          dot(x, 73, ink) +
          tt(x, 15, k ? '加热器' : '航标灯') +
          (k
            ? block(x - 9, 88, 18, 32, '#fedbb8')
            : o(x, 104, 16, bright ? '#ffe367' : ivory, ink, 2) +
              l(x - 11, 93, x + 11, 115, ink, 1.7) +
              l(x - 11, 115, x + 11, 93, ink, 1.7)) +
          tt(x + (k ? 31 : 35), 109, (k ? d.H : d.R) + ' Ω')
        )
      }) +
      dot(218, 23, ink) +
      dot(218, 160, ink)
    )
  }

  function springGraph(j, d, a, done) {
    const { tube, vessel } = inkLab
    if (j === 0) {
      const precip = rep(10, (k) => r(((k * 7) % 18) - 9, -9 - Math.floor(k / 3) * 4, 5, 3, white))
      const word = done ? '检出白色沉淀' : ['预测有气泡', '预测变红', '预测有白色沉淀'][a[1]] || '现象待选'
      return (
        tube(54, 123, '#e3ede5', 83, 31) +
        tube(182, 123, '#e3ede5', 83, 31) +
        tube(
          306,
          123,
          a[1] === 1 ? '#c85444' : '#e1edf2',
          83,
          31,
          0.53,
          a[1] === 2
            ? precip
            : a[1] === 0
              ? rep(4, (k) => o(k % 2 ? 5 : -5, -12 - k * 11, 2.7, white, sea, 1.1))
              : ''
        ) +
        arrow(82, 79, 153, 79, teal, 2) +
        tt(116, 66, ['稀硫酸', '稀盐酸', 'Na₂SO₄'][a[0]] || '试剂一', pine) +
        arrow(207, 79, 278, 79, blue, 2) +
        tt(242, 66, 'BaCl₂', blue) +
        tt(54, 151, '新鲜样品') +
        tt(182, 151, '预处理') +
        tt(298, 151, word) +
        text(180, 23, done ? '硫酸钡难溶于稀盐酸' : '取独立小份检验硫酸根', pine)
      )
    }
    if (j === 1) {
      return (
        each(['甲　直接显色', '乙　先氧化'], (s, k) => {
          const x = k ? 260 : 101
          return (
            text(x, 23, s) +
            tube(x, 131, k ? '#b7332f' : '#e7f3e9', 86, 40, 0.67) +
            arrow(x + 43, 65, x + 22, 48, blue, 1.6) +
            tt(x + 49, 88, 'KSCN', blue) +
            text(x, 154, k ? '红色' : '无明显红色', k ? brick : pine)
          )
        }) + dash(180, 14, 180, 163, light)
      )
    }
    if (j === 2) {
      const n = [1, 2, 3][a[0]],
        h = [0, 1, 2, 4][a[1]],
        w = [1, 2, 3, 4][a[2]]
      const factor = (x) => (x == null ? '?' : x === 1 ? '' : x)
      return (
        text(42, 41, '反应物', edge) +
        plate(120, 36, 74, factor(n) + 'Fe²⁺') +
        text(206, 41, '＋ H₂O₂ ＋') +
        plate(294, 36, 78, factor(h) + 'H⁺') +
        arrow(180, 58, 180, 90, teal, 2.5) +
        text(42, 121, '产物', edge) +
        plate(120, 115, 74, factor(n) + 'Fe³⁺', '#ffe0b2') +
        text(191, 121, '＋') +
        plate(266, 115, 85, factor(w) + 'H₂O', '#d1e9f4') +
        text(
          180,
          157,
          n && h != null && w ? '正电荷　左 ' + (2 * n + h) + '　右 ' + 3 * n : '问号处的系数由你确定',
          pine
        )
      )
    }
    if (j === 3) {
      return (
        vessel(76, 137, 97, 91, 0.72, '#d6ebdf') +
        text(76, 29, '100 mL') +
        halo(76, 101, d.iron.toFixed(3) + ' mol/L') +
        arrow(132, 91, 169, 91, teal, 2) +
        tt(254, 28, '样品中的 Fe²⁺', pine) +
        (done
          ? rep(d.ox, (k) => {
              const y = d.ox === 1 ? 84 : 60 + k * 55
              return (
                block(189, y - 19, 81, 38, '#e2f5ef') +
                ball(212, y, 12, 'jade') +
                ball(247, y, 12, 'jade') +
                text(282, y + 4, '∶', edge, 17) +
                text(319, y + 5, 'H₂O₂', brick, 14)
              )
            })
          : question(249, 92)) +
        tt(246, 158, done ? '每两球配 1 mmol H₂O₂' : '请先折算为毫摩尔', edge)
      )
    }
    if (j === 4) {
      const x = (v) => 31 + 21 * v,
        lo = 2 + a[0],
        hi = 8 + a[1]
      const bound = (i, v, inside) => {
        const c = i ? brick : teal
        return a[i] === -1
          ? ''
          : (a[2] === -1 ? mark(x(v), 91, c) : o(x(v), 91, 5.8, inside ? c : white, c, 2)) +
              l(x(v), 82, x(v), 63, c, 1.7) +
              halo(x(v), 51, (i ? '上限 ' : '下限 ') + v, c)
      }
      return (
        arrow(22, 91, 345, 91, ink, 1.7) +
        rep(15, (k) => mark(x(k), 91) + tt(x(k), 119, k)) +
        tt(324, 146, 'pH') +
        text(180, 21, done ? '符合两项约束的区间' : '调节两个边界', pine) +
        (a[0] >= 0 && a[1] >= 0 ? l(x(lo), 91, x(hi), 91, sea, 6) : '') +
        bound(0, lo, [0, 1].includes(a[2])) +
        bound(1, hi, [0, 2].includes(a[2])) +
        tt(
          165,
          155,
          ['两端都包含', '下限包含，上限不含', '下限不含，上限包含', '两端都不含'][a[2]] ||
            '请选择端点是否计入',
          edge
        )
      )
    }
    return (
      tube(
        54,
        126,
        '#bb6344',
        83,
        36,
        0.66,
        rep(11, (k) => r(((k * 9) % 26) - 14, -11 - k * 3, 6, 3, '#783d30'))
      ) +
      text(55, 149, '混合液') +
      arrow(81, 71, 121, 71, teal, 2) +
      vessel(207, 155, 76, 59, 0.43, '#ecf4ef', '', false) +
      p('M132 21H214L180 62V111L171 116V62Z', edge, 2, '#d8eef3') +
      p('M140 25H206L174 60Z', edge, 1, white) +
      p('M150 34H198L174 57Z', brick, 1, '#9f472e') +
      l(191, 42, 246, 42, gray, 1.4) +
      l(226, 136, 264, 136, gray, 1.4) +
      tt(290, 47, '滤渣', brick) +
      tt(290, 139, '滤液', blue) +
      (a[0] >= 0 ? text(284, 87, ['选混合液', '选滤渣', '选滤液'][a[0]], pine) : question(281, 91))
    )
  }
  function moleculeChain(nodes, edges) {
    return (
      each(edges, ([i, j, n = 1, c = ink]) => {
        const [x, y] = nodes[i],
          [u, v] = nodes[j],
          L = Math.hypot(x - u, y - v)
        return rep(n, (k) => {
          const shift = (k - (n - 1) / 2) * 5,
            dx = ((v - y) * shift) / L,
            dy = ((x - u) * shift) / L
          return l(x + dx, y + dy, u + dx, v + dy, c, 2)
        })
      }) + each(nodes, ([x, y, s, c = ink]) => (s ? halo(x, y + 5, s, c, 16) : ''))
    )
  }
  function organicGraph(j, d, a, done) {
    if (j === 0) {
      return (
        plate(48, 45, 66, 'A') +
        plate(181, 45, 66, 'B', '#dceef5') +
        plate(312, 45, 66, 'C') +
        vpath([85, 45], [143, 45], '氧化') +
        vpath([219, 45], [274, 45], '氧化') +
        inkLab.tube(
          180,
          162,
          '#a8bac3',
          82,
          29,
          0.78,
          crisp(r(-10, -60, 6, 51, '#dde9ef') + r(6, -62, 5, 50, '#778e9b'))
        ) +
        tt(80, 123, '银镜现象') +
        arrow(118, 116, 156, 116, edge, 1.7) +
        (done ? text(274, 123, 'B 含醛基', pine) : question(271, 123))
      )
    }
    if (j === 1) {
      const known = a[0] !== -1,
        terminal = known && a[0] === (d.alt ? 1 : 0),
        middle = known && !terminal
      const nodes = [
        [48, 87, 'CH₃'],
        [147, 87, d.alt ? (middle ? 'C' : 'CH') : middle ? 'CH' : 'CH₂'],
        [243, 87, terminal ? 'CH₂' : 'CH₃'],
        [147, 36, d.alt ? 'CH₃' : ''],
        [147, 139, middle ? 'OH' : '', brick],
        [314, 87, terminal ? 'OH' : '', brick],
      ]
      return (
        moleculeChain(nodes, [
          [0, 1],
          [1, 2],
          ...(d.alt ? [[1, 3]] : []),
          ...(terminal ? [[2, 5, 1, brick]] : middle ? [[1, 4, 1, brick]] : []),
        ]) + (known ? '' : tt(178, 157, '从对应烷烃出发，以羟基替换一个氢', edge))
      )
    }
    if (j === 2) {
      const first = a[0],
        second = a[1]
      const color = (...ids) => (ids.includes(first) ? brick : ink)
      const preview =
        second === 0 || done
          ? moleculeChain(
              [
                [231, 85, 'R'],
                [276, 85, 'C'],
                [327, 85, 'O'],
                [276, 130, 'H'],
              ],
              [
                [0, 1],
                [1, 2, 2],
                [1, 3],
              ]
            )
          : second === 2
            ? l(258, 85, 306, 85, ink, 2) + halo(249, 90, 'C', ink, 16) + halo(315, 90, 'O', ink, 16)
            : second === 1
              ? tt(276, 90, 'C　　O', brick) + dash(270, 69, 277, 102, brick)
              : question(276, 87)
      return (
        moleculeChain(
          [
            [36, 85, 'R', color(1)],
            [85, 85, 'C'],
            [136, 85, 'O'],
            [85, 44, 'H', color(0, 1, 2)],
            [85, 130, 'H', color(0)],
            [136, 44, 'H', color(2)],
          ],
          [
            [0, 1],
            [1, 2],
            [1, 3, 1, color(0, 1, 2)],
            [1, 4, 1, color(0)],
            [2, 5, 1, color(2)],
          ]
        ) +
        arrow(161, 85, 211, 85, teal, 2) +
        preview +
        tt(85, 21, 'A 的末端', pine) +
        tt(276, 21, done ? 'B 的末端' : '预测碳氧键', pine) +
        tt(
          180,
          163,
          done
            ? '红色标出失去的氢'
            : ['两个氢都选在同一碳上', '另一氢选在 R 中的相邻碳上', '选择了羟基氢和一个碳上氢'][first] ||
                '标出离去的氢',
          edge
        )
      )
    }
    if (j === 3) {
      return (
        plate(70, 51, 109, 'R—CHO') +
        vpath([131, 51], [222, 51], '继续氧化') +
        plate(286, 51, 114, done ? 'R—COOH' : 'R—？', '#fee5c8') +
        inkLab.conical(283, 159, 'water', 1) +
        inkLab.bubbles(281, 150, 5, blue) +
        arrow(173, 118, 244, 118, teal, 2) +
        text(89, 122, 'NaHCO₃ 溶液') +
        tt(326, 110, 'CO₂', blue)
      )
    }
    if (j === 4) {
      const O = (i) => (a[0] === i ? '¹⁸O' : 'O')
      const C = (i) => (a[0] === i ? brick : ink)
      return (
        text(180, 24, '用 R′—¹⁸OH 示踪', brick) +
        moleculeChain(
          [
            [23, 104, 'R'],
            [72, 104, 'C'],
            [72, 57, O(0), C(0)],
            [127, 104, O(1), C(1)],
            [181, 104, 'R′'],
            [245, 104, 'H'],
            [284, 104, O(2), C(2)],
            [332, 104, 'H'],
          ],
          [
            [0, 1],
            [1, 2, 2],
            [1, 3],
            [3, 4],
            [5, 6],
            [6, 7],
          ]
        ) +
        text(215, 109, '＋') +
        tt(108, 149, '目标酯 E', pine) +
        tt(285, 149, '水', blue)
      )
    }
    if (j === 5) {
      return (
        plate(93, 40, 157, done ? (d.alt ? '(CH₃)₂CHCOOH' : 'CH₃CH₂COOH') : '羧酸 C') +
        text(188, 45, '＋') +
        plate(275, 40, 130, d.alt ? 'CH₃CH₂OH' : 'CH₃OH', '#d6e8e8') +
        arrow(180, 68, 180, 106, teal, 2) +
        tt(246, 94, '酯化') +
        plate(
          180,
          136,
          done ? 254 : 146,
          done ? (d.alt ? '(CH₃)₂CHCOOCH₂CH₃' : 'CH₃CH₂COOCH₃') : '目标酯 E',
          '#ffebcd'
        )
      )
    }
    return (
      text(88, 25, '纯酸 ' + (d.M / 10).toFixed(2) + ' g') +
      text(271, 25, d.name + '过量') +
      inkLab.conical(88, 114, 'water', 1.03) +
      inkLab.conical(271, 114, 'water', 1.03) +
      text(180, 87, '＋', ink, 23) +
      tt(
        180,
        152,
        done
          ? '酯　理论 ' + (d.Me / 10).toFixed(2) + ' g　实际 ' + d.isolated.toFixed(2) + ' g'
          : '实际得到酯 ' + d.isolated.toFixed(2) + ' g',
        pine
      )
    )
  }

  // After a complete set, compare the limiting cases on the same apparatus.
  // A replay never updates a mark or reveals the other set.
  const replayLimit = (s) =>
    ({ rail: s.vars.t + s.vars.v / s.vars.dec, grid: 3, spring: 14, route: 2 })[s.key]
  const replayStart = (s) => ({ rail: s.vars.t, grid: 1, spring: 6, route: 2 })[s.key]
  function speedReplay(d, t) {
    const end = d.t + d.v / d.dec,
      b = t - d.t,
      part = t < d.t
    const v = part ? d.v0 - d.a * t : d.v - d.dec * b
    const s = part ? ((d.v0 + v) * t) / 2 : d.L + ((d.v + v) * b) / 2
    const x = (q) => 52 + (238 * q) / end,
      y = (z) => 104 - (69 * z) / d.v0,
      u = (D) => 52 + (238 * D) / (d.L + d.D)
    const draw =
      arrow(41, 104, 329, 104, ink, 1.5) +
      arrow(52, 110, 52, 23, ink, 1.5) +
      tt(57, 16, 'v / (m/s)') +
      tt(327, 126, 't / s') +
      tt(40, 122, '0') +
      each(
        [
          [0, d.v0],
          [d.t, d.v],
        ],
        ([time, speed]) => tt(25, y(speed) + 5, compact(speed)) + dash(52, y(speed), x(time), y(speed), gray)
      ) +
      each([d.t, end], (q) => tt(x(q), 123, q)) +
      dash(x(d.t), y(d.v), x(d.t), 104, gray) +
      l(52, y(d.v0), x(d.t), y(d.v), teal, 2.8) +
      l(x(d.t), y(d.v), x(end), 104, blue, 2.8) +
      (t > 0 && t < end ? l(x(t), 104, x(t), y(v), brick, 1.5) : '') +
      dot(x(t), y(v), brick) +
      l(52, 141, u(d.L), 141, teal, 2.8) +
      l(u(d.L), 141, u(d.L + d.D), 141, blue, 2.8) +
      each(
        [
          [0, 'A'],
          [d.L, 'B'],
          [d.L + d.D, 'C'],
        ],
        ([distance, label]) => mark(u(distance), 141) + tt(u(distance), 164, label)
      ) +
      o(u(s), 141, 5, brick, white, 1.5)
    const line =
      (t === end ? '恰停在 C' : t === d.t ? '到达 B，制动刚开始' : part ? 'AB 段滑行' : 'BC 段制动') +
      '。已行驶 ' +
      compact(s) +
      ' m，速率 ' +
      compact(v) +
      ' m/s。'
    return { draw, line }
  }
  function powerReplay(d, bits) {
    const L = bits & 1,
      H = bits >> 1,
      G = L / d.R + H / d.H,
      U = d.E / (1 + d.r * G),
      I = U * G
    const draw = gridGraph(3, d, [L, H], true, false)
    const line =
      '端电压 ' +
      compact(U) +
      ' V，总电流 ' +
      compact(I) +
      ' A。' +
      (U < d.limit
        ? '触发欠压保护，全部负载将被切断。'
        : L
          ? '航标灯稳定工作，实际功率 ' + compact(U ** 2 / d.R) + ' W。'
          : '灯的支路断开，航标灯不亮。')
    return { draw, line }
  }
  function solutionReplay(d, pH) {
    const x = (v) => 31 + 21 * v,
      pass = pH >= d.low,
      clear = pH < d.high
    const state = pass && clear ? '两项均满足' : !pass ? '三价铁仍然超标' : '氢氧化镁已达饱和'
    const draw =
      text(180, 23, state, pass && clear ? pine : brick) +
      arrow(22, 95, 345, 95, ink, 1.6) +
      rep(15, (k) => mark(x(k), 95) + tt(x(k), 120, k)) +
      tt(323, 153, 'pH') +
      l(x(d.low), 95, x(d.high), 95, sea, 5) +
      o(x(d.low), 95, 5.8, teal, teal, 2) +
      o(x(d.high), 95, 5.8, white, brick, 2) +
      arrow(x(pH), 64, x(pH), 83, brick, 2.5) +
      tt(x(pH), 56, 'pH ' + pH, brick) +
      tt(158, 153, '目标区间　' + d.low + ' ≤ pH < ' + d.high, pine)
    // Dissolved iron cannot exceed the total before precipitation.
    const iron = Math.min(d.iron, 10 ** (4 - 3 * pH))
    const value =
      iron >= 0.001
        ? compact(iron)
        : '10' + String(4 - 3 * pH).replace(/[-\d]/g, (i) => (i === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[i]))
    const line =
      '平衡时游离 Fe³⁺ 为 ' +
      value +
      ' mol/L。' +
      (clear
        ? '对 Mg(OH)₂ 尚未饱和。'
        : pH === d.high
          ? 'Mg(OH)₂ 恰好饱和，已碰到排除的端点。'
          : '已有 Mg(OH)₂ 析出，不能保持镁全部溶解。')
    return { draw, line }
  }
  function tracerReplay(d, k) {
    const label = (x, y, i) => [x, y, k === i ? '¹⁸O' : 'O', k === i ? brick : ink]
    const bridge = [2, 1]
    const line =
      (k === 2
        ? '醇的氧随 R′ 保留下来，成为酯的单键氧。'
        : k === 1
          ? '酸的羟基和醇的羟基氢结合，标记进入水。'
          : '羧酸原有的羰基氧仍在酯的羰基上。') +
      'R 为' +
      (d.alt ? '异丙基' : '乙基') +
      '，R′ 为' +
      (d.alt ? '乙基。' : '甲基。')
    const row = (y, product) => {
      const [a, b] = product ? bridge : [1, 2]
      return (
        moleculeChain(
          [
            [20, y, 'R'],
            [69, y, 'C'],
            label(69, y - 35, 0),
            label(124, y, a),
            [177, y, product ? 'R′' : 'H'],
            [239, y, product ? 'H' : 'R′'],
            label(283, y, b),
            [332, y, 'H'],
          ],
          [
            [0, 1],
            [1, 2, 2],
            [1, 3],
            [3, 4],
            [5, 6],
            [6, 7],
          ]
        ) + text(207, y + 5, '＋')
      )
    }
    return {
      draw:
        row(52, false) +
        row(155, true) +
        arrow(170, 77, 170, 106, teal, 2) +
        arrow(183, 106, 183, 77, teal, 2) +
        tt(250, 96, '酯化反应', pine),
      line,
    }
  }
  function replayData(x) {
    const { key, story: s, form: f } = x,
      d = s.vars,
      value = f.replay ?? replayStart(s)
    const [title, note, fn, options] = {
      rail: ['沿时间轴回放列车', '按从 B 起制动的方案回放。上图读速度，下方红点标出列车位置。', speedReplay],
      grid: [
        '重新接入负载',
        '点按支路切换通断。以保护器动作前的稳态读数为准，保护阈值 ' + d.limit + ' V。',
        powerReplay,
        ['航标灯', '加热器'],
      ],
      spring: ['试试边界两侧', '仍按题设的简化平衡模型。调节 pH，观察下限与上限的差别。', solutionReplay],
      route: [
        '给另一个氧做标记',
        '点选标记位置，追踪红色的氧。按题设忽略同位素交换。',
        tracerReplay,
        ['酸的羰基氧', '酸的羟基氧', '醇的羟基氧'],
      ],
    }[key]
    const { draw, line } = fn(d, value)
    const buttons =
      options &&
      each(options, (name, i) => {
        const toggle = key === 'grid',
          on = toggle ? !!(value & (1 << i)) : value === i
        return go(
          'trial:' + i,
          name + (toggle ? (on ? ' · 通' : ' · 断') : ''),
          'ep-choice',
          'aria-pressed="' + on + '"'
        )
      })
    const seconds = key === 'rail'
    return {
      title,
      note,
      line,
      buttons,
      value,
      unit: seconds ? ' s' : '',
      caption: seconds ? '时刻' : 'pH',
      svg: diagram(draw, title + '。' + line),
    }
  }
  function replay(x) {
    const a = replayData(x)
    return `<div class="ep-replay"><h3>${a.title}</h3><p>${a.note}</p>
      <div id="epReplayGraph" class="ep-picture">${a.svg}</div>
      ${
        a.buttons
          ? `<div id="epTrials" role="group" aria-label="${a.title}">${a.buttons}</div>`
          : `<label class="ep-slide">${a.caption}
        <input id="epReplaySlider" type="range" aria-label="${a.caption}" min="0" max="${replayLimit(x.story)}" value="${a.value}">
        <output id="epReplayValue" for="epReplaySlider">${a.value}${a.unit}</output></label>`
      }
      <p id="epReading" role="status">${a.line}</p></div>`
  }
  function refreshReplay(x, k) {
    const a = replayData(x)
    $('epReplayGraph').innerHTML = a.svg
    $('epReading').textContent = a.line
    if (a.buttons) {
      $('epTrials').innerHTML = a.buttons
      $('epTrials').children[k].focus({ preventScroll: true })
    } else $('epReplayValue').textContent = a.value + a.unit
    commit(false)
  }

  const books = { rail, grid, spring, route: routeBook }
  const stories = Object.fromEntries(Object.entries(books).map(([key, f]) => [key, [f(false), f(true)]]))
  const keysFor = (sub) => Object.keys(stories).filter((k) => stories[k][0].sub === sub)
  const fits = (story) => {
    const range = scopeTopics(story.sub)
    return story.tasks.every((q) => range.has(q.skill))
  }
  function newForm(story, prior = null) {
    return {
      pos: 0,
      prior,
      rows: story.tasks.map((q) => ({
        v: emptyDraft(q),
        status: 'open',
        hints: 0,
        reference: false,
        misses: 0,
        day: 0,
        when: 0,
        param: q.slider?.[3] ?? null,
        note: '',
      })),
      scratch: {},
    }
  }
  function newJournal(key) {
    return { quiet: tripMode() !== 'explore', active: 0, when: 0, forms: [newForm(stories[key][0]), null] }
  }
  const ready = (q, v) =>
    q.groups
      ? v.every((k) => k >= 0)
      : q.kind === 'number'
        ? Number.isFinite(numeric(q, v))
        : !!normalizeFormula(v)
  const dayOk = (v) => int(v, 9999999)
  const tickOk = (v) => int(v, 8640000000000000)
  function validRow(q, row) {
    if (!keys(row, ['v', 'status', 'hints', 'reference', 'misses', 'day', 'when', 'param', 'note']))
      return false
    if (
      !int(row.hints, 2) ||
      typeof row.reference !== 'boolean' ||
      !int(row.misses) ||
      !dayOk(row.day) ||
      !tickOk(row.when) ||
      typeof row.note !== 'string' ||
      row.note.length > 1000 ||
      !['open', 'solved', 'studied', 'wrong'].includes(row.status)
    )
      return false
    if (q.slider ? !int(row.param, q.slider[2]) || row.param < q.slider[1] : row.param !== null) return false
    const v = row.v
    if (
      q.groups
        ? !Array.isArray(v) ||
          v.length !== q.groups.length ||
          !q.groups.every((g, i) => v[i] === -1 || int(v[i], g.labels.length - 1))
        : typeof v !== 'string' || v.length > 64
    )
      return false
    const recorded = filled(row) || row.misses > 0
    if (recorded !== !!row.when || recorded !== !!row.day) return false
    return row.status === 'solved'
      ? isRight(q, v)
      : row.status === 'wrong'
        ? row.misses > 0 && ready(q, v) && !isRight(q, v)
        : true
  }
  function validForm(story, form) {
    const n = story.tasks.length
    const fields = ['pos', 'prior', 'rows', 'scratch']
    if (map(form) && Object.hasOwn(form, 'replay')) {
      if (!int(form.replay, replayLimit(story))) return false
      fields.push('replay')
    }
    if (
      !keys(form, fields) ||
      !int(form.pos, n) ||
      !Array.isArray(form.rows) ||
      form.rows.length !== n ||
      !story.tasks.every((q, i) => validRow(q, form.rows[i]))
    )
      return false
    if (form.pos === n && !complete(form)) return false
    if (
      form.prior !== null &&
      (!Array.isArray(form.prior) ||
        form.prior.length !== n ||
        !form.prior.every(
          (v) => keys(v, ['day', 'when', 'ok']) && dayOk(v.day) && tickOk(v.when) && typeof v.ok === 'boolean'
        ))
    )
      return false
    return (
      map(form.scratch) &&
      Object.values(form.scratch).every((s) => keys(s, ['grid', 'figure'])) &&
      validInk({ keys: form.rows.map((_, i) => String(i)), scratch: form.scratch })
    )
  }
  function validJournal(key, journal) {
    return (
      Object.hasOwn(stories, key) &&
      keys(journal, ['quiet', 'active', 'when', 'forms']) &&
      typeof journal.quiet === 'boolean' &&
      int(journal.active, 1) &&
      tickOk(journal.when) &&
      Array.isArray(journal.forms) &&
      journal.forms.length === 2 &&
      validForm(stories[key][0], journal.forms[0]) &&
      (journal.forms[1] === null ? journal.active === 0 : validForm(stories[key][1], journal.forms[1]))
    )
  }
  function validate(value) {
    return (
      value === undefined || (map(value) && Object.entries(value).every(([key, j]) => validJournal(key, j)))
    )
  }
  function journalFor(key) {
    const j = db.episodes?.[key]
    return j && validJournal(key, j) ? j : null
  }
  const evidenceRow = (row) => ({ day: row.day, when: row.when, ok: solo(row) })
  function evidence(s) {
    const out = []
    if (!s?.id) return out
    for (const key of keysFor(s.sub)) {
      const journal = journalFor(key)
      if (!journal) continue
      const story = stories[key][0]
      story.tasks.forEach((q, i) => {
        if (q.skill !== s.id) return
        let latest
        for (const record of journal.forms) {
          if (!record) continue
          const row = record.rows[i],
            item = row.day ? evidenceRow(row) : record.prior?.[i]
          if (item && (!latest || item.when >= latest.when)) latest = item
        }
        if (latest)
          out.push({ day: latest.day, ok: latest.ok, title: story.name + ' · ' + q.name, href: href(story) })
      })
    }
    return out
  }
  function touched(form, story) {
    return (
      story.tasks.some((q, i) => q.slider && form.rows[i].param !== q.slider[3]) ||
      Object.values(form.scratch).some((p) => p.grid.length || p.figure.length) ||
      form.rows.some(
        (row) =>
          row.day ||
          row.hints ||
          row.note ||
          row.reference ||
          (typeof row.v === 'string' ? row.v.trim() : row.v.some((n) => n >= 0))
      )
    )
  }
  function resume(sub) {
    let item = null
    for (const key of keysFor(sub)) {
      const j = journalFor(key)
      if (!j) continue
      const form = j.forms[j.active],
        story = stories[key][j.active]
      if (complete(form) || !touched(form, story)) continue
      if (item && j.when < item.when) continue
      item = {
        name: story.name,
        desc: '第 ' + (form.pos + 1) + ' 问 · ' + story.tasks[form.pos].title,
        when: j.when,
        within: fits(story),
        act: 'go:' + href(story),
      }
    }
    return item
  }
  let live = null
  function context() {
    if (
      !live ||
      route !== 'review' ||
      args[1] !== 'story' ||
      args[2] !== live.key ||
      live.token !== viewToken
    )
      return null
    const { key, journal } = live
    const form = journal.forms[journal.active],
      story = stories[key][journal.active],
      i = form.pos
    return { key, journal, form, story, i, q: story.tasks[i], row: form.rows[i] }
  }
  function commit(touch = true) {
    const x = context()
    if (!x) return
    if (touch) x.journal.when = Date.now()
    db.episodes ??= {}
    db.episodes[x.key] = x.journal
    save()
  }
  function pen() {
    const x = context()
    if (!x?.q) return null
    const page = (x.form.scratch[x.i] ??= { grid: [], figure: [] })
    // showDrawing() writes to this object and calls the site's normal save.
    // A zoom without a single mark doesn't qualify for Continue.
    commit()
    return page
  }
  function markFirst(x, studied = false) {
    const { story, row, q } = x
    if (!studied && !ready(q, row.v)) return false
    const first = !row.day,
      pass = !studied && isRight(q, row.v)
    row.status = studied ? 'studied' : pass ? 'solved' : 'wrong'
    if (!pass && !studied) row.misses++
    row.day = today()
    row.when = Date.now()
    // One activity entry per question per sitting. A correction stays
    // attributable to its original difficulty after the student fixes it.
    if (first) logStudy('scenario', solo(row), 1, story.sub)
    commit()
    return true
  }

  // The crew respond to the inference, not the score.
  const afterLines = {
    rail: [
      '原来向右的是速度。电机停了，运行阻力还在，车就会越来越慢。',
      '能到 B！现在只剩 B 到标线这一段，要让车正好停住。',
      '标线对上了。我得把制动器的发热量写进检修单，免得把别处的损耗也算进去。',
      '两部分的总和正好等于进 B 点的动能。再去核对站台的冲量记录。',
      '负号原来记录了方向。把合力乘上停车时间，也能得到同样的结果。',
      '晚制动压缩了可用的距离。要消耗同样多的动能，制动器就得出更大的力。',
    ],
    grid: [
      '曲线穿过零点，斜率却没有变号。下一步就从斜率读出电动势。',
      '两段斜率符号相反，大小相同。理想整流后，输出方向也统一了。',
      '故障记录没错。复位方案里得设法减小内阻分去的电压。',
      '灯亮了。我把实际电压和电流记了下来，可以分开算灯和线圈的功耗了。',
      '灯上消耗一部分，线圈还会发热。现在追到最前面的风轮轴上去。',
      '账对上了。以后再添负载，就要同时看电源的总输出和设备是否还能正常工作。',
    ],
    spring: [
      '这份样品已经加入钡盐，查铁时要另取新样。',
      '我在记录单上写“未检出”。定量计算还要交代采用的假设。',
      '原子个数和电荷都能对上。这个配比正好能帮我们算氧化剂的理论用量。',
      '这是理想情况下的用量。接下来要让铁沉下来，还得给镁留在水里的余地。',
      '下限可以取，上限要留在区间外。只看数轴上的两个数字还不够。',
      '一项检测只能回答一个问题。滤液的铁浓度即使达标，其他指标也要分开查。',
    ],
    route: [
      '银镜给出了 B 的末端。倒推一步，就能判断 A 的羟基连在哪里。',
      '碳数虽然没变，羟基位置却决定了能否沿着这条路线氧化。',
      '我把划掉的氧补回去了。对照前后结构，少了两个氢，碳氧键多了一重。',
      '碳酸氢钠提供了气体中的碳，原料的碳骨架一直保留着。',
      '酯的单键氧跟着醇的烃基走。下一个结构简式就照这个连接顺序写。',
      '还要留意酯键的朝向。把两个烃基的位置互换，就会得到另一种酯。',
      '最后这项是分离后的产率。单凭它还不能判断反应达到平衡时转化了多少。',
    ],
  }

  const phase = (form, story) =>
    complete(form) ? '回看任务' : touched(form, story) ? '继续任务' : '进入任务'
  const go = (op, label, cls = 'text', attrs = '') => btn(label, 'episode:' + op, cls, attrs)
  const picture = (story, restored = false) =>
    `<img alt="" class="ep-scene" width="344" height="136" src="${scene(story, restored)}">`
  function shelfView(sub) {
    return `<section class="ep-shelf" aria-label="综合任务">
      <div class="ep-shelf-head"><h2>综合任务</h2><small>原创情境 · 可跳过剧情</small></div>
      <div class="ep-cards">${each(keysFor(sub), (key) => {
        const j = journalFor(key) || newJournal(key),
          s = stories[key][j.active],
          f = j.forms[j.active],
          done = count(f)
        return btn(
          `${picture(s, complete(f))}<span class="ep-copy"><b>${s.name}</b>
          <span>${s.blurb}</span>
          <span class="ep-invite"><span>${done ? done + ' / ' + f.rows.length + ' 问' : f.rows.length + ' 问 · 约 ' + s.time + ' 分钟'}</span>
          <strong>${phase(f, s)}${icon('right', 15)}</strong></span></span>`,
          'go:' + href(s),
          'ep-cover'
        )
      })}</div>
    </section>`
  }
  function open(key) {
    if (!Object.hasOwn(stories, key) || stories[key][0].sub !== ss()) {
      $('app').innerHTML = blank(
        '没有找到这个综合任务',
        '请从复习页选择本学科的任务。',
        '返回复习',
        'go:review'
      )
      return
    }
    const journal = journalFor(key)
    if (!journal && db.episodes && Object.hasOwn(db.episodes, key)) {
      $('app').innerHTML = blank(
        '这份任务记录无法读取',
        '记录仍在本机，可先导出备份再检查版本。',
        '学习设置',
        'settings'
      )
      return
    }
    live = { key, journal: journal || newJournal(key), token: viewToken }
    paint()
  }
  function heading(x) {
    const { story: s, journal: j, form: f } = x
    const crumb = icon('back', 16) + '复习'
    return `<div class="ep-head">
      ${btn(crumb, 'go:review', 'text muted ep-return', 'aria-label="返回复习"')}
      <div><small>${s.place}　·　原创综合任务${j.active ? '　·　变式' : ''}</small><h1>${s.name}</h1></div>
      ${go('quiet', icon(j.quiet ? 'eye' : 'right', 15) + (j.quiet ? '显示剧情' : '跳过剧情'), 'text ep-quiet', 'aria-pressed="' + j.quiet + '"')}
    </div>
    <div class="ep-nav" role="group" aria-label="选择小问，保留作答" style="--steps:${s.tasks.length}">
    ${each(s.tasks, (q, i) => {
      const r = f.rows[i],
        n = i + 1
      const tag = solo(r)
        ? 'ok'
        : filled(r)
          ? 'fixed'
          : r.misses
            ? 'miss'
            : r.hints || ready(q, r.v)
              ? 'partial'
              : ''
      const status = solo(r)
        ? '独立完成'
        : filled(r)
          ? '已核对'
          : r.misses
            ? '待订正'
            : ready(q, r.v)
              ? '待提交'
              : '待答'
      return go(
        'to:' + i,
        `<b>${filled(r) ? icon('check', 15) : n}</b><span>${q.name}</span>`,
        tag,
        `aria-label="第 ${n} 问，${q.name}，${status}" ${i === x.i ? 'aria-current="step"' : ''}`
      )
    })}</div>`
  }
  function previous(x) {
    const results = []
    x.form.rows.forEach((row, i) => {
      if (i < x.i && filled(row))
        results.push(go('to:' + i, `<small>${i + 1}</small>${esc(x.story.tasks[i].result)}`, 'ep-slip'))
    })
    return results.length ? `<div class="ep-previous"><small>已核对</small>${results.join('')}</div>` : ''
  }
  function materials(x) {
    const s = x.story
    return `<dl class="ep-data">${each(s.data, ([label, body]) => `<div><dt>${label}</dt><dd>${esc(body)}</dd></div>`)}</dl>
      <small class="ep-assume">${esc(s.note)}</small>`
  }
  function displayModel(x) {
    const { story: s, journal: j, q, row, i } = x
    const limits = q.slider
    return `<section class="surface ep-board" aria-label="现场与题图">
      ${j.quiet ? '' : `<div class="ep-still">${picture(s, complete(x.form))}</div>`}
      <div class="ep-drawing${live.pin ? ' pinned' : ''}">
        <div class="ep-model-bar"><b>${i + 1}　${q.name}</b><div>
          ${go('pin', live.pin ? '取消固定' : '固定题图', 'text ep-pin', 'aria-pressed="' + !!live.pin + '"')}
          ${go('paper', icon('pen', 15) + '草稿纸')}
          ${go('inspect', icon('expand', 15) + '放大')}</div></div>
        <div class="ep-picture" id="epPicture">${renderDiagram(s, i, row)}</div>
        ${
          !limits
            ? ''
            : `<label class="ep-slide">${limits[0]}
          <input id="epSlider" type="range" aria-label="${limits[0]}" min="${limits[1]}" max="${limits[2]}" step="1" value="${row.param}">
          <output id="epValue" for="epSlider">${row.param} ${limits[4]}</output></label>`
        }
        <p class="ep-caption">${q.cap}</p>
      </div>
      <div class="ep-situation">${materials(x)}</div>
    </section>`
  }
  function choices(q, row, alt) {
    const letters = 'ABCDE'
    return each(q.groups, (g, k) => {
      const ids = g.labels.map((_, i) => i)
      if (alt && q.kind === 'single') ids.push(ids.shift())
      return `<fieldset class="ep-group ep-${q.kind}"><legend>${g.name}</legend>
        <div>${each(ids, (i, index) =>
          go(
            'pick:' + k + ':' + i,
            (q.kind === 'single' ? ' <b>' + letters[index] + '</b>' : '') +
              '<span>' +
              esc(g.labels[i]) +
              '</span>',
            'ep-choice',
            `data-ep-group="${k}" data-ep-item="${i}" aria-pressed="${row.v[k] === i}"`
          )
        )}</div>
        </fieldset>`
    })
  }
  function answerInput(x) {
    const { row, q, journal } = x
    if (q.groups) return choices(q, row, journal.active)
    if (q.kind === 'number')
      return entry({ draft: { episode: row.v } }, q, null).replaceAll(
        'id="answer"',
        'id="answer" enterkeyhint="done"'
      )
    return `<label class="ep-molecule" for="epFormula">填写结构简式</label>
      <input id="epFormula" maxlength="64" enterkeyhint="done" value="${esc(row.v)}" placeholder="点选基团，或直接用键盘输入" spellcheck="false" autocomplete="off" autocapitalize="off">
      <div class="ep-keys" role="group" aria-label="结构简式输入栏">
      ${each(q.pieces, (s, j) => go('insert:' + j, s, 'ep-key'))}
      ${go('delete', '退格', 'ep-key') + go('clear', '清空', 'ep-key')}</div>
      <small>数字和下标均可，单键可省。请写结构简式。</small>`
  }
  const hintLabel = ['第一步提示', '再看一条提示', '已展开两条提示']
  function helpPanel(x) {
    const { row, q } = x
    const visible = q.hints.slice(0, row.hints)
    return `<div class="ep-help">
      <div class="ep-help-tabs">
        ${go('hint', icon('bulb', 16) + hintLabel[row.hints], 'text', row.hints === 2 ? 'disabled' : '')}
        ${go('lookup', icon('book', 16) + '知识速查', 'text')}
        ${go('reveal', '看本问解法', 'text muted')}
      </div>
      <div id="epHints" tabindex="-1">${each(visible, (s, i) => `<p><b>${i ? '再想一步' : '从这里入手'}</b>${esc(s)}</p>`)}</div>
      <small class="ep-help-note">${row.hints || row.reference ? '本问已用辅助，仍可继续作答。' : '提示和速查记为辅助。只看题图、操作和打草稿不计入辅助。'}</small>
    </div>`
  }
  function answerLabel(q, v) {
    if (q.groups)
      return q.groups
        .map((g, i) => {
          const label = v[i] >= 0 ? g.labels[v[i]] : '未选'
          return q.groups.length === 1 ? label : g.name + ' ' + label
        })
        .join('，')
    if (!v.trim()) return '未填写'
    if (q.kind === 'molecule') return v.replace(/\d/g, (n) => '₀₁₂₃₄₅₆₇₈₉'[n])
    const raw = v.trim(),
      n = numeric(q, raw)
    return Number.isFinite(n) ? compact(n) + ' ' + q.unit : raw
  }
  function reply(x) {
    const { q, row, form, i } = x
    const marks = solo(row)
      ? '独立答对'
      : row.status === 'studied'
        ? '对照学习'
        : row.misses
          ? '已订正'
          : '用过辅助，已答对'
    const next = form.rows.findIndex((r, k) => k > i && !filled(r))
    const index = next < 0 ? form.rows.findIndex((r) => !filled(r)) : next
    const link = index < 0 ? ['summary', '查看任务报告'] : ['to:' + index, '继续第 ' + (index + 1) + ' 问']
    return `<div id="epReply" class="ep-reply" tabindex="-1" role="status">
      <h3>${icon(row.status === 'studied' ? 'book' : 'check', 18)}${marks}</h3>
      <p class="ep-answerline"><b>${row.status === 'studied' ? '参考结果' : '本问结果'}</b>
          ${esc(q.summary || answerLabel(q, correctDraft(q)))}</p>
      ${row.status === 'studied' ? '<p class="ep-your" data-tex-skip>原作答　' + esc(answerLabel(q, row.v)) + '</p>' : ''}
      <ol>${each(q.steps, (s) => '<li>' + esc(s) + '</li>')}</ol>
      </div>
      <div class="ep-after">${go('lookup', icon('book', 16) + '知识速查') + go(link[0], link[1] + icon('arrow', 17), 'btn primary')}</div>`
  }
  function noteBox(row, keep = false) {
    const keys = ['＋', '−', '×', '÷', '√', '²', '³', '⁺', '⁻', '→', '⇌', 'Δ', '×10^']
    return `<details class="ep-note" id="epNotes" ${keep ? 'open' : ''}><summary>${icon('note', 16)}本问笔记 <small id="epCount">${row.note.length} / 1000</small>${icon('down', 15)}</summary>
      <textarea id="epNote" maxlength="1000" placeholder="写下列式、想到的条件，或留一句给下次的自己。" aria-label="本问笔记">${esc(row.note)}</textarea>
      <div class="ep-keys">${each(keys, (s, j) => go('symbol:' + j, s, 'ep-key', 'data-ep-symbol="' + s + '"'))}</div></details>`
  }
  function worksheet(x, keep = false) {
    const { story: s, form: f, i, q, row, journal: j } = x
    return `<section class="surface ep-work" aria-label="第 ${i + 1} 问">
      ${j.quiet ? '' : tripSpeak(s.crew, filled(row) ? afterLines[s.key][i] : q.line)}
      <div class="ep-status"><span>第 ${i + 1} / ${f.rows.length} 问</span>
       ${go('material', icon('sheet', 15) + '题设与记录', 'text')}</div>
      <h2 tabindex="-1" id="epPrompt">${q.title}</h2>
      <p class="ep-ask">${esc(q.ask)}</p>${previous(x)}
      ${
        filled(row)
          ? reply(x)
          : `<div class="ep-responses">${answerInput(x)}</div>
        <div id="epMistake" tabindex="-1" role="status" ${row.status === 'wrong' ? '' : 'hidden'}>
        ${row.status !== 'wrong' ? '' : `<b>${icon('bulb', 16)}再想一想</b><p>${esc(feedback(q, row.v))}</p>`}</div>
        <div class="ep-action">${go('check', row.misses ? '再次核对' : '核对这一步', 'btn primary')}
          ${go('to:' + ((i + 1) % s.tasks.length), i === s.tasks.length - 1 ? '回到首问' : '暂存，下一问', 'text muted')}
        </div>${helpPanel(x)}`
      }
      ${noteBox(row, keep)}
      <div class="ep-footer"><small>${storageOK ? '作答与草稿保存在本机' : '本机保存异常，请导出备份'}</small>
        ${complete(f) ? go('summary', '任务报告') : go('issue', '反馈本问', 'text muted')}</div>
    </section>`
  }
  function summary(x) {
    const { story: s, form: f, journal: j } = x,
      n = f.rows.length
    const best = f.rows.filter(solo).length
    const problem = f.rows.findIndex((row) => !solo(row))
    const next = s.tasks[problem < 0 ? s.tasks.length - 1 : problem],
      skill = bySkill[next.skill]
    const reason =
      problem < 0
        ? '本组每一问都在首次核对时独立完成。'
        : '先回看「' + next.name + '」，再从相关知识点试一次独立练习。'
    const other = j.forms[1 - j.active]
    return `<section class="ep-summary surface">
      <div>${j.quiet ? '' : picture(s, true)}
       <div class="ep-review-head"><small>已核对 ${n} 问　·　首次独立答对</small>
        <h2 id="epOutcome" tabindex="-1">${best} / ${n} 问</h2>
        ${j.quiet ? '' : tripSpeak(s.crew, s.close)}
       </div>${replay(x)}</div>
      <div class="ep-list"><h2>逐问复盘</h2>
       ${each(s.tasks, (q, i) => {
         const row = f.rows[i]
         return go(
           'to:' + i,
           `<div><b>${i + 1}　${q.name}</b><small>${q.result}</small></div>
             <span>${solo(row) ? '独立' : row.status === 'studied' ? '看过解法' : row.misses ? '已订正' : '有辅助'}</span>${icon('right', 16)}`,
           'ep-outcome ' + (solo(row) ? 'ok' : '')
         )
       })}
       <p class="ep-reason">${reason}</p>
       <small class="ep-help-note">每问首次提交计入学习记录，提示、速查和看解法不计为独立完成。</small>
       <div class="ep-more">
        ${btn(icon('book', 16) + esc(skill.name), 'go:lesson/' + skill.id, 'text')}
        <div>${go('restart', icon('repeat', 16) + '重做本组', 'text muted')}
          ${go('swap', (other ? (complete(other) ? '回看' : '继续') : '换条件再练') + (other ? (j.active ? '原组' : '变式') : '') + icon('arrow', 16), 'btn primary')}</div>
       </div>
      </div>
    </section>`
  }

  function focusOn(id, place = 'nearest') {
    const node = $(id)
    if (!node) return
    node.focus({ preventScroll: true })
    node.scrollIntoView({ block: place, behavior: 'instant' })
    const panel = document.querySelector('.ep-drawing.pinned')
    if (panel && getComputedStyle(panel).position === 'sticky') {
      const obscured = panel.getBoundingClientRect().bottom + 10 - node.getBoundingClientRect().top
      if (obscured > 0) window.scrollBy({ top: -obscured, behavior: 'instant' })
    }
  }
  function refreshDiagram(x) {
    $('epPicture').innerHTML = renderDiagram(x.story, x.i, x.row)
  }
  function revise(x) {
    if (x.row.status === 'wrong') x.row.status = 'open'
    $('epMistake').hidden = true
    commit()
  }
  function showError(msg) {
    const el = $('epMistake')
    el.hidden = false
    el.textContent = msg
    focusOn('epMistake')
  }
  function wire(x) {
    const { row, q } = x
    if ($('epSlider'))
      $('epSlider').oninput = (e) => {
        row.param = +e.target.value
        $('epValue').textContent = row.param + ' ' + q.slider[4]
        refreshDiagram(x)
        commit()
      }
    const input = $('answer') || $('epFormula')
    if (input) {
      const readout = () => {
        if (q.kind !== 'number') return
        const n = numeric(q, row.v)
        $('numberHelp').textContent = Number.isFinite(n)
          ? '按 ' + Number(n.toPrecision(9)) + ' ' + q.unit + ' 核对'
          : '支持小数、分数、根号和科学计数法'
      }
      readout()
      input.oninput = () => {
        row.v = input.value.slice(0, 64)
        input.removeAttribute('aria-invalid')
        readout()
        revise(x)
      }
      input.onkeydown = (e) => {
        if (e.key === 'Enter' && !e.isComposing && !e.repeat) {
          e.preventDefault()
          check(x)
        }
      }
    }
    $('epNote').oninput = (e) => {
      row.note = e.target.value.slice(0, 1000)
      $('epCount').textContent = row.note.length + ' / 1000'
      commit()
    }
  }
  function paint(focus, keep = false) {
    const x = context()
    if (!x) return
    const { story: s, q, form: f } = x
    const notes = keep && $('epNotes')?.open
    document.title = s.name + ' · ' + (q ? q.name : '任务报告') + ' · 理化岛'
    $('app').innerHTML = `<div class="ep-desk ep-${x.key}${x.journal.quiet ? ' quiet' : ''}">
      ${heading(x)}
      ${!q ? summary(x) : `<div class="ep-layout">${displayModel(x)}${worksheet(x, notes)}</div>`}
      ${q && complete(f) ? '<div class="ep-reminder">' + go('summary', '全部小问已核对，查看任务报告' + icon('right', 16)) + '</div>' : ''}
      </div>`
    if (q) wire(x)
    else if ($('epReplaySlider'))
      $('epReplaySlider').oninput = (e) => {
        x.form.replay = +e.target.value
        refreshReplay(x)
      }
    if (focus === 'step') {
      const el = $(q ? 'epPrompt' : 'epOutcome')
      el?.focus({ preventScroll: true })
      const target =
        q && x.i > 0 && matchMedia('(max-width:820px)').matches
          ? document.querySelector('.ep-work .trip-speech,.ep-work .ep-status')
          : document.querySelector('.ep-desk')
      target?.scrollIntoView({ block: 'start', behavior: 'instant' })
    } else if (focus) focusOn(focus)
  }
  function check(x) {
    if (filled(x.row)) return
    if (!markFirst(x)) {
      if (x.q.groups) {
        const k = x.row.v.findIndex((n) => n < 0)
        return showError('请先完成「' + x.q.groups[k].name + '」。')
      }
      const number = x.q.kind === 'number'
      $(number ? 'answer' : 'epFormula').setAttribute('aria-invalid', 'true')
      return showError(
        number
          ? '请填写有效的数值。可用小数、分数、根号或科学计数法，单位需与题目相符。'
          : '请先拼写结构简式。'
      )
    }
    paint(filled(x.row) ? 'epReply' : 'epMistake', true)
  }
  function insert(input, value, op) {
    if (!input) return
    const start = input.selectionStart ?? input.value.length,
      end = input.selectionEnd ?? start
    if (op === 'clear') input.value = ''
    else if (op === 'delete')
      input.setRangeText('', start === end ? Math.max(0, start - 1) : start, end, 'end')
    else {
      if (input.value.length + value.length - end + start > input.maxLength) return
      input.setRangeText(value, start, end, 'end')
    }
    if (!matchMedia('(pointer:coarse)').matches) input.focus({ preventScroll: true })
    input.dispatchEvent(new Event('input', { bubbles: true }))
  }
  function showReference(x) {
    const skill = bySkill[x.q.skill]
    if (!filled(x.row)) {
      x.row.reference = true
      commit()
      const note = document.querySelector('.ep-help-note')
      if (note) note.textContent = '本问已用辅助，仍可继续作答。'
    }
    pop(
      '知识速查 · ' + plainMath(skill.name),
      `<div class="ep-reference">${principle(skill)}</div>
      <div class="actions">${btn('返回本问', 'close', 'btn primary') + btn('查看完整课程', 'go:lesson/' + skill.id, 'text')}</div>`
    )
  }
  function issue(x) {
    const release = document.querySelector('meta[name="island-release"]')?.content || '开发版'
    const title = '[综合任务] ' + x.story.name + ' · 第 ' + (x.i + 1) + ' 问'
    const body =
      '任务编号 ' +
      x.key +
      '-' +
      (x.journal.active ? 'B' : 'A') +
      '-' +
      (x.i + 1) +
      '\n版本 ' +
      release +
      '\n考点 ' +
      x.q.skill +
      '\n\n我遇到的问题\n'
    const url =
      'https://github.com/kvx07/LiHuaGo/issues/new?title=' +
      encodeURIComponent(title) +
      '&body=' +
      encodeURIComponent(body)
    pop(
      '反馈本问',
      `<p>${esc(title)}</p><p>将打开 GitHub 反馈页，自动附上版本与题号。不会附带你的作答和笔记。</p>
      <div class="actions"><a class="btn primary" href="${esc(url)}" target="_blank" rel="noopener noreferrer">前往填写 ${icon('external', 15)}</a>
      ${btn('返回', 'close', 'text')}</div>`
    )
  }
  handlers.episode = (op, ...rest) => {
    const el = rest.pop()
    const x = context()
    if (!x) return
    const { q, row, story: s, form: f, journal: j, i } = x
    const index = +rest[0],
      which = +rest[1]
    if ((op === 'to' && int(index, f.rows.length - 1)) || (op === 'summary' && complete(f))) {
      closePop()
      f.pos = op === 'to' ? index : f.rows.length
      commit()
      paint('step')
      return
    }
    if (op === 'quiet') {
      j.quiet = !j.quiet
      commit(false)
      paint(undefined, true)
      document.querySelector('.ep-quiet')?.focus({ preventScroll: true })
      return
    }
    if (!q) {
      if (!complete(f)) return
      if (op === 'trial' && $('epTrials') && int(index, $('epTrials').children.length - 1)) {
        f.replay = s.key === 'grid' ? (f.replay ?? replayStart(s)) ^ (1 << index) : index
        refreshReplay(x, index)
      } else if (op === 'swap') {
        j.active = 1 - j.active
        j.forms[j.active] ??= newForm(stories[s.key][j.active])
        commit()
        paint('step')
      } else if (op === 'restart') {
        pop(
          '重新做这一组？',
          `<p>清空本组的作答、笔记和手绘草稿。另一组任务不受影响，原有学习记录仍保留。</p>
          <div class="actions">${btn('保留现状', 'close', 'btn') + go('confirm', '重做本组', 'btn primary')}</div>`
        )
      } else if (op === 'confirm' && $('modal').open) {
        closePop()
        j.forms[j.active] = newForm(s, f.rows.map(evidenceRow))
        commit()
        paint('step')
      }
      return
    }
    if (op === 'pin') {
      live.pin = !live.pin
      el.setAttribute('aria-pressed', String(live.pin))
      el.textContent = live.pin ? '取消固定' : '固定题图'
      document.querySelector('.ep-drawing')?.classList.toggle('pinned', live.pin)
      return
    }
    if (op === 'material')
      return pop(
        '题设与记录',
        `<div class="ep-material">${materials(x)}${previous(x)}</div>
        <div class="actions">${btn('返回本问', 'close', 'btn primary')}</div>`
      )
    if (op === 'inspect' || op === 'paper')
      return showDrawing($('epPicture').querySelector('svg'), op === 'inspect' ? 'figure' : 'grid')
    if (op === 'symbol') return insert($('epNote'), el.dataset.epSymbol)
    if (op === 'lookup') return showReference(x)
    if (op === 'issue') return issue(x)
    if (filled(row)) return
    if (op === 'check') return check(x)
    if (op === 'pick' && q.groups?.[index]?.labels?.[which] != null) {
      row.v[index] = which
      for (const b of document.querySelectorAll(`[data-ep-group="${index}"]`))
        b.setAttribute('aria-pressed', String(+b.dataset.epItem === which))
      revise(x)
      refreshDiagram(x)
      return
    }
    if (['insert', 'delete', 'clear'].includes(op) && q.kind === 'molecule')
      return insert($('epFormula'), q.pieces[index] ?? '', op)
    if (op === 'hint' && row.hints < 2) {
      row.hints++
      commit()
      paint('epHints', true)
    } else if (op === 'reveal') {
      pop(
        '只看这一问的解法？',
        `<p>本问会记为对照学习，其他问题仍可独立完成。也可以先看一条提示。</p>
        <div class="actions">${btn('继续作答', 'close', 'btn') + go('study', '展开本问并记为学习', 'btn primary')}</div>`
      )
    } else if (op === 'study' && $('modal').open) {
      closePop()
      markFirst(x, true)
      paint('epReply', true)
    }
  }
  return { validate, shelf: shelfView, open, evidence, resume, pen }
})()
function validEpisodes(value) {
  return islandEpisodes.validate(value)
}
function episodeShelf(sub) {
  return islandEpisodes.shelf(sub)
}
function episodePage(key) {
  return islandEpisodes.open(key)
}
function episodeEvidence(s) {
  return islandEpisodes.evidence(s)
}
function episodeActive(sub) {
  return islandEpisodes.resume(sub)
}
function episodeDrawing() {
  return islandEpisodes.pen()
}
