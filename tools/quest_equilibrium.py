"""Regression checks for 恒温反应塔, including an independent chemistry calculation.

Run python3 tools/quest_equilibrium.py with Playwright and Chromium.
Only local files are served. Set LIHUAGO_RELEASE=1 to check a prepared release.
"""
import math
import os

from playwright.sync_api import sync_playwright

from exercise_all import BASE, local


ROUTE = BASE + '#/quest/C10-2/2'
STATE = "tripState(bySkill['C10-2'])"
CHECK = r"""() => {
  const caveat=msg=>{throw Error(location.hash+' '+innerWidth+'px '+msg)}
  const root=document.querySelector('.q-equilibrium')
  if(!root||!root.offsetWidth)caveat('missing tower')
  if(document.body.scrollWidth>innerWidth+1||root.scrollWidth>root.offsetWidth+1)caveat('overflow')
  if(islandMath.errors.length||document.querySelector('.katex-error,.math-error'))caveat('formula')
  for(const c of root.querySelectorAll('input, button')){
    const b=c.getBoundingClientRect()
    if(b.width&&(b.left<0||b.right>innerWidth+1||b.height<39))caveat('target '+c.outerHTML)
  }
  for(const svg of root.querySelectorAll('svg[data-ink]')){
    if(!svg.getAttribute('aria-label'))caveat('unnamed picture')
    const box=svg.getBoundingClientRect(),used=[]
    for(const t of svg.querySelectorAll('text')){
      const b=t.getBoundingClientRect()
      if(b.left<box.left-1||b.right>box.right+1||b.top<box.top-1||b.bottom>box.bottom+1)
        caveat('clipped '+t.textContent)
      for(const z of used)
        if(Math.min(z.right,b.right)-Math.max(z.left,b.left)>1&&
           Math.min(z.bottom,b.bottom)-Math.max(z.top,b.top)>1)caveat('overlap '+t.textContent)
      used.push(b)
    }
  }
}"""


def close(actual, expected):
    assert math.isclose(float(actual), expected, abs_tol=.005001), (actual, expected)


def concentration_trace(page):
    # Integrate n'(NO₂) numerically, in mmol/L. The display uses the exact
    # solution. Include the concentration crossing (not a rate crossing).
    rows = page.evaluate("""()=>{
      const item=k=>document.querySelector('[data-eq-part="'+k+'"]')
      const slide=item('time-slider')
      return Array.from({length:+slide.max+1},(_,tick)=>{
        slide.value=tick
        slide.dispatchEvent(new Event('input',{bubbles:true}))
        return ['a','b','fwd','rev'].map(k=>+item(k).textContent)
      })
    }""")
    assert len(rows) == 62
    a, time = 40., 0.

    def rate(c):
        return .1 * (40 - c) - .03 * c * c

    for tick, row in enumerate(rows[:-1]):
        target = math.log(4.5) / .7 if tick == 21 else tick / 10
        dt = (target - time) / 50
        for _ in range(50):
            a += dt * rate(a + dt * rate(a) / 2)
        time, b = target, (40 - a) / 2
        for value, expected in zip(row, [a, b, .015 * a * a, .1 * b]):
            close(value, expected)
    assert rows[21] == [13.33, 13.33, 2.67, 1.33]
    assert rows[-1] == [10., 15., 1.5, 1.5]


def piston_trials(page):
    # At every setting, compute the new equilibrium independently by
    # bisecting the conserved NO₂ amount, compare all three readings.
    for tenth in range(20, 61, 2):
        volume = tenth / 10
        # At the target intentionally predict the wrong direction first.
        guess = 2 if tenth == 24 or tenth > 40 else 1 if tenth == 40 else 0
        ratio, preview, result, tone = page.evaluate("""([v,pick])=>{
          const rows=()=>[...document.querySelectorAll('.eq-log tbody tr')].map(tr=>
            [...tr.querySelectorAll('td')].map(td=>td.textContent))
          const part=k=>document.querySelector('[data-eq-part="'+k+'"]')
          const slider=part('volume-slider')
          slider.value=v
          slider.dispatchEvent(new Event('input',{bubbles:true}))
          const preview=rows()
          document.querySelector('[data-eq-act="pick'+pick+'"]').click()
          return [+part('ratio').textContent,preview,rows(),part('status').dataset.tone]
        }""", [volume, guess])
        assert len(result) == 4 and all(r[2] == '—' for r in preview)
        assert (tone == 'retry') == (tenth == 24)
        close(ratio, volume / 4)
        lo, hi = 0., .160
        for _ in range(50):
            n = (hi + lo) / 2
            if 150 * (n / volume) ** 2 > (.160 - n) / (2 * volume):
                hi = n
            else:
                lo = n
        for index, (v, amount) in enumerate([(4., .04), (volume, .04), (volume, n)]):
            for row, expected in enumerate([v, 1000 * amount, 1000 * amount / v, 100 * (1 - amount / .160)]):
                close(result[row][index], expected)
        assert not page.evaluate(STATE + '.operation')
        page.evaluate(CHECK)


