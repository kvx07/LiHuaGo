'use strict'
// Printed page numbers from the 2017 edition as revised in 2020. See data/README.md.
const curriculumGuide = Object.create(null)
function guideGroup(prefix, heading, pages) {
  for (let i = 0; i < pages.length; i++) {
    const ref = prefix + '.' + (i + 1)
    curriculumGuide[ref] = {
      ref,
      heading: typeof heading === 'string' ? heading : heading[i],
      page: pages[i],
      items: [],
    }
  }
}
guideGroup('PB1.1', '机械运动与物理模型', [11, 11, 11, 12])
guideGroup('PB1.2', '相互作用与运动定律', [12, 12, 12, 13])
guideGroup('PB2.1', '机械能及其守恒定律', [14, 14, 15, 15])
guideGroup('PB2.2', '曲线运动与万有引力定律', [15, 15, 15, 15, 16])
guideGroup('PB2.3', '牛顿力学的局限性与相对论初步', [16, 16, 16])
guideGroup('PB3.1', '静电场', [18, 18, 18, 18, 18, 19])
guideGroup('PB3.2', '电路及其应用', [19, 19, 19, 19, 19, 19])
guideGroup('PB3.3', '电磁场与电磁波初步', [20, 20, 20, 20, 20, 21])
guideGroup('PB3.4', '能源与可持续发展', [21, 21, 21, 21])
guideGroup('PS1.1', '动量与动量守恒定律', [24, 24, 24])
guideGroup('PS1.2', '机械振动与机械波', [25, 25, 25, 25, 25, 25])
guideGroup('PS1.3', '光及其应用', [25, 25, 26, 26])
guideGroup('PS2.1', '磁场', [28, 28, 28])
guideGroup('PS2.2', '电磁感应及其应用', [28, 28, 28, 29, 29, 29])
guideGroup('PS2.3', '电磁振荡与电磁波', [29, 29, 29, 30])
guideGroup('PS2.4', '传感器', [30, 30, 30])
guideGroup('PS3.1', '固体、液体和气体', [32, 32, 32, 32, 33, 33])
guideGroup('PS3.2', '热力学定律', [33, 33, 33])
guideGroup('PS3.3', '原子与原子核', [34, 34, 34, 34, 34])
guideGroup('PS3.4', '波粒二象性', [34, 34])
guideGroup('PX1.1', '物理学与人类认识', [37, 37, 37, 37, 37, 37])
guideGroup('PX1.2', '物理学与社会变革', [37, 37, 37, 37, 37])
guideGroup('PX1.3', '物理学与公民生活', [38, 38, 38, 38, 38])
guideGroup('PX2.1', '物理学与医疗技术', [39, 39, 39, 39, 39])
guideGroup('PX2.2', '物理学与新能源', [39, 39, 39, 39])
guideGroup('PX2.3', '物理学与新材料', [40, 40, 40, 40])
guideGroup('PX2.4', '物理学与信息技术', [40, 40, 40, 40])
guideGroup('PX3.1', '微观世界', [41, 41, 41, 41, 41])
guideGroup('PX3.2', '高速世界', [41, 41, 41, 41, 41])
guideGroup('PX3.3', '宇观世界', [42, 42, 42, 42, 42])
guideGroup('PX3.4', '世界的统一性', [42, 42])
guideGroup('CB1', '化学科学与实验探究', [11, 12, 12, 12, 12])
guideGroup('CB2', '常见的无机物及其应用', [14, 15, 15, 15, 15, 15, 15])
guideGroup('CB3', '物质结构基础与化学反应规律', [18, 18, 18, 18, 19])
guideGroup('CB4', '简单的有机化合物及其应用', [21, 21, 21, 22])
guideGroup('CB5', '化学与社会发展', [23, 24, 24, 24, 24])
guideGroup('CA1', '化学反应与能量', [28, 28, 28, 28])
guideGroup('CA2', '化学反应的方向、限度和速率', [30, 31, 31, 31])
guideGroup('CA3', '水溶液中的离子反应与平衡', [33, 33, 34, 34, 34, 34])
guideGroup('CS1', '原子结构与元素的性质', [36, 37, 37])
guideGroup('CS2', '微粒间的相互作用与物质的性质', [39, 39, 40, 40, 40])
guideGroup('CS3', '研究物质结构的方法与价值', [43, 43, 43])
guideGroup('CO1', '有机化合物的组成与结构', [45, 45, 46])
guideGroup('CO2', '烃及其衍生物的性质与应用', [48, 48, 48, 48, 48])
guideGroup('CO3', '生物大分子及合成高分子', [50, 51, 51, 51])
guideGroup('CX1', ['基础实验', '化学原理探究', '化工生产过程模拟实验', 'STSE综合实验'], [54, 55, 55, 55])
guideGroup('CX2', ['化学与生活', '化学与技术', 'STSE综合实践'], [57, 58, 59])
guideGroup('CX3', ['化学科学研究进展', '作为交叉学科的化学', '化学工程研究进展'], [61, 61, 62])
const handbook = Object.create(null)
const guideModules = {
  PB: '必修',
  PS: '选择性必修',
  PX: '选修',
  CB: '必修',
  CA: '选择性必修一 · 化学反应原理',
  CS: '选择性必修二 · 物质结构与性质',
  CO: '选择性必修三 · 有机化学基础',
  CX: '选修',
}

