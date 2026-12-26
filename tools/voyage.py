"""Exercise the public game and drawing tools in an isolated Chromium profile."""
import os
import sys
from playwright.sync_api import sync_playwright
from exercise_all import BASE, local

CHECK_DATA = """() => {
  const check = (x,msg) => { if(!x)throw Error(msg) }
  for(const sub of ['P','C']){
    const stops=mainChapters(sub)
    const scopes=['first','comp','main',...stops.map(c=>c.code)]
    for(const scope of scopes){
      const sample=diagnosticQuestions(sub,scope)
      const pool=rangeSkills(sub,scope)
      check(new Set(sample).size===6&&sample.every(q=>pool.includes(q.s)&&q.type!=='written'),scope+' invalid diagnostic')
      check(new Set(sample.map(q=>q.s)).size===Math.min(pool.length,6),scope+' sampled too few topics')
      if(chapters[scope])check(sample.some(q=>q.s.code===scope),scope+' skipped selected chapter')
      db.reports.push({mode:'diagnostic',sub,keys:sample.map(q=>q.key)})
      const again=diagnosticQuestions(sub,scope)
      check(again.length===6&&again.every(q=>pool.includes(q.s)),scope+' repeat')
      if(pool.length>5)check(again.some(q=>!sample.includes(q)),scope+' reused all six')
      db.reports.pop()
    }
  }
  const icons=Object.keys(chapters).map(k=>pixelArt(k).split('>')[1])
  check(new Set(icons).size===59,'duplicate pixel icon')
  const number=Object.values(questions).filter(q=>q.type==='number')
  check(number.length===392&&number.every(q=>typeof q.unit==='string'&&grade(q,String(q.ans)+q.unit)), 'units')
  for(const [str,n] of [['3/4',.75],['3⁄4',.75],['－３．２',-3.2],['-2.5×10^-2',-.025],['3×10⁻⁵',.00003],['10^3',1000],['−2/ 3',-2/3],['1e2',100]]){
    check(Math.abs(parseNumber(str)-n)<1e-12,str)
  }
  check(parseNumber('√4')===2&&Math.abs(parseNumber('1.2mm','m')-.0012)<1e-12,'roots and lengths')
  check(Number.isNaN(parseNumber('1.2mm')),'no implicit unit')
  for(const str of ['','-','3/0','2e309','1e-511','2/3/4','√(-4)','NaN','5+6','3×10','1.2%','1.2ml','1.2m m','10^999','1 2','0x10'])
    check(Number.isNaN(parseNumber(str,'m')),str+' accepted')
  return true
}"""

CHECK_FIGURES = """ids => {
  const host=document.createElement('main')
  host.style.cssText='width:322px;position:absolute;top:0;left:0;background:white'
  document.body.append(host)
  host.innerHTML=ids.map(id=>'<div data-key="'+id+'">'+(questions[id]?diagram(questions[id]):teachingVisual(bySkill[id]))+'</div>').join('')
  const failures=[]
  for(const el of host.children){
    const k=el.dataset.key,svg=el.querySelector('svg')
    if(!svg||!svg.getAttribute('aria-label')||!svg.viewBox.baseVal.width){failures.push(k+' no diagram or accessible label');continue}
    if(/NaN|undefined|Infinity/.test(svg.outerHTML))failures.push(k+' invalid graphic')
    for(const el of svg.querySelectorAll('[fill],[stroke]')){
      for(const attr of ['fill','stroke']){
        const v=el.getAttribute(attr)
        if(v!==null&&v!=='none'&&!CSS.supports('color',v))failures.push(k+' '+attr+' '+v)
      }
    }
    const box=svg.getBoundingClientRect()
    const labels=Array.from(svg.querySelectorAll('text')).filter(n=>n.textContent.trim()).map(n=>[n.textContent,n.getBoundingClientRect()])
    for(let i=0;i<labels.length;i++){
      const [label,a]=labels[i]
      const loss=Math.max(box.left-a.left,a.right-box.right,box.top-a.top,a.bottom-box.bottom)
      if(loss>.6)failures.push(k+' cropped '+label)
      for(const [other,b] of labels.slice(0,i)){
        const dx=Math.min(a.right,b.right)-Math.max(a.left,b.left)
        const dy=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)
        if(dx>1&&dy>2.2&&dy/Math.min(a.height,b.height)>.26)
          failures.push(k+' labels overlap '+label+' '+other)
      }
    }
  }
  host.remove()
  return failures
}"""

CHECK_MAPS = """sub=>{
  db.subject=sub
  jump('course')
  document.querySelector('[data-act="catalogView:map"]').click()
  let checked=0
  for(let i=0;i<books[sub].length;i++){
    handlers.book(i)
    const labels=Array.from(document.querySelectorAll('#bookMap .dock-label'))
    const chaptersInBook=Object.values(chapters).filter(c=>c.i===i&&c.sub===sub)
    if(labels.length!==chaptersInBook.length)throw Error('chapter count')
    for(const [index,l] of labels.entries()){
      const frame=document.getElementById("bookMap").getBoundingClientRect()
      const a=l.getBoundingClientRect()
      if(a.top<frame.top||a.left<frame.left||a.right>frame.right||a.bottom>frame.bottom)
        throw Error(l.textContent+' clipped at '+innerWidth)
      l.click()
      if(document.querySelector('.chapter-panel').dataset.chapter!==chaptersInBook[index].code)
        throw Error('station mismatch')
      checked++
    }
  }
  return checked
}"""


