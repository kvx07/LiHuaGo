"""Check the four original stories in 复习 with an independent set of solutions.

Run python3 tools/episodes.py with Playwright and Chromium.
All requests use local assets. Set LIHUAGO_RELEASE=1 to test a prepared release.
"""
from contextlib import contextmanager
from tempfile import TemporaryDirectory
import math
import os
import re

from playwright.sync_api import sync_playwright

from exercise_all import BASE, local
from offline import serve


@contextmanager
def test_origin():
    # A service worker registration bypasses the Playwright route intercept.
    # On the packaged release, use a real local origin so script failures
    # (including the worker's) still fail the suite.
    if not os.getenv('LIHUAGO_RELEASE'):
        yield BASE
        return
    with TemporaryDirectory() as folder:
        server, url, _ = serve(folder)
        try:
            yield url
        finally:
            server.shutdown()
            server.server_close()


def keys(variant):
    """Compute reference answers directly from the model assumptions."""
    m, drag, speed, ab, bc, delay = (
        (25, 10, 16, 195, 50, 20) if variant else (20, 8, 18, 225, 120, 40)
    )
    energy = m * speed**2 / 2 - drag * ab
    v_b = math.sqrt(2 * energy / m)
    heat = energy - drag * bc
    brake = heat / (bc - delay)
    levels = (10, 12, 15, 20) if variant else (4, 6, 8, 12)
    peak, light, heater = (1.5, 8, 8) if variant else (1.2, 10, 15)
    emf = 100 * 2 * peak / 10
    voltage = emf / (1 + 2 / light + 2 / heater)
    current = emf / (light + 2)
    f = 0.04 if variant else 0.02
    low = 14 + round(math.log10(1e-38 / (1e-8 if variant else 1e-5)) / 3)
    high = 14 + round(math.log10(1e-11 / (1e-3 if variant else 1e-1)) / 2)
    yield_pct = 100 * (8.70 / (0.1 * 116) if variant else 7.04 / (0.1 * 88))
    return {
        'rail': [[1, 2], f'{2*v_b:g}/2', [levels.index(heat / bc)], f'{heat/1000:g} MJ',
                 f'−{m*v_b*1000:g} N·s', f'{1000*brake:g} N'],
        'grid': [[int(not variant)], f'{emf:g}', f'{voltage:g} V', [1, 0], f'{light*current**2:g}',
                 f'{emf * current * 100 / .80:g} J'],
        'spring': [[1, 2], [1], [1, 2, 1], f'{f * .1 / 2:g} mol', [low - 2, high - 8, 1], [2, 1]],
        'route': [[1], [int(variant)], [2, 0], 'HOOCCH(CH3)2' if variant else 'CH₃—CH₂—COOH',
                  [1], 'CH3CH2OC(=O)CH(CH3)CH3' if variant else 'C2H5COOCH3', f'{yield_pct:g}%'],
    }


