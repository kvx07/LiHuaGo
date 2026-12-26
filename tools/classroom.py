"""Check the complete basic lesson, example and low-stakes feedback in a browser.

python3 tools/classroom.py
LIHUAGO_RELEASE=1 python3 tools/classroom.py
python3 tools/classroom.py --url https://kvx07.github.io/LiHuaGo/
Uses temporary profiles. Checks presentation and state, not student learning.
"""
import argparse
import os
from playwright.sync_api import sync_playwright
from exercise_all import BASE, local

# Test both choices, not just the passing path. Compare the actual typeset
# copy, including the equation source, to each lesson's own authoring data.
CHECK = r"""ids => {
  const issues=[]
  for(const id of ids){
    const need=(ok,msg)=>{ if(!ok) issues.push(id+' '+msg) }
    const one=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
    const source=node=>islandMath.source(node)
    db=initial()
    db.subject=id[0]
    jump('lesson/'+id,true)
    const n=notes[id], c=n.classroom
    const terms=all('.class-term'), steps=all('.class-steps li')
    const bounds=el=>el.getBoundingClientRect()
    const visible=el=>bounds(el).height>0 && bounds(el).width>0
    const figure=one('.teachingfig')
    islandMath.typeset($('preview'))
    islandMath.fit()
    need($('classProof').hidden && !one('.class-fold[open]'),'unexpected material before the lesson')
    need(one('.class-layout h2').getBoundingClientRect().bottom<innerHeight,'opening below viewport')
    need(source(one('.class-copy header p'))===c.scene && source(one('.class-copy h2'))===c.headline,'opening')
    need(terms.length===c.concepts.length && terms.every((term,i)=>visible(term) &&
      source(term.querySelector('h3'))===c.concepts[i][0] && source(term.querySelector('p'))===c.concepts[i][1]),'concepts')
    need(visible(figure) && visible(figure.querySelector('svg[role=img]')),'teaching diagram')
    if(innerWidth<=800){
      const a=c.figureAfter
      need(bounds(terms[a-1]).bottom<=bounds(figure).top+1,'diagram before its definition')
      need(bounds(figure).bottom<=bounds(terms[a]||one('.class-board')).top+1,'diagram after the next topic')
      need(bounds(terms.at(-1)).bottom<=bounds(one('.class-board')).top+1,'board collision')
    }
    need(source(one('.class-board strong'))===c.board[0] && source(one('.class-board p'))===c.board[1],'board')
    need(source(one('.class-stem'))===n.example && !one('#worked .solution'),'example or duplicate solution')
    need(!one('.class-after').open && !visible(one('.class-proceed')),'competing actions before attempt')
    need(visible(one('.reading-nav [data-act^="checkStart:"]')) && visible(one('.skip-check')),'missing practice shortcut')
    need(steps.length===3 && steps.every((li,i)=>visible(li) && source(li.querySelector('h3'))===c.steps[i][0] &&
      source(li.querySelector('p'))===c.steps[i][1]),'walkthrough')
    need(source($('classPrompt'))===c.quiz[0] && !$('classReply').textContent.trim(),'answer leaked or wrong prompt')
    need(all('.class-choice').length===2 && all('.class-choice').every(visible),'choice count')
    const overflow=label=>{
      const root=document.documentElement
      need(root.scrollWidth<=innerWidth+1,label+' page too wide '+root.scrollWidth)
      const math=all(':is(.class-copy,.class-board,.class-example,.class-try) .math-inline')
      for(const el of math){
        if(!visible(el)) continue
        const r=bounds(el)
        need(r.x>=-1 && r.right<=innerWidth+1 && !el.classList.contains('math-scroll'),label+' equation '+source(el))
      }
    }
    const noGrade=()=>!db.history.length && ['answers','memory','activity','voyages','recitals','seen','runs']
      .every(key=>!Object.keys(db[key]).length)
    for(const ok of [false,true]){
      const button=one('.class-choice[data-act$=":'+Number(ok)+'"]')
      need(!button.disabled && source(button.querySelector('span'))===c.quiz[ok?1:2],'option')
      button.click()
      need(button.getAttribute('aria-pressed')==='true' && all('.class-choice').every(b=>b.disabled),'double submission')
      need($('classReply').className===(ok?'class-right':'class-wrong') && source(one('#classReply p'))===c.quiz[3],'feedback')
      need(noGrade() && validScratch(db.scratch),'practice state changed by reading')
      need(db.scratch[id]?.page===(ok?'practice':'revisit'),'bookmark')
      if(innerWidth===390){
        // Compare the two authored options with the same typesetting. A
        // formula itself contains many nested visual and accessible spans.
        const order=()=>JSON.stringify(all('.class-choice').map(b=>[b.dataset.act,source(b.querySelector('span'))]))
        const snapshot=order(), stamp=db.scratch[id].touched
        render(false)
        islandMath.typeset($('preview'))
        need(order()===snapshot,'option order changed after redraw')
        need(source(one('.class-choice[aria-pressed=true] span'))===c.quiz[ok?1:2],'restored selection')
        need(source(one('#classReply p'))===c.quiz[3] && noGrade() && db.scratch[id].touched===stamp,'feedback resubmitted')
      }
      islandMath.fit()
      overflow(ok?'correct':'retry')
      if(!ok){
        need(!visible(one('.class-proceed')) && !visible(one('.class-skip.quick')) && !visible(one('.skip-check')),'competing activity on an error')
        one('[data-act="revisitClass"]').click()
        const pin=one('.class-focus')
        const linked=c.quiz[4]==='板书'?one('.class-board'):c.quiz[4]==='例题'?$('worked'):
          all('.class-term').find(t=>source(t.querySelector('h3'))===c.quiz[4])
        need(visible(pin) && pin===linked && pin.contains($('backToQuiz')),'wrong review target')
        need(!Array.from(pin.querySelectorAll('.class-forward')).some(visible),'duplicate return from review')
        need(document.documentElement.scrollWidth<=innerWidth+1,'reminder width')
        $('backToQuiz').click()
        need(!one('.class-focus') && !$('backToQuiz') && db.scratch[id]?.page==='tryIt','release focus')
        need(visible(one('#worked .class-forward')),'normal example link not restored')
        need(!one('#classReply p') && all('.class-choice').every(b=>!b.disabled && b.getAttribute('aria-pressed')==='false'),'retry')
      }
    }
    need(one('#tryIt .primary')?.dataset.act==='learn:'+id && visible(one('#tryIt .primary')),'practice link')
    need(!visible(one('.skip-check')) && visible(one('.class-skip.quick')) && all('#tryIt button:not([disabled])').filter(visible).length===1,'ambiguous follow-up')
    need(!one('.katex-error,.math-error') && !islandMath.errors.length,'math rendering')
    // Upgrade a save that predates example revisions. Original work stays
    // editable for unchanged problems and is kept separate on a new one.
    if(innerWidth===320){
      const previous='<b>先画图</b> $x$ '+id, current='先列已知条件 '+id
      db.scratch[id]={working:previous,reading:'worked',touched:Date.now()}
      jump('lesson/'+id+'/worked',true)
      islandMath.typeset($('preview'))
      const legacy=one('.former-draft')
      const changed=!!n.previousExample
      need(!!legacy===changed && $('working').value===(changed?'':previous),'draft against wrong question')
      if(changed){
        need(legacy.open && source(one('.former-draft p')).includes(n.previousExample),'old example missing')
        const old=one('.former-draft blockquote')
        need(old.textContent===previous && !old.childElementCount,'user text changed')
        need(document.documentElement.scrollWidth<=innerWidth+1,'previous prompt overflow')
      }
      one('.attempt-steps').open=true
      $('working').value=current
      $('working').dispatchEvent(new Event('input',{bubbles:true}))
      render(false)
      need($('working').value===current && visible($('working')) && validScratch(db.scratch),'new working lost')
      if(changed)need(one('.former-draft blockquote')?.textContent===previous,'prior work replaced')
      need(noGrade(),'upgrading a draft awarded credit')
    }
  }
  return issues
}"""


