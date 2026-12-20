"""Check the lighthouse's zinc–copper cell, evidence, half-reactions and transfer tasks.

Run python3 tools/quest_cell.py or LIHUAGO_RELEASE=1 python3 tools/quest_cell.py.
The tests serve only local files. The answer checks supplement the manual chemistry review.
"""
import os

from playwright.sync_api import sync_playwright

from exercise_all import BASE, local


OP = BASE + '#/quest/C06-2/2'
STATE = "db.voyages['C06-2']"
ROOM = '.q-cell-room'
PIXEL = """([x,y])=>[...document.querySelector('.q-cell canvas')
          .getContext('2d').getImageData(x,y,1,1).data].slice(0,3)"""
IMAGE = "document.querySelector('.q-cell canvas').toDataURL()"
CHECK = r"""() => {
  const fail=msg=>{throw Error(location.hash+' '+innerWidth+'px '+msg)}
  if(document.documentElement.scrollWidth>innerWidth+1)fail('page overflow')
  if(document.querySelector('.katex-error,.math-error')||islandMath.errors.length)fail('typesetting')
  for(const b of document.querySelectorAll('.q-cell button,.q-cell input')){
    const box=b.getBoundingClientRect()
    if(!box.width)continue
    if(box.left<-1||box.right>innerWidth+1||box.height<35)fail('target '+b.innerText)
  }
  for(const svg of document.querySelectorAll('.q-cell-plate svg,.q-cell-labels')){
    const area=svg.getBoundingClientRect(), boxes=[]
    if(!svg.getAttribute('aria-label'))fail('no diagram title')
    for(const t of svg.querySelectorAll('text')){
      const b=t.getBoundingClientRect()
      if(b.left<area.left-1||b.right>area.right+1||b.top<area.top-1||b.bottom>area.bottom+1)
        fail('clipped '+t.textContent)
      for(const old of boxes)
        if(Math.min(b.right,old.right)-Math.max(b.left,old.left)>1&&
          Math.min(b.bottom,old.bottom)-Math.max(b.top,old.top)>1)
          fail('overlap '+t.textContent)
      boxes.push(b)
    }
  }
}"""

# Work through all of the authored feedback and both figure layers. The ordinary
# exercise log and exam question bank have separate end-to-end tests.
LESSON = r"""([phase,step])=>{
  const id='C06-2', s=bySkill[id], block=islandMissions[id][tripKeys[phase]]
  const need=(ok,msg)=>{if(!ok)throw Error(location.hash+' '+msg)}
  const one=sel=>document.querySelector(sel)
  const press=key=>{
    const b=one('[data-quest="'+key+'"]')
    need(b&&!b.disabled&&b.getClientRects().length,key)
    b.click()
  }
  jump('quest/'+id+'/'+phase+'/'+(step+1))
  const task=block.steps[step], row=tripTask(s,phase,step)
  const text=sel=>islandMath.source(one(sel))
  const expected=review=>{
    const tmp=document.createElement('div')
    tmp.innerHTML=block.figure(step,review)
    return tmp.querySelector('svg').getAttribute('aria-label')
  }
  const picture=review=>{
    need(one('.q-cell-plate svg').getAttribute('aria-label')===expected(review),'wrong evidence')
    cellLayoutCheck()
  }
  function answer(n){
    if(task.options)press('pick'+row.order.indexOf(n))
    else{
      const field=one('#questField')
      field.value=String(n?(phase===4?0.65:2.16):(phase===4?0.64:4.32))
      field.dispatchEvent(new Event('input',{bubbles:true}))
    }
    press('answer')
  }
  need(expected(false)!==expected(true),'no new information upon reveal')
  need(text('#questPrompt')===task.prompt,'prompt')
  picture(false)
  for(const j of (task.options?[1,2]:[1])){
    answer(j)
    need(row.result==='wrong'&&!row.passed,'incorrect promoted')
    need(text('#questFeedback').includes(task.options?task.feedback[j]:task.feedback),'correction')
    picture(false)
    press('adjust')
  }
  for(const hint of task.hints){
    press('hint')
    need(text('#questHints').includes(hint),'missing hint')
  }
  answer(0)
  need(row.passed&&!row.solo&&text('#questFeedback').includes(task.why),'assisted solution')
  picture(true)
  press('retry')
  need(!one('#questHints')&&!one('#questFeedback'),'hints not withdrawn')
  picture(false)
  answer(0)
  need(row.solo&&row.result==='correct','independent retry')
  picture(true)
}"""


