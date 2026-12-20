'use strict'
// Parser for the student layer of one pinned gaokao-physics-archive revision.
// No TeX engine, input, URLs or raw HTML from the archive. Only its small set of
// structural macros is accepted. The source hashes are checked before parsing.
const physicsText = (() => {
  const units = {
    Ah: 'A\\cdot h',
    Ckg: 'C/kg',
    GeVcSq: 'GeV/\\mathit{c}^{2}',
    Jcdots: 'J\\cdot s',
    JkgdC: 'J/(kg\\cdot{}^{\\circ}C)',
    Jm: 'J/m',
    Js: 'J\\cdot s',
    MO: 'M\\Omega',
    MeVcSq: 'MeV/\\mathit{c}^{2}',
    NC: 'N/C',
    Nm: 'N/m',
    Nmm: 'N/mm',
    NmqCq: 'N\\cdot m^{2}/C^{2}',
    Nmqkgq: 'N\\cdot m^{2}/kg^{2}',
    Ns: 'N\\cdot s',
    Nsqmq: 'N\\cdot s^{2}/m^{2}',
    O: '\\Omega',
    Om: '\\Omega\\cdot m',
    TA: 'T/A',
    THZ: 'THz',
    Ts: 'T/s',
    Vm: 'V/m',
    Wh: 'W\\cdot h',
    cmc: 'cm^{3}',
    cmq: 'cm^{2}',
    cms: 'cm/s',
    dC: '{}^{\\circ}C',
    duC: '{}^{\\circ}C',
    gmol: 'g/mol',
    kO: 'k\\Omega',
    kWh: 'kW\\cdot h',
    kgm: 'kg/m',
    kgmc: 'kg/m^{3}',
    kgmcmsqAq: 'kg\\cdot m^{3}/(s^{4}\\cdot A^{2})',
    kgms: 'kg\\cdot m/s',
    kgmsq: 'kg\\cdot m/s^{2}',
    kgs: 'kg/s',
    kmh: 'km/h',
    kms: 'km/s',
    mAh: 'mA\\cdot h',
    mc: 'm^{3}',
    mcs: 'm^{3}/s',
    mmq: 'mm^{2}',
    mms: 'mm/s',
    mnc: 'm^{-3}',
    mnq: 'm^{-2}',
    moln: 'mol^{-1}',
    mq: 'm^{2}',
    ms: 'm/s',
    msT: 'ms',
    msq: 'm/s^{2}',
    muA: '\\mu A',
    muF: '\\mu F',
    rads: 'rad/s',
    rmin: 'r/min',
    sq: 's^{2}',
    uA: '\\mu A',
    uC: '\\mu C',
    uF: '\\mu F',
    uWb: '\\mu Wb',
    um: '\\mu m',
  }
  for (const name of 'A AU C F Hz J K L MPa MW MeV N Pa T V W Wb cm cmHg eV g h kV kW keV kg km lx m mA mL mN mT mV mg min mm mol nm ns pF s t u'.split(
    ' '
  ))
    units[name] = name
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const size = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6 }
  const picture = /^figs\/[A-Za-z0-9_-]+\.(pdf|png|svg)$/
  function requireSyntax(yes, where) {
    if (!yes) throw new Error('Unrecognized archive layout: ' + where)
  }
  // A cursor only reads brace groups. In particular, nested fractions or
  // \ce{...} inside a blank can never spill the rest of the answer into a stem.
  function argumentsAt(s, offset) {
    let i = offset
    const space = () => {
      while (/\s/.test(s[i] || '')) i++
    }
    function arg() {
      space()
      requireSyntax(s[i] === '{', 'argument')
      const from = ++i
      let depth = 1
      for (; i < s.length; i++) {
        if (s[i] === '\\') {
          i++
          continue
        }
        if (s[i] === '{') depth++
        if (s[i] === '}' && !--depth) return s.slice(from, i++)
      }
      throw Error('Incomplete source group')
    }
    function optional() {
      space()
      if (s[i] !== '[') return ''
      const j = s.indexOf(']', ++i)
      requireSyntax(j >= 0, 'option')
      const raw = s.slice(i, j)
      i = j + 1
      return raw
    }
    return {
      arg,
      optional,
      get end() {
        return i
      },
    }
  }
  function replaceGroups(s, pattern, format) {
    let start = 0,
      result = '',
      match
    while ((match = pattern.exec(s))) {
      const cursor = argumentsAt(s, pattern.lastIndex)
      result += s.slice(start, match.index) + format(cursor, match)
      start = pattern.lastIndex = cursor.end
    }
    return result + s.slice(start)
  }
  function blankAnswers(s) {
    s = replaceGroups(s, /\\drawpicanswer\b/g, (c) => {
      const stem = c.arg()
      c.arg()
      return stem
    })
    return replaceGroups(s, /\\(xzanswer|tkanswer)\b/g, (c, m) => {
      c.optional()
      c.arg()
      return m[1] === 'xzanswer' ? '（　　）' : '\uE000'
    })
  }
  function studentBodies(source, item) {
    const result = []
    for (const block of source
      .replace(/\r/g, '')
      .split(/^%% number:\s*/m)
      .slice(1)) {
      let n = parseInt(block, 10)
      if (item.p.id === 'P2022-北京' && n === 22) n = 20
      if (n !== item.num) continue
      const text = block
        .split('%% body:')[1]
        ?.split(/%% (?:answer|memo):/)[0]
        ?.trim()
      requireSyntax(text, 'body')
      result.push(blankAnswers(text))
    }
    requireSyntax(result.length === (printedPairs[item.p.id] === item.num ? 2 : 1), 'number')
    return result
  }
  function formula(raw) {
    const value = raw
      .trim()
      .replace(/\s+/g, ' ')
      .replace(/\\U([a-zA-Z]+)(\[a\])?/g, (_, unit, noSpace, offset) => {
        if (unit === 'du') return '{}^{\\circ}'
        requireSyntax(Object.hasOwn(units, unit), 'unit ' + unit)
        const left = raw.trim().replace(/\s+/g, ' ').slice(0, offset).trimEnd()
        return (noSpace || !left || /[(/=,{]$/.test(left) ? '' : '\\,') + '\\mathrm{' + units[unit] + '}'
      })
      .replace(/\uE000/g, '\\underline{\\qquad\\quad}')
    requireSyntax(
      value && !/\\(?:[a-z]+answer|input|include|href|url|html|newcommand|def|style)\b|[<$]{2}/.test(value),
      'math'
    )
    return '\\(' + esc(value) + '\\)'
  }
  function inline(s, refs) {
    let result = '',
      i = 0
    const text = (v) => esc(v.replace(/~/g, ' ').replace(/\s+/g, ' '))
    const commands =
      /\uE003(\d+)\uE004|\$|\\(ce|textbf|ronum|ref|textasciitilde|qquad|quad|%|\\)|\uE000|(?:\\_)+/g
    let m
    while ((m = commands.exec(s))) {
      const before = s.slice(i, m.index)
      requireSyntax(!/[\\{}]/.test(before), 'text ' + before.slice(-42))
      result += text(before)
      i = commands.lastIndex
      if (m[1] != null) result += `<span class="source-symbol" data-plate="${m[1]}"></span>`
      else if (m[0] === '$') {
        const end = s.indexOf('$', i)
        requireSyntax(end > i, 'math span')
        result += formula(s.slice(i, end))
        i = end + 1
      } else if (!m[2]) result += '<span class="source-blank" role="img" aria-label="待填空"></span>'
      else if (m[2] === '%') result += '%'
      else if (m[2] === '\\') result += '<br>'
      else if (m[2] === 'quad' || m[2] === 'qquad') result += '　'
      else {
        const c = argumentsAt(s, i),
          arg = c.arg()
        switch (m[2]) {
          case 'ref':
            requireSyntax(refs.has(arg), 'picture reference')
            result += esc(refs.get(arg))
            break
          case 'textbf':
            result += '<strong>' + text(arg) + '</strong>'
            break
          case 'textasciitilde':
            result += '～'
            break
          case 'ronum':
            result += esc(['', 'ⅰ', 'ⅱ', 'ⅲ', 'ⅳ', 'ⅴ', 'ⅵ'][+arg])
            break
          case 'ce':
            result += formula('\\ce{' + arg + '}')
            break
        }
        i = c.end
      }
      commands.lastIndex = i
    }
    requireSyntax(!/[\\{}$]/.test(s.slice(i)), 'tail ' + s.slice(i, i + 44))
    return result + text(s.slice(i))
  }
  function renderTable(source, refs) {
    const s = source.replace(/\\(?:hline|toprule|midrule|bottomrule)\b/g, '')
    const rows = s
      .split('\\\\')
      .map((row) => row.trim())
      .filter(Boolean)
    const cells = rows
      .map((row, i) => {
        const tag = i ? 'td' : 'th'
        return (
          '<tr>' +
          row
            .split('&')
            .map((cell) => {
              let content = cell.trim(),
                span = ''
              if (content.startsWith('\\multicolumn')) {
                const c = argumentsAt(content, '\\multicolumn'.length),
                  n = Number(c.arg())
                requireSyntax(n >= 1 && n <= 15, 'colspan')
                c.arg()
                content = c.arg()
                span = ` colspan="${n}"`
              }
              return `<${tag}${span}>${inline(content, refs)}</${tag}>`
            })
            .join('') +
          '</tr>'
        )
      })
      .join('')
    return `<div class="source-grid" role="region" tabindex="0" aria-label="题目表格，可横向滚动"><table>${cells}</table></div>`
  }
  function pictureInfo(opts, index, n) {
    const suffix = n === 1 ? '' : letters[index]
    const settings = Object.fromEntries(opts.split(',').map((a) => a.split('=').map((b) => b.trim())))
    const explicit = settings['num' + suffix] || settings['fig' + suffix]
    const defaultName =
      settings.numstyle === 'chinese'
        ? '甲乙丙丁'[index]
        : settings.numstyle === 'arabic'
          ? String(index + 1)
          : letters[index].toLowerCase()
    const label = settings['label' + suffix]
    const number = explicit ? explicit.replace(/[{}]/g, '') : n > 1 ? defaultName : ''
    return { label, number, caption: settings.showlabel === 'false' ? '' : number }
  }
  function layout(s, item, files) {
    const refs = new Map(),
      groups = []
    s = s
      .replace('\\Ums$$^{2}', '\\Umsq')
      .replace('{\\footnotesize', '\\footnotesize')
      .replace('\\end{tabular}}', '\\end{tabular}')
      .replace(
        /\\(?:begin|end)\{(?:center|table)\}(?:\[htbp\])?|\\(?:gknewpage|centering|small|footnotesize)\b|\\setlength\{\\tabcolsep\}\{3pt\}/g,
        '\n'
      )
    // Freeze groups before replacing \ref so even forward references resolve.
    s = replaceGroups(s, /\\(one|two|three|four|five|six)(choices|picture)\b/g, (c, m) => {
      const n = size[m[1]],
        options = c.optional()
      const answers = m[2] === 'choices'
      const parts = Array.from({ length: n }, (_, i) => {
        const arg = c.arg().trim()
        const pic = pictureInfo(options, i, n)
        if (!answers && pic.label) refs.set(pic.label, pic.number)
        let path = '',
          text = ''
        if (arg.startsWith('figs/') || arg === 'TikZ/01.pdf') path = arg
        else if (/^\\include(?:graphics|svg)\b/.test(arg)) {
          const svg = arg.startsWith('\\includesvg')
          const a = argumentsAt(arg, svg ? '\\includesvg'.length : '\\includegraphics'.length)
          a.optional()
          path = a.arg() + (svg ? '.svg' : '')
          text = arg.slice(a.end).replace(/^\\\\/, '')
        } else text = arg
        const caption = answers ? '' : pic.caption
        if (path) {
          requireSyntax(
            (picture.test(path) && !/_an\d*\./i.test(path)) ||
              (item.key === 'P2026-湖北-4' && path === 'TikZ/01.pdf'),
            'file'
          )
          const slot = files.push({ path, caption, choice: answers ? letters[i] : '' }) - 1
          return { slot, caption, text }
        }
        requireSyntax(answers && text, 'nonempty choice')
        return { text }
      })
      return '\n\uE001' + (groups.push({ parts, answers }) - 1) + '\uE002\n'
    })
    // A single resistor-box symbol appears inside a sentence, not on a plate.
    s = s.replace(/\\includesvg\[height=1\.1em\]\{figs\/11a\}/g, () => {
      requireSyntax(item.key === 'P2026-江西-11', 'embedded figure')
      return '\uE003' + (files.push({ path: 'figs/11a.svg', inline: '电阻箱' }) - 1) + '\uE004'
    })
    const blocks = [],
      lists = []
    let previous = 0
    const addGroup = (index) => {
      const { parts, answers } = groups[index]
      const isArt = parts.some((p) => p.slot != null)
      const body = parts
        .map(({ slot, caption, text }, i) => {
          const figure =
            slot != null
              ? `<figure class="source-figure"><div data-plate="${slot}" class="source-ink">正在读取题图…</div>${caption ? `<figcaption>图 ${esc(caption)}</figcaption>` : ''}</figure>`
              : ''
          const content = figure + (text ? `<span>${inline(text, refs)}</span>` : '')
          return answers
            ? `<div class="source-option"><b>${letters[i]}</b><div>${content}</div></div>`
            : figure
        })
        .join('')
      blocks.push(
        answers
          ? `<div class="source-choices${isArt ? ' by-picture' : ''}">${body}</div>`
          : `<div class="source-pictures">${body}</div>`
      )
    }
    const push = (value) => {
      for (const part of value.split(/\n\s*\n/)) {
        if (!part.trim()) continue
        const marks = lists
          .filter((list) => list.mark)
          .map((list) => `<b class="part-mark">${list.mark}</b>`)
          .join('')
        for (const list of lists) list.mark = ''
        blocks.push(`<p${marks ? ' class="source-part"' : ''}>${marks}${inline(part.trim(), refs)}</p>`)
      }
    }
    let start = 0,
      m
    const pattern =
      /\uE001(\d+)\uE002|\\begin\{(tabular|tblr)\}\{[lc|]+\}([\s\S]*?)\\end\{\2\}|\\(begin|end)\{(enumerate|steps|itemize)\}(?:\[([^\]]+)\])?|\\item\b/g
    while ((m = pattern.exec(s))) {
      push(s.slice(start, m.index))
      start = pattern.lastIndex
      if (m[1] != null) addGroup(+m[1])
      else if (m[2]) blocks.push(renderTable(m[3], refs))
      else if (m[4] === 'begin')
        lists.push({
          kind: m[5],
          style: m[6] || '',
          num: m[6] === 'resume' ? previous : m[6] === 'start=3' ? 2 : 0,
        })
      else if (m[4] === 'end') previous = lists.pop().num
      else {
        const list = lists.at(-1)
        const n = ++list.num
        list.mark =
          list.kind === 'steps'
            ? String.fromCharCode(0x245f + n)
            : list.kind === 'itemize'
              ? '•'
              : list.style.includes('roman')
                ? `(${['', 'i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x'][n]})`
                : list.style.includes('Alph')
                  ? letters[n - 1] + '.'
                  : `(${n})`
      }
    }
    push(s.slice(start))
    requireSyntax(!lists.length && blocks.length, 'question')
    return blocks.join('')
  }
  function typeset(source, item) {
    const files = []
    const bodies = studentBodies(source, item)
    const html = bodies
      .map((s, i) => (bodies.length > 1 ? `<h4>第 ${i + 1} 部分</h4>` : '') + layout(s, item, files))
      .join('')
    return { html, files }
  }
  return { typeset }
})()
