// Regenerate a reviewable, row-by-row index from the scripts actually included on Pages.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import vm from 'node:vm'
const base = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = (name) => readFileSync(path.join(base, 'docs', name), 'utf8')
const scripts = [...read('dev.html').matchAll(/<script src="(.*?)"/g)].map((m) => m[1])
const result = []
const context = vm.createContext({ result })
for (const file of scripts) {
  if (file === 'core.js' || file.startsWith('data/')) vm.runInContext(read(file), context, { filename: file })
}
vm.runInContext(
  `
indexExams()
for(const sub of ['P','C']){
 const sample=papers.filter(p=>p.sub===sub).sort((a,b)=>a.year-b.year||a.region.localeCompare(b.region,'zh'))
 const extra=fieldExamples.filter(it=>it.p.sub===sub)
 const ranked=examStats(sub)

 const items=[...sample.flatMap(p=>p.items),...extra]
 result.push({
  name:subjects[sub],
  summary:ranked.map((a,i)=>[i+1,a.s.id,a.s.name,priorities[a.s.priority],a.hits,a.total,a.items.length,
    ...[a.points,a.average,a.level||null,a.score].map(v=>v===null?'':Number(v.toFixed(3))),
    ...[2022,2023,2024,2025,2026].map(year=>new Set(a.items.filter(it=>it.p.year===year).map(it=>it.p.id)).size)]),
  rows:items.map(it=>[it.p.extra?'补充':'整卷',it.p.year,it.p.region,it.num,it.points==null?'':Number(it.points.toFixed(3)),it.points===null?'未标注':it.split?'均摊估计':it.weight<1?'二选一':'单题',it.weight,it.level,it.ids[0],it.ids.slice(1).join(' '),it.task,it.method,fixedSource(it),studentBooklet(it)?.url||"",studentBooklet(it)?.label||"",sourceNote(it)?.[0]||"",sourceNote(it)?.[1]||"",sourceNote(it)?.[2]||"",chemistrySource(it)?.url||"",chemistrySource(it)?.analysis||"",answerLetters(it),choiceFormat(it)]),
  papers:sample.map(p=>[p.year,p.region,p.items.length,p.items.filter(it=>it.split).length,p.items.filter(it=>it.weight<1).length,p.source,p.url,studentBooklet(p.items[0])?.url.split('#')[0]||'']),
 })
}
`,
  context
)
const out = path.join(base, 'data')
mkdirSync(out, { recursive: true })
function write(name, content) {
  const file = path.join(out, name)
  if (process.argv.includes('--check')) {
    if (readFileSync(file, 'utf8') !== content) throw Error('Stale exam index: ' + name)
  } else writeFileSync(file, content)
}
function csv(rows) {
  return (
    '\uFEFF' +
    rows.map((row) => row.map((v) => '"' + String(v).replaceAll('"', '""') + '"').join(',')).join('\n') +
    '\n'
  )
}
write(
  'topics.csv',
  csv([
    [
      '科目',
      '顺位',
      '考点编号',
      '考点',
      '课程分类',
      '命中卷数',
      '总卷数',
      '关联题量',
      '归入分值',
      '卷均分值',
      '平均教学难度',
      '综合分',
      '2022命中卷数',
      '2023命中卷数',
      '2024命中卷数',
      '2025命中卷数',
      '2026命中卷数',
    ],
    ...result.flatMap((t) => t.summary.map((row) => [t.name, ...row])),
  ])
)
write(
  'questions.csv',
  csv([
    [
      '科目',
      '取样',
      '年份',
      '试卷',
      '题号',
      '分值',
      '分值口径',
      '计分权重',
      '教学难度',
      '主考点',
      '关联考点',
      '题意摘要',
      '快速思路',
      '来源',
      '学生卷页码链接',
      '学生卷题号',
      '核对说明',
      '分值对照来源',
      '分值对照页',
      '化学题图链接',
      '化学外部解析',
      '可自测选项',
      '答题方式',
    ],
    ...result.flatMap((t) => t.rows.map((row) => [t.name, ...row])),
  ])
)
let md =
  '# 新高考整卷样本\n\n整卷按卷面总分 100 分核算。选考题保留两个题号，各按一半权重计分。均摊题只有题组总分可核，在组内等分估算。[逐题索引](questions.csv) 另含补充例题，不进入整卷统计。排序规则见 [项目说明](../README.md)。\n\n[手册与课程对照表](coverage.csv) 对应教育部高中物理和化学课程标准（2017 年版 2020 年修订）。字母 P、C 区分学科，B 为必修，S 用于物理选择性必修和化学物质结构与性质，A 为化学反应原理，O 为有机化学基础，X 为选修。页码按课标正文印刷页。每条抽测起点是练习所需的主线章号，可能早于关联综合关卡。\n'
for (const t of result) {
  md +=
    '\n## ' +
    t.name +
    '\n\n| 年份 | 试卷 | 题号数 | 均摊题数 | 二选一题号数 | 原卷来源 | 学生卷 |\n| --- | --- | ---: | ---: | ---: | --- | --- |\n'
  for (const [year, region, n, est, opt, label, source, pdf] of t.papers) {
    md +=
      '| ' +
      [
        year,
        region,
        n,
        est,
        opt,
        '[' + label + '](' + encodeURI(source) + ')',
        pdf ? '[PDF](' + pdf + ')' : '',
      ].join(' | ') +
      ' |\n'
  }
}
md +=
  '\n## 题号与版本\n\n物理学生版 PDF 在[高考物理真题档案](https://web.crsnet.cn/)在线阅览。网页优先标注题库号。若排版号不同，链接另标学生卷题号。可在[校验清单](physics-sources.csv)核对下载版的文件摘要、题库号、PDF 号和起始页码。整理版可能修订，页码以阅览时的文件为准。\n\n'
for (const t of result)
  for (const row of t.rows) {
    if (t.name === '物理' && row[15] && !row[15].includes('缺少第 9 题'))
      md +=
        '- ' +
        row[1] +
        ' ' +
        row[2] +
        t.name +
        ' 第 ' +
        row[3] +
        ' 题　' +
        row[15] +
        (row[16] ? '[对照卷' + row[17] + '](' + encodeURI(row[16]) + ')' : '') +
        '\n'
  }
md += '- 2026 江西物理归档仅有 14 题，缺第 9 题。按补充题收录，学生卷从第 9 题起按版面顺序重新编号。\n'
md +=
  '\n## 化学题面\n\n[化学题图索引、校对说明和文件摘要](chemistry-sources.csv) 逐题列出题图、上下文页面和可参考的解析。链接参考波波老师、让潘叔先来的[化学真题地图](https://github.com/tanzhiping01/gkchem-exam-map/tree/988c5f60836bdba4b3cd697ca9f07beb6d60bbb7)。本站不分发外部原卷或题图文件。选择题按链接中选项顺序核对，个别配套答案、排版或文字有误，优先看项目内的核对说明。回忆题或题面不完整的题不会自动评分。\n\n'
const chem = result.find((t) => t.name === '化学')
const grouped = new Map()
for (const row of chem.rows) {
  if (!row[15]) continue
  const label = row[1] + ' ' + row[2] + '　' + row[15]
  if (!grouped.has(label)) grouped.set(label, [])
  grouped.get(label).push(row[3])
}
for (const [label, nums] of grouped) {
  const i = label.indexOf('　')
  md += '- ' + label.slice(0, i) + ' 第 ' + nums.join('、') + ' 题' + label.slice(i) + '\n'
}
write('README.md', md)
console.log(
  'Exam index',
  result.map((t) => [t.name, t.papers.length, t.rows.length, t.summary.length])
)
