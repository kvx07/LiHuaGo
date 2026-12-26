"""Check each published lesson and export a reviewable map of its student path.

The map records what is actually reachable on a fresh save. It is a content
review aid. It cannot establish learning gains or certify subject accuracy.
"""
import argparse
import csv
import io
import os
from collections import Counter
from pathlib import Path
from playwright.sync_api import sync_playwright
from exercise_all import BASE, local

DESTINATION = Path(__file__).resolve().parents[1] / 'data/lesson-checks.csv'
HEAD = ['关卡', '学科', '地区', '模型或题型', '选读推导', '前置关卡或基础短讲', '动手任务', '主图视角',
        '考场第一步', '同伴辨析', '基础', '应用', '变式', '综合', '隔周迁移',
        '分层提示总数', '讲解关联真题数', '真题改编组数', '首选改编题源', '改编目标',
        '知识手册条目数', '实验编号', '讲解路径', '课堂要点', '基础概念', '图解紧跟的概念', '板书', '课堂例题', '分步讲解', '随堂题', '随堂答错回看']
BATCH = r"""([a,b])=>{
    const rows=[]
    const one=selector=>document.querySelector(selector)
    const widths=()=>document.documentElement.scrollWidth<=innerWidth+1&&(!$('modal').open||$('modal').scrollWidth<=$('modal').clientWidth+1)
    for (const s of skills.filter(s=>!s.custom).slice(a,b)){
      const id=s.id
      const check=(ok,msg)=>{ if(!ok) throw Error(id+' '+msg+' @ '+innerWidth+'px') }
      const click=(act)=>{ const el=one('[data-act="'+act+'"]');check(el&&!el.disabled,act);el.click() }
      db=initial()
      db.subject=s.sub
      const links=learningLinks(s),n=notes[id],m=modelCoaches[id],d=modelDecisions[id]
      const qs=[...s.qs,s.transfer]
      check(n?.question && n.question.includes('？')&&n.steps?.length===3&&n.steps.every(Boolean),'inquiry')
      check([n.example,n.solution,n.recall,n.check,s.rule,s.trap,s.why,s.lead,m.first,m.check.reason].every(x=>x&&x.trim().length),'teaching text')
      check(d.labels.length===5 && new Set(d.labels).size===5,'five named targets')
      check(qs.length===5&&qs.every((q,i)=>q.level===i&&q.s===s),'five tasks')
      check(qs.every(q=>new Set(learningHints(q)).size===2),'two different hints')
      const scope=new Set(skills.filter(t=>t.sub===s.sub).map(t=>t.id))
      const papers=examMatches(s,{scope})
      const pairs=examMatches(s,{playable:true,scope})
      check(papers.length>0&&papers.every(p=>p.goal && p.reason && p.item.ids.includes(id)),'links')
      check(pairs.length>0&&pairs.every(p=>p.drill&&p.variant&&p.goal&&p.reason),'exam adaptations')
      check(districtOf(s)?.sub===s.sub,'district')
      const u='lesson/'+id
      jump(u,true)
      const v=fieldFigures[id].views.length
      check(v>=2 && one('.teachingfig .field-lesson svg[role=img]'),'interactive illustration')
      const c=n.classroom
      check(c&&one('.class-copy > header') && one('.class-term') && $('classProof').hidden,'teach before asking')
      check(one('.class-steps').children.length===3 && one('.class-picks').children.length===2,'example and check')
      check(one('.teachingfig .hand-button')&&handsModule(s)?.title,'manipulation')
      check(!canTarget(s,s.transfer),'unseen transfer offered')
      const intro=entryFoundations[id]
      check(!!one('[data-act="priorMethod:'+id+'"]') && (links.length||intro?.length===4),'prerequisite button')
      click('reasonStart:'+id)
      check($('afterProof').hidden&&one('#proofLines li:nth-child(2)').hidden,'hidden methods')
      click('field:'+id+':'+(v-1))
      click('reasonStep:'+id+':1')
      check(validScratch(db.scratch)&&db.scratch[id].step===2&&db.scratch[id].view===v-1,'read state')
      check(!validScratch({[id]:{step:4}})&&!validScratch({[id]:{view:v}}),'invalid saved state')
      render()
      check($('afterProof').hidden && one('#proofLines li:nth-child(3)').hidden && !one('#proofLines li:nth-child(2)').hidden,'restore step')
      check(one('.teachingfig .field-switch button:last-child').getAttribute('aria-pressed')==='true','restore picture')
      {
        click('priorMethod:'+id)
        check(document.querySelectorAll('.prior-card').length===links.length,'prerequisite cards')
        if(intro){
          const answer=one('.prior-intro details')
          check(answer&&!answer.open&&answer.innerText.includes('核对想法'),'intro reveal')
          answer.querySelector('summary').click()
          check(answer.open&&answer.innerText.includes(intro[3]),'intro check')
        }
        for(const node of document.querySelectorAll('.prior-card'))node.open=true
        islandMath.typeset($('modal'))
        islandMath.fit()
        check(widths(),'prerequisite width')
        closePop()
        check(route==='lesson' && args[0]===id && db.scratch[id].step===2,'lost reading session')
      }
      click('reasonStep:'+id+':-1')
      click('reasonStep:'+id+':1')
      click('reasonStep:'+id+':1')
      check(!$('afterProof').hidden,'last line')
      click('reasonStep:'+id+':1')
      check($('reasonControls').hidden && !db.scratch[id].step,'finish')
      islandMath.typeset($('insight'))
      islandMath.fit()
      check(widths(),'lesson width')
      one('.class-after > summary').click()
      check($('unmask').getClientRects().length,'self-test access')
      click('flipStudy:'+id)
      const f=$('recallWrite')
      f.value='先列式再检查条件'
      f.dispatchEvent(new Event('input',{bubbles:true}))
      click('flipStudy:'+id)
      jump(u+'/recall',true)
      check($('preview').hidden&&$('recallWrite').value===f.value,'private recall draft')
      check(!db.history.length&&!Object.keys(db.answers).length&&!done(s),'reading graded as practice')
      rows.push([id,subjects[s.sub],districtOf(s).name,s.name,n.question,links.map(l=>l.id).join(' ')||'基础短讲 · '+intro[0],
           handsModule(s).title,v,m.first,m.check.claim,...d.labels,
           qs.reduce((n,q)=>n+learningHints(q).length,0),papers.length,pairs.length,pairs[0].item.key,pairs[0].goal,
           guideByLesson(id).length,skillExperiments(s).map(i=>i+1).join(' '),u,
           c.headline,c.concepts.map(x=>x[0]).join('、'),c.concepts[c.figureAfter-1][0],c.board[0],n.example,c.steps.map(x=>x[0]).join(' → '),c.quiz[0],c.quiz[4]])
    }
    if(islandMath.errors.length)throw Error(islandMath.errors[0])
    return rows
}"""

