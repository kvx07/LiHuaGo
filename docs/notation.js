'use strict'
// One on-demand keypad. The original field owns its text, validation,
// input handler, draft storage and submit shortcut throughout.
;(function wireNotation() {
  const targets = [
    'input#answer',
    'textarea#answer',
    'input#questField',
    'textarea#questField',
    'textarea#firstMove',
    'textarea#sheetWork',
    'textarea#working',
    'textarea#jotField',
    'textarea#recallWrite',
    'textarea#retrievalWrite',
    'textarea#epNote',
    'input#epFormula',
    '.ph-ask input[type="text"]',
  ].join(',')
  const digits = '0123456789+-'
  const upper = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻'
  const lower = '₀₁₂₃₄₅₆₇₈₉₊₋'
  const elements = 'H O C N S Cl Na K Mg Al Ca Fe Cu Zn Ag Mn Ba F Br I P Si Cr Pb'
  const layouts = {
    公式: {
      常用: '√ a/b xⁿ ×10ⁿ () π + − × ÷ = ≈ ² ³ · Δ',
      字母: 'α β γ θ φ λ μ ρ ω η ε σ τ ν Φ Ω',
      关系: '≠ ≤ ≥ ∝ ± ∞ ∥ ⊥ → ⇌ ∑ sin cos tan lg ln',
    },
    化学: {
      元素: elements,
      系数: '2 3 4 5 6 7 8 9 10 12 1 0 + ()',
      箭头: '+ → ⇌ ↑ ↓ = e⁻ Δ (s) (l) (g) (aq) — ≡ · ()',
      条件: '点燃 加热 高温 光照 电解 通电 催化剂 MnO₂ 浓硫酸',
      离子: 'H⁺ OH⁻ NH₄⁺ Na⁺ Fe²⁺ Fe³⁺ Cu²⁺ Cl⁻ SO₄²⁻ CO₃²⁻ NO₃⁻ HCO₃⁻',
    },
    上下标: {
      下标: '₂ ₃ ₄ ₅ ₆ ₇ ₈ ₉ ₀ ₁ ₙ ₓ',
      上标: '² ³ ⁴ ⁵ ⁶ ⁷ ⁸ ⁹ ⁰ ¹ ⁺ ⁻ ⁿ ⁻¹ ⁻² ⁻³',
      电荷: '⁺ ⁻ ²⁺ ²⁻ ³⁺ ³⁻ ⁴⁺ ⁴⁻ e⁻',
    },
    单位: {
      力学: 'm cm mm km s min h m/s m/s² km/h kg g N N·s J kJ W Pa kPa Hz ° ℃',
      电磁: 'A mA V mV Ω kΩ C μC nC N/C V/m F μF T Wb W kW kW·h eV',
      化学: 'mol mmol g mg L mL mol/L mmol/L g/mol g/cm³ kJ/mol mol/(L·s) K ℃ kPa %',
    },
    更多: { 数式: '− π ×10ⁿ ² ³ () ( )' },
    元素: { 元素: elements },
    下标: { 下标: '₂ ₃ ₄ ₅ ₆ ₇ ₈ ₉ ₀ ₁' },
    化学键: { 化学键: '— = ≡ () ( )' },
  }
  const units = [
    ...new Set(
      (
        Object.values(layouts.单位).join(' ') +
        ' dm μm nm pm m² cm² mm² km² m³ dm³ cm³ mm³ μL ms μs ns cm/s mm/s km/s cm/s² mm/s² rad t μg ' +
        'kN mN μN kN·s MJ mJ μJ W·h meV keV MeV MW mW μW MPa hPa kHz MHz GHz μA kV μV V/cm mC pC A·h mA·h ' +
        'MΩ mΩ mF nF pF mT μT mWb μWb μmol kmol μmol/L mol/m³ kg/mol J/mol kg/m³ g/mL g/L mol/(L·min) mmol/(L·s)'
      ).split(/\s+/)
    ),
  ]
  const unitMenus = new Map()
  function compatibleUnits(unit) {
    if (!unitMenus.has(unit))
      unitMenus.set(unit, [
        unit,
        ...units.filter((u) => u !== unit && Number.isFinite(parseNumber('1 ' + u, unit))),
      ])
    return unitMenus.get(unit)
  }
  const help = {
    '√': '输入根号，选中内容后可整体开方',
    'a/b': '输入分数线',
    xⁿ: '输入指数，幂用 ^ 表示',
    '×10ⁿ': '输入科学计数法',
    '()': '套入括号',
    '⇌': '可逆反应',
    '↑': '气体',
    '↓': '沉淀',
    '→': '向右箭头',
  }
  function node(tag, name, label = '') {
    const el = document.createElement(tag)
    el.className = name
    el.textContent = label
    return el
  }
  function button(parent, name, run, description = '') {
    const b = node('button', 'notation-key', name)
    b.type = 'button'
    if (description) {
      b.title = description
      b.setAttribute('aria-label', description)
    }
    b.addEventListener('click', run)
    parent.append(b)
    return b
  }
  const box = node('div', 'notation')
  box.dataset.texSkip = ''
  box.setAttribute('role', 'group')
  box.setAttribute('aria-label', '符号输入')
  const nav = node('div', 'notation-nav')
  const panel = node('div', 'notation-panel')
  const pages = node('div', 'notation-pages')
  const keys = node('div', 'notation-keys')
  keys.setAttribute('role', 'group')
  const footer = node('div', 'notation-footer')
  const hint = node('span', 'notation-tip')
  const status = node('div', 'notation-status')
  panel.id = 'notation-panel'
  status.setAttribute('role', 'status')
  footer.append(hint)
  const undo = button(footer, '撤销', restore, '撤销上次符号输入')
  button(footer, '收起', () => close(true), '收起符号栏')
  panel.append(pages, keys, footer)
  box.append(nav, panel, status)

  let field, numeric, targetUnit, menu, previous, composing, writing, pointer
  const watch = new MutationObserver(() => {
    if (!box.isConnected || !editable(field)) detach()
  })
  function editable(el) {
    return (
      el?.isConnected &&
      el.matches(targets) &&
      !el.disabled &&
      !el.readOnly &&
      (el.tagName === 'TEXTAREA' || el.type === 'text') &&
      !el.closest('[hidden],[inert],dialog:not([open]),details:not([open]),[aria-hidden="true"]')
    )
  }
  function detach() {
    watch.disconnect()
    box.remove()
    field = previous = null
    composing = false
  }
  function returnFocus() {
    if (editable(field) && document.activeElement !== field) field.focus({ preventScroll: true })
  }
  function close(focus) {
    if (focus) returnFocus()
    menu = ''
    panel.hidden = true
    for (const b of nav.querySelectorAll('[aria-controls]')) b.setAttribute('aria-expanded', 'false')
  }
  function attach(input) {
    if (!editable(input) || field === input) return
    detach()
    field = input
    const molecule = field.id === 'epFormula'
    numeric = field.tagName === 'INPUT' && !molecule
    const anchor = field.closest('.value-slot,.quest-number,label') || field
    targetUnit = numeric
      ? anchor.querySelector('.answer-unit,.quest-number > span')?.textContent.trim() || ''
      : ''
    nav.replaceChildren()
    let options
    if (numeric) {
      const hasPad = field.closest('.numeric')?.querySelector('.mathpad')
      const quick = hasPad ? ['√', 'xⁿ', 'π', '()'] : ['√', 'a/b', 'xⁿ']
      for (const k of quick) action(nav, k)
      options = hasPad && targetUnit ? [] : ['更多']
      if (targetUnit) options.push('单位')
    } else if (molecule) options = ['元素', '下标', '化学键']
    else
      options =
        typeof db !== 'undefined' && db.subject === 'C'
          ? ['化学', '上下标', '公式', '单位']
          : ['公式', '上下标', '单位', '化学']
    for (const label of options) {
      const b = button(nav, label, () => toggle(label, b))
      b.setAttribute('aria-controls', panel.id)
    }
    close(false)
    preview()
    anchor.after(box)
    for (let el = input; el; el = el.parentElement)
      watch.observe(el, {
        childList: true,
        attributeFilter: ['disabled', 'readonly', 'hidden', 'inert', 'open', 'aria-hidden'],
      })
  }
  function preview() {
    if (!field) return
    status.textContent = ''
    undo.disabled = !previous
    if (!numeric || !field.value || composing) return
    const n = parseNumber(field.value, targetUnit)
    if (!Number.isFinite(n) || Number(field.value) === n) return
    const existing = field.closest('.numeric')?.querySelector('#numberHelp')?.textContent || ''
    if (!/^(读作|按)/.test(existing))
      status.textContent = '换算得 ' + Number(n.toPrecision(10)) + (targetUnit ? ' ' + targetUnit : '')
  }
  function toggle(label, b) {
    const closing = menu === label
    close(closing)
    if (closing) return
    menu = label
    b.setAttribute('aria-expanded', 'true')
    const layout = numeric && label === '单位' ? { 换算: compatibleUnits(targetUnit) } : layouts[label]
    const names = Object.keys(layout)
    pages.replaceChildren()
    pages.hidden = names.length < 2
    for (const name of names) button(pages, name, () => show(name, layout[name]))
    show(names[0], layout[names[0]])
    panel.hidden = false
  }
  function show(name, entries) {
    for (const b of pages.children) b.setAttribute('aria-pressed', String(b.textContent === name))
    keys.setAttribute('aria-label', name + '快捷输入')
    keys.replaceChildren()
    keys.classList.toggle('notation-wide', menu === '单位' || name === '条件' || name === '离子')
    const items = Array.isArray(entries) ? entries : entries.split(' ')
    for (const k of items) action(keys, k, name)
    if (/^[上下]标$/.test(name)) {
      button(keys, '转换选区', () => insert('转换选区', name), '把选中的数字转为' + name).classList.add(
        'notation-convert'
      )
    }
    hint.textContent =
      name === '条件'
        ? '连同箭头输入，可先选中原箭头。'
        : name === '换算'
          ? '先填数值，省略单位时按题目标注。'
          : /^[上下]标$/.test(name)
            ? '可先选中数字，再转换。'
            : numeric
              ? '根号内有分数时写 √(1/2)。'
              : menu === '公式'
                ? '选中一段，可套括号或根号。'
                : '在光标处插入。'
  }
  function action(parent, k, name) {
    const sub = k.length === 1 && (lower + 'ₙₓ').includes(k)
    const sup = k.length === 1 && (upper + 'ⁿ').includes(k)
    const label =
      name === '条件'
        ? '添加条件和箭头，' + k
        : sub || sup
          ? (sub ? '下标' : '上标') + k.normalize('NFKC')
          : help[k]
    const b = button(parent, k, () => insert(k, name), label)
    if (sub || sup) b.classList.add('notation-script')
    if (k === '×10ⁿ') b.classList.add('notation-power')
  }

  function replace(start, end, text, a, b = a) {
    field.setRangeText(text, start, end, 'end')
    field.setSelectionRange(a, b)
    writing = true
    try {
      field.dispatchEvent(new Event('input', { bubbles: true }))
    } finally {
      writing = false
    }
    preview()
  }
  function restore() {
    if (!editable(field) || composing || !previous || previous.after !== field.value) return
    returnFocus()
    const { text, a, b } = previous
    previous = null
    replace(0, field.value.length, text, a, b)
  }
  function insert(k, name) {
    if (!editable(field) || composing) return
    const text = field.value
    const a = field.selectionStart,
      b = field.selectionEnd
    const selected = text.slice(a, b)
    returnFocus()
    let start = a,
      stop = b,
      part = k,
      offset = 0
    if (k === '转换选区') {
      const plain = selected.replace(/[０-９＋－]/g, (c) => c.normalize('NFKC')).replace(/−/g, '-')
      if (!/^[0-9+-]+$/.test(plain)) {
        status.textContent = '请先选中要转换的普通数字或正负号。'
        return
      }
      part = [...plain].map((c) => (name === '上标' ? upper : lower)[digits.indexOf(c)]).join('')
    } else if (name === '条件') {
      if (!selected && /[→⇌]$/.test(text.slice(0, a))) start--
      const arrow = text.slice(start, b) === '⇌' ? '⇌' : '→'
      part = '—(' + k + ')' + arrow
    } else if (k === '()') {
      part = '(' + selected + ')'
      if (!selected) offset = -1
    } else if (k === '√' && selected) part = '√(' + selected + ')'
    else if (k === 'a/b' || k === 'xⁿ' || k === '×10ⁿ') {
      const sign = k === 'a/b' ? '/' : k === 'xⁿ' ? '^' : '×10^'
      if (numeric && !selected && !text.slice(0, a).trim()) {
        status.textContent = '请先输入' + (k === 'a/b' ? '分子' : k === 'xⁿ' ? '底数' : '系数') + '。'
        return
      }
      part = (selected ? '(' + selected + ')' : '') + sign
    } else if (name === '换算') {
      // Append to an intact numerical value. To switch units, replace only a
      // selected suffix or a unit that this keypad just inserted.
      if (Number.isFinite(parseNumber(text))) start = stop = text.length
      else if (a === b && previous?.unitStart === a && previous.after === text) {
        start = previous.unitStart
        stop = previous.unitEnd
      } else if (!selected || b !== text.length || !Number.isFinite(parseNumber(text.slice(0, a)))) {
        status.textContent = '先填数值。换单位时，请选中末尾的原单位。'
        return
      }
      part = (start && !/\s$/.test(text.slice(0, start)) ? ' ' : '') + k
      // Leave the caret at the end of the quantity. Subsequent digits or the
      // original sign/fraction shortcuts must not edit a unit such as m/s².
      offset = -part.length
    }
    if (field.maxLength >= 0 && text.length - (stop - start) + part.length > field.maxLength) {
      status.textContent = '超过字数上限，请缩短内容后再插入。'
      return
    }
    const end = start + part.length
    previous = { text, a, b, after: text.slice(0, start) + part + text.slice(stop) }
    if (name === '换算') Object.assign(previous, { unitStart: start, unitEnd: end })
    replace(start, stop, part, end + offset)
  }
  // Mouse/touch keeps the keyboard and selection. Tab and Enter still reach
  // every control, including when the field is inside the journal dialog.
  box.addEventListener('mousedown', (e) => {
    if (e.button === 0) e.preventDefault()
  })
  box.addEventListener('click', (e) => e.stopPropagation())
  box.addEventListener('keydown', (e) => e.stopPropagation())
  document.addEventListener(
    'keydown',
    (e) => {
      if (
        !field ||
        !menu ||
        e.isComposing ||
        e.key !== 'Escape' ||
        (e.target !== field && !box.contains(e.target))
      )
        return
      e.preventDefault()
      e.stopPropagation()
      close(true)
    },
    true
  )
  document.addEventListener('compositionstart', (e) => {
    if (e.target === field) composing = true
  })
  document.addEventListener('compositionend', (e) => {
    if (e.target === field) composing = false
  })
  document.addEventListener('input', (e) => {
    if (e.target !== field || writing) return
    previous = null
    preview()
  })
  function checkFocus() {
    if (field && !pointer && document.activeElement !== field && !box.contains(document.activeElement))
      detach()
  }
  // Do not collapse the row between a pointer press and the adjacent button's
  // click, which would move the target out from under the pointer.
  // On touch screens the compatibility mousedown follows pointerup.
  for (const event of ['pointerdown', 'mousedown'])
    document.addEventListener(
      event,
      () => {
        pointer = true
      },
      true
    )
  function released() {
    pointer = false
    if (field) setTimeout(checkFocus, 0)
  }
  document.addEventListener('pointerup', released, true)
  document.addEventListener('pointercancel', released, true)
  document.addEventListener('mouseup', released, true)
  // During a Tab transition the next focus target may still be the body at
  // the microtask checkpoint. Wait for the browser to finish moving focus.
  document.addEventListener('focusout', () => {
    if (field && !pointer) setTimeout(checkFocus, 0)
  })
  document.addEventListener('focusin', (e) => attach(e.target))
  attach(document.activeElement)
})()
