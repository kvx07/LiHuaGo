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
    assert js("route==='quest' && args[1]==='1' && !db.history.length")
    click('.challenge-shortcut button')
    assert js("route==='quest' && args[1]==='6' && !db.history.length")
    go('course')
    for term, topic in [('人教版物理必修一 传送带模型', 'P04-3'), ('必修2 平抛运动','P05-2'),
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
    no_errors()
    print('PASS first action, placement shortcut, search, scratch, exclusions and nested reading',flush=True)
    go('quest/P04-3/6/2')
    p.fill('#questField','8')
    respond('answer')
    assert '传送带' in p.inner_text('.quest-feedback')
    respond('adjust')
    p.fill('#questField','8/2')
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
    p.fill('#firstMove','先标氧化数。')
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
    act('item:3')
    p.fill('#answer','电场力向上')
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
    p.select_option('#studyMinutes','5')
    act('saveScope')
    go('log/C/daily')
    assert js("dailyChoices.length && dailyChoices.every(({q})=>q.s.code==='C06') && dailyChoices.reduce((n,{q})=>n+questionMinutes(q),0)<=5")
    go('quest/P04-3/6/2')
    assert js("db.scope.C==='only-C06' && studyBudget()===5")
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
    for season in ['night','spring','christmas','island']:
        go('tailor/home/C')
        click('[data-shore="'+season+'"]')
        click('#styleForm [type=submit]')
        assert js("route==='home' && shoreSeason()===document.documentElement.dataset.season")
        for w in [320,360,390,540,768,900,1280]:
            width(w)
        no_errors()
    go('tailor/home/C')
    click('[data-shore=night]')
    act('go:home')
    assert js("shoreSeason()==='island' && document.documentElement.dataset.season==='island'")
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
    p.close()


if __name__=='__main__':
    with sync_playwright() as pw:
        br = pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        try:
            run(br)
        finally:
            br.close()
