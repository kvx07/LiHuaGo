"""Exercise the bridge delivery and all eleven learning steps in local Chromium.

Run python3 tools/quest_flight.py or LIHUAGO_RELEASE=1 python3 tools/quest_flight.py.
The oracle compares measured positions against a separate kinematic calculation.
"""
import os
from datetime import datetime, timedelta, timezone

from playwright.sync_api import sync_playwright

from exercise_all import BASE, local


MISSION = BASE + '#/quest/P05-2/'
CONTROL = '.q-flight-operation'
STATE = "db.voyages['P05-2']"
SELECT = '[data-flight="{}"]'


LAYOUT = r"""() => {
  if(document.documentElement.scrollWidth>innerWidth+1)throw Error('overflow '+location.hash)
  if(islandMath.errors.length||document.querySelector('.katex-error'))throw Error('math '+location.hash)
  for(const svg of document.querySelectorAll('.q-flight svg[data-ink]')){
    const rect=svg.getBoundingClientRect(), prev=[]
    for(const text of svg.querySelectorAll('text')){
      const b=text.getBoundingClientRect()
      if(b.left<rect.left-1||b.right>rect.right+1||b.top<rect.top-1||b.bottom>rect.bottom+1)
        throw Error('clipped '+text.textContent)
      for(const a of prev){
        if(Math.min(a.right,b.right)>Math.max(a.left,b.left)+1 &&
           Math.min(a.bottom,b.bottom)>Math.max(a.top,b.top)+1)throw Error('overlap '+text.textContent)
      }
      prev.push(b)
    }
  }
}"""

# The cart is initially at rest, then rolls at constant speed. Test both ends of
# each time interval, every available input, and all 81 frames of a winning run.
SWEEP = r"""phase=>{
  const root=document.querySelector('.q-flight-operation')
  const get=k=>root.querySelector('[data-flight="'+k+'"]')
  const set=(k,v)=>{
    const n=get(k)
    n.value=v
    n.dispatchEvent(new Event('input',{bubbles:true}))
    n.dispatchEvent(new Event('change',{bubbles:true}))
  }
  const settings=phase===2?Array.from({length:9},(_,i)=>i/5):Array.from({length:13},(_,i)=>i+6)
  const hit=[]
  for(const value of settings){
    const check=(flag,reason)=>{if(!flag)throw Error([phase,value,reason].join(' / '))}
    const speed=phase===2?14:value
    const xCar=t=>[19.2,28.8-4*Math.max(t-.4,0),18.4+4*Math.max(t-value,0)][phase]
    const error=1.6*speed-xCar(1.6)
    const success=Math.abs(error)<1e-8
    set('setting',value)
    get('launch').click()
    check(root.dataset.state==='landed','reduced motion')
    check(get('message').dataset.hit===String(success),'win check')
    if(success)hit.push(value)
    else check(get('message').innerText.includes(error<0?'偏左':'偏右'),'wrong miss direction')
    for(let frame=0;frame<=80;frame+=success?1:10){
      set('timeline',frame)
      const t=frame/50,x=speed*t,y=5*t*t
      for(const [i,real] of [t,x,y,xCar(t)].entries()){
        const shown=Number.parseFloat(get('m'+i).textContent)
        check(Math.abs(shown-real)<.00501,[t,i,shown,real].join(','))
      }
      if(!success||frame%20)continue
      // The actual canvas must move, including a comparison ball with the
      // same vertical motion. The trolley and package centres agree at impact.
      const c=root.querySelector('canvas').getContext('2d')
      const pixel=(a,b)=>c.getImageData(Math.round(a),Math.round(b),1,1).data
      const cargo=pixel(74+9*x,50+9*y),ball=pixel(48,50+9*y)
      const receiver=pixel(74+9*xCar(t),181)
      check(cargo[0]>240&&cargo[1]>230&&cargo[2]>190,'missing box')
      check(ball[2]>ball[0]+100&&ball[1]>150,'missing ball')
      check(receiver[1]>150&&(receiver[0]>225||receiver[2]>180),'missing receiver')
      if(frame===80){
        const track=root.querySelector('path[d*="Q"]')
        const point=track.getPointAtLength(track.getTotalLength()/2)
        const time=(point.x-74)/(9*speed)
        check(Math.abs(point.y-(50+45*time*time))<.02,'trajectory')
      }
    }
  }
  return hit
}"""