START = r"""() => {
  const query = s => document.querySelector(s)
  const need = (ok,msg) => {
    if(!ok)throw Error(location.hash+' '+innerWidth+'px '+(query('#epPrompt')?.textContent||'')+' '+msg)
  }
  const button = op => {
    const node=query('[data-act="episode:'+op+'"]')
    need(node&&!node.disabled,'missing '+op)
    node.click()
  }
  const input = (id,v) => {
    const field=$(id)
    need(field&&!field.disabled,'missing field '+id)
    field.value=v
    field.dispatchEvent(new Event('input',{bubbles:true}))
  }
  const state=()=>db.episodes[args[2]], current=()=>state().forms[state().active]
  const row=()=>current().rows[current().pos]
  const answer = v => {
    if(Array.isArray(v))v.forEach((n,i)=>button('pick:'+i+':'+n))
    else input($('answer')?'answer':'epFormula',v)
  }
  function diagram(){
    const svg=query('.ep-diagram')
    need(svg?.getAttribute('aria-label'),'missing figure')
    need(!/undefined|NaN|Infinity/.test(svg.outerHTML),'bad diagram value')
    const bounds=svg.getBoundingClientRect(),boxes=[]
    for(const text of svg.querySelectorAll('text')){
      const b=text.getBoundingClientRect(), label=text.textContent
      need(b.left>=bounds.left-1&&b.right<=bounds.right+1&&b.top>=bounds.top-1&&b.bottom<=bounds.bottom+1,
        'clipped '+label+' '+[b.left-bounds.left,b.top-bounds.top,b.right-bounds.right,b.bottom-bounds.bottom])
      for(const [other,name] of boxes){
        const w=Math.min(b.right,other.right)-Math.max(b.left,other.left)
        const h=Math.min(b.bottom,other.bottom)-Math.max(b.top,other.top)
        need(w<=1||h<=1,'overlap '+name+' '+label)
      }
      boxes.push([b,label])
    }
    need(boxes.length>0,'empty figure')
  }
  function layout(){
    const root=query('.ep-desk')||query('.ep-shelf')
    need(root,'missing story')
    islandMath.typeset(root)
    if($('modal').open)islandMath.typeset($('modal'))
    need(!islandMath.errors.length&&!query('.katex-error,.math-error'),'math '+JSON.stringify(islandMath.errors[0]))
    need(document.body.scrollWidth<=innerWidth+1&&root.scrollWidth<=root.clientWidth+1,'overflow')
    for(const el of root.querySelectorAll('button,input,textarea,.ep-choice,.ep-ask,.ep-data')){
      const b=el.getBoundingClientRect()
      if(!b.width)continue
      need(b.left>=-1&&b.right<=innerWidth+1,'clipped '+el.outerHTML.slice(0,100))
    }
    if(query('.ep-desk'))diagram()
    need(validEpisodes(db.episodes),'invalid study record')
  }
  function play([answers,assisted]){
    const first=()=>db.activity[ss()+today()+'-scenario']||[0,0]
    const [total,solo]=first()
    if(args[2]!=='rail'||state().active)need(!episodeActive(ss()),'empty visit counted')
    for(const [j,v] of answers.entries()){
      if(j)query('.ep-after .primary').click()
      need(!$('epReply')&&$('epPrompt'),'early solution')
      layout()
      button('check')
      need(!$('epMistake').hidden&&first()[0]===total+j,'empty answer counted')
      if($('epSlider')){
        for(const n of [0, +$('epSlider').max]){
          input('epSlider',n)
          need(row().param===n,'slider position')
          diagram()
        }
      }
      if(assisted){
        if(Array.isArray(v)){
          answer(v)
          for(const [k,right] of v.entries()){
            for(const choice of [...document.querySelectorAll('[data-ep-group="'+k+'"]')]){
              const index=+choice.dataset.epItem
              if(index===right) continue
              button('pick:'+k+':'+index)
              button('check')
              need(row().status==='wrong'&&query('#epMistake p')?.textContent,'no correction')
              diagram()
            }
            button('pick:'+k+':'+right)
          }
        }else{
          if($('answer')){
            for(const bad of ['1 2 J','2₃J','4₈0 kJ','2₀00 N','1₀00 mmol']){
              answer(bad)
              button('check')
              need(!$('epMistake').hidden&&first()[0]===total+j,'invalid number counted '+bad)
            }
          }
          if($('epFormula')){
            for(const bad of ['CH₃CH₂C-O-O-H','(CH-3)2CHCOOH','C3H7COOH','(CH3)2CHCO-O-C-H3','CH³CH²COOH']){
              answer(bad)
              button('check')
              need(row().status==='wrong','malformed formula accepted '+bad)
            }
          }
          answer($('answer')?'-999':'CH3CH2CO-O-C-H3')
          button('check')
          need(row().status==='wrong'&&query('#epMistake p')?.textContent,'no numeric or formula correction')
        }
        for(let n=1;n<=2;n++){
          button('hint')
          need(document.querySelectorAll('#epHints p').length===n&&!$('epReply'),'bad hint level')
          layout()
        }
        button('lookup')
        need(row().reference&&query('#modal[open] .ep-reference .formula'),'principle')
        layout()
        closePop()
      }
      answer(v)
      const active=episodeActive(ss())
      need(active&&active.act==='go:'+location.hash.slice(2)&&active.when>0,'missing continuation')
      if(assisted&&j===0){
        button('reveal')
        need($('modal').open&&!$('epReply'),'solution before confirmation')
        button('study')
        need(row().status==='studied','assisted status')
      }else{
        button('check')
        need(row().status==='solved','not accepted '+v)
      }
      need($('epReply')&&!!query('#epReply li'),'missing steps')
      need(query('#epReply h3').textContent.includes('独立答对')===!assisted,'bad score')
      need(first()[0]===total+j+1&&first()[1]===solo+(assisted?0:j+1),'duplicate or missing activity')
      layout()
    }
    need(!episodeActive(ss()),'complete visit suggested')
    button('summary')
    need(queryAllOutcomes()===answers.length,'missing report')
    layout()
    function queryAllOutcomes(){return document.querySelectorAll('.ep-outcome').length}
  }
  function replay(){
    const before=JSON.stringify(db.activity),values=[]
    const snap=()=>{
      diagram()
      values.push([current().replay,$('epReading').textContent])
    }
    if($('epReplaySlider')){
      for(let n=0;n<=+$('epReplaySlider').max;n++){
        input('epReplaySlider',n)
        snap()
      }
    }else for(const k of args[2]==='grid'?[1,0,1,0]:[0,1,2]){
      button('trial:'+k)
      snap()
    }
    need(before===JSON.stringify(db.activity),'replay updated mark')
    layout()
    return values
  }
  window.epProbe={button,input,answer,state,current,row,need,layout,play,replay}
}"""