def lessons(page):
    # Validate staged hints, distractor feedback, correct numerical answers
    # and the post-solution figures in the same UI used by the other islands.
    for stage, answers in [(1, [None]), (3, [None, None]), (4, [None, .06, None, 150]), (5, [1, 50, 12, None])]:
        for i, value in enumerate(answers):
            page.evaluate("suffix=>jump('quest/C10-2/'+suffix)", f'{stage}/{i + 1}')
            page.evaluate(CHECK)
            page.evaluate("""([stage,i,value])=>{
              const s=bySkill['C10-2'],task=islandMissions[s.id][tripKeys[stage]].steps[i]
              const record=tripTask(s,stage,i)
              const need=(ok,msg)=>{if(!ok)throw Error(location.hash+' '+msg)}
              const src=k=>islandMath.source(document.getElementById(k))
              const click=k=>document.querySelector('[data-quest="'+k+'"]').click()
              const submit=j=>{
                if(value===null)click('pick'+record.order.indexOf(j))
                else{
                  const input=document.getElementById('questField')
                  input.value=String(j?-1:value)
                  input.dispatchEvent(new Event('input',{bubbles:true}))
                }
                click('answer')
              }
              need(src('questPrompt')===task.prompt,'prompt')
              for(let j=1;j<(task.options?.length||2);j++){
                submit(j)
                const correction=task.options?task.feedback[j]:task.feedback
                need(record.result==='wrong'&&src('questFeedback').includes(correction),'correction')
                click('adjust')
              }
              need(task.hints.length===3,'hint levels')
              for(const item of task.hints){
                click('hint')
                need(src('questHints').includes(item),'hint')
              }
              submit(0)
              need(record.passed&&!record.solo&&src('questFeedback').includes(task.why),'reasoning')
              click('retry')
              need(!document.getElementById('questHints'),'hints not withdrawn')
              submit(0)
              need(record.solo&&record.result==='correct','independent retry')
            }""", [stage, i, value])
            page.evaluate(CHECK)


def run(browser, animated=False):
    page = browser.new_page(viewport={'width': 1280, 'height': 900},
                            reduced_motion='no-preference' if animated else 'reduce')
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('response', lambda r: errors.append(r.url) if r.status >= 400 else None)
    page.route('**/*', lambda r: local(r) if r.request.url.startswith(BASE) else r.abort())
    page.goto(ROUTE, timeout=90000)
    page.set_default_timeout(8000)
    page.wait_for_selector('.q-equilibrium')
    page.evaluate('document.fonts.ready')

    def part(key):
        return page.locator(f'[data-eq-part="{key}"]')

    def click(key):
        page.locator(f'[data-eq-act="{key}"]').click()

    def size(width):
        page.set_viewport_size({'width': width, 'height': 850})
        page.evaluate("islandMath.fit()")
        page.evaluate(CHECK)

    if animated:
        click('play')
        page.wait_for_function("document.querySelector('[data-eq-part=time-slider]').value>1")
        click('play')
        tick = part('time-slider').input_value()
        assert 0 < int(tick) < 61
        page.reload()
        assert part('time-slider').input_value() == tick
        click('play')
        click('end')
        click('capture')
        part('volume-slider').fill('2.4')
        click('pick0')
        click('pause')
        page.reload()
        assert part('running').is_visible() and not page.evaluate(STATE + '.operation')
        click('pause')
        click('skip')
        assert page.evaluate(STATE + '.operation.solo')
    else:
        concentration_trace(page)
        click('rate')
        click('cross')
        click('capture')
        assert '浓度相等' in part('status').inner_text()
        for w in (1280, 960, 768, 420, 375, 320):
            size(w)
        click('clue')
        page.reload()
        assert page.evaluate(STATE + '.controls.h1') == 1
        for _ in range(3):
            click('clue')
        click('micro')
        page.evaluate(CHECK)
        part('time-slider').press('Home')
        click('capture')
        assert '未平衡' in part('status').inner_text()
        part('time-slider').press('End')
        click('capture')
        piston_trials(page)
        for _ in range(3):
            click('clue')
        for w in (320, 375, 768, 1024, 1280):
            size(w)
            part('visual').scroll_into_view_if_needed()
            rect = part('visual').bounding_box()
            x = rect['x'] + rect['width'] / 2
            y = rect['y']
            page.mouse.move(x, y + rect['height'] * 60 / 156)
            page.mouse.down()
            page.mouse.move(x, y + rect['height'] * 82.4 / 156, steps=4)
            page.mouse.up()
            assert part('volume-slider').input_value() == '2.4'
        click('pick0')
        assert not page.evaluate(STATE + '.operation.solo')
        page.reload()
        click('restart')
        click('end')
        click('capture')
        part('volume-slider').press('Home')
        click('more')
        click('more')
        click('pick0')
        assert page.evaluate(STATE + '.operation.solo')
        size(320)
        lessons(page)
    assert not errors, errors
    page.close()


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM', '/usr/bin/chromium'))
        run(browser)
        run(browser, animated=True)
        browser.close()
    print('C10-2 passed · 62 time points, 21 volumes, 11 tasks, hints, keyboard, motion, reload, mobile')