def run(browser, url):
    pg=browser.new_page(viewport={"width":1280,"height":868}, reduced_motion="reduce")
    pg.set_default_timeout(9000)
    issues=[]
    pg.on('pageerror', lambda e:issues.append(str(e)))
    pg.on('response', lambda r: issues.append(r.url) if r.status>=400 else None)
    if url==BASE:
        pg.route(BASE+'**',local)
    pg.goto(url,timeout=65000)
    js=pg.evaluate
    def act(k):
        pg.locator('[data-act="'+k+'"]:visible').first.click()
    assert not issues,issues
    assert js(CHECK_DATA)
    assert pg.locator('.hero [data-act=diag]').is_visible()
    canvas="document.getElementById('coast').toDataURL()"
    initial=js(canvas)
    pg.wait_for_timeout(270)
    assert initial==js(canvas)
    act('motion')
    pg.wait_for_function('value=>'+canvas+'!==value',arg=initial)
    act('motion')
    still=js(canvas)
    pg.wait_for_timeout(270)
    assert still==js(canvas)
    pg.locator('.dock').nth(1).click()
    assert js("document.querySelector('#mapDetail h3').innerText===routePreview()[1].name")
    pg.keyboard.press('ArrowRight')
    assert js("document.querySelector('#mapDetail h3').innerText===routePreview()[2].name")
    act('diag')
    act('diagSub:C')
    pg.select_option('#diagScope','C02')
    act('diagnose')
    assert js("ss()==='C'&&currentRun().scope==='C02'&&!document.querySelector('[data-act=help]')")
    for i in range(6):
        act('skip')
        act('next' if i<5 else 'finish')
    assert pg.locator('.placement').is_visible()
    js("jump('home')")
    assert js("recommended().every(s=>s.code<='C02') && db.focus.C.includes(recommended()[0].id)")
    pg.reload()
    assert js("db.scope.C==='C02' && !db.scope.P")
    act('sub:P')
    js("start(bySkill['P05-2'].qs,'lesson',bySkill['P05-2'].name)")
    pg.keyboard.press('Shift+A')
    assert pg.locator('.choice').first.evaluate("el=>el.classList.contains('excluded')")
    pg.keyboard.press('b')
    assert pg.locator('.option').nth(1).get_attribute('aria-pressed')=='true'
    act('inspect')
    pg.click('[data-tool="ink2"]')
    box=pg.locator('#paperSheet').bounding_box()
    pg.mouse.move(box['x']+90,box['y']+75)
    pg.mouse.down()
    pg.mouse.move(box['x']+211,box['y']+155,steps=7)
    pg.mouse.up()
    assert js("currentRun().scratch[currentQ().key].figure[0][1].length>4")
    pg.click('[data-tool=undo]')
    assert js("!currentRun().scratch[currentQ().key].figure.length")
    pg.click('[data-tool=redo]')
    pg.click('[data-tool=grid]')
    pg.click('#paperSheet',position={'x':38,'y':33})
    pg.click('[data-tool=in]')
    assert pg.inner_text('#zoomText')=='150%'
    act('close')
    act('leave')
    pg.reload()
    act('resume')
    assert js("validAnswerTools(currentRun())&&currentRun().scratch[currentQ().key].grid.length===1")
    assert pg.locator('.choice.excluded').count()==1
    assert pg.locator('.option.selected').count()==1
    act('scratch')
    pg.click('[data-tool=figure]')
    assert pg.locator('#paperSheet>svg:last-child path').count()==1
    act('close')
    act('item:1')
    pg.fill('#answer','24')
    act('numkey:fraction')
    pg.keyboard.type('2')
    pg.keyboard.press('Enter')
    assert js("won(currentQ())")
    act('item:2')
    pg.fill('#answer','3')
    act('numkey:power')
    act('numkey:sign')
    pg.keyboard.type('0')
    assert pg.input_value('#answer')=='3×10^-0',pg.input_value('#answer')
    act('submit')
    assert js("won(currentQ())")
    act('leave')
    print('PASS motion, placement, maps, units, shortcuts, drawing, persistence and resume.',flush=True)
    for w in [320,375,390,460,603,731,850,851,930,1160,1440]:
        pg.set_viewport_size({'width':w,'height':865})
        assert sum(js(CHECK_MAPS,sub) for sub in ['P','C'])==59
    print('PASS 59 chapter islands at 11 widths.',flush=True)
    keys=js("[...Object.keys(questions),...Object.keys(notes)]")
    failures=[]
    for i in range(0,len(keys),60):
        failures+=js(CHECK_FIGURES,keys[i:i+60])
    assert not failures,failures[:25]
    assert not issues,issues[:10]
    print('PASS',len(keys),'question and lesson graphics at 322 px, SVG labels and bounds.')
    pg.close()


if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'))
        try:
            run(browser,sys.argv[1] if len(sys.argv)>1 else BASE)
        finally:
            browser.close()