def run(browser):
    page = browser.new_page(viewport={'width': 1280, 'height': 920}, reduced_motion='reduce', has_touch=True)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('response', lambda r: errors.append(str(r.status) + ' ' + r.url) if r.status >= 400 else None)
    page.route('**/*', lambda r: local(r) if r.request.url.startswith(BASE) else r.abort())
    page.set_default_timeout(6500)
    page.goto(OP, timeout=90000)
    js = page.evaluate
    scene = page.locator(ROOM)
    device = page.locator('.q-cell')

    def find(key):
        return device.locator('[data-' + key + ']')

    def cup(k):
        return find(f'cup="{k}"')

    def drag(k, side):
        find('part=' + k).drag_to(cup(side))

    def check_off():
        assert device.get_attribute('data-power') == 'off'
        assert not js(STATE + '.operation')
        js(CHECK)

    def size(width):
        page.set_viewport_size({'width': width, 'height': 840})
        js(CHECK)

    check_off()
    assert find('part=m').is_disabled()
    still = js(IMAGE)
    page.wait_for_timeout(230)
    assert js(IMAGE) == still
    # Displacement within the same cup must not drive the external device.
    blue = js(PIXEL, [265, 172])
    clear = js(PIXEL, [95, 172])
    assert blue[2] > blue[0] + 100 and max(clear) - min(clear) < 15
    drag('z', 2)
    assert js(PIXEL, [265, 172])[0] > blue[0]
    assert '析出' in device.locator('[role=status] h3').inner_text()
    check_off()
    drag('z', 1)
    assert js(PIXEL, [265, 172]) == blue
    drag('c', 1)
    assert '没有铜离子' in device.locator('[role=status] h3').inner_text()
    check_off()
    drag('c', 2)
    drag('z', 1)
    for _ in range(4):
        find('tip').click()
    assert js(STATE + '.controls.hinted')
    page.reload()
    assert js(STATE + '.controls.z===1&&' + STATE + '.controls.c===2')
    # Wires plugged in backwards, a missing bridge, and a glass rod all fail.
    drag('m', 2)
    drag('p', 1)
    find('part=b').tap()
    assert '接反' in device.locator('[role=status] h3').inner_text()
    check_off()
    find('part=b').tap()
    cup(1).tap()
    cup(2).tap()
    check_off()
    find('part=d').tap()
    check_off()
    for w in (320, 375, 535, 768, 861, 950, 1200):
        size(w)
    find('part=b').tap()
    assert device.get_attribute('data-power') == 'on'
    assert js(STATE + '.operation.solo===false')
    page.reload()
    size(320)
    find('reset').press('Enter')
    # Insert the salt bridge before either wire this time.
    find('part=b').press('Enter')
    for side in (1, 2, 1, 2):
        cup(side).press('Enter')
    assert js(STATE + '.operation.solo')
    assert device.get_attribute('data-power') == 'on'
    assert '电子经外电路从锌极移向铜极' in scene.locator('[role=img]').get_attribute('aria-label')
    for w in (320, 390, 640, 860, 861, 1024, 1320):
        size(w)
    find('trace="2"').tap()
    assert '外电路电流从铜极流向锌极' in scene.locator('[role=img]').get_attribute('aria-label')
    find('trace="0"').tap()
    gauge = device.locator('input')
    for n in range(9):
        gauge.press('Home' if not n else 'ArrowRight')
        assert find('total').inner_text() == f'{2*n} mmol'
        assert f'{65*n/1000:.3f} g' in find('loss').inner_text()
        assert f'{64*n/1000:.3f} g' in find('gain').inner_text()
        assert js(PIXEL, [95, 172]) == clear
        assert js(PIXEL, [265, 172])[0] == blue[0] + 15*n
    find('cut=b').click()
    assert gauge.is_disabled()
    page.reload()
    assert gauge.is_disabled() and find('total').inner_text() == '16 mmol'
    for bridge, lit in [('m', False), ('b', False), ('m', True)]:
        find('cut=' + bridge).click()
        assert gauge.is_enabled() == lit
    find('motion').click()
    find('film').click()
    page.wait_for_function("document.querySelector('.q-cell input').value>=2")
    find('motion').click()
    frozen = js(IMAGE)
    page.wait_for_timeout(300)
    assert js(IMAGE) == frozen
    find('film').click()
    assert find('total').inner_text() == '16 mmol'
    find('motion').click()
    js("window.lastCell=document.querySelector('.q-cell canvas');jump('quest/C06-2/1')")
    frozen = js('lastCell.toDataURL()')
    page.wait_for_timeout(240)
    assert js('!lastCell.isConnected') and js('lastCell.toDataURL()') == frozen
    assert not errors, errors[:5]
    print('PASS assembly, polarity, salt bridge, reload, touch, drag, keyboard, charge and motion.')

    size(320)
    js('window.cellLayoutCheck=' + CHECK)
    for phase, count in [(1, 1), (3, 2), (4, 3), (5, 4)]:
        for step in range(count):
            js(LESSON, [phase, step])
    assert js("validVoyages(db)&&[1,2,3,4,5].every(n=>tripDone(bySkill['C06-2'],n))")
    assert js('Object.keys(db.answers).length===0 && islandMath.errors.length===0')
    # The operation cannot trust imported arbitrary JSON as circuit state.
    js(STATE + ".controls.z='<img src=bad>';jump('quest/C06-2/2')")
    assert device.get_attribute('data-power') == 'off' and not device.locator('img').count()
    assert not errors, errors[:5]
    page.close()
    print('PASS all ten C06-2 questions, hints, corrections, separate answer layers and untrusted input.')


if __name__ == '__main__':
    with sync_playwright() as pw:
        driver = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'))
        run(driver)
        driver.close()