def operations(page):
    def btn(key):
        return page.locator(SELECT.format(key))

    page.goto(MISSION + '2')
    assert not btn('motion').is_visible()
    assert not btn('tip').is_visible()
    assert not btn('message').is_visible()
    assert not btn('reel').is_visible()
    # A device preference can change while the same operation is open.
    # The toggle must become available again without resetting the answer.
    original = btn('setting').input_value()
    page.emulate_media(reduced_motion='no-preference')
    btn('motion').wait_for(state='visible')
    page.emulate_media(reduced_motion='reduce')
    btn('motion').wait_for(state='hidden')
    assert btn('setting').input_value() == original
    page.evaluate(LAYOUT)
    assert page.evaluate(SWEEP, 0) == [12]
    assert not page.evaluate(STATE + '.operation')
    btn('setting').fill('12')
    btn('launch').click()
    btn('back').click()
    assert btn('m0').text_content() == '1.20 s'
    btn('forward').click()
    assert btn('m0').text_content() == '1.60 s'
    btn('launch').click()
    assert page.locator(CONTROL).get_attribute('data-phase') == '1'
    btn('more').click()
    btn('setting').press('ArrowRight')
    btn('launch').click()
    assert '偏左 1.6 m' in btn('message').inner_text()
    assert not page.evaluate(STATE + '.operation')
    for n in range(1, 4):
        btn('hint').click()
        assert f'{n} / 3' in btn('tip').inner_text()
    page.locator('#exerciseSetup').click()
    page.locator('[data-act="tripMode:focus"]').click()
    assert btn('setting').input_value() == '14'
    page.reload()
    assert page.evaluate(STATE + '.controls.assisted')
    assert page.locator(CONTROL).get_attribute('data-phase') == '1'
    assert btn('setting').input_value() == '14'
    assert page.evaluate(SWEEP, 1) == [15]
    assert page.evaluate(STATE + '.operation.solo') is False
    assert page.locator('#questExit .done').count() == 1
    btn('swap').click()
    page.evaluate(LAYOUT)
    assert page.evaluate(SWEEP, 2) == [.6]
    btn('setting').fill('0.6')
    btn('launch').click()
    assert '22.40 m' == btn('m3').text_content()
    page.locator('#exerciseSetup').click()
    page.locator('[data-act="tripMode:sprint"]').click()
    page.goto(MISSION + '2')
    assert page.locator(CONTROL).get_attribute('data-phase') == '2'
    assert btn('setting').input_value() == '0.6'
    page.evaluate(LAYOUT)


# Deliberately try each misconception, then a guided answer, then a fresh
# independent attempt. Capture each initial diagram before any feedback.
LESSON = r"""([phase,i])=>{
  const id='P05-2', topic=bySkill[id], block=islandMissions[id][tripKeys[phase]]
  const step=block.steps[i], row=tripTask(topic,phase,i)
  const check=(ok,msg)=>{if(!ok)throw Error(location.hash+' '+msg)}
  const node=s=>document.querySelector(s)
  const source=s=>islandMath.source(node(s))
  const picture=()=>node('.q-flight svg').innerHTML
  const click=k=>{
    const el=node('[data-quest="'+k+'"]')
    check(el&&!el.disabled,k)
    el.click()
  }
  const answer=index=>{
    if(step.options)click('pick'+row.order.indexOf(index))
    else{
      const input=node('#questField')
      input.value=index?'999':['','6','3/4','3.20'][i]
      input.dispatchEvent(new Event('input',{bubbles:true}))
    }
    click('answer')
  }
  check(source('#questPrompt')===step.prompt,'prompt')
  const initial=picture()
  check(!node('#questFeedback')&&!node('#questHints'),'premature feedback')
  for(const j of step.options?[1,2]:[1]){
    answer(j)
    check(row.result==='wrong'&&!row.passed,'wrong grade')
    check(source('#questFeedback').includes(step.options?step.feedback[j]:step.feedback),'misconception')
    check(initial===picture(),'premature reveal')
    click('adjust')
  }
  for(const tip of step.hints){
    click('hint')
    check(source('#questHints').includes(tip),'hint order')
  }
  answer(0)
  check(row.passed&&!row.solo&&source('#questFeedback').includes(step.why),'explanation')
  check(initial!==picture(),'solution diagram')
  click('retry')
  check(initial===picture(),'retry leaks solution')
  answer(0)
  check(row.solo,'independent answer')
}"""


def lessons(page):
    for phase, count in [(1, 1), (3, 2), (4, 4), (5, 4)]:
        for step in range(count):
            page.evaluate("s=>jump('quest/P05-2/'+s)", f'{phase}/{step + 1}')
            page.evaluate(LAYOUT)
            page.evaluate(LESSON, [phase, step])
            page.evaluate(LAYOUT)
            if phase == 1:
                page.locator('.artboard .enlarge').click()
                assert page.locator('#paperSheet .q-flight-poster').is_visible()
                page.keyboard.press('Escape')


def animation(page):
    clock = datetime(2026, 12, 20, 8, 0, tzinfo=timezone.utc)
    page.clock.install(time=clock)
    page.goto(MISSION + '2')
    page.clock.pause_at(clock + timedelta(minutes=5))
    def click(key):
        page.locator(SELECT.format(key)).evaluate('el=>el.click()')

    def state():
        return page.locator(CONTROL).get_attribute('data-state')

    def time():
        return page.locator(SELECT.format('m0')).text_content()

    click('motion')
    click('more')
    click('more')
    click('launch')
    page.clock.run_for(350)
    assert state() == 'playing' and 0 < float(time().split()[0]) < .4
    click('launch')
    paused = time()
    page.clock.run_for(3000)
    assert state() == 'paused' and time() == paused
    click('launch')
    page.clock.run_for(1500)
    assert state() == 'landed'
    click('launch')
    for _ in range(3):
        click('more')
    click('launch')
    click('skip')
    assert page.evaluate(STATE + '.operation.solo') is True
    click('launch')
    page.evaluate("jump('quest/P05-2/1')")
    page.clock.run_for(2000)
    assert not page.locator(CONTROL).count()
    page.evaluate(LAYOUT)


def main():
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'))
        for reduced, width in [(True, 320), (False, 1220)]:
            page = browser.new_page(viewport={'width': width, 'height': 960},
                                    reduced_motion='reduce' if reduced else 'no-preference')
            page.route(BASE + '**', local)
            page.set_default_timeout(10000)
            page.set_default_navigation_timeout(45000)
            page.on('pageerror', lambda error: errors.append(str(error)))
            if reduced:
                operations(page)
                lessons(page)
            else:
                animation(page)
            assert not errors, errors
            page.close()
        browser.close()
    print('P05-2 OK. 35 input settings, frame positions, replay, animation, progress and 11 lessons.')


if __name__ == '__main__':
    main()
