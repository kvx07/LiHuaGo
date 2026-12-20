"""Exercise the P04-3 conveyor mission in Chromium, using local assets only."""
import os
from datetime import datetime, timedelta, timezone

from playwright.sync_api import sync_playwright

from exercise_all import BASE, local


URL = BASE + '#/quest/P04-3/2'

# Motor magnitude, time on belt, signed exit velocity, total sliding distance.
# Forward x=t+t² until matching, then x grows at constant speed. In reverse,
# x=4t-t² until matching, with a turn at t=2 and a possible return before match.
CASES = [
    [(1, 6, 1, 0), (2, 3.125, 2, .25), (3, 7/3, 3, 1), (4, 2.0625, 4, 2.25),
     (5, 2, 5, 4), (6, 2, 5, 6), (7, 2, 5, 8)],
    [(1, 6.25, -1, 6.25), (2, 4.5, -2, 9), (3, 49/12, -3, 12.25),
     (4, 4, -4, 16), (5, 4, -4, 20), (6, 4, -4, 24), (7, 4, -4, 28)],
]

HELPERS = r"""
  const need=(ok,what)=>{if(!ok)throw Error(location.hash+' @'+innerWidth+' '+what)}
  const q=n=>document.querySelector('[data-qb="'+n+'"]')
  const click=n=>{
    const el=q(n)
    need(el&&!el.disabled&&el.getClientRects().length,'unavailable '+n)
    el.click()
  }
  const slide=(name,v)=>{
    const el=q(name)
    el.value=v
    for(const type of ['input','change'])el.dispatchEvent(new Event(type,{bubbles:true}))
  }
  const val=n=>parseFloat(q(n).textContent.replace('−','-'))
  const eq=(name,v,eps=.0051)=>need(Math.abs(val(name)-v)<eps,name+' '+val(name)+' expected '+v)
  const next=()=>new Promise(resolve=>requestAnimationFrame(resolve))
  function layout() {
    need(document.documentElement.scrollWidth<=innerWidth+1,'page width')
    need(!islandMath.errors.length&&!document.querySelector('.katex-error,.math-error'),'typesetting')
    const root=document.querySelector('.q-belt'),bounds=root.getBoundingClientRect()
    for(const el of root.querySelectorAll('button,input,svg,output,.qb-readings b')) {
      const r=el.getBoundingClientRect()
      need(!r.width||r.left>=bounds.left-1&&r.right<=bounds.right+1,'clipped '+el.tagName)
    }
    for(const svg of root.querySelectorAll('svg[data-ink]')) {
      const frame=svg.getBoundingClientRect()
      if(!frame.width)continue
      need(svg.getAttribute('aria-label')&&!/NaN|Infinity|undefined/.test(svg.outerHTML.replace(/data:image[^"]+/g,'')),'invalid diagram')
      const k=frame.width/svg.viewBox.baseVal.width
      const labels=Array.from(svg.querySelectorAll('text'),el=>[el.textContent,el.getBoundingClientRect()])
      for(const [i,[text,a]] of labels.entries()) {
        need(Math.max(frame.left-a.left,a.right-frame.right,frame.top-a.top,a.bottom-frame.bottom)<k,'cropped '+text)
        for(const [other,b] of labels.slice(i+1)) {
          const dx=Math.min(a.right,b.right)-Math.max(a.left,b.left)
          const dy=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)
          need(dx<=1.1*k||dy<=1.5*k,'overlap '+text+' '+other)
        }
      }
    }
  }
"""

PHYSICS = 'async cases=>{' + HELPERS + r"""
  let samples=0
  for(const [back,rows] of cases.entries()) {
    click(back?'back':'forward')
    for(const [speed,end,vOut,slip] of rows) {
      slide('setting',speed)
      await next()
      const y=q('setting').getBoundingClientRect().top
      need(q('review').hidden&&!q('result').textContent,'premature answer')
      eq('t',0);eq('x',0);eq('v',back?4:1)
      click('launch')
      await next()
      eq('t',end);eq('v',vOut);eq('x',back?0:6)
      need(Math.abs(q('setting').getBoundingClientRect().top-y)<1,'control shift')
      need(q('result').classList.contains('qb-success')===(speed===(back?2:5)),'verdict '+speed)
      need(q('sync').hidden===(back?speed>=4:speed===1||speed>=5),'co-motion button')
      for(const view of ['velocity','position','port']) {
        click(view)
        if(view==='velocity'){
          q('heat').open=true
          await next()
          need(q('note').textContent.includes(slip+' m'),'relative displacement '+slip)
          const heat=islandMath.source(q('heat-example'))
          need(slip?heat.includes('='+2*slip+'\\,\\mathrm J'):heat.includes('没有滑动'),'heat '+heat)
        }
        layout()
        if(back) {
          click('turn');eq('t',2);eq('v',0);eq('x',4)
          need(q('force').textContent==='摩擦向左','friction at turn')
        }
        if(!q('sync').hidden) {
          click('sync');eq('v',back?-speed:speed)
          eq('x',back?4-speed**2/4:(speed**2-1)/4)
          need(q('force').textContent==='摩擦为零','friction at co-motion')
        }
        for(const i of [0,100,210,360,428,500,633,715,820,930,1000]) {
          slide('seek',i)
          eq('t',end*i/1000,.016)
          const t=val('t')
          const ts=Math.min(t,back?(4+speed)/2:(speed-1)/2)
          eq('v',back?4-2*ts:1+2*ts,.016)
          eq('x',back?4*ts-ts**2-speed*(t-ts):ts+ts**2+speed*(t-ts),.036)
          samples++
        }
      }
    }
  }
  return samples
}"""