// A skill may use a concept at a much later stage than the student first learns it.
// Use the prerequisites of the short question itself to schedule in-scope practice.
const guideStart = {
  PB214d: 'P08',
  PB223d: 'P06',
  PB231a: 'P07',
  PB232a: 'P07',
  PB233a: 'P07',
  PB315d: 'P13',
  PB321d: 'P11',
  PB324d: 'P12',
  PB332b: 'P13',
  PB333b: 'P13',
  PB335a: 'P13',
  PB341a: 'P12',
  PB342a: 'P12',
  PB343a: 'P12',
  PB344a: 'P12',
  PS113b: 'P14',
  PS122b: 'P15',
  PS222c: 'P19',
  PS226a: 'P20',
  PS234a: 'P21',
  CB12a: 'C06',
  CB12b: 'C02',
  CB13a: 'C01',
  CB13b: 'C02',
  CB13c: 'C02',
  CB13d: 'C02',
  CB14a: 'C01',
  CB14b: 'C01',
  CB26a: 'C05',
  CB27c: 'C02',
  CB33c: 'C06',
  CB35b: 'C06',
  CB43b: 'C07',
  CB51b: 'C08',
  CB53a: 'C08',
  CB54b: 'C08',
  CA22d: 'C10',
  CA23a: 'C10',
  CA23b: 'C10',
  CA35c: 'C11',
  CS13c: 'C13',
  CS24h: 'C15',
  CS31a: 'C15',
  CS32a: 'C15',
  CS33a: 'C15',
  CO24a: 'C18',
  CO25a: 'C18',
}
function guideLeaf(id, skill, name, statement, why, limit, prompt, right, second, third, explanation) {
  const s = bySkill[skill]
  const code = id.slice(0, 2),
    sub = id[0]
  const numbers = id.slice(2, -1).split('')
  const ref = curriculumGuide[code + numbers.join('.')]
  if (!ref || !s || s.sub !== sub || handbook[id] || !/[a-z]$/.test(id))
    throw Error('手册索引重复或未匹配 ' + id + ' ' + skill)
  const tag =
    guideModules[code] + (sub === 'P' ? ' ' + numbers[0] : code === 'CX' ? '系列 ' + numbers[0] : '')
  const label =
    tag + (code === 'CX' ? ' · 主题 ' + numbers[1] : ' · ' + numbers.join('.')) + ' · 第 ' + ref.page + ' 页'
  const task = { key: 0, options: [right, second, third], prompt, explanation }
  const through = code.endsWith('X') ? null : guideStart[id] || s.code
  handbook[id] = { id, ref, sub, code, tag, label, through, s, name, statement, why, limit, task }
  ref.items.push(id)
}
