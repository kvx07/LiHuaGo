"""Exercise lesson/quest/paper hand-offs and legacy runners against local assets.

Run with python3 tools/learning_flow.py. Set LIHUAGO_RELEASE=1 for the
generated GitHub Pages bundle. No real user data or remote requests.
"""
from datetime import datetime, timedelta, timezone
import os
from playwright.sync_api import sync_playwright
from exercise_all import BASE, local

DAY = datetime(2026, 10, 1, 7, tzinfo=timezone.utc)


def run(browser):
    p = browser.new_page(viewport={'width': 390, 'height': 844}, reduced_motion='reduce')
    errors = []
    p.on('pageerror', lambda exc: errors.append(str(exc)))
    p.on('response', lambda r: errors.append(r.url) if r.status >= 400 else None)
    p.route('**/*', lambda r: local(r) if r.request.url.startswith(BASE) else r.abort())
    p.clock.set_fixed_time(DAY)
    p.set_default_timeout(6500)
    p.set_default_navigation_timeout(70000)
    p.goto(BASE)
    js = p.evaluate
    click = p.click
    def act(key):
        click('[data-act="' + key + '"]:visible')
    def respond(key):
        click('[data-quest="' + key + '"]:visible')
    def go(path):
        js('path=>jump(path)', path)
    def question():
        return js("[...args, flowRow().order, flowRow().value, flowRow().hints]")
    def correct():
        respond('pick' + str(js("flowRow().order.indexOf(0)")))
        respond('answer')
    def no_errors():
        assert not errors, errors[:5]
        assert js("validVoyages(db) && !islandMath.errors.length")
    def width(w):
        p.set_viewport_size({'width': w, 'height': 844})
        assert js("document.documentElement.scrollWidth<=innerWidth+1"), (p.url, w)
    click('.hero .primary')
    assert js("route==='lesson' && args[0]==='P01-1' && !db.history.length")
    assert p.locator('#insight .class-term h3').first.inner_text()=='参考系'
    assert p.locator('#worked .class-steps li').count()==3
    assert p.locator('#tryIt .class-choice').count()==2
    click('.reading-nav [data-act^="checkStart:"]')
    assert js("route==='quest' && args[1]==='6' && !db.history.length")
    go('quest/P01-2/1')
    assert js("route==='quest' && args[1]==='1' && !db.history.length")
    click('.challenge-shortcut button')
    assert js("route==='quest' && args[1]==='6' && !db.history.length")
    go('course')
    # Search the classroom copy and use the same common name in the handbook.
    p.fill('#search','原来的背包去泉州')
    assert not p.locator('#bookHeader [data-act^="go:handbook"]').count()
    p.fill('#search','平抛运动')
    click('#bookHeader [data-act^="go:handbook"]')
    assert js("route==='handbook' && guideResults(guideBrowse).list.some(l=>l.s.id==='P05-2')")
    go('course')
    for term, topic in [('人教版物理必修一 传送带模型', 'P04-3'), ('必修2 平抛运动','P05-2'),
                        ('相对座位', 'P01-1'),
                        ('带电粒子在磁场中的运动','P18-2'), ('电偏转','P10-3')]:
        p.fill('#search', term)
        assert p.locator('#units [data-act="learn:' + topic + '"]').first.is_visible(), term
    go('course/P04')
    act('learn:P04-3')
    p.keyboard.press('Shift+A')
    assert js("flowRow().excluded.length===1")
    p.keyboard.press('b')
    act('scratch')
    box = p.locator('#paperSheet').bounding_box()
    p.mouse.move(box['x'] + 35, box['y'] + 45)
    p.mouse.down()
    p.mouse.move(box['x'] + 75, box['y'] + 82, steps=8)
    p.mouse.up()
    act('close')
    assert js("flowRow().pad.grid[0][1].length>2")
    respond('hint')
    initial = question()
    click('.quest-heading [aria-label="知识讲解"]')
    assert js("route==='lesson' && lessonPath(bySkill[args[0]]).label==='返回本题'")
    click('.class-after > summary')
    click('.guide-at-lesson summary')
    p.locator('.guide-at-lesson button').first.click()
    assert js("route==='handbook'")
    p.reload()
    click('.study-return button')
    assert question() == initial
    assert js("flowRow().pad.grid.length && flowRow().reference && flowRow().excluded.length===1")
    correct()
    assert js("stat(questions['P04-3_0']).help && !won(questions['P04-3_0']) && db.history.length===1")
    p.reload()
    assert js("db.history.length===1")
    respond('retry')
    assert js("!flowRow().pad && !flowRow().help && !flowRow().excluded")
    correct()
    assert js("won(questions['P04-3_0']) && db.history.length===2")
    assert p.locator('.quest-response button:visible').count()==1
    click('.quest-tutor .kit-entry')
    assert p.locator('#modal [data-journal="P04-3_0"]').is_visible()
    click('#modal [data-act="retry:P04-3_0"]')
    assert js("route==='quest' && args[2]==='1' && !flowRow().result && !flowRow().help")
    assert js("won(questions['P04-3_0']) && db.history.length===2")
    no_errors()
    print('PASS first action, placement shortcut, search, scratch, exclusions and nested reading',flush=True)
    go('quest/P04-3/6/2')
    p.fill('#questField','8')
    respond('answer')
    assert '传送带' in p.inner_text('.quest-feedback')
    respond('adjust')
    p.fill('#questField','8/2')
    assert not p.locator('.quest-revisit button').first.is_visible()
    click('.quest-revisit summary')
    click('.quest-revisit button')
    click('.quest-heading [aria-label="知识讲解"]')
    p.reload()
    click('.reading-nav .launch')
    assert p.input_value('#questField') == '8/2'
    respond('answer')
    assert js("flowRow().help && !won(questions['P04-3_1'])")
    respond('retry')
    p.fill('#questField','4')
    respond('answer')
    assert js("stat(questions['P04-3_1']).corrected && !!$('questPage').querySelector('.earned-now')")
    go('quest/P04-3/6/4')
    p.fill('#questField','25/6')
    go('quest/P04-3/2')
    click('.quest-heading [aria-label="知识讲解"]')
    click('#readerBack')
    assert js("route==='quest' && args[1]==='2'")
    go('home')
    click('.hero .primary')
    assert js("args[0]==='P04-3' && args[2]==='4' && flowRow().value==='25/6'")
    no_errors()
    print('PASS targeted correction, nested derivation, independent retry, operation return and desk resume',flush=True)
    go('course')
    act('sub:C')
    for term, topic in [('化学 选择性必修一 平衡常数','C10-2'),('选必3 有机推断','C18-5'),('盐桥','C06-2')]:
        p.fill('#search',term)
        assert p.locator('#units [data-act="learn:' + topic + '"]').first.is_visible(),term
    go('quest/C06-2/7/2')
    respond('pick1')
    original = question()
    click('.quest-origin button')
    assert js("route==='item' && flowOrigin().paper===decodeURIComponent(args[1])")
    click('.study-return button')
    assert question()==original and not js("!!flowRow().help")
    click('.quest-origin button')
    p.clock.set_fixed_time(DAY+timedelta(seconds=10))
    p.fill('#firstMove','先标氧化数。')
    go('home')
    assert '真题研读' in p.inner_text('.side-resume')
    click('.side-resume')
    assert js("route==='item' && flowOrigin()?.spot===1 && validReading(db.examWork)")
    assert not p.locator('.paper-practice').count()
    p.reload()
    assert p.input_value('#firstMove')=='先标氧化数。'
    click('#openMethod')
    click('.study-return button')
    assert question()==original and js("flowRow().help && flowRow().reference")
    no_errors()
    go('home')
    p.reload()
    assert js("currentScope()==='first' && !scopeContains('C06') && !activeStudy()[0].within")
    assert '原电池' not in p.inner_text('.hero')
    assert '原电池' in p.inner_text('.side-resume')
    width(320)
    click('.side-resume')
    assert question()==original and js("flowRow().reference && !scopeContains('C06')")
    go('home')
    click('.outside-study .ico')
    assert not p.locator('.side-resume').count()
    assert js("db.voyages['C06-2'].shelved && !scopeContains('C06')")
    width(390)
    print('PASS exact paper, second subquestion, help, two drafts and a return outside the scope',flush=True)
    go('home')
    act('sub:P')
    js("start(bySkill['P10-3'].qs,'lesson', '旧版进度')")
    assert js("activeStudy().find(row=>row.act==='resume').desc==='从第 1 题开始，共 4 题。'")
    act('item:3')
    p.fill('#answer','电场力向上')
    assert js("activeStudy().find(row=>row.act==='resume').desc.includes('第 4 题有未提交的答案')")
    go('course/P04')
    act('learn:P04-3')
    assert js("route==='quest' && flowRow().value==='25/6'")
    go('home')
    act('sub:C')
    go('quest/C06-2/7')
    assert question()==original
    go('home')
    act('sub:P')
    go('course/P10')
    act('learn:P10-3')
    assert p.input_value('#answer')=='电场力向上'
    act('submit')
    p.locator('[name=point]').first.check()
    act('submit')
    act('go:lesson/P10-3')
    click('.reading-nav .launch')
    assert js("route==='run' && currentRun().index===3 && currentRun().results[currentQ().key]")
    go('quest/P10-3/6/4')
    p.fill('#questField','先判断是否撞板')
    respond('answer')
    p.locator('.quest-rubric input').first.check()
    go('course/P10')
    p.reload()
    go('quest/P10-3/6')
    assert js("flowRow().points.length===1 && flowRow().result==='grading'")
    assert js("validVoyages(db) && currentRun().draft['P10-3_3']==='电场力向上'")
    no_errors()
    print('PASS subject switch, legacy lesson, group preservation, marking and refresh',flush=True)
    js("db=initial();db.subject='C';save();jump('home')")
    act('range')
    p.select_option('#diagScope','C06')
    click('#scopeStyle [value=only]')
    click('.study-options summary')
    p.select_option('#studyMinutes','5')
    act('saveScope')
    go('log/C/daily')
    assert js("dailyChoices.length && dailyChoices.every(({q})=>q.s.code==='C06') && dailyChoices.reduce((n,{q})=>n+questionMinutes(q),0)<=5")
    go('quest/P04-3/6/2')
    assert js("db.scope.C==='only-C06' && studyBudget('C')===5 && ss()==='P' && studyBudget()===0")
    js("db.subject='C';for(const q of bySkill['C06-2'].qs)record(q,true,false,30,'mission');save();jump('home')")
    assert js("complete(bySkill['C06-2']) && !mastered(bySkill['C06-2'])")
    p.clock.set_fixed_time(DAY+timedelta(days=7))
    go('home')
    assert js("lessonPlan()[0].transfer && lessonPlan()[0].s.id==='C06-2'")
    click('.hero .primary')
    assert js("route==='quest' && args[0]==='C06-2' && args[2]==='5'")
    correct()
    assert js("mastered(bySkill['C06-2']) && honorStats().medals[8].earned")
    no_errors()
    print('PASS time budget, saved scope and independent transfer after seven days',flush=True)
    go('home')
    click('#routeMap button:nth-of-type(2)')
    js("""window.shoreShots=()=>[$('coast'),$('routeMap').querySelector('canvas')].map(el=>el.toDataURL())""")
    shots = js("shoreShots()")
    for season in ['night','spring','christmas','island']:
        click('#mast [data-act=settings]')
        click('[data-shore="'+season+'"]')
        assert js("route==='home' && shoreSeason()===document.documentElement.dataset.season") and js("shoreSeason()")==season
        assert js("document.querySelector('#routeMap button:nth-of-type(2)').getAttribute('aria-pressed')==='true'")
        assert js("document.querySelectorAll('[data-shore][aria-pressed=true]').length===1")
        after = js("shoreShots()")
        assert all(a!=b for a,b in zip(shots,after)),season
        shots = after
        for w in [320,360,390,540,768,900,1280]:
            width(w)
            assert js("$('modal').scrollWidth <= $('modal').clientWidth+1")
        click('#modal [data-act=close]')
        no_errors()
    go('tailor/home/C')
    assert not p.locator('#styleForm [data-shore]').count()
    p.fill('#captain','新航员')
    click('[data-palette=gear][data-tone="2"]')
    click('#mast [data-act=settings]')
    click('[data-shore=night]')
    p.keyboard.press('Escape')
    assert js("$('captain').value==='新航员' && document.querySelector('[data-palette=gear][aria-pressed=true]').dataset.tone==='2'")
    click('#styleForm [data-act="go:home"]')
    assert js("shoreSeason()==='night' && document.documentElement.dataset.season==='night' && tripName()!=='新航员'")
    go('tailor/home/C')
    click('#styleForm [type=submit]')
    assert js("shoreSeason()==='night'")
    click('#mast [data-act=settings]')
    click('[data-shore=island]')
    click('#modal [data-act=close]')
    assert js("""()=>{
      const copy=structuredClone(db)
      copy.traveler.season='other'
      if(validVoyages(copy))return false
      copy.traveler.season='night'
      copy.traveler.minutes=99
      return !validVoyages(copy)
    }""")
    no_errors()
    print('PASS four seasonal palettes, save, cancel, backup validation and seven widths',flush=True)
    js("db=initial();db.subject='C';db.scope.C='main';save();jump('home')")
    key='C2024-北京-3'
    go('item/C/'+js("encodeURIComponent('C2024-北京-3')"))
    p.fill('#firstMove','先判断电子沿外电路的方向。')
    go('home')
    assert js("activeStudy()[0].kind==='真题研读'")
    click('.hero .primary')
    assert p.input_value('#firstMove')=='先判断电子沿外电路的方向。'
    width(320)
    click('.paper-practice')
    assert js("args.slice(0,3).join('/')==='C06-2/7/1' && !flowRow().help && !db.history.length")
    assert js("decodeURIComponent(args[3])")==key
    click('.quest-origin button')
    click('#openMethod')
    assert not js("unfinishedOriginals().length")
    click('.study-return button')
    assert js("args[2]==='1' && flowRow().help && !db.history.length")
    js("""()=>{
      const old={day:today(),draft:'旧草稿',prior:''}
      const check=(work)=>validReading({'C2024-北京-3':work})
      if(!check(old) || check({...old,touched:-1}) || check({...old,from:{id:'P04-3',spot:1}}))
        throw Error('original draft validation')
    }""")
    go('home')
    assert js("""()=>{
      let count=0
      for(const links of Object.values(examLinks)){
        for(const link of Object.values(links)){
          const html=originalChallenge(link.item)
          if(!html.includes(encodeURIComponent(link.item.key)) || html.includes('undefined')) return false
          count++
        }
      }
      return count===390
    }""")
    no_errors()
    print('PASS stand-alone original, return from the desk, legacy drafts and 390 pinned practice links',flush=True)
    go('item/C/'+js("encodeURIComponent('C2024-北京-3')"))
    p.fill('#firstMove','只比较外电路中的定向移动。')
    click('#openMethod')
    saved=js("JSON.stringify(db.examWork)")
    p.locator('.reason-points [data-act^="go:lesson/"]').first.click()
    assert p.inner_text('#readerBack').strip()=='返回原题'
    p.reload()
    click('#readerBack')
    assert p.locator('#methodCard').is_visible() and p.input_value('#firstMove')=='只比较外电路中的定向移动。'
    assert js("JSON.stringify(db.examWork)") == saved and not p.locator('.study-return').count()
    go('lab/experiment/0')
    p.locator('.bench-next [data-act^="go:lesson/"]').first.click()
    assert p.inner_text('#readerBack').strip()=='返回实验'
    click('.class-after > summary')
    p.locator('.guide-at-lesson summary').first.click()
    p.locator('.guide-at-lesson button').first.click()
    click('.study-return button')
    assert p.inner_text('#readerBack').strip()=='返回实验'
    click('#readerBack')
    assert js("route==='lab' && args.join('/')==='experiment/0'")
    path=js("guideUrl('C',guideLeaves.find(l=>l.sub==='C' && l.through).id,'p=0')")
    go(path)
    p.locator('.guide-path a').first.click()
    assert p.inner_text('#readerBack').strip()=='返回手册'
    p.reload()
    click('#readerBack')
    assert js("[route,...args].join('/')") == path
    assert not p.locator('.study-return').count()
    no_errors()
    js("""()=>{
      function verify(id, source, expected) {
        if (!notes[id] || lessonMaterial(id, source)?.path !== expected)
          throw Error('material link '+id+' '+expected)
      }
      for (const [key,topics] of labTopics.entries())
        for (const id of topics) verify(id,{kind:'lab',key},'lab/experiment/'+key)
      for (const l of guideLeaves)
        verify(l.s.id,{kind:'leaf',key:l.id,filter:'p=1'},'handbook/'+l.sub+'/'+l.id+'/p=1')
      for (const item of Object.values(pastItems))
        for (const id of item.ids)
          verify(id,{kind:'item',key:item.key},'item/'+item.p.sub+'/'+encodeURIComponent(item.key))
    }""")
    print('PASS material round trips from a revealed method, lab and handbook, including nested references',flush=True)
    p.close()


if __name__=='__main__':
    with sync_playwright() as pw:
        br = pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        try:
            run(br)
        finally:
            br.close()