def check_replay(page, key, variant):
    trial = dict(page.evaluate('epProbe.replay()'))
    if key == 'rail':
        distance, start, end = (195, 16, 25) if variant else (225, 18, 35)
        assert len(trial) == end + 1
        for t, text in trial.items():
            x, speed = map(float, re.findall(r'\d+(?:\.\d+)?', text))
            assert math.isclose(speed, start - .4 * min(t, 15) - max(t - 15, 0) * (1 if variant else .6))
            assert math.isclose(x, (start + speed) * t / 2 if t <= 15 else
                                distance + (start - 6 + speed) * (t - 15) / 2)
    elif key == 'grid':
        assert len(trial) == 4
        emf, lamp, heater = (30, 8, 8) if variant else (24, 10, 15)
        for k, text in trial.items():
            u, i = map(float, re.findall(r'\d+(?:\.\d+)?', text)[:2])
            assert abs(emf - 2 * i - u) < .0002, text
            assert abs(u * ((k & 1) / lamp + (k >> 1) / heater) - i) < .0002
            assert ('触发欠压' in text) == (k == 3)
    elif key == 'spring':
        assert len(trial) == 15
        for ph, text in trial.items():
            concentration = min(.04 if variant else .02, 1e-38 / (10 ** (ph - 14))**3)
            amount = text.split(' 为 ')[1].split()[0].translate(str.maketrans('⁻⁰¹²³⁴⁵⁶⁷⁸⁹', '-0123456789'))
            amount = 10 ** int(amount[2:]) if amount.startswith('10-') else float(amount)
            assert math.isclose(amount, concentration), text
            assert ('尚未饱和' in text) == (ph < (10 if variant else 9))
    else:
        assert '羰基' in trial[0] and '进入水' in trial[1] and '单键氧' in trial[2]
    return len(trial)


def action(page, op):
    page.evaluate('k=>epProbe.button(k)', op)


def launch(page, key):
    sub = 'P' if key in {'rail', 'grid'} else 'C'
    path = f'review/{sub}/story/{key}'
    page.evaluate('u=>jump(u)', path)
    page.evaluate("""()=>{
      epProbe.layout()
      document.querySelector('.ep-return').click()
      epProbe.need(route==='review'&&!args.length,'wrong return')
      epProbe.layout()
    }""")
    page.locator('#reviewTopics > summary').click()
    page.locator(f'[data-act="go:{path}"]').click()
    page.evaluate('epProbe.layout()')