def collect(browser):
    p = browser.new_page(viewport={'width': 320, 'height': 810}, reduced_motion='reduce')
    p.route('**/*',lambda r:local(r) if r.request.url.startswith(BASE) else r.abort())
    errors = []
    p.on('pageerror',lambda exc:errors.append(str(exc)))
    p.goto(BASE,timeout=90000)
    rows = []
    for i in range(0,161,8):
        p.set_viewport_size({'width':(320,390,768,1180)[i//8%4],'height':810})
        rows += p.evaluate(BATCH,[i,i+8])
        assert not errors,errors[:2]
    p.close()
    assert len({r[0] for r in rows}) == len(rows) == 161
    assert all(len(r)==len(HEAD) for r in rows)
    assert sum(r[15] for r in rows)==1610
    assert len(set(r[2] for r in rows))==11
    return sorted(rows,key=lambda row: row[0])

def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--write',action='store_true')
    ap.add_argument('--check',action='store_true')
    args=ap.parse_args()
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),headless=True)
        rows=collect(b)
        b.close()
    result=io.StringIO()
    writer=csv.writer(result,lineterminator='\n')
    writer.writerow(HEAD)
    writer.writerows(rows)
    if args.write:
        DESTINATION.write_text(result.getvalue(),encoding='utf-8')
    if args.check:
        assert result.getvalue()==DESTINATION.read_text(encoding='utf-8'), 'Review the changes and run tools/lesson_inventory.py --write'
    print('PASS',dict(Counter(r[1] for r in rows)),sum(r[5].startswith('基础短讲') for r in rows),'with foundation primers,',
          sum(r[17] for r in rows),'adapted challenges, saved reasoning, views, recall drafts, no credit for reading.')

if __name__ == '__main__':
    main()
