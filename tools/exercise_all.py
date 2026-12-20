"""Exercise every bundled question in Chromium without a server or a live account.

Run with Python 3.10+, Playwright and /usr/bin/chromium:
    python3 tools/exercise_all.py

The answer key drives this UI test. A passing run verifies delivery, scoring
and progress behavior, not the scientific correctness of the answer key.
"""
import os
from collections import Counter
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.parse import unquote, urlsplit

from playwright.sync_api import sync_playwright

DOCS = Path(__file__).resolve().parents[1] / 'docs'
BASE = 'https://localhost/LiHuaGo/'


def local(route):
    path = unquote(urlsplit(route.request.url).path).removeprefix('/LiHuaGo/')
    entry = 'index.html' if os.getenv('LIHUAGO_RELEASE') else 'dev.html'
    file = (DOCS / (path or entry)).resolve()
    if file.is_relative_to(DOCS) and file.is_file():
        route.fulfill(path=file)
    else:
        route.fulfill(status=404, body='Missing local asset')


def load_all_diagrams(page):
    """Request all deferred packs for exhaustive artwork tests only."""
    if not page.evaluate("!!document.getElementById('paper-assets')"):
        return
    page.evaluate("""() => {
        for (const pack of JSON.parse(document.getElementById('paper-assets').textContent))
            paperShelf.slot(pastItems[pack.keys[0]], 'question')
    }""")
    page.wait_for_function("""() => JSON.parse(document.getElementById('paper-assets').textContent)
        .every(p => p.keys.every(k => !!examScenes[k]))""", timeout=90000)


