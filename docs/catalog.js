'use strict'
let courseState = { sub: null, search: '', book: 0, only: false, code: null, map: true }
pages.course = (code) => {
  const ch = chapters[code],
    sub = ss(),
    isDeep = ch?.sub === sub
  if (courseState.sub !== sub || isDeep || code === 'current' || code === 'all') {
    const first = isDeep ? ch : recommended()[0].ch
    const preferred = !isDeep && (code === 'current' || (code !== 'all' && oneChapter(currentScope())))
    courseState = {
      sub,
      book: preferred ? -2 : first.i,
      only: false,
      search: '',
      code: first.code,
      map: courseState.map,
    }
  }
  const st = courseState
  const list = subSkills().filter((s) => !s.custom)
  $('app').innerHTML =
    title(
      subjects[sub] + '关卡地图',
      list.length + ' 关，涵盖必修、选择性必修、拓展与综合专题。可自由选关。',
      '<div class="actions">' +
        btn(icon('book') + '知识手册', 'go:handbook/' + sub, 'text') +
        btn(icon('chart') + '按考频选课', 'go:exams', 'text') +
        btn(icon('target') + '入岛诊断', 'diag', 'btn') +
        '</div>'
    ) +
    '<div class="tools"><label class="search">' +
    icon('search') +
    '<input id="search" type="search" placeholder="搜全部课程、模型或关键词" aria-label="搜索课程"></label>' +
    '<label class="toggle"><input id="only" type="checkbox">只看主攻</label>' +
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
    list.map((s, i) => skillLine(s, i)).join('') +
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
function matchesCourse(s, terms) {
  if (!terms.length) return true
  const n = notes[s.id]
  const normalize = (text) => String(text).normalize('NFKC').toLowerCase().replaceAll(' ', '')
  const haystack = normalize(
    [
      s.id,
      s.name,
      s.lead,
      s.why,
      s.rule,
      s.trap,
      s.ch.title,
      s.ch.book,
      searchNames[s.code],
      n?.question,
      n?.example,
      n?.steps?.join(' '),
      ...s.qs.map((q) => q.text),
    ].join(' ')
  )
  return terms.every((term) => haystack.includes(normalize(term)))
}
function catalog() {
  chartRoutes.clear()
  const st = courseState
  const terms = st.search.split(/\s+/).filter(Boolean)
  const viewing = st.book === -2 && !terms.length
  const allowed = schoolChapters()
  const chapterList = viewing
    ? allowed
    : Object.values(chapters).filter(
        (ch) => ch.sub === ss() && (st.search || st.book < 0 || ch.i === st.book)
      )
  const plan = lessonPlan()
  const rank = new Map(plan.map(({ s }, i) => [s, i]))
  const order = (a, b) =>
    viewing ? rank.get(a) - rank.get(b) : foundations(a).depth - foundations(b).depth || byFocus(a, b)
  const results = chapterList
    .map((ch) => [
      ch,
      ch.list
        .filter((s) => (!viewing || !s.custom) && (!st.only || s.priority === 1) && matchesCourse(s, terms))
        .sort(order),
    ])
    .filter(([, list]) => list.length)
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
  $('bookHeader').innerHTML = st.search
    ? '<div class="matching flex between"><small>找到 ' +
      results.reduce((a, [, list]) => a + list.length, 0) +
      ' 个考点</small>' +
      btn(
        icon('book', 15) +
          '搜手册 · ' +
          guideResults({ scope: '', target: '', term: st.search, facet: 'all' }).list.length +
          ' 条',
        'go:' + guidePage(ss(), { q: st.search.slice(0, 90) }),
        'text'
      ) +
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
      '换个关键词或取消主攻筛选。',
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
    '#/course' + (st.book === -2 ? '/current' : st.map && st.code ? '/' + st.code : '')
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