TEACHING = 'async ()=>{' + HELPERS + r"""
  const site=islandMissions['P04-3']
  const task=n=>document.querySelector('[data-quest="'+n+'"]').click()
  const art=()=>document.querySelector('.quest-illustration svg[data-ink]').getAttribute('aria-label')
  let checked=0
  for(const [n,key] of [[1,'observe'],[3,'discover'],[4,'derive'],[5,'guide']]) {
    const block=site[key]
    for(const [i,step] of block.steps.entries()) {
      jump('quest/P04-3/'+n+'/'+(i+1))
      const row=db.voyages['P04-3'].tasks[n+'.'+i]
      const before=art()
      need(step.hints.length===3&&before,'missing hints or diagram')
      await next()
      layout()
      if(step.options) {
        task('pick'+row.order.indexOf(1))
        task('answer')
        need(row.result==='wrong'&&art()===before,'revealed on error')
        need(islandMath.source(document.querySelector('#questFeedback p'))===step.feedback[1],'feedback')
        task('adjust')
      }
      for(let j=0;j<3;j++)task('hint')
      need(document.querySelectorAll('#questHints p').length===3&&art()===before,'hint layers')
      if(step.options) task('pick'+row.order.indexOf(0))
      else {
        const field=document.querySelector('#questField')
        field.value=({'4.1':6,'5.2':8,'5.3':1.41})[n+'.'+i]
        field.dispatchEvent(new Event('input',{bubbles:true}))
      }
      task('answer')
      await next()
      need(row.result==='correct'&&!row.solo&&art()!==before,'review diagram')
      layout()
      checked++
    }
  }
  return checked
}"""


def open_page(browser, errors, width, reduced):
    page = browser.new_page(viewport={'width': width, 'height': 920},
                            reduced_motion='reduce' if reduced else 'no-preference')
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*', lambda r: local(r) if r.request.url.startswith(BASE) else r.abort())
    return page


def playback(browser, errors):
    page = open_page(browser, errors, 1280, False)
    start = datetime(2026, 3, 1, tzinfo=timezone.utc)
    page.clock.install(time=start)
    page.goto(URL, timeout=60000)
    page.clock.pause_at(start + timedelta(hours=1))
    button = lambda name: page.locator('[data-qb="' + name + '"]')
    click = lambda name: button(name).evaluate('el=>el.click()')
    click('launch')
    page.clock.run_for(600)
    click('launch')
    paused = button('t').text_content()
    assert .55 < float(paused.split()[0]) < .62, paused
    page.clock.run_for(1000)
    assert button('t').text_content() == paused
    click('skip')
    assert button('result').locator('b').text_content() == '共速太早'
    click('zero')
    button('seek').press('ArrowRight')
    assert button('t').text_content() == '0.05 s'
    click('more')
    click('more')
    click('launch')
    page.evaluate("jump('quest/P04-3/3')")
    page.clock.run_for(3000)
    assert not page.evaluate("db.voyages['P04-3'].operation")
    page.close()


def progress(page):
    button = lambda name: page.locator('[data-qb="' + name + '"]')
    operation = lambda: page.evaluate("db.voyages['P04-3'].operation")
    assert button('skip').is_hidden()
    for key in ['back', 'less', 'less', 'hint', 'launch']:
        button(key).click()
    assert not operation() and button('result').locator('b').text_content() == '回收成功'
    button('forward').click()
    assert button('hints').is_hidden()
    for key in ['hint', 'hint', 'hint', 'more']:
        button(key).click()
    page.reload(timeout=60000)
    assert button('hints').locator('p').count() == 3
    assert button('setting').input_value() == '4'
    button('setting').press('ArrowRight')
    button('launch').click()
    assert operation()['solo'] is False
    button('launch').click()
    assert button('review').is_hidden()
    page.reload(timeout=60000)
    assert button('hints').is_hidden() and button('setting').input_value() == '3'
    for key in ['more', 'more', 'launch']:
        button(key).click()
    assert operation()['solo'] is True


def main():
    errors = []
    with sync_playwright() as pw:
        br = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'),
                                args=['--no-sandbox', '--disable-background-networking'])
        playback(br, errors)
        for width in (320, 1320):
            page = open_page(br, errors, width, True)
            page.goto(URL, timeout=60000)
            if width == 320:
                progress(page)
            page.evaluate('()=>document.fonts.ready')
            samples = page.evaluate(PHYSICS, CASES)
            tasks = page.evaluate(TEACHING)
            assert (samples, tasks) == (462, 11)
            print(f'P04-3 at {width}px: {samples} samples, {tasks} illustrated questions')
            page.close()
        br.close()
    assert not errors, errors


if __name__ == '__main__':
    main()
