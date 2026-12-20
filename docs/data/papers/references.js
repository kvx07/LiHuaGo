'use strict'
// 学生卷排版会连续编号。题目键沿用资料中的题号，避免读档、复习记录随 PDF 编排改变。
const printedPairs = { 'P2024-天津': 9, 'P2026-天津': 9, 'P2024-海南': 14 }
function studentBooklet(item) {
  const { p, num } = item,
    pages = studentPages[p.id]
  if (!pages || p.sub !== 'P') return null
  const paired = printedPairs[p.id]
  const first = num + (num > paired ? 1 : 0) - (p.id === 'P2026-江西' && num > 9 ? 1 : 0)
  const end = first + (num === paired ? 1 : 0)
  const page = pages[first - 1],
    last = pages[end - 1]
  if (!page || !last) return null
  const area = p.region.replace(/^浙江（([16]月)）$/, '$1浙江')
  const label = first === end ? String(first) : first + '、' + end
  const location = page === last ? String(page) : page + '–' + last
  const url =
    'https://web.crsnet.cn/papers/' + p.year + '/' + encodeURIComponent(area) + '/view/student#page=' + page
  return { url, first, end, page, last, label, location }
}
function fixedSource(item) {
  const { p, num } = item
  const line = paperLines[p.id]?.[num - 1]
  return p.url + (line ? '#L' + line : p.url.endsWith('题目.md') ? '#第' + num + '题' : '')
}
const proofBase =
  'https://github.com/qingshuo/China-Gaokao-Papers-Collection/blob/b33ea3dd5427afa963a944808d3a6c0183fc454e/papers/'
const paperProofs = {
  'P2022-河北-3': [
    '公开归档文本和学生卷第 1 页均写有 1∶n 的升速箱，但参考答案所指的 C 项漏写因子 n。本题保留原貌供研读，不计入自动评分。',
  ],
  'P2023-天津-8': ['归档题型栏误标单选。题干问“正确的有”，题目答案和逐项解析均支持 A、D。按多选核对。'],
  'P2023-湖北-7': [
    '归档解析的横坐标差漏写了 20 cm。按题干 b 的横坐标 120 cm 计算，120＋40/3＝400/3，确为 4/3 个波长。',
  ],
  'P2023-湖南-14': [
    '按题意把速度差可以忽略视为共速。严格按连续模型，两棒之差满足 Δv＝v₀exp[−B²L²t/(mR)]，只在时间趋于无穷时趋零。相对位移的答案是这一极限。',
  ],
  'P2023-重庆-15': [
    '归档最后一行化简时常数项符号有误。代 n＝1 必须还原首次时间 T。这里按前一行三段等比数列之和校正。分区场按题设作理想化计算，闭合路径上持续加速需有外部供能，不能只靠静电场。',
  ],
  'P2025-陕晋宁青-15': [
    '归档第 3 问的末态条件不相容。由恒力作用前后质心速度 v₀/5、4v₀/5 及形式解 t₂＝2l₀/v₀，质心应前进 l₀。按题设位置，两粒子分别前进 l₀/11 与 l₀，质心只前进 9l₀/11。前两问可独立求解。',
  ],
  'P2022-北京-20': ['本卷正文共 20 题。末题的题号注释误作 22，按正文连续编号。'],
  'P2025-湖北-10': [
    '多选题第 10 题为 4 分，按卷首题型说明校正。',
    proofBase + '2025/HB/物理/2025湖北.pdf',
    '第 1 页',
  ],
  'P2026-河北-11': ['实验题第 11 题按印刷分值计 8 分。', proofBase + '2026/HE/物理/2026河北.pdf', '第 6 页'],
  'P2025-浙江（6月）-14': [
    '第 14 题的两个实验各 7 分，共 14 分。',
    proofBase + '2025/ZJ/物理/2025浙江6月.pdf',
    '第 9–10 页',
  ],
  'P2026-浙江（6月）-14': [
    '第 14 题的两个实验分别为 6 分和 8 分，共 14 分。',
    proofBase + '2026/ZJ/物理/2026浙江6月.pdf',
    '第 9–10 页',
  ],
  'P2026-浙江（1月）-14': ['学生卷第 5 页标明三个实验共 14 分，按 6、6、2 分合计。'],
  'P2026-广西-15': ['停在磁场内部时，做功应取实际位移对应的梯形面积。归档解析只列出恰好到达顶点时的结果。'],
  'P2026-贵州-15': ['已补上距离平方的顶点不在飞行时间范围内时的端点取值。'],
  'P2026-四川-15': ['如果甲先离开磁场，可在无场区与乙相遇。整理时保留先于乙或与乙同时到达边界的情况。'],
}
function sourceNote(item) {
  const { p, num, key } = item
  if (p.sub === 'C' && chemistryNotes[key]) return [chemistryNotes[key]]
  if (paperProofs[key]) return paperProofs[key]
  if (printedPairs[p.id] === num) return ['归档中两组实验使用相同题号，合计 12 分。学生卷单独排了两个题号。']
  if (p.id === 'P2026-江西' && num > 9)
    return ['归档缺少第 9 题，学生卷从这里起连续排版，编号比资料中的题号小 1。此卷不参与考频统计。']
  return null
}
// A link is displayed only if the exact file was checked. No third-party scripts
// run in the app. An opt-in reader can load images for a shared stem and a question.
function chemistrySource(item) {
  const { p, num } = item
  if (p.sub !== 'C') return null
  const map = chemistryLedger[p.id],
    row = map?.[num]
  if (!row) return null
  const [crop, page, answer, letter, enabled, prior, more = 0, bounds = null, lead = ''] = row
  const file = (key) => (key ? chemistryFiles[key[0]] + key[1] + '.webp' : '')
  const context = prior && map[prior]
  return {
    url: file(crop || page),
    hasCrop: !!crop,
    page: page[1] + 1,
    full: file(page),
    next: Array.from({ length: more }, (_, index) => file([page[0], page[1] + index + 1])),
    context: context ? file(context[0] || context[1]) : '',
    prior,
    bounds,
    lead,
    contextBounds: context?.[7],
    analysis: file(answer),
    choice: letter,
    enabled: !!enabled && !p.extra,
  }
}
function sourceChoice(item) {
  return item.p.sub === 'P' ? physicsChoices[item.p.id]?.[item.num - 1] : chemistrySource(item)?.choice
}
function answerLetters(item) {
  if (!item || item.p.extra) return ''
  if (item.p.sub === 'C') {
    const link = chemistrySource(item)
    return link?.enabled ? link.choice : ''
  }
  return item.key === 'P2022-河北-3' ? '' : sourceChoice(item) || ''
}
// A range comes from a section boundary, never from how many letters an item
// happens to have. For instance, Shandong chemistry permits one OR two.
function choiceFormat(item) {
  if (!answerLetters(item)) return ''
  const { year, region, sub } = item.p,
    n = item.num
  if (sub === 'C') {
    const from =
      region === '山东'
        ? 11
        : region === '海南'
          ? 9
          : year === 2022 && region === '河北'
            ? 10
            : year === 2022 && region === '湖南'
              ? 11
              : Infinity
    if (n >= from) return '可多选'
    return '单选'
  }
  if (['北京', '上海', '江苏'].includes(region)) return '单选'
  const cutoff = region.startsWith('浙江')
    ? year >= 2025
      ? 10
      : 13
    : region === '湖南' && year < 2026
      ? 6
      : { 天津: 5, 山东: 8, 福建: 4, 海南: 8, 安徽: 8 }[region] || 7
  return n > cutoff ? '多选' : '单选'
}