def draft(page):
    # A fresh visit can be resumed after a slider move, calculation or note.
    launch(page, 'rail')
    action(page, 'quiet')
    assert page.locator('.ep-scene').count() == 0
    action(page, 'quiet')
    action(page, 'to:1')
    action(page, 'inspect')
    assert page.locator('#paperSheet .source-img').count() == 1
    assert page.evaluate("episodeActive('P')===null")
    page.locator('#modal [data-tool="grid"]').click()
    pad = page.locator('#paperSheet').bounding_box()
    page.mouse.move(pad['x'] + 20, pad['y'] + 20)
    page.mouse.down()
    page.mouse.move(pad['x'] + 110, pad['y'] + 70, steps=6)
    page.mouse.up()
    page.locator('#modal .sheet-tip button').click()
    page.locator('#epSlider').focus()
    page.keyboard.press('ArrowLeft')
    page.locator('#answer').fill('24')
    page.locator('[data-act="numkey:fraction"]').click()
    page.locator('#epNotes summary').click()
    page.locator('#epNote').fill('v² </textarea><em id="untrusted">')
    action(page, 'symbol:1')
    action(page, 'material')
    assert page.locator('.ep-material').is_visible()
    page.keyboard.press('Escape')
    page.reload()
    page.evaluate(START)
    assert page.evaluate(r"""()=>{
      epProbe.layout()
      return epProbe.current().pos===1&&epProbe.row().param===224&&
        $('answer').value==='24/'&&$('epNote').value.includes('</textarea>')&&
        !$('untrusted')&&epProbe.current().scratch[1].grid[0][1].length>=4&&
        episodeActive('P').act==='go:review/P/story/rail'
    }""")
    action(page, 'to:0')
    page.evaluate("""()=>{
      const {button,need}=epProbe
      button('pin')
      need(document.querySelector('.ep-drawing.pinned'),'pin')
      button('pin')
      button('issue')
      const link=new URL(document.querySelector('#modal a').href)
      need(link.hostname==='github.com'&&link.searchParams.get('body').includes('rail-A-1'),'issue link')
      closePop()
    }""")


def archives(page):
    page.evaluate("""()=>{
      const {need}=epProbe
      const copy=()=>JSON.parse(JSON.stringify(db))
      const data=copy()
      need(validEpisodes(undefined)&&validEpisodes({})&&validEpisodes(data.episodes),'restore')
      reviewBackup({app:'LiHuaGo',version:1,data})
      need($('modal').open&&document.querySelector('[data-act="applyBackup"]'),'backup')
      closePop()
      for(const invalid of [null,[],{alien:{}},{rail:{}},JSON.parse('{"__proto__":{}}')]){
        need(!validEpisodes(invalid),'unsupported record')
      }
      for(const corrupt of [
        f=>f.pos=99, f=>f.rows[0].v[1]=99,f=>f.rows[1].param=226,
        f=>f.rows[0].note='x'.repeat(1001),f=>f.replay=40,
        f=>f.scratch[1]={grid:[[0,[1001,0]]],figure:[]},f=>f.rows[1].v='12.4'
      ]){
        const sample=copy().episodes
        corrupt(sample.rail.forms[0])
        need(!validEpisodes(sample),'unsafe '+corrupt)
      }
      need(episodeEvidence(bySkill['C11-5']).some(e=>e.href==='review/C/story/spring'),'skill evidence')
      need(!Object.keys(db.answers).length,'unexpected course marks')
      jump('review/C/story/unknown')
      need(document.querySelector('[data-act="go:review"]'),'unknown route')
    }""")


def main():
    errors = []
    with test_origin() as url, sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'),
                                     args=['--no-sandbox'])
        page = browser.new_page(viewport={'width': 320, 'height': 780}, reduced_motion='reduce')
        page.set_default_timeout(8000)
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('console', lambda e: errors.append(e.text) if e.type == 'error' else None)
        if url == BASE:
            page.route('**/*', local)
        page.goto(url + '#/review')
        page.evaluate(START)
        draft(page)
        trials = 0
        for key in keys(False):
            for variant in (False, True):
                alt = int(variant)
                page.set_viewport_size({'width': 1152 if variant else 320, 'height': 825})
                if variant:
                    action(page, 'swap')
                else:
                    launch(page, key)
                assert page.evaluate('epProbe.state()?.active??0') == alt
                page.evaluate('a=>epProbe.play(a)', [keys(variant)[key], False])
                trials += check_replay(page, key, variant)
            page.set_viewport_size({'width': 768, 'height': 840})
            action(page, 'restart')
            page.keyboard.press('Escape')
            assert page.locator('.ep-summary').is_visible()
            action(page, 'restart')
            action(page, 'confirm')
            page.evaluate('a=>epProbe.play(a)', [keys(True)[key], True])
            action(page, 'swap')
            assert page.locator('.ep-summary').is_visible()
            print(key, 'complete', flush=True)
        archives(page)
        assert not errors, errors[:8]
        browser.close()
    print(f'4 stories, 50 independent answers, 25 corrections or guided solutions, {trials} replay states passed')


if __name__ == '__main__':
    main()
