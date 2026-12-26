'use strict'
let courseState = { sub: null, search: '', book: 0, only: false, code: null, map: false }
pages.course = (code) => {
  const ch = chapters[code],
    sub = ss(),
    isDeep = ch?.sub === sub
  if (courseState.sub !== sub || isDeep || code === 'current' || code === 'all') {
    const first = isDeep ? ch : recommended()[0].ch
    const preferred = !isDeep && (code === 'current' || (code !== 'all' && oneChapter(currentScope())))
    courseState = {
      sub,
      book: code === 'all' ? -1 : preferred ? -2 : first.i,
      only: false,
      search: '',
      code: first.code,
      map: courseState.map,
    }
  }
  const st = courseState
  $('app').innerHTML =
    title(
      subjects[sub] + '课程',
      '',
      '<div class="actions">' +
        btn(waymark('lab', 21) + '实验室', 'go:lab', 'text') +
        btn(pixelArt('book', 21) + '知识手册', 'go:handbook/' + sub, 'text') +
        '</div>'
    ) +
    '<div class="tools"><label class="search">' +
    icon('search') +
    '<input id="search" type="search" placeholder="搜教材册次、题型或实验" aria-label="搜索课程"></label>' +
    '<label class="toggle"><input id="only" type="checkbox">只看重点</label>' +
    '<div class="view-toggles" aria-label="课程视图"><button type="button" data-act="catalogView:map">' +
    icon('map', 16) +
    '地图</button><button type="button" data-act="catalogView:list">' +
    icon('list', 16) +
    '目录</button></div></div>' +
    '<div class="catalog"><aside><div id="books"></div><label class="mobile-book"><select id="bookPick" aria-label="选择册次">' +
    '<option value="-2">在学范围</option>' +
    books[sub].map(([b], i) => '<option value="' + i + '">' + esc(b) + '</option>').join('') +
    '<option value="-1">全部册次</option></select></label></aside><section class="lands"><div id="bookHeader"></div><div id="bookMap" class="archipelago" role="group" aria-label="选择章节"></div><div id="units"></div></section></div>'
  $('search').value = st.search
  $('only').checked = st.only
  $('search').oninput = (e) => {
    st.search = e.target.value.trim()
    catalog()
  }
  $('only').onchange = (e) => {
    st.only = e.target.checked
    catalog()
  }
  $('bookPick').onchange = (e) => handlers.book(e.target.value)
  catalog()
}
function unitMarkup(ch, list, isOpen, asPanel = false) {
  const parts =
    '<div class="unit-title">' +
    pixelArt(ch.code, 38) +
    '<div>' +
    '<small>' +
    (courseState.search || courseState.book < 0 ? esc(ch.book) + ' · ' : '') +
    '第 ' +
    ch.num +
    ' 章</small><strong>' +
    esc(ch.title) +
    '</strong></div><span class="unit-count">' +
    (list.every(complete)
      ? icon('check', 15) + ' 已通过'
      : list.filter(complete).length + ' / ' + list.length) +
    '</span></div>'
  const inside =
    '<div class="list">' +
    list.map((s, i) => skillLine(s, i, asPanel)).join('') +
    '</div>' +
    '<div class="actions unitfoot">' +
    btn('查知识点' + icon('search', 16), 'go:' + guidePage(ch.sub, { x: ch.code }), 'text') +
    btn('本章速记' + icon('book', 16), 'memorize:' + ch.code, 'text') +
    btn('章节测试' + icon('arrow', 16), 'chapter:' + ch.code, 'text') +
    '</div>'
  if (asPanel)
    return (
      '<div class="surface unit chapter-panel" data-chapter="' + ch.code + '">' + parts + inside + '</div>'
    )
  return (
    '<details class="surface unit" data-chapter="' +
    ch.code +
    '" ' +
    (isOpen ? 'open' : '') +
    '><summary>' +
    parts +
    icon('down', 16) +
    '</summary>' +
    inside +
    '</details>'
  )
}
const searchNames = {
  P04: '牛二 受力分析 隔离法',
  P05: '曲线运动 渡河问题',
  P06: '向心力 轻绳 轻杆',
  P07: '天体 双星 椭圆',
  P08: '功能关系',
  P10: '匀强电场',
  P11: '电路分析 电阻',
  P18: '带电粒子 磁场 圆心',
  P19: '电磁感应 法拉第',
  P31: '板块模型 动能定理',
  C01: '电解质 离子反应',
  C02: '阿伏加德罗常数 NA',
  C10: '勒夏特列原理',
  C11: '酸碱 滴定 pH Ksp 水解',
  C12: '电化学 放电 电极',
  C14: 'VSEPR 杂化',
  C16: '波谱 核磁共振',
  C18: '官能团 合成 推断',
  C24: '工艺流程 除杂',
}
const modelAliases = {
  'P01-1': '参考物 质点 时间间隔 路程和位移',
  'P01-2': 'vt图 xt图 速度时间图像 加速度方向 运动图像',
  'P02-1': '打点计时器 逐差法 运动学公式 匀加速直线运动',
  'P02-2': '刹车陷阱 追击 追及相遇 追上',
  'P03-2': '动摩擦因数 摩擦力方向',
  'P03-3': '三力平衡 正交分解 绳结 活结',
  'P04-1': '牛顿第二定律 探究加速度与力质量的关系',
  'P04-2': '连接体 电梯 整体法 超重失重',
  'P04-3': '传送带模型 传输带 皮带输送机 水平传送带 共速时间',
  'P04-4': '滑块滑板 长木板 板块模型 叠块',
  'P05-1': '小船过河 最短时间 最短航程',
  'P05-2': '平抛运动 研究平抛运动 空投 水平抛出 斜面平抛',
  'P06-1': '皮带轮 自行车 圆锥摆 火车转弯',
  'P06-2': '绳球 杆球 最高点 过山车',
  'P07-2': '同步卫星 宇宙速度 航天器 轨道转移',
  'P08-1': '汽车启动 恒功率启动 匀加速启动',
  'P08-4': '相对滑动距离 摩擦热',
  'P10-2': '平行板电容器 动态分析',
  'P10-3': '带电粒子在电场中的运动 加速和偏转 类平抛 示波管 电子束',
  'P11-1': '测金属丝电阻率 游标卡尺 螺旋测微器',
  'P11-3': '内接外接 伏安法测电阻 万用表 欧姆表',
  'P12-2': '闭合电路欧姆定律 全电路 最大功率',
  'P12-3': '测电动势和内阻 路端电压',
  'P14-2': '动量守恒定律 弹性碰撞 完全非弹性碰撞',
  'P14-3': '人船问题 反冲 火箭',
  'P15-2': '单摆测重力加速度 周期',
  'P16-1': '振动图像 波动图像 波形图 波速',
  'P17-1': '测玻璃的折射率 光的折射',
  'P18-2': '带电粒子在磁场中的运动 磁偏转 圆形磁场 找圆心',
  'P18-3': '复合场 速度选择器 质谱仪 回旋加速器',
  'P19-1': '右手定则 增反减同 反抗变化',
  'P19-2': '切割磁感线 单棒模型 导轨模型',
  'P24-1': '理想气体状态方程 玻意耳定律 查理定律 盖吕萨克定律',
  'P31-2': '滑板木块模型 木板滑块 滑块滑板 长木板',
  'P32-1': '带电粒子 组合场 电场磁场 串联场',
  'C01-1': '胶体 丁达尔效应 树状分类法',
  'C01-4': '双线桥 单线桥 氧化剂 还原剂 氧还反应',
  'C02-3': '阿伏伽德罗常数 阿伏加德罗 摩尔 物质的量',
  'C02-5': '配制一定物质的量浓度的溶液 容量瓶',
  'C03-1': '亚铁离子 三价铁 检验铁离子',
  'C04-2': '元素周期表 位构性 半径比较',
  'C05-3': '喷泉实验 氨气的制备',
  'C06-2': '锌铜原电池 铜锌原电池 伏打电池 电子流向 盐桥 电能',
  'C06-3': '化学反应速率 化学平衡状态 反应限度',
  'C09-1': '焓变 热化学方程式 键能 能量变化',
  'C10-2': '化学平衡 平衡常数 反应商 三段式 平衡转化率',
  'C10-3': '化学平衡移动 Q与K 浓度商 勒夏特列 平衡图像',
  'C11-3': '电荷守恒 物料守恒 质子守恒 三大守恒 离子浓度排序',
  'C11-4': '酸碱中和滴定 滴定终点 指示剂',
  'C11-5': '难溶电解质 溶度积 沉淀溶解平衡',
  'C12-1': '盐桥 锌铜原电池 丹尼尔电池 电极反应式 燃料电池',
  'C12-2': '锂离子电池 充电电池 交换膜 充放电',
  'C12-3': '电解池 电解原理 电镀 电解精炼',
  'C13-1': '轨道表示式 电子排布式 基态原子',
  'C14-1': '价层电子对互斥模型 杂化轨道 分子空间结构',
  'C15-2': '晶胞计算 均摊法',
  'C16-2': '氢谱 核磁共振氢谱 有机推断',
  'C17-1': '同分异构体 等效氢 一氯代物',
  'C18-3': '有机推断 银氨溶液 银镜反应 醛基',
  'C18-4': '有机推断 酯的水解 耗NaOH',
  'C18-5': '有机合成路线 有机推断 有机物推断 有机合成与推断 逆合成法 逆推法',
  'C20-1': '高分子 单体 加聚反应',
  'C24-1': '工业流程 工艺流程题 浸取',
  'C25-2': '氧化还原滴定 滴定分析 高锰酸钾',
}
const courseIndex = new WeakMap()
function cleanCourseName(value) {
  return String(value)
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\s·、—_⁻,，]+/g, '')
    .replaceAll('图象', '图像')
}
function courseKeywords(s) {
  if (courseIndex.has(s)) return courseIndex.get(s)
  const n = notes[s.id]
  const labNames = labTopics.flatMap((list, i) => (list.includes(s.id) ? [experimentsList[i][1]] : []))
  const head = cleanCourseName(
    [
      s.id,
      s.name,
      modelAliases[s.id] || '',
      ...(modelDecisions[s.id]?.labels || []),
      ...labNames,
      ...guideByLesson(s.id).map((l) => l.name),
    ].join(' ')
  )
  const body = cleanCourseName(
    [
      s.lead,
      s.why,
      s.rule,
      s.trap,
      s.ch.title,
      s.ch.book,
      searchNames[s.code],
      n?.question,
      n?.classroom?.headline,
      n?.classroom?.concepts?.flat().join(' '),
      n?.classroom?.board?.join(' '),
      modelCoaches[s.id]?.first,
      modelDecisions[s.id]?.prompt,
      n?.example,
      n?.steps?.join(' '),
      ...s.qs.map((q) => q.text),
    ].join(' ')
  )
  const index = { head, body }
  courseIndex.set(s, index)
  return index
}
function courseQuery(value) {
  let book = ''
  const raw = String(value)
    .normalize('NFKC')
    .replace(/人教(?:版|社)|普通高中(?:教科书|课程标准实验教科书)?|高中(?=物理|化学)/g, '')
    .replace(/(选择性必修|选择必修|选必|选修|必修)\s*第?\s*([一二三123])\s*册?/g, (_, type, k) => {
      const digit = Number(k) || '一二三'.indexOf(k) + 1
      book = (type === '必修' ? '必修' : '选择性必修') + '一二三'[digit - 1]
      return ' '
    })
    .trim()
    .replace(new RegExp('^' + subjects[ss()] + '(?=\\s|$)'), '')
  return {
    book,
    terms: raw
      .split(/[\s,，、]+/)
      .filter(Boolean)
      .map(cleanCourseName),
  }
}
function courseMatch(s, query) {
  const { head, body } = courseKeywords(s)
  if (query.book && !s.ch.book.replace(/第|册/g, '').startsWith(query.book)) return 0
  if (!query.terms.length) return 1
  if (query.terms.every((t) => head.includes(t))) return 3
  if (query.terms.every((t) => head.includes(t) || body.includes(t))) return 2
  return 0
}
function matchesCourse(s, terms) {
  return !!courseMatch(s, courseQuery(terms.join(' ')))
}
function catalog() {
  chartRoutes.clear()
  const st = courseState
  const query = courseQuery(st.search)
  const viewing = st.book === -2 && !st.search
  const allowed = schoolChapters()
  const chapterList = viewing
    ? allowed
    : Object.values(chapters).filter(
        (ch) => ch.sub === ss() && (st.search || st.book < 0 || ch.i === st.book)
      )
  const plan = lessonPlan()
  // Keep textbook order in the directory. Personalized order belongs to the home map.
  const order = (a, b) => (st.search ? courseMatch(b, query) - courseMatch(a, query) : 0)
  const results = chapterList
    .map((ch) => [
      ch,
      ch.list
        .filter(
          (s) =>
            (!viewing || !s.custom) && (!st.only || s.priority === 1) && (!st.search || courseMatch(s, query))
        )
        .sort(order),
    ])
    .filter(([, list]) => list.length)
  if (st.search) results.sort((a, b) => courseMatch(b[1][0], query) - courseMatch(a[1][0], query))
  const currentBtn = btn(
    `<div>在学范围<small>${plan.filter((t) => t.finished).length} / ${plan.length} 关</small></div>${icon('right', 14)}`,
    'book:-2',
    'book' + (viewing ? ' active' : ''),
    `aria-pressed="${viewing}"`
  )
  $('books').innerHTML =
    currentBtn +
    books[ss()]
      .map(([b], i) => {
        const list = subSkills().filter((s) => s.ch.i === i)
        const n = list.filter(complete).length
        return btn(
          '<div>' +
            esc(b) +
            '<small>' +
            n +
            ' / ' +
            list.length +
            ' 关</small></div>' +
            (n === list.length ? icon('check', 15) : icon('right', 14)),
          'book:' + i,
          (!st.search && i === st.book ? 'active ' : '') + 'book',
          'aria-pressed="' + (!st.search && i === st.book) + '"'
        )
      })
      .join('') +
    btn(
      '全部册次' + icon('right', 14),
      'book:-1',
      'book' + (st.book === -1 && !st.search ? ' active' : ''),
      'aria-pressed="' + (st.book === -1 && !st.search) + '"'
    )
  $('bookPick').value = st.search ? '-1' : String(st.book)
  const map =
    st.map &&
    (st.book >= 0 || (viewing && results.length > 1 && results.length <= 5)) &&
    !st.search &&
    results.length > 0
  document
    .querySelectorAll('.view-toggles button')
    .forEach((b, i) => b.setAttribute('aria-pressed', String(i === 0 ? map : !map)))
  $('bookMap').hidden = !map
  const handouts = st.search
    ? guideResults({ scope: '', target: '', term: st.search, facet: 'all' }).list.length
    : 0
  $('bookHeader').innerHTML = st.search
    ? '<div class="matching flex between"><small>找到 ' +
      results.reduce((a, [, list]) => a + list.length, 0) +
      ' 个考点</small>' +
      (handouts
        ? btn(
            icon('book', 15) + '手册 ' + handouts + ' 条',
            'go:' + guidePage(ss(), { q: st.search.slice(0, 90) }),
            'text'
          )
        : '') +
      btn('清除搜索', 'clearSearch', 'text') +
      '</div>'
    : viewing
      ? '<div class="matching flex between range-matching"><small>在学范围 · ' +
        esc(rangeName(ss(), currentScope())) +
        '</small>' +
        btn(icon('settings', 15) + '调整', 'range', 'text') +
        '</div>'
      : ''
  if (!results.length) {
    $('units').innerHTML = blank(
      '没有匹配的考点',
      '换个关键词或取消重点筛选。',
      '恢复全部课程',
      'resetcourse'
    )
    return
  }
  if (!map) {
    const choose = results.some(([ch]) => ch.code === st.code)
    $('units').innerHTML = results
      .map(([ch, list], j) => unitMarkup(ch, list, st.search || (choose ? ch.code === st.code : j === 0)))
      .join('')
    return
  }
  const chosen = Math.max(
    0,
    results.findIndex(([ch]) => ch.code === st.code)
  )
  const show = (i, update = true) => {
    const [ch, list] = results[i]
    st.code = ch.code
    if (update && !viewing) history.replaceState(null, '', '#/course/' + ch.code)
    $('units').innerHTML = unitMarkup(ch, list, true, true)
  }
  show(chosen, false)
  chartRoutes.mount(
    $('bookMap'),
    results.map(([ch, list]) => ({ name: ch.title, code: ch.code, done: list.every(complete) })),
    chosen,
    Math.max(st.book, 0) + (ss() === 'C' ? 3 : 0),
    show
  )
}
handlers.book = (i) => {
  const st = courseState
  st.book = +i
  st.search = ''
  st.code = st.book === -2 ? recommended()[0].code : null
  $('search').value = ''
  catalog()
  history.replaceState(
    null,
    '',
    '#/course' +
      (st.book === -2 ? '/current' : st.book === -1 ? '/all' : st.map && st.code ? '/' + st.code : '')
  )
}
handlers.clearSearch = () => {
  $('search').value = courseState.search = ''
  catalog()
  $('search').focus()
}
handlers.catalogView = (k) => {
  const st = courseState
  st.map = k === 'map'
  if (st.map) {
    if (st.search) {
      const code = document.querySelector('.unit')?.dataset.chapter
      st.code = code || st.code
      st.book = chapters[st.code]?.i ?? 0
      $('search').value = st.search = ''
    }
    if (st.book === -1 || (st.book === -2 && (schoolChapters().length < 2 || schoolChapters().length > 5)))
      st.book = chapters[st.code]?.i ?? 0
  }
  catalog()
}
handlers.resetcourse = () => {
  courseState = { sub: ss(), book: -1, search: '', only: false, code: null, map: false }
  pages.course()
}
