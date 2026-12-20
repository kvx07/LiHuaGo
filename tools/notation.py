"""Check number grading, symbol entry, drafts and keyboard/touch operation.

    python3 tools/notation.py

All requests stay in the local development tree. To check a release build,
set LIHUAGO_RELEASE=1 before running.
"""
import os

from playwright.sync_api import sync_playwright

from exercise_all import BASE, local

CHECK_NUMBERS = r"""() => {
  const check=(test,msg)=>{if(!test) throw Error(msg)}
  const all=Object.values(questions).filter(q=>q.type==='number')
  for(const q of all) {
    check(grade(q,String(q.ans)) && grade(q,q.ans+q.unit),q.key+' '+q.ans+q.unit)
    if(q.unit)check(Number.isNaN(parseNumber(String(q.ans)+q.unit)),q.key+' accepted an unrequested unit')
  }
  const positives=[
    ['3/4','',.75],['3⁄4','',.75],['－３．２','',-3.2],['-2.5×10^-2','',-.025],
    ['3×10⁻⁵','',.00003],['10^3','',1000],['−2/ 3','',-2/3],['1e2','',100],
    ['⅓','',1/3],['−½','',-.5],['3⋅10⁻³','',.003],['1㎝','m',.01],['1kΩ','Ω',1000],
    ['√4','',2],['sqrt(9)','',3],['√(1/4)','',.5],['√2/2','',Math.SQRT1_2],
    ['−2√3/3','',-2*Math.sqrt(3)/3],['2 × √(3/4)','',Math.sqrt(3)],['1/√2','',Math.SQRT1_2],
    ['1/(2√3)','',1/(2*Math.sqrt(3))],['π/2','',Math.PI/2],['2π','',2*Math.PI],
    ['(-3)^2','',9],['-3²','',-9],['2⁻³','',.125],['(1/2)³','',.125],['2/3×10^(-2)','',2/300],
    ['400 cm','m',4],['1.2mm','m',.0012],['4.5 μm','nm',4500],['1.5 min','s',90],
    ['2µs','ns',2000],['36 km/h','m/s',10],['0.5 m·s⁻²','m/s²',.5],['1 m/s^2','m/s²',1],
    ['3.0E3N','kN',3],['2 MJ','kJ',2000],['200 J','kJ',.2],['3.6MJ','kW·h',1],
    ['36 N·s','kN·s',.036],['36 Ns','kN·s',.036],['3 kN s','N·s',3000],['2kWh','J',7.2e6],
    ['1.5mol','mmol',1500],['1.5 mmol·L⁻¹','mol/L',.0015],['1000 cm³','L',1],['250 mL','cm³',250],
    ['500μmol/L','mmol/L',.5],['60mol/(L·min)','mol/(L·s)',1],['1g/cm³','kg/m³',1000],
    ['4.5kJ·mol⁻¹','J/mol',4500],['0.1 MPa','kPa',100],['2.50mA','A',.0025],['50％','%',50],
    ['2 V/m','N/C',2],['1 MΩ','kΩ',1000],['1mΩ','Ω',.001],['1 MeV','eV',1e6],['1meV','eV',.001],
    ['10⁻²¹ J','×10⁻²¹ J',1],['3.5×10^-5 mL','×10⁻⁵ mL',3.5],['1.6e-22g','×10⁻²² g',1.6],
    ['3.5','×10⁻⁵ mL',3.5],['1.6e-25kg','×10⁻²² g',1.6],['1/2 mol','mol',.5],
    ['1.5mAh','C',5.4],['2kg·m·s⁻²','N',2],['2kg·m·s⁻¹','N·s',2],['50ml','L',.05],
  ]
  for(const [str,unit,n] of positives){
    const v=parseNumber(str,unit)
    check(Number.isFinite(v)&&Math.abs(v-n)<=Math.abs(n)*1e-12,str+' as '+unit+' got '+v)
  }
  const invalid=[
    '', ' ', '-', '++1', '3/0', '0/0', '2e309', '1e-511', '2/3/4', '√()', '√(-4)', '√', 'sqrt4',
    '1/2√3','NaN', '5+6', '3×10', '10^999','0^0','2^-','(2/3','(1)2','1 2','0x10','1e2×10^3',
    '1e-309^2','10^-300/10^300','2₃','2³4','1;alert(1)','Math.sqrt(4)','1/2/3','<b>1</b>','1½',
    '('.repeat(35)+'3'+')'.repeat(35),'9'.repeat(97),'1 m','50%','5 A',
  ]
  for(const str of invalid)check(Number.isNaN(parseNumber(str)),str+' accepted')
  const wrong=[
    ['1.2%','m'],['1.2ml','m'],['1.2m m','m'],['1 K','℃'],['3m/s/s','m/s²'],['1 ms⁻¹','m/s'],
    ['3 mm²','m'],['1 cm','s'],['1.2 m/s','m'],['1 km/h','m/s²'],['1 m/s²','m/s'],
    ['5m#','m'],['3℃','K'],['3 M','mol/L'],['3 MOL','mol'],['3 kω','Ω'],['1 mkJ','kJ'],
    ['12 mm cm','m'],['1c m','m'],['6 mL L','mL'],['2₃J','kJ'],['2.5mg','mL'],['1e','eV'],
    ['3.4kN·s/kg','kN·s'],['1.2 Mpa','kPa'],['2 mM','mmol'],['2 M','m'],['10%',''],
  ]
  for(const [str,u] of wrong)check(Number.isNaN(parseNumber(str,u)),str+' accepted as '+u)
  const q={type:'number',unit:'m',ans:1.01,decimals:2}
  check(grade(q,'1.005')&&grade({...q,ans:-1.01},'-1.005')&&!grade(q,'1.0049'),'rounding')
  check(grade({type:'number',unit:'',ans:Math.SQRT2},'√2'),'root equivalence')
  check(!grade({type:'number',unit:'%',ans:40},'0.4'),'percent coefficient')
  return [all.length,positives.length,invalid.length+wrong.length]
}"""

