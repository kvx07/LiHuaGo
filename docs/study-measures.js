'use strict'
// 题面、读图、比较和串讲使用一致的单位排版。只处理当前容器的普通文本，不改数据、公式和图中坐标。
const keepStudyMeasures = (() => {
  // 复合单位先匹配，保留原文的正负号、千位分隔、有效数字、科学计数和大小写。
  const units = [
    'mol/(L·min)',
    'J/(g·℃)',
    'mL/mmol',
    'g/cm³',
    'kJ/mol',
    'g/mol',
    'mol/L',
    'L/mol',
    'kg·m/s',
    'kPa·L',
    'm³/s²',
    'm²/s²',
    'm/s²',
    'm/s',
    'km/s',
    'km/h',
    'mV/mm',
    'mm/mV',
    'V/N',
    'N·s',
    'J·s',
    'C/kg',
    'kW·h',
    'W·h',
    'A·h',
    'V⁻¹',
    'N⁻¹',
    'A⁻¹',
    'V²',
    'cm³',
    'cm²',
    'nm³',
    'm³',
    'm²',
    'kmol',
    'mmol',
    'mol',
    'mL',
    'L',
    'μC',
    'μA',
    'μs',
    'mA',
    'mV',
    'kV',
    'kΩ',
    'kPa',
    'Pa',
    'MeV',
    'eV',
    'THz',
    'Hz',
    'kW',
    'MW',
    'kJ',
    'MJ',
    'kN',
    'kg',
    'mg',
    'g',
    't',
    'km',
    'cm',
    'mm',
    'nm',
    'min',
    'ms',
    'm',
    's',
    'h',
    'A',
    'V',
    'N',
    'K',
    'W',
    'J',
    'C',
    'Ω',
    '℃',
    '°C',
    'T',
  ]
    .map((s) => s.replace(/[()]/g, '\\$&'))
    .join('|')
  // 图注常用普通空格作千位分隔。即使下一项是运算符，也要把整个数留在同一行。
  const grouped = /\d{1,3}(?:[, \u00a0\u202f]\d{3})+(?!\d)/
  const tail = /(?:\.\d+)?(?:[ \u00a0]?[×·][ \u00a0]?10[⁻⁺⁰¹²³⁴⁵⁶⁷⁸⁹]+|[⁰¹²³⁴⁵⁶⁷⁸⁹]+)?[ \u00a0\u202f]+/
  const number = '(?:' + grouped.source + '|\\d+)' + tail.source
  const pattern = new RegExp(
    '[+−-]?(?:' + number + '(?:' + units + ')(?![A-Za-z⁰¹²³⁴⁵⁶⁷⁸⁹])|' + grouped.source + ')',
    'g'
  )
  const skip =
    'svg,math,script,style,textarea,input,select,[contenteditable],.math-inline,.math-display,.katex,.study-measure'
  const filter = (node) => {
    if (node.nodeType === 1) return node.matches(skip) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP
    return /\d/.test(node.data) && !/\$|\\[([]/.test(node.data)
      ? NodeFilter.FILTER_ACCEPT
      : NodeFilter.FILTER_SKIP
  }
  return (root) => {
    if (!root || root.matches?.(skip)) return
    const doc = root.ownerDocument
    const walker = doc.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: filter,
    })
    const pending = []
    // 先收集再替换，不会重复处理新加的节点，也不重建按钮或答题控件。
    for (let el = walker.nextNode(); el; el = walker.nextNode()) {
      const matches = Array.from(el.data.matchAll(pattern))
      if (matches.length) pending.push([el, matches])
    }
    for (const [el, matches] of pending) {
      const part = doc.createDocumentFragment()
      let last = 0
      for (const match of matches) {
        const unit = doc.createElement('bdi')
        unit.className = 'study-measure'
        unit.textContent = match[0]
        part.append(el.data.slice(last, match.index), unit)
        last = match.index + match[0].length
      }
      part.append(el.data.slice(last))
      el.replaceWith(part)
    }
  }
})()