# Batch the interactions inside Chromium to avoid one round trip per click.
# Only setup uses the app's state. All answer and navigation events go through
# the rendered DOM, including the second submit after self-assessment.
ACTIONS = r"""
() => {
  const check = (flag, msg) => {
    if (!flag) throw Error((currentRun()?.keys[currentRun().index] || route) + ': ' + msg)
  }
  const one = sel => {
    const node = document.querySelector(sel)
    check(node, 'missing ' + sel)
    return node
  }
  const button = name => one('[data-act="' + name + '"]')
  const click = name => {
    const node = button(name)
    check(!node.disabled && node.getClientRects().length, 'unavailable ' + name)
    node.click()
  }
  const input = value => {
    const node = one('#answer')
    check(!node.disabled && !node.readOnly, 'answer input locked')
    node.value = value
    node.dispatchEvent(new Event('input', {bubbles:true}))
    check(currentRun().draft[currentQ().key] === value, 'draft not saved')
  }
  const src = node => islandMath.source(node)
  function answer(q, intent='correct') {
    const r = currentRun(), k = q.key, attempts = stat(q).attempts || 0
    check(route==='run' && currentQ()===q && !r.results[k], 'unexpected active question')
    check(src(one('.stem'))===q.text, 'question did not render intact')
    check(!document.querySelector('#feedback'), 'feedback shown too early')
    const assisted = intent==='hint', skipped = intent==='skip'
    const right = assisted || intent==='correct'
    if (assisted) {
      click('help')
      const [first,second] = learningHints(q)
      check(first && src(one('.help')).includes(first), 'missing first hint')
      check(!second || !src(one('.help')).includes(second), 'second hint revealed early')
      click('help')
      check(!modelCoaches[q.s.id] || (second && src(one('.help')).includes(second)), 'missing second hint')
      check(src(one('.help .concept')).includes(q.s.rule), 'missing principle')
    }
    if (skipped) {
      click('skip')
    } else {
      if (q.type==='pick') {
        const nodes = [...document.querySelectorAll('.options .option')]
        check(nodes.length===q.ans.length, 'wrong option count')
        const options = nodes.map(node=>src(node.querySelector('div')))
        check(new Set(options).size===q.ans.length && q.ans.every(x=>options.includes(x)), 'options differ')
        const chosen = nodes[options.indexOf(q.ans[right?0:1])]
        check(!chosen.disabled && chosen.getClientRects().length, 'answer option hidden')
        chosen.click()
        check(chosen.getAttribute('aria-pressed')==='true', 'option selection lost')
      } else if (q.type==='number') {
        if (!right) {
          input('invalid')
          click('submit')
          check(!r.results[k] && !document.querySelector('#feedback'), 'invalid number accepted')
        }
        input(String(right?q.ans:q.ans===0?1:-q.ans))
      } else {
        check(q.type==='written', 'unknown question type')
        input(right?q.ans.points.join('。'):'只完成了部分步骤')
        click('submit')
        check(!r.results[k] && one('#answer').readOnly, 'written answer not awaiting scoring')
        const boxes = [...document.querySelectorAll('.rubric input[name=point]')]
        check(boxes.length===q.ans.points.length && boxes.length, 'missing scoring points')
        boxes.forEach((box,i)=>{
          check(src(box.closest('label')).includes(q.ans.points[i]), 'rubric mismatch')
          if (right || i>0) box.click()
        })
      }
      click('submit')
    }
    const out = r.results[k]
    check(out && out.ok===right && out.help===assisted && out.skip===skipped, 'incorrect grade')
    check(stat(q).attempts===attempts+1 && won(q)===(right&&!assisted), 'wrong progress')
    check(src(one('#feedback')).includes(q.solution), 'solution missing or truncated')
    check(src(one('.memo')).includes(q.s.trap), 'missing applicability notes')
    check(!document.querySelector('[data-act=submit]'), 'double submission possible')
    if (q.type==='pick') {
      check(src(one('.option.right div'))===q.ans[0], 'wrong highlighted key')
      check([...document.querySelectorAll('.option')].every(el=>el.disabled), 'option still editable')
    } else if (q.type==='number') {
      check(one('#answer').disabled && one('#feedback').textContent.includes(String(q.ans)), 'numeric result')
    } else if (!skipped) {
      const marked = [...document.querySelectorAll('.rubric [name=point]')]
      check(marked.every(b=>b.disabled) && marked.filter(b=>b.checked).length===out.points.length, 'rubric result')
    }
    if (!right) {
      check(missed(q), 'wrong item not recorded')
      click('error:'+k+':2')
      check(stat(q).error===errTypes[2], 'reason not saved')
    }
  }
  function completeRun(intents=[]) {
    const run = currentRun()
    const keys = [...run.keys]
    let credit = 0
    for (let i=0;i<keys.length;i++) {
      const q = questions[keys[i]]
      check(run.index===i && currentQ()===q, 'next did not advance')
      answer(q,intents[i])
      if (won(q)) credit++
      if (i+1<keys.length) click('next')
    }
    click('finish')
    check(!currentRun() && route==='result', 'run did not finish')
    check(one('.resultstats strong').textContent===credit+' / '+keys.length, 'wrong score on report')
    check(JSON.stringify(Array.from(document.querySelectorAll('[data-result-key]'),el=>el.dataset.resultKey))===JSON.stringify(keys), 'missing or reordered recap')
    return keys
  }
  window.uiTest={check,one,click,input,answer,completeRun}
}
"""

BATCH = r"""
keys => {
  const rows = keys.map(k=>questions[k])
  start(rows, 'one')
  return uiTest.completeRun()
}
"""

BRANCHES = r"""
() => {
  const {check,click,completeRun} = uiTest
  const three = ['pick','number','written'].map(type=>subQuestions().filter(q=>q.type===type && q.level<4))
  const rows = [0,1,2].flatMap(i=>three.map(group=>group[i]))
  start(rows,'one')
  click('submit')
  check(!currentRun().results[rows[0].key], 'blank option accepted')
  click('star:'+rows[0].key)
  check(db.star[rows[0].key], 'bookmark not saved')
  const keys = completeRun(['wrong','wrong','wrong','hint','hint','hint','skip','skip','skip'])
  check(rows.every(q=>!won(q) && stat(q).due===today()+1 && !due(q)), 'next-day scheduling')
  check(rows.slice(3,6).every(q=>!missed(q) && !stat(q).best && stat(q).help), 'hint counted as mastery')
  jump('errors')
  check(errList().length===6,'wrong-answer list')
  click('errtab:2')
  check(errList().length===1 && errList()[0]===rows[0], 'bookmark list')
  click('errtab:3')
  check(errList().length===3, 'assisted list')
  click('errtab:0')
  click('retryGroup')
  completeRun()
  jump('errors')
  check(!errList().length,'correction not applied')
  click('errtab:1')
  check(errList().length===6, 'correction history')
  return keys
}
"""


