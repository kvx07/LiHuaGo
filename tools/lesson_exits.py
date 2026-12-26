"""Exercise the real grading and resume paths on all 161 lessons at phone width.

python3 tools/lesson_exits.py [url] [--only C01-2]
Uses the project keys and temporary saves to check wiring and layout. For
independently solved touch journeys see phone_lessons.py.
"""
from argparse import ArgumentParser
from collections import Counter
import os
from playwright.sync_api import sync_playwright

from classroom import open_page
from harbor import PROMPT
from mobile_journeys import site

# Use the same UI interactions and invariants as the seven-stage pilot tests.
# Each topic starts with no grades and a scope explicitly set by the learner.
ENDINGS = r"""id => {
  const {one,all,need,tap,here,answer}=portTest
  db=initial()
  const s=bySkill[id]
  db.subject=s.sub
  db.scope[s.sub]='main'
  jump('lesson/'+id,true)
  tap('#insight .class-forward')
  const draft='分别标出初、末位置。'
  if(id==='P01-1'){
    tap('.attempt-steps summary')
    one('#working').value=draft
    one('#working').dispatchEvent(new Event('input',{bubbles:true}))
    tap('.skip-check')
  }else{
    tap('#worked .class-forward')
    tap('.class-choice[data-act$=":1"]')
    tap('.class-proceed .primary')
  }
  need(db.history.length===0,'scored formative')
  const scroll=[]
  function solveFresh(){
    // The independent question must never inherit the solved graphic, hints,
    // self-assessment points or grading feedback from the previous screen.
    need(!one('#questPage .worked-caption,#questHints,#questFeedback,.quest-number-key,.quest-aid,#questPage input[type="checkbox"]'),
         'solution visible before first attempt')
    need(one('#questPage [data-quest="answer"]'),'no answer action')
    answer()
    check()
  }
  const check=()=>{
    islandMath.fit()
    need(all('.quest-response .primary').length===1,'primary action')
    for(const el of all('.quest-tutor .math-inline')){
      if(!el.offsetHeight)continue
      if(el.classList.contains('math-scroll'))scroll.push(el.dataset.tex)
      const r=el.getBoundingClientRect()
      need(r.left>=-1 && r.right<=innerWidth+1,'formula out of view '+el.dataset.tex)
    }
  }
  for(let i=0;i<4;i++){
    if(i)tap('.quest-response .primary')
    const next=here()
    need(next.id===id && next.n===6 && next.idx===i,'expected exercise '+i)
    solveFresh()
    need(db.history.length===i+1,'answer count')
  }
  need(complete(s) && activeStudy().length===0,'phantom work after completing the class')
  const primary=one('.quest-response .primary').dataset.act
  const note=one('.quest-next-note').innerText
  need(note.includes('4 题') && note.includes('自评')===s.qs.some(q=>q.type==='written'),'completion message')
  if (scopeContains(s.code)) {
    const next=deskOffer(lessonPlan()[0],activeStudy(),dayPlan())
    need(primary===next.act && primary!=='go:lesson/'+id,'desk mismatch '+primary)
    if(next.lecture){
      need(note.includes(next.name),'missing next topic')
      tap('.quest-response .primary')
      const newId=args[0]
      need(route==='lesson' && primary==='go:lesson/'+newId && !flowOrigin(),'old question captured next class')
      need(one('#tryIt .primary').dataset.act==='learn:'+newId,'wrong exercise destination')
      tap('.skip-check')
      need(here().id===newId && here().n===6 && here().idx===0,'cannot start the next class')
      need(!here().record.result && db.history.length===4,'next class graded early')
      jump(tripRoute(s,6,3),true)
    }
  } else need(primary===tripWhere(s,7) && note.includes('范围不变'),'unrequested scope change')
  tap('.quest-response [data-act="go:quest/'+id+'/7"]')
  const key=here().key
  need(here().n===7 && here().idx===0 && key && !activeStudy().length,'untouched challenge assigned')
  solveFresh()
  if(id==='C01-2'){
    // Re-reading an already graded question cannot displace a half-finished paper.
    jump(tripRoute(s,6,3),true)
    need(one('.quest-next-note').innerText.includes('接着做第二题'),'lost first adaptation')
    need(all('.quest-response button').length===1,'duplicate challenge buttons')
  }
  const resumed=activeStudy().filter(task=>task.voyage===id)
  need(resumed.length===1 && resumed[0].practice,'missing second subquestion')
  tap('.trip-back')
  const where=scopeContains(s.code)?'.hero':'.outside-study'
  const back=all(where+' [data-act]').find(b=>b.dataset.act===resumed[0].act)
  need(back && back.getClientRects().length,'unreachable challenge '+resumed[0].act)
  back.click()
  need(here().n===7 && here().idx===1 && here().key===key,'lost place in challenge')
  solveFresh()
  need(!db.originals[key] && paperDone(s,key),'adaptation credited as original')
  need(one('.quest-followup .primary').dataset.act===itemAct(pastItems[key]),'wrong source')
  need(!activeStudy().length && db.scope[s.sub]==='main','phantom work or lost range after challenge')
  if(id==='P01-1'){
    jump('lesson/'+id,true)
    need(one('#working').value===draft,'lost example draft while continuing to practice')
  }
  return {primary,scroll}
}"""


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('url', nargs='?')
    parser.add_argument('--only', action='append')
    parser.add_argument('--width', type=int, default=320)
    args = parser.parse_args()
    problems = []
    totals = Counter()
    with site(args.url) as url, sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'))
        page = open_page(browser, url, args.width, 'light', problems)
        page.evaluate(PROMPT)
        ids = args.only or page.evaluate('skills.filter(s=>!s.custom).map(s=>s.id)')
        if not args.only:
            assert len(set(ids)) == len(ids) == 161
        for i, key in enumerate(ids):
            result = page.evaluate(ENDINGS, key)
            totals[result['primary'].split('/')[0]] += 1
            if result['scroll']:
                print('Scrollable formula', key, result['scroll'], flush=True)
            if (i+1) % 20 == 0:
                print('Checked', i+1, key, flush=True)
        assert not problems, problems[:5]
        browser.close()
    print('PASS', len(ids), 'lessons,', len(ids)*4, 'graded items and', len(ids)*2,
          'adapted items including desk resume, original links and range.', dict(totals))


if __name__ == '__main__':
    main()
