'use strict'
// Each sequence crosses a chapter boundary. Select one multi-step problem for each decision.
const links = [
  [
    '从受力到分段运动',
    '摩擦方向看相对滑动，过程终点比较同速位置与物体边界。最后核对系统的热量。',
    'P03-2 P04-3 P04-4 P08-4',
  ],
  [
    '从刹车到碰撞后滑行',
    '先确定相遇前的速度。短暂碰撞看外力冲量，后续滑行看合力做功。',
    'P02-2 P14-1 P14-2 P31-1',
  ],
  [
    '滑道、圆弧与落点',
    '先用功能关系算速度，沿半径找离轨条件，最后用两个方向共用的时间求落点。',
    'P08-3 P06-2 P05-2 P31-3',
  ],
  ['万有引力与能量', '先分清匀速圆周和变轨过程，比较不同轨道的速度、周期与能量。', 'P06-1 P07-1 P07-2 P08-2'],
  [
    '电场加速与有界磁场',
    '电场做功改速率，磁场改变方向。在交界处把同一速度交给下一段。',
    'P10-1 P10-3 P18-2 P32-1',
  ],
  [
    '切割磁感线的导体棒',
    '依次追踪磁通量、回路电流、安培力和能量。双棒要分别画受力图。',
    'P13-1 P18-1 P19-2 P32-2',
  ],
  [
    '电学读图与测量',
    '还原真实电路，看清电表测了谁的电压，再判断斜率、截距的物理意义。',
    'P11-3 P12-3 P22-1 P33-2',
  ],
  [
    '振动、传播与波形',
    '先看横轴是时刻还是位置。用质点运动判断传播方向，再排查整周期多解。',
    'P15-1 P16-1 P16-2',
  ],
  [
    '活塞与热力学',
    '受力决定压强，几何关系给体积。分段列状态方程后，用内能变化核对做功和热量。',
    'P03-3 P24-1 P24-2 P25-1',
  ],
  [
    '光、电与微观能量',
    '区分能级差、单个光子的能量和电子最大初动能，最后用电压检验。',
    'P13-2 P26-1 P26-2 P10-1',
  ],
  [
    '从离子反应到流程除杂',
    '先列出杂质和目标离子。用溶度积圈出可用条件，再检查滤液中带入的杂质。',
    'C01-2 C08-1 C11-5 C24-2',
  ],
  [
    '氧化还原与滴定换算',
    '标变价元素，沿电子转移关系追溯待测量，最后处理分取比例和误差。',
    'C01-4 C03-1 C02-5 C25-2',
  ],
  [
    '反应原理与生产条件',
    '先分清热效应、反应速率和平衡限度，再判断改变温压是否真的改善目标。',
    'C09-2 C10-2 C10-3 C26-2',
  ],
  [
    '滴定曲线与微粒守恒',
    '找出反应前、恰好反应和过量区。先定性列物种，再用电荷和物料关系定量。',
    'C01-3 C11-1 C11-3 C11-4',
  ],
  [
    '电化学装置与离子膜',
    '从价态变化定电极，外电路追电子，内电路查电荷平衡，计算时核对效率。',
    'C01-4 C06-2 C12-2 C12-3',
  ],
  [
    '从元素位置到分子性质',
    '先排电子，再看成键和孤电子对。空间构型决定偶极能否抵消。',
    'C04-2 C13-1 C14-1 C14-3',
  ],
  [
    '晶胞、密度与缺陷',
    '先用边界均摊计数，把密度换成晶胞质量，再用电中性检查离子价态。',
    'C02-3 C15-2 C15-3 C26-1',
  ],
  [
    '从谱图到合成路线',
    '先确定分子式与等效氢，再判断官能团和反应位置，最后用碳数排除错误路线。',
    'C16-1 C16-2 C18-3 C18-5',
  ],
  ['酯、聚合物与水解', '先找能水解的键，再看产物能否继续耗碱。聚合物还要检查端基。', 'C07-2 C18-4 C20-2'],
  ['气体定量与实验误差', '从气体的量追到反应物，再检验净化、吸收和称量的偏差方向。', 'C02-4 C05-2 C25-1'],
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
    path.how +
    '</p>' +
    btn('串起来练 ' + path.ids.length + ' 题' + icon('arrow'), 'chain:' + path.i, 'text') +
    '</div>'
  )
}
function pathsPane() {
  return (
    '<section class="sect">' +
    cardsHeader('跨章串联', 'go:cases/' + ss(), '综合大题') +
    links
      .filter((l) => l.sub === ss())
      .map(
        (l) =>
          '<details class="surface recap"><summary><span>' +
          l.name +
          '</span><small>' +
          l.ids.length +
          ' 题</small>' +
          icon('down', 16) +
          '</summary><p>' +
          l.how +
          '</p><ol>' +
          l.ids.map((k) => '<li>' + esc(bySkill[k].name) + '</li>').join('') +
          '</ol>' +
          '<div class="actions">' +
          btn('分项练习' + icon('arrow'), 'chain:' + l.i, 'text') +
          btn('共用材料 · 四问', casePath(chooseCase(l)), 'btn mini') +
          '</div>' +
          '</details>'
      )
      .join('') +
    '</section>'
  )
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
