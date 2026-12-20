"""Test the production landing page with every paper artwork request held up.

The website should stay usable even when a pack is delayed, fails validation,
or is retried while the user is already solving another exercise.
"""
from html.parser import HTMLParser
import json
import os
from pathlib import Path
from urllib.parse import quote, urlsplit

from playwright.sync_api import sync_playwright
from exercise_all import BASE, DOCS, local


class Index(HTMLParser):
    def __init__(self):
        super().__init__()
        self.active = False
        self.assets = []

    def handle_starttag(self, tag, attrs):
        if tag == 'script':
            self.active = dict(attrs).get('id') == 'paper-assets'

    def handle_data(self, text):
        if self.active:
            self.assets = json.loads(text)

    def handle_endtag(self, tag):
        if tag == 'script':
            self.active = False


def run(browser):
    os.environ['LIHUAGO_RELEASE'] = '1'
    manifest = Index()
    manifest.feed((DOCS / 'index.html').read_text())
    packs = manifest.assets
    assert len(packs) >= 5
    ids = [p['keys'][0] for p in packs]
    missing = {}
    errors = []
    page = browser.new_page(viewport={'width': 320, 'height': 800}, reduced_motion='reduce')
    page.on('pageerror', lambda exc: errors.append(str(exc)))
    page.set_default_timeout(30000)
    page.route(BASE + '**', local)

    def intercept(route):
        name = Path(urlsplit(route.request.url).path).stem
        assert name not in missing
        missing[name] = route

    def take(i):
        return missing.pop(packs[i]['name'])

    def go(i):
        js('id=>jump(itemAct(pastItems[id]).slice(3),true)', ids[i])

    page.route(BASE + 'dist-site/paper-**', intercept)
    js = page.evaluate
    page.goto(BASE + '#/item/' + ids[0][0] + '/' + quote(ids[0]), wait_until='domcontentloaded', timeout=90000)
    page.wait_for_selector('#firstMove')
    page.wait_for_function("()=>document.querySelectorAll('script[src*=\"dist-site/paper-\"]').length===1")
    assert list(missing)==[packs[0]['name']], 'loading an unrelated pack'
    js('keys=>keys.slice(1).forEach(k=>paperShelf.slot(pastItems[k],"question"))',ids)
    # Chromium may park the last request behind a connection slot.
    for _ in range(300):
        if len(missing) == len(packs):
            break
        page.wait_for_timeout(25)
    assert sorted(missing) == sorted(p['name'] for p in packs), sorted(missing)
    assert js("route==='item' && document.querySelectorAll('.paper-wait').length===1")
    field = page.locator('#firstMove')
    field.fill('先读出题设给出的量')
    assert not page.locator('.worked-figure').count()
    page.locator('#seePrompt').click()
    assert js("$('paperCue').textContent===paperCues[readingOriginal.key] && !$('methodCue').open && $('methodCard').hidden")
    page.locator('#seePrompt').click()
    field.focus()
    local(take(0))
    page.wait_for_selector('.exam-preview .artboard button.enlarge')
    assert field.input_value() == '先读出题设给出的量'
    assert js("document.activeElement===$('firstMove') && $('methodCard').hidden")
    go(1)
    field.fill('保留我的解题第一步')
    page.locator('#openMethod').click()
    assert js("document.querySelectorAll('.paper-wait').length===2")
    page.locator('#writeAgain').click()
    assert js("document.querySelectorAll('.paper-wait').length===1")
    page.locator('#openMethod').click()
    # Do not trust a 200 response containing a partial or stale script.
    take(1).fulfill(status=200, content_type='text/javascript', body='window.wrongRelease=true')
    page.wait_for_selector('#methodCard .paper-wait button')
    assert not js('window.wrongRelease')
    page.locator('#methodCard .paper-wait button').click()
    for _ in range(300):
        if packs[1]['name'] in missing:
            break
        page.wait_for_timeout(25)
    local(take(1))
    page.wait_for_selector('#methodCard .field-switch button')
    assert js("document.querySelectorAll('#methodCard .worked-figure').length===1")
    assert js("db.examWork[readingOriginal.key].prior==='保留我的解题第一步'")
    page.locator('#writeAgain').click()
    assert not page.locator('.worked-figure').count()
    assert not page.locator('.paper-wait').count()
    js("""key=>{
        quickSet={kind:'exam',list:[pastItems[key]],scope:'normal',i:0,missed:[],shown:false,time:0}
        showQuick()
    }""", ids[2])
    page.locator('#retrievalWrite').fill('我先试一次')
    page.locator('[data-act="quickReveal"]').click()
    local(take(2))
    page.wait_for_selector('.quick .worked-figure')
    assert not page.locator('.quick .enlarge').count()
    assert '我先试一次' in page.locator('.quick .last-attempt').inner_text()
    js("closePop()")
    js("k=>$('app').innerHTML=questionCard(pastItems[k])", ids[3])
    page.locator('.examitem summary').click()
    page.wait_for_selector('.examitem details .paper-wait')
    local(take(3))
    page.wait_for_selector('.examitem details .worked-figure')
    page.locator('.examitem summary').click()
    page.wait_for_function("()=>!document.querySelector('.examitem details .worked-figure')")
    go(4)
    field.fill('动手前先写一步')
    page.locator('#startWalk').click()
    assert js("$('fullReasoning').hidden && document.querySelector('.paper-outlets').hidden")
    local(take(4))
    page.wait_for_selector('.guide-plate[data-part="1"]')
    assert js("db.examWork[readingOriginal.key].walk===1 && $('firstMove').value==='动手前先写一步'")
    page.locator('[data-act="paperPart:2"]').click()
    assert js("$('fullReasoning').hidden && db.examWork[readingOriginal.key].walk===2")
    page.locator('#finishWalk').click()
    assert js("!$('fullReasoning').hidden && !document.querySelector('.paper-outlets').hidden")
    js("jump('home',true)")
    saved = js("JSON.stringify(db)")
    for i in range(5, len(packs)):
        local(take(i))
    page.wait_for_load_state('load')
    assert js("route==='home' && !$('modal').open && !document.querySelector('.paper-wait')")
    assert saved == js("JSON.stringify(db)")
    assert js("JSON.parse($('paper-assets').textContent).every(p=>p.keys.every(id=>examScenes[id]?.key===id))")
    assert not errors, errors
    page.close()
    print('PASS', len(packs), 'late paper packs, focus, draft, retry, re-attempt, quick drill, closed cards and navigation')


if __name__ == '__main__':
    with sync_playwright() as pw:
        engine = pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        try:
            run(engine)
        finally:
            engine.close()