CHECK_LAYOUT = r"""() => {
  const box=document.querySelector('.notation')
  if(!box || !box.getClientRects().length)throw Error('No active keypad on '+location.hash)
  const blame=[]
  const check=e=>{
    if(e.getClientRects().length && e.scrollWidth>e.clientWidth+1)
      blame.push([e.className,e.textContent.slice(0,24),e.clientWidth,e.scrollWidth])
  }
  check(document.documentElement)
  for(const e of [box,...box.querySelectorAll('*')])check(e)
  if(blame.length)throw Error(innerWidth+'px '+location.hash+' overflow '+JSON.stringify(blame))
}"""

CHECK_DRAWERS = r"""() => {
  const check = """ + CHECK_LAYOUT + r"""
  const box=document.querySelector('.notation')
  for(const button of box.querySelectorAll('.notation-nav [aria-controls]')){
    if(button.getAttribute('aria-expanded')!=='true')button.click()
    check()
    if(!box.querySelector('.notation-pages').hidden){
      for(const tab of box.querySelectorAll('.notation-pages button')){
        tab.click()
        check()
      }
    }
    button.click()
  }
}"""

CHECK_UNITS = r"""() => {
  const seen=new Set()
  const host=document.createElement('section')
  document.body.append(host)
  let pairs=0
  for(const q of Object.values(questions)) {
    if(q.type!=='number'||seen.has(q.unit))continue
    seen.add(q.unit)
    const slot=document.createElement('div')
    slot.className='value-slot'
    const input=document.createElement('input')
    input.id='answer'
    const suffix=document.createElement('span')
    suffix.className='answer-unit'
    slot.append(input,suffix)
    host.replaceChildren(slot)
    suffix.textContent=q.unit
    input.value=String(q.ans)
    input.focus()
    const nav=document.querySelector('.notation-nav')
    const units=[...nav.children].find(b=>b.textContent==='单位')
    if(!!units!==!!q.unit)throw Error(q.key+' unit filter')
    if(units){
      units.click()
      const buttons=document.querySelectorAll('.notation-keys button')
      for(const button of buttons){
        const u=button.textContent
        const ratio=parseNumber('1 '+u,q.unit)*parseNumber('1 '+q.unit,u)
        if(!Number.isFinite(ratio)||Math.abs(ratio-1)>1e-12)throw Error(q.unit+' vs '+u)
        pairs++
      }
      input.select()
      buttons[0].click()
      if(!grade(q,input.value))throw Error(q.key+' lost numerical selection '+input.value)
    }
  }
  host.remove()
  return [seen.size,pairs]
}"""