def open_page(browser, url, width, scheme, errors):
    mobile = width < 900
    p = browser.new_page(viewport={'width': width, 'height': 740 if width < 360 else 840},
                         has_touch=mobile, is_mobile=mobile, locale='zh-CN', color_scheme=scheme,
                         service_workers='block', reduced_motion='reduce')
    p.set_default_navigation_timeout(100000)
    p.set_default_timeout(12000)
    p.on('pageerror', lambda err: errors.append(str(err)))
    p.on('response', lambda r: errors.append(str(r.status)+' '+r.url) if r.status >= 400 else None)
    if url == BASE:
        p.route('**/*', lambda r: local(r) if r.request.url.startswith(BASE) else r.abort())
    p.goto(url)
    p.evaluate('document.fonts.ready')
    return p


def journey(p):
    def tap(selector):
        p.locator(selector).first.tap()

    js = p.evaluate
    assert p.locator('nav a').all_inner_texts() == ['学习台', '课程', '练习', '复习']
    tap('.hero .primary')
    assert js("route==='lesson' && args[0]==='P01-1'")
    tap('#insight .class-forward')
    p.reload()
    p.wait_for_function("history.state?.lessonPart==='worked' && $('worked').getBoundingClientRect().top<200")
    tap('.attempt-steps summary')
    draft = '先看参考系，再判断位置是否变化。'
    p.fill('#working', draft)
    p.reload()
    assert p.locator('#working').is_visible() and p.input_value('#working') == draft
    tap('[data-act="showModel"]')
    p.wait_for_function("!document.querySelector('.attempt-steps').open && db.scratch['P01-1']?.page==='worked'")
    tap('nav [href="#/home"]')
    tap('.hero .primary')
    assert p.input_value('#working') == draft and not p.locator('#working').is_visible()
    assert js("args[1]==='worked' && validScratch(db.scratch)")
    tap('#worked .class-forward')
    tap('.class-choice[data-act$=":0"]')
    choices = p.locator('.class-choice').all_inner_texts()
    p.reload()
    assert p.locator('.class-choice').all_inner_texts() == choices
    assert p.locator('.class-miss[aria-pressed="true"]').count() == 1
    assert p.locator('#classReply.class-wrong').is_visible() and not js('db.history.length')
    tap('nav [href="#/home"]')
    p.reload()
    tap('.hero .primary')
    p.wait_for_selector('.class-focus')
    assert p.locator('.class-focus h3').inner_text() == '路程与位移'
    assert p.input_value('#working') == draft and p.locator('#classModel').is_visible()
    tap('#backToQuiz')
    assert not p.locator('#classReply').inner_text().strip()
    tap('.class-choice[data-act$=":1"]')
    p.reload()
    assert p.locator('.class-hit[aria-pressed="true"]').count() == 1
    assert p.locator('#classReply.class-right').is_visible() and not js('db.history.length')
    # Simulate an open tab with a previous release's prompt. It must not
    # mark a different item as answered, or erase the learner's own notes.
    js("""history.replaceState({...history.state,
           classAnswer:{...history.state.classAnswer,question:'previous'}},'')""")
    p.reload()
    assert not p.locator('#classReply').inner_text().strip()
    assert not p.locator('.class-choice:disabled, .class-proceed:visible').count()
    assert p.input_value('#working') == draft
    tap('.class-choice[data-act$=":1"]')
    tap('nav [href="#/home"]')
    p.reload()
    assert js("document.querySelector('.hero .primary').dataset.act==='learn:P01-1'&&!db.history.length")
    tap('.hero .primary')
    assert js("route==='quest' && args[1]==='6' && !$('exerciseSetup').hidden && $('practiceOptions').hidden")
    tap('[data-quest^="pick"]')
    saved = js('flowRow().value')
    tap('.lesson-door')
    assert js("route==='lesson' && flowOrigin()?.stage===6")
    assert not p.locator('#classReply').inner_text().strip() and not p.locator('.class-choice:disabled').count()
    tap('.reading-nav .launch')
    assert js("flowRow().reference && !db.history.length && flowRow().value") == saved
    tap('.trip-back')
    home_link = p.locator('.hero .primary').get_attribute('data-act')
    tap('nav [href="#/exams"]')
    assert p.locator('.practice-set .primary').get_attribute('data-act') == home_link
    tap('.practice-set .primary')
    assert js("route==='quest' && flowRow().value") == saved
    tap('.trip-back')
    tap('[data-act="sub:C"]')
    tap('.hero .primary')
    assert js("route==='lesson' && args[0]==='C01-1'")
    tap('.reading-nav [data-act="readPart:worked"]')
    tap('nav [href="#/home"]')
    p.reload()
    tap('.hero .primary')
    assert js("route==='lesson' && args[1]==='worked' && !db.history.length && history.scrollRestoration==='manual'")
    tap('nav [href="#/course"]')
    assert js("history.scrollRestoration==='auto'")
    tap('.skillrow[data-act="go:lesson/C01-2"]')
    assert p.locator('.class-term h3').first.inner_text() == '离子与电离'
    # A return to an interactive station must not destroy the existing
    # bookmark or leave an export that fails validation after a refresh.
    tap('#insight .class-forward')
    assert js("db.scratch['C01-2'].page==='worked'")
    js("jump('quest/C01-2/2')")
    tap('.lesson-door')
    tap('.reading-nav [data-act="readPart:worked"]')
    tap('.attempt-steps summary')
    p.fill('#working', '先看哪些离子留在溶液中。')
    assert js("flowOrigin()?.stage===2 && validScratch(db.scratch)")
    p.reload()
    assert p.input_value('#working') == '先看哪些离子留在溶液中。'
    assert js("db.scratch['C01-2'].page==='worked'")
    tap('.reading-nav .launch')
    assert js("route==='quest' && args[1]==='2'")
    assert js('validScratch(db.scratch) && !islandMath.errors.length && !Object.keys(db.memory).length')

    # On a short screen the explanation used to scroll the question
    # behind the sticky index, even when all three would fit together.
    p.set_viewport_size({'width': 320, 'height': 620})
    js("jump('lesson/P31-2',true)")
    tap('#worked .class-forward')
    tap('.class-choice[data-act$=":0"]')
    tap('#classReply .primary')
    assert not p.locator('#worked .class-forward:visible').count()
    tap('#backToQuiz')
    tap('.class-choice[data-act$=":1"]')
    p.wait_for_function("""() => {
      const box = s => document.querySelector(s).getBoundingClientRect()
      return box('#classPrompt').top >= box('.reading-nav').bottom &&
        box('.class-proceed .primary').bottom <= innerHeight
    }""")


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--url', default=BASE)
    ap.add_argument('--widths', nargs='+', type=int, default=[320,390,639,1180])
    ap.add_argument('--journey-only', action='store_true')
    ap.add_argument('--lessons-only', action='store_true')
    options = ap.parse_args()
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        if not options.lessons_only:
            page = open_page(browser, options.url, 375, 'light', errors)
            journey(page)
            page.close()
            assert not errors, errors[:5]
            print('PASS fresh start, draft, retry, resume, return to exact question, switch subject', flush=True)
        if not options.journey_only:
            for i,width in enumerate(options.widths):
                page = open_page(browser, options.url, width, 'dark' if i%2 else 'light', errors)
                ids = page.evaluate('skills.filter(s=>!s.custom).map(s=>s.id)')
                assert len(set(ids)) == len(ids) == 161
                for j in range(0,len(ids),6):
                    issues = page.evaluate(CHECK, ids[j:j+6])
                    if issues and len(errors)<10:
                        print(width,issues[:5],flush=True)
                    errors.extend(issues)
                page.close()
                print(width, len(ids),'lessons,',len(errors),'cumulative issues',flush=True)
        browser.close()
    assert not errors,errors[:20]


if __name__ == '__main__':
    main()