def open_page(browser):
    page = browser.new_page(timezone_id='Asia/Shanghai', reduced_motion='reduce')
    failures = []
    page.on('pageerror', lambda err: failures.append(str(err)))
    page.on('response', lambda r: failures.append(f'{r.status} {r.url}') if r.status >= 400 else None)
    page.route(BASE + '**', local)
    page.goto(BASE)
    if failures:
        raise RuntimeError(failures)
    page.evaluate(ACTIONS)
    return page, failures


def sweep(browser, subject):
    page, failures = open_page(browser)
    # Only the full sweep skips storage writes. Separate tests below cover
    # localStorage, cross-page restoration, dates and mastery with real saves.
    items = page.evaluate("""subject=>{
        db.subject=subject
        save=()=>{}
        const all=Object.values(questions).filter(q=>q.s.sub===subject)
        return all.map(q=>[q.key,q.type,q.level])
    }""", subject)
    expect = [k for k, _, _ in items]
    if not items:
        raise RuntimeError(f'Empty question bank for {subject}')
    checked = []
    for i in range(0, len(items), 16):
        checked += page.evaluate(BATCH, expect[i:i+16])
        if failures:
            raise RuntimeError(failures)
    if checked != expect or len(set(checked)) != len(expect):
        raise RuntimeError('Question coverage mismatch')
    print(subject, len(checked), dict(Counter(t for _, t, _ in items)),
          'transfer:', sum(level == 4 for _, _, level in items), flush=True)
    page.close()
    return len(checked)


def branches(browser):
    page, failures = open_page(browser)
    keys = page.evaluate(BRANCHES)
    page.reload()
    page.evaluate("""keys=>{
        if (!db.star[keys[0]] || !won(questions[keys[0]]) || db.answers[keys[3]].independent)
            throw Error('Lost bookmark, correction or assisted state after reload')
    }""", keys)
    if failures:
        raise RuntimeError(failures)
    page.close()
    print('Wrong / invalid / skip / hint / correction / bookmarks / reload: passed')


def retention(browser):
    page, failures = open_page(browser)
    origin = datetime(2026, 4, 1, tzinfo=timezone.utc)
    page.clock.set_fixed_time(origin)
    page.evaluate("""()=>{
        const s=skills.find(s=>s.transfer && s.sub===ss() && s.qs[0].type==='pick')
        window.testSkill=s
        jump('course/'+s.code)
        uiTest.click('learn:'+s.id)
        uiTest.check(route==='quest'&&args[1]==='6','direct topic practice')
        start(s.qs,'lesson',s.name)
        uiTest.completeRun()
        uiTest.check(complete(s) && !mastered(s) && !due(s.transfer), 'premature mastery')
    }""")
    for day, interval in [(1, 3), (4, 7), (7, 1)]:
        page.clock.set_fixed_time(origin + timedelta(days=day))
        page.evaluate("""([day,interval])=>{
            const {check,click,completeRun}=uiTest
            const s=window.testSkill, transferDue=day===7
            jump('review')
            const tasks=transferDue?[s.transfer]:s.qs
            check(tasks.every(due) && due(s.transfer)===transferDue, 'due on day '+day)
            click('due')
            check(currentRun().keys.length===tasks.length && tasks.every(q=>currentRun().keys.includes(q.key)), 'wrong due set')
            completeRun()
            check(tasks.every(q=>stat(q).due===today()+interval && !due(q)), 'wrong interval on day '+day)
            check(mastered(s)===transferDue, 'incorrect stability after day '+day)
        }""", [day, interval])
    if failures:
        raise RuntimeError(failures)
    page.close()
    print('Day 1 / 4 / 7 schedule and delayed transfer: passed')


if __name__ == '__main__':
    with sync_playwright() as pw:
        chromium = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM', '/usr/bin/chromium'))
        try:
            branches(chromium)
            retention(chromium)
            total = sum(sweep(chromium, subject) for subject in ('P', 'C'))
            print(f'PASS: {total} bundled questions answered via Chromium DOM.')
        finally:
            chromium.close()