CHECK_TARGETS = r"""async () => {
  const root=document.createElement('section')
  document.body.append(root)
  const tests=['answer','questField','firstMove','sheetWork','working','jotField','recallWrite','retrievalWrite','epNote','epFormula','lab']
  for(const id of tests){
    const wrap=document.createElement('label')
    if(id==='lab')wrap.className='ph-ask'
    const field=document.createElement(['epFormula','lab'].includes(id)?'input':'textarea')
    if(field.tagName==='INPUT')field.type='text'
    field.id=id
    root.append(wrap)
    wrap.append(field)
    field.focus()
    if(!root.querySelector('.notation')||wrap.querySelector('.notation'))throw Error(id+' target')
    if(id==='lab'&&root.querySelector('.notation-nav').textContent.includes('单位'))throw Error('lab units')
    if(id==='epFormula'&&root.querySelector('.notation-nav').textContent.includes('公式'))throw Error('molecule')
    field.readOnly=true
    await Promise.resolve()
    if(root.querySelector('.notation'))throw Error('Locked keypad '+id)
    field.blur()
    field.readOnly=false
    field.focus()
    field.disabled=true
    await Promise.resolve()
    if(root.querySelector('.notation'))throw Error('Disabled keypad '+id)
    wrap.remove()
  }
  for(const id of ['captain','search','caseQuery','pairSearch','bookSearch','settings','unrelated']){
    const field=document.createElement('input')
    root.append(field)
    field.id=id
    field.focus()
    if(document.querySelector('.notation'))throw Error('Unexpected keypad '+id)
    field.remove()
  }
  root.remove()
}"""


