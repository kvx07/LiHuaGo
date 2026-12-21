"""Cross-page checks for hidden feedback, diagram drafts and pre-layer ink.

Run on a local checkout or pass the deployed site URL. The browser uses a
fresh profile. All generated study records stay in this temporary profile.
"""
import os
import sys

from playwright.sync_api import sync_playwright

from exercise_all import BASE, local


def run(browser, url):
    page = browser.new_page(viewport={'width': 375, 'height': 770}, is_mobile=True,
                            has_touch=True, reduced_motion='reduce', locale='zh-CN')
    errors = []
    page.on('pageerror', lambda exc: errors.append(str(exc)))
    page.on('response', lambda r: errors.append((r.status, r.url)) if r.status >= 400 else None)
    if url == BASE:
        page.route(BASE + '**', local)
    page.set_default_timeout(20000)
    page.goto(url, timeout=90000)
    js, loc = page.evaluate, page.locator
    js('document.fonts.ready')

    def jump(path):
        js('path => jump(path)', path)
        assert js('document.documentElement.scrollWidth <= innerWidth + 1'), path

    def act(name, parent='#app'):
        loc(parent + ' [data-act="' + name + '"]:visible').first.tap()

    def close():
        loc('#modal .sheet-tip .btn').tap()

    def marks():
        return loc('#paperSheet svg[aria-label="手绘标注"] path').count()

    jump('pairs/C/C03-2')
    assert '合金' not in loc('.lessontrail').inner_text()
    loc('#choice1 [data-forecast]').first.tap()
    jump('log/C')
    assert js("!pairStudyOpen('C03-2') && $('app').innerText.includes(pairHeading(comparisons['C03-2']))")
    assert '知道材料是合金' not in loc('#app').inner_text()
    jump('cases/C/C06b')
    act('caseFlag')
    jump('log/C')
    assert '两种二氧化物的构型与极性' in loc('#app').inner_text()
    assert '为何极性不同' not in loc('#app').inner_text()
    js("""() => {
      const f = caseFiles.C06a, r = db.cases.C06a = blankCase(f)
      for(let j=0;j<4;j++) caseLock(f,r,j)
      jump('review')
      handlers.dayQueue('3')
    }""")
    assert '两种二氧化物的构型与极性' in loc('#modal').inner_text()
    assert '为何极性不同' not in loc('#modal').inner_text()
    page.keyboard.press('Escape')
    print('PASS neutral lesson, resume and scheduled review titles')

    jump('cases/P/P07a')
    act('inspect')
    assert not js('!!hasCaseWork(liveCase.r)')
    loc('[data-tool=ink0]').tap()
    loc('#paperSheet').tap(position={'x': 96, 'y': 60})
    assert marks() == 1
    close()
    act('go:cases/P')
    page.reload(timeout=90000)
    page.wait_for_selector('.case-card')
    assert js("recentCase()?.id==='P07a' && $('app').innerText.includes('继续上次作答')")
    jump('cases/P/P07a')
    act('inspect')
    assert marks() == 1
    loc('[data-tool=undo]').tap()
    assert not js('!!hasCaseWork(liveCase.r)')
    close()
    print('PASS drawing alone resumes, empty and undone layers do not')

    # Exercises may be resumed between any two submissions. Only grade when
    # the prerequisites are locked, even for the activity log and notebook.
    jump('cases/P/P08a')
    act('caseGo:1')
    loc('#answer').fill('1')
    act('caseLock')
    assert not loc('#caseReply.hit,#caseReply.revise,#caseMenu .good,#caseMenu .lost').count()
    assert '3 / 3' not in loc('#caseQuestion').inner_text()
    assert '已确认' in loc('#caseMenu [aria-current=step]').get_attribute('aria-label')
    act('caseGo:2')
    loc('#answer').fill('99')
    act('caseLock')
    page.reload(timeout=90000)
    page.wait_for_selector('#caseReply')
    count = "db.activity['P'+today()+'-scenario']"
    assert js(count) is None and js('pendingCaseChecks().length') == 0
    assert js("liveCase.r.pending===6 && validCases(db.cases) && !validCases({P08a:{...liveCase.r,pending:1}})")
    assert not loc('#caseReply.hit,#caseReply.revise,#caseMenu .good,#caseMenu .lost').count()
    act('caseGo:0')
    assert loc('#caseQuestion [data-forecast]:enabled').count() == 3
    loc('#caseQuestion [data-forecast="0"]').tap()
    act('caseLock')
    assert js(count) == [3, 2] and js('pendingCaseChecks().length') == 1
    act('caseGo:1')
    assert '3 / 3' in loc('#caseReply').inner_text()
    act('caseGo:2')
    assert '0 / 3' in loc('#caseReply').inner_text()
    assert js(count) == [3, 2]
    print('PASS delayed feedback, reload, scoring once and notebook')

    # Legacy sheets have just figure/grid. This circle sat on the right
    # roller of the old conveyor; the new layer has two velocity markers.
    js("""() => {
      const f=caseFiles.P01a, r=db.cases.P01a=blankCase(f)
      r.pos=1
      r.scratch[f.tasks[1].key]={grid:[[0,[150,200]]],figure:[[1,[880,500,920,592,880,680,840,592,880,500]]]}
      save()
    }""")
    jump('cases/P/P01a')
    act('inspect')
    assert marks() == 0
    loc('[data-tool=grid]').tap()
    assert marks() == 1
    loc('[data-tool=figure]').tap()
    loc('#paperSheet').tap(position={'x': 48, 'y': 53})
    assert marks() == 1
    close()
    page.reload(timeout=90000)
    page.wait_for_selector('#caseRef')
    act('caseArchive')
    assert marks() == 1 and '带速' in loc('#paperSheet').inner_text()
    assert not loc('#modal [data-tool=clear],#modal [data-tool=ink0]').count()
    page.keyboard.press('+')
    assert loc('#zoomText').inner_text() == '150%'
    close()
    act('casePeek')
    act('caseArchive', '#modal')
    page.keyboard.press('Escape')
    assert loc('#modal .case-peek-ref').count() == 1
    act('close', '#modal')
    act('inspect')
    assert marks() == 1 and '带速' not in loc('#paperSheet').inner_text()
    assert js("""() => {
      const r=liveCase.r,s=r.scratch[liveCase.file.tasks[1].key]
      return validCases(db.cases) && s.figure[0][0]===1 && s.views[1][0][0]===0 && s.grid.length===1
    }""")
    assert not errors, errors[:5]
    print('PASS read-only original, new condition layer, shared grid and material return')
    page.close()


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'))
        try:
            run(browser, sys.argv[1] if len(sys.argv) > 1 else BASE)
        finally:
            browser.close()
