'use strict'
// Each sequence crosses a chapter boundary. Select one multi-step problem for each decision.
const links = [
  [
    '从受力到分段运动',
    '先比较货箱和传送带的速度，画出货箱受到的摩擦力。再分别求出两者同速和货箱到达末端的时刻，哪个先到，第一段就算到哪里。',
    'P03-2 P04-3 P04-4 P08-4',
  ],
  [
    '从刹车到碰撞后滑行',
    '刹车结束时两车各有多快？把这两个速度作为碰前速度。碰撞时间很短，外力的冲量可忽略时用动量守恒。碰后再用动能定理求滑行距离。',
    'P02-2 P14-1 P14-2 P31-1',
  ],
  [
    '滑道、圆弧与落点',
    '先用机械能守恒求小球在圆弧上的速度，再沿半径列牛顿第二定律，检查轨道能否提供所需的支持力。离开轨道时，速度沿切线方向。',
    'P08-3 P06-2 P05-2 P31-3',
  ],
  [
    '万有引力与能量',
    '在圆轨道上，万有引力提供向心力。转入椭圆轨道后，先在同一个点比较点火前后的速度，再判断机械能怎样变化。',
    'P06-1 P07-1 P07-2 P08-2',
  ],
  [
    '电场加速与有界磁场',
    '先用电场力做功求粒子进入磁场时的速率。过入射点作速度的垂线，沿洛伦兹力方向找圆心，再看圆弧先碰到哪条边。',
    'P10-1 P10-3 P18-2 P32-1',
  ],
  [
    '切割磁感线的导体棒',
    '先看两棒之间回路的面积怎样变，再判断感应电流方向。分别画出两根棒受到的安培力，用系统减少的机械能核对产生的焦耳热。',
    'P13-1 P18-1 P19-2 P32-2',
  ],
  [
    '电学读图与测量',
    '在电路图上圈出电压表的两个接线点，标出电流表所在的支路。把两表的读数写成一个关系式，再和图线的斜率、截距对照。',
    'P11-3 P12-3 P22-1 P33-2',
  ],
  [
    '振动、传播与波形',
    '先读横轴。振动图像记录一个质点随时间的运动，波形图记录某一时刻各点的位置。两张波形图之间，波可能还多传播了整数个波长。',
    'P15-1 P16-1 P16-2',
  ],
  [
    '活塞与热力学',
    '活塞能自由移动时，先根据受力平衡求气体压强。碰到限位后，体积不再变。把刚接触限位时的状态作为前后两段的共同条件。',
    'P03-3 P24-1 P24-2 P25-1',
  ],
  [
    '光、电与微观能量',
    '原子从高能级跃迁到低能级，能级差就是发出一个光子的能量。先和金属的逸出功比较，再用剩余的能量求光电子的最大初动能。',
    'P13-2 P26-1 P26-2 P10-1',
  ],
  [
    '从离子反应到流程除杂',
    '把需要除去和需要保留的离子分成两列。分别求出杂质已基本沉淀、目标离子刚开始沉淀时的条件，取同时满足两边要求的范围。',
    'C01-2 C08-1 C11-5 C24-2',
  ],
  [
    '氧化还原与滴定换算',
    '先由标准液的浓度和消耗体积求物质的量。再根据得失电子总数相等，求出分取溶液中的待测物。最后按分取体积占比还原到整份试样。',
    'C01-4 C03-1 C02-5 C25-2',
  ],
  [
    '反应原理与生产条件',
    '题目问的是反应快慢、平衡转化率，还是单位时间的产量？先认准要比较的量，再分别讨论温度和压强对速率及平衡的影响。',
    'C09-2 C10-2 C10-3 C26-2',
  ],
  [
    '滴定曲线与微粒守恒',
    '先比较加入的酸、碱的物质的量，判断谁还剩余。列出混合后溶液中的主要微粒，再用电荷守恒和物料守恒核对各微粒的浓度。',
    'C01-3 C11-1 C11-3 C11-4',
  ],
  [
    '电化学装置与离子膜',
    '先在图上标出哪一极失电子、哪一极得电子。再看每边溶液净增了哪种电荷，结合膜允许通过的离子判断移动方向。',
    'C01-4 C06-2 C12-2 C12-3',
  ],
  [
    '从元素位置到分子性质',
    '从价电子排布出发，数中心原子周围的成键电子对和孤电子对。画出分子的空间结构，检查各个键的极性能否相互抵消。',
    'C04-2 C13-1 C14-1 C14-3',
  ],
  [
    '晶胞、密度与缺陷',
    '先算一个晶胞实际含有多少个粒子，再用密度乘晶胞体积求质量。若某种离子有空位，剩下的离子仍要满足整个晶体呈电中性。',
    'C02-3 C15-2 C15-3 C26-1',
  ],
  [
    '从谱图到合成路线',
    '先用燃烧数据确定原子个数比，再看氢谱有几组峰、峰面积之比是多少。画出候选结构，逐个核对反应位置和碳原子数。',
    'C16-1 C16-2 C18-3 C18-5',
  ],
  [
    '酯、聚合物与水解',
    '沿聚酯主链标出每一个酯基，再检查两端是否还有羧基。算耗碱量时，把水解消耗的碱和端基中和消耗的碱分别列出。',
    'C07-2 C18-4 C20-2',
  ],
  [
    '气体定量与实验误差',
    '把气体从发生装置到吸收装置的路径画出来。逐段检查有没有漏气、夹带水蒸气或吸收不完全，再判断测得的质量偏大还是偏小。',
    'C02-4 C05-2 C25-1',
  ],
].map(([name, how, ids], i) => ({ name, how, ids: ids.split(' '), i, sub: ids[0] }))
function bridge(s) {
  const path =
    links.find((l) => l.ids.includes(s.id)) ||
    links.find((l) => l.ids.some((k) => k.startsWith(s.code + '-')))
  if (!path) return ''
  return (
    '<div class="surface pane sect"><div class="eyebrow">跨章串联</div><h3>' +
    path.name +
    '</h3><p class="muted ruletext">' +
    esc(path.how) +
    '</p>' +
    (!caseInScope(path)
      ? '<small class="further-note">包含当前范围以外的章节，可留到之后再练。</small>'
      : '') +
    btn('串起来练 ' + path.ids.length + ' 题' + icon('arrow'), 'chain:' + path.i, 'text') +
    '</div>'
  )
}
function pathsPane() {
  const section = (l) => `<details class="surface recap">
       <summary><span>${esc(l.name)}</span><small>${l.ids.length} 题</small>${icon('down', 16)}</summary>
       <p>${esc(l.how)}</p>
       <ol>${l.ids.map((k) => '<li>' + esc(bySkill[k].name) + '</li>').join('')}</ol>
       <div class="actions">
         ${btn('分项练习' + icon('arrow'), 'chain:' + l.i, 'text')}
         ${btn('同一材料练四问', casePath(chooseCase(l)), 'btn mini')}
       </div></details>`
  const all = links.filter((l) => l.sub === ss())
  const current = all.filter(caseInScope)
  const other = all.filter((l) => !current.includes(l))
  const progress = (l) => {
    const id = caseCode(l.i),
      a = db.cases[id + 'a'],
      b = db.cases[id + 'b']
    if (a?.weak || b?.weak) return 0
    if ((hasCaseWork(a) && a.status !== 'done') || (hasCaseWork(b) && b.status !== 'done')) return 1
    if (l.ids.some((k) => bySkill[k].qs.some(missed))) return 2
    if (l.ids.some((k) => bySkill[k].code === schoolFocus())) return 3
    return 4 + Number(!!a?.rounds) + Number(!!b?.rounds)
  }
  current.sort((a, b) => progress(a) - progress(b) || a.i - b.i)
  const more = (title, list) =>
    list.length
      ? `<details class="more-links">
       <summary>${esc(title)} · ${list.length} 个专题${icon('down', 15)}</summary>
       ${list.map(section).join('')}</details>`
      : ''
  return `<section class="sect link-shelf">
       ${cardsHeader('跨章串联')}
       ${caseDoor(current)}
       ${current.slice(0, 2).map(section).join('')}
       ${more('其余在学专题', current.slice(2))}
       ${more('含范围外章节', other)}
       </section>`
}
handlers.chain = (i) => {
  const l = links[i]
  const qs = l.ids.map((id, j) => {
    const s = bySkill[id],
      a = s.qs[j === l.ids.length - 1 ? 3 : 2]
    return won(a) ? s.qs[a.level === 3 ? 2 : 3] : a
  })
  start(qs, 'chain', l.name)
}