def run(browser):
    page = browser.new_page(viewport={'width': 320, 'height': 750}, reduced_motion='reduce',
                            is_mobile=True, has_touch=True)
    page.set_default_navigation_timeout(90000)
    page.set_default_timeout(7000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('response', lambda r: errors.append(r.url) if r.status >= 400 else None)
    page.route('**/*', lambda r: local(r) if r.request.url.startswith(BASE) else r.abort())
    page.goto(BASE + '#/quest/P04-3/6/2')
    js = page.evaluate
    print('PASS bank, accepted, rejected', js(CHECK_NUMBERS), flush=True)

    def go(path):
        js('path=>jump(path)', path)

    def press(area, name):
        page.locator('.notation-' + area).get_by_text(name, exact=True).tap()
        js(CHECK_LAYOUT)

    def nav(name):
        press('nav', name)

    def tab(name):
        press('pages', name)

    def key(name):
        press('keys', name)

    def select(field, start, end):
        page.locator(field).evaluate('(el,[a,b])=>el.setSelectionRange(a,b)', [start, end])

    def value(field, expected):
        assert page.input_value(field) == expected, (field, expected, page.input_value(field))
        assert js("document.activeElement.id") == field[1:], js("document.activeElement.outerHTML.slice(0,200)")

    q = '#questField'
    page.fill(q, '16')
    js("""() => {window.events=0; $('questField').addEventListener('input',()=>window.events++)}""")
    select(q, 0, 2)
    nav('√')
    value(q, '√(16)')
    assert js("events===1 && flowRow().value==='√(16)' && $('questField').selectionStart===5")
    nav('单位')
    key('cm')
    value(q, '√(16) cm')
    key('m')
    value(q, '√(16) m')
    press('footer', '撤销')
    value(q, '√(16) cm')
    assert js('events===4')
    page.keyboard.press('Escape')
    assert page.locator('.notation-panel').is_hidden()
    page.fill(q, '4kg')
    page.tap('[data-quest="answer"]')
    assert js("!flowRow().result&&!db.history.length&&$('questError').textContent.length")
    page.fill(q, '400')
    nav('单位')
    key('cm')
    value(q, '400 cm')
    assert js("$('questField').selectionStart===3")
    assert '4 m' in page.inner_text('.notation-status')
    page.reload()
    assert js("flowRow().value==='400 cm'")
    page.focus(q)
    page.keyboard.press('Enter')
    assert js("flowRow().result==='correct'&&won(questions['P04-3_1'])&&db.history.length===1")
    assert not page.locator('.notation').count()
    print('PASS quest, touch, units, one input event, undo, native Enter and reload', flush=True)

    js("start([questions['P05-2_1']],'one')")
    ans = js('currentQ().ans')
    a = '#answer'
    page.fill(a, '1')
    page.tap('[data-act="numkey:fraction"]')
    value(a, '1/')
    page.fill(a, '1 m m')
    page.click('[data-act="submit"]')
    assert js("!currentRun().results[currentQ().key]&&$('answer').getAttribute('aria-invalid')==='true'")
    page.fill(a, str(round(100 * ans)))
    nav('单位')
    key('cm')
    response = str(round(100 * ans)) + ' cm'
    value(a, response)
    page.tap('[data-act="numkey:sign"]')
    value(a, '-' + response)
    page.tap('[data-act="numkey:sign"]')
    value(a, response)
    assert '读作 ' in page.inner_text('#numberHelp')
    page.click('[data-act="submit"]')
    assert js("v=>currentRun().results[currentQ().key].ok&&currentRun().results[currentQ().key].response===v", response)
    print('PASS standard practice submit, incompatible unit rejection, existing math keys and response', flush=True)

    go('item/C/C2024-浙江（6月）-9')
    f = '#firstMove'
    page.fill(f, '2H2')
    select(f, 2, 3)
    nav('上下标')
    key('转换选区')
    value(f, '2H₂')
    nav('化学')
    tab('箭头')
    key('+')
    tab('元素')
    key('O')
    nav('上下标')
    key('₂')
    nav('化学')
    tab('箭头')
    key('→')
    tab('条件')
    key('点燃')
    tab('系数')
    key('2')
    tab('元素')
    key('H')
    nav('上下标')
    key('₂')
    nav('化学')
    key('O')
    equation = '2H₂+O₂—(点燃)→2H₂O'
    value(f, equation)
    page.reload()
    assert page.input_value(f) == equation
    page.fill(f, 'A' * 720)
    nav('化学')
    key('Fe')
    value(f, 'A' * 720)
    assert '字数' in page.inner_text('.notation-status')
    page.fill(f, 'Fe')
    nav('上下标')
    tab('电荷')
    js("$('firstMove').dispatchEvent(new CompositionEvent('compositionstart',{bubbles:true}))")
    key('³⁺')
    value(f, 'Fe')
    js("$('firstMove').dispatchEvent(new CompositionEvent('compositionend',{bubbles:true}))")
    key('³⁺')
    value(f, 'Fe³⁺')
    page.locator('.journal-button:visible').first.click()
    page.fill('#jotField', 'Cu')
    nav('上下标')
    tab('电荷')
    key('²⁺')
    page.keyboard.press('Escape')
    assert js("$('modal').open && $('jotField').value==='Cu²⁺'")
    page.keyboard.press('Control+Enter')
    assert js("!$('modal').open && db.journal['C2024-浙江（6月）-9'].text==='Cu²⁺'")
    print('PASS paper draft, balanced chemical equation, conditions, ion charges, IME, length and journal', flush=True)

    go('lesson/P04-3/worked')
    page.click('.attempt-steps summary')
    page.fill('#working', 'α9β')
    select('#working', 1, 2)
    nav('公式')
    key('√')
    value('#working', 'α√(9)β')
    assert js("$('working').selectionStart===5")
    page.reload()
    assert page.input_value('#working') == 'α√(9)β'
    go('course')
    page.fill('#search', '平抛')
    assert not page.locator('.notation').count()
    go('home')
    js(CHECK_TARGETS)
    assert not errors, errors
    page.close()
    print('PASS lesson, caret, saved work, all designated targets and excluded fields', flush=True)


def desktop(browser):
    p = browser.new_page(viewport={'width': 1280, 'height': 860}, reduced_motion='reduce')
    p.set_default_navigation_timeout(90000)
    p.set_default_timeout(7000)
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.route('**/*', lambda r: local(r) if r.request.url.startswith(BASE) else r.abort())
    p.goto(BASE + '#/quest/P04-3/6/2')
    js = p.evaluate
    key = p.keyboard.press
    p.fill('#questField', '16')
    key('Control+a')
    key('Tab')
    assert js("document.activeElement.textContent==='√'")
    key('Enter')
    assert js("document.activeElement===$('questField')&&flowRow().value==='√(16)'&&!flowRow().result")
    for _ in range(4):
        key('Tab')
    key('Enter')
    assert p.locator('.notation-panel').is_visible()
    key('Escape')
    assert p.locator('.notation-panel').is_hidden()
    assert js("document.activeElement===$('questField')")
    p.fill('#questField', '8')
    p.locator('.notation-nav').get_by_text('a/b', exact=True).click()
    key('2')
    assert js("flowRow().value==='8/2'&&!flowRow().result")
    p.fill('#questField', '2')
    p.locator('.notation-nav').get_by_text('xⁿ', exact=True).click()
    key('2')
    assert js("flowRow().value==='2^2'&&!flowRow().result")
    key('Enter')
    assert js("flowRow().result==='correct'&&db.history.length===1")
    js("jump('item/C/C2024-浙江（6月）-9')")
    p.fill('#firstMove', 'H₂O')
    for width in (320, 375, 430, 768, 1280):
        p.set_viewport_size({'width': width, 'height': 810})
        p.emulate_media(color_scheme='dark' if width in (375, 768) else 'light')
        js(CHECK_DRAWERS)
        assert p.input_value('#firstMove') == 'H₂O'
    js("jump('home')")
    print('PASS reporting units, reversible conversions', js(CHECK_UNITS), flush=True)
    assert not errors, errors
    p.close()
    print('PASS keyboard-only submission, touch-sized controls, five widths and both color schemes', flush=True)


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM', '/usr/bin/chromium'))
        try:
            run(browser)
            desktop(browser)
        finally:
            browser.close()
