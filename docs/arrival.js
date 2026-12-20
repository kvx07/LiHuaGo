'use strict'
const portCalls = {
  P: {
    id: 'P05-2',
    name: '断桥',
    intro:
      '栈桥断了，补给箱得从空中送过去。先做次试投。飞行器沿水平方向匀速飞行，松开吊钩时，地面上的人会看到箱子怎么走？不计空气阻力。',
    choices: ['一边向前飞，一边下落', '松手后就竖直下落', '沿水平方向一直飞'],
    words: [
      '对。松钩时箱子已经有水平速度，水平方向上没有力改变它。重力竖直向下，箱子下落得越来越快。',
      '松钩只撤掉了吊力，箱子原有的水平速度还在。重力向下，箱子会向前落。',
      '水平方向没有阻力，速度保持不变。竖直方向仍有重力，箱子会向前落。',
    ],
    follow: '试投点已标好。要把补给送上行驶的小车，还要把小车在这段时间里走的距离算进去。',
  },
  C: {
    id: 'C06-2',
    name: '灯塔',
    intro:
      '发信号的小灯没亮。我把锌片放进硫酸铜溶液，锌片上很快有了红色的铜。要把这个反应用来供电，先找出谁能提供电子。',
    choices: ['锌原子', '铜离子', '硫酸根离子'],
    words: [
      '对。一个锌原子失去两个电子，变成锌离子。铜离子得到电子，成为金属铜。',
      '红色的铜来自溶液中的铜离子。它需要得到电子，提供电子的是变成锌离子的锌原子。',
      '硫酸根离子在这里没有得失电子。锌原子变成锌离子时失去电子，铜离子得到电子。',
    ],
    follow: '要让电子经过信号灯，就得把锌失去电子和铜离子得到电子的过程分开。试试把两个电极放进不同的烧杯。',
  },
}
function arrivalHead(sub) {
  return `<div class="trip-tools arrival-tools">
     ${btn(icon('back', 16) + '学习台', 'go:home', 'text trip-back')}
     <span class="trip-loc">归航前夜</span><span class="spacer"></span>
     ${tripSound()}${btn('跳过序章' + icon('right', 16), 'portSkip:' + sub, 'text')}</div>`
}
function introduceTraveler(sub) {
  const a = db.traveler
  if (!a.name) a.name = '见习员'
  if (!a.look) a.look = { ...dockArt.defaultLook }
  a.arrived = true
  if (['P', 'C'].includes(sub)) db.subject = sub
  save()
}
handlers.portSkip = (sub) => {
  introduceTraveler(sub)
  jump('world/' + ss() + '/port')
}
pages.arrival = (act, k) => {
  const sub = Object.hasOwn(portCalls, k) ? k : ss()
  const message = portCalls[sub]
  const s = bySkill[message.id]
  const ready = act === 'ready',
    inspect = act === 'inspect'
  const actions = ['P', 'C'].map((subject) => {
    const { id, name } = portCalls[subject]
    return btn(
      `${dockArt.face(islandSites[id], 36)}<span>去${name}<small>${subjects[subject]}</small></span>${icon('right', 16)}`,
      'go:arrival/inspect/' + subject,
      'port-path'
    )
  })
  const caption = inspect ? '现场通话 · ' + message.name : ready ? '航行档案 · 已登记' : '序章 · 归航前夜'
  const lead = inspect
    ? message.intro
    : ready
      ? `${tripName()}，${message.follow}`
      : '我是闻潮，今晚带你进港。暴风刚过，桥面断了，岸灯也不亮。补给船还在等我们的信号。你想先去哪里看看？'
  const role = inspect ? islandSites[s.id] : 'pilot'
  $('app').innerHTML =
    arrivalHead(sub) +
    `<section class="port-book">
       ${portScene({ arrival: true, caption: `<h1>${esc(caption)}</h1>` })}
       <div class="port-dialog">
         ${tripSpeak(role, lead)}
         <div id="pierChoices">
          ${
            inspect
              ? `<div class="port-answers" role="group" aria-label="先预测，再看同伴的回应">
            ${shuffle([0, 1, 2])
              .map((j) => btn(esc(message.choices[j]), 'pierReply:' + sub + ':' + j, 'btn'))
              .join('')}
           </div><div id="pierFeedback" role="status"></div>`
              : ready
                ? `<div class="actions">${action('6 题入岛诊断', 'pierDiag:' + sub)}
             ${btn('直接去' + message.name, 'go:' + tripEntry(s))}${btn('打开海岛地图', 'go:world/' + sub, 'text')}</div>`
                : `<div class="port-answers">${actions.join('')}</div>`
          }
         </div>
       </div></section>
       <div class="port-skip"><small>${ready ? '可按学校进度选择诊断范围。示范关可自由体验。' : inspect ? '这次预测只用于对话，不计入成绩。' : '可以随时跳过剧情，所有学习记录通用。'}</small>
          ${
            ready
              ? btn(icon('pen', 15) + '修改角色', 'go:tailor/first/' + sub, 'text')
              : inspect
                ? btn('直接登记角色' + icon('right', 15), 'go:tailor/first/' + sub, 'text', 'id="pierBypass"')
                : btn('直接做入岛诊断' + icon('right', 15), 'diag', 'text')
          }</div>`
  closeHarbor = mountPort({ arrival: true, call: !inspect, look: tripLook(), flags: [0, 0, 0, 0] })
}
handlers.pierReply = (sub, key, el) => {
  if (!Object.hasOwn(portCalls, sub) || el.disabled) return
  const item = portCalls[sub],
    ok = +key === 0
  db.traveler.reply = +key
  db.traveler.introSub = sub
  save()
  for (const b of el.parentElement.children) {
    b.disabled = true
    if (b === el) b.classList.add('chosen')
    if (b.dataset.act.endsWith(':0')) b.classList.add('right')
  }
  $('pierBypass').hidden = true
  $('pierFeedback').innerHTML =
    `<p>${icon(ok ? 'check' : 'bulb', 18)}<span>${esc(item.words[key])}</span></p>${action('登记角色', 'go:tailor/first/' + sub)}`
  harborSound.play(ok ? 'good' : 'tap')
  const target = $('pierFeedback').querySelector('button')
  target.focus({ preventScroll: true })
  target.scrollIntoView({ block: 'nearest' })
}
handlers.pierDiag = (sub) => {
  introduceTraveler(sub)
  scopeDialog(true, sub)
}
pages.tailor = (mode, k) => {
  const first = mode === 'first',
    sub = ['P', 'C'].includes(k) ? k : ss()
  const show = first ? 'arrival/ready/' + sub : mode === 'home' ? 'home' : 'world/' + sub
  const look = { ...tripLook() }
  const names = { style: '发型', gear: '配饰', hair: '发色', skin: '肤色', coat: '外套' }
  const swatch = {
    hair: dockArt.hair.map((a) => a[2]),
    skin: dockArt.skin.map((a) => a[2]),
    coat: dockArt.coats.map((a) => a[2]),
  }
  $('app').innerHTML =
    (first
      ? arrivalHead(sub)
      : `<div class="trip-tools">
       ${btn(icon('back', 17) + (mode === 'home' ? '学习台' : '返回海岛'), 'go:' + show, 'text trip-back')}
       <span class="spacer"></span>${tripSound()}</div>`) +
    `<div class="stylist">
        <div class="stylist-stage"><canvas id="tailorStage" width="456" height="332" role="img" aria-label="你的角色站在船舱的圆窗前"></canvas>
        <div class="stylist-tools"><span id="sailorFace" aria-hidden="true"></span><span data-tex-skip id="sailorTag">${esc(tripName())}</span>${btn(icon('repeat', 16) + '随机搭配', 'mixLook', 'text')}</div>
        </div>
        <form id="styleForm">
         <h1>${first ? '上船登记' : '航行档案'}</h1>
         <label class="trip-name" for="captain">称呼 <small>最多 10 个字，留空用“见习员”</small></label>
         <input name="captain" id="captain" maxlength="40" value="${db.traveler.name === '见习员' ? '' : esc(db.traveler.name || '')}" placeholder="见习员" autocomplete="off" spellcheck="false">
         ${Object.entries(names)
           .map(
             ([key, title]) =>
               `<div class="outfit-row ${swatch[key] ? 'swatches' : 'style-choices'}" data-part="${key}" role="group" aria-labelledby="outfit-${key}">
           <span id="outfit-${key}">${title}</span><div>
             ${dockArt.wardrobe[key]
               .map(
                 (label, j) => `<button type="button" data-palette="${key}" data-tone="${j}"
                title="${esc(label)}" aria-label="${esc(label)}" aria-pressed="${look[key] === j}">${
                  swatch[key]
                    ? `<span style="--cloth:${swatch[key][j]}">${icon('check', 16)}</span>`
                    : esc(label)
                }</button>`
               )
               .join('')}
           </div></div>`
           )
           .join('')}
         <p class="style-note">${icon('note', 16)}可以随时修改。角色和进度保存在当前浏览器。</p>
         <div class="actions">
           <button class="btn primary" type="submit">${first ? '登记并出发' : '保存角色'}${icon('arrow', 17)}</button>
           ${first ? btn('沿用默认角色', 'portDefault:' + sub, 'text') : btn('取消', 'go:' + show, 'text')}
         </div>
       </form></div>`
  const stage = $('tailorStage')
  const paint = animateCostume(stage, () => look)
  const form = $('styleForm'),
    name = $('captain'),
    portrait = $('sailorFace')
  // On a phone the controls are below the cabin. Keep the live portrait
  // beside the name only while the face in the larger scene is out of view.
  const preview = () => {
    stage.setAttribute(
      'aria-label',
      Object.keys(names)
        .map((k) => names[k] + '为' + dockArt.wardrobe[k][look[k]])
        .join('，')
    )
    if (portrait.classList.contains('shown')) portrait.innerHTML = dockArt.face(look, 54)
  }
  preview()
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      ([entry]) => {
        const hidden = entry.boundingClientRect.top < 0 && entry.intersectionRatio < 0.74
        portrait.classList.toggle('shown', hidden)
        if (hidden) preview()
      },
      { threshold: [0, 0.74, 1] }
    )
    observer.observe(stage)
    closeHarbor = () => observer.disconnect()
  } else {
    portrait.classList.add('shown')
    preview()
  }
  name.oninput = () => ($('sailorTag').textContent = tripNickname(name.value) || '见习员')
  const update = () => {
    for (const b of form.querySelectorAll('[data-palette]'))
      b.setAttribute('aria-pressed', String(look[b.dataset.palette] === +b.dataset.tone))
    preview()
    paint()
    harborSound.play('tap')
  }
  for (const el of form.querySelectorAll('[data-palette]'))
    el.onclick = () => {
      look[el.dataset.palette] = Number(el.dataset.tone)
      update()
    }
  $('app').querySelector('[data-act="mixLook"]').onclick = () => {
    for (const [k, list] of Object.entries(dockArt.wardrobe))
      look[k] = Math.floor(Math.random() * list.length)
    update()
  }
  form.onsubmit = (event) => {
    event.preventDefault()
    db.traveler.name = tripNickname(name.value) || '见习员'
    db.traveler.look = { ...look }
    introduceTraveler(sub)
    harborSound.play('start')
    jump(show)
  }
}
handlers.portDefault = (sub) => {
  introduceTraveler(sub)
  jump('arrival/ready/' + sub)
}
