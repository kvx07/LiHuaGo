'use strict'
// Offline LaTeX typesetting for authored learning content.
// Inline math uses $...$ (or \(...\)); display math uses $$...$$ (or \[...\]).
// The observer also catches content injected after the initial render, such as
// answer feedback, dialogs, notebooks and printable sheets.
;(function () {
  const rootSelector = [
    'script',
    'style',
    'noscript',
    'textarea',
    'input',
    'select',
    'option',
    'code',
    'pre',
    'svg',
    'math',
    '.katex',
    '.katex-display',
    '.math-inline',
    '.math-display',
    '[data-tex-skip]',
  ].join(',')
  const errors = []
  const pendingFit = []
  let observer = null
  let visibilityObserver = null
  let observerRoot = null
  let scheduled = false
  let fitTimer = 0

  function katexReady() {
    return typeof window.katex === 'object' && typeof window.katex.renderToString === 'function'
  }

  function ignored(node) {
    const el = node?.nodeType === 1 ? node : node?.parentElement
    if (!el) return true
    if (el.isContentEditable) return true
    return typeof el.closest === 'function' && Boolean(el.closest(rootSelector))
  }

  function braceArgument(text, start) {
    let depth = 0
    for (let i = start; i < text.length; i++) {
      const ch = text[i]
      if (ch === '\\') {
        i++
        continue
      }
      if (ch === '{') depth++
      else if (ch === '}' && --depth === 0) return { value: text.slice(start + 1, i), end: i + 1 }
    }
    return null
  }

  function texArgument(text, start) {
    let i = start
    while (/\s/.test(text[i] || '')) i++
    if (text[i] === '{') return braceArgument(text, i)
    if (text[i] === '\\') {
      const match = /^\\(?:[A-Za-z]+|.)/.exec(text.slice(i))
      if (match) return { value: match[0], end: i + match[0].length }
    }
    return i < text.length ? { value: text[i], end: i + 1 } : null
  }

  const texSymbols = {
    cdot: '·',
    times: '×',
    div: '÷',
    pm: '±',
    mp: '∓',
    le: '≤',
    leq: '≤',
    leqslant: '≤',
    lt: '<',
    ge: '≥',
    geq: '≥',
    geqslant: '≥',
    gt: '>',
    ne: '≠',
    neq: '≠',
    approx: '≈',
    equiv: '≡',
    propto: '∝',
    to: '→',
    rightarrow: '→',
    longrightarrow: '→',
    leftarrow: '←',
    leftrightarrow: '↔',
    rightleftharpoons: '⇌',
    leftrightharpoons: '⇌',
    Rightarrow: '⇒',
    Leftarrow: '⇐',
    infty: '∞',
    degree: '°',
    circ: '°',
    Alpha: 'Α',
    Beta: 'Β',
    Gamma: 'Γ',
    Delta: 'Δ',
    Epsilon: 'Ε',
    Zeta: 'Ζ',
    Eta: 'Η',
    Theta: 'Θ',
    Iota: 'Ι',
    Kappa: 'Κ',
    Lambda: 'Λ',
    Mu: 'Μ',
    Nu: 'Ν',
    Xi: 'Ξ',
    Omicron: 'Ο',
    Pi: 'Π',
    Rho: 'Ρ',
    Sigma: 'Σ',
    Tau: 'Τ',
    Upsilon: 'Υ',
    Phi: 'Φ',
    Chi: 'Χ',
    Psi: 'Ψ',
    Omega: 'Ω',
    alpha: 'α',
    beta: 'β',
    gamma: 'γ',
    delta: 'δ',
    epsilon: 'ε',
    varepsilon: 'ε',
    zeta: 'ζ',
    eta: 'η',
    theta: 'θ',
    vartheta: 'ϑ',
    iota: 'ι',
    kappa: 'κ',
    lambda: 'λ',
    mu: 'μ',
    nu: 'ν',
    xi: 'ξ',
    omicron: 'ο',
    pi: 'π',
    varpi: 'ϖ',
    rho: 'ρ',
    varrho: 'ϱ',
    sigma: 'σ',
    varsigma: 'ς',
    tau: 'τ',
    upsilon: 'υ',
    phi: 'φ',
    varphi: 'φ',
    chi: 'χ',
    psi: 'ψ',
    omega: 'ω',
    sum: '∑',
    prod: '∏',
    int: '∫',
    partial: '∂',
    nabla: '∇',
    angle: '∠',
    perp: '⊥',
    parallel: '∥',
    sim: '∼',
    surd: '√',
    ell: 'ℓ',
    hbar: 'ħ',
    hslash: 'ℏ',
    ll: '≪',
    gg: '≫',
    because: '∵',
    therefore: '∴',
    cdots: '⋯',
    ldots: '…',
    dots: '…',
    sin: 'sin',
    cos: 'cos',
    tan: 'tan',
    cot: 'cot',
    sec: 'sec',
    csc: 'csc',
    arcsin: 'arcsin',
    arccos: 'arccos',
    arctan: 'arctan',
    sinh: 'sinh',
    cosh: 'cosh',
    tanh: 'tanh',
    lg: 'lg',
    ln: 'ln',
    log: 'log',
    exp: 'exp',
    lim: 'lim',
    max: 'max',
    min: 'min',
    det: 'det',
    gcd: 'gcd',
  }
  const texCommands = new Set(
    'text textrm textbf textit mathrm mathbf mathit mathsf mathtt mathcal mathbb mathfrak operatorname ce pu rm it bf boldsymbol'.split(
      ' '
    )
  )
  function expandTexArguments(input) {
    let s = String(input)
    for (let pass = 0; pass < 10; pass++) {
      let out = ''
      let i = 0
      let changed = false
      while (i < s.length) {
        if (s[i] === '\\') {
          const match = /^\\([A-Za-z]+)/.exec(s.slice(i))
          if (match) {
            const name = match[1]
            let j = i + 1 + name.length
            while (/\s/.test(s[j] || '')) j++
            if (['frac', 'dfrac', 'tfrac'].includes(name)) {
              const first = texArgument(s, j)
              if (first) {
                const second = texArgument(s, first.end)
                if (second) {
                  out += ' ' + first.value + '/' + second.value + ' '
                  i = second.end
                  changed = true
                  continue
                }
              }
            } else if (texCommands.has(name) && s[j] === '{') {
              const arg = braceArgument(s, j)
              if (arg) {
                out += ' ' + arg.value + ' '
                i = arg.end
                changed = true
                continue
              }
            }
          }
        }
        out += s[i++]
      }
      s = out
      if (!changed) break
    }
    return s
  }

  // Turn TeX into searchable/accessible plain text without relying on the DOM.
  function texToPlain(source) {
    let s = String(source ?? '')
    s = s.replace(/\\ce\{([^{}]*)\}/g, (_, body) =>
      body
        .replace(/<\s*=\s*>/g, '⇌')
        .replace(/->/g, '→')
        .replace(/#/g, '≡')
        .replace(/(^|\s)v(?=\s*(?:$|[+),.;]))/g, '$1↓')
        .replace(/(^|\s)\^(?=\s*(?:$|[+),.;]))/g, '$1↑')
    )
    // Unwrap nested arguments first so \text{..} inside fractions survives.
    s = expandTexArguments(s)
    s = s
      .replace(/\\sqrt\s*\[([^\]]*)\]\s*\{([^{}]*)\}/g, '$1√$2')
      .replace(/\\sqrt\s*\{([^{}]*)\}/g, '√$1')
      .replace(/\\sqrt\s*([0-9A-Za-z])/g, '√$1')
    s = s
      .replace(/\\(?:left|right|big|Big|bigg|Bigg|middle|displaystyle|textstyle|limits|nolimits)\b/g, '')
      .replace(/\\(?:,|;|:|!|quad|qquad)/g, ' ')
      .replace(/\\([A-Za-z]+)/g, (m, name) => texSymbols[name] ?? (name.length === 1 ? name : ' '))
    // \ce{Fe^2+} / H_2O / x^{2} -> readable plain notation for search and labels.
    s = s
      .replace(/\\\{/g, '{')
      .replace(/\\\}/g, '}')
      .replace(/\\[,;:!]/g, ' ')
      .replace(/\\\s+/g, ' ')
      .replace(/\^\{?\\circ\}?/g, '°')
      .replace(/\^\{?\\prime\}?/g, '′')
      .replace(/\\%/g, '%')
      .replace(/\\&/g, '&')
      .replace(/\\_/g, '_')
      .replace(/\\#/g, '#')
      .replace(/[{}]/g, '')
      .replace(/_/g, '')
      .replace(/\^/g, '')
      .replace(/\\([^A-Za-z\s])/g, '$1')
      .replace(/\\/g, '')
    s = s.replace(/[ \t]{2,}/g, ' ')
    return s
  }

  function plainMath(text) {
    return String(text ?? '')
      .replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => ' ' + texToPlain(tex) + ' ')
      .replace(/\\\[([\s\S]+?)\\\]/g, (_, tex) => ' ' + texToPlain(tex) + ' ')
      .replace(/\\\(([\s\S]+?)\\\)/g, (_, tex) => texToPlain(tex))
      .replace(/(^|[^\\])\$([^$\n]+?)\$/g, (_, lead, tex) => lead + texToPlain(tex))
      .replace(/\\\$/g, '$')
      .replace(/[ \t]{2,}/g, ' ')
  }

  // Recover the authored string (with its $ delimiters) from rendered content.
  // UI tests and accessible fallbacks use this instead of KaTeX's duplicate
  // visual + MathML text nodes.
  function sourceText(node) {
    if (!node) return ''
    if (node.nodeType === 3) return node.nodeValue || ''
    if (![1, 9, 11].includes(node.nodeType)) return ''
    if (node.nodeType === 1) {
      if (node.matches('svg, script, style, noscript, template')) return ''
      if (node.classList.contains('math-inline') || node.classList.contains('math-display')) {
        const display = node.classList.contains('math-display')
        const rendered =
          Boolean(node.querySelector('.katex, .katex-display')) &&
          !node.querySelector('.katex-error') &&
          !node.classList.contains('math-error')
        // Before typesetting (sync UI tests) the source text is still intact.
        // Only rebuild delimiters for a successful KaTeX render; a failed or
        // missing render must stay distinguishable from authored markup.
        if (rendered) return (display ? '$$' : '$') + (node.dataset.tex || '') + (display ? '$$' : '$')
        return node.textContent || ''
      }
      if (node.classList.contains('katex') || node.classList.contains('katex-display')) return ''
    }
    let out = ''
    for (const child of node.childNodes) out += sourceText(child)
    return out
  }

  // Split a text node into plain text and math segments. Rules follow common
  // Markdown/LaTeX usage: an inline $ must hug its content and may not end
  // immediately before a digit, so prices such as "$5, $6" stay prose.
  function splitMath(text) {
    const parts = []
    let plain = 0
    let i = 0
    const addPlain = (from, to) => {
      if (to > from) parts.push({ text: text.slice(from, to).replace(/\\\$/g, '$') })
    }
    while (i < text.length) {
      let display = false
      let contentStart = -1
      let close = ''
      const backslashes = (pos) => {
        let n = 0
        while (pos - n - 1 >= 0 && text[pos - n - 1] === '\\') n++
        return n
      }
      if (text.startsWith('$$', i) && backslashes(i) % 2 === 0) {
        display = true
        contentStart = i + 2
        close = '$$'
      } else if (text[i] === '$' && backslashes(i) % 2 === 0) {
        const next = text[i + 1] || ''
        if (next && !/\s/.test(next) && next !== '$') {
          contentStart = i + 1
          close = '$'
        }
      } else if (text[i] === '\\' && backslashes(i) % 2 === 0 && text[i + 1] === '(') {
        contentStart = i + 2
        close = '\\)'
      } else if (text[i] === '\\' && backslashes(i) % 2 === 0 && text[i + 1] === '[') {
        display = true
        contentStart = i + 2
        close = '\\]'
      }
      if (contentStart < 0) {
        i++
        continue
      }
      let end = -1
      for (let j = contentStart; j < text.length; j++) {
        if (close === '$$') {
          if (text.startsWith('$$', j) && backslashes(j) % 2 === 0) {
            end = j
            break
          }
        } else if (close === '$') {
          if (text[j] === '$' && backslashes(j) % 2 === 0) {
            const prev = text[j - 1] || ''
            const next = text[j + 1] || ''
            if (j > contentStart && !/\s/.test(prev) && !/\d/.test(next)) {
              end = j
              break
            }
          }
        } else {
          const endAt = close === '\\)' ? ')' : ']'
          if (text[j] === '\\' && text[j + 1] === endAt && backslashes(j) % 2 === 0) {
            end = j
            break
          }
          if (text[j] === '\\') {
            j++
            continue
          }
        }
      }
      if (end < 0) {
        i++
        continue
      }
      const tex = text.slice(contentStart, end).trim()
      if (!tex) {
        i = end + close.length
        continue
      }
      addPlain(plain, i)
      parts.push({ tex, display })
      i = end + close.length
      plain = i
    }
    addPlain(plain, text.length)
    return parts
  }

  function mathNode(tex, display) {
    const holder = document.createElement('span')
    holder.className = display ? 'math-display' : 'math-inline'
    holder.dataset.tex = tex
    if (!katexReady()) {
      holder.textContent = (display ? '$$' : '$') + tex + (display ? '$$' : '$')
      return holder
    }
    try {
      holder.innerHTML = window.katex.renderToString(tex, {
        displayMode: display,
        throwOnError: false,
        strict: 'ignore',
        trust: false,
        output: 'htmlAndMathml',
        errorColor: '#9d3c2d',
      })
      if (holder.querySelector('.katex-error')) {
        errors.push({
          tex,
          display,
          message: holder.querySelector('.katex-error')?.getAttribute('title') || '',
        })
        holder.dataset.texError = '1'
      }
      if (!display) pendingFit.push(holder)
    } catch (error) {
      errors.push({ tex, display, message: String(error?.message || error) })
      holder.dataset.texError = '1'
      holder.className += ' math-error'
      holder.textContent = (display ? '$$' : '$') + tex + (display ? '$$' : '$')
    }
    return holder
  }

  // Expose only safe boundaries in the visual layer. KaTeX already divides
  // arithmetic into bases. mhchem instead groups a whole equation into one
  // base, so keep each ion, including its subscripts and charge, together.
  function wrapEquation(holder) {
    if (!holder.closest('.quest-tutor, .class-layout, .class-example, .class-try')) return false
    const html = holder.querySelector('.katex-html')
    if (!html) return false
    if (html.children.length === 1 && holder.dataset.tex.startsWith('\\ce{')) {
      const base = html.firstElementChild
      const body = base.lastElementChild
      if (!body?.matches('.mord') || base.children.length !== 2) return false
      const children = Array.from(body.children)
      const breaks = children.filter(
        (el) => el.classList.contains('x-arrow') || (el.classList.contains('mbin') && el.textContent === '+')
      )
      if (!breaks.length) return false
      const strut = base.firstElementChild
      let line = body
      for (const token of children) {
        if (breaks.includes(token)) {
          const part = base.cloneNode(false)
          line = body.cloneNode(false)
          part.append(strut.cloneNode(true), line)
          html.append(part)
        }
        if (line !== body) line.append(token)
      }
    }
    if (html.children.length < 2) return false
    holder.classList.add('math-wrap')
    return true
  }

  // Use normal-sized wrapped lines before resorting to shrink-to-fit or
  // horizontal scrolling for an indivisible expression.
  function fitHolders(holders, reset = false) {
    const marks = []
    const scales = []
    const wrapped = []
    if (reset) {
      for (const holder of holders) {
        if (!holder.classList.contains('math-inline')) continue
        holder.classList.remove('math-scroll', 'math-wrap')
        holder.style.fontSize = ''
      }
    }
    for (const holder of holders) {
      if (!holder.isConnected) continue
      if (!holder.classList.contains('math-inline')) continue
      let block = holder.parentElement
      while (block && block !== document.body && getComputedStyle(block).display === 'inline')
        block = block.parentElement
      if (!block || block === document.body)
        block = holder.closest('p, li, div, button, h1, h2, h3, h4, dt, dd, td, th, label')
      if (!block) continue
      const style = getComputedStyle(block)
      const available =
        block.clientWidth - (parseFloat(style.paddingLeft) || 0) - (parseFloat(style.paddingRight) || 0)
      if (available <= 0) continue
      const width = holder.getBoundingClientRect().width
      if (width <= available + 1) continue
      const ratio = (available - 2) / width
      if (ratio < 0.91 && wrapEquation(holder)) wrapped.push([holder, available])
      else if (ratio >= 0.72) scales.push([holder, ratio, available])
      else marks.push(holder)
    }
    for (const [holder, available] of wrapped) {
      const width = holder.getBoundingClientRect().width
      if (width <= available + 1) continue
      const ratio = (available - 2) / width
      if (ratio >= 0.72) scales.push([holder, ratio, available])
      else marks.push(holder)
    }
    for (const [holder, ratio] of scales) holder.style.fontSize = (ratio * 0.99).toFixed(3) + 'em'
    // Some CJK fallback glyphs have fixed minimum sizes. A proportional
    // font-size change alone cannot guarantee a fit on narrow screens.
    // Measure only the scaled formulas, in a separate read pass.
    for (const [holder, , available] of scales) {
      if (Math.max(holder.scrollWidth, holder.getBoundingClientRect().width) > available + 1)
        marks.push(holder)
    }
    for (const holder of marks) {
      holder.classList.remove('math-wrap')
      holder.classList.add('math-scroll')
    }
  }

  function flushFit() {
    if (!pendingFit.length) return
    const holders = pendingFit.splice(0)
    fitHolders(holders)
  }

  function scheduleFitAll() {
    if (fitTimer) return
    fitTimer = setTimeout(() => {
      fitTimer = 0
      fitHolders(Array.from(document.querySelectorAll('.math-inline')), true)
    }, 80)
  }

  function fitAll() {
    fitHolders(Array.from(document.querySelectorAll('.math-inline')), true)
  }

  function processTextNode(node) {
    if (!katexReady() || !node || node.nodeType !== 3 || !node.nodeValue || ignored(node)) return false
    const text = node.nodeValue
    if (!text.includes('$') && !text.includes('\\(') && !text.includes('\\[')) return false
    const parts = splitMath(text)
    if (!parts.some((p) => p.tex !== undefined)) {
      if (text.includes('\\$')) node.nodeValue = text.replace(/\\\$/g, '$')
      return false
    }
    const frag = document.createDocumentFragment()
    let changed = false
    for (const part of parts) {
      if (part.tex !== undefined) {
        frag.appendChild(mathNode(part.tex, part.display))
        changed = true
      } else if (part.text) frag.appendChild(document.createTextNode(part.text))
    }
    if (changed && node.parentNode) node.parentNode.replaceChild(frag, node)
    return changed
  }

  function walk(root) {
    if (!root) return 0
    if (root.nodeType === 3) return processTextNode(root) ? 1 : 0
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return 0
    if (root.nodeType === 1 && ignored(root)) return 0
    const scope = root.nodeType === 9 ? root.body || root.documentElement : root
    if (!scope) return 0
    const doc = scope.ownerDocument || document
    const walker = doc.createTreeWalker(scope, 4)
    const nodes = []
    for (let n = walker.nextNode(); n; n = walker.nextNode()) nodes.push(n)
    let count = 0
    for (const node of nodes) if (processTextNode(node)) count++
    return count
  }

  function observe() {
    if (observer || !observerRoot || !window.MutationObserver) return
    observer = new MutationObserver((records) => {
      if (scheduled) return
      scheduled = true
      // Reconnect after typesetting so KaTeX's own nodes do not re-trigger the observer.
      observer.disconnect()
      observer = null
      try {
        for (const record of records) {
          if (record.type === 'childList') {
            // A redraw may replace an entire card in this very same tick.
            // Only the final, connected nodes need layout and typesetting.
            for (const added of record.addedNodes) if (added.isConnected) walk(added)
          } else if (record.type === 'characterData' && record.target.isConnected)
            processTextNode(record.target)
        }
      } finally {
        scheduled = false
        flushFit()
        observe()
      }
    })
    observer.observe(observerRoot, { childList: true, subtree: true, characterData: true })
  }

  function typeset(root) {
    const count = walk(root || document.body)
    flushFit()
    return count
  }

  function start() {
    if (observerRoot) return
    observerRoot = document.body || document.documentElement
    typeset(observerRoot)
    observe()
    if (window.MutationObserver) {
      // `hidden` is an attribute, not a child-list edit: reveal paths such as
      // the archived-question method card must be re-fit before the next paint.
      visibilityObserver = new MutationObserver(fitAll)
      visibilityObserver.observe(observerRoot, {
        attributes: true,
        attributeFilter: ['hidden'],
        subtree: true,
      })
    }
    window.addEventListener('resize', scheduleFitAll, { passive: true })
    window.addEventListener('load', scheduleFitAll, { once: true })
    document.addEventListener('toggle', scheduleFitAll, true)
    // KaTeX web fonts change glyph widths after the first layout; re-fit once
    // they arrive (and whenever a new font face finishes loading).
    document.fonts?.ready?.then(scheduleFitAll)
    document.fonts?.addEventListener?.('loadingdone', scheduleFitAll)
  }

  window.plainMath = plainMath
  window.texToPlain = texToPlain
  window.typesetMath = typeset
  window.islandMath = {
    typeset,
    fit: fitAll,
    plain: plainMath,
    source: sourceText,
    errors,
    splitMath,
    get active() {
      return Boolean(observer)
    },
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true })
  else start()
})()
