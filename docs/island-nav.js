'use strict'
// Opening a place explicitly can be a preview. Neither navigation nor the
// scene picker writes a student's study range or awards learning credit.
function islandTopics(sub = ss()) {
  return Object.keys(islandChart.regions)
    .filter((code) => code[0] === sub)
    .map((code) => chapters[code])
}
function islandDefault(plan, code) {
  const entry = plan.find(({ s }) => (!code || s.code === code) && islandMissions[s.id])
  if (entry) return entry.s.id
  const ids = islandChart.regions[code]?.keys || islandChart.regions[ss() + '01'].keys
  return ids.find((id) => !tripRepaired(bySkill[id])) || ids[0]
}
function islandCaption(region, progress, plan) {
  const sub = ss(),
    ch = chapters[region]
  const title = ch ? ch.title : '归航港'
  const choose = btn(
    `<span>${esc(title)}</span>${icon('down', 16)}`,
    'seaAtlas',
    'atlas-open',
    `aria-haspopup="dialog" aria-label="${esc(title)}，切换章节" title="${esc(title)} · 切换章节"`
  )
  const inCourse = !!ch && scopeContains(region, sub)
  const range = inCourse ? schoolChapters() : islandTopics()
  const links =
    ch && range.length > 1
      ? [-1, 1]
          .map((d) => {
            const pos = range.indexOf(ch)
            const dest = range[(pos + d + range.length) % range.length]
            const text = (d === -1 ? '上一章' : '下一章') + ' · ' + dest.title
            return btn(
              icon('right', 17),
              'go:world/' + sub + '/' + islandDefault(plan, dest.code),
              'atlas-side',
              `title="${esc(text)}" aria-label="${esc(text)}"`
            )
          })
          .join('')
      : ''
  return `<h1>${choose}</h1><span class="atlas-lit">${progress}</span>${links ? `<div class="atlas-arrows">${links}</div>` : ''}`
}
function islandPickerRow(ch, plan, selected, topics, query) {
  const region = islandChart.regions[ch.code]
  const can = scopeContains(ch.code)
  const current = region.keys.includes(selected)
  const active = region.keys.filter((id) => portLevel(bySkill[id])).length
  const destination = current ? selected : islandDefault(plan, ch.code)
  const status = active === region.keys.length ? '已全部运转' : `运转 ${active} / ${region.keys.length}`
  if (query)
    return topics
      .map((id) => {
        const s = bySkill[id],
          label = islandMissions[id].title
        return btn(
          `${pixelArt(s.code, 38)}
    <span><b>${esc(s.name)}</b><small>${esc(ch.title)} · ${esc(label)}${can ? '' : ' · 范围外'}</small></span>
    ${id === selected ? icon('pin', 16) : icon('right', 16)}`,
          'go:world/' + s.sub + '/' + id,
          'atlas-row',
          id === selected ? 'aria-current="location"' : ''
        )
      })
      .join('')
  return btn(
    `${pixelArt(ch.code, 41)}<span><b>${esc(ch.title)}</b>
   <small>${esc(region.keys.map((k) => islandChart.stops[k].name).join(' · '))}</small></span>
    <span class="atlas-number" aria-label="${status}">${current ? icon('pin', 15) : ''}${active} / ${region.keys.length}</span>`,
    'go:world/' + ch.sub + '/' + destination,
    'atlas-row',
    current ? 'aria-current="location"' : ''
  )
}
handlers.seaAtlas = () => {
  const sub = ss(),
    plan = lessonPlan(),
    all = islandTopics()
  const harbor = args[1] === 'port'
  const selected = harbor ? '' : $('portSites')?.querySelector('[aria-pressed=true]')?.dataset.site
  const initial = bySkill[selected]?.code
  const first = islandDefault(plan)
  const inside = initial ? scopeContains(initial) : true
  const booksHere = Array.from(new Set(all.map((ch) => ch.book)))
  const short = (name) =>
    name.split(' · ')[0].replace('选择性必修', '选必').replace('第', '').replace('册', '')
  const options = booksHere
    .map((name, i) => `<option value="${i}" title="${esc(name)}">${esc(short(name))}</option>`)
    .join('')
  pop(
    '切换章节',
    `<div class="atlas-filters">
    <label class="atlas-find">${icon('search', 17)}<input type="search" id="atlasFind" placeholder="搜考点、章节或地点" aria-label="在本科目所有章节中搜索" autocomplete="off" /></label>
    <select aria-label="筛选课本" id="atlasFilter">
      <option value="scope">所选范围</option><option value="all">全部章节</option>${options}
    </select>
  </div>
  <div class="atlas-jumps">
   ${btn(icon('path', 17) + '推荐起点', 'go:world/' + sub + '/' + first, 'text')}
   ${btn(icon('map', 17) + '归航港', 'go:world/' + sub + '/port', 'text')}
   ${btn('调整范围' + icon('right', 14), 'range', 'text muted')}
  </div>
  <div id="atlasList" tabindex="-1"></div><span role="status" class="atlas-info" id="atlasInfo"></span>`
  )
  $('modal').classList.add('sea-atlas')
  const search = $('atlasFind'),
    filter = $('atlasFilter'),
    list = $('atlasList')
  filter.value = inside ? 'scope' : String(booksHere.indexOf(chapters[initial].book))
  const clean = (s) =>
    s
      .normalize('NFKC')
      .replace(/[\s·、,，。-]/gu, '')
      .toLowerCase()
  let mode = filter.value
  const filterNames = () => {
    const needle = clean(search.value)
    const range = filter.value
    const rows = all.filter(
      (ch) => range === 'all' || (range === 'scope' ? scopeContains(ch.code) : ch.book === booksHere[+range])
    )
    let book = '',
      html = '',
      n = 0
    for (const ch of rows) {
      const keys = islandChart.regions[ch.code].keys.filter(
        (id) =>
          !needle ||
          clean(
            [id, ch.title, bySkill[id].name, islandMissions[id].title, islandChart.stops[id].name].join(' ')
          ).includes(needle)
      )
      if (!keys.length) continue
      if (book !== ch.book) {
        book = ch.book
        html += `<h3>${esc(book)}</h3>`
      }
      n += needle ? keys.length : 1
      html += islandPickerRow(ch, plan, selected, keys, needle)
    }
    list.innerHTML =
      html ||
      `<p>没有找到相符的地点。可以试试“${sub === 'P' ? '摩擦' : '电离'}”或“${sub === 'P' ? '平抛' : '原电池'}”。</p>`
    list.scrollTop = 0
    $('atlasInfo').textContent = `${n}${needle ? ' 个地点' : ' 章'} · 浏览范围外的地点不会更改推荐`
  }
  filter.onchange = () => {
    mode = filter.value
    filterNames()
  }
  search.oninput = () => {
    if (!clean(search.value)) filter.value = mode
    else if (!search.dataset.active) filter.value = 'all'
    search.dataset.active = clean(search.value) ? 'yes' : ''
    filterNames()
  }
  search.onkeydown = (e) => {
    if (e.isComposing) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      list.querySelector('button')?.focus()
    }
    if (e.key === 'Enter') {
      e.preventDefault()
      list.querySelector('button')?.click()
    }
  }
  filterNames()
  const locationRow = list.querySelector('[aria-current]')
  if (locationRow) list.scrollTop = maxOffset(locationRow, list)
  function maxOffset(node, parent) {
    return Math.max(0, node.getBoundingClientRect().top - parent.getBoundingClientRect().top - 66)
  }
}
